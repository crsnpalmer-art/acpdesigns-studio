import type { Metadata } from "next";
import { SiteChrome } from "@/components/screening/SiteChrome";
import Playbook, { Section } from "@/components/screening/playbook/Playbook";

export const metadata: Metadata = {
  title: "Privacy | ACP Designs Studio",
  description:
    "How ACP Designs Studio handles website analytics, contact messages, and Google Workspace data used by the ACP Designs Studio Workspace integration.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy | ACP Designs Studio",
    description:
      "How ACP Designs Studio handles website analytics, contact messages, and Google Workspace integration data.",
    url: "/privacy",
    siteName: "ACP Designs Studio",
    type: "article",
  },
};

const websiteMeasurements = [
  "The page or route visited and the site that referred the visit.",
  "General browser, device, operating-system, and country-level information.",
  "Anonymous performance measurements such as page speed and Core Web Vitals.",
];

const workspaceDataTypes = [
  "Google account identity and the authorized email address.",
  "Gmail message details (sender, recipient, date, labels, unread status, message ID) and subjects/bodies when needed to sort property or operations mail.",
  "Draft or sent-message data only when Carson explicitly approves a send workflow.",
  "Google Sheets, Drive, Docs, and Calendar data needed for property trackers, lease boards, and daily scheduling.",
];

const workspaceUses = [
  "Sync property-management trackers, lease boards, and resident directories in Google Sheets and Drive.",
  "Check authorized inboxes for operations mail and route summaries to Carson's private Hermes review workspace.",
  "Prepare reply drafts or reminders that Carson can approve, edit, or skip.",
  "Detect expired or revoked Google access so Carson can reconnect the affected account.",
];

function PolicyList({ items }: { items: readonly string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  return (
    <SiteChrome current="home">
      <Playbook
        back={{ href: "/", label: "Home" }}
        eyebrow="Privacy"
        meta="Last updated: December 3, 2026"
        title="Privacy and data use"
        lead={
          <p>
            ACP Designs Studio is a public portfolio. It has no user accounts,
            payment forms, or resident-information forms.
          </p>
        }
      >
        <Section label="This website" title="A small, privacy-minded measurement setup">
          <p>
            This site uses Vercel Web Analytics and Speed Insights to understand
            which pages are useful and whether the site performs well. Vercel
            describes Web Analytics as anonymous and cookie-free, and Speed
            Insights as anonymous performance measurement that is not tied to an
            individual visitor or IP address.
          </p>
          <PolicyList items={websiteMeasurements} />
          <p>
            Read Vercel&apos;s separate privacy notes for{" "}
            <a href="https://vercel.com/docs/analytics/privacy-policy">Web Analytics</a>{" "}
            and{" "}
            <a href="https://vercel.com/docs/speed-insights/privacy-policy">Speed Insights</a>.
          </p>
          <h3>Contact and outside links</h3>
          <p>
            The contact link opens your email app. If you send a message, your
            email provider and Carson&apos;s provider handle it under their own
            policies. Links to property websites, app stores, and other projects
            lead to separate services with their own privacy practices.
          </p>
        </Section>

        <Section label="Private Google Workspace integration" title="ACP Designs Studio Workspace">
          <p>
            This URL is also the privacy policy for the Google OAuth app named
            ACP Designs Studio Workspace (formerly OpenClaw Gmail Connect). It
            runs inside Carson&apos;s private Hermes operations setup.
          </p>

          <h3>What the integration does</h3>
          <p>
            The integration uses Google OAuth on Carson&apos;s private devices.
            It syncs authorized Google Sheets, Drive, Docs, and Calendar data
            for property operations, checks authorized Gmail inboxes when
            enabled, routes summaries to a private review workspace, and
            supports approval-based reply drafts.
          </p>

          <h3>Google user data accessed</h3>
          <PolicyList items={workspaceDataTypes} />

          <h3>How Google Workspace data is used</h3>
          <PolicyList items={workspaceUses} />

          <h3>Storage, sharing, and human approval</h3>
          <p>
            OAuth tokens, sync state, and operations logs are kept on
            Carson&apos;s private devices and local credential stores. Sender
            and subject summaries may be posted to Carson&apos;s private Hermes
            and Telegram review workspace. Google user data is never sold, used
            for ads, or shared for unrelated marketing.
          </p>
          <p>
            The integration may prepare drafts. It sends only through workflows
            Carson has approved: routine leasing replies that pass an automatic
            checker, and drafts he approves one by one. Messages about money,
            leases, or legal matters always wait for him.
          </p>

          <h3>Retention and access removal</h3>
          <p>
            Data is kept only as long as needed for property operations,
            troubleshooting, and an audit history. Local logs can be removed at
            any time.
          </p>
          <p>
            To remove Google access, open{" "}
            <a href="https://myaccount.google.com/permissions">
              Google Account third-party access
            </a>{" "}
            and remove ACP Designs Studio Workspace. Carson can also remove the
            local credentials from his devices.
          </p>

          <h3>Contact</h3>
          <p>
            Questions about this policy or the Google Workspace integration can
            be sent to{" "}
            <a href="mailto:crsnpalmer@gmail.com">crsnpalmer@gmail.com</a>.
          </p>
        </Section>
      </Playbook>
    </SiteChrome>
  );
}
