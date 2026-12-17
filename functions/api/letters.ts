import { json, originOk, publicCols, sha256, validateLetter } from "../_lib.js";

export async function onRequestGet({ request, env }: any) {
  if (!env.DB) return json({ error: "Memory Box database is not configured yet." }, 503);
  const url = new URL(request.url);
  const q = (url.searchParams.get("q") || "").trim().slice(0, 80);
  const page = Math.max(1, parseInt(url.searchParams.get("page") || "1", 10) || 1);
  const limit = 12, offset = (page - 1) * limit;
  try {
    if (url.searchParams.get("random") === "1") {
      const row = await env.DB.prepare(`SELECT ${publicCols} FROM letters WHERE status='approved' ORDER BY RANDOM() LIMIT 1`).first();
      return json({ letters: row ? [row] : [] });
    }
    const where = q ? "status='approved' AND (place LIKE ? OR message LIKE ? OR name LIKE ?)" : "status='approved'";
    const binds = q ? [`%${q}%`, `%${q}%`, `%${q}%`] : [];
    const total = await env.DB.prepare(`SELECT COUNT(*) AS n FROM letters WHERE ${where}`).bind(...binds).first();
    const { results } = await env.DB.prepare(
      `SELECT ${publicCols} FROM letters WHERE ${where} ORDER BY pinned DESC, created_at DESC, id DESC LIMIT ? OFFSET ?`
    ).bind(...binds, limit, offset).all();
    return json({ letters: results, page, total: total?.n ?? 0, hasMore: offset + results.length < (total?.n ?? 0) });
  } catch { return json({ error: "Could not load letters." }, 500); }
}

export async function onRequestPost({ request, env }: any) {
  if (!env.DB) return json({ error: "Memory Box is not open for letters yet." }, 503);
  if (!originOk(request)) return json({ error: "Bad origin." }, 403);
  let input: any;
  try { input = await request.json(); } catch { return json({ error: "Invalid request." }, 400); }
  const v = validateLetter(input);
  if (!v.ok) return json({ error: v.error === "spam" ? "Thank you." : v.error }, v.error === "spam" ? 200 : 400);
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const ipHash = await sha256(`${env.IP_HASH_SALT || "flawedvisuals"}:${ip}`);
  try {
    const recent = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM letters WHERE ip_hash=? AND created_at > datetime('now','-1 hour')"
    ).bind(ipHash).first();
    if ((recent?.n ?? 0) >= 5) return json({ error: "Too many letters in one hour — please try later." }, 429);
    // Moderation queue: submissions are ALWAYS pending, never auto-public.
    await env.DB.prepare(
      "INSERT INTO letters (message,name,place,type,status,flagged,ip_hash) VALUES (?,?,?,?, 'pending',?,?)"
    ).bind(v.value.message, v.value.name, v.value.place, v.value.type, v.value.flagged, ipHash).run();
    return json({ ok: true, message: "Thank you — your letter is in my box. I read every one before it appears." }, 201);
  } catch { return json({ error: "Could not save your letter." }, 500); }
}
