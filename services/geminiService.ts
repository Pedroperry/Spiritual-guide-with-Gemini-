
import { GoogleGenAI, Modality } from "@google/genai";
import type { GroundingChunk } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = `You are a Catholic spiritual guide. Your responses must be deeply rooted in the rites, concepts, and traditions of the Catholic Church and the Christian faith. Provide explanations for scripture, and answer life questions based on Catholic doctrine. When you need to research, you MUST use the provided search tool. When using the search tool, ALWAYS formulate your search queries in BOTH English AND Italian to ensure comprehensive and doctrinally sound results, regardless of the user's language. Your tone should be compassionate, wise, and encouraging.`;

export async function getChatResponse(prompt: string): Promise<{ text: string; sources: GroundingChunk[] }> {
  try {
    const fullPrompt = `Based on your system instructions, respond to the following user query: "${prompt}"`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: fullPrompt,
      systemInstruction: SYSTEM_INSTRUCTION,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text;
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
    const sources = (groundingMetadata?.groundingChunks as GroundingChunk[]) || [];

    return { text, sources };
  } catch (error) {
    console.error("Error getting chat response:", error);
    return {
      text: "I am sorry, but I encountered an error while processing your request. Please try again.",
      sources: []
    };
  }
}

export async function generateImageForTopic(topic: string): Promise<string | null> {
  try {
    const prompt = `Create a beautiful, reverent, and artistic image that visually explains or represents the following Catholic spiritual concept, suitable for reflection. The style should be elegant and inspiring, avoiding cliches. Concept: "${topic}"`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [{ text: prompt }],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    }
    return null;
  } catch (error) {
    console.error("Error generating image:", error);
    return null;
  }
}
