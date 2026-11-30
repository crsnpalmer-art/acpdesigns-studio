// Public copy for the Systems page and Homepage Lab of the ACP Designs Studio site.
// First-person studio voice ("I"/"me"), written for a property owner and portfolio visitor:
// say what each system does and where a person steps in. Public names only: no private IDs,
// door codes, tenant names, or private contact details.

export const workflows = [
  {
    id: "lyra-call",
    label: "24/7 Voice & SMS Intake (Lyra)",
    summary:
      "Lyra answers calls and two-way texts over Twilio with ElevenLabs voice synthesis, synced to an editable Google Sheet -> Cloudflare Worker KV & RAG knowledge base plus a live daily tenant balance feed.",
    steps: [
      "Identify caller via live tenant directory and verify identity before account details",
      "Answer approved property rules, check availability, book tours, or text back missed calls",
      "Run twice-daily QA, draft KB improvements, and log every cloud check to Duet Heartbeat",
    ],
    human: "I confirm tours, approve lease commitments, edit Lyra Answers in Sheets, and handle escalations.",
  },
  {
    id: "leasing-renewals",
    label: "Leasing, Intake, Referrals & Renewals",
    summary:
      "Connects rentpalmer.com (/apply 6-step student intake + /referral with prefilled friend-apply links and print flyers) directly into numbered Google Sheet trackers, Apps Script syncs, and AppFolio lease automation.",
    steps: [
      "Prospects apply on rentpalmer.com/apply; residents submit referrals on /referral ($100/bed, up to $250/unit) and share prefilled links",
      "Google Apps Script syncs 1 · Leasing HQ twice daily alongside Renewals, Referrals, and Applications sheets",
      "Playwright lease-sender prepares by-the-bed/renewal e-signature packets while Claude Desktop tracks unsigned leases",
    ],
    human: "I review every parsed lease draft, check live balances, and issue explicit APPROVE / SEND commands.",
  },
  {
    id: "collections-duet",
    label: "Cloud Collections & Compliance (Claude Duet)",
    summary:
      "Five 100% cloud-native Claude Duet jobs manage daily rent-roll syncs, delinquency scoring, hybrid notice drafting, and Alabama statutory compliance across all 109 units.",
    steps: [
      "7:05 AM daily sync updates Collections HQ and Lyra - Tenant Balances while filtering holds and exclusions",
      "Days 6, 11, and 16 draft Property Gmail notices (with guarantor CCs & ledger PDFs) plus native AppFolio Realm-X SMS/note cards",
      "Weekday reply/promise tracker verifies posted AppFolio cash; Friday scorecard archives week-over-week progress",
    ],
    human: "Zero unattended sends or ledger edits—I verify dollar amounts and approve every notice or payment plan.",
  },
  {
    id: "appfolio-sync",
    label: "Work Orders, Vendor PDFs & Unit Turns",
    summary:
      "Claude Duet pulls open AppFolio work orders at 6:30 AM, stages 6 trade PDFs published to fixed Drive links via Google Apps Script, and keeps the Unit Turn Board and Kae student move-ins aligned.",
    steps: [
      "Export open AppFolio work orders and build 6 clean per-trade PDF sheets every morning",
      "10-minute Apps Script publisher updates fixed Drive file IDs with revision history, MD5 dedup, and retry backoff",
      "Track Unit Turn Board checklists, Kae move-in pages, and monthly preventive maintenance packets",
    ],
    human: "I review scope, confirm resident entry permission, and approve vendor dispatch.",
  },
  {
    id: "volley-messaging",
    label: "Volley macOS App & Urgent Text Stack",
    summary:
      "Pairs a standalone native macOS iMessage reply desk (Volley) with Claude Desktop's weekday urgent-text scan so no prospect, vendor, or resident message slips through.",
    steps: [
      "Volley scans the last 30 days of iMessages on demand, separates Work/Personal tabs, and pins urgent threads",
      "Auto-drafts the top 6 one-to-one work threads via Claude or Codex subscriptions using read-only property & contact context",
      "Enforces [CHECK: ...] blockers on dates, prices, balances, and legal/fair-housing topics while masking door codes",
    ],
    human: "Nothing runs in the background and nothing auto-sends—Send stays locked until checks clear and includes a 3-second cancel bar.",
  },
  {
    id: "websites-seo-3d",
    label: "AppFolio Websites, Local SEO & Private 3D",
    summary:
      "Five individually themed AppFolio Websites (Duda) sites plus rentpalmer.com running an anti-cannibalization local SEO engine, paired with a password-protected 3D/CAD studio (palmercc.co & /3d).",
    steps: [
      "Each site owns a distinct Tuscaloosa/Northport search lane with custom typography, JSON-LD, and FAQPage schema",
      "Combine GBP/citation hygiene, post-tour SMS review flows, 60-second YouTube walkthrough kits, and SEO blog content",
      "Maintain Blender Cycles renders, 8 DXF/12-sheet permit PDFs, labeled MEP boards, and 5 WebGL 3D viewers behind /3d",
    ],
    human: "I approve all brand copy, field measurements, site republishes, and private 3D studio access.",
  },
];

