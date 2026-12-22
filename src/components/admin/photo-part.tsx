"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Camera } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { hasArt } from "@/components/dishes/dish-art";
import { PhotoPlate } from "@/components/dishes/photo-plate";
import { glimpse, NotKept, send, small, squareOf, wholeOf } from "@/lib/admin/photos";
import type { Dish, PhotoCut, Tint } from "@/lib/types";
import { DishPic } from "./dish-pic";
import { Seg } from "./seg";

const CLOSEST = 4; /* any closer, and there is not enough photo left to look at */
const START: PhotoCut = { x: 0.5, y: 0.5, zoom: 1 };
const TINTS: [Tint, string][] = [["yellow", "κίτρινο"], ["pink", "ροζ"], ["green", "πράσινο"], ["blue", "γαλάζιο"]];

/** A photo that is here only: it is on its way to be kept, or it did not get there. */
export type Waiting = "keeping" | "lost" | false;

/** Moved as far as the photo goes, and no further. */
function within(image: HTMLImageElement, { zoom, ...middle }: PhotoCut): PhotoCut {
  const near = Math.min(CLOSEST, Math.max(1, zoom));
  const { x, y } = squareOf(image, { ...middle, zoom: near });
  return { x: x / image.naturalWidth, y: y / image.naturalHeight, zoom: near };
}

/** The whole photo of a dish. Undefined until it is here, null if it cannot be opened. */
function useWhole(whole: string | undefined) {
  const [found, setFound] = useState<{ whole: string; image: HTMLImageElement | null }>();
  useEffect(() => {
    if (!whole) return;
    let here = true;
    const say = (image: HTMLImageElement | null) => { if (here) setFound({ whole, image }); };
    wholeOf(whole).then(say, () => say(null));
    return () => { here = false; };
  }, [whole]);
  return found && found.whole === whole ? found.image : undefined;
}

/**
 * What a dish looks like: its photo, moved about until the food is in the middle of the plate,
 * and the colour behind it. The photo is sent as soon as it is chosen, so that it is not lost.
 */
export function PhotoPart({ dish, input, onChange, onWaiting }: {
  dish: Pick<Dish, "slug" | "photo" | "drawn" | "color">;
  /** The box that opens the camera or the folder: other buttons press it too. */
  input: React.RefObject<HTMLInputElement | null>;
  onChange: (patch: Partial<Dish>) => void;
  onWaiting: (waiting: Waiting) => void;
}) {
  const { slug, photo, drawn, color } = dish;
  const [chosen, setChosen] = useState<{ jpeg: Blob; image: HTMLImageElement; cut: PhotoCut } | null>(null);
  const [moved, setMoved] = useState<PhotoCut | null>(null);
  const [trouble, setTrouble] = useState<"open" | "send" | "store" | "out" | null>(null);
  const path = usePathname();
  const turn = useRef(0);
  const latest = useRef(START);
  const whole = useWhole(photo?.whole);
  const image = chosen?.image ?? whole;
  const cut = moved ?? chosen?.cut ?? photo?.cut ?? START;
  const isPhoto = Boolean(chosen || (photo && !drawn));

  const keep = async (one: { jpeg: Blob; image: HTMLImageElement }) => {
    const mine = ++turn.current;
    setTrouble(null);
    onWaiting("keeping");
    try {
      const whole = await send(one.jpeg, one.image);
      if (mine !== turn.current) return; /* another one has been chosen since */
      onChange({ photo: { whole, cut: latest.current, src: glimpse(one.image, latest.current) }, drawn: undefined });
      setChosen(null);
      onWaiting(false);
    } catch (error) {
      if (mine !== turn.current) return;
      setTrouble(!(error instanceof NotKept) ? "send" : error.status === 401 ? "out" : "store");
      onWaiting("lost");
    }
  };
  const choose = async (file: File | undefined) => {
    if (!file) return;
    try {
      const one = await small(file);
      latest.current = START;
      setMoved(null);
      setChosen({ ...one, cut: START });
      await keep(one);
    } catch {
      setTrouble("open");
    }
  };
  const letGo = () => {
    turn.current++;
    setChosen(null);
    setMoved(null);
    setTrouble(null);
    onWaiting(false);
  };

  const move = (next: PhotoCut) => {
    latest.current = within(image!, next);
    setMoved(latest.current);
  };
  /* The cards beside it follow when the hand stops. */
  useEffect(() => {
    if (!moved) return;
    const rest = setTimeout(() => {
      setMoved(null);
      if (chosen) setChosen({ ...chosen, cut: moved });
      else if (photo && image) onChange({ photo: { ...photo, cut: moved, src: glimpse(image, moved) } });
    }, 160);
    return () => clearTimeout(rest);
  });

  const press = () => input.current?.click();
  return (
    <section className="shot" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); choose(e.dataTransfer.files[0]); }}>
      <div className="shot-frame" style={{ background: `var(--color-pastel-${color})` }}>
        {isPhoto && image ? (
          <Plate image={image} cut={cut} onStart={() => { latest.current = cut; }} onMove={(change) => move(change(latest.current))} />
        ) : isPhoto ? (
          <PhotoPlate src={photo!.src} />
        ) : hasArt(slug) ? (
          <DishPic dish={{ ...dish, name: "", description: "", price: 0, categories: [] }} />
        ) : (
          <button type="button" className="shot-empty" onClick={press}><Camera size={34} strokeWidth={1.6} aria-hidden="true" />Βάλε τη φωτογραφία του</button>
        )}
      </div>

      <div className="shot-side">
        <b className="desk-label">Φωτογραφία</b>
        {trouble === "open" ? (
          <p className="desk-wrong" role="alert">Αυτό το αρχείο δεν ανοίγει εδώ. Διάλεξε μια φωτογραφία JPG ή PNG.</p>
        ) : trouble === "out" ? (
          <p className="desk-wrong" role="alert">
            Πέρασε καιρός και η πόρτα έκλεισε. <Link className="desk-link" href={`/admin/login?to=${encodeURIComponent(path)}`}>Μπες ξανά</Link> και διάλεξέ την πάλι.
          </p>
        ) : trouble ? (
          <p className="desk-wrong" role="alert">
            {trouble === "store" ? "Δεν φυλάχτηκε, η αποθήκη δεν τη δέχτηκε." : "Δεν φυλάχτηκε. Δες αν έχεις σύνδεση."}{" "}
            <button type="button" className="desk-link" onClick={() => keep(chosen!)}>Δοκίμασε ξανά</button>{" ή "}
            <button type="button" className="desk-link" onClick={letGo}>άσ’ την</button>
          </p>
        ) : (
          <p className="desk-hint" role="status">
            {chosen ? "Τη φυλάω…" : isPhoto ? "Σύρε τη μέχρι να έρθει το φαγητό στη μέση του πιάτου." : "Από ψηλά και με φως από παράθυρο δείχνει καλύτερα. Το site την κόβει μόνο του στο σωστό μέγεθος."}
          </p>
        )}
        {hasArt(slug) && photo && !chosen && (
          <Seg
            label="Τι δείχνει το site"
            value={drawn ? "drawing" : "photo"}
            options={[{ value: "drawing", label: "ζωγραφιά" }, { value: "photo", label: "φωτογραφία" }]}
            onChange={(show) => onChange({ drawn: show === "drawing" || undefined })}
          />
        )}
        {isPhoto && image && (
          <label className="shot-zoom">
            <span aria-hidden="true">μακριά</span>
            <input type="range" min={0} max={1} step={0.01} aria-label="Πόσο κοντά είναι το φαγητό" value={Math.log(cut.zoom) / Math.log(CLOSEST)} onChange={(e) => move({ ...cut, zoom: CLOSEST ** Number(e.target.value) })} />
            <span aria-hidden="true">κοντά</span>
          </label>
        )}
        <div className="shot-acts">
          <button type="button" className="desk-btn desk-btn--line" onClick={press}>{photo || chosen ? "Άλλη φωτογραφία" : "Διάλεξε φωτογραφία"}</button>
          <div className="shot-dots" role="radiogroup" aria-label="Φόντο">
            <span aria-hidden="true">Φόντο</span>
            {TINTS.map(([tint, name]) => (
              <label key={tint} title={name} style={{ background: `var(--color-pastel-${tint})` }}>
                <input type="radio" name="tint" aria-label={name} checked={color === tint} onChange={() => onChange({ color: tint })} />
              </label>
            ))}
          </div>
        </div>
        <input ref={input} type="file" accept="image/*" hidden onChange={(e) => { choose(e.target.files?.[0]); e.target.value = ""; }} />
      </div>
    </section>
  );
}

