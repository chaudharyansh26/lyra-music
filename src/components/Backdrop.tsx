import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { defaultPalette, type Palette } from '../theme';

type Props = {
  palette?: Palette;
};

/** Ambient mesh-like glow behind every screen. Colours follow the current track. */
export function Backdrop({ palette = defaultPalette }: Props) {
  return (
    <View style={[StyleSheet.absoluteFill, styles.root]} pointerEvents="none">
      <LinearGradient
        colors={['#0C0919', '#05040B', '#030308']}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['transparent', palette[0], 'transparent']}
        locations={[0.05, 0.5, 0.95]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={[styles.band, { top: -110, transform: [{ rotate: '-22deg' }], opacity: 0.3 }]}
      />
      <LinearGradient
        colors={['transparent', palette[1], 'transparent']}
        locations={[0.05, 0.55, 0.95]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={[styles.band, { top: 300, transform: [{ rotate: '18deg' }], opacity: 0.24 }]}
      />
      <LinearGradient
        colors={['transparent', palette[0], 'transparent']}
        locations={[0.1, 0.5, 0.9]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={[styles.band, { top: 640, transform: [{ rotate: '-14deg' }], opacity: 0.14 }]}
      />
      <LinearGradient
        colors={['transparent', 'rgba(5,4,11,0.92)']}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    overflow: 'hidden',
    backgroundColor: '#05040B',
  },
  band: {
    position: 'absolute',
    left: '-35%',
    width: '170%',
    height: 300,
    borderRadius: 150,
  },
});
