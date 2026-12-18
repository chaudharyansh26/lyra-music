#!/usr/bin/env bash
# Build an UNSIGNED iOS device .ipa on macOS with Xcode.
# The result will not install by itself: sign it on your computer with
# Sideloadly or AltStore using your own Apple ID (see README).
set -euo pipefail

if [[ "$(uname -s)" != "Darwin" ]]; then
  echo "This script needs macOS with Xcode installed." >&2
  echo "On Windows or Linux, run the 'ios-unsigned-ipa' GitHub Actions workflow instead." >&2
  exit 1
fi

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

APP_NAME="Lyra"
SCHEME="Lyra"
OUT_DIR="$ROOT/build"

echo "==> Installing dependencies"
npm install --no-audit --no-fund

echo "==> Generating the native iOS project"
npx expo prebuild --platform ios --clean

echo "==> Building unsigned archive (no code signing)"
xcodebuild \
  -workspace "ios/$APP_NAME.xcworkspace" \
  -scheme "$SCHEME" \
  -configuration Release \
  -sdk iphoneos \
  -destination 'generic/platform=iOS' \
  -archivePath "$OUT_DIR/$APP_NAME.xcarchive" \
  CODE_SIGNING_ALLOWED=NO \
  CODE_SIGNING_REQUIRED=NO \
  CODE_SIGN_IDENTITY="" \
  DEVELOPMENT_TEAM="" \
  archive

APP_PATH="$(find "$OUT_DIR/$APP_NAME.xcarchive/Products/Applications" -maxdepth 1 -name '*.app' | head -n 1)"
if [[ -z "$APP_PATH" ]]; then
  echo "No .app bundle found inside the archive." >&2
  exit 1
fi

echo "==> Packaging Payload into an unsigned .ipa"
rm -rf "$OUT_DIR/Payload" "$OUT_DIR/$APP_NAME-unsigned.ipa"
mkdir -p "$OUT_DIR/Payload"
cp -R "$APP_PATH" "$OUT_DIR/Payload/"
(cd "$OUT_DIR" && zip -qry "$APP_NAME-unsigned.ipa" Payload)

echo "Done: $OUT_DIR/$APP_NAME-unsigned.ipa"
echo "Sign and install it with Sideloadly or AltStore using your Apple ID."
