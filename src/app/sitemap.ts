import type { MetadataRoute } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { hreflangUrls, SITE_URL } from "@/lib/seo";
import { getMemberSlugs } from "@/lib/members";
import { SHOW_ABOUT, SHOW_TEAM } from "@/lib/env";
import { getPostSlugs, getPostBySlug } from "@/lib/posts";

async function entry(
  href: string,
  lastModified?: string | Date
): Promise<MetadataRoute.Sitemap[number]> {
  return {
    url: SITE_URL + (await getPathname({ locale: routing.defaultLocale, href })),
    lastModified,
    alternates: { languages: await hreflangUrls(href) },
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  for (const href of ["/", ...(SHOW_ABOUT ? ["/about"] : []), ...(SHOW_TEAM ? ["/team"] : []), "/blog", "/contact"]) {
    entries.push(await entry(href));
  }
  // The team pages are a 404 while switched off (SHOW_TEAM).
  for (const slug of SHOW_TEAM ? getMemberSlugs() : []) {
    entries.push(await entry(`/team/${slug}`));
  }
  for (const slug of getPostSlugs()) {
    const post = getPostBySlug(slug, routing.defaultLocale);
    entries.push(await entry(`/blog/${slug}`, post?.date));
  }

  return entries;
}
