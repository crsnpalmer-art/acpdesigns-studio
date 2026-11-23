import type { Metadata } from "next";
import Link from "next/link";
import FieldManualChrome from "@/components/field-manual/FieldManualChrome";
import Playbook, {
  Callout,
  Card,
  Cards,
  Checklist,
  Code,
  Download,
  Flow,
  Lead,
  Section,
} from "@/components/field-manual/Playbook";

const description =
  "The teaching version of Carson's AI setup: the idea in plain English, a 30-minute quickstart, a starter pack, and a notebook template you can copy.";

export const metadata: Metadata = {
  title: "Playbook: Start | ACP Designs Studio",
  description,
  alternates: {
    canonical: "/systems/playbook",
  },
  openGraph: {
    title: "Playbook: Start | ACP Designs Studio",
    description,
    url: "/systems/playbook",
    siteName: "ACP Designs Studio",
    type: "article",
  },
};

const scriptSource = `#!/usr/bin/env python3
import os, json
from urllib import request as http

ANTHROPIC_KEY = os.environ["ANTHROPIC_API_KEY"]
TG_TOKEN      = os.environ["TG_BOT_TOKEN"]
TG_CHAT_ID    = os.environ["TG_CHAT_ID"]

# --- 1. Ask Claude to organize the notes you supply
notes = os.environ["BRIEF_NOTES"]
prompt = "Turn these notes into a short action list. Only use the notes.\\n" + notes

req = http.Request(
    "https://api.anthropic.com/v1/messages",
    data=json.dumps({
        "model": os.environ.get("CLAUDE_MODEL", "claude-haiku-5-5"),
        "max_tokens": 600,
        "messages": [{"role": "user", "content": prompt}],
    }).encode(),
    headers={
        "x-api-key": ANTHROPIC_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
    },
)
with http.urlopen(req, timeout=60) as response:
    data = json.loads(response.read())
text = data["content"][0]["text"]

# --- 2. Send it to Telegram
send_request = http.Request(
    f"https://api.telegram.org/bot{TG_TOKEN}/sendMessage",
    data=json.dumps({
        "chat_id": int(TG_CHAT_ID),
        "text": "Morning brief\\n" + text,
    }).encode(),
    headers={"content-type": "application/json"},
)
with http.urlopen(send_request, timeout=60):
    pass
print("sent.")`;

const testCommand = `set -a
source ~/.morning-brief.env
set +a
python3 ~/morning-brief.py`;

const envExample = `ANTHROPIC_API_KEY=your_api_key
TG_BOT_TOKEN=your_bot_token
TG_CHAT_ID=your_chat_id
BRIEF_NOTES='Call the supplier. Review two open work orders.'
# CLAUDE_MODEL=claude-haiku-5-5`;

const cronLine = `0 8 * * * /bin/sh -c 'set -a; . "$HOME/.morning-brief.env"; set +a; /usr/bin/python3 "$HOME/morning-brief.py"' >> /tmp/morning-brief.log 2>&1`;

