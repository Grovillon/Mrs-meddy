import { Casserole, DeepTray, OvenDish, Plate, RoundTin, SoupBowl, Steam } from "./cookware";
import { blob, poly, r1, rng, scatter } from "./draw";
import {
  BakeDefs, BayLeaf, Bean, Beef, Carrot, ChickenLeg, Crust, Flecks, Handle, Layers, LemonSlice, Onion, Pepper, Sprig, Tomato, TrayBake, Wedge, crusts,
  type Bake,
} from "./food";

export type ArtProps = { id: string; whole?: boolean };

/* Stifado: a lidded pot, because it simmers for hours. */
export function Stifado({ id }: ArtProps) {
  return (
    <Casserole id={id} tone="blue">
      <ellipse cx="240" cy="178" rx="133" ry="47" fill="#64261a" />
      <ellipse cx="240" cy="186" rx="124" ry="38" fill="#8b3823" />
      <ellipse cx="218" cy="180" rx="74" ry="20" fill="#a54a2e" fillOpacity="0.55" />
      <Beef x={162} y={152} s={0.92} r={-14} seed={3} />
      <Onion x={204} y={146} s={0.84} r={-20} />
      <Beef x={250} y={148} s={0.9} r={8} seed={5} />
      <Onion x={300} y={152} s={0.86} r={24} />
      <Onion x={134} y={176} s={0.94} r={-36} />
      <Onion x={334} y={176} s={0.92} r={30} />
      <Beef x={286} y={180} s={1.04} r={-10} seed={8} />
      <Onion x={186} y={180} s={1.04} r={12} />
      <Beef x={226} y={202} s={1.04} r={10} seed={11} />
      <Onion x={262} y={208} s={0.98} r={-16} />
      <Onion x={312} y={206} s={0.9} r={18} />
      <Beef x={160} y={206} s={0.9} r={-24} seed={14} />
      <BayLeaf x={236} y={172} r={-24} s={0.86} />
      <path d="M142 196C160 214 200 222 236 222" fill="none" stroke="#e08a63" strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" />
    </Casserole>
  );
}

/* Moussaka and pastitsio: deep oven trays, cut in squares. */
export function Moussaka({ id, whole }: ArtProps) {
  return (
    <>
      <DeepTray id={id} tone="pink"><TrayBake id={id} bake="moussaka" seed={7} whole={whole} /></DeepTray>
      <Steam x={240} y={118} s={0.9} />
    </>
  );
}
export function Pastitsio({ id, whole }: ArtProps) {
  return (
    <>
      <DeepTray id={id} tone="yellow"><TrayBake id={id} bake="pastitsio" seed={19} whole={whole} /></DeepTray>
      <Steam x={240} y={118} s={0.9} />
    </>
  );
}

/* Gemista: a round tin, packed tight so nothing falls over. */
export function Gemista({ id }: ArtProps) {
  return (
    <>
      <RoundTin id={id} tone="green">
        <Pepper x={132} y={196} s={0.96} i={0} lean={-8} />
        <Tomato x={236} y={186} s={0.98} i={1} lean={5} />
        <Pepper x={338} y={196} s={0.96} i={2} lean={7} color="gold" />
        <Wedge x={92} y={232} r={-20} s={0.96} />
        <Wedge x={392} y={232} r={22} s={0.96} />
        <Tomato x={182} y={250} s={1.04} i={3} lean={-6} />
        <Tomato x={294} y={250} s={1.04} i={4} lean={6} />
        <Wedge x={238} y={268} r={4} s={0.9} />
        <Wedge x={120} y={258} r={14} s={0.8} />
        <Wedge x={360} y={258} r={-14} s={0.8} />
        <Flecks seed={4} n={12} cx={240} cy={258} rx={150} ry={20} />
        <Sprig x={238} y={246} r={10} />
      </RoundTin>
      <Steam x={240} y={110} />
    </>
  );
}

/* Gigantes: straight from the oven in the dish they baked in. */
export function Gigantes({ id }: ArtProps) {
  const next = rng(40);
  return (
    <>
      <OvenDish id={id} tone="green">
        <ellipse cx="240" cy="212" rx="177" ry="58" fill="#9c3520" />
        <ellipse cx="240" cy="216" rx="168" ry="51" fill="#c4512f" />
        <ellipse cx="206" cy="206" rx="96" ry="24" fill="#d96c42" fillOpacity="0.6" />
        {scatter(17, 24, 240, 208, 146, 42, 44).map(([x, y], i) => (
          <Bean key={i} x={x} y={y} r={Math.round(next() * 150 - 75)} s={r1(0.88 + next() * 0.18)} />
        ))}
        <g fill="#eabf4c" fillOpacity="0.75">
          {scatter(3, 15, 240, 212, 150, 42, 26).map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={r1(3 + (i % 3) * 1.6)} ry={r1(2 + (i % 3))} />)}
        </g>
        <Sprig x={196} y={196} r={-16} s={1.3} />
        <Sprig x={296} y={214} r={24} s={1.3} />
        <Sprig x={246} y={236} r={-6} s={1.1} />
        <Flecks seed={12} n={16} cx={240} cy={210} rx={140} ry={38} />
      </OvenDish>
      <Steam x={240} y={170} />
    </>
  );
}

