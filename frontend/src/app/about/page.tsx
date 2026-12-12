import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/about";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "About SITEO",
  description: "Who SITEO is, how it grew out of Seervi Business Expo 2026, and its vision and mission for the Seervi community.",
  alternates: alternates("en", "/about"),
};

export default function AboutRoute() {
  return <AboutPage lang="en" />;
}
