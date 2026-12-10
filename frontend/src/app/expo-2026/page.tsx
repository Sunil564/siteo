import type { Metadata } from "next";
import Link from "next/link";
import clsx from "clsx";
import { Photo } from "@/components/ui/photo";
import { Arrow, PageHero, SectionHead } from "@/components/ui/bits";
import { EXPO } from "@/lib/content";
import type { PhotoId } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Seervi Business Expo 2026",
  description: "Highlights from Seervi Business Expo 2026 in Tumkur, Karnataka: 11,000+ visitors, 70+ exhibitors and six industry zones over two days.",
};

const GALLERY: { id: PhotoId; span: string }[] = [
  { id: "expo-drone", span: "md:col-span-8 md:row-span-2" },
  { id: "expo-candid-1", span: "md:col-span-4" },
  { id: "expo-candid-2", span: "md:col-span-4" },
  { id: "expo-candid-3", span: "md:col-span-4" },
  { id: "expo-candid-4", span: "md:col-span-4" },
  { id: "expo-candid-5", span: "md:col-span-4" },
  { id: "expo-candid-6", span: "md:col-span-4 md:row-span-2" },
  { id: "expo-candid-7", span: "md:col-span-8" },
  { id: "expo-candid-8", span: "md:col-span-8" },
];

export default function ExpoPage() {
  return (
    <>
      <PageHero
        tone="orange"
        title="Seervi Business Expo 2026"
        lead={`${EXPO.dates}, ${EXPO.hours}, at ${EXPO.venue}. Organised by ${EXPO.organiser}. A business-to-business expo that brought manufacturers, service providers and wholesalers from the community under one roof.`}
      >
        <Link href="/contact" className="btn btn-primary">Ask about the next expo <Arrow /></Link>
      </PageHero>

      <section className="pb-24 md:pb-32" aria-label="Expo in numbers">
        <div className="wrap">
          <Photo id="expo-stage" priority className="aspect-[16/9] md:aspect-[21/9]" />
          <ul className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {EXPO.stats.map((s) => (
              <li key={s.label} className={clsx("rounded-[var(--radius)] bg-surface p-6 md:p-8", `tone-${s.tone}`)} data-reveal>
                <span className="t-num block text-[clamp(2.4rem,4.2vw,3.6rem)] text-[var(--tone-ink)]" data-count={s.value} data-suffix={s.suffix}>
                  {s.value.toLocaleString("en-IN")}{s.suffix}
                </span>
                <span className="mt-3 block font-medium text-ink-2">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-soft" aria-labelledby="zones-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead
              title={<span id="zones-title">Six industry zones</span>}
              lead="Visitors walked the expo by trade, so buyers found the right sellers quickly. The theme for both days was connect, network, grow."
            />
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {EXPO.zones.map((z) => (
              <li key={z.name} className={clsx("flex items-center gap-4 rounded-[var(--radius)] bg-white p-6 text-lg font-semibold", `tone-${z.tone}`)} data-reveal>
                <span className="block h-10 w-1.5 bg-[var(--tone)]" />
                {z.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="gallery-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead tone="orange" title={<span id="gallery-title">Photographs from the two days</span>} />
          </div>
          <div className="mt-12 grid auto-rows-[220px] grid-cols-1 gap-3 md:mt-16 md:auto-rows-[240px] md:grid-cols-12">
            {GALLERY.map((g) => (
              <Photo key={g.id} id={g.id} className={clsx("h-full", g.span)} sizes="(min-width: 768px) 66vw, 100vw" />
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight bg-soft" aria-labelledby="next-title">
        <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 id="next-title" className="t-h2" data-reveal>The expo returns every year</h2>
            <p className="t-lead mt-4" data-reveal>Exhibitors and visitors can register interest now. Dates for the next expo will be announced on this site.</p>
          </div>
          <Link href="/events" className="btn btn-primary" data-reveal>See upcoming events <Arrow /></Link>
        </div>
      </section>
    </>
  );
}
