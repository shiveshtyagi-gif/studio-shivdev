// Main site navigation, shared by the header (client) and footer (server).
// `separate` sets a link apart from the ones after it with a dividing line.
export const NAV_LINKS: { href: string; label: string; separate?: boolean }[] = [
  { href: "/the-troop", label: "The Troop", separate: true },
  { href: "/services", label: "Services" },
  { href: "/artists", label: "Artists" },
  { href: "/releases", label: "Releases" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// The label's public email address (GoDaddy Professional Email).
export const CONTACT_EMAIL = "connect@studioshivdev.com";

// Phone, shown as written and dialled as `tel:` (digits only).
export const CONTACT_PHONE = { display: "+91 79829 59866", tel: "+917982959866" };

// Studio address, from the Studio ShivDev listing on Google Maps.
export const STUDIO_ADDRESS = {
  lines: [
    "Studio ShivDev, 2nd Floor, Veer Complex, Spring Field Colony Market,",
    "Faridabad, Haryana 121003",
  ],
  /** Short form for the footer. */
  short: "Spring Field Colony Market, Faridabad",
  /** Opens the Google Maps listing. */
  mapsUrl: "https://maps.google.com/?cid=8025349363389085825",
  /** Map shown on the Contact page (no API key needed). */
  embedUrl: "https://maps.google.com/maps?q=28.4510007,77.3128394&z=16&output=embed",
};
