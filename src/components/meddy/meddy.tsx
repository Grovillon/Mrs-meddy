import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { mixing, parts, stirring } from "./art";
import "./meddy.css";

/** How much of her you see. The viewBox is in the logo's own pixels. */
const poses = {
  /** Behind the worktop, bowl and whisk in hand. */
  stirring: { box: "215 70 650 790", draw: (id: string) => `<clipPath id="${id}"><rect x="0" y="0" width="1024" height="796"/></clipPath>${stirring(id)}` },
  /** The same, closer, with the batter turning: for the stirring section. */
  mixing: { box: "142 62 800 800", draw: (id: string) => `<clipPath id="${id}"><rect x="0" y="0" width="1024" height="784"/></clipPath>${mixing(id)}` },
  /** Just her face, for the hunger slider. */
  face: { box: "236 76 508 480", draw: () => parts.head },
} as const;

/**
 * Mrs Meddy as an SVG that can move. Drawn on the server, so she is there before
 * any script runs; hand the element to MeddyRig (rig.ts) to bring her to life.
 */
export function Meddy({ pose, id = "meddy", className, ref }: { pose: keyof typeof poses; id?: string; className?: string; ref?: React.Ref<SVGSVGElement> }) {
  /* The same object every time: a new one would make React write the drawing afresh
     on each render, and the rig would be left holding parts that are no longer there. */
  const drawing = useMemo(() => ({ __html: poses[pose].draw(id) }), [pose, id]);
  return (
    <svg
      ref={ref}
      viewBox={poses[pose].box}
      className={cn("meddy", className)}
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={drawing}
    />
  );
}
