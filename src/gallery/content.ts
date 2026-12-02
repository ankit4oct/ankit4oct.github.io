export type Page = "works" | "about" | "practice" | "contact";

export type OpenDest = {
  page: Page;
  caseId?: string;
  focus?: number;
};

export type WorkDef = {
  name: string;
  dest: OpenDest;
  kind: "portrait" | "card" | "steps" | "life";
  kicker?: string;
  title?: string;
  body?: string;
  chips?: string[];
};

export const PAGES: { id: Page; title: string }[] = [
  { id: "about", title: "About" },
  { id: "works", title: "Works" },
  { id: "practice", title: "Practice" },
  { id: "contact", title: "Contact" },
];

export const ROLE = "Technology Expert - AI FOSS Professional";

export const EMAIL = "ankit_998877@yahoo.com";

export const WORKS: WorkDef[] = [
  {
    name: "OSS audits",
    dest: { page: "practice", caseId: "audits" },
    kind: "card",
    kicker: "Clearance",
    title: "OSS audits",
    body: "Composition analysis, license identification, and a ship, fix, or escalate call. Protex, Hub, and FOSSology, used on the actual tree.",
    chips: ["Protex", "Hub", "FOSSology"],
  },
  {
    name: "Remediation",
    dest: { page: "practice", caseId: "remediation" },
    kind: "card",
    kicker: "Conflicts",
    title: "Remediation",
    body: "Copyleft conflicts, missing notices, and version upgrades — fixed with as little churn to the roadmap as the license allows.",
    chips: ["GPL", "MIT", "Apache-2.0"],
  },
  {
    name: "Python & SBOM",
    dest: { page: "practice", caseId: "python" },
    kind: "card",
    kicker: "Automation",
    title: "Python & SBOM",
    body: "Scan parsers, SBOM generators, and short dashboards that take a review from days down to hours.",
    chips: ["Python", "SBOM", "Scripting"],
  },
  {
    name: "AI-assisted review",
    dest: { page: "practice", caseId: "ai" },
    kind: "card",
    kicker: "Human in the loop",
    title: "AI-assisted review",
    body: "Models triage findings, draft notices, and explain risk in plain language. A person still makes the call.",
    chips: ["Triage", "Drafting", "QA"],
  },
  {
    name: "Ankit Sharma",
    dest: { page: "about", focus: 0 },
    kind: "portrait",
  },
  {
    name: "Web development",
    dest: { page: "practice", caseId: "web" },
    kind: "card",
    kicker: "Interfaces",
    title: "Web development",
    body: "Clean, responsive interfaces for reports and internal tools. Accessible, fast, and ready for a real release.",
    chips: ["HTML", "CSS", "JS"],
  },
  {
    name: "FOSS training",
    dest: { page: "practice", caseId: "training" },
    kind: "card",
    kicker: "Enablement",
    title: "FOSS training",
    body: "Guardrails developers actually follow: contribution rules, approval flows, and office hours instead of a policy binder.",
    chips: ["Policy", "Training"],
  },
  {
    name: "Scan to ship",
    dest: { page: "practice", caseId: "method" },
    kind: "steps",
  },
  {
    name: "Off the desk",
    dest: { page: "about", focus: 3 },
    kind: "life",
  },
];

export const ABOUT_NAMES = ["Profile", "About", "In numbers", "Experience"];

export const ROLES = [
  {
    when: "2014 — 2016",
    company: "Lyra Infosystems",
    title: "Solutions Consultant",
    body: "Learned the compliance craft end to end: scanning, triage, and client-facing remediation guidance.",
    mark: "L",
  },
  {
    when: "2016 — 2019",
    company: "Siemens",
    title: "License Management Risk Specialist",
    body: "Owned license-risk reviews for large product lines and turned ambiguous findings into shippable decisions.",
    mark: "S",
  },
  {
    when: "2019 — 2021",
    company: "Edgeverve",
    title: "Member, IP Professional",
    body: "Bridged IP policy and engineering delivery — process, training, and pre-release clearance.",
    mark: "E",
  },
  {
    when: "2021 — Now",
    company: "Amdocs",
    title: ROLE,
    body: "Leading OSS compliance at scale, plus Python automation and AI-assisted review workflows.",
    mark: "A",
    current: true,
  },
];

export const STEPS = [
  { n: "01", title: "Scan", body: "Inventory everything. Assume nothing." },
  { n: "02", title: "Triage", body: "Separate noise from real license risk." },
  { n: "03", title: "Remediate", body: "Fix with code, upgrades, or notices." },
  { n: "04", title: "Ship", body: "Document, automate, and train the team." },
];

export const LIFE = [
  {
    title: "Novel reading",
    body: "Exploring worlds through words — a steady source of focus and empathy.",
  },
  {
    title: "Table tennis & cricket",
    body: "Fast reflexes at the table, patience at the crease.",
  },
  {
    title: "Blogging",
    body: "Compliance notes, Python tips, and AI notes in the plain version.",
  },
];

