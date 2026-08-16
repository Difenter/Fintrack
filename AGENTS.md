<!-- Context: project-intelligence/agents-entry | Priority: critical | Version: 1.3 | Updated: 2026-08-16 -->

# FinTrack — Agent Entry Point

**Purpose**: Keep OpenCode-facing instructions thin and delegate project specifics to canonical context files.
**Last Updated**: 2026-08-16

## Core Concept

This repository uses `.opencode/context/` as the canonical source of truth. Load root navigation and core standards before diving into Fintrack project-intelligence files.

## Key Points

- Read `.opencode/context/navigation.md` first.
- Load `.opencode/context/core/standards/code-quality.md` before code changes.
- Load `.opencode/context/core/workflows/oac-skills.md` so repo-installed OAC skills are invoked at the right workflow triggers.
- Then read `.opencode/context/project-intelligence/navigation.md`.
- Then read `.opencode/context/project-intelligence/business-domain.md` for product context.
- Then read `.opencode/context/project-intelligence/technical-domain.md` before making code or architecture changes.
- Then read `.opencode/context/project-intelligence/development-workflows.md` for Fintrack-specific execution order.
- If this file conflicts with canonical context, canonical context wins.
- Claude Code uses `CLAUDE.md` as a bridge into the same files.

## Quick Example

```text
Load in order:
1. .opencode/context/navigation.md
2. .opencode/context/core/standards/code-quality.md
3. .opencode/context/core/workflows/oac-skills.md
4. .opencode/context/project-intelligence/navigation.md
5. .opencode/context/project-intelligence/business-domain.md
6. .opencode/context/project-intelligence/technical-domain.md
7. .opencode/context/project-intelligence/development-workflows.md
```

## 📂 Codebase References

- `opencode.json` — explicit OpenCode instruction loading
- `.opencode/context/navigation.md` — root context entrypoint
- `.opencode/context/core/standards/code-quality.md` — baseline implementation standard
- `.opencode/context/core/workflows/oac-skills.md` — OAC skill trigger guidance
- `.opencode/context/project-intelligence/navigation.md` — context entrypoint
- `.opencode/context/project-intelligence/business-domain.md` — canonical business rules
- `.opencode/context/project-intelligence/technical-domain.md` — canonical technical rules
- `.opencode/context/project-intelligence/development-workflows.md` — Fintrack workflow ordering
- `CLAUDE.md` — sibling bridge for Claude Code

## Related Files

- `.opencode/context/navigation.md`
- `.opencode/context/core/standards/code-quality.md`
- `.opencode/context/core/workflows/oac-skills.md`
- `.opencode/context/project-intelligence/navigation.md`
- `.opencode/context/project-intelligence/business-domain.md`
- `.opencode/context/project-intelligence/technical-domain.md`
- `.opencode/context/project-intelligence/development-workflows.md`
