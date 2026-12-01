import Image from "next/image";
import Link from "next/link";
import BookingBar from "@/components/BookingBar";
import HeroCarousel, { type Slide } from "@/components/HeroCarousel";
import JsonLd from "@/components/JsonLd";
import LocationMap from "@/components/LocationMap";
import { EMAIL, LOCATIONS, REVIEWS, SITE, WHATSAPP_DISPLAY } from "@/config/site";
import { UNITS, formatPKR } from "@/data/units";
import { bookingMessage, waLink } from "@/lib/whatsapp";

const container = "mx-auto max-w-[1400px] px-5 md:px-10";
const eyebrow = "mb-3.5 text-[13px] uppercase tracking-[5px] text-gold";

const HERO_SLIDES: Slide[] = [
  { src: "/images/hero-2bed.jpg", alt: "Lounge of the 2 Bedroom Retreat", label: "2 Bedroom Retreat" },
  { src: "/images/hero-1bed.jpg", alt: "Lounge of the 1 Bedroom Suite with backlit marble wall", label: "1 Bedroom Suite" },
  { src: "/images/hero-303.jpg", alt: "Studio Retreat 303 with chandelier and marble TV wall", label: "Studio Retreat 303" },
];

const SELLING_POINTS = [
  "10 min to ISB Airport",
  "Self check-in, any hour",
  "Free welcome snacks",
  "Weekly & monthly rates",
];

const PERKS = [
  { t: "Self check-in", d: "Arrive any hour, even for a 4 AM flight." },
  { t: "Welcome tray", d: "Snacks, tea, coffee and bottled water." },
  { t: "Fast Wi-Fi & Smart TV", d: "Work calls and Netflix, no problem." },
  { t: "Hotel-fresh linen", d: "Crisp bedding and towels every stay." },
  { t: "Full kitchens", d: "Cook your own meals on longer stays." },
  { t: "On-site help", d: "Our team is a message away." },
];

