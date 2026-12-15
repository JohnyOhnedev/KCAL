# Builds kcal-debug.apk from the current web app and copies it to the repo root.
# Prerequisites: JDK 17, Android SDK (platform 34, build-tools 34), Gradle 8.7
# at %USERPROFILE%\gradle-8.7 (or on PATH).
$ErrorActionPreference = "Stop"

$jdk = Get-ChildItem "C:\Program Files\Eclipse Adoptium\jdk-*" -ErrorAction SilentlyContinue | Select-Object -First 1
if ($jdk) { $env:JAVA_HOME = $jdk.FullName }
$sdk = Join-Path $env:LOCALAPPDATA "Android\Sdk"
$env:ANDROID_HOME = $sdk
$env:Path = "$env:JAVA_HOME\bin;$sdk\platform-tools;$env:Path"

# Ensure local.properties points at the SDK (machine-local, gitignored)
Set-Content (Join-Path $PSScriptRoot "local.properties") "sdk.dir=$($sdk -replace '\\','\\')" -Encoding ASCII

# Sync latest web build into the APK
& (Join-Path $PSScriptRoot "sync-web.ps1")

# Generate the wrapper on first use, then build
if (-not (Test-Path (Join-Path $PSScriptRoot "gradlew.bat"))) {
    $gradle = Join-Path $env:USERPROFILE "gradle-8.7\bin\gradle.bat"
    if (-not (Test-Path $gradle)) { $gradle = "gradle" }
    & $gradle wrapper --gradle-version 8.7 --project-dir $PSScriptRoot
}
& (Join-Path $PSScriptRoot "gradlew.bat") assembleDebug --no-daemon

$apk = Join-Path $PSScriptRoot "app\build\outputs\apk\debug\app-debug.apk"
if (-not (Test-Path $apk)) { throw "APK not found at $apk" }
$out = Join-Path (Split-Path $PSScriptRoot -Parent) "kcal-debug.apk"
Copy-Item $apk $out -Force
Write-Host "APK ready: $out ($([math]::Round((Get-Item $out).Length/1MB,2)) MB)"
