import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, LockSimpleIcon } from "@phosphor-icons/react/ssr";
import SiteLockLink from "./SiteLockLink";
import styles from "./FieldManual.module.css";
import studioStyles from "./StudioHome.module.css";

const nav = [
  { id: "projects", home: "#projects", away: "/#projects", label: "Projects" },
  { id: "3d-showcase", home: "/3d", away: "/3d", label: "3D Studio (Private)" },
  { id: "systems", home: "/systems", away: "/systems", label: "Systems" },
  { id: "case-studies", home: "#case-studies", away: "/#case-studies", label: "Portfolio & SEO" },
  { id: "family", home: "/family", away: "/family", label: "Family Tree (Private)" },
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
    <span className={studioStyles.footerLogoWrap}>
      <Image
        src="/studio/acp-logo-light.png"
        alt="ACP Designs Studio — Armon Carson Palmer"
        width={701}
        height={253}
        className={studioStyles.footerLogo}
      />
      <small>Armon Carson Palmer</small>
    </span>
  );
}

function StudioHeader({ page }: { page: ChromePage }) {
  const home = page === "home";
  return (
    <header className={`${studioStyles.header}${home ? "" : ` ${studioStyles.interiorHeader}`}`}>
      <Link className={studioStyles.brand} href={home ? "#top" : "/"} aria-label="ACP Designs Studio home">
        <Image
          src="/studio/acp-mark-light.png"
          alt=""
          width={660}
          height={182}
          className={studioStyles.brandMark}
          priority
        />
        <span className={studioStyles.brandText}>Designs<br />Studio</span>
      </Link>
      <nav aria-label="Primary">
        <Link className={studioStyles.headerWork} href={home ? "#selected-work" : "/#selected-work"}>Work</Link>
        <Link className={studioStyles.headerWork} href={home ? "#workflow" : "/#workflow"}>Workflows</Link>
        <Link className={studioStyles.headerResource} href="/systems" aria-current={page === "systems" ? "page" : undefined}>Systems</Link>
        <Link className={studioStyles.headerResource} href="/systems/playbook" aria-current={page === "playbook" ? "page" : undefined}>Playbook</Link>
        <Link className={studioStyles.headerFamily} href="/3d">
          <LockSimpleIcon aria-hidden="true" /> 3D
        </Link>
        <Link className={studioStyles.headerFamily} href="/family">
          <LockSimpleIcon aria-hidden="true" /> Family
        </Link>
        <Link className={studioStyles.pill} href={home ? "#lyra-demo" : "/#lyra-demo"}>
          Try Lyra <ArrowUpRightIcon aria-hidden="true" />
        </Link>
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
    <main id={onHome ? "top" : undefined} className={`${styles.manual} ${studioStyles.studioTheme}`}>
      <a className={styles.skipLink} href={skipHref}>
        {skipLabel}
      </a>

      <StudioHeader page={page} />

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
              {nav.slice(0, 5).map((item) => (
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
              <li><SiteLockLink /></li>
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
