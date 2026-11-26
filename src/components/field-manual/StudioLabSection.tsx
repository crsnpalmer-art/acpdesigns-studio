import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { labBuilds } from "@/content/hermes-sections";
import styles from "./StudioLabSection.module.css";

export default function StudioLabSection() {
  return (
    <section id="lab" className={styles.lab} aria-labelledby="lab-title">
      <div className={styles.head}>
        <div>
          <p className={styles.eyebrow}>In the lab · Active builds &amp; app ideas</p>
          <h2 id="lab-title">What we&apos;re building and testing next.</h2>
        </div>
        <p>
          Working prototypes, desktop utilities, interactive 3D experiments, and iOS app ideas in active development across the studio.
        </p>
      </div>

      <div className={styles.grid}>
        {labBuilds.map((item) => (
          <article key={item.name} className={styles.card}>
            <div className={styles.top}>
              <span className={styles.category}>{item.category}</span>
              <em className={styles.status}>{item.status}</em>
            </div>
            <h3>{item.name}</h3>
            <p>{item.summary}</p>
            <ul className={styles.chips} aria-label={`${item.name} technologies`}>
              {item.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            {item.href && (
              <a
                className={styles.link}
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                {item.linkLabel ?? "View project"} <ArrowUpRightIcon aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
