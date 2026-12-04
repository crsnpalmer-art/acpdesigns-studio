"use client";

import Image from "next/image";
import { useState } from "react";
import shared from "../screening.module.css";
import styles from "./Private.module.css";

const views = [
  {
    id: "twilight",
    label: "Twilight Exterior",
    caption: "01 · Proposed exterior · Cycles render",
    src: "/api/studio/barndominium-twilight.webp",
    alt: "Twilight 3D architectural rendering of the 45 by 26 foot post-frame barndominium conversion",
  },
  {
    id: "kitchen",
    label: "Interior Kitchen",
    caption: "02 · Living & kitchen · Material study",
    src: "/api/studio/barndominium-kitchen.webp",
    alt: "Interior kitchen and living area 3D rendering inside the barndominium conversion",
  },
  {
    id: "cutaway",
    label: "3D Cutaway",
    caption: "03 · Section cutaway · Framing & layout",
    src: "/api/studio/barndominium-cutaway.webp",
    alt: "Architectural 3D section cutaway showing the full barndominium floor plan",
  },
  {
    id: "mep",
    label: "MEP & Slab",
    caption: "04 · Plumbing, HVAC & electrical coordination",
    src: "/api/studio/barndominium-mep.webp",
    alt: "3D MEP coordination render showing plumbing risers, HVAC ducting, and sub-slab trenching",
  },
] as const;

const specs = [
  { label: "Footprint", value: "45′ × 26′ post-frame" },
  { label: "3D pipeline", value: "Blender Cycles + Three.js GLB" },
  { label: "CAD sheets", value: "8 DXF trade drawings" },
  { label: "Deliverables", value: "4-sheet bid & 12-sheet permit PDF" },
];

/**
 * The featured Barndominium build: one stage, four render views to switch between.
 * The renders load as files (unoptimized): they sit behind the password gate, and the
 * image resizer fetches its source without the visitor's session, so it is refused.
 */
export function BarndoFeature() {
  const [active, setActive] = useState(0);
  const view = views[active];

  return (
    <article className={styles.feature} aria-label="Barndominium 3D CAD and MEP showcase">
      <div className={styles.stage}>
        <Image
          key={view.id}
          className={shared.swapIn}
          src={view.src}
          alt={view.alt}
          fill
          unoptimized
        />
        <span className={styles.caption}>{view.caption}</span>
      </div>

      <div className={styles.featureCopy}>
        <div className={styles.featureIntro}>
          <p className={shared.eyebrow}>Featured 3D CAD &amp; MEP build</p>
          <h2 className={shared.h2Small}>Barndominium Conversion</h2>
          <p className={shared.muted}>
            A full 45′ × 26′ post-frame conversion modeled from one shared spec—linking Cycles
            renders, an interactive Three.js walkthrough with ⅛-inch measurement tools, eight 2D
            DXF trade drawings, and contractor bid &amp; permit sets.
          </p>
        </div>

        <div className={styles.views} role="group" aria-label="Choose a Barndominium render view">
          {views.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={styles.view}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <dl className={styles.specs}>
          {specs.map((spec) => (
            <div key={spec.label} className={styles.spec}>
              <dt className={shared.slate}>{spec.label}</dt>
              <dd className={styles.specValue}>{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
