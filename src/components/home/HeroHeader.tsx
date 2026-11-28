"use client";

import Link from "next/link";
import { useState } from "react";
import { LogoMark } from "@/components/LogoMark";
import { NAV_LINKS } from "@/lib/nav";

const VIDEO_URL = "https://youtu.be/7OlT32oFlhU";

/** Home page header: news bar, floating logo-and-menu box, two buttons. */
export function HeroHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <p className="mx-3 flex min-h-11 flex-wrap items-center justify-center gap-x-3 rounded-b-md bg-hero-ink px-3 text-center text-[13px] text-white">
        <span>The Betrayal music video is out now</span>
        <a href={VIDEO_URL} target="_blank" rel="noopener" className="ds-tap font-medium text-[#ff4a50] hover:underline">
          Watch now →<span className="sr-only"> (opens in new tab)</span>
        </a>
      </p>

      <div className="flex items-start justify-between gap-3 px-3 pt-4">
        <div
          className="relative w-[210px] rounded-md bg-hero-ink text-white shadow-[0_14px_30px_-8px_rgb(0_0_0/0.35)]"
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        >
          <div className="flex h-11 items-center justify-between pl-3">
            <Link href="/" aria-label="Studio Shivdev home" className="flex min-h-11 items-center gap-2 text-[15px] font-semibold">
              <LogoMark className="h-4 w-auto" />
              Studio Shivdev
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="home-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className="grid size-11 shrink-0 cursor-pointer place-items-center"
            >
              <svg aria-hidden width="18" height="18" viewBox="0 0 18 18">
                <path
                  d={open ? "M4 4l10 10M14 4L4 14" : "M3 5h12M3 9h12M3 13h12"}
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <nav
            id="home-nav"
            aria-label="Main"
            hidden={!open}
            className="absolute inset-x-0 top-full z-20 mt-1 rounded-md bg-hero-ink p-2 shadow-xl"
          >
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded px-2 text-[15px] hover:bg-white/10">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex gap-3">
          <Link
            href="/releases"
            className="hidden min-h-11 items-center rounded-md border border-black/15 bg-white px-4 text-[13px] font-medium text-black hover:border-black sm:flex"
          >
            Releases
          </Link>
          <Link
            href="/contact"
            className="flex min-h-11 items-center rounded-md bg-[#d0161d] px-4 text-[13px] font-medium whitespace-nowrap text-white hover:bg-black"
          >
            Send a demo
          </Link>
        </div>
      </div>
    </header>
  );
}
