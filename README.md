# ACP Designs Studio

The public site at [acpdesigns.studio](https://www.acpdesigns.studio): Carson Palmer's
property-operations systems, the Hermes operating map, and the build-your-own playbook.

## Run it

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000. `pnpm build` makes a production build; `pnpm lint` checks the code.

## Where things live

| Path | What it is |
| --- | --- |
| `src/app/page.tsx` | Home page (renders `HomePage`) |
| `src/app/work/` | Project list and the case-study pages |
| `src/app/systems/` | Operating map and the four playbook pages |
| `src/app/lab/`, `src/app/about/` | Lab builds and the about page |
| `src/app/3d/`, `src/app/family/` | Private pages behind the site password (`src/proxy.ts`) |
| `src/app/privacy/` | Privacy policy (also the Google OAuth app policy) |
| `src/components/screening/` | Page sections and their styles, one folder per page |
| `src/components/screening/screening.module.css` | Design tokens (colors, type, spacing) and shared styles |
| `src/content/` | Projects, media slots, Hermes lanes, jobs, and section copy |
| `scripts/gen-hermes-data.mjs` | Regenerates `src/content/hermes-live.json` from the live Hermes setup (run from the repo root) |
| `public/downloads/` | Starter-pack and vault-template zips linked from the playbook |

## Design system

"Screening room": a near-black ground, bone type, wide Archivo headlines, and IBM Plex Mono for slates and labels.
One accent (arc blue) is reserved for the primary action and for moments where a person decides.
Every color and spacing value is a CSS variable on `.shell` in `screening.module.css`;
fluid sizes use `cqw` against `.shell`, so pages respond to their container without breakpoints.

## Deploy

Hosted on Vercel (project `acpdesigns-studio`).
