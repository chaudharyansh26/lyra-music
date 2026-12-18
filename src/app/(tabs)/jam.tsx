import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Backdrop } from '../../components/Backdrop';
import { Glass } from '../../components/Glass';
import { TrackRow } from '../../components/TrackRow';
import { TRACKS } from '../../data/catalog';
import { usePlayer } from '../../state/PlayerContext';
import { colors, radii } from '../../theme';

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function makeCode() {
  return Array.from(
    { length: 6 },
    () => CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)],
  ).join('');
}

type Room = { code: string; host: boolean };

export default function JamScreen() {
  const insets = useSafeAreaInsets();
  const { queue, queueIndex, currentTrack, isPlaying, playAt, next } = usePlayer();
  const [room, setRoom] = useState<Room | null>(null);
  const [joinCode, setJoinCode] = useState('');

  const sharedQueue = queue.length ? queue : TRACKS.slice(0, 5);
  const activeIndex = currentTrack ? sharedQueue.findIndex((t) => t.id === currentTrack.id) : -1;

  const startRoom = () => setRoom({ code: makeCode(), host: true });

  const joinRoom = () => {
    const code = joinCode.trim().toUpperCase();
    if (code.length < 4) return;
    setRoom({ code, host: false });
  };

  return (
    <View style={styles.screen}>
      <Backdrop palette={currentTrack?.palette} />
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 14 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Jam</Text>
      <Text style={styles.subtitle}>Listen together. Everyone hears the same track.</Text>

      {!room ? (
        <>
          <Glass radius={30} intensity={30} style={styles.hero}>
            <LinearGradient
              colors={['#FA5C8A', '#7C3AED']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.heroIcon}>
              <Ionicons name="people" size={32} color="#FFFFFF" />
            </LinearGradient>
            <Text style={styles.heroTitle}>Start a Jam</Text>
            <Text style={styles.heroText}>
              Open a room and share the code. Friends join with the code and everybody hears
              the same track at the same moment.
            </Text>
            <Pressable
              onPress={startRoom}
              accessibilityRole="button"
              style={({ pressed }) => [styles.primaryBtnWrap, pressed && { opacity: 0.85 }]}>
              <LinearGradient
                colors={['#FA5C8A', '#8B5CF6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.primaryBtn}>
                <Ionicons name="radio" size={18} color="#FFFFFF" />
                <Text style={styles.primaryBtnText}>Start a Jam</Text>
              </LinearGradient>
            </Pressable>
            <View style={styles.demoBadge}>
              <Ionicons name="flask-outline" size={12} color={colors.inkFaint} />
              <Text style={styles.demoBadgeText}>Demo build · rooms are local to this device</Text>
            </View>
          </Glass>

          <Text style={styles.section}>Join with a code</Text>
          <Glass radius={radii.pill} intensity={30} style={styles.joinBar}>
            <Ionicons name="keypad-outline" size={18} color={colors.inkSoft} />
            <TextInput
              value={joinCode}
              onChangeText={setJoinCode}
              placeholder="Room code"
              placeholderTextColor={colors.inkFaint}
              autoCapitalize="characters"
              autoCorrect={false}
              maxLength={6}
              selectionColor={colors.accent}
              style={styles.joinInput}
            />
            <Pressable
              onPress={joinRoom}
              accessibilityRole="button"
              style={({ pressed }) => [styles.joinBtn, pressed && { opacity: 0.75 }]}>
              <Text style={styles.joinBtnText}>Join</Text>
            </Pressable>
          </Glass>
          <Text style={styles.hint}>
            The join step is a local demo. It does not contact a server yet.
          </Text>
        </>
      ) : (
        <>
          <Glass radius={30} intensity={34} style={styles.roomCard}>
            <View style={styles.roomTop}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>
                {room.host ? 'Hosting' : 'Joined'} · local demo
              </Text>
              <View style={styles.roomCodeBox}>
                <Text style={styles.roomCode}>{room.code}</Text>
              </View>
            </View>
            <Text style={styles.roomLabel}>Room code</Text>
            <Text style={styles.roomHint}>
              {room.host
                ? 'Share this code. On a real Jam, the server would sync playback for everyone.'
                : 'You are a guest in this demo room. The host would control playback.'}
            </Text>

            <View style={styles.members}>
              <Member name={room.host ? 'You' : 'Host'} initial={room.host ? 'Y' : 'H'} host={room.host} tint="#FA5C8A" />
              {!room.host ? <Member name="You" initial="Y" host={false} tint="#8B5CF6" /> : null}
            </View>

            <View style={styles.roomActions}>
              {room.host ? (
                <Pressable
                  onPress={next}
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.ghostBtn, pressed && { opacity: 0.7 }]}>
                  <Ionicons name="play-skip-forward" size={16} color={colors.ink} />
                  <Text style={styles.ghostBtnText}>Play next for everyone</Text>
                </Pressable>
              ) : null}
              <Pressable
                onPress={() => setRoom(null)}
                accessibilityRole="button"
                style={({ pressed }) => [styles.ghostBtn, pressed && { opacity: 0.7 }]}>
                <Ionicons name={room.host ? 'close' : 'exit-outline'} size={16} color={colors.ink} />
                <Text style={styles.ghostBtnText}>{room.host ? 'End Jam' : 'Leave Jam'}</Text>
              </Pressable>
            </View>
          </Glass>

          <Text style={styles.section}>Shared queue</Text>
          <Glass radius={26} intensity={24} style={styles.listCard}>
            {sharedQueue.map((track, index) => (
              <TrackRow
                key={`${track.id}-${index}`}
                track={track}
                active={index === activeIndex}
                playing={isPlaying && index === activeIndex}
                showCover={false}
                accent={currentTrack?.palette[0] ?? colors.accent}
                onPress={() => playAt(index, sharedQueue)}
              />
            ))}
          </Glass>
        </>
      )}
      </ScrollView>
    </View>
  );
}

