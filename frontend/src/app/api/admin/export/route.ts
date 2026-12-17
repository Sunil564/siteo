import { INTERESTS, STATUSES } from "@/lib/enquiry";
import { isAdmin } from "@/lib/server/admin-auth";
import { listAll } from "@/lib/server/enquiry-store";

export const runtime = "nodejs";

// Quote every cell, and neutralise values a spreadsheet would run as a formula
// (=, +, -, @, tab, carriage return at the start), the classic "CSV injection".
const cell = (v: string) => {
  const safe = /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
  return `"${safe.replace(/"/g, '""')}"`;
};

export async function GET() {
  if (!(await isAdmin())) return new Response("Sign in first", { status: 401 });
  const rows = (await listAll()).map((e) =>
    [new Date(e.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }), e.name, e.phone, e.email, e.town, INTERESTS[e.interest]?.en ?? e.interest, e.message, STATUSES[e.status]?.label ?? e.status, e.followUp ?? "", e.note]
      .map((v) => cell(String(v ?? "")))
      .join(","),
  );
  const csv = ["Received,Name,Phone,Email,Town,Interest,Message,Status,Call back on,Note", ...rows].join("\r\n");
  return new Response("\uFEFF" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Disposition": `attachment; filename="siteo-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
