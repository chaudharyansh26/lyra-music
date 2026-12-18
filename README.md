# Lyra

A cross-platform music player built with Expo (React Native + TypeScript). The look follows Apple Music: frosted "Liquid Glass" surfaces, artwork-driven colour, a full-screen now playing view, synced lyrics with word-by-word karaoke, beat haptics, and a Jam screen.

> **Status of this build.** Lyra is a UI and playback prototype. It plays a bundled **demo catalog**
> (audio: SoundHelix sample tracks, lyrics: original demo text). It does **not** stream from YouTube
> Music yet. See [Feature status](#feature-status) for what is real and what is not.

## Run locally

```bash
npm install             # also renders the icon and cover images from SVG
npx expo start          # dev server for Expo Go / development build
npx expo start --web    # browser preview (phone-width layout)
npm run typecheck       # tsc --noEmit
```

Native modules in use: `expo-audio`, `expo-haptics`, `expo-blur`, `expo-linear-gradient`,
`expo-router`. A development build (or the built APK / IPA) is needed for haptics, background
playback and lock-screen controls. Expo Go can open the UI, but those native features are limited.

## Builds

Both builds run in GitHub Actions (`.github/workflows/build.yml`) and can also be run by hand.
Generated folders (`ios/`, `android/`, `build/`) and generated images are not committed.

### Unsigned iOS IPA (no Apple Developer account needed to build)

**Cloud (no Mac):** push the repo to GitHub, open **Actions → Build unsigned iOS IPA and Android
APK → Run workflow**, then download the `lyra-unsigned-ipa` artifact. The job runs on a macOS
runner, generates the iOS project with `expo prebuild`, archives with code signing disabled
(`CODE_SIGNING_ALLOWED=NO`) and zips `Payload/Lyra.app` into `Lyra-unsigned.ipa`.

**Local (Mac with Xcode):**

```bash
./scripts/build-ios-unsigned.sh   # output: build/Lyra-unsigned.ipa
```

The IPA is **unsigned**. An iPhone will not install it as-is. Sign it yourself:

1. Install [Sideloadly](https://sideloadly.io) (Windows or Mac) or [AltStore](https://altstore.io) (Windows or Mac) on your computer.
2. Connect your iPhone and trust the computer.
3. Sideloadly: drop `Lyra-unsigned.ipa`, enter your Apple ID, press **Start**.
4. On the iPhone, trust the developer profile in **Settings → General → VPN & Device Management**.
5. With a free Apple ID the app works for **7 days**. Refresh it with Sideloadly or AltStore.
   A paid Apple Developer account extends the signature to one year.

### Android APK

```bash
./scripts/build-android-apk.sh    # needs JDK 17+ and ANDROID_HOME; output: build/Lyra-android.apk
```

Or download `lyra-android-apk` from the GitHub Actions run. The APK is signed with the debug key
from the generated project, so it installs with "Install unknown apps" enabled.

## Feature status

| Feature | State | Notes |
| --- | --- | --- |
| Apple Music-style UI | Built | Glass cards, tabs, mini player, full-screen player, queue sheet. |
| Liquid Glass look | Built (approximation) | Frosted blur, translucent borders and glows. Apple's real iOS 26 Liquid Glass material is native-only and is not used. |
| Playback, background audio, lock-screen controls | Built | `expo-audio` with `shouldPlayInBackground` and `setActiveForLockScreen`. Shows title, artist, album, cover and transport controls. |
| Synced lyrics | Built (demo) | Line-level timing from the demo catalog; lines auto-scroll and the active line updates from the audio clock. |
| Karaoke word highlight | Built (estimated) | Word timings are estimated from line timing and word length. No real word-level lyric source is connected. |
| Music haptics | Built | Light haptic tap on each beat (from the track BPM) while music plays; toggle in the lyrics sheet. Needs a real device. |
| Jam | UI only | Room create / join with a code, host controls and a shared queue are **local only**. No server sync exists. |
| Animated cover art on lock screen | Not built | Needs a native iOS Live Activity / widget extension in Swift plus Apple's animated artwork format. The in-app artwork has a subtle pulse animation. |
| YouTube Music source | Not built | The catalog is demo data. Real search, sign-in and streaming need a YouTube Music (InnerTube) backend or a self-hosted module source, and streaming from YouTube has terms-of-service limits. |

The data layer is `src/data/catalog.ts`; the player state is `src/state/PlayerContext.tsx`.
Connecting a real source means replacing the demo catalog and stream URLs.

## How the karaoke highlight works

`src/data/catalog.ts` stores each lyric line with `start` and `end` seconds. `src/lib/lyrics.ts`
splits the active line into words and gives each word a slice of the line's duration (longer words
get more time). When a provider supplies real word timestamps, `wordWindows` can return those
instead.

## Project layout

```
src/app/            Expo Router routes ((tabs)/index, search, library, jam, player)
src/components/     Glass, Backdrop, SeekBar, TrackRow, MiniPlayer, Lyrics, QueuePanel, TabBar
src/state/          PlayerContext (audio, queue, lock screen metadata, haptics)
src/data/           Demo catalog, playlists, lyrics
src/lib/            Lyrics timing helpers, time formatting
scripts/            Local build scripts and the icon/cover generator (prepare-assets.mjs)
assets/icon.svg     Source for the app icon; scripts/prepare-assets.mjs renders the PNGs
assets/covers-src/  SVG cover art sources; scripts/prepare-assets.mjs renders 420px JPEGs
.github/workflows/  CI for the unsigned IPA and APK
```

Not affiliated with YouTube, Google or Apple.
