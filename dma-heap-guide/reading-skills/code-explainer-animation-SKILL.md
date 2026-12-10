---
name: code-explainer-animation
description: 把源码、驱动、算法、内存分配、状态机讲清楚：做成「左侧代码逐行高亮、右侧物理条带逐步演进」的单文件交互 HTML，并在雷神本机离线导出 MP4、GIF、PNG 全景图；架构图、时序图同样交付交互 HTML 加高清图。人类要求讲解、图解代码时默认使用，不交纯文字或静态框图。触发词：讲解代码、解释代码、解释驱动、解释源码、分析算法、算法可视化、执行逻辑、驱动逻辑、内存布局、内存池、DMA-BUF、画逻辑图、流程图、架构图、时序图、模块关系、逻辑图解、代码动效、代码动画、代码转视频、做成视频、动态图、动效讲解、伙伴系统、buddy、memblock 交接、页框分配动画。
---

# 代码讲解动效与视频

## 什么时候用

- 人类说「讲解代码 / 解释驱动 / 分析算法 / 展示内存布局 / 画逻辑图、架构图、时序图 / 把代码做成动效或视频」中的任一意思，默认启用本技能，不等人类二次提醒。
- 任何涉及内核或复杂系统架构的技术报告，都要附本技能的图解（交互 HTML + 高清图），否则算未达标，队长不得呈报。
- 只读代码、排障、评估改动影响面时先用 `code-graph` 技能拿到调用链；需要给人类讲清楚或出图时再接本技能。
- 条带、讲解文字、汇报里出现内存地址时，按 `memory-layout-format` 技能的格式写。

## 禁止

- 只交纯文字摘要、Mermaid 静态类图 / 抽象调用框图、原始 Markdown 字符图、与代码不联动的拓扑图。队长见到直接打回。
- 调用任何云端付费或闭源生成服务（Runway、Sora、ElevenLabs 等）。出片全部在本机离线完成。
- 假代码、伪造行号、编造不存在的函数；画面里出现没有地址的孤立内存块。
- 交付时只给本机路径（`/home/...`、`file://`）。人类必须能直接点开。
- 只改 tooltip / 说明文字 / 高亮来"表达"状态变化，而 3D 结构本身不变（详见「状态变化 → 3D 模型映射」）。

## 运行环境

- 就在雷神本机执行：`python3`（3.10+）、`google-chrome --headless`（或 Chromium / Playwright 无头浏览器）、`ffmpeg`（6.0+）、`bash` 都已装好。
- MP4、GIF、PNG 在本机离线生成，不需要转到别的机器，不需要外网。
- 路径都相对 `~/ai-group-chat/`。

## 交付物

每个代码讲解任务交下面这套，文件名里 `<模块>` 换成模块名：

| 交付物 | 文件名 | 规格 | 验收 |
|---|---|---|---|
| 交互动效网页 | `<模块>_strip_animation.html` | 单文件 HTML5 + SVG + 原生 CSS/JS，内嵌全部代码与数据，零外部 CDN / npm 依赖 | 浏览器（桌面、手机）直开；能上一步 / 下一步 / 播放暂停 / 拖进度条 / 全屏；支持 `?step=N` |
| 离线视频 | `<模块>_strip_animation.mp4` | 1920×1080，H.264，CRF 18，yuv420p；帧率见下方说明 | `ffprobe` 通过，无丢帧、无伪影，大小控制在 1MB 以内，Slack 内可直接播放 |
| 动图 | `<模块>_strip_animation.gif` | 1280×720，15fps，用 palettegen / paletteuse 压制 | ≤10MB，自动循环 |
| 全景预览图 | `<模块>_strip_preview.png` | 1920×1080 | 展示关键执行状态与条带全貌，作报告首图和封面，无渲染毛刺 |
| 逐步讲解稿 | `<模块>_STEPWISE_SCRIPT.md` | 每一步对齐源码行号、函数调用与因果 | 行号、函数名与仓库实际一致 |
| 源码绑定元数据 | `CODE_METADATA_CONTRACT.json`（多模块时 `<模块>_METADATA_CONTRACT.json`） | 每步 5 维元数据，见下文 | 字段齐全，`snippet_sha256` 与当前源码一致 |
| 一键复现脚本 | `export_code_animation.sh` | 纯本地依赖 | 任何人执行一条命令即可复现全部视频产物（目标 3 秒内） |

