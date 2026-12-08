import Link from "next/link";
import StayGrid from "@/components/StayGrid/StayGrid";
import { getContent } from "@/lib/content";
import type { Unit } from "@/lib/types";
import styles from "./MoreStays.module.css";

/** "More stays": 3 related stays (same area first) plus a link to the area page. */
export default async function MoreStays({ current }: { current: Unit }) {
  const { units } = await getContent();
  const others = units.filter((u) => u.slug !== current.slug);
  const related = [
    ...others.filter((u) => u.area === current.area),
    ...others.filter((u) => u.area !== current.area),
  ].slice(0, 3);
  const sameArea = units.filter((u) => u.area === current.area).length;
  const area = current.areaPage
    ? { href: `/${current.areaPage}`, label: sameArea > 1 ? `All ${current.area} apartments` : `More about staying in ${current.area}` }
    : { href: "/#stays", label: "All our stays" };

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
