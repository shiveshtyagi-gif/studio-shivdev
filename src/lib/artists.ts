import type { Artist } from "@/lib/data";

// The label's artists, shown in this order on the Artists page. The home
// page shows only the first four (HOME_ARTIST_COUNT). To add a photo, put a square picture in public/artists/ and set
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
    ...artist("shivesh-tyagi", "Shivesh Tyagi", "Filmmaker / Writer / Composer / Poet"),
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
  {
    ...artist("rohit-chaudhary", "Rohit Chaudhary", "Singer / Music Producer / Composer / Lyricist"),
    photo_url: "/artists/rohit-chaudhary.jpg",
  },
  {
    ...artist("g-thug", "G-Thug", "Singer / Composer / Lyricist"),
    photo_url: "/artists/g-thug.jpg",
  },
  {
    ...artist("lucky-kashyap", "Lucky Kashyap", "Singer / Composer / Music Producer / Keyboardist"),
    photo_url: "/artists/lucky-kashyap.jpg",
  },
  {
    ...artist("vineet-sachan", "Vineet Sachan", "Electric Guitarist"),
    photo_url: "/artists/vineet-sachan.jpg",
  },
  {
    ...artist("rudraksha", "Rudraksha", "Singer / Composer / Lyricist"),
    photo_url: "/artists/rudraksha.jpg",
  },
  // Photo to come: until then the site shows his initial in the circle.
  artist("suraj", "Suraj", "Cinematographer"),
  // Photo to come.
  artist("rana", "Rana", "Rapper / Music Producer"),
  {
    ...artist("saloni-mishra", "Saloni Mishra", "Singer / Composer"),
    photo_url: "/artists/saloni-mishra.jpg",
  },
  {
    ...artist("eric", "Eric", "Electric Guitarist"),
    photo_url: "/artists/eric.jpg",
  },
  {
    ...artist("harsh", "Harsh", "Bass Guitarist"),
    photo_url: "/artists/harsh.jpg",
  },
  {
    ...artist("jody-sym", "Jody SYM", "Cinematographer"),
    photo_url: "/artists/jody-sym.jpg",
  },
  {
    ...artist("steve", "Steve", "Drummer"),
    photo_url: "/artists/steve.jpg",
  },
  {
    ...artist("chitkarsh", "Chitkarsh", "Keyboardist"),
    photo_url: "/artists/chitkarsh.jpg",
  },
  {
    ...artist("suhani-tyagi", "Suhani Tyagi", "Storyteller"),
    photo_url: "/artists/suhani-tyagi.jpg",
  },
  {
    ...artist("knhya", "Knhya", "Rapper / Cinematographer"),
    photo_url: "/artists/knhya.jpg",
  },
];

/** How many artists the home page shows, from the top of the list. */
export const HOME_ARTIST_COUNT = 4;
