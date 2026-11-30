import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BookOpenTextIcon,
  FlowArrowIcon,
  GearSixIcon,
  GitBranchIcon,
  GlobeHemisphereWestIcon,
  HandPalmIcon,
  LockKeyIcon,
  PhoneCallIcon,
  TableIcon,
} from "@phosphor-icons/react/ssr";
import {
  fleetEvolution,
  guardrails,
  knowledge,
  leasingPipeline,
  lyra,
  marketingWebsites,
  offPage,
  requestPath,
  underTheHood,
  workflows,
} from "@/content/hermes-sections";
import styles from "./SystemsSections.module.css";

function SectionHead({
  id,
  eyebrow,
  title,
  lead,
  icon: Icon,
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  icon: React.ComponentType<{ "aria-hidden"?: boolean | "true" }>;
}) {
  return (
    <header className={styles.head}>
      <Icon aria-hidden="true" />
      <p>{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {lead && <span>{lead}</span>}
    </header>
  );
}

function Workflows() {
  return (
    <section id="workflows" className={styles.section} aria-labelledby="workflows-title">
      <SectionHead
        id="workflows-title"
        eyebrow="The automations"
        title="What the workflows actually do."
        lead="Six production pipelines spanning Lyra voice/SMS, leasing & referrals, cloud collections, vendor work orders, Volley messaging, and websites/SEO."
        icon={FlowArrowIcon}
      />
      <div className={`${styles.cards} ${styles.cardsThree}`}>
        {workflows.map((w) => (
          <article key={w.id} className={styles.card}>
            <h3>{w.label}</h3>
            <span>{w.summary}</span>
            <ol className={styles.chain} aria-label={`${w.label} steps`}>
              {w.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className={styles.human}>
              <b>My part</b>
              {w.human}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function SystemsSections() {
  return (
    <>
      <section id="tools" className={styles.section} aria-labelledby="tools-title">
        <SectionHead
          id="tools-title"
          eyebrow="Studio stack"
          title="The AI platforms we use."
          lead="We choose tools by the task, from building software and reviewing records to answering a call."
          icon={GearSixIcon}
        />
        <dl className={`${styles.toolGrid} ${styles.modelGrid}`}>
          {underTheHood.models.map((m) => (
            <div key={m.id}>
              <dt>
                <small>{m.role}</small>
                {m.name}
              </dt>
              <dd>{m.blurb}</dd>
            </div>
          ))}
        </dl>
        <dl className={styles.toolGrid}>
          {underTheHood.tools.map((t) => (
            <div key={t.name}>
              <dt>
                <small>{t.category}</small>
                {t.name}
              </dt>
              <dd>{t.blurb}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="fleet" className={styles.section} aria-labelledby="fleet-title">
        <SectionHead
          id="fleet-title"
          eyebrow="Fleet architecture"
          title="Claude Duet, Apps Script, Hermes standby, and what we retired."
          lead="How we split 17+ cloud property workflows, serverless Sheet/Drive bridges, 14 local Mac ops/wiki jobs with 33 failover clones, and why we retired Grok Bot."
          icon={GitBranchIcon}
        />
        <div className={styles.fleetGrid}>
          {fleetEvolution.map((layer) => (
            <article
              key={layer.id}
              className={`${styles.fleetCard} ${
                layer.status.startsWith("Retired") ? styles.fleetRetired : ""
              }`}
            >
              <div className={styles.fleetTop}>
                <p>{layer.role}</p>
                <em className={styles.fleetBadge}>{layer.status}</em>
              </div>
              <h3>{layer.name}</h3>
              <p className={styles.fleetSummary}>{layer.summary}</p>
              <ul className={styles.bullets}>
                {layer.owns.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className={styles.fleetLesson}>
                <b>Takeaway</b>
                {layer.lesson}
              </p>
            </article>
          ))}
        </div>
      </section>

      <Workflows />

      <section id="leasing-pipeline" className={styles.section} aria-labelledby="leasing-pipeline-title">
        <SectionHead
          id="leasing-pipeline-title"
          eyebrow="Leasing & renewals pipeline"
          title="Intake, referrals, application linking & Sheet trackers."
          lead={leasingPipeline.intro}
          icon={TableIcon}
        />
        <div className={styles.cards}>
          {leasingPipeline.pillars.map((pillar) => (
            <article key={pillar.title} className={styles.card}>
              <p>{pillar.eyebrow}</p>
              <h3>{pillar.title}</h3>
              <span>{pillar.body}</span>
              <ul className={styles.bullets} style={{ marginTop: "0.75rem" }}>
                {pillar.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="marketing-sites" className={styles.section} aria-labelledby="marketing-sites-title">
        <SectionHead
          id="marketing-sites-title"
          eyebrow="AppFolio websites & marketing"
          title="Five custom-themed property sites + rentpalmer.com."
          lead={marketingWebsites.intro}
          icon={GlobeHemisphereWestIcon}
        />
        <div className={`${styles.cards} ${styles.cardsThree}`}>
          {marketingWebsites.sites.map((site) => (
            <article key={site.name} className={styles.card}>
              <p>{site.platform}</p>
              <h3>{site.name}</h3>
              <strong>{site.lane}</strong>
              <span>{site.detail}</span>
              <p className={styles.human}>
                <a
                  href={site.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontWeight: 700 }}
                >
                  Visit live site <ArrowUpRightIcon aria-hidden="true" />
                </a>
              </p>
            </article>
          ))}
        </div>
        <dl className={styles.defs} style={{ marginTop: "2rem" }}>
          {marketingWebsites.strategy.map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="request-path" className={styles.section} aria-labelledby="request-path-title">
        <SectionHead
          id="request-path-title"
          eyebrow="Step by step"
          title="How one request moves."
          lead="A typical request moves from intake through verification, review, and a record of what happened."
          icon={FlowArrowIcon}
        />
        <ol className={styles.path}>
          {requestPath.map((step, i) => (
            <li key={step.id}>
              <em>{String(i + 1).padStart(2, "0")} · {step.label}</em>
              <strong>{step.headline}</strong>
              <span>{step.body}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="lyra-line" className={styles.section} aria-labelledby="lyra-line-title">
        <SectionHead
          id="lyra-line-title"
          eyebrow="Lyra"
          title="Lyra answers the leasing line."
          lead={lyra.intro}
          icon={PhoneCallIcon}
        />
        <div className={styles.split}>
          <div>
            <p className={styles.label}>What she can do</p>
            <dl className={styles.defs}>
              {lyra.tools.map((t) => (
                <div key={t.name}>
                  <dt>{t.name}</dt>
                  <dd>{t.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className={styles.label}>Where people stay in</p>
            <ul className={styles.bullets}>
              {lyra.boundaries.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p className={styles.label}>How it rolled out</p>
            <dl className={styles.defs}>
              {lyra.phases.map((p) => (
                <div key={p.label}>
                  <dt>{p.label}</dt>
                  <dd>{p.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="guardrails" className={styles.section} aria-labelledby="guardrails-title">
        <SectionHead
          id="guardrails-title"
          eyebrow="Human in the loop"
          title="A person still makes the calls that matter."
          icon={HandPalmIcon}
        />
        <ol className={styles.numbered}>
          {guardrails.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ol>
      </section>

      <section id="knowledge" className={styles.section} aria-labelledby="knowledge-title">
        <SectionHead
          id="knowledge-title"
          eyebrow="How it remembers"
          title="A shared notebook, in plain text."
          lead={knowledge.plainEnglish}
          icon={BookOpenTextIcon}
        />
        <div className={styles.cards}>
          {knowledge.parts.map((part) => (
            <article key={part.title} className={styles.card}>
              <p>{part.label}</p>
              <h3>{part.title}</h3>
              <span>{part.body}</span>
              <ul className={styles.chips}>
                {part.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <dl className={styles.defs}>
          {knowledge.why.map((w) => (
            <div key={w.title}>
              <dt>{w.title}</dt>
              <dd>{w.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="off-page" className={styles.section} aria-labelledby="off-page-title">
        <SectionHead
          id="off-page-title"
          eyebrow="The boundary"
          title="What stays off this page."
          lead="The public examples use summaries and omit private records."
          icon={LockKeyIcon}
        />
        <dl className={styles.toolGrid}>
          {offPage.map((o) => (
            <div key={o.title}>
              <dt>{o.title}</dt>
              <dd>{o.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="playbook" className={styles.section} aria-labelledby="playbook-title">
        <SectionHead
          id="playbook-title"
          eyebrow="Build your own"
          title="The playbook is for you."
          lead="Follow the Playbook to build one workflow with your own tools, then expand it as you learn."
          icon={BookOpenTextIcon}
        />
        <ul className={styles.links}>
          {[
            ["/systems/playbook", "Start", "What you're building, plus a 30-minute quickstart."],
            ["/systems/playbook/build", "Build", "The pattern, the stack, and copy-ready prompts."],
            ["/systems/playbook/costs", "Costs", "What it costs, the time it saves, and whether it's for you."],
            ["/systems/playbook/reference", "Reference", "FAQ, glossary, and what broke along the way."],
          ].map(([href, label, detail]) => (
            <li key={href}>
              <a href={href}>
                <strong>
                  {label} <ArrowRightIcon aria-hidden="true" />
                </strong>
                <span>{detail}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
