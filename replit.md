# Snel Online

Dutch Snel-online.nu website with a large flying superhero mascot and a translucent rotating globe.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

Naast websites biedt Snel Online maatwerk webapplicaties en AI-integraties. Een team van specialisten helpt direct, ook bij complexe vraagstukken. SEO-tests en regelmatige beveiligingsaudits maken deel uit van de dienstverlening.

## User preferences

- Preserve the existing snel-online.nu theme.
- The avatar must fly across the screen like Superman, large, and make a circuit around a transparent globe rotating in the background. Use a genuine flying pose and a separately fluttering cape, not a rotated standing image.
- Klantdemo's mogen niet in het menu of via zichtbare links op de website staan. Bij de Boileau-demo moet de adresbalk op het eigen domein blijven; het achterliggende Replit-adres is geen klantgerichte verwijzing.

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
