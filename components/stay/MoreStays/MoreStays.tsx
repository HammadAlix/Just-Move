import Link from "next/link";
import StayGrid from "@/components/StayGrid/StayGrid";
import { UNITS, type Unit } from "@/data/units";
import styles from "./MoreStays.module.css";

/** "More stays": 3 related stays (same area first) plus a link to the area page. */
export default function MoreStays({ current }: { current: Unit }) {
  const others = UNITS.filter((u) => u.slug !== current.slug);
  const related = [
    ...others.filter((u) => u.location === current.location),
    ...others.filter((u) => u.location !== current.location),
  ].slice(0, 3);
  const area =
    current.location === "f11"
      ? { href: "/f-11-apartments", label: "More about staying in F-11" }
      : { href: "/top-city-1-apartments", label: "All Top City-1 apartments" };

  return (
    <section aria-labelledby="more" className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <h2 id="more" className={`section-title ${styles.title}`}>
            More <em>stays</em>
          </h2>
          <Link href={area.href} className={styles.all}>
            {area.label} →
          </Link>
        </div>
        <StayGrid slugs={related.map((u) => u.slug)} />
      </div>
    </section>
  );
}
