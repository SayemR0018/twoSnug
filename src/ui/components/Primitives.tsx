import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps, type TextStyle, type ViewStyle } from 'react-native';

import { useI18n } from '@/src/ui/i18n';
import { useTheme } from '@/src/ui/theme/ThemeProvider';
import { fonts, touch } from '@/src/ui/theme/tokens';

export type IconName = 'home' | 'chat' | 'memories' | 'letters' | 'us' | 'arrow' | 'plus' | 'sparkle' | 'edit' | 'check' | 'back';
export function Icon({ name, color, size = 22 }: { name: IconName; color: string; size?: number }) {
  const k = size / 22;
  const shape = (x: number, y: number, w: number, h: number, extra: ViewStyle) =>
    <View style={[{ position: 'absolute', left: x * k, top: y * k, width: w * k, height: h * k }, extra]} />;
  const outline = (radius = 0): ViewStyle => ({ borderWidth: 1.7 * k, borderColor: color, borderRadius: radius * k });
  const stroke = (angle: '0deg' | '45deg' | '-45deg' | '90deg' = '0deg'): ViewStyle => ({
    backgroundColor: color, borderRadius: 2 * k, transform: [{ rotate: angle }],
  });
  let drawing: React.ReactNode;
  switch (name) {
    case 'home':
      drawing = <>{shape(2, 6, 12, 2, stroke('-45deg'))}{shape(9, 6, 12, 2, stroke('45deg'))}
        {shape(5, 10, 12, 10, { ...outline(2), borderTopWidth: 0 })}{shape(10, 15, 2, 5, stroke())}</>;
      break;
    case 'chat':
      drawing = <>{shape(2, 3, 18, 14, outline(5))}{shape(5, 15, 2, 5, stroke('45deg'))}
        {shape(6, 8, 9, 2, stroke())}{shape(6, 12, 6, 2, stroke())}</>;
      break;
    case 'memories':
      drawing = <>{shape(2, 3, 18, 16, outline(3))}{shape(6, 6, 4, 4, { ...stroke(), borderRadius: 4 * k })}
        {shape(5, 13, 9, 2, stroke('-45deg'))}{shape(12, 12, 7, 2, stroke('45deg'))}</>;
      break;
    case 'letters':
      drawing = <>{shape(2, 4, 18, 14, outline(3))}{shape(4, 9, 9, 2, stroke('45deg'))}
        {shape(10, 9, 9, 2, stroke('-45deg'))}</>;
      break;
    case 'us':
      drawing = <>{shape(4, 3, 7, 7, outline(4))}{shape(13, 5, 5, 5, outline(3))}
        {shape(2, 12, 12, 8, { ...outline(5), borderBottomLeftRadius: 2 * k, borderBottomRightRadius: 2 * k })}
        {shape(15, 13, 5, 6, { ...outline(3), borderLeftWidth: 0 })}</>;
      break;
    case 'arrow':
      drawing = <>{shape(3, 10, 15, 2, stroke())}{shape(13, 7, 7, 2, stroke('45deg'))}
        {shape(13, 13, 7, 2, stroke('-45deg'))}</>;
      break;
    case 'plus':
      drawing = <>{shape(4, 10, 14, 2, stroke())}{shape(10, 4, 2, 14, stroke())}</>;
      break;
    case 'check':
      drawing = <>{shape(3, 13, 8, 2, stroke('45deg'))}{shape(8, 10, 12, 2, stroke('-45deg'))}</>;
      break;
    case 'back':
      drawing = <>{shape(6, 7, 10, 2, stroke('-45deg'))}{shape(6, 13, 10, 2, stroke('45deg'))}</>;
      break;
    case 'edit':
      drawing = <>{shape(5, 9, 14, 4, { ...outline(1), transform: [{ rotate: '-45deg' }] })}
        {shape(3, 18, 15, 2, stroke())}</>;
      break;
    case 'sparkle':
      drawing = <>{shape(7, 7, 8, 8, { ...outline(1), transform: [{ rotate: '45deg' }] })}
        {shape(16, 2, 3, 3, { ...stroke(), transform: [{ rotate: '45deg' }] })}</>;
      break;
  }
  return <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
    style={{ width: size, height: size }}>{drawing}</View>;
}

type TextKind = 'hero' | 'title' | 'heading' | 'body' | 'small' | 'label';
export function Copy({ children, kind = 'body', muted = false, color, style, header = false, numberOfLines }: {
  children: React.ReactNode; kind?: TextKind; muted?: boolean; color?: string; style?: TextStyle | TextStyle[]; header?: boolean; numberOfLines?: number;
}) {
  const { colors } = useTheme();
  const { locale } = useI18n();
  const heading = kind === 'hero' || kind === 'title' || kind === 'heading';
  const fontFamily = locale === 'bn' ? (heading ? fonts.banglaHeading : fonts.bangla) : (heading ? fonts.heading : fonts.ui);
  return (
    <Text accessibilityRole={header ? 'header' : undefined} numberOfLines={numberOfLines}
      style={[s[kind], locale === 'bn' && kind === 'label' && s.banglaLabel,
        { fontFamily, color: color ?? (muted ? colors.muted : colors.text) }, style]}>
      {children}
    </Text>
  );
}

