import { useMemo, useState, type ReactNode } from "react";

const ART = "/landing-pages/meng-to-sketchbook";

export const EMAIL = "ankit_998877@yahoo.com";

export type SectionId = "works" | "about" | "contact";

export type FrameData = {
  id: string;
  label: string;
  title: string;
  summary: string;
  tags?: string[];
  width: number;
  height: number;
  cue?: string;
  image?: string;
  content?: ReactNode;
};

const services = [
  ["OSS audits & clearance", "Protex · Hub · FOSSology"],
  ["License remediation", "GPL · MIT · Apache-2.0"],
  ["Python automation", "Parsers · SBOM · dashboards"],
  ["AI-assisted review", "Triage · notices · plain language"],
  ["Web development", "Reports and internal tools"],
  ["FOSS training & policy", "Rules people actually follow"],
] as const;

const steps = [
  ["01", "Scan", "Inventory everything, assume nothing."],
  ["02", "Triage", "Separate noise from real risk."],
  ["03", "Remediate", "Fix with code, upgrades, or notices."],
  ["04", "Ship", "Document, automate, and train."],
] as const;

const roles = [
  {
    letter: "A",
    color: "#16161a",
    title: "Sr. Technology Specialist",
    place: "Amdocs · 2021 — Now",
    text: "Leading OSS compliance at scale, plus Python automation and AI-assisted review workflows.",
    current: true,
  },
  {
    letter: "E",
    color: "#1d4e89",
    title: "Member, IP Professional",
    place: "Edgeverve · 2019 — 2021",
    text: "Bridged IP policy and engineering delivery — process, training, and pre-release clearance.",
  },
  {
    letter: "S",
    color: "#0f6e6e",
    title: "License Management Risk Specialist",
    place: "Siemens · 2016 — 2019",
    text: "Owned license-risk reviews for large product lines; turned ambiguous findings into shippable decisions.",
  },
  {
    letter: "L",
    color: "#8a5a32",
    title: "Solutions Consultant",
    place: "Lyra Infosystems · 2014 — 2016",
    text: "Learned the compliance craft end-to-end: scanning, triage, and client-facing remediation guidance.",
  },
] as const;

const capabilities = [
  ["90%", "OSS compliance"],
  ["75%", "Python"],
  ["75%", "Vibe coding"],
  ["70%", "Artificial intelligence"],
  ["70%", "Web development"],
] as const;

function plate(file: string, label: string, title: string, summary: string, tags: string[]): FrameData {
  return {
    id: file.replace(".png", ""),
    label,
    title,
    summary,
    tags,
    width: 860,
    height: 380,
    cue: "Read",
    image: `${ART}/${file}`,
  };
}

