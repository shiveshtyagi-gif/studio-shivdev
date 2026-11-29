"use client";

import { useActionState, useEffect, useRef } from "react";
import { SERVICES } from "@/lib/services";
import { sendBooking, type BookingState, type Field } from "./booking-actions";

const initial: BookingState = { status: "idle" };
const ORDER: Field[] = ["service", "name", "email", "phone", "date", "message"];

/** `preselect` is a service id to start with, or "" for none. */
export function BookingForm({ preselect = "" }: { preselect?: string }) {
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

      <div className={row}>
        <label htmlFor="booking-service">What would you like to book?</label>
        {/* The key redraws the list after a failed send, keeping the choice. */}
        <select
          key={state.values?.service ?? preselect}
          {...fieldProps("service")}
          defaultValue={state.values?.service ?? preselect}
          required
        >
          <option value="" disabled>
            Choose a service
          </option>
          {SERVICES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        {errorText("service")}
      </div>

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

      {/* Side by side where each half is wide enough; stacked on phones, and
          between 768px and 1024px, where the form is only half the page. */}
      <div className="grid items-start gap-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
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

        {/* A half-width field also keeps the calendar by its icon: browsers
            open it from the field's left edge and don't let a page move it. */}
        <div className={row}>
          <label htmlFor="booking-date">Preferred date</label>
          <input {...fieldProps("date")} ref={dateRef} type="date" required />
          {errorText("date")}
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
