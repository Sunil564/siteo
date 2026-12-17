import clsx from "clsx";
import { STATUSES, type Enquiry, type Status } from "@/lib/enquiry";

const IST = "Asia/Kolkata";

export const fullWhen = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { timeZone: IST, weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

/** YYYY-MM-DD in India time. */
export const dayKey = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: IST });
export const todayKey = () => dayKey(new Date());
export const addDays = (n: number) => dayKey(new Date(Date.now() + n * 864e5));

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

/** "Today", "Tomorrow", "Overdue · 12 Dec" or "18 Dec", for a YYYY-MM-DD follow-up date. */
export function followUpLabel(day: string) {
  const today = todayKey();
  const nice = new Date(`${day}T12:00:00+05:30`).toLocaleDateString("en-IN", { timeZone: IST, day: "numeric", month: "short" });
  if (day === today) return "Today";
  if (day === addDays(1)) return "Tomorrow";
  if (day < today) return `Overdue · ${nice}`;
  return nice;
}

/** Follow-up is due today or earlier, and the enquiry is still open. */
export const isDue = (e: Enquiry) => !!e.followUp && e.followUp <= todayKey() && e.status !== "closed";

export const phoneHref = (p: string) => `tel:${p.startsWith("+") ? p : "+91" + p}`;
export const whatsappHref = (p: string) => `https://wa.me/${p.startsWith("+") ? p.slice(1) : "91" + p}`;
export const prettyPhone = (p: string) => (/^\d{10}$/.test(p) ? `${p.slice(0, 5)} ${p.slice(5)}` : p);

/**
 * Signs that an entry is a test, a security scan or spam rather than a person:
 * code-like characters in the name, "test" markers, example.com addresses, made-up numbers.
 * Only a hint for the team; nothing is hidden or deleted automatically.
 */
export const CODE_LIKE = /[<>{}`$|\\]|\.\.\/|\b(select|union)\b[\s\S]*\b(from|select|sleep)\b|sleep\s*\(|'\s*(or\b|--|;)|;\s*(sleep|id|cat)\b|onerror\s*=|\(uid=/i;

export function suspectReason(e: Enquiry): string {
  const all = `${e.name} ${e.town} ${e.message}`;
  if (CODE_LIKE.test(all)) return "Contains code, likely a hacking attempt";
  if (/\b(sec)?test\b|automated test|please ignore|delete me|canary/i.test(all)) return "Marked as a test";
  if (/@example\.(com|org|net)$/i.test(e.email)) return "Uses a placeholder email";
  if (/^(\d)\1{3,}|^9000000000$|^1234567890$/.test(e.phone.replace(/^\+?91/, ""))) return "Phone number looks made up";
  if (e.message.length > 600 && /(.)\1{40,}/.test(e.message)) return "Message is filler text";
  return "";
}

export function StatusBadge({ status }: { status: Status }) {
  const s = STATUSES[status];
  return (
    <span className={clsx("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--tone-50)] px-2.5 py-1 text-xs font-semibold text-[var(--tone-ink)]", `tone-${s.tone}`)}>
      <span className="size-1.5 rounded-full bg-[var(--tone)]" />
      {s.label}
    </span>
  );
}
