import Link from "next/link";
import clsx from "clsx";
import { Arrow, PageHero, SectionHead } from "@/components/ui/bits";
import { BenefitsAccordion } from "@/components/membership/benefits-accordion";
import { MEMBERSHIP as EN } from "@/lib/membership";
import { MEMBERSHIP as HI } from "@/lib/membership-hi";
import { lp, tr, type Lang } from "@/lib/i18n";

/** Benefit lines, each marked with a square in the section's tone. */
function Lines({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={clsx("grid content-start gap-3.5", className)}>
      {items.map((l) => (
        <li key={l} className="flex items-start gap-3.5 leading-relaxed text-ink">
          <span className="tone-dot mt-[0.6em] !h-2 !w-2" />
          <span className="min-w-0">{l}</span>
        </li>
      ))}
    </ul>
  );
}

export function MembershipPage({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const m = lang === "hi" ? HI : EN;
  const { labels } = m.types;

  const benefits = [
    {
      id: "founder",
      tone: "orange" as const,
      question: m.founder.question,
      body: (
        <>
          <p className="t-lead">{m.founder.intro}</p>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {m.founder.groups.map((g) => (
              <div key={g.title} className="rounded-[var(--radius-sm)] bg-[var(--tone-50)] p-6 md:p-8">
                <h3 className="t-h3">{g.title}</h3>
                <Lines items={g.items} className="mt-6" />
              </div>
            ))}
          </div>
        </>
      ),
    },
    ...([["life", "blue"], ["women", "purple"], ["youth", "pink"]] as const).map(([id, tone]) => ({
      id,
      tone,
      question: m[id].question,
      body: (
        <>
          <p className="t-lead !max-w-3xl">{m[id].intro}</p>
          <Lines items={m[id].items} className="mt-8 md:grid-cols-2 md:gap-x-12 md:gap-y-5" />
          {m[id].note && <p className="mt-8 rounded-[var(--radius-sm)] bg-[var(--tone-50)] px-5 py-4 font-medium text-[var(--tone-ink)]">{m[id].note}</p>}
        </>
      ),
    })),
  ];

  return (
    <>
      <div id="types">
        <PageHero tone="teal" title={m.types.question} lead={m.types.intro} />

        <section className="pb-24 md:pb-32" aria-label={labels.type}>
          <div className="wrap">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {m.types.rows.map((r) => (
                <li key={r.id} className={clsx("card flex flex-col overflow-hidden", `tone-${r.tone}`)}>
                  <span aria-hidden className="block h-2 bg-[var(--tone)]" />
                  <div className="flex flex-1 flex-col p-6 xl:p-8">
                    <p className="t-small">{labels.type}</p>
                    <h2 className="t-h3 mt-1 !text-[1.6rem] lg:!text-[clamp(1.2rem,1.6vw,1.9rem)]">
                      <a href={`#${r.id}`} className="inline-flex min-h-[44px] items-center gap-2 text-[var(--tone-ink)] hover:underline">
                        {r.name} <Arrow />
                      </a>
                    </h2>
                    <dl className="mt-5 grid gap-5">
                      <div className="border-t border-line pt-5">
                        <dt className="t-small">{labels.validity}</dt>
                        <dd className="mt-1.5 text-lg font-semibold leading-snug">
                          {r.validity}
                          {r.validityLink && (
                            <>
                              {" "}
                              <span className="text-base font-normal text-ink-2">
                                (
                                <a href="#founder" className="font-medium text-[var(--tone-ink)] underline underline-offset-4">
                                  {r.validityLink}
                                </a>
                                )
                              </span>
                            </>
                          )}
                        </dd>
                      </div>
                      <div className="border-t border-line pt-5">
                        <dt className="t-small [overflow-wrap:anywhere]">{labels.transfer}</dt>
                        <dd className="mt-1.5 text-lg font-semibold leading-snug [overflow-wrap:anywhere]">{r.transfer}</dd>
                      </div>
                    </dl>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <section id="about" className="section tone-teal bg-soft" aria-labelledby="about-title">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHead className="lg:col-span-6" tone="teal" title={<span id="about-title">{m.about.question}</span>} lead={m.about.intro} />
          <div className="card p-7 md:p-10 lg:col-span-6">
            <p className="t-h3">{m.about.listLead}</p>
            <ul className="mt-6">
              {m.about.items.map((i) => (
                <li key={i} className="flex items-start gap-4 border-t border-line py-4 text-lg font-medium leading-snug last:pb-0">
                  <span className="tone-dot mt-[0.35em] !h-2.5 !w-2.5" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="section">
        <div className="wrap">
          <BenefitsAccordion items={benefits} />
        </div>
      </div>

      <section id="funds" className="section tone-teal bg-soft" aria-labelledby="funds-title">
        <div className="wrap">
          <SectionHead className="!max-w-4xl" tone="teal" title={<span id="funds-title">{m.funds.question}</span>} />
          <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-16">
            <p className="t-lead">{m.funds.paras[0]}</p>
            <p className="t-lead !text-ink">{m.funds.paras[1]}</p>
          </div>
          <ol className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-6">
            {m.funds.points.map((p, i) => {
              const big = i === 3; // point d: the 30% kept in a fixed deposit
              const head = (
                <h3 className="t-h3 flex items-baseline gap-3">
                  <span className={big ? undefined : "text-[var(--tone-ink)]"}>{p.mark}</span> <span>{p.title}</span>
                </h3>
              );
              return big ? (
                <li key={p.mark} className="on-tone grid items-center gap-8 rounded-[var(--radius)] bg-[var(--teal)] p-7 md:grid-cols-[auto_1fr] md:gap-14 md:p-12 lg:col-span-6">
                  <span aria-hidden className="t-num text-[clamp(6rem,15vw,13rem)] !leading-[0.85]">
                    30%
                  </span>
                  <div>
                    {head}
                    <ul className="mt-5 grid gap-3 text-lg leading-relaxed">
                      {p.items.map((l) => (
                        <li key={l} className="flex items-start gap-3.5">
                          <span className="mt-[0.6em] h-2 w-2 flex-none bg-current" />
                          {l}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={p.mark} className={clsx("card p-7 md:p-8", i < 3 ? "lg:col-span-2" : "lg:col-span-3")}>
                  {head}
                  <Lines items={p.items} className="mt-6" />
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="upgrade" className="section tone-orange" aria-labelledby="upgrade-title">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
          <SectionHead className="lg:col-span-6" title={<span id="upgrade-title">{m.upgrade.question}</span>} />
          <div className="lg:col-span-6">
            <p>
              <span className={clsx("block text-[clamp(4rem,8vw,7rem)] font-bold text-[var(--tone-ink)]", lang === "hi" ? "hi leading-[1.3]" : "t-num")}>{m.upgrade.yes}</span>{" "}
              <span className="t-lead mt-6 block">{m.upgrade.answer}</span>
            </p>
            <Link href={`${lp(lang, "/contact")}?interest=member#enquiry`} className="btn btn-primary mt-9">
              {t("Join SITEO", "SITEO से जुड़ें")} <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
