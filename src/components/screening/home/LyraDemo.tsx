"use client";

import { useState } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react";
import shared from "../screening.module.css";
import styles from "./Home.module.css";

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
    <div className={styles.demo}>
      <div className={styles.demoPicker} role="group" aria-label="Sample scenario">
        {(Object.keys(scenarios) as Scenario[]).map((id) => (
          <button
            key={id}
            className={styles.demoChoice}
            type="button"
            aria-pressed={id === scenario}
            onClick={() => {
              setScenario(id);
              setStepIndex(0);
            }}
          >
            {scenarios[id].label}
          </button>
        ))}
      </div>
      <div className={styles.demoResult} aria-live="polite" aria-atomic="true">
        <div className={`${shared.slate} ${styles.demoKicker}`}>
          <span key={`${scenario}-${stepIndex}`} className={shared.swapIn}>
            {stage}
          </span>
          <span>
            {stepIndex + 1} / {steps.length}
          </span>
        </div>
        <div className={styles.demoBars} aria-hidden="true">
          {steps.map((step, index) => (
            <span
              key={step[0]}
              className={`${styles.demoBar} ${index <= stepIndex ? styles.demoBarOn : ""}`}
            />
          ))}
        </div>
        <h3 key={`title-${scenario}-${stepIndex}`} className={`${styles.demoTitle} ${shared.swapIn}`}>
          {title}
        </h3>
        <p
          key={`detail-${scenario}-${stepIndex}`}
          className={`${shared.muted} ${shared.swapIn} ${styles.demoDetail}`}
        >
          {detail}
        </p>
      </div>
      <button
        className={`${shared.btnGhost} ${styles.demoNext}`}
        type="button"
        onClick={() => setStepIndex((current) => (current + 1) % steps.length)}
      >
        {isLastStep ? "Start over" : "Next step"}
        <ArrowRightIcon aria-hidden="true" size={16} />
      </button>
    </div>
  );
}
