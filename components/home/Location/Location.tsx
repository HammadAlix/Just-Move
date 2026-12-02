import LocationMap from "@/components/LocationMap/LocationMap";
import { LOCATIONS } from "@/config/site";
import styles from "./Location.module.css";

/** "Where you'll be": the two addresses and the switchable Google map. */
export default function Location() {
  return (
    <section id="location" aria-labelledby="location-title" className={`container ${styles.section}`}>
      <div data-reveal className={styles.text}>
        <p className="eyebrow">Location</p>
        <h2 id="location-title" className={`section-title ${styles.title}`}>
          Where you&apos;ll be
        </h2>
        <div className={styles.places}>
          {LOCATIONS.map((l) => (
            <div key={l.id} className={styles.place}>
              <h3 className={styles.placeName}>{l.name}</h3>
              <p className={styles.blurb}>{l.blurb}</p>
              <p className={styles.address}>{l.address}</p>
            </div>
          ))}
        </div>
      </div>
      <LocationMap />
    </section>
  );
}
