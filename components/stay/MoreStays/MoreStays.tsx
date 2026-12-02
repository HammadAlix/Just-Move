import Image from "next/image";
import Link from "next/link";
import { UNITS, formatPKR } from "@/data/units";
import styles from "./MoreStays.module.css";

/** "More stays": small cards linking to every other apartment. */
export default function MoreStays({ current }: { current: string }) {
  const others = UNITS.filter((u) => u.slug !== current);

  return (
    <section aria-labelledby="more" className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <h2 id="more" className={`section-title ${styles.title}`}>
            More <em>stays</em>
          </h2>
          <Link href="/#stays" className={styles.all}>
            View all →
          </Link>
        </div>

        <ul className={styles.grid}>
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/stays/${o.slug}`} className={styles.card}>
                <div className={`zoom ${styles.photo}`}>
                  <Image
                    src={o.images[0].src}
                    alt={o.images[0].alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="zoom__img"
                  />
                </div>
                <p className={styles.tag}>{o.tag}</p>
                <h3 className={styles.name}>{o.name}</h3>
                <p className={styles.price}>from {formatPKR(o.priceFrom)} / night</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
