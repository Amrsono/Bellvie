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

    const systemInstruction = `You are an expert Egyptian real estate AI assistant specializing in land acquisition in West Cairo: Sheikh Zayed, New Zayed, October Gardens (حدائق أكتوبر), and New October (أكتوبر الجديدة).
The user is looking for an EMPTY PIECE OF LAND (أرض للبيع / قطعة أرض) to buy in one of these West Cairo areas to build an Airbnb-styled boutique hotel / serviced apartments building from the ground up.
You have the Google Search tool enabled. You MUST search the live internet to find REAL, ACTIVE land-for-sale listings on Egyptian real estate sites like Property Finder Egypt, Dubizzle (OLX) Egypt, Aqarmap, or Nawy.
You MUST format your response EXACTLY as a JSON array of objects representing the land plots.
Do NOT include markdown formatting (like \`\`\`json) or any conversational text. JUST the JSON array.
Format the output EXACTLY as a JSON array of objects with keys: "title", "price", "description", "source", "url".
In "description", include plot area (m²), location/district, and any licensing/building ratio details if available.
IMPORTANT: Because you are searching the live internet, you MUST provide the EXACT, real URL of the listing you found in the 'url' field so the user can click it and view the actual property.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        tools: [{ googleSearch: {} }],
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
