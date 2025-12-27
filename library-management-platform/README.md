# Personal Library Management Platform

Production-ready monorepo for a high-contrast, sharp-corner personal library system. Includes admin dashboard, client web, mobile PWA, NestJS API, shared UI/design system, and Prisma database.

## Stack
- Monorepo: Turborepo + pnpm
- Frontend: Next.js 14 (App Router), TypeScript, Tailwind CSS, Radix UI, Lucide, Zustand, React Query, RHF + Zod, Recharts
- Backend: NestJS, Node 20, Prisma, PostgreSQL, Redis, JWT auth
- DevOps: Docker Compose (Postgres, Redis), GitHub Actions CI, ESLint/Prettier/Husky, Jest/RTL/Playwright

## Quickstart
1. Install pnpm and Turbo: `npm i -g pnpm turbo`
2. Install deps: `pnpm install`
3. Copy env: `cp .env.example .env` and fill secrets
4. Start infra: `pnpm docker:up`
5. Generate Prisma client: `pnpm db:generate`
6. Dev servers: `pnpm dev`

## Apps
- `apps/web-dashboard` – Admin dashboard
- `apps/client-app` – Client-facing web
- `apps/mobile-pwa` – PWA shell
- `apps/api` – NestJS API

## Packages
- `packages/ui` – Shared UI kit
- `packages/database` – Prisma schema/migrations
- `packages/types` – Shared types
- `packages/config` – Shared lint/ts configs
- `packages/utils` – Utilities

## Testing
- `pnpm test` (unit/integration)
- `pnpm test:e2e` (Playwright)

## Lint/Format
- `pnpm lint`
- `pnpm format`

## Docker
- Compose: `pnpm docker:up`
- Down: `pnpm docker:down`

## CI
GitHub Actions runs lint, test, build on push/PR.
