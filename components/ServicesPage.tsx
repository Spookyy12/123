import React from 'react';
import { Check, Star, Calendar, Users, Briefcase } from 'lucide-react';

interface Service {
  title: string;
  price: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
  popular?: boolean;
}

const services: Service[] = [
  {
    title: "Экспресс-Таро",
    price: "2 000 ₽",
    description: "Быстрый ответ на один конкретный вопрос с помощью карт Таро.",
    features: ["Аудио-сообщение (10-15 мин)", "Фото расклада", "Ответ в течение 24 часов", "Рекомендации"],
    icon: <Star className="w-6 h-6" aria-hidden="true" />
  },
  {
    title: "Натальная Карта",
    price: "7 000 ₽",
    description: "Глубокий анализ вашей личности, талантов, кармических задач и сфер реализации.",
    features: ["Письменный файл PDF (20+ стр)", "Онлайн-звонок (60 мин)", "Психологический портрет", "Прогноз на год", "Разбор финансов и личной жизни"],
    popular: true,
    icon: <Briefcase className="w-6 h-6" aria-hidden="true" />
  },
  {
    title: "Синастрия",
    price: "9 000 ₽",
    description: "Анализ совместимости партнеров. Понимания точек роста и конфликтов в паре.",
    features: ["Анализ двух карт", "Наложение карт друг на друга", "Перспективы отношений", "Рекомендации по гармонизации", "Онлайн-звонок (90 мин)"],
    icon: <Users className="w-6 h-6" aria-hidden="true" />
  },
  {
    title: "Соляр (Прогноз на год)",
    price: "5 500 ₽",
    description: "Персональный прогноз от дня рождения до дня рождения. Главные тренды года.",
    features: ["Ключевые события года", "График удачи", "Здоровье и финансы", "Лучшее время для начинаний", "Аудио-формат + PDF"],
    icon: <Calendar className="w-6 h-6" aria-hidden="true" />
  }
];

const ServicesPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto animate-fade-in pb-12">
      <div className="text-center space-y-6 mb-16">
        <h1 className="text-5xl font-display text-[#4A3B32]">Услуги и Цены</h1>
        <p className="text-xl text-[#8C7B6B] font-serif max-w-2xl mx-auto">
          Инвестиция в понимание себя — самая выгодная инвестиция. Выберите формат, который подходит именно вам.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
        {services.map((service, idx) => (
          <div 
            key={idx} 
            className={`relative flex flex-col p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2
              ${service.popular 
                ? 'bg-[#4A3B32] text-[#F5F1E6] shadow-xl ring-4 ring-[#E6D5B8]/50' 
                : 'glass-panel text-[#4A3B32] hover:shadow-lg'
              }`}
          >
            {service.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#C19A6B] text-white text-xs font-bold uppercase tracking-widest py-1 px-3 rounded-full shadow-md">
                Хит продаж
              </div>
            )}

            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 
              ${service.popular ? 'bg-white/10 text-[#C19A6B]' : 'bg-[#F5F1E6] text-[#4A3B32]'}`} aria-hidden="true">
              {service.icon}
            </div>

            <h3 className="text-2xl font-display mb-2">{service.title}</h3>
            <p className={`text-sm font-serif mb-6 flex-grow leading-relaxed opacity-80
               ${service.popular ? 'text-[#E0D5C5]' : 'text-[#786C5E]'}`}>
              {service.description}
            </p>

            <div className="text-3xl font-bold font-serif mb-6">{service.price}</div>

            <ul className="space-y-3 mb-8">
              {service.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${service.popular ? 'text-[#C19A6B]' : 'text-[#4A3B32]'}`} aria-hidden="true" />
                  <span className="opacity-90">{feature}</span>
                </li>
              ))}
            </ul>

            <button 
              className={`w-full py-3 rounded-xl font-bold tracking-wide transition-colors mt-auto focus:outline-none focus:ring-2 focus:ring-offset-2
              ${service.popular 
                ? 'bg-[#F5F1E6] text-[#4A3B32] hover:bg-[#C19A6B] hover:text-white focus:ring-[#F5F1E6]' 
                : 'bg-[#4A3B32] text-[#F5F1E6] hover:bg-[#3A2D24] focus:ring-[#4A3B32]'
              }`}
              aria-label={`Заказать услугу: ${service.title}`}
            >
              Заказать
            </button>
          </div>
        ))}
      </div>

      {/* Info Block */}
      <div className="mt-20 glass-panel p-10 rounded-3xl max-w-4xl mx-auto text-center border-t border-white">
        <h3 className="text-2xl font-display text-[#4A3B32] mb-4">Как проходит консультация?</h3>
        <p className="text-[#786C5E] font-serif leading-relaxed">
          После оплаты я связываюсь с вами в мессенджере для уточнения данных рождения. 
          Срок подготовки разбора — 3-5 рабочих дней. Консультации проходят в Zoom или Telegram.
        </p>
      </div>
    </div>
  );
};

export default ServicesPage;