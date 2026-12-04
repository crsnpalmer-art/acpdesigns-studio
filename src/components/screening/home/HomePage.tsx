import Link from "next/link";
import { ArrowRightIcon, LockSimpleIcon } from "@phosphor-icons/react/ssr";
import { projects } from "@/content/projects";
import type { SlotId } from "@/content/slots";
import { AppIcon } from "../AppIcon";
import { MediaSlot } from "../MediaSlot";
import { SiteChrome } from "../SiteChrome";
import shared from "../screening.module.css";
import { LyraDemo } from "./LyraDemo";
import styles from "./Home.module.css";

const stats = [
  { value: "109", label: "Units across 5 communities" },
  { value: "17+", label: "Cloud AI workflows" },
  { value: "8", label: "Live connected pipelines" },
  { value: "24/7", label: "Voice & SMS intake with Lyra" },
];

const propertyAiCount = projects.filter((p) => p.category === "property-ai").length;
const appsCount = projects.filter((p) => p.category === "apps").length;

const doors: {
  slot: SlotId;
  slate: string;
  title: string;
  copy: string;
  href: string;
  locked?: boolean;
  icons?: string[];
}[] = [
  {
    slot: "HF-02",
    slate: `01 · ${propertyAiCount} systems · 109 units`,
    title: "Property AI",
    copy: "Lyra, Claude Duet + Hermes, Rent Palmer, the leasing & renewals pipeline, AppFolio + Collections Ops and Kae.",
    href: "/work#property-ai",
  },
  {
    slot: "HF-03",
    slate: `02 · ${appsCount} apps · macOS, iOS, web`,
    title: "Apps",
    copy: "Volley, The Portal, TodoToNotes, HabitForge, KnowYourHome, and 5 more studio utilities.",
    href: "/work#apps",
    icons: ["Volley", "The Portal", "TodoToNotes", "HabitForge", "KnowYourHome"],
  },
  {
    slot: "HF-04",
    slate: "03 · 5 property sites + rentpalmer.com",
    title: "Websites & SEO",
    copy: "Six live web surfaces, built with zero keyword overlap.",
    href: "/work#websites",
  },
  {
    slot: "HF-05",
    slate: "04 · Password protected · /3d",
    title: "3D & Spatial",
    copy: "Architectural renderings, Barndominium CAD/MEP drawings and property walkthroughs, kept behind a private password gate.",
    href: "/work#spatial",
    locked: true,
  },
];

const gateSteps = [
  {
    label: "01 · Draft",
    title: "The system prepares the work.",
    copy: "Leasing replies and resident messages are written up and held for review.",
  },
  {
    label: "02 · My decision",
    title: "Approve, edit, skip — or let a checker send.",
    copy: "Routine leasing replies and simple resident text answers can send when they pass a checker. Money, leases, and legal still wait.",
    human: true,
  },
  {
    label: "03 · Act",
    title: "Only that message goes out.",
    copy: "The approved message sends, and a record of it is kept.",
  },
];

const daySteps: { time: string; label: string; human?: boolean }[] = [
  { time: "Early morning", label: "Vendor PDFs & leasing sync" },
  { time: "Morning", label: "Rent roll & Lyra balances" },
  { time: "Mid-morning", label: "Digests & unit turn board" },
  { time: "On demand", label: "Volley iMessage reply desk" },
  { time: "Weekdays", label: "Inbox triage & signing watch" },
  { time: "All day", label: "Lyra answers 24/7 calls & SMS" },
  { time: "Milestones", label: "Hybrid collections approvals", human: true },
  { time: "Evening", label: "Lyra QA & cloud health logs" },
  { time: "Overnight", label: "Hermes tends memory & health" },
  { time: "Weekly", label: "Scorecards, SEO & GBP checks" },
];

