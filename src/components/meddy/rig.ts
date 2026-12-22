/**
 * The puppet: takes a drawn Mrs Meddy (see art.ts) and moves her.
 *
 * It writes straight to the SVG instead of going through React state, because
 * it runs on every animation frame. Tell it what you want with look(), rest(),
 * hurry(), openEyes(), pleased(), thank(); call step(dt) once per frame and she
 * gets there. Her mouth keeps the logo's smile whatever she says.
 */

import { Eyes } from "./eyes";

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const near = (v: number, to: number, rate: number, dt: number) =>
  v + (to - v) * (1 - Math.exp(-rate * dt));
const n1 = (v: number) => v.toFixed(1);

const PARTS = [
  "head", "hairBack", "earR", "earL", "fringe", "features", "brows", "armGL",
  "armGR", "mouth", "nose", "blush", "whisk", "handR",
  "sleeveR", "motion", "swirl", "vortex",
] as const;
type Part = (typeof PARTS)[number];

export class MeddyRig {
  private el: Partial<Record<Part, SVGElement>> = {};

  /** What she is aiming for. */
  want = { yaw: 0, pitch: 0, px: 0, py: 0, brow: 0, blush: 0, tx: 0, ty: 0, pace: 0 };
  /** Where she is now. */
  now = { yaw: 0, pitch: 0, px: 0, py: 0, brow: 0, blush: 0, tx: 0, ty: 0, pace: 0, nose: 1 };

  /** Where the whisk is on its way round the bowl, in radians. */
  phase = Math.PI / 2;
  /** When set, the whisk goes exactly here instead of keeping its own time. */
  drivenPhase: number | null = null;
  /** How wide the whisk circles, in logo pixels. */
  reach = 13;
  /** How far round the batter itself has got: it follows the whisk, a little behind. */
  private spin = Math.PI / 2;

  private t = 0;
  private noseSide = 1;
  private nod = 0;
  private happyFor = 0;
  private eyes: Eyes;

  constructor(svg: SVGElement) {
    for (const part of PARTS) {
      const found = svg.querySelector<SVGElement>(`.m-${part}`);
      if (found) this.el[part] = found;
    }
    this.eyes = new Eyes(svg.querySelector(".m-shut"), svg.querySelector(".m-open"));
    this.draw();
  }

  /** x, y in -1..1: where the cursor or finger is, seen from her nose. */
  look(x: number, y: number) {
    const w = this.want;
    w.yaw = clamp(x, -1, 1);
    w.pitch = clamp(y, -1, 1);
    w.px = clamp(x * 1.5, -1, 1);
    w.py = clamp(y * 1.4, -1, 1);
    w.brow = y < -0.25 ? 1 : 0.35;
  }

  /** Back to the logo's own pose. */
  rest() {
    const w = this.want;
    w.yaw = w.pitch = w.px = w.py = w.brow = 0;
  }

  /** x, y in -1..1 inside the bowl. */
  stir(x: number, y: number) {
    this.want.tx = x < 0 ? x * 62 : x * 26;
    this.want.ty = y * 11;
  }

  hurry(v: number) {
    this.want.pace = clamp(Math.max(this.want.pace, v), 0, 1);
  }
  pleased(seconds = 1.4) {
    this.happyFor = seconds;
    this.nod = 1;
  }
  /** Her eyes open for a moment, then close into her smile again. See eyes.ts for when. */
  openEyes(seconds = 1.4, then?: () => void) {
    this.eyes.show(seconds, then);
  }
  /** When you have said yes to her: a wink, and then all of her smiles. */
  thank() {
    this.eyes.show(0.55, () => this.pleased(2), true);
  }

