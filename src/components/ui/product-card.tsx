"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { DishLink } from "@/components/dish-window/dish-window";
import { DishPlate } from "@/components/ui/dish-plate";
import { useCart } from "@/lib/cart-context";
import { useTexts } from "@/lib/content/site-context";
import { breakable, formatPrice, cn } from "@/lib/utils";

export interface ProductCardData {
  slug: string;
  name: string;
  tag?: string;
  description: string;
  price: number;
  color: "blue" | "pink" | "green" | "yellow";
  photo?: string;
}

/**
 * The card goes by its own width, not the window's. In a narrow place, two to a row on a phone,
 * the price moves down beside the button and the button is just its plus. With larger letters
 * the two no longer fit side by side, and the button goes under the price.
 */
export function ProductCard({
  product,
  className,
}: {
  product: ProductCardData;
  className?: string;
}) {
  const { addItem } = useCart();
  const t = useTexts();

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={cn(
        "group @container relative flex h-full flex-col overflow-hidden rounded-3xl bg-white soft-shadow",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <motion.div
          className="h-full w-full"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <DishPlate slug={product.slug} photo={product.photo} color={product.color} className="h-full w-full" />
        </motion.div>
        {product.tag && (
          <span className="absolute inset-x-2.5 top-2.5 w-fit rounded-full bg-white/90 px-2.5 py-0.5 text-[0.7rem] font-medium text-ink-soft [overflow-wrap:anywhere] @min-[12.5rem]:inset-x-4 @min-[12.5rem]:top-4 @min-[12.5rem]:px-3 @min-[12.5rem]:py-1 @min-[12.5rem]:text-xs">
            {product.tag}
          </span>
        )}
      </div>

      <div className="grid flex-1 grid-cols-1 grid-rows-[auto_1fr_auto] gap-x-3 gap-y-1.5 break-words p-3.5 @min-[12.5rem]:grid-cols-[1fr_auto] @min-[12.5rem]:gap-y-2 @min-[12.5rem]:p-6">
        <h3 className="font-display text-[1.05rem] leading-tight text-ink @min-[12.5rem]:text-xl">
          <DishLink slug={product.slug} whole>{breakable(product.name)}</DishLink>
        </h3>
        <p className="text-[0.8rem] leading-snug text-ink-soft @min-[12.5rem]:col-span-2 @min-[12.5rem]:row-start-2 @min-[12.5rem]:text-sm @min-[12.5rem]:leading-relaxed">
          {product.description}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-x-1 gap-y-2 @min-[12.5rem]:contents">
          <span className="whitespace-nowrap font-display text-[1.05rem] text-ink @min-[12.5rem]:col-start-2 @min-[12.5rem]:row-start-1 @min-[12.5rem]:text-lg">
            {formatPrice(product.price)}
          </span>
          <motion.button
            onClick={() =>
              addItem({
                slug: product.slug,
                name: product.name,
                price: product.price,
                color: product.color,
              })
            }
            whileTap={{ scale: 0.96 }}
            aria-label={`${t.plain("menu.add")}: ${product.name}`}
            className="focus-ring relative z-10 inline-flex size-11 items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-cream transition-colors hover:bg-ink/90 @min-[12.5rem]:col-span-2 @min-[12.5rem]:mt-3 @min-[12.5rem]:h-auto @min-[12.5rem]:w-full @min-[12.5rem]:py-3"
          >
            <Plus size={16} />
            <span className="hidden @min-[12.5rem]:inline">{t("menu.add")}</span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
