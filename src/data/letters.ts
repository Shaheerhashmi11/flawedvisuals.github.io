// First letters in the box — meaningful comments from the reels, chosen
// separately from the homepage Voices wall so the two never duplicate.
// Also seeded into D1 by migrations/0001_letters.sql; this copy lets the
// page show them even before the database binding is configured.
export const seedLetters = [
  { id: "seed-1", message: "I miss my childhood days so much . I pray that I can visit Saudi again, so I can relive these memories.....with my wife and kids. ❤️", name: "from the comments", place: "Old Othaim Mall / Safiri Land, Riyadh", type: "memory", pinned: 1 },
  { id: "seed-2", message: "Thank you for keeping these beautiful memories alive for us", name: "from the comments", place: "The memories we left behind", type: "comment", pinned: 1 },
  { id: "seed-3", message: "I grew up here my home my hometown my everything I spend 20 years there", name: "from the comments", place: "Ghubaira, Riyadh", type: "memory", pinned: 0 },
  { id: "seed-4", message: "Bro This reel really makes me cry... kia piyary din thy apny mama baba k sath — what lovely days those were, with mama and baba", name: "from the comments", place: "Eid shopping", type: "memory", pinned: 0 },
  { id: "seed-5", message: "I got lost here as a kid", name: "from the comments", place: "Al-Haram Center", type: "memory", pinned: 0 },
  { id: "seed-6", message: "those one dish parties and after taraweeh gatherings were really something else", name: "from the comments", place: "Hara Park, Riyadh", type: "memory", pinned: 0 },
  { id: "seed-7", message: "Riyadh gallery is woven into every corner of our childhood", name: "from the comments", place: "Riyadh Gallery", type: "memory", pinned: 0 },
  { id: "seed-8", message: "As soon as it reopens, I'm going to take my kids there and run up and down those iconic stairs just like my dad let me 😍😍", name: "from the comments", place: "Shola Market, Riyadh", type: "memory", pinned: 0 },
];
