import { GoogleGenAI, Type, Chat } from "@google/genai";
import { ZodiacSign, HoroscopeData, TarotReading } from "../types";

const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

// Helper to check API Key availability
export const hasApiKey = (): boolean => !!apiKey;

const CACHE_DURATION = 60 * 60 * 1000; // 1 hour in milliseconds

/**
 * Generates a daily horoscope for a specific sign.
 */
export const getDailyHoroscope = async (sign: ZodiacSign): Promise<HoroscopeData> => {
  // Check cache first
  const cacheKey = `diana_horoscope_${sign}`;
  const cachedData = localStorage.getItem(cacheKey);

  if (cachedData) {
    try {
      const { timestamp, data } = JSON.parse(cachedData);
      // Check if cache is fresh (less than 1 hour old)
      if (Date.now() - timestamp < CACHE_DURATION) {
        return data as HoroscopeData;
      }
    } catch (e) {
      console.warn("Invalid cache data found, clearing...", e);
      localStorage.removeItem(cacheKey);
    }
  }

  if (!hasApiKey()) throw new Error("API Key missing");

  // Map English enum to Russian for better context in prompt
  const signMap: Record<string, string> = {
    "Aries": "Овен", "Taurus": "Телец", "Gemini": "Близнецы", "Cancer": "Рак",
    "Leo": "Лев", "Virgo": "Дева", "Libra": "Весы", "Scorpio": "Скорпион",
    "Sagittarius": "Стрелец", "Capricorn": "Козерог", "Aquarius": "Водолей", "Pisces": "Рыбы"
  };

  const russianSign = signMap[sign] || sign;

  const prompt = `Сгенерируй мистический и глубокий гороскоп на сегодня для знака зодиака ${russianSign}.
  Дата: ${new Date().toLocaleDateString('ru-RU')}.
  Включи счастливое число, счастливый цвет и текущее настроение (одним-двумя словами).
  Ответ должен быть на русском языке.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          sign: { type: Type.STRING },
          date: { type: Type.STRING },
          prediction: { type: Type.STRING },
          luckyNumber: { type: Type.INTEGER },
          luckyColor: { type: Type.STRING },
          mood: { type: Type.STRING },
        },
        required: ["sign", "date", "prediction", "luckyNumber", "luckyColor", "mood"]
      },
      systemInstruction: "Ты Диана, мудрый астролог. Говори элегантно, используй красивые метафоры. Язык: Русский.",
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from Oracle");
  
  const result = JSON.parse(text) as HoroscopeData;

  // Save to cache with timestamp
  try {
    localStorage.setItem(cacheKey, JSON.stringify({
      timestamp: Date.now(),
      data: result
    }));
  } catch (e) {
    console.warn("Failed to save horoscope to cache", e);
  }

  return result;
};

/**
 * Interprets a birth chart based on birth details.
 */
export const interpretBirthChart = async (birthDate: string, birthTime: string, birthPlace: string): Promise<string> => {
  if (!hasApiKey()) throw new Error("API Key missing");

  const prompt = `Интерпретируй натальную карту для человека, родившегося ${birthDate} в ${birthTime}, город ${birthPlace}.
  Сделай акцент на Солнце, Луне и Асценденте.
  Опиши психологический портрет, сильные и слабые стороны.
  Используй Markdown для форматирования. Язык: Русский.
  Стиль: Поддерживающий, глубокий, эзотерический.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      systemInstruction: "Ты опытный астролог. Анализируй натальную карту на русском языке.",
    }
  });

  return response.text || "Звезды сейчас скрыты туманом.";
};

/**
 * Performs a Tarot reading.
 */
export const getTarotReading = async (question: string, drawnCards: string[]): Promise<TarotReading> => {
  if (!hasApiKey()) throw new Error("API Key missing");

  const prompt = `Сделай расклад Таро (3 карты) на вопрос: "${question}".
  Выпавшие карты: ${drawnCards.join(", ")}.
  Дай интерпретацию каждой карты в контексте вопроса, а затем общий совет (синтез).
  Верни JSON. Весь текст должен быть на русском языке.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          cards: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                upright: { type: Type.BOOLEAN },
                image: { type: Type.STRING } 
              }
            }
          },
          interpretation: { type: Type.STRING }
        }
      },
      systemInstruction: "Ты талантливый таролог. Интерпретируй карты с интуицией и эмпатией на русском языке.",
    }
  });

   const text = response.text;
   if (!text) throw new Error("Карты молчат.");
   return JSON.parse(text) as TarotReading;
};

/**
 * Creates a chat session with the AI Astrologer.
 */
export const createAstrologerChat = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `Ты Диана, ИИ-астролог. 
      Ты помогаешь пользователям понять гороскопы, натальные карты и таро.
      Ты мистическая, добрая и мудрая.
      Отвечай на русском языке. Будь лаконичной, но поэтичной.`,
    }
  });
};