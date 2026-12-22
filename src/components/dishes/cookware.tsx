import { enamel, type Tone } from "./draw";

/**
 * The cookware. Each piece is drawn in a 480 x 360 frame, standing on y = 320,
 * and takes the food as children so it always sits inside the right pan.
 */
type WareProps = { id: string; tone: Tone; children?: React.ReactNode };

export function Shadow({ rx = 190, y = 316 }: { rx?: number; y?: number }) {
  return <ellipse className="ware-shadow" cx="240" cy={y} rx={rx} ry={rx * 0.1} />;
}

function Enamel({ id, tone }: { id: string; tone: Tone }) {
  const c = enamel[tone];
  return (
    <linearGradient id={`${id}-body`} x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor={c.deep} />
      <stop offset="0.26" stopColor={c.base} />
      <stop offset="0.62" stopColor={c.deep} />
      <stop offset="1" stopColor={c.shade} />
    </linearGradient>
  );
}

/** A lidded casserole, for anything that simmers for hours. The steam rises behind the lid. */
export function Casserole({ id, tone, children }: WareProps) {
  const c = enamel[tone];
  return (
    <>
      <defs>
        <Enamel id={id} tone={tone} />
        <clipPath id={`${id}-well`}>
          <path d="M107 60H373V176C373 202 313 223 240 223C167 223 107 202 107 176Z" />
        </clipPath>
      </defs>
      <Shadow rx={158} />
      <g fill="none" strokeLinecap="round">
        <path d="M96 206C50 196 48 250 100 246M384 206C430 196 432 250 380 246" stroke={c.line} strokeWidth="21" />
        <path d="M96 206C50 196 48 250 100 246M384 206C430 196 432 250 380 246" stroke={c.base} strokeWidth="12" />
      </g>
      <path d="M90 174C87 236 92 278 116 300C146 325 334 325 364 300C388 278 393 236 390 174Z" fill={`url(#${id}-body)`} />
      <path d="M118 214C119 254 124 276 138 291" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="11" strokeLinecap="round" />
      <ellipse cx="240" cy="172" rx="151" ry="59" fill={c.light} />
      <ellipse cx="240" cy="176" rx="133" ry="47" fill={c.well} />
      <g clipPath={`url(#${id}-well)`}>{children}</g>
      <path d="M107 176C107 202 167 223 240 223C313 223 373 202 373 176" fill="none" stroke={c.line} strokeOpacity="0.35" strokeWidth="3" />
      <Steam x={240} y={140} />
      <g className="lid">
        <path d="M80 172C80 208 150 236 240 236C330 236 400 208 400 172Z" fill={c.line} />
        <path d="M78 166C78 114 146 88 240 88C334 88 402 114 402 166C402 200 330 226 240 226C150 226 78 200 78 166Z" fill={`url(#${id}-body)`} />
        <path d="M92 173C112 199 170 213 240 213C310 213 368 199 388 173" fill="none" stroke={c.light} strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" />
        <path d="M120 141C134 122 160 111 192 106" fill="none" stroke="#fff" strokeOpacity="0.65" strokeWidth="11" strokeLinecap="round" />
        <path d="M223 94L227 74H253L257 94Z" fill={c.line} />
        <ellipse cx="240" cy="72" rx="33" ry="13" fill={c.deep} />
        <ellipse cx="240" cy="66" rx="33" ry="13" fill={c.light} />
      </g>
    </>
  );
}

/** A round, shallow tin. Food stands up out of it, so the front rim is drawn last. */
export function RoundTin({ id, tone, children }: WareProps) {
  const c = enamel[tone];
  return (
    <>
      <defs>
        <Enamel id={id} tone={tone} />
        <clipPath id={`${id}-well`}>
          <path d="M-20 -160H500V214H424C424 252 342 283 240 283C138 283 56 252 56 214H-20Z" />
        </clipPath>
      </defs>
      <Shadow rx={196} y={312} />
      <ellipse cx="240" cy="210" rx="202" ry="80" fill={c.light} />
      <ellipse cx="240" cy="214" rx="184" ry="69" fill={c.well} />
      <ellipse cx="240" cy="224" rx="170" ry="58" fill={c.line} fillOpacity="0.28" />
      <g clipPath={`url(#${id}-well)`}>{children}</g>
      <path
        d="M38 210C41 252 56 276 84 290C140 318 340 318 396 290C424 276 439 252 442 210C442 254 352 290 240 290C128 290 38 254 38 210Z"
        fill={`url(#${id}-body)`}
      />
      <path d="M38 210C38 254 128 290 240 290C352 290 442 254 442 210H424C424 248 342 279 240 279C138 279 56 248 56 210Z" fill={c.light} />
      <path d="M78 262C90 276 108 285 132 292" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="8" strokeLinecap="round" />
    </>
  );
}

/** Corners of the rectangular tray's inside edge, front and back. */
export const TRAY = { backY: 160, frontY: 250, midY: 197.2, back: [106, 374], mid: [82.8, 397.2], front: [50, 430] } as const;
const inner = "M118 154H362C370 154 374 157 377 164L428 238C434 249 430 256 418 256H62C50 256 46 249 52 238L103 164C106 157 110 154 118 154Z";

