import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/contact";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "SITEO से जुड़ें या संपर्क करें",
  description: "SITEO के सदस्य, मेंटर, निवेशक या स्वयंसेवक बनें, या टीम को पूछताछ भेजें और कॉल पाएँ।",
  alternates: alternates("hi", "/contact"),
  openGraph: { locale: "hi_IN", siteName: "SITEO", type: "website", images: ["/og.jpg"] },
};

export default function ContactHiRoute() {
  return <ContactPage lang="hi" />;
}
