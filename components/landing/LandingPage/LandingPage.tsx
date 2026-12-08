import Image from "next/image";
import Link from "next/link";
import { JsonLdScript, ORG_ID } from "@/components/JsonLd/JsonLd";
import OwnerEnquiry from "@/components/OwnerEnquiry/OwnerEnquiry";
import StayGrid from "@/components/StayGrid/StayGrid";
import { EMAIL, LANDLINE, OWNER_PAGE, SITE_URL, WHATSAPP_DISPLAY } from "@/config/site";
import { getContent } from "@/lib/content";
import { absUrl } from "@/lib/format";
import type { LandingPage as Page } from "@/lib/types";
import { waLink } from "@/lib/whatsapp";
import styles from "./LandingPage.module.css";

/** Layout for every landing page (content comes from the dashboard, "Pages"). */
export default async function LandingPage({ page: p }: { page: Page }) {
  const { pages } = await getContent();
  // The owner page (list your property) swaps the guest wording for owner wording and adds the form
  const forOwners = p.slug === OWNER_PAGE;
  const url = `${SITE_URL}/${p.slug}`;
  const related = p.related.map((slug) => pages.find((x) => x.slug === slug)).filter((r) => r !== undefined);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: p.label, item: url },
    ],
  };
  const webPage = {
    "@context": "https://schema.org",
    "@type": p.schemaType ?? (p.faq ? "FAQPage" : "WebPage"),
    "@id": `${url}#webpage`,
    url,
    name: p.seoTitle,
    description: p.seoDescription,
    inLanguage: "en-PK",
    publisher: { "@id": ORG_ID },
    dateModified: p.updated,
    primaryImageOfPage: absUrl(p.image.src),
    ...(p.faq
      ? {
          mainEntity: p.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : {}),
  };

  // Owner page: describe the management service itself, provided by Just Move LLP across Pakistan
  const ownerService = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: "Airbnb and short-term rental management",
    serviceType: "Short-term rental property management",
    alternateName: ["Airbnb property management", "Airbnb co-hosting", "Holiday rental management"],
    description: p.seoDescription,
    url,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Pakistan" },
    audience: { "@type": "Audience", audienceType: "Owners of furnished apartments, including overseas Pakistanis" },
    offers: {
      "@type": "Offer",
      description: "Owner receives 70% of net income (booking income after utility bills, laundry and maintenance), paid monthly; minimum one-year agreement.",
    },
  };

  return (
    <>
      <JsonLdScript data={webPage} />
      {forOwners && <JsonLdScript data={ownerService} />}
      <JsonLdScript data={breadcrumb} />

      <div className="container">
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{p.label}</li>
          </ol>
        </nav>

        {/* ── Intro ─────────────────────────────── */}
        <header className={styles.hero}>
          <div className={styles.heroText}>
            <p className="eyebrow">{p.eyebrow}</p>
            <h1 className={styles.title}>{p.h1}</h1>
            <p className={styles.intro}>{p.intro}</p>
            <div className={styles.ctaRow}>
              <a
                href={waLink(p.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--gold"
                data-track="whatsapp_click"
                data-track-label={p.slug}
              >
                Ask on WhatsApp
              </a>
              <a href={forOwners ? "#list-form" : "#stays"} className="btn btn--outline">
                {forOwners ? "Tell us about your property" : "See the apartments"}
              </a>
            </div>
          </div>
          <div className={`zoom ${styles.heroImage}`}>
            <Image src={p.image.src} alt={p.image.alt} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="zoom__img" />
          </div>
        </header>

        {/* ── Content ───────────────────────────── */}
        {p.sections.length > 0 && (
          <div className={styles.sections}>
            {p.sections.map((s) => (
              <section key={s.heading} className={styles.section}>
                <h2 className={styles.h2}>{s.heading}</h2>
                {s.paragraphs.map((t, i) => (
                  <p key={i} className={styles.p}>
                    {t}
                  </p>
                ))}
                {s.bullets && (
                  <ul className={styles.bullets}>
                    {s.bullets.map((b) => (
                      <li key={b}>
                        <span aria-hidden="true">◆</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        )}

        {/* ── Owner form (list your property page only) ── */}
        {forOwners && (
          <section id="list-form" aria-label="List your property" className={styles.ownerForm}>
            <OwnerEnquiry />
          </section>
        )}

        {/* ── FAQ ───────────────────────────────── */}
        {p.faq && (
          <div className={styles.faq}>
            {p.faq.map((f) => (
              <details key={f.q} className={styles.qa}>
                <summary className={styles.q}>
                  <h2 className={styles.qText}>{f.q}</h2>
                </summary>
                <p className={styles.a}>{f.a}</p>
              </details>
            ))}
          </div>
        )}
      </div>

      {/* ── Stays ───────────────────────────────── */}
      <section id="stays" aria-labelledby="stays-title" className={styles.staysSection}>
        <div className="container">
          <h2 id="stays-title" className={`section-title ${styles.staysTitle}`}>
            {forOwners ? (
              <>
                Apartments <em>we manage</em>
              </>
            ) : (
              <>
                Apartments for <em>this stay</em>
              </>
            )}
          </h2>
          <StayGrid slugs={p.stays} />
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────── */}
      <section aria-labelledby="cta-title" className={`container ${styles.cta}`}>
        <h2 id="cta-title" className={`section-title ${styles.ctaTitle}`}>
          {forOwners ? "Tell us about your property." : "Tell us your dates."}
        </h2>
        <p className={styles.ctaText}>
          {forOwners ? "Message us on WhatsApp or visit our Blue Area office." : "We reply fast on WhatsApp, usually within minutes."}
        </p>
        <div className={styles.ctaButtons}>
          <a
            href={waLink(p.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--gold btn--lg"
            data-track="whatsapp_click"
            data-track-label={p.slug}
          >
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a href={`mailto:${EMAIL}`} className="btn btn--outline btn--lg" data-track="email_click">
            Email us
          </a>
          <a href={`tel:${LANDLINE.tel}`} className="btn btn--outline btn--lg" data-track="phone_click">
            Call {LANDLINE.display}
          </a>
        </div>

        {related.length > 0 && (
          <nav aria-label="Related pages" className={styles.related}>
            <p className={styles.relatedLabel}>You might also like</p>
            <ul>
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/${r.slug}`}>{r.label} →</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </section>
    </>
  );
}
