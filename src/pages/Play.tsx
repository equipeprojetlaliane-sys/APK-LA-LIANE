/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Medal, Star, Volume2, Brain, Palette, Crown, ChevronLeft, Check, X, Award, Lightbulb, VolumeX } from 'lucide-react';
import { MINI_GAMES, BADGES } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { useNotifications } from '../components/NotificationProvider';
import { usePersistentState } from '../hooks/usePersistentState';

const QUIZ_QUESTIONS = {
  easy: [
    {
      question: "Quel est le surnom de l'éléphant de forêt du Gabon ?",
      options: ["Le Jardinier", "Le Roi", "Le Géant"],
      correct: 0,
      explanation: "Il aide à disperser les graines des fruits qu'il mange, permettant à la forêt de se régénérer !"
    },
    {
      question: "Quelle est la couleur du dos d'un vieux Gorille mâle ?",
      options: ["Gris/Argenté", "Noir", "Rouge"],
      correct: 0,
      explanation: "On les appelle les 'Dos Argentés' (Silverbacks) car leur pelage devient gris avec l'âge."
    }
  ],
  medium: [
    {
      question: "Où la Tortue Luth vient-elle pondre ses œufs ?",
      options: ["Dans les arbres", "Sur les plages du Gabon", "Dans les rivières", "Au sommet des montagnes"],
      correct: 1,
      explanation: "Le Gabon possède l'une des plus grandes populations de tortues luth au monde !"
    },
    {
      question: "Quel animal bondit hors de l'eau dans le parc de Loango ?",
      options: ["L'Hippo", "Le Dauphin", "La Baleine", "Le Requin"],
      correct: 0,
      explanation: "Loango est célèbre pour ses 'hippos surfeurs' qui nagent parfois dans l'océan !"
    }
  ],
  hard: [
    {
      question: "Combien de parcs nationaux compte le Gabon ?",
      options: ["3", "13", "23", "33"],
      correct: 1,
      explanation: "Le Gabon a créé un réseau de 13 parcs nationaux en 2002 pour protéger sa biodiversité unique."
    },
    {
      question: "Quel est le plus grand primate du Gabon ?",
      options: ["Le Chimpanzé", "Le Mandrill", "Le Gorille", "Le Colobe"],
      correct: 2,
      explanation: "Le Gorille des plaines de l'Ouest est le plus grand et impressionnant primate de nos forêts."
    }
  ]
};

type Difficulty = 'easy' | 'medium' | 'hard';

interface MemoryCard {
  id: number;
  content: string;
  isFlipped: boolean;
  isMatched: boolean;
}

