<!-- Context: navigation | Priority: critical | Version: 1.0 -->

# Context Navigation

**Purpose**: Root entry point — load this file first to understand context structure and loading order.

## Loading Order for Any Agent

1. Read this file.
2. Read `.opencode/context/project-intelligence/navigation.md`.
3. Read `.opencode/context/core/standards/code-quality.md`.
4. Read `.opencode/context/project-intelligence/technical-domain.md`.
5. Read the relevant deep-dive file for the task at hand (see navigation.md for routing).

## Context Split

| Folder | What it contains |
|---|---|
| `core/standards/` | Language-agnostic implementation rules (quality, naming, validation) |
| `core/workflows/` | How to sequence work in this project |
| `project-intelligence/` | Fintrack-specific stack, architecture, and domain context |

## Related

- `AGENTS.md` — top-level AI navigation doc (also read by Claude Code via CLAUDE.md)
- `ARCHITECTURE.md` — architecture decision records
