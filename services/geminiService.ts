import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const fetchTypingSentences = async (count: number): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `タイピングゲームで使える、少し面白いか、ためになるような日本語の短い文章を${count}個生成してください。JSONで返してください。`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentences: {
              type: Type.ARRAY,
              description: "タイピングゲーム用のお題の文章リスト",
              items: {
                type: Type.STRING,
                description: "日本語の短い文章"
              }
            }
          }
        }
      }
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    
    if (result && Array.isArray(result.sentences)) {
      return result.sentences.filter((s: any) => typeof s === 'string' && s.length > 0).slice(0, count);
    }
    return [];

  } catch (error) {
    console.error("Error fetching sentences from Gemini:", error);
    throw new Error("Failed to generate sentences from Gemini API.");
  }
};
