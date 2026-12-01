import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { UNITS } from "@/data/units";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  // TODO: add /about and /contact once those pages exist.
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...UNITS.map((u) => ({
      url: `${SITE_URL}/stays/${u.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: u.images.map((p) => `${SITE_URL}${p.src}`),
    })),
  ];
}
