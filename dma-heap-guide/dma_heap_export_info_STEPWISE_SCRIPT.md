# dma_heap_export_info 逐步讲解稿

repo: `46abde03e`

| step | 名称 | 文件:行号 | 符号 | 人话 | 条带 |
|---|---|---|---|---|---|
| 1 | 定义挂牌三件套 | `include/linux/dma-heap.h:L31-L43` | `dma_heap_export_info` | 内核规定：注册一个内存池，只交 name / ops / priv。这还不是分配 buffer。 | RESERVED |
| 2 | 读 reserved-memory | `drivers/dma-buf/heaps/carveout_heap.c:L564-L579` | `carveout_heap_setup` | 开机 setup：从 DT 节点找到 reserved_mem（物理基址+大小）。用户态还看不到。 | RESERVED |
| 3 | 建 gen_pool 账本 | `drivers/dma-buf/heaps/carveout_heap.c:L581-L594` | `gen_pool_create/add` | 创建 gen_pool，把整段保留物理内存放进账本。条带变成 FREE，但仍无 /dev 节点。 | FREE |
| 4 | 填 exp_info.name | `drivers/dma-buf/heaps/carveout_heap.c:L598-L601` | `exp_info.name` | 店名来自 DT heap-name（示例 carveout-heap）。此时仍 0 字节分配。 | FREE |
| 5 | 填 ops 与 priv | `drivers/dma-buf/heaps/carveout_heap.c:L614-L617` | `exp_info.ops/priv + dma_heap_add` | ops 告诉框架怎么切内存；priv 挂着 gen_pool。然后把表格交给 dma_heap_add。 | FREE |
| 6 | 框架创建 dma_heap | `drivers/dma-buf/dma-heap.c:L399-L432` | `dma_heap_add` | 框架拷贝三件套，建 cdev，device_create 挂出 /dev/dma_heap/carveout-heap。内存仍全空闲。 | FREE |
| 7 | 可选第二家店 | `drivers/dma-buf/heaps/carveout_heap.c:L624-L629` | `dma_heap_add(cacheable)` | 同一物理池可再挂 *-cacheable 节点。仍未切业务 buffer。 | FREE |
| 8 | 用户 ioctl 分配 | `drivers/dma-buf/dma-heap.c:L214-L235` | `dma_heap_ioctl_allocate` | 用户 open 设备后 ioctl。框架回调第5步登记的 ops->allocate。现在才开始切物理块。 | FREE |
| 9 | 从池里切物理块 | `drivers/dma-buf/heaps/carveout_heap.c:L125-L145` | `gen_pool_alloc` | gen_pool_alloc 切出连续物理地址（示例切 16MB）。条带出现 ALLOCATED。 | ALLOCATED |
| 10 | dma_buf_export 出 fd | `drivers/dma-buf/heaps/carveout_heap.c:L171-L199` | `DEFINE_DMA_BUF_EXPORT_INFO / dma_buf_export` | 注意：这里是 dma_buf_export_info，不是 dma_heap_export_info。把这块内存封装成可共享 dmabuf fd。 | ALLOCATED |

## 易混一行

`dma_heap_export_info` = 开机挂牌注册池；`dma_buf_export_info` = 运行时导出刚切出的那一块。
