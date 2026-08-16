<!-- Context: project-intelligence/navigation | Priority: critical | Version: 1.0 -->

# Project Intelligence Navigation

**Purpose**: Fast routing for agents to the right Fintrack context file for any task.

## Quick Routes

| File | Why read it | Priority |
|---|---|---|
| `technical-domain.md` | Stack, architecture, naming, all coding patterns | critical |
| `development-workflows.md` | Exact step sequences for each type of change | high |
| `../../core/standards/code-quality.md` | Package boundary rules and change heuristics | critical |
| `../../core/workflows/development-workflow.md` | Commands and workflow steps | high |
| `../../ARCHITECTURE.md` | ADR decisions + 8-step feature guide | high |
| `../../AGENTS.md` | Top-level AI navigation overview | high |

## Deep Dives by Task

| Task | Read these files |
|---|---|
| Add new feature | `technical-domain.md` → `ARCHITECTURE.md` (8-step) |
| Change API contract | `technical-domain.md` → oRPC contract pattern |
| Change DB schema | `technical-domain.md` → `development-workflows.md` (DB section) |
| Debug a handler | `technical-domain.md` → CQRS pattern |
| Add env variable | `development-workflows.md` → env section |
| Understand package layout | `technical-domain.md` → Package Boundaries section |

## Agent Loading Order

1. `../../.opencode/context/navigation.md` (root — already done if you're here)
2. This file
3. `technical-domain.md`
4. Deep-dive file for the specific task
5. `../../ARCHITECTURE.md` if making structural decisions

## Related

- `../../AGENTS.md`
- `../../ARCHITECTURE.md`
- `technical-domain.md`
- `development-workflows.md`
