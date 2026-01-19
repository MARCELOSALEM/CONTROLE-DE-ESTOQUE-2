
import { GoogleGenAI, Type } from "@google/genai";
import { InventoryItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function analyzeInventory(inventory: InventoryItem[]) {
  try {
    const prompt = `Analise o seguinte inventário de estoque e forneça 3 insights rápidos e acionáveis sobre itens críticos, tendências de falta ou sugestões de reposição. Retorne em formato JSON estruturado.
    
    Inventário: ${JSON.stringify(inventory)}
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            insights: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  severity: { type: Type.STRING, description: 'critical, warning, or tip' }
                },
                required: ["title", "description", "severity"]
              }
            }
          },
          required: ["insights"]
        }
      }
    });

    return JSON.parse(response.text || '{"insights": []}');
  } catch (error) {
    console.error("Erro ao analisar inventário:", error);
    return { insights: [] };
  }
}
