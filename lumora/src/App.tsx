import { Fragment, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Menu, X } from 'lucide-react';

const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P';

const SCENES = [
  { label: 'Golden Hour', src: `${CDN}/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4` },
  { label: 'Still Water', src: `${CDN}/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4` },
  { label: 'Deep Woods', src: `${CDN}/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4` },
  { label: 'Quiet Dawn', src: `${CDN}/hf_20260702_080959_4cac5234-3573-464e-a5b7-76b94b8a7d61.mp4` },
];

const OVERLAY_SRC =
  'https://soft-zoom-63098134.figma.site/_assets/v11/0b4a435b2df2747593c43d7a1c9b4578f7d8d90c.png';

const NAV_LINKS = ['How It Works', 'Features', 'Pricing', 'Community'];

const STATS = [
  '60+ Deep Sessions',
  '12,000+ Creators',
  '4.8 User Satisfaction',
  'Intentional-First Design',
];

/** "Deep Woods" is a bright scene, so the hero copy inverts to ink for it. */
const DARK_SCENE = 2;
const INK = '#182C41';
const PAPER = '#ffffff';

/** Matches the CSS crossfade so clicks can't stack mid-dissolve. */
const CROSSFADE_MS = 1000;
const EASE = 'cubic-bezier(0.4,0,0.2,1)';

/** Everything that isn't display type sets its own sans stack inline. */
const SANS: CSSProperties = { fontFamily: 'system-ui, sans-serif' };

/** Scene changes recolor over 700ms; hover feedback stays snappy at 300ms. */
const SCENE_TINT = 'color 700ms ease, border-color 700ms ease, opacity 300ms ease';

