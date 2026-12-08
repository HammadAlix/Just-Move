import { cache } from "react";
import { mapsLink } from "@/config/site";
import { CONTENT_REVALIDATE, SANITY } from "@/config/sanity";
import { SEED_PAGES } from "@/data/landing-pages";
import { SEED_REVIEWS, SEED_SETTINGS } from "@/data/settings";
import { SEED_UNITS } from "@/data/units";
import { formatPKR } from "@/lib/format";
import type { Area, Content, LandingPage, Photo, Review, Settings, Unit, UnitInput, UnitLite } from "@/lib/types";

/**
 * Where every page gets its content.
 *
 * Live site: read from the Sanity dashboard. The result is cached and refreshed at most
 * every CONTENT_REVALIDATE seconds, so a Publish in the dashboard shows up within about a
 * minute. If Sanity can't be reached or returns broken data, this throws, and Next.js keeps
 * serving the last good version of the page.
 *
 * Offline development (NEXT_PUBLIC_SANITY_PROJECT_ID=""): the seed data in data/ is used.
 */
export const getContent = cache(async (): Promise<Content> => {
  const raw = SANITY.projectId ? await fetchFromSanity() : seedContent();
  return fillPlaceholders(raw);
});

export async function getUnit(slug: string) {
  return (await getContent()).units.find((u) => u.slug === slug);
}

export async function getLanding(slug: string) {
  return (await getContent()).pages.find((p) => p.slug === slug);
}

export const toLite = (u: Unit): UnitLite => ({
  slug: u.slug,
  name: u.name,
  tag: u.tag,
  priceFrom: u.priceFrom,
  guests: u.guests,
});

/**
 * The places where listings are, grouped by area name in listing order
 * (e.g. "Top City-1" with four apartments, "F-11" with one). A listing in a new area
 * adds a new place automatically.
 */
export async function getAreas(): Promise<Area[]> {
  const areas = new Map<string, Area>();
  for (const u of (await getContent()).units) {
    const key = u.area.trim().toLowerCase();
    const a = areas.get(key);
    if (a) {
      a.units.push({ slug: u.slug, name: u.name });
      a.page ??= u.areaPage;
      a.geo ??= u.geo;
    } else {
      areas.set(key, {
        name: u.area,
        address: u.address,
        city: u.city,
        mapUrl: u.mapUrl,
        blurb: u.areaBlurb,
        geo: u.geo,
        page: u.areaPage,
        units: [{ slug: u.slug, name: u.name }],
      });
    }
  }
  return [...areas.values()];
}

/** Fills in a listing's defaults: tag → area, map link → address search, discounts → site-wide. */
function resolveUnit(u: UnitInput, s: Settings): Unit {
  const pct = (v: number | null | undefined, fallback: number) => (typeof v === "number" && v >= 0 ? v : fallback);
  const { weeklyDiscount, monthlyDiscount, ...rest } = u;
  return {
    ...rest,
    tag: u.tag || u.area,
    mapUrl: u.mapUrl || mapsLink(u.address),
    discounts: { weekly: pct(weeklyDiscount, s.discounts.weekly), monthly: pct(monthlyDiscount, s.discounts.monthly) },
  };
}

// ─────────────────────────────────────────────────────────────
// Seed data (offline development)
// ─────────────────────────────────────────────────────────────

function seedContent(): Content {
  return {
    units: SEED_UNITS.map((u) => resolveUnit(u, SEED_SETTINGS)),
    hidden: [],
    settings: SEED_SETTINGS,
    reviews: SEED_REVIEWS,
    pages: SEED_PAGES,
  };
}

// ─────────────────────────────────────────────────────────────
// Sanity
// ─────────────────────────────────────────────────────────────

const IMAGE = `{ "src": asset->url, alt, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height }`;

const QUERY = `{
  "units": *[_type == "apartment" && !(_id in path("drafts.**"))] | order(order asc, name asc) {
    "slug": slug.current, name, tag, area, address, city, mapUrl,
    "geo": select(defined(lat) && defined(lng) => { lat, lng }),
    areaBlurb, "areaPage": areaPage->slug.current, weeklyDiscount, monthlyDiscount,
    guests, bedrooms, seoTitle, seoDescription,
    "updated": _updatedAt, beds, baths, priceFrom, summary, description, idealFor,
    highlights[]{ title, text }, amenities, "images": photos[]${IMAGE}, airbnbUrl, bookingUrl,
    "visible": coalesce(visible, true)
  },
  "settings": *[_id == "siteSettings"][0] {
    "rating": { "value": ratingValue, "count": ratingCount },
    "discounts": { "weekly": weeklyDiscount, "monthly": monthlyDiscount },
    checkIn, checkOut,
    "heroSlides": heroSlides[]{ "src": image.asset->url, "alt": image.alt, label }
  },
  "reviews": *[_id == "guestReviews"][0].reviews[]{ quote, name, source, stars, stay },
  "pages": *[_type == "landingPage" && !(_id in path("drafts.**"))] {
    "slug": slug.current, label, target, seoTitle, seoDescription, eyebrow, h1, intro,
    "image": image${IMAGE}, sections[]{ heading, paragraphs, bullets }, "stays": stays[]->slug.current,
    "related": related[]->slug.current, faq[]{ q, a }, schemaType, whatsapp, "updated": _updatedAt
  }
}`;

type RawUnit = UnitInput & { visible: boolean };
type Raw = { units: RawUnit[]; settings: Settings | null; reviews: Review[] | null; pages: LandingPage[] };

