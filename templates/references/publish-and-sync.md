## 安全发布与仓库同步

- 对外发布（push、issue、PR、release、发包、公开站点）先经用户确认。例外：公开技能仓（agent-skills）的本地检出免逐次确认，但须先跑 `node hooks/test-docs.js`、`node hooks/test-sync.js` 与 `skills/publish-privacy-alert/scripts/scan.sh <画像文件> <目标...>`，三者全绿才 push，任一非零即停并报现场。
- 发布前跑 publish-privacy-alert skill（画像文件自备、含个人模式，不入库；建议放 `~/.config/agent/publish-profile.md`）；命中三值分类：放行（白名单或合成向量）/ 修改（洗成占位符或相对路径）/ 轮换（曾真实存在的凭据，删除之外必须换新——必做，不是可选项）。测试与 fixture 文件须人工通读（转义变体与无用户名盘符路径是 grep 盲区），最终交付物发布前终扫。
- AI 起草的对外文本（release notes、README、公告）写终态，清理/迁移/历史重置类过程叙事零书写；"无代码变更"类断言发布前与树内 diff 对齐；人类散文与个性表达豁免。功能文卫生（祈使负向约束须同句配正向替代、迁移叙事写终态）由 askfirst-gate 的 advisory 在落笔时提醒（v7），判据两档见 memory-hygiene skill「Scope boundary」。
- 变更类（rm/cp/mv/重定向/解包/git 状态覆盖）与外发类（git push、npm publish|unpublish、gh api 写等）由 askfirst-gate hook 强制拦截：被拦=先看目标（ls/cat/git status）或先经用户确认，重跑同一命令即放行；确认点门禁（v4C）例外——重跑不放行，只有真实用户消息解除。全表见 ask-first skill §6。
- 同步触发：改动 `~/.zcode/AGENTS.md`、`~/.zcode/skills/**`、`~/.zcode/hooks/**`、`~/.zcode/scripts/**`、`~/.agents/**`、`~/.dsh/**` 中任一 skill 或 hook 正本；AGENTS.md 自身的结构正本=本模板（仓库 `templates/agents-md-full.md`），部署实例的 [机器私有] 增补不上传。
- 同步步骤：① `diff -rq` 正本与仓库副本；② 改动落到仓库（保留 `.agents` 的 Kimi 分叉；`.dsh` 侧按顺手项维护、不为它改道，按段插入而非整文件覆盖）；③ 更新 `README.md` 版本表与 `CHANGELOG.md`；④ 跑 `test-docs.js` + `test-sync.js` + `scan.sh`；⑤ 全绿后 commit 并 push；⑥ 任一步失败即停，保留 diff 与输出，不留"本地改了仓库没改"的静默状态。
- 版本语义：`x.y.z` —— 措辞澄清/示例 = patch，触发条件/输出格式/权限变化 = minor，删除能力或改变默认行为 = major。README 版本表与版本表内各 skill 的 frontmatter `version` 必须一致，由 `test-docs.js` 断言。文档与实现不一致时以实现为准修正文档，并在同一次提交里完成。
