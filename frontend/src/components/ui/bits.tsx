import Link from "next/link";
import clsx from "clsx";
import type { Tone } from "@/lib/photos";
import { FIVE_WORDS } from "@/lib/content";
import { getContent, lp, type Lang } from "@/lib/i18n";
import { Decor } from "./decor";

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden className={clsx("btn-icon", className)}>
      <path d="M4 10h11m-4-4.5L15.5 10 11 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Section heading block. The tone square marks which part of SITEO it belongs to. */
export function SectionHead({
  title,
  lead,
  tone,
  className,
  as: As = "h2",
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  tone?: Tone;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={clsx("max-w-3xl", className)}>
      <As className={clsx("t-h2 flex items-start gap-4", tone && `tone-${tone}`)} data-reveal>
        {tone && <span className="tone-dot mt-[0.28em] !h-[0.5em] !w-[0.5em]" />}
        <span>{title}</span>
      </As>
      {lead && (
        <p className="t-lead mt-6" data-reveal>
          {lead}
        </p>
      )}
    </div>
  );
}

/** The five words as five logo blocks. Wipes up in sequence the first time it is seen. */
export function FiveWords({ size = "lg" }: { size?: "lg" | "sm" }) {
  return (
    <ul className="fw-loop grid grid-cols-2 gap-0 sm:grid-cols-5">
      {FIVE_WORDS.map((w, i) => (
        <li
          key={w.en}
          className={clsx(
            "on-tone relative flex flex-col justify-between",
            `tone-${w.tone}`,
            size === "lg" ? "p-5 md:p-7" : "p-4",
            i === 4 ? "col-span-2 aspect-[3/1] sm:col-span-1 sm:aspect-square" : size === "lg" ? "aspect-[4/3] sm:aspect-square" : "aspect-[4/3]",
          )}
          style={{ background: `var(--${w.tone})` }}
        >
          <span className="font-logo text-lg font-semibold md:text-xl" aria-hidden>
            {w.letter}
          </span>
          <span>
            <span lang="hi" className={clsx("hi block font-semibold leading-none", size === "lg" ? "text-[clamp(2rem,4.2vw,3.4rem)]" : "text-3xl")}>
              {w.hi}
            </span>
            <span className="mt-2 block text-[1.2rem] font-bold">{w.en}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Closing band: the four ways to take part, each opening the enquiry form with that choice picked. */
export function JoinBand({ lang = "en", soft = false, membership = false }: { lang?: Lang; soft?: boolean; membership?: boolean }) {
  const { WAYS_TO_JOIN } = getContent(lang);
  const t = (en: string, hi: string) => (lang === "hi" ? hi : en);
  return (
    <section className={clsx("section relative overflow-hidden", soft && "bg-soft")} aria-labelledby="join-title">
      <Decor id="decor-diya" strength={0.2} fade="radial" className="-bottom-[14%] -left-[8%] hidden aspect-square w-[min(44rem,40%)] lg:block" />
      <div className="wrap relative z-[1]">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="join-title" className="t-h2" data-reveal>
              {t("Four ways to be part of SITEO", "SITEO से जुड़ने के चार तरीके")}
            </h2>
            <p className="t-lead mt-6" data-reveal>
              {t(
                "Pick the one that fits you and fill in a short form. The team reads every enquiry and calls you back.",
                "जो आपको ठीक लगे, वह चुनें और एक छोटा फ़ॉर्म भरें। टीम हर पूछताछ पढ़ती है और आपको कॉल करती है।",
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-3" data-reveal>
              <Link href={lp(lang, "/contact")} className="btn btn-primary">
                {t("Contact the team", "टीम से संपर्क करें")} <Arrow />
              </Link>
              {membership && (
                <Link href={lp(lang, "/membership")} className="btn btn-ghost">
                  {t("Membership", "सदस्यता")} <Arrow />
                </Link>
              )}
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {WAYS_TO_JOIN.map((w) => (
              <li key={w.title} data-reveal>
                <Link
                  href={`${lp(lang, "/contact")}?interest=${w.interest}#enquiry`}
                  className={clsx("card group flex h-full flex-col p-6 md:p-7", `tone-${w.tone}`)}
                >
                  <span className="block h-1.5 w-10 bg-[var(--tone)] transition-[width] duration-300 group-hover:w-16" />
                  <span className="t-h3 mt-6">
                    {lang === "hi" ? `${w.title} के रूप में जुड़ें` : `Join as ${/^[aeiou]/i.test(w.title) ? "an" : "a"} ${w.title.toLowerCase()}`}
                  </span>
                  <span className="mt-3 text-ink-2">{w.text}</span>
                  <span className="mt-6 inline-flex items-center gap-2 pt-2 font-semibold text-[var(--tone-ink)]">
                    {t("Send an enquiry", "पूछताछ भेजें")} <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {/* phones: the diya shown whole beneath the cards */}
        <Decor id="decor-diya" strength={0.5} fade="radial" className="!relative mx-auto -mb-8 mt-4 block aspect-square w-[min(22rem,80%)] lg:!hidden" />
      </div>
    </section>
  );
}

/** Small page hero for inner pages. */
export function PageHero({ title, lead, tone, children }: { title: string; lead: React.ReactNode; tone: Tone; children?: React.ReactNode }) {
  return (
    <section className={clsx("pt-[calc(var(--header-h)+64px)] pb-16 md:pt-[calc(var(--header-h)+96px)] md:pb-24", `tone-${tone}`)}>
      <div className="wrap">
        <span data-hero-item className="block h-2 w-14 bg-[var(--tone)]" />
        <h1 className="t-hero mt-8 max-w-4xl" data-hero-item>
          {title}
        </h1>
        <p className="t-lead mt-7" data-hero-item>
          {lead}
        </p>
        {children && (
          <div className="mt-9 flex flex-wrap gap-3" data-hero-item>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
