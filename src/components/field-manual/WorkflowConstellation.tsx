"use client";

import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import styles from "./WorkflowConstellation.module.css";

type WorkflowNode = {
  id: string;
  tag: string;
  label: string;
  sub: string;
  detail: string;
  isGate?: boolean;
};

type WorkflowSpec = {
  id: string;
  number: string;
  shortName: string;
  title: string;
  cadence: string;
  summary: string;
  humanRule: string;
  nodes: WorkflowNode[];
};

const WORKFLOWS: WorkflowSpec[] = [
  {
    id: "lyra",
    number: "01",
    shortName: "Lyra Voice & SMS",
    title: "24/7 Voice & SMS Intake",
    cadence: "Always on · Twilio + ElevenLabs + KV",
    summary:
      "Prospects and residents call or text one number day or night. Lyra answers from Sheet-synced KV/RAG rules, checks live availability and tenant balances, books tours, and escalates sensitive decisions.",
    humanRule: "Tours, rent/payment plans, legal questions, and vendor dispatch wait for Carson.",
    nodes: [
      {
        id: "in",
        tag: "Input",
        label: "Call or SMS",
        sub: "Twilio + missed-call",
        detail: "A prospect asks about availability or a resident reports maintenance by phone or text; missed calls trigger one follow-up text.",
      },
      {
        id: "voice",
        tag: "Voice AI",
        label: "Lyra + ElevenLabs",
        sub: "24/7 voice & SMS",
        detail: "Lyra greets callers naturally with ElevenLabs voice synthesis and matches known residents via the synced tenant directory.",
      },
      {
        id: "kb",
        tag: "Verify",
        label: "Sheet -> KV + RAG",
        sub: "Facts & live balances",
        detail: "Reads policies from Lyra Answers Google Sheet synced to Cloudflare KV & RAG, plus daily 7:05 AM tenant balances.",
      },
      {
        id: "gate",
        tag: "Human Gate",
        label: "Carson Review",
        sub: "Money · Lease · Law",
        detail: "Routine factual replies go out cleanly; anything touching money, leases, legal, or dispatch pauses for human approval.",
        isGate: true,
      },
      {
        id: "out",
        tag: "Result",
        label: "QA & Heartbeats",
        sub: "Self-improving loop",
        detail: "Claude Duet runs call QA, drafts KB improvements, and writes every cloud check to Duet Heartbeat.",
      },
    ],
  },
  {
    id: "duet",
    number: "02",
    shortName: "Claude Duet Ops",
    title: "Cloud Property Operations & Collections",
    cadence: "17+ Cloud Jobs · Duet + Apps Script",
    summary:
      "Claude Duet runs recurring portfolio workflows in the cloud—5 collections jobs, 6:30 AM vendor work-order PDFs via Apps Script, Unit Turn Board, leasing digests, marketing audits, and inbox triage.",
    humanRule: "Draft-only Property Gmail notices and one-click AppFolio Realm-X Plus cards—zero unattended sends.",
    nodes: [
      {
        id: "sources",
        tag: "Sources",
        label: "AppFolio + Inboxes",
        sub: "109 units · 5 sites",
        detail: "Reads live occupancy, rent roll, open maintenance, balances, and incoming property email across all communities.",
      },
      {
        id: "duet",
        tag: "Cloud AI",
        label: "Claude Duet",
        sub: "17+ portfolio jobs",
        detail: "Updates Collections HQ, Lyra - Tenant Balances, Unit Turn Board, 6 trade PDFs, and weekly marketing/GBP audits.",
      },
      {
        id: "bridges",
        tag: "Bridges",
        label: "Apps Script + Desktop",
        sub: "Drive IDs & watches",
        detail: "Apps Script publishes 6 vendor PDFs to fixed Drive IDs every 10 min and syncs Leasing HQ; Claude Desktop runs Signing Watch.",
      },
      {
        id: "gate",
        tag: "Human Gate",
        label: "Gmail + Realm-X",
        sub: "Draft & approve",
        detail: "Stages Property Gmail drafts (with guarantor CCs & ledger PDFs) plus native AppFolio Realm-X SMS/note approval cards.",
        isGate: true,
      },
      {
        id: "digest",
        tag: "Output",
        label: "Digests & Scorecards",
        sub: "Verified records",
        detail: "Delivers crisp morning status briefs, Friday collections scorecards, and Alabama-compliant notice checklists.",
      },
    ],
  },
  {
    id: "hermes",
    number: "03",
    shortName: "Hermes + Standby",
    title: "Local Control Plane, Cortex & Failover",
    cadence: "14 Active + 33 Standby · Studio Mac",
    summary:
      "Hermes (v0.23.5) runs local ops health and Cortex/planning-wiki curation across 8 lanes while maintaining 33 paused standby clones of every cloud property workflow for one-command failover.",
    humanRule: "Live tool output outranks memory; service changes, failover resumes, and external sends require Carson's OK.",
    nodes: [
      {
        id: "events",
        tag: "Signal",
        label: "Mac & Chat Events",
        sub: "8 Telegram lanes",
        detail: "Captures local health checks, credential/Playwright monitors, Kanban handoffs, and new session notes.",
      },
      {
        id: "hermes",
        tag: "Switchboard",
        label: "Hermes Gateway",
        sub: "14 active Mac jobs",
        detail: "Runs local Ops/System Health, weekly backups, weekly agent rules, and Lyra Tenant Wiki delta ingest.",
      },
      {
        id: "cortex",
        tag: "Memory",
        label: "Cortex + Wiki",
        sub: "Shared plain text",
        detail: "Curates project pages, decisions, and closed-attempt tombstones shared across Claude, Gemini, Codex, and Hermes.",
      },
      {
        id: "gate",
        tag: "Failover",
        label: "33 Standby Clones",
        sub: "Verified parity",
        detail: "Every cloud property job has a verified paused Hermes twin ready to resume if cloud ops ever pause.",
        isGate: true,
      },
      {
        id: "health",
        tag: "Output",
        label: "Resilient Stack",
        sub: "Zero lock-in",
        detail: "Keeps local tools healthy, backed up, and aligned—with Grok Bot cleanly retired to eliminate clutter.",
      },
    ],
  },
  {
    id: "leasing",
    number: "04",
    shortName: "Leasing & Referrals",
    title: "Rent Palmer, Referrals & Sheet Suite",
    cadence: "Live · rentpalmer.com + 4 Sheets",
    summary:
      "Connects rentpalmer.com (/apply 6-step student intake + /referral with prefilled friend-apply links & flyers) into 4 numbered Google Sheets, Apps Script syncs, Playwright lease-sender, and Signing Watch.",
    humanRule: "Playwright lease-sender checks live balances and waits for explicit APPROVE and SEND commands on every lease.",
    nodes: [
      {
        id: "intake",
        tag: "Web Hub",
        label: "rentpalmer.com",
        sub: "/apply + /referral",
        detail: "Mobile 6-step student application (~5 min, e-sign) plus Pinnacle Park /apply-now and Fall 2027 referral flyers.",
      },
      {
        id: "referral",
        tag: "Linking",
        label: "Referral Loop",
        sub: "$100/bed · $250 cap",
        detail: "Current residents submit referrals before friends apply and get a prefilled rentpalmer.com/apply?property=... link to text.",
      },
      {
        id: "sheets",
        tag: "Trackers",
        label: "4 Numbered Sheets",
        sub: "Leasing HQ + Apps Script",
        detail: "1 · Leasing HQ (Bedroom Board, Action Queue), 2 · Renewal Forms, 3 · Referrals, and 4 · Applications synced twice daily.",
      },
      {
        id: "gate",
        tag: "Human Gate",
        label: "Lease-Sender Gate",
        sub: "APPROVE / SEND",
        detail: "Playwright checks live Collections HQ + Lyra balances before preparing AppFolio by-the-bed or renewal e-sign packets.",
        isGate: true,
      },
      {
        id: "watch",
        tag: "Follow-up",
        label: "Signing Watch",
        sub: "Daily unsigned check",
        detail: "Claude Desktop signing-watch-daily flags stalled lease signatures so every bed closes cleanly.",
      },
    ],
  },
  {
    id: "volley",
    number: "05",
    shortName: "Volley Reply Desk",
    title: "Volley macOS App & Urgent Text Stack",
    cadence: "On demand · Native macOS SwiftUI",
    summary:
      "Scans the last 30 days of iMessages when opened, separates Work/Personal threads, pins urgent messages, and drafts safe replies via Claude or Codex—paired with Claude Desktop's weekday urgent-text scan.",
    humanRule: "Nothing runs when closed, [CHECK] notes disable Send until resolved, and a 3-second cancel bar re-checks live threads.",
    nodes: [
      {
        id: "scan",
        tag: "30-Day Scan",
        label: "Messages + Contacts",
        sub: "Read-only local scan",
        detail: "Finds every thread where the other person spoke last and matches Work, Personal, Urgent, and tenant context.",
      },
      {
        id: "mask",
        tag: "Privacy",
        label: "Code Masking",
        sub: "Keep on this Mac",
        detail: "Automatically masks door/access codes before drafting and honors per-contact local-only exclusions.",
      },
      {
        id: "draft",
        tag: "Draft AI",
        label: "Top 6 Work Drafts",
        sub: "Claude / Codex CLI",
        detail: "Auto-drafts the top 6 one-to-one work threads using subscriptions (no API keys) plus quick Shorter/Decline/Steer controls.",
      },
      {
        id: "gate",
        tag: "Human Gate",
        label: "[CHECK] Safety Lock",
        sub: "Prices · Legal · Dates",
        detail: "Never guesses dates, prices, balances, or fair-housing answers; Send stays locked until every [CHECK] is reviewed.",
        isGate: true,
      },
      {
        id: "send",
        tag: "Safe Send",
        label: "3-Sec Re-Check",
        sub: "Catches phone replies",
        detail: "Re-checks the thread right before sending so if a new text arrived or Carson already replied on iPhone, it stops and offers redraft.",
      },
    ],
  },
  {
    id: "websites",
    number: "06",
    shortName: "Websites & SEO",
    title: "5 AppFolio Websites & Marketing Engine",
    cadence: "Live · Duda + Local SEO + Video",
    summary:
      "Five custom-themed property websites built in the AppFolio Websites (Duda) editor plus rentpalmer.com, backed by anti-cannibalization SEO, JSON-LD/FAQ schema, YouTube kits, and review automation.",
    humanRule: "Carson approves all brand copy, theme rules, pricing changes, and live Duda republishes.",
    nodes: [
      {
        id: "themes",
        tag: "5 Duda Sites",
        label: "Distinct Brands",
        sub: "Custom Head/Body CSS",
        detail: "Palmer Hub, Pinnacle Park, First & Main, The Station, and Forest Lake each carry bespoke typography and color polish.",
      },
      {
        id: "seo",
        tag: "Local SEO",
        label: "Zero Overlap Lanes",
        sub: "JSON-LD + FAQPage",
        detail: "Each site owns a separate Tuscaloosa/Northport search niche with upgraded LocalBusiness, ApartmentComplex, and FAQ schema.",
      },
      {
        id: "media",
        tag: "Content",
        label: "Video, Blogs & Flyers",
        sub: "Review SMS engine",
        detail: "60-second YouTube walkthrough kits, local SEO blog posts, Fall 2027 referral flyers, and post-tour Google review texts.",
      },
      {
        id: "gate",
        tag: "Human Gate",
        label: "Brand & QA Gate",
        sub: "Desktop + mobile",
        detail: "Every site edit, citation merge, and republish is verified live on desktop and mobile before closing.",
        isGate: true,
      },
      {
        id: "audit",
        tag: "Monitor",
        label: "Weekly Gap Checks",
        sub: "Vacancy & GBP watch",
        detail: "Cloud routines flag vacancy-vs-listing gaps, website/KB drift, and new Google Business Profile reviews.",
      },
    ],
  },
  {
    id: "cad3d",
    number: "07",
    shortName: "3D CAD & palmercc",
    title: "Private 3D Renderings, CAD & palmercc.co",
    cadence: "Password gated · /3d + palmercc.co",
    summary:
      "Turns dimension-verified specs into Blender Cycles renders, 8 DXF/12-sheet permit drawings, 6 labeled MEP X-ray boards, and 5 interactive WebGL 3D property models—protected behind /3d and palmercc.co.",
    humanRule: "Carson checks field measurements, approves visual craft, and controls password access to /3d and palmercc.co.",
    nodes: [
      {
        id: "spec",
        tag: "Source",
        label: "Sealed Plans + JSON",
        sub: "Dimension verified",
        detail: "Field dimensions, sealed A111 plan sets, and MEP constraints live in one shared architectural spec.",
      },
      {
        id: "blender",
        tag: "3D Render",
        label: "Blender Cycles",
        sub: "24 high-res stills",
        detail: "Generates exterior, twilight, kitchen, cutaway, and 6 labeled solar/plumbing/HVAC X-ray boards.",
      },
      {
        id: "cad",
        tag: "Drawings",
        label: "8 DXF + Permit PDF",
        sub: "5 WebGL viewers",
        detail: "Exports trade DXF sheets, 12-sheet permit PDFs, and interactive Three.js walkthroughs for all communities.",
      },
      {
        id: "gate",
        tag: "Access Gate",
        label: "Private /3d Studio",
        sub: "Password protected",
        detail: "Renderings, Barndominium CAD/MEP boards, and tour launchers stay gated on /3d and palmercc.co.",
        isGate: true,
      },
      {
        id: "archive",
        tag: "Archive",
        label: "palmercc.co Hub",
        sub: "Lightbox + downloads",
        detail: "Dedicated Palmer Construction visual studio organizing all 24 renders, MEP boards, and 3D viewers in one spot.",
      },
    ],
  },
  {
    id: "family",
    number: "08",
    shortName: "Family Archive",
    title: "Two-Key Genealogy Research",
    cadence: "Password gated · /family",
    summary:
      "Builds the Palmer Family Tree with independent two-key verification—every proposed census or vital record is re-opened before entering the archive.",
    humanRule: "Living family members are masked automatically and publishing always requires Carson's OK.",
    nodes: [
      {
        id: "records",
        tag: "Archive",
        label: "Primary Records",
        sub: "739+ passages",
        detail: "Census schedules, marriage licenses, deeds, and archival photos gathered into structured research rounds.",
      },
      {
        id: "research",
        tag: "Lane 01",
        label: "Claude + Codex",
        sub: "Draft proposals",
        detail: "Research agents extract exact dates, places, and source citations into reviewable proposal sheets.",
      },
      {
        id: "verify",
        tag: "Lane 02",
        label: "Two-Key Verify",
        sub: "Re-open source",
        detail: "A second independent pass re-opens every citation and rejects unsupported claims before import.",
      },
      {
        id: "gate",
        tag: "Privacy Gate",
        label: "Living Filter",
        sub: "Password gated",
        detail: "Privacy checks redact living family members and log every cell edit before building stories.",
        isGate: true,
      },
      {
        id: "site",
        tag: "Output",
        label: "Family Website",
        sub: "215+ profiles",
        detail: "Generates readable family line stories and evidence dossiers published behind private access.",
      },
    ],
  },
];

