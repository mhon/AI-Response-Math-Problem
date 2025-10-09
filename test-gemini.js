import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

// ⚠️ Local dev only — bypass SSL verification
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const API_KEY = process.env.GEMINI_API_KEY;
// The correct model name for v1beta:
const MODEL = "gemini-1.5-flash-latest"; 
const URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

async function run() {
  try {
    const prompt = "Say hello from Gemini via REST API!";
    const response = await axios.post(URL, {
      contents: [{ parts: [{ text: prompt }] }],
    });

    console.log("✅ Gemini API replied:");
    console.log(JSON.stringify(response.data, null, 2));

    const text = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
    console.log("\n🤖 Gemini says:", text || "⚠️ No text response found.");
  } catch (err) {
    console.error("❌ Error calling Gemini REST API:", err.response?.data || err.message);
  }
}

run();