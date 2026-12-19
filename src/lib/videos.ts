// The label's music videos, shown on the home page strip and the Releases
// page, newest first. To add a song, add an entry here and put its two
// pictures (16:9) in public/releases/. The order comes from each video's
// YouTube publish date; the order of this list is only the backup, used when
// YouTube can't be reached, so keep it newest first too.

export type Video = {
  title: string;
  youtubeId: string;
  /** Only if the real release date differs from YouTube's: "2026-03-14". */
  releaseDate?: string;
  /** 960px-wide picture. */
  image: string;
  /** Bigger version for sharp screens, with its width. */
  large: { src: string; width: number };
};

export const youtubeUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/** The 1280px picture: the size a 569px-wide poster needs on a sharp screen. */
const midSrc = (v: Video) => v.large.src.replace(/-1920\.jpg$/, "-1280.jpg");

/** srcSet for the home page strip: 960px and 1280px only. The 1920px picture
 *  is bigger than the strip ever needs, and slow to prepare while moving. */
export const stripSrcSet = (v: Video) => `${v.image} 960w, ${midSrc(v)} 1280w`;

/** srcSet for a video's two pictures. */
export const posterSrcSet = (v: Video) => `${v.image} 960w, ${v.large.src} ${v.large.width}w`;

export const VIDEOS: Video[] = [
  {
    title: "Shahar Ke Badmash",
    youtubeId: "kyzibymJTxI",
    image: "/releases/shahar-ke-badmash-960.jpg",
    large: { src: "/releases/shahar-ke-badmash-1280.jpg", width: 1280 },
  },
  {
    title: "Betrayal",
    youtubeId: "7OlT32oFlhU",
    image: "/releases/betrayal-poster-960.jpg",
    large: { src: "/releases/betrayal-poster-1920.jpg", width: 1920 },
  },
  {
    title: "Phir Na Milega Dobara",
    youtubeId: "TOAk76y0xSE",
    image: "/releases/phir-na-milega-dobara-960.jpg",
    large: { src: "/releases/phir-na-milega-dobara-1920.jpg", width: 1920 },
  },
  {
    title: "Naam Naam Reh Jayega",
    youtubeId: "eFgvnUjQ-E8",
    image: "/releases/naam-reh-jayega-960.jpg",
    large: { src: "/releases/naam-reh-jayega-1920.jpg", width: 1920 },
  },
  {
    title: "The Last Rain",
    youtubeId: "0AHVI5hg_EI",
    image: "/releases/the-last-rain-960.jpg",
    large: { src: "/releases/the-last-rain-1920.jpg", width: 1920 },
  },
  {
    title: "Hum Tum Agar",
    youtubeId: "5792GaAAxAY",
    image: "/releases/hum-tum-agar-960.jpg",
    large: { src: "/releases/hum-tum-agar-1920.jpg", width: 1920 },
  },
  {
    title: "Main Main Naa",
    youtubeId: "LneuHCkUhIk",
    image: "/releases/main-main-naa-960.jpg",
    large: { src: "/releases/main-main-naa-1920.jpg", width: 1920 },
  },
  {
    title: "Jagoon Jagoon",
    youtubeId: "iABalMyV2WY",
    image: "/releases/jagoon-jagoon-960.jpg",
    large: { src: "/releases/jagoon-jagoon-1920.jpg", width: 1920 },
  },
  {
    title: "Nadan Bandeya",
    youtubeId: "RwzNSJqkZpY",
    image: "/releases/nadan-bandeya-960.jpg",
    large: { src: "/releases/nadan-bandeya-1920.jpg", width: 1920 },
  },
  {
    title: "Khidki",
    youtubeId: "uUwvdIh4Wos",
    image: "/releases/khidki-960.jpg",
    large: { src: "/releases/khidki-1920.jpg", width: 1920 },
  },
  {
    title: "Roohani",
    youtubeId: "enn5ppZmf3g",
    image: "/releases/roohani-960.jpg",
    large: { src: "/releases/roohani-1280.jpg", width: 1280 },
  },
  {
    title: "Doobe Rehne De",
    youtubeId: "7P03K5_khv8",
    image: "/releases/doobe-rehne-de-960.jpg",
    large: { src: "/releases/doobe-rehne-de-1280.jpg", width: 1280 },
  },
  {
    title: "Tumse Baate Kam",
    youtubeId: "DS5UKxEHcgI",
    image: "/releases/tumse-baate-kam-960.jpg",
    large: { src: "/releases/tumse-baate-kam-1280.jpg", width: 1280 },
  },
];
