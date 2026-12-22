"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { ProductCard } from "@/components/ui/product-card";
import { Reveal } from "@/components/ui/reveal";
import { tableOn } from "@/lib/content/site";
import { useSite, useTexts } from "@/lib/content/site-context";
import { useToday } from "@/lib/today";
import { cn } from "@/lib/utils";

const useTable = (builtOn: string) => tableOn(useSite(), useToday(builtOn));

/** The top of the Today's Menu page: which day it is, and what she says about it. */
export function TodaysHero({ builtOn }: { builtOn: string }) {
  const t = useTexts();
  const { day, note } = useTable(builtOn);
  return <PageHero eyebrow={day} color="pink" title={t("today.title")} description={note || t("today.text")} />;
}

/**
 * Today's dishes. On a phone they stand two by two, and the way to the full menu takes the
 * fourth place. (20em, not px: whoever reads with larger letters gets one to a row.) Most days
 * there are three; with any other number that same tile fills what is left of the last row.
 */
export function TodaysDishes({ builtOn }: { builtOn: string }) {
  const t = useTexts();
  const { dishes } = useTable(builtOn);
  const [inTwos, inThrees] = [dishes.length % 2, dishes.length % 3];
  return (
    <div className="grid grid-cols-1 gap-3 min-[20em]:grid-cols-2 sm:grid-cols-3 sm:gap-6">
      {dishes.map((dish, i) => (
        <Reveal key={dish.slug} delay={i * 0.08}>
          <ProductCard product={{ ...dish, tag: dish.greekName ?? dish.portion }} />
        </Reveal>
      ))}
      {dishes.length === 0 && <p className="col-span-full py-6 text-lg text-ink-soft">{t("today.empty")}</p>}
      <Reveal
        delay={0.24}
        className={cn(
          !inTwos && "min-[20em]:col-span-2 max-sm:min-h-32",
          inThrees === 0 ? "sm:hidden" : inThrees === 1 ? "sm:col-span-2" : "sm:col-span-1",
        )}
      >
        <Link href="/menu" className="focus-ring relative flex h-full items-end rounded-3xl bg-pastel-blue p-4 sm:p-7">
          <ArrowUpRight size={20} className="absolute right-4 top-4 text-ink/50 sm:right-7 sm:top-7" />
          <span className="max-w-[5em] font-display text-[1.6rem] leading-[1.05] text-ink sm:text-4xl">{t("today.all")}</span>
        </Link>
      </Reveal>
    </div>
  );
}
