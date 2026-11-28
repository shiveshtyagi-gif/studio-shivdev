import type { Metadata } from "next";
import Link from "next/link";
import { ShowreelSoon, TroopLogo } from "@/components/TroopLogo";

export const metadata: Metadata = {
  title: "The Troop",
  description: "The Troop, the in-house band of Studio Shivdev.",
};

export default function TroopPage() {
  return (
    <>
      <section className="ds-bleed ds-dark py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <p className="ds-eyebrow">
            Our <span className="whitespace-nowrap">in-house</span> band
          </p>
          <h1 className="mt-4 ds-display">The Troop</h1>
          <TroopLogo className="mt-10" eager />
          <div className="mt-10 flex justify-center">
            <ShowreelSoon />
          </div>
        </div>
      </section>

      {/* The band's members go here once their details are in.
          -mb-24 closes the footer's top gap. */}
      <section className="ds-bleed -mb-24 bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <p className="ds-eyebrow">The band</p>
          <h2 className="mt-4 text-balance ds-display">Meet the band</h2>
          <p className="mx-auto mt-6 max-w-md ds-lead">The band line-up is coming soon.</p>
          <Link href="/contact" className="mt-8 ds-btn-primary">
            Connect with us
          </Link>
        </div>
      </section>
    </>
  );
}
