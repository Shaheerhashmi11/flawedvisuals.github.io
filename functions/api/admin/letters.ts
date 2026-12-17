import { adminAuth, json, originOk } from "../../_lib.js";

export async function onRequestGet({ request, env }: any) {
  const auth = await adminAuth(request, env);
  if (!auth.ok) return json({ error: auth.error }, auth.status);
  if (!env.DB) return json({ error: "Database not configured." }, 503);
  const status = new URL(request.url).searchParams.get("status") || "pending";
  const allowed = ["pending", "approved", "rejected", "all"];
  if (!allowed.includes(status)) return json({ error: "Bad status." }, 400);
  const sql = status === "all"
    ? "SELECT id,message,name,place,type,status,pinned,flagged,created_at FROM letters ORDER BY created_at DESC LIMIT 200"
    : "SELECT id,message,name,place,type,status,pinned,flagged,created_at FROM letters WHERE status=? ORDER BY flagged DESC, created_at ASC LIMIT 200";
  const stmt = env.DB.prepare(sql);
  const { results } = status === "all" ? await stmt.all() : await stmt.bind(status).all();
  return json({ letters: results });
}

export async function onRequestPost({ request, env }: any) {
  if (!originOk(request)) return json({ error: "Bad origin." }, 403);
  const auth = await adminAuth(request, env);
  if (!auth.ok) return json({ error: auth.error }, auth.status);
  if (!env.DB) return json({ error: "Database not configured." }, 503);
  let input: any;
  try { input = await request.json(); } catch { return json({ error: "Invalid request." }, 400); }
  const id = parseInt(input?.id, 10);
  const action = input?.action;
  if (!id || !["approve", "reject", "pin", "unpin", "delete"].includes(action)) return json({ error: "Bad action." }, 400);
  const queries: Record<string, string> = {
    approve: "UPDATE letters SET status='approved' WHERE id=?",
    reject: "UPDATE letters SET status='rejected', pinned=0 WHERE id=?",
    pin: "UPDATE letters SET pinned=1, status='approved' WHERE id=?",
    unpin: "UPDATE letters SET pinned=0 WHERE id=?",
    delete: "DELETE FROM letters WHERE id=?",
  };
  await env.DB.prepare(queries[action]).bind(id).run();
  return json({ ok: true });
}