/**
 * A deep rectangular oven tray. `back` is everything inside it,
 * `front` is drawn over the front wall (a server's handle, say).
 */
export function DeepTray({ id, tone, children, front }: WareProps & { front?: React.ReactNode }) {
  const c = enamel[tone];
  return (
    <>
      <defs>
        <Enamel id={id} tone={tone} />
        <clipPath id={`${id}-well`}>
          <path d={inner} />
        </clipPath>
      </defs>
      <Shadow rx={204} y={316} />
      <path d="M112 142H368C381 142 387 147 392 156L456 246C464 260 458 270 442 270H38C22 270 16 260 24 246L88 156C93 147 99 142 112 142Z" fill={c.light} />
      <path d={inner} fill={c.well} />
      {children}
      <path d="M22 262L46 306C50 314 56 317 66 317H414C424 317 430 314 434 306L458 262C455 268 450 270 442 270H38C30 270 25 268 22 262Z" fill={`url(#${id}-body)`} />
      <path d="M46 256H434L448 262C450 268 448 270 442 270H38C32 270 30 268 32 262Z" fill={c.light} />
      <path d="M64 286L74 304" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="8" strokeLinecap="round" />
      {front}
    </>
  );
}

/** A low, open clay-style oven dish. */
export function OvenDish({ id, tone, children, handles = true }: WareProps & { handles?: boolean }) {
  const c = enamel[tone];
  return (
    <>
      <defs>
        <Enamel id={id} tone={tone} />
        <clipPath id={`${id}-well`}>
          <path d="M40 60H440V206C440 246 350 270 240 270C130 270 40 246 40 206Z" />
        </clipPath>
      </defs>
      <Shadow rx={186} y={314} />
      {handles && (
        <g fill="none" strokeLinecap="round">
          <path d="M44 214C12 206 10 246 50 244M436 214C468 206 470 246 430 244" stroke={c.line} strokeWidth="20" />
          <path d="M44 214C12 206 10 246 50 244M436 214C468 206 470 246 430 244" stroke={c.base} strokeWidth="12" />
        </g>
      )}
      <path d="M40 204C42 256 66 296 104 308C148 320 332 320 376 308C414 296 438 256 440 204Z" fill={`url(#${id}-body)`} />
      <path d="M72 262C82 280 96 291 116 298" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="240" cy="202" rx="201" ry="76" fill={c.light} />
      <ellipse cx="240" cy="207" rx="181" ry="62" fill={c.well} />
      <g clipPath={`url(#${id}-well)`}>{children}</g>
    </>
  );
}

/** A deep bowl on a small foot, for soup. */
export function SoupBowl({ id, tone, children }: WareProps) {
  const c = enamel[tone];
  return (
    <>
      <defs>
        <Enamel id={id} tone={tone} />
        <clipPath id={`${id}-well`}>
          <path d="M70 40H410V178C410 218 334 240 240 240C146 240 70 218 70 178Z" />
        </clipPath>
      </defs>
      <Shadow rx={128} y={318} />
      <path d="M176 296H304L296 318H184Z" fill={c.line} />
      <path d="M68 174C72 246 128 304 200 306H280C352 304 408 246 412 174Z" fill={`url(#${id}-body)`} />
      <path d="M98 220C108 252 128 274 156 288" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="11" strokeLinecap="round" />
      <ellipse cx="240" cy="172" rx="173" ry="67" fill={c.light} />
      <ellipse cx="240" cy="178" rx="155" ry="54" fill={c.well} />
      <g clipPath={`url(#${id}-well)`}>{children}</g>
    </>
  );
}

/** A plain plate, for the one thing that is served by the piece. */
export function Plate({ tone, children }: { tone: Tone; children?: React.ReactNode }) {
  const c = enamel[tone];
  return (
    <>
      <Shadow rx={178} y={306} />
      <path d="M36 232C52 282 140 312 240 312C340 312 428 282 444 232Z" fill={c.line} fillOpacity="0.75" />
      <ellipse cx="240" cy="228" rx="206" ry="76" fill="#fffdf9" />
      <ellipse cx="240" cy="228" rx="206" ry="76" fill="none" stroke={c.deep} strokeWidth="7" />
      <ellipse cx="240" cy="233" rx="150" ry="52" fill={c.light} />
      {children}
    </>
  );
}

/** Three wisps of steam, only seen while a dish is being opened. */
export function Steam({ x = 240, y = 150, s = 1 }: { x?: number; y?: number; s?: number }) {
  return (
    <g className="steam" transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-56 0C-78 -30 -34 -54 -56 -88C-70 -112 -46 -130 -52 -152" />
      <path d="M0 -8C-24 -44 26 -70 2 -108C-14 -136 16 -156 6 -184" />
      <path d="M58 0C36 -30 80 -54 58 -88C44 -112 68 -130 62 -152" />
    </g>
  );
}
