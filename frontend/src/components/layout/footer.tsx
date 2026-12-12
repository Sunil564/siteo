"use client";

import Link from "next/link";
import { SiteoLogo } from "@/components/brand/logo";
import { Decor } from "@/components/ui/decor";
import { CONTACT, NAV, NAV_HI, SITE, whatsappLink } from "@/lib/site";
import { lp } from "@/lib/i18n";
import { useLang } from "@/lib/use-lang";

export function Footer() {
  const lang = useLang();
  const t = (en: string, hi: string) => (lang === "hi" ? hi : en);
  return (
    <footer className="bg-white">
      <div className="wrap grid gap-12 border-t border-line py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <SiteoLogo className="w-[150px]" />
          <p className="mt-6 max-w-sm text-ink-2">{t(`${SITE.fullName}. ${SITE.tagline}`, `${SITE.fullNameHi}। ${SITE.taglineHi}`)}</p>
          <p className="hi mt-5 text-lg text-ink">{SITE.mottoHi}</p>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-sm font-semibold text-ink-3">{t("Pages", "पेज")}</h2>
          <ul className="mt-4 grid gap-1">
            {[...NAV, { href: "/contact", label: "Contact" }].map((n) => (
              <li key={n.href}>
                <Link href={lp(lang, n.href)} className="link inline-flex min-h-[40px] items-center font-medium text-ink-2 hover:text-ink">
                  {lang === "hi" ? NAV_HI[n.href] ?? n.label : n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h2 className="text-sm font-semibold text-ink-3">{t("Get in touch", "संपर्क करें")}</h2>
          <ul className="mt-4 grid gap-1 text-ink-2">
            <li>
              <a href={whatsappLink(t("Namaste SITEO team,", "नमस्ते SITEO टीम,"))} className="link inline-flex min-h-[40px] items-center font-medium" target="_blank" rel="noopener">
                {t("WhatsApp", "व्हाट्सऐप")} {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={CONTACT.phoneHref} className="link inline-flex min-h-[40px] items-center font-medium">
                {t("Call", "कॉल करें")} {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="link inline-flex min-h-[40px] items-center break-all font-medium">
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={CONTACT.instagramHref} className="link inline-flex min-h-[40px] items-center font-medium" target="_blank" rel="noopener">
                {t("Instagram", "इंस्टाग्राम")} @{CONTACT.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-ink-3 md:flex-row md:items-center md:justify-between">
          <p>{t("Education, enterprise and community, for Seervi families everywhere.", "हर जगह के सीरवी परिवारों के लिए शिक्षा, उद्यम और समुदाय।")}</p>
          <p>
            © 2026 SITEO. {t("Website by", "वेबसाइट:")}{" "}
            <a href={SITE.builtByUrl} target="_blank" rel="noopener" className="link font-semibold text-ink-2 hover:text-ink">
              {SITE.builtBy}
            </a>
            .
          </p>
        </div>
      </div>

      {/* Town skyline closes every page, at 75% */}
      <Decor id="decor-skyline" strength={0.75} className="!relative block h-[clamp(6rem,20vw,24rem)] w-full" fit="cover" position="center bottom" />
    </footer>
  );
}
