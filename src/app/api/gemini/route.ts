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

    // Dynamically find a valid model for this API key to avoid 404s
    let targetModel = "gemini-1.5-flash"; // Default fallback
    try {
      const modelsRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
      if (modelsRes.ok) {
        const modelsData = await modelsRes.json();
        const validModels = modelsData.models || [];
        
        // Find a model that supports generateContent and has "flash" in the name
        const flashModel = validModels.find((m: any) => 
          m.supportedGenerationMethods?.includes("generateContent") && 
          m.name.includes("flash")
        );
        
        if (flashModel) {
          // Extract just the ID part, e.g., "models/gemini-1.5-flash" -> "gemini-1.5-flash"
          targetModel = flashModel.name.replace("models/", "");
          console.log("Dynamically selected model:", targetModel);
        } else {
          // Fallback to pro if no flash model is found
          const proModel = validModels.find((m: any) => 
            m.supportedGenerationMethods?.includes("generateContent") && 
            m.name.includes("pro")
          );
          if (proModel) {
             targetModel = proModel.name.replace("models/", "");
             console.log("Dynamically selected model:", targetModel);
          }
        }
      }
    } catch (e) {
      console.error("Failed to fetch models list, using fallback:", targetModel);
    }

    const ai = new GoogleGenAI({ apiKey });

    const systemInstruction = `You are a specialized AI assistant that MUST search the web to answer user questions with up-to-date, real-world data (not mock data).
Search the web for real information about the user's prompt.
You MUST format your response EXACTLY as a JSON array of objects representing the search results or insights.
Do NOT include markdown formatting (like \`\`\`json) or any conversational text. JUST the JSON array.
Format the output EXACTLY as a JSON array of objects with keys: "title", "price", "description", "source", "url".`;

    const response = await ai.models.generateContent({
      model: targetModel,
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
