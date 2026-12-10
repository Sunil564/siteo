import type { Metadata } from "next";
import Link from "next/link";
import clsx from "clsx";
import { Arrow, PageHero, WhatsAppIcon } from "@/components/ui/bits";
import { EXPO } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Events",
  description: "SITEO events: the annual Seervi Business Expo, business sessions, skill workshops and community programmes.",
};

const KINDS = [
  { name: "Seervi Business Expo", tone: "orange", text: "The annual B2B expo for Seervi manufacturers, traders and startups." },
  { name: "Business sessions", tone: "pink", text: "Talks and roundtables with Seervi founders, investors and experts." },
  { name: "Skill workshops", tone: "blue", text: "Short practical courses for students and young professionals." },
  { name: "Community programmes", tone: "teal", text: "Health camps, elders' gatherings and events with local Baders." },
] as const;

export default function EventsPage() {
  return (
    <>
      <PageHero
        tone="teal"
        title="SITEO events"
        lead="New events are being planned for 2027. Online registration opens on this page soon. Until then, ask for updates on WhatsApp and you will hear first."
      >
        <a href={whatsappLink("Namaste, please send me updates about upcoming SITEO events.")} className="btn btn-wa" target="_blank" rel="noopener">
          <WhatsAppIcon /> Get event updates
        </a>
      </PageHero>

      <section className="pb-24 md:pb-32" aria-labelledby="kinds-title">
        <div className="wrap">
          <h2 id="kinds-title" className="t-h3" data-reveal>What SITEO runs</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {KINDS.map((k) => (
              <li key={k.name} className={clsx("card flex flex-col p-7", `tone-${k.tone}`)} data-reveal>
                <span className="block h-1.5 w-10 bg-[var(--tone)]" />
                <h3 className="t-h3 mt-6">{k.name}</h3>
                <p className="mt-3 text-ink-2">{k.text}</p>
                <span className="mt-auto pt-6 text-sm font-semibold text-ink-3">Registration opens soon</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight bg-soft" aria-labelledby="past-title">
        <div className="wrap">
          <h2 id="past-title" className="t-h3" data-reveal>Past events</h2>
          <Link href="/expo-2026" className="card tone-orange mt-6 grid gap-6 p-7 md:grid-cols-[auto_1fr_auto] md:items-center md:p-9" data-reveal>
            <span className="flex size-20 flex-col items-center justify-center on-tone bg-[var(--orange)]">
              <span className="t-num text-3xl">27</span>
              <span className="text-sm font-semibold">June</span>
            </span>
            <span>
              <span className="t-h3 block">{EXPO.name}</span>
              <span className="mt-2 block text-ink-2">{EXPO.dates}, {EXPO.venue}</span>
            </span>
            <span className="inline-flex items-center gap-2 font-semibold">
              See the highlights <Arrow />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
