import type { Metadata } from "next";
import { MembershipPage } from "@/components/pages/membership";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Membership",
  description: "SITEO offers four membership categories: Founder Member, Life Member, Women Wing and Youth Wing.",
  alternates: alternates("en", "/membership"),
};

export default function MembershipRoute() {
  return <MembershipPage lang="en" />;
}
