import React, { useMemo, useRef, useState } from 'react';
import { PanResponder, StyleSheet, View } from 'react-native';
import { clamp } from '../lib/format';

type Props = {
  position: number;
  duration: number;
  onSeek: (seconds: number) => void;
  trackColor?: string;
  fillColor?: string;
  showThumb?: boolean;
};

/** Draggable progress bar. Tap or drag to seek. */
export function SeekBar({
  position,
  duration,
  onSeek,
  trackColor = 'rgba(255,255,255,0.22)',
  fillColor = '#FFFFFF',
  showThumb = true,
}: Props) {
  const widthRef = useRef(1);
  const leftRef = useRef(0);
  const durationRef = useRef(duration);
  durationRef.current = duration;
  const onSeekRef = useRef(onSeek);
  onSeekRef.current = onSeek;
  const [drag, setDrag] = useState<number | null>(null);

  const fraction = drag !== null ? drag : duration > 0 ? clamp(position / duration) : 0;

  const responder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: (evt) => {
          const { pageX, locationX } = evt.nativeEvent;
          leftRef.current = pageX - locationX;
          setDrag(clamp(locationX / Math.max(1, widthRef.current)));
        },
        onPanResponderMove: (evt) => {
          setDrag(clamp((evt.nativeEvent.pageX - leftRef.current) / Math.max(1, widthRef.current)));
        },
        onPanResponderRelease: (evt) => {
          const next = clamp(
            (evt.nativeEvent.pageX - leftRef.current) / Math.max(1, widthRef.current),
          );
          setDrag(null);
          onSeekRef.current(next * durationRef.current);
        },
        onPanResponderTerminate: () => setDrag(null),
      }),
    [],
  );

  const pct = `${fraction * 100}%` as const;

  return (
    <View
      style={styles.hit}
      onLayout={(e) => {
        widthRef.current = e.nativeEvent.layout.width;
      }}
      {...responder.panHandlers}>
      <View pointerEvents="none" style={styles.inner}>
        <View style={[styles.track, { backgroundColor: trackColor }]}>
          <View style={[styles.fill, { backgroundColor: fillColor, width: pct }]} />
        </View>
        {showThumb ? (
          <View style={[styles.thumb, { left: pct, backgroundColor: fillColor }]} />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hit: {
    height: 28,
    justifyContent: 'center',
  },
  inner: {
    justifyContent: 'center',
  },
  track: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  fill: {
    height: 4,
    borderRadius: 2,
  },
  thumb: {
    position: 'absolute',
    width: 12,
    height: 12,
    marginLeft: -6,
    borderRadius: 6,
  },
});
