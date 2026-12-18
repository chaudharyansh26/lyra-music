import React, { useEffect, useMemo, useRef } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { CircleButton } from './Glass';
import { usePlayer } from '../state/PlayerContext';
import { activeLineIndex, wordWindows } from '../lib/lyrics';
import { colors } from '../theme';

/**
 * Full-screen lyrics sheet with line syncing and an optional word-by-word
 * karaoke highlight. Word timing is estimated from line timing (demo data).
 */
export function LyricsPanel() {
  const {
    currentTrack,
    position,
    karaoke,
    lyricsOpen,
    setLyricsOpen,
    toggleKaraoke,
    haptics,
    toggleHaptics,
  } = usePlayer();

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const lineTops = useRef<Record<number, number>>({});

  const lines = currentTrack?.lyrics ?? [];
  const activeIndex = useMemo(() => activeLineIndex(lines, position), [lines, position]);
  const activeWords = useMemo(
    () => (activeIndex >= 0 ? wordWindows(lines[activeIndex]) : []),
    [activeIndex, lines],
  );

  useEffect(() => {
    if (!lyricsOpen) return;
    const top = lineTops.current[activeIndex];
    if (top !== undefined) {
      scrollRef.current?.scrollTo({ y: Math.max(0, top - 170), animated: true });
    }
  }, [activeIndex, lyricsOpen]);

  if (!lyricsOpen || !currentTrack) return null;

  const tint = currentTrack.palette[0];

  return (
    <View style={[StyleSheet.absoluteFill, styles.root]}>
      <BlurView intensity={70} tint="dark" style={StyleSheet.absoluteFill} />
      <LinearGradient
        colors={[`${currentTrack.palette[2]}CC`, 'rgba(5,4,11,0.88)', '#05040B']}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.header}>
        <CircleButton icon="chevron-down" onPress={() => setLyricsOpen(false)} />
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Lyrics</Text>
          <Text style={styles.headerSubtitle} numberOfLines={1}>
            {currentTrack.title} · {currentTrack.artist}
          </Text>
        </View>
        <CircleButton icon="close" onPress={() => setLyricsOpen(false)} />
      </View>

      <View style={styles.toggles}>
        <ToggleChip label="Karaoke" icon="mic" active={karaoke} onPress={toggleKaraoke} tint={tint} />
        <ToggleChip
          label="Beat haptics"
          icon="pulse"
          active={haptics}
          onPress={toggleHaptics}
          tint={tint}
        />
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {lines.map((line, i) => {
          const isActive = i === activeIndex;
          if (isActive && karaoke) {
            return (
              <View
                key={i}
                onLayout={(e) => {
                  lineTops.current[i] = e.nativeEvent.layout.y;
                }}>
                <Text style={[styles.line, styles.activeLine]}>
                  {activeWords.map((w, wi) => {
                    const done = position >= w.end;
                    const current = position >= w.start && position < w.end;
                    return (
                      <Text
                        key={wi}
                        style={{
                          color: done ? '#FFFFFF' : current ? tint : 'rgba(255,255,255,0.34)',
                        }}>
                        {w.word}
                        {wi < activeWords.length - 1 ? ' ' : ''}
                      </Text>
                    );
                  })}
                </Text>
              </View>
            );
          }
          return (
            <View
              key={i}
              onLayout={(e) => {
                lineTops.current[i] = e.nativeEvent.layout.y;
              }}>
              <Text
                style={[
                  styles.line,
                  isActive && styles.activeLine,
                  { color: isActive ? '#FFFFFF' : i < activeIndex ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.32)' },
                ]}>
                {line.text}
              </Text>
            </View>
          );
        })}
        <Text style={styles.footnote}>
          {activeIndex < 0 ? 'Intro · lyrics start in a few seconds' : 'Demo lyrics (excerpt) · word timing is estimated from line timing'}
        </Text>
      </ScrollView>
    </View>
  );
}

function ToggleChip({
  label,
  icon,
  active,
  onPress,
  tint,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  active: boolean;
  onPress: () => void;
  tint: string;
}) {
  return (
    <Text
      accessibilityRole="button"
      onPress={onPress}
      style={[
        styles.chip,
        active && { borderColor: tint, backgroundColor: 'rgba(255,255,255,0.1)', color: '#FFFFFF' },
      ]}>
      <Ionicons name={icon} size={13} color={active ? tint : colors.inkSoft} /> {label}
    </Text>
  );
}

const styles = StyleSheet.create({
  root: {
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  headerText: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: colors.inkSoft,
    fontSize: 12,
    marginTop: 2,
  },
  toggles: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    paddingTop: 14,
  },
  chip: {
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
    fontSize: 13,
    fontWeight: '600',
    color: colors.inkSoft,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 26,
    paddingTop: 90,
    paddingBottom: 220,
  },
  line: {
    fontSize: 24,
    lineHeight: 33,
    fontWeight: '700',
    letterSpacing: -0.3,
    marginBottom: 18,
  },
  activeLine: {
    fontSize: 28,
    lineHeight: 37,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.4,
  },
  footnote: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 12,
    marginTop: 26,
    lineHeight: 18,
  },
});
