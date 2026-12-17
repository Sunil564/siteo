import "server-only";
import { createHash } from "crypto";
import { get, put } from "@vercel/blob";

/**
 * A small fixed-window rate limit per visitor, so nobody can flood the contact form
 * or guess the admin password at speed. Counts live in the private Blob store
 * (ratelimit/<scope>/<hashed ip>.json), so they hold across every server instance.
 * Locally, without a Blob token, they live in memory.
 *
 * If the counter itself cannot be read or written, the request is allowed:
 * a storage hiccup must never stop a real person from sending an enquiry.
 */
type Window = { start: number; count: number };
const memory = new Map<string, Window>();

export function clientIp(req: Request) {
  // On Vercel, x-forwarded-for is set by the platform; its first entry is the visitor.
  const h = req.headers;
  return (h.get("x-vercel-forwarded-for") || h.get("x-forwarded-for") || h.get("x-real-ip") || "unknown").split(",")[0].trim();
}

export async function limit(scope: string, req: Request, max: number, windowSeconds: number): Promise<{ ok: boolean; retryAfter: number }> {
  const key = `ratelimit/${scope}/${createHash("sha256").update(`${scope}|${clientIp(req)}`).digest("hex").slice(0, 24)}.json`;
  const now = Date.now();
  const span = windowSeconds * 1000;
  try {
    let w: Window | null = null;
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const res = await get(key, { access: "private", useCache: false }).catch(() => null);
      if (res && res.statusCode === 200) w = (await new Response(res.stream).json()) as Window;
    } else {
      w = memory.get(key) ?? null;
    }
    if (!w || now - w.start >= span) w = { start: now, count: 0 };
    if (w.count >= max) return { ok: false, retryAfter: Math.ceil((w.start + span - now) / 1000) };
    w.count += 1;
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      await put(key, JSON.stringify(w), { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true });
    } else {
      memory.set(key, w);
    }
    return { ok: true, retryAfter: 0 };
  } catch (err) {
    console.error("rate limit check failed", err);
    return { ok: true, retryAfter: 0 };
  }
}

/** True when a state-changing request comes from this site's own pages (blocks cross-site form posts). */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return req.headers.get("sec-fetch-site") !== "cross-site";
  try {
    return new URL(origin).host === new URL(req.url).host || new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}
