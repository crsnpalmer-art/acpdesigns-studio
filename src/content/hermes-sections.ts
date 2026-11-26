// Public copy for the Systems page of the ACP Designs Studio site.
// First-person studio voice ("I"/"me"), written for a property owner, not an engineer:
// say what each automation does and where a person steps in. Tool and model names
// stay in the short "Under the hood" section. No private identifiers or contact details.

export const workflows = [
  {
    id: "lyra-call",
    label: "24/7 Voice & SMS Intake",
    summary:
      "Lyra answers calls and two-way texts over Twilio with ElevenLabs voice synthesis, checks live availability, and captures structured maintenance or leasing requests.",
    steps: [
      "Identify caller and verify resident context",
      "Answer routine questions from approved property rules",
      "Log structured intake notes and escalate emergencies",
    ],
    human: "I confirm tours, approve lease commitments, and decide how to handle escalations.",
  },
  {
    id: "appfolio-sync",
    label: "Daily Work-Order & Vendor Sync",
    summary:
      "Pulls open work orders from AppFolio every morning, groups them by trade and property, and formats clean action sheets for each vendor.",
    steps: [
      "Export open AppFolio work orders at 6:05 AM",
      "Group by vendor, urgency, and missing resident info",
      "Surface bottlenecks and unit-turn blockers in the morning digest",
    ],
    human: "I review scope, approve vendor dispatch, and resolve edge cases before anything goes out.",
  },
  {
    id: "rent-renewals",
    label: "Renewals, Balances & Inbox Triage",
    summary:
      "Claude Duet and Hermes review upcoming lease expirations, delinquency balances, and property inboxes against live records to prepare checklists and reply drafts.",
    steps: [
      "Audit live occupancy, renewal dates, and ledger balances",
      "Flag exceptions, unsigned renewals, and past-due accounts",
      "Draft resident notices and next-step checklists tied to source records",
    ],
    human: "I verify dollar amounts and approve every financial notice, payment plan, or lease change.",
  },
  {
    id: "cad-design-pipeline",
    label: "3D CAD, Figma & App Delivery",
    summary:
      "Turns architectural dimensions and Figma component specs into Blender Cycles renders, interactive Three.js walkthroughs, DXF/PDF permit sets, and production Next.js or SwiftUI code.",
    steps: [
      "Define one structured JSON spec for dimensions, layers, and materials",
      "Generate 3D models, 2D DXF trade sheets, and interactive browser viewers",
      "Build and verify web & iOS interfaces with Claude, Gemini, and Codex",
    ],
    human: "I verify field measurements, sign off on design craft, and approve every production deploy.",
  },
];

export const requestPath = [
  {
    id: "trigger",
    label: "Starts",
    headline: "A request comes in.",
    body: "A call or text to Lyra, an email, a scheduled review, or a request from me.",
  },
  {
    id: "gateway",
    label: "Routed",
    headline: "It goes to whoever handles it.",
    body: "The workflow picks the tools and rules for that job. Some run locally through Hermes, while selected scheduled reviews use Claude Duet.",
  },
  {
    id: "agent",
    label: "Handled",
    headline: "A specialist picks it up.",
    body: "Leasing, the phone line, maintenance, collections, record-keeping, or system upkeep. Each one knows its own part of the business.",
  },
  {
    id: "tools",
    label: "Checked",
    headline: "It works from the real records.",
    body: "Work orders and occupancy come from AppFolio. Email comes from the property inboxes. Availability comes from the designated property source. When a fact is missing, the workflow flags it for review.",
  },
  {
    id: "approval",
    label: "Approved",
    headline: "Risky moves stop and ask me.",
    body: "Simple, factual replies can go out on their own. Sensitive decisions about accounts, money, leases, or dispatch come to me for review.",
  },
  {
    id: "logged",
    label: "Recorded",
    headline: "Every run leaves a record.",
    body: "A message in chat, a log entry, an updated sheet. Those records let me see what ran, what failed, and what still needs attention.",
  },
];

export const lyra = {
  intro:
    "Lyra is the voice and text entry point for leasing and maintenance questions. She uses approved property information, records the request, and hands off cases that need a person.",
  tools: [
    { name: "Recognize the caller", detail: "Match a call to a resident by phone number or name." },
    { name: "Confirm who they are", detail: "Verify identity before sharing anything about an account." },
    { name: "Check availability", detail: "Look up real vacancies for the dates someone asks about." },
    { name: "Take a tour request", detail: "Capture the property and time, and send it to me." },
    { name: "Remember earlier calls", detail: "Pull up prior conversations so nobody has to start over." },
    { name: "Raise an emergency", detail: "Flag urgent issues for human follow-up." },
    { name: "Hand off to a person", detail: "Prepare a short briefing so the next person has the context." },
  ],
  boundaries: [
    "She never places outbound calls. Texts go out only as replies, one text back after a missed call, or a safe follow-up.",
    "Intake notes give the team the context it needs to follow up.",
    "Tours and leasing requests are captured and queued. Nothing is promised without me.",
    "Maintenance issues are written up. Who gets sent out is my decision.",
    "Rent, payments, legal questions, and evictions are flagged and passed to me.",
  ],
  phases: [
    { label: "April 2026", detail: "Live on the phone: caller verification, real availability, the emergency alert, and call history." },
    { label: "Then", detail: "Handing a call to a person, plus a review of recent calls twice a day." },
    { label: "September 2026", detail: "Two-way texting on the same number. A missed call gets one text back." },
  ],
};

