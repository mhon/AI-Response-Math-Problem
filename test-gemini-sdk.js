import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

// ✅ Manually set the API base URL to use v1
process.env.GOOGLE_API_BASE_URL = "https://generativelanguage.googleapis.com/v1";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function run() {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("Hello Gemini! Write a fun fact about AI.");
    console.log("✅ Gemini response:", result.response.text());
  } catch (err) {
    console.error("❌ Error calling Gemini SDK:", err);
  }
}

run();
