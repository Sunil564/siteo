import type { Metadata } from "next";
import { AdminInbox } from "@/components/admin/inbox";
import { AdminLogin } from "@/components/admin/login";
import { isAdmin, passwordConfigured } from "@/lib/server/admin-auth";
import { listAll } from "@/lib/server/enquiry-store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: { absolute: "Enquiries | SITEO admin" }, robots: { index: false, follow: false } };

export default async function AdminPage() {
  if (!(await isAdmin())) return <AdminLogin configured={passwordConfigured()} />;
  let enquiries = null;
  let error = "";
  try {
    enquiries = await listAll();
  } catch (e) {
    error = e instanceof Error ? e.message : "Could not load enquiries.";
  }
  return <AdminInbox initial={enquiries ?? []} error={error} />;
}
