import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { LANDING_PAGES } from "@/data/landing-pages";
import { UNITS } from "@/data/units";

export const dynamic = "force-static";

/** Date the home page content last changed (YYYY-MM-DD). Update when editing the home page. */
const HOME_UPDATED = "2026-12-07";
/** Date the contact page last changed. */
const CONTACT_UPDATED = "2026-12-03";

/**
 * Built from the data files, so new stays and landing pages appear automatically.
 * lastmod comes from each page's own "updated" date, not the build time.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: HOME_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${SITE_URL}/images/hero-2-bedroom-retreat-lounge-top-city-1-islamabad-airport.jpg`, `${SITE_URL}/images/hero-1-bedroom-suite-lounge-top-city-1-islamabad-airport.jpg`, `${SITE_URL}/images/hero-studio-retreat-303-top-city-1-islamabad-airport.jpg`],
    },
    ...UNITS.map((u) => ({
      url: `${SITE_URL}/stays/${u.slug}`,
      lastModified: u.updated,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      images: u.images.map((p) => `${SITE_URL}${p.src}`),
    })),
    {
      url: `${SITE_URL}/contact`,
      lastModified: CONTACT_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...LANDING_PAGES.map((p) => ({
      url: `${SITE_URL}/${p.slug}`,
      lastModified: p.updated,
      changeFrequency: "monthly" as const,
      priority: ["faq", "property-management", "about"].includes(p.slug) ? 0.6 : 0.8,
      images: [`${SITE_URL}${p.image.src}`],
    })),
  ];
}