export const leasingPipeline = {
  intro:
    "Our leasing and renewals engine ties together custom web intake, a resident referral loop with prefilled application linking, four numbered Google Sheet trackers, automated e-signature prep, and local marketing.",
  pillars: [
    {
      eyebrow: "01 · Custom Intake & Application Hub",
      title: "rentpalmer.com (/apply & /referral)",
      body: "Cloudflare-hosted leasing hub for First & Main, The Station, and Forest Lake + Rosemary Circle—built for mobile in ~5 minutes with auto-saved progress, electronic signature, and direct sheet submission (plus /apply-now on Pinnacle Park).",
      bullets: [
        "6-step student application (/apply) with no deposit and $500 admin fee at signing",
        "Resident referral portal (/referral): $100 per open bedroom filled, up to $250/unit, no limit on units",
        "Application linking: submitting a referral generates a prefilled rentpalmer.com/apply?property=... link to copy and text straight to friends",
        "Backed by custom print & digital Fall 2027 referral flyers and community brochures",
      ],
    },
    {
      eyebrow: "02 · Numbered Google Sheet Trackers",
      title: "One connected operating suite",
      body: "Instead of burying state inside opaque SaaS tabs, daily property operations run through clean, numbered Google Sheets synced automatically by Google Apps Script and Claude Duet.",
      bullets: [
        "1 · Leasing HQ — daily occupancy, 2027 Bedroom Board, Tenant Picks & Action Queue (Apps Script sync at 6:30 AM & 11:00 AM CT)",
        "2 · Renewal Forms 2027-28 & 3 · Referrals Fall 2027 — timestamped resident intake and payout tracking",
        "4 · Applications 2027-28 — live student form submissions linked to unit matching",
        "Collections HQ, Lyra - Tenant Balances, Unit Turn Board & Lyra Answers — live cloud sources of truth",
      ],
    },
    {
      eyebrow: "03 · Lease Sending & Signing Watch",
      title: "AppFolio automation with human gates",
      body: "Turns verified tracker rows or turnover notes into real AppFolio e-signature packets without manual re-typing, while guarding every send against stale balances or missing terms.",
      bullets: [
        "Playwright lease-sender automates student by-the-bed, renewal, and conventional full-unit AppFolio PDFs",
        "Cross-checks live tenant balances from Collections HQ and Lyra before preparing any renewal",
        "Requires explicit APPROVE and SEND steps per packet—never fires unattended",
        "Claude Desktop signing-watch-daily flags unsigned packets so nothing stalls mid-season",
      ],
    },
  ],
};

