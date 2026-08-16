<!-- Context: core/standards/test-coverage | Priority: high | Version: 1.0 | Updated: 2026-08-16 -->

# Test Coverage Standards

**Purpose**: Define the default expectations for validating Fintrack changes — currently in iteration 1 where test infrastructure exists but coverage is minimal.
**Last Updated**: 2026-08-16

## Core Concept

Match validation scope to change scope. Contract, DB, and domain changes deserve stronger verification than isolated refactors.

## Minimum Expectations

- Contract changes should validate schema shape and consuming handler expectations via typecheck.
- Domain and repository changes should verify that invariant-preserving behavior compiles correctly.
- DB schema changes require a generated migration review before merging.
- API-only changes should at least pass lint and typecheck for the affected package.
- Dependency bumps should include the narrow validation that exercises the dependency's integration surface.

## Validation Ladder

1. Narrow local validation for the touched area: `pnpm --filter <package> typecheck:local`
2. Full workspace typecheck: `pnpm typecheck`
3. `pnpm lint`
4. `pnpm build` — for integration-sensitive or pre-ship changes

## Current Repo Reality

- Iteration 1: no committed automated test coverage yet.
- Until coverage grows, typecheck + lint + targeted runtime validation are the required baseline for all changes.
- DB schema changes additionally require reviewing the generated migration SQL before applying.

## Recommended Future Targets (iteration 2+)

- Contract schema tests in `packages/contracts`
- Repository tests in `packages/db`
- Query/command handler tests in `apps/api`
- Auth flow tests when auth is introduced

## Related Files

- `code-quality.md`
- `../workflows/code-review.md`
