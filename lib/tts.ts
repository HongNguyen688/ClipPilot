import { DeepgramClient } from "@deepgram/sdk";
import { supabaseService } from "./supabase";

const deepgram = new DeepgramClient({ apiKey: process.env.DEEPGRAM_API_KEY || "" });

/**
 * Generate TTS using Deepgram
 */
export async function generateDeepgramTTS(text: string, voice: string) {
  try {
    const response = await deepgram.speak.v1.audio.generate({
      text,
      model: (voice || "aura-2-odysseus-en").toLowerCase(),
      encoding: "linear16",
      container: "wav"
    });

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    return await uploadAudio(buffer, "deepgram", "wav", "audio/wav");
  } catch (error) {
    console.error("[DEEPGRAM_TTS_ERROR]", error);
    throw error;
  }
}

/**
 * Generate TTS using Fonada Labs (Placeholder endpoint)
 */
/**
 * Generate TTS using Fonada Labs (Placeholder endpoint)
 */
export async function generateFonadaTTS(text: string, voice: string, language: string = "Hindi") {
  try {
    const response = await fetch("https://api.fonada.ai/tts/generate-audio-large", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.FONADA_API_KEY!}`,
      },
      body: JSON.stringify({
        input: text,
        voice: voice || "Chaitra",
        language: language,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Fonada API error (${response.status}): ${errorText || response.statusText}`);
    }

    const buffer = await response.arrayBuffer();
    return await uploadAudio(Buffer.from(buffer), "fonada", "mp3", "audio/mpeg");
  } catch (error) {
    console.error("[FONADA_TTS_ERROR]", error);
    throw error;
  }
}

/**
 * Generate TTS using FPT.ai
 */
export async function generateFptaiTTS(text: string, voice: string) {
  try {
    const response = await fetch("https://api.fpt.ai/hmi/tts/v5", {
      method: "POST",
      headers: {
        "api-key": process.env.FPT_API_KEY!,
        "voice": voice || "banmai"
      },
      body: text,
    });

    if (!response.ok) {
      throw new Error(`FPT.ai API error: ${response.statusText}`);
    }

    const data = await response.json();
    if (data.error !== 0) {
      throw new Error(`FPT.ai error: ${data.message || 'Unknown error'}`);
    }

    const audioUrl = data.async;
    
    // Wait for the audio to be generated on FPT's servers
    await new Promise(resolve => setTimeout(resolve, 4000));

    const audioResponse = await fetch(audioUrl);
    if (!audioResponse.ok) {
      throw new Error(`Failed to download audio: ${audioResponse.statusText}`);
    }

    const arrayBuffer = await audioResponse.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    return await uploadAudio(buffer, "fptai", "mp3", "audio/mpeg");
  } catch (error) {
    console.error("[FPT_TTS_ERROR]", error);
    throw error;
  }
}

/**
 * Helper to upload audio buffer to Supabase Storage
 */
async function uploadAudio(buffer: Buffer, provider: string, extension: string = "wav", contentType: string = "audio/wav") {
  const fileName = `${provider}-${Date.now()}.${extension}`;
  const bucketName = "audio";

  const { data, error } = await supabaseService.storage
    .from(bucketName)
    .upload(fileName, buffer, {
      contentType: contentType,
      upsert: true,
    });

  if (error) {
    const errorMsg = error.message.toLowerCase();
    if (errorMsg.includes("does not exist") || errorMsg.includes("not found")) {
      console.log(`[TTS] Bucket '${bucketName}' not found. Attempting to create it...`);
      await supabaseService.storage.createBucket(bucketName, { public: true });
      return uploadAudio(buffer, provider, extension, contentType);
    }
    throw new Error(`Failed to upload audio: ${error.message}`);
  }

  const { data: { publicUrl } } = supabaseService.storage
    .from(bucketName)
    .getPublicUrl(fileName);

  const duration = Math.ceil(buffer.length / 16000 / 2);

  return { audio_url: publicUrl, duration };
}

/**
 * Generate transcriptions/captions using Deepgram
 */
export async function generateDeepgramCaptions(audioUrl: string, language?: string) {
  try {
    const response = await deepgram.listen.v1.media.transcribeUrl(
      {
        url: audioUrl,
        model: "nova-2",
        smart_format: true,
        utterances: true,
        punctuate: true,
        language: language ? language.split('-')[0] : undefined,
      }
    );

    return await uploadCaptions(response);
  } catch (error) {
    console.error("[DEEPGRAM_TRANSCRIPTION_ERROR]", error);
    throw error;
  }
}

/**
 * Helper to upload caption JSON to Supabase Storage
 */
async function uploadCaptions(captions: any) {
  const fileName = `captions-${Date.now()}.json`;
  const bucketName = "captions";
  const buffer = Buffer.from(JSON.stringify(captions));

  const { data, error } = await supabaseService.storage
    .from(bucketName)
    .upload(fileName, buffer, {
      contentType: "application/json",
      upsert: true,
    });

  if (error) {
    const errorMsg = error.message.toLowerCase();
    if (errorMsg.includes("does not exist") || errorMsg.includes("not found")) {
      console.log(`[TTS] Bucket '${bucketName}' not found. Attempting to create it...`);
      await supabaseService.storage.createBucket(bucketName, { public: true });
      return uploadCaptions(captions);
    }
    throw new Error(`Failed to upload captions: ${error.message}`);
  }

  const { data: { publicUrl } } = supabaseService.storage
    .from(bucketName)
    .getPublicUrl(fileName);

  return { captions_url: publicUrl, data: captions };
}
