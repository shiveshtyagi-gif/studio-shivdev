"use client";

import { useCallback, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { VideoStatsLine } from "@/components/VideoStatsLine";
import { youtubeUrl } from "@/lib/videos";
import { loadYouTubeApi, type YouTubePlayer } from "@/lib/youtube-player";
import type { VideoStats } from "@/lib/youtube-stats";

export type PopupVideo = { id: string; title: string; stats?: VideoStats };

const step =
  "ds-tap min-w-28 cursor-pointer justify-center gap-1.5 rounded-full bg-white/10 px-4 text-sm font-semibold uppercase tracking-wider text-white hover:bg-accent disabled:cursor-default disabled:opacity-35 disabled:hover:bg-white/10";

/**
 * Plays videos in a pop-up. Any link inside with `data-video-id` opens here;
 * Cmd/Ctrl-click and middle-click still open YouTube in a new tab. All of
 * `videos` are loaded into YouTube's player as a playlist, so its own control
 * bar moves between them and the next one starts when a video finishes.
 *
 * The video starts by itself when the pop-up opens (the label's choice).
 * YouTube says a playback counts toward the official view count only if it is
 * started with the player's own play button, so these plays may not be counted.
 * To change that, remove `autoplay=1` below.
 *
 * Keep these to follow YouTube's player rules: nothing drawn on top of the
 * player, a player at least 200px tall, and the referrer sent.
 */
export function VideoPopup({ videos, children }: { videos: PopupVideo[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  // The video the pop-up was opened with. It sets the player's address once;
  // the player then moves through the playlist by itself.
  const [openedId, setOpenedId] = useState<string | null>(null);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const opened = useRef<string | null>(null);
  const frame = useRef<HTMLIFrameElement | null>(null);
  const connected = useRef(new WeakSet<HTMLIFrameElement>());
  // Set once the playlist is in the player; Previous and Next need it.
  const [player, setPlayer] = useState<YouTubePlayer | null>(null);
  const index = videos.findIndex((v) => v.id === currentId);
  const video = videos[index];

  // Connects to each new player to give it the playlist and to follow which
  // video it is on. If YouTube's script is blocked, the chosen video still
  // plays, without previous and next.
  const connect = useCallback(
    (iframe: HTMLIFrameElement | null) => {
      frame.current = iframe;
      if (!iframe) return;
      loadYouTubeApi()
        .then((api) => {
          // React can attach the same player twice; connect to it only once.
          if (frame.current !== iframe || connected.current.has(iframe)) return;
          connected.current.add(iframe);
          new api.Player(iframe, {
            events: {
              onReady: ({ target }) => {
                if (frame.current !== iframe) return;
                const ids = videos.map((v) => v.id);
                target.loadPlaylist(ids, Math.max(0, ids.indexOf(opened.current!)));
                setPlayer(target);
              },
              // Keeps the title, counts and YouTube link on the video playing.
              onStateChange: ({ target }) => {
                if (frame.current !== iframe) return;
                const id = target.getPlaylist()?.[target.getPlaylistIndex()];
                if (id) setCurrentId(id);
              },
            },
          });
        })
        .catch((err) => console.warn(err.message));
    },
    [videos],
  );

  const onClick = (e: MouseEvent) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as Element).closest<HTMLAnchorElement>("a[data-video-id]");
    if (!link) return;
    e.preventDefault();
    opened.current = link.dataset.videoId!;
    setOpenedId(opened.current);
    setCurrentId(opened.current);
    dialog.current?.showModal();
  };

  return (
    <div onClick={onClick}>
      {children}
      <dialog
        ref={dialog}
        aria-label={video ? `Video: ${video.title}` : "Video"}
        // Removing the player on close stops the sound.
        onClose={() => {
          setOpenedId(null);
          setCurrentId(null);
          setPlayer(null);
        }}
        // A click on the dark area around the video closes the pop-up.
        onClick={(e) => {
          e.stopPropagation();
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        className="m-auto w-[min(1100px,calc(100vw-1.5rem),calc((100dvh-15rem)*16/9))] min-w-[min(20rem,calc(100vw-1.5rem))] max-w-none rounded-2xl bg-black p-2 ring-1 ring-white/15 backdrop:bg-black/95"
      >
        {video && openedId && (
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
              key={openedId}
              ref={connect}
              src={`https://www.youtube.com/embed/${openedId}?autoplay=1&rel=0&playsinline=1&enablejsapi=1`}
              title={video.title}
              allow="autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="aspect-video min-h-[200px] w-full rounded-xl border-0 bg-black"
            />
            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => player?.previousVideo()}
                disabled={!player || index <= 0}
                className={step}
              >
                ← Previous<span className="sr-only"> video</span>
              </button>
              <span className="min-w-14 text-center text-sm text-white/80">
                {index + 1} / {videos.length}
              </span>
              <button
                type="button"
                onClick={() => player?.nextVideo()}
                disabled={!player || index >= videos.length - 1}
                className={step}
              >
                Next<span className="sr-only"> video</span> →
              </button>
            </div>
            <div className="flex justify-center [&_p]:mt-0 [&_p]:justify-center [&_p]:text-white/80">
              <VideoStatsLine stats={video.stats} />
            </div>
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
