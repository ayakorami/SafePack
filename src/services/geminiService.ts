import { GoogleGenAI, Type } from "@google/genai";
import { ScanResult, RiskLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: "AIzaSyAc2ki0s3nedEoGpc-dzcd7Sn4TWSwNwFQ" });

export const analyzePackaging = async (imageBase64: string, language: string = 'fr'): Promise<ScanResult> => {
  const modelName = "gemini-2.0-flash"; // Using 2.0-flash which is extremely reliable for vision + JSON
  
  const systemInstruction = `
    You are a professional toxicologist and packaging expert. 
    Analyze the provided image of product packaging.
    1. Perform OCR to extract all ingredients, materials, and warnings.
    2. Identify chemicals, endocrine disruptors (BPA, Phthalates, PFAS), toxic inks, heavy metals, or unsafe additives.
    3. Evaluate the packaging itself for degradation (microcracks, discoloration, migration signs).
    4. Provide a safety score from 0 (very toxic) to 100 (completely safe).
       - Note: Glass (verre) is biologically inert and should receive high scores (>90) unless toxic ingredients are present inside. If the product is water in a clean glass bottle, it must be "Safe" with 95+ score.
       - Note: Plastic containers (PET, PVC, PC), especially single-use ones, should be scrutinized for chemical leaching (BPA, microplastics).
    5. Categorize as "safe", "moderate", or "high" risk based on both the contents AND the container material.
    6. Explain concisely WHY substances or packaging materials are dangerous.
    7. List specific health effects. For dangerous substances, list risks (cancer, hormonal disruption, etc.). For "safe" substances/ingredients, list neutral or beneficial effects (hydration, pH balance, protection, etc.).
    8. Suggest 3 safer alternatives if the product is not "safe".
    
    CRITICAL: YOU MUST RESPOND ENTIRELY IN THE REQUESTED LANGUAGE: ${language}.
    Translate all names of substances, descriptions, health effects (risks or benefits), and alternatives into ${language}.
    
    Be extremely logical: a glass bottle of mineral water is the gold standard for safety. If a substance is beneficial (like vitamins or Aloe Vera), mark its riskLevel as "safe" and list its benefits under healthEffects.
    
    Response must be in JSON format matching the schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: {
        parts: [
          {
            text: "Analyze this product packaging for health risks and safety. Extract ingredients and assess packaging material. If safe, highlight beneficial properties.",
          },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: imageBase64,
            },
          },
        ],
      },
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            productName: { type: Type.STRING },
            safetyScore: { type: Type.NUMBER },
            riskLevel: { type: Type.STRING, enum: ["safe", "moderate", "high"] },
            explanation: { type: Type.STRING },
            substancesFound: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  category: { type: Type.STRING },
                  description: { type: Type.STRING },
                  healthEffects: { type: Type.ARRAY, items: { type: Type.STRING } },
                  riskLevel: { type: Type.STRING }
                },
                required: ["name", "category", "description", "healthEffects"]
              }
            },
            alternatives: { type: Type.ARRAY, items: { type: Type.STRING } },
            packagingCondition: {
              type: Type.OBJECT,
              properties: {
                degradationRisk: { type: Type.NUMBER },
                findings: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["degradationRisk", "findings"]
            }
          },
          required: ["productName", "safetyScore", "riskLevel", "explanation", "substancesFound", "alternatives", "packagingCondition"]
        }
      }
    });

    if (!response.text) {
      throw new Error("Le modèle n'a pas renvoyé de texte.");
    }
    
    const rawResult = JSON.parse(response.text);
    
    return {
      id: Math.random().toString(36).substring(7),
      timestamp: Date.now(),
      productName: rawResult.productName || "Produit Inconnu",
      safetyScore: rawResult.safetyScore ?? 50,
      riskLevel: (rawResult.riskLevel as RiskLevel) || RiskLevel.MODERATE,
      explanation: rawResult.explanation || "Aucune explication fournie.",
      substancesFound: rawResult.substancesFound || [],
      alternatives: rawResult.alternatives || [],
      packagingCondition: rawResult.packagingCondition || { degradationRisk: 0, findings: [] },
    };
  } catch (error: any) {
    console.error("Gemini Analysis Error:", error);
    // Re-throw with a cleaner message if possible
    if (error.message?.includes("xhr error")) {
      throw new Error("Problème de connexion aux services IA. Veuillez vérifier votre connexion ou réessayer plus tard.");
    }
    throw error;
  }
};
