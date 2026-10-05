# Working in this repository

The AIDigitalSMB blog, Vercel edition: a solo-author static blog on Astro 7 +
TypeScript, Sveltia CMS, Pagefind search and Giscus comments. It is one of six sibling
AIDigitalSMB blogs that share the same scaffold, each with its own visual design and
its own hosting platform; this one is the sidebar + numbered-list design.

**Deployment target** https://aidigitalsmb.vercel.app/ via v0.app -> Vercel, from
`AIDigitalSMB/vzero-blog` on GitHub (`main`). **Not deployed yet.** The domain above is
a placeholder following this project family's naming convention; nothing has been
imported into v0.app or Vercel, so it does not resolve to this site. To deploy,
import the GitHub repo through v0.app / Vercel with: framework preset **Astro**, build
command `npm run build`, output directory `dist`, Node.js **22.x**. Once the project
exists it will redeploy on every push to `main`. See "Still to configure" below.

## Design language

Quiet editorial index: a sticky left sidebar (a top bar on narrow screens) instead of a
top nav, posts as a numbered reading list (no thumbnails, no cards), hairline rules,
sentence-case Inter/Fraunces type and a single violet accent. The whole visual language
lives in `src/styles/global.css`; components carry the same class names
as the sibling projects (`.card`, `.pill`, `.button`, `.toc`, …) so the visual layer can
be re-skinned later without touching component logic.

## Development

```bash
npm run dev      # localhost:4321/ — drafts visible
npm run build    # production build + Pagefind index
npm run preview  # serves dist/ — the only faithful test of search and base paths
npm run check    # TypeScript + Astro diagnostics; keep this at 0 errors
```

**On this Windows machine**, Smart App Control blocks Astro's native compiler binary.
After every `npm install` or `npm ci`:

```bash
npm install --no-save --force @astrojs/compiler-binding-wasm32-wasi
```

## Editing content

The CMS at `/admin/` on the live site uses the GitHub backend — **"Sign In Using Access
Token"** with a fine-grained PAT scoped to `AIDigitalSMB/vzero-blog` (**not** "Sign In
with GitHub", which hangs — there is no OAuth backend; see the comments in
`public/admin/config.yml`). Saving is a commit to `main`, which Vercel will pick up
automatically once the project is connected. The PAT must be issued by an account with
write access to that repo.

Locally, `local_backend: true` (set in `public/admin/config.yml`) is also still
available — it lets Sveltia read and write this working copy directly through the
browser's File System Access API (Chromium-based browsers only), useful for editing
without every save reaching the live site immediately:

```bash
npm run dev
```

Open **http://localhost:4321/admin/index.html** (the explicit filename is required in
dev) and choose **"Work with Local Repository"**.

## Rules that are easy to get wrong

(Same rules as the sibling blogs — the underlying scaffold is shared, only the visual
layer differs.)

**Never write a root-absolute internal path.** Use the helpers in `src/lib/url.ts`:

| Helper | For |
| --- | --- |
| `withBase(p)` | paths you author — `/about/` |
| `absFromBuiltPath(p, site)` | paths Astro produced (`Astro.url.pathname`, `ImageMetadata.src`, `paginate()` URLs) — already based |
| `absUrl(p, site)` | absolute URL from a path you author |

**`paginate()` URLs already include the base.** `Pagination.astro` takes them raw.

**Query posts through `getPosts()`** in `src/lib/posts.ts`, never `getCollection`
directly — that is where drafts are filtered and date ordering happens.

**Frontmatter image paths are relative to the Markdown file** —
`../../assets/images/uploads/…`. `media_folder`/`public_folder` in
`public/admin/config.yml` must stay in sync with wherever posts live.

**Site-wide settings live in `src/consts.ts` and nowhere else.**

**The CMS schema and the Zod schema must match.** `public/admin/config.yml` field names
and `src/content.config.ts` are one contract.

**`public/admin/config.yml` is YAML.** Quote any string containing `: `.

## Still to configure

- An actual Vercel project connected to `AIDigitalSMB/vzero-blog` (import via v0.app /
  Vercel: Astro preset, `npm run build`, output `dist`, Node 22) — nothing is deployed
  yet, so `https://aidigitalsmb.vercel.app/` is only a placeholder domain.
- `src/consts.ts` — `GISCUS.repoId`/`GISCUS.categoryId` (empty until GitHub Discussions
  is enabled on `AIDigitalSMB/vzero-blog` — needs repo admin, not just push access),
  `AUTHOR_NAME`/`AUTHOR_BIO` (still template defaults) and `AUTHOR_EMAIL`
  (`hello@aidigitalsmb.com` is a placeholder address). `SOCIAL_LINKS` holds the
  AIDigitalSMB GitHub link only.
- `SIBLING_SITES` in `src/consts.ts` is intentionally empty; the footer renders no
  sibling row until entries are added, once all sibling blogs are deployed.
- The real domain, once a Vercel project exists and its assigned/custom domain is known
  — update it together in `astro.config.mjs`, `public/admin/config.yml`
  (`site_url`/`display_url`) and `public/robots.txt` in one pass, same as any Vercel
  custom-domain switch.

## Before calling a change done

```bash
npm run check    # expect 0 errors
npm run build
```

If the change is visible in a browser, verify with `npm run preview` rather than
`npm run dev` — search, `/admin/` and draft exclusion all behave differently between the
two.

## Documentation

https://docs.astro.build — [Routing](https://docs.astro.build/en/guides/routing/),
[Content collections](https://docs.astro.build/en/guides/content-collections/),
[Images](https://docs.astro.build/en/guides/images/).
