import Link from "next/link";
import { OWNER_PAGE } from "@/config/site";
import styles from "./OwnerBand.module.css";

/** Home page band for property owners, linking to the list-your-property page. */
export default function OwnerBand() {
  return (
    <section aria-labelledby="owners-title" className={`container ${styles.section}`}>
      <div data-reveal className={styles.band}>
        <div className={styles.text}>
          <p className="eyebrow">For property owners</p>
          <h2 id="owners-title" className={`section-title ${styles.title}`}>
            Own a furnished apartment? <em>Keep 70%.</em>
          </h2>
          <p className={styles.lead}>
            We manage apartments on Airbnb and Booking.com anywhere in Pakistan: bookings, guests, cleaning and laundry.
            You receive 70% of the net income every month, even if you live abroad.
          </p>
        </div>
        <Link href={`/${OWNER_PAGE}`} className={`btn btn--gold ${styles.button}`}>
          List your property
        </Link>
      </div>
    </section>
  );
}
