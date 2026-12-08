import LocationMap from "@/components/LocationMap/LocationMap";
import { getAreas } from "@/lib/content";
import styles from "./Location.module.css";

/** "Where you'll be": every area with listings (from the dashboard) and a switchable Google map. */
export default async function Location() {
  const areas = await getAreas();
  return (
    <section id="location" aria-labelledby="location-title" className={`container ${styles.section}`}>
      <div data-reveal className={styles.text}>
        <p className="eyebrow">Location</p>
        <h2 id="location-title" className={`section-title ${styles.title}`}>
          Where you&apos;ll be
        </h2>
        <div className={styles.places}>
          {areas.map((l) => (
            <div key={l.name} className={styles.place}>
              <h3 className={styles.placeName}>{l.name}</h3>
              {l.blurb && <p className={styles.blurb}>{l.blurb}</p>}
              <p className={styles.address}>{l.address}</p>
            </div>
          ))}
        </div>
      </div>
      <LocationMap places={areas.map(({ name, address, geo }) => ({ name, address, geo }))} />
    </section>
  );
}
