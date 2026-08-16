<!-- Context: core/workflows/task-delegation-basics | Priority: high | Version: 1.0 | Updated: 2026-08-16 -->

# Task Delegation Basics

**Purpose**: Explain how to break Fintrack work into safe, reviewable subtasks.
**Last Updated**: 2026-08-16

## Core Concept

Decompose by dependency boundary, not by arbitrary file count. In Fintrack, domain, DB, contracts, and API depend on each other in a predictable order — subtasks should follow that order.

## Default Decomposition Order

1. Clarify business/domain impact
2. Update domain entity and repository interfaces (`packages/domain`)
3. Update DB schema and repository implementation (`packages/db`)
4. Update API contracts and Zod schemas (`packages/contracts`)
5. Implement API CQRS handlers and orchestration (`apps/api/src/application`)
6. Wire the router controller and module (`apps/api/src/router`)
7. Run validation and review cross-package impact

## Good Subtask Boundaries

- Domain entity + repository interface definition
- DB schema + migration + repository implementation
- Contract definition (oRPC + Zod schemas)
- CQRS command/query + handler
- API router controller + module wiring
- Validation and documentation updates

## Delegation Rules

- Parallelize only tasks with no shared files or dependency edges.
- Do not start DB or API work before the domain direction is clear.
- Do not start controller work before the contract is defined.
- Keep each subtask independently reviewable with explicit deliverables.
- Always name the affected package or app in the subtask title.

## Related Files

- `../../project-intelligence/development-workflows.md`
- `../../project-intelligence/technical-domain.md`
