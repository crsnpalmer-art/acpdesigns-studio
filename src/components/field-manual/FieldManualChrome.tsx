import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import styles from "./FieldManual.module.css";
import studioStyles from "./StudioHome.module.css";

const nav = [
  { id: "projects", home: "#projects", away: "/#projects", label: "Projects" },
  { id: "systems", home: "/systems", away: "/systems", label: "Systems" },
  { id: "case-studies", home: "#case-studies", away: "/#case-studies", label: "Case studies" },
  { id: "field-notes", home: "#field-notes", away: "/#field-notes", label: "What I've learned" },
  { id: "playbook", home: "/systems/playbook", away: "/systems/playbook", label: "Playbook" },
] as const;

const playbookLinks = [
  ["/systems/playbook", "Start"],
  ["/systems/playbook/build", "Build"],
  ["/systems/playbook/costs", "Costs"],
  ["/systems/playbook/reference", "Reference"],
] as const;

const contactHref = "mailto:crsnpalmer@gmail.com";

export type ChromePage = "home" | "systems" | "playbook" | "other";

type FieldManualChromeProps = {
  children: React.ReactNode;
  page: ChromePage;
  skipHref: string;
  skipLabel: string;
};

function Wordmark() {
  return (
    <span className={styles.wordmark}>
      <b aria-hidden="true">ACP</b>
      <span>
        ACP Designs Studio
        <small>Carson Palmer</small>
      </span>
    </span>
  );
}

function StudioHomeHeader() {
  return (
    <header className={studioStyles.header}>
      <a className={studioStyles.brand} href="#top" aria-label="ACP Designs Studio home">
        <b aria-hidden="true">ACP<span>.</span></b>
        <span>Designs<br />Studio</span>
      </a>
      <nav aria-label="Primary">
        <a href="#selected-work">Selected work</a>
        <a className={studioStyles.headerResource} href="/systems">Systems</a>
        <a className={studioStyles.headerResource} href="/systems/playbook">Playbook</a>
        <a className={studioStyles.pill} href="#lyra-demo">
          Try Lyra <ArrowUpRightIcon aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}

export default function FieldManualChrome({
  children,
  page,
  skipHref,
  skipLabel,
}: FieldManualChromeProps) {
  const onHome = page === "home";

  return (
    <main id={onHome ? "top" : undefined} className={onHome ? `${styles.manual} ${studioStyles.homeManual}` : styles.manual}>
      <a className={styles.skipLink} href={skipHref}>
        {skipLabel}
      </a>

      {onHome ? (
        <StudioHomeHeader />
      ) : (
        <>
          <span className={styles.readingLine} aria-hidden="true" />
          <header className={styles.header}>
            <Link href="/" className={styles.identity} aria-label="ACP Designs Studio home">
              <Wordmark />
            </Link>
            <nav aria-label="Primary" className={styles.primaryNav}>
              <ul>
                {nav.map((item) => (
                  <li key={item.id}>
                    <a href={item.away} aria-current={item.id === page ? "page" : undefined}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <Link className={styles.headerContact} href="/#contact">Contact</Link>
          </header>
        </>
      )}

      {children}

      <footer id="contact" className={styles.footer}>
        <div className={styles.footerLead}>
          <p className={styles.sectionLabel}>Tell me about your work</p>
          <p className={styles.footerStatement}>Let&apos;s build something useful together.</p>
          <a className={styles.primaryButton} href={contactHref}>
            Start a conversation <ArrowRightIcon aria-hidden="true" />
          </a>
        </div>

        <div className={styles.footerColumns}>
          <div className={styles.footerBrand}>
            <Wordmark />
            <p>Property systems studio<br />Tuscaloosa, Alabama<br />33.2098° N · 87.5692° W</p>
          </div>
          <nav aria-label="Site">
            <p>Site</p>
            <ul>
              {nav.slice(0, 4).map((item) => (
                <li key={item.id}>
                  <a href={onHome ? item.home : item.away}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Playbook">
            <p>Playbook</p>
            <ul>
              {playbookLinks.map(([href, label]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Legal and contact">
            <p>Legal</p>
            <ul>
              <li><a href="/privacy">Privacy &amp; data use</a></li>
              <li><a href={contactHref}>Email Carson</a></li>
            </ul>
          </nav>
        </div>

        <div className={styles.footerRule}>
          <p>© {new Date().getFullYear()} ACP Designs Studio</p>
          <p>Built in Tuscaloosa. Working wherever better systems help.</p>
        </div>
      </footer>
    </main>
  );
}
