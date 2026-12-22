"use client";

import { Plus } from "lucide-react";
import { DishLink } from "@/components/dish-window/dish-window";
import { Button } from "@/components/ui/button";
import type { ProductCardData } from "@/components/ui/product-card";
import { useCart } from "@/lib/cart-context";
import { useTexts } from "@/lib/content/site-context";
import { breakable, formatPrice } from "@/lib/utils";

/** For a page with one thing on it: one wide card, not one place in an empty grid. */
export function WideCard({ product, picture }: { product: ProductCardData; picture: React.ReactNode }) {
  const { addItem } = useCart();
  const t = useTexts();
  const { slug, name, tag, description, price, color } = product;

  return (
    <article className="relative mx-auto grid max-w-4xl grid-cols-1 overflow-hidden rounded-4xl bg-white soft-shadow md:grid-cols-2">
      <div className="relative">
        {picture}
        {tag && (
          <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink-soft">
            {tag}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-col items-start justify-center gap-4 p-7 sm:p-10 md:p-12">
        <h2 className="max-w-full break-words font-display text-3xl leading-tight text-ink sm:text-4xl">
          <DishLink slug={slug} whole>{breakable(name)}</DishLink>
        </h2>
        <p className="text-base leading-relaxed text-ink-soft">{description}</p>
        <span className="font-display text-2xl text-ink">{formatPrice(price)}</span>
        <Button
          size="lg"
          className="relative z-10 mt-2 w-full px-4 sm:w-auto sm:px-8"
          aria-label={`${t.plain("menu.add")}: ${name}`}
          onClick={() => addItem({ slug, name, price, color })}
        >
          <Plus size={18} aria-hidden="true" />
          <span>{t("menu.add")}</span>
        </Button>
      </div>
    </article>
  );
}
