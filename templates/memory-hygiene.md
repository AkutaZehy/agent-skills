<!-- memory-hygiene 的 AGENTS.md 引用块：整段贴到用户级 AGENTS.md / CLAUDE.md 的记忆纪律节。 -->

## 记忆纪律（文件记忆）

- 记忆写法遵循 memory-hygiene：用正向规则记录当前结论、简短证据和检查方法。单文件超过约 8KB 时提炼终态，完整史料放入 `memory-archive/`。引用用户要求时保留原话。description 保持简短，更新源文件以维护原生索引。需要独立的 feedback/user 视图时运行 `tools/memory-index.py`。
- 功能文卫生（README/计划/报告/to-doc 产物等 AI 起草的说明文；博客/日记等人味文除外）：祈使负向约束（"不要xxx"）同句配正向替代，迁移/过程叙事写终态；askfirst-gate 的功能文 advisory 在落笔时提醒，判据见 memory-hygiene skill「Scope boundary」。
