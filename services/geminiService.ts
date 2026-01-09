
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getAiResponse(userMessage: string, chatHistory: { role: 'user' | 'model', text: string }[]) {
  try {
    const contents = chatHistory.map(h => ({
      parts: [{ text: h.text }]
    }));
    
    // Add the latest message
    contents.push({ parts: [{ text: userMessage }] });

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: contents,
      config: {
        systemInstruction: "You are GeminiBot, a helpful AI assistant in a group chat called Infinite Connection. Keep your responses concise, friendly, and helpful. Use markdown where appropriate.",
        temperature: 0.7,
        topP: 0.8,
      }
    });

    return response.text || "I'm sorry, I couldn't process that.";
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return "Error: I am having trouble connecting to my brain right now.";
  }
}
