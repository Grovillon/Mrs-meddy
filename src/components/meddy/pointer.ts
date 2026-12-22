/**
 * One shared record of where the cursor or finger is, for everything that
 * watches it. Listeners are only attached while somebody is subscribed.
 */
export const pointer = {
  x: 0,
  y: 0,
  /** How far it moved in the last event, in pixels. */
  dx: 0,
  speed: 0,
  /** performance.now() of the last movement; -1e9 before the first one. */
  at: -1e9,
  mouse: false,
};

type Listener = () => void;
const listeners = new Set<Listener>();
let attached = false;

function onPointer(event: PointerEvent) {
  if (!event.isTrusted) return; /* framer-motion sends a press of its own, at 0,0, when a button is pressed with Enter */
  const first = pointer.at < 0;
  pointer.dx = first ? 0 : event.clientX - pointer.x;
  pointer.speed = first ? 0 : Math.min(60, Math.hypot(pointer.dx, event.clientY - pointer.y));
  pointer.x = event.clientX;
  pointer.y = event.clientY;
  pointer.at = performance.now();
  pointer.mouse = event.pointerType === "mouse";
  listeners.forEach((fn) => fn());
}

export function onPointerMove(fn: Listener) {
  listeners.add(fn);
  if (!attached) {
    attached = true;
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
  }
  return () => {
    listeners.delete(fn);
    if (!listeners.size && attached) {
      attached = false;
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
    }
  };
}

/** Milliseconds since the cursor or finger last moved. */
export const pointerIdle = () => performance.now() - pointer.at;
