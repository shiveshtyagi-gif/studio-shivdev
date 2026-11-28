// The label's music videos. The home page strip and the Releases page both
// show this list, in this order: to add a song, add an entry here and put its
// two pictures (16:9) in public/releases/.

export type Video = {
  title: string;
  /** Artist names. The joint credit is always "Shivesh Tyagi | Dev". */
  credit?: string;
  youtubeId: string;
  /** 960px-wide picture. */
  image: string;
  /** Bigger version for sharp screens, with its width. */
  large: { src: string; width: number };
};

export const youtubeUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/** srcSet for a video's two pictures. */
export const posterSrcSet = (v: Video) => `${v.image} 960w, ${v.large.src} ${v.large.width}w`;

export const VIDEOS: Video[] = [
  {
    title: "Betrayal",
    credit: "Shivesh Tyagi | Dev",
    youtubeId: "7OlT32oFlhU",
    image: "/releases/betrayal-poster-960.jpg",
    large: { src: "/releases/betrayal-poster-1920.jpg", width: 1920 },
  },
  {
    title: "Jagoon Jagoon",
    credit: "Dev x Anva B",
    youtubeId: "iABalMyV2WY",
    image: "/releases/jagoon-jagoon-960.jpg",
    large: { src: "/releases/jagoon-jagoon-1920.jpg", width: 1920 },
  },
  {
    title: "Doobe Rehne De",
    credit: "Ravi Khatri | Pine",
    youtubeId: "7P03K5_khv8",
    image: "/releases/doobe-rehne-de-960.jpg",
    large: { src: "/releases/doobe-rehne-de-1280.jpg", width: 1280 },
  },
  {
    title: "Khidki",
    credit: "Shivesh Tyagi | Dev",
    youtubeId: "uUwvdIh4Wos",
    image: "/releases/khidki-960.jpg",
    large: { src: "/releases/khidki-1920.jpg", width: 1920 },
  },
  {
    title: "The Last Rain",
    credit: "Introducing Manjeet",
    youtubeId: "0AHVI5hg_EI",
    image: "/releases/the-last-rain-960.jpg",
    large: { src: "/releases/the-last-rain-1920.jpg", width: 1920 },
  },
  {
    title: "Main Main Naa",
    credit: "Shivesh Tyagi",
    youtubeId: "LneuHCkUhIk",
    image: "/releases/main-main-naa-960.jpg",
    large: { src: "/releases/main-main-naa-1920.jpg", width: 1920 },
  },
  {
    title: "Hum Tum Agar",
    credit: "Ravi Khatri",
    youtubeId: "5792GaAAxAY",
    image: "/releases/hum-tum-agar-960.jpg",
    large: { src: "/releases/hum-tum-agar-1920.jpg", width: 1920 },
  },
  {
    title: "Nadan Bandeya",
    credit: "Shivesh Tyagi | Dev",
    youtubeId: "RwzNSJqkZpY",
    image: "/releases/nadan-bandeya-960.jpg",
    large: { src: "/releases/nadan-bandeya-1920.jpg", width: 1920 },
  },
  {
    title: "Phir Na Milega Dobara",
    credit: "Shivesh Tyagi | Dev",
    youtubeId: "TOAk76y0xSE",
    image: "/releases/phir-na-milega-dobara-960.jpg",
    large: { src: "/releases/phir-na-milega-dobara-1920.jpg", width: 1920 },
  },
  {
    title: "Roohani",
    credit: "Shivesh Tyagi | Dev",
    youtubeId: "enn5ppZmf3g",
    image: "/releases/roohani-960.jpg",
    large: { src: "/releases/roohani-1280.jpg", width: 1280 },
  },
  {
    title: "Tumse Baate Kam",
    credit: "Shivesh Tyagi | Dev",
    youtubeId: "DS5UKxEHcgI",
    image: "/releases/tumse-baate-kam-960.jpg",
    large: { src: "/releases/tumse-baate-kam-1280.jpg", width: 1280 },
  },
  {
    title: "Naam Naam Reh Jayega",
    credit: "Shivesh Tyagi | Dev",
    youtubeId: "eFgvnUjQ-E8",
    image: "/releases/naam-reh-jayega-960.jpg",
    large: { src: "/releases/naam-reh-jayega-1920.jpg", width: 1920 },
  },
];
