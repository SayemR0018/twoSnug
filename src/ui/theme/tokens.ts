export const palette = {
  light: {
    background: '#FBF7F4',
    surface: '#FFFFFF',
    text: '#2A2230',
    primary: '#7A3E65',
    onPrimary: '#FFFFFF',
    accent: '#E07A5F',
    onAccent: '#2A2230',
    muted: '#655B68',
    line: '#E9DFE4',
    soft: '#F4E8EF',
    hero: '#58324F',
    heroText: '#FFF5EC',
    error: '#862F31',
    errorSoft: '#FBE8E5',
  },
  dark: {
    background: '#17131A',
    surface: '#221C26',
    text: '#F3EDF2',
    primary: '#D79AC0',
    onPrimary: '#17131A',
    accent: '#F09A82',
    onAccent: '#17131A',
    muted: '#C2B3C1',
    line: '#423547',
    soft: '#39293B',
    hero: '#493047',
    heroText: '#FFF5EC',
    error: '#FFB4A9',
    errorSoft: '#442827',
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = { [Key in keyof typeof palette.light]: string };

export const themeVariants = {
  rose: {},
  dusk: {
    light: { primary: '#594B86', hero: '#44365F', soft: '#EEEAF7' },
    dark: { primary: '#C5B5F0', hero: '#39304F', soft: '#30283F' },
  },
  sage: {
    light: { primary: '#386550', hero: '#304D40', soft: '#E5F0E8' },
    dark: { primary: '#A4D2B6', hero: '#293F34', soft: '#27392F' },
  },
  sand: {
    light: { primary: '#795032', hero: '#60402F', soft: '#F4E8DA' },
    dark: { primary: '#E6BC96', hero: '#493529', soft: '#3D3027' },
  },
} as const;

export type ThemeVariant = keyof typeof themeVariants;

export const fonts = {
  heading: 'Fraunces',
  ui: 'Inter',
  bangla: 'HindSiliguri',
  banglaHeading: 'HindSiliguriSemiBold',
} as const;

export const motion = {
  durationMs: 250,
} as const;

export const touch = {
  minTarget: 44,
} as const;

export const illustration = {
  plum: '#754763',
  rose: '#B77583',
  peach: '#E8A383',
  cream: '#F9D6A7',
  dusk: '#98617A',
  hill: '#AA706E',
  sand: '#E8B68E',
} as const;

export const layout = {
  sidebar: 216,
  desktop: 960,
  content: 1120,
} as const;

export function colorsFor(scheme: ColorScheme, variant: ThemeVariant = 'rose'): ThemeColors {
  const overrides = themeVariants[variant];
  return { ...palette[scheme], ...('light' in overrides ? overrides[scheme] : {}) };
}
