# Linux 内核 DMA-BUF Heap 与 Intchains Carveout Heap 深度架构与源码解析报告

> **报告版本**：v1.0-Release (2026-11-09)  
> **源码归属**：  
> - 内核驱动：`/data/workshop-debian/linux/drivers/dma-buf/heaps/carveout_heap.c`、`dma-heap.c`（仓库：`ssh://git@gitlab.intchains.in:9002/dev/taco/linux-6.10.git`，分支：`dev`）  
> - 用户态库：`/data/workshop-debian/packages/libdmabufheap/`（仓库：`ssh://git@gitlab.intchains.in:9002/dev/taco/libdmabufheap.git`，分支：`dev`）  
> **可视化图表交付**：  
> - 高分辨率架构图：`/home/ubuntu/ai-group-chat/workspace/dma_heap_architecture.png`  
> - 交互式架构网页：`/home/ubuntu/ai-group-chat/workspace/dma_heap_architecture.html`  

---

## 📌 一、系统概述与本质机理：为什么是 DMA-BUF Heap？

在多媒体、视频编解码（VPU）、神经网络推理（NPU）以及图形渲染（GPU/VO）等重载场景中，海量像素与张量数据若通过 CPU `memcpy` 在用户空间与内核空间之间反复搬运，将带来致命的 CPU 占用与内存带宽瓶颈。

### 1.1 从 Android ION 到 Linux 通用 DMA-BUF Heap 的演进
- **传统 ION 的局限**：长期停留在 Linux 内核 staging 目录，缺乏跨架构统一规范，依赖私有 ioctl，各厂商驱动割裂碎片化。
- **DMA-BUF Heap 的规范化**：自 Linux 5.6 起被正式合并入内核主线（`drivers/dma-buf/dma-heap.c`），统一抽象为 `/dev/dma_heap/<name>` 字符设备，通过标准统一的 `DMA_HEAP_IOCTL_ALLOC` ioctl 分配缓冲区，并向用户空间返回标准的 `dmabuf_fd`。

### 1.2 Intchains Carveout Heap 的核心使命
在通用 Linux 内核的 `system_heap`（伙伴系统散页）与 `cma_heap`（连续内存分配器）之外，Intchains 自主研发了 **`carveout_heap`**：
1. **预留专用物理内存（Reserved Memory）**：在系统启动之初通过 DeviceTree 静态划分连续物理内存段，完全规避操作系统长期运行产生的内存碎片问题；
2. **极速与确定性**：基于内核 `gen_pool` 内存池进行纳秒级极速分配与释放，具备确定性内存访问延迟与最大硬件总线吞吐；
3. **跨进程物理反查（FastDDS Zero-Copy）**：通过内核 `/dev/carveout-lookup` 字符设备与全局 `xarray` 映射，支持通过物理地址直接反查并导出新 `dmabuf_fd`，实现多进程间真正的零拷贝数据分发；
4. **RISC-V 缓存一致性防护**：严格保持跨进程视图的 `cacheable` 属性一致，彻底杜绝 RISC-V 架构下因内存属性失配引发的 `atomic` / `futex` 指令硬件异常。

---

## 🏛️ 二、端到端系统架构图（Mermaid & 模块分层）

