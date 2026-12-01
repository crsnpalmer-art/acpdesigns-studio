import { Children, isValidElement } from "react";
import Link from "next/link";
import { ArrowDownIcon, MinusIcon, PlusIcon } from "@phosphor-icons/react/ssr";
import type { SlotId } from "@/content/slots";
import { MediaSlot } from "../MediaSlot";
import shared from "../screening.module.css";
import styles from "./Playbook.module.css";

export type PlaybookPage = "start" | "build" | "costs" | "reference";

const pages: readonly { id: PlaybookPage; href: string; label: string; slot: SlotId }[] = [
  { id: "start", href: "/systems/playbook", label: "Start", slot: "HF-20" },
  { id: "build", href: "/systems/playbook/build", label: "Build", slot: "HF-21" },
  { id: "costs", href: "/systems/playbook/costs", label: "Costs", slot: "HF-22" },
  { id: "reference", href: "/systems/playbook/reference", label: "Reference", slot: "HF-23" },
];

/** Stable anchor for a section that has no explicit id. */
function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type TocEntry = { id: string; title: string };

/**
 * Collects every section on the page for the "On this page" index. A section is
 * a <Section>, or a page-local wrapper around one (it has a string `title` plus a
 * `label` or `lead`). Cards also have a `title` but neither of those, so they are skipped.
 */
function collectSections(children: React.ReactNode, found: TocEntry[] = []): TocEntry[] {
  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;
    const props = child.props as {
      id?: unknown;
      title?: unknown;
      label?: unknown;
      lead?: unknown;
      children?: React.ReactNode;
    };
    const isSection =
      typeof props.title === "string" && (props.label !== undefined || props.lead !== undefined);
    if (isSection) {
      const title = props.title as string;
      found.push({ id: typeof props.id === "string" ? props.id : slugify(title), title });
    }
    if (props.children) collectSections(props.children, found);
  });
  return found;
}

type PlaybookProps = {
  /** Omit on standalone long-form pages (privacy) to hide the playbook tabs and index. */
  current?: PlaybookPage;
  /** Kept for callers; the site header now carries the way back. */
  back?: { href: string; label: string };
  eyebrow: string;
  title: string;
  lead: React.ReactNode;
  meta?: string;
  children: React.ReactNode;
};

