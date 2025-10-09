import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

// (Optional) For local dev on your laptop bypass SSL issues
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const API_KEY = process.env.GEMINI_API_KEY;
// Use a valid model from the list you saw (e.g. gemini-2.5-flash or gemini-2.5-pro)
const MODEL = "models/gemini-2.5-flash";
const URL = `https://generativelanguage.googleapis.com/v1/${MODEL}:generateContent`;

async function run() {
  try {
    const prompt = "Tell me a fun fact about space.";
    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
    };
    const headers = {
      "Content-Type": "application/json",
      "x-goog-api-key": API_KEY,
    };

    const response = await axios.post(URL, payload, { headers });
    console.log("✅ REST API response:");
    console.log(JSON.stringify(response.data, null, 2));
    const text = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
    console.log("\n🤖 Gemini says:", text);
  } catch (err) {
    console.error("❌ Error calling Gemini REST API:", err.response?.data || err.message);
  }
}

run();
