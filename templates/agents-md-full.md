<!-- 用户级 AGENTS.md 结构正本。完整派发与发布 SOP 随 templates/references/ 部署至 ~/.zcode/references/ 或其所在 harness 的引用目录。部署侧 [机器私有] 行自行配置。 -->

# ZCode 用户级指令

## 记忆纪律

- 召回：用 2–4 个窄关键词，在全局 `~/.zcode/cli/memories/projects/default-*/memory/` 和当前项目的 memory/ 搜文件名及正文，先列命中文件再读。排除其他 draft 与 memory-archive。查索引及必读视图时控制在 30 行。仍未命中则说明“记忆里没有”；引用用户要求用原话，存疑明说。
- MEMORY.md 随会话注入，由 harness 从 frontmatter 生成。更新源文件以维护它。只需 feedback/user 时使用 memory-hygiene 的独立必读视图。持久事实按一个主题一个文件、全局/项目/沙箱范围写入；临时约束留在当前任务。硬删先确认。
- 写法遵循 memory-hygiene：终态与正向规则优先，description 简短，单文件约 8KB，超长史料放 sibling `memory-archive/`，从活跃文件给入口。

## 信息获取与浏览器路线

- 网页、文档优先 free-search MCP，server-fetch 用于 raw 与长页分页。free-search 不可用或失败后，DeepSeek 用 WebSearch，其余走 WebFetch/web_reader；同一失败两次即换路。其他路由与离线取材见 research-intake，Shell 操作见 shell-hygiene。
- 版本兼容、价格额度、平台政策/API、冷门库用法先取证，再按已实证/待定落结论。
- 默认 browser-use（`mcp__node_repl__js`、`agent.browsers.get("iab")`，每 cell bootstrap）；console/network/mock/cookie/上传/PDF 场景用 playwright MCP。详见 control-browser 与相关记忆。

## 交付与编码

- deliverable-medium 六判据（并排对比、空间结构、视觉保真、交互必要、先扫读后下钻、输出即工具）决定单文件 HTML；其余用对话/markdown。
- 测试遵循 test-hygiene：先红后绿，期望值来自规格或领域样例，突变判据审查断言。
- 校验外部输入在拥有的边界做一次并定型。进程内类型/构造器已保证的值直接用；正交结果独立字段。为推测性边界引入复杂度，先给故障模式、概率、代价及用户裁决。
- 可失败操作采用明确的有界重试、降级或报错保留现场；只在可收口处 try/catch。接口和抽函数遵循 strategic-coding。

## 协作与交付口径

- 依赖外部假设或自选风格、格式、命名、目录时，交付列“替你决定了这些”。断言附测试、命令、行号或实测数据。可验证即验；无信息的未决删除；其余末尾一行“低优先级、不阻塞、不测试”附判别条件。
- 先给肯定结论与已排除项。“不能/无法”用于事实限制、证据逻辑或实证排除。研究记录用问题→设计→结果→判读→决策→下一步，写明指标、阈值及停止条件。交付固定 0–3 条具体的“你没问但我注意到的”，用户疑虑用可判别实验回应，阻塞主线才执行。
- 功能文写当前事实及正向实践，必要的负向祈使同句给替代。发布文本与实际 diff 对齐；保留人类散文与个性表达。写作遵循 negafix，事实、动词和明确证据优先。

## 团队协作：subagent 派发

- >10 文件或 ≥3 目录的只读侦察派 ≥1 Explore，否则主会话自行读。联网多源派 general-purpose；评审由主会话或独立 general-purpose 执行。审计 fresh spawn，测试 brief 给规格。子代理只读并回 path:line + 结论（≤2K 字符），主会话 Read 要改的文件。
- 派发前读 `~/.zcode/references/subagent-dispatch.md`（部署路径可按 harness 替换）。brief 三行写工具路线、名字纪律、可判定停止及输出上限，注明约束。最终写 `派发：Explore×N（brief）` 或 `未派发：<豁免条款>`。

## 开工三件套

- 依 ask-first：类型 + Done when + 真实分叉一次合并询问（无分叉明说），检索、只读、纯对话省略批次。读转改先重申；不可验证分叉、三次解释换手、两次提议换方案即问。计划/描述按协议处理。hook 判读不一致先质询再记分歧；超时写断点。确认点由真实用户消息解除。
- [机器私有] 模型思考档与覆盖配置由部署者自定。

## 安全发布与仓库同步

- 外发需授权，按 publish-privacy-alert 读取本地画像、扫描、人工核对四类、终扫，真实凭据轮换；人工通读测试/fixture。hook 首拦核对或确认后按 ask-first §6 处理。
- 修改共享 AGENTS.md、skills、hooks 或 scripts 正本即读取 `~/.zcode/references/publish-and-sync.md`（部署时复制对应模板参考），按完整 SOP 同步。模板正本为 `templates/agents-md-full.md`，机器私有增补留本地。公开技能仓（agent-skills）免逐次确认。先 `node hooks/test-docs.js`、`node hooks/test-sync.js`、`skills/publish-privacy-alert/scripts/scan.sh <画像文件> <目标...>`，全绿后提交并推送，有失败保留现场。
