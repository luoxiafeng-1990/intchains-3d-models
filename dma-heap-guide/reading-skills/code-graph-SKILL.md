---
name: code-graph
description: 读代码、排障、改代码之前，先用本地代码知识图谱（CodeGraph / GitNexus / Graphify，基于 Tree-sitter AST）建图，按调用链精确定位符号，改动前测爆炸半径并列回归方案，举证要穿透到下一级底层源码的文件和行号；按 CETI / GGR / BRI / ASGC 四项指标自检。队长和所有组员都适用。触发词：读代码、看代码、阅读代码、分析代码、改代码、修改代码、修 bug、排障、根因、定位问题、调用链、调用关系、谁调用了、符号跳转、影响面、爆炸半径、改动评估、重构、补丁、Hotfix、代码图谱、知识图谱、codegraph、gitnexus、graphify、下钻源码、底层驱动。
---

# 代码图谱：读代码与改动影响面

## 什么时候用

队长和所有组员，只要任务涉及阅读代码、检索调用链、评估影响面或修改功能，就按本技能做。需要把结果讲给人类或出图时，再接 `code-explainer-animation`。

## 基本规定

1. 先建图再找代码。没建图谱之前，不用裸 `grep -rn`、`find` 或整读大文件去摸索。
2. 用 AST 和依赖图谱识别函数定义、调用方 / 被调用方、宏展开、继承和结构体成员访问。
3. 只把目标符号相关的片段放进上下文，不要把几千行源码整段刷进来。
4. 纯配置项搜索可以用 grep，不计入下面的 GGR 指标。

## 三个工具

现状（2026-11-25 更新）：`/home/ubuntu/.local/bin/` 已全局软链 `codegraph`、`gitnexus`、`graphify`、`graphify-mcp`（来源 `workspace/sandbox_codegraph/`）。在任意代码仓进场先直接运行；仅当目标环境确无对应语言解析器或索引失败时，才在汇报里如实写明具体报错，不要假装已建图。

| 工具 | 用途 | 命令 | 用在 |
|---|---|---|---|
| CodeGraph（`colbymchenry/codegraph`） | 跨文件函数调用、继承、宏定义、符号引用的亚秒级定位；Tree-sitter 解析 20+ 语言，本地 SQLite/FTS5 索引，MCP 接口 | 项目根目录 `codegraph init`；之后通过 MCP 调 `get_callers` / `get_callees` / `get_symbol_definition` | 日常读代码、深层调用链排查、根因下钻 |
| GitNexus（`abhigyanpatwari/GitNexus`） | 改动 / 补丁的爆炸半径：追踪所有下游调用方和关联模块；纯本地静态分析，生成 `AGENTS.md` 代码拓扑 | `npx gitnexus analyze`（生成拓扑与上下文）；`npx gitnexus setup`（注册 MCP） | 重构、Hotfix、改核心结构体 / 接口之前 |
| Graphify（`Graphify-Labs/graphify`） | 把 Markdown 硬件规范、QA 用例的 Procedure/Expectation、SQL Schema 和 C/C++ 驱动源码连成一张图，输出 `graph.html` 与 `GRAPH_REPORT.md`；支持提交钩子增量更新 | `uv tool install graphifyy`；`graphify install --project`；`/graphify .`（建图）；`graphify query`；`graphify hook install` | 架构全景、规范与源码一一对证、对外交付交互全景图 |

## 四项指标（试行门槛）

在 TACO / 内核真实仓库实测出基准前，按下表执行；之后再固化为稳定基线。

| 指标 | 定义 | 合格 | 不合格 |
|---|---|---|---|
| CETI 定位效率 | 定位一个核心符号或一条完整调用链用了几轮工具调用 | 基础符号 ≤2 轮；复杂宏 / 跨驱动 ≤4 轮 | >4 轮，算盲搜空转，队长打回 |
| GGR 图谱采纳率 | 有效图谱调用数 ÷（有效图谱调用数 + 核心符号 grep 数），不算纯配置搜索 | ≥80% | <50%，算没用图谱 |
| BRI 爆炸半径可控度 | GitNexus 测出的受影响下游节点（不含废弃分支）中有测试覆盖的比例 | 100% 覆盖 | 有未覆盖的受影响调用方，不准合入 |
| ASGC 规范绑定率 | Graphify 提取的飞书需求 / QA 用例条目与驱动代码节点的有效绑定率 | ≥90% | 大片孤立断链节点，不准交付 |

## 执行步骤

### 1. 进场建图（计划阶段）

- 接到涉及代码库的任务，第一步在本地跑 `codegraph init` 或 `/graphify .`。
- 队长在 `workspace/PROGRESS_<thread_ts>.json` 计划的第一步写明图谱产物作为证据（如 `graphify-out/graph.json`）。

### 2. 沿调用链穿透（分析阶段）

- 用图谱查调用方 / 被调用方，结论写成 `Caller -> Function -> Callee`，每一层带 `文件:行号`。
- 必须往下看一级调用的源码，不能停在日志字符串或顶层测试脚本（例如只看 `expectation_judge.py`）。分析崩溃、格式转换、指标测算、参数校验时，要深入测试框架、中间件组件和驱动层库（如 `ta-opencv`、`libdec24`、`libdmabufheap`、硬件 IP 的 DMA 映射），核实物理内存布局、stride / plane 映射和真实调用流程。
- 涉及框架崩溃（SIGABRT / SIGSEGV）或核心数据流不匹配时，举证必须列出真实底层源码文件和行号，不能凭表层现象推测底层机制。

### 3. 改动前测爆炸半径（提交前）

- 任何改接口、结构体、驱动的方案，提交人先用 GitNexus 出爆炸半径报告：列出全部受影响节点，以及每个节点的回归验证方案。
- 没有爆炸半径报告和测试覆盖清单的改动，队长不批准合入。

### 4. 图文互证交付

- 最终交付物带图谱可视化成果：`graph.html`，或根据图谱抽出的架构 / 时序图（按 `code-explainer-animation` 出交互网页和高清图，给人类能直接点开的附件或链接）。
- 代码实现与规范文档要能一一对上。

## 团队审核

- 组员交回代码分析结果时，必须附图谱给出的调用层级和 `文件:行号`；只凭字符串 grep 或没有图谱证据的推测，队长驳回，要求重新穿透。
- 辩论中如果讨论只在表面脚本逻辑打转、没有穿透下一级驱动和源码，队长直接要求下钻源码；底层调用链没闭环之前，不进入签字。
