import { useRouter, type Href } from 'expo-router';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { usePreview } from '@/src/features/preview/PreviewProvider';
import { Avatar, Copy, Icon, row, type IconName } from '@/src/ui/components/Primitives';
import { useResponsiveWidth } from '@/src/ui/components/useResponsiveWidth';
import { ViewBoundary } from '@/src/ui/components/ViewBoundary';
import { usePreviewText } from '@/src/ui/i18n/preview';
import { useTheme } from '@/src/ui/theme/ThemeProvider';
import { layout, touch } from '@/src/ui/theme/tokens';

export type Section = 'home' | 'chat' | 'memories' | 'letters' | 'us';
const ScrollContext = createContext<() => void>(() => {});
export const useSpaceScroll = () => useContext(ScrollContext);
const TopScrollContext = createContext<() => void>(() => {});
export const useSpaceScrollToTop = () => useContext(TopScrollContext);
const destinations: { key: Section; href: Href; icon: IconName }[] = [
  { key: 'home', href: '/', icon: 'home' },
  { key: 'chat', href: '/chat', icon: 'chat' },
  { key: 'memories', href: '/memories', icon: 'memories' },
  { key: 'letters', href: '/letters', icon: 'letters' },
  { key: 'us', href: '/us', icon: 'us' },
];

function Brand() {
  const { colors } = useTheme();
  const t = usePreviewText();
  return <View style={[row, s.brand]}>
    <View accessibilityElementsHidden style={s.mark}>
      <View style={[s.markOne, { borderColor: colors.primary }]} />
      <View style={[s.markTwo, { borderColor: colors.primary }]} />
    </View>
    <Copy kind="heading" color={colors.primary}>{t('brand')}</Copy>
  </View>;
}

function NavigationItem({ destination, selected, mobile }: {
  destination: typeof destinations[number]; selected: boolean; mobile: boolean;
}) {
  const { colors } = useTheme();
  const t = usePreviewText();
  const router = useRouter();
  const [focused, setFocused] = useState(false);
  const { key, href, icon } = destination;
  const color = selected ? colors.primary : colors.muted;
  return <Pressable accessibilityRole="tab" accessibilityState={{ selected }}
    onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onPress={() => router.navigate(href)}
    style={({ pressed }) => [mobile ? s.mobileItem : s.navItem, {
      backgroundColor: selected && !mobile ? colors.soft : 'transparent',
      borderColor: focused ? colors.primary : 'transparent', opacity: pressed ? 0.7 : 1,
    }]}>
    <Icon name={icon} color={color} size={mobile ? 22 : 21} />
    <Copy kind="small" color={color} style={{ fontWeight: selected ? '600' : '400', fontSize: mobile ? 11 : 15 }}>{t(key)}</Copy>
  </Pressable>;
}

function Navigation({ active, mobile }: { active: Section; mobile: boolean }) {
  return <View style={mobile ? s.mobileNav : s.nav}>
    {destinations.map((destination) => <NavigationItem key={destination.key} destination={destination}
      selected={destination.key === active} mobile={mobile} />)}
  </View>;
}

function ProfileShortcut({ name }: { name: string }) {
  const { colors } = useTheme();
  const t = usePreviewText();
  const router = useRouter();
  const [focused, setFocused] = useState(false);
  return <Pressable accessibilityRole="button" accessibilityLabel={t('profile')} onPress={() => router.navigate('/us')}
    onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
    style={[s.profileShortcut, { borderColor: focused ? colors.primary : 'transparent' }]}>
    <Avatar name={name} size={36} />
  </Pressable>;
}

