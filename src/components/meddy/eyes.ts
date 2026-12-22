/**
 * Her eyes. They are shut in her smile, as in the logo, and the two arcs slide about behind
 * her glasses to show where she is looking. They open for a moment only, and for a reason:
 * when she first sees you, when you pick a dish, when you take the whole tray, and just the
 * one of them when you leave her your email.
 */

/** The middle of each eye in the logo's own pixels, shut and open. */
const SHUT = [[480, 369], [599.5, 364]];
const OPEN = [[480, 373], [599.5, 368]];
const n1 = (v: number) => v.toFixed(1);

export class Eyes {
  /** 0 is shut, 1 is open. */
  private now = 0;
  private left = 0;
  private wink = false;
  private then?: () => void;

  constructor(private shut: Element | null, private open: Element | null) {}

  /** Opens them for so many seconds, or only the one for a wink. A new reason takes the place of the last. */
  show(seconds: number, then?: () => void, wink = false) {
    this.left = seconds;
    this.then = then;
    this.wink = wink;
  }

  get settled() {
    return this.left <= 0 && this.now < 0.01;
  }

  freeze() {
    this.now = this.left = 0;
    this.then = undefined;
  }

  step(dt: number) {
    this.now += ((this.left > 0 ? 1 : 0) - this.now) * (1 - Math.exp(-16 * dt));
    if (this.left > 0 && (this.left -= dt) <= 0) this.then?.();
  }

  /** px, py in -1..1: where she is looking. */
  draw(px: number, py: number) {
    for (const i of [0, 1]) {
      const now = this.wink && i === 1 ? 0 : this.now;
      const open = now > 0.5;
      const [seen, hidden] = open ? [this.open, this.shut] : [this.shut, this.open];
      const [cx, cy] = (open ? OPEN : SHUT)[i];
      /* On the way they flatten, change over and grow again. The arcs are taller when she looks up, flatter when she looks down. */
      const lid = Math.max(0.12, Math.abs(now - 0.5) * 2);
      const sx = open ? 1 : 1 - Math.abs(px) * 0.1;
      const sy = open ? lid : lid * (1 - py * 0.16);
      hidden?.children[i].setAttribute("opacity", "0");
      seen?.children[i].setAttribute("opacity", "1");
      seen?.children[i].setAttribute(
        "transform",
        `translate(${n1(px * 9 + cx * (1 - sx))} ${n1(py * 8 + cy * (1 - sy))}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`,
      );
    }
  }
}
