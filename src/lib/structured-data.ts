// The business details given to search engines (schema.org). Keep these the
// same as on the Google Maps listing.
import { CONTACT_EMAIL, CONTACT_PHONE, STUDIO_ADDRESS } from "@/lib/nav";
import { SITE_URL, SOCIAL_URLS } from "@/lib/site";

const STUDIO_ID = `${SITE_URL}/#studio`;

/** A short reference to the studio, for the band and the artists. */
export const studioRef = {
  "@type": "LocalBusiness",
  "@id": STUDIO_ID,
  name: "Studio ShivDev",
  url: SITE_URL,
};

export const studio = {
  ...studioRef,
  description:
    "Music and recording studio and independent music label in Faridabad, serving artists across Delhi NCR.",
  logo: `${SITE_URL}/brand/studio-shivdev-logo.png`,
  image: `${SITE_URL}/opengraph-image.png`,
  email: CONTACT_EMAIL,
  telephone: CONTACT_PHONE.tel,
  address: {
    "@type": "PostalAddress",
    streetAddress: "2nd Floor, Veer Complex, Spring Field Colony Market",
    addressLocality: "Faridabad",
    addressRegion: "Haryana",
    postalCode: "121003",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 28.4510007, longitude: 77.3128394 },
  hasMap: STUDIO_ADDRESS.mapsUrl,
  // Open every day, 11am to 11pm.
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "11:00",
    closes: "23:00",
  },
  areaServed: ["Faridabad", "Delhi NCR"],
  sameAs: Object.values(SOCIAL_URLS),
};
