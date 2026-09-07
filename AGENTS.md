# AGENTS.md

Overview of this codebase for developers and AI agents.

## Project Overview

A single-page marketing site for Gracious Marketing, a digital growth/conversion agency. Recreates the
structure and copy of the reference site (hero with live-metrics panel, platform logo strip, problem/solution
sections, services, case studies, stats, testimonials, FAQ, a lead-capture form, and footer) as one long
scrolling landing page built with TanStack Start.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 (utility classes + CSS custom properties) |
| Forms | Netlify Forms |
| Language | TypeScript 5.9 |
| Deployment | Netlify |

## Directory Structure

```
├── public
│   └── free-review-form.html   # Static skeleton so Netlify's build bot registers the "free-review" form
├── src
│   ├── components              # One component per landing-page section, composed in src/routes/index.tsx
│   │   ├── Nav.tsx
│   │   ├── Hero.tsx
│   │   ├── PlatformStrip.tsx
│   │   ├── Challenge.tsx
│   │   ├── Solution.tsx
│   │   ├── Services.tsx
│   │   ├── StatsStrip.tsx
│   │   ├── CaseStudies.tsx
│   │   ├── WhyUs.tsx
│   │   ├── Process.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FreeReview.tsx       # Lead-capture form (Netlify Forms via fetch, not a full-page POST)
│   │   ├── FAQ.tsx
│   │   ├── ClosingCTA.tsx
│   │   └── Footer.tsx
│   ├── data
│   │   └── content.ts          # All section copy/data lives here, imported by the matching component
│   ├── routes
│   │   ├── __root.tsx           # Root layout: <html>/<head>, global styles, SEO meta
│   │   └── index.tsx             # Composes every section component in page order
│   ├── router.tsx
│   └── styles.css               # Tailwind import, font imports, CSS variables, grain overlay, rise animation
├── netlify.toml
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Key Concepts

### File-based routing

Only one route exists: `src/routes/index.tsx` (`/`). `src/routes/__root.tsx` wraps it with the document shell
and page-level `<head>` metadata.

### Section components

Each section of the page is its own component under `src/components/`, kept dumb — content and copy live in
`src/data/content.ts` and are imported in. To edit copy, edit `content.ts`; to change layout, edit the
component.

### Netlify Forms in TanStack Start

The "Free Growth Review" form (`src/components/FreeReview.tsx`) submits via `fetch` with
`application/x-www-form-urlencoded` to `/free-review-form.html` — not `/` — because TanStack Start's SSR
catch-all would otherwise intercept a POST to `/` before it reaches Netlify's form-processing middleware.
`public/free-review-form.html` is a hidden static form with matching field names that exists only so
Netlify's build bot registers the form at deploy time. Netlify Forms submissions only work on a deployed site,
not in local dev.

### Design system

Dark theme: near-black ink background (`--ink`), warm paper text (`--paper`), lime accent (`--lime` /
`--lime-dim`) for CTAs and highlights. Display headings use "Bricolage Grotesque", body copy uses "Manrope"
(both loaded via Google Fonts in `styles.css`). A fixed low-opacity grain overlay and a shared `.rise`
keyframe (staggered fade/slide-up) are defined in `styles.css` and reused across sections.

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite plugins: TanStack Start, Netlify, Tailwind |
| `tsconfig.json` | TypeScript config with `@/*` path alias for `src/*` |
| `netlify.toml` | Build command, output directory, dev server settings |
| `styles.css` | Tailwind import + font imports + CSS custom properties + shared animations |

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
```

## Conventions

- Components: PascalCase, one section per file, no props — each pulls its own data from `src/data/content.ts`
- Content/copy changes go in `src/data/content.ts`, not inline in components
- Tailwind utility classes for styling; shared tokens as CSS variables in `styles.css`
- Import paths use the `@/` alias for anything under `src/`
