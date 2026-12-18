#!/usr/bin/env bash
# Build a release Android APK locally.
# Needs Node.js, a JDK (17 or newer), and the Android SDK (ANDROID_HOME).
set -euo pipefail

if ! command -v java >/dev/null 2>&1; then
  echo "Java was not found. Install a JDK 17 or newer." >&2
  exit 1
fi
if [[ -z "${ANDROID_HOME:-}" && -z "${ANDROID_SDK_ROOT:-}" ]]; then
  echo "ANDROID_HOME is not set. Install the Android SDK command-line tools and set ANDROID_HOME." >&2
  exit 1
fi

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "==> Installing dependencies"
npm install --no-audit --no-fund

echo "==> Generating the native Android project"
npx expo prebuild --platform android --clean

echo "==> Building release APK"
(
  cd android
  chmod +x gradlew
  ./gradlew assembleRelease --no-daemon
)

mkdir -p build
APK="$(find android/app/build/outputs/apk/release -maxdepth 1 -name '*.apk' | head -n 1)"
if [[ -z "$APK" ]]; then
  echo "No APK was produced." >&2
  exit 1
fi
cp "$APK" build/Lyra-android.apk
echo "Done: $ROOT/build/Lyra-android.apk"
