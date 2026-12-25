# KCAL — Kerala Calorie Tracker

A free, mobile-first calorie tracker built for Kerala food. No subscription, no paywalled database, no accounts — your data never leaves your phone.

KCAL ships in two builds from one food database: a **native Android app** (Kotlin + Jetpack Compose, the current primary build) and the original **web/PWA app** — plus a legacy WebView APK kept for the web build's barcode lookup.

> **Web/PWA rewrite:** the web app UI and logic now live in **Blood** (`blood/pkg/kcal/*.blood`, compiled to `kcal.wasm` with Blood 0.0.19), rendered by Blood's browser UI host (`host.js` / `window.js` / `render.js`) with a small JS bridge (`main.js`) for localStorage, files, clipboard, haptics, install prompts and network lookups. The food table is bundled as `foods.kcal`, and `kcal-v1` localStorage data remains compatible with older versions.

> **Current version: v2.0.0** (versionCode 16, on `main`) · **Latest published release: [v2.0.0](https://github.com/JohnyOhnedev/KCAL/releases/tag/v2.0.0)** · **1,700 foods** · Android 7.0+ (minSdk 24) · iPhone/iPad via the installable web app

## What's new

- **v2.0.0** — **Rewritten in Blood, mobile-only Midjourney-inspired UI**: the web/PWA app is now compiled from Blood (`blood/pkg/kcal/*.blood`) to `kcal.wasm`, with a dark, animated phone-first interface — calorie ring and macro bars, gradient dish-art food grid, prompt-style search, bottom sheets, toasts, all five themes, and the same `kcal-v1` offline storage. The Android WebView wrapper now serves the Blood bundle over an app-assets HTTPS origin. Version bumped to **2.0.0** (versionCode 16), and the native APK is rebuilt at 2.0.0 with the version read from Gradle so it can't drift again. The web update check now uses the public `KCAL-updates` mirror, matching the native updater. Native UI polish: the floating daily bar now only appears outside Today (so it no longer covers the Today log and coach), over-limit calories turn red with an “over” readout, macro tiles gained a percentage pill and remaining/over caption, and the water card has segmented glasses.
- **v1.6.0** — **iPhone + iPad support and Fibre alerts**: Fibre now shows the same red flashing OVER alert as the other macros when it goes above 28 g (Today and Progress, native and web). The web app is now a full cross-platform app: on iPhone/iPad open it in Safari, tap **Share → Add to Home Screen**, and it runs full-screen like a native app — Apple touch icon, black-translucent status bar, notch/Dynamic Island safe areas, a portrait home-screen manifest, offline service-worker caching, iOS-safe inputs and selects, and an **Install app** card in “You” that walks you through Android Chrome install or iPhone Add to Home Screen. Android keeps the native APK plus the same installable web app. Version bumped to **1.6.0** (versionCode 15).
- **v1.5.4** — **Over-limit macro alerts**: macro tiles and bars flash red and show OVER when Protein, Carbs, Fat or Sugar goes above its recommended limit (Fibre was added in 1.6.0). Works on Today and Progress in both native and web. Version bumped to **1.5.4** (versionCode 14).
- **v1.5.3** — **Faster theme notice**: the theme-change popup is now an in-app notice that fades fast and is replaced at once when you tap another theme, so it never shows a previous theme name. Other toasts cancel the one before them. Version bumped to **1.5.3** (versionCode 13).
- **v1.5.2** — **Weight-based macros in “Your day at a glance”**: “Use recommended” now saves protein (body weight × goal rate), carbs and fat targets from your body profile, not just calories and water. The Today macro tiles, Progress bars, food-sheet percentages and achievements all use these targets. The You planner shows Carbs / day and Fat / day too. Changing the daily goal by hand returns to the default calorie split. Version bumped to **1.5.2** (versionCode 12).
- **v1.5.1** — **Cleaner You tab and smoother motion**: the **Appearance** (themes) card and the **App updates** card now sit at the bottom of the You tab, after Export / Import / Share / Reset. The input fields were rebuilt: the old floating label drew a dark box behind Age, Height, Weight and Target weight, so the label now sits above the box with no box and no cut in the border. Every input field animates on focus (border, fill, label and icon colours, a small lift), theme chips and time-picker chips glide between states, the update card cross-fades its status, and a theme change now fades in softly while the background glow colours move to the new theme. Version bumped to **1.5.1** (versionCode 11).
- **v1.5.0** — **Themes & polish**: five themes in one switch — Obsidian, Midnight, Forest, Ember and a warm light theme, Daylight — saved on the device and applied instantly (native app and web build). Minimal **hover and bloom** effects: tappable surfaces lift slightly and glow with a soft edge bloom on mouse/trackpad hover, with matching hover CSS in the web build. New tools: **Import backup** (merge a previous KCAL backup from a file), **Share today** (send today's summary and meals as text), and a **BMI + healthy weight range** readout in the planner. Version bumped to **1.5.0** (versionCode 10).
- **v1.4.2** — **+42 foods (1,700 total)**, Kerala first: kothu porotta (chicken, beef, egg, veg), Malabar and wheat porotta, beef/mutton chaps, chicken perattu, kozhi mappas, duck mappas, Kottayam meen curry, netholi fry, koonthal roast, kallummakkaya curry, kakka irachi thoran, thala curry, and niche village dishes like koova puzhukku, pacha thenga chammanthi, chakkakuru thoran, kumbilappam-style treats, mutta surka, avalose unda and cherupayar kanji. UI: a one-tap **“Log again”** recent-foods strip on Today, subtle scroll parallax header, and 120Hz-friendly animations — progress bars and chart bars now scale in the draw phase (no per-frame relayout) on both the native app and the web build.
- **v1.4.1** — **+1,090 foods (1,658 total)**: an expanded pantry across Indian breakfasts and regional thalis, biriyanis, Mexican/Latin street food, East & South-East Asian dishes, European classics, Mediterranean & Middle Eastern plates, plus healthy bowls, salads, drinks and desserts, with new **Bakery**, **Salads** and **Grill** categories. Fasting and sleep cards fixed and rebuilt on local Compose state: 12–24h fast-goal chips (12/14/16/18/20/24h) that respond instantly, live timer with time-left and "ends at" time, a native sleep time-picker dialog, 42 achievements, faster screen transitions and nav animation, boot-proofing, and the Biriyani category synced across builds.
- **v1.4.0** — +126 foods (568 total) with new **Biriyani** and **Arabic** categories and more Kerala classics; fast tween screen transitions with no ghosted double-exposed screens; redesigned goal steppers (label on top, big value below, −/+ grouped on the right); static ambient glows and capped stagger animations for smoother scrolling.

## What's inside

- **1,700 foods in 27 categories** with per-serving calories and full macros (protein, carbs, fat, fibre, sugar, sodium): puttu & kadala curry, matta rice, meen mulakittathu, pazham pori, karimeen, duck roast — 44 biriyanis (Thalassery, Kozhikode beef, Hyderabadi, Kolkata, Kacchi, Sindhi…), 36 Arabic dishes (mandhi, madhoodh, kabsa, Al Faham, shawarma…), pan-Indian favourites, butter chicken, ramen, sushi, burritos, burgers, pad thai, bibimbap, birria tacos, mole poblano, xiaolongbao, tonkotsu ramen, paella, moussaka, kebabs and grill plates, healthy bowls, salads, desserts, fruits, soups and seafood, each with its native name.
- **Today dashboard** — eaten/left hero stat, five macro tiles (protein/carbs/fat/fibre/sugar) with % of goal, a water tracker with a living glass showing **glasses, ml and litres** (glass size adjustable), meals grouped by Breakfast / Lunch / Evening / Dinner, and a personalised **"For tomorrow" coach** that reads what you actually ate (top food, protein %, fibre, sugar, sodium, fried-food count, fruit/greens, water, sleep) and writes a motivation message plus one concrete next-day tip.
- **Fasting card** — pick a 12–24h window, live elapsed timer, progress bar with time remaining and the clock time your fast ends, then "End fast & log"; your last fast is always one tap away.
- **Sleep card** — bedtime and wake-up via a native time-picker (steppers in the web build), duration vs your goal, and a 1–5 quality rating (Rough → Deep).
- **Foods browser** — search by name or native script (English or Malayalam), category chips, sorting (default, kcal ↑/↓, protein), favourites, portion chips (½–2 servings), gram weighing with per-100g values, %‑of-goal macros in the detail sheet, and **"My own food"** — manually add or edit anything with serving, grams, calories, all macros and a category; deletable any time.
- **Progress** — 7-day calorie chart, weight trend, last-7-nights sleep chart, daily balance with sodium, gentle insights instead of guilt trips, and **42 achievements** (streaks, protein/water/sleep goals, fast milestones, variety and logging records).
- **You** — Mifflin–St Jeor BMR/TDEE calculator (age, height, weight, target weight) with **cut / maintain / bulk** plans in kcal/day and kg/week plus a target-weight ETA and a **BMI + healthy weight range** readout, recommended water by body weight (35 ml/kg), daily-calorie/sleep/water goals, **Export / Import backup**, **Share today**, and a true-zero reset. The **Appearance** (themes) and **App updates** cards sit at the bottom of this tab. Your data never leaves this phone.
- **Five themes, liquid-glass design** — **Obsidian** (default near-black), **Midnight**, **Forest**, **Ember** and **Daylight** (a warm light theme), each with translucent glass cards, a floating pill tab bar with a slippery sliding droplet indicator (velocity-based stretch/squash) and a live daily mini bar, bundled Manrope typography (no runtime font downloads), and fast shared-axis screen transitions (~300 ms so taps feel instant). The theme is saved on the device and changes with a soft fade.
- **Animated, tactile controls** — every button and chip presses with a springy scale and hover bloom, input fields animate their border, fill, label and icon colours on focus, and progress bars and charts scale in the draw phase so they stay smooth at 120Hz.
- **In-app auto-updater (native)** — checks the public `JohnyOhnedev/KCAL-updates` releases-only mirror (this source repo is private), downloads with progress, verifies the SHA-256 checksum **and** signing certificate, then launches the Android installer. No browser, no manual APK hunting.
- **Barcode lookup (web/WebView builds)** — type or scan a barcode and pull nutrition from Open Food Facts — the one feature that needs the internet (and camera) in the web build.
- **120Hz / low-end Android friendly** — animations use only transform + opacity, the nav indicator moves in the draw phase (no per-frame relayout), ambient glows are static, and list rendering is kept cheap so scrolling stays fluid.

## Get the app on your phone

### Native Android app (recommended)

This repo is **private**, and GitHub Pages for private repos needs a paid plan — so the phone route is the release download (log in to GitHub in your phone browser first):

1. Open the [latest release](https://github.com/JohnyOhnedev/KCAL/releases/latest) on your phone browser.
2. Download **`KCAL-native.apk`** and allow installs from your browser/files when Android asks.
3. Tap to install. It's the same package (`com.johnyohnedev.kcal`) as the old WebView build, so it replaces it — but the native app has its own on-device data store and starts at a true zero.
4. After that, updates arrive **inside the app** (You tab → App updates, at the bottom of the tab): verified download, one tap to install.

### iPhone / iPad (web app installed to the home screen)

The web app is the iOS build — it is one codebase for both Android and iOS.
To use it on an iPhone or iPad:

1. Serve this folder over HTTPS (any static host) — HTTPS is what lets the service worker cache the app for offline use. For a quick same-Wi-Fi test, `python -m http.server 8000` also works, but offline caching needs HTTPS (`localhost` works for desktop testing).
2. Open the link in **Safari** on the iPhone/iPad.
3. Tap **Share (□↑) → Add to Home Screen → Add**.

KCAL then opens full-screen from its icons with no browser chrome, respects the notch and home bar, and keeps working offline after the first load. On iPhone, the home-screen app has its own storage from Safari: use **Export my data** in Safari and **Import backup** inside the home-screen app to move your log across.

### Web app (no install)

```bash
# from this folder
python -m http.server 8000
```

Then open `http://<your-computer-ip>:8000` on your phone (same Wi-Fi) and use **Add to Home Screen** to install it like an app. The Blood/Wasm bundle uses ES modules and `fetch`, so it must be served over HTTP (opening `index.html` directly via `file://` will not work). It works offline-first with no build step, and everything is stored only on that phone (`localStorage`). On Android, Chrome offers a one-tap **Install** prompt from the “You” tab; on iPhone, the same card shows the exact Safari steps.

## Build from source

**Native Android app** (current build, v2.0.0) — prerequisites: JDK 17 + Android SDK 34.

```powershell
cd android-native
powershell -File .\build-apk.ps1
# or: .\gradlew.bat assembleDebug
# APK: app\build\outputs\apk\debug\app-debug.apk, copied to ..\KCAL-native.apk
```

After editing the food database, regenerate the native list (`data.js` is the single source of truth):

```bash
python android-native/tools/generate_foods.py
```

The expanded pantry (+1,132 foods) is generated into the marked block at the end of `data.js` by `android-native/tools/expand_foods.py` (with drop-in packs in `android-native/tools/packs/`); `tools/check_packs.py` validates it against the hand-curated core before you expand and regenerate:

```bash
python android-native/tools/check_packs.py   # validate against the core database
python android-native/tools/expand_foods.py  # regenerate the expanded block in data.js
python android-native/tools/generate_foods.py
```

**Web app** — no build step: serve this folder (above) or open `index.html`.

**Legacy WebView APK** (`android/`, v1.1.1) — a thin native shell around the web build; see `android/README.md`. Run `sync-web.ps1` after changing the web files, then rebuild.

## Repository layout

| Path | Purpose |
| --- | --- |
| `index.html`, `style.css`, `app.js` | Cross-platform web/PWA app (Android + iOS home-screen app) — screens, glass design system, and logic (also the WebView build's source) |
| `sw.js`, `manifest.webmanifest`, `icons/`, `apple-touch-icon.png` | Offline shell, install metadata, Android/iOS app icons |
| `data.js` | Food database — **1,700 foods** (568 hand-curated core + 1,132 generated expanded pantry), the single source of truth for every build; add your own foods here |
| `android-native/` | Native Kotlin + Jetpack Compose app (current primary build) — `MainActivity.kt` (Today/Foods/Progress/You, fasting, sleep), `FoodsScreen.kt`, `ProgressScreen.kt`, `YouScreen.kt`, `Theme.kt` (five palettes, animated fields, buttons and cards), `Store.kt` (on-device persistence), `UpdateManager.kt`, generated `Foods.kt` |
| `android/` | Legacy WebView wrapper (v1.1.1) around the web build |
| `KCAL-native.apk`, `KCAL.apk` | Prebuilt APKs at the repo root |
| `manifest.webmanifest`, `icon.svg` | Installable PWA metadata |

## Notes on accuracy

Values in `data.js` are per typical home serving, compiled from standard Indian food composition ranges (IFCT-style) adjusted for home recipes (coconut-heavy curries, coconut oil frying, jaggery sweets). Expanded-pantry entries are estimated from per-100g nutrition profiles scaled to the serving weight. Treat them as honest estimates — a home appam varies, like all good appams, easily ±15% by oil and portion. Weigh food in grams for the closest tracking.

## Privacy

No accounts, no tracking, no ads. The native app stores everything on-device (SharedPreferences/JSON); the web app uses `localStorage`. The only network calls are the native app's verified update check and, in the web build, barcode lookups against Open Food Facts.
