import Image from "next/image";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
  ClipboardTextIcon,
  FlowArrowIcon,
  PhoneCallIcon,
} from "@phosphor-icons/react/ssr";
import DayTimeline from "./DayTimeline";
import FieldManualChrome from "./FieldManualChrome";
import HermesExplainer from "./HermesExplainer";
import PropertyShowcase from "./PropertyShowcase";
import StudioHomeIntro from "./StudioHomeIntro";
import StudioLabSection from "./StudioLabSection";
import ThreeDLockedTeaser from "./ThreeDLockedTeaser";
import WorkflowConstellation from "./WorkflowConstellation";
import styles from "./FieldManual.module.css";

const projectGroups = [
  {
    label: "Property systems & automations",
    slug: "property-workflows",
    projects: [
      {
        name: "Claude Duet + Hermes",
        detail: "17+ cloud property workflows paired with 14 active Mac ops/wiki jobs and 33 standby failover clones.",
        status: "Live",
        href: "/systems#fleet",
      },
      {
        name: "Lyra",
        detail: "Always-on Twilio + ElevenLabs voice & SMS assistant synced from Google Sheets to Cloudflare KV & RAG.",
        status: "Live",
        href: "#lyra-demo",
      },
      {
        name: "Rent Palmer (rentpalmer.com)",
        detail: "Custom student application (/apply) and referral hub (/referral) with prefilled friend-apply links.",
        status: "Live",
        href: "https://rentpalmer.com",
      },
      {
        name: "Leasing & Renewals Pipeline",
        detail: "Numbered Google Sheet suite (Leasing HQ, Renewals, Referrals, Applications), Apps Script syncs & lease-sender.",
        status: "Live",
        href: "/systems#leasing-pipeline",
      },
      {
        name: "AppFolio + Collections HQ",
        detail: "Daily 6:30 AM vendor PDFs via Apps Script, Unit Turn Board, and hybrid Gmail + Realm-X approval cards.",
        status: "Live",
        href: "/systems#workflows",
      },
      {
        name: "Kae",
        detail: "Move-in pages and turn checklists for student communities.",
        status: "Seasonal",
        href: "#case-studies",
      },
    ],
  },
  {
    label: "Apps & software",
    slug: "apps-and-software",
    projects: [
      {
        name: "Volley",
        detail: "Native macOS iMessage reply desk: scans 30 days, flags urgent work threads, drafts with [CHECK] safety gates.",
        status: "Built · macOS",
        href: "#lab",
      },
      {
        name: "The Portal",
        detail: "Every FBS college football transfer, in one fast iOS scan.",
        status: "App Store",
        href: "https://apps.apple.com/us/app/the-portal-cfb-transfers/id6757326986",
      },
      {
        name: "TodoToNotes",
        detail: "Open-source macOS app converting handwritten lists via Claude, OpenAI, or Gemini vision into native Apple Notes checklists.",
        status: "Built · macOS",
        href: "#lab",
      },
      {
        name: "HabitForge",
        detail: "Calm daily structure across four parts of the day.",
        status: "Web live",
        href: "https://habitforgeai.com",
      },
      {
        name: "KnowYourHome",
        detail: "Resident move-in companion iOS app with unit codes and setup checklists.",
        status: "In progress",
        href: "#lab",
      },
      {
        name: "Find Your Fit",
        detail: "Matches prospective residents to the right property.",
        status: "In review",
        href: "#lab",
      },
    ],
  },
  {
    label: "Websites, Marketing & Private Studios",
    slug: "spatial-and-family",
    projects: [
      {
        name: "AppFolio Websites & Local SEO",
        detail: "5 custom-themed Duda sites with anti-cannibalization keyword lanes, JSON-LD/FAQ schema, review flows & video kits.",
        status: "Live",
        href: "/systems#marketing-sites",
      },
      {
        name: "Palmer CC Renderings (palmercc.co)",
        detail: "Private renderings studio: 24 high-res stills, 6 labeled MEP/solar X-ray boards, and 5 interactive WebGL viewers.",
        status: "Password protected",
        href: "/3d",
      },
      {
        name: "Barndominium 3D CAD & MEP",
        detail: "45′ × 26′ post-frame conversion with Cycles renders, Three.js viewer, and 8 DXF / 12-sheet permit sets.",
        status: "Password protected",
        href: "/3d",
      },
      {
        name: "Palmer Family Tree",
        detail: "Sourced genealogy archive, 215+ profiles, 739+ verified citations, and family line stories.",
        status: "Password protected",
        href: "/family",
      },
    ],
  },
];

const process = [
  ["01", "Observe", "Start in the real workflow."],
  ["02", "Clarify", "Find the friction and the handoff."],
  ["03", "Build", "Ship the smallest useful system."],
  ["04", "Prove", "Test it where the work happens."],
  ["05", "Improve", "Document, automate, and refine."],
];

const propertySites = [
  {
    name: "Rent Palmer — Applications & Referrals",
    type: "Custom Cloudflare hub · /apply + /referral",
    href: "https://rentpalmer.com/",
  },
  {
    name: "Palmer Construction Company",
    type: "AppFolio (Duda) · Portfolio authority hub",
    href: "https://www.palmerconstructioncompany.co/",
  },
  {
    name: "Pinnacle Park at Northriver",
    type: "AppFolio (Duda) · North Tuscaloosa 3BR luxury townhomes",
    href: "https://www.pinnacleparknr.com/",
  },
  {
    name: "First and Main Condominiums",
    type: "AppFolio (Duda) · Northport riverfront 3BR condos",
    href: "https://www.firstandmaincondos.com/",
  },
  {
    name: "The Station Townhomes",
    type: "AppFolio (Duda) · Downtown Northport 4BR townhomes",
    href: "https://www.thestationonmainave.com/",
  },
  {
    name: "Forest Lake Homes",
    type: "AppFolio (Duda) · Tuscaloosa 4BR houses + Rosemary Circle",
    href: "https://www.forestlakerentals.com/",
  },
];

