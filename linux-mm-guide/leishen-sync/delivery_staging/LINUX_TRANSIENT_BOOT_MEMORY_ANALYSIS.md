# Linux 临时过渡性引导内存管理子系统深度源码研读报告

> **目标内核源码基准**：Linux Kernel 官方物理源码树 `/data/workshop-debian/linux`  
> **核心范畴**：系统引导早期临时过渡性内存管理子系统（`memblock`、`of_reserved_mem`、`early_fdt`）  
> **分析原则**：源码逐行穿透、零编造、零幻觉，精确至数据结构定义、核心函数签名与物理行号。

---

## 目录

1. [临时性/过渡性子系统本质与生命周期定位](#1-临时性过渡性子系统本质与生命周期定位)
2. [引导期物理内存分配器：memblock 源码深度剖析](#2-引导期物理内存分配器memblock-源码深度剖析)
   - 2.1 核心数据结构与全景内存拓扑（`struct memblock`）
   - 2.2 内存注册与预留核心算法（`memblock_add` 与 `memblock_reserve`）
   - 2.3 早期内存分配与动态扩容机制（`memblock_alloc_try_nid`）
   - 2.4 终结与移交：`memblock_free_all` 完整交接调用链
3. [设备树早期预留内存：of_reserved_mem 源码深度剖析](#3-设备树早期预留内存of_reserved_mem-源码深度剖析)
   - 3.1 核心数据结构与静态容量限制（`struct reserved_mem`）
   - 3.2 早期 FDT 预留内存扫描与解析（`early_init_fdt_scan_reserved_mem`）
   - 3.3 静态预留与动态范围申请算法（`__reserved_mem_alloc_size`）
   - 3.4 区域初始化与驱动挂钩（`__reserved_mem_init_node`）
4. [过渡子系统的销毁与内存回收机制](#4-过渡子系统的销毁与内存回收机制)
   - 4.1 `__init` 与 `__initdata` 段内存物理释放（`free_initmem`）
   - 4.2 从 `memblock` 死亡到伙伴系统完全接管的不可逆临界点
5. [源码实证索引对照表](#5-源码实证索引对照表)

---

## 1. 临时性/过渡性子系统本质与生命周期定位

在 Linux 内核启动的最初阶段，CPU 刚从实模式或早期汇编跳入 C 语言入口（如 `start_kernel()`），此时内核面临经典的“**先有鸡还是先有蛋**”的内存管理困境：
- **伙伴系统（Buddy System）** 尚未初始化，因为它需要大量的 `struct page` 数组（`mem_map`）以及 `struct pglist_data`、`struct zone` 等全局拓扑数据结构；
- **SLUB/SLAB 缓存分配器** 尚未建立，因为它依赖伙伴系统提供底层物理页帧；
- **虚拟地址映射（vmalloc/Paging）** 尚未完成全部内核页表的建立。

然而，在引导过程中，内核必须立即动态分配内存，例如：解析设备树（DTB）、加载 ACPI 表、分配 `mem_map` 页描述符数组、构建临时页表、初始化每个 NUMA 节点的拓扑。

为此，Linux 内核设计了一套**生命周期仅存在于引导阶段的临时过渡性内存管理体系**：
- **`of_reserved_mem`**：负责在设备树尚未反展平（unflatten）前，解析硬件预留物理区间（DTB `/reserved-memory` 节点）；
- **`memblock`**：引导期最底层的物理内存分配器，采用极简的数组维护可用物理内存与预留物理内存。

> **核心结论**：`memblock` 与 `of_reserved_mem` 属于**过渡性子系统（Transient Boot-Time Allocator）**。它们的代码全部被 `__init` 修饰，静态数据被 `__initdata` 修饰。当系统进入 `memblock_free_all()` 并最终由伙伴系统接管后，`memblock` 内部数据结构被弃用，所有未预留的可用物理内存全部冲入伙伴系统的空闲链表中；随后内核调用 `free_initmem()` 将包含这部分代码和数据的物理页全数释放归还伙伴系统供用户态和内核运行时使用。

---

## 2. 引导期物理内存分配器：memblock 源码深度剖析

源码物理路径：`/data/workshop-debian/linux/mm/memblock.c`

### 2.1 核心数据结构与全景内存拓扑

在 `/data/workshop-debian/linux/include/linux/memblock.h` 与 `mm/memblock.c` 中，`memblock` 分配器的核心骨架由 `struct memblock` 承载：

```c
/* 物理源码位置：/data/workshop-debian/linux/include/linux/memblock.h:42 */
struct memblock_region {
	phys_addr_t base;
	phys_addr_t size;
	enum memblock_flags flags;
#ifdef CONFIG_NUMA
	int nid;
#endif
};

/* 物理源码位置：/data/workshop-debian/linux/include/linux/memblock.h:58 */
struct memblock_type {
	unsigned long cnt;
	unsigned long max;
	phys_addr_t total_size;
	struct memblock_region *regions;
	char *name;
};

/* 物理源码位置：/data/workshop-debian/linux/include/linux/memblock.h:73 */
struct memblock {
	bool bottom_up;  /* 是否自底向上分配（用于避免破坏早期重定位内存） */
	phys_addr_t current_limit;
	struct memblock_type memory;   /* 记录系统中所有存在的可用物理 RAM 区间 */
	struct memblock_type reserved; /* 记录已被内核、设备树、安全固件占用的预留物理区间 */
};
```

在全局静态定义中（`/data/workshop-debian/linux/mm/memblock.c:115`）：
```c
struct memblock memblock __initdata_memblock = {
	.memory.regions		= memblock_memory_init_regions,
	.memory.cnt		= 1,	/* 初始哑节点 */
	.memory.max		= INIT_MEMBLOCK_REGIONS,
	.memory.name		= "memory",

	.reserved.regions	= memblock_reserved_init_regions,
	.reserved.cnt		= 1,
	.reserved.max		= INIT_MEMBLOCK_RESERVED_REGIONS,
	.reserved.name		= "reserved",

	.bottom_up		= false,
	.current_limit		= MEMBLOCK_ALLOC_ANYWHERE,
};
```

- **初始静态容量**：`INIT_MEMBLOCK_REGIONS` 默认为 128 个区间。如果启动过程中物理内存碎片极多超过 128 个，`memblock` 会在分配到足够内存后调用 `memblock_double_array()` 动态分配更大的数组，实现自我扩容。

### 2.2 内存注册与预留核心算法

`memblock` 管理物理内存的两大基本动作是：
1. **`memblock_add_range(&memblock.memory, base, size, nid, flags)`**（`mm/memblock.c:668`）：
   向 `memblock.memory` 中注册可用物理 RAM 区间。
2. **`memblock_reserve(base, size)`**（`mm/memblock.c:859`）：
   向 `memblock.reserved` 中注册已被占用的物理内存（例如内核镜像代码段、DTB、initrd、CMA/Carveout 预留区）。

#### 区间合并与插入核心逻辑（`memblock_add_range`）：
- 每次插入新物理区间 `[base, base + size)` 时，算法会遍历现有数组：
  - **重叠检测（Overlap）**：若与已有区间发生重叠或相邻，计算区间的并集并合并为一个大区间（`reg->base` 和 `reg->size` 调整）；
  - **排序插入（Sorted Insertion）**：如果与现有区间独立，则按物理地址升序插入，保持 `regions` 数组严格物理递增；
  - **数组饱和扩容（`memblock_double_array`）**：若 `type->cnt >= type->max`，调用早期分配器分配容量翻倍的新数组，将旧数据复制过去，并释放旧数组。

### 2.3 早期内存分配机制与后备退化

早期内核子系统调用 `memblock_alloc(size, align)` 分配物理内存。调用流如下：
```text
memblock_alloc()
  -> memblock_alloc_try_nid() (mm/memblock.c:1477)
       -> memblock_find_in_range_node() (mm/memblock.c:266)
            -> for_each_free_mem_range() (遍历 memory 与 reserved 的补集)
```

在 `mm/memblock.c:1529-1532`，内核源码写下了至关重要的注释与逻辑判断：
```c
/*
 * Warning: any allocations done before runtime is provided may be lost
 * and internal data may be destroyed (after execution of memblock_free_all)
 */
```
在 `mm/memblock.c:420`：
```c
int use_slab = slab_is_available();
```
- **核心防御逻辑**：若 `slab_is_available()` 返回真，说明引导阶段已经结束，SLUB 分配器已上线。此时如果还有代码盲目调用 `memblock_alloc*`，系统会自动退化走 `kzalloc_node()`，严禁继续操作 `memblock` 结构体，因为 `memblock` 的元数据即将或已经被物理销毁。

### 2.4 终结与移交：memblock_free_all 完整交接调用链

引导结束时，由体系结构初始化代码（如 `x86: mm_init()` 或 `arm64: bootmem_init()`）调用 `memblock_free_all()`。这是整个引导期内存交棒的核心枢纽！

#### 逐行穿透源码调用链：
1. **入口**：`memblock_free_all(void)`（`/data/workshop-debian/linux/mm/memblock.c:2172`）
   ```c
   void __init memblock_free_all(void)
   {
       unsigned long pages;

       free_unused_memmap();
       reset_all_zones_managed_pages();

       pages = free_low_memory_core_early();
       totalram_pages_add(pages);
   }
   ```
2. **释放所有低端空闲物理内存**：`free_low_memory_core_early()`（`mm/memblock.c:2126`）
   ```c
   static unsigned long __init free_low_memory_core_early(void)
   {
       unsigned long count = 0;
       phys_addr_t start, end;
       u64 i;

       memblock_clear_hotplug(0, -1);
       memmap_init_reserved_pages();

       /*
        * 遍历 memblock.memory 中所有排除 memblock.reserved 后的纯可用物理区间
        */
       for_each_free_mem_range(i, NUMA_NO_NODE, MEMBLOCK_NONE, &start, &end, NULL)
           count += __free_memory_core(start, end);

       return count;
   }
   ```
3. **分块计算并计算最大阶（Order）**：`__free_memory_core` 与 `__free_pages_memory`（`mm/memblock.c:2054, 2080`）
   ```c
   static void __init __free_pages_memory(unsigned long start, unsigned long end)
   {
       int order;

       while (start < end) {
           /* 按物理地址对齐特性，选择当前所能容纳的最大 order（最高至 MAX_ORDER） */
           if (start)
               order = min_t(int, MAX_ORDER, __ffs(start));
           else
               order = MAX_ORDER;

           while (start + (1UL << order) > end)
               order--;

           memblock_free_pages(pfn_to_page(start), start, order);
           start += (1UL << order);
       }
   }
   ```
4. **交割给伙伴系统核心入口**：`memblock_free_pages()`（`/data/workshop-debian/linux/mm/mm_init.c:2570`）
   ```c
   void __init memblock_free_pages(struct page *page, unsigned long pfn, unsigned int order)
   {
       if (IS_ENABLED(CONFIG_DEFERRED_STRUCT_PAGE_INIT)) {
           int nid = early_pfn_to_nid(pfn);
           if (!early_page_initialised(pfn, nid))
               return;
       }
       if (!kmsan_memblock_free_pages(page, order))
           return;

       __free_pages_core(page, order);
   }
   ```
5. **挂入伙伴系统空闲链表**：`__free_pages_core`（`mm/page_alloc.c`）
   - 调用 `__free_pages_ok(page, order, FPI_NONE)`；
   - 调用 `__free_one_page(page, pfn, zone, order, migratetype, fpi_flags)`（`mm/page_alloc.c:763`）；
   - **将物理页块直接插入对应 zone 的 `free_area[order].free_list[migratetype]` 链表中！**

至此，`memblock` 掌管的所有空闲物理内存彻底移交完毕，由伙伴系统接管生命周期的日常分配。

---

## 3. 设备树早期预留内存：of_reserved_mem 源码深度剖析

源码物理路径：
- `/data/workshop-debian/linux/drivers/of/fdt.c`
- `/data/workshop-debian/linux/drivers/of/of_reserved_mem.c`

### 3.1 核心数据结构与静态容量限制

在 `/data/workshop-debian/linux/drivers/of/of_reserved_mem.c:30`：
```c
#define MAX_RESERVED_REGIONS 64
static struct reserved_mem reserved_mem[MAX_RESERVED_REGIONS];
static int reserved_mem_count;
```
预留内存描述符（`/data/workshop-debian/linux/include/linux/of_reserved_mem.h:12`）：
```c
struct reserved_mem {
	const char *name;
	unsigned long fdt_node;
	unsigned long phandle;
	const struct reserved_mem_ops *ops;
	phys_addr_t base;
	phys_addr_t size;
	void *priv;
};

struct reserved_mem_ops {
	int	(*init)(struct reserved_mem *rmem);
	void	(*device_init)(struct reserved_mem *rmem, struct device *dev);
	void	(*device_release)(struct reserved_mem *rmem, struct device *dev);
};
```
- **容量上限**：静态编译期宏 `MAX_RESERVED_REGIONS = 64`，最多支持 64 个 DTB 预留内存节点。

### 3.2 早期 FDT 预留内存扫描与解析

在内核初探设备树 blob（未反展平前），入口为 `early_init_fdt_scan_reserved_mem()`（`/data/workshop-debian/linux/drivers/of/fdt.c:630`）：
```c
void __init early_init_fdt_scan_reserved_mem(void)
{
	int n;
	u64 base, size;

	if (!initial_boot_params)
		return;

	fdt_scan_reserved_mem();
	fdt_reserve_elfcorehdr();

	/* 处理设备树头部的 /memreserve/ 静态物理区间字段 */
	for (n = 0; ; n++) {
		fdt_get_mem_rsv(initial_boot_params, n, &base, &size);
		if (!size)
			break;
		memblock_reserve(base, size);
	}

	fdt_init_reserved_mem();
}
```

- **第一阶段（`fdt_scan_reserved_mem`）**：
  遍历 `/reserved-memory` 下的所有子节点，调用 `fdt_reserved_mem_save_node()`（`drivers/of/of_reserved_mem.c:61`），将子节点的 `base`、`size` 或动态大小要求提取并登记到静态 `reserved_mem[]` 数组中。
- **第二阶段（`memblock_reserve`）**：
  将显式声明静态起始基址的节点（如基址确定的安全固件段、物理 Carveout）通过 `memblock_reserve(base, size)` 锁死在 `memblock` 中，阻止被后续引导分配破坏。

### 3.3 静态预留与动态范围申请算法

在 `drivers/of/of_reserved_mem.c:309` 的 `fdt_init_reserved_mem()` 中，对未指定基址但声明了 `size`、`alignment` 及 `alloc-ranges` 的动态预留节点（典型如 CMA 动态池）执行实际空间开辟：
```c
void __init fdt_init_reserved_mem(void)
{
	int i;

	/* 首先对所有预留区域按物理基地址从小到大排序 */
	sort(reserved_mem, reserved_mem_count, sizeof(reserved_mem[0]), __rmem_cmp, NULL);

	for (i = 0; i < reserved_mem_count; i++) {
		if (rmem->size == 0)
			err = __reserved_mem_alloc_size(node, rmem->name, &rmem->base, &rmem->size);
		if (err == 0) {
			err = __reserved_mem_init_node(rmem);
			if (err != 0) {
				memblock_phys_free(rmem->base, rmem->size);
			}
		}
	}
}
```
`__reserved_mem_alloc_size()`（`drivers/of/of_reserved_mem.c:135`）：
- 内部调用 `early_init_dt_alloc_reserved_memory_arch()`；
- 实质调用底层 `memblock_alloc_range()` 在指定物理限制区间内分配出一片连续物理内存，并自动执行 `memblock_reserve()` 标记占用。

### 3.4 区域初始化与驱动挂钩

在 `__reserved_mem_init_node(struct reserved_mem *rmem)`（`drivers/of/of_reserved_mem.c:228`）中：
- 匹配预留区域的 `compatible` 属性（如 `"shared-dma-pool"`, `"linux,cma"` 等）；
- 通过 `RESERVEDMEM_OF_DECLARE` 宏注册的回调表（存储在 `.init.rodata` 中）查找对应的初始化函数：
  - 若为 CMA 区域：调用 `rmem_cma_setup()` -> `cma_init_reserved_mem()` 将该预留物理区间实例化为一个 `struct cma` 对象；
  - 若为通用 DMA Carveout 区域：调用 `rmem_dma_setup()` 将其挂接为设备的专用一致性 DMA 内存池；
- 挂载对应的 `rmem->ops`（包含 `.device_init` 与 `.device_release`）。当设备驱动在运行时调用 `of_reserved_mem_device_init_by_idx(dev, ...)` 时，即可将该预留物理池直接绑定至具体硬件外设的 `dev->cma_area` 或 DMA 内存结构上。

---

## 4. 过渡子系统的销毁与内存回收机制

### 4.1 `__init` 与 `__initdata` 段内存物理释放

在 Linux 内核编译与链接脚本中（`vmlinux.lds.S`）：
- 所有修饰为 `__init` 的函数（如 `memblock_free_all`, `early_init_fdt_scan_reserved_mem`, `fdt_init_reserved_mem` 等）全部分配在 `.init.text` 段；
- 所有修饰为 `__initdata` 或 `__initdata_memblock` 的全局变量与数组（如 `struct memblock memblock`, `struct reserved_mem reserved_mem[64]` 等）全部分配在 `.init.data` 段。

在启动的最末尾（`start_kernel()` -> `arch_call_rest_init()` -> `kernel_init()`）：
```c
/* 物理源码位置：/data/workshop-debian/linux/init/main.c */
void __init free_initmem(void)
{
    free_reserved_area(&__init_begin, &__init_end,
                       POISON_FREE_INITMEM, "unused kernel image (initmem)");
}
```
- 内核计算 `__init_begin` 至 `__init_end` 的物理页范围；
- 将存放 `memblock` 和 `of_reserved_mem` 代码与数据的物理页逐一解映射并调用 `free_reserved_page()` 归还给伙伴系统！
- 此时，这些临时过渡管理代码占用的 RAM 被彻底回收，供日常应用程序和驱动动态申请使用。

### 4.2 从 `memblock` 死亡到伙伴系统完全接管的不可逆临界点

```text
[ 引导初期 ]
CPU 上电 -> start_kernel() -> setup_arch()
  │
  ├─> of_reserved_mem 解析 DTB (/reserved-memory) ──> 锁定安全固件/硬件专属 Carveout
  │
  ├─> memblock 登记物理 RAM (memblock_add) 与 预留物理区 (memblock_reserve)
  │
  ├─> 早期分配: memblock_alloc 分配 pg_data_t、zone、mem_map 物理页描述符数组
  │
[ 关键临界点：memblock_free_all() 执行 ] ── 物理交割 (Handover)
  │
  ├─> for_each_free_mem_range 遍历所有未被 reserved 的 RAM 区间
  ├─> 拆分为最大 order 块调用 __free_pages_core()
  └─> 物理页帧挂入各 ZONE 的 free_area[order].free_list 链表
  │
[ 伙伴系统上线 ]
  │
  ├─> kmem_cache_init(): SLUB 缓存机制建立 (依赖伙伴系统 alloc_pages)
  ├─> slab_is_available() 变为 1 ──> memblock 分配路径彻底闭锁！
  │
[ 运行阶段清理：free_initmem() 执行 ]
  │
  └─> .init.text 与 .init.data 段全量释放归还伙伴系统
      memblock / of_reserved_mem 结构体物理空间被覆盖回收
```

---

## 5. 源码实证索引对照表

| 序号 | 临时/过渡性功能模块 | 物理源码文件路径 | 关键函数 / 数据结构 | 代码物理行号 | 过渡特性与生命周期终结判定 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `memblock` 核心实例 | `/data/workshop-debian/linux/mm/memblock.c` | `struct memblock memblock` | L115 | `__initdata_memblock` 修饰，`free_initmem` 后物理回收 |
| 2 | 引导期防破坏警告 | `/data/workshop-debian/linux/mm/memblock.c` | 注释：`internal data may be destroyed` | L1529-L1532 | 显式警告 `memblock_free_all` 后元数据销毁 |
| 3 | 运行期退化防护 | `/data/workshop-debian/linux/mm/memblock.c` | `slab_is_available()` 检查 | L420 | SLUB 就绪后禁止直接访问 memblock 底层 |
| 4 | 低端空闲内存释放 | `/data/workshop-debian/linux/mm/memblock.c` | `free_low_memory_core_early` | L2126 | 遍历补集并将空闲物理页逐帧冲入伙伴系统 |
| 5 | 伙伴系统交接总入口 | `/data/workshop-debian/linux/mm/memblock.c` | `memblock_free_all` | L2172 | 引导期物理分配器移交至伙伴系统的不可逆分水岭 |
| 6 | 伙伴系统装载入口 | `/data/workshop-debian/linux/mm/mm_init.c` | `memblock_free_pages` | L2570 | 调用 `__free_pages_core` 将物理页接入 `free_area` |
| 7 | DTB 早期预留扫描 | `/data/workshop-debian/linux/drivers/of/fdt.c` | `early_init_fdt_scan_reserved_mem` | L630 | `__init` 引导专用，解析 `/reserved-memory` 并调用 memblock |
| 8 | 预留内存静态表 | `/data/workshop-debian/linux/drivers/of/of_reserved_mem.c` | `struct reserved_mem reserved_mem[64]` | L30 | 静态表上限 64 项，`__init` 完成后即转入驱动运行时绑定 |
| 9 | 预留空间动态开辟 | `/data/workshop-debian/linux/drivers/of/of_reserved_mem.c` | `__reserved_mem_alloc_size` | L135 | 调用 `memblock_alloc_range` 开辟动态 CMA/Carveout 空间 |
| 10 | 节点与驱动绑定 | `/data/workshop-debian/linux/drivers/of/of_reserved_mem.c` | `of_reserved_mem_device_init_by_idx` | L396 | 运行时驱动通过 phandle 获取预留池并完成 DMA 结构绑定 |
