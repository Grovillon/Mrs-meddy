"use client";

import { useSyncExternalStore } from "react";
import { kitchenDate } from "@/lib/days";

/* A page left open overnight looks again when somebody comes back to it. */
const onReturn = (look: () => void) => {
  document.addEventListener("visibilitychange", look);
  return () => document.removeEventListener("visibilitychange", look);
};

/**
 * Today's date in the kitchen. `builtOn` is the day the server drew the page: the first
 * picture has to match it, and if that was yesterday the right day follows at once.
 */
export const useToday = (builtOn: string) => useSyncExternalStore(onReturn, kitchenDate, () => builtOn);
