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
    cadence: "Always on · Twilio + ElevenLabs",
    summary:
      "Prospects and residents call or text one number day or night. Lyra verifies context, answers approved property facts, and escalates sensitive decisions.",
    humanRule: "Tours, rent/payment plans, legal questions, and vendor dispatch wait for Carson.",
    nodes: [
      {
        id: "in",
        tag: "Input",
        label: "Call or SMS",
        sub: "Twilio line",
        detail: "A prospect asks about availability or a resident reports a maintenance issue by phone or text.",
      },
      {
        id: "voice",
        tag: "Voice AI",
        label: "Lyra + ElevenLabs",
        sub: "24/7 intake",
        detail: "Lyra greets the caller naturally with ElevenLabs voice synthesis and identifies prior conversation history.",
      },
      {
        id: "kb",
        tag: "Verify",
        label: "Property KB",
        sub: "Live rules & units",
        detail: "Checks approved property policies, vacancies, and move-in details—never inventing facts or pricing.",
      },
      {
        id: "gate",
        tag: "Human Gate",
        label: "Carson Review",
        sub: "Money · Lease · Law",
        detail: "Routine factual replies go out immediately; anything touching money, leases, or dispatch pauses for human approval.",
        isGate: true,
      },
      {
        id: "out",
        tag: "Result",
        label: "Briefing & Log",
        sub: "Queued next step",
        detail: "Structured intake notes and follow-ups land cleanly in the studio workflow so no call or text falls through.",
      },
    ],
  },
  {
    id: "duet",
    number: "02",
    shortName: "Claude Duet Ops",
    title: "Cloud Property Operations & Inbox",
    cadence: "Scheduled · Cloud + Desktop",
    summary:
      "Claude Duet runs recurring portfolio reviews in the cloud—leasing, collections, maintenance, compliance, Unit Turn Board, and inbox triage.",
    humanRule: "All outbound emails, resident notices, and account adjustments require Carson’s sign-off.",
    nodes: [
      {
        id: "sources",
        tag: "Sources",
        label: "AppFolio + 6 Inboxes",
        sub: "Live records",
        detail: "Reads current occupancy, rent roll, open maintenance, balances, and incoming property email.",
      },
      {
        id: "duet",
        tag: "Cloud AI",
        label: "Claude Duet",
        sub: "Portfolio lanes",
        detail: "Runs leasing, collections, Lyra tenant balances, preventive maintenance, compliance, marketing, and Unit Turn Board.",
      },
      {
        id: "audit",
        tag: "Check",
        label: "Exception Audit",
        sub: "Flags & diffs",
        detail: "Separates routine status from real exceptions: unsigned renewals, past-due balances, and stalled turns.",
      },
      {
        id: "gate",
        tag: "Human Gate",
        label: "Approval Queue",
        sub: "Review drafts",
        detail: "Prepares reply drafts and action checklists tied to exact source rows for Carson to approve or edit.",
        isGate: true,
      },
      {
        id: "digest",
        tag: "Output",
        label: "Morning Digest",
        sub: "Actionable brief",
        detail: "Delivers crisp status updates and ready-to-send drafts across all 109 units in four communities.",
      },
    ],
  },
  {
    id: "hermes",
    number: "03",
    shortName: "Hermes + Cortex",
    title: "Local Control Plane & Memory",
    cadence: "Always on · Studio Mac",
    summary:
      "Hermes coordinates local ops health, Kanban handoffs across specialist lanes, and Cortex/wiki memory so every agent shares the same ground truth.",
    humanRule: "Never changes gateway state, deletes files, or sends external messages without approval.",
    nodes: [
      {
        id: "events",
        tag: "Signal",
        label: "Mac & Chat Events",
        sub: "Telegram + local",
        detail: "Captures messages, local health checks, failed-job alerts, and new notes written during daily work.",
      },
      {
        id: "hermes",
        tag: "Switchboard",
        label: "Hermes Gateway",
        sub: "8 specialist lanes",
        detail: "Routes requests to the owning specialist lane and manages Kanban tasks with retry and delivery respooling.",
      },
      {
        id: "cortex",
        tag: "Memory",
        label: "Cortex + Wiki",
        sub: "Plain-text truth",
        detail: "Curates durable decisions, playbooks, and domain lessons in plain-text Markdown shared across Claude, Gemini, and Codex.",
      },
      {
        id: "gate",
        tag: "Human Gate",
        label: "Ops Guardrails",
        sub: "Verify live state",
        detail: "Live tool output outranks memory; any service change or external action stops for Carson’s confirmation.",
        isGate: true,
      },
      {
        id: "health",
        tag: "Output",
        label: "Health & Backups",
        sub: "Clean state",
        detail: "Keeps local services verified, weekly backups stored, and cross-agent context accurate without retired Grok clutter.",
      },
    ],
  },
  {
    id: "appfolio",
    number: "04",
    shortName: "AppFolio → Vendors",
    title: "Daily Work-Order & Turn Sync",
    cadence: "Daily · 6:05 AM",
    summary:
      "Downloads open work orders from AppFolio every morning, sorts by trade and urgency, and prepares clean per-vendor sheets and unit-turn boards.",
    humanRule: "Carson reviews scope, confirms entry permission, and approves who gets dispatched.",
    nodes: [
      {
        id: "export",
        tag: "6:05 AM",
        label: "AppFolio Sync",
        sub: "Open work orders",
        detail: "Pulls the latest open maintenance tickets, histories, and unit statuses directly from AppFolio.",
      },
      {
        id: "sort",
        tag: "Organize",
        label: "Trade Grouping",
        sub: "Safety first",
        detail: "Prioritizes safety and livability before cosmetics and flags missing resident contact or access notes.",
      },
      {
        id: "turns",
        tag: "Board",
        label: "Unit Turn Board",
        sub: "Move-out → ready",
        detail: "Tracks painting, cleaning, appliance claims, and Kae move-in readiness across every turning unit.",
      },
      {
        id: "gate",
        tag: "Human Gate",
        label: "Dispatch Check",
        sub: "Scope & entry",
        detail: "Carson verifies scope, cost thresholds, and resident entry permissions before sharing vendor assignments.",
        isGate: true,
      },
      {
        id: "sheets",
        tag: "Output",
        label: "Vendor Sheets",
        sub: "1 sheet per trade",
        detail: "Outputs clean per-vendor action sheets so field work starts organized every morning.",
      },
    ],
  },
  {
    id: "cad3d",
    number: "05",
    shortName: "3D CAD → Code",
    title: "Barndominium 3D, Figma & Apps",
    cadence: "Studio build pipeline",
    summary:
      "Turns one dimension-verified spec into Blender Cycles renders, Three.js walkthroughs, 2D DXF/PDF permit drawings, Figma designs, and live apps.",
    humanRule: "Carson checks field measurements, reviews visual craft, and approves every production deploy.",
    nodes: [
      {
        id: "spec",
        tag: "Source",
        label: "JSON Spec + Figma",
        sub: "Single truth",
        detail: "Field dimensions, MEP constraints, and UI specs live in one structured source shared by CAD and code.",
      },
      {
        id: "blender",
        tag: "3D Render",
        label: "Blender Cycles",
        sub: "Stills + GLB",
        detail: "Generates photoreal exterior, kitchen, cutaway, and MEP coordination renders plus optimized GLB models.",
      },
      {
        id: "cad",
        tag: "Drawings",
        label: "8 DXF + Permit PDF",
        sub: "Three.js viewer",
        detail: "Exports architectural, plumbing, HVAC, and electrical DXFs, 12-sheet permit PDFs, and interactive browser tours.",
      },
      {
        id: "build",
        tag: "Build AI",
        label: "Claude · Gemini · Codex",
        sub: "Next.js & SwiftUI",
        detail: "Builds web apps, iOS apps (The Portal, KnowYourHome, HabitForge), and interactive 3D viewers with automated checks.",
      },
      {
        id: "gate",
        tag: "Human Gate",
        label: "Visual QA & Ship",
        sub: "Vercel / App Store",
        detail: "Verified on desktop and mobile before publishing to Vercel or TestFlight/App Store.",
        isGate: true,
      },
    ],
  },
  {
    id: "family",
    number: "06",
    shortName: "Family Archive",
    title: "Two-Key Genealogy Research",
    cadence: "Research rounds · Private",
    summary:
      "Builds the Palmer Family Tree with independent two-key verification—every proposed census or vital record is re-opened before entering the archive.",
    humanRule: "Living family members are masked automatically and publishing always requires Carson’s OK.",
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
        sub: "Manual sign-off",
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

// Master All-Workflows orbital coordinates (6 pipelines converging into the central Studio Core)
const MASTER_SPOKES = [
  { id: "lyra", label: "01 · Lyra Voice & SMS", sub: "Twilio + ElevenLabs", x: 145, y: 66 },
  { id: "duet", label: "02 · Claude Duet Ops", sub: "Cloud portfolio & inbox", x: 145, y: 175 },
  { id: "hermes", label: "03 · Hermes + Cortex", sub: "Local Mac & memory", x: 145, y: 284 },
  { id: "appfolio", label: "04 · AppFolio → Field", sub: "6:05 AM vendor sheets", x: 895, y: 66 },
  { id: "cad3d", label: "05 · 3D CAD → Code", sub: "Blender · Figma · Apps", x: 895, y: 175 },
  { id: "family", label: "06 · Family Archive", sub: "Two-key genealogy", x: 895, y: 284 },
] as const;

const HUB = { x: 520, y: 175 };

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
            Connected workflow architecture · 6 live pipelines
          </p>
          <h2 id={`${sectionId}-title`}>
            Every workflow, <em>connected.</em>
          </h2>
        </div>
        <p className={styles.headerCopy}>
          Watch how voice calls, cloud digests, local Hermes ops, AppFolio work orders, 3D CAD pipelines, and family research all route through one shared memory layer and human approval gate.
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
                ? "All 6 ACP Studio Pipelines"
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
              viewBox="0 0 1040 350"
              role="img"
              aria-label="Animated constellation connecting all 6 ACP Designs Studio workflows into the shared Cortex memory and Human Approval Gate core"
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
