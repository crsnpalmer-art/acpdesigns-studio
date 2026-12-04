import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, LockKeyIcon } from "@phosphor-icons/react/ssr";
import { SiteChrome } from "../SiteChrome";
import shared from "../screening.module.css";
import { BarndoFeature } from "./BarndoFeature";
import { LockButton } from "./LockButton";
import styles from "./Private.module.css";

const propertyRenders = [
  {
    title: "Pinnacle Park at Northriver",
    tag: "50 townhomes · 360° & 3D",
    detail:
      "Photo-matched Cycles renders, 6-view 360° walkthrough with Day ↔ Dusk and Pool Pavilion, plus architectural 2D & 3D plans.",
    image: "/api/studio/pinnacle-aerial.webp",
    alt: "3D aerial rendering of Pinnacle Park at Northriver townhomes",
    href: "https://pinnacle-park-model.vercel.app/panoramas/",
    cta: "Launch 360° Tour",
    tourHref: "https://pinnacle-park-model.vercel.app/",
  },
  {
    title: "First and Main Condominiums",
    tag: "30 condos · 360° & A111 plans",
    detail:
      "Live Day ↔ Dusk 360° room walkthroughs, 3D tour, and dimension-verified A111 architectural 2D floor plans.",
    image: "/api/studio/first-and-main-3d.webp",
    alt: "3D tour preview of First and Main Condominiums in Northport",
    href: "https://first-main-condominiums.vercel.app/panoramas/",
    cta: "Launch 360° Tour",
    tourHref: "https://first-main-condominiums.vercel.app/",
  },
  {
    title: "The Station Townhomes",
    tag: "16 townhomes · 360° & floor plans",
    detail:
      "Twilight & daylight 360° walkthroughs, Cycles gallery, and detailed 2D/3D unit layouts for Main Avenue townhomes.",
    image: "/api/studio/the-station-dusk.webp",
    alt: "Twilight 3D rendering of The Station Townhomes in Northport, Alabama",
    href: "https://the-station-3d.vercel.app/panoramas/",
    cta: "Launch 360° Tour",
    tourHref: "https://the-station-3d.vercel.app/",
  },
];

const archiveMeta = [
  { label: "High-res archive", value: "24 downloadable stills" },
  { label: "Technical boards", value: "6 labeled MEP & solar X-rays" },
  { label: "WebGL 3D viewers", value: "5 interactive models" },
  { label: "Communities covered", value: "Barndo · Pinnacle · F&M · Station · Forest Lake" },
];

const stackPills = [
  "Hermes",
  "Claude",
  "Gemini",
  "Cortex",
  "Twilio",
  "ElevenLabs",
  "Figma",
  "AppFolio",
  "Blender · Three.js",
];

/** The private 3D renderings and CAD studio, shown once the site password is entered. */
export default function ThreeDPage() {
  return (
    <SiteChrome current="private">
      <section className={styles.bar} aria-label="Private 3D studio controls">
        <p className={`${shared.slate} ${styles.status}`}>
          <LockKeyIcon aria-hidden="true" size={14} />
          Private 3D Renderings &amp; CAD Studio · Unlocked
        </p>
        <div className={styles.barActions}>
          <a className={shared.textLink} href="https://palmercc.co" target="_blank" rel="noreferrer">
            Open palmercc.co Archive
            <ArrowUpRightIcon aria-hidden="true" size={16} />
          </a>
          <LockButton className={styles.lockCompact} />
        </div>
      </section>

      <section className={styles.hero} aria-labelledby="showcase-3d-title">
        <div className={styles.heroStack}>
          <p className={`${shared.eyebrow} ${shared.enter}`}>
            3D renderings, CAD &amp; spatial builds
          </p>
          <h1 id="showcase-3d-title" className={`${styles.h1} ${shared.enter} ${shared.d1}`}>
            From raw dimensions to interactive 3D.
          </h1>
        </div>
        <div className={`${styles.heroAside} ${shared.enter} ${shared.d3}`}>
          <p className={shared.muted}>
            Architectural visualizations, MEP coordination models, and browser-based property
            walkthroughs built alongside the software and operations stack.
          </p>
          <a
            className={shared.textLink}
            href="https://palmer-3d-tours.vercel.app"
            target="_blank"
            rel="noreferrer"
          >
            Open Interactive 3D Hub
            <ArrowUpRightIcon aria-hidden="true" size={16} />
          </a>
        </div>
      </section>

      <BarndoFeature />

      <section className={`${styles.renders} ${shared.revealEach}`} aria-label="Community renders">
        {propertyRenders.map((item) => (
          <article key={item.title} className={styles.render}>
            <div className={styles.thumb}>
              {/* Unoptimized for the same reason as the Barndominium stage: the file is gated. */}
              <Image src={item.image} alt={item.alt} fill unoptimized loading="lazy" />
            </div>
            <div className={styles.renderBody}>
              <p className={shared.slate}>{item.tag}</p>
              <h2 className={shared.h3}>{item.title}</h2>
              <p className={shared.muted}>{item.detail}</p>
              <div className={styles.renderLinks}>
                <a className={shared.textLink} href={item.href} target="_blank" rel="noreferrer">
                  {item.cta}
                  <ArrowUpRightIcon aria-hidden="true" size={16} />
                </a>
                <a
                  className={`${shared.textLink} ${styles.quietLink}`}
                  href={item.tourHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  3D Floor Plan
                  <ArrowUpRightIcon aria-hidden="true" size={16} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>

      <article
        className={`${styles.archive} ${shared.reveal}`}
        aria-label="Palmer Construction Company Renderings Studio"
      >
        <div className={styles.archiveCopy}>
          <p className={shared.eyebrow}>Dedicated renderings hub · palmercc.co</p>
          <h2 className={shared.h2Small}>Palmer Construction Renderings &amp; 3D Studio</h2>
          <p className={shared.muted}>
            A separate password-protected visual archive built specifically to organize and share
            our 3D renderings, labeled solar/plumbing/HVAC X-ray boards, downloadable
            full-resolution stills, and direct browser launchers for every Palmer community model.
          </p>
          <div className={styles.archiveActions}>
            <a
              className={shared.btnPrimary}
              href="https://palmercc.co"
              target="_blank"
              rel="noreferrer"
            >
              Open palmercc.co
              <ArrowUpRightIcon aria-hidden="true" size={16} />
            </a>
            <a
              className={shared.textLink}
              href="https://palmer-3d-tours.vercel.app"
              target="_blank"
              rel="noreferrer"
            >
              All 3D Tours Hub
              <ArrowUpRightIcon aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
        <dl className={styles.meta}>
          {archiveMeta.map((item) => (
            <div key={item.label} className={styles.spec}>
              <dt className={shared.slate}>{item.label}</dt>
              <dd className={styles.specValue}>{item.value}</dd>
            </div>
          ))}
        </dl>
      </article>

      <section className={styles.stack} aria-label="Platforms and tools we build with">
        <div className={styles.stackTitle}>
          <p className={shared.slate}>The studio stack</p>
          <p className={styles.stackLine}>Built across AI, voice, design, and 3D pipelines</p>
        </div>
        <ul className={styles.pills}>
          {stackPills.map((tool) => (
            <li key={tool} className={styles.pill}>
              {tool}
            </li>
          ))}
        </ul>
        <Link className={shared.textLink} href="/systems">
          See the full stack
          <ArrowRightIcon aria-hidden="true" size={16} />
        </Link>
      </section>
    </SiteChrome>
  );
}
