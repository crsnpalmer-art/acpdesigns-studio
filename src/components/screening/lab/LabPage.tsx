import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { labBuilds, type LabItem } from "@/content/hermes-sections";
import type { SlotId } from "@/content/slots";
import { AppIcon } from "../AppIcon";
import { MediaSlot } from "../MediaSlot";
import { SiteChrome } from "../SiteChrome";
import shared from "../screening.module.css";
import styles from "./Lab.module.css";

const lineup: { name: string; slot: SlotId }[] = [
  { name: "PT Customizable Beta", slot: "HF-30" },
  { name: "Third Eye", slot: "HF-31" },
  { name: "Jarvis", slot: "HF-32" },
  { name: "Tablemate", slot: "HF-33" },
  { name: "PS Remote Bridge", slot: "HF-34" },
  { name: "KnowYourHome", slot: "HF-35" },
  { name: "Find Your Fit", slot: "HF-36" },
];

const builds: { item: LabItem; slot: SlotId }[] = lineup.map(({ name, slot }) => {
  const item = labBuilds.find((build) => build.name === name);
  if (!item) throw new Error(`Lab build not found: ${name}`);
  return { item, slot };
});

export default function LabPage() {
  return (
    <SiteChrome current="lab">
      <section className={styles.hero}>
        <div className={styles.heroStack}>
          <p className={`${shared.eyebrow} ${shared.enter}`}>
            In the lab · Active builds &amp; app ideas
          </p>
          <h1 className={`${styles.h1} ${shared.enter} ${shared.d1}`}>What we&rsquo;re building and testing next.</h1>
        </div>
        <p className={`${shared.muted} ${styles.heroLead} ${shared.enter} ${shared.d3}`}>
          Working prototypes, desktop utilities, interactive 3D experiments, and iOS app ideas in
          active development across the studio.
        </p>
      </section>
      <section className={`${styles.builds} ${shared.revealEach}`} aria-label="Lab builds">
        {builds.map(({ item, slot }) => (
          <article key={item.name} className={styles.build}>
            <figure className={styles.media}>
              <MediaSlot id={slot} sizes="(max-width: 820px) 100vw, 45vw" />
            </figure>
            <div className={styles.body}>
              <AppIcon name={item.name} size={56} />
              <p className={shared.eyebrow}>
                {item.category} · {item.status}
              </p>
              <h2 className={shared.h2Small}>{item.name}</h2>
              <p className={styles.summary}>{item.summary}</p>
              <ul className={styles.tags} aria-label={`${item.name} technologies`}>
                {item.stack.map((tech) => (
                  <li key={tech} className={styles.tag}>
                    {tech}
                  </li>
                ))}
              </ul>
              {item.href ? (
                <a
                  className={`${shared.textLink} ${styles.buildLink}`}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.linkLabel ?? "Open"}
                  <ArrowRightIcon aria-hidden="true" size={16} />
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </section>
      <section className={styles.closing}>
        <Link className={shared.textLink} href="/work">
          Volley, TodoToNotes and Rent Palmer are on the Work page
          <ArrowRightIcon aria-hidden="true" size={16} />
        </Link>
      </section>
    </SiteChrome>
  );
}
