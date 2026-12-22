// Stride design tokens (docs/DESIGN.md, tokens.css), converted from oklch to sRGB hex.
// Every text/background pair used by the UI meets WCAG AA (4.5:1) in both schemes.

export type ColorScheme = 'light' | 'dark';

export type ColorTokens = {
  background: string;
  foreground: string;
  card: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  muted: string;
  mutedForeground: string;
  border: string;
  destructive: string;
  ring: string;
};

export const colors: Record<ColorScheme, ColorTokens> = {
  light: {
    background: '#F6F6F4',
    foreground: '#111214',
    card: '#FFFFFF',
    primary: '#C83A08',
    primaryForeground: '#FFFFFF',
    secondary: '#ECECEA',
    muted: '#EFEFED',
    mutedForeground: '#5B6068',
    border: '#DEDEDB',
    destructive: '#C0182F',
    ring: '#C83A08',
  },
  dark: {
    background: '#0D0E10',
    foreground: '#F4F4F2',
    card: '#17191C',
    primary: '#FF5B1F',
    primaryForeground: '#0D0E10',
    secondary: '#22252A',
    muted: '#1C1F23',
    mutedForeground: '#9097A0',
    border: '#2A2E34',
    destructive: '#FF4D6A',
    ring: '#FF5B1F',
  },
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 48 } as const;

export const radius = { sm: 12, md: 14, lg: 16, xl: 20, pill: 999 } as const;

export const layout = { screenPadding: 20, touchTarget: 48, tabBarHeight: 64 } as const;

export const fontFamilies = {
  heading: 'BarlowCondensed_700Bold',
  body: 'Barlow_500Medium',
  bodyStrong: 'Barlow_600SemiBold',
} as const;

const type = (fontFamily: string, fontSize: number, lineHeight: number, letterSpacing = 0) => ({
  fontFamily,
  fontSize,
  lineHeight: Math.round(fontSize * lineHeight),
  letterSpacing: fontSize * letterSpacing,
});

export const typography = {
  displayLg: type(fontFamilies.heading, 72, 0.95, -0.01),
  headlineLg: type(fontFamilies.heading, 34, 1.05),
  headlineMd: type(fontFamilies.heading, 24, 1.15),
  headlineSm: type(fontFamilies.heading, 19, 1.25),
  bodyMd: type(fontFamilies.body, 16, 1.45),
  bodySm: type(fontFamilies.body, 13, 1.35, 0.02),
  label: type(fontFamilies.bodyStrong, 16, 1.25),
} as const;

export type TypographyVariant = keyof typeof typography;
