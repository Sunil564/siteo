// Text is word for word from reference/SITEO_MEMBERSHIP_CONTENT.md: change it there first.
// Fees are left out on purpose: this repository is public and the site shows no amounts.
// Only server components import this file, so the text is not sent to the browser twice.

import type { Tone } from "./photos";

export type MembershipId = "founder" | "life" | "women" | "youth";
type Benefits = { question: string; intro: string; items: string[]; note?: string };

export type MembershipContent = {
  about: { question: string; intro: string; listLead: string; items: string[] };
  types: {
    question: string;
    intro: string;
    labels: { type: string; validity: string; transfer: string };
    rows: { id: MembershipId; tone: Tone; name: string; validity: string; validityLink?: string; transfer: string }[];
  };
  founder: { question: string; intro: string; groups: { title: string; items: string[] }[] };
  life: Benefits;
  women: Benefits;
  youth: Benefits;
  funds: { question: string; paras: string[]; points: { mark: string; title: string; items: string[] }[] };
  upgrade: { question: string; yes: string; answer: string };
};

export const MEMBERSHIP: MembershipContent = {
  about: {
    question: "What is SITEO?",
    intro: "SITEO stands for the Seervi International Trade and Education Organisation. It is a national organisation established to assist and support its members in the fields of trade and education.",
    listLead: "Key areas of support include:",
    items: [
      "Providing career counselling for students",
      "Offering counselling for students aspiring to study outside India",
      "Providing information on various central and state government schemes and subsidies",
      "Offering guidance on import and export procedures",
      "Assisting members in setting up new manufacturing units"
    ]
  },
  types: {
    question: "What are the different types of SITEO Membership?",
    intro: "SITEO offers four membership categories:",
    labels: {
      type: "Membership Type",
      validity: "Eligibility / Validity",
      transfer: "Transferability"
    },
    rows: [
      {
        id: "founder",
        tone: "orange",
        name: "Founder Member",
        validity: "Lifetime",
        validityLink: "refer to Founder Membership benefits",
        transfer: "Transferable up to the 4th generation"
      },
      {
        id: "life",
        tone: "blue",
        name: "Life Member",
        validity: "Lifetime of the member",
        transfer: "Non-transferable"
      },
      {
        id: "women",
        tone: "purple",
        name: "Women Wing",
        validity: "Valid for 5 years",
        transfer: "Non-transferable"
      },
      {
        id: "youth",
        tone: "pink",
        name: "Youth Wing",
        validity: "Valid up to age 35",
        transfer: "Non-transferable"
      }
    ]
  },
  founder: {
    question: "What are the benefits of SITEO Founder Membership?",
    intro: "Founder Members receive the following benefits:",
    groups: [
      {
        title: "Trade & Education Advisory",
        items: [
          "Personalised career counselling for the children/students of Founder Members",
          "Personalised counselling for students of Founder Members who wish to study outside India",
          "Details on central and state government schemes and subsidies",
          "Guidance on import and export procedures",
          "Assistance in setting up new manufacturing units"
        ]
      },
      {
        title: "Network & Governance",
        items: [
          "Full access to business and industrialist networks within India and abroad",
          "Access to the Seervi business network and professional network (CAs, Doctors, Lawyers) across India",
          "Eligibility to serve on the National Executive Committee and State Executive Committees",
          "Voting rights for the National Executive Committee and State Executive Committees"
        ]
      },
      {
        title: "Family & Legacy Privileges",
        items: [
          "Membership transferable to a nominee up to the 4th generation (i.e., 3 transfers permitted)",
          "Complimentary entry for one Women Wing membership",
          "Eligibility for one add-on family member to become a Founder Member upon paying the applicable fee",
          "Recognition on the Founder Members Wall of Honour at the Head Office and on the official SITEO website"
        ]
      },
      {
        title: "Business Visibility & Databases",
        items: [
          "Priority access to set up a business stall at the Seervi Business Expo",
          "Free business advertisement on SITEO's official Instagram account and YouTube channel twice a year",
          "Access to the Seervi industrial, manufacturing, and educational database of India",
          "Priority listing as a verified supplier/partner in the SITEO Digital Business Directory"
        ]
      }
    ]
  },
  life: {
    question: "What are the benefits of SITEO Life Membership?",
    intro: "Life Membership is valid for the lifetime of the member and is non-transferable. The benefits are similar to those of Founder Membership; however, priority access to benefits is given first to Founder Members and then to Life Members.",
    items: [
      "Full access to the Seervi business, industrial, and professional networks across India",
      "Standard access to set up stalls at the Seervi Business Expo (following Founder Member priority booking)",
      "Access to general seminars, workshops, and government-scheme awareness sessions"
    ]
  },
  women: {
    question: "What are the benefits of SITEO Women Wing Membership?",
    intro: "Women Wing members receive the following benefits:",
    items: [
      "Listings for home and food businesses, as well as women-led business showcases on the SITEO platform",
      "Participation in exclusive women's entrepreneurship workshops, financial literacy camps, and digital marketing training",
      "Priority stall booking in dedicated women-entrepreneur pavilions at the Seervi Business Expo",
      "Peer-to-peer mentorship connecting aspiring women founders with established community leaders",
      "Eligibility for Women Wing (Ladies Wing) Working Committees and National Women Wing representative roles",
      "Voting rights limited to the SITEO Women Wing",
      "Women Wing members may renew their membership every 5 years at the prevailing fee"
    ],
    note: "(Note: This membership is non-transferable and valid for 5 years.)"
  },
  youth: {
    question: "What are the benefits of SITEO Youth Wing Membership?",
    intro: "Youth Wing members receive the following benefits:",
    items: [
      "Access to the SITEO Investor Committee and interested investors for upcoming startups",
      "Access to venture mentorship",
      "Internship, job placement referrals through the SITEO member network",
      "Personalised career counselling",
      "Personalised counselling for students who wish to study outside India",
      "Voting rights limited to the SITEO Youth Wing",
      "Youth Wing members turning 35 may seamlessly upgrade to Life or Founder Membership upon paying the applicable fee."
    ],
    note: "(Note: This membership is non-transferable and valid up to the age of 35 years.)"
  },
  funds: {
    question: "How will the membership funds be utilised by SITEO?",
    paras: [
      "The objective of SITEO is not merely to collect membership fees; rather, these funds are intended to establish a robust and sustainable framework for the social, educational, healthcare, and industrial development of the Seervi community.",
      "The membership fees collected from members are proposed to be utilized for the following key objectives:"
    ],
    points: [
      {
        mark: "a)",
        title: "National Headquarters and Branch Offices",
        items: [
          "Establishing the national headquarters of SITEO in Bengaluru.",
          "Opening branch offices in various states, based on requirements and the number of members."
        ]
      },
      {
        mark: "b)",
        title: "Health Services and Multipurpose Center",
        items: [
          "Developing a modern multipurpose center.",
          "Providing facilities such as medical labs, diagnostic centers, and doctor consultations.",
          "Arranging consultations with specialist doctors via tele-consultation.",
          "Guiding patients in the community to access appropriate specialist doctors, hospitals, and better medical services."
        ]
      },
      {
        mark: "c)",
        title: "Education and Support for UPSC Aspirants",
        items: [
          "Providing scholarships to deserving and talented UPSC aspirants.",
          "Offering necessary support and guidance to hostels for students from the Seervi community who are preparing for the UPSC in various cities across the country.",
          "Raising awareness within the community regarding higher education and competitive examinations."
        ]
      },
      {
        mark: "d)",
        title: "Financial Security and Stability",
        items: [
          "30% of the membership fee will be kept secure in a bank fixed deposit (FD).",
          "This will provide financial stability to the organization and create a secure fund for future initiatives."
        ]
      },
      {
        mark: "e)",
        title: "Digital Database and Member Directory",
        items: [
          "To create a robust digital database of the Seervi community across India.",
          "To develop a ‘Verified Member Directory’ containing authenticated information about all members.",
          "To bring together the community's entrepreneurs, business owners, professionals, academicians, and youth onto a single digital platform."
        ]
      },
      {
        mark: "f)",
        title: "Future expansion of multipurpose centers at the national level",
        items: [
          "Developing multipurpose centers across all major states in the country in the long term.",
          "Providing facilities such as medical labs, diagnostic services, and doctor consultations at these centers.",
          "Revenue generated from these centers will be utilized to strengthen SITEO's financial position and to support initiatives in education, healthcare, youth development, and other community welfare activities."
        ]
      }
    ]
  },
  upgrade: {
    question: "Can a Life Membership be converted to a Founder Membership?",
    yes: "Yes.",
    answer: "A Life Membership can be converted to a Founder Membership by paying the differential amount toward the prevailing Founder Membership fee as of the date the member chooses to upgrade."
  }
};
