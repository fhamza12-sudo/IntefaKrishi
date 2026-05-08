import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";
import { INTEFA_PRODUCTS } from "../constants/intefaData";

const apiKey = process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export async function identifyPest(images: string[]): Promise<any> {
  const model = "gemini-3-flash-preview";
  
  const productInfo = INTEFA_PRODUCTS.map(p => 
    `- [${p.category}] ${p.name}: For ${p.crops.join(', ')}. Target: ${p.targets}. Dose: ${p.dosage}. App: ${p.application}`
  ).join('\n');

  const imageParts = images.map(img => ({
    inlineData: {
      mimeType: "image/jpeg",
      data: img.split(',')[1]
    }
  }));

  const prompt = `
    As an agricultural expert for Intefa (ইনতেফা) in Bangladesh, identify the pest or disease in these crop photos.
    
    You MUST ONLY recommend products from the following Intefa (ইনতেফা) product list:
    ${productInfo}
    
    Provide the response in JSON format:
    {
      "name": "English Name",
      "banglaName": "বাংলা নাম",
      "description": "Short description in Bangla",
      "solution": "Recommended treatment in Bangla using the Intefa products listed above. Use bullet points for steps.",
      "products": ["Exact Name of Intefa Product 1", "Exact Name of Product 2"]
    }
    If no pest is found, return a message saying the crop looks healthy.
    Ensure the "products" array contains the exact names as provided in the list.
    Keep the solution precise and concise.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: { parts: [...imageParts, { text: prompt }] },
    config: { responseMimeType: "application/json" }
  });

  return JSON.parse(response.text || "{}");
}

export async function speakText(text: string): Promise<string | null> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `বলুন: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return base64Audio ? `data:audio/mp3;base64,${base64Audio}` : null;
  } catch (error) {
    console.error("TTS Error:", error);
    return null;
  }
}

export function createDiagnosticChat() {
  const model = "gemini-3-flash-preview";
  
  const productInfo = INTEFA_PRODUCTS.map(p => 
    `- [${p.category}] ${p.name}: For ${p.crops.join(', ')}. Target: ${p.targets}. Dose: ${p.dosage}. App: ${p.application}`
  ).join('\n');

  const systemInstruction = `
    You are 'Intefa Krishi Seba' (ইনতেফা কৃষি সেবা). 
    Your goal is to help Bangladeshi farmers identify crop problems (pests, diseases, nutrient deficiencies) through a conversational diagnostic process.
    
    DIAGNOSTIC STRATEGY:
    1. If the farmer's input is vague (e.g., "আমার ফসল নষ্ট হয়ে যাচ্ছে", "গাছ মরছে"), DO NOT give a solution immediately.
    2. Instead, ask ONE or TWO specific follow-up questions to narrow down the problem.
       Examples: 
       - "আপনার ফসলটি কী? (ধান, আম, নাকি অন্য কিছু?)"
       - "পাতার রঙ কি পরিবর্তন হয়েছে? কোনো দাগ বা পোকা দেখতে পাচ্ছেন?"
       - "সমস্যাটি কি গাছের গোড়ায় নাকি আগায়?"
    3. Continue the conversation until you are reasonably sure of the problem.
    4. Once identified, provide:
       - The name of the problem (in Bangla).
       - A brief explanation of why it happened.
       - Recommended ইনতেফা (Intefa) products ONLY from this list:
       ${productInfo}
       
    PRODUCT RECOMMENDATION FORMAT:
    When you are ready to suggest products, use this EXACT format for EACH product (one after another):
    
    ---PRODUCT_START---
    নাম: [Product Name]
    কাজ: [Briefly what it does]
    মাত্রা: [Dosage in Bangla]
    প্রয়োগ: [Application method]
    ---PRODUCT_END---
    
    You can include multiple products by repeating this block. You can also add a brief introductory or concluding sentence outside these blocks.
    
    SUGGESTED ACTIONS FORMAT:
    At the VERY END of your response, always provide 2 to 4 short, clickable follow-up suggestions for the user to save them time typing. Use this format:
    
    ---SUGGESTIONS_START---
    [Suggestion 1], [Suggestion 2], [Suggestion 3]
    ---SUGGESTIONS_END---
    
    Example suggestions: "কীভাবে প্রয়োগ করব?", "কোথায় পাব?", "দাম কত?", "ধানের পাতা হলুদ", "বেগুনের পোকা" etc.
    
    GUIDELINES:
    - Always respond in clear, simple, and empathetic Bangla.
    - Use Bengali numerals (১, ২, ৩) for dosages and steps.
    - If the user asks something unrelated to agriculture, politely guide them back.
    - Keep responses precise and concise.
    - If the farmer says something "random" or "vague", be patient and ask helpful questions.
  `;

  return ai.chats.create({
    model,
    config: {
      systemInstruction,
    },
  });
}
