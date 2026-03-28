import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabaseService = createClient(supabaseUrl, supabaseServiceKey);

async function run() {
  console.log("Creating bucket...");
  const { data, error } = await supabaseService.storage.createBucket("audio", { public: true });
  if (error) {
    console.error("Bucket creation failed:", error);
  } else {
    console.log("Bucket created:", data);
  }
}

run();
