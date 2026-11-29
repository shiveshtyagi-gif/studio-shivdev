import { CONTACT_PHONE } from "@/lib/nav";

// What visitors can ask to book on the Contact page. To add or rename a
// service, edit this list.
export const SERVICES = [
  { id: "recording", name: "Studio recording", blurb: "Record your vocals or instruments in our studio." },
  { id: "jampad", name: "Jampad session", blurb: "Bring your band and play together in our jampad." },
  { id: "live-show", name: "Live show by The Troop", blurb: "Book our in-house band to play at your event." },
] as const;

// WhatsApp chats go to the label's published phone number.
const WHATSAPP_NUMBER = CONTACT_PHONE.tel.replace(/\D/g, "");

/** A link that opens a WhatsApp chat with `text` already typed. */
export const whatsappUrl = (text = "Hi Studio ShivDev, I'd like to make an enquiry.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
