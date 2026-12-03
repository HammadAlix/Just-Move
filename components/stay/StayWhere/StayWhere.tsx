import Link from "next/link";
import { LOCATIONS, type LocationId } from "@/config/site";
import styles from "./StayWhere.module.css";

/** Address of the apartment with links to Google Maps and the area page. */
export default function StayWhere({ location }: { location: LocationId }) {
  const loc = LOCATIONS.find((l) => l.id === location)!;
  return (
    <section aria-labelledby="where" className={styles.section}>
      <h2 id="where" className={styles.heading}>
        Where you&apos;ll be
      </h2>
      <p className={styles.address}>{loc.address}</p>
      <p className={styles.blurb}>{loc.blurb}</p>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.mapQuery)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.link}
      >
        Open in Google Maps →
      </a>
      <Link href={loc.areaPage} className={styles.link}>
        {location === "f11" ? "Guide to staying in F-11 →" : "Guide to staying in Top City-1 →"}
      </Link>
    </section>
  );
}
