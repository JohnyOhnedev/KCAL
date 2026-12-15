# KCAL — Android APK

KCAL ships as a lightweight native shell (`MainActivity` + `WebView`) around
the exact same web app that lives in the repo root, so the APK and the web
build never drift apart. Package: `com.johnyohnedev.kcal`, minSdk 24,
targetSdk 34. The WebView has DOM storage enabled, so all tracking data
(drinks, foods, sleep, fasting, planner) persists on the phone like the
web app's localStorage.

## Build it yourself

Prerequisites: JDK 17 and the Android SDK (platform 34 + build-tools 34).

```powershell
# 1. Sync the current web build into the APK assets
powershell -File .\sync-web.ps1

# 2. Build (first run creates the Gradle wrapper files)
.\gradlew.bat assembleDebug
# APK: app/build/outputs/apk/debug/app-debug.apk
```

Release builds: `assembleRelease` (unsigned until a keystore is configured
in `app/build.gradle`).

The downloadable `kcal-debug.apk` attached to each GitHub release is a
debug-signed build — fine for sideloading on your own phone; Android will
ask you to allow installs from the browser/file manager once.

## Notes

- Permissions: Internet + network state (barcode lookups, Open Food Facts)
  and Camera (barcode scanning, granted through the WebView).
- Keeping the web app in sync is the only maintenance step: run
  `sync-web.ps1` after changing anything in the repo root, then rebuild.
