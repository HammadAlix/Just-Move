import type { Metadata } from "next";
import Link from "next/link";
import { JsonLdScript, ORG_ID } from "@/components/JsonLd/JsonLd";
import { EMAIL, LANDLINE, OFFICE, SITE_URL, SOCIAL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/config/site";
import { areaHref, areaLabel } from "@/lib/areas";
import { getAreas } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";
import styles from "./page.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Contact Just Move: WhatsApp, Phone & Office in Islamabad",
  description:
    "Contact Just Move LLP to book a serviced apartment in Islamabad: WhatsApp +92 332 7247248, call +92 51 8483248 or visit our Blue Area office, Mon–Sat 10–18.",
  path: "/contact",
});

/** Contact page: every way to reach us, the office and both apartment locations. */
// The apartment list comes from the dashboard
export const revalidate = 60;

export default async function ContactPage() {
  const areas = await getAreas();
  const url = `${SITE_URL}/contact`;
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${url}#webpage`,
    url,
    name: "Contact Just Move LLP",
    inLanguage: "en-PK",
    about: { "@id": ORG_ID },
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Contact", item: url },
    ],
  };

  return (
    <>
      <JsonLdScript data={contactSchema} />
      <JsonLdScript data={breadcrumb} />

      <div className={`container ${styles.wrap}`}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Contact</li>
          </ol>
        </nav>

        <header className={styles.header}>
          <p className="eyebrow">Contact us</p>
          <h1 className={`section-title ${styles.title}`}>
            Talk to <em>Just Move</em>
          </h1>
          <p className={styles.intro}>
            The fastest way to book is WhatsApp: send your dates and number of guests and we usually reply within minutes.
            For property services, call or visit our office in Blue Area.
          </p>
        </header>

        {/* Ways to reach us */}
        <ul className={styles.cards}>
          <li className={`${styles.card} ${styles.cardMain}`}>
            <span className={styles.cardLabel}>WhatsApp (bookings)</span>
            <a href={waLink("Hi Just Move, I'd like to check availability.")} target="_blank" rel="noopener noreferrer" className={styles.cardValue}>
              {WHATSAPP_DISPLAY}
            </a>
            <span className={styles.cardNote}>Fastest reply, from anywhere in the world</span>
            <a href={waLink("Hi Just Move, I'd like to check availability.")} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
              Message us
            </a>
          </li>
          <li className={styles.card}>
            <span className={styles.cardLabel}>Office phone</span>
            <a href={`tel:${LANDLINE.tel}`} className={styles.cardValue}>
              {LANDLINE.display}
            </a>
            <span className={styles.cardNote}>{OFFICE.hours.display}</span>
          </li>
          <li className={styles.card}>
            <span className={styles.cardLabel}>Email</span>
            <a href={`mailto:${EMAIL}`} className={styles.cardValue}>
              {EMAIL}
            </a>
            <span className={styles.cardNote}>For bookings, invoices and property services</span>
          </li>
          <li className={styles.card}>
            <span className={styles.cardLabel}>Mobile</span>
            <a href={`tel:+${WHATSAPP_NUMBER}`} className={styles.cardValue}>
              {WHATSAPP_DISPLAY}
            </a>
            <span className={styles.cardNote}>Same number as WhatsApp</span>
          </li>
        </ul>

        {/* Office */}
        <section aria-labelledby="office" className={styles.office}>
          <div className={styles.officeText}>
            <h2 id="office" className={styles.h2}>
              Our office
            </h2>
            <address className={styles.address}>{OFFICE.display}</address>
            <p className={styles.hours}>Open {OFFICE.hours.display}</p>
            <a href={OFFICE.mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.textLink}>
              Get directions in Google Maps →
            </a>
          </div>
          <div className={styles.map}>
            <iframe
              title="Map of the Just Move office in Blue Area, Islamabad"
              src={`https://maps.google.com/maps?q=${encodeURIComponent("Adeel Plaza, Blue Area, Islamabad")}&z=16&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        {/* Apartments */}
        <section aria-labelledby="apartments" className={styles.section}>
          <h2 id="apartments" className={styles.h2}>
            Where the apartments are
          </h2>
          <ul className={styles.places}>
            {areas.map((l) => (
              <li key={l.name} className={styles.place}>
                <span className={styles.cardLabel}>{areaLabel(l)}</span>
                <span className={styles.placeAddress}>{l.address}</span>
                {l.blurb && <span className={styles.cardNote}>{l.blurb}</span>}
                <span className={styles.placeLinks}>
                  <a href={l.mapUrl} target="_blank" rel="noopener noreferrer" className={styles.textLink}>
                    Open in Google Maps →
                  </a>
                  <Link href={areaHref(l)} className={styles.textLink}>
                    See {l.units.length > 1 ? `the ${l.name} apartments` : l.units[0].name} →
                  </Link>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Reviews + social */}
        <section aria-labelledby="follow" className={styles.section}>
          <h2 id="follow" className={styles.h2}>
            Reviews and social
          </h2>
          <ul className={styles.social}>
            <li>
              <a href={SOCIAL.googleReview} target="_blank" rel="noopener noreferrer">
                ★ Leave us a Google review
              </a>
            </li>
            <li>
              <a href={SOCIAL.airbnb} target="_blank" rel="noopener noreferrer">
                Read our reviews on Airbnb
              </a>
            </li>
            <li>
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </li>
          </ul>
          <p className={styles.faqLine}>
            Questions about check-in, discounts or house rules? See our <Link href="/faq">frequently asked questions</Link>.
          </p>
        </section>
      </div>
    </>
  );
}
