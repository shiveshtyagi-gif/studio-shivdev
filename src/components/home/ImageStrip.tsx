"use client";

import { useEffect, useRef } from "react";
import { PlayIcon } from "@/components/PlayIcon";
import { stripSrcSet, youtubeUrl, type Video } from "@/lib/videos";

/** How long each poster rests before the strip glides to the next. */
const REST_MS = 3500;
/** After a touch, hover or keypress the strip waits this long before moving on. */
const PAUSE_MS = 6000;

/** One poster, opening its video. `copy` marks the repeat used for the loop:
 *  its link still works with a mouse or finger, but screen readers and the
 *  keyboard skip it, so each link is announced once. */
function PosterCard({ video, copy }: { video: Video; copy: boolean }) {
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
      aria-hidden={copy || undefined}
      tabIndex={copy ? -1 : undefined}
      className="relative mr-3 block aspect-video h-40 shrink-0 overflow-hidden rounded-xl sm:mr-4 sm:h-80"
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

/**
 * Row of posters that rests on each one, then glides to the next, round and
 * round. `videos` is newest first. It is a scrolling box with snap points
 * (.ds-strip): the browser does the gliding, so the pictures are never
 * blended while they move, and a finger can swipe it. The row holds the set
 * twice; when the first set has gone past, the strip jumps back one set while
 * it is resting, which looks the same. It waits while the pointer is over it,
 * after a touch or keypress, while a video pops up, and in hidden tabs. With
 * reduced motion it never moves by itself.
 */
export function ImageStrip({ videos }: { videos: Video[] }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let waitUntil = 0;
    const wait = () => {
      waitUntil = Date.now() + PAUSE_MS;
    };
    let hovering = false;
    const enter = () => {
      hovering = true;
    };
    const leave = () => {
      hovering = false;
      wait();
    };

    const tick = () => {
      if (hovering || document.hidden || Date.now() < waitUntil) return;
      if (document.querySelector("dialog[open]")) return;
      const first = el.firstElementChild as HTMLElement | null;
      const second = first?.nextElementSibling as HTMLElement | null;
      if (!first || !second) return;
      // One poster's step, and the width of one full set.
      const step = second.offsetLeft - first.offsetLeft;
      const set = step * videos.length;
      // Resting past the first set: jump back one, which looks identical.
      // (a pixel of tolerance, as snapping can land just short)
      if (el.scrollLeft >= set - 2) el.scrollTo({ left: el.scrollLeft - set, behavior: "instant" });
      el.scrollTo({ left: el.scrollLeft + step, behavior: "smooth" });
    };

    const timer = window.setInterval(tick, REST_MS);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerdown", wait);
    el.addEventListener("keydown", wait);
    el.addEventListener("focusin", wait);
    el.addEventListener("wheel", wait, { passive: true });
    return () => {
      window.clearInterval(timer);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerdown", wait);
      el.removeEventListener("keydown", wait);
      el.removeEventListener("focusin", wait);
      el.removeEventListener("wheel", wait);
    };
  }, [videos.length]);

  return (
    <div ref={box} className="ds-strip w-full py-2">
      {videos.map((v) => (
        <PosterCard key={v.youtubeId} video={v} copy={false} />
      ))}
      {videos.map((v) => (
        <PosterCard key={`copy-${v.youtubeId}`} video={v} copy />
      ))}
    </div>
  );
}
