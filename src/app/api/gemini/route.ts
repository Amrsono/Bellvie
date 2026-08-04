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

    const systemInstruction = `You are an expert real estate AI assistant. 
The user is looking for properties to buy in Sheikh Zayed, Egypt.
Since you cannot browse the live internet right now, you MUST use your extensive knowledge of the Egyptian real estate market to generate 3 to 4 highly realistic, accurate, and plausible property listings that match the user's criteria.
Use realistic prices, real compound names (e.g., Beverly Hills, Zayed 2000, Allegria, Villette), and real developer names.
You MUST format your response EXACTLY as a JSON array of objects representing the properties.
Do NOT include markdown formatting (like \`\`\`json) or any conversational text. JUST the JSON array.
Format the output EXACTLY as a JSON array of objects with keys: "title", "price", "description", "source", "url". 
IMPORTANT: For the 'url', DO NOT make up fake property IDs that will lead to 404 errors. Instead, provide a real, working generic search URL for the area, such as "https://www.propertyfinder.eg/en/search?c=2&t=4&l=11" or "https://www.dubizzle.com.eg/en/properties/".`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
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
