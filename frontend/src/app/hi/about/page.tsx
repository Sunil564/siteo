import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/about";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "SITEO के बारे में",
  description: "SITEO क्या है, सीरवी बिज़नेस एक्सपो 2026 से इसकी शुरुआत कैसे हुई, और सीरवी समाज के लिए इसका विज़न और मिशन।",
  alternates: alternates("hi", "/about"),
  openGraph: { locale: "hi_IN", siteName: "SITEO", type: "website", images: ["/og.jpg"] },
};

export default function AboutHiRoute() {
  return <AboutPage lang="hi" />;
}
