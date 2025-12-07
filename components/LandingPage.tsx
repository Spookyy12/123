import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Star, Moon, Sun } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="space-y-24 animate-fade-in pb-12">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center text-center px-4">
        {/* Abstract Background Shapes */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E6D5B8]/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
        
        <div className="max-w-4xl space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 border border-[#E6D5B8] backdrop-blur-sm text-[#8C7B6B] text-xs font-bold tracking-widest uppercase mb-4 animate-float">
            <Sparkles className="w-3 h-3 text-[#C19A6B]" />
            Профессиональная Астрология
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display text-[#4A3B32] leading-tight">
            Раскройте свой <br />
            <span className="italic text-[#C19A6B]">Звездный Потенциал</span>
          </h1>
          
          <p className="text-xl text-[#786C5E] font-serif max-w-2xl mx-auto leading-relaxed">
            Я Диана, ваш проводник в мире звезд. Помогаю найти предназначение, гармонию в отношениях и ответы на главные вопросы судьбы.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link 
              to="/services" 
              className="px-8 py-4 bg-[#4A3B32] text-[#F5F1E6] rounded-full font-medium hover:bg-[#3A2D24] transition-all shadow-lg hover:shadow-xl hover:scale-105 flex items-center gap-2 group"
            >
              Записаться на консультацию
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link 
              to="/horoscope" 
              className="px-8 py-4 bg-white/50 text-[#4A3B32] border border-[#E0D5C5] rounded-full font-medium hover:bg-white transition-all shadow-sm hover:shadow-md backdrop-blur-sm"
            >
              Бесплатный гороскоп
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy / About Section */}
      <section className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto px-6">
        <div className="relative group">
          <div className="absolute inset-0 bg-[#C19A6B] rounded-[2rem] rotate-3 opacity-20 transition-transform group-hover:rotate-6 duration-500"></div>
          <div className="relative h-[500px] bg-[#EAE0C8] rounded-[2rem] overflow-hidden shadow-2xl">
             <img 
               src="https://images.unsplash.com/photo-1534120247760-c44c3e4a62f1?q=80&w=1998&auto=format&fit=crop" 
               alt="Astrologer Aesthetic" 
               className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-[#4A3B32]/60 to-transparent"></div>
             <div className="absolute bottom-8 left-8 text-[#F5F1E6]">
                <p className="font-display text-2xl">Диана Звездная</p>
                <p className="font-serif italic opacity-90">Сертифицированный астролог, 10 лет практики</p>
             </div>
          </div>
        </div>
        
        <div className="space-y-6">
          <h2 className="text-4xl font-display text-[#4A3B32]">Больше, чем просто предсказания</h2>
          <div className="w-20 h-1 bg-[#C19A6B]"></div>
          <p className="text-[#5D4E43] font-serif text-lg leading-loose">
            Астрология для меня — это не фатализм, а навигационная карта. Я не просто говорю, что произойдет, а объясняю, как использовать энергии планет себе во благо.
          </p>
          <p className="text-[#5D4E43] font-serif text-lg leading-loose">
            Мой подход объединяет классическую западную школу, психологию и современные техники прогнозирования. Каждая консультация — это глубокий диалог о вас.
          </p>
          
          <div className="grid grid-cols-2 gap-6 mt-6">
            <div className="glass-panel p-4 rounded-xl text-center">
              <span className="block text-3xl font-display text-[#C19A6B] mb-1">5000+</span>
              <span className="text-xs uppercase tracking-wider text-[#8C7B6B]">Разборов карт</span>
            </div>
            <div className="glass-panel p-4 rounded-xl text-center">
              <span className="block text-3xl font-display text-[#C19A6B] mb-1">10 лет</span>
              <span className="text-xs uppercase tracking-wider text-[#8C7B6B]">Опыта</span>
            </div>
          </div>
        </div>
      </section>

      {/* Free Tools Teaser */}
      <section className="text-center max-w-6xl mx-auto px-6">
        <div className="mb-12 space-y-4">
          <h2 className="text-4xl font-display text-[#4A3B32]">AI Инструменты</h2>
          <p className="text-[#8C7B6B] font-serif max-w-2xl mx-auto">
            Попробуйте мои авторские инструменты на базе искусственного интеллекта для экспресс-ответов. Для глубины — приходите на консультацию.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Link to="/horoscope" className="group glass-panel p-8 rounded-3xl hover:bg-white transition-all duration-500 hover:-translate-y-2 border-t border-white">
            <div className="w-14 h-14 bg-[#F5F1E6] rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-[#4A3B32] transition-colors duration-500">
              <Sun className="w-7 h-7 text-[#4A3B32] group-hover:text-[#F5F1E6]" />
            </div>
            <h3 className="text-xl font-display text-[#4A3B32] mb-3">Гороскоп на день</h3>
            <p className="text-[#8C7B6B] text-sm font-serif">Ежедневные подсказки звезд для вашего знака зодиака.</p>
          </Link>

          <Link to="/chart" className="group glass-panel p-8 rounded-3xl hover:bg-white transition-all duration-500 hover:-translate-y-2 border-t border-white">
            <div className="w-14 h-14 bg-[#F5F1E6] rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-[#4A3B32] transition-colors duration-500">
              <Star className="w-7 h-7 text-[#4A3B32] group-hover:text-[#F5F1E6]" />
            </div>
            <h3 className="text-xl font-display text-[#4A3B32] mb-3">Натальная карта</h3>
            <p className="text-[#8C7B6B] text-sm font-serif">Базовый расчет положений планет и их краткое значение.</p>
          </Link>

          <Link to="/tarot" className="group glass-panel p-8 rounded-3xl hover:bg-white transition-all duration-500 hover:-translate-y-2 border-t border-white">
            <div className="w-14 h-14 bg-[#F5F1E6] rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-[#4A3B32] transition-colors duration-500">
              <Moon className="w-7 h-7 text-[#4A3B32] group-hover:text-[#F5F1E6]" />
            </div>
            <h3 className="text-xl font-display text-[#4A3B32] mb-3">Таро Онлайн</h3>
            <p className="text-[#8C7B6B] text-sm font-serif">Быстрый расклад на 3 карты для ответа на волнующий вопрос.</p>
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#4A3B32] text-[#F5F1E6] py-20 -mx-4 sm:-mx-8 lg:-mx-12 px-4 sm:px-8 lg:px-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C19A6B] rounded-full filter blur-[100px] opacity-20"></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h2 className="text-3xl font-display mb-12">Что говорят клиенты</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Анна К.", text: "Диана открыла мне глаза на мои истинные таланты. После разбора натальной карты я сменила профессию и счастлива!" },
              { name: "Мария В.", text: "Солярный прогноз сбылся на 100%. Удивительная точность и очень бережная подача информации." },
              { name: "Елена С.", text: "Синастрия помогла нам с мужем понять друг друга и перестать ссориться по пустякам. Спасибо!" },
            ].map((review, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/10 text-left">
                <div className="flex gap-1 mb-4 text-[#C19A6B]">
                  {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="font-serif italic mb-6 opacity-90">"{review.text}"</p>
                <p className="font-display text-sm tracking-widest uppercase">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;