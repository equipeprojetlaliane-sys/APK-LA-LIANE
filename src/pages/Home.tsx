/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PlayCircle, Award, Users, Trees as TreesIcon, ShieldCheck, Lock } from 'lucide-react';
import { PLAYER_MASCOT, GORILLA_PEEK } from '../constants';
import { motion } from 'motion/react';

interface HomeProps {
  onStartAdventure: () => void;
  onNavigate: (tab: any) => void;
}

export function Home({ onStartAdventure, onNavigate }: HomeProps) {
  return (
    <div className="pt-24 pb-40 flex flex-col gap-10 px-6 max-w-md mx-auto relative z-10">
      {/* Hero card */}
      <section className="relative glass rounded-[40px] p-2 h-[380px] overflow-hidden shadow-2xl border-white/40">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-10"></div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-8">
           <motion.div 
             initial={{ scale: 0 }}
             animate={{ scale: 1 }}
             className="mb-8 bg-indigo-500/10 p-6 rounded-[32px] border border-white/40 shadow-[0_0_30px_rgba(79,70,229,0.1)] backdrop-blur-md"
           >
              <img src={PLAYER_MASCOT} alt="Explorer Mascot" className="w-28 h-28 object-contain" />
           </motion.div>
           <h2 className="text-4xl font-light text-slate-900 dark:text-white leading-tight tracking-tight transition-colors">Salut, <span className="font-black">Jeune Explorateur !</span></h2>
           <p className="text-slate-900/40 dark:text-white/40 font-medium mt-4 text-lg transition-colors">Prêt à découvrir les secrets de la forêt du Gabon ?</p>
        </div>
      </section>

      {/* Main Action */}
      <motion.button 
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98, y: 2 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
        onClick={onStartAdventure}
        className="w-full bg-slate-900 dark:bg-indigo-600 text-white py-8 px-6 rounded-[40px] font-black text-2xl shadow-[0_20px_50px_rgba(15,23,42,0.1)] flex items-center justify-center gap-4 transition-all hover:shadow-[0_30px_60px_rgba(15,23,42,0.15)] dark:shadow-indigo-500/20"
      >
        <PlayCircle size={40} className="fill-current" />
        Commencer
      </motion.button>

      {/* Secondary Grid */}
      <div className="grid grid-cols-2 gap-8">
        <button 
          onClick={() => onNavigate('stories')}
          className="glass-card p-10 rounded-[40px] flex flex-col items-center gap-4 text-center group"
        >
          <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-400/20 group-active:scale-90 transition-all">
            <Award size={32} className="text-indigo-600 dark:text-indigo-400 fill-current" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900/40 dark:text-white/40 transition-colors">Badges</span>
        </button>
        <button 
          onClick={() => onNavigate('eco')}
          className="glass-card p-10 rounded-[40px] flex flex-col items-center gap-4 text-center group"
        >
          <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center border border-purple-400/20 group-active:scale-90 transition-all">
            <Users size={32} className="text-purple-600 dark:text-purple-400 fill-current" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900/40 dark:text-white/40 transition-colors">Parents</span>
        </button>
      </div>

      {/* Animal of the day */}
      <section className="glass-card rounded-[48px] p-8 relative overflow-visible mt-4">
        <div className="absolute -top-16 -right-4 w-36 h-36">
          <motion.img 
            initial={{ y: 20, rotate: 10 }}
            animate={{ y: 0, rotate: 0 }}
            src={GORILLA_PEEK} 
            alt="Gorilla" 
            className="w-full h-full object-contain drop-shadow-2xl" 
          />
        </div>
        <div className="pr-20">
          <h3 className="text-xl font-bold text-slate-900/40 dark:text-white/40 mb-2 tracking-wide transition-colors">Animal du Jour</h3>
          <p className="font-medium text-slate-900/80 dark:text-white/80 leading-relaxed transition-colors">Le Gorille des Plaines adore les fruits juteux !</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="px-4 py-1.5 bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-400/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-indigo-700 dark:text-indigo-300 transition-colors">Tropical</span>
            <span className="px-4 py-1.5 bg-purple-500/10 dark:bg-purple-500/20 border border-purple-400/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-purple-700 dark:text-purple-300 transition-colors">Rare</span>
          </div>
        </div>
      </section>

      {/* Progress Trail */}
      <section className="py-10">
        <h3 className="text-lg font-semibold tracking-wide text-slate-900/40 dark:text-white/40 mb-8 px-2 text-center uppercase tracking-[0.2em] transition-colors">Ton Parcours</h3>
        <div className="relative px-4">
          <div className="absolute left-8 right-8 h-1 bg-slate-900/5 dark:bg-white/5 rounded-full top-1/2 -translate-y-1/2">
             <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full w-[60%] shadow-[0_0_15px_rgba(79,70,229,0.3)]" />
          </div>
          
          <div className="relative flex items-center justify-between z-10 text-slate-900 dark:text-white">
            <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <ShieldCheck size={24} />
            </div>
            <div className="w-16 h-16 bg-slate-900 dark:bg-slate-800 text-white rounded-3xl flex items-center justify-center shadow-xl border border-white/10">
              <span className="text-3xl">🌱</span>
            </div>
            <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-slate-900/10 dark:text-white/10">
              <Lock size={18} />
            </div>
            <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-slate-900/10 dark:text-white/10">
              <Lock size={18} />
            </div>
          </div>
        </div>
        <p className="text-center font-medium text-slate-900/40 dark:text-white/40 mt-10 text-xs uppercase tracking-[0.2em] transition-colors">Niveau 2 : Gardien (60%)</p>
      </section>
    </div>
  );
}
