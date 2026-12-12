import type { Metadata } from "next";
import { ExpoPage } from "@/components/pages/expo";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "सीरवी बिज़नेस एक्सपो 2026",
  description: "तुमकुर, कर्नाटक में सीरवी बिज़नेस एक्सपो 2026 की झलकियाँ: दो दिन, 11,000+ आगंतुक, 70+ प्रदर्शक और छह उद्योग ज़ोन।",
  alternates: alternates("hi", "/expo-2026"),
  openGraph: { locale: "hi_IN", siteName: "SITEO", type: "website", images: ["/og.jpg"] },
};

export default function ExpoHiRoute() {
  return <ExpoPage lang="hi" />;
}
