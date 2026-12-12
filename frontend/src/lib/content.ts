import type { PhotoId, Tone } from "./photos";

// Source: SITEO Vision Document 2026-2031 and the SITEO / Seervi Capital deck
// launched at Seervi Business Expo 2026. Rules: no money figures, structure is
// "proposed", no list of chapter cities.

/** The five words of the vision, one per logo block. */
export const FIVE_WORDS: { letter: string; hi: string; en: string; tone: Tone }[] = [
  { letter: "S", hi: "शिक्षा", en: "Education", tone: "pink" },
  { letter: "I", hi: "व्यापार", en: "Trade", tone: "blue" },
  { letter: "T", hi: "रोज़गार", en: "Employment", tone: "orange" },
  { letter: "E", hi: "सेवा", en: "Service", tone: "purple" },
  { letter: "O", hi: "समृद्धि", en: "Prosperity", tone: "teal" },
];

export const AREAS: { title: string; tone: Tone; text: string; items: string[]; status: string }[] = [
  {
    title: "Trade and commerce",
    tone: "orange",
    text: "Helping Seervi businesses find buyers, suppliers and partners, inside the community and beyond it.",
    items: ["Seervi Business Expo, every year", "Trade promotion", "Startup incubation", "Business directory"],
    status: "Started with Seervi Business Expo 2026. Trade promotion, incubation and the business directory are being planned next.",
  },
  {
    title: "Education and skills",
    tone: "blue",
    text: "Support for students and young people, from school fees to the first job.",
    items: ["Scholarships and education support", "Skill development", "Career guidance", "Mentoring by members"],
    status: "Being planned. Scholarships, skill courses and mentoring are the first programmes in preparation.",
  },
  {
    title: "Community and care",
    tone: "teal",
    text: "Looking after the people who built the community, and the families who carry it on.",
    items: ["Senior Citizen Village", "Health and social care", "CSR projects", "Community development"],
    status: "In early planning, including the Senior Citizen Village on the Cauvery and health support for families.",
  },
];

export const ARMS: { name: string; tone: Tone; text: string }[] = [
  {
    name: "Seervi Capital",
    tone: "pink",
    text: "The proposed financial arm. It aims to put the community's savings to work for the community's own traders, startups and students.",
  },
  {
    name: "Trade & Expo",
    tone: "orange",
    text: "Organises Seervi Business Expo, first held in 2026, and plans year-round trade promotion between Seervi businesses.",
  },
  {
    name: "Education & Skill",
    tone: "blue",
    text: "Will run scholarships, skill courses and career support for Seervi students and young professionals.",
  },
  {
    name: "Welfare & CSR",
    tone: "teal",
    text: "Will take on care for senior citizens, health support and social service projects with partners.",
  },
];

export const PILLARS: { name: string; tone: Tone; text: string }[] = [
  { name: "Education", tone: "blue", text: "Scholarships, school and college support, and help with admissions." },
  { name: "Trade and industry", tone: "orange", text: "The annual Seervi Business Expo and a community business directory." },
  { name: "Employment and skills", tone: "teal", text: "Job connections with Seervi businesses and practical skill courses." },
  { name: "Women empowerment", tone: "pink", text: "Training, finance access and a network for women leaders and founders." },
  { name: "Senior citizens", tone: "purple", text: "Care, company and dignity for elders, including a planned wellness village." },
  { name: "Health and social care", tone: "teal", text: "Health camps, diagnostics and support for families in need." },
  { name: "Agriculture and rural", tone: "orange", text: "Training and market access for Seervi farmers and rural families." },
  { name: "Youth development", tone: "blue", text: "Mentors, leadership programmes and a start for young entrepreneurs." },
  { name: "Community development", tone: "pink", text: "Stronger local Baders and shared spaces for every town." },
  { name: "Global networking", tone: "purple", text: "Connecting Seervi families and businesses across India and abroad." },
];

