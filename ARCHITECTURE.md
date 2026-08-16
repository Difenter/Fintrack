# Fintrack — Architecture Decision Record

This document captures the key architectural decisions for the Fintrack personal finance tracker, their rationale, and how to extend the system in future iterations.

---

## Stack Overview

| Layer | Technology | Version |
|---|---|---|
| Runtime | Node.js | 22+ |
| Language | TypeScript | 5.8 (strict ESM) |
| API framework | NestJS + Fastify | 11.x |
| RPC layer | oRPC (`@orpc/nest`) | latest |
| CQRS bus | `@nestjs/cqrs` | 11.x |
| ORM | Drizzle ORM + postgres-js | latest |
| Contracts | `@orpc/contract` + Zod | latest |
| Monorepo | pnpm workspaces + Turborepo | pnpm 10.x |
| Package manager | pnpm | 10.x |

---

## ADR-001 — oRPC over REST or tRPC

**Decision**: Use oRPC (`@orpc/contract`, `@orpc/nest`, `@orpc/server`) as the API layer.

**Context**: The project needs a type-safe API that can serve multiple clients (web, mobile) without duplicating types. Choices considered: plain REST with OpenAPI codegen, tRPC, oRPC.

**Rationale**:

- **Contract-first** (`@orpc/contract`): the `appContract` object defined in `packages/contracts` is the single source of truth — routes, input schemas, output schemas, all in one place. No annotation drift between controller and docs.
- **NestJS integration** (`@orpc/nest`): the `@Implement(contract.procedure)` decorator wires NestJS DI and CQRS naturally. No custom adapter code.
- **Framework-agnostic clients**: oRPC generates type-safe clients that work in browser, React Native, and server-side contexts without sharing the NestJS runtime.
- **vs tRPC**: tRPC is router-centric; it couples the router definition to the implementation. oRPC separates the contract (package) from the handler (NestJS controller), which maps better to CQRS and allows the contract to be consumed independently.
- **vs REST + codegen**: codegen introduces a build step and tends to drift. oRPC contracts are plain TypeScript — refactoring is instant and type-checked.

**Consequence**: all client code should use the generated oRPC client from `packages/contracts`. Never call raw HTTP endpoints.

---

## ADR-002 — CQRS Bus via `@nestjs/cqrs`

**Decision**: All business logic is expressed as Commands and Queries dispatched through `CommandBus` and `QueryBus`.

**Context**: The application will grow to include bank integrations, scheduled jobs, and event-driven balance updates. A flat service layer becomes a spaghetti of circular dependencies at scale.

**Rationale**:

- **Separation of reads and writes**: queries never mutate state; commands never return domain data (only a confirmation or the created entity). This constraint is enforced by file structure.
- **Scalability path**: the bus abstraction allows commands to be made async (queued) without changing call sites in controllers.
- **Testability**: each handler is an isolated class with explicit dependencies. Unit-testing a handler requires no HTTP stack.
- **File structure convention** (must be followed for all future features):
  ```
  application/<feature>/
    commands/
      <action>.command.ts          ← data carrier only, no logic
      handlers/
        <action>.handler.ts        ← @CommandHandler, business logic here
    queries/
      <name>.query.ts
      handlers/
        <name>.handler.ts          ← @QueryHandler, read logic here
    <feature>.module.ts            ← registers CqrsModule + all handlers + providers
  ```

**Consequence**: controllers must never contain business logic. If a handler grows large, extract domain services — but keep them injected via NestJS DI, not instantiated directly.

---

## ADR-003 — Repository Pattern with Symbol Tokens

**Decision**: Repository interfaces live in `packages/domain` (zero dependencies). Implementations live in `packages/db`. NestJS wires them via `Symbol` injection tokens defined in `apps/api/src/common/providers/`.

**Context**: Domain logic must not depend on the database driver. This is also the minimum requirement for testability (swap the implementation with an in-memory fake in tests).

**Rationale**:

- `packages/domain` has **zero runtime dependencies** — it defines only TypeScript interfaces and entity types. Any package can import it.
- `packages/db` implements those interfaces using Drizzle ORM. It has no knowledge of NestJS.
- `apps/api` is the only place that knows about both: it creates the implementation and registers it via `useValue` in a NestJS provider.

**Symbol token convention**:
```typescript
// apps/api/src/common/providers/account-repository.provider.ts
export const ACCOUNT_REPOSITORY = Symbol('ACCOUNT_REPOSITORY')
export const AccountRepositoryProvider = {
  provide: ACCOUNT_REPOSITORY,
  useValue: new AccountRepositoryImpl(getDbClient(env.DATABASE_URL)) satisfies AccountRepository,
}
```

**Inject in handlers**:
```typescript
constructor(@Inject(ACCOUNT_REPOSITORY) private readonly repo: AccountRepository) {}
```

