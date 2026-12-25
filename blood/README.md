# KCAL in Blood

The web/PWA app (`kcal.wasm` at the repo root) is written in [Blood](https://blood-lang.org/) (0.0.19), compiling to `wasm32-unknown-unknown` and rendered by Blood's browser UI host.

## Layout

- `pkg/kcal/app.blood` — `App`, message routing, host polling/flushing, update & barcode handlers
- `pkg/kcal/frame.blood` — exported Wasm surface entry points (`open_surface`, `step_surface`, `edit_surface`, `read_surface_*`)
- `pkg/kcal/host.blood` — `extern service Host` bridge to `env.host_*` JS imports
- `pkg/kcal/state.blood`, `store.blood`, `data.blood`, `util.blood` — domain state, JSON persistence (`kcal-v1`), 1,700-food parser, helpers
- `pkg/kcal/theme.blood`, `ui_common.blood`, `ui_root.blood`, `ui_today.blood`, `ui_foods.blood`, `ui_progress.blood`, `ui_you.blood`, `ui_modals.blood` — mobile-only Midjourney-inspired UI
- `pkg/kcal/foods.kcal` — bundled food table (also copied to the repo root for the browser)

## Rebuilding

Build against a Blood 0.0.19 workspace whose `std` and `pkg/ui` come from the Blood distribution (the `blood-src` sparse tree used for this build):

```powershell
# From the Blood workspace root, with this package at pkg/kcal
$env:BLOOD_STD_STORE = '0'
blood --db db load .
blood --db db check kcal --all-errors
blood --db db build kcal --cdylib --target wasm32-unknown-unknown -o kcal.wasm
```

Copy the resulting `kcal.wasm` (and `pkg/kcal/foods.kcal`) to the repository root. The JS host (`main.js`, `host.js`, `window.js`, `render.js`, …) expects `kcal.wasm` and `foods.kcal` beside `index.html`.
