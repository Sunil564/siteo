"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Figures marked [data-count] count up from 0 the first time they come into view.
 * The real number is in the HTML already (no-JS, search engines, reduced motion);
 * this only animates the text, with one IntersectionObserver and requestAnimationFrame.
 */
export function CountUp() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    if (!els.length) return;
    const frames = new Set<number>();
    const format = (n: number, suffix = "") => n.toLocaleString("en-IN") + suffix;

    const run = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix ?? "";
      const duration = target > 100 ? 1600 : 1000;
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = format(Math.round(target * eased), suffix);
        if (p < 1) frames.add(requestAnimationFrame(step));
      };
      frames.add(requestAnimationFrame(step));
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          run(e.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const el of els) {
      el.textContent = format(0, el.dataset.suffix ?? "");
      io.observe(el);
    }
    return () => {
      io.disconnect();
      frames.forEach(cancelAnimationFrame);
      for (const el of els) el.textContent = format(Number(el.dataset.count), el.dataset.suffix ?? "");
    };
  }, [pathname]);

  return null;
}
