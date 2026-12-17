"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { INTERESTS, STATUS_KEYS, STATUSES, type Enquiry, type Status } from "@/lib/enquiry";
import { StatusBadge, addDays, followUpLabel, fullWhen, phoneHref, prettyPhone, shortWhen, suspectReason, whatsappHref } from "./enquiry-bits";

export type Patch = { status?: Status; note?: string; followUp?: string };

type Props = {
  enquiry: Enquiry;
  position: string;
  others: Enquiry[];
  onPrev?: () => void;
  onNext?: () => void;
  onOpen: (id: string) => void;
  onClose: () => void;
  onSave: (patch: Patch) => void;
  onDelete: () => void;
};

/** One enquiry in full: a side panel on desktop, a full-screen sheet on phones. */
export function EnquiryDetail({ enquiry: e, position, others, onPrev, onNext, onOpen, onClose, onSave, onDelete }: Props) {
  const [note, setNote] = useState(e.note);
  const [copied, setCopied] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const dirty = note !== e.note;
  const panel = useRef<HTMLDivElement>(null);
  const warning = suspectReason(e);

  // Keyboard: Escape closes, arrows (outside text fields) move between enquiries.
  useEffect(() => {
    function onKey(ev: KeyboardEvent) {
      const typing = (ev.target as HTMLElement)?.closest("textarea, input, select");
      if (ev.key === "Escape") onClose();
      else if (!typing && (ev.key === "ArrowDown" || ev.key === "j") && onNext) onNext();
      else if (!typing && (ev.key === "ArrowUp" || ev.key === "k") && onPrev) onPrev();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, onNext, onPrev]);

  useEffect(() => panel.current?.focus(), []);

  // Leaving with an unsaved note keeps it.
  const noteRef = useRef(note);
  noteRef.current = note;
  const saved = useRef(e.note);
  useEffect(
    () => () => {
      if (noteRef.current !== saved.current) onSave({ note: noteRef.current });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  function saveNote() {
    saved.current = note;
    onSave({ note });
  }

  async function copyPhone() {
    try {
      await navigator.clipboard.writeText(e.phone);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked: the number is on screen anyway */
    }
  }

  const interest = INTERESTS[e.interest]?.en ?? e.interest;
  const history = e.history?.length ? e.history : [{ at: e.createdAt, status: "new" as Status }];
  const label = "text-xs font-semibold uppercase tracking-wide text-ink-3";

  return (
    <div className="fixed inset-0 z-40" role="dialog" aria-modal="true" aria-labelledby="enq-title">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 hidden cursor-default bg-ink/25 md:block" />
      <div
        ref={panel}
        tabIndex={-1}
        className="absolute inset-0 flex flex-col bg-white shadow-2xl outline-none md:inset-y-0 md:left-auto md:right-0 md:w-[30rem] md:border-l md:border-line"
      >
        {/* Header */}
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <button type="button" onClick={onClose} className="btn btn-ghost min-h-10 px-3 text-sm">
            Close
          </button>
          <span className="ml-auto text-sm text-ink-3">{position}</span>
          <button type="button" onClick={onPrev} disabled={!onPrev} aria-label="Previous enquiry" className="btn btn-ghost min-h-10 px-3 text-sm disabled:opacity-40">
            ↑
          </button>
          <button type="button" onClick={onNext} disabled={!onNext} aria-label="Next enquiry" className="btn btn-ghost min-h-10 px-3 text-sm disabled:opacity-40">
            ↓
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {warning && (
            <div className="mb-5 rounded-[var(--radius-sm)] border border-[var(--pink)] bg-[var(--pink-50)] p-4 text-sm text-[var(--pink-ink)]" role="note">
              <strong className="block">Probably not a real enquiry</strong>
              {warning}. It was stored as plain text and did no harm. Delete it if you agree.
            </div>
          )}

          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 id="enq-title" className="break-words text-xl font-semibold leading-tight">
                {e.name}
              </h2>
              <p className="mt-1 break-words text-ink-2">
                {e.town}
                {e.lang === "hi" && <span className="ml-2 rounded bg-surface px-1.5 text-xs font-semibold text-ink-3">Sent in Hindi</span>}
              </p>
            </div>
            <StatusBadge status={e.status} />
          </div>

          {/* Actions */}
          <div className="mt-5 grid grid-cols-2 gap-2">
            <a href={phoneHref(e.phone)} className="btn btn-primary col-span-2 justify-center">
              Call {prettyPhone(e.phone)}
            </a>
            <a href={whatsappHref(e.phone)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost justify-center">
              WhatsApp
            </a>
            <button type="button" onClick={copyPhone} className="btn btn-ghost justify-center">
              {copied ? "Copied" : "Copy number"}
            </button>
            {e.email && (
              <a href={`mailto:${encodeURIComponent(e.email)}?subject=${encodeURIComponent("Your enquiry to SITEO")}`} className="btn btn-ghost col-span-2 justify-center">
                Email {e.email}
              </a>
            )}
          </div>

          {/* Status */}
          <fieldset className="mt-6">
            <legend className={label}>Status</legend>
            <div className="mt-2 grid grid-cols-4 gap-1 rounded-[var(--radius-sm)] bg-surface p-1">
              {STATUS_KEYS.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={e.status === s}
                  onClick={() => e.status !== s && onSave({ status: s })}
                  className={clsx(
                    "min-h-10 rounded-[8px] text-sm font-semibold",
                    `tone-${STATUSES[s].tone}`,
                    e.status === s ? "bg-white text-[var(--tone-ink)] shadow-sm ring-1 ring-[var(--tone)]" : "text-ink-2 hover:bg-white/70",
                  )}
                >
                  {STATUSES[s].label}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Follow-up */}
          <fieldset className="mt-6">
            <legend className={label}>Call back on</legend>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {[
                ["Tomorrow", 1],
                ["In 3 days", 3],
                ["Next week", 7],
              ].map(([text, days]) => (
                <button
                  key={text}
                  type="button"
                  onClick={() => onSave({ followUp: addDays(days as number) })}
                  aria-pressed={e.followUp === addDays(days as number)}
                  className={clsx(
                    "min-h-10 rounded-full border px-3 text-sm font-semibold",
                    e.followUp === addDays(days as number) ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-2 hover:border-ink-3",
                  )}
                >
                  {text}
                </button>
              ))}
              <input
                type="date"
                aria-label="Pick a call-back date"
                value={e.followUp ?? ""}
                min={addDays(0)}
                onChange={(ev) => onSave({ followUp: ev.target.value })}
                className="min-h-10 rounded-full border border-line bg-white px-3 text-sm"
              />
              {e.followUp && (
                <button type="button" onClick={() => onSave({ followUp: "" })} className="min-h-10 px-2 text-sm text-ink-3 underline-offset-2 hover:underline">
                  Clear
                </button>
              )}
            </div>
            {e.followUp && <p className="mt-2 text-sm font-medium text-ink-2">Reminder: {followUpLabel(e.followUp)}</p>}
          </fieldset>

          {/* Details */}
          <dl className="mt-6 divide-y divide-line rounded-[var(--radius-sm)] border border-line text-sm">
            <Row label="Interested in">{interest}</Row>
            <Row label="Mobile">
              <a className="link" href={phoneHref(e.phone)}>
                {prettyPhone(e.phone)}
              </a>
            </Row>
            <Row label="Email">{e.email ? <span className="break-all">{e.email}</span> : <span className="text-ink-3">Not given</span>}</Row>
            <Row label="Town">{e.town}</Row>
            <Row label="Received">{fullWhen(e.createdAt)}</Row>
          </dl>

          <h3 className={clsx(label, "mt-6")}>Their message</h3>
          <p className={clsx("mt-2 max-h-64 overflow-y-auto whitespace-pre-line break-words rounded-[var(--radius-sm)] bg-surface p-4", !e.message && "text-ink-3")}>
            {e.message || "No message, only the form fields."}
          </p>

          {others.length > 0 && (
            <>
              <h3 className={clsx(label, "mt-6")}>Also sent from this number</h3>
              <ul className="mt-2 divide-y divide-line rounded-[var(--radius-sm)] border border-line text-sm">
                {others.map((o) => (
                  <li key={o.id}>
                    <button type="button" onClick={() => onOpen(o.id)} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-surface">
                      <span>
                        <span className="font-medium">{INTERESTS[o.interest]?.en ?? o.interest}</span>
                        <span className="block text-xs text-ink-3">{shortWhen(o.createdAt)}</span>
                      </span>
                      <StatusBadge status={o.status} />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          <label htmlFor="enq-note" className={clsx(label, "mt-6 block")}>
            Team note
          </label>
          <textarea
            id="enq-note"
            value={note}
            maxLength={2000}
            onChange={(ev) => setNote(ev.target.value)}
            onBlur={() => dirty && saveNote()}
            rows={4}
            placeholder="Who called, when, and what was agreed"
            className="mt-2 block w-full rounded-[var(--radius-sm)] border border-line bg-white px-3 py-2 text-base outline-none focus:border-[var(--blue)]"
          />
          <div className="mt-2 flex items-center justify-between gap-3">
            <span className="text-xs text-ink-3">{dirty ? "Not saved yet" : e.note ? "Saved" : ""}</span>
            <button type="button" onClick={saveNote} disabled={!dirty} className="btn btn-primary min-h-10 px-4 text-sm disabled:opacity-40">
              Save note
            </button>
          </div>

          <h3 className={clsx(label, "mt-6")}>History</h3>
          <ol className="mt-2 grid gap-2 text-sm">
            {[...history].reverse().map((h, i) => (
              <li key={`${h.at}-${i}`} className="flex items-center gap-3">
                <StatusBadge status={h.status} />
                <span className="text-ink-3">{i === history.length - 1 ? "Received" : "Changed"} {fullWhen(h.at)}</span>
              </li>
            ))}
          </ol>

          {/* Delete */}
          <div className="mt-8 border-t border-line pt-5">
            {confirmDelete ? (
              <div className="rounded-[var(--radius-sm)] border border-[var(--pink)] p-4">
                <p className="text-sm font-semibold">Delete this enquiry for good?</p>
                <p className="mt-1 text-sm text-ink-2">It cannot be brought back. Use this for spam and test entries.</p>
                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={onDelete} className="btn min-h-10 bg-[var(--pink-ink)] px-4 text-sm text-white">
                    Delete for good
                  </button>
                  <button type="button" onClick={() => setConfirmDelete(false)} className="btn btn-ghost min-h-10 px-4 text-sm">
                    Keep it
                  </button>
                </div>
              </div>
            ) : (
              <button type="button" onClick={() => setConfirmDelete(true)} className="text-sm font-semibold text-[var(--pink-ink)] underline-offset-2 hover:underline">
                Delete enquiry…
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-3 px-4 py-3 sm:grid-cols-[8rem_1fr]">
      <dt className="text-ink-3">{label}</dt>
      <dd className="min-w-0 break-words font-medium">{children}</dd>
    </div>
  );
}
