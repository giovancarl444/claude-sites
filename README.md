# Prisma — Creative Studio Landing Page

A dark, cinematic single-page site for the fictional creative studio **Prisma**, built with
Vite + React 18 + TypeScript + Tailwind CSS 3, animated with framer-motion.

## Getting started

```bash
npm install
npm run dev      # dev server
npm run build    # type-check + production build
npm run preview  # serve the production build
```

## Sections

| Section      | What it does                                                                                              |
| ------------ | --------------------------------------------------------------------------------------------------------- |
| **Hero**     | Full-viewport inset frame with a looping background video, film-grain overlay, hanging navbar pill, and a giant `Prisma*` wordmark that pulls up word by word. |
| **About**    | Mixed-typeface headline (Almarai + Instrument Serif italic) over a `#101010` card, followed by a paragraph whose characters brighten individually as it scrolls through the viewport. |
| **Features** | Noise-washed section with a four-card grid — one video card plus three feature cards — that scale into view on a stagger. |

## Design system

- **Background** — `#000000` globally, `#101010` for the About card, `#212121` for Features cards
- **Primary text** — `#E1E0CC` (applied inline), with `#DEDBC8` exposed to Tailwind as `primary`
- **Type** — Almarai (300/400/700/800) as the global default, Instrument Serif italic for accents
- **Grain** — two inline SVG `feTurbulence` utilities in `src/index.css`: `.noise-overlay` (hero) and `.bg-noise` (Features)

## Shared animation components

- `WordsPullUp` — splits a string on spaces and slides each word up on a 0.08s stagger the first
  time it enters the viewport. `showAsterisk` hangs a superscript `*` off the final character.
- `WordsPullUpMultiStyle` — same motion, but takes `{ text, className }` segments so one animated
  block can mix weights, fonts and colours. `newLine` forces a segment onto its own line.
- `AnimatedLetter` — one character whose opacity is driven by `useScroll` progress, offset by its
  index so the sentence reveals left to right.

Both pull-up components accept an `as` prop so headings stay semantic (`h1` / `h2`).

## Notes

The hero video, feature video and card icons are hosted on external CDNs; they need outbound
network access to render.
