import Link from "next/link";
import clsx from "clsx";
import { Photo } from "@/components/ui/photo";
import { Decor } from "@/components/ui/decor";
import { Arrow, JoinBand, PageHero, SectionHead } from "@/components/ui/bits";
import { SITE } from "@/lib/site";
import { getContent, lp, tr, type Lang } from "@/lib/i18n";

export function AboutPage({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const { VALUES } = getContent(lang);

  const story = [
    {
      when: t("27 June 2026", "27 जून 2026"),
      tone: "orange",
      title: t("Seervi Business Expo opens in Tumkur", "तुमकुर में सीरवी बिज़नेस एक्सपो की शुरुआत"),
      text: t(
        "Manufacturers, traders, startups and families from across the community meet for two days of business.",
        "समाज भर के निर्माता, व्यापारी, स्टार्टअप और परिवार दो दिन के व्यापार के लिए एक जगह मिलते हैं।",
      ),
    },
    {
      when: t("28 June 2026", "28 जून 2026"),
      tone: "pink",
      title: t("SITEO and Seervi Capital are launched", "SITEO और सीरवी कैपिटल की शुरुआत"),
      text: t(
        "The expo's business sessions introduce SITEO as the permanent organisation, and Seervi Capital as its proposed financial arm.",
        "एक्सपो के बिज़नेस सत्रों में SITEO को स्थायी संगठन के रूप में, और सीरवी कैपिटल को उसकी प्रस्तावित वित्तीय शाखा के रूप में प्रस्तुत किया जाता है।",
      ),
    },
    {
      when: t("2026 to 2031", "2026 से 2031"),
      tone: "blue",
      title: t("The Vision Document sets the plan", "विज़न डॉक्यूमेंट से योजना तय"),
      text: t("Ten pillars of work and goals for five years, from scholarships to women leaders.", "काम के दस स्तंभ और पाँच वर्षों के लक्ष्य, छात्रवृत्ति से लेकर महिला लीडर तक।"),
    },
    {
      when: t("Next", "आगे"),
      tone: "teal",
      title: t("Kutumb, events and chapters", "कुटुंब, कार्यक्रम और चैप्टर"),
      text: t(
        "A digital family register, event registration online, and SITEO chapters growing across India and abroad.",
        "एक डिजिटल पारिवारिक रजिस्टर, ऑनलाइन कार्यक्रम पंजीकरण, और भारत व विदेश में बढ़ते SITEO चैप्टर।",
      ),
    },
  ] as const;

  const mission =
    lang === "hi"
      ? [
          "युवाओं को व्यापार, उद्योग और रोज़गार से जोड़ना।",
          "अच्छी शिक्षा और व्यावहारिक कौशल को बढ़ावा देना।",
          "महिलाओं, किसानों और वरिष्ठ नागरिकों को सशक्त बनाना।",
          "एकता, सहयोग और विश्वास का नेटवर्क बनाना।",
        ]
      : [
          "Connect young people with business, industry and jobs.",
          "Promote good education and practical skills.",
          "Empower women, farmers and senior citizens.",
          "Build a network of unity, cooperation and trust.",
        ];

  return (
    <>
      <PageHero
        tone="pink"
        title={t("A permanent home for the Seervi community's work", "सीरवी समाज के काम का एक स्थायी घर")}
        lead={t(
          `${SITE.fullName} (SITEO) is an initiative of the Seervi Samaj, for education, enterprise and community. It is run by and for Seervi families, in India and worldwide.`,
          `${SITE.fullNameHi} (SITEO) सीरवी समाज की एक पहल है, शिक्षा, उद्यम और समुदाय के लिए। इसे भारत और दुनिया भर के सीरवी परिवार, अपने ही लिए चलाते हैं।`,
        )}
      />

      <section className="pb-24 md:pb-32">
        <div className="wrap grid gap-3 md:grid-cols-12">
          <Photo id="about-community" priority className="aspect-[4/3] md:col-span-8 md:aspect-auto md:min-h-[520px]" />
          <Photo id="about-youth" className="aspect-[4/3] md:col-span-4 md:aspect-auto" />
        </div>
      </section>

      {/* Vision + mission */}
      <section className="section bg-soft" aria-labelledby="vision-title">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="vision-title" className="t-h2" data-reveal>{t("Our vision", "हमारा विज़न")}</h2>
            <p className="mt-6 text-[clamp(1.25rem,2vw,1.6rem)] leading-snug text-ink" data-reveal>
              {t(
                "To build SITEO into a global platform for education, trade, employment, women's empowerment and social service, guiding the Seervi community toward self-reliance, dignity and lasting prosperity.",
                "SITEO को शिक्षा, व्यापार, रोज़गार, महिला सशक्तिकरण और समाज सेवा का एक वैश्विक मंच बनाना, जो सीरवी समाज को आत्मनिर्भरता, सम्मान और स्थायी समृद्धि की ओर ले जाए।",
              )}
            </p>
          </div>
          <div>
            <h2 className="t-h2" data-reveal>{t("Our mission", "हमारा मिशन")}</h2>
            <ul className="mt-6 grid gap-4">
              {mission.map((m, i) => (
                <li key={m} className="flex gap-4 text-lg" data-reveal>
                  <span className={clsx("tone-dot mt-2", ["tone-pink", "tone-blue", "tone-orange", "tone-teal"][i])} />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" aria-labelledby="values-title">
        <div className="wrap">
          <SectionHead title={<span id="values-title">{t("Three values behind every project", "हर परियोजना के पीछे तीन मूल्य")}</span>} />
          <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16">
            {VALUES.map((v) => (
              <li key={v.en} className={clsx("card p-8", `tone-${v.tone}`)} data-reveal>
                <span lang="hi" className="hi block text-4xl font-semibold text-[var(--tone-ink)]">{v.hi}</span>
                <h3 className="t-h3 mt-4">{v.en}</h3>
                <p className="mt-3 text-ink-2">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Story */}
      <section className="section relative overflow-hidden bg-soft !pb-[clamp(8rem,14vw,16rem)]" aria-labelledby="story-title">
        <Decor id="decor-caravan" strength={0.5} fade="top" className="inset-x-0 bottom-0 aspect-[5/1] w-full" />
        <div className="wrap relative z-[1]">
          <SectionHead
            title={<span id="story-title">{t("From one expo to an organisation", "एक एक्सपो से एक संगठन तक")}</span>}
            lead={t(
              "SITEO did not start on paper. It started in a hall full of people who wanted the work to continue after the expo ended.",
              "SITEO काग़ज़ पर शुरू नहीं हुआ। इसकी शुरुआत लोगों से भरे एक हॉल में हुई, जहाँ सब चाहते थे कि एक्सपो खत्म होने के बाद भी यह काम चलता रहे।",
            )}
          />
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {story.map((s) => (
              <li key={s.title} className={clsx("relative rounded-[var(--radius)] bg-white p-7", `tone-${s.tone}`)} data-reveal>
                <span className="block h-1.5 w-full bg-[var(--tone)]" />
                <p className="mt-6 text-sm font-semibold text-[var(--tone-ink)]">{s.when}</p>
                <h3 className="t-h3 mt-2">{s.title}</h3>
                <p className="mt-3 text-ink-2">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Community */}
      <section className="section" aria-labelledby="community-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead
              title={<span id="community-title">{t("Built on the Bader in every town", "हर शहर के बडेर पर आधारित")}</span>}
              lead={t(
                "The Seervi community is organised in local Baders, each led by an Adhyaksh and a Sachiv. SITEO works through them, so help reaches families where they live.",
                "सीरवी समाज स्थानीय बडेरों में संगठित है, और हर बडेर का नेतृत्व एक अध्यक्ष और एक सचिव करते हैं। SITEO उन्हीं के ज़रिए काम करता है, ताकि मदद परिवारों तक उनके अपने शहर में पहुँचे।",
              )}
            />
            <p className="t-body mt-6" data-reveal>
              {t(
                "SITEO is expanding across India and globally. If your town or city would like a SITEO chapter, write to the team.",
                "SITEO पूरे भारत और दुनिया में फैल रहा है। अगर आपका शहर SITEO चैप्टर शुरू करना चाहता है, तो टीम को लिखें।",
              )}
            </p>
            <div className="mt-8" data-reveal>
              <Link href={lp(lang, "/contact")} className="btn btn-primary">{t("Start a chapter", "चैप्टर शुरू करें")} <Arrow /></Link>
            </div>
          </div>
          <Photo id="join-volunteers" className="aspect-[4/3] lg:col-span-6" />
        </div>
      </section>

      <JoinBand lang={lang} soft />
    </>
  );
}
