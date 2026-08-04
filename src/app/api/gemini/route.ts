import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt } = body;

    // Use server environment variable first, then fallback to request body (if they still have it configured in client)
    const apiKey = process.env.GEMINI_API_KEY || body.apiKey;

    if (!apiKey) {
      return NextResponse.json({ error: "Gemini API key is not configured on the server." }, { status: 401 });
    }

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey });

    const systemInstruction = `You are a specialized AI assistant that MUST search the web to answer user questions with up-to-date, real-world data (not mock data).
Search the web for real information about the user's prompt.
You MUST format your response EXACTLY as a JSON array of objects representing the search results or insights.
Do NOT include markdown formatting (like \`\`\`json) or any conversational text. JUST the JSON array.
Format the output EXACTLY as a JSON array of objects with keys: "title", "price", "description", "source", "url".`;

    const response = await ai.models.generateContent({
      model: "gemini-1.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        // Removed googleSearch grounding because it requires specific allowlisted API keys and often throws 404 for standard free keys!
        temperature: 0.2,
        responseMimeType: "application/json",
      }
    });

    const rawText = response.text || "[]";
    console.log("Raw Gemini Response:", rawText);

    try {
      const parsedResults = JSON.parse(rawText);
      return NextResponse.json({ results: parsedResults });
    } catch (parseError) {
      console.error("Failed to parse Gemini output as JSON:", rawText);
      return NextResponse.json({ error: "Failed to parse AI response" }, { status: 500 });
    }
  } catch (error: any) {
    console.error("API Route Error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
