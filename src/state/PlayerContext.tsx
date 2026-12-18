import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Image, Platform } from 'react-native';
import {
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
  type AudioMetadata,
} from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { TRACKS, type Track } from '../data/catalog';

export type RepeatMode = 'off' | 'all' | 'one';

type PlayerValue = {
  queue: Track[];
  queueIndex: number;
  currentTrack: Track | null;
  isPlaying: boolean;
  position: number;
  duration: number;
  shuffle: boolean;
  repeat: RepeatMode;
  haptics: boolean;
  karaoke: boolean;
  lyricsOpen: boolean;
  queueOpen: boolean;
  favorites: string[];
  error: string | null;
  playTrack: (track: Track, nextQueue?: Track[]) => void;
  playAt: (index: number, nextQueue?: Track[]) => void;
  togglePlay: () => void;
  next: () => void;
  previous: () => void;
  seek: (seconds: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  toggleHaptics: () => void;
  toggleKaraoke: () => void;
  setLyricsOpen: (open: boolean) => void;
  setQueueOpen: (open: boolean) => void;
  toggleFavorite: (id: string) => void;
};

const PlayerContext = createContext<PlayerValue | null>(null);

function feedback() {
  if (Platform.OS === 'web') return;
  Haptics.selectionAsync().catch(() => {});
}

function lockScreenMetadata(track: Track): AudioMetadata {
  let artworkUrl: string | undefined;
  try {
    const src = Image.resolveAssetSource(track.cover);
    if (src?.uri) artworkUrl = src.uri;
  } catch {
    artworkUrl = undefined;
  }
  return {
    title: track.title,
    artist: track.artist,
    albumTitle: track.album,
    artworkUrl,
  };
}

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const player = useAudioPlayer(null, {
    updateInterval: 250,
    preferredForwardBufferDuration: 5,
  });
  const status = useAudioPlayerStatus(player);

  const [queue, setQueue] = useState<Track[]>([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>('off');
  const [haptics, setHaptics] = useState(true);
  const [karaoke, setKaraoke] = useState(true);
  const [lyricsOpen, setLyricsOpen] = useState(false);
  const [queueOpen, setQueueOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(['t1', 't4']);
  const [error, setError] = useState<string | null>(null);

  const currentTrack = queue[queueIndex] ?? null;

  // Audio session: play in silent mode, keep playing in the background, take audio focus.
  useEffect(() => {
    setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: 'doNotMix',
    }).catch(() => {});
  }, []);

  const load = useCallback(
    (track: Track) => {
      try {
        player.replace({ uri: track.url });
        try {
          player.setActiveForLockScreen(true, lockScreenMetadata(track), {
            showNextTrack: true,
            showPreviousTrack: true,
          });
        } catch {
          // Lock screen controls are best-effort (for example on web).
        }
        player.play();
        setError(null);
      } catch {
        setError('This track could not be loaded.');
      }
    },
    [player],
  );

  const playAt = useCallback(
    (index: number, nextQueue?: Track[]) => {
      const q = nextQueue && nextQueue.length ? nextQueue : queue;
      if (!q.length) return;
      const safe = Math.max(0, Math.min(index, q.length - 1));
      if (nextQueue && nextQueue.length) setQueue(nextQueue);
      setQueueIndex(safe);
      load(q[safe]);
    },
    [queue, load],
  );

  const playTrack = useCallback(
    (track: Track, nextQueue?: Track[]) => {
      const q = nextQueue && nextQueue.length ? nextQueue : TRACKS;
      const idx = Math.max(
        0,
        q.findIndex((t) => t.id === track.id),
      );
      setQueue(q);
      setQueueIndex(idx);
      load(q[idx]);
    },
    [load],
  );

  const next = useCallback(() => {
    if (!queue.length) return;
    if (shuffle && queue.length > 1) {
      let i = queueIndex;
      while (i === queueIndex) i = Math.floor(Math.random() * queue.length);
      setQueueIndex(i);
      load(queue[i]);
      return;
    }
    if (queueIndex < queue.length - 1) {
      setQueueIndex(queueIndex + 1);
      load(queue[queueIndex + 1]);
    } else if (repeat === 'all') {
      setQueueIndex(0);
      load(queue[0]);
    } else {
      player.pause();
      player.seekTo(0).catch(() => {});
    }
  }, [queue, queueIndex, shuffle, repeat, load, player]);

  const previous = useCallback(() => {
    if (!queue.length) return;
    const pos = status.currentTime ?? 0;
    if (pos > 3) {
      player.seekTo(0).catch(() => {});
      return;
    }
    if (queueIndex > 0) {
      setQueueIndex(queueIndex - 1);
      load(queue[queueIndex - 1]);
    } else {
      player.seekTo(0).catch(() => {});
    }
  }, [queue, queueIndex, status.currentTime, load, player]);

  // Auto-advance when a track finishes.
  const finishHandled = useRef(false);
  useEffect(() => {
    if (!status.didJustFinish) {
      finishHandled.current = false;
      return;
    }
    if (finishHandled.current) return;
    finishHandled.current = true;
    if (repeat === 'one' && currentTrack) load(currentTrack);
    else next();
  }, [status.didJustFinish, repeat, currentTrack, load, next]);

  const togglePlay = useCallback(() => {
    feedback();
    if (!currentTrack) {
      playTrack(TRACKS[0]);
      return;
    }
    if (status.playing) {
      player.pause();
      return;
    }
    const dur = status.duration || 0;
    if (dur > 0 && (status.currentTime ?? 0) >= dur - 0.3) {
      player.seekTo(0).catch(() => {});
    }
    player.play();
  }, [currentTrack, status.playing, status.duration, status.currentTime, player, playTrack]);

  const seek = useCallback(
    (seconds: number) => {
      const dur = status.duration || currentTrack?.durationSeconds || 0;
      const target = Math.max(0, Math.min(seconds, dur || seconds));
      player.seekTo(target).catch(() => {});
    },
    [player, status.duration, currentTrack],
  );

  const toggleShuffle = useCallback(() => {
    feedback();
    setShuffle((v) => !v);
  }, []);

  const cycleRepeat = useCallback(() => {
    feedback();
    setRepeat((v) => (v === 'off' ? 'all' : v === 'all' ? 'one' : 'off'));
  }, []);

  const toggleHaptics = useCallback(() => {
    feedback();
    setHaptics((v) => !v);
  }, []);

  const toggleKaraoke = useCallback(() => {
    feedback();
    setKaraoke((v) => !v);
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    feedback();
    setFavorites((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  }, []);

  const openLyrics = useCallback((open: boolean) => {
    setLyricsOpen(open);
    if (open) setQueueOpen(false);
  }, []);

  const openQueue = useCallback((open: boolean) => {
    setQueueOpen(open);
    if (open) setLyricsOpen(false);
  }, []);

  // Music haptics: a light tap on every beat while music plays.
  useEffect(() => {
    if (Platform.OS === 'web' || !haptics || !status.playing || !currentTrack) return;
    const interval = setInterval(() => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }, Math.max(200, 60000 / currentTrack.bpm));
    return () => clearInterval(interval);
  }, [haptics, status.playing, currentTrack]);

  const position = status.currentTime ?? 0;
  const duration = status.duration > 0 ? status.duration : (currentTrack?.durationSeconds ?? 0);

  const value = useMemo<PlayerValue>(
    () => ({
      queue,
      queueIndex,
      currentTrack,
      isPlaying: !!status.playing,
      position,
      duration,
      shuffle,
      repeat,
      haptics,
      karaoke,
      lyricsOpen,
      queueOpen,
      favorites,
      error,
      playTrack,
      playAt,
      togglePlay,
      next,
      previous,
      seek,
      toggleShuffle,
      cycleRepeat,
      toggleHaptics,
      toggleKaraoke,
      setLyricsOpen: openLyrics,
      setQueueOpen: openQueue,
      toggleFavorite,
    }),
    [
      queue,
      queueIndex,
      currentTrack,
      status.playing,
      position,
      duration,
      shuffle,
      repeat,
      haptics,
      karaoke,
      lyricsOpen,
      queueOpen,
      favorites,
      error,
      playTrack,
      playAt,
      togglePlay,
      next,
      previous,
      seek,
      toggleShuffle,
      cycleRepeat,
      toggleHaptics,
      toggleKaraoke,
      openLyrics,
      openQueue,
      toggleFavorite,
    ],
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer(): PlayerValue {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used inside PlayerProvider');
  return ctx;
}
