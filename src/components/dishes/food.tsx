import { TRAY } from "./cookware";
import { band, blob, poly, r1, rng, scatter, type Point } from "./draw";

/** The food itself. Natural colours, kept a little soft so they sit with the site's pastels. */

/* ---------- pieces ---------- */

export function Onion({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 -20C13 -18 22 -8 22 3C22 14 12 20 0 20C-12 20 -22 14 -22 3C-22 -8 -13 -18 0 -20Z" fill="#f0cd98" />
      <path d="M2 -20C14 -17 22 -8 22 3C22 14 12 20 0 20C11 10 12 -8 2 -20Z" fill="#d99a58" fillOpacity="0.75" />
      <path d="M-1 -19C-9 -8 -10 8 -5 19M1 -19C7 -8 8 8 5 19" fill="none" stroke="#b9743c" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M-15 -3C-14 -8 -11 -11 -8 -13" fill="none" stroke="#fff6e2" strokeWidth="4.5" strokeLinecap="round" />
    </g>
  );
}

export function Beef({ x, y, s = 1, r = 0, seed = 1 }: { x: number; y: number; s?: number; r?: number; seed?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d={blob(seed, 0, 3, 31, 21, 0.13, 7)} fill="#5b2c20" />
      <path d={blob(seed, 0, -2, 29, 17, 0.13, 7)} fill="#8a5140" />
      <path d="M-16 -5C-6 -9 6 -9 16 -5M-14 3C-5 0 8 0 17 4" fill="none" stroke="#6b392b" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M-17 -9C-12 -13 -5 -14 1 -14" fill="none" stroke="#e0a386" strokeWidth="3.6" strokeLinecap="round" />
    </g>
  );
}

