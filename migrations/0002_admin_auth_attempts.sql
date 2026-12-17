-- Admin brute-force protection: failed ADMIN_TOKEN attempts per hashed IP.
-- The API also creates this table itself (CREATE TABLE IF NOT EXISTS), so
-- running this migration manually is optional.
CREATE TABLE IF NOT EXISTS admin_auth_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ip_hash TEXT NOT NULL,
  attempted_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_admin_attempts_ip_time
  ON admin_auth_attempts(ip_hash, attempted_at);
