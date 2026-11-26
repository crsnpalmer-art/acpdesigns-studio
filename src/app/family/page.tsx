import type { Metadata } from "next";
import { ArrowUpRightIcon, LockKeyIcon } from "@phosphor-icons/react/ssr";
import FieldManualChrome from "@/components/field-manual/FieldManualChrome";
import { FamilyLockButton } from "./FamilyGateClient";
import styles from "./FamilyPage.module.css";

export const metadata: Metadata = {
  title: "Palmer Family Tree — Private Archive · ACP Designs Studio",
  description: "Password-protected family genealogy archive and sourced family stories.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function FamilyPage() {
  return (
    <FieldManualChrome
      page="other"
      skipHref="#family-main"
      skipLabel="Skip to family archive"
    >
      <section id="family-main" className={styles.section} tabIndex={-1}>
        <div className={styles.archive}>
          <div className={styles.hero}>
            <div>
              <p className={styles.eyebrow}>
                <LockKeyIcon aria-hidden="true" />
                Private family archive
              </p>
              <h1>Palmer Family Tree</h1>
              <p className={styles.lead}>
                A sourced family tree, historical evidence dossiers, and readable life stories built with a multi-agent research and two-key verification workflow.
              </p>
            </div>
            <div className={styles.heroActions}>
              <a
                className={styles.primaryLink}
                href="https://palmer-family.vercel.app"
                target="_blank"
                rel="noreferrer"
              >
                Open the Family Website <ArrowUpRightIcon aria-hidden="true" />
              </a>
              <FamilyLockButton />
            </div>
          </div>

          <dl className={styles.stats} aria-label="Family archive snapshot">
            <div>
              <dt>Documented people</dt>
              <dd>215+</dd>
              <small>Sourced profiles in the master register</small>
            </div>
            <div>
              <dt>Verified passages</dt>
              <dd>739+</dd>
              <small>Reviewed census, vital, and archival records</small>
            </div>
            <div>
              <dt>Privacy boundary</dt>
              <dd>Two-key</dd>
              <small>Living family members masked automatically</small>
            </div>
          </dl>

          <div className={styles.cards}>
            <article className={styles.card}>
              <h2>Sourced line stories</h2>
              <p>
                Every narrative chapter ties directly back to primary records—census schedules, marriage licenses, deeds, and cemetery records—so relatives can read the story without digging through raw genealogy tables.
              </p>
            </article>
            <article className={styles.card}>
              <h2>Multi-agent verification loop</h2>
              <p>
                Research lanes powered by Claude and Codex propose candidate records, while an independent second pass re-opens every citation before anything enters the master Google Sheet or publishes to the Next.js family site.
              </p>
            </article>
          </div>
        </div>
      </section>
    </FieldManualChrome>
  );
}
