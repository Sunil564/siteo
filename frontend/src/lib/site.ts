// Site-wide facts and contacts. One place to change them.

export const SITE = {
  name: "SITEO",
  fullName: "Seervi International Trade & Education Organization",
  url: "https://siteo.in",
  tagline: "An initiative of the Seervi Samaj, for education, enterprise and community.",
  mottoHi: "एकता से शक्ति, शक्ति से समृद्धि",
  mottoEn: "From unity comes strength, and from strength, prosperity.",
  builtBy: "WYRD Designs",
  builtByUrl: "https://wyrddesigns.in",
};

export const CONTACT = {
  phoneDisplay: "+91 99000 83036",
  phoneHref: "tel:+919900083036",
  whatsappNumber: "919900083036",
  email: "seervibusinessexpo@gmail.com",
  instagram: "seervibusinessexpo",
  instagramHref: "https://instagram.com/seervibusinessexpo",
  region: "Karnataka, India",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV = [
  { href: "/about", label: "About" },
  { href: "/what-we-do", label: "What we do" },
  { href: "/expo-2026", label: "Expo 2026" },
  { href: "/events", label: "Events" },
  { href: "/news", label: "News" },
] as const;

// Kutumb is reserved: flip to true when the family register goes live.
export const FEATURES = { kutumb: false };