async function fetchFromSanity(): Promise<Content> {
  const { projectId, dataset, apiVersion } = SANITY;
  const url = `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(QUERY)}`;
  const res = await fetch(url, { next: { revalidate: CONTENT_REVALIDATE, tags: ["content"] } });
  if (!res.ok) throw new Error(`Sanity request failed: ${res.status} ${await res.text()}`);
  const { result } = (await res.json()) as { result: Raw };
  return validate(result);
}

const date = (iso: string) => (iso ?? "").slice(0, 10);
const str = (v: unknown) => (typeof v === "string" ? v : "");
const strs = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && x.trim() !== "") : []);
const photos = (v: unknown): Photo[] =>
  (Array.isArray(v) ? v : []).filter((p): p is Photo => !!p?.src && p.width > 0 && p.height > 0).map((p) => ({ ...p, alt: str(p.alt) }));

/**
 * Turns what Sanity returned into the shapes the site uses, dropping anything incomplete.
 * The dashboard already requires these fields, so this is a second safety net: a half-filled
 * listing is left out rather than breaking a page.
 */
function validate(r: Raw): Content {
  const s = r.settings;
  if (!s) throw new Error("Sanity: the Site settings document is missing");

  const settings: Settings = {
    rating: { value: Number(s.rating?.value) || 0, count: Number(s.rating?.count) || 0 },
    discounts: { weekly: Number(s.discounts?.weekly) || 0, monthly: Number(s.discounts?.monthly) || 0 },
    checkIn: str(s.checkIn) || "2:00 PM",
    checkOut: str(s.checkOut) || "12:00 PM",
    heroSlides: (s.heroSlides ?? []).filter((h) => h?.src).map((h) => ({ src: h.src, alt: str(h.alt), label: str(h.label) })),
  };
  if (settings.heroSlides.length === 0) settings.heroSlides = SEED_SETTINGS.heroSlides;

  const all = (r.units ?? []).filter(
    (u) => u.slug && u.name && u.area && u.address && u.priceFrom > 0 && photos(u.images).length > 0,
  );
  const units: Unit[] = all
    .filter((u) => u.visible)
    .map(({ visible: _v, ...u }) =>
      resolveUnit(
        {
          ...u,
          city: str(u.city) || "Islamabad",
          areaBlurb: str(u.areaBlurb),
          areaPage: u.areaPage || undefined,
          geo: u.geo ?? undefined,
          seoTitle: str(u.seoTitle) || `${u.name} | Just Move`,
          seoDescription: str(u.seoDescription),
          updated: date(u.updated),
          beds: str(u.beds),
          summary: str(u.summary),
          description: str(u.description),
          idealFor: str(u.idealFor),
          highlights: (u.highlights ?? []).filter((h) => h?.title),
          amenities: strs(u.amenities),
          images: photos(u.images),
          bookingUrl: u.bookingUrl || undefined,
        },
        settings,
      ),
    );
  if (units.length === 0) throw new Error("Sanity: no apartments to show");

  const hidden = all.filter((u) => !u.visible).map((u) => ({ slug: u.slug, areaPage: u.areaPage || undefined }));

  const pages: LandingPage[] = (r.pages ?? [])
    .filter((p) => p.slug && p.h1 && p.image?.src)
    .map((p) => ({
      ...p,
      image: { ...p.image, alt: str(p.image.alt) },
      sections: (p.sections ?? []).map((x) => ({ heading: str(x.heading), paragraphs: strs(x.paragraphs), bullets: strs(x.bullets) })),
      stays: strs(p.stays),
      related: strs(p.related),
      faq: p.faq?.filter((f) => f?.q && f?.a),
      schemaType: p.schemaType || undefined,
      updated: date(p.updated),
    }));

  const reviews = (r.reviews ?? []).filter((x) => x?.quote && (x.source === "airbnb" || x.source === "booking"));

  return { units, hidden, settings, reviews, pages };
}

// ─────────────────────────────────────────────────────────────
// Placeholders: {weekly} {monthly} {checkIn} {checkOut} {rating} {from} {price} {price:<slug>}
// ─────────────────────────────────────────────────────────────

function fillPlaceholders(c: Content): Content {
  const { settings: s } = c;
  const prices = new Map(c.units.map((u) => [u.slug, u.priceFrom]));
  const from = Math.min(...c.units.map((u) => u.priceFrom));
  const vars: Record<string, string> = {
    weekly: String(s.discounts.weekly),
    monthly: String(s.discounts.monthly),
    checkIn: s.checkIn,
    checkOut: s.checkOut,
    rating: String(s.rating.value),
    from: formatPKR(from),
  };
  const fill = (text: string, own?: number): string =>
    text.replace(/\{(\w+)(?::([\w-]+))?\}/g, (m, key: string, slug?: string) => {
      if (key === "price") {
        const n = slug ? prices.get(slug) : own;
        return n ? formatPKR(n) : formatPKR(from);
      }
      return vars[key] ?? m;
    });
  const SKIP = new Set(["src", "slug", "mapUrl", "airbnbUrl", "bookingUrl", "areaPage"]);
  const deep = <T>(v: T, own?: number): T => {
    if (typeof v === "string") return fill(v, own) as T;
    if (Array.isArray(v)) return v.map((x) => deep(x, own)) as T;
    if (v && typeof v === "object")
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, SKIP.has(k) ? x : deep(x, own)])) as T;
    return v;
  };
  return {
    ...c,
    units: c.units.map((u) => deep(u, u.priceFrom)),
    pages: deep(c.pages),
  };
}
