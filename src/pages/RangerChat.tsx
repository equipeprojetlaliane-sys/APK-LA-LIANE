/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, ShieldAlert, Sparkles, User, Bot, Loader2 } from 'lucide-react';
import { RANGER_IMAGE } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function RangerChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...messages.map(m => m.content), userMessage].join('\n'),
        config: {
          systemInstruction: "Tu es un Ranger de la forêt gabonaise, un expert passionné par la nature. Ton but est d'éduquer les enfants sur la faune et la flore du Gabon (éléphants, gorilles, mangroves, etc.). Sois amical, encourageant, et utilise un ton adapté aux enfants. Réponds en français. Si on te pose une question collée à la nature du Gabon, donne des faits fascinants.",
        },
      });

      const aiResponse = response.text || "Désolé, j'ai une petite interférence avec ma radio de ranger. Peux-tu répéter ?";
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Oh oh ! La connexion dans la jungle est mauvaise. Réessaie plus tard !" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen pb-40 relative z-10 flex flex-col px-6 max-w-lg mx-auto h-[100vh]">
      <header className="flex items-center gap-6 mb-8 shrink-0">
        <div className="relative">
          <img src={RANGER_IMAGE} alt="Ranger" className="w-16 h-16 rounded-2xl border-2 border-indigo-500/20 object-cover shadow-xl" />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight leading-none">Poste des Rangers</h2>
          <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] mt-2 flex items-center gap-2">
            <Sparkles size={12} />
            Direct de la forêt
          </p>
        </div>
      </header>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-6 pr-2 no-scrollbar"
      >
        {messages.length === 0 && (
          <div className="text-center py-20 px-10">
            <div className="w-20 h-20 bg-indigo-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 text-indigo-600 border border-indigo-400/20">
              <MessageSquare size={40} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Pose-moi une question !</h3>
            <p className="text-sm font-medium text-slate-900/40 leading-relaxed italic">
              "Comment dorment les gorilles ?" ou "Où mangent les éléphants ?"
            </p>
          </div>
        )}

        <AnimatePresence>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] p-6 rounded-[32px] shadow-sm ${
                m.role === 'user' 
                ? 'bg-slate-900 text-white rounded-br-none' 
                : 'glass-card text-slate-900 rounded-bl-none border-white/50'
              }`}>
                <p className="text-lg leading-relaxed font-medium">{m.content}</p>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="glass-card p-6 rounded-[32px] rounded-bl-none flex items-center gap-3">
                <Loader2 size={16} className="animate-spin text-indigo-600" />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-900/40">Le Ranger écrit...</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 shrink-0 pb-10">
        <div className="relative group">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Écris ton message ici..."
            className="w-full h-20 pl-8 pr-24 glass-button rounded-[40px] outline-none text-xl font-medium focus:ring-4 focus:ring-indigo-500/10 transition-all border-white/60 bg-white/40"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-3 top-3 w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
          >
            <Send size={24} />
          </button>
        </div>
        <p className="text-center mt-4 text-[10px] font-black text-slate-900/20 uppercase tracking-[0.3em]">
          Alimenté par l'IA Naturelle du Gabon
        </p>
      </div>
    </div>
  );
}
