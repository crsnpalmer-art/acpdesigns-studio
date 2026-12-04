import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import {
  fleetEvolution,
  guardrails,
  knowledge,
  offPage,
  requestPath,
  underTheHood,
} from "@/content/hermes-sections";
import { pipelines } from "@/content/pipelines";
import { MediaSlot } from "../MediaSlot";
import { SiteChrome } from "../SiteChrome";
import shared from "../screening.module.css";
import { PipelineMap } from "./PipelineMap";
import {
  StackIcon,
  StackIconRow,
  stackAppWall,
  type StackIconId,
} from "./StackIcons";
import styles from "./Systems.module.css";

const fleetIcons: Record<string, StackIconId[]> = {
  "claude-duet": ["claude", "appfolio", "gmail", "sheets"],
  bridges: ["claude", "appsscript", "drive", "apple"],
  hermes: ["hermes", "telegram", "obsidian"],
  "grok-bot": ["xai"],
};

const modelIcons: Record<string, StackIconId[]> = {
  claude: ["claude"],
  gemini: ["gemini"],
  codex: ["openai"],
  elevenlabs: ["elevenlabs"],
  cortex: ["obsidian", "markdown"],
};

const toolIcons: Record<string, StackIconId[]> = {
  Hermes: ["hermes", "telegram"],
  "Volley (macOS)": ["volley", "swift", "apple"],
  "Twilio & Cloudflare": ["twilio", "cloudflare"],
  "AppFolio + Realm-X": ["appfolio"],
  "Google Workspace & Apps Script": ["gmail", "sheets", "drive", "appsscript"],
  "Blender, Three.js & Figma": ["blender", "threejs", "figma"],
};

const stats = [
  { value: "109", label: "Rental units · 5 communities" },
  { value: "17+", label: "Cloud Duet workflows" },
  { value: "8", label: "Live connected pipelines" },
  { value: "24/7", label: "Voice & SMS intake" },
];

const index = [
  { href: "#map", label: "Every workflow, connected." },
  { href: "#fleet", label: "Fleet architecture" },
  { href: "#stack", label: "The apps & AI platforms we use." },
  { href: "#request-path", label: "How one request moves." },
  { href: "#guardrails", label: "A person still makes the calls that matter." },
  { href: "#knowledge", label: "A shared notebook, in plain text." },
  { href: "#off-page", label: "What stays off this page." },
];

const oldAnchors = ["workflows", "leasing-pipeline", "marketing-sites", "lyra-line", "volley"];

const section = `${shared.section} ${shared.ruled}`;

