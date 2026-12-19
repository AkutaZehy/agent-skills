---
name: shell-hygiene
version: "1.0.1"
description: Windows/Git Bash commands: MSYS paths, quoting, heredoc, Python/PowerShell UTF-8, exit codes, rollback and one-shot preflight. Use for shell errors, garbled text, bulk IO and destructive command preparation. 触发词：路径、引号、编码、BOM、退出码、预检。
---

# Shell Hygiene

Windows / Git Bash 操作要点。遇到具体故障、复杂引号或编码细节，按章节读取 [references/windows-examples.md](references/windows-examples.md)，其中保留完整 11 节、本机实测表和正反例。版本号与工具存在性以当前探针为准。

## 路径与引号（参考 §§1–4、6）

- Bash 内建及 MSYS 工具用 `/c/...`；调用 Windows 原生程序时用 `cygpath -m` 转成 `C:/...` 并整体加引号。反斜杠参数用单引号或 `cygpath -w`。
- 用外层单引号包 Python/Node `-c`/`-e`，多行用 `<<'PY'` 等带引号的 heredoc。需要传递未转换的参数时用 `MSYS_NO_PATHCONV=1`。cmd 入口用 `cmd //c`。
- 空格、中文和撇号路径按工具的 quoting 规则处理。给原生程序的路径先在 Bash 中转换，复杂文本优先独立脚本。

## 编码与工具（参考 §§1、5、7）

- Python 显式 `open(..., encoding="utf-8")`，输出可用 `-X utf8` 或 `PYTHONIOENCODING=utf-8`。Node 默认 UTF-8。
- PowerShell 优先 `pwsh -NoProfile`，脚本用 `-File`，单行用 `-Command`。5.1 读文本显式 `-Encoding utf8`，无 BOM 写法见参考 §5。`chcp` 只影响对应 cmd 控制台。
- 文本、文件和 git 操作留在 Bash。Windows 原生 API 用 PowerShell。`grep` 可能被 ugrep 包装并遵守 ignore，必要时 `command grep` 或 `rg --no-ignore`。

## 退出码与回滚（参考 §§8–10）

- 默认 `set -euo pipefail`，grep/rg 无匹配、`git diff --quiet` 有差异等已知退出 1 单独处理，其他失败上抛。立即记录 `$?`：`grep -q NEEDLE "$f" || { rc=$?; [ "$rc" -eq 1 ] || exit "$rc"; }`。
- 删除、移动、覆盖前核对目标及 `git status --porcelain`。非 git 文件或未追踪文件先备份，临时目录用 `mktemp -d`。先在副本演练，删除范围明确，事后查 diff；临时目录清理绑定本次创建的路径。
- oneshot 六项：目标存在、引号、编码、工具可用、预期退出码、回滚。权限和确认点遵循 ask-first。

## 第 11 节输出落盘与批量纪律

用绝对路径，批量任务按 ctx-batch skill 运行，只回摘要，大输出落 `.ctx/logs/` 后分页。小范围用一条脚本聚合。跨目录、读多文件时按 AGENTS.md 派发阈值使用 Explore。
