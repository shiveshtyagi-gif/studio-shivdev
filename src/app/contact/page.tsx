import { BrandName } from "@/components/BrandName";
import type { Metadata } from "next";
import { CONTACT_EMAIL, CONTACT_PHONE, STUDIO_ADDRESS } from "@/lib/nav";
import { ChatIcon } from "@/components/WhatsAppButton";
import { whatsappUrl } from "@/lib/services";
import { ContactTabs } from "./ContactTabs";

export const metadata: Metadata = {
  title: "Contact & Book a Studio Session",
  description:
    "Book a recording or jampad session, or a live show. Studio ShivDev, Spring Field Colony Market, Faridabad. Call, WhatsApp or send a message.",
};

const label = "text-xs font-bold uppercase tracking-[0.2em] text-muted";

export default function ContactPage() {
  return (
    <>
      <section className="grid gap-12 py-16 md:grid-cols-2">
        <div>
          <h1 className="ds-h1">Contact</h1>
          <p className="mt-4 max-w-md text-lg text-muted">
            <strong className="font-semibold text-foreground">
              Artists, collaborators, press or fans:
            </strong>{" "}
            we&apos;d love to hear from you. Tell us how we can help.
          </p>

          <dl className="mt-8 grid gap-5">
            <div>
              <dt className={label}>Email</dt>
              <dd>
                <a href={`mailto:${CONTACT_EMAIL}`} className="ds-tap font-semibold text-accent break-all">
                  {CONTACT_EMAIL}
                </a>
              </dd>
            </div>
            <div>
              <dt className={label}>Phone</dt>
              <dd>
                <a href={`tel:${CONTACT_PHONE.tel}`} className="ds-tap font-semibold text-accent">
                  {CONTACT_PHONE.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className={label}>Studio</dt>
              <dd className="mt-1">
                <address className="not-italic leading-relaxed">
                  {STUDIO_ADDRESS.lines.map((l) => (
                    <span key={l} className="block">
                      {l.startsWith("Studio ShivDev") ? (
                        <>
                          <BrandName />
                          {l.slice("Studio ShivDev".length)}
                        </>
                      ) : (
                        l
                      )}
                    </span>
                  ))}
                </address>
                <a
                  href={STUDIO_ADDRESS.mapsUrl}
                  target="_blank"
                  rel="noopener"
                  className="ds-tap font-semibold text-accent"
                >
                  Get directions ↗<span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </dd>
            </div>
          </dl>

          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-bold uppercase tracking-wider text-brand-white transition hover:brightness-95"
          >
            <ChatIcon className="size-5" />
            Chat on WhatsApp
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </div>
        <ContactTabs />
      </section>

      <section className="pb-4">
        <iframe
          title="Map: Studio ShivDev, Spring Field Colony, Faridabad"
          src={STUDIO_ADDRESS.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full rounded-2xl border border-line grayscale sm:h-96"
        />
      </section>
    </>
  );
}
