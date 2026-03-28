import { NextResponse } from "next/server";
import { inngest } from "@/lib/inngest/client";
import { supabaseService } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const { seriesId } = await req.json();

    if (!seriesId) {
      return new NextResponse("Missing seriesId", { status: 400 });
    }

    // 1. Create an initial record with 'generating' status synchronously
    const { data: videoData, error: videoError } = await supabaseService
      .from("videos")
      .insert({
        series_id: seriesId,
        status: "generating",
        script: "",
        image_prompts: []
      })
      .select("id")
      .single();

    if (videoError) {
      throw new Error(`Failed to create initial video record: ${videoError.message}`);
    }

    // 2. Send the video/generate event to Inngest with the pre-created videoId
    await inngest.send({
      name: "video/generate",
      data: { 
        seriesId,
        videoId: videoData.id 
      },
    });

    return NextResponse.json({ 
      success: true, 
      message: "Generation triggered",
      videoId: videoData.id 
    });
  } catch (error) {
    console.error("[INNG_TRIGGER_ERROR]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
