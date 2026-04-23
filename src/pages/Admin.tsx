import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Plus, Users, Trash2, LogOut, Check, X, FileText, Settings, Key, Moon, Sun } from 'lucide-react';
import { usePersistentState } from '../hooks/usePersistentState';
import { Animal } from '../types';

interface MockUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  lastSeen: string;
}

export function AdminView() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'content' | 'users' | 'settings'>('content');
  
  const [customStories, setCustomStories] = usePersistentState<Animal[]>('custom_stories', []);
  const [appSettings, setAppSettings] = usePersistentState('app_admin_settings', {
    geminiKey: '',
    darkMode: true,
    maintenance: false,
    welcomeMessage: 'Prêt pour une aventure incroyable dans la jungle ?'
  });
  const [mockUsers, setMockUsers] = usePersistentState<MockUser[]>('mock_users', [
    { id: '1', name: 'Papa Ranger', email: 'papa@gabon.ga', role: 'admin', lastSeen: 'Il y a 10 min' },
    { id: '2', name: 'Léa Exploratrice', email: 'lea@ecole.ga', role: 'user', lastSeen: 'Il y a 2h' },
    { id: '3', name: 'Kévin', email: 'kevin@gabon.ga', role: 'user', lastSeen: 'Hier' },
  ]);

  const [newStory, setNewStory] = useState<Partial<Animal>>({
    name: '',
    scientificName: '',
    habitat: 'forest',
    status: 'protected',
    description: '',
    funFact: '',
    icon: '🐾'
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin') {
      setIsAuthenticated(true);
    } else {
      alert('Mot de passe incorrect (Astuce : admin)');
    }
  };

  const handleAddStory = () => {
    if (!newStory.name || !newStory.description) return;
    
    const story: Animal = {
      ...newStory as Animal,
      id: `custom_${Date.now()}`,
      image: 'https://images.unsplash.com/photo-1546272442-76af03f66251?q=80&w=2068&auto=format&fit=crop'
    };

    setCustomStories([...customStories, story]);
    setNewStory({
      name: '',
      scientificName: '',
      habitat: 'forest',
      status: 'protected',
      description: '',
      funFact: '',
      icon: '🐾'
    });
  };

  const deleteStory = (id: string) => {
    setCustomStories(customStories.filter(s => s.id !== id));
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md glass-card p-8 text-center"
        >
          <div className="w-20 h-20 bg-indigo-100 rounded-3xl flex items-center justify-center mx-auto mb-6 text-indigo-600 shadow-inner">
            <Shield size={40} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">Espace Admin</h2>
          <p className="text-slate-500 mb-8">Réservé aux gardiens du parc</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="password" 
                placeholder="Mot de passe"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-mono"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-900/10"
            >
              Se Connecter
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-40 px-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900">Console Admin</h1>
          <p className="text-slate-500">Bienvenue, super-ranger !</p>
        </div>
        <button 
          onClick={() => setIsAuthenticated(false)}
          className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-rose-500 shadow-md border border-slate-100"
        >
          <LogOut size={20} />
        </button>
      </div>

      <div className="flex gap-4 mb-8 p-1 bg-slate-900/5 rounded-2xl overflow-x-auto no-scrollbar">
        <button 
          onClick={() => setActiveTab('content')}
          className={`flex-1 min-w-[120px] flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all ${activeTab === 'content' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <FileText size={20} />
          Contenu
        </button>
        <button 
          onClick={() => setActiveTab('users')}
          className={`flex-1 min-w-[120px] flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all ${activeTab === 'users' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <Users size={20} />
          Utilisateurs
        </button>
        <button 
          onClick={() => setActiveTab('settings')}
          className={`flex-1 min-w-[120px] flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all ${activeTab === 'settings' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <Settings size={20} />
          Réglages
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'content' && (
          <motion.div 
            key="content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {/* ... Content UI remains similarly but with fixed key and handleTab update ... */}
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Plus size={20} className="text-indigo-500" />
                Ajouter une Histoire / BD
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <input 
                  type="text" 
                  placeholder="Nom de l'animal / Titre"
                  className="w-full px-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-indigo-500/20"
                  value={newStory.name}
                  onChange={e => setNewStory({...newStory, name: e.target.value})}
                />
                <input 
                  type="text" 
                  placeholder="Nom scientifique"
                  className="w-full px-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-indigo-500/20"
                  value={newStory.scientificName}
                  onChange={e => setNewStory({...newStory, scientificName: e.target.value})}
                />
                <select 
                  className="w-full px-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white outline-none"
                  value={newStory.habitat}
                  onChange={e => setNewStory({...newStory, habitat: e.target.value as any})}
                >
                  <option value="forest">Forêt Profonde</option>
                  <option value="mangrove">Mangroves</option>
                  <option value="savanna">Savane</option>
                  <option value="ocean">Océan</option>
                  <option value="coast">Côte</option>
                </select>
                <input 
                  type="text" 
                  placeholder="Emoji / Icône"
                  className="w-full px-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white outline-none"
                  value={newStory.icon}
                  onChange={e => setNewStory({...newStory, icon: e.target.value})}
                />
              </div>
              <textarea 
                placeholder="Histoire de l'animal ou contenu de la BD..."
                className="w-full px-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white outline-none min-h-[120px] mb-6"
                value={newStory.description}
                onChange={e => setNewStory({...newStory, description: e.target.value})}
              />
              <button 
                onClick={handleAddStory}
                className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all active:scale-[0.98]"
              >
                Publier l'histoire
              </button>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-slate-500 uppercase text-xs tracking-widest px-2">Histoires personnalisées</h3>
              {customStories.length === 0 ? (
                <div className="py-12 text-center text-slate-400 border-2 border-dashed border-slate-100 rounded-3xl">
                  <FileText size={40} className="mx-auto mb-2 opacity-20" />
                  <p>Aucune histoire ajoutée pour le moment</p>
                </div>
              ) : (
                customStories.map(story => (
                  <div key={story.id} className="glass-card p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-2xl shadow-inner">
                        {story.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{story.name}</h4>
                        <p className="text-xs text-slate-400">{story.scientificName}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => deleteStory(story.id)}
                      className="p-3 text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}

        {activeTab === 'users' && (
          <motion.div 
            key="users"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between px-2 mb-4">
              <h3 className="font-bold text-slate-500 uppercase text-xs tracking-widest">Utilisateurs actifs</h3>
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                {mockUsers.length} Inscrits
              </span>
            </div>
            
            {mockUsers.map(user => (
              <div key={user.id} className="glass-card p-5 group flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner ${user.role === 'admin' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    {user.role === 'admin' ? <Shield size={24} /> : <Users size={24} />}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg leading-tight">{user.name}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-sm text-slate-400">{user.email}</span>
                      <span className="w-1 h-1 bg-slate-200 rounded-full" />
                      <span className="text-xs font-medium text-indigo-500">{user.lastSeen}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                    <Settings size={18} />
                  </button>
                  {user.role !== 'admin' && (
                    <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-rose-50 hover:text-rose-500 transition-all">
                      <X size={18} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <motion.div 
            key="settings"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold mb-6">Paramètres de l'Application</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2 uppercase tracking-wider">Clé API Gemini</label>
                  <div className="relative">
                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="password" 
                      placeholder="sk-..."
                      className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white outline-none font-mono"
                      value={appSettings.geminiKey}
                      onChange={e => setAppSettings({...appSettings, geminiKey: e.target.value})}
                    />
                  </div>
                  <p className="mt-2 text-xs text-slate-400 italic">Utilisée pour le Ranger Chat et les conseils écolo personnalisés.</p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2 uppercase tracking-wider">Message d'Accueil</label>
                  <textarea 
                    className="w-full px-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white outline-none min-h-[80px]"
                    value={appSettings.welcomeMessage}
                    onChange={e => setAppSettings({...appSettings, welcomeMessage: e.target.value})}
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-white/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600">
                      {appSettings.darkMode ? <Moon size={20} /> : <Sun size={20} />}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">Mode Sombre</h4>
                      <p className="text-xs text-slate-400">Activer le thème sombre pour toute l'application.</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setAppSettings({...appSettings, darkMode: !appSettings.darkMode})}
                    className={`w-12 h-6 rounded-full transition-all relative ${appSettings.darkMode ? 'bg-indigo-600' : 'bg-slate-300'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${appSettings.darkMode ? 'left-7' : 'left-1'}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-white/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-600">
                      <Shield size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">Mode Maintenance</h4>
                      <p className="text-xs text-slate-400">Désactiver les jeux et le chat temporairement.</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setAppSettings({...appSettings, maintenance: !appSettings.maintenance})}
                    className={`w-12 h-6 rounded-full transition-all relative ${appSettings.maintenance ? 'bg-indigo-600' : 'bg-slate-300'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${appSettings.maintenance ? 'left-7' : 'left-1'}`} />
                  </button>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 border-rose-100">
              <h3 className="text-xl font-bold mb-4 text-rose-500">Zone de Danger</h3>
              <p className="text-sm text-slate-500 mb-6">Ces actions sont irréversibles et affectent tous les utilisateurs locaux.</p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => {
                    if (confirm('Effacer toutes les histoires personnalisées ?')) setCustomStories([]);
                  }}
                  className="flex-1 py-3 px-4 bg-rose-50 text-rose-600 font-bold rounded-xl hover:bg-rose-100 transition-all border border-rose-100 flex items-center justify-center gap-2"
                >
                  <Trash2 size={18} />
                  Vider le Contenu
                </button>
                <button 
                  onClick={() => localStorage.clear()}
                  className="flex-1 py-3 px-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                >
                  <X size={18} />
                  Reset App
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