/* Lemon chicken: legs on top, potatoes underneath where the juices go. */
export function Chicken({ id }: ArtProps) {
  return (
    <>
      <OvenDish id={id} tone="yellow">
        <ellipse cx="240" cy="212" rx="177" ry="58" fill="#c8913a" />
        <ellipse cx="240" cy="216" rx="168" ry="51" fill="#e7bd63" />
        <Wedge x={112} y={190} r={-24} s={0.98} />
        <Wedge x={188} y={164} r={-8} s={0.94} />
        <LemonSlice x={138} y={172} r={-14} s={0.84} />
        <Wedge x={384} y={198} r={34} s={0.9} />
        <Wedge x={388} y={226} r={-28} s={1} />
      </OvenDish>
      <ChickenLeg x={294} y={170} r={8} s={0.94} />
      <g clipPath={`url(#${id}-well)`}>
        <Wedge x={334} y={222} r={-10} s={0.98} />
      </g>
      <ChickenLeg x={204} y={206} r={-9} s={1} flip />
      <g clipPath={`url(#${id}-well)`}>
        <Wedge x={150} y={256} r={8} s={0.98} />
        <Wedge x={300} y={256} r={-6} s={1.02} />
        <Wedge x={224} y={264} r={3} s={0.98} />
      </g>
      <LemonSlice x={330} y={232} r={8} s={0.98} />
      <Sprig x={302} y={166} r={26} s={1.4} color="#6f8a4a" />
      <Sprig x={206} y={206} r={-18} s={1.5} color="#6f8a4a" />
      <Steam x={240} y={140} />
    </>
  );
}

