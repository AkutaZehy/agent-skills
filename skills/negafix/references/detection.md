# Detection patterns

Heuristics for the audit overmatch by design. Record each match as a `candidate`,
read the full sentence, then assign one of the four verdicts in [SKILL.md](../SKILL.md#verdicts).

English, case-insensitive: `not just`, `not only`, `not merely`, `not simply`,
`not about`, `more than just`, `isn't just`, `isn't about`, `no longer just`,
`not a ... but a`.

Ukrainian: `не просто`, `не лише`, `не тільки`, `не стільки`, `це не про`.

The Ukrainian patterns are far noisier than the English ones: `не лише` and `не тільки`
introduce plain factual enumeration in ordinary prose ("скрипт оновлює не тільки
README"), so expect most of their matches to score as `plain negation`. Treat
`не стільки X, скільки Y` as the construction proper, since it exists only to negate
and restate.

Ukrainian analytical prose often casts the construction as `не A, а B`, which the
default pattern does not cover because the comma form is too common to scan blind. Run
it as an exploratory pattern only, with a mandatory manual verdict per match:

```bash
rg -nP 'не [^,.;]{1,60}, а ' <paths>
```

A match is a `violation` only when B restates A and the negation merely inflates it; a
factual correction ("не в кеші, а в конфігурації") is `plain negation` or
`justified contrast`.

Chinese: `不仅仅是`, `不只是`, `不单单`, `何止`, `远不止`.

Chinese prose reaches the construction as `不仅仅是 X，更是 Y`. The head patterns are
specific enough to scan blind, though plain enumeration still passes through them. The
comma form `不是 X，而是 Y` (formal variant `并非 X，而是 Y`) is an ordinary contrast
in most sentences, so run it as an exploratory pattern only, with a mandatory manual
verdict per match:

```bash
rg -nP '(不是|并非)[^，。；]{1,60}，而是' <paths>
```

A match is a `violation` only when Y restates X and the negation merely inflates it
("不仅仅是工具，更是一套方法论"); a factual correction ("问题不是缓存，而是配置") is
`plain negation` or `justified contrast`.

### Local extension: bare imperative negatives in Chinese functional prose

Distinct from the rhetoric constructions above: the 2026-10-25 audit found plan/report
docs and READMEs accumulating bare imperative negatives — "不要手动编辑此文件" left
without its positive alternative. Scope is narrower than the memory-hygiene rule this
descends from: functional prose only (READMEs, plans, reports, docs, to-doc products).
Human-voice prose (blogs, diaries, personal-site copy) stays exempt, and rule/whitelist
files (AGENTS.md, SKILL.md, templates, CHANGELOGs) legitimately stack negatives.

Detection (a candidate, never a verdict — read the sentence):

```bash
rg -nP '(?:^|[。；;！?？\n])(?:请)?(?:不要|请勿|勿|切忌|不得|严禁|禁止)(?=[一-鿿A-Za-z])' \
  --glob '*.{md,txt,rst,adoc}'
```

A match is a `violation` only when its sentence carries no positive alternative
(应当/应该/建议/推荐/改为/改用/换成/请用/请按/直接在/统一用/一律/优先/可以用/可通过…).
"请用生成器重建；不要手动编辑" is paired — no penalty, no row. Rewrite recipe: state the
positive practice first, keep the negative as the same-sentence exception.

### Local extension: Chinese dash density and abstract nominalization

Second local extension, measured on 2026-11-23 over one month of local assistant
sessions (152 rollouts, 30 sessions, per-1000-character rates). Two Chinese surface
habits survived every rule already in this file, and both are countable. Same contract
as above: a match is a `candidate` until you read the sentence.

**Dash as connector.** Chinese prose uses `——` for an aside. Generated text reaches for
it when a causal or contrastive link is missing, because two em dashes are shorter than
writing the conjunction out. In the measured corpus the rate spanned 0.0 to 6.4 per 1000
characters across nine models, six of them under 2.8. Treat 3 or more per 1000 characters
in functional prose as a candidate.

```bash
wc -m README.md
rg -o --no-filename '——' README.md | wc -l
```

A match is a `violation` only when the dash stands where a conjunction belongs
("性能提升了——内存翻倍" against "性能提升了，内存也翻倍"): write the conjunction. An aside
that interrupts the sentence and then resumes it is ordinary punctuation, no row.

**Abstract nominalization.** `可验证性`, `确定性`, `进行统一收敛` turn an action into a noun,
which is the Chinese shape of compressing an action relation into a noun pile. A closed
lexicon beats a character pattern here: scanning `[\u4e00-\u9fff]{3,}(化|性|度)` across
the same corpus returned 556 matches whose large majority were ordinary words
(`兼容性`, `初始化`, `一次性`, `精度`, `宽度`). Keep the lexicon and extend it when a miss
shows up.

```bash
rg -nP '可验证性|确定性|不确定性|可维护性|可复现性|可解释性|可观测性|结构性|系统性|范式性|成熟度|耦合度|颗粒度|进行[^，。；]{2,6}(处理|优化|评估|梳理|整合)' \
  --glob '*.{md,txt,rst,adoc}' .
```

A match is a `violation` only when the verb form is the plain wording and no precision
is lost ("对该路径做了可复现性验证" against "重新跑一遍，这条路径能复现"). A term of art the
domain actually needs (`内存耦合度` in a systems doc) stays, no row.
