# ABRANTÉPA (`abrantepa.com`)

**Living Wallpapers, 4K/60fps Stock Footage & Curated Moments by Simiel Adjei.**

Built with **Next.js App Router + TypeScript**, designed around a sunlit, earth-toned palette (warm ivory, linen, forest green, burnished gold, and coastal blue) to showcase and productize aerial captures from the **DJI Mini 5 Pro** and cinema captures from the **Pocket 4P**.

## Features

- **Flagship Sunlit Landing Page (`/`)**: Continuous hero filmstrip mixing stills & animated 4K motion previews, curated chapters, 4K/60fps Motion Screening Room, Manifesto, Dual-Mode Interactive Comparison Slider (D-Log M vs. Master Grade + Sky vs. Ground), 3-Surface Live Previewer (Framed Wall Print with wall color swatches + MacBook + iPhone), 3-tier access, and a "3 Free 4K Moments" welcome gift.
- **Full Vault Explorer (`/vault`)**: Live search across titles, tags, cameras, and formats with instant filtering.
- **Dedicated Chapter Pages (`/collections/[slug]`)**: Statically pre-rendered editorial volumes (*Sun & Salt*, *Above the Canopy*, *First Light & Mist*, *Living Motion Reels*).
- **Personal Saved Moments Drawer**: Visitors can heart/save stills & clips across pages (persisted in `localStorage`) to curate their own shortlist.
- **Native 4K Video Ready**: Add real `.mp4` / `.webm` clips to `public/media/` and set `videoUrl` in `src/data/catalog.ts`—both the Motion Screening Room and Lightbox automatically switch to native HTML5 `<video>` playback.
- **Ready-to-Wire API Routes**:
  - `POST /api/checkout` — Redirects buyers to Stripe Payment Links / Lemon Squeezy via `.env.local`
  - `POST /api/gift` — Captures emails for the 3 complimentary 4K moments

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding Your Real Photos & Videos (e.g. from Google Photos)

1. Place web-optimized `.jpg` stills and `.mp4` motion clips inside `public/media/`.
2. Add or update entries in `src/data/catalog.ts` (`VOLUMES` and `ARCHIVE_ITEMS`).
3. Run `npm run build` to verify static generation and TypeScript types.

## Deployment (`abrantepa.com`)

Deploy directly from GitHub to **Firebase App Hosting** or **Vercel**, add your environment variables from `.env.example`, and connect your custom domain `abrantepa.com`.
