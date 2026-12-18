import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Backdrop } from '../../components/Backdrop';
import { Glass } from '../../components/Glass';
import { TrackRow } from '../../components/TrackRow';
import { GENRES, TRACKS } from '../../data/catalog';
import { usePlayer } from '../../state/PlayerContext';
import { colors, radii } from '../../theme';

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const { currentTrack, isPlaying, playTrack } = usePlayer();
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!trimmed) return [];
    return TRACKS.filter((t) =>
      [t.title, t.artist, t.album, t.genre].some((field) => field.toLowerCase().includes(trimmed)),
    );
  }, [trimmed]);

  return (
    <View style={styles.screen}>
      <Backdrop palette={currentTrack?.palette} />
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 14 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Search</Text>

      <Glass radius={radii.pill} intensity={34} style={styles.searchBar}>
        <Ionicons name="search" size={18} color={colors.inkSoft} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Songs, artists, albums"
          placeholderTextColor={colors.inkFaint}
          selectionColor={colors.accent}
          returnKeyType="search"
          autoCorrect={false}
          style={styles.input}
        />
        {query.length > 0 ? (
          <Pressable onPress={() => setQuery('')} hitSlop={10} accessibilityLabel="Clear search">
            <Ionicons name="close-circle" size={19} color={colors.inkSoft} />
          </Pressable>
        ) : null}
      </Glass>

      <View style={styles.noticeRow}>
        <Ionicons name="information-circle-outline" size={14} color={colors.inkFaint} />
        <Text style={styles.notice}>
          Demo catalog. The YouTube Music source is not connected yet.
        </Text>
      </View>

      {trimmed === '' ? (
        <>
          <Text style={styles.section}>Browse genres</Text>
          <View style={styles.chips}>
            {GENRES.map((genre) => (
              <Pressable
                key={genre}
                onPress={() => setQuery(genre)}
                style={({ pressed }) => [pressed && { opacity: 0.7 }]}>
                <Glass radius={radii.pill} intensity={30} style={styles.chip}>
                  <Text style={styles.chipText}>{genre}</Text>
                </Glass>
              </Pressable>
            ))}
          </View>

          <Text style={styles.section}>Trending in the demo catalog</Text>
          <Glass radius={26} intensity={24} style={styles.listCard}>
            {TRACKS.slice(0, 5).map((track) => (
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
        </>
      ) : (
        <>
          <Text style={styles.section}>
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </Text>
          {results.length > 0 ? (
            <Glass radius={26} intensity={24} style={styles.listCard}>
              {results.map((track) => (
                <TrackRow
                  key={track.id}
                  track={track}
                  active={currentTrack?.id === track.id}
                  playing={isPlaying}
                  accent={currentTrack?.palette[0] ?? colors.accent}
                  onPress={() => playTrack(track, results)}
                />
              ))}
            </Glass>
          ) : (
            <Glass radius={26} intensity={24} style={styles.empty}>
              <Ionicons name="search-outline" size={28} color={colors.inkFaint} />
              <Text style={styles.emptyTitle}>No demo tracks match “{query.trim()}”</Text>
              <Text style={styles.emptyText}>
                Search shows the bundled demo catalog only. Real YouTube Music search needs a
                connected source.
              </Text>
            </Glass>
          )}
        </>
      )}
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
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 48,
    paddingHorizontal: 16,
  },
  input: {
    flex: 1,
    color: colors.ink,
    fontSize: 16,
    paddingVertical: 0,
    outlineStyle: 'none',
    position: 'relative',
    zIndex: 2,
  } as object,
  noticeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    paddingHorizontal: 4,
  },
  notice: {
    color: colors.inkFaint,
    fontSize: 12,
    flex: 1,
  },
  section: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.3,
    marginTop: 26,
    marginBottom: 12,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  chipText: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '600',
  },
  listCard: {
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  empty: {
    alignItems: 'center',
    padding: 26,
    gap: 8,
  },
  emptyTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  emptyText: {
    color: colors.inkSoft,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
});
