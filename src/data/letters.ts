// First letters in the box — the voice comments already on the homepage.
// Also seeded into D1 by migrations/0001_letters.sql; this copy lets the
// page show them even before the database binding is configured.
import { voiceComments } from "./memories";
export const seedLetters = voiceComments.map((c, i) => ({
  id: `seed-${i + 1}`,
  message: c.translation ? `${c.quote} — ${c.translation}` : c.quote,
  name: "from the comments",
  place: c.reelTitle,
  type: "memory",
  pinned: i < 2 ? 1 : 0,
}));