帧率：默认 30fps（`workspace/scripts/render_code_animation.sh` 的默认值，CRF 18；GIF 15fps）；人类指定时按人类要求，并在汇报里写明实际帧率。

架构图 / 时序图 / 模块关系类任务（不是逐步执行流），交付：
- 单文件交互架构网页（`.html`）：零外部依赖，支持平移缩放、悬停展开代码详情、时序播放、数据流高亮；
- 高清图纸（SVG / PNG）：圆角卡片、柔和阴影、分层色温、状态药丸，不用黑白线框图。
细则见 `references/architecture_diagram.md`。

## 物理条带模型（表格一行多列）

内存池、物理页帧、DMA-BUF、RingBuffer 等线性资源，一律画成一条自左向右连续的横向条带：

- 每个分配块、空闲块、碎片空洞是条带上的一格，宽度与容量成比例（或自适应缩放）。
- 每格顶部标起始地址（16 进制），底部标偏移与容量（如 `+0x0020_0000 [2 MB]`）。
- 数学连续、零重叠：所有格子大小之和等于 `total_size`；相邻格子前一格的 `offset_end` 等于后一格的 `offset_start`。
- 条带上方放动态游标（`Alloc Ptr`、`Write Ptr`、`Read Ptr`、`Free Head` 等），随代码推进平滑移到对应偏移并带脉冲动画：指针走到哪、代码停在哪、内存变在哪。

五种状态，颜色固定：

| 状态 | 含义 | 配色 |
|---|---|---|
| `FREE` | 空闲可用，显示剩余连续容量 | 墨蓝底 `#1e293b`，`1px dashed #475569` 虚线边 |
| `ALLOCATED` | 当前步骤申请成功的 Buffer / Chunk，标句柄号（fd / handle） | 翠绿 `#065f46`→`#10b981`，`2px solid #34d399` 发光边 |
| `SUB_SLICED` | 从主块细分出的子块（Y/U/V 平面、4KB 页、64KB Tile、子队列） | 靛紫 `#4c1d95`→`#8b5cf6`，`2px solid #a78bfa` |
| `RELEASED_HOLE` | 已 `free()` / `release()` 留下的碎片孔洞 | 深红 `#881337`/`#f43f5e` 叠 45° 斑马纹，`2px solid #fb7185` |
| `RESERVED` | 硬件独占 / 芯片保留地址段，或为 64 字节、4KB 页、MCU 对齐填充的区域 | 琥珀 `#78350f`/`#f59e0b` 斜纹，金黄虚线边 |

必须至少演示一组异常分支（分配超额 OOM、返回 `NULL`、指针越界、句柄创建失败、`xa_store` 失败、`dma_buf_put` 释放回滚等）：红色警告高亮，条带复原释放。

页面布局、控件、URL 参数的完整要求见 `references/strip_page_spec.md`，写 HTML 前读一遍。

## 状态变化 → 3D 模型映射（强制）

这一节是硬规则，优先级高于排版和讲解文字。**每一步执行，都必须用 3D 结构本身把该步造成的内核状态变化"演"出来；不允许只在 tooltip、说明文字或高亮里写一句"此时已注册"。**

### 0. 三条底层原则

1. **代码执行 = 内核状态变化 = 3D 模型变化**。函数的语义就是它改写了哪张表、哪个字段、哪个指针、哪个目录。3D 图必须 1:1 复现这个改写：该出现的格子出现、该变色的格子变色、该长出的节点长出来、该断开的箭头断开。
2. **先查现有模型，复用优先**。每写一个函数/文件之前，先翻 `prefab_builders_kit.js`（`window.CodeExplainer3DPrefabs`）的 models 清单和本技能下方映射表，能找到对应预制件就必须复用，禁止手搓几何或另起一套画法。同一个内核对象，在任何函数、任何 tab、任何 agent 的图里，必须是**同一个预制件、同一套配色、同一种摆放**，这样人类才能跨图迁移认知。
3. **没有现成模型才新建，并登记**。确实不存在对应预制件时，才在 `prefab_builders_kit.js` 里新增 `buildMatureXxx3D`，并同时更新 `version` 徽标、models 清单和本节映射表。**禁止用"一条抽象连线 + 一个文字标签"代替实体**。