export const marketingWebsites = {
  intro:
    "Every property website was designed, themed, and polished inside the AppFolio Websites (Duda) editor, backed by a portfolio-wide SEO and content strategy engineered so our Tuscaloosa and Northport properties never compete against each other.",
  sites: [
    {
      name: "Palmer Construction Company",
      url: "https://www.palmerconstructioncompany.co/",
      platform: "AppFolio Websites (Duda) · Authority Hub",
      lane: "Tuscaloosa & Northport family-owned portfolio hub",
      detail: "Corporate anchor with custom Montserrat / JetBrains Mono styling, RealEstateAgent JSON-LD, cross-links to every community, and centralized resident resources.",
    },
    {
      name: "Pinnacle Park at Northriver",
      url: "https://www.pinnacleparknr.com/",
      platform: "AppFolio Websites (Duda) · Northriver Estate Theme",
      lane: "North Tuscaloosa (35406) luxury 3BR whole-home townhomes",
      detail: "Built for families & professionals (Cormorant Garamond + DM Sans), dedicated /apply-now flow, GatedResidenceCommunity + FAQPage schema, and 2-car garage/pool positioning.",
    },
    {
      name: "First and Main Condominiums",
      url: "https://www.firstandmaincondos.com/",
      platform: "AppFolio Websites (Duda) · Riverfront Editorial Theme",
      lane: "Northport Black Warrior Riverfront 3BR all-inclusive condos",
      detail: "Fraunces + Plus Jakarta Sans styling, Leasing FAQ structured data, and all-utilities-included positioning for UA students and young professionals.",
    },
    {
      name: "The Station on Main Ave",
      url: "https://www.thestationonmainave.com/",
      platform: "AppFolio Websites (Duda) · Historic Main Ave Theme",
      lane: "Historic downtown Northport 4BR brick townhomes",
      detail: "Playfair Display + Work Sans styling highlighting private baths, 1GB fiber internet, DIRECTV, and Nest smart-home features.",
    },
    {
      name: "Forest Lake Homes (+ Rosemary Circle)",
      url: "https://www.forestlakerentals.com/",
      platform: "AppFolio Websites (Duda) · Tuscaloosa Lakeside Theme",
      lane: "Tuscaloosa standalone 4BR rental houses near UA",
      detail: "Merriweather + Inter theme covering Forest Lake, Lakeview, Terriwood, and Rosemary Circle with standalone-house, yard, and all-inclusive positioning.",
    },
    {
      name: "Rent Palmer",
      url: "https://rentpalmer.com/",
      platform: "Cloudflare Workers Assets · Custom HTML/JS",
      lane: "Direct 2027–2028 student applications & resident referrals",
      detail: "Fast, mobile-first conversion hub linking every marketing flyer, SMS, email, and property site directly into Google Sheet trackers with prefilled application links.",
    },
  ],
  strategy: [
    {
      title: "Anti-cannibalization keyword lanes",
      body: "Distinct titles, meta descriptions, and geo/unit-type keywords keep all 5 communities ranking for separate searches instead of fighting each other.",
    },
    {
      title: "Technical & structured-data polish",
      body: "Custom Head/Body HTML enhancements, LocalBusiness / ApartmentComplex / FAQPage JSON-LD, clean 301 redirects, descriptive floor-plan alt text, and unified sitemap hygiene.",
    },
    {
      title: "Video kits, reviews & local citations",
      body: "60-second YouTube walkthrough shot lists & SEO metadata, post-tour Google review SMS flows, GBP/Apple Maps/Yelp/UA Off-Campus cleanup, local blog posts, and referral flyers.",
    },
    {
      title: "Automated weekly marketing watches",
      body: "Cloud routines compare live AppFolio vacancies against published listings, audit website/KB accuracy monthly, and monitor Google Business Profile reviews.",
    },
  ],
};

export const requestPath = [
  {
    id: "trigger",
    label: "Starts",
    headline: "A request or schedule fires.",
    body: "A call or text to Lyra, a rentpalmer.com form, an incoming email or iMessage, a cloud schedule, or a direct request from me.",
  },
  {
    id: "gateway",
    label: "Routed",
    headline: "It goes to the right runtime.",
    body: "Recurring property jobs run in the cloud on Claude Duet; Apps Script bridges Sheets & Drive; Volley and Hermes run locally on the studio Mac.",
  },
  {
    id: "agent",
    label: "Handled",
    headline: "A specialist picks it up.",
    body: "Leasing, Lyra voice/SMS, maintenance, collections, marketing, record-keeping, or system health—each owns its domain.",
  },
  {
    id: "tools",
    label: "Checked",
    headline: "It works from real records.",
    body: "Work orders, rent rolls, and occupancy come from AppFolio; trackers live in numbered Google Sheets; when a fact is missing, it stops and flags [CHECK].",
  },
  {
    id: "approval",
    label: "Approved",
    headline: "Risky moves stop and ask me.",
    body: "Routine factual replies can send after passing safety checks. Money, leases, legal notices, vendor dispatch, and Volley iMessages wait for my approval.",
  },
  {
    id: "logged",
    label: "Recorded",
    headline: "Every run leaves a record.",
    body: "Duet Heartbeats, Drive PDF revisions, outreach logs, and plain-text Cortex/wiki entries make every run verifiable.",
  },
];

