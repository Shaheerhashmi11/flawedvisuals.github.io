// Memory archive data model.
// Phase 1: city-level pins (Riyadh / Jeddah / Dammam).
// Phase 2: area-level pins — the `area` field (e.g. "Ghubaira", "Malaz")
// and per-memory coordinates are already here so no rebuild is needed.
//
// PROTOTYPE DATA: titles come from Shaheer's real top reels (Dec 2026
// research). Reel URLs point at the Instagram profile until exact reel
// URLs are inventoried — do not invent reel IDs. Thumbnails are styled
// CSS placeholders until real reel covers are supplied.

export interface Memory {
  slug: string;
  title: string;
  city: "Riyadh" | "Jeddah" | "Dammam" | "Everywhere";
  area?: string; // neighbourhood, for phase-2 area pins
  lat?: number;
  lng?: number;
  era: string; // e.g. "1990s", "2001"
  theme: "Objects" | "Places" | "Rituals" | "Quiet City";
  stamp: string; // film date-stamp label
  blurb: string;
  reelUrl: string;
  featured?: boolean;
  story?: string; // longer write-up; placeholder shown until written
}

const IG = "https://www.instagram.com/flawed.visuals/";

export const cities = [
  { name: "Riyadh", slug: "riyadh", arabic: "الرياض", lat: 24.7136, lng: 46.6753,
    tagline: "Parks, school runs and the neighbourhoods in between." },
  { name: "Jeddah", slug: "jeddah", arabic: "جدة", lat: 21.4858, lng: 39.1925,
    tagline: "Old markets, sea air and streets that raised people." },
  { name: "Dammam", slug: "dammam", arabic: "الدمام", lat: 26.4207, lng: 50.0888,
    tagline: "The Eastern Province chapter — first pin still to come." },
] as const;


export const memories: Memory[] = [
  {
    slug: "toy-viewer",
    title: "The red toy viewer",
    city: "Everywhere",
    era: "1990s",
    theme: "Objects",
    stamp: "SUMMER, 1998",
    blurb: "Click through Makkah and Madinah, one tiny frame at a time.",
    reelUrl: IG,
    featured: true,
  },
  {
    slug: "riyadh-parks",
    title: "Riyadh parks montage",
    city: "Riyadh",
    lat: 24.7136,
    lng: 46.6753,
    era: "1990s–2000s",
    theme: "Places",
    stamp: "FRIDAY AFTERNOON",
    blurb: "The parks every family rotated through, one weekend at a time.",
    reelUrl: IG,
    featured: true,
  },
  {
    slug: "ice-cream-freezer",
    title: "The ice-cream freezer",
    city: "Everywhere",
    era: "1990s",
    theme: "Objects",
    stamp: "AFTER SCHOOL",
    blurb: "Sliding the glass lid and digging for the one at the bottom.",
    reelUrl: IG,
    featured: true,
  },
  {
    slug: "water-gallon",
    title: "Road-trip water gallon",
    city: "Everywhere",
    era: "1990s–2000s",
    theme: "Rituals",
    stamp: "HIGHWAY, 6 AM",
    blurb: "Every long drive started with filling it to the brim.",
    reelUrl: IG,
    featured: true,
  },
  {
    slug: "school-run-2001",
    title: "The school run",
    city: "Riyadh",
    area: "Malaz",
    lat: 24.6833,
    lng: 46.7167,
    era: "2001",
    theme: "Rituals",
    stamp: "DEC, 2001 · 6:30 AM",
    blurb: "Cold mornings, fogged windows, the same route every day.",
    reelUrl: IG,
    featured: true,
  },
  {
    slug: "rimal-center",
    title: "Rimal Center",
    city: "Riyadh",
    lat: 24.76,
    lng: 46.73,
    era: "2000s",
    theme: "Places",
    stamp: "EID SHOPPING",
    blurb: "Where the Eid outfit hunt always seemed to end up.",
    reelUrl: IG,
  },
  {
    slug: "shobra-market",
    title: "Shobra Market",
    city: "Jeddah",
    lat: 21.49,
    lng: 39.19,
    era: "1990s–2000s",
    theme: "Places",
    stamp: "JEDDAH, OLD TOWN",
    blurb: "Narrow lanes, fabric shops, and prices everyone remembers differently.",
    reelUrl: IG,
    featured: true,
  },
  {
    slug: "al-nadi-al-ahli-street",
    title: "Al Nadi Al Ahli Street",
    city: "Jeddah",
    lat: 21.52,
    lng: 39.17,
    era: "2000s",
    theme: "Places",
    stamp: "JEDDAH",
    blurb: "A street name that unlocks a whole childhood for some people.",
    reelUrl: IG,
  },
];

// PLACEHOLDER comments wall — SAMPLE CONTENT ONLY.
// These are NOT real comments and NOT real usernames. They exist so Shaheer
// can judge the layout. Replace with real, curated comments (with usernames
// credited) before launch.
export const sampleComments = [
  {
    quote: "SAMPLE — a meaningful comment from a reel will sit here, exactly as written.",
    attribution: "@sample_username",
    context: "on the school run reel",
  },
  {
    quote: "SAMPLE — the kind of comment where someone finds an old school friend again.",
    attribution: "@placeholder_name",
    context: "on the Riyadh parks reel",
  },
  {
    quote: "SAMPLE — a memory someone shared that deserves to be kept, not scrolled past.",
    attribution: "@example_user",
    context: "on the Shobra Market reel",
  },
];

export const eras = [...new Set(memories.map((m) => m.era))];
export const themes = [...new Set(memories.map((m) => m.theme))];
export const byCity = (city: string) => memories.filter((m) => m.city === city);
