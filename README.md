# Orbit — Studio Site Starter

A Next.js (App Router) starter that reproduces the **infrastructure and design
language** of a high-end creative-studio homepage: dual light/dark theme,
custom cursor, Lenis momentum scrolling, Framer Motion scroll reveals, a
numbered services section, project grid, testimonials, and a contact/footer
block.

**All copy, project names, client names, and the brand name ("Orbit") are
placeholders.** Nothing here is copied from any real studio's site — swap the
content in `lib/data.ts` and you have your own site.

## Folder structure

```
app/
  layout.tsx        Root layout: fonts, theme init script, ThemeProvider,
                     CustomCursor, SmoothScroll, Header
  page.tsx           Composes all homepage sections in order
  globals.css         Design tokens (light/dark CSS variables), fonts, base
                     styles, reduced-motion handling

components/
  layout/
    Header.tsx       Sticky/blurred nav, mobile menu, theme toggle, CTA
  sections/
    Hero.tsx          Headline with line-reveal animation
    Reel.tsx           Video/showreel placeholder block
    Projects.tsx       Numbered project list (grid on desktop)
    Philosophy.tsx     Centered pull-quote section
    Services.tsx       Numbered services (001-004 style)
    Testimonials.tsx   Two-column testimonial cards
    Contact.tsx         Contact + footer (inverted color block)
  ui/
    CustomCursor.tsx    Contextual cursor (dot + trailing ring, expands on
                       [data-cursor="view"], shrinks on [data-cursor="link"])
    SmoothScroll.tsx    Lenis momentum-scroll provider
    Reveal.tsx          Scroll-triggered fade/slide-up wrapper (Framer Motion)
    MagneticButton.tsx  Buttons that pull toward the cursor on hover
    ThemeToggle.tsx      Animated light/dark switch

context/
  ThemeContext.tsx    Theme state + localStorage persistence +
                     prefers-color-scheme fallback

lib/
  data.ts             ALL placeholder content lives here - nav links, projects,
                     services, testimonials, contact info, brand name/tagline
```

## Customizing

1. **Content** - edit `lib/data.ts`. Every section pulls from this file.
2. **Colors** - edit the CSS variables in `app/globals.css` under `:root`
   (light) and `html.dark` (dark theme).
3. **Fonts** - currently Bricolage Grotesque (display), Inter (body),
   JetBrains Mono (labels/numbers/tags), self-hosted via `@fontsource` so
   there's no external network call at runtime. Swap the imports at the top
   of `globals.css` for any other `@fontsource/*` package, or point
   `--font-display` / `--font-body` at your own font files.
4. **Reel video** - replace the placeholder block in `components/sections/Reel.tsx`
   with a `<video autoPlay muted loop playsInline>` pointing at your own asset
   in `/public`.
5. **Cursor behavior** - add `data-cursor="view"` (expands, shows a label via
   `data-cursor-label="..."`) or `data-cursor="link"` (tight magnetic dot) to
   any element you want the custom cursor to react to.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Notes

- The custom cursor auto-disables on touch/coarse-pointer devices (phones,
  tablets) and respects `prefers-reduced-motion`.
- Lenis smooth scroll also turns itself off under `prefers-reduced-motion`.
- Theme choice persists in `localStorage` and falls back to the OS-level
  `prefers-color-scheme` on first visit.
