# KCAL Native (testing build)

A from-scratch **native Android app in Kotlin + Jetpack Compose** — no
WebView, no HTML. This folder is a local testing build and is intentionally
**not pushed to GitHub**.

## What's inside

- `MainActivity.kt` — all screens (Today, Foods, Progress, You), dialogs,
  planner, fasting, sleep, water, achievements, update checker
- `Store.kt` — models + persistence (SharedPreferences/JSON, on-device only)
- `Foods.kt` — generated from the web app's `data.js` (442 foods) via
  `tools/generate_foods.py` — regenerate after editing `data.js`

## Build

Prerequisites: JDK 17 + Android SDK 34 (already installed on this PC).

```powershell
cd android-native
.\gradlew.bat assembleDebug
```

APK output: `app\build\outputs\apk\debug\app-debug.apk`
(a copy is placed at the workspace root as `KCAL-native.apk` for testing).

## Test on phone

Enable developer options → USB debugging (or just transfer the APK and
allow installs from Files/browser), then install `KCAL-native.apk`.
Package: `com.johnyohnedev.kcal` v1.0.0 — note this is the *same package*
as the WebView build, so installing it over the old app replaces it
(different data store: native data starts fresh).
