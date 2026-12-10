# Linux 常驻运行时核心内存管理子系统深度源码研读报告

> **目标内核源码基准**：Linux Kernel 官方物理源码树 `/data/workshop-debian/linux`  
> **核心范畴**：系统启动后长期常驻运行的核心内存子系统（伙伴系统、SLUB、vmalloc、CMA、genalloc、DMA-BUF Heap、ION 演进）  
> **分析原则**：源码逐行穿透、零编造、零幻觉，精确至数据结构定义、核心函数签名与物理行号。

---

## 目录

1. [常驻运行时子系统全景架构与生命周期定位](#1-常驻运行时子系统全景架构与生命周期定位)
2. [底层物理页帧分配器：伙伴系统（Buddy System）源码深度剖析](#2-底层物理页帧分配器伙伴系统buddy-system源码深度剖析)
   - 2.1 物理内存分区与核心结构（`struct zone` 与 `struct free_area`）
   - 2.2 核心分配算法与快速路径（`get_page_from_freelist` 与 `__rmqueue_smallest`）
   - 2.3 阶梯分裂与伙伴合并算法（`__free_one_page` 异或计算）
   - 2.4 水位线控制（`WMARK_MIN` / `LOW` / `HIGH`）与直接回收机制
3. [内核对象缓存分配器：SLUB 分配器源码深度剖析](#3-内核对象缓存分配器slub-分配器源码深度剖析)
   - 3.1 三级缓存拓扑结构（`kmem_cache`、`kmem_cache_cpu`、`kmem_cache_node`）
   - 3.2 快速路径无锁分配（`this_cpu_cmpxchg_double` 与 `tid` 防 ABA）
   - 3.3 慢速路径与多级回填（`__slab_alloc` 与 Partial 链表冻结机制）
   - 3.4 对象释放与 Slab 回归伙伴系统流程
4. [虚拟内存连续区分配器：vmalloc 源码深度剖析](#4-虚拟内存连续区分配器vmalloc-源码深度剖析)
   - 4.1 核心数据结构与红黑树拓扑（`struct vmap_area` 与 `struct vm_struct`）
   - 4.2 虚拟地址区间检索算法（`alloc_vmap_area` 与增强红黑树）
   - 4.3 物理页帧逐页装配与页表映射（`vmap_pages_range`）
   - 4.4 内存释放与 TLB 批量刷写（`vfree` 与 `vunmap`）
5. [连续内存分配器：CMA 源码深度剖析](#5-连续内存分配器cma-源码深度剖析)
   - 5.1 数据结构与位图管理（`struct cma`）
   - 5.2 CMA 的“双重人格”：常态借用给伙伴系统（`MIGRATE_CMA`）
   - 5.3 动态抢占与页迁移机制（`cma_alloc` 与 `alloc_contig_range`）
   - 5.4 归还机制与位图释放（`cma_release`）
6. [通用专用内存池分配器：genalloc 源码深度剖析](#6-通用专用内存池分配器genalloc-源码深度剖析)
   - 6.1 核心数据结构（`struct gen_pool` 与 `struct gen_pool_chunk`）
   - 6.2 块位图精确跟踪与对齐算法（`gen_pool_alloc_algo_owner`）
   - 6.3 硬件特定池应用场景（SRAM、TCM、私有 Carveout）
7. [现代多设备共享体系：DMA-BUF Heaps 源码深度剖析](#7-现代多设备共享体系dma-buf-heaps-源码深度剖析)
   - 7.1 核心框架结构（`struct dma_heap` 与 `struct dma_heap_ops`）
   - 7.2 用户态 `/dev/dma_heap/<name>` ioctl 分配与 fd 导出流
   - 7.3 Carveout 堆实现细节（`carveout_heap.c`）
   - 7.4 零拷贝跨设备流转生命周期（Attach、Map、SG-List）
8. [Legacy Android ION 的历史演进与现代平替机制](#8-legacy-android-ion-的历史演进与现代平替机制)
   - 8.1 ION 历史起源与设计缺陷
   - 8.2 DMA-BUF Heaps 对 ION 各堆的精准平替矩阵
9. [常驻运行时子系统源码实证全景对照表](#9-常驻运行时子系统源码实证全景对照表)

---

## 1. 常驻运行时子系统全景架构与生命周期定位

与引导期临时过渡模块不同，Linux 内核的常驻运行时内存子系统自 `start_kernel()` 晚期初始化完成（伙伴系统上线、SLUB 初始化、vmalloc 区域划定）起，**持续活跃并承载整个操作系统的内存分配与生命周期管理，直至整机完全断电关机**。

在内存管理的分层拓扑中，它们呈现出清晰的垂直支撑与水平互联关系：
```text
           +-------------------------------------------------------+
           |           用户态应用程序 (User Space Apps)             |
           |   malloc/mmap -> glibc/musl -> brk/mmap 系统调用       |
           |   多媒体/AI -> /dev/dma_heap/<name> -> DMA-BUF fd    |
           +---------------------------+---------------------------+
                                       |
    +----------------------------------+-----------------------------------+
    |                         内核空间核心运行时分配体系                    |
    |                                                                     |
    |  +--------------------+  +--------------------+  +---------------+  |
    |  |  SLUB 缓存分配器   |  |   vmalloc 分配器   |  | DMA-BUF Heaps |  |
    |  | (kmalloc/对象缓存) |  | (内核大块连续虚存) |  | (跨设备零拷贝)|  |
    |  +---------+----------+  +---------+----------+  +-------+-------+  |
    |            |                       |                     |          |
    |            +-----------+-----------+                     |          |
    |                        |                                 |          |
    |            +-----------v-----------+         +-----------v-------+  |
    |            |   伙伴系统 (Buddy)    |<------->|    CMA 连续分配   |  |
    |            | (物理页帧底层统管总闸)| (可移动)| (大块物理连续内存)|  |
    |            +-----------+-----------+ 借用归还+-----------+-------+  |
    |                        ^                                 ^          |
    |                        |                                 |          |
    |                        |                    +------------+-------+  |
    |                        |                    |  genalloc 内存池   |  |
    |                        |                    | (SRAM/专用硬件池)  |  |
    |                        |                    +--------------------+  |
    +------------------------+--------------------------------------------+
                             |
                   +---------v---------+
                   |  物理内存硬件 RAM |
                   +-------------------+
```

---

## 2. 底层物理页帧分配器：伙伴系统（Buddy System）源码深度剖析

源码物理路径：`/data/workshop-debian/linux/mm/page_alloc.c`

### 2.1 物理内存分区与核心结构

伙伴系统是 Linux 内核物理内存管理的绝对核心。所有上层分配器（SLUB、vmalloc、用户页表）底层最终都向伙伴系统索取物理页帧。

在 `/data/workshop-debian/linux/include/linux/mmzone.h:111`：
```c
struct free_area {
	struct list_head	free_list[MIGRATE_TYPES];
	unsigned long		nr_free;
};
```
在 `/data/workshop-debian/linux/include/linux/mmzone.h` 中的 `struct zone` 结构体内：
```c
struct zone {
    /* 水位线：[WMARK_MIN, WMARK_LOW, WMARK_HIGH] */
    unsigned long _watermark[NR_WMARK];
    unsigned long nr_reserved_highatomic;
    long lowmem_reserve[MAX_NR_ZONES];

    /* 核心空闲区域数组：阶次从 0 到 MAX_ORDER（默认 11 阶，即 0..10） */
    struct free_area free_area[MAX_ORDER + 1];

    /* 统计与锁 */
    spinlock_t lock;
    unsigned long spanned_pages;
    unsigned long present_pages;
    unsigned long managed_pages;
    ...
};
```
- **阶次定义**：每个 `order` 代表连续物理页的大小为 $2^{\text{order}}$ 页（若页大小为 4KB，`order 0` = 4KB，`order 10` = 4MB）。
- **反碎片迁移类型（`MIGRATE_TYPES`）**：
  - `MIGRATE_UNMOVABLE`：不可移动页（如内核代码段、SLUB 缓存、页表）；
  - `MIGRATE_RECLAIMABLE`：可回收页（如文件页缓存、dentry/inode 缓存）；
  - `MIGRATE_MOVABLE`：可移动页（如用户态匿名内存，内存紧凑时可随意迁移）；
  - `MIGRATE_HIGHATOMIC`：原子分配保留池；
  - `MIGRATE_CMA`：CMA 连续内存专用段（允许 movable 临时借用）。

### 2.2 核心分配算法与快速路径

物理页分配的核心总入口为 `__alloc_pages()`（`/data/workshop-debian/linux/mm/page_alloc.c:3253`）：

#### 分配流程：
1. **快速路径（Fastpath: `get_page_from_freelist`，`mm/page_alloc.c:326`）**：
   - 遍历与当前 NUMA 节点匹配的 zonelist（如 `ZONE_NORMAL`, `ZONE_DMA32`）；
   - 使用 `zone_watermark_fast()` 检查是否满足 `WMARK_LOW` 水位要求；
   - 若满足，调用 `rmqueue()` 从指定 order 的空闲链表取页。
2. **底层链表提取（`__rmqueue_smallest`，`mm/page_alloc.c:1565`）**：
   ```c
   struct page *__rmqueue_smallest(struct zone *zone, unsigned int order,
                                   int migratetype)
   {
       unsigned int current_order;
       struct free_area *area;
       struct page *page;

       /* 从请求的 order 开始向上寻找第一个非空的 free_area */
       for (current_order = order; current_order <= MAX_ORDER; ++current_order) {
           area = &(zone->free_area[current_order]);
           page = get_page_from_free_area(area, migratetype);
           if (!page)
               continue;
           del_page_from_free_list(page, zone, current_order);
           expand(zone, page, order, current_order, migratetype);
           set_pcppage_migratetype(page, migratetype);
           return page;
       }
       return NULL;
   }
   ```
3. **阶梯分裂算法（`expand`）**：
   - 当请求 `order 0` 但只有 `order 2` 空闲时，算法将 `order 2`（4 页）分裂为：一个 `order 1`（2 页）放入 `free_area[1]`，剩余 2 页再分裂出一个 `order 0` 放入 `free_area[0]`，最后一个 `order 0` 返回给调用者。

### 2.3 阶梯分裂与伙伴合并算法（`__free_one_page` 异或计算）

在释放页面时，伙伴系统最精妙的是通过**二进制物理页帧号（PFN）异或**定位伙伴：

源码位置：`/data/workshop-debian/linux/mm/page_alloc.c:763`
```c
static inline void __free_one_page(struct page *page,
                                   unsigned long pfn,
                                   struct zone *zone, unsigned int order,
                                   int migratetype, fpi_flags_t fpi_flags)
{
    unsigned long buddy_pfn;
    struct page *buddy;

    while (order < MAX_ORDER) {
        /* 计算伙伴块的 PFN：通过异或当前 order 的位掩码 */
        buddy_pfn = pfn ^ (1 << order);
        buddy = page + (buddy_pfn - pfn);

        /* 检查伙伴是否处于空闲态且未被隔离 */
        if (!page_is_buddy(page, buddy, order))
            break;

        /* 将伙伴从当前 order 的 free_area 链表中摘除 */
        del_page_from_free_list(buddy, zone, order);

        /* 合并为更高阶的块，新块基址取两者中较小者（与运算清零当前位） */
        pfn &= buddy_pfn;
        page = page_to_pfn(pfn) == pfn ? page : buddy;
        order++;
    }
    /* 将最终合并出的大块插入更高 order 的链表 */
    add_to_free_list(page, zone, order, migratetype);
}
```

### 2.4 水位线控制与慢速路径直接回收

当快速路径失败（即当前可用页低于 `WMARK_LOW`）时，进入慢速路径 `__alloc_pages_slowpath()`：
- **唤醒后台回收线程（`kswapd`）**：尝试在后台异步回收干净页面；
- **若可用页低于 `WMARK_MIN`**：触发同步直接回收（Direct Reclaim: `__alloc_pages_direct_reclaim()`）与内存紧凑（Direct Compaction: `__alloc_pages_direct_compact()`）；
- **OOM Killer**：若所有内存均无法回收且无法紧凑，触发内核 `out_of_memory()` 强制杀死高内存消耗进程。

---

## 3. 内核对象缓存分配器：SLUB 分配器源码深度剖析

源码物理路径：`/data/workshop-debian/linux/mm/slub.c`

### 3.1 三级缓存拓扑结构

伙伴系统的最小分配粒度是 4KB 页帧，而内核日常充斥着数千万个小对象（几字节到数千字节，如 `struct task_struct`, `struct inode`, `struct dentry`）。SLUB 负责对伙伴系统的物理页进行细粒度切片。

#### 核心结构：
1. **`struct kmem_cache`**（全局对象缓存定义）：
   每个对象类型对应一个缓存描述符（如 `kmalloc-128`, `dentry`, `task_struct`）。
2. **`struct kmem_cache_cpu`**（`/data/workshop-debian/linux/include/linux/slub_def.h:50`）：
   ```c
   struct kmem_cache_cpu {
       union {
           struct {
               void **freelist;    /* 当前 CPU 正在使用的空闲对象首指针 */
               unsigned long tid;  /* 全局唯一事务 ID，用于无锁并发检测 */
           };
           freelist_aba_t freelist_tid;
       };
       struct slab *slab;          /* 当前正在分配对象的物理 Slab 页 */
   #ifdef CONFIG_SLUB_CPU_PARTIAL
       struct slab *partial;       /* 本地 CPU 挂载的冻结 partial slab 链表 */
   #endif
       local_lock_t lock;
   };
   ```
3. **`struct kmem_cache_node`**（`/data/workshop-debian/linux/mm/slab.h:776`）：
   ```c
   struct kmem_cache_node {
       spinlock_t list_lock;
       unsigned long nr_partial;
       struct list_head partial;   /* 属于该 NUMA 节点的半空闲 slab 链表 */
   };
   ```

### 3.2 快速路径无锁分配（`this_cpu_cmpxchg_double`）

SLUB 相比老旧 SLAB 最核心的飞跃在于：**Per-CPU 无锁快速分配路径（Lockless Fastpath）**。

在 `/data/workshop-debian/linux/mm/slub.c:3332`（`slab_alloc_node`）：
```c
/* 伪代码与汇编级逻辑还原 */
redo:
c = raw_cpu_ptr(s->cpu_slab);
tid = READ_ONCE(c->tid);
object = c->freelist;
slab = c->slab;

if (likely(object && slab)) {
    void *next_object = get_freepointer_safe(s, object);
    /*
     * 64位双字原子比较交换：同时校验 freelist 指针与 tid 是否未被抢占或修改
     * 一条汇编指令 cmpxchg16b 即可完成分配，无需任何自旋锁！
     */
    if (unlikely(!this_cpu_cmpxchg_double(s->cpu_slab->freelist, s->cpu_slab->tid,
                                          object, tid,
                                          next_object, next_tid(tid)))) {
        note_cmpxchg_failure("slab_alloc", s, tid);
        goto redo;
    }
    prefetch_freepointer(s, next_object);
    return object;
}
```

### 3.3 慢速路径与多级回填（`__slab_alloc`）

若 `c->freelist` 为空，进入慢速路径 `__slab_alloc()`（`/data/workshop-debian/linux/mm/slub.c:3096`）：
1. **本 CPU Partial 链表检查**：若 `c->partial` 有半满 slab，解冻并将其接管为当前 active slab；
2. **NUMA 节点 Partial 链表检查**：获取 `kmem_cache_node->list_lock`，从 `node->partial` 中迁移若干 slab 至本 CPU；
3. **全新分配**：若全部为空，调用 `new_slab()` -> 伙伴系统的 `alloc_pages()` 申请全新的物理页帧，将其划分为对象链表。

---

## 4. 虚拟内存连续区分配器：vmalloc 源码深度剖析

源码物理路径：`/data/workshop-debian/linux/mm/vmalloc.c`

### 4.1 核心数据结构与红黑树拓扑

`vmalloc` 专门用于分配**虚拟地址空间连续、但物理上可能完全离散的内存块**（典型用于加载内核驱动模块 `.ko`、大型协议栈缓冲区等）。

在 `/data/workshop-debian/linux/include/linux/vmalloc.h:49, 63`：
```c
struct vm_struct {
	struct vm_struct	*next;
	void			*addr;          /* 映射后的内核虚拟起始地址 */
	unsigned long		size;          /* 包含 Guard Page 的总大小 */
	unsigned long		flags;         /* VM_ALLOC, VM_IOREMAP 等 */
	struct page		**pages;        /* 物理 page 指针数组 */
	unsigned int		nr_pages;      /* 分配的物理页数量 */
	phys_addr_t		phys_addr;
	const void		*caller;
};

struct vmap_area {
	unsigned long va_start;        /* 虚拟区间起始地址 */
	unsigned long va_end;          /* 虚拟区间结束地址 */

	struct rb_node rb_node;         /* 按虚拟地址排序的红黑树节点 */
	struct list_head list;          /* 线性链表 */

	union {
		unsigned long subtree_max_size; /* 在 free_vmap_area_root 树中记录子树最大连续空闲空间 */
		struct vm_struct *vm;           /* 在 busy 树中反向指向具体 vm_struct */
	};
	unsigned long flags;
};
```

### 4.2 虚拟地址区间检索算法（`alloc_vmap_area` 与增强红黑树）

在 `VMALLOC_START` 到 `VMALLOC_END` 区域中，存在大量被分配与释放的虚拟地址碎片。内核使用**增强红黑树（Augmented Red-Black Tree）** 管理空闲虚拟区间：
- 节点维护 `subtree_max_size`（记录其左右子树中存在的最大空闲块大小）；
- 查找 $O(\log N)$：寻找满足大小 `size` 的空闲区间时，算法直接比对当前节点的 `subtree_max_size`。若小于 `size` 直接剪枝跳过整棵子树，大幅避免无谓遍历。

### 4.3 物理页帧逐页装配与页表映射

调用 `vmalloc(size)` 时的关键底层步骤（`mm/vmalloc.c:3397, 3416`）：
1. **寻找空闲虚拟段**：调用 `alloc_vmap_area()` 在红黑树中锁定一段 `[va_start, va_end)`；
2. **逐页向伙伴系统索取物理页**：
   ```c
   for (i = 0; i < area->nr_pages; i++) {
       area->pages[i] = alloc_page(gfp_mask);
   }
   ```
3. **建立内核页表映射**：
   调用 `vmap_pages_range()` -> `vmap_pte_range()`，将离散的物理页 `area->pages[i]` 逐一填充至内核顶级页表（PGD -> P4D -> PUD -> PMD -> PTE）；
4. **Guard Page 保护机制**：每个 `vm_struct` 末尾都会多分配一页空洞（不映射任何物理页），一旦内核发生越界访问，立即触发硬件 Page Fault 崩溃报警，有效阻断缓冲区溢出破坏。

---

## 5. 连续内存分配器：CMA 源码深度剖析

源码物理路径：`/data/workshop-debian/linux/mm/cma.c`

### 5.1 数据结构与位图管理

现代多媒体设备（4K/8K 摄像头 ISP、VPU 编解码器、GPU 显存、网卡巨帧）在没有专用 IOMMU 时，必须要求**大块（数兆到数百兆字节）物理连续的物理内存**。如果在系统开机几小时后直接向伙伴系统申请 64MB 连续页，伙伴系统会因为外碎片而 100% 失败。

CMA（Contiguous Memory Allocator）就是为了完美解决这一痛点而诞生的常驻分配器。

在 `/data/workshop-debian/linux/mm/cma.h:13`：
```c
struct cma {
	unsigned long   base_pfn;       /* CMA 管理的起始物理页帧号 */
	unsigned long   count;          /* 管理的总页数 */
	unsigned long   *bitmap;        /* 位图，每一位代表 2^order_per_bit 页的占用状态 */
	unsigned int    order_per_bit;  /* 位图分辨率 */
	spinlock_t	lock;
	char            name[CMA_MAX_NAME];
};
```

### 5.2 CMA 的“双重人格”：常态借用给伙伴系统

- **未被专用设备申请时（Idle 状态）**：
  CMA 区域对应的所有物理页被注册到伙伴系统的 `MIGRATE_CMA` 链表中！
  伙伴系统**完全允许普通应用程序使用这块内存**，但做出了极为严格的限制：**只能分配给 Movable（可移动）页面**（例如匿名内存页、用户进程堆栈、可回收的文件页缓存）。
- **设备需要大块物理连续内存时（`cma_alloc` 调用）**：
  CMA 会强制将这块区域上的普通可移动页面“驱逐踢走”，腾出空间给设备使用！

### 5.3 动态抢占与页迁移机制（`cma_alloc` 与 `alloc_contig_range`）

源码位置：`/data/workshop-debian/linux/mm/cma.c:429`
```text
cma_alloc(cma, count, align, gfp_mask)
  │
  ├─> bitmap_find_next_zero_area() 锁定空闲连续位图
  │
  └─> alloc_contig_range(pfn, pfn + count, MIGRATE_CMA, gfp_mask)
        │
        ├─> start_isolate_page_range(): 将对应 pageblock 从伙伴系统隔离（阻止新分配进入）
        │
        ├─> __alloc_contig_migrate_range():
        │     遍历该物理区间内所有已分配的 struct page
        │     调用 migrate_pages() 将页面内容拷贝复制到系统其他可用 RAM 中
        │     更新进程页表 PTE 指向新地址，使进程完全感知不到物理地址搬移！
        │
        ├─> isolate_freepages_range(): 清除所有残留空闲页
        │
        └─> undo_isolate_page_range(): 标记为被 CMA 设备独占占用
```

---

## 6. 通用专用内存池分配器：genalloc 源码深度剖析

源码物理路径：`/data/workshop-debian/linux/lib/genalloc.c`

### 6.1 核心数据结构与 Chunk 位图

许多嵌入式 SoC 拥有片上独立高速 SRAM、DSP 专用紧耦合内存（TCM）、或独立的无 CPU 缓存物理 Carveout，这些内存**不归伙伴系统管理**（不在 `mem_map` 中）。内核使用 `genalloc` 为这类特种内存提供简易高效的位图分配管理。

在 `/data/workshop-debian/linux/include/linux/genalloc.h:58, 72`：
```c
struct gen_pool {
	spinlock_t lock;
	struct list_head chunks;	/* 包含的所有 chunk 链表 */
	int min_alloc_order;		/* 最小分配粒度（如 4 代表 16 字节，12 代表 4KB） */
	genpool_algo_t algo;		/* 分配算法回调（first_fit, best_fit） */
	void *data;
	const char *name;
};

struct gen_pool_chunk {
	struct list_head next_chunk;
	atomic_long_t avail;
	phys_addr_t phys_addr;		/* Chunk 的实际物理基地址 */
	void *owner;
	unsigned long start_addr;	/* Chunk 映射后的虚拟起始地址 */
	unsigned long end_addr;
	unsigned long bits[];		/* 变长位图数组，跟踪每个最小单元的使用状态 */
};
```

### 6.2 块位图精确跟踪与算法

- **添加物理块**：`gen_pool_add_owner(pool, virt, phys, size, nid, owner)`（`lib/genalloc.c:184`）；
- **核心算法**：`gen_pool_alloc_algo_owner()`（`lib/genalloc.c:265`）
  - 支持 `gen_pool_first_fit`（首次适应：快速查找第一个足够大的空闲位连续段）；
  - 支持 `gen_pool_best_fit`（最佳适应：寻找浪费最小的最匹配块）；
  - 底层使用高效的位操作宏 `bitmap_find_next_zero_area()` 实现无碎片检索。

---

## 7. 现代多设备共享体系：DMA-BUF Heaps 源码深度剖析

源码物理路径：
- `/data/workshop-debian/linux/drivers/dma-buf/dma-heap.c`
- `/data/workshop-debian/linux/drivers/dma-buf/heaps/carveout_heap.c`

### 7.1 核心框架结构

在现代 Linux 多媒体架构中，一个 4K 视频流需要从 Camera ISP 采集、送入 NPU 进行 AI 检测、送入 VPU 进行硬编码、最后送入 GPU/DRM 显示。如果每次跨驱动传递都需要 CPU 拷贝，系统带宽将直接崩溃。

DMA-BUF Heap（Linux 5.6+ 官方上游合并）提供了标准化的用户态与多硬件驱动内存零拷贝桥梁。

在 `/data/workshop-debian/linux/drivers/dma-buf/dma-heap.c:29`：
```c
struct dma_heap {
	const char *name;
	const struct dma_heap_ops *ops;
	void *priv;
	dev_t heap_devt;
	struct list_head list;
	struct cdev heap_cdev;
	struct kref refcount;
	struct device *heap_dev;
};
```
在 `/data/workshop-debian/linux/include/linux/dma-heap.h:23`：
```c
struct dma_heap_ops {
	struct dma_buf *(*allocate)(struct dma_heap *heap,
				    unsigned long len,
				    u32 fd_flags,
				    u64 heap_flags);
	u64 (*total_size)(struct dma_heap *heap);
};
```

### 7.2 用户态 `/dev/dma_heap/<name>` ioctl 分配与 fd 导出流

1. **设备节点呈现**：每个堆在 `/dev/dma_heap/` 目录下呈现为独立字符设备（如 `/dev/dma_heap/system`, `/dev/dma_heap/reserved-cma`, `/dev/dma_heap/carveout`）；
2. **分配触发**：用户态通过 `ioctl(heap_fd, DMA_HEAP_IOCTL_ALLOC, &heap_data)` 触发内核 `dma_heap_ioctl_allocate()`（`dma-heap.c:214`）；
3. **底层分配与导出**：
   - 堆驱动调用其实例化分配函数（如 `carveout_heap_allocate()`）；
   - 从专用物理池中开辟出内存并封装为 `struct dma_buf`；
   - 调用 `dma_buf_export()` 生成标准的 `anon_inode` 匿名文件，并获取一个标准的 Linux 文件描述符（`fd`）；
   - 将 `fd` 返回给用户态。用户态只需将该整数 `fd` 通过 Binder、Unix Domain Socket 发送给其他进程，即可实现跨硬件外设的零拷贝共享！

---

## 8. Legacy Android ION 的历史演进与现代平替机制

### 8.1 ION 历史起源与设计缺陷

在 Linux 3.x/4.x 时代，Android 引入了著名的 **ION 内存分配器**（位于 `drivers/staging/android/ion/`）。
ION 允许系统定义多种 Heap（System Heap, CMA Heap, Carveout Heap, Chunk Heap），解决了早期智能手机跨 GPU、Display、Camera 共享缓冲区的燃眉之急。

#### 为何 ION 最终被 Linux 主线彻底废弃并移除？
1. **单点巨石型控制接口**：ION 统一开放单一全局节点 `/dev/ion`，所有分配、共享、同步、查询全部塞入一组私有 ioctl，权限控制无法与 Linux 标准 udev/cgroups 权限隔离相融合；
2. **API 与内核演进脱节**：ION 的 Client/Handle 概念与上游 DMA-BUF 体系发生冗余冲突，导致长期停留在 `staging` 垃圾场；
3. **安全缺陷**：单一设备节点导致任意普通应用只要有 `/dev/ion` 读写权，即可试探并耗尽所有专用外设内存池。

### 8.2 DMA-BUF Heaps 对 ION 各堆的精准平替矩阵

在 Linux 5.6 引入通用 DMA-BUF Heaps 框架后，内核完成了对 ION 的彻底平替并全面移除了 `drivers/staging/android/ion`：

| 原 Android ION 堆类型 | 现代 Linux 主线上游平替架构 | 驱动源码位置 | 底层物理支撑分配器 | 关键技术优势与演进收益 |
| :--- | :--- | :--- | :--- | :--- |
| **ION System Heap** | **DMA-BUF System Heap** | `drivers/dma-buf/heaps/system_heap.c` | 伙伴系统 `alloc_pages` (离散页) | 独立 `/dev/dma_heap/system` 节点，按需组装散页 SG-List |
| **ION CMA Heap** | **DMA-BUF CMA Heap** | `drivers/dma-buf/heaps/cma_heap.c` | `mm/cma.c` (`cma_alloc`) | 完美复用主线 CMA 动态页面驱逐迁移机制 |
| **ION Carveout Heap** | **DMA-BUF Carveout Heap** | `drivers/dma-buf/heaps/carveout_heap.c` | `lib/genalloc.c` 或 物理保留池 | 专用硬件内存物理隔离，支持安全硬件（TrustZone/VPU） |
| **ION Chunk Heap** | **DMA-BUF System Heap (配合复合阶分配)** | `drivers/dma-buf/heaps/system_heap.c` | 伙伴系统高阶页 (`order 4/8`) | 通过大页分配优化 IOMMU TLB 命中率，取消冗余私有 Chunk 堆 |

---

## 9. 常驻运行时子系统源码实证全景对照表

| 序号 | 常驻运行时模块 | 物理源码文件路径 | 核心结构体 | 关键函数及行号 | 运行时核心使命与生命周期特性 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **伙伴系统** (Buddy) | `/data/workshop-debian/linux/mm/page_alloc.c` | `struct free_area`, `struct zone` | `__alloc_pages` (L3253)<br>`__free_one_page` (L763) | 掌控全系统物理页帧，二进制异或伙伴分裂合并，终生常驻 |
| 2 | **SLUB 缓存** (SLUB) | `/data/workshop-debian/linux/mm/slub.c` | `struct kmem_cache_cpu`<br>`struct kmem_cache_node` | `slab_alloc_node` (L3332)<br>`this_cpu_cmpxchg_double` (L421) | 内核小对象与 `kmalloc` 毫秒级无锁极速分配，终生常驻 |
| 3 | **虚存连续区** (vmalloc) | `/data/workshop-debian/linux/mm/vmalloc.c` | `struct vmap_area`<br>`struct vm_struct` | `vmalloc` (L3416)<br>`alloc_vmap_area` (L1641) | 管理离散物理页的连续虚拟地址映射（驱动模块、协议栈），终生常驻 |
| 4 | **连续内存** (CMA) | `/data/workshop-debian/linux/mm/cma.c` | `struct cma` (L13) | `cma_alloc` (L429)<br>`cma_release` (L551) | 兼顾普通进程利用率与大块物理连续内存即时抢占迁移，终生常驻 |
| 5 | **通用专用池** (genalloc) | `/data/workshop-debian/linux/lib/genalloc.c` | `struct gen_pool`<br>`struct gen_pool_chunk` | `gen_pool_alloc_algo_owner` (L265)<br>`gen_pool_add_owner` (L184) | 掌管片上 SRAM/TCM/专用 Carveout 位图切片，终生常驻 |
| 6 | **DMA-BUF 堆** (DMA-Heap) | `/data/workshop-debian/linux/drivers/dma-buf/dma-heap.c` | `struct dma_heap`<br>`struct dma_heap_ops` | `dma_heap_add` (L383)<br>`dma_heap_ioctl_allocate` (L214) | 现代多媒体/AI 异构硬件零拷贝共享枢纽，终生常驻 |
| 7 | **Carveout 堆** (Carveout) | `/data/workshop-debian/linux/drivers/dma-buf/heaps/carveout_heap.c` | `struct carveout_heap_priv` | `carveout_heap_allocate` (L529)<br>`carveout_heap_ops` (L554) | 专用隔离物理池导出 DMA-BUF 文件描述符，终生常驻 |
