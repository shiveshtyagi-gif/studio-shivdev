"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { youtubeUrl } from "@/lib/videos";

type Playing = { id: string; title: string };

/**
 * Plays videos in a pop-up. Any link inside with `data-video-id` and
 * `data-video-title` opens here; Cmd/Ctrl-click and middle-click still open
 * YouTube in a new tab.
 *
 * The video starts by itself when the pop-up opens (the label's choice).
 * YouTube says a playback counts toward the official view count only if it is
 * started with the player's own play button, so these plays may not be counted.
 * To change that, remove `autoplay=1` below.
 *
 * Keep these to follow YouTube's player rules: nothing drawn on top of the
 * player, a player at least 200px tall, and the referrer sent.
 */
export function VideoPopup({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [video, setVideo] = useState<Playing | null>(null);

  const onClick = (e: MouseEvent) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as Element).closest<HTMLAnchorElement>("a[data-video-id]");
    if (!link) return;
    e.preventDefault();
    setVideo({ id: link.dataset.videoId!, title: link.dataset.videoTitle! });
    dialog.current?.showModal();
  };

  return (
    <div onClick={onClick}>
      {children}
      <dialog
        ref={dialog}
        aria-label={video ? `Video: ${video.title}` : "Video"}
        // Removing the player on close stops the sound.
        onClose={() => setVideo(null)}
        // A click on the dark area around the video closes the pop-up.
        onClick={(e) => {
          e.stopPropagation();
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        className="m-auto w-[min(1100px,calc(100vw-1.5rem),calc((100dvh-9rem)*16/9))] min-w-[min(20rem,calc(100vw-1.5rem))] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/95"
      >
        {video && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4">
              <p className="min-w-0 truncate font-semibold text-white">{video.title}</p>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                aria-label="Close video"
                className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 text-xl text-white hover:bg-accent"
              >
                ✕
              </button>
            </div>
            <iframe
              src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
              title={video.title}
              allow="autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="aspect-video min-h-[200px] w-full rounded-xl border-0 bg-black"
            />
            <a
              href={youtubeUrl(video.id)}
              target="_blank"
              rel="noopener"
              className="ds-tap self-center text-sm font-semibold uppercase tracking-wider text-white/80 hover:text-white"
            >
              Watch on YouTube ↗<span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>
        )}
      </dialog>
    </div>
  );
}
