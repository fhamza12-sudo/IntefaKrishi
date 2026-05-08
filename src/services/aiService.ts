import { GoogleGenAI } from "@google/genai";
import { INTEFA_PRODUCTS } from "../constants/intefaData";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface FarmingAdviceParams {
  crops: string[];
  weather: {
    temp: number;
    condition: string;
    humidity: number;
  };
  location: string;
}

export async function getPersonalizedFarmingAdvice(params: FarmingAdviceParams) {
  const model = "gemini-3-flash-preview";
  
  const productInfo = INTEFA_PRODUCTS.map(p => 
    `- [${p.category}] ${p.name} (${p.ingredients}): For ${p.crops.join(', ')}. Target: ${p.targets}. Dose: ${p.dosage}. App: ${p.application}`
  ).join('\n');

  const prompt = `
    You are an expert agricultural advisor for Bangladeshi farmers. 
    Provide short, simple, and direct farming advice. Avoid wordy or technical jargon.
    
    Crops: ${params.crops.join(', ')}
    Weather: ${params.weather.temp}°C, ${params.weather.condition}
    Location: ${params.location}
    
    You have access to the following ইনতেফা (Intefa) products data (Herbicides, Fungicides, Pesticides, Fertilizers):
    ${productInfo}
    
    Instructions:
    1. Give 2-3 bullet points of direct action based on the crops and current weather.
    2. Do not include any introductory sentences mentioning the location, weather condition, or temperature. Start directly with the bullet points.
    3. If pest, disease, or weed control is relevant for the selected crops (${params.crops.join(', ')}), prescribe the exact ইনতেফা (Intefa) product from the list above with its dosage and application method.
    3. If fertilizer is needed for the growth stage or land preparation, suggest the relevant ইনতেফা (Intefa) fertilizer.
    4. Keep it extremely concise and in Bengali.
    5. Use Bengali numerals for numbers.
    6. Return the response in Markdown format.
    7. Use bullet points and bold text for product names to make it user-friendly.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
    });
    
    return response.text;
  } catch (error) {
    console.error("Error fetching AI advice:", error);
    return "দুঃখিত, এই মুহূর্তে পরামর্শ পাওয়া যাচ্ছে না। দয়া করে পরে চেষ্টা করুন।";
  }
}

export interface CalendarAdviceParams {
  crop: string;
  month: string;
  location: string;
  weather?: string;
}

export async function getCalendarAdvice(params: CalendarAdviceParams) {
  const model = "gemini-3-flash-preview";
  
  const productInfo = INTEFA_PRODUCTS.map(p => 
    `- ${p.name}: For ${p.crops.join(', ')}. Target: ${p.targets}. Dose: ${p.dosage}. App: ${p.application}`
  ).join('\n');

  const prompt = `
    You are an expert agricultural advisor for Bangladeshi farmers. 
    Provide a detailed "Agri Calendar" advice for the crop: ${params.crop} in the month of ${params.month}.
    Location: ${params.location}
    ${params.weather ? `Current Weather: ${params.weather}` : ''}
    
    You MUST provide the advice in three clear sections in Bengali:
    1. **কী করবেন (What to do):** List the key activities for this month.
    2. **কীভাবে করবেন (How to do):** Explain the steps and methods.
    3. **কখন করবেন (When to do):** Specify the timing or conditions.
    
    If any pest or disease is common for ${params.crop} in ${params.month}, recommend the exact ইনতেফা (Intefa) product from this list:
    ${productInfo}
    
    Guidelines:
    - Use simple, empathetic Bengali.
    - Use Bengali numerals.
    - Be precise and practical.
    - Return in Markdown format.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching calendar advice:", error);
    return "দুঃখিত, তথ্য পাওয়া যায়নি।";
  }
}