export default function SystemsPage() {
  const { models, tools } = underTheHood;

  return (
    <SiteChrome current="systems">
      <div className={styles.hero}>
        <p className={`${shared.eyebrow} ${shared.enter}`}>ACP Designs Studio / Systems</p>
        <h1 className={styles.heroTitle}>
          <span className={`${shared.line} ${shared.enter} ${shared.d1}`}>The work behind</span>{" "}
          <span className={`${shared.line} ${shared.enter} ${shared.d2}`}>the work.</span>
        </h1>
        <p className={`${shared.lead} ${styles.heroLead} ${shared.enter} ${shared.d3}`}>
          How our cloud Claude Duet jobs, local Hermes standby fleet, Lyra voice/SMS, Volley macOS
          app, leasing &amp; referral trackers, and property websites all fit together—and where a
          person stays in control.
        </p>
      </div>

      <section className={`${shared.stats} ${shared.revealEach}`} aria-label="By the numbers">
        {stats.map((stat) => (
          <div key={stat.label} className={shared.stat}>
            <span className={shared.statValue}>{stat.value}</span>
            <span className={shared.slate}>{stat.label}</span>
          </div>
        ))}
      </section>

      <nav className={styles.index} aria-label="On this page">
        <span className={shared.eyebrow}>On this page</span>
        <ol className={styles.indexList}>
          {index.map((item, i) => (
            <li key={item.href}>
              <a className={styles.indexLink} href={item.href}>
                <span className={styles.indexNum}>{String(i + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="map" className={`${shared.section} ${styles.mapSection}`}>
        {oldAnchors.map((id) => (
          <span key={id} id={id} className={styles.anchor} />
        ))}
        <div className={`${shared.sectionHead} ${shared.reveal}`}>
          <div className={shared.headStack}>
            <p className={shared.eyebrow}>
              Connected workflow architecture · {pipelines.length} live pipelines
            </p>
            <h2 className={`${shared.h2} ${styles.h2Map}`}>Every workflow, connected.</h2>
          </div>
          <p className={`${shared.muted} ${styles.asideMap}`}>
            Pick a pipeline to see its five stages. Each one routes through one shared memory layer
            and a human approval gate.
          </p>
        </div>
        <PipelineMap />
      </section>

      <MediaSlot id="HF-13" bleed className={shared.filmReveal} />

      <section id="fleet" className={shared.section}>
        <div className={`${shared.headStack} ${shared.reveal}`}>
          <p className={shared.eyebrow}>Fleet architecture</p>
          <h2 className={`${shared.h2} ${styles.h2Fleet}`}>
            Claude Duet, Apps Script, Hermes standby, and what we retired.
          </h2>
        </div>
        <div className={`${styles.layers} ${shared.revealEach}`}>
          {fleetEvolution.map((layer) => {
            const active = layer.status.startsWith("Active");
            const retired = layer.status.startsWith("Retired");
            return (
              <article key={layer.id} className={styles.layer}>
                <div className={styles.layerSide}>
                  <span
                    className={`${shared.slate} ${styles.status} ${active ? styles.statusActive : ""}`}
                  >
                    {active ? <span className={shared.dot} /> : null}
                    {layer.status}
                  </span>
                  <h3
                    className={`${styles.layerName} ${retired ? styles.layerNameRetired : ""}`}
                  >
                    {layer.name}
                  </h3>
                  <span className={styles.layerRole}>{layer.role}</span>
                  {fleetIcons[layer.id] ? (
                    <StackIconRow ids={fleetIcons[layer.id]} size={30} muted={retired} />
                  ) : null}
                </div>
                <div className={styles.layerMain}>
                  <p>{layer.summary}</p>
                  <ul className={styles.owns}>
                    {layer.owns.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className={styles.lesson}>
                    <span className={shared.slate}>Lesson · </span>
                    {layer.lesson}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="stack" className={section}>
        <div className={`${shared.sectionHead} ${shared.reveal}`}>
          <div className={shared.headStack}>
            <p className={shared.eyebrow}>
              Studio stack · {stackAppWall.length}{" "}applications &amp; platforms
            </p>
            <h2 className={shared.h2}>The apps &amp; AI platforms we use.</h2>
          </div>
          <p className={`${shared.muted} ${shared.headAside}`}>
            Every piece of software, AI model, and bridge working together behind the scenes.
          </p>
        </div>

        <ul className={`${styles.appWall} ${shared.revealEach}`} aria-label="Applications powering the studio">
          {stackAppWall.map((app) => (
            <li key={app.id} className={styles.appTile}>
              <StackIcon id={app.id} size={36} />
              <div className={styles.appTileMeta}>
                <span className={styles.appTileName}>{app.name}</span>
                <span className={styles.appTileGroup}>{app.group}</span>
              </div>
            </li>
          ))}
        </ul>

        <div className={`${styles.stackCols} ${shared.revealEach}`}>
          <dl className={styles.stackList}>
            {models.map((model) => (
              <div key={model.id} className={styles.stackRow}>
                <dt className={styles.stackTerm}>
                  <span className={styles.stackTitleGroup}>
                    {modelIcons[model.id] ? (
                      <StackIconRow ids={modelIcons[model.id]} size={28} />
                    ) : null}
                    <span className={styles.stackName}>{model.name}</span>
                  </span>
                  <span className={`${shared.slate} ${styles.stackRole}`}>{model.role}</span>
                </dt>
                <dd className={styles.stackBlurb}>{model.blurb}</dd>
              </div>
            ))}
          </dl>
          <dl className={styles.stackList}>
            {tools.map((tool) => (
              <div key={tool.name} className={styles.stackRow}>
                <dt className={styles.stackTerm}>
                  <span className={styles.stackTitleGroup}>
                    {toolIcons[tool.name] ? (
                      <StackIconRow ids={toolIcons[tool.name]} size={28} />
                    ) : null}
                    <span className={styles.stackName}>{tool.name}</span>
                  </span>
                  <span className={`${shared.slate} ${styles.stackRole}`}>{tool.category}</span>
                </dt>
                <dd className={styles.stackBlurb}>{tool.blurb}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="request-path" className={section}>
        <div className={`${shared.headStack} ${shared.reveal}`}>
          <p className={shared.eyebrow}>Step by step</p>
          <h2 className={shared.h2}>How one request moves.</h2>
        </div>
        <ol className={`${styles.steps} ${shared.revealEach}`}>
          {requestPath.map((step, i) => {
            const approval = step.id === "approval";
            return (
              <li
                key={step.id}
                className={`${styles.step} ${approval ? styles.stepApproval : ""}`}
              >
                <span className={`${shared.slate} ${approval ? shared.eyebrowAccent : ""}`}>
                  {String(i + 1).padStart(2, "0")} · {step.label}
                </span>
                <h3 className={styles.stepHeadline}>{step.headline}</h3>
                <p className={styles.stepBody}>{step.body}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section id="guardrails" className={`${styles.guardrails} ${shared.ruled}`}>
        <div className={`${styles.guardrailsHead} ${shared.reveal}`}>
          <p className={`${shared.eyebrow} ${shared.eyebrowAccent}`}>Human in the loop</p>
          <h2 className={`${shared.h2} ${styles.h2Narrow}`}>
            A person still makes the calls that matter.
          </h2>
        </div>
        <ol className={`${styles.rules} ${shared.revealEach}`}>
          {guardrails.map((rule, i) => (
            <li key={rule} className={styles.rule}>
              <span className={styles.ruleNum}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.ruleText}>{rule}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="knowledge" className={section}>
        <div className={`${shared.sectionHead} ${shared.reveal}`}>
          <div className={shared.headStack}>
            <p className={shared.eyebrow}>How it remembers</p>
            <h2 className={`${shared.h2} ${styles.h2Knowledge}`}>
              A shared notebook, in plain text.
            </h2>
          </div>
          <p className={`${shared.muted} ${styles.asideKnowledge}`}>{knowledge.plainEnglish}</p>
        </div>
        <div className={`${styles.knowGrid} ${shared.revealEach}`}>
          <MediaSlot id="HF-14" fill className={styles.knowSlot} />
          {knowledge.parts.map((part) => (
            <article key={part.title} className={styles.knowCard}>
              <span className={shared.slate}>{part.label}</span>
              <h3 className={shared.h3}>{part.title}</h3>
              <p className={styles.knowBody}>{part.body}</p>
              <ul className={styles.tags}>
                {part.bullets.map((bullet) => (
                  <li key={bullet} className={styles.tag}>
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className={`${styles.why} ${shared.revealEach}`}>
          {knowledge.why.map((item) => (
            <div key={item.title} className={styles.whyItem}>
              <h3 className={styles.whyTitle}>{item.title}</h3>
              <p className={styles.whyBody}>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="off-page" className={section}>
        <div className={`${shared.headStack} ${shared.reveal}`}>
          <p className={shared.eyebrow}>The boundary</p>
          <h2 className={shared.h2}>What stays off this page.</h2>
        </div>
        <div className={`${styles.offGrid} ${shared.revealEach}`}>
          {offPage.map((item) => (
            <div key={item.title} className={styles.offCard}>
              <h3 className={styles.whyTitle}>{item.title}</h3>
              <p className={styles.offBody}>{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="playbook" className={`${styles.playbook} ${shared.revealEach}`}>
        <div className={styles.playbookHead}>
          <p className={shared.eyebrow}>Build your own</p>
          <h2 className={shared.h2Small}>The playbook is for you.</h2>
        </div>
        <div className={styles.playbookActions}>
          <Link className={shared.btnPrimary} href="/systems/playbook">
            Quickstart
            <ArrowRightIcon size={16} aria-hidden="true" />
          </Link>
          <Link className={`${shared.btnGhost} ${styles.ghostNarrow}`} href="/systems/playbook/build">
            Build
          </Link>
          <Link className={`${shared.btnGhost} ${styles.ghostNarrow}`} href="/systems/playbook/costs">
            Costs
          </Link>
          <Link
            className={`${shared.btnGhost} ${styles.ghostNarrow}`}
            href="/systems/playbook/reference"
          >
            Reference
          </Link>
        </div>
      </section>
    </SiteChrome>
  );
}
