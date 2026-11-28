// Pictures in the moving strip. A `src` is a real picture (path in /public);
// a `fill` is a flat placeholder block in a design-system colour.
type Panel = { src: string } | { fill: string };

const PANELS: Panel[] = [
  { src: "/releases/betrayal-poster-960.jpg" },
  { fill: "bg-accent" },
  { fill: "bg-foreground" },
  { fill: "bg-surface-2" },
  { fill: "bg-accent" },
  { fill: "bg-muted" },
  { fill: "bg-foreground" },
  { fill: "bg-surface-2" },
];

/** One full set of panels. The strip holds two, so the loop has no seam. */
function PanelSet() {
  return (
    <div className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4">
      {PANELS.map((p, i) => (
        <div key={i} className="aspect-video h-40 shrink-0 overflow-hidden rounded-xl sm:h-80">
          {"src" in p ? (
            // Plain <img> keeps images off Vercel's image-optimisation quota.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.src} alt="" className="size-full object-cover" />
          ) : (
            <div className={`size-full ${p.fill}`} />
          )}
        </div>
      ))}
    </div>
  );
}

/** Endless flat strip of pictures that drifts left to right. Decorative. */
export function ImageStrip() {
  return (
    <div aria-hidden className="w-full overflow-hidden">
      <div className="ds-marquee flex w-max">
        <PanelSet />
        <PanelSet />
      </div>
    </div>
  );
}
