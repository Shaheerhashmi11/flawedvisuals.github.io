# Memory Box setup (one-time, ~10 minutes in Cloudflare dashboard)

Code is in `functions/api/letters.ts` (public), `functions/api/admin/letters.ts`
(moderation), schema + 9 seed letters in `migrations/0001_letters.sql`.
Until the steps below are done, /letters/ shows the seed letters read-only and
submissions politely say the box is not open yet. Nothing breaks.

## 1. Create the D1 database
Cloudflare dashboard → Storage & databases → D1 → Create database →
name: `flawedvisuals-letters` (free tier is plenty: millions of letters).
Or with Wrangler after `wrangler login`: `wrangler d1 create flawedvisuals-letters`.

## 2. Run the migration (creates table + seeds 9 letters)
Dashboard → D1 → flawedvisuals-letters → Console → paste the contents of
`migrations/0001_letters.sql` → Execute.
Or: `wrangler d1 execute flawedvisuals-letters --remote --file=migrations/0001_letters.sql`

## 3. Bind it to Pages (Production AND Preview)
Dashboard → Workers & Pages → flawedvisuals → Settings → Bindings →
Add → D1 database → Variable name: `DB` → Database: `flawedvisuals-letters`.
Do it for Production and for Preview, then redeploy (Deployments → Retry, or push any commit).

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
`npm run build && npx wrangler pages dev dist --d1 DB --var ADMIN_TOKEN:dev-token`
then apply migration locally:
`npx wrangler d1 execute flawedvisuals-letters --local --file=migrations/0001_letters.sql`
(local DB name/binding may need the [[d1_databases]] block in wrangler.toml uncommented with a dummy id for local-only use.)
