import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import { Glass } from './Glass';
import { SeekBar } from './SeekBar';
import { usePlayer } from '../state/PlayerContext';
import { colors, radii } from '../theme';

/** Compact glass now-playing bar that floats above the tab bar. */
export function MiniPlayer() {
  const router = useRouter();
  const { currentTrack, isPlaying, position, duration, togglePlay, next, seek } = usePlayer();
  if (!currentTrack) return null;

  return (
    <Pressable
      onPress={() => router.push('/player' as Href)}
      accessibilityLabel="Open now playing"
      style={({ pressed }) => [styles.wrap, pressed && { opacity: 0.85 }]}>
      <Glass radius={radii.lg} intensity={46} style={styles.bar}>
        <View style={styles.progress}>
          <SeekBar
            position={position}
            duration={duration}
            onSeek={seek}
            trackColor="rgba(255,255,255,0.16)"
            fillColor={currentTrack.palette[0]}
            showThumb={false}
          />
        </View>
        <Image source={currentTrack.cover} style={styles.cover} />
        <View style={styles.text}>
          <Text style={styles.title} numberOfLines={1}>
            {currentTrack.title}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {currentTrack.artist}
          </Text>
        </View>
        <Pressable
          onPress={togglePlay}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel={isPlaying ? 'Pause' : 'Play'}
          style={styles.control}>
          <Ionicons name={isPlaying ? 'pause' : 'play'} size={24} color={colors.ink} />
        </Pressable>
        <Pressable
          onPress={next}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Next track"
          style={styles.control}>
          <Ionicons name="play-skip-forward" size={20} color={colors.ink} />
        </Pressable>
      </Glass>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: 10,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 9,
    gap: 12,
  },
  progress: {
    position: 'absolute',
    top: -12,
    left: 18,
    right: 18,
    height: 28,
  },
  cover: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  text: {
    flex: 1,
    gap: 2,
  },
  title: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  artist: {
    color: colors.inkSoft,
    fontSize: 13,
  },
  control: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