export function BayLeaf({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-34 0C-18 -15 16 -15 34 0C16 13 -18 13 -34 0Z" fill="#7c8f5a" />
      <path d="M-34 0C-18 -15 16 -15 34 0Z" fill="#93a66d" />
      <path d="M-40 1L32 0" stroke="#5f7142" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

export function Wedge({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-34 8C-26 -16 18 -22 36 -4C28 16 -12 22 -34 8Z" fill="#c98a35" />
      <path d="M-34 6C-26 -16 18 -22 36 -6C18 -4 -10 -2 -34 6Z" fill="#f3cf79" />
      <path d="M-20 -4C-6 -12 12 -14 24 -9" fill="none" stroke="#fbe6ae" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

export function Sprig({ x, y, r = 0, s = 1, color = "#7d9a5a" }: { x: number; y: number; r?: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round">
      <path d="M-16 6C-8 2 4 -2 16 -6M-9 3L-12 -5M-4 1L-4 -8M2 -1L4 -10M8 -3L12 -11M-6 2L-3 9M1 0L5 8M8 -3L13 4" />
    </g>
  );
}

export function Bean({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-28 2C-30 -15 -11 -21 4 -18C21 -16 32 -6 28 7C25 18 13 16 5 12C-4 9 -8 18 -17 16C-24 14 -27 9 -28 2Z" fill="#f6e6ca" />
      <path d="M28 7C25 18 13 16 5 12C-4 9 -8 18 -17 16C-24 14 -27 9 -28 2C-20 8 -12 6 -4 3C6 0 18 8 28 7Z" fill="#cfa06a" fillOpacity="0.6" />
      <path d="M-17 -8C-11 -13 -3 -14 5 -12" fill="none" stroke="#fffaf0" strokeWidth="4.6" strokeLinecap="round" />
    </g>
  );
}

export function Carrot({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="3" rx="19" ry="12" fill="#c7682a" />
      <ellipse cx="0" cy="0" rx="19" ry="12" fill="#ec9444" />
      <ellipse cx="0" cy="0" rx="9" ry="5.6" fill="#f6b46d" />
    </g>
  );
}

export function LemonSlice({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <ellipse cx="0" cy="4" rx="31" ry="20" fill="#c99322" />
      <ellipse cx="0" cy="0" rx="31" ry="20" fill="#f0c843" />
      <ellipse cx="0" cy="0" rx="26.5" ry="16.6" fill="#fff8de" />
      {[0, 60, 120, 180, 240, 300].map((a) => {
        const t = (a * Math.PI) / 180;
        const w = 0.44;
        const p = (k: number, q: number) => `${r1(Math.cos(t + k) * 24 * q)} ${r1(Math.sin(t + k) * 14.8 * q)}`;
        return <path key={a} d={`M${p(0, 0.14)}L${p(-w, 0.94)}Q${p(0, 1.08)} ${p(w, 0.94)}Z`} fill="#f8dd6c" />;
      })}
    </g>
  );
}

/** A roast chicken leg, skin side up. */
export function ChickenLeg({ x, y, r = 0, s = 1, flip = false }: { x: number; y: number; r?: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-70 14C-66 50 24 58 74 34C92 28 108 26 116 18L104 0L-60 0Z" fill="#7a4212" fillOpacity="0.34" />
      <path d="M96 -8C104 -20 124 -14 119 -1C130 4 125 21 111 18C103 26 91 17 95 8Z" fill="#fbf0dc" />
      <path d="M95 8C101 14 112 10 119 -1C130 4 125 21 111 18C103 26 91 17 95 8Z" fill="#d9bd92" fillOpacity="0.7" />
      <path d="M-66 8C-70 -28 -30 -48 8 -42C40 -37 54 -20 76 -10C88 -5 99 -7 104 0C108 8 103 17 94 18C82 20 72 24 56 31C20 47 -62 46 -66 8Z" fill="#cd8433" />
      <path d="M-66 8C-62 28 -30 32 6 26C40 20 64 6 104 6C106 13 102 17 94 18C82 20 72 24 56 31C20 47 -62 46 -66 8Z" fill="#96521f" fillOpacity="0.72" />
      <path d="M-46 -14C-34 -30 -8 -35 14 -29" fill="none" stroke="#f6cf8b" strokeWidth="8" strokeLinecap="round" />
      <path d="M34 -20C44 -15 54 -10 64 -6" fill="none" stroke="#e6a856" strokeWidth="6" strokeLinecap="round" />
      <g fill="#8a4a1c" fillOpacity="0.55"><ellipse cx="-20" cy="-6" rx="11" ry="5" /><ellipse cx="18" cy="-8" rx="7" ry="3.6" /><ellipse cx="-44" cy="8" rx="6" ry="4" /></g>
      <g fill="#7d9a5a">{[[-30, -20, 20], [-8, -14, -30], [6, 2, 40], [30, -4, 10], [-34, 2, -20], [48, 4, 30]].map(([a, b, t], i) => <ellipse key={i} cx={a} cy={b} rx="4.6" ry="2.2" transform={`rotate(${t} ${a} ${b})`} />)}</g>
    </g>
  );
}

/** Green flecks, or any other scattered seasoning. */
export function Flecks({ seed, n, cx, cy, rx, ry, color = "#7d9a5a", size = 3.4 }: { seed: number; n: number; cx: number; cy: number; rx: number; ry: number; color?: string; size?: number }) {
  const next = rng(seed + 99);
  return (
    <g fill={color}>
      {scatter(seed, n, cx, cy, rx, ry, 12).map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={size} ry={size * 0.55} transform={`rotate(${Math.round(next() * 180)} ${x} ${y})`} />
      ))}
    </g>
  );
}

/** A stuffed tomato: the top is a lid, with rice underneath. */
export function Tomato({ x, y, s = 1, lean = 6, i = 0 }: { x: number; y: number; s?: number; lean?: number; i?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-38 -56C-58 -46 -62 -10 -46 8C-30 22 30 22 46 8C62 -10 58 -46 38 -56Z" fill="#cf553d" />
      <path d="M38 -56C58 -46 62 -10 46 8C36 16 14 19 -4 18C30 8 44 -22 30 -56Z" fill="#a93c2a" fillOpacity="0.6" />
      <path d="M-46 -30C-49 -20 -48 -10 -44 -3" fill="none" stroke="#f6b39c" strokeWidth="6" strokeLinecap="round" />
      <path d="M8 -48C12 -30 11 -12 5 4" fill="none" stroke="#a93c2a" strokeOpacity="0.5" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="0" cy="-56" rx="39" ry="13" fill="#a63a28" />
      <Rice seed={11 + i} rx={33} ry={15} y={-60} />
      <g className="cap" style={{ "--i": i, "--lean": `${lean}deg` } as React.CSSProperties}>
        <path d="M-43 -58C-42 -78 -22 -90 0 -90C22 -90 42 -78 43 -58C28 -46 -28 -46 -43 -58Z" fill="#dd644a" />
        <path d="M-43 -58C-28 -46 28 -46 43 -58C40 -50 24 -42 0 -42C-24 -42 -40 -50 -43 -58Z" fill="#a93c2a" />
        <path d="M-29 -72C-24 -79 -16 -83 -8 -84" fill="none" stroke="#f9c5b2" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M0 -87C-9 -92 -18 -89 -23 -83C-14 -82 -7 -80 0 -76C7 -80 15 -82 24 -84C18 -91 9 -92 0 -87Z" fill="#7b9356" />
        <path d="M0 -86C0 -93 3 -98 7 -101" fill="none" stroke="#5f7542" strokeWidth="6" strokeLinecap="round" />
      </g>
    </g>
  );
}

/** A stuffed pepper, standing up. */
export function Pepper({ x, y, s = 1, lean = -7, i = 0, color = "green" }: { x: number; y: number; s?: number; lean?: number; i?: number; color?: "green" | "gold" }) {
  const c = color === "green"
    ? { body: "#8fab63", shade: "#65803f", light: "#dbe8bd", cap: "#9db872", in: "#5c7538" }
    : { body: "#e3a440", shade: "#b87722", light: "#fbe3a9", cap: "#ecb357", in: "#a86a1c" };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-40 -84C-56 -64 -52 -18 -36 4C-26 18 -10 10 0 12C10 10 26 18 36 4C52 -18 56 -64 40 -84Z" fill={c.body} />
      <path d="M40 -84C56 -64 52 -18 36 4C28 15 14 11 4 11C26 -4 32 -48 20 -84Z" fill={c.shade} fillOpacity="0.55" />
      <path d="M-12 -76C-18 -48 -14 -18 -4 6M18 -76C22 -48 18 -20 8 6" fill="none" stroke={c.shade} strokeOpacity="0.65" strokeWidth="3" strokeLinecap="round" />
      <path d="M-40 -56C-42 -42 -40 -28 -36 -18" fill="none" stroke={c.light} strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="0" cy="-84" rx="41" ry="13" fill={c.in} />
      <Rice seed={31 + i} rx={34} ry={15} y={-88} />
      <g className="cap" style={{ "--i": i, "--lean": `${lean}deg` } as React.CSSProperties}>
        <path d="M-45 -86C-46 -104 -28 -114 -14 -110C-6 -116 8 -116 16 -110C30 -114 46 -104 45 -86C30 -74 -30 -74 -45 -86Z" fill={c.cap} />
        <path d="M-45 -86C-30 -74 30 -74 45 -86C42 -78 24 -70 0 -70C-24 -70 -42 -78 -45 -86Z" fill={c.in} />
        <path d="M-32 -98C-28 -103 -22 -105 -16 -104" fill="none" stroke={c.light} strokeWidth="5" strokeLinecap="round" />
        <path d="M-1 -108C-3 -120 2 -128 12 -132" fill="none" stroke="#5f7542" strokeWidth="9" strokeLinecap="round" />
        <path d="M-12 -108C-6 -112 8 -112 13 -107C8 -103 -6 -103 -12 -108Z" fill="#6f8a4a" />
      </g>
    </g>
  );
}

function Rice({ seed, rx, ry, y }: { seed: number; rx: number; ry: number; y: number }) {
  const next = rng(seed);
  return (
    <g>
      <path d={blob(seed, 0, y, rx, ry, 0.06, 10)} fill="#f4e2b8" />
      {scatter(seed, 20, 0, y - 1, rx * 0.86, ry * 0.8, 7).map(([gx, gy], k) => (
        <ellipse
          key={k}
          cx={gx}
          cy={gy}
          rx="4.6"
          ry="2.1"
          fill={k % 5 === 0 ? "#7d9a5a" : k % 7 === 0 ? "#cf6a4c" : "#fffaf0"}
          transform={`rotate(${Math.round(next() * 160 - 80)} ${gx} ${gy})`}
        />
      ))}
    </g>
  );
}

/* ---------- things baked in a deep tray ---------- */

export type Bake = "moussaka" | "pastitsio" | "galaktoboureko" | "pie";

export const crusts: Record<Bake, { base: string; light: string; brown: string; dark: string; cut: string }> = {
  moussaka: { base: "#f0cb7f", light: "#fbe6b1", brown: "#cf8638", dark: "#955021", cut: "#bd8238" },
  pastitsio: { base: "#f3d38d", light: "#fcebbf", brown: "#d99543", dark: "#a8622a", cut: "#c48b41" },
  pie: { base: "#eec275", light: "#fae4ae", brown: "#d39240", dark: "#a5662a", cut: "#a06a2c" },
  galaktoboureko: { base: "#e0a243", light: "#f7d58a", brown: "#c57f2b", dark: "#a5641f", cut: "#9c5f1e" },
};

/** The browning on a crust fades out at its edges. Every drawing that uses <Crust> needs these once. */
export function BakeDefs({ id, bake }: { id: string; bake: Bake }) {
  const c = crusts[bake];
  return ([["light", c.light, 0.25], ["brown", c.brown, 0.2], ["dark", c.dark, 0.05]] as const).map(([name, color, core]) => (
    <radialGradient key={name} id={`${id}-${name}`}>
      <stop offset={core} stopColor={color} />
      <stop offset="0.62" stopColor={color} stopOpacity="0.62" />
      <stop offset="1" stopColor={color} stopOpacity="0" />
    </radialGradient>
  ));
}

/** The browned top of a bake, clipped to whatever shape it covers. It catches most at the edges, as it does in an oven. */
export function Crust({ id, bake, seed, box, n = 26, s = 1 }: { id: string; bake: Bake; seed: number; box: [number, number, number, number]; n?: number; s?: number }) {
  const c = crusts[bake];
  const [x0, y0, x1, y1] = box;
  const [cx, cy, rx, ry] = [(x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2];
  const next = rng(seed + 5);
  const spots: { x: number; y: number; w: number; edge: number; turn: number }[] = [];
  for (let tries = 0; spots.length < n && tries < n * 40; tries++) {
    const x = x0 + next() * (x1 - x0);
    const y = y0 + next() * (y1 - y0);
    const edge = Math.max(Math.abs(x - cx) / rx, Math.abs(y - cy) / ry);
    if (next() > 0.22 + edge * 0.7) continue;
    spots.push({ x, y, w: (9 + next() * 21) * s, edge, turn: next() * 24 - 12 });
  }
  const spot = (key: string, x: number, y: number, w: number, flat: number, fill: string, opacity: number, turn = 0) => (
    <ellipse key={key} cx={r1(x)} cy={r1(y)} rx={r1(w)} ry={r1(w * flat)} fill={`url(#${id}-${fill})`} fillOpacity={r1(opacity)} transform={turn ? `rotate(${Math.round(turn)} ${r1(x)} ${r1(y)})` : undefined} />
  );
  return (
    <>
      <rect x={r1(x0 - 10)} y={r1(y0 - 10)} width={r1(x1 - x0 + 20)} height={r1(y1 - y0 + 20)} fill={c.base} />
      {spots.slice(0, Math.ceil(n / 3)).map((p, i) => spot(`l${i}`, cx * 2 - p.x, cy * 2 - p.y, p.w * 2.1, 0.4, "light", 1))}
      {spots.map((p, i) => spot(`b${i}`, p.x, p.y, p.w * 1.65, 0.44, "brown", 0.55 + p.edge * 0.4, p.turn))}
      {spots.filter((p, i) => i % 2 === 0 && p.edge > 0.35).map((p, i) => spot(`d${i}`, p.x + 2, p.y + 1, p.w * 1.05, 0.42, "dark", 0.8, p.turn))}
      <g fill={c.dark} fillOpacity="0.5">
        {scatter(seed + 9, Math.round(n * 0.9), cx, cy, rx, ry, 9 * s).map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx={r1((1.2 + (i % 4) * 0.5) * s)} ry={r1((0.8 + (i % 3) * 0.3) * s)} />
        ))}
      </g>
    </>
  );
}

