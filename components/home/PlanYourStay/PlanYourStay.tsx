import Link from "next/link";
import { getContent } from "@/lib/content";
import styles from "./PlanYourStay.module.css";

const BLURBS: Record<string, string> = {
  // "{weekly}"/"{monthly}" are filled in from the dashboard discounts
  "islamabad-airport-apartments": "Late arrivals, transit and early flights",
  "top-city-1-apartments": "Four apartments in Mentmore Plaza",
  "f-11-apartments": "A terrace home near F-11 Markaz",
  "monthly-rentals-islamabad": "{weekly}% off weekly, {monthly}% off monthly",
  "family-stays-islamabad": "Two bedrooms, two bathrooms, a kitchen",
  "overseas-pakistanis": "Visiting home? Book from abroad",
};

/** Home page links to every landing page, with descriptive anchor text. */
export default async function PlanYourStay() {
  const { pages: all, settings } = await getContent();
  const pages = all.filter((p) => p.slug in BLURBS);
  const blurb = (slug: string) =>
    BLURBS[slug].replace("{weekly}", String(settings.discounts.weekly)).replace("{monthly}", String(settings.discounts.monthly));

  return (
    <section aria-labelledby="plan-title" className={`container ${styles.section}`}>
      <div data-reveal>
        <p className="eyebrow">Plan your stay</p>
        <h2 id="plan-title" className={`section-title ${styles.title}`}>
          Find the right <em>stay for your trip</em>
        </h2>
        <ul className={styles.grid}>
          {pages.map((p) => (
            <li key={p.slug}>
              <Link href={`/${p.slug}`} className={styles.card}>
                <span className={styles.label}>{p.label}</span>
                <span className={styles.blurb}>{blurb(p.slug)}</span>
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
