import { NextResponse } from "next/server";
import { isDate, STATUSES, type Status } from "@/lib/enquiry";
import { isAdmin } from "@/lib/server/admin-auth";
import { remove, update, type Patch } from "@/lib/server/enquiry-store";
import { sameOrigin } from "@/lib/server/rate-limit";

export const runtime = "nodejs";

async function guard(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false }, { status: 403 });
  if (!(await isAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  return null;
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await guard(req);
  if (denied) return denied;
  const { id } = await params;
  const body = (await req.json().catch(() => ({}))) as { status?: unknown; note?: unknown; followUp?: unknown };
  const patch: Patch = {};
  if (body.status !== undefined) {
    if (typeof body.status !== "string" || !Object.hasOwn(STATUSES, body.status)) return NextResponse.json({ ok: false }, { status: 422 });
    patch.status = body.status as Status;
  }
  if (typeof body.note === "string") patch.note = body.note.slice(0, 2000);
  if (body.followUp !== undefined) {
    if (body.followUp !== "" && !isDate(body.followUp)) return NextResponse.json({ ok: false }, { status: 422 });
    patch.followUp = body.followUp as string;
  }
  const saved = await update(id, patch);
  if (!saved) return NextResponse.json({ ok: false }, { status: 404 });
  return NextResponse.json({ ok: true, enquiry: saved });
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await guard(req);
  if (denied) return denied;
  const { id } = await params;
  const removed = await remove([id]);
  return NextResponse.json({ ok: removed > 0 }, { status: removed ? 200 : 404 });
}
