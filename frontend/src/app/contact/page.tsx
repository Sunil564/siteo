import type { Metadata } from "next";
import clsx from "clsx";
import { JoinBand, PageHero } from "@/components/ui/bits";
import { CONTACT, whatsappLink } from "@/lib/site";
import { EnquiryForm } from "./enquiry-form";

export const metadata: Metadata = {
  title: "Join or contact SITEO",
  description: "Become a SITEO member, mentor, investor or volunteer, or send the team a question on WhatsApp.",
};

const CHANNELS = [
  { label: "WhatsApp", value: CONTACT.phoneDisplay, href: whatsappLink("Namaste SITEO team,"), tone: "teal", external: true },
  { label: "Phone", value: CONTACT.phoneDisplay, href: CONTACT.phoneHref, tone: "blue", external: false },
  { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, tone: "pink", external: false },
  { label: "Instagram", value: `@${CONTACT.instagram}`, href: CONTACT.instagramHref, tone: "orange", external: true },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        tone="teal"
        title="Join SITEO or talk to the team"
        lead="Tell us who you are and how you would like to take part. The team answers on WhatsApp, usually within a few days."
      />

      <section className="pb-24 md:pb-32" aria-label="Enquiry">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="card p-6 md:p-10">
              <h2 className="t-h3">Send an enquiry</h2>
              <div className="mt-6">
                <EnquiryForm />
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <h2 className="t-h3">Other ways to reach us</h2>
            <ul className="mt-6 grid gap-3">
              {CHANNELS.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener" } : {})}
                    className={clsx("card flex items-center gap-5 p-5", `tone-${c.tone}`)}
                  >
                    <span className="block h-10 w-1.5 flex-none bg-[var(--tone)]" />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-ink-3">{c.label}</span>
                      <span className="block break-words text-lg font-semibold">{c.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="t-small mt-6">SITEO, Seervi Samaj Mahasabha, {CONTACT.region}.</p>
          </div>
        </div>
      </section>

      <div className="bg-soft">
        <JoinBand />
      </div>
    </>
  );
}
