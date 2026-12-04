import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { SiteChrome } from "../SiteChrome";
import shared from "../screening.module.css";
import styles from "./NotFound.module.css";

/** Shown for any address the site has no page for. */
export default function NotFoundPage() {
  return (
    <SiteChrome>
      <section className={styles.hero} aria-labelledby="not-found-title">
        <p className={`${shared.eyebrow} ${shared.enter}`}>404 · Page not found</p>
        <h1 id="not-found-title" className={`${styles.h1} ${shared.enter} ${shared.d1}`}>
          This page isn&rsquo;t here.
        </h1>
        <p className={`${shared.lead} ${styles.lead} ${shared.enter} ${shared.d2}`}>
          The link may be old, or the page may have moved. The home page and the work list are
          the quickest ways back.
        </p>
        <div className={`${styles.actions} ${shared.enter} ${shared.d3}`}>
          <Link className={shared.btnPrimary} href="/">
            Back to home
            <ArrowRightIcon aria-hidden="true" size={16} />
          </Link>
          <Link className={shared.btnGhost} href="/work">
            See the work
          </Link>
        </div>
      </section>
    </SiteChrome>
  );
}
