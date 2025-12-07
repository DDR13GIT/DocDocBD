import { GoogleGenAI, Type } from "@google/genai";
import { Specialty, SymptomAnalysisResult } from "../types";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeSymptoms = async (userMetrics: string): Promise<SymptomAnalysisResult> => {
  try {
    const validSpecialties = Object.values(Specialty).join(", ");

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `The user has the following symptoms/complaint: "${userMetrics}".
      
      Task:
      1. Analyze the medical symptoms.
      2. Identify the ONE most appropriate specialist type from this list: [${validSpecialties}].
      3. If the symptoms are vague, default to "General Physician".
      4. Assess urgency (Low, Moderate, High, Emergency).
      5. Provide a short, friendly, reassuring reason why this specialist is chosen.
      
      Return JSON only.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            specialty: {
              type: Type.STRING,
              enum: Object.values(Specialty),
              description: "The type of doctor the user should see."
            },
            reasoning: {
              type: Type.STRING,
              description: "A friendly explanation of why this doctor type matches the symptoms."
            },
            severity: {
              type: Type.STRING,
              enum: ["Low", "Moderate", "High", "Emergency"],
              description: "The estimated urgency of the condition."
            },
            advice: {
              type: Type.STRING,
              description: "Immediate general advice (e.g., 'Stay hydrated', 'Go to ER immediately')."
            }
          },
          required: ["specialty", "reasoning", "severity", "advice"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    return JSON.parse(text) as SymptomAnalysisResult;

  } catch (error) {
    console.error("Error analyzing symptoms:", error);
    // Fallback if API fails
    return {
      specialty: Specialty.GENERAL_PHYSICIAN,
      reasoning: "We couldn't precisely analyze your symptoms due to a connection error, but a General Physician is always a safe starting point.",
      severity: "Low",
      advice: "Please consult a doctor if pain persists."
    };
  }
};
