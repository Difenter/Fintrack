<!-- Context: core/workflows/code-review | Priority: high | Version: 1.0 | Updated: 2026-08-16 -->

# Code Review Workflow

**Purpose**: Provide a review checklist for Fintrack's cross-package changes.
**Last Updated**: 2026-08-16

## Core Concept

Review for boundary safety first: contracts, persistence, and cross-package consistency matter more than cosmetic refactors.

## Review Checklist

### 1. Architectural Fit

- Does the change respect `apps/*` vs `packages/*` boundaries?
- Is shared logic placed in packages instead of copied into apps?
- Do `packages/` imports flow in the correct direction: `domain → db → contracts`? No package imports from `apps/`.

### 2. Contract Safety

- If API shape changed, was `packages/contracts` updated first?
- Do controller handlers still match contract types and Zod schemas?
- Are Zod schemas defined in `packages/contracts`, not redefined inside apps?

### 3. Auth & Security

- Are env values read from `apps/api/src/env.ts` rather than scattered `process.env` reads?
- Are no secrets or credentials hardcoded in source files?

### 4. Source Structure

- Are new files placed in explicit feature/shared/common folders instead of accumulating in a `src` root?
- Are `src` root files limited to entrypoints, barrels, and top-level composition files?
- Do new API files live under `router/`, `application/`, or `common/`?

### 5. Data Integrity

- If persistence changed, were schema, migration, repository, and domain entity reviewed together?
- Are DB operations encapsulated in `packages/db` repositories — no direct SQL in apps?
- Are monetary amounts kept as `numeric(19,4)` in DB and `string` in TypeScript — never `number`?
- Are new entity IDs generated with `uuidv7()`?

### 6. Controller Discipline

- Are controllers thin oRPC-to-CQRS bridges only — no business logic?
- Does every method use `@Implement(appContract.<feature>.<procedure>)` and `this.executeOrpc()`?
- Are repository implementations injected via Symbol tokens, never imported directly in handlers?

### 7. Dependency Safety

- If a dependency version changed, are the manifest and lockfile aligned (`pnpm-lock.yaml`)?
- Were peer dependency assumptions reviewed for the affected package?

### 8. Validation

- Were appropriate validation commands run for the scope of the change?
- Were failures reported instead of silently worked around?

## Related Files

- `../standards/code-quality.md`
- `../standards/test-coverage.md`
- `../../project-intelligence/technical-domain.md`