export const SKILLS = [
  { name: "OSS compliance", value: "90" },
  { name: "Python", value: "75" },
  { name: "Vibe coding", value: "75" },
  { name: "Artificial intelligence", value: "70" },
  { name: "Web development", value: "70" },
];

export type CaseStudy = {
  id: string;
  n: string;
  title: string;
  small: string;
  lede: string;
  intro: string;
  facts: { dt: string; dd: string; small?: string }[];
  points: string[];
  chips: string[];
  close: string;
};

export const CASES: CaseStudy[] = [
  {
    id: "audits",
    n: "01",
    title: "OSS audits & clearance",
    small: "Inventory to sign-off",
    lede: "A full picture of third-party code, and a decision a release can use.",
    intro:
      "Composition analysis, license identification, and risk sign-off using Black Duck Protex, Black Duck Hub, Code Centre, and FOSSology. The output is a ship, fix, or escalate call for each finding — not an 80-page PDF.",
    facts: [
      { dt: "Where", dd: "Product trees", small: "Before a release leaves" },
      { dt: "Tools", dd: "Protex, Hub, FOSSology", small: "Code Centre as well" },
      { dt: "Result", dd: "A clearance a release can hold", small: "Ship, fix, or escalate" },
    ],
    points: [
      "Full inventory of third-party code. Nothing is assumed to be first-party.",
      "License identification and obligation mapping: attribution, source disclosure, restrictions.",
      "Conflict triage, then one decision per finding.",
    ],
    chips: ["Protex", "Hub", "FOSSology", "Code Centre"],
    close: "The best audit is the one engineering can act on the same week.",
  },
  {
    id: "remediation",
    n: "02",
    title: "License remediation",
    small: "Fix the finding",
    lede: "Copyleft, attribution, and upgrades — with as little roadmap churn as the license allows.",
    intro:
      "A finding that only names a problem stops a release. Remediation proposes the upgrade, the patch, or the notice, and stays until the tree actually matches it.",
    facts: [
      { dt: "Typical conflicts", dd: "Copyleft and notice gaps", small: "GPL, MIT, Apache-2.0" },
      { dt: "Preference", dd: "Upgrade or patch", small: "Not a waiver essay" },
      { dt: "Leaves behind", dd: "A short playbook", small: "So the next scan is quieter" },
    ],
    points: [
      "Copyleft conflicts resolved against what the product actually distributes.",
      "Attribution and notice gaps closed in the artifact, not only in a spreadsheet.",
      "Version upgrades chosen to clear the license with minimal churn.",
    ],
    chips: ["GPL", "MIT", "Apache-2.0"],
    close: "Fix it in the tree. The document should describe a fix that already landed.",
  },
  {
    id: "python",
    n: "03",
    title: "Python automation",
    small: "Less manual review",
    lede: "Parsers, SBOMs, and small tools so compliance stops being a hand craft.",
    intro:
      "Scan output is only useful if someone can read it before the release train moves. Python utilities turn that output into an SBOM, a notice file, or a page a developer will actually open.",
    facts: [
      { dt: "Built with", dd: "Python", small: "Small and maintainable" },
      { dt: "Outputs", dd: "SBOM and notices", small: "Plus a short dashboard" },
      { dt: "Effect", dd: "Days become hours", small: "On a repeat review" },
    ],
    points: [
      "Scan parsers that drop the noise before a person reads the list.",
      "SBOM and notice generators tied to the build, not to a one-off spreadsheet.",
      "Lightweight reporting pages for the people who have to ship.",
    ],
    chips: ["Python", "SBOM", "Scripting"],
    close: "Automation stays behind when the review ends. The next release should not start from zero.",
  },
  {
    id: "ai",
    n: "04",
    title: "AI-assisted review",
    small: "Still a human sign-off",
    lede: "Use the model for triage and drafting. Keep the decision with a person.",
    intro:
      "AI is good at a first pass: grouping findings, drafting a notice, explaining a license in plain language. It is not the reviewer of record. Every call that changes a release is checked.",
    facts: [
      { dt: "Used for", dd: "Triage and drafts", small: "Not the final call" },
      { dt: "Checked by", dd: "A person", small: "Before it reaches the tree" },
      { dt: "Tone", dd: "Plain language", small: "Engineers can read it" },
    ],
    points: [
      "Cluster noisy scanner output so the real conflicts surface first.",
      "Draft notices and explanations a developer does not have to translate.",
      "QA the draft against the license text before it is treated as advice.",
    ],
    chips: ["Triage", "Drafting", "QA"],
    close: "The model drafts. The reviewer signs.",
  },
  {
    id: "web",
    n: "05",
    title: "Web development",
    small: "Tools people open",
    lede: "Interfaces for reports and internal tools — fast, responsive, and accessible.",
    intro:
      "Compliance work dies in inboxes. A small, clear interface — a report, a tracker, a notice page — is often the difference between a finding that gets fixed and one that gets forwarded.",
    facts: [
      { dt: "Scope", dd: "Reports and tools", small: "Not a marketing site by default" },
      { dt: "Stack", dd: "HTML, CSS, JS", small: "Whatever the team will maintain" },
      { dt: "Bar", dd: "Production-ready", small: "Accessible and fast" },
    ],
    points: [
      "Pages that explain a scan without making the reader learn the scanner.",
      "Responsive layouts, because reviews happen on whatever screen is nearby.",
      "No framework the team cannot carry after the engagement.",
    ],
    chips: ["HTML", "CSS", "JS"],
    close: "If the report is unpleasant to open, the review is not finished.",
  },
  {
    id: "training",
    n: "06",
    title: "FOSS training & policy",
    small: "Rules people follow",
    lede: "Contribution rules, approval flows, and office hours — written for engineers.",
    intro:
      "Policy that only legal can read does not change a pull request. Training here is short, specific, and backed by a person who will answer the awkward case.",
    facts: [
      { dt: "Form", dd: "Office hours", small: "Plus a short written rule" },
      { dt: "Covers", dd: "Contribution and approval", small: "Before code is merged" },
      { dt: "Test", dd: "Developers follow it", small: "Without a translator" },
    ],
    points: [
      "Contribution rules that say what to do with an inbound license, not only what to fear.",
      "An approval flow small enough to survive a release week.",
      "Office hours for the case the document did not name.",
    ],
    chips: ["Policy", "Enablement"],
    close: "A guardrail nobody follows is just a PDF.",
  },
  {
    id: "method",
    n: "07",
    title: "Scan to ship",
    small: "How a review runs",
    lede: "Four moves. The same ones, whether the tree is familiar or not.",
    intro:
      "Engagements are practical and audit-ready. The sequence does not change when the scanner does: know what is in the tree, decide what is actually risk, fix that, then leave the team able to do it again.",
    facts: [
      { dt: "01", dd: "Scan", small: "Inventory everything" },
      { dt: "02", dd: "Triage", small: "Drop the noise" },
      { dt: "03", dd: "Remediate", small: "Code, upgrade, or notice" },
      { dt: "04", dd: "Ship", small: "Document, automate, train" },
    ],
    points: STEPS.map((s) => `${s.n} ${s.title}. ${s.body}`),
    chips: ["Scan", "Triage", "Remediate", "Ship"],
    close: "When the review ends, the next one should start further along.",
  },
];

