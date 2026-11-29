"use client";

import { useEffect, useState } from "react";
import { BookingForm } from "./BookingForm";
import { ContactForm } from "./ContactForm";
import { SERVICES } from "@/lib/services";

const TABS = [
  { id: "message", label: "Send a message" },
  { id: "book", label: "Book a session" },
] as const;

type Tab = (typeof TABS)[number]["id"];

/**
 * The Contact page's two forms behind one switch. Both stay on the page, so
 * nothing typed is lost when switching. An address ending in #book opens the
 * booking form; #book-jampad (or another service id) also chooses it.
 */
export function ContactTabs() {
  const [tab, setTab] = useState<Tab>("message");
  const [service, setService] = useState("");

  useEffect(() => {
    const fromAddress = () => {
      const match = window.location.hash.match(/^#book(?:-([a-z-]+))?$/);
      if (!match) return;
      setTab("book");
      if (SERVICES.some((s) => s.id === match[1])) setService(match[1]);
      // "#book-…" matches no element, so the browser won't scroll there itself.
      if (match[1]) document.getElementById("book")?.scrollIntoView();
    };
    fromAddress();
    window.addEventListener("hashchange", fromAddress);
    return () => window.removeEventListener("hashchange", fromAddress);
  }, []);

  return (
    <div id="book" className="scroll-mt-24">
      <div role="group" aria-label="Choose a form" className="grid grid-cols-2 gap-1 rounded-full bg-surface-2 p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`min-h-11 cursor-pointer rounded-full px-3 text-xs font-bold uppercase tracking-wider transition-colors sm:text-sm ${
              tab === t.id ? "bg-foreground text-background" : "text-muted hover:text-accent"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="mt-6" hidden={tab !== "message"}>
        <ContactForm />
      </div>
      <div className="mt-6" hidden={tab !== "book"}>
        <BookingForm preselect={service} />
      </div>
    </div>
  );
}