// Coordinates for the 5-node curved constellation on a 1040×310 architectural canvas
const NODE_COORDS = [
  { x: 100, y: 155 },
  { x: 310, y: 88 },
  { x: 520, y: 205 },
  { x: 730, y: 88 },
  { x: 940, y: 155 },
] as const;

function buildEdgePath(i: number): string {
  const a = NODE_COORDS[i];
  const b = NODE_COORDS[i + 1];
  const mx = (a.x + b.x) / 2;
  return `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
}

const EDGE_PATHS = [0, 1, 2, 3].map(buildEdgePath);

// Master All-Workflows orbital coordinates (8 pipelines converging into the central Studio Core)
const MASTER_SPOKES = [
  { id: "lyra", label: "01 · Lyra Voice & SMS", sub: "Twilio · ElevenLabs · KV", x: 145, y: 56 },
  { id: "duet", label: "02 · Claude Duet Ops", sub: "17+ cloud jobs & Realm-X", x: 145, y: 148 },
  { id: "hermes", label: "03 · Hermes + Standby", sub: "14 active + 33 failover", x: 145, y: 240 },
  { id: "leasing", label: "04 · Leasing & Referrals", sub: "rentpalmer.com + 4 Sheets", x: 145, y: 332 },
  { id: "volley", label: "05 · Volley Reply Desk", sub: "macOS 30-day iMessage", x: 895, y: 56 },
  { id: "websites", label: "06 · Websites & SEO", sub: "5 Duda sites + video kits", x: 895, y: 148 },
  { id: "cad3d", label: "07 · 3D CAD & palmercc", sub: "Private /3d · 5 WebGL", x: 895, y: 240 },
  { id: "family", label: "08 · Family Archive", sub: "Private /family · Two-key", x: 895, y: 332 },
] as const;

const HUB = { x: 520, y: 194 };

function spokePath(x: number, y: number): string {
  const isLeft = x < HUB.x;
  const cx1 = isLeft ? x + 150 : x - 150;
  const cx2 = isLeft ? HUB.x - 135 : HUB.x + 135;
  return `M ${x} ${y} C ${cx1} ${y}, ${cx2} ${HUB.y}, ${HUB.x} ${HUB.y}`;
}

export default function WorkflowConstellation({
  sectionId = "workflow",
}: {
  sectionId?: string;
}) {
  const [mode, setMode] = useState<"master" | string>("master");
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  const selectedWorkflow =
    mode === "master"
      ? WORKFLOWS[activeStep % WORKFLOWS.length]
      : (WORKFLOWS.find((w) => w.id === mode) ?? WORKFLOWS[0]);

  useEffect(() => {
    if (!playing) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const interval = window.setInterval(() => {
      setActiveStep((prev) =>
        mode === "master"
          ? (prev + 1) % WORKFLOWS.length
          : (prev + 1) % selectedWorkflow.nodes.length,
      );
    }, 2600);

    return () => window.clearInterval(interval);
  }, [playing, mode, selectedWorkflow.nodes.length]);

  const selectMode = (nextMode: "master" | string) => {
    setMode(nextMode);
    setActiveStep(0);
  };

  const activeNode =
    selectedWorkflow.nodes[activeStep % selectedWorkflow.nodes.length];

  return (
    <section
      id={sectionId}
      className={styles.showcase}
      aria-labelledby={`${sectionId}-title`}
    >
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>
            <span className={styles.liveDot} aria-hidden="true" />
            Connected workflow architecture · 8 live pipelines
          </p>
          <h2 id={`${sectionId}-title`}>
            Every workflow, <em>connected.</em>
          </h2>
        </div>
        <p className={styles.headerCopy}>
          Watch how Lyra calls &amp; SMS, 17+ cloud Claude Duet jobs, Hermes standby ops, rentpalmer.com leasing &amp; referrals, Volley macOS reply triage, 5 SEO property sites, private 3D CAD, and family research all route through one shared memory layer and human approval gate.
        </p>
      </div>

      <div className={styles.controls}>
        <div className={styles.tabs} role="group" aria-label="Choose a workflow to inspect">
          <button
            type="button"
            className={styles.tab}
            aria-pressed={mode === "master"}
            onClick={() => selectMode("master")}
          >
            <span>ALL</span> Master Map
          </button>
          {WORKFLOWS.map((wf) => (
            <button
              key={wf.id}
              type="button"
              className={styles.tab}
              aria-pressed={mode === wf.id}
              onClick={() => selectMode(wf.id)}
            >
              <span>{wf.number}</span> {wf.shortName}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={styles.playToggle}
          onClick={() => setPlaying((p) => !p)}
          aria-pressed={playing}
        >
          {playing ? <PauseIcon aria-hidden="true" /> : <PlayIcon aria-hidden="true" />}
          {playing ? "Auto-pulse on" : "Paused"}
        </button>
      </div>

      <div className={styles.board}>
        <div className={styles.boardTop}>
          <div className={styles.boardTitle}>
            <small>
              {mode === "master"
                ? `Master Constellation · Highlighting ${selectedWorkflow.number}`
                : `Pipeline ${selectedWorkflow.number} · ${selectedWorkflow.cadence}`}
            </small>
            <strong>
              {mode === "master"
                ? "All 8 ACP Studio Pipelines"
                : selectedWorkflow.title}
            </strong>
          </div>
          <span className={styles.boardMeta}>
            {mode === "master"
              ? "Click any node to drill into its 5-stage loop"
              : "Click any dot to inspect that stage"}
          </span>
        </div>

        <p className={styles.mobileHint}>Swipe horizontally to explore the full node map →</p>

        <div className={styles.svgWrap}>
          {mode === "master" ? (
            <svg
              className={styles.svg}
              viewBox="0 0 1040 390"
              role="img"
              aria-label="Animated constellation connecting all 8 ACP Designs Studio workflows into the shared Cortex memory and Human Approval Gate core"
            >
              <defs>
                <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#c9a25e" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#c9a25e" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Ambient core glow */}
              <circle cx={HUB.x} cy={HUB.y} r="108" fill="url(#hubGlow)" />

              {/* Spoke paths + animated light packets */}
              {MASTER_SPOKES.map((spoke, idx) => {
                const pathD = spokePath(spoke.x, spoke.y);
                const pathId = `${sectionId}-spoke-${spoke.id}`;
                const isActive = idx === activeStep % WORKFLOWS.length;
                return (
                  <g key={spoke.id}>
                    <path id={pathId} d={pathD} className={styles.baseEdge} />
                    <path
                      d={pathD}
                      className={isActive ? styles.flowEdgeActive : styles.flowEdge}
                      opacity={isActive ? 1 : 0.42}
                    />
                    <circle r={isActive ? 4.5 : 3} fill={isActive ? "#f5f1e8" : "#c9a25e"}>
                      <animateMotion
                        dur={`${2.6 + (idx % 3) * 0.55}s`}
                        repeatCount="indefinite"
                        begin={`${idx * 0.35}s`}
                      >
                        <mpath href={`#${pathId}`} />
                      </animateMotion>
                    </circle>
                  </g>
                );
              })}

              {/* Central Studio Core Hub */}
              <g>
                <circle
                  cx={HUB.x}
                  cy={HUB.y}
                  r="64"
                  fill="#141c19"
                  stroke="#c9a25e"
                  strokeWidth="2"
                />
                <circle
                  cx={HUB.x}
                  cy={HUB.y}
                  r="74"
                  fill="none"
                  stroke="rgba(201, 162, 94, 0.3)"
                  strokeDasharray="4 5"
                />
                <text x={HUB.x} y={HUB.y - 12} textAnchor="middle" className={styles.hubSub}>
                  Shared Core
                </text>
                <text x={HUB.x} y={HUB.y + 10} textAnchor="middle" className={styles.hubLabel}>
                  Cortex &amp; Gate
                </text>
                <text x={HUB.x} y={HUB.y + 28} textAnchor="middle" className={styles.nodeSub}>
                  Human approval
                </text>
              </g>

              {/* Outer 6 workflow stations */}
              {MASTER_SPOKES.map((spoke, idx) => {
                const isActive = idx === activeStep % WORKFLOWS.length;
                const isLeft = spoke.x < HUB.x;
                const boxX = isLeft ? 16 : 784;
                return (
                  <g
                    key={spoke.id}
                    className={`${styles.nodeGroup} ${isActive ? styles.nodeActive : ""}`}
                    onClick={() => selectMode(spoke.id)}
                    tabIndex={0}
                    role="button"
                    aria-label={`Inspect ${spoke.label}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        selectMode(spoke.id);
                      }
                    }}
                  >
                    <rect
                      x={boxX}
                      y={spoke.y - 28}
                      width="240"
                      height="56"
                      rx="3"
                      fill={isActive ? "#1f3b30" : "#141c19"}
                      stroke={isActive ? "#c9a25e" : "rgba(245, 241, 232, 0.24)"}
                      strokeWidth={isActive ? "2" : "1.25"}
                    />
                    {isActive && (
                      <circle cx={spoke.x} cy={spoke.y} r="10" className={styles.nodePulse} />
                    )}
                    <circle
                      cx={isLeft ? boxX + 240 : boxX}
                      cy={spoke.y}
                      r="5.5"
                      fill={isActive ? "#c9a25e" : "#f5f1e8"}
                      stroke="#141c19"
                      strokeWidth="2"
                    />
                    <text x={boxX + 14} y={spoke.y - 5} className={styles.nodeLabel}>
                      {spoke.label}
                    </text>
                    <text x={boxX + 14} y={spoke.y + 14} className={styles.nodeSub}>
                      {spoke.sub}
                    </text>
                  </g>
                );
              })}
            </svg>
          ) : (
            <svg
              className={styles.svg}
              viewBox="0 0 1040 310"
              role="img"
              aria-label={`Animated 5-node workflow graph for ${selectedWorkflow.title}`}
            >
              {/* Subtle horizontal backbone line */}
              <line
                x1="100"
                y1="272"
                x2="940"
                y2="272"
                className={styles.backboneEdge}
              />
              <text x="520" y="294" textAnchor="middle" className={styles.nodeTag}>
                Cortex Memory &amp; Source Audit Log · Every Step Recorded
              </text>

              {/* Vertical drop lines from nodes to audit backbone */}
              {NODE_COORDS.map((pt, idx) => (
                <line
                  key={`drop-${idx}`}
                  x1={pt.x}
                  y1={pt.y + 22}
                  x2={pt.x}
                  y2="272"
                  className={styles.backboneEdge}
                  opacity={idx === activeStep ? 0.85 : 0.35}
                />
              ))}

              {/* Curved edges connecting the 5 dots + traveling light packets */}
              {EDGE_PATHS.map((d, idx) => {
                const edgeId = `${sectionId}-edge-${selectedWorkflow.id}-${idx}`;
                const isLit = idx === activeStep || idx === activeStep - 1;
                return (
                  <g key={edgeId}>
                    <path id={edgeId} d={d} className={styles.baseEdge} />
                    <path
                      d={d}
                      className={isLit ? styles.flowEdgeActive : styles.flowEdge}
                      opacity={isLit ? 1 : 0.45}
                    />
                    <circle r={isLit ? 4.75 : 3.25} fill={isLit ? "#f5f1e8" : "#c9a25e"}>
                      <animateMotion
                        dur={`${1.6 + idx * 0.2}s`}
                        repeatCount="indefinite"
                        begin={`${idx * 0.35}s`}
                      >
                        <mpath href={`#${edgeId}`} />
                      </animateMotion>
                    </circle>
                  </g>
                );
              })}

              {/* The 5 interactive station dots */}
              {selectedWorkflow.nodes.map((node, idx) => {
                const pt = NODE_COORDS[idx];
                const isActive = idx === activeStep;
                const labelAbove = pt.y > 160;
                return (
                  <g
                    key={node.id}
                    className={`${styles.nodeGroup} ${isActive ? styles.nodeActive : ""} ${
                      node.isGate ? styles.nodeGate : ""
                    }`}
                    onClick={() => {
                      setPlaying(false);
                      setActiveStep(idx);
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Stage ${idx + 1}: ${node.label} — ${node.sub}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setPlaying(false);
                        setActiveStep(idx);
                      }
                    }}
                  >
                    {isActive && (
                      <circle cx={pt.x} cy={pt.y} r="22" className={styles.nodePulse} />
                    )}
                    <circle cx={pt.x} cy={pt.y} r="21" className={styles.nodeOuter} />
                    <circle cx={pt.x} cy={pt.y} r="6.5" className={styles.nodeCore} />

                    <text
                      x={pt.x}
                      y={labelAbove ? pt.y - 54 : pt.y + 42}
                      textAnchor="middle"
                      className={styles.nodeTag}
                    >
                      {String(idx + 1).padStart(2, "0")} · {node.tag}
                    </text>
                    <text
                      x={pt.x}
                      y={labelAbove ? pt.y - 38 : pt.y + 58}
                      textAnchor="middle"
                      className={styles.nodeLabel}
                    >
                      {node.label}
                    </text>
                    <text
                      x={pt.x}
                      y={labelAbove ? pt.y - 24 : pt.y + 73}
                      textAnchor="middle"
                      className={styles.nodeSub}
                    >
                      {node.sub}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>

        {/* Live Inspector Strip */}
        <div className={styles.inspector} aria-live="polite">
          <div className={styles.inspectorCell}>
            <small>
              {mode === "master"
                ? `Active pipeline · ${selectedWorkflow.number}`
                : `Stage ${String(activeStep + 1).padStart(2, "0")} of 05 · ${activeNode.tag}`}
            </small>
            <strong>
              {mode === "master" ? selectedWorkflow.title : activeNode.label}
            </strong>
            <p>
              {mode === "master" ? selectedWorkflow.summary : activeNode.detail}
            </p>
          </div>

          <div className={styles.inspectorCell}>
            <small>Human approval boundary</small>
            <strong>Where Carson stays in the loop</strong>
            <p>{selectedWorkflow.humanRule}</p>
          </div>

          <div className={styles.inspectorCell}>
            <small>{mode === "master" ? "Jump into a pipeline" : "Jump to stage"}</small>
            <strong>{selectedWorkflow.cadence}</strong>
            <div className={styles.stepNav}>
              {mode === "master"
                ? WORKFLOWS.map((wf, idx) => (
                    <button
                      key={wf.id}
                      type="button"
                      className={styles.stepPill}
                      aria-current={idx === activeStep % WORKFLOWS.length ? "step" : undefined}
                      onClick={() => selectMode(wf.id)}
                    >
                      {wf.number}
                    </button>
                  ))
                : selectedWorkflow.nodes.map((node, idx) => (
                    <button
                      key={node.id}
                      type="button"
                      className={styles.stepPill}
                      aria-current={idx === activeStep ? "step" : undefined}
                      onClick={() => {
                        setPlaying(false);
                        setActiveStep(idx);
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </button>
                  ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
