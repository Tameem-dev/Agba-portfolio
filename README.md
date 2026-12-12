# Agba Dev — portfolio

The portfolio of Tameem Opadijo, Software Engineer in Lagos.
React 19 + Vite, cut like a short film: a title card, a living neural-network hero, a pinned
horizontal reel of work, and end credits.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build in dist/
npm run preview   # serve the production build
```

Deploys to Vercel as-is. `vercel.json` rewrites deep links (`/work/finflow`, `/blog/...`)
to `index.html` and caches hashed assets for a year.

## Where to change things

| What | Where |
| --- | --- |
| Name, role, bio, projects, experience, skills (grouped by layer), blog posts | `src/data/content.js` |
| Project screenshots | `src/assets/*.webp`, mapped in `src/data/images.js` |
| Colours, type scale, spacing | `src/styles/tokens.css` |
| Hero scene (the neural network) | `src/components/Hero/NeuralScene.jsx` — Canvas 2D, no libraries |
| Résumé | `public/Resume.pdf` |

### Testimonials
The section stays hidden until `testimonials` in `content.js` has at least one entry
without `placeholder: true`. Only add real quotes, with permission.

### Adding a project
Add an object to `projects` in `content.js`, drop a 1600px-wide `.webp` screenshot in
`src/assets/`, and register it in `src/data/images.js`. The reel and the case-study page
pick it up automatically.

## Design system

- **Palette** — a teal/amber film grade: `--abyss #03050c` (space), `--bone #ece7dc` (text),
  `--ion #6fe3ff` (interactive), `--solar #ffb15c` (emphasis), `--ember #ff6a3d` (rare heat).
- **Type** — Unbounded (display), Geist (body), Geist Mono (data, timecode). Self-hosted via
  Fontsource, so there is no third-party font request.
- **Motion** — one orchestrated opening (title card → shutter → name reveal), scroll-linked
  depth on the hero, a scrubbed reel for the work. Everything respects
  `prefers-reduced-motion`: the shader freezes to a still, the reel becomes a vertical list,
  and the custom cursor turns off.

## Performance notes

- Screenshots converted from PNG (6.2 MB) to WebP (340 KB total).
- The neural network computes its connections once and only projects and draws each frame;
  it pauses when off-screen or in a background tab and draws one still frame under reduced motion.
- Vendor code is split into stable `react`, `motion` and `gsap` chunks; sub-pages are lazy-loaded.

## SEO

- `src/data/seo.js` holds every page's title, description and structured data (JSON-LD for
  you as a Person, Teqvara, each project and each post). Change `SITE_URL` there if the domain changes.
- `npm run build` runs `scripts/prerender-seo.mjs` after Vite. It writes a real HTML file per
  route (`dist/work/teqvara/index.html`, …) with that page's tags and text baked in, plus
  `sitemap.xml` and `robots.txt`. New projects and posts are picked up automatically.
- Social preview image: `public/og-image.jpg` (1200×630).
