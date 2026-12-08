import StayCard from "@/components/StayCard/StayCard";
import { getContent } from "@/lib/content";
import styles from "./StaysList.module.css";

const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

/** "Five homes, one standard." heading (count follows the dashboard) and one wide card per apartment. */
export default async function StaysList() {
  const { units } = await getContent();
  const count = WORDS[units.length] ?? String(units.length);
  return (
    <section id="stays" aria-labelledby="stays-title" className={`container ${styles.section}`}>
      <div data-reveal className={styles.head}>
        <div>
          <p className="eyebrow">Our stays</p>
          <h2 id="stays-title" className={`section-title ${styles.title}`}>
            {count} {units.length === 1 ? "home" : "homes"},
            <br />
            <em>one standard.</em>
          </h2>
        </div>
        <p className={styles.intro}>From a quick airport layover to a month-long work trip, there&apos;s a space that fits.</p>
      </div>

      <div className={styles.list}>
        {units.map((u) => (
          <StayCard key={u.slug} unit={u} />
        ))}
      </div>
    </section>
  );
}
