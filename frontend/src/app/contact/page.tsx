import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/contact";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Join or contact SITEO",
  description: "Become a SITEO member, mentor, investor or volunteer, or send the team an enquiry and get a call back.",
  alternates: alternates("en", "/contact"),
};

export default function ContactRoute() {
  return <ContactPage lang="en" />;
}
