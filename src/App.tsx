/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Tab } from './types';
import { Header, BottomNav } from './components/Navigation';
import { Home } from './pages/Home';
import { PlayView } from './pages/Play';
import { StoriesView } from './pages/Stories';
import { EcoView } from './pages/Eco';
import { RangerChat } from './pages/RangerChat';
import { AdminView } from './pages/Admin';
import { AnimatePresence, motion } from 'motion/react';
import { NotificationProvider, useNotifications } from './components/NotificationProvider';
import { useEffect, useRef } from 'react';
import { usePersistentState } from './hooks/usePersistentState';

function AppContent() {
  const [currentTab, setCurrentTab] = useState<Tab>('home');
  const { addNotification } = useNotifications();
  const [isMuted, setIsMuted] = usePersistentState('game_ambient_muted', true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [appSettings] = usePersistentState('app_admin_settings', {
    geminiKey: '',
    darkMode: true,
    maintenance: false,
    welcomeMessage: 'Prêt pour une aventure incroyable dans la jungle ?'
  });

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio('https://cdn.pixabay.com/audio/2022/08/04/audio_2d6108fd3d.mp3');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.2;
    }

    if (!isMuted) {
      audioRef.current.play().catch(err => {
        console.warn("Autoplay prevented:", err);
        setIsMuted(true);
      });
    } else {
      audioRef.current.pause();
    }

    return () => {
      audioRef.current?.pause();
    };
  }, [isMuted, setIsMuted]);

  useEffect(() => {
    // Simulate initial welcome
    const timer = setTimeout(() => {
      addNotification({
        title: "Bienvenue, Explorateur !",
        message: appSettings.welcomeMessage,
        type: 'info',
        icon: '🦁'
      });
    }, 2000);
    return () => clearTimeout(timer);
  }, [addNotification, appSettings.welcomeMessage]);

  useEffect(() => {
    if (appSettings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [appSettings.darkMode]);

  const renderContent = () => {
    switch (currentTab) {
      case 'home':
        return <Home onStartAdventure={() => setCurrentTab('stories')} onNavigate={(tab) => setCurrentTab(tab)} />;
      case 'play':
        return <PlayView />;
      case 'stories':
        return <StoriesView />;
      case 'eco':
        return <EcoView />;
      case 'rangers':
        return <RangerChat />;
      case 'admin':
        return <AdminView />;
      default:
        return <Home onStartAdventure={() => setCurrentTab('stories')} onNavigate={(tab) => setCurrentTab(tab)} />;
    }
  };

  return (
    <div className={`min-h-screen bg-background text-on-background transition-colors duration-300 ${appSettings.darkMode ? 'dark' : ''}`}>
      <Header 
        onBack={currentTab !== 'home' ? () => setCurrentTab('home') : undefined} 
        onRangerClick={() => setCurrentTab('rangers')}
      />
      
      <main className="pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav currentTab={currentTab} setTab={setCurrentTab} />
    </div>
  );
}

export default function App() {
  return (
    <NotificationProvider>
      <AppContent />
    </NotificationProvider>
  );
}
