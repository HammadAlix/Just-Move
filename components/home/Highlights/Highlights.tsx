import styles from "./Highlights.module.css";

const POINTS = ["13 min to ISB Airport", "Self check-in, any hour", "Free welcome snacks", "Weekly & monthly rates"];

/** Thin strip of 4 selling points under the hero. */
export default function Highlights() {
  return (
    <section aria-label="Highlights" className={`container ${styles.section}`}>
      <ul className={styles.list}>
        {POINTS.map((p) => (
          <li key={p}>
            <span className={styles.diamond} aria-hidden="true">
              ◆
            </span>{" "}
            {p}
          </li>
        ))}
      </ul>
    </section>
  );
}
