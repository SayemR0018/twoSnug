import { Slot, usePathname } from 'expo-router';

import { SpaceLayout, type Section } from '@/src/ui/components/SpaceLayout';

const sections: Record<string, Section> = {
  '/': 'home',
  '/chat': 'chat',
  '/memories': 'memories',
  '/letters': 'letters',
  '/us': 'us',
};

export default function SpaceRoutes() {
  const pathname = usePathname();
  if (pathname === '/chat') return <Slot />;
  return <SpaceLayout active={sections[pathname] ?? 'home'}><Slot /></SpaceLayout>;
}
