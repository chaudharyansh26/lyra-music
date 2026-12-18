import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CircleButton, Glass, PillButton } from '../components/Glass';
import { LyricsPanel } from '../components/Lyrics';
import { QueuePanel } from '../components/QueuePanel';
import { SeekBar } from '../components/SeekBar';
import { formatTime } from '../lib/format';
import { usePlayer } from '../state/PlayerContext';
import { colors, radii } from '../theme';

export default function PlayerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const {
    currentTrack,
    isPlaying,
    position,
    duration,
    seek,
    togglePlay,
    next,
    previous,
    shuffle,
    toggleShuffle,
    repeat,
    cycleRepeat,
    favorites,
    toggleFavorite,
    karaoke,
    toggleKaraoke,
    lyricsOpen,
    setLyricsOpen,
    queueOpen,
    setQueueOpen,
    error,
  } = usePlayer();

  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!isPlaying) {
      pulse.stopAnimation();
      pulse.setValue(1);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.035,
          duration: 2600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 2600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [isPlaying, pulse]);

  if (!currentTrack) {
    return (
      <View style={[styles.screen, styles.emptyRoot, { paddingTop: insets.top + 20 }]}>
        <LinearGradient colors={['#171029', '#05040B']} style={StyleSheet.absoluteFill} />
        <Text style={styles.emptyTitle}>Nothing playing</Text>
        <Text style={styles.emptyText}>Pick a song from Home, Search or Library.</Text>
        <CircleButton
          icon="chevron-down"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/' as Href))}
        />
      </View>
    );
  }

  const palette = currentTrack.palette;
  const artSize = Math.min(330, Math.max(200, width - 88));
  const isFavorite = favorites.includes(currentTrack.id);

  return (
    <View style={styles.screen}>
      <LinearGradient
        colors={[palette[2], '#080612', '#040309']}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['transparent', palette[0], 'transparent']}
        locations={[0.05, 0.5, 0.95]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={[styles.glow, { top: -150, transform: [{ rotate: '-24deg' }], opacity: 0.4 }]}
      />
      <LinearGradient
        colors={['transparent', palette[1], 'transparent']}
        locations={[0.05, 0.55, 0.95]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={[styles.glow, { top: 420, transform: [{ rotate: '20deg' }], opacity: 0.32 }]}
      />

      <View style={[styles.content, { paddingTop: insets.top + 8 }]}>
        <View style={styles.header}>
          <CircleButton icon="chevron-down" onPress={() => router.back()} />
          <View style={styles.headerText}>
            <Text style={styles.eyebrow}>NOW PLAYING</Text>
            <Text style={styles.album} numberOfLines={1}>
              {currentTrack.album} · {currentTrack.year}
            </Text>
          </View>
          <CircleButton icon="list" onPress={() => setQueueOpen(!queueOpen)} />
        </View>

        <View style={styles.artArea}>
          <Animated.View
            style={[
              styles.artShadow,
              {
                shadowColor: palette[0],
                transform: [{ scale: pulse }],
              },
            ]}>
            <View style={[styles.artRing, { borderColor: `${palette[0]}55` }]}>
              <Image
                source={currentTrack.cover}
                style={{ width: artSize, height: artSize, borderRadius: 32 }}
              />
            </View>
          </Animated.View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoText}>
            <Text style={styles.title} numberOfLines={1}>
              {currentTrack.title}
            </Text>
            <Text style={styles.artist} numberOfLines={1}>
              {currentTrack.artist}
            </Text>
          </View>
          <CircleButton
            icon={isFavorite ? 'heart' : 'heart-outline'}
            active={isFavorite}
            activeColor={palette[0]}
            onPress={() => toggleFavorite(currentTrack.id)}
          />
        </View>

        <View style={styles.seekArea}>
          <SeekBar position={position} duration={duration} onSeek={seek} />
          <View style={styles.times}>
            <Text style={styles.time}>{formatTime(position)}</Text>
            <Text style={styles.time}>-{formatTime(Math.max(0, duration - position))}</Text>
          </View>
        </View>

        <View style={styles.controls}>
          <CircleButton
            icon="shuffle"
            size={42}
            iconSize={18}
            active={shuffle}
            activeColor={palette[0]}
            onPress={toggleShuffle}
          />
          <CircleButton icon="play-skip-back" size={54} iconSize={26} onPress={previous} />
          <Pressable
            onPress={togglePlay}
            accessibilityRole="button"
            accessibilityLabel={isPlaying ? 'Pause' : 'Play'}
            style={({ pressed }) => [pressed && { opacity: 0.8 }, pulseScale(pressed)]}>
            <Glass
              radius={39}
              intensity={50}
              borderColor="rgba(255,255,255,0.28)"
              fillColor="rgba(255,255,255,0.14)"
              style={styles.playButton}>
              <Ionicons name={isPlaying ? 'pause' : 'play'} size={34} color="#FFFFFF" />
            </Glass>
          </Pressable>
          <CircleButton icon="play-skip-forward" size={54} iconSize={26} onPress={next} />
          <View>
            <CircleButton
              icon="repeat"
              size={42}
              iconSize={18}
              active={repeat !== 'off'}
              activeColor={palette[0]}
              onPress={cycleRepeat}
            />
            {repeat === 'one' ? (
              <Text style={[styles.repeatOne, { color: palette[0] }]}>1</Text>
            ) : null}
          </View>
        </View>

        <View style={styles.pills}>
          <PillButton
            label="Lyrics"
            icon="text"
            active={lyricsOpen}
            activeColor={palette[0]}
            onPress={() => setLyricsOpen(!lyricsOpen)}
          />
          <PillButton
            label="Karaoke"
            icon="mic"
            active={karaoke}
            activeColor={palette[0]}
            onPress={toggleKaraoke}
          />
          <PillButton
            label="Queue"
            icon="albums"
            active={queueOpen}
            activeColor={palette[0]}
            onPress={() => setQueueOpen(!queueOpen)}
          />
          <PillButton
            label="Jam"
            icon="people"
            activeColor={palette[0]}
            onPress={() => router.replace('/(tabs)/jam' as Href)}
          />
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Text style={styles.footnote}>
          Demo audio (SoundHelix) · lock screen shows the cover, not the animated artwork
        </Text>
      </View>

      <LyricsPanel />
      <QueuePanel />
    </View>
  );
}

