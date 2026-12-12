import type { Metadata } from "next";
import { HomePage } from "@/components/pages/home";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: { absolute: "SITEO | सीरवी इंटरनेशनल ट्रेड एंड एजुकेशन ऑर्गनाइज़ेशन" },
  description: "SITEO सीरवी समाज का शिक्षा, व्यापार, रोज़गार और सेवा का मंच है, भारत और दुनिया भर में। इसकी शुरुआत सीरवी बिज़नेस एक्सपो 2026 से हुई।",
  alternates: alternates("hi", "/"),
  openGraph: { locale: "hi_IN", siteName: "SITEO", type: "website", images: ["/og.jpg"] },
};

export default function HomeHiRoute() {
  return <HomePage lang="hi" />;
}
