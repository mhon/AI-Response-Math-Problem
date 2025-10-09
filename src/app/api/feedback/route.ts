// app/api/feedback/route.ts
import { NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: Request) {
  const { prompt } = await req.json();
  const API_KEY = process.env.GEMINI_API_KEY;
  const MODEL = "models/gemini-2.5-flash";
  const URL = `https://generativelanguage.googleapis.com/v1/${MODEL}:generateContent`;

  try {
    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
    };
    const headers = {
      "Content-Type": "application/json",
      "x-goog-api-key": API_KEY,
    };

    const response = await axios.post(URL, payload, { headers });
    const feedback =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response received.";

    return NextResponse.json({ feedback });
  } catch (error: any) {
    console.error("Gemini REST API error:", error.response?.data || error.message);
    return NextResponse.json(
      { feedback: "Error generating feedback." },
      { status: 500 }
    );
  }
}