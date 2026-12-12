import type { Metadata } from "next";
import { NewsPage } from "@/components/pages/news";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "समाचार",
  description: "SITEO, सीरवी इंटरनेशनल ट्रेड एंड एजुकेशन ऑर्गनाइज़ेशन, के समाचार और घोषणाएँ।",
  alternates: alternates("hi", "/news"),
  openGraph: { locale: "hi_IN", siteName: "SITEO", type: "website", images: ["/og.jpg"] },
};

export default function NewsHiRoute() {
  return <NewsPage lang="hi" />;
}
