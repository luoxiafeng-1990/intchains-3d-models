# `dma-heap` 项目代码全景解析与代码阅读方式参考指南

> 本文档基于对本地工作区 `/home/ubuntu/intchains/test` 与雷神主机 `leishen`（`ubuntu-ThunderBook-14`）的实测核验编写，所有符号、行号、数据与工具状态均来自真实文件与命令输出。

---

## 一、可用代码阅读方式全景（本机 + 雷神主机）

在开始阅读 `dma-heap` 或后续接手其他模块时，本机与雷神主机共沉淀了 **五大类、十余种** 代码阅读与可视化方法，已核验的定位与状态如下：

### 1. AST 知识图谱三件套（雷神主机 `code-graph` 技能体系）

雷神主机在 `/home/ubuntu/ai-group-chat/team/skills/code-graph/SKILL.md` 中规范了基于 Tree-sitter AST 的三件套工具链，并已在 `/home/ubuntu/ai-group-chat/workspace/dma_heap_project/` 对 `dma-heap` 建好完整索引（核心代码与本地 `/home/ubuntu/intchains/test` 的 MD5 完全一致）：

| 工具 | 定位与能力 | 雷神主机实测索引产物 & 状态 | 适用场景与注意 |
| :--- | :--- | :--- | :--- |
| **CodeGraph** (`colbymchenry/codegraph`) | Tree-sitter + 本地 SQLite/FTS5（`codegraph.db`），做跨文件函数定义、调用方/被调用方（`calls`）、继承/引用定位 | 已生成 `.codegraph/codegraph.db`（25 文件 / 556 节点 / 1,107 边，其中 `calls: 260`）。注：当前雷神 `~/.local/bin/codegraph` 指向的 pnpm shim 报 `MODULE_NOT_FOUND`，但 `.codegraph/codegraph.db` 可直接用 SQLite 查询或修复 shim 后调 MCP | 适合日常读代码与调用链下钻；注意静态同名匹配对 C++ 智能指针成员（如 `dir.get()` 误连 `unique_fd::get()`）会产生误边，需结合语义复核 |
| **GitNexus** (`abhigyanpatwari/GitNexus`) | 静态调用图 + 爆炸半径（`impact`）+ 社区聚类 + 执行流（`processes`）+ 生成 `AGENTS.md`/`CLAUDE.md` | 已生成 `.gitnexus/`（31 文件 / 697 符号 / 1,040 关系 / 38 个社区 / 17 条执行流，`ladybugdb` + FTS）。需通过 `sandbox_codegraph/node_modules/gitnexus/dist/cli/index.js` 调用（全局软链 shim 路径失效），且需匹配全局仓库注册表 | 适合改核心结构体/IOCTL 前评估下游影响面；对函数指针（如 `heap->ops->allocate`、`dmabuf->ops->create_subfds`）存在 `unresolvedReceiverMembers`（`meta.json` 实测 41 处），需人工或 `clangd` 补全 |
| **Graphify** (`Graphify-Labs/graphify`) | 将 C/C++ 源码 AST 与 Markdown 规格/调研文档串联到同一知识图谱，输出 `graph.json` 与交互式 `graph.html` | 已生成 `graphify-out/`（523 节点 / 836 边）及 `dma_heap_graph.html`；实测 `venv_graphify/bin/graphify explain` 与 `query` 可直接运行 | 适合**架构全景**与**文档—源码对照**（可查到 `specs/DMA_HEAP_KERNEL_DEEP_DIVE_REPORT.md` 与 `carveout_heap_allocate()` 之间的 `INFERRED` 关联） |

> [!TIP]
> `code-graph` 技能同时定义了四项自检指标：**CETI**（定位效率 ≤2~4 轮）、**GGR**（图谱采纳率 ≥80%）、**BRI**（受影响调用方测试覆盖率 100%）、**ASGC**（需求/用例与源码绑定率 ≥90%）。

---

### 2. 编译器级精确 AST / LSP 与自动化文档（补齐 Tree-sitter 语义短板）

