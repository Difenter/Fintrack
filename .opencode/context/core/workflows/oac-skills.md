<!-- Context: core/workflows/oac-skills | Priority: high | Version: 1.0 | Updated: 2026-08-16 -->

# OAC Workflow Skills

**Purpose**: Guide agents to invoke the correct OpenAgents Control (OAC) skill at each phase of work — from planning through verification.
**Last Updated**: 2026-08-16

## Core Concept

OAC skills are process guardrails that ensure alignment before coding, prevent bugs through structured debugging, and validate work before handoff. Invoke them at the trigger points listed below — they are not optional, they are discipline.

## When to Invoke Each Skill

### Planning Phase

#### `oac:oac-approach`
**Trigger**: Starting any new feature, bug fix, or significant change
**Why**: Ensures you understand the request, discover relevant context, and propose an approach the user approves before writing code
**Do not skip**: This is the gate that prevents thrashing and misalignment

#### `oac:context-discovery`
**Trigger**: Before implementing anything in a project
**Why**: Finds coding standards, security patterns, and naming conventions you must follow — avoids rediscovering rules with every task
**Do not skip**: Always attempt this before coding; it loads once per session

### Implementation Phase

#### `oac:task-breakdown`
**Trigger**: Feature touches 4+ files, involves multiple components, or has independent subtasks
**Why**: Decomposes large features into verifiable subtasks with acceptance criteria; enables parallel execution
**Do not skip**: Without it, complex features become tangled and hard to verify

#### `oac:code-execution`
**Trigger**: You have a `subtask_*.json` file with acceptance criteria and deliverables
**Why**: Implements a single subtask with focus and creates deterministic, reviewable changes
**When**: Use for each subtask created by task-breakdown

### QA Phase

#### `oac:test-generation`
**Trigger**: After writing new code, before claiming it works
**Why**: Ensures new code has test coverage aligned with project standards
**Do not skip**: Tests are the proof that code works, not the afterthought

#### `oac:debugger`
**Trigger**: Encountering any bug, test failure, or unexpected behavior
**Why**: Structures debugging so fixes address root causes, not symptoms
**Do not skip**: Running in circles trying random fixes is avoidable with this

#### `oac:external-research`
**Trigger**: Integrating an external library or API for the first time
**Why**: Fetches current API docs, understands usage patterns, validates approach before coding
**Do not skip**: Outdated documentation wastes hours; current docs save them

### Review Phase

#### `oac:code-review`
**Trigger**: Before `git commit` or `git push`
**Why**: Validates code for security, maintainability, and correctness against project standards
**Do not skip**: Reviewers won't catch it all; automated review catches 70% of issues

#### `oac:verification-before-completion`
**Trigger**: Before claiming "the task is complete" or creating a pull request
**Why**: Confirms tests pass, work is complete, and no edge cases are missed
**Do not skip**: Evidence before assertions; prevents shipping incomplete work

### Advanced Execution

#### `oac:parallel-execution`
**Trigger**: Multiple subtasks with no shared files or dependencies
**Why**: Runs independent agents in parallel to save wall-clock time
**When**: Use after task-breakdown identifies truly parallel work

## Fintrack Development Workflow Example

```
Start a new feature
→ oac:oac-approach (plan, get approval)
→ oac:context-discovery (load Fintrack standards)
→ Is it big (4+ files)? → oac:task-breakdown (create subtasks)
→ For each subtask:
  → oac:code-execution (implement per subtask_*.json)
  → oac:test-generation (add tests)
  → (hit a bug?) → oac:debugger
  → (new external lib?) → oac:external-research
→ oac:code-review (validate before commit)
→ oac:verification-before-completion (confirm done)
→ git commit + push
```

## Quick Reference

| Trigger | Skill | Shorthand |
|---------|-------|-----------|
| Starting work | `oac:oac-approach` | Plan first |
| Before coding | `oac:context-discovery` | Load standards |
| Complex feature (4+ files) | `oac:task-breakdown` | Decompose |
| Per subtask | `oac:code-execution` | Implement |
| After code written | `oac:test-generation` | Test coverage |
| Bug encountered | `oac:debugger` | Structured debug |
| New external lib | `oac:external-research` | API docs |
| Before committing | `oac:code-review` | Validate |
| Before "done" | `oac:verification-before-completion` | Confirm |
| Multiple tasks | `oac:parallel-execution` | Speed up |

## Related Files

- `../standards/code-quality.md` — what the code review will check
- `../standards/test-coverage.md` — what test-generation must cover
- `../../project-intelligence/development-workflows.md` — feature workflows in Fintrack
- `../../project-intelligence/business-domain.md` — business context to understand scope