function MemoryGame({ onBack }: { onBack: () => void }) {
  const [difficulty, setDifficulty] = usePersistentState<Difficulty | null>('game_memory_difficulty_v2', null);
  const icons = ['🐘', '🦍', '🐢', '🦓', '🦒', '🦁', '🦜', '🐊', '🐆'];
  
  const [cards, setCards, resetCards] = usePersistentState<MemoryCard[]>('game_memory_cards_v2', []);
  const [flippedCards, setFlippedCards, resetFlipped] = usePersistentState<number[]>('game_memory_flipped_v2', []);
  const [moves, setMoves, resetMoves] = usePersistentState<number>('game_memory_moves_v2', 0);
  const [isSuccess, setIsSuccess] = useState<number[] | null>(null);

  const initGame = (diff: Difficulty) => {
    const counts = { easy: 3, medium: 6, hard: 9 };
    const selectedIcons = icons.slice(0, counts[diff]);
    const doubled = [...selectedIcons, ...selectedIcons].map((content, index) => ({
      id: index,
      content,
      isFlipped: false,
      isMatched: false,
    }));
    setCards(doubled.sort(() => Math.random() - 0.5));
    setDifficulty(diff);
    setFlippedCards([]);
    setMoves(0);
    setIsSuccess(null);
  };

  const resetGame = () => {
    resetCards();
    resetFlipped();
    resetMoves();
    setDifficulty(null);
  };

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2 || cards[id].isFlipped || cards[id].isMatched) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      const [firstId, secondId] = newFlipped;
      if (cards[firstId].content === cards[secondId].content) {
        setIsSuccess([firstId, secondId]);
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[firstId].isMatched = true;
          matchedCards[secondId].isMatched = true;
          setCards(matchedCards);
          setFlippedCards([]);
          setIsSuccess(null);
        }, 600);
      } else {
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[firstId].isFlipped = false;
          resetCards[secondId].isFlipped = false;
          setCards(resetCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const isWon = cards.length > 0 && cards.every(c => c.isMatched);
  const [, setBadgeMemory] = usePersistentState('badge_memory_pro', false);

  useEffect(() => {
    if (isWon) {
      setBadgeMemory(true);
    }
  }, [isWon, setBadgeMemory]);

  if (!difficulty) {
    return (
      <div className="space-y-10 py-10">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="glass-button p-4 rounded-2xl"><ChevronLeft size={24} /></button>
          <span className="font-black text-slate-900/30 uppercase tracking-widest text-xs">Choisis ton niveau</span>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {(['easy', 'medium', 'hard'] as const).map((d) => (
            <button
              key={d}
              onClick={() => initGame(d)}
              className="glass-card p-8 rounded-[32px] text-left hover:bg-slate-900 hover:text-white transition-all group active:scale-95"
            >
              <h4 className="text-2xl font-black uppercase tracking-tight mb-2">
                {d === 'easy' ? '🐒 Débutant' : d === 'medium' ? '🐆 Aventurier' : '🦍 Expert'}
              </h4>
              <p className="text-sm opacity-60 group-hover:opacity-80">
                {d === 'easy' ? '6 cartes - Parfait pour commencer' : d === 'medium' ? '12 cartes - Pour les rangers' : '18 cartes - Un vrai défi !'}
              </p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 py-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => setDifficulty(null)} className="glass-button p-4 rounded-2xl transition-all active:scale-90"><ChevronLeft size={24} /></button>
          <span className="font-black text-slate-900/30 uppercase tracking-widest text-[10px]">
             {difficulty === 'easy' ? '🐒' : difficulty === 'medium' ? '🐆' : '🦍'}
          </span>
        </div>
        <span className="font-black text-slate-900/30 uppercase tracking-widest">Moves : {moves}</span>
      </div>

      {isWon ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center text-center py-20"
        >
          <div className="w-40 h-40 bg-green-400/20 rounded-full flex items-center justify-center mb-10 shadow-2xl">
            <Award size={80} className="text-green-500" />
          </div>
          <h3 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter">Gagné !</h3>
          <p className="text-2xl font-bold text-slate-900/40 mb-10">Tu as trouvé toutes les paires !</p>
          <div className="flex gap-4 w-full">
            <button 
              onClick={() => { resetGame(); }}
              className="flex-1 h-20 glass-button rounded-3xl font-black text-xl active:scale-95 transition-all shadow-lg"
            >
              Rejouer
            </button>
            <button 
              onClick={() => { resetGame(); onBack(); }}
              className="flex-1 h-20 bg-slate-900 text-white rounded-3xl font-black text-xl shadow-xl active:scale-95 transition-all"
            >
              Terminer
            </button>
          </div>
        </motion.div>
      ) : (
        <div className={`grid gap-4 ${difficulty === 'hard' ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-3'}`}>
          {cards.map((card) => {
            const isActive = flippedCards.includes(card.id);
            const isMatch = isSuccess?.includes(card.id);
            
            return (
              <motion.div
                key={card.id}
                whileTap={{ scale: 0.92 }}
                onClick={() => handleCardClick(card.id)}
                className={`aspect-square rounded-3xl cursor-pointer transition-all duration-500 preserve-3d relative ${
                  card.isFlipped || card.isMatched ? '[transform:rotateY(180deg)]' : ''
                }`}
              >
                <div className={`absolute inset-0 bg-slate-900 rounded-3xl [backface-visibility:hidden] flex items-center justify-center border-4 border-white/10 shadow-xl transition-all ${
                  isActive ? 'ring-4 ring-indigo-500/40 border-indigo-500' : ''
                }`}>
                  <div className="w-10 h-10 border-2 border-white/20 rounded-full flex items-center justify-center">
                     <div className="w-4 h-4 bg-white/20 rounded-full" />
                  </div>
                </div>
                <div className={`absolute inset-0 bg-white rounded-3xl [backface-visibility:hidden] [transform:rotateY(180deg)] flex items-center justify-center text-5xl shadow-xl border-4 ${
                  isMatch ? 'border-green-500 bg-green-50' : 'border-slate-900/5'
                } transition-all`}>
                  {isMatch && (
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1.5, opacity: 1 }}
                      className="absolute inset-0 bg-green-500/10 rounded-full blur-xl pointer-events-none"
                    />
                  )}
                  <span className="relative z-10">{card.content}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function QuizGame({ onBack }: { onBack: () => void }) {
  const [difficulty, setDifficulty] = usePersistentState<Difficulty | null>('game_quiz_difficulty_v2', null);
  const [currentQuestion, setCurrentQuestion, resetCurrent] = usePersistentState('game_quiz_current_v2', 0);
  const [score, setScore, resetScore] = usePersistentState('game_quiz_score_v2', 0);
  const [showResult, setShowResult, resetShowResult] = usePersistentState('game_quiz_show_result_v2', false);
  const [selectedOption, setSelectedOption, resetSelected] = usePersistentState<number | null>('game_quiz_selected_v2', null);
  const [isAnswered, setIsAnswered, resetAnswered] = usePersistentState('game_quiz_answered_v2', false);

  const [, setBadgeBeginner] = usePersistentState('badge_quiz_beginner', false);
  const [, setBadgeMaster] = usePersistentState('badge_quiz_master', false);

  const questions = difficulty ? QUIZ_QUESTIONS[difficulty] : [];

  useEffect(() => {
    if (showResult && difficulty) {
      setBadgeBeginner(true);
      if (score === questions.length && difficulty === 'hard') {
        setBadgeMaster(true);
      }
    }
  }, [showResult, score, difficulty, questions.length, setBadgeBeginner, setBadgeMaster]);

  const initGame = (diff: Difficulty) => {
    setDifficulty(diff);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const resetGame = () => {
    resetCurrent();
    resetScore();
    resetShowResult();
    resetSelected();
    resetAnswered();
    setDifficulty(null);
  };

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  if (!difficulty) {
    return (
      <div className="space-y-10 py-10">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="glass-button p-4 rounded-2xl"><ChevronLeft size={24} /></button>
          <span className="font-black text-slate-900/30 uppercase tracking-widest text-xs">Choisis ton défi</span>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {(['easy', 'medium', 'hard'] as const).map((d) => (
            <button
              key={d}
              onClick={() => initGame(d)}
              className="glass-card p-8 rounded-[32px] text-left hover:bg-slate-900 hover:text-white transition-all group active:scale-95"
            >
              <h4 className="text-2xl font-black uppercase tracking-tight mb-2">
                {d === 'easy' ? '🐒 Facile' : d === 'medium' ? '🐆 Moyen' : '🦍 Difficile'}
              </h4>
              <p className="text-sm opacity-60 group-hover:opacity-80">
                {d === 'easy' ? 'Questions simples pour débuter' : d === 'medium' ? 'Explore tes connaissances' : 'Un test pour les vrais rangers !'}
              </p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (showResult) {
    const result = (score: number, total: number) => {
      const p = (score / total) * 100;
      if (p === 100) return { title: "Parfait !", msg: "Tu es un véritable Maître Ranger ! Ton savoir sauvera la forêt.", icon: Crown };
      if (p >= 50) return { title: "Bravo !", msg: "Tu connais bien la nature gabonaise. Continue comme ça !", icon: Award };
      return { title: "C'est un début !", msg: "La forêt est pleine de mystères. Relis les histoires pour progresser.", icon: Brain };
    };
    const { title, msg, icon: ResultIcon } = result(score, questions.length);

    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center text-center py-20"
      >
        <div className="w-40 h-40 bg-indigo-500/10 rounded-full flex items-center justify-center mb-10 shadow-2xl border border-indigo-500/20">
          <ResultIcon size={80} className="text-indigo-600" />
        </div>
        <h3 className="text-5xl font-black text-slate-900 mb-4">{title}</h3>
        <p className="text-xl font-medium text-slate-900/60 mb-6 max-w-xs">{msg}</p>
        <p className="text-3xl font-black text-indigo-600 mb-12">Score : {score} / {questions.length}</p>
        <div className="flex gap-4 w-full">
            <button 
              onClick={() => { resetGame(); }}
              className="flex-1 h-20 glass-button rounded-3xl font-black text-xl active:scale-95 transition-all shadow-md"
            >
              Changer niveau
            </button>
            <button 
              onClick={() => { resetGame(); onBack(); }}
              className="flex-1 h-20 bg-slate-900 text-white rounded-3xl font-black text-xl shadow-xl active:scale-95 transition-all"
            >
              Terminer
            </button>
          </div>
      </motion.div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div className="space-y-10 py-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => resetGame()} className="glass-button p-4 rounded-2xl active:scale-90 transition-all"><ChevronLeft size={24} /></button>
          <span className="font-black text-slate-900/30 uppercase tracking-widest text-[10px]">
             {difficulty === 'easy' ? '🐒' : difficulty === 'medium' ? '🐆' : '🦍'}
          </span>
        </div>
        <span className="font-black text-slate-900/30 uppercase tracking-widest text-xs">Question {currentQuestion + 1}/{questions.length}</span>
      </div>

      <div className="glass-card p-12 rounded-[48px] shadow-2xl relative overflow-hidden">
        <motion.div 
          initial={false}
          animate={isAnswered ? { opacity: 0.1, scale: 0.95 } : { opacity: 1, scale: 1 }}
          className="relative z-10"
        >
          <h3 className="text-3xl font-bold text-slate-900 leading-tight mb-12">{q.question}</h3>
          <div className="space-y-6">
            {q.options.map((option, index) => {
              const isCorrect = index === q.correct;
              const isSelected = selectedOption === index;
              
              let statusClass = "glass-button hover:bg-slate-50";
              if (isAnswered) {
                if (isCorrect) statusClass = "bg-green-500 text-white border-green-600 shadow-lg shadow-green-500/20";
                else if (isSelected) statusClass = "bg-red-500 text-white border-red-600 shadow-lg shadow-red-500/20";
                else statusClass = "opacity-20 grayscale";
              }

              return (
                <motion.button
                  key={index}
                  whileTap={{ scale: 0.96 }}
                  disabled={isAnswered}
                  onClick={() => handleAnswer(index)}
                  className={`w-full p-8 rounded-3xl text-left font-bold text-xl transition-all flex items-center justify-between ${statusClass}`}
                >
                  <span className="relative z-10">{option}</span>
                  <AnimatePresence>
                    {isAnswered && isCorrect && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-white">
                        <Check size={28} strokeWidth={3} />
                      </motion.div>
                    )}
                    {isAnswered && isSelected && !isCorrect && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-white">
                        <X size={28} strokeWidth={3} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        <AnimatePresence>
          {isAnswered && (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mt-12 p-8 bg-indigo-500/5 rounded-3xl border border-indigo-500/10 relative overflow-hidden backdrop-blur-sm"
            >
              <div className="absolute -right-4 -top-4 opacity-10">
                <Lightbulb size={120} className="text-indigo-600" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                    <Lightbulb size={20} className="text-indigo-600" />
                  </div>
                  <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em]">Explication</p>
                </div>
                <p className="text-lg font-medium text-slate-900/70 italic leading-relaxed mb-8">
                  {q.explanation}
                </p>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={nextQuestion}
                  className="w-full h-18 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl active:bg-indigo-600 transition-colors"
                >
                  {currentQuestion + 1 < questions.length ? 'Question Suivante' : 'Voir les résultats'}
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function SoundsGame({ onBack }: { onBack: () => void }) {
  const [current, setCurrent, resetCurrent] = usePersistentState('game_sounds_current', 0);
  const [isAnswered, setIsAnswered, resetAnswered] = usePersistentState('game_sounds_answered', false);
  const [selected, setSelected, resetSelected] = usePersistentState<string | null>('game_sounds_selected', null);
  const [score, setScore, resetScore] = usePersistentState('game_sounds_score', 0);
  const [showResult, setShowResult, resetShowResult] = usePersistentState('game_sounds_show_result', false);
  const [, setBadgeExpert] = usePersistentState('badge_sound_expert', false);

  const levels = [
    { sound: '🔊', options: ['🦁', '🐘', '🦍'], correct: '🐘', hint: "C'est un barrissement !" },
    { sound: '🔊', options: ['🦍', '🦓', '🦒'], correct: '🦍', hint: "C'est un cri puissant !" },
    { sound: '🔊', options: ['🐢', '🦁', '🦓'], correct: '🦁', hint: "C'est un rugissement !" },
  ];

  useEffect(() => {
    if (showResult && score >= levels.length - 1) {
      setBadgeExpert(true);
    }
  }, [showResult, score, levels.length, setBadgeExpert]);

  const resetGame = () => {
    resetCurrent();
    resetAnswered();
    resetSelected();
    resetScore();
    resetShowResult();
  };

  const handleAnswer = (option: string) => {
    if (isAnswered) return;
    setSelected(option);
    setIsAnswered(true);
    if (option === levels[current].correct) {
      setScore(score + 1);
    }
  };

  const next = () => {
    if (current + 1 < levels.length) {
      setCurrent(current + 1);
      setIsAnswered(false);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center text-center py-20"
      >
        <div className="w-40 h-40 bg-indigo-500/10 rounded-full flex items-center justify-center mb-10 shadow-2xl border border-indigo-500/20">
          <Volume2 size={80} className="text-indigo-600" />
        </div>
        <h3 className="text-5xl font-black text-slate-900 mb-4">Bravo Ranger !</h3>
        <p className="text-xl font-medium text-slate-900/40 mb-10">Tes oreilles sont bien entraînées !</p>
        <p className="text-4xl font-black text-indigo-600 mb-12">{score} / {levels.length}</p>
        <button 
          onClick={() => { resetGame(); onBack(); }}
          className="w-full h-20 bg-slate-900 text-white rounded-3xl font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-xl"
        >
          Retour aux Jeux
        </button>
      </motion.div>
    );
  }

  const l = levels[current];

  return (
    <div className="space-y-10 py-10">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="glass-button p-4 rounded-2xl"><ChevronLeft size={24} /></button>
        <span className="font-black text-slate-900/30 uppercase tracking-widest">Niveau {current + 1}/{levels.length}</span>
      </div>

      <div className="glass-card p-12 rounded-[48px] text-center">
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-32 h-32 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-10 text-6xl shadow-2xl"
        >
          {l.sound}
        </motion.div>
        <h3 className="text-3xl font-bold text-slate-900 mb-12">Quel animal fait ce cri ?</h3>
        
        <div className="grid grid-cols-3 gap-6">
          {l.options.map((opt) => (
            <button
              key={opt}
              disabled={isAnswered}
              onClick={() => handleAnswer(opt)}
              className={`aspect-square text-5xl rounded-3xl transition-all ${
                isAnswered 
                ? (opt === l.correct ? 'bg-green-500 shadow-green-500/50 scale-105' : 'opacity-40 grayscale')
                : 'glass-button hover:scale-105'
              } ${selected === opt && opt !== l.correct ? 'bg-red-500' : ''}`}
            >
              {opt}
            </button>
          ))}
        </div>

        <AnimatePresence>
          {isAnswered && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-12 p-8 bg-indigo-500/5 rounded-3xl"
            >
              <p className="text-lg font-bold text-indigo-600 mb-4">
                {selected === l.correct ? "Bien joué !" : "Oh non !"}
              </p>
              <p className="text-slate-900/60 font-medium italic">{l.hint}</p>
              <button 
                onClick={next}
                className="mt-8 w-full h-16 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest"
              >
                Suivant
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function HabitatMatcher({ onBack }: { onBack: () => void }) {
  const animals = [
    { id: '1', name: 'Éléphant', icon: '🐘', habitat: 'Forêt' },
    { id: '2', name: 'Gorille', icon: '🦍', habitat: 'Forêt' },
    { id: '3', name: 'Tortue', icon: '🐢', habitat: 'Plage' },
    { id: '4', name: 'Hippopotame', icon: '🦛', habitat: 'Mangrove' },
  ];
  const habitats = [
    { name: 'Forêt', icon: '🌳', color: 'bg-emerald-500' },
    { name: 'Plage', icon: '🏖️', color: 'bg-yellow-400' },
    { name: 'Savane', icon: '🦁', color: 'bg-orange-400' },
    { name: 'Mangrove', icon: '💧', color: 'bg-blue-400' }
  ];
  
  const [matches, setMatches] = usePersistentState<Record<string, string>>('game_habitat_matches_v2', {});
  const [feedback, setFeedback] = useState<{ id: string; type: 'correct' | 'wrong' } | null>(null);
  const habitatRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const handleDragEnd = (event: any, info: any, animalId: string, correctHabitat: string) => {
    const x = info.point.x;
    const y = info.point.y;

    let droppedHabitat = null;
    for (const [name, ref] of Object.entries(habitatRefs.current)) {
      const element = ref as HTMLDivElement | null;
      if (element) {
        const rect = element.getBoundingClientRect();
        if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
          droppedHabitat = name;
          break;
        }
      }
    }

    if (droppedHabitat) {
      if (droppedHabitat === correctHabitat) {
        setMatches(prev => ({ ...prev, [animalId]: droppedHabitat }));
        setFeedback({ id: animalId, type: 'correct' });
        setTimeout(() => setFeedback(null), 1000);
      } else {
        setFeedback({ id: animalId, type: 'wrong' });
        setTimeout(() => setFeedback(null), 1000);
      }
    }
  };

  const isComplete = Object.keys(matches).length === animals.length;
  const [, setBadgeHabitat] = usePersistentState('badge_eco_warrior', false);

  useEffect(() => {
    if (isComplete) {
      setBadgeHabitat(true);
    }
  }, [isComplete, setBadgeHabitat]);

  const resetGame = () => {
    setMatches({});
    setFeedback(null);
  };

  return (
    <div className="space-y-8 py-10">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="glass-button p-4 rounded-2xl"><ChevronLeft size={24} /></button>
        <span className="font-black text-slate-900/30 uppercase tracking-widest text-[10px]">Glisse les animaux !</span>
      </div>

      {isComplete ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center text-center py-20"
        >
          <div className="w-40 h-40 bg-indigo-500/10 rounded-full flex items-center justify-center mb-10 shadow-2xl border border-indigo-500/20">
            <Award size={80} className="text-indigo-600" />
          </div>
          <h3 className="text-5xl font-black text-slate-900 mb-4">Génial !</h3>
          <p className="text-xl font-medium text-slate-900/40 mb-10">Tous les animaux ont retrouvé leur maison !</p>
          <button 
            onClick={() => { resetGame(); onBack(); }}
            className="w-full h-20 bg-slate-900 text-white rounded-3xl font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-xl"
          >
            Rejouer
          </button>
        </motion.div>
      ) : (
        <div className="space-y-12">
          {/* Animals to drag */}
          <div className="grid grid-cols-4 gap-4 bg-slate-900/5 p-6 rounded-[32px] min-h-[140px] items-center">
            {animals.map((animal) => (
              <div key={animal.id} className="relative flex items-center justify-center">
                {matches[animal.id] ? (
                  <div className="w-16 h-16 bg-slate-200/50 rounded-2xl flex items-center justify-center opacity-30">
                    <Check size={20} className="text-slate-400" />
                  </div>
                ) : (
                  <motion.div
                    drag
                    dragSnapToOrigin
                    onDragEnd={(e, info) => handleDragEnd(e, info, animal.id, animal.habitat)}
                    whileDrag={{ scale: 1.2, zIndex: 50 }}
                    animate={feedback?.id === animal.id && feedback.type === 'wrong' ? { x: [0, -10, 10, -10, 10, 0] } : {}}
                    className={`w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-xl cursor-grab active:cursor-grabbing border-2 ${
                      feedback?.id === animal.id 
                        ? (feedback.type === 'correct' ? 'border-green-500' : 'border-rose-500')
                        : 'border-white'
                    }`}
                  >
                    {animal.icon}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* Habitats drop zones */}
          <div className="grid grid-cols-2 gap-4">
            {habitats.map((h) => (
              <div 
                key={h.name}
                ref={el => habitatRefs.current[h.name] = el}
                className={`h-40 rounded-[40px] p-6 flex flex-col items-center justify-center gap-4 transition-all border-4 relative overflow-hidden ${
                  Object.values(matches).includes(h.name) 
                    ? 'bg-white border-slate-100' 
                    : `${h.color}/10 border-dashed border-slate-200`
                }`}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl ${h.color} text-white shadow-lg`}>
                  {h.icon}
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-slate-900/40">{h.name}</span>
                
                {/* Visual indicator of what's inside */}
                <div className="flex gap-1 mt-2">
                  {animals.filter(a => matches[a.id] === h.name).map(a => (
                    <motion.span 
                      key={a.id}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-2xl"
                    >
                      {a.icon}
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function JigsawGame({ onBack }: { onBack: () => void }) {
  const imageUrl = "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=800";
  const [tiles, setTiles, resetTiles] = usePersistentState<number[]>('game_jigsaw_tiles', () => 
    Array.from({ length: 9 }, (_, i) => i).sort(() => Math.random() - 0.5)
  );
  const [selected, setSelected, resetSelected] = usePersistentState<number | null>('game_jigsaw_selected', null);

  const resetGame = () => {
    resetTiles();
    resetSelected();
  };

  const swap = (idx: number) => {
    if (selected === null) {
      setSelected(idx);
    } else {
      const newTiles = [...tiles];
      [newTiles[selected], newTiles[idx]] = [newTiles[idx], newTiles[selected]];
      setTiles(newTiles);
      setSelected(null);
    }
  };

  const isWon = tiles.every((tile, i) => tile === i);
  const [, setBadgeJigsaw] = usePersistentState('badge_puzzle_master', false);

  useEffect(() => {
    if (isWon) {
      setBadgeJigsaw(true);
    }
  }, [isWon, setBadgeJigsaw]);

  return (
    <div className="space-y-10 py-10">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="glass-button p-4 rounded-2xl"><ChevronLeft size={24} /></button>
        <span className="font-black text-slate-900/30 uppercase tracking-widest text-[10px]">Reconstitue l'image</span>
      </div>

      {isWon ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center text-center py-20"
        >
          <div className="w-40 h-40 bg-yellow-400/20 rounded-full flex items-center justify-center mb-10 shadow-2xl">
            <Award size={80} className="text-yellow-500" />
          </div>
          <h3 className="text-5xl font-black text-slate-900 mb-4">Gagné !</h3>
          <p className="text-xl font-medium text-slate-900/40 mb-10">L'image est parfaite !</p>
          <button 
            onClick={() => { resetGame(); onBack(); }}
            className="w-full h-20 bg-slate-900 text-white rounded-3xl font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-xl"
          >
            Terminer
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-3 gap-2 aspect-square p-2 glass rounded-[40px] overflow-hidden shadow-2xl">
          {tiles.map((tile, i) => (
            <motion.div
              key={i}
              layout
              onClick={() => swap(i)}
              className={`relative cursor-pointer overflow-hidden rounded-2xl ${selected === i ? 'ring-4 ring-indigo-500 ring-offset-4 ring-offset-slate-50' : ''}`}
            >
              <div 
                className="w-full h-full bg-cover"
                style={{
                  backgroundImage: `url(${imageUrl})`,
                  backgroundPosition: `${(tile % 3) * 50}% ${Math.floor(tile / 3) * 50}%`,
                  backgroundSize: '300% 300%'
                }}
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export function PlayView() {
  const { addNotification } = useNotifications();
  const [activeGame, setActiveGame] = usePersistentState<string | null>('play_active_game', null);
  const [isMuted, setIsMuted] = usePersistentState('game_ambient_muted', true);

  const handleGameClick = (game: any) => {
    if (game.id === 'quiz') {
      setActiveGame('quiz');
    } else if (game.id === 'puzzle') {
      setActiveGame('memory');
    } else if (game.id === 'sounds') {
      setActiveGame('sounds');
    } else if (game.id === 'coloring') {
      setActiveGame('habitat');
    } else if (game.id === 'jigsaw') {
      setActiveGame('jigsaw');
    } else {
      addNotification({
        title: "Bientôt disponible",
        message: `Le jeu "${game.title}" arrive très bientôt !`,
        type: 'info',
        icon: '🎮'
      });
    }
  };

  const renderActiveGame = () => {
    switch (activeGame) {
      case 'quiz': return <QuizGame onBack={() => setActiveGame(null)} />;
      case 'memory': return <MemoryGame onBack={() => setActiveGame(null)} />;
      case 'sounds': return <SoundsGame onBack={() => setActiveGame(null)} />;
      case 'habitat': return <HabitatMatcher onBack={() => setActiveGame(null)} />;
      case 'jigsaw': return <JigsawGame onBack={() => setActiveGame(null)} />;
      default: return null;
    }
  };

  return (
    <div className="pt-24 pb-40 px-6 max-w-lg mx-auto">
      <div className="fixed top-24 right-6 z-50 flex flex-col items-center gap-2">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-xl backdrop-blur-xl border ${
            isMuted ? 'bg-white/40 border-white/20 text-slate-400' : 'bg-indigo-600 border-indigo-400 text-white animate-pulse shadow-indigo-500/20'
          }`}
        >
          {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>
        <span className={`text-[10px] font-black uppercase tracking-widest ${isMuted ? 'text-slate-400' : 'text-indigo-600'}`}>
          {isMuted ? 'Muet' : 'Jouer'}
        </span>
      </div>

      {activeGame ? (
        renderActiveGame()
      ) : (
        <div className="flex flex-col gap-10">
          <section className="text-center">
            <motion.div
               initial={{ y: -20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
            >
              <h2 className="text-5xl font-light text-slate-900 mb-3 tracking-tight">Prêt à <span className="font-bold">jouer ?</span></h2>
              <p className="text-lg font-medium text-slate-900/40 tracking-wide">Devenez un pro de la forêt gabonaise !</p>
            </motion.div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MINI_GAMES.map((game, i) => (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                onClick={() => handleGameClick(game)}
                className="glass-card group cursor-pointer rounded-[48px] p-10 flex flex-col items-center text-center"
              >
                <div className="mb-8 relative">
                  <div className="w-40 h-40 bg-slate-900/5 rounded-[40px] flex items-center justify-center p-6 border border-slate-900/10 group-hover:scale-110 transition-transform">
                    <img src={game.image} alt={game.title} className="w-full h-full object-contain drop-shadow-2xl" />
                  </div>
                  {game.isNew && (
                    <span className="absolute -top-4 -right-4 bg-slate-900 text-white rounded-full px-5 py-2 font-black text-[10px] shadow-[0_0_20px_rgba(15,23,42,0.2)] uppercase tracking-widest">
                      Nouveau
                    </span>
                  )}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">{game.title}</h3>
                <p className="text-sm font-medium text-slate-900/40 leading-relaxed">{game.description}</p>
              </motion.div>
            ))}
          </div>

          <section className="glass rounded-[48px] p-12 border-white/40 shadow-2xl">
            <div className="flex items-center gap-6 mb-10">
              <div className="w-16 h-16 rounded-2xl bg-yellow-500/10 flex items-center justify-center border border-yellow-400/20">
                <Medal size={32} className="text-yellow-600" />
              </div>
              <div>
                <div className="text-slate-900/40 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Tes Trophées</div>
                <h4 className="text-3xl font-black text-slate-900">Badges Gagnés</h4>
              </div>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-6">
              {BADGES.map((badge) => {
                const [isUnlocked] = usePersistentState(`badge_${badge.id}`, false);
                return (
                  <motion.div 
                    key={badge.id}
                    className="flex flex-col items-center gap-3 group"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className={`w-20 h-20 rounded-3xl flex items-center justify-center text-4xl shadow-xl transition-all relative ${
                      isUnlocked ? 'bg-white border-2 border-yellow-400' : 'bg-slate-100 grayscale opacity-40'
                    }`}>
                      {badge.icon}
                      {isUnlocked && (
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center border-2 border-white"
                        >
                          <Check size={12} className="text-white" strokeWidth={4} />
                        </motion.div>
                      )}
                    </div>
                    <span className={`text-[10px] font-black uppercase text-center leading-tight transition-colors ${
                      isUnlocked ? 'text-slate-900' : 'text-slate-900/20'
                    }`}>
                      {badge.title}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </section>

          <section className="glass rounded-[48px] p-12 border-white/40 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.05] scale-200 rotate-12">
               <Crown size={200} />
            </div>
            
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-400/20">
                  <Star size={32} className="text-indigo-600 fill-current shadow-indigo-500/20" />
                </div>
                <div>
                  <div className="text-slate-900/40 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Tes progrès</div>
                  <h4 className="text-3xl font-black text-slate-900">Niveau 12</h4>
                </div>
              </div>
              <span className="text-xl font-bold text-slate-900 py-2 px-6 rounded-2xl glass-button">1200 XP</span>
            </div>

            <div className="h-4 w-full bg-slate-900/5 rounded-full overflow-hidden border border-slate-900/5 p-1">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '65%' }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full relative shadow-[0_0_20px_rgba(79,70,229,0.2)]"
              />
            </div>
            <p className="mt-8 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-900/30 flex items-center justify-center gap-3">
               <Star size={14} className="text-indigo-600" />
               -300 XP avant le badge "Gorille Agile"
            </p>
          </section>
        </div>
      )}
    </div>
  );
}
