import { GoogleGenAI, ChatSession, GenerativeModel } from "@google/genai";
import { DATEC_KNOWLEDGE_BASE } from '../constants';

let chatSession: ChatSession | null = null;
let model: GenerativeModel | null = null;

const initializeGemini = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key not found in environment variables");
    return null;
  }

  const ai = new GoogleGenAI({ apiKey });
  model = ai.models.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: DATEC_KNOWLEDGE_BASE,
  });

  return model;
};

export const startChat = async () => {
  if (!model) {
    initializeGemini();
  }
  
  if (model) {
    chatSession = model.startChat({
      history: [],
    });
    return true;
  }
  return false;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    if (!chatSession) {
      const success = await startChat();
      if (!success) return "Erro: API Key não configurada. Por favor, configure a chave API.";
    }

    if (chatSession) {
      const result = await chatSession.sendMessage(message);
      return result.response.text();
    }
    
    return "Erro de conexão com o serviço de IA.";
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "Desculpe, estou tendo dificuldades para processar sua solicitação no momento.";
  }
};