export const GOALS: { value: number; suffix: string; label: string; tone: Tone }[] = [
  { value: 25000, suffix: "+", label: "members", tone: "pink" },
  { value: 5000, suffix: "", label: "scholarships", tone: "blue" },
  { value: 5000, suffix: "", label: "jobs", tone: "orange" },
  { value: 2000, suffix: "", label: "businesses supported", tone: "purple" },
  { value: 100, suffix: "", label: "women leaders", tone: "teal" },
  { value: 500, suffix: "", label: "farmers trained", tone: "orange" },
];

export const VALUES: { en: string; hi: string; text: string; tone: Tone }[] = [
  { en: "Educate", hi: "शिक्षा", text: "Every Seervi child gets the chance to study as far as they want to go.", tone: "blue" },
  { en: "Empower", hi: "सशक्तिकरण", text: "Women, farmers, elders and young founders get the tools to stand on their own.", tone: "pink" },
  { en: "Elevate", hi: "उन्नति", text: "Businesses grow together, so the whole community rises with them.", tone: "teal" },
];

export const BHAVAN = {
  name: "SITEO Bhavan",
  eyebrow: "First flagship project",
  text: "SITEO's first community welfare project in India: one building for the organisation, students, health care and shared spaces, to be built in the coming years.",
  floors: [
    { floor: "5th floor", use: "Multipurpose hall, gym, cafeteria and library" },
    { floor: "3rd and 4th floors", use: "Girls' hostel, 25 rooms a floor, for 50 students" },
    { floor: "2nd floor", use: "SITEO head office" },
    { floor: "1st floor", use: "Diagnostic centre" },
    { floor: "Ground floor", use: "Health centre" },
  ],
  also: "Also planned: education and industry consultancy.",
};

export const VILLAGE = {
  name: "SITEO Senior Citizen Village",
  eyebrow: "Second flagship project",
  tagline: "A healthy, spiritual, happy life",
  text: "A 10-acre wellness community on the banks of the Cauvery in Karnataka, where Seervi elders can live with care, company and dignity.",
  stats: [
    { value: "10", label: "acres" },
    { value: "50", label: "rooms" },
    { value: "10-bed", label: "hospital and lab" },
  ],
  features: [
    "Riverside location near the Cauvery",
    "Senior-friendly design: no steps, wheelchair accessible",
    "24×7 security and medical support",
    "Healthy organic food from its own farm",
    "Solar power and rainwater harvesting",
    "A spiritual, peaceful and active community life",
  ],
  places: [
    { photo: "village-residential", name: "Residential blocks" },
    { photo: "village-yoga", name: "Yoga and bhajan hall" },
    { photo: "village-hospital", name: "Hospital and diagnostic centre" },
    { photo: "village-dining", name: "Canteen and dining" },
    { photo: "village-gaushala", name: "Gaushala" },
    { photo: "village-farm", name: "Organic farm" },
    { photo: "village-orchard", name: "Fruit orchard" },
    { photo: "village-walk", name: "Walking track and garden" },
  ] as { photo: PhotoId; name: string }[],
};

export const LONG_TERM = [
  "Seervi International Business Chamber",
  "Seervi University and Skill Institute",
  "Senior Citizen Wellness Township",
  "Multi-speciality hospital",
  "National Seervi Trade and Investment Fund",
  "Global Seervi Business Network",
];

export const WAYS_TO_JOIN: { title: string; tone: Tone; text: string; message: string }[] = [
  { title: "Member", tone: "pink", text: "Be part of SITEO and hear first about events, scholarships and the expo.", message: "Namaste, I would like to become a SITEO member." },
  { title: "Mentor", tone: "blue", text: "Give an hour a month to a student or a young founder from the community.", message: "Namaste, I would like to mentor with SITEO." },
  { title: "Investor", tone: "orange", text: "Back Seervi startups and growing businesses through the community network.", message: "Namaste, I am interested in supporting SITEO as an investor." },
  { title: "Volunteer", tone: "teal", text: "Help run events, camps and the next expo in your town.", message: "Namaste, I would like to volunteer with SITEO." },
];

