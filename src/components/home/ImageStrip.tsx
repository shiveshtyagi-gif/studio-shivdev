"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { PlayIcon } from "@/components/PlayIcon";
import { stripSrcSet, youtubeUrl, type Video } from "@/lib/videos";

/** How long each poster stays at the front, once it has arrived. */
const STAY_MS = 2000;
/** After a drag or a keypress the strip waits this long before moving on. */
const PAUSE_MS = 3000;
/** After the pointer leaves, or the visitor comes back from a video or another
 *  tab, the strip carries on this soon (the poster has already been resting). */
const RESUME_MS = 500;
/** Finger or mouse travel, in pixels, before a press counts as a drag. */
const SLOP = 8;

/** One poster, opening its video. */
function PosterCard({
  video,
  onSideClick,
}: {
  video: Video;
  onSideClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href={youtubeUrl(video.youtubeId)}
      target="_blank"
      rel="noopener"
      // Opens in the pop-up player (VideoPopup); the address is for
      // Cmd/Ctrl-click and middle-click.
      data-video-id={video.youtubeId}
      aria-label={`Play ${video.title}`}
      draggable={false}
      onClick={onSideClick}
      className="block aspect-video h-40 overflow-hidden rounded-xl sm:h-80"
    >
      {/* Plain <img> keeps images off Vercel's image-optimisation quota. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={video.image}
        srcSet={stripSrcSet(video)}
        sizes="(min-width: 640px) 569px, 284px"
        alt={`Poster for the ${video.title} music video`}
        draggable={false}
        decoding="async"
        className="size-full object-cover"
      />
      {/* 100 × 70px, and 30% smaller below 640px. */}
      <PlayIcon className="h-[49px] w-[70px] sm:h-[70px] sm:w-[100px]" />
    </a>
  );
}

/** How far the posters beside the front one sit from it, as a share of a
 *  poster's width. */
const NEXT = 0.8;

/** How the posters spread across the strip: far posters are spaced evenly,
 *  and stay visible out to the page's edges. */
function spread(boxWidth: number, width: number, count: number) {
  // Far posters sit about 0.8x as far out on screen as their flat position
  // (they are pushed back in 3D), so aim a little past the edge.
  const reach = (boxWidth / 2 + width * 0.3) / 0.8 / width - NEXT;
  const gap = 0.5;
  const last = Math.min(1 + reach / gap, count / 2 - 0.4);
  return { gap, last };
}

/** Where a poster sits `d` places from the front (negative is to the left). */
function place(d: number, width: number, gap: number, last: number) {
  const a = Math.abs(d);
  const sign = Math.sign(d);
  // Neighbours tuck close behind the front poster; further ones are spaced so
  // the row reaches both edges of the page.
  const x = sign * (a <= 1 ? a * NEXT : NEXT + (a - 1) * gap) * width;
  const turn = -sign * Math.min(a, 1) * 52;
  const back = -Math.min(a, 2.2) * 0.3 * width;
  const opacity = a <= last ? 1 : Math.max(0, 1 - (a - last) * 1.6);
  // The further back, the softer and darker, so the strip looks deep.
  const blur = Math.min(a, 3) * 1.8;
  const dim = 1 - Math.min(a, 3) * 0.13;
  // The further from the front, the smaller: the front poster is the biggest.
  const scale = Math.max(0.42, 1 - Math.min(a, 4) * 0.15);
  return { x, turn, back, opacity, blur, dim, scale, z: 100 - Math.round(a * 10) };
}

/**
 * 3D coverflow of the label's videos, newest first. The poster at the front
 * faces the viewer; the rest tilt back on both sides in perspective, and each
 * poster comes to the front, stays two seconds, then goes as the next one
 * comes in from the left (the strip moves left to right), round and round. A finger or
 * mouse can drag it, and a click on a side poster brings it to the front (a
 * click on the front poster plays the video). It waits while the pointer is
 * over it, after a touch or keypress, while a video pops up, and in hidden
 * tabs or off screen. With reduced motion it never moves by itself.
 */
