"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/ui/product-card";
import { onMenu, under } from "@/lib/content/site";
import { useSite, useTexts } from "@/lib/content/site-context";
import { categories } from "@/lib/data/categories";
import { cn } from "@/lib/utils";
import type { CategorySlug } from "@/lib/types";

export function MenuGrid() {
  const t = useTexts();
  const { dishes } = useSite();
  const meals = useMemo(() => dishes.filter(onMenu), [dishes]);
  /* Only what this page has: the trays and the oil are on pages of their own. */
  const filters = categories.filter(({ slug }) => slug !== "family-trays" && slug !== "olive-oil" && meals.some(under(slug)));

  const searchParams = useSearchParams();
  const initial = searchParams.get("category") as CategorySlug | null;
  const [active, setActive] = useState<CategorySlug | "all">(initial ?? "all");

  const filtered = useMemo(() => {
    if (active === "all") return meals;
    return meals.filter(under(active));
  }, [active, meals]);

  return (
    <div>
      <div
        className="flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="tablist"
        aria-label="Filter meals by category"
      >
        <FilterPill
          label={t("menu.all")}
          active={active === "all"}
          onClick={() => setActive("all")}
        />
        {filters.map((cat) => (
          <FilterPill
            key={cat.slug}
            label={t(`category.${cat.slug}`)}
            active={active === cat.slug}
            onClick={() => setActive(cat.slug)}
          />
        ))}
      </div>

      <motion.div
        layout
        className="mt-8 grid grid-cols-1 gap-3 min-[20em]:grid-cols-2 sm:gap-6 lg:grid-cols-3"
      >
        {filtered.map((meal) => (
          <motion.div
            key={meal.slug}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <ProductCard
              product={{
                slug: meal.slug,
                name: meal.name,
                tag: meal.greekName,
                description: meal.description,
                price: meal.price,
                color: meal.color,
                photo: meal.photo,
              }}
            />
          </motion.div>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-ink-soft">
          {t("menu.empty")}
        </p>
      )}
    </div>
  );
}

function FilterPill({
  label,
  active,
  onClick,
}: {
  label: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "focus-ring shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
        active
          ? "bg-ink text-cream"
          : "bg-white text-ink-soft hover:text-ink soft-shadow",
      )}
    >
      {label}
    </button>
  );
}
