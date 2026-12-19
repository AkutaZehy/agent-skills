# Audit and fix protocol

Use the verdict definitions in `../SKILL.md` and the language heuristics in `detection.md`.

## Audit mode

Run on request ("audit for negative parallelism", "negafix this repo", "what's our
negation score"). Audit is read-only; do not edit files in this mode.

### Step 1 - Inventory

All three passes share one pattern, so set it first and run them in the same shell. Every
later block opens with a guard, because `rg` given an empty pattern matches every line
and reports a total that has nothing to do with the project:

```bash
PATTERN="not (just|only|merely|simply|about)|more than just|isn'?t (just|about)|no longer just|not an? [^,.;]{1,40}? but an?\b|не (просто|лише|тільки|стільки)|це не про|不仅仅是|不只是|不单单|何止|远不止"
```

Working tree:

```bash
: "${PATTERN:?set PATTERN from the first block of Step 1}" &&
rg -niP --no-heading "$PATTERN" \
  --glob '!package-lock.json' --glob '!*.min.*' .
```

The trailing `.` is what keeps the scan honest: handed a piped stdin and no path, `rg`
reads that pipe instead of the tree and reports zero matches on a project full of them.

Commit messages, which a working-tree scan never reaches. `git log --grep` selects the
commits, including a merge commit and a commit whose only match sits in the body; the
inner pass then prints the matching lines with their hash so the catalog gets its
snippets:

```bash
: "${PATTERN:?set PATTERN from the first block of Step 1}" &&
git log --all -i -P --grep="$PATTERN" --format='%h' |
  while read -r commit; do
    git show -s --format='%B' "$commit" |
      rg -niP --no-heading "$PATTERN" | sed "s/^/$commit:/"
  done
```

`rg` skips `.git`, binary files, and `.gitignore` entries by default. Add two classes of
exclusion yourself instead of copying a fixed list: everything generated (lock files,
minified bundles, snapshots, coverage output, generated changelogs) and every file whose
text is data rather than prose (fixtures, seed databases, translation catalogs). Name
each exclusion you added in the report.

Both commands print one line per matching line, so a sentence tripping two patterns
shows up once. Take the occurrence total from a counting pass instead, and reconcile it
with the catalog:

```bash
: "${PATTERN:?set PATTERN from the first block of Step 1}" &&
rg -niP --count-matches "$PATTERN" \
  --glob '!package-lock.json' --glob '!*.min.*' .
```

Report that total; the catalog must account for every occurrence in it. The total
counts candidates, not violations: only the verdicts in the catalog decide what each
match is.

### Step 2 - Catalog

One table, grouped by file, one row per matching line; every row carries exactly one of
the four verdicts - `violation`, `plain negation`, `justified contrast`, or
`quotation` - and a bare `candidate` never survives into the final catalog. When a line holds more than one
match, say how many in the row and give them a shared verdict. When their verdicts
differ, split the line into a row per match and number them in reading order,
`<file>:<line>#<n>`, so no two rows share a key:

| Location | Snippet | Verdict | Reason |
| --- | --- | --- | --- |
| `README.md:8` | `not just fast, it redefines speed` | violation | restatement adds nothing |
| `docs/api.md:41` | `does not only accept strings` | plain negation | factual capability note |
| `docs/faq.md:3` | `Unlike a proxy, it is not a cache` | justified contrast | corrects a named misconception |
| `index.md:2` | `not just fast, not only cheap` | violation | 2 matches, both restate the first half |
| `docs/cli.md:9#1` | `not only parses, it is not about speed` | plain negation | factual capability note |
| `docs/cli.md:9#2` | `not only parses, it is not about speed` | violation | restatement adds nothing |

Catalog the commit-message matches in a separate table keyed by `<hash>:<line>`,
`<hash>:<line>#<n>` when a line splits, and carrying its snippet the same way; history
stays outside the score, because changing it needs a rewrite and its own decision.

### Step 3 - Score

Deterministic, recomputable from the catalog, and normalized by project size so that the
same drift scores the same in a small repository and in a monorepo:

- `scanned` = files the inventory searched (`rg --files` with the same globs).
- `affected` = files carrying at least one `violation`.
- `spread` = `round(100 * affected / scanned)`, the share of files that carry a
  violation.
- `depth` = `min(20, round(4 * violations / affected))`, the average violation count in
  an affected file, capped; `0` when `affected` is `0`.
- Score = `max(0, 100 - spread - depth)`.
- When `scanned` is `0` the scan found nothing to grade. Report "no files in scope" with
  the exclusions you applied, and give no score.

Only `violation` verdicts cost points, and commit-message matches stay out of the
formula. Report `scanned`, `affected`, `spread`, and `depth` next to the score so the
number can be recomputed.

| Score | Band |
| --- | --- |
| 100 | clean |
| 90-99 | minor drift |
| 70-89 | needs a rewrite pass |
| 0-69 | systemic, the house style itself leans on the device |

### Step 4 - Report

Deliver in one message: match counts per verdict, files affected out of files scanned,
the score with its band and its four inputs, the catalog, the worst offending files, and
the history table with its out-of-score note. Offer a rewrite pass; apply it only when
the user asks.

## Fix mode

Only on explicit request, and only after an audit exists. Rewrite every `violation`
with the write-mode recipes, preserving the factual content of the sentence; leave the
other verdicts untouched. Re-run the inventory and report the new score next to the
old one.
