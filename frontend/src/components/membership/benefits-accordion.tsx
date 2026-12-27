"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";
import type { Tone } from "@/lib/photos";

export type BenefitItem = { id: string; tone: Tone; question: string; body: React.ReactNode };

/**
 * Benefits per membership type, all closed at first. Items open independently, so opening one from a link
 * never moves the others. A link to #founder, #life, #women or #youth opens that item.
 * Closed text stays in the HTML.
 */
export function BenefitsAccordion({ items }: { items: BenefitItem[] }) {
  const [open, setOpen] = useState<string[]>([]);

  useEffect(() => {
    const show = (hash: string) => {
      const id = hash.slice(1);
      if (items.some((i) => i.id === id)) setOpen((o) => (o.includes(id) ? o : [...o, id]));
    };
    const onHash = () => show(window.location.hash);
    // Clicking a link to the hash already in the address bar fires no hashchange.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (a && a.pathname === window.location.pathname) show(a.hash);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [items]);

  return (
    <div className="grid gap-4 md:gap-5">
      {items.map((it) => {
        const isOpen = open.includes(it.id);
        return (
          <section key={it.id} id={it.id} aria-labelledby={`${it.id}-title`} className={clsx("card overflow-hidden", `tone-${it.tone}`, isOpen && "!border-[var(--tone)]")}>
            <h2>
              <button
                type="button"
                className="flex w-full items-center gap-4 p-6 text-left -outline-offset-4 sm:gap-6 md:px-10 md:py-9"
                aria-expanded={isOpen}
                aria-controls={`${it.id}-panel`}
                onClick={() => setOpen((o) => (isOpen ? o.filter((x) => x !== it.id) : [...o, it.id]))}
              >
                <span className="hidden h-2 w-10 shrink-0 bg-[var(--tone)] sm:block" />
                <span id={`${it.id}-title`} className="t-h2 min-w-0 flex-1 !text-[clamp(1.45rem,2.5vw,2.2rem)] !leading-[1.2]">
                  {it.question}
                </span>
                <span aria-hidden className={clsx("acc-icon grid size-11 shrink-0 place-items-center rounded-full bg-[var(--tone-50)] text-[var(--tone-ink)]", isOpen && "rotate-45")}>
                  <svg viewBox="0 0 20 20" width="18" height="18">
                    <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </h2>
            <div id={`${it.id}-panel`} className={clsx("acc-panel", isOpen && "acc-open")} inert={!isOpen}>
              <div className="min-h-0">
                <div className="mx-6 border-t border-line pb-9 pt-7 md:mx-10 md:pb-12 md:pt-9">{it.body}</div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
