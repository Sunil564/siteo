import clsx from "clsx";
import { STATUSES, type Status } from "@/lib/enquiry";

const IST = "Asia/Kolkata";

export const fullWhen = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { timeZone: IST, weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

const dayKey = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: IST });

/** "Today, 3:45 pm", "Yesterday, 9:10 am", "12 Dec" or "12 Dec 2025". */
export function shortWhen(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const time = d.toLocaleTimeString("en-IN", { timeZone: IST, hour: "numeric", minute: "2-digit" });
  if (dayKey(d) === dayKey(now)) return `Today, ${time}`;
  if (dayKey(d) === dayKey(new Date(now.getTime() - 864e5))) return `Yesterday, ${time}`;
  const sameYear = d.toLocaleDateString("en-IN", { timeZone: IST, year: "numeric" }) === now.toLocaleDateString("en-IN", { timeZone: IST, year: "numeric" });
  return d.toLocaleDateString("en-IN", { timeZone: IST, day: "numeric", month: "short", ...(sameYear ? {} : { year: "numeric" }) });
}

export const phoneHref = (p: string) => `tel:${p.startsWith("+") ? p : "+91" + p}`;
export const prettyPhone = (p: string) => (/^\d{10}$/.test(p) ? `${p.slice(0, 5)} ${p.slice(5)}` : p);

export function StatusBadge({ status }: { status: Status }) {
  const s = STATUSES[status];
  return (
    <span className={clsx("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--tone-50)] px-2.5 py-1 text-xs font-semibold text-[var(--tone-ink)]", `tone-${s.tone}`)}>
      <span className="size-1.5 rounded-full bg-[var(--tone)]" />
      {s.label}
    </span>
  );
}
