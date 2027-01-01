import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { LetterDecoration } from '@/src/features/preview/PreviewProvider';
import { Copy, row } from '@/src/ui/components/Primitives';
import { usePreviewText } from '@/src/ui/i18n/preview';
import { useTheme } from '@/src/ui/theme/ThemeProvider';
import { colorsFor } from '@/src/ui/theme/tokens';

const designs: LetterDecoration[] = ['rose', 'dusk', 'sage', 'sand'];

export function StationeryMark({ design }: { design: LetterDecoration }) {
  const { scheme } = useTheme();
  const colors = colorsFor(scheme, design);
  return <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
    style={[s.mark, { backgroundColor: colors.soft }]}>
    <View style={[s.circle, s[design], { borderColor: colors.primary, left: 13 }]} />
    <View style={[s.circle, s[design], { borderColor: colors.primary, left: 24 }]} />
    <View style={[s.rule, { backgroundColor: colors.primary }]} />
  </View>;
}

export function LetterCover({ design }: { design: LetterDecoration }) {
  const { scheme } = useTheme();
  const colors = colorsFor(scheme, design);
  return <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
    style={[s.cover, { backgroundColor: colors.soft }]}>
    <View style={[s.coverRing, s.coverFirst, { borderColor: colors.primary }]} />
    <View style={[s.coverRing, s.coverSecond, { borderColor: colors.primary }]} />
    <View style={[s.coverRule, { backgroundColor: colors.primary }]} />
  </View>;
}

function StationeryOption({ design, label, selected, onPress }: {
  design: LetterDecoration; label: string; selected: boolean; onPress: () => void;
}) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);
  return <Pressable accessibilityRole="radio" accessibilityLabel={label} accessibilityState={{ checked: selected }}
    onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onPress={onPress}
    style={[row, s.choice, {
      borderColor: selected || focused ? colors.primary : colors.line,
      backgroundColor: selected ? colors.soft : colors.background,
    }]}>
    <StationeryMark design={design} />
    <Copy kind="small">{label}</Copy>
  </Pressable>;
}

export function StationeryPicker({ value, onChange }: {
  value: LetterDecoration; onChange: (design: LetterDecoration) => void;
}) {
  const t = usePreviewText();
  const labels = { rose: t('themeRose'), dusk: t('themeDusk'), sage: t('themeSage'), sand: t('themeSand') };
  return <View style={s.picker}>
    <Copy kind="heading">{t('stationery')}</Copy>
    <Copy kind="small" muted>{t('stationeryHint')}</Copy>
    <View accessibilityLabel={t('stationery')} style={s.choices}>
      {designs.map((design) => <StationeryOption key={design} design={design} label={labels[design]}
        selected={value === design} onPress={() => onChange(design)} />)}
    </View>
    <Copy kind="label" muted>{t('stationeryPreview')}</Copy>
    <LetterCover design={value} />
  </View>;
}

const s = StyleSheet.create({
  picker: { gap: 8 },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  choice: { borderWidth: 1, borderRadius: 14, padding: 5, paddingRight: 12, minHeight: 48, gap: 7 },
  mark: { width: 62, height: 42, borderRadius: 10, overflow: 'hidden', position: 'relative' },
  cover: { width: '100%', height: 116, overflow: 'hidden', position: 'relative' },
  coverRing: { position: 'absolute', width: 66, height: 66, borderRadius: 36, borderWidth: 1.5, top: 19 },
  coverFirst: { left: '39%' },
  coverSecond: { left: '49%' },
  coverRule: { position: 'absolute', width: 110, height: 1, top: 94, left: '36%' },
  circle: { position: 'absolute', width: 22, height: 22, borderWidth: 1.5, borderRadius: 12, top: 7 },
  rose: {},
  dusk: { borderRadius: 4, transform: [{ rotate: '45deg' }] },
  sage: { width: 18, borderTopLeftRadius: 12, borderBottomRightRadius: 12, transform: [{ rotate: '-25deg' }] },
  sand: { borderRadius: 5 },
  rule: { position: 'absolute', width: 30, height: 1, top: 32, left: 16 },
});
