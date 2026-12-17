// Shared Memory Box logic (pure helpers are unit-tested in tests/memory-box.test.mjs)
export const TYPES = ["memory", "suggestion", "comment"];
const BAD = ["fuck","shit","bitch","asshole","bastard","porn","casino","viagra","crypto giveaway"];
export function clean(v, max) {
  return String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}
export function validateLetter(input) {
  if (input?.website) return { ok: false, error: "spam" }; // honeypot
  const message = clean(input?.message, 1000);
  const name = clean(input?.name, 60);
  const place = clean(input?.place, 80);
  const type = TYPES.includes(input?.type) ? input.type : "memory";
  if (message.length < 3) return { ok: false, error: "Please write a little more." };
  if (String(input?.message ?? "").length > 1000) return { ok: false, error: "Letters are limited to 1000 characters." };
  const links = (message.match(/https?:\/\/|www\./gi) || []).length;
  if (links > 2) return { ok: false, error: "Too many links in one letter." };
  const lower = message.toLowerCase();
  const flagged = links > 0 || BAD.some((w) => lower.includes(w));
  return { ok: true, value: { message, name: name || null, place: place || null, type, flagged: flagged ? 1 : 0 } };
}
export function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}
export function originOk(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return true;
  try { return new URL(origin).host === new URL(request.url).host; } catch { return false; }
}
export async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
export async function tokenOk(request, env) {
  const expected = env.ADMIN_TOKEN;
  const given = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (!expected || !given) return false;
  const [a, b] = await Promise.all([sha256(given), sha256(expected)]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
export const publicCols = "id, message, name, place, type, pinned, created_at";