### 1. 表格型 3D 模型（数组 / 表 / 槽位的统一画法）

人类对"数组、表、槽位、桶、fd 表"的统一认知是**一张表**，所以所有线性结构一律画成 **一列多行表格**，而不是一堆散落的方块：

- **一列多行**：竖向排列，每行一个格子；行数超过 6 行时用 `ellipsis` 行省略中间部分，但首尾关键行必须在。
- **每格 = 一个数组元素**：一个格子只代表 `arr[i]` 这一个槽位，不要一个格子塞多个元素。
- **每格三要素**：`下标`（如 `250` / `minor 0`）、`值`（如 `&cdev`、`cdev=NULL`、`/dev/...`）、`状态`。
- **状态配色固定**：`add` = 绿色（本步新增）`0x15803d/0x86efac`；`mod` = 琥珀（本步改写）`0xb45309/0xfde047`；`del` = 红色（本步删除）`0x4c0519/0xf43f5e`；`empty` / `ellipsis` = 暗灰 `0x0f172a/0x475569`；`used` = 常规占用。
- **标准实现**：`buildMatureArrayTable3D`。字段以源码为准：`state = { id, accent, hdrLabel, colHeader, structId, desc, loc, rows }`，`state.rows = [{ idxLbl:'[250]', label:'[250] dma_heap\n0..127 (cdev=NULL)', val:'…', state:'add', key }]`（`key` 用于 `rowMeshes` 回查，`val` 与 `label` 二者取一即可）。`state.accent` 只能取 `emerald / violet / amber`。`chrdevs[255]`、`cdev_map->probes[]` 桶、`fdtable->fd[]`、`sg_table->sgl[]` 都用它。

### 2. 状态变化 → 预制件映射表（举例，非穷举）

| 本步产生的内核状态变化 | 3D 预制件（必须复用） | 本步必须看到的画面变化 |
|---|---|---|
| `alloc_chrdev_region()` 占主设备号 | `buildMatureArrayTable3D`（`chrdevs[255]`，`emerald`） | 新增行 `state:'add'` 绿色高亮，值显示 `cdev=NULL`（占号 ≠ 建 cdev） |
| `cdev_add()` / `kobj_map()` | `buildMatureCdevMapRack3D`（`probes[255]` 桶头 + 柱） | 新柱出现并高亮；未占用的桶头也必须可见（空桶也要画） |
| `xa_alloc()` / `xa_store()` / `xa_load()` | `buildMatureXArrayRack3D`（4 槽位，`slots` + `litIdx`） | 对应槽位点亮；`xa_load` 只做查找，不新增格子 |
| VFS：`dentry` / `inode` / `file` 创建或绑定 | `buildMatureVfsTripleMatrix3D`（三列，`stage` 控 file 列） | 新对象那一列/格高亮，`stage:'fops_swapped'` 才出现 file 列 |
| `device_create()` / devtmpfs 建节点 | `buildMatureDevtmpfsWoodTree3D`（`stage: req/dev_ready/mkdir_ready`） | **新增文件节点必须高亮**（新叶片 + 果实），不能只让树"存在" |
| `device_destroy()` / `cdev_del()` / `xa_erase()` | 同上对应预制件 | 删除项红色或半透明幽灵态，箭头断开 |
| 链表 `list_add` / `list_del` | `buildMatureLinkedList1D3D`（`nodes` + `litIdx`） | 新节点串进链条并高亮；`list_del` 后变幽灵 |
| `gen_pool_create` / `gen_pool_alloc` / `gen_pool_free` | `buildMatureGenPoolMemory3D` | 物理条带对应格 `ALLOCATED` / `RELEASED_HOLE` |
| `proc_mkdir` / `proc_create` / `class_create` / sysfs 属性 | `buildMatureProcSysFsTree3D`（`nodes` + `links`） | 新目录/文件/符号链接节点高亮 |
| `dma_buf_getfile()` 匿名 inode | `buildMatureAnonInodes3D` | 独立 `anon_inodefs` 小树长出新果实，**不挂进 `/dev` 树** |
| 任意 `kzalloc/kmalloc` 结构体实例 | `buildMatureStructTower3D` / `buildMatureKernelObjectLedger3D` | 新对象塔出现，成员与本步写入值一致 |
| 调用栈推进 | `buildCanonicalChronoCallTree3D` | 当前帧点亮，与代码高亮行同步 |

