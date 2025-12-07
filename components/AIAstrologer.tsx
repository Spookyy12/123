import React, { useState, useRef, useEffect } from 'react';
import { createAstrologerChat } from '../services/geminiService';
import { Chat } from "@google/genai";
import { Send, User, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { ChatMessage } from '../types';

const AIAstrologer: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Приветствую, искатель. Я Диана. Спроси меня о звездах, своем пути или тайнах космоса.', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatSession = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chatSession.current) {
      chatSession.current = createAstrologerChat();
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !chatSession.current) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const result = await chatSession.current.sendMessage({ message: userMsg.text });
      const responseText = result.text;
      
      const botMsg: ChatMessage = { role: 'model', text: responseText, timestamp: Date.now() };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: ChatMessage = { role: 'model', text: "Звезды временно молчат. Пожалуйста, попробуйте позже.", timestamp: Date.now() };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[650px] glass-panel rounded-3xl overflow-hidden max-w-4xl mx-auto shadow-2xl animate-fade-in">
      {/* Chat Header */}
      <div className="bg-[#EAE0C8]/50 p-5 border-b border-white/40 flex items-center gap-4 backdrop-blur-md">
        <div className="bg-gradient-to-tr from-[#C19A6B] to-[#9A7B4F] p-3 rounded-full shadow-lg">
          <Sparkles className="w-5 h-5 text-white" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-display text-[#4A3B32] font-semibold text-lg">Диана AI</h3>
          <p className="text-xs text-[#8C7B6B] font-medium tracking-wide">Виртуальный Астролог</p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-[#FDFBF7]/50 to-white/30" role="log" aria-live="polite">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl p-5 shadow-sm ${
              msg.role === 'user' 
                ? 'bg-[#4A3B32] text-[#F5F1E6] rounded-br-none' 
                : 'bg-white text-[#5D4E43] rounded-bl-none border border-[#E0D5C5]'
            }`}>
              <div className="flex items-center gap-2 mb-2 opacity-60 text-[10px] uppercase tracking-wider font-bold" aria-hidden="true">
                 {msg.role === 'user' ? <User className="w-3 h-3"/> : <Sparkles className="w-3 h-3"/>}
                 <span>{msg.role === 'user' ? 'Вы' : 'Диана'}</span>
              </div>
              <div className="prose prose-sm max-w-none font-serif leading-relaxed">
                 <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start" aria-label="Печатает...">
             <div className="bg-white rounded-2xl rounded-bl-none p-4 border border-[#E0D5C5] flex items-center gap-2 shadow-sm">
                <div className="w-2 h-2 bg-[#C19A6B] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-[#C19A6B] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-[#C19A6B] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-5 bg-white/80 border-t border-[#E0D5C5]">
        <div className="flex gap-3">
          <label htmlFor="chat-input" className="sr-only">Сообщение</label>
          <input
            id="chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Спросите о совместимости, планетах или судьбе..."
            className="flex-1 bg-[#F5F1E6] border border-[#E0D5C5] rounded-xl px-5 py-4 text-[#4A3B32] placeholder-[#A89F91] focus:ring-2 focus:ring-[#C19A6B]/50 focus:border-[#C19A6B] outline-none transition-all shadow-inner"
            disabled={loading}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="bg-[#C19A6B] hover:bg-[#A88659] text-white p-4 rounded-xl transition-colors disabled:opacity-50 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#C19A6B] focus:ring-offset-2"
            aria-label="Отправить сообщение"
          >
            <Send className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAstrologer;