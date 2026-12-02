import { useEffect, useRef, useState } from "react";
import { EMAIL, type SectionId } from "./content";

export function Mark({ section }: { section: string }) {
  return (
    <header className="mark">
      <a href="#works">
        Ankit Sharma <span>/ {section}</span>
      </a>
    </header>
  );
}

const SECTION_ORDER: SectionId[] = ["works", "about", "contact"];

export function Dock({
  section,
  counter,
  atStart,
  atEnd,
  helpOpen,
  onSection,
  onMove,
  onHelp,
}: {
  section: SectionId;
  counter: string;
  atStart: boolean;
  atEnd: boolean;
  helpOpen: boolean;
  onSection: (section: SectionId) => void;
  onMove: (direction: number) => void;
  onHelp: () => void;
}) {
  return (
    <nav className="dock" aria-label="Portfolio">
      {SECTION_ORDER.map((id) => (
        <button key={id} type="button" aria-pressed={section === id} onClick={() => onSection(id)}>
          {id === "works" ? "Works" : id === "about" ? "About" : "Contact"}
        </button>
      ))}
      <button type="button" className="pager" onClick={() => onMove(-1)} disabled={atStart} aria-label="Previous frame">
        <Chevron direction="left" />
      </button>
      <span className="count" aria-hidden="true">
        {counter}
      </span>
      <button type="button" className="pager" onClick={() => onMove(1)} disabled={atEnd} aria-label="Next frame">
        <Chevron direction="right" />
      </button>
      <button type="button" className="pager ask" aria-expanded={helpOpen} aria-label="How this works" onClick={onHelp}>
        ?
      </button>
    </nav>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path
        d={direction === "left" ? "M10 3.5 5.5 8 10 12.5" : "M6 3.5 10.5 8 6 12.5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Cursors({ front = false }: { front?: boolean }) {
  const visitor = useRef<HTMLDivElement>(null);
  const ankit = useRef<HTMLDivElement>(null);
  const [fine, setFine] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    const sync = () => setFine(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = window.innerWidth * 0.58;
    let y = window.innerHeight * 0.62;
    let tx = x;
    let ty = y;
    let raf = 0;
    let t = 0;
    const onMove = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
    };
    if (fine) window.addEventListener("pointermove", onMove);
    const tick = () => {
      t += reduce ? 0 : 0.012;
      if (fine) {
        x += (tx - x) * 0.16;
        y += (ty - y) * 0.16;
      } else {
        x = window.innerWidth * 0.46 + Math.sin(t * 0.7) * 70;
        y = window.innerHeight * 0.58 + Math.cos(t * 0.5) * 36;
      }
      const ax = window.innerWidth * (0.62 + Math.sin(t) * 0.06);
      const ay = window.innerHeight * (0.7 + Math.cos(t * 0.8) * 0.035);
      if (visitor.current) visitor.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ankit.current) ankit.current.style.transform = `translate3d(${ax}px, ${ay}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [fine]);

  return (
    <div className={front ? "cursors front" : "cursors"} aria-hidden="true">
      <div className="cursor visitor" ref={visitor}>
        <Pointer />
        <span>Visitor</span>
      </div>
      <div className="cursor ankit" ref={ankit}>
        <Pointer />
        <span>Ankit</span>
      </div>
    </div>
  );
}

function Pointer() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M2 1.6 13.2 8.1 7.4 9.2 5.2 14.4Z" />
    </svg>
  );
}

export function Help({ open, onClose }: { open: boolean; onClose: () => void }) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) buttonRef.current?.focus();
  }, [open]);
  if (!open) return null;
  return (
    <div className="help-layer" role="presentation" onClick={onClose}>
      <div
        className="help-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="help-title">How this works</h2>
        <p>Scroll or use the arrows below to walk from frame to frame.</p>
        <p>
          Click any frame to step up to it. Drag to look around, <kbd>Esc</kbd> to step back.
        </p>
        <p>Read under a frame opens the note.</p>
        <p className="sign">Ankit</p>
        <p className="sign-role">Sr. Technology Specialist, Amdocs</p>
        <button ref={buttonRef} type="button" className="gotit" onClick={onClose}>
          Got it
        </button>
      </div>
    </div>
  );
}

export function Intro({ onDone }: { onDone: () => void }) {
  const [letter, setLetter] = useState("");
  const [leaving, setLeaving] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    const type = window.setTimeout(() => setLetter("A"), 420);
    const finish = window.setTimeout(close, 2300);
    return () => {
      window.clearTimeout(type);
      window.clearTimeout(finish);
    };
  }, []);

  function close() {
    if (done.current) return;
    done.current = true;
    try {
      sessionStorage.setItem("ankit-gallery-intro", "1");
    } catch {
      /* private mode */
    }
    setLeaving(true);
    window.setTimeout(onDone, 460);
  }

  return (
    <div className={leaving ? "intro leaving" : "intro"} onClick={close}>
      <div className="artboard" role="img" aria-label="Portfolio">
        <span className="art-tag">Portfolio</span>
        <div className="art-handles" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <p className="art-letter">
          {letter}
          <span className="caret" />
        </p>
      </div>
      <button
        type="button"
        className="skip"
        onClick={(event) => {
          event.stopPropagation();
          close();
        }}
      >
        Skip
      </button>
      <p className="sr">Ankit Sharma. The gallery opens in a moment. Activate Skip to enter now.</p>
    </div>
  );
}

export function Inspect({
  title,
  summary,
  tags,
  showSummary,
  onClose,
}: {
  title: string;
  summary: string;
  tags?: string[];
  showSummary: boolean;
  onClose: () => void;
}) {
  return (
    <aside className="inspect">
      <div>
        <strong>{title}</strong>
        {showSummary ? <p>{summary}</p> : null}
        {tags && tags.length > 0 ? (
          <ul>
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}
      </div>
      <a className="inspect-mail" href={`mailto:${EMAIL}`}>
        Email
      </a>
      <button type="button" onClick={onClose}>
        Step back
      </button>
    </aside>
  );
}