export const worksFrames: FrameData[] = [
  plate(
    "compliance.png",
    "Compliance / Code",
    "Compliance & code",
    "License risk, turned into shipping confidence. Ten years between the lawyers and the engineers.",
    ["Pune", "Remote"],
  ),
  plate(
    "lyra.png",
    "Lyra / 2014",
    "Lyra Infosystems",
    "Solutions Consultant. Learned the compliance craft end-to-end: scanning, triage, and client-facing remediation guidance.",
    ["2014 — 2016"],
  ),
  plate(
    "siemens.png",
    "Siemens / 2016",
    "Siemens",
    "License Management Risk Specialist. Owned license-risk reviews for large product lines and turned ambiguous findings into shippable decisions.",
    ["2016 — 2019"],
  ),
  plate(
    "edgeverve.png",
    "Edgeverve / 2019",
    "Edgeverve",
    "Member, IP Professional. Bridged IP policy and engineering delivery — process, training, and pre-release clearance.",
    ["2019 — 2021"],
  ),
  plate(
    "amdocs.png",
    "Amdocs / Now",
    "Amdocs",
    "Sr. Technology Specialist. OSS compliance at scale, with Python automation and AI-assisted review.",
    ["2021 — Now"],
  ),
  plate(
    "audits.png",
    "Audits / Clearance",
    "OSS audits",
    "Composition analysis, license identification, and a clear ship, fix, or escalate decision for every finding.",
    ["Protex", "Hub", "FOSSology"],
  ),
  plate(
    "remediation.png",
    "Remediation / Licenses",
    "License remediation",
    "Copyleft conflicts, attribution gaps, and version upgrades — resolved with minimal churn to the roadmap.",
    ["GPL", "MIT", "Apache-2.0"],
  ),
  plate(
    "python-ai.png",
    "Python / AI",
    "Python & AI",
    "Scan parsers, SBOM generators, and careful human-in-the-loop review. AI drafts; a person still signs off.",
    ["SBOM", "Triage", "Python"],
  ),
  {
    id: "practice",
    label: "Practice / Checklist",
    title: "Work you can put on a release checklist",
    summary: "Engagements are practical and audit-ready — no 80-page PDFs that nobody reads.",
    width: 640,
    height: 520,
    content: (
      <div className="card-pad">
        <p className="eyebrow">Practice</p>
        <h2>Work you can put on a release checklist.</h2>
        <ul className="service-grid">
          {services.map(([name, tools]) => (
            <li key={name}>
              <strong>{name}</strong>
              <span>{tools}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "method",
    label: "Method / Four steps",
    title: "How a review ships",
    summary: "Scan, triage, remediate, ship. The same sequence, whether the tree is a library or a product line.",
    width: 520,
    height: 460,
    content: (
      <div className="card-pad">
        <p className="eyebrow">Method</p>
        <h2>How a review ships.</h2>
        <ol className="method">
          {steps.map(([n, t, d]) => (
            <li key={n}>
              <b>{n}</b>
              <div>
                <strong>{t}</strong>
                <span>{d}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    ),
  },
  plate(
    "off-the-desk.png",
    "Off the desk",
    "Off the desk",
    "Novel reading, table tennis and cricket, and notes on compliance, Python, and AI for anyone who wants the plain version.",
    ["Novels", "Sport", "Notes"],
  ),
  {
    id: "questions",
    label: "Questions",
    title: "Fair questions",
    summary: "What a review covers, how the work fits an engineering team, and whether Python tooling is in scope.",
    width: 560,
    height: 520,
    content: (
      <div className="card-pad">
        <p className="eyebrow">FAQ</p>
        <h2>Fair questions.</h2>
        <div className="faq">
          <details>
            <summary>What does an OSS compliance review actually cover?</summary>
            <p>
              Full inventory of third-party code, license identification, obligation mapping (attribution, source
              disclosure, restrictions), conflict triage, and a clear ship, fix, or escalate decision for each finding.
            </p>
          </details>
          <details>
            <summary>How do you work with engineering teams?</summary>
            <p>
              Async-first and developer-friendly: a shared tracker, minimal meetings, and fixes proposed as upgrades or
              patches — not just a list of problems. Automation and short playbooks stay behind when the review ends.
            </p>
          </details>
          <details>
            <summary>Can you help with Python or internal tooling?</summary>
            <p>
              Yes. Small, maintainable Python utilities — scan parsers, SBOM and notice generators, and lightweight
              reporting pages — so compliance work stops being manual.
            </p>
          </details>
        </div>
      </div>
    ),
  },
];

export const aboutFrames: FrameData[] = [
  {
    id: "profile",
    label: "Profile",
    title: "Hi, I'm Ankit.",
    summary: "Sr. Technology Specialist at Amdocs, based in Pune.",
    width: 460,
    height: 560,
    content: (
      <div className="profile">
        <div className="profile-mark" aria-hidden="true">
          A
        </div>
        <div className="profile-row">
          <strong>Hi, I'm Ankit.</strong>
          <span>Sr. Technology Specialist</span>
        </div>
      </div>
    ),
  },
  {
    id: "bio",
    label: "About",
    title: "Between the lawyers and the engineers",
    summary:
      "A decade of open-source compliance, Python, and AI-assisted review. Most compliance work stalls between lawyers and engineers. He lives in the middle.",
    width: 520,
    height: 600,
    content: (
      <div className="card-pad bio-card">
        <p className="eyebrow">About</p>
        <h2>I turn license risk into something a release can ship.</h2>
        <p>
          I'm Ankit Sharma, a Sr. Technology Specialist at Amdocs, based in Pune. For more than a decade I have
          practiced open-source compliance — hands-on with Black Duck Protex, Black Duck Hub, Code Centre, and
          FOSSology. I'm a Python developer and an intermediate web developer, comfortable with AI-assisted review.
        </p>
        <blockquote>The best compliance review is the one developers don't dread.</blockquote>
        <p className="chip-label">Works with</p>
        <div className="chips">
          {["Product teams", "Legal", "Engineering", "Open source"].map((chip) => (
            <span key={chip}>{chip}</span>
          ))}
        </div>
        <p className="chip-label">Open to</p>
        <div className="chips">
          {["Audits", "Automation", "Training", "Advisory"].map((chip) => (
            <span key={chip}>{chip}</span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "numbers",
    label: "In numbers",
    title: "In numbers",
    summary: "Ten years, four companies, and a reply within 48 hours.",
    width: 460,
    height: 560,
    content: (
      <div className="card-pad numbers">
        <p className="eyebrow">In numbers</p>
        <div className="stat">
          <b>10+</b>
          <span>years in open source</span>
        </div>
        <div className="stat">
          <b>4</b>
          <span>companies</span>
        </div>
        <div className="stat">
          <b>48h</b>
          <span>typical reply</span>
        </div>
      </div>
    ),
  },
  {
    id: "capabilities",
    label: "Capabilities",
    title: "Depth where it counts",
    summary: "OSS compliance is the deep end. Python, AI, and the web are how the work moves faster.",
    width: 480,
    height: 560,
    content: (
      <div className="card-pad numbers caps">
        <p className="eyebrow">Capabilities</p>
        {capabilities.map(([n, label]) => (
          <div className="stat" key={label}>
            <b>{n}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "experience",
    label: "Experience",
    title: "From consultancy to senior specialist",
    summary: "A decade across license risk, IP, and technology leadership — each role deeper in the stack.",
    width: 540,
    height: 620,
    content: (
      <div className="card-pad">
        <p className="eyebrow">Experience</p>
        <ul className="jobs">
          {roles.map((role) => (
            <li key={role.place}>
              <i style={{ background: role.color }} aria-hidden="true">
                {role.letter}
              </i>
              <div>
                <strong>
                  {role.title}
                  {"current" in role && role.current ? <em className="now">Current</em> : null}
                </strong>
                <span className="place">{role.place}</span>
                <p>{role.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "desk",
    label: "Off the desk",
    title: "Off the desk",
    summary: "Novels, a sport with two tempos, and notes written in plain language.",
    width: 480,
    height: 460,
    content: (
      <div className="card-pad">
        <p className="eyebrow">Off the desk</p>
        <ul className="life">
          <li>
            <strong>Novel reading</strong>
            <span>Exploring worlds through words — a steady source of focus and empathy.</span>
          </li>
          <li>
            <strong>Table tennis & cricket</strong>
            <span>Fast reflexes at the table, patience at the crease.</span>
          </li>
          <li>
            <strong>Blogging</strong>
            <span>Compliance notes, Python tips, and AI notes for anyone who wants the plain version.</span>
          </li>
        </ul>
      </div>
    ),
  },
];

const SLOTS = [9 * 60, 9 * 60 + 30, 10 * 60, 10 * 60 + 30, 11 * 60];

function kolkataNow() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(new Date())
      .map((part) => [part.type, part.value]),
  );
  return {
    y: Number(parts.year),
    m: Number(parts.month) - 1,
    d: Number(parts.day),
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

function civilWeekday(y: number, m: number, d: number) {
  return new Date(Date.UTC(y, m, d)).getUTCDay();
}

function daysInMonth(y: number, m: number) {
  return new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
}

function formatSlot(minutes: number, h12: boolean) {
  const h = Math.floor(minutes / 60);
  const min = minutes % 60;
  const mm = String(min).padStart(2, "0");
  if (!h12) return `${String(h).padStart(2, "0")}:${mm}`;
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 || 12;
  return `${hour}:${mm}${suffix}`;
}

function ContactCard() {
  const today = useMemo(kolkataNow, []);
  const [cursor, setCursor] = useState({ y: today.y, m: today.m });
  const [day, setDay] = useState<number | null>(null);
  const [slot, setSlot] = useState<number | null>(null);
  const [h12, setH12] = useState(true);

  const cells = useMemo(() => {
    const lead = civilWeekday(cursor.y, cursor.m, 1);
    const count = daysInMonth(cursor.y, cursor.m);
    const grid: Array<number | null> = Array.from({ length: lead }, () => null);
    for (let d = 1; d <= count; d += 1) grid.push(d);
    while (grid.length % 7) grid.push(null);
    return grid;
  }, [cursor]);

  const monthLabel = new Date(Date.UTC(cursor.y, cursor.m, 1)).toLocaleString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  function pastDay(value: number) {
    if (cursor.y < today.y) return true;
    if (cursor.y === today.y && cursor.m < today.m) return true;
    if (cursor.y === today.y && cursor.m === today.m && value < today.d) return true;
    return false;
  }

  function shiftMonth(dir: number) {
    const next = new Date(Date.UTC(cursor.y, cursor.m + dir, 1));
    const y = next.getUTCFullYear();
    const m = next.getUTCMonth();
    if (y < today.y || (y === today.y && m < today.m)) return;
    setCursor({ y, m });
    setDay(null);
    setSlot(null);
  }

  const picked =
    day != null && slot != null
      ? `${new Date(Date.UTC(cursor.y, cursor.m, day)).toLocaleString("en-US", {
          weekday: "short",
          day: "numeric",
          month: "short",
          timeZone: "UTC",
        })}, ${formatSlot(slot, h12)} IST`
      : null;

  const mailto = picked
    ? `mailto:${EMAIL}?subject=${encodeURIComponent(`Conversation — ${picked}`)}&body=${encodeURIComponent(
        `Hi Ankit,\n\nI'd like to talk ${picked} about a release, a Python sprint, or training.\n\n`,
      )}`
    : `mailto:${EMAIL}?subject=${encodeURIComponent("Hello from your site")}`;

  const dayName =
    day == null
      ? "Pick a day"
      : new Date(Date.UTC(cursor.y, cursor.m, day)).toLocaleString("en-US", {
          weekday: "short",
          day: "numeric",
          month: "short",
          timeZone: "UTC",
        });

  return (
    <div className="contact">
      <header className="contact-head">
        <div>
          <h2>Have a release to clear?</h2>
          <p>Propose a time below. I'll confirm by email within 48 hours.</p>
        </div>
        <a className="mail-pill" href={`mailto:${EMAIL}`}>
          Email
        </a>
      </header>
      <div className="contact-body">
        <div className="calendar">
          <div className="cal-nav">
            <strong>{monthLabel}</strong>
            <span>
              <button type="button" onClick={() => shiftMonth(-1)} aria-label="Previous month">
                ‹
              </button>
              <button type="button" onClick={() => shiftMonth(1)} aria-label="Next month">
                ›
              </button>
            </span>
          </div>
          <div className="cal-grid heads">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
          <div className="cal-grid">
            {cells.map((value, i) =>
              value == null ? (
                <span key={`e-${i}`} />
              ) : (
                <button
                  type="button"
                  key={value}
                  disabled={pastDay(value)}
                  aria-pressed={day === value}
                  className={
                    cursor.y === today.y && cursor.m === today.m && value === today.d ? "is-today" : undefined
                  }
                  onClick={() => {
                    setDay(value);
                    setSlot(null);
                  }}
                >
                  {value}
                </button>
              ),
            )}
          </div>
        </div>
        <div className="slots">
          <div className="slot-head">
            <strong>{dayName}</strong>
            <div className="hours" role="group" aria-label="Clock format">
              <button type="button" aria-pressed={h12} onClick={() => setH12(true)}>
                12h
              </button>
              <button type="button" aria-pressed={!h12} onClick={() => setH12(false)}>
                24h
              </button>
            </div>
          </div>
          {day == null ? (
            <p className="slot-empty">Choose a day to see times in IST.</p>
          ) : (
            <div className="slot-list">
              {SLOTS.map((minutes) => {
                const gone = cursor.y === today.y && cursor.m === today.m && day === today.d && minutes <= today.minutes;
                return (
                  <button
                    type="button"
                    key={minutes}
                    disabled={gone}
                    aria-pressed={slot === minutes}
                    onClick={() => setSlot(minutes)}
                  >
                    {formatSlot(minutes, h12)}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <footer className="contact-foot">
        {picked ? (
          <a href={mailto}>Email Ankit this time</a>
        ) : (
          <span>
            {EMAIL} · Pune, India
          </span>
        )}
      </footer>
    </div>
  );
}

export const contactFrames: FrameData[] = [
  {
    id: "contact",
    label: "Contact",
    title: "Have a release to clear?",
    summary: "Audits, Python sprints, or a conversation. Email ankit_998877@yahoo.com — replies within 48 hours.",
    width: 860,
    height: 560,
    content: <ContactCard />,
  },
];

export const sections: Record<SectionId, { label: string; frames: FrameData[] }> = {
  works: { label: "Works", frames: worksFrames },
  about: { label: "About", frames: aboutFrames },
  contact: { label: "Contact", frames: contactFrames },
};
