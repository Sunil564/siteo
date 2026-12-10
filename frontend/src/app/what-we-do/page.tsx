import type { Metadata } from "next";
import clsx from "clsx";
import { Photo } from "@/components/ui/photo";
import { JoinBand, PageHero, SectionHead } from "@/components/ui/bits";
import { ARMS, LONG_TERM, PILLARS, PROJECTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "What we do",
  description: "SITEO's ten pillars of work, its flagship projects, Seervi Capital and the long-term vision for the Seervi community.",
};

export default function WhatWeDoPage() {
  return (
    <>
      <PageHero
        tone="blue"
        title="Ten pillars of work for the Seervi community"
        lead="From a child's school fees to an elder's care, SITEO's work covers every stage of life. Here is what each part does."
      />

      <section className="pb-24 md:pb-32" aria-label="Pillars">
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
              title={<span id="skills-title">Skills and jobs inside the community</span>}
              lead="Seervi businesses need people, and Seervi young people need work. SITEO connects the two with skill courses, mentors and job leads shared through the network."
            />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="arms-title">
        <div className="wrap">
          <SectionHead
            title={<span id="arms-title">Four arms of SITEO</span>}
            lead="SITEO is proposed as a not-for-profit Section 8 company. Each arm carries part of the work."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16">
            {ARMS.map((a) => (
              <li key={a.name} className={clsx("card flex gap-6 p-7 md:p-9", `tone-${a.tone}`)} data-reveal>
                <span className="flex size-14 flex-none items-center justify-center bg-[var(--tone)] on-tone font-logo text-2xl font-semibold">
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
            <h3 className="t-h3">About Seervi Capital</h3>
            <p className="t-body mt-3 !max-w-3xl">
              Seervi Capital is the proposed financial and investment arm of SITEO. Its aim is to give community traders, entrepreneurs, young
              people and startups access to capital, guidance and investment, by putting the community&apos;s savings to work for its own growth.
              Details will be shared here once the structure is registered.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-soft" aria-labelledby="projects-title">
        <div className="wrap">
          <SectionHead tone="blue" title={<span id="projects-title">Flagship projects</span>} />
          <div className="mt-12 grid gap-16 lg:mt-16">
            {PROJECTS.map((p, i) => (
              <article key={p.name} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <Photo id={p.photo} className={clsx("aspect-[16/10] lg:col-span-7", i % 2 === 1 && "lg:order-2")} />
                <div className="lg:col-span-5" data-reveal>
                  <h3 className="t-h2 !text-[clamp(1.8rem,3vw,2.6rem)]">{p.name}</h3>
                  <p className="t-lead mt-4">{p.text}</p>
                  <ul className="mt-6 grid gap-2.5">
                    {p.items.map((it) => (
                      <li key={it} className="flex items-center gap-3 font-medium">
                        <span className="tone-dot tone-blue !h-2 !w-2" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="long-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead
              title={<span id="long-title">The long view, 2030 to 2040</span>}
              lead="Beyond the five-year plan, these are the institutions SITEO hopes the community will build together."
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

      <JoinBand />
    </>
  );
}