export const knowledge = {
  plainEnglish:
    "The studio keeps project context, decisions, and operating guides in a shared plain-text notebook I can check and update directly.",
  parts: [
    {
      title: "The team notebook",
      label: "How the work gets done",
      body:
        "A page for each part of the system, a running list of decisions, step-by-step guides for recurring fixes, and a short summary for getting oriented.",
      bullets: ["Project pages", "Decisions", "How-to guides", "Weekly summary"],
    },
    {
      title: "What Lyra knows",
      label: "Approved property information",
      body:
        "Property rules, vacancies, lease policies, and common resident questions. Changes go through review so the information matches the approved property sources.",
      bullets: ["Property rules", "Vacancies", "Lease policies", "Resident questions"],
    },
  ],
  why: [
    { title: "Everyone works from the same facts", body: "A shared reference gives different tools the same starting point." },
    { title: "Changes can be checked", body: "Verify policies and status against the source records before relying on a note." },
    { title: "I can read all of it", body: "Nothing is hidden inside a tool. Every page opens like a normal note." },
  ],
};

export const guardrails: string[] = [
  "Simple, factual replies (property facts, how-tos) can go out automatically after passing a safety check. Sensitive account, payment, lease, and maintenance decisions go through human review.",
  "Scheduled jobs can collect evidence and prepare drafts within their approved scope.",
  "Maintenance intake captures the issue for review. A person decides what to assign or dispatch.",
  "Public pages show summaries only: no resident names, units, balances, or messages.",
  "When the notebook and the live system disagree, the live system wins.",
];

export const underTheHood = {
  models: [
    { id: "claude", name: "Anthropic · Claude", role: "Build & cloud ops", blurb: "Claude Code builds across studio repositories; Claude Duet runs scheduled property workflows, reviews, and daily digests." },
    { id: "gemini", name: "Google · Gemini", role: "Multimodal & workspace", blurb: "Powers multimodal design/code workflows, Workspace analysis, and cross-system review where files already live." },
    { id: "codex", name: "OpenAI · Codex & ChatGPT", role: "Build & verify", blurb: "Builds and tests studio apps, property sites, and 3D CAD pipelines, plus second-pass verification." },
    { id: "elevenlabs", name: "ElevenLabs", role: "Voice synthesis", blurb: "Provides Lyra’s natural voice for 24/7 leasing and maintenance phone intake." },
    { id: "cortex", name: "Cortex", role: "Memory & context", blurb: "Structured AI memory and cross-project recall that keeps agents, decisions, and operating playbooks aligned." },
  ],
  tools: [
    { category: "Local orchestration", name: "Hermes", blurb: "Coordinates local agents, tools, chat handoffs, memory curation, and background system health jobs." },
    { category: "Phone & texting", name: "Twilio", blurb: "Carries Lyra’s 24/7 phone calls, call routing, and two-way resident texting." },
    { category: "Interface & specs", name: "Figma", blurb: "UI design, component libraries, interactive prototypes, and design-to-code specs across studio apps and sites." },
    { category: "Property records", name: "AppFolio", blurb: "Source of truth for occupancy, work orders, vendors, lease renewals, and accounting." },
    { category: "3D & CAD", name: "Blender & Three.js", blurb: "Architectural 3D modeling, Cycles rendering, MEP/CAD coordination, and interactive browser walkthroughs." },
    { category: "Email & sheets", name: "Google Workspace", blurb: "Property inboxes, shared worksheets, and working documents." },
    { category: "Approvals", name: "Telegram", blurb: "Private operational channel for alerts, drafts, and human-in-the-loop approvals." },
  ],
};

export const offPage: { title: string; detail: string }[] = [
  { title: "Resident and owner information", detail: "Names, balances, lease terms, payment plans, and anything tied to a real person." },
  { title: "Addresses and unit details", detail: "Specific units, floor plans, and building-level private details." },
  { title: "Phone numbers and inboxes", detail: "The property email addresses, chat groups, and the numbers that receive alerts." },
  { title: "Passwords and keys", detail: "Credentials and access keys stay in the tools authorized to use them." },
];

export type FleetLayer = {
  id: string;
  name: string;
  status: "Active · Cloud" | "Active · Local Mac" | "Retired · Nov 2026";
  role: string;
  summary: string;
  owns: string[];
  lesson: string;
};

