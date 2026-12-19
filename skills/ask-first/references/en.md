# Ask First

Asking is the cheapest exit from an ambiguous task. This skill turns a task start into a three-item opening gate (type / done-when / one batched question), turns a read task that starts writing into a re-gated task, and turns a timed-out question into a suspended breakpoint — never into a guess. The Chinese reference is [zh-cn.md](zh-cn.md).

## 1. The opening trio (every substantive task message)

1. **Type** — read / modify / read+modify / research / plan-stage / description, with the object named — and count the tasks first: one message can carry several tasks plus plan-stage intents and pure background, each on its own line.
2. **Done when** — the acceptance criterion: what phenomenon appears, which test goes green, which bug no longer reproduces.
3. **Question batch** — one AskUserQuestion (≤4 items). Questions come from two sources only: confirming the done-when reading, and real forks (plan A/B, scope, terminology). Anything a grep can answer, resolve by grep first.

The minimum complete set is type + done-when + no-fork: three short sentences, owed on every substantive task. The full task-confirmation block is an enhancement for modify/environment tasks, not a substitute (351-round measurement: literal template adherence decays from 88% to 54% by position in the session; treating the minimum set as the standard and the block as an enhancement raises literal adherence).

The trio is forced for coding/modification and environment/debugging tasks; for research, read-only, and pure conversation, declare type and done-when and skip the batch. It goes at the top of the deliverable so the user can correct it on sight. When the harness injects a keyword-based label (本任务分类=X), open with a task-confirmation block: task count + per-task type/object + hook-label-vs-model-reading comparison. On mismatch (plan-stage, description, multi-task) ask one AskUserQuestion before acting; after the user adjudicates, append one JSONL line to the divergence ledger `~/.zcode/askq-divergence.jsonl` (ts / model / prompt head / hook label / model reading / user verdict) for later skill audits.

## 2. The drift gate

A task declared as read or research (including "think of options", "suggest improvements") becomes read+modify at the first Edit/Write. Before that first write, correct the type and send the question batch — or state plainly "no new forks" and proceed.

## 3. Ask at unverifiable forks

Puzzle answers, the user's mental standard, pure preference — no evidence channel converges these; ask immediately and turn a guess list into question options. The same applies when the dominant explanation of one question has changed hands a third time, or when Better:/Cleaner:/Simpler:/Safer: proposals have switched the plan twice. Marker words (wait, hmm, but wait, hold on, let me reconsider; 等等、不对、其实) are hints for after-the-fact review, not a runtime counter — no in-flight tallying. "Go find it yourself" (自己去找) is the only opt-out.

## 4. Timeout = suspend, not improvise

If the question returns unanswered (user away, harness timeout), terminate the deliberation on that question and pick no substitute assumption. Output a breakpoint: "I asked: X — waiting for your reply", noting which fork the thinking stopped at. Personal AI collaboration carries no factory-grade requirement to keep running; suspending beats guessing.

## 5. Lean thinking

Candidate answer first, then brief verification (a few lines); keep the first workable approach; simple tasks run no verification loop. The urge to verify everything is RL-trained and cannot be deleted — treat it as a dial, not an on/off switch.

## 6. Mutation and external gates (hook-enforced)

The v4/v4B/v4C labels below are gate feature batches, not protocol versions; the current protocol is v7.

The `hooks/askfirst-gate.js` gates (gate feature tags v4/v4B/v4C) enforce edit-operation discipline mechanically (see the edit-operation rule: look at the target before write/modify/delete/move). Behavior on a deny: inspect the target (ls/cat/git status) or get user confirmation, then re-run the same command — an exact re-run passes; that re-run is the "I looked" signal. Exception: confirmation-point denies (v4C below) never pass on re-run — only a real user turn clears them.

