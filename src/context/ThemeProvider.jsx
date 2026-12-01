import React, { useEffect } from 'react';
import { ThemeContext } from './themeContext';

/**
 * Light-Theme-Only Provider
 * Enforces the editorial light visual system across the entire portfolio.
 */
export default function ThemeProvider({ children }) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('light');
    root.classList.remove('dark');
    try {
      localStorage.setItem('portfolio-theme', 'light');
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const value = {
    theme: 'light',
    setTheme: () => {},
    toggleTheme: () => {},
    isDark: false,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