export default function FieldManualPage() {
  return (
    <FieldManualChrome
      page="home"
      skipHref="#main-content"
      skipLabel="Skip to the work"
    >
      <StudioHomeIntro />

      <WorkflowConstellation sectionId="workflow" />

      <ThreeDLockedTeaser />

      <StudioLabSection />

      <section id="projects" className={styles.projectIndex} aria-labelledby="project-index-title">
        <p className={styles.sectionLabel} id="project-index-title">Featured projects</p>
        <div className={styles.projectGroups}>
          {projectGroups.map((group) => (
            <section className={styles.projectGroup} key={group.slug} aria-labelledby={`${group.slug}-title`}>
              <h3 id={`${group.slug}-title`}>{group.label}</h3>
              <div className={styles.projectRail}>
                {group.projects.map((project) => {
                  const status = (
                    <em
                      className={
                        project.status === "Live"
                          ? styles.statusLive
                          : project.status === "In review"
                            ? styles.statusReview
                            : undefined
                      }
                    >
                      {project.status}
                    </em>
                  );
                  // Projects with nothing public to show yet render as a plain card, not a link.
                  if (!project.href) {
                    return (
                      <div key={project.name}>
                        <span className={styles.projectName}>{project.name}</span>
                        <span className={styles.projectDetail}>{project.detail}</span>
                        {status}
                      </div>
                    );
                  }
                  const external = project.href.startsWith("http");
                  return (
                    <a
                      href={project.href}
                      key={project.name}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                    >
                      <span className={styles.projectName}>{project.name}</span>
                      <ArrowRightIcon aria-hidden="true" />
                      <span className={styles.projectDetail}>{project.detail}</span>
                      {status}
                    </a>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </section>

      <HermesExplainer />

      <DayTimeline />

      <PropertyShowcase />

      <nav className={styles.propertyDirectory} aria-labelledby="property-directory-title">
        <div className={styles.propertyDirectoryIntro}>
          <p className={styles.sectionLabel}>Websites &amp; local SEO</p>
          <h2 id="property-directory-title">Six live web surfaces, built with zero keyword overlap.</h2>
        </div>
        <ol>
          {propertySites.map((property, index) => (
            <li key={property.name}>
              <a href={property.href} target="_blank" rel="noreferrer">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{property.name}</strong>
                <small>{property.type}</small>
                <ArrowUpRightIcon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="systems" className={styles.processSection} aria-labelledby="process-title">
        <div className={styles.processIntro}>
          <p className={styles.sectionLabel}>How I work</p>
          <h2 id="process-title">Field-tested. Iterate. Ship. Repeat.</h2>
        </div>
        <ol className={styles.processList}>
          {process.map(([number, title, detail]) => (
            <li key={number}>
              <span>{number}</span>
              <strong>{title}</strong>
              <p>{detail}</p>
              <i aria-hidden="true" />
            </li>
          ))}
        </ol>
      </section>

      <section id="field-notes" className={styles.manifesto} aria-labelledby="manifesto-title">
        <div className={styles.manifestoCopy}>
          <p className={styles.sectionLabel}>What I&apos;ve learned</p>
          <h2 id="manifesto-title">I build systems that respect people and reality.</h2>
          <p>
            Real property is people work. Technology should make it lighter, clearer,
            and more accountable—not hide it behind another screen.
          </p>
          <ul>
            <li><CheckCircleIcon aria-hidden="true" />Human approval is the foundation.</li>
            <li><CheckCircleIcon aria-hidden="true" />Useful beats clever.</li>
            <li><CheckCircleIcon aria-hidden="true" />Document the process, then improve it.</li>
            <li><CheckCircleIcon aria-hidden="true" />Measure what matters, then do better.</li>
          </ul>
        </div>
        <div className={styles.towerArt}>
          <Image
            src="/editorial/tuscaloosa-water-tower-blueprint.png"
            width={1024}
            height={1024}
            sizes="(max-width: 800px) 80vw, 34vw"
            alt="Blueprint-style illustration of a classic Tuscaloosa water tower"
          />
        </div>
      </section>

      <section className={styles.systemNotes} aria-labelledby="system-notes-title">
        <div className={styles.notesLead}>
          <p className={styles.sectionLabel}>The operating principles</p>
          <h2 id="system-notes-title">Three signals I keep in every build.</h2>
        </div>
        <article>
          <PhoneCallIcon aria-hidden="true" />
          <span>Signal 01</span>
          <h3>Meet people where they already are.</h3>
          <p>Phone, email, text, forms, and handwritten notes can all be good inputs.</p>
        </article>
        <article>
          <FlowArrowIcon aria-hidden="true" />
          <span>Signal 02</span>
          <h3>Make the handoff visible.</h3>
          <p>A system earns trust when everyone can see what happens next.</p>
        </article>
        <article>
          <ClipboardTextIcon aria-hidden="true" />
          <span>Signal 03</span>
          <h3>Keep judgment in the loop.</h3>
          <p>Automation prepares the work. A person owns the decision.</p>
        </article>
      </section>

    </FieldManualChrome>
  );
}
