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
import StudioVisualShowcase from "./StudioVisualShowcase";
import WorkflowConstellation from "./WorkflowConstellation";
import styles from "./FieldManual.module.css";

const projectGroups = [
  {
    label: "Property systems & automations",
    slug: "property-workflows",
    projects: [
      {
        name: "Lyra",
        detail: "24/7 Twilio + ElevenLabs voice & text assistant for leasing and maintenance.",
        status: "Live",
        href: "#lyra-demo",
      },
      {
        name: "Hermes + Claude Duet",
        detail: "Multi-agent orchestration, scheduled property reviews, and Cortex memory.",
        status: "Live",
        href: "/systems",
      },
      {
        name: "AppFolio Workflow",
        detail: "Open work orders organized into daily vendor sheets and exception flags.",
        status: "Live",
        href: "/systems#workflows",
      },
      {
        name: "Kae",
        detail: "Move-in pages and turn checklists for student units.",
        status: "Seasonal",
        href: "#case-studies",
      },
      {
        name: "Lease Tracker",
        detail: "Occupancy, renewals, and the next action on every unit.",
        status: "Live",
        href: "/systems#workflows",
      },
      {
        name: "Palmer Control Center",
        detail: "Internal command center for daily property operations.",
        status: "Private",
        href: null,
      },
    ],
  },
  {
    label: "Apps & software",
    slug: "apps-and-software",
    projects: [
      {
        name: "The Portal",
        detail: "Every FBS college football transfer, in one fast iOS scan.",
        status: "App Store",
        href: "https://apps.apple.com/us/app/the-portal-cfb-transfers/id6757326986",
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
        name: "TodoToNotes",
        detail: "Turns handwritten lists into structured Apple Notes.",
        status: "Prototype",
        href: null,
      },
      {
        name: "Find Your Fit",
        detail: "Matches prospective residents to the right property.",
        status: "In review",
        href: null,
      },
    ],
  },
  {
    label: "3D, CAD & Family Archive",
    slug: "spatial-and-family",
    projects: [
      {
        name: "Barndominium 3D CAD & MEP",
        detail: "45′ × 26′ post-frame conversion with Cycles renders, Three.js viewer, and DXF/PDF permit sets.",
        status: "Public",
        href: "#3d-showcase",
      },
      {
        name: "3D Property Walkthroughs",
        detail: "Interactive models and panoramas for Pinnacle Park, First and Main, and The Station.",
        status: "Live",
        href: "#3d-showcase",
      },
      {
        name: "Palmer Family Tree",
        detail: "Sourced genealogy archive, 215+ profiles, and family line stories.",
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
    name: "Palmer Construction Company",
    type: "Company + full portfolio",
    href: "https://www.palmerconstructioncompany.co/",
  },
  {
    name: "Pinnacle Park at Northriver",
    type: "Property website",
    href: "https://www.pinnacleparknr.com/",
  },
  {
    name: "First and Main",
    type: "Property website",
    href: "https://www.firstandmaincondos.com/",
  },
  {
    name: "The Station Townhomes",
    type: "Property website",
    href: "https://www.thestationonmainave.com/",
  },
  {
    name: "Forest Lake Homes",
    type: "Forest Lake + Rosemary Circle",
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

      <StudioVisualShowcase />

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
          <p className={styles.sectionLabel}>Property websites</p>
          <h2 id="property-directory-title">Visit the full portfolio.</h2>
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
