"use client";

import Link from "next/link";
import clsx from "clsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { HERO_SLIDES } from "@/lib/art";
import { Arrow } from "@/components/ui/bits";

const INTERVAL = 7000;

/**
 * Full-screen hero: three edge-to-edge slides that crossfade. Desktop art is
 * 16:9 with text on the left; phone art is 9:16 with text on top.
 * Auto-advances every 7 s, pauses on hover, focus or a hidden tab, and never
 * auto-advances under reduced motion.
 */
export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const count = HERO_SLIDES.length;
  const timer = useRef<number | null>(null);

  const go = useCallback((i: number) => setActive(((i % count) + count) % count), [count]);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (paused || still) return;
    timer.current = window.setTimeout(() => go(active + 1), INTERVAL);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [active, paused, still, go]);

  return (
    <section
      className="hero-slider"
      aria-roledescription="carousel"
      aria-label="About SITEO"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
      data-paused={paused || still ? "" : undefined}
    >
      {HERO_SLIDES.map((s, i) => {
        const on = i === active;
        const Title = i === 0 ? "h1" : "h2";
        return (
          <div
            key={s.id}
            className={clsx("hero-slide", `tone-${s.tone}`)}
            data-active={on ? "" : undefined}
            aria-hidden={!on}
            inert={!on}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}: ${s.label}`}
          >
            <div className="hero-slide-art">
              {s.ready ? (
                <picture>
                  <source media="(min-width: 768px)" srcSet={s.desktop} />
                  <img src={s.mobile} alt={s.alt} fetchPriority={i === 0 ? "high" : "auto"} loading={i === 0 ? "eager" : "lazy"} />
                </picture>
              ) : (
                <span className="ph" role="img" aria-label={s.alt}>
                  <span className="ph-tag !bottom-auto !left-auto !right-4 !top-[calc(var(--header-h)+0.5rem)]">
                    <span className="tone-dot" />
                    Art: {s.id} (desktop 16:9, phone 9:16)
                  </span>
                </span>
              )}
            </div>
            <div className="hero-slide-shade" aria-hidden />

            <div className="wrap hero-slide-body">
              <div className="hero-slide-copy">
                <p className="hero-slide-label" {...(i === 0 ? { "data-hero-item": "" } : {})}>
                  <span className="tone-dot" />
                  {s.label}
                </p>
                <Title className="t-hero mt-4" {...(i === 0 ? { "data-hero-item": "" } : {})}>
                  {s.title}
                </Title>
                <p className="t-lead mt-5 max-w-[34rem] !text-ink" {...(i === 0 ? { "data-hero-item": "" } : {})}>
                  <span className="sm:hidden">{s.leadShort}</span>
                  <span className="hidden sm:inline">{s.lead}</span>
                </p>
                <div className="mt-7 flex flex-wrap gap-3" {...(i === 0 ? { "data-hero-item": "" } : {})}>
                  <Link href={s.cta.href} className="btn btn-primary">
                    {s.cta.label} <Arrow />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Controls: labelled progress tabs + arrows */}
      <div className="wrap hero-controls" data-hero-item>
        <div className="flex flex-1 gap-2 sm:gap-3">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={clsx("hero-tab", `tone-${s.tone}`)}
              aria-label={`Show slide ${i + 1}: ${s.label}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => go(i)}
            >
              <span className="hero-tab-bar">
                <span key={i === active ? `on-${active}` : "off"} className="hero-tab-fill" style={{ animationDuration: `${INTERVAL}ms` }} />
              </span>
              <span className="hero-tab-text">{s.label}</span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" className="hero-arrow" aria-label="Previous slide" onClick={() => go(active - 1)}>
            <Arrow className="rotate-180" />
          </button>
          <button type="button" className="hero-arrow" aria-label="Next slide" onClick={() => go(active + 1)}>
            <Arrow />
          </button>
        </div>
      </div>
    </section>
  );
}