export const fleetEvolution: FleetLayer[] = [
  {
    id: "claude-duet",
    name: "Claude Duet",
    status: "Active · Cloud",
    role: "Cloud property operations & inbox workflows",
    summary:
      "Handles recurring property operations in the cloud so daily digests, email triage, and portfolio checks run reliably even when the studio Mac is asleep.",
    owns: [
      "Leasing, renewals, and Unit Turn Board tracking",
      "Collections, delinquency checks, and Lyra tenant balance reviews",
      "Maintenance, preventive maintenance, compliance, and marketing reviews",
      "Property email triage across all portfolio inboxes (replacing the old local email watcher)",
    ],
    lesson:
      "Moving scheduled property ops to Claude Duet (with Claude Desktop handling local signing watches and urgent text scans) cut local machine fragility without giving up human approval gates.",
  },
  {
    id: "hermes",
    name: "Hermes",
    status: "Active · Local Mac",
    role: "Local control plane, ops health & memory curation",
    summary:
      "Our local multi-agent switchboard and Telegram lane hub on the studio Mac—coordinating specialist lanes, Kanban handoffs, system health, and durable plain-text memory.",
    owns: [
      "Local Ops & System Health monitors, backups, and delivery retry",
      "Cortex memory curation and nightly/weekly planning-wiki synthesis",
      "Cross-agent Kanban handoffs across specialist lanes (main, work, lyra, maintenance, collections, marketing, ops, memory)",
      "Local AppFolio syncs and studio scripts tied to files on the Mac",
    ],
    lesson:
      "Keep Hermes focused on what actually belongs on the Mac—ops health, local tools, and durable memory—instead of duplicating cloud jobs.",
  },
  {
    id: "grok-bot",
    name: "Grok Bot",
    status: "Retired · Nov 2026",
    role: "Former research, fallback & experimental trading lane",
    summary:
      "An earlier xAI Grok-powered bot built for fast web research, fallback checks, and an experimental trading lane alongside the main property stack.",
    owns: [
      "On-demand web research and second-opinion market reads",
      "Experimental trading alerts and fallback monitoring jobs",
      "Stress-testing multi-provider agent routing before we standardized",
    ],
    lesson:
      "Retired and archived in November 2026: extra fallback bots added maintenance overhead and alert noise without beating Claude Duet + Hermes. Reliability comes from deleting complexity.",
  },
];

export type LabItem = {
  name: string;
  category: string;
  status: string;
  summary: string;
  stack: string[];
  href?: string;
  linkLabel?: string;
};

export const labBuilds: LabItem[] = [
  {
    name: "Human Atlas",
    category: "Interactive 3D · Web",
    status: "Live demo",
    summary:
      "Interactive 3D anatomy explorer built on BodyParts3D: 2,234 individually selectable meshes across 15 anatomical systems and 3,432 searchable concepts.",
    stack: ["React", "Three.js", "2,234 meshes"],
    href: "https://human-atlas-seven.vercel.app",
    linkLabel: "Open live demo",
  },
  {
    name: "KnowYourHome",
    category: "iOS App · Property",
    status: "In progress",
    summary:
      "Resident move-in companion iOS app for Palmer Construction communities—pairing unit setup checklists with a Cloudflare Worker access-code backend.",
    stack: ["SwiftUI", "Cloudflare Workers", "iOS"],
  },
  {
    name: "Third Eye",
    category: "Desktop Utility",
    status: "Built · Mac & Win",
    summary:
      "Menu-bar and system-tray utility that shifts the entire display to pure red-only night mode using hardware gamma tables and color matrices.",
    stack: ["macOS", "Windows", "Display Gamma"],
  },
  {
    name: "Jarvis",
    category: "Personal Ops · iOS",
    status: "Prototype",
    summary:
      "Personal daily briefing and local status companion pulling automated refresh summaries into a clean mobile interface.",
    stack: ["SwiftUI", "Local scripts", "Daily brief"],
  },
  {
    name: "TodoToNotes",
    category: "iOS Utility",
    status: "Prototype",
    summary:
      "Turns quick handwritten task lists into clean, structured Apple Notes without adding another heavy task manager.",
    stack: ["SwiftUI", "Vision", "Apple Notes"],
  },
  {
    name: "Find Your Fit",
    category: "Leasing Matcher",
    status: "In review",
    summary:
      "Interactive guided flow that matches prospective Tuscaloosa and Northport residents to the right property, unit size, and move-in window.",
    stack: ["Next.js", "Leasing", "Portfolio UX"],
  },
  {
    name: "Tablemate",
    category: "Chrome Extension",
    status: "Local build",
    summary:
      "Draggable Manifest V3 blackjack basic-strategy overlay with customizable table rules and zero external servers or tracking.",
    stack: ["Chrome MV3", "JavaScript", "Offline"],
  },
  {
    name: "PS Remote Bridge",
    category: "macOS Swift CLI",
    status: "Local build",
    summary:
      "Bridges named PlayStation controller actions directly into Chiaki-ng Remote Play keyboard events without needing a virtual gamepad driver.",
    stack: ["Swift", "macOS", "Chiaki-ng"],
  },
];
