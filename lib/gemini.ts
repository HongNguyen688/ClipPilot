import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) {
  console.warn("GEMINI_API_KEY is not defined in environment variables");
}

// Initialize Gemini AI client
export const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// Export the model for common use
export const geminiModel = genAI.getGenerativeModel({
  model: "gemini-2.5-flash"
});

/**
 * Helper to generate video script and image prompts
 */
export async function generateScript(prompt: string) {
  const result = await geminiModel.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  // Cleanup AI response to ensure it's valid JSON
  const cleanedText = text.replace(/```json|```/g, "").trim();
  return JSON.parse(cleanedText);
}
