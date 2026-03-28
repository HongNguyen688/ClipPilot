import { inngest } from "@/lib/inngest/client";
import { supabaseService } from "@/lib/supabase";
import { geminiModel } from "@/lib/gemini";
import { generateDeepgramTTS, generateFonadaTTS, generateFptaiTTS, generateDeepgramCaptions } from "@/lib/tts";
import { generateReplicateImage } from "@/lib/replicate";
import { VIDEO_STYLE_PROMPTS, DEFAULT_STYLE_PROMPT } from "@/constants/video-style-prompts";


export const helloWorld = inngest.createFunction(
  { id: "hello-world", triggers: [{ event: "test/hello.world" }] },
  async ({ event, step }) => {
    await step.sleep("wait-a-moment", "1s");
    return { message: `Hello ${event.data.name || "World"}!` };
  }
);

export const generateVideo = inngest.createFunction(
  { id: "generate-video", triggers: [{ event: "video/generate" }] },
  async ({ event, step }: { event: any; step: any }) => {
    const { seriesId } = event.data;
    let videoId: string | null = null;

    try {
      if (!seriesId) {
        return { message: "No seriesId provided. Cancellation." };
      }

      // 0. Use existing videoId from event data OR create an initial record
      videoId = await step.run("get-or-create-video-record", async () => {
        // If the trigger API already created the record, use it
        if (event.data.videoId) {
           return event.data.videoId;
        }

        // Fallback for safety (e.g. if triggered manually without pre-creation)
        const { data, error } = await supabaseService
          .from("videos")
          .insert({
            series_id: seriesId,
            status: "generating",
            script: "",
            image_prompts: []
          })
          .select("id")
          .single();

        if (error) {
          throw new Error(`Failed to create initial video record: ${error.message}`);
        }
        return data.id;
      });

      // 1. Fetch Series data from supabase
      const seriesData = await step.run("fetch-series-data", async () => {
        const { data, error } = await supabaseService
          .from("step_form_data")
          .select("*")
          .eq("id", seriesId)
          .single();

        if (error) {
          throw new Error(`Failed to fetch series data: ${error.message}`);
        }

        return data;
      });

      // 2. Generate Video Script using AI
      const scriptResult = await step.run("generate-video-script", async () => {
        // Handle duration range (e.g. "60-70" -> 70)
        const durationRange = seriesData.series_duration || "60";
        let duration = 60;
        if (typeof durationRange === "string" && durationRange.includes("-")) {
          duration = Number(durationRange.split("-")[1]) || 60;
        } else {
          duration = Number(durationRange) || 60;
        }

        const effectiveDuration = Math.min(duration, 240);
        const wordCountLimit = Math.floor((effectiveDuration / 60) * 140); // ~140 words per minute is safer for TTS
        
        // Map video style to descriptive prompt
        const styleId = String(seriesData.video_style || "").toLowerCase();
        const stylePrompt = VIDEO_STYLE_PROMPTS[styleId] || DEFAULT_STYLE_PROMPT;
        
        console.log(`[INNGEST] Using Style ID: ${styleId}, Prompt: ${stylePrompt}`);


        const prompt = `
        Generate a natural video script and detailed scene descriptions for a ${effectiveDuration} second video.
        Series Name: ${seriesData.series_name}
        Language: ${seriesData.language}
        Niche: ${seriesData.niche_value}
        Visual Style: ${seriesData.video_style} (Context: ${stylePrompt})

        Requirements:
        1. Opening Title (title_hook): Use "${seriesData.series_name}" or a very close punchy variation of it as the main title for the start of the video.
        2. The script MUST be written in ${seriesData.language}. It should be natural, engaging, and suitable for a voiceover.
        3. Strictly follow the duration of ${effectiveDuration} seconds.
           - The script should be approximately ${wordCountLimit} words.
           - IMPORTANT: The script MUST NOT exceed ${wordCountLimit + 20} words or the generation will fail.
        4. Call to Action (call_to_action): A brief (3-4 words) closing engagement hook (e.g., "Ready for more?").
        5. Scene Descriptions (image_prompts) MUST be lore-accurate, highly detailed, and vivid.
           - Describe specifically what is happening based on the script at that moment.
           - For mythical or complex subjects (e.g. Hecatoncheires, Titans, etc.), EXPLICITLY describe their defining physical features (e.g., "giant with many arms and heads", "massive glowing eyes").
           - Focus ONLY on describing the content of the scene (characters, action, environment).
           - Do NOT include style words like "cinema", "photorealistic", "8k", etc., as these will be added automatically.
           - Scene descriptions MUST correspond chronologically to the story/script progression.
           - Generate exactly ${Math.max(5, Math.ceil(effectiveDuration / 10))} scene descriptions for this ${effectiveDuration}s video.

        6. Return ONLY a JSON object:
           {
             "script": "the voiceover text",
             "image_prompts": ["scene description 1", "scene description 2", ...],
             "title_hook": "The Opening Title",
             "call_to_action": "The Call to Action"
           }
        No other text or markdown.
      `;


        const result = await geminiModel.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Cleanup AI response to ensure it's valid JSON
        const cleanedText = text.replace(/```json|```/g, "").trim();
        try {
          const parsed = JSON.parse(cleanedText);

          // Final safety check on script length
          const script = parsed.script || "";
          const words = script.split(/\s+/).length;
          if (words > 700) {
            throw new Error(`Generated script is too long (${words} words). Fonada limit is 300 seconds.`);
          }

          return parsed;
        } catch (e: any) {
          console.error("Failed to parse AI response:", text);
          throw new Error(e.message || "AI returned invalid JSON format");
        }
      });

      // 3. Generate Voice using TTS model
      const voiceResult = await step.run("generate-voice", async () => {
        const { voice_name: voice, voice_model_name: modelName } = seriesData;
        const scriptText = scriptResult.script;

        if (modelName === "fonada") {
          return await generateFonadaTTS(scriptText, voice, seriesData.language);
        } else if (modelName === "fptai") {
          return await generateFptaiTTS(scriptText, voice);
        } else {
          return await generateDeepgramTTS(scriptText, voice);
        }
      });

      // 4. Generate Caption using Deepgram
      const captions = await step.run("generate-captions", async () => {
        const audioUrl = voiceResult.audio_url;
        const langCode = seriesData.voice_model_lang_code || "en-US";
        console.log(`[INNGEST] Generating captions for audio: ${audioUrl} (Language Code: ${langCode})`);
        return await generateDeepgramCaptions(audioUrl, langCode);
      });

      // 5. Generate Images from image prompt
      const images = await step.run("generate-images", async () => {
        // Map video style to descriptive prompt again for this step
        const styleId = String(seriesData.video_style || "").toLowerCase();
        const stylePrompt = VIDEO_STYLE_PROMPTS[styleId] || DEFAULT_STYLE_PROMPT;

        const rawPrompts = scriptResult.image_prompts;
        const imageUrls: string[] = [];

        for (const rawPrompt of rawPrompts) {
          // Explicitly prepend the style prompt to every scene description
          const finalPrompt = `${stylePrompt}, ${rawPrompt}`;
          console.log(`[INNGEST] Generating image with combined prompt: ${finalPrompt}`);
          
          const url = await generateReplicateImage(finalPrompt);
          imageUrls.push(url);
        }

        return { image_urls: imageUrls };
      });

      // 6. Update the record with everything
      const savedResult = await step.run("update-video-record", async () => {
        const { data, error } = await supabaseService
          .from("videos")
          .update({
            script: scriptResult.script,
            image_prompts: scriptResult.image_prompts,
            audio_url: voiceResult.audio_url,
            captions_url: captions.captions_url,
            image_urls: images.image_urls,
            status: "completed",
            metadata: {
              title_hook: scriptResult.title_hook,
              call_to_action: scriptResult.call_to_action
            }
          })
          .eq("id", videoId)
          .select()
          .single();

        if (error) {
          throw new Error(`Failed to update video assets: ${error.message}`);
        }

        return data;
      });

      return {
        message: "Video generation completed successfully",
        seriesId,
        script_preview: scriptResult.script.substring(0, 50) + "...",
        audio_url: voiceResult.audio_url,
        captions_url: captions.captions_url,
        asset_id: savedResult.id
      };
    } catch (error: any) {
      console.error("[INNGEST_ERROR]", error);
      if (videoId) {
        await supabaseService
          .from("videos")
          .update({ status: "failed", metadata: { error: error.message } })
          .eq("id", videoId);
      }
      throw error; // Re-throw to allow Inngest retries if appropriate
    }
  }
);

