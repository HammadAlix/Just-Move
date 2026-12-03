"use client";

import { useEffect, useState } from "react";
import { AirbnbIcon, BookingIcon } from "@/components/Icons/Icons";
import { REVIEWS, SITE, SOCIAL } from "@/config/site";
import styles from "./ReviewBand.module.css";

const INTERVAL = 7000;

/**
 * Gold band with guest reviews from Airbnb (text lives in config/site.ts → REVIEWS).
 * - No reviews yet: shows the Airbnb rating and a link to read the reviews there.
 * - One or more reviews: shows them as quotes, rotating every few seconds when there are several.
 */
export default function ReviewBand() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = REVIEWS.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (count < 2 || paused) return;
    const id = window.setInterval(() => setI((x) => (x + 1) % count), INTERVAL);
    return () => window.clearInterval(id);
  }, [count, paused]);

  const badge = (
    <a href={SOCIAL.airbnb} target="_blank" rel="noopener noreferrer" className={styles.badge}>
      <AirbnbIcon className={`${styles.airbnb} ${styles.onWhite}`} />
      <span>
        <strong>★ {SITE.rating.value}</strong> · Guest favourite · {SITE.rating.count} reviews on Airbnb
      </span>
    </a>
  );

  // No real reviews yet → rating-only version
  if (count === 0) {
    return (
      <section id="reviews" aria-label="Guest rating" className={`container ${styles.section}`}>
        <div data-reveal className={styles.band}>
          <div className={styles.ratingBlock}>
            <AirbnbIcon className={`${styles.bigAirbnb} ${styles.onWhite}`} />
            <p className={styles.ratingQuote}>
              Rated <strong>{SITE.rating.value} out of 5</strong> by our guests, and a <em>Guest favourite</em> on Airbnb.
            </p>
          </div>
          <a href={SOCIAL.airbnb} target="_blank" rel="noopener noreferrer" className={styles.cta}>
            Read our {SITE.rating.count} reviews →
          </a>
        </div>
      </section>
    );
  }

  const r = REVIEWS[i];
  const isLong = r.quote.length > 180;
  const source =
    r.source === "airbnb"
      ? { label: "Airbnb", Icon: AirbnbIcon }
      : { label: "Booking.com", Icon: BookingIcon };

  return (
    <section
      id="reviews"
      aria-label="Guest reviews"
      className={`container ${styles.section}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <figure data-reveal className={styles.band}>
        <div className={styles.quoteWrap}>
          {badge}
          {r.stars ? (
            <div className={styles.stars} aria-label={`${r.stars} out of 5 stars`}>
              {"★".repeat(r.stars)}
            </div>
          ) : (
            <div className={styles.stars} aria-hidden="true" />
          )}
          <blockquote key={i} className={`${styles.quote} ${isLong ? styles.quoteLong : ""}`} aria-live="polite">
            “{r.quote}”
          </blockquote>
        </div>

        <figcaption className={styles.caption}>
          <strong className={styles.name}>{r.name ?? "Verified guest"}</strong>
          {r.stay && (
            <>
              <br />
              Stayed in {r.stay}
            </>
          )}
          {/* Small label showing which platform the review is from */}
          <span className={styles.source}>
            <source.Icon className={`${styles.sourceIcon} ${r.source === "airbnb" ? styles.onWhite : ""}`} />
            Review on {source.label}
          </span>
          {count > 1 && (
            <div className={styles.dots} role="group" aria-label="Choose review">
              {REVIEWS.map((rev, k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setI(k)}
                  aria-label={`Show review from ${rev.name}`}
                  aria-current={k === i}
                  className={styles.dotButton}
                >
                  <span className={`${styles.dot} ${k === i ? styles.dotActive : ""}`} />
                </button>
              ))}
            </div>
          )}
        </figcaption>
      </figure>
    </section>
  );
}
