import styles from "./Amenities.module.css";

/** "What's included": two-column list of amenities with gold diamonds. */
export default function Amenities({ items }: { items: string[] }) {
  return (
    <section aria-labelledby="amenities" className={styles.section}>
      <h2 id="amenities" className={styles.heading}>
        What&apos;s included
      </h2>
      <ul className={styles.list}>
        {items.map((a) => (
          <li key={a} className={styles.item}>
            <span className={styles.diamond} aria-hidden="true">
              ◆
            </span>
            {a}
          </li>
        ))}
      </ul>
    </section>
  );
}
