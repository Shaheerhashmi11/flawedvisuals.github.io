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

// --- Admin brute-force protection ---
// Failed ADMIN_TOKEN attempts are rate-limited per hashed IP: after
// ADMIN_MAX_FAILURES failures within ADMIN_WINDOW_SECONDS, further admin
// requests from that IP get 429 until old failures age out. A successful
// login clears that IP's failures. The attempts table is self-creating so
// the already-provisioned D1 database needs no manual migration.
export const ADMIN_MAX_FAILURES = 10;
export const ADMIN_WINDOW_SECONDS = 3600;
const attemptsTableReady = new WeakMap();
async function ensureAttemptsTable(db) {
  if (!attemptsTableReady.has(db)) {
    attemptsTableReady.set(db, (async () => {
      await db.prepare(
        "CREATE TABLE IF NOT EXISTS admin_auth_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT, ip_hash TEXT NOT NULL, attempted_at INTEGER NOT NULL)"
      ).run();
      await db.prepare(
        "CREATE INDEX IF NOT EXISTS idx_admin_attempts_ip_time ON admin_auth_attempts(ip_hash, attempted_at)"
      ).run();
    })());
  }
  return attemptsTableReady.get(db);
}
export async function adminAuth(request, env, nowSeconds = Math.floor(Date.now() / 1000)) {
  const given = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (!given) return { ok: false, status: 401, error: "Unauthorized." };
  if (!env.DB) {
    // No database to rate-limit against; keep plain constant-time auth.
    return (await tokenOk(request, env))
      ? { ok: true }
      : { ok: false, status: 401, error: "Unauthorized." };
  }
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const ipHash = await sha256(`${env.IP_HASH_SALT || "flawedvisuals"}:admin:${ip}`);
  try {
    await ensureAttemptsTable(env.DB);
    const since = nowSeconds - ADMIN_WINDOW_SECONDS;
    await env.DB.prepare("DELETE FROM admin_auth_attempts WHERE attempted_at <= ?").bind(since).run();
    const row = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM admin_auth_attempts WHERE ip_hash=? AND attempted_at > ?"
    ).bind(ipHash, since).first();
    if ((row?.n ?? 0) >= ADMIN_MAX_FAILURES) {
      return { ok: false, status: 429, error: "Too many failed attempts — please try again later." };
    }
    if (await tokenOk(request, env)) {
      await env.DB.prepare("DELETE FROM admin_auth_attempts WHERE ip_hash=?").bind(ipHash).run();
      return { ok: true };
    }
    await env.DB.prepare(
      "INSERT INTO admin_auth_attempts (ip_hash, attempted_at) VALUES (?,?)"
    ).bind(ipHash, nowSeconds).run();
    const failures = (row?.n ?? 0) + 1;
    return failures >= ADMIN_MAX_FAILURES
      ? { ok: false, status: 429, error: "Too many failed attempts — please try again later." }
      : { ok: false, status: 401, error: "Unauthorized." };
  } catch {
    // Fail closed on auth errors, but do not lock Shaheer out if the
    // attempts table itself is unavailable: fall back to token check only
    // when it succeeds, otherwise 401.
    return (await tokenOk(request, env))
      ? { ok: true }
      : { ok: false, status: 401, error: "Unauthorized." };
  }
}