对于 Linux 内核（大量宏、`container_of`、函数指针虚表 `dma_buf_ops`/`dma_heap_ops`）和 C++ 重载代码，纯 Tree-sitter 图谱无法完成类型推导，本机与雷神主机还有三套**编译器级**工具：

| 方式 | 位置与实测产物 | 核心价值 |
| :--- | :--- | :--- |
| **`clangd` + `compile_commands.json`** | 本机 `/home/linuxbrew/.linuxbrew/bin/clangd`，`packages/libdmabufheap/compile_commands.json` 已就绪；雷神主机 Claude 插件已配置 `clangd-lsp` | 精准跳转到重载函数、宏展开、`#ifdef` 条件编译分支、结构体字段真实引用，零同名误连 |
| **`clang-uml` + `build_logic_maps.py`** | 本机 [packages/libdmabufheap/.clang-uml](file:///home/ubuntu/intchains/test/packages/libdmabufheap/.clang-uml) 与 [logic-maps/index.html](file:///home/ubuntu/intchains/test/packages/libdmabufheap/logic-maps/index.html)（含 15 张 PlantUML/SVG 类图与时序图） | 基于 Clang 语法树直接抽出真实类图和分支时序图（`alt`/`loop` 严格对应源码 `if`/`for`），并在网页内补充 C 系统调用与行号注释 |
| **Doxygen + XeLaTeX 中文 API 手册** | 本机 [Doxyfile](file:///home/ubuntu/intchains/test/packages/libdmabufheap/Doxyfile) 与 [libdmabufheap-api-doc.pdf](file:///home/ubuntu/intchains/test/packages/libdmabufheap/libdmabufheap-api-doc.pdf)（`CMakeLists.txt` 内置 `make docs` 目标） | 快速了解对外 API 契约、参数约束与错误码语义（同时可用 `spec-to-code-compliance` 思路对照头文件注释与 `.cpp` 实际实现是否漂移） |

---

### 3. 架构图 / 时序图 / 物理内存条带动效可视化（均已汇总至本机）

| 方式 | 本机产物直达 | 特点 |
| :--- | :--- | :--- |
| **本机导航总入口** | [dma-heap-guide/index.html](file:///home/ubuntu/intchains/test/dma-heap-guide/index.html) | 单页汇总全部架构图、Graphify 图谱、物理条带动效、MP4/GIF、`logic-maps`、`.archify` 与 Markdown/PDF 手册，浏览器直接打开 |
| **Archify**（本机 `~/.agents/skills/archify`） | 本机 `/home/ubuntu/intchains/test/.archify/` 已有 5 套交互 HTML：[libdmabufheap-architecture.html](file:///home/ubuntu/intchains/test/.archify/architecture-libdmabufheap-20261012-182855/libdmabufheap-architecture.html)、[dmabuf-pool.html](file:///home/ubuntu/intchains/test/.archify/lifecycle-dmabuf-pool-20261012-182855/dmabuf-pool.html)、[dmabuf-alloc.html](file:///home/ubuntu/intchains/test/.archify/workflow-dmabuf-alloc-20261012-182855/dmabuf-alloc.html)、[dmabuf-ioctls.html](file:///home/ubuntu/intchains/test/.archify/workflow-dmabuf-ioctls-20261012-182855/dmabuf-ioctls.html)、[dmabuf-phys-subfd.html](file:///home/ubuntu/intchains/test/.archify/workflow-dmabuf-phys-subfd-20261012-182855/dmabuf-phys-subfd.html) | 通过 typed JSON Schema + 无头浏览器校验生成，每个组件/步骤严格绑定源码路径与行号 |
| **`code-explainer-animation` / `memory-layout-format`** | 已同步至本机：`dma_heap_architecture.html`、`dma_heap_graph.html`、`dma_heap_interactive_flow.html`、`dma_heap_full_chain_animation.html`（含 `.mp4`/`.gif`）、`dma_heap_memory_strip_animation.html`（含 `.mp4`），规范见 [code-explainer-animation-SKILL.md](file:///home/ubuntu/intchains/test/dma-heap-guide/reading-skills/code-explainer-animation-SKILL.md) 与 [code-graph-SKILL.md](file:///home/ubuntu/intchains/test/dma-heap-guide/reading-skills/code-graph-SKILL.md) | 针对内核/内存池场景，采用「**表格一行多列**」连续物理地址条带 + 动态指针游标 + 5 维源码绑定元数据，清晰展示地址对齐、切片与释放回滚 |
| **`generative_ui`**（当前对话） | 对话内嵌交互组件 [dma_heap_explorer.html](file:///home/ubuntu/.gemini/antigravity/brain/11b9ee4d-d831-4beb-8e65-5cd7dc359e4d/dma_heap_explorer.html) | 在阅读过程中即时交互切换调用链与内存条带视图 |

---

### 4. 结构化阅读、合规核对与动态运行时观测

- **结构化阅读 Skill**：雷神主机装有 `code-documentation-code-explain`、`c4-code`、`spec-to-code-compliance`、`wiki-architect`；本机有 `archify`、`improve-codebase-architecture`、`diagnose`（注意：`reverse-engineer-anything` 仅用于无源码二进制逆向，普通源码仓应跳过）。
- **运行时与测试入口观测**（读代码必结合单测与 `/dev/umap`）：
  - 内核自测：[dmabuf-heap.c](file:///home/ubuntu/intchains/test/linux/tools/testing/selftests/dmabuf-heaps/dmabuf-heap.c)（测分配、清零、PRIME 导入 vgem、ioctl 结构体大小兼容性、异常 flags）
  - 用户态 C++/C 单测与压测：`packages/libdmabufheap/tests/`（Catch2 用例、`dmabuf_heap_pool_test.c`、`dmabuf_heap_cacheable_memcpy_bench.c`）
  - 内核运行时统计节点：`/dev/umap` 下 `dma_buf` 模块导出的 `bufinfo` 与 `heapinfo`（见 [dma-buf-proc.c](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/dma-buf-proc.c#L841-L884)）

---

## 二、`dma-heap` 项目总体架构与文件拓扑

本项目并非单一孤立仓库，而是横跨 **DTS 硬件内存划分 -> Linux 内核驱动 -> UAPI 契约 -> 用户态 `libdmabufheap` -> 上层多媒体/AI/IPC 业务** 的完整零拷贝内存子系统。本地工作区与雷神 `dma_heap_project` 的核心文件完全一致（已做 MD5 校验）：

```
[用户态业务 / 中间件]  taco-sys / taco-vo / taco-ffmpeg / libenc24 / FastDDS
         │  (C++ BufferAllocator / C BufferAllocatorWrapper / DmabufHeapMemPool)
         ▼
[libdmabufheap]        packages/libdmabufheap/BufferAllocator.cpp & BufferAllocatorWrapper.cpp
         │  open("/dev/dma_heap/<name>") + ioctl(...) / open("/dev/carveout-lookup")
         ▼
[UAPI 边界]            include/uapi/linux/dma-heap.h + dma-buf.h + carveout_heap.h
         │
         ├──▶ [dma-heap 核心框架]   linux/drivers/dma-buf/dma-heap.c (/dev/dma_heap/*)
         │          │
         │          ├──▶ system_heap.c   (/dev/dma_heap/system)
         │          ├──▶ cma_heap.c      (/dev/dma_heap/linux,cma 等)
         │          └──▶ carveout_heap.c (/dev/dma_heap/<name> & <name>-cacheable)
         │                               └─ miscdevice: /dev/carveout-lookup
         │
         └──▶ [dma-buf 核心与扩展]  linux/drivers/dma-buf/dma-buf.c & dma-buf-proc.c
                                         └─ DMA_BUF_IOCTL_PHYS / SUBFD_CREATE / umap stats
```

### 硬件物理内存拓扑（以 DTS 实测为例）

在 [tps-ea6530-em20-dk-v30.dts](file:///home/ubuntu/intchains/test/linux/arch/riscv/boot/dts/tps/tps-ea6530-em20-dk-v30.dts#L71-L97) 与 [reserved_mem_interleave_8g.dts](file:///home/ubuntu/intchains/test/linux/arch/riscv/boot/dts/tps/overlays/reserved_mem_interleave_8g.dts#L12-L26) 中可以看到，Intchains 芯片对 `carveout-heap` 有明确的硬件地址约束：

| 保留内存节点 | compatible | 起始物理地址 | 大小 | 硬件设计原因 |
| :--- | :--- | :--- | :--- | :--- |
| `tacosysmem: carveout-heap` | `"carved-out"` | `0x0000_0002_0000_1000` | `0x0000_0000_ffff_f000`（`4 GB - 4 KB`） | 编码硬件输入/输出共享高 32 位地址寄存器（固定为 `0x2`），运行时仅改低 32 位；且低 32 位为 `0x0` 会被硬件视作非法地址，故从 `+0x1000`（4 KB）偏移起步 |
| `npumem: linux,npu` | — | `0x0000_0004_0000_0000` | `0x0000_0001_0000_0000`（`4 GB`） | NPU 专用连续区（4 KB 对齐） |
| `cmamem: linux,cma` | `"shared-dma-pool"` | `alloc-ranges` `0x7000_0000` 起 | `0x0800_0000`（`128 MB`） | 通用可复用 CMA 池 |

---

## 三、内核态源码逐模块深度解析

### 3.1 通用调度框架：`linux/drivers/dma-buf/dma-heap.c`

1. **子系统初始化与设备节点命名**（[dma-heap.c:473-495](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/dma-heap.c#L473-L495)）：
   - `subsys_initcall(dma_heap_init)` 申请 `NUM_HEAP_MINORS = 128` 个字符设备号并创建 `dma_heap_class`，通过 `dma_heap_devnode` 将设备节点统一暴露为 `/dev/dma_heap/<name>`。
2. **Heap 注册与管理**（[dma-heap.c:383-471](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/dma-heap.c#L383-L471)）：
   - 各个具体 heap 驱动调用 `dma_heap_add(&exp_info)`，通过 `xa_alloc(&dma_heap_minors, ...)` 分配 minor，注册 cdev 与 device，校验重名后挂入全局 `heap_list`。
   - **Intchains 扩展点**：[include/linux/dma-heap.h:28](file:///home/ubuntu/intchains/test/linux/include/linux/dma-heap.h#L28) 在 `dma_heap_ops` 增加了 `total_size` 回调，并导出 `dma_heap_find` / `dma_heap_put` / `dma_heap_total_size`（[dma-heap.c:68-91](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/dma-heap.c#L68-L91)），供 `dma-buf-proc.c` 的 `heapinfo` 统计总容量。
3. **打开与分配路径**（[dma-heap.c:170-302](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/dma-heap.c#L170-L302)）：
   - `dma_heap_open()`（`:197-212`）通过 `xa_load(&dma_heap_minors, iminor(inode))` 找到 `struct dma_heap*` 存入 `file->private_data`。
   - `dma_heap_ioctl()`（`:244-302`）实现了标准的 **ioctl 结构体前后向兼容**（按 `_IOC_SIZE(ucmd)` 与 `_IOC_SIZE(kcmd)` 取 `ksize` 并补零），调用 `dma_heap_ioctl_allocate()`（`:214-238`）。
   - `dma_heap_ioctl_allocate()` 强制检查：`fd == 0`、`fd_flags` 仅含 `O_CLOEXEC | O_ACCMODE`、`heap_flags == 0`，再进入 `dma_heap_buffer_alloc_internal()`（`:170-195`）将长度 `PAGE_ALIGN(len)` 后分派给 `heap->ops->allocate(...)`，拿到 `struct dma_buf*` 后由 `dma_buf_fd(dmabuf, fd_flags)` 安装为 fd（若安装失败则立即 `dma_buf_put(dmabuf)` 释放）。

### 3.2 Intchains 核心自研驱动：`linux/drivers/dma-buf/heaps/carveout_heap.c`

这是本项目中**含金量最高、定制最深**的模块（783 行），负责把 DTS 预留物理内存封装成兼具**确定性连续物理地址、Cache/Uncache 双模式、Sub-FD 切片、跨进程物理反查**的分配器：

#### （1）四层核心数据结构
- `struct carveout_heap_priv`（`:24-28`）：持有一个 `gen_pool *pool`（按 `PAGE_SHIFT` 粒度管理 DTS 保留物理区）及 `dma_heap`。
- `struct carveout_heap_backing`（`:30-37`）：代表一次真实的 `gen_pool_alloc()` 连续物理块（`paddr`, `size`, `kref refcount`, `dma_resv resv`, `bool cacheable`）。注意 `cacheable` 在分配时刻即固定在 backing 上。
- `struct carveout_heap_view`（`:39-53`）：代表一个导出给用户的 `dma_buf` 视图，通过 `backing + offset + size` 指向物理块的一段切片，支持延迟分配 `pages` 数组用于 `vmap`，且在作为 Sub-FD 时通过 `parent` 保活父 `dma_buf`。
- 全局 `DEFINE_XARRAY(carveout_phys_map)`（`:78`）：以 `backing->paddr >> PAGE_SHIFT` 为 key 索引所有存活 backing，供 `/dev/carveout-lookup` 跨进程反查。

#### （2）双 Heap 节点注册与 `force-uncacheable` 开关
在 `carveout_heap_init()`（`:755-783`）遍历 `/reserved-memory` 下所有 `compatible = "carved-out"` 节点，调用 `carveout_heap_setup()`（`:564-650`）：
- 注册基础节点 `/dev/dma_heap/<name>`（默认 `carveout-heap`），`ops = &carveout_heap_ops`（`cacheable = false`，mmap/vmap 使用 `pgprot_writecombine`）。
- 若 DTS 未设置 `no-cacheable-heap`，额外注册 `/dev/dma_heap/<name>-cacheable`（默认 `carveout-heap-cacheable`）；若 DTS 设置了 `force-uncacheable`，该节点也会回退绑定 `carveout_heap_ops`（`:626-627`）。
- 最后注册 misc 设备 `/dev/carveout-lookup`（权限 `0600` root-only，`:748-753`）。

#### （3）分配、视图导出与释放闭环
- `carveout_heap_do_allocate()`（`:506-527`）：
  1. `carveout_heap_backing_alloc()`（`:119-161`）：`gen_pool_alloc(heap_priv->pool, size)` 分配连续物理地址，初始化 `kref=1` 和 `dma_resv`，并插入 `carveout_phys_map`。
  2. `carveout_heap_export_view()`（`:163-208`）：创建 `view`，`kref_get(&backing->refcount)`，调用 `dma_buf_export(&exp_info)`（共享 `&backing->resv`）。
  3. 临时 `carveout_heap_backing_put(backing)`（`:524`），使 `backing` 生命周期完全绑定在存活的 `view` 上。
- `carveout_heap_dma_buf_release()`（`:438-449`）：最后一个视图关闭时释放 `view->pages`，若存在 `view->parent` 则 `dma_buf_put(view->parent)`，最后 `carveout_heap_backing_put(view->backing)`；当 `backing->refcount` 归零，触发 `carveout_heap_backing_release()`（`:103-112`）从 `carveout_phys_map` 抹除并 `gen_pool_free()` 归还物理内存。

#### （4）四大关键增强特性
1. **CPU/设备同步与缺页映射**：
   - `mmap`（`:338-353`）要求 `VM_SHARED | VM_MAYSHARE`，采用 `carveout_heap_vm_fault` 按需建页表；`!view->cacheable` 时设 `pgprot_writecombine`。
   - `begin_cpu_access` / `end_cpu_access`（`:285-317`）：`!view->cacheable` 直接返回 0；`cacheable` 时调用 `arch_sync_dma_for_cpu` / `arch_sync_dma_for_device` 按 `view->paddr + offset` 刷/无效化 cache。
2. **物理地址查询**（`:418-429`）：在 `CONFIG_DMABUF_PHYS_ADDR` 下直接返回 `backing->paddr + view->offset` 与 `view->size`（Sub-FD 或 Lookup 视图同样返回精确偏移后的物理地址）。
3. **Sub-FD 子切片**（`carveout_heap_create_subfds`，`:451-486`）：要求每个子区间 `offset` 和 `len` 按 `PAGE_SIZE` 对齐且不越界，调用 `carveout_heap_export_view(..., parent = dmabuf)` 共享同一 `backing` 并增加父 `dmabuf` 与 `backing` 引用。
4. **跨进程物理地址反查 `/dev/carveout-lookup`**（`carveout_lookup_ioctl`，`:666-740`）：
   - 接收 `CARVEOUT_HEAP_IOCTL_LOOKUP_BY_PHYS`（见 [carveout_heap.h:27-41](file:///home/ubuntu/intchains/test/linux/include/uapi/linux/carveout_heap.h#L27-L41)），在 `xa_lock(&carveout_phys_map)` 下扫描命中 `[paddr, paddr + size]` 范围的 `candidate` 并 `kref_get`。
   - 允许 **非页对齐 `phys`**（如 FastDDS loaned message payload 地址），计算 `offset = data.phys - backing->paddr`，并将 `data.len` 页对齐后钳制到 backing 上界，**继承原 `backing->cacheable` 属性**导出新 `dmabuf_fd`。
   - 代码注释专门指出：若跨进程双方 cache 属性不一致，在 **RISC-V** 架构下对 uncacheable 内存执行 `futex` / `atomic` 指令会直接触发硬件异常（`:142-146, 714-718`）。

### 3.3 标准上游 Heap 对比：`cma_heap.c` 与 `system_heap.c`

| 特性 | `carveout_heap` | `cma_heap` ([cma_heap.c](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/heaps/cma_heap.c)) | `system_heap` ([system_heap.c](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/heaps/system_heap.c)) |
| :--- | :--- | :--- | :--- |
| 后端分配器 | `gen_pool_alloc`（DTS reserved-memory） | `cma_alloc`（默认 CMA 区） | `alloc_pages`（Buddy orders `{8, 4, 0}` 即 1M/64K/4K） |
| 物理连续性 | **绝对连续** | **连续** | **物理不连续**（`sg_table` 散页） |
| 清零策略 | 默认不清零 | 分配时显式 `memset` 清零（`:326-346`） | `__GFP_ZERO` 分配即清零（`:43-46`） |
| `DMA_BUF_IOCTL_PHYS` | **支持**（含偏移视图） | **支持**（`:246-257` 返回 `page_to_phys`） | **不支持**（返回 `-ENODEV`） |
| `SUBFD_CREATE` / `LOOKUP_BY_PHYS` | **支持** | 不支持 | 不支持 |

### 3.4 `dma-buf.c` 与 `dma-buf-proc.c` 的 Intchains 扩展

- [dma-buf.c:461-590, 642-649](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/dma-buf.c#L461-L590)：新增 `DMA_BUF_IOCTL_PHYS`（调用 `ops->get_phys_addr`）与 `DMA_BUF_IOCTL_SUBFD_CREATE`（校验 `0 < count <= 64`、子区间递增无重叠、不越界后调用 `ops->create_subfds` 并 `dma_buf_fd` 安装全部子 fd，任一步失败全量回滚关闭）。
- [dma-buf.c:929-936](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/dma-buf.c#L929-L936)：导出 `dma_buf_get_parent()`，供 [dma-buf-proc.c:329-330](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/dma-buf-proc.c#L329-L330) 重建父子引用树。
- [dma-buf-proc.c:841-884](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/dma-buf-proc.c#L841-L884)：通过 `umap_init("dma_buf")` 注册 `"bufinfo"` 与 `"heapinfo"`（在 `CONFIG_DMABUF_PROC_HOLDERS` 开启时遍历所有进程 `fdtable` 反查每个 dma-buf 被哪些 `pid(comm)[fd]` 持有）。

---

## 四、用户态 `libdmabufheap` 与上下游调用链路

源码位于 [packages/libdmabufheap/](file:///home/ubuntu/intchains/test/packages/libdmabufheap/)，从 AOSP 移植并移除全部 ION 依赖，改用 CMake + Buildroot (`libdmabufheap.mk`)，日志对接 `ta-logger`（[logging.h](file:///home/ubuntu/intchains/test/packages/libdmabufheap/logging.h)）。

### 4.1 核心类与接口映射

1. **`BufferAllocator`**（[BufferAllocator.h](file:///home/ubuntu/intchains/test/packages/libdmabufheap/include/BufferAllocator/BufferAllocator.h) / [BufferAllocator.cpp](file:///home/ubuntu/intchains/test/packages/libdmabufheap/BufferAllocator.cpp)）：
   - **Heap FD 缓存**：`OpenDmabufHeap()`（`:51-83`）用 `std::shared_mutex` 双检锁打开 `/dev/dma_heap/<name>`，由 `unique_fd` 持有至析构关闭。
   - **分配与命名**：`Alloc()`（`:122-130`）-> `DmabufAlloc()`（`:89-109`）调用 `DMA_HEAP_IOCTL_ALLOC`（`O_RDWR | O_CLOEXEC`），随后调用 `DmabufSetName()`（`:111-120`）通过 `DMA_BUF_SET_NAME_B` 写入截断后的 heap 名（≤31 字节）。
   - **CPU 同步**：`CpuSyncStart()` / `CpuSyncEnd()`（`:181-199`）封装 `DMA_BUF_IOCTL_SYNC`（头文件标注 `[[deprecated]]` 提示未充分验证，需结合实际硬件/缓存场景使用）。
   - **物理地址与切片**：`GetPhysAddr()`（`:217-234`）调 `DMA_BUF_IOCTL_PHYS`；`CreateSubfds()`（`:303-336`）调 `DMA_BUF_IOCTL_SUBFD_CREATE`。
   - **跨进程反查与进程内指针反查**：
     - `LookupByPhys()`（`:236-263`）：打开 `/dev/carveout-lookup` 发 `CARVEOUT_HEAP_IOCTL_LOOKUP_BY_PHYS`。
     - `LookupPhysByPtr()`（`:265-300`）：仅当环境变量 `FASTDDS_DMABUF_BACKEND=1` 时，通过 `/proc/self/pagemap` 将当前进程虚拟地址页表项 PFN 转换为物理地址（用于 FastDDS 零拷贝发布侧）。
2. **`DmabufHeapMemPool`**（[BufferAllocator.cpp:132-179, 338-396](file:///home/ubuntu/intchains/test/packages/libdmabufheap/BufferAllocator.cpp#L132-L179)）：
   - 构造时预分配 `count` 个指定 `len` 的 dmabuf fd 放入环形数组 `ring_`，用两个 POSIX 信号量（`items_`、`slots_`）与缓存行对齐的 `head_`/`tail_` 原子索引实现多线程阻塞式 `Pop()` / `Push()`。
3. **C 封装层**（[BufferAllocatorWrapper.cpp](file:///home/ubuntu/intchains/test/packages/libdmabufheap/BufferAllocatorWrapper.cpp)）：
   - 为所有 C++/MemPool 方法提供 `extern "C"` 包装，并提供线程安全的静态单例 `GetStaticAllocator()`（`:29-32`）。

### 4.2 真实系统消费者调用链（已在本地 `packages/` 实测）

- **`taco-sys`**（[taco_sys_api.c:12, 184, 212, 220](file:///home/ubuntu/intchains/test/packages/taco-sys/src/taco_sys_api.c#L180-L225)）：使用 `GetStaticAllocator()` 调 `DmabufHeapAlloc()` 与 `DmabufHeapGetPhysAddr()`，配合用户态 fd-to-phys 缓存给媒体/AI 子系统提供统一物理内存块。
- **`taco-vo`**（[ta_vo_dev.c:284-325](file:///home/ubuntu/intchains/test/packages/taco-vo/core/ta_vo_dev.c#L283-L325)）：使用 `CreateDmabufHeapBufferAllocator()` 从 `"carveout-heap-cacheable"` 分配显示层 framebuffer 并取物理地址 + `mmap`。
- 其他依赖/测试包：`taco-ffmpeg`、`taco-pipeline`、`ta-opencv`、`tps-test`、`libenc24`、`libdec24` 等。

---

## 五、逐行读源码发现的真实细节与隐患清单

以下细节均直接从源码核实得出（也直观印证了为什么不能只靠框图/文档，而要图谱定位后穿透源码）：

1. **`carveout_lookup_ioctl()` 在 `dma_buf_fd()` 失败时存在潜在对象泄漏风险**
   - [dma-buf.c:860-875](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/dma-buf.c#L860-L875) 的 `dma_buf_fd()` 在 `get_unused_fd_flags()` 失败时**并不会**调用 `dma_buf_put(dmabuf)`（对比 [dma-heap.c:189-193](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/dma-heap.c#L189-L193) 与 [dma-buf.c:553-556](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/dma-buf.c#L553-L556) 都显式做了 `dma_buf_put` 兜底）。
   - 而 [carveout_heap.c:729-731](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/heaps/carveout_heap.c#L729-L731) 直接 `return fd;` 并注释称 `/* dma_buf_fd() already put the dma-buf on failure */`——与内核实际 `dma_buf_fd()` 行为不符，进程 fd 耗尽路径下会漏掉 `dma_buf_put(buf)`。
2. **`DmabufAlloc()` 错误码返回约定不统一**
   - [BufferAllocator.cpp:97-101](file:///home/ubuntu/intchains/test/packages/libdmabufheap/BufferAllocator.cpp#L97-L101) 在 `ioctl()` 失败时直接 `return ret`（即 `-1`），而 `OpenDmabufHeap()`（`:76`）、`GetPhysAddr()`（`:227`）、`LookupByPhys()`（`:258`）、`CreateSubfds()`（`:329`）均返回 `-errno`。调用 `strerror(-fd)` 打印 `Alloc()` 失败时可能误报 `Operation not permitted`（`EPERM = 1`）。
3. **头文件注释与实现漂移（Spec-to-Code 核对发现）**
   - [BufferAllocator.h:450-460](file:///home/ubuntu/intchains/test/packages/libdmabufheap/include/BufferAllocator/BufferAllocator.h#L450-L460) 残留一段描述 `/dev/carveout-sync` 与 `CARVEOUT_HEAP_IOCTL_SYNC_PHYS` 的 Doxygen 注释，下方并无对应函数声明（当前代码中也无该设备）。
   - [BufferAllocator.h:483](file:///home/ubuntu/intchains/test/packages/libdmabufheap/include/BufferAllocator/BufferAllocator.h#L483) 声明了私有函数 `GetDmabufHeapFd()`，但 `.cpp` 中无实现。
   - [BufferAllocatorWrapper.h:387](file:///home/ubuntu/intchains/test/packages/libdmabufheap/include/BufferAllocator/BufferAllocatorWrapper.h#L387) 注释仍写 `LookupPhysByPtr` 读取 `/tmp/fastdds_dmabuf_registry`，实际 [BufferAllocator.cpp:270-299](file:///home/ubuntu/intchains/test/packages/libdmabufheap/BufferAllocator.cpp#L270-L299) 已改为读取 `FASTDDS_DMABUF_BACKEND` 环境变量与 `/proc/self/pagemap`。
   - [dma-buf-proc.c:5](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/dma-buf-proc.c#L5) 顶部注释写 `/proc/dma_buf/bufinfo`，实际代码（`:845-872`）已迁移到 `/dev/umap` 通道导出 `bufinfo` 与 `heapinfo`。
4. **C++ 单测中的 `cma_heap_vm_fault` 边界细节**
   - [cma_heap.c:168](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/heaps/cma_heap.c#L168) 写 `if (vmf->pgoff > buffer->pagecount)`（主线常见模式，而 [carveout_heap.c:324](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/heaps/carveout_heap.c#L324) 使用了更严格的 `>=`）。
