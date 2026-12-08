import Link from "next/link";
import { EMAIL, LANDLINE, OFFICE, SITE, SOCIAL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/config/site";
import { getContent } from "@/lib/content";
import styles from "./Footer.module.css";

/** Site footer: business details (from config/site.ts) and links to every stay and landing page. */
export default async function Footer() {
  const { units, pages } = await getContent();
  const explore = pages.filter((p) => !["faq", "property-management", "about", "list-your-property"].includes(p.slug));

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        {/* Business details: keep identical to the Google Business Profile */}
        <div className={styles.brandCol}>
          <p className={styles.brand}>{SITE.legalName}</p>
          <address className={styles.address}>
            <a href={OFFICE.mapsUrl} target="_blank" rel="noopener noreferrer">
              {OFFICE.display}
            </a>
          </address>
          <ul className={styles.contact}>
            <li>
              WhatsApp:{" "}
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="footer">
                {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              Office:{" "}
              <a href={`tel:${LANDLINE.tel}`} data-track="phone_click">
                {LANDLINE.display}
              </a>
            </li>
            <li>
              Email:{" "}
              <a href={`mailto:${EMAIL}`} data-track="email_click">
                {EMAIL}
              </a>
            </li>
            <li>Office hours: {OFFICE.hours.display}</li>
          </ul>
        </div>

        <nav aria-label="Stays" className={styles.col}>
          <p className={styles.heading}>Stays</p>
          <ul>
            {units.map((u) => (
              <li key={u.slug}>
                <Link href={`/stays/${u.slug}`}>{u.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Explore" className={styles.col}>
          <p className={styles.heading}>Explore</p>
          <ul>
            {explore.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`}>{p.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className={styles.col}>
          <p className={styles.heading}>Just Move LLP</p>
          <ul>
            <li>
              <Link href="/about">About us</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/list-your-property">List your property</Link>
            </li>
            <li>
              <Link href="/property-management">Property management</Link>
            </li>
            <li>
              <Link href="/faq">FAQ</Link>
            </li>
            <li>
              <a href={SOCIAL.googleReview} target="_blank" rel="noopener noreferrer">
                Leave us a Google review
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
            <li>
              <a href={SOCIAL.airbnb} target="_blank" rel="noopener noreferrer" data-track="airbnb_click" data-track-label="footer">
                Airbnb
              </a>
            </li>
            <li>
              <a href={SOCIAL.booking} target="_blank" rel="noopener noreferrer" data-track="booking_click" data-track-label="footer">
                Booking.com
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className={`container ${styles.bottom}`}>
        <span>
          © {new Date().getFullYear()} {SITE.legalName} · {SITE.tagline}
        </span>
      </div>
    </footer>
  );
}