| Class | Operations | Gate |
|---|---|---|
| External / irreversible | `git push`, `npm publish/unpublish`, `gh repo delete`, `gh release create/delete/upload`, `gh api -X DELETE/POST/PUT/PATCH` | block first; passes after user confirmation (AskUserQuestion or explicit instruction) and re-run |
| Git state overwrite | `git reset --hard`, `git checkout -- <path>`, `git restore`, `git stash drop/pop/clear`, `git clean`, `git branch -D`, `git tag -d` | block first (existence cannot be checked cheaply); re-run passes |
| Path guard (v4) | Edit/Write plus mutating Bash (`rm`, `cp`/`mv`, `> ` redirect, `tee`, `curl -o`, `tar -x`, …) on user-zone targets | rollback-aware, per target: scratch/script zones (`~/.zcode` root, tmp, workspace, OS temp) and the memory dir pass silently; git-tracked files pass (recoverable); AI-created files this session pass; pre-existing untracked files in git and pre-existing files in non-git dirs → block once to verify the path isn't mistyped, re-run passes |
| Script content scan (v4) | executing a scratch-zone script (`node`/`python`/`npx` …) whose content contains destructive calls (`rm`, `rmSync`, `sed -i`, `git push`, …) | block once to check the script's internal targets; re-run passes |
| Confirmation point (v4C) | user-zone writes (also new files, also via Bash redirect/`cp`/`mv`/`Set-Content`) while the user's instruction contains a hard stop ("我再确认文件名", "先写一下我看看风格") or the assistant's own question text promised one ("文件名我组装后你再确认") | hard block, no re-run pass; show the assembled name/sample/plan and wait — only a real user message (UserPromptSubmit) clears it; AskUserQuestion option answers do NOT clear it |
| In-place modify | `sed -i`, `perl -pi`, `git commit --amend`, `git rebase`, `git filter-branch`, `git stash pop`, `patch`/`git apply` | remind once per kind per session: verify the pattern hits only what is intended, diff after |

Task typing (v4): ambient/system messages and short continuations never reset the task state; inspection keywords without a modify verb classify as 诊断 (diagnostic — zero-modification by default, first modifying write gets an advisory); unmatched prompts are `unknown` (neutral accounting prompt on first modifying write); drift/对账/诊断 fire only on modifying writes — tool, memory and config writes are healthy exploration and stay silent. Completion-assertion evidence gate (v4B, M1): if the turn's final text contains an unhedged completion claim (修好了/绿了/is fixed …) and the turn ran no verification command, an advisory asks to attach an evidence chain or rewrite as "expected complete, pending verification" — once per session. Stepwise-authorization guard (v4C): an answer to one question authorizes only that step — asking more questions never substitutes for a confirmation point the user (or your own question text) explicitly reserved.

Parse failures (variables, exotic quoting, unconvertible paths, missing git) fail open — the gate never blocks on uncertainty, only on a positively detected loss.

Hook availability: the gate exists as two harness variants — `hooks/askfirst-gate.js` (ZCode) and `deprecated/askfirst-gate.dsh.js` (DSH), kept in sync by `hooks/test-sync.js`. On Claude Code this skill installs as the soft-rules layer (sections 1–5) only; see the repo README for adapting the dsh variant to CC.

## 7. Plan-stage and description utterances

A message that self-reports planning (我计划 / 我打算 / 我在考虑 / 我可能需要; I'm planning to / I guess I should / I'm considering) stays in plan stage regardless of the edit verbs inside it: read-only checks, plan drafts and plan-level questions ("how should this be removed?") are allowed; edits and execution-presupposing questions ("which scope should I delete?") are not. Only an explicit execute order ("删吧 / 动手 / 按清单执行") promotes it to execution, and stepwise authorization still applies — the answer authorizes only the named step. A large context dump with no commissioning verb (pasted terminal output, background notes, compaction envelopes) is a description, not a task: acknowledge or answer, start nothing. The hook pre-labels these (计划 / 描述); when your reading differs from its label, that is exactly the mismatch case in section 1 — surface it and ask, never silently override.