> 用户只列了"占号、VFS、devtmpfs 节点"三种例子，**凡是本步改写了内核状态，都必须落到某一行映射上**；表里没有的，按第 0 节第 3 条新建并补进本表。

### 3. 每步必须附带的两个字段

`STEPWISE_SCRIPT.md` 和 `*_METADATA_CONTRACT.json` 的每个步骤，除了原有 5 维元数据，必须增加：

```json
"state_changes": [
  { "kind": "array_slot_add", "target": "chrdevs[250]", "before": null,
    "after": "{.major=250,.baseminor=0,.count=128,.cdev=NULL}", "src": "fs/char_dev.c:352-402" }
],
"model_bindings": [
  { "prefab": "ArrayTableStack3D", "node_id": "t7_arr_chrdevs", "row_key": "250", "state": "add" }
]
```

- `state_changes`：本步改了什么（新增/改写/删除哪个对象的哪个字段），带源码行号。
- `model_bindings`：用哪个预制件的哪个节点/行来表达，状态是什么。两者必须一一对应，缺一项算未达标。

### 4. 验收（逐条打勾才能交付）

- [ ] 每一步都能在本技能映射表里找到对应的 3D 表达；找不到说明有状态变化被漏画或漏登记。
- [ ] 每一步的截图里，**肉眼能直接看到本步新增/修改的实体**（绿色/琥珀高亮），而不是靠读文字才发现。
- [ ] 新增文件节点（`/dev/...`、`/proc/...`、`/sys/...`）在 shell/devtmpfs 模型里高亮，且只出现在真实生成的那一步。
- [ ] 同一对象在所有函数、所有 tab 中使用同一预制件与配色。
- [ ] 结构体成员的名称、顺序、类型与 `PROJECT_STRUCT_DB` 逐字一致，与 3D 模型上的标签一致。
- [ ] 图上的"包含"只表示结构体包含，"箭头"只表示指针/引用，不得混用。


## 5 维源码绑定元数据

每个动画步骤、讲解卡片、视频关键帧都带这 5 项，落盘到元数据契约文件：

1. `repo_revision`：Git commit hash 或版本标头（如 `ta-kernel-202410-1`）；
2. `file_path`：源码路径（如 `drivers/dma-buf/heaps/carveout_heap.c`）；
3. `line_range`：本步对应行号区间（如 `L131-L135`）；
4. `symbol_name`：函数名、宏或结构体（如 `carveout_heap_allocate`）；
5. `snippet_sha256`：该段真实代码的 SHA256，代码更新后能发现不一致。

完整 JSON Schema（含每步的条带状态字段）见 `references/metadata_schema.md`。

架构图的每个节点同样标源码路径和关键函数行号（如 `mm/memblock.c#L1340`）。

## 执行步骤

### 1. 拆源码，提步骤

