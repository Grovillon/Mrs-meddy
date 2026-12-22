"use client";

import { useSyncExternalStore } from "react";
import { Check } from "lucide-react";
import { notYet } from "@/lib/admin/greek";
import { useDesk } from "./desk";

const never = () => () => {};
/** False while the server draws and for the first picture in the browser: what depends on the clock on the wall comes right after. */
export const useInBrowser = () => useSyncExternalStore(never, () => true, () => false);

const dayOf = (time: Date) => time.toDateString();
const clock = new Intl.DateTimeFormat("el-GR", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

/**
 * The bar at the bottom of a screen. While something is waiting it says what, and that is where
 * it goes up from. Otherwise it says what the site shows, and today's last change can be taken back.
 */
export function Bar({ count, what, idle, idleMore, scope, go = "Ανέβασέ το στο site", ready = true, about, onCancel, onPublish, children }: {
  count: number;
  /** What is waiting, in a few words. */
  what?: string;
  /** What it says when nothing is. */
  idle: string;
  idleMore?: string;
  /** From when to when it is good, if there is a choice. */
  scope?: React.ReactNode;
  go?: string;
  ready?: boolean;
  /** Where what it says when nothing waits is needed, it gives way only to a change of these. The button is then there from the start. */
  about?: RegExp;
  onCancel: () => void;
  onPublish: () => void;
  /** Something else that can be done with it instead. */
  children?: React.ReactNode;
}) {
  const { content: { last }, takeBack, busy, problem, forgetProblem } = useDesk();
  const here = useInBrowser();
  const at = last && new Date(last.at);

  if (count === 0 && !problem && here && at && dayOf(at) === dayOf(new Date()) && (!about || Object.keys(last.after).some((id) => about.test(id)))) {
    return (
      <footer className="desk-bar desk-bar--done" role="status">
        <Check size={22} strokeWidth={2.6} aria-hidden="true" />
        <p className="desk-bar-what">
          <b>{last.back ? "Γύρισε όπως ήταν" : last.label.endsWith("(κρυφό)") ? "Φυλάχτηκε" : "Το site άλλαξε"} στις {clock.format(at)}</b>
          <span className="desk-soft">{last.label}</span>
        </p>
        <button type="button" className="desk-link" disabled={busy} onClick={takeBack}>
          {busy ? "Μια στιγμή…" : last.back ? "Ξαναβάλ’ το" : "Αναίρεση"}
        </button>
      </footer>
    );
  }

  return (
    <footer className={`desk-bar${count ? " desk-bar--waiting" : ""}`} role="status">
      <span className={`desk-dot${count || problem ? " desk-dot--waiting" : ""}`} />
      <p className="desk-bar-what">
        {problem ? <b className="desk-wrong">{problem}</b> : <b className={count && what ? "desk-bar-count" : ""}>{count ? notYet(count) : idle}</b>}
        <span className="desk-soft">{count ? what : idleMore}</span>
      </p>
      {count > 0 && (
        <>
          {scope}
          <button type="button" className="desk-btn desk-btn--bare" disabled={busy} onClick={() => { forgetProblem(); onCancel(); }}>Άκυρο</button>
          {children}
          <button type="button" className="desk-btn" disabled={busy || !ready} onClick={onPublish}>{busy ? "Ανεβαίνει…" : go}</button>
        </>
      )}
      {count === 0 && about && <button type="button" className="desk-btn desk-btn--later" disabled>{go}</button>}
    </footer>
  );
}