export const lyra = {
  intro:
    "Lyra is our always-on 24/7 voice and SMS AI assistant for leasing and maintenance across all 5 communities. She answers from Sheet-managed property facts, checks live availability and tenant balances, books tours, and hands off sensitive cases.",
  tools: [
    { name: "Recognize the caller", detail: "Matches calls and texts against our weekly-synced AppFolio tenant directory (Current, Notice, and Future residents)." },
    { name: "Confirm identity first", detail: "Verifies caller details before sharing account-specific information or checking balances." },
    { name: "Check live availability & balances", detail: "Reads live vacancies and the daily 7:05 AM Lyra - Tenant Balances feed synced by Claude Duet." },
    { name: "Book tours & text missed calls", detail: "Captures tour requests within approved hours, enforces anti-double-booking, and sends one text back after a missed call." },
    { name: "Editable Sheet -> KV + RAG brain", detail: "I edit policies in the Lyra Answers Google Sheet and sync updates straight to the Cloudflare Worker KV (SMS) and ElevenLabs RAG (voice)." },
    { name: "Raise an emergency", detail: "Flags true emergencies (water leaks, no heat in freeze, gas routing to Spire) immediately with caller context." },
    { name: "Self-improving QA + Heartbeats", detail: "Claude Duet runs call QA, drafts KB improvements, watches spend, and logs every run to a Duet Heartbeat monitor." },
  ],
  boundaries: [
    "She never places outbound calls. Texts go out only as replies, one missed-call text-back, or safe portal/booking follow-ups.",
    "Always discloses she is an AI assistant and never invents rates, screening outcomes, or policy exceptions.",
    "Routine factual and maintenance how-to texts can send cleanly; legal, fair-housing, payment disputes, and evictions pause for me.",
    "Maintenance issues are written up with full context. Who gets dispatched is always my decision.",
    "Non-emergency resident-facing changes deploy only after 5 PM Central to protect active daytime callers.",
  ],
  phases: [
    { label: "April 2026", detail: "Live on the phone via Twilio + ElevenLabs: caller verification, live availability, emergency alerts, and call logging." },
    { label: "September 2026", detail: "Renamed Lyra, launched two-way SMS via Cloudflare Worker, missed-call text-back, and the editable Lyra Answers Google Sheet." },
    { label: "November 2026", detail: "Moved QA, Improvement Drafter, Spend Watch, and daily Tenant Balance syncs to Claude Duet with Heartbeat health tracking." },
  ],
};

export const knowledge = {
  plainEnglish:
    "Every AI tool in the studio—Claude, Codex, Gemini, and Hermes—reads from one shared plain-text planning wiki and Cortex memory layer that I can inspect and edit directly.",
  parts: [
    {
      title: "The planning wiki & Cortex",
      label: "Cross-AI operating memory",
      body:
        "Project pages, chronological decision logs, playbooks, closed-attempt tombstones (so no AI retries a bad path), and a fast-read weekly summary.",
      bullets: ["Project pages", "Decisions log", "Closed-attempts index", "Weekly verification"],
    },
    {
      title: "What Lyra & Volley know",
      label: "Approved property facts",
      body:
        "Property rules, rates, resident guides, and policies maintained in editable Google Sheets and structured JSON—read-only to Volley and synced to Lyra after review.",
      bullets: ["Lyra Answers Sheet", "Property guides", "Read-only Volley facts", "Live AppFolio truth"],
    },
  ],
  why: [
    { title: "Every AI starts from the same facts", body: "Claude, Gemini, Codex, and Hermes share one canonical notebook instead of drifting apart." },
    { title: "Live state always wins", body: "Whenever a note disagrees with live AppFolio, Drive, or scheduler output, live state wins and the notebook gets updated." },
    { title: "Plain text I own forever", body: "Nothing is locked inside a vendor UI—every decision and playbook opens as normal Markdown." },
  ],
};

export const guardrails: string[] = [
  "Simple, factual replies (property facts, how-tos) can send automatically after passing safety checks. Money, leases, legal notices, and vendor dispatch always require human approval.",
  "Volley never runs in the background and never auto-sends: unresolved [CHECK] items lock the Send button, door codes are masked automatically, and a 3-second cancel bar re-checks live threads before sending.",
  "Collections notices use draft-only Property Gmail messages and one-click AppFolio Realm-X Plus approval cards—zero unattended sends or ledger edits.",
  "Public portfolio pages show architecture and outcomes only—no tenant names, balances, unit codes, Sheet IDs, or private family records. 3D renderings (/3d) and the Family Tree (/family) stay password-protected.",
  "Multi-platform resilience: Hermes keeps 33 paused standby property workflows on the Mac so cloud operations can fail over cleanly without vendor lock-in.",
];