```mermaid
flowchart TD
    subgraph UserSpace["用户空间 User Space (libdmabufheap & Apps)"]
        App["业务应用 / 中间件\n(taco-pipeline / FastDDS / AI 推理)"]
        BA["BufferAllocator (C++ / C Wrapper)\nAlloc() / CpuSync / LookupByPhys()"]
        Nodes["字符设备节点 VFS\n/dev/dma_heap/carveout-heap\n/dev/carveout-lookup"]
        App --> BA
        BA --> Nodes
    end

    subgraph KernelCore["内核通用调度层 (drivers/dma-buf/dma-heap.c)"]
        cdev["cdev 字符设备调度\ndma_heap_open() / dma_heap_ioctl()"]
        AllocDist["分配分发中心\ndma_heap_buffer_alloc_internal()"]
        HeapList["全局 Heap 链表\ndma_heap_minors xarray"]
        Nodes -->|ioctl: DMA_HEAP_IOCTL_ALLOC| cdev
        cdev --> AllocDist
        HeapList -.-> AllocDist
    end

    subgraph CarveoutDriver["Intchains 核心驱动 (drivers/dma-buf/heaps/carveout_heap.c)"]
        Backing["连续物理块 (Backing)\ngen_pool_alloc(size) -> paddr\nkref 引用计数 + dma_resv 预留锁"]
        View["视图导出与切片 (View)\ncarveout_heap_export_view()\noffset 偏移视图 / Sub-FD 子切片"]
        PhysMap["全局物理反查映射 (Phys Map)\nDEFINE_XARRAY(carveout_phys_map)\n/dev/carveout-lookup ioctl"]
        AllocDist -->|heap->ops->allocate()| Backing
        Backing --> View
        Backing --> PhysMap
    end

    subgraph Hardware["物理硬件与内存层 (DTS & Hardware Masters)"]
        ReservedDTS["DeviceTree 保留内存池\n/reserved-memory (compatible='carved-out')"]
        HWMasters["硬件 IP DMA 引擎直冲 (Zero-Copy)\nVPU 编解码 / NPU 加速 / PPU 后处理 / VO 显示"]
        ReservedDTS -->|物理内存连续映射| Backing
        View -->|物理基址 paddr 直达总线| HWMasters
    end

    classDef blue fill:#1e3a8a,stroke:#60a5fa,color:#fff;
    classDef teal fill:#0f766e,stroke:#2dd4bf,color:#fff;
    classDef purple fill:#3b0764,stroke:#a78bfa,color:#fff;
    classDef green fill:#064e3b,stroke:#34d399,color:#fff;

    class App,Nodes blue;
    class BA teal;
    class cdev,AllocDist,HeapList blue;
    class Backing,View,PhysMap purple;
    class ReservedDTS,HWMasters green;
```

---

## 🔍 三、内核代码核心数据结构逐行剖析

### 3.1 物理块基底：`struct carveout_heap_backing`
```c
struct carveout_heap_backing {
	struct kref refcount;           // 物理块全局引用计数，多视图/跨进程共享时保活
	struct carveout_heap_priv *heap;// 所属 heap 私有上下文，持有 gen_pool
	struct dma_resv resv;           // DMA-BUF reservation 锁对象，协调并发 fence 同步
	phys_addr_t paddr;              // 核心！物理内存起始绝对地址（连续无碎片）
	size_t size;                    // 物理内存总长度（字节，按页对齐）
	bool cacheable;                 // 缓存属性：true 为普通带缓存，false 为 writecombine/uncached
};
```
• **生命周期控制**：`backing` 是底层物理内存的唯一代表。只要有任何一个 `dma_buf` 视图或跨进程订阅者持有它的引用，`refcount > 0`，物理内存就绝对不会被回收；当最后一个视图 close 后，`carveout_heap_backing_release` 自动将其释放回 `gen_pool`。

### 3.2 视图切片与导出结构：`struct carveout_heap_view`
```c
struct carveout_heap_view {
	struct mutex lock;              // 视图操作锁
	struct list_head attachments;   // 挂接在此视图上的所有硬件设备列表
	struct carveout_heap_backing *backing; // 指向底层真实物理块
	struct dma_heap *heap;          // 所属 dma_heap
	struct dma_buf *parent;         // 若为子切片 (Sub-FD)，持有父 dma_buf 引用以保活
	size_t offset;                  // 在 backing 中的字节偏移量（支持非零偏移）
	size_t size;                    // 本视图的有效长度
	struct page **pages;            // 延迟分配 (Lazy) 的页指针数组，用于 CPU vmap
	pgoff_t pagecount;              // 视图总页数
	void *vaddr;                    // 内核虚拟地址映射缓存 (vmap)
	unsigned int vmap_cnt;          // vmap 引用计数，避免重复映射
	bool cacheable;                 // 视图缓存属性，继承自 backing
};
```
• **视图解耦特性**：一个物理连续的 `backing` 可以被导出为多个独立的 `view`。例如在图像处理中，同一个 32MB 的大缓冲区，可以通过 `offset` 分割为 Y 平面视图、UV 平面视图与元数据视图。

---

## ⚡ 四、内核核心函数执行链路全穿透