function pulseScale(pressed: boolean) {
  return { transform: [{ scale: pressed ? 0.96 : 1 }] };
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    overflow: 'hidden',
  },
  emptyRoot: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  emptyTitle: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: '800',
  },
  emptyText: {
    color: colors.inkSoft,
    fontSize: 15,
    marginBottom: 12,
  },
  glow: {
    position: 'absolute',
    left: '-35%',
    width: '170%',
    height: 320,
    borderRadius: 160,
  },
  content: {
    flex: 1,
    paddingHorizontal: 22,
    paddingBottom: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerText: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  eyebrow: {
    color: colors.inkSoft,
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.6,
  },
  album: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '600',
  },
  artArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  artShadow: {
    shadowOpacity: 0.65,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 14 },
    borderRadius: 40,
  },
  artRing: {
    padding: 4,
    borderRadius: 36,
    borderWidth: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoText: {
    flex: 1,
    gap: 3,
  },
  title: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  artist: {
    color: colors.inkSoft,
    fontSize: 17,
    fontWeight: '500',
  },
  seekArea: {
    marginTop: 12,
  },
  times: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -2,
  },
  time: {
    color: colors.inkFaint,
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingHorizontal: 2,
  },
  playButton: {
    width: 78,
    height: 78,
    alignItems: 'center',
    justifyContent: 'center',
  },
  repeatOne: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    fontSize: 9,
    fontWeight: '900',
  },
  pills: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 18,
    flexWrap: 'wrap',
  },
  error: {
    color: '#FCA5A5',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
  },
  footnote: {
    color: colors.inkFaint,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 16,
  },
});
