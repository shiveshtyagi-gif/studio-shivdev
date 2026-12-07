import { CONTACT_PHONE } from "@/lib/nav";

// What visitors can ask to book on the Contact page, in the same order as the
// Services page. To add or rename a service, edit this list (and
// service-list.ts for the Services page).
export const SERVICES = [
  { id: "classes", name: "Music workshops and classes" },
  { id: "recording", name: "Studio recording" },
  { id: "production", name: "Music production" },
  { id: "video", name: "Video production" },
  { id: "label", name: "Music label services" },
  { id: "background-music", name: "Background music" },
  { id: "dubbing", name: "Dubbing" },
  { id: "jampad", name: "Jampad session" },
  { id: "live-show", name: "Live show by The Troop" },
  { id: "distribution", name: "Distribution" },
] as const;

// WhatsApp chats go to the label's published phone number.
const WHATSAPP_NUMBER = CONTACT_PHONE.tel.replace(/\D/g, "");

/** A link that opens a WhatsApp chat with `text` already typed. */
export const whatsappUrl = (text = "Hi Studio ShivDev, I'd like to make an enquiry.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
