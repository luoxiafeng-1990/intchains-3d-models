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
    }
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

    // ---- 本轮基于 components + vo 源码拆解重构的 6 大模块化积木审阅库 ----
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
    renderEntry(id, parentGroup, addLabelFn, customParams) {
      const entry = CATALOG.find(x => x.id === id);
      if (!entry || !BUILDERS[entry.builder]) return null;
      return BUILDERS[entry.builder](parentGroup, addLabelFn, customParams);
    }
  };
})(window);
