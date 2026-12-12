import type { Metadata } from "next";
import { WhatWeDoPage } from "@/components/pages/what-we-do";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "हमारा काम",
  description: "SITEO के काम के दस स्तंभ, प्रमुख परियोजनाएँ, सीरवी कैपिटल और सीरवी समाज के लिए दूर की सोच।",
  alternates: alternates("hi", "/what-we-do"),
  openGraph: { locale: "hi_IN", siteName: "SITEO", type: "website", images: ["/og.jpg"] },
};

export default function WhatWeDoHiRoute() {
  return <WhatWeDoPage lang="hi" />;
}
