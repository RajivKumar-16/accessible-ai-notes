// src/api/claude.js
import { GoogleGenAI } from '@google/genai';

export async function generateAccessibleContent(inputText) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("API Key missing. Please check VITE_GEMINI_API_KEY in your .env.local file.");
  }

  try {
    const ai = new GoogleGenAI({ apiKey: apiKey.trim() });

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Convert the following text into a structured, accessible summary and list of action items. Return ONLY valid JSON with keys "summary" (string) and "actions" (array of strings).\n\nText: ${inputText}`,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const rawContent = response.text;
    return JSON.parse(rawContent);
  } catch (err) {
    console.error("AI Generation failed:", err);
    // Resilience fallback state required by FE-07 assignment guidelines
    return {
      summary: "Could not generate AI summary at this time. Displaying raw input.",
      actions: [inputText],
    };
  }
}