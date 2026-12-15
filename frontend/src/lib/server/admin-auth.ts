import "server-only";
import { createHash, createHmac, scryptSync, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

/**
 * One shared admin password.
 *  - Production: ADMIN_PASSWORD_HASH = "scrypt$<salt>$<hex>", so the password itself is
 *    never stored on Vercel. Make one with:  node scripts/admin-password.mjs
 *  - Local development: ADMIN_PASSWORD in .env.local also works.
 * Signing in sets an httpOnly cookie for 7 days, signed with a key derived from server
 * secrets (the stored hash plus the Blob token). Changing the password signs everyone out.
 */
export const COOKIE = "siteo_admin";
const MAX_AGE = 60 * 60 * 24 * 7;

const sha = (s: string) => createHash("sha256").update(s).digest();
const same = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

function config() {
  const stored = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (stored) {
    const [scheme, salt, hex] = stored.split("$");
    if (scheme === "scrypt" && salt && hex) return { kind: "hash" as const, salt, hash: Buffer.from(hex, "hex"), id: stored };
  }
  const plain = process.env.ADMIN_PASSWORD;
  if (plain && plain.length >= 8) return { kind: "plain" as const, plain, id: plain };
  return null;
}

function signingKey(id: string) {
  return sha(`siteo-admin-session|${id}|${process.env.BLOB_READ_WRITE_TOKEN ?? ""}`);
}
const sign = (payload: string, key: Buffer) => createHmac("sha256", key).update(payload).digest("base64url");

export function passwordConfigured() {
  return !!config();
}

export function checkPassword(input: string) {
  const c = config();
  if (!c || !input) return false;
  if (c.kind === "plain") return same(sha(input), sha(c.plain));
  return same(scryptSync(input, c.salt, c.hash.length), c.hash);
}

export function sessionValue() {
  const exp = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  return `${exp}.${sign(exp, signingKey(config()!.id))}`;
}

export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: MAX_AGE,
};

export async function isAdmin() {
  const c = config();
  if (!c) return false;
  const value = (await cookies()).get(COOKIE)?.value ?? "";
  const [exp, sig] = value.split(".");
  if (!exp || !sig || Number(exp) * 1000 < Date.now()) return false;
  return same(Buffer.from(sig), Buffer.from(sign(exp, signingKey(c.id))));
}
