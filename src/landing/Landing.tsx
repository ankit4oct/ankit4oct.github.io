import { useEffect, useState, type FormEvent } from "react";
import {
  CASES,
  EMAIL,
  FAQS,
  LIFE,
  NEEDS,
  ROLE,
  ROLES,
  SKILLS,
  STEPS,
  TIMES,
  formatYmd,
  upcomingWeekdays,
} from "../gallery/content";
import { applyTheme, currentTheme, type Theme } from "./theme";
import "./landing.css";

const NAV = [
  { href: "#practice", label: "Practice" },
  { href: "#method", label: "Method" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const PRACTICES = CASES.filter((item) => item.id !== "method");

function sectionForHash(hash: string) {
  const raw = hash.replace(/^#/, "").trim();
  if (!raw) return null;
  const [page, rest] = raw.split("/");
  if ((page === "practice" || page === "works") && rest && CASES.some((item) => item.id === rest && item.id !== "method")) {
    return `case-${rest}`;
  }
  if (page === "works" || page === "practice") return "practice";
  if (page === "about" || page === "method" || page === "experience" || page === "contact") return page;
  return document.getElementById(raw) ? raw : null;
}

export function Landing() {
  const [theme, setTheme] = useState<Theme>(() => currentTheme());
  const [menu, setMenu] = useState(false);
  const [caseId, setCaseId] = useState(PRACTICES[0].id);
  const study = PRACTICES.find((item) => item.id === caseId) ?? PRACTICES[0];

  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((node) => node.classList.add("show"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const id = sectionForHash(window.location.hash);
    if (!id) return;
    const match = id.match(/^case-(.+)$/);
    if (match && PRACTICES.some((item) => item.id === match[1])) setCaseId(match[1]);
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function chooseTheme(next: Theme) {
    applyTheme(next);
    setTheme(next);
  }

  function openCase(id: string) {
    setCaseId(id);
    if (window.matchMedia("(max-width: 800px)").matches) {
      document.getElementById("case-detail")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="page">
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="bar">
        <a className="mark" href="#top">Ankit Sharma</a>
        <button
          className="menu"
          type="button"
          aria-expanded={menu}
          aria-controls="site-nav"
          onClick={() => setMenu((value) => !value)}
        >
          {menu ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={menu ? "nav open" : "nav"} aria-label="Sections">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenu(false)}>{item.label}</a>
          ))}
        </nav>
        <div className="theme" role="group" aria-label="Color theme">
          <button type="button" aria-pressed={theme === "light"} onClick={() => chooseTheme("light")}>Light</button>
          <button type="button" aria-pressed={theme === "dark"} onClick={() => chooseTheme("dark")}>Dark</button>
        </div>
      </header>

      <main id="content">
        <section className="hero" id="top">
          <div className="hero-copy rise">
            <p className="eyebrow">Open-source compliance · Pune</p>
            <h1>Ankit Sharma</h1>
            <p className="position">
              {ROLE.split(" - ")[0]}
              <br />
              {ROLE.split(" - ")[1]}
            </p>
            <p className="lede">
              License risk, turned into a decision a release can ship. Audits, remediation, Python tooling, and AI-assisted review — with a person still making the call.
            </p>
            <div className="actions">
              <a className="btn solid" href={`mailto:${EMAIL}`}>Email Ankit</a>
              <a className="btn" href="#practice">See the practice</a>
            </div>
          </div>
          <figure className="portrait rise">
            <img src="/portrait.jpg" width="1367" height="1150" alt="Illustrated portrait of Ankit Sharma" />
            <figcaption>Amdocs · replies within 48 hours</figcaption>
          </figure>
        </section>

        <section className="stats reveal" aria-label="At a glance">
          <div><b>10+</b><span>years in OSS compliance</span></div>
          <div><b>4</b><span>companies, each deeper in</span></div>
          <div><b>48h</b><span>to answer a release question</span></div>
        </section>

        <section className="block reveal" id="practice">
          <div className="block-head">
            <p className="eyebrow">Practice</p>
            <h2>Work a release can use the same week.</h2>
            <p>Six ways the compliance work actually lands: in the tree, in a tool, or in a rule people follow.</p>
          </div>
          <div className="cases">
            {PRACTICES.map((item) => (
              <button
                key={item.id}
                className={item.id === study.id ? "case on" : "case"}
                type="button"
                aria-pressed={item.id === study.id}
                onClick={() => openCase(item.id)}
              >
                <span className="num">{item.n}</span>
                <small>{item.small}</small>
                <h3>{item.title}</h3>
                <p>{item.lede}</p>
              </button>
            ))}
          </div>
          <article className="detail" id="case-detail" aria-live="polite">
            <div>
              <p className="eyebrow">Case {study.n}</p>
              <h3 id={`case-${study.id}`}>{study.title}</h3>
              <p className="intro">{study.intro}</p>
              <div className="chips">
                {study.chips.map((chip) => <span key={chip}>{chip}</span>)}
              </div>
              <p className="close">{study.close}</p>
            </div>
            <ul>
              {study.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </article>
        </section>

        <section className="block reveal" id="method">
          <div className="block-head">
            <p className="eyebrow">Method</p>
            <h2>Scan, then decide, then leave the team further along.</h2>
          </div>
          <ol className="steps">
            {STEPS.map((step) => (
              <li key={step.n}>
                <span>{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="block split reveal" id="about">
          <div>
            <p className="eyebrow">About</p>
            <h2>He lives between the lawyers and the engineers.</h2>
            <p className="prose">
              Ankit Sharma is a {ROLE} at Amdocs in Pune. For more than a decade he has practiced open-source compliance — Protex, Hub, Code Centre, and FOSSology — turning license risk into something a release can ship.
            </p>
            <p className="prose">
              He is a Python developer and an intermediate web developer, comfortable with AI-assisted review. Most compliance work stalls between the two sides of a release. He stays in the middle.
            </p>
            <blockquote>“The best compliance review is the one developers don’t dread.”</blockquote>
          </div>
          <div className="skills" aria-label="Depth">
            {SKILLS.map((skill) => (
              <div className="skill" key={skill.name}>
                <div><span>{skill.name}</span><b>{skill.value}</b></div>
                <i><span style={{ ["--w" as string]: `${skill.value}%` }} /></i>
              </div>
            ))}
          </div>
        </section>

        <section className="block reveal" id="experience">
          <div className="block-head">
            <p className="eyebrow">Experience</p>
            <h2>Four companies. The same craft, taken further each time.</h2>
          </div>
          <div className="roles">
            {ROLES.map((role) => (
              <article className={role.current ? "role now" : "role"} key={role.company}>
                <p>{role.when}</p>
                <div>
                  <h3>{role.title}</h3>
                  <p className="where">{role.company}{role.current ? " · Current" : ""}</p>
                  <p>{role.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="block reveal" id="life">
          <div className="block-head">
            <p className="eyebrow">Off the desk</p>
            <h2>What the work sits next to.</h2>
          </div>
          <div className="life">
            {LIFE.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="block reveal" id="faq">
          <div className="block-head">
            <p className="eyebrow">Questions</p>
            <h2>Before the first scan.</h2>
          </div>
          <div className="faqs">
            {FAQS.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <Contact />
      </main>

      <footer className="foot">
        <div>
          <strong>Ankit Sharma</strong>
          <p>{ROLE}</p>
        </div>
        <p>Pune, India · <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
      </footer>
    </div>
  );
}

function Contact() {
  const [mode, setMode] = useState<"time" | "note">("time");
  const [days] = useState(() => upcomingWeekdays(5));
  const [day, setDay] = useState(days[0] ?? "");
  const [time, setTime] = useState(TIMES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function emailTime() {
    const when = day ? `${formatYmd(day, { weekday: "long", day: "numeric", month: "long" })} at ${time} IST` : time;
    const body = `Hello Ankit,\n\nI would like to talk on ${when}.\n\nNothing is booked until this email is sent.\n`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("A time to talk")}&body=${encodeURIComponent(body)}`;
  }

  function emailNote(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      setError("Add your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Add an email like name@site.com.");
      return;
    }
    if (!need) {
      setError("Pick what you need.");
      return;
    }
    setError("");
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\nNeed: ${need}\n\n${message.trim()}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Note from ${name.trim()}`)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="block reveal" id="contact">
      <div className="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Have a release to clear?</h2>
          <p className="prose">Consultations, pre-release clearance, or a Python sprint. Suggest a time, or send a note. Nothing is booked until the email is sent.</p>
          <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p className="quiet">Pune, India · India Standard Time · replies within 48 hours</p>
        </div>
        <div className="card">
          <div className="modes" role="tablist" aria-label="How to get in touch">
            <button type="button" role="tab" aria-selected={mode === "time"} onClick={() => setMode("time")}>Suggest a time</button>
            <button type="button" role="tab" aria-selected={mode === "note"} onClick={() => setMode("note")}>Send a note</button>
          </div>
          {mode === "time" ? (
            <div className="pane">
              <div className="days">
                {days.map((value) => (
                  <button key={value} type="button" aria-pressed={value === day} onClick={() => setDay(value)}>
                    {formatYmd(value, { weekday: "short" })}
                    <small>{formatYmd(value, { day: "numeric", month: "short" })}</small>
                  </button>
                ))}
              </div>
              <p className="legend">Time, India Standard Time</p>
              <div className="times">
                {TIMES.map((value) => (
                  <button key={value} type="button" aria-pressed={value === time} onClick={() => setTime(value)}>{value}</button>
                ))}
              </div>
              <button className="btn solid" type="button" onClick={emailTime}>Email this time</button>
              <p className="hint">This opens your email to {EMAIL}. A time is not held until you send it.</p>
            </div>
          ) : (
            <form className="pane" onSubmit={emailNote}>
              <label>
                Your name
                <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" maxLength={80} />
              </label>
              <label>
                Your email
                <input value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" inputMode="email" maxLength={120} />
              </label>
              <div>
                <p className="legend">What do you need</p>
                <div className="needs">
                  {NEEDS.map((value) => (
                    <button key={value} type="button" aria-pressed={need === value} onClick={() => setNeed(value)}>{value}</button>
                  ))}
                </div>
              </div>
              <label>
                About the release
                <textarea value={message} onChange={(event) => setMessage(event.target.value)} maxLength={800} placeholder="What is shipping, and what is in the way" />
              </label>
              {error ? <p className="err" role="alert">{error}</p> : null}
              <button className="btn solid" type="submit">Send note</button>
              <p className="hint">The note opens in your email app, addressed to Ankit.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