export function ImageStrip({ videos }: { videos: Video[] }) {
  const box = useRef<HTMLDivElement>(null);
  const n = videos.length;
  // The position moves smoothly (pos) towards the poster chosen (target).
  const state = useRef({ pos: 0, target: 0, waitUntil: 0, hovering: false, drag: null as null | { x: number; from: number; moved: boolean }, swallow: false });

  const goTo = (target: number) => {
    state.current.target = target;
    state.current.waitUntil = Date.now() + PAUSE_MS;
  };

  useEffect(() => {
    const el = box.current;
    if (!el || n === 0) return;
    const s = state.current;
    const cards = Array.from(el.children) as HTMLElement[];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = true;
    let raf = 0;
    let last = performance.now();
    // When the front poster settled in place (null while one is on the move).
    let settledAt: number | null = null;
    let wasDialogOpen = false;
    // Carries on after RESUME_MS, whatever the mouse is doing.
    const resume = () => {
      s.hovering = false;
      s.waitUntil = 0;
      settledAt = performance.now() - (STAY_MS - RESUME_MS);
    };

    const draw = () => {
      const width = cards[0].offsetWidth;
      const { gap, last } = spread(el.clientWidth, width, n);
      cards.forEach((card, i) => {
        // Shortest way round the loop from this poster to the front one. The
        // next poster waits on the left, so the strip moves left to right.
        const d = ((((s.pos - i) % n) + n + n / 2) % n) - n / 2;
        const p = place(d, width, gap, last);
        const hidden = p.opacity <= 0;
        card.style.visibility = hidden ? "hidden" : "visible";
        if (hidden) return;
        card.style.opacity = String(p.opacity);
        card.style.zIndex = String(p.z);
        card.style.filter =
          p.blur < 0.05 ? "none" : `blur(${p.blur.toFixed(2)}px) brightness(${p.dim.toFixed(3)})`;
        card.style.transform = `translate3d(calc(-50% + ${p.x.toFixed(2)}px), -50%, ${p.back.toFixed(2)}px) rotateY(${p.turn.toFixed(2)}deg) scale(${p.scale.toFixed(3)})`;
      });
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (!visible) return;
      const dialogOpen = !!document.querySelector("dialog[open]");
      // The video pop-up has just closed: carry on soon, even though the
      // mouse is still over the strip.
      if (wasDialogOpen && !dialogOpen) resume();
      wasDialogOpen = dialogOpen;
      const resting = s.hovering || document.hidden || Date.now() < s.waitUntil || dialogOpen;
      const arrived = Math.abs(s.target - s.pos) < 0.003;
      if (!arrived || resting || s.drag) settledAt = arrived ? now : null;
      else if (settledAt === null) settledAt = now;
      // Stayed long enough at the front: the next poster comes in.
      if (!reduced && settledAt !== null && !resting && !s.drag && now - settledAt >= STAY_MS) {
        s.target = Math.round(s.target) + 1;
        settledAt = null;
      }
      if (!s.drag) {
        // Ease towards the target.
        const gap = s.target - s.pos;
        s.pos += Math.abs(gap) < 0.0005 ? gap : gap * (1 - Math.exp(-dt * 5));
      }
      draw();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(el);
    draw();
    raf = requestAnimationFrame(frame);

    const enter = () => {
      s.hovering = true;
    };
    const leave = resume;
    const focus = (e: FocusEvent) => {
      // Only a keypress counts: clicking a poster also focuses it, and
      // closing the pop-up puts focus back on it.
      if (!(e.target as Element).matches(":focus-visible")) return;
      const i = cards.indexOf((e.target as Element).closest("a") as HTMLElement);
      if (i < 0) return;
      // Tabbing to a poster brings it to the front by the shortest way.
      const d = ((((i - s.target) % n) + n + n / 2) % n) - n / 2;
      s.target = Math.round(s.target + d);
      s.waitUntil = Date.now() + PAUSE_MS;
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", focus);
    // Coming back from a video opened in another tab.
    const back = () => {
      if (!document.hidden) resume();
    };
    document.addEventListener("visibilitychange", back);
    window.addEventListener("focus", back);
    return () => {
      document.removeEventListener("visibilitychange", back);
      window.removeEventListener("focus", back);
      cancelAnimationFrame(raf);
      observer.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", focus);
    };
  }, [n]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    s.swallow = false;
    if (!e.isPrimary || e.button !== 0) return;
    s.drag = { x: e.clientX, from: s.pos, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    const d = s.drag;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < SLOP) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    // Dragging right brings the next poster in from the left.
    const width = (e.currentTarget.firstElementChild as HTMLElement).offsetWidth;
    s.pos = d.from + dx / (width * NEXT);
    s.target = s.pos;
  };
  const endDrag = () => {
    const s = state.current;
    const d = s.drag;
    s.drag = null;
    if (!d?.moved) return;
    s.swallow = true;
    s.target = Math.round(s.pos);
    s.waitUntil = Date.now() + PAUSE_MS;
  };

  return (
    <div
      ref={box}
      className="ds-flow"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {videos.map((v, i) => (
        <PosterCard
          key={v.youtubeId}
          video={v}
          onSideClick={(e) => {
            const s = state.current;
            const front = ((Math.round(s.target) % n) + n) % n;
            // A drag never opens a video; a click on a side poster turns it
            // to the front instead (stopPropagation keeps the pop-up shut).
            if (s.swallow || i !== front) {
              e.preventDefault();
              e.stopPropagation();
              if (!s.swallow) {
                const d = ((((i - s.target) % n) + n + n / 2) % n) - n / 2;
                goTo(Math.round(s.target + d));
              }
              s.swallow = false;
            }
          }}
        />
      ))}
    </div>
  );
}
