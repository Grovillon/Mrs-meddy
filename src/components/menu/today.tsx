"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { ProductCard } from "@/components/ui/product-card";
import { Reveal } from "@/components/ui/reveal";
import { kitchenDay, tableOn } from "@/lib/today";

/* A page left open overnight looks again when somebody comes back to it. */
const onReturn = (look: () => void) => {
  document.addEventListener("visibilitychange", look);
  return () => document.removeEventListener("visibilitychange", look);
};

/**
 * Today's line of the weekly menu. `builtOn` is the day the server drew the page: the
 * first picture has to match it, and if that was yesterday the right day follows at once.
 */
const useTable = (builtOn: string) => tableOn(useSyncExternalStore(onReturn, kitchenDay, () => builtOn));

/** The top of the Today's Menu page: which day it is, and what she says about it. */
export function TodaysHero({ builtOn }: { builtOn: string }) {
  const { day, note } = useTable(builtOn);
  return (
    <PageHero
      eyebrow={day}
      color="pink"
      title="Today's menu, cooked this morning"
      description={note ?? "Here's exactly what's on the stove today. Order now while it's fresh."}
    />
  );
}

/**
 * Today's dishes. On a phone they stand two by two, and the way to the full menu takes the
 * fourth place. (20em, not px: whoever reads with larger letters gets one to a row.)
 */
export function TodaysDishes({ builtOn }: { builtOn: string }) {
  const { dishes } = useTable(builtOn);
  return (
    <div className="grid grid-cols-1 gap-3 min-[20em]:grid-cols-2 sm:grid-cols-3 sm:gap-6">
      {dishes.map((dish, i) => (
        <Reveal key={dish.slug} delay={i * 0.08}>
          <ProductCard product={{ ...dish, tag: dish.greekName ?? dish.portion }} />
        </Reveal>
      ))}
      <Reveal delay={0.24} className="sm:hidden">
        <Link href="/menu" className="focus-ring relative flex h-full items-end rounded-3xl bg-pastel-blue p-4">
          <ArrowUpRight size={20} className="absolute right-4 top-4 text-ink/50" />
          <span className="max-w-[5em] font-display text-[1.6rem] leading-[1.05] text-ink">See full menu</span>
        </Link>
      </Reveal>
    </div>
  );
}
