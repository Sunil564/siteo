"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { LOGO_BLOCKS } from "./logo";

/**
 * First-visit preloader, carried over from the previous build and recoloured
 * for the light system. The five S·I·T·E·O blocks assemble as white tiles with
 * a coloured edge, fill with their real colours, hold on the logo, then lift away.
 *
 *  - Once per session (sessionStorage). Preview with ?preloader in the URL.
 *  - Never delays content: the page renders underneath, this only covers it.
 *  - prefers-reduced-motion: static logo, quick fade.
 *  - Fires `siteo:preloaded` on window when it starts to leave, so the hero
 *    entrance plays right after it.
 */
const FLAG = "siteo_preloader_v2";
const STAGGER = 110;
const ENTER_MS = 420;
const RESOLVE_AT = 900;
const EXIT_AT = 1500;
const END_AT = 1860;

type Phase = "pending" | "enter" | "resolve" | "exit" | "done";

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function announce() {
  (window as unknown as { __siteoPreloaded?: boolean }).__siteoPreloaded = true;
  window.dispatchEvent(new Event("siteo:preloaded"));
}

export function Preloader() {
  const [phase, setPhase] = useState<Phase>("pending");

  useIso(() => {
    const forced = window.location.search.includes("preloader");
    if (!forced) {
      let shown = false;
      try {
        shown = sessionStorage.getItem(FLAG) === "1";
      } catch {}
      if (shown) {
        setPhase("done");
        announce();
        return;
      }
      try {
        sessionStorage.setItem(FLAG, "1");
      } catch {}
    }

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPhase("resolve");
      const t1 = setTimeout(() => { setPhase("exit"); announce(); }, 300);
      const t2 = setTimeout(() => setPhase("done"), 500);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }

    const timers = [
      setTimeout(() => setPhase("enter"), 20),
      setTimeout(() => setPhase("resolve"), RESOLVE_AT),
      setTimeout(() => { setPhase("exit"); announce(); }, EXIT_AT),
      setTimeout(() => setPhase("done"), END_AT),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  if (phase === "done") return null;

  const entered = phase !== "pending";
  const resolved = phase === "resolve" || phase === "exit";
  const exiting = phase === "exit";
  const ease = "cubic-bezier(0.22,1,0.36,1)";

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
      style={{ opacity: exiting ? 0 : 1, transition: `opacity 340ms ${ease}`, pointerEvents: exiting ? "none" : "auto" }}
    >
      <div
        className="flex flex-col items-center gap-5"
        style={{ transform: exiting ? "translateY(-10px) scale(0.98)" : "none", transition: `transform 360ms ${ease}` }}
      >
        <div className="flex">
          {LOGO_BLOCKS.map((b, i) => (
            <div
              key={b.letter}
              className="flex size-14 items-center justify-center md:size-[84px]"
              style={{
                fontFamily: "var(--font-logo), Poppins, Arial, sans-serif",
                fontWeight: 600,
                fontSize: "clamp(1.9rem, 4vw, 2.9rem)",
                color: resolved ? "#fff" : b.color,
                backgroundColor: resolved ? b.color : "#fff",
                boxShadow: resolved ? "none" : `inset 0 0 0 2px ${b.color}`,
                opacity: entered ? 1 : 0,
                transform: entered ? "none" : "translateY(16px) scale(0.9)",
                transitionProperty: "opacity, transform, background-color, color, box-shadow",
                transitionDuration: `${ENTER_MS}ms, ${ENTER_MS}ms, 300ms, 300ms, 300ms`,
                transitionTimingFunction: ease,
                transitionDelay:
                  phase === "enter" ? `${i * STAGGER}ms` : phase === "resolve" ? `${i * 45}ms` : "0ms",
              }}
            >
              {b.letter}
            </div>
          ))}
        </div>
        <div
          className="h-[3px] w-[min(300px,70vw)] origin-left"
          style={{
            background: "linear-gradient(90deg, var(--pink), var(--blue), var(--orange), var(--purple), var(--teal))",
            transform: entered ? "scaleX(1)" : "scaleX(0)",
            transition: `transform 700ms ${ease} 240ms`,
          }}
        />
      </div>
    </div>
  );
}
