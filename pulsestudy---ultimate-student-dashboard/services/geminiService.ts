
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { AI_SYSTEM_INSTRUCTION } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development. The environment variable should be set in production.
  console.warn("Gemini API key not found. AI features will be mocked.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getAIResponse = async (prompt: string): Promise<string> => {
  if (!API_KEY) {
    return new Promise(resolve => 
      setTimeout(() => 
        resolve("This is a mock response as the Gemini API key is not configured. You asked: '" + prompt + "'"), 
        800
      )
    );
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            systemInstruction: AI_SYSTEM_INSTRUCTION,
            temperature: 0.7,
            topP: 0.95,
        }
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching from Gemini API:", error);
    return "Sorry, I encountered an error while trying to answer your question. Please try again later.";
  }
};
