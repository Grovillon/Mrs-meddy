"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Box, FromSite, ToSite } from "@/lib/admin/frame";
import { useWordEdits } from "@/lib/admin/use-word-edits";
import { comfortable, mayBeEmpty, oneLine } from "@/lib/admin/words";
import type { TextId } from "@/lib/data/texts";
import { useDesk } from "./desk";

/** As wide as on a computer, and shown smaller to fit in. Where that would be too small to read, it is as on a tablet or a phone. */
const WIDE = 1280;
const LEAST = 800;

const NBSP = "\u00A0";

type Pressed = Extract<FromSite, { say: "phrase" | "dish" | "place" }>;

/** The site, open. Whatever is pressed in it is changed right there, in a box beside it. */
export function SiteFrame({ path, onGo }: { path: string; onGo: (page: string) => void }) {
  const { content, dish } = useDesk();
  const { texts, waiting, write } = useWordEdits();
  const room = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const at = useRef<Box>({ left: 0, top: 0, width: 0, height: 0 });
  const [scale, setScale] = useState(1);
  const [ready, setReady] = useState(false);
  const [pressed, setPressed] = useState<Pressed | null>(null);
  const [typed, setTyped] = useState("");
  const id = pressed?.say === "phrase" ? pressed.id : null;

  const tell = (message: ToSite) => frame.current?.contentWindow?.postMessage(message, window.location.origin);
  /* Pressing something else keeps what was written, as long as it can be kept. */
  const keep = () => {
    const text = oneLine(typed);
    if (id && (text || mayBeEmpty(id))) write(id, text);
  };
  const close = () => {
    setPressed(null);
    tell({ say: "done" });
  };

  /** Under what was pressed, or over it. In the way of neither, if there is room. */
  const put = () => {
    if (!box.current || !room.current) return;
    const { offsetWidth: across, offsetHeight: tall } = box.current;
    const { clientWidth: width, clientHeight: height } = room.current;
    const under = (at.current.top + at.current.height) * scale + 15;
    const over = at.current.top * scale - 15 - tall;
    const top = under + tall + 12 <= height || over < 12 ? under : over;
    const within = (n: number, most: number) => Math.max(12, Math.min(n, most - 12));
    box.current.style.translate = `${within(at.current.left * scale - 14, width - across)}px ${within(top, height - tall)}px`;
  };

  const hear = (message: FromSite) => {
    switch (message.say) {
      case "ready":
        return setReady(true);
      case "moved":
        at.current = message.box;
        return put();
      case "nothing":
        keep();
        return setPressed(null);
      default:
        keep();
        at.current = message.box;
        setPressed(message);
        if (message.say === "phrase") setTyped(texts[message.id]);
    }
  };
  const latest = useRef({ hear, keep, put });
  useLayoutEffect(() => { latest.current = { hear, keep, put }; });

  useEffect(() => {
    const listen = ({ origin, source, data }: MessageEvent<FromSite>) => {
      if (origin === window.location.origin && source === frame.current?.contentWindow) latest.current.hear(data);
    };
    /* The window may never come back: what is half written waits with the rest. */
    const leave = () => { if (document.hidden) latest.current.keep(); };
    window.addEventListener("message", listen);
    document.addEventListener("visibilitychange", leave);
    return () => {
      window.removeEventListener("message", listen);
      document.removeEventListener("visibilitychange", leave);
    };
  }, []);

  /* What is being written is on the page at once. */
  useEffect(() => {
    if (ready) tell({ say: "texts", texts: id ? { ...texts, [id]: oneLine(typed) } : texts, waiting });
  }, [ready, texts, waiting, id, typed]);

  useLayoutEffect(() => {
    if (!room.current) return;
    const sizes = new ResizeObserver(([{ contentRect: { width } }]) => {
      setScale(width >= LEAST ? Math.min(1, width / WIDE) : 1);
      latest.current.put();
    });
    sizes.observe(room.current);
    return () => sizes.disconnect();
  }, []);
  useLayoutEffect(() => {
    latest.current.put();
    if (!box.current) return;
    const size = new ResizeObserver(() => latest.current.put());
    size.observe(box.current);
    return () => size.disconnect();
  }, [pressed, scale]);
  useAboveKeys();

  const chosenDish = pressed?.say === "dish" && dish(pressed.slug);
  return (
    <div className="words-site">
      <div ref={room} className="words-room">
        <p className="words-opening desk-soft" aria-hidden="true">Ανοίγει το site…</p>
        <iframe
          /* A page of its own each time: another address in the same one would be one more step for the Back button. */
          key={`${path} ${JSON.stringify(content.place)}`}
          ref={frame}
          title="Το site"
          src={`/admin/site/${path}`}
          style={{ width: `${100 / scale}%`, height: `${100 / scale}%`, transform: `scale(${scale})` }}
        />
      </div>
      {pressed && (
        <div ref={box} className="words-edit" onKeyDown={(e) => { if (e.key === "Escape") close(); }}>
          {pressed.say === "phrase" ? (
            <Phrase
              key={pressed.id}
              pressed={pressed}
              value={typed}
              onChange={setTyped}
              onCancel={close}
              onKeep={() => { keep(); close(); }}
              onGo={pressed.to !== undefined && pressed.to !== path ? () => { keep(); onGo(pressed.to!); } : undefined}
            />
          ) : (
            <div className="words-elsewhere">
              {chosenDish ? (
                <>
                  <b className="desk-en">{chosenDish.name}</b>
                  <p>Το όνομα, η τιμή, τα λόγια και η φωτογραφία του αλλάζουν στα «Όλα{NBSP}τα{NBSP}φαγητά».</p>
                </>
              ) : (
                <>
                  <b>Ώρες, διεύθυνση, τηλέφωνο</b>
                  <p>Αλλάζουν όλα μαζί, σε μία σελίδα.</p>
                </>
              )}
              <div className="words-edit-foot">
                <button type="button" className="desk-btn desk-btn--bare" onClick={close}>Κλείσε το</button>
                {chosenDish ? (
                  <Link className="desk-btn" href={`/admin/dishes?dish=${chosenDish.slug}`}>Πάμε εκεί</Link>
                ) : (
                  <button type="button" className="desk-btn" onClick={() => onGo("place")}>Πάμε εκεί</button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Phrase({ pressed: { id, what, also, everywhere }, value, onChange, onCancel, onKeep, onGo }: {
  pressed: Extract<FromSite, { say: "phrase" }>;
  value: string;
  onChange: (text: string) => void;
  onCancel: () => void;
  onKeep: () => void;
  onGo?: () => void;
}) {
  const { firstTexts } = useDesk();
  const field = useRef<HTMLTextAreaElement>(null);
  /* With a finger one reads it first, and brings up the keyboard by touching the text. */
  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    field.current?.focus();
    field.current?.setSelectionRange(value.length, value.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when it opens
  }, []);
  const hole = !value.trim() && !mayBeEmpty(id);
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (!hole) onKeep(); }}>
      <label className="desk-field">
        <b>{what}</b>
        <textarea
          ref={field}
          className="desk-box desk-en"
          lang="en"
          rows={1 + Math.floor(firstTexts[id].length / 56)}
          maxLength={1500}
          enterKeyHint="done"
          aria-invalid={hole}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }}
        />
      </label>
      <p className="desk-hint" aria-live="polite">
        <Hint id={id} value={value} />{" "}
        {everywhere ? "Αλλάζει σε όλες τις σελίδες." : also && "Αλλάζει όπου αλλού φαίνεται."}
      </p>
      <div className="words-edit-foot">
        {onGo && <button type="button" className="desk-link" onClick={onGo}>Άνοιξε αυτή τη σελίδα</button>}
        {oneLine(value) !== firstTexts[id] && <button type="button" className="desk-link" onClick={() => { onChange(firstTexts[id]); field.current?.focus(); }}>Όπως ήταν στην αρχή</button>}
        <button type="button" className="desk-btn desk-btn--bare" onClick={onCancel}>Άκυρο</button>
        <button type="submit" className="desk-btn" disabled={hole}>Κράτα το</button>
      </div>
    </form>
  );
}

/** What to know about a phrase while it is being written. */
export function Hint({ id, value }: { id: TextId; value: string }) {
  const { firstTexts } = useDesk();
  const text = oneLine(value);
  const most = comfortable(firstTexts[id]);
  if (!text) return mayBeEmpty(id) ? "Κενό δεν θα φαίνεται καθόλου." : <span className="desk-wrong">Εδώ κάτι πρέπει να γράφει.</span>;
  if (/\p{Script=Greek}/u.test(text)) return <b className="desk-wrong">Έχει και ελληνικά γράμματα μέσα. Το site είναι στα αγγλικά.</b>;
  if (firstTexts[id].includes("{date}")) return "Στα {date} και {time} μπαίνουν μόνα τους η μέρα και η ώρα.";
  if (text.length > most) return <b>Έχει {text.length} γράμματα. Άνετα χωράει ως {most}: δες αν σου αρέσει έτσι.</b>;
  return `Στα αγγλικά. Χωράει άνετα ως ${most} γράμματα.`;
}

/** On a phone the keyboard lies over the page. The screen is then only as tall as what is left above it. */
function useAboveKeys() {
  useEffect(() => {
    const seen = window.visualViewport;
    if (!seen) return;
    const { style } = document.documentElement;
    const fit = () => {
      style.setProperty("--seen", `${Math.round(seen.height * seen.scale)}px`);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    fit();
    seen.addEventListener("resize", fit);
    return () => {
      seen.removeEventListener("resize", fit);
      style.removeProperty("--seen");
    };
  }, []);
}
