<!-- Context: core/standards/documentation | Priority: high | Version: 1.0 | Updated: 2026-08-16 -->

# Documentation Standards

**Purpose**: Define when and how Fintrack docs and context files should be updated alongside code changes.
**Last Updated**: 2026-08-16

## Core Concept

Document decisions where future agents and contributors will look first: canonical context, package/app docs, and only then bridge files.

## When To Update Docs

- Update context files when architecture, workflow, or conventions change.
- Update package/app docs when setup, commands, or integration points change.
- Update bridge files only when canonical loading paths change.
- Do not leave undocumented new patterns if they are likely to repeat.
- When a branch turns a local workaround into a reusable component or behavior, update the canonical standard or workflow that future agents will read before editing similar code.

## Documentation Priorities

1. Canonical context in `.opencode/context/**`
2. App/package-level docs close to the affected area
3. Bridge files: `AGENTS.md`, `CLAUDE.md`, `opencode.json`
4. General repo docs such as `README.md`

## Writing Style

- Be concise and operational.
- Prefer checklists, loading order, and file references over long prose.
- Include "why this exists" and "when to read it".
- Cross-link related canonical files instead of duplicating content.

## Related Files

- `../workflows/code-review.md`
- `../../project-intelligence/navigation.md`
