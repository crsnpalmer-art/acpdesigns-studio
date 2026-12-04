// Case studies for /work/[slug]. One entry per project page.
// Lyra's facts come from the shared Systems copy so the two never drift.

import { lyra, workflows } from "./hermes-sections";
import type { SlotId } from "./slots";

export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  kind: string;
  description: string;
  intro: string;
  action: { label: string; href: string };
  film: SlotId;
  glance: { label: string; value: string }[];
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
  communities: {
    eyebrow: string;
    heading: string;
    note: string;
    items: { name: string; meta: string; image: string; alt: string }[];
  };
  next: { label: string; href: string };
};

const lyraWorkflow = workflows.find((workflow) => workflow.id === "lyra-call");

export const caseStudies: CaseStudy[] = [
  {
    slug: "lyra",
    title: "Lyra.",
    category: "Property AI",
    kind: "Voice & text assistant",
    description:
      "Lyra is the always-on voice and SMS assistant for leasing and maintenance across five communities: how a call moves, what she can do, and where a person decides.",
    intro: lyra.intro,
    action: { label: "Follow a request", href: "/#lyra-demo" },
    film: "HF-11",
    glance: [
      { label: "Status", value: "Live · Always on" },
      { label: "On the phone since", value: "April 2026" },
      { label: "Covers", value: "5 communities · 109 units" },
      { label: "Runs on", value: "Twilio + ElevenLabs + KV" },
    ],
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
      eyebrow: "Where it runs · Real photography",
      heading: "109 units, one number.",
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
    },
    next: { label: "Next: Claude Duet + Hermes", href: "/systems#fleet" },
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
