
import { GoogleGenAI, Type } from "@google/genai";
import type { UserPreferences, MealPlanResponse } from '../types';

if (!process.env.API_KEY) {
    throw new Error("A variável de ambiente API_KEY não está definida.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const mealPlanSchema = {
  type: Type.OBJECT,
  properties: {
    weeklyPlan: {
      type: Type.ARRAY,
      description: "Uma lista de planos de refeições diários para a semana.",
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.STRING, description: "O dia da semana (ex: Segunda-feira)." },
          breakfast: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Nome do prato do café da manhã." },
              description: { type: Type.STRING, description: "Breve descrição do café da manhã." },
            },
             required: ["name", "description"]
          },
          lunch: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Nome do prato do almoço." },
              description: { type: Type.STRING, description: "Breve descrição do almoço." },
            },
            required: ["name", "description"]
          },
          dinner: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Nome do prato do jantar." },
              description: { type: Type.STRING, description: "Breve descrição do jantar." },
            },
            required: ["name", "description"]
          },
        },
        required: ["day", "breakfast", "lunch", "dinner"]
      },
    },
    shoppingList: {
      type: Type.ARRAY,
      description: "Uma lista de compras categorizada para todas as refeições do plano.",
      items: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING, description: "A categoria do supermercado (ex: Hortifrúti, Laticínios)." },
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                item: { type: Type.STRING, description: "O nome do item a ser comprado." },
                quantity: { type: Type.STRING, description: "A quantidade do item (ex: 200g, 1 unidade)." },
              },
              required: ["item", "quantity"]
            },
          },
        },
        required: ["category", "items"]
      },
    },
  },
  required: ["weeklyPlan", "shoppingList"],
};

export const generateMealPlan = async (preferences: UserPreferences): Promise<MealPlanResponse> => {
  const prompt = `
    Crie um plano de refeições detalhado para ${preferences.days} dias.
    Preferências alimentares: ${preferences.diet || 'Nenhuma preferência específica'}.
    Alergias a serem evitadas: ${preferences.allergies || 'Nenhuma alergia'}.

    Para cada dia, forneça opções para café da manhã, almoço e jantar. Inclua um nome criativo e uma breve descrição para cada prato.
    
    Além do plano de refeições, gere uma lista de compras completa e categorizada por seções do supermercado (como Hortifrúti, Padaria, Açougue, Laticínios, Mercearia, etc.) para todos os ingredientes necessários para preparar todas as refeições do plano. Especifique as quantidades necessárias para cada item.
    
    O idioma da resposta deve ser português do Brasil.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: mealPlanSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText);

    return parsedData as MealPlanResponse;

  } catch (error) {
    console.error("Erro ao chamar a API Gemini:", error);
    if (error instanceof Error && error.message.includes('SAFETY')) {
        throw new Error("A resposta foi bloqueada devido a configurações de segurança. Tente uma solicitação diferente.");
    }
    throw new Error("Falha ao gerar o plano de refeições. Verifique sua chave de API e a solicitação.");
  }
};
