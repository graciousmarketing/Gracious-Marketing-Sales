# Gracious Marketing — Landing Page

A single-page marketing site for a digital growth and conversion agency: hero with a live-metrics panel,
platform logos, problem/solution framing, services, case studies, stats, testimonials, an FAQ, a lead-capture
form, and footer.

## Tech Stack

- [TanStack Start](https://tanstack.com/start) (React 19 + TanStack Router)
- Vite 7
- Tailwind CSS 4
- Netlify Forms for the lead-capture form
- Deployed on Netlify

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts on port 3000. For full Netlify feature emulation (including forms), use the Netlify CLI
instead:

```bash
netlify dev
```

Note: Netlify Forms submissions only succeed on a deployed site — they cannot be tested in local dev.

## Project Structure

See [AGENTS.md](./AGENTS.md) for a full breakdown of the directory structure and conventions.

## Build

```bash
npm run build
```
