import Link from "next/link";
import { ImageTunnel } from "@/components/home/ImageTunnel";

/** The top of the home page: headline, moving pictures, actions. */
export function HomeHero() {
  return (
    <section className="ds-bleed">
      <div className="relative z-10 px-4 pt-10 text-center sm:pt-8">
        <p className="ds-eyebrow">Independent music label</p>
        <h1 className="mx-auto mt-4 max-w-4xl text-balance ds-display">New sounds from Studio Shivdev</h1>
      </div>

      <div className="-my-12 sm:mt-3 sm:mb-0">
        <ImageTunnel />
      </div>

      <div className="relative z-10 px-4 pt-2 pb-14 text-center sm:-mt-36 sm:pb-16">
        <p className="mx-auto max-w-md ds-lead">
          We find, record and release music by independent artists. Explore our roster and listen to
          the latest releases.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="ds-btn-primary">
            Send us your music
          </Link>
          <Link href="/releases" className="ds-btn-secondary">
            Listen to releases
          </Link>
        </div>
      </div>
    </section>
  );
}
