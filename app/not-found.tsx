import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/lib/content";
import { waLink } from "@/lib/whatsapp";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Just Move" },
  robots: { index: false, follow: true },
};

/** Real 404 page (Next.js returns HTTP 404 for it). */
export default async function NotFound() {
  const { units } = await getContent();
  return (
    <section className={`container ${styles.wrap}`}>
      <p className="eyebrow">Error 404</p>
      <h1 className={`section-title ${styles.title}`}>
        This page has <em>moved on.</em>
      </h1>
      <p className={styles.text}>The page you were looking for doesn&apos;t exist. Try one of our stays instead:</p>
      <ul className={styles.links}>
        {units.map((u) => (
          <li key={u.slug}>
            <Link href={`/stays/${u.slug}`}>{u.name}</Link>
          </li>
        ))}
      </ul>
      <div className={styles.buttons}>
        <Link href="/" className="btn btn--gold">
          Back to home
        </Link>
        <a href={waLink("Hi Just Move, I'd like to ask about a stay.")} target="_blank" rel="noopener noreferrer" className="btn btn--outline" data-track="whatsapp_click">
          Ask on WhatsApp
        </a>
      </div>
    </section>
  );
}