export const EXPO = {
  name: "Seervi Business Expo 2026",
  dates: "27 and 28 June 2026",
  hours: "9 AM to 6 PM",
  venue: "Varin International Residential School, Tumkur, Karnataka",
  organiser: "Seervi Samaj Mahasabha Karnataka and Seervi Samaj Tumkur",
  // How the site credits the organisers wherever the expo and SITEO's start are told.
  credit: "The expo was an initiative led by Seervi Samaj Mahasabha Karnataka and Seervi Samaj Tumkur, and the launchpad for SITEO.",
  theme: "Connect, network, grow",
  stats: [
    { value: 11000, suffix: "+", label: "visitors", tone: "orange" as Tone },
    { value: 70, suffix: "+", label: "exhibitors", tone: "pink" as Tone },
    { value: 6, suffix: "", label: "industry zones", tone: "blue" as Tone },
    { value: 2, suffix: "", label: "days of business", tone: "teal" as Tone },
  ],
  zones: [
    { name: "Manufacturing", tone: "orange" as Tone },
    { name: "Startups", tone: "pink" as Tone },
    { name: "Real estate and construction", tone: "blue" as Tone },
    { name: "Agriculture and organic", tone: "teal" as Tone },
    { name: "Women entrepreneurs", tone: "pink" as Tone },
    { name: "Education and career", tone: "purple" as Tone },
  ],
};

export type Post = {
  slug: string;
  date: string; // ISO
  title: string;
  tone: Tone;
  summary: string;
  body: string[];
};

export const POSTS: Post[] = [
  {
    slug: "new-siteo-website",
    date: "2026-12-10",
    title: "The new SITEO website is live",
    tone: "teal",
    summary: "One place for SITEO news, events and the expo archive. Event registration and the Kutumb family register come next.",
    body: [
      "SITEO now has its own home on the web at siteo.in. It explains what SITEO is, what it is working on and how you can take part.",
      "Over the coming months the site will add event registration and SITEO Kutumb, a digital family register for the Seervi community.",
      "Until then, the quickest way to reach the team is WhatsApp. Write to us and we will get back to you.",
    ],
  },
  {
    slug: "siteo-and-seervi-capital-launched",
    date: "2026-06-28",
    title: "SITEO and Seervi Capital launched at the expo",
    tone: "pink",
    summary: "The business sessions of Seervi Business Expo 2026 introduced SITEO as the permanent organisation that carries the expo's work forward.",
    body: [
      "On the second day of Seervi Business Expo 2026 in Tumkur, the business sessions introduced two new names: SITEO and Seervi Capital.",
      "SITEO, the Seervi International Trade & Education Organization, is the permanent platform for the community's trade, education and all-round development. It is proposed as a Section 8 company with four arms: Seervi Capital, Trade & Expo, Education & Skill, and Welfare & CSR.",
      "Seervi Capital is the proposed financial arm. Its aim is to invest the community's savings in the community's own growth: its traders, entrepreneurs, students and startups.",
    ],
  },
  {
    slug: "vision-document-2026-2031",
    date: "2026-06-27",
    title: "Vision Document 2026 to 2031 released",
    tone: "blue",
    summary: "Ten pillars and six goals for the next five years, from 5,000 scholarships to 2,000 businesses supported.",
    body: [
      "The SITEO Vision Document sets out what the organisation will work on until 2031, under one motto: from unity comes strength, and from strength, prosperity.",
      "It names ten pillars, from education and trade to senior citizens and global networking, and sets goals for 2031: 25,000+ members, 5,000 scholarships, 5,000 jobs, 2,000 businesses supported, 100 women leaders and 500 farmers trained.",
      "It also looks further ahead, to a Seervi University and Skill Institute, a business chamber and a multi-speciality hospital.",
    ],
  },
];

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
