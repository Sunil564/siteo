import clsx from "clsx";
import { JoinBand, PageHero } from "@/components/ui/bits";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { CONTACT, whatsappLink } from "@/lib/site";
import { tr, type Lang } from "@/lib/i18n";

export function ContactPage({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const channels = [
    { label: t("WhatsApp", "व्हाट्सऐप"), value: CONTACT.phoneDisplay, href: whatsappLink(t("Namaste SITEO team,", "नमस्ते SITEO टीम,")), tone: "teal", external: true },
    { label: t("Phone", "फ़ोन"), value: CONTACT.phoneDisplay, href: CONTACT.phoneHref, tone: "blue", external: false },
    { label: t("Email", "ईमेल"), value: CONTACT.email, href: `mailto:${CONTACT.email}`, tone: "pink", external: false },
    { label: t("Instagram", "इंस्टाग्राम"), value: `@${CONTACT.instagram}`, href: CONTACT.instagramHref, tone: "orange", external: true },
  ] as const;

  return (
    <>
      <PageHero
        tone="teal"
        title={t("Join SITEO or talk to the team", "SITEO से जुड़ें या टीम से बात करें")}
        lead={t(
          "Tell us who you are and how you would like to take part. The team answers on WhatsApp, usually within a few days.",
          "हमें बताएँ कि आप कौन हैं और कैसे जुड़ना चाहते हैं। टीम व्हाट्सऐप पर, आमतौर पर कुछ ही दिनों में जवाब देती है।",
        )}
      />

      <section className="pb-24 md:pb-32" aria-label={t("Enquiry", "पूछताछ")}>
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="card p-6 md:p-10">
              <h2 className="t-h3">{t("Send an enquiry", "पूछताछ भेजें")}</h2>
              <div className="mt-6">
                <EnquiryForm lang={lang} />
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <h2 className="t-h3">{t("Other ways to reach us", "हम तक पहुँचने के और तरीके")}</h2>
            <ul className="mt-6 grid gap-3">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener" } : {})}
                    className={clsx("card flex items-center gap-5 p-5", `tone-${c.tone}`)}
                  >
                    <span className="block h-10 w-1.5 flex-none bg-[var(--tone)]" />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-ink-3">{c.label}</span>
                      <span className="block break-words text-lg font-semibold">{c.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="t-small mt-6">{t(`SITEO, ${CONTACT.region}.`, "SITEO, कर्नाटक, भारत।")}</p>
          </div>
        </div>
      </section>

      <div className="bg-soft">
        <JoinBand lang={lang} />
      </div>
    </>
  );
}
