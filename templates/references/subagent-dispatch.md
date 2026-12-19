## 团队协作：subagent 派发

- 按任务选类型：本地代码/仓库调研派 Explore；联网检索/多源调研派 general-purpose（Explore 无 MCP）；general-purpose 是需要全工具权限时的显式选择，不是默认。评审与视觉/文档验收由主会话自做，或派 general-purpose 并给评审 brief。
- 子代理模型跟随主会话或 agent frontmatter（模型覆盖文件按各自 harness 自备）；要钉死某模型，写覆盖并用 rollout 响应头的上游模型字段复核。Agent 工具无 subagent_model 参数。
- 分组模型 `group/smart-*` 的路由规则在服务端不可控；实际上游可用 rollout 响应头的上游模型字段查证，因此不做逐任务换模型。主会话模型在会话里手动选。
- 审计与评审型任务无污染 spawn：fresh 上下文独立判断，不喂主会话结论；测试 brief 只喂规格与领域样例，不喂实现输出（细则见 test-hygiene）。
- brief 自包含：路径、约束、术语表词汇、输出格式、只读要求、证据行号一次给全；独立区域可并行 2–4 个 Explore。
- brief 固定三行：①工具路线（本地 `Bash + rg/find` 或 `Read + file:line`；Explore 无 MCP，已知 URL 用 `WebFetch`/`curl` 直取，raw 文件失败改 `curl`；general-purpose 用 `mcp__free-search__search` 优先、`WebFetch` 兜底；禁止只写"搜索一下"）；②名字纪律（只对持有 MCP 的代理写 `mcp__<server>__<tool>`，遇 `mcp_<乱码>` 不调用，改 WebFetch/curl）；③停止条件与输出上限写成可判定（"3 条候选就报告"），不写"简要"；大目录先聚合再抽查（勿逐文件并行扇出），预计 >30s 的命令带 timeout 参数。
- 提问路由：子代理的提问写回结果文本由父级转达，不直接使用 AskUserQuestion（无人应答会静默降级为"按最佳判断继续"）。
- 只读侦察硬触发：预计/实际触达 >10 个文件，或不到 10 个文件但跨 ≥3 个目录 → 才派 ≥1 个 Explore；未到规模的主会话自己读，它输出 `file:line` + 结论（≤2K 字符），主会话只 Read 要改的文件。小任务（≤10 文件且 <3 目录、单文件修改、需用户决策）不派；将要 Edit 的文件必须主会话自己 Read。子代理不碰 Edit/Write。
- 派发说明：交付说明固定一行 `派发：Explore×N（brief 一句话）` 或 `未派发：<豁免条款>`；ctx-budget 钩子在累计 11 文件 / 3 目录 / 12 次读取时提醒一次，提示文案带 Agent 调用模板。
