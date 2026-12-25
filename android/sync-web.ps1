# Copies the web app (repo root) into the APK assets, stripping cache-bust
# query strings (?v=N) which don't apply to file:// assets.
$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
$dst = Join-Path $PSScriptRoot "app\src\main\assets\www"
New-Item -ItemType Directory -Force -Path $dst | Out-Null
foreach ($f in @(
    "style.css", "main.js", "host.js", "window.js", "render.js", "abi.js", "editor.js", "trap.js",
    "ui.wgsl", "kcal.wasm", "foods.kcal", "manifest.webmanifest", "icon.svg", "sw.js", "apple-touch-icon.png"
)) {
    Copy-Item (Join-Path $root $f) (Join-Path $dst $f) -Force
}
$iconsDst = Join-Path $dst "icons"
if (Test-Path $iconsDst) { Remove-Item $iconsDst -Recurse -Force }
Copy-Item (Join-Path $root "icons") $iconsDst -Recurse -Force
$html = Get-Content (Join-Path $root "index.html") -Raw -Encoding UTF8
$html = $html -replace '\?v=\d+', ''
Set-Content (Join-Path $dst "index.html") $html -Encoding UTF8
Write-Host "Web assets synced to $dst"
