export const palette = {
  light: {
    background: '#FBF7F4',
    surface: '#FFFFFF',
    text: '#2A2230',
    primary: '#7A3E65',
    onPrimary: '#FFFFFF',
    accent: '#E07A5F',
    onAccent: '#2A2230',
  },
  dark: {
    background: '#17131A',
    surface: '#221C26',
    text: '#F3EDF2',
    primary: '#D79AC0',
    onPrimary: '#17131A',
    accent: '#F09A82',
    onAccent: '#17131A',
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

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

export function colorsFor(scheme: ColorScheme): ThemeColors {
  return palette[scheme];
}
