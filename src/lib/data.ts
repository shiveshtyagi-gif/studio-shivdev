import { ARTISTS } from "@/lib/artists";

export type Artist = {
  id: string;
  name: string;
  slug: string;
  /** What they do, for example "Singer / Composer". */
  role: string;
  bio: string | null;
  photo_url: string | null;
  instagram_url: string | null;
  spotify_url: string | null;
  youtube_url: string | null;
};

// Artists are listed in src/lib/artists.ts. (The music videos are in
// src/lib/videos.ts.)

export async function getArtists(): Promise<Artist[]> {
  return ARTISTS;
}

export async function getArtist(slug: string): Promise<Artist | null> {
  return ARTISTS.find((a) => a.slug === slug) ?? null;
}

/** Turns a Spotify share link into its embeddable player URL, or null. */
export function spotifyEmbedUrl(url: string | null): string | null {
  if (!url) return null;
  const match = url.match(
    /open\.spotify\.com\/(?:intl-[a-z]+\/)?(artist|album|track|playlist)\/([A-Za-z0-9]+)/,
  );
  return match ? `https://open.spotify.com/embed/${match[1]}/${match[2]}` : null;
}
