import StayCard from "@/components/StayCard/StayCard";
import { UNITS } from "@/data/units";
import styles from "./StaysList.module.css";

/** "Five homes, one standard." heading and one wide card per apartment. */
export default function StaysList() {
  return (
    <section id="stays" aria-labelledby="stays-title" className={`container ${styles.section}`}>
      <div data-reveal className={styles.head}>
        <div>
          <p className="eyebrow">Our stays</p>
          <h2 id="stays-title" className={`section-title ${styles.title}`}>
            Five homes,
            <br />
            <em>one standard.</em>
          </h2>
        </div>
        <p className={styles.intro}>From a quick airport layover to a month-long work trip, there&apos;s a space that fits.</p>
      </div>

      <div className={styles.list}>
        {UNITS.map((u) => (
          <StayCard key={u.slug} unit={u} />
        ))}
      </div>
    </section>
  );
}
