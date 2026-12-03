import Image from "next/image";
import styles from "./Experience.module.css";

const PERKS = [
  { title: "Self check-in", text: "Arrive any hour, even for a 4 AM flight." },
  { title: "Welcome tray", text: "Snacks, tea, coffee and bottled water." },
  { title: "Fast Wi-Fi & Smart TV", text: "Work calls and Netflix, no problem." },
  { title: "Hotel-fresh linen", text: "Crisp bedding and towels every stay." },
  { title: "Full kitchens", text: "Cook your own meals on longer stays." },
  { title: "On-site help", text: "Our team is a message away." },
];

/** Cream section: arched photo collage + 6 numbered perks. */
export default function Experience() {
  return (
    <section id="why" aria-labelledby="why-title" className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <div data-reveal className={styles.collage}>
          <div className={`zoom ${styles.arch}`}>
            <Image
              src="/images/stays/studio-retreat-303/studio-retreat-303-entrance-top-city-1-islamabad-airport.jpg"
              alt="Studio Retreat 303 with its marble TV wall, Top City-1, near Islamabad Airport"
              fill
              sizes="(min-width: 1024px) 300px, 50vw"
              className="zoom__img"
            />
          </div>
          <div className={styles.stack}>
            <div className={`zoom ${styles.small}`}>
              <Image
                src="/images/stays/1-bedroom-suite/1-bedroom-suite-lounge-top-city-1-islamabad-airport.jpg"
                alt="Lounge of the 1 Bedroom Suite, Top City-1, near Islamabad Airport"
                fill
                sizes="(min-width: 1024px) 300px, 50vw"
                className="zoom__img"
              />
            </div>
            <div className={`zoom ${styles.small}`}>
              <Image
                src="/images/stays/2-bedroom-retreat/2-bedroom-retreat-king-bedroom-top-city-1-islamabad-airport.jpg"
                alt="King bedroom in the 2 Bedroom Retreat, Top City-1, near Islamabad Airport"
                fill
                sizes="(min-width: 1024px) 300px, 50vw"
                className="zoom__img"
              />
            </div>
          </div>
        </div>

        <div data-reveal className={styles.text}>
          <p className={styles.eyebrow}>The Just Move experience</p>
          <h2 id="why-title" className={styles.title}>
            Every detail, ready before you arrive
          </h2>
          <ol className={styles.perks}>
            {PERKS.map((p, i) => (
              <li key={p.title}>
                <div className={styles.number} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className={styles.perkTitle}>{p.title}</h3>
                <p className={styles.perkText}>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
