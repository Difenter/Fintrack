<!-- Context: core/standards/code-quality | Priority: critical | Version: 1.0 -->

# Code Quality

**Purpose**: Define the default implementation standards agents must follow when changing Fintrack code.

## Core Concept

Prefer small, typed, composable changes that preserve Fintrack's package boundaries and contract-first architecture.

## Required Standards

- Keep shared business logic in `packages/*`; do not duplicate domain shapes inside apps.
- Treat `packages/contracts` as the API source of truth for all request/response shapes.
- Keep API controllers thin — they only bridge oRPC to the CQRS bus; move logic into command/query handlers.
- Reuse existing domain, db, and contracts packages before adding new local abstractions.
- Load env through `apps/api/src/env.ts`; do not scatter `process.env` reads through feature code.
- Follow existing naming patterns: kebab-case files, PascalCase classes, camelCase functions, snake_case DB identifiers.
- Keep comments minimal and high-signal; prefer self-explanatory naming.
- Always use `.js` extensions in TypeScript import statements (ESM NodeNext requirement).

## Fintrack Package Boundaries

| Area | Put logic here | Avoid |
|---|---|---|
| Entity interfaces / repo ports | `packages/domain/src/**` | DB-aware logic in domain |
| DB schema + repository impls | `packages/db/src/**` | Direct SQL in apps |
| API contracts + Zod schemas | `packages/contracts/src/**` | Redefining shapes in apps |
| API orchestration (CQRS) | `apps/api/src/application/**` | Business logic in controllers |
| API routing (oRPC handlers) | `apps/api/src/router/**` | Query/command logic in router |
| DI wiring | `apps/api/src/common/providers/**` | Instantiating impls in handlers |

## Change Heuristics

- If a change affects API shape → update `packages/contracts` first.
- If a change affects persisted state → update DB schema, generate migration, update repository, update domain invariants together.
- If a change adds a new domain entity → follow the 8-step guide in `ARCHITECTURE.md`.
- If a dependency changes → keep all `package.json` manifests and `pnpm-lock.yaml` in sync.
- Prefer extending an existing feature over creating a parallel pattern.

## Validation Baseline

- Run the narrowest relevant validation first.
- Before handoff: `pnpm lint`, `pnpm typecheck`, `pnpm build`.
- Stop and report if validation fails; do not silently redesign the implementation.

## Related

- `../../project-intelligence/technical-domain.md`
- `../../project-intelligence/development-workflows.md`
