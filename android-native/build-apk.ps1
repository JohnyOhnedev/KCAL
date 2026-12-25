# Builds the native KCAL APK and copies it to the workspace root as KCAL-native.apk.
$ErrorActionPreference = "Stop"
Push-Location $PSScriptRoot
try {
    $jdk = Get-ChildItem "C:\Program Files\Eclipse Adoptium\jdk-*" -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($jdk) { $env:JAVA_HOME = $jdk.FullName }
    $sdk = Join-Path $env:LOCALAPPDATA "Android\Sdk"
    $env:ANDROID_HOME = $sdk
    $env:Path = "$env:JAVA_HOME\bin;$sdk\platform-tools;$env:Path"
    Set-Content (Join-Path $PSScriptRoot "local.properties") "sdk.dir=$($sdk -replace '\\','\\')" -Encoding ASCII

    & (Join-Path $PSScriptRoot "gradlew.bat") assembleDebug --no-daemon
    if ($LASTEXITCODE -ne 0) { throw "Gradle build failed (exit $LASTEXITCODE)" }

    $apk = Join-Path $PSScriptRoot "app\build\outputs\apk\debug\app-debug.apk"
    if (-not (Test-Path $apk)) { throw "APK not found at $apk" }
    $out = Join-Path (Split-Path $PSScriptRoot -Parent) "KCAL-native.apk"
    Copy-Item $apk $out -Force
    Write-Host "APK ready: $out ($([math]::Round((Get-Item $out).Length/1MB,2)) MB)"
} finally {
    Pop-Location
}
