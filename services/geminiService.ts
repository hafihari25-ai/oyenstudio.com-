import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateInspirationalQuote = async (themeName: string): Promise<string> => {
  if (!API_KEY) {
    return "The journey of a thousand miles begins with a single step.";
  }

  try {
    const prompt = `Generate a short, inspirational quote suitable for a gratitude journal. The journal's theme is "${themeName}". The quote should be uplifting and reflective. Please provide only the quote text itself, without any introductory phrases like "Here is a quote:".`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            temperature: 0.7,
        }
    });

    const text = response.text;
    if (!text) {
        console.warn("Gemini API returned no text for the quote.");
        return "Kindness is contagious — leave a little trail wherever you go.";
    }
    
    // Clean up potential markdown or quotes
    return text.trim().replace(/["*]/g, '');

  } catch (error) {
    console.error("Error generating quote from Gemini:", error);
    // Provide a graceful fallback
    return "Every day may not be good, but there is something good in every day.";
  }
};