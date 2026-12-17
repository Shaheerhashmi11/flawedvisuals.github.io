# Memory Box setup (one-time, ~10 minutes in Cloudflare dashboard)

Code is in `functions/api/letters.ts` (public), `functions/api/admin/letters.ts`
(moderation), schema + 8 seed letters in `migrations/0001_letters.sql`.
Until the steps below are done, /letters/ shows the seed letters read-only and
submissions politely say the box is not open yet. Nothing breaks.

## 1. Create the D1 database
Cloudflare dashboard → Storage & databases → D1 → Create database →
name: `flawedvisuals-letters` (free tier is plenty: millions of letters).
Or with Wrangler after `wrangler login`: `wrangler d1 create flawedvisuals-letters`.

## 2. Run the migration (creates table + seeds 8 letters)
Dashboard → D1 → flawedvisuals-letters → Console → paste the contents of
`migrations/0001_letters.sql` → Execute.
Or: `wrangler d1 execute flawedvisuals-letters --remote --file=migrations/0001_letters.sql`

## 3. Bind it to Pages (Production AND Preview) — done in wrangler.toml
The `DB` → `flawedvisuals-letters` binding lives in `wrangler.toml`:
top-level `[[d1_databases]]` for Production and
`[[env.preview.d1_databases]]` for Preview (same database). Because a
wrangler.toml exists, the dashboard Bindings UI is read-only — edit the
file, not the dashboard. Redeploy after changing it.

## 4. Set secrets (Production AND Preview)
Settings → Variables and secrets → Add (type: Secret/encrypted):
- `ADMIN_TOKEN` — a long random password only Shaheer knows (password manager).
  This is the moderation password for /letters/admin/. Never commit it to git.
- `IP_HASH_SALT` — another long random string (salts hashed IPs; IPs are never stored raw).
Redeploy after adding.

## 5. Moderate
Visit https://flawedvisuals.com/letters/admin/ , paste ADMIN_TOKEN, Load.
Approve / pin / reject / delete. Submissions are always `pending` first —
nothing is ever auto-public. Flagged letters (links/profanity) sort first.

## Local test
`npm run build && npx wrangler pages dev dist -b ADMIN_TOKEN=dev-token`
then apply migration locally:
`npx wrangler d1 execute flawedvisuals-letters --local --file=migrations/0001_letters.sql`
(the [[d1_databases]] binding in wrangler.toml is used locally too.)
