export enum ZodiacSign {
  Aries = "Aries",
  Taurus = "Taurus",
  Gemini = "Gemini",
  Cancer = "Cancer",
  Leo = "Leo",
  Virgo = "Virgo",
  Libra = "Libra",
  Scorpio = "Scorpio",
  Sagittarius = "Sagittarius",
  Capricorn = "Capricorn",
  Aquarius = "Aquarius",
  Pisces = "Pisces"
}

export interface HoroscopeData {
  sign: ZodiacSign;
  date: string;
  prediction: string;
  luckyNumber: number;
  luckyColor: string;
  mood: string;
}

export interface TarotCard {
  name: string;
  image: string; // Placeholder URL or local asset logic
  description: string; // From API
  upright: boolean;
}

export interface TarotReading {
  question: string;
  cards: TarotCard[];
  interpretation: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