/* Spinach pie: a round tin, one wedge on its way out. */
export function SpinachPie({ id }: ArtProps) {
  const [cx, cy, rx, ry, h] = [240, 208, 178, 66, 50];
  const at = (deg: number, k = 1): [number, number] => [r1(cx + Math.cos((deg * Math.PI) / 180) * rx * k), r1(cy + Math.sin((deg * Math.PI) / 180) * ry * k)];
  const arc = (from: number, to: number, down = 0) => Array.from({ length: 9 }, (_, i) => at(from + ((to - from) * i) / 8)).map(([x, y]) => [x, r1(y + down)] as [number, number]);
  const [a, b] = [124, 56];
  const wedge = poly([[cx, cy], ...arc(a, b)]);
  const face = poly([...arc(a, b), ...arc(b, a, h)]);
  const strip = (from: number, to: number) => poly([...arc(a, b, h * from), ...arc(b, a, h * to)]);
  const crumbs = scatter(6, 20, cx, cy + ry + h * 0.36, 92, h * 0.36, 11);
  const c = crusts.pie;
  const filo = "M96 196C120 184 138 196 160 186M118 226C142 216 160 228 184 220M204 164C226 156 240 168 262 160M300 176C322 168 342 180 364 172M318 214C340 204 360 218 386 208M232 190C250 184 262 194 280 188M150 162C168 156 178 164 192 158M286 238C304 230 320 240 336 234";
  return (
    <>
      <RoundTin id={id} tone="green">
        <defs>
          <BakeDefs id={id} bake="pie" />
          <clipPath id={`${id}-round`}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath>
          <clipPath id={`${id}-wedge`}><path d={wedge} /></clipPath>
          <clipPath id={`${id}-hole`}><path d={poly([[cx, cy], at(b), [at(b)[0], 292], [at(a)[0], 292], at(a)])} /></clipPath>
        </defs>
        <ellipse cx={cx} cy={cy + 9} rx={rx} ry={ry} fill="#a5662a" />
        <g clipPath={`url(#${id}-round)`}>
          <Crust id={id} bake="pie" seed={23} box={[62, 142, 418, 274]} n={34} />
          <path d={filo} fill="none" stroke={c.brown} strokeWidth="3" strokeLinecap="round" strokeOpacity="0.8" />
          <path d={filo} transform="translate(0 4)" fill="none" stroke="#fdf0cb" strokeWidth="3.4" strokeLinecap="round" strokeOpacity="0.8" />
        </g>
        <path d={[a, b, 0, 180, 214, 248, 292, 326].map((deg) => `M${cx} ${cy}L${at(deg).join(" ")}`).join("")} stroke={c.cut} strokeWidth="3.4" strokeLinecap="round" />
        <g clipPath={`url(#${id}-hole)`}>
          <path d={poly([[cx, cy], at(b), [at(b)[0], 292], [at(a)[0], 292], at(a)])} fill="#b7cda1" />
          {[a, b].map((deg, i) => {
            const [x, y] = at(deg);
            return (
              <g key={deg}>
                <path d={poly([[cx, cy], [x, y], [x, y + h], [cx, cy + h]])} fill={i ? "#587541" : "#6d8d4c"} />
                {[[0.16, 24], [0.3, 34], [0.44, 22], [0.58, 32], [0.72, 20]].map(([t, d], j) => (
                  <path key={j} d={blob(90 + j + i * 9, cx + (x - cx) * t, cy + (y - cy) * t + d, 5.6, 4.4, 0.25, 6)} fill={i ? "#dfe3d0" : "#f6f6ec"} />
                ))}
                <path d={`M${cx} ${cy + 5}L${x} ${y + 5}`} stroke={i ? "#b87f35" : "#d39a48"} strokeWidth="9" />
                <path d={`M${cx} ${cy + h - 3}L${x} ${y + h - 3}`} stroke={i ? "#b87f35" : "#d39a48"} strokeWidth="8" />
              </g>
            );
          })}
        </g>
      </RoundTin>
      <g clipPath={`url(#${id}-well)`}>
        <g className="slice">
          <Handle x={at(b)[0]} y={at(b)[1] + h} />
          <path d={poly([...arc(a, b, h - 2), ...arc(b, a, h + 7)])} fill="#c3cacd" />
          <path d={face} fill="#7f9f58" />
          {scatter(9, 30, cx, cy + ry + h * 0.34, 98, h * 0.5, 8).map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="9" ry="4" fill={i % 2 ? "#5f7d41" : "#97b56e"} transform={`rotate(${(i * 37) % 60 - 30} ${x} ${y})`} clipPath={`url(#${id}-face)`} />)}
          <clipPath id={`${id}-face`}><path d={face} /></clipPath>
          <g clipPath={`url(#${id}-face)`}>
            {crumbs.map(([x, y], i) => <path key={i} d={blob(70 + i, x, y, 7, 4.6, 0.25, 6)} fill="#fffdf6" />)}
          </g>
          <path d={strip(0, 0.13)} fill="#d39240" />
          <path d={strip(0.13, 0.2)} fill="#f6d797" />
          <path d={strip(0.84, 1)} fill="#d39240" />
          <path d={strip(0.8, 0.85)} fill="#f6d797" />
          <g clipPath={`url(#${id}-wedge)`}>
            <Crust id={id} bake="pie" seed={31} box={[140, 206, 340, 278]} n={11} />
            <path d="M196 236C214 228 226 240 246 232M222 256C240 250 254 260 274 252M232 220C242 216 250 222 260 218" fill="none" stroke="#fdf0cb" strokeWidth="3.4" strokeLinecap="round" />
          </g>
          <path d={wedge} fill="none" stroke={c.cut} strokeWidth="2.4" strokeLinejoin="round" />
        </g>
      </g>
      <Steam x={240} y={140} s={0.9} />
    </>
  );
}

/** A cut piece standing on a plate, seen from its corner. */
function Block({ id, bake, x, y, w, h, d, seed }: { id: string; bake: Bake; x: number; y: number; w: number; h: number; d: number; seed: number }) {
  const [dx, dy] = [d * 0.72, -d * 0.36];
  const top: [number, number][] = [[x, y - h], [x + w, y - h], [x + w + dx, y - h + dy], [x + dx, y - h + dy]];
  const clip = `${id}-b${seed}`;
  return (
    <g>
      <clipPath id={clip}><path d={poly(top)} /></clipPath>
      <Layers bake={bake} seed={seed} x0={x} x1={x + w} y={y - h} h={h} />
      <g transform={`matrix(${r1((dx / 60) * 100) / 100} ${r1((dy / 60) * 100) / 100} 0 1 ${x + w} ${y - h})`}>
        <Layers bake={bake} seed={seed + 9} x0={0} x1={60} y={0} h={h} />
        <rect x="0" y="-3" width="60" height={h + 6} fill="#7a4212" fillOpacity="0.24" />
      </g>
      <g clipPath={`url(#${clip})`}>
        <Crust id={id} bake={bake} seed={seed + 3} box={[x, y - h + dy, x + w + dx, y - h]} n={13} s={0.95} />
        <path d={`M${x + dx * 0.5} ${y - h - 8}C${x + w * 0.4} ${y - h - 18} ${x + w * 0.6} ${y - h - 4} ${x + w} ${y - h - 14}`} fill="none" stroke="#fff3cf" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.85" />
      </g>
    </g>
  );
}

