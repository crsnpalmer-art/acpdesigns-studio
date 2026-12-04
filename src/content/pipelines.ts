// The eight connected pipelines shown on /systems. Written in first person on
// purpose ("My review", "wait for me"). A stage is the human gate when its tag
// is "Human Gate".

export type PipelineStage = {
  tag: string;
  label: string;
  sub: string;
  detail: string;
};

export type Pipeline = {
  /** Short name on the picker button. */
  name: string;
  /** Mono sub-label on the picker button. */
  subLabel: string;
  title: string;
  cadence: string;
  summary: string;
  rule: string;
  stages: PipelineStage[];
};

export const HUMAN_GATE_TAG = "Human Gate";

export const pipelines: Pipeline[] = [
  {
    name: "Lyra Voice & SMS",
    subLabel: "Twilio · ElevenLabs · KV",
    title: "24/7 Voice & SMS Intake",
    cadence: "Always on · Twilio + ElevenLabs + KV",
    summary:
      "Prospects and residents call or text one number day or night. Lyra answers from Sheet-synced KV/RAG rules, checks live availability and tenant balances, books tours, and escalates sensitive decisions.",
    rule: "Tours, rent/payment plans, legal questions, and vendor dispatch wait for me.",
    stages: [
      { tag: "Input", label: "Call or SMS", sub: "Twilio + missed-call", detail: "A prospect asks about availability or a resident reports maintenance by phone or text; missed calls trigger one follow-up text." },
      { tag: "Voice AI", label: "Lyra + ElevenLabs", sub: "24/7 voice & SMS", detail: "Lyra greets callers naturally with ElevenLabs voice synthesis and matches known residents via the synced tenant directory." },
      { tag: "Verify", label: "Sheet → KV + RAG", sub: "Facts & live balances", detail: "Reads policies from an editable property answers sheet synced to Cloudflare KV & RAG, plus a daily tenant balance feed." },
      { tag: "Human Gate", label: "My review", sub: "Money · Lease · Law", detail: "Routine factual replies go out cleanly; anything touching money, leases, legal, or dispatch pauses for human approval." },
      { tag: "Result", label: "QA & Health Logs", sub: "Self-improving loop", detail: "Claude Duet runs call QA, drafts knowledge-base improvements, and records every cloud check in a health log." },
    ],
  },
  {
    name: "Claude Duet Ops",
    subLabel: "17+ cloud jobs & Realm-X",
    title: "Cloud Property Operations & Collections",
    cadence: "17+ Cloud Jobs · Duet + Apps Script",
    summary:
      "Claude Duet runs recurring portfolio workflows in the cloud—collections tracking, morning vendor work-order PDFs via Apps Script, unit turns, leasing digests, marketing audits, and inbox triage.",
    rule: "Draft-only Gmail notices and one-click AppFolio Realm-X Plus cards—zero unattended sends.",
    stages: [
      { tag: "Sources", label: "AppFolio + Inboxes", sub: "109 units · 5 sites", detail: "Reads live occupancy, rent roll, open maintenance, balances, and incoming property email across all communities." },
      { tag: "Cloud AI", label: "Claude Duet", sub: "17+ portfolio jobs", detail: "Updates collections trackers, Lyra's balance feed, unit turn checklists, per-trade vendor PDFs, and weekly marketing/GBP audits." },
      { tag: "Bridges", label: "Apps Script + Desktop", sub: "Drive syncs & watches", detail: "Apps Script publishes vendor PDFs to stable Drive links and refreshes leasing sheets; Claude Desktop runs the daily signing watch." },
      { tag: "Human Gate", label: "Gmail + Realm-X", sub: "Draft & approve", detail: "Stages Gmail drafts (with guarantor CCs & ledger PDFs) plus native AppFolio Realm-X SMS/note approval cards." },
      { tag: "Output", label: "Digests & Scorecards", sub: "Verified records", detail: "Delivers crisp morning status briefs, weekly collections scorecards, and Alabama-compliant notice checklists." },
    ],
  },
  {
    name: "Hermes + Standby",
    subLabel: "Local ops + failover",
    title: "Local Control Plane, Cortex & Failover",
    cadence: "Local Ops + Standby Failover · Studio Mac",
    summary:
      "Hermes runs local ops health and Cortex/planning-wiki curation across dedicated lanes while maintaining paused standby clones of cloud property workflows for failover.",
    rule: "Live tool output outranks memory; service changes, failover resumes, and external sends require my OK.",
    stages: [
      { tag: "Signal", label: "Mac & Chat Events", sub: "Dedicated chat lanes", detail: "Captures local health checks, credential monitors, Kanban handoffs, and new session notes." },
      { tag: "Switchboard", label: "Hermes Gateway", sub: "Local Mac ops", detail: "Runs local system health checks, weekly backups, rules audits, and knowledge-base updates." },
      { tag: "Memory", label: "Cortex + Wiki", sub: "Shared plain text", detail: "Curates project pages, decisions, and closed-attempt tombstones shared across Claude, Gemini, Codex, and Hermes." },
      { tag: "Failover", label: "Standby Clones", sub: "Verified parity", detail: "Cloud property workflows have paused local twins ready to resume if cloud ops ever pause." },
      { tag: "Output", label: "Resilient Stack", sub: "Zero lock-in", detail: "Keeps local tools healthy, backed up, and aligned without unnecessary extra bots." },
    ],
  },
  {
    name: "Leasing & Referrals",
    subLabel: "rentpalmer.com + Sheets",
    title: "Rent Palmer, Referrals & Sheet Suite",
    cadence: "Live · rentpalmer.com + Connected Sheets",
    summary:
      "Connects rentpalmer.com (/apply 6-step student intake + /referral with prefilled friend-apply links & flyers) into structured Google Sheets, Apps Script syncs, automated lease prep, and a daily signing watch.",
    rule: "Automated lease prep checks live balances and waits for explicit APPROVE and SEND commands on every lease.",
    stages: [
      { tag: "Web Hub", label: "rentpalmer.com", sub: "/apply + /referral", detail: "Mobile 6-step student application (~5 min, e-sign) plus Pinnacle Park /apply-now and Fall 2027 referral flyers." },
      { tag: "Linking", label: "Referral Loop", sub: "$100/bed · $250 cap", detail: "Current residents submit referrals before friends apply and get a prefilled rentpalmer.com/apply?property=... link to text." },
      { tag: "Trackers", label: "Connected Sheets", sub: "Apps Script syncs", detail: "Leasing occupancy, renewals, referrals, and student applications stay synchronized automatically." },
      { tag: "Human Gate", label: "Lease-Prep Gate", sub: "APPROVE / SEND", detail: "Cross-checks live tenant balances before preparing AppFolio by-the-bed or renewal e-sign packets." },
      { tag: "Follow-up", label: "Signing Watch", sub: "Daily unsigned check", detail: "Daily signing watch flags stalled lease signatures so every bed closes cleanly." },
    ],
  },
  {
    name: "Volley Reply Desk",
    subLabel: "macOS 30-day iMessage",
    title: "Volley macOS App & Urgent Text Stack",
    cadence: "On demand · Native macOS SwiftUI",
    summary:
      "Scans the last 30 days of iMessages when opened, separates Work/Personal threads, pins urgent messages, and drafts safe replies via Claude or Codex—paired with Claude Desktop's weekday urgent-text scan.",
    rule: "Nothing runs when closed, [CHECK] notes disable Send until resolved, and a 3-second cancel bar re-checks live threads.",
    stages: [
      { tag: "30-Day Scan", label: "Messages + Contacts", sub: "Read-only local scan", detail: "Finds every thread where the other person spoke last and matches Work, Personal, Urgent, and tenant context." },
      { tag: "Privacy", label: "Code Masking", sub: "Keep on this Mac", detail: "Automatically masks door/access codes before drafting and honors per-contact local-only exclusions." },
      { tag: "Draft AI", label: "Top 6 Work Drafts", sub: "Claude / Codex CLI", detail: "Auto-drafts the top 6 one-to-one work threads using subscriptions (no API keys) plus quick Shorter/Decline/Steer controls." },
      { tag: "Human Gate", label: "[CHECK] Safety Lock", sub: "Prices · Legal · Dates", detail: "Never guesses dates, prices, balances, or fair-housing answers; Send stays locked until every [CHECK] is reviewed." },
      { tag: "Safe Send", label: "3-Sec Re-Check", sub: "Catches phone replies", detail: "Re-checks the thread right before sending so if a new text arrived or I already replied on iPhone, it stops and offers redraft." },
    ],
  },
  {
    name: "Websites & SEO",
    subLabel: "5 Duda sites + video kits",
    title: "5 AppFolio Websites & Marketing Engine",
    cadence: "Live · Duda + Local SEO + Video",
    summary:
      "Five custom-themed property websites built in the AppFolio Websites (Duda) editor plus rentpalmer.com, backed by anti-cannibalization SEO, JSON-LD/FAQ schema, YouTube kits, and review automation.",
    rule: "I approve all brand copy, theme rules, pricing changes, and live Duda republishes.",
    stages: [
      { tag: "5 Duda Sites", label: "Distinct Brands", sub: "Custom Head/Body CSS", detail: "Palmer Hub, Pinnacle Park, First & Main, The Station, and Forest Lake each carry bespoke typography and color polish." },
      { tag: "Local SEO", label: "Zero Overlap Lanes", sub: "JSON-LD + FAQPage", detail: "Each site owns a separate Tuscaloosa/Northport search niche with upgraded LocalBusiness, ApartmentComplex, and FAQ schema." },
      { tag: "Content", label: "Video, Blogs & Flyers", sub: "Review SMS engine", detail: "60-second YouTube walkthrough kits, local SEO blog posts, Fall 2027 referral flyers, and post-tour Google review texts." },
      { tag: "Human Gate", label: "Brand & QA Gate", sub: "Desktop + mobile", detail: "Every site edit, citation merge, and republish is verified live on desktop and mobile before closing." },
      { tag: "Monitor", label: "Weekly Gap Checks", sub: "Vacancy & GBP watch", detail: "Cloud routines flag vacancy-vs-listing gaps, website/KB drift, and new Google Business Profile reviews." },
    ],
  },
  {
    name: "3D CAD & palmercc",
    subLabel: "Private /3d · 5 WebGL",
    title: "Private 3D Renderings, CAD & palmercc.co",
    cadence: "Password gated · /3d + palmercc.co",
    summary:
      "Turns dimension-verified specs into Blender Cycles renders, 8 DXF/12-sheet permit drawings, 6 labeled MEP X-ray boards, and 5 interactive WebGL 3D property models—protected behind /3d and palmercc.co.",
    rule: "I check field measurements, approve visual craft, and control password access to /3d and palmercc.co.",
    stages: [
      { tag: "Source", label: "Sealed Plans + JSON", sub: "Dimension verified", detail: "Field dimensions, sealed A111 plan sets, and MEP constraints live in one shared architectural spec." },
      { tag: "3D Render", label: "Blender Cycles", sub: "24 high-res stills", detail: "Generates exterior, twilight, kitchen, cutaway, and 6 labeled solar/plumbing/HVAC X-ray boards." },
      { tag: "Drawings", label: "8 DXF + Permit PDF", sub: "5 WebGL viewers", detail: "Exports trade DXF sheets, 12-sheet permit PDFs, and interactive Three.js walkthroughs for all communities." },
      { tag: "Access Gate", label: "Private /3d Studio", sub: "Password protected", detail: "Renderings, Barndominium CAD/MEP boards, and tour launchers stay gated on /3d and palmercc.co." },
      { tag: "Archive", label: "palmercc.co Hub", sub: "Lightbox + downloads", detail: "Dedicated Palmer Construction visual studio organizing all 24 renders, MEP boards, and 3D viewers in one spot." },
    ],
  },
  {
    name: "Family Archive",
    subLabel: "Private /family · Two-key",
    title: "Two-Key Genealogy Research",
    cadence: "Password gated · /family",
    summary:
      "Builds the Palmer Family Tree with independent two-key verification—every proposed census or vital record is re-opened before entering the archive.",
    rule: "Living family members are masked automatically and publishing always requires my OK.",
    stages: [
      { tag: "Archive", label: "Primary Records", sub: "739+ passages", detail: "Census schedules, marriage licenses, deeds, and archival photos gathered into structured research rounds." },
      { tag: "Lane 01", label: "Claude + Codex", sub: "Draft proposals", detail: "Research agents extract exact dates, places, and source citations into reviewable proposal sheets." },
      { tag: "Lane 02", label: "Two-Key Verify", sub: "Re-open source", detail: "A second independent pass re-opens every citation and rejects unsupported claims before import." },
      { tag: "Privacy Gate", label: "Living Filter", sub: "Password gated", detail: "Privacy checks redact living family members and log every cell edit before building stories." },
      { tag: "Output", label: "Family Website", sub: "215+ profiles", detail: "Generates readable family line stories and evidence dossiers published behind private access." },
    ],
  },
];
