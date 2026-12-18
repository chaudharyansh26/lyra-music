import type { LyricLine } from '../data/catalog';

/** Index of the lyric line that is active at `time`, or -1 before the first line. */
export function activeLineIndex(lines: LyricLine[], time: number): number {
  let active = -1;
  for (let i = 0; i < lines.length; i += 1) {
    if (time >= lines[i].start) active = i;
    else break;
  }
  return active;
}

export type WordWindow = {
  word: string;
  /** Absolute start time in seconds (estimated from line timing). */
  start: number;
  /** Absolute end time in seconds. */
  end: number;
};

/**
 * Split a line into words and estimate word timings from the line's start/end.
 * Longer words get a larger share of the line's duration.
 * Real providers can supply exact word timestamps instead.
 */
export function wordWindows(line: LyricLine): WordWindow[] {
  const words = line.text.split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const weights = words.map((w) => w.length + 1);
  const total = weights.reduce((a, b) => a + b, 0);
  const span = Math.max(0.1, line.end - line.start);
  let acc = 0;
  return words.map((word, i) => {
    const start = line.start + (acc / total) * span;
    acc += weights[i];
    const end = line.start + (acc / total) * span;
    return { word, start, end };
  });
}
