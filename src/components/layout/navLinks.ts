import { SHOW_ABOUT, SHOW_SHOP, SHOW_TEAM } from "@/lib/env";

/** The main navigation, shared by the server-rendered bar and its client parts. */
export const NAV_LINKS = [
  { key: "home", href: "/" },
  // The about page: switched off on staging and the live site (SHOW_ABOUT).
  ...(SHOW_ABOUT ? ([{ key: "about", href: "/about" }] as const) : []),
  // The team pages: switched off on staging and the live site (SHOW_TEAM).
  ...(SHOW_TEAM ? ([{ key: "team", href: "/team" }] as const) : []),
  { key: "blog", href: "/blog" },
  // The shop: on previews until its launch, not on staging or the live site (SHOW_SHOP).
  ...(SHOW_SHOP ? ([{ key: "shop", href: "/shop" }] as const) : []),
  { key: "contact", href: "/contact" },
] as const;

/** A link is current on its own page and below it (/team for /team/irmak-evci); home only on home. */
export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