interface Point { x: number; y: number }
const middleOf = (points: Point[]) => ({ x: points.reduce((sum, { x }) => sum + x, 0) / points.length, y: points.reduce((sum, { y }) => sum + y, 0) / points.length });
const apart = ([a, b]: Point[]) => (b ? Math.hypot(a.x - b.x, a.y - b.y) || 1 : 1);

/** The plate, large. One finger moves the photo inside it, two bring it closer; so do the arrow keys and + and -. */
function Plate({ image, cut, onStart, onMove }: {
  image: HTMLImageElement;
  cut: PhotoCut;
  onStart: () => void;
  onMove: (change: (now: PhotoCut) => PhotoCut) => void;
}) {
  const fingers = useRef(new Map<number, Point>());
  const { x, y, side } = squareOf(image, cut);
  const share = (dots: number) => `${(dots / side) * 100}%`;

  /* By how much of the plate, and how many times closer. */
  const nudge = (right: number, down: number, closer = 1) =>
    onMove((now) => {
      const { side } = squareOf(image, now);
      return { x: now.x - (right * side) / image.naturalWidth, y: now.y - (down * side) / image.naturalHeight, zoom: now.zoom * closer };
    });
  const lift = (e: React.PointerEvent) => fingers.current.delete(e.pointerId);
  const keys: Record<string, [number, number, number?]> = { ArrowLeft: [-0.04, 0], ArrowRight: [0.04, 0], ArrowUp: [0, -0.04], ArrowDown: [0, 0.04], "+": [0, 0, 1.1], "=": [0, 0, 1.1], "-": [0, 0, 1 / 1.1] };

  return (
    <span className="shot-plate">
      <span
        className="shot-round"
        role="img"
        tabIndex={0}
        aria-label="Η φωτογραφία μέσα στο πιάτο. Μετακινείται με τα βελάκια."
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          onStart();
        }}
        onPointerMove={(e) => {
          if (!fingers.current.has(e.pointerId)) return;
          const before = [...fingers.current.values()];
          fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          const after = [...fingers.current.values()];
          const [from, to] = [middleOf(before), middleOf(after)];
          const wide = e.currentTarget.clientWidth;
          nudge((to.x - from.x) / wide, (to.y - from.y) / wide, apart(after) / apart(before));
        }}
        onPointerUp={lift}
        onPointerCancel={lift}
        onKeyDown={(e) => {
          const how = keys[e.key];
          if (!how) return;
          e.preventDefault();
          onStart();
          nudge(...how);
        }}
      >
        {/* It is already in the browser: there is nothing to fetch, and nothing for next/image to do. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image.src} alt="" draggable={false} style={{ width: share(image.naturalWidth), left: share(side / 2 - x), top: share(side / 2 - y) }} />
      </span>
    </span>
  );
}
