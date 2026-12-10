// Photo registry. Every picture on the site is a named slot.
//
// To add a picture: drop the file in /public/photos/ and set `src` below,
// e.g. src: "/photos/hero-expo-crowd.jpg". Until then the slot renders a
// tinted placeholder that shows its id, so you can see where it goes.
//
// source "expo"     = pick from the Seervi Expo 2026 photo folder (Drive).
// source "generate" = generate it; the ready-to-paste prompt is in IMAGE_PROMPTS.md.

export type Tone = "pink" | "blue" | "orange" | "purple" | "teal";

export type PhotoSlotDef = {
  alt: string;
  source: "expo" | "generate";
  src: string | null;
  tone: Tone;
};

export const PHOTOS = {
  // Home hero mosaic
  "hero-expo-crowd": { alt: "Visitors filling the halls at Seervi Business Expo 2026", source: "expo", src: null, tone: "orange" },
  "hero-students": { alt: "Seervi students working together in a classroom", source: "generate", src: null, tone: "blue" },
  "hero-business": { alt: "Two Seervi business owners shaking hands at a stall", source: "expo", src: null, tone: "pink" },

  // Expo feature + expo page
  "expo-stage": { alt: "The main stage during the expo business sessions", source: "expo", src: null, tone: "purple" },
  "expo-drone": { alt: "Aerial view of the expo grounds in Tumkur", source: "expo", src: null, tone: "teal" },
  "expo-stalls": { alt: "Exhibitor stalls along the expo hall", source: "expo", src: null, tone: "orange" },
  "expo-candid-1": { alt: "Families walking through the expo", source: "expo", src: null, tone: "pink" },
  "expo-candid-2": { alt: "An exhibitor explaining a product to visitors", source: "expo", src: null, tone: "blue" },
  "expo-candid-3": { alt: "Guests at the SITEO launch session", source: "expo", src: null, tone: "purple" },
  "expo-candid-4": { alt: "Young entrepreneurs at the startup zone", source: "expo", src: null, tone: "teal" },
  "expo-candid-5": { alt: "Women entrepreneurs at their stall", source: "expo", src: null, tone: "pink" },
  "expo-candid-6": { alt: "Visitors at the agriculture and organic zone", source: "expo", src: null, tone: "orange" },
  "expo-candid-7": { alt: "Community elders at the expo", source: "expo", src: null, tone: "blue" },
  "expo-candid-8": { alt: "Crowd at the closing session", source: "expo", src: null, tone: "teal" },

  // Flagship projects (concept visuals)
  "project-bhavan": { alt: "Concept view of SITEO Bhavan, the head office and hostel building", source: "generate", src: null, tone: "blue" },
  "project-village": { alt: "Concept view of the SITEO Senior Citizen Village near the Cauvery", source: "generate", src: null, tone: "teal" },

  // About page
  "about-community": { alt: "A Seervi family gathering, three generations together", source: "generate", src: null, tone: "orange" },
  "about-youth": { alt: "Young Seervi professionals talking with a mentor", source: "generate", src: null, tone: "pink" },

  // What we do
  "work-skills": { alt: "A skill development workshop in progress", source: "generate", src: null, tone: "teal" },
  "work-women": { alt: "Women entrepreneurs presenting their products", source: "generate", src: null, tone: "pink" },

  // Get involved
  "join-volunteers": { alt: "Volunteers setting up for a community event", source: "generate", src: null, tone: "purple" },
} satisfies Record<string, PhotoSlotDef>;

export type PhotoId = keyof typeof PHOTOS;
