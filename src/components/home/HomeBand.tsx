import Link from "next/link";
import { ShowreelSoon, TroopLogo } from "@/components/TroopLogo";

/** Black full-width home page section introducing the label's in-house band. */
export function HomeBand() {
  return (
    <section className="ds-bleed ds-dark py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        {/* Styled like the "Our team" label in the section above. */}
        <h2 className="text-balance ds-eyebrow">
          Meet our <span className="whitespace-nowrap">in-house</span> band
        </h2>
        <TroopLogo className="mt-10" />
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <ShowreelSoon />
          <Link href="/the-troop" className="ds-btn-primary">
            Meet the band
          </Link>
        </div>
      </div>
    </section>
  );
}