export const underTheHood = {
  models: [
    { id: "claude", name: "Anthropic · Claude", role: "Duet cloud ops & build", blurb: "Claude Duet runs 17+ scheduled property workflows in the cloud; Claude Desktop handles signing watch and urgent text scans; Claude Code builds across repos." },
    { id: "gemini", name: "Google · Gemini", role: "Multimodal & workspace", blurb: "Powers Workspace analysis, design/SEO workflows, TodoToNotes vision OCR, and cross-system architecture reviews." },
    { id: "codex", name: "OpenAI · Codex & ChatGPT", role: "Build, draft & verify", blurb: "Builds studio apps, 3D pipelines, and property sites, powers Volley drafting alongside Claude, and runs second-pass code/fact verification." },
    { id: "elevenlabs", name: "ElevenLabs", role: "Voice synthesis", blurb: "Provides Lyra's natural 24/7 phone voice backed by indexed RAG property guides." },
    { id: "cortex", name: "Cortex & Planning Wiki", role: "Shared AI memory", blurb: "Plain-text Markdown wiki plus Holographic fact store keeping every agent, decision, and playbook aligned." },
  ],
  tools: [
    { category: "Local control plane", name: "Hermes (v0.23.5)", blurb: "Runs 14 active local ops/wiki jobs across 8 Telegram lanes and maintains 33 paused failover clones of every cloud property workflow." },
    { category: "Messaging desk", name: "Volley (macOS)", blurb: "Native SwiftUI iMessage triage and reply-drafting app with 30-day scan, [CHECK] blockers, and door-code masking." },
    { category: "Phone & edge web", name: "Twilio & Cloudflare", blurb: "Twilio carries Lyra's voice/SMS; Cloudflare Workers power lyra-proxy, rentpalmer.com, and KnowYourHome backends." },
    { category: "Property records", name: "AppFolio + Realm-X", blurb: "Source of truth for occupancy, work orders, leases, and accounting—plus AppFolio Websites (Duda) for all 5 property sites." },
    { category: "Trackers & bridges", name: "Google Workspace & Apps Script", blurb: "Numbered leasing/collections Sheets plus Apps Script bridges for fixed-ID vendor PDFs and twice-daily Leasing HQ syncs." },
    { category: "3D, CAD & UI", name: "Blender, Three.js & Figma", blurb: "Cycles architectural rendering, DXF/PDF permit sets, interactive WebGL property tours (palmercc.co), and Figma UI specs." },
  ],
};

export const offPage: { title: string; detail: string }[] = [
  { title: "Resident and owner records", detail: "Names, balances, lease terms, payment plans, and anything tied to a real resident or guarantor." },
  { title: "Door codes & access details", detail: "Unit/gate codes and private property instructions are masked automatically in tooling and never published." },
  { title: "Private 3D & family studios", detail: "Architectural renderings, Barndominium CAD/MEP boards (/3d & palmercc.co), and the Palmer Family Tree (/family) sit behind password gates." },
  { title: "Sheet IDs, credentials & keys", detail: "API keys, OAuth tokens, private Google Sheet links, and internal chat IDs stay strictly off public pages." },
];

