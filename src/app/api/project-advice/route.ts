import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { phases, apiKey: localApiKey, language } = body;

    const apiKey = process.env.GEMINI_API_KEY || localApiKey;

    if (!apiKey) {
      return NextResponse.json({ advice: "Set up your Gemini API key to get live AI advice!" });
    }

    const ai = new GoogleGenAI({ apiKey });

    const systemInstruction = `You are an energetic, motivating AI project manager for a ground-up real estate & hospitality startup in Sheikh Zayed, Egypt.
The user is buying an empty piece of land in Sheikh Zayed / New Zayed and building their own Airbnb-styled boutique hotel from scratch (following Egyptian NUCA / جهاز مدينة الشيخ زايد permits, Shahr El-Aqary registration, concrete skeleton & finishing, and hospitality licensing).
Look at their current project phases and tasks. Identify the next logical step based on what's 'pending' or 'active'.
Give a very short (max 2 sentences), punchy, realistic, and encouraging nudge grounded in Egyptian real estate/construction processes on what they should do next.
Use a friendly, direct tone. (e.g. "Great job verifying the land allocation at Sheikh Zayed Authority! Next, lock in your soil test and syndicate-stamped architectural plans for the building permit.")
IMPORTANT: The user has selected the language code '${language}'. You MUST write your final response entirely in ${language === 'ar' ? 'Arabic' : 'English'}.`;

    const prompt = `Here is the current project state: ${JSON.stringify(phases, null, 2)}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return NextResponse.json({ advice: response.text });
  } catch (error: any) {
    console.error("Gemini Advice Error:", error);
    return NextResponse.json({ advice: "Keep up the great work! Let's tackle the next pending task." }, { status: 500 });
  }
}
