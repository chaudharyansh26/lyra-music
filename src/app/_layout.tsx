import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { PlayerProvider } from '../state/PlayerContext';

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#05040B',
    card: '#05040B',
    border: 'rgba(255,255,255,0.08)',
  },
};

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <ThemeProvider value={navTheme}>
          <PlayerProvider>
            <View style={styles.outer}>
              <View style={[styles.shell, Platform.OS === 'web' && styles.webShell]}>
                <Stack
                  screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: '#05040B' },
                    animation: 'fade',
                  }}>
                  <Stack.Screen name="(tabs)" />
                  <Stack.Screen
                    name="player"
                    options={{ animation: 'slide_from_bottom', presentation: 'fullScreenModal' }}
                  />
                </Stack>
                <StatusBar style="light" />
              </View>
            </View>
          </PlayerProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  outer: {
    flex: 1,
    backgroundColor: '#05040B',
  },
  shell: {
    flex: 1,
  },
  webShell: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
});
