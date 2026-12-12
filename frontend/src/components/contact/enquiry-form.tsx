"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/bits";
import { whatsappLink } from "@/lib/site";
import type { Lang } from "@/lib/i18n";

const INTERESTS = {
  en: ["Membership", "Mentoring", "Investing", "Volunteering", "Seervi Business Expo", "Starting a chapter", "Something else"],
  hi: ["सदस्यता", "मेंटरिंग", "निवेश", "स्वयंसेवा", "सीरवी बिज़नेस एक्सपो", "चैप्टर शुरू करना", "कुछ और"],
};

/**
 * No backend yet: the form writes a WhatsApp message and opens it, so nothing
 * is lost and the team replies in the chat. Swap for the API later.
 */
export function EnquiryForm({ lang = "en" }: { lang?: Lang }) {
  const t = (en: string, hi: string) => (lang === "hi" ? hi : en);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const town = String(data.get("town") || "").trim();
    const interest = String(data.get("interest") || "");
    const message = String(data.get("message") || "").trim();

    const next: Record<string, string> = {};
    if (!name) next.name = t("Enter your name so the team knows who is writing.", "अपना नाम लिखें, ताकि टीम जान सके कि कौन लिख रहा है।");
    if (!town) next.town = t("Enter your town or city.", "अपना शहर या कस्बा लिखें।");
    setErrors(next);
    if (Object.keys(next).length) return;

    const text = [
      t("Namaste SITEO team,", "नमस्ते SITEO टीम,"),
      `${t("Name", "नाम")}: ${name}`,
      `${t("Town", "शहर")}: ${town}`,
      `${t("Interested in", "रुचि")}: ${interest}`,
      message && `${t("Message", "संदेश")}: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(text), "_blank", "noopener");
  }

  const field = "mt-2 block w-full rounded-[var(--radius-sm)] border border-line bg-white px-4 py-3.5 text-base text-ink outline-none transition-[border-color,box-shadow] focus:border-[var(--blue)] focus:shadow-[0_0_0_3px_var(--blue-50)]";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-medium">
          {t("Your name", "आपका नाम")}
          <input name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} />
          {errors.name && <span id="err-name" className="mt-2 block text-sm text-[var(--pink-ink)]">{errors.name}</span>}
        </label>
        <label className="block font-medium">
          {t("Town or city", "शहर या कस्बा")}
          <input name="town" autoComplete="address-level2" className={field} aria-invalid={!!errors.town} aria-describedby={errors.town ? "err-town" : undefined} />
          {errors.town && <span id="err-town" className="mt-2 block text-sm text-[var(--pink-ink)]">{errors.town}</span>}
        </label>
      </div>
      <label className="block font-medium">
        {t("I am interested in", "मेरी रुचि है")}
        <select name="interest" className={field} defaultValue={INTERESTS[lang][0]}>
          {INTERESTS[lang].map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </label>
      <label className="block font-medium">
        {t("Message", "संदेश")} <span className="font-normal text-ink-3">{t("(optional)", "(वैकल्पिक)")}</span>
        <textarea name="message" rows={4} className={field} />
      </label>
      <div>
        <button type="submit" className="btn btn-wa">
          <WhatsAppIcon /> {t("Send on WhatsApp", "व्हाट्सऐप पर भेजें")}
        </button>
        <p className="t-small mt-3">
          {t(
            "This opens WhatsApp with your message filled in. Nothing is sent until you press send there.",
            "इससे व्हाट्सऐप में आपका संदेश भरा हुआ खुलेगा। जब तक आप वहाँ भेजें नहीं दबाते, कुछ नहीं भेजा जाएगा।",
          )}
        </p>
      </div>
    </form>
  );
}
