import { Tabs } from 'expo-router';
import { SymbolView, type AndroidSymbol, type SFSymbol } from 'expo-symbols';
import type { ColorValue } from 'react-native';

import { useI18n } from '@/src/ui/i18n';
import { useTheme } from '@/src/ui/theme/ThemeProvider';
import { touch } from '@/src/ui/theme/tokens';

type TabIconProps = {
  color: ColorValue;
  ios: SFSymbol;
  android: AndroidSymbol;
};

function TabIcon({ color, ios, android }: TabIconProps) {
  return (
    <SymbolView
      name={{ ios, android, web: android }}
      tintColor={color}
      size={24}
    />
  );
}

export default function TabLayout() {
  const { colors } = useTheme();
  const { t } = useI18n();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.text,
        tabBarStyle: {
          backgroundColor: colors.surface,
          minHeight: touch.minTarget,
        },
        tabBarItemStyle: {
          minHeight: touch.minTarget,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabs.home'),
          tabBarAccessibilityLabel: t('tabs.home'),
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} ios="house.fill" android="home" />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: t('tabs.chat'),
          tabBarAccessibilityLabel: t('tabs.chat'),
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} ios="bubble.left.and.bubble.right.fill" android="chat" />
          ),
        }}
      />
      <Tabs.Screen
        name="memories"
        options={{
          title: t('tabs.memories'),
          tabBarAccessibilityLabel: t('tabs.memories'),
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} ios="photo.on.rectangle" android="photo" />
          ),
        }}
      />
      <Tabs.Screen
        name="us"
        options={{
          title: t('tabs.us'),
          tabBarAccessibilityLabel: t('tabs.us'),
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} ios="person.2.fill" android="group" />
          ),
        }}
      />
    </Tabs>
  );
}
