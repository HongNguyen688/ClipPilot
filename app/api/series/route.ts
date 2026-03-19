import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { supabaseService } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      console.error("[SERIES_POST] Unauthorized: No userId found in auth()");
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
      console.error("[SERIES_POST] Missing SUPABASE_SERVICE_ROLE_KEY in environment");
      return new NextResponse("Server Configuration Error: Missing API Key", { status: 500 });
    }

    const body = await req.json();
    const { 
      niche_type, 
      niche_value, 
      language, 
      country_code, 
      country_flag, 
      voice_model_name, 
      voice_model_lang_code, 
      voice_name, 
      video_style, 
      background_music, 
      caption_style, 
      series_name, 
      series_duration, 
      platforms, 
      publish_time 
    } = body;

    const { data, error } = await supabaseService
      .from("step_form_data")
      .insert({
        user_id: userId,
        niche_type,
        niche_value,
        language,
        country_code,
        country_flag,
        voice_model_name,
        voice_model_lang_code,
        voice_name,
        video_style,
        background_music,
        caption_style,
        series_name,
        series_duration,
        platforms,
        publish_time,
        status: "pending",
      })
      .select()
      .single();

    if (error) {
      console.error("[SERIES_POST_ERROR]", error);
      // More descriptive error for common issues
      if (error.code === "22P02") {
        return new NextResponse("Database Error: User ID format mismatch (UUID expected). Please ensure you have run the SQL fix.", { status: 500 });
      }
      return new NextResponse(error.message, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("[SERIES_POST_CATCH]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      console.error("[SERIES_GET] Unauthorized: No userId found in auth()");
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { data, error } = await supabaseService
      .from("step_form_data")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[SERIES_GET_ERROR]", error);
      return new NextResponse(error.message, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("[SERIES_GET_CATCH]", error);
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
    const { id, ...updates } = body;

    if (!id) {
      return new NextResponse("ID is required", { status: 400 });
    }

    const { data, error } = await supabaseService
      .from("step_form_data")
      .update(updates)
      .eq("id", id)
      .eq("user_id", userId)
      .select()
      .single();

    if (error) {
      console.error("[SERIES_PATCH_ERROR]", error);
      return new NextResponse(error.message, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("[SERIES_PATCH_CATCH]", error);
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

    const { error } = await supabaseService
      .from("step_form_data")
      .delete()
      .eq("id", id)
      .eq("user_id", userId);

    if (error) {
      console.error("[SERIES_DELETE_ERROR]", error);
      return new NextResponse(error.message, { status: 500 });
    }

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("[SERIES_DELETE_CATCH]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
