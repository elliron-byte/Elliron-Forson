
import { GoogleGenAI, Type } from "@google/genai";
import { GeminiResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCuratorMetadata = async (fileName: string): Promise<GeminiResponse> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the Lead Archivist for "Cape Coast Technical Institute". 
      Analyze the technical document or academic file name: "${fileName}".
      Provide a professional 'Archive Title' that is clear and formal.
      Provide a 2-sentence 'Institutional Note' describing the academic or technical significance of this document to the Institute.
      Choose one category from: [Technical, Academic, Administration, Blueprint, Research, Manual, Other].`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            note: { type: Type.STRING },
            category: { type: Type.STRING }
          },
          required: ["title", "note", "category"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Gemini metadata generation failed", error);
    return {
      title: fileName.replace(/\.[^/.]+$/, ""),
      note: "Standard entry added to the Cape Coast Technical Institute repository for academic archival.",
      category: "Technical"
    };
  }
};
