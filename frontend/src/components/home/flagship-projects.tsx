import { Photo } from "@/components/ui/photo";
import { getContent, type Lang } from "@/lib/i18n";

/** The two flagship projects with their concept renders. Used on Home and What we do. */
export function FlagshipProjects({ lang = "en" }: { lang?: Lang }) {
  const { BHAVAN, VILLAGE } = getContent(lang);
  const t = (en: string, hi: string) => (lang === "hi" ? hi : en);
  return (
    <div className="grid gap-10 sm:gap-14 lg:gap-[clamp(4rem,8vw,8rem)]">
      {/* ---- SITEO Bhavan: elevation beside its floor plan ---- */}
      <article className="tone-blue grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
        <Photo id="project-bhavan" className="aspect-[4/5] lg:col-span-5 lg:aspect-[2/3] [&_img]:object-top" sizes="(min-width: 1024px) 40vw, 100vw" data-reveal />
        <div className="lg:col-span-7">
          <p className="flex items-center gap-2.5 font-semibold text-[var(--tone-ink)]" data-reveal>
            <span className="tone-dot" />
            {BHAVAN.eyebrow}
          </p>
          <h3 className="t-h2 mt-4 !text-[clamp(1.9rem,3.2vw,3rem)]" data-reveal>
            {BHAVAN.name}
          </h3>
          <p className="t-lead mt-5" data-reveal>
            {BHAVAN.text}
          </p>
          <ol className="mt-9 border-t border-line" aria-label={t("Floor by floor", "मंज़िल दर मंज़िल")} data-reveal>
            {BHAVAN.floors.map((f) => (
              <li key={f.floor} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <span className="font-semibold text-[var(--tone-ink)]">{f.floor}</span>
                <span className="font-medium text-ink">{f.use}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-ink-2" data-reveal>
            {BHAVAN.also}
          </p>
        </div>
      </article>

      {/* ---- Senior Citizen Village: gate, facts, then what's inside ---- */}
      <article className="tone-teal border-t border-line pt-10 sm:border-0 sm:pt-0">
        <Photo id="project-village" className="aspect-[16/10] sm:aspect-[21/9] lg:aspect-[3/1]" sizes="100vw" data-reveal />
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2.5 font-semibold text-[var(--tone-ink)]" data-reveal>
              <span className="tone-dot" />
              {VILLAGE.eyebrow}
            </p>
            <h3 className="t-h2 mt-4 !text-[clamp(1.9rem,3.2vw,3rem)]" data-reveal>
              {VILLAGE.name}
            </h3>
            <p className="mt-3 text-lg font-semibold text-[var(--tone-ink)]" data-reveal>
              {VILLAGE.tagline}
            </p>
            <p className="t-lead mt-4" data-reveal>
              {VILLAGE.text}
            </p>
            <ul className="mt-8 grid grid-cols-3 gap-3" data-reveal>
              {VILLAGE.stats.map((s) => (
                <li key={s.label} className="rounded-[var(--radius)] bg-white p-4 md:p-5">
                  <span className="t-num block text-[clamp(1.6rem,2.6vw,2.4rem)] text-[var(--tone-ink)]">{s.value}</span>
                  <span className="mt-1 block text-[0.95rem] font-medium text-ink-2">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="grid content-start gap-x-8 sm:grid-cols-2 lg:col-span-7 lg:pt-10" data-reveal>
            {VILLAGE.features.map((f) => (
              <li key={f} className="flex items-start gap-3 border-b border-line py-4 font-medium">
                <span className="tone-dot mt-[0.55em] !h-2 !w-2 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 lg:mt-14" aria-label={t("Inside the village", "ग्राम के भीतर")}>
          {VILLAGE.places.map((p) => (
            <li key={p.photo} className="relative" data-reveal>
              <Photo id={p.photo} className="aspect-[5/2]" sizes="(min-width: 768px) 25vw, 50vw" />
              <span className="absolute bottom-2 left-2 rounded-md bg-white/92 px-2 py-1 text-[0.8rem] font-semibold text-ink">{p.name}</span>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
