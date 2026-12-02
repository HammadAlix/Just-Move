import { SITE } from "@/config/site";
import styles from "./HouseRules.module.css";

const RULES = [
  { label: "Check-in", value: `From ${SITE.checkIn}, self check-in` },
  { label: "Check-out", value: `By ${SITE.checkOut}` },
  { label: "Smoking", value: "Not allowed inside" },
  { label: "Pets", value: "Not allowed" },
  { label: "Long stays", value: `${SITE.discounts.weekly}% off weekly · ${SITE.discounts.monthly}% off monthly` },
];

/** House rules table (same for every apartment; values come from config/site.ts). */
export default function HouseRules() {
  return (
    <section aria-labelledby="rules" className={styles.section}>
      <h2 id="rules" className={styles.heading}>
        House rules
      </h2>
      <dl className={styles.table}>
        {RULES.map((r) => (
          <div key={r.label} className={styles.row}>
            <dt className={styles.label}>{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
