import type { Metadata } from "next";
import Link from "next/link";
import { ShowreelSoon } from "@/components/TroopLogo";
import { JsonLd } from "@/components/JsonLd";
import { BandCollage } from "@/components/troop/BandCollage";
import { BAND } from "@/lib/band";
import { SITE_URL } from "@/lib/site";
import { studioRef } from "@/lib/structured-data";

const band = {
  "@type": "MusicGroup",
  name: "The Troop",
  url: `${SITE_URL}/the-troop`,
  description: "The in-house band of Studio ShivDev in Faridabad.",
  member: BAND.map((m) => ({
    "@type": "OrganizationRole",
    roleName: m.role,
    member: { "@type": "Person", name: m.name },
  })),
  parentOrganization: studioRef,
};

export const metadata: Metadata = {
  title: "The Troop, Live Band in Faridabad",
  description:
    "Meet The Troop, the in-house live band of Studio ShivDev in Faridabad: vocals, keys, guitars, bass and drums. Enquire about a live show.",
};

export default function TroopPage() {
  return (
    // -mb-24 closes the footer's top gap.
    <section className="ds-bleed ds-dark -mb-24">
      <JsonLd data={band} />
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
