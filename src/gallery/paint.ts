import { LIFE, ROLE, ROLES, SKILLS, STEPS, type WorkDef } from "./content";

export const HEAD = '"Inter Tight", Inter, "Helvetica Neue", Arial, sans-serif';
export const BODY = 'Inter, "Helvetica Neue", Arial, sans-serif';

const INK = "#0B0B0B";
const MUTE = "#8A8A8A";
const LINE = "#E2E2E2";
const CANVAS = "#F5F5F5";
const SEL = "#0D99FF";
const CREAM = "#F4EFE6";

export const CARD_W = 1800;
export const CARD_H = 1125;
export const ABOUT_W = 1500;
export const ABOUT_H = 1700;

function track(g: CanvasRenderingContext2D, value: string) {
  try {
    g.letterSpacing = value;
  } catch {
    /* older canvases ignore letter spacing */
  }
}

function wrap(
  g: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxW: number,
  lh: number,
) {
  const words = text.split(" ");
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (g.measureText(test).width > maxW && line) {
      g.fillText(line, x, y);
      y += lh;
      line = word;
    } else {
      line = test;
    }
  }
  if (line) {
    g.fillText(line, x, y);
    y += lh;
  }
  return y;
}

function round(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

function cover(
  g: CanvasRenderingContext2D,
  img: CanvasImageSource & { width: number; height: number },
  x: number,
  y: number,
  w: number,
  h: number,
  biasY = 0.45,
) {
  const ir = img.width / img.height;
  const r = w / h;
  let dw: number;
  let dh: number;
  let dx: number;
  let dy: number;
  if (ir > r) {
    dh = h;
    dw = h * ir;
    dx = x - (dw - w) / 2;
    dy = y;
  } else {
    dw = w;
    dh = w / ir;
    dx = x;
    dy = y - (dh - h) * biasY;
  }
  g.drawImage(img, dx, dy, dw, dh);
}

function chips(
  g: CanvasRenderingContext2D,
  items: string[],
  x: number,
  y: number,
  maxRight: number,
) {
  g.font = `500 34px ${BODY}`;
  track(g, "-0.3px");
  let cx = x;
  let cy = y;
  for (const item of items) {
    const w = g.measureText(item).width + 56;
    if (cx + w > maxRight && cx > x) {
      cx = x;
      cy += 78;
    }
    round(g, cx, cy, w, 64, 16);
    g.fillStyle = CANVAS;
    g.fill();
    g.strokeStyle = LINE;
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = INK;
    g.fillText(item, cx + 28, cy + 44);
    cx += w + 14;
  }
}

function prepare(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("2d canvas unavailable");
  g.fillStyle = "#FFFFFF";
  g.fillRect(0, 0, w, h);
  g.textAlign = "left";
  g.textBaseline = "alphabetic";
  return { canvas, g };
}

export function makeWorkCanvas(work: WorkDef, index: number, portrait: HTMLImageElement | null) {
  if (work.kind === "portrait") return makePortrait(portrait);
  const { canvas, g } = prepare(CARD_W, CARD_H);
  g.strokeStyle = LINE;
  g.lineWidth = 2;
  g.strokeRect(1, 1, CARD_W - 2, CARD_H - 2);

  if (work.kind === "steps") paintSteps(g);
  else if (work.kind === "life") paintLife(g);
  else paintCard(g, work, index);
  return canvas;
}

function paintCard(g: CanvasRenderingContext2D, work: WorkDef, index: number) {
  const m = 96;
  g.fillStyle = SEL;
  g.font = `500 28px ${BODY}`;
  track(g, "0.4px");
  g.fillText(String(index + 1).padStart(2, "0"), m, 88);

  g.fillStyle = MUTE;
  g.font = `500 32px ${BODY}`;
  track(g, "0.2px");
  g.fillText(work.kicker ?? "", m, 250);

  g.fillStyle = INK;
  g.font = `600 92px ${HEAD}`;
  track(g, "-1.2px");
  wrap(g, work.title ?? work.name, m, 370, CARD_W - m * 2, 100);

  g.fillStyle = "#3A3A3A";
  g.font = `400 36px ${BODY}`;
  track(g, "-0.2px");
  wrap(g, work.body ?? "", m, 560, 1080, 52);

  if (work.chips?.length) chips(g, work.chips, m, CARD_H - 150, CARD_W - m);
}

function paintSteps(g: CanvasRenderingContext2D) {
  const m = 96;
  g.fillStyle = MUTE;
  g.font = `500 32px ${BODY}`;
  g.fillText("The review", m, 120);
  g.fillStyle = INK;
  g.font = `600 84px ${HEAD}`;
  track(g, "-1px");
  g.fillText("Scan to ship", m, 230);

  STEPS.forEach((step, i) => {
    const y = 340 + i * 180;
    g.fillStyle = LINE;
    g.fillRect(m, y, CARD_W - m * 2, 2);
    g.fillStyle = SEL;
    g.font = `600 36px ${HEAD}`;
    track(g, "0.6px");
    g.fillText(step.n, m, y + 96);
    g.fillStyle = INK;
    g.font = `600 48px ${HEAD}`;
    g.fillText(step.title, m + 120, y + 96);
    g.fillStyle = MUTE;
    g.font = `400 34px ${BODY}`;
    g.fillText(step.body, m + 520, y + 92);
  });
}

function paintLife(g: CanvasRenderingContext2D) {
  const m = 96;
  g.fillStyle = MUTE;
  g.font = `500 32px ${BODY}`;
  g.fillText("Between releases", m, 120);
  g.fillStyle = INK;
  g.font = `600 84px ${HEAD}`;
  track(g, "-1px");
  g.fillText("Off the desk", m, 230);
  g.fillStyle = "#3A3A3A";
  g.font = `400 34px ${BODY}`;
  wrap(g, "Depth where the work needs it. The rest of the week is not a status report.", m, 310, 1200, 48);

  LIFE.forEach((item, i) => {
    const col = CARD_W / 3;
    const x = 80 + i * col;
    g.fillStyle = LINE;
    g.fillRect(x, 460, col - 48, 2);
    g.fillStyle = INK;
    g.font = `600 40px ${HEAD}`;
    track(g, "-0.3px");
    wrap(g, item.title, x, 540, col - 70, 50);
    g.fillStyle = MUTE;
    g.font = `400 30px ${BODY}`;
    track(g, "0px");
    wrap(g, item.body, x, 680, col - 70, 44);
  });
}

function makePortrait(portrait: HTMLImageElement | null) {
  const w = portrait?.naturalWidth || 1367;
  const h = portrait?.naturalHeight || 1150;
  const { canvas, g } = prepare(w, h);
  g.fillStyle = CREAM;
  g.fillRect(0, 0, w, h);
  if (portrait) g.drawImage(portrait, 0, 0, w, h);
  else {
    g.fillStyle = INK;
    g.font = `600 120px ${HEAD}`;
    g.fillText("Ankit Sharma", 80, h / 2);
  }
  return canvas;
}

export function makeAboutCanvas(index: number, portrait: HTMLImageElement | null) {
  const { canvas, g } = prepare(ABOUT_W, ABOUT_H);
  g.strokeStyle = LINE;
  g.lineWidth = 2;
  g.strokeRect(1, 1, ABOUT_W - 2, ABOUT_H - 2);
  if (index === 0) paintProfile(g, portrait);
  else if (index === 1) paintBio(g);
  else if (index === 2) paintNumbers(g);
  else paintExperience(g);
  return canvas;
}

function paintProfile(g: CanvasRenderingContext2D, portrait: HTMLImageElement | null) {
  const m = 72;
  const iw = ABOUT_W - m * 2;
  const ih = 1040;
  g.save();
  round(g, m, m, iw, ih, 28);
  g.clip();
  g.fillStyle = CREAM;
  g.fillRect(m, m, iw, ih);
  if (portrait) cover(g, portrait, m, m, iw, ih, 0.42);
  g.restore();

  g.fillStyle = INK;
  g.font = `600 72px ${HEAD}`;
  track(g, "-0.4px");
  g.fillText("Hi, I'm Ankit.", m, 1240);

  g.fillStyle = MUTE;
  g.font = `500 40px ${BODY}`;
  track(g, "-0.2px");
  const y = wrap(g, ROLE, m, 1320, ABOUT_W - m * 2, 52);
  g.font = `500 34px ${BODY}`;
  g.fillText("Pune, India", m, y + 8);
}

function paintBio(g: CanvasRenderingContext2D) {
  const m = 90;
  g.fillStyle = INK;
  g.font = `600 64px ${HEAD}`;
  track(g, "-0.6px");
  let y = wrap(
    g,
    "He lives between the lawyers and the engineers.",
    m,
    180,
    ABOUT_W - m * 2,
    76,
  );

  g.fillStyle = "#3A3A3A";
  g.font = `400 34px ${BODY}`;
  track(g, "-0.15px");
  y = wrap(
    g,
    `Ankit Sharma is a ${ROLE} at Amdocs in Pune. For more than a decade he has practiced open-source compliance — Protex, Hub, Code Centre, and FOSSology — turning license risk into something a release can ship.`,
    m,
    y + 36,
    ABOUT_W - m * 2,
    50,
  );
  y = wrap(
    g,
    "He is a Python developer and an intermediate web developer, comfortable with AI-assisted review. Most compliance work stalls between the two sides of a release. He stays in the middle.",
    m,
    y + 16,
    ABOUT_W - m * 2,
    50,
  );

  g.fillStyle = INK;
  g.font = `500 40px ${HEAD}`;
  track(g, "-0.3px");
  y = wrap(
    g,
    "“The best compliance review is the one developers don’t dread.”",
    m,
    y + 48,
    ABOUT_W - m * 2 - 20,
    54,
  );

  g.fillStyle = MUTE;
  g.font = `500 28px ${BODY}`;
  track(g, "0.4px");
  g.fillText("Depth", m, y + 36);
  chips(
    g,
    SKILLS.map((s) => `${s.name} ${s.value}`),
    m,
    y + 56,
    ABOUT_W - m,
  );
}

function paintNumbers(g: CanvasRenderingContext2D) {
  const rows: [string, string][] = [
    ["10+", "years in OSS compliance"],
    ["4", "companies, each deeper in"],
    ["48h", "to answer a release question"],
  ];
  const m = 90;
  rows.forEach((row, i) => {
    const y = 80 + i * 520;
    if (i) {
      g.fillStyle = LINE;
      g.fillRect(m, y, ABOUT_W - m * 2, 2);
    }
    g.fillStyle = INK;
    g.font = `600 220px ${HEAD}`;
    track(g, "-4px");
    g.fillText(row[0], m, y + 300);
    g.fillStyle = MUTE;
    g.font = `500 36px ${BODY}`;
    track(g, "-0.2px");
    g.textAlign = "right";
    const label = row[1];
    const max = 520;
    g.font = `500 36px ${BODY}`;
    if (g.measureText(label).width > max) g.font = `500 30px ${BODY}`;
    g.fillText(label, ABOUT_W - m, y + 300);
    g.textAlign = "left";
  });
}

function paintExperience(g: CanvasRenderingContext2D) {
  const m = 72;
  const icon = 132;
  const gap = (ABOUT_H - m * 2 - ROLES.length * 340) / (ROLES.length - 1);
  ROLES.forEach((role, i) => {
    const y = m + i * (340 + gap);
    if (i) {
      g.fillStyle = LINE;
      g.fillRect(m, y - gap / 2, ABOUT_W - m * 2, 2);
    }
    if (role.current) {
      g.strokeStyle = SEL;
      g.lineWidth = 4;
      g.strokeRect(m + 18, y + 18, icon - 36, icon - 36);
      g.fillStyle = INK;
      g.font = `600 64px ${HEAD}`;
      g.textAlign = "center";
      g.fillText(role.mark, m + icon / 2, y + icon / 2 + 22);
      g.textAlign = "left";
      const corners = [
        [m + 18, y + 18],
        [m + icon - 18, y + 18],
        [m + 18, y + icon - 18],
        [m + icon - 18, y + icon - 18],
      ];
      for (const [cx, cy] of corners) {
        g.fillStyle = "#FFFFFF";
        g.fillRect(cx - 7, cy - 7, 14, 14);
        g.strokeStyle = SEL;
        g.lineWidth = 3;
        g.strokeRect(cx - 7, cy - 7, 14, 14);
      }
    } else {
      round(g, m, y, icon, icon, 28);
      g.fillStyle = CANVAS;
      g.fill();
      g.lineWidth = 2;
      g.strokeStyle = LINE;
      g.stroke();
      g.fillStyle = INK;
      g.font = `600 60px ${HEAD}`;
      g.textAlign = "center";
      g.fillText(role.mark, m + icon / 2, y + icon / 2 + 22);
      g.textAlign = "left";
    }

    const tx = m + icon + 36;
    g.fillStyle = INK;
    const titleMax = ABOUT_W - m - tx;
    g.font = `600 42px ${HEAD}`;
    track(g, "-0.4px");
    if (g.measureText(role.title).width > titleMax) g.font = `600 32px ${HEAD}`;
    g.fillText(role.title, tx, y + 52);
    g.fillStyle = MUTE;
    g.font = `500 28px ${BODY}`;
    const meta = role.current ? `${role.company} · ${role.when} · Current` : `${role.company} · ${role.when}`;
    g.fillText(meta, tx, y + 96);
    g.fillStyle = "#2A2A2A";
    g.font = `400 30px ${BODY}`;
    wrap(g, role.body, tx, y + 156, ABOUT_W - m - tx, 42);
  });
}
