/**
 * The deployment's role (set in next.config.ts from the Vercel environment and branch):
 * "production" (live site), "staging" (branch staging: an exact copy of the live site,
 * checked before release) or "preview" (development branches, `next dev`).
 * Unknown means production, so preview-only features stay off when in doubt.
 */
export const SITE_STAGE = (process.env.NEXT_PUBLIC_SITE_STAGE || "production") as "production" | "staging" | "preview";

/**
 * Live-site behaviour: true on the live site and on staging, its copy.
 * Preview-only features (the dev options bar, projects, the review locales,
 * /karsilastir) check this so they never reach the live site, and so staging
 * shows exactly what will go live.
 */
export const IS_PRODUCTION = SITE_STAGE === "production" || SITE_STAGE === "staging";

/** Staging only: for the few things that must differ from the live site (e.g. tagging test mail). */
export const IS_STAGING = SITE_STAGE === "staging";

/**
 * The shop, ahead of its launch: open on previews (page, menu and footer link), closed on
 * staging and on the live site. To review it on staging as it will look live, use
 * SITE_STAGE !== "production" (promoting staging to main still keeps it closed). On launch
 * day set this to true (or remove it) and add /shop to the sitemap — see TRANSLATIONS.md.
 */
export const SHOW_SHOP = SITE_STAGE === "preview";

/**
 * The team pages (/team and every /team/<slug> profile, with their share cards), switched off for
 * now: open on previews, a 404 on staging and the live site. With them go the menu link, the
 * team section on /about, the sitemap entries and the links from blog bylines to member profiles
 * (the name, photo and role stay). The code and members.json stay as they are; to bring the pages
 * back set this to true (or remove it).
 */
export const SHOW_TEAM = SITE_STAGE === "preview";

/**
 * The about page (/about), switched off for now: open on previews, a 404 on staging and the
 * live site. With it go the menu and footer links, the footer's department links (/about#…),
 * the home page's "read our story" link and the department cards' link (the cards stay, unlinked)
 * and the sitemap entry. The code stays as it is; to bring the page back set this to true (or remove it).
 */
export const SHOW_ABOUT = SITE_STAGE === "preview";

/**
 * The home page's departments section (heading and the six department cards), switched off for
 * now: shown on previews, left out on staging and the live site. The code and HOME_DEPARTMENTS
 * stay as they are; to bring it back set this to true (or remove it).
 */
export const SHOW_HOME_DEPARTMENTS = SITE_STAGE === "preview";

/**
 * Draft posts (`draft: true` in the frontmatter): listed and served, with a "Draft" notice, on
 * previews and on staging, so a post can be reviewed there as it will look live (template, SEO
 * tags); never on the live site (not listed, not in the sitemap, the URL is a 404). Publishing
 * is deleting the `draft` line.
 */
export const SHOW_DRAFTS = SITE_STAGE !== "production";
