import { NextResponse } from "next/server";
import { checkPassword, cookieOptions, COOKIE, passwordConfigured, sessionValue } from "@/lib/server/admin-auth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!passwordConfigured()) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  const { password } = (await req.json().catch(() => ({}))) as { password?: string };
  if (typeof password !== "string" || !checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return NextResponse.json({ ok: false, error: "wrong_password" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, sessionValue(), cookieOptions);
  return res;
}
