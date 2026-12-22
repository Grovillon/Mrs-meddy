/**
 * Small drawing kit for the dishes. Everything is worked out from fixed seeds,
 * so the server and the browser always draw exactly the same picture.
 */
export type Point = [number, number];
export type Tone = "blue" | "pink" | "green" | "yellow";

/** Enamel shades mixed from the site's own pastels. */
export const enamel: Record<Tone, { light: string; base: string; deep: string; shade: string; line: string; well: string }> = {
  blue: { light: "#e9f2f5", base: "#a9c8d4", deep: "#8fb4c2", shade: "#7198a8", line: "#5d8696", well: "#cfe0e7" },
  pink: { light: "#fbecee", base: "#e9b4bb", deep: "#dd9aa3", shade: "#c37e89", line: "#b26c77", well: "#f0cdd2" },
  green: { light: "#eef3e7", base: "#b2c79b", deep: "#94ac7c", shade: "#799162", line: "#677f50", well: "#d2dec4" },
  yellow: { light: "#fbf0d3", base: "#e8c06b", deep: "#d9a441", shade: "#b88730", line: "#a27425", well: "#f0dba6" },
};

export const r1 = (n: number) => Math.round(n * 10) / 10;

/** Repeatable "random" numbers. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A closed, rounded outline through the points. */
export function smooth(points: Point[]) {
  const n = points.length;
  let d = `M${r1(points[0][0])} ${r1(points[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return `${d}Z`;
}

/** An uneven, hand-cut blob. */
export function blob(seed: number, cx: number, cy: number, rx: number, ry: number, wobble = 0.14, corners = 9) {
  const next = rng(seed);
  const turn = next() * Math.PI * 2;
  const points: Point[] = [];
  for (let i = 0; i < corners; i++) {
    const a = turn + (i / corners) * Math.PI * 2;
    const r = 1 - wobble + next() * wobble * 2;
    points.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]);
  }
  return smooth(points);
}

/** A layer seen from the side: flat ends, uneven top and bottom edges. */
export function band(seed: number, x0: number, x1: number, top: number, bottom: number, wave = 2) {
  const next = rng(seed);
  const steps = Math.max(4, Math.round((x1 - x0) / 22));
  const w = (x1 - x0) / steps;
  const edge = (y: number) => Array.from({ length: steps + 1 }, () => r1(y + (next() - 0.5) * 2 * wave));
  const up = edge(top);
  const down = edge(bottom);
  let d = `M${r1(x0)} ${up[0]}`;
  for (let i = 1; i <= steps; i++) {
    const x = x0 + i * w;
    d += `C${r1(x - w / 2)} ${up[i - 1]} ${r1(x - w / 2)} ${up[i]} ${r1(x)} ${up[i]}`;
  }
  d += `L${r1(x1)} ${down[steps]}`;
  for (let i = steps - 1; i >= 0; i--) {
    const x = x0 + i * w;
    d += `C${r1(x + w / 2)} ${down[i + 1]} ${r1(x + w / 2)} ${down[i]} ${r1(x)} ${down[i]}`;
  }
  return `${d}Z`;
}

/** Points scattered inside an ellipse, sorted back to front. */
export function scatter(seed: number, count: number, cx: number, cy: number, rx: number, ry: number, gap: number): Point[] {
  const next = rng(seed);
  const out: Point[] = [];
  for (let tries = 0; out.length < count && tries < count * 60; tries++) {
    const a = next() * Math.PI * 2;
    const r = Math.sqrt(next());
    const p: Point = [r1(cx + Math.cos(a) * rx * r), r1(cy + Math.sin(a) * ry * r)];
    if (out.every((q) => Math.hypot(q[0] - p[0], (q[1] - p[1]) * (rx / ry) * 0.62) > gap)) out.push(p);
  }
  return out.sort((a, b) => a[1] - b[1]);
}

export const poly = (points: Point[]) => `M${points.map((p) => `${r1(p[0])} ${r1(p[1])}`).join("L")}Z`;
