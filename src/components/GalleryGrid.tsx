"use client";

import { useRef, useState } from "react";
import type { GalleryPhoto } from "@/lib/gallery";

const small = (p: GalleryPhoto) => `/gallery/${p.name}-sm.jpg`;
const large = (p: GalleryPhoto) => `/gallery/${p.name}.jpg`;

const control =
  "grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 text-xl text-white hover:bg-accent";

/**
 * The first photo across the top, the rest in columns that keep each photo's
 * own shape. Tapping a photo opens it large; arrows move between photos and
 * Escape closes.
 */
export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [lead, ...rest] = photos;
  const open = index === null ? null : photos[index];

  const show = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (by: number) =>
    setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  const tile = (p: GalleryPhoto, i: number, isLead = false) => (
    <button
      type="button"
      onClick={() => show(i)}
      aria-label={`View larger: ${p.alt}`}
      className="group block w-full cursor-pointer overflow-hidden rounded-xl bg-surface-2"
    >
      {/* Plain <img> keeps images off Vercel's image-optimisation quota. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={isLead ? large(p) : small(p)}
        srcSet={isLead ? `${small(p)} 800w, ${large(p)} 1600w` : undefined}
        sizes={isLead ? "(min-width: 1152px) 1088px, 100vw" : undefined}
        width={p.width}
        height={p.height}
        alt={p.alt}
        loading={i < 4 ? "eager" : "lazy"}
        className="h-auto w-full transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
      />
    </button>
  );

  return (
    <>
      {tile(lead, 0, true)}
      <ul className="mt-4 columns-2 gap-4 lg:columns-3">
        {rest.map((p, i) => (
          <li key={p.name} className="mb-4 break-inside-avoid">
            {tile(p, i + 1)}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={large(open)}
              alt={open.alt}
              className="pointer-events-auto min-h-0 max-w-full object-contain"
            />
            <div className="pointer-events-auto flex items-center gap-4">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={control}>
                ←
              </button>
              <span className="min-w-16 text-center text-sm text-white/80">
                {index! + 1} / {photos.length}
              </span>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className={control}>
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
