// =====================================================================
// VERBATIM LINUX KERNEL + BSP + USERSPACE STRUCT DATABASE
// Every struct & field read 1:1 from local files in /home/ubuntu/intchains/test/
// Shared by Tab 4 (VFS x cdev_map drill-down) and Tab 5 (Important Structs 3D Tab)
// =====================================================================
window.PROJECT_STRUCT_CATEGORIES = [
  {
    "id": "all",
    "label": "全部重要结构体"
  },
  {
    "id": "dma_heap",
    "label": "DMA-Heap 框架 & UAPI"
  },
  {
    "id": "heaps",
    "label": "Carveout / System / CMA 堆"
  },
  {
    "id": "dma_buf",
    "label": "DMA-BUF 共享 & Fence"
  },
  {
    "id": "vfs",
    "label": "VFS × devtmpfs"
  },
  {
    "id": "chardev",
    "label": "cdev_map 字符设备"
  },
  {
    "id": "prim",
    "label": "基础原语 (kref/list/resv/sg)"
  }
];

window.PROJECT_STRUCT_DB = {
  "vm_area_struct": {
    "name": "struct vm_area_struct (进程虚拟地址区间 VMA · 全量, 含 CONFIG 条件字段)",
    "loc": "include/linux/mm_types.h:565-660",
    "role": "mmap 时创建的进程虚拟地址区间描述符；缺页时 vm_fault 用它查 vm_ops->fault 填充物理页",
    "fields": [
      {
        "type": "union { struct { unsigned long vm_start; unsigned long vm_end; }; #ifdef CONFIG_PER_VMA_LOCK struct rcu_head vm_rcu; #endif }",
        "name": "union{vm_start,vm_end,vm_rcu}",
        "val": "匿名 union：vm_start / vm_end 与 vm_rcu 共享存储（vm_rcu 仅 CONFIG_PER_VMA_LOCK 时存在）",
        "decl": "union { struct { unsigned long vm_start; unsigned long vm_end; }; #ifdef CONFIG_PER_VMA_LOCK struct rcu_head vm_rcu; #endif }"
      },
      {
        "type": "struct mm_struct *",
        "name": "vm_mm",
        "val": "所属进程地址空间",
        "decl": "struct mm_struct *vm_mm"
      },
      {
        "type": "pgprot_t",
        "name": "vm_page_prot",
        "val": "cacheable(vm_get_page_prot)",
        "decl": "pgprot_t vm_page_prot"
      },
      {
        "type": "union { const vm_flags_t vm_flags; vm_flags_t __private __vm_flags; }",
        "name": "union{vm_flags,__vm_flags}",
        "val": "匿名 union：vm_flags 只读视图 / __vm_flags 私有可写视图",
        "decl": "union { const vm_flags_t vm_flags; vm_flags_t __private __vm_flags; } union{vm_flags,__vm_flags}"
      },
      {
        "type": "int",
        "name": "vm_lock_seq",
        "val": "#ifdef CONFIG_PER_VMA_LOCK",
        "decl": "int vm_lock_seq"
      },
      {
        "type": "struct vma_lock *",
        "name": "vm_lock",
        "val": "#ifdef CONFIG_PER_VMA_LOCK",
        "decl": "struct vma_lock *vm_lock"
      },
      {
        "type": "bool",
        "name": "detached",
        "val": "#ifdef CONFIG_PER_VMA_LOCK",
        "decl": "bool detached"
      },
      {
        "type": "struct { struct rb_node rb; unsigned long rb_subtree_last; }",
        "name": "shared",
        "val": "i_mmap 区间树节点",
        "decl": "struct { struct rb_node rb; unsigned long rb_subtree_last; } shared"
      },
      {
        "type": "struct list_head",
        "name": "anon_vma_chain",
        "val": "anon_vma 链",
        "decl": "struct list_head anon_vma_chain"
      },
      {
        "type": "struct anon_vma *",
        "name": "anon_vma",
        "val": "反向映射",
        "decl": "struct anon_vma *anon_vma"
      },
      {
        "type": "const struct vm_operations_struct *",
        "name": "vm_ops",
        "val": "&carveout_heap_vm_ops (.fault)",
        "decl": "const struct vm_operations_struct *vm_ops"
      },
      {
        "type": "unsigned long",
        "name": "vm_pgoff",
        "val": "0",
        "decl": "unsigned long vm_pgoff"
      },
      {
        "type": "struct file *",
        "name": "vm_file",
        "val": "file#2 (anon_inode:dmabuf)",
        "decl": "struct file *vm_file"
      },
      {
        "type": "void *",
        "name": "vm_private_data",
        "val": "struct carveout_heap_view *view",
        "decl": "void *vm_private_data"
      },
      {
        "type": "struct anon_vma_name *",
        "name": "anon_name",
        "val": "#ifdef CONFIG_ANON_VMA_NAME",
        "decl": "struct anon_vma_name *anon_name"
      },
      {
        "type": "atomic_long_t",
        "name": "swap_readahead_info",
        "val": "#ifdef CONFIG_SWAP",
        "decl": "atomic_long_t swap_readahead_info"
      },
      {
        "type": "struct vm_region *",
        "name": "vm_region",
        "val": "#ifndef CONFIG_MMU",
        "decl": "struct vm_region *vm_region"
      },
      {
        "type": "struct mempolicy *",
        "name": "vm_policy",
        "val": "#ifdef CONFIG_NUMA",
        "decl": "struct mempolicy *vm_policy"
      },
      {
        "type": "struct vma_numab_state *",
        "name": "numab_state",
        "val": "#ifdef CONFIG_NUMA_BALANCING",
        "decl": "struct vma_numab_state *numab_state"
      },
      {
        "type": "struct vm_userfaultfd_ctx",
        "name": "vm_userfaultfd_ctx",
        "val": "userfaultfd 上下文",
        "decl": "struct vm_userfaultfd_ctx vm_userfaultfd_ctx"
      }
    ]
  },
  "dma_heap": {
    "cat": "dma_heap",
    "name": "struct dma_heap (dma-heap 框架核心实例 · 全8成员)",
    "loc": "linux/drivers/dma-buf/dma-heap.c:41-50",
    "role": "每个 /dev/dma_heap/<name> 设备节点的核心抽象：同时持有一级分配接口 ops、字符设备实体 heap_cdev、全局链表节点 list 与 devtmpfs 设备对象 heap_dev。",
    "fields": [
      {
        "type": "const char *",
        "name": "name",
        "key": true,
        "val": "\"carveout-heap\" / \"carveout-heap-cacheable\" / \"system\" / \"linux,cma\"",
        "decl": "const char *name"
      },
      {
        "type": "const struct dma_heap_ops *",
        "name": "ops",
        "key": true,
        "sub": "dma_heap_ops",
        "subLbl": "▸ 展开 dma_heap_ops",
        "val": "★ &carveout_heap_ops / &system_heap_ops / &cma_heap_ops",
        "decl": "const struct dma_heap_ops *ops"
      },
      {
        "type": "void *",
        "name": "priv",
        "key": false,
        "sub": "carveout_heap_priv",
        "subLbl": "▸ 展开 carveout_heap_priv",
        "val": "导出方私有上下文 (如 struct carveout_heap_priv * / struct cma_heap *)",
        "decl": "void *priv"
      },
      {
        "type": "dev_t",
        "name": "heap_devt",
        "key": true,
        "val": "MKDEV(MAJOR(dma_heap_devt), minor) —— 主号由 alloc_chrdev_region 运行时分配（示意 250），次号由 xa_alloc 发号",
        "decl": "dev_t heap_devt"
      },
      {
        "type": "struct list_head",
        "name": "list",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂入静态全局链表 LIST_HEAD(heap_list)",
        "decl": "struct list_head list"
      },
      {
        "type": "struct cdev",
        "name": "heap_cdev",
        "key": true,
        "sub": "cdev",
        "subLbl": "▸ 展开内嵌 struct cdev",
        "val": "★ 内嵌字符设备对象 (cdev_add 把它登记进 cdev_map->probes[MAJOR%255])",
        "decl": "struct cdev heap_cdev"
      },
      {
        "type": "struct kref",
        "name": "refcount",
        "key": false,
        "sub": "kref",
        "subLbl": "▸ 展开 struct kref",
        "val": "初始 1; dma_heap_find() 递增; 归 0 触发 dma_heap_release() 销毁节点",
        "decl": "struct kref refcount"
      },
      {
        "type": "struct device *",
        "name": "heap_dev",
        "key": true,
        "sub": "device",
        "subLbl": "▸ 展开 struct device",
        "val": "device_create(dma_heap_class, ...) 返回的设备节点实体 (驱动 devtmpfs 创建)",
        "decl": "struct device *heap_dev"
      }
    ]
  },
  "dma_heap_ops": {
    "cat": "dma_heap",
    "name": "struct dma_heap_ops (堆分配回调接口 · 全2成员)",
    "loc": "linux/include/linux/dma-heap.h:23-29",
    "role": "ioctl(DMA_HEAP_IOCTL_ALLOC) 最终调用的堆分配虚表，返回一个匿名 anon_inodefs 上的 struct dma_buf *。",
    "fields": [
      {
        "type": "struct dma_buf * (*allocate)( struct dma_heap *heap, unsigned long len, u32 fd_flags, u64 heap_flags)",
        "name": "allocate",
        "key": true,
        "val": "★ carveout_heap_allocate() / system_heap_allocate() / cma_heap_allocate()",
        "decl": "struct dma_buf * (*allocate)( struct dma_heap *heap, unsigned long len, u32 fd_flags, u64 heap_flags)"
      },
      {
        "type": "u64 (*total_size)( struct dma_heap *heap)",
        "name": "total_size",
        "key": false,
        "val": "BSP 扩展统计回调：返回该 heap 物理总字节大小",
        "decl": "u64 (*total_size)( struct dma_heap *heap)"
      }
    ]
  },
  "dma_heap_export_info": {
    "cat": "dma_heap",
    "name": "struct dma_heap_export_info (堆注册入参 · 全3成员)",
    "loc": "linux/include/linux/dma-heap.h:39-43",
    "role": "具体堆驱动（如 carveout_heap.c:614）传给框架函数 dma_heap_add() 的轻量描述包。",
    "fields": [
      {
        "type": "const char *",
        "name": "name",
        "key": true,
        "val": "\"carveout-heap\" / \"carveout-heap-cacheable\" (最终成为 /dev/dma_heap/<name>)",
        "decl": "const char *name"
      },
      {
        "type": "const struct dma_heap_ops *",
        "name": "ops",
        "key": true,
        "sub": "dma_heap_ops",
        "subLbl": "▸ 展开 dma_heap_ops",
        "val": "&carveout_heap_ops / &carveout_heap_cacheable_ops",
        "decl": "const struct dma_heap_ops *ops"
      },
      {
        "type": "void *",
        "name": "priv",
        "key": false,
        "sub": "carveout_heap_priv",
        "subLbl": "▸ 展开 carveout_heap_priv",
        "val": "heap->priv 初始私有指针",
        "decl": "void *priv"
      }
    ]
  },
  "dma_heap_allocation_data": {
    "cat": "dma_heap",
    "name": "struct dma_heap_allocation_data (用户态 UAPI ioctl 载荷 · 全4成员)",
    "loc": "linux/include/uapi/linux/dma-heap.h:35-40",
    "role": "用户态调 ioctl(heap_fd, DMA_HEAP_IOCTL_ALLOC, &data) 传入长度与标志，内核从此处回填新分配的 dmabuf fd。",
    "fields": [
      {
        "type": "__u64",
        "name": "len",
        "key": true,
        "val": "[in] 请求分配的字节数 (例: 4096 / 1920*1080*4)",
        "decl": "__u64 len"
      },
      {
        "type": "__u32",
        "name": "fd",
        "key": true,
        "val": "[out] 内核调用 dma_buf_fd() 后写入的新文件描述符 (例: fd=4)",
        "decl": "__u32 fd"
      },
      {
        "type": "__u32",
        "name": "fd_flags",
        "key": false,
        "val": "[in] O_CLOEXEC | O_ACCMODE (DMA_HEAP_VALID_FD_FLAGS)",
        "decl": "__u32 fd_flags"
      },
      {
        "type": "__u64",
        "name": "heap_flags",
        "key": false,
        "val": "[in] 保留扩展标志 (DMA_HEAP_VALID_HEAP_FLAGS = 0)",
        "decl": "__u64 heap_flags"
      }
    ]
  },
  "carveout_heap_priv": {
    "cat": "heaps",
    "name": "struct carveout_heap_priv (Carveout 物理保留堆控制块 · 全3成员)",
    "loc": "linux/drivers/dma-buf/heaps/carveout_heap.c:24-28",
    "role": "【BSP 定制】对应 DTS /reserved-memory 下兼容 \"carved-out\" 的物理内存池，同一块 gen_pool 服务 uncacheable 与 -cacheable 两个 /dev/dma_heap/* 节点。",
    "fields": [
      {
        "type": "struct dma_heap *",
        "name": "heap",
        "key": true,
        "sub": "dma_heap",
        "subLbl": "▸ 展开 struct dma_heap",
        "val": "指向关联的主 dma_heap 对象",
        "decl": "struct dma_heap *heap"
      },
      {
        "type": "struct gen_pool *",
        "name": "pool",
        "key": true,
        "sub": "gen_pool",
        "subLbl": "▸ 展开 struct gen_pool",
        "val": "DTS 保留物理段对应的 gen_alloc 通用位图内存池",
        "decl": "struct gen_pool *pool"
      },
      {
        "type": "struct list_head",
        "name": "list",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂入 carveout_heap.c 全局 static LIST_HEAD(carveout_heap_list)",
        "decl": "struct list_head list"
      }
    ]
  },
  "gen_pool": {
    "cat": "heaps",
    "name": "struct gen_pool (通用位图内存池管理体 · 全6成员)",
    "loc": "linux/include/linux/genalloc.h:58-67",
    "role": "【池级规则】gen_pool_create(order, nid) 创建独立管理体；单驱动可建多个 pool（例 cxgb4 c4iw_rdev_open 连建 pbl/rqt/ocqp 3池）。min_alloc_order 仅存于 gen_pool，同池全 chunk 共用，跨池可不同！",
    "fields": [
      {
        "type": "spinlock_t",
        "name": "lock",
        "key": false,
        "val": "保护 chunks 链表的自旋锁（运行期扩容 gen_pool_add 加锁）",
        "decl": "spinlock_t lock"
      },
      {
        "type": "struct list_head",
        "name": "chunks",
        "key": true,
        "sub": "gen_pool_chunk",
        "subLbl": "▸ 展开 gen_pool_chunk",
        "val": "可挂 0(create空池)/1(单块)/循环多块(cxgb4 chunk>>=1)/运行扩容(4M+2M)，同池 chunk 大小可不等！",
        "decl": "struct list_head chunks"
      },
      {
        "type": "int",
        "name": "min_alloc_order",
        "key": true,
        "val": "★ 仅 gen_pool 持有 (chunk无order)：同池全块共此粒度 (1<<order)，跨池可异 (8=256B/10=1K/12=4K)",
        "decl": "int min_alloc_order"
      },
      {
        "type": "genpool_algo_t",
        "name": "algo",
        "key": true,
        "val": "空位查找算法函数指针 (默认 gen_pool_first_fit)",
        "decl": "genpool_algo_t algo"
      },
      {
        "type": "void *",
        "name": "data",
        "key": false,
        "val": "算法私有附加参数 (first_fit 为 NULL)",
        "decl": "void *data"
      },
      {
        "type": "const char *",
        "name": "name",
        "key": false,
        "val": "内存池名称标识字符串",
        "decl": "const char *name"
      }
    ]
  },
  "gen_pool_chunk": {
    "cat": "heaps",
    "name": "struct gen_pool_chunk (位图封面与物理区段描述块 · 全7成员)",
    "loc": "linux/include/linux/genalloc.h:72-80",
    "role": "【块级规则】gen_pool_add_owner(..., size, ...) 按块分配，无 order 字段！各块独立持 start/end/avail；同池多 chunk 大小可不等（cxgb4 折半 2K+1K / mmu.c 4M+2M），均用 pool->min_alloc_order 算 bits[]。",
    "fields": [
      {
        "type": "struct list_head",
        "name": "next_chunk",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "通过 list_add_rcu 挂入 gen_pool->chunks (头插入链)",
        "decl": "struct list_head next_chunk"
      },
      {
        "type": "atomic_long_t",
        "name": "avail",
        "key": true,
        "val": "本 chunk 当前空闲字节数 (每块初始为各自的 size，可与其他 chunk 不等)",
        "decl": "atomic_long_t avail"
      },
      {
        "type": "phys_addr_t",
        "name": "phys_addr",
        "key": true,
        "val": "对应物理起始地址 (如 0x0000_0002_0000_1000 或硬件 SRAM 基址)",
        "decl": "phys_addr_t phys_addr"
      },
      {
        "type": "void *",
        "name": "owner",
        "key": false,
        "val": "chunk 归属私有上下文指针",
        "decl": "void *owner"
      },
      {
        "type": "unsigned long",
        "name": "start_addr",
        "key": true,
        "val": "本 chunk 管理起始地址 (chunk_size = end_addr - start_addr + 1)",
        "decl": "unsigned long start_addr"
      },
      {
        "type": "unsigned long",
        "name": "end_addr",
        "key": true,
        "val": "本 chunk 管理结束地址 (= start_addr + 独立size - 1，各块长度可不同)",
        "decl": "unsigned long end_addr"
      },
      {
        "type": "unsigned long",
        "name": "bits[]",
        "key": true,
        "val": "★ 弹性位图(无chunk级order)：nbits = size >> pool->min_alloc_order，0=空 1=占",
        "decl": "unsigned long bits[]"
      }
    ]
  },
  "c4iw_rdev": {
    "cat": "heaps",
    "name": "struct c4iw_rdev (Chelsio RDMA 多 gen_pool 总设备对象 · 全24成员)",
    "loc": "linux/drivers/infiniband/hw/cxgb4/iw_cxgb4.h:171-196",
    "role": "【Linux 真驱动 1驱动多Pool 典范 (device.c:856-866)】c4iw_rdev_open() 为同一网卡连建 3 个独立 gen_pool：pbl(256B/b)、rqt(1KB/b)、ocqp(4KB/b)，跨池 order 不同，同池可 while(chunk>>=1) 挂不等长多 chunk。",
    "fields": [
      {
        "type": "struct c4iw_resource",
        "name": "resource",
        "val": "资源池 (qp/cq/pd/mr/stag 位图)",
        "decl": "struct c4iw_resource resource"
      },
      {
        "type": "u32",
        "name": "qpmask",
        "val": "QP 位掩码",
        "decl": "u32 qpmask"
      },
      {
        "type": "u32",
        "name": "cqmask",
        "val": "CQ 位掩码",
        "decl": "u32 cqmask"
      },
      {
        "type": "struct c4iw_dev_ucontext",
        "name": "uctx",
        "val": "设备级 user context",
        "decl": "struct c4iw_dev_ucontext uctx"
      },
      {
        "type": "struct gen_pool *",
        "name": "pbl_pool",
        "val": "PBL 池 (gen_pool，用于 c4iw_pblpool_alloc)",
        "decl": "struct gen_pool *pbl_pool"
      },
      {
        "type": "struct gen_pool *",
        "name": "rqt_pool",
        "val": "RQT 池 (gen_pool)",
        "decl": "struct gen_pool *rqt_pool"
      },
      {
        "type": "struct gen_pool *",
        "name": "ocqp_pool",
        "val": "OCQP 池 (gen_pool)",
        "decl": "struct gen_pool *ocqp_pool"
      },
      {
        "type": "u32",
        "name": "flags",
        "val": "设备状态标志 (T4_FATAL_ERROR 等)",
        "decl": "u32 flags"
      },
      {
        "type": "struct cxgb4_lld_info",
        "name": "lldi",
        "val": "底层驱动信息 (低层驱动 lld info)",
        "decl": "struct cxgb4_lld_info lldi"
      },
      {
        "type": "unsigned long",
        "name": "bar2_pa",
        "val": "BAR2 物理地址",
        "decl": "unsigned long bar2_pa"
      },
      {
        "type": "void __iomem *",
        "name": "bar2_kva",
        "val": "BAR2 内核虚拟地址",
        "decl": "void __iomem *bar2_kva"
      },
      {
        "type": "unsigned long",
        "name": "oc_mw_pa",
        "val": "OC memory window 物理地址",
        "decl": "unsigned long oc_mw_pa"
      },
      {
        "type": "void __iomem *",
        "name": "oc_mw_kva",
        "val": "OC memory window 内核虚拟地址",
        "decl": "void __iomem *oc_mw_kva"
      },
      {
        "type": "struct c4iw_stats",
        "name": "stats",
        "val": "统计计数",
        "decl": "struct c4iw_stats stats"
      },
      {
        "type": "struct c4iw_hw_queue",
        "name": "hw_queue",
        "val": "硬件队列",
        "decl": "struct c4iw_hw_queue hw_queue"
      },
      {
        "type": "struct t4_dev_status_page *",
        "name": "status_page",
        "val": "设备状态页",
        "decl": "struct t4_dev_status_page *status_page"
      },
      {
        "type": "atomic_t",
        "name": "wr_log_idx",
        "val": "WR 日志索引",
        "decl": "atomic_t wr_log_idx"
      },
      {
        "type": "struct wr_log_entry *",
        "name": "wr_log",
        "val": "WR 日志",
        "decl": "struct wr_log_entry *wr_log"
      },
      {
        "type": "int",
        "name": "wr_log_size",
        "val": "WR 日志大小",
        "decl": "int wr_log_size"
      },
      {
        "type": "struct workqueue_struct *",
        "name": "free_workq",
        "val": "释放资源工作队列",
        "decl": "struct workqueue_struct *free_workq"
      },
      {
        "type": "struct completion",
        "name": "rqt_compl",
        "val": "RQT 释放完成量",
        "decl": "struct completion rqt_compl"
      },
      {
        "type": "struct completion",
        "name": "pbl_compl",
        "val": "PBL 释放完成量",
        "decl": "struct completion pbl_compl"
      },
      {
        "type": "struct kref",
        "name": "rqt_kref",
        "val": "RQT 引用计数",
        "decl": "struct kref rqt_kref"
      },
      {
        "type": "struct kref",
        "name": "pbl_kref",
        "val": "PBL 引用计数",
        "decl": "struct kref pbl_kref"
      }
    ]
  },
  "carveout_heap_backing": {
    "cat": "heaps",
    "name": "struct carveout_heap_backing (真物理分配载体 · 多视图共享 · 全6成员)",
    "loc": "linux/drivers/dma-buf/heaps/carveout_heap.c:30-37",
    "role": "【BSP 定制】物理连续内存真正分配单元。通过 refcount (kref) 支持 SPLIT_FD2 与 LOOKUP_BY_PHYS 产生多个 view 共享同一段物理内存，最后1个 view 释放才 gen_pool_free()。",
    "fields": [
      {
        "type": "struct kref",
        "name": "refcount",
        "key": true,
        "sub": "kref",
        "subLbl": "▸ 展开 struct kref",
        "val": "★ 跨视图共享引用计数，归 0 才从 carveout_phys_map 摘除并归还 gen_pool",
        "decl": "struct kref refcount"
      },
      {
        "type": "struct carveout_heap_priv *",
        "name": "heap",
        "key": true,
        "sub": "carveout_heap_priv",
        "subLbl": "▸ 展开 carveout_heap_priv",
        "val": "所属 gen_pool 与 priv 上下文",
        "decl": "struct carveout_heap_priv *heap"
      },
      {
        "type": "struct dma_resv",
        "name": "resv",
        "key": true,
        "sub": "dma_resv",
        "subLbl": "▸ 展开 struct dma_resv",
        "val": "★ 所有共享此 backing 的子 view 共用同一隐式同步锁与 fence 列表！",
        "decl": "struct dma_resv resv"
      },
      {
        "type": "phys_addr_t",
        "name": "paddr",
        "key": true,
        "val": "gen_pool_alloc_algo() 分出的物理基地址 (写入 carveout_phys_map XArray)",
        "decl": "phys_addr_t paddr"
      },
      {
        "type": "size_t",
        "name": "size",
        "key": false,
        "val": "实际物理保留分配总字节数",
        "decl": "size_t size"
      },
      {
        "type": "bool",
        "name": "cacheable",
        "key": true,
        "val": "分配时锁定此块物理内存的缓存属性 (决定 LOOKUP_BY_PHYS 回溯匹配)",
        "decl": "bool cacheable"
      }
    ]
  },
  "carveout_heap_view": {
    "cat": "heaps",
    "name": "struct carveout_heap_view (dmabuf->priv 视图封装 · 全12成员)",
    "loc": "linux/drivers/dma-buf/heaps/carveout_heap.c:39-53",
    "role": "【BSP 定制】解决“单段大 buffer 零拷贝切片共享”：每个 exported dma_buf->priv 指向 1 个 view，用 offset+size 窗口映射到底层同一个 backing！",
    "fields": [
      {
        "type": "struct mutex",
        "name": "lock",
        "key": false,
        "sub": "mutex",
        "subLbl": "▸ 展开 struct mutex",
        "val": "保护 attachments 与 vmap lazy 页数组",
        "decl": "struct mutex lock"
      },
      {
        "type": "struct list_head",
        "name": "attachments",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "当前 attach 到此 view 的 struct carveout_heap_attachment 链表",
        "decl": "struct list_head attachments"
      },
      {
        "type": "struct carveout_heap_backing *",
        "name": "backing",
        "key": true,
        "sub": "carveout_heap_backing",
        "subLbl": "▸ 展开 backing (真物理块)",
        "val": "★ 指向底层共享物理载体！view_paddr() = backing->paddr + view->offset",
        "decl": "struct carveout_heap_backing *backing"
      },
      {
        "type": "struct dma_heap *",
        "name": "heap",
        "key": true,
        "sub": "dma_heap",
        "subLbl": "▸ 展开 struct dma_heap",
        "val": "来源堆（用于在 dma-buf 导出 exp_name 与释放保护）",
        "decl": "struct dma_heap *heap"
      },
      {
        "type": "struct dma_buf *",
        "name": "parent",
        "key": false,
        "sub": "dma_buf",
        "subLbl": "▸ 展开父 dma_buf",
        "val": "父切片视图若由 SPLIT_FD2 切分而来则指向母 dma_buf，根视图为 NULL",
        "decl": "struct dma_buf *parent"
      },
      {
        "type": "size_t",
        "name": "offset",
        "key": true,
        "val": "相对 backing->paddr 的字节偏移 (支持非页对齐 FastDDS 负载切片!)",
        "decl": "size_t offset"
      },
      {
        "type": "size_t",
        "name": "size",
        "key": true,
        "val": "当前 view 视图暴露的窗口大小 (<= backing->size)",
        "decl": "size_t size"
      },
      {
        "type": "struct page **",
        "name": "pages",
        "key": false,
        "val": "Lazy 惰性构建的 struct page* 数组，仅在首次 vmap() 时填充",
        "decl": "struct page **pages"
      },
      {
        "type": "pgoff_t",
        "name": "pagecount",
        "key": false,
        "val": "当前视图跨越的物理页数",
        "decl": "pgoff_t pagecount"
      },
      {
        "type": "void *",
        "name": "vaddr",
        "key": false,
        "val": "内核态 vmap 映射虚拟地址",
        "decl": "void *vaddr"
      },
      {
        "type": "unsigned int",
        "name": "vmap_cnt",
        "key": false,
        "val": "当前活跃 vmap 引用计数",
        "decl": "unsigned int vmap_cnt"
      },
      {
        "type": "bool",
        "name": "cacheable",
        "key": false,
        "val": "当前 view 允许的 CPU mmap/sync 缓存属性",
        "decl": "bool cacheable"
      }
    ]
  },
  "carveout_heap_attachment": {
    "cat": "heaps",
    "name": "struct carveout_heap_attachment (Carveout 设备 DMA 映射记录 · 全4成员)",
    "loc": "linux/drivers/dma-buf/heaps/carveout_heap.c:55-61",
    "role": "外设（NPU/VENC/Display）调 dma_buf_attach() 时挂在 view->attachments 上的分散聚拢表句柄。",
    "fields": [
      {
        "type": "struct list_head",
        "name": "head",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂进 view->attachments",
        "decl": "struct list_head head"
      },
      {
        "type": "struct sg_table",
        "name": "table",
        "key": true,
        "sub": "sg_table",
        "subLbl": "▸ 展开 struct sg_table",
        "val": "★ 外设 DMA 映射用的 1 段连续 sg_table",
        "decl": "struct sg_table table"
      },
      {
        "type": "struct device *",
        "name": "dev",
        "key": true,
        "sub": "device",
        "subLbl": "▸ 展开 struct device",
        "val": "目标硬件设备 (如 NPU/VENC platform_device.dev)",
        "decl": "struct device *dev"
      },
      {
        "type": "bool",
        "name": "mapped",
        "key": false,
        "val": "是否已完成 dma_map_sgtable",
        "decl": "bool mapped"
      }
    ]
  },
  "carveout_lookup_phys_data": {
    "cat": "heaps",
    "name": "struct carveout_lookup_phys_data (/dev/carveout-lookup 参数 · 全4成员)",
    "loc": "linux/include/uapi/linux/carveout_heap.h:27-32",
    "role": "【BSP 定制】跨进程按物理地址反查并导出偏移视图 dmabuf fd 的 UAPI 结构。",
    "fields": [
      {
        "type": "__u64",
        "name": "phys",
        "key": true,
        "val": "[in] 物理地址（无需页对齐，可指向 backing 内任意偏移）",
        "decl": "__u64 phys"
      },
      {
        "type": "__u64",
        "name": "len",
        "key": true,
        "val": "[in/out] 期望长度(>0)；内核页对齐并钳制后回写实际长度",
        "decl": "__u64 len"
      },
      {
        "type": "__s32",
        "name": "fd",
        "key": true,
        "val": "[out] 导出的新 dmabuf fd（共享底层 backing->kref）",
        "decl": "__s32 fd"
      },
      {
        "type": "__u32",
        "name": "flags",
        "key": false,
        "val": "[in] 保留字段，当前必须为 0",
        "decl": "__u32 flags"
      }
    ]
  },
  "carveout_heap_range_data": {
    "cat": "heaps",
    "name": "struct carveout_heap_range_data (子切片区间描述 · 全4成员)",
    "loc": "linux/include/uapi/linux/carveout_heap.h:12-17",
    "role": "SPLIT_FD2 ioctl 中描述单个子切片的偏移、长度与输出 fd。",
    "fields": [
      {
        "type": "__u64",
        "name": "offset",
        "key": true,
        "val": "[in] 相对于母 dma_buf 的起始字节偏移",
        "decl": "__u64 offset"
      },
      {
        "type": "__u64",
        "name": "len",
        "key": true,
        "val": "[in] 子切片长度",
        "decl": "__u64 len"
      },
      {
        "type": "__s32",
        "name": "fd",
        "key": true,
        "val": "[out] 新创建的子 dmabuf fd",
        "decl": "__s32 fd"
      },
      {
        "type": "__u32",
        "name": "reserved",
        "key": false,
        "val": "结构体 8 字节对齐填充",
        "decl": "__u32 reserved"
      }
    ]
  },
  "carveout_heap_split_fd2_data": {
    "cat": "heaps",
    "name": "struct carveout_heap_split_fd2_data (一母拆二子 ioctl 载荷 · 全5成员)",
    "loc": "linux/include/uapi/linux/carveout_heap.h:19-25",
    "role": "【BSP 定制】把 1 个大 dmabuf 零拷贝拆分为 2 个独立 subfd 的 ioctl 结构。",
    "fields": [
      {
        "type": "__s32",
        "name": "parent_fd",
        "key": true,
        "val": "[in] 母 dmabuf 的 fd",
        "decl": "__s32 parent_fd"
      },
      {
        "type": "__u32",
        "name": "reserved0",
        "key": false,
        "val": "对齐填充",
        "decl": "__u32 reserved0"
      },
      {
        "type": "__u32",
        "name": "fd_flags",
        "key": false,
        "val": "[in] O_CLOEXEC 等新 fd 标志",
        "decl": "__u32 fd_flags"
      },
      {
        "type": "__u32",
        "name": "reserved1",
        "key": false,
        "val": "对齐填充",
        "decl": "__u32 reserved1"
      },
      {
        "type": "struct carveout_heap_range_data",
        "name": "ranges[CARVEOUT_HEAP_SPLIT_COUNT]",
        "key": true,
        "sub": "carveout_heap_range_data",
        "subLbl": "▸ 展开 range_data",
        "val": "★ 内嵌 2 组 {offset, len, out_fd}",
        "decl": "struct carveout_heap_range_data ranges[CARVEOUT_HEAP_SPLIT_COUNT]"
      }
    ]
  },
  "system_heap_buffer": {
    "cat": "heaps",
    "name": "struct system_heap_buffer (System 散页堆缓冲区 · 全7成员)",
    "loc": "linux/drivers/dma-buf/heaps/system_heap.c:26-34",
    "role": "上游 Linux 原生实现：从伙伴系统按 order(8/4/0) 分配离散物理页并用 sg_table 串起，作为 /dev/dma_heap/system 的 dmabuf->priv。",
    "fields": [
      {
        "type": "struct dma_heap *",
        "name": "heap",
        "key": true,
        "sub": "dma_heap",
        "subLbl": "▸ 展开 struct dma_heap",
        "val": "指向 system_heap 注册对象",
        "decl": "struct dma_heap *heap"
      },
      {
        "type": "struct list_head",
        "name": "attachments",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "已 attach 设备链表",
        "decl": "struct list_head attachments"
      },
      {
        "type": "struct mutex",
        "name": "lock",
        "key": false,
        "sub": "mutex",
        "subLbl": "▸ 展开 struct mutex",
        "val": "互斥保护 attachments / vmap_cnt",
        "decl": "struct mutex lock"
      },
      {
        "type": "unsigned long",
        "name": "len",
        "key": true,
        "val": "PAGE_ALIGN(len) 缓冲区长度",
        "decl": "unsigned long len"
      },
      {
        "type": "struct sg_table",
        "name": "sg_table",
        "key": true,
        "sub": "sg_table",
        "subLbl": "▸ 展开 struct sg_table",
        "val": "★ 内嵌 sg_table，挂着所有 1MB/64KB/4KB 散页 scatterlist 链!",
        "decl": "struct sg_table sg_table"
      },
      {
        "type": "int",
        "name": "vmap_cnt",
        "key": false,
        "val": "内核 vmap 引用计数",
        "decl": "int vmap_cnt"
      },
      {
        "type": "void *",
        "name": "vaddr",
        "key": false,
        "val": "内核虚拟映射地址 (vm_map_ram)",
        "decl": "void *vaddr"
      }
    ]
  },
  "cma_heap": {
    "cat": "heaps",
    "name": "struct cma_heap (CMA 连续分配器包装 · 全2成员)",
    "loc": "linux/drivers/dma-buf/heaps/cma_heap.c:26-29",
    "role": "挂载到 /dev/dma_heap/linux,cma 的 heap->priv，持有内核连续内存区指针 struct cma *。",
    "fields": [
      {
        "type": "struct dma_heap *",
        "name": "heap",
        "key": true,
        "sub": "dma_heap",
        "subLbl": "▸ 展开 struct dma_heap",
        "val": "指向 linux,cma 堆实例",
        "decl": "struct dma_heap *heap"
      },
      {
        "type": "struct cma *",
        "name": "cma",
        "key": true,
        "val": "dma_contiguous_default_area 默认全局 CMA 区域",
        "decl": "struct cma *cma"
      }
    ]
  },
  "cma_heap_buffer": {
    "cat": "heaps",
    "name": "struct cma_heap_buffer (CMA 分配对象 · 全9成员)",
    "loc": "linux/drivers/dma-buf/heaps/cma_heap.c:31-41",
    "role": "作为 /dev/dma_heap/linux,cma 分配出的 dma_buf->priv，持有 cma_alloc 返回的连续页框数组。",
    "fields": [
      {
        "type": "struct cma_heap *",
        "name": "heap",
        "key": true,
        "sub": "cma_heap",
        "subLbl": "▸ 展开 struct cma_heap",
        "val": "所属 CMA 堆描述",
        "decl": "struct cma_heap *heap"
      },
      {
        "type": "struct list_head",
        "name": "attachments",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "设备 attachment 链表",
        "decl": "struct list_head attachments"
      },
      {
        "type": "struct mutex",
        "name": "lock",
        "key": false,
        "sub": "mutex",
        "subLbl": "▸ 展开 struct mutex",
        "val": "保护 attachments/vmap",
        "decl": "struct mutex lock"
      },
      {
        "type": "unsigned long",
        "name": "len",
        "key": true,
        "val": "页对齐长度",
        "decl": "unsigned long len"
      },
      {
        "type": "struct page *",
        "name": "cma_pages",
        "key": true,
        "val": "cma_alloc() 分配的物理连续首页 struct page*",
        "decl": "struct page *cma_pages"
      },
      {
        "type": "struct page **",
        "name": "pages",
        "key": false,
        "val": "给 vm_map_ram() 使用的连续 page 指针数组",
        "decl": "struct page **pages"
      },
      {
        "type": "pgoff_t",
        "name": "pagecount",
        "key": false,
        "val": "总页数 = len >> PAGE_SHIFT",
        "decl": "pgoff_t pagecount"
      },
      {
        "type": "int",
        "name": "vmap_cnt",
        "key": false,
        "val": "vmap 引用计数",
        "decl": "int vmap_cnt"
      },
      {
        "type": "void *",
        "name": "vaddr",
        "key": false,
        "val": "内核态虚拟地址",
        "decl": "void *vaddr"
      }
    ]
  },
  "miscdevice": {
    "cat": "heaps",
    "name": "struct miscdevice (/dev/carveout-lookup 注册实体 · 全9成员)",
    "loc": "linux/include/linux/miscdevice.h:79-89 & carveout_heap.c:748-753",
    "role": "【关键对照】carveout_heap_init() 用它借道 Major 10 杂项框架快速暴露 /dev/carveout-lookup，免去手动 alloc_chrdev_region/cdev_add。",
    "fields": [
      {
        "type": "int",
        "name": "minor",
        "key": true,
        "val": "声明 MISC_DYNAMIC_MINOR (255) → misc_register 分配空闲次号 126（次号126为实板采样值 · 192.168.59.123 实测）",
        "decl": "int minor"
      },
      {
        "type": "const char *",
        "name": "name",
        "key": true,
        "val": "\"carveout-lookup\" (devtmpfs 节点名)",
        "decl": "const char *name"
      },
      {
        "type": "const struct file_operations *",
        "name": "fops",
        "key": true,
        "sub": "file_operations",
        "subLbl": "▸ 展开 carveout_lookup_fops",
        "val": "★ &carveout_lookup_fops (在 misc_open 时二次 replace_fops 注入!)",
        "decl": "const struct file_operations *fops"
      },
      {
        "type": "struct list_head",
        "name": "list",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂入 drivers/char/misc.c 全局 misc_list",
        "decl": "struct list_head list"
      },
      {
        "type": "struct device *",
        "name": "parent",
        "key": false,
        "sub": "device",
        "subLbl": "▸ 展开 parent device",
        "val": "NULL",
        "decl": "struct device *parent"
      },
      {
        "type": "struct device *",
        "name": "this_device",
        "key": true,
        "sub": "device",
        "subLbl": "▸ 展开 this_device",
        "val": "device_create_with_groups(&misc_class, ..., MKDEV(10, 126)) 返回的实体",
        "decl": "struct device *this_device"
      },
      {
        "type": "const struct attribute_group **",
        "name": "groups",
        "key": false,
        "val": "可选 sysfs 属性组",
        "decl": "const struct attribute_group **groups"
      },
      {
        "type": "const char *",
        "name": "nodename",
        "key": false,
        "val": "自定义 /dev 相对路径 (NULL 则直接用 name)",
        "decl": "const char *nodename"
      },
      {
        "type": "umode_t",
        "name": "mode",
        "key": true,
        "val": "0600 (root-only 权限保护物理地址反查安全!)",
        "decl": "umode_t mode"
      }
    ]
  },
  "dma_buf": {
    "cat": "dma_buf",
    "name": "struct dma_buf (跨驱动/跨进程共享内存统一句柄 · 全 17 条声明, sysfs_entry 受 CONFIG 控制)",
    "loc": "linux/include/linux/dma-buf.h:356-503",
    "role": "ioctl(DMA_HEAP_IOCTL_ALLOC) 返回的 anon_inode:[dmabuf] fd 背后核心实体：独立于 /dev 树，靠引用计数 file->f_count + dma_buf_ops + resv 围栏管理跨硬件生命周期。",
    "fields": [
      {
        "type": "size_t",
        "name": "size",
        "key": true,
        "val": "缓冲区大小（整个生命周期不变）",
        "decl": "size_t size"
      },
      {
        "type": "struct file *",
        "name": "file",
        "key": true,
        "sub": "file",
        "subLbl": "▸ 展开 anon struct file",
        "val": "★ anon_inode_getfile(\"[dmabuf]\", &dma_buf_fops, dmabuf) —— 引用计数载体!",
        "decl": "struct file *file"
      },
      {
        "type": "struct list_head",
        "name": "attachments",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "受 resv 保护的 struct dma_buf_attachment 链表",
        "decl": "struct list_head attachments"
      },
      {
        "type": "const struct dma_buf_ops *",
        "name": "ops",
        "key": true,
        "sub": "dma_buf_ops",
        "subLbl": "▸ 展开 dma_buf_ops",
        "val": "★ 指向导出堆驱动实现的回调表 (如 &carveout_heap_buf_ops)",
        "decl": "const struct dma_buf_ops *ops"
      },
      {
        "type": "unsigned",
        "name": "vmapping_counter",
        "key": false,
        "val": "内核 vmap 引用计数",
        "decl": "unsigned vmapping_counter"
      },
      {
        "type": "struct iosys_map",
        "name": "vmap_ptr",
        "key": false,
        "sub": "iosys_map",
        "subLbl": "▸ 展开 struct iosys_map",
        "val": "当前内核 vmap 地址封装 (IO 内存 / 系统内存统一指针)",
        "decl": "struct iosys_map vmap_ptr"
      },
      {
        "type": "const char *",
        "name": "exp_name",
        "key": false,
        "val": "导出者名称 (如 \"carveout-heap\")",
        "decl": "const char *exp_name"
      },
      {
        "type": "const char *",
        "name": "name",
        "key": false,
        "val": "用户态通过 DMA_BUF_SET_NAME 设置的可读调试名",
        "decl": "const char *name"
      },
      {
        "type": "spinlock_t",
        "name": "name_lock",
        "key": false,
        "val": "读保护 name 的自旋锁",
        "decl": "spinlock_t name_lock"
      },
      {
        "type": "struct module *",
        "name": "owner",
        "key": false,
        "val": "导出方所属内核模块指针",
        "decl": "struct module *owner"
      },
      {
        "type": "struct list_head",
        "name": "list_node",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂入全局 db_list (/proc/dma_buf/bufinfo 遍历数据源!)",
        "decl": "struct list_head list_node"
      },
      {
        "type": "void *",
        "name": "priv",
        "key": true,
        "sub": "carveout_heap_view",
        "subLbl": "▸ 展开 carveout_heap_view",
        "val": "★ 导出方私有载体 (carveout_heap_view / system_heap_buffer / cma_heap_buffer)",
        "decl": "void *priv"
      },
      {
        "type": "struct dma_resv *",
        "name": "resv",
        "key": true,
        "sub": "dma_resv",
        "subLbl": "▸ 展开 struct dma_resv",
        "val": "★ 隐式同步 Reservation Object (挂载读/写 dma_fence)",
        "decl": "struct dma_resv *resv"
      },
      {
        "type": "wait_queue_head_t",
        "name": "poll",
        "key": false,
        "sub": "wait_queue_head",
        "subLbl": "▸ 展开 wait_queue_head",
        "val": "用户态 poll(dmabuf_fd) 等待队列",
        "decl": "wait_queue_head_t poll"
      },
      {
        "type": "struct dma_buf_poll_cb_t",
        "name": "cb_in",
        "key": false,
        "sub": "dma_buf_poll_cb_t",
        "subLbl": "▸ 展开 poll_cb_t",
        "val": "读/写方向 poll 挂在 dma_fence 上的异步唤醒回调结构",
        "decl": "struct dma_buf_poll_cb_t cb_in"
      },
      {
        "type": "struct dma_buf_poll_cb_t",
        "name": "cb_out",
        "key": false,
        "sub": "dma_buf_poll_cb_t",
        "subLbl": "▸ 展开 poll_cb_t",
        "val": "读/写方向 poll 挂在 dma_fence 上的异步唤醒回调结构",
        "decl": "struct dma_buf_poll_cb_t cb_out"
      },
      {
        "type": "struct dma_buf_sysfs_entry *",
        "name": "sysfs_entry",
        "key": false,
        "val": "#ifdef CONFIG_DMABUF_SYSFS_STATS (当前 defconfig 未开启, 未编入)",
        "decl": "struct dma_buf_sysfs_entry *sysfs_entry"
      }
    ]
  },
  "dma_buf_ops": {
    "cat": "dma_buf",
    "name": "struct dma_buf_ops (Exporter 必须实现的虚表 · 全16成员, 其中 get_phys_addr 受 CONFIG_DMABUF_PHYS_ADDR 控制)",
    "loc": "linux/include/linux/dma-buf.h:37-342",
    "role": "【含 BSP 扩展】包含上游 12 个标准 DMA/CPU 映射回调，以及当前内核分支扩出的 get_phys_addr / create_subfds / get_parent 3 个 BSP 钩子！",
    "fields": [
      {
        "type": "bool",
        "name": "cache_sgt_mapping",
        "key": false,
        "val": "框架是否缓存首次 sg_table 映射",
        "decl": "bool cache_sgt_mapping"
      },
      {
        "type": "int (*attach)( struct dma_buf *, struct dma_buf_attachment *)",
        "name": "attach",
        "key": false,
        "val": "设备关联 (如 carveout_heap_attach)",
        "decl": "int (*attach)( struct dma_buf *, struct dma_buf_attachment *)"
      },
      {
        "type": "void (*detach)( struct dma_buf *, struct dma_buf_attachment *)",
        "name": "detach",
        "key": false,
        "val": "解除关联",
        "decl": "void (*detach)( struct dma_buf *, struct dma_buf_attachment *)"
      },
      {
        "type": "int (*pin)( struct dma_buf_attachment *)",
        "name": "pin",
        "key": false,
        "val": "动态搬移场景固定页面 (可选)",
        "decl": "int (*pin)( struct dma_buf_attachment *)"
      },
      {
        "type": "void (*unpin)( struct dma_buf_attachment *)",
        "name": "unpin",
        "key": false,
        "val": "解除固定 (可选)",
        "decl": "void (*unpin)( struct dma_buf_attachment *)"
      },
      {
        "type": "struct sg_table * (*map_dma_buf)( struct dma_buf_attachment *, enum dma_data_direction)",
        "name": "map_dma_buf",
        "key": true,
        "val": "★ [必选] 为 NPU/VENC 生成设备 DMA 地址 scatter-gather 表!",
        "decl": "struct sg_table * (*map_dma_buf)( struct dma_buf_attachment *, enum dma_data_direction)"
      },
      {
        "type": "void (*unmap_dma_buf)( struct dma_buf_attachment *, struct sg_table *, enum dma_data_direction)",
        "name": "unmap_dma_buf",
        "key": true,
        "val": "[必选] 释放 DMA 映射",
        "decl": "void (*unmap_dma_buf)( struct dma_buf_attachment *, struct sg_table *, enum dma_data_direction)"
      },
      {
        "type": "void (*release)( struct dma_buf *)",
        "name": "release",
        "key": true,
        "val": "★ [必选] 当 file->f_count 归 0 时释放私有 backing/pages!",
        "decl": "void (*release)( struct dma_buf *)"
      },
      {
        "type": "int (*begin_cpu_access)( struct dma_buf *, enum dma_data_direction)",
        "name": "begin_cpu_access",
        "key": true,
        "val": "DMA_BUF_IOCTL_SYNC(START) CPU 刷 Cache 前置同步",
        "decl": "int (*begin_cpu_access)( struct dma_buf *, enum dma_data_direction)"
      },
      {
        "type": "int (*end_cpu_access)( struct dma_buf *, enum dma_data_direction)",
        "name": "end_cpu_access",
        "key": true,
        "val": "DMA_BUF_IOCTL_SYNC(END) CPU 刷 Cache 收尾同步",
        "decl": "int (*end_cpu_access)( struct dma_buf *, enum dma_data_direction)"
      },
      {
        "type": "int (*mmap)( struct dma_buf *, struct vm_area_struct *)",
        "name": "mmap",
        "key": true,
        "val": "用户态 mmap(dmabuf_fd) 映射到虚拟地址空间",
        "decl": "int (*mmap)( struct dma_buf *, struct vm_area_struct *)"
      },
      {
        "type": "int (*vmap)( struct dma_buf *, struct iosys_map *)",
        "name": "vmap",
        "key": false,
        "val": "内核驱动通过虚拟地址访问该 dmabuf",
        "decl": "int (*vmap)( struct dma_buf *, struct iosys_map *)"
      },
      {
        "type": "void (*vunmap)( struct dma_buf *, struct iosys_map *)",
        "name": "vunmap",
        "key": false,
        "val": "解除内核虚拟地址映射",
        "decl": "void (*vunmap)( struct dma_buf *, struct iosys_map *)"
      },
      {
        "type": "int (*get_phys_addr)( struct dma_buf *dmabuf, dma_addr_t *addr, size_t *len)",
        "name": "get_phys_addr",
        "key": true,
        "val": "★ [BSP #if CONFIG_DMABUF_PHYS_ADDR=y] DMA_BUF_IOCTL_PHYS 查询物理地址!",
        "decl": "int (*get_phys_addr)( struct dma_buf *dmabuf, dma_addr_t *addr, size_t *len)"
      },
      {
        "type": "int (*create_subfds)( struct dma_buf *dmabuf, const struct dma_buf_subfd_desc *desc, u32 count, struct dma_buf **subfds)",
        "name": "create_subfds",
        "key": true,
        "val": "★ [BSP扩展] DMA_BUF_IOCTL_SUBFD_CREATE 生成偏移子 fd",
        "decl": "int (*create_subfds)( struct dma_buf *dmabuf, const struct dma_buf_subfd_desc *desc, u32 count, struct dma_buf **subfds)"
      },
      {
        "type": "struct dma_buf * (*get_parent)( struct dma_buf *dmabuf)",
        "name": "get_parent",
        "key": false,
        "val": "[BSP扩展] 返回分裂子 dmabuf 的母 dma_buf",
        "decl": "struct dma_buf * (*get_parent)( struct dma_buf *dmabuf)"
      }
    ]
  },
  "dma_buf_attachment": {
    "cat": "dma_buf",
    "name": "struct dma_buf_attachment (Importer 设备连接器 · 全9成员)",
    "loc": "linux/include/linux/dma-buf.h:562-572",
    "role": "NPU/VENC/Display 等下游硬件驱动调用 dma_buf_attach(dmabuf, dev) 时生成的绑定节点。",
    "fields": [
      {
        "type": "struct dma_buf *",
        "name": "dmabuf",
        "key": true,
        "sub": "dma_buf",
        "subLbl": "▸ 展开 struct dma_buf",
        "val": "关联的 dma_buf 对象",
        "decl": "struct dma_buf *dmabuf"
      },
      {
        "type": "struct device *",
        "name": "dev",
        "key": true,
        "sub": "device",
        "subLbl": "▸ 展开 struct device",
        "val": "★ 接入该缓冲区的具体硬件设备 (如 NPU / 编码器)",
        "decl": "struct device *dev"
      },
      {
        "type": "struct list_head",
        "name": "node",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂进 dmabuf->attachments 链表",
        "decl": "struct list_head node"
      },
      {
        "type": "struct sg_table *",
        "name": "sgt",
        "key": true,
        "sub": "sg_table",
        "subLbl": "▸ 展开缓存 sg_table",
        "val": "缓存的 sg_table 散列表映射 (含所有物理段/DMA地址)",
        "decl": "struct sg_table *sgt"
      },
      {
        "type": "enum dma_data_direction",
        "name": "dir",
        "key": false,
        "val": "DMA_BIDIRECTIONAL / DMA_TO_DEVICE / DMA_FROM_DEVICE",
        "decl": "enum dma_data_direction dir"
      },
      {
        "type": "bool",
        "name": "peer2peer",
        "key": false,
        "val": "是否支持无 struct page 的 P2P 直连",
        "decl": "bool peer2peer"
      },
      {
        "type": "const struct dma_buf_attach_ops *",
        "name": "importer_ops",
        "key": false,
        "sub": "dma_buf_attach_ops",
        "subLbl": "▸ 展开 attach_ops",
        "val": "动态搬移通知回调 (move_notify)",
        "decl": "const struct dma_buf_attach_ops *importer_ops"
      },
      {
        "type": "void *",
        "name": "importer_priv",
        "key": false,
        "val": "Importer 驱动私有数据",
        "decl": "void *importer_priv"
      },
      {
        "type": "void *",
        "name": "priv",
        "key": false,
        "val": "Exporter 驱动私有数据 (如 carveout_heap_attachment*)",
        "decl": "void *priv"
      }
    ]
  },
  "dma_buf_attach_ops": {
    "cat": "dma_buf",
    "name": "struct dma_buf_attach_ops (Importer 动态重定位回调 · 全2成员)",
    "loc": "linux/include/linux/dma-buf.h:510-538",
    "role": "支持动态内存搬迁的 Importer 向 Exporter 注册的失效通知钩子。",
    "fields": [
      {
        "type": "bool",
        "name": "allow_peer2peer",
        "key": false,
        "val": "Importer 能否处理无 struct page 的对等设备物理资源",
        "decl": "bool allow_peer2peer"
      },
      {
        "type": "void (*move_notify)( struct dma_buf_attachment *)",
        "name": "move_notify",
        "key": true,
        "val": "当后台挪动 dma-buf 存储位置时回调通知 Importer 重建映射",
        "decl": "void (*move_notify)( struct dma_buf_attachment *)"
      }
    ]
  },
  "dma_buf_export_info": {
    "cat": "dma_buf",
    "name": "struct dma_buf_export_info (dma_buf_export 参数包 · 全7成员)",
    "loc": "linux/include/linux/dma-buf.h:587-595",
    "role": "各堆驱动 allocate() 完成后组装此参数调用 dma_buf_export() 诞生 struct dma_buf。",
    "fields": [
      {
        "type": "const char *",
        "name": "exp_name",
        "key": true,
        "val": "由 DEFINE_DMA_BUF_EXPORT_INFO 预填为 KBUILD_MODNAME",
        "decl": "const char *exp_name"
      },
      {
        "type": "struct module *",
        "name": "owner",
        "key": false,
        "val": "THIS_MODULE",
        "decl": "struct module *owner"
      },
      {
        "type": "const struct dma_buf_ops *",
        "name": "ops",
        "key": true,
        "sub": "dma_buf_ops",
        "subLbl": "▸ 展开 dma_buf_ops",
        "val": "★ 指向导出者的 dma_buf_ops 表",
        "decl": "const struct dma_buf_ops *ops"
      },
      {
        "type": "size_t",
        "name": "size",
        "key": true,
        "val": "缓冲区大小",
        "decl": "size_t size"
      },
      {
        "type": "int",
        "name": "flags",
        "key": false,
        "val": "O_RDWR | O_CLOEXEC 等 file mode 标志",
        "decl": "int flags"
      },
      {
        "type": "struct dma_resv *",
        "name": "resv",
        "key": true,
        "sub": "dma_resv",
        "subLbl": "▸ 展开 struct dma_resv",
        "val": "NULL 自动分配；carveout view 传入 &backing->resv 共享同步!",
        "decl": "struct dma_resv *resv"
      },
      {
        "type": "void *",
        "name": "priv",
        "key": true,
        "sub": "carveout_heap_view",
        "subLbl": "▸ 展开 view/priv",
        "val": "赋给 dmabuf->priv",
        "decl": "void *priv"
      }
    ]
  },
  "dma_buf_poll_cb_t": {
    "cat": "dma_buf",
    "name": "struct dma_buf_poll_cb_t (dmabuf->cb_in/cb_out 内嵌回调 · 全3成员)",
    "loc": "linux/include/linux/dma-buf.h:485-490",
    "role": "内嵌于 struct dma_buf 内，用于把 wait_queue_head 与 fence signal 回调桥接起来。",
    "fields": [
      {
        "type": "struct dma_fence_cb",
        "name": "cb",
        "key": false,
        "val": "挂到 dma_fence->cb_list 上的回调节点",
        "decl": "struct dma_fence_cb cb"
      },
      {
        "type": "wait_queue_head_t *",
        "name": "poll",
        "key": true,
        "sub": "wait_queue_head",
        "subLbl": "▸ 展开 wait_queue_head",
        "val": "指向所属 dma_buf->poll 等待队列",
        "decl": "wait_queue_head_t *poll"
      },
      {
        "type": "__poll_t",
        "name": "active",
        "key": false,
        "val": "当前监听的事件位掩码 (EPOLLIN / EPOLLOUT)",
        "decl": "__poll_t active"
      }
    ]
  },
  "sync_file": {
    "cat": "dma_buf",
    "name": "struct sync_file (CONFIG_SYNC_FILE=y 显式同步文件 · 全7成员)",
    "loc": "linux/include/linux/sync_file.h:35-54",
    "role": "随 CONFIG_SYNC_FILE=y 一同编入 drivers/dma-buf/built-in.a，把 dma_fence 包装成可跨进程传递与 poll() 等待的匿名文件描述符。",
    "fields": [
      {
        "type": "struct file *",
        "name": "file",
        "key": true,
        "sub": "file",
        "subLbl": "▸ 展开 anon struct file",
        "val": "anon_inode_getfile(\"sync_file\", &sync_file_fops, ...)",
        "decl": "struct file *file"
      },
      {
        "type": "char",
        "name": "user_name[32]",
        "key": false,
        "val": "用户态命名调试标签",
        "decl": "char user_name[32]"
      },
      {
        "type": "struct list_head",
        "name": "sync_file_list",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "#ifdef CONFIG_DEBUG_FS debugfs 追踪链 (CONFIG_DEBUG_FS=y!)",
        "decl": "struct list_head sync_file_list"
      },
      {
        "type": "wait_queue_head_t",
        "name": "wq",
        "key": true,
        "sub": "wait_queue_head",
        "subLbl": "▸ 展开 wait_queue_head",
        "val": "fence 触发时 fence_check_cb_func() 唤醒等待此队列的线程",
        "decl": "wait_queue_head_t wq"
      },
      {
        "type": "unsigned long",
        "name": "flags",
        "key": false,
        "val": "POLL_ENABLED 标志位",
        "decl": "unsigned long flags"
      },
      {
        "type": "struct dma_fence *",
        "name": "fence",
        "key": true,
        "sub": "dma_fence",
        "subLbl": "▸ 展开 struct dma_fence",
        "val": "★ 内部包裹的硬件/时间轴同步栅栏对象",
        "decl": "struct dma_fence *fence"
      },
      {
        "type": "struct dma_fence_cb",
        "name": "cb",
        "key": false,
        "val": "注册到 fence 的唤醒回调容器 (container_of 反查 sync_file)",
        "decl": "struct dma_fence_cb cb"
      }
    ]
  },
  "dma_fence": {
    "cat": "dma_buf",
    "name": "struct dma_fence (硬件完成同步原语 · 全 10 条声明（含 1 个匿名 union）, 含匿名 union)",
    "loc": "linux/include/linux/dma-fence.h:65-96",
    "role": "表示 GPU/NPU/VENC 某一次 DMA 任务是否执行完毕的信号栅栏，由 dma_resv 挂在 dma_buf 上。",
    "fields": [
      {
        "type": "spinlock_t *",
        "name": "lock",
        "key": false,
        "val": "保护信号状态迁移与 cb_list 的自旋锁",
        "decl": "spinlock_t *lock"
      },
      {
        "type": "const struct dma_fence_ops *",
        "name": "ops",
        "key": true,
        "val": "驱动实现栅栏名、signaled 查询、release 等回调",
        "decl": "const struct dma_fence_ops *ops"
      },
      {
        "type": "struct list_head",
        "name": "cb_list",
        "val": "信号回调链表 —— 匿名 union 成员 1/3",
        "decl": "struct list_head cb_list"
      },
      {
        "type": "ktime_t",
        "name": "timestamp",
        "val": "信号时间戳 —— 匿名 union 成员 2/3",
        "decl": "ktime_t timestamp"
      },
      {
        "type": "struct rcu_head",
        "name": "rcu",
        "val": "RCU 延迟释放 —— 匿名 union 成员 3/3",
        "decl": "struct rcu_head rcu"
      },
      {
        "type": "u64",
        "name": "context",
        "key": false,
        "val": "硬件时间轴通道 ID (同 context 内按 seqno 严格有序)",
        "decl": "u64 context"
      },
      {
        "type": "u64",
        "name": "seqno",
        "key": true,
        "val": "严格递增的任务序号",
        "decl": "u64 seqno"
      },
      {
        "type": "unsigned long",
        "name": "flags",
        "key": true,
        "val": "SIGNALED_BIT / TIMESTAMP_BIT / ENABLE_SIGNAL_BIT",
        "decl": "unsigned long flags"
      },
      {
        "type": "struct kref",
        "name": "refcount",
        "key": true,
        "sub": "kref",
        "subLbl": "▸ 展开 struct kref",
        "val": "引用计数",
        "decl": "struct kref refcount"
      },
      {
        "type": "int",
        "name": "error",
        "key": false,
        "val": "可选执行错误码 (-EIO / -ECANCELED)",
        "decl": "int error"
      }
    ]
  },
  "kobj_map": {
    "cat": "chardev",
    "name": "struct kobj_map (全局 cdev_map 实体)",
    "loc": "linux/drivers/base/map.c:19-30 & fs/char_dev.c:28,674",
    "role": "字符设备总线核心哈希映射表。注意：这里面没有任何文件路径(Path)，只认 32 位设备号 dev_t！",
    "fields": [
      {
        "type": "struct probe *",
        "name": "probes[255]",
        "key": true,
        "sub": "probe",
        "subLbl": "▸ 展开 struct probe",
        "val": "255 个桶头指针 (按 MAJOR(dev)%255 哈希分桶；下标是哈希值不是设备号，probes[250] 放 dma_heap 是因为 250%255=250 的巧合)",
        "decl": "struct probe *probes[255]"
      },
      {
        "type": "struct mutex *",
        "name": "lock",
        "key": false,
        "sub": "mutex",
        "subLbl": "▸ 展开 struct mutex",
        "val": "&chrdevs_lock (fs/char_dev.c:30，保护 probes[] 与 chrdevs[])",
        "decl": "struct mutex *lock"
      }
    ]
  },
  "probe": {
    "cat": "chardev",
    "name": "struct probe (cdev_map 桶内的设备号区间登记节点: get=kobj_probe_t 回调, data=void *)",
    "loc": "linux/drivers/base/map.c:20-28 & 95-133 & fs/char_dev.c:457-492",
    "role": "解答「probe是什么」：probes[255] 的每个链表节点就是 1 个 struct probe！它登记一段 [dev, dev+range-1] 并带 get() 钩子在 kobj_lookup 时“探测/取出” kobject(&cdev->kobj)。",
    "fields": [
      {
        "type": "struct probe *",
        "name": "next",
        "key": false,
        "sub": "probe",
        "subLbl": "▸ 同桶下一个 probe",
        "val": "按 range 从大到小（降序）排链的单链表后继——kobj_map 用 while((*s)->range<range) 跳过小 range 后插入，大 range 在链头优先命中；链表尾部是 base 哨兵 (dev=1, range=~0, get=base_probe)，命中即 request_module",
        "decl": "struct probe *next"
      },
      {
        "type": "dev_t",
        "name": "dev",
        "key": true,
        "val": "与 cdev.dev 同一个值（cdev_add 内由 kobj_map 原样拷贝），示意 MKDEV(250,0)",
        "decl": "dev_t dev"
      },
      {
        "type": "unsigned long",
        "name": "range",
        "key": true,
        "val": "1 (dma_heap 每堆独立占 1 号; misc M10 则 range=256)",
        "decl": "unsigned long range"
      },
      {
        "type": "struct module *",
        "name": "owner",
        "key": false,
        "val": "NULL (dma-heap 内建) 或 THIS_MODULE (.ko 模块引用保护)",
        "decl": "struct module *owner"
      },
      {
        "type": "struct kobject *(*get)(dev_t, int *, void *)",
        "name": "get",
        "key": true,
        "val": "exact_match() [char_dev.c:457 返回 &cdev->kobj; 未注册桶用 base_probe]",
        "decl": "struct kobject *(*get)(dev_t, int *, void *)"
      },
      {
        "type": "int (*lock)( dev_t, void *)",
        "name": "lock",
        "key": false,
        "val": "exact_lock() [char_dev.c:463 调 cdev_get(p) 防卸载]",
        "decl": "int (*lock)( dev_t, void *)"
      },
      {
        "type": "void *",
        "name": "data",
        "key": true,
        "sub": "cdev",
        "subLbl": "▸ 展开 struct cdev",
        "val": "★ 指向 &heap->heap_cdev！(kobj_lookup 把它传给 exact_match)",
        "decl": "void *data"
      }
    ]
  },
  "char_device_struct": {
    "cat": "chardev",
    "name": "struct char_device_struct (chrdevs[255] 占号记录)",
    "loc": "linux/fs/char_dev.c:34-41 & 96-145",
    "role": "解答 T0 dma_heap_init() 写到哪里：alloc_chrdev_region 只写进这张号段占号表，此时 cdev_map->probes[] 里还没有真实 probe 节点（只有 base 哨兵），也没有 fops！",
    "fields": [
      {
        "type": "struct char_device_struct *",
        "name": "next",
        "key": false,
        "sub": "char_device_struct",
        "subLbl": "▸ 同哈希链下一项",
        "val": "chrdevs[major % 255] 拉链指针",
        "decl": "struct char_device_struct *next"
      },
      {
        "type": "unsigned int",
        "name": "major",
        "key": true,
        "val": "运行时由 find_dynamic_major() 在 254→234 段分配（示意 250，非固定值）",
        "decl": "unsigned int major"
      },
      {
        "type": "unsigned int",
        "name": "baseminor",
        "key": false,
        "val": "0",
        "decl": "unsigned int baseminor"
      },
      {
        "type": "int",
        "name": "minorct",
        "key": false,
        "val": "128 (NUM_HEAP_MINORS)",
        "decl": "int minorct"
      },
      {
        "type": "char",
        "name": "name[64]",
        "key": true,
        "val": "\"dma_heap\" (/proc/devices 中显示的名称来源)",
        "decl": "char name[64]"
      },
      {
        "type": "struct cdev *",
        "name": "cdev",
        "key": false,
        "sub": "cdev",
        "subLbl": "▸ struct cdev*",
        "val": "NULL /* 内核源码注释: will die; T0 时还没 cdev */",
        "decl": "struct cdev *cdev"
      }
    ]
  },
  "cdev": {
    "cat": "chardev",
    "name": "struct cdev (字符设备对象 · heap->heap_cdev)",
    "loc": "linux/include/linux/cdev.h:14-21 & fs/char_dev.c:479-498,658",
    "role": "真正把 dev_t 与驱动 file_operations 绑定在一起的桥梁，由 T1 dma_heap_add() 调 cdev_init + cdev_add 放进 cdev_map。",
    "fields": [
      {
        "type": "struct kobject",
        "name": "kobj",
        "key": true,
        "sub": "kobject",
        "subLbl": "▸ 展开 struct kobject",
        "val": "内嵌 kobject (container_of(kobj, struct cdev, kobj) 反查回 cdev!)",
        "decl": "struct kobject kobj"
      },
      {
        "type": "struct module *",
        "name": "owner",
        "key": false,
        "val": "NULL / THIS_MODULE",
        "decl": "struct module *owner"
      },
      {
        "type": "const struct file_operations *",
        "name": "ops",
        "key": true,
        "sub": "file_operations",
        "subLbl": "▸ 展开 dma_heap_fops",
        "val": "★ &dma_heap_fops (cdev_init 时存入!)",
        "decl": "const struct file_operations *ops"
      },
      {
        "type": "struct list_head",
        "name": "list",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂载所有使用此 cdev 的 inode->i_devices 链表",
        "decl": "struct list_head list"
      },
      {
        "type": "dev_t",
        "name": "dev",
        "key": true,
        "val": "cdev_add 写入的起始设备号，与 probe.dev 是同一份值",
        "decl": "dev_t dev"
      },
      {
        "type": "unsigned int",
        "name": "count",
        "key": false,
        "val": "1 (此 heap_cdev 负责的次设备号个数)",
        "decl": "unsigned int count"
      }
    ]
  },
  "kobject": {
    "cat": "chardev",
    "name": "struct kobject (内核对象基类)",
    "loc": "linux/include/linux/kobject.h:64-82",
    "role": "内嵌在 struct cdev 和 struct device 第一字段中，负责引用计数 (kref)、sysfs 目录节点与对象销毁回调。",
    "fields": [
      {
        "type": "const char *",
        "name": "name",
        "key": false,
        "val": "NULL (cdev 默认不单独注册名字; device 则用设备名)",
        "decl": "const char *name"
      },
      {
        "type": "struct list_head",
        "name": "entry",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "所属 kset 链表入口",
        "decl": "struct list_head entry"
      },
      {
        "type": "struct kobject *",
        "name": "parent",
        "key": false,
        "sub": "kobject",
        "subLbl": "▸ parent kobject",
        "val": "可选父级 kobject (cdev_set_parent)",
        "decl": "struct kobject *parent"
      },
      {
        "type": "struct kset *",
        "name": "kset",
        "key": false,
        "val": "NULL / &devices_kset",
        "decl": "struct kset *kset"
      },
      {
        "type": "const struct kobj_type *",
        "name": "ktype",
        "key": true,
        "sub": "kobj_type",
        "subLbl": "▸ 展开 struct kobj_type",
        "val": "&ktype_cdev_default / &device_ktype (包含最终 release 回调)",
        "decl": "const struct kobj_type *ktype"
      },
      {
        "type": "struct kernfs_node *",
        "name": "sd",
        "key": false,
        "val": "sysfs kernfs 节点",
        "decl": "struct kernfs_node *sd"
      },
      {
        "type": "struct kref",
        "name": "kref",
        "key": true,
        "sub": "kref",
        "subLbl": "▸ 展开 struct kref",
        "val": "初始 1; 每次 chrdev_open → cdev_get 递增!",
        "decl": "struct kref kref"
      },
      {
        "type": "unsigned int",
        "name": "state_initialized:1",
        "val": "已初始化位",
        "decl": "unsigned int state_initialized:1"
      },
      {
        "type": "unsigned int",
        "name": "state_in_sysfs:1",
        "val": "已在 sysfs 注册位",
        "decl": "unsigned int state_in_sysfs:1"
      },
      {
        "type": "unsigned int",
        "name": "state_add_uevent_sent:1",
        "val": "已发 add uevent 位",
        "decl": "unsigned int state_add_uevent_sent:1"
      },
      {
        "type": "unsigned int",
        "name": "state_remove_uevent_sent:1",
        "val": "已发 remove uevent 位",
        "decl": "unsigned int state_remove_uevent_sent:1"
      },
      {
        "type": "unsigned int",
        "name": "uevent_suppress:1",
        "val": "抑制 uevent 位",
        "decl": "unsigned int uevent_suppress:1"
      },
      {
        "type": "struct delayed_work",
        "name": "release",
        "key": false,
        "val": "#ifdef CONFIG_DEBUG_KOBJECT_RELEASE",
        "decl": "struct delayed_work release"
      }
    ]
  },
  "kobj_type": {
    "cat": "chardev",
    "name": "struct kobj_type (kobject 类型回调descriptor · 全6成员)",
    "loc": "linux/include/linux/kobject.h:116-123",
    "role": "定义当 kobject->kref 归零时调用哪个 release() 析构函数，以及对应的 sysfs 属性读写组。",
    "fields": [
      {
        "type": "void (*release)( struct kobject *kobj)",
        "name": "release",
        "key": true,
        "val": "★ cdev_default_release() / device_release()",
        "decl": "void (*release)( struct kobject *kobj)"
      },
      {
        "type": "const struct sysfs_ops *",
        "name": "sysfs_ops",
        "key": false,
        "val": "show/store 系统属性转发操作",
        "decl": "const struct sysfs_ops *sysfs_ops"
      },
      {
        "type": "const struct attribute_group **",
        "name": "default_groups",
        "key": false,
        "val": "默认暴露的 sysfs 文件组 (如 dev 属性显示 250:0)",
        "decl": "const struct attribute_group **default_groups"
      },
      {
        "type": "const struct kobj_ns_type_operations * (*child_ns_type)( const struct kobject *kobj)",
        "name": "child_ns_type",
        "key": false,
        "val": "命名空间子类型钩子",
        "decl": "const struct kobj_ns_type_operations * (*child_ns_type)( const struct kobject *kobj)"
      },
      {
        "type": "const void * (*namespace)( const struct kobject *kobj)",
        "name": "namespace",
        "key": false,
        "val": "当前对象所属命名空间指针",
        "decl": "const void * (*namespace)( const struct kobject *kobj)"
      },
      {
        "type": "void (*get_ownership)( const struct kobject *kobj, kuid_t *uid, kgid_t *gid)",
        "name": "get_ownership",
        "key": false,
        "val": "UID/GID 归属查询",
        "decl": "void (*get_ownership)( const struct kobject *kobj, kuid_t *uid, kgid_t *gid)"
      }
    ]
  },
  "device": {
    "cat": "chardev",
    "name": "struct device (设备模型核心抽象 · devtmpfs 创建触发源 · 全 51 条声明, 含 CONFIG 条件字段)",
    "loc": "linux/include/linux/device.h:705-808",
    "role": "device_create() 内部创建此结构体并填入 dev->devt=250:0 + dev->class=dma_heap_class，进而在 device_add() 触发 devtmpfsd 生成 /dev/dma_heap/*！",
    "fields": [
      {
        "type": "struct kobject",
        "name": "kobj",
        "val": "内嵌 kobject：名字/引用计数/sysfs 入口",
        "decl": "struct kobject kobj"
      },
      {
        "type": "struct device *",
        "name": "parent",
        "val": "父设备",
        "decl": "struct device *parent"
      },
      {
        "type": "struct device_private *",
        "name": "p",
        "val": "device core 私有数据（klist_children / knode_*）",
        "decl": "struct device_private *p"
      },
      {
        "type": "const char *",
        "name": "init_name",
        "val": "device_initialize 之前使用的初始名字",
        "decl": "const char *init_name"
      },
      {
        "type": "const struct device_type *",
        "name": "type",
        "val": "设备类型（含 groups / uevent 等回调）",
        "decl": "const struct device_type *type"
      },
      {
        "type": "const struct bus_type *",
        "name": "bus",
        "val": "所属总线",
        "decl": "const struct bus_type *bus"
      },
      {
        "type": "struct device_driver *",
        "name": "driver",
        "val": "已绑定驱动",
        "decl": "struct device_driver *driver"
      },
      {
        "type": "void *",
        "name": "platform_data",
        "val": "平台私有数据（device core 不碰）",
        "decl": "void *platform_data"
      },
      {
        "type": "void *",
        "name": "driver_data",
        "val": "驱动私有数据 dev_set_drvdata/dev_get_drvdata",
        "decl": "void *driver_data"
      },
      {
        "type": "struct mutex",
        "name": "mutex",
        "val": "串行化对本设备驱动的调用",
        "decl": "struct mutex mutex"
      },
      {
        "type": "struct dev_links_info",
        "name": "links",
        "val": "设备链接（supplier/consumer）",
        "decl": "struct dev_links_info links"
      },
      {
        "type": "struct dev_pm_info",
        "name": "power",
        "val": "电源管理状态",
        "decl": "struct dev_pm_info power"
      },
      {
        "type": "struct dev_pm_domain *",
        "name": "pm_domain",
        "val": "PM domain",
        "decl": "struct dev_pm_domain *pm_domain"
      },
      {
        "type": "struct em_perf_domain *",
        "name": "em_pd",
        "val": "#ifdef CONFIG_ENERGY_MODEL",
        "decl": "struct em_perf_domain *em_pd"
      },
      {
        "type": "struct dev_pin_info *",
        "name": "pins",
        "val": "#ifdef CONFIG_PINCTRL",
        "decl": "struct dev_pin_info *pins"
      },
      {
        "type": "struct dev_msi_info",
        "name": "msi",
        "val": "MSI 中断信息",
        "decl": "struct dev_msi_info msi"
      },
      {
        "type": "const struct dma_map_ops *",
        "name": "dma_ops",
        "val": "#ifdef CONFIG_DMA_OPS",
        "decl": "const struct dma_map_ops *dma_ops"
      },
      {
        "type": "u64 *",
        "name": "dma_mask",
        "val": "DMA 位掩码",
        "decl": "u64 *dma_mask"
      },
      {
        "type": "u64",
        "name": "coherent_dma_mask",
        "val": "一致性映射的 DMA 掩码",
        "decl": "u64 coherent_dma_mask"
      },
      {
        "type": "u64",
        "name": "bus_dma_limit",
        "val": "上游 DMA 约束",
        "decl": "u64 bus_dma_limit"
      },
      {
        "type": "const struct bus_dma_region *",
        "name": "dma_range_map",
        "val": "DMA 地址区间映射",
        "decl": "const struct bus_dma_region *dma_range_map"
      },
      {
        "type": "struct device_dma_parameters *",
        "name": "dma_parms",
        "val": "DMA 参数",
        "decl": "struct device_dma_parameters *dma_parms"
      },
      {
        "type": "struct list_head",
        "name": "dma_pools",
        "val": "设备 DMA 池链表",
        "decl": "struct list_head dma_pools"
      },
      {
        "type": "struct dma_coherent_mem *",
        "name": "dma_mem",
        "val": "#ifdef CONFIG_DMA_DECLARE_COHERENT",
        "decl": "struct dma_coherent_mem *dma_mem"
      },
      {
        "type": "struct cma *",
        "name": "cma_area",
        "val": "#ifdef CONFIG_DMA_CMA —— CMA 区域",
        "decl": "struct cma *cma_area"
      },
      {
        "type": "struct io_tlb_mem *",
        "name": "dma_io_tlb_mem",
        "val": "#ifdef CONFIG_SWIOTLB",
        "decl": "struct io_tlb_mem *dma_io_tlb_mem"
      },
      {
        "type": "struct list_head",
        "name": "dma_io_tlb_pools",
        "val": "#ifdef CONFIG_SWIOTLB_DYNAMIC",
        "decl": "struct list_head dma_io_tlb_pools"
      },
      {
        "type": "spinlock_t",
        "name": "dma_io_tlb_lock",
        "val": "#ifdef CONFIG_SWIOTLB_DYNAMIC",
        "decl": "spinlock_t dma_io_tlb_lock"
      },
      {
        "type": "bool",
        "name": "dma_uses_io_tlb",
        "val": "#ifdef CONFIG_SWIOTLB_DYNAMIC",
        "decl": "bool dma_uses_io_tlb"
      },
      {
        "type": "struct dev_archdata",
        "name": "archdata",
        "val": "架构相关附加数据",
        "decl": "struct dev_archdata archdata"
      },
      {
        "type": "struct device_node *",
        "name": "of_node",
        "val": "关联的设备树节点",
        "decl": "struct device_node *of_node"
      },
      {
        "type": "struct fwnode_handle *",
        "name": "fwnode",
        "val": "固件节点（OF/ACPI 统一句柄）",
        "decl": "struct fwnode_handle *fwnode"
      },
      {
        "type": "int",
        "name": "numa_node",
        "val": "#ifdef CONFIG_NUMA —— 就近 NUMA 节点",
        "decl": "int numa_node"
      },
      {
        "type": "dev_t",
        "name": "devt",
        "val": "设备号：创建 sysfs \"dev\" 属性，devtmpfs 据此建节点",
        "decl": "dev_t devt"
      },
      {
        "type": "u32",
        "name": "id",
        "val": "设备实例号",
        "decl": "u32 id"
      },
      {
        "type": "spinlock_t",
        "name": "devres_lock",
        "val": "devres 链表锁",
        "decl": "spinlock_t devres_lock"
      },
      {
        "type": "struct list_head",
        "name": "devres_head",
        "val": "devres 资源链表",
        "decl": "struct list_head devres_head"
      },
      {
        "type": "const struct class *",
        "name": "class",
        "val": "所属 class（/sys/class/<name>）",
        "decl": "const struct class *class"
      },
      {
        "type": "const struct attribute_group **",
        "name": "groups",
        "val": "可选属性组",
        "decl": "const struct attribute_group **groups"
      },
      {
        "type": "void (*release)( struct device *dev)",
        "name": "release",
        "val": "释放回调，引用计数归零时调用",
        "decl": "void (*release)( struct device *dev)"
      },
      {
        "type": "struct iommu_group *",
        "name": "iommu_group",
        "val": "所属 IOMMU group",
        "decl": "struct iommu_group *iommu_group"
      },
      {
        "type": "struct dev_iommu *",
        "name": "iommu",
        "val": "设备私有 IOMMU 数据",
        "decl": "struct dev_iommu *iommu"
      },
      {
        "type": "struct device_physical_location *",
        "name": "physical_location",
        "val": "物理位置信息",
        "decl": "struct device_physical_location *physical_location"
      },
      {
        "type": "enum device_removable",
        "name": "removable",
        "val": "是否可移除",
        "decl": "enum device_removable removable"
      },
      {
        "type": "bool",
        "name": "offline_disabled",
        "val": "bitfield:1",
        "decl": "bool offline_disabled:1"
      },
      {
        "type": "bool",
        "name": "offline",
        "val": "bitfield:1",
        "decl": "bool offline:1"
      },
      {
        "type": "bool",
        "name": "of_node_reused",
        "val": "bitfield:1",
        "decl": "bool of_node_reused:1"
      },
      {
        "type": "bool",
        "name": "state_synced",
        "val": "bitfield:1",
        "decl": "bool state_synced:1"
      },
      {
        "type": "bool",
        "name": "can_match",
        "val": "bitfield:1",
        "decl": "bool can_match:1"
      },
      {
        "type": "bool",
        "name": "dma_coherent",
        "val": "bitfield:1  #if CONFIG_ARCH_HAS_SYNC_DMA_FOR_*",
        "decl": "bool dma_coherent:1"
      },
      {
        "type": "bool",
        "name": "dma_ops_bypass",
        "val": "bitfield:1  #ifdef CONFIG_DMA_OPS_BYPASS",
        "decl": "bool dma_ops_bypass:1"
      }
    ]
  },
  "class": {
    "cat": "chardev",
    "name": "struct class (sysfs /sys/class/<name> 类模型 · 全12成员)",
    "loc": "linux/include/linux/device/class.h:52-72 & drivers/base/class.c:256-279",
    "role": "T0 时 dma_heap_class = class_create(\"dma_heap\") 动态分配此结构体并调用 class_register(cls) 创建内嵌 kset，在 sysfs 立即生成空目录 /sys/class/dma_heap/；随后第491行挂上 devnode=dma_heap_devnode，供 T1 device_create() 生成 /dev/dma_heap/* 与 sysfs 符号链接！",
    "fields": [
      {
        "type": "const char *",
        "name": "name",
        "key": true,
        "val": "★ \"dma_heap\" → 在 /sys/class/ 下注册同名子目录 dma_heap/",
        "decl": "const char *name"
      },
      {
        "type": "const struct attribute_group **",
        "name": "class_groups",
        "key": false,
        "val": "cls 类目录 /sys/class/dma_heap/ 自身的默认属性文件组 (NULL)",
        "decl": "const struct attribute_group **class_groups"
      },
      {
        "type": "const struct attribute_group **",
        "name": "dev_groups",
        "key": false,
        "val": "属于此类的所有设备共有的 sysfs 属性文件组 (NULL)",
        "decl": "const struct attribute_group **dev_groups"
      },
      {
        "type": "int (*dev_uevent)( const struct device *dev, struct kobj_uevent_env *env)",
        "name": "dev_uevent",
        "key": false,
        "val": "uevent 环境变量补充回调",
        "decl": "int (*dev_uevent)( const struct device *dev, struct kobj_uevent_env *env)"
      },
      {
        "type": "char * (*devnode)( const struct device *dev, umode_t *mode)",
        "name": "devnode",
        "key": true,
        "val": "★ dma-heap.c:491 赋值为 dma_heap_devnode()，返回 \"dma_heap/%s\" 给 devtmpfs/udev 建子路径!",
        "decl": "char * (*devnode)( const struct device *dev, umode_t *mode)"
      },
      {
        "type": "void (*class_release)( const struct class *class)",
        "name": "class_release",
        "key": false,
        "val": "class_create_release() (class_destroy 时 kfree(cls))",
        "decl": "void (*class_release)( const struct class *class)"
      },
      {
        "type": "void (*dev_release)( struct device *dev)",
        "name": "dev_release",
        "key": false,
        "val": "属于此类的设备默认 release 释放回调",
        "decl": "void (*dev_release)( struct device *dev)"
      },
      {
        "type": "int (*shutdown_pre)( struct device *dev)",
        "name": "shutdown_pre",
        "key": false,
        "val": "关机流程先于总线 shutdown 的钩子",
        "decl": "int (*shutdown_pre)( struct device *dev)"
      },
      {
        "type": "const struct kobj_ns_type_operations *",
        "name": "ns_type",
        "key": false,
        "val": "网络/IPC 等命名空间 sysfs 标签操作",
        "decl": "const struct kobj_ns_type_operations *ns_type"
      },
      {
        "type": "const void * (*namespace)( const struct device *dev)",
        "name": "namespace",
        "key": false,
        "val": "获取设备所属 namespace 标签",
        "decl": "const void * (*namespace)( const struct device *dev)"
      },
      {
        "type": "void (*get_ownership)( const struct device *dev, kuid_t *uid, kgid_t *gid)",
        "name": "get_ownership",
        "key": false,
        "val": "自定义 sysfs 条目 uid/gid 归属权",
        "decl": "void (*get_ownership)( const struct device *dev, kuid_t *uid, kgid_t *gid)"
      },
      {
        "type": "const struct dev_pm_ops *",
        "name": "pm",
        "key": false,
        "val": "类级电源管理回调表",
        "decl": "const struct dev_pm_ops *pm"
      }
    ]
  },
  "subsys_private": {
    "cat": "chardev",
    "name": "struct subsys_private (class_register 后台 sysfs 目录核心 · 全14成员)",
    "loc": "linux/drivers/base/base.h:42-60 & drivers/base/class.c:178-215",
    "role": "Kernel 6.6 把 sysfs 状态拆离出 struct class：class_register() 分配本结构体，令 subsys.kobj.kset = class_kset 后调 kset_register(&cp->subsys)，从而在 sysfs 真正建出 /sys/class/dma_heap/ 目录，并通过 klist_devices 追踪所有 device_create() 注册进来的设备！",
    "fields": [
      {
        "type": "struct kset",
        "name": "subsys",
        "key": true,
        "sub": "kset",
        "subLbl": "▸ 展开 struct kset (/sys/class/dma_heap)",
        "val": "★ subsys.kobj.kset = class_kset → kset_register() 在 sysfs 建出 /sys/class/dma_heap/",
        "decl": "struct kset subsys"
      },
      {
        "type": "struct kset *",
        "name": "devices_kset",
        "key": false,
        "sub": "kset",
        "subLbl": "▸ 展开 devices_kset",
        "val": "子系统内设备所属 kset",
        "decl": "struct kset *devices_kset"
      },
      {
        "type": "struct list_head",
        "name": "interfaces",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "注册到此类的 class_interface 监听者链表",
        "decl": "struct list_head interfaces"
      },
      {
        "type": "struct mutex",
        "name": "mutex",
        "key": false,
        "sub": "mutex",
        "subLbl": "▸ 展开 struct mutex",
        "val": "保护 klist_devices / interfaces 并发增删",
        "decl": "struct mutex mutex"
      },
      {
        "type": "struct kset *",
        "name": "drivers_kset",
        "key": false,
        "sub": "kset",
        "subLbl": "▸ 展开 drivers_kset",
        "val": "总线使用，class 下为 NULL",
        "decl": "struct kset *drivers_kset"
      },
      {
        "type": "struct klist",
        "name": "klist_devices",
        "key": true,
        "val": "★ 串起通过 device_create(dma_heap_class, ...) 加入的全部 4 个 heap device!",
        "decl": "struct klist klist_devices"
      },
      {
        "type": "struct klist",
        "name": "klist_drivers",
        "key": false,
        "val": "总线上的驱动 klist",
        "decl": "struct klist klist_drivers"
      },
      {
        "type": "struct blocking_notifier_head",
        "name": "bus_notifier",
        "key": false,
        "val": "设备添加/移除阻塞通知链",
        "decl": "struct blocking_notifier_head bus_notifier"
      },
      {
        "type": "unsigned int :1",
        "name": "drivers_autoprobe",
        "key": false,
        "val": "1-bit 自动探测标志",
        "decl": "unsigned int :1 drivers_autoprobe"
      },
      {
        "type": "const struct bus_type *",
        "name": "bus",
        "key": false,
        "val": "反向指针：若是总线则为 bus_type，class 时为 NULL",
        "decl": "const struct bus_type *bus"
      },
      {
        "type": "struct device *",
        "name": "dev_root",
        "key": false,
        "sub": "device",
        "subLbl": "▸ 展开 struct device",
        "val": "可选总线根虚拟设备",
        "decl": "struct device *dev_root"
      },
      {
        "type": "struct kset",
        "name": "glue_dirs",
        "key": false,
        "sub": "kset",
        "subLbl": "▸ 展开 glue_dirs",
        "val": "class 胶水目录 kset",
        "decl": "struct kset glue_dirs"
      },
      {
        "type": "const struct class *",
        "name": "class",
        "key": true,
        "sub": "class",
        "subLbl": "▸ 展开所属 struct class",
        "val": "★ 指回外层公开句柄 dma_heap_class!",
        "decl": "const struct class *class"
      },
      {
        "type": "struct lock_class_key",
        "name": "lock_key",
        "key": false,
        "val": "lockdep 死锁检测动态 key",
        "decl": "struct lock_class_key lock_key"
      }
    ]
  },
  "kset": {
    "cat": "chardev",
    "name": "struct kset (sysfs 子目录容器节点 · 全4成员)",
    "loc": "linux/include/linux/kobject.h:168-173",
    "role": "kset 是带子链表与 uevent_ops 的 kobject 容器：kset_register() 调用 kobject_add_internal() 在 sysfs 创建一个真实目录节点（如 /sys/class/dma_heap/）！",
    "fields": [
      {
        "type": "struct list_head",
        "name": "list",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "所有归属本 kset 的子 kobject 双向链表",
        "decl": "struct list_head list"
      },
      {
        "type": "spinlock_t",
        "name": "list_lock",
        "key": false,
        "val": "保护子对象链表增删的自旋锁",
        "decl": "spinlock_t list_lock"
      },
      {
        "type": "struct kobject",
        "name": "kobj",
        "key": true,
        "sub": "kobject",
        "subLbl": "▸ 展开内嵌 struct kobject",
        "val": "★ 内嵌 kobject：name=\"dma_heap\", parent=&class_kset->kobj → sysfs 目录实体的根!",
        "decl": "struct kobject kobj"
      },
      {
        "type": "const struct kset_uevent_ops *",
        "name": "uevent_ops",
        "key": false,
        "val": "向用户态 udev/mdev 过滤、补充 KOBJ_ADD/REMOVE 环境变量的回调集",
        "decl": "const struct kset_uevent_ops *uevent_ops"
      }
    ]
  },
  "file": {
    "cat": "vfs",
    "name": "struct file (第3列 · 每次 open() 动态分配的打开实例)",
    "loc": "linux/include/linux/fs.h:992-1031 & fs/open.c:932-951",
    "role": "注意与 devtmpfs 区分！struct file 不属于 devtmpfs 磁盘/树；每次进程调用 open() 才在 VFS 现场分配一份，用 f_path/f_inode 连回 devtmpfs，用 f_op 指明当前文件操作表。",
    "fields": [
      {
        "type": "struct llist_node",
        "name": "f_llist",
        "val": "延迟 fput 链表 —— 匿名 union 成员 1/3",
        "decl": "struct llist_node f_llist"
      },
      {
        "type": "struct rcu_head",
        "name": "f_rcuhead",
        "val": "RCU 延迟释放 —— 匿名 union 成员 2/3",
        "decl": "struct rcu_head f_rcuhead"
      },
      {
        "type": "unsigned int",
        "name": "f_iocb_flags",
        "val": "IOCB 标志 —— 匿名 union 成员 3/3",
        "decl": "unsigned int f_iocb_flags"
      },
      {
        "type": "spinlock_t",
        "name": "f_lock",
        "key": false,
        "val": "保护 f_ep / f_flags 自旋锁",
        "decl": "spinlock_t f_lock"
      },
      {
        "type": "fmode_t",
        "name": "f_mode",
        "key": true,
        "val": "FMODE_READ | FMODE_WRITE | FMODE_OPENED",
        "decl": "fmode_t f_mode"
      },
      {
        "type": "atomic_long_t",
        "name": "f_count",
        "key": false,
        "val": "1 (dup/fork 时原子加 1，close 归零释放)",
        "decl": "atomic_long_t f_count"
      },
      {
        "type": "struct mutex",
        "name": "f_pos_lock",
        "key": false,
        "sub": "mutex",
        "subLbl": "▸ 展开 struct mutex",
        "val": "读写偏移量互斥锁",
        "decl": "struct mutex f_pos_lock"
      },
      {
        "type": "loff_t",
        "name": "f_pos",
        "key": false,
        "val": "0 (当前文件读写偏移)",
        "decl": "loff_t f_pos"
      },
      {
        "type": "unsigned int",
        "name": "f_flags",
        "key": false,
        "val": "O_RDWR | O_CLOEXEC",
        "decl": "unsigned int f_flags"
      },
      {
        "type": "struct fown_struct",
        "name": "f_owner",
        "key": false,
        "val": "异步通知 SIGIO 所属进程",
        "decl": "struct fown_struct f_owner"
      },
      {
        "type": "const struct cred *",
        "name": "f_cred",
        "key": false,
        "val": "调用 open() 时的进程凭证",
        "decl": "const struct cred *f_cred"
      },
      {
        "type": "struct file_ra_state",
        "name": "f_ra",
        "key": false,
        "val": "页缓存预读窗口 (字符设备不用)",
        "decl": "struct file_ra_state f_ra"
      },
      {
        "type": "struct path",
        "name": "f_path",
        "key": true,
        "sub": "path",
        "subLbl": "▸ 展开 struct path (连列1)",
        "val": "★ { mnt: devtmpfs, dentry: \"carveout-heap\" }",
        "decl": "struct path f_path"
      },
      {
        "type": "struct inode *",
        "name": "f_inode",
        "key": true,
        "sub": "inode",
        "subLbl": "▸ 展开 struct inode (连列2)",
        "val": "★ 指向 devtmpfs 里的 inode (i_rdev=250:0)",
        "decl": "struct inode *f_inode"
      },
      {
        "type": "const struct file_operations *",
        "name": "f_op",
        "key": true,
        "sub": "file_operations",
        "subLbl": "▸ 展开 f_op 操作表",
        "val": "★ S2先放 &def_chr_fops → S4 换表为 &dma_heap_fops!",
        "decl": "const struct file_operations *f_op"
      },
      {
        "type": "u64",
        "name": "f_version",
        "key": false,
        "val": "0",
        "decl": "u64 f_version"
      },
      {
        "type": "void *",
        "name": "f_security",
        "key": false,
        "val": "#ifdef CONFIG_SECURITY 安全模块上下文",
        "decl": "void *f_security"
      },
      {
        "type": "void *",
        "name": "private_data",
        "key": true,
        "sub": "dma_heap",
        "subLbl": "▸ 展开 struct dma_heap",
        "val": "★ S4 dma_heap_open() 绑定为 struct dma_heap *heap!",
        "decl": "void *private_data"
      },
      {
        "type": "struct hlist_head *",
        "name": "f_ep",
        "key": false,
        "val": "#ifdef CONFIG_EPOLL epoll 事件挂点",
        "decl": "struct hlist_head *f_ep"
      },
      {
        "type": "struct address_space *",
        "name": "f_mapping",
        "key": false,
        "val": "&inode->i_data",
        "decl": "struct address_space *f_mapping"
      },
      {
        "type": "errseq_t",
        "name": "f_wb_err",
        "key": false,
        "val": "回写错误标记",
        "decl": "errseq_t f_wb_err"
      },
      {
        "type": "errseq_t",
        "name": "f_sb_err",
        "key": false,
        "val": "syncfs 错误标记",
        "decl": "errseq_t f_sb_err"
      }
    ]
  },
  "path": {
    "cat": "vfs",
    "name": "struct path (挂载点 + 目录项二元组)",
    "loc": "linux/include/linux/path.h:8-11",
    "role": "VFS 精确定位文件的标准句柄对：哪个挂载树(mnt)下的哪个目录节点(dentry)。",
    "fields": [
      {
        "type": "struct vfsmount *",
        "name": "mnt",
        "key": true,
        "sub": "vfsmount",
        "subLbl": "▸ 展开 struct vfsmount",
        "val": "指向 devtmpfs 挂载实例 (mnt_root=/dev)",
        "decl": "struct vfsmount *mnt"
      },
      {
        "type": "struct dentry *",
        "name": "dentry",
        "key": true,
        "sub": "dentry",
        "subLbl": "▸ 展开 struct dentry (列1)",
        "val": "★ 指向路径终点 \"carveout-heap\" 的 dentry",
        "decl": "struct dentry *dentry"
      }
    ]
  },
  "vfsmount": {
    "cat": "vfs",
    "name": "struct vfsmount (文件系统挂载实例)",
    "loc": "linux/include/linux/mount.h:70-75 & devtmpfs.c:64",
    "role": "表示 devtmpfs 挂到 /dev 或 tmpfs 挂到 / 的挂载记录。",
    "fields": [
      {
        "type": "struct dentry *",
        "name": "mnt_root",
        "key": true,
        "sub": "dentry",
        "subLbl": "▸ 挂载点根目录 dentry",
        "val": "devtmpfs 的根 dentry (/dev)",
        "decl": "struct dentry *mnt_root"
      },
      {
        "type": "struct super_block *",
        "name": "mnt_sb",
        "key": true,
        "sub": "super_block",
        "subLbl": "▸ 展开 super_block",
        "val": "指向 devtmpfs (shmem/ramfs) super_block",
        "decl": "struct super_block *mnt_sb"
      },
      {
        "type": "int",
        "name": "mnt_flags",
        "key": false,
        "val": "DEVTMPFS_MFLAGS (devtmpfs.c:35-38)",
        "decl": "int mnt_flags"
      },
      {
        "type": "struct mnt_idmap *",
        "name": "mnt_idmap",
        "key": false,
        "val": "&nop_mnt_idmap",
        "decl": "struct mnt_idmap *mnt_idmap"
      }
    ]
  },
  "dentry": {
    "cat": "vfs",
    "name": "struct dentry (第1列 · VFS 目录项缓存节点 · 全 19 条声明（含 2 个匿名 union + 1 个具名 union d_u）",
    "loc": "linux/include/linux/dcache.h:82-114",
    "role": "属于 VFS dcache（由 devtmpfs/tmpfs 在 vfs_mknod→d_instantiate 建出）。注意：它只负责“名字树与父子层级”，没有设备号，也没有驱动 fops！",
    "fields": [
      {
        "type": "unsigned int",
        "name": "d_flags",
        "key": false,
        "val": "DCACHE_* (lookup_fast 等缓存标志)",
        "decl": "unsigned int d_flags"
      },
      {
        "type": "seqcount_spinlock_t",
        "name": "d_seq",
        "key": false,
        "val": "RCU-walk 无锁路径查找序列号",
        "decl": "seqcount_spinlock_t d_seq"
      },
      {
        "type": "struct hlist_bl_node",
        "name": "d_hash",
        "key": false,
        "val": "挂入全局 dentry_hashtable，按 (父dentry, name) O(1) 命中!",
        "decl": "struct hlist_bl_node d_hash"
      },
      {
        "type": "struct dentry *",
        "name": "d_parent",
        "key": true,
        "sub": "dentry",
        "subLbl": "▸ 上级目录 dentry",
        "val": "指向上一级 \"dma_heap/\" 目录 dentry",
        "decl": "struct dentry *d_parent"
      },
      {
        "type": "struct qstr",
        "name": "d_name",
        "key": true,
        "sub": "qstr",
        "subLbl": "▸ 展开 struct qstr",
        "val": "★ 存当前段文件名 \"carveout-heap\" 及哈希值",
        "decl": "struct qstr d_name"
      },
      {
        "type": "struct inode *",
        "name": "d_inode",
        "key": true,
        "sub": "inode",
        "subLbl": "▸ 展开 struct inode (去列2!)",
        "val": "★ 通往第2列的指针！指向包含 i_rdev=250:0 的 inode",
        "decl": "struct inode *d_inode"
      },
      {
        "type": "unsigned char",
        "name": "d_iname[DNAME_INLINE_LEN]",
        "key": false,
        "val": "短名内联数组 (\"carveout-heap\" 直接放这里)",
        "decl": "unsigned char d_iname[DNAME_INLINE_LEN]"
      },
      {
        "type": "struct lockref",
        "name": "d_lockref",
        "key": false,
        "val": "dentry 引用计数 + 锁",
        "decl": "struct lockref d_lockref"
      },
      {
        "type": "const struct dentry_operations *",
        "name": "d_op",
        "key": false,
        "val": "文件系统目录项操作钩子",
        "decl": "const struct dentry_operations *d_op"
      },
      {
        "type": "struct super_block *",
        "name": "d_sb",
        "key": true,
        "sub": "super_block",
        "subLbl": "▸ 展开 super_block (属谁)",
        "val": "★ 表明该 dentry 隶属于 devtmpfs (还是 /tmp tmpfs)",
        "decl": "struct super_block *d_sb"
      },
      {
        "type": "unsigned long",
        "name": "d_time",
        "key": false,
        "val": "d_revalidate 时间戳",
        "decl": "unsigned long d_time"
      },
      {
        "type": "void *",
        "name": "d_fsdata",
        "key": false,
        "val": "文件系统私有数据",
        "decl": "void *d_fsdata"
      },
      {
        "type": "struct list_head",
        "name": "d_lru",
        "val": "LRU 链表 —— 匿名 union A 成员 1/2",
        "decl": "struct list_head d_lru"
      },
      {
        "type": "wait_queue_head_t *",
        "name": "d_wait",
        "val": "in-lookup 等待队列 —— 匿名 union A 成员 2/2",
        "decl": "wait_queue_head_t *d_wait"
      },
      {
        "type": "struct list_head",
        "name": "d_child",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂在父目录 d_parent->d_subdirs 上的链表节点",
        "decl": "struct list_head d_child"
      },
      {
        "type": "struct list_head",
        "name": "d_subdirs",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "若本节点是目录，挂载其下所有子项 dentry",
        "decl": "struct list_head d_subdirs"
      },
      {
        "type": "struct hlist_node",
        "name": "d_alias",
        "val": "inode alias 链表 —— 具名 union d_u 成员 1/3",
        "decl": "struct hlist_node d_alias"
      },
      {
        "type": "struct hlist_bl_node",
        "name": "d_in_lookup_hash",
        "val": "仅 in-lookup 用 —— 具名 union d_u 成员 2/3",
        "decl": "struct hlist_bl_node d_in_lookup_hash"
      },
      {
        "type": "struct rcu_head",
        "name": "d_rcu",
        "val": "RCU 延迟释放 —— 具名 union d_u 成员 3/3",
        "decl": "struct rcu_head d_rcu"
      }
    ]
  },
  "qstr": {
    "cat": "vfs",
    "name": "struct qstr (VFS 哈希加速文件名)",
    "loc": "linux/include/linux/dcache.h:49-57",
    "role": "dentry_hashtable 查找时把字符串指针与提前算好的 hash+len 打包在一起。",
    "fields": [
      {
        "type": "u32",
        "name": "hash",
        "val": "HASH_LEN_DECLARE 展开(little endian) —— 匿名 struct 成员 1/2",
        "decl": "u32 hash"
      },
      {
        "type": "u32",
        "name": "len",
        "val": "HASH_LEN_DECLARE 展开(little endian) —— 匿名 struct 成员 2/2",
        "decl": "u32 len"
      },
      {
        "type": "u64",
        "name": "hash_len",
        "val": "hash+len 的 64bit 整体读写别名 —— 匿名 union 成员 2/2",
        "decl": "u64 hash_len"
      },
      {
        "type": "const unsigned char *",
        "name": "name",
        "key": true,
        "val": "\"carveout-heap\"",
        "decl": "const unsigned char *name"
      }
    ]
  },
  "inode": {
    "cat": "vfs",
    "name": "struct inode (第2列 · devtmpfs/VFS 索引节点 · 全 61 条声明（含 4 个匿名 union）（含 4 个匿名 union）, 含 CONFIG 条件字段)",
    "loc": "linux/include/linux/fs.h:639-749 & fs/inode.c:2336",
    "role": "由 device_create → devtmpfs handle_create → vfs_mknod → init_special_inode 创建并静态留在内存中。它是 Path 与字符设备号 (i_rdev) 的结合点！",
    "fields": [
      {
        "type": "umode_t",
        "name": "i_mode",
        "key": true,
        "val": "S_IFCHR | 0600 (标明这是字符设备文件!)",
        "decl": "umode_t i_mode"
      },
      {
        "type": "unsigned short",
        "name": "i_opflags",
        "key": false,
        "val": "inode 支持的操作标志",
        "decl": "unsigned short i_opflags"
      },
      {
        "type": "kuid_t",
        "name": "i_uid",
        "key": false,
        "val": "0 (root)",
        "decl": "kuid_t i_uid"
      },
      {
        "type": "kgid_t",
        "name": "i_gid",
        "key": false,
        "val": "0 (root)",
        "decl": "kgid_t i_gid"
      },
      {
        "type": "unsigned int",
        "name": "i_flags",
        "key": false,
        "val": "S_NOATIME 等挂载/节点标志",
        "decl": "unsigned int i_flags"
      },
      {
        "type": "struct posix_acl *",
        "name": "i_acl",
        "key": false,
        "val": "#ifdef CONFIG_FS_POSIX_ACL",
        "decl": "struct posix_acl *i_acl"
      },
      {
        "type": "struct posix_acl *",
        "name": "i_default_acl",
        "key": false,
        "val": "#ifdef CONFIG_FS_POSIX_ACL",
        "decl": "struct posix_acl *i_default_acl"
      },
      {
        "type": "const struct inode_operations *",
        "name": "i_op",
        "key": false,
        "val": "devtmpfs/ramfs 特殊文件 inode_operations",
        "decl": "const struct inode_operations *i_op"
      },
      {
        "type": "struct super_block *",
        "name": "i_sb",
        "key": true,
        "sub": "super_block",
        "subLbl": "▸ 展开 super_block",
        "val": "★ 指向 devtmpfs super_block",
        "decl": "struct super_block *i_sb"
      },
      {
        "type": "struct address_space *",
        "name": "i_mapping",
        "key": false,
        "val": "指向 &inode->i_data",
        "decl": "struct address_space *i_mapping"
      },
      {
        "type": "void *",
        "name": "i_security",
        "key": false,
        "val": "#ifdef CONFIG_SECURITY",
        "decl": "void *i_security"
      },
      {
        "type": "unsigned long",
        "name": "i_ino",
        "key": false,
        "val": "devtmpfs 自动递增的 inode 号",
        "decl": "unsigned long i_ino"
      },
      {
        "type": "const unsigned int",
        "name": "i_nlink",
        "val": "1 (硬链接数) —— 匿名 union A 成员 1/2",
        "decl": "const unsigned int i_nlink"
      },
      {
        "type": "unsigned int",
        "name": "__i_nlink",
        "val": "可写别名 —— 匿名 union A 成员 2/2",
        "decl": "unsigned int __i_nlink"
      },
      {
        "type": "dev_t",
        "name": "i_rdev",
        "key": true,
        "val": "★ MKDEV(250, 0) = 250:0！跨往 cdev_map 唯一依据",
        "decl": "dev_t i_rdev"
      },
      {
        "type": "loff_t",
        "name": "i_size",
        "key": false,
        "val": "0 (字符设备节点大小为 0)",
        "decl": "loff_t i_size"
      },
      {
        "type": "struct timespec64",
        "name": "i_atime",
        "key": false,
        "val": "最后访问时间",
        "decl": "struct timespec64 i_atime"
      },
      {
        "type": "struct timespec64",
        "name": "i_mtime",
        "key": false,
        "val": "最后修改时间",
        "decl": "struct timespec64 i_mtime"
      },
      {
        "type": "struct timespec64",
        "name": "__i_ctime",
        "key": false,
        "val": "创建时间",
        "decl": "struct timespec64 __i_ctime"
      },
      {
        "type": "spinlock_t",
        "name": "i_lock",
        "key": false,
        "val": "保护 i_cdev 缓存写入 / i_state / i_blocks",
        "decl": "spinlock_t i_lock"
      },
      {
        "type": "unsigned short",
        "name": "i_bytes",
        "key": false,
        "val": "0",
        "decl": "unsigned short i_bytes"
      },
      {
        "type": "u8",
        "name": "i_blkbits",
        "key": false,
        "val": "12 (PAGE_SHIFT)",
        "decl": "u8 i_blkbits"
      },
      {
        "type": "u8",
        "name": "i_write_hint",
        "key": false,
        "val": "0",
        "decl": "u8 i_write_hint"
      },
      {
        "type": "blkcnt_t",
        "name": "i_blocks",
        "key": false,
        "val": "0",
        "decl": "blkcnt_t i_blocks"
      },
      {
        "type": "seqcount_t",
        "name": "i_size_seqcount",
        "key": false,
        "val": "#ifdef __NEED_I_SIZE_ORDERED",
        "decl": "seqcount_t i_size_seqcount"
      },
      {
        "type": "unsigned long",
        "name": "i_state",
        "key": false,
        "val": "inode 脏/新建状态位",
        "decl": "unsigned long i_state"
      },
      {
        "type": "struct rw_semaphore",
        "name": "i_rwsem",
        "key": false,
        "val": "目录/读写锁",
        "decl": "struct rw_semaphore i_rwsem"
      },
      {
        "type": "unsigned long",
        "name": "dirtied_when",
        "key": false,
        "val": "首次变脏 jiffies",
        "decl": "unsigned long dirtied_when"
      },
      {
        "type": "unsigned long",
        "name": "dirtied_time_when",
        "key": false,
        "val": "时间戳变脏 jiffies",
        "decl": "unsigned long dirtied_time_when"
      },
      {
        "type": "struct hlist_node",
        "name": "i_hash",
        "key": false,
        "val": "inode 哈希表节点",
        "decl": "struct hlist_node i_hash"
      },
      {
        "type": "struct list_head",
        "name": "i_io_list",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "backing dev IO 链表",
        "decl": "struct list_head i_io_list"
      },
      {
        "type": "struct bdi_writeback *",
        "name": "i_wb",
        "val": "#ifdef CONFIG_CGROUP_WRITEBACK 关联 cgroup wb",
        "decl": "struct bdi_writeback *i_wb"
      },
      {
        "type": "int",
        "name": "i_wb_frn_winner",
        "val": "外部 inode 检测",
        "decl": "int i_wb_frn_winner"
      },
      {
        "type": "u16",
        "name": "i_wb_frn_avg_time",
        "val": "",
        "decl": "u16 i_wb_frn_avg_time"
      },
      {
        "type": "u16",
        "name": "i_wb_frn_history",
        "val": "",
        "decl": "u16 i_wb_frn_history"
      },
      {
        "type": "struct list_head",
        "name": "i_lru",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "inode LRU 链表",
        "decl": "struct list_head i_lru"
      },
      {
        "type": "struct list_head",
        "name": "i_sb_list",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂在 super_block->s_inodes",
        "decl": "struct list_head i_sb_list"
      },
      {
        "type": "struct list_head",
        "name": "i_wb_list",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "writeback 链表",
        "decl": "struct list_head i_wb_list"
      },
      {
        "type": "struct hlist_head",
        "name": "i_dentry",
        "val": "反指所有绑定到本 inode 的 dentry —— 匿名 union B 成员 1/2",
        "decl": "struct hlist_head i_dentry"
      },
      {
        "type": "struct rcu_head",
        "name": "i_rcu",
        "val": "RCU 延迟释放 —— 匿名 union B 成员 2/2",
        "decl": "struct rcu_head i_rcu"
      },
      {
        "type": "atomic64_t",
        "name": "i_version",
        "key": false,
        "val": "版本号",
        "decl": "atomic64_t i_version"
      },
      {
        "type": "atomic64_t",
        "name": "i_sequence",
        "key": false,
        "val": "futex 序列",
        "decl": "atomic64_t i_sequence"
      },
      {
        "type": "atomic_t",
        "name": "i_count",
        "key": false,
        "val": "内存引用计数",
        "decl": "atomic_t i_count"
      },
      {
        "type": "atomic_t",
        "name": "i_dio_count",
        "key": false,
        "val": "0",
        "decl": "atomic_t i_dio_count"
      },
      {
        "type": "atomic_t",
        "name": "i_writecount",
        "key": false,
        "val": "写打开计数",
        "decl": "atomic_t i_writecount"
      },
      {
        "type": "atomic_t",
        "name": "i_readcount",
        "key": false,
        "val": "只读打开计数",
        "decl": "atomic_t i_readcount"
      },
      {
        "type": "const struct file_operations *",
        "name": "i_fop",
        "key": true,
        "sub": "file_operations",
        "subLbl": "▸ 展开 def_chr_fops",
        "val": "★ init_special_inode 写入统一跳板 &def_chr_fops! —— 匿名 union C 成员 1/2",
        "decl": "const struct file_operations *i_fop"
      },
      {
        "type": "void (*free_inode)(struct inode *)",
        "name": "free_inode",
        "val": "自定义 inode 释放钩子 —— 匿名 union C 成员 2/2",
        "decl": "void (*free_inode)(struct inode *)"
      },
      {
        "type": "struct file_lock_context *",
        "name": "i_flctx",
        "key": false,
        "val": "文件锁上下文",
        "decl": "struct file_lock_context *i_flctx"
      },
      {
        "type": "struct address_space",
        "name": "i_data",
        "key": false,
        "val": "默认页缓存结构",
        "decl": "struct address_space i_data"
      },
      {
        "type": "struct list_head",
        "name": "i_devices",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "与 cdev->list 互连",
        "decl": "struct list_head i_devices"
      },
      {
        "type": "struct cdev *",
        "name": "i_cdev",
        "key": true,
        "sub": "cdev",
        "subLbl": "▸ 展开缓存 struct cdev",
        "val": "★ 未open前=NULL; 首次 chrdev_open 后缓存=&heap->heap_cdev! —— 匿名 union D 成员 2/4",
        "decl": "struct cdev *i_cdev"
      },
      {
        "type": "struct pipe_inode_info *",
        "name": "i_pipe",
        "val": "管道 inode 私有数据 —— 匿名 union D 成员 1/4",
        "decl": "struct pipe_inode_info *i_pipe"
      },
      {
        "type": "char *",
        "name": "i_link",
        "val": "快速符号链接目标串 —— 匿名 union D 成员 3/4",
        "decl": "char *i_link"
      },
      {
        "type": "unsigned",
        "name": "i_dir_seq",
        "val": "目录并发修改序列号 —— 匿名 union D 成员 4/4",
        "decl": "unsigned i_dir_seq"
      },
      {
        "type": "__u32",
        "name": "i_generation",
        "key": false,
        "val": "0",
        "decl": "__u32 i_generation"
      },
      {
        "type": "__u32",
        "name": "i_fsnotify_mask",
        "val": "#ifdef CONFIG_FSNOTIFY",
        "decl": "__u32 i_fsnotify_mask"
      },
      {
        "type": "struct fsnotify_mark_connector __rcu *",
        "name": "i_fsnotify_marks",
        "val": "#ifdef CONFIG_FSNOTIFY",
        "decl": "struct fsnotify_mark_connector __rcu *i_fsnotify_marks"
      },
      {
        "type": "struct fscrypt_info *",
        "name": "i_crypt_info",
        "key": false,
        "val": "#ifdef CONFIG_FS_ENCRYPTION",
        "decl": "struct fscrypt_info *i_crypt_info"
      },
      {
        "type": "struct fsverity_info *",
        "name": "i_verity_info",
        "key": false,
        "val": "#ifdef CONFIG_FS_VERITY",
        "decl": "struct fsverity_info *i_verity_info"
      },
      {
        "type": "void *",
        "name": "i_private",
        "key": false,
        "val": "devtmpfs 中写入 &thread (devtmpfs.c:233)",
        "decl": "void *i_private"
      }
    ]
  },
  "super_block": {
    "cat": "vfs",
    "name": "struct super_block (文件系统超级块 · devtmpfs 真身 · 全 63 条声明（CONFIG 条件字段 18 条）",
    "loc": "linux/include/linux/fs.h:1188-1315",
    "role": "区分“这个路径和 inode 到底属于谁”：/dev/dma_heap/* 的 s_type->name = \"devtmpfs\"，而 /tmp/alias_heap 是 \"tmpfs\"。",
    "fields": [
      {
        "type": "struct list_head",
        "name": "s_list",
        "val": "必须放在第一位：所有 sb 的全局链表",
        "decl": "struct list_head s_list"
      },
      {
        "type": "dev_t",
        "name": "s_dev",
        "val": "搜索索引设备号（devtmpfs 用）",
        "decl": "dev_t s_dev"
      },
      {
        "type": "struct hlist_node",
        "name": "s_instances",
        "val": "挂入 file_system_type->fs_supers 哈希",
        "decl": "struct hlist_node s_instances"
      },
      {
        "type": "unsigned char",
        "name": "s_blocksize_bits",
        "val": "块大小位数",
        "decl": "unsigned char s_blocksize_bits"
      },
      {
        "type": "unsigned long",
        "name": "s_blocksize",
        "val": "块大小",
        "decl": "unsigned long s_blocksize"
      },
      {
        "type": "loff_t",
        "name": "s_maxbytes",
        "val": "单文件最大字节数",
        "decl": "loff_t s_maxbytes"
      },
      {
        "type": "struct file_system_type *",
        "name": "s_type",
        "val": "文件系统类型",
        "decl": "struct file_system_type *s_type"
      },
      {
        "type": "const struct super_operations *",
        "name": "s_op",
        "val": "超级块操作",
        "decl": "const struct super_operations *s_op"
      },
      {
        "type": "const struct dquot_operations *",
        "name": "dq_op",
        "val": "磁盘配额操作",
        "decl": "const struct dquot_operations *dq_op"
      },
      {
        "type": "const struct quotactl_ops *",
        "name": "s_qcop",
        "val": "配额控制操作",
        "decl": "const struct quotactl_ops *s_qcop"
      },
      {
        "type": "const struct export_operations *",
        "name": "s_export_op",
        "val": "导出操作（NFS 等）",
        "decl": "const struct export_operations *s_export_op"
      },
      {
        "type": "unsigned long",
        "name": "s_flags",
        "val": "挂载标志",
        "decl": "unsigned long s_flags"
      },
      {
        "type": "unsigned long",
        "name": "s_iflags",
        "val": "内部 SB_I_* 标志",
        "decl": "unsigned long s_iflags"
      },
      {
        "type": "unsigned long",
        "name": "s_magic",
        "val": "魔数",
        "decl": "unsigned long s_magic"
      },
      {
        "type": "struct dentry *",
        "name": "s_root",
        "val": "根 dentry",
        "decl": "struct dentry *s_root"
      },
      {
        "type": "struct rw_semaphore",
        "name": "s_umount",
        "val": "卸载/挂载读写信号量",
        "decl": "struct rw_semaphore s_umount"
      },
      {
        "type": "int",
        "name": "s_count",
        "val": "引用计数",
        "decl": "int s_count"
      },
      {
        "type": "atomic_t",
        "name": "s_active",
        "val": "活动引用",
        "decl": "atomic_t s_active"
      },
      {
        "type": "void *",
        "name": "s_security",
        "val": "#ifdef CONFIG_SECURITY",
        "decl": "void *s_security"
      },
      {
        "type": "const struct xattr_handler **",
        "name": "s_xattr",
        "val": "xattr 处理器数组",
        "decl": "const struct xattr_handler **s_xattr"
      },
      {
        "type": "const struct fscrypt_operations *",
        "name": "s_cop",
        "val": "#ifdef CONFIG_FS_ENCRYPTION",
        "decl": "const struct fscrypt_operations *s_cop"
      },
      {
        "type": "struct fscrypt_keyring *",
        "name": "s_master_keys",
        "val": "#ifdef CONFIG_FS_ENCRYPTION",
        "decl": "struct fscrypt_keyring *s_master_keys"
      },
      {
        "type": "const struct fsverity_operations *",
        "name": "s_vop",
        "val": "#ifdef CONFIG_FS_VERITY",
        "decl": "const struct fsverity_operations *s_vop"
      },
      {
        "type": "struct unicode_map *",
        "name": "s_encoding",
        "val": "#if IS_ENABLED(CONFIG_UNICODE)",
        "decl": "struct unicode_map *s_encoding"
      },
      {
        "type": "__u16",
        "name": "s_encoding_flags",
        "val": "#if IS_ENABLED(CONFIG_UNICODE)",
        "decl": "__u16 s_encoding_flags"
      },
      {
        "type": "struct hlist_bl_head",
        "name": "s_roots",
        "val": "NFS 备用根 dentry",
        "decl": "struct hlist_bl_head s_roots"
      },
      {
        "type": "struct list_head",
        "name": "s_mounts",
        "val": "挂载链表",
        "decl": "struct list_head s_mounts"
      },
      {
        "type": "struct block_device *",
        "name": "s_bdev",
        "val": "块设备",
        "decl": "struct block_device *s_bdev"
      },
      {
        "type": "struct backing_dev_info *",
        "name": "s_bdi",
        "val": "回写设备信息",
        "decl": "struct backing_dev_info *s_bdi"
      },
      {
        "type": "struct mtd_info *",
        "name": "s_mtd",
        "val": "MTD 设备",
        "decl": "struct mtd_info *s_mtd"
      },
      {
        "type": "unsigned int",
        "name": "s_quota_types",
        "val": "支持的配额类型位图",
        "decl": "unsigned int s_quota_types"
      },
      {
        "type": "struct quota_info",
        "name": "s_dquot",
        "val": "配额选项",
        "decl": "struct quota_info s_dquot"
      },
      {
        "type": "struct sb_writers",
        "name": "s_writers",
        "val": "冻结/写者计数",
        "decl": "struct sb_writers s_writers"
      },
      {
        "type": "void *",
        "name": "s_fs_info",
        "val": "文件系统私有信息",
        "decl": "void *s_fs_info"
      },
      {
        "type": "u32",
        "name": "s_time_gran",
        "val": "时间戳粒度(ns)",
        "decl": "u32 s_time_gran"
      },
      {
        "type": "time64_t",
        "name": "s_time_min",
        "val": "时间戳下限(s)",
        "decl": "time64_t s_time_min"
      },
      {
        "type": "time64_t",
        "name": "s_time_max",
        "val": "时间戳上限(s)",
        "decl": "time64_t s_time_max"
      },
      {
        "type": "__u32",
        "name": "s_fsnotify_mask",
        "val": "#ifdef CONFIG_FSNOTIFY",
        "decl": "__u32 s_fsnotify_mask"
      },
      {
        "type": "struct fsnotify_mark_connector __rcu *",
        "name": "s_fsnotify_marks",
        "val": "#ifdef CONFIG_FSNOTIFY",
        "decl": "struct fsnotify_mark_connector __rcu *s_fsnotify_marks"
      },
      {
        "type": "char",
        "name": "s_id[32]",
        "val": "信息性名字",
        "decl": "char s_id[32]"
      },
      {
        "type": "uuid_t",
        "name": "s_uuid",
        "val": "UUID",
        "decl": "uuid_t s_uuid"
      },
      {
        "type": "unsigned int",
        "name": "s_max_links",
        "val": "最大硬链接数",
        "decl": "unsigned int s_max_links"
      },
      {
        "type": "struct mutex",
        "name": "s_vfs_rename_mutex",
        "val": "VFS 专用 rename 锁",
        "decl": "struct mutex s_vfs_rename_mutex"
      },
      {
        "type": "const char *",
        "name": "s_subtype",
        "val": "文件系统子类型",
        "decl": "const char *s_subtype"
      },
      {
        "type": "const struct dentry_operations *",
        "name": "s_d_op",
        "val": "dentry 默认操作",
        "decl": "const struct dentry_operations *s_d_op"
      },
      {
        "type": "struct shrinker",
        "name": "s_shrink",
        "val": "本 sb 的 shrinker",
        "decl": "struct shrinker s_shrink"
      },
      {
        "type": "atomic_long_t",
        "name": "s_remove_count",
        "val": "nlink==0 但仍被引用的 inode 数",
        "decl": "atomic_long_t s_remove_count"
      },
      {
        "type": "atomic_long_t",
        "name": "s_fsnotify_connectors",
        "val": "被监视对象计数",
        "decl": "atomic_long_t s_fsnotify_connectors"
      },
      {
        "type": "int",
        "name": "s_readonly_remount",
        "val": "只读状态正在切换",
        "decl": "int s_readonly_remount"
      },
      {
        "type": "errseq_t",
        "name": "s_wb_err",
        "val": "writeback 错误序列",
        "decl": "errseq_t s_wb_err"
      },
      {
        "type": "struct workqueue_struct *",
        "name": "s_dio_done_wq",
        "val": "延迟 AIO 完成的工作队列",
        "decl": "struct workqueue_struct *s_dio_done_wq"
      },
      {
        "type": "struct hlist_head",
        "name": "s_pins",
        "val": "pinned 文件链表",
        "decl": "struct hlist_head s_pins"
      },
      {
        "type": "struct user_namespace *",
        "name": "s_user_ns",
        "val": "所属 user namespace",
        "decl": "struct user_namespace *s_user_ns"
      },
      {
        "type": "struct list_lru",
        "name": "s_dentry_lru",
        "val": "dentry LRU",
        "decl": "struct list_lru s_dentry_lru"
      },
      {
        "type": "struct list_lru",
        "name": "s_inode_lru",
        "val": "inode LRU",
        "decl": "struct list_lru s_inode_lru"
      },
      {
        "type": "struct rcu_head",
        "name": "rcu",
        "val": "RCU 延迟释放头",
        "decl": "struct rcu_head rcu"
      },
      {
        "type": "struct work_struct",
        "name": "destroy_work",
        "val": "销毁工作",
        "decl": "struct work_struct destroy_work"
      },
      {
        "type": "struct mutex",
        "name": "s_sync_lock",
        "val": "sync 串行化锁",
        "decl": "struct mutex s_sync_lock"
      },
      {
        "type": "int",
        "name": "s_stack_depth",
        "val": "文件系统栈深度",
        "decl": "int s_stack_depth"
      },
      {
        "type": "spinlock_t",
        "name": "s_inode_list_lock",
        "val": "保护 s_inodes —— ____cacheline_aligned_in_smp(CONFIG_SMP 才生效)",
        "decl": "spinlock_t s_inode_list_lock"
      },
      {
        "type": "struct list_head",
        "name": "s_inodes",
        "val": "所有 inode",
        "decl": "struct list_head s_inodes"
      },
      {
        "type": "spinlock_t",
        "name": "s_inode_wblist_lock",
        "val": "保护 s_inodes_wb",
        "decl": "spinlock_t s_inode_wblist_lock"
      },
      {
        "type": "struct list_head",
        "name": "s_inodes_wb",
        "val": "回写 inode",
        "decl": "struct list_head s_inodes_wb"
      }
    ]
  },
  "file_operations": {
    "cat": "vfs",
    "name": "struct file_operations (VFS 操作方法虚表 · 34 条声明, mmap_capabilities 仅 !CONFIG_MMU)",
    "loc": "linux/include/linux/fs.h:1852-1895 & dma-heap.c:304 & char_dev.c:452",
    "role": "对比三种实例：inode 存的是跳板 def_chr_fops；cdev_map 存的是 dma_heap_fops (.open+.unlocked_ioctl)；anon dma_buf fd 存的是 dma_buf_fops (.mmap+.unlocked_ioctl+.poll+.release)！",
    "fields": [
      {
        "type": "struct module *",
        "name": "owner",
        "key": false,
        "val": "THIS_MODULE",
        "decl": "struct module *owner"
      },
      {
        "type": "loff_t (*llseek)( struct file *, loff_t, int)",
        "name": "llseek",
        "key": false,
        "val": "def_chr_fops=noop_llseek; dma_buf_fops=dma_buf_llseek",
        "decl": "loff_t (*llseek)( struct file *, loff_t, int)"
      },
      {
        "type": "ssize_t (*read)( struct file *, char __user *, size_t, loff_t *)",
        "name": "read",
        "key": false,
        "val": "NULL",
        "decl": "ssize_t (*read)( struct file *, char __user *, size_t, loff_t *)"
      },
      {
        "type": "ssize_t (*write)( struct file *, const char __user *, size_t, loff_t *)",
        "name": "write",
        "key": false,
        "val": "NULL",
        "decl": "ssize_t (*write)( struct file *, const char __user *, size_t, loff_t *)"
      },
      {
        "type": "ssize_t (*read_iter)( struct kiocb *, struct iov_iter *)",
        "name": "read_iter",
        "key": false,
        "val": "NULL",
        "decl": "ssize_t (*read_iter)( struct kiocb *, struct iov_iter *)"
      },
      {
        "type": "ssize_t (*write_iter)( struct kiocb *, struct iov_iter *)",
        "name": "write_iter",
        "key": false,
        "val": "NULL",
        "decl": "ssize_t (*write_iter)( struct kiocb *, struct iov_iter *)"
      },
      {
        "type": "int (*iopoll)( struct kiocb *kiocb, struct io_comp_batch *, unsigned int flags)",
        "name": "iopoll",
        "key": false,
        "val": "NULL",
        "decl": "int (*iopoll)( struct kiocb *kiocb, struct io_comp_batch *, unsigned int flags)"
      },
      {
        "type": "int (*iterate_shared)( struct file *, struct dir_context *)",
        "name": "iterate_shared",
        "key": false,
        "val": "NULL",
        "decl": "int (*iterate_shared)( struct file *, struct dir_context *)"
      },
      {
        "type": "__poll_t (*poll)( struct file *, struct poll_table_struct *)",
        "name": "poll",
        "key": true,
        "val": "dma_heap_fops=NULL; dma_buf_fops=dma_buf_poll!",
        "decl": "__poll_t (*poll)( struct file *, struct poll_table_struct *)"
      },
      {
        "type": "long (*unlocked_ioctl)( struct file *, unsigned int, unsigned long)",
        "name": "unlocked_ioctl",
        "key": true,
        "val": "★ dma_heap_fops=dma_heap_ioctl | dma_buf_fops=dma_buf_ioctl | carveout_lookup=carveout_lookup_ioctl",
        "decl": "long (*unlocked_ioctl)( struct file *, unsigned int, unsigned long)"
      },
      {
        "type": "long (*compat_ioctl)( struct file *, unsigned int, unsigned long)",
        "name": "compat_ioctl",
        "key": true,
        "val": "compat_ptr_ioctl (#ifdef CONFIG_COMPAT)",
        "decl": "long (*compat_ioctl)( struct file *, unsigned int, unsigned long)"
      },
      {
        "type": "int (*mmap)( struct file *, struct vm_area_struct *)",
        "name": "mmap",
        "key": true,
        "val": "dma_heap_fops=NULL; dma_buf_fops=dma_buf_mmap_internal!",
        "decl": "int (*mmap)( struct file *, struct vm_area_struct *)"
      },
      {
        "type": "unsigned long",
        "name": "mmap_supported_flags",
        "key": false,
        "val": "0",
        "decl": "unsigned long mmap_supported_flags"
      },
      {
        "type": "int (*open)( struct inode *, struct file *)",
        "name": "open",
        "key": true,
        "val": "★ def_chr_fops=chrdev_open → replace_fops 后=dma_heap_open!",
        "decl": "int (*open)( struct inode *, struct file *)"
      },
      {
        "type": "int (*flush)( struct file *, fl_owner_t id)",
        "name": "flush",
        "key": false,
        "val": "NULL",
        "decl": "int (*flush)( struct file *, fl_owner_t id)"
      },
      {
        "type": "int (*release)( struct inode *, struct file *)",
        "name": "release",
        "key": true,
        "val": "dma_buf_fops=dma_buf_file_release (last put 调 ops->release!)",
        "decl": "int (*release)( struct inode *, struct file *)"
      },
      {
        "type": "int (*fsync)( struct file *, loff_t, loff_t, int datasync)",
        "name": "fsync",
        "key": false,
        "val": "NULL",
        "decl": "int (*fsync)( struct file *, loff_t, loff_t, int datasync)"
      },
      {
        "type": "int (*fasync)( int, struct file *, int)",
        "name": "fasync",
        "key": false,
        "val": "NULL",
        "decl": "int (*fasync)( int, struct file *, int)"
      },
      {
        "type": "int (*lock)( struct file *, int, struct file_lock *)",
        "name": "lock",
        "key": false,
        "val": "NULL",
        "decl": "int (*lock)( struct file *, int, struct file_lock *)"
      },
      {
        "type": "unsigned long (*get_unmapped_area)( struct file *, unsigned long, unsigned long, unsigned long, unsigned long)",
        "name": "get_unmapped_area",
        "key": false,
        "val": "NULL",
        "decl": "unsigned long (*get_unmapped_area)( struct file *, unsigned long, unsigned long, unsigned long, unsigned long)"
      },
      {
        "type": "int (*check_flags)( int)",
        "name": "check_flags",
        "key": false,
        "val": "NULL",
        "decl": "int (*check_flags)( int)"
      },
      {
        "type": "int (*flock)( struct file *, int, struct file_lock *)",
        "name": "flock",
        "key": false,
        "val": "NULL",
        "decl": "int (*flock)( struct file *, int, struct file_lock *)"
      },
      {
        "type": "ssize_t (*splice_write)( struct pipe_inode_info *, struct file *, loff_t *, size_t, unsigned int)",
        "name": "splice_write",
        "key": false,
        "val": "NULL",
        "decl": "ssize_t (*splice_write)( struct pipe_inode_info *, struct file *, loff_t *, size_t, unsigned int)"
      },
      {
        "type": "ssize_t (*splice_read)( struct file *, loff_t *, struct pipe_inode_info *, size_t, unsigned int)",
        "name": "splice_read",
        "key": false,
        "val": "NULL",
        "decl": "ssize_t (*splice_read)( struct file *, loff_t *, struct pipe_inode_info *, size_t, unsigned int)"
      },
      {
        "type": "void (*splice_eof)( struct file *file)",
        "name": "splice_eof",
        "key": false,
        "val": "NULL",
        "decl": "void (*splice_eof)( struct file *file)"
      },
      {
        "type": "int (*setlease)( struct file *, int, struct file_lock **, void **)",
        "name": "setlease",
        "key": false,
        "val": "NULL",
        "decl": "int (*setlease)( struct file *, int, struct file_lock **, void **)"
      },
      {
        "type": "long (*fallocate)( struct file *file, int mode, loff_t offset, loff_t len)",
        "name": "fallocate",
        "key": false,
        "val": "NULL",
        "decl": "long (*fallocate)( struct file *file, int mode, loff_t offset, loff_t len)"
      },
      {
        "type": "void (*show_fdinfo)( struct seq_file *m, struct file *f)",
        "name": "show_fdinfo",
        "key": true,
        "val": "dma_buf_fops=dma_buf_show_fdinfo (打印 size/exp_name)",
        "decl": "void (*show_fdinfo)( struct seq_file *m, struct file *f)"
      },
      {
        "type": "unsigned (*mmap_capabilities)( struct file *)",
        "name": "mmap_capabilities",
        "key": false,
        "val": "#ifndef CONFIG_MMU",
        "decl": "unsigned (*mmap_capabilities)( struct file *)"
      },
      {
        "type": "ssize_t (*copy_file_range)( struct file *, loff_t, struct file *, loff_t, size_t, unsigned int)",
        "name": "copy_file_range",
        "key": false,
        "val": "NULL",
        "decl": "ssize_t (*copy_file_range)( struct file *, loff_t, struct file *, loff_t, size_t, unsigned int)"
      },
      {
        "type": "loff_t (*remap_file_range)( struct file *file_in, loff_t pos_in, struct file *file_out, loff_t pos_out, loff_t len, unsigned int remap_flags)",
        "name": "remap_file_range",
        "key": false,
        "val": "NULL",
        "decl": "loff_t (*remap_file_range)( struct file *file_in, loff_t pos_in, struct file *file_out, loff_t pos_out, loff_t len, unsigned int remap_flags)"
      },
      {
        "type": "int (*fadvise)( struct file *, loff_t, loff_t, int)",
        "name": "fadvise",
        "key": false,
        "val": "NULL",
        "decl": "int (*fadvise)( struct file *, loff_t, loff_t, int)"
      },
      {
        "type": "int (*uring_cmd)( struct io_uring_cmd *ioucmd, unsigned int issue_flags)",
        "name": "uring_cmd",
        "key": false,
        "val": "NULL",
        "decl": "int (*uring_cmd)( struct io_uring_cmd *ioucmd, unsigned int issue_flags)"
      },
      {
        "type": "int (*uring_cmd_iopoll)( struct io_uring_cmd *, struct io_comp_batch *, unsigned int poll_flags)",
        "name": "uring_cmd_iopoll",
        "key": false,
        "val": "NULL",
        "decl": "int (*uring_cmd_iopoll)( struct io_uring_cmd *, struct io_comp_batch *, unsigned int poll_flags)"
      }
    ]
  },
  "kref": {
    "cat": "prim",
    "name": "struct kref (内核原子引用计数基础原语 · 全1成员)",
    "loc": "linux/include/linux/kref.h:19-21",
    "role": "内嵌于 dma_heap、carveout_heap_backing、kobject、dma_fence 中；kref_put 原子减到 0 时触发 release 析构回调。",
    "fields": [
      {
        "type": "refcount_t",
        "name": "refcount",
        "key": true,
        "val": "底层 atomic_t 原子计数器（含饱和防溢出检查）",
        "decl": "refcount_t refcount"
      }
    ]
  },
  "list_head": {
    "cat": "prim",
    "name": "struct list_head (Linux 双向循环侵入式链表 · 全2成员)",
    "loc": "linux/include/linux/types.h:190-192",
    "role": "嵌入在任意宿主结构体中（如 dma_heap.list、dma_buf.attachments、carveout_heap_priv.list），通过 container_of(ptr, type, member) 反查宿主对象！",
    "fields": [
      {
        "type": "struct list_head *",
        "name": "next",
        "key": true,
        "sub": "list_head",
        "subLbl": "▸ 下一链表节点",
        "val": "指向后继宿主结构体内嵌的 list_head",
        "decl": "struct list_head *next"
      },
      {
        "type": "struct list_head *",
        "name": "prev",
        "key": true,
        "sub": "list_head",
        "subLbl": "▸ 上一链表节点",
        "val": "指向前驱宿主结构体内嵌的 list_head",
        "decl": "struct list_head *prev"
      }
    ]
  },
  "mutex": {
    "cat": "prim",
    "name": "struct mutex (可睡眠内核互斥锁 · 全 6 条声明, 含 CONFIG 条件字段)",
    "loc": "linux/include/linux/mutex.h:64-77",
    "role": "保护 heap_list_lock、cdev_map->lock、view->lock 等允许进程上下文睡眠等待的临界区。",
    "fields": [
      {
        "type": "atomic_long_t",
        "name": "owner",
        "key": true,
        "val": "持有锁的 task_struct* 指针 + WAITERS/HANDOFF 状态低位标志",
        "decl": "atomic_long_t owner"
      },
      {
        "type": "raw_spinlock_t",
        "name": "wait_lock",
        "key": false,
        "val": "保护等待队列的原始自旋锁",
        "decl": "raw_spinlock_t wait_lock"
      },
      {
        "type": "struct optimistic_spin_queue",
        "name": "osq",
        "key": false,
        "val": "#ifdef CONFIG_MUTEX_SPIN_ON_OWNER (MCS 乐观自旋队列)",
        "decl": "struct optimistic_spin_queue osq"
      },
      {
        "type": "struct list_head",
        "name": "wait_list",
        "key": true,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "等待获取该 mutex 的阻塞线程队列",
        "decl": "struct list_head wait_list"
      },
      {
        "type": "void *",
        "name": "magic",
        "val": "#ifdef CONFIG_DEBUG_MUTEXES",
        "decl": "void *magic"
      },
      {
        "type": "struct lockdep_map",
        "name": "dep_map",
        "val": "#ifdef CONFIG_DEBUG_LOCK_ALLOC",
        "decl": "struct lockdep_map dep_map"
      }
    ]
  },
  "dma_resv": {
    "cat": "prim",
    "name": "struct dma_resv (DMA 缓冲区隐式同步围栏仓 · 全2成员)",
    "loc": "linux/include/linux/dma-resv.h:155-179",
    "role": "挂载于 dma_buf->resv 与 carveout_heap_backing->resv，协调多个外设对同一块内存的读写围栏顺序。",
    "fields": [
      {
        "type": "struct ww_mutex",
        "name": "lock",
        "key": true,
        "val": "Wait/Wound 死锁避免互斥锁 (多缓冲区同时加锁防死锁)",
        "decl": "struct ww_mutex lock"
      },
      {
        "type": "struct dma_resv_list __rcu *",
        "name": "fences",
        "key": true,
        "val": "★ RCU 保护的 dma_fence* 数组 (按 KERNEL < WRITE < READ < BOOKKEEP 分级)",
        "decl": "struct dma_resv_list __rcu *fences"
      }
    ]
  },
  "sg_table": {
    "cat": "prim",
    "name": "struct sg_table (DMA 分散/聚拢散列表头 · 全3成员)",
    "loc": "linux/include/linux/scatterlist.h:39-43",
    "role": "由 dma_buf_map_attachment() 返回给外设驱动：描述一段 buffer 在物理/DMA 总线上的连续或分段片段集合。",
    "fields": [
      {
        "type": "struct scatterlist *",
        "name": "sgl",
        "key": true,
        "sub": "scatterlist",
        "subLbl": "▸ 展开 struct scatterlist",
        "val": "★ 指向物理散页条目数组首元素",
        "decl": "struct scatterlist *sgl"
      },
      {
        "type": "unsigned int",
        "name": "nents",
        "key": true,
        "val": "经 IOMMU/DMA 合并映射后的有效段数 (连续内存时 = 1)",
        "decl": "unsigned int nents"
      },
      {
        "type": "unsigned int",
        "name": "orig_nents",
        "key": false,
        "val": "原始 sg_alloc_table 分配的物理段数",
        "decl": "unsigned int orig_nents"
      }
    ]
  },
  "scatterlist": {
    "cat": "prim",
    "name": "struct scatterlist (单段物理散页描述符 · 全6成员)",
    "loc": "linux/include/linux/scatterlist.h:11-22",
    "role": "每个条目通过页指针 + 页内偏移 + 长度记录源页，并存 dma_map_sg() 翻译出的硬件总线 DMA 地址。",
    "fields": [
      {
        "type": "unsigned long",
        "name": "page_link",
        "key": true,
        "val": "低 2 位存 SG_CHAIN/SG_END，高位存 struct page *",
        "decl": "unsigned long page_link"
      },
      {
        "type": "unsigned int",
        "name": "offset",
        "key": false,
        "val": "起始页内字节偏移",
        "decl": "unsigned int offset"
      },
      {
        "type": "unsigned int",
        "name": "length",
        "key": true,
        "val": "本物理片段字节长度",
        "decl": "unsigned int length"
      },
      {
        "type": "dma_addr_t",
        "name": "dma_address",
        "key": true,
        "val": "★ 写入外设硬件寄存器的 DMA 总线物理地址!",
        "decl": "dma_addr_t dma_address"
      },
      {
        "type": "unsigned int",
        "name": "dma_length",
        "key": false,
        "val": "#ifdef CONFIG_NEED_SG_DMA_LENGTH 映射后 DMA 长度",
        "decl": "unsigned int dma_length"
      },
      {
        "type": "unsigned int",
        "name": "dma_flags",
        "key": false,
        "val": "#ifdef CONFIG_NEED_SG_DMA_FLAGS",
        "decl": "unsigned int dma_flags"
      }
    ]
  },
  "iosys_map": {
    "cat": "prim",
    "name": "struct iosys_map (全 3 条声明, 1 个匿名 union)",
    "loc": "linux/include/linux/iosys-map.h:109-115",
    "role": "dma_buf_vmap() 统一返回指针：通过 is_iomem 区分应使用普通 memcpy 还是 memcpy_toio。",
    "fields": [
      {
        "type": "void __iomem *",
        "name": "vaddr_iomem",
        "val": "IO 内存映射地址 —— 匿名 union 成员 1/2",
        "decl": "void __iomem *vaddr_iomem"
      },
      {
        "type": "void *",
        "name": "vaddr",
        "val": "系统内存地址 —— 匿名 union 成员 2/2",
        "decl": "void *vaddr"
      },
      {
        "type": "bool",
        "name": "is_iomem",
        "key": true,
        "val": "true=IO 映射地址；false=系统内存虚拟地址",
        "decl": "bool is_iomem"
      }
    ]
  },
  "wait_queue_head": {
    "cat": "prim",
    "name": "struct wait_queue_head (wait_queue_head_t 睡眠唤醒队列 · 全2成员)",
    "loc": "linux/include/linux/wait.h:37-40",
    "role": "被 struct dma_buf.poll 与 struct sync_file.wq 使用，用来阻塞和唤醒调用 poll/epoll 的进程。",
    "fields": [
      {
        "type": "spinlock_t",
        "name": "lock",
        "key": false,
        "val": "保护等待项链表并发加入/唤醒的自旋锁",
        "decl": "spinlock_t lock"
      },
      {
        "type": "struct list_head",
        "name": "head",
        "key": true,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂载所有等待中的 wait_queue_entry",
        "decl": "struct list_head head"
      }
    ]
  },
  "fdtable": {
    "cat": "vfs",
    "name": "struct fdtable (进程 fd[] 打开文件数组表 · 全6成员)",
    "loc": "linux/include/linux/fdtable.h:27-34",
    "role": "进程 files_struct->fdt 指向的描述符表，fd_install(fd, file) 把匿名 dmabuf->file 或字符设备 file 写入 fdt->fd[fd]。",
    "fields": [
      {
        "type": "unsigned int",
        "name": "max_fds",
        "key": false,
        "val": "当前 fd[] 数组容量上限 (默认 NR_OPEN_DEFAULT=64)",
        "decl": "unsigned int max_fds"
      },
      {
        "type": "struct file __rcu **",
        "name": "fd",
        "key": true,
        "sub": "file",
        "subLbl": "▸ 展开 struct file *",
        "val": "指针数组基址，fd_install(fd, file) 写入 fdt->fd[fd] = file",
        "decl": "struct file __rcu **fd"
      },
      {
        "type": "unsigned long *",
        "name": "close_on_exec",
        "key": false,
        "val": "O_CLOEXEC 位图 (execve 时自动关闭标志)",
        "decl": "unsigned long *close_on_exec"
      },
      {
        "type": "unsigned long *",
        "name": "open_fds",
        "key": true,
        "val": "已分配 fd 位图 (get_unused_fd_flags 置位、close_fd 清零)",
        "decl": "unsigned long *open_fds"
      },
      {
        "type": "unsigned long *",
        "name": "full_fds_bits",
        "key": false,
        "val": "二级满位图加速空闲 fd 查找",
        "decl": "unsigned long *full_fds_bits"
      },
      {
        "type": "struct rcu_head",
        "name": "rcu",
        "key": false,
        "val": "扩容替换旧 fdtable 时的 RCU 延迟释放回调头",
        "decl": "struct rcu_head rcu"
      }
    ]
  },
  "xarray": {
    "name": "struct xarray (Linux 内核 XArray 根结构体 · 3成员)",
    "loc": "include/linux/xarray.h:296-301",
    "role": "XArray 不是固定业务类型的连续数组！它只有 xa_lock / xa_flags / void __rcu *xa_head 3 个字段；槽位统统是 void * 指针",
    "fields": [
      {
        "type": "spinlock_t",
        "name": "xa_lock",
        "key": false,
        "val": "保护整棵基数树并发增删改的自旋锁",
        "decl": "spinlock_t xa_lock"
      },
      {
        "type": "gfp_t",
        "name": "xa_flags",
        "key": false,
        "val": "XA_FLAGS_ALLOC (dma_heap_minors 由 DEFINE_XARRAY_ALLOC 设置)",
        "decl": "gfp_t xa_flags"
      },
      {
        "type": "void __rcu *",
        "name": "xa_head",
        "key": true,
        "sub": "xa_node",
        "subLbl": "▸ 展开 struct xa_node",
        "val": "仅 index=0 一项时直指条目 void *；多项时指向 struct xa_node 根节点",
        "decl": "void __rcu *xa_head"
      }
    ]
  },
  "xa_node": {
    "name": "struct xa_node (XArray 内部节点 · 含 void *slots[64])",
    "loc": "include/linux/xarray.h:1158-1174",
    "role": "XArray 的真正数组实体：64 槽位的 void __rcu *slots[XA_CHUNK_SIZE]，存放调用者传入的 void * 指针 (如 struct dma_heap *)",
    "fields": [
      {
        "type": "unsigned char",
        "name": "shift",
        "key": false,
        "val": "当前层节点每个槽位跨越的索引比特位移 (每层 6 bit = 64 路)",
        "decl": "unsigned char shift"
      },
      {
        "type": "unsigned char",
        "name": "offset",
        "key": false,
        "val": "本节点在父节点 slots[] 中的下标",
        "decl": "unsigned char offset"
      },
      {
        "type": "unsigned char",
        "name": "count",
        "key": false,
        "val": "当前节点非空槽位总数 (指针或标记)",
        "decl": "unsigned char count"
      },
      {
        "type": "unsigned char",
        "name": "nr_values",
        "key": false,
        "val": "数值型条目的计数",
        "decl": "unsigned char nr_values"
      },
      {
        "type": "struct xa_node __rcu *",
        "name": "parent",
        "key": false,
        "val": "指向父级 xa_node (根节点为 NULL)",
        "decl": "struct xa_node __rcu *parent"
      },
      {
        "type": "struct xarray *",
        "name": "array",
        "key": false,
        "sub": "xarray",
        "val": "回指所属的 struct xarray 对象 (如 &dma_heap_minors)",
        "decl": "struct xarray *array"
      },
      {
        "type": "void __rcu *",
        "name": "slots[XA_CHUNK_SIZE]",
        "key": true,
        "sub": "dma_heap",
        "subLbl": "▸ 查看实存条目 struct dma_heap *",
        "val": "64 个通用 void * 槽位；dma_heap_add() 把 struct dma_heap * 强转存进 slots[minor]",
        "decl": "void __rcu *slots[XA_CHUNK_SIZE]"
      }
    ]
  }
};
