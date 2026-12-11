// post-compact hook 测试台。用法: node test-post-compact.js [被测hook路径]
// 不依赖 ZCode 运行时：直接把 payload 喂给脚本，检查 stdout 的 JSON 契约与注入文案。
const path = require('path');
const { spawnSync } = require('child_process');

const HOOK = process.argv[2] || path.join(__dirname, 'post-compact.js');

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log('  PASS', name); }
  else { fail++; console.log('  FAIL', name, extra || ''); }
}

function run(input) {
  const started = Date.now();
  const r = spawnSync(process.execPath, [HOOK, 'SessionStart'], {
    input, encoding: 'utf8', timeout: 8000,
  });
  return { code: r.status, out: r.stdout || '', err: r.stderr || '', ms: Date.now() - started };
}

const withPayload = run(JSON.stringify({ sessionId: 'pctest', source: 'compact' }));
const emptyPayload = run('');

let parsed = null;
try { parsed = JSON.parse(withPayload.out); } catch { /* 留空，下面断言报错 */ }
const ctx = (parsed && parsed.hookSpecificOutput && parsed.hookSpecificOutput.additionalContext) || '';

ok('退出码 0', withPayload.code === 0);
ok('stdout 是合法 JSON 且带 hookSpecificOutput', !!parsed && !!parsed.hookSpecificOutput);
ok('hookEventName 为 SessionStart', !!parsed && parsed.hookSpecificOutput.hookEventName === 'SessionStart');
ok('注入含工具自检规则', ctx.includes('LocalToolSearch') && ctx.includes('echo ok'));
ok('注入提示重新 Read 被压缩掉的文件', ctx.includes('was read before'));
ok('注入声明 AGENTS.md 与记忆索引已重新注入', ctx.includes('AGENTS.md') && ctx.includes('记忆索引'));
ok('空 stdin 也能在超时前输出', emptyPayload.code === 0 && emptyPayload.out.includes('hookSpecificOutput'));
ok('输出不含绝对用户路径', !/[A-Za-z]:[\\/]+Users[\\/]/i.test(withPayload.out) && !/[A-Za-z]:[\\/]+Documents[\\/]/i.test(withPayload.out));
ok('输出不含私有项目名', !/b-line|SchoolWork|agent-skills/i.test(withPayload.out));

if (fail) { console.log(`\nFAILED: ${fail} case(s), ${pass} passed`); process.exit(1); }
console.log(`\nall ${pass} case(s) passed`);
