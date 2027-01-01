import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Action, Card, Copy, Icon } from '@/src/ui/components/Primitives';
import { useI18n } from '@/src/ui/i18n';
import { usePreviewText } from '@/src/ui/i18n/preview';
import { useTheme } from '@/src/ui/theme/ThemeProvider';

export default function NotFoundScreen() {
  const { t } = useI18n();
  const preview = usePreviewText();
  const { colors } = useTheme();
  const router = useRouter();
  return <View style={[s.screen, { backgroundColor: colors.background }]}>
    <Card style={s.card}>
      <View style={[s.mark, { backgroundColor: colors.soft }]}>
        <Icon name="home" color={colors.primary} size={26} />
      </View>
      <Copy kind="title" header>{t('notFound.title')}</Copy>
      <Copy muted>{t('notFound.body')}</Copy>
      <Action label={preview('home')} icon="arrow" onPress={() => router.replace('/')} />
    </Card>
  </View>;
}

const s = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  card: { width: '100%', maxWidth: 480, padding: 26, gap: 14 },
  mark: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
});
