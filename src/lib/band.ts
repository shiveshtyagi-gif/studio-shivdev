// The Troop's line-up, shown on /the-troop.
//
// TO EDIT NAMES AND ROLES: change the text between the quotes below.
// Each photo is public/band/members/portrait-<number>.jpg. The order of this
// list is the order of the places in the collage (left to right, top to
// bottom). The collage has seven places.

export type BandMember = { photo: number; name: string; role: string };

export const BAND: BandMember[] = [
  { photo: 1, name: "Chitkarsh", role: "Keyboardist" }, // keyboard
  { photo: 2, name: "Dev", role: "Singer & Guitarist" }, // glasses, singing at a mic
  { photo: 3, name: "Eric", role: "Lead Guitarist" }, // leather jacket, guitar
  { photo: 4, name: "Manjeet", role: "Singer & Guitarist" }, // looking down, blue-lit background
  { photo: 5, name: "Steve", role: "Drummer" }, // curly hair, denim jacket
  { photo: 6, name: "Saloni", role: "Singer" }, // singing, long hair
  { photo: 7, name: "Harsh", role: "Bass Guitarist" }, // headphones
];
