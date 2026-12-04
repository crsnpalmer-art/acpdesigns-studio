import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/ssr";
import type { CaseStudy } from "@/content/case-studies";
import { projects } from "@/content/projects";
import { AppIcon } from "../AppIcon";
import { MediaSlot } from "../MediaSlot";
import { SiteChrome } from "../SiteChrome";
import { StackIconRow } from "../systems/StackIcons";
import shared from "../screening.module.css";
import styles from "./CaseStudy.module.css";

const twoDigits = (value: number) => String(value).padStart(2, "0");

export default function CaseStudyPage({ study }: { study: CaseStudy }) {
  return (
    <SiteChrome current="work">
      <section className={styles.hero}>
        <div className={styles.heroMeta}>
          <nav className={`${shared.eyebrow} ${styles.crumbs} ${shared.enter}`} aria-label="Breadcrumb">
            <Link className={styles.crumbLink} href="/work">
              Work
            </Link>
            <span aria-hidden="true">/</span>
            <span>{study.category}</span>
            <span aria-hidden="true">/</span>
            <span className={styles.crumbCurrent} aria-current="page">
              {study.kind}
            </span>
          </nav>
          {study.stackIcons ? (
            <div className={`${shared.enter} ${shared.d1}`}>
              <StackIconRow ids={study.stackIcons} size={30} />
            </div>
          ) : null}
        </div>
        <div className={`${styles.titleRow} ${shared.enter} ${shared.d1}`}>
          {study.appIcon ? <AppIcon name={study.appIcon} size={76} /> : null}
          <h1 className={`${styles.title} ${study.title.length > 10 ? styles.titleLong : ""}`}>
            {study.title}
          </h1>
        </div>
        <div className={`${styles.heroRow} ${shared.enter} ${shared.d3}`}>
          <p className={`${shared.lead} ${styles.heroLead}`}>{study.intro}</p>
          <Link className={shared.btnPrimary} href={study.action.href}>
            {study.action.label}
            <ArrowRightIcon aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>

      <MediaSlot id={study.film} bleed className={shared.filmIn} />

      <section
        className={`${shared.stats} ${shared.revealEach}`}
        aria-label="At a glance"
        style={{ borderTop: 0 }}
      >
        {study.glance.map((item) => (
          <div key={item.label} className={shared.stat}>
            <span className={shared.slate}>{item.label}</span>
            <span className={shared.statValueSmall}>{item.value}</span>
          </div>
        ))}
      </section>

      {study.outcome ? (
        <section className={shared.section} id="outcome" aria-label="Problem, build, and result">
          <div className={`${styles.outcomeGrid} ${shared.revealEach}`}>
            <article className={styles.outcomeCard}>
              <span className={shared.slate}>01 · The problem</span>
              <p className={styles.outcomeBody}>{study.outcome.problem}</p>
            </article>
            <article className={styles.outcomeCard}>
              <span className={shared.slate}>02 · What I built</span>
              <p className={styles.outcomeBody}>{study.outcome.built}</p>
            </article>
            <article className={`${styles.outcomeCard} ${styles.outcomeResult}`}>
              <span className={`${shared.slate} ${shared.eyebrowAccent}`}>03 · The result</span>
              <p className={styles.outcomeBody}>{study.outcome.result}</p>
            </article>
          </div>
        </section>
      ) : null}

      <section className={`${shared.section} ${study.outcome ? shared.ruled : ""}`} id="loop">
        <div className={`${shared.sectionHead} ${shared.reveal}`}>
          <div className={shared.headStack}>
            <p className={shared.eyebrow}>{study.loop.eyebrow}</p>
            <h2 className={`${shared.h2} ${styles.loopHeading}`}>{study.loop.title}</h2>
          </div>
          <p className={`${shared.muted} ${styles.loopSummary}`}>{study.loop.summary}</p>
        </div>
        <ol className={`${styles.stages} ${shared.revealEach}`}>
          {study.loop.stages.map((stage, index) => (
            <li
              key={stage.label}
              className={`${styles.stage} ${stage.human ? styles.stageHuman : ""}`}
            >
              <span className={`${shared.slate} ${stage.human ? shared.eyebrowAccent : ""}`}>
                {twoDigits(index + 1)} · {stage.tag}
              </span>
              <h3 className={styles.stageLabel}>{stage.label}</h3>
              <span className={styles.stageSub}>{stage.sub}</span>
              <p className={styles.stageDetail}>{stage.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${styles.split} ${shared.ruled}`} id="tools">
        <div className={`${styles.toolsText} ${shared.reveal}`}>
          <div className={shared.headStack}>
            <p className={shared.eyebrow}>{study.tools.eyebrow}</p>
            <h2 className={`${shared.h2} ${styles.toolsHeading}`}>{study.tools.heading}</h2>
          </div>
          <dl>
            {study.tools.items.map((tool) => (
              <div key={tool.name} className={styles.tool}>
                <dt className={styles.toolName}>{tool.name.replace("->", "→")}</dt>
                <dd className={styles.toolDetail}>{tool.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <MediaSlot id={study.tools.slot} className={`${styles.toolsSlot} ${shared.reveal}`} />
      </section>

      <section className={`${styles.split} ${shared.ruled}`} id="my-part">
        <div className={`${styles.myPart} ${shared.reveal}`}>
          <p className={`${shared.eyebrow} ${shared.eyebrowAccent}`}>My part</p>
          <p className={styles.myPartQuote}>{study.myPart}</p>
        </div>
        <div className={`${styles.boundaries} ${shared.reveal}`}>
          <div className={shared.headStack}>
            <p className={shared.eyebrow}>{study.boundaries.eyebrow}</p>
            <h2 className={shared.h2Small}>{study.boundaries.heading}</h2>
          </div>
          <ol>
            {study.boundaries.items.map((rule, index) => (
              <li key={rule} className={styles.rule}>
                <span className={`${shared.slate} ${styles.ruleNumber}`}>
                  {twoDigits(index + 1)}
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${shared.section} ${shared.ruled}`} id="timeline">
        <div className={`${shared.headStack} ${shared.reveal}`}>
          <p className={shared.eyebrow}>{study.phases.eyebrow}</p>
          <h2 className={shared.h2}>{study.phases.heading}</h2>
        </div>
        <ol className={`${styles.phases} ${shared.reveal}`}>
          {study.phases.items.map((phase) => (
            <li key={phase.label} className={styles.phase}>
              <span className={styles.phaseLabel}>{phase.label}</span>
              <span className={styles.phaseDetail}>{phase.detail}</span>
            </li>
          ))}
        </ol>
      </section>

      {study.communities ? (
        <section className={`${shared.section} ${shared.ruled}`} id="communities">
          <div className={`${shared.sectionHead} ${shared.reveal}`}>
            <div className={shared.headStack}>
              <p className={shared.eyebrow}>{study.communities.eyebrow}</p>
              <h2 className={shared.h2}>{study.communities.heading}</h2>
            </div>
            <p className={`${shared.muted} ${shared.headAside}`}>{study.communities.note}</p>
          </div>
          <div className={`${styles.communities} ${shared.revealEach}`}>
            {study.communities.items.map((community) => (
              <figure key={community.name} className={styles.community}>
                <div className={styles.communityPhoto}>
                  <Image
                    className={styles.communityImage}
                    src={community.image}
                    alt={community.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>
                <figcaption className={styles.communityCaption}>
                  <span className={styles.communityName}>{community.name}</span>
                  <span className={styles.communityMeta}>{community.meta}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <nav className={styles.more} aria-label="More work">
        <Link className={`${shared.textLink} ${styles.moreLink} ${styles.moreBack}`} href="/work">
          <ArrowLeftIcon aria-hidden="true" size={16} />
          All {projects.length} projects
        </Link>
        <Link className={`${shared.textLink} ${styles.moreLink}`} href={study.next.href}>
          {study.next.label}
          <ArrowRightIcon aria-hidden="true" size={16} />
        </Link>
      </nav>
    </SiteChrome>
  );
}
