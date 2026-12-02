import { SITE, SOCIAL } from "@/config/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={`container ${styles.footer}`}>
      <span>
        © {new Date().getFullYear()} {SITE.legalName} · {SITE.tagline}
      </span>
      <span>
        Also on{" "}
        <a href={SOCIAL.airbnb} target="_blank" rel="noopener noreferrer" className={styles.link}>
          Airbnb
        </a>{" "}
        ·{" "}
        <a href={SOCIAL.booking} target="_blank" rel="noopener noreferrer" className={styles.link}>
          Booking.com
        </a>
      </span>
    </footer>
  );
}
