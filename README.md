# seedbed

One place to keep every idea and thing to do. See [spec.md](spec.md) and [GLOSSARY.md](GLOSSARY.md).

## Install

Needs Node 22.19 or newer.

```sh
git clone git@github.com:rishijain/seedbed.git
cd seedbed
npm install
```

## Run locally

```sh
npm run dev
```

This applies any pending migrations to the local database, then starts the app at the address Vite prints (normally http://localhost:5173). No Cloudflare account is needed.

The page should show "Hello from the database.", which it reads from the local database through `/api/hello`. Stop the app with Ctrl+C.

## Migrations

Migrations are SQL files in `migrations/`, applied in filename order.

```sh
npm run db:migrate                               # apply pending migrations locally
npx wrangler d1 migrations create DB <name>      # add a new one
```

The local database is kept in `.wrangler/`. Delete that folder to start again from an empty database.

## Check and build

```sh
npm run typecheck
npm run build      # type-checks, then builds into dist/
```

## Project layout

| Path | Contents |
|---|---|
| `src/client/` | React front end |
| `src/worker/` | Hono API, run by the Worker |
| `migrations/` | Database migrations |
| `wrangler.jsonc` | Worker and D1 settings |

## Troubleshooting

- **Port 5173 is in use:** Vite picks the next free port. Use the address it prints.
- **`no such table` errors:** run `npm run db:migrate`.
- **`@cloudflare/vite-plugin` is held at 1.x:** version 2 does not read `wrangler.jsonc`, so do not upgrade it on its own.
