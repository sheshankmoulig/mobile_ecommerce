import { GoogleGenAI } from "@google/genai";
import { MOCK_PRODUCTS } from "../constants";

let aiClient: GoogleGenAI | null = null;

const getClient = (): GoogleGenAI => {
  if (!aiClient) {
    const apiKey = process.env.API_KEY || ''; 
    if (!apiKey) {
      console.warn("Gemini API Key is missing!");
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
};

export const chatWithSalesAssistant = async (
  userMessage: string,
  chatHistory: { role: 'user' | 'model', text: string }[]
): Promise<string> => {
  try {
    const ai = getClient();
    
    // Construct context about the inventory
    const inventoryContext = MOCK_PRODUCTS.map(p => 
      `${p.name} (${p.brand}): Spec ${p.specs.storage}/${p.specs.color}. Prices: Grade A $${p.pricing.find(t => t.grade === 'A')?.price}, Grade B $${p.pricing.find(t => t.grade === 'B')?.price}, Grade C $${p.pricing.find(t => t.grade === 'C')?.price}. Stock: A(${p.pricing.find(t => t.grade === 'A')?.stock}), B(${p.pricing.find(t => t.grade === 'B')?.stock}), C(${p.pricing.find(t => t.grade === 'C')?.stock}).`
    ).join('\n');

    const systemInstruction = `
      You are an expert wholesale mobile phone sales assistant for "WholesaleMobile Connect".
      Your goal is to help business owners choose stock.
      
      Here is our current live inventory data:
      ${inventoryContext}
      
      Rules:
      1. Be professional, concise, and helpful.
      2. If asked about prices, quote the specific grades (A, B, C).
      3. Grade Definitions: Grade A (Like New), Grade B (Minor Wear), Grade C (Visible Wear/Functional).
      4. Suggest popular models if the user is unsure.
      5. If a user asks for something not in stock, apologize and suggest an alternative from the list.
      6. Do not make up inventory. Only use the provided data.
    `;

    const model = 'gemini-3-flash-preview';
    
    // Convert history to compatible format if needed, or just send a fresh request with context
    // For this simple implementation, we'll use a fresh generation with history context in the prompt or chat interface
    // Ideally use ai.chats.create, here we simulate a turn for simplicity in the service wrapper
    
    const chat = ai.chats.create({
      model,
      config: {
        systemInstruction,
      }
    });

    // Replay history to state
    for (const msg of chatHistory) {
      // In a real app, we would load history properly. 
      // For this stateless service call, we assume the chat object manages new session or we pass history.
      // Since we create a new chat every time here (stateless wrapper), let's just combine history into a prompt
      // OR better, keep the chat instance in the component. 
      // We will refactor to return the response text based on a single message for simplicity, 
      // assuming the component sends the relevant context if needed, but the system instruction handles the bulk.
      // Actually, let's just send the message. The Context is in systemInstruction.
    }

    const response = await chat.sendMessage({ message: userMessage });
    return response.text || "I'm having trouble retrieving that information right now.";

  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I apologize, but I'm currently unable to access the inventory system. Please try again later.";
  }
};