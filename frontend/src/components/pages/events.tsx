import Link from "next/link";
import clsx from "clsx";
import { Arrow, PageHero, WhatsAppIcon } from "@/components/ui/bits";
import { whatsappLink } from "@/lib/site";
import { getContent, lp, tr, type Lang } from "@/lib/i18n";

export function EventsPage({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const { EXPO } = getContent(lang);
  const kinds = [
    { name: t("Seervi Business Expo", "सीरवी बिज़नेस एक्सपो"), tone: "orange", text: t("The annual B2B expo for Seervi manufacturers, traders and startups.", "सीरवी निर्माताओं, व्यापारियों और स्टार्टअप के लिए वार्षिक B2B एक्सपो।") },
    { name: t("Business sessions", "बिज़नेस सत्र"), tone: "pink", text: t("Talks and roundtables with Seervi founders, investors and experts.", "सीरवी उद्यमियों, निवेशकों और विशेषज्ञों के साथ वार्ता और चर्चाएँ।") },
    { name: t("Skill workshops", "कौशल कार्यशालाएँ"), tone: "blue", text: t("Short practical courses for students and young professionals.", "विद्यार्थियों और युवा पेशेवरों के लिए छोटे व्यावहारिक कोर्स।") },
    { name: t("Community programmes", "सामुदायिक कार्यक्रम"), tone: "teal", text: t("Health camps, elders' gatherings and events with local Baders.", "स्वास्थ्य शिविर, बुज़ुर्गों के मिलन समारोह और स्थानीय बडेरों के साथ कार्यक्रम।") },
  ] as const;

  return (
    <>
      <PageHero
        tone="teal"
        title={t("SITEO events", "SITEO के कार्यक्रम")}
        lead={t(
          "New events are being planned for 2027. Online registration opens on this page soon. Until then, ask for updates on WhatsApp and you will hear first.",
          "2027 के लिए नए कार्यक्रमों की योजना बन रही है। ऑनलाइन पंजीकरण जल्द ही इसी पेज पर शुरू होगा। तब तक व्हाट्सऐप पर अपडेट माँगें, आपको सबसे पहले जानकारी मिलेगी।",
        )}
      >
        <a
          href={whatsappLink(t("Namaste, please send me updates about upcoming SITEO events.", "नमस्ते, कृपया मुझे SITEO के आने वाले कार्यक्रमों की जानकारी भेजें।"))}
          className="btn btn-wa"
          target="_blank"
          rel="noopener"
        >
          <WhatsAppIcon /> {t("Get event updates", "कार्यक्रमों की जानकारी पाएँ")}
        </a>
      </PageHero>

      <section className="pb-24 md:pb-32" aria-labelledby="kinds-title">
        <div className="wrap">
          <h2 id="kinds-title" className="t-h3" data-reveal>{t("What SITEO runs", "SITEO क्या आयोजित करता है")}</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {kinds.map((k) => (
              <li key={k.name} className={clsx("card flex flex-col p-7", `tone-${k.tone}`)} data-reveal>
                <span className="block h-1.5 w-10 bg-[var(--tone)]" />
                <h3 className="t-h3 mt-6">{k.name}</h3>
                <p className="mt-3 text-ink-2">{k.text}</p>
                <span className="mt-auto pt-6 text-sm font-semibold text-ink-3">{t("Registration opens soon", "पंजीकरण जल्द शुरू होगा")}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight bg-soft" aria-labelledby="past-title">
        <div className="wrap">
          <h2 id="past-title" className="t-h3" data-reveal>{t("Past events", "पिछले कार्यक्रम")}</h2>
          <Link href={lp(lang, "/expo-2026")} className="card tone-orange mt-6 grid gap-6 p-7 md:grid-cols-[auto_1fr_auto] md:items-center md:p-9" data-reveal>
            <span className="flex size-20 flex-col items-center justify-center on-tone bg-[var(--orange)]">
              <span className="t-num text-3xl">27</span>
              <span className="text-sm font-semibold">{t("June", "जून")}</span>
            </span>
            <span>
              <span className="t-h3 block">{EXPO.name}</span>
              <span className="mt-2 block text-ink-2">{EXPO.dates}, {EXPO.venue}</span>
            </span>
            <span className="inline-flex items-center gap-2 font-semibold">
              {t("See the highlights", "झलकियाँ देखें")} <Arrow />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
