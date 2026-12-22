"use client";

import { DishLink } from "@/components/dish-window/dish-window";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { tableOn } from "@/lib/content/site";
import { useSite, useTexts } from "@/lib/content/site-context";
import { daysFrom, weekOf } from "@/lib/days";
import { useToday } from "@/lib/today";
import { breakable } from "@/lib/utils";

const dayColors = ["yellow", "pink", "blue", "green", "yellow", "pink", "blue"] as const;

/** Monday to Sunday. A day that has gone by stands for the next one: last Monday's table is no use to anybody. */
export function WeekTable({ builtOn }: { builtOn: string }) {
  const t = useTexts();
  const site = useSite();
  const today = useToday(builtOn);
  return (
    <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
      {weekOf(today).map((date, i) => {
        const { day, dishes, note } = tableOn(site, date < today ? daysFrom(date, 7) : date);
        return (
          <Reveal key={day} delay={(i % 7) * 0.05} className="h-full">
            <div className="flex h-full flex-col gap-4 rounded-3xl bg-cream p-5">
              <div className="flex items-center justify-between">
                <span className="font-display text-lg text-ink">
                  {day.slice(0, 3)}
                </span>
                <Badge color={dayColors[i % dayColors.length]}>{t("week.day")} {i + 1}</Badge>
              </div>
              <ul className="flex flex-1 flex-col gap-2">
                {dishes.map((dish) => (
                  <li key={dish.slug} className="rounded-xl bg-white text-sm text-ink-soft">
                    <DishLink slug={dish.slug} className="w-full rounded-xl px-3 py-2 transition-colors hover:bg-pastel-yellow/50 hover:text-ink">
                      {breakable(dish.name)}
                    </DishLink>
                  </li>
                ))}
                {dishes.length === 0 && <li className="px-3 py-2 text-sm text-ink-soft">{t("week.empty")}</li>}
              </ul>
              {note && (
                <p className="text-xs italic leading-relaxed text-ink-faint">
                  {note}
                </p>
              )}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
