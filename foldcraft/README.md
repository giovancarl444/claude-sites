# Foldcraft — Hero Landing

Fullscreen hero landing page for the Foldcraft creative studio: a single
viewport-height section with a looping background video, responsive navbar,
animated mobile menu, and staggered hero text.

## Stack

React 19 · Vite · Tailwind CSS 3 · lucide-react · Geist (Google Fonts)

## Getting started

```bash
npm install
npm run dev      # dev server
npm run build    # production build to dist/
npm run preview  # serve the production build
```

## Structure

| Path                       | Purpose                                              |
| -------------------------- | ---------------------------------------------------- |
| `index.html`               | Document shell, Geist font `<link>`                  |
| `src/components/Hero.jsx`  | The entire hero section — video, navbar, mobile menu |
| `src/index.css`            | Tailwind layers, reset, `fadeSlideUp` keyframes      |
| `tailwind.config.js`       | `font-geist` family, `opacity-98` step               |

## Notes

- **Entrance animations** are pure CSS: the `fadeSlideUp` keyframes live in
  `src/index.css` and are applied through Tailwind arbitrary values
  (`animate-[fadeSlideUp_0.8s_ease_0.4s_both]`) with staggered delays of
  0.2s / 0.4s / 0.7s / 0.9s.
- **`opacity: { 98: '0.98' }`** is in the Tailwind config because 98 is not part
  of the default opacity scale — without it `bg-black/98` on the mobile menu
  compiles to nothing and the overlay renders transparent.
- **Layering** is explicit: the video has no `z-index` and everything above it is
  stacked deliberately — hero content `z-10`, mobile menu `z-20`, navbar `z-30`,
  hamburger `z-50`. The menu therefore covers the hero but not the close button.
