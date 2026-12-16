import type { Metadata } from "next";
import { AdminLogin } from "@/components/admin/login";
import { AdminShell } from "@/components/admin/shell";
import { isAdmin, passwordConfigured } from "@/lib/server/admin-auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: { absolute: "SITEO admin" }, robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) return <AdminLogin configured={passwordConfigured()} />;
  return <AdminShell>{children}</AdminShell>;
}
