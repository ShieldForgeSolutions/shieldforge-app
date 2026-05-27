# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server at http://localhost:3000
npm run build    # production build (also runs type-check and lint)
npm run lint     # ESLint
```

There is no test suite yet. Type correctness is validated as part of `npm run build`.

## Stack

- **Next.js 14** (App Router, all static output)
- **TypeScript** (strict mode)
- **Tailwind CSS** — custom colors and fonts defined in `tailwind.config.ts`
- **Google Fonts** via `next/font/google` — Cinzel (display/headings), Inter (body)

## Architecture

All routes live under `app/` using the App Router file-system convention. Shared UI is in `components/`. There is no backend — the booking form generates a `mailto:` link on submit.

```
app/
  layout.tsx          # root shell: fonts, <Navbar />, <Footer />, metadata
  globals.css         # Tailwind base + two body overrides
  page.tsx            # home — hero, featured work, about teaser, CTA
  about/page.tsx      # artist bio, specialties grid, studio info (server component)
  portfolio/page.tsx  # filterable masonry grid (client component, useState)
  pricing/page.tsx    # pricing tiers + FAQ <details> accordion (server component)
  booking/page.tsx    # controlled form → mailto: (client component, useState)
components/
  Navbar.tsx          # fixed header, scroll-aware bg, mobile hamburger (client)
  Footer.tsx          # nav links + Instagram link (server)
```

## Key Conventions

**Colors** — use the custom Tailwind tokens, not raw hex values:
- `bg-ink` / `bg-ink-light` / `bg-ink-card` — dark backgrounds (lightest to darkest)
- `text-gold` / `bg-gold` / `hover:bg-gold-dark` — accent color
- `text-stone-*` — all body text; `text-stone-400` is the standard muted shade

**Typography** — `font-cinzel` for all headings and labels, `font-sans` (Inter) for body. Letter-spacing on headings uses `tracking-wide` or explicit `tracking-[0.Xem]` classes.

**Photos** — portfolio images are placeholder `<div>` blocks. Replace them with Next.js `<Image />` tags pointing to files placed in `public/portfolio/`. The `alt` text and `title` props are already scaffolded in the data arrays at the top of each page file.

**Form handling** — the booking form at `app/booking/page.tsx` builds a `mailto:` URL and sets `window.location.href`. To wire up a real backend, replace the `handleSubmit` body with a `fetch` call and remove the `mailto:` logic.

**Instagram** — the handle `@tattoosbypatrick` links to `https://www.instagram.com/tattoosbypatrick` and appears in the home page, portfolio page, about page, and footer.
