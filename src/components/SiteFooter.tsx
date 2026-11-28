import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_PHONE, NAV_LINKS, STUDIO_ADDRESS } from "@/lib/nav";

export function SiteFooter() {
  // Black on every page: the original logo has white lettering.
  return (
    <footer className="ds-dark mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-sm text-muted md:flex-row md:items-center md:justify-between md:gap-6 sm:px-6">
        {/* Logo, with the label line and contact details beside it. */}
        <div className="flex items-center gap-4">
          <Link href="/" aria-label="Studio Shivdev home" className="shrink-0">
            {/* The original logo file, 64px wide. */}
            {/* Plain <img> keeps images off Vercel's image-optimisation quota. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/studio-shivdev-logo.png"
              alt=""
              width={64}
              height={49}
              className="h-auto w-16"
            />
          </Link>
          <div className="border-l border-line pl-4">
            <p>Independent music label</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex min-h-8 items-center text-foreground hover:text-accent"
            >
              {CONTACT_EMAIL}
            </a>
            <span aria-hidden className="mx-2 hidden sm:inline">·</span>
            <a
              href={`tel:${CONTACT_PHONE.tel}`}
              className="inline-flex min-h-8 items-center text-foreground hover:text-accent"
            >
              {CONTACT_PHONE.display}
            </a>
            <a
              href={STUDIO_ADDRESS.mapsUrl}
              target="_blank"
              rel="noopener"
              className="block text-xs hover:text-accent"
            >
              {STUDIO_ADDRESS.lines[1]}, Faridabad
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 font-semibold uppercase tracking-wider">
            {NAV_LINKS.map((l) => (
              <li key={l.href} className={l.separate ? "ds-nav-apart" : undefined}>
                <Link href={l.href} className="ds-tap hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
