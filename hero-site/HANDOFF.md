# Octo hero site: handoff

Read this first. It explains what this folder is, how it is built, and what
has already been decided, so UI work can carry on from here.

## Where this sits

`hero-site/` is its own project inside `~/Documents/OCTOwebsite`. The rest of
that folder is a **different** Octo site ("version 2, orbit layout": plain
HTML/CSS/JS, its own `AGENTS.md`, no build step). Work only inside
`hero-site/`. Don't edit, move or restyle anything outside it. The
"no framework, no build step" rule in the parent `AGENTS.md` is about that
site, not this one.

It was first built in the Hey ACKO app repo (`site/` on the
`claude/character-hero-website-d5912e` branch) and copied here.

## What it is

A one-page, scroll-through character site for **Octo**, the fuzzy purple
octopus who is the AI insurance assistant in the ACKO app. The brief:

- Character intro hero, with Octo as the centre of attraction.
- Minimalist. **No purple in the UI**; Octo is the only colour on the page.
- The feel of Tolan / Muse character sites (soft, warm, character-first,
  scroll-driven story), without copying their assets, layout or copy.
- Motion in the style of free 21st.dev / Skiper UI components, written
  here rather than pulled from those libraries. Copying code from 21st.dev
  now needs an account.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/ — opens with a double-click, no server
```

Stack: React 18, Vite 6, Tailwind CSS 4 (`@tailwindcss/vite`), Motion
(`motion/react`) for all animation, TypeScript.

## Look and feel

Tokens live in `src/index.css` under `@theme`:

| Token | Value | Use |
|---|---|---|
| `paper` | `#f5f2ec` | page background (warm off-white) |
| `paper-2` | `#ece8e0` | secondary surface |
| `ink` | `#151413` | text, dark buttons, dark section |
| `muted` | `#77726a` | secondary text |
| `line` | ink at 9% | hairlines, borders |

- Type: **Euclid Circular B** (the app's font, bundled in `octo-assets/fonts`)
  for everything; **Instrument Serif italic** (Google Fonts) for one or two
  accent words per heading, e.g. "The friend who *gets insurance.*"
- Light film grain over everything (`.grain` in `index.css`).
- Rounded pills and big radii (28–40px), soft white glows behind Octo,
  soft drop shadows under him. Only accent colour: a tiny green "live" dot.
- `prefers-reduced-motion` turns animation off.

## Page, top to bottom (`src/App.tsx`)

| Section | File | What it does |
|---|---|---|
| Nav | `sections/Nav.tsx` | Floating pill nav; gets a frosted background after 40px of scroll. Logo is the animated `octo-320.webp`. |
| Hero | `sections/Hero.tsx` | Octo floats in the centre in front of a giant faint serif "octo" wordmark. He leans toward the cursor (springs). Tapping him cycles 7 moods (`moods` array: clip + speech-bubble line). Shows the small `octo-still.png` until the 3.8 MB talk clip loads, then preloads the other moods. Headline, sub line, two magnetic pill buttons. |
| Film | `sections/Film.tsx` | The story video (`public/video/octo-story.mp4`, 30 s, 1080p, a guy on a sofa with Octo on his shoulder). Starts as a rounded card at 72% scale and opens to full width as it scrolls in. Muted autoplay only while on screen, loops, with a "Sound on" toggle with animated bars. |
| Statement | `sections/Statement.tsx` | One big paragraph whose words light up as you scroll (`ScrollText`; words starting with `_` are set in the italic serif). |
| Story | `sections/Story.tsx` | 400vh section: Octo pinned in the middle while four reasons swap (Understands, Explains, Advocates, Remembers), each with a costume clip, plus a progress list on the right. |
| Moods | `sections/Moods.tsx` | "Eight arms. *A lot of moods.*" Two rows of mood cards scrolling sideways in opposite directions (`Marquee`), pausing on hover. |
| Languages | `sections/Languages.tsx` | Dark rounded card. Cycles the greeting in English, Hindi, Malayalam, Tamil, Kannada and Hinglish, with clickable language pills and Octo talking. |
| Promises | `sections/Promises.tsx` | "Cute, *but honest.*" A four-card grid. |
| Outro | `sections/Outro.tsx` | "Say hey *to Octo.*" with a napping Octo rising as you reach the end, then a small footer with an AI disclaimer. |

Reusable pieces in `src/components/`: `BlurText` (words rise out of a
blur), `Magnetic` + `PillButton` (lean toward the cursor), `Marquee`,
`ScrollText`.

## Assets

- `octo-assets/` is a copy of only the files the site uses from the Hey ACKO
  app's `assets/` folder. The `@assets` alias in `vite.config.ts` and
  `tsconfig.json` points here. The full set (more moments and costumes,
  `KOKO.glb`) is in the app repo under `assets/character/`.
- Clips are 512px animated WebPs with transparency, 1.2–2.9 MB each
  (talk: 3.8 MB). `src/clips.ts` is the index: add a clip there to use it.
- `public/video/` holds the film and its poster frame (taken at 15 s).

## Content rules

The copy only claims what Octo really does. His voice instructions in the
app (`lib/listening/gemini_voice_guide.dart`) say he: is an AI and says so,
never invents prices, dates or cover, never rushes or uses fake urgency,
acts only with the user's approval, checks safety first after an accident,
covers car insurance first and health when asked, and speaks Indian
English, Hindi, Malayalam, Tamil, Kannada and Hinglish. Keep new copy within
that. Don't add made-up user numbers, ratings or testimonials.

## Already tried and decided

- **3D model section** ("Go on, spin him", three.js with `KOKO.glb`): removed
  at the user's request. three.js is no longer a dependency.
- **A round of extra 21st.dev-style sections** was built, then rolled back
  because the user didn't like them. Don't bring them back unasked:
  a costume image accordion ("He dresses for the occasion"), a scroll-speed
  italic text band with number counters (8 arms / 6 languages / 1 question /
  0 jargon), stacking promise cards, a draggable sticker pile ("Take a few"),
  a giant cursor-proximity "octo" footer wordmark, scrambling labels and a
  custom labelled cursor.
- **Build that opens without a server**: `vite.config.ts` uses `base: './'`,
  one IIFE bundle (`format: 'iife'`), a small plugin that swaps
  `type="module"` for `defer`, and `renderBuiltUrl` writing asset URLs as
  plain `./assets/…` paths. Keep these if `dist/` needs to open by
  double-click. Opening `index.html` from Claude's file pane breaks images
  anyway, because it loads the page without its folder.

## Known gaps

- Weight: a full scroll downloads ~40 MB of clips plus the 7.7 MB video.
  Converting clips to WebM/MP4 with alpha, or smaller WebPs, would help most.
- "Talk to Octo" / "Say hey" only jump within the page; they need a real app
  store or deep link.
- Only tested in Chromium at 1440×900 and 375×812.
