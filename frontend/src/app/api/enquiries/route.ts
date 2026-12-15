import { NextResponse } from "next/server";
import { cleanPhone, INTERESTS, type Enquiry, type InterestKey } from "@/lib/enquiry";
import { newId, saveNew } from "@/lib/server/enquiry-store";

export const runtime = "nodejs";

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot: people never see this field, bots fill it in. Pretend it worked.
  if (text(body.website, 200)) return NextResponse.json({ ok: true });

  const name = text(body.name, 120);
  const phone = cleanPhone(text(body.phone, 30));
  const town = text(body.town, 120);
  const email = text(body.email, 160);
  const message = text(body.message, 2000);
  const interest = (text(body.interest, 20) in INTERESTS ? text(body.interest, 20) : "other") as InterestKey;
  const lang = body.lang === "hi" ? "hi" : "en";

  const errors: Record<string, string> = {};
  if (!name) errors.name = "required";
  if (!phone) errors.phone = "invalid";
  if (!town) errors.town = "required";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "invalid";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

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
