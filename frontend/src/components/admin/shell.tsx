"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";
import { SiteoLogo } from "@/components/brand/logo";

/** One admin portal, one module per area of work. Add a module here and give it a page under app/admin. */
export const MODULES = [
  { href: "/admin/enquiries", label: "Enquiries", hint: "Contact form", tone: "blue" },
  { href: "/admin/expo", label: "Expo", hint: "Seervi Business Expo", tone: "orange" },
] as const;

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "";
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  const nav = (
    <ul className="flex gap-1 lg:flex-col">
      {MODULES.map((m) => {
        const active = pathname.startsWith(m.href);
        return (
          <li key={m.href}>
            <Link
              href={m.href}
              aria-current={active ? "page" : undefined}
              className={clsx(
                "flex min-h-11 items-center gap-3 rounded-[var(--radius-sm)] px-3 font-semibold",
                `tone-${m.tone}`,
                active ? "bg-[var(--tone-50)] text-ink" : "text-ink-2 hover:bg-surface",
              )}
            >
              <span className={clsx("h-5 w-1.5 rounded-full", active ? "bg-[var(--tone)]" : "bg-line")} />
              <span>
                {m.label}
                <span className="hidden text-xs font-medium text-ink-3 lg:block">{m.hint}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="min-h-[100svh] bg-soft lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="sticky top-0 z-10 border-b border-line bg-white lg:h-[100svh] lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-3 px-4 py-3 lg:block lg:px-5 lg:py-6">
          <Link href="/admin" aria-label="Admin home">
            <SiteoLogo className="w-24 lg:w-28" />
          </Link>
          <p className="hidden text-xs font-semibold uppercase tracking-wide text-ink-3 lg:mt-2 lg:block">Admin</p>
          <button type="button" onClick={logout} className="btn btn-ghost min-h-10 px-3 text-sm lg:hidden">
            Sign out
          </button>
        </div>
        <nav aria-label="Admin modules" className="overflow-x-auto px-3 pb-3 lg:px-3 lg:pb-0">
          {nav}
        </nav>
        <div className="absolute inset-x-0 bottom-0 hidden border-t border-line p-4 lg:block">
          <button type="button" onClick={logout} className="btn btn-ghost w-full justify-center">
            Sign out
          </button>
        </div>
      </aside>
      <main className="min-w-0 px-4 py-6 md:px-8 md:py-8">{children}</main>
    </div>
  );
}
