import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter, type Href } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Glass, type IconName } from './Glass';
import { MiniPlayer } from './MiniPlayer';
import { colors, radii } from '../theme';

const TABS: { name: string; label: string; href: Href; icon: IconName; iconOutline: IconName }[] = [
  { name: 'index', label: 'Home', href: '/', icon: 'home', iconOutline: 'home-outline' },
  { name: 'search', label: 'Search', href: '/search', icon: 'search', iconOutline: 'search-outline' },
  { name: 'library', label: 'Library', href: '/library', icon: 'library', iconOutline: 'library-outline' },
  { name: 'jam', label: 'Jam', href: '/jam', icon: 'people', iconOutline: 'people-outline' },
];

export function TabBar() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();
  const segment = pathname === '/' ? 'index' : pathname.split('/').filter(Boolean).pop();

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      <MiniPlayer />
      <Glass radius={radii.pill} intensity={44} style={styles.bar}>
        {TABS.map((tab) => {
          const focused = segment === tab.name;
          return (
            <Pressable
              key={tab.name}
              accessibilityRole="button"
              accessibilityLabel={tab.label}
              onPress={() => router.navigate(tab.href)}
              style={({ pressed }) => [styles.item, pressed && { opacity: 0.6 }]}>
              <Ionicons
                name={focused ? tab.icon : tab.iconOutline}
                size={22}
                color={focused ? colors.ink : colors.inkFaint}
              />
              <Text style={[styles.label, { color: focused ? colors.ink : colors.inkFaint }]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </Glass>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 12,
    paddingTop: 6,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
    paddingVertical: 2,
  },
  label: {
    fontSize: 10.5,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