1. 进入目标代码库，用 `code-graph` 技能的图谱工具（AST / CodeGraph）找准调用链与控制流；记录函数入口、控制流分叉、分配调用（如 `dma_heap_buffer_alloc`、`kzalloc`、`ion_alloc`）的准确文件和行号。
2. 提 8~12 个步骤（推荐 10 步）。不能一步跳过一大段，也不能每行一步。驱动 / 内存类代码通常覆盖：
   - 打开驱动、获取设备句柄；
   - 声明物理基地址与大小；
   - 初始化内存池元数据（`gen_pool_create`、链表建构）；
   - 用户态发起分配（`IOCTL` / `mmap`）；
   - 切片与位图寻址（首次适配 / 最佳适配）；
   - 导出 DMA-BUF、绑定 `fd`；
   - 异常边界与回滚；
   - 清理内存池、回收资源。
3. 每步先列出本步的 `state_changes`（改写了哪张表/哪个字段/哪个目录），再按「状态变化 → 3D 模型映射」选定预制件，写进 `model_bindings`。
4. 每步写清：`step_id`、`name`（如「验证入参与对齐约束」）、`code_line_active`（高亮行号）、`call_stack`（如 `ioctl -> dma_heap_ioctl -> system_heap_allocate`）、`description`（用人话讲物理机理），以及 5 维元数据。

### 2. 建条带数据

1. 按 `workspace/templates/code_strip_schema.json` 写数据。
2. 定初始总容量 `total_size`（如 `0x0040_0000` [4 MB]）和基地址。
3. 为每一步算出此刻条带上所有格子：起始偏移、大小、状态、标签、16 进制地址；逐步检查连续性和总和。

### 3. 生成交互网页

1. 用 `workspace/templates/code_strip_template.html` 实例化（自包含，支持 `?step=N` 与 `?data=xxx.json`）。
2. 填入步骤数据和高亮源码，配置条带参数（基地址、总容量、分段颜色与状态）。
3. 本地打开或起临时 HTTP 服务自测：左右联动、高亮平滑滚动、单步、异常分支都正常。

### 4. 本机离线出片

```bash
cd ~/ai-group-chat
bash workspace/scripts/render_code_animation.sh \
  --html <animation.html> \
  --output-dir <输出目录> \
  --name <模块>_strip \
  --fps 30 \
  --export-all
```

- 脚本用无头 Chrome 遍历 `?step=1..N` 截 1920×1080 帧，再用 ffmpeg 压 MP4、GIF 和封面 PNG。
- 把这条命令（含参数）写进交付目录的 `export_code_animation.sh`，保证一条命令复现。

### 5. 自检

全部通过才能交付：

```bash
test -s <html_path>
ffprobe <mp4_path>          # 能读出时长、分辨率、编码
test -s <gif_path>          # 并确认 ≤10MB
test -s <png_path>
```

再打开 HTML 实际点一遍上一步 / 下一步 / 播放 / 拖动，抽看 MP4 几帧，确认代码高亮行和条带状态对得上。

### 6. 交付给人类

- 把 HTML、MP4、GIF、PNG 用 Slack 官方 Files API 作为原生附件上传到任务消息串，人类在 Slack 里直接点开播放。
- 需要在线链接时，用能从外网打开的发布地址；不能只给 `127.0.0.1`、局域网地址或本机路径。（雷神上 8088 端口目前没有服务，不要当交付通道。）
- 汇报按四段写（结论前置）：
  1. 核心代码与物理机理总结：第一句加粗给结论；
  2. 交付文件清单与实测数据：每个文件的大小、分辨率、时长、帧率，以及附件 / 链接；
  3. 多媒体呈现：Slack 原生视频 / GIF 附件 + HTML 链接；
  4. 关键步骤代码与条带对照：步骤、代码行号、地址区间对照表。

## 团队分工

- 队长收到代码讲解任务，第一轮就按本技能拆子任务：执行流提取、条带建模、HTML 编写、离线出片。
- 组员配合时，负责源码解析、Schema 编写或模板配置；队长统一负责出片、多端验证和最终汇报。
- 组员完成后在 bot 专用频道该任务的消息串里回复，第一行 @队长，并标明「完成 / 卡住 / 待审核」之一。
- 渲染脚本和模板用项目里现有的 `workspace/scripts/render_code_animation.sh`、`workspace/templates/code_strip_template.html`（相对项目根 `~/ai-group-chat`），不往技能目录复制；需要迭代时直接改这两个文件。
