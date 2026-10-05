/**
 * Single place to edit the blog's identity. Nothing else hardcodes these values.
 */
export const SITE_TITLE = 'AIDigitalSMB';
export const SITE_DESCRIPTION =
  'A small, fast, hand-built blog about the things worth writing down.';

/** Solo author details, used for bylines, JSON-LD and the About page. */
export const AUTHOR_NAME = 'Your Name';
export const AUTHOR_BIO =
  'One-line bio goes here — who you are and what you write about.';
export const AUTHOR_EMAIL = 'hello@aidigitalsmb.com'; // placeholder address — replace with a real mailbox

/** Default social image, relative to /public. Used when a page has no image of its own. */
export const DEFAULT_OG_IMAGE = '/social-card.png';

/**
 * Optional pages. Set a flag to `true` and the page is built and its links appear in
 * the header, footer and elsewhere; leave it `false` and the route is not generated at
 * all, so the URL 404s rather than sitting unlinked but reachable.
 *
 * Nothing is deleted — flipping a flag back to `true` restores the page as it was.
 */
export const FEATURES = {
  /** About page at /about/. Edit its prose in src/pages/about/[...slug].astro. */
  about: false,
  /** Full-text search at /search/. Needs no configuration; works as soon as it is on. */
  search: false,
  /** Contact page at /contact/. Set CONTACT_FORM_ENDPOINT below for a working form. */
  contact: false,
} as const;

/** Posts per page for /blog/ and the category / tag archives. */
export const POSTS_PER_PAGE = 6;

/** Show an auto table of contents once a post has at least this many headings. */
export const TOC_MIN_HEADINGS = 3;

/**
 * Giscus (GitHub Discussions comments).
 * Fill these in from https://giscus.app after enabling Discussions and installing
 * the Giscus app on the repo. While `repo`, `repoId` or `categoryId` are empty the
 * comment section renders a short notice instead of the widget. `repo` is set since
 * the GitHub repo now exists (AIDigitalSMB/vzero-blog, public) — `repoId` and
 * `categoryId` are per-installation IDs from giscus.app and can't be copied from a
 * sibling project.
 */
export const GISCUS = {
  repo: 'AIDigitalSMB/vzero-blog',
  repoId: '', // TODO: fill in after enabling Giscus on the new repo
  category: 'Announcements',
  categoryId: '', // TODO: fill in after enabling Giscus on the new repo
  mapping: 'pathname',
  reactionsEnabled: '1',
  inputPosition: 'top',
} as const;

/**
 * Contact form endpoint. Create a form at https://formspree.io (or any equivalent
 * service) and paste the endpoint URL here. Until it is set, /contact/ shows a
 * mailto link instead of the form — nothing breaks.
 */
export const CONTACT_FORM_ENDPOINT = '';

/** Optional social links shown in the footer. Add entries as needed. */
export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/AIDigitalSMB' },
] as const;

/**
 * Sibling AIDigitalSMB blogs — same content family, one per static host. Left empty on
 * purpose: cross-links are added once every sibling is deployed. While it is empty the
 * footer renders no sibling row at all.
 */
export const SIBLING_SITES: readonly { label: string; href: string }[] = [];
