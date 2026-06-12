# Portfolio

A dark / futuristic glassmorphism personal portfolio, built with **Next.js (App Router) + TypeScript**. Recreated from a [Claude Design](https://claude.ai/design) prototype (`_design/project/Portfolio.dc.html`).

## Design direction

- Deep zinc-950 (`#09090b`) background, neon purple (`#a855f7`) + indigo (`#6366f1`) accents
- Inter throughout (via `next/font`)
- Glassmorphism, ambient grid, floating glow orbs

## Sections

- **Hero** — large centered name with white→gray gradient fill, "available" status pill, and a seamless scrolling skills marquee
- **Work** — responsive bento grid (1 col mobile / 3 col desktop, with an uneven 2×2 featured cell) of glass cards that lift and glow purple on hover
- **About** — two-column layout: bio + stats on the left, rounded-rectangle headshot placeholder on the right
- **Footer** — large social links that underline in neon purple on hover

## Editing content

All copy lives in `lib/site.ts` — name, role, skills, project cards, and social links. The headshot and project thumbnails are striped placeholders; drop in real images where marked.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```
