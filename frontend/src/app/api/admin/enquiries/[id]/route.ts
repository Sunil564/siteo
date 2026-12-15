import { NextResponse } from "next/server";
import { STATUSES, type Status } from "@/lib/enquiry";
import { isAdmin } from "@/lib/server/admin-auth";
import { update } from "@/lib/server/enquiry-store";

export const runtime = "nodejs";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  const { id } = await params;
  const body = (await req.json().catch(() => ({}))) as { status?: string; note?: string };
  const patch: { status?: Status; note?: string } = {};
  if (body.status !== undefined) {
    if (!(body.status in STATUSES)) return NextResponse.json({ ok: false }, { status: 422 });
    patch.status = body.status as Status;
  }
  if (typeof body.note === "string") patch.note = body.note.slice(0, 2000);
  const saved = await update(id, patch);
  if (!saved) return NextResponse.json({ ok: false }, { status: 404 });
  return NextResponse.json({ ok: true, enquiry: saved });
}
