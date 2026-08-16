<!-- Context: project-intelligence/technical-domain | Priority: critical | Version: 1.0 -->

# Technical Domain

**Purpose**: Capture the Fintrack monorepo stack and all coding patterns agents must follow.

## Core Concept

Fintrack is a pnpm/Turborepo monorepo. API contracts live in `packages/contracts`, backend orchestration lives in NestJS + CQRS, and the architecture is designed to add web and mobile clients (Iteration 2+) without touching the API or contracts.

## Primary Stack

| Layer | Technology | Notes |
|---|---|---|
| Runtime | Node.js 22 | Required |
| Language | TypeScript 5.8 | Strict ESM — `.js` extensions in all imports |
| API framework | NestJS 11 + Express | Standard platform (NOT Fastify) |
| RPC layer | oRPC (`@orpc/contract`, `@orpc/nest`) | Contract-first, type-safe |
| CQRS | `@nestjs/cqrs` | CommandBus + QueryBus |
| ORM | Drizzle ORM + postgres-js | Schema-first migrations |
| Package manager | pnpm 10 | Workspaces |
| Monorepo tooling | Turborepo 2 | Task graph with `^build` deps |

## Package Boundaries (never violate)

```
packages/domain         ← entity interfaces + repository interfaces ONLY — ZERO deps
packages/db             ← Drizzle schema + repo impls — depends on domain
packages/contracts      ← oRPC contracts + Zod schemas — source of truth for the API
packages/typescript-config / eslint-config — tooling, no runtime code

apps/api                ← NestJS application — imports all packages
apps/web                ← (future) Next.js
apps/mobile             ← (future) Expo
```

Rule: `packages/` must NEVER import from `apps/`. Circular package deps are a Turborepo build error.

## Canonical Patterns

### oRPC Controller Pattern

Every controller method must follow this exact shape — no exceptions:

```typescript
@Controller()
export class AccountsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Implement(appContract.accounts.list)
  list() {
    return implement(appContract.accounts.list).handler(
      async (): Promise<AccountDto[]> =>
        this.executeOrpc(() =>
          this.queryBus.execute(new ListAccountsQuery(STUB_USER_ID)),
        ),
    )
  }

  private async executeOrpc<T>(run: () => Promise<T>): Promise<T> {
    try { return await run() } catch (error) { throwOrpcError(error) }
  }
}
```

Key rules:
- `@Controller()` (no path) on the class
- `@Implement(appContract.<feature>.<procedure>)` on each method
- Return `implement(...).handler(async ({ input }) => ...)` — never return data directly
- Wrap every call in `this.executeOrpc()`
- Import `throwOrpcError` from `../../common/helpers/throw-orpc-error.js`
- `STUB_USER_ID = 'stub-user-id'` until Iteration 2 (auth)

### CQRS File Structure

```
apps/api/src/application/<feature>/
  commands/
    <action>.command.ts              ← data carrier ONLY, no logic
    handlers/
      <action>.handler.ts            ← @CommandHandler, all business logic here
  queries/
    <name>.query.ts
    handlers/
      <name>.handler.ts              ← @QueryHandler, all read logic here
  <feature>.module.ts                ← imports CqrsModule, registers all handlers + providers
```

### oRPC Contract Pattern

```typescript
// packages/contracts/src/accounts/accounts.contract.ts
import { oc } from '@orpc/contract'
import { z } from 'zod'

const AccountSchema = z.object({ id: z.string(), name: z.string(), ... })

export const accountsContract = {
  list: oc.output(z.array(AccountSchema)),
  getById: oc.input(z.object({ id: z.string() })).output(AccountSchema),
  create: oc.input(CreateAccountInputSchema).output(AccountSchema),
  delete: oc.input(z.object({ id: z.string() })).output(z.object({ success: z.boolean() })),
}
```

Then compose in `packages/contracts/src/index.ts`:
```typescript
export const appContract = { accounts: accountsContract, transactions: transactionsContract }
```

### Repository DI — Symbol Tokens

```typescript
// apps/api/src/common/providers/account-repository.provider.ts
export const ACCOUNT_REPOSITORY = Symbol('ACCOUNT_REPOSITORY')
export const AccountRepositoryProvider = {
  provide: ACCOUNT_REPOSITORY,
  useValue: new AccountRepositoryImpl(getDbClient(env.DATABASE_URL)) satisfies AccountRepository,
}

// In a handler — always inject via Symbol:
constructor(@Inject(ACCOUNT_REPOSITORY) private readonly repo: AccountRepository) {}
```

NEVER import a repository implementation directly in a handler.

### DB Schema Pattern

```typescript
// packages/db/src/schema/accounts.ts
import { pgTable, text, pgEnum, timestamp, numeric } from 'drizzle-orm/pg-core'

export const accounts = pgTable('accounts', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  balance: numeric('balance', { precision: 19, scale: 4 }).notNull().default('0'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})
```

### NOT_FOUND Error Pattern

```typescript
// In a query handler when entity is not found:
if (!account) throw new ORPCError('NOT_FOUND', { message: 'Account not found' })
```

## Naming Conventions

| Type | Convention | Example |
|---|---|---|
| Files | kebab-case | `create-account.handler.ts` |
| Classes | PascalCase | `CreateAccountHandler`, `AccountsController` |
| Functions/hooks | camelCase | `getDbClient`, `throwOrpcError` |
| Database identifiers | snake_case | `user_id`, `created_at`, `account_type` |
| NestJS DI tokens | UPPER_SNAKE_CASE Symbol | `ACCOUNT_REPOSITORY` |

## Key Conventions (critical, do not break)

- **IDs**: always `uuidv7()` — never uuid v4, never auto-increment
- **Monetary amounts**: `numeric(19,4)` in DB, always `string` in TypeScript — NEVER `number`
- **Dates in Zod**: `z.coerce.date()` — handles ISO string input from JSON
- **ESM imports**: always use `.js` extension — e.g. `import { x } from './foo.js'`
- **No business logic in controllers** — controllers only bridge oRPC ↔ CQRS bus
- **No `process.env` in feature code** — only in `apps/api/src/env.ts`

## Iteration Roadmap

| Iteration | Scope |
|---|---|
| 1 (current) | Backend only, stub user ID (`STUB_USER_ID`), no auth, no tests |
| 2 | Auth (Better Auth or Clerk), real `userId` from oRPC context |
| 3 | Web app (Next.js + TanStack Router/Query), oRPC browser client |
| 4 | Mobile app (Expo), bank/exchange integrations |

## Codebase References

- `packages/contracts/src/index.ts` — app contract composition
- `packages/domain/src/index.ts` — all entity + repo interfaces
- `apps/api/src/router/accounts/accounts.controller.ts` — canonical controller pattern
- `apps/api/src/application/accounts/accounts.module.ts` — canonical application module
- `apps/api/src/common/providers/account-repository.provider.ts` — DI provider pattern
- `apps/api/src/common/helpers/throw-orpc-error.ts` — error conversion helper
- `apps/api/src/env.ts` — centralized env access
- `packages/db/src/schema/accounts.ts` — canonical Drizzle schema
- `packages/db/src/client.ts` — DB singleton
- `ARCHITECTURE.md` — all ADR decisions

## Related

- `development-workflows.md`
- `navigation.md`
- `../../ARCHITECTURE.md`
- `../../AGENTS.md`
