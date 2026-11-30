import styles from "./FieldManual.module.css";

const moments = [
  {
    when: "6:30 AM",
    title: "Vendor PDFs & Leasing HQ sync",
    detail: "Claude Duet builds 6 trade work-order PDFs (published to fixed Drive IDs via Apps Script) while Apps Script refreshes 1 · Leasing HQ.",
  },
  {
    when: "7:05 AM",
    title: "Rent roll & Lyra balances",
    detail: "Claude Duet reconciles AppFolio delinquency into Collections HQ and refreshes Lyra's live tenant balance feed.",
  },
  {
    when: "Morning",
    title: "Digests & Unit Turn Board",
    detail: "Occupancy, renewals, open maintenance, and turning-unit checklists land in one cloud digest across all 109 units.",
  },
  {
    when: "On demand",
    title: "Volley iMessage reply desk",
    detail: "Opens on the Mac, scans the last 30 days of texts, pins urgent work threads, and drafts safe replies with [CHECK] gates.",
  },
  {
    when: "Weekdays",
    title: "Inbox triage & Signing Watch",
    detail: "Claude Duet watches property inboxes and payment promises while Claude Desktop tracks unsigned leases and urgent work texts.",
  },
  {
    when: "All day",
    title: "Lyra answers 24/7 calls & SMS",
    detail: "Twilio + ElevenLabs handle leasing and maintenance intake, check live availability, book tours, and text back missed calls.",
  },
  {
    when: "Days 6, 11 & 16",
    title: "Hybrid collections approvals",
    detail: "Drafts property Gmail notices (with guarantor CCs) and stages native AppFolio Realm-X Plus SMS/note cards—all human-approved.",
  },
  {
    when: "Evening",
    title: "Lyra QA & Duet heartbeats",
    detail: "Calls and texts are reviewed against property rules, improvement notes are drafted, and every cloud run logs a heartbeat.",
  },
  {
    when: "Overnight",
    title: "Hermes tends memory & health",
    detail: "The studio Mac runs 14 local Hermes jobs for Cortex/planning-wiki curation, login checks, and weekly backups—keeping 33 failover clones ready.",
  },
  {
    when: "Weekly",
    title: "Scorecards, SEO & GBP checks",
    detail: "Friday collections scorecard, Monday delinquency & tenant directory refresh, plus vacancy-vs-listing and Google Business Profile checks.",
  },
] as const;

export default function DayTimeline() {
  return (
    <section id="day" className={styles.dayTimeline} aria-labelledby="day-title">
      <header className={styles.dayIntro}>
        <p className={styles.sectionLabel}>Around the clock</p>
        <h2 id="day-title">One day,<br />on the clock.</h2>
        <p className={styles.dayLead}>
          The same day, every day. The systems run the routine so a person only
          handles the judgment calls.
        </p>
      </header>
      <ol className={styles.dayTrack}>
        {moments.map((moment, index) => (
          <li key={`${moment.when}-${moment.title}`} className={styles.dayMoment}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <time>{moment.when}</time>
            <strong>{moment.title}</strong>
            <p>{moment.detail}</p>
          </li>
        ))}
      </ol>
      <p className={styles.dayNote}>
        Drawn from the real schedule, rounded to the rhythm of the day.
        A person still owns money, leases, and legal. Routine replies can send
        when they pass a checker.
      </p>
    </section>
  );
}
