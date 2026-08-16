<!-- Context: project-intelligence/development-workflows | Priority: high | Version: 1.0 -->

# Development Workflows

**Purpose**: Capture default implementation flows for Fintrack — both short sequences and full step-by-step guides.

## Core Concept

Work from shared definitions outward to consuming surfaces. Feature work in Fintrack always starts in `packages/` and ends in `apps/api`.

## Add a New API Feature (full 8-step)

Example: adding `budgets`.

**Step 1 — Domain**
```
packages/domain/src/budgets/budget.entity.ts        ← entity interface
packages/domain/src/budgets/budget.repository.ts    ← repository interface
packages/domain/src/index.ts                         ← re-export both
```

**Step 2 — DB Schema**
```
packages/db/src/schema/budgets.ts    ← pgTable definition with id, userId, amounts, timestamps
packages/db/src/schema/index.ts      ← add: export * from './budgets.js'
```
Then: `pnpm --filter @fintrack/db db:generate --name=add_budgets`

**Step 3 — DB Repository**
```
packages/db/src/repositories/budget.repository.impl.ts
packages/db/src/index.ts    ← export BudgetRepositoryImpl
```

**Step 4 — Contracts**
```
packages/contracts/src/budgets/budgets.contract.ts   ← oc.input(...).output(...)
packages/contracts/src/index.ts                       ← add budgets to appContract
```

**Step 5 — Provider**
```
apps/api/src/common/providers/budget-repository.provider.ts
  export const BUDGET_REPOSITORY = Symbol('BUDGET_REPOSITORY')
  export const BudgetRepositoryProvider = { provide: BUDGET_REPOSITORY, useValue: ... }
```

**Step 6 — CQRS Handlers**
```
apps/api/src/application/budgets/commands/create-budget.command.ts
apps/api/src/application/budgets/commands/handlers/create-budget.handler.ts
apps/api/src/application/budgets/queries/list-budgets.query.ts
apps/api/src/application/budgets/queries/handlers/list-budgets.handler.ts
...etc
```

**Step 7 — Application Module**
```
apps/api/src/application/budgets/budgets.module.ts
  @Module({ imports: [CqrsModule], providers: [BudgetRepositoryProvider, ...handlers] })
```

**Step 8 — Router**
```
apps/api/src/router/budgets/budgets.controller.ts    ← @Implement(...) handlers
apps/api/src/router/budgets/budgets.module.ts        ← imports BudgetsApplicationModule
apps/api/src/router/router.module.ts                 ← add BudgetsRouterModule to imports
```

## Change an API Contract Shape

1. Edit `packages/contracts/src/<feature>/<feature>.contract.ts` first.
2. If the DTO type changes, update the entity in `packages/domain/src/<feature>/<feature>.entity.ts`.
3. Update the controller handler in `apps/api/src/router/<feature>/<feature>.controller.ts`.
4. Update the CQRS command/query and its handler if the payload changes.
5. Run `pnpm typecheck` — TypeScript will find every mismatched call site automatically.

## Change a DB Schema

1. Edit `packages/db/src/schema/<table>.ts`.
2. Update re-exports in `packages/db/src/schema/index.ts` (if new file).
3. Update the repository impl in `packages/db/src/repositories/<entity>.repository.impl.ts`.
4. Update the domain entity interface in `packages/domain/src/`.
5. `pnpm --filter @fintrack/db db:generate --name=<descriptive_name>`.
6. Review the generated SQL in `packages/db/src/migrations/`.
7. `pnpm --filter @fintrack/db db:migrate` — only against a local/test database.

## Add a New Environment Variable

1. Add it to `apps/api/src/env.ts` with type and default.
2. Add to `apps/api/.env.example` with a comment.
3. Never read `process.env` directly in feature code — always go through `env.ts`.

## DB Commands Reference

```bash
pnpm --filter @fintrack/db db:generate   # after schema edits
pnpm --filter @fintrack/db db:migrate    # against local/test DB only
pnpm --filter @fintrack/db db:seed       # upsert predefined dev data (idempotent)
pnpm --filter @fintrack/db db:reset      # drop + migrate + seed (local full reset)
pnpm --filter @fintrack/db db:clear      # drop + migrate, no seed
pnpm --filter @fintrack/db db:studio     # visual DB browser
```

Typical flows:
- First-time local setup: `db:reset`
- Schema changed locally: `db:generate` → review migration → `db:migrate`
- Seed data changed: `db:seed`

## Validation Sequence

Always run in this order — narrowest first:
1. `pnpm --filter <package> typecheck:local` — fastest, scoped
2. `pnpm typecheck` — all packages
3. `pnpm lint`
4. `pnpm build` — only when checking for emit errors or before shipping

Never ship if any of the above fails.

## Related

- `technical-domain.md`
- `navigation.md`
- `../../ARCHITECTURE.md`
- `../../core/standards/code-quality.md`
- `../../core/workflows/development-workflow.md`
