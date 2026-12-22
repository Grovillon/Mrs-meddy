"use client";

import { useDesk } from "@/components/admin/desk";
import { WEEKDAYS } from "@/lib/days";
import type { DayPlan, Dish, Weekday } from "@/lib/types";
import { same } from "./changes";
import { useEdits } from "./use-edits";

/** The changes that wait on "Όλα τα φαγητά": what is different about each dish, and the usual days it is on. */
export function useDishEdits() {
  const { content, dish: live } = useDesk();
  const { changes = {}, put, forget } = useEdits("dishes");
  const planOf = (day: Weekday) => (changes[`day.${day}`]?.now as DayPlan | undefined) ?? content.week[day];

  return {
    changes,
    /** A dish as it will be once everything here has gone up. */
    dishOf: (slug: string) => (changes[`dish.${slug}`]?.now as Dish | undefined) ?? live(slug),
    change: (slug: string, patch: Partial<Dish>) => {
      const is = live(slug);
      if (is) put(`dish.${slug}`, is, (dish) => ({ ...dish, ...patch }));
    },
    /** The weekdays it is on. */
    daysOf: (slug: string) => WEEKDAYS.filter((day) => planOf(day).dishes.includes(slug)),
    toggleDay: (slug: string, day: Weekday) =>
      put(`day.${day}`, content.week[day], ({ dishes, ...rest }) => {
        /* Taken off and put back on, it goes where it was. */
        const without = (list: string[]) => list.filter((one) => one !== slug);
        const before = content.week[day].dishes;
        if (dishes.includes(slug)) return { ...rest, dishes: without(dishes) };
        return { ...rest, dishes: before.includes(slug) && same(without(before), dishes) ? before : [...dishes, slug] };
      }),
    /** Lets go of everything, or of one dish only. */
    forget: (slug?: string) => forget(slug && `dish.${slug}`),
  };
}
