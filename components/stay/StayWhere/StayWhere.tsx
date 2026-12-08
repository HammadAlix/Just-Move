import Link from "next/link";
import { getContent } from "@/lib/content";
import type { Unit } from "@/lib/types";
import styles from "./StayWhere.module.css";

/** Address of the listing with links to Google Maps and its area guide page (if it has one). */
export default async function StayWhere({ unit: u }: { unit: Unit }) {
  const guide = u.areaPage ? (await getContent()).pages.find((p) => p.slug === u.areaPage) : undefined;
  return (
    <section aria-labelledby="where" className={styles.section}>
      <h2 id="where" className={styles.heading}>
        Where you&apos;ll be
      </h2>
      <p className={styles.address}>{u.address}</p>
      {u.areaBlurb && <p className={styles.blurb}>{u.areaBlurb}</p>}
      <a href={u.mapUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
        Open in Google Maps →
      </a>
      {guide && (
        <Link href={`/${guide.slug}`} className={styles.link}>
          Guide to staying in {u.area} →
        </Link>
      )}
    </section>
  );
}
