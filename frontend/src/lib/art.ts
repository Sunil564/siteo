import type { Tone } from "./photos";

// Generated artwork: the three hero slides and the decorative elements.
// Prompts for every file are in /ART_PROMPTS.md. Save each file under
// /public/art/ with the exact name below, then set `ready: true`.

export type HeroSlide = {
  id: string;
  tone: Tone;
  label: string;
  title: string;
  lead: string;
  leadShort: string; // phones
  cta: { label: string; href: string };
  alt: string;
  desktop: string; // 16:9 landscape, subject on the right, quiet left side for text
  mobile: string; // 9:16 portrait, subject in the lower half, quiet top for text
  ready: boolean;
};

// Slide 1 carries the page's h1. Wording lives here, artwork carries no text.
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "hero-education",
    tone: "pink",
    label: "Education",
    title: "Education, trade and community for Seervi families everywhere",
    lead: "SITEO helps Seervi students study further, businesses grow and elders live well. It began at Seervi Business Expo 2026, where 11,000+ people came in two days.",
    leadShort: "Started at Seervi Business Expo 2026, where 11,000+ people came in two days.",
    cta: { label: "Join SITEO", href: "/contact" },
    alt: "Illustration of Seervi students studying together beneath a carved sandstone arch",
    desktop: "/art/hero-education-desktop.jpg",
    mobile: "/art/hero-education-mobile.jpg",
    ready: true,
  },
  {
    id: "hero-trade",
    tone: "orange",
    label: "Trade",
    title: "A business network from our home towns to the world",
    lead: "70+ exhibitors and 11,000+ visitors met at Seervi Business Expo 2026 in Tumkur. SITEO keeps that network working all year.",
    leadShort: "70+ exhibitors and 11,000+ visitors met at Expo 2026 in Tumkur.",
    cta: { label: "See Expo 2026", href: "/expo-2026" },
    alt: "Illustration of a lively Seervi market street that opens onto a modern city skyline",
    desktop: "/art/hero-trade-desktop.jpg",
    mobile: "/art/hero-trade-mobile.jpg",
    ready: true,
  },
  {
    id: "hero-community",
    tone: "teal",
    label: "Community",
    title: "Care for every elder, a hand for every family",
    lead: "A senior citizen village, health support and help for families who need it, run by the community for the community.",
    leadShort: "Elder care, health support and help for every family.",
    cta: { label: "See what we do", href: "/what-we-do" },
    alt: "Illustration of three generations of a Seervi family together in a haveli courtyard",
    desktop: "/art/hero-community-desktop.jpg",
    mobile: "/art/hero-community-mobile.jpg",
    ready: true,
  },
];

export type DecorId =
  | "decor-stepwell"
  | "decor-banyan"
  | "decor-toran"
  | "decor-jharokha"
  | "decor-horizon"
  | "decor-diya"
  | "decor-caravan"
  | "decor-skyline";

export type DecorDef = {
  src: string;
  alt: string; // empty: purely decorative
  ready: boolean;
  /** Entrance: "rise" fades up, "draw" wipes in from the left (for wide bands), "drop" hangs down from above. */
  motion: "rise" | "draw" | "drop";
};

export const DECOR: Record<DecorId, DecorDef> = {
  "decor-stepwell": { src: "/art/decor-stepwell.jpg", alt: "", ready: true, motion: "rise" },
  "decor-banyan": { src: "/art/decor-banyan.jpg", alt: "", ready: true, motion: "rise" },
  "decor-toran": { src: "/art/decor-toran.jpg", alt: "", ready: true, motion: "drop" },
  "decor-jharokha": { src: "/art/decor-jharokha.jpg", alt: "", ready: true, motion: "rise" },
  "decor-horizon": { src: "/art/decor-horizon.jpg", alt: "", ready: true, motion: "draw" },
  "decor-diya": { src: "/art/decor-diya.jpg", alt: "", ready: true, motion: "rise" },
  "decor-caravan": { src: "/art/decor-caravan.jpg", alt: "", ready: true, motion: "draw" },
  "decor-skyline": { src: "/art/decor-skyline.jpg", alt: "", ready: true, motion: "draw" },
};
