import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getArtist, getArtists, spotifyEmbedUrl } from "@/lib/data";
import { NewTabHint } from "@/components/Cards";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import { studioRef } from "@/lib/structured-data";

// Cache Components needs at least one slug to prerender. Until the first
// artist is added, a placeholder slug prerenders the "not found" page.
export async function generateStaticParams() {
  const artists = await getArtists();
  return artists.length > 0
    ? artists.map((a) => ({ slug: a.slug }))
    : [{ slug: "coming-soon" }];
}

export async function generateMetadata(
  props: PageProps<"/artists/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const artist = await getArtist(slug);
  if (!artist) return { title: "Artist not found" };
  return {
    // The first role only, to keep the title short.
    title: `${artist.name}, ${artist.role.split(" / ")[0]}`,
    description:
      artist.bio?.slice(0, 160) ??
      `${artist.name}, ${artist.role}, at Studio ShivDev, a music studio and label in Faridabad.`,
    // A page's openGraph replaces the layout's, so the shared fields repeat.
    openGraph: artist.photo_url
      ? { siteName: "Studio ShivDev", type: "profile", images: [artist.photo_url] }
      : undefined,
  };
}

async function ArtistDetails({ params }: Pick<PageProps<"/artists/[slug]">, "params">) {
  const { slug } = await params;
  const artist = await getArtist(slug);
  if (!artist) notFound();

  const embed = spotifyEmbedUrl(artist.spotify_url);
  const socials = [
    { label: "Spotify", url: artist.spotify_url },
    { label: "YouTube", url: artist.youtube_url },
    { label: "Instagram", url: artist.instagram_url },
  ].filter((s): s is { label: string; url: string } => Boolean(s.url));

  return (
    <>
      <JsonLd
        data={{
          "@type": "Person",
          name: artist.name,
          jobTitle: artist.role,
          url: `${SITE_URL}/artists/${artist.slug}`,
          image: artist.photo_url ? `${SITE_URL}${artist.photo_url}` : undefined,
          sameAs: socials.length > 0 ? socials.map((s) => s.url) : undefined,
          affiliation: studioRef,
        }}
      />
      <div className="grid gap-10 md:grid-cols-[minmax(0,320px)_1fr] md:items-start">
        {artist.photo_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={artist.photo_url}
            alt={`Photo of ${artist.name}`}
            className="aspect-square w-full rounded-2xl object-cover"
          />
        ) : (
          <div
            aria-hidden
            className="grid aspect-square w-full place-items-center rounded-2xl bg-gradient-to-br from-surface-2 to-surface text-7xl font-semibold text-muted"
          >
            {artist.name.charAt(0)}
          </div>
        )}
        <div>
          <h1 className="ds-h1 sm:text-5xl">
            {artist.name}
          </h1>
          <p className="mt-3 ds-lead">{artist.role}</p>
          {artist.bio && (
            <p className="mt-5 whitespace-pre-line leading-relaxed text-muted">
              {artist.bio}
            </p>
          )}
          {socials.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener"
                  className="ds-chip"
                >
                  {s.label}
                  <NewTabHint />
                </a>
              ))}
            </div>
          )}
          {embed && (
            <iframe
              title={`${artist.name} on Spotify`}
              src={embed}
              className="mt-8 h-[352px] w-full rounded-xl border-0"
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            />
          )}
        </div>
      </div>

      <div className="mt-16">
        <Link href="/releases" className="ds-btn-secondary">
          Studio ShivDev releases
        </Link>
      </div>
    </>
  );
}

/** Placeholder in the shape of the artist page while it loads. */
function ArtistSkeleton() {
  const block = "rounded-2xl bg-surface-2 motion-safe:animate-pulse";
  return (
    <div role="status" className="grid gap-10 md:grid-cols-[minmax(0,320px)_1fr] md:items-start">
      <span className="sr-only">Loading artist</span>
      <div aria-hidden className={`aspect-square w-full ${block}`} />
      <div aria-hidden className="flex flex-col gap-4">
        <div className={`h-12 w-2/3 ${block}`} />
        <div className={`h-4 w-full ${block}`} />
        <div className={`h-4 w-5/6 ${block}`} />
      </div>
    </div>
  );
}

export default function ArtistPage(props: PageProps<"/artists/[slug]">) {
  return (
    <section className="py-16">
      <Link href="/artists" className="ds-tap text-sm text-muted hover:text-accent">
        ← All artists
      </Link>
      <div className="mt-6">
        <Suspense fallback={<ArtistSkeleton />}>
          <ArtistDetails params={props.params} />
        </Suspense>
      </div>
    </section>
  );
}
