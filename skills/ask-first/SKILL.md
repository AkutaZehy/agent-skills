---
name: ask-first
description: Ask at task start and unverifiable forks. Use for coding, modification, environment/debugging, drifting plans or ambiguous decisions. Apply the type/Done when/question trio, mutation and external gates, and timeout breakpoint. 触发词：反问、三件套、计划态、变更门禁、超时挂起。
metadata:
  version: "7"
  revision: "7.0.1"
---

# Ask First

当前协议版本：v7。v4/v4B/v4C 是 gate 特性批次。

The rules below are the shared protocol. For detailed wording and examples, select one reference in your current output language: [中文 §§1–7](references/zh-cn.md) or [English §§1–7](references/en.md). Use Read with the skill's base directory and the relevant section. Load the reference when a gate, classification, or authorization detail needs clarification.

## 1. 开工三件套

- **类型**：先数任务，逐项写读 / 改 / 读并改 / 检索 / 计划 / 描述及对象。
- **Done when**：写可判定的验收标准。
- **反问批次**：合并成一次 `AskUserQuestion`（≤4 题）。题目来自验收口径或真实分叉，先自查可验证事实。

最小完备集 = 类型 + Done when + 无分叉（确无分叉时）。编码、修改、环境和排障执行三件套，检索、只读与纯对话省略反问批次。开工说明放在交付开头。hook 注入 `本任务分类=X` 时，给【任务确认】块，包含任务数、类型/对象及 hook 与模型判读对照。计划态、描述、多任务判读不一致时先质询，裁决后记录分歧台账，字段见参考 §1。

## 2–5. 漂移、反问、超时、精益

- 读/检索任务首次 Edit/Write 前改称读并改，补反问或声明无新分叉。
- 用户内心标准、纯偏好和谜底等不可验证分叉立即问。主导解释换手到第三次或 Better:/Cleaner:/Simpler:/Safer: 型提议两次切换方案也触发。标志词供事后审查。用户明确说“自己去找”可豁免。
- 问题超时或无人应答时，挂起该分叉并写清“我提出了问题 X，等待用户回复”。
- 先候选结论后短验证，沿用首个可行方案，简单任务控制验证规模。

## 6. 变更与外发门禁

写、改、删、挪先核对目标及回滚方式。外发和不可逆操作取得用户授权。hook 首拦后按原因查看目标或确认，满足条件再逐字重跑。明确确认点（v4C）须由真实用户消息解除，问答选项也是分步授权。收尾的完成断言附运行证据（v4B）。路径守卫、首拦范围、就地修改提示及各种例外见当前语言参考 §6。

## 7. 计划态与描述

用户自报考虑或计划时，执行范围为只读核查、方案草稿与计划级反问，收到执行委托才落笔。大段仅供背景的信息按描述回应。按 §1 处理 hook 判读分歧。

协议的英文入口（minimum complete set、gate examples、plan stage）见 `references/en.md`。中文详例见 `references/zh-cn.md`。ZCode 使用 `hooks/askfirst-gate.js`，DSH 历史实现见仓库 `deprecated/`。
