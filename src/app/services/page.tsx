/* Plain <img> keeps images off Vercel's image-optimisation quota. */
/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { BrandName } from "@/components/BrandName";
import { SERVICE_LIST } from "@/lib/service-list";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Studio recording, music production, background music, dubbing, video production, classes, jampad and more from Studio ShivDev.",
};

export default function ServicesPage() {
  return (
    <section className="pb-4">
      <div className="pt-16 text-center sm:pt-24">
        <p className="ds-eyebrow">Services</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-balance ds-display">
          From idea <span className="text-accent">to stage</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Record, create and perform with <BrandName />.
        </p>
      </div>

      <ol className="mt-12 flex flex-col gap-14 sm:mt-16 sm:gap-20">
        {SERVICE_LIST.map((s, i) => (
          <li key={s.title} className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
            {/* Photos swap sides on every other row; on phones the photo is
                always on top. */}
            <img
              src={`/gallery/${s.photo}.jpg`}
              srcSet={`/gallery/${s.photo}-sm.jpg 800w, /gallery/${s.photo}.jpg ${s.width ?? 1600}w`}
              sizes="(min-width: 768px) 528px, 100vw"
              alt={s.alt}
              loading={i < 2 ? "eager" : "lazy"}
              style={s.focus ? { objectPosition: s.focus } : undefined}
              className={`aspect-[3/2] w-full rounded-3xl object-cover ${i % 2 ? "md:order-2" : ""}`}
            />
            <div>
              <p aria-hidden className="text-5xl font-black tracking-tight text-accent">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-3 text-3xl font-black uppercase tracking-tight">{s.title}</h2>
              <p className="mt-3 max-w-md text-lg text-muted">{s.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-line px-4 py-1.5 text-sm">
                    {tag}
                  </li>
                ))}
              </ul>
              {/* A plain link loads the Contact page afresh, so it reliably
                  opens the right form from the end of the address. */}
              <a href={s.booking ? `/contact#book-${s.booking}` : "/contact"} className="mt-6 ds-btn-primary">
                {s.booking ? "Book now" : "Enquire"}
                <span className="sr-only">: {s.title}</span>
              </a>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-16 ds-panel text-center sm:mt-24">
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
