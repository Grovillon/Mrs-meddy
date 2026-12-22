import { PLATE_PX, WHOLE_PX } from "@/lib/photo";
import type { Dish, DishPhoto, PhotoCut } from "@/lib/types";
import type { Changes } from "./changes";

/*
 * What happens to a photo in the browser, before it goes anywhere: it is made small, everything
 * the camera wrote in it (where it was taken, for one) is left behind, and it is cut round.
 */

/* The whole photos that have been opened in this window, by their address. */
const opened = new Map<string, Promise<HTMLImageElement>>();

async function open(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

/** The whole photo a dish's plate was cut from. */
export function wholeOf(whole: string) {
  let image = opened.get(whole);
  if (!image) {
    image = open(whole.startsWith("https://") ? `/admin/photo?src=${encodeURIComponent(whole)}` : whole);
    image.catch(() => opened.delete(whole));
    opened.set(whole, image);
  }
  return image;
}

function draw(width: number, height: number, how: (on: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const on = canvas.getContext("2d")!;
  on.fillStyle = "#fff"; /* behind a picture with holes in it */
  on.fillRect(0, 0, width, height);
  on.imageSmoothingQuality = "high";
  how(on);
  return canvas;
}
const jpegOf = (canvas: HTMLCanvasElement) =>
  new Promise<Blob>((done, failed) => canvas.toBlob((jpeg) => (jpeg ? done(jpeg) : failed(new Error("no picture"))), "image/jpeg", 0.85));

/** A photo from the phone or the computer, made small. Fails if the browser cannot open that kind of file. */
export async function small(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const full = await open(url);
    const less = Math.min(1, WHOLE_PX / Math.max(full.naturalWidth, full.naturalHeight));
    const [width, height] = [Math.round(full.naturalWidth * less), Math.round(full.naturalHeight * less)];
    const jpeg = await jpegOf(draw(width, height, (on) => on.drawImage(full, 0, 0, width, height)));
    return { jpeg, image: await open(URL.createObjectURL(jpeg)) };
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** It got there, and it was not kept: 401 when the password has to be given again. */
export class NotKept extends Error {
  constructor(readonly status: number) {
    super(`The photo was not kept: ${status}`);
  }
}

/** Sends it to be kept, and says where it is from then on. */
export async function send(jpeg: Blob, image?: HTMLImageElement): Promise<string> {
  const answer = await fetch("/admin/photo", { method: "POST", headers: { "Content-Type": "image/jpeg" }, body: jpeg });
  if (!answer.ok) throw new NotKept(answer.status);
  const { src } = await answer.json();
  if (image) opened.set(src, Promise.resolve(image));
  return src;
}

/** The square of the photo that the plate shows, in the photo's own dots. It never reaches outside it. */
export function squareOf({ naturalWidth: w, naturalHeight: h }: { naturalWidth: number; naturalHeight: number }, { x, y, zoom }: PhotoCut) {
  const side = Math.min(w, h) / zoom;
  const within = (middle: number, whole: number) => Math.min(Math.max(middle * whole, side / 2), whole - side / 2);
  return { x: within(x, w), y: within(y, h), side };
}

const cutTo = (image: HTMLImageElement, cut: PhotoCut, size: number) => {
  const { x, y, side } = squareOf(image, cut);
  return draw(size, size, (on) => on.drawImage(image, x - side / 2, y - side / 2, side, side, 0, 0, size, size));
};

/** What the plate will look like, as an address that can be kept with the draft. */
export const glimpse = (image: HTMLImageElement, cut: PhotoCut) => cutTo(image, cut, 420).toDataURL("image/jpeg", 0.8);
const isGlimpse = (photo: DishPhoto) => photo.src.startsWith("data:");

/** Dishes whose photo was changed have only a glimpse of it so far: here they get the real one. */
export async function withPhotos(changes: Changes): Promise<Changes> {
  const all = Object.entries(changes).map(async ([id, change]) => {
    const dish = change.now as Dish | null;
    if (!id.startsWith("dish.") || !dish?.photo || !isGlimpse(dish.photo)) return [id, change];
    const { whole, cut } = dish.photo;
    const src = await send(await jpegOf(cutTo(await wholeOf(whole), cut, PLATE_PX)));
    return [id, { ...change, now: { ...dish, photo: { whole, cut, src } } }];
  });
  return Object.fromEntries(await Promise.all(all));
}
