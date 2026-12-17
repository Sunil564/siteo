import { NextResponse } from "next/server";
import { cleanPhone, EMAIL_RE, INTERESTS, type Enquiry, type InterestKey } from "@/lib/enquiry";
import { newId, saveNew } from "@/lib/server/enquiry-store";
import { limit, sameOrigin } from "@/lib/server/rate-limit";

export const runtime = "nodejs";

const MAX_BODY = 16_000; // bytes; a real enquiry is well under 3 KB
// Strip control characters (keep line breaks in the message), trim, cap the length.
const text = (v: unknown, max: number, lines = false) =>
  typeof v === "string" ? v.replace(lines ? /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, "").trim().slice(0, max) : "";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  if (Number(req.headers.get("content-length") || 0) > MAX_BODY) return NextResponse.json({ ok: false, error: "too_large" }, { status: 413 });

  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY) return NextResponse.json({ ok: false, error: "too_large" }, { status: 413 });
    body = JSON.parse(raw);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("not an object");
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot: people never see this field, bots fill it in. Pretend it worked.
  if (text(body.website, 200)) return NextResponse.json({ ok: true });

  const name = text(body.name, 120);
  const phone = cleanPhone(text(body.phone, 30));
  const town = text(body.town, 120);
  const email = text(body.email, 160);
  const message = text(body.message, 2000, true);
  const rawInterest = text(body.interest, 20);
  const interest = (Object.hasOwn(INTERESTS, rawInterest) ? rawInterest : "other") as InterestKey;
  const lang = body.lang === "hi" ? "hi" : "en";

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "required";
  if (!phone) errors.phone = "invalid";
  if (!town) errors.town = "required";
  if (email && !EMAIL_RE.test(email)) errors.email = "invalid";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  // At most 5 enquiries per visitor every 10 minutes: plenty for a person, a wall for a script.
  const rl = await limit("enquiry", req, 5, 600);
  if (!rl.ok) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429, headers: { "Retry-After": String(rl.retryAfter) } });

  const now = new Date().toISOString();
  const enquiry: Enquiry = { id: newId(), createdAt: now, updatedAt: now, name, phone, email, town, interest, message, lang, status: "new", note: "" };
  try {
    await saveNew(enquiry);
  } catch (err) {
    console.error("enquiry save failed", err);
    return NextResponse.json({ ok: false, error: "storage" }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
