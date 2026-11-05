/**
 * Single source of truth for public profile data. Used by the JSON-LD,
 * the server-rendered homepage summary, the about/contact/terms pages,
 * and the Markdown version served to AI agents.
 */

export const SITE_URL = "https://chirag.rocks";

export const PROFILE = {
  name: "Chirag Kushwaha",
  role: "Full Stack Engineer",
  tagline:
    "Full Stack Engineer building high-performance web apps and native-fidelity browser experiences.",
  email: "chiragkushwaha1811+mac@gmail.com",
  location: {
    city: "Bengaluru",
    region: "Karnataka",
    country: "IN",
    countryName: "India",
  },
  resume: `${SITE_URL}/Resume.pdf`,
  image: `${SITE_URL}/apple-icon.webp`,
  social: {
    github: "https://github.com/ChiragKushwaha",
    linkedin: "https://www.linkedin.com/in/chirag-kushwaha/",
    x: "https://x.com/ChiragKushwaha_",
    leetcode: "https://leetcode.com/u/ChiragKushwaha/",
    topmate: "https://topmate.io/chirag_kushwaha",
  },
  skills: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Tailwind CSS",
    "WebAssembly",
    "Progressive Web Apps",
    "Web APIs",
  ],
} as const;

export interface Project {
  name: string;
  url: string;
  description: string;
  category: string;
  /** Defaults to "Web Browser". */
  operatingSystem?: string;
}

/** Apps shown in Launchpad that live on their own domains. */
export const PROJECTS: Project[] = [
  {
    name: "thePDF",
    url: "https://thepdf.tech/",
    description:
      "Free, 100% private in-browser PDF editor: edit text, sign with X.509 certificates, scan and convert — no uploads.",
    category: "BusinessApplication",
  },
  {
    name: "Silent Syllable",
    url: "https://silentsyllable.vercel.app/",
    description:
      "Learn the American Sign Language alphabet and numbers; your camera checks each hand shape on-device.",
    category: "EducationalApplication",
  },
  {
    name: "AdWizz",
    url: "https://chiragkushwaha.github.io/AdWizz/",
    description:
      "Free, open-source ad blocker for Android: blocks ads, pop-ups, trackers and scam sites in every app with an on-device DNS filter. No root, about 2 MB.",
    category: "UtilitiesApplication",
    operatingSystem: "Android",
  },
  {
    name: "WTF Deals",
    url: "https://wtfdeals.in/",
    description:
      "Made-to-order 3D printed toys in India: articulated flexi dragons and animals, fidget toys, desk buddies and custom name keychains.",
    category: "ShoppingApplication",
  },
  {
    name: "Dalal",
    url: "https://dalal.wtf/",
    description:
      "Land records and cadastral plot finder — an independent viewer of public LDA government GIS plot records.",
    category: "ReferenceApplication",
  },
  {
    name: "Philia",
    url: "https://thephilia.in/",
    description:
      "Ask someone you know an anonymous question and find out if the feeling is mutual; a private chat opens only when you both choose to.",
    category: "SocialNetworkingApplication",
  },
  {
    name: "MyNeta",
    url: "https://myneta.vercel.app/",
    description:
      "Election transparency for India: self-declared assets, criminal cases, education, election results and legislative records for every sitting MP, in 23 languages.",
    category: "ReferenceApplication",
  },
  {
    name: "Sacred Texts",
    url: "https://sacred-texts.xyz/",
    description:
      "The world's sacred literature — scripture, myth and the esoteric, beautifully read.",
    category: "ReferenceApplication",
  },
  {
    name: "AlgoViz",
    url: "https://algorithms.sacred-texts.xyz/",
    description:
      "Algorithms you can see — animated, step-by-step visualizations of sorting, graphs and dynamic programming.",
    category: "EducationalApplication",
  },
  {
    name: "SpeakSpanish",
    url: "https://sp4nish.vercel.app/",
    description:
      "Learn Spanish one swipe at a time — 700+ words across 90 topics.",
    category: "EducationalApplication",
  },
  {
    name: "Toonflix",
    url: "https://t00nflix.vercel.app/",
    description:
      "Stream comics, manga and toons — a Netflix-style reader for the public domain.",
    category: "EntertainmentApplication",
  },
];

/** Secondary pages every locale exposes. */
export const INFO_PAGES = [
  { slug: "about", label: "About" },
  { slug: "contact", label: "Contact" },
  { slug: "terms", label: "Terms & Privacy" },
] as const;
