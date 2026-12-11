import type { Metadata } from "next";
import Link from "next/link";
import clsx from "clsx";
import { Photo } from "@/components/ui/photo";
import { Decor } from "@/components/ui/decor";
import { Arrow, JoinBand, PageHero, SectionHead } from "@/components/ui/bits";
import { VALUES } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About SITEO",
  description: "Who SITEO is, how it grew out of Seervi Business Expo 2026, and its vision and mission for the Seervi community.",
};

const STORY = [
  { when: "27 June 2026", tone: "orange", title: "Seervi Business Expo opens in Tumkur", text: "Manufacturers, traders, startups and families from across the community meet for two days of business." },
  { when: "28 June 2026", tone: "pink", title: "SITEO and Seervi Capital are launched", text: "The expo's business sessions introduce SITEO as the permanent organisation, and Seervi Capital as its proposed financial arm." },
  { when: "2026 to 2031", tone: "blue", title: "The Vision Document sets the plan", text: "Ten pillars of work and goals for five years, from scholarships to women leaders." },
  { when: "Next", tone: "teal", title: "Kutumb, events and chapters", text: "A digital family register, event registration online, and SITEO chapters growing across India and abroad." },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        tone="pink"
        title="A permanent home for the Seervi community's work"
        lead={`${SITE.fullName} (SITEO) is an initiative of the Seervi Samaj, for education, enterprise and community. It is run by and for Seervi families, in India and worldwide.`}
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
            <h2 id="vision-title" className="t-h2" data-reveal>Our vision</h2>
            <p className="mt-6 text-[clamp(1.25rem,2vw,1.6rem)] leading-snug text-ink" data-reveal>
              To build SITEO into a global platform for education, trade, employment, women&apos;s empowerment and social service, guiding the
              Seervi community toward self-reliance, dignity and lasting prosperity.
            </p>
          </div>
          <div>
            <h2 className="t-h2" data-reveal>Our mission</h2>
            <ul className="mt-6 grid gap-4">
              {[
                "Connect young people with business, industry and jobs.",
                "Promote good education and practical skills.",
                "Empower women, farmers and senior citizens.",
                "Build a network of unity, cooperation and trust.",
              ].map((m, i) => (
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
          <SectionHead title={<span id="values-title">Three values behind every project</span>} />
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
            title={<span id="story-title">From one expo to an organisation</span>}
            lead="SITEO did not start on paper. It started in a hall full of people who wanted the work to continue after the expo ended."
          />
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {STORY.map((s) => (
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
              title={<span id="community-title">Built on the Bader in every town</span>}
              lead="The Seervi community is organised in local Baders, each led by an Adhyaksh and a Sachiv. SITEO works through them, so help reaches families where they live."
            />
            <p className="t-body mt-6" data-reveal>
              SITEO is expanding across India and globally. If your town or city would like a SITEO chapter, write to the team.
            </p>
            <div className="mt-8" data-reveal>
              <Link href="/contact" className="btn btn-primary">Start a chapter <Arrow /></Link>
            </div>
          </div>
          <Photo id="join-volunteers" className="aspect-[4/3] lg:col-span-6" />
        </div>
      </section>

      <JoinBand />
    </>
  );
}
