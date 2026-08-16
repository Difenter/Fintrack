<!-- Context: core/workflows/development-workflow | Priority: high | Version: 1.0 -->

# Development Workflow

**Purpose**: Step-by-step sequencing for common change types in Fintrack.

## Start Any Feature or Change

1. Understand the request fully before opening a file.
2. Load project context: `technical-domain.md` → relevant deep-dive.
3. If the change touches 4+ files, decompose into subtasks with acceptance criteria first.
4. Implement, then validate with `pnpm typecheck` and `pnpm lint`.
5. Before claiming done, verify: does `pnpm build` pass? Are there console errors?

## Add a New Domain Feature (canonical 8-step)

See `ARCHITECTURE.md → "How to Add a New Feature"` for the full guide. Short version:

1. `packages/domain` — entity interface + repository interface
2. `packages/db/src/schema` — Drizzle table + re-export
3. `packages/db/src/repositories` — repository implementation
4. `packages/contracts` — oRPC contract + add to `appContract`
5. `apps/api/src/common/providers` — Symbol token + `useValue` provider
6. `apps/api/src/application/<feature>` — CQRS commands + queries + handlers
7. `apps/api/src/application/<feature>/<feature>.module.ts` — register everything
8. `apps/api/src/router/<feature>` — controller + module → import in `router.module.ts`

Then: `pnpm --filter @fintrack/db db:generate` → review migration → `pnpm typecheck`.

## Add or Change a Contract (API Shape)

1. Edit `packages/contracts/src/<feature>/<feature>.contract.ts`.
2. If input/output types change, update `packages/domain` entity or DTO type too.
3. Update the controller handler in `apps/api/src/router/<feature>/`.
4. Update the CQRS query/command and handler if payload changes.
5. Run `pnpm typecheck` — TypeScript will find every broken call site.

## Add or Change a DB Schema

1. Edit `packages/db/src/schema/<table>.ts`.
2. Re-export from `packages/db/src/schema/index.ts` if it's a new file.
3. Update the repository implementation in `packages/db/src/repositories/`.
4. Update the domain entity interface in `packages/domain/src/`.
5. Run `pnpm --filter @fintrack/db db:generate --name=<descriptive_name>`.
6. Review the generated migration file in `packages/db/src/migrations/`.
7. Run `pnpm --filter @fintrack/db db:migrate` only against a local/test DB.

## Add or Change Environment Variables

1. Edit `apps/api/src/env.ts` to add the new variable with a default or required check.
2. Update `apps/api/.env.example`.
3. Do not read `process.env` directly in feature code — always go through `env.ts`.

## DB Utility Commands

| Command | What it does | When to use |
|---|---|---|
| `db:generate` | Generate migration files from schema changes | After editing `packages/db/src/schema/**` |
| `db:migrate` | Apply pending migrations to configured DB | Intentionally, against a local/test DB only |
| `db:seed` | Upsert predefined dev/test data | When seed data changes but schema is already up to date |
| `db:reset` | Drop all schemas + re-migrate + seed | Fresh local dev setup |
| `db:clear` | Drop all schemas + re-migrate (no seed) | Fresh start without sample data |
| `db:studio` | Open Drizzle Studio (visual DB browser) | Inspecting local data |

Run all DB commands as: `pnpm --filter @fintrack/db db:<command>`

## Root Commands

```bash
pnpm dev              # all apps in watch mode (builds packages first via ^build)
pnpm dev:api          # API only
pnpm build            # full production build
pnpm lint             # ESLint across all packages
pnpm typecheck        # tsc --noEmit across all packages
pnpm format           # Prettier fix
pnpm format:check     # Prettier check (CI)
pnpm test             # run tests
```

## Related

- `ARCHITECTURE.md` — ADR decisions + 8-step feature guide
- `AGENTS.md` — AI navigation overview
- `../project-intelligence/technical-domain.md` — stack + patterns