### 4.1 驱动初始化与设备树探针：`carveout_heap_init` & `carveout_heap_setup`
1. **DTS 节点匹配**：遍历设备树 `/reserved-memory` 下所有 `compatible = "carved-out"` 的保留内存节点；
2. **内存池创建**：调用 `gen_pool_create(PAGE_SHIFT, NUMA_NO_NODE)`，并使用 `gen_pool_add(pool, rmem->base, rmem->size, ...)` 将保留内存基址注入通用池；
3. **注册字符设备**：
   - 基础堆：`dma_heap_add(&exp_info)` 注册 `/dev/dma_heap/<heap_name>`；
   - 缓存堆：若未声明 `no-cacheable-heap`，自动额外注册 `/dev/dma_heap/<heap_name>-cacheable`；
4. **反查设备注册**：通过 `misc_register(&carveout_lookup_dev)` 创建特殊的 `/dev/carveout-lookup` 字符设备（权限 `0600`，root 独占）。

### 4.2 内存分配核心：`carveout_heap_allocate`
用户发起 `DMA_HEAP_IOCTL_ALLOC` 后，内核调用链路如下：
```text
dma_heap_ioctl() 
 └── dma_heap_ioctl_allocate()
      └── dma_heap_buffer_alloc_internal()
           └── heap->ops->allocate() (carveout_heap_allocate)
                └── carveout_heap_do_allocate()
                     ├── carveout_heap_backing_alloc()
                     │    ├── gen_pool_alloc(heap->pool, size) -> 获得物理连续 paddr
                     │    ├── kref_init(&backing->refcount)
                     │    └── carveout_heap_phys_map_add(backing) -> 注册进全局 xarray
                     └── carveout_heap_export_view()
                          ├── dma_buf_export(&exp_info) -> 创建系统通用 struct dma_buf*
                          └── dma_buf_fd() -> 转化为用户态 fd 并返回
```

### 4.3 跨进程物理反查黑科技：`carveout_lookup_ioctl`
针对 FastDDS 等中间件的跨进程超低延迟通信，Intchains 实现了一套精妙的按物理地址反查机制：
1. **发布端操作**：
   - 使用 `BufferAllocator::Alloc` 分配缓冲区，获取虚拟指针；
   - 调用 `LookupPhysByPtr` 解析 `/proc/self/pagemap`，得到该缓冲区的物理基地址 `phys`；
   - 将 `{phys, size}` 发送到跨进程共享环形队列中。
2. **订阅端反查与内核执行**：
   - 订阅者打开 `/dev/carveout-lookup`，发起 `ioctl(CARVEOUT_HEAP_IOCTL_LOOKUP_BY_PHYS, &data)`；
   - 内核在 `carveout_phys_map` 中快速定位包含该物理范围的 `backing`；
   - 调用 `kref_get(&backing->refcount)`，安全锁定物理块；
   - 关键细节：自动继承原始 `backing->cacheable` 属性，**严防 RISC-V 平台跨进程原子操作指令硬件故障（Fault）**；
   - 计算偏移 `offset = data.phys - backing->paddr`，导出新 `dma_buf` 视图，返回新 `fd` 给订阅者！两个进程各自持有独立 fd，但共享同一块物理内存！

### 4.4 缓冲区子切片机制：`carveout_heap_create_subfds`
支持将一个父级大缓冲区快速细化为多个子描述符（如应对多平面视频帧）：
- 检查 `offset` 与 `len` 必须满足 `PAGE_SIZE` 页对齐且不越界；
- 为每个子切片调用 `carveout_heap_export_view`，并将 `parent` 指向父级 `dma_buf`，调用 `get_dma_buf(parent)`；
- 保证只要有任何一个子切片在使用，父级大缓冲区就不会被误释放。

### 4.5 CPU 与硬件访问的一致性保障：`begin_cpu_access` / `end_cpu_access`
在开启 `cacheable` 的堆中，CPU 读写会经过 L1/L2 缓存，而硬件 IP（如 VPU DMA）直接读取物理内存：
- **CPU 写入前**：用户态无需刷新缓存；
- **CPU 写入后、硬件 DMA 读取前**：用户态调用 `CpuSyncEnd(fd, kSyncWrite)`，驱动触发 `arch_sync_dma_for_device`，强制将 CPU 脏缓存（Dirty Cache）刷回 DDR 物理内存；
- **硬件 DMA 写入后、CPU 读取前**：用户态调用 `CpuSyncStart(fd, kSyncRead)`，驱动触发 `arch_sync_dma_for_cpu`，使 CPU 缓存行失效（Invalidate），强制从 DDR 重新加载硬件写入的最新数据。

