import { Platform, useWindowDimensions } from 'react-native';
import { useHydrated } from '@/src/ui/useHydrated';

// Match the server's first render before adapting to the browser viewport.
export function useResponsiveWidth() {
  const { width } = useWindowDimensions();
  const mounted = useHydrated();
  return Platform.OS === 'web' && !mounted ? 0 : width;
}
