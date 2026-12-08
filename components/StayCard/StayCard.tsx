import Image from "next/image";
import Link from "next/link";
import { formatPKR } from "@/lib/format";
import type { Unit } from "@/lib/types";
import { bookingMessage, waLink } from "@/lib/whatsapp";
import styles from "./StayCard.module.css";

/**
 * Wide apartment row on the home page.
 * The whole card links to the stay page (via the title's stretched link);
 * the Enquire button sits above it and goes straight to WhatsApp.
 */
export default function StayCard({ unit: u }: { unit: Unit }) {
  return (
    <article data-reveal className={styles.card}>
      <div className={`zoom ${styles.media}`}>
        <Image
          src={u.images[0].src}
          alt={u.images[0].alt}
          fill
          sizes="(min-width: 768px) 380px, 100vw"
          className="zoom__img"
        />
        <span className={styles.count}>{u.images.length} photos</span>
      </div>

      <div className={styles.body}>
        <div className={styles.tag}>
          {u.tag} · Up to {u.guests} guests
        </div>
        <h3 className={styles.name}>
          <Link href={`/stays/${u.slug}`} className={styles.link}>
            {u.name}
          </Link>
        </h3>
        <p className={styles.summary}>{u.summary}</p>
        <span className={styles.more} aria-hidden="true">
          View photos &amp; details <span className={styles.arrow}>→</span>
        </span>
      </div>

      <div className={styles.side}>
        <div>
          <span className={styles.small}>from</span>
          <div className={styles.price}>{formatPKR(u.priceFrom)}</div>
          <span className={styles.small}>per night</span>
        </div>
        <a
          href={waLink(bookingMessage({ unit: u.name }))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about ${u.name} on WhatsApp`}
          className={`btn btn--outline ${styles.enquire}`}
        >
          Enquire
        </a>
      </div>
    </article>
  );
}
