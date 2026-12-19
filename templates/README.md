# templates — AGENTS.md 引用块

skill 正文是懒加载的（见根 README「加载模型」），行为类规则需要每会话无条件在场：把对应模板块整段贴进用户级 AGENTS.md / CLAUDE.md 即可，块与 skill 正文一对一。

- [ask-first.md](ask-first.md) — 反问协议 v7（开工三件套 / 漂移闸门 / 计划态 / 超时）
- [memory-hygiene.md](memory-hygiene.md) — 记忆写法纪律
- [strategic-coding.md](strategic-coding.md) — 战略编码纪律（契约面 / 四纪律 / 信号驱动还债）
- [output-style.md](output-style.md) — 输出风格三行（跨 harness 通用）
- [agents-md-full.md](agents-md-full.md) — 常驻用户级指令实例，完整派发与发布同步参考分别在 [references/subagent-dispatch.md](references/subagent-dispatch.md) 和 [references/publish-and-sync.md](references/publish-and-sync.md)。采用此实例时，将两个参考复制到用户级 `~/.zcode/references/` 或等价目录。

zcode-wallet 已于 2026-10-11 退役，不再提供引用块；见 [deprecated/](../deprecated/)。
