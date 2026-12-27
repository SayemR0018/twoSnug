import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { useI18n } from '@/src/ui/i18n';
import { useTheme } from '@/src/ui/theme/ThemeProvider';
import { fonts } from '@/src/ui/theme/tokens';

export type ScreenState = 'ready' | 'loading' | 'empty' | 'error' | 'offline';

type ScreenProps = {
  title: string;
  state?: ScreenState;
  message?: string;
  detail?: string;
};

export function Screen({ title, state = 'empty', message, detail }: ScreenProps) {
  const { colors } = useTheme();
  const { locale, t } = useI18n();
  const headingFont = locale === 'bn' ? fonts.banglaHeading : fonts.heading;
  const uiFont = locale === 'bn' ? fonts.bangla : fonts.ui;

  const stateMessage =
    message ??
    (state === 'loading'
      ? t('states.loading')
      : state === 'error'
        ? t('states.error')
        : state === 'offline'
          ? t('states.offline')
          : state === 'empty'
            ? t('empty.title')
            : null);

  const stateDetail = detail ?? (state === 'empty' ? t('empty.body') : null);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text
        accessibilityRole="header"
        style={[styles.title, { color: colors.text, fontFamily: headingFont }]}>
        {title}
      </Text>
      {state === 'loading' ? (
        <ActivityIndicator
          accessibilityLabel={t('states.loading')}
          color={colors.primary}
          style={styles.loading}
        />
      ) : null}
      {stateMessage && state !== 'loading' ? (
        <Text style={[styles.message, { color: colors.text, fontFamily: uiFont }]}>
          {stateMessage}
        </Text>
      ) : null}
      {stateDetail ? (
        <Text style={[styles.detail, { color: colors.text, fontFamily: uiFont }]}>{stateDetail}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  title: {
    fontSize: 32,
    lineHeight: 40,
  },
  loading: {
    marginTop: 24,
    alignSelf: 'flex-start',
  },
  message: {
    marginTop: 16,
    fontSize: 18,
    lineHeight: 26,
  },
  detail: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 24,
  },
});
