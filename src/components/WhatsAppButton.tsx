import { whatsappUrl } from "@/lib/services";

/** A chat bubble holding a phone handset, drawn in the text colour. */
export function ChatIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d="M3 21l1.7-4.6A9 9 0 1 1 8 19.500L3 21Z" />
      <path d="M9 8.500c0 3.600 2.900 6.500 6.500 6.500l1-1.800-2.300-1.100-.9 1c-1.300-.5-2.400-1.600-2.900-2.900l1-.9L10.300 7 9 8.500Z" />
    </svg>
  );
}

/** Floating "chat with us" button, bottom right on every page. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener"
      aria-label="Chat with us on WhatsApp (opens in new tab)"
      className="fixed right-4 bottom-4 z-30 flex h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-whatsapp text-brand-black shadow-lg ring-2 ring-white/80 transition-transform motion-safe:hover:scale-105 lg:px-5"
    >
      <ChatIcon className="size-7" />
      <span className="hidden text-sm font-bold uppercase tracking-wider lg:inline">WhatsApp</span>
    </a>
  );
}
