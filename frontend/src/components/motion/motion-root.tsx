"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
    __siteoPreloaded?: boolean;
  }
}

/**
 * One motion layer for the whole site, kept deliberately quiet:
 *  - Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
 *  - [data-hero-item]   hero entrance, once per page, after the preloader.
 *  - [data-reveal]      a short rise-and-fade the first time a block enters view.
 *  - [data-block-group] the five words: section pins, blocks wipe in and out with the scroll.
 *  - [data-count]       figures count up once.
 * Under prefers-reduced-motion none of this runs and nothing is hidden.
 */
export function MotionRoot() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scroll: set up once.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, anchors: { offset: -88 } });
    lenisRef.current = lenis;
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // Per-page animations.
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    lenisRef.current?.scrollTo(0, { immediate: true });

    if (reduce) {
      root.classList.remove("js-motion");
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        el.textContent = format(Number(el.dataset.count), el.dataset.suffix);
      });
      return;
    }

    const ctx = gsap.context(() => {
      // Hero entrance
      const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero-item]");
      const playHero = () =>
        gsap.to(heroItems, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.08 });
      if (heroItems.length) {
        if (window.__siteoPreloaded) playHero();
        else window.addEventListener("siteo:preloaded", playHero, { once: true });
      }

      // Rise-and-fade, batched so neighbours stagger together.
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        // Cards carry a CSS transform transition for hover; switch it off while
        // GSAP drives the entrance, then hand transform back to CSS.
        onEnter: (els) => {
          gsap.set(els, { transition: "none" });
          gsap.to(els, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.07,
            overwrite: true,
            onComplete: () => {
              els.forEach((el) => el.setAttribute("data-revealed", ""));
              gsap.set(els, { clearProps: "transition,transform,opacity" });
            },
          });
        },
      });

      // Decorative illustrations: one quiet entrance each, never on a loop.
      gsap.utils.toArray<HTMLElement>("[data-decor]").forEach((el) => {
        const kind = el.dataset.decor;
        const from =
          kind === "draw"
            ? { opacity: 0, clipPath: "inset(0 100% 0 0)" }
            : kind === "drop"
              ? { opacity: 0, y: -24 }
              : { opacity: 0, y: 20, scale: 0.97 };
        const to =
          kind === "draw"
            ? { opacity: 1, clipPath: "inset(0 0% 0 0)", duration: 1.6, ease: "power2.inOut" }
            : { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "expo.out" };
        gsap.fromTo(el, from, {
          ...to,
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onComplete: () => el.setAttribute("data-revealed", ""),
        });
      });

      // The five words: the section pins and the blocks wipe in with the scroll.
      // Scrolling back up wipes them out again; down brings them back. Same on phones.
      gsap.utils.toArray<HTMLElement>("[data-block-group]").forEach((group) => {
        const blocks = group.querySelectorAll("[data-block-reveal]");
        const section = group.closest("section") ?? group;
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              // pin when the whole section is on screen: its top on short sections, its bottom on tall ones
              start: () => (section.offsetHeight >= window.innerHeight ? "bottom bottom" : "top top"),
              end: () => "+=" + Math.round(window.innerHeight * 1.1),
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            blocks,
            { clipPath: "inset(0 0 100% 0)", y: 24 },
            { clipPath: "inset(0 0 0% 0)", y: 0, duration: 1, stagger: 0.35 },
          )
          .to({}, { duration: 0.4 }); // a short hold with all five showing before it unpins
      });

      // Count-ups
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const obj = { v: 0 };
        el.textContent = format(0, el.dataset.suffix);
        gsap.to(obj, {
          v: target,
          duration: target > 100 ? 1.6 : 1,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = format(Math.round(obj.v), el.dataset.suffix)),
        });
      });
    });

    // Fonts and images can shift positions after load.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}

function format(n: number, suffix = "") {
  return n.toLocaleString("en-IN") + suffix;
}
