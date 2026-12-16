"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { INTEREST_KEYS, INTERESTS, STATUS_KEYS, STATUSES, type Enquiry, type InterestKey, type Status } from "@/lib/enquiry";
import { EnquiryDetail } from "./enquiry-detail";
import { StatusBadge, phoneHref, prettyPhone, shortWhen, fullWhen } from "./enquiry-bits";

const PAGE = 25;
type Sort = "newest" | "oldest" | "name";
type Patch = { status?: Status; note?: string };

export function AdminInbox({ initial, error }: { initial: Enquiry[]; error: string }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<Status | "all">("all");
  const [interest, setInterest] = useState<InterestKey | "any">("any");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("newest");
  const [page, setPage] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [saving, setSaving] = useState(0);
  const [failed, setFailed] = useState(false);

  // A refresh from the server replaces the list.
  useEffect(() => setItems(initial), [initial]);

  const counts = useMemo(() => {
    const c = { all: items.length } as Record<Status | "all", number>;
    for (const s of STATUS_KEYS) c[s] = items.filter((e) => e.status === s).length;
    return c;
  }, [items]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const digits = q.replace(/\D/g, "");
    const list = items.filter((e) => {
      if (filter !== "all" && e.status !== filter) return false;
      if (interest !== "any" && e.interest !== interest) return false;
      if (!q) return true;
      if (digits.length >= 3 && e.phone.replace(/\D/g, "").includes(digits)) return true;
      return [e.name, e.town, e.email, e.message, e.note].some((v) => v?.toLowerCase().includes(q));
    });
    return list.sort((a, b) =>
      sort === "name" ? a.name.localeCompare(b.name) : sort === "oldest" ? a.createdAt.localeCompare(b.createdAt) : b.createdAt.localeCompare(a.createdAt),
    );
  }, [items, filter, interest, query, sort]);

  const pages = Math.max(1, Math.ceil(shown.length / PAGE));
  const current = Math.min(page, pages - 1);
  const rows = shown.slice(current * PAGE, current * PAGE + PAGE);
  useEffect(() => setPage(0), [filter, interest, query, sort]);

  // Saves run one after another and each sends the whole status + note,
  // so a note typed just before a status change is never lost.
  const queue = useRef<Promise<void>>(Promise.resolve());
  const latest = useRef(new Map<string, { status: Status; note: string }>());
  const itemsRef = useRef(items);
  itemsRef.current = items;

  const save = useCallback(
    (id: string, patch: Patch) => {
      const e = itemsRef.current.find((x) => x.id === id);
      if (!e) return;
      const next = { ...(latest.current.get(id) ?? { status: e.status, note: e.note }), ...patch };
      latest.current.set(id, next);
      const stamp = new Date().toISOString();
      setItems((all) => all.map((x) => (x.id === id ? { ...x, ...next, updatedAt: stamp } : x)));
      setFailed(false);
      setSaving((n) => n + 1);
      queue.current = queue.current.then(async () => {
        try {
          const res = await fetch(`/api/admin/enquiries/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(next) });
          if (res.status === 401) return router.refresh();
          if (!res.ok) throw new Error(String(res.status));
        } catch {
          setFailed(true);
        } finally {
          setSaving((n) => n - 1);
        }
      });
    },
    [router],
  );

  function bulk(status: Status) {
    for (const id of picked) save(id, { status });
    setPicked(new Set());
  }

  const allPicked = rows.length > 0 && rows.every((r) => picked.has(r.id));
  function toggleAll() {
    setPicked((p) => {
      const n = new Set(p);
      if (allPicked) rows.forEach((r) => n.delete(r.id));
      else rows.forEach((r) => n.add(r.id));
      return n;
    });
  }
  function toggle(id: string) {
    setPicked((p) => {
      const n = new Set(p);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }

  const openIndex = openId ? shown.findIndex((e) => e.id === openId) : -1;
  const open = openIndex >= 0 ? shown[openIndex] : openId ? items.find((e) => e.id === openId) : undefined;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="t-h3">Enquiries</h1>
          <p className="mt-1 text-ink-2">
            From the contact form on siteo.in. {counts.new > 0 ? <strong className="text-ink">{counts.new} waiting for a call.</strong> : "Everyone has been called."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-ink-3" aria-live="polite">
            {saving > 0 ? "Saving…" : failed ? <span className="text-[var(--pink-ink)]">A change did not save. Try again.</span> : ""}
          </span>
          <button type="button" className="btn btn-ghost min-h-10 px-4 text-sm" onClick={() => router.refresh()}>
            Refresh
          </button>
          <a className="btn btn-ghost min-h-10 px-4 text-sm" href="/api/admin/export">
            Download CSV
          </a>
        </div>
      </div>

      {error && <p className="card mt-6 border-[var(--pink)] p-5 text-[var(--pink-ink)]">{error}</p>}

      {/* Status tabs */}
      <div role="tablist" aria-label="Filter by status" className="mt-6 flex gap-1 overflow-x-auto overflow-y-hidden border-b [scrollbar-width:none] border-line">
        {(["all", ...STATUS_KEYS] as const).map((s) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={filter === s}
            onClick={() => setFilter(s)}
            className={clsx(
              "-mb-px flex min-h-11 shrink-0 items-center gap-2 border-b-2 px-3 text-sm font-semibold",
              filter === s ? "border-ink text-ink" : "border-transparent text-ink-3 hover:text-ink",
            )}
          >
            {s !== "all" && <span className={clsx("tone-dot", `tone-${STATUSES[s].tone}`)} />}
            {s === "all" ? "All" : STATUSES[s].label}
            <span className={clsx("rounded-full px-2 text-xs", filter === s ? "bg-ink text-white" : "bg-surface-2 text-ink-2")}>{counts[s]}</span>
          </button>
        ))}
      </div>

      {/* Tools */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, phone, town, message"
          aria-label="Search enquiries"
          className="min-h-11 w-full rounded-[var(--radius-sm)] border border-line bg-white px-3 text-sm outline-none focus:border-[var(--blue)] sm:w-80"
        />
        <select
          value={interest}
          onChange={(e) => setInterest(e.target.value as InterestKey | "any")}
          aria-label="Filter by interest"
          className="min-h-11 flex-1 rounded-[var(--radius-sm)] border border-line bg-white px-3 text-sm sm:flex-none"
        >
          <option value="any">All interests</option>
          {INTEREST_KEYS.map((k) => (
            <option key={k} value={k}>
              {INTERESTS[k].en}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          aria-label="Sort"
          className="min-h-11 flex-1 rounded-[var(--radius-sm)] border border-line bg-white px-3 text-sm sm:flex-none"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="name">Name A–Z</option>
        </select>
        <span className="ml-auto hidden text-sm text-ink-3 sm:block">
          {shown.length} {shown.length === 1 ? "enquiry" : "enquiries"}
        </span>
      </div>

      {/* Bulk bar */}
      {picked.size > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-[var(--radius-sm)] bg-ink px-4 py-2 text-white">
          <span className="text-sm font-semibold">{picked.size} selected</span>
          <span className="text-sm opacity-70">Mark as</span>
          {STATUS_KEYS.map((s) => (
            <button key={s} type="button" onClick={() => bulk(s)} className="min-h-9 rounded-full bg-white/10 px-3 text-sm font-semibold hover:bg-white/20">
              {STATUSES[s].label}
            </button>
          ))}
          <button type="button" onClick={() => setPicked(new Set())} className="ml-auto min-h-9 px-2 text-sm underline-offset-2 hover:underline">
            Clear
          </button>
        </div>
      )}

      {shown.length === 0 ? (
        <div className="card mt-4 p-10 text-center text-ink-2">
          {items.length === 0 ? "No enquiries yet. They appear here as soon as someone sends the form on the website." : "No enquiries match this filter."}
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="card mt-4 hidden overflow-hidden p-0 md:block">
            <table className="w-full table-fixed text-left text-sm">
              <colgroup>
                <col className="w-11" />
                <col className="w-[10.5rem]" />
                <col />
                <col className="w-[9.5rem]" />
                <col className="w-[10rem]" />
                <col className="hidden xl:table-column" />
                <col className="w-[8rem]" />
              </colgroup>
              <thead className="border-b border-line bg-surface text-xs font-semibold uppercase tracking-wide text-ink-3">
                <tr>
                  <th className="px-3 py-3">
                    <input type="checkbox" checked={allPicked} onChange={toggleAll} aria-label="Select all on this page" className="size-4 accent-[var(--ink)]" />
                  </th>
                  <th className="px-3 py-3">Received</th>
                  <th className="px-3 py-3">Name</th>
                  <th className="px-3 py-3">Phone</th>
                  <th className="px-3 py-3">Interest</th>
                  <th className="hidden px-3 py-3 xl:table-cell">Message</th>
                  <th className="px-3 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((e) => (
                  <tr
                    key={e.id}
                    onClick={() => setOpenId(e.id)}
                    className={clsx(
                      "cursor-pointer border-b border-line last:border-0 hover:bg-surface",
                      openId === e.id && "bg-[var(--blue-50)] hover:bg-[var(--blue-50)]",
                      e.status === "new" && "font-semibold",
                    )}
                  >
                    <td className="px-3 py-3" onClick={(ev) => ev.stopPropagation()}>
                      <input type="checkbox" checked={picked.has(e.id)} onChange={() => toggle(e.id)} aria-label={`Select ${e.name}`} className="size-4 accent-[var(--ink)]" />
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-ink-2" title={fullWhen(e.createdAt)}>
                      {shortWhen(e.createdAt)}
                    </td>
                    <td className="truncate px-3 py-3">
                      <button type="button" className="text-left text-ink hover:underline" onClick={() => setOpenId(e.id)}>
                        {e.name}
                      </button>
                      <span className="block truncate text-xs font-normal text-ink-3">
                        {e.town}
                        {e.lang === "hi" && " · Hindi"}
                      </span>
                    </td>
                    <td className="px-3 py-3" onClick={(ev) => ev.stopPropagation()}>
                      <a className="link font-medium" href={phoneHref(e.phone)}>
                        {prettyPhone(e.phone)}
                      </a>
                    </td>
                    <td className="truncate px-3 py-3 font-normal text-ink-2">{INTERESTS[e.interest]?.en ?? e.interest}</td>
                    <td className="hidden truncate px-3 py-3 font-normal text-ink-3 xl:table-cell">{e.message || "—"}</td>
                    <td className="px-3 py-3">
                      <StatusBadge status={e.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Phone list */}
          <ul className="card mt-4 divide-y divide-line overflow-hidden p-0 md:hidden">
            {rows.map((e) => (
              <li key={e.id}>
                <button type="button" onClick={() => setOpenId(e.id)} className="flex w-full items-start gap-3 px-4 py-3 text-left active:bg-surface">
                  <span className="min-w-0 flex-1">
                    <span className={clsx("block truncate", e.status === "new" ? "font-semibold" : "font-medium")}>{e.name}</span>
                    <span className="block truncate text-sm text-ink-3">
                      {e.town} · {INTERESTS[e.interest]?.en ?? e.interest}
                    </span>
                    <span className="block text-xs text-ink-3">{shortWhen(e.createdAt)}</span>
                  </span>
                  <StatusBadge status={e.status} />
                </button>
              </li>
            ))}
          </ul>

          {pages > 1 && (
            <div className="mt-4 flex items-center justify-between gap-3 text-sm">
              <span className="text-ink-3">
                {current * PAGE + 1}–{Math.min(shown.length, current * PAGE + PAGE)} of {shown.length}
              </span>
              <div className="flex gap-2">
                <button type="button" disabled={current === 0} onClick={() => setPage(current - 1)} className="btn btn-ghost min-h-10 px-4 text-sm disabled:opacity-40">
                  Previous
                </button>
                <button type="button" disabled={current >= pages - 1} onClick={() => setPage(current + 1)} className="btn btn-ghost min-h-10 px-4 text-sm disabled:opacity-40">
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {open && (
        <EnquiryDetail
          key={open.id}
          enquiry={open}
          position={openIndex >= 0 ? `${openIndex + 1} of ${shown.length}` : ""}
          onPrev={openIndex > 0 ? () => setOpenId(shown[openIndex - 1].id) : undefined}
          onNext={openIndex >= 0 && openIndex < shown.length - 1 ? () => setOpenId(shown[openIndex + 1].id) : undefined}
          onClose={() => setOpenId(null)}
          onSave={(patch) => save(open.id, patch)}
        />
      )}
    </div>
  );
}
