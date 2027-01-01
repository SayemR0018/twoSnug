import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { FirstLetterDraft } from '@/src/features/space/FirstLetterDraft';
import { Action, Card, Copy, Icon, row } from '@/src/ui/components/Primitives';
import { SpaceLayout } from '@/src/ui/components/SpaceLayout';
import { formatNumber, useI18n } from '@/src/ui/i18n';
import { usePreviewText } from '@/src/ui/i18n/preview';
import { useTheme } from '@/src/ui/theme/ThemeProvider';

export default function OnboardingScreen() {
  const t = usePreviewText();
  const { colors } = useTheme();
  const { locale } = useI18n();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const steps = [
    [t('welcome'), t('welcomeBody')],
    [t('signIn'), t('signInBody')],
    [t('invite'), t('inviteBody')],
    [t('confirm'), t('confirmBody')],
    [t('setupDone'), t('setupDoneBody')],
  ];
  return <SpaceLayout active="us">
    <Card style={s.card}>
      <Copy kind="small" muted>{t('setupProgress')} · {formatNumber(step + 1, locale)} / {formatNumber(steps.length, locale)}</Copy>
      <View accessibilityLabel={t('setupProgress')} accessibilityValue={{ min: 1, max: steps.length, now: step + 1 }}
        accessibilityRole="progressbar" style={[row, s.progress]}>
        {steps.map((_, index) => <View key={index} style={[s.segment, {
          backgroundColor: index <= step ? colors.primary : colors.line,
        }]} />)}
      </View>
      <View style={[s.icon, { backgroundColor: colors.soft }]}>
        <Icon name={step === 0 ? 'sparkle' : step === 1 ? 'us' : step === 2 ? 'letters' : 'check'} color={colors.primary} size={30} />
      </View>
      <Copy kind="title" header>{steps[step]?.[0]}</Copy>
      <Copy muted>{steps[step]?.[1]}</Copy>
      <Copy kind="small" muted>{t('previewOnly')}</Copy>
      {step === 2 ? <FirstLetterDraft /> : null}
      <View style={s.actions}>
        <Action secondary label={step === 0 || step === 4 ? t('setupExit') : t('back')}
          onPress={() => step === 0 || step === 4 ? router.replace('/us') : setStep(step - 1)} />
        <Action label={step === 4 ? t('finish') : step === 3 ? t('setupComplete') : t('next')} icon="arrow"
          onPress={() => step === 4 ? router.replace('/') : setStep(step + 1)} />
      </View>
    </Card>
  </SpaceLayout>;
}

const s = StyleSheet.create({
  card: { padding: 28, gap: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  progress: { gap: 6 },
  segment: { flex: 1, height: 4, borderRadius: 4 },
  icon: { width: 58, height: 58, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});

