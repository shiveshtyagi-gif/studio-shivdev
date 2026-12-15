"use client";

import { usePixelSteps, useStripDrag } from "@/components/home/useStripDrag";
import { PlayIcon } from "@/components/PlayIcon";
import { stripSrcSet, youtubeUrl, type Video } from "@/lib/videos";

/** The strip moves one card in this time, however many cards there are. */
const SECONDS_PER_CARD = 6;

/** Extra posters repeated after the full set, so the loop has no seam. They
 *  only need to fill the screen's width, so a handful is enough, and the strip
 *  stays short (a shorter strip is easier for the browser to keep sharp). */
const REPEAT_CARDS = 6;

/** One poster, opening its video. `copy` marks the repeat used for the
 *  loop: its link still works with a mouse or finger, but screen readers and
 *  the keyboard skip it, so each link is announced once. */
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
      // Stops the browser dragging the link itself instead of the strip.
      draggable={false}
      aria-hidden={copy || undefined}
      tabIndex={copy ? -1 : undefined}
      className="relative block aspect-video h-40 shrink-0 overflow-hidden rounded-xl sm:h-80"
    >
      {/* Plain <img> keeps images off Vercel's image-optimisation quota. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        // 960px for phones, 1280px for sharp screens (a 569px-wide poster at
        // 2x). Never the 1920px picture: it shimmers when scaled down while
        // moving, and is slow to prepare.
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

/** A row of posters. The strip holds the full set, then the first few again. */
function PosterSet({ videos, copy = false }: { videos: Video[]; copy?: boolean }) {
  return (
    <div className="flex shrink-0 flex-row-reverse gap-3 pr-3 sm:gap-4 sm:pr-4">
      {videos.map((v) => (
        <PosterCard key={v.youtubeId} video={v} copy={copy} />
      ))}
    </div>
  );
}

/**
 * Endless flat strip of posters that drifts left to right, in whole screen
 * pixels (usePixelSteps), so the pictures stay sharp while they move. `videos` is newest
 * first. The rows are laid out right to left, so posters come into view from
 * the left newest first, while keyboard and screen-reader order stays newest
 * first too. People can also hold the strip and drag it (useStripDrag).
 */
export function ImageStrip({ videos }: { videos: Video[] }) {
  const { strip, handlers } = useStripDrag();
  usePixelSteps(strip);
  const repeat = Math.min(videos.length, REPEAT_CARDS);

  return (
    <div
      className="ds-marquee-touch w-full overflow-hidden py-2"
      {...handlers}
      // Tabbing to a picture further along makes the browser scroll this box.
      // Undo that when focus leaves, so the loop never runs short of cards.
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.scrollLeft = 0;
      }}
    >
      <div
        ref={strip}
        className="ds-marquee flex w-max flex-row-reverse"
        style={
          {
            animationDuration: `${videos.length * SECONDS_PER_CARD}s`,
            // Start one card in, so the newest is the first one on the left.
            animationDelay: `-${SECONDS_PER_CARD}s`,
            "--cards": videos.length,
            "--repeat": repeat,
          } as React.CSSProperties
        }
      >
        <PosterSet videos={videos} />
        <PosterSet videos={videos.slice(0, repeat)} copy />
      </div>
    </div>
  );
}
