import BookingBar from "@/components/BookingBar/BookingBar";
import HeroCarousel from "@/components/HeroCarousel/HeroCarousel";
import type { Slide } from "@/lib/types";
import styles from "./Hero.module.css";

/**
 * Home hero (photos set in the dashboard under "Site settings"): photo carousel card with headline, plus the booking bar overlapping its bottom edge.
 * The card is nearly full-bleed on desktop (see --hero-inset); the booking bar sits in the normal container.
 */
export default function Hero({ slides }: { slides: Slide[] }) {
  return (
    <header className={styles.hero}>
      <div className={styles.card}>
        <HeroCarousel slides={slides} />
        <div className={styles.content}>
          {/* The H1 carries the main search phrase; the big slogan below is display text */}
          <h1 className={styles.eyebrow}>Short-stay apartments near Islamabad Airport</h1>
          <p className={styles.title}>
            Hotel comfort.
            <br />
            <em>Home privacy.</em>
          </p>
          <p className={styles.lead}>
            Studios and 1–2 bedroom apartments 13 minutes from Islamabad International Airport, plus a 2-bedroom home in
            F-11.
          </p>
        </div>
      </div>
      <div className={`container ${styles.barWrap}`}>
        <BookingBar />
      </div>
    </header>
  );
}
