import React, { createContext, useContext, useMemo, useState } from 'react';
import { SettingsState, Units } from '../types';

type SettingsContextType = SettingsState & {
  setUnits: (u: Units) => void;
  toggleCategory: (c: string) => void;
  setCategories: (c: string[]) => void;
};

const defaultCategories = ['general', 'business', 'technology', 'sports', 'health', 'science', 'entertainment'];

const SettingsContext = createContext<SettingsContextType | null>(null);

export const SettingsProvider = ({ children }: { children: React.ReactNode }) => {
  const [units, setUnits] = useState<Units>('metric');
  const [categories, setCategories] = useState<string[]>(['general', 'technology']);

  const value = useMemo(() => ({
    units,
    categories,
    setUnits,
    toggleCategory: (c: string) => {
      setCategories(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);
    },
    setCategories,
  }), [units, categories]);

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
};

export const allCategories = defaultCategories;
