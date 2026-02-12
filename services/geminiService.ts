import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePurity = async (
  questions: Question[],
  answers: Record<number, string>
): Promise<AnalysisResult> => {
  
  // Construct a prompt summarizing the user's choices
  let userSummary = "";
  questions.forEach((q) => {
    const selectedOptionId = answers[q.id];
    const selectedOption = q.options.find((o) => o.id === selectedOptionId);
    if (selectedOption) {
      userSummary += `Question: "${q.text}" Answer: "${selectedOption.text}"\n`;
    }
  });

  const prompt = `
    You are a playful, witty, and harmless "Purity Test" analyzer for girls. 
    Analyze the following quiz answers to determine the user's "Purity/Innocence Score" (纯情纯度).
    
    The score should range from 0% (Worldly/Mature/Wild) to 100% (Innocent/Pure/Naive).
    
    Based on the answers, generate:
    1. A percentage (0-100).
    2. A creative 4-character Chinese title (e.g., "纯白茉莉", "暗夜玫瑰", "傻白甜", "鬼马精灵").
    3. A specific "Archetype" animal or character (e.g., Little White Rabbit, Fox, Cat, Sloth).
    4. A short, fun, and cute analysis description (max 80 words) in Chinese. It should be personalized based on the answers provided. Be humorous but kind.
    5. A theme color hex code that matches the vibe (e.g., pink for pure, purple for mysterious, red for wild).

    User Answers:
    ${userSummary}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            percentage: { type: Type.NUMBER },
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            archetype: { type: Type.STRING },
            color: { type: Type.STRING },
          },
          required: ["percentage", "title", "description", "archetype", "color"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback result in case of API failure
    return {
      percentage: 88,
      title: "元气少女",
      description: "AI 暂时去喝奶茶了，但根据你的直觉，你一定是个可爱又迷人的元气少女！保持这份纯真吧。",
      archetype: "小白兔",
      color: "#F472B6"
    };
  }
};
