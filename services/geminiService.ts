
import { GoogleGenAI, Type } from "@google/genai";

export const getDailySpiritualAdvice = async () => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "أعطني آية قرآنية قصيرة مناسبة لبداية اليوم مع ذكر اسم السورة ورقم الآية، بلغة عربية فصحى بتنسيق JSON.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            surah: { type: Type.STRING },
            verseNumber: { type: Type.NUMBER }
          },
          required: ["text", "surah", "verseNumber"]
        }
      }
    });
    
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error fetching daily advice:", error);
    return {
      text: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
      surah: "الشرح",
      verseNumber: 6
    };
  }
};

export const findNearbyMosques = async (lat: number, lng: number) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "أين توجد أقرب المساجد من موقعي الحالي؟ يرجى توفير القائمة مع الروابط.",
      config: {
        tools: [{googleMaps: {}}],
        toolConfig: {
          retrievalConfig: {
            latLng: {
              latitude: lat,
              longitude: lng
            }
          }
        }
      },
    });
    return {
      text: response.text,
      links: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Maps error:", error);
    return { text: "عذراً، لم نتمكن من العثور على مساجد قريبة حالياً.", links: [] };
  }
};
