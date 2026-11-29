import Link from "next/link";
import { ArtistCard } from "@/components/Cards";
import type { Artist } from "@/lib/data";

/** White full-width home page section for the team, headed like the hero. */
export function HomeArtists({ artists }: { artists: Artist[] }) {
  // -mb-24 closes the footer's top gap, so the section runs into the footer.
  return (
    <section className="ds-bleed -mb-24 bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <p className="ds-eyebrow">Our team</p>
        <h2 className="mx-auto mt-4 max-w-4xl text-balance ds-display">Studio ShivDev Artists</h2>

        {/* Centred rows, so any number of artists sits evenly. */}
        <ul className="mt-12 flex flex-wrap justify-center gap-x-4 gap-y-10 sm:gap-x-10">
          {artists.map((a) => (
            <li key={a.id} className="w-[calc(50%-0.5rem)] sm:w-52">
              <ArtistCard artist={a} />
            </li>
          ))}
        </ul>

        <Link href="/artists" className="mt-12 ds-btn-secondary">
          All artists
        </Link>
      </div>
    </section>
  );
}
