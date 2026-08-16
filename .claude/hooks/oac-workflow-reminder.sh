#!/bin/bash
# OAC Workflow Reminder Hook - Project-Scoped
# Injected at session start to remind Claude Code users which OAC skill to invoke and when
# This hook is committed to git and automatically runs for all team members

CONTEXT_TEXT="
# OAC Workflow Quick Reference

Invoke OAC skills at these trigger points in your development workflow:

| Trigger | Skill | Purpose |
|---------|-------|---------|
| **Starting new feature/change** | \`oac:oac-approach\` | Plan before writing code |
| **Before implementing** | \`oac:context-discovery\` | Load project standards & patterns |
| **Complex feature (4+ files)** | \`oac:task-breakdown\` | Decompose into subtasks |
| **Implementing a subtask** | \`oac:code-execution\` | Execute subtask_*.json specs |
| **After writing code** | \`oac:test-generation\` | Generate test coverage |
| **Encountering a bug/failure** | \`oac:debugger\` | Structured debugging before fixes |
| **Integrating external lib** | \`oac:external-research\` | Fetch & validate API docs |
| **Before git commit** | \`oac:code-review\` | Validate changes before commit |
| **Before claiming work done** | \`oac:verification-before-completion\` | Confirm tests pass & work complete |
| **Multiple independent tasks** | \`oac:parallel-execution\` | Run agents in parallel |

For detailed guidance, read \`.opencode/context/core/workflows/oac-skills.md\`.
"

# Output format required by Claude Code SessionStart hook protocol
jq -n \
  --arg context "$CONTEXT_TEXT" \
  '{
    hookSpecificOutput: {
      hookEventName: "SessionStart",
      additionalContext: $context
    }
  }'
