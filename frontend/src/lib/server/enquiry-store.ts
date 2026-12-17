import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { del, get, list, put } from "@vercel/blob";
import type { Enquiry, Status } from "@/lib/enquiry";

/**
 * Where enquiries live.
 *  - On Vercel: a private Vercel Blob store, one JSON file per enquiry (enquiries/<id>.json).
 *    Connected through BLOB_READ_WRITE_TOKEN, which Vercel sets when the store is linked.
 *  - Local development without that token: a JSON file in .data/ (gitignored).
 */
const PREFIX = "enquiries/";
const blobOn = () => !!process.env.BLOB_READ_WRITE_TOKEN;
const LOCAL_FILE = path.join(process.cwd(), ".data", "enquiries.json");

function assertStorage() {
  if (!blobOn() && process.env.VERCEL) {
    throw new Error("Enquiry storage is not connected: link a Vercel Blob store to the project.");
  }
}

async function readLocal(): Promise<Enquiry[]> {
  try {
    return JSON.parse(await fs.readFile(LOCAL_FILE, "utf8"));
  } catch {
    return [];
  }
}
async function writeLocal(all: Enquiry[]) {
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, JSON.stringify(all, null, 2));
}

async function writeBlob(e: Enquiry) {
  await put(`${PREFIX}${e.id}.json`, JSON.stringify(e), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

async function readBlob(pathname: string): Promise<Enquiry | null> {
  const res = await get(pathname, { access: "private", useCache: false });
  if (!res || res.statusCode !== 200) return null;
  return (await new Response(res.stream).json()) as Enquiry;
}

export function newId() {
  // Time first so ids sort by arrival; random tail so two at once never clash.
  return `${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}`;
}

export async function saveNew(e: Enquiry) {
  assertStorage();
  if (blobOn()) return writeBlob(e);
  const all = await readLocal();
  all.push(e);
  await writeLocal(all);
}

export async function listAll(): Promise<Enquiry[]> {
  assertStorage();
  let items: Enquiry[];
  if (blobOn()) {
    const paths: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix: PREFIX, cursor, limit: 1000 });
      paths.push(...page.blobs.map((b) => b.pathname));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    items = [];
    for (let i = 0; i < paths.length; i += 32) {
      const batch = await Promise.all(paths.slice(i, i + 32).map(readBlob));
      items.push(...batch.filter((x): x is Enquiry => !!x));
    }
  } else {
    items = await readLocal();
  }
  return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export type Patch = { status?: Status; note?: string; followUp?: string };
const VALID_ID = /^[a-z0-9-]{6,40}$/;

function apply(current: Enquiry, patch: Patch, now: string): Enquiry {
  const next: Enquiry = { ...current, ...patch, updatedAt: now };
  if (patch.followUp === "") delete next.followUp;
  if (patch.status && patch.status !== current.status) {
    const history = current.history?.length ? current.history : [{ at: current.createdAt, status: current.status }];
    next.history = [...history, { at: now, status: patch.status }].slice(-50);
  }
  return next;
}

export async function update(id: string, patch: Patch): Promise<Enquiry | null> {
  assertStorage();
  if (!VALID_ID.test(id)) return null;
  const now = new Date().toISOString();
  if (blobOn()) {
    const current = await readBlob(`${PREFIX}${id}.json`);
    if (!current) return null;
    const next = apply(current, patch, now);
    await writeBlob(next);
    return next;
  }
  const all = await readLocal();
  const i = all.findIndex((e) => e.id === id);
  if (i < 0) return null;
  all[i] = apply(all[i], patch, now);
  await writeLocal(all);
  return all[i];
}

/** Permanently deletes enquiries (for spam and test entries). Returns how many were removed. */
export async function remove(ids: string[]): Promise<number> {
  assertStorage();
  const valid = [...new Set(ids)].filter((id) => VALID_ID.test(id));
  if (!valid.length) return 0;
  if (blobOn()) {
    await del(valid.map((id) => `${PREFIX}${id}.json`));
    return valid.length;
  }
  const all = await readLocal();
  const keep = all.filter((e) => !valid.includes(e.id));
  await writeLocal(keep);
  return all.length - keep.length;
}
