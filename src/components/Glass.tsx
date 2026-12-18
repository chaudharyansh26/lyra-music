import React from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii } from '../theme';

export type IconName = keyof typeof Ionicons.glyphMap;

type GlassProps = {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
  radius?: number;
  tint?: 'dark' | 'light' | 'default';
  borderColor?: string;
  fillColor?: string;
};

/** Frosted, translucent surface that stands in for the iOS Liquid Glass material. */
export function Glass({
  children,
  style,
  intensity = 30,
  radius = radii.lg,
  tint = 'dark',
  borderColor = colors.glassBorder,
  fillColor = colors.glassFill,
}: GlassProps) {
  return (
    <View style={[styles.wrap, { borderRadius: radius }, style]}>
      <BlurView intensity={intensity} tint={tint} style={StyleSheet.absoluteFill} />
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          { borderRadius: radius, borderWidth: 1, borderColor, backgroundColor: fillColor },
        ]}
      />
      {children}
    </View>
  );
}

type CircleButtonProps = {
  icon: IconName;
  onPress: () => void;
  size?: number;
  iconSize?: number;
  active?: boolean;
  activeColor?: string;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
};

export function CircleButton({
  icon,
  onPress,
  size = 44,
  iconSize = 20,
  active = false,
  activeColor = colors.accent,
  style,
  disabled,
}: CircleButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={icon}
      style={({ pressed }) => [{ opacity: pressed ? 0.6 : disabled ? 0.4 : 1 }, style]}>
      <Glass
        radius={size / 2}
        intensity={36}
        style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={icon} size={iconSize} color={active ? activeColor : colors.ink} />
      </Glass>
    </Pressable>
  );
}

type PillButtonProps = {
  label: string;
  icon?: IconName;
  onPress: () => void;
  active?: boolean;
  activeColor?: string;
  style?: StyleProp<ViewStyle>;
};

export function PillButton({
  label,
  icon,
  onPress,
  active = false,
  activeColor = colors.accent,
  style,
}: PillButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [{ opacity: pressed ? 0.65 : 1 }, style]}>
      <Glass
        radius={radii.pill}
        intensity={36}
        borderColor={active ? activeColor : colors.glassBorder}
        style={styles.pill}>
        {icon ? (
          <Ionicons name={icon} size={15} color={active ? activeColor : colors.inkSoft} />
        ) : null}
        <Text style={[styles.pillText, active && { color: colors.ink }]}>{label}</Text>
      </Glass>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 38,
    paddingHorizontal: 14,
  },
  pillText: {
    color: colors.inkSoft,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
