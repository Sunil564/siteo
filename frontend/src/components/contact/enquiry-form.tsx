"use client";

import { useEffect, useState } from "react";
import { CONTACT } from "@/lib/site";
import { cleanPhone, EMAIL_RE, INTEREST_KEYS, INTERESTS, type InterestKey } from "@/lib/enquiry";
import type { Lang } from "@/lib/i18n";

/**
 * Sends the enquiry to /api/enquiries, where it is saved for the team's admin
 * portal (/admin). The team calls back on the number given.
 * A link like /contact?interest=mentor#enquiry picks the choice in advance.
 */
export function EnquiryForm({ lang = "en" }: { lang?: Lang }) {
  const t = (en: string, hi: string) => (lang === "hi" ? hi : en);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [interest, setInterest] = useState<InterestKey>("member");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed" | "limited">("idle");
  const [sentTo, setSentTo] = useState("");

  useEffect(() => {
    const k = new URLSearchParams(window.location.search).get("interest");
    if (k && Object.hasOwn(INTERESTS, k)) setInterest(k as InterestKey);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const name = (data.name || "").trim();
    const phone = (data.phone || "").trim();
    const town = (data.town || "").trim();
    const email = (data.email || "").trim();

    const next: Record<string, string> = {};
    if (!name) next.name = t("Enter your name so the team knows who is writing.", "अपना नाम लिखें, ताकि टीम जान सके कि कौन लिख रहा है।");
    if (!cleanPhone(phone)) next.phone = t("Enter a 10-digit mobile number the team can call.", "10 अंकों का मोबाइल नंबर लिखें, जिस पर टीम कॉल कर सके।");
    if (!town) next.town = t("Enter your town or city.", "अपना शहर या कस्बा लिखें।");
    if (email && !EMAIL_RE.test(email)) next.email = t("Check the email address, or leave it empty.", "ईमेल पता जाँचें, या इसे खाली छोड़ दें।");
    setErrors(next);
    if (Object.keys(next).length) return;

    setState("sending");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, interest, lang }),
      });
      if (res.status === 429) return setState("limited");
      if (!res.ok) throw new Error(String(res.status));
      setSentTo(phone);
      setState("sent");
      form.reset();
    } catch {
      setState("failed");
    }
  }

  if (state === "sent") {
    return (
      <div className="rounded-[var(--radius-sm)] border border-line bg-[var(--teal-50)] p-6" role="status">
        <p className="t-h3">{t("Thank you. Your enquiry has reached the team.", "धन्यवाद। आपकी पूछताछ टीम तक पहुँच गई है।")}</p>
        <p className="mt-3 text-ink-2">
          {t(`They will call you on ${sentTo}, usually within a few days.`, `टीम आपको ${sentTo} पर कॉल करेगी, आमतौर पर कुछ ही दिनों में।`)}
        </p>
        <button type="button" className="btn btn-ghost mt-6" onClick={() => setState("idle")}>
          {t("Send another enquiry", "एक और पूछताछ भेजें")}
        </button>
      </div>
    );
  }

  const field = "mt-2 block w-full rounded-[var(--radius-sm)] border border-line bg-white px-4 py-3.5 text-base text-ink outline-none transition-[border-color,box-shadow] focus:border-[var(--blue)] focus:shadow-[0_0_0_3px_var(--blue-50)]";
  const err = (k: string) =>
    errors[k] && (
      <span id={`err-${k}`} className="mt-2 block text-sm text-[var(--pink-ink)]">
        {errors[k]}
      </span>
    );
  const aria = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `err-${k}` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-medium">
          {t("Your name", "आपका नाम")}
          <input name="name" autoComplete="name" className={field} {...aria("name")} />
          {err("name")}
        </label>
        <label className="block font-medium">
          {t("Mobile number", "मोबाइल नंबर")}
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" className={field} {...aria("phone")} />
          {err("phone")}
        </label>
        <label className="block font-medium">
          {t("Town or city", "शहर या कस्बा")}
          <input name="town" autoComplete="address-level2" className={field} {...aria("town")} />
          {err("town")}
        </label>
        <label className="block font-medium">
          {t("Email", "ईमेल")} <span className="font-normal text-ink-3">{t("(optional)", "(वैकल्पिक)")}</span>
          <input name="email" type="email" autoComplete="email" className={field} {...aria("email")} />
          {err("email")}
        </label>
      </div>
      <label className="block font-medium">
        {t("I am interested in", "मेरी रुचि है")}
        <select name="interest" className={field} value={interest} onChange={(e) => setInterest(e.target.value as InterestKey)}>
          {INTEREST_KEYS.map((k) => (
            <option key={k} value={k}>
              {INTERESTS[k][lang]}
            </option>
          ))}
        </select>
      </label>
      <label className="block font-medium">
        {t("Message", "संदेश")} <span className="font-normal text-ink-3">{t("(optional)", "(वैकल्पिक)")}</span>
        <textarea name="message" rows={4} maxLength={2000} className={field} />
      </label>
      {/* hidden from people; bots fill it in */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-[-9999px] h-0 w-0 opacity-0" />
      <div>
        <button type="submit" className="btn btn-primary" disabled={state === "sending"}>
          {state === "sending" ? t("Sending…", "भेजा जा रहा है…") : t("Send enquiry", "पूछताछ भेजें")}
        </button>
        {state === "limited" ? (
          <p className="mt-3 text-sm text-[var(--pink-ink)]" role="alert">
            {t(
              `Several enquiries were just sent from this connection. Please wait 10 minutes, or call ${CONTACT.phoneDisplay}.`,
              `इस कनेक्शन से अभी कई पूछताछ भेजी गई हैं। कृपया 10 मिनट रुकें, या ${CONTACT.phoneDisplay} पर कॉल करें।`,
            )}
          </p>
        ) : state === "failed" ? (
          <p className="mt-3 text-sm text-[var(--pink-ink)]" role="alert">
            {t(
              `That did not go through. Please try again, or call ${CONTACT.phoneDisplay}.`,
              `यह नहीं भेजा जा सका। कृपया फिर से कोशिश करें, या ${CONTACT.phoneDisplay} पर कॉल करें।`,
            )}
          </p>
        ) : (
          <p className="t-small mt-3">
            {t("The team reads every enquiry and calls you back on the number you give.", "टीम हर पूछताछ पढ़ती है और आपके दिए नंबर पर कॉल करती है।")}
          </p>
        )}
      </div>
    </form>
  );
}
