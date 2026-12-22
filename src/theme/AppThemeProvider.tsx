import { DarkTheme, DefaultTheme, ThemeProvider, type Theme } from 'expo-router';
import { createContext, useContext, useMemo, type PropsWithChildren } from 'react';

import { colors, fontFamilies, type ColorScheme, type ColorTokens } from './tokens';

// Dark is the default appearance until the Theme setting (System, Light, Dark) is implemented.
export const DEFAULT_COLOR_SCHEME: ColorScheme = 'dark';

type AppTheme = { scheme: ColorScheme; colors: ColorTokens };

const AppThemeContext = createContext<AppTheme>({
  scheme: DEFAULT_COLOR_SCHEME,
  colors: colors[DEFAULT_COLOR_SCHEME],
});

function toNavigationTheme(scheme: ColorScheme): Theme {
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const c = colors[scheme];
  return {
    ...base,
    dark: scheme === 'dark',
    colors: {
      primary: c.primary,
      background: c.background,
      card: c.card,
      text: c.foreground,
      border: c.border,
      notification: c.destructive,
    },
    fonts: {
      regular: { fontFamily: fontFamilies.body, fontWeight: 'normal' },
      medium: { fontFamily: fontFamilies.bodyStrong, fontWeight: 'normal' },
      bold: { fontFamily: fontFamilies.heading, fontWeight: 'normal' },
      heavy: { fontFamily: fontFamilies.heading, fontWeight: 'normal' },
    },
  };
}

export function AppThemeProvider({
  scheme = DEFAULT_COLOR_SCHEME,
  children,
}: PropsWithChildren<{ scheme?: ColorScheme }>) {
  const value = useMemo(() => ({ scheme, colors: colors[scheme] }), [scheme]);
  const navigationTheme = useMemo(() => toNavigationTheme(scheme), [scheme]);

  return (
    <AppThemeContext.Provider value={value}>
      <ThemeProvider value={navigationTheme}>{children}</ThemeProvider>
    </AppThemeContext.Provider>
  );
}

export function useAppTheme(): AppTheme {
  return useContext(AppThemeContext);
}
