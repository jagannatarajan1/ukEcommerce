# ukEcommerce

Pizza ordering platform planning and implementation repository.

## Documentation

- [Technical Decisions](./TECHNICAL_DECISIONS.md)

## Tech Stack

- Turborepo monorepo
- pnpm workspaces
- Next.js App Router
- TypeScript
- Tailwind CSS
- Base UI
- Prisma
- Supabase-ready Postgres/Auth/Realtime/Storage

## Repository Layout

```txt
apps/
  web/                 # Next.js app
packages/
  db/                  # Prisma schema/client
  types/               # Shared TypeScript types
  ui/                  # Shared UI primitives
  validators/          # Shared Zod schemas
```

## Getting Started

Install dependencies:

```bash
pnpm install
```

Generate Prisma client:

```bash
pnpm db:generate
```

Run the web app:

```bash
pnpm dev
```

Run checks:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Environment Files

Copy examples before connecting Supabase/Postgres:

```bash
cp apps/web/.env.example apps/web/.env.local
cp packages/db/.env.example packages/db/.env
```
