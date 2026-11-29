import type { Metadata } from "next";
import { ChatIcon } from "@/components/WhatsAppButton";
import { SERVICES, whatsappUrl } from "@/lib/services";
import { BookingForm } from "./BookingForm";

export const metadata: Metadata = {
  title: "Book",
  description: "Book studio recording, a jampad session or a live show by The Troop.",
};

export default function BookPage() {
  return (
    <section className="grid gap-12 py-16 md:grid-cols-2">
      <div>
        <h1 className="ds-h1">Book a session</h1>
        <p className="mt-4 max-w-md text-lg text-muted">
          Tell us what you need and when. We&apos;ll get back to you to confirm the date and price.
        </p>
        <ul className="mt-8 grid gap-3">
          {SERVICES.map((s) => (
            <li key={s.id} className="rounded-2xl border border-line bg-surface p-5">
              <h2 className="font-semibold">{s.name}</h2>
              <p className="mt-1 text-sm text-muted">{s.blurb}</p>
            </li>
          ))}
        </ul>
        <a
          href={whatsappUrl("Hi Studio ShivDev, I'd like to book a session.")}
          target="_blank"
          rel="noopener"
          className="mt-8 inline-flex items-center gap-2 ds-btn-secondary"
        >
          <ChatIcon className="size-5" />
          Book on WhatsApp
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      </div>
      <BookingForm />
    </section>
  );
}
