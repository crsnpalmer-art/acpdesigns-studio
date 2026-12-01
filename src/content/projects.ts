// The one canonical project list for the Work page. Every project appears once.
// Summaries and statuses are the public copy; keep statuses honest (Live, In review…).

import type { SlotId } from "./slots";

export type ProjectCategory = "property-ai" | "apps" | "websites" | "spatial";

export type Project = {
  name: string;
  summary: string;
  status: string;
  category: ProjectCategory;
  link?: { label: string; href: string };
};

export const categories: {
  id: ProjectCategory;
  title: string;
  note: string;
  slot: SlotId;
}[] = [
  { id: "property-ai", title: "Property AI", note: "109 units", slot: "HF-07" },
  { id: "apps", title: "Apps", note: "macOS, iOS, web", slot: "HF-08" },
  { id: "websites", title: "Websites & SEO", note: "6 live web surfaces", slot: "HF-09" },
  { id: "spatial", title: "3D & Spatial", note: "2 password protected", slot: "HF-10" },
];

export const projects: Project[] = [
  {
    name: "Lyra",
    summary:
      "Always-on Twilio + ElevenLabs voice & SMS assistant synced from Google Sheets to Cloudflare KV & RAG.",
    status: "Live",
    category: "property-ai",
    link: { label: "Case study", href: "/work/lyra" },
  },
  {
    name: "Claude Duet + Hermes",
    summary:
      "17+ cloud property workflows paired with 14 active Mac ops/wiki jobs and 33 standby failover clones.",
    status: "Live",
    category: "property-ai",
    link: { label: "How it runs", href: "/systems#fleet" },
  },
  {
    name: "Rent Palmer (rentpalmer.com)",
    summary:
      "Custom student application (/apply) and referral hub (/referral) with prefilled friend-apply links.",
    status: "Live",
    category: "property-ai",
    link: { label: "Open rentpalmer.com", href: "https://rentpalmer.com" },
  },
  {
    name: "Leasing & Renewals Pipeline",
    summary:
      "Numbered Google Sheet suite (Leasing HQ, Renewals, Referrals, Applications), Apps Script syncs & lease-sender.",
    status: "Live",
    category: "property-ai",
    link: { label: "How it runs", href: "/systems#leasing-pipeline" },
  },
  {
    name: "AppFolio + Collections HQ",
    summary:
      "Daily 6:30 AM vendor PDFs via Apps Script, Unit Turn Board, and hybrid Gmail + Realm-X approval cards.",
    status: "Live",
    category: "property-ai",
    link: { label: "How it runs", href: "/systems#workflows" },
  },
  {
    name: "Kae",
    summary: "Move-in pages and turn checklists for student communities.",
    status: "Seasonal",
    category: "property-ai",
  },
  {
    name: "Volley",
    summary:
      "Native macOS iMessage reply desk: scans 30 days, flags urgent work threads, drafts with [CHECK] safety gates.",
    status: "Built · macOS",
    category: "apps",
  },
  {
    name: "The Portal",
    summary: "Every FBS college football transfer, in one fast iOS scan.",
    status: "App Store",
    category: "apps",
    link: {
      label: "View on the App Store",
      href: "https://apps.apple.com/us/app/the-portal-cfb-transfers/id6757326986",
    },
  },
  {
    name: "TodoToNotes",
    summary:
      "Open-source macOS app converting handwritten lists via Claude, OpenAI, or Gemini vision into native Apple Notes checklists.",
    status: "Built · macOS",
    category: "apps",
  },
  {
    name: "HabitForge",
    summary: "Calm daily structure across four parts of the day.",
    status: "Web live",
    category: "apps",
    link: { label: "Open habitforgeai.com", href: "https://habitforgeai.com" },
  },
  {
    name: "KnowYourHome",
    summary: "Resident move-in companion iOS app with unit codes and setup checklists.",
    status: "In progress",
    category: "apps",
  },
  {
    name: "Find Your Fit",
    summary: "Matches prospective residents to the right property.",
    status: "In review",
    category: "apps",
  },
  {
    name: "Third Eye",
    summary:
      "Menu-bar and system-tray utility that shifts the entire display to pure red-only night mode using hardware gamma tables and color matrices.",
    status: "Built · Mac & Win",
    category: "apps",
  },
  {
    name: "Jarvis",
    summary:
      "Personal daily briefing and local status companion pulling automated refresh summaries into a clean mobile interface.",
    status: "Prototype",
    category: "apps",
  },
  {
    name: "Tablemate",
    summary:
      "Draggable Manifest V3 blackjack basic-strategy overlay with customizable table rules and zero external servers or tracking.",
    status: "Local build",
    category: "apps",
  },
  {
    name: "PS Remote Bridge",
    summary:
      "Bridges named PlayStation controller actions directly into Chiaki-ng Remote Play keyboard events without needing a virtual gamepad driver.",
    status: "Local build",
    category: "apps",
  },
  {
    name: "AppFolio Websites & Local SEO",
    summary:
      "5 custom-themed Duda sites with anti-cannibalization keyword lanes, JSON-LD/FAQ schema, review flows & video kits.",
    status: "Live",
    category: "websites",
    link: { label: "How it runs", href: "/systems#marketing-sites" },
  },
  {
    name: "Palmer Family Tree",
    summary:
      "Sourced genealogy archive, 215+ profiles, 739+ verified citations, and family line stories.",
    status: "Password protected",
    category: "websites",
    link: { label: "Unlock", href: "/family" },
  },
  {
    name: "Palmer CC Renderings (palmercc.co)",
    summary:
      "Private renderings studio: 24 high-res stills, 6 labeled MEP/solar X-ray boards, and 5 interactive WebGL viewers.",
    status: "Password protected",
    category: "spatial",
    link: { label: "Unlock", href: "/3d" },
  },
  {
    name: "Barndominium 3D CAD & MEP",
    summary:
      "45′ × 26′ post-frame conversion with Cycles renders, Three.js viewer, and 8 DXF / 12-sheet permit sets.",
    status: "Password protected",
    category: "spatial",
    link: { label: "Unlock", href: "/3d" },
  },
  {
    name: "Human Atlas",
    summary:
      "Interactive 3D anatomy explorer built on BodyParts3D: 2,234 individually selectable meshes across 15 anatomical systems and 3,432 searchable concepts.",
    status: "Live demo",
    category: "spatial",
    link: { label: "Open live demo", href: "https://human-atlas-seven.vercel.app" },
  },
];
