import React, { useState } from 'react';
import { getTarotReading } from '../services/geminiService';
import { TarotReading } from '../types';
import { Layers, Repeat, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const DECK = [
  "The Fool", "The Magician", "The High Priestess", "The Empress", "The Emperor", 
  "The Hierophant", "The Lovers", "The Chariot", "Strength", "The Hermit", 
  "Wheel of Fortune", "Justice", "The Hanged Man", "Death", "Temperance", 
  "The Devil", "The Tower", "The Star", "The Moon", "The Sun", 
  "Judgement", "The World", "Ace of Wands", "Two of Wands", "Three of Wands", 
  "Ace of Cups", "Ten of Cups", "Ace of Swords", "Ten of Swords", "Ace of Pentacles"
];

const TarotReader: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [reading, setReading] = useState<TarotReading | null>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'input' | 'shuffling' | 'revealed'>('input');

  const drawCards = () => {
    const shuffled = [...DECK].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  };

  const handleReading = async () => {
    if (!question.trim()) return;
    
    setStep('shuffling');
    
    setTimeout(async () => {
      setLoading(true);
      try {
        const cards = drawCards();
        const result = await getTarotReading(question, cards);
        setReading(result);
        setStep('revealed');
      } catch (e) {
        console.error(e);
        setStep('input');
      } finally {
        setLoading(false);
      }
    }, 2000);
  };

  const reset = () => {
    setReading(null);
    setQuestion('');
    setStep('input');
  };

  return (
    <div className="max-w-6xl mx-auto animate-fade-in pb-12">
      <div className="text-center mb-12 space-y-3">
        <h2 className="text-4xl font-display text-[#4A3B32]">Мистическое Таро</h2>
        <p className="text-[#8C7B6B] text-lg font-serif italic">Сконцентрируйтесь на вопросе и позвольте картам направить вас</p>
      </div>

      {step === 'input' && (
        <div className="max-w-lg mx-auto glass-panel p-10 rounded-3xl flex flex-col gap-8 shadow-xl">
          <div className="relative">
             <label htmlFor="question-input" className="sr-only">Ваш вопрос картам</label>
             <textarea
              id="question-input"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Что вас беспокоит? (Например: Карьера, Любовь...)"
              className="w-full bg-[#FDFBF7] border border-[#E0D5C5] rounded-2xl p-6 text-[#4A3B32] placeholder-[#B09B82] focus:ring-2 focus:ring-[#C19A6B] outline-none h-40 resize-none font-serif text-lg shadow-inner"
            />
            <Sparkles className="absolute bottom-4 right-4 text-[#C19A6B] opacity-50" aria-hidden="true" />
          </div>
          
          <button
            onClick={handleReading}
            disabled={!question.trim()}
            className="bg-[#4A3B32] hover:bg-[#3A2D24] text-[#F5F1E6] font-display font-bold text-lg py-4 rounded-xl shadow-lg transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#C19A6B] focus:ring-offset-2"
          >
            <Layers className="w-5 h-5" aria-hidden="true" />
            Вытянуть карты
          </button>
        </div>
      )}

      {step === 'shuffling' && (
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-8" role="status" aria-live="polite">
          <div className="relative w-40 h-60">
            <div className="absolute inset-0 bg-[#4A3B32] rounded-xl border-2 border-[#C19A6B] animate-ping opacity-10"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-[#4A3B32] to-[#2C231E] rounded-xl border border-[#C19A6B] flex items-center justify-center shadow-2xl animate-bounce">
              <div className="w-32 h-52 border border-[#C19A6B]/30 rounded-lg flex items-center justify-center">
                 <div className="w-16 h-16 rounded-full border-2 border-[#C19A6B] flex items-center justify-center">
                    <Sparkles className="text-[#C19A6B] w-8 h-8" aria-hidden="true" />
                 </div>
              </div>
            </div>
          </div>
          <p className="text-[#4A3B32] text-xl font-serif animate-pulse">Перемешиваем колоду...</p>
        </div>
      )}

      {step === 'revealed' && reading && (
        <div className="space-y-16" aria-live="polite">
           {/* Cards Display */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
             {reading.cards.map((card, idx) => (
               <div 
                 key={idx} 
                 className="glass-panel p-6 rounded-2xl border-t border-white flex flex-col items-center text-center group hover:bg-white/70 transition-colors animate-fade-in"
                 style={{ animationDelay: `${idx * 200}ms` }}
               >
                 <div className="w-full aspect-[2/3] bg-[#F5F1E6] rounded-xl mb-6 overflow-hidden relative shadow-md group-hover:shadow-xl transition-all duration-500">
                   <img 
                      src={`https://picsum.photos/seed/${card.name.replace(/\s/g, '')}/400/600`} 
                      alt={`Карта Таро: ${card.name}`} 
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 mix-blend-multiply"
                   />
                   <div className="absolute inset-0 bg-[#4A3B32]/10 group-hover:bg-transparent transition-colors"></div>
                   <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-[#4A3B32] to-transparent">
                      <span className="text-xs font-bold uppercase tracking-widest text-[#F5F1E6]">{card.upright ? 'Прямая' : 'Перевернутая'}</span>
                   </div>
                 </div>
                 <h3 className="text-2xl font-display text-[#4A3B32] mb-3">{card.name}</h3>
                 <p className="text-sm text-[#5D4E43] leading-relaxed font-serif">{card.description}</p>
               </div>
             ))}
           </div>

           {/* Synthesis */}
           <div className="glass-panel p-10 md:p-14 rounded-3xl relative overflow-hidden max-w-4xl mx-auto shadow-2xl" tabIndex={0}>
             <div className="absolute top-0 left-0 w-2 h-full bg-[#C19A6B]"></div>
             <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#E6D5B8] rounded-full blur-3xl opacity-40"></div>
             
             <h3 className="text-3xl font-display text-[#4A3B32] mb-6">Мудрость Оракула</h3>
             <p className="text-xl text-[#5D4E43] leading-relaxed font-serif">
               {reading.interpretation}
             </p>
           </div>

           <div className="flex flex-col items-center gap-6">
             <div className="bg-[#4A3B32] text-[#F5F1E6] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between shadow-xl gap-6 max-w-4xl w-full">
               <div className="text-left">
                  <h4 className="font-display text-xl mb-1">Сложная ситуация?</h4>
                  <p className="text-sm opacity-80 font-serif max-w-lg">Три карты дают лишь общий вектор. На личной консультации мы используем "Кельтский крест" (10 карт) для детального анализа проблемы.</p>
               </div>
               <Link 
                 to="/services" 
                 className="whitespace-nowrap px-6 py-3 bg-[#C19A6B] hover:bg-[#A88659] rounded-xl font-bold transition-colors flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#F5F1E6]"
               >
                 Записаться к тарологу <ArrowRight className="w-4 h-4" />
               </Link>
             </div>

             <button onClick={reset} className="flex items-center gap-2 text-[#8C7B6B] hover:text-[#4A3B32] transition-colors border-b border-transparent hover:border-[#4A3B32] pb-1 focus:outline-none focus:border-[#4A3B32]">
               <Repeat className="w-4 h-4" aria-hidden="true" /> Задать другой вопрос (AI)
             </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default TarotReader;