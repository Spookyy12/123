import React from 'react';
import { ZodiacSign } from '../types';
import { Star } from 'lucide-react';

interface ZodiacSelectorProps {
  onSelect: (sign: ZodiacSign) => void;
  selectedSign?: ZodiacSign;
}

const signs = Object.values(ZodiacSign);

const signTranslations: Record<ZodiacSign, string> = {
  [ZodiacSign.Aries]: "Овен",
  [ZodiacSign.Taurus]: "Телец",
  [ZodiacSign.Gemini]: "Близнецы",
  [ZodiacSign.Cancer]: "Рак",
  [ZodiacSign.Leo]: "Лев",
  [ZodiacSign.Virgo]: "Дева",
  [ZodiacSign.Libra]: "Весы",
  [ZodiacSign.Scorpio]: "Скорпион",
  [ZodiacSign.Sagittarius]: "Стрелец",
  [ZodiacSign.Capricorn]: "Козерог",
  [ZodiacSign.Aquarius]: "Водолей",
  [ZodiacSign.Pisces]: "Рыбы"
};

const ZodiacSelector: React.FC<ZodiacSelectorProps> = ({ onSelect, selectedSign }) => {
  return (
    <div 
      className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 p-2"
      role="group" 
      aria-label="Выберите знак зодиака"
    >
      {signs.map((sign) => (
        <button
          key={sign}
          onClick={() => onSelect(sign)}
          aria-label={`Выбрать знак ${signTranslations[sign]}`}
          aria-pressed={selectedSign === sign}
          className={`group flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-500 relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#C19A6B] focus:ring-offset-2 focus:ring-offset-[#FDFBF7]
            ${selectedSign === sign 
              ? 'bg-[#E6D5B8] text-[#4A3B32] shadow-lg scale-105 border border-[#C1A88B]' 
              : 'glass-panel text-[#786C5E] hover:bg-white/80 hover:text-[#4A3B32] border border-transparent hover:border-[#E6D5B8]'
            }`}
        >
          {selectedSign === sign && (
            <div className="absolute inset-0 bg-gradient-to-t from-white/40 to-transparent pointer-events-none" />
          )}
          
          <div className="mb-2 transition-transform duration-300 group-hover:-translate-y-1">
             <Star className={`w-5 h-5 ${selectedSign === sign ? 'fill-[#4A3B32] text-[#4A3B32]' : 'text-[#B09B82]'}`} aria-hidden="true" />
          </div>
          <span className="text-xs sm:text-sm font-serif font-semibold tracking-wide">{signTranslations[sign]}</span>
        </button>
      ))}
    </div>
  );
};

export default ZodiacSelector;