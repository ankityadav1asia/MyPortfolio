# Ankit Yadav — Portfolio

Personal site for an AI & Backend Engineer, featuring the Corpus case study. Live at [ankitss.vercel.app](https://ankitss.vercel.app).

## Design

A "liquid glass" look: frosted translucent panels over a drifting aurora of light, with motion throughout.

- **Glass system** — backdrop-blurred panels with specular top edges, cursor spotlights and glowing rims, plus a light beam that runs around key borders.
- **Living background** — four drifting aurora light sources with mouse parallax, a cursor light that glass panels catch, a faint grid and film grain.
- **Hero** — an interactive neural-network canvas, letter-by-letter name reveal, rotating headline words, magnetic buttons, and a 3D-tilting terminal that types out a Corpus answer trace (with replay).
- **Corpus case study** — a product shot that straightens in 3D as you scroll, count-up stats, an animated seven-step RAG pipeline, a bento grid with live mini-visuals, and a pinned horizontal-scroll gallery on desktop.
- **Everything else** — tilt cards for projects, a rotating skills orbit, a scroll-drawn education timeline, copy-to-clipboard contact, a floating glass nav with a sliding active pill, and a scroll progress bar.
- **Dark and light themes**, responsive down to small phones, and all motion respects `prefers-reduced-motion`.

## Built with

- [Next.js](https://nextjs.org/) (App Router) and React, in TypeScript
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Motion](https://motion.dev/) for animation
- Deployed on [Vercel](https://vercel.com/)

## Run locally

```bash
git clone https://github.com/ankityadav1asia/MyPortfolio.git
cd MyPortfolio
npm install
npm run dev
```

Then open http://localhost:3000.

Content (profile, projects, skills, education) lives in `lib/data.ts`.
