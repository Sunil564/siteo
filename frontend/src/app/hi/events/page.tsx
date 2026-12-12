import type { Metadata } from "next";
import { EventsPage } from "@/components/pages/events";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "कार्यक्रम",
  description: "SITEO के कार्यक्रम: वार्षिक सीरवी बिज़नेस एक्सपो, बिज़नेस सत्र, कौशल कार्यशालाएँ और सामुदायिक कार्यक्रम।",
  alternates: alternates("hi", "/events"),
  openGraph: { locale: "hi_IN", siteName: "SITEO", type: "website", images: ["/og.jpg"] },
};

export default function EventsHiRoute() {
  return <EventsPage lang="hi" />;
}
