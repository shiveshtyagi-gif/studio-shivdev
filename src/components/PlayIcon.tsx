/** YouTube-style play button in the logo red with a white triangle, centred
 *  over a picture (the parent needs `relative`). Give its size in `className`. */
export function PlayIcon({ className }: { className: string }) {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
      <svg viewBox="0 0 100 70" className={`shrink-0 ${className}`}>
        <path
          className="fill-brand-red"
          d="M97.9 11C96.7 6.7 93.3 3.3 89 2.1 81.2 0 50 0 50 0S18.8 0 11 2.1C6.7 3.3 3.3 6.7 2.1 11 0 18.8 0 35 0 35s0 16.2 2.1 24c1.2 4.3 4.6 7.7 8.9 8.9C18.8 70 50 70 50 70s31.2 0 39-2.1c4.3-1.2 7.7-4.6 8.9-8.9C100 51.2 100 35 100 35s0-16.2-2.1-24Z"
        />
        <path d="M40 20l26 15-26 15Z" className="fill-white" />
      </svg>
    </span>
  );
}
