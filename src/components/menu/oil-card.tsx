"use client";

import { Plus } from "lucide-react";
import { DishLink } from "@/components/dish-window/dish-window";
import { OilBottle } from "@/components/dishes/oil-bottle";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { oliveOil } from "@/lib/data/olive-oil";
import { formatPrice } from "@/lib/utils";

/** It is the only thing on its page: one wide card, not one place in an empty grid. */
export function OilCard() {
  const { addItem } = useCart();

  return (
    <article className="relative mx-auto grid max-w-4xl grid-cols-1 overflow-hidden rounded-4xl bg-white soft-shadow md:grid-cols-2">
      <div className="flex items-center justify-center bg-pastel-green py-10 md:py-14">
        <svg viewBox="-60 0 300 452" className="h-72 md:h-96" aria-hidden="true" focusable="false">
          <ellipse className="ware-shadow" cx="90" cy="432" rx="124" ry="17" />
          <OilBottle id="oil-card" />
        </svg>
      </div>

      <div className="flex flex-col items-start justify-center gap-4 p-7 sm:p-10 md:p-12">
        <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">
          <DishLink slug={oliveOil.slug} whole>{oliveOil.name}</DishLink>
        </h2>
        <p className="text-base leading-relaxed text-ink-soft">{oliveOil.description}</p>
        <span className="font-display text-2xl text-ink">{formatPrice(oliveOil.price)}</span>
        <Button
          size="lg"
          className="relative z-10 mt-2 w-full px-4 sm:w-auto sm:px-8"
          aria-label={`Add to basket: ${oliveOil.name}`}
          onClick={() => addItem({ slug: oliveOil.slug, name: oliveOil.name, price: oliveOil.price, color: oliveOil.color })}
        >
          <Plus size={18} aria-hidden="true" />
          <span>Add to basket</span>
        </Button>
      </div>
    </article>
  );
}
