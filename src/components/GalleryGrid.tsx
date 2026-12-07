"use client";

import { useRef, useState } from "react";
import type { GalleryPhoto } from "@/lib/gallery";

const small = (p: GalleryPhoto) => `/gallery/${p.name}-sm.jpg`;
const large = (p: GalleryPhoto) => `/gallery/${p.name}.jpg`;

const control =
  "grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 text-xl text-white hover:bg-accent";

/**
 * Small thumbnails in columns that keep each picture's own shape. Tapping one
 * opens it large (videos play there); arrows move along and Escape closes.
 */
export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const open = index === null ? null : photos[index];

  const show = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (by: number) =>
    setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  const tile = (p: GalleryPhoto, i: number) => (
    <button
      type="button"
      onClick={() => show(i)}
      aria-label={p.video ? `Play video: ${p.alt}` : `View larger: ${p.alt}`}
      className="group relative block w-full cursor-pointer overflow-hidden rounded-lg bg-surface-2"
    >
      {/* Plain <img> keeps images off Vercel's image-optimisation quota. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={small(p)}
        width={p.width}
        height={p.height}
        alt={p.alt}
        loading={i < 6 ? "eager" : "lazy"}
        className="h-auto w-full transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
      />
      {p.video && (
        <span aria-hidden className="absolute inset-0 grid place-items-center">
          <span className="grid size-11 place-items-center rounded-full bg-black/60 pl-0.5 text-white">▶</span>
        </span>
      )}
    </button>
  );

  return (
    <>
      <ul className="columns-3 gap-2 sm:columns-4 sm:gap-3 lg:columns-5">
        {photos.map((p, i) => (
          <li key={p.name} className="mb-2 break-inside-avoid sm:mb-3">
            {tile(p, i)}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo and video viewer"
        onClose={() => setIndex(null)}
        // A click on the dark area around the photo closes the viewer.
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 backdrop:bg-black"
      >
        {open && (
          <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4 p-4">
            {open.video ? (
              <video
                key={open.name}
                src={`/gallery/${open.name}.mp4`}
                poster={large(open)}
                aria-label={open.alt}
                controls
                autoPlay
                playsInline
                className="pointer-events-auto min-h-0 max-w-full"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={large(open)} alt={open.alt} className="pointer-events-auto min-h-0 max-w-full object-contain" />
            )}
            <div className="pointer-events-auto flex items-center gap-4">
              <button type="button" onClick={() => step(-1)} aria-label="Previous" className={control}>
                ←
              </button>
              <span className="min-w-16 text-center text-sm text-white/80">
                {index! + 1} / {photos.length}
              </span>
              <button type="button" onClick={() => step(1)} aria-label="Next" className={control}>
                →
              </button>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className={control}>
                ✕
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
