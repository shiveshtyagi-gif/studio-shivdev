"use client";

import { useEffect, useRef } from "react";
import { LogoMark } from "@/components/LogoMark";

// Pictures in the curved strip. A string is a real picture (path in /public);
// anything else is a placeholder panel painted with that background.
type Panel = { src: string } | { fill: string };

const POSTER: Panel = { src: "/releases/betrayal-poster-960.jpg" };
const fill = (css: string): Panel => ({ fill: css });

const PANELS: Panel[] = [
  fill("linear-gradient(160deg,#e91d24,#3d0507)"),
  fill("linear-gradient(200deg,#2a2a2a,#000)"),
  fill("radial-gradient(circle at 30% 30%,#ff6a6f,#a50f15 70%)"),
  POSTER,
  fill("linear-gradient(140deg,#fff,#bdbdbd)"),
  fill("linear-gradient(180deg,#7a0c10,#000)"),
  fill("repeating-linear-gradient(90deg,#e91d24 0 8px,#8f0d12 8px 16px)"),
  fill("linear-gradient(160deg,#555,#111)"),
  fill("radial-gradient(circle at 70% 60%,#e91d24,#000 70%)"),
  fill("linear-gradient(200deg,#ff3a41,#b3141a)"),
  fill("linear-gradient(150deg,#1c1c1c,#6b0a0e)"),
  POSTER,
  fill("linear-gradient(180deg,#e8e8e8,#8a8a8a)"),
  fill("linear-gradient(130deg,#000,#e91d24 120%)"),
  fill("radial-gradient(circle at 50% 40%,#444,#000 75%)"),
  fill("linear-gradient(170deg,#c9151c,#2b0204)"),
];

const SECONDS_PER_PANEL = 4;
const HALF = PANELS.length / 2;

// Sizes below are for a 1200px-wide screen and scale with the real width.
/** Distance from the centre of the strip: panels widen toward the edges. */
const xAt = (s: number) => Math.sign(s) * (45 * Math.abs(s) + 6.5 * s * s);
/** Panel height at a distance from the centre: small in the middle, tall at
 *  the sides, which gives the look of standing inside a curved wall. */
const heightAt = (x: number) => 74 + 430 * (x / 600) ** 2;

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
      const k = Math.max(width / 1200, 0.6);
      const stageHeight = 500 * k;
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
    <div ref={stage} aria-hidden className="relative w-full overflow-hidden" style={{ height: "41.7vw", minHeight: 300 }}>
      {PANELS.map((p, i) => (
        <div key={i} className="invisible absolute left-0 top-0 overflow-hidden will-change-transform">
          {"src" in p ? (
            // Plain <img> keeps images off Vercel's image-optimisation quota.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.src} alt="" className="size-full object-cover" />
          ) : (
            <div className="grid size-full place-items-center" style={{ background: p.fill }}>
              <LogoMark className="w-3/4 opacity-25 mix-blend-difference [&_rect]:fill-white" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
