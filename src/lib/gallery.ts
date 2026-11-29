// The Gallery page shows these photos in this order; the first one is shown
// large across the top. The rest fill the columns top to bottom, one column
// after another, so mix tall and wide photos to keep the columns even.
//
// TO ADD A PHOTO: put two copies in public/gallery/ named <name>.jpg (longest
// side 1600px) and <name>-sm.jpg (800px wide), then add a line below with the
// size of the larger copy and a short description.

export type GalleryPhoto = { name: string; width: number; height: number; alt: string };

export const GALLERY: GalleryPhoto[] = [
  { name: "band-group", width: 1600, height: 1066, alt: "The band together in front of the Studio Shivdev sign" },
  { name: "singer-eyes-closed", width: 1600, height: 1066, alt: "A singer with eyes closed, singing into a microphone" },
  { name: "singer-at-mic", width: 1066, height: 1600, alt: "A singer in glasses and a denim jacket at the microphone" },
  { name: "beam-portrait", width: 1066, height: 1600, alt: "A black-and-white portrait of a man in a beam of light" },
  { name: "electric-guitar", width: 1066, height: 1600, alt: "A guitarist playing an electric guitar in red light" },
  { name: "recording-headphones", width: 1066, height: 1600, alt: "A singer in headphones recording at a studio microphone" },
  { name: "reaching-out", width: 1066, height: 1600, alt: "A singer in glasses reaching toward the camera" },
  { name: "shared-laugh", width: 1600, height: 900, alt: "Two band members sharing a laugh" },
  { name: "drummer-candles", width: 1066, height: 1600, alt: "A band member seated among candles in front of the studio sign" },
  { name: "portrait-jacket", width: 1066, height: 1600, alt: "A band member in a brown jacket looking into the camera" },
  { name: "studio-portrait", width: 1066, height: 1600, alt: "A singer with one hand on a headphone beside a studio microphone" },
  { name: "portrait-blue-light", width: 1066, height: 1600, alt: "A singer beside a microphone in blue light" },
  { name: "studio-session", width: 1600, height: 1066, alt: "A wide view of a session in the studio, with singers, a dancer and guitarists" },
  { name: "quiet-moment", width: 1066, height: 1600, alt: "A singer looking down beside a microphone" },
  { name: "singer-smiling", width: 1600, height: 1066, alt: "A singer smiling at the microphone" },
  { name: "in-motion", width: 1066, height: 1600, alt: "A singer in glasses, one hand in motion" },
  { name: "band-candid", width: 1600, height: 1066, alt: "A candid moment with the band in front of the studio sign" },
];
