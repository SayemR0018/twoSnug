import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { usePreview } from '@/src/features/preview/PreviewProvider';
import { Action, Avatar, Card, Copy, Feedback, Icon, LabeledField, row } from '@/src/ui/components/Primitives';
import { PageHeading } from '@/src/ui/components/SpaceLayout';
import { useResponsiveWidth } from '@/src/ui/components/useResponsiveWidth';
import { formatNumber, useI18n } from '@/src/ui/i18n';
import { usePreviewText } from '@/src/ui/i18n/preview';
import { useTheme } from '@/src/ui/theme/ThemeProvider';
import { colorsFor, layout, type ThemeVariant } from '@/src/ui/theme/tokens';

const variants: ThemeVariant[] = ['rose', 'dusk', 'sage', 'sand'];

export function UsContent() {
  const t = usePreviewText();
  const { colors, scheme, setScheme, variant, setVariant } = useTheme();
  const { locale, setLocale } = useI18n();
  const router = useRouter();
  const width = useResponsiveWidth();
  const contentWidth = width - (width >= layout.desktop ? layout.sidebar : 0);
  const panelsWide = contentWidth >= 800;
  const panelStyle = panelsWide ? [s.card, s.half] : s.card;
  const { displayName, setDisplayName, messages, memories, letters } = usePreview();
  const [accountInfo, setAccountInfo] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [name, setName] = useState('');
  const [profileError, setProfileError] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const names = { rose: t('themeRose'), dusk: t('themeDusk'), sage: t('themeSage'), sand: t('themeSand') };
  return <>
    <PageHeading title={t('usTitle')} subtitle={t('usBody')} />
    <Card style={s.card}>
      <View style={[row, s.gap]}>
        <Avatar name={displayName || t('self')} size={52} />
        <View style={{ flex: 1 }}>
          <Copy kind="heading" header>{displayName || t('profile')}</Copy>
          <Copy kind="small" muted>{t('profileBody')} · {t('partner')}</Copy>
        </View>
      </View>
      {editingProfile ? <>
        <LabeledField label={t('displayName')} value={name} maxLength={40}
          onChangeText={(value) => { setName(value); setProfileError(false); }} />
        {profileError ? <Feedback tone="error">{t('nameRequired')}</Feedback> : null}
        <View style={s.options}>
          <Action label={t('saveChanges')} onPress={() => {
            if (!name.trim()) { setProfileError(true); return; }
            setDisplayName(name.trim()); setEditingProfile(false); setProfileSaved(true);
          }} />
          <Action secondary label={t('cancel')} onPress={() => { setEditingProfile(false); setProfileError(false); }} />
        </View>
      </> : <Action secondary label={t('editProfile')} icon="edit" onPress={() => {
        setName(displayName); setEditingProfile(true); setProfileSaved(false);
      }} />}
      {profileSaved ? <Feedback tone="success">{t('profileSaved')}</Feedback> : null}
    </Card>
    <Card style={s.card}>
      <Copy kind="heading" header>{t('spaceOverview')}</Copy>
      <Copy muted>{t('overviewBody')}</Copy>
      <View style={s.options}>
        {([
          ['messageCount', messages.length, '/chat'],
          ['memoryCount', memories.length, '/memories'],
          ['letterCount', letters.length, '/letters'],
        ] as const).map(([label, count, path]) => <Action key={label} secondary
          label={t(label) + ' · ' + formatNumber(count, locale)} icon="arrow" onPress={() => router.navigate(path)} />)}
      </View>
    </Card>
    <View style={[s.panels, panelsWide && s.panelsWide]}>
    <Card style={panelStyle}>
      <Copy kind="heading" header>{t('appearance')}</Copy>
      <Copy muted>{t('appearanceBody')}</Copy>
      <View style={s.options}>
        {(['light', 'dark'] as const).map((mode) => <Action key={mode} label={t(mode)}
          selected={scheme === mode} secondary={scheme !== mode} onPress={() => setScheme(mode)} />)}
      </View>
      <View style={s.options}>
        {variants.map((item) => {
          const swatch = colorsFor(scheme, item);
          return <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected: variant === item }}
            onPress={() => setVariant(item)} style={[s.swatch, {
              borderColor: variant === item ? colors.primary : colors.line, backgroundColor: colors.background,
            }]}>
            <View style={[s.colorDot, { backgroundColor: swatch.primary }]} />
            <Copy kind="small">{names[item]}</Copy>
            {variant === item ? <Icon name="check" color={colors.primary} size={18} /> : null}
          </Pressable>;
        })}
      </View>
    </Card>
    <Card style={panelStyle}>
      <Copy kind="heading" header>{t('language')}</Copy>
      <View style={s.options}>
        <Action label={t('english')} selected={locale === 'en'} secondary={locale !== 'en'} onPress={() => setLocale('en')} />
        <Action label={t('bangla')} selected={locale === 'bn'} secondary={locale !== 'bn'} onPress={() => setLocale('bn')} />
      </View>
    </Card>
    <Card style={panelStyle}>
      <Copy kind="heading" header>{t('onboarding')}</Copy>
      <Copy muted>{t('onboardingBody')}</Copy>
      <Action secondary label={t('exploreSetup')} icon="arrow" onPress={() => router.push('/onboarding')} />
    </Card>
    <Card style={panelStyle}>
      <Copy kind="heading" header>{t('accountSettings')}</Copy>
      <Action secondary label={accountInfo ? t('close') : t('accountDetails')} onPress={() => setAccountInfo(!accountInfo)} />
      {accountInfo ? <Copy muted>{t('accountPreview')}</Copy> : null}
    </Card>
    </View>
  </>;
}

const s = StyleSheet.create({
  card: { padding: 22, gap: 12 },
  panels: { gap: 16 },
  panelsWide: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start' },
  half: { width: '48%' },
  gap: { gap: 14 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  swatch: { minHeight: 48, borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 8 },
  colorDot: { width: 20, height: 20, borderRadius: 10 },
});

