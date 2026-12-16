import type { Metadata } from "next";
import { AdminInbox } from "@/components/admin/inbox";
import { isAdmin } from "@/lib/server/admin-auth";
import { listAll } from "@/lib/server/enquiry-store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: { absolute: "Enquiries | SITEO admin" } };

export default async function EnquiriesPage() {
  if (!(await isAdmin())) return null; // the layout shows the sign-in
  let error = "";
  const enquiries = await listAll().catch((e) => {
    error = e instanceof Error ? e.message : "Could not load enquiries.";
    return [];
  });
  return <AdminInbox initial={enquiries} error={error} />;
}
