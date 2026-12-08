/**
 * Writes the site's seed data (data/*.ts + photos in public/) as a Sanity import file.
 * Run from the repo root:
 *   npx tsx studio/scripts/export-seed.ts > studio/seed.ndjson
 *   cd studio && npx sanity dataset import seed.ndjson production --replace
 *
 * Document ids are fixed (apt-<slug>, page-<slug>, siteSettings, guestReviews), so running it
 * again overwrites the same documents instead of creating copies. Images are uploaded once
 * (Sanity skips files it already has).
 */
import path from "node:path";
import { pathToFileURL } from "node:url";
import { SEED_PAGES } from "../../data/landing-pages";
import { SEED_REVIEWS, SEED_SETTINGS } from "../../data/settings";
import { SEED_UNITS } from "../../data/units";

const ROOT = path.resolve(__dirname, "../..");
let k = 0;
const key = () => `k${(k++).toString(36).padStart(4, "0")}`;

const image = (src: string, alt: string) => ({
  _type: "image",
  alt,
  _sanityAsset: `image@${pathToFileURL(path.join(ROOT, "public", src)).href}`,
});

const docs: object[] = [];

SEED_UNITS.forEach((u, i) => {
  docs.push({
    _id: `apt-${u.slug}`,
    _type: "apartment",
    visible: true,
    order: (i + 1) * 10,
    name: u.name,
    slug: { _type: "slug", current: u.slug },
    ...(u.tag ? { tag: u.tag } : {}),
    area: u.area,
    address: u.address,
    city: u.city,
    ...(u.geo ? { lat: u.geo.lat, lng: u.geo.lng } : {}),
    areaBlurb: u.areaBlurb,
    ...(u.areaPage ? { areaPage: { _type: "reference", _ref: `page-${u.areaPage}`, _weak: true } } : {}),
    guests: u.guests,
    bedrooms: u.bedrooms,
    beds: u.beds,
    baths: u.baths,
    priceFrom: u.priceFrom,
    summary: u.summary,
    description: u.description,
    idealFor: u.idealFor,
    highlights: u.highlights.map((h) => ({ _key: key(), _type: "highlight", ...h })),
    amenities: u.amenities,
    photos: u.images.map((p) => ({ _key: key(), ...image(p.src, p.alt) })),
    airbnbUrl: u.airbnbUrl,
    ...(u.bookingUrl ? { bookingUrl: u.bookingUrl } : {}),
    seoTitle: u.seoTitle,
    seoDescription: u.seoDescription,
  });
});

docs.push({
  _id: "siteSettings",
  _type: "siteSettings",
  weeklyDiscount: SEED_SETTINGS.discounts.weekly,
  monthlyDiscount: SEED_SETTINGS.discounts.monthly,
  checkIn: SEED_SETTINGS.checkIn,
  checkOut: SEED_SETTINGS.checkOut,
  ratingValue: SEED_SETTINGS.rating.value,
  ratingCount: SEED_SETTINGS.rating.count,
  heroSlides: SEED_SETTINGS.heroSlides.map((s) => ({ _key: key(), _type: "slide", label: s.label, image: image(s.src, s.alt) })),
});

docs.push({
  _id: "guestReviews",
  _type: "guestReviews",
  reviews: SEED_REVIEWS.map((r) => ({ _key: key(), _type: "review", ...r })),
});

for (const p of SEED_PAGES) {
  docs.push({
    _id: `page-${p.slug}`,
    _type: "landingPage",
    label: p.label,
    slug: { _type: "slug", current: p.slug },
    target: p.target,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
    eyebrow: p.eyebrow,
    h1: p.h1,
    intro: p.intro,
    image: image(p.image.src, p.image.alt),
    sections: p.sections.map((s) => ({
      _key: key(),
      _type: "section",
      heading: s.heading,
      paragraphs: s.paragraphs,
      ...(s.bullets?.length ? { bullets: s.bullets } : {}),
    })),
    stays: p.stays.map((s) => ({ _key: key(), _type: "reference", _ref: `apt-${s}`, _weak: true })),
    related: p.related.map((s) => ({ _key: key(), _type: "reference", _ref: `page-${s}`, _weak: true })),
    ...(p.faq ? { faq: p.faq.map((f) => ({ _key: key(), _type: "qa", ...f })) } : {}),
    ...(p.schemaType ? { schemaType: p.schemaType } : {}),
    whatsapp: p.whatsapp,
  });
}

process.stdout.write(docs.map((d) => JSON.stringify(d)).join("\n") + "\n");