  /** True once nothing is left to move, so the loop can stop. */
  get settled() {
    const { now: n, want: w } = this;
    return (
      this.nod <= 0 && this.happyFor <= 0 && this.eyes.settled &&
      Math.abs(n.yaw - w.yaw) < 0.004 && Math.abs(n.pitch - w.pitch) < 0.004 &&
      Math.abs(n.px - w.px) < 0.01 && Math.abs(n.py - w.py) < 0.01 && Math.abs(n.blush - w.blush) < 0.01 &&
      Math.abs(n.brow - w.brow) < 0.01 && n.pace < 0.02
    );
  }

  /** The logo's pose, at once and without moving: for reduced motion. */
  freeze(looking?: { x: number; y: number }) {
    if (looking) this.look(looking.x, looking.y);
    else this.rest();
    Object.assign(this.now, this.want, { nose: this.want.yaw < -0.42 ? -1 : 1, pace: 0.4 });
    this.noseSide = this.now.nose;
    this.nod = this.happyFor = 0;
    this.eyes.freeze();
    this.t = 0;
    this.draw();
  }

  step(dt: number) {
    const n = this.now;
    const w = this.want;
    this.t += dt;
    dt = Math.min(dt, 0.05);
    if (this.happyFor > 0) this.happyFor -= dt;
    const happy = this.happyFor > 0;

    n.yaw = near(n.yaw, w.yaw, 7, dt);
    n.pitch = near(n.pitch, w.pitch, 7, dt);
    n.px = near(n.px, w.px, 14, dt);
    n.py = near(n.py, w.py, 14, dt);
    n.brow = near(n.brow, happy ? 0.8 : w.brow, 9, dt);
    n.blush = near(n.blush, happy ? 1 : w.blush, 6, dt);
    n.tx = near(n.tx, w.tx, 9, dt);
    n.ty = near(n.ty, w.ty, 9, dt);
    n.pace = near(n.pace, w.pace, w.pace > n.pace ? 9 : 1.6, dt);
    w.pace = near(w.pace, 0, 2.2, dt);

    if (this.noseSide > 0 && n.yaw < -0.42) this.noseSide = -1;
    else if (this.noseSide < 0 && n.yaw > -0.28) this.noseSide = 1;
    n.nose = near(n.nose, this.noseSide, 22, dt);

    if (this.drivenPhase === null) this.phase += dt * (1.9 + n.pace * 9);
    else this.phase = near(this.phase, this.drivenPhase, 14, dt);

    this.spin = near(this.spin, this.phase, 7, dt);

    if (this.nod > 0) this.nod = Math.max(0, this.nod - dt * 1.7);
    this.eyes.step(dt);
    this.draw();
  }

