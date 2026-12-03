import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ABOUT_NAMES,
  CASES,
  EMAIL,
  FAQS,
  LIFE,
  NEEDS,
  PAGES,
  ROLE,
  ROLES,
  STEPS,
  TIMES,
  WORKS,
  firstFocus,
  formatYmd,
  isRowLayout,
  parseHash,
  upcomingWeekdays,
  type Page,
} from "./content";
import { createGallery, type GalleryBridge, type GalleryView } from "./scene";
import "./gallery.css";

const CURSOR = (
  <svg viewBox="0 0 18 20" aria-hidden="true">
    <path d="M1.2 1.1 1.2 15.6 5.4 12.2 8.5 19.1 11.2 17.8 8.1 11.1 14.6 11.1 Z" />
  </svg>
);

export function Gallery() {
  const initial = parseHash(window.location.hash);
  const reduce = useRef(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [page, setPage] = useState<Page>(initial?.page ?? "about");
  const [focus, setFocus] = useState(() => firstFocus(initial?.page ?? "about"));
  const [entered, setEntered] = useState(Boolean(initial) || reduce.current);
  const [introOn, setIntroOn] = useState(!initial && !reduce.current);
  const [introOut, setIntroOut] = useState(false);
  const [veil, setVeil] = useState(false);
  const [note, setNote] = useState(() => initial?.page === "works");
  const [failed, setFailed] = useState(false);
  const [caseId, setCaseId] = useState(initial?.caseId ?? CASES[0].id);
  const [row, setRow] = useState(isRowLayout);
  const [live, setLive] = useState("");
  const [cursorOn, setCursorOn] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(() => (
    document.documentElement.dataset.theme === "dark" ? "dark" : "light"
  ));

  const view = useRef<GalleryView>({ page, focus, entered });
  view.current = { page, focus, entered };
  const pageRef = useRef(page);
  pageRef.current = page;
  const noteRef = useRef(note);
  noteRef.current = note;
  const caseRef = useRef(caseId);
  caseRef.current = caseId;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const selRef = useRef<SVGSVGElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const veilTimer = useRef(0);

  const bridge = useRef<GalleryBridge>({
    onFrame: () => undefined,
    onOpen: () => undefined,
    onStep: () => undefined,
    onFail: () => undefined,
  });

  const api = useRef({
    enter: () => {},
    go: (_next: Page, _focus?: number) => {},
    step: (_dir: number) => {},
  });

  function enter() {
    if (view.current.entered) return;
    setIntroOut(true);
    window.setTimeout(() => {
      setIntroOn(false);
      setEntered(true);
    }, reduce.current ? 0 : 420);
  }

  function go(next: Page, nextFocus?: number) {
    window.clearTimeout(veilTimer.current);
    setNote(next === "works");
    const focusTo = nextFocus ?? firstFocus(next);
    const apply = () => {
      setPage(next);
      setFocus(focusTo);
      const hash = next === "practice" ? `#practice/${caseRef.current}` : `#${next}`;
      history.replaceState(null, "", hash);
    };
    if (next === pageRef.current) {
      setFocus(focusTo);
      return;
    }
    if (reduce.current) {
      apply();
      return;
    }
    setVeil(true);
    veilTimer.current = window.setTimeout(() => {
      apply();
      requestAnimationFrame(() => requestAnimationFrame(() => setVeil(false)));
    }, 200);
  }

  function step(dir: number) {
    setNote(false);
    const current = pageRef.current;
    if (current === "practice") {
      setCaseId((id) => {
        const index = CASES.findIndex((item) => item.id === id);
        const next = Math.max(0, Math.min(CASES.length - 1, index + dir));
        const chosen = CASES[next].id;
        history.replaceState(null, "", `#practice/${chosen}`);
        return chosen;
      });
      return;
    }
    if (current !== "works" && current !== "about") return;
    const count = current === "works" ? WORKS.length : ABOUT_NAMES.length;
    setFocus((value) => {
      const min = isRowLayout() ? 0 : -1;
      if (current === "works" && dir > 0 && value === count - 1) return min;
      return Math.max(min, Math.min(count - 1, value + dir));
    });
  }

  api.current = { enter, go, step };
  bridge.current.onFrame = (_group, index) => setFocus(index);
  bridge.current.onOpen = (group, index) => {
    if (group !== "work") return;
    const dest = WORKS[index]?.dest;
    if (!dest) return;
    if (dest.caseId) {
      caseRef.current = dest.caseId;
      setCaseId(dest.caseId);
    }
    go(dest.page, dest.focus);
  };
  bridge.current.onStep = (dir) => step(dir);
  bridge.current.onFail = () => {
    setFailed(true);
    setEntered(true);
    setIntroOn(false);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const labels = labelsRef.current;
    const sel = selRef.current;
    if (!canvas || !labels || !sel || failed) return;
    const gallery = createGallery(canvas, labels, sel, view, bridge);
    return () => gallery.dispose();
  }, [failed]);

  useEffect(() => {
    const onHash = () => {
      const next = parseHash(window.location.hash);
      if (!next) return;
      setPage(next.page);
      setEntered(true);
      setIntroOn(false);
      setNote(next.page === "works");
      if (next.caseId) setCaseId(next.caseId);
      setFocus(firstFocus(next.page));
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!view.current.entered) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          api.current.enter();
        }
        return;
      }
      if (event.key === "Escape") {
        if (noteRef.current) {
          dismissNote();
          return;
        }
        if (view.current.page === "practice" || view.current.page === "contact") api.current.go("about");
        else setFocus(firstFocus(view.current.page));
        return;
      }
      if (event.key === "ArrowRight" || event.key === "ArrowDown") api.current.step(1);
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") api.current.step(-1);
    };
    const onResize = () => setRow(isRowLayout());
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("fine", window.matchMedia("(pointer: fine)").matches && !failed);
    document.body.classList.toggle("fallback", failed);
    const move = (event: PointerEvent) => {
      cursorRef.current?.style.setProperty("--x", `${event.clientX}px`);
      cursorRef.current?.style.setProperty("--y", `${event.clientY}px`);
      setCursorOn(true);
    };
    const down = () => cursorRef.current?.classList.add("click");
    const up = () => cursorRef.current?.classList.remove("click");
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      document.body.classList.remove("fine", "fallback");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [failed]);

  useEffect(() => {
    if (!entered) return;
    if (page === "works") setLive(focus < 0 ? "Overview of the work" : WORKS[focus]?.name ?? "Works");
    else if (page === "about") setLive(focus < 0 ? "About" : ABOUT_NAMES[focus] ?? "About");
    else if (page === "practice") setLive(CASES.find((item) => item.id === caseId)?.title ?? "Practice");
    else setLive("Contact");
  }, [entered, page, focus, caseId]);

  function dismissNote() {
    setNote(false);
  }

  function chooseTheme(next: "light" | "dark") {
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#141414" : "#F5F5F5");
    try {
      localStorage.setItem("ankit-theme", next);
    } catch {
      /* storage can be blocked */
    }
    setTheme(next);
  }

  const title = PAGES.find((item) => item.id === page)?.title ?? "About";
  const study = CASES.find((item) => item.id === caseId) ?? CASES[0];

  return (
    <div className={failed ? "gallery failed" : "gallery"}>
      <canvas ref={canvasRef} className="scene" aria-hidden={failed} />
      <svg ref={selRef} className="sel" aria-hidden="true">
        <polygon id="sel-hover" points="" />
        <polygon id="sel-box" points="" />
      </svg>
      <div ref={labelsRef} className="labels" />
      <div className={veil ? "veil on" : "veil"} aria-hidden="true" />

      <button className="brand" type="button" onClick={() => go("about", firstFocus("about"))}>
        Ankit Sharma <span>/ {title}</span>
      </button>
      <a className={entered && (page === "about" || page === "contact") ? "mail on" : "mail"} href={`mailto:${EMAIL}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
        <span className="sr">Email Ankit Sharma</span>
      </a>
      {entered && page === "works" && !failed ? (
        <button
          className={note ? "works-help on" : "works-help"}
          type="button"
          aria-pressed={note}
          aria-label="How this works"
          onClick={() => setNote((value) => !value)}
        >
          ?
        </button>
      ) : null}

      <p className="sr" aria-live="polite">{live}</p>
      <ScreenText />

      {failed ? <Fallback /> : null}

      <Practice open={entered && page === "practice" && !failed} studyId={study.id} onPick={(id) => {
        setCaseId(id);
        history.replaceState(null, "", `#practice/${id}`);
      }} />
      <Contact open={entered && page === "contact" && !failed} />

      <aside className={note && page === "works" ? "note on" : "note"} aria-label="How this works">
        <span className="env-back" aria-hidden="true" />
        <div className="slot">
          <div className="letter">
            <h2>How this works</h2>
            {row ? (
              <p><b>Drag</b> left or right to move from frame to frame. <b>Tap</b> a frame to bring it forward.</p>
            ) : (
              <>
                <p><b>Scroll</b> or use the <b>arrow keys</b> to walk from frame to frame.</p>
                <p><b>Click</b> a frame to step up to it. <b>Drag</b> left or right to look along both walls, <b>Esc</b> to step back.</p>
              </>
            )}
            <p><b>Open</b> under a frame reads that piece of the practice.</p>
            <div className="sign">
              <div>Ankit Sharma<span>{ROLE}</span></div>
              <span className="mark" aria-hidden="true">A</span>
            </div>
          </div>
        </div>
        <div className="env-front">
          <button className="note-ok" type="button" onClick={dismissNote}>Got it</button>
        </div>
      </aside>

      <nav className="dock" aria-label="Sections">
        <div className="bar">
          {PAGES.map((item) => (
            <button
              key={item.id}
              className="tab"
              type="button"
              aria-current={page === item.id ? "page" : undefined}
              onClick={() => go(item.id)}
            >
              {item.title}
            </button>
          ))}
          <span className="sep" aria-hidden="true" />
          <button
            className="help theme"
            type="button"
            aria-pressed={theme === "dark"}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => chooseTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </div>
      </nav>

      {introOn ? <Intro leaving={introOut} onEnter={enter} /> : null}
      {entered && !failed ? (
        <div ref={cursorRef} className={cursorOn ? "cur you on" : "cur you"} aria-hidden="true">
          {CURSOR}
          <b>You</b>
        </div>
      ) : null}
    </div>
  );
}

