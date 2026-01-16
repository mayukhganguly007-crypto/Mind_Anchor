
import { GoogleGenAI, Type } from "@google/genai";
import { PerspectiveAnalysis } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePerspective = async (scenario: string): Promise<PerspectiveAnalysis> => {
  const prompt = `As a supportive cognitive companion for someone focusing on perspective-shifting (specifically designed for neurodiversity and schizophrenia support), analyze this situation: "${scenario}". 
  Provide 3-4 gentle, realistic, and distinct alternative interpretations of this event to help the user see beyond their initial thought. 
  Each perspective should be grounded in empathy and reality. 
  Include a "Cognitive Grounding" section at the end with a stabilizing thought.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          originalThought: { type: Type.STRING },
          alternativePerspectives: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING, description: "A brief title like 'Social Nuance' or 'Logistical View'" },
                description: { type: Type.STRING, description: "Detailed supportive interpretation" },
                likelihood: { type: Type.STRING, description: "E.g., High, Moderate, Possible" }
              },
              required: ["label", "description", "likelihood"]
            }
          },
          cognitiveGrounding: { type: Type.STRING }
        },
        required: ["originalThought", "alternativePerspectives", "cognitiveGrounding"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Could not analyze perspective. Please try again.");
  }
};
