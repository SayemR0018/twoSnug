import { palette } from '@/src/ui/theme/tokens';
import { contrastRatio, WCAG_AA_TEXT } from '@/src/ui/theme/contrast';

describe('theme contrast', () => {
  const schemes = ['light', 'dark'] as const;

  it.each(schemes)('%s text and primary pairings meet WCAG AA', (scheme) => {
    const colors = palette[scheme];
    expect(contrastRatio(colors.text, colors.background)).toBeGreaterThanOrEqual(WCAG_AA_TEXT);
    expect(contrastRatio(colors.text, colors.surface)).toBeGreaterThanOrEqual(WCAG_AA_TEXT);
    expect(contrastRatio(colors.onPrimary, colors.primary)).toBeGreaterThanOrEqual(WCAG_AA_TEXT);
    expect(contrastRatio(colors.onAccent, colors.accent)).toBeGreaterThanOrEqual(WCAG_AA_TEXT);
    expect(contrastRatio(colors.error, colors.errorSoft)).toBeGreaterThanOrEqual(WCAG_AA_TEXT);
  });

  it('keeps the spec accent and refuses white text on the light accent', () => {
    expect(palette.light.accent).toBe('#E07A5F');
    expect(contrastRatio('#FFFFFF', palette.light.accent)).toBeLessThan(WCAG_AA_TEXT);
    expect(contrastRatio(palette.light.onAccent, palette.light.accent)).toBeGreaterThanOrEqual(
      WCAG_AA_TEXT,
    );
  });
});
