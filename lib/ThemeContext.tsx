'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export type ThemeType = 'pink' | 'blue' | 'green';

type ThemeContextType = {
  currentTheme: ThemeType;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getThemeForRoute(path: string): ThemeType {
  if (path.startsWith('/cofounder')) return 'green';
  if (path.startsWith('/company')) return 'blue';
  return 'pink'; // default theme for root and other routes
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  
  // Initialize with system dark mode preference
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<ThemeType>('pink');

  // Handle initial setup after mount
  useEffect(() => {
    setMounted(true);
    const darkModePreference = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDarkMode(darkModePreference);
    setCurrentTheme(getThemeForRoute(pathname || ''));
  }, [pathname]);

  // Update theme when route changes
  useEffect(() => {
    if (mounted) {
      setCurrentTheme(getThemeForRoute(pathname || ''));
    }
  }, [pathname, mounted]);

  // Listen for system dark mode changes
  useEffect(() => {
    if (mounted) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = (e: MediaQueryListEvent) => {
        setIsDarkMode(e.matches);
      };

      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [mounted]);

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, []);

  // Prevent hydration mismatch by returning null on server
  if (!mounted) {
    return null;
  }

  return (
    <ThemeContext.Provider 
      value={{
        currentTheme,
        isDarkMode,
        toggleDarkMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}