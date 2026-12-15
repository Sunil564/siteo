"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { SiteoLogo } from "@/components/brand/logo";
import { INTERESTS, STATUS_KEYS, STATUSES, type Enquiry, type Status } from "@/lib/enquiry";

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

export function AdminInbox({ initial, error }: { initial: Enquiry[]; error: string }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<Status | "all">("new");
  const [query, setQuery] = useState("");
  const [saving, setSaving] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);

  const counts = useMemo(() => {
    const c = { all: items.length } as Record<Status | "all", number>;
    for (const s of STATUS_KEYS) c[s] = items.filter((e) => e.status === s).length;
    return c;
  }, [items]);

  const shown = items.filter((e) => {
    if (filter !== "all" && e.status !== filter) return false;
    const q = query.trim().toLowerCase();
    return !q || [e.name, e.phone, e.town, e.email, e.message, e.note].some((v) => v?.toLowerCase().includes(q));
  });

  // Saves run one after another, and each sends the whole status + note, so a note
  // typed just before a status change is never overwritten by it.
  const queue = useRef<Promise<void>>(Promise.resolve());
  const latest = useRef(new Map<string, { status: Status; note: string }>());

  function save(id: string, patch: { status?: Status; note?: string }) {
    const current = items.find((e) => e.id === id);
    if (!current) return;
    const base = latest.current.get(id) ?? { status: current.status, note: current.note };
    const next = { ...base, ...patch };
    latest.current.set(id, next);
    setItems((all) => all.map((e) => (e.id === id ? { ...e, ...next } : e)));
    setFailed(null);
    queue.current = queue.current.then(async () => {
      setSaving(id);
      try {
        const res = await fetch(`/api/admin/enquiries/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(next) });
        if (res.status === 401) return router.refresh();
        if (!res.ok) throw new Error(String(res.status));
      } catch {
        setFailed(id);
      } finally {
        setSaving(null);
      }
    });
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  return (
    <div className="min-h-[100svh] bg-soft">
      <header className="border-b border-line bg-white">
        <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-4">
            <SiteoLogo className="w-28" />
            <span className="font-semibold text-ink-2">Enquiries</span>
          </div>
          <div className="flex gap-2">
            <button type="button" className="btn btn-ghost" onClick={() => router.refresh()}>
              Refresh
            </button>
            <a className="btn btn-ghost" href="/api/admin/export">
              Download CSV
            </a>
            <button type="button" className="btn btn-ghost" onClick={logout}>
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="wrap py-8">
        {error && <p className="card mb-6 border-[var(--pink)] p-5 text-[var(--pink-ink)]">{error}</p>}

        <div className="flex flex-wrap items-center gap-2">
          {(["all", ...STATUS_KEYS] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              aria-pressed={filter === s}
              className={clsx("min-h-11 rounded-full border px-4 text-sm font-semibold", filter === s ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-2")}
            >
              {s === "all" ? "All" : STATUSES[s].label} <span className="opacity-70">{counts[s]}</span>
            </button>
          ))}
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, phone, town"
            aria-label="Search enquiries"
            className="ml-auto min-h-11 w-full rounded-full border border-line bg-white px-4 text-sm outline-none focus:border-[var(--blue)] sm:w-72"
          />
        </div>

        {shown.length === 0 ? (
          <p className="card mt-6 p-8 text-center text-ink-2">
            {items.length === 0 ? "No enquiries yet. They appear here as soon as someone sends the form on the website." : "Nothing here for this filter."}
          </p>
        ) : (
          <ul className="mt-6 grid gap-3">
            {shown.map((e) => (
              <li key={e.id} className={clsx("card grid gap-5 p-5 md:grid-cols-12 md:p-6", `tone-${STATUSES[e.status].tone}`)}>
                <div className="md:col-span-7">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-lg font-semibold">{e.name}</span>
                    <span className="text-sm text-ink-3">{e.town}</span>
                    <span className="text-sm text-ink-3">· {when(e.createdAt)}</span>
                    {e.lang === "hi" && <span className="rounded bg-surface px-1.5 text-xs font-semibold text-ink-3">Hindi</span>}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-medium">
                    <a className="link" href={`tel:${e.phone.startsWith("+") ? e.phone : "+91" + e.phone}`}>
                      {e.phone}
                    </a>
                    {e.email && (
                      <a className="link break-all" href={`mailto:${e.email}`}>
                        {e.email}
                      </a>
                    )}
                  </div>
                  <p className="mt-3 inline-block rounded-full bg-[var(--tone-50)] px-3 py-1 text-sm font-semibold text-[var(--tone-ink)]">
                    {INTERESTS[e.interest]?.en ?? e.interest}
                  </p>
                  {e.message && <p className="mt-3 whitespace-pre-line text-ink-2">{e.message}</p>}
                </div>
                <div className="grid content-start gap-3 md:col-span-5">
                  <label className="text-sm font-semibold text-ink-3">
                    Status
                    <select
                      value={e.status}
                      onChange={(ev) => save(e.id, { status: ev.target.value as Status })}
                      className="mt-1 block min-h-11 w-full rounded-[var(--radius-sm)] border border-line bg-white px-3 text-base font-semibold text-ink"
                    >
                      {STATUS_KEYS.map((s) => (
                        <option key={s} value={s}>
                          {STATUSES[s].label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-sm font-semibold text-ink-3">
                    Team note
                    <textarea
                      defaultValue={e.note}
                      rows={2}
                      placeholder="Who called, what was agreed"
                      onBlur={(ev) => ev.target.value !== e.note && save(e.id, { note: ev.target.value })}
                      className="mt-1 block w-full rounded-[var(--radius-sm)] border border-line bg-white px-3 py-2 text-base font-normal text-ink"
                    />
                  </label>
                  <p className="min-h-5 text-xs text-ink-3" aria-live="polite">
                    {saving === e.id ? "Saving…" : failed === e.id ? <span className="text-[var(--pink-ink)]">Could not save. Try again.</span> : e.updatedAt !== e.createdAt ? `Updated ${when(e.updatedAt)}` : ""}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
