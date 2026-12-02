import Link from "next/link";
import Gallery from "@/components/Gallery/Gallery";
import { SITE } from "@/config/site";
import { formatPKR, type Unit } from "@/data/units";
import styles from "./StayHeader.module.css";

/** Top of a stay page: breadcrumb, name, quick facts, mobile price bar and the photo gallery. */
export default function StayHeader({ unit: u }: { unit: Unit }) {
  const facts = [`${u.guests} guests`, u.beds, `${u.baths} bath${u.baths > 1 ? "s" : ""}`, `★ ${SITE.rating.value} on Airbnb`];

  return (
    <div className={`container ${styles.wrap}`}>
      <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/#stays">Stays</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className={styles.current}>
            {u.name}
          </li>
        </ol>
      </nav>

      <header className={styles.header}>
        <div>
          <p className={styles.tag}>
            {u.tag} · Up to {u.guests} guests
          </p>
          <h1 className={styles.title}>{u.name}</h1>
        </div>
        <ul className={styles.facts}>
          {facts.map((f) => (
            <li key={f} className={styles.fact}>
              {f}
            </li>
          ))}
        </ul>
      </header>

      {/* Phones only: the booking card is far down, so give a shortcut to it */}
      <div className={styles.mobilePrice}>
        <p>
          from <span className={styles.mobileAmount}>{formatPKR(u.priceFrom)}</span> / night
        </p>
        <a href="#enquire" className={`btn btn--gold ${styles.mobileButton}`}>
          Check dates
        </a>
      </div>

      <Gallery photos={u.images} name={u.name} />
    </div>
  );
}
