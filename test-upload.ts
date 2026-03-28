import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabaseService = createClient(supabaseUrl, supabaseServiceKey);

async function run() {
  console.log("Uploading file...");
  const buffer = Buffer.from("test audio content", "utf8");
  const { data, error } = await supabaseService.storage
    .from("audio")
    .upload("test.wav", buffer, {
      contentType: "audio/wav",
      upsert: true,
    });
  
  if (error) {
    console.error("Upload failed:", error);
  } else {
    console.log("Upload succeeded:", data);
  }
}

run();
