/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BookOpen, Star, PlayCircle, AlertTriangle, Info, Sparkles, ChevronLeft, ChevronRight, Volume2, Check, Share2 } from 'lucide-react';
import { ANIMALS } from '../constants';
import { Animal } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { usePersistentState } from '../hooks/usePersistentState';
import { useNotifications } from '../components/NotificationProvider';

export function StoriesView() {
  const { addNotification } = useNotifications();
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [isReading, setIsReading] = useState(false);
  const [filter, setFilter] = useState('Tous');
  const [page, setPage] = useState(1);
  const [isFetching, setIsFetching] = useState(false);
  const [externalAnimals, setExternalAnimals] = useState<Animal[]>([]);
  
  const [readStories, setReadStories] = usePersistentState<string[]>('stories_read_ids', []);
  const [, setBadgeReader1] = usePersistentState('badge_story_reader_1', false);
  const [, setBadgeReaderAll] = usePersistentState('badge_story_reader_all', false);
  const [customStories] = usePersistentState<Animal[]>('custom_stories', []);

  const allAnimals = [...ANIMALS, ...customStories, ...externalAnimals];

  const fetchMoreAnimals = async () => {
    if (isFetching) return;
    setIsFetching(true);
    try {
      // Using a public API for demonstration (FreeTestAPI)
      const response = await fetch(`https://freetestapi.com/api/v1/animals?limit=4&page=${page}`);
      if (!response.ok) throw new Error('API call failed');
      const data = await response.json();
      
      // Mapping external data to our Animal type
      const mapped: Animal[] = data.map((item: any) => ({
        id: `ext-${item.id}`,
        name: item.name,
        scientificName: item.scientific_name || 'N/A',
        habitat: 'forest', // Default for demo
        image: item.image || 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&q=80&w=800',
        description: item.description || 'Un nouvel habitant mystérieux de la forêt gabonaise.',
        funFact: item.diet || 'Il aime explorer de nouveaux horizons.',
        icon: '🐾',
        status: 'protected'
      }));

      setExternalAnimals(prev => [...prev, ...mapped]);
      setPage(prev => prev + 1);
      
      addNotification({
        title: "Nouveaux animaux !",
        message: `${mapped.length} nouveaux habitants ont rejoint la forêt.`,
        type: 'success',
        icon: '🎒'
      });
    } catch (error) {
      console.error(error);
      addNotification({
        title: "Erreur de connexion",
        message: "Impossible de charger plus d'animaux pour le moment.",
        type: 'warning',
        icon: '📡'
      });
    } finally {
      setIsFetching(false);
    }
  };

  const habitatMap: Record<string, string> = {
    'Forêt Profonde': 'forest',
    'Mangroves': 'mangrove',
    'Savane': 'savanna',
    'Océan': 'ocean',
    'Côte': 'coast'
  };

  const filteredAnimals = filter === 'Tous' 
    ? allAnimals 
    : allAnimals.filter(a => a.habitat === habitatMap[filter]);

  useEffect(() => {
    if (isReading && selectedAnimal) {
      const timer = setTimeout(() => {
        setIsReading(false);
        if (!readStories.includes(selectedAnimal.id)) {
          const updated = [...readStories, selectedAnimal.id];
          setReadStories(updated);
          
          // Badge logic
          setBadgeReader1(true);
          if (updated.length === ANIMALS.length) {
            setBadgeReaderAll(true);
          }
        }
      }, 5000); 
      return () => clearTimeout(timer);
    }
  }, [isReading, selectedAnimal, readStories, setReadStories, setBadgeReader1, setBadgeReaderAll]);

  const handleShare = (animal: Animal) => {
    const shareData = {
      title: `Découvre le ${animal.name} au Gabon !`,
      text: `Viens lire l'histoire incroyable du ${animal.name} dans la forêt du Gabon.`,
      url: window.location.href, // Simplifié pour la démo, idéalement inclut l'ID
    };

    if (navigator.share) {
      navigator.share(shareData).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      addNotification({
        title: "Lien copié !",
        message: "Tu peux maintenant envoyer l'histoire à tes amis.",
        type: 'success',
        icon: '🔗'
      });
    }
  };

  if (selectedAnimal) {
    return (
      <div className="pt-24 pb-40 px-6 max-w-lg mx-auto flex flex-col gap-10 leaf-pattern min-h-screen relative z-10">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => setSelectedAnimal(null)}
            className="flex items-center gap-3 text-slate-900/40 font-bold uppercase tracking-widest text-[10px] hover:text-slate-900 transition-colors"
          >
            <ChevronLeft size={16} /> Retour
          </button>
          
          <button 
            onClick={() => handleShare(selectedAnimal)}
            className="w-10 h-10 rounded-2xl glass-button flex items-center justify-center text-indigo-600 active:scale-95 transition-all shadow-md"
          >
            <Share2 size={20} />
          </button>
        </div>

        <section className="relative pt-16 group">
          <div className="absolute inset-0 bg-indigo-500/10 rounded-[48px] blur-3xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <motion.div 
            layoutId={`card-${selectedAnimal.id}`}
            className="relative glass rounded-[48px] p-10 flex flex-col items-center"
          >
            <div className="w-72 h-72 -mt-32 mb-8">
              <motion.img 
                layoutId={`img-${selectedAnimal.id}`}
                src={selectedAnimal.image} 
                alt={selectedAnimal.name} 
                className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(15,23,42,0.1)]" 
              />
            </div>
            <div className="text-center">
              <h2 className="text-5xl font-light text-slate-900 leading-tight tracking-tight">Le <span className="font-bold">{selectedAnimal.name}</span></h2>
              {readStories.includes(selectedAnimal.id) && (
                <div className="mt-4 flex items-center justify-center gap-2 text-indigo-600 font-bold uppercase tracking-widest text-[10px]">
                  <Check size={12} strokeWidth={4} /> Histoire lue
                </div>
              )}
              <p className="font-medium text-xs text-slate-900/40 uppercase tracking-[0.3em] mt-4 italic">{selectedAnimal.scientificName}</p>
            </div>
          </motion.div>
        </section>

        <button 
          onClick={() => setIsReading(true)}
          disabled={isReading}
          className={`w-full py-8 rounded-[40px] shadow-2xl flex items-center justify-center gap-6 active:scale-95 transition-all ${
            isReading ? 'bg-indigo-600' : 'bg-slate-900'
          } text-white`}
        >
          {isReading ? (
            <>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
              >
                <Volume2 size={48} className="fill-current" />
              </motion.div>
              <span className="text-2xl font-black">Lecture...</span>
            </>
          ) : (
            <>
              <PlayCircle size={48} className="fill-current" />
              <span className="text-2xl font-black">Écouter</span>
            </>
          )}
        </button>

        {selectedAnimal.status !== 'protected' && (
          <div className="glass bg-red-500/5 border-red-500/10 rounded-[32px] p-8 flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center border border-red-400/20 shadow-[0_0_15px_rgba(239,68,68,0.1)]">
              <AlertTriangle className="text-red-500" size={32} />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900 tracking-tight uppercase">Statut : En danger</p>
              <p className="font-medium text-[10px] text-red-500/60 mt-1 uppercase tracking-widest">Action requise</p>
            </div>
          </div>
        )}

        <div className="space-y-8">
          <h3 className="text-[10px] font-black text-slate-900/30 uppercase tracking-[0.3em] flex items-center gap-3">
            <Info size={16} />
            Immersion
          </h3>
          <div className="glass-card p-10 rounded-[40px]">
            <p className="text-xl font-light text-slate-900/70 leading-relaxed">
              {selectedAnimal.description}
            </p>
          </div>
        </div>

        <div className="relative overflow-hidden glass rounded-[40px] border-indigo-500/20 p-10">
           <div className="absolute -right-12 -bottom-12 opacity-[0.03] scale-150 rotate-12">
              <Sparkles size={200} className="text-indigo-600" />
           </div>
           <div className="relative z-10">
             <h3 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] flex items-center gap-3 mb-6">
               <Sparkles size={16} />
               Secret de forêt
             </h3>
             <p className="text-xl font-medium text-slate-900/80 leading-relaxed italic">
               "{selectedAnimal.funFact}"
             </p>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-40 px-6 max-w-lg mx-auto flex flex-col gap-10 relative z-10">
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-5xl font-light text-slate-900 tracking-tight">Découvrir <span className="font-bold">les amis</span></h2>
          <Star className="text-indigo-600/30 fill-current" size={40} />
        </div>
        <p className="text-lg font-medium text-slate-900/40 leading-relaxed">Choisissez un habitant pour commencer votre voyage.</p>
      </section>

      <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 no-scrollbar">
        {['Tous', 'Forêt Profonde', 'Mangroves', 'Savane', 'Océan', 'Côte'].map((label, i) => (
          <button 
            key={i}
            onClick={() => setFilter(label)}
            className={`px-8 py-4 rounded-full font-bold whitespace-nowrap transition-all border ${
              filter === label ? 'bg-slate-900 text-white border-slate-900' : 'glass-button'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-8">
        {filteredAnimals.map((animal) => (
          <motion.div
            key={animal.id}
            layoutId={`card-${animal.id}`}
            onClick={() => setSelectedAnimal(animal)}
            whileHover={{ y: -5 }}
            className="relative glass-card group cursor-pointer flex flex-col justify-end p-8 h-80 rounded-[48px]"
          >
             <div className="absolute -top-6 -right-6 w-44 h-44 group-hover:scale-110 transition-transform">
                <motion.img 
                  layoutId={`img-${animal.id}`}
                  src={animal.image} 
                  alt={animal.name} 
                  className="w-full h-full object-contain drop-shadow-[0_20px_40px_rgba(15,23,42,0.08)]" 
                />
             </div>
             <div className="relative z-10">
               <div className="flex items-center justify-between mb-4">
                 <div className="w-10 h-10 rounded-xl bg-slate-900/5 flex items-center justify-center border border-slate-900/5">
                   <span className="text-xl">{animal.icon}</span>
                 </div>
                 {readStories.includes(animal.id) && (
                   <div className="bg-indigo-600 text-white p-1 rounded-full shadow-lg">
                     <Check size={12} strokeWidth={4} />
                   </div>
                 )}
               </div>
               <h3 className="text-2xl font-bold text-slate-900 tracking-tight leading-none">{animal.name}</h3>
             </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <button 
          onClick={fetchMoreAnimals}
          disabled={isFetching}
          className={`px-10 py-5 rounded-[32px] font-black uppercase tracking-widest text-xs transition-all flex items-center gap-4 ${
            isFetching ? 'bg-slate-100 text-slate-400' : 'bg-slate-900 text-white shadow-xl hover:scale-105 active:scale-95'
          }`}
        >
          {isFetching ? (
            <>
              <motion.div 
                animate={{ rotate: 360 }} 
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                className="w-5 h-5 border-2 border-slate-300 border-t-indigo-600 rounded-full"
              />
              Chargement...
            </>
          ) : (
            <>
              Explorer plus d'espèces
              <ChevronRight size={18} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