---

## 💻 五、实战使用指南：应用层典型场景代码示例

### 场景一：常规单进程编解码/AI 分配与 CPU 同步
```cpp
#include <BufferAllocator/BufferAllocator.h>
#include <sys/mman.h>
#include <unistd.h>

void RunVpuPipeline() {
    BufferAllocator allocator;
    
    // 1. 从专用 carveout-heap 分配 4MB 连续缓冲区
    size_t buf_size = 4 * 1024 * 1024;
    int dmabuf_fd = allocator.Alloc("carveout-heap-cacheable", buf_size);
    if (dmabuf_fd < 0) return;
    
    // 2. 映射到用户虚拟地址
    void* ptr = mmap(NULL, buf_size, PROT_READ | PROT_WRITE, MAP_SHARED, dmabuf_fd, 0);
    
    // 3. CPU 写入数据前同步
    allocator.CpuSyncStart(dmabuf_fd, kSyncWrite);
    memset(ptr, 0x5A, buf_size); // 模拟写入视频帧数据
    allocator.CpuSyncEnd(dmabuf_fd, kSyncWrite); // 刷回 Cache 到物理内存
    
    // 4. 将 dmabuf_fd 传递给 VPU 硬件驱动 (如 libdec24/tacomediacodec)
    // 硬件 IP 直接提取物理连续地址，零拷贝启动 DMA 硬件编解码！
    
    // 5. 使用完毕后释放
    munmap(ptr, buf_size);
    close(dmabuf_fd);
}
```

### 场景二：FastDDS 跨进程共享内存零拷贝传递
```cpp
// ==================== 发布进程 (Publisher) ====================
BufferAllocator pub_allocator;
int pub_fd = pub_allocator.Alloc("carveout-heap-cacheable", 1024 * 1024);
void* pub_ptr = mmap(NULL, 1024 * 1024, PROT_READ | PROT_WRITE, MAP_SHARED, pub_fd, 0);

// 解析物理地址
uint64_t phys_addr = 0;
pub_allocator.LookupPhysByPtr(pub_ptr, &phys_addr);

// 通过 FastDDS 环形队列将结构体 {phys_addr, 1024*1024} 通告给订阅者...

// ==================== 订阅进程 (Subscriber) ====================
BufferAllocator sub_allocator;
uint64_t target_phys = received_phys_addr; // 接收到的物理地址
uint64_t target_len = 1024 * 1024;

// 订阅者直接通过物理地址反查获取本进程独立的 dmabuf fd！
int sub_fd = sub_allocator.LookupByPhys(target_phys, &target_len);
if (sub_fd >= 0) {
    void* sub_ptr = mmap(NULL, target_len, PROT_READ, MAP_SHARED, sub_fd, 0);
    // 零拷贝直读物理内存！
    munmap(sub_ptr, target_len);
    close(sub_fd);
}
```

---

## 📊 六、全景图表交付物与查看方式

为充分践行“能用图表示的就不要文字，图要跟代码完全对应得上”的要求，本报告同步交付两份高品质可视化资产：

1. **高分辨率架构图（PNG 格式）**：
   - 文件路径：`/home/ubuntu/ai-group-chat/workspace/dma_heap_architecture.png`
   - 特点：采用专业暗黑主题设计，清晰展示应用层、VFS、dma-heap 核心、Carveout 驱动与底层硬件之间的物理流动。
2. **交互式全景系统架构（HTML/SVG 格式）**：
   - 文件路径：`/home/ubuntu/ai-group-chat/workspace/dma_heap_architecture.html`
   - 特点：采用业界最新 Architecture Diagram Skill 设计，内置四个独立交互式 Tab 视图：
     - ① 整体分层系统架构视图；
     - ② 内存分配全链路时序视图；
     - ③ FastDDS 跨进程物理反查数据流视图；
     - ④ 缓冲区切片 Sub-FD 层次视图。
