/* Plain <img> keeps images off Vercel's image-optimisation quota. */
/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { BrandName } from "@/components/BrandName";
import { SERVICE_LIST } from "@/lib/service-list";

export const metadata: Metadata = {
  title: "Recording Studio & Jampad in Faridabad",
  description:
    "Studio recording, music production, jampad, music classes, dubbing, background music and video production in Faridabad, for artists across Delhi NCR.",
};

export default function ServicesPage() {
  return (
    <section className="pb-4">
      <div className="pt-12 text-center sm:pt-16">
        <p className="ds-eyebrow">Services</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-balance ds-display">
          From idea <span className="text-accent">to stage</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Record, create and perform with <BrandName />.
        </p>
      </div>

      <ol className="mt-10 flex flex-col gap-10 sm:mt-12">
        {SERVICE_LIST.map((s, i) => (
          <li
            key={s.title}
            // The picture takes the narrower column, whichever side it is on.
            className={`grid items-center gap-4 md:gap-10 ${
              i % 2 ? "md:grid-cols-[7fr_5fr]" : "md:grid-cols-[5fr_7fr]"
            }`}
          >
            {/* Photos swap sides on every other row; on phones the photo is
                always on top. */}
            <img
              src={`/gallery/${s.photo}.jpg`}
              srcSet={`/gallery/${s.photo}-sm.jpg 800w, /gallery/${s.photo}.jpg ${s.width ?? 1600}w`}
              sizes="(min-width: 768px) 440px, 100vw"
              alt={s.alt}
              loading={i < 2 ? "eager" : "lazy"}
              style={s.focus ? { objectPosition: s.focus } : undefined}
              className={`aspect-video w-full rounded-2xl object-cover ${i % 2 ? "md:order-2" : ""}`}
            />
            <div>
              <p aria-hidden className="text-2xl font-black tracking-tight text-accent">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-1 text-2xl font-black uppercase tracking-tight">{s.title}</h2>
              <p className="mt-2 max-w-lg text-muted">{s.text}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-line px-3 py-1 text-xs">
                    {tag}
                  </li>
                ))}
              </ul>
              {/* A plain link loads the Contact page afresh, so it reliably
                  opens the right form from the end of the address. */}
              <a href={s.booking ? `/contact#book-${s.booking}` : "/contact"} className="mt-4 ds-btn-primary">
                {s.booking ? "Book now" : "Enquire"}
                <span className="sr-only">: {s.title}</span>
              </a>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-14 ds-panel text-center">
        <h2 className="ds-h2">Not sure what you need?</h2>
        <p className="mx-auto mt-2 max-w-xl text-muted">
          Tell us about your project and we&apos;ll help you choose.
        </p>
        <Link href="/contact" className="mt-6 ds-btn-primary">
          Connect with us
        </Link>
      </div>
    </section>
  );
}
