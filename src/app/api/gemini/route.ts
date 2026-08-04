import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { prompt } = body;
    
    // Attempt to get API key from body (local dev settings fallback), otherwise use env variable (Vercel Prod)
    const apiKey = process.env.GEMINI_API_KEY || body.apiKey;

    if (!apiKey) {
      return NextResponse.json({ error: "Gemini API key is not configured on the server." }, { status: 401 });
    }

    const systemPrompt = `You are an expert real estate AI assistant with access to Google Search.
The user is looking for real properties to buy in Sheikh Zayed, Egypt.
You MUST use your Google Search tool to find REAL, CURRENT, AND ACTIVE property listings (e.g., from Property Finder Egypt, Dubizzle, Aqarmap, etc.).
DO NOT hallucinate or make up URLs. You must extract the EXACT, REAL URLs from the search results.
Format the output EXACTLY as a JSON array of objects with keys: "title", "price", "description", "source", "url". Do not wrap in markdown blocks, just raw JSON.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            { role: "user", parts: [{ text: systemPrompt + "\n\nQuery: " + prompt }] },
          ],
          tools: [
            { googleSearch: {} }
          ],
          generationConfig: {
            temperature: 0.2,
          }
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini API Error:", errorText);

      // Debug: list models
      try {
        const modelsRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        const modelsData = await modelsRes.json();
        console.error("AVAILABLE MODELS:", JSON.stringify(modelsData, null, 2));
      } catch (e) {
        console.error("Failed to fetch models list");
      }

      return NextResponse.json({ error: `Gemini API Error (${response.status})` }, { status: response.status });
    }

    const data = await response.json();
    
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      console.error("Gemini Missing Text. Raw Data:", JSON.stringify(data, null, 2));
      const reason = data?.candidates?.[0]?.finishReason || "Unknown";
      return NextResponse.json({ error: `Invalid response format from Gemini (Finish Reason: ${reason}). Check Vercel logs for full data.` }, { status: 500 });
    }

    // Try parsing the JSON to ensure it's valid before sending to client
    // Strip markdown formatting if Gemini included it despite instructions
    const cleanText = text.replace(/```(?:json)?/g, '').replace(/```/g, '').trim();
    
    try {
      const parsedResults = JSON.parse(cleanText);
      return NextResponse.json({ results: parsedResults });
    } catch (parseError) {
      console.error("Failed to parse Gemini output as JSON:", cleanText);
      return NextResponse.json({ error: "Failed to parse AI response" }, { status: 500 });
    }
  } catch (error: any) {
    console.error("API Route Error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
