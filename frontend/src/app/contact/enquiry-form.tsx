"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/bits";
import { whatsappLink } from "@/lib/site";

const INTERESTS = ["Membership", "Mentoring", "Investing", "Volunteering", "Seervi Business Expo", "Starting a chapter", "Something else"];

/**
 * No backend yet: the form writes a WhatsApp message and opens it, so nothing
 * is lost and the team replies in the chat. Swap for the API later.
 */
export function EnquiryForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const town = String(data.get("town") || "").trim();
    const interest = String(data.get("interest") || "");
    const message = String(data.get("message") || "").trim();

    const next: Record<string, string> = {};
    if (!name) next.name = "Enter your name so the team knows who is writing.";
    if (!town) next.town = "Enter your town or city.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const text = [`Namaste SITEO team,`, `Name: ${name}`, `Town: ${town}`, `Interested in: ${interest}`, message && `Message: ${message}`]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(text), "_blank", "noopener");
  }

  const field = "mt-2 block w-full rounded-[var(--radius-sm)] border border-line bg-white px-4 py-3.5 text-base text-ink outline-none transition-[border-color,box-shadow] focus:border-[var(--blue)] focus:shadow-[0_0_0_3px_var(--blue-50)]";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-medium">
          Your name
          <input name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} />
          {errors.name && <span id="err-name" className="mt-2 block text-sm text-[var(--pink-ink)]">{errors.name}</span>}
        </label>
        <label className="block font-medium">
          Town or city
          <input name="town" autoComplete="address-level2" className={field} aria-invalid={!!errors.town} aria-describedby={errors.town ? "err-town" : undefined} />
          {errors.town && <span id="err-town" className="mt-2 block text-sm text-[var(--pink-ink)]">{errors.town}</span>}
        </label>
      </div>
      <label className="block font-medium">
        I am interested in
        <select name="interest" className={field} defaultValue="Membership">
          {INTERESTS.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </label>
      <label className="block font-medium">
        Message <span className="font-normal text-ink-3">(optional)</span>
        <textarea name="message" rows={4} className={field} />
      </label>
      <div>
        <button type="submit" className="btn btn-wa">
          <WhatsAppIcon /> Send on WhatsApp
        </button>
        <p className="t-small mt-3">This opens WhatsApp with your message filled in. Nothing is sent until you press send there.</p>
      </div>
    </form>
  );
}
