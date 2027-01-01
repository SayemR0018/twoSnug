import { StyleSheet, View } from 'react-native';
import { illustration as c } from '@/src/ui/theme/tokens';

// Original, scalable artwork built from native views.
export function Landscape({ compact = false }: { compact?: boolean }) {
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[s.land, compact ? s.compact : s.large]}>
      <View style={s.halo} />
      <View style={s.sun} />
      <View style={s.farHill} />
      <View style={s.nearHill} />
      <View style={s.water} />
      <View style={s.shore} />
      <View style={s.glintOne} />
      <View style={s.glintTwo} />
    </View>
  );
}

export function HeroArt({ compact = false, mini = false }: { compact?: boolean; mini?: boolean }) {
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={mini ? s.heroMini : compact ? s.heroCompact : s.hero}>
      <View style={[s.artCanvas, compact && s.artScaled, mini && s.artMini]}>
      <View style={s.orbitOuter} />
      <View style={s.orbitInner} />
      <View style={s.archBack} />
      <View style={s.archFront} />
      <View style={s.archSun} />
      <View style={s.artLine} />
      <View style={s.starOne} />
      <View style={s.starTwo} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  land: { overflow: 'hidden', backgroundColor: c.peach, position: 'relative' },
  compact: { width: '100%', height: 158 },
  large: { width: '100%', height: 220 },
  halo: { position: 'absolute', width: '40%', aspectRatio: 1, borderRadius: 500, backgroundColor: c.sand, top: '2%', left: '30%' },
  sun: { position: 'absolute', width: '25%', aspectRatio: 1, borderRadius: 500, backgroundColor: c.cream, top: '15%', left: '38%' },
  farHill: { position: 'absolute', width: '110%', height: '75%', borderRadius: 200, backgroundColor: c.rose, top: '49%', left: '-36%', transform: [{ rotate: '13deg' }] },
  nearHill: { position: 'absolute', width: '100%', height: '65%', borderRadius: 200, backgroundColor: c.dusk, top: '48%', right: '-37%', transform: [{ rotate: '-12deg' }] },
  water: { position: 'absolute', width: '100%', height: '29%', backgroundColor: c.hill, bottom: 0 },
  shore: { position: 'absolute', width: '90%', height: '48%', borderRadius: 200, backgroundColor: c.plum, bottom: '-24%', left: '-26%', transform: [{ rotate: '10deg' }] },
  glintOne: { position: 'absolute', width: '23%', height: 2, borderRadius: 4, backgroundColor: c.sand, bottom: '16%', left: '48%' },
  glintTwo: { position: 'absolute', width: '13%', height: 2, borderRadius: 4, backgroundColor: c.sand, bottom: '9%', left: '54%' },
  hero: { width: 270, height: 200, overflow: 'hidden', position: 'relative' },
  heroCompact: { width: 176, height: 130, overflow: 'hidden', position: 'relative' },
  heroMini: { width: 122, height: 90, overflow: 'hidden', position: 'relative' },
  artCanvas: { width: 270, height: 200, position: 'relative' },
  artScaled: { position: 'absolute', left: -47, top: -35, transform: [{ scale: 0.65 }] },
  artMini: { position: 'absolute', left: -74, top: -55, transform: [{ scale: 0.45 }] },
  orbitOuter: { position: 'absolute', width: 216, height: 216, borderRadius: 108, borderWidth: 1, borderColor: c.dusk, top: 1, left: 24 },
  orbitInner: { position: 'absolute', width: 180, height: 180, borderRadius: 90, borderWidth: 1, borderColor: c.dusk, top: 19, left: 42 },
  archBack: { position: 'absolute', width: 93, height: 132, borderTopLeftRadius: 50, borderTopRightRadius: 50, backgroundColor: c.rose, top: 46, left: 106, transform: [{ rotate: '13deg' }] },
  archFront: { position: 'absolute', width: 91, height: 126, borderTopLeftRadius: 48, borderTopRightRadius: 48, backgroundColor: c.peach, top: 54, left: 65, transform: [{ rotate: '-12deg' }] },
  archSun: { position: 'absolute', width: 41, height: 41, borderRadius: 24, backgroundColor: c.cream, top: 71, left: 89 },
  artLine: { position: 'absolute', width: 173, height: 2, backgroundColor: c.sand, top: 165, left: 43 },
  starOne: { position: 'absolute', width: 7, height: 7, backgroundColor: c.cream, top: 32, right: 25, transform: [{ rotate: '45deg' }] },
  starTwo: { position: 'absolute', width: 5, height: 5, backgroundColor: c.sand, top: 65, left: 25, transform: [{ rotate: '45deg' }] },
});

