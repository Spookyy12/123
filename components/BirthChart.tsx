import React, { useState } from 'react';
import { interpretBirthChart } from '../services/geminiService';
import { Loader2, MapPin, Calendar, Clock, Sparkles, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Link } from 'react-router-dom';

const BirthChart: React.FC = () => {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    place: ''
  });
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.date || !formData.time || !formData.place) return;

    setLoading(true);
    try {
      const text = await interpretBirthChart(formData.date, formData.time, formData.place);
      setResult(text);
    } catch (error) {
      console.error(error);
      setResult("Не удалось рассчитать карту в данный момент.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in pb-12">
      <div className="md:col-span-1 space-y-6">
        <div className="glass-panel p-8 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#E6D5B8] to-transparent opacity-20 rounded-full blur-2xl"></div>
          
          <h2 className="text-2xl font-display mb-6 flex items-center gap-3 text-[#4A3B32]">
            <Sparkles className="w-5 h-5 text-[#C19A6B]" aria-hidden="true" />
            Данные рождения
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
            <div>
              <label htmlFor="date" className="block text-xs font-bold text-[#8C7B6B] uppercase tracking-wider mb-2">Дата рождения</label>
              <div className="relative group">
                <Calendar className="absolute left-3 top-3 w-4 h-4 text-[#8C7B6B] group-focus-within:text-[#4A3B32] transition-colors" aria-hidden="true" />
                <input
                  id="date"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-[#FDFBF7] border border-[#E0D5C5] rounded-xl py-2.5 pl-10 pr-3 text-[#4A3B32] focus:ring-2 focus:ring-[#C19A6B]/50 focus:border-[#C19A6B] outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="time" className="block text-xs font-bold text-[#8C7B6B] uppercase tracking-wider mb-2">Время рождения</label>
              <div className="relative group">
                <Clock className="absolute left-3 top-3 w-4 h-4 text-[#8C7B6B] group-focus-within:text-[#4A3B32] transition-colors" aria-hidden="true" />
                <input
                  id="time"
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full bg-[#FDFBF7] border border-[#E0D5C5] rounded-xl py-2.5 pl-10 pr-3 text-[#4A3B32] focus:ring-2 focus:ring-[#C19A6B]/50 focus:border-[#C19A6B] outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="place" className="block text-xs font-bold text-[#8C7B6B] uppercase tracking-wider mb-2">Место рождения</label>
              <div className="relative group">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-[#8C7B6B] group-focus-within:text-[#4A3B32] transition-colors" aria-hidden="true" />
                <input
                  id="place"
                  type="text"
                  name="place"
                  placeholder="Город, Страна"
                  value={formData.place}
                  onChange={handleChange}
                  className="w-full bg-[#FDFBF7] border border-[#E0D5C5] rounded-xl py-2.5 pl-10 pr-3 text-[#4A3B32] focus:ring-2 focus:ring-[#C19A6B]/50 focus:border-[#C19A6B] outline-none transition-all"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#4A3B32] hover:bg-[#3A2D24] text-[#FDFBF7] font-serif font-medium py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg flex justify-center items-center gap-2 mt-2 focus:outline-none focus:ring-2 focus:ring-[#C19A6B] focus:ring-offset-2"
              aria-live="polite"
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5" aria-hidden="true" /> : 'Рассчитать карту'}
              {loading && <span className="sr-only">Загрузка...</span>}
            </button>
          </form>
        </div>
        
        <div className="text-xs text-[#8C7B6B] p-4 text-center italic" id="chart-hint">
          <p>Точное время рождения критически важно для определения Асцендента (Восходящего знака).</p>
        </div>
      </div>

      <div className="md:col-span-2 space-y-8" aria-live="polite">
        {result ? (
          <>
            <div className="glass-panel p-10 rounded-3xl min-h-[400px] border-t border-white animate-fade-in" tabIndex={0} role="region" aria-label="Результат интерпретации">
              <h3 className="text-3xl font-display text-[#4A3B32] mb-8 border-b border-[#4A3B32]/10 pb-4">Космический паспорт</h3>
              <div className="prose prose-stone prose-headings:font-serif prose-headings:text-[#4A3B32] prose-p:text-[#5D4E43] prose-strong:text-[#C19A6B] max-w-none">
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>
            </div>

             {/* CTA Banner */}
             <div className="bg-[#E6D5B8]/30 border border-[#C19A6B] rounded-2xl p-6 flex flex-col items-center text-center gap-4">
                <h4 className="font-display text-xl text-[#4A3B32]">Это лишь 10% от полного разбора</h4>
                <p className="text-[#786C5E] font-serif text-sm">Искусственный интеллект дает обобщенную информацию. Профессиональный разбор натальной карты учитывает нюансы аспектов, которые машина не видит.</p>
                <Link 
                  to="/services" 
                  className="px-8 py-3 bg-[#4A3B32] text-[#F5F1E6] rounded-xl font-bold hover:bg-[#3A2D24] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C19A6B] focus:ring-offset-2"
                >
                  Заказать полный разбор
                </Link>
             </div>
          </>
        ) : (
          <div className="glass-panel p-8 rounded-3xl h-full flex flex-col items-center justify-center text-[#A89F91] space-y-6 min-h-[400px]">
            <div className="p-6 bg-white/40 rounded-full">
               <Sparkles className="w-12 h-12 text-[#C19A6B] opacity-60" aria-hidden="true" />
            </div>
            <p className="text-center max-w-xs font-serif text-lg">Введите данные рождения, чтобы открыть тайны, записанные на небесах в момент вашего появления.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BirthChart;