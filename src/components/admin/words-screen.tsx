"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { PAGES } from "@/lib/admin/frame";
import { isHalf, LOOKS, looksRight, type PlaceLine } from "@/lib/admin/place";
import { useWordEdits } from "@/lib/admin/use-word-edits";
import { whatIsSaid } from "@/lib/admin/words";
import { Bar } from "./bar";
import { useDesk } from "./desk";
import { LaterForm } from "./later-form";
import { PlaceForm } from "./place-form";
import { SiteFrame } from "./site-frame";
import "./words.css";

const goTo = (page: string) => window.history.pushState(null, "", page ? `/admin/words?page=${page}` : "/admin/words");

/** Every phrase of the site is changed where it stands: the site itself is open in here. */
export function WordsScreen() {
  const { texts } = useWordEdits();
  const asked = useSearchParams().get("page") ?? "";
  const page = asked === "place" || asked === "later" || PAGES.some(({ path }) => path === asked) ? asked : "";
  const isSite = page !== "place" && page !== "later";

  const choice = (to: string, name: string) => (
    <button key={to} type="button" aria-current={to === page ? "page" : undefined} onClick={() => goTo(to)}>{name}</button>
  );
  const pages = useRef<HTMLElement>(null);
  /* On a phone the pages are in a row that is wider than the screen. */
  useEffect(() => {
    pages.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
  }, [page]);

  return (
    <div className="words" data-site={isSite || undefined}>
      <nav ref={pages} className="words-pages" aria-label="Σελίδες του site">
        <h1 className="desk-h">Κείμενα</h1>
        {PAGES.map(({ path, name }) => choice(path, name === "Αρχική" ? name : texts[name]))}
        <hr />
        {choice("place", "Ώρες, διεύθυνση, τηλέφωνο")}
        {choice("later", "Καλάθι, φόρμες, Google")}
      </nav>
      {page === "place" ? <PlaceForm /> : page === "later" ? <LaterForm /> : <SiteFrame key={page} path={page} onGo={goTo} />}
      <WordsBar />
    </div>
  );
}

function WordsBar() {
  const { publish } = useDesk();
  const { changes, holes, place, forget } = useWordEdits();
  const wrong = [
    ...(holes.length ? [holes.length === 1 ? "Μια φράση έμεινε κενή" : `${holes.length} φράσεις έμειναν κενές`] : []),
    ...(changes.place && place.hours.some(isHalf) ? ["Μια μέρα έχει μόνο τη μία ώρα"] : []),
    ...(changes.place && (Object.keys(LOOKS) as PlaceLine[]).some((line) => !looksRight(place, line)) ? ["Κάτι δεν μοιάζει σωστό στη διεύθυνση ή στα τηλέφωνα"] : []),
  ];
  return (
    <Bar
      count={Object.keys(changes).length}
      what={wrong.length ? wrong.join(" · ") : whatIsSaid(changes)}
      idle="Πάτησε όποια φράση θέλεις να αλλάξεις"
      idleMore="Τίποτα δεν ανεβαίνει μέχρι να το πεις"
      about={/^(text\.|place$)/}
      ready={!wrong.length}
      onCancel={() => forget()}
      onPublish={async () => { if (await publish(changes, whatIsSaid(changes))) forget(); }}
    />
  );
}
