import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, PageHero } from "@/components/ui/bits";

// Reserved route for SITEO Kutumb (digital family register). Not linked in the
// nav until FEATURES.kutumb is switched on in lib/site.ts.
export const metadata: Metadata = {
  title: "SITEO Kutumb",
  description: "SITEO Kutumb, a digital family register for the Seervi community. Coming soon.",
  robots: { index: false, follow: false },
};

export default function KutumbPage() {
  return (
    <PageHero
      tone="purple"
      title="SITEO Kutumb is on its way"
      lead="A digital family register for the Seervi community, organised by Bader. It will open here once it is ready."
    >
      <Link href="/contact" className="btn btn-primary">Contact the team <Arrow /></Link>
    </PageHero>
  );
}
