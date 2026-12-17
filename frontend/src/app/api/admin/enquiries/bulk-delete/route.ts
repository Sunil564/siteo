import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/server/admin-auth";
import { remove } from "@/lib/server/enquiry-store";
import { sameOrigin } from "@/lib/server/rate-limit";

export const runtime = "nodejs";

/** Permanently deletes several enquiries at once: { ids: string[] }. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false }, { status: 403 });
  if (!(await isAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as { ids?: unknown };
  if (!Array.isArray(body.ids) || body.ids.length === 0 || body.ids.length > 500 || !body.ids.every((x) => typeof x === "string")) {
    return NextResponse.json({ ok: false }, { status: 422 });
  }
  const removed = await remove(body.ids as string[]);
  return NextResponse.json({ ok: true, removed });
}
