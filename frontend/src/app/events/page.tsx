import type { Metadata } from "next";
import { EventsPage } from "@/components/pages/events";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Events",
  description: "SITEO events: the annual Seervi Business Expo, business sessions, skill workshops and community programmes.",
  alternates: alternates("en", "/events"),
};

export default function EventsRoute() {
  return <EventsPage lang="en" />;
}
