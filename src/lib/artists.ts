import type { Artist } from "@/lib/data";

// The label's artists, shown in this order on the home page and the Artists
// page. To add a photo, put a square picture in public/artists/ and set
// photo_url to its path (for example "/artists/dev.jpg"). Leave anything
// unknown as null; the site then hides it.

const artist = (slug: string, name: string, role: string): Artist => ({
  id: slug,
  slug,
  name,
  role,
  bio: null,
  photo_url: null,
  instagram_url: null,
  spotify_url: null,
  youtube_url: null,
});

export const ARTISTS: Artist[] = [
  {
    ...artist("nidhi-tyagi", "Nidhi Tyagi", "Producer"),
    photo_url: "/artists/nidhi-tyagi.jpg",
  },
  {
    ...artist("shivesh-tyagi", "Shivesh Tyagi", "Singer / Composer / Lyricist"),
    photo_url: "/artists/shivesh-tyagi.jpg",
  },
  {
    ...artist("dev", "Dev", "Singer / Composer / Lyricist"),
    photo_url: "/artists/dev.jpg",
  },
  {
    ...artist("manjeet", "Manjeet", "Singer / Composer / Lyricist"),
    photo_url: "/artists/manjeet.jpg",
  },
];
