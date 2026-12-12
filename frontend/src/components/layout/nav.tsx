"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { SiteoLogo } from "@/components/brand/logo";
import { NAV, NAV_HI } from "@/lib/site";
import { basePath, langFromPath, lp } from "@/lib/i18n";

export function Nav() {
  const pathname = usePathname() || "/";
  const lang = langFromPath(pathname);
  const base = basePath(pathname);
  const label = (href: string, en: string) => (lang === "hi" ? NAV_HI[href] ?? en : en);
  const t = (en: string, hi: string) => (lang === "hi" ? hi : en);
  const [open, setOpen] = useState(false);

  // Keep <html lang> in step on client-side moves between languages.
  useEffect(() => {
    document.documentElement.lang = lang === "hi" ? "hi" : "en-IN";
  }, [lang]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const lenis = window.__lenis;
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => base === href || base.startsWith(href + "/");

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300",
          scrolled || open
            ? "bg-white/92 shadow-[0_1px_0_var(--line)] backdrop-blur-md"
            : "bg-white/85 backdrop-blur-md",
        )}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link
            href={lp(lang, "/")}
            className="flex min-h-[44px] shrink-0 items-center gap-3"
            aria-label={t("SITEO home", "SITEO होम")}
          >
            <SiteoLogo className="w-[7.5rem]" title="SITEO" />
          </Link>

          <nav aria-label={t("Main", "मुख्य")} className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={lp(lang, item.href)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={clsx(
                  "relative rounded-lg px-3.5 py-2.5 text-[0.975rem] font-medium transition-colors",
                  isActive(item.href)
                    ? "text-ink"
                    : "text-ink-2 hover:bg-surface hover:text-ink",
                )}
              >
                {label(item.href, item.label)}
                {isActive(item.href) && (
                  <span className="absolute inset-x-3.5 -bottom-0.5 h-[3px] bg-[linear-gradient(90deg,var(--pink),var(--blue),var(--orange),var(--purple),var(--teal))]" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Language toggle: the same page in English or Hindi */}
            <div className="lang-toggle" role="group" aria-label="Language / भाषा">
              <Link href={base} hrefLang="en" lang="en" aria-current={lang === "en" ? "true" : undefined} aria-label="English">
                EN
              </Link>
              <Link href={lp("hi", base)} hrefLang="hi" lang="hi" aria-current={lang === "hi" ? "true" : undefined} aria-label="हिन्दी">
                हिं
              </Link>
            </div>
            <Link
              href={lp(lang, "/contact")}
              className="btn btn-primary hidden sm:inline-flex"
            >
              {t("Join SITEO", "SITEO से जुड़ें")}
            </Link>
            <button
              type="button"
              className="relative flex size-12 items-center justify-center rounded-lg hover:bg-surface lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("Close menu", "मेनू बंद करें") : t("Open menu", "मेनू खोलें")}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3.5 w-5">
                <span
                  className={clsx(
                    "absolute left-0 h-0.5 w-5 bg-ink transition-transform duration-300",
                    open ? "top-1.5 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={clsx(
                    "absolute left-0 top-1.5 h-0.5 w-5 bg-ink transition-opacity duration-200",
                    open && "opacity-0",
                  )}
                />
                <span
                  className={clsx(
                    "absolute left-0 h-0.5 w-5 bg-ink transition-transform duration-300",
                    open ? "top-1.5 -rotate-45" : "top-3",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Outside the header on purpose: the header's backdrop blur would make it
        the containing block for this fixed panel and collapse it to 0 height. */}
      <div
        id="mobile-menu"
        className={clsx(
          "fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto bg-white transition-[opacity,visibility] duration-300 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav
          aria-label={t("Mobile", "मोबाइल")}
          className="wrap flex h-full flex-col pb-8 pt-6"
        >
          <ul className="flex flex-col">
            {[
              { href: "/", label: "Home" },
              ...NAV,
              { href: "/contact", label: "Contact" },
            ].map((item, i) => (
              <li
                key={item.href}
                className="border-b border-line"
                style={{
                  transform: open ? "none" : "translateY(10px)",
                  opacity: open ? 1 : 0,
                  transition: `transform 400ms var(--ease-out) ${open ? i * 40 : 0}ms, opacity 400ms var(--ease-out) ${open ? i * 40 : 0}ms`,
                }}
              >
                <Link
                  href={lp(lang, item.href)}
                  className="t-h3 flex min-h-[60px] items-center"
                  onClick={() => setOpen(false)}
                  aria-current={base === item.href ? "page" : undefined}
                >
                  {label(item.href, item.label)}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={lp(lang, "/contact")}
            className="btn btn-primary mt-auto w-full"
            onClick={() => setOpen(false)}
          >
            {t("Join SITEO", "SITEO से जुड़ें")}
          </Link>
        </nav>
      </div>
    </>
  );
}