/** The cut face of a piece: what is inside, layer by layer. `y` is its top edge, `h` its height. */
export function Layers({ bake, seed, x0, x1, y, h }: { bake: Bake; seed: number; x0: number; x1: number; y: number; h: number }) {
  const at = (part: number) => y + h * part;
  const next = rng(seed + 3);
  const w = x1 - x0;
  const c = crusts[bake];

  if (bake === "galaktoboureko") {
    return (
      <g>
        <path d={band(seed, x0, x1, at(0), at(1), 1)} fill="#f7dd8f" />
        <path d={band(seed + 1, x0, x1, at(0.2), at(0.46), 2)} fill="#fbeab4" />
        {[0.02, 0.09, 0.16, 0.86, 0.93].map((p, i) => (
          <path key={i} d={band(seed + 10 + i, x0, x1, at(p), at(p + 0.05), 1.4)} fill={i % 2 ? "#e9b75c" : "#c98330"} />
        ))}
      </g>
    );
  }

  const mince = (top: number, bottom: number, s: number) => {
    const count = Math.round(w / 9);
    return (
      <g>
        <path d={band(s, x0, x1, at(top), at(bottom), 2)} fill="#8b4a35" />
        {Array.from({ length: count }, (_, i) => {
          const x = x0 + 6 + next() * (w - 12);
          const yy = at(top) + 4 + next() * (h * (bottom - top) - 8);
          return <ellipse key={i} cx={r1(x)} cy={r1(yy)} rx={r1(3 + next() * 3)} ry={r1(2.2 + next() * 1.6)} fill={i % 3 ? "#a9634a" : "#6c3425"} />;
        })}
      </g>
    );
  };

  if (bake === "pastitsio") {
    const row = (part: number, offset: number) => {
      const size = h * 0.125;
      const count = Math.round(w / (size * 2.05));
      const gap = w / count;
      return Array.from({ length: count }, (_, i) => {
        const x = x0 + gap * (i + 0.5) + (offset && i < count - 1 ? gap / 2 : 0);
        return (
          <g key={`${part}-${i}`}>
            <circle cx={r1(x)} cy={r1(at(part))} r={r1(size)} fill="#f6e0a2" />
            <circle cx={r1(x)} cy={r1(at(part))} r={r1(size)} fill="none" stroke="#d3a551" strokeWidth="2" />
            <circle cx={r1(x)} cy={r1(at(part))} r={r1(size * 0.42)} fill="#b98236" />
          </g>
        );
      });
    };
    return (
      <g>
        <path d={band(seed, x0, x1, at(0), at(1), 1)} fill="#e2b562" />
        {row(0.87, 0)}
        {row(0.66, 1)}
        {mince(0.42, 0.58, seed + 2)}
        <path d={band(seed + 4, x0, x1, at(0.02), at(0.46), 2.4)} fill="#fbe9bd" />
        <path d={band(seed + 5, x0, x1, at(0), at(0.12), 1.6)} fill={c.brown} />
        <path d={band(seed + 6, x0, x1, at(0.09), at(0.15), 1.6)} fill={c.light} />
      </g>
    );
  }

  return (
    <g>
      <path d={band(seed, x0, x1, at(0.7), at(1), 1)} fill="#efcf83" />
      <path d={`M${r1(x0 + w * 0.3)} ${r1(at(0.84))}V${r1(at(0.99))}M${r1(x0 + w * 0.67)} ${r1(at(0.83))}V${r1(at(0.99))}`} stroke="#cf9f4d" strokeWidth="2.4" strokeLinecap="round" />
      <path d={band(seed + 1, x0, x1, at(0.72), at(0.83), 1.8)} fill="#5a3a52" />
      <path d={band(seed + 2, x0, x1, at(0.745), at(0.805), 1.4)} fill="#c5a878" />
      {mince(0.46, 0.75, seed + 3)}
      <path d={band(seed + 6, x0, x1, at(0.4), at(0.51), 1.8)} fill="#5a3a52" />
      <path d={band(seed + 7, x0, x1, at(0.425), at(0.485), 1.4)} fill="#c5a878" />
      <path d={band(seed + 8, x0, x1, at(0.03), at(0.42), 2.6)} fill="#fbecc6" />
      <path d={band(seed + 9, x0, x1, at(0), at(0.11), 1.6)} fill={c.brown} />
      <path d={band(seed + 10, x0, x1, at(0.085), at(0.14), 1.6)} fill={c.light} />
    </g>
  );
}

