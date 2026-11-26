import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowDownIcon,
  CubeIcon,
  CodeIcon,
  BrainIcon,
  BuildingsIcon,
  ChatCircleDotsIcon,
  CirclesThreePlusIcon,
  CurrencyDollarIcon,
  HardDrivesIcon,
  LockSimpleIcon,
  PaletteIcon,
  PhoneCallIcon,
  ShieldCheckIcon,
  TrendUpIcon,
  WrenchIcon,
  XLogoIcon,
} from "@phosphor-icons/react/ssr";
import {
  agents,
  snapshotDate,
  type Agent,
  type Job,
} from "@/content/operating-map";
import styles from "./OperatingMap.module.css";
import SystemsSections from "./SystemsSections";
import WorkflowConstellation from "./WorkflowConstellation";

const icons = {
  main: CirclesThreePlusIcon,
  work: BuildingsIcon,
  lyra: PhoneCallIcon,
  maintenance: WrenchIcon,
  collections: CurrencyDollarIcon,
  finance: TrendUpIcon,
  ops: ShieldCheckIcon,
  memory: BrainIcon,
  tweeter: XLogoIcon,
} as const;

const emptyChat = "This lane had no scheduled jobs in the snapshot.";
const emptyMac = "This lane had no background jobs in the snapshot.";

function JobList({ jobs, empty }: { jobs: Job[]; empty?: string }) {
  if (jobs.length === 0) {
    return <p className={styles.empty}>{empty}</p>;
  }

  return (
    <ol>
      {jobs.map((job) =>
        job.guide ? (
          <li key={job.name} className={styles.jobItem}>
            <details className={styles.job}>
              <summary>
                <strong>{job.name}</strong>
                <em>{job.cadence}</em>
                <span>{job.detail}</span>
              </summary>
              <dl className={styles.guide}>
                <div><dt>Looks at</dt><dd>{job.guide.reads}</dd></div>
                <div><dt>How it works</dt><dd>{job.guide.how}</dd></div>
                <div><dt>Result</dt><dd>{job.guide.result}</dd></div>
                <div><dt>Carson&rsquo;s part</dt><dd>{job.guide.you}</dd></div>
              </dl>
            </details>
          </li>
        ) : (
          <li key={job.name}>
            <strong>{job.name}</strong>
            <em>{job.cadence}</em>
            <span>{job.detail}</span>
          </li>
        ),
      )}
    </ol>
  );
}

