"use client";

import { PlayIcon } from "@/components/PlayIcon";
import { VIDEOS, posterSrcSet, youtubeUrl, type Video } from "@/lib/videos";

/** The strip moves one card in this time, however many cards there are. */
const SECONDS_PER_CARD = 6;

/** One poster, linked to its video. `copy` marks the repeat used for the
 *  loop: its link still works with a mouse or finger, but screen readers and
 *  the keyboard skip it, so each link is announced once. */
function PosterCard({ video, copy }: { video: Video; copy: boolean }) {
  return (
    <a
      href={youtubeUrl(video.youtubeId)}
      target="_blank"
      rel="noopener"
      aria-label={`Watch ${video.title} on YouTube (opens in new tab)`}
      aria-hidden={copy || undefined}
      tabIndex={copy ? -1 : undefined}
      className="relative block aspect-video h-40 shrink-0 overflow-hidden rounded-xl sm:h-80"
    >
      {/* Plain <img> keeps images off Vercel's image-optimisation quota. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={video.image}
        srcSet={posterSrcSet(video)}
        sizes="(min-width: 640px) 569px, 284px"
        alt=""
        className="size-full object-cover"
      />
      {/* 100 × 70px, and 30% smaller below 640px. */}
      <PlayIcon className="h-[49px] w-[70px] sm:h-[70px] sm:w-[100px]" />
    </a>
  );
}

/** One full set of posters. The strip holds two, so the loop has no seam. */
function PosterSet({ copy = false }: { copy?: boolean }) {
  return (
    <div className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4">
      {VIDEOS.map((v) => (
        <PosterCard key={v.youtubeId} video={v} copy={copy} />
      ))}
    </div>
  );
}

/** Endless flat strip of posters that drifts left to right. */
export function ImageStrip() {
  return (
    <div
      className="w-full overflow-hidden py-2"
      // Tabbing to a picture further along makes the browser scroll this box.
      // Undo that when focus leaves, so the loop never runs short of cards.
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.scrollLeft = 0;
      }}
    >
      <div
        className="ds-marquee flex w-max"
        style={{ animationDuration: `${VIDEOS.length * SECONDS_PER_CARD}s` }}
      >
        <PosterSet />
        <PosterSet copy />
      </div>
    </div>
  );
}
