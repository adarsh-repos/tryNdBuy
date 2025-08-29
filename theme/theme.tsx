import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import {
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme,
  Theme as NavigationTheme,
} from '@react-navigation/native';

export type ColorPalette = {
  background: string;
  text: string;
  card: string;
  border: string;
  primary: string;
  secondary: string;
  success: string;
  danger: string;
  muted: string;
  lightText: string;
};

export type AppTheme = {
  mode: 'light' | 'dark';
  colors: ColorPalette;
};

export const lightTheme: AppTheme = {
  mode: 'light',
  colors: {
    background: '#FFFFFF',
    text: '#000000',
    card: '#F9FAFB',
    border: '#E5E7EB',
    primary: '#2563EB',
    secondary: '#6B7280',
    success: '#16A34A',
    danger: '#DC2626',
    muted: '#9CA3AF',
    lightText: '#D3D3D3',
  },
};

export const darkTheme: AppTheme = {
  mode: 'dark',
  colors: {
    background: '#000000',
    text: '#E5E7EB',
    card: '#111827',
    border: '#1F2937',
    primary: '#60A5FA',
    secondary: '#9CA3AF',
    success: '#22C55E',
    danger: '#F87171',
    muted: '#6B7280',
    lightText: '#D3D3D3',
  },
};

function toNavigationTheme(appTheme: AppTheme): NavigationTheme {
  if (appTheme.mode === 'dark') {
    return {
      ...NavigationDarkTheme,
      colors: {
        ...NavigationDarkTheme.colors,
        background: appTheme.colors.background,
        text: appTheme.colors.text,
        primary: appTheme.colors.primary,
        card: appTheme.colors.card,
        border: appTheme.colors.border,
        notification: appTheme.colors.danger,
      },
    };
  }
  return {
    ...NavigationDefaultTheme,
    colors: {
      ...NavigationDefaultTheme.colors,
      background: appTheme.colors.background,
      text: appTheme.colors.text,
      primary: appTheme.colors.primary,
      card: appTheme.colors.card,
      border: appTheme.colors.border,
      notification: appTheme.colors.danger,
    },
  };
}

type ThemeContextValue = {
  theme: AppTheme;
  navTheme: NavigationTheme;
  mode: 'light' | 'dark';
  toggleTheme: () => void;
  setMode: (mode: 'light' | 'dark') => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const systemScheme = useColorScheme();
  const [overrideMode, setOverrideMode] = useState<'light' | 'dark' | undefined>(undefined);

  const mode: 'light' | 'dark' = overrideMode ?? (systemScheme === 'dark' ? 'dark' : 'light');
  const appTheme = mode === 'dark' ? darkTheme : lightTheme;
  const navTheme = useMemo(() => toNavigationTheme(appTheme), [appTheme]);

  const toggleTheme = useCallback(() => {
    setOverrideMode(prev => (prev ?? mode) === 'dark' ? 'light' : 'dark');
  }, [mode]);

  const setMode = useCallback((m: 'light' | 'dark') => setOverrideMode(m), []);

  const value = useMemo(
    () => ({ theme: appTheme, navTheme, mode, toggleTheme, setMode }),
    [appTheme, navTheme, mode, toggleTheme, setMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useAppTheme = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useAppTheme must be used within ThemeProvider');
  }
  return ctx;
};


