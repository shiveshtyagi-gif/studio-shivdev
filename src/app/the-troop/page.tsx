import type { Metadata } from "next";
import Link from "next/link";
import { ShowreelSoon } from "@/components/TroopLogo";
import { BandCollage } from "@/components/troop/BandCollage";
import { BAND } from "@/lib/band";

export const metadata: Metadata = {
  title: "The Troop",
  description: "The Troop, the in-house band of Studio Shivdev.",
};

export default function TroopPage() {
  return (
    // -mb-24 closes the footer's top gap.
    <section className="ds-bleed ds-dark -mb-24">
      <BandCollage members={BAND}>
        <div className="flex flex-wrap items-center justify-center gap-3 px-4 pt-6 pb-16">
          <ShowreelSoon />
          <Link href="/contact" className="ds-btn-primary">
            Connect with us
          </Link>
        </div>
      </BandCollage>
    </section>
  );
}
