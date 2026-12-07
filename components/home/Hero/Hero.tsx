import BookingBar from "@/components/BookingBar/BookingBar";
import HeroCarousel, { type Slide } from "@/components/HeroCarousel/HeroCarousel";
import styles from "./Hero.module.css";

const SLIDES: Slide[] = [
  { src: "/images/hero-2-bedroom-retreat-lounge-top-city-1-islamabad-airport.jpg", alt: "Lounge of the 2 Bedroom Retreat, Top City-1, near Islamabad Airport", label: "2 Bedroom Retreat" },
  { src: "/images/hero-1-bedroom-suite-lounge-top-city-1-islamabad-airport.jpg", alt: "Lounge of the 1 Bedroom Suite with backlit marble wall, Top City-1, near Islamabad Airport", label: "1 Bedroom Suite" },
  { src: "/images/hero-studio-retreat-303-top-city-1-islamabad-airport.jpg", alt: "Studio Retreat 303 with chandelier and marble TV wall, Top City-1, near Islamabad Airport", label: "Studio Retreat 303" },
];

/**
 * Home hero: photo carousel card with headline, plus the booking bar overlapping its bottom edge.
 * The card is nearly full-bleed on desktop (see --hero-inset); the booking bar sits in the normal container.
 */
export default function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.card}>
        <HeroCarousel slides={SLIDES} />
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
