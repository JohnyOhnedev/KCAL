# KCAL — Kerala Calorie Tracker

A free, mobile-first calorie tracker built for Kerala food. No subscription, no paywalled database, no accounts — everything is stored only on your phone.

## What's inside

- **265 foods from Kerala and the world** with per-serving calories and full macros (protein, carbs, fat, fibre, sugar, sodium): puttu & kadala curry, matta rice, meen mulakittathu, pazham pori, karimeen, duck roast — plus butter chicken, every kind of biryani, ramen, sushi, burritos, burgers, pad thai, bibimbap, desserts, fruits, soups and seafood, each with its native name.
- **Personalised “For tomorrow” coach** — reads what you actually ate (top food, protein %, fibre, sugar, sodium, fried-food count, fruit/greens, water, sleep) and writes a motivation message plus one concrete next-day tip, with achievement/watch badges.
- **Liquid tab bar** — the active pill stretches like liquid between tabs while a droplet arcs across, Apple-style.
- **Flowing wave background** — PSP-XMB-inspired sine ribbons in leaf-green and turmeric drift behind the glass (canvas, 60/120Hz-identical motion, pauses when hidden).
- **Today dashboard** — animated goal ring, five macro bars (protein/carbs/fat/fibre/sugar), a water tracker with a living glass showing **glasses, ml and litres**, a sleep card (bedtime, wake time, quality), and meals grouped by Breakfast / Lunch / Evening / Dinner.
- **Foods browser** — search by name or native script, cuisine chips, portion sizes (½–2 servings), macros on every card, and **"My own food"** — manually add anything with serving, calories, all macros and a category; deletable any time.
- **Progress** — 7-day calorie chart, last-7-nights sleep chart, daily balance with sodium, and gentle insights instead of guilt trips.
- **Dark-first liquid glass** — Apple's Liquid Glass-inspired translucent materials in a deep leaf-green dark theme (light theme available in *You*), specular highlights, drifting colour blobs, spring-physics sheets and tab animations.
- **120Hz / low-end Android friendly** — animations use only transform + opacity, backdrop blur is modest, periodic shine repaints were removed, long food lists use `content-visibility`, and list rendering is single-pass string HTML.

## Run it on your phone

```bash
# from this folder
python -m http.server 8000
```

Then open `http://<your-computer-ip>:8000` on your phone (same Wi-Fi), and use **Add to Home Screen** to install it like an app.

Or just open `index.html` in any browser — it works offline-first with no build step.

## Install on your phone (recommended)

Open **[https://johnyohnedev.github.io/KCAL/](https://johnyohnedev.github.io/KCAL/)** in your phone browser, then **Add to Home Screen** (Chrome: ⋮ menu → *Add to Home screen* / *Install app*). KCAL installs with its own icon and opens full-screen like a native app. Your data stays only on that phone.

A downloadable copy of the app (`kcal-app.zip`) is also attached to the [v1.0.0 release](https://github.com/JohnyOhnedev/KCAL/releases/tag/v1.0.0).

## Notes on accuracy

Values in `data.js` are per typical home serving, compiled from standard Indian food composition ranges adjusted for home recipes (coconut-heavy curries, coconut oil frying, jaggery sweets). Treat them as honest estimates — a home appam varies, like all good appams.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App screens & structure |
| `style.css` | Liquid-glass design system & animations |
| `data.js` | Kerala food database — add your own foods here |
| `app.js` | App logic, localStorage persistence |
| `manifest.webmanifest`, `icon.svg` | Installable PWA metadata |
