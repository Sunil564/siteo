"use client";

import Link from "next/link";
import clsx from "clsx";
import { useCallback, useEffect, useState } from "react";
import { Arrow } from "@/components/ui/bits";
import { Photo } from "@/components/ui/photo";

const INTERVAL = 8000;

const SLIDES = [
  { id: "siteo", label: "SITEO", tone: "pink" },
  { id: "expo", label: "Expo 2026", tone: "orange" },
] as const;

// Slide 1 artwork: one full-bleed image (prompt in ART_PROMPTS.md, "hero-siteo").
// Set READY to true once /public/art/hero-siteo-desktop.jpg and -mobile.jpg exist.
const SITEO_ART = { desktop: "/art/hero-siteo-desktop.jpg", mobile: "/art/hero-siteo-mobile.jpg", ready: false };

/**
 * Full-screen hero, two slides that crossfade:
 * 1. What SITEO is (just launched, mostly being planned), over a faint triptych.
 * 2. Seervi Business Expo 2026, with a bento grid of real photos.
 * Auto-advances, pauses on hover, focus or a hidden tab; never under reduced motion.
 */
export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const count = SLIDES.length;
  const go = useCallback((i: number) => setActive(((i % count) + count) % count), [count]);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (paused || still) return;
    const t = window.setTimeout(() => go(active + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [active, paused, still, go]);

  const slideProps = (i: number) => ({
    className: clsx("hero-slide", `tone-${SLIDES[i].tone}`),
    "data-active": i === active ? "" : undefined,
    "aria-hidden": i !== active,
    inert: i !== active,
    role: "group",
    "aria-roledescription": "slide",
    "aria-label": `${i + 1} of ${count}: ${SLIDES[i].label}`,
  });
  const hi = (i: number) => (i === 0 ? { "data-hero-item": "" } : {});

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
      {/* ---- 1. SITEO: simple and direct ---- */}
      <div {...slideProps(0)} data-on-art={SITEO_ART.ready ? "" : undefined}>
        {SITEO_ART.ready && (
          <div className="hero-full-art">
            <picture>
              <source media="(min-width: 768px)" srcSet={SITEO_ART.desktop} />
              <img
                src={SITEO_ART.mobile}
                alt="A Seervi family across three generations at dusk, with a soft map of India glowing behind them"
                fetchPriority="high"
              />
            </picture>
          </div>
        )}
        <div className="wrap hero-slide-body">
          <div className="hero-slide-copy">
            <p className="hero-slide-label" {...hi(0)}>
              <span className="tone-dot" />
              Launched June 2026
            </p>
            <h1 className="t-hero mt-4" {...hi(0)}>
              Education, trade and community for Seervi families everywhere
            </h1>
            <p className="t-lead mt-5 max-w-[38rem] !text-ink" {...hi(0)}>
              <span className="sm:hidden">SITEO is new. Its first programmes are being planned now.</span>
              <span className="hidden sm:inline">
                SITEO is the Seervi community&apos;s new organisation, launched at Seervi Business Expo 2026. Its first programmes are being
                planned now: scholarships and skills for students, a business network, and care for elders.
              </span>
            </p>
            <div className="mt-7 flex flex-wrap gap-3" {...hi(0)}>
              <Link href="/contact" className="btn btn-primary">
                Join SITEO <Arrow />
              </Link>
              <Link href="/what-we-do" className="btn btn-ghost !bg-white/85">
                See what&apos;s planned
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ---- 2. Expo 2026: copy + bento of real photos ---- */}
      <div {...slideProps(1)}>
        <div className="wrap hero-expo">
          <div className="hero-slide-copy hero-expo-copy">
            <p className="hero-slide-label">
              <span className="tone-dot" />
              Seervi Business Expo 2026
            </p>
            <h2 className="t-hero mt-4 !text-[clamp(2.2rem,4vw,5.25rem)]">Two days. 11,000+ visitors. 70+ exhibitors.</h2>
            <p className="t-lead mt-5 max-w-[34rem] !text-ink">
              <span className="sm:hidden">27 and 28 June 2026 in Tumkur, where SITEO began.</span>
              <span className="hidden sm:inline">
                27 and 28 June 2026 at Varin International Residential School, Tumkur. The expo brought the community together, and it is where
                SITEO began.
              </span>
            </p>
            <div className="mt-7">
              <Link href="/expo-2026" className="btn btn-primary">
                See the expo highlights <Arrow />
              </Link>
            </div>
          </div>
          <div className="hero-bento" aria-label="Photos from the expo">
            <Photo id="expo-stage" className="hb-a" sizes="(min-width: 1024px) 35vw, 100vw" />
            <Photo id="hero-expo-crowd" className="hb-b" sizes="(min-width: 1024px) 15vw, 50vw" />
            <Photo id="expo-drone" className="hb-c" sizes="(min-width: 1024px) 18vw, 50vw" />
            <Photo id="expo-stalls" className="hb-d" sizes="(min-width: 1024px) 18vw, 50vw" />
            <Photo id="hero-business" className="hb-e" sizes="(min-width: 1024px) 15vw, 50vw" />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="wrap hero-controls" data-hero-item>
        <div className="flex flex-1 gap-2 sm:gap-3">
          {SLIDES.map((s, i) => (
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
