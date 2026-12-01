import { BrandName } from "@/components/BrandName";
import type { Metadata } from "next";
import { getArtists } from "@/lib/data";
import { ArtistCard, EmptyState } from "@/components/Cards";

export const metadata: Metadata = {
  title: "Singers, Composers & Music Producers",
  description:
    "Meet the singers, composers, producers, musicians and filmmakers behind Studio ShivDev, a music studio and label in Faridabad.",
};

export default async function ArtistsPage() {
  const artists = await getArtists();

  return (
    <section className="py-16">
      <h1 className="ds-h1 text-center">Artists</h1>
      <p className="mx-auto mt-3 max-w-xl text-center text-muted">
        The team behind <BrandName />.
      </p>
      <div className="mt-10">
        {artists.length > 0 ? (
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4">
            {artists.map((a) => (
              <ArtistCard key={a.id} artist={a} as="h2" />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Roster announcement coming soon"
            body="We're putting the finishing touches on our artist roster."
          />
        )}
      </div>
    </section>
  );
}
