/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home, Gamepad2, BookOpen, Leaf, MessageSquare, Volume2, VolumeX, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { Tab } from '../types';
import { MASCOT_IMAGE } from '../constants';
import { usePersistentState } from '../hooks/usePersistentState';

interface HeaderProps {
  onBack?: () => void;
  onRangerClick?: () => void;
}

export function Header({ onBack, onRangerClick }: HeaderProps) {
  const [isMuted, setIsMuted] = usePersistentState('game_ambient_muted', true);

  return (
    <header className="fixed top-0 left-0 right-0 h-20 glass flex items-center justify-between px-6 z-50">
      <div className="flex items-center gap-4">
        {onBack && (
          <button 
            onClick={onBack}
            className="text-slate-900 dark:text-white hover:scale-110 transition-transform active:scale-95"
          >
            <Home size={28} />
          </button>
        )}
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
          Aventure au Gabon
        </h1>
      </div>
      
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all border ${
            isMuted ? 'bg-slate-900/5 dark:bg-white/5 border-slate-900/10 dark:border-white/10 text-slate-400 dark:text-slate-500' : 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-500/20'
          }`}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <button 
          onClick={onRangerClick}
          className="w-12 h-12 rounded-2xl bg-slate-900/5 dark:bg-white/5 border border-slate-900/10 dark:border-white/10 overflow-hidden shadow-lg hover:scale-110 transition-transform cursor-pointer backdrop-blur-md"
        >
          <img src={MASCOT_IMAGE} alt="Mascot" className="w-full h-full object-cover" />
        </button>
      </div>
    </header>
  );
}

interface BottomNavProps {
  currentTab: Tab;
  setTab: (tab: Tab) => void;
}

export function BottomNav({ currentTab, setTab }: BottomNavProps) {
  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: 'home', label: 'Accueil', icon: Home },
    { id: 'stories', label: 'Histoires', icon: BookOpen },
    { id: 'play', label: 'Jouer', icon: Gamepad2 },
    { id: 'rangers', label: 'Rangers', icon: MessageSquare },
    { id: 'eco', label: 'Éco', icon: Leaf },
    { id: 'admin', label: 'Admin', icon: Shield },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-fit glass rounded-full px-2 py-2 flex items-center gap-1 z-50">
      {tabs.map((tab) => {
        const isActive = currentTab === tab.id;
        const Icon = tab.icon;
        
        return (
          <button
            key={tab.id}
            onClick={() => setTab(tab.id)}
            className={`relative p-4 rounded-full transition-all duration-300 group outline-none ${
              isActive ? 'text-white' : 'text-slate-900/40 dark:text-white/40 hover:text-slate-900/60 dark:hover:text-white/60'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="nav-bg"
                className="absolute inset-0 bg-indigo-600 rounded-full shadow-[0_0_20px_rgba(79,70,229,0.3)]"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <div className="relative z-10 flex flex-col items-center justify-center">
              <Icon 
                size={22} 
                className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} 
              />
            </div>
          </button>
        );
      })}
    </nav>
  );
}
