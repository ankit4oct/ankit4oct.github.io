import { useEffect, useRef } from "react";
import type { FrameData } from "./content";

export type Look = { x: number; y: number };

type StageProps = {
  frames: FrameData[];
  index: number | null;
  stepped: boolean;
  look: Look;
  narrow: boolean;
  viewportWidth: number;
  layout: "corridor" | "row";
  onActivate: (index: number) => void;
  onRead: (index: number) => void;
  onMove: (direction: number) => void;
  onLook: (look: Look) => void;
};

export function Stage({
  frames,
  index,
  stepped,
  look,
  narrow,
  viewportWidth,
  layout,
  onActivate,
  onRead,
  onMove,
  onLook,
}: StageProps) {
  const viewRef = useRef<HTMLDivElement>(null);
  const lookRef = useRef(look);
  lookRef.current = look;
  const suppressClick = useRef(false);

  useEffect(() => {
    const node = viewRef.current;
    if (!node) return;
    let lockedUntil = 0;
    const onWheel = (event: WheelEvent) => {
      const face = (event.target as HTMLElement | null)?.closest?.(".face");
      if (face instanceof HTMLElement && face.scrollHeight > face.clientHeight + 8) {
        const dir = Math.sign(event.deltaY);
        const atTop = face.scrollTop <= 0;
        const atBottom = face.scrollTop + face.clientHeight >= face.scrollHeight - 2;
        if ((dir < 0 && !atTop) || (dir > 0 && !atBottom)) return;
      }
      event.preventDefault();
      const now = performance.now();
      if (now < lockedUntil) return;
      if (Math.abs(event.deltaY) < 4 && Math.abs(event.deltaX) < 4) return;
      lockedUntil = now + 520;
      const direction =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ? Math.sign(event.deltaX) : Math.sign(event.deltaY);
      if (direction) onMove(direction);
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, [onMove]);

  useEffect(() => {
    if (!stepped) return;
    let dragging = false;
    let originX = 0;
    let originY = 0;
    let baseX = 0;
    let baseY = 0;
    const down = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("a, button, summary, input, .dock, .inspect")) return;
      dragging = true;
      originX = event.clientX;
      originY = event.clientY;
      baseX = lookRef.current.x;
      baseY = lookRef.current.y;
      suppressClick.current = false;
    };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - originX;
      const dy = event.clientY - originY;
      if (Math.hypot(dx, dy) > 6) suppressClick.current = true;
      onLook({
        x: clamp(baseX + dx / 16, -16, 16),
        y: clamp(baseY - dy / 20, -10, 10),
      });
    };
    const up = () => {
      dragging = false;
    };
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [onLook, stepped]);

  useEffect(() => {
    const node = viewRef.current;
    if (!node) return;
    let startX = 0;
    let startY = 0;
    const down = (event: PointerEvent) => {
      if (event.pointerType === "mouse") return;
      startX = event.clientX;
      startY = event.clientY;
    };
    const up = (event: PointerEvent) => {
      if (event.pointerType === "mouse" || stepped) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      if (Math.abs(dx) < 64 && Math.abs(dy) < 64) return;
      if ((event.target as HTMLElement | null)?.closest("a, button, summary")) return;
      suppressClick.current = true;
      onMove(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : -1) : dy < 0 ? 1 : -1);
    };
    node.addEventListener("pointerdown", down);
    node.addEventListener("pointerup", up);
    return () => {
      node.removeEventListener("pointerdown", down);
      node.removeEventListener("pointerup", up);
    };
  }, [onMove, stepped]);

  return (
    <div className="viewport" ref={viewRef}>
      <div className="world" style={{ transform: "translate3d(0, 8px, 0)" }}>
        <div
          className="look"
          style={{ transform: stepped ? `rotateX(${look.y}deg) rotateY(${look.x}deg)` : undefined }}
        >
          <div className="floor" aria-hidden="true" />
          {frames.map((frame, i) => {
            const pose = poseFor(i, index, narrow, viewportWidth, frame.width, layout, stepped);
            const focused = index === i;
            return (
              <article
                key={frame.id}
                className={focused ? "frame is-focused" : "frame"}
                style={{
                  width: frame.width,
                  height: frame.height,
                  marginLeft: -frame.width / 2,
                  marginTop: -frame.height / 2,
                  transform: `translate3d(${pose.x}px, 0, 0) rotateY(${pose.rot}deg) scale(${pose.scale})`,
                  zIndex: pose.zIndex,
                  opacity: pose.opacity,
                }}
              >
                <div
                  className={frame.image ? "face image" : "face card"}
                  style={frame.image ? { backgroundImage: `url("${frame.image}")` } : undefined}
                  role={frame.image ? "button" : undefined}
                  tabIndex={frame.image ? 0 : undefined}
                  aria-label={frame.image ? frame.title : undefined}
                  aria-current={focused ? "true" : undefined}
                aria-hidden={index != null && !focused ? true : undefined}
                  onClick={(event) => {
                    if (suppressClick.current) {
                      suppressClick.current = false;
                      return;
                    }
                    const target = event.target as HTMLElement;
                    const interactive = target.closest("a, button, summary, input");
                    if (interactive && interactive !== event.currentTarget) return;
                    if (frame.content && index === i) return;
                    onActivate(i);
                  }}
                  onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onActivate(i);
                    }
                  }}
                >
                  {frame.image ? null : frame.content}
                </div>
                {focused && !stepped ? (
                  <>
                    <div className="selection" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                    <span className="frame-tag">{frame.label}</span>
                    {frame.cue ? (
                      <button
                        type="button"
                        className="cue"
                        onClick={(event) => {
                          event.stopPropagation();
                          onRead(i);
                        }}
                      >
                        {frame.cue}
                      </button>
                    ) : null}
                  </>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function poseFor(
  i: number,
  index: number | null,
  narrow: boolean,
  viewportWidth: number,
  frameWidth: number,
  layout: "corridor" | "row",
  stepped: boolean,
) {
  if (narrow) {
    const focus = index ?? 0;
    const fit = Math.min(1, (viewportWidth - 36) / frameWidth);
    return {
      x: (i - focus) * viewportWidth,
      rot: 0,
      scale: fit,
      opacity: i === focus ? 1 : 0,
      zIndex: i === focus ? 2 : 1,
    };
  }
  if (layout === "row" || index != null) {
    const focus = index ?? 0;
    const delta = i - focus;
    const distance = Math.abs(delta);
    return {
      x: delta * 700,
      rot: Math.max(-12, Math.min(12, delta * -6)),
      scale: distance === 0 ? (stepped ? 1.05 : 1) : 0.9,
      opacity: distance > 2 ? 0 : 1,
      zIndex: 40 - distance,
    };
  }
  const side = i % 2 === 0 ? -1 : 1;
  const depth = Math.floor(i / 2);
  const scale = [0.52, 0.36][Math.min(depth, 1)];
  const xAbs = [470, 168][Math.min(depth, 1)];
  return {
    x: side * xAbs,
    rot: side * (depth === 0 ? -14 : -8),
    scale,
    opacity: depth > 1 ? 0 : 1,
    zIndex: 40 - depth,
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}
