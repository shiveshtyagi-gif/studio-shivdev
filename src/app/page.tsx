import Link from "next/link";
import { getArtists, getReleases } from "@/lib/data";
import { ArtistCard, EmptyState, ReleaseCard } from "@/components/Cards";
import { HomeHero } from "@/components/home/HomeHero";

export default async function Home() {
  const [releases, artists] = await Promise.all([
    getReleases(4),
    getArtists(),
  ]);

  return (
    <>
      <HomeHero />

      <section className="py-10">
        <div className="flex items-end justify-between gap-4">
          <h2 className="ds-h2">
            Latest releases
          </h2>
          {releases.length > 0 && (
            <Link href="/releases" className="ds-tap text-sm text-muted hover:text-accent">
              All releases →
            </Link>
          )}
        </div>
        <div className="mt-6">
          {releases.length > 0 ? (
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {releases.map((r) => (
                <ReleaseCard key={r.id} release={r} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="First releases coming soon"
              body="Our debut releases are on the way. Check back shortly."
            />
          )}
        </div>
      </section>

      {artists.length > 0 && (
        <section className="py-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="ds-h2">Artists</h2>
            <Link href="/artists" className="ds-tap text-sm text-muted hover:text-accent">
              All artists →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5">
            {artists.slice(0, 5).map((a) => (
              <ArtistCard key={a.id} artist={a} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
