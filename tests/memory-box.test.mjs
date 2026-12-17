import assert from "node:assert";
import { validateLetter, originOk } from "../functions/_lib.js";

assert.equal(validateLetter({ message: "I remember Malaz", name: "", place: "Malaz", type: "memory" }).ok, true);
assert.equal(validateLetter({ message: "hi" }).ok, false);
assert.equal(validateLetter({ message: "x".repeat(1001) }).ok, false);
assert.equal(validateLetter({ message: "hello", website: "spam" }).error, "spam");
assert.equal(validateLetter({ message: "see https://a.example https://b.example https://c.example" }).ok, false);
assert.equal(validateLetter({ message: "see https://a.example" }).value.flagged, 1);
assert.equal(validateLetter({ message: "anonymous letter", type: "bogus" }).value.type, "memory");
assert.equal(validateLetter({ message: "anonymous letter" }).value.name, null);
assert.equal(originOk(new Request("https://flawedvisuals.com/api/letters", { headers: { Origin: "https://evil.example" } })), false);
assert.equal(originOk(new Request("https://flawedvisuals.com/api/letters", { headers: { Origin: "https://flawedvisuals.com" } })), true);
console.log("memory-box tests passed");

// --- admin brute-force protection ---
import { adminAuth, ADMIN_MAX_FAILURES } from "../functions/_lib.js";
function fakeDb() {
  const rows = [];
  return {
    rows,
    prepare(sql) {
      let binds = [];
      const stmt = {
        bind(...args) { binds = args; return stmt; },
        async run() {
          if (sql.startsWith("DELETE FROM admin_auth_attempts WHERE attempted_at")) {
            for (let i = rows.length - 1; i >= 0; i--) if (rows[i].attempted_at <= binds[0]) rows.splice(i, 1);
          } else if (sql.startsWith("DELETE FROM admin_auth_attempts WHERE ip_hash")) {
            for (let i = rows.length - 1; i >= 0; i--) if (rows[i].ip_hash === binds[0]) rows.splice(i, 1);
          } else if (sql.startsWith("INSERT INTO admin_auth_attempts")) {
            rows.push({ ip_hash: binds[0], attempted_at: binds[1] });
          }
          return { success: true };
        },
        async first() {
          if (sql.startsWith("SELECT COUNT(*)")) {
            return { n: rows.filter((r) => r.ip_hash === binds[0] && r.attempted_at > binds[1]).length };
          }
          return null;
        },
      };
      return stmt;
    },
  };
}
const adminReq = (token, ip = "203.0.113.7") => new Request("https://flawedvisuals.com/api/admin/letters", {
  headers: { Authorization: `Bearer ${token}`, "CF-Connecting-IP": ip },
});
{
  const env = { DB: fakeDb(), ADMIN_TOKEN: "correct-token", IP_HASH_SALT: "test-salt" };
  const now = 1_800_000_000;
  // No token: 401 and not counted.
  assert.equal((await adminAuth(new Request("https://flawedvisuals.com/api/admin/letters"), env, now)).status, 401);
  assert.equal(env.DB.rows.length, 0);
  // Correct token works and stores nothing.
  assert.equal((await adminAuth(adminReq("correct-token"), env, now)).ok, true);
  // Failures 1..9 -> 401, 10th -> 429.
  for (let i = 1; i < ADMIN_MAX_FAILURES; i++) {
    assert.equal((await adminAuth(adminReq("wrong"), env, now + i)).status, 401, `failure ${i}`);
  }
  assert.equal((await adminAuth(adminReq("wrong"), env, now + 10)).status, 429);
  // Locked out even with the correct token; other IPs unaffected.
  assert.equal((await adminAuth(adminReq("correct-token"), env, now + 11)).status, 429);
  assert.equal((await adminAuth(adminReq("correct-token", "198.51.100.9"), env, now + 11)).ok, true);
  // After the window passes, correct token works again and clears failures.
  assert.equal((await adminAuth(adminReq("correct-token"), env, now + 7200)).ok, true);
  assert.equal(env.DB.rows.filter((r) => r.attempted_at > now + 3600).length, 0);
  // Raw IP is never stored.
  assert.ok(env.DB.rows.every((r) => !r.ip_hash.includes("203.0.113")));
}
console.log("admin rate-limit tests passed");
