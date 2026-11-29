"use server";

import { emailContactMessage } from "@/lib/mail";
import { SERVICES } from "@/lib/services";
import { supabase } from "@/lib/supabase";

export type Field = "service" | "name" | "email" | "phone" | "date" | "budget" | "message";

export type BookingState = {
  status: "idle" | "success" | "error";
  /** One message per field that needs fixing, shown under that field. */
  errors?: Partial<Record<Field, string>>;
  formError?: string;
  /** What was typed, so the form can show it again after an error. */
  values?: Record<Field, string>;
};

/** Today's date at the studio, as YYYY-MM-DD. */
const todayInIndia = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

export async function sendBooking(_prev: BookingState, formData: FormData): Promise<BookingState> {
  // Hidden field that people never see; bots that fill it are ignored.
  if (String(formData.get("company") ?? "").trim() !== "") {
    return { status: "success" };
  }

  const read = (name: Field) => String(formData.get(name) ?? "").trim();
  const values = {
    service: read("service"),
    name: read("name"),
    email: read("email"),
    phone: read("phone"),
    date: read("date"),
    budget: read("budget"),
    message: read("message"),
  };

  const errors: BookingState["errors"] = {};
  const service = SERVICES.find((s) => s.id === values.service);
  if (!service) errors.service = "Choose what you'd like to book.";
  if (!values.name) errors.name = "Enter your name.";
  else if (values.name.length > 100) errors.name = "Keep your name under 100 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || values.email.length > 200)
    errors.email = "Enter an email address like yourname@example.com.";
  // Needed for a booking: digits with spaces, +, -, (), and 7 to 15 digits.
  const digits = values.phone.replace(/\D/g, "").length;
  if (!/^[+\d][\d\s()-]*$/.test(values.phone) || digits < 7 || digits > 15)
    errors.phone = "Enter a phone number like +91 XXXXX XXXXX.";
  if (values.date && (!/^\d{4}-\d{2}-\d{2}$/.test(values.date) || values.date < todayInIndia()))
    errors.date = "Choose today or a later date, or leave it empty.";
  if (values.budget.length > 100) errors.budget = "Keep your budget under 100 characters.";
  if (values.message.length > 3000) errors.message = "Keep the details under 3,000 characters.";

  if (!service || Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  const details = [
    `Service: ${service.name}`,
    `Preferred date: ${values.date || "not given"}`,
    `Budget: ${values.budget.replace(/[\r\n]+/g, " ") || "not given"}`,
  ];
  const message = values.message || "No other details given.";

  // Kept and emailed the same way as contact-form messages.
  const [{ error }, emailed] = await Promise.all([
    supabase.from("contact_messages").insert({
      name: values.name,
      email: values.email,
      message: [`BOOKING REQUEST`, ...details, `Contact no.: ${values.phone}`, "", message].join("\n"),
    }),
    emailContactMessage(
      { name: values.name, email: values.email, phone: values.phone, message },
      { subject: `Booking request: ${service.name}`, details, form: "booking form" },
    ),
  ]);

  if (error) console.error("sendBooking:", error.message);
  if (error && !emailed) {
    return {
      status: "error",
      formError: "Your request couldn't be sent. Please try again, or message us on WhatsApp.",
      values,
    };
  }
  return { status: "success" };
}
