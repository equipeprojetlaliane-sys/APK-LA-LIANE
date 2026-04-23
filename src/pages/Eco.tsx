/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Leaf, Recycle, Wind, Droplets, Sun, Trees, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { usePersistentState } from '../hooks/usePersistentState';

export function EcoView() {
  const [completedTips, setCompletedTips] = usePersistentState<number[]>('eco_tips_completed_indices', []);
  const [, setBadgeEco1] = usePersistentState('badge_eco_hero_1', false);
  const [, setBadgeEcoAll] = usePersistentState('badge_eco_hero_all', false);

  const tips = [
    { title: "Plante un Arbre", desc: "Aide la forêt à grandir en plantant un arbre chez toi !", icon: Trees, color: 'text-indigo-500' },
    { title: "Économise l'Eau", desc: "Ferme le robinet quand tu te brosses les dents.", icon: Droplets, color: 'text-blue-500' },
    { title: "Trie tes Déchets", desc: "Le plastique et le papier vont dans des bacs séparés.", icon: Recycle, color: 'text-purple-500' },
    { title: "Aime la Nature", desc: "Observe les animaux sans les déranger.", icon: Leaf, color: 'text-pink-500' },
  ];

  const handleComplete = (index: number) => {
    if (!completedTips.includes(index)) {
      const updated = [...completedTips, index];
      setCompletedTips(updated);
      
      setBadgeEco1(true);
      if (updated.length === tips.length) {
        setBadgeEcoAll(true);
      }
    }
  };

  return (
    <div className="pt-24 pb-40 px-6 max-w-lg mx-auto flex flex-col gap-10 leaf-pattern min-h-screen relative z-10">
      <section className="text-center">
        <h2 className="text-5xl font-light text-slate-900 mb-3 tracking-tight">Eco-<span className="font-bold">Héros</span></h2>
        <p className="text-lg font-medium text-slate-900/40 tracking-wide">Protégeons notre belle planète !</p>
      </section>

      <div className="grid grid-cols-1 gap-8">
        {tips.map((tip, i) => {
          const isDone = completedTips.includes(i);
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card p-8 rounded-[40px] flex items-center justify-between gap-6 shadow-2xl overflow-hidden relative ${
                isDone ? 'bg-indigo-500/5 border-indigo-500/20 shadow-indigo-500/5' : ''
              }`}
            >
              <div className="flex items-center gap-8 relative z-10">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border shrink-0 transition-all ${
                  isDone ? 'bg-indigo-600 border-indigo-600 shadow-lg shadow-indigo-500/30' : 'bg-slate-900/5 border-slate-900/10'
                }`}>
                   <tip.icon className={isDone ? 'text-white' : tip.color} size={32} />
                </div>
                <div>
                  <h3 className={`text-xl font-bold mb-1 tracking-tight transition-colors ${
                    isDone ? 'text-indigo-600' : 'text-slate-900'
                  }`}>{tip.title}</h3>
                  <p className="font-medium text-slate-900/40 text-sm leading-relaxed">{tip.desc}</p>
                </div>
              </div>
              
              <button 
                onClick={() => handleComplete(i)}
                disabled={isDone}
                className={`relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all ${
                  isDone 
                  ? 'bg-green-500 text-white cursor-default' 
                  : 'glass-button hover:bg-slate-900 hover:text-white'
                }`}
              >
                {isDone ? <Check size={24} strokeWidth={4} /> : <div className="w-4 h-4 rounded-full border-2 border-current" />}
              </button>

              {isDone && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 0.1, scale: 2 }}
                  className="absolute right-0 bottom-0 pointer-events-none"
                >
                  <Check size={100} strokeWidth={4} />
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      <section className="glass rounded-[48px] p-12 text-center shadow-2xl mt-4">
        <div className="mb-8 inline-flex p-8 bg-indigo-500/10 rounded-full border border-indigo-400/20 shadow-[0_0_40px_rgba(79,70,229,0.1)]">
           <Sun size={64} className="text-indigo-600 fill-current" />
        </div>
        <div className="space-y-2 mb-8">
          <h3 className="text-[10px] font-black text-slate-900/30 uppercase tracking-[0.3em]">Ton Score Éco</h3>
          <div className="flex justify-center items-baseline gap-3">
             <span className="text-7xl font-black text-slate-900 tracking-tighter">
               {completedTips.length * 150}
             </span>
             <span className="text-xl font-bold text-indigo-600 uppercase tracking-widest">XP</span>
          </div>
        </div>
        <p className="font-medium text-slate-900/60 leading-relaxed max-w-[200px] mx-auto">
          {completedTips.length === tips.length 
            ? "Félicitations, Eco-Champion ! Tu es un véritable héros !" 
            : "Continue ainsi pour devenir un Maître Gardien !"}
        </p>
      </section>
    </div>
  );
}