function Member({ name, initial, host, tint }: { name: string; initial: string; host: boolean; tint: string }) {
  return (
    <View style={styles.member}>
      <LinearGradient
        colors={[tint, '#1F1638']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.memberAvatar}>
        <Text style={styles.memberInitial}>{initial}</Text>
      </LinearGradient>
      <Text style={styles.memberName}>{name}</Text>
      {host ? <Text style={styles.memberHost}>Host</Text> : null}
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
  hero: {
    alignItems: 'center',
    padding: 24,
    gap: 10,
  },
  heroIcon: {
    width: 72,
    height: 72,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  heroTitle: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  heroText: {
    color: colors.inkSoft,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    paddingHorizontal: 6,
  },
  primaryBtnWrap: {
    marginTop: 8,
    width: '100%',
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 50,
    borderRadius: 999,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  demoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 6,
  },
  demoBadgeText: {
    color: colors.inkFaint,
    fontSize: 11.5,
  },
  section: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.3,
    marginTop: 26,
    marginBottom: 12,
  },
  joinBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 50,
    paddingLeft: 16,
    paddingRight: 6,
  },
  joinInput: {
    flex: 1,
    color: colors.ink,
    fontSize: 16,
    letterSpacing: 1.5,
    fontWeight: '600',
    paddingVertical: 0,
    outlineStyle: 'none',
    position: 'relative',
    zIndex: 2,
  } as object,
  joinBtn: {
    height: 38,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  joinBtnText: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '700',
  },
  hint: {
    color: colors.inkFaint,
    fontSize: 12,
    marginTop: 10,
    paddingHorizontal: 4,
  },
  roomCard: {
    padding: 20,
    gap: 8,
  },
  roomTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#34D399',
  },
  liveText: {
    color: colors.inkSoft,
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  roomCodeBox: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
  },
  roomCode: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 3,
  },
  roomLabel: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: '800',
    marginTop: 6,
  },
  roomHint: {
    color: colors.inkSoft,
    fontSize: 13,
    lineHeight: 19,
  },
  members: {
    flexDirection: 'row',
    gap: 18,
    marginTop: 10,
  },
  member: {
    alignItems: 'center',
    gap: 5,
  },
  memberAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberInitial: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  memberName: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '600',
  },
  memberHost: {
    color: colors.inkFaint,
    fontSize: 10,
    marginTop: -3,
  },
  roomActions: {
    gap: 8,
    marginTop: 12,
  },
  ghostBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 44,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  ghostBtnText: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '600',
  },
  listCard: {
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
});
