"use client";

import { useEffect, useRef } from "react";

// Pictures in the curved strip. A `src` is a real picture (path in /public);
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

const SECONDS_PER_PANEL = 6;
const HALF = PANELS.length / 2;

// Sizes below are for a 1200px-wide screen and scale with the real width.
/** Distance from the centre of the strip: panels widen toward the edges. */
const xAt = (s: number) => Math.sign(s) * (150 * Math.abs(s) + 21 * s * s);
/** Panel height at a distance from the centre: small in the middle, tall at
 *  the sides, which gives the look of standing inside a curved wall. */
const heightAt = (x: number) => 100 + 420 * (x / 600) ** 2;

/** Endless curved strip of pictures that drifts sideways. */
export function ImageTunnel() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const panels = Array.from(el.children) as HTMLElement[];
    let offset = 0;
    let last: number | null = null;
    let frame = 0;
    let width = el.clientWidth;

    const draw = () => {
      // Phones keep the panels readable and crop the far sides instead.
      const k = Math.max(width / 1200, 0.7);
      const stageHeight = 510 * k;
      el.style.height = `${stageHeight}px`;
      panels.forEach((panel, i) => {
        const s = ((i + offset) % PANELS.length) - HALF;
        const x0 = xAt(s);
        const x1 = xAt(s + 1);
        // Which side of the middle the panel is on (-1 right … 1 left); its
        // outer edge stands a little taller than its inner one.
        const tilt = Math.max(-1, Math.min(1, -(s + 0.5)));
        const left = heightAt(x0) * (1 + 0.12 * Math.max(tilt, 0));
        const right = heightAt(x1) * (1 + 0.12 * Math.max(-tilt, 0));
        const tall = Math.max(left, right);
        const inset = (h: number) => ((tall - h) / 2 / tall) * 100;
        panel.style.width = `${(x1 - x0) * k + 0.6}px`;
        panel.style.height = `${tall * k}px`;
        panel.style.transform = `translate(${width / 2 + x0 * k}px, ${(stageHeight - tall * k) / 2}px)`;
        panel.style.clipPath = `polygon(0 ${inset(left)}%, 100% ${inset(right)}%, 100% ${100 - inset(right)}%, 0 ${100 - inset(left)}%)`;
        panel.style.visibility = "visible";
      });
    };

    const tick = (now: number) => {
      if (last !== null && !still.matches) {
        offset = (offset + (now - last) / 1000 / SECONDS_PER_PANEL) % PANELS.length;
        draw();
      }
      last = now;
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      width = el.clientWidth;
      draw();
    });
    resize.observe(el);
    draw();
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, []);

  return (
    <div ref={stage} aria-hidden className="relative w-full overflow-hidden" style={{ height: "42.5vw", minHeight: 357 }}>
      {PANELS.map((p, i) => (
        <div key={i} className="invisible absolute left-0 top-0 overflow-hidden will-change-transform">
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
