import type { APIRoute } from "astro";
import { memories, cities } from "../data/memories";

// Simple static sitemap generated from the archive data — no extra deps.
export const GET: APIRoute = ({ site }) => {
  const base = site?.toString().replace(/\/$/, "") ?? "https://flawedvisuals.com";
  const paths = [
    "/",
    "/map/",
    "/memories/",
    "/places/",
    ...cities.map((c) => `/places/${c.slug}/`),
    ...memories.map((m) => `/memories/${m.slug}/`),
    "/about/",
    "/request/",
    "/letters/",
  ];
  const urls = paths
    .map((p) => `  <url><loc>${base}${p}</loc></url>`)
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
