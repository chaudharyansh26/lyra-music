import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Backdrop } from '../../components/Backdrop';
import { Glass } from '../../components/Glass';
import { TrackRow } from '../../components/TrackRow';
import { PLAYLISTS, TRACKS, getTrack, playlistTracks } from '../../data/catalog';
import { usePlayer } from '../../state/PlayerContext';
import { colors } from '../../theme';

export default function LibraryScreen() {
  const insets = useSafeAreaInsets();
  const { currentTrack, isPlaying, playTrack, playAt, favorites } = usePlayer();
  const likedTracks = TRACKS.filter((t) => favorites.includes(t.id));

  return (
    <View style={styles.screen}>
      <Backdrop palette={currentTrack?.palette} />
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 14 }]}
        showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Library</Text>
      <Text style={styles.subtitle}>Your playlists and liked songs.</Text>

      <Pressable
        onPress={() => likedTracks.length > 0 && playTrack(likedTracks[0], likedTracks)}
        accessibilityRole="button"
        accessibilityLabel="Play liked songs"
        style={({ pressed }) => [styles.likedWrap, pressed && { opacity: 0.8 }]}>
        <Glass radius={24} intensity={30} style={styles.likedCard}>
          <LinearGradient
            colors={['#FF6B9A', '#8B5CF6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.likedArt}>
            <Ionicons name="heart" size={26} color="#FFFFFF" />
          </LinearGradient>
          <View style={styles.likedText}>
            <Text style={styles.likedTitle}>Liked Songs</Text>
            <Text style={styles.likedSub}>
              {likedTracks.length} {likedTracks.length === 1 ? 'song' : 'songs'}
            </Text>
          </View>
          <Ionicons name="play-circle" size={30} color={colors.ink} />
        </Glass>
      </Pressable>

      <Text style={styles.section}>Playlists</Text>
      <Glass radius={26} intensity={24} style={styles.listCard}>
        {PLAYLISTS.map((playlist, index) => (
          <Pressable
            key={playlist.id}
            onPress={() => playAt(0, playlistTracks(playlist))}
            accessibilityRole="button"
            accessibilityLabel={`Play playlist ${playlist.title}`}
            style={({ pressed }) => [
              styles.playlistRow,
              index < PLAYLISTS.length - 1 && styles.divider,
              pressed && { opacity: 0.7 },
            ]}>
            <Image source={playlist.cover} style={styles.playlistArt} />
            <View style={styles.playlistText}>
              <Text style={styles.playlistTitle}>{playlist.title}</Text>
              <Text style={styles.playlistSub}>
                {playlist.subtitle} · {playlist.trackIds.length} songs
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.inkFaint} />
          </Pressable>
        ))}
      </Glass>

      {likedTracks.length > 0 ? (
        <>
          <Text style={styles.section}>Liked songs</Text>
          <Glass radius={26} intensity={24} style={styles.listCard}>
            {likedTracks.map((track) => (
              <TrackRow
                key={track.id}
                track={track}
                active={currentTrack?.id === track.id}
                playing={isPlaying}
                accent={currentTrack?.palette[0] ?? colors.accent}
                onPress={() => playTrack(track, likedTracks)}
              />
            ))}
          </Glass>
        </>
      ) : null}

      <Text style={styles.section}>All songs</Text>
      <Glass radius={26} intensity={24} style={styles.listCard}>
        {TRACKS.map((track) => (
          <TrackRow
            key={track.id}
            track={track}
            active={currentTrack?.id === track.id}
            playing={isPlaying}
            accent={currentTrack?.palette[0] ?? colors.accent}
            onPress={() => playTrack(track, TRACKS)}
          />
        ))}
      </Glass>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  title: {
    color: colors.ink,
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  subtitle: {
    color: colors.inkSoft,
    fontSize: 15,
    marginTop: 6,
    marginBottom: 18,
  },
  likedWrap: {
    marginBottom: 4,
  },
  likedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 12,
  },
  likedArt: {
    width: 62,
    height: 62,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  likedText: {
    flex: 1,
    gap: 3,
  },
  likedTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
  },
  likedSub: {
    color: colors.inkSoft,
    fontSize: 13,
  },
  section: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.3,
    marginTop: 26,
    marginBottom: 12,
  },
  listCard: {
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  playlistRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 11,
  },
  divider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.12)',
  },
  playlistArt: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  playlistText: {
    flex: 1,
    gap: 3,
  },
  playlistTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '600',
  },
  playlistSub: {
    color: colors.inkSoft,
    fontSize: 13,
  },
});
