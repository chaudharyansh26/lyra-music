import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';
import type { Track } from '../data/catalog';

type Props = {
  track: Track;
  onPress: () => void;
  active?: boolean;
  playing?: boolean;
  showCover?: boolean;
  accent?: string;
};

export function TrackRow({ track, onPress, active = false, playing = false, showCover = true, accent = colors.accent }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Play ${track.title} by ${track.artist}`}
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.65 }]}>
      {showCover ? <Image source={track.cover} style={styles.cover} /> : null}
      <View style={styles.text}>
        <Text style={[styles.title, active && { color: accent }]} numberOfLines={1}>
          {track.title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {track.artist} · {track.album}
        </Text>
      </View>
      {active ? (
        <Ionicons name={playing ? 'pulse' : 'pause'} size={18} color={accent} />
      ) : (
        <Text style={styles.duration}>{track.durationLabel}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  cover: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  text: {
    flex: 1,
    gap: 3,
  },
  title: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  subtitle: {
    color: colors.inkSoft,
    fontSize: 13,
  },
  duration: {
    color: colors.inkFaint,
    fontSize: 13,
    fontVariant: ['tabular-nums'],
  },
});
