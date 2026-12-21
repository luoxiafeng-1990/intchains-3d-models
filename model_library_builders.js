/**
 * Pure Abstract 3D Model Template Library v5 (26 Modular & Source-Grounded Architecture Templates)
 * Every template strictly accepts dynamic `params` merging cleanly with `DEFAULT_*_CFG`.
 * Retired: T11 (PointerBindingMatrix), T12 (InterfaceContractMatrix), T24 (Refcount consolidated into T20), T26 (consolidated into T01).
 * Extracted Modular SDK Building Blocks:
 *  - T15: BuildGraphTemplate<MultiWorkerConfig, Group, Connector> (replaces old hardcoded CorePipeline)
 *  - T20: MultiProcessResourceIPCTemplate<ProcA4, Pool/kref, IPC> (Mutex Pool Wait-Queue + kref Shared Refcount + Pipe/Socket/SHM/FastDDS IPC)
 *  - T26: DataSourceTemplate<Inputs, Wrapper, UnifiedIFace>
 *  - T27: BufferPoolTemplate<BufferPoolType, Cap, HorizontalCuboids>
 *  - T28: ComparatorTemplate<BalanceScale, QualityMetrics>
 *  - T29: DisplayDeviceTemplate<Fmt, FPS, FBPool, PageFlip>
 */