export default function App() {
  const [activeScene, setActiveScene] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const cooldown = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (cooldown.current) clearTimeout(cooldown.current);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const selectScene = (index: number) => {
    if (index === activeScene || isTransitioning) return;
    setActiveScene(index);
    setIsTransitioning(true);
    if (cooldown.current) clearTimeout(cooldown.current);
    cooldown.current = setTimeout(() => setIsTransitioning(false), CROSSFADE_MS);
  };

  const isDark = activeScene === DARK_SCENE;

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {/* Layer 0 — the video stack. All four run continuously; only the active
          one is opaque, so switching is a pure opacity crossfade. */}
      {SCENES.map((scene, index) => (
        <video
          key={scene.src}
          src={scene.src}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className={`absolute inset-0 z-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
            index === activeScene ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Layer 1 — transparent PNG, drifting on the train-bob loop. */}
      <img
        src={OVERLAY_SRC}
        alt=""
        className="animate-train-bob pointer-events-none absolute inset-0 z-[1] h-full w-full select-none object-cover"
      />

      {/* Layer 2 — content. */}
      <div className="relative z-[2] flex h-full flex-col">
        {/* Sits under the header's z-60 so the logo and close button stay crisp
            above the blurred panel. */}
        <div className={`fixed inset-0 z-50 md:hidden ${menuOpen ? '' : 'pointer-events-none'}`} inert={!menuOpen}>
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className={`absolute inset-0 h-full w-full cursor-default bg-black/60 backdrop-blur-sm ${
              menuOpen ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transitionProperty: 'opacity',
              transitionDuration: '500ms',
              transitionTimingFunction: EASE,
            }}
          />

          <nav className="relative flex h-full flex-col items-center justify-center gap-7 px-8">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link}
                href="#"
                onClick={() => setMenuOpen(false)}
                className={`text-3xl text-white ${
                  menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
                style={{
                  ...SANS,
                  transitionProperty: 'opacity, transform',
                  transitionDuration: '500ms',
                  transitionTimingFunction: EASE,
                  transitionDelay: menuOpen ? `${100 + index * 50}ms` : '0ms',
                }}
              >
                {link}
              </a>
            ))}

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className={`mt-4 rounded-full bg-white px-8 py-3 text-base font-medium text-[#182C41] ${
                menuOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
              }`}
              style={{
                ...SANS,
                transitionProperty: 'opacity, transform',
                transitionDuration: '500ms',
                transitionTimingFunction: EASE,
                transitionDelay: menuOpen ? '300ms' : '0ms',
              }}
            >
              Get Started
            </button>
          </nav>
        </div>

        <header className="relative z-[60] flex items-center justify-between px-5 py-5 sm:px-8 sm:py-6 lg:px-12">
          <a href="#" className="text-xl italic text-white sm:text-2xl">
            Lumora
          </a>

          <nav className="liquid-glass hidden items-center gap-1 rounded-full py-1.5 pr-1.5 pl-4 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                style={SANS}
                className="rounded-full px-3 py-2 text-sm text-white/90 transition-colors hover:text-white"
              >
                {link}
              </a>
            ))}
            <button
              type="button"
              style={SANS}
              className="ml-2 rounded-full bg-white px-5 py-2 text-sm font-medium text-[#182C41] transition-colors hover:bg-white/90"
            >
              Get Started
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="liquid-glass flex h-11 w-11 items-center justify-center rounded-2xl text-white md:hidden"
          >
            <Menu
              aria-hidden="true"
              className={`absolute h-5 w-5 transition-all duration-300 ${
                menuOpen ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
              }`}
            />
            <X
              aria-hidden="true"
              className={`absolute h-5 w-5 transition-all duration-300 ${
                menuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
              }`}
            />
          </button>
        </header>

        {/* flex-1 centres the hero in the space left over and pushes the stats
            to the bottom edge. --hero-fg drives the whole light/dark swap. */}
        <main
          className="flex flex-1 flex-col items-center justify-center px-5 text-center sm:px-8"
          style={{ '--hero-fg': isDark ? INK : PAPER } as CSSProperties}
        >
          <div className="liquid-glass rounded-full px-4 py-2 text-[color:var(--hero-fg)] transition-colors duration-700">
            <span style={SANS} className="text-[11px] sm:text-xs">
              Over 10,000 minds already finding their clarity
            </span>
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl leading-[1.1] text-[color:var(--hero-fg)] transition-colors duration-700 sm:text-5xl md:text-7xl lg:text-[5.5rem]">
            Clarity in an Endlessly
            <br />
            Noisy Universe
          </h1>

          <p
            style={SANS}
            className="mt-5 max-w-xl text-sm leading-relaxed text-[color:var(--hero-fg)] opacity-80 transition-colors duration-700 sm:text-base"
          >
            Rise above the chaos of pings, infinite scrolling, and relentless demands. Discover how
            to protect your presence and create with intention.
          </p>

          <form
            onSubmit={(event) => event.preventDefault()}
            className="liquid-glass mt-7 flex w-full max-w-[320px] items-center gap-2 rounded-full p-1.5 pl-5 sm:max-w-sm"
          >
            <label htmlFor="hero-email" className="sr-only">
              Your Best Email
            </label>
            <input
              id="hero-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Your Best Email"
              style={SANS}
              className="hero-input min-w-0 flex-1 bg-transparent text-sm text-[color:var(--hero-fg)] transition-colors duration-700 outline-none"
            />
            <button
              type="submit"
              style={SANS}
              className="shrink-0 rounded-full bg-white px-4 py-2.5 text-xs font-medium text-[#182C41] transition-colors hover:bg-white/90 sm:text-sm"
            >
              Get Early Access
            </button>
          </form>

          <div className="mt-8 flex items-center gap-4 sm:gap-7">
            {SCENES.map((scene, index) => (
              <button
                key={scene.label}
                type="button"
                onClick={() => selectScene(index)}
                aria-pressed={index === activeScene}
                style={{ ...SANS, transition: SCENE_TINT }}
                className={`border-b-2 pb-1 text-[10px] tracking-wide text-[color:var(--hero-fg)] sm:text-xs ${
                  index === activeScene
                    ? 'border-[color:var(--hero-fg)] opacity-100'
                    : 'border-transparent opacity-50 hover:opacity-80'
                }`}
              >
                {scene.label}
              </button>
            ))}
          </div>
        </main>

        <footer
          style={SANS}
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-5 pb-6 text-xs text-white/70 sm:gap-x-6 sm:px-8 sm:pb-8 sm:text-sm"
        >
          {STATS.map((stat, index) => (
            <Fragment key={stat}>
              {index > 0 && (
                <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                  |
                </span>
              )}
              <span>{stat}</span>
            </Fragment>
          ))}
        </footer>
      </div>
    </section>
  );
}
