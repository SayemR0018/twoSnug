import { DarkTheme, DefaultTheme, ThemeProvider as NavigationThemeProvider } from 'expo-router';
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { colorsFor, type ColorScheme, type ThemeColors, type ThemeVariant } from '@/src/ui/theme/tokens';
import { useHydrated } from '@/src/ui/useHydrated';

type ThemeContextValue = {
  scheme: ColorScheme;
  colors: ThemeColors;
  variant: ThemeVariant;
  setVariant: (variant: ThemeVariant) => void;
  setScheme: (scheme: ColorScheme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

type AppThemeProviderProps = {
  scheme?: ColorScheme;
  children: ReactNode;
};

export function AppThemeProvider({ scheme, children }: AppThemeProviderProps) {
  const system = useColorScheme();
  const [selectedScheme, setScheme] = useState<ColorScheme | undefined>(scheme);
  const [variant, setVariant] = useState<ThemeVariant>('rose');
  const mounted = useHydrated();
  const resolved: ColorScheme = selectedScheme ?? (mounted && system === 'dark' ? 'dark' : 'light');
  const colors = useMemo(() => colorsFor(resolved, variant), [resolved, variant]);

  const navigationTheme = useMemo(() => {
    const base = resolved === 'dark' ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.surface,
        notification: colors.accent,
      },
    };
  }, [colors, resolved]);

  const value = useMemo(
    () => ({ scheme: resolved, colors, variant, setVariant, setScheme }),
    [colors, resolved, variant],
  );

  return (
    <ThemeContext.Provider value={value}>
      <NavigationThemeProvider value={navigationTheme}>{children}</NavigationThemeProvider>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) {
    throw new Error('useTheme must be used within AppThemeProvider');
  }
  return value;
}
