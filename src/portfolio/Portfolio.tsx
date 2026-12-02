import { useCallback, useEffect, useRef, useState } from "react";
import { Cursors, Dock, Help, Inspect, Intro, Mark } from "./Chrome";
import { sections, type SectionId } from "./content";
import { Stage, type Look } from "./Stage";
import "./portfolio.css";

const INTRO_KEY = "ankit-gallery-intro";

function readSection(): SectionId {
  const hash = window.location.hash.replace("#", "");
  if (hash === "about" || hash === "contact" || hash === "works") return hash;
  return "works";
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Portfolio() {
  const [intro, setIntro] = useState(() => {
    try {
      return sessionStorage.getItem(INTRO_KEY) !== "1" && !reducedMotion();
    } catch {
      return !reducedMotion();
    }
  });
  const [section, setSection] = useState<SectionId>(readSection);
  const [index, setIndex] = useState<number | null>(() => (readSection() === "works" ? null : 0));
  const [stepped, setStepped] = useState(false);
  const [help, setHelp] = useState(false);
  const [look, setLook] = useState<Look>({ x: 0, y: 0 });
  const [viewport, setViewport] = useState(() => ({
    w: window.innerWidth,
    narrow: window.innerWidth < 820,
  }));

  const frames = sections[section].frames;
  const indexRef = useRef(index);
  indexRef.current = index;

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, narrow: window.innerWidth < 820 });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.title = `Ankit Sharma — ${sections[section].label}`;
  }, [section]);

  const goSection = useCallback((next: SectionId) => {
    setSection(next);
    setIndex(next === "works" ? null : 0);
    setStepped(false);
    setLook({ x: 0, y: 0 });
    const url = `${window.location.pathname}${window.location.search}#${next}`;
    window.history.replaceState(null, "", url);
  }, []);

  useEffect(() => {
    const onPop = () => {
      const next = readSection();
      setSection(next);
      setIndex(next === "works" ? null : 0);
      setStepped(false);
      setLook({ x: 0, y: 0 });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const move = useCallback(
    (direction: number) => {
      if (!direction) return;
      setStepped(false);
      setLook({ x: 0, y: 0 });
      const max = frames.length - 1;
      setIndex((current) => {
        if (viewport.narrow || section !== "works") {
          const base = current ?? 0;
          return Math.min(max, Math.max(0, base + direction));
        }
        if (current == null) return direction > 0 ? 0 : null;
        const next = current + direction;
        if (next < 0) return null;
        if (next > max) return max;
        return next;
      });
    },
    [frames.length, section, viewport.narrow],
  );

  const activate = useCallback((i: number) => {
    if (indexRef.current !== i) {
      setIndex(i);
      setStepped(false);
      setLook({ x: 0, y: 0 });
      return;
    }
    setStepped(true);
  }, []);

  const read = useCallback((i: number) => {
    setIndex(i);
    setStepped(true);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
      if (event.key === "?" || (event.key === "/" && event.shiftKey)) {
        event.preventDefault();
        setHelp((open) => !open);
        return;
      }
      if (help && event.key === "Escape") {
        setHelp(false);
        return;
      }
      if (event.key === "Escape" && stepped) {
        setStepped(false);
        setLook({ x: 0, y: 0 });
        return;
      }
      if (help) return;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        move(1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        move(-1);
      } else if (event.key === "Home") {
        event.preventDefault();
        setStepped(false);
        setIndex(section === "works" && !viewport.narrow ? null : 0);
      } else if (event.key === "End") {
        event.preventDefault();
        setStepped(false);
        setIndex(frames.length - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [frames.length, help, move, section, stepped, viewport.narrow]);

  const shownIndex = viewport.narrow && index == null ? 0 : index;
  const counter = shownIndex == null ? `– / ${frames.length}` : `${shownIndex + 1} / ${frames.length}`;
  const atStart = section === "works" && !viewport.narrow ? shownIndex == null : (shownIndex ?? 0) === 0;
  const atEnd = (shownIndex ?? -1) >= frames.length - 1;
  const current = shownIndex == null ? null : frames[shownIndex];
  const live =
    shownIndex == null
      ? `Works gallery, ${frames.length} frames. Scroll or use the arrows to walk in.`
      : `${current?.title}. Frame ${shownIndex + 1} of ${frames.length}.`;

  return (
    <div className="gallery">
      <h1 className="sr">Ankit Sharma — open-source compliance, Python, and AI-assisted review</h1>
      <p className="sr" aria-live="polite">
        {live}
      </p>
      <Mark section={sections[section].label} />
      <Stage
        frames={frames}
        index={shownIndex}
        stepped={stepped}
        look={look}
        narrow={viewport.narrow}
        viewportWidth={viewport.w}
        layout={section === "works" ? "corridor" : "row"}
        onActivate={activate}
        onRead={read}
        onMove={move}
        onLook={setLook}
      />
      {stepped && current ? (
        <Inspect
          title={current.title}
          summary={current.summary}
          tags={current.tags}
          showSummary={Boolean(current.image)}
          onClose={() => {
            setStepped(false);
            setLook({ x: 0, y: 0 });
          }}
        />
      ) : null}
      <Dock
        section={section}
        counter={counter}
        atStart={atStart}
        atEnd={atEnd}
        helpOpen={help}
        onSection={goSection}
        onMove={move}
        onHelp={() => setHelp((open) => !open)}
      />
      <Cursors front={intro} />
      <Help open={help} onClose={() => setHelp(false)} />
      {intro ? <Intro onDone={() => setIntro(false)} /> : null}
    </div>
  );
}
