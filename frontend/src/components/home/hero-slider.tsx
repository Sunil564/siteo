"use client";

import Link from "next/link";
import clsx from "clsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui/bits";
import { Photo } from "@/components/ui/photo";
import { lp, type Lang } from "@/lib/i18n";

const INTERVAL = 5500;

const SLIDES = [
  { id: "siteo", label: "SITEO", labelHi: "SITEO", tone: "pink" },
  { id: "expo", label: "Expo 2026", labelHi: "एक्सपो 2026", tone: "orange" },
] as const;

// Slide 1 artwork: one full-bleed image (prompt in ART_PROMPTS.md, "hero-siteo").
// Set READY to true once /public/art/hero-siteo-desktop.jpg and -mobile.jpg exist.
const SITEO_ART = { desktop: "/art/hero-siteo-desktop.jpg", mobile: "/art/hero-siteo-mobile.jpg", ready: true };

/**
 * Full-screen hero, two slides that crossfade:
 * 1. What SITEO is (just launched, mostly being planned), over a faint triptych.
 * 2. Seervi Business Expo 2026, with a bento grid of real photos.
 * Loops continuously (pauses only while the browser tab is hidden); no autoplay under reduced motion.
 */
export function HeroSlider({ lang = "en" }: { lang?: Lang }) {
  const t = (en: string, hi: string) => (lang === "hi" ? hi : en);
  const label = (i: number) => (lang === "hi" ? SLIDES[i].labelHi : SLIDES[i].label);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const count = SLIDES.length;
  const touchX = useRef<number | null>(null);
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
    "aria-label": `${i + 1} / ${count}: ${label(i)}`,
  });
  const hi = (i: number) => (i === 0 ? { "data-hero-item": "" } : {});

  return (
    <section
      className="hero-slider"
      aria-roledescription="carousel"
      aria-label={t("About SITEO", "SITEO के बारे में")}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
      }}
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
                alt={t(
                  "A Seervi family across three generations at dusk, with a soft map of India glowing behind them",
                  "शाम के समय तीन पीढ़ियों का एक सीरवी परिवार, पीछे आसमान में भारत का हल्का चमकता नक्शा",
                )}
                fetchPriority="high"
              />
            </picture>
          </div>
        )}
        <div className="wrap hero-slide-body">
          <div className="hero-slide-copy">
            <p className="hero-slide-label" {...hi(0)}>
              <span className="tone-dot" />
              {t("Launched June 2026", "जून 2026 में शुरू")}
            </p>
            <h1 className="t-hero mt-4" {...hi(0)}>
              {t("Education, trade and community for Seervi families everywhere", "हर जगह के सीरवी परिवारों के लिए शिक्षा, व्यापार और समुदाय")}
            </h1>
            <p className="t-lead mt-5 max-w-[38rem] !text-ink" {...hi(0)}>
              <span className="sm:hidden">{t("SITEO is new. Its first programmes are being planned now.", "SITEO नया है। इसके पहले कार्यक्रमों की योजना अभी बन रही है।")}</span>
              <span className="hidden sm:inline">
                {t(
                  "SITEO is the Seervi community's new organisation, launched at Seervi Business Expo 2026. Its first programmes are being planned now: scholarships and skills for students, a business network, and care for elders.",
                  "SITEO सीरवी समाज का नया संगठन है, जिसकी शुरुआत सीरवी बिज़नेस एक्सपो 2026 में हुई। इसके पहले कार्यक्रमों की योजना अभी बन रही है: विद्यार्थियों के लिए छात्रवृत्ति और कौशल, एक बिज़नेस नेटवर्क, और बुज़ुर्गों की देखभाल।",
                )}
              </span>
            </p>
            <div className="mt-7 flex flex-wrap gap-3" {...hi(0)}>
              <Link href={lp(lang, "/contact")} className="btn btn-primary">
                {t("Join SITEO", "SITEO से जुड़ें")} <Arrow />
              </Link>
              <Link href={lp(lang, "/what-we-do")} className="btn btn-ghost !bg-white/85">
                {t("See what's planned", "योजनाएँ देखें")}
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
              {t("Seervi Business Expo 2026", "सीरवी बिज़नेस एक्सपो 2026")}
            </p>
            <h2 className="t-hero mt-4 !text-[clamp(2.2rem,4vw,5.25rem)]">
              {t("Two days. 11,000+ visitors. 70+ exhibitors.", "दो दिन। 11,000+ आगंतुक। 70+ प्रदर्शक।")}
            </h2>
            <p className="t-lead mt-5 max-w-[34rem] !text-ink">
              <span className="sm:hidden">
                {t("Tumkur, June 2026. An initiative led by Seervi Samaj Mahasabha Karnataka and Seervi Samaj Tumkur.", "तुमकुर, जून 2026। सीरवी समाज महासभा कर्नाटक और सीरवी समाज तुमकुर के नेतृत्व में एक पहल।")}
              </span>
              <span className="hidden sm:inline">
                {t(
                  "27 and 28 June 2026 at Varin International Residential School, Tumkur. An initiative led by Seervi Samaj Mahasabha Karnataka and Seervi Samaj Tumkur, the expo brought the community together and became the launchpad for SITEO.",
                  "27 और 28 जून 2026, वरिन इंटरनेशनल रेज़िडेंशियल स्कूल, तुमकुर। सीरवी समाज महासभा कर्नाटक और सीरवी समाज तुमकुर के नेतृत्व में हुई इस पहल ने पूरे समाज को एक साथ लाया, और यही SITEO का लॉन्चपैड बना।",
                )}
              </span>
            </p>
            <div className="mt-7">
              <Link href={lp(lang, "/expo-2026")} className="btn btn-primary">
                {t("See the expo highlights", "एक्सपो की झलकियाँ देखें")} <Arrow />
              </Link>
            </div>
          </div>
          <div className="hero-bento" aria-label={t("Photos from the expo", "एक्सपो की तस्वीरें")}>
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
              aria-label={`${t("Show slide", "स्लाइड दिखाएँ")} ${i + 1}: ${label(i)}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => go(i)}
            >
              <span className="hero-tab-bar">
                <span key={i === active ? `on-${active}` : "off"} className="hero-tab-fill" style={{ animationDuration: `${INTERVAL}ms` }} />
              </span>
              <span className="hero-tab-text">{label(i)}</span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" className="hero-arrow" aria-label={t("Previous slide", "पिछली स्लाइड")} onClick={() => go(active - 1)}>
            <Arrow className="rotate-180" />
          </button>
          <button type="button" className="hero-arrow" aria-label={t("Next slide", "अगली स्लाइड")} onClick={() => go(active + 1)}>
            <Arrow />
          </button>
        </div>
      </div>
    </section>
  );
}
