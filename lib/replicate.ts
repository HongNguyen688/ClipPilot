import Replicate from "replicate";
import { supabaseService } from "./supabase";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

/**
 * Generate an image using Replicate (SDXL Lightning)
 * and upload it to Supabase Storage.
 */
export async function generateReplicateImage(prompt: string) {
  try {
    const input = {
      prompt: prompt,
      aspect_ratio: "9:16",
      output_format: "webp",
      output_quality: 90,
    };

    const output = await replicate.run(
      "bytedance/sdxl-lightning-4step:6f7a773af6fc3e8de9d5a3c00be77c17308914bf67772726aff83496ba1e3bbe",
      { input }
    );

    // Replicate returns an array of URLs or streams
    // For this model, it's usually an array with one URL
    const imageUrl = Array.isArray(output) ? output[0] : output;
    
    // Fallback if output is string
    const finalUrl = typeof imageUrl === "string" ? imageUrl : (imageUrl as any).url();

    // Download the image
    const response = await fetch(finalUrl);
    if (!response.ok) throw new Error(`Failed to download image from Replicate: ${response.statusText}`);
    
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Upload to Supabase Storage
    return await uploadImage(buffer);
  } catch (error: any) {
    console.error("[REPLICATE_IMAGE_ERROR]", error);
    
    // Check for 402 Payment Required or any other critical API failure
    if (error.status === 402 || String(error.message).includes("402") || error.message.includes("Balance")) {
      console.error(`[REPLICATE_ERROR] Payment/Billing issue detected. Falling back to placeholder for: ${prompt.substring(0, 50)}...`);
      // Use the prompt as a unique seed to get different images for different scenes
      const seed = encodeURIComponent(prompt.substring(0, 100));
      return `https://picsum.photos/seed/${seed}/1080/1920`;
    }
    
    throw error;
  }
}

/**
 * Helper to upload image buffer to Supabase Storage
 */
async function uploadImage(buffer: Buffer) {
  const fileName = `image-${Date.now()}.webp`;
  const bucketName = "images";

  const { data, error } = await supabaseService.storage
    .from(bucketName)
    .upload(fileName, buffer, {
      contentType: "image/webp",
      upsert: true,
    });

  if (error) {
    const errorMsg = error.message.toLowerCase();
    if (errorMsg.includes("does not exist") || errorMsg.includes("not found")) {
      console.log(`[REPLICATE] Bucket '${bucketName}' not found. Attempting to create it...`);
      await supabaseService.storage.createBucket(bucketName, { public: true });
      return uploadImage(buffer);
    }
    throw new Error(`Failed to upload image: ${error.message}`);
  }

  const { data: { publicUrl } } = supabaseService.storage
    .from(bucketName)
    .getPublicUrl(fileName);

  return publicUrl;
}
