"use client";

import { useActionState, useEffect, useRef } from "react";
import { SERVICES } from "@/lib/services";
import { sendBooking, type BookingState, type Field } from "./booking-actions";

const initial: BookingState = { status: "idle" };
const ORDER: Field[] = ["service", "name", "email", "phone", "date", "budget", "message"];

export function BookingForm() {
  const [state, formAction, pending] = useActionState(sendBooking, initial);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  // Past dates can't be picked. Set in the browser, so the page itself can be
  // built ahead of time; the server checks the date again.
  useEffect(() => {
    if (dateRef.current) {
      dateRef.current.min = new Intl.DateTimeFormat("en-CA").format(new Date());
    }
  }, [state]);

  // After a failed send, move focus to the first field that needs fixing
  // (or the form-level message); after success, to the thank-you note.
  useEffect(() => {
    if (state.status === "success") {
      statusRef.current?.focus();
    } else if (state.status === "error") {
      const first = ORDER.find((f) => state.errors?.[f]);
      const target = first
        ? formRef.current?.querySelector(`[name="${first}"]`)
        : formRef.current?.querySelector("[data-form-error]");
      if (target instanceof HTMLElement) target.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="ds-card p-8">
        <p className="text-lg font-semibold">Thanks, your booking request is in.</p>
        <p className="mt-2 text-muted">
          It isn&apos;t confirmed yet. We&apos;ll contact you about the date and price.
        </p>
      </div>
    );
  }

  const fieldProps = (name: Field) => {
    const error = state.errors?.[name];
    return {
      id: `booking-${name}`,
      name,
      defaultValue: state.values?.[name],
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `booking-${name}-error` : undefined,
      className: "ds-input",
    };
  };

  const errorText = (name: Field) =>
    state.errors?.[name] ? (
      <span id={`booking-${name}-error`} className="ds-field-error">
        {state.errors[name]}
      </span>
    ) : null;

  const optional = <span className="text-muted">(optional)</span>;
  const row = "flex flex-col gap-1.5 text-sm";

  return (
    <form ref={formRef} action={formAction} noValidate className="flex flex-col gap-5">
      <p className="text-sm text-muted">
        All fields are required unless marked optional. We&apos;ll contact you to confirm the date and price.
      </p>

      {/* The services as cards to pick from. */}
      <fieldset
        aria-describedby={state.errors?.service ? "booking-service-error" : undefined}
        className="flex flex-col gap-2 text-sm"
      >
        <legend className="mb-1.5">What would you like to book?</legend>
        {SERVICES.map((s) => (
          <label
            // The key redraws the card after a failed send, keeping the choice.
            key={`${s.id}-${state.values?.service ?? ""}`}
            className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3 transition-colors hover:border-accent has-checked:border-accent has-checked:ring-1 has-checked:ring-accent"
          >
            <input
              type="radio"
              name="service"
              value={s.id}
              defaultChecked={state.values?.service === s.id}
              required
              className="mt-1 size-4 shrink-0 accent-accent"
            />
            <span>
              <span className="block text-base font-semibold">{s.name}</span>
              <span className="block text-muted">{s.blurb}</span>
            </span>
          </label>
        ))}
        {errorText("service")}
      </fieldset>

      <div className={row}>
        <label htmlFor="booking-name">Your name</label>
        <input {...fieldProps("name")} required maxLength={100} autoComplete="name" />
        {errorText("name")}
      </div>

      <div className={row}>
        <label htmlFor="booking-email">Your email ID</label>
        <input
          {...fieldProps("email")}
          type="email"
          inputMode="email"
          required
          maxLength={200}
          autoComplete="email"
          placeholder="yourname@example.com"
        />
        {errorText("email")}
      </div>

      <div className={row}>
        <label htmlFor="booking-phone">Your contact no.</label>
        <input
          {...fieldProps("phone")}
          type="tel"
          inputMode="tel"
          required
          maxLength={20}
          autoComplete="tel"
          placeholder="+91 XXXXX XXXXX"
        />
        {errorText("phone")}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className={row}>
          <label htmlFor="booking-date">Preferred date {optional}</label>
          <input {...fieldProps("date")} ref={dateRef} type="date" />
          {errorText("date")}
        </div>
        <div className={row}>
          <label htmlFor="booking-budget">Your budget {optional}</label>
          <input {...fieldProps("budget")} maxLength={100} placeholder="₹ amount" />
          {errorText("budget")}
        </div>
      </div>

      <div className={row}>
        <label htmlFor="booking-message">Details {optional}</label>
        <textarea
          {...fieldProps("message")}
          maxLength={3000}
          rows={4}
          placeholder="Timing, number of people, type of event, or links to your work."
        />
        {errorText("message")}
      </div>

      {/* Spam trap: hidden from people, often filled in by bots. */}
      <div aria-hidden className="hidden">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {state.formError && (
        <p data-form-error tabIndex={-1} role="alert" className="ds-field-error">
          {state.formError}
        </p>
      )}

      <button type="submit" disabled={pending} className="self-start ds-btn-primary cursor-pointer">
        {pending ? "Sending…" : "Send booking request"}
      </button>
    </form>
  );
}
