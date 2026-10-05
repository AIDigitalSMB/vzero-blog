// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Intended for deployment via v0.app -> Vercel, from AIDigitalSMB/vzero-blog on
// GitHub (import the repo; framework preset Astro). src/lib/url.ts mediates every
// internal link, so the site can move under a sub-path (or a different domain) later
// by changing `site`/`base` here alone.
//
// `site` below is a placeholder following this project family's naming convention
// (brand-word.host-tld) — this project is NOT deployed to Vercel yet. Correct it
// once the Vercel project exists and its real domain is known.
export default defineConfig({
  site: 'https://aidigitalsmb.vercel.app',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // /search/ is a client-side tool, not content, and is marked noindex.
      filter: (page) => !page.endsWith('/search/'),
    }),
  ],
  image: {
    // Remote featured images (a pasted stock-photo URL, say) are downloaded at
    // build time, resized and served from this origin — so they get the same
    // treatment as local uploads and cost the reader no third-party request.
    remotePatterns: [{ protocol: 'https' }],
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
});
