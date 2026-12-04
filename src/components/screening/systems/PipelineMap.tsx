"use client";

import { useEffect, useState } from "react";
import { HUMAN_GATE_TAG, pipelines } from "@/content/pipelines";
import shared from "../screening.module.css";
import { StackIconRow, type StackIconId } from "./StackIcons";
import styles from "./Systems.module.css";

const PIPELINE_ICONS: StackIconId[][] = [
  ["twilio", "elevenlabs", "cloudflare", "sheets", "claude"],
  ["claude", "appfolio", "gmail", "sheets", "drive", "appsscript"],
  ["hermes", "telegram", "obsidian", "claude", "gemini", "openai"],
  ["cloudflare", "sheets", "appsscript", "appfolio", "claude"],
  ["volley", "apple", "swift", "claude", "openai"],
  ["appfolio", "cloudflare", "gemini", "nextjs", "vercel"],
  ["blender", "threejs", "figma", "vercel"],
  ["claude", "openai", "sheets", "nextjs", "vercel"],
];

const HASH_TO_PIPELINE: Record<string, number> = {
  "#lyra-line": 0,
  "#workflows": 1,
  "#leasing-pipeline": 3,
  "#volley": 4,
  "#marketing-sites": 5,
};

export function PipelineMap() {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const syncFromHash = () => {
      const idx = HASH_TO_PIPELINE[window.location.hash];
      if (idx !== undefined) {
        setSelected(idx);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const current = pipelines[selected];

  return (
    <div className={`${styles.mapBody} ${shared.reveal}`}>
      <div className={styles.picker} role="group" aria-label="Pipelines">
        {pipelines.map((pipeline, index) => (
          <button
            key={pipeline.name}
            className={styles.pick}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <span className={styles.pickNum}>{String(index + 1).padStart(2, "0")}</span>
            <span className={styles.pickText}>
              <span className={styles.pickName}>{pipeline.name}</span>
              <span className={styles.pickSub}>{pipeline.subLabel}</span>
            </span>
          </button>
        ))}
      </div>

      <div className={styles.panel} aria-live="polite">
        <div key={selected} className={`${styles.panelHead} ${shared.swapIn}`}>
          <div className={styles.panelMetaRow}>
            <span className={shared.slate}>
              Pipeline {String(selected + 1).padStart(2, "0")} · {current.cadence}
            </span>
            {PIPELINE_ICONS[selected] ? (
              <StackIconRow ids={PIPELINE_ICONS[selected]} size={26} />
            ) : null}
          </div>
          <h3 className={styles.panelTitle}>{current.title}</h3>
          <p className={styles.panelSummary}>{current.summary}</p>
        </div>

        <ol className={`${styles.stages} ${shared.cascade}`}>
          {current.stages.map((stage, index) => {
            const gate = stage.tag === HUMAN_GATE_TAG;
            return (
              <li
                key={`${selected}-${stage.tag}`}
                className={`${styles.stage} ${gate ? styles.stageGate : ""}`}
              >
                <span
                  className={`${shared.slate} ${styles.stageTag} ${gate ? shared.eyebrowAccent : ""}`}
                >
                  {String(index + 1).padStart(2, "0")} · {stage.tag}
                </span>
                <span className={styles.stageLabel}>{stage.label}</span>
                <span className={styles.stageSub}>{stage.sub}</span>
                <span className={styles.stageDetail}>{stage.detail}</span>
              </li>
            );
          })}
        </ol>

        <div key={`boundary-${selected}`} className={`${styles.boundary} ${styles.boundaryIn} ${shared.swapIn}`}>
          <span className={`${shared.slate} ${shared.eyebrowAccent}`}>Human approval boundary</span>
          <p className={styles.boundaryRule}>{current.rule}</p>
        </div>
      </div>
    </div>
  );
}
