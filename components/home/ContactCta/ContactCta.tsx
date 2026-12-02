import { EMAIL, SITE, WHATSAPP_DISPLAY } from "@/config/site";
import { waLink } from "@/lib/whatsapp";
import styles from "./ContactCta.module.css";

/** "Tell us your dates." call to action with WhatsApp and email buttons. */
export default function ContactCta() {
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
          >
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Booking enquiry")}`} className="btn btn--outline btn--lg">
            Email {EMAIL}
          </a>
        </div>
        <p className={styles.facts}>
          Check-in {SITE.checkIn} · Check-out {SITE.checkOut} · {SITE.discounts.weekly}% off weekly,{" "}
          {SITE.discounts.monthly}% off monthly
        </p>
      </div>
    </section>
  );
}
