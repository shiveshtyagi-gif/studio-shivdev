import { useEffect, useRef, type MouseEvent, type PointerEvent, type RefObject } from "react";

/** Finger or mouse travel, in pixels, before a press counts as a drag. */
const SLOP = 6;
/** A still press longer than this is a "hold", so releasing opens nothing. */
const HOLD_MS = 500;

type Press = {
  pointer: number;
  x: number;
  /** Where the moving strip was when pressed (null if it isn't animating). */
  time: number | null;
  /** The hand-set shift when pressed, used when the strip stands still. */
  shift: number;
  at: number;
  dragged: boolean;
};

/**
 * Lets people hold the poster strip and drag it. It stops under the finger,
 * follows it, and carries on from wherever it is let go. A drag or a long hold
 * never opens a video. Vertical swipes still scroll the page (the strip needs
 * `touch-action: pan-y`).
 *
 * The strip is moved by changing its CSS animation's time, and paused with the
 * `data-held` attribute, so the stylesheet's other pauses keep working (calling
 * the animation's pause() or play() would switch those off).
 */
export function useStripDrag() {
  const strip = useRef<HTMLDivElement>(null);
  const press = useRef<Press | null>(null);
  const shift = useRef(0);
  const swallowClick = useRef(false);

  const animation = () => strip.current?.getAnimations()[0] as Animation | undefined;

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    swallowClick.current = false;
    if (!e.isPrimary || e.button !== 0 || !strip.current) return;
    strip.current.dataset.held = "";
    const time = animation()?.currentTime;
    press.current = {
      pointer: e.pointerId,
      x: e.clientX,
      time: typeof time === "number" ? time : null,
      shift: shift.current,
      at: e.timeStamp,
      dragged: false,
    };
  };

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const p = press.current;
    const el = strip.current;
    if (!p || !el || e.pointerId !== p.pointer) return;
    const dx = e.clientX - p.x;
    if (!p.dragged) {
      if (Math.abs(dx) < SLOP) return;
      p.dragged = true;
      // Keep receiving the drag even if the pointer leaves the strip.
      e.currentTarget.setPointerCapture(p.pointer);
    }
    // The first row is the full set of posters, and one set's width is a full loop.
    const loop = el.firstElementChild?.getBoundingClientRect().width ?? 0;
    if (loop <= 0) return;
    const anim = animation();
    const duration = Number(anim?.effect?.getTiming().duration);
    if (anim && p.time !== null && duration > 0) {
      const time = p.time + (dx / loop) * duration;
      // Wrap round, staying past the first loop so the negative start delay
      // never leaves the animation waiting to begin.
      anim.currentTime = (((time % duration) + duration) % duration) + duration;
    } else {
      // Reduced motion: the strip stands still and only moves by hand.
      const half = loop / 2;
      shift.current = ((((p.shift + dx + half) % loop) + loop) % loop) - half;
      el.style.translate = `${shift.current}px`;
    }
  };

  const release = (e: PointerEvent<HTMLElement>) => {
    const p = press.current;
    if (!p || e.pointerId !== p.pointer) return;
    press.current = null;
    delete strip.current?.dataset.held;
    swallowClick.current = p.dragged || e.timeStamp - p.at > HOLD_MS;
  };

  const onClickCapture = (e: MouseEvent) => {
    // detail is 0 for a keyboard "click", which always works.
    if (!swallowClick.current || e.detail === 0) return;
    swallowClick.current = false;
    e.preventDefault();
    e.stopPropagation();
  };

  return {
    strip,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: release,
      onPointerCancel: release,
      onClickCapture,
    },
  };
}

/**
 * Makes the strip move in whole screen pixels. A browser that slides a big
 * picture by part of a pixel has to blend it, which looks soft and shimmery on
 * sharp (2x) screens. Here the slide is split into one step per device pixel,
 * so every picture lands exactly on a pixel on every frame.
 */
export function usePixelSteps(strip: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = strip.current;
    const set = el?.firstElementChild;
    if (!el || !set) return;
    const apply = () => {
      const steps = Math.round(set.getBoundingClientRect().width * window.devicePixelRatio);
      if (steps > 0) el.style.setProperty("--ease", `steps(${steps}, end)`);
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(set);
    // Moving the window to a screen with a different sharpness.
    window.addEventListener("resize", apply);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", apply);
    };
  }, [strip]);
}