/* Galaktoboureko: served by the piece, in its own syrup. */
export function Galaktoboureko({ id }: ArtProps) {
  return (
    <>
      <Plate tone="yellow">
        <path d={blob(12, 242, 246, 146, 40, 0.1, 11)} fill="#e6ab45" fillOpacity="0.55" />
        <path d="M130 250C150 268 196 278 236 278" fill="none" stroke="#fff3cf" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.9" />
        <BakeDefs id={id} bake="galaktoboureko" />
        <Block id={id} bake="galaktoboureko" x={222} y={222} w={104} h={72} d={74} seed={51} />
        <Block id={id} bake="galaktoboureko" x={110} y={258} w={124} h={80} d={84} seed={63} />
        <g fill="#b9743c" fillOpacity="0.55">{scatter(8, 12, 330, 246, 40, 14, 9).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r1(1.2 + (i % 3) * 0.5)} />)}</g>
      </Plate>
    </>
  );
}

/* Avgolemono: a pale, silky soup. */
export function Avgolemono({ id }: ArtProps) {
  const next = rng(77);
  return (
    <>
      <SoupBowl id={id} tone="yellow">
        <ellipse cx="240" cy="186" rx="148" ry="48" fill="#ecd07c" />
        <ellipse cx="240" cy="189" rx="146" ry="46" fill="#f8e6a8" />
        <path d="M126 186C160 160 214 168 250 176C290 186 330 176 352 190C322 212 262 206 226 200C190 194 156 204 126 186Z" fill="#fdf3cb" />
        {scatter(30, 34, 236, 188, 126, 36, 13).map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="6.4" ry="2.8" fill="#fffdf4" transform={`rotate(${Math.round(next() * 180)} ${x} ${y})`} />)}
        {[[164, 182, -14], [206, 208, 10], [252, 176, 22], [212, 168, -30], [288, 212, -8]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-27 4C-20 -8 14 -11 27 -2C20 10 -14 13 -27 4Z" fill="#e0c493" />
            <path d="M-27 2C-20 -9 14 -12 27 -4C16 4 -12 7 -27 2Z" fill="#fbf0dc" />
            <path d="M-14 -1C-4 -4 6 -5 16 -4" fill="none" stroke="#e0c493" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        ))}
        <LemonSlice x={318} y={184} r={-10} s={1.06} />
        <Sprig x={238} y={194} r={-12} s={1.4} />
        <Sprig x={176} y={206} r={26} s={1.1} />
        <Flecks seed={8} n={12} cx={236} cy={190} rx={120} ry={32} />
        <Flecks seed={15} n={16} cx={240} cy={190} rx={124} ry={34} color="#5c5148" size={1.6} />
      </SoupBowl>
      <Steam x={240} y={140} />
    </>
  );
}

/* Fasolada: beans, carrots, tomato, and a good thread of oil. */
export function Fasolada({ id }: ArtProps) {
  const next = rng(91);
  const bits = scatter(26, 32, 240, 188, 128, 37, 27);
  return (
    <>
      <SoupBowl id={id} tone="blue">
        <ellipse cx="240" cy="186" rx="148" ry="48" fill="#b7522a" />
        <ellipse cx="240" cy="189" rx="146" ry="46" fill="#dd7f45" />
        <ellipse cx="214" cy="184" rx="86" ry="22" fill="#ec9a5f" fillOpacity="0.65" />
        {bits.map(([x, y], i) => i % 4 === 1
          ? <Carrot key={i} x={x} y={y} s={0.92} />
          : <Bean key={i} x={x} y={y} r={Math.round(next() * 160 - 80)} s={0.62} />)}
        <g fill="#f0cb5c" fillOpacity="0.8">{scatter(5, 16, 240, 190, 126, 34, 20).map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={r1(2.6 + (i % 3) * 1.6)} ry={r1(1.8 + (i % 3) * 0.9)} />)}</g>
        {[[196, 180, -20], [282, 196, 24], [238, 210, -4]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`} fill={i % 2 ? "#93ad6b" : "#7d9a5a"}>
            <path d="M0 8C-10 6 -20 0 -18 -8C-10 -6 -8 -14 0 -16C8 -14 10 -6 18 -8C20 0 10 6 0 8Z" />
            <path d="M0 -12V14" stroke="#5f7542" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        ))}
      </SoupBowl>
      <Steam x={240} y={140} />
    </>
  );
}
