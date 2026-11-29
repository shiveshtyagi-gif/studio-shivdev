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
  /** Which part of a tall photo stays in view, e.g. "50% 30%". */
  focus?: string;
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
    title: "Music production",
    text: "Singers, composers, lyricists and producers working on your song together.",
    tags: ["Arrangement", "Production", "Mixing"],
    photo: "studio-session",
    alt: "A wide view of a session in the studio, with singers, a dancer and guitarists",
  },
  {
    title: "Original music production",
    text: "Original songs, from the first line of a lyric to the final mix.",
    tags: ["Lyrics", "Composition", "Vocals"],
    photo: "studio-portrait",
    alt: "A singer with one hand on a headphone beside a studio microphone",
    focus: "50% 28%",
  },
  {
    title: "Background music",
    text: "Music that sets the mood for your film, advert, series or video.",
    tags: ["Films", "Adverts", "Web videos"],
    photo: "portrait-blue-light",
    alt: "A singer beside a microphone in blue light",
    focus: "50% 40%",
  },
  {
    title: "Dubbing",
    text: "Record voices for your film, series, advert or video in our studio.",
    tags: ["Voice recording", "Voice-over", "Sync to picture"],
    photo: "singer-at-mic",
    alt: "A performer in glasses at the microphone",
    focus: "50% 35%",
  },
  {
    title: "Video production",
    text: "Video for your project, planned, filmed and edited with our team.",
    tags: ["Planning", "Filming", "Editing"],
    photo: "reaching-out",
    alt: "A performer in glasses reaching toward the camera",
    focus: "50% 45%",
  },
  {
    title: "Music videos",
    text: "Videos for your songs, filmed and edited with our team.",
    tags: ["Concept", "Filming", "Editing"],
    photo: "drummer-candles",
    alt: "A band member seated among candles in front of the studio sign",
  },
  {
    title: "Cover music",
    text: "Fresh takes on songs you love, performed and recorded by our artists.",
    tags: ["Song choice", "New arrangement", "Recording"],
    photo: "singer-eyes-closed",
    alt: "A singer with eyes closed, singing into a microphone",
  },
  {
    title: "Music workshops and classes",
    text: "Learn and practise with our musicians in workshops and classes.",
    tags: ["Singing", "Instruments", "Songwriting"],
    photo: "shared-laugh",
    alt: "Two band members sharing a laugh",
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
