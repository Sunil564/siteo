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
  "hero-expo-crowd": { alt: "A community elder in a red safa listening at the expo business sessions", source: "expo", src: "/photos/hero-expo-crowd.jpg", tone: "orange" },
  "hero-students": { alt: "Seervi students on stage with their certificates at the expo", source: "expo", src: "/photos/hero-students.jpg", tone: "blue" },
  "hero-business": { alt: "Two community members sharing a happy moment on the expo stage", source: "expo", src: "/photos/hero-business.jpg", tone: "pink" },

  // Expo feature + expo page
  "expo-stage": { alt: "Students, guests and organisers together on the main stage under the Seervi Business Expo screen", source: "expo", src: "/photos/expo-stage.jpg", tone: "purple" },
  "expo-drone": { alt: "A packed hall during a Seervi Samaj business session", source: "expo", src: "/photos/expo-drone.jpg", tone: "teal" },
  "expo-stalls": { alt: "Exhibitors with visitors at their stall", source: "expo", src: "/photos/expo-stalls.jpg", tone: "orange" },
  "expo-candid-1": { alt: "Community leaders cutting the ribbon to open the expo", source: "expo", src: "/photos/expo-candid-1.jpg", tone: "pink" },
  "expo-candid-2": { alt: "An exhibitor team at their stall", source: "expo", src: "/photos/expo-candid-2.jpg", tone: "blue" },
  "expo-candid-3": { alt: "A speaker addressing the audience from the main stage", source: "expo", src: "/photos/expo-candid-3.jpg", tone: "purple" },
  "expo-candid-4": { alt: "Young exhibitors at a building materials stall", source: "expo", src: "/photos/expo-candid-4.jpg", tone: "teal" },
  "expo-candid-5": { alt: "Women of the community presenting a certificate to a student", source: "expo", src: "/photos/expo-candid-5.jpg", tone: "pink" },
  "expo-candid-6": { alt: "A senior visitor laughing during a session", source: "expo", src: "/photos/expo-candid-6.jpg", tone: "orange" },
  "expo-candid-7": { alt: "Guests lighting the lamp at the opening ceremony", source: "expo", src: "/photos/expo-candid-7.jpg", tone: "blue" },
  "expo-candid-8": { alt: "Organisers and exhibitors in front of the exhibitors board", source: "expo", src: "/photos/expo-candid-8.jpg", tone: "teal" },

  // About page
  "about-community": { alt: "Community members gathered at an exhibitor's stall", source: "expo", src: "/photos/about-community.jpg", tone: "orange" },
  "about-youth": { alt: "Seervi students lined up on stage at the expo", source: "expo", src: "/photos/about-youth.jpg", tone: "pink" },

  // What we do
  "work-skills": { alt: "Young women volunteers in uniform at an expo stall", source: "expo", src: "/photos/work-skills.jpg", tone: "teal" },
  "work-women": { alt: "A community woman leader presenting a certificate to a student", source: "expo", src: "/photos/work-women.jpg", tone: "pink" },

  // Get involved
  "join-volunteers": { alt: "The expo volunteer and organising team together", source: "expo", src: "/photos/join-volunteers.jpg", tone: "purple" },

  // Flagship projects (concept visuals, to generate: see IMAGE_PROMPTS.md)
  "project-bhavan": { alt: "Concept view of SITEO Bhavan, the head office and hostel building", source: "generate", src: "/photos/project-bhavan.jpg", tone: "blue" },
  "project-village": { alt: "Concept view of the SITEO Senior Citizen Village near the Cauvery", source: "generate", src: "/photos/project-village.jpg", tone: "teal" },
} satisfies Record<string, PhotoSlotDef>;

export type PhotoId = keyof typeof PHOTOS;
