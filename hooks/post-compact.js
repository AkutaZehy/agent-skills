#!/usr/bin/env node
// 压缩后自检：上下文压缩只保留模型生成的摘要，工具调用轨迹随之消失，模型可能据此
// 误判"本会话没有工具"（实测：压缩后连续三轮自称无 Bash，而同一轮请求里
// Bash / Read / Write / Edit 都在工具表中，且此前实际调用过 Bash）。本 hook 在压缩
// 完成后补一段自检规则：工具可用性以本轮工具表为准，下结论前先实际调用一次。
//
// 注册：ZCode config.json → hooks.events.SessionStart，不写 matcher（启动 / resume /
//      clear / 压缩后都注入；文案对压缩与否都成立，也避免 matcher 取值随 harness
//      版本变化导致静默不触发）。
// 用法: node post-compact.js SessionStart
// 输入: stdin 收 hook payload（本 hook 不解析内容，只认事件名）
// 输出: {hookSpecificOutput:{hookEventName,additionalContext}} —— 与 askfirst-gate.js 同形
// 去重: harness 对已在上下文中的同文本返回 skipped_duplicate，压缩后历史被替换即重新注入，
//      因此静态文本不会每轮刷屏，也不会因重复被吞掉。
const EVENT = process.argv[2] || 'SessionStart';

const TEXT = `[上下文自检] 可用工具以本轮请求下发的工具表为准；压缩后历史只剩摘要，工具调用轨迹不在其中，别按"摘要里没写过"推断工具缺失。
- 常驻工具（如 Bash、Read、Write、Edit、Agent）每轮随请求下发；deferred 工具用 LocalToolSearch 取完整 schema。
- 判断某个工具不可用之前，先实际调用一次验证（Bash 跑 echo ok，或 Read 一个已知存在的文件），再下结论。
- AGENTS.md、记忆索引与 skills 清单由 harness 注入，直接按它执行。
- 压缩前读过的文件只留下 "was read before ... summarized" 占位，需要内容时重新 Read。`;

let done = false;
function emit() {
  if (done) return;
  done = true;
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: EVENT, additionalContext: TEXT },
  }));
}

// stdin 无输入时不能永久挂起：300ms 后照常输出（hook 超时会被 harness 判失败）。
process.stdin.on('end', emit);
process.stdin.on('error', emit);
setTimeout(emit, 300);
process.stdin.resume();
