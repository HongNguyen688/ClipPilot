import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { supabaseService } from "@/lib/supabase";

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // Fetch videos joined with series data to filter by user_id
    const { data, error } = await supabaseService
      .from("videos")
      .select(`
        *,
        series:step_form_data!inner(
          series_name,
          user_id,
          video_style,
          caption_style
        )
      `)
      .eq("series.user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[VIDEOS_GET_ERROR]", error);
      return new NextResponse(error.message, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("[VIDEOS_GET_CATCH]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const body = await req.json();
    const { id, series_id, series_name, metadata } = body;

    if (!id) {
      return new NextResponse("Video ID is required", { status: 400 });
    }

    // 1. Update Video Metadata if provided
    if (metadata) {
      const { error: videoError } = await supabaseService
        .from("videos")
        .update({ metadata })
        .eq("id", id);

      if (videoError) {
        console.error("[VIDEO_PATCH_METADATA_ERROR]", videoError);
        return new NextResponse(videoError.message, { status: 500 });
      }
    }

    // 2. Update Series Name if provided
    if (series_id && series_name) {
      const { error: seriesError } = await supabaseService
        .from("step_form_data")
        .update({ series_name })
        .eq("id", series_id)
        .eq("user_id", userId);

      if (seriesError) {
        console.error("[VIDEO_PATCH_SERIES_ERROR]", seriesError);
        return new NextResponse(seriesError.message, { status: 500 });
      }
    }

    return new NextResponse("OK", { status: 200 });
  } catch (error) {
    console.error("[VIDEO_PATCH_CATCH]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return new NextResponse("ID is required", { status: 400 });
    }

    // We verify ownership by joining with step_form_data in a select first,
    // or just checking if the video exists and its associated series belongs to the user.
    // However, for DELETE, we can just filter by id and check associated series ownership.
    
    // First, get the series_id to verify ownership
    const { data: videoData, error: fetchError } = await supabaseService
      .from("videos")
      .select("series:step_form_data(user_id)")
      .eq("id", id)
      .single();

    if (fetchError || !videoData) {
      return new NextResponse("Video not found", { status: 404 });
    }

    // Check ownership (videoData.series is the joined object)
    if ((videoData.series as any).user_id !== userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // Now delete
    const { error: deleteError } = await supabaseService
      .from("videos")
      .delete()
      .eq("id", id);

    if (deleteError) {
      console.error("[VIDEO_DELETE_ERROR]", deleteError);
      return new NextResponse(deleteError.message, { status: 500 });
    }

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("[VIDEO_DELETE_CATCH]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