export function SpaceLayout({ active, children, footer }: { active: Section; children: ReactNode; footer?: ReactNode }) {
  const width = useResponsiveWidth();
  const desktop = width >= layout.desktop;
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const pendingEnd = useRef(false);
  const scrollToEnd = useCallback(() => {
    pendingEnd.current = true;
    requestAnimationFrame(() => scrollRef.current?.scrollToEnd({ animated: false }));
  }, []);
  const scrollToTop = useCallback(() => {
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ y: 0, animated: false }));
  }, []);
  useEffect(() => {
    pendingEnd.current = false;
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [active]);
  const { colors } = useTheme();
  const t = usePreviewText();
  const { displayName } = usePreview();
  return <SafeAreaView edges={['top', 'bottom']} style={[s.root, { backgroundColor: colors.background }]}>
    {desktop ? <View style={[s.sidebar, { backgroundColor: colors.surface, borderColor: colors.line }]}>
      <Brand />
      <View style={s.sideNav}>
        <Copy kind="label" muted style={s.navLabel}>{t('navigation')}</Copy>
        <Navigation active={active} mobile={false} />
      </View>
      <View style={s.sideFooter}>
        <View style={[s.previewBox, { backgroundColor: colors.soft }]}>
          <Copy kind="small" color={colors.primary}>{t('preview')}</Copy>
          <Copy kind="small" muted>{t('sampleNotice')}</Copy>
        </View>
        <Copy kind="small" muted>{t('tagline')}</Copy>
      </View>
    </View> : null}
    <KeyboardAvoidingView style={s.main} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[s.topbar, { borderColor: colors.line, backgroundColor: colors.surface }]}>
        {desktop ? <View style={[row, s.crumb]}>
          <Copy kind="small" muted>{t('workspace')}</Copy>
          <Copy kind="small" muted>/</Copy>
          <Copy kind="small" color={colors.primary}>{t(active)}</Copy>
        </View> : <Brand />}
        <View style={[row, s.topRight]}>
          {desktop ? <View style={[s.badge, { backgroundColor: colors.soft }]}>
            <Copy kind="small" color={colors.primary}>{t('preview')}</Copy>
          </View> : null}
          <ProfileShortcut name={displayName || t('self')} />
        </View>
      </View>
      <ScrollView key={active} ref={scrollRef} style={s.scroll} contentContainerStyle={[s.scrollContent, { paddingHorizontal: width >= 1100 ? 38 : desktop ? 22 : 18 }]}
        keyboardShouldPersistTaps="handled" keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        onContentSizeChange={() => {
          if (active === 'chat' && pendingEnd.current) {
            pendingEnd.current = false;
            scrollRef.current?.scrollToEnd({ animated: false });
          }
        }}>
        <ScrollContext.Provider value={scrollToEnd}>
          <TopScrollContext.Provider value={scrollToTop}>
            <View style={s.content}><ViewBoundary key={active}>{children}</ViewBoundary></View>
          </TopScrollContext.Provider>
        </ScrollContext.Provider>
      </ScrollView>
      {footer ? <View style={[s.footer, { backgroundColor: colors.surface, borderColor: colors.line,
        paddingHorizontal: width >= 1100 ? 38 : desktop ? 22 : 18 }]}>
        <ScrollContext.Provider value={scrollToEnd}>{footer}</ScrollContext.Provider>
      </View> : null}
      {!desktop ? <View style={{ backgroundColor: colors.surface, borderTopWidth: 1, borderColor: colors.line }}>
        <Navigation active={active} mobile />
      </View> : null}
    </KeyboardAvoidingView>
  </SafeAreaView>;
}

export function PageHeading({ title, subtitle, action }: { title: string; subtitle: string; action?: React.ReactNode }) {
  const width = useResponsiveWidth();
  const stacked = width < 600;
  return <View style={[s.pageHeading, stacked && s.stackedHeading]}>
    <View style={s.headingText}>
      <Copy kind="title" header>{title}</Copy>
      <Copy muted>{subtitle}</Copy>
    </View>
    {action}
  </View>;
}

const s = StyleSheet.create({
  root: { flex: 1, flexDirection: 'row' },
  sidebar: { width: layout.sidebar, borderRightWidth: 1, paddingHorizontal: 20, paddingTop: 27, paddingBottom: 22 },
  brand: { gap: 10 },
  mark: { width: 36, height: 32 },
  markOne: { position: 'absolute', width: 23, height: 23, borderRadius: 12, borderWidth: 2.5, top: 3, left: 1 },
  markTwo: { position: 'absolute', width: 23, height: 23, borderRadius: 12, borderWidth: 2.5, top: 7, left: 12 },
  sideNav: { marginTop: 55, gap: 12 },
  navLabel: { paddingHorizontal: 12 },
  nav: { gap: 5 },
  navItem: { flexDirection: 'row', alignItems: 'center', gap: 13, minHeight: 48, paddingHorizontal: 13, borderRadius: 13, borderWidth: 2 },
  sideFooter: { marginTop: 'auto', gap: 17 },
  previewBox: { padding: 15, borderRadius: 16, gap: 5 },
  main: { flex: 1, minWidth: 0 },
  topbar: { minHeight: 68, borderBottomWidth: 1, paddingHorizontal: 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  crumb: { gap: 10 },
  topRight: { gap: 12 },
  badge: { borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  scroll: { flex: 1 },
  footer: { borderTopWidth: 1, paddingVertical: 12, alignItems: 'center' },
  scrollContent: { paddingTop: 30, paddingBottom: 40, alignItems: 'center' },
  content: { width: '100%', maxWidth: layout.content, gap: 24 },
  mobileNav: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 5 },
  mobileItem: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3, minHeight: touch.minTarget, borderWidth: 2, borderRadius: 10 },
  profileShortcut: { minWidth: touch.minTarget, minHeight: touch.minTarget, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderRadius: 24 },
  pageHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 },
  stackedHeading: { flexDirection: 'column', alignItems: 'flex-start', gap: 10 },
  headingText: { gap: 5, flexShrink: 1 },
});

