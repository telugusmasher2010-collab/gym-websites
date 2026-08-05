# ⚠️ ACTION REQUIRED — Rotate the committed admin password FIRST

**Do this before deploying anything.** A real, working admin password is
currently committed in plain text in this repo:

- `Webs for all Four/Growth/config.json`  → `admin.password` (also
  `admin.email`, `admin.name`, and `port` are in that file)

Also committed, currently empty but still credential-shaped:
- `Webs for all Four/Launch/admin-config.json`
- `Webs for all Four/Scale/admin-config.json`

### What to do
1. **Rotate the Growth password** — generate a strong new random password.
   The old one is already in git history, so treat it as compromised.
2. **Remove credentials from the committed JSON files** — empty out
   `password` (and admin email/name if you like) from `Growth/config.json` so
   no secret sits in the repo.
3. **Move credentials to env vars** — set on Render, for every site:
   - `ADMIN_EMAIL` = admin login email
   - `ADMIN_PASSWORD` = the (new) password
   - plus `DATABASE_URL`, `PORT` per the deploy guide
   Caveat: only Authority actually reads `ADMIN_EMAIL`/`ADMIN_PASSWORD`
   today. For Growth/Launch/Scale you must first add env support to each
   `server.js` (copy the pattern from `Authority/server.js:11-25`). Until
   then env vars are ignored by those three.
4. **Never commit `config.json` / `admin-config.json` again.** The root
   `.gitignore` now blocks them. If you previously committed one, also
   purge it from git history (`git rm --cached` now; consider
   `git filter-repo` to scrub secrets from history).
5. **If the repo has been shared/pushed**, assume the password is exposed
   and rotate any account that reuses it.

### Good hygiene going forward
- Keep local dev credentials in `.env` and/or local `config.json` that is
  git-ignored — never the tracked copy.
- Prefer committing a `config.example.json` with empty/placeholder values.

---

# Render deployment notes (owner summary)

- No build step for any site — always `npm start` (`node server.js`).
- Create one Render web service per site, working dir = that site's folder.
- See `deployment-guide-updated.md` for the full env-var table and the
  Postgres (`DATABASE_URL`) status of each server.