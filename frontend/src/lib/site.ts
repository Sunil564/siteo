// Site-wide facts and contacts. One place to change them.

export const SITE = {
  name: "SITEO",
  fullName: "Seervi International Trade & Education Organization",
  url: "https://siteo.in",
  tagline: "An initiative of the Seervi Samaj, for education, enterprise and community.",
  fullNameHi: "सीरवी इंटरनेशनल ट्रेड एंड एजुकेशन ऑर्गनाइज़ेशन",
  taglineHi: "सीरवी समाज की एक पहल: शिक्षा, उद्यम और समुदाय के लिए।",
  mottoHi: "एकता से शक्ति, शक्ति से समृद्धि",
  mottoEn: "From unity comes strength, and from strength, prosperity.",
  builtBy: "WYRD Designs",
  builtByUrl: "https://wyrddesigns.in",
};

export const CONTACT = {
  // Calls only, no WhatsApp. Temporary number: change it here when the new one is ready.
  phoneDisplay: "+91 87920 43182",
  phoneHref: "tel:+918792043182",
  email: "siteo.official@gmail.com",
  instagram: "siteo.official.in",
  instagramHref: "https://instagram.com/siteo.official.in",
  region: "Karnataka, India",
};

export const NAV = [
  { href: "/about", label: "About" },
  { href: "/what-we-do", label: "What we do" },
  { href: "/membership", label: "Membership" },
  { href: "/expo-2026", label: "Expo 2026" },
  { href: "/events", label: "Events" },
  { href: "/news", label: "News" },
] as const;

export const NAV_HI: Record<string, string> = {
  "/": "होम",
  "/about": "हमारे बारे में",
  "/what-we-do": "हमारा काम",
  "/membership": "सदस्यता",
  "/expo-2026": "एक्सपो 2026",
  "/events": "कार्यक्रम",
  "/news": "समाचार",
  "/contact": "संपर्क",
};

// Kutumb is reserved: flip to true when the family register goes live.
export const FEATURES = { kutumb: false };