export function Action({ label, onPress, icon, secondary = false, style, inverse = false, selected }: {
  label: string; onPress: () => void; icon?: IconName; secondary?: boolean; style?: ViewStyle; inverse?: boolean; selected?: boolean;
}) {
  const { colors } = useTheme();
  const foreground = inverse ? colors.hero : secondary ? colors.primary : colors.onPrimary;
  const background = inverse ? colors.heroText : secondary ? colors.soft : colors.primary;
  const [focused, setFocused] = useState(false);
  return (
    <Pressable accessibilityRole="button" accessibilityState={selected === undefined ? undefined : { selected }}
      onPress={onPress} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
      style={({ pressed }) => [s.action, { backgroundColor: background, borderColor: focused ? foreground : 'transparent', opacity: pressed ? 0.75 : 1 }, style]}>
      <Copy kind="small" color={foreground} style={s.strong}>{label}</Copy>
      {icon ? <Icon name={icon} color={foreground} size={19} /> : null}
    </Pressable>
  );
}

export function Field(props: TextInputProps) {
  const { colors } = useTheme();
  const { locale } = useI18n();
  const [focused, setFocused] = useState(false);
  return <TextInput placeholderTextColor={colors.muted} {...props}
    onFocus={(event) => { setFocused(true); props.onFocus?.(event); }}
    onBlur={(event) => { setFocused(false); props.onBlur?.(event); }}
    style={[s.field, { fontFamily: locale === 'bn' ? fonts.bangla : fonts.ui, color: colors.text,
      backgroundColor: colors.background, borderColor: focused ? colors.primary : colors.line }, props.style]} />;
}

export function TextAction({ label, onPress, selected, disabled = false }: {
  label: string; onPress: () => void; selected?: boolean; disabled?: boolean;
}) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);
  return <Pressable accessibilityRole="button" accessibilityState={{ selected, disabled }} disabled={disabled}
    onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onPress={onPress}
    style={({ pressed }) => [s.textAction, { borderColor: focused ? colors.primary : 'transparent',
      backgroundColor: pressed || selected ? colors.soft : 'transparent' }]}>
    <Copy kind="small" color={disabled ? colors.muted : colors.primary}>{label}</Copy>
  </Pressable>;
}

export function LabeledField({ label, ...props }: TextInputProps & { label: string }) {
  return <View style={{ gap: 6 }}>
    <Copy kind="small">{label}</Copy>
    <Field accessibilityLabel={label} {...props} />
  </View>;
}

export function Feedback({ children, tone = 'info' }: { children: string; tone?: 'info' | 'error' | 'success' }) {
  const { colors } = useTheme();
  const color = tone === 'error' ? colors.error : colors.primary;
  return <View accessibilityLiveRegion="polite" style={[s.feedback, {
    backgroundColor: tone === 'error' ? colors.errorSoft : colors.soft,
  }]}>
    {tone === 'success' ? <Icon name="check" color={color} size={18} /> : null}
    <Copy kind="small" color={color} style={s.feedbackText}>{children}</Copy>
  </View>;
}

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle | ViewStyle[] }) {
  const { colors } = useTheme();
  return <View style={[s.card, { backgroundColor: colors.surface, borderColor: colors.line }, style]}>{children}</View>;
}

export function Avatar({ name, size = 42 }: { name: string; size?: number }) {
  const { colors } = useTheme();
  return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors.soft,
    alignItems: 'center', justifyContent: 'center' }}>
    <Copy kind="heading" color={colors.primary}>{name.charAt(0).toUpperCase()}</Copy>
  </View>;
}

export const row = { flexDirection: 'row', alignItems: 'center' } as const;
export const gap = { gap: 12 } as const;

const s = StyleSheet.create({
  hero: { fontSize: 38, lineHeight: 47 },
  title: { fontSize: 32, lineHeight: 40 },
  heading: { fontSize: 23, lineHeight: 30 },
  body: { fontSize: 16, lineHeight: 24 },
  small: { fontSize: 14, lineHeight: 21 },
  label: { fontSize: 11, lineHeight: 17, letterSpacing: 1.7 },
  banglaLabel: { letterSpacing: 0 },
  strong: { fontWeight: '600' },
  textAction: { minHeight: touch.minTarget, justifyContent: 'center', paddingHorizontal: 8, borderRadius: 12, borderWidth: 1 },
  action: { minHeight: touch.minTarget, paddingHorizontal: 18, borderRadius: 24, borderWidth: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, alignSelf: 'flex-start' },
  field: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, minHeight: 48, fontSize: 16 },
  card: { borderWidth: 1, borderRadius: 22, overflow: 'hidden' },
  feedback: { borderRadius: 12, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 8 },
  feedbackText: { flexShrink: 1 },
});

