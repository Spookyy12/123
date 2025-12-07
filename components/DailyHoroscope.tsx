import React, { useState, useEffect } from 'react';
import { ZodiacSign, HoroscopeData } from '../types';
import { getDailyHoroscope } from '../services/geminiService';
import { Loader2, Sparkles, AlertCircle, RefreshCw, ArrowRight } from 'lucide-react';
import ZodiacSelector from './ZodiacSelector';
import { Link } from 'react-router-dom';

const DailyHoroscope: React.FC = () => {
  const [sign, setSign] = useState<ZodiacSign | null>(null);
  const [horoscope, setHoroscope] = useState<HoroscopeData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (sign) {
      fetchHoroscope(sign);
    }
  }, [sign]);

  const fetchHoroscope = async (selectedSign: ZodiacSign) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getDailyHoroscope(selectedSign);
      setHoroscope(data);
    } catch (err) {
      setError("Космическая связь прервана. Попробуйте еще раз.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-fade-in pb-12">
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-display text-[#4A3B32] tracking-wider">Гороскоп на сегодня</h2>
        <p className="text-[#8C7B6B] font-light text-lg">Выберите знак зодиака, чтобы узнать послание звезд</p>
      </div>

      <ZodiacSelector onSelect={setSign} selectedSign={sign || undefined} />

      <div className="min-h-[350px] flex items-center justify-center relative">
        {loading ? (
          <div className="flex flex-col items-center text-[#B09B82] space-y-4">
            <div className="relative">
              <div className="absolute inset-0 bg-[#E6D5B8] rounded-full blur-xl opacity-50 animate-pulse"></div>
              <Loader2 className="w-12 h-12 animate-spin relative z-10" />
            </div>
            <p className="font-serif italic animate-pulse">Спрашиваем у звезд...</p>
          </div>
        ) : error ? (
           <div className="flex flex-col items-center text-red-400 glass-panel p-8 rounded-2xl">
            <AlertCircle className="w-8 h-8 mb-2" />
            <p>{error}</p>
          </div>
        ) : horoscope ? (
          <div className="w-full space-y-8">
            <div className="glass-panel p-8 md:p-12 rounded-3xl w-full relative overflow-hidden transition-all duration-700 animate-fade-in border-t border-white">
              {/* Background Decor */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#E6D5B8] rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#D4C5B0] rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-[#4A3B32]/10 pb-6">
                  <div>
                    <h3 className="text-3xl font-display text-[#4A3B32] mb-1">{horoscope.sign}</h3>
                    <p className="text-[#8C7B6B] font-serif italic">{horoscope.date}</p>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-6 md:mt-0">
                    <div className="flex flex-col items-center bg-white/50 px-5 py-2 rounded-2xl shadow-sm border border-white">
                      <span className="text-[10px] text-[#8C7B6B] uppercase tracking-widest font-bold mb-1">Настроение</span>
                      <span className="font-serif text-[#4A3B32] text-lg">{horoscope.mood}</span>
                    </div>
                     <div className="flex flex-col items-center bg-white/50 px-5 py-2 rounded-2xl shadow-sm border border-white">
                      <span className="text-[10px] text-[#8C7B6B] uppercase tracking-widest font-bold mb-1">Число</span>
                      <span className="font-serif text-[#C19A6B] text-lg font-bold">{horoscope.luckyNumber}</span>
                    </div>
                     <div className="flex flex-col items-center bg-white/50 px-5 py-2 rounded-2xl shadow-sm border border-white">
                      <span className="text-[10px] text-[#8C7B6B] uppercase tracking-widest font-bold mb-1">Цвет</span>
                      <span className="font-serif text-[#4A3B32] text-lg flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full border border-black/10" style={{ backgroundColor: horoscope.luckyColor }}></span>
                        {horoscope.luckyColor}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="prose prose-stone max-w-none">
                  <p className="text-lg md:text-xl leading-relaxed text-[#5D4E43] font-serif first-letter:text-4xl first-letter:font-display first-letter:float-left first-letter:mr-2 first-letter:text-[#4A3B32]">
                    {horoscope.prediction}
                  </p>
                </div>
                
                <div className="mt-10 flex justify-center">
                  <button 
                    onClick={() => fetchHoroscope(horoscope.sign)}
                    className="group flex items-center gap-2 px-6 py-2 rounded-full text-sm text-[#8C7B6B] hover:text-[#4A3B32] hover:bg-white/50 transition-all duration-300"
                  >
                    <RefreshCw className="w-4 h-4 transition-transform group-hover:rotate-180" />
                    Обновить прогноз
                  </button>
                </div>
              </div>
            </div>

            {/* CTA Banner */}
            <div className="bg-[#4A3B32] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between text-[#F5F1E6] shadow-xl gap-6">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/10 rounded-full">
                    <Sparkles className="w-6 h-6 text-[#C19A6B]" />
                  </div>
                  <div>
                    <h4 className="font-display text-xl mb-1">Хотите узнать больше?</h4>
                    <p className="text-sm opacity-80 font-serif max-w-md">Общий гороскоп — это лишь верхушка айсберга. Закажите персональный Соляр (прогноз на год), чтобы узнать свои личные тренды.</p>
                  </div>
               </div>
               <Link 
                 to="/services" 
                 className="whitespace-nowrap px-6 py-3 bg-[#C19A6B] hover:bg-[#A88659] rounded-xl font-bold transition-colors flex items-center gap-2"
               >
                 Выбрать услугу <ArrowRight className="w-4 h-4" />
               </Link>
            </div>
          </div>
        ) : (
          <div className="text-[#A89F91] italic font-serif text-lg animate-float">
            Выберите знак выше, чтобы начать...
          </div>
        )}
      </div>
    </div>
  );
};

export default DailyHoroscope;