**Consequence**: never `import` a repository implementation directly in a handler. Always go through the token. This keeps handlers testable and the domain layer clean.

---

## ADR-004 — Unit of Work Deferred

**Decision**: No Unit of Work (UoW) / transaction manager in Iteration 1.

**Context**: The Carter source project used a UoW pattern for cross-aggregate transactions. Fintrack defers this because no multi-aggregate writes exist yet.

**When to add**: when a command must write to two or more tables atomically (e.g., creating a transaction and updating an account balance in a single DB transaction).

**How to add (future)**:
1. Define a `UnitOfWork` interface in `packages/domain`.
2. Implement `DrizzleUnitOfWork` in `packages/db` using `db.transaction(async (tx) => {...})`.
3. Register it as a provider the same way as repositories.
4. Inject it in the relevant command handler.

---

## ADR-005 — Authentication Deferred (Stub User ID)

**Decision**: No authentication in Iteration 1. All user-scoped queries use `STUB_USER_ID = 'stub-user-id'`.

**Where stubs live**: both `accounts.controller.ts` and `transactions.controller.ts` have a `const STUB_USER_ID` at the top with a `TODO (Iteration 2)` comment.

**How to replace in Iteration 2**:
1. Choose an auth provider (e.g., Better Auth, Clerk, Supabase Auth).
2. Add an oRPC middleware that extracts the user ID from the request context and injects it via `os.$context<{ userId: string }>()`.
3. Remove `STUB_USER_ID` from controllers; read `context.userId` from the oRPC handler's second argument instead.

---

## ADR-006 — Drizzle Schema as Source of Truth

**Decision**: Database schema is defined in `packages/db/src/schema/` using Drizzle's TypeScript DSL. Migrations are generated with `drizzle-kit generate`.

**Workflow**:
```bash
pnpm db:generate   # generates SQL migration files into packages/db/src/migrations/
pnpm db:migrate    # applies pending migrations to the database
```

**Why not auto-migrate on startup**: running DDL on application boot is unsafe in production (concurrent deployments, rollback complexity). Migrations are an explicit deploy step.

**Decimal convention**: monetary amounts are stored as `numeric(19, 4)` in Postgres and exposed as `string` in TypeScript/contracts to avoid floating-point issues. Never use `number` for amounts.

---

## How to Add a New Feature (8-Step Guide)

Example: adding a `budgets` domain.

1. **Domain types** — `packages/domain/src/budgets/budget.entity.ts` + `budget.repository.ts`
2. **DB schema** — `packages/db/src/schema/budgets.ts`, re-export from `packages/db/src/schema/index.ts`
3. **DB repository implementation** — `packages/db/src/repositories/budget.repository.impl.ts`
4. **Contracts** — `packages/contracts/src/budgets/budgets.contract.ts`, add to `appContract` in `packages/contracts/src/index.ts`
5. **Provider** — `apps/api/src/common/providers/budget-repository.provider.ts` (new Symbol token + `useValue`)
6. **CQRS handlers** — `apps/api/src/application/budgets/commands/` and `queries/` with all handler files
7. **Application module** — `apps/api/src/application/budgets/budgets.module.ts` (register `CqrsModule`, all handlers, the provider)
8. **Router** — `apps/api/src/router/budgets/budgets.controller.ts` + `budgets.module.ts`, import `BudgetsRouterModule` in `apps/api/src/router/router.module.ts`

Then run `pnpm db:generate && pnpm db:migrate` to apply the schema change.

---

## Adding Web and Mobile (Iteration 2)

The monorepo is already structured for this. Both `apps/web/` and `apps/mobile/` have placeholder `package.json` files.

**Web (Next.js)**:
1. Scaffold with `pnpm create next-app apps/web --ts --tailwind --app`
2. Install `@orpc/client` and create a typed client pointing at the API
3. Import `appContract` from `@fintrack/contracts` — all types are already available

**Mobile (Expo)**:
1. Scaffold with `pnpm create expo-app apps/mobile --template`
2. Same oRPC client setup as web

**Shared UI**: add `packages/ui/` if web and mobile share components (shadcn for web, Tamagui or NativeWind for mobile).

---

## Package Boundaries

```
packages/domain      ← interfaces + entity types only; zero deps
packages/db          ← Drizzle schema + repository impls; depends on domain
packages/contracts   ← oRPC contracts + Zod schemas; depends on domain for DTOs
packages/typescript-config  ← tsconfig presets; zero deps
packages/eslint-config      ← ESLint rule sets; zero deps

apps/api             ← NestJS application; depends on all packages above
apps/web             ← (future) Next.js app; depends on contracts
apps/mobile          ← (future) Expo app; depends on contracts
```

**Rule**: packages must never import from `apps/`. Apps may import from any package. Circular package dependencies are a build error (Turborepo enforces this).
