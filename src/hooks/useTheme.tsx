'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { type ThemeId, themes } from '@/lib/themes';

interface ThemeContextValue {
  themeId: ThemeId;
  theme: typeof themes[ThemeId];
  setTheme: (id: ThemeId) => void;
  cycleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>('western-road');

  const setTheme = useCallback((id: ThemeId) => {
    if (themes[id]) setThemeId(id);
  }, []);

  const cycleTheme = useCallback(() => {
    const ids = Object.keys(themes) as ThemeId[];
    const idx = ids.indexOf(themeId);
    setThemeId(ids[(idx + 1) % ids.length]);
  }, [themeId]);

  const theme = themes[themeId];

  return (
    <ThemeContext.Provider value={{ themeId, theme, setTheme, cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
