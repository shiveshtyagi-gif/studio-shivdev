import Link from "next/link";
import type { Artist } from "@/lib/data";

type HeadingLevel = "h2" | "h3";

/** Visible ↗ plus screen-reader text for links that open a new tab. */
export function NewTabHint() {
  return (
    <>
      <span aria-hidden> ↗</span>
      <span className="sr-only"> (opens in new tab)</span>
    </>
  );
}

/** Square image with a lettered placeholder when no image is set. */
function Artwork({
  src,
  alt,
  name,
  rounded = "rounded-xl",
}: {
  src: string | null;
  alt: string;
  /** Its initial stands in when there is no picture. */
  name: string;
  rounded?: string;
}) {
  if (!src) {
    return (
      <div
        aria-hidden
        className={`grid aspect-square w-full place-items-center bg-gradient-to-br from-surface-2 to-surface text-4xl font-semibold text-muted ${rounded}`}
      >
        {name.charAt(0).toUpperCase()}
      </div>
    );
  }
  return (
    // Plain <img> keeps images off Vercel's image-optimisation quota.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`aspect-square w-full object-cover ${rounded}`}
    />
  );
}

export function ArtistCard({
  artist,
  as: Heading = "h3",
}: {
  artist: Artist;
  as?: HeadingLevel;
}) {
  return (
    <Link href={`/artists/${artist.slug}`} className="group block rounded-xl">
      <Artwork src={artist.photo_url} alt={`Photo of ${artist.name}`} name={artist.name} rounded="rounded-full ring-1 ring-line" />
      <Heading className="mt-3 text-center font-semibold group-hover:text-accent">
        {artist.name}
      </Heading>
      <p className="mt-1 text-center text-sm text-muted">{artist.role}</p>
    </Link>
  );
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-line px-6 py-12 text-center">
      <p className="font-semibold">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted">{body}</p>
    </div>
  );
}