export default function HomePage() {
  return (
    <SiteChrome current="home">
      <section className={styles.hero}>
        <p className={`${shared.eyebrow} ${shared.enter}`}>
          Independent design &amp; software studio · Tuscaloosa, Alabama
        </p>
        <h1 className={shared.h1}>
          <span className={`${shared.line} ${shared.enter} ${shared.d1}`}>Built for</span>{" "}
          <span className={`${shared.line} ${shared.enter} ${shared.d2}`}>real work.</span>
        </h1>
        <div className={styles.heroRow}>
          <p className={`${shared.lead} ${styles.heroLead} ${shared.enter} ${shared.d3}`}>
            AI property operations, leasing &amp; marketing systems, macOS/iOS apps, and
            architectural 3D.
          </p>
          <div className={`${styles.heroActions} ${shared.enter} ${shared.d4}`}>
            <Link className={shared.btnPrimary} href="/work">
              Explore the work
              <ArrowRightIcon aria-hidden="true" size={16} />
            </Link>
            <Link className={shared.btnGhost} href="/systems">
              Explore the studio systems
            </Link>
          </div>
        </div>
      </section>

      <figure>
        <MediaSlot id="HF-01" bleed className={shared.filmIn} />
        <figcaption className={`${shared.slate} ${styles.heroCaption}`}>
          <span>ACP Designs Studio · Property systems, software, 3D</span>
          <span>33.2098° N · 87.5692° W</span>
        </figcaption>
      </figure>

      <section className={`${shared.stats} ${shared.revealEach}`} aria-label="By the numbers">
        {stats.map((stat) => (
          <div key={stat.label} className={shared.stat}>
            <span className={shared.statValue}>{stat.value}</span>
            <span className={shared.slate}>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className={shared.section} id="selected-work">
        <div className={`${shared.sectionHead} ${shared.reveal}`}>
          <h2 className={shared.h2}>Selected work.</h2>
          <Link className={shared.textLink} href="/work">
            All {projects.length} projects
            <ArrowRightIcon aria-hidden="true" size={16} />
          </Link>
        </div>
        <div className={`${styles.doors} ${shared.revealEach}`}>
          {doors.map((door) => (
            <Link key={door.title} className={styles.door} href={door.href}>
              <MediaSlot
                id={door.slot}
                sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
              />
              <div className={styles.doorText}>
                <span className={`${shared.slate} ${styles.doorSlate}`}>
                  {door.locked ? <LockSimpleIcon aria-hidden="true" size={13} /> : null}
                  {door.slate}
                </span>
                <h3 className={styles.doorTitle}>{door.title}</h3>
                <p className={styles.doorCopy}>{door.copy}</p>
                {door.icons ? (
                  <span className={styles.doorIcons} aria-hidden="true">
                    {door.icons.map((name) => (
                      <AppIcon key={name} name={name} size={36} />
                    ))}
                  </span>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={`${styles.lyra} ${shared.ruled}`} id="lyra-demo">
        <div className={`${styles.lyraText} ${shared.reveal}`}>
          <p className={shared.eyebrow}>Voice &amp; text assistant · Interactive demo</p>
          <h2 className={shared.h2}>Follow a request.</h2>
          <p className={`${shared.muted} ${styles.lyraLead}`}>
            Follow what happens when a leasing inquiry or maintenance call comes in.
          </p>
          <LyraDemo />
          <Link className={shared.textLink} href="/work/lyra">
            Read the Lyra case study
            <ArrowRightIcon aria-hidden="true" size={16} />
          </Link>
        </div>
        <MediaSlot id="HF-06" fill className={`${styles.lyraSlot} ${shared.reveal}`} />
      </section>

      <section className={`${shared.section} ${shared.ruled}`} id="approval">
        <div className={`${shared.headStack} ${shared.reveal}`}>
          <p className={`${shared.eyebrow} ${shared.eyebrowAccent}`}>Human in the loop</p>
          <h2 className={`${shared.h2} ${styles.gateHeading}`}>
            A person still makes the calls that matter.
          </h2>
        </div>
        <div className={`${styles.gate} ${shared.revealEach}`}>
          {gateSteps.map((step) => (
            <article
              key={step.label}
              className={`${styles.gateCard} ${step.human ? styles.gateCardHuman : ""}`}
            >
              <span className={`${shared.slate} ${step.human ? shared.eyebrowAccent : ""}`}>
                {step.label}
              </span>
              <h3 className={shared.h3}>{step.title}</h3>
              <p className={styles.gateCopy}>{step.copy}</p>
            </article>
          ))}
        </div>
        <Link className={`${shared.textLink} ${styles.gateLink}`} href="/systems">
          Explore the studio systems
          <ArrowRightIcon aria-hidden="true" size={16} />
        </Link>
      </section>

      <section className={`${shared.section} ${shared.ruled}`} id="day">
        <div className={`${shared.sectionHead} ${shared.reveal}`}>
          <div className={shared.headStack}>
            <p className={shared.eyebrow}>Around the clock</p>
            <h2 className={shared.h2}>One day, on the clock.</h2>
          </div>
          <p className={`${shared.muted} ${shared.headAside}`}>
            The same day, every day. The systems run the routine so a person only handles the
            judgment calls.
          </p>
        </div>
        <ol className={`${styles.day} ${shared.reveal}`}>
          {daySteps.map((step, index) => (
            <li key={step.label} className={styles.dayStep}>
              <span className={`${shared.slate} ${step.human ? shared.eyebrowAccent : ""}`}>
                {String(index + 1).padStart(2, "0")} · {step.time}
              </span>
              <span className={styles.dayLabel}>{step.label}</span>
            </li>
          ))}
        </ol>
        <p className={styles.dayNote}>
          Drawn from the real schedule, rounded to the rhythm of the day. A person still owns
          money, leases, and legal. Routine replies can send when they pass a checker.
        </p>
      </section>
    </SiteChrome>
  );
}