export const FAQS = [
  {
    q: "What does an OSS compliance review actually cover?",
    a: "Full inventory of third-party code, license identification, obligation mapping (attribution, source disclosure, restrictions), conflict triage, and a clear ship, fix, or escalate decision for each finding.",
  },
  {
    q: "How do you work with engineering teams?",
    a: "Async-first and developer-friendly: a shared tracker, minimal meetings, and fixes proposed as upgrades or patches — not just a list of problems. Automation and short playbooks stay behind when the review ends.",
  },
  {
    q: "Can you help with Python or internal tooling?",
    a: "Yes. Small, maintainable Python utilities — scan parsers, SBOM and notice generators, and lightweight reporting pages — so compliance work stops being manual.",
  },
];

export const NEEDS = [
  "OSS audit",
  "Remediation",
  "Python tooling",
  "Team training",
  "Web tool",
  "Something else",
];

export const TIMES = ["10:00", "11:30", "14:00", "16:30"];

export function isRowLayout() {
  if (typeof window === "undefined") return false;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  return coarse || window.innerWidth / window.innerHeight < 0.9;
}

export function firstFocus(page: Page) {
  if (page === "works" || page === "about") return isRowLayout() ? 0 : -1;
  return -1;
}

export function parseHash(hash: string): { page: Page; caseId?: string } | null {
  const raw = hash.replace(/^#/, "").trim();
  if (!raw) return null;
  const [page, rest] = raw.split("/");
  if (page !== "works" && page !== "about" && page !== "practice" && page !== "contact") return null;
  const caseId = page === "practice" && rest && CASES.some((c) => c.id === rest) ? rest : undefined;
  return { page, caseId };
}

export function kolkataToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function shiftYmd(ymd: string, days: number) {
  const [y, m, d] = ymd.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days, 6, 0, 0));
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(dt);
}

export function formatYmd(ymd: string, opts: Intl.DateTimeFormatOptions) {
  const [y, m, d] = ymd.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 6, 0, 0));
  return new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", ...opts }).format(dt);
}

export function upcomingWeekdays(count: number) {
  const start = kolkataToday();
  const days: string[] = [];
  for (let i = 1; days.length < count && i < 24; i++) {
    const ymd = shiftYmd(start, i);
    const weekday = formatYmd(ymd, { weekday: "short" });
    if (weekday === "Sat" || weekday === "Sun") continue;
    days.push(ymd);
  }
  return days;
}
