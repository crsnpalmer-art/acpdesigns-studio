import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, LockSimpleIcon } from "@phosphor-icons/react/ssr";
import styles from "./screening.module.css";

export type SitePage = "home" | "work" | "systems" | "playbook" | "lab" | "about" | "private";

// Same public contact address the current site footer uses.
const contactHref = "mailto:crsnpalmer@gmail.com";

const navItems: { page: SitePage; label: string; href: string }[] = [
  { page: "work", label: "Work", href: "/work" },
  { page: "systems", label: "Systems", href: "/systems" },
  { page: "lab", label: "Lab", href: "/lab" },
  { page: "playbook", label: "Playbook", href: "/systems/playbook" },
  { page: "about", label: "About", href: "/about" },
];

function SiteHeader({ current }: { current?: SitePage }) {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/" aria-label="ACP Designs Studio home">
        <Image
          className={styles.brandMark}
          src="/studio/acp-mark-light.png"
          alt="ACP Designs Studio"
          width={660}
          height={182}
          unoptimized
          priority
        />
      </Link>
      <nav className={styles.nav} aria-label="Primary">
        {navItems.map((item) => (
          <Link
            key={item.page}
            className={styles.navLink}
            href={item.href}
            aria-current={item.page === current ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className={styles.headerActions}>
        <Link
          className={styles.navPrivateBtn}
          href="/3d"
          aria-current={current === "private" ? "page" : undefined}
        >
          <LockSimpleIcon aria-hidden="true" size={15} />
          Private
        </Link>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={`${styles.footerLead} ${styles.reveal}`}>
        <div className={styles.headStack}>
          <p className={styles.eyebrow}>Tell me about your work</p>
          <p className={styles.footerStatement}>Let&rsquo;s build something useful together.</p>
        </div>
        <a className={styles.btnGhost} href={contactHref}>
          Start a conversation
          <ArrowRightIcon aria-hidden="true" size={16} />
        </a>
      </div>
      <div className={styles.footerCols}>
        <div className={styles.footerStudio}>
          <Image
            className={styles.footerMark}
            src="/studio/acp-mark-light.png"
            alt="ACP Designs Studio"
            width={660}
            height={182}
            unoptimized
          />
          <span>Property systems studio</span>
          <span>Tuscaloosa, Alabama</span>
          <span className={styles.footerCoords}>33.2098° N · 87.5692° W</span>
        </div>
        <nav className={styles.footerNav} aria-label="Site">
          <span className={`${styles.slate} ${styles.footerNavTitle}`}>Site</span>
          <Link className={styles.footerLink} href="/work">Work</Link>
          <Link className={styles.footerLink} href="/systems">Systems</Link>
          <Link className={styles.footerLink} href="/lab">Lab</Link>
          <Link className={styles.footerLink} href="/about">About</Link>
        </nav>
        <nav className={styles.footerNav} aria-label="Playbook">
          <span className={`${styles.slate} ${styles.footerNavTitle}`}>Playbook</span>
          <Link className={styles.footerLink} href="/systems/playbook">Quickstart</Link>
          <Link className={styles.footerLink} href="/systems/playbook/build">Build</Link>
          <Link className={styles.footerLink} href="/systems/playbook/costs">Costs</Link>
          <Link className={styles.footerLink} href="/systems/playbook/reference">Reference</Link>
        </nav>
        <nav className={styles.footerNav} aria-label="Private and legal">
          <span className={`${styles.slate} ${styles.footerNavTitle}`}>Private &amp; legal</span>
          <Link className={styles.footerLink} href="/3d">3D Studio (Private)</Link>
          <Link className={styles.footerLink} href="/family">Family Tree (Private)</Link>
          <Link className={styles.footerLink} href="/privacy">Privacy &amp; data use</Link>
        </nav>
      </div>
      <div className={styles.footerRule}>
        <span>© {new Date().getFullYear()} ACP Designs Studio</span>
        <span>Built in Tuscaloosa. Working wherever better systems help.</span>
      </div>
    </footer>
  );
}

/**
 * Page shell for every page: skip link, header, main, footer.
 * `current` marks the page's link in the header; leave it out for a page with no link there.
 */
export function SiteChrome({ current, children }: { current?: SitePage; children: React.ReactNode }) {
  return (
    <div className={styles.shell} data-screening>
      <a className={styles.skip} href="#main-content">
        Skip to content
      </a>
      <SiteHeader current={current} />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </div>
  );
}
