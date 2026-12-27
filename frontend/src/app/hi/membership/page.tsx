import type { Metadata } from "next";
import { MembershipPage } from "@/components/pages/membership";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "सदस्यता",
  description: "SITEO चार सदस्यता श्रेणियां प्रदान करता है: फाउंडर मेंबर, लाइफ मेंबर, वुमन विंग और यूथ विंग।",
  alternates: alternates("hi", "/membership"),
  openGraph: { locale: "hi_IN", siteName: "SITEO", type: "website", images: ["/og.jpg"] },
};

export default function MembershipHiRoute() {
  return <MembershipPage lang="hi" />;
}