  draw() {
    const n = this.now;
    const e = this.el;
    const set = (part: Part, v: string) => e[part]?.setAttribute("transform", v);
    const breath = Math.sin(this.t * 1.7) * 1.6;
    const bob = Math.sin(this.nod * Math.PI * 3) * this.nod * 5;
    const fx = n.yaw < 0 ? n.yaw * 36 : n.yaw * 13;
    const fy = n.pitch * 13;

    set("head", `translate(${n1(n.yaw * 7)} ${n1(n.pitch * 4 - breath + bob)}) rotate(${(n.yaw * 4.6).toFixed(2)} 520 556)`);
    set("hairBack", `translate(${n1(-n.yaw * 6)} ${n1(-n.pitch * 4)})`);
    set("earR", `translate(${n1(n.yaw < 0 ? -n.yaw * 8 : -n.yaw * 5)} ${n1(-n.pitch * 4)})`);
    set("earL", `translate(${n1(n.yaw < 0 ? -n.yaw * 8 : 0)} ${n1(-n.pitch * 2)})`);
    set("fringe", `translate(${n1(n.yaw * 8)} ${n1(n.pitch * 5)})`);
    set("features", `translate(${n1(fx)} ${n1(fy)})`);
    set("brows", `translate(${n1(n.yaw < 0 ? -n.yaw * 13 : n.yaw * 2)} ${n1(-n.brow * 7)})`);

    /* The arms of her glasses: the near one shortens as she turns, the far one appears. */
    const ax = 384 - fx;
    const len = 431 - ax;
    e.armGL?.setAttribute("opacity", len > 3 ? "1" : "0");
    if (len > 3) e.armGL?.setAttribute("d", `M${n1(ax)} ${n1(364 - fy)}L431 370`);
    const far = clamp((-n.yaw - 0.22) * 3, 0, 1);
    e.armGR?.setAttribute("opacity", far.toFixed(2));
    if (far) e.armGR?.setAttribute("d", `M641 369L${n1(661 - fx)} ${n1(362 - fy)}`);

    /* Her nose swings to the other side instead of sliding. */
    const m = (x: number) => n1(556 + (x - 556) * n.nose);
    set("nose", `translate(${n1(n.yaw * 5)} ${n1(n.pitch * 3)})`);
    e.nose?.setAttribute("d", `M${m(550)} 386C${m(579)} 385.5 ${m(579)} 421 ${m(543.5)} 422.3`);

    this.eyes.draw(n.px, n.py);

    if (e.blush) {
      /* The far cheek narrows as she turns, so it never reaches the ear. */
      const [bl, br] = e.blush.children;
      const l = Math.max(0, -n.yaw);
      const r = Math.max(0, n.yaw);
      e.blush.style.opacity = (n.blush * 0.55).toFixed(2);
      bl.setAttribute("cx", n1(438 + l * 31));
      bl.setAttribute("rx", n1(23 - l * 8));
      br.setAttribute("cx", n1(630 - r * 8));
      br.setAttribute("rx", n1(19 - r * 5));
    }

    const mouth = 1 + n.blush * 0.06; /* a touch wider when she is pleased */
    set("mouth", `translate(0 ${n1(434 * (1 - mouth))}) scale(1 ${mouth.toFixed(3)})`);

    if (!e.whisk) return; /* At the window, or just her face: nothing to stir. */

    /* Stirring: the tip goes where it is told, the hand and sleeve follow. */
    const A = this.reach + n.pace * 13;
    const tipX = n.tx + Math.cos(this.phase) * A;
    const tipY = n.ty + Math.sin(this.phase) * A * 0.34;
    const r = -tipX * 0.0031;
    const [vx, vy, cs, sn] = [-123, 168, Math.cos(r), Math.sin(r)];
    const dx = tipX + vx - (vx * cs - vy * sn);
    const dy = tipY + vy - (vx * sn + vy * cs);
    const T = `translate(${n1(dx)} ${n1(dy)}) rotate(${(r * 57.3).toFixed(2)} 735 500)`;
    set("whisk", T);
    set("handR", T);
    const P = (x: number, y: number, weight: number) => {
      const X = x - 735;
      const Y = y - 500;
      const qx = 735 + X * cs - Y * sn + dx;
      const qy = 500 + X * sn + Y * cs + dy;
      return `${n1(x + (qx - x) * weight)} ${n1(y + (qy - y) * weight)}`;
    };
    e.sleeveR?.setAttribute(
      "d",
      `M${P(724, 562, 1)}L${P(728, 660, 0.1)}L731 712C${P(850, 713.5, 0.1)} ${P(843, 588, 0.5)} ${P(797, 512, 1)}C${P(785, 545, 1)} ${P(765, 562, 1)} ${P(724, 562, 1)}Z`,
    );
    if (e.motion) e.motion.style.opacity = clamp(0.25 + n.pace * 1.4, 0, 1).toFixed(2);
    set("motion", `translate(${n1(dx * 1.05)} ${n1(dy + Math.sin(this.phase * 2) * 2 * n.pace)})`);
    set("vortex", `rotate(${(this.spin * 57.3).toFixed(1)})`);
    set("swirl", `translate(${n1(n.tx * 0.8 + Math.cos(this.phase - 0.7) * A * 0.5)} ${n1(n.ty * 0.8 + Math.sin(this.phase - 0.7) * A * 0.2)})`);
  }
}
