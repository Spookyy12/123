import React, { useState, useRef, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import DailyHoroscope from './components/DailyHoroscope';
import BirthChart from './components/BirthChart';
import TarotReader from './components/TarotReader';
import AIAstrologer from './components/AIAstrologer';
import LandingPage from './components/LandingPage';
import ServicesPage from './components/ServicesPage';
import { Moon, Sun, Star, MessageCircle, Menu, X, ChevronDown } from 'lucide-react';

const NavLink: React.FC<{ to: string; label: string; onClick?: () => void }> = ({ to, label, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link
      to={to}
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      className={`px-4 py-2 rounded-full transition-all duration-300 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-[#C19A6B] ${
        isActive 
          ? 'bg-[#4A3B32] text-[#F5F1E6] shadow-md' 
          : 'text-[#786C5E] hover:text-[#4A3B32] hover:bg-[#E6D5B8]/30'
      }`}
    >
      {label}
    </Link>
  );
};

const ToolsDropdown: React.FC = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isToolActive = ['/horoscope', '/chart', '/tarot', '/chat'].includes(location.pathname);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle keyboard escape
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setOpen(false);
      const button = dropdownRef.current?.querySelector('button');
      button?.focus();
    }
  };

  return (
    <div 
      className="relative" 
      ref={dropdownRef} 
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button 
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Меню инструментов"
        className={`flex items-center gap-1 px-4 py-2 rounded-full transition-all duration-300 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-[#C19A6B] ${
          isToolActive || open ? 'text-[#4A3B32] bg-[#E6D5B8]/30' : 'text-[#786C5E] hover:text-[#4A3B32]'
        }`}
      >
        <span>Бесплатные инструменты</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {open && (
        <div 
          className="absolute top-full left-0 mt-2 w-56 glass-panel rounded-2xl shadow-xl overflow-hidden animate-fade-in p-2 flex flex-col gap-1 z-50"
          role="menu"
        >
          <Link to="/horoscope" role="menuitem" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/60 text-[#4A3B32] transition-colors focus:bg-white/60 focus:outline-none">
            <div className="w-6 h-6 rounded-full bg-[#F5F1E6] flex items-center justify-center" aria-hidden="true"><Sun className="w-3 h-3"/></div>
            <span className="text-sm font-medium">Гороскоп</span>
          </Link>
          <Link to="/chart" role="menuitem" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/60 text-[#4A3B32] transition-colors focus:bg-white/60 focus:outline-none">
            <div className="w-6 h-6 rounded-full bg-[#F5F1E6] flex items-center justify-center" aria-hidden="true"><Star className="w-3 h-3"/></div>
            <span className="text-sm font-medium">Натальная карта</span>
          </Link>
          <Link to="/tarot" role="menuitem" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/60 text-[#4A3B32] transition-colors focus:bg-white/60 focus:outline-none">
            <div className="w-6 h-6 rounded-full bg-[#F5F1E6] flex items-center justify-center" aria-hidden="true"><Moon className="w-3 h-3"/></div>
            <span className="text-sm font-medium">Таро</span>
          </Link>
          <Link to="/chat" role="menuitem" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/60 text-[#4A3B32] transition-colors focus:bg-white/60 focus:outline-none">
            <div className="w-6 h-6 rounded-full bg-[#F5F1E6] flex items-center justify-center" aria-hidden="true"><MessageCircle className="w-3 h-3"/></div>
            <span className="text-sm font-medium">Диана AI</span>
          </Link>
        </div>
      )}
    </div>
  )
}

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDFBF7] via-[#FAF6EF] to-[#F2ECE4] selection:bg-[#C19A6B] selection:text-white overflow-hidden relative flex flex-col">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#E6D5B8]/30 rounded-full blur-[100px] animate-float" style={{ animationDuration: '8s' }}></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#D4C5B0]/30 rounded-full blur-[100px] animate-float" style={{ animationDuration: '10s', animationDelay: '1s' }}></div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b-0 border-white/40 shadow-sm transition-all duration-300" aria-label="Main Navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C19A6B] rounded-lg p-1">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4A3B32] to-[#2C231E] flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                <Moon className="w-5 h-5 text-[#F5F1E6] fill-current" aria-hidden="true" />
              </div>
              <span className="text-2xl font-display font-bold text-[#4A3B32] tracking-wider">Diana<span className="text-[#C19A6B]">Astro</span></span>
            </Link>
            
            <div className="hidden md:flex items-center gap-4">
              <NavLink to="/" label="Главная" />
              <NavLink to="/services" label="Услуги и Цены" />
              <ToolsDropdown />
              <button 
                className="px-5 py-2 rounded-full border border-[#4A3B32] text-[#4A3B32] font-medium text-sm hover:bg-[#4A3B32] hover:text-[#F5F1E6] transition-all focus:outline-none focus:ring-2 focus:ring-[#C19A6B]"
                aria-label="Контакты"
              >
                Контакты
              </button>
            </div>

            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#4A3B32] hover:bg-black/5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#C19A6B]"
                aria-label={mobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
              >
                {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div 
            id="mobile-menu" 
            className="md:hidden glass-panel border-t border-white/50 animate-fade-in absolute w-full h-screen overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Мобильное меню"
          >
            <div className="px-6 py-8 space-y-4 flex flex-col text-center">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-xl font-display text-[#4A3B32] py-2 focus:outline-none focus:bg-black/5 rounded-lg">Главная</Link>
              <Link to="/services" onClick={() => setMobileMenuOpen(false)} className="text-xl font-display text-[#4A3B32] py-2 focus:outline-none focus:bg-black/5 rounded-lg">Услуги и Цены</Link>
              <div className="h-px bg-[#4A3B32]/10 w-20 mx-auto my-2" role="separator"></div>
              <p className="text-xs text-[#8C7B6B] uppercase tracking-widest font-bold mb-2">Инструменты</p>
              <Link to="/horoscope" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif text-[#786C5E] py-2 focus:outline-none focus:bg-black/5 rounded-lg">Гороскоп</Link>
              <Link to="/chart" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif text-[#786C5E] py-2 focus:outline-none focus:bg-black/5 rounded-lg">Натальная карта</Link>
              <Link to="/tarot" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif text-[#786C5E] py-2 focus:outline-none focus:bg-black/5 rounded-lg">Таро</Link>
              <Link to="/chat" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif text-[#786C5E] py-2 focus:outline-none focus:bg-black/5 rounded-lg">AI Астролог</Link>
            </div>
          </div>
        )}
      </nav>

      <main className="relative z-10 pt-28 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-grow" id="main-content">
        {children}
      </main>

      <footer className="relative z-10 border-t border-[#4A3B32]/10 py-16 mt-auto bg-white/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 lg:gap-12 text-[#8C7B6B]">
           {/* Brand - Span 4 on desktop */}
           <div className="md:col-span-4 space-y-4">
             <Link to="/" className="flex items-center gap-2 group w-fit">
                <div className="w-8 h-8 rounded-full bg-[#4A3B32] flex items-center justify-center text-[#F5F1E6]">
                   <Moon className="w-4 h-4 fill-current" aria-hidden="true" />
                </div>
                <span className="font-display font-bold text-xl text-[#4A3B32]">DianaAstro</span>
             </Link>
             <p className="font-serif text-sm leading-relaxed max-w-sm">
               Ваш личный проводник к звездам. Профессиональные консультации и современные технологии для самопознания.
             </p>
           </div>
           
           {/* Menu - Span 2 on desktop */}
           <nav className="md:col-span-2" aria-label="Footer Menu">
             <h4 className="font-bold text-[#4A3B32] mb-5 uppercase text-xs tracking-widest">Меню</h4>
             <ul className="flex flex-col gap-3 text-sm font-serif">
               <li><Link to="/" className="hover:text-[#C19A6B] transition-colors focus:outline-none focus:underline">Главная</Link></li>
               <li><Link to="/services" className="hover:text-[#C19A6B] transition-colors focus:outline-none focus:underline">Услуги и Цены</Link></li>
               <li><button className="hover:text-[#C19A6B] transition-colors focus:outline-none focus:underline text-left">Обо мне</button></li>
             </ul>
           </nav>

           {/* Tools - Span 3 on desktop */}
           <nav className="md:col-span-3" aria-label="Footer Tools">
             <h4 className="font-bold text-[#4A3B32] mb-5 uppercase text-xs tracking-widest">Инструменты</h4>
             <ul className="flex flex-col gap-3 text-sm font-serif">
               <li><Link to="/horoscope" className="hover:text-[#C19A6B] transition-colors focus:outline-none focus:underline">Гороскоп на сегодня</Link></li>
               <li><Link to="/chart" className="hover:text-[#C19A6B] transition-colors focus:outline-none focus:underline">Натальная карта</Link></li>
               <li><Link to="/tarot" className="hover:text-[#C19A6B] transition-colors focus:outline-none focus:underline">Таро онлайн</Link></li>
               <li><Link to="/chat" className="hover:text-[#C19A6B] transition-colors focus:outline-none focus:underline">AI Астролог</Link></li>
             </ul>
           </nav>

           {/* Contact - Span 3 on desktop */}
           <div className="md:col-span-3">
             <h4 className="font-bold text-[#4A3B32] mb-5 uppercase text-xs tracking-widest">Контакты</h4>
             <div className="space-y-3 font-serif text-sm">
                <a href="https://t.me/diana_stars" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#C19A6B] transition-colors focus:outline-none focus:underline">
                  <span className="w-1.5 h-1.5 bg-[#C19A6B] rounded-full"></span> Telegram: @diana_stars
                </a>
                <a href="mailto:hello@diana-astro.ru" className="flex items-center gap-2 hover:text-[#C19A6B] transition-colors focus:outline-none focus:underline">
                  <span className="w-1.5 h-1.5 bg-[#C19A6B] rounded-full"></span> hello@diana-astro.ru
                </a>
             </div>
           </div>
        </div>
        
        {/* Copyright */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-16 pt-8 border-t border-[#4A3B32]/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs opacity-60 font-serif">
          <p>© {new Date().getFullYear()} DianaAstro. Все права защищены космосом.</p>
          <div className="flex gap-6">
             <button className="hover:text-[#4A3B32] focus:outline-none focus:underline">Политика конфиденциальности</button>
             <button className="hover:text-[#4A3B32] focus:outline-none focus:underline">Публичная оферта</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/horoscope" element={<DailyHoroscope />} />
          <Route path="/chart" element={<BirthChart />} />
          <Route path="/tarot" element={<TarotReader />} />
          <Route path="/chat" element={<AIAstrologer />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;