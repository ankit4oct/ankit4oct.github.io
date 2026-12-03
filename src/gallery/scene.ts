import * as THREE from "three";
import { ABOUT_NAMES, WORKS, isRowLayout, type Page } from "./content";
import { ABOUT_H, makeAboutCanvas, makeWorkCanvas } from "./paint";

export type GalleryView = {
  page: Page;
  focus: number;
  entered: boolean;
};

export type GalleryBridge = {
  onFrame: (group: "work" | "about", index: number) => void;
  onOpen: (group: "work" | "about", index: number) => void;
  onStep: (dir: number) => void;
  onFail: () => void;
};

type Anchor = { x: number; y: number; z: number; rot: number };

type Frame = {
  mesh: THREE.Mesh;
  texture: THREE.CanvasTexture;
  group: "work" | "about";
  index: number;
  w: number;
  h: number;
  name: string;
  anchor: Anchor;
};

const EYE = 1.62;
const HALL_HALF = 5.2;
const GAP = 0.9;
const WORK_GAP = 1.8;
const WORK_H = 2.5;

export type GalleryHandle = {
  dispose: () => void;
};

export function createGallery(
  canvas: HTMLCanvasElement,
  labels: HTMLElement,
  sel: SVGSVGElement,
  view: { current: GalleryView },
  bridge: { current: GalleryBridge },
): GalleryHandle {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  } catch {
    bridge.current.onFail();
    return { dispose() {} };
  }
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(document.documentElement.dataset.theme === "dark" ? 0x141414 : 0xf5f5f5);
  const themeObserver = new MutationObserver(() => {
    renderer.setClearColor(document.documentElement.dataset.theme === "dark" ? 0x141414 : 0xf5f5f5);
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(52, 1, 0.3, 220);
  camera.rotation.order = "YXZ";

  const frames: Frame[] = [];
  let alive = true;
  let raf = 0;
  let look = { yaw: 0, pitch: 0 };
  let prevKey = "";
  let snapped = false;
  const current = { x: 0, y: EYE, z: 8, yaw: 0, pitch: 0 };
  let hover = -1;
  let dragging = false;
  let moved = 0;
  let px = 0;
  let py = 0;
  let swipe = 0;
  let wheelAcc = 0;
  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  const hoverPoly = sel.querySelector("#sel-hover") as SVGPolygonElement;
  const boxPoly = sel.querySelector("#sel-box") as SVGPolygonElement;
  const handleEls = [0, 1, 2, 3].map(() => {
    const el = document.createElement("div");
    el.className = "hd";
    el.hidden = true;
    labels.appendChild(el);
    return el;
  });
  const openBtn = document.createElement("button");
  openBtn.type = "button";
  openBtn.className = "go";
  openBtn.innerHTML = '<span class="go-in">Open <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 8 L8 2 M3.5 2 H8 V6.5"/></svg></span>';
  openBtn.hidden = true;
  labels.appendChild(openBtn);

  const nameEls: HTMLButtonElement[] = [];
  const wayPoint = new THREE.Vector3();
  const LOOK_YAW_GAIN = 0.0032;
  const LOOK_PITCH_GAIN = 0.0018;
  const WORKS_YAW_LIMIT = 0.92;
  const way = document.createElement("div");
  way.className = "way";
  way.hidden = true;
  way.setAttribute("aria-hidden", "true");
  way.innerHTML =
    '<div class="way-chip"><div class="way-dial"><svg class="way-rose" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="10.5" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="18" cy="18" r="1.6"/><path d="M18 2.4 21.2 7.6h-6.4Z"/><path d="M18 33.6 14.8 28.4h6.4Z"/><path d="M2.4 18 7.6 14.8v6.4Z"/><path d="M33.6 18 28.4 21.2v-6.4Z"/></svg><span class="way-arm"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 .4 8.8 6.6H1.2Z"/></svg></span></div><span class="way-label">Drag to look</span></div>';
  labels.appendChild(way);

  function ensureNames(n: number) {
    while (nameEls.length < n) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fl";
      const index = nameEls.length;
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        const list = visible();
        const frame = list[index];
        if (!frame) return;
        const focused = view.current.focus === frame.index && (view.current.page === "works" ? frame.group === "work" : frame.group === "about");
        if (focused) bridge.current.onOpen(frame.group, frame.index);
        else bridge.current.onFrame(frame.group, frame.index);
      });
      labels.appendChild(btn);
      nameEls.push(btn);
    }
  }

  openBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const frame = activeFrame();
    if (frame) bridge.current.onOpen(frame.group, frame.index);
  });

  function texOf(source: HTMLCanvasElement) {
    const texture = new THREE.CanvasTexture(source);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    texture.needsUpdate = true;
    return texture;
  }

  function addFrame(source: HTMLCanvasElement, group: "work" | "about", index: number, name: string, worldH: number) {
    const aspect = source.width / source.height;
    const h = worldH;
    const w = worldH * aspect;
    const texture = texOf(source);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: texture }),
    );
    mesh.userData.frame = frames.length;
    scene.add(mesh);
    const frame: Frame = {
      mesh,
      texture,
      group,
      index,
      w,
      h,
      name,
      anchor: { x: 0, y: 0, z: 0, rot: 0 },
    };
    frames.push(frame);
    return frame;
  }

  function layout() {
    const row = isRowLayout();
    const works = frames.filter((f) => f.group === "work");
    const about = frames.filter((f) => f.group === "about");
    if (row) {
      let x = 0;
      for (const frame of works) {
        place(frame, { x: x + frame.w / 2, y: 1.55, z: -8, rot: 0 });
        x += frame.w + GAP;
      }
      x = 80;
      for (const frame of about) {
        place(frame, { x: x + frame.w / 2, y: 1.85, z: -8, rot: 0 });
        x += frame.w + 0.45;
      }
      return;
    }

    const half = Math.ceil(works.length / 2);
    let z = -3.2;
    for (let i = 0; i < half; i++) {
      const frame = works[i];
      z -= frame.w / 2;
      place(frame, { x: -HALL_HALF, y: 1.55, z, rot: Math.PI / 2 });
      z -= frame.w / 2 + WORK_GAP;
    }
    z = -3.2;
    for (let i = works.length - 1; i >= half; i--) {
      const frame = works[i];
      z -= frame.w / 2;
      place(frame, { x: HALL_HALF, y: 1.55, z, rot: -Math.PI / 2 });
      z -= frame.w / 2 + WORK_GAP;
    }

    const pitch = 3.55;
    about.forEach((frame, i) => {
      place(frame, { x: 80 + (i - 1.5) * pitch, y: 1.9, z: 0, rot: 0 });
    });
  }

  function place(frame: Frame, anchor: Anchor) {
    frame.anchor = anchor;
    frame.mesh.position.set(anchor.x, anchor.y, anchor.z);
    frame.mesh.rotation.set(0, anchor.rot, 0);
  }

  function fit(w: number, h: number, maxd: number, vMargin = 1.62) {
    const vf = Math.tan((camera.fov * Math.PI) / 360);
    const aspect = camera.aspect || 1;
    const distV = ((h / 2) * vMargin) / vf;
    const hMargin = aspect < 0.9 ? 1.34 : 1.2;
    const distH = ((w / 2) * hMargin) / (vf * aspect);
    return Math.min(maxd, Math.max(distV, distH));
  }

  type Shot = { pos: readonly [number, number, number]; look: readonly [number, number, number] };

  function pose(page: Page, focus: number, entered: boolean): Shot {
    const row = isRowLayout();
    const works = frames.filter((f) => f.group === "work");
    const about = frames.filter((f) => f.group === "about");
    if (!entered) {
      const base = pose(page, focus, true);
      const dx = base.look[0] - base.pos[0];
      const dz = base.look[2] - base.pos[2];
      const n = Math.hypot(dx, dz) || 1;
      return {
        pos: [base.pos[0] - (dx / n) * 3.2, base.pos[1], base.pos[2] - (dz / n) * 3.2] as const,
        look: base.look,
      };
    }
    if (page === "about" && about.length) {
      if (!row && focus < 0) {
        const span = about[about.length - 1].anchor.x - about[0].anchor.x + about[0].w;
        const d = fit(span, about[0].h, 14, 1.28);
        const mid = (about[0].anchor.x + about[about.length - 1].anchor.x) / 2;
        return { pos: [mid, EYE, d] as const, look: [mid, 1.85, 0] as const };
      }
      const frame = about[Math.max(0, Math.min(about.length - 1, focus))] ?? about[0];
      const d = fit(frame.w, frame.h, 12, 1.38);
      return {
        pos: [frame.anchor.x, EYE, frame.anchor.z + d] as const,
        look: [frame.anchor.x, frame.anchor.y - 0.05, frame.anchor.z] as const,
      };
    }
    if (page === "works" && works.length) {
      if (!row && focus < 0) {
        const far = works.reduce((min, frame) => Math.min(min, frame.anchor.z), 0);
        return { pos: [0, EYE, 4.6] as const, look: [0, 1.7, far] as const };
      }
      const frame = works[Math.max(0, Math.min(works.length - 1, focus))] ?? works[0];
      const nx = Math.sin(frame.anchor.rot);
      const nz = Math.cos(frame.anchor.rot);
      const maxd = row || frame.anchor.rot === 0 ? 16 : 4.4;
      const d = fit(frame.w, frame.h, maxd, frame.group === "work" && frame.anchor.rot === 0 ? 1.35 : 1.55);
      return {
        pos: [frame.anchor.x + nx * d, EYE, frame.anchor.z + nz * d] as const,
        look: [frame.anchor.x, frame.anchor.y - 0.08, frame.anchor.z] as const,
      };
    }
    const ox = page === "practice" ? 160 : page === "contact" ? 220 : 0;
    return { pos: [ox, EYE, 6] as const, look: [ox, 1.7, 0] as const };
  }

  function angles(pos: readonly number[], lookAt: readonly number[]) {
    const dx = lookAt[0] - pos[0];
    const dy = lookAt[1] - pos[1];
    const dz = lookAt[2] - pos[2];
    return {
      yaw: Math.atan2(-dx, -dz),
      pitch: Math.atan2(dy, Math.hypot(dx, dz)),
    };
  }

  function desired() {
    const v = view.current;
    const shot = pose(v.page, v.focus, v.entered);
    const a = angles(shot.pos, shot.look);
    return {
      x: shot.pos[0],
      y: shot.pos[1],
      z: shot.pos[2],
      yaw: a.yaw + look.yaw,
      pitch: a.pitch + look.pitch,
    };
  }

  function apply(dt: number) {
    const key = `${view.current.page}|${view.current.focus}|${view.current.entered}|${isRowLayout() ? 1 : 0}`;
    const pageChanged = prevKey !== "" && prevKey.split("|")[0] !== key.split("|")[0];
    if (key !== prevKey) {
      look = { yaw: 0, pitch: 0 };
      prevKey = key;
    }
    const next = desired();
    const snapNow = reduce || !snapped || pageChanged;
    const k = snapNow ? 1 : 1 - Math.exp(-4.6 * dt);
    current.x += (next.x - current.x) * k;
    current.y += (next.y - current.y) * k;
    current.z += (next.z - current.z) * k;
    current.yaw += (next.yaw - current.yaw) * k;
    current.pitch += (next.pitch - current.pitch) * k;
    snapped = true;
    camera.position.set(current.x, current.y, current.z);
    camera.rotation.set(current.pitch, current.yaw, 0);
  }

  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    layout();
  }

  function visible() {
    const page = view.current.page;
    if (page === "works") return frames.filter((f) => f.group === "work");
    if (page === "about") return frames.filter((f) => f.group === "about");
    return [];
  }

  function activeFrame() {
    const page = view.current.page;
    const focus = view.current.focus;
    if (focus < 0) return null;
    if (page === "works") return frames.find((f) => f.group === "work" && f.index === focus) ?? null;
    if (page === "about") return frames.find((f) => f.group === "about" && f.index === focus) ?? null;
    return null;
  }

  function project(frame: Frame) {
    frame.mesh.updateWorldMatrix(true, false);
    const hw = frame.w / 2;
    const hh = frame.h / 2;
    const local = [
      new THREE.Vector3(-hw, hh, 0),
      new THREE.Vector3(hw, hh, 0),
      new THREE.Vector3(hw, -hh, 0),
      new THREE.Vector3(-hw, -hh, 0),
    ];
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    return local.map((p) => {
      p.applyMatrix4(frame.mesh.matrixWorld);
      const q = p.project(camera);
      return { x: (q.x * 0.5 + 0.5) * w, y: (-q.y * 0.5 + 0.5) * h, z: q.z };
    });
  }

  function facing(frame: Frame) {
    const n = new THREE.Vector3(Math.sin(frame.anchor.rot), 0, Math.cos(frame.anchor.rot));
    const toCam = new THREE.Vector3(
      camera.position.x - frame.anchor.x,
      0,
      camera.position.z - frame.anchor.z,
    );
    return n.dot(toCam) > 0.15;
  }

  function updateLabels() {
    const list = visible();
    const show = view.current.entered && (view.current.page === "works" || view.current.page === "about");
    ensureNames(list.length);
    nameEls.forEach((el, i) => {
      if (!show || i >= list.length) {
        el.hidden = true;
        return;
      }
      const frame = list[i];
      if (!facing(frame)) {
        el.hidden = true;
        return;
      }
      const pts = project(frame);
      if (pts.some((p) => p.z > 1)) {
        el.hidden = true;
        return;
      }
      const angle = Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x);
      const width = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      if (width < 28) {
        el.hidden = true;
        return;
      }
      const focused = view.current.focus === frame.index;
      if (width < 96 && !focused && hover !== i) {
        el.hidden = true;
        return;
      }
      el.hidden = false;
      el.textContent = frame.name;
      el.classList.toggle("on", focused);
      el.style.maxWidth = `${Math.max(72, width)}px`;
      el.style.transform = `translate(${pts[0].x}px, ${pts[0].y}px) rotate(${angle}rad) translateY(-120%)`;
    });

    const focusFrame = show ? activeFrame() : null;
    const hoverFrame = show && hover >= 0 ? (list[hover] ?? null) : null;
    paintPoly(boxPoly, focusFrame);
    paintPoly(hoverPoly, hoverFrame && hoverFrame !== focusFrame ? hoverFrame : null);
    if (focusFrame && facing(focusFrame)) {
      const pts = project(focusFrame);
      handleEls.forEach((el, i) => {
        el.hidden = false;
        el.style.transform = `translate(${pts[i].x}px, ${pts[i].y}px) translate(-50%, -50%)`;
      });
      const midX = (pts[3].x + pts[2].x) / 2;
      const midY = (pts[3].y + pts[2].y) / 2;
      const angle = Math.atan2(pts[2].y - pts[3].y, pts[2].x - pts[3].x);
      openBtn.hidden = focusFrame.group !== "work";
      openBtn.style.transform = `translate(${midX}px, ${midY}px) rotate(${angle}rad) translate(-50%, 12px)`;
    } else {
      handleEls.forEach((el) => {
        el.hidden = true;
      });
      openBtn.hidden = true;
    }
    updateWay();
  }

  function projectPoint(x: number, y: number, z: number) {
    wayPoint.set(x, y, z);
    wayPoint.project(camera);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    return {
      x: (wayPoint.x * 0.5 + 0.5) * w,
      y: (-wayPoint.y * 0.5 + 0.5) * h,
      z: wayPoint.z,
    };
  }

  function restCue() {
    const works = frames.filter((frame) => frame.group === "work");
    if (works.length < 2) return null;
    const y = works[0].anchor.y;
    const z = (works[0].anchor.z + works[1].anchor.z) / 2;
    const pitch = camera.rotation.x;
    const yaw = camera.rotation.y;
    const shot = pose("works", -1, true);
    const a = angles(shot.pos, shot.look);
    camera.rotation.set(a.pitch, a.yaw, 0);
    camera.updateMatrixWorld();
    const mid = projectPoint(0, y, z);
    const left = projectPoint(-1.35, y, z);
    const right = projectPoint(1.35, y, z);
    camera.rotation.set(pitch, yaw, 0);
    camera.updateMatrixWorld();
    const width = Math.hypot(right.x - left.x, right.y - left.y);
    if (mid.z > 1 || width < 88 || width > 460) return null;
    return { x: mid.x, y: mid.y, halfW: 40, halfH: 34 };
  }

  function pointInPoly(x: number, y: number, pts: { x: number; y: number }[]) {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i].x;
      const yi = pts[i].y;
      const xj = pts[j].x;
      const yj = pts[j].y;
      const crosses = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi || 1e-6) + xi;
      if (crosses) inside = !inside;
    }
    return inside;
  }

  function slideCoversCue(cue: { x: number; y: number; halfW: number; halfH: number }, frame: Frame) {
    if (!facing(frame)) return false;
    const pts = project(frame);
    if (pts.some((p) => p.z > 1)) return false;
    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    const spanX = Math.max(...xs) - Math.min(...xs);
    const spanY = Math.max(...ys) - Math.min(...ys);
    if (spanX < 36 && spanY < 36) return false;
    if (spanX > canvas.clientWidth * 1.35 || spanY > canvas.clientHeight * 1.35) return false;
    const halfW = cue.halfW + 18;
    const halfH = cue.halfH + 14;
    const samples = [-1, -0.5, 0, 0.5, 1].flatMap((px) =>
      [-1, 0, 1].map((py) => ({ x: cue.x + px * halfW, y: cue.y + py * halfH })),
    );
    if (samples.some((sample) => pointInPoly(sample.x, sample.y, pts))) return true;
    return pts.some((p) => Math.abs(p.x - cue.x) <= halfW && Math.abs(p.y - cue.y) <= halfH);
  }

  function lookCoversSlides(yaw: number, pitch: number) {
    const cue = restCue();
    if (!cue) return false;
    const shot = pose("works", -1, true);
    const a = angles(shot.pos, shot.look);
    const savedPitch = camera.rotation.x;
    const savedYaw = camera.rotation.y;
    camera.rotation.set(a.pitch + pitch, a.yaw + yaw, 0);
    camera.updateMatrixWorld();
    const hit = frames.some((frame) => frame.group === "work" && slideCoversCue(cue, frame));
    camera.rotation.set(savedPitch, savedYaw, 0);
    camera.updateMatrixWorld();
    return hit;
  }

  function updateWay() {
    const show =
      view.current.entered &&
      view.current.page === "works" &&
      view.current.focus < 0 &&
      !isRowLayout();
    const cue = show ? restCue() : null;
    if (!cue) {
      way.hidden = true;
      return;
    }
    way.hidden = false;
    way.style.transform = `translate(${cue.x}px, ${cue.y}px) translate(-50%, -50%)`;
  }

  function paintPoly(poly: SVGPolygonElement | null, frame: Frame | null) {
    if (!poly) return;
    if (!frame || !facing(frame)) {
      poly.setAttribute("points", "");
      return;
    }
    const pts = project(frame);
    if (pts.some((p) => p.z > 1)) {
      poly.setAttribute("points", "");
      return;
    }
    poly.setAttribute("points", pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" "));
  }

  function pick(clientX: number, clientY: number) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    ray.setFromCamera(pointer, camera);
    const hits = ray.intersectObjects(visible().map((f) => f.mesh));
    if (!hits.length) return null;
    const id = hits[0].object.userData.frame as number;
    return frames[id] ?? null;
  }

  function onPointerDown(event: PointerEvent) {
    if (!view.current.entered) return;
    if (view.current.page === "practice" || view.current.page === "contact") return;
    dragging = true;
    moved = 0;
    swipe = 0;
    px = event.clientX;
    py = event.clientY;
    canvas.setPointerCapture?.(event.pointerId);
  }

  function onPointerMove(event: PointerEvent) {
    if (!dragging) {
      const frame = view.current.entered ? pick(event.clientX, event.clientY) : null;
      const list = visible();
      hover = frame ? list.indexOf(frame) : -1;
      canvas.classList.toggle("pointing", hover >= 0);
      return;
    }
    const dx = event.clientX - px;
    const dy = event.clientY - py;
    px = event.clientX;
    py = event.clientY;
    moved += Math.abs(dx) + Math.abs(dy);
    swipe += dx;
    if (moved < 6) return;
    if (isRowLayout()) return;
    const overview = view.current.page === "works" && view.current.focus < 0;
    const prevYaw = look.yaw;
    const prevPitch = look.pitch;
    look.yaw -= dx * (overview ? LOOK_YAW_GAIN : 0.0024);
    look.pitch -= dy * LOOK_PITCH_GAIN;
    const yawLimit = overview ? WORKS_YAW_LIMIT : 0.55;
    look.yaw = Math.max(-yawLimit, Math.min(yawLimit, look.yaw));
    look.pitch = Math.max(-0.35, Math.min(0.35, look.pitch));
    if (overview && lookCoversSlides(look.yaw, look.pitch)) {
      let loYaw = prevYaw;
      let hiYaw = look.yaw;
      for (let i = 0; i < 10; i++) {
        const mid = (loYaw + hiYaw) / 2;
        if (lookCoversSlides(mid, prevPitch)) hiYaw = mid;
        else loYaw = mid;
      }
      let loPitch = prevPitch;
      let hiPitch = look.pitch;
      for (let i = 0; i < 10; i++) {
        const mid = (loPitch + hiPitch) / 2;
        if (lookCoversSlides(loYaw, mid)) hiPitch = mid;
        else loPitch = mid;
      }
      look.yaw = loYaw;
      look.pitch = loPitch;
    }
  }

  function onPointerUp(event: PointerEvent) {
    if (!dragging) return;
    dragging = false;
    if (moved < 8) {
      const frame = pick(event.clientX, event.clientY);
      if (!frame) return;
      const focused = view.current.focus === frame.index && ((view.current.page === "works" && frame.group === "work") || (view.current.page === "about" && frame.group === "about"));
      if (focused) bridge.current.onOpen(frame.group, frame.index);
      else bridge.current.onFrame(frame.group, frame.index);
      return;
    }
    if (isRowLayout() && Math.abs(swipe) > 36) bridge.current.onStep(swipe < 0 ? 1 : -1);
  }

  function onWheel(event: WheelEvent) {
    const page = view.current.page;
    if (!view.current.entered || page === "practice" || page === "contact") return;
    if ((event.target as HTMLElement | null)?.closest?.(".panel, .note")) return;
    event.preventDefault();
    wheelAcc += event.deltaY;
    const threshold = Math.abs(event.deltaY) > 40 ? 40 : 80;
    if (Math.abs(wheelAcc) < threshold) return;
    const dir = wheelAcc > 0 ? 1 : -1;
    wheelAcc = 0;
    bridge.current.onStep(dir);
  }

  function onResize() {
    resize();
  }

  let last = performance.now();
  function tick(now: number) {
    if (!alive) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    apply(dt);
    renderer.render(scene, camera);
    updateLabels();
    raf = requestAnimationFrame(tick);
  }

  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("resize", onResize);

  function fail(error?: unknown) {
    console.error(error);
    bridge.current.onFail();
  }

  void (async () => {
    try {
      const portrait = await loadPortrait();
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 2200)),
      ]);
      if (!alive) return;
      WORKS.forEach((work, index) => {
        addFrame(makeWorkCanvas(work, index), "work", index, work.name, WORK_H);
      });
      ABOUT_NAMES.forEach((name, index) => {
        const source = makeAboutCanvas(index, portrait);
        const worldH = 3.2 * (source.height / ABOUT_H);
        addFrame(source, "about", index, name, worldH);
      });
      resize();
      const startPage = view.current.page;
      const startFocus = view.current.focus;
      const shot = pose(startPage, startFocus, false);
      const a = angles(shot.pos, shot.look);
      current.x = shot.pos[0];
      current.y = shot.pos[1];
      current.z = shot.pos[2];
      current.yaw = a.yaw;
      current.pitch = a.pitch;
      prevKey = `${startPage}|${startFocus}|false|${isRowLayout() ? 1 : 0}`;
      raf = requestAnimationFrame(tick);
    } catch (error) {
      fail(error);
    }
  })();

  return {
    dispose() {
      alive = false;
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      themeObserver.disconnect();
      way.remove();
      for (const frame of frames) {
        frame.texture.dispose();
        frame.mesh.geometry.dispose();
        (frame.mesh.material as THREE.Material).dispose();
      }
    renderer.dispose();
    labels.replaceChildren();
  },
  };
}

function loadPortrait() {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = "/portrait.jpg";
  });
}
