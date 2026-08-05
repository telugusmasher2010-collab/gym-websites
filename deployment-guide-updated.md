# Deployment Guide (Render) — Gym Sites Monorepo

Three of these sites are plain Node/Express static servers — **there is no
build step**. Deploy command is `npm start` (runs `node server.js`). Set
`PORT` via Render's standard env (heavens: Render injects its own `PORT`).

All servers run from their own folder. Point Render's root/working dir at the
site folder (e.g. `Webs for all Four/Authority`) and set Start Command to
`npm start`.

---

## Shared auth wiring (facts, reference the source)

- There is **no shared auth module** in this repo. Each `server.js` inlines
  the same pattern: it reads a local admin JSON at startup
  (`config.json` for Authority/Growth, `admin-config.json` for
  Launch/Scale) and compares `email`+`password` inline in
  `POST /api/admin/login` against that in-memory object.
- Only **Authority** reads `ADMIN_EMAIL`/`ADMIN_PASSWORD` env vars and backs
  off to `config.json` only when those are unset (Authority `server.js:11-25`).
- Growth/Launch/Scale read credentials **only** from their JSON file; they
  ignore `ADMIN_EMAIL`/`ADMIN_PASSWORD`. On Render you must either (a) add
  env support to each server, or (b) use the `/api/admin/setup` endpoint once
  against a local run, then treat the page's saved JSON as the deployed
  credential source (not recommended — prefer editing the server to read env).

## Postgres via DATABASE_URL (facts)

- Only **Authority** enables Postgres. `server.js:27-114`: if
  `process.env.DATABASE_URL` is set it builds a `pg` Pool, creates the
  tables (`CREATE TABLE IF NOT EXISTS ... SERIAL`), and wraps it behind a
  `db.query`/`db.run` interface used by all the `/api/*` handlers. Without
  `DATABASE_URL` it falls back to `better-sqlite3` (`data/authority.db`).
- `pg` is a dependency **only** in Authority's `package.json`.
- **Growth, Launch, Scale have no Postgres path** — they use
  `better-sqlite3` unconditionally and `pg` is not installed. On Render's
  ephemeral disk their SQLite files would not persist across restarts.
  To get Postgres there: add `pg` to each `package.json` and port the
  `DATABASE_URL` branch from Authority's `server.js` into each server.
  Until that's done, document them as SQLite-only.

`JWT_SECRET` is listed below for the config contract, but **no current server
reads it** — auth is a plain in-memory password compare. Adding it would be a
new (optional) auth improvement, not required to run.

---

## 1. Authority  (`Webs for all Four/Authority/`)
- Env vars: `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`,
  `PORT`
- Build/start: no build — `npm start` (`node server.js`)
- Auth: reads `ADMIN_EMAIL`/`ADMIN_PASSWORD`/`ADMIN_NAME` env; falls back to
  `config.json` if not set (`server.js:11-25`)
- Postgres: yes — `pg` Pool when `DATABASE_URL` set (`server.js:27-114`)
- Default port: 3000

## 2. Growth  (`Webs for all Four/Growth/`)  ⚠️ leaks a real password
- Env vars: `PORT` (only one read today)
- Build/start: no build — `npm start` (`node server.js`)
- Auth: reads `config.json` only (plaintext password committed — see
  `deployment-guide-user.md`). No `ADMIN_EMAIL`/`ADMIN_PASSWORD` support.
- Postgres: none — `better-sqlite3` only (`data/growth.db`)
- Default port: 3004

## 3. Launch  (`Webs for all Four/Launch/`)
- Env vars: `PORT` (only one read today)
- Build/start: no build — `npm start` (`node server.js`)
- Auth: reads `admin-config.json` only. No env support.
- Postgres: none — `better-sqlite3` only (`data/launch.db`)
- Default port: 3001

## 4. Scale  (`Webs for all Four/Scale/`)
- Env vars: `PORT` (only one read today)
- Build/start: no build — `npm start` (`node server.js`)
- Auth: reads `admin-config.json` only. No env support.
- Postgres: none — `better-sqlite3` only (`data/scale.db`)
- Default port: 3002

---

## Example site env (Authority on Render)

| Var              | Example                                         |
|------------------|-------------------------------------------------|
| `DATABASE_URL`   | `postgres://user:pass@host:5432/authority`        |
| `ADMIN_EMAIL`    | `owner@example.com`                               |
| `ADMIN_PASSWORD` | `<strong random value>`                           |
| `ADMIN_NAME`     | `Owner`                                           |
| `PORT`           | Render auto-injects                              |