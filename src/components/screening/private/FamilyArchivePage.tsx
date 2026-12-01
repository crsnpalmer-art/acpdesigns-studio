import { ArrowUpRightIcon, LockKeyIcon } from "@phosphor-icons/react/ssr";
import { SiteChrome } from "../SiteChrome";
import shared from "../screening.module.css";
import { LockButton } from "./LockButton";
import styles from "./Private.module.css";

const stats = [
  {
    label: "Documented people",
    value: "215+",
    note: "Sourced profiles in the master register",
  },
  {
    label: "Verified passages",
    value: "739+",
    note: "Reviewed census, vital, and archival records",
  },
  {
    label: "Privacy boundary",
    value: "Two-key",
    note: "Living family members masked automatically",
  },
];

/** The private family archive landing page, shown once the site password is entered. */
export default function FamilyArchivePage() {
  return (
    <SiteChrome current="private">
      <section className={styles.hero}>
        <div className={styles.heroStack}>
          <p className={`${shared.eyebrow} ${styles.status} ${shared.enter}`}>
            <LockKeyIcon aria-hidden="true" size={14} />
            Private family archive
          </p>
          <h1 className={`${styles.h1} ${shared.enter} ${shared.d1}`}>Palmer Family Tree</h1>
          <p className={`${shared.lead} ${shared.enter} ${shared.d2}`}>
            A sourced family tree, historical evidence dossiers, and readable life stories built
            with a multi-agent research and two-key verification workflow.
          </p>
        </div>
        <div className={`${styles.heroActions} ${shared.enter} ${shared.d3}`}>
          <a
            className={shared.btnPrimary}
            href="https://palmer-family.vercel.app"
            target="_blank"
            rel="noreferrer"
          >
            Open the Family Website
            <ArrowUpRightIcon aria-hidden="true" size={16} />
          </a>
          <LockButton className={shared.btnGhost} />
        </div>
      </section>

      <dl
        className={`${shared.stats} ${styles.familyStats} ${shared.revealEach}`}
        aria-label="Family archive snapshot"
      >
        {stats.map((stat) => (
          <div key={stat.label} className={`${shared.stat} ${styles.familyStat}`}>
            <dt className={shared.slate}>{stat.label}</dt>
            <dd className={styles.statBody}>
              <span className={`${shared.statValue} ${styles.familyValue}`}>{stat.value}</span>
              <span className={styles.statNote}>{stat.note}</span>
            </dd>
          </div>
        ))}
      </dl>

      <section className={`${styles.notes} ${shared.revealEach}`} aria-label="How the archive is built">
        <article className={styles.note}>
          <h2 className={shared.h3}>Sourced line stories</h2>
          <p className={shared.muted}>
            Every narrative chapter ties directly back to primary records—census schedules,
            marriage licenses, deeds, and cemetery records—so relatives can read the story without
            digging through raw genealogy tables.
          </p>
        </article>
        <article className={styles.note}>
          <h2 className={shared.h3}>Multi-agent verification loop</h2>
          <p className={shared.muted}>
            Research lanes powered by Claude and Codex propose candidate records, while an
            independent second pass re-opens every citation before anything enters the master
            Google Sheet or publishes to the Next.js family site.
          </p>
        </article>
      </section>
    </SiteChrome>
  );
}
