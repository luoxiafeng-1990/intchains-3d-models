/* ============================================================================
 * dma_heap_dataflow_data.js — M17 Tier-0 DataflowRoleTopology3D Data
 * 100% Grounded in local kernel & libdmabufheap sources:
 *   - drivers/dma-buf/dma-heap.c
 *   - drivers/dma-buf/dma-buf.c
 *   - drivers/dma-buf/heaps/carveout_heap.c
 *   - drivers/dma-buf/heaps/system_heap.c
 *   - drivers/dma-buf/heaps/cma_heap.c
 *   - include/uapi/linux/{dma-heap.h,dma-buf.h,carveout_heap.h}
 *   - packages/libdmabufheap/BufferAllocator.cpp
 * ============================================================================ */
window.DATAFLOW_TOPOLOGY_DATA = {
  nodeInfo: {
    src_app: {
      title: '用户态应用 / libdmabufheap',
      role: 'ExternalSource · 框架边界外请求方',
      file: 'packages/libdmabufheap/BufferAllocator.cpp:51,122-140',
      desc: '位于内核 DMA-Heap 框架边界之外。通过 open("/dev/dma_heap/<name>") 与 ioctl(DMA_HEAP_IOCTL_ALLOC) 传入 len / fd_flags / heap_flags 并接收新 dma_buf fd。',
      bullets: [
        'BufferAllocator::OpenDmabufHeap() 打开字符设备节点',
        'BufferAllocator::Alloc() 发起页对齐内存分配',
        '请求未入框架前不持有物理内存或 dma_buf 实例'
      ]
    },
    src_dts: {
      title: 'DTS /reserved-memory 与默认 CMA',
      role: 'ExternalSource · 静态物理域基座',
      file: 'drivers/dma-buf/heaps/carveout_heap.c:800-811 · cma_heap.c:413-423',
      desc: '硬件设备树预留内存区（compatible="carved-out"）及 default_cma，在系统启动 initcall 阶段为后端池提供物理页框来源。',
      bullets: [
        'carveout_heap_init() 遍历 /reserved-memory 注册 gen_pool',
        'add_default_cma_heap() 取 default_cma 创建 CMA heap',
        'SystemHeap 使用伙伴系统（无专属 DTS reserved_mem）'
      ]
    },
    src_lookup: {
      title: '物理地址反查调用方 (FastDDS / 跨进程)',
      role: 'ExternalSource · 外部物理址消费者',
      file: 'include/uapi/linux/carveout_heap.h:27-42 · carveout_heap.c:705-718',
      desc: '持有某段物理地址与长度的跨进程接收方（如 Zero-Copy 通信中间件），通过 /dev/carveout-lookup 传入 phys+len 换取同缓存属性的新 dma_buf fd。',
      bullets: [
        '不经过 /dev/dma_heap/* 分配入口',
        'CARVEOUT_HEAP_IOCTL_LOOKUP_BY_PHYS 无需页对齐 phys',
        '仅当 mode=0600 Root 权限打开 misc 设备时可用'
      ]
    },
    src_kdrv: {
      title: '内核驱动直调方 (In-Kernel Consumer)',
      role: 'ExternalSource · 内核态导出符号调用者',
      file: 'drivers/dma-buf/dma-heap.c:118-168',
      desc: '内核其他子系统通过 dma_heap_find() + dma_heap_buffer_alloc() 直接向堆核心要回 struct dma_buf *，彻底绕过 VFS / open / ioctl 边界。',
      bullets: [
        '不创建 file#1 (/dev/dma_heap/* 打开句柄)',
        '无需 copy_from_user，直接进入 heap->ops->allocate()',
        'EXPORT_SYMBOL_GPL 对 GPL 内核模块开放'
      ]
    },
    conn_fops_xa: {
      title: 'chrdev_open + dma_heap_minors (XArray)',
      role: 'Connector · 两跳路由复用表 (cdev_map -> XArray)',
      file: 'drivers/dma-buf/dma-heap.c:197-242,383-425',
      desc: '所有 /dev/dma_heap/* 次设备共用同一份 &dma_heap_fops；第一跳 chrdev_open 从 cdev_map->probes[250] 换表，第二跳 dma_heap_open 按 iminor(inode) 查 dma_heap_minors 得出唯一 struct dma_heap *。',
      bullets: [
        'cdev_map 只负责查到共享的 &dma_heap_fops，不保存具体堆实例',
        'dma_heap_minors 为 static struct xarray，*xa_head 指向 xa_node->slots[64]',
        'file->private_data = heap 完成调用上下文绑定'
      ]
    },
    worker_carveout: {
      title: 'CarveoutWorker (uncacheable / cacheable)',
      role: 'Worker · carveout_heap_ops->allocate',
      file: 'drivers/dma-buf/heaps/carveout_heap.c:545-601',
      desc: '响应 carveout-heap（cacheable=false）与 carveout-heap-cacheable（cacheable=true），从专属 gen_pool 切出连续物理段，并登记进 carveout_phys_map XArray。',
      bullets: [
        'carveout_heap_backing_alloc() 先 kzalloc backing 再 gen_pool_alloc()',
        'carveout_heap_phys_map_add() 以 paddr>>PAGE_SHIFT 入 XArray 供反查',
        'cacheable 决定 mmap 走 pgprot_writecombine 或 cached + arch_sync'
      ]
    },
    worker_system: {
      title: 'SystemHeapWorker (离散页池)',
      role: 'Worker · system_heap_ops->allocate',
      file: 'drivers/dma-buf/heaps/system_heap.c:334-422',
      desc: '从大到小按 order=8(1MB) -> 4(64KB) -> 0(4KB) 阶数依次分配物理离散页组成 sg_table，适合不要求物理连续的常规缓冲。',
      bullets: [
        '高阶分配失败自动降级到低阶页池',
        '通过 dmabuf_page_pool_alloc() 优先复用缓存页池',
        '导出 sg_table 多散列表项供支持 IOMMU/SMMU 的外设映射'
      ]
    },
    worker_cma: {
      title: 'CmaHeapWorker (连续可迁移页区)',
      role: 'Worker · cma_heap_ops->allocate',
      file: 'drivers/dma-buf/heaps/cma_heap.c:294-386',
      desc: '从内核 cma_alloc() 分配连续物理页，并将页数组拼入 sg_table；不依赖专属 carveout gen_pool，未分配时可供内核页迁移复用。',
      bullets: [
        'cma_alloc() 申请大块连续 CMA 页',
        'cma_heap_attach() 通过 sg_alloc_table_from_pages() 建散列表',
        '释放时调用 cma_release() 归还连续内存保留区'
      ]
    },
    pool_backing: {
      title: '物理承载池 Queue/Slab [1×5]',
      role: 'QueuePool · Backing Slab / Page Pool / CMA Bitmap',
      file: 'carveout_heap.c:120-162 · system_heap.c:334 · cma_heap.c:294',
      desc: '后端物理页框的实际持有人。在 carveout 中体现为 gen_pool 位图切出的连续物理段 + carveout_heap_backing (kref=1)；在 system/cma 中体现为散列页框与位图。',
      bullets: [
        '仅 Worker 被调用时才消费槽位，空查/绕过路径不消耗新物理段',
        'Carveout 由 backing->refcount 控制 gen_pool_free() 归池时机',
        '所有槽位流转状态同步体现 申请 -> 就绪 -> 共享 -> 归还'
      ]
    },
    conn_dmabuf: {
      title: 'dma_buf_export() + dma_buf_fd()',
      role: 'Connector · 匿名伪文件与跨模块统一句柄',
      file: 'drivers/dma-buf/dma-buf.c:806-910',
      desc: '将具体堆的 priv（如 carveout_heap_view）与 &*_buf_ops 封装为统一的 struct dma_buf，在 anon_inodefs 下创建无 /dev 路径的 file#2 并安装为用户态 fd。',
      bullets: [
        '创建 anon_inode:dmabuf 伪文件（绝不在 /dev 下）',
        '挂载 struct dma_resv 栅栏同步对象',
        '后续 attach/mmap/sync/subfd 均以通用 dma_buf_ops 多态分发'
      ]
    },
    xa_phys_map: {
      title: 'carveout_phys_map (XArray)',
      role: 'Secondary Index · static DEFINE_XARRAY(paddr>>12 -> backing)',
      file: 'drivers/dma-buf/heaps/carveout_heap.c:78-96,152,730-740',
      desc: '外层结构体 static struct xarray carveout_phys_map 指向 xa_node->slots[64]，登记全部活着的 carveout_heap_backing，实现从物理地址 O(N) 范围扫描到唯一 backing 并递增 kref。',
      bullets: [
        'backing_alloc 成功后立即 carveout_heap_phys_map_add()',
        'xa_lock() 下安全扫描并在锁内 kref_get(&backing->refcount)',
        'backing 归零释放前先调用 carveout_heap_phys_map_del() 摘除索引'
      ]
    },
    conn_lookup: {
      title: 'carveout_lookup_ioctl + create_subfds',
      role: 'Connector · 同 Backing 多 View 复用器',
      file: 'drivers/dma-buf/heaps/carveout_heap.c:488-523,705-779',
      desc: '无需再走 gen_pool_alloc()：要么从父 fd 切分 offset/len 子视图（DMA_BUF_IOCTL_ALLOC_SUBFD），要么凭物理地址命中 carveout_phys_map 复用同一块物理内存导出偏移 view。',
      bullets: [
        '强制继承 backing->cacheable 属性防 RISC-V cache 属性冲突',
        '每导出一份 view 均给 backing->refcount 加 1，并支持 parent 级联保活',
        '允许非页对齐 phys 入口（VIEW 内记录精确 offset）'
      ]
    },
    view_slab: {
      title: 'carveout_heap_view (Primary + Sub/Lookup)',
      role: 'View Handles · 多视图独立 fd (共享 1 Backing)',
      file: 'drivers/dma-buf/heaps/carveout_heap.c:39-49,164-212',
      desc: '外露给上层每一个 fd 的独立逻辑视图对象，保存 offset、size 与 parent 引用；多个 view 可并存并全部指向同一份 backing 物理区。',
      bullets: [
        'DMA_BUF_IOCTL_PHYS 按 backing->paddr + view->offset 返回精确 PA',
        '任意一个 fd close() 仅释放自身 view，kref_put(backing) 归零才真正 free'
      ]
    },
    bypass_vfs: {
      title: '无 VFS / 无 copy_from_user 直通门',
      role: 'Special Case · 0 open() · 0 /dev file#1',
      file: 'drivers/dma-buf/dma-heap.c:118-137',
      desc: '内核消费者直接手握 struct dma_heap * 调用 dma_heap_buffer_alloc()，跳过字符设备层、VFS file#1 与 ioctl 拷贝，直接驱动 heap->ops->allocate()。',
      bullets: [
        '无用户态文件描述符（可按需再调 dma_buf_fd()）',
        '必须与用户态 ioctl 路径对照建模，防止误认为所有分配必经 VFS'
      ]
    },
    bypass_nopool: {
      title: '/dev/carveout-lookup (0-Pool 零分配特例)',
      role: 'Special Case · miscdevice(10) · 0 gen_pool_alloc()',
      file: 'drivers/dma-buf/heaps/carveout_heap.c:705-792',
      desc: '独立 misc 字符设备，只做物理地址范围命中查找并导出 view；绝对不申请新的 gen_pool 物理段，无匹配区间直接返回 -ENOENT。',
      bullets: [
        '证明字符设备可完全独立于主堆分配路径',
        '没有新 Slab 生成，但仍增加目标 backing 的 kref 计数'
      ]
    },
    ext_hub: {
      title: 'DMA-BUF 共享导入枢纽 (Attach / Map)',
      role: 'Hub · 跨设备 dma_buf_attach + map_attachment',
      file: 'drivers/dma-buf/dma-buf.c:1189-1390',
      desc: '各硬件驱动持有导入的 fd，经 dma_buf_get() 还原 struct dma_buf，触发 attach / map_dma_buf 为各硬件设备生成各自可见的 sg_table 与 DMA 地址。',
      bullets: [
        '同一个 backing/view 可同时 attach 给多个 IP 引擎',
        '设备端访问前后配合 dma_resv 栅栏协调顺序'
      ]
    },
    sink_vpu: {
      title: 'VPU 编解码引擎 (libdec24 / libenc24)',
      role: 'Sink / Importer · 硬件 DMA 访问终端',
      file: 'drivers/dma-buf/dma-buf.c:1312-1350',
      desc: '通过 dma_buf_map_attachment() 获取物理总线地址，供视频硬解/硬编 DMA 直接读写零拷贝缓冲。',
      bullets: [
        '直接读取物理连续页或 IOMMU sg_table',
        '结束后触发 unmap_attachment / detach / dma_buf_put'
      ]
    },
    sink_npu: {
      title: 'NPU 推理引擎 (Viplite / Unify9200)',
      role: 'Sink / Importer · 张量输入输出零拷贝终端',
      file: 'drivers/dma-buf/dma-buf.c:1189,1312 · carveout_heap.c:441-465',
      desc: '将分配的 DMA-BUF 映射进 NPU 设备地址空间（或经 DMA_BUF_IOCTL_PHYS 取得 carveout 连续物理基址）直接送算。',
      bullets: [
        '零 CPU 拷贝直通推理输入输出张量',
        '若启用 cacheable 需配合 begin/end_cpu_access 维护一致性'
      ]
    },
    sink_cpu: {
      title: 'CPU mmap() + DMA_BUF_IOCTL_SYNC',
      role: 'Sink / Host · 用户态虚存映射与缓存刷线',
      file: 'drivers/dma-buf/dma-buf.c:651-695 · carveout_heap.c:289-376',
      desc: '用户态对 dma_buf fd 调用 mmap() 取得虚拟地址；若为 cacheable 缓冲，读写前后必须成对调用 DMA_BUF_IOCTL_SYNC 触发 arch_sync_dma_*。',
      bullets: [
        'uncacheable 走 pgprot_writecombine，SYNC 空操作',
        'cacheable 走 cached 映射，SYNC 刷 D-Cache/Invalidate 保一致性'
      ]
    },
    sync_resv: {
      title: 'dma_resv Fence + kref 归零回收台',
      role: 'Sync / Reclaim · 并发栅栏同步与对称释放门控',
      file: 'drivers/dma-buf/dma-buf.c:858-875 · carveout_heap.c:105-116,475-486',
      desc: '协调多设备读写 dma_resv 锁与 fence 依赖；当所有 view fd 关闭且 detach 完毕后，carveout_heap_dma_buf_release() 调 kref_put(backing) 完成摘表与 gen_pool_free()。',
      bullets: [
        '逆序对称回收：detach -> release(view) -> backing kref==0 -> phys_map_del -> gen_pool_free',
        '多子视图并存时任一 fd 关闭不会提前归还物理段'
      ]
    }
  },

  matrices: [
    {
      id: 'heapBackend',
      title: '后端 Heap 策略切换 (Alloc 主链生效)',
      mode: 'single',
      showWhenGraphs: ['UserAllocFlow'],
      defaultSelected: 'carveout',
      options: [
        { id: 'carveout', label: 'carveout (uncached)', pillClass: 'pill-driver' },
        { id: 'cacheable', label: 'carveout-cacheable', pillClass: 'pill-driver' },
        { id: 'system', label: 'system (buddy sg)', pillClass: 'pill-driver' },
        { id: 'cma', label: 'linux,cma (cma_alloc)', pillClass: 'pill-driver' }
      ]
    },
    {
      id: 'importers',
      title: '共享消费终端叠加 (Importers)',
      mode: 'multi',
      showWhenGraphs: ['UserAllocFlow'],
      defaultSelected: ['vpu', 'npu', 'cpu'],
      options: [
        { id: 'vpu', label: 'VPU 编解码', pillClass: 'pill-companion' },
        { id: 'npu', label: 'NPU 推理', pillClass: 'pill-companion' },
        { id: 'cpu', label: 'CPU mmap+SYNC', pillClass: 'pill-companion' }
      ]
    }
  ],

  taxonomies: [
    {
      id: 'sources',
      title: 'Zone 0 外部输入与发起方',
      pillClass: 'pill-src',
      items: [
        { nodeId: 'src_app', label: 'Userspace ioctl()' },
        { nodeId: 'src_dts', label: 'DTS reserved_mem' },
        { nodeId: 'src_lookup', label: 'LOOKUP_BY_PHYS' },
        { nodeId: 'src_kdrv', label: '内核直调符号' }
      ]
    },
    {
      id: 'connectors',
      title: '跨边界路由器与核心契约',
      pillClass: 'pill-conn',
      items: [
        { nodeId: 'conn_fops_xa', label: 'cdev_map→XArray两跳' },
        { nodeId: 'conn_dmabuf', label: 'dma_buf_export (anon)' },
        { nodeId: 'xa_phys_map', label: 'carveout_phys_map' },
        { nodeId: 'conn_lookup', label: 'Lookup / SubFD 复用' }
      ]
    }
  ],

  graphs: {
    UserAllocFlow: {
      tabLabel: '1. UserAllocFlow (跨边界主分配链)',
      cam: [0.5, 27.5, 58.0],
      target: [0.5, 0.5, 0],
      sched: 'Userspace -> Kernel',
      examples: {
        carveout: 'open("/dev/dma_heap/carveout-heap") + ioctl(DMA_HEAP_IOCTL_ALLOC)',
        cacheable: 'open("/dev/dma_heap/carveout-heap-cacheable") + ioctl(ALLOC + SYNC)',
        system: 'open("/dev/dma_heap/system") + ioctl(DMA_HEAP_IOCTL_ALLOC)',
        cma: 'open("/dev/dma_heap/linux,cma") + ioctl(DMA_HEAP_IOCTL_ALLOC)'
      },
      truth: '1) 左侧 App 与 DTS 位于<b>框架边界外</b>；<br>2) 4 个设备共用 <code>&amp;dma_heap_fops</code>，经 <code>dma_heap_minors</code> (struct xarray → xa_node.slots[]) 二级路由到各自 Backend Worker；<br>3) 产出的是 <code>anon_inode:dmabuf</code> fd（绝不在 /dev 下）。',
      beats: [
        { title: '1. 外部请求发起', focus: ['src_app', 'src_dts'], desc: 'open + ioctl(ALLOC)' },
        { title: '2. 两跳路由器识别堆', focus: ['conn_fops_xa'], desc: 'cdev_map → XArray slots[minor]' },
        { title: '3. 后端切出物理池段', focus: ['worker_carveout', 'worker_system', 'worker_cma', 'pool_backing'], desc: 'Worker 占用 Backing 池' },
        { title: '4. 导出匿名 fd 多端共享', focus: ['conn_dmabuf', 'ext_hub', 'sink_vpu', 'sink_npu', 'sink_cpu'], desc: 'anon_inode:dmabuf 供 IP 映射' }
      ],
      buildScene(state, meta) {
        const hb = state.matrixState.heapBackend || 'carveout';
        const imps = Array.from(state.matrixState.importers || ['vpu']);
        const wMeta = {
          carveout: { id: 'worker_carveout', glyph: 'worker_decode_hw', title: 'CarveoutWorker', sub: 'gen_pool(wc·uncached)', col: 0x2563eb, pSub: 'GEN_POOL [4KB bitmap]' },
          cacheable: { id: 'worker_carveout', glyph: 'worker_encode', title: 'CarveoutCacheWorker', sub: 'gen_pool(cached+sync)', col: 0xd97706, pSub: 'GEN_POOL [cached]' },
          system: { id: 'worker_system', glyph: 'worker_recorder', title: 'SystemHeapWorker', sub: 'page_pool[8|4|0]', col: 0x0284c7, pSub: 'PAGE_POOL [order 8/4/0]' },
          cma: { id: 'worker_cma', glyph: 'worker_generic', title: 'CmaHeapWorker', sub: 'cma_alloc() 连续页', col: 0x0d9488, pSub: 'CMA_AREA [contiguous]' }
        }[hb] || { id: 'worker_carveout', glyph: 'worker_decode_hw', title: 'CarveoutWorker', sub: 'gen_pool', col: 0x2563eb, pSub: 'GEN_POOL' };

        const roles = [
          { id: 'conn_fops_xa', glyphKind: 'conn_1ton', title: 'cdev_map→XArray', sub: 'dma_heap_minors.slots[]', pos: [-5.6, 0.5, 0], size: [3.2, 2.0, 2.2], colorHex: 0x0ea5e9, labelSide: 1 },
          { id: wMeta.id, glyphKind: wMeta.glyph, title: wMeta.title, sub: wMeta.sub, pos: [-0.8, 0.5, 0], size: [3.3, 2.1, 2.2], colorHex: wMeta.col, labelSide: -1 },
          { id: 'pool_backing', kind: 'pool', title: 'Backing 物理池', sub: wMeta.pSub, pos: [4.0, 0.5, 0], size: [3.3, 2.2, 2.2], tokenShape: 'frame', colorHex: 0xd97706, labelSide: 1 },
          { id: 'conn_dmabuf', glyphKind: 'conn_1to1', title: 'dma_buf_export', sub: 'anon_inode:dmabuf fd', pos: [8.4, 0.5, 0], size: [3.1, 2.0, 2.1], colorHex: 0x9333ea, labelSide: -1 },
          { id: 'ext_hub', glyphKind: 'dispatcher', title: 'Importer Hub', sub: 'dma_buf_attach()+map', pos: [12.8, 0.5, 0], size: [3.1, 2.0, 2.1], colorHex: 0x059669, labelSide: 1 }
        ];
        const pipes = [
          { points: [[-3.9, 0.5, 0], [-2.5, 0.5, 0]], colorHex: 0x38bdf8 },
          { points: [[0.9, 0.5, 0], [2.2, 0.5, 0]], colorHex: 0xf59e0b },
          { points: [[5.8, 0.5, 0], [6.8, 0.5, 0]], colorHex: 0xa855f7 },
          { points: [[10.0, 0.5, 0], [11.2, 0.5, 0]], colorHex: 0x10b981 }
        ];

        const sinkDef = {
          vpu: { id: 'sink_vpu', glyph: 'display', title: 'VPU 编解码', sub: 'map_attachment()', col: 0x10b981 },
          npu: { id: 'sink_npu', glyph: 'npu', title: 'NPU 推理引擎', sub: 'sg / phys 基址直通', col: 0xec4899 },
          cpu: { id: 'sink_cpu', glyph: 'save', title: 'CPU mmap+SYNC', sub: 'DMA_BUF_IOCTL_SYNC', col: 0x14b8a6 }
        };
        imps.forEach((ik, idx) => {
          const sd = sinkDef[ik] || sinkDef.vpu;
          const zOff = (idx - (imps.length - 1) * 0.5) * 4.5;
          roles.push({
            id: sd.id,
            glyphKind: sd.glyph,
            title: sd.title,
            sub: sd.sub,
            pos: [17.4, 0.5, zOff],
            size: [2.8, 1.7, 1.8],
            colorHex: sd.col,
            labelSide: idx === 0 ? 1 : -1
          });
          pipes.push({
            points: [[14.4, 0.5, 0], [15.4, 0.5, zOff * 0.5], [16.0, 0.5, zOff]],
            colorHex: sd.col
          });
        });

        return {
          cliExample: meta.examples[hb],
          structSummary: `DMAHeapPipeline {\n  dev: /dev/dma_heap/${hb === 'cma' ? 'linux,cma' : (hb === 'cacheable' ? 'carveout-heap-cacheable' : hb)}\n  router: cdev_map[250] -> XArray\n  pool: ${wMeta.pSub}\n  importers: [${imps.join(', ')}]\n}`,
          boundaries: [
            { id: 'zone_ext', center: [-11.8, 0.6, 0], size: [3.8, 6.2, 8.8], title: 'ZONE 0: 外部请求/硬件源', sub: 'DMA-Heap 框架之外', edgeColor: 0x38bdf8 },
            { id: 'zone_core', center: [1.6, 0.5, 0], size: [18.4, 6.4, 8.4], title: 'Linux DMA-Heap & DMA-BUF Core', sub: 'cdev路由 -> Worker -> Pool -> anon导出', edgeColor: 0xc084fc }
          ],
          sources: [
            { id: 'src_app', glyphKind: 'src_raw', title: 'App / BufferAllocator', sub: 'ioctl(ALLOC)', pos: [-11.8, 1.5, -2.2], active: true, targetPt: [-7.2, 0.5, 0], labelSide: 1 },
            { id: 'src_dts', glyphKind: 'ref_doc', title: hb === 'system' ? 'Buddy 页框池' : 'DTS /reserved-mem', sub: hb === 'system' ? '散列内存页' : '物理保留基址', pos: [-11.8, -0.3, 2.2], active: true, targetPt: [-2.4, 0.5, 0], labelSide: -1 }
          ],
          roles,
          pipes
        };
      }
    },

    CarveoutBackingView: {
      tabLabel: '2. CarveoutBackingView (1池:M视图)',
      cam: [1.0, 29.0, 60.0],
      target: [1.0, 0.5, 0],
      sched: '1 Backing : M Views',
      examples: { _all: 'ALLOC_FD(#1) + LOOKUP_BY_PHYS / SUBFD(#2) -> 共享同一 Backing' },
      truth: '1) <b>为什么拆分 Backing 与 View？</b>多进程/子切片共享同一块连续物理段时，只要任意 View 仍被持有，<code>backing->refcount > 0</code> 绝不提前释放物理池；<br>2) <b>carveout_phys_map</b> 经 <code>xa_for_each</code> 反查复用现存 Backing（0 新物理分配）。',
      beats: [
        { title: '1. ALLOC 建 Backing 入池', focus: ['src_app', 'worker_carveout', 'pool_backing'], desc: 'gen_pool_alloc + kref=1' },
        { title: '2. phys_map XArray 登记', focus: ['xa_phys_map'], desc: 'paddr>>12 -> backing*' },
        { title: '3. PHYS 反查 / SubFD 加锁取View', focus: ['src_lookup', 'conn_lookup'], desc: 'xa_for_each 命中 kref++' },
        { title: '4. 多 View 同指单物理段', focus: ['view_slab', 'ext_hub'], desc: 'view#1 与 view#2 共存' }
      ],
      buildScene(_state, meta) {
        return {
          cliExample: meta.examples._all,
          structSummary: 'CarveoutDualLayer {\n  backing: gen_pool PA + kref\n  index: carveout_phys_map (XArray)\n  view#1: offset=0 (主ALLOC)\n  view#2: offset=delta (LOOKUP/SUBFD)\n}',
          boundaries: [
            { id: 'zone_ext', center: [-12.6, 0.6, 0], size: [3.8, 6.2, 9.2], title: 'ZONE 0: 两类外部调用方', sub: '分配方 vs 反查/切片方', edgeColor: 0x38bdf8 },
            { id: 'zone_carveout', center: [0.2, 0.5, 0], size: [19.4, 6.8, 12.6], title: 'carveout_heap.c 双层核心域', sub: '1 Backing (kref+XArray) : M Views (fd)', edgeColor: 0xc084fc }
          ],
          sources: [
            { id: 'src_app', glyphKind: 'src_raw', title: '主分配方 ALLOC', sub: 'DMA_HEAP_IOCTL_ALLOC', pos: [-12.6, 1.2, -2.5], active: true, targetPt: [-8.6, 0.5, -2.2], labelSide: 1 },
            { id: 'src_lookup', glyphKind: 'src_rtsp', title: '跨进程反查方', sub: 'LOOKUP_BY_PHYS / SUBFD', pos: [-12.6, 0.4, 2.5], active: true, targetPt: [-3.2, 0.5, 3.0], labelSide: -1 }
          ],
          roles: [
            { id: 'worker_carveout', glyphKind: 'worker_decode_hw', title: 'backing_alloc()', sub: 'kzalloc + gen_pool_alloc', pos: [-6.8, 0.5, -2.2], size: [3.2, 2.0, 2.1], colorHex: 0x2563eb, labelSide: -1 },
            { id: 'pool_backing', kind: 'pool', title: 'gen_pool Backing', sub: 'phys slab (kref=1..2)', pos: [-1.4, 0.5, -2.2], size: [3.2, 2.2, 2.2], tokenShape: 'frame', colorHex: 0xd97706, labelSide: 1 },
            { id: 'xa_phys_map', glyphKind: 'queue_strip', title: 'carveout_phys_map', sub: 'DEFINE_XARRAY(paddr>>12)', pos: [3.8, 0.5, -2.2], size: [3.2, 1.8, 2.0], colorHex: 0x6366f1, labelSide: -1 },
            { id: 'conn_lookup', glyphKind: 'conn_existing', title: 'Lookup / SubFD', sub: '复用 Backing 零新分配', pos: [-1.4, 0.5, 3.2], size: [3.2, 2.0, 2.1], colorHex: 0xf59e0b, labelSide: -1 },
            { id: 'view_slab', glyphKind: 'worker_recorder', title: 'export_view() × 2', sub: 'view#1(0) & view#2(off)', pos: [6.4, 0.5, 2.2], size: [3.2, 2.0, 2.2], colorHex: 0x9333ea, labelSide: -1 },
            { id: 'ext_hub', glyphKind: 'dispatcher', title: '多进程 FD 共享', sub: 'kref 归零才 gen_pool_free', pos: [13.2, 0.5, 0], size: [3.3, 2.0, 2.3], colorHex: 0x10b981, labelSide: 1 }
          ],
          pipes: [
            { points: [[-5.1, 0.5, -2.2], [-3.1, 0.5, -2.2]], colorHex: 0x38bdf8 },
            { points: [[0.3, 0.5, -2.2], [2.1, 0.5, -2.2]], colorHex: 0xf59e0b },
            { points: [[5.4, 0.5, -2.2], [6.4, 0.5, 1.0]], colorHex: 0xa855f7 },
            { points: [[3.8, 0.5, -1.2], [1.2, 0.5, 1.2], [-1.4, 0.5, 2.1]], colorHex: 0xfbbf24, dashed: true },
            { points: [[0.3, 0.5, 3.2], [3.6, 0.5, 2.8], [4.7, 0.5, 2.2]], colorHex: 0xf59e0b },
            { points: [[8.1, 0.5, 2.2], [10.4, 0.5, 1.0], [11.5, 0.5, 0]], colorHex: 0x10b981 }
          ]
        };
      }
    },

    KernelDirectBypass: {
      tabLabel: '3. KernelDirect & 0-Pool特例',
      cam: [0.5, 24.5, 48.0],
      target: [0.5, 0.5, 0],
      sched: 'Bypass / Degenerate Modes',
      examples: { _all: 'dma_heap_buffer_alloc(heap, len) | ioctl(/dev/carveout-lookup)' },
      truth: '⚠️ <b>两大架构直通特例（破除单一路径错觉）</b>：<br>1) <b>上轨</b>：内核驱动直调 <code>dma_heap_buffer_alloc()</code> <b>跳过 VFS/ioctl</b>（0 file#1）；<br>2) <b>下轨</b>：<code>/dev/carveout-lookup</code> 走 0-Pool 反查（0 新物理段分配）。',
      beats: [
        { title: '1. 内核模块直调绕过 VFS', focus: ['src_kdrv', 'bypass_vfs'], desc: '0 open() / 0 ioctl / 直进 ops->allocate' },
        { title: '2. 后端直接切段输出', focus: ['worker_carveout', 'pool_backing'], desc: '返回 struct dma_buf *' },
        { title: '3. misc 0-Pool 反查特例', focus: ['src_lookup', 'bypass_nopool', 'conn_dmabuf'], desc: '0 gen_pool_alloc，直接返回 view fd' }
      ],
      buildScene(_state, meta) {
        return {
          cliExample: meta.examples._all,
          structSummary: 'SpecialCases {\n  caseA: KernelConsumer -> dma_heap_buffer_alloc() [No VFS]\n  caseB: /dev/carveout-lookup [No gen_pool_alloc]\n}',
          boundaries: [
            { id: 'zone_ext', center: [-11.5, 0.5, 0], size: [3.6, 5.8, 9.0], title: 'ZONE 0: 特例触发源', sub: '内核态符号 vs misc反查', edgeColor: 0x38bdf8 },
            { id: 'zone_bypass', center: [1.0, 0.5, 0], size: [15.5, 6.2, 11.4], title: '绕过/零分配对照域', sub: '上轨无VFS · 下轨无新池分配', edgeColor: 0xf59e0b }
          ],
          sources: [
            { id: 'src_kdrv', glyphKind: 'src_gen_clock', title: '内核驱动直调', sub: 'dma_heap_find()', pos: [-11.5, 0.8, -2.8], active: true, targetPt: [-7.0, 0.5, -2.8], labelSide: 1 },
            { id: 'src_lookup', glyphKind: 'src_rtsp', title: 'Root 反查客户端', sub: '/dev/carveout-lookup', pos: [-11.5, 0.4, 2.8], active: true, targetPt: [-5.4, 0.5, 2.8], labelSide: -1 }
          ],
          roles: [
            { id: 'bypass_vfs', glyphKind: 'noop_empty', title: '0-VFS 直通门', sub: '无 open() · 0 copy_from_user', pos: [-4.6, 0.5, -2.8], size: [3.6, 1.9, 2.1], colorHex: 0x38bdf8, labelSide: 1 },
            { id: 'worker_carveout', glyphKind: 'worker_decode_hw', title: 'ops->allocate()', sub: '跳过 fops 直接分配', pos: [0.8, 0.5, -2.8], size: [3.2, 2.0, 2.1], colorHex: 0x2563eb, labelSide: -1 },
            { id: 'pool_backing', kind: 'pool', title: 'Backing 池输出', sub: '直接返回 dma_buf *', pos: [6.0, 0.5, -2.8], size: [3.2, 2.1, 2.1], tokenShape: 'frame', colorHex: 0x10b981, labelSide: 1 },
            { id: 'bypass_nopool', glyphKind: 'noop_empty', title: '0-Pool 反查特例', sub: '0 gen_pool_alloc() · 复用现段', pos: [-2.2, 0.5, 2.8], size: [3.8, 1.9, 2.2], colorHex: 0xf59e0b, labelSide: -1 },
            { id: 'conn_dmabuf', glyphKind: 'conn_1to1', title: '视图导出 fd', sub: 'carveout_heap_export_view()', pos: [5.4, 0.5, 2.8], size: [3.4, 2.0, 2.1], colorHex: 0x9333ea, labelSide: -1 },
            { id: 'ext_hub', glyphKind: 'dispatcher', title: '下游统一消费', sub: 'kernel dma_buf* 或 user fd', pos: [11.8, 0.5, 0], size: [3.2, 2.0, 2.4], colorHex: 0x059669, labelSide: 1 }
          ],
          pipes: [
            { points: [[-2.7, 0.5, -2.8], [-0.9, 0.5, -2.8]], colorHex: 0x38bdf8, dashed: true },
            { points: [[2.5, 0.5, -2.8], [4.3, 0.5, -2.8]], colorHex: 0x10b981 },
            { points: [[7.7, 0.5, -2.8], [9.4, 0.5, -1.3], [10.1, 0.5, 0]], colorHex: 0x10b981 },
            { points: [[-0.2, 0.5, 2.8], [3.6, 0.5, 2.8]], colorHex: 0xf59e0b, dashed: true },
            { points: [[7.2, 0.5, 2.8], [9.4, 0.5, 1.3], [10.1, 0.5, 0]], colorHex: 0xa855f7 }
          ]
        };
      }
    },

    CrossDeviceShareSync: {
      tabLabel: '4. CrossDeviceSync (1:N并发与对称释放)',
      cam: [0.5, 28.5, 58.0],
      target: [0.5, 0.5, 0],
      sched: 'dma_resv Fence + kref Release',
      examples: { _all: 'VPU + NPU + CPU(SYNC) 并发访问 -> close(fd)/detach -> kref 归零释放' },
      truth: '1) <code>dma_buf</code> 为 1:N 中枢：多个设备可并发 <code>attach/map</code> 同一块内存；<br>2) <b>dma_resv + CACHE_SYNC</b> 保多方一致性，只有所有 <code>view->fd</code> 关闭、<code>kref==0</code> 时才执行 <code>phys_map_del + gen_pool_free</code>。',
      beats: [
        { title: '1. dma_buf 导出就绪', focus: ['pool_backing', 'conn_dmabuf'], desc: '带 dma_resv 锁的通用句柄' },
        { title: '2. 1:N 多设备/CPU 导入', focus: ['ext_hub', 'sink_vpu', 'sink_npu', 'sink_cpu'], desc: 'attach + map + mmap/SYNC' },
        { title: '3. 并发 Fence / 缓存同步', focus: ['sync_resv'], desc: 'dma_resv 协调读写栅栏' },
        { title: '4. 对称逆序归池', focus: ['sync_resv', 'pool_backing'], desc: 'detach -> backing_put(0) -> gen_pool_free' }
      ],
      buildScene(_state, meta) {
        return {
          cliExample: meta.examples._all,
          structSummary: 'DMABufShare {\n  exporter: struct dma_buf + dma_resv\n  importers: [VPU, NPU, CPU mmap+SYNC]\n  reclaim: fput -> detach -> view_release -> kref_put -> gen_pool_free\n}',
          boundaries: [
            { id: 'zone_exp', center: [-8.2, 0.5, 0], size: [10.6, 5.6, 7.0], title: 'ZONE 1: DMA-BUF 导出与承载', sub: 'Backing Pool -> dma_buf_export()', edgeColor: 0x38bdf8 },
            { id: 'zone_share', center: [5.8, 0.5, 0], size: [16.4, 6.8, 13.4], title: '1:N 多设备并发导入 × 同步回收域', sub: 'dma_buf_attach / SYNC / dma_resv / kref', edgeColor: 0xc084fc }
          ],
          sources: [],
          roles: [
            { id: 'pool_backing', kind: 'pool', title: 'Backing 物理池', sub: 'kref = N(views) > 0', pos: [-10.8, 0.5, 0], size: [3.2, 2.2, 2.2], tokenShape: 'frame', colorHex: 0xd97706, labelSide: 1 },
            { id: 'conn_dmabuf', glyphKind: 'conn_1ton', title: 'dma_buf (1:N)', sub: 'attachments 双向链表', pos: [-5.6, 0.5, 0], size: [3.2, 2.0, 2.2], colorHex: 0x0ea5e9, labelSide: -1 },
            { id: 'ext_hub', glyphKind: 'dispatcher', title: 'Attach/Map 分发', sub: '每设备独立 sgt', pos: [-0.4, 0.5, 0], size: [3.1, 2.0, 2.2], colorHex: 0x059669, labelSide: 1 },
            { id: 'sink_vpu', glyphKind: 'display', title: 'VPU 硬件导入', sub: 'dma_buf_map_attachment()', pos: [5.0, 0.5, -4.4], size: [2.9, 1.7, 1.8], colorHex: 0x2563eb, labelSide: -1 },
            { id: 'sink_npu', glyphKind: 'npu', title: 'NPU 硬件导入', sub: 'IOCTL_PHYS / sgt 映射', pos: [5.0, 0.5, 0.2], size: [2.9, 1.7, 1.8], colorHex: 0xec4899, labelSide: -1 },
            { id: 'sink_cpu', glyphKind: 'save', title: 'CPU mmap+SYNC', sub: 'begin/end_cpu_access()', pos: [5.0, 0.5, 4.8], size: [2.9, 1.7, 1.8], colorHex: 0x14b8a6, labelSide: -1 },
            { id: 'sync_resv', glyphKind: 'comparator', title: 'dma_resv + kref_put', sub: '同步栅栏与归零回收台', pos: [11.8, 3.0, -0.4], size: [3.6, 1.9, 2.6], colorHex: 0x9333ea, labelSide: 1 }
          ],
          pipes: [
            { points: [[-9.0, 0.5, 0], [-7.3, 0.5, 0]], colorHex: 0xf59e0b },
            { points: [[-3.9, 0.5, 0], [-2.1, 0.5, 0]], colorHex: 0x38bdf8 },
            { points: [[1.2, 0.5, 0], [2.6, 0.5, -2.4], [3.5, 0.5, -4.2]], colorHex: 0x38bdf8 },
            { points: [[1.2, 0.5, 0], [3.5, 0.5, 0.2]], colorHex: 0xec4899 },
            { points: [[1.2, 0.5, 0], [2.6, 0.5, 2.6], [3.5, 0.5, 4.6]], colorHex: 0x14b8a6 },
            { points: [[6.6, 0.8, -4.0], [9.2, 2.0, -1.8], [10.0, 2.6, -0.8]], colorHex: 0xa855f7 },
            { points: [[6.6, 0.8, 0.2], [9.1, 2.0, 0.0], [9.9, 2.6, -0.4]], colorHex: 0xa855f7 },
            { points: [[6.6, 0.8, 4.4], [9.2, 2.0, 1.6], [10.0, 2.6, 0.2]], colorHex: 0xa855f7 }
          ]
        };
      }
    }
  }
};
