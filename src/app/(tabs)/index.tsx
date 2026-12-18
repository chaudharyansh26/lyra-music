import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Backdrop } from '../../components/Backdrop';
import { Glass } from '../../components/Glass';
import { TrackRow } from '../../components/TrackRow';
import { PLAYLISTS, TRACKS, playlistTracks } from '../../data/catalog';
import { usePlayer } from '../../state/PlayerContext';
import { colors } from '../../theme';

const TOP_PICKS = [TRACKS[0], TRACKS[1], TRACKS[3], TRACKS[5], TRACKS[2], TRACKS[4]];
const RECENT = TRACKS.slice(0, 5);

function greeting() {
  const hour = new Date().getHours();
  if (hour < 5) return 'Still up?';
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { currentTrack, isPlaying, playTrack, playAt } = usePlayer();

  return (
    <View style={styles.screen}>
      <Backdrop palette={currentTrack?.palette} />
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 14 }]}
        showsVerticalScrollIndicator={false}>
      <View style={styles.topRow}>
        <View style={styles.brand}>
          <Ionicons name="musical-notes" size={15} color={colors.accent} />
          <Text style={styles.brandText}>LYRA</Text>
        </View>
        <Glass radius={20} style={styles.avatar}>
          <Text style={styles.avatarText}>L</Text>
        </Glass>
      </View>

      <Text style={styles.greeting}>{greeting()}</Text>
      <Text style={styles.tagline}>Pick up where the night left off.</Text>

      <Text style={styles.section}>Top picks</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.picksRow}>
        {TOP_PICKS.map((track) => {
          const active = currentTrack?.id === track.id;
          return (
            <Pressable
              key={track.id}
              onPress={() => playTrack(track, TOP_PICKS)}
              accessibilityRole="button"
              accessibilityLabel={`Play ${track.title} by ${track.artist}`}
              style={({ pressed }) => [styles.card, pressed && { opacity: 0.8 }]}>
              <View style={styles.cardArtWrap}>
                <Image source={track.cover} style={styles.cardArt} />
                <View style={styles.cardPlay}>
                  <Ionicons
                    name={active && isPlaying ? 'pause' : 'play'}
                    size={18}
                    color="#FFFFFF"
                  />
                </View>
              </View>
              <Text style={[styles.cardTitle, active && { color: track.palette[0] }]} numberOfLines={1}>
                {track.title}
              </Text>
              <Text style={styles.cardArtist} numberOfLines={1}>
                {track.artist}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Text style={styles.section}>Made for you</Text>
      <Glass radius={26} intensity={26} style={styles.playlistCard}>
        {PLAYLISTS.map((playlist, index) => (
          <Pressable
            key={playlist.id}
            onPress={() => playAt(0, playlistTracks(playlist))}
            accessibilityRole="button"
            accessibilityLabel={`Play playlist ${playlist.title}`}
            style={({ pressed }) => [
              styles.playlistRow,
              index < PLAYLISTS.length - 1 && styles.playlistDivider,
              pressed && { opacity: 0.7 },
            ]}>
            <Image source={playlist.cover} style={styles.playlistArt} />
            <View style={styles.playlistText}>
              <Text style={styles.playlistTitle}>{playlist.title}</Text>
              <Text style={styles.playlistSub}>
                {playlist.subtitle} · {playlist.trackIds.length} songs
              </Text>
            </View>
            <Ionicons name="play-circle" size={28} color={colors.inkSoft} />
          </Pressable>
        ))}
      </Glass>

      <Text style={styles.section}>Recently played</Text>
      <Glass radius={26} intensity={24} style={styles.listCard}>
        {RECENT.map((track) => (
          <TrackRow
            key={track.id}
            track={track}
            active={currentTrack?.id === track.id}
            playing={isPlaying}
            accent={currentTrack?.palette[0] ?? colors.accent}
            onPress={() => playTrack(track, RECENT)}
          />
        ))}
      </Glass>

      <Text style={styles.demoNote}>
        Demo catalog · audio from SoundHelix samples · lyrics are demo text
      </Text>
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
    paddingBottom: 28,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  brandText: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 3,
  },
  avatar: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '700',
  },
  greeting: {
    color: colors.ink,
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  tagline: {
    color: colors.inkSoft,
    fontSize: 15,
    marginTop: 6,
  },
  section: {
    color: colors.ink,
    fontSize: 21,
    fontWeight: '700',
    letterSpacing: -0.3,
    marginTop: 28,
    marginBottom: 12,
  },
  picksRow: {
    gap: 14,
    paddingRight: 8,
  },
  card: {
    width: 164,
  },
  cardArtWrap: {
    width: 164,
    height: 164,
    borderRadius: 26,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.06)',
    shadowColor: '#000000',
    shadowOpacity: 0.45,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
  },
  cardArt: {
    width: '100%',
    height: '100%',
  },
  cardPlay: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.42)',
  },
  cardTitle: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 10,
  },
  cardArtist: {
    color: colors.inkSoft,
    fontSize: 13,
    marginTop: 2,
  },
  playlistCard: {
    paddingHorizontal: 14,
  },
  playlistRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 11,
  },
  playlistDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.12)',
  },
  playlistArt: {
    width: 54,
    height: 54,
    borderRadius: 16,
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
  listCard: {
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  demoNote: {
    color: colors.inkFaint,
    fontSize: 11.5,
    textAlign: 'center',
    marginTop: 22,
    lineHeight: 17,
  },
});
