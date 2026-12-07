// The Gallery page shows these as small thumbnails in columns, filled top to
// bottom, one column after another, so mix tall and wide pictures.
//
// TO ADD A PHOTO: put two copies in public/gallery/ named <name>.jpg (longest
// side 1600px) and <name>-sm.jpg (600px wide or more), then add a line below
// with the size of the larger copy and a short description.
// TO ADD A VIDEO: the same two still pictures plus <name>.mp4 (H.264), and
// mark the line with video: true.

export type GalleryPhoto = { name: string; width: number; height: number; alt: string; video?: boolean };

export const GALLERY: GalleryPhoto[] = [
  { name: "band-group", width: 1600, height: 1066, alt: "The band together in front of the Studio ShivDev sign" },
  { name: "gig-singer-high-note", width: 1066, height: 1600, alt: "A singer hitting a high note with one hand raised" },
  { name: "singer-eyes-closed", width: 1600, height: 1066, alt: "A singer with eyes closed, singing into a microphone" },
  { name: "gig-video-band", width: 1600, height: 899, alt: "The band playing live in a lantern-lit garden", video: true },
  { name: "beam-portrait", width: 1066, height: 1600, alt: "A black-and-white portrait of a man in a beam of light" },
  { name: "gig-drummer", width: 1066, height: 1600, alt: "A drummer playing his kit in a garden setting" },
  { name: "singer-at-mic", width: 1066, height: 1600, alt: "A singer in glasses and a denim jacket at the microphone" },
  { name: "gig-acoustic-guitar", width: 1600, height: 1066, alt: "A guitarist in a leather jacket playing an acoustic guitar at an evening gig" },
  { name: "electric-guitar", width: 1066, height: 1600, alt: "A guitarist playing an electric guitar in red light" },
  { name: "gig-singer-mic", width: 1066, height: 1600, alt: "A singer in a navy jacket singing into a microphone" },
  { name: "recording-headphones", width: 1066, height: 1600, alt: "A singer in headphones recording at a studio microphone" },
  { name: "shared-laugh", width: 1600, height: 900, alt: "Two band members sharing a laugh" },
  { name: "gig-bassist", width: 1066, height: 1600, alt: "A bass guitarist playing, with the drummer behind" },
  { name: "reaching-out", width: 1066, height: 1600, alt: "A singer in glasses reaching toward the camera" },
  { name: "gig-video-singalong", width: 899, height: 1600, alt: "Guests singing along with a performer", video: true },
  { name: "drummer-candles", width: 1066, height: 1600, alt: "A band member seated among candles in front of the studio sign" },
  { name: "gig-singalong", width: 1600, height: 1066, alt: "Three people laughing and singing into one microphone" },
  { name: "portrait-jacket", width: 1066, height: 1600, alt: "A band member in a brown jacket looking into the camera" },
  { name: "gig-guitarist-smile", width: 1066, height: 1600, alt: "A guitarist smiling while playing an electric guitar" },
  { name: "studio-portrait", width: 1066, height: 1600, alt: "A singer with one hand on a headphone beside a studio microphone" },
  { name: "gig-phone-recording", width: 1066, height: 1600, alt: "A phone filming a singer and bassist during the performance" },
  { name: "studio-session", width: 1600, height: 1066, alt: "A wide view of a session in the studio, with singers, a dancer and guitarists" },
  { name: "portrait-blue-light", width: 1066, height: 1600, alt: "A singer beside a microphone in blue light" },
  { name: "gig-singer-host", width: 1066, height: 1600, alt: "A performer with an acoustic guitar speaking into a microphone" },
  { name: "quiet-moment", width: 1066, height: 1600, alt: "A singer looking down beside a microphone" },
  { name: "gig-duet", width: 1066, height: 1600, alt: "Two singers on stage with the drummer behind them" },
  { name: "singer-smiling", width: 1600, height: 1066, alt: "A singer smiling at the microphone" },
  { name: "gig-electric-guitar", width: 1066, height: 1600, alt: "A guitarist playing a black electric guitar" },
  { name: "in-motion", width: 1066, height: 1600, alt: "A singer in glasses, one hand in motion" },
  { name: "gig-singer-smile", width: 1066, height: 1600, alt: "A singer in a navy jacket holding a microphone" },
  { name: "band-candid", width: 1600, height: 1066, alt: "A candid moment with the band in front of the studio sign" },
];
