"use client";

import Image from "next/image";
import { ArrowRightIcon, ArrowsHorizontalIcon, WaveformIcon } from "@phosphor-icons/react";
import { useId, useState, type CSSProperties } from "react";
import styles from "./StudioHome.module.css";

const sceneImage = "/property-videos/pinnacle-park.jpg";
const sceneSizes = "(max-width: 760px) 94vw, 57vw";

export function StudioScene() {
  const [trace, setTrace] = useState(33);
  const filterId = useId();
  const sliderId = useId();
  const isSplit = trace > 0 && trace < 100;

  return (
    <figure className={styles.scene}>
      <div
        className={styles.sceneStage}
        style={{ "--trace": `${trace}%` } as CSSProperties}
      >
        <svg width="0" height="0" className={styles.filters} aria-hidden="true">
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feConvolveMatrix
              order="3"
              kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1"
              bias="0.018"
              preserveAlpha="true"
            />
            <feComponentTransfer>
              <feFuncR type="gamma" amplitude="1.6" exponent="0.72" />
            </feComponentTransfer>
            <feColorMatrix values=".78 0 0 0 .053  .98 0 0 0 .046  .42 0 0 0 .08  0 0 0 1 0" />
          </filter>
        </svg>
        <Image
          className={styles.street}
          src={sceneImage}
          alt="Pinnacle Park at Northriver townhomes in Tuscaloosa, Alabama"
          fill
          preload
          sizes={sceneSizes}
        />
        <div className={styles.traceLayer} aria-hidden="true">
          <Image
            src={sceneImage}
            alt=""
            fill
            sizes={sceneSizes}
            style={{ filter: `url("#${filterId}")` }}
          />
        </div>
        {isSplit && (
          <span className={styles.splitLine} aria-hidden="true">
            <ArrowsHorizontalIcon />
          </span>
        )}
        {trace > 18 && <span className={styles.traceTag} aria-hidden="true">Blueprint</span>}
        {trace < 82 && <span className={styles.renderTag} aria-hidden="true">Property</span>}
        <input
          className={styles.slider}
          id={sliderId}
          type="range"
          min={0}
          max={100}
          value={trace}
          aria-valuetext={`${trace}% architectural trace`}
          onChange={(event) => setTrace(event.currentTarget.valueAsNumber)}
        />
      </div>
      <figcaption className={styles.sceneCaption}>
        <strong>Pinnacle Park</strong>
        <label htmlFor={sliderId}>Drag to compare</label>
      </figcaption>
    </figure>
  );
}

const scenarios = {
  maintenance: {
    label: "Maintenance request",
    steps: [
      ["Intake", "“My AC stopped working.”", "Lyra asks for the unit and details about the issue."],
      ["Route", "Classify the request", "Lyra summarizes the issue so it can go to the maintenance team."],
      ["Handoff", "Prepare a work order", "The team can review the unit, the issue, and the callback details."],
    ],
  },
  leasing: {
    label: "Leasing inquiry",
    steps: [
      ["Intake", "“Do you have a two-bedroom?”", "Lyra asks when the prospect wants to move and what they’re looking for."],
      ["Route", "Collect tour preferences", "Lyra asks what days work and how the prospect wants to be contacted."],
      ["Handoff", "Prepare the follow-up", "The leasing team can review the prospect’s preferences and contact details."],
    ],
  },
} as const;

type Scenario = keyof typeof scenarios;

export function LyraDemo() {
  const [scenario, setScenario] = useState<Scenario>("maintenance");
  const [stepIndex, setStepIndex] = useState(0);
  const { steps } = scenarios[scenario];
  const [stage, title, detail] = steps[stepIndex];
  const isLastStep = stepIndex === steps.length - 1;

  return (
    <section id="lyra-demo" className={styles.demo} aria-labelledby="lyra-demo-title">
      <div className={styles.demoBrand}>
        <WaveformIcon aria-hidden="true" /> Lyra <span>Interactive demo</span>
      </div>
      <h2 id="lyra-demo-title">Follow a request</h2>
      <label htmlFor="lyra-scenario">Sample scenario</label>
      <select
        id="lyra-scenario"
        value={scenario}
        onChange={(event) => {
          setScenario(event.target.value as Scenario);
          setStepIndex(0);
        }}
      >
        {Object.entries(scenarios).map(([id, { label }]) => (
          <option key={id} value={id}>{label}</option>
        ))}
      </select>
      <div className={styles.demoResult} aria-live="polite" aria-atomic="true">
        <div className={styles.demoKicker}>
          <span>{stage}</span><span>{stepIndex + 1} / {steps.length}</span>
        </div>
        <h3 key={title}>{title}</h3>
        <p>{detail}</p>
      </div>
      <button
        className={styles.demoNext}
        type="button"
        onClick={() => setStepIndex((current) => (current + 1) % steps.length)}
      >
        {isLastStep ? "Start over" : "Next step"} <ArrowRightIcon aria-hidden="true" />
      </button>
    </section>
  );
}
