# Shubho Bibaho — Royal Bilingual Digital Wedding Invitation

A modern, royal **Ivory / Cream & Antique Gold** Hindu wedding invitation website built with **React, Vite, Tailwind CSS, and Framer Motion**—featuring full **English & Bengali (`বাংলা`)** bilingual support, scroll-driven storytelling, and tactile interactive reveals. No login, account, or backend is required to share or view it.

Currently customized for **Sukanya Maji (`সুকন্যা মাঝি`) & Tufan De (`তুফান দে`)** · **Monday, 1 March 2027** (`১৭ই ফাল্গুন, ১৪৩৩ বঙ্গাব্দ`) · **Deshbandhu Bhaban, Durgapur**.

---

## Highlights & Interactive Flow

1. **Tap/Click-to-Flip Card (`OpeningGate.jsx`)** — Ornate ivory-and-gold invitation cover that flips smoothly in 3D to reveal the inner envelope flap.
2. **Wax-Seal Unlock (`OpeningGate.jsx`)** — Tapping the embossed **`S & T` / `সু ও তু`** crimson-and-gold wax seal breaks it with a golden sparkle burst and reveals the closed royal silk curtains.
3. **Scroll-Driven Silk Curtains + Animated Lord Ganesha Mandala (`ScrollCurtainHero.jsx`, `AnimatedGaneshaReveal.jsx`)** — Scrolling down parts the pleated silk curtains in real time (scrolling up closes them again). Mid-scroll, a transparent **self-drawing antique-bronze-gold Lord Ganesha sacred mandala** appears with counter-rotating lotus halo rings before crossfading into the sunlit palace Hero.
4. **Family Invitation & Blessings** — Sacred Sanskrit/Bengali verse, warm invitation message, and both couple names with their parents' names underneath.
5. **Bride & Groom Introductions** — Balanced arched portrait cards with city (`Bankura` / `Durgapur`), parents, and brief bios.
6. **Our Love Story** — Alternating scroll-triggered timeline with gold thread and heart medallions.
7. **Gold-Foil Scratch Card → Unlocks Live Countdown (`ScratchDateReveal.jsx`)** — An interactive HTML5 canvas scratch foil keeps the wedding date badge and live ticking countdown (`Days / Hours / Minutes / Seconds`) **locked** until scratched (includes a one-tap accessibility fallback, reset foil option, **Google Calendar** link, and **`.ics` download**).
8. **Photo Gallery with Full-Screen Lightbox (`GallerySection.jsx`)** — Hanging Polaroid-style photo cards with `object-top` framing and a keyboard-navigable lightbox modal (`Escape`, `ArrowLeft`, `ArrowRight`).
9. **Interactive Folded Royal Scroll Event Cards (`EventsSection.jsx`)** — All 4 ceremonies arranged in strict ascending chronological order in a **3 + 1 desktop layout** (stacked cleanly on mobile):
   - **Row 1:** `01 Mehendi` · `02 Sangeet` · `03 Haldi` *(highlighted in warm marigold with explicit Yellow, Marigold & White dress code)*
   - **Row 2:** `04 Wedding` (`Subho Bibaho`) — centered cleanly beneath `02 Sangeet`
   - All scrolls start **folded with dates hidden**; clicking smoothly unrolls the parchment with explicit date, time, venue, dress code, Google Maps link, Google Calendar link, and `.ics` download.
   - **Smart collision-free layout:** On desktop, opening `02 Sangeet` smoothly slides `04 Wedding` down (while opening `01 Mehendi` or `03 Haldi` leaves it undisturbed with zero overlap), measured dynamically via `ResizeObserver`.
10. **Venue & Tappable Map Card (`VenueSection.jsx`)** — Split 2-column heirloom card featuring **Deshbandhu Bhaban**. Tapping anywhere on the image or button opens Google Maps directly.
11. **Full Bilingual Switcher (`LanguageToggle.jsx`)** — Instant **EN | বাংলা** toggle floating at the top-right throughout the entire experience, including localized Bengali numerals (`০১`–`০৫`, countdown digits, and gallery counters).

---

## Single Source of Truth: Edit Everything in One File

All text, names, parents, dates, venues, dress codes, Google Maps links, image paths, and translations live in:

```text
src/data/weddingConfig.js
```

