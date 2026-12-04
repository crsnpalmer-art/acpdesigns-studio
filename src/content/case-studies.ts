// Case studies for /work/[slug]. One entry per project page.
// Shared facts stay aligned with Systems copy and contain public architecture details only.

import type { StackIconId } from "@/components/screening/systems/StackIcons";
import { lyra, workflows } from "./hermes-sections";
import type { SlotId } from "./slots";

export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  kind: string;
  description: string;
  intro: string;
  appIcon?: string;
  stackIcons?: StackIconId[];
  action: { label: string; href: string };
  film: SlotId;
  glance: { label: string; value: string }[];
  outcome?: {
    problem: string;
    built: string;
    result: string;
  };
  loop: {
    eyebrow: string;
    title: string;
    summary: string;
    stages: { tag: string; label: string; sub: string; detail: string; human?: boolean }[];
  };
  tools: { eyebrow: string; heading: string; items: { name: string; detail: string }[]; slot: SlotId };
  myPart: string;
  boundaries: { eyebrow: string; heading: string; items: string[] };
  phases: { eyebrow: string; heading: string; items: { label: string; detail: string }[] };
  communities?: {
    eyebrow: string;
    heading: string;
    note: string;
    items: { name: string; meta: string; image: string; alt: string }[];
  };
  next: { label: string; href: string };
};

const lyraWorkflow = workflows.find((workflow) => workflow.id === "lyra-call");

