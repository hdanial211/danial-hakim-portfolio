import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeMode = 'dark' | 'light';
export type DensityMode = 'compact' | 'comfortable' | 'spacious';

export interface HciSettingsState {
  theme: ThemeMode;
  fontScale: number;
  density: DensityMode;
  reducedMotion: boolean;
  highContrast: boolean;
}

interface HciSettingsContextValue extends HciSettingsState {
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  setFontScale: (scale: number) => void;
  setDensity: (density: DensityMode) => void;
  setReducedMotion: (reduced: boolean) => void;
  setHighContrast: (enabled: boolean) => void;
  resetDefaults: () => void;
}

const DEFAULT_SETTINGS: HciSettingsState = {
  theme: 'light',
  fontScale: 1,
  density: 'comfortable',
  reducedMotion: false,
  highContrast: false,
};

const STORAGE_KEY = 'danial_portfolio_hci_settings_v2';

const HciSettingsContext = createContext<HciSettingsContextValue | null>(null);

const DENSITY_MAP: Record<DensityMode, string> = {
  compact: '0.8',
  comfortable: '1',
  spacious: '1.22',
};

export function HciSettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<HciSettingsState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage access errors in restricted modes
    }
    return DEFAULT_SETTINGS;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', settings.theme);
    root.setAttribute('data-high-contrast', String(settings.highContrast));
    root.setAttribute('data-reduced-motion', String(settings.reducedMotion));
    root.style.setProperty('--ui-font-scale', String(settings.fontScale));
    root.style.setProperty('--ui-density-scale', DENSITY_MAP[settings.density]);
    root.style.setProperty('--ui-motion-scale', settings.reducedMotion ? '0' : '1');

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
  }, [settings]);

  const value: HciSettingsContextValue = {
    ...settings,
    toggleTheme: () =>
      setSettings((prev) => ({
        ...prev,
        theme: prev.theme === 'dark' ? 'light' : 'dark',
      })),
    setTheme: (theme) => setSettings((prev) => ({ ...prev, theme })),
    setFontScale: (fontScale) =>
      setSettings((prev) => ({
        ...prev,
        fontScale: Math.min(1.2, Math.max(0.88, Number(fontScale.toFixed(2)))),
      })),
    setDensity: (density) => setSettings((prev) => ({ ...prev, density })),
    setReducedMotion: (reducedMotion) => setSettings((prev) => ({ ...prev, reducedMotion })),
    setHighContrast: (highContrast) => setSettings((prev) => ({ ...prev, highContrast })),
    resetDefaults: () => setSettings(DEFAULT_SETTINGS),
  };

  return <HciSettingsContext.Provider value={value}>{children}</HciSettingsContext.Provider>;
}

export function useHciSettings(): HciSettingsContextValue {
  const ctx = useContext(HciSettingsContext);
  if (!ctx) {
    throw new Error('useHciSettings must be used inside HciSettingsProvider');
  }
  return ctx;
}
