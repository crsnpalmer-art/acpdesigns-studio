import Link from "next/link";
import { ArrowRightIcon, LockSimpleIcon } from "@phosphor-icons/react/ssr";
import styles from "./StudioVisualShowcase.module.css";

const STACK_PILLS = [
  "Claude Duet",
  "Hermes",
  "Volley",
  "Twilio · ElevenLabs",
  "AppFolio + Realm-X",
  "Google Workspace",
  "Cloudflare Workers",
  "Blender · Three.js",
  "Figma · SwiftUI",
] as const;

export default function ThreeDLockedTeaser() {
  return (
    <section id="3d-showcase" className={styles.showcase} aria-labelledby="showcase-3d-title">
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>3D renderings, CAD &amp; spatial builds</p>
          <h2 id="showcase-3d-title">From raw dimensions to interactive 3D.</h2>
        </div>
        <div className={styles.headerRight}>
          <p>
            Architectural visualizations, labeled MEP coordination boards, and browser-based property walkthroughs built alongside the software and operations stack.
          </p>
        </div>
      </div>

      <article className={styles.lockedCard} aria-label="Password-protected 3D renderings archive">
        <div>
          <span className={styles.lockedBadge}>
            <LockSimpleIcon aria-hidden="true" />
            Password protected · /3d
          </span>
          <h3>3D Renderings &amp; CAD Studio</h3>
          <p>
            Our architectural renderings, Barndominium CAD/MEP drawings, interactive property walkthroughs, and the dedicated Palmer Construction renderings library live behind a private password gate so active builds and site visuals stay private.
          </p>
          <Link className={styles.unlockCta} href="/3d">
            Unlock 3D Renderings &amp; CAD <ArrowRightIcon aria-hidden="true" />
          </Link>
        </div>

        <ul className={styles.lockedList} aria-label="What is inside the private 3D studio">
          <li>
            <strong>Barndominium 45′ × 26′ CAD &amp; MEP</strong>
            <span>Cycles exterior/interior/cutaway renders, 8 DXF trade drawings, 12-sheet permit PDF, and Three.js viewer.</span>
          </li>
          <li>
            <strong>Palmer CC Renderings Studio (palmercc.co)</strong>
            <span>24 downloadable high-res renders, 6 labeled solar/plumbing/HVAC X-ray boards, and 5 WebGL model launchers.</span>
          </li>
          <li>
            <strong>Community 360° &amp; 3D Walkthroughs</strong>
            <span>Day ↔ Dusk panoramas and dimension-verified floor plans for Pinnacle Park, First &amp; Main, The Station, and Forest Lake.</span>
          </li>
        </ul>
      </article>

      <div className={styles.stackStrip} aria-label="Platforms and tools we build with">
        <div className={styles.stackTitle}>
          <small>The studio stack</small>
          <strong>Built across AI agents, messaging, web, voice, and 3D pipelines</strong>
        </div>
        <ul className={styles.stackPills}>
          {STACK_PILLS.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <Link className={styles.stackLink} href="/systems">
          See the full stack <ArrowRightIcon aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
