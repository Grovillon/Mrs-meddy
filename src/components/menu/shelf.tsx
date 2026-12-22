import { DishPlate } from "@/components/ui/dish-plate";
import { ProductCard } from "@/components/ui/product-card";
import { Reveal } from "@/components/ui/reveal";
import { WideCard } from "@/components/ui/wide-card";
import { getTexts } from "@/lib/content/texts";
import type { ShownDish } from "@/lib/types";

/** The one dish on its page, on a card as wide as the page. */
export function AloneCard({ dish }: { dish: ShownDish }) {
  return (
    <WideCard
      product={{ ...dish, tag: dish.greekName }}
      picture={<DishPlate slug={dish.slug} photo={dish.photo} color={dish.color} className="aspect-[4/3] w-full md:aspect-auto md:h-full" />}
    />
  );
}

/** What a page of its own has on it. While there is only one it has the page to itself. The second one makes it a grid. */
export async function Shelf({ dishes, alone: Alone = AloneCard }: { dishes: ShownDish[]; alone?: (props: { dish: ShownDish }) => React.ReactNode }) {
  const t = await getTexts();
  if (dishes.length === 0) return <p className="py-16 text-center text-ink-soft">{t("menu.empty")}</p>;
  if (dishes.length === 1) return <Reveal><Alone dish={dishes[0]} /></Reveal>;
  return (
    <div className="grid grid-cols-1 gap-3 min-[20em]:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {dishes.map((dish, i) => (
        <Reveal key={dish.slug} delay={(i % 3) * 0.08}>
          <ProductCard product={{ ...dish, tag: dish.greekName }} />
        </Reveal>
      ))}
    </div>
  );
}
