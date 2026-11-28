"use client";

// Pictures in the moving strip. A `src` is a real picture (path in /public);
// a `fill` is a flat placeholder block in a design-system colour.
// A picture with `link` opens it in a new tab.
// `large` is an optional bigger version for sharp screens, with its width.
type Panel =
  | {
      src: string;
      large?: { src: string; width: number };
      link?: { href: string; label: string };
    }
  | { fill: string };

const PANELS: Panel[] = [
  {
    src: "/releases/betrayal-poster-960.jpg",
    large: { src: "/releases/betrayal-poster-1920.jpg", width: 1920 },
    link: {
      href: "https://www.youtube.com/watch?v=7OlT32oFlhU",
      label: "Watch Betrayal on YouTube",
    },
  },
  {
    src: "/releases/jagoon-jagoon-960.jpg",
    large: { src: "/releases/jagoon-jagoon-1920.jpg", width: 1920 },
    link: {
      href: "https://www.youtube.com/watch?v=iABalMyV2WY",
      label: "Watch Jagoon Jagoon on YouTube",
    },
  },
  {
    src: "/releases/doobe-rehne-de-960.jpg",
    large: { src: "/releases/doobe-rehne-de-1280.jpg", width: 1280 },
    link: {
      href: "https://www.youtube.com/watch?v=7P03K5_khv8",
      label: "Watch Doobe Rehne De on YouTube",
    },
  },
  {
    src: "/releases/khidki-960.jpg",
    large: { src: "/releases/khidki-1920.jpg", width: 1920 },
    link: {
      href: "https://www.youtube.com/watch?v=uUwvdIh4Wos",
      label: "Watch Khidki on YouTube",
    },
  },
  {
    src: "/releases/the-last-rain-960.jpg",
    large: { src: "/releases/the-last-rain-1920.jpg", width: 1920 },
    link: {
      href: "https://www.youtube.com/watch?v=0AHVI5hg_EI",
      label: "Watch The Last Rain on YouTube",
    },
  },
  {
    src: "/releases/main-main-naa-960.jpg",
    large: { src: "/releases/main-main-naa-1920.jpg", width: 1920 },
    link: {
      href: "https://www.youtube.com/watch?v=LneuHCkUhIk",
      label: "Watch Main Main Naa on YouTube",
    },
  },
  {
    src: "/releases/hum-tum-agar-960.jpg",
    large: { src: "/releases/hum-tum-agar-1920.jpg", width: 1920 },
    link: {
      href: "https://www.youtube.com/watch?v=5792GaAAxAY",
      label: "Watch Hum Tum Agar on YouTube",
    },
  },
  {
    src: "/releases/nadan-bandeya-960.jpg",
    large: { src: "/releases/nadan-bandeya-1920.jpg", width: 1920 },
    link: {
      href: "https://www.youtube.com/watch?v=RwzNSJqkZpY",
      label: "Watch Nadan Bandeya on YouTube",
    },
  },
  {
    src: "/releases/phir-na-milega-dobara-960.jpg",
    large: { src: "/releases/phir-na-milega-dobara-1920.jpg", width: 1920 },
    link: {
      href: "https://www.youtube.com/watch?v=TOAk76y0xSE",
      label: "Watch Phir Na Milega Dobara on YouTube",
    },
  },
  {
    src: "/releases/roohani-960.jpg",
    large: { src: "/releases/roohani-1280.jpg", width: 1280 },
    link: {
      href: "https://www.youtube.com/watch?v=enn5ppZmf3g",
      label: "Watch Roohani on YouTube",
    },
  },
  {
    src: "/releases/tumse-baate-kam-960.jpg",
    large: { src: "/releases/tumse-baate-kam-1280.jpg", width: 1280 },
    link: {
      href: "https://www.youtube.com/watch?v=DS5UKxEHcgI",
      label: "Watch Tumse Baate Kam on YouTube",
    },
  },
  {
    src: "/releases/naam-reh-jayega-960.jpg",
    large: { src: "/releases/naam-reh-jayega-1920.jpg", width: 1920 },
    link: {
      href: "https://www.youtube.com/watch?v=eFgvnUjQ-E8",
      label: "Watch Naam Naam Reh Jayega on YouTube",
    },
  },
];

/** The strip moves one card in this time, however many cards there are. */
const SECONDS_PER_CARD = 6;

/** YouTube-style play button in the logo red with a white triangle, shown in
 *  the middle of a linked picture: 100 × 70px, and 30% smaller (70 × 49px)
 *  below 640px, where the pictures are smaller too. */
function PlayIcon() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
      <svg viewBox="0 0 100 70" className="h-[49px] w-[70px] shrink-0 sm:h-[70px] sm:w-[100px]">
        <path
          className="fill-brand-red"
          d="M97.9 11C96.7 6.7 93.3 3.3 89 2.1 81.2 0 50 0 50 0S18.8 0 11 2.1C6.7 3.3 3.3 6.7 2.1 11 0 18.8 0 35 0 35s0 16.2 2.1 24c1.2 4.3 4.6 7.7 8.9 8.9C18.8 70 50 70 50 70s31.2 0 39-2.1c4.3-1.2 7.7-4.6 8.9-8.9C100 51.2 100 35 100 35s0-16.2-2.1-24Z"
        />
        <path d="M40 20l26 15-26 15Z" className="fill-white" />
      </svg>
    </span>
  );
}

/** One picture or placeholder. `copy` marks the repeat used for the loop:
 *  its link still works with a mouse or finger, but screen readers and the
 *  keyboard skip it, so each link is announced once. */
function PanelCard({ panel, copy }: { panel: Panel; copy: boolean }) {
  const frame = "aspect-video h-40 shrink-0 overflow-hidden rounded-xl sm:h-80";
  if (!("src" in panel)) return <div aria-hidden className={`${frame} ${panel.fill}`} />;

  // Plain <img> keeps images off Vercel's image-optimisation quota.
  const picture = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={panel.src}
      srcSet={panel.large ? `${panel.src} 960w, ${panel.large.src} ${panel.large.width}w` : undefined}
      sizes="(min-width: 640px) 569px, 284px"
      alt=""
      className="size-full object-cover"
    />
  );
  if (!panel.link) return <div aria-hidden className={frame}>{picture}</div>;

  return (
    <a
      href={panel.link.href}
      target="_blank"
      rel="noopener"
      aria-label={`${panel.link.label} (opens in new tab)`}
      aria-hidden={copy || undefined}
      tabIndex={copy ? -1 : undefined}
      className={`relative block ${frame}`}
    >
      {picture}
      <PlayIcon />
    </a>
  );
}

/** One full set of panels. The strip holds two, so the loop has no seam. */
function PanelSet({ copy = false }: { copy?: boolean }) {
  return (
    <div className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4">
      {PANELS.map((p, i) => (
        <PanelCard key={i} panel={p} copy={copy} />
      ))}
    </div>
  );
}

/** Endless flat strip of pictures that drifts left to right. */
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
        style={{ animationDuration: `${PANELS.length * SECONDS_PER_CARD}s` }}
      >
        <PanelSet />
        <PanelSet copy />
      </div>
    </div>
  );
}
