"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { INTERESTS, STATUS_KEYS, STATUSES, type Enquiry, type Status } from "@/lib/enquiry";
import { StatusBadge, fullWhen, phoneHref, prettyPhone } from "./enquiry-bits";

type Props = {
  enquiry: Enquiry;
  position: string;
  onPrev?: () => void;
  onNext?: () => void;
  onClose: () => void;
  onSave: (patch: { status?: Status; note?: string }) => void;
};

/** One enquiry in full: a side panel on desktop, a full-screen sheet on phones. */
export function EnquiryDetail({ enquiry: e, position, onPrev, onNext, onClose, onSave }: Props) {
  const [note, setNote] = useState(e.note);
  const dirty = note !== e.note;
  const panel = useRef<HTMLDivElement>(null);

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

  const interest = INTERESTS[e.interest]?.en ?? e.interest;
  const edited = e.updatedAt !== e.createdAt;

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
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 id="enq-title" className="text-xl font-semibold leading-tight">
                {e.name}
              </h2>
              <p className="mt-1 text-ink-2">
                {e.town}
                {e.lang === "hi" && <span className="ml-2 rounded bg-surface px-1.5 text-xs font-semibold text-ink-3">Sent in Hindi</span>}
              </p>
            </div>
            <StatusBadge status={e.status} />
          </div>

          {/* Actions */}
          <div className="mt-5 grid grid-cols-2 gap-2">
            <a href={phoneHref(e.phone)} className="btn btn-primary justify-center">
              Call {prettyPhone(e.phone)}
            </a>
            {e.email ? (
              <a href={`mailto:${e.email}?subject=${encodeURIComponent("Your enquiry to SITEO")}`} className="btn btn-ghost justify-center">
                Email
              </a>
            ) : (
              <span className="btn btn-ghost cursor-default justify-center text-ink-3 opacity-60">No email given</span>
            )}
          </div>

          {/* Status */}
          <fieldset className="mt-6">
            <legend className="text-xs font-semibold uppercase tracking-wide text-ink-3">Status</legend>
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

          {/* Details */}
          <dl className="mt-6 divide-y divide-line rounded-[var(--radius-sm)] border border-line text-sm">
            <Row label="Interested in">{interest}</Row>
            <Row label="Mobile">
              <a className="link" href={phoneHref(e.phone)}>
                {prettyPhone(e.phone)}
              </a>
            </Row>
            <Row label="Email">
              {e.email ? (
                <a className="link break-all" href={`mailto:${e.email}`}>
                  {e.email}
                </a>
              ) : (
                <span className="text-ink-3">Not given</span>
              )}
            </Row>
            <Row label="Town">{e.town}</Row>
            <Row label="Received">{fullWhen(e.createdAt)}</Row>
            {edited && <Row label="Last change">{fullWhen(e.updatedAt)}</Row>}
          </dl>

          <h3 className="mt-6 text-xs font-semibold uppercase tracking-wide text-ink-3">Their message</h3>
          <p className={clsx("mt-2 whitespace-pre-line rounded-[var(--radius-sm)] bg-surface p-4", !e.message && "text-ink-3")}>{e.message || "No message, only the form fields."}</p>

          <label htmlFor="enq-note" className="mt-6 block text-xs font-semibold uppercase tracking-wide text-ink-3">
            Team note
          </label>
          <textarea
            id="enq-note"
            value={note}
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
        </div>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-3 px-4 py-3 sm:grid-cols-[8rem_1fr]">
      <dt className="text-ink-3">{label}</dt>
      <dd className="min-w-0 font-medium">{children}</dd>
    </div>
  );
}