export default function Home() {
  const review = REVIEWS[0];

  return (
    <>
      <JsonLd />

      {/* ── Hero ───────────────────────────────────────── */}
      <header className={`${container} pt-2`}>
        <div className="relative overflow-hidden rounded-[24px] border border-line md:rounded-[32px] lg:h-[660px]">
          <HeroCarousel slides={HERO_SLIDES} />
          <div className="relative max-w-[860px] px-6 pt-14 pb-28 sm:px-12 sm:pt-20 sm:pb-36 lg:px-18 lg:pt-25 lg:pb-0">
            <p className="text-[11px] tracking-[3px] text-gold uppercase sm:text-sm sm:tracking-[5px] lg:text-base">
              Serviced apartments · Islamabad
            </p>
            <h1 className="mt-6 mb-6 font-serif text-[44px] leading-[1.02] font-medium text-heading min-[400px]:text-[50px] sm:text-[76px] lg:text-[96px]">
              Hotel comfort.
              <br />
              <span className="text-gold italic">Home privacy.</span>
            </h1>
            <p className="max-w-[640px] text-[17px] leading-relaxed text-hero sm:text-xl lg:text-[22px]">
              Studios and 1–2 bedroom apartments 10 minutes from Islamabad International Airport, plus a
              2-bedroom home in F-11.
            </p>
          </div>
        </div>
        <BookingBar />
      </header>

      {/* ── Selling points strip ───────────────────────── */}
      <section aria-label="Highlights" className={`${container} pt-14 md:pt-18`}>
        <ul className="grid grid-cols-2 gap-x-5 gap-y-4 border-y border-line py-6.5 text-[15px] tracking-[1px] text-muted md:flex md:flex-wrap md:justify-between md:gap-5">
          {SELLING_POINTS.map((s) => (
            <li key={s}>
              <span className="text-gold" aria-hidden="true">
                ◆
              </span>{" "}
              {s}
            </li>
          ))}
        </ul>
      </section>

      {/* ── Stays ──────────────────────────────────────── */}
      <section id="stays" aria-labelledby="stays-title" className={`${container} pt-20 pb-15 md:pt-27.5`}>
        <div data-reveal className="mb-10 flex flex-wrap items-end justify-between gap-5 md:mb-14">
          <div>
            <p className={eyebrow}>Our stays</p>
            <h2 id="stays-title" className="font-serif text-[44px] leading-[1.02] font-medium text-heading md:text-[64px]">
              Five homes,
              <br />
              <span className="text-gold italic">one standard.</span>
            </h2>
          </div>
          <p className="max-w-[420px] text-[17px] leading-relaxed text-muted">
            From a quick airport layover to a month-long work trip, there&apos;s a space that fits.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          {UNITS.map((u) => (
            <article
              key={u.slug}
              data-reveal
              className="group relative grid items-center gap-6 rounded-3xl border border-line bg-card p-4 transition-colors hover:border-gold/45 sm:p-5 md:grid-cols-[minmax(0,380px)_minmax(0,1fr)] md:gap-9 lg:grid-cols-[380px_minmax(0,1fr)_210px]"
            >
              <div className="relative h-56 overflow-hidden rounded-2xl sm:h-60">
                <Image
                  src={u.images[0].src}
                  alt={u.images[0].alt}
                  fill
                  sizes="(min-width: 768px) 380px, 100vw"
                  className="zoom-img object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-ink/70 px-3 py-1.5 text-xs tracking-[1px] text-heading backdrop-blur">
                  {u.images.length} photos
                </span>
              </div>
              <div className="min-w-0 px-1 md:px-0">
                <div className="text-xs uppercase tracking-[3px] text-gold">
                  {u.tag} · Up to {u.guests} guests
                </div>
                <h3 className="my-2.5 font-serif text-[32px] font-medium text-heading md:text-[38px]">
                  {/* Stretched link: the whole card opens the stay page */}
                  <Link
                    href={`/stays/${u.slug}`}
                    className="after:absolute after:inset-0 after:rounded-3xl after:content-[''] group-hover:text-gold-hi"
                  >
                    {u.name}
                  </Link>
                </h3>
                <p className="max-w-[520px] text-base leading-relaxed text-muted">{u.summary}</p>
                <span className="mt-3 inline-block text-[13px] uppercase tracking-[2px] text-gold" aria-hidden="true">
                  View photos &amp; details <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-3.5 px-1 md:col-start-2 md:px-0 lg:col-start-auto lg:flex-col lg:items-start lg:justify-start">
                <div>
                  <span className="text-sm text-muted">from</span>
                  <div className="font-serif text-[34px] leading-tight text-gold">{formatPKR(u.priceFrom)}</div>
                  <span className="text-sm text-muted">per night</span>
                </div>
                <a
                  href={waLink(bookingMessage({ unit: u.name }))}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${u.name} on WhatsApp`}
                  className="relative z-10 rounded-full border border-gold px-6 py-3 text-[13px] font-medium uppercase tracking-[1.5px] text-gold hover:bg-gold hover:text-ink-2"
                >
                  Enquire
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Experience (cream) ─────────────────────────── */}
      <section id="why" aria-labelledby="why-title" className="bg-cream text-ink-2">
        <div className={`${container} flex flex-wrap items-center gap-12 py-20 md:gap-16 md:py-27.5`}>
          <div data-reveal className="grid min-w-0 flex-[1_1_520px] grid-cols-2 gap-3 sm:gap-4">
            <div className="group relative h-[340px] overflow-hidden rounded-[220px_220px_16px_16px] sm:h-[540px]">
              <Image
                src="/images/stays/studio-retreat-303/01.jpg"
                alt="Studio Retreat 303 with its marble TV wall"
                fill
                sizes="(min-width: 1024px) 300px, 50vw"
                className="zoom-img object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col gap-3 sm:gap-4">
              {[
                { src: "/images/stays/1-bedroom-suite/01.jpg", alt: "Lounge of the 1 Bedroom Suite" },
                { src: "/images/stays/2-bedroom-retreat/03.jpg", alt: "King bedroom in the 2 Bedroom Retreat" },
              ].map((img) => (
                <div key={img.src} className="group relative h-[164px] overflow-hidden rounded-2xl sm:h-[262px]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 300px, 50vw"
                    className="zoom-img object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>

          <div data-reveal className="min-w-0 flex-[1_1_460px]">
            <p className="mb-3.5 text-[13px] font-medium uppercase tracking-[5px] text-gold-deep">
              The Just Move experience
            </p>
            <h2 id="why-title" className="mb-10 font-serif text-[40px] leading-[1.05] font-medium md:text-[54px]">
              Every detail, ready before you arrive
            </h2>
            <ol className="grid gap-x-7 gap-y-7.5 sm:grid-cols-2">
              {PERKS.map((p, i) => (
                <li key={p.t}>
                  <div className="mb-1.5 font-serif text-2xl text-gold-dark italic" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mb-1.5 text-[17px] font-semibold">{p.t}</h3>
                  <p className="text-[15px] leading-[1.55] text-cream-body">{p.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Review band ────────────────────────────────── */}
      <section aria-label="Guest review" className={`${container} pt-20 pb-15 md:pt-27.5`}>
        <figure
          data-reveal
          className="flex flex-wrap items-center gap-8 rounded-[28px] bg-gold p-8 text-ink-2 sm:p-12 lg:gap-10 lg:p-18"
        >
          <blockquote className="min-w-0 flex-[1_1_520px] font-serif text-[28px] leading-[1.3] italic md:text-[38px]">
            “{review.quote}”
          </blockquote>
          <figcaption className="flex-[0_1_260px] text-[15px] leading-relaxed">
            <strong className="text-[17px] font-semibold">{review.name}</strong>
            <br />
            Stayed in {review.stay} · {review.stars}★
          </figcaption>
        </figure>
      </section>

      {/* ── Location ───────────────────────────────────── */}
      <section id="location" aria-labelledby="location-title" className={`${container} flex flex-wrap gap-12 py-16 md:py-20`}>
        <div data-reveal className="min-w-0 flex-[1_1_400px]">
          <p className={eyebrow}>Location</p>
          <h2 id="location-title" className="mb-7 font-serif text-[40px] font-medium text-heading md:text-[52px]">
            Where you&apos;ll be
          </h2>
          {LOCATIONS.map((l, i) => (
            <div key={l.id} className={`border-t border-line py-6 ${i === LOCATIONS.length - 1 ? "border-b" : ""}`}>
              <h3 className="mb-1.5 text-lg font-medium text-heading">{l.name}</h3>
              <p className="text-base leading-relaxed text-muted">{l.blurb}</p>
              <p className="mt-1 text-sm text-faint">{l.address}</p>
            </div>
          ))}
        </div>
        <LocationMap />
      </section>

      {/* ── CTA ────────────────────────────────────────── */}
      <section id="contact" aria-labelledby="contact-title" className={`${container} pt-18 pb-22 text-center md:pt-22.5 md:pb-27.5`}>
        <div data-reveal>
          <h2 id="contact-title" className="mb-4.5 font-serif text-[48px] font-medium text-heading md:text-[68px]">
            Tell us your dates.
          </h2>
          <p className="mx-auto mb-9.5 max-w-[500px] text-lg leading-relaxed text-muted">
            We reply fast on WhatsApp, usually within minutes.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <a
              href={waLink("Hi Just Move, I'd like to check availability.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gold px-8.5 py-4.75 text-sm font-semibold uppercase tracking-[1.5px] text-ink-2 hover:bg-gold-hi"
            >
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent("Booking enquiry")}`}
              className="rounded-full border border-gold px-8.5 py-4.75 text-sm uppercase tracking-[1.5px] text-gold hover:bg-gold hover:text-ink-2"
            >
              Email {EMAIL}
            </a>
          </div>
          <p className="mt-8 text-sm text-faint">
            Check-in {SITE.checkIn} · Check-out {SITE.checkOut} · {SITE.discounts.weekly}% off weekly,{" "}
            {SITE.discounts.monthly}% off monthly
          </p>
        </div>
      </section>
    </>
  );
}
