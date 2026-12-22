# Moshe's Digital Instruments

![Moshe's Digital Instruments — six instruments synthesized live in the browser](public/og/home.png)

Six instruments, synthesized note by note in your browser. No samples, no installs, no plugins — just the Web Audio API and the physics of each instrument.

**▶ Play now: [digital-instruments.quentin.software](https://digital-instruments.quentin.software/)**

| | | |
|---|---|---|
| [![Steelpan](public/og/steelpan.png)](https://digital-instruments.quentin.software/steelpan/) | [![Theremin](public/og/theremin.png)](https://digital-instruments.quentin.software/theremin/) | [![Kalimba](public/og/kalimba.png)](https://digital-instruments.quentin.software/kalimba/) |
| **[No. 01 — Steelpan](https://digital-instruments.quentin.software/steelpan/)**<br>Strike 25 chrome pads in the authentic circle-of-fifths layout. | **[No. 02 — Theremin "Aetherwave"](https://digital-instruments.quentin.software/theremin/)**<br>Play without touching — hover, or tilt and shake your phone. | **[No. 03 — Kalimba](https://digital-instruments.quentin.software/kalimba/)**<br>Tap or sweep 17 steel tines; read real kalimba number tabs. |
| [![Glass Harp](public/og/glass-harp.png)](https://digital-instruments.quentin.software/glass-harp/) | [![Lever Harp](public/og/harp.png)](https://digital-instruments.quentin.software/harp/) | [![Subtractive Synth](public/og/subtractive-synth.png)](https://digital-instruments.quentin.software/subtractive-synth/) |
| **[No. 04 — Glass Harp](https://digital-instruments.quentin.software/glass-harp/)**<br>Circle a rim to make a glass sing; faster is louder, many fingers make chords. | **[No. 05 — Lever Harp](https://digital-instruments.quentin.software/harp/)**<br>Pluck or drag for glissandos; sharping levers flip themselves for each song. | **[No. 06 — Subtractive Synth](https://digital-instruments.quentin.software/subtractive-synth/)**<br>Carve a raw oscillator with a filter, envelope and reverb, and watch it on a live oscilloscope and spectrum. |

## The instruments

| | How you play | How it sounds |
|---|---|---|
| **Steelpan** | Click, tap or a piano-style keyboard | Seven additive partials — a hand-detuned octave and twelfth — over a band-passed noise strike |
| **Theremin** | Hover for pitch and volume; on phones, roll / tilt / shake (gyroscope + accelerometer) | Two crossfaded oscillators, a vibrato LFO and portamento glide, with a live oscilloscope |
| **Kalimba** | Tap or sweep tines; keys `1`–`7`, `Q`–`U`, `A S D` | Clamped-tine cantilever modes at 1 : 6.27 : 17.55, a thumb click and a wooden-box resonance |
| **Glass Harp** | Press and circle a rim (speed = loudness), multi-touch chords, or hold keys | Glass bending modes with a detuned twin for shimmer, plus band-passed friction noise |
| **Lever Harp** | Pluck, drag across to strum, keys `1`–`7`, `Q`–`U`, `I`; `Shift`+key flips a lever | Karplus–Strong plucked strings with a soundboard resonance; E♭ tuning with sharping levers |
| **Subtractive Synth** | Tap or hold keys for chords; `A`–`K` white keys, `W E T Y U` black keys, `Z` / `X` octave | One oscillator per note through a lowpass filter and ADSR envelope, then a convolver reverb, with a live oscilloscope and spectrum |

## Recording

Every instrument has a **Record a take** card: record, play it back, and download it as a Standard MIDI File (format 0, 480 ticks per quarter at 120 BPM, with the General MIDI steel drums, kalimba or harp sound where one fits). The theremin is saved as one held note with pitch bend (±18 semitones, set in the file) and volume as expression. Takes are capped at 5 minutes or 20,000 events, stay in the tab, and are never uploaded.

## Learning songs

The subtractive synth has no songs: its page is a written explanation of how a synth makes sound, played as you read.

- 🎵 **Twenty-one public-domain songs** — Twinkle Twinkle, Mary Had a Little Lamb, Ode to Joy, When the Saints Go Marching In, Amazing Grace, Oh! Susanna, Greensleeves, Scarborough Fair, Londonderry Air (Danny Boy), Jingle Bells, Silent Night, We Wish You a Merry Christmas, Auld Lang Syne, Happy Birthday, Frère Jacques, Joy to the World, The First Noel, Good King Wenceslas, Angels We Have Heard on High, Away in a Manger and God Rest Ye Merry, Gentlemen.
- ▶ **Listen** plays the tune; ◎ **Play Along** lights the next pad, tine, glass or string (or sweeps a target across the theremin and scores how long you stay on pitch).
- 🔗 **A page for a song on every instrument that can play it** — `/kalimba/ode-to-joy/` opens the kalimba with the song ready, followed by a written lesson with every note in that instrument's notation (kalimba tabs, flats on the pan, lever settings on the harp). The last six carols have no pages of their own (`ownPage: false` in `songs.ts`) and open from links like `/kalimba/?song=joy-to-the-world`. Old `?song=` links still work.
- Each instrument only offers songs it can really play: the C-major kalimba explains which ones need sharps or flats. The harp sets its levers for each song's key and flips them mid-song when a melody needs it (Greensleeves uses both G and G♯).

Every melody was transcribed, then independently re-derived note by note by a second pass that corrected errors before they shipped. The last six were set from the Open Hymnal Project's public-domain scores and checked against a second source.

## Offline

The site is installable and works without a connection after the first visit. `src/offline/integration.mjs` writes `sw.js` at the end of every build with the list of files to keep: the home page, every instrument, scripts, styles, fonts and icons (no social cards). Song pages are kept as they are visited; one that was never visited opens offline as its instrument with the song loaded. Pages always come from the network when there is one. The worker is not registered by `npm run dev`; use `npm run build && npm run preview`.

## Development

Requires Node.js 22.12 or newer (`.nvmrc` pins 24).

```bash
npm install
npm run dev        # http://localhost:4321/digital-instruments/ (BASE_PATH=/ serves it at the root)
npm run check      # strict TypeScript + Astro diagnostics
npm test           # Vitest unit tests
npm run build      # static site in dist/
npm run icons      # regenerate favicons, app icons and social cards
```

### Project layout

```
src/
  data/        songs.ts (shared songbook) · instruments.ts (catalogue, structured data) · availability.ts (which songs fit which instrument) · song-pages.ts (song pages: notation, copy, JSON-LD)
  lib/         music.ts · keyboard.ts · steelpan-layout.ts · theremin-field.ts · kalimba-layout.ts · glass-layout.ts · harp.ts (levers + geometry) · synth.ts (patches + keyboard) · take.ts (recording a take) · midi.ts (MIDI file writer) · audio.ts · site.ts
  scripts/     one engine per instrument · shared/guide-player.ts (Listen / Play Along) · shared/recorder-ui.ts (Record a take) · shared/song-ui.ts
  instruments/ one component per instrument: its header, stage, coach, songs and settings
  components/  SiteNav · CoachBand · SongLibrary · SettingsCard · SongSheet (the written lesson) · InstrumentFooter
  layouts/     Base.astro — SEO, Open Graph, Twitter cards, JSON-LD, icons · InstrumentPage.astro — shared instrument page shell
  pages/       index · <instrument>/index · <instrument>/[song] · llms.txt · 404
  styles/      instrument.css (shared shell + panel, themed by tokens) · one stylesheet per instrument
scripts/       generate-images.mjs — renders every icon and social card (including one per song page) from the same layout code
tests/         note math, songbook, layouts, availability and harp lever logic
```

### Adding an instrument

1. Add its layout/logic to `src/lib/` and its slug to `SongInstrumentSlug` and `canPlay` in `src/data/availability.ts`.
2. Add catalogue metadata to `src/data/instruments.ts`.
3. Write an engine in `src/scripts/` and call `mountGuide(slug, host, copy)` — the `GuideHost` only needs `unlock`, `perform` and `showTarget`.
4. Create `src/instruments/<Name>.astro` (header, stage, `CoachBand`, `SongLibrary`, `SettingsCard`) and a stylesheet that sets the shared colour tokens, then `src/pages/<slug>/index.astro` and `[song].astro` that wrap it in `InstrumentPage`. Add its lesson copy to `COPY` in `src/data/song-pages.ts`.
5. Draw its favicon and card in `scripts/generate-images.mjs`, then `npm run icons`.

### SEO and sharing

- **72 song pages** that search engines can read without JavaScript, each with its own title, description, canonical URL and 1200×630 card (`public/og/songs/`). Song links are plain `<a>` tags, in the footer of every instrument page and in the home page songbook.
- Open Graph and Twitter cards on every page; schema.org JSON-LD (`WebSite`, `ItemList`, `WebApplication`, `LearningResource` + `MusicComposition`, `BreadcrumbList`).
- A sitemap with `lastmod` (taken from the last commit), `robots.txt`, and [`/llms.txt`](https://digital-instruments.quentin.software/llms.txt) for AI assistants.
- Per-instrument SVG favicons, PNG/ICO fallbacks, an Apple touch icon and an installable web manifest with shortcuts to each instrument.

### Deployment

The canonical site is https://digital-instruments.quentin.software/, deployed by Vercel from `main`. GitHub Pages serves a copy at https://moshejs.github.io/digital-instruments/ whose canonical tags point at it.

Pushing to `main` also runs `.github/workflows/deploy.yml`: type-check → test → build → deploy to GitHub Pages. Pull requests run the same checks without deploying.

## License

[MIT](LICENSE) © 2026 Moshe Malka. All melodies are in the public domain.

The subtractive synth and its explainer were first published as [moshejs/subtractive-synth](https://github.com/moshejs/subtractive-synth), Exhibit 02 of The Lab, under the same MIT licence and copyright holder.
