"use client";

import { useCallback, useSyncExternalStore } from "react";

/*
 * What has been changed on a screen and has not gone up yet. It waits in this browser, so that
 * a closed window, a call or a lost connection costs nothing. Each screen has its own.
 */
const drafts = new Map<string, unknown>();
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((listen) => listen());
const nameOf = (screen: string) => `mrs-meddy.${screen}`;

function read(screen: string) {
  if (!drafts.has(screen)) {
    let found: unknown;
    try {
      found = JSON.parse(localStorage.getItem(nameOf(screen)) ?? "null") ?? undefined;
    } catch {
      /* not allowed here, or not ours: start from nothing */
    }
    drafts.set(screen, found);
  }
  return drafts.get(screen);
}

function keep(screen: string, next: unknown) {
  drafts.set(screen, next);
  try {
    if (next === undefined) localStorage.removeItem(nameOf(screen));
    else localStorage.setItem(nameOf(screen), JSON.stringify(next));
  } catch {
    /* no room, or not allowed: then it lasts as long as the window does */
  }
  tell();
}

function subscribe(listen: () => void) {
  /* The same screen in another window. */
  const elsewhere = (e: StorageEvent) => {
    if (e.key === null) drafts.clear();
    else if (e.key.startsWith(nameOf(""))) drafts.delete(e.key.slice(nameOf("").length));
    else return;
    listen();
  };
  listeners.add(listen);
  window.addEventListener("storage", elsewhere);
  return () => {
    listeners.delete(listen);
    window.removeEventListener("storage", elsewhere);
  };
}

type Next<T> = T | undefined | ((now: T | undefined) => T | undefined);

/** The draft of a screen, if there is one, and how to change it. Undefined throws it away. */
export function useDraft<T extends object>(screen: string) {
  const draft = useSyncExternalStore(subscribe, () => read(screen) as T | undefined, () => undefined);
  const change = useCallback(
    (next: Next<T>) => keep(screen, typeof next === "function" ? next(read(screen) as T | undefined) : next),
    [screen],
  );
  return [draft, change] as const;
}
