import { EMAIL, LANDLINE, OFFICE, SITE, SOCIAL, WHATSAPP_DISPLAY } from "@/config/site";
import { areaLabel } from "@/lib/areas";
import { getAreas, getContent } from "@/lib/content";
import { waLink } from "@/lib/whatsapp";
import styles from "./ContactCta.module.css";

/** "Tell us your dates." contact section: WhatsApp, email, phone, map links and Google review link. */
export default async function ContactCta() {
  const { settings: s } = await getContent();
  const areas = await getAreas();
  return (
    <section id="contact" aria-labelledby="contact-title" className={`container ${styles.section}`}>
      <div data-reveal>
        <h2 id="contact-title" className={`section-title ${styles.title}`}>
          Tell us your dates.
        </h2>
        <p className={styles.lead}>We reply fast on WhatsApp, usually within minutes.</p>
        <div className={styles.buttons}>
          <a
            href={waLink("Hi Just Move, I'd like to check availability.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--gold btn--lg"
            data-track="whatsapp_click"
            data-track-label="contact"
          >
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent("Booking enquiry")}`}
            className="btn btn--outline btn--lg"
            data-track="email_click"
          >
            Email {EMAIL}
          </a>
          <a href={`tel:${LANDLINE.tel}`} className="btn btn--outline btn--lg" data-track="phone_click">
            Call {LANDLINE.display}
          </a>
        </div>
        <p className={styles.facts}>
          Check-in {s.checkIn} · Check-out {s.checkOut} · {s.discounts.weekly}% off weekly,{" "}
          {s.discounts.monthly}% off monthly
        </p>

        {/* Map links for the office and every area with listings */}
        <ul className={styles.places}>
          <li>
            <span className={styles.placeLabel}>Office (Blue Area)</span>
            <a href={OFFICE.mapsUrl} target="_blank" rel="noopener noreferrer">
              {OFFICE.display}
            </a>
            <span className={styles.hours}>{OFFICE.hours.display}</span>
          </li>
          {areas.map((l) => (
            <li key={l.name}>
              <span className={styles.placeLabel}>{areaLabel(l)}</span>
              <a href={l.mapUrl} target="_blank" rel="noopener noreferrer">
                {l.address}
              </a>
            </li>
          ))}
        </ul>

        <a href={SOCIAL.googleReview} target="_blank" rel="noopener noreferrer" className={styles.review}>
          ★ Stayed with us? Leave us a Google review
        </a>
      </div>
    </section>
  );
}
