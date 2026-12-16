# Salom · Shalom — Uzbek ↔ Hebrew Language Teacher (PWA)

A zero-cost, mobile-first Duolingo-style web app (PWA) designed for:
- **Hebrew or English speakers** learning **Uzbek** (with instant Latin ↔ Cyrillic toggle)
- **Uzbek speakers living in Israel** learning **Hebrew** (with gradual Niqqud vowel fade-out + Print/Cursive letter tracing)

## Features
- **3 Active Courses in One App** (progress saved separately per course on-device):
  - Learn Uzbek (Hebrew RTL interface)
  - Learn Uzbek (English interface)
  - Learn Hebrew (Uzbek Latin or Cyrillic interface)
- **Progressive Letter Unlocking (4 Stages)**: Learn a few letters at a time with animated stroke-order tracing, sound matching, and real words built *strictly* from unlocked letters.
- **Interactive Letter Tracing Canvas**: Touch & mouse tracing with animated stroke preview, supporting **Hebrew Print (דפוס) & Cursive (כתב יד)** and **Uzbek Latin & Cyrillic**.
- **6 Real-Life Units (19 Lessons per Direction)**:
  1. First Letters & First Words (4 progressive stages)
  2. Greetings & Everyday Politeness
  3. Numbers, Prices & Needs
  4. At the Supermarket (בסופרמרקט / Supermarketda)
  5. At the Pharmacy (בבית מרקחת / Dorixonada)
  6. At the Post Office (בדואר / Pochtada)
- **Pre-Generated Neural Voice Audio + 0.7× Slow Playback**: Works reliably on iOS Safari, Android Chrome, and Desktop with $0 ongoing API costs.
- **Hybrid Speaking Practice**: Live browser Speech Recognition (`he-IL` / `uz-UZ`) where supported + universal **Record & Compare** (`Native → Mine`) on every phone.
- **Israel Daily Pocket Phrasebook**: Searchable quick phrases + full-screen **"Show Big Card"** mode + Spaced Repetition review for tricky words.

## Running Locally
Start a local static server bound strictly to localhost:
```bash
python3 -m http.server 8080 --bind 127.0.0.1
```
Then open `http://127.0.0.1:8080` in your browser!

## Regenerating / Adding Neural Audio
If you add new words or phrases to `js/data/lexicon.js`, regenerate pre-recorded neural MP3s with:
```bash
python3 -m pip install edge-tts
python3 scripts/generate_audio.py
```

## Verifying Curriculum & Security
```bash
python3 scripts/verify_curriculum.py
```

## Deployment & Security Headers
Because this is a static PWA with zero runtime backend, you can deploy the folder directly to **GitHub Pages**, **Cloudflare Pages**, **Netlify**, or **Vercel** for free and open the link on any phone (*Add to Home Screen* for an app-like experience).

When deploying, configure these recommended HTTP response headers:
- `X-Frame-Options: DENY`
- `Content-Security-Policy: frame-ancestors 'none'`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: no-referrer`
- `Permissions-Policy: camera=(), geolocation=(), microphone=(self)`
