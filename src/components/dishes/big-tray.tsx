import { memo, useId } from "react";
import { enamel, poly, r1, rng, blob, type Point } from "./draw";
import { BakeDefs, Crust, Layers, crusts } from "./food";
import "./big-tray.css";

/**
 * A whole tray of moussaka, cut in six. `taken` pieces are up out of the tray,
 * counted from the left, the near one of each pair first. At six they all go
 * back in and the tray itself comes up: you are taking the lot.
 */
export const PIECES = 6;
const COLS = 3;
const HEIGHT = 92;
type Edge = { y: number; x0: number; x1: number };
const back: Edge = { y: 176, x0: 130, x1: 1070 };
const mid: Edge = { y: 227, x0: 101, x1: 1099 };
const front: Edge = { y: 302, x0: 59, x1: 1141 };
const at = (edge: Edge, col: number) => edge.x0 + ((edge.x1 - edge.x0) * col) / COLS;

const Piece = memo(function Piece({ id, row, col, up }: { id: string; row: 0 | 1; col: number; up: boolean }) {
  const [far, near] = row ? [mid, front] : [back, mid];
  const h = row ? HEIGHT : HEIGHT * 0.92;
  const seed = 300 + row * 37 + col * 11;
  const [fx0, fx1, nx0, nx1] = [at(far, col) + 1, at(far, col + 1) - 1, at(near, col) + 1, at(near, col + 1) - 1];
  const top: Point[] = [[fx0, far.y], [fx1, far.y], [nx1, near.y], [nx0, near.y]];
  /* Seen from the middle of the table, so each piece shows the side that faces it. */
  const side = col < 1 ? { near: nx1, far: fx1 } : col > 1 ? { near: nx0, far: fx0 } : null;
  const wobble = rng(seed)();
  const clip = `${id}-t${row}${col}`;
  return (
    <g
      className="bt-piece"
      data-up={up || undefined}
      style={{ "--lift": `${Math.round((row ? -108 : -138) - wobble * 12)}px`, "--tip": `${r1(wobble * 3 - 1.5)}deg` } as React.CSSProperties}
    >
      <clipPath id={clip}><path d={poly(top)} /></clipPath>
      {side && (
        <>
          <g transform={`matrix(${r1((side.far - side.near) * 10) / 600} ${r1((far.y - near.y) * 10) / 600} 0 1 ${r1(side.near)} ${near.y})`}>
            <Layers bake="moussaka" seed={seed + 5} x0={0} x1={60} y={0} h={h} />
          </g>
          <path d={poly([[side.near, near.y], [side.far, far.y], [side.far, far.y + h], [side.near, near.y + h]])} fill="#3f1d10" fillOpacity="0.34" />
        </>
      )}
      <Layers bake="moussaka" seed={seed} x0={nx0} x1={nx1} y={near.y - 1} h={h} />
      <g clipPath={`url(#${clip})`}>
        <Crust id={id} bake="moussaka" seed={seed + 2} box={[Math.min(fx0, nx0), far.y, Math.max(fx1, nx1), near.y]} n={26} s={1.15} />
      </g>
      <path d={poly(top)} fill="none" stroke={crusts.moussaka.cut} strokeWidth="2.4" strokeLinejoin="round" />
    </g>
  );
});

/* Outside columns first, so the ones nearer the middle sit in front of them. */
const order = [0, 2, 1];

export function BigTray({ taken, className }: { taken: number; className?: string }) {
  const id = `t${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const c = enamel.pink;
  const whole = taken >= PIECES;
  const up = (row: 0 | 1, col: number) => !whole && taken > col * 2 + (row ? 0 : 1);
  return (
    <svg viewBox="0 0 1200 424" className={className} data-whole={whole || undefined} aria-hidden="true" focusable="false">
      <defs>
        <BakeDefs id={id} bake="moussaka" />
        <linearGradient id={`${id}-body`}>
          <stop offset="0" stopColor={c.deep} />
          <stop offset="0.24" stopColor={c.base} />
          <stop offset="0.66" stopColor={c.deep} />
          <stop offset="1" stopColor={c.shade} />
        </linearGradient>
        <clipPath id={`${id}-out`}><path d="M-60 -400H1260V309H-60Z" /></clipPath>
      </defs>
      <ellipse className="ware-shadow bt-shadow" cx="600" cy="395" rx="566" ry="24" />
      <g className="bt-tray">
        <g fill="none" strokeLinecap="round">
          <path d="M66 236C16 232 2 258 14 290M1134 236C1184 232 1198 258 1186 290" stroke={c.line} strokeWidth="20" />
          <path d="M66 236C16 232 2 258 14 290M1134 236C1184 232 1198 258 1186 290" stroke={c.base} strokeWidth="12" />
        </g>
        <path d="M112 158H1088C1102 158 1108 163 1113 172L1172 298C1180 314 1174 324 1158 324H42C26 324 20 314 28 298L87 172C92 163 98 158 112 158Z" fill={c.light} />
        <path d="M130 170H1070C1078 170 1082 173 1085 180L1140 296C1145 306 1142 310 1130 310H70C58 310 55 306 60 296L115 180C118 173 122 170 130 170Z" fill={c.well} />
        <path d="M150 246H1050L1130 310H70Z" fill={c.deep} fillOpacity="0.6" />
        <g fill="#a8553a" fillOpacity="0.5">
          {[[190, 286], [330, 270], [455, 292], [600, 272], [742, 290], [890, 268], [1010, 288]].map(([x, y], i) => (
            <path key={i} d={blob(60 + i, x, y, 44, 7, 0.4, 9)} />
          ))}
        </g>
        <g clipPath={`url(#${id}-out)`}>
          {([0, 1] as const).map((row) => order.map((col) => <Piece key={`${row}${col}`} id={id} row={row} col={col} up={up(row, col)} />))}
        </g>
        <path d="M24 314L50 378C55 390 62 394 74 394H1126C1138 394 1145 390 1150 378L1176 314C1173 322 1167 324 1158 324H42C33 324 27 322 24 314Z" fill={`url(#${id}-body)`} />
        <path d="M54 309H1146L1168 314C1172 320 1168 325 1158 325H42C32 325 28 320 32 314Z" fill={c.light} />
        <path d="M66 344L78 374" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="9" strokeLinecap="round" />
      </g>
    </svg>
  );
}
