# StoryBit — Streaming Dashboard (Starter)

This is a minimal starter scaffold for the **StoryBit Frontend Developer Assignment**:
A Next.js 14 (App Router) + TypeScript + Tailwind project that fetches movies from TMDB and shows a homepage and movie detail pages.

## Quick start

1. Copy `.env.example` to `.env.local` and set `TMDB_API_KEY`.
2. Install dependencies: `pnpm install` or `npm install`
3. Run dev: `pnpm dev` or `npm run dev`
4. Open `http://localhost:3000`

## What this zip contains

- `app/` — Next.js App Router pages (layout, home, movie/[id] detail)
- `components/` — Header, HeroBanner, MovieRow, MovieCard
- `lib/tmdb.ts` — server fetch helpers
- `types/movie.ts` — TypeScript interfaces
- `AI_Report.md` — template describing AI usage
- `.env.example` — example env var (do NOT commit real keys)

This is a starter scaffold. After installing deps, the app will fetch TMDB endpoints server-side. Make sure to set `TMDB_API_KEY` in `.env.local` or Vercel env vars.
