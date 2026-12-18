import type { ImageSourcePropType } from 'react-native';
import type { Palette } from '../theme';

export type LyricLine = {
  /** Start time in seconds. */
  start: number;
  /** End time in seconds. */
  end: number;
  text: string;
};

export type Track = {
  id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  year: number;
  /** Used to drive the beat haptics pulse. */
  bpm: number;
  cover: ImageSourcePropType;
  palette: Palette;
  /** Demo audio stream. */
  url: string;
  durationSeconds: number;
  durationLabel: string;
  lyrics: LyricLine[];
};

export type Playlist = {
  id: string;
  title: string;
  subtitle: string;
  cover: ImageSourcePropType;
  trackIds: string[];
};

const coverAfterglow = require('../../assets/covers/afterglow.jpg');
const coverGlass = require('../../assets/covers/glass.jpg');
const coverGolden = require('../../assets/covers/golden.jpg');
const coverVelvet = require('../../assets/covers/velvet.jpg');

const AUDIO = 'https://www.soundhelix.com/examples/mp3';

/*
 * Demo catalog.
 * Audio streams are SoundHelix sample tracks. The lyrics below are original
 * demo text with line-level timings; word timing is estimated in src/lib/lyrics.ts.
 * A real YouTube Music source would replace this file behind the same Track shape.
 */

const LYRICS_AFTERGLOW: LyricLine[] = [
  { start: 6, end: 11, text: 'City lights are bleeding through the glass' },
  { start: 11.5, end: 16.5, text: 'Every shadow turns to gold at last' },
  { start: 17, end: 22, text: 'Hold the moment, let it overflow' },
  { start: 22.5, end: 27.5, text: 'We were sparks inside the afterglow' },
  { start: 29, end: 34, text: 'Slow down, slow down, let the night unwind' },
  { start: 34.5, end: 39.5, text: 'Leave the quiet world behind' },
  { start: 41, end: 46, text: 'Midnight static on the radio' },
  { start: 46.5, end: 52, text: 'Play it louder, never let it go' },
  { start: 53, end: 58, text: 'Hold the moment, let it overflow' },
  { start: 58.5, end: 64, text: 'We were sparks inside the afterglow' },
];

const LYRICS_GLASS: LyricLine[] = [
  { start: 5, end: 10, text: 'Morning breaks across a glass horizon' },
  { start: 10.5, end: 15.5, text: 'Light is pouring in, the colours widen' },
  { start: 16, end: 21, text: 'Breathe it in and let the silence glow' },
  { start: 21.5, end: 26.5, text: 'Everything is clear when I let go' },
  { start: 28, end: 33, text: 'Floating like a reflection in the tide' },
  { start: 33.5, end: 38.5, text: 'Let the water hold me, open wide' },
  { start: 40, end: 45, text: 'Morning breaks across a glass horizon' },
  { start: 45.5, end: 51, text: 'Every colour finds a place to hide' },
  { start: 52, end: 57, text: 'Breathe it in and let the silence glow' },
  { start: 57.5, end: 63, text: 'Everything is clear when I let go' },
];

const LYRICS_GOLDEN: LyricLine[] = [
  { start: 6, end: 11, text: 'Windows down, the engine humming low' },
  { start: 11.5, end: 16.5, text: 'Coastline road and nowhere else to go' },
  { start: 17, end: 22, text: 'Sun is melting on the dashboard glass' },
  { start: 22.5, end: 27.5, text: 'Golden hour, make it last' },
  { start: 29, end: 34, text: 'Sing it wrong, laugh it off, drive on' },
  { start: 34.5, end: 39.5, text: 'One more sunset until we are gone' },
  { start: 41, end: 46, text: 'Windows down, the engine humming low' },
  { start: 46.5, end: 52, text: 'Coastline road and nowhere else to go' },
  { start: 53, end: 58, text: 'Sun is melting on the dashboard glass' },
  { start: 58.5, end: 64, text: 'Golden hour, make it last' },
];

const LYRICS_VELVET: LyricLine[] = [
  { start: 5, end: 10, text: 'Velvet skies are hanging over me' },
  { start: 10.5, end: 15.5, text: 'Soft and heavy like a melody' },
  { start: 16, end: 21, text: 'Move a little closer, take your time' },
  { start: 21.5, end: 26.5, text: 'We have got until the morning light' },
  { start: 28, end: 33, text: 'Let the stars fall slowly where they may' },
  { start: 33.5, end: 38.5, text: 'I could stay right here another day' },
  { start: 40, end: 45, text: 'Velvet skies are hanging over me' },
  { start: 45.5, end: 51, text: 'Soft and heavy like a melody' },
  { start: 52, end: 57, text: 'Move a little closer, take your time' },
  { start: 57.5, end: 63, text: 'We have got until the morning light' },
];