function Intro({ onEnter, leaving }: { onEnter: () => void; leaving: boolean }) {
  const [box, setBox] = useState({ w: 0, h: 0, show: false });
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [caret, setCaret] = useState<"name" | "role" | "none">("name");
  const [ankit, setAnkit] = useState({ x: 24, y: 36 });
  const [you, setYou] = useState({ x: 0, y: 0, on: false });
  const [clicking, setClicking] = useState(false);
  const [left, setLeft] = useState(5);
  const timers = useRef<number[]>([]);
  const enterRef = useRef(onEnter);
  enterRef.current = onEnter;

  useEffect(() => {
    let remaining = 5;
    const id = window.setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        window.clearInterval(id);
        enterRef.current();
        return;
      }
      setLeft(remaining);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = Math.min(window.innerWidth * 0.78, 920);
    const height = Math.min(Math.max(220, window.innerHeight * 0.38), 380);
    const left = (window.innerWidth - width) / 2;
    const top = (window.innerHeight - height) / 2 - 8;
    const later = (ms: number, fn: () => void) => {
      timers.current.push(window.setTimeout(fn, ms));
    };
    if (reduceMotion) {
      setBox({ w: width, h: height, show: true });
      setName("Ankit Sharma");
      setRole(ROLE);
      setCaret("none");
      setAnkit({ x: window.innerWidth * 0.62, y: window.innerHeight * 0.58 });
      return undefined;
    }
    setAnkit({ x: left, y: top });
    later(240, () => setBox({ w: 0, h: 0, show: true }));
    const start = performance.now() + 320;
    let raf = 0;
    const grow = (now: number) => {
      const t = Math.min(1, (now - start) / 680);
      const eased = 1 - (1 - t) ** 3;
      setBox({ w: width * eased, h: height * eased, show: true });
      setAnkit({ x: left + width * eased, y: top + height * eased });
      if (t < 1) raf = requestAnimationFrame(grow);
    };
    later(320, () => {
      raf = requestAnimationFrame(grow);
    });
    later(1120, () => {
      setCaret("name");
      typeText("Ankit Sharma", 38, setName, timers.current, () => {
        setCaret("role");
        typeText(ROLE, 26, setRole, timers.current, () => {
          setCaret("none");
          setClicking(true);
          setAnkit({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
          later(180, () => setClicking(false));
        });
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      timers.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const size = `${Math.round(box.w)} × ${Math.round(box.h)}`;

  return (
    <div
      className={leaving ? "intro out" : "intro"}
      onClick={onEnter}
      onPointerMove={(event) => setYou({ x: event.clientX, y: event.clientY, on: true })}
    >
      <div className={box.show ? "iframe show" : "iframe"} style={{ width: box.w, height: box.h }} aria-hidden="true">
        <span className="flabel">Ankit Sharma</span>
        <i className="hd-abs tl" />
        <i className="hd-abs tr" />
        <i className="hd-abs bl" />
        <i className="hd-abs br" />
        <div className="itext">
          <strong>
            {name}
            {caret === "name" ? <i className="caret" /> : null}
          </strong>
          <em>
            {role}
            {caret === "role" ? <i className="caret" /> : null}
          </em>
        </div>
        {box.show ? <span className="isize">{size}</span> : null}
      </div>
      <div className={clicking ? "cur ankit click" : "cur ankit on"} style={{ ["--x" as string]: `${ankit.x}px`, ["--y" as string]: `${ankit.y}px` }}>
        {CURSOR}
        <b>Ankit</b>
      </div>
      <div
        className={you.on ? "cur you on" : "cur you"}
        style={{ ["--x" as string]: `${you.x || window.innerWidth * 0.72}px`, ["--y" as string]: `${you.y || window.innerHeight * 0.7}px` }}
      >
        {CURSOR}
        <b>You</b>
      </div>
      <button
        className="skip"
        type="button"
        aria-label={`About opens in ${left} seconds`}
        onClick={(event) => {
          event.stopPropagation();
          onEnter();
        }}
      >
        {left}
      </button>
    </div>
  );
}

function typeText(text: string, ms: number, set: (value: string) => void, timers: number[], done: () => void) {
  let index = 0;
  const tick = () => {
    index += 1;
    set(text.slice(0, index));
    if (index < text.length) timers.push(window.setTimeout(tick, ms));
    else done();
  };
  timers.push(window.setTimeout(tick, ms));
}

function Practice({ open, studyId, onPick }: { open: boolean; studyId: string; onPick: (id: string) => void }) {
  const study = CASES.find((item) => item.id === studyId) ?? CASES[0];
  const index = CASES.findIndex((item) => item.id === study.id);
  const next = CASES[index + 1];
  return (
    <section className={open ? "panel on" : "panel"} aria-label="Practice" hidden={!open}>
      <span className="flabel">Practice</span>
      <i className="hd-abs tl" /><i className="hd-abs tr" /><i className="hd-abs bl" /><i className="hd-abs br" />
      <div className="cs">
        <aside className="idx">
          <div className="idx-head">
            <h2>Practice</h2>
            <p>Work you can put on a release checklist.</p>
          </div>
          <ul className="list">
            {CASES.map((item) => (
              <li key={item.id}>
                <button className="it" type="button" aria-current={item.id === study.id} onClick={() => onPick(item.id)}>
                  <span className="n">{item.n}</span>
                  <span><b>{item.title}</b><small>{item.small}</small></span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
        <div className="view">
          <article className="case">
            <div className="eyebrow">Case {study.n} <i>{study.small}</i></div>
            <h1>{study.title}</h1>
            <p className="lede">{study.lede}</p>
            <p className="intro-copy">{study.intro}</p>
            <dl className="facts">
              {study.facts.map((fact) => (
                <div key={fact.dt}>
                  <dt>{fact.dt}</dt>
                  <dd>{fact.dd}{fact.small ? <small>{fact.small}</small> : null}</dd>
                </div>
              ))}
            </dl>
            <section className="blk">
              <h3>The work</h3>
              <div>
                <ul className="pts">
                  {study.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <div className="chips">
                  {study.chips.map((chip) => <span className="chip" key={chip}>{chip}</span>)}
                </div>
              </div>
            </section>
            <div className="close-row">
              <p>{study.close}</p>
              {next ? (
                <button className="btn" type="button" onClick={() => onPick(next.id)}>Next · {next.title}</button>
              ) : (
                <a className="btn dark" href={`mailto:${EMAIL}`}>Email Ankit</a>
              )}
            </div>
            <div className="faq">
              {FAQS.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Contact({ open }: { open: boolean }) {
  const [mode, setMode] = useState<"time" | "note">("time");
  const days = useRef(upcomingWeekdays(8)).current;
  const [day, setDay] = useState(days[0] ?? "");
  const [time, setTime] = useState(TIMES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const seg = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = seg.current;
    if (!root || !open) return;
    const button = root.querySelector<HTMLButtonElement>(`[data-v="${mode}"]`);
    const thumb = root.querySelector<HTMLElement>(".seg-thumb");
    if (!button || !thumb) return;
    thumb.style.width = `${button.offsetWidth}px`;
    thumb.style.transform = `translateX(${button.offsetLeft}px)`;
  }, [mode, open]);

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
    <section className={open ? "panel on" : "panel"} aria-label="Contact" hidden={!open}>
      <span className="flabel">Contact</span>
      <i className="hd-abs tl" /><i className="hd-abs tr" /><i className="hd-abs bl" /><i className="hd-abs br" />
      <div className="c-scroll">
        <div className="c-head">
          <div>
            <h2>Have a release to clear?</h2>
            <p>Consultations, pre-release clearance, or a Python sprint. Suggest a time, or send a note.</p>
          </div>
          <a className="mail-inline" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
        <div className="mode">
          <div className="seg" ref={seg} role="tablist" aria-label="How to get in touch">
            <span className="seg-thumb" aria-hidden="true" />
            <button type="button" role="tab" data-v="time" aria-selected={mode === "time"} onClick={() => setMode("time")}>Suggest a time</button>
            <button type="button" role="tab" data-v="note" aria-selected={mode === "note"} onClick={() => setMode("note")}>Send a note</button>
          </div>
        </div>
        {mode === "time" ? (
          <div className="time-pane">
            <div className="days">
              {days.map((value) => (
                <button key={value} className="day" type="button" aria-pressed={value === day} onClick={() => setDay(value)}>
                  {formatYmd(value, { weekday: "short" })}
                  <small>{formatYmd(value, { day: "numeric", month: "short" })}</small>
                </button>
              ))}
            </div>
            <h3>Time, India Standard Time</h3>
            <div className="times">
              {TIMES.map((value) => (
                <button key={value} className="time" type="button" aria-pressed={value === time} onClick={() => setTime(value)}>{value}</button>
              ))}
            </div>
            <button className="send" type="button" onClick={emailTime}>Email this time</button>
            <p className="hint">This opens your email to {EMAIL}. Nothing is held on a calendar until you send it. Replies usually land within 48 hours.</p>
          </div>
        ) : (
          <form className="note-pane" onSubmit={emailNote}>
            <div className="fields">
              <div className="field">
                <label htmlFor="note-name">Your name</label>
                <input id="note-name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" maxLength={80} />
              </div>
              <div className="field">
                <label htmlFor="note-email">Your email</label>
                <input id="note-email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" inputMode="email" maxLength={120} />
              </div>
              <div>
                <span className="legend">What do you need</span>
                <div className="needs" style={{ marginTop: 8 }}>
                  {NEEDS.map((value) => (
                    <button key={value} className="need" type="button" aria-pressed={need === value} onClick={() => setNeed(value)}>{value}</button>
                  ))}
                </div>
              </div>
              <div className="field">
                <label htmlFor="note-body">About the release</label>
                <textarea id="note-body" value={message} onChange={(event) => setMessage(event.target.value)} maxLength={800} placeholder="What is shipping, and what is in the way" />
              </div>
            </div>
            {error ? <p className="err">{error}</p> : null}
            <button className="send" type="submit">Send note</button>
            <p className="hint">The note opens in your email app, addressed to Ankit. Pune, India.</p>
          </form>
        )}
      </div>
    </section>
  );
}

function Fallback() {
  return (
    <main className="fallback">
      <img className="hero-img" src="/portrait.jpg" alt="Illustrated portrait of Ankit Sharma" />
      <h1>Ankit Sharma</h1>
      <p className="role">{ROLE} · OSS compliance · Pune</p>
      <p>This browser could not start the 3D gallery. The same work is here as a page.</p>
      <section>
        <h2>About</h2>
        <p>Ankit Sharma is a {ROLE} at Amdocs, based in Pune. For more than a decade he has practiced open-source compliance — Black Duck Protex, Black Duck Hub, Code Centre, and FOSSology — turning license risk into something a release can ship.</p>
        <p>“The best compliance review is the one developers don’t dread.”</p>
      </section>
      <section>
        <h2>Experience</h2>
        {ROLES.map((role) => (
          <article key={role.company}>
            <h3>{role.title}</h3>
            <p className="quiet">{role.company} · {role.when}</p>
            <p>{role.body}</p>
          </article>
        ))}
      </section>
      <section>
        <h2>Practice</h2>
        {CASES.map((item) => (
          <article key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.intro}</p>
          </article>
        ))}
        <ol>
          {STEPS.map((step) => <li key={step.n}><b>{step.title}.</b> {step.body}</li>)}
        </ol>
      </section>
      <section>
        <h2>Off the desk</h2>
        {LIFE.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </section>
      <section>
        <h2>Contact</h2>
        <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        <p className="quiet">Pune, India · replies within 48 hours</p>
      </section>
    </main>
  );
}

function ScreenText() {
  return (
    <div className="sr">
      <h1>Ankit Sharma, {ROLE}</h1>
      <p>Open-source compliance, Python, and AI-assisted review. Pune, India. {EMAIL}.</p>
      {WORKS.map((work) => <p key={work.name}>{work.name}. {work.body}</p>)}
      {CASES.map((item) => <p key={item.id}>{item.title}. {item.intro}</p>)}
      {FAQS.map((item) => <p key={item.q}>{item.q} {item.a}</p>)}
    </div>
  );
}
