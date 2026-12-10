import Link from "next/link";
import clsx from "clsx";
import { Photo } from "@/components/ui/photo";
import { Arrow, FiveWords, JoinBand, SectionHead } from "@/components/ui/bits";
import { AREAS, ARMS, EXPO, GOALS, POSTS, PROJECTS, formatDate } from "@/lib/content";
import { SITE } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative flex min-h-[100svh] items-center pt-[var(--header-h)]">
        <div className="wrap grid items-center gap-12 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
          <div className="lg:col-span-7">
            <p data-hero-item className="font-medium text-ink-2">
              Seervi International Trade &amp; Education Organization
            </p>
            <h1 data-hero-item className="t-hero mt-6">
              Education, trade and community for Seervi families everywhere
            </h1>
            <p data-hero-item className="t-lead mt-7">
              SITEO helps Seervi students study further, businesses grow and elders live well, across India and the world. It began at
              Seervi Business Expo 2026, where more than 11,000 people came in two days.
            </p>
            <div data-hero-item className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Join SITEO <Arrow />
              </Link>
              <Link href="/what-we-do" className="btn btn-ghost">
                See what we do
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-5 grid-rows-[repeat(6,minmax(0,1fr))] gap-3 lg:col-span-5 lg:h-[min(68vh,620px)]" aria-label="Moments from SITEO and the expo">
            <Photo id="hero-expo-crowd" priority className="col-span-3 row-span-6 min-h-[300px] lg:min-h-0" data-hero-item />
            <Photo id="hero-students" priority className="col-span-2 row-span-3" />
            <Photo id="hero-business" priority className="col-span-2 row-span-3" />
          </div>
        </div>
      </section>

      {/* ---------- Motto + five words ---------- */}
      <section className="section bg-soft" aria-labelledby="motto-title">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 id="motto-title" className="t-h2" data-reveal>
                Five words SITEO works by
              </h2>
              <p lang="hi" className="hi mt-6 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-tight text-ink" data-reveal>
                {SITE.mottoHi}
              </p>
            </div>
            <p className="t-lead lg:col-span-5" data-reveal>
              {SITE.mottoEn} Each colour in the SITEO logo stands for one of them.
            </p>
          </div>
          <div className="mt-12 md:mt-16">
            <FiveWords />
          </div>
        </div>
      </section>

      {/* ---------- What SITEO does ---------- */}
      <section className="section" aria-labelledby="areas-title">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)]">
                <SectionHead
                  title={<span id="areas-title">What SITEO does</span>}
                  lead="Three areas of work, run by members of the community for the community."
                />
                <Link href="/what-we-do" className="btn btn-ghost mt-8" data-reveal>
                  See all ten pillars <Arrow />
                </Link>
              </div>
            </div>
            <ul className="grid gap-5 lg:col-span-8">
              {AREAS.map((a) => (
                <li key={a.title} data-reveal className={clsx("card grid gap-6 p-7 md:grid-cols-[1fr_1fr] md:p-9", `tone-${a.tone}`)}>
                  <div>
                    <span className="block h-2 w-12 bg-[var(--tone)]" />
                    <h3 className="t-h3 mt-6">{a.title}</h3>
                    <p className="mt-3 text-ink-2">{a.text}</p>
                  </div>
                  <ul className="grid content-start gap-2.5 border-line md:border-l md:pl-8">
                    {a.items.map((it) => (
                      <li key={it} className="flex items-center gap-3 font-medium">
                        <span className="tone-dot !h-2 !w-2" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Expo 2026 ---------- */}
      <section className="section bg-soft" aria-labelledby="expo-title">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <SectionHead
              className="lg:col-span-7"
              tone="orange"
              title={<span id="expo-title">Seervi Business Expo 2026 in Tumkur</span>}
              lead={`${EXPO.dates} at ${EXPO.venue.split(",")[0]}. Two days of stalls, deals and business sessions, and the day SITEO was launched.`}
            />
            <div className="lg:col-span-5 lg:justify-self-end" data-reveal>
              <Link href="/expo-2026" className="btn btn-primary">
                See the expo highlights <Arrow />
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
            title={<span id="arms-title">Four arms, one organisation</span>}
            lead="SITEO is proposed as a not-for-profit Section 8 company. Its work is split into four arms, each with its own team."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {ARMS.map((a) => (
              <li key={a.name} data-reveal className={clsx("card flex flex-col p-7", `tone-${a.tone}`)}>
                <span className="flex size-12 items-center justify-center bg-[var(--tone)] on-tone font-logo text-xl font-semibold">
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
        <div className="wrap">
          <SectionHead
            tone="blue"
            title={<span id="projects-title">Two flagship projects</span>}
            lead="The first two buildings SITEO plans to put up for the community."
          />
          <ul className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
            {PROJECTS.map((p) => (
              <li key={p.name} data-reveal className="overflow-hidden rounded-[var(--radius)] bg-white">
                <Photo id={p.photo} className="aspect-[16/10] !rounded-none" />
                <div className="p-7 md:p-9">
                  <h3 className="t-h3">{p.name}</h3>
                  <p className="mt-3 text-ink-2">{p.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.items.map((it) => (
                      <li key={it} className="rounded-lg bg-surface px-3 py-1.5 text-[0.95rem] font-medium text-ink-2">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Goals 2031 ---------- */}
      <section className="section" aria-labelledby="goals-title">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <SectionHead
              className="lg:col-span-7"
              title={<span id="goals-title">Goals for 2031</span>}
              lead="What the Vision Document 2026 to 2031 commits SITEO to reach in five years."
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
              Latest news
            </h2>
            <Link href="/news" className="link text-lg" data-reveal>
              All news
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {POSTS.map((p) => (
              <li key={p.slug} data-reveal>
                <Link href={`/news/${p.slug}`} className={clsx("card flex h-full flex-col p-7", `tone-${p.tone}`)}>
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

      <JoinBand />
    </>
  );
}
