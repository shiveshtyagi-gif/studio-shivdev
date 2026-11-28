// Main site navigation, shared by the header (client) and footer (server).
// `separate` sets a link apart from the ones after it with a dividing line.
export const NAV_LINKS: { href: string; label: string; separate?: boolean }[] = [
  { href: "/the-troop", label: "The Troop", separate: true },
  { href: "/artists", label: "Artists" },
  { href: "/releases", label: "Releases" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// The label's public email address (GoDaddy Professional Email).
export const CONTACT_EMAIL = "connect@studioshivdev.com";
