import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { CircleButton } from './Glass';
import { usePlayer } from '../state/PlayerContext';
import type { Track } from '../data/catalog';
import { colors } from '../theme';

/** Glass sheet that lists the playback queue. */
export function QueuePanel() {
  const { currentTrack, queue, queueIndex, playAt, setQueueOpen, queueOpen, isPlaying } = usePlayer();
  if (!queueOpen || !currentTrack) return null;

  const tint = currentTrack.palette[0];

  return (
    <View style={[StyleSheet.absoluteFill, styles.root]}>
      <BlurView intensity={70} tint="dark" style={StyleSheet.absoluteFill} />
      <LinearGradient
        colors={[`${currentTrack.palette[2]}CC`, 'rgba(5,4,11,0.9)', '#05040B']}
        locations={[0, 0.4, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.header}>
        <CircleButton icon="chevron-down" onPress={() => setQueueOpen(false)} />
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Up Next</Text>
          <Text style={styles.headerSubtitle}>
            Demo catalog · {queue.length} {queue.length === 1 ? 'track' : 'tracks'}
          </Text>
        </View>
        <CircleButton icon="close" onPress={() => setQueueOpen(false)} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.section}>Now playing</Text>
        <QueueRow
          track={currentTrack}
          active
          playing={isPlaying}
          tint={tint}
          onPress={() => setQueueOpen(false)}
        />

        {queue.length > 1 ? (
          <>
            <Text style={styles.section}>Next up</Text>
            {queue.map((track, index) => {
              if (index <= queueIndex) return null;
              return (
                <QueueRow
                  key={`${track.id}-${index}`}
                  track={track}
                  tint={tint}
                  onPress={() => {
                    playAt(index);
                    setQueueOpen(false);
                  }}
                />
              );
            })}
          </>
        ) : (
          <Text style={styles.empty}>Play a playlist or an album to build a queue.</Text>
        )}
      </ScrollView>
    </View>
  );
}

function QueueRow({
  track,
  active = false,
  playing = false,
  tint,
  onPress,
}: {
  track: Track;
  active?: boolean;
  playing?: boolean;
  tint: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.65 }]}>
      <Image source={track.cover} style={styles.cover} />
      <View style={styles.text}>
        <Text style={[styles.title, active && { color: tint }]} numberOfLines={1}>
          {track.title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {track.artist} · {track.album}
        </Text>
      </View>
      {active ? <Ionicons name={playing ? 'pulse' : 'pause'} size={19} color={tint} /> : null}
    </Pressable>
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
  content: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 80,
  },
  section: {
    color: colors.inkSoft,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginTop: 18,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 9,
  },
  cover: {
    width: 50,
    height: 50,
    borderRadius: 13,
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
  },
  subtitle: {
    color: colors.inkSoft,
    fontSize: 13,
  },
  empty: {
    color: colors.inkFaint,
    fontSize: 13,
    marginTop: 22,
    lineHeight: 19,
  },
});