const portfolioCommunities = {
  eyebrow: "Where it runs · Real photography",
  heading: "109 units, five communities.",
  note: "50 + 30 + 16 + 13 Palmer-managed rentals across five communities in Tuscaloosa and Northport.",
  items: [
    {
      name: "Pinnacle Park at Northriver",
      meta: "Tuscaloosa, AL · 50 Palmer-managed luxury townhomes",
      image: "/property-videos/pinnacle-park.jpg",
      alt: "Entrance to Pinnacle Park at Northriver",
    },
    {
      name: "First and Main Condominiums",
      meta: "Northport, AL · 30 riverfront condos · Student living",
      image: "/property-videos/first-and-main.jpg",
      alt: "First and Main Condominiums",
    },
    {
      name: "The Station Townhomes",
      meta: "Northport, AL · 16 brick townhomes · Student living",
      image: "/property-videos/the-station.jpg",
      alt: "The Station Townhomes",
    },
    {
      name: "Forest Lake + Rosemary Circle",
      meta: "Tuscaloosa, AL · 13 standalone homes across two communities",
      image: "/property-videos/forest-lake.jpg",
      alt: "A Forest Lake rental home",
    },
  ],
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "lyra",
    title: "Lyra.",
    category: "Property AI",
    kind: "Voice & text assistant",
    description:
      "Lyra is the always-on voice and SMS assistant for leasing and maintenance across five communities: how a call moves, what she can do, and where a person decides.",
    intro: lyra.intro,
    stackIcons: ["twilio", "elevenlabs", "cloudflare", "sheets", "claude"],
    action: { label: "Follow a request", href: "/#lyra-demo" },
    film: "HF-11",
    glance: [
      { label: "Status", value: "Live · Always on" },
      { label: "On the phone since", value: "April 2026" },
      { label: "Covers", value: "5 communities · 109 units" },
      { label: "Runs on", value: "Twilio + ElevenLabs + KV" },
    ],
    outcome: {
      problem:
        "Every leasing question, maintenance report, and vendor call landed directly on my phone all day—taking ~18 hours a week and breaking focus on real operations.",
      built:
        "An always-on voice and two-way SMS assistant backed by an editable property answers sheet, live availability, a daily balance feed, and strict human approval boundaries.",
      result:
        "Phone intake dropped from ~18 hours/week to ~30 minutes of morning review—capturing tour requests and clean maintenance notes 24/7 while escalating true emergencies immediately.",
    },
    loop: {
      eyebrow: "Pipeline 01 · The 5-stage loop",
      title: "24/7 Voice & SMS Intake",
      summary:
        "Prospects and residents call or text one number day or night. Lyra answers from Sheet-synced KV/RAG rules, checks live availability and tenant balances, books tours, and escalates sensitive decisions.",
      stages: [
        {
          tag: "Input",
          label: "Call or SMS",
          sub: "Twilio + missed-call",
          detail:
            "A prospect asks about availability or a resident reports maintenance by phone or text; missed calls trigger one follow-up text.",
        },
        {
          tag: "Voice AI",
          label: "Lyra + ElevenLabs",
          sub: "24/7 voice & SMS",
          detail:
            "Lyra greets callers naturally with ElevenLabs voice synthesis and matches known residents via the synced tenant directory.",
        },
        {
          tag: "Verify",
          label: "Sheet → KV + RAG",
          sub: "Facts & live balances",
          detail:
            "Reads policies from an editable property answers sheet synced to Cloudflare KV & RAG, plus a daily tenant balance feed.",
        },
        {
          tag: "Human gate",
          label: "My review",
          sub: "Money · Lease · Law",
          detail:
            "Routine factual replies go out cleanly; anything touching money, leases, legal, or dispatch pauses for human approval.",
          human: true,
        },
        {
          tag: "Result",
          label: "QA & Health Logs",
          sub: "Self-improving loop",
          detail:
            "Claude Duet runs call QA, drafts knowledge-base improvements, and records every cloud check in a health log.",
        },
      ],
    },
    tools: {
      eyebrow: `What she can do · ${lyra.tools.length} tools`,
      heading: "Lyra answers the leasing line.",
      items: lyra.tools,
      slot: "HF-12",
    },
    myPart: lyraWorkflow?.human ?? "",
    boundaries: {
      eyebrow: `Boundaries · ${lyra.boundaries.length} rules`,
      heading: "Where she stops.",
      items: lyra.boundaries,
    },
    phases: {
      eyebrow: "How it got here",
      heading: "Three phases.",
      items: lyra.phases,
    },
    communities: {
      ...portfolioCommunities,
      heading: "109 units, one number.",
    },
    next: { label: "Next: Claude Duet + Hermes", href: "/work/duet-hermes" },
  },
  {
    slug: "duet-hermes",
    title: "Claude Duet + Hermes.",
    category: "Property AI",
    kind: "Cloud ops & failover fleet",
    description:
      "How 17+ cloud property workflows on Claude Duet pair with Hermes on the studio Mac for shared plain-text memory, system health, and instant failover—without unattended sends.",
    intro:
      "Recurring property operations—morning work-order PDFs, collections reviews, leasing digests, and inbox sorting—run in the cloud on Claude Duet so a sleeping laptop never stops the morning. Hermes runs locally on the studio Mac to tend shared memory, watch health, and hold paused failover clones ready.",
    stackIcons: ["claude", "hermes", "telegram", "appfolio", "gmail", "sheets", "drive", "obsidian"],
    action: { label: "Explore the live systems map", href: "/systems#fleet" },
    film: "HF-13",
    glance: [
      { label: "Status", value: "Live · Cloud + Local" },
      { label: "Cloud ops", value: "17+ Claude Duet workflows" },
      { label: "Local resilience", value: "Hermes + standby failover" },
      { label: "Human gate", value: "Draft-only & one-click approve" },
    ],
    outcome: {
      problem:
        "Daily check-ins, six property inboxes, collections prep, vendor sheets, and renewal tracking took 30+ hours a week—and early Mac-only schedules missed runs whenever the laptop slept or traveled.",
      built:
        "Split the stack by what belongs where: cloud-native Claude Duet handles recurring AppFolio/Gmail/Sheets workflows, Apps Script refreshes vendor Drive links, and Hermes guards local health, shared Cortex memory, and paused failover copies.",
      result:
        "Cut local-machine sleep failures to zero, retired redundant fallback bots, and recovered over 30 hours a week of routine operations while keeping every notice, ledger entry, and dispatch behind human approval.",
    },
    loop: {
      eyebrow: "Pipeline 02 · Cloud ops + local failover",
      title: "Cloud Execution, Local Resilience",
      summary:
        "Every recurring portfolio routine reads directly from AppFolio and connected Google Sheets, drafts the exact follow-up or vendor PDF, and logs every run back to shared plain-text memory.",
      stages: [
        {
          tag: "Sources",
          label: "AppFolio + Inboxes",
          sub: "Live truth first",
          detail:
            "Reads live occupancy, rent rolls, open work orders, and incoming property email across all five rental communities.",
        },
        {
          tag: "Cloud AI",
          label: "Claude Duet",
          sub: "17+ cloud workflows",
          detail:
            "Runs collections reviews, morning per-trade vendor PDFs, unit turn tracking, leasing digests, and weekly marketing watches even when the Mac is asleep.",
        },
        {
          tag: "Bridges",
          label: "Apps Script + Desktop",
          sub: "Drive & signing watch",
          detail:
            "Serverless Apps Script refreshes stable vendor Drive links and leasing sheets; desktop watches track unsigned lease packets.",
        },
        {
          tag: "Human gate",
          label: "Draft & Approve",
          sub: "Zero unattended sends",
          detail:
            "Stages Gmail drafts with ledger attachments and native AppFolio Realm-X approval cards—nothing sends and no ledger changes without my yes.",
          human: true,
        },
        {
          tag: "Resilience",
          label: "Hermes + Cortex",
          sub: "Memory & failover",
          detail:
            "Hermes curates the shared plain-text planning wiki on the studio Mac and maintains paused standby copies of every cloud job so there is zero vendor lock-in.",
        },
      ],
    },
    tools: {
      eyebrow: "What it runs · 6 core workflows",
      heading: "Routine work finishes before breakfast.",
      items: [
        {
          name: "Morning vendor work-order PDFs",
          detail:
            "Exports open AppFolio work orders into clean per-trade PDF sheets published to stable Drive links so vendors always open one URL.",
        },
        {
          name: "Hybrid collections & compliance",
          detail:
            "Syncs rent rolls, filters holds and exclusions, and stages Alabama-compliant Gmail notice drafts plus one-click AppFolio Realm-X cards.",
        },
        {
          name: "Leasing, renewals & unit turns",
          detail:
            "Keeps bedroom availability, renewal trackers, student applications, and unit turn checklists aligned across all five communities.",
        },
        {
          name: "Inbox sorting & leasing drafts",
          detail:
            "Triages incoming property mail across six accounts, flags urgent items, and drafts routine leasing answers for review.",
        },
        {
          name: "Shared Cortex & planning wiki",
          detail:
            "Every AI tool—Claude, Gemini, Codex, and Hermes—reads and writes to one plain-text Markdown notebook I own forever.",
        },
        {
          name: "Standby failover parity",
          detail:
            "Paused Hermes twins on the studio Mac mirror the cloud property jobs so operations can fail over cleanly whenever needed.",
        },
      ],
      slot: "HF-14",
    },
    myPart:
      "I verify dollar amounts, approve every notice or lease packet, review vendor scope before dispatch, and decide when any failover or service change runs.",
    boundaries: {
      eyebrow: "Boundaries · 5 rules",
      heading: "How it stays safe.",
      items: [
        "Zero unattended sends on money, leases, legal notices, or vendor dispatches—every external action waits for explicit approval.",
        "Live tool output (AppFolio, Drive, schedulers) always outranks memory whenever a note disagrees with reality.",
        "No duplicate active runs: cloud property jobs stay paused in Hermes unless I deliberately trigger failover.",
        "Every temporary script or retired bot gets deleted instead of left half-running—simplicity beats extra fallback layers.",
        "Plain-text Markdown notes and standard Google Sheets mean zero lock-in to any single AI vendor.",
      ],
    },
    phases: {
      eyebrow: "How it evolved",
      heading: "Three phases.",
      items: [
        {
          label: "Spring 2026",
          detail:
            "Started local-first on the studio Mac with Hermes lanes, scheduled digests, and a shared Markdown planning wiki.",
        },
        {
          label: "Early Fall 2026",
          detail:
            "Tested multi-provider routing and extra fallback bots; learned that extra bots created alert noise and maintenance drag.",
        },
        {
          label: "November 2026",
          detail:
            "Moved recurring property operations to Claude Duet in the cloud, purged retired fallback bots, and kept Hermes focused on Mac health, memory, and standby failover.",
        },
      ],
    },
    communities: portfolioCommunities,
    next: { label: "Next: Volley", href: "/work/volley" },
  },
  {
    slug: "volley",
    title: "Volley.",
    category: "Apps",
    kind: "Native macOS iMessage desk",
    description:
      "Volley is a native SwiftUI macOS iMessage reply desk that scans 30 days of threads on demand, drafts safe work replies with Claude or Codex, masks door codes, and never auto-sends.",
    intro:
      "Property management happens over text. Prospects, residents, and vendors text my iPhone all day—mixed right in with family and friends. Volley is a native macOS SwiftUI reply desk that separates work from personal, drafts safe replies with [CHECK] blockers, and puts a 3-second safety net on every send.",
    appIcon: "Volley",
    stackIcons: ["volley", "swift", "apple", "claude", "openai"],
    action: { label: "See the Volley pipeline", href: "/systems#volley" },
    film: "HF-08",
    glance: [
      { label: "Status", value: "Built · Active daily" },
      { label: "Platform", value: "Native macOS · SwiftUI" },
      { label: "Draft engines", value: "Claude or Codex CLI" },
      { label: "Safety rule", value: "Zero background auto-send" },
    ],
    outcome: {
      problem:
        "Work texts from residents, prospects, and vendors got buried inside personal iMessages—forcing constant phone-checking and making it too easy to miss a follow-up or send a rushed answer.",
      built:
        "A standalone macOS SwiftUI app that reads the local Messages database on open (30-day window), separates Work and Personal tabs, pins urgent threads, auto-drafts the top 6 work replies using read-only property facts, masks door codes automatically, and locks Send behind [CHECK] gates.",
      result:
        "Every waiting work text sits in one calm desk with ready-to-edit drafts—zero missed follow-ups, zero leaked access codes, and zero accidental double-replies when I already answered on my iPhone.",
    },
    loop: {
      eyebrow: "Pipeline 05 · On-demand messaging",
      title: "Scan, Mask, Draft, Confirm",
      summary:
        "Nothing runs when Volley is closed. Opening the app scans the last 30 days of local iMessages, protects private details before any AI sees them, and waits for explicit review before sending.",
      stages: [
        {
          tag: "Scan",
          label: "30-Day Local Read",
          sub: "Messages + Contacts",
          detail:
            "Finds every thread where the other person spoke last and sorts Work, Personal, Urgent, and resident context without polling in the background.",
        },
        {
          tag: "Privacy",
          label: "Code Masking",
          sub: "Local exclusions",
          detail:
            "Automatically scrubs door and gate codes before drafting and honors per-contact 'keep on this Mac' exclusions.",
        },
        {
          tag: "Draft AI",
          label: "Top 6 Work Drafts",
          sub: "Claude / Codex CLI",
          detail:
            "Auto-drafts the top six one-to-one work threads using existing subscriptions (no extra API keys) with one-tap Shorter, Decline, or Steer controls.",
        },
        {
          tag: "Human gate",
          label: "[CHECK] Lock",
          sub: "Prices · Dates · Law",
          detail:
            "Never guesses balances, move-in dates, pricing, or fair-housing answers—unresolved [CHECK] tags physically disable the Send button.",
          human: true,
        },
        {
          tag: "Safe send",
          label: "3-Sec Re-Check",
          sub: "Catches iPhone replies",
          detail:
            "Before firing through Messages, a 3-second cancel bar re-reads the live thread; if a new text arrived or I already replied on iPhone, it cancels and offers a fresh draft.",
        },
      ],
    },
    tools: {
      eyebrow: "Built into the Mac app · 6 safeguards",
      heading: "Fast replies without handing over the wheel.",
      items: [
        {
          name: "Work vs. Personal separation",
          detail:
            "Splits business threads from personal conversations using Contacts and read-only resident context, pinning urgent items to the top.",
        },
        {
          name: "Read-only property context",
          detail:
            "Grounds every draft in approved property rules and resident guides so replies stay accurate across all five communities.",
        },
        {
          name: "Hard [CHECK] send lock",
          detail:
            "Whenever a reply touches a dollar amount, balance, lease date, or legal/fair-housing topic, the draft inserts a [CHECK] note that locks Send until resolved.",
        },
        {
          name: "Automatic door-code masking",
          detail:
            "Detects and masks unit and gate codes before text leaves the Mac for drafting, plus supports per-contact local-only privacy locks.",
        },
        {
          name: "Subscription-powered drafting",
          detail:
            "Uses Claude or Codex CLI subscriptions directly—zero separate per-token API keys to rotate or pay for twice.",
        },
        {
          name: "3-second cancel + live thread re-check",
          detail:
            "Prevents embarrassing double-texts by re-checking Messages right before delivery in case you already answered from your phone.",
        },
      ],
      slot: "HF-03",
    },
    myPart:
      "I open Volley when I'm ready to clear messages, clear every [CHECK] flag myself, tweak tone with Shorter/Steer if needed, and click Send on each reply.",
    boundaries: {
      eyebrow: "Boundaries · 5 rules",
      heading: "Built for trust on a personal Mac.",
      items: [
        "Nothing runs when the app is closed—no hidden background daemon watching personal texts.",
        "Nothing auto-sends. Every single outgoing iMessage requires an intentional click after all [CHECK] items clear.",
        "Group chats are never auto-drafted without asking, avoiding noisy or out-of-context replies.",
        "Door codes, gate PINs, and local-only contacts are masked before any model ever sees the thread.",
        "Reads Messages in read-only mode and sends cleanly through native macOS Messages so iPhone and Mac stay perfectly synced.",
      ],
    },
    phases: {
      eyebrow: "How it got here",
      heading: "Three phases.",
      items: [
        {
          label: "Phase 01",
          detail:
            "Started as a weekday urgent-text scan flagging unanswered work messages that slipped past a busy morning.",
        },
        {
          label: "Phase 02",
          detail:
            "Built the standalone native SwiftUI macOS desk with 30-day scanning, Work/Personal tabs, and top-6 Claude/Codex drafting.",
        },
        {
          label: "Phase 03",
          detail:
            "Hardened daily use with physical [CHECK] Send locks, automatic door-code masking, per-contact local exclusions, and the 3-second live-thread re-check.",
        },
      ],
    },
    next: { label: "Next: Lyra", href: "/work/lyra" },
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
