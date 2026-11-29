import type { SERVICES } from "@/lib/services";

// The Services page, in the order shown. To change a name, line or tag, edit it
// here. `photo` is a file name in public/gallery/ (without .jpg). `booking`
// gives a "Book now" button that opens the booking form with that service
// chosen; without it the button says "Enquire" and opens the message form.

export type ServiceEntry = {
  title: string;
  text: string;
  tags: string[];
  photo: string;
  alt: string;
  booking?: (typeof SERVICES)[number]["id"];
};

export const SERVICE_LIST: ServiceEntry[] = [
  {
    title: "Studio recording",
    text: "Record your vocals or instruments in our studio in Faridabad.",
    tags: ["Vocals and instruments", "Our own studio", "Book by date"],
    photo: "recording-headphones",
    alt: "A singer in headphones recording at a studio microphone",
    booking: "recording",
  },
  {
    title: "In-house jampad",
    text: "A space where musicians come together to jam and try new ideas.",
    tags: ["Band practice", "New ideas", "Book by date"],
    photo: "electric-guitar",
    alt: "A guitarist playing an electric guitar in red light",
    booking: "jampad",
  },
  {
    title: "Music production",
    text: "Singers, composers, lyricists and producers working on your song together.",
    tags: ["Arrangement", "Production", "Mixing"],
    photo: "studio-session",
    alt: "A wide view of a session in the studio, with singers, a dancer and guitarists",
  },
  {
    title: "Original music",
    text: "Original songs, from the first line of a lyric to the final mix.",
    tags: ["Lyrics", "Composition", "Vocals"],
    photo: "studio-portrait",
    alt: "A singer with one hand on a headphone beside a studio microphone",
  },
  {
    title: "Cover music",
    text: "Fresh takes on songs you love, performed and recorded by our artists.",
    tags: ["Song choice", "New arrangement", "Recording"],
    photo: "singer-eyes-closed",
    alt: "A singer with eyes closed, singing into a microphone",
  },
  {
    title: "Music videos",
    text: "Videos for your songs, filmed and edited with our team.",
    tags: ["Concept", "Filming", "Editing"],
    photo: "drummer-candles",
    alt: "A band member seated among candles in front of the studio sign",
  },
  {
    title: "Live shows by The Troop",
    text: "Book our in-house band to play at your event.",
    tags: ["Keys, guitars and bass", "Drums and vocals", "Book by date"],
    photo: "band-group",
    alt: "The band together in front of the studio sign",
    booking: "live-show",
  },
  {
    title: "Distribution",
    text: "Get your release onto Spotify, YouTube, Apple Music and other major platforms.",
    tags: ["Spotify", "YouTube", "Apple Music"],
    photo: "singer-smiling",
    alt: "A singer smiling at the microphone",
  },
];
