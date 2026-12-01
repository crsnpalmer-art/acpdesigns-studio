import Image from "next/image";
import { ArrowRightIcon, CheckCircleIcon } from "@phosphor-icons/react/ssr";
import { SiteChrome } from "../SiteChrome";
import shared from "../screening.module.css";
import styles from "./About.module.css";

const beliefs = [
  "Human approval is the foundation.",
  "Useful beats clever.",
  "Document the process, then improve it.",
  "Measure what matters, then do better.",
];

const process = [
  ["01", "Observe", "Start in the real workflow."],
  ["02", "Clarify", "Find the friction and the handoff."],
  ["03", "Build", "Ship the smallest useful system."],
  ["04", "Prove", "Test it where the work happens."],
  ["05", "Improve", "Document, automate, and refine."],
];

const signals = [
  {
    number: "Signal 01",
    title: "Meet people where they already are.",
    detail: "Phone, email, text, forms, and handwritten notes can all be good inputs.",
  },
  {
    number: "Signal 02",
    title: "Make the handoff visible.",
    detail: "A system earns trust when everyone can see what happens next.",
  },
  {
    number: "Signal 03",
    title: "Keep judgment in the loop.",
    detail: "Automation prepares the work. A person owns the decision.",
    accent: true,
  },
];

export default function AboutPage() {
  return (
    <SiteChrome current="about">
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={`${shared.eyebrow} ${shared.enter}`}>What I&rsquo;ve learned</p>
          <h1 className={`${styles.h1} ${shared.enter} ${shared.d1}`}>I build systems that respect people and reality.</h1>
          <p className={`${shared.lead} ${styles.heroLead} ${shared.enter} ${shared.d3}`}>
            Real property is people work. Technology should make it lighter, clearer, and more
            accountable—not hide it behind another screen.
          </p>
          <ul className={`${styles.beliefs} ${shared.enter} ${shared.d4}`}>
            {beliefs.map((belief) => (
              <li key={belief} className={styles.belief}>
                <CheckCircleIcon className={styles.beliefIcon} aria-hidden="true" size={18} />
                <span>{belief}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={`${styles.art} ${shared.enter} ${shared.d3}`}>
          <Image
            className={styles.artImage}
            src="/editorial/tuscaloosa-water-tower-blueprint.png"
            width={1024}
            height={1024}
            sizes="(max-width: 800px) 80vw, 34vw"
            alt="Blueprint-style drawing of the Tuscaloosa water tower"
          />
        </div>
      </section>

      <section className={`${shared.section} ${shared.ruled}`} aria-labelledby="how-title">
        <div className={`${shared.headStack} ${shared.reveal}`}>
          <p className={shared.eyebrow}>How I work</p>
          <h2 id="how-title" className={shared.h2}>
            Field-tested. Iterate. Ship. Repeat.
          </h2>
        </div>
        <ol className={`${styles.steps} ${shared.reveal}`}>
          {process.map(([number, title, detail]) => (
            <li key={number} className={styles.step}>
              <span className={shared.slate}>{number}</span>
              <span className={styles.stepTitle}>{title}</span>
              <span className={shared.muted}>{detail}</span>
            </li>
          ))}
        </ol>
      </section>

      <section
        className={`${shared.section} ${shared.ruled}`}
        aria-labelledby="principles-title"
      >
        <div className={`${shared.headStack} ${shared.reveal}`}>
          <p className={shared.eyebrow}>The operating principles</p>
          <h2 id="principles-title" className={shared.h2}>
            Three signals I keep in every build.
          </h2>
        </div>
        <div className={`${styles.signals} ${shared.revealEach}`}>
          {signals.map((signal) => (
            <article
              key={signal.number}
              className={`${styles.signal} ${signal.accent ? styles.signalAccent : ""}`}
            >
              <span
                className={`${shared.slate} ${signal.accent ? shared.eyebrowAccent : ""}`}
              >
                {signal.number}
              </span>
              <h3 className={styles.signalTitle}>{signal.title}</h3>
              <p className={shared.muted}>{signal.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.contact} ${shared.ruled} ${shared.revealEach}`}>
        <div className={styles.contactCopy}>
          <p className={shared.eyebrow}>Tell me about your work</p>
          <p className={styles.contactStatement}>Let&rsquo;s build something useful together.</p>
        </div>
        <a className={shared.btnPrimary} href="mailto:crsnpalmer@gmail.com">
          Start a conversation
          <ArrowRightIcon aria-hidden="true" size={16} />
        </a>
      </section>
    </SiteChrome>
  );
}