function Dossier({ agent }: { agent: Agent }) {
  const Icon = icons[agent.id];

  return (
    <>
    <article className={styles.dossier} id={agent.id} aria-labelledby={`${agent.id}-title`}>
      <header>
        <Icon aria-hidden="true" />
        <p>{agent.lane}</p>
        <h2 id={`${agent.id}-title`}>{agent.name}</h2>
        <strong>{agent.title}</strong>
      </header>

      <div className={styles.blocks}>
        <section>
          <p>What it does</p>
          <span>{agent.detail}</span>
        </section>
        <section>
          <p>Responsible for</p>
          <ul>
            {agent.owns.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <p>On a schedule · open one to see how it works</p>
          <JobList jobs={agent.chatRoutines} empty={emptyChat} />
        </section>
        <section>
          <p>Always running</p>
          <JobList jobs={agent.macJobs} empty={emptyMac} />
        </section>
      </div>
    </article>
    </>
  );
}

const projects = [
  {
    discipline: "Property operations",
    title: "Automated daily ops",
    description:
      "End-to-end leasing, maintenance, unit turns, and collections workflows across 109 units in four Tuscaloosa and Northport communities—synced directly with AppFolio.",
    specs: ["Hermes", "Claude Duet", "AppFolio", "109 units"],
    href: "#workflows",
    action: "See the workflows",
    icon: BuildingsIcon,
  },
  {
    discipline: "3D renderings & CAD",
    title: "Barndominium & 3D tours",
    description:
      "A full 45′ × 26′ post-frame barndominium conversion (Cycles renders, 8 DXF trade drawings, 12-sheet permit PDF) plus interactive Three.js walkthroughs for Pinnacle Park, First & Main, and The Station.",
    specs: ["Blender Cycles", "Three.js GLB", "8 DXF sheets", "MEP & CAD"],
    href: "/#3d-showcase",
    action: "Explore 3D & Barndominium",
    icon: CubeIcon,
  },
  {
    discipline: "Voice & messaging",
    title: "Lyra 24/7 phone & SMS",
    description:
      "Answers leasing and maintenance calls and texts around the clock using Twilio and ElevenLabs—verifying callers, checking live availability, and escalating emergencies or money/lease decisions.",
    specs: ["Twilio", "ElevenLabs", "24/7 voice & SMS", "Human handoff"],
    href: "/#lyra-demo",
    action: "Try the Lyra demo",
    icon: PhoneCallIcon,
  },
  {
    discipline: "Apps & software",
    title: "iOS & web products",
    description:
      "Shipping focused software from scratch: The Portal (CFB transfers on the App Store), HabitForge (live web app), KnowYourHome (iOS home records), TodoToNotes, and Find Your Fit.",
    specs: ["SwiftUI · iOS", "Next.js", "The Portal", "HabitForge"],
    href: "/#projects",
    action: "View all apps",
    icon: CodeIcon,
  },
  {
    discipline: "Design & memory",
    title: "Figma, Cortex & multi-model AI",
    description:
      "Component systems and visual specs in Figma paired with Cortex structured memory and plain-text playbooks—so Claude, Gemini, and Codex stay aligned across every repo and workflow.",
    specs: ["Figma", "Cortex", "Claude", "Gemini"],
    href: "#tools",
    action: "Inspect the stack",
    icon: PaletteIcon,
  },
  {
    discipline: "Private archive",
    title: "Palmer Family Tree",
    description:
      "A sourced genealogy archive with 215+ profiles, 739+ verified historical record passages, and readable family line stories built through a two-key agent verification loop.",
    specs: ["215+ profiles", "739+ citations", "Two-key verify", "Password gated"],
    href: "/family",
    action: "Unlock family archive",
    icon: LockSimpleIcon,
  },
];

const reviewPath = [
  ["01 · Incoming", "Twilio calls & SMS, property email, AppFolio records, or CAD specs"],
  ["02 · Verified", "Cross-checked against live source data, Cortex memory, and approved rules"],
  ["03 · Prepared", "Hermes, Claude Duet, and Gemini draft replies, vendor sheets, or builds"],
  ["04 · Approved", "Routine facts ship cleanly; money, leases, and dispatch wait for a person"],
];

export default function OperatingMap() {
  return (
    <section id="operating-map" className={styles.map} aria-labelledby="systems-title" tabIndex={-1}>
      <header className={styles.intro}>
        <div>
          <p className={styles.kicker}>ACP Designs Studio / Systems</p>
          <h1 id="systems-title">The work behind <em>the work.</em></h1>
          <p className={styles.lead}>
            Property operations, interactive 3D, and software we build in the studio. Here’s
            where AI fits into that work and where a person takes over.
          </p>
          <div className={styles.jumpLinks}>
            <a href="#building">What we’re building <ArrowDownIcon aria-hidden="true" /></a>
            <a href="#tools">AI platforms <ArrowDownIcon aria-hidden="true" /></a>
            <a href="#fleet">Hermes, Claude Duet &amp; Grok <ArrowDownIcon aria-hidden="true" /></a>
          </div>
        </div>
        <div className={styles.diagram}>
          <p className={styles.kicker}>A property workflow</p>
          <ol>
            {reviewPath.map(([title, detail], index) => (
              <li key={title} style={{ "--step": index } as React.CSSProperties}>
                <span aria-hidden="true" />
                <div><strong>{title}</strong><p>{detail}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </header>

      <WorkflowConstellation sectionId="systems-workflow-map" />

      <div className={styles.body}>
        <section className={styles.projects} id="building" aria-labelledby="building-title">
          <h2 id="building-title">What we’re building<span>.</span></h2>
          <div className={styles.projectGrid}>
            {projects.map(({ discipline, title, description, specs, href, action, icon: Icon }) => (
              <article key={title}>
                <Icon aria-hidden="true" />
                <p className={styles.kicker}>{discipline}</p>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul className={styles.projectSpecs} aria-label={`${title} stack and scope`}>
                  {specs.map((spec) => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>
                <Link href={href}>{action} <ArrowRightIcon aria-hidden="true" /></Link>
              </article>
            ))}
          </div>
        </section>

        <SystemsSections />

        <details className={styles.archive}>
          <summary>October Hermes operating map</summary>
          <header className={styles.teamHead}>
            <h2>How Hermes was organized.</h2>
            <span>Snapshot from {snapshotDate}. The lanes and job descriptions show how this version was set up.</span>
          </header>

          <div className={styles.layout}>
            <nav className={styles.laneNav} aria-label="October Hermes specialists">
              {agents.map((agent) => {
                const Icon = icons[agent.id];
                return (
                  <a key={agent.id} href={`#${agent.id}`}>
                    <Icon aria-hidden="true" />
                    <span>{agent.lane}</span>
                    <strong>{agent.name}</strong>
                  </a>
                );
              })}
            </nav>

            <div className={styles.dossiers}>
              {agents.map((agent) => (
                <Dossier key={agent.id} agent={agent} />
              ))}
            </div>
          </div>
        </details>

        <footer className={styles.note}>
          <ChatCircleDotsIcon aria-hidden="true" />
          <p>See how the studio handles email and other data on the <Link href="/privacy">privacy page</Link>.</p>
          <HardDrivesIcon aria-hidden="true" />
        </footer>
      </div>
    </section>
  );
}
