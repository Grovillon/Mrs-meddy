import { OilBottle } from "@/components/dishes/oil-bottle";
import { WideCard } from "@/components/ui/wide-card";
import { oliveOil } from "@/lib/data/olive-oil";
import type { ShownDish } from "@/lib/types";
import { AloneCard } from "./shelf";

/** Her own oil gets its bottle, large. */
export function OilCard({ dish: oil }: { dish: ShownDish }) {
  if (oil.photo || oil.slug !== oliveOil.slug) return <AloneCard dish={oil} />;
  return (
    <WideCard
      product={{ ...oil, tag: oil.greekName }}
      picture={
        <div className="flex h-full items-center justify-center bg-pastel-green py-10 md:py-14">
          <svg viewBox="-60 0 300 452" className="h-72 md:h-96" aria-hidden="true" focusable="false">
            <ellipse className="ware-shadow" cx="90" cy="432" rx="124" ry="17" />
            <OilBottle id="oil-card" />
          </svg>
        </div>
      }
    />
  );
}