Edit any `{ en: '...', bn: '...' }` entry, save the file, and **both English and Bengali views update automatically** across the entire website (opening card, wax seal monogram, hero, blessings, couple cards, scratch card, countdown timer target `isoStart` / `isoEnd`, calendar exports, events, venue, footer, and page `<title>`).

---

## Managing Images (`public/` vs. `dist/`)

- **Always add, replace, or delete images inside `public/images/`** — this is the source folder Vite reads during development and copies into `dist/` during builds.
- **Never edit `dist/` directly** — it is auto-generated whenever you run `npm run build`.

### Current Active Images

| File Path | Where It Is Used |
| --- | --- |
| `public/images/hero-arch.jpg` | Hero sunlit marble palace arch backdrop |
| `public/images/venue-deshbandhu.jpg` | Venue card (tappable Google Maps preview) |
| `public/images/biye/tom1.jpeg` | Groom portrait (`#couple`) |
| `public/images/biye/suku3.jpeg` | Bride portrait (`#couple`) |
| `public/images/biye/both1.jpeg` | Gallery photo 1 (*Sukanya & Tufan*) |
| `public/images/biye/suku1.jpeg` | Gallery photo 2 (*Haldi Vibes*) |
| `public/images/biye/tom2.jpeg` | Gallery photo 3 (*The Groom*) |
| `public/images/biye/suku2.jpeg` | Gallery photo 4 (*Mehendi Vibes*) |

---

## Project Structure

```text
wedding_card/
├── index.html                        # Google Fonts & HTML shell
├── package.json
├── vite.config.js
├── public/
│   └── images/                       # Source images copied into dist/ on build
│       ├── hero-arch.jpg
│       ├── venue-deshbandhu.jpg
│       └── biye/
│           ├── both1.jpeg
│           ├── suku2.jpeg
│           ├── suku8.jpg
│           ├── suku9.jpg
│           ├── tom1.jpeg
│           └── tom2.jpeg
└── src/
    ├── main.jsx
    ├── index.css                     # Ivory & gold palette tokens, fonts, 3D helpers
    ├── App.jsx                       # Main storytelling composition & scroll progress
    ├── data/
    │   └── weddingConfig.js          # Single bilingual config file
    ├── utils/
    │   └── helpers.js                # i18n lookup, Bengali numerals, Google/ICS calendar helpers
    └── components/
        ├── OpeningGate.jsx           # 3D flip card & crimson-gold wax seal
        ├── ScrollCurtainHero.jsx     # Scroll-driven pleated silk curtains + Hero
        ├── AnimatedGaneshaReveal.jsx # Scroll-drawn gold SVG Lord Ganesha mandala
        ├── ScratchDateReveal.jsx     # Gold-foil HTML5 scratch card & locked countdown
        ├── GallerySection.jsx        # Hanging Polaroid gallery & Lightbox modal
        ├── EventsSection.jsx         # 3+2 folded/unrolling royal scrolls with smart push
        ├── VenueSection.jsx          # Split 2-column tappable Google Maps card
        ├── LanguageToggle.jsx        # EN | বাংলা switcher pill
        ├── PetalField.jsx            # Ambient floating rose & marigold petals
        └── Ornaments.jsx             # Reusable lotus, Ganesha crest, filigree & dividers
```

---

## Tech Stack & Typography

- **Core:** React 19, Vite 6, Tailwind CSS 4 (`@tailwindcss/vite`), Framer Motion 12, Lucide React
- **English Fonts:** `Cormorant Garamond`, `Playfair Display`, `Great Vibes`, `Jost`
- **Bengali Fonts:** `Noto Serif Bengali`, `Hind Siliguri`

---

## Local Development

```bash
# Install dependencies
npm install

# Start local dev server (default: http://localhost:5173)
npm run dev

# Build production bundle into dist/
npm run build

# Preview production bundle locally
npm run preview
```

---

## Deploying Free (No Backend Needed)

Run `npm run build` and deploy the generated **`dist/`** folder to any static host:
- **Vercel:** Import the repo or run `npx vercel` (build command: `npm run build`, output directory: `dist`).
- **Netlify:** Drag and drop `dist/` onto Netlify Drop, or connect the repo with output directory `dist`.
- **GitHub Pages:** Publish the `dist/` build via GitHub Actions or `gh-pages` (set `base` in `vite.config.js` if hosting under a subpath).
