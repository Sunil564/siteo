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

  // Flagship projects: architect's concept renders from the SITEO presentation
  "project-bhavan": { alt: "Concept render of SITEO Bhavan, a six-storey building with a health centre and diagnostic centre on the ground floor", source: "generate", src: "/photos/project-bhavan.jpg", tone: "blue" },
  "project-village": { alt: "Concept render of the SITEO Senior Citizen Village entrance gate, with the main hall beyond", source: "generate", src: "/photos/project-village.jpg", tone: "teal" },
  "village-residential": { alt: "Concept render of the two-storey residential blocks", source: "generate", src: "/photos/village-residential.jpg", tone: "teal" },
  "village-yoga": { alt: "Concept render of the yoga and bhajan hall", source: "generate", src: "/photos/village-yoga.jpg", tone: "teal" },
  "village-hospital": { alt: "Concept render of the hospital and diagnostic centre", source: "generate", src: "/photos/village-hospital.jpg", tone: "teal" },
  "village-dining": { alt: "Concept render of the canteen and dining hall", source: "generate", src: "/photos/village-dining.jpg", tone: "teal" },
  "village-gaushala": { alt: "Concept render of the gaushala", source: "generate", src: "/photos/village-gaushala.jpg", tone: "teal" },
  "village-farm": { alt: "Concept render of the organic farm", source: "generate", src: "/photos/village-farm.jpg", tone: "teal" },
  "village-orchard": { alt: "Concept render of the fruit orchard", source: "generate", src: "/photos/village-orchard.jpg", tone: "teal" },
  "village-walk": { alt: "Concept render of the walking track and garden", source: "generate", src: "/photos/village-walk.jpg", tone: "teal" },
} satisfies Record<string, PhotoSlotDef>;

export type PhotoId = keyof typeof PHOTOS;
