import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { absUrl } from "@/lib/format";
import { getContent } from "@/lib/content";

export const revalidate = 60;

/** Date the home page content last changed (YYYY-MM-DD). Update when editing the home page. */
const HOME_UPDATED = "2026-12-07";
/** Date the contact page last changed. */
const CONTACT_UPDATED = "2026-12-03";

/**
 * Built from the dashboard content, so new stays appear automatically.
 * lastmod is the date each apartment/page was last published in the dashboard.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { units, pages, settings } = await getContent();
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: HOME_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
      images: settings.heroSlides.map((s) => absUrl(s.src)),
    },
    ...units.map((u) => ({
      url: `${SITE_URL}/stays/${u.slug}`,
      lastModified: u.updated,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      images: u.images.map((p) => absUrl(p.src)),
    })),
    {
      url: `${SITE_URL}/contact`,
      lastModified: CONTACT_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...pages.map((p) => ({
      url: `${SITE_URL}/${p.slug}`,
      lastModified: p.updated,
      changeFrequency: "monthly" as const,
      priority: ["faq", "property-management", "about"].includes(p.slug) ? 0.6 : 0.8,
      images: [absUrl(p.image.src)],
    })),
  ];
}
