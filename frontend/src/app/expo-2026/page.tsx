import type { Metadata } from "next";
import { ExpoPage } from "@/components/pages/expo";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Seervi Business Expo 2026",
  description: "Highlights from Seervi Business Expo 2026 in Tumkur, Karnataka: 11,000+ visitors, 70+ exhibitors and six industry zones over two days.",
  alternates: alternates("en", "/expo-2026"),
};

export default function ExpoRoute() {
  return <ExpoPage lang="en" />;
}