export default function PlaybookStartPage() {
  return (
    <FieldManualChrome
      page="playbook"
      skipHref="#playbook-content"
      skipLabel="Skip to the playbook"
    >
      <Playbook
        current="start"
        eyebrow="Playbook / Start"
        title="Build your first workflow."
        lead={
          <p>
            Start with one job you repeat. Give it an owner, a reliable source, a review step, and a record of what
            happened. Then use the quickstart to turn a short list of notes into a brief in Telegram.
          </p>
        }
      >
        <Section label="Plan your first build" title="Choose a workflow worth repeating.">
          <Cards columns={3}>
            <Card title={<Link href="/systems/playbook/costs#honest">Is it a fit?</Link>}>
              <p>Look for recurring work with a clear owner and a result you can check.</p>
            </Card>
            <Card title={<Link href="/systems/playbook/costs">What will it cost?</Link>}>
              <p>Estimate tool usage and the time it will take to review and maintain.</p>
            </Card>
            <Card title={<Link href="/systems/playbook/build">How should it work?</Link>}>
              <p>Map what comes in, which source to check, and what a person needs to approve.</p>
            </Card>
          </Cards>
        </Section>

        <Section id="start" label="The whole idea" title="Seven simple jobs.">
          <Cards>
            <Card marker="1" title="Catch the work">
              <p>A call, email, form, task, report, or question comes in.</p>
              <p>
                <strong>Example:</strong>{" "}A resident calls about a leak. A prospect asks for a tour. An owner asks for
                numbers.
              </p>
            </Card>
            <Card marker="2" title="Send it to the right place">
              <p>
                One AI acts like the front desk. It decides who should handle the work: leasing, maintenance,
                collections, bookkeeping, or you.
              </p>
            </Card>
            <Card marker="3" title="Use the right helper">
              <p>
                AI is good at reading, writing, summarizing, sorting, and checking. It does the legwork. It does
                not get the final say on anything risky.
              </p>
            </Card>
            <Card marker="4" title="Look in the real records">
              <p>
                The system checks where the facts actually live: your property software for residents and work
                orders, your inbox for email, your spreadsheets for lists. It does not guess.
              </p>
            </Card>
            <Card marker="5" title="Make a draft or task">
              <p>
                The system prepares the next step for you: a call summary, a repair note, a follow-up email, a
                weekly money report.
              </p>
            </Card>
            <Card marker="6" title="Ask a human before risky action">
              <p>
                If it affects a resident, owner, vendor, money, legal status, private data, or a public message, a
                person must approve it.
              </p>
            </Card>
            <Card marker="7" title="Write down what happened">
              <p>
                Every result is saved in a shared notebook. That is how the system gets better next time without
                guessing.
              </p>
            </Card>
          </Cards>
        </Section>

        <Section label="The tiny first version" title="Start with one workflow.">
          <Lead>Do not copy the whole setup on day one. Build one tiny loop first.</Lead>
          <Cards>
            <Card title="Good first workflow">
              <p>
                Pick one thing you already repeat every week: following up with leads, sorting the day&apos;s
                repair requests, checking who is late on rent, or preparing an owner update.
              </p>
            </Card>
            <Card title="First safe rule">
              <p>
                Let the system read, sort, summarize, and draft. Do not let it send, pay, delete, or change your
                records until a person says yes.
              </p>
            </Card>
          </Cards>
          <Callout>
            <p>
              <strong>The short version:</strong>{" "}the AI can fill out the worksheet, but a trusted person signs it
              before it leaves the room.
            </p>
          </Callout>
        </Section>

        <Section label="What to copy" title="Six pieces to copy.">
          <Cards columns={3}>
            <Card marker="01" title="Inputs">
              <p>
                Where work comes in: phone calls, email, texts, forms, your calendar, your property software, and
                things you ask for directly.
              </p>
            </Card>
            <Card marker="02" title="Lanes">
              <p>A lane is one area of responsibility with one owner, like leasing or maintenance. It says who handles the work and when to hand it to a person.</p>
            </Card>
            <Card marker="03" title="Schedules">
              <p>
                Jobs that run on a rhythm without being asked: a daily check, a weekly report, a monthly review.
              </p>
            </Card>
            <Card marker="04" title="Guardrails">
              <p>
                Rules that stop the automation from acting on its own: practice runs, a record of every action,
                a word you type to approve, and a way to undo.
              </p>
            </Card>
            <Card marker="05" title="Memory">
              <p>
                The system writes down what it learned, what went wrong, and what works, so the same mistake is
                not made twice.
              </p>
            </Card>
            <Card marker="06" title="A daily summary">
              <p>
                One short message that shows what happened, what is stuck, what needs your approval, and what
                changed since yesterday.
              </p>
            </Card>
          </Cards>
        </Section>

        <Section label="What you need" title="Five kinds of tools, not a shopping list.">
          <Lead>
            Carson&apos;s setup uses a long list of software. You do not need his list. You need one of each of these:
          </Lead>
          <Flow
            rows={[
              ["An AI", "Something to read, write, and summarize. Claude and ChatGPT both work."],
              ["A place to talk to it", "A chat app where it can message you and you can answer. Carson uses Telegram."],
              ["Your records", "The software you already run the business on: property software, email, spreadsheets."],
              ["A schedule", "Something that starts a job at a set time. Every computer has one built in."],
              ["A notebook", "A folder of plain notes the AI reads before it works and writes in when it finishes."],
            ]}
          />
        </Section>

        <Section id="quickstart" label="30-minute quickstart" title="One real automation, running every morning.">
          <Lead>
            Take a few sample notes and have Claude turn them into an action list. The script sends the brief to
            your Telegram bot. Once you see it arrive, schedule it for 8 AM.
          </Lead>
          <Cards>
            <Card title="What to put in the notes">
              <p>Try a supplier follow-up, two open work orders, or a reminder to check a lease date. Use sample details for the first run.</p>
            </Card>
            <Card title="What to add later">
              <p>Connect one approved source and add a review step before using the output to draft replies or change records.</p>
            </Card>
          </Cards>
        </Section>

        <Section label="Step 1 · 5 minutes" title="Get a key for the AI.">
          <p>
            Sign up at <code>console.anthropic.com</code>{" "}(Anthropic makes Claude). Set up API billing and create an
            API key, which is a private password that lets your script use the AI, and save it somewhere safe (a
            password manager, not a notes app).
          </p>
          <Callout>
            <p>
              <strong>Choosing a model.</strong> The example uses Claude Haiku. Use <code>CLAUDE_MODEL</code> to choose an available model ID from the <a href="https://platform.claude.com/docs/en/models/overview">Claude API model list</a>.
            </p>
          </Callout>
        </Section>

        <Section label="Step 2 · 5 minutes" title="Make a chat bot to message you.">
          <Checklist
            items={[
              <>
                Open Telegram, search for <code>@BotFather</code>, start a chat.
              </>,
              <>
                Send <code>/newbot</code>. Pick a name and a username (must end in <code>bot</code>).
              </>,
              <>
                BotFather sends you a token, the bot&apos;s private password. It looks like <code>123456:ABC...</code>. Save it.
              </>,
              <>Open a chat with your new bot and send any message (&ldquo;hi&rdquo;). This activates it.</>,
              <>
                Visit <code>https://api.telegram.org/bot&lt;YOUR_TOKEN&gt;/getUpdates</code>{" "}{" "}in your browser and find
                the number after <code>chat.id</code>. That number is your chat&apos;s address.
              </>,
            ]}
          />
        </Section>

        <Section label="Step 3 · 15 minutes" title="Save the script.">
          <p>
            Save this as <code>~/morning-brief.py</code>. It asks the AI for a summary, then sends the answer to your
            chat. It is about 40 lines, and you do not need to understand every one. (The copy in the starter pack
            does the same thing with more safety checks.)
          </p>
          <Code label="morning-brief.py">{scriptSource}</Code>
          <Callout>
            <p>
              <strong>Let your computer run it:</strong> <code>chmod +x ~/morning-brief.py</code>
            </p>
            <p>
              Save the settings in <code>~/.morning-brief.env</code>, then restrict access with <code>chmod 600 ~/.morning-brief.env</code>.
            </p>
            <Code label="Private settings template">{envExample}</Code>
            <Code label="Test command">{testCommand}</Code>
            <p>If you see &ldquo;sent.&rdquo; and a message arrives on your phone, it works.</p>
          </Callout>
        </Section>

        <Section label="Step 4 · 5 minutes" title="Schedule it for 8 AM tomorrow.">
          <p>
            On Mac or Linux, type <code>crontab -e</code>{" "}in Terminal. That opens your computer&apos;s built-in list of
            scheduled jobs. Add this one line (use the full path to your script):
          </p>
          <Code label="Crontab line">{cronLine}</Code>
          <p>
            While the computer is awake at 8 AM, cron runs the script with the saved notes. Check <code>/tmp/morning-brief.log</code> for errors.
          </p>
          <Callout>
            <p>
              <strong>That&apos;s it.</strong>{" "}You now have something useful arriving on a schedule, in a place you
              actually look. The rest of the playbook is the same idea repeated: more things to read, more jobs, more
              approvals, and a notebook that remembers.
            </p>
          </Callout>
        </Section>

        <Section label="Step 5 · ongoing" title="What to do next.">
          <Cards>
            <Card marker="1" title="Read your morning brief for a week.">
              <p>
                Notice what&apos;s useful and what&apos;s noise. Change the instructions in your script. The system gets better
                when you ask better questions, not when you add more tools.
              </p>
            </Card>
            <Card marker="2" title="Teach it to wait for your yes.">
              <p>
                Right now the bot only sends. Next, make it listen. When you reply &ldquo;APPROVE 1,&rdquo; it
                does the follow-up: drafts a reply, saves a note, books a tour. This is the approval step Carson
                uses everywhere.
              </p>
            </Card>
            <Card marker="3" title="Add a second automation.">
              <p>
                Pick another recurring thing — following up with leads, checking in with vendors, a weekly money
                report. Copy the script, change the instructions, schedule it for a different time.
              </p>
            </Card>
            <Card marker="4" title="Get organized when it gets messy.">
              <p>
                Once you have four or five scripts that need to share information, it is time for the fuller
                setup on the Build page. Not before.
              </p>
            </Card>
          </Cards>
        </Section>

        <Section id="starter-pack" label="Skip the blank page" title="Starter pack: everything for night one.">
          <Lead>
            Most people stall the first time they sit down to build, because the blank page is the hardest part. The
            starter pack is a download with the finished script from the quickstart, step-by-step setup notes, and
            the scheduling lines ready to paste.
          </Lead>
          <Cards>
            <Card title="What's in the zip">
              <p>
                <code>morning-brief.py</code>{" "}— the finished script. It sends a daily AI summary to your phone.
              </p>
              <p>
                <code>README.md</code>{" "}— what each file is and the order to use them.
              </p>
              <p>
                <code>setup-telegram-bot.md</code>{" "}— a 5-minute walkthrough for setting up the chat bot.
              </p>
              <p>
                <code>.env.example</code>{" "}— a template for your credentials, sample notes, and model choice.
              </p>
              <p>
                <code>crontab.example</code>{" "}— the one line that schedules it for 8 AM every day.
              </p>
              <p>
                <code>com.you.morning-brief.plist.example</code>{" "}— the same schedule in the Mac&apos;s own format, if you prefer.
              </p>
              <p>
                <code>expand-recipes.md</code>{" "}— three more automations to try once the first one works.
              </p>
            </Card>
            <Card title="How to use it">
              <ol>
                <li>Download the zip below. Unzip it somewhere.</li>
                <li>
                  Open <code>setup-telegram-bot.md</code>{" "}and follow it to set up your chat bot. (5 min)
                </li>
                <li>
                  Set up billing and create an API key at <code>console.anthropic.com</code>.
                </li>
                <li>
                  Copy <code>.env.example</code>{" "}to <code>.env</code>, fill in your settings and sample notes.
                </li>
                <li>
                  Test: <code>set -a; source .env; set +a; python3 morning-brief.py</code>
                </li>
                <li>Schedule it using either of the two schedule files. Done.</li>
              </ol>
              <Download href="/downloads/workflow-starter-pack.zip">Download starter pack (zip)</Download>
            </Card>
          </Cards>
          <Callout>
            <p>
              <strong>The starter pack handles night one.</strong>{" "}The notebook template (below) handles month one and
              beyond. Together they cover the two hardest moments: the blank page on day one, and the &ldquo;where do I
              write this down?&rdquo; problem on day thirty.
            </p>
          </Callout>
        </Section>

        <Section label="The level-up" title="Start your own notebook.">
          <Lead>
            The most valuable thing in Carson&apos;s whole setup is a shared notebook: a folder of plain text notes
            that holds what the system has learned, which every AI reads before it works. To save you from
            designing one from scratch, here is a starter notebook laid out the way his is.
          </Lead>
          <Cards>
            <Card title="What's in the notebook template">
              <p>
                <code>projects/</code>{" "}— one page for each project you are tracking: where it stands, what
                was decided, what could go wrong, and what is next.
              </p>
              <p>
                <code>playbooks/</code>{" "}— step-by-step guides for things that keep coming up (&ldquo;when X
                happens, do these steps&rdquo;).
              </p>
              <p>
                <code>plans/</code>{" "}— dated plan documents for specific work.
              </p>
              <p>
                <code>summary.md</code>, <code>index.md</code>, <code>log.md</code>{" "}— a summary, a table of contents,
                and a running diary.
              </p>
              <p>
                <code>CLAUDE.md</code>{" "}— instructions that tell an AI assistant how to use the notebook.
              </p>
              <p>
                <code>_template.*.md</code>{" "}— blank pages to copy and fill in.
              </p>
            </Card>
            <Card title="How to use it">
              <ol>
                <li>
                  Download the zip below. Unzip it somewhere — your <code>Documents</code>{" "}folder is fine.
                </li>
                <li>
                  Install{" "}
                  <a href="https://obsidian.md/" target="_blank" rel="noreferrer">
                    Obsidian
                  </a>{" "}
                  (a free notes app) and open the folder.
                </li>
                <li>
                  Optional: if you know Git, run <code>git init</code>{" "}in the folder to keep a history of changes.
                </li>
                <li>
                  Read <code>CLAUDE.md</code>{" "}and <code>README.md</code>{" "}first. They explain how the notebook is laid out.
                </li>
                <li>
                  Copy <code>_template.project.md</code>{" "}to <code>projects/&lt;your-thing&gt;.md</code>. Start writing.
                </li>
              </ol>
              <Download href="/downloads/workflow-vault-template.zip">Download notebook template (zip)</Download>
            </Card>
          </Cards>
          <Callout>
            <p>
              <strong>Why bother:</strong>{" "}the notebook is what makes the system get better over time.
              Without it, the AI starts from zero every time. With it, decisions stick, lessons add up, and you stop
              answering the same question every week.
            </p>
          </Callout>
        </Section>

        <Section label="If you share yours" title="Explain how it works, not what is inside." tone="dark">
          <p>
            If you ever write about your own setup, never publish passwords or keys, resident or customer records,
            phone numbers, or exact schedules. Show how the system thinks. Keep the private details private.
          </p>
        </Section>
      </Playbook>
    </FieldManualChrome>
  );
}
