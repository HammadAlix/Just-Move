import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import StayEnquiry from "@/components/StayEnquiry";
import { LOCATIONS, SITE, SITE_URL } from "@/config/site";
import { UNITS, formatPKR, getUnit } from "@/data/units";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return UNITS.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const u = getUnit((await params).slug);
  if (!u) return {};
  const where = u.location === "f11" ? "F-11 Islamabad" : "near Islamabad Airport";
  const title = `${u.name}: short-stay apartment ${where}`;
  const description = `${u.name} in ${u.tag}, Islamabad. ${u.guests} guests, ${u.beds}, from ${formatPKR(u.priceFrom)} per night. ${u.summary} Book on WhatsApp.`;
  return {
    title,
    description,
    alternates: { canonical: `/stays/${u.slug}` },
    openGraph: {
      title,
      description,
      url: `/stays/${u.slug}`,
      images: [{ url: u.images[0].src, width: u.images[0].width, height: u.images[0].height, alt: u.images[0].alt }],
    },
  };
}

const container = "mx-auto max-w-[1400px] px-5 md:px-10";

const RULES = [
  { k: "Check-in", v: `From ${SITE.checkIn}, self check-in` },
  { k: "Check-out", v: `By ${SITE.checkOut}` },
  { k: "Smoking", v: "Not allowed inside" },
  { k: "Pets", v: "Not allowed" },
  { k: "Long stays", v: `${SITE.discounts.weekly}% off weekly · ${SITE.discounts.monthly}% off monthly` },
];

export default async function StayPage({ params }: Props) {
  const u = getUnit((await params).slug);
  if (!u) notFound();
  const loc = LOCATIONS.find((l) => l.id === u.location)!;
  const others = UNITS.filter((x) => x.slug !== u.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Apartment",
        "@id": `${SITE_URL}/stays/${u.slug}#apartment`,
        name: u.name,
        description: u.description,
        url: `${SITE_URL}/stays/${u.slug}`,
        image: u.images.map((p) => `${SITE_URL}${p.src}`),
        occupancy: { "@type": "QuantitativeValue", maxValue: u.guests },
        numberOfBedrooms: u.slug.startsWith("studio") ? 0 : u.guests / 2,
        numberOfBathroomsTotal: u.baths,
        petsAllowed: false,
        address: { "@type": "PostalAddress", streetAddress: loc.address, addressLocality: "Islamabad", addressCountry: "PK" },
        amenityFeature: u.amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
        containedInPlace: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Stays", item: `${SITE_URL}/#stays` },
          { "@type": "ListItem", position: 3, name: u.name, item: `${SITE_URL}/stays/${u.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <div className={`${container} pt-4 md:pt-6`}>
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-faint">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-gold-hi">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/#stays" className="hover:text-gold-hi">
                Stays
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-muted">
              {u.name}
            </li>
          </ol>
        </nav>

        {/* ── Title ─────────────────────────────────── */}
        <header className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[3px] text-gold">
              {u.tag} · Up to {u.guests} guests
            </p>
            <h1 className="font-serif text-[44px] leading-none font-medium text-heading md:text-[68px]">{u.name}</h1>
          </div>
          <ul className="flex flex-wrap gap-2 text-sm text-body">
            {[`${u.guests} guests`, u.beds, `${u.baths} bath${u.baths > 1 ? "s" : ""}`, `★ ${SITE.rating.value} on Airbnb`].map((f) => (
              <li key={f} className="rounded-full border border-line bg-card px-4 py-2">
                {f}
              </li>
            ))}
          </ul>
        </header>

        <div className="-mt-3 mb-6 flex items-center justify-between gap-4 rounded-2xl border border-line bg-card px-5 py-4 lg:hidden">
          <p className="text-sm text-muted">
            from <span className="font-serif text-2xl text-gold">{formatPKR(u.priceFrom)}</span> / night
          </p>
          <a
            href="#enquire"
            className="rounded-full bg-gold px-4 py-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-ink-2 hover:bg-gold-hi"
          >
            Check dates
          </a>
        </div>

        <Gallery photos={u.images} name={u.name} />
      </div>

      {/* ── Body ─────────────────────────────────────── */}
      <div className={`${container} grid gap-12 pt-14 pb-20 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16 md:pt-18`}>
        <div className="min-w-0">
          <p className="mb-3.5 text-[13px] uppercase tracking-[5px] text-gold">About this stay</p>
          <p className="max-w-[680px] font-serif text-[26px] leading-[1.35] text-heading md:text-[30px]">{u.description}</p>
          <p className="mt-5 text-base text-muted">
            <span className="text-gold">Ideal for:</span> {u.idealFor}
          </p>

          <ol className="mt-12 grid gap-6 border-y border-line py-10 sm:grid-cols-3">
            {u.highlights.map((h, i) => (
              <li key={h.title}>
                <div className="mb-1.5 font-serif text-2xl text-gold italic" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h2 className="mb-1.5 text-[17px] font-medium text-heading">{h.title}</h2>
                <p className="text-[15px] leading-relaxed text-muted">{h.text}</p>
              </li>
            ))}
          </ol>

          <section aria-labelledby="amenities" className="mt-12">
            <h2 id="amenities" className="mb-6 font-serif text-[36px] font-medium text-heading">
              What&apos;s included
            </h2>
            <ul className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {u.amenities.map((a) => (
                <li key={a} className="flex gap-3 text-base text-body">
                  <span className="text-gold" aria-hidden="true">
                    ◆
                  </span>
                  {a}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="rules" className="mt-14">
            <h2 id="rules" className="mb-6 font-serif text-[36px] font-medium text-heading">
              House rules
            </h2>
            <dl className="divide-y divide-line rounded-2xl border border-line bg-card">
              {RULES.map((r) => (
                <div key={r.k} className="flex flex-wrap justify-between gap-2 px-5 py-4">
                  <dt className="text-sm uppercase tracking-[2px] text-muted">{r.k}</dt>
                  <dd className="text-base text-body">{r.v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="where" className="mt-14">
            <h2 id="where" className="mb-4 font-serif text-[36px] font-medium text-heading">
              Where you&apos;ll be
            </h2>
            <p className="text-lg text-heading">{loc.address}</p>
            <p className="mt-1 text-base text-muted">{loc.blurb}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm uppercase tracking-[2px] text-gold hover:text-gold-hi"
            >
              Open in Google Maps →
            </a>
          </section>
        </div>

        <aside id="enquire" className="scroll-mt-6 lg:sticky lg:top-6 lg:self-start" aria-label="Enquire">
          <StayEnquiry unit={u} />
        </aside>
      </div>

      {/* ── Other stays ─────────────────────────────── */}
      <section aria-labelledby="more" className="border-t border-line">
        <div className={`${container} py-20`}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 id="more" className="font-serif text-[40px] leading-none font-medium text-heading md:text-[52px]">
              More <span className="text-gold italic">stays</span>
            </h2>
            <Link href="/#stays" className="text-sm uppercase tracking-[2px] text-gold hover:text-gold-hi">
              View all →
            </Link>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/stays/${o.slug}`} className="group block">
                  <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-2xl border border-line">
                    <Image
                      src={o.images[0].src}
                      alt={o.images[0].alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="zoom-img object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <p className="text-xs uppercase tracking-[3px] text-gold">{o.tag}</p>
                  <h3 className="mt-1 font-serif text-[26px] font-medium text-heading group-hover:text-gold-hi">{o.name}</h3>
                  <p className="text-sm text-muted">from {formatPKR(o.priceFrom)} / night</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
