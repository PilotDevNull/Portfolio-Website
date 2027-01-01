# jawadkachbal.com

My portfolio, version 2: a Next.js static export with GSAP and Lenis motion, a WebGL hero and one MDX file per project. Live at [jawadkachbal.com](https://jawadkachbal.com).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

## Add or edit a project

Each project is one file in `content/projects/<slug>.mdx`:

```mdx
---
title: "Project name"
subtitle: "One line on what it is"
meta: "COMP000 Group Project · Team of 5 · Group Leader"
summary: "The sentence shown on the card."
accent: "#4D9FFF"
order: 8            # position on the home page
featured: false     # true marks a headline project
tech: ["Python", "PyTorch"]
links:
  - label: "View on GitHub"
    href: "https://github.com/PilotDevNull/..."
---
The write-up, in Markdown. Use ## for section headings.
```

Add two images to `public/images/projects/`: `<slug>.webp` (1600×1000), `<slug>-sm.webp` (800×500) and, for the side panel on the project page, `<slug>-inside.webp` (1000×1250).

Profile text, skills, experience and education live in `lib/site.ts`. The downloadable CV is `public/files/Jawad_Kachbal_CV.pdf`.

## Structure

| Path | What it holds |
|:--|:--|
| `app/page.tsx` | Home page: hero, Confident Agent feature, projects, about, experience, contact |
| `app/projects/[slug]/page.tsx` | One page per project, built from its MDX file |
| `app/cv/page.tsx` | Web CV at `/cv/`, printable |
| `components/HeroShader.tsx` | GLSL hero background (desktop only, CSS fallback elsewhere) |
| `components/Motion.tsx` | Lenis smooth scroll and GSAP ScrollTrigger pop-ins and count-ups |
| `app/globals.css` | All styles and design tokens |

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes `out/` to GitHub Pages on every push to `main`. In the repository's **Settings → Pages**, set **Source** to **GitHub Actions** and keep **Custom domain** set to `jawadkachbal.com`. Actions deploys ignore the `CNAME` file, so the domain lives in that setting; `public/CNAME` is kept only as a record of it.

Motion respects `prefers-reduced-motion`: animations rest and all content stays visible.
