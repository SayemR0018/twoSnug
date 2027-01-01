import { Fraunces_600SemiBold } from '@expo-google-fonts/fraunces/600SemiBold';
import { HindSiliguri_400Regular } from '@expo-google-fonts/hind-siliguri/400Regular';
import { HindSiliguri_600SemiBold } from '@expo-google-fonts/hind-siliguri/600SemiBold';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { I18nProvider } from '@/src/ui/i18n';
import { AppThemeProvider } from '@/src/ui/theme/ThemeProvider';
import { fonts } from '@/src/ui/theme/tokens';
import { PreviewProvider } from '@/src/features/preview/PreviewProvider';

export { ErrorBoundary } from 'expo-router';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    [fonts.heading]: Fraunces_600SemiBold,
    [fonts.ui]: Inter_400Regular,
    [fonts.bangla]: HindSiliguri_400Regular,
    [fonts.banglaHeading]: HindSiliguri_600SemiBold,
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (error && Platform.OS !== 'web') {
    throw error;
  }

  if (!loaded && Platform.OS !== 'web') {
    return null;
  }

  return (
    <SafeAreaProvider>
    <AppThemeProvider>
      <I18nProvider>
        <PreviewProvider>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="onboarding" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" options={{ headerShown: false }} />
        </Stack>
        </PreviewProvider>
      </I18nProvider>
    </AppThemeProvider>
    </SafeAreaProvider>
  );
}