export default function Playbook({ current, eyebrow, title, lead, meta, children }: PlaybookProps) {
  const page = pages.find((item) => item.id === current);
  const toc = page ? collectSections(children) : [];

  return (
    <article aria-labelledby="playbook-title">
      <header className={styles.intro}>
        <p className={`${shared.eyebrow} ${shared.enter}`}>{eyebrow}</p>
        <h1 className={`${shared.h1} ${styles.title} ${shared.enter} ${shared.d1}`} id="playbook-title">
          {title}
        </h1>
        <div className={`${shared.lead} ${styles.lead} ${shared.enter} ${shared.d3}`}>{lead}</div>
        {meta ? (
          <p className={`${shared.slate} ${styles.meta} ${shared.enter} ${shared.d4}`}>{meta}</p>
        ) : null}
      </header>

      {page ? (
        <>
          <nav className={styles.tabs} aria-label="Playbook pages">
            {pages.map((item) => (
              <Link
                key={item.id}
                className={styles.tab}
                href={item.href}
                aria-current={item.id === current ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <MediaSlot id={page.slot} bleed fill className={`${styles.band} ${shared.filmIn}`} />

          <nav className={styles.toc} aria-labelledby="toc-title">
            <div className={shared.headStack}>
              <p className={shared.eyebrow}>{toc.length} sections</p>
              <h2 className={shared.h2Small} id="toc-title">
                On this page
              </h2>
            </div>
            <ol className={styles.tocList}>
              {toc.map((entry, index) => (
                <li key={`${entry.id}-${index}`}>
                  <a className={styles.tocLink} href={`#${entry.id}`}>
                    <span className={styles.tocNumber}>{String(index + 1).padStart(2, "0")}</span>
                    {entry.title}
                    <ArrowDownIcon aria-hidden="true" size={14} className={styles.tocArrow} />
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </>
      ) : null}

      <div id="playbook-content" className={styles.body}>
        {children}
      </div>
    </article>
  );
}

type SectionProps = {
  id?: string;
  label: string;
  title: string;
  tone?: "default" | "dark" | "warn";
  /** Marks a section about a person deciding: its label takes the accent. */
  human?: boolean;
  children?: React.ReactNode;
};

export function Section({ id, label, title, tone = "default", human = false, children }: SectionProps) {
  const toneClass = tone === "dark" ? styles.dark : tone === "warn" ? styles.warn : "";
  return (
    <section id={id ?? slugify(title)} className={`${styles.section} ${toneClass}`}>
      <p className={`${shared.eyebrow} ${shared.reveal} ${human ? styles.labelHuman : ""}`}>{label}</p>
      <h2 className={`${styles.sectionTitle} ${shared.reveal}`}>{title}</h2>
      {children}
    </section>
  );
}

export function Lead({ children }: { children: React.ReactNode }) {
  return <p className={styles.sectionLead}>{children}</p>;
}

export function Callout({ children }: { children: React.ReactNode }) {
  return <aside className={styles.callout}>{children}</aside>;
}

export function Cards({ children, columns = 2 }: { children: React.ReactNode; columns?: 2 | 3 }) {
  return (
    <div
      className={`${styles.cards} ${shared.revealEach} ${columns === 3 ? styles.cardsThree : ""}`}
    >
      {children}
    </div>
  );
}

export function Card({
  title,
  marker,
  meta,
  children,
}: {
  title: React.ReactNode;
  marker?: string;
  meta?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.card}>
      {marker ? <span className={shared.slate}>{marker}</span> : null}
      <h3>{title}</h3>
      {meta ? <p className={styles.cardMeta}>{meta}</p> : null}
      {children}
    </div>
  );
}

export function Flow({ rows }: { rows: readonly (readonly [string, React.ReactNode])[] }) {
  return (
    <dl className={styles.flow}>
      {rows.map(([term, detail], index) => (
        <div key={term}>
          <dt>
            <span className={shared.slate}>{String(index + 1).padStart(2, "0")}</span>
            {term}
          </dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Checklist({ items }: { items: readonly React.ReactNode[] }) {
  return (
    <ol className={styles.checklist}>
      {items.map((item, index) => (
        <li key={index}>
          <span className={styles.checkBox} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function TableWrap({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className={styles.tableWrap} role="region" aria-label={label} tabIndex={0}>
      <table>{children}</table>
    </div>
  );
}

/** Long scripts and prompts fold to their first two lines so the page stays scannable. */
const FOLD_AFTER_LINES = 12;

export function Code({ children, label }: { children: string; label?: string }) {
  const lines = children.split("\n");
  if (lines.length <= FOLD_AFTER_LINES) {
    return (
      <pre className={styles.pre} aria-label={label} tabIndex={0}>
        <code>{children}</code>
      </pre>
    );
  }

  const preview = lines.filter((line) => line.trim() !== "").slice(0, 2).join("\n");
  return (
    <details className={styles.fold}>
      <summary className={styles.foldSummary}>
        <span className={styles.foldHead}>
          <span className={styles.foldLabel}>{label ?? "Code"}</span>
          <span className={`${shared.slate} ${styles.foldHint}`}>
            <span className={styles.whenClosed}>Show all {lines.length} lines</span>
            <span className={styles.whenOpen}>Hide</span>
            <PlusIcon aria-hidden="true" size={14} className={styles.whenClosed} />
            <MinusIcon aria-hidden="true" size={14} className={styles.whenOpen} />
          </span>
        </span>
        <span className={`${styles.foldPreview} ${styles.whenClosed}`}>{preview}</span>
      </summary>
      <pre className={styles.pre} aria-label={label} tabIndex={0}>
        <code>{children}</code>
      </pre>
    </details>
  );
}

export function Faq({ question, children }: { question: string; children: React.ReactNode }) {
  return (
    <details className={styles.faq}>
      <summary className={styles.faqSummary}>
        {question}
        <PlusIcon aria-hidden="true" size={16} className={styles.whenClosed} />
        <MinusIcon aria-hidden="true" size={16} className={styles.whenOpen} />
      </summary>
      <div className={styles.faqAnswer}>{children}</div>
    </details>
  );
}

export function Download({
  href,
  primary = false,
  children,
}: {
  href: string;
  /** The page's one primary action. */
  primary?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      className={`${primary ? shared.btnPrimary : shared.btnGhost} ${styles.download}`}
      href={href}
      download
    >
      {children}
      <ArrowDownIcon aria-hidden="true" size={16} />
    </a>
  );
}
