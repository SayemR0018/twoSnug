import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/src/ui/components/Screen';
import { useI18n } from '@/src/ui/i18n';
import { useTheme } from '@/src/ui/theme/ThemeProvider';
import { fonts, touch } from '@/src/ui/theme/tokens';

export default function NotFoundScreen() {
  const { locale, t } = useI18n();
  const { colors } = useTheme();
  const uiFont = locale === 'bn' ? fonts.bangla : fonts.ui;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ title: t('notFound.title'), headerShown: false }} />
      <Screen title={t('notFound.title')} state="ready" message={t('notFound.body')} />
      <Link
        href="/"
        accessibilityRole="link"
        style={[styles.link, { backgroundColor: colors.surface }]}>
        <Text style={[styles.linkText, { color: colors.primary, fontFamily: uiFont }]}>
          {t('notFound.action')}
        </Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  link: {
    minHeight: touch.minTarget,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  linkText: {
    fontSize: 16,
    lineHeight: 24,
  },
});
