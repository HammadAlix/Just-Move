import { getContent } from "@/lib/content";
import type { Unit } from "@/lib/types";
import styles from "./HouseRules.module.css";

/** House rules table. Times come from the dashboard's Site settings; discounts are this listing's own. */
export default async function HouseRules({ discounts }: { discounts: Unit["discounts"] }) {
  const { settings: s } = await getContent();
  const longStay = [
    discounts.weekly > 0 && `${discounts.weekly}% off weekly`,
    discounts.monthly > 0 && `${discounts.monthly}% off monthly`,
  ].filter(Boolean);
  const RULES = [
    { label: "Check-in", value: `From ${s.checkIn}, self check-in` },
    { label: "Check-out", value: `By ${s.checkOut}` },
    { label: "Smoking", value: "Not allowed inside" },
    { label: "Pets", value: "Not allowed" },
    // Hidden when the listing has no long-stay discount
    ...(longStay.length ? [{ label: "Long stays", value: longStay.join(" · ") }] : []),
  ];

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
