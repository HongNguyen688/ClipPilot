import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const apiKey = process.env.FONADA_API_KEY;

async function run() {
  if (!apiKey) {
    console.error("Missing FONADA_API_KEY");
    return;
  }

  try {
    const text = "Namaste. Main Fonada hoon.";
    const voice = "Chaitra";
    
    console.log("Calling Fonada API...");
    const response = await fetch("https://api.fonada.ai/tts/generate-audio-large", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        input: text,
        voice,
        language: "Hindi",
      }),
    });

    if (!response.ok) {
        console.error("Error from API:", response.status, response.statusText);
        const errText = await response.text();
        console.error("Body:", errText);
        return;
    }

    console.log("Success! Received audio data.");
  } catch (err) {
    console.error("Fetch threw an error:", err);
  }
}

run();
