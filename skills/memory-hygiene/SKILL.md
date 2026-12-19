---
name: memory-hygiene
version: "2.0.0"
description: Write, update, audit and prune durable memory. Use terminal-state summaries, positive rules, scope and size budgets. Also applies to functional prose and defensive hedges. 触发词：记忆、归档、索引、记忆卫生。
---

# Memory Hygiene

## Scope boundary: memory, functional prose, human-voice prose

Memory readers are future model sessions. Functional prose (README, plans, reports, docs, to-doc) likewise benefits from current facts and positive instructions. Human-voice prose (blogs, diaries, personal copy) preserves emotion, narrative and authorial style. For detailed writing examples and a review checklist, see [references/examples-and-audit.md](references/examples-and-audit.md).

## What belongs in memory

Save durable user preferences (quote accurately), project decisions with rationale, current states and numbers, reusable gotchas with trigger conditions, and resource pointers. Keep one topic per file, update the existing memory, and confirm hard deletion. Transient session work stays in context or project records.

## Write rules

- State the positive practice. Pair necessary imperative negatives in functional prose with their positive alternative in the sentence.
- Record final decisions, numbers and constraints. Move iteration history and long experiment records to a reference outside the always-recalled body.
- Keep failure lessons as rule + one evidence line + detection method. Preserve user quotations verbatim.
- For a genuine unresolved attribution, keep one low-priority line and a falsifiable condition. Retire contradicted guesses and discard claims that change no decision and cannot be tested.
- Use valid `name`, `description`, `metadata.type`. Follow the harness's current file format (ZCode: `[Current Memory]` plus `[Memory History]`). Description is a short statement of the current rule. Preserve retired rule history as required by the harness.

## Where a memory goes

- Global: `projects/default-<id>/memory/` for cross-workspace durable facts, preferences and resource pointers.
- Project: `projects/<project>-<hash>/memory/` for project-specific decisions and rules.
- Sandbox: `draft-*` for conversation-local facts. Promote only durable cross-workspace facts.

## The index is a build artifact

ZCode's native `MEMORY.md` lists files from frontmatter names and descriptions. The native generator owns it. A session receives its current index, with client truncation on large indexes. The core file contents enter context when recalled.

For a compact feedback/user view, use `python tools/memory-index.py [--dir <memory-dir>] --dry-run` (prints the view) or omit `--dry-run` to write the separate `memory-essential-index.md` beside `memory/`. `--check` compares this derived view (exit 0 matches, 1 drift, 2 error). Run it after changes when maintaining the derived file. Resolve its links relative to the project bucket root. The helper is independent of the native index.

To shrink an index, shorten the source description or consolidate related memories. Preserve the active rule and record superseded rules in the harness's history format. When a reference is needed, follow the corresponding source filename. Other harnesses use their own index generator or recall mechanism.

## Size budgets and archives

- Single memory file: ~8KB soft cap. Rewrite oversized files to current state + decisions + gotchas + pointers. Preserve complete history in sibling `memory-archive/<name>.md` outside routine recall, with a precise link from the live file.
- Description: aim for one short line (≤120 characters for an index entry where practical), stating the fact, current rule and reference if needed. Index target ≤10KB.
- Keep detailed functional documents in their owning project. Move detail first, condense second, and increase budgets only for justified cases.

## Update and review

Prefer Edit for small updates and complete rewrites for logs. Keep source records and the derived view consistent. Inspect the native index's state with its actual generator semantics. For audit requests, read [references/examples-and-audit.md](references/examples-and-audit.md), checking size, negative density, defensive hedges, narrative, stale facts, format and user quotations against the source session. ZCode rollout files live under `~/.zcode/cli/rollout/`.
