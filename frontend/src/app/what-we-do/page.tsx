import type { Metadata } from "next";
import { WhatWeDoPage } from "@/components/pages/what-we-do";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "What we do",
  description: "SITEO's ten pillars of work, its flagship projects, Seervi Capital and the long-term vision for the Seervi community.",
  alternates: alternates("en", "/what-we-do"),
};

export default function WhatWeDoRoute() {
  return <WhatWeDoPage lang="en" />;
}
