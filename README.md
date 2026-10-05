# AIDigitalSMB — vzero-blog

The AIDigitalSMB blog for Vercel: a solo-author static blog built with Astro, Sveltia
CMS, Pagefind search and Giscus comments. It is one of six sibling AIDigitalSMB blogs,
each with its own visual design and hosting platform. This one uses a sidebar +
numbered-list design and is meant to be deployed through v0.app -> Vercel.

Source: [AIDigitalSMB/vzero-blog](https://github.com/AIDigitalSMB/vzero-blog) on GitHub
(`main`). **Not deployed yet.** `https://aidigitalsmb.vercel.app/` is a placeholder
domain following this project family's naming convention, not a live site. To deploy,
import the repo through v0.app / Vercel with framework preset **Astro**, build command
`npm run build`, output directory `dist` and Node.js 22; then correct the domain in
`astro.config.mjs`, `public/admin/config.yml` and `public/robots.txt` if Vercel assigns
a different one. See [CLAUDE.md](CLAUDE.md) for what's still left to configure (Giscus,
author details, sibling links).

## Quick start

```bash
npm install
npm install --no-save --force @astrojs/compiler-binding-wasm32-wasi  # Windows only, see CLAUDE.md
npm run dev
```

Open http://localhost:4321/ for the site, or
http://localhost:4321/admin/index.html for the CMS (choose **"Work with Local
Repository"** — no account needed yet, see CLAUDE.md).

## Features

- Content collections with a Zod-validated frontmatter schema
- Sveltia CMS at `/admin/`, GitHub-backed (or local-backend for offline editing)
- Categories and tags, each with their own paginated archive
- Full-text search (Pagefind) — works against `npm run preview`, not `npm run dev`
- Giscus comments (kept unconfigured until GitHub Discussions is enabled on the repo)
- RSS feed, sitemap, per-post JSON-LD, light/dark theme toggle
- Optional About / Search / Contact pages, gated behind flags in `src/consts.ts`
- Optional Google Maps embed per post
