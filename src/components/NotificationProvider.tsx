/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, X, Info, CheckCircle, AlertTriangle } from 'lucide-react';
import { AppNotification } from '../types';

interface NotificationContextType {
  notifications: AppNotification[];
  addNotification: (notification: Omit<AppNotification, 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  const addNotification = useCallback((n: Omit<AppNotification, 'id' | 'timestamp'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    const timestamp = Date.now();
    setNotifications((prev) => [...prev, { ...n, id, timestamp }]);

    // Auto-remove after 6 seconds
    setTimeout(() => {
      setNotifications((prev) => prev.filter((item) => item.id !== id));
    }, 6000);
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, removeNotification }}>
      {children}
      <div className="fixed top-24 right-6 left-6 md:left-auto md:w-96 z-[100] flex flex-col gap-4 pointer-events-none">
        <AnimatePresence>
          {notifications.map((n) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              className="pointer-events-auto bg-white/80 backdrop-blur-2xl border border-white/50 rounded-[32px] p-6 shadow-[0_20px_40px_rgba(0,0,0,0.1)] flex items-start gap-5 group"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                n.type === 'success' ? 'bg-green-500/10 text-green-600' :
                n.type === 'warning' ? 'bg-orange-500/10 text-orange-600' :
                'bg-indigo-500/10 text-indigo-600'
              }`}>
                {n.icon ? <span className="text-2xl">{n.icon}</span> : <Bell size={24} />}
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-slate-900 tracking-tight">{n.title}</h4>
                <p className="text-sm text-slate-900/60 mt-1 leading-relaxed">{n.message}</p>
              </div>

              <button 
                onClick={() => removeNotification(n.id)}
                className="w-8 h-8 rounded-full bg-slate-900/5 flex items-center justify-center text-slate-900/20 hover:text-slate-900 hover:bg-slate-900/10 transition-colors"
              >
                <X size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}
