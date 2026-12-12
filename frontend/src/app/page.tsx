import type { Metadata } from "next";
import { HomePage } from "@/components/pages/home";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { alternates: alternates("en", "/") };

export default function HomeRoute() {
  return <HomePage lang="en" />;
}
