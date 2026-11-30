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
    discipline: "Cloud + local AI ops",
    title: "Claude Duet + Hermes standby",
    description:
      "17+ cloud property workflows in Claude Duet (collections, vendor PDFs, Unit Turn Board, Lyra QA, marketing) paired with 14 active local Hermes jobs and 33 paused failover clones across 109 units in 5 communities.",
    specs: ["Claude Duet", "Hermes v0.23.5", "Apps Script", "33 failover clones"],
    href: "#fleet",
    action: "Explore the fleet",
    icon: BuildingsIcon,
  },
  {
    discipline: "Leasing, referrals & Sheets",
    title: "Rent Palmer & Renewals Pipeline",
    description:
      "Custom Cloudflare application & referral hub (rentpalmer.com) with prefilled friend-apply links, numbered Google Sheet trackers (Leasing HQ, Renewals, Referrals, Applications), Playwright lease-sender, and daily Signing Watch.",
    specs: ["rentpalmer.com", "4 Sheet trackers", "Referral linking", "Lease-sender"],
    href: "#leasing-pipeline",
    action: "See the leasing pipeline",
    icon: PaletteIcon,
  },
  {
    discipline: "Voice & messaging",
    title: "Lyra 24/7 + Volley macOS",
    description:
      "Lyra answers 24/7 calls & SMS via Twilio, ElevenLabs, Cloudflare KV, and an editable Google Sheet. Volley scans 30 days of iMessages on the Mac and drafts replies with [CHECK] safety gates and door-code masking.",
    specs: ["Twilio + ElevenLabs", "Volley macOS", "Sheet -> KV/RAG", "Zero auto-send"],
    href: "#lyra-line",
    action: "Inspect Lyra & Volley",
    icon: PhoneCallIcon,
  },
  {
    discipline: "Websites & local SEO",
    title: "5 AppFolio Websites & Marketing",
    description:
      "Five individually themed property sites built in the AppFolio Websites (Duda) editor plus rentpalmer.com—running anti-cannibalization keyword lanes, JSON-LD + FAQ schema, 60-second YouTube walkthrough kits, and SMS review flows.",
    specs: ["5 Duda sites", "Anti-cannibalization SEO", "JSON-LD + FAQ", "Video & flyers"],
    href: "#marketing-sites",
    action: "Explore sites & SEO",
    icon: CodeIcon,
  },
  {
    discipline: "Original software",
    title: "macOS, iOS & web apps",
    description:
      "Practical tools built for daily work: Volley (macOS iMessage reply desk), TodoToNotes (open-source macOS handwriting-to-Apple-Notes app), The Portal (App Store), HabitForge, KnowYourHome, Third Eye, and Human Atlas.",
    specs: ["Volley", "TodoToNotes", "The Portal", "HabitForge"],
    href: "/#lab",
    action: "View all apps",
    icon: CodeIcon,
  },
  {
    discipline: "Private studios",
    title: "3D CAD (palmercc.co) & Family Tree",
    description:
      "Password-protected architectural 3D studio (Barndominium CAD/MEP, 24 high-res renders, 6 labeled X-ray boards, 5 WebGL tours at /3d & palmercc.co) plus the sourced Palmer Family Tree archive (/family).",
    specs: ["palmercc.co", "Private /3d", "Private /family", "Two-key verify"],
    href: "/3d",
    action: "Unlock private 3D studio",
    icon: CubeIcon,
  },
];

const reviewPath = [
  ["01 · Incoming", "Lyra calls/SMS, rentpalmer.com forms, property inboxes, iMessages, or scheduled cloud runs"],
  ["02 · Verified", "Cross-checked against live AppFolio records, numbered Google Sheets, and Cortex wiki memory"],
  ["03 · Prepared", "Claude Duet, Apps Script, Hermes, and Volley prepare vendor PDFs, drafts, and Realm-X cards"],
  ["04 · Approved", "Routine facts send cleanly; money, leases, legal notices, dispatch, and Volley texts wait for me"],
];

export default function OperatingMap() {
  return (
    <section id="operating-map" className={styles.map} aria-labelledby="systems-title" tabIndex={-1}>
      <header className={styles.intro}>
        <div>
          <p className={styles.kicker}>ACP Designs Studio / Systems</p>
          <h1 id="systems-title">The work behind <em>the work.</em></h1>
          <p className={styles.lead}>
            How our cloud Claude Duet jobs, local Hermes standby fleet, Lyra voice/SMS, Volley macOS app,
            leasing &amp; referral trackers, and property websites all fit together—and where a person stays in control.
          </p>
          <div className={styles.jumpLinks}>
            <a href="#fleet">Duet, Hermes &amp; Standby <ArrowDownIcon aria-hidden="true" /></a>
            <a href="#leasing-pipeline">Leasing &amp; Sheets <ArrowDownIcon aria-hidden="true" /></a>
            <a href="#marketing-sites">Websites &amp; SEO <ArrowDownIcon aria-hidden="true" /></a>
            <a href="#lyra-line">Lyra &amp; Guardrails <ArrowDownIcon aria-hidden="true" /></a>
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
          <summary>Historical snapshot: v1 Local-First Hermes map (October 2026)</summary>
          <header className={styles.teamHead}>
            <h2>How v1 Hermes was organized before the Claude Duet cloud split.</h2>
            <span>Archived snapshot from {snapshotDate}. Today, 17+ property workflows run in Claude Duet, 14 ops/wiki jobs run live in Hermes, and 33 Hermes property clones stay paused for failover parity.</span>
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
