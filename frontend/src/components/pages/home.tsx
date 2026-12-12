import Link from "next/link";
import clsx from "clsx";
import { Photo } from "@/components/ui/photo";
import { Decor } from "@/components/ui/decor";
import { HeroSlider } from "@/components/home/hero-slider";
import { Arrow, FiveWords, JoinBand, SectionHead } from "@/components/ui/bits";
import { AreasAccordion } from "@/components/home/areas-accordion";
import { FlagshipProjects } from "@/components/home/flagship-projects";
import { SITE } from "@/lib/site";
import { getContent, lp, tr, type Lang } from "@/lib/i18n";

export function HomePage({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const { ARMS, EXPO, GOALS, POSTS, formatDate } = getContent(lang);
  return (
    <>
      {/* ---------- Hero: two full-screen slides ---------- */}
      <HeroSlider lang={lang} />

      {/* ---------- Motto + five words ----------
          Wrapped in a div React owns: GSAP pins the section by wrapping it in a
          pin-spacer, and React must never be asked to remove a node it no longer parents. */}
      <div>
      <section className="section relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-soft !py-[calc(var(--header-h)+1.5rem)] lg:!py-[calc(var(--header-h)+2rem)]" aria-labelledby="motto-title">
        <Decor id="decor-stepwell" strength={0.4} fade="top" className="bottom-[clamp(5rem,9vw,9rem)] right-[-2%] hidden aspect-[5/4] w-[min(52rem,46%)] lg:block" />
        <div className="wrap relative z-[1]">
          <div className="max-w-[46rem]">
            <h2 id="motto-title" className="t-h2" data-reveal>
              {t("Five words SITEO works by", "पाँच शब्द, जिन पर SITEO चलता है")}
            </h2>
            <p lang="hi" className="hi mt-6 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-tight text-ink" data-reveal>
              {SITE.mottoHi}
            </p>
            <p className="t-lead mt-6" data-reveal>
              {t(`${SITE.mottoEn} Each colour in the SITEO logo stands for one of them.`, "SITEO लोगो का हर रंग इनमें से एक शब्द का प्रतीक है।")}
            </p>
          </div>
          <div className="mt-8 md:mt-12">
            <FiveWords />
          </div>
        </div>
      </section>
      </div>

      {/* ---------- What SITEO does ---------- */}
      <section className="section relative overflow-hidden" aria-labelledby="areas-title">
        <Decor id="decor-banyan" strength={0.2} fade="radial" className="-bottom-[10%] -left-[10%] hidden aspect-square w-[min(56rem,48%)] lg:block" />
        <div className="wrap relative z-[1]">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)]">
                <SectionHead
                  title={<span id="areas-title">{t("What SITEO does", "SITEO क्या करता है")}</span>}
                  lead={t(
                    "Three areas of work, run by members of the community for the community. SITEO started in 2026, so most of it is still being planned. Open each one to see where it stands.",
                    "काम के तीन क्षेत्र, समाज के सदस्यों द्वारा समाज के लिए। SITEO की शुरुआत 2026 में हुई है, इसलिए ज़्यादातर काम की योजना अभी बन रही है। हर क्षेत्र खोलकर देखें कि वह अभी किस स्थिति में है।",
                  )}
                />
                <Link href={lp(lang, "/what-we-do")} className="btn btn-ghost mt-8" data-reveal>
                  {t("See all ten pillars", "सभी दस स्तंभ देखें")} <Arrow />
                </Link>
              </div>
            </div>
            <AreasAccordion lang={lang} />
          </div>
          {/* phones: the banyan shown whole beneath the cards */}
          <Decor id="decor-banyan" strength={0.45} fade="radial" className="!relative mx-auto -mb-6 mt-6 block aspect-square w-[min(26rem,92%)] lg:!hidden" />
        </div>
      </section>

      {/* ---------- Expo 2026 ---------- */}
      <section className="section relative overflow-hidden bg-soft md:!pt-[clamp(8rem,13vw,15rem)]" aria-labelledby="expo-title">
        <Decor id="decor-toran" tile strength={0.5} className="inset-x-0 top-0 hidden h-[clamp(4.5rem,7vw,8rem)] md:block" />
        <div className="wrap relative z-[1]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <SectionHead
              className="lg:col-span-7"
              tone="orange"
              title={<span id="expo-title">{t("Seervi Business Expo 2026 in Tumkur", "तुमकुर में सीरवी बिज़नेस एक्सपो 2026")}</span>}
              lead={t(
                `${EXPO.dates} at ${EXPO.venue.split(",")[0]}. Two days of stalls, deals and business sessions. ${EXPO.credit}`,
                `${EXPO.dates}, ${EXPO.venue.split(",")[0]} में। दो दिन स्टॉल, सौदे और बिज़नेस सत्र। ${EXPO.credit}`,
              )}
            />
            <div className="lg:col-span-5 lg:justify-self-end" data-reveal>
              <Link href={lp(lang, "/expo-2026")} className="btn btn-primary">
                {t("See the expo highlights", "एक्सपो की झलकियाँ देखें")} <Arrow />
              </Link>
            </div>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-3 md:mt-16 lg:grid-cols-4">
            {EXPO.stats.map((s) => (
              <li key={s.label} className={clsx("rounded-[var(--radius)] bg-white p-6 md:p-8", `tone-${s.tone}`)} data-reveal>
                <span className="t-num block text-[clamp(2.4rem,4.2vw,3.6rem)] text-[var(--tone-ink)]" data-count={s.value} data-suffix={s.suffix}>
                  {s.value.toLocaleString("en-IN")}
                  {s.suffix}
                </span>
                <span className="mt-3 block font-medium text-ink-2">{s.label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-3 grid gap-3 md:grid-cols-12">
            <Photo id="expo-stage" className="aspect-[4/3] md:col-span-7 md:aspect-auto md:min-h-[440px]" />
            <div className="grid grid-cols-2 gap-3 md:col-span-5 md:grid-cols-1">
              <Photo id="expo-drone" className="aspect-[4/3] md:aspect-auto md:min-h-[214px]" />
              <Photo id="expo-stalls" className="aspect-[4/3] md:aspect-auto md:min-h-[214px]" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- How SITEO is organised ---------- */}
      <section className="section" aria-labelledby="arms-title">
        <div className="wrap">
          <SectionHead
            title={<span id="arms-title">{t("Four arms, one organisation", "चार शाखाएँ, एक संगठन")}</span>}
            lead={t(
              "SITEO is proposed as a not-for-profit Section 8 company. Its work is split into four arms, each with its own team.",
              "SITEO को एक गैर-लाभकारी सेक्शन 8 कंपनी के रूप में प्रस्तावित किया गया है। इसका काम चार शाखाओं में बँटा है, और हर शाखा की अपनी टीम है।",
            )}
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {ARMS.map((a) => (
              <li key={a.name} data-reveal className={clsx("card flex flex-col p-7", `tone-${a.tone}`)}>
                <span className={clsx("flex size-12 items-center justify-center bg-[var(--tone)] on-tone text-xl font-semibold", lang === "hi" ? "hi" : "font-logo")}>
                  {a.name.charAt(0)}
                </span>
                <h3 className="t-h3 mt-7">{a.name}</h3>
                <p className="mt-3 text-ink-2">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Flagship projects ---------- */}
      <section className="section bg-soft" aria-labelledby="projects-title">
        <div className="wrap relative">
          <SectionHead
            tone="blue"
            title={<span id="projects-title">{t("Two flagship projects", "दो प्रमुख परियोजनाएँ")}</span>}
            lead={t("The first two buildings SITEO plans to put up for the community.", "वे पहले दो भवन, जिन्हें SITEO समाज के लिए बनाने की योजना बना रहा है।")}
          />
          <div className="mt-12 lg:mt-16">
            <FlagshipProjects lang={lang} />
          </div>
        </div>
      </section>

      {/* ---------- Goals 2031 ---------- */}
      <section className="section relative overflow-hidden !pb-[clamp(9rem,16vw,18rem)]" aria-labelledby="goals-title">
        <Decor id="decor-horizon" strength={0.55} fade="top" className="inset-x-0 bottom-0 aspect-[5/1] w-full" />
        <div className="wrap relative z-[1]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <SectionHead
              className="lg:col-span-7"
              title={<span id="goals-title">{t("Goals for 2031", "2031 के लक्ष्य")}</span>}
              lead={t(
                "What the Vision Document 2026 to 2031 commits SITEO to reach in five years.",
                "विज़न डॉक्यूमेंट 2026 से 2031 के अनुसार, पाँच वर्षों में SITEO इन लक्ष्यों तक पहुँचना चाहता है।",
              )}
            />
          </div>
          <ul className="mt-12 grid grid-cols-2 border-t border-line md:grid-cols-3 lg:mt-16">
            {GOALS.map((g) => (
              <li key={g.label} className={clsx("border-b border-line py-8 pr-4 md:py-10", `tone-${g.tone}`)} data-reveal>
                <span className="tone-dot !h-3 !w-3" />
                <span className="t-num mt-5 block text-[clamp(2.4rem,5.5vw,4.6rem)]" data-count={g.value} data-suffix={g.suffix}>
                  {g.value.toLocaleString("en-IN")}
                  {g.suffix}
                </span>
                <span className="mt-2 block text-lg font-medium text-ink-2">{g.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- News ---------- */}
      <section className="section-tight bg-soft" aria-labelledby="news-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="news-title" className="t-h2" data-reveal>
              {t("Latest news", "ताज़ा समाचार")}
            </h2>
            <Link href={lp(lang, "/news")} className="link text-lg" data-reveal>
              {t("All news", "सभी समाचार")}
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {POSTS.map((p) => (
              <li key={p.slug} data-reveal>
                <Link href={lp(lang, `/news/${p.slug}`)} className={clsx("card flex h-full flex-col p-7", `tone-${p.tone}`)}>
                  <span className="flex items-center gap-3 text-sm font-semibold text-[var(--tone-ink)]">
                    <span className="tone-dot !h-2.5 !w-2.5" />
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                  </span>
                  <h3 className="t-h3 mt-4">{p.title}</h3>
                  <p className="mt-3 text-ink-2">{p.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JoinBand lang={lang} />
    </>
  );
}