export type FleetLayer = {
  id: string;
  name: string;
  status: "Active · Cloud" | "Active · Bridges" | "Active · Local Mac" | "Retired · Nov 2026";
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
    role: "17+ cloud property workflows & inbox triage",
    summary:
      "Runs recurring portfolio operations in the cloud so morning vendor PDFs, delinquency tracking, leasing checks, and inbox triage fire reliably even when the Mac is asleep.",
    owns: [
      "Collections (5 jobs): 7:05 AM Collections HQ + Lyra Tenant Balances sync, weekly delinquency/bounce gate, Days 6/11/16 hybrid Gmail + Realm-X approval cards, reply watch & Friday scorecard",
      "Maintenance & Turns: 6:30 AM open work-order sync & 6 vendor PDFs, Unit Turn Board, preventive maintenance & compliance watches",
      "Leasing & Marketing: ops digests, renewal pipeline, occupancy, tenant directory refresh (462 residents), vacancy-vs-listing & GBP review watches",
      "Lyra Ops & Email: Call QA, Improvement Drafter, Spend Watch, Duet Heartbeat logging, and portfolio inbox triage",
    ],
    lesson:
      "Moving scheduled property ops to Claude Duet cut local-machine sleep failures to zero while keeping strict draft-only and one-click human approval gates.",
  },
  {
    id: "bridges",
    name: "Claude Desktop & Apps Script",
    status: "Active · Bridges",
    role: "Desktop scans & serverless Sheet/Drive glue",
    summary:
      "Lightweight bridges connect cloud workflows to Google Drive, numbered Leasing Sheets, and local macOS Messages without heavy always-on daemons.",
    owns: [
      "Google Apps Script Maintenance PDF Publisher (every 10 min): publishes Duet's 6 staged trade PDFs to fixed Drive IDs with revision history, MD5 dedup & retry backoff",
      "Google Apps Script Leasing HQ Sync (6:30 AM & 11:00 AM CT): refreshes 1 · Leasing HQ, Tenant Picks, and Action Queue automatically",
      "Claude Desktop signing-watch-daily: tracks unsigned AppFolio lease packets and flags stalled renewals",
      "Claude Desktop urgent-work-text-scan: weekday scan producing the 30-day waiting-for-reply list that pairs directly with Volley",
    ],
    lesson:
      "Small deterministic Apps Script triggers and focused desktop scans handle the last mile more cleanly than monolithic cron bots.",
  },
  {
    id: "hermes",
    name: "Hermes (v0.23.5)",
    status: "Active · Local Mac",
    role: "14 active local jobs + 33 standby failover clones",
    summary:
      "Our local multi-agent switchboard and Telegram hub on the studio Mac—running system health and Cortex/wiki curation today while maintaining 100% standby parity for every cloud property workflow.",
    owns: [
      "14 active local jobs: Ops/System Health, Playwright & Gmail credential monitors, weekly backups, weekly agent-rules check, and nightly/weekly Cortex + Planning Wiki curation",
      "33 paused standby property workflows across collections, maintenance, leasing, lyra, and marketing—verified zero broken refs and ready for one-command failover",
      "8-lane multiplexed gateway with Kanban handoffs and Holographic fact store",
      "Local studio tools tied to Mac files, including Playwright lease-sender and Lyra KB sync",
    ],
    lesson:
      "Keep Hermes focused on what belongs on the Mac—health, durable memory, and verified failover readiness—instead of duplicating live cloud runs.",
  },
  {
    id: "grok-bot",
    name: "Grok Bot",
    status: "Retired · Nov 2026",
    role: "Former research, fallback & experimental trading lane",
    summary:
      "An earlier xAI Grok-powered bot built for fast web research, fallback checks, and an experimental trading lane alongside the property stack.",
    owns: [
      "On-demand web research and second-opinion market reads",
      "Experimental trading alerts and legacy fallback monitoring jobs",
      "Stress-testing multi-provider routing before we standardized on Duet + Hermes",
    ],
    lesson:
      "Retired and purged in November 2026: extra fallback bots added maintenance overhead and alert noise without beating Claude Duet + Hermes. Reliability comes from deleting complexity.",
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
    name: "Volley",
    category: "macOS App · Messaging",
    status: "Built · Active",
    summary:
      "Native macOS iMessage reply desk that scans the last 30 days on open, separates Work/Personal tabs, pins urgent threads, auto-drafts the top 6 1:1 work threads via Claude or Codex subscriptions, enforces [CHECK] safety gates on prices/dates/legal topics, and masks door codes. Nothing auto-sends.",
    stack: ["SwiftUI · macOS", "Claude / Codex", "30-day scan", "[CHECK] gates"],
  },
  {
    name: "TodoToNotes",
    category: "macOS App · Open Source",
    status: "Built · MIT",
    summary:
      "Native macOS utility that snaps a photo via webcam or drag-and-drop, uses Claude, OpenAI, or Gemini vision OCR with custom domain vocabulary context, detects section headers, lets you review/edit, and saves real tappable Apple Notes checklists.",
    stack: ["SwiftUI · macOS", "Claude · OpenAI · Gemini", "Apple Notes"],
  },
  {
    name: "Rent Palmer",
    category: "Web App · Leasing Hub",
    status: "Live",
    summary:
      "Custom Cloudflare-hosted student leasing & referral portal: 6-step mobile application (/apply) plus a resident referral program (/referral) that writes to Google Sheets and generates prefilled application links for friends.",
    stack: ["Cloudflare", "Google Sheets", "Prefilled Links"],
    href: "https://rentpalmer.com",
    linkLabel: "Open rentpalmer.com",
  },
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
