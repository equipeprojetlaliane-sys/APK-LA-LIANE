import { useState, useEffect } from 'react';

export function usePersistentState<T>(key: string, initialState: T | (() => T)) {
  const [state, setState] = useState<T>(() => {
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved state for key:', key, e);
      }
    }
    return typeof initialState === 'function' ? (initialState as () => T)() : initialState;
  });

  useEffect(() => {
    const rawValue = JSON.stringify(state);
    const existing = localStorage.getItem(key);
    
    // Only update and broadcast if the value has actually changed in localStorage
    if (existing !== rawValue) {
      localStorage.setItem(key, rawValue);
      window.dispatchEvent(new CustomEvent('persistentStateUpdate', { 
        detail: { key, value: state } 
      }));
    }
  }, [key, state]);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          setState((current) => {
            if (JSON.stringify(current) === e.newValue) return current;
            return parsed;
          });
        } catch (err) {
          console.error('Failed to parse storage update:', err);
        }
      }
    };

    const handleCustomEvent = (e: any) => {
      if (e.detail.key === key) {
        const newValue = e.detail.value;
        setState((current) => {
          // Use a faster check if possible, or stringify for deep objects
          if (current === newValue) return current;
          if (JSON.stringify(current) === JSON.stringify(newValue)) return current;
          return newValue;
        });
      }
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('persistentStateUpdate', handleCustomEvent);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('persistentStateUpdate', handleCustomEvent);
    };
  }, [key]);

  const resetState = () => {
    const nextState = typeof initialState === 'function' ? (initialState as () => T)() : initialState;
    setState(nextState);
  };

  return [state, setState, resetState] as const;
}
