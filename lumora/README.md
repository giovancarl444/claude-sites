# Lumora

A fullscreen cinematic hero section for a mindfulness/focus app. React 19 + Vite + Tailwind CSS v4 + Lucide.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build to dist/
npm run preview  # serve the production build
```

## Structure

The whole hero lives in `src/App.tsx`; the effects that Tailwind can't express are in `src/index.css`.

| Layer | z-index | What |
| --- | --- | --- |
| Video stack | 0 | Four looping `<video>` elements, all playing at once. Only the active one is `opacity-100`, so switching scenes is a 1000ms opacity crossfade with nothing to buffer. |
| PNG overlay | 1 | Transparent foreground art on the `train-bob` loop — `translateY` 0 → -6px over 3s, held at a constant `scale(1.03)` so the drift never exposes an edge. |
| Content | 2 | Nav, hero, and stats. |

The mobile menu is `fixed z-50` and sits *inside* the content layer, below the header's `z-60`. That keeps the wordmark and the close button crisp above the panel's `backdrop-blur` while the hero copy behind it blurs.

## Scene switching

`activeVideo` picks the visible scene; `isTransitioning` gates clicks for 1000ms so a rapid second click can't start a crossfade over an unfinished one.

Selecting **Deep Woods** (index 2) is the one scene bright enough to need ink copy. The hero sets `--hero-fg` to `#182C41`, and the badge, heading, subtext, email field, and scene switcher all transition to it over 700ms. The navbar and bottom stats stay white throughout.

## Notes

- `.liquid-glass` declares `-webkit-backdrop-filter` **before** the standard `backdrop-filter`. Lightning CSS drops the unprefixed declaration if the `-webkit-` one wins the cascade, which silently costs Firefox the blur.
- `train-bob` is disabled under `prefers-reduced-motion`, holding the `scale(1.03)` so the framing doesn't shift.
- Instrument Serif carries the wordmark and headline; everything else sets `system-ui, sans-serif` inline.