export const TRACKS: Track[] = [
  {
    id: 't1',
    title: 'Midnight Static',
    artist: 'Nova Vale',
    album: 'Afterglow',
    genre: 'Synthpop',
    year: 2026,
    bpm: 118,
    cover: coverAfterglow,
    palette: ['#FF4D8D', '#7A2BFF', '#160B2E'],
    url: `${AUDIO}/SoundHelix-Song-1.mp3`,
    durationSeconds: 372,
    durationLabel: '6:12',
    lyrics: LYRICS_AFTERGLOW,
  },
  {
    id: 't2',
    title: 'Glass Horizon',
    artist: 'Kaito Sun',
    album: 'Liquid Days',
    genre: 'Electronic',
    year: 2025,
    bpm: 104,
    cover: coverGlass,
    palette: ['#22D3EE', '#3B82F6', '#0B1B3A'],
    url: `${AUDIO}/SoundHelix-Song-2.mp3`,
    durationSeconds: 425,
    durationLabel: '7:05',
    lyrics: LYRICS_GLASS,
  },
  {
    id: 't3',
    title: 'Golden Hour Drive',
    artist: 'The Paper Moon',
    album: 'Coastline',
    genre: 'Indie Pop',
    year: 2026,
    bpm: 96,
    cover: coverGolden,
    palette: ['#FFB347', '#FF6B3D', '#2A130A'],
    url: `${AUDIO}/SoundHelix-Song-3.mp3`,
    durationSeconds: 344,
    durationLabel: '5:44',
    lyrics: LYRICS_GOLDEN,
  },
  {
    id: 't4',
    title: 'Velvet Skies',
    artist: 'Imani Rose',
    album: 'After Hours',
    genre: 'R&B',
    year: 2025,
    bpm: 88,
    cover: coverVelvet,
    palette: ['#C084FC', '#F472B6', '#1B1030'],
    url: `${AUDIO}/SoundHelix-Song-4.mp3`,
    durationSeconds: 356,
    durationLabel: '5:56',
    lyrics: LYRICS_VELVET,
  },
  {
    id: 't5',
    title: 'Slow Motion',
    artist: 'Sable',
    album: 'Midnight Reel',
    genre: 'Alt Pop',
    year: 2024,
    bpm: 92,
    cover: coverAfterglow,
    palette: ['#F97316', '#DB2777', '#1B0B1E'],
    url: `${AUDIO}/SoundHelix-Song-5.mp3`,
    durationSeconds: 344,
    durationLabel: '5:44',
    lyrics: LYRICS_AFTERGLOW,
  },
  {
    id: 't6',
    title: 'Neon Rain',
    artist: 'Nova Vale',
    album: 'Afterglow',
    genre: 'Synthwave',
    year: 2026,
    bpm: 124,
    cover: coverAfterglow,
    palette: ['#38BDF8', '#A855F7', '#0E0B2A'],
    url: `${AUDIO}/SoundHelix-Song-6.mp3`,
    durationSeconds: 372,
    durationLabel: '6:12',
    lyrics: LYRICS_AFTERGLOW,
  },
  {
    id: 't7',
    title: 'Cassette Summer',
    artist: 'The Paper Moon',
    album: 'Coastline',
    genre: 'Indie Pop',
    year: 2026,
    bpm: 100,
    cover: coverGolden,
    palette: ['#FBBF24', '#F97316', '#291508'],
    url: `${AUDIO}/SoundHelix-Song-7.mp3`,
    durationSeconds: 372,
    durationLabel: '6:12',
    lyrics: LYRICS_GOLDEN,
  },
  {
    id: 't8',
    title: 'Chrome Hearts',
    artist: 'Kaito Sun',
    album: 'Liquid Days',
    genre: 'Electronic',
    year: 2025,
    bpm: 110,
    cover: coverGlass,
    palette: ['#67E8F9', '#6366F1', '#0A1233'],
    url: `${AUDIO}/SoundHelix-Song-8.mp3`,
    durationSeconds: 357,
    durationLabel: '5:57',
    lyrics: LYRICS_GLASS,
  },
];

export const PLAYLISTS: Playlist[] = [
  {
    id: 'p1',
    title: 'Late Night Glow',
    subtitle: 'Synthpop · Electro',
    cover: coverAfterglow,
    trackIds: ['t1', 't6', 't3', 't5'],
  },
  {
    id: 'p2',
    title: 'Liquid Focus',
    subtitle: 'Electronic · Chill',
    cover: coverGlass,
    trackIds: ['t2', 't8', 't4', 't1'],
  },
  {
    id: 'p3',
    title: 'Golden Drive',
    subtitle: 'Indie · Pop',
    cover: coverGolden,
    trackIds: ['t3', 't7', 't6', 't2'],
  },
  {
    id: 'p4',
    title: 'Velvet Hours',
    subtitle: 'R&B · Slow jams',
    cover: coverVelvet,
    trackIds: ['t4', 't5', 't1', 't7'],
  },
];

export const GENRES = ['Synthpop', 'Electronic', 'Indie Pop', 'R&B', 'Alt Pop', 'Synthwave'];

export function getTrack(id: string): Track {
  return TRACKS.find((t) => t.id === id) ?? TRACKS[0];
}

export function playlistTracks(playlist: Playlist): Track[] {
  return playlist.trackIds.map(getTrack);
}
