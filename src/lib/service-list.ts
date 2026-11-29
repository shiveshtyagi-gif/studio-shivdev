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
  /** Width of <photo>.jpg in pixels, if it isn't 1600. */
  width?: number;
  /** Which part of a tall photo stays in view, e.g. "50% 30%". */
  focus?: string;
  booking?: (typeof SERVICES)[number]["id"];
};

export const SERVICE_LIST: ServiceEntry[] = [
  {
    title: "Music workshops and classes",
    text: "Learn and practise with our musicians in workshops and classes.",
    tags: ["Singing", "Instruments", "Songwriting"],
    photo: "guitar-closeup",
    alt: "Close-up of hands playing an electric guitar in red light",
    width: 1120,
  },
  {
    title: "Studio recording",
    text: "Record your vocals or instruments in our studio in Faridabad.",
    tags: ["Vocals and instruments", "Our own studio", "Book by date"],
    photo: "studio-mic",
    alt: "Illustration of a studio microphone with a pop filter in red light",
    booking: "recording",
  },
  {
    title: "Music production",
    text: "Singers, composers, lyricists and producers working on your song together.",
    tags: ["Arrangement", "Production", "Mixing"],
    photo: "studio-mixer",
    alt: "Illustration of a mixing console with faders, dials and level lights",
  },
  {
    title: "Video production",
    text: "Video for your project, planned, filmed and edited with our team.",
    tags: ["Planning", "Filming", "Editing"],
    photo: "studio-session",
    alt: "A wide view of a session in the studio, with singers, a dancer and guitarists",
  },
  {
    title: "Your art, our platform",
    text: "Our music label services give artists a platform to create their work and have access to their own piece of art.",
    tags: ["Music label services", "A platform for artists", "Access to your work"],
    photo: "studio-portrait",
    alt: "A singer with one hand on a headphone beside a studio microphone",
    focus: "50% 28%",
  },
  {
    title: "Background music",
    text: "Music that sets the mood for your film, advert, series or video.",
    tags: ["Films", "Adverts", "Web videos"],
    photo: "studio-daw",
    alt: "Illustration of music software showing the tracks of a background score",
  },
  {
    title: "Dubbing",
    text: "Record voices for your film, series, advert or video in our studio.",
    tags: ["Voice recording", "Voice-over", "Sync to picture"],
    photo: "dubbing-booth",
    alt: "Illustration of a woman in headphones recording at a microphone in a studio booth",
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
    photo: "distribution-platforms",
    alt: "Spotify, YouTube, Apple Music, YouTube Music and more",
  },
];
