import { Users } from "lucide-react";
import { DishLink } from "@/components/dish-window/dish-window";
import { Button } from "@/components/ui/button";
import { DishPlate } from "@/components/ui/dish-plate";
import type { ShownDish } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

/**
 * A tray on the trays' own page. It goes by its own width: two to a row on a phone, and
 * beside its picture only where there is room. `order` and `rest` are its button: "Pre-order", "this tray".
 */
export function TrayCard({ tray, order, rest }: { tray: ShownDish; order: React.ReactNode; rest: React.ReactNode }) {
  return (
    <article className="@container relative h-full overflow-hidden rounded-3xl bg-cream soft-shadow">
      <div className="flex h-full flex-col @min-[28rem]:flex-row">
        <DishPlate
          slug={tray.slug}
          photo={tray.photo}
          color={tray.color}
          className="aspect-[4/3] w-full @min-[28rem]:aspect-auto @min-[28rem]:w-52 @min-[32rem]:w-56"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-2 break-words p-3.5 @min-[12.5rem]:gap-3 @min-[12.5rem]:p-7">
          <div className="flex flex-col gap-1 @min-[12.5rem]:flex-row @min-[12.5rem]:items-start @min-[12.5rem]:justify-between @min-[12.5rem]:gap-3">
            <h3 className="font-display text-[1.05rem] leading-tight text-ink @min-[12.5rem]:text-xl">
              <DishLink slug={tray.slug} whole>{tray.name}</DishLink>
            </h3>
            <span className="whitespace-nowrap font-display text-lg text-ink">
              {formatPrice(tray.price)}
            </span>
          </div>
          {tray.portion && (
            <span className="flex items-center gap-1.5 text-[0.8rem] text-ink-soft @min-[12.5rem]:text-sm">
              <Users size={14} />
              {tray.portion}
            </span>
          )}
          <p className="flex-1 text-[0.8rem] leading-snug text-ink-soft @min-[12.5rem]:text-sm @min-[12.5rem]:leading-relaxed">
            {tray.description}
          </p>
          <div className="relative z-10 mt-2 w-fit">
            <Button href="/pre-order" variant="outline" className="h-11 px-4 text-sm @min-[12.5rem]:h-12 @min-[12.5rem]:px-6 @min-[12.5rem]:text-[0.95rem]">
              <span>{order}<span className="hidden @min-[15.5rem]:inline"> {rest}</span></span>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
