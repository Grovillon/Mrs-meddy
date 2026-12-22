import { useId } from "react";
import { cn } from "@/lib/utils";
import { Shadow } from "./cookware";
import {
  Avgolemono, Chicken, Fasolada, Galaktoboureko, Gemista, Gigantes, Moussaka, Pastitsio, SpinachPie, Stifado,
  type ArtProps,
} from "./meals";
import { OilBottle } from "./oil-bottle";
import "./dishes.css";

/** The bottle, put down in the middle of the frame. */
function Oil({ id }: ArtProps) {
  return (
    <>
      <Shadow rx={83} y={322} />
      <g transform="translate(179 30) scale(0.679)"><OilBottle id={id} /></g>
    </>
  );
}

const art: Record<string, (props: ArtProps) => React.ReactNode> = {
  moussaka: Moussaka,
  pastitsio: Pastitsio,
  gemista: Gemista,
  gigantes: Gigantes,
  "chicken-lemon-oregano": Chicken,
  "beef-stifado": Stifado,
  "spinach-pie": SpinachPie,
  galaktoboureko: Galaktoboureko,
  "avgolemono-soup": Avgolemono,
  fasolada: Fasolada,
  "extra-virgin-olive-oil": Oil,
};
/** The family trays are the same dishes before anyone has cut into them. */
const trays: Record<string, string> = {
  "family-moussaka": "moussaka",
  "family-pastitsio": "pastitsio",
  "family-gemista": "gemista",
  "family-chicken": "chicken-lemon-oregano",
};

/** The same dish has the same drawing, and the same pan, everywhere on the site. */
export const hasArt = (slug: string) => slug in art || slug in trays;

/**
 * One dish, drawn. `open` shows what is inside: the lid is off, the caps are up,
 * a piece is out. Leave it closed and put `data-open="true"` on any ancestor to open it.
 */
export function DishArt({ slug, open = false, className }: { slug: string; open?: boolean; className?: string }) {
  const id = `d${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  if (!hasArt(slug)) return null;
  const whole = slug in trays;
  const Art = art[trays[slug] ?? slug];
  return (
    <svg
      viewBox="0 0 480 360"
      className={cn("dish-art", className)}
      data-open={(open && !whole) || undefined}
      aria-hidden="true"
      focusable="false"
    >
      <Art id={id} whole={whole} />
    </svg>
  );
}
