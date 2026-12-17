"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { INTEREST_KEYS, INTERESTS, STATUS_KEYS, STATUSES, type Enquiry, type InterestKey, type Status } from "@/lib/enquiry";
import { EnquiryDetail, type Patch } from "./enquiry-detail";
import { StatusBadge, followUpLabel, fullWhen, isDue, phoneHref, prettyPhone, shortWhen, suspectReason } from "./enquiry-bits";

const PAGE = 25;
const SEEN_KEY = "siteo-admin-last-seen";
type Sort = "newest" | "oldest" | "name" | "followup";
type View = Status | "all" | "due" | "suspect";

export function AdminInbox({ initial, error }: { initial: Enquiry[]; error: string }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [view, setView] = useState<View>("all");
  const [interest, setInterest] = useState<InterestKey | "any">("any");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("newest");
  const [page, setPage] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [saving, setSaving] = useState(0);
  const [failed, setFailed] = useState("");
  const [confirmBulkDelete, setConfirmBulkDelete] = useState(false);
  const [lastSeen, setLastSeen] = useState<string | null>(null);

  // A refresh from the server replaces the list.
  useEffect(() => setItems(initial), [initial]);

  // "New since your last visit": remember when this browser last opened the inbox.
  useEffect(() => {
    setLastSeen(localStorage.getItem(SEEN_KEY));
    const mark = () => localStorage.setItem(SEEN_KEY, new Date().toISOString());
    window.addEventListener("pagehide", mark);
    return () => {
      mark();
      window.removeEventListener("pagehide", mark);
    };
  }, []);

  // Pull new enquiries every 2 minutes while the tab is open and nothing is being edited.
  const busy = saving > 0 || openId !== null || picked.size > 0;
  useEffect(() => {
    if (busy) return;
    const t = setInterval(() => document.visibilityState === "visible" && router.refresh(), 120_000);
    return () => clearInterval(t);
  }, [busy, router]);

  const suspects = useMemo(() => new Map(items.map((e) => [e.id, suspectReason(e)])), [items]);
  const byPhone = useMemo(() => {
    const m = new Map<string, Enquiry[]>();
    for (const e of items) m.set(e.phone, [...(m.get(e.phone) ?? []), e]);
    return m;
  }, [items]);

  const counts = useMemo(() => {
    const c = { all: items.length, due: items.filter(isDue).length, suspect: items.filter((e) => suspects.get(e.id)).length } as Record<View, number>;
    for (const s of STATUS_KEYS) c[s] = items.filter((e) => e.status === s).length;
    return c;
  }, [items, suspects]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const digits = q.replace(/\D/g, "");
    const list = items.filter((e) => {
      if (view === "due" && !isDue(e)) return false;
      if (view === "suspect" && !suspects.get(e.id)) return false;
      if (STATUS_KEYS.includes(view as Status) && e.status !== view) return false;
      if (interest !== "any" && e.interest !== interest) return false;
      if (!q) return true;
      if (digits.length >= 3 && e.phone.replace(/\D/g, "").includes(digits)) return true;
      return [e.name, e.town, e.email, e.message, e.note].some((v) => v?.toLowerCase().includes(q));
    });
    return list.sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "oldest") return a.createdAt.localeCompare(b.createdAt);
      if (sort === "followup") return (a.followUp ?? "9999").localeCompare(b.followUp ?? "9999") || b.createdAt.localeCompare(a.createdAt);
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [items, view, interest, query, sort, suspects]);

  const pages = Math.max(1, Math.ceil(shown.length / PAGE));
  const current = Math.min(page, pages - 1);
  const rows = shown.slice(current * PAGE, current * PAGE + PAGE);
  useEffect(() => setPage(0), [view, interest, query, sort]);

  // Saves run one after another and each sends the whole status + note + follow-up,
  // so a note typed just before a status change is never lost.
  const queue = useRef<Promise<void>>(Promise.resolve());
  const latest = useRef(new Map<string, { status: Status; note: string; followUp: string }>());
  const itemsRef = useRef(items);
  itemsRef.current = items;

  const run = useCallback(
    (task: () => Promise<Response>, onFail: string) => {
      setSaving((n) => n + 1);
      setFailed("");
      queue.current = queue.current.then(async () => {
        try {
          const res = await task();
          if (res.status === 401) return router.refresh();
          if (!res.ok) throw new Error(String(res.status));
        } catch {
          setFailed(onFail);
        } finally {
          setSaving((n) => n - 1);
        }
      });
    },
    [router],
  );

  const save = useCallback(
    (id: string, patch: Patch) => {
      const e = itemsRef.current.find((x) => x.id === id);
      if (!e) return;
      const next = { ...(latest.current.get(id) ?? { status: e.status, note: e.note, followUp: e.followUp ?? "" }), ...patch };
      latest.current.set(id, next);
      const stamp = new Date().toISOString();
      setItems((all) =>
        all.map((x) => {
          if (x.id !== id) return x;
          const history = patch.status && patch.status !== x.status ? [...(x.history?.length ? x.history : [{ at: x.createdAt, status: x.status }]), { at: stamp, status: patch.status }] : x.history;
          return { ...x, ...next, followUp: next.followUp || undefined, history, updatedAt: stamp };
        }),
      );
      run(
        () => fetch(`/api/admin/enquiries/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(next) }),
        "A change did not save. Refresh and try again.",
      );
    },
    [run],
  );

  function removeIds(ids: string[]) {
    if (!ids.length) return;
    setItems((all) => all.filter((e) => !ids.includes(e.id)));
    setPicked(new Set());
    setOpenId((o) => (o && ids.includes(o) ? null : o));
    run(
      () => fetch("/api/admin/enquiries/bulk-delete", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ids }) }),
      "Deleting did not work. Refresh to see what is still there.",
    );
  }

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
  function pickAllSuspects() {
    setPicked(new Set(items.filter((e) => suspects.get(e.id)).map((e) => e.id)));
  }
  useEffect(() => setConfirmBulkDelete(false), [picked]);

  const openIndex = openId ? shown.findIndex((e) => e.id === openId) : -1;
  const open = openIndex >= 0 ? shown[openIndex] : openId ? items.find((e) => e.id === openId) : undefined;
  const isFresh = (e: Enquiry) => !!lastSeen && e.createdAt > lastSeen;
  const repeats = (e: Enquiry) => (byPhone.get(e.phone)?.length ?? 1) - 1;

  const tabs: { key: View; label: string; tone?: string }[] = [
    { key: "all", label: "All" },
    ...STATUS_KEYS.map((s) => ({ key: s as View, label: STATUSES[s].label, tone: STATUSES[s].tone })),
    { key: "due", label: "Call back due", tone: "pink" },
    ...(counts.suspect ? [{ key: "suspect" as View, label: "Suspicious", tone: "pink" }] : []),
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="t-h3">Enquiries</h1>
          <p className="mt-1 text-ink-2">
            From the contact form on siteo.in.{" "}
            {counts.new > 0 ? <strong className="text-ink">{counts.new} waiting for a first call.</strong> : "Everyone has had a first call."}
            {counts.due > 0 && <strong className="text-[var(--pink-ink)]"> {counts.due} call-backs due.</strong>}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-ink-3" aria-live="polite">
            {saving > 0 ? "Saving…" : failed ? <span className="text-[var(--pink-ink)]">{failed}</span> : ""}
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

      {counts.suspect > 0 && view !== "suspect" && (
        <div className="mt-5 flex flex-wrap items-center gap-3 rounded-[var(--radius-sm)] border border-[var(--pink)] bg-[var(--pink-50)] px-4 py-3 text-sm text-[var(--pink-ink)]">
          <span>
            <strong>{counts.suspect} entries look like tests or hacking attempts.</strong> They were stored as plain text and did no harm.
          </span>
          <button type="button" onClick={() => setView("suspect")} className="ml-auto min-h-9 rounded-full bg-white px-3 font-semibold ring-1 ring-[var(--pink)]">
            Review them
          </button>
        </div>
      )}

      {/* Views */}
      <div role="tablist" aria-label="Filter enquiries" className="mt-6 flex gap-1 overflow-x-auto overflow-y-hidden border-b border-line [scrollbar-width:none]">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={view === t.key}
            onClick={() => setView(t.key)}
            className={clsx(
              "-mb-px flex min-h-11 shrink-0 items-center gap-2 border-b-2 px-3 text-sm font-semibold",
              view === t.key ? "border-ink text-ink" : "border-transparent text-ink-3 hover:text-ink",
            )}
          >
            {t.tone && <span className={clsx("tone-dot", `tone-${t.tone}`)} />}
            {t.label}
            <span className={clsx("rounded-full px-2 text-xs", view === t.key ? "bg-ink text-white" : "bg-surface-2 text-ink-2")}>{counts[t.key]}</span>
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
          <option value="followup">Call-back date</option>
          <option value="name">Name A–Z</option>
        </select>
        {view === "suspect" && (
          <button type="button" onClick={pickAllSuspects} className="btn btn-ghost min-h-11 px-4 text-sm">
            Select all {counts.suspect}
          </button>
        )}
        <span className="ml-auto hidden text-sm text-ink-3 sm:block">
          {shown.length} {shown.length === 1 ? "enquiry" : "enquiries"}
        </span>
      </div>

      {/* Bulk bar */}
      {picked.size > 0 && (
        <div className="sticky top-2 z-20 mt-4 flex flex-wrap items-center gap-2 rounded-[var(--radius-sm)] bg-ink px-4 py-2 text-white shadow-lg">
          <span className="text-sm font-semibold">{picked.size} selected</span>
          {confirmBulkDelete ? (
            <>
              <span className="text-sm">Delete {picked.size} for good? This cannot be undone.</span>
              <button type="button" onClick={() => removeIds([...picked])} className="min-h-9 rounded-full bg-[var(--pink)] px-3 text-sm font-semibold text-white">
                Delete for good
              </button>
              <button type="button" onClick={() => setConfirmBulkDelete(false)} className="min-h-9 rounded-full bg-white/10 px-3 text-sm font-semibold">
                Keep them
              </button>
            </>
          ) : (
            <>
              <span className="text-sm opacity-70">Mark as</span>
              {STATUS_KEYS.map((s) => (
                <button key={s} type="button" onClick={() => bulk(s)} className="min-h-9 rounded-full bg-white/10 px-3 text-sm font-semibold hover:bg-white/20">
                  {STATUSES[s].label}
                </button>
              ))}
              <button type="button" onClick={() => setConfirmBulkDelete(true)} className="min-h-9 rounded-full bg-white/10 px-3 text-sm font-semibold text-[#ffb3c7] hover:bg-white/20">
                Delete…
              </button>
            </>
          )}
          <button type="button" onClick={() => setPicked(new Set())} className="ml-auto min-h-9 px-2 text-sm underline-offset-2 hover:underline">
            Clear
          </button>
        </div>
      )}

      {shown.length === 0 ? (
        <div className="card mt-4 p-10 text-center text-ink-2">
          {items.length === 0
            ? "No enquiries yet. They appear here as soon as someone sends the form on the website."
            : view === "due"
              ? "No call-backs due. Set a call-back date inside an enquiry and it shows up here on the day."
              : "No enquiries match this filter."}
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
                <col className="w-[9rem]" />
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
                {rows.map((e) => {
                  const warn = suspects.get(e.id);
                  return (
                    <tr
                      key={e.id}
                      onClick={() => setOpenId(e.id)}
                      className={clsx(
                        "cursor-pointer border-b border-line last:border-0 hover:bg-surface",
                        openId === e.id && "bg-[var(--blue-50)] hover:bg-[var(--blue-50)]",
                        picked.has(e.id) && "bg-surface",
                        e.status === "new" && !warn && "font-semibold",
                        warn && "text-ink-3",
                      )}
                    >
                      <td className="px-3 py-3" onClick={(ev) => ev.stopPropagation()}>
                        <input type="checkbox" checked={picked.has(e.id)} onChange={() => toggle(e.id)} aria-label={`Select ${e.name}`} className="size-4 accent-[var(--ink)]" />
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-ink-2" title={fullWhen(e.createdAt)}>
                        {isFresh(e) && <span className="mr-1.5 inline-block size-2 rounded-full bg-[var(--blue)]" title="New since your last visit" />}
                        {shortWhen(e.createdAt)}
                      </td>
                      <td className="truncate px-3 py-3">
                        <button type="button" className={clsx("max-w-full truncate text-left hover:underline", warn ? "text-ink-3" : "text-ink")} onClick={() => setOpenId(e.id)}>
                          {e.name}
                        </button>
                        <span className="block truncate text-xs font-normal text-ink-3">
                          {warn ? <span className="font-semibold text-[var(--pink-ink)]">⚠ {warn}</span> : <>
                            {e.town}
                            {e.lang === "hi" && " · Hindi"}
                            {repeats(e) > 0 && ` · ${repeats(e) + 1} enquiries`}
                          </>}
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
                        {e.followUp && e.status !== "closed" && (
                          <span className={clsx("mt-1 block text-xs font-medium", isDue(e) ? "text-[var(--pink-ink)]" : "text-ink-3")}>Call {followUpLabel(e.followUp)}</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Phone list */}
          <ul className="card mt-4 divide-y divide-line overflow-hidden p-0 md:hidden">
            {rows.map((e) => {
              const warn = suspects.get(e.id);
              return (
                <li key={e.id} className="flex items-stretch">
                  <label className="flex items-center pl-4" onClick={(ev) => ev.stopPropagation()}>
                    <input type="checkbox" checked={picked.has(e.id)} onChange={() => toggle(e.id)} aria-label={`Select ${e.name}`} className="size-5 accent-[var(--ink)]" />
                  </label>
                  <button type="button" onClick={() => setOpenId(e.id)} className="flex min-w-0 flex-1 items-start gap-3 px-3 py-3 text-left active:bg-surface">
                    <span className="min-w-0 flex-1">
                      <span className={clsx("block truncate", warn ? "text-ink-3" : e.status === "new" ? "font-semibold" : "font-medium")}>
                        {isFresh(e) && <span className="mr-1.5 inline-block size-2 rounded-full bg-[var(--blue)]" />}
                        {e.name}
                      </span>
                      <span className="block truncate text-sm text-ink-3">
                        {warn ? <span className="font-semibold text-[var(--pink-ink)]">⚠ {warn}</span> : `${e.town} · ${INTERESTS[e.interest]?.en ?? e.interest}`}
                      </span>
                      <span className="block text-xs text-ink-3">
                        {shortWhen(e.createdAt)}
                        {e.followUp && e.status !== "closed" && <span className={clsx(isDue(e) && "font-semibold text-[var(--pink-ink)]")}> · Call {followUpLabel(e.followUp)}</span>}
                      </span>
                    </span>
                    <StatusBadge status={e.status} />
                  </button>
                </li>
              );
            })}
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
          others={(byPhone.get(open.phone) ?? []).filter((o) => o.id !== open.id)}
          onPrev={openIndex > 0 ? () => setOpenId(shown[openIndex - 1].id) : undefined}
          onNext={openIndex >= 0 && openIndex < shown.length - 1 ? () => setOpenId(shown[openIndex + 1].id) : undefined}
          onOpen={setOpenId}
          onClose={() => setOpenId(null)}
          onSave={(patch) => save(open.id, patch)}
          onDelete={() => removeIds([open.id])}
        />
      )}
    </div>
  );
}
