import { NextResponse } from "next/server";
import { checkPassword, cookieOptions, COOKIE, passwordConfigured, sessionValue } from "@/lib/server/admin-auth";
import { limit, sameOrigin } from "@/lib/server/rate-limit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  if (!passwordConfigured()) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  // 10 tries per visitor every 15 minutes, right or wrong.
  const rl = await limit("login", req, 10, 900);
  if (!rl.ok) return NextResponse.json({ ok: false, error: "rate_limited", retryAfter: rl.retryAfter }, { status: 429, headers: { "Retry-After": String(rl.retryAfter) } });

  const { password } = (await req.json().catch(() => ({}))) as { password?: unknown };
  if (typeof password !== "string" || password.length > 200 || !checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return NextResponse.json({ ok: false, error: "wrong_password" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, sessionValue(), cookieOptions);
  return res;
}
