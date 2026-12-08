import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/lib/content";
import { formatPKR } from "@/lib/format";
import styles from "./StayGrid.module.css";

/** Grid of small stay cards linking to /stays/<slug>. Used on stay pages and landing pages. */
export default async function StayGrid({ slugs }: { slugs: string[] }) {
  const { units } = await getContent();
  // Apartments switched off in the dashboard are simply left out
  const stays = slugs.map((s) => units.find((u) => u.slug === s)).filter((u) => u !== undefined);

  return (
    <ul className={styles.grid}>
      {stays.map((o) => (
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
            <p className={styles.tag}>
              {o.tag} · Up to {o.guests} guests
            </p>
            <h3 className={styles.name}>{o.name}</h3>
            <p className={styles.price}>from {formatPKR(o.priceFrom)} / night</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
