import type { Unit } from "@/data/units";
import styles from "./StayOverview.module.css";

/** Description, "ideal for" line and the 3 numbered highlights. */
export default function StayOverview({ unit: u }: { unit: Unit }) {
  return (
    <section aria-label="About this stay">
      <p className="eyebrow">About this stay</p>
      <p className={styles.description}>{u.description}</p>
      <p className={styles.ideal}>
        <span className={styles.idealLabel}>Ideal for:</span> {u.idealFor}
      </p>

      <ol className={styles.highlights}>
        {u.highlights.map((h, i) => (
          <li key={h.title}>
            <div className={styles.number} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </div>
            <h2 className={styles.title}>{h.title}</h2>
            <p className={styles.text}>{h.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
