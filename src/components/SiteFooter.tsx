import Link from "next/link";
import { CONTACT_EMAIL, NAV_LINKS } from "@/lib/nav";

export function SiteFooter() {
  // Black on every page: the original logo has white lettering.
  return (
    <footer className="ds-dark mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-3">
          <Link href="/" aria-label="Studio Shivdev home" className="self-start">
            {/* The original logo file, 160px wide. */}
            {/* Plain <img> keeps images off Vercel's image-optimisation quota. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/studio-shivdev-logo.png"
              alt=""
              width={160}
              height={123}
              className="h-auto w-40"
            />
          </Link>
          <p>Independent music label</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="ds-tap self-start hover:text-accent">
            {CONTACT_EMAIL}
          </a>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 font-semibold uppercase tracking-wider">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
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
