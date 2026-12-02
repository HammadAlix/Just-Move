import { REVIEWS } from "@/config/site";
import styles from "./ReviewBand.module.css";

/** Gold band with one guest review (text comes from config/site.ts). */
export default function ReviewBand() {
  const review = REVIEWS[0];
  return (
    <section aria-label="Guest review" className={`container ${styles.section}`}>
      <figure data-reveal className={styles.band}>
        <blockquote className={styles.quote}>“{review.quote}”</blockquote>
        <figcaption className={styles.caption}>
          <strong className={styles.name}>{review.name}</strong>
          <br />
          Stayed in {review.stay} · {review.stars}★
        </figcaption>
      </figure>
    </section>
  );
}