/** How tall a piece is, and how far it comes up. Keep LIFT in step with dishes.css. */
export const PIECE = 84;

/** Everything in a deep tray, with one piece cut free and ready to lift on a server. */
/** The neck and wooden handle of whatever is lifting the piece out. x, y: where the piece ends. */
export function Handle({ x, y }: { x: number; y: number }) {
  return (
    <>
      <path d={`M${r1(x - 6)} ${r1(y + 4)}C${r1(x + 18)} ${r1(y + 2)} ${r1(x + 16)} ${r1(y - 26)} ${r1(x + 14)} ${r1(y - 60)}`} fill="none" stroke="#aeb6ba" strokeWidth="9" strokeLinecap="round" />
      <path d={`M${r1(x + 13)} ${r1(y - 62)}L${r1(x + 86)} ${r1(y - 150)}`} stroke="#9a6a3a" strokeWidth="21" strokeLinecap="round" />
      <path d={`M${r1(x + 13)} ${r1(y - 64)}L${r1(x + 85)} ${r1(y - 151)}`} stroke="#cf9c62" strokeWidth="14" strokeLinecap="round" />
    </>
  );
}

export function TrayBake({ id, bake, seed, whole = false }: { id: string; bake: Bake; seed: number; whole?: boolean }) {
  const { backY, midY, frontY, back, mid, front } = TRAY;
  const third = (edge: readonly [number, number], i: number) => edge[0] + ((edge[1] - edge[0]) * i) / 3;
  const c = crusts[bake];
  const [hx0, hx1] = [third(mid, 1), third(mid, 2)];
  const [fx0, fx1] = [third(front, 1), third(front, 2)];
  const hole: Point[] = [[hx0, midY], [hx1, midY], [fx1 + 1.6, frontY + 8], [fx0 - 1.6, frontY + 8]];
  const top = `M${r1(hx0 + 7)} ${midY}H${r1(hx1 - 7)}Q${r1(hx1)} ${midY} ${r1(hx1 + 1)} ${midY + 6}L${r1(fx1 - 1)} ${frontY - 5}V${frontY + 6}H${r1(fx0 + 1)}V${frontY - 5}L${r1(hx0 - 1)} ${midY + 6}Q${r1(hx0)} ${midY} ${r1(hx0 + 7)} ${midY}Z`;
  const under = frontY + PIECE - 2;
  return (
    <>
      <defs>
        <BakeDefs id={id} bake={bake} />
        <clipPath id={`${id}-hole`}><path d={poly(hole)} /></clipPath>
        <clipPath id={`${id}-top`}><path d={top} /></clipPath>
        <clipPath id={`${id}-above`}><path d="M-120 -400H600V260H-120Z" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-well)`}>
        <Crust id={id} bake={bake} seed={seed} box={[50, 152, 430, 258]} n={34} />
        <path
          d={`M${r1(third(back, 1))} ${backY - 8}L${r1(third(front, 1) - 3)} ${frontY + 8}M${r1(third(back, 2))} ${backY - 8}L${r1(third(front, 2) + 3)} ${frontY + 8}M60 ${midY}H420`}
          fill="none"
          stroke={c.cut}
          strokeWidth="3.4"
        />
        <path d="M118 154H362C370 154 374 157 377 164L381 170H99L103 164C106 157 110 154 118 154Z" fill="#5b3414" fillOpacity="0.14" />
      </g>
      {!whole && (
        <>
          <g clipPath={`url(#${id}-hole)`}>
            <path d={poly(hole)} fill="#4a2013" />
            <Layers bake={bake} seed={seed + 40} x0={hx0} x1={hx1} y={midY} h={PIECE} />
            <path d={poly(hole)} fill="#3f1d10" fillOpacity="0.42" />
          </g>
          <g clipPath={`url(#${id}-above)`}>
            <g className="slice">
              <Handle x={fx1} y={under} />
              <path d={`M${r1(fx0 - 8)} ${under}H${r1(fx1 + 4)}L${r1(fx1 - 2)} ${under + 8}H${r1(fx0 - 3)}Z`} fill="#c3cacd" />
              <Layers bake={bake} seed={seed + 60} x0={fx0 + 1} x1={fx1 - 1} y={frontY - 1} h={PIECE} />
              <g clipPath={`url(#${id}-top)`}>
                <Crust id={id} bake={bake} seed={seed + 21} box={[fx0, midY, fx1, frontY + 2]} n={13} s={0.85} />
              </g>
            </g>
          </g>
        </>
      )}
    </>
  );
}
