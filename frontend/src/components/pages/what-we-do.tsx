import clsx from "clsx";
import { Photo } from "@/components/ui/photo";
import { JoinBand, PageHero, SectionHead } from "@/components/ui/bits";
import { FlagshipProjects } from "@/components/home/flagship-projects";
import { getContent, tr, type Lang } from "@/lib/i18n";

export function WhatWeDoPage({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const { ARMS, LONG_TERM, PILLARS } = getContent(lang);
  return (
    <>
      <PageHero
        tone="blue"
        title={t("Ten pillars of work for the Seervi community", "सीरवी समाज के लिए काम के दस स्तंभ")}
        lead={t(
          "From a child's school fees to an elder's care, SITEO's work covers every stage of life. Here is what each part does.",
          "बच्चे की स्कूल फ़ीस से लेकर बुज़ुर्गों की देखभाल तक, SITEO का काम जीवन के हर पड़ाव को छूता है। यहाँ देखें कि हर हिस्सा क्या करता है।",
        )}
      />

      <section className="pb-24 md:pb-32" aria-label={t("Pillars", "स्तंभ")}>
        <div className="wrap">
          <ol className="grid gap-px overflow-hidden rounded-[var(--radius)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {PILLARS.map((p, i) => (
              <li key={p.name} className={clsx("flex flex-col bg-white p-6 md:p-7", `tone-${p.tone}`)} data-reveal>
                <span className="flex items-center justify-between">
                  <span className="tone-dot !h-3 !w-3" />
                  <span className="t-small font-semibold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <h2 className="t-h3 mt-8">{p.name}</h2>
                <p className="mt-3 text-[0.975rem] text-ink-2">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-soft" aria-labelledby="skills-title">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 lg:col-span-6">
            <Photo id="work-skills" className="aspect-[3/4]" />
            <Photo id="work-women" className="mt-12 aspect-[3/4]" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionHead
              tone="teal"
              title={<span id="skills-title">{t("Skills and jobs inside the community", "समाज के भीतर कौशल और रोज़गार")}</span>}
              lead={t(
                "Seervi businesses need people, and Seervi young people need work. SITEO connects the two with skill courses, mentors and job leads shared through the network.",
                "सीरवी व्यवसायों को लोगों की ज़रूरत है, और सीरवी युवाओं को काम की। SITEO कौशल कोर्स, मेंटर और नेटवर्क में साझा होने वाले नौकरी के अवसरों से दोनों को जोड़ता है।",
              )}
            />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="arms-title">
        <div className="wrap">
          <SectionHead
            title={<span id="arms-title">{t("Four arms of SITEO", "SITEO की चार शाखाएँ")}</span>}
            lead={t(
              "SITEO is proposed as a not-for-profit Section 8 company. Each arm carries part of the work.",
              "SITEO को एक गैर-लाभकारी सेक्शन 8 कंपनी के रूप में प्रस्तावित किया गया है। हर शाखा काम का एक हिस्सा संभालती है।",
            )}
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16">
            {ARMS.map((a) => (
              <li key={a.name} className={clsx("card flex gap-6 p-7 md:p-9", `tone-${a.tone}`)} data-reveal>
                <span className={clsx("flex size-14 flex-none items-center justify-center bg-[var(--tone)] on-tone text-2xl font-semibold", lang === "hi" ? "hi" : "font-logo")}>
                  {a.name.charAt(0)}
                </span>
                <div>
                  <h3 className="t-h3">{a.name}</h3>
                  <p className="mt-3 text-ink-2">{a.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-[var(--radius)] bg-[var(--pink-50)] p-7 md:p-9" data-reveal>
            <h3 className="t-h3">{t("About Seervi Capital", "सीरवी कैपिटल के बारे में")}</h3>
            <p className="t-body mt-3 !max-w-3xl">
              {t(
                "Seervi Capital is the proposed financial and investment arm of SITEO. Its aim is to give community traders, entrepreneurs, young people and startups access to capital, guidance and investment, by putting the community's savings to work for its own growth. Details will be shared here once the structure is registered.",
                "सीरवी कैपिटल SITEO की प्रस्तावित वित्तीय और निवेश शाखा है। इसका लक्ष्य समाज की बचत को समाज की ही प्रगति में लगाकर, समाज के व्यापारियों, उद्यमियों, युवाओं और स्टार्टअप को पूँजी, मार्गदर्शन और निवेश तक पहुँच देना है। ढाँचा पंजीकृत होने के बाद पूरी जानकारी यहाँ दी जाएगी।",
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-soft" aria-labelledby="projects-title">
        <div className="wrap">
          <SectionHead tone="blue" title={<span id="projects-title">{t("Flagship projects", "प्रमुख परियोजनाएँ")}</span>} />
          <div className="mt-12 lg:mt-16">
            <FlagshipProjects lang={lang} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="long-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead
              title={<span id="long-title">{t("The long view, 2030 to 2040", "दूर की सोच, 2030 से 2040")}</span>}
              lead={t(
                "Beyond the five-year plan, these are the institutions SITEO hopes the community will build together.",
                "पाँच साल की योजना से आगे, ये वे संस्थाएँ हैं जिन्हें SITEO को उम्मीद है कि समाज मिलकर बनाएगा।",
              )}
            />
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {LONG_TERM.map((l, i) => (
              <li
                key={l}
                data-reveal
                className={clsx("flex min-h-[96px] items-start rounded-[var(--radius)] bg-surface p-6 text-lg font-semibold", ["tone-pink", "tone-blue", "tone-orange", "tone-purple", "tone-teal", "tone-pink"][i])}
              >
                <span className="flex items-start gap-3">
                  <span className="tone-dot mt-1.5 !h-2.5 !w-2.5" />
                  {l}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JoinBand lang={lang} soft />
    </>
  );
}