(function (global) {
  'use strict';

  function makeBox(w, h, d, fillHex, edgeHex, op, emi) {
    const P = global.CodeExplainer3DPrefabs;
    if (P && P.makeEdgesBox) return P.makeEdgesBox(w, h, d, fillHex, edgeHex, op, emi);
    const geom = new THREE.BoxGeometry(w, h, d);
    const mat = new THREE.MeshStandardMaterial({
      color: fillHex,
      emissive: fillHex,
      emissiveIntensity: emi !== undefined ? emi : 0.28,
      transparent: op !== undefined && op < 1,
      opacity: op !== undefined ? op : 1,
      roughness: 0.36
    });
    const m = new THREE.Mesh(geom, mat);
    m.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(geom),
      new THREE.LineBasicMaterial({ color: edgeHex || 0x38bdf8, transparent: true, opacity: 0.92 })
    ));
    return m;
  }

  function makeHollowWireBox(w, h, d, edgeHex, fillHex, op) {
    const geom = new THREE.BoxGeometry(w, h, d);
    const mat = new THREE.MeshBasicMaterial({
      color: fillHex || 0x475569,
      transparent: true,
      opacity: op !== undefined ? op : 0.16,
      depthWrite: false
    });
    const m = new THREE.Mesh(geom, mat);
    m.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(geom),
      new THREE.LineBasicMaterial({ color: edgeHex || 0x94a3b8, transparent: true, opacity: 0.94 })
    ));
    return m;
  }

  function makeArrow(p1, p2, col, r) {
    const P = global.CodeExplainer3DPrefabs;
    if (P && P.makeStraightArrow) return P.makeStraightArrow(p1, p2, col, r || 0.055);
    const g = new THREE.Group();
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    if (len < 0.05) return g;
    const mat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.48 });
    const n = dir.clone().normalize();
    const shaft = Math.max(0.05, len - 0.34);
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r || 0.055, r || 0.055, shaft, 10), mat);
    cyl.position.copy(p1).addScaledVector(n, shaft * 0.5);
    cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
    const cone = new THREE.Mesh(new THREE.ConeGeometry((r || 0.055) * 2.7, 0.34, 10), mat);
    cone.position.copy(p1).addScaledVector(n, len - 0.17);
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
    g.add(cyl, cone);
    return g;
  }

  function makeCurvePipe(points, col, r) {
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.Mesh(
      new THREE.TubeGeometry(curve, 32, r || 0.06, 10, false),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.44, roughness: 0.3 })
    );
  }

  function makeCanvasMesh(w, h, pxW, drawFn) {
    const cv = document.createElement('canvas');
    cv.width = pxW || 960;
    cv.height = Math.max(64, Math.round(cv.width * (h / w)));
    const ctx = cv.getContext('2d');
    drawFn(ctx, cv.width, cv.height);
    const tex = new THREE.CanvasTexture(cv);
    tex.needsUpdate = true;
    return new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true })
    );
  }

  function makePlaque(w, h, lines, fillCss, borderCss, textColors) {
    const arr = Array.isArray(lines) ? lines : [String(lines || '')];
    const m = makeCanvasMesh(w, h, 1536, (ctx, cw, ch) => {
      ctx.fillStyle = fillCss || '#0a1628';
      ctx.fillRect(0, 0, cw, ch);
      ctx.strokeStyle = borderCss || '#38bdf8';
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, cw - 10, ch - 10);
      ctx.textBaseline = 'middle';
      const padX = Math.min(64, Math.max(36, Math.round(cw * 0.036)));
      const maxW = cw - padX * 2;
      const nL = Math.max(1, arr.length);
      const scaleH = ch / Math.max(160, nL * 92);
      arr.forEach((ln, idx) => {
        const y = ((idx + 0.5) / nL) * ch;
        const customCol = Array.isArray(textColors) ? textColors[idx] : null;
        const basePx = idx === 0 ? (nL >= 3 ? 52 : 60) : (idx === 1 ? 46 : 42);
        const px = Math.min(78, Math.max(34, Math.round(basePx * Math.min(1.35, Math.max(0.88, scaleH)))));
        ctx.fillStyle = customCol || (idx === 0 ? '#ffffff' : (idx === 1 ? '#86efac' : '#bae6fd'));
        ctx.font = `${idx === 0 ? 800 : 700} ${px}px "Noto Sans CJK SC", ui-monospace, monospace`;
        ctx.fillText(String(ln || ''), padX, y, maxW);
      });
    });
    m.userData.isPlaque = true;
    m.userData._plaqueLines = arr.slice();
    m.userData._plaqueFill = fillCss || '#0a1628';
    m.userData._plaqueBorder = borderCss || '#38bdf8';
    return m;
  }

  function lbl(collector, mesh, text, colorHex) {
    if (typeof collector === 'function') collector(mesh, text, colorHex);
  }

  function mkCanonLabelAdapter(collector, maxLabels) {
    let count = 0;
    return function (mesh, text, cls) {
      if (!mesh || !text) return;
      if (maxLabels && count >= maxLabels) return;
      let raw = String(text).split('\n')[0].trim().replace(/^\/\*\s*|\s*\*\/$/g, '').trim();
      let hex = 0x38bdf8;
      const s = String(cls || '');
      if (s.includes('active') || s.includes('lit') || s.includes('amber') || s.includes('gold')) hex = 0xfbbf24;
      else if (s.includes('green') || s.includes('done') || s.includes('emerald')) hex = 0x34d399;
      else if (s.includes('purple') || s.includes('anon') || s.includes('xa')) hex = 0xc084fc;
      else if (s.includes('red') || s.includes('fault') || s.includes('del')) hex = 0xfb7185;
      lbl(collector, mesh, raw, hex);
      count++;
    };
  }

  function hideFrontNameplates(obj) {
    if (obj && typeof obj.traverse === 'function') {
      obj.traverse(ch => { if (ch.userData && ch.userData.isNameplate) ch.visible = false; });
    }
  }

  function mkTopologyLabelAdapter(collector, maxLabels, forceNodes) {
    let count = 0;
    return function (item) {
      if (!item || !item.title) return;
      if (maxLabels && count >= maxLabels) return;
      if (item.anchorWorldDirect) {
        lbl(collector, { _worldPos: item.anchorWorldDirect }, item.title, item.colorHex || 0x7dd3fc);
        count++;
      } else if (item.mesh && forceNodes) {
        hideFrontNameplates(item.mesh);
        lbl(collector, item.mesh, item.title, item.colorHex || 0x38bdf8);
        count++;
      }
    };
  }

  // =========================================================================
  // Full Default Config Contracts (Every T01..T26 template reads `params`)
  // =========================================================================
  const DEFAULT_CALLTREE_CFG = {
    headerLabel: 'CallTreeTemplate<FnFrame> · 时序驱动 + 源码联动',
    activeStep: 2,
    steps: [
      { lbl: 't=0 entry_fn(args...)', depth: 0, codeLine: 'int entry_fn(struct ctx *c) {', vars: { 'c': '0xffff_8800_0100', 'flags': '0x03', 'state': 'INIT' } },
      { lbl: 't=1 helper_a(ctx)', depth: 1, codeLine: '  ret = helper_a(c);', vars: { 'ret': '0', 'c->size': '4096 (4KB)', 'state': 'PREPARED' } },
      { lbl: 't=2 sub_op(ctx->ptr)', depth: 2, codeLine: '  buf = sub_op(c->ptr, 4096);', vars: { 'buf': '0x8000_6000', 'bitmap': '0b0_1111_0000', 'state': 'ACTIVE' } },
      { lbl: 't=3 sub_commit(res)', depth: 2, codeLine: '  kref_get(&buf->ref); commit(res);', vars: { 'kref': '2', 'dma_addr': '0x8000_6000', 'state': 'COMMITTED' } },
      { lbl: 't=4 post_hook(status)', depth: 1, codeLine: '  return post_hook(STATUS_OK);', vars: { 'status': '0 (OK)', 'fd': '3', 'state': 'DONE' } }
    ],
    arcs: [{ from: 2, to: 1, label: 'ret val' }]
  };

  const DEFAULT_STATE_MACHINE_CFG = {
    activeId: 'BUSY',
    states: [
      { id: 'INIT', kind: 'normal', action: 'alloc_ctx() / reset_regs()' },
      { id: 'IDLE', kind: 'ready', action: 'poll_ready() / await req' },
      { id: 'BUSY', kind: 'active', action: 'process_frame() / dma_xfer()' },
      { id: 'WAIT', kind: 'wait', action: 'wait_event_timeout(5s)' },
      { id: 'ERR', kind: 'fault', action: 'rollback_state() / log_err()' },
      { id: 'STOPPED', kind: 'terminal', action: 'release_res() / free(ctx)' }
    ],
    transitions: [
      { from: 'INIT', to: 'IDLE', evt: 'init_ok' },
      { from: 'IDLE', to: 'BUSY', evt: 'acquire' },
      { from: 'BUSY', to: 'WAIT', evt: 'queue_full' },
      { from: 'WAIT', to: 'ERR', evt: 'timeout' },
      { from: 'BUSY', to: 'STOPPED', evt: 'shutdown' }
    ]
  };

  const DEFAULT_THREAD_CFG = {
    layout: 'stack',
    threads: [
      {
        id: 'T0_Worker',
        tid: 'TID:0x101 (RUN)',
        fds: 'FD[0,1,3*] (共有/私有表)',
        mm: 'MM:0x4000_0000 | TLS:0x7f10',
        loopSteps: ['1. epoll_wait()', '2. decode_task()', '3. commit_out()'],
        color: 0x0284c7
      }
    ]
  };

  const DEFAULT_LINKEDLIST_CFG = {
    headLabel: 'HEAD<T*>',
    mode: 'circular', // 'singly' | 'doubly' | 'circular'
    nodes: [
      { label: 'Node[0]<T>', sub: 'kref=1', lit: false },
      { label: 'Node[1]<T> ★', sub: 'kref=2', lit: true },
      { label: 'Node[2]<T>', sub: 'kref=1', lit: false }
    ]
  };

  const DEFAULT_ARRAY_CFG = {
    title: 'ElemT array[0 .. N-1] (连续 1 列栈)',
    slots: [
      { label: '[0] ElemT val_0', mode: 'filled' },
      { label: '[1] ElemT val_1', mode: 'filled' },
      { label: '··· 连续下标 [2 .. k-1] 省略 ···', mode: 'ellipsis' },
      { label: '[k] ElemT val_k ★ (Active)', mode: 'lit' },
      { label: '[N-1] (空槽位 Empty / Uninit)', mode: 'empty' }
    ]
  };

  const DEFAULT_HASHTABLE_CFG = {
    hashExpr: 'key -> hash(key) % N',
    tableTitle: 'Bucket<K,V>* table[N]',
    buckets: [
      { idx: '[0]', hasChain: true, lit: false, chain: ['Node<K1,V1>', 'Node<K5,V5>'] },
      { idx: '[1] NULL', hasChain: false, lit: false, chain: [] },
      { idx: '[2] ★ 碰撞链', hasChain: true, lit: true, chain: ['Node<K2,V2>', 'Node<K4,V4>', 'Node<K8,V8>'] },
      { idx: '··· [3..n-2] ···', hasChain: false, ellipsis: true, chain: [] },
      { idx: '[n-1] NULL', hasChain: false, lit: false, chain: [] }
    ]
  };

  const DEFAULT_TREE_CFG = {
    headerLabel: 'TreeTemplate<NodeT> (Tab-1 标准缩进树)',
    nodes: [
      { lbl: 'Root Node<T>', depth: 0, isDone: true },
      { lbl: '├─ Branch_A<T>', depth: 1, isDone: true },
      { lbl: '│  ├─ Leaf_A0<T>', depth: 2 },
      { lbl: '│  └─ Leaf_A1<T>', depth: 2, isActive: true },
      { lbl: '└─ Branch_B<T>', depth: 1, isDone: true },
      { lbl: '   └─ Leaf_B0<T>', depth: 2 }
    ],
    arcs: [{ from: 3, to: 1, label: 'parent*' }]
  };

  const DEFAULT_RINGBUFFER_CFG = {
    title: 'RingBuffer<SlotT, Cap=10>',
    capacity: 10,
    headIdx: 5,
    tailIdx: 1
  };

  const DEFAULT_MEMORY_CFG = {
    segments: [
      { id: 'Seg_A', label: '连续物理块 A (实心绿 · 4MB)', sizeRatio: 3.2, contiguous: true },
      { id: 'Gap_0', label: '未分配空洞 Gap (同高灰空 · 2MB)', sizeRatio: 1.8, contiguous: false },
      { id: 'Seg_B', label: '连续物理块 B (实心绿 · 3MB)', sizeRatio: 2.6, contiguous: true },
      { id: 'Gap_1', label: '尾部空洞 (同高灰空 · 2MB)', sizeRatio: 1.8, contiguous: false }
    ],
    scatterPages: [1, 0, 1, 0, 0, 1, 1, 0]
  };

  const DEFAULT_BITFIELD_CFG = {
    wordBits: 32,
    regName: 'REG_CTRL_STATUS (0x0010)',
    words: null, // Optional multi-word bank array [{ regName, fields[] }]
    fields: [
      { msb: 31, lsb: 24, name: 'BUS_ID', perm: 'RO', reserved: false, desc: '总线设备标识号 (只读)' },
      { msb: 23, lsb: 16, name: 'RESERVED', perm: 'RESV', reserved: true, desc: '硬件保留位 (写 0 / 读回恒 0)' },
      { msb: 15, lsb: 8,  name: 'IRQ_MASK', perm: 'RW', reserved: false, desc: '中断掩码向量 (1=屏蔽对应通道)' },
      { msb: 7,  lsb: 4,  name: 'DMA_MODE', perm: 'RW', reserved: false, desc: '传输模式 (0=Scatter / 1=Contig)' },
      { msb: 3,  lsb: 1,  name: 'RESERVED', perm: 'RESV', reserved: true, desc: '未来扩展保留位' },
      { msb: 0,  lsb: 0,  name: 'ENABLE', perm: 'RW', reserved: false, desc: '模块全局使能开关 (1=Enable)' }
    ]
  };

  const DEFAULT_STRUCT_SCHEMA = {
    typeA: {
      name: 'struct DeviceContext<T>',
      loc: 'include/core/device_ctx.h:42',
      fields: [
        { decl: 'uint32_t dev_id;', val: '实例编号 = 0x1001', type: 'uint32_t' },
        { decl: 'enum FsmState state;', val: '当前态 = BUSY (2)', type: 'enum FsmState' },
        { decl: 'const struct OpsVtable *ops;', val: '回调虚表指针 -> 右侧子塔 ▸', type: 'const struct OpsVtable *', sub: 'OpsVtable' },
        { decl: 'atomic_t refcnt;', val: '引用计数 = 3 (活跃持有)', type: 'atomic_t' },
        { decl: 'void *priv_buf;', val: '私有缓存基址 0xffff_8800_1200', type: 'void *' }
      ]
    },
    typeB: {
      name: 'struct OpsVtable<T>',
      loc: 'include/core/ops_vtable.h:18',
      fields: [
        { decl: 'int (*open)(DeviceContext *c);', val: '打开设备节点回调 = core_open', type: 'fn_ptr' },
        { decl: 'int (*submit)(DeviceContext *c, Cmd *cmd);', val: '提交任务回调 = core_submit', type: 'fn_ptr' },
        { decl: 'void (*release)(DeviceContext *c);', val: '释放引用析构 = core_release', type: 'fn_ptr' }
      ]
    }
  };

  const DEFAULT_BUILD_GRAPH_CFG = {
    preset: 'HwSwCompare', // 'SingleWorker' | 'EncodeThenDecode' | 'HwSwCompare' | 'SourceRefQuality' | 'Cascade2Group'
    schedule: 'RunOne',    // 'RunOne' | 'RunNParallel' | 'RunNBatch'
    connectorMode: 'ONE_TO_MANY',
    connectorSourceKind: 'FromProducerWorkerBufferPool',
    enableFrameSync: true,
    compareToSource: false,
    externalConsume: 'DISPLAY | SAVE_RAW'
  };

  const DEFAULT_BUILD_CFG = {
    dirTitle: '▼ src/module/ (Makefile)',
    ruleText: 'obj-$(CONFIG_DRV) += ...',
    archiveTitle: 'built-in.a / libmod.a',
    archiveSub: 'ar rcS (目标归档器)',
    targetTitle: 'target.ko / app.elf',
    targetSub: 'ld + modpost -> image',
    files: [
      { file: 'core.c -> core.o',         prov: '[Linux 原生]',    compiled: true,  col: 0x059669, edge: 0x34d399 },
      { file: 'ops.c -> ops.o',           prov: '[公司修改 MOD]',  compiled: true,  col: 0xd97706, edge: 0xfbbf24 },
      { file: 'ext_hook.c -> ext_hook.o', prov: '[公司新增 NEW]',  compiled: true,  col: 0xbe123c, edge: 0xfb7185 },
      { file: 'legacy_dbg.c (未编译)',    prov: 'CONFIG_DBG=n 灰置', compiled: false, col: 0x334155, edge: 0x64748b }
    ]
  };

  const DEFAULT_SHELL_CFG = {
    title: 'LiveKernelStateShell3D · OS 文件树',
    badge: '实时节点 Diff',
    dev: ['+ dev_node/slot_0  (cdev major:0)', '+ dev_node/slot_1  (cdev major:1)'],
    sys: ['~ class/dev_grp/slot_0/dev -> ../../devices/virtual'],
    proc: ['+ fd/3 -> anon_inode:[handle_obj]', 'fd/4 -> socket:[1024]', '- fd/5 [unlinked / closed]']
  };

  const DEFAULT_CONFIG_CASCADE_CFG = {
    layers: [
      { title: 'Layer 0 [最低优先级 Default]', kv: 'buf=4M; cache=1; log=WARN', c: 0x059669, edge: 0x6ee7b7, targetIdx: 3 },
      { title: 'Layer 1 [板级配置 Board DTS]', kv: 'buf=8M; irq_pin=42', c: 0x0284c7, edge: 0x7dd3fc, targetIdx: 2 },
      { title: 'Layer 2 [编译宏 Kconfig]',     kv: '#define LOG_LVL DEBUG', c: 0x7c3aed, edge: 0xc4b5fd, targetIdx: 1 },
      { title: 'Layer 3 [最高优先级 CLI ★]', kv: '--buf_sz=16M (强制胜出)', c: 0xd97706, edge: 0xfde047, targetIdx: 0 }
    ],
    resolved: [
      { k: 'buf_sz',  v: '16M',    src: 'WIN: L3 CLI',      old: '已覆盖: 8M, 4M' },
      { k: 'log_lvl', v: 'DEBUG',  src: 'WIN: L2 Macro',    old: '已覆盖: WARN' },
      { k: 'irq_pin', v: '42',     src: 'FROM: L1 DTS',     old: '板级直接生效' },
      { k: 'cache',   v: '1 (ON)', src: 'FROM: L0 Default', old: '默认兜底值' }
    ]
  };

  const DEFAULT_SPEC_DIFF_CFG = {
    specTitle: '架构设计 Spec (Expected Flow)',
    specSub: '设计文档要求按序 1 -> 2 -> 3 执行',
    actualTitle: '源码真实实现 Audit (Actual Code)',
    actualSub: '逐行比对发现真实源码漏锁与空桩!',
    rows: [
      { spec: ['1. validate_args(ctx)', '校验输入指针与缓冲边界'], act: ['✅ MATCH: ctx_check() 生效', 'src/entry.c:42 (真实校验)'], status: 'ok' },
      { spec: ['2. mutex_lock(&dev->lock)', '多线程访问必须加锁保护'], act: ['❌ MISSING: 源码未加锁!', 'grep mutex_lock -> 0 hits!'], status: 'missing' },
      { spec: ['3. submit_hw_cmd(desc)', '真实下发任务到硬件队列'], act: ['⚠ STUB: return 0; // TODO', 'src/hw_ops.c:118 仅返假成功'], status: 'stub' }
    ]
  };

  // --- New T19..T26 Config Contracts ---
  const DEFAULT_PRIVILEGE_CFG = {
    zones: [
      { id: 'U', title: 'Ring-3 用户态 (UserSpace)', sub: 'glibc / App / CLI', color: 0x0284c7, edge: 0x7dd3fc },
      { id: 'K', title: 'Ring-0 内核态 (Kernel/VFS)', sub: 'syscall / driver / mm', color: 0x059669, edge: 0x6ee7b7 },
      { id: 'H', title: '硬件物理域 (HW / MMIO)', sub: 'Reg / DMA Engine / IRQ', color: 0xd97706, edge: 0xfde047 }
    ],
    crossings: [
      { step: '1. ioctl(fd, CMD)', fromZone: 0, toZone: 1, portal: 'Syscall 陷入', y: 2.3, col: 0x38bdf8 },
      { step: '2. copy_from_user()', fromZone: 1, toZone: 2, portal: 'writel(MMIO)', y: 0.0, col: 0xfbbf24 },
      { step: '3. HW IRQ -> wake_up()', fromZone: 2, toZone: 1, portal: 'HardIRQ 回调', y: -2.3, col: 0x34d399 }
    ]
  };

  const DEFAULT_CONCURRENCY_CFG = {
    resourceName: 'SharedResource<Mutex / kref_obj>',
    resourceMode: 'mutex_pool', // 'mutex_pool' (exclusive wait_list) | 'kref_shared' (refcnt 3->2->1->0 release)
    phase: 2,                   // 0..4 for mutex_pool
    showSandbox: false,
    sandboxTitle: 'IsolationCage<PGID / Namespace>',
    ipcMode: 'pipe',            // 'none' | 'pipe' | 'socket' | 'shm_dmabuf' | 'fastdds'
    processes: [
      { id: 'Proc_A', tid: 'PID:101', fds: 'FD[0,1,3*(res)]', mm: 'MM:0x4000 | First', loopSteps: ['1. acquire_from_pool()', '2. release_to_pool()'], color: 0x0284c7 },
      { id: 'Proc_B', tid: 'PID:102', fds: 'FD[0,1,4*(wait)]', mm: 'MM:0x5000 | QueueHead', loopSteps: ['1. enqueue_pool_wait()', '2. wake_pop_acquire()'], color: 0xd97706 }
    ],
    krefHolders: [
      { id: 'Proc_A', role: 'fd[3] (import_fd)', active: true },
      { id: 'Proc_B', role: 'mmap() VMA 映射', active: true },
      { id: 'HW_Engine', role: 'dma_buf_attach()', active: true }
    ]
  };

  const DEFAULT_BITMAP_POOL_CFG = {
    gridRows: 5,
    gridCols: 5,
    baseAddr: 0x80000000,
    rowStrideBytes: 0x5000,
    bitmapBits: [
      1, 1, 1, 0, 0, // Row 0 (bottom -> 0x8000_0000)
      1, 0, 0, 0, 0, // Row 1 (+0x5000, allocStart=6, count=4 -> bits 6..9)
      0, 0, 1, 1, 0, // Row 2 (+0xa000)
      0, 0, 0, 0, 0, // Row 3 (+0xf000)
      1, 0, 0, 0, 0  // Row 4 (+0x1_4000, top)
    ],
    allocStart: 6,
    allocCount: 4,
    showCacheSync: true
  };

  const DEFAULT_RADIX_XARRAY_CFG = {
    keyHex: '0x0000_004A (VA / Key)',
    l0Title: 'L0_Table[0..3] (PGD / xa_root)',
    l1Title: 'L1_Table[0..3] (PTE / xa_node)',
    l0ActiveIdx: 1,
    l1ActiveIdx: 2,
    leafLabel: 'struct ObjectInstance* (0xffff_8800_2040)'
  };

  const DEFAULT_PIPELINE_WINDOW_CFG = {
    totalSlots: 8,
    windowStart: 1,
    windowSize: 3,
    stages: ['Stage0: PreProc', 'Queue[0..7] (滑动窗)', 'Stage1: CoreOp', 'Stage2: Sink/Encode'],
    bucketFillRatio: 0.68,
    bucketLabel: 'Rate / HRD 水位: 68% (Safe)'
  };

  const DEFAULT_DATASOURCE_CFG = {
    activeIdx: 0,
    enabledSources: [true, true, true, true, true, true],
    sources: [
      { id: 'src_video',    kind: 'Kind::Video',    label: 'MP4 / H264 / HEVC', adapter: 'EncodedPacketSourceFromFile', iface: 'IEncodedPacketSource' },
      { id: 'src_rtsp',     kind: 'Kind::Rtsp',     label: 'rtsp:// Network',   adapter: 'EncodedPacketSourceFromFile', iface: 'IEncodedPacketSource' },
      { id: 'src_image',    kind: 'Kind::Image',    label: 'JPG / PNG / BMP',   adapter: 'EncodedPacketSourceFromFile', iface: 'IEncodedPacketSource' },
      { id: 'src_imagedir', kind: 'Kind::ImageDir', label: 'ImageDir/*.png',    adapter: 'EncodedPacketSourceFromFile', iface: 'IEncodedPacketSource' },
      { id: 'src_raw',      kind: 'RawFileSource',  label: 'Raw YUV/NV12/RGB',  adapter: 'RawFrameSourceFromFile',      iface: 'IRawFrameSource' },
      { id: 'src_pool',     kind: 'BufferSource',   label: 'FromBufferPool*',   adapter: 'Encoded/RawSourceFromBuffer', iface: 'IEncoded/IRawSource' }
    ]
  };

  const DEFAULT_BUFFERPOOL_CFG = {
    poolName: 'DecodePrimaryPool',
    poolType: 'DECODE_VIDEO_PRIMARY', // from BufferPoolType enum in BufferPool.hpp
    capacity: 6,
    bufferSizeBytes: 3110400, // 1920*1080 NV12 = 3,110,400 B (2.97 MB)
    lastOp: 'submitFilled(buf#1) -> filled_cv_.notify_one()',
    // States: 'IDLE' (free_queue_) | 'LOCKED_BY_PRODUCER' | 'READY_FOR_CONSUME' (filled_queue_) | 'LOCKED_BY_CONSUMER'
    slotStates: ['IDLE', 'READY_FOR_CONSUME', 'READY_FOR_CONSUME', 'LOCKED_BY_PRODUCER', 'LOCKED_BY_CONSUMER', 'IDLE']
  };

  const DEFAULT_COMPARATOR_CFG = {
    metrics: ['psnr', 'ssim'], // any subset of ['psnr', 'ssim', 'ms_ssim', 'vmaf', 'mean', 'variance', 'mono']
    strategy: 'AUTO_LAYERED',  // 'FAST_ONLY' | 'AUTO_LAYERED' | 'DEEP_ALWAYS'
    formatStrategy: 'AUTO',    // 'AUTO' | 'FORCE_YUV' | 'FORCE_RGB' | 'NATIVE'
    colorStd: 'BT709',         // 'BT601' | 'BT709' | 'BT2020'
    scenario: 'pass',          // 'pass' | 'warn' | 'fail'
    minPsnr: 40.0,
    minSsim: 0.95,
    minVmaf: 70.0
  };

  const DEFAULT_DISPLAY_CFG = {
    vendor: 'tacopro',         // 'tacopro' | 'taco'
    pixelFormat: 'NV12',       // 'NV12' (12bpp) | 'YUV420P' (12bpp) | 'RGB888' (24bpp) | 'ARGB8888' (32bpp)
    resolution: '1920x1080',   // '1280x720' | '1920x1080' | '3840x2160'
    targetFps: 60,             // 30 | 60 | 120
    fbPoolCount: 4,            // 2 | 3 | 4 | 8
    viewType: 'grid',          // 'grid' | 'main_sidebar'
    osdEnable: true,
    frontIdx: 1
  };

  const DEFAULT_CMD_FANOUT_CFG = {
    entryName: 'ioctl_dispatch(cmd, arg)',
    activeCmdIdx: 1,
    cases: [
      { opcode: 'CMD_ALLOC (0x01)', handler: 'alloc_buf(size) -> fd', ret: '0 / -ENOMEM' },
      { opcode: 'CMD_SYNC (0x02) ★', handler: 'dma_sync_for_dev()', ret: '0 / -EINVAL' },
      { opcode: 'CMD_SUBMIT (0x03)', handler: 'ring_enqueue(desc)', ret: '0 / -EBUSY' },
      { opcode: 'default', handler: 'return -ENOTTY', ret: 'Fallback Err' }
    ]
  };

  const BUILDERS = {
    // =========================================================================
    // T01..T18: ALL NOW STRICTLY PARAMETERIZABLE!
    // =========================================================================
    T01_CallTree(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_CALLTREE_CFG, params || {});
      const P = global.CodeExplainer3DPrefabs;
      const rawSteps = Array.isArray(cfg.steps) && cfg.steps.length ? cfg.steps : DEFAULT_CALLTREE_CFG.steps;
      const actIdx = cfg.activeStep !== undefined
        ? Math.min(rawSteps.length - 1, Math.max(0, Number(cfg.activeStep) || 0))
        : rawSteps.findIndex(s => s.isActive);
      const steps = rawSteps.map((s, idx) => Object.assign({}, s, actIdx >= 0 ? {
        isDone: idx < actIdx,
        isActive: idx === actIdx
      } : {}));

      const res = P.buildCanonicalChronoCallTree3D(g, {
        trunkX: cfg.trunkX !== undefined ? cfg.trunkX : -4.8,
        yTop: cfg.yTop !== undefined ? cfg.yTop : 6.2,
        yBot: cfg.yBot !== undefined ? cfg.yBot : -6.2,
        minSpan: cfg.minSpan !== undefined ? cfg.minSpan : 10.0,
        headerLabel: cfg.headerLabel,
        steps,
        arcs: cfg.arcs
      }, mkCanonLabelAdapter(addL, 8));

      // Integrated Source Line + Variable Watch HUD anchored directly to Active Time Step (replaces redundant T26)
      const curStep = steps[actIdx >= 0 ? actIdx : 0];
      if (curStep && curStep.codeLine && cfg.showWatchHud !== false) {
        const yTop = cfg.yTop !== undefined ? cfg.yTop : 6.2;
        const yBot = cfg.yBot !== undefined ? cfg.yBot : -6.2;
        const n = Math.max(1, steps.length);
        const span = Math.min(Math.max(2.0, yTop - yBot), Math.max(10.0, (n - 1) * 4.3));
        const activeY = n === 1 ? 1.0 : Math.min(yTop, 1.0 + span * 0.5) - (Math.max(0, actIdx)) * (span / (n - 1));
        const activeX = (cfg.trunkX !== undefined ? cfg.trunkX : -4.8) + 1.12 + ((curStep.depth || 0) * 1.45);
        const varText = Object.entries(curStep.vars || {}).map(([k, v]) => `${k} = ${v}`).join('  |  ') || 'scope: local';

        const watchBox = makeBox(7.8, 2.55, 0.85, 0x09172e, 0xfde047, 0.96, 0.36);
        watchBox.position.set(5.4, activeY, 0.1);
        const watchPq = makePlaque(7.5, 2.25, [
          `[t=${Math.max(0, actIdx)}] ▶ ${curStep.codeLine}`,
          `Watch: ${varText}`,
          '时间调用树原位同步源码 & 变量实值 (零重复造轮子)'
        ], '#061022', '#fde047', ['#fde047', '#86efac', '#7dd3fc']);
        watchPq.position.set(5.4, activeY, 0.55);
        g.add(watchBox, watchPq);
        g.add(makeArrow(new THREE.Vector3(activeX + 0.55, activeY, 0.15), new THREE.Vector3(1.4, activeY, 0.15), 0xfde047, 0.065));
      }
      return res;
    },

    T02_StateMachine(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_STATE_MACHINE_CFG, params || {});
      const states = Array.isArray(cfg.states) && cfg.states.length ? cfg.states : DEFAULT_STATE_MACHINE_CFG.states;
      const trans = Array.isArray(cfg.transitions) ? cfg.transitions : [];
      const activeId = cfg.activeId || states[0].id;

      const kindStyle = {
        normal:   { fill: 0x0c4a6e, edge: 0x38bdf8, css: '#38bdf8', tag: 'INIT/NORM' },
        ready:    { fill: 0x065f46, edge: 0x34d399, css: '#34d399', tag: 'READY' },
        active:   { fill: 0x92400e, edge: 0xfde047, css: '#fde047', tag: 'ACTIVE ★' },
        wait:     { fill: 0x854d0e, edge: 0xfbbf24, css: '#fbbf24', tag: 'WAIT' },
        fault:    { fill: 0x881337, edge: 0xfb7185, css: '#fb7185', tag: 'FAULT' },
        terminal: { fill: 0x334155, edge: 0xcbd5e1, css: '#cbd5e1', tag: 'TERM' }
      };

      const rowW = 9.4, rowH = 1.45, stepY = 1.82, n = states.length;
      const rackH = Math.max(6.8, n * stepY + 1.6);

      const backboard = makeBox(rowW + 1.0, rackH, 0.34, 0x071022, 0x1e3a5f, 0.90, 0.20);
      backboard.position.set(-1.2, 0, -0.45);
      g.add(backboard);

      const hdrBar = makeBox(rowW + 1.2, 0.96, 0.95, 0x3b0764, 0xc084fc, 0.98, 0.42);
      hdrBar.position.set(-1.2, rackH * 0.5 + 0.72, 0);
      const hdrPlaque = makePlaque(rowW + 0.9, 0.78, [
        `class CustomFSM : StateMachine<${n} Rows>`,
        '1-Col State Table | Side Transitions ->'
      ], '#240744', '#c084fc', ['#f8fafc', '#e9d5ff']);
      hdrPlaque.position.set(-1.2, rackH * 0.5 + 0.72, 0.50);
      g.add(hdrBar, hdrPlaque);

      const rowYMap = {};
      const topRowY = ((n - 1) * 0.5) * stepY;

      states.forEach((st, idx) => {
        const y = topRowY - idx * stepY;
        rowYMap[st.id] = y;
        const isCur = st.id === activeId;
        const stStyle = isCur ? kindStyle.active : (kindStyle[st.kind] || kindStyle.normal);
        const depth = isCur ? 1.15 : 0.78;
        const z = depth * 0.5 - 0.12;

        const rowBox = makeBox(rowW, rowH, depth, stStyle.fill, stStyle.edge, 0.96, isCur ? 0.52 : 0.25);
        rowBox.position.set(-1.2, y, z);
        g.add(rowBox);

        const nexts = trans.filter(t => t.from === st.id).map(t => `[${t.evt}]->${t.to}`).join(', ') || '(terminal / loop)';
        const plaque = makePlaque(
          rowW - 0.28, rowH - 0.18,
          [
            `Row[${idx}]  ${st.id}${isCur ? '  ★ ACTIVE' : ''}   (${stStyle.tag})`,
            `Action: ${st.action || 'on_enter_' + st.id.toLowerCase() + '()'}   |   Next: ${nexts}`
          ],
          isCur ? '#1f1204' : '#081224',
          stStyle.css,
          [isCur ? '#fde047' : '#f8fafc', isCur ? '#fef3c7' : '#93c5fd']
        );
        plaque.position.set(-1.2, y, z + depth * 0.5 + 0.02);
        g.add(plaque);
      });

      const rightEdgeX = -1.2 + rowW * 0.5 + 0.12;
      const maxArcX = rightEdgeX + 1.15 + Math.min(4, Math.max(0, trans.length - 1)) * 0.85;
      trans.forEach((tr, ti) => {
        const yA = rowYMap[tr.from];
        const yB = rowYMap[tr.to];
        if (yA === undefined || yB === undefined) return;
        const isAct = tr.from === activeId;
        const col = isAct ? 0xfde047 : (tr.to === 'ERR' ? 0xfb7185 : 0x38bdf8);
        const colCss = '#' + col.toString(16).padStart(6, '0');
        const arcReach = rightEdgeX + 1.15 + (ti % 5) * 0.85;

        const pStart = new THREE.Vector3(rightEdgeX, yA + 0.14, 0.35);
        const pMid1  = new THREE.Vector3(arcReach, yA + 0.14, 0.35);
        const pMid2  = new THREE.Vector3(arcReach, yB - 0.14, 0.35);
        const pEnd   = new THREE.Vector3(rightEdgeX + 0.36, yB - 0.14, 0.35);

        g.add(makeCurvePipe([pStart, pMid1, pMid2, pEnd], col, isAct ? 0.065 : 0.045));
        g.add(makeArrow(new THREE.Vector3(rightEdgeX + 0.72, yB - 0.14, 0.35), pEnd, col, 0.065));

        if (ti < 5) {
          const badgeY = topRowY - ti * (Math.max(1.5, ((n - 1) * stepY) / 4.5));
          const badgeX = maxArcX + 2.95;
          g.add(makeCurvePipe([
            new THREE.Vector3(arcReach, (yA + yB) * 0.5, 0.35),
            new THREE.Vector3(badgeX - 2.35, badgeY, 0.35)
          ], col, 0.032));
          const tpq = makeCanvasMesh(4.6, 0.96, 720, (ctx, cw, ch) => {
            ctx.fillStyle = '#071222';
            ctx.fillRect(0, 0, cw, ch);
            ctx.strokeStyle = colCss;
            ctx.lineWidth = 8;
            ctx.strokeRect(4, 4, cw - 8, ch - 8);
            ctx.fillStyle = '#f8fafc';
            ctx.font = '800 44px ui-monospace, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(`${tr.from} [${tr.evt}] -> ${tr.to}`, cw * 0.5, ch * 0.5, cw - 28);
          });
          tpq.position.set(badgeX, badgeY, 0.44);
          g.add(tpq);
        }
      });
      return g;
    },

    _buildThreadA4Sheet(th, opts) {
      const o = opts || {};
      const sheetW = o.sheetW || 8.4;
      const sheetH = o.sheetH || 11.4;
      const sheetD = 0.22;
      const colHex = th.color || 0x38bdf8;
      const colCss = '#' + (colHex >>> 0).toString(16).padStart(6, '0');

      const sheet = new THREE.Group();
      const paper = makeBox(sheetW, sheetH, sheetD, 0x0a1628, colHex, 1.0, 0.20);
      sheet.add(paper);

      const tabPlaque = makePlaque(4.8, 0.82, [`${th.id} (${th.tid})`], '#091326', colCss, ['#fde047']);
      tabPlaque.position.set(-sheetW * 0.5 + 2.55, sheetH * 0.5 + 0.55, 0.16);
      sheet.add(tabPlaque);

      const propHdr = makeBox(sheetW - 0.5, 2.75, 0.34, 0x0f172a, colHex, 1.0, 0.30);
      propHdr.position.set(0, sheetH * 0.5 - 1.65, 0.14);
      sheet.add(propHdr);

      const plaque = makePlaque(
        sheetW - 0.72, 2.50,
        [`${th.id}  [${th.tid}]`, th.fds || 'FD[0,1,3*]', th.mm || 'MM:PGD | Stack | TLS'],
        '#091326', colCss, ['#ffffff', '#86efac', '#bae6fd']
      );
      plaque.position.set(0, sheetH * 0.5 - 1.65, 0.33);
      sheet.add(plaque);

      const badgeCols = [0x10b981, 0xf59e0b, 0xa855f7];
      ['FD[]', 'VM/MM', 'TLS'].forEach((bTxt, bi) => {
        const bMesh = makeBox(1.8, 0.42, 0.38, badgeCols[bi], 0xf8fafc, 1.0, 0.42);
        bMesh.position.set(-2.2 + bi * 2.2, sheetH * 0.5 + 0.22, 0.15);
        sheet.add(bMesh);
      });

      const loopTop = 1.45, loopBot = -4.65, loopL = -(sheetW * 0.42), loopR = (sheetW * 0.42);
      const loopFrame = makeBox(loopR * 2 + 0.45, loopTop - loopBot + 0.50, 0.14, 0x06101f, 0x1e3a5f, 1.0, 0.15);
      loopFrame.position.set(0, (loopTop + loopBot) * 0.5, 0.16);
      sheet.add(loopFrame);

      const ringPts = [
        new THREE.Vector3(loopL, loopTop, 0.30),
        new THREE.Vector3(loopR, loopTop, 0.30),
        new THREE.Vector3(loopR, loopBot, 0.30),
        new THREE.Vector3(loopL, loopBot, 0.30),
        new THREE.Vector3(loopL, loopTop, 0.30)
      ];
      for (let k = 0; k < 4; k++) sheet.add(makeArrow(ringPts[k], ringPts[k + 1], colHex, 0.055));

      const steps = Array.isArray(th.loopSteps) && th.loopSteps.length ? th.loopSteps : ['while(running) ...'];
      const slotLimit = o.hasResourceSlot ? 2 : 3;
      const startSy = o.hasResourceSlot ? 0.65 : 0.40;
      const stepDy = o.hasResourceSlot ? 1.45 : 1.90;
      steps.slice(0, slotLimit).forEach((stTxt, si) => {
        const sy = startSy - si * stepDy;
        const stBox = makeBox(sheetW * 0.56, o.hasResourceSlot ? 0.96 : 1.10, 0.46, 0x0e2240, colHex || 0x7dd3fc, 1.0, 0.38);
        stBox.position.set(0, sy, 0.34);
        sheet.add(stBox);
        const sPlaque = makePlaque(sheetW * 0.52, o.hasResourceSlot ? 0.84 : 0.96, [stTxt, o.stepSub || 'Loop Slot'], '#0b182e', '#7dd3fc', ['#ffffff', '#bae6fd']);
        sPlaque.position.set(0, sy, 0.59);
        sheet.add(sPlaque);
      });

      if (o.hasResourceSlot) {
        const resSocket = makeHollowWireBox(sheetW * 0.72, 1.95, 0.60, 0x475569, 0x0f172a, 0.25);
        resSocket.position.set(0, -3.20, 0.42);
        const sockLbl = makePlaque(sheetW * 0.66, 0.58, ['[Process Resource Bay · 独占资源停泊区]'], '#061020', '#334155', ['#64748b']);
        sockLbl.position.set(0, -4.32, 0.26);
        sheet.add(resSocket, sockLbl);
      }

      return { sheet, paper, resourceLocalPos: new THREE.Vector3(0, -3.15, 0.90) };
    },

    T03_ThreadTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_THREAD_CFG, params || {});
      const threads = Array.isArray(cfg.threads) && cfg.threads.length ? cfg.threads : DEFAULT_THREAD_CFG.threads;
      const isTiled = cfg.layout === 'tile';
      const n = threads.length;
      const sheetW = n === 1 ? 8.8 : (isTiled ? 7.8 : 8.4);
      const sheetH = 11.4;

      const sheetAnchors = [];
      threads.forEach((th, idx) => {
        const x = n === 1 ? 0 : (isTiled ? (idx - (n - 1) * 0.5) * 8.8 : idx * 2.55 - (n - 1) * 1.1);
        const y = (n === 1 || isTiled) ? 0 : idx * 1.55 - (n - 1) * 0.7;
        const z = (n === 1 || isTiled) ? 0 : -idx * 2.6;

        const { sheet } = BUILDERS._buildThreadA4Sheet(th, { sheetW, sheetH, hasResourceSlot: false });
        sheet.position.set(x, y, z);
        g.add(sheet);
        sheetAnchors.push(new THREE.Vector3(x + 2.4, -sheetH * 0.35, z + 0.35));
      });

      const topY = (isTiled || n === 1 ? 0 : (n - 1) * 1.15) + sheetH * 0.5 + 1.45;
      lbl(addL, { _worldPos: new THREE.Vector3(0, topY, 0) },
        n === 1 ? '单线程 A4: 共有属性[FD/MM/TLS] + 闭合循环' : `多线程(${n}页·${isTiled ? '平铺' : '叠加'}): 共有属性+闭环`,
        0x38bdf8);

      if (sheetAnchors.length >= 2) {
        for (let i = 0; i < sheetAnchors.length - 1; i++) {
          g.add(makeArrow(sheetAnchors[i], sheetAnchors[i + 1], 0xfbbf24, 0.08));
        }
      }
      return g;
    },

    T04_LinkedListTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_LINKEDLIST_CFG, params || {});
      const nodes = Array.isArray(cfg.nodes) && cfg.nodes.length ? cfg.nodes : DEFAULT_LINKEDLIST_CFG.nodes;
      const mode = cfg.mode || 'circular'; // 'singly' | 'doubly' | 'circular'
      const isDoubly = mode !== 'singly';
      const isCirc = mode === 'circular';

      const stepX = 4.2;
      const totalSpan = Math.max(10.0, (nodes.length + 1) * stepX);
      const startX = -totalSpan * 0.5 + 1.6;

      const baseRail = makeBox(totalSpan + 2.0, 0.35, 3.4, 0x071224, 0x1e3a5f, 0.90, 0.22);
      baseRail.position.set(0, -1.65, 0);
      g.add(baseRail);

      const headX = startX;
      const head = makeBox(2.0, 2.2, 1.8, 0xd97706, 0xfde047, 0.97, 0.52);
      head.position.set(headX, 0.0, 0);
      g.add(head);
      lbl(addL, head, cfg.headLabel || 'HEAD<T*>', 0xfbbf24);

      const xs = [headX];
      nodes.forEach((nd, i) => {
        const nx = startX + (i + 1) * stepX;
        xs.push(nx);
        const lit = Boolean(nd.lit);
        const grp = new THREE.Group();
        grp.position.set(nx, 0.0, 0);
        if (isDoubly) {
          const pCap = makeBox(0.55, 1.65, 1.45, 0x78350f, 0xfbbf24, 0.95, 0.35);
          pCap.position.set(-1.05, 0, 0);
          grp.add(pCap);
        }
        const core = makeBox(1.55, 1.95, 1.65, lit ? 0x0369a1 : 0x064e3b, lit ? 0xfde047 : 0x34d399, 0.97, lit ? 0.58 : 0.36);
        const nCap = makeBox(0.55, 1.65, 1.45, 0x0c4a6e, 0x38bdf8, 0.95, 0.35);
        nCap.position.set(1.05, 0, 0);
        const refBlk = makeBox(0.75, 0.44, 0.75, lit ? 0xf59e0b : 0x34d399, 0xfef3c7, 0.98, 0.50);
        refBlk.position.set(0, 1.32, 0);
        grp.add(core, nCap, refBlk);
        g.add(grp);
        lbl(addL, core, `${nd.label || 'Node[' + i + ']'} ${nd.sub ? '(' + nd.sub + ')' : ''}`, lit ? 0xfbbf24 : 0x34d399);
      });

      for (let i = 0; i < xs.length - 1; i++) {
        const xL = xs[i] + (i === 0 ? 1.05 : 1.35);
        const xR = xs[i + 1] - (isDoubly ? 1.35 : 0.85);
        g.add(makeArrow(new THREE.Vector3(xL, 0.55, 0.5), new THREE.Vector3(xR, 0.55, 0.5), 0x38bdf8, 0.065));
        if (isDoubly) {
          g.add(makeArrow(new THREE.Vector3(xR, -0.55, -0.5), new THREE.Vector3(xL, -0.55, -0.5), 0xfbbf24, 0.060));
        }
      }
      lbl(addL, { _worldPos: new THREE.Vector3(startX + stepX * 0.5, 2.35, 0) },
        isDoubly ? 'next→ (cyan) / ←prev (amber)' : 'next→ (Singly Linked)', 0x38bdf8);

      const tailX = xs[xs.length - 1];
      if (isCirc) {
        const loop = makeCurvePipe([
          new THREE.Vector3(tailX, -1.1, 0),
          new THREE.Vector3(tailX, -2.8, 0),
          new THREE.Vector3(headX, -2.8, 0),
          new THREE.Vector3(headX, -1.2, 0)
        ], 0x38bdf8, 0.055);
        g.add(loop);
        lbl(addL, loop, 'circular tail->next == &HEAD', 0x7dd3fc);
      } else {
        const nullBlk = makeBox(1.1, 0.75, 0.7, 0x1e293b, 0x64748b, 0.65);
        nullBlk.position.set(tailX + 2.2, 0, 0);
        g.add(nullBlk, makeArrow(new THREE.Vector3(tailX + 1.32, 0, 0), new THREE.Vector3(tailX + 1.62, 0, 0), 0x94a3b8, 0.05));
        lbl(addL, nullBlk, 'NULL', 0x94a3b8);
      }
      return g;
    },

    T05_FixedArrayTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_ARRAY_CFG, params || {});
      const slots = Array.isArray(cfg.slots) && cfg.slots.length ? cfg.slots : DEFAULT_ARRAY_CFG.slots;
      const stepY = 1.9;
      const rackH = Math.max(8.5, slots.length * stepY + 1.6);

      const rack = makeBox(5.4, rackH, 0.36, 0x091326, 0x0284c7, 0.92, 0.28);
      rack.position.set(0, -0.2, -0.45);
      const hdr = makeBox(5.8, 0.62, 0.72, 0x0284c7, 0x7dd3fc, 0.98, 0.48);
      hdr.position.set(0, rackH * 0.5 + 0.35, 0);
      g.add(rack, hdr);
      lbl(addL, hdr, cfg.title || DEFAULT_ARRAY_CFG.title, 0x38bdf8);

      const topY = ((slots.length - 1) * 0.5) * stepY - 0.1;
      slots.forEach((s, idx) => {
        const y = topY - idx * stepY;
        const isLit = s.mode === 'lit';
        const isEll = s.mode === 'ellipsis';
        const isEmp = s.mode === 'empty';
        const fill = isLit ? 0xd97706 : (isEll ? 0x1e293b : (isEmp ? 0x0f172a : 0x0e7490));
        const edge = isLit ? 0xfde047 : (isEll ? 0x94a3b8 : (isEmp ? 0x475569 : 0x67e8f9));
        const depth = isLit ? 1.35 : (isEll ? 0.52 : (isEmp ? 0.45 : 0.96));
        const b = makeBox(4.5, isEll ? 0.78 : 1.15, depth, fill, edge, isEmp ? 0.42 : 0.96, isLit ? 0.68 : 0.30);
        b.position.set(0, y, depth * 0.5 - 0.15);
        g.add(b);
        lbl(addL, b, s.label || `[${idx}]`, isLit ? 0xfbbf24 : (isEmp ? 0x94a3b8 : 0x7dd3fc));
      });
      return g;
    },

    T06_HashTableTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_HASHTABLE_CFG, params || {});
      const rows = Array.isArray(cfg.buckets) && cfg.buckets.length ? cfg.buckets : DEFAULT_HASHTABLE_CFG.buckets;
      const stepY = 2.05;
      const colH = Math.max(9.0, rows.length * stepY + 1.4);
      const topY = ((rows.length - 1) * 0.5) * stepY - 0.2;

      const hashCard = makeBox(3.8, 1.35, 1.0, 0x4c1d95, 0xc084fc, 0.96, 0.42);
      hashCard.position.set(-7.5, 2.0, 0.2);
      g.add(hashCard);
      lbl(addL, { _worldPos: new THREE.Vector3(-7.8, 3.8, 0.2) }, cfg.hashExpr || DEFAULT_HASHTABLE_CFG.hashExpr, 0xc084fc);

      const backCol = makeBox(3.6, colH, 0.34, 0x091326, 0x0284c7, 0.92, 0.25);
      backCol.position.set(-3.2, -0.2, -0.4);
      const colHdr = makeBox(3.8, 0.55, 0.6, 0x0284c7, 0x7dd3fc);
      colHdr.position.set(-3.2, colH * 0.5 + 0.25, 0);
      g.add(backCol, colHdr);
      lbl(addL, colHdr, cfg.tableTitle || DEFAULT_HASHTABLE_CFG.tableTitle, 0x38bdf8);

      rows.forEach((r, ri) => {
        const y = topY - ri * stepY;
        const isEmpty = !r.hasChain && !r.ellipsis;
        const fill = r.lit ? 0xd97706 : (r.ellipsis ? 0x1e293b : (isEmpty ? 0x0f172a : 0x0369a1));
        const edge = r.lit ? 0xfde047 : (r.ellipsis ? 0x64748b : (isEmpty ? 0x475569 : 0x7dd3fc));
        const b = makeBox(2.9, 1.05, r.hasChain ? 1.0 : 0.55, fill, edge, isEmpty ? 0.45 : 0.96, r.lit ? 0.62 : 0.28);
        b.position.set(-3.2, y, 0.1);
        g.add(b);
        if (ri < 3 || r.lit) lbl(addL, b, r.idx, r.lit ? 0xfbbf24 : (isEmpty ? 0x94a3b8 : 0x38bdf8));

        if (r.hasChain && Array.isArray(r.chain)) {
          let prevX = -1.65;
          r.chain.forEach((cTxt, ci) => {
            const nx = 0.2 + ci * 2.55;
            const node = makeBox(1.85, 0.98, 1.0, r.lit ? 0x059669 : 0x0e7490, r.lit ? 0xfde047 : 0x34d399, 0.96, r.lit ? 0.45 : 0.32);
            node.position.set(nx, y, 0.15);
            g.add(node);
            g.add(makeArrow(new THREE.Vector3(prevX, y, 0.15), new THREE.Vector3(nx - 0.98, y, 0.15), r.lit ? 0xfbbf24 : 0x38bdf8, 0.05));
            if (r.lit && ci < 2) lbl(addL, node, cTxt, 0x34d399);
            prevX = nx + 0.98;
          });
          const nullX = prevX + 0.92;
          const nullBlk = makeBox(1.0, 0.66, 0.55, 0x1e293b, 0x64748b, 0.60, 0.12);
          nullBlk.position.set(nullX, y, 0.15);
          g.add(nullBlk);
          g.add(makeArrow(new THREE.Vector3(prevX, y, 0.15), new THREE.Vector3(nullX - 0.55, y, 0.15), 0x94a3b8, 0.045));
          if (ri === 0) lbl(addL, nullBlk, 'NULL', 0x94a3b8);
        }
      });

      g.add(makeArrow(new THREE.Vector3(-5.2, 2.3, 0.2), new THREE.Vector3(-4.7, topY, 0.1), 0xc084fc, 0.055));
      if (rows.length > 2) g.add(makeArrow(new THREE.Vector3(-5.2, 1.6, 0.2), new THREE.Vector3(-4.7, topY - 2 * stepY, 0.1), 0xfbbf24, 0.065));
      return g;
    },

    T07_TreeTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_TREE_CFG, params || {});
      const P = global.CodeExplainer3DPrefabs;
      return P.buildCanonicalChronoCallTree3D(g, {
        trunkX: -4.4,
        yTop: 6.4,
        yBot: -6.4,
        minSpan: 11.5,
        headerLabel: cfg.headerLabel,
        steps: cfg.nodes || cfg.steps || DEFAULT_TREE_CFG.nodes,
        arcs: cfg.arcs || []
      }, mkCanonLabelAdapter(addL, 8));
    },

    T08_RingBufferTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_RINGBUFFER_CFG, params || {});
      const N = Math.max(4, Math.min(20, Number(cfg.capacity) || 10));
      const headIdx = ((Number(cfg.headIdx) || 0) % N + N) % N;
      const tailIdx = ((Number(cfg.tailIdx) || 0) % N + N) % N;

      const ringRoot = new THREE.Group();
      ringRoot.rotation.x = -0.45;
      ringRoot.rotation.y = 0.20;
      g.add(ringRoot);

      const R = 3.6 + Math.max(0, N - 8) * 0.16;
      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(R, 0.14, 14, 56),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35 })
      );
      ringRoot.add(torus);

      const isUsed = i => {
        if (headIdx === tailIdx) return false;
        if (headIdx > tailIdx) return i >= tailIdx && i <= headIdx;
        return i >= tailIdx || i <= headIdx;
      };

      for (let i = 0; i < N; i++) {
        const ang = (i / N) * Math.PI * 2;
        const used = isUsed(i);
        const isTail = i === tailIdx;
        const isHead = i === headIdx;
        const col = isTail ? 0x059669 : (isHead ? 0xd97706 : (used ? 0x0284c7 : 0x1e293b));
        const edge = isTail ? 0x6ee7b7 : (isHead ? 0xfde047 : (used ? 0x7dd3fc : 0x475569));
        const slot = makeBox(1.08, 1.08, 1.0, col, edge, used ? 0.96 : 0.40, (isHead || isTail) ? 0.62 : 0.25);
        slot.position.set(Math.cos(ang) * R, Math.sin(ang) * R, 0);
        ringRoot.add(slot);
        if (isTail) lbl(addL, { _worldPos: new THREE.Vector3(Math.cos(ang) * R + 3.0, Math.sin(ang) * R + 0.8, 0) }, `tail[${i}] (Read)`, 0x34d399);
        if (isHead) lbl(addL, { _worldPos: new THREE.Vector3(Math.cos(ang) * R - 3.4, Math.sin(ang) * R + 0.8, 0) }, `head[${i}] (Write ★)`, 0xfbbf24);
      }
      lbl(addL, { _worldPos: new THREE.Vector3(0, R + 1.5, 0) }, cfg.title || `RingBuffer<Cap=${N}, head=${headIdx}, tail=${tailIdx}>`, 0x38bdf8);
      return g;
    },

    T09_MemoryRegionTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_MEMORY_CFG, params || {});
      const segs = Array.isArray(cfg.segments) && cfg.segments.length ? cfg.segments : DEFAULT_MEMORY_CFG.segments;
      const sgPattern = Array.isArray(cfg.scatterPages) && cfg.scatterPages.length ? cfg.scatterPages : DEFAULT_MEMORY_CFG.scatterPages;

      const gapSpace = 0.24;
      const totalRatio = segs.reduce((acc, s) => acc + Math.max(0.8, Number(s.sizeRatio) || 1.5), 0);
      const availW = 14.4 - Math.max(0, segs.length - 1) * gapSpace;
      const barW = 15.2;

      const railTop = makeBox(barW, 0.28, 2.2, 0x091326, 0x334155, 0.90, 0.16);
      railTop.position.set(0, 1.25, 0);
      g.add(railTop);

      const UNIFORM_H = 1.46, UNIFORM_D = 1.52, TOP_CY = 1.25 + 0.14 + UNIFORM_H * 0.5;
      let cursorX = -availW * 0.5 - Math.max(0, segs.length - 1) * gapSpace * 0.5;
      segs.forEach((s, idx) => {
        const w = Math.max(1.2, ((Math.max(0.8, Number(s.sizeRatio) || 1.5)) / totalRatio) * availW);
        const cx = cursorX + w * 0.5;
        cursorX += w + gapSpace;

        if (s.contiguous) {
          const blk = makeBox(w, UNIFORM_H, UNIFORM_D, 0x16a34a, 0x86efac, 0.98, 0.30);
          blk.position.set(cx, TOP_CY, 0);
          g.add(blk);
          const pq = makePlaque(Math.max(1.0, w - 0.14), UNIFORM_H - 0.14, [s.id || `Seg_${idx}`, '连续实心块'], '#064e3b', '#4ade80', ['#ffffff', '#bbf7d0']);
          pq.position.set(cx, TOP_CY, UNIFORM_D * 0.5 + 0.02);
          g.add(pq);
          if (idx === 0) lbl(addL, { _worldPos: new THREE.Vector3(cx - 0.8, TOP_CY + 1.65, 0) }, s.label || '连续块 (等高实心绿)', 0x4ade80);
        } else {
          const hole = makeHollowWireBox(w, UNIFORM_H, UNIFORM_D, 0x94a3b8, 0x475569, 0.18);
          hole.position.set(cx, TOP_CY, 0);
          g.add(hole);
          const pq = makePlaque(Math.max(1.0, w - 0.14), UNIFORM_H - 0.14, ['[GAP 空洞]', '等高未分配'], '#111827', '#64748b', ['#f1f5f9', '#cbd5e1']);
          pq.position.set(cx, TOP_CY, UNIFORM_D * 0.5 + 0.02);
          g.add(pq);
          if (idx === 1) lbl(addL, { _worldPos: new THREE.Vector3(cx, TOP_CY - 1.55, 0.3) }, '断开空洞 Gap (严格等高灰框)', 0x94a3b8);
        }
      });

      const railBot = makeBox(barW, 0.28, 2.2, 0x091326, 0x334155, 0.90, 0.16);
      railBot.position.set(0, -2.55, 0);
      g.add(railBot);

      const PAGE_H = 1.12, PAGE_D = 1.38, BOT_CY = -2.55 + 0.14 + PAGE_H * 0.5;
      const nPg = sgPattern.length;
      const pgStep = 14.0 / Math.max(1, nPg);
      sgPattern.forEach((on, idx) => {
        const px = -((nPg - 1) * 0.5) * pgStep + idx * pgStep;
        const page = on
          ? makeBox(Math.min(1.4, pgStep * 0.8), PAGE_H, PAGE_D, 0x16a34a, 0x86efac, 0.98, 0.28)
          : makeHollowWireBox(Math.min(1.4, pgStep * 0.8), PAGE_H, PAGE_D, 0x94a3b8, 0x475569, 0.16);
        page.position.set(px, BOT_CY, 0);
        g.add(page);
        if (idx === 0) lbl(addL, { _worldPos: new THREE.Vector3(0, BOT_CY - 1.45, 0.3) }, '离散页对照 (参数化散列: 绿实心/灰框)', 0x4ade80);
      });
      return g;
    },

    T10_StructSchemaTemplate(g, addL, params) {
      const o = params || {};
      const showCanvasCards = !o.useHtmlStructOverlay;
      const customStructs = Array.isArray(o.structs) && o.structs.length ? o.structs : [
        { key: 'typeA', data: DEFAULT_STRUCT_SCHEMA.typeA, isChild: false },
        { key: 'typeB', data: DEFAULT_STRUCT_SCHEMA.typeB, isChild: true }
      ];

      const brickWorldMap = {};
      const structTowers = [];
      customStructs.forEach((spRaw, tIdx) => {
        const cx = tIdx === 0 ? -9.6 : (-2.6 + (tIdx - 1) * 6.5);
        const cy = tIdx === 0 ? 3.4 : -4.2;
        const cardDx = 7.4, cardDy = tIdx === 0 ? 0.4 : -0.2;
        const w = 3.1, h = tIdx === 0 ? 6.2 : 5.2, d = 1.4;
        const isChild = Boolean(spRaw.isChild || tIdx > 0);
        const headCol = isChild ? 0xd97706 : 0x0284c7, edgeCol = isChild ? 0xfde047 : 0x38bdf8;
        const data = spRaw.data || spRaw;

        const tg = new THREE.Group();
        tg.position.set(cx, cy, 0);
        g.add(tg);

        const body = makeBox(w, h, d, isChild ? 0x1e3a8a : 0x0c2444, edgeCol, 0.90, 0.24);
        const cap = makeBox(w + 0.35, 0.55, d + 0.25, headCol, edgeCol, 0.98, 0.52);
        cap.position.set(0, h * 0.5 + 0.32, 0);
        const base = makeBox(w + 0.45, 0.34, d + 0.35, 0x0f172a, edgeCol, 0.95, 0.22);
        base.position.set(0, -h * 0.5 - 0.18, 0);
        tg.add(body, cap, base);

        const towerTitle = makePlaque(w + 0.2, 0.95, [data.name || `Type_${tIdx}`], '#091326', isChild ? '#fbbf24' : '#38bdf8');
        towerTitle.position.set(0, h * 0.5 + 0.95, 0.2);
        tg.add(towerTitle);

        const fields = data.fields || [];
        const fieldBricks = {};
        fields.forEach((f, fi) => {
          const frac = (fi + 0.5) / Math.max(1, fields.length);
          const py = h * 0.40 - frac * (h * 0.80);
          const isPtr = Boolean(f.sub);
          const bCol = isPtr ? 0xf59e0b : (tIdx === 0 ? 0x38bdf8 : 0xa78bfa);
          const brick = makeBox(isPtr ? 0.95 : 0.65, 0.85, d + 0.25, bCol, 0xfef3c7, 0.98, isPtr ? 0.85 : 0.32);
          brick.position.set(w * 0.5 + 0.35, py, 0);
          tg.add(brick);
          fieldBricks[fi] = brick;
          if (isPtr && !brickWorldMap.opsPtr) brickWorldMap.opsPtr = new THREE.Vector3(cx + w * 0.5 + 0.82, cy + py, 0.2);
        });

        const cardAnchor = new THREE.Vector3(cx + cardDx, cy + cardDy, 0.25);
        if (showCanvasCards) {
          const cardH = Math.max(5.8, fields.length * 1.48 + 1.4);
          const cardMesh = makeCanvasMesh(8.6, cardH, 1024, (ctx, cw, ch) => {
            ctx.fillStyle = '#080f1e'; ctx.fillRect(0, 0, cw, ch);
            ctx.strokeStyle = isChild ? '#fbbf24' : '#38bdf8'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, cw - 8, ch - 8);
            ctx.fillStyle = '#0f172a'; ctx.fillRect(8, 8, cw - 16, 84);
            ctx.fillStyle = isChild ? '#fde047' : '#7dd3fc'; ctx.font = '800 38px "Noto Sans CJK SC", monospace';
            ctx.fillText(data.name || 'Struct', 22, 54);
            ctx.fillStyle = 'rgba(14, 116, 144, 0.35)'; ctx.fillRect(8, 94, cw - 16, 52);
            ctx.fillStyle = '#e2e8f0'; ctx.font = '800 28px "Noto Sans CJK SC", monospace';
            ctx.fillText('列1 · 成员声明', 22, 128); ctx.fillText('列2 · 含义与实值', cw * 0.50, 128);
            const rowStartY = 156, rowStepH = (ch - rowStartY - 14) / Math.max(1, fields.length);
            fields.forEach((f, fi) => {
              const ry = rowStartY + fi * rowStepH;
              const isPtr = Boolean(f.sub);
              ctx.fillStyle = isPtr ? 'rgba(120, 53, 15, 0.62)' : 'rgba(15, 23, 42, 0.88)';
              ctx.fillRect(14, ry + 4, cw - 28, rowStepH - 10);
              ctx.strokeStyle = isPtr ? '#fbbf24' : '#1e3a5f'; ctx.lineWidth = isPtr ? 4 : 2;
              ctx.strokeRect(14, ry + 4, cw - 28, rowStepH - 10);
              ctx.fillStyle = '#ffffff'; ctx.font = '700 26px ui-monospace, monospace';
              ctx.fillText(`${fi + 1}. ${f.decl || f.name}`, 24, ry + rowStepH * 0.54, cw * 0.45);
              ctx.fillStyle = isPtr ? '#fde047' : '#86efac'; ctx.font = '700 26px "Noto Sans CJK SC", sans-serif';
              ctx.fillText(f.val || '', cw * 0.50, ry + rowStepH * 0.54, cw * 0.47);
            });
          });
          cardMesh.position.copy(cardAnchor);
          g.add(cardMesh);
        }
        structTowers.push({ key: spRaw.key || `t_${tIdx}`, data, isChild, worldCenter: new THREE.Vector3(cx, cy, 0), cardWorldAnchor: cardAnchor, fieldBricks });
      });

      if (structTowers.length >= 2) {
        const pFrom = brickWorldMap.opsPtr || new THREE.Vector3(-7.4, 3.4, 0.2);
        const pTo = new THREE.Vector3(-4.2, -3.4, 0.2);
        const pMid = new THREE.Vector3(-6.2, 0.0, 2.2);
        g.add(makeCurvePipe([pFrom, pMid, pTo], 0xfde047, 0.095));
        g.add(makeArrow(new THREE.Vector3(-5.0, -2.0, 0.9), pTo, 0xfde047, 0.11));
        lbl(addL, { _worldPos: new THREE.Vector3(-9.6, -1.2, 0.6) }, '指针下钻 -> SubType', 0xfde047);
      }
      g.userData._t10Towers = structTowers;
      return g;
    },

    // T11_PointerBindingMatrix & T12_InterfaceContractMatrix RETIRED (abstract ambiguous grids replaced by real DataSource + Struct templates)

    T13_BitfieldLayoutTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_BITFIELD_CFG, params || {});
      const wordBits = Number(cfg.wordBits) === 64 ? 64 : 32;
      const fields = Array.isArray(cfg.fields) && cfg.fields.length ? cfg.fields : DEFAULT_BITFIELD_CFG.fields;

      const totalW = 16.0, barY = 2.95, barH = 1.68, barD = 1.35;
      const rulerPlate = makeCanvasMesh(totalW + 0.4, 1.65, 1400, (ctx, cw, ch) => {
        ctx.fillStyle = '#071124'; ctx.fillRect(0, 0, cw, ch);
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, cw - 4, ch - 4);
        ctx.fillStyle = '#0f213d'; ctx.fillRect(6, 6, cw - 12, 52);
        ctx.fillStyle = '#7dd3fc'; ctx.font = '800 30px monospace'; ctx.textBaseline = 'middle';
        ctx.fillText(`${cfg.regName || 'REG_WORD'}  [${wordBits - 1}:0] (${wordBits}-bit MSB -> LSB)`, 24, 32);

        const margin = 24, innerW = cw - margin * 2;
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(margin, ch - 12); ctx.lineTo(cw - margin, ch - 12); ctx.stroke();

        const step = wordBits === 64 ? 8 : 4;
        for (let b = wordBits - 1; b >= 0; b--) {
          const tx = margin + ((wordBits - 1 - b + 0.5) / wordBits) * innerW;
          const major = (b === wordBits - 1 || b === 0 || b % step === 0);
          ctx.strokeStyle = major ? '#fde047' : '#475569'; ctx.lineWidth = major ? 3 : 1.5;
          ctx.beginPath(); ctx.moveTo(tx, ch - (major ? 34 : 22)); ctx.lineTo(tx, ch - 10); ctx.stroke();
          if (major) {
            ctx.fillStyle = '#fde047'; ctx.font = '800 26px monospace'; ctx.textAlign = 'center';
            ctx.fillText(`b${b}`, tx, ch - 52);
          }
        }
        ctx.textAlign = 'left';
      });
      rulerPlate.position.set(0, barY + barH * 0.5 + 0.96, 0.2);
      g.add(rulerPlate);

      const regChassis = makeBox(totalW + 0.4, barH + 0.25, 0.38, 0x091326, 0x38bdf8, 0.90, 0.22);
      regChassis.position.set(0, barY, -0.35);
      g.add(regChassis);

      const palette = [0x0284c7, 0x059669, 0xd97706, 0x7c3aed, 0x0e7490, 0xe11d48];
      const normalized = fields.map((f, i) => {
        const msb = Math.min(wordBits - 1, Math.max(0, Number(f.msb)));
        const lsb = Math.min(msb, Math.max(0, Number(f.lsb)));
        return Object.assign({}, f, { msb, lsb, idx: i });
      }).sort((a, b) => b.msb - a.msb);

      normalized.forEach((f, idx) => {
        const span = Math.max(1, f.msb - f.lsb + 1);
        const segW = Math.max(0.45, (span / wordBits) * totalW) - 0.08;
        const centerBit = (f.msb + f.lsb) * 0.5;
        const xCenter = ((wordBits - 1 - centerBit + 0.5) / wordBits - 0.5) * totalW;
        const isResv = Boolean(f.reserved);
        const colHex = isResv ? 0x475569 : palette[idx % palette.length];
        const blk = makeBox(segW, barH - 0.16, isResv ? barD * 0.72 : barD, colHex, isResv ? 0x94a3b8 : 0xf8fafc, isResv ? 0.65 : 0.96, isResv ? 0.08 : 0.32);
        blk.position.set(xCenter, barY, 0.25);
        g.add(blk);

        const isUltraNarrow = (span / wordBits) < 0.04;
        const isNarrow = (span / wordBits) < 0.09;
        const segFace = makeCanvasMesh(Math.max(0.4, segW - 0.06), barH - 0.24, Math.max(180, Math.round(segW * 130)), (ctx, cw, ch) => {
          if (isResv) {
            ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 0, cw, ch);
            ctx.strokeStyle = 'rgba(148,163,184,0.42)'; ctx.lineWidth = 8;
            for (let d = -ch; d < cw + ch; d += 26) { ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d + ch, ch); ctx.stroke(); }
          } else {
            ctx.fillStyle = '#' + colHex.toString(16).padStart(6, '0'); ctx.fillRect(0, 0, cw, ch);
          }
          ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          const rangeStr = f.msb === f.lsb ? `[${f.lsb}]` : `[${f.msb}:${f.lsb}]`;
          if (isUltraNarrow) {
            ctx.font = '800 30px monospace'; ctx.fillText(isResv ? 'R' : String(f.msb), cw * 0.5, ch * 0.5, cw - 4);
          } else if (isNarrow) {
            ctx.font = '800 30px monospace'; ctx.fillText(isResv ? 'R' : rangeStr, cw * 0.5, ch * 0.5, cw - 6);
          } else {
            ctx.font = '800 30px monospace'; ctx.fillText(isResv ? 'RESV' : String(f.name || 'FLD'), cw * 0.5, ch * 0.36, cw - 12);
            ctx.fillStyle = isResv ? '#cbd5e1' : '#fef08a'; ctx.font = '700 26px monospace';
            ctx.fillText(`${rangeStr} ${f.perm || ''}`, cw * 0.5, ch * 0.72, cw - 12);
          }
        });
        segFace.position.set(xCenter, barY, (isResv ? barD * 0.36 : barD * 0.5) + 0.26);
        g.add(segFace);
      });

      const tblRows = normalized.slice(0, 10);
      const tblH = Math.max(3.8, tblRows.length * 0.82 + 1.25);
      const tblY = barY - barH * 0.5 - tblH * 0.5 - 0.55;
      const tblBack = makeBox(totalW + 0.4, tblH, 0.26, 0x061020, 0x38bdf8, 0.94, 0.16);
      tblBack.position.set(0, tblY, 0.1);
      g.add(tblBack);

      const tblFace = makeCanvasMesh(totalW + 0.16, tblH - 0.12, 1360, (ctx, cw, ch) => {
        ctx.fillStyle = '#071022'; ctx.fillRect(0, 0, cw, ch);
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, cw - 4, ch - 4);
        ctx.fillStyle = 'rgba(14, 116, 144, 0.38)'; ctx.fillRect(6, 6, cw - 12, 56);
        ctx.fillStyle = '#7dd3fc'; ctx.font = '800 28px "Noto Sans CJK SC", monospace'; ctx.textBaseline = 'middle';
        ctx.fillText('Bits 区间', 24, 34); ctx.fillText('字段名 Field', 220, 34); ctx.fillText('属性', 490, 34); ctx.fillText('比特位域语义说明 (Meaning)', 650, 34);
        const y0 = 68, rh = (ch - y0 - 8) / Math.max(1, tblRows.length);
        tblRows.forEach((f, i) => {
          const ry = y0 + i * rh, isResv = Boolean(f.reserved);
          ctx.fillStyle = isResv ? 'rgba(51, 65, 85, 0.46)' : (i % 2 === 0 ? 'rgba(15, 23, 42, 0.88)' : 'rgba(11, 20, 38, 0.88)');
          ctx.fillRect(10, ry + 2, cw - 20, rh - 6);
          ctx.strokeStyle = '#1e3a5f'; ctx.lineWidth = 2; ctx.strokeRect(10, ry + 2, cw - 20, rh - 6);
          const rangeStr = f.msb === f.lsb ? `[${f.lsb}]` : `[${f.msb}:${f.lsb}]`;
          ctx.fillStyle = isResv ? '#cbd5e1' : '#fde047'; ctx.font = '800 26px monospace'; ctx.fillText(rangeStr, 24, ry + rh * 0.5, 185);
          ctx.fillStyle = '#ffffff'; ctx.font = '800 26px monospace'; ctx.fillText(isResv ? 'RESERVED' : f.name, 220, ry + rh * 0.5, 255);
          ctx.fillStyle = isResv ? '#cbd5e1' : '#34d399'; ctx.font = '700 25px monospace'; ctx.fillText(isResv ? 'RESV(0)' : (f.perm || 'RW'), 490, ry + rh * 0.5, 145);
          ctx.fillStyle = isResv ? '#cbd5e1' : '#f1f5f9'; ctx.font = '600 26px "Noto Sans CJK SC", sans-serif'; ctx.fillText(f.desc || '', 650, ry + rh * 0.5, cw - 670);
        });
      });
      tblFace.position.set(0, tblY, 0.25);
      g.add(tblFace);

      lbl(addL, { _worldPos: new THREE.Vector3(0, barY + barH + 1.9, 0.3) }, `Register<${wordBits}-bit>: 刻度+Resv+Bit表`, 0x38bdf8);
      return g;
    },

    T14_BuildDependencyGraph(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_BUILD_CFG, params || {});
      const rows = Array.isArray(cfg.files) && cfg.files.length ? cfg.files : DEFAULT_BUILD_CFG.files;
      const stepY = 2.2;
      const spineH = Math.max(9.0, rows.length * stepY + 2.4);
      const topY = ((rows.length - 1) * 0.5) * stepY - 0.6;

      const spine = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, spineH, 12),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.35 })
      );
      spine.position.set(-7.8, 0, 0);
      g.add(spine);

      const dirBox = makeBox(5.6, 1.10, 0.72, 0x92400e, 0xfbbf24, 0.96, 0.42);
      dirBox.position.set(-4.9, spineH * 0.5 - 0.3, 0);
      const dirPlaque = makePlaque(5.35, 0.94, [cfg.dirTitle, cfg.ruleText], '#451a03', '#fbbf24', ['#fef08a', '#fcd34d']);
      dirPlaque.position.set(-4.9, spineH * 0.5 - 0.3, 0.38);
      g.add(dirBox, dirPlaque);

      const colArchive = makeBox(4.4, 3.2, 1.1, 0x0c4a6e, 0x38bdf8, 0.95, 0.34);
      colArchive.position.set(1.9, 1.2, 0);
      const archPlaque = makePlaque(4.2, 2.8, [cfg.archiveTitle, cfg.archiveSub, `inputs: ${rows.filter(r => r.compiled).length}x .o objects`], '#071a30', '#38bdf8', ['#ffffff', '#86efac', '#bae6fd']);
      archPlaque.position.set(1.9, 1.2, 0.57);
      g.add(colArchive, archPlaque);

      const outTarget = makeBox(4.5, 3.8, 1.2, 0x064e3b, 0xfde047, 0.97, 0.45);
      outTarget.position.set(7.6, 0.6, 0);
      const outPlaque = makePlaque(4.3, 3.4, [cfg.targetTitle, 'Final Binary Target', cfg.targetSub], '#042f2e', '#fde047', ['#fef08a', '#86efac', '#bae6fd']);
      outPlaque.position.set(7.6, 0.6, 0.62);
      g.add(outTarget, outPlaque);

      rows.forEach((r, idx) => {
        const y = topY - idx * stepY;
        const rung = makeBox(1.2, 0.09, 0.09, 0x7c583a, 0x92400e);
        rung.position.set(-7.1, y, 0);
        g.add(rung);
        const cube = makeBox(5.6, 1.38, r.compiled ? 0.92 : 0.48, r.col || (r.compiled ? 0x059669 : 0x334155), r.edge || 0x34d399, r.compiled ? 0.96 : 0.65, r.compiled ? 0.34 : 0.14);
        cube.position.set(-4.2, y, 0);
        g.add(cube);
        const edgeCss = '#' + ((r.edge || (r.compiled ? 0x34d399 : 0x64748b)) >>> 0).toString(16).padStart(6, '0');
        const pq = makePlaque(5.35, 1.22, [r.file, r.prov || ''], r.compiled ? '#071324' : '#0f172a', edgeCss,
          [r.compiled ? '#ffffff' : '#cbd5e1', r.compiled ? '#86efac' : '#94a3b8']);
        pq.position.set(-4.2, y, (r.compiled ? 0.46 : 0.24) + 0.02);
        g.add(pq);

        if (r.compiled) {
          g.add(makeCurvePipe([
            new THREE.Vector3(-1.35, y, 0.15),
            new THREE.Vector3(-0.4, (y + 1.2) * 0.5, 0.85),
            new THREE.Vector3(-0.32, 1.2, 0.15)
          ], r.edge || 0x34d399, 0.055));
        }
      });

      g.add(makeCurvePipe([new THREE.Vector3(4.15, 1.2, 0.2), new THREE.Vector3(4.75, 1.0, 0.85), new THREE.Vector3(5.30, 0.7, 0.2)], 0xfde047, 0.08));
      lbl(addL, { _worldPos: new THREE.Vector3(0, spineH * 0.5 + 0.9, 0) }, 'Kbuild/CMake 编译依赖 (.c->.o->目标)', 0x34d399);
      return g;
    },

    // Shared SDK Domain Glyph Helpers (strictly matching components_graph_3d.html + horizontal Image 4 Buffer cuboids!)
    _buildSourceIcon(kind, active) {
      const gg = new THREE.Group();
      const op = active ? 0.96 : 0.48;
      if (kind === 'src_video') {
        const body = makeBox(1.5, 0.95, 0.55, active ? 0x0284c7 : 0x1e293b, active ? 0x7dd3fc : 0x475569, op);
        const clap = makeBox(1.55, 0.22, 0.58, active ? 0xf8fafc : 0x334155, 0x0f172a, op);
        clap.position.set(0, 0.62, 0); clap.rotation.z = 0.08;
        gg.add(body, clap);
        [-0.4, 0.4].forEach(rx => {
          const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.16, 14),
            new THREE.MeshStandardMaterial({ color: active ? 0x38bdf8 : 0x475569 }));
          reel.rotation.x = Math.PI * 0.5; reel.position.set(rx, 0.86, -0.18);
          gg.add(reel);
        });
      } else if (kind === 'src_rtsp') {
        const cam = makeBox(1.2, 0.62, 0.68, active ? 0x0284c7 : 0x1e293b, 0x7dd3fc, op);
        const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.45, 14),
          new THREE.MeshStandardMaterial({ color: active ? 0x0f172a : 0x334155 }));
        lens.rotation.z = -Math.PI * 0.5; lens.position.set(0.75, 0, 0);
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), new THREE.MeshBasicMaterial({ color: active ? 0xef4444 : 0x475569 }));
        dot.position.set(-0.4, 0.22, 0.36);
        gg.add(cam, lens, dot);
      } else if (kind === 'src_image') {
        const fr = makeBox(1.5, 1.08, 0.20, active ? 0x0284c7 : 0x1e293b, active ? 0x38bdf8 : 0x475569, op);
        const sun = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), new THREE.MeshBasicMaterial({ color: active ? 0xfbbf24 : 0x475569 }));
        sun.position.set(0.32, 0.22, 0.14);
        const m1 = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.52, 4), new THREE.MeshStandardMaterial({ color: active ? 0x10b981 : 0x334155 }));
        m1.rotation.y = Math.PI / 4; m1.position.set(-0.2, -0.18, 0.12);
        gg.add(fr, sun, m1);
      } else if (kind === 'src_imagedir') {
        const back = makeBox(1.55, 0.98, 0.16, active ? 0xb45309 : 0x1e293b, 0xfbbf24, op);
        const tab = makeBox(0.65, 0.22, 0.16, active ? 0xf59e0b : 0x334155, 0xfde047, op);
        tab.position.set(-0.42, 0.58, -0.02);
        const front = makeBox(1.60, 0.72, 0.18, active ? 0xd97706 : 0x1e293b, 0xfbbf24, op);
        front.position.set(0, -0.14, 0.18);
        gg.add(back, tab, front);
      } else if (kind === 'src_raw') {
        const doc = makeBox(1.3, 1.38, 0.24, active ? 0x0284c7 : 0x1e293b, active ? 0x7dd3fc : 0x475569, op);
        gg.add(doc);
        [0xf8fafc, 0x38bdf8, 0x10b981].forEach((bc, bi) => {
          const bar = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.14, 0.08), new THREE.MeshBasicMaterial({ color: active ? bc : 0x475569 }));
          bar.position.set(0, 0.30 - bi * 0.28, 0.14);
          gg.add(bar);
        });
      } else {
        // src_pool: mini horizontal buffer cuboids tray
        const tray = makeBox(1.65, 0.18, 0.85, 0x0f172a, active ? 0xf59e0b : 0x475569, op);
        tray.position.set(0, -0.22, 0);
        gg.add(tray);
        [-0.48, 0, 0.48].forEach(bx => {
          const b = makeBox(0.38, 0.32, 0.62, active ? 0x10b981 : 0x334155, active ? 0xfde047 : 0x64748b, op);
          b.position.set(bx, 0.08, 0);
          gg.add(b);
        });
      }
      return gg;
    },

    _buildWorkerGlyph(kind, labelLines, accentHex) {
      const g = new THREE.Group();
      const fill = kind === 'encode' ? 0x92400e : (kind === 'sw' ? 0x334155 : 0x1e40af);
      const edge = accentHex || (kind === 'encode' ? 0xfbbf24 : 0x38bdf8);
      if (kind === 'recorder') {
        const base = makeBox(2.8, 0.8, 1.5, 0x1d4ed8, 0x93c5fd, 0.96, 0.28);
        base.position.set(0, -0.35, 0);
        const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.45, 0.85, 6),
          new THREE.MeshStandardMaterial({ color: 0x2563eb, emissive: 0x1d4ed8, emissiveIntensity: 0.3 }));
        funnel.position.set(0, 0.45, 0);
        g.add(base, funnel);
      } else {
        const chassis = makeBox(3.1, 1.25, 1.75, fill, edge, 0.96, 0.28);
        const chip = makeBox(1.8, 0.44, 1.1, edge, 0xf8fafc, 0.96, 0.36);
        chip.position.set(0, 0.72, 0);
        const gear = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.10, 8, 14),
          new THREE.MeshStandardMaterial({ color: edge, emissive: edge, emissiveIntensity: 0.5 }));
        gear.position.set(1.05, 0.68, 0.72);
        g.add(chassis, chip, gear);
      }
      const pq = makePlaque(3.45, 1.15, [labelLines[0], labelLines[1] || ''], '#071426', '#' + (edge >>> 0).toString(16).padStart(6, '0'));
      pq.position.set(0, -0.02, 0.94);
      g.add(pq);
      return g;
    },

    _buildConnectorGlyph(modeLabel, sourceLabel, isBroadcast) {
      const g = new THREE.Group();
      const col = sourceLabel.includes('Existing') ? 0xf59e0b : 0x0ea5e9;
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.50, 2.0, 18),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35 }));
      hub.rotation.z = Math.PI * 0.5;
      g.add(hub);
      [-0.95, 0.95].forEach(fx => {
        const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.70, 0.70, 0.18, 18),
          new THREE.MeshStandardMaterial({ color: 0xbae6fd, emissive: 0x38bdf8, emissiveIntensity: 0.25 }));
        fl.rotation.z = Math.PI * 0.5; fl.position.set(fx, 0, 0);
        g.add(fl);
      });
      if (isBroadcast) {
        [-0.55, 0.55].forEach(rz => {
          const br = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 1.05, 12),
            new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35 }));
          br.rotation.z = Math.PI * 0.5; br.rotation.y = rz > 0 ? -0.45 : 0.45;
          br.position.set(0.65, 0, rz * 0.65);
          g.add(br);
        });
      }
      const pq = makePlaque(3.65, 1.15, [modeLabel, sourceLabel], '#061528', '#38bdf8', ['#fde047', '#bae6fd']);
      pq.position.set(0, -1.62, 0.85);
      g.add(pq);
      return g;
    },

    _buildMiniHorizPoolRack(title, sub, activeCount, totalCount) {
      const g = new THREE.Group();
      const n = totalCount || 5;
      const w = 4.0, h = 0.22, d = 1.65;
      const tray = makeBox(w, h, d, 0x091326, 0x38bdf8, 0.94, 0.20);
      tray.position.set(0, -0.32, 0);
      g.add(tray);
      const step = (w - 0.35) / n;
      for (let i = 0; i < n; i++) {
        const bx = -w * 0.5 + 0.18 + (i + 0.5) * step;
        const lit = i < activeCount;
        // Horizontal flat rectangular buffer cuboid (matching Image 4: width > height, NOT vertical bar!)
        const buf = makeBox(step * 0.86, 0.38, d * 0.72, lit ? 0x059669 : 0x334155, lit ? 0xfde047 : 0x64748b, lit ? 0.96 : 0.65, lit ? 0.38 : 0.16);
        buf.position.set(bx, 0.04, 0);
        g.add(buf);
      }
      const pq = makePlaque(w + 0.3, 1.10, [title, sub], '#071426', '#f59e0b', ['#fde047', '#a7f3d0']);
      pq.position.set(0, -1.12, 0.6);
      g.add(pq);
      return g;
    },

    // T15 (Refactored): BuildGraphTemplate<MultiWorkerConfig, GroupConfig, Connector>
    // Authentic components Graph Architecture Unit (replaces old hardcoded CorePipeline!)
    T15_DataflowTopology(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_BUILD_GRAPH_CFG, params || {});
      const preset = cfg.preset || 'HwSwCompare';

      // Left boundary hint: External DataSource IFace port (T26)
      const inPort = makeHollowWireBox(3.7, 2.5, 2.2, 0x38bdf8, 0x082f49, 0.18);
      inPort.position.set(-11.6, 0, 0);
      const inPq = makePlaque(3.55, 1.45, ['<< 外部源 T26', 'DataSource 接口'], '#061322', '#38bdf8', ['#7dd3fc', '#ffffff']);
      inPq.position.set(-11.6, 0, 1.25);
      g.add(inPort, inPq);

      // Right boundary hint: External Consumer Hook (T28 / T29 / Save)
      const outTitle = preset === 'HwSwCompare' ? 'MultiWorkerCompare' : (preset === 'SourceRefQuality' ? 'Comparator T28' : 'consumeExternalPool');
      const outSub = cfg.externalConsume || 'Display / Save';
      const outPort = makeHollowWireBox(4.0, 2.7, 2.2, 0x34d399, 0x064e3b, 0.20);
      outPort.position.set(11.8, 0, 0);
      const outPq = makePlaque(3.85, 1.55, ['>> 外部消费挂载', outTitle, outSub], '#041f18', '#34d399', ['#6ee7b7', '#ffffff', '#bae6fd']);
      outPq.position.set(11.8, 0, 1.25);
      g.add(outPort, outPq);

      if (preset === 'Cascade2Group') {
        const frame = makeHollowWireBox(18.6, 9.2, 7.6, 0xc084fc, 0x1e1b4b, 0.10);
        frame.position.set(0, 0.1, 0);
        const fHdr = makePlaque(15.6, 1.25, [
          'BuildGraph { template_id: HwSwCompare (2-Group Cascade) }',
          'Group[0] "transcode"  ==> FromExistingBufferPool ==>  Group[1] "compare"'
        ], '#1a0b38', '#c084fc', ['#f8fafc', '#fde047']);
        fHdr.position.set(0, 5.55, 0.3);
        g.add(frame, fHdr);

        // Group 0 Top
        const g0Dec = BUILDERS._buildWorkerGlyph('hw', ['G0: DecodeWorker', 'producers[]'], 0x38bdf8);
        g0Dec.position.set(-6.4, 2.4, -1.0);
        const g0Conn = BUILDERS._buildConnectorGlyph('G0: Connector (1:1)', 'FromProducerPool', false);
        g0Conn.position.set(-1.5, 2.4, -1.0);
        const g0Enc = BUILDERS._buildWorkerGlyph('encode', ['G0: EncodeWorker', 'consumers[]'], 0xfbbf24);
        g0Enc.position.set(3.4, 2.4, -1.0);
        const g0Pool = BUILDERS._buildMiniHorizPoolRack('G0: ENCODE Pool', 'Buffer[0..4]', 3, 5);
        g0Pool.position.set(7.6, 2.4, -1.0);
        g.add(g0Dec, g0Conn, g0Enc, g0Pool);
        g.add(makeArrow(new THREE.Vector3(-4.6, 2.4, -1.0), new THREE.Vector3(-2.6, 2.4, -1.0), 0x38bdf8, 0.065));
        g.add(makeArrow(new THREE.Vector3(-0.3, 2.4, -1.0), new THREE.Vector3(1.6, 2.4, -1.0), 0xfbbf24, 0.065));
        g.add(makeArrow(new THREE.Vector3(5.0, 2.4, -1.0), new THREE.Vector3(5.6, 2.4, -1.0), 0xf59e0b, 0.065));

        // Group 1 Bottom (connected via FromExistingBufferPool!)
        const g1Conn = BUILDERS._buildConnectorGlyph('G1: ExistingPool', 'FromExistingBufferPool', true);
        g1Conn.position.set(-4.2, -2.0, 1.2);
        const g1Hw = BUILDERS._buildWorkerGlyph('hw', ['G1: hw_decoder', 'consumers["hw"]'], 0x38bdf8);
        g1Hw.position.set(1.2, -0.9, 1.2);
        const g1Sw = BUILDERS._buildWorkerGlyph('sw', ['G1: sw_decoder', 'consumers["sw"]'], 0x94a3b8);
        g1Sw.position.set(1.2, -3.3, 1.2);
        const g1Pool = BUILDERS._buildMiniHorizPoolRack('G1: DecodePools', 'hw/sw DECODE', 4, 5);
        g1Pool.position.set(6.4, -2.0, 1.2);
        g.add(g1Conn, g1Hw, g1Sw, g1Pool);

        g.add(makeCurvePipe([new THREE.Vector3(7.6, 1.5, -1.0), new THREE.Vector3(7.6, -0.3, 0.2), new THREE.Vector3(-5.8, -0.3, 0.8), new THREE.Vector3(-4.2, -1.4, 1.2)], 0xf59e0b, 0.075));
        g.add(makeArrow(new THREE.Vector3(-2.6, -2.0, 1.2), new THREE.Vector3(-0.6, -0.9, 1.2), 0x38bdf8, 0.06));
        g.add(makeArrow(new THREE.Vector3(-2.6, -2.0, 1.2), new THREE.Vector3(-0.6, -3.3, 1.2), 0x94a3b8, 0.06));
        g.add(makeArrow(new THREE.Vector3(2.9, -1.0, 1.2), new THREE.Vector3(4.3, -1.8, 1.2), 0x34d399, 0.06));
        g.add(makeArrow(new THREE.Vector3(2.9, -3.2, 1.2), new THREE.Vector3(4.3, -2.2, 1.2), 0x34d399, 0.06));
        g.add(makeArrow(new THREE.Vector3(-9.6, 0.4, 0), new THREE.Vector3(-8.1, 2.4, -1.0), 0x38bdf8, 0.065));
        g.add(makeArrow(new THREE.Vector3(8.5, -2.0, 1.2), new THREE.Vector3(9.6, -0.3, 0.2), 0x34d399, 0.065));
      } else if (preset === 'SingleWorker') {
        const frame = makeHollowWireBox(17.8, 6.2, 5.2, 0xc084fc, 0x1e1b4b, 0.10);
        frame.position.set(0, 0, 0);
        const fHdr = makePlaque(15.0, 1.2, [
          `BuildGraph { template_id: SingleWorker, schedule: ${cfg.schedule} }`,
          'Group[0]: producers["worker"] -> Output BufferPool (无 Connector)'
        ], '#1a0b38', '#c084fc', ['#f8fafc', '#86efac']);
        fHdr.position.set(0, 4.05, 0.3);
        g.add(frame, fHdr);

        const w = BUILDERS._buildWorkerGlyph('hw', ['producers["worker"]', 'Decode/EncodeWorker'], 0x38bdf8);
        w.position.set(-4.2, 0, 0);
        const p = BUILDERS._buildMiniHorizPoolRack('Output BufferPool', 'DECODE_PRIMARY', 4, 5);
        p.position.set(3.8, 0, 0);
        g.add(w, p);
        g.add(makeArrow(new THREE.Vector3(-9.6, 0, 0), new THREE.Vector3(-6.0, 0, 0), 0x38bdf8, 0.075));
        g.add(makeArrow(new THREE.Vector3(-2.3, 0, 0), new THREE.Vector3(1.6, 0, 0), 0xf59e0b, 0.075));
        g.add(makeArrow(new THREE.Vector3(6.0, 0, 0), new THREE.Vector3(9.6, 0, 0), 0x34d399, 0.075));
      } else if (preset === 'HwSwCompare') {
        const frame = makeHollowWireBox(18.8, 8.6, 6.2, 0xc084fc, 0x1e1b4b, 0.10);
        frame.position.set(0, -0.1, 0);
        const fHdr = makePlaque(15.6, 1.25, [
          `BuildGraph { template_id: HwSwCompare, sync: ${cfg.enableFrameSync ? 'true' : 'false'} }`,
          'PacketRecorder -> PACKET Pool -> Connector(1:N) -> hw/sw -> Pools'
        ], '#1a0b38', '#c084fc', ['#f8fafc', '#fde047']);
        fHdr.position.set(0, 5.10, 0.3);
        g.add(frame, fHdr);

        const rec = BUILDERS._buildWorkerGlyph('recorder', ['producers["packet"]', 'PacketRecorder'], 0x60a5fa);
        rec.position.set(-7.1, 0, 0);
        const pktPool = BUILDERS._buildMiniHorizPoolRack('PACKET_VIDEO', 'acquire / submit', 3, 5);
        pktPool.position.set(-2.9, 0, 0);
        const conn = BUILDERS._buildConnectorGlyph('Connector (1:N)', 'FromProducerPool', true);
        conn.position.set(1.2, 0, 0);
        const hw = BUILDERS._buildWorkerGlyph('hw', ['hw_decoder', 'taco 硬解'], 0x38bdf8);
        hw.position.set(4.8, 2.35, 0);
        const sw = BUILDERS._buildWorkerGlyph('sw', ['sw_decoder', 'ffmpeg 软解'], 0x94a3b8);
        sw.position.set(4.8, -2.35, 0);
        const decPools = BUILDERS._buildMiniHorizPoolRack('hw/sw DecodePools', 'DECODE_PRIMARY', 4, 5);
        decPools.position.set(7.7, 0, 1.4);
        decPools.scale.setScalar(0.84);
        g.add(rec, pktPool, conn, hw, sw, decPools);

        if (cfg.enableFrameSync) {
          const syncBox = makeBox(3.5, 1.15, 1.1, 0x581c87, 0xe879f9, 0.96, 0.35);
          syncBox.position.set(4.8, 0, 1.6);
          const syncPq = makePlaque(3.35, 0.98, ['enable_frame_sync', 'SyncCoordinator'], '#240744', '#e879f9');
          syncPq.position.set(4.8, 0, 2.18);
          g.add(syncBox, syncPq);
        }
        g.add(makeArrow(new THREE.Vector3(-9.6, 0, 0), new THREE.Vector3(-8.7, 0, 0), 0x38bdf8, 0.065));
        g.add(makeArrow(new THREE.Vector3(-5.5, 0, 0), new THREE.Vector3(-5.0, 0, 0), 0xf59e0b, 0.065));
        g.add(makeArrow(new THREE.Vector3(-0.8, 0, 0), new THREE.Vector3(0.0, 0, 0), 0x38bdf8, 0.065));
        g.add(makeArrow(new THREE.Vector3(2.2, 0.35, -0.2), new THREE.Vector3(3.2, 2.25, 0), 0x38bdf8, 0.06));
        g.add(makeArrow(new THREE.Vector3(2.2, -0.35, -0.2), new THREE.Vector3(3.2, -2.25, 0), 0x94a3b8, 0.06));
        g.add(makeArrow(new THREE.Vector3(6.4, 2.1, 0), new THREE.Vector3(7.4, 0.5, 1.1), 0xfbbf24, 0.055));
        g.add(makeArrow(new THREE.Vector3(6.4, -2.1, 0), new THREE.Vector3(7.4, -0.5, 1.1), 0xfbbf24, 0.055));
        g.add(makeArrow(new THREE.Vector3(8.9, 0, 0.8), new THREE.Vector3(9.7, 0, 0), 0x34d399, 0.07));
      } else {
        // EncodeThenDecode | SourceRefQuality
        const isRef = preset === 'SourceRefQuality';
        const frame = makeHollowWireBox(18.6, 6.8, 5.6, 0xc084fc, 0x1e1b4b, 0.10);
        frame.position.set(0, -0.1, 0);
        const fHdr = makePlaque(15.4, 1.2, [
          `BuildGraph { template_id: ${preset}, compare_to_source: ${isRef ? 1 : 0} }`,
          'Group[0]: encoder -> ENCODE Pool -> Connector(1:1) -> decoder -> DECODE Pool'
        ], '#1a0b38', '#c084fc', ['#f8fafc', '#fde047']);
        fHdr.position.set(0, 4.25, 0.3);
        g.add(frame, fHdr);

        const enc = BUILDERS._buildWorkerGlyph('encode', ['producers["encoder"]', 'EncodeWorker'], 0xfbbf24);
        enc.position.set(-6.9, 0, 0);
        const encP = BUILDERS._buildMiniHorizPoolRack('ENCODE Pool', 'Packet[0..4]', 3, 5);
        encP.position.set(-2.6, 0, 0);
        const conn = BUILDERS._buildConnectorGlyph('Connector (1:1)', 'FromProducerPool', false);
        conn.position.set(1.6, 0, 0);
        const dec = BUILDERS._buildWorkerGlyph('sw', ['consumers["decoder"]', 'DecodeWorker(sw)'], 0x94a3b8);
        dec.position.set(5.4, 0, 0);
        const decP = BUILDERS._buildMiniHorizPoolRack('DECODE Pool', isRef ? 'Test帧池' : 'Decoded', 4, 5);
        decP.position.set(7.8, -2.0, 0.6);
        decP.scale.setScalar(0.84);
        g.add(enc, encP, conn, dec, decP);

        g.add(makeArrow(new THREE.Vector3(-9.6, 0, 0), new THREE.Vector3(-8.5, 0, 0), 0x38bdf8, 0.065));
        g.add(makeArrow(new THREE.Vector3(-5.2, 0, 0), new THREE.Vector3(-4.6, 0, 0), 0xfbbf24, 0.065));
        g.add(makeArrow(new THREE.Vector3(-0.6, 0, 0), new THREE.Vector3(0.4, 0, 0), 0x38bdf8, 0.065));
        g.add(makeArrow(new THREE.Vector3(2.8, 0, 0), new THREE.Vector3(3.8, 0, 0), 0x38bdf8, 0.065));
        g.add(makeArrow(new THREE.Vector3(6.8, -0.4, 0.2), new THREE.Vector3(7.6, -1.5, 0.5), 0xf59e0b, 0.06));
        g.add(makeArrow(new THREE.Vector3(9.0, -1.5, 0.4), new THREE.Vector3(9.8, -0.2, 0), 0x34d399, 0.065));
      }

      lbl(addL, { _worldPos: new THREE.Vector3(0, 6.25, 0.2) }, `BuildGraph (${preset}) 用户组装单元`, 0xc084fc);
      return g;
    },

    T16_OsShellTreeTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_SHELL_CFG, params || {});
      const showCanvasTerminal = !cfg.useHtmlShellOverlay;

      const chassis = makeBox(11.6, 11.4, 0.42, 0x030a12, 0x22c55e, 0.94, 0.20);
      g.add(chassis);

      if (showCanvasTerminal) {
        const treeLines = [{ txt: '▾ 📁 / (Root VFS Tree)', kind: 'dir' }];
        if (cfg.dev && cfg.dev.length) {
          treeLines.push({ txt: `├─ ▾ 📁 /dev/                    ${cfg.dev.length}`, kind: 'dirAdd' });
          cfg.dev.forEach(s => treeLines.push({ txt: `│  ├─ 📄 ${s}`, kind: s.startsWith('-') ? 'del' : 'add' }));
        }
        if (cfg.sys && cfg.sys.length) {
          treeLines.push({ txt: `├─ ▾ 📁 /sys/class/              ${cfg.sys.length}`, kind: 'dirMod' });
          cfg.sys.forEach(s => treeLines.push({ txt: `│  └─ 🔗 ${s}`, kind: 'mod' }));
        }
        if (cfg.proc && cfg.proc.length) {
          treeLines.push({ txt: `└─ ▾ 📁 /proc/<pid>/fd/          ${cfg.proc.length}`, kind: 'dir' });
          cfg.proc.forEach(s => treeLines.push({ txt: `   ├─ ${s.includes('->') ? '🔗' : '📄'} ${s}`, kind: s.startsWith('+') ? 'add' : (s.startsWith('-') ? 'del' : 'norm') }));
        }

        const termMesh = makeCanvasMesh(11.3, 11.1, 1080, (ctx, cw, ch) => {
          ctx.fillStyle = '#030a12'; ctx.fillRect(0, 0, cw, ch);
          ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, cw - 8, ch - 8);
          ctx.fillStyle = '#0a192a'; ctx.fillRect(8, 8, cw - 16, 76);
          ctx.strokeStyle = '#14532d'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(8, 84); ctx.lineTo(cw - 8, 84); ctx.stroke();
          ctx.fillStyle = '#86efac'; ctx.font = '800 34px ui-monospace, monospace'; ctx.textBaseline = 'middle';
          ctx.fillText(cfg.title || 'LiveKernelStateShell3D', 24, 46);

          const startY = 122, stepH = Math.min(82, Math.floor((ch - 140) / Math.max(1, treeLines.length)));
          treeLines.forEach((ln, idx) => {
            const y = startY + idx * stepH;
            if (ln.kind === 'add' || ln.kind === 'dirAdd') {
              ctx.fillStyle = ln.kind === 'add' ? 'rgba(21, 128, 61, 0.56)' : 'rgba(21, 128, 61, 0.28)';
              ctx.fillRect(20, y - 28, cw - 40, stepH - 12);
              ctx.fillStyle = '#4ade80'; ctx.fillRect(20, y - 28, 8, stepH - 12);
            } else if (ln.kind === 'mod' || ln.kind === 'dirMod') {
              ctx.fillStyle = ln.kind === 'mod' ? 'rgba(146, 64, 14, 0.58)' : 'rgba(146, 64, 14, 0.28)';
              ctx.fillRect(20, y - 28, cw - 40, stepH - 12);
              ctx.fillStyle = '#fbbf24'; ctx.fillRect(20, y - 28, 8, stepH - 12);
            } else if (ln.kind === 'del') {
              ctx.fillStyle = 'rgba(159, 18, 57, 0.58)'; ctx.fillRect(20, y - 28, cw - 40, stepH - 12);
              ctx.fillStyle = '#f43f5e'; ctx.fillRect(20, y - 28, 8, stepH - 12);
            }
            ctx.fillStyle = ln.kind.includes('Add') || ln.kind === 'add' ? '#bbf7d0' : (ln.kind.includes('Mod') || ln.kind === 'mod' ? '#fef08a' : (ln.kind === 'del' ? '#fecdd3' : (ln.kind === 'dir' ? '#93c5fd' : '#e2e8f0')));
            ctx.font = (ln.kind.startsWith('dir') ? '800 ' : '700 ') + '30px ui-monospace, monospace';
            ctx.fillText(ln.txt, 38, y + 2, cw - 60);
          });
        });
        termMesh.position.set(0, 0, 0.23);
        g.add(termMesh);
        lbl(addL, { _worldPos: new THREE.Vector3(0, 6.4, 0.2) }, 'LiveKernelStateShell3D (唯一FS出口)', 0x34d399);
      }
      g.userData._t16Cfg = cfg;
      return g;
    },

    T17_ConfigPriorityCascade(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_CONFIG_CASCADE_CFG, params || {});
      const tiers = Array.isArray(cfg.layers) && cfg.layers.length ? cfg.layers : DEFAULT_CONFIG_CASCADE_CFG.layers;
      const resolved = Array.isArray(cfg.resolved) && cfg.resolved.length ? cfg.resolved : DEFAULT_CONFIG_CASCADE_CFG.resolved;
      const topY = 3.9, stepY = 2.5;
      const rowY = idx => 2.42 - idx * 1.63;

      tiers.forEach((t, ti) => {
        const y = topY - ti * stepY;
        const box = makeBox(7.4, 1.85, 0.95, t.c || 0x0284c7, t.edge || 0x7dd3fc, 0.96, ti === tiers.length - 1 ? 0.45 : 0.25);
        box.position.set(-4.8, y, 0);
        g.add(box);
        const pq = makePlaque(7.1, 1.62, [t.title, t.kv], '#071222', '#' + ((t.edge || 0x7dd3fc) >>> 0).toString(16).padStart(6, '0'), ['#ffffff', '#fde047']);
        pq.position.set(-4.8, y, 0.50);
        g.add(pq);

        const targetRowY = rowY(Math.min(resolved.length - 1, Math.max(0, Number(t.targetIdx !== undefined ? t.targetIdx : (resolved.length - 1 - ti)))));
        const arrCol = ti === tiers.length - 1 ? 0xfde047 : (t.edge || 0x7dd3fc);
        g.add(makeCurvePipe([new THREE.Vector3(-1.05, y, 0.25), new THREE.Vector3(0.3 + ti * 0.25, (y + targetRowY) * 0.5, 0.65 + ti * 0.12), new THREE.Vector3(1.55, targetRowY, 0.35)], arrCol, 0.065));
        g.add(makeArrow(new THREE.Vector3(1.15, targetRowY, 0.35), new THREE.Vector3(1.55, targetRowY, 0.35), arrCol, 0.08));
      });

      const resBox = makeBox(7.8, 9.2, 1.15, 0x064e3b, 0xfde047, 0.97, 0.36);
      resBox.position.set(5.5, 0.1, 0);
      g.add(resBox);
      const resCard = makeCanvasMesh(7.55, 8.8, 980, (ctx, cw, ch) => {
        ctx.fillStyle = '#04161a'; ctx.fillRect(0, 0, cw, ch);
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, cw - 8, ch - 8);
        ctx.fillStyle = '#065f46'; ctx.fillRect(8, 8, cw - 16, 84);
        ctx.fillStyle = '#fef08a'; ctx.font = '800 34px monospace'; ctx.textBaseline = 'middle';
        ctx.fillText('EffectiveConfig<Final>', 24, 50);
        resolved.forEach((r, idx) => {
          const y = 114 + idx * 184;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.92)'; ctx.fillRect(18, y, cw - 36, 160);
          ctx.strokeStyle = idx === 0 ? '#fde047' : '#34d399'; ctx.lineWidth = 3; ctx.strokeRect(18, y, cw - 36, 160);
          ctx.fillStyle = '#7dd3fc'; ctx.font = '800 34px monospace'; ctx.fillText(`${r.k} = ${r.v}`, 34, y + 52);
          ctx.fillStyle = '#fde047'; ctx.font = '800 26px monospace'; ctx.fillText(`[${r.src}]`, cw - 300, y + 52, 265);
          ctx.fillStyle = '#cbd5e1'; ctx.font = '600 27px "Noto Sans CJK SC", sans-serif'; ctx.fillText(r.old, 34, y + 114, cw - 68);
        });
      });
      resCard.position.set(5.5, 0.1, 0.60);
      g.add(resCard);
      lbl(addL, { _worldPos: new THREE.Vector3(0, 6.2, 0) }, '配置优先级覆盖 -> EffectiveConfig<Final>', 0xfbbf24);
      return g;
    },

    T18_SpecVsWiringDiffTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_SPEC_DIFF_CFG, params || {});
      const rows = Array.isArray(cfg.rows) && cfg.rows.length ? cfg.rows : DEFAULT_SPEC_DIFF_CFG.rows;
      const colH = Math.max(8.5, rows.length * 2.9 + 2.2);

      const colSpecBack = makeBox(6.8, colH, 0.36, 0x091326, 0x38bdf8, 0.90, 0.20);
      colSpecBack.position.set(-5.4, 0, -0.45);
      const colActBack = makeBox(7.2, colH, 0.36, 0x091326, 0xfb7185, 0.90, 0.22);
      colActBack.position.set(5.4, 0, -0.45);
      g.add(colSpecBack, colActBack);

      const hSpec = makePlaque(6.6, 1.0, [cfg.specTitle, cfg.specSub], '#082f49', '#38bdf8', ['#ffffff', '#bae6fd']);
      hSpec.position.set(-5.4, colH * 0.5 - 0.5, 0.1);
      const hAct = makePlaque(7.0, 1.0, [cfg.actualTitle, cfg.actualSub], '#4c0519', '#fb7185', ['#fecdd3', '#fda4af']);
      hAct.position.set(5.4, colH * 0.5 - 0.5, 0.1);
      g.add(hSpec, hAct);

      const startY = 2.0;
      rows.forEach((r, ri) => {
        const y = startY - ri * 2.9;
        const sBox = makeBox(6.4, 2.0, 0.85, 0x0c4a6e, 0x7dd3fc, 0.96, 0.28);
        sBox.position.set(-5.4, y, 0.15);
        const sPq = makePlaque(6.15, 1.78, r.spec, '#08182e', '#38bdf8', ['#ffffff', '#bae6fd']);
        sPq.position.set(-5.4, y, 0.60);
        g.add(sBox, sPq);

        const isOk = r.status === 'ok', isMiss = r.status === 'missing';
        const aFill = isOk ? 0x065f46 : (isMiss ? 0x881337 : 0x92400e);
        const aEdge = isOk ? 0x34d399 : (isMiss ? 0xf43f5e : 0xfbbf24);
        const aBox = isOk ? makeBox(6.8, 2.0, 0.85, aFill, aEdge, 0.96, 0.34)
          : (isMiss ? makeHollowWireBox(6.8, 2.0, 0.85, 0xf43f5e, 0x881337, 0.38) : makeBox(6.8, 2.0, 0.85, aFill, aEdge, 0.96, 0.42));
        aBox.position.set(5.4, y, 0.15);
        const aPq = makePlaque(6.55, 1.78, r.act, isOk ? '#03281d' : (isMiss ? '#3a0414' : '#321903'),
          isOk ? '#34d399' : (isMiss ? '#fb7185' : '#fbbf24'), [isOk ? '#6ee7b7' : (isMiss ? '#fecdd3' : '#fde047'), '#ffffff']);
        aPq.position.set(5.4, y, 0.60);
        g.add(aBox, aPq);

        g.add(makeArrow(new THREE.Vector3(-2.1, y, 0.3), new THREE.Vector3(1.9, y, 0.3), aEdge, 0.065));
        const tag = makeCanvasMesh(3.4, 0.94, 520, (ctx, cw, ch) => {
          const css = isOk ? '#34d399' : (isMiss ? '#fb7185' : '#fbbf24');
          ctx.fillStyle = '#071022'; ctx.fillRect(0, 0, cw, ch);
          ctx.strokeStyle = css; ctx.lineWidth = 6; ctx.strokeRect(3, 3, cw - 6, ch - 6);
          ctx.fillStyle = css; ctx.font = '800 40px "Noto Sans CJK SC", monospace';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(isOk ? '== 一致' : (isMiss ? '!= 漏实现!' : '~= 空桩!'), cw * 0.5, ch * 0.5);
        });
        tag.position.set(-0.1, y + 0.72, 0.50);
        g.add(tag);
      });
      lbl(addL, { _worldPos: new THREE.Vector3(0, colH * 0.5 + 0.9, 0) }, '设计规格 vs 源码实现 Diff (一致/漏实现/空桩)', 0xfb7185);
      return g;
    },

    // =========================================================================
    // NEW AUDIT TEMPLATES T19..T26 — Closing ALL 8 Identified Workspace Gaps!
    // =========================================================================

    // T19: PrivilegeBoundaryFlowTemplate<Zones, Crossings>
    // Explicit Vertical Glass Walls isolating User | Kernel | Hardware + Syscall/IRQ portals!
    T19_PrivilegeBoundaryFlowTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_PRIVILEGE_CFG, params || {});
      const zones = Array.isArray(cfg.zones) && cfg.zones.length ? cfg.zones : DEFAULT_PRIVILEGE_CFG.zones;
      const crossings = Array.isArray(cfg.crossings) ? cfg.crossings : DEFAULT_PRIVILEGE_CFG.crossings;
      const zoneGap = 8.4;
      const zoneX = idx => -((zones.length - 1) * 0.5) * zoneGap + idx * zoneGap;

      zones.forEach((z, idx) => {
        const x = zoneX(idx);
        const colCss = '#' + ((z.edge || 0x38bdf8) >>> 0).toString(16).padStart(6, '0');
        const zoneSlab = makeBox(5.4, 8.6, 0.42, z.color, z.edge, 0.25, 0.14);
        zoneSlab.position.set(x, -0.35, -0.75);
        const hdr = makeBox(5.4, 1.32, 0.85, z.color, z.edge, 0.96, 0.36);
        hdr.position.set(x, 4.65, 0);
        const hdrPq = makePlaque(5.15, 1.12, [z.title, z.sub], '#071222', colCss, ['#ffffff', '#fde047']);
        hdrPq.position.set(x, 4.65, 0.46);
        g.add(zoneSlab, hdr, hdrPq);

        if (idx < zones.length - 1) {
          const wallX = x + zoneGap * 0.5;
          const wall = makeHollowWireBox(0.22, 8.0, 1.35, 0xfb7185, 0x881337, 0.20);
          wall.position.set(wallX, -0.25, -0.25);
          const wallTag = makePlaque(3.3, 0.70, ['Privilege Wall (特权隔离边界)'], '#3a0414', '#fb7185', ['#fecdd3']);
          wallTag.position.set(wallX, 5.95, 0.35);
          g.add(wall, wallTag);
        }
      });

      crossings.forEach(c => {
        const x0 = zoneX(c.fromZone), x1 = zoneX(c.toZone);
        const wallX = (x0 + x1) * 0.5;
        const p0 = new THREE.Vector3(x0, c.y, 0.28), p1 = new THREE.Vector3(x1, c.y, 0.28);
        g.add(makeArrow(p0, p1, c.col || 0x38bdf8, 0.085));

        const portal = new THREE.Mesh(
          new THREE.TorusGeometry(0.50, 0.10, 10, 24),
          new THREE.MeshStandardMaterial({ color: c.col || 0xfbbf24, emissive: c.col || 0xfbbf24, emissiveIntensity: 0.7 })
        );
        portal.rotation.y = Math.PI * 0.5;
        portal.position.set(wallX, c.y, 0.28);
        g.add(portal);

        const cPq = makePlaque(4.4, 1.05, [c.step, `Portal: ${c.portal}`], '#071426', '#' + (c.col >>> 0).toString(16).padStart(6, '0'));
        cPq.position.set(wallX, c.y + 1.12, 1.15);
        g.add(cPq);
      });

      lbl(addL, { _worldPos: new THREE.Vector3(0, 7.05, 0) }, '跨特权物理域边界泳道 (User ↔ Kernel ↔ HW MMIO)', 0xfb7185);
      return g;
    },

    // T20: MultiProcessResourceIPCTemplate<ProcA4, Pool/kref, IPC, PGIDCage>
    // Unifies: (a) Mutex Exclusive Pool+WaitQueue, (b) kref Shared Refcount Ownership (absorbs old T24), (c) Inter-Process Communication (Pipe/Socket/SHM/FastDDS)!
    T20_ConcurrencyLockSwimlaneTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_CONCURRENCY_CFG, params || {});
      const procs = Array.isArray(cfg.processes) && cfg.processes.length >= 2 ? cfg.processes : DEFAULT_CONCURRENCY_CFG.processes;
      const showCage = Boolean(cfg.showSandbox);
      const resMode = cfg.resourceMode === 'kref_shared' ? 'kref_shared' : 'mutex_pool';
      const ipcMode = cfg.ipcMode || 'pipe';

      const xShift = showCage ? -2.8 : 0;
      const procAx = -8.4 + xShift;
      const procBx = 8.4 + xShift;
      const procY = -1.7;

      // Process A (Left) & Process B (Right) reusing canonical T03 Process/Thread A4 Cards!
      const pA = BUILDERS._buildThreadA4Sheet(procs[0], { sheetW: 7.4, sheetH: 10.6, hasResourceSlot: resMode === 'mutex_pool', stepSub: 'Execution Loop' });
      pA.sheet.position.set(procAx, procY, 0);
      const pB = BUILDERS._buildThreadA4Sheet(procs[1], { sheetW: 7.4, sheetH: 10.6, hasResourceSlot: resMode === 'mutex_pool', stepSub: 'Execution Loop' });
      pB.sheet.position.set(procBx, procY, 0);
      g.add(pA.sheet, pB.sheet);

      if (showCage) {
        const cageX = 17.6 + xShift;
        const pC = BUILDERS._buildThreadA4Sheet({
          id: 'SubProc_C', tid: 'PGID Cage', fds: 'FD[isolated]', mm: 'Namespace Sandbox',
          loopSteps: ['1. isolated_worker()', '2. killpg_safe()'], color: 0x7c3aed
        }, { sheetW: 6.4, sheetH: 10.2, hasResourceSlot: false });
        pC.sheet.position.set(cageX, procY, 0);
        const cage = makeHollowWireBox(7.2, 11.4, 2.2, 0xc084fc, 0x4c1d95, 0.14);
        cage.position.set(cageX, procY, 0);
        const cageTag = makePlaque(5.6, 0.72, [cfg.sandboxTitle || 'IsolationCage<PGID>'], '#240744', '#c084fc', ['#e9d5ff']);
        cageTag.position.set(cageX, procY - 6.2, 0.3);
        g.add(pC.sheet, cage, cageTag);
      }

      let tickHook = null;
      if (resMode === 'kref_shared') {
        // Unified Shared Handle / kref Ownership Mode inside Multi-Process Pool (Replaces standalone T24!)
        const holders = Array.isArray(cfg.krefHolders) && cfg.krefHolders.length ? cfg.krefHolders : DEFAULT_CONCURRENCY_CFG.krefHolders;
        const aliveCnt = holders.filter(h => h.active).length;
        const isDead = aliveCnt === 0;

        const sharedBox = makeBox(10.2, 2.95, 1.35, isDead ? 0x881337 : 0x065f46, isDead ? 0xfb7185 : 0x34d399, 0.96, 0.34);
        sharedBox.position.set(xShift, 6.2, 0.25);
        const sharedPq = makePlaque(9.8, 2.55, [
          `Shared Kernel Object (${cfg.resourceName || 'dma_buf / kref_obj'})`,
          `atomic_t kref / refcount = ${aliveCnt}  (${holders.map((h, i) => `${h.id}:${h.active ? '+1' : '0'}`).join(' | ')})`,
          isDead ? '❌ kref == 0 -> release() 自动析构释放!' : '✅ 共享存活 (多进程各自持有 FD/mmap 句柄)'
        ], isDead ? '#3a0414' : '#03281d', isDead ? '#fb7185' : '#34d399', ['#ffffff', '#fde047', isDead ? '#fecdd3' : '#6ee7b7']);
        sharedPq.position.set(xShift, 6.2, 0.95);
        g.add(sharedBox, sharedPq);

        // kref Gold Token Stack mounted on top of Shared Object
        for (let k = 0; k < holders.length; k++) {
          const lit = k < aliveCnt;
          const tok = makeBox(1.5, 0.68, 0.72, lit ? 0xf59e0b : 0x1e293b, lit ? 0xfef08a : 0x475569, lit ? 0.98 : 0.35);
          tok.position.set(xShift - ((holders.length - 1) * 0.5) * 1.9 + k * 1.9, 8.2, 0.3);
          g.add(tok);
        }

        // Concurrent Arrows from Proc_A & Proc_B + HW Engine badge (strictly separated horizontally from center SharedObj!)
        if (holders[0]) {
          const on = Boolean(holders[0].active);
          if (on) g.add(makeArrow(new THREE.Vector3(procAx - 0.8, 6.05, 0.5), new THREE.Vector3(xShift - 5.1, 6.2, 0.6), 0x38bdf8, 0.08));
          const p0Tag = makePlaque(4.4, 1.05, [`Proc_A: ${holders[0].role}`, on ? 'kref_get() (+1)' : 'close(fd) (0)'], on ? '#071426' : '#1e293b', on ? '#38bdf8' : '#64748b');
          p0Tag.position.set(procAx - 1.2, 6.05, 0.75);
          g.add(p0Tag);
        }
        if (holders[1]) {
          const on = Boolean(holders[1].active);
          if (on) g.add(makeArrow(new THREE.Vector3(procBx + 0.8, 6.05, 0.5), new THREE.Vector3(xShift + 5.1, 6.2, 0.6), 0xfde047, 0.08));
          const p1Tag = makePlaque(4.4, 1.05, [`Proc_B: ${holders[1].role}`, on ? 'kref_get() (+1)' : 'munmap() (0)'], on ? '#2b1603' : '#1e293b', on ? '#fde047' : '#64748b');
          p1Tag.position.set(procBx + 1.2, 6.05, 0.75);
          g.add(p1Tag);
        }
        if (holders[2]) {
          const on = Boolean(holders[2].active);
          const hwChip = makeBox(5.4, 1.75, 0.85, on ? 0x4c1d95 : 0x1e293b, on ? 0xc084fc : 0x475569, on ? 0.96 : 0.55);
          hwChip.position.set(xShift, 2.05, 0.35);
          const hwPq = makePlaque(5.1, 1.48, [`Holder_2: ${holders[2].id}`, `${holders[2].role} (${on ? '+1 持有' : 'detached'})`], '#190638', on ? '#c084fc' : '#64748b');
          hwPq.position.set(xShift, 2.05, 0.80);
          g.add(hwChip, hwPq);
          if (on) g.add(makeArrow(new THREE.Vector3(xShift, 2.95, 0.5), new THREE.Vector3(xShift, 4.65, 0.6), 0xc084fc, 0.075));
        }
        lbl(addL, { _worldPos: new THREE.Vector3(xShift, 9.2, 0.2) }, `多进程共享 kref=${aliveCnt} + IPC 总线`, isDead ? 0xfb7185 : 0x34d399);
      } else {
        // Exclusive Mutex Resource Pool + Wait-Queue FIFO Mode (5 Phases)
        const poolCenter = new THREE.Vector3(xShift, 6.2, 0.25);
        const poolResX = xShift - 3.0;
        const poolWaitX = xShift + 3.0;

        const poolChassis = makeBox(12.8, 2.75, 0.50, 0x071426, 0x34d399, 0.92, 0.20);
        poolChassis.position.copy(poolCenter);
        const poolHdr = makePlaque(12.4, 0.72, ['Public Resource Pool (公共共享资源池 + 公共排队队列 wait_list[])'], '#041e18', '#34d399', ['#6ee7b7']);
        poolHdr.position.set(xShift, 7.95, 0.35);

        const poolSocket = makeHollowWireBox(5.1, 1.85, 0.72, 0x34d399, 0x064e3b, 0.16);
        poolSocket.position.set(poolResX, 6.2, 0.65);
        const sockTag = makePlaque(4.8, 0.55, ['[资源物理槽位 Resource Socket]'], '#061322', '#34d399', ['#86efac']);
        sockTag.position.set(poolResX, 5.05, 0.55);

        const waitBox = makeBox(5.6, 1.95, 0.72, 0x0b1528, 0xfbbf24, 0.95, 0.25);
        waitBox.position.set(poolWaitX, 6.2, 0.55);
        const waitCv = document.createElement('canvas');
        waitCv.width = 760; waitCv.height = 260;
        const waitTex = new THREE.CanvasTexture(waitCv);
        const waitFace = new THREE.Mesh(new THREE.PlaneGeometry(5.35, 1.76), new THREE.MeshBasicMaterial({ map: waitTex, transparent: true }));
        waitFace.position.set(poolWaitX, 6.2, 0.93);
        g.add(poolChassis, poolHdr, poolSocket, sockTag, waitBox, waitFace);

        const bayPosA = pA.resourceLocalPos.clone().add(new THREE.Vector3(procAx, procY, 0));
        const bayPosB = pB.resourceLocalPos.clone().add(new THREE.Vector3(procBx, procY, 0));
        const bayPosFree = new THREE.Vector3(poolResX, 6.2, 0.92);

        const resGrp = new THREE.Group();
        const resBody = makeBox(4.3, 1.50, 1.05, 0xb45309, 0xfde047, 0.98, 0.50);
        const shackle = new THREE.Mesh(
          new THREE.TorusGeometry(0.42, 0.10, 10, 20, Math.PI),
          new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.65 })
        );
        shackle.position.set(0, 0.80, 0);
        resGrp.add(resBody, shackle);

        const resFaceCv = document.createElement('canvas');
        resFaceCv.width = 760; resFaceCv.height = 240;
        const resFaceTex = new THREE.CanvasTexture(resFaceCv);
        const resFace = new THREE.Mesh(new THREE.PlaneGeometry(4.05, 1.32), new THREE.MeshBasicMaterial({ map: resFaceTex, transparent: true }));
        resFace.position.set(0, 0, 0.56);
        resGrp.add(resFace);
        g.add(resGrp);

        const dynGrp = new THREE.Group();
        g.add(dynGrp);

        const phaseInfo = [
          { pos: bayPosFree, ownerTxt: 'Status: FREE (空闲无主 · 在公共池)', fill: '#03281d', edge: '#34d399', sub: '等待任意进程从公共池申请', qHead: '(Empty 队列空)', qTail: '(Empty)', qHeadLit: false, qReady: false },
          { pos: bayPosA,    ownerTxt: `Owner: ${procs[0].id} ★ (从公共池取得)`, fill: '#0b2545', edge: '#38bdf8', sub: '已从公共池移入 Proc_A 独占使用', qHead: '(Empty 无人排队)', qTail: '(Empty)', qHeadLit: false, qReady: false },
          { pos: bayPosA,    ownerTxt: `HOLDING by ${procs[0].id} (使用中)`, fill: '#1e1b4b', edge: '#c084fc', sub: 'Proc_B 在公共池排队等待归还', qHead: `[1st] ⏳ ${procs[1].id} (排队等待中!)`, qTail: '[2nd] (Empty)', qHeadLit: true, qReady: false },
          { pos: bayPosFree, ownerTxt: 'RETURNED -> 回到公共池 (待分配)!', fill: '#03281d', edge: '#fde047', sub: 'Proc_A 已还回公共池 · 准备唤醒队头', qHead: `[1st] ★ ${procs[1].id} (队头 WAKE!)`, qTail: '[2nd] (Empty)', qHeadLit: true, qReady: true },
          { pos: bayPosB,    ownerTxt: `Owner: ${procs[1].id} ★ (池->队头分配)`, fill: '#2b1603', edge: '#fde047', sub: '公共池从队头弹出并移入 Proc_B', qHead: `[Pop] -> 已分配给 ${procs[1].id}`, qTail: '(Empty)', qHeadLit: false, qReady: false }
        ];

        let targetResPos = phaseInfo[2].pos.clone();
        let currentPhase = Math.max(0, Math.min(4, Number(cfg.phase !== undefined ? cfg.phase : 2)));
        let pulseMesh = null;

        const redrawWaitQueue = (p) => {
          const info = phaseInfo[p];
          const ctx = waitCv.getContext('2d');
          ctx.fillStyle = '#071224'; ctx.fillRect(0, 0, 760, 260);
          ctx.strokeStyle = info.qReady ? '#34d399' : (info.qHeadLit ? '#fb7185' : '#475569');
          ctx.lineWidth = 8; ctx.strokeRect(4, 4, 752, 252);
          ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          ctx.fillStyle = '#fde047'; ctx.font = '800 28px "Noto Sans CJK SC", monospace';
          ctx.fillText('公共池排队队列 (wait_list FIFO)', 22, 36);
          ctx.fillStyle = info.qReady ? 'rgba(16,185,129,0.35)' : (info.qHeadLit ? 'rgba(225,29,72,0.35)' : '#0f172a');
          ctx.fillRect(20, 68, 720, 82);
          ctx.strokeStyle = info.qReady ? '#34d399' : (info.qHeadLit ? '#fb7185' : '#334155');
          ctx.lineWidth = info.qHeadLit ? 5 : 2; ctx.strokeRect(20, 68, 720, 82);
          ctx.fillStyle = info.qReady ? '#6ee7b7' : (info.qHeadLit ? '#fecdd3' : '#94a3b8');
          ctx.font = '800 30px "Noto Sans CJK SC", monospace';
          ctx.fillText(info.qHead, 36, 109, 688);
          ctx.fillStyle = '#0f172a'; ctx.fillRect(20, 166, 720, 72);
          ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.strokeRect(20, 166, 720, 72);
          ctx.fillStyle = '#64748b'; ctx.font = '700 26px monospace';
          ctx.fillText(info.qTail, 36, 202, 688);
          waitTex.needsUpdate = true;
        };

        const redrawResFace = (p) => {
          const info = phaseInfo[p];
          const ctx = resFaceCv.getContext('2d');
          ctx.fillStyle = info.fill; ctx.fillRect(0, 0, 760, 240);
          ctx.strokeStyle = info.edge; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 750, 230);
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillStyle = '#ffffff'; ctx.font = '800 32px ui-monospace, monospace';
          ctx.fillText(cfg.resourceName || 'SharedResource<Mutex>', 380, 62, 720);
          ctx.fillStyle = info.edge; ctx.font = '800 34px "Noto Sans CJK SC", monospace';
          ctx.fillText(info.ownerTxt, 380, 128, 720);
          ctx.fillStyle = '#cbd5e1'; ctx.font = '700 24px "Noto Sans CJK SC", sans-serif';
          ctx.fillText(info.sub, 380, 188, 720);
          resFaceTex.needsUpdate = true;
        };

        const applyPhase = (p, snapNow) => {
          currentPhase = Math.max(0, Math.min(4, Number(p) || 0));
          const info = phaseInfo[currentPhase];
          targetResPos = info.pos.clone();
          if (snapNow) resGrp.position.copy(targetResPos);
          redrawResFace(currentPhase);
          redrawWaitQueue(currentPhase);

          while (dynGrp.children.length) dynGrp.remove(dynGrp.children[0]);
          pulseMesh = null;

          if (currentPhase === 1 || currentPhase === 2) {
            const acqPts = [new THREE.Vector3(poolResX, 5.0, 0.5), new THREE.Vector3(procAx + 0.8, 1.8, 1.2), bayPosA.clone().add(new THREE.Vector3(0, 1.0, 0.1))];
            dynGrp.add(makeCurvePipe(acqPts, 0x38bdf8, 0.065));
            dynGrp.add(makeArrow(new THREE.Vector3(procAx + 0.4, -1.6, 0.9), bayPosA.clone().add(new THREE.Vector3(0, 1.0, 0.1)), 0x38bdf8, 0.08));
          }
          if (currentPhase === 2) {
            const qPts = [new THREE.Vector3(procBx - 0.5, 3.6, 0.6), new THREE.Vector3(poolWaitX + 1.8, 4.4, 1.1), new THREE.Vector3(poolWaitX, 5.15, 0.95)];
            pulseMesh = makeCurvePipe(qPts, 0xfb7185, 0.085);
            const qArr = makeArrow(new THREE.Vector3(poolWaitX + 1.0, 4.55, 1.02), new THREE.Vector3(poolWaitX, 5.15, 0.95), 0xfb7185, 0.09);
            const qBanner = makePlaque(6.4, 1.25, [`② ${procs[1].id} 在公共池 wait_list[] 排队!`, `不直接找 ${procs[0].id}，而是挂入公共资源池等待队列`], '#3a0414', '#fb7185', ['#fecdd3', '#fde047']);
            qBanner.position.set(xShift + 0.4, 1.45, 1.35);
            dynGrp.add(pulseMesh, qArr, qBanner);
          }
          if (currentPhase === 3) {
            const retPts = [bayPosA.clone().add(new THREE.Vector3(0.4, 1.0, 0.2)), new THREE.Vector3(procAx + 1.8, 1.8, 1.35), new THREE.Vector3(poolResX, 4.85, 0.95)];
            pulseMesh = makeCurvePipe(retPts, 0x34d399, 0.09);
            const retArr = makeArrow(new THREE.Vector3(poolResX - 1.4, 3.8, 1.15), new THREE.Vector3(poolResX, 5.0, 0.95), 0x34d399, 0.095);
            const wakeArr = makeArrow(new THREE.Vector3(poolResX + 2.3, 6.2, 0.95), new THREE.Vector3(poolWaitX - 2.6, 6.2, 0.95), 0xfde047, 0.08);
            const retBanner = makePlaque(6.4, 1.25, [`③ ${procs[0].id} release() -> 归还给公共池!`, `公共池唤醒队列第 1 位 [1st: ${procs[1].id}]`], '#03281d', '#34d399', ['#86efac', '#fde047']);
            retBanner.position.set(xShift, 1.45, 1.35);
            dynGrp.add(pulseMesh, retArr, wakeArr, retBanner);
          }
          if (currentPhase === 4) {
            const allocPts = [new THREE.Vector3(poolResX + 1.0, 5.05, 0.95), new THREE.Vector3(xShift + 2.4, 2.5, 1.4), bayPosB.clone().add(new THREE.Vector3(0, 1.0, 0.2))];
            pulseMesh = makeCurvePipe(allocPts, 0xfde047, 0.09);
            const allocArr = makeArrow(new THREE.Vector3(procBx - 1.2, -1.6, 1.05), bayPosB.clone().add(new THREE.Vector3(0, 1.0, 0.2)), 0xfde047, 0.095);
            const popBanner = makePlaque(6.4, 1.25, [`④ 公共池出队分配 -> 队头 ${procs[1].id} ★`, `资源从公共池移入 ${procs[1].id} A4 槽位 (无横向私传)`], '#2b1603', '#fde047', ['#fde047', '#86efac']);
            popBanner.position.set(xShift, 1.45, 1.35);
            dynGrp.add(pulseMesh, allocArr, popBanner);
          }
        };

        applyPhase(currentPhase, true);
        let elapsed = 0;
        g.userData._setPhase = p => applyPhase(p, false);
        tickHook = dt => {
          elapsed += dt || 0.016;
          const dist = resGrp.position.distanceTo(targetResPos);
          if (dist > 0.02) {
            resGrp.position.lerp(targetResPos, Math.min(1, (dt || 0.016) * 5.2));
            resGrp.position.z += Math.sin(Math.min(Math.PI, dist * 0.45)) * 0.14;
          }
          shackle.rotation.z = currentPhase === 2 ? Math.sin(elapsed * 8) * 0.06 : 0;
          if (pulseMesh && pulseMesh.material) pulseMesh.material.emissiveIntensity = 0.55 + Math.sin(elapsed * 6.5) * 0.35;
        };
        lbl(addL, { _worldPos: new THREE.Vector3(xShift, 8.9, 0.2) }, '多进程公共池竞争 + IPC 总线', 0xfde047);
      }

      // Unified Inter-Process Communication (IPC) Channel Layer below A4 pages
      if (ipcMode && ipcMode !== 'none') {
        const ipcY = -8.15;
        const leftEnd = new THREE.Vector3(procAx + 1.8, -6.9, 0.3);
        const rightEnd = new THREE.Vector3(procBx - 1.8, -6.9, 0.3);
        const midX = xShift;
        const ipcMeta = {
          pipe: {
            title: 'IPC: POSIX Pipe / FIFO 管道 (内核 64KB 环形页)',
            sub: 'Proc_A write(fd[1]) -> pipe_inode_info -> Proc_B read(fd[0])',
            col: 0x38bdf8, bi: false
          },
          socket: {
            title: 'IPC: Unix Domain Socket (AF_UNIX · 全双工+传FD)',
            sub: 'sendmsg/recvmsg sk_buff 队列 · 支持 SCM_RIGHTS 传递 DMA-BUF fd',
            col: 0xa855f7, bi: true
          },
          shm_dmabuf: {
            title: 'IPC: 共享内存 /dev/shm + DMA-BUF mmap (零拷贝)',
            sub: '同一物理页映射到 Proc_A / Proc_B 虚拟空间 + eventfd/sem 同步',
            col: 0x34d399, bi: true
          },
          fastdds: {
            title: 'IPC: FastDDS SHM / POSIX MQ 消息总线 (Pub/Sub)',
            sub: 'ROS2 / Topsbot Topic 经 SHM Zero-Copy 交付消费进程',
            col: 0xfbbf24, bi: true
          }
        }[ipcMode] || null;

        if (ipcMeta) {
          const css = '#' + ipcMeta.col.toString(16).padStart(6, '0');
          if (ipcMode === 'pipe') {
            const cyl = new THREE.Mesh(
              new THREE.CylinderGeometry(0.45, 0.45, Math.max(4.0, Math.abs(procBx - procAx) - 7.6), 16),
              new THREE.MeshStandardMaterial({ color: ipcMeta.col, emissive: ipcMeta.col, emissiveIntensity: 0.35 })
            );
            cyl.rotation.z = Math.PI * 0.5;
            cyl.position.set(midX, ipcY + 0.65, 0.3);
            g.add(cyl);
          } else {
            const bus = makeBox(Math.max(7.6, Math.abs(procBx - procAx) - 6.8), 0.95, 1.0, 0x09172e, ipcMeta.col, 0.96, 0.36);
            bus.position.set(midX, ipcY + 0.65, 0.3);
            g.add(bus);
          }
          g.add(makeCurvePipe([leftEnd, new THREE.Vector3(procAx + 1.8, ipcY + 0.65, 0.3), new THREE.Vector3(midX - 4.4, ipcY + 0.65, 0.3)], ipcMeta.col, 0.075));
          g.add(makeArrow(new THREE.Vector3(midX - 4.4, ipcY + 0.65, 0.3), new THREE.Vector3(midX + 4.4, ipcY + 0.65, 0.3), ipcMeta.col, 0.08));
          if (ipcMeta.bi) {
            g.add(makeArrow(new THREE.Vector3(midX + 4.4, ipcY + 0.32, 0.65), new THREE.Vector3(midX - 4.4, ipcY + 0.32, 0.65), 0xfde047, 0.065));
          }
          g.add(makeCurvePipe([new THREE.Vector3(midX + 4.4, ipcY + 0.65, 0.3), new THREE.Vector3(procBx - 1.8, ipcY + 0.65, 0.3), rightEnd], ipcMeta.col, 0.075));

          const ipcPq = makePlaque(14.8, 1.38, [ipcMeta.title, ipcMeta.sub], '#061122', css, [css, '#e2e8f0']);
          ipcPq.position.set(midX, ipcY - 0.62, 0.6);
          g.add(ipcPq);
        }
      }

      if (tickHook) g.userData._onTick = tickHook;
      return g;
    },

    // T21: BitmapPoolAllocatorTemplate<PixelGrid, 1ColMemoryBaseBot, HW_DDR>
    // Left-Top: Configurable 2D Pixel/Bit Grid (e.g. 5x5) | Right-Top: 1-Col Memory Stack (Bottom = Base Addr) | Bottom: Realistic CPU Cache IC <-> Real DDR4/LPDDR5 DIMM!
    T21_BitmapPoolAllocatorTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_BITMAP_POOL_CFG, params || {});
      const rows = Math.max(2, Math.min(8, Number(cfg.gridRows) || 5));
      const cols = Math.max(2, Math.min(8, Number(cfg.gridCols) || 5));
      const total = rows * cols;
      const rawBits = Array.isArray(cfg.bitmapBits) ? cfg.bitmapBits : DEFAULT_BITMAP_POOL_CFG.bitmapBits;
      const bits = new Array(total).fill(0).map((_, i) => rawBits[i] ? 1 : 0);
      const st = Math.max(0, Math.min(total - 1, Number(cfg.allocStart) || 0));
      const cnt = cfg.allocCount !== undefined ? Math.max(0, Number(cfg.allocCount) || 0) : 1;
      const baseAddr = Number(cfg.baseAddr !== undefined ? cfg.baseAddr : 0x80000000);
      const rowStride = Number(cfg.rowStrideBytes || 0x5000);

      const fmtAddr = n => {
        const hex = (n >>> 0).toString(16).padStart(8, '0');
        return '0x' + hex.slice(0, 4) + '_' + hex.slice(4);
      };

      // 1. TOP-LEFT: 2D Pixel / Bit Grid (rows x cols, Row 0 at bottom growing UP to align 1:1 horizontally with Memory Stack!)
      const gridW = 8.4, gridH = 8.2;
      const gridCx = -5.6, topCy = 2.8;
      const gridBoard = makeBox(gridW, gridH, 0.30, 0x071224, 0x38bdf8, 0.94, 0.18);
      gridBoard.position.set(gridCx, topCy, -0.2);
      const gridHdr = makePlaque(gridW, 0.92, [
        `Bitmap 2D Pixel Grid [${rows}×${cols} = ${total} bits/px]`,
        cnt > 0
          ? `1 网格 = 1 Pixel / Bit (绿色★=[${st}..${Math.min(total - 1, st + cnt - 1)}] 新分配)`
          : '1 网格 = 1 Pixel / Bit (当前无新增待切分位 ★=0)'
      ], '#071a30', '#38bdf8', ['#7dd3fc', '#fde047']);
      gridHdr.position.set(gridCx, topCy + gridH * 0.5 + 0.65, 0.25);
      g.add(gridBoard, gridHdr);

      const cellW = (gridW - 1.2) / cols;
      const cellH = (gridH - 0.9) / rows;
      const startX = gridCx - (gridW - 1.2) * 0.5 + cellW * 0.5 + 0.35;
      const startY = topCy - (gridH - 0.9) * 0.5 + cellH * 0.5;
      const rowRightX = gridCx + gridW * 0.5 + 0.05;

      for (let r = 0; r < rows; r++) {
        const ry = startY + r * cellH;
        // Row index tick on left margin of pixel grid
        const rTag = makeCanvasMesh(0.75, Math.min(0.62, cellH * 0.68), 160, (ctx, cw, ch) => {
          ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, cw, ch);
          ctx.fillStyle = '#fde047'; ctx.font = '800 44px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(`R${r}`, cw * 0.5, ch * 0.5);
        });
        rTag.position.set(gridCx - gridW * 0.5 + 0.44, ry, 0.06);
        g.add(rTag);

        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const v = bits[idx];
          const isCarved = (idx >= st && idx < st + cnt);
          const cx = startX + c * cellW;
          const fill = isCarved ? 0x16a34a : (v ? 0x0284c7 : 0x0f172a);
          const edge = isCarved ? 0xfde047 : (v ? 0x7dd3fc : 0x334155);
          const depth = isCarved ? 0.56 : (v ? 0.38 : 0.16);
          const cellBox = makeBox(cellW * 0.86, cellH * 0.86, depth, fill, edge, (v || isCarved) ? 0.96 : 0.65, isCarved ? 0.48 : 0.22);
          cellBox.position.set(cx, ry, depth * 0.5);
          const cellFace = makeCanvasMesh(cellW * 0.78, cellH * 0.78, 160, (ctx, cw, ch) => {
            ctx.fillStyle = isCarved ? '#052e16' : (v ? '#082f49' : '#0f172a');
            ctx.fillRect(0, 0, cw, ch);
            ctx.fillStyle = isCarved ? '#fde047' : (v ? '#ffffff' : '#64748b');
            ctx.font = '800 42px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(isCarved ? `${idx}★` : String(idx), cw * 0.5, ch * 0.38);
            ctx.fillStyle = isCarved ? '#86efac' : (v ? '#7dd3fc' : '#475569');
            ctx.font = '700 32px monospace';
            ctx.fillText(isCarved ? '1★' : String(v), cw * 0.5, ch * 0.74);
          });
          cellFace.position.set(cx, ry, depth + 0.02);
          g.add(cellBox, cellFace);
        }
      }

      // 2. TOP-RIGHT: Unified Vertical 1-Column Multi-Row Physical Memory Array (Bottom = Base Addr!)
      const memW = 7.8, memX = 5.4;
      const memRack = makeBox(memW, gridH, 0.34, 0x071022, 0x10b981, 0.92, 0.18);
      memRack.position.set(memX, topCy, -0.25);
      const memHdr = makePlaque(memW, 0.92, [
        '1列物理内存阵列 (自下而上递增地址)',
        `高地址在上 · Base=${fmtAddr(baseAddr)} 在最底行`
      ], '#03281d', '#34d399', ['#6ee7b7', '#fde047']);
      memHdr.position.set(memX, topCy + gridH * 0.5 + 0.65, 0.25);
      g.add(memRack, memHdr);

      for (let r = 0; r < rows; r++) {
        const ry = startY + r * cellH;
        let usedCnt = 0, hasCarved = false;
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          if (idx >= st && idx < st + cnt) hasCarved = true;
          if (bits[idx] || (idx >= st && idx < st + cnt)) usedCnt++;
        }
        const addrStr = fmtAddr(baseAddr + r * rowStride);
        const bitRange = `b[${r * cols}..${(r + 1) * cols - 1}]`;
        const rowFill = hasCarved ? 0x065f46 : (usedCnt > 0 ? 0x0c4a6e : 0x1e293b);
        const rowEdge = hasCarved ? 0xfde047 : (usedCnt > 0 ? 0x38bdf8 : 0x475569);
        const rowCss = hasCarved ? '#fde047' : (usedCnt > 0 ? '#38bdf8' : '#64748b');
        const depth = hasCarved ? 0.92 : (usedCnt > 0 ? 0.66 : 0.42);

        const rowBox = makeBox(memW - 0.55, cellH * 0.86, depth, rowFill, rowEdge, usedCnt > 0 || hasCarved ? 0.96 : 0.58, hasCarved ? 0.45 : 0.20);
        rowBox.position.set(memX, ry, depth * 0.5 - 0.05);
        const rowPq = makePlaque(memW - 0.72, cellH * 0.78, [
          `${addrStr}${r === 0 ? ' (Base起始地址)' : ''}  |  ${bitRange}`,
          `${usedCnt}/${cols} 已占用${hasCarved ? '  ★ NEW ALLOCATED' : (usedCnt === 0 ? '  (Free 空闲行)' : '')}`
        ], hasCarved ? '#042f2e' : '#081426', rowCss, [r === 0 || hasCarved ? '#fde047' : '#ffffff', hasCarved ? '#86efac' : '#bae6fd']);
        rowPq.position.set(memX, ry, depth - 0.02);
        g.add(rowBox, rowPq);

        // Straight level mapping arrow from Pixel Grid Row[r] to Memory Array Row[r]!
        if (hasCarved || usedCnt > 0) {
          g.add(makeArrow(new THREE.Vector3(rowRightX, ry, 0.25), new THREE.Vector3(memX - memW * 0.5 + 0.15, ry, 0.25), hasCarved ? 0xfde047 : 0x38bdf8, hasCarved ? 0.075 : 0.045));
        }
      }

      // 3. BOTTOM HARDWARE SECTION: Authentic CPU Core + L1/L2 Cache Package <-> Real Physical DDR4/LPDDR5 DIMM Stick!
      if (cfg.showCacheSync) {
        const hwY = -4.75;
        // 3A. CPU Die + L1/L2 Cache SRAM Chip Package (Bottom Left)
        const cpuX = -6.2;
        const cpuSub = makeBox(7.2, 3.25, 0.34, 0x0f172a, 0x38bdf8, 0.98, 0.18);
        cpuSub.position.set(cpuX, hwY, 0);
        g.add(cpuSub);
        // Gold BGA perimeter pins top & bottom
        for (let pi = 0; pi < 12; pi++) {
          const px = cpuX - 2.95 + pi * 0.535;
          [-1.70, 1.70].forEach(py => {
            const pad = makeBox(0.24, 0.18, 0.24, 0xfbbf24, 0xfde047, 1.0, 0.35);
            pad.position.set(px, hwY + py, 0.04);
            g.add(pad);
          });
        }
        const cpuLid = makeBox(2.25, 2.35, 0.44, 0x334155, 0x94a3b8, 0.98, 0.24);
        cpuLid.position.set(cpuX - 2.15, hwY, 0.30);
        const cpuLidPq = makePlaque(2.0, 2.0, ['CPU SoC', 'ARM/RISC-V', 'MMU Core'], '#1e293b', '#94a3b8', ['#ffffff', '#7dd3fc', '#cbd5e1']);
        cpuLidPq.position.set(cpuX - 2.15, hwY, 0.54);
        const sramChip = makeBox(4.0, 2.45, 0.44, 0x3b0764, 0xc084fc, 0.96, 0.32);
        sramChip.position.set(cpuX + 1.25, hwY, 0.30);
        const sramFace = makeCanvasMesh(3.8, 2.25, 620, (ctx, cw, ch) => {
          ctx.fillStyle = '#1b0636'; ctx.fillRect(0, 0, cw, ch);
          ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, cw - 6, ch - 6);
          ctx.fillStyle = '#e9d5ff'; ctx.font = '800 32px monospace'; ctx.fillText('L1/L2 SRAM Cache Banks', 18, 42);
          ['Set0 | Tag:0x8000 | Dirty(M) ★', 'Set1 | Tag:0x8005 | Clean(E)', 'Set2 | 64B Line | WriteBack'].forEach((t, k) => {
            ctx.fillStyle = k === 0 ? 'rgba(217,119,6,0.45)' : 'rgba(15,23,42,0.85)';
            ctx.fillRect(16, 70 + k * 64, cw - 32, 54);
            ctx.strokeStyle = k === 0 ? '#fde047' : '#64748b'; ctx.lineWidth = 2; ctx.strokeRect(16, 70 + k * 64, cw - 32, 54);
            ctx.fillStyle = k === 0 ? '#fde047' : '#cbd5e1'; ctx.font = '700 24px monospace'; ctx.fillText(t, 28, 104 + k * 64);
          });
        });
        sramFace.position.set(cpuX + 1.25, hwY, 0.54);
        g.add(cpuLid, cpuLidPq, sramChip, sramFace);

        // 3B. Realistic Physical DDR4 / LPDDR5 Hardware DIMM Stick (Bottom Right)
        const ddrX = 5.5;
        const ddrPcb = makeBox(9.2, 3.15, 0.24, 0x064e3b, 0x34d399, 0.98, 0.24);
        ddrPcb.position.set(ddrX, hwY + 0.15, 0);
        // Side retention notches
        [-4.64, 4.64].forEach(nx => {
          const ear = makeBox(0.18, 0.55, 0.30, 0x94a3b8, 0xf8fafc, 0.95);
          ear.position.set(ddrX + nx, hwY + 0.45, 0);
          g.add(ear);
        });
        g.add(ddrPcb);

        // Metallic Gold Fingers at bottom edge split cleanly by central DIMM key notch!
        for (let fi = 0; fi < 24; fi++) {
          if (fi === 11 || fi === 12) continue; // Real DDR DIMM alignment key notch gap!
          const fx = ddrX - 4.15 + fi * 0.36;
          const finger = makeBox(0.22, 0.44, 0.26, 0xf59e0b, 0xfef08a, 1.0, 0.48);
          finger.position.set(fx, hwY - 1.54, 0.02);
          g.add(finger);
        }

        // Top PCB Silkscreen Banner
        const silk = makePlaque(8.8, 0.56, [`DDR4 / LPDDR5 DIMM Module  ·  Base ${fmtAddr(baseAddr)}  ·  8× BGA DRAM ICs`], '#03281d', '#34d399', ['#86efac']);
        silk.position.set(ddrX, hwY + 1.38, 0.14);
        g.add(silk);

        // 8 Authentic Matte-Black BGA DRAM IC Chips mounted on green DIMM PCB!
        const hasAnyAllocated = cnt > 0 || bits.some(Boolean);
        for (let ic = 0; ic < 8; ic++) {
          const icX = ddrX - 3.85 + ic * 1.10;
          const isBankActive = hasAnyAllocated && (ic === 1 || ic === 2);
          const icPkg = makeBox(0.86, 1.45, 0.34, 0x0f172a, isBankActive ? 0xfde047 : 0x475569, 0.99, isBankActive ? 0.35 : 0.10);
          icPkg.position.set(icX, hwY + 0.15, 0.22);
          const icFace = makeCanvasMesh(0.76, 1.32, 160, (ctx, cw, ch) => {
            ctx.fillStyle = '#090d16'; ctx.fillRect(0, 0, cw, ch);
            ctx.strokeStyle = isBankActive ? '#fde047' : '#334155'; ctx.lineWidth = 5; ctx.strokeRect(3, 3, cw - 6, ch - 6);
            ctx.fillStyle = isBankActive ? '#fde047' : '#94a3b8';
            ctx.font = '800 32px monospace'; ctx.textAlign = 'center';
            ctx.fillText(`IC${ic}`, cw * 0.5, ch * 0.38);
            ctx.font = '700 24px monospace';
            ctx.fillText(isBankActive ? 'ACT★' : 'DRAM', cw * 0.5, ch * 0.70);
          });
          icFace.position.set(icX, hwY + 0.15, 0.40);
          // Micro solder ball leads top & bottom of DRAM IC
          const leadTop = makeBox(0.72, 0.10, 0.18, 0x94a3b8, 0xcbd5e1);
          leadTop.position.set(icX, hwY + 0.92, 0.14);
          const leadBot = makeBox(0.72, 0.10, 0.18, 0x94a3b8, 0xcbd5e1);
          leadBot.position.set(icX, hwY - 0.62, 0.14);
          g.add(icPkg, icFace, leadTop, leadBot);
        }

        // Hardware Coherency Bus Arrows between CPU Cache Package & Real DDR DIMM
        const gapL = cpuX + 3.65, gapR = ddrX - 4.72;
        g.add(makeArrow(new THREE.Vector3(gapL, hwY + 0.30, 0.25), new THREE.Vector3(gapR, hwY + 0.30, 0.25), 0xfbbf24, 0.08));
        g.add(makeArrow(new THREE.Vector3(gapR, hwY - 0.45, 0.25), new THREE.Vector3(gapL, hwY - 0.45, 0.25), 0x38bdf8, 0.08));
        const busTag = makePlaque(4.0, 0.92, ['Flush -> / <- Invalidate', 'CPU Cache ⇄ DDR DMA总线'], '#071224', '#fbbf24', ['#fde047', '#7dd3fc']);
        busTag.position.set((gapL + gapR) * 0.5, hwY + 2.15, 0.55);
        g.add(busTag);
      }

      lbl(addL, { _worldPos: new THREE.Vector3(0, topCy + gridH * 0.5 + 1.9, 0.2) }, `Bitmap 像素网格 [${rows}×${cols}] ↔ 1列内存阵列(底=基址) ↔ CPU Cache & 实物DDR`, 0x34d399);
      return g;
    },

    // T22: PageWalkIndexTemplate<BitSlice, 1ColTables> (Updated to authentic Bitfield + 1-Col Arrays; User decides keep vs merge into T13+T05)
    T22_RadixXArrayTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_RADIX_XARRAY_CFG, params || {});
      const l0Act = Math.max(0, Math.min(3, Number(cfg.l0ActiveIdx) || 0));
      const l1Act = Math.max(0, Math.min(3, Number(cfg.l1ActiveIdx) || 0));

      // Top Bit-Sliced Key / Virtual Address Register Bar
      const addrBar = makeBox(15.6, 1.55, 0.72, 0x09172e, 0xfde047, 0.96, 0.30);
      addrBar.position.set(0, 5.2, 0);
      const addrFace = makeCanvasMesh(15.2, 1.38, 1280, (ctx, cw, ch) => {
        ctx.fillStyle = '#071224'; ctx.fillRect(0, 0, cw, ch);
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, cw - 6, ch - 6);
        ctx.fillStyle = '#ffffff'; ctx.font = '800 30px monospace'; ctx.fillText(`Addr / Index = ${cfg.keyHex}`, 24, 40);
        const slices = [
          { x: 24, w: 390, t: `VPN0 / Bits[11:6] = ${l0Act} ★`, c: '#0284c7', b: '#7dd3fc' },
          { x: 434, w: 390, t: `VPN1 / Bits[5:0] = ${l1Act} ★`, c: '#b45309', b: '#fde047' },
          { x: 844, w: 412, t: 'PageOffset [11:0] = 0x040', c: '#1e293b', b: '#94a3b8' }
        ];
        slices.forEach(s => {
          ctx.fillStyle = s.c; ctx.fillRect(s.x, 62, s.w, 60);
          ctx.strokeStyle = s.b; ctx.lineWidth = 3; ctx.strokeRect(s.x, 62, s.w, 60);
          ctx.fillStyle = '#ffffff'; ctx.font = '800 24px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(s.t, s.x + s.w * 0.5, 92, s.w - 16);
        });
        ctx.textAlign = 'left';
      });
      addrFace.position.set(0, 5.2, 0.38);
      g.add(addrBar, addrFace);

      // Canonical 1-Col N-Row Table Builder (Bottom = [0] -> Top = [3])
      const buildOneColTable = (x, title, actIdx, edgeHex, ptrTargets) => {
        const w = 5.4, h = 7.4;
        const chassis = makeBox(w, h, 0.36, 0x071224, edgeHex, 0.92, 0.18);
        chassis.position.set(x, -0.4, -0.2);
        const css = '#' + edgeHex.toString(16).padStart(6, '0');
        const hdr = makePlaque(w, 0.72, [title], '#09172e', css, [css]);
        hdr.position.set(x, -0.4 + h * 0.5 + 0.52, 0.25);
        g.add(chassis, hdr);

        const anchors = [];
        for (let i = 0; i < 4; i++) {
          const ry = -3.05 + i * 1.72; // [0] at bottom!
          const hit = i === actIdx;
          const row = makeBox(w - 0.5, 1.32, hit ? 0.92 : 0.55, hit ? 0x065f46 : 0x0f172a, hit ? 0xfde047 : edgeHex, hit ? 0.98 : 0.72, hit ? 0.45 : 0.18);
          row.position.set(x, ry, hit ? 0.32 : 0.12);
          const pq = makePlaque(w - 0.68, 1.15, [
            `slots[${i}]${i === 0 ? ' (Base)' : ''}${hit ? '  ★ HIT' : ''}`,
            ptrTargets[i]
          ], hit ? '#03281d' : '#081224', hit ? '#fde047' : '#334155', [hit ? '#fde047' : '#cbd5e1', hit ? '#86efac' : '#64748b']);
          pq.position.set(x, ry, (hit ? 0.78 : 0.40) + 0.02);
          g.add(row, pq);
          anchors.push(new THREE.Vector3(x, ry, 0.4));
        }
        return anchors;
      };

      const l0Anchors = buildOneColTable(-6.2, cfg.l0Title || 'L0_Table[0..3]', l0Act, 0x38bdf8,
        ['-> L1_Node_0*', '-> L1_Table* ★', 'NULL', '-> L1_Node_3*']);
      const l1Anchors = buildOneColTable(0.2, cfg.l1Title || 'L1_Table[0..3]', l1Act, 0xfbbf24,
        ['4KB Page_0', 'NULL', 'ObjectInstance* ★', '4KB Page_3']);

      // Arrows from top bitfield slices down & 1-Col Table chaining
      g.add(makeCurvePipe([new THREE.Vector3(-4.8, 4.4, 0.3), new THREE.Vector3(-6.2, 3.6, 0.3)], 0x38bdf8, 0.06));
      g.add(makeCurvePipe([new THREE.Vector3(0.0, 4.4, 0.3), new THREE.Vector3(0.2, 3.6, 0.3)], 0xfbbf24, 0.06));
      g.add(makeArrow(
        l0Anchors[l0Act].clone().add(new THREE.Vector3(2.6, 0, 0)),
        new THREE.Vector3(-2.6, -3.05, 0.4),
        0x38bdf8, 0.075
      ));

      // Right Target 4KB Physical Page / Object Card
      const leafPos = new THREE.Vector3(6.8, -0.4, 0.2);
      const leafBox = makeBox(5.6, 3.0, 1.0, 0x064e3b, 0x34d399, 0.98, 0.40);
      leafBox.position.copy(leafPos);
      const leafPq = makePlaque(5.3, 2.6, [
        cfg.leafLabel,
        '4KB PageFrame / XArray Entry',
        '(注: 本质为 T13位域 + T05一列数组 组合 · 待审留存或裁撤)'
      ], '#03281d', '#34d399', ['#ffffff', '#86efac', '#fde047']);
      leafPq.position.copy(leafPos).add(new THREE.Vector3(0, 0, 0.52));
      g.add(leafBox, leafPq);
      g.add(makeArrow(
        l1Anchors[l1Act].clone().add(new THREE.Vector3(2.6, 0, 0)),
        new THREE.Vector3(3.9, -0.4, 0.2),
        0xfde047, 0.08
      ));

      lbl(addL, { _worldPos: new THREE.Vector3(0, 6.9, 0.2) }, '多级地址切片查表 (页表 PGD→PTE / Linux XArray 场景)', 0xfbbf24);
      return g;
    },

    // T23: PipelineSlidingWindowTemplate<Stage, SlidingWindow, RateBucket>
    // Supports smooth interactive horizontal sliding + liquid level adjustment!
    T23_PipelineSlidingWindowTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_PIPELINE_WINDOW_CFG, params || {});
      const stages = Array.isArray(cfg.stages) && cfg.stages.length ? cfg.stages : DEFAULT_PIPELINE_WINDOW_CFG.stages;
      const sx = idx => -6.4 + idx * 4.3;

      stages.forEach((st, idx) => {
        const box = makeBox(3.5, 1.65, 1.0, idx === 1 ? 0x064e3b : 0x0c4a6e, idx === 1 ? 0x34d399 : 0x38bdf8, 0.95, 0.32);
        box.position.set(sx(idx), 2.7, 0);
        const pq = makePlaque(3.3, 1.4, [st, `Stage #${idx}`], '#071426', idx === 1 ? '#34d399' : '#38bdf8');
        pq.position.set(sx(idx), 2.7, 0.52);
        g.add(box, pq);
        if (idx < stages.length - 1) g.add(makeArrow(new THREE.Vector3(sx(idx) + 1.85, 2.7, 0.1), new THREE.Vector3(sx(idx + 1) - 1.85, 2.7, 0.1), 0xfde047, 0.065));
      });

      const winCount = Math.max(5, Math.min(10, Number(cfg.totalSlots) || 8));
      const slotSpan = 1.60;
      const baseLeftX = -8.6;
      let curWs = Math.min(winCount - 1, Math.max(0, Number(cfg.windowStart !== undefined ? cfg.windowStart : 1)));
      let curWl = Math.max(1, Math.min(winCount - curWs, Number(cfg.windowSize || 3)));
      let curFill = Math.max(0.1, Math.min(0.95, Number(cfg.bucketFillRatio !== undefined ? cfg.bucketFillRatio : 0.68)));

      const slotMeshes = [];
      for (let i = 0; i < winCount; i++) {
        const fx = baseLeftX + i * slotSpan;
        const fr = makeBox(1.36, 1.55, 0.95, 0x1e293b, 0x64748b, 0.60, 0.14);
        fr.position.set(fx, -1.5, 0);
        const fpq = makePlaque(1.24, 1.35, [`F_${i}`, 'slot'], '#0f172a', '#475569');
        fpq.position.set(fx, -1.5, 0.50);
        g.add(fr, fpq);
        slotMeshes.push({ fr, fpq, fx });
      }

      const bracketGrp = new THREE.Group();
      g.add(bracketGrp);
      let bracketBox = makeHollowWireBox(curWl * slotSpan + 0.16, 2.25, 1.55, 0xfde047, 0xf59e0b, 0.14);
      bracketGrp.add(bracketBox);
      const calcWinX = (ws, wl) => baseLeftX + (ws + (wl - 1) * 0.5) * slotSpan;
      let targetBracketX = calcWinX(curWs, curWl);
      bracketGrp.position.set(targetBracketX, -1.5, 0);

      // Lower Right: HRD / Watermark Tank
      const tankX = 6.9;
      const tank = makeHollowWireBox(3.8, 3.6, 2.0, 0x38bdf8, 0x0c4a6e, 0.14);
      tank.position.set(tankX, -1.4, 0);
      const liqMat = new THREE.MeshStandardMaterial({ color: 0x059669, emissive: 0x059669, emissiveIntensity: 0.35, transparent: true, opacity: 0.90 });
      const liq = new THREE.Mesh(new THREE.BoxGeometry(3.6, 3.4, 1.85), liqMat);
      g.add(tank, liq);

      const winCaption = makePlaque(4.4, 0.72, [`Sliding Window [${curWs}..${curWs + curWl - 1}]`], '#2b1603', '#fde047', ['#fde047']);
      winCaption.position.set(0, -1.55, 0.85);
      bracketGrp.add(winCaption);

      const bucketCaption = makePlaque(4.2, 0.72, [cfg.bucketLabel || `水位漏桶: ${Math.round(curFill * 100)}%`], '#03281d', '#34d399', ['#86efac']);
      bucketCaption.position.set(tankX, -3.72, 0.3);
      g.add(bucketCaption);

      let targetLiqScaleY = curFill;
      const syncWindowState = (wS, wL, fill, snapNow) => {
        curWs = Math.max(0, Math.min(winCount - 1, Number(wS) || 0));
        curWl = Math.max(1, Math.min(winCount - curWs, Number(wL) || 1));
        curFill = Math.max(0.1, Math.min(0.95, Number(fill) || 0.5));
        targetBracketX = calcWinX(curWs, curWl);
        targetLiqScaleY = curFill;

        // Resize bracket smoothly to match windowSize
        bracketGrp.remove(bracketBox);
        bracketBox = makeHollowWireBox(curWl * slotSpan + 0.16, 2.25, 1.55, 0xfde047, 0xf59e0b, 0.14);
        bracketGrp.add(bracketBox);
        if (snapNow) bracketGrp.position.x = targetBracketX;

        slotMeshes.forEach((s, i) => {
          const inWin = i >= curWs && i < curWs + curWl;
          s.fr.material.color.setHex(inWin ? 0x92400e : 0x1e293b);
          s.fr.material.emissive.setHex(inWin ? 0x92400e : 0x0f172a);
          s.fr.material.emissiveIntensity = inWin ? 0.52 : 0.14;
          s.fr.material.opacity = inWin ? 0.98 : 0.55;
        });

        const pct = Math.round(curFill * 100);
        const hot = curFill > 0.85;
        liqMat.color.setHex(hot ? 0xe11d48 : 0x059669);
        liqMat.emissive.setHex(hot ? 0xe11d48 : 0x059669);
        if (snapNow) {
          liq.scale.y = targetLiqScaleY;
          liq.position.set(tankX, -3.1 + (3.4 * targetLiqScaleY) * 0.5, 0);
        }
      };

      syncWindowState(curWs, curWl, curFill, true);

      g.userData._setWindow = (wS, wL, fill) => syncWindowState(wS, wL, fill, false);
      g.userData._onTick = dt => {
        const s = Math.min(1, (dt || 0.016) * 8.5);
        bracketGrp.position.x += (targetBracketX - bracketGrp.position.x) * s;
        liq.scale.y += (targetLiqScaleY - liq.scale.y) * s;
        liq.position.set(tankX, -3.1 + (3.4 * liq.scale.y) * 0.5, 0);
      };

      lbl(addL, { _worldPos: new THREE.Vector3(0, 4.6, 0.2) }, '阶段流水线 + 可滑动窗口 + 水位背压漏桶', 0x38bdf8);
      return g;
    },

    // T24 RETIRED -> consolidated into T20 (`resourceMode: 'kref_shared'`)!

    // T25: CommandDispatchFanoutTemplate<Opcode, Handler>
    T25_CommandDispatchFanoutTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_CMD_FANOUT_CFG, params || {});
      const cases = Array.isArray(cfg.cases) && cfg.cases.length ? cfg.cases : DEFAULT_CMD_FANOUT_CFG.cases;
      const actIdx = Math.min(cases.length - 1, Math.max(0, Number(cfg.activeCmdIdx) || 0));

      const ingBox = makeBox(5.0, 2.2, 1.0, 0x0c4a6e, 0x7dd3fc, 0.96, 0.35);
      ingBox.position.set(-7.6, 0, 0);
      const ingPq = makePlaque(4.75, 1.9, [cfg.entryName, `Active Opcode idx=#${actIdx}`], '#071426', '#38bdf8');
      ingPq.position.set(-7.6, 0, 0.52);

      const swBox = makeBox(3.4, 2.6, 1.0, 0x3b0764, 0xc084fc, 0.96, 0.42);
      swBox.position.set(-2.4, 0, 0);
      const swPq = makePlaque(3.15, 2.2, ['switch(cmd)', `${cases.length} 路分发`], '#240744', '#c084fc');
      swPq.position.set(-2.4, 0, 0.52);

      g.add(ingBox, ingPq, swBox, swPq, makeArrow(new THREE.Vector3(-5.0, 0, 0.2), new THREE.Vector3(-4.2, 0, 0.2), 0x38bdf8, 0.08));

      const stepY = 2.25;
      const topY = ((cases.length - 1) * 0.5) * stepY;
      cases.forEach((c, idx) => {
        const y = topY - idx * stepY;
        const act = idx === actIdx;
        const cBox = makeBox(8.6, 1.68, act ? 1.15 : 0.72, act ? 0x065f46 : 0x0f172a, act ? 0xfde047 : 0x475569, act ? 0.98 : 0.72, act ? 0.45 : 0.14);
        cBox.position.set(5.6, y, 0);
        const cPq = makePlaque(8.3, 1.48,
          [`case ${c.opcode} -> ${c.handler}`, `return: ${c.ret}`],
          act ? '#03281d' : '#091220', act ? '#fde047' : '#334155',
          [act ? '#ffffff' : '#94a3b8', act ? '#6ee7b7' : '#64748b']
        );
        cPq.position.set(5.6, y, (act ? 0.58 : 0.36) + 0.02);
        g.add(cBox, cPq);
        g.add(makeCurvePipe([new THREE.Vector3(-0.65, 0, 0.2), new THREE.Vector3(0.4, y * 0.6, 0.4), new THREE.Vector3(1.25, y, 0.2)],
          act ? 0xfde047 : 0x475569, act ? 0.085 : 0.04));
      });
      lbl(addL, { _worldPos: new THREE.Vector3(0, topY + 2.0, 0.2) }, 'switch(cmd) / ioctl 多路操作码扇出表', 0xc084fc);
      return g;
    },

    // =========================================================================
    // NEW MODULAR SDK TEMPLATES T26..T29 (Extracted from components + taco-vo)
    // =========================================================================

    // T26: DataSourceTemplate<Inputs[], AdapterWrapper, UnifiedCallableIFace>
    T26_DataSourceTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_DATASOURCE_CFG, params || {});
      const sources = Array.isArray(cfg.sources) && cfg.sources.length ? cfg.sources : DEFAULT_DATASOURCE_CFG.sources;
      const actIdx = Math.min(sources.length - 1, Math.max(0, Number(cfg.activeIdx) || 0));
      const enabledArr = Array.isArray(cfg.enabledSources) ? cfg.enabledSources : sources.map(() => true);
      const activeSrc = sources[actIdx] || sources[0];

      const stepY = 1.92;
      const topY = ((sources.length - 1) * 0.5) * stepY;

      // Left Chassis: Parameterized Input Formats & Protocols
      const leftBack = makeBox(8.8, 12.2, 0.32, 0x071224, 0x38bdf8, 0.90, 0.18);
      leftBack.position.set(-7.6, 0, -0.35);
      const leftHdr = makePlaque(8.6, 1.05, [
        '1. 支持的输入数据源类型 (可参数开关)',
        'MP4/H264 · RTSP · 单图 · 目录 · RawYUV · BufferPool'
      ], '#071a30', '#38bdf8', ['#7dd3fc', '#fde047']);
      leftHdr.position.set(-7.6, topY + 1.85, 0.25);
      g.add(leftBack, leftHdr);

      sources.forEach((s, i) => {
        const ry = topY - i * stepY;
        const isEn = enabledArr[i] !== false;
        const isAct = i === actIdx;
        const icon = BUILDERS._buildSourceIcon(s.id, isAct || isEn);
        icon.scale.setScalar(0.86);
        icon.position.set(-10.3, ry, 0.22);
        g.add(icon);

        const rowBox = makeBox(5.2, 1.46, isAct ? 0.95 : 0.62, isAct ? 0x065f46 : (isEn ? 0x0f213d : 0x0f172a),
          isAct ? 0xfde047 : (isEn ? 0x38bdf8 : 0x64748b), isEn ? 0.96 : 0.58, isAct ? 0.42 : 0.16);
        rowBox.position.set(-6.05, ry, 0.12);
        const pq = makePlaque(4.95, 1.28, [
          `${s.kind}${isAct ? ' ★' : (isEn ? '' : ' [禁用]')}`,
          `${s.label}`
        ], isAct ? '#03281d' : '#081224', isAct ? '#fde047' : (isEn ? '#38bdf8' : '#64748b'),
          [isAct ? '#fde047' : '#ffffff', isAct ? '#86efac' : '#cbd5e1']);
        pq.position.set(-6.05, ry, (isAct ? 0.60 : 0.44) + 0.02);
        g.add(rowBox, pq);

        if (isAct || isEn) {
          g.add(makeCurvePipe([
            new THREE.Vector3(-3.4, ry, 0.2),
            new THREE.Vector3(-2.3, ry * 0.45, 0.35),
            new THREE.Vector3(-1.45, 0, 0.25)
          ], isAct ? 0xfde047 : 0x0ea5e9, isAct ? 0.08 : 0.04));
        }
      });

      // Center Adapter Bridge Box: Wraps heterogeneous physical/buffer sources behind uniform C++ interface!
      const isRaw = activeSrc.id === 'src_raw';
      const adBox = makeBox(4.7, 5.4, 1.4, 0x1e3a8a, 0xfde047, 0.96, 0.34);
      adBox.position.set(0.95, 0, 0.2);
      const adPq = makePlaque(4.45, 4.9, [
        '2. 适配器封装层',
        `${activeSrc.adapter}`,
        isRaw ? 'YUV/RGB 帧切片 + PTS' : 'FFmpeg Demux / Annex-B',
        'mutex_ + 寻址导航',
        `输出 -> ${activeSrc.iface}`
      ], '#07152e', '#fde047', ['#fde047', '#ffffff', '#7dd3fc', '#cbd5e1', '#6ee7b7']);
      adPq.position.set(0.95, 0, 0.93);
      g.add(adBox, adPq, makeArrow(new THREE.Vector3(3.35, 0, 0.25), new THREE.Vector3(4.65, 0, 0.25), 0x34d399, 0.095));

      // Right Unified Callable C++ Interfaces Table
      const ifBox = makeBox(9.3, 11.4, 0.95, 0x064e3b, 0x34d399, 0.96, 0.26);
      ifBox.position.set(9.3, 0, 0.1);
      const ifCard = makeCanvasMesh(8.95, 10.9, 1080, (ctx, cw, ch) => {
        ctx.fillStyle = '#041a18'; ctx.fillRect(0, 0, cw, ch);
        ctx.strokeStyle = '#34d399'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, cw - 8, ch - 8);
        ctx.fillStyle = '#065f46'; ctx.fillRect(8, 8, cw - 16, 94);
        ctx.fillStyle = '#fef08a'; ctx.font = '800 35px "Noto Sans CJK SC", monospace'; ctx.textBaseline = 'middle';
        ctx.fillText('3. 对外统一可调用接口 (Unified C++ IFace)', 28, 38);
        ctx.fillStyle = '#a7f3d0'; ctx.font = '700 27px monospace';
        ctx.fillText(`Base: IDataSourceNavigator + ${activeSrc.iface}`, 28, 78);

        const rows = [
          { tag: 'Lifecycle', sig: 'bool open() / open(path) / close() / isOpen()', lit: false },
          { tag: 'Navigator', sig: 'bool seek(idx) / seekToBegin() / seekToEnd() / skip(n)', lit: false },
          { tag: 'Progress', sig: 'int getTotalFrames() / getCurrentFrameIndex()', lit: false },
          { tag: 'Meta/Fmt', sig: 'getSourceWidth/Height / PixelFormat / CodecParams', lit: false },
          {
            tag: isRaw ? 'Raw Fetch ★' : 'Pkt Fetch ★',
            sig: isRaw ? 'bool readRawFrame(AVFrame* out_frame)' : 'PacketAcquireResult acquireEncodedPacket(AVPacket*, wid)',
            lit: true
          },
          { tag: 'AcquireStatus', sig: 'Success | Eof | AlreadyProcessed | Again | TimedOut', lit: true }
        ];
        const y0 = 122, rh = (ch - y0 - 16) / rows.length;
        rows.forEach((r, idx) => {
          const ry = y0 + idx * rh;
          ctx.fillStyle = r.lit ? 'rgba(180, 83, 9, 0.42)' : 'rgba(15, 23, 42, 0.90)';
          ctx.fillRect(20, ry + 6, cw - 40, rh - 14);
          ctx.strokeStyle = r.lit ? '#fde047' : '#10b981'; ctx.lineWidth = r.lit ? 4 : 2;
          ctx.strokeRect(20, ry + 6, cw - 40, rh - 14);
          ctx.fillStyle = r.lit ? '#fde047' : '#34d399'; ctx.font = '800 26px monospace';
          ctx.fillText(`[${r.tag}]`, 36, ry + rh * 0.34);
          ctx.fillStyle = '#ffffff'; ctx.font = '700 26px ui-monospace, monospace';
          ctx.fillText(r.sig, 36, ry + rh * 0.72, cw - 76);
        });
      });
      ifCard.position.set(9.3, 0, 0.60);
      g.add(ifBox, ifCard);

      lbl(addL, { _worldPos: new THREE.Vector3(0.8, 8.0, 0.2) }, 'DataSource (多源 -> 适配器 -> 统一接口)', 0x38bdf8);
      return g;
    },

    // T27: BufferPoolTemplate<BufferPoolType, Cap, HorizontalCuboids>
    // Horizontal rectangular buffer cuboids laid out side-by-side (Image 4 style — NEVER vertical standing pillars!)
    T27_BufferPoolTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_BUFFERPOOL_CFG, params || {});
      const cap = Math.max(2, Math.min(8, Number(cfg.capacity) || 6));
      const rawStates = Array.isArray(cfg.slotStates) ? cfg.slotStates : DEFAULT_BUFFERPOOL_CFG.slotStates;
      const slots = new Array(cap).fill(0).map((_, i) => rawStates[i] || 'IDLE');

      const freeCnt = slots.filter(s => s === 'IDLE').length;
      const fillCnt = slots.filter(s => s === 'READY_FOR_CONSUME').length;
      const prodCnt = slots.filter(s => s === 'LOCKED_BY_PRODUCER').length;
      const consCnt = slots.filter(s => s === 'LOCKED_BY_CONSUMER').length;
      const mbStr = ((Number(cfg.bufferSizeBytes) || 3110400) / (1024 * 1024)).toFixed(2);

      // Top Header Plaque (BufferPool properties from BufferPool.hpp)
      const hdrW = Math.max(16.4, cap * 2.85 + 1.6);
      const hdrBox = makeBox(hdrW, 1.9, 0.65, 0x07182e, 0x38bdf8, 0.96, 0.28);
      hdrBox.position.set(0, 4.65, -0.2);
      const hdrPq = makePlaque(hdrW - 0.25, 1.68, [
        `BufferPool :: "${cfg.poolName}" [${cfg.poolType}] · buf=${mbStr} MB`,
        `managed=${cap}  |  free_queue_=${freeCnt}  |  filled_queue_=${fillCnt}  |  locked=${prodCnt + consCnt}`
      ], '#071224', '#38bdf8', ['#ffffff', '#fde047']);
      hdrPq.position.set(0, 4.65, 0.16);
      g.add(hdrBox, hdrPq);

      // Horizontal Motherboard/Rack Chassis (Image 4 horizontal IC layout!)
      const tray = makeBox(hdrW, 0.42, 4.6, 0x09172e, 0x10b981, 0.94, 0.20);
      tray.position.set(0, -0.45, 0);
      g.add(tray);

      const stateStyle = {
        IDLE:                { fill: 0x334155, edge: 0x94a3b8, css: '#e2e8f0', bg: '#1e293b', qName: 'free_queue_', zh: 'IDLE 空闲' },
        LOCKED_BY_PRODUCER:  { fill: 0xb45309, edge: 0xfde047, css: '#fde047', bg: '#2b1603', qName: 'Producer* ★', zh: '写入锁定' },
        READY_FOR_CONSUME:   { fill: 0x065f46, edge: 0x34d399, css: '#34d399', bg: '#03281d', qName: 'filled_queue_', zh: 'FILLED 就绪' },
        LOCKED_BY_CONSUMER:  { fill: 0x581c87, edge: 0xe879f9, css: '#e879f9', bg: '#240744', qName: 'Consumer* ★', zh: '消费锁定' }
      };

      // Side-by-side HORIZONTAL rectangular buffer cuboids (width > height, flat lying like DRAM ICs, with crisp TOP + FRONT plaques!)
      const stepX = (hdrW - 1.2) / cap;
      const cubW = Math.min(2.65, stepX * 0.88);
      const cubH = 1.28; // clearly horizontal slab (cubW ~ 2x cubH, cubD ~ 2.4x cubH)
      const cubD = 3.15;

      slots.forEach((st, idx) => {
        const x = -(hdrW - 1.2) * 0.5 + (idx + 0.5) * stepX;
        const style = stateStyle[st] || stateStyle.IDLE;
        const yLift = (st === 'LOCKED_BY_PRODUCER' || st === 'LOCKED_BY_CONSUMER') ? 0.98 : 0.44;

        const bufMesh = makeBox(cubW, cubH, cubD, style.fill, style.edge, st === 'IDLE' ? 0.88 : 0.98, st === 'IDLE' ? 0.22 : 0.42);
        bufMesh.position.set(x, yLift, 0);
        g.add(bufMesh);

        // Top-facing crisp label (always visible from default elevated view!)
        const topFace = makePlaque(cubW - 0.14, cubD - 0.24, [
          `Buffer #${idx}`,
          style.zh,
          style.qName
        ], style.bg, style.css, ['#ffffff', style.css, '#bae6fd']);
        topFace.rotation.x = -Math.PI * 0.5;
        topFace.position.set(x, yLift + cubH * 0.5 + 0.03, 0);
        g.add(topFace);

        // High-contrast 2-line front label on vertical face too!
        const frontFace = makePlaque(cubW - 0.14, cubH - 0.12, [
          `#${idx} ${style.zh}`,
          style.qName
        ], style.bg, style.css, ['#ffffff', style.css]);
        frontFace.position.set(x, yLift, cubD * 0.5 + 0.03);
        g.add(frontFace);
      });

      // Bottom API Operations Flow Bar matching BufferPool.hpp (padded generously)
      const apiBox = makeBox(hdrW, 2.25, 0.55, 0x061022, 0xfbbf24, 0.94, 0.18);
      apiBox.position.set(0, -3.25, 0.1);
      const apiPq = makePlaque(hdrW - 0.25, 2.02, [
        'Producer: acquireFree(block) -> [写] -> submitFilled(buf*)  |  or releaseFree',
        'Consumer: acquireFilled(block) -> [消] -> releaseFilled(buf*) |  free_cv_.notify',
        `Last Call: ${cfg.lastOp || 'ready'}`
      ], '#071224', '#fbbf24', ['#fde047', '#6ee7b7', '#ffffff']);
      apiPq.position.set(0, -3.25, 0.40);
      g.add(apiBox, apiPq);

      lbl(addL, { _worldPos: new THREE.Vector3(0, 6.25, 0.2) }, `BufferPool [1×${cap}] 横向长方体`, 0x34d399);
      return g;
    },

    // T28: ComparatorTemplate<BalanceScale, QualityMetrics>
    // Preserves iconic 3D Balance Scale while wiring all BufferComparator.hpp algorithms/strategies/thresholds!
    T28_ComparatorTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_COMPARATOR_CFG, params || {});
      const enabledSet = new Set(Array.isArray(cfg.metrics) ? cfg.metrics : DEFAULT_COMPARATOR_CFG.metrics);
      const scen = cfg.scenario || 'pass';

      const scores = scen === 'fail'
        ? { psnr: '26.4 dB FAIL', ssim: '0.782 FAIL', ms: '0.740 FAIL', vmaf: '44.2 FAIL', mean: '8.4 FAIL', varRatio: '0.32 FAIL', mono: '0.14 FAIL', tilt: -0.22, badgeCol: 0xfb7185, css: '#fb7185', lvl: 'FAIL (画质越界!)' }
        : (scen === 'warn'
          ? { psnr: '42.1 dB WARN', ssim: '0.962 WARN', ms: '0.955 WARN', vmaf: '76.5 WARN', mean: '1.6 WARN', varRatio: '0.11 WARN', mono: '0.035 WARN', tilt: -0.08, badgeCol: 0xfbbf24, css: '#fbbf24', lvl: 'WARN (边界告警)' }
          : { psnr: '51.8 dB PASS', ssim: '0.996 PASS', ms: '0.994 PASS', vmaf: '96.8 PASS', mean: '0.12 PASS', varRatio: '0.01 PASS', mono: '0.002 PASS', tilt: 0.0, badgeCol: 0x34d399, css: '#34d399', lvl: 'PASS (精确一致)' });

      // Left Stage: 3D Balance Scale Assembly (spaced cleanly away from checklist board!)
      const scaleX = -5.6;
      const ped = makeBox(6.8, 0.55, 3.2, 0x3b0764, 0xc084fc, 0.96, 0.28);
      ped.position.set(scaleX, -2.55, 0);
      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.38, 4.4, 14),
        new THREE.MeshStandardMaterial({ color: 0x9333ea, emissive: 0x6b21a8, emissiveIntensity: 0.35 })
      );
      pillar.position.set(scaleX, -0.1, 0);
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.58, 0),
        new THREE.MeshStandardMaterial({ color: scores.badgeCol, emissive: scores.badgeCol, emissiveIntensity: 0.72 })
      );
      gem.position.set(scaleX, 2.75, 0);
      g.add(ped, pillar, gem);

      // Pivoting Beam + Left/Right Pans
      const beamGrp = new THREE.Group();
      beamGrp.position.set(scaleX, 1.95, 0);
      beamGrp.rotation.z = scores.tilt;
      const beam = makeBox(6.8, 0.26, 0.42, 0xc084fc, 0xf3e8ff, 0.96, 0.34);
      beamGrp.add(beam);

      const addPan = (dx, panCol, title, sub) => {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.85, 8), new THREE.MeshBasicMaterial({ color: 0xe2e8f0 }));
        rod.position.set(dx, -0.95, 0);
        const pan = new THREE.Mesh(
          new THREE.CylinderGeometry(1.18, 0.88, 0.26, 18),
          new THREE.MeshStandardMaterial({ color: panCol, emissive: panCol, emissiveIntensity: 0.35 })
        );
        pan.position.set(dx, -1.9, 0);
        const pq = makePlaque(3.45, 1.15, [title, sub], '#081224', '#' + panCol.toString(16).padStart(6, '0'));
        pq.position.set(dx, -2.95, 0.45);
        beamGrp.add(rod, pan, pq);
      };
      addPan(-2.85, 0x38bdf8, 'Ref Buffer*', 'SW / Source');
      addPan(2.85, 0xf59e0b, 'Test Buffer*', 'HW / Decoded');
      g.add(beamGrp);

      const resPq = makePlaque(7.6, 1.35, [
        `Result: ${scores.lvl}`,
        `Strategy: ${cfg.strategy} | Fmt: ${cfg.formatStrategy} | ${cfg.colorStd}`
      ], '#0a071d', scores.css, [scores.css, '#e9d5ff']);
      resPq.position.set(scaleX, -4.1, 0.55);
      g.add(resPq);

      // Right Stage: Parameterized QualityMetrics Algorithm Selection Board
      const algoRows = [
        { k: 'psnr',     name: 'PSNR (像素峰值信噪比)', rule: `min>=${cfg.minPsnr}dB | Y/U/V`, val: scores.psnr },
        { k: 'ssim',     name: 'SSIM (结构相似性)',     rule: `min>=${cfg.minSsim} | 感知结构`, val: scores.ssim },
        { k: 'ms_ssim',  name: 'MS-SSIM (多尺度结构)',  rule: 'min>=0.95 | Y/G通道', val: scores.ms },
        { k: 'vmaf',     name: 'VMAF (libvmaf v0.6.1)', rule: `min>=${cfg.minVmaf} | 亮度主观分`, val: scores.vmaf },
        { k: 'mean',     name: 'Mean (首平面均值差)',   rule: 'max_mean_diff<=2.0', val: scores.mean },
        { k: 'variance', name: 'Variance (方差比)',     rule: 'max_var_ratio<=0.15', val: scores.varRatio },
        { k: 'mono',     name: 'Mono H/V/D (单调梯度)', rule: 'max_mono<=0.05 (无需对齐)', val: scores.mono }
      ];

      const boardX = 6.2;
      const board = makeBox(10.6, 9.8, 0.45, 0x071224, 0xc084fc, 0.94, 0.20);
      board.position.set(boardX, -0.3, -0.1);
      const card = makeCanvasMesh(10.3, 9.4, 1120, (ctx, cw, ch) => {
        ctx.fillStyle = '#071022'; ctx.fillRect(0, 0, cw, ch);
        ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, cw - 8, ch - 8);
        ctx.fillStyle = '#3b0764'; ctx.fillRect(8, 8, cw - 16, 82);
        ctx.fillStyle = '#f3e8ff'; ctx.font = '800 34px "Noto Sans CJK SC", monospace'; ctx.textBaseline = 'middle';
        ctx.fillText('BufferComparator :: QualityMetrics 可选算法开关', 28, 48);

        const y0 = 102, rh = (ch - y0 - 12) / algoRows.length;
        algoRows.forEach((a, idx) => {
          const on = enabledSet.has(a.k);
          const ry = y0 + idx * rh;
          ctx.fillStyle = on ? 'rgba(16, 185, 129, 0.22)' : 'rgba(30, 41, 59, 0.72)';
          ctx.fillRect(18, ry + 4, cw - 36, rh - 10);
          ctx.strokeStyle = on ? scores.css : '#475569'; ctx.lineWidth = on ? 4 : 2;
          ctx.strokeRect(18, ry + 4, cw - 36, rh - 10);
          ctx.fillStyle = on ? scores.css : '#94a3b8'; ctx.font = '800 28px monospace';
          ctx.fillText(on ? '[ON ]' : '[OFF]', 30, ry + rh * 0.48);
          ctx.fillStyle = on ? '#ffffff' : '#e2e8f0'; ctx.font = '800 27px "Noto Sans CJK SC", sans-serif';
          ctx.fillText(a.name, 134, ry + rh * 0.34, 480);
          ctx.fillStyle = on ? '#bae6fd' : '#94a3b8'; ctx.font = '700 24px monospace';
          ctx.fillText(a.rule, 134, ry + rh * 0.74, 490);
          ctx.fillStyle = on ? scores.css : '#94a3b8'; ctx.font = '800 27px monospace';
          ctx.fillText(on ? a.val : 'skipped', 670, ry + rh * 0.48, 410);
        });
      });
      card.position.set(boardX, -0.3, 0.16);
      g.add(board, card);
      g.add(makeArrow(new THREE.Vector3(-1.35, -0.1, 0.2), new THREE.Vector3(0.45, -0.1, 0.2), scores.badgeCol, 0.08));

      lbl(addL, { _worldPos: new THREE.Vector3(0.6, 5.45, 0.2) }, 'Comparator 天平 + QualityMetrics', 0xc084fc);
      return g;
    },

    // T29: DisplayDeviceTemplate<Fmt, FPS, FBPool, PageFlip>
    // Extracted directly from TacoProDisplayDevice.cpp, TacoDisplayContext.cpp, DisplayPlugin.hpp, and ta_fb_test.c!
    T29_DisplayDeviceTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_DISPLAY_CFG, params || {});
      const [resW, resH] = String(cfg.resolution || '1920x1080').split('x').map(n => Number(n) || 1920);
      const bppMap = { NV12: 12, YUV420P: 12, RGB888: 24, ARGB8888: 32 };
      const bpp = bppMap[cfg.pixelFormat] || 12;
      const singleFbBytes = Math.ceil((resW * resH * bpp) / 8);
      const poolN = Math.max(2, Math.min(8, Number(cfg.fbPoolCount) || 4));
      const totalSmemMB = ((singleFbBytes * poolN) / (1024 * 1024)).toFixed(2);
      const singleFbMB = (singleFbBytes / (1024 * 1024)).toFixed(2);
      const frontIdx = ((Number(cfg.frontIdx) || 0) % poolN + poolN) % poolN;
      const backIdx = (frontIdx + 1) % poolN;
      const fps = Number(cfg.targetFps) || 60;

      // 1. Left Box: Decoded Buffer* Ingest + FrameStitcher / OVL0 sysfs pixel_fmt CSC
      const inBox = makeBox(6.0, 6.2, 1.35, 0x0c4a6e, 0x38bdf8, 0.96, 0.28);
      inBox.position.set(-8.8, 0.2, 0.1);
      const inPq = makePlaque(5.75, 5.7, [
        `displayBuffer() [${cfg.vendor}]`,
        `Format: ${cfg.pixelFormat} (${bpp}bpp)`,
        `Res: ${resW}×${resH} @ ${fps}Hz`,
        `View: ${cfg.viewType}${cfg.osdEnable ? '+OSD' : ''}`,
        `sysfs: dss-ovl0/pixel_fmt`
      ], '#071426', '#38bdf8', ['#fde047', '#ffffff', '#7dd3fc', '#86efac', '#cbd5e1']);
      inPq.position.set(-8.8, 0.2, 0.80);
      g.add(inBox, inPq);

      // 2. Center Box: /dev/fb0 ("tpsfb0") Multi-Buffer Continuous Physical DMA Pool (taco_sys_get_block)
      const fbTrayW = 7.8;
      const fbHdr = makePlaque(fbTrayW, 1.5, [
        `/dev/fb0 ("tpsfb0") DMA Pool [${poolN} Pages]`,
        `单帧=${singleFbMB} MB | 总=${totalSmemMB} MB`
      ], '#03281d', '#34d399', ['#ffffff', '#fde047']);
      fbHdr.position.set(-0.6, 4.5, 0.3);
      g.add(fbHdr);

      const rackBack = makeBox(fbTrayW, 7.6, 0.38, 0x071224, 0x34d399, 0.92, 0.18);
      rackBack.position.set(-0.6, -0.35, -0.3);
      g.add(rackBack);

      const stepY = Math.min(1.42, 6.8 / poolN);
      const startY = -0.35 + ((poolN - 1) * 0.5) * stepY;
      for (let i = 0; i < poolN; i++) {
        const y = startY - i * stepY;
        const isFront = i === frontIdx;
        const isBack = i === backIdx;
        const fill = isFront ? 0x065f46 : (isBack ? 0xb45309 : 0x1e293b);
        const edge = isFront ? 0x34d399 : (isBack ? 0xfde047 : 0x64748b);
        const css = isFront ? '#34d399' : (isBack ? '#fde047' : '#cbd5e1');
        const box = makeBox(fbTrayW - 0.5, stepY * 0.82, isFront ? 1.15 : 0.72, fill, edge, isFront || isBack ? 0.98 : 0.82, isFront ? 0.42 : 0.18);
        box.position.set(-0.6, y, 0.22);
        const pq = makePlaque(fbTrayW - 0.75, stepY * 0.72, [
          `FB[${i}]  yoffset=${i * resH}  ${isFront ? '★ FRONT 扫屏' : (isBack ? '▶ BACK 写入' : 'IDLE 空闲')}`
        ], isFront ? '#03281d' : (isBack ? '#2b1603' : '#0f172a'), css, [css]);
        pq.position.set(-0.6, y, (isFront ? 0.80 : 0.60) + 0.02);
        g.add(box, pq);
      }

      // 3. Right Box: Widescreen Hardware Scanout Monitor + Page-Flip VSync ioctls
      const monX = 8.6;
      const stand = makeBox(2.8, 0.28, 1.6, 0x064e3b, 0x34d399, 0.96);
      stand.position.set(monX, -2.15, 0);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 1.0, 10), new THREE.MeshStandardMaterial({ color: 0x10b981 }));
      neck.position.set(monX, -1.55, -0.1);
      const bezel = makeBox(7.6, 4.7, 0.36, 0x0f172a, 0x34d399, 0.98, 0.24);
      bezel.position.set(monX, 1.0, 0);

      const scrCanvas = makeCanvasMesh(7.15, 4.22, 960, (ctx, cw, ch) => {
        ctx.fillStyle = '#031521'; ctx.fillRect(0, 0, cw, ch);
        if (cfg.viewType === 'main_sidebar') {
          ctx.fillStyle = '#075985'; ctx.fillRect(14, 14, cw * 0.70, ch - 96);
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 5; ctx.strokeRect(14, 14, cw * 0.70, ch - 96);
          ctx.fillStyle = '#ffffff'; ctx.font = '800 38px monospace'; ctx.fillText('Main 75% (ch0)', 36, 66);
          for (let s = 0; s < 3; s++) {
            const sy = 14 + s * ((ch - 96) / 3);
            ctx.fillStyle = '#1e293b'; ctx.fillRect(cw * 0.74, sy, cw * 0.24, (ch - 108) / 3);
            ctx.strokeStyle = '#34d399'; ctx.strokeRect(cw * 0.74, sy, cw * 0.24, (ch - 108) / 3);
          }
        } else {
          for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 2; c++) {
              const gx = 16 + c * ((cw - 44) / 2 + 12);
              const gy = 14 + r * ((ch - 104) / 2 + 8);
              ctx.fillStyle = (r === 0 && c === 0) ? '#075985' : '#0f2942';
              ctx.fillRect(gx, gy, (cw - 44) / 2, (ch - 104) / 2);
              ctx.strokeStyle = '#34d399'; ctx.lineWidth = 4; ctx.strokeRect(gx, gy, (cw - 44) / 2, (ch - 104) / 2);
              ctx.fillStyle = '#ffffff'; ctx.font = '800 34px monospace'; ctx.fillText(`Slot ${r * 2 + c}`, gx + 20, gy + 48);
            }
          }
        }
        ctx.fillStyle = '#020617'; ctx.fillRect(14, ch - 74, cw - 28, 60);
        ctx.fillStyle = '#fde047'; ctx.font = '800 31px monospace';
        ctx.fillText(`FB[${frontIdx}] | ${cfg.pixelFormat} ${resW}x${resH}@${fps}Hz${cfg.osdEnable ? ' | OSD' : ''}`, 26, ch - 36, cw - 52);
      });
      scrCanvas.position.set(monX, 1.0, 0.20);
      g.add(stand, neck, bezel, scrCanvas);

      const flipPq = makePlaque(8.4, 1.68, [
        '翻页状态机 (Page-Flip Hardware ioctl):',
        `1.SET_DMA_INFO(FB[${frontIdx}]) -> 2.PAN_DISPLAY -> 3.WAITVSYNC`
      ], '#071224', '#fbbf24', ['#fde047', '#ffffff']);
      flipPq.position.set(monX, -3.95, 0.35);
      g.add(flipPq);

      g.add(makeArrow(new THREE.Vector3(-5.6, 0.2, 0.3), new THREE.Vector3(-4.6, 0.2, 0.3), 0x38bdf8, 0.085));
      g.add(makeArrow(new THREE.Vector3(3.4, 1.0, 0.4), new THREE.Vector3(4.6, 1.0, 0.4), 0x34d399, 0.085));

      lbl(addL, { _worldPos: new THREE.Vector3(0, 5.9, 0.2) }, `Display/VO (${cfg.pixelFormat} ${resW}×${resH}@${fps}Hz)`, 0x34d399);
      return g;
    },

    // T30: InterfaceContractTemplate<MoldShelf, HexNutPlug, Pins>
    T30_InterfaceNutPlugTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_INTERFACE_NUT_CFG, params || {});
      const interfaces = Array.isArray(cfg.interfaces) && cfg.interfaces.length ? cfg.interfaces : DEFAULT_INTERFACE_NUT_CFG.interfaces;
      const installedMap = Object.assign({}, cfg.installedMap || {});
      interfaces.forEach(ifc => {
        if (installedMap[ifc.id] === undefined) installedMap[ifc.id] = ifc.plugged !== false;
      });
      const activeIfcId = interfaces.some(x => x.id === cfg.activeIfc) ? cfg.activeIfc : interfaces[0].id;
      const targetClassName = cfg.targetClassName || 'DataSource (接收方类)';
      const activeExecKey = cfg.lastExecMethod || '';

      function methodDisplay(m) {
        if (typeof m === 'string') return { label: m, key: m.split('(')[0].trim(), enabled: true };
        return { label: `${m.name}(${m.params || ''})`, key: m.name, enabled: m.enabled !== false };
      }

      function buildHexNutPlug(colorHex, colorCss, methodsArr, badgeText) {
        const nutPlug = new THREE.Group();
        const flange = new THREE.Mesh(
          new THREE.CylinderGeometry(1.12, 1.24, 0.24, 6),
          new THREE.MeshStandardMaterial({ color: 0x0b162a, metalness: 0.45, roughness: 0.35 })
        );
        const flangeEdges = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.CylinderGeometry(1.13, 1.25, 0.25, 6)),
          new THREE.LineBasicMaterial({ color: colorHex })
        );
        nutPlug.add(flange, flangeEdges);

        const nutGrp = new THREE.Group();
        const hexNut = new THREE.Mesh(
          new THREE.CylinderGeometry(0.78, 0.78, 0.40, 6),
          new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.32, metalness: 0.55, roughness: 0.25 })
        );
        const nutRim = new THREE.Mesh(
          new THREE.TorusGeometry(0.76, 0.06, 8, 6),
          new THREE.MeshBasicMaterial({ color: 0xfde047 })
        );
        nutRim.rotation.x = Math.PI / 2;
        nutRim.position.y = 0.20;
        const innerCap = new THREE.Mesh(
          new THREE.CylinderGeometry(0.32, 0.32, 0.44, 12),
          new THREE.MeshStandardMaterial({ color: 0xfde047, metalness: 0.6, roughness: 0.2 })
        );
        nutGrp.add(hexNut, nutRim, innerCap);
        nutGrp.position.y = 0.34;
        nutPlug.add(nutGrp);

        const normMethods = (Array.isArray(methodsArr) ? methodsArr : []).map(methodDisplay);
        const nPins = Math.max(1, Math.min(6, normMethods.length || 3));
        const pinStep = nPins > 4 ? 0.32 : 0.42;
        const pinSpan = (nPins - 1) * pinStep;
        const pinMeshes = [];
        for (let p = 0; p < nPins; p++) {
          const isOn = normMethods[p] ? normMethods[p].enabled : true;
          const pinMat = new THREE.MeshStandardMaterial({
            color: isOn ? 0xfde047 : 0x334155,
            emissive: isOn ? 0xb45309 : 0x000000,
            emissiveIntensity: isOn ? 0.42 : 0.0,
            metalness: isOn ? 0.75 : 0.2,
            roughness: 0.25
          });
          const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, isOn ? 0.58 : 0.26, 10), pinMat);
          pin.position.set(-pinSpan * 0.5 + p * pinStep, isOn ? -0.38 : -0.22, 0);
          nutPlug.add(pin);
          pinMeshes.push({ mesh: pin, mat: pinMat, key: normMethods[p] ? normMethods[p].key : '' });
        }

        const pq = makePlaque(3.2, 0.78, [badgeText], '#061124', colorCss, [colorCss]);
        pq.position.set(0, 0.98, 0.12);
        nutPlug.add(pq);
        nutPlug.userData.nutGrp = nutGrp;
        nutPlug.userData.nutRestY = 0.34;
        nutPlug.userData.pins = pinMeshes;
        return nutPlug;
      }

      function buildSocketReceptacle(labelTxt, colorHex, colorCss, installed) {
        const sock = new THREE.Group();
        const base = new THREE.Mesh(
          new THREE.CylinderGeometry(1.18, 1.28, 0.26, 6),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.35, roughness: 0.5 })
        );
        const rim = new THREE.Mesh(
          new THREE.TorusGeometry(1.12, 0.11, 8, 24),
          new THREE.MeshBasicMaterial({ color: installed ? 0xfde047 : colorHex })
        );
        rim.rotation.x = Math.PI / 2;
        rim.position.y = 0.14;
        sock.add(base, rim);

        const pq = makePlaque(2.85, 0.62, [
          installed ? `${labelTxt} [已锁紧]` : `${labelTxt} [空槽]`
        ], installed ? '#03281d' : '#111827', installed ? '#fde047' : colorCss, [installed ? '#fde047' : '#94a3b8']);
        pq.position.set(0, -0.45, 0.92);
        sock.add(pq);
        return sock;
      }

      const shelfBack = makeBox(6.2, 11.4, 0.36, 0x071224, 0x38bdf8, 0.92, 0.18);
      shelfBack.position.set(-9.4, 0, -0.5);
      const shelfHdr = makePlaque(6.0, 1.05, [
        '1. 抽象接口货架 (独立角色母体)',
        '支持 .hpp/.json 导入 + 单针脚热插拔'
      ], '#071a30', '#38bdf8', ['#fde047', '#bae6fd']);
      shelfHdr.position.set(-9.4, 5.2, 0.25);
      g.add(shelfBack, shelfHdr);

      const nIfc = interfaces.length;
      const stepY = Math.min(3.25, 9.2 / Math.max(2, nIfc));
      const topY = ((nIfc - 1) * 0.5) * stepY - 0.15;
      const scaleK = Math.min(1.0, 3.3 / Math.max(3, nIfc));
      const shelfMolds = [];
      const seatedPlugs = {};
      const rowPosMap = {};
      let activeMoldY = 0;

      const clsBack = makeBox(12.2, 11.6, 0.42, 0x0a1930, 0x34d399, 0.92, 0.22);
      clsBack.position.set(5.4, 0, -0.5);
      const clsHdr = makePlaque(11.8, 1.05, [
        `2. 接收方具体类: class ${targetClassName}`,
        '拧入接口螺母 = 静态继承该纯虚接口并解锁右侧方法!'
      ], '#042a22', '#34d399', ['#ffffff', '#fde047']);
      clsHdr.position.set(5.4, 5.25, 0.28);
      g.add(clsBack, clsHdr);

      interfaces.forEach((ifc, idx) => {
        const iy = topY - idx * stepY;
        rowPosMap[ifc.id] = iy;
        const isAct = ifc.id === activeIfcId;
        const isInst = !!installedMap[ifc.id];
        if (isAct) activeMoldY = iy;

        const mold = buildHexNutPlug(ifc.colorHex, ifc.colorCss, ifc.methods, ifc.id);
        mold.scale.setScalar((isAct ? 0.88 : 0.74) * scaleK);
        mold.position.set(-9.4, iy, 0.35);
        g.add(mold);
        shelfMolds.push(mold);

        const sock = buildSocketReceptacle(ifc.id, ifc.colorHex, ifc.colorCss, isInst);
        sock.scale.setScalar(0.82 * scaleK);
        sock.position.set(1.3, iy - 0.15, 0.25);
        g.add(sock);

        if (isInst) {
          const plugged = buildHexNutPlug(ifc.colorHex, ifc.colorCss, ifc.methods, ifc.id);
          plugged.scale.setScalar(0.80 * scaleK);
          plugged.position.set(1.3, iy + 0.34 * scaleK, 0.25);
          g.add(plugged);
          seatedPlugs[ifc.id] = plugged;
        }
      });

      const actIfcObj = interfaces.find(x => x.id === activeIfcId) || interfaces[0];
      const flightCurvePts = [
        new THREE.Vector3(-7.4, activeMoldY + 0.35, 0.35),
        new THREE.Vector3(-3.0, activeMoldY + 1.75, 0.78),
        new THREE.Vector3(1.3, activeMoldY + 1.25, 0.25)
      ];

      // Trajectory arrow ONLY appears WHILE clone is flying over; disappears once installed or when unplugged!
      const flightGuideGrp = new THREE.Group();
      flightGuideGrp.add(makeCurvePipe(flightCurvePts, actIfcObj.colorHex, 0.06));
      flightGuideGrp.add(makeArrow(
        new THREE.Vector3(0.45, activeMoldY + 1.60, 0.40),
        new THREE.Vector3(1.22, activeMoldY + 1.26, 0.26),
        0xfde047, 0.09
      ));
      const cloneBadge = makePlaque(4.4, 0.86, [
        `clone(${actIfcObj.id}) 飞跃拧入中...`,
        '落入卡槽后旋转 1080 度自锁'
      ], '#111827', '#fde047', ['#fde047', '#ffffff']);
      cloneBadge.position.set(-3.0, activeMoldY + 2.45, 0.84);
      flightGuideGrp.add(cloneBadge);
      flightGuideGrp.visible = false;
      g.add(flightGuideGrp);

      const flyingClone = buildHexNutPlug(actIfcObj.colorHex, actIfcObj.colorCss, actIfcObj.methods, actIfcObj.id);
      flyingClone.scale.setScalar(0.78 * scaleK);
      flyingClone.position.copy(flightCurvePts[1]);
      flyingClone.visible = false;
      g.add(flyingClone);

      // Method execution pulse beam (flashes when user clicks Play on any unlocked method in right sidebar)
      const pulseOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xfde047 })
      );
      pulseOrb.visible = false;
      g.add(pulseOrb);

      const capPanel = makeCanvasMesh(7.6, 8.8, 960, (ctx, cw, ch) => {
        ctx.fillStyle = '#061326'; ctx.fillRect(0, 0, cw, ch);
        ctx.strokeStyle = '#34d399'; ctx.lineWidth = 7; ctx.strokeRect(4, 4, cw - 8, ch - 8);
        ctx.fillStyle = '#064e3b'; ctx.fillRect(8, 8, cw - 16, 82);
        ctx.fillStyle = '#fef08a'; ctx.font = '800 32px "Noto Sans CJK SC", monospace'; ctx.textBaseline = 'middle';
        ctx.fillText('类能力解锁表 (Unlocked APIs)', 26, 36);
        const inheritList = interfaces.filter(x => installedMap[x.id]).map(x => `public ${x.id}`).join(', ') || '(无已装接口)';
        ctx.fillStyle = '#a7f3d0'; ctx.font = '700 20px monospace';
        ctx.fillText(inheritList, 26, 69, cw - 48);

        let totalUnits = 0;
        interfaces.forEach(ifc => { totalUnits += 1.2 + Math.max(1, (ifc.methods || []).length); });
        const availH = ch - 118;
        const unitH = Math.min(44, Math.max(22, availH / Math.max(4, totalUnits)));
        const fontSize = unitH < 28 ? 17 : (unitH < 36 ? 20 : 23);

        let ry = 104;
        interfaces.forEach(ifc => {
          const isInst = !!installedMap[ifc.id];
          const mList = (ifc.methods || []).map(methodDisplay);
          const hdrH = Math.max(32, unitH * 1.05);
          const blockH = hdrH + mList.length * (unitH * 0.92) + 8;
          ctx.fillStyle = isInst ? 'rgba(6, 78, 59, 0.55)' : 'rgba(15, 23, 42, 0.85)';
          ctx.fillRect(20, ry, cw - 40, blockH);
          ctx.strokeStyle = isInst ? ifc.colorCss : '#475569';
          ctx.lineWidth = isInst ? 3 : 2;
          ctx.strokeRect(20, ry, cw - 40, blockH);

          ctx.fillStyle = isInst ? ifc.colorCss : '#94a3b8';
          ctx.font = `800 ${fontSize + 2}px monospace`;
          ctx.fillText(`${isInst ? '[✓ 已装入]' : '[× 未安装]'} ${ifc.id}`, 34, ry + hdrH * 0.54, cw - 68);

          mList.forEach((md, mi) => {
            const fullKey = `${ifc.id}::${md.key}`;
            const isExecHit = activeExecKey && fullKey === activeExecKey;
            const mActive = isInst && md.enabled;
            const lineY = ry + hdrH + mi * (unitH * 0.92) + unitH * 0.42;
            if (isExecHit) {
              ctx.fillStyle = 'rgba(250, 204, 21, 0.25)';
              ctx.fillRect(28, lineY - unitH * 0.40, cw - 56, unitH * 0.80);
            }
            ctx.fillStyle = isExecHit ? '#fde047' : (mActive ? '#ffffff' : '#64748b');
            ctx.font = (mActive || isExecHit) ? `700 ${fontSize}px monospace` : `${fontSize - 1}px monospace`;
            const tag = !isInst ? '   ' : (md.enabled ? (isExecHit ? '★ ' : '-> ') : '[拔] ');
            ctx.fillText(`${tag}${md.label}`, 46, lineY, cw - 82);
          });
          ry += blockH + 10;
        });
      });
      capPanel.position.set(7.35, -0.35, 0.25);
      g.add(capPanel);

      const curveObj = new THREE.CatmullRomCurve3(flightCurvePts);
      let animState = { active: false, t: 1.0, installing: true };
      let execPulse = { active: false, t: 0, startY: 0, ifcId: '' };
      let idleTime = 0;

      g.userData._triggerAnim = (installing) => {
        animState = { active: true, t: 0, installing: !!installing };
        flyingClone.visible = true;
        flightGuideGrp.visible = !!installing;
        if (seatedPlugs[activeIfcId]) seatedPlugs[activeIfcId].visible = false;
      };
      g.userData._triggerMethodPulse = (ifcId, methodKey) => {
        execPulse = { active: true, t: 0, startY: rowPosMap[ifcId] || 0, ifcId, methodKey };
        pulseOrb.visible = true;
      };
      g.userData._onTick = (dt) => {
        idleTime += dt;
        shelfMolds.forEach((m, idx) => { m.rotation.y = Math.sin(idleTime * 0.9 + idx * 1.1) * 0.22; });
        if (execPulse.active) {
          execPulse.t += dt * 1.55;
          const u = Math.min(1.0, execPulse.t);
          pulseOrb.position.set(1.3 + u * 5.2, execPulse.startY - u * 0.25, 0.55 + Math.sin(u * Math.PI) * 0.55);
          if (u >= 1.0) { execPulse.active = false; pulseOrb.visible = false; }
        }
        if (animState.active) {
          animState.t = Math.min(1.0, animState.t + dt * 0.52);
          const t = animState.t;
          if (animState.installing) {
            flightGuideGrp.visible = t < 0.85;
            if (t < 0.55) {
              flyingClone.position.copy(curveObj.getPoint(t / 0.55));
              flyingClone.scale.setScalar(0.78 * scaleK);
              flyingClone.userData.nutGrp.rotation.y = 0;
              flyingClone.userData.nutGrp.position.y = flyingClone.userData.nutRestY + 0.35;
            } else {
              const st = (t - 0.55) / 0.45;
              flyingClone.position.set(1.3, activeMoldY + 1.25 - st * (1.25 - 0.34 * scaleK), 0.25);
              flyingClone.userData.nutGrp.position.y = flyingClone.userData.nutRestY + (1 - st) * 0.35;
              flyingClone.userData.nutGrp.rotation.y = st * Math.PI * 6;
            }
          } else {
            flightGuideGrp.visible = false;
            if (t < 0.45) {
              const st = t / 0.45;
              flyingClone.position.set(1.3, activeMoldY + 0.34 * scaleK + st * 0.9, 0.25);
              flyingClone.userData.nutGrp.rotation.y = -st * Math.PI * 6;
              flyingClone.scale.setScalar(0.78 * scaleK);
            } else {
              const rt = (t - 0.45) / 0.55;
              flyingClone.position.copy(curveObj.getPoint(1 - rt));
              flyingClone.scale.setScalar(Math.max(0.05, 0.78 * scaleK * (1 - rt)));
            }
          }
          if (t >= 1.0) {
            animState.active = false;
            flyingClone.visible = false;
            flightGuideGrp.visible = false;
            if (seatedPlugs[activeIfcId]) seatedPlugs[activeIfcId].visible = !!installedMap[activeIfcId];
          }
        }
      };

      lbl(addL, { _worldPos: new THREE.Vector3(-1.5, 6.2, 0.2) }, '独立接口螺母接插件模型 (拧入即解锁 · 落位后隐去箭头)', 0xfde047);
      return g;
    },

    // T31: InheritanceSketchTemplate<BaseClass, DerivedClass, InterfaceNut, DoubleClickInterior>
    // Outer diagram stays clean (Parent/Child sketches + single hex-nut socket + zero dangling arrow).
    // Double-clicking any class drills into its Interior 3D Space where ON/OFF interface APIs expand and animate!
    T31_InheritanceSketchTemplate(g, addL, params) {
      const cfg = Object.assign({}, DEFAULT_INHERITANCE_SKETCH_CFG, params || {});
      const stage = cfg.stage || 'full'; // 'full' | 'parent' | 'child' | 'interface'
      const exploded = cfg.exploded !== false;
      const drillClass = cfg.drillClass || null;
      const baseName = cfg.baseName || 'BaseClass';
      const baseIfcName = cfg.baseIfcName || 'IBaseInterface';
      const childNames = Array.isArray(cfg.childrenNames) && cfg.childrenNames.length
        ? cfg.childrenNames
        : ['DerivedClass_A', 'DerivedClass_B'];

      const interfaces = Array.isArray(cfg.interfaces) && cfg.interfaces.length
        ? cfg.interfaces
        : DEFAULT_INHERITANCE_SKETCH_CFG.interfaces;
      const installedMap = Object.assign({}, cfg.installedMap || {});
      interfaces.forEach(ifc => {
        if (installedMap[ifc.id] === undefined) installedMap[ifc.id] = ifc.plugged !== false;
      });
      const pluggedIfcs = interfaces.filter(x => !!installedMap[x.id]);
      const activeIfcId = interfaces.some(x => x.id === cfg.activeIfc) ? cfg.activeIfc : interfaces[0].id;
      const actIfcObj = installedMap[activeIfcId]
        ? interfaces.find(x => x.id === activeIfcId)
        : (pluggedIfcs[0] || null);
      const activeExecKey = cfg.lastExecMethod || '';

      function methodInfo(m) {
        if (typeof m === 'string') return { label: m, key: m.split('(')[0].trim(), enabled: true, op: 'override_dispatch' };
        return {
          label: `${m.ret ? m.ret + ' ' : ''}${m.name}(${m.params || ''})`,
          key: m.name,
          enabled: m.enabled !== false,
          op: m.op || 'override_dispatch'
        };
      }

      // =========================================================================
      // MODE B: Double-Clicked Class Interior Space (Interfaces & API Behavior!)
      // =========================================================================
      if (drillClass) {
        const isBase = drillClass === baseName;
        const isDerivedA = drillClass === childNames[0];
        const accentHex = isBase ? 0x38bdf8 : (isDerivedA ? 0x34d399 : 0xf472b6);
        const accentCss = isBase ? '#38bdf8' : (isDerivedA ? '#34d399' : '#f472b6');

        const hdrInterior = makePlaque(13.2, 1.25, [
          `<<类内部空间>> class ${drillClass}${isBase ? '' : ` : public ${baseName}`}`,
          '左侧接口 ON/OFF 与外景同步 · 右侧展开已启用接口 API 行为动画 (点左上或右侧返回外景)'
        ], '#071426', accentCss, ['#fde047', '#bae6fd']);
        hdrInterior.position.set(0, 5.45, 0);
        g.add(hdrInterior);

        // Class Outer Frame Cage (subtle translucent boundary reminding we are inside this class)
        const roomEdge = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(16.6, 8.6, 6.2)),
          new THREE.LineBasicMaterial({ color: accentHex, transparent: true, opacity: 0.42 })
        );
        roomEdge.position.set(0, 0.25, -0.2);
        g.add(roomEdge);

        // Inherited Base State / Override Execution Chamber (top-left inside class)
        if (!isBase) {
          const ovBox = makeBox(6.8, 1.45, 2.2, 0x06302a, accentHex, 0.94, 0.30);
          ovBox.position.set(-4.1, 2.85, -0.2);
          const ovPq = makePlaque(6.5, 1.22, [
            `<<子类特化区>> ${drillClass}::execute() override`,
            `继承自父类 ${baseName} (多态虚槽 + 本类扩展成员)`
          ], '#06152b', accentCss, ['#fde047', '#ffffff']);
          ovPq.position.set(-4.1, 2.85, 0.94);
          g.add(ovBox, ovPq);
        }

        // Handle Pointer Register Box + Movable 3D Pointer Arrow
        const ptrBoxMat = new THREE.MeshStandardMaterial({ color: 0x0f2544, emissive: 0x0284c7, emissiveIntensity: 0.25 });
        const ptrBox = new THREE.Mesh(new THREE.BoxGeometry(3.5, 1.55, 1.4), ptrBoxMat);
        ptrBox.add(new THREE.LineSegments(new THREE.EdgesGeometry(ptrBox.geometry), new THREE.LineBasicMaterial({ color: 0x38bdf8 })));
        ptrBox.position.set(-5.7, 0.45, 0.35);
        const ptrPq = makePlaque(3.3, 1.32, [
          '成员指针: base_handle_',
          '0x7F0A_8000 (Base Resource)',
          isBase ? '父类原生生命周期句柄' : `继承自 ${baseName}`
        ], '#07152c', '#38bdf8', ['#7dd3fc', '#fde047', '#cbd5e1']);
        ptrPq.position.set(-5.7, 0.45, 1.08);
        g.add(ptrBox, ptrPq);

        // Actual 3D Pointer Arrow Assembly (points to Linux Heap Slab or retracts to nullptr)
        const ptrArrowGrp = new THREE.Group();
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.35, 10), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
        shaft.rotation.z = -Math.PI / 2;
        shaft.position.x = -0.68;
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.50, 12), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
        tip.rotation.z = -Math.PI / 2;
        tip.position.x = 0.20;
        ptrArrowGrp.add(shaft, tip);
        const restPtrX = -3.45;
        ptrArrowGrp.position.set(restPtrX, 0.45, 0.35);
        g.add(ptrArrowGrp);

        // Contiguous Heap / Slot Memory Slab (horizontal stacked blocks, like DataSource interior)
        const memSlab = makeBox(6.4, 0.52, 2.2, 0x0a1c36, 0x38bdf8, 0.94, 0.22);
        memSlab.position.set(-3.2, -2.05, 0.25);
        const memHdr = makePlaque(6.2, 0.44, ['连续内存/资源槽 [BASE: 0x7F0A_8000 .. +60.0 MB]'], '#051121', '#38bdf8', ['#fde047']);
        memHdr.position.set(-3.2, -2.05, 1.38);
        g.add(memSlab, memHdr);

        const slotBricks = [];
        for (let s = 0; s < 5; s++) {
          const sx = -5.4 + s * 1.1;
          const bMat = new THREE.MeshStandardMaterial({ color: s === 0 ? 0x0ea5e9 : 0x1e3a5f, emissive: s === 0 ? 0x0284c7 : 0x000000, emissiveIntensity: s === 0 ? 0.45 : 0 });
          const brick = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.64, 1.35), bMat);
          brick.add(new THREE.LineSegments(new THREE.EdgesGeometry(brick.geometry), new THREE.LineBasicMaterial({ color: 0x7dd3fc })));
          brick.position.set(sx, -1.42, 0.25);
          g.add(brick);
          slotBricks.push({ mesh: brick, mat: bMat, baseY: -1.42, x: sx });
        }

        // Bright Coral-Red Seek Jump Cursor above center-right slots (clear of ptrBox)
        const seekCursor = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.56, 12), new THREE.MeshBasicMaterial({ color: 0xf43f5e }));
        seekCursor.rotation.x = Math.PI;
        seekCursor.position.set(slotBricks[2].x, -0.58, 0.72);
        g.add(seekCursor);

        // Right-side 3D Mounted Interfaces & Behaviors Board (synchronized with Left ON/OFF!)
        const rightBoard = makeCanvasMesh(7.6, 7.6, 920, (ctx, cw, ch) => {
          ctx.fillStyle = '#061326'; ctx.fillRect(0, 0, cw, ch);
          ctx.strokeStyle = '#34d399'; ctx.lineWidth = 7; ctx.strokeRect(4, 4, cw - 8, ch - 8);
          ctx.fillStyle = '#064e3b'; ctx.fillRect(8, 8, cw - 16, 82);
          ctx.fillStyle = '#fef08a'; ctx.font = '800 30px "Noto Sans CJK SC", monospace'; ctx.textBaseline = 'middle';
          ctx.fillText(`类内已挂载接口与 API (${drillClass})`, 24, 34, cw - 48);
          const inhNames = pluggedIfcs.map(x => `public ${x.id}`).join(', ') || '(当前接口全部 OFF)';
          ctx.fillStyle = '#a7f3d0'; ctx.font = '700 18px monospace';
          ctx.fillText(`ON: ${inhNames}`, 24, 67, cw - 48);

          let totalUnits = 0;
          interfaces.forEach(ifc => { totalUnits += 1.2 + Math.max(1, (ifc.methods || []).length); });
          const availH = ch - 114;
          const unitH = Math.min(44, Math.max(22, availH / Math.max(4, totalUnits)));
          const fSz = unitH < 27 ? 16 : (unitH < 35 ? 19 : 21);
          let ry = 102;
          interfaces.forEach(ifc => {
            const isInst = !!installedMap[ifc.id];
            const mList = (ifc.methods || []).map(methodInfo);
            const hdrH = Math.max(30, unitH * 1.0);
            const blockH = hdrH + mList.length * (unitH * 0.90) + 8;
            ctx.fillStyle = isInst ? 'rgba(6, 78, 59, 0.55)' : 'rgba(15, 23, 42, 0.85)';
            ctx.fillRect(18, ry, cw - 36, blockH);
            ctx.strokeStyle = isInst ? (ifc.colorCss || '#34d399') : '#475569';
            ctx.lineWidth = isInst ? 3 : 2;
            ctx.strokeRect(18, ry, cw - 36, blockH);

            ctx.fillStyle = isInst ? (ifc.colorCss || '#34d399') : '#94a3b8';
            ctx.font = `800 ${fSz + 1}px monospace`;
            ctx.fillText(`${isInst ? '[ON · 已挂载]' : '[OFF · 已关闭]'} ${ifc.id}`, 30, ry + hdrH * 0.52, cw - 60);

            mList.forEach((md, mi) => {
              const fk = `${ifc.id}::${md.key}`;
              const isHit = activeExecKey && fk === activeExecKey;
              const mAct = isInst && md.enabled;
              const ly = ry + hdrH + mi * (unitH * 0.90) + unitH * 0.42;
              if (isHit) {
                ctx.fillStyle = 'rgba(250, 204, 21, 0.28)';
                ctx.fillRect(24, ly - unitH * 0.40, cw - 48, unitH * 0.80);
              }
              ctx.fillStyle = isHit ? '#fde047' : (mAct ? '#ffffff' : '#64748b');
              ctx.font = (mAct || isHit) ? `700 ${fSz}px monospace` : `${fSz - 1}px monospace`;
              const tag = !isInst ? '   ' : (md.enabled ? (isHit ? '★ ' : '-> ') : '[拔] ');
              ctx.fillText(`${tag}${md.label}`, 38, ly, cw - 74);
            });
            ry += blockH + 8;
          });
        });
        rightBoard.position.set(4.1, 0.2, 0.25);
        g.add(rightBoard);

        const execOrb = new THREE.Mesh(
          new THREE.SphereGeometry(0.22, 16, 16),
          new THREE.MeshBasicMaterial({ color: 0xfde047 })
        );
        execOrb.visible = false;
        g.add(execOrb);

        let iAnim = { active: false, t: 0, op: 'shoot_pointer' };
        g.userData._triggerInteriorAnim = (ifcId, methodKey, op, argVal, pinIdx) => {
          iAnim = { active: true, t: 0, op: op || 'override_dispatch' };
          execOrb.visible = true;
        };
        g.userData._onTick = (dt) => {
          if (!iAnim.active) return;
          iAnim.t = Math.min(1.0, iAnim.t + dt * 1.15);
          const u = iAnim.t;
          if (iAnim.op === 'shoot_pointer') {
            ptrArrowGrp.position.x = restPtrX + Math.sin(u * Math.PI * 0.5) * 1.35;
            ptrArrowGrp.position.y = 0.45 - Math.sin(u * Math.PI * 0.5) * 1.25;
            execOrb.position.set(-5.7 + u * 2.5, 0.45 - u * 1.65, 0.5);
          } else if (iAnim.op === 'retract_pointer') {
            ptrArrowGrp.position.x = restPtrX - u * 0.55;
            ptrArrowGrp.position.y = 0.45;
            execOrb.position.set(-2.5 - u * 3.2, -1.2 + u * 1.65, 0.5);
          } else if (iAnim.op === 'seek_jump') {
            const tx = slotBricks[2].x + u * (slotBricks[4].x - slotBricks[2].x);
            const jumpY = -0.58 + Math.sin(u * Math.PI) * 1.45;
            seekCursor.position.set(tx, jumpY, 0.72);
            execOrb.position.set(tx, jumpY, 0.78);
            slotBricks[4].mat.emissiveIntensity = Math.sin(u * Math.PI) * 0.9;
          } else if (iAnim.op === 'override_dispatch' || iAnim.op === 'fetch_packet') {
            execOrb.position.set(2.2 - u * 6.3, 0.4 + (isBase ? 0 : u * 2.45), 0.7);
            slotBricks.forEach((sb, bi) => {
              sb.mesh.position.y = sb.baseY + Math.max(0, Math.sin(u * Math.PI * 2 - bi * 0.6)) * 0.24;
            });
          } else {
            execOrb.position.set(2.6, 0.2 + Math.sin(u * Math.PI) * 1.2, 0.9);
          }
          if (u >= 1.0) {
            iAnim.active = false;
            execOrb.visible = false;
            slotBricks.forEach((sb, bi) => {
              sb.mesh.position.y = sb.baseY;
              sb.mat.emissiveIntensity = bi === 0 ? 0.45 : 0;
            });
          }
        };

        lbl(addL, { _worldPos: new THREE.Vector3(0, 6.45, 0.2) }, `类内部空间 (${drillClass}) · 指针 / 内存块 / 接口 API 行为演示`, accentHex);
        return g;
      }

      // =========================================================================
      // MODE A: Clean Outer Inheritance Diagram (Parent/Child sketches + Nut)
      // =========================================================================
      const showChild = stage !== 'parent';
      const showIfc = stage === 'full' || stage === 'interface';

      function makeSketchRoofDecal(imgUrl, roleTitle, roleSub, decalW, decalD, borderCss) {
        const cv = document.createElement('canvas');
        cv.width = 512;
        cv.height = Math.round(512 * (decalD / decalW));
        const ctx = cv.getContext('2d');
        const W = cv.width, H = cv.height;

        const paint = (loadedImg) => {
          ctx.clearRect(0, 0, W, H);
          ctx.fillStyle = '#edf2f7';
          ctx.fillRect(4, 4, W - 8, H - 8);
          ctx.strokeStyle = borderCss || '#38bdf8';
          ctx.lineWidth = 8;
          ctx.strokeRect(6, 6, W - 12, H - 12);
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 3;
          ctx.strokeRect(14, 14, W - 28, H - 28);

          const capH = 74;
          const imgBoxH = H - capH - 24;
          const imgBoxW = Math.min(W - 44, imgBoxH);
          const ix = (W - imgBoxW) * 0.5;
          const iy = 18;
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(ix, iy, imgBoxW, imgBoxH);
          if (loadedImg) {
            ctx.drawImage(loadedImg, ix + 4, iy + 4, imgBoxW - 8, imgBoxH - 8);
          } else {
            ctx.fillStyle = '#1e293b';
            ctx.font = 'bold 26px ui-monospace, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(roleTitle, W * 0.5, iy + imgBoxH * 0.5);
          }
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 3;
          ctx.strokeRect(ix, iy, imgBoxW, imgBoxH);

          ctx.fillStyle = '#0f172a';
          ctx.fillRect(18, H - capH, W - 36, capH - 16);
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#f8fafc';
          ctx.font = 'bold 23px "Noto Sans CJK SC", ui-monospace, monospace';
          ctx.fillText(roleTitle, W * 0.5, H - capH + 19, W - 52);
          ctx.fillStyle = borderCss || '#cbd5e1';
          ctx.font = 'bold 15px "Noto Sans CJK SC", ui-monospace, monospace';
          ctx.fillText(roleSub, W * 0.5, H - capH + 43, W - 52);
        };

        const cached = SKETCH_IMG_CACHE[imgUrl];
        paint(cached || null);
        const tex = new THREE.CanvasTexture(cv);
        tex.encoding = THREE.sRGBEncoding;
        tex.minFilter = THREE.LinearFilter;
        tex.anisotropy = 4;

        if (!cached) {
          loadCachedSketch(imgUrl, im => {
            paint(im);
            tex.needsUpdate = true;
            if (typeof cfg._onSketchReady === 'function') cfg._onSketchReady();
          });
        }

        const mesh = new THREE.Mesh(
          new THREE.PlaneGeometry(decalW, decalD),
          new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })
        );
        mesh.rotation.x = -Math.PI / 2;
        return mesh;
      }

      // Clean centered Stage Header Banner
      const nutLabelName = actIfcObj ? actIfcObj.id : '未启用接口(OFF)';
      const stageTitles = {
        full: ['0. 全貌 (Full Overview): 父类底盘 × 派生子类 × 接口螺母', '双击 父类/子类 钻入类内部展开接口行为动画 · 左侧控制接口 ON/OFF'],
        parent: [`1. 仅父类 (Base Class): ${baseName} 基座`, '只展示顶面印有长辈父亲黑白素描的共享父类底盘（双击可进入类内部）'],
        child: [`2. +子类 (Derived Class): ${childNames.join(' / ')}`, '从父类升起 6 根金色导柱，装载顶面印有儿子黑白素描的子类（双击可进入类内部）'],
        interface: [`3. +接口 (Interface): ${nutLabelName} 螺母拧入`, '独立接口克隆体飞入右翼卡槽，落位拧紧后箭头自动消隐']
      };
      const stTxt = stageTitles[stage] || stageTitles.full;
      const hdrBar = makePlaque(12.2, 1.25, stTxt, '#071426', '#38bdf8', ['#fde047', '#bae6fd']);
      hdrBar.position.set(0, 5.2, 0);
      g.add(hdrBar);

      // 1. Base Class Chassis (Father) + B&W Father Sketch Stamp (tagged _drillClass)
      const baseW = 11.2, baseH = 1.12, baseD = 5.6;
      const baseBox = makeBox(baseW, baseH, baseD, 0x0a2140, 0x38bdf8, 0.96, 0.30);
      baseBox.position.set(0, -1.9, 0.65);
      const inhListStr = pluggedIfcs.map(x => `public ${x.id}`).join(', ');
      const baseDecl = inhListStr
        ? `<<Base 父类底盘>> ${baseName} : public ${baseIfcName}, ${inhListStr}`
        : `<<Base 父类底盘>> ${baseName} : public ${baseIfcName}`;
      const baseFront = makePlaque(baseW - 0.3, baseH - 0.14, [
        baseDecl,
        '遗传成员: base_state_ | base_handle_ | virtual execute() = 0 [双击进入类内部]'
      ], '#06152b', '#38bdf8', ['#ffffff', '#bae6fd']);
      baseFront.position.set(0, -1.9, 0.65 + baseD * 0.5 + 0.02);

      const fatherRoof = makeSketchRoofDecal(
        cfg.fatherImgUrl,
        `父类 · 父亲 (${baseName})`,
        '黑白素描头像 · 基类共享基因起点',
        3.3, 2.3, '#38bdf8'
      );
      fatherRoof.position.set(0, -1.9 + baseH * 0.5 + 0.018, 2.22);
      [baseBox, baseFront, fatherRoof].forEach(o => { o.userData._drillClass = baseName; });
      g.add(baseBox, baseFront, fatherRoof);

      // 2. Derived Children (Son) + Vertical Guide Rods (each tagged _drillClass)
      let animT = 0;
      const childColors = [
        { fill: 0x06302a, edge: 0x34d399, css: '#34d399', hdr: '<<Derived 子类 A 上装>>', sub: 'override execute() [双击进入内部]' },
        { fill: 0x2c0b24, edge: 0xf472b6, css: '#f472b6', hdr: '<<Derived 子类 B 上装>>', sub: 'override execute() [双击进入内部]' }
      ];
      const liftY = showChild ? (exploded ? 1.35 : -0.45) : -0.45;

      if (showChild) {
        const rodH = Math.max(0.25, liftY + 0.92);
        [-2.95, 2.95].forEach((cx, ci) => {
          const st = childColors[ci % 2];
          [-1.25, 0, 1.25].forEach((dx, ri) => {
            const rCol = ri === 1 ? 0xfde047 : 0x38bdf8;
            const rod = new THREE.Mesh(
              new THREE.CylinderGeometry(0.08, 0.08, rodH, 12),
              new THREE.MeshStandardMaterial({ color: rCol, emissive: rCol, emissiveIntensity: 0.65 })
            );
            rod.position.set(cx + dx, -1.34 + rodH * 0.5, -0.75);
            const ring = new THREE.Mesh(
              new THREE.TorusGeometry(0.18, 0.045, 8, 20),
              new THREE.MeshBasicMaterial({ color: rCol })
            );
            ring.rotation.x = Math.PI / 2;
            ring.position.set(cx + dx, -1.32, -0.75);
            g.add(rod, ring);
          });

          const cBox = makeBox(4.5, 1.7, 2.6, st.fill, st.edge, 0.96, 0.28);
          cBox.position.set(cx, liftY, -0.75);
          const cName = childNames[ci] || `DerivedClass_${ci === 0 ? 'A' : 'B'}`;
          const cFront = makePlaque(4.25, 1.50, [
            st.hdr,
            cName,
            `承接父类 ${baseName} 底盘成员`,
            st.sub
          ], '#061322', st.css, [st.css, '#ffffff', '#cbd5e1', '#fde047']);
          cFront.position.set(cx, liftY, -0.75 + 1.32);

          const sonRoof = makeSketchRoofDecal(
            cfg.sonImgUrl,
            `子类 · 儿子 ${ci === 0 ? 'A' : 'B'} (${cName})`,
            '继承父特征 · 黑白素描顶面印章',
            2.7, 2.25, st.css
          );
          sonRoof.position.set(cx, liftY + 0.87, -0.75);
          [cBox, cFront, sonRoof].forEach(o => { o.userData._drillClass = cName; });
          g.add(cBox, cFront, sonRoof);
        });

        if (exploded) {
          const ov = makePlaque(5.0, 0.66, ['金色导柱 = 继承父类属性 + virtual override 插槽'], '#171103', '#fde047', ['#fde047']);
          ov.position.set(0, -0.35, 0.72);
          g.add(ov);
        }
      }

      // 3. Interface Hex-Nut Plug on Right Wing Socket (synced cleanly with Left ON/OFF state)
      const sockX = 3.95, sockY = -1.28, sockZ = 2.22;
      const nutEnabled = showIfc && !!actIfcObj;
      const sockRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.86, 0.09, 8, 24),
        new THREE.MeshBasicMaterial({ color: nutEnabled ? 0xfde047 : 0x475569 })
      );
      sockRing.rotation.x = Math.PI / 2;
      sockRing.position.set(sockX, sockY, sockZ);
      g.add(sockRing);

      if (nutEnabled) {
        const nutGrp = new THREE.Group();
        const hex = new THREE.Mesh(
          new THREE.CylinderGeometry(0.68, 0.68, 0.36, 6),
          new THREE.MeshStandardMaterial({ color: actIfcObj.colorHex || 0x34d399, emissive: 0x059669, emissiveIntensity: 0.42, metalness: 0.5, roughness: 0.25 })
        );
        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(0.28, 0.28, 0.40, 12),
          new THREE.MeshStandardMaterial({ color: 0xfde047, metalness: 0.65, roughness: 0.2 })
        );
        nutGrp.add(hex, cap);
        for (let p = -1; p <= 1; p++) {
          const pin = new THREE.Mesh(
            new THREE.CylinderGeometry(0.07, 0.07, 0.48, 8),
            new THREE.MeshStandardMaterial({ color: 0xfde047 })
          );
          pin.position.set(p * 0.34, -0.34, 0);
          nutGrp.add(pin);
        }
        const ifcPq = makePlaque(3.4, 0.72, [`接口螺母: ${actIfcObj.id}`], '#032620', actIfcObj.colorCss || '#34d399', ['#fde047']);
        ifcPq.position.set(0, 0.72, 0.1);
        nutGrp.add(ifcPq);
        nutGrp.position.set(sockX, sockY + 0.42, sockZ);
        g.add(nutGrp);

        // Zero dangling arrival arrow in 'full'; transient arrow in 'interface' vanishes once animT >= 0.85
        if (stage === 'interface') {
          const curvePts = [
            new THREE.Vector3(6.6, 2.75, sockZ),
            new THREE.Vector3(5.3, 2.25, sockZ + 0.2),
            new THREE.Vector3(sockX, sockY + 1.85, sockZ)
          ];
          const flyArcPipe = makeCurvePipe(curvePts, 0xfde047, 0.055);
          const flyCurve = new THREE.CatmullRomCurve3(curvePts);
          nutGrp.position.copy(flyCurve.getPoint(0));
          g.add(flyArcPipe);

          let doneArrived = false;
          g.userData._replayInterface = () => {
            animT = 0;
            doneArrived = false;
            flyArcPipe.visible = true;
            nutGrp.position.copy(flyCurve.getPoint(0));
          };
          g.userData._onTick = (dt) => {
            if (doneArrived) return;
            animT = Math.min(1.0, animT + dt * 0.48);
            if (animT < 0.50) {
              flyArcPipe.visible = true;
              nutGrp.position.copy(flyCurve.getPoint(animT / 0.50));
              hex.rotation.y = 0;
            } else {
              const st = (animT - 0.50) / 0.50;
              nutGrp.position.set(sockX, sockY + 1.85 - st * 1.43, sockZ);
              hex.rotation.y = st * Math.PI * 6;
              flyArcPipe.visible = animT < 0.85;
            }
            if (animT >= 1.0) {
              doneArrived = true;
              flyArcPipe.visible = false;
            }
          };
        }
      }

      lbl(addL, { _worldPos: new THREE.Vector3(0, 6.2, 0.2) }, '父类/子类顶面素描关系图 (双击类进入内部展开接口行为)', 0x38bdf8);
      return g;
    }
  };

  const INLINE_SKETCH_ALIASES = {
    './packages/components/doc/assets/father_sketch.jpg': "data:image/jpeg;base64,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",
    './packages/components/doc/assets/son_sketch.jpg': "data:image/jpeg;base64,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"
  };
  const SKETCH_IMG_CACHE = {};
  const SKETCH_LOAD_WAITERS = {};
  function loadCachedSketch(url, cb) {
    const resolved = INLINE_SKETCH_ALIASES[url] || url;
    if (SKETCH_IMG_CACHE[url]) { if (cb) cb(SKETCH_IMG_CACHE[url]); return; }
    if (SKETCH_IMG_CACHE[resolved]) { SKETCH_IMG_CACHE[url] = SKETCH_IMG_CACHE[resolved]; if (cb) cb(SKETCH_IMG_CACHE[url]); return; }
    if (!SKETCH_LOAD_WAITERS[url]) {
      SKETCH_LOAD_WAITERS[url] = [];
      const im = new Image();
      if (!resolved.startsWith('data:') && typeof location !== 'undefined' && location.protocol !== 'file:') {
        im.crossOrigin = 'anonymous';
      }
      im.onload = () => {
        SKETCH_IMG_CACHE[url] = im;
        SKETCH_IMG_CACHE[resolved] = im;
        const cbs = SKETCH_LOAD_WAITERS[url].splice(0);
        cbs.forEach(fn => { try { fn(im); } catch (_) {} });
      };
      im.src = resolved;
    }
    if (cb) SKETCH_LOAD_WAITERS[url].push(cb);
  }
  loadCachedSketch('./packages/components/doc/assets/father_sketch.jpg');
  loadCachedSketch('./packages/components/doc/assets/son_sketch.jpg');

  const DEFAULT_INHERITANCE_SKETCH_CFG = {
    stage: 'full',
    exploded: true,
    drillClass: null,
    baseName: 'BaseClass',
    baseIfcName: 'IBaseInterface',
    childrenNames: ['DerivedClass_A', 'DerivedClass_B'],
    activeIfc: 'IExtensionApiA',
    lastExecMethod: '',
    installedMap: {
      IExtensionApiA: true,
      IExtensionApiB: false
    },
    interfaces: [
      {
        id: 'IExtensionApiA',
        colorHex: 0x34d399,
        colorCss: '#34d399',
        methods: [
          {
            id: 'open', name: 'open', ret: 'bool', params: 'mode', enabled: true, op: 'shoot_pointer', argDefault: 'READ_ONLY',
            cppSnippet: 'bool BaseClass::open(int mode) {\n  handle_ = acquireBaseResource(mode);\n  return handle_ != nullptr; // 左翼指针锚点就绪\n}'
          },
          {
            id: 'execute', name: 'execute', ret: 'int', params: 'task', enabled: true, op: 'override_dispatch', argDefault: 'TASK_01',
            cppSnippet: 'int DerivedClass_A::execute(Task& t) override {\n  // 接口脉冲经金色导柱垂直分派至子类 override!\n  return dispatchImpl(t);\n}'
          },
          {
            id: 'seek', name: 'seek', ret: 'bool', params: 'offset', enabled: true, op: 'seek_jump', argDefault: '64',
            cppSnippet: 'return seekToOffset(offset); // 跳游标定位至目标偏移'
          },
          {
            id: 'close', name: 'close', ret: 'void', params: '', enabled: true, op: 'retract_pointer', argDefault: '',
            cppSnippet: 'handle_ = nullptr; // 句柄归零收回并解锁资源'
          }
        ]
      },
      {
        id: 'IExtensionApiB',
        colorHex: 0x38bdf8,
        colorCss: '#38bdf8',
        methods: [
          {
            id: 'readPayload', name: 'readPayload', ret: 'void*', params: '', enabled: true, op: 'fetch_packet', argDefault: '',
            cppSnippet: 'return nextChunk(); // 从接口针脚连续泵入子类流水线'
          },
          {
            id: 'getStatus', name: 'getStatus', ret: 'int', params: '', enabled: true, op: 'pulse_pin', argDefault: '',
            cppSnippet: 'return state_.load(); // 原地针脚状态脉冲校验'
          },
          {
            id: 'flush', name: 'flush', ret: 'void', params: '', enabled: true, op: 'retract_pointer', argDefault: '',
            cppSnippet: 'resetBuffers(); // 清空队列并回收状态游标'
          }
        ]
      }
    ],
    fatherImgUrl: './packages/components/doc/assets/father_sketch.jpg',
    sonImgUrl: './packages/components/doc/assets/son_sketch.jpg'
  };

  const DEFAULT_INTERFACE_NUT_CFG = {
    targetClassName: 'DataSource (接收方类)',
    activeIfc: 'IEncodedPacketSource',
    lastExecMethod: '',
    installedMap: {
      IDataSourceNavigator: true,
      IEncodedPacketSource: true,
      IRawFrameSource: false
    },
    interfaces: [
      {
        id: 'IDataSourceNavigator',
        colorHex: 0x38bdf8,
        colorCss: '#38bdf8',
        methods: [
          {
            id: 'open', name: 'open', ret: 'bool', params: 'path', enabled: true, op: 'shoot_pointer', argDefault: '/data/demo.mp4',
            cppSnippet: 'AVFormatContext* format_ctx_ = nullptr;\nif (avformat_open_input(&format_ctx_, path.c_str(), nullptr, nullptr) == 0) { /* mmap pointer -> 0x7F0A_8000 */ }'
          },
          {
            id: 'close', name: 'close', ret: 'void', params: '', enabled: true, op: 'retract_pointer', argDefault: '',
            cppSnippet: 'if (format_ctx_) { avformat_close_input(&format_ctx_); format_ctx_ = nullptr; } // 指针回缩归零'
          },
          {
            id: 'seek', name: 'seek', ret: 'bool', params: 'idx', enabled: true, op: 'seek_jump', argDefault: '5',
            cppSnippet: 'av_seek_frame(format_ctx_, video_stream_idx_, target_pts, AVSEEK_FLAG_BACKWARD); // 游标跳帧'
          },
          {
            id: 'getTotalFrames', name: 'getTotalFrames', ret: 'size_t', params: '', enabled: true, op: 'pulse_pin', argDefault: '',
            cppSnippet: 'return static_cast<size_t>(format_ctx_->streams[video_stream_idx_]->nb_frames);'
          }
        ]
      },
      {
        id: 'IEncodedPacketSource',
        colorHex: 0x34d399,
        colorCss: '#34d399',
        methods: [
          {
            id: 'acquireEncodedPacket', name: 'acquireEncodedPacket', ret: 'AVPacket*', params: '', enabled: true, op: 'fetch_packet', argDefault: '',
            cppSnippet: 'AVPacket* pkt = packet_pool_.acquire();\nav_read_frame(format_ctx_, pkt);\nreturn pkt; // 零拷贝环形槽出队'
          },
          {
            id: 'getCodecParameters', name: 'getCodecParameters', ret: 'AVCodecParameters*', params: '', enabled: true, op: 'pulse_pin', argDefault: '',
            cppSnippet: 'return format_ctx_->streams[video_stream_idx_]->codecpar;'
          },
          {
            id: 'getPacketRateFps', name: 'getPacketRateFps', ret: 'double', params: '', enabled: true, op: 'pulse_pin', argDefault: '',
            cppSnippet: 'return av_q2d(format_ctx_->streams[video_stream_idx_]->avg_frame_rate);'
          }
        ]
      },
      {
        id: 'IRawFrameSource',
        colorHex: 0xf472b6,
        colorCss: '#f472b6',
        methods: [
          {
            id: 'readRawFrame', name: 'readRawFrame', ret: 'bool', params: 'AVFrame*', enabled: true, op: 'fetch_packet', argDefault: 'frame_0',
            cppSnippet: 'return avcodec_receive_frame(codec_ctx_, out_frame) == 0; // YUV/RGB 裸帧直出'
          },
          {
            id: 'getPixelFormat', name: 'getPixelFormat', ret: 'AVPixelFormat', params: '', enabled: true, op: 'pulse_pin', argDefault: '',
            cppSnippet: 'return codec_ctx_->pix_fmt; // e.g. AV_PIX_FMT_NV12'
          },
          {
            id: 'getRawBufferStride', name: 'getRawBufferStride', ret: 'int', params: '', enabled: true, op: 'pulse_pin', argDefault: '',
            cppSnippet: 'return FFALIGN(codec_ctx_->width, 32);'
          }
        ]
      }
    ]
  };

  BUILDERS.T17_ConstraintFoldTemplate = BUILDERS.T17_ConfigPriorityCascade;

  const CATALOG = [
    { id: 'T01', group: 'exec', badge: '模板 T01 · 时序调用树+源码同步', name: 'CallTreeTemplate<FnFrame, BeatWatch>', zh: '函数时序调用树 + 节拍步进与变量实值同步（集成原T26能力）', builder: 'T01_CallTree', what: '同级对齐、子调用右缩进、弧线返回流向；本身即基于时间序（t=0..N），现已直接集成代码行高亮与实时变量监视 HUD（无需另造重复轮子）。', when: '传入：{ headerLabel, activeStep, steps[{ lbl, depth, codeLine, vars }], arcs[] }。', src: 'prefab_builders_kit.js :: buildCanonicalChronoCallTree3D + T01 BeatWatch' },
    { id: 'T02', group: 'exec', badge: '模板 T02 · 1列表格状态机', name: 'StateMachineTemplate<StateEnum, Evt>', zh: '1列多行状态机表架模板（可实时编辑）', builder: 'T02_StateMachine', what: '1列多行状态表+外置迁移标牌。', when: '传入：{ states[], transitions[], activeId }。', src: 'model_library_builders.js :: T02_StateMachine' },
    { id: 'T03', group: 'exec', badge: '模板 T03 · A4页线程', name: 'ThreadTemplate<LoopBody, Props>', zh: '单/多线程 A4 页模板（默认单线程·可增删）', builder: 'T03_ThreadTemplate', what: '默认单线程A4页+共有属性栏+闭合循环体（亦被 T20 多进程资源+IPC 模型直接复用）。', when: '传入：{ layout, threads[] }。', src: 'model_library_builders.js :: _buildThreadA4Sheet + T03' },

    { id: 'T04', group: 'container', badge: '模板 T04 · 参数化链表', name: 'LinkedListTemplate<NodeT, Mode>', zh: '可切单向/双向/循环三段式链表模板', builder: 'T04_LinkedListTemplate', what: '支持动态传入节点列表、`singly/doubly/circular` 模式与 `kref` 徽标。', when: '传入：{ headLabel, mode, nodes[] }。', src: 'model_library_builders.js :: T04_LinkedListTemplate' },
    { id: 'T05', group: 'container', badge: '模板 T05 · 参数化1列数组', name: 'FixedArrayTemplate<ElemT, N>', zh: '一列多行堆栈数组模板（支持省略折叠）', builder: 'T05_FixedArrayTemplate', what: '支持自定义总标题、任意槽位数组与高亮/空洞/省略符状态。', when: '传入：{ title, slots[] }。', src: 'model_library_builders.js :: T05_FixedArrayTemplate' },
    { id: 'T06', group: 'container', badge: '模板 T06 · 参数化哈希表', name: 'HashTableTemplate<KeyT, ValT>', zh: 'CSDN 同款可参数化拉链哈希表模板', builder: 'T06_HashTableTemplate', what: '支持自定义哈希公式、任意桶与碰撞链表长度。', when: '传入：{ hashExpr, tableTitle, buckets[] }。', src: 'model_library_builders.js :: T06_HashTableTemplate' },
    { id: 'T07', group: 'container', badge: '模板 T07 · 参数化标准树', name: 'TreeTemplate<NodeT>', zh: 'Tab-1 同款缩进层级树模板（支持动态节点）', builder: 'T07_TreeTemplate', what: '现已透传任意 `nodes[]` 深度层级树。', when: '传入：{ headerLabel, nodes[], arcs[] }。', src: 'prefab_builders_kit.js :: buildCanonicalChronoCallTree3D' },
    { id: 'T08', group: 'container', badge: '模板 T08 · 参数化环形队列', name: 'RingBufferTemplate<SlotT, Cap>', zh: '可调容量与 Head/Tail 指针环形缓冲模板', builder: 'T08_RingBufferTemplate', what: '居中零飘移，现支持动态配置 `capacity`、`headIdx`、`tailIdx`。', when: '传入：{ capacity, headIdx, tailIdx }。', src: 'model_library_builders.js :: T08_RingBufferTemplate' },
    { id: 'T09', group: 'container', badge: '模板 T09 · 等高连续vs灰空', name: 'MemoryRegionTemplate<UnitT, Layout>', zh: '等高连续绿块 vs 空洞灰框（全轨可编辑）', builder: 'T09_MemoryRegionTemplate', what: '上下双轨严格等高，支持编辑连续分段与下轨离散页比特模式。', when: '传入：{ segments[], scatterPages[] }。', src: 'model_library_builders.js :: T09_MemoryRegionTemplate' },

    { id: 'T10', group: 'type', badge: '模板 T10 · 参数化Tab5结构体', name: 'StructSchemaTemplate<TypeT>', zh: 'Tab 5 同款两列成员卡 + 动态 N 级下钻塔', builder: 'T10_StructSchemaTemplate', what: '支持传入任意结构体数组 `structs[]` 动态生成下钻塔群。', when: '传入：{ structs[] }。', src: 'tab5_structs_3d.js' },
    { id: 'T13', group: 'type', badge: '模板 T13 · 32/64寄存器位域表', name: 'BitfieldLayoutTemplate<WordW, Bits>', zh: '硬件寄存器位域刻度 + Reserved + Bit 对照表', builder: 'T13_BitfieldLayoutTemplate', what: '上方精确比特刻度，中间 Reserved 斜纹，下方 4 列语义对照表（已淘汰无明确场景的旧 T11/T12）。', when: '传入：{ wordBits(32|64), regName, fields[] }。', src: 'model_library_builders.js :: T13_BitfieldLayoutTemplate' },
    { id: 'T14', group: 'type', badge: '模板 T14 · 参数化编译树', name: 'BuildDependencyGraph<Target, Srcs>', zh: 'Tab 6 同款 Makefile/Kbuild 源码血统树模板', builder: 'T14_BuildDependencyGraph', what: '支持传入真实源码文件名、编译状态与出处标签（原生/改/增/灰）。', when: '传入：{ dirTitle, files[], archiveTitle, targetTitle }。', src: 'tab6_makefile_tree_3d.js' },

    { id: 'T16', group: 'arch', badge: '模板 T16 · 参数化Shell终端', name: 'OsShellTreeTemplate<FsRoot, DiffState>', zh: 'DMA-Heap 同款可交互文件系统 Diff 终端', builder: 'T16_OsShellTreeTemplate', what: '支持传任意 `/dev` · `/sys` · `/proc` 增删改路径矩阵。', when: '传入：{ title, dev[], sys[], proc[] }。', src: 'prefab_builders_kit.js :: mountKernelTreeShell' },
    { id: 'T17', group: 'arch', badge: '模板 T17 · 参数化配置优先级', name: 'ConfigPriorityCascade<Layers, Struct>', zh: '多层配置优先级覆盖 → 最终生效结构体面板', builder: 'T17_ConfigPriorityCascade', what: '支持传任意覆盖层（Default/DTS/YAML/CLI）到最终生效键值表。', when: '传入：{ layers[], resolved[] }。', src: 'model_library_builders.js :: T17_ConfigPriorityCascade' },
    { id: 'T18', group: 'arch', badge: '模板 T18 · 参数化契约Diff', name: 'SpecVsWiringDiffTemplate<Spec, Actual>', zh: '架构设计预期 × 源码真实实现逐行 Diff 审计', builder: 'T18_SpecVsWiringDiffTemplate', what: '支持注入真实审计数行，标出一致 / 漏实现 / 空桩。', when: '传入：{ rows[{ spec, act, status }] }。', src: 'model_library_builders.js :: T18_SpecVsWiringDiffTemplate' },
    { id: 'T19', group: 'arch', badge: '模板 T19 · 跨特权墙流', name: 'PrivilegeBoundaryFlowTemplate<Walls, Cross>', zh: 'User态 ↔ Kernel态 ↔ HW 硬件物理域穿墙时序模板', builder: 'T19_PrivilegeBoundaryFlowTemplate', what: '覆盖 DMA-Heap/Viplite/Linux-MM 的特权隔离壁垒与跨界门户（ioctl / copy_from_user / MMIO / HardIRQ）。', when: '传入：{ zones[], crossings[] }。', src: 'model_library_builders.js :: T19_PrivilegeBoundaryFlowTemplate' },
    { id: 'T21', group: 'container', badge: '模板 T21 · Bitmap像素格+DDR实物', name: 'BitmapPoolAllocatorTemplate<PixelGrid, MemCol, DDR>', zh: '2D Pixel 网格(5×5可调) ↔ 1列内存(底=基址) ↔ CPU Cache & 实物 DDR DIMM', builder: 'T21_BitmapPoolAllocatorTemplate', what: '左上：2D Pixel 网格；右上：1列多行内存（最底为 Base）；底部：CPU SRAM Cache ↔ 8芯片实物 DDR4 DIMM。', when: '传入：{ gridRows, gridCols, baseAddr, bitmapBits[], allocStart, allocCount }。', src: 'model_library_builders.js :: T21_BitmapPoolAllocatorTemplate' },
    { id: 'T22', group: 'type', badge: '待定 T22 · 地址切片多级表', name: 'PageWalkIndexTemplate<BitSlice, 1ColTables>', zh: '多级页表 (PGD→PTE) / Linux XArray 位切片逐级寻址表 [待拍板留/裁]', builder: 'T22_RadixXArrayTemplate', what: '对应 Linux Sv48/Sv39 多级页表及 xa_load，采用位域切片 + 1列多行跳表。', when: '传入：{ keyHex, l0ActiveIdx, l1ActiveIdx, leafLabel }。', src: 'model_library_builders.js :: T22_RadixXArrayTemplate' },
    { id: 'T23', group: 'exec', badge: '模板 T23 · 可滑动窗流水线', name: 'PipelineSlidingWindowTemplate<Stage, Window, Bucket>', zh: '多阶段流水线 · 可动态左右滑动窗口框 · HRD 水位漏桶模板', builder: 'T23_PipelineSlidingWindowTemplate', what: '上排阶段流水线，左下可左右滑移的序列框滑窗，右下动态水位漏桶。', when: '传入：{ stages[], windowStart, windowSize, bucketFillRatio }。', src: 'model_library_builders.js :: T23_PipelineSlidingWindowTemplate' },
    { id: 'T25', group: 'arch', badge: '模板 T25 · 命令字扇出表', name: 'CommandDispatchFanoutTemplate<Opcode, Fn>', zh: 'switch(cmd) / ioctl N 路操作码扇出路由表模板', builder: 'T25_CommandDispatchFanoutTemplate', what: '覆盖 ioctl / 驱动命令多路分支分发与返回值高亮。', when: '传入：{ entryName, activeCmdIdx, cases[] }。', src: 'model_library_builders.js :: T25_CommandDispatchFanoutTemplate' },

    // ---- 本轮基于 components + vo 源码拆解重构的 8 大模块化积木审阅库 ----
    { id: 'T31', group: 'sdk_review', badge: '新增入库 T31 · 继承素描+双击内景', name: 'InheritanceSketchTemplate<BaseClass, DerivedClass, DrillInterior>', zh: '通用父类/子类素描关系图 + 左侧接口 ON/OFF + 双击进类内部展开 API', builder: 'T31_InheritanceSketchTemplate', what: '关系图外景维持干净纯粹（BaseClass 底盘长辈素描 + DerivedClass_A/B 儿子素描 + 右翼接口螺母，通用命名）；左侧栏展示接口 ON/OFF；双击任意 3D 类实体即可钻入该类内部空间展开已启用的接口 API 与指针/内存行为动画！', when: '传入：{ stage(full|parent|child|interface), exploded, drillClass(null|类), baseName, childrenNames[], installedMap, interfaces[] }。', src: 'model_library_builders.js :: T31_InheritanceSketchTemplate' },
    { id: 'T30', group: 'sdk_review', badge: '新增入库 T30 · 接口螺母', name: 'InterfaceContractTemplate<MoldShelf, HexNutPlug, Pins>', zh: '独立纯虚接口螺母接插件模型（货架母体 -> 克隆飞跃 -> 1080度拧紧 -> 方法解锁）', builder: 'T30_InterfaceNutPlugTemplate', what: '将 C++ 接口抽离为货架上的独立 3D 带针脚六角螺母接插件；具体类实现/装入接口时，克隆体沿轨迹飞向接收方底座并高速旋转拧紧，右侧面板即刻点亮并解锁对应成员函数！', when: '传入：{ targetClassName, activeIfc, installedMap, interfaces[] }。', src: 'model_library_builders.js :: T30 + oop_relations_3d_lib.js' },
    { id: 'T26', group: 'sdk_review', badge: '新增提取 T26 · DataSource', name: 'DataSourceTemplate<Inputs[], Adapter, UnifiedIFace>', zh: '数据源独立模板（左: 多类型输入源 -> 中: 适配器 -> 右: 统一外部接口）', builder: 'T26_DataSourceTemplate', what: '直接提炼自 IDataSourceNavigator / IEncodedPacketSource / IRawFrameSource：左侧开关可选 MP4/H264、RTSP、单图、图片目录、Raw YUV/RGB、BufferPool；右侧输出统一打开/寻址/尺寸/抽包取帧接口。', when: '传入：{ activeIdx, enabledSources[], sources[] }。', src: 'packages/components/include/productionline/worker/datasource/*' },
    { id: 'T15', group: 'sdk_review', badge: '重做拆分 T15 · BuildGraph', name: 'BuildGraphTemplate<MultiWorkerConfig, Group, Connector>', zh: '可组装 BuildGraph 基础单元（替换原写死 CorePipeline，贴合 components 源码）', builder: 'T15_DataflowTopology', what: '彻底移除写死的 CorePipeline：严格按 GraphCompile.hpp / MultiWorkerConfig.hpp / Connector.hpp，支持由用户切换 SingleWorker / EncodeThenDecode / HwSwCompare(1:N共享) / SourceRefQuality / 2-Group级联(FromExistingBufferPool)。', when: '传入：{ preset, schedule, enableFrameSync, externalConsume }。', src: 'GraphCompile.hpp + MultiWorkerConfig.hpp + Connector.hpp' },
    { id: 'T27', group: 'sdk_review', badge: '新增提取 T27 · BufferPool', name: 'BufferPoolTemplate<BufferPoolType, Cap, HorizontalCuboids>', zh: '独立横向长方体 BufferPool（图4样式 · free_queue_ ⇄ filled_queue_ 双队列 API）', builder: 'T27_BufferPoolTemplate', what: '完全按图4采用横向平放长方体阵列（非竖柱）；直接提炼 BufferPool.hpp 的 BufferPoolType、池长度增减与实时 acquireFree / submitFilled / acquireFilled / releaseFilled API 推演。', when: '传入：{ poolName, poolType, capacity, slotStates[] }。', src: 'include/bufferpool/pool/base/BufferPool.hpp + BufferPool.cpp' },
    { id: 'T28', group: 'sdk_review', badge: '新增提取 T28 · Comparator', name: 'ComparatorTemplate<BalanceScale, QualityMetrics>', zh: '对比器独立天平模板（PSNR / SSIM / MS-SSIM / VMAF / Mean / Var / Mono 可配算法）', builder: 'T28_ComparatorTemplate', what: '保留 3D 天平造型，接入真实 BufferComparator::CompareConfig（QualityMetrics）：支持多选算法开关、FAST_ONLY / AUTO_LAYERED / DEEP_ALWAYS 策略及 PASS/WARN/FAIL 实时倾角推演。', when: '传入：{ metrics[], strategy, formatStrategy, colorStd, scenario }。', src: 'BufferComparator.hpp + ConsumerConfig.hpp::QualityMetrics' },
    { id: 'T29', group: 'sdk_review', badge: '新增提取 T29 · Display/VO', name: 'DisplayDeviceTemplate<Fmt, FPS, FBPool, PageFlip>', zh: '显示驱动与翻页独立模板（像素格式 / 帧率 / FB池大小 / Layout + PAN_DISPLAY闭环）', builder: 'T29_DisplayDeviceTemplate', what: '直接提炼自 TacoProDisplayDevice.cpp & ta_fb_test.c：支持选 NV12/YUV420P/RGB888/ARGB8888、30/60/120Hz、分辨率、2/3/4/8 DMA FB池、grid/main_sidebar 布局并实时触发 FBIOPAN_DISPLAY + WAITFORVSYNC 翻页！', when: '传入：{ vendor, pixelFormat, resolution, targetFps, fbPoolCount, viewType, frontIdx }。', src: 'TacoProDisplayDevice.cpp + DisplayPlugin.hpp + taco-vo/ta_fb_test.c' },
    { id: 'T20', group: 'sdk_review', badge: '升级统一 T20 · 多进程 kref+IPC', name: 'MultiProcessResourceIPCTemplate<ProcA4, Pool/kref, IPC>', zh: '统一多进程模型：公共池排队(Mutex) ⇄ 共享句柄(kref归零释放) + Pipe/Socket/SHM/FastDDS IPC', builder: 'T20_ConcurrencyLockSwimlaneTemplate', what: '已吸收合并原独立 T24（kref 并入多进程共享模型）并新增下方真实进程间通信总线：可在「互斥独占 wait_list」与「多进程 kref 共享引用计数」之间切换，且可选 Pipe/Unix Socket/SHM DMA-BUF/FastDDS！', when: '传入：{ resourceMode, phase, krefHolders[], ipcMode, showSandbox }。', src: 'model_library_builders.js :: T20 (合并 kref + IPC)' }
  ];

  global.ModelLibrary3D = {
    CATALOG,
    BUILDERS,
    DEFAULT_CALLTREE_CFG,
    DEFAULT_STATE_MACHINE_CFG,
    DEFAULT_THREAD_CFG,
    DEFAULT_LINKEDLIST_CFG,
    DEFAULT_ARRAY_CFG,
    DEFAULT_HASHTABLE_CFG,
    DEFAULT_TREE_CFG,
    DEFAULT_RINGBUFFER_CFG,
    DEFAULT_MEMORY_CFG,
    DEFAULT_BITFIELD_CFG,
    DEFAULT_STRUCT_SCHEMA,
    DEFAULT_BUILD_GRAPH_CFG,
    DEFAULT_BUILD_CFG,
    DEFAULT_SHELL_CFG,
    DEFAULT_CONFIG_CASCADE_CFG,
    DEFAULT_SPEC_DIFF_CFG,
    DEFAULT_PRIVILEGE_CFG,
    DEFAULT_CONCURRENCY_CFG,
    DEFAULT_BITMAP_POOL_CFG,
    DEFAULT_RADIX_XARRAY_CFG,
    DEFAULT_PIPELINE_WINDOW_CFG,
    DEFAULT_CMD_FANOUT_CFG,
    DEFAULT_DATASOURCE_CFG,
    DEFAULT_BUFFERPOOL_CFG,
    DEFAULT_COMPARATOR_CFG,
    DEFAULT_DISPLAY_CFG,
    DEFAULT_INTERFACE_NUT_CFG,
    DEFAULT_INHERITANCE_SKETCH_CFG,
    renderEntry(id, parentGroup, addLabelFn, customParams) {
      const entry = CATALOG.find(x => x.id === id);
      if (!entry || !BUILDERS[entry.builder]) return null;
      return BUILDERS[entry.builder](parentGroup, addLabelFn, customParams);
    }
  };
})(window);
