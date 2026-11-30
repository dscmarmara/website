import type { Metadata } from "next";
import { getFormatter, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/common/PageHero";
import { Avatar } from "@/components/common/Avatar";
import { BlogFilter } from "@/components/blog/BlogFilter";
import type { PostRowData } from "@/components/cards/PostRow";
import { getAllPosts, getFeaturedPost, getPostAuthor, postRowData } from "@/lib/posts";
import { displayRole } from "@/lib/members";
import { SHOW_TEAM } from "@/lib/env";
import { buildAlternates, pageOpenGraph } from "@/lib/seo";
import { ClientMessages } from "@/components/i18n/ClientMessages";
import { BreadcrumbLd } from "@/components/seo/BreadcrumbLd";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/blog">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const alternates = await buildAlternates("/blog", locale);
  return {
    title: t("blog.title"),
    description: t("blog.description"),
    alternates,
    openGraph: pageOpenGraph(locale, alternates.canonical),
  };
}

export default async function BlogPage({
  params,
}: PageProps<"/[locale]/blog">) {
  const { locale } = await params;
  const t = await getTranslations("blog");
  const tr = await getTranslations("roles");
  const tNav = await getTranslations("nav");
  const format = await getFormatter();

  const all = getAllPosts(locale);
  const featured = getFeaturedPost(locale);
  const featuredAuthor = featured ? getPostAuthor(featured, locale) : undefined;

  const rowData: PostRowData[] = all.filter((p) => !p.featured).map((p) => postRowData(p, locale));

  return (
    <>
      <BreadcrumbLd trail={[{ href: "/blog", name: tNav("blog") }]} />
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("heroTitle")}
        sub={t("heroSub")}
        density={0.7}
        titleMaxWidth="18ch"
      />

      <div style={{ maxWidth: 920, margin: "0 auto", padding: "64px 24px 96px" }}>
        {featured && (
          <div data-reveal style={{ position: "relative", paddingBottom: 44, marginBottom: 20, borderBottom: "1px solid var(--border)" }}>
            <Link href={`/blog/${featured.slug}`} aria-label={featured.title} style={{ position: "absolute", inset: 0, zIndex: 1 }} />
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 18, flexWrap: "wrap" }}>
              <span style={{ padding: "5px 13px", borderRadius: 100, background: "var(--grad)", color: "#04190a", fontFamily: "var(--font-mono-stack)", fontSize: 12, letterSpacing: "0.06em", fontWeight: 500 }}>{t("featuredBadge")}</span>
              <span style={{ fontFamily: "var(--font-mono-stack)", fontSize: 12, color: "var(--text-muted)" }}>
                {format.dateTime(new Date(featured.date), { year: "numeric", month: "short", day: "numeric" }).toLocaleUpperCase(locale)} · {featured.readingTime}
              </span>
            </div>
            <h2 style={{ fontFamily: "var(--font-display-stack)", fontWeight: 700, fontSize: "clamp(28px,4.4vw,46px)", lineHeight: 1.1, margin: "0 0 18px" }}>{featured.title}</h2>
            <p style={{ fontFamily: "var(--font-body-stack)", fontSize: 18, lineHeight: 1.7, color: "var(--text-muted)", margin: "0 0 22px", maxWidth: "62ch" }}>{featured.excerpt}</p>
            {SHOW_TEAM && featuredAuthor?.member ? (
              <Link
                href={`/team/${featuredAuthor.member.slug}`}
                className="author-link"
                style={{ position: "relative", zIndex: 2, display: "inline-flex", alignItems: "center", gap: 12, textDecoration: "none", color: "var(--text)", width: "fit-content" }}
              >
                <Avatar photo={featuredAuthor.photo} initials={featuredAuthor.initials} size={40} radius={999} fontSize={14} />
                <span className="al-name" style={{ fontFamily: "var(--font-body-stack)", fontWeight: 700, fontSize: 14 }}>{featuredAuthor.name}</span>
                <span style={{ fontFamily: "var(--font-mono-stack)", fontSize: 12, color: "var(--text-muted)" }}>{displayRole(featuredAuthor.member, tr)}</span>
              </Link>
            ) : featuredAuthor ? (
              /* Not on the team (anymore), or the team pages are off (SHOW_TEAM): no profile to link to. */
              <span style={{ display: "inline-flex", alignItems: "center", gap: 12, color: "var(--text)" }}>
                <Avatar photo={featuredAuthor.photo} initials={featuredAuthor.initials} size={40} radius={999} fontSize={14} />
                <span style={{ fontFamily: "var(--font-body-stack)", fontWeight: 700, fontSize: 14 }}>{featuredAuthor.name}</span>
                {featuredAuthor.member && <span style={{ fontFamily: "var(--font-mono-stack)", fontSize: 12, color: "var(--text-muted)" }}>{displayRole(featuredAuthor.member, tr)}</span>}
              </span>
            ) : null}
          </div>
        )}

        {/* Only the featured post so far → nothing to list or filter below it. */}
        {rowData.length > 0 ? (
          <ClientMessages namespaces={["blog"]}>
            <BlogFilter posts={rowData} />
          </ClientMessages>
        ) : all.length > 0 ? null : (
          /* No posts yet — the category chips would be pointless, so show a placeholder instead. */
          <div
            data-reveal
            style={{
              border: "1px dashed var(--border)",
              borderRadius: 18,
              background: "var(--bg-elev)",
              padding: "clamp(48px,8vw,84px) 24px",
              textAlign: "center",
            }}
          >
            <h2 style={{ fontFamily: "var(--font-display-stack)", fontWeight: 600, fontSize: "clamp(24px,3.4vw,34px)", margin: "0 0 12px" }}>{t("comingSoon")}</h2>
            <p style={{ fontFamily: "var(--font-body-stack)", fontSize: 16, lineHeight: 1.6, color: "var(--text-muted)", maxWidth: "46ch", margin: "0 auto" }}>{t("comingSoonSub")}</p>
          </div>
        )}
      </div>
    </>
  );
}
