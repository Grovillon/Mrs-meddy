import { photoAt } from "@/lib/photo";
import { cn } from "@/lib/utils";
import "./photo-plate.css";

/** The photo is square. `sizes` is how wide it gets on the screen, as in <img sizes>. */
export function PhotoPlate({ src, sizes = "(min-width: 64rem) 16rem, 40vw", className }: { src: string; sizes?: string; className?: string }) {
  return (
    <span className={cn("photo-plate", className)} aria-hidden="true">
      <span>
        {/* Sanity cuts it to size by itself, so there is nothing left for next/image to do. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photoAt(src, 640)} srcSet={[320, 640, 900].map((w) => `${photoAt(src, w)} ${w}w`).join(", ")} sizes={sizes} alt="" loading="lazy" decoding="async" />
      </span>
    </span>
  );
}
