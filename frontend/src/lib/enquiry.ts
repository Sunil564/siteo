// What an enquiry is: shared by the contact form, the API and the admin portal.

export const INTERESTS = {
  member: { en: "Membership", hi: "सदस्यता" },
  mentor: { en: "Mentoring", hi: "मेंटरिंग" },
  investor: { en: "Investing", hi: "निवेश" },
  volunteer: { en: "Volunteering", hi: "स्वयंसेवा" },
  events: { en: "Event updates", hi: "कार्यक्रमों की जानकारी" },
  expo: { en: "Seervi Business Expo", hi: "सीरवी बिज़नेस एक्सपो" },
  chapter: { en: "Starting a chapter", hi: "चैप्टर शुरू करना" },
  other: { en: "Something else", hi: "कुछ और" },
} as const;
export type InterestKey = keyof typeof INTERESTS;
export const INTEREST_KEYS = Object.keys(INTERESTS) as InterestKey[];

export const STATUSES = {
  new: { label: "New", tone: "blue" },
  contacted: { label: "Contacted", tone: "orange" },
  accepted: { label: "Accepted", tone: "teal" },
  closed: { label: "Closed", tone: "purple" },
} as const;
export type Status = keyof typeof STATUSES;
export const STATUS_KEYS = Object.keys(STATUSES) as Status[];

export type Enquiry = {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  phone: string;
  email: string;
  town: string;
  interest: InterestKey;
  message: string;
  lang: "en" | "hi";
  status: Status;
  note: string;
  /** Date to call them again, YYYY-MM-DD (India time). */
  followUp?: string;
  /** Every status change, oldest first. */
  history?: { at: string; status: Status }[];
};

/** A plain address only: no spaces, quotes, angle brackets or ?&# that could smuggle extra mail headers. */
export const EMAIL_RE = /^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,190}\.[A-Za-z]{2,24}$/;
export const isDate = (v: unknown): v is string => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));

/** Indian mobile or landline, with or without +91 / 0, spaces and dashes allowed. */
export function cleanPhone(raw: string) {
  const digits = raw.replace(/[^\d+]/g, "");
  const bare = digits.replace(/^\+?91(?=\d{10}$)/, "").replace(/^0(?=\d{10}$)/, "");
  return /^\d{10}$/.test(bare) ? bare : /^\+\d{8,15}$/.test(digits) ? digits : "";
}
