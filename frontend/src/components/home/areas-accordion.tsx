"use client";

import clsx from "clsx";
import { useState } from "react";
import { getContent, type Lang } from "@/lib/i18n";

/** "What SITEO does": each area shows its summary; open one to see what it covers and where it stands. */
export function AreasAccordion({ lang = "en" }: { lang?: Lang }) {
  const { AREAS } = getContent(lang);
  const [open, setOpen] = useState(0);
  return (
    <ul className="grid gap-4 lg:col-span-8">
      {AREAS.map((a, i) => {
        const isOpen = open === i;
        const id = `area-${i}`;
        return (
          <li key={a.title} data-reveal className={clsx("card overflow-hidden", `tone-${a.tone}`, isOpen && "!border-[var(--tone)]")}>
            <h3>
              <button
                type="button"
                className="flex w-full items-start gap-4 p-6 text-left sm:gap-5 md:p-9"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="mt-2 hidden h-2 w-10 shrink-0 bg-[var(--tone)] sm:block" />
                <span className="flex-1">
                  <span className="t-h3 block">{a.title}</span>
                  <span className="mt-2 block text-ink-2">{a.text}</span>
                </span>
                <span
                  aria-hidden
                  className={clsx(
                    "relative mt-1 grid size-10 shrink-0 place-items-center rounded-full bg-[var(--tone-50)] text-[var(--tone-ink)] transition-transform duration-300",
                    isOpen && "rotate-45",
                  )}
                >
                  <svg viewBox="0 0 20 20" width="18" height="18">
                    <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </h3>
            <div id={id} role="region" aria-label={a.title} className={clsx("acc-panel", isOpen && "acc-open")} inert={!isOpen}>
              <div className="min-h-0">
                <div className="mx-7 grid gap-6 border-t border-line pb-8 pt-6 md:mx-9 md:grid-cols-2 md:pb-9">
                  <ul className="grid content-start gap-2.5">
                    {a.items.map((it) => (
                      <li key={it} className="flex items-center gap-3 font-medium">
                        <span className="tone-dot !h-2 !w-2" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-xl bg-[var(--tone-50)] p-5">
                    <p className="text-sm font-semibold text-[var(--tone-ink)]">{lang === "hi" ? "अभी की स्थिति" : "Where it stands"}</p>
                    <p className="mt-2 text-ink">{a.status}</p>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
