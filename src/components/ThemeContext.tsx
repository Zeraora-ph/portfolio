'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const stored = window.localStorage.getItem('ph-portfolio-theme');
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = (next: Theme) => {
      setTheme(next);
      document.documentElement.classList.toggle('dark', next === 'dark');
      document.documentElement.style.colorScheme = next;
    };

    if (stored === 'dark' || stored === 'light') {
      applyTheme(stored);
    } else {
      applyTheme(media.matches ? 'dark' : 'light');
    }

    const onSystemChange = (event: MediaQueryListEvent) => {
      if (!window.localStorage.getItem('ph-portfolio-theme')) {
        applyTheme(event.matches ? 'dark' : 'light');
      }
    };

    media.addEventListener('change', onSystemChange);
    return () => media.removeEventListener('change', onSystemChange);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === 'light' ? 'dark' : 'light';
      document.documentElement.classList.toggle('dark', next === 'dark');
      document.documentElement.style.colorScheme = next;
      window.localStorage.setItem('ph-portfolio-theme', next);
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
