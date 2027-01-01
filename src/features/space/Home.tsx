import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { displayDate, localDate, usePreview } from '@/src/features/preview/PreviewProvider';
import { letterLabels, memoryLabels, messageLabel } from '@/src/features/preview/previewLabels';
import { Action, Avatar, Card, Copy, Icon, row } from '@/src/ui/components/Primitives';
import { PageHeading } from '@/src/ui/components/SpaceLayout';
import { HeroArt, Landscape } from '@/src/ui/components/Visuals';
import { useResponsiveWidth } from '@/src/ui/components/useResponsiveWidth';
import { usePreviewText } from '@/src/ui/i18n/preview';
import { useI18n } from '@/src/ui/i18n';
import { useTheme } from '@/src/ui/theme/ThemeProvider';
import { layout } from '@/src/ui/theme/tokens';

export function HomeContent() {
  const t = usePreviewText();
  const { colors } = useTheme();
  const router = useRouter();
  const { displayName, messages, memories, letters } = usePreview();
  const { locale } = useI18n();
  const width = useResponsiveWidth();
  const wide = width >= layout.desktop;
  const large = width >= 1100;
  const last = messages[messages.length - 1];
  const memory = memories[0];
  const letter = letters[0];
  const letterContent = letter ? letterLabels(letter, t) : undefined;
  const letterLocked = !!letter?.openOn && letter.openOn > localDate();

  return <>
    <PageHeading title={t('homeTitle')} subtitle={t('greeting')} />
    <View style={[s.hero, { backgroundColor: colors.hero }, !wide && s.heroNarrow]}>
      <View style={s.heroText}>
        {!wide ? <View style={s.mobileHeroTop}>
          <Copy kind="label" color={colors.heroText}>{t('heroKicker')}</Copy>
          <HeroArt mini />
        </View> : <Copy kind="label" color={colors.heroText}>{t('heroKicker')}</Copy>}
        <Copy kind="hero" header color={colors.heroText}>{t('heroTitle')}</Copy>
        <Copy color={colors.heroText} style={s.heroBody}>{t('heroBody')}</Copy>
        <Action inverse label={t('openChat')} icon="arrow" onPress={() => router.navigate('/chat')} />
      </View>
      {wide ? <HeroArt compact={!large} /> : null}
    </View>
    <View style={[s.columns, width >= 1000 && s.columnsWide]}>
      <View style={s.column}>
        <View style={s.section}>
          <Copy kind="heading" header>{t('recent')}</Copy>
          <Copy kind="small" muted>{t('recentHint')}</Copy>
        </View>
        {last ? <Card style={s.recentCard}>
          <View style={[row, s.person]}>
            <Avatar name={last?.author === 'self' ? displayName || t('self') : t('partner')} />
            <View style={s.personText}>
              <Copy>{last?.author === 'self' ? displayName || t('self') : t('partner')}</Copy>
              <Copy kind="small" muted>{last.date ? displayDate(last.date, locale) : t('sampleDate')}</Copy>
            </View>
          </View>
          <View style={[s.bubble, { backgroundColor: colors.soft }]}>
            <Copy numberOfLines={3}>{messageLabel(last, t)}</Copy>
          </View>
          <Action secondary label={t('viewChat')} icon="arrow" onPress={() => router.navigate('/chat')} />
        </Card> : <Card style={s.recentCard}>
          <Copy muted>{t('emptyBody')}</Copy>
          <Action secondary label={t('openChat')} onPress={() => router.navigate('/chat')} />
        </Card>}
      </View>
      <View style={s.column}>
        <View style={s.section}>
          <Copy kind="heading" header>{t('featured')}</Copy>
          <Copy kind="small" muted>{t('featuredHint')}</Copy>
        </View>
        <Card>
          {memory?.sample ? <Landscape compact /> : null}
          <View style={s.memoryBody}>
            {memory ? <Copy kind="label" muted>{displayDate(memory.date, locale)}</Copy> : null}
            <Copy kind="heading" numberOfLines={2}>{memory ? memoryLabels(memory, t).title : t('emptyTitle')}</Copy>
            <Action secondary label={t('viewMemories')} icon="arrow" onPress={() => router.navigate('/memories')} />
          </View>
        </Card>
      </View>
    </View>
    <Card style={[s.letterCard, { backgroundColor: colors.soft }]}>
      <View style={[s.letterIcon, { backgroundColor: colors.surface }]}>
        <Icon name="letters" color={colors.primary} size={26} />
      </View>
      <View style={s.letterText}>
        <Copy kind="heading" numberOfLines={2}>{letterContent?.title ?? t('letterSection')}</Copy>
        <Copy kind="small" muted numberOfLines={2}>{letterLocked && letter?.openOn
          ? t('opens') + ' ' + displayDate(letter.openOn, locale)
          : letterContent?.body ?? t('emptyBody')}</Copy>
      </View>
      <Action secondary label={t('viewLetters')} icon="arrow" onPress={() => router.navigate('/letters')} />
    </Card>
  </>;
}

const s = StyleSheet.create({
  hero: { minHeight: 226, borderRadius: 26, padding: 28, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', overflow: 'hidden', gap: 12 },
  heroNarrow: { padding: 22 },
  mobileHeroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', alignSelf: 'stretch', gap: 4 },
  heroText: { flex: 1, gap: 9, alignItems: 'flex-start' },
  heroBody: { maxWidth: 480, marginBottom: 7 },
  columns: { gap: 24 },
  columnsWide: { flexDirection: 'row', alignItems: 'flex-start' },
  column: { flex: 1, minWidth: 0, gap: 12 },
  section: { gap: 2 },
  recentCard: { padding: 20, gap: 18 },
  person: { gap: 12 },
  personText: { gap: 1 },
  bubble: { padding: 15, borderRadius: 17, borderBottomLeftRadius: 4 },
  memoryBody: { padding: 18, gap: 9 },
  letterCard: { padding: 18, flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 14 },
  letterIcon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  letterText: { flex: 1, minWidth: 150, gap: 2 },
});

