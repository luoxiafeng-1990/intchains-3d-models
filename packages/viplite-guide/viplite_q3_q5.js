(() => {
  "use strict";
  const A = window.VIPLITE_APP;
  const {
    makeBox, makeCylinder, addPipeCurve,
    makeChipDie, makeGridMatrix, makeGearRotor, makeDialRing, makeWaveBars,
    makeOrthoBranch, makeBudCluster, makeCanonicalCdevMapRack, makeCanonicalListStrip
  } = A;

  // ===========================================================================
  // 问 3 · Canonical /dev+DTS 木纹树 × cdev_map 立体网格 × 40VA 页表 × 11分配器货架
  // ===========================================================================
  const st3 = A.makeStage(3, [0.0, 18.2, 43.2], [0, 2.1, 0]);
  A.wireStageInteractions(3);

  const q3Mount = (id, x, y, z, mesh, yOffset, label, cls, meta) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.add(mesh); st3.scene.add(g);
    A.registerNode(3, { id, mesh: g, label, cls: `${cls} box-top`, yOffset, dragGroup: g, dragKey: `q3_${id}`, meta });
    return { g, m: mesh };
  };

  // Zone 1 (Upper-Left): Canonical Prefab 1 Organic Orthogonal Wood Tree (devtmpfs /dev + DTS "tps,npu")
  const q3TreeRoot = new THREE.Group();
  q3TreeRoot.position.set(-11.4, 2.6, -2.5);
  st3.scene.add(q3TreeRoot);
  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(1.75, 2.1, 0.28, 22),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 })
  );
  q3TreeRoot.add(soil);
  q3TreeRoot.add(makeOrthoBranch([[0, 0, 0], [0, 5.1, 0]], 0.14, 0x6b472f));

  const mountQ3TreeBud = (id, by, leafCol, fruitCol, label, cls, meta) => {
    q3TreeRoot.add(makeOrthoBranch([[0, by, 0], [1.25, by, 0]], 0.075, 0x7c583a));
    const bud = makeBudCluster(leafCol, fruitCol, false);
    bud.group.position.set(1.32, by, 0);
    q3TreeRoot.add(bud.group);
    A.registerNode(3, {
      id, mesh: bud.fruit, label, cls: `tree-row ${cls}`.trim(), yOffset: 0.0,
      dragGroup: q3TreeRoot, dragKey: "q3_tree_root", meta,
    });
    return bud;
  };

  const vipBud = mountQ3TreeBud("q3_dev_vip", 4.4, 0x0ea5e9, 0x10b981, "├── /dev/vipcore [10:misc]", "green", {
    title: "devtmpfs 设备节点：/dev/vipcore (dentry + inode)", prov: "vip_drv/src/linux/vip_drv_device_driver.c", provKey: "tps",
    driverKey: "vipcore", structKey: "vipdrv_context_t", snippetKey: "drv_intf", chainKeys: ["q3:probe", "q3:mmu"],
    kv: [["Major:Minor", "10 (MISC_MAJOR) : misc->minor"], ["fops", "&vipdrv_fops (28 路 ioctl)"], ["点击操作", "打开 4 站 3D 驱动生命周期模态框"]],
    desc: "由 misc_register() 自动触发 devtmpfs 在 /dev/ 生长出绿色 dentry 叶片与 inode 果实，并向 cdev_map[10] 写入 &vipdrv_fops。",
  });
  mountQ3TreeBud("q3_dev_dri", 2.7, 0x0ea5e9, 0x38bdf8, "├── /dev/dri & dma_heap", "", {
    title: "同树共栖 sibling：DRM (226) 与 dma_heap (250)", prov: "drivers/gpu/drm + drivers/dma-buf", provKey: "upstream",
    chainKeys: ["q3:alloc"],
    desc: "演示同一个 Linux devtmpfs 树上：/dev/vipcore (M10)、/dev/dri (M226) 与 /dev/dma_heap (M250) 如何各自对应右侧 cdev_map 不同分类段。",
  });
  mountQ3TreeBud("q3_tps", 1.0, 0xf59e0b, 0x34d399, "└── DTS /soc/npu (\"tps,npu\")", "amber", {
    title: "TPS 平台探测与定制调优 (vendor/tps/vip_drv_device_platform.c)", prov: "TPS/Intchains 定制", provKey: "tps",
    snippetKey: "tps_probe", chainKeys: ["q3:probe"],
    kv: [["DT 兼容串", "\"tps,npu\""], ["保留内存", "memory-region -> heap-exclusive"], ["调压/时钟", "cluster0/cluster1 regulator"], ["Dual-Bus", "0x47/0x24/0x47/0x24 (+0x40=0x1111)"]],
    desc: "Kbuild (VENDOR_NAME=tps) 编入 vipcore.ko：从设备树解析独占保留内存(0x180000000)、双核 IRQ、调压器与 Dual-Bus 读写配比。",
  });

  // Zone 2 (Lower-Left): Canonical Prefab 2 cdev_map->probes[255] Volumetric Rack
  const rackRes = makeCanonicalCdevMapRack([
    { major: 1, mode: "shared", span: 5, color: 0x34d399 },
    { major: 10, mode: "shared", span: 5, color: 0xf97316 },
    { major: 226, mode: "perdev", slots: [0, 1], color: 0x38bdf8 },
    { major: 240, mode: "dynamic", slots: [0, 2], color: 0xa78bfa },
  ], 5);
  rackRes.group.position.set(-5.2, 0.15, 2.8);
  st3.scene.add(rackRes.group);

  const rackMetaMap = [
    {
      id: "q3_m1", lbl: "M1: MEM_MAJOR (共享)", cls: "green",
      meta: { title: "cdev_map probes[1]: MEM_MAJOR", prov: "drivers/char/mem.c (静态共享段)", provKey: "upstream", chainKeys: ["q3:probe"], desc: "经典 register_chrdev(1) 一柱横跨 minor 0..255 (/dev/null, /dev/zero, /dev/mem)。" },
    },
    {
      id: "q3_cdev", lbl: "M10: MISC (/dev/vipcore 点开4站框)", cls: "orange",
      meta: {
        title: "cdev_map probes[10]: MISC_MAJOR -> /dev/vipcore", prov: "vip_drv/src/vip_drv_interface.c (点开 4 站框)", provKey: "upstream",
        driverKey: "vipcore", structKey: "vipdrv_context_t", snippetKey: "drv_intf", chainKeys: ["q3:probe", "q3:mmu"],
        kv: [["Major:Minor", "10 : misc->minor (二次分发)"], ["file_operations", "drv_open / drv_ioctl / drv_release"], ["路由命令", "28 路 VIPDRV_INTRFACE_*"]],
        desc: "NPU 驱动通过 misc_register() 挂入 Major 10 MISC 共享柱；open('/dev/vipcore') 经此哈希桶替换 &vipdrv_fops，转发 28 路 ioctl。",
      },
    },
    {
      id: "q3_m226", lbl: "M226: DRM_MAJOR (单柱)", cls: "",
      meta: { title: "cdev_map probes[226]: DRM_MAJOR", prov: "drivers/gpu/drm/drm_drv.c", provKey: "upstream", chainKeys: ["q3:alloc"], desc: "每个 DRM 设备单独 cdev_add(range=1)，在网格上呈独立单柱。" },
    },
    {
      id: "q3_m240", lbl: "M240(动态): vip_dyn (多实例)", cls: "purple",
      meta: { title: "cdev_map probes[240]: alloc_chrdev_region 动态例", prov: "fs/char_dev.c (chrdevs[254->234])", provKey: "upstream", chainKeys: ["q3:probe"], desc: "开启动态字符设备备选模式时，通过 alloc_chrdev_region 从 254→234 获取主号并按设备 cdev_add(range=1)。" },
    },
  ];
  rackRes.rowRecords.forEach((rr, idx) => {
    const spec = rackMetaMap[idx];
    A.registerNode(3, {
      id: spec.id, mesh: rr.anchor, label: spec.lbl, cls: `cat-left ${spec.cls}`.trim(), yOffset: 0.14,
      dragGroup: rackRes.group, dragKey: "q3_cdev_rack", meta: spec.meta,
    });
    if (rr.payloadMesh) {
      rr.payloadMesh.traverse(c => { c.userData.nodeId = spec.id; c.userData.dragRoot = rackRes.group; c.userData.dragKey = "q3_cdev_rack"; });
    }
  });

  // Pipe tying devtmpfs /dev/vipcore inode -> M10 MISC bar in cdev_map
  addPipeCurve(st3.scene, [[-11.4 + 1.98, 2.6 + 4.4, -2.5], [-8.4, 4.2, -0.2], [-5.2, 0.72, 2.8 - 1.23]], 0x10b981, 0.048, 0.55);

  // Center-Right: 40VA Bit-Register Beam -> MTLB Grid -> STLB Grid -> Scattered PFN Tiles
  const mtlbGrid = q3Mount("q3_mtlb", 0.4, 4.2, -2.8, makeGridMatrix(3, 3, 0.62, 0.14, 0x38bdf8, 0.36), 0.9, "MTLB 一级页目录 [39:28]\n16MB / 1MB 大页目录矩阵", "", {
    title: "一级页表目录 MTLB (vip_drv_mmu.c)", prov: "ENABLE_40BITVA=1 (vpmdENABLE_MMU=1)", provKey: "tps",
    structKey: "vipdrv_mmu_info_t", snippetKey: "mmu_40va", chainKeys: ["q3:mmu"],
    desc: "40-bit VA 高 12 位先检索 MTLB 3x3 目录格，定位对应二级 STLB 页表页。",
  });
  const stlbGrid = q3Mount("q3_stlb", 3.6, 2.1, -0.4, makeGridMatrix(3, 3, 0.62, 0.14, 0xa78bfa, 0.36), 0.8, "STLB 二级页表 [27:16]\n4KB/64KB PTE 矩阵", "purple", {
    title: "二级页表 STLB & 延迟填表", prov: "vip_drv/src/memory/vip_drv_mmu.c", provKey: "upstream",
    structKey: "vipdrv_mmu_info_t", snippetKey: "mmu_40va", chainKeys: ["q3:mmu"],
    desc: "支持先锁 VA 占位 (LOCK_VIDEO_MEMORY) 再在推理生长时 FILL_PA 写 PTE，构成 KV-Cache 零 OOM 内核底座。",
  });
  const pfnScatter = new THREE.Group();
  [[-1.0, 0, -0.45], [0.2, 0, -0.35], [1.0, 0, 0.3], [-0.45, 0, 0.45]].forEach(([px, py, pz], i) => {
    const f = makeBox(0.74, 0.4, 0.74, i % 2 === 0 ? 0x34d399 : 0x10b981, 0.4);
    f.position.set(px, 0.2, pz); pfnScatter.add(f);
  });
  q3Mount("q3_page", 1.6, 0.2, 3.0, pfnScatter, 0.9, "Physical PFN 散落页帧\nMMU 拼接为连续 40VA", "green", {
    title: "物理内存页帧 (heap-exclusive + dyn-gfp + dma-buf)", prov: "vip_drv/src/memory/vip_drv_video_memory.c", provKey: "tps",
    structKey: "vipdrv_video_memory_t", snippetKey: "vidmem_alloc", chainKeys: ["q3:mmu", "q3:alloc"],
    desc: "物理上散落在 DDR 各处的 4KB 帧被 STLB 映射到连续 40-bit 虚址区间供 NPU DMA 一口气读写。",
  });

  // Far-Right: 3-Tier 11+ Allocators Physical Shelf
  const makeCapsShelf = (n, rCol) => {
    const g = new THREE.Group();
    const base = makeBox(2.9, 0.22, 1.4, 0x1e293b, 0.2); base.position.y = 0.11; g.add(base);
    for (let i = 0; i < n; i++) {
      const cap = makeCylinder(0.16, 0.16, 0.62, rCol, 0.45);
      cap.position.set(-1.0 + i * (2.0 / Math.max(1, n - 1)), 0.52, 0); g.add(cap);
    }
    return g;
  };
  q3Mount("q3_dyn", 8.6, 4.6, -2.6, makeCapsShelf(6, 0x0ea5e9), 1.1, "动态分页阵营 (6+变体)\ndyn-gfp · 64K/1M/16M · cma/ion", "", {
    title: "动态分配器族 (vip_drv_mem_allocator_array.h)", prov: "allocator/vip_drv_mem_allocator_*.c", provKey: "upstream",
    structKey: "vipdrv_video_memory_t", snippetKey: "vidmem_alloc", chainKeys: ["q3:alloc"],
    desc: "包含 dyn-gfp、dyn-64K/1M/16M-continue、dyn-continue、dyn-cma 与 dyn-ion，依靠 40VA MMU 对上屏蔽页碎片。",
  });
  q3Mount("q3_heap", 9.2, 2.0, 0.2, makeCapsShelf(3, 0x10b981), 1.1, "物理堆阵营 (TPS 主力)\nheap-exclusive · reserved · dma", "green", {
    title: "预留独占物理堆 (heap-exclusive)", prov: "TPS DTS memory-region", provKey: "tps",
    snippetKey: "tps_probe", chainKeys: ["q3:alloc", "q3:probe"],
    desc: "vendor_adjust_param 解析 DTS memory-region 得到独占堆基址（tps 默认 0x180000000），高速分配大容量权重与张量。",
  });
  q3Mount("q3_wrap", 8.6, 0.1, 3.0, makeCapsShelf(3, 0xc084fc), 1.1, "外部零拷贝接入 (3类)\nwrap-dma-buf · user-phy/mem", "purple", {
    title: "外部 DMA-BUF 与用户指针零拷贝 Wrap", prov: "vip_drv_mem_allocator_wrap_*.c", provKey: "upstream",
    chainKeys: ["q3:alloc"],
    desc: "直接接管来自 VPU(libdec24) / dma-heap 的 fd 或物理/用户逻辑指针，跨驱动零拷贝直传 NPU。",
  });

  const q3Pipe = addPipeCurve(st3.scene, [[-5.2, 0.72, 1.57], [0.4, 4.2, -2.8], [3.6, 2.1, -0.4], [1.6, 0.35, 3.0]], 0x38bdf8, 0.055, 0.45);
  const q3Orb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 14), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  st3.scene.add(q3Orb);
  let q3MmuOn = true, q3ActiveCell = 0;

  A.animHooks.push({
    qIdx: 3,
    tick: (t) => {
      vipBud.fruit.scale.setScalar(1.0 + 0.08 * Math.sin(t * 2.6));
      q3Orb.visible = q3MmuOn;
      q3Orb.position.copy(q3Pipe.curve.getPointAt((t * 0.28) % 1));
      mtlbGrid.g.scale.setScalar(q3MmuOn ? 1.0 : 0.45);
      stlbGrid.g.scale.setScalar(q3MmuOn ? 1.0 : 0.45);
      mtlbGrid.m.userData.cells.forEach((c, idx) => {
        const hit = q3MmuOn && idx === q3ActiveCell % 9;
        c.material.emissive.setHex(hit ? 0xfbbf24 : 0x38bdf8);
        c.material.emissiveIntensity = hit ? 0.95 : 0.32;
      });
      stlbGrid.m.userData.cells.forEach((c, idx) => {
        const hit = q3MmuOn && idx === (q3ActiveCell * 2 + 1) % 9;
        c.material.emissive.setHex(hit ? 0xfbbf24 : 0xa78bfa);
        c.material.emissiveIntensity = hit ? 0.95 : 0.32;
      });
    },
  });

  A.registerQuestion(3, {
    badge: "Q3 / devtmpfs树 · cdev_map · 40VA MMU",
    ask: "vipcore.ko 如何挂进 Linux devtmpfs 与 cdev_map？怎样管理 11 种显存并完成 40VA 翻译？",
    why: "左上角复用与 dma-heap 完全一致的『木纹正交 Tree（dentry 蓝牌+inode 圆果）』展示 /dev/vipcore 与 DTS 探测；左下角复用同款『cdev_map->probes[255] 立体网架』对照静态 M1/M10 共享柱与动态槽位；右侧串联 40VA 二级矩阵与 11 类分配器。",
    legend: [
      ["#10b981", "木纹 /dev/vipcore + DTS 树"],
      ["#fb923c", "cdev_map probes[10] MISC 共享柱"],
      ["#38bdf8", "MTLB/STLB 40VA 二级矩阵"],
      ["#34d399", "散落 PFN 页 & heap-exclusive"],
      ["#c084fc", "wrap-dma-buf & M240 动态例"],
    ],
    defaultNode: "q3_cdev",
    buildSimUI: (box) => {
      box.innerHTML = `
        <div class="sec-title">Q3 40VA 页表与 /dev/vipcore cdev实验</div>
        <button id="q3-btn-trans" class="step-btn">⚡ 模拟 40VA → PA 逐格点亮查表<span class="sub-lbl">VA: <code id="q3-va-lbl">0x3F_A12_004000</code></span></button>
        <div class="btn-row">
          <button id="q3-btn-mmu" class="primary warn-active">🗺 ENABLE_40BITVA: ON<span class="sub-lbl">对比 40VA矩阵 vs 32PA直连</span></button>
          <button id="q3-btn-modal" class="sync-btn">🔬 打开 4 站 cdev 模态框<span class="sub-lbl">dev_t→fops→probes→/dev</span></button>
        </div>
      `;
      box.querySelector("#q3-btn-trans").onclick = () => {
        q3ActiveCell = (q3ActiveCell + 1) % 9;
        const vas = ["0x3F_A12_004000", "0x12_04B_080000", "0x08_7C0_00F000", "0x7E_301_001000"];
        box.querySelector("#q3-va-lbl").textContent = vas[q3ActiveCell % 4];
        A.selectNode("q3_mtlb", false);
        A.updateDiffMirrors(
          `~ MMU Translate 40-bit VA = ${vas[q3ActiveCell % 4]}:\n` +
          `  ├─ MTLB Grid[${q3ActiveCell}] -> find STLB page\n` +
          `  ├─ STLB Grid[${(q3ActiveCell * 2 + 1) % 9}] -> PFN in heap-exclusive / dyn-gfp`,
          `ioctl(LOCK_VIDEO_MEMORY) -> lock VA\nioctl(FILL_PA) -> map PFN into STLB`
        );
      };
      box.querySelector("#q3-btn-mmu").onclick = (e) => {
        q3MmuOn = !q3MmuOn; e.currentTarget.classList.toggle("warn-active", q3MmuOn);
        e.currentTarget.innerHTML = `🗺 ENABLE_40BITVA: ${q3MmuOn ? "ON" : "OFF"}<span class="sub-lbl">${q3MmuOn ? "支持 40VA 散页/延迟扩页" : "仅限 32PA 连续物理堆直访"}</span>`;
      };
      box.querySelector("#q3-btn-modal").onclick = () => A.selectNode("q3_cdev", true);
    },
    steps: [
      { chip: "1. /dev + TPS DT 木纹树", node: "q3_tps", activeIds: ["q3_tps", "q3_dev_vip"], caption: "match \"tps,npu\" 解析 memory-region 独占堆、Dual-Bus 配比，并由 devtmpfs 在 /dev/ 长出 vipcore dentry+inode 果实。" },
      { chip: "2. cdev_map M10 柱", node: "q3_cdev", activeIds: ["q3_cdev", "q3_dev_vip"], caption: "misc_register 写入 cdev_map->probes[10]，drv_open 将 28 路 vipdrv_interface_call 挂给文件句柄。" },
      { chip: "3. 40VA 矩阵译码", node: "q3_mtlb", activeIds: ["q3_mtlb", "q3_stlb"], caption: "光线先后穿过 MTLB 与 STLB 二级矩阵，实现虚址先占位、物理页按需延迟填表。" },
      { chip: "4. 11 类分配器三层架", node: "q3_heap", activeIds: ["q3_dyn", "q3_heap", "q3_wrap", "q3_page"], caption: "动态散页、TPS heap-exclusive 大堆与 dma-buf 零拷贝共同落地到物理 DDR 帧。" },
    ],
  });

  // ===========================================================================
  // 问 4 · Canonical 1D tskTCB_queue 条带 + daemon 转臂/双芯粒 + 6态 PM FSM 转盘
  // ===========================================================================
  const st4 = A.makeStage(4, [0.0, 16.0, 35.6], [0, 2.2, 0]);
  A.wireStageInteractions(4);

  const q4Mount = (id, x, y, z, mesh, yOffset, label, cls, meta) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.add(mesh); st4.scene.add(g);
    A.registerNode(4, { id, mesh: g, label, cls: `${cls} box-top`, yOffset, dragGroup: g, dragKey: `q4_${id}`, meta });
    return { g, m: mesh };
  };

  // Left: Canonical Prefab 3 1D Doubly-Linked List Strip (LIST_HEAD + TCB Slots + next/prev arrows + under-rail loop)
  const q4StripWrap = new THREE.Group();
  let q4HasUrgent = false;
  function rebuildQ4Strip(urgent = false) {
    while (q4StripWrap.children.length) q4StripWrap.remove(q4StripWrap.children[0]);
    const items = urgent
      ? [
          { color: 0xfbbf24, stack: 3 },
          { color: 0x38bdf8, stack: 2 },
          { color: 0xa78bfa, stack: 1 },
        ]
      : [
          { color: 0x0ea5e9, stack: 1 },
          { color: 0x38bdf8, stack: 2 },
          { color: 0xa78bfa, stack: 1 },
        ];
    const strip = makeCanonicalListStrip(items, { slotStep: 2.35 });
    strip.group.scale.setScalar(0.88);
    q4StripWrap.add(strip.group);
  }
  rebuildQ4Strip(false);
  const q4QueueLblEl = A.registerNode(4, {
    id: "q4_queue", mesh: q4StripWrap, label: "1D 双向链表队列: tskTCB_queue\nLIST_HEAD → [0] → [1] → [2] (list_add)",
    cls: "cell-slot", yOffset: -0.95, dragGroup: q4StripWrap, dragKey: "q4_q4_queue",
    meta: {
      title: "任务优先 1D 双向链表 (vip_drv_task_parallel_sync.c)", prov: "vpmdTASK_PARALLEL_SYNC / struct list_head", provKey: "upstream",
      structKey: "vipdrv_task_t", snippetKey: "parallel_sync", chainKeys: ["q4:sched"],
      kv: [["数据结构", "struct list_head tskTCB_queue"], ["动画指针", "青色 next (前) · 琥珀 prev (后) · 底部闭环"], ["入队操作", "ioctl(SUBMIT_TASK) list_add 头插或按优先级入格"]],
      desc: "采用与 dma-heap 1D heap_list 完全一致的双向链表条带模型：用户态 SUBMIT_TASK 把 TCB 插入等待格并由守护线程顺序出队。",
    },
  });
  q4StripWrap.position.set(-7.2, 0.55, 2.5);
  st4.scene.add(q4StripWrap);
  const daemonTurret = q4Mount("q4_daemon", -7.2, 2.5, -2.0, makeGearRotor(1.15, 0xa78bfa), 0.9, "daemon 调度转臂\nvipdrv_task_daemon_thread", "purple", {
    title: "设备调度守护线程", prov: "vip_drv/src/task/vip_drv_task_parallel_sync.c", provKey: "upstream",
    structKey: "vipdrv_device_t", snippetKey: "parallel_sync", chainKeys: ["q4:sched"],
    desc: "轮询 query_hardware_dispatch() 检测 Core0/1 空闲位图，切换 MMU 页表后派发任务。",
  });

  const dualCoresStage = new THREE.Group();
  const c0 = makeChipDie(1.65, 1.75, 0xf97316, 0x38bdf8); c0.position.set(-1.15, 0, 0);
  const c1 = makeChipDie(1.65, 1.75, 0xea580c, 0xc084fc); c1.position.set( 1.15, 0, 0);
  const wlRing = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.06, 10, 36), new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
  wlRing.rotation.x = Math.PI / 2; wlRing.position.y = 0.32;
  const irqBeacon = makeCylinder(0.14, 0.24, 1.3, 0xf43f5e, 0.65); irqBeacon.position.set(0, 0.8, -0.9);
  dualCoresStage.add(c0, c1, wlRing, irqBeacon);
  const core0Box = q4Mount("q4_cores", -2.2, 0.5, 0.2, dualCoresStage, 1.55, "Dual Core 0/1 + IRQ 信标塔\nWait-Link 环形指令执行", "orange", {
    title: "双物理 NPU 核心与中断信标", prov: "vip_drv/src/vip_drv_hardware.c", provKey: "tps",
    structKey: "vipdrv_hardware_t", chainKeys: ["q4:sched", "q4:pm"],
    desc: "并行模式下两核可同时吃下两道任务；完成时刻由红色 IRQ 信标塔唤醒 WAIT_TASK。",
  });

  // Right: Circular 6-State PM FSM Turntable Dial + Central Mutex Shield
  const pmDialBase = makeDialRing(3.4, 0x38bdf8); pmDialBase.position.set(5.4, 0.2, 0.6); st4.scene.add(pmDialBase);
  const selectorNeedle = makeBox(2.5, 0.16, 0.22, 0xfde047, 0.85);
  selectorNeedle.position.set(5.4, 0.46, 0.6); st4.scene.add(selectorNeedle);

  const pmRun = q4Mount("q4_pmrun", 4.6, 2.2, -1.6, makeBox(2.6, 0.9, 1.7, 0x34d399, 0.4), 0.78, "PM: READY / RUN 态\n全频时钟 + Wait-Link 运行", "green", {
    title: "工作电源态 (VIPDRV_POWER_READY / RUN)", prov: "vip_drv/src/vip_drv_pm.h/.c", provKey: "upstream",
    snippetKey: "pm_fsm", chainKeys: ["q4:pm"],
    desc: "全频时钟开启运行任务，结束回 READY 并启动 IDLE 倒计时器。",
  });
  const pmIdle = q4Mount("q4_pmidle", 7.8, 1.4, 0.6, makeBox(2.5, 0.85, 1.7, 0xfbbf24, 0.4), 0.75, "PM: IDLE 态\n1/64 降频 + 200ms 计时", "amber", {
    title: "空闲待命与自动断电计时器", prov: "vip_drv_pm.h + vendor/tps 200ms autosuspend", provKey: "tps",
    snippetKey: "pm_fsm", chainKeys: ["q4:pm"],
    desc: "保留外部电源、降频至 1/64 等待新请求；超时自动切 OFF。",
  });
  const pmOff = q4Mount("q4_pmoff", 2.8, 0.5, 2.8, makeBox(2.6, 0.8, 1.7, 0x64748b, 0.3), 0.72, "PM: OFF / SYS_SUSPEND\n断电/深度休眠/唤醒", "", {
    title: "断电态与 Linux 休眠恢复", prov: "vip_drv_pm.c", provKey: "upstream",
    chainKeys: ["q4:pm"],
    desc: "彻断外设时钟与电压，下个任务来临时重新上电重填寄存器与页表。",
  });
  const pmGuard = q4Mount("q4_guard", 7.1, 0.5, 3.0, new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.15, 0.75, 6),
    new THREE.MeshStandardMaterial({ color: 0xfb7185, emissive: 0xfb7185, emissiveIntensity: 0.42 })
  ), 0.85, "AUTO_CORRECT_CONFLICTS=1\nPM 递归互斥锁护盾", "rose", {
    title: "并发提交与自动关电冲突防火墙", prov: "vip_drv_pm.c + viplite-9200o.mk", provKey: "tps",
    snippetKey: "pm_fsm", chainKeys: ["q4:pm", "q4:sched"],
    desc: "六角护盾隔离关电定时器与瞬间新到的 SUBMIT_TASK 线程，彻底消除竞态死锁。",
  });

  const taskCurveA = addPipeCurve(st4.scene, [[-7.2, 0.9, 2.4], [-7.2, 2.5, -2.0], [-3.2, 1.0, 0.2]], 0x38bdf8, 0.05, 0.42);
  const taskCurveB = addPipeCurve(st4.scene, [[-7.2, 0.9, 2.4], [-7.2, 2.5, -2.0], [-1.0, 1.0, 0.2]], 0xc084fc, 0.05, 0.42);
  const taskOrbA = makeBox(0.45, 0.45, 0.45, 0x38bdf8, 0.7);
  const taskOrbB = makeBox(0.45, 0.45, 0.45, 0xc084fc, 0.7);
  st4.scene.add(taskOrbA, taskOrbB);

  let q4PmState = "RUN", q4Parallel = true;
  A.animHooks.push({
    qIdx: 4,
    tick: (t) => {
      daemonTurret.m.rotation.y = q4PmState === "OFF" ? 0 : t * 1.4;
      wlRing.rotation.z = q4PmState === "RUN" ? t * 2.0 : 0;
      const spd = q4PmState === "OFF" ? 0 : q4Parallel ? 0.36 : 0.16;
      taskOrbA.visible = q4PmState !== "OFF";
      taskOrbB.visible = q4PmState !== "OFF" && q4Parallel;
      if (spd > 0) {
        taskOrbA.position.copy(taskCurveA.curve.getPointAt((t * spd) % 1));
        taskOrbB.position.copy(taskCurveB.curve.getPointAt((t * spd + 0.45) % 1));
      }
      const targetAngle = q4PmState === "RUN" ? 2.2 : q4PmState === "IDLE" ? 0.0 : -2.2;
      selectorNeedle.rotation.y += (targetAngle - selectorNeedle.rotation.y) * 0.12;
      pmRun.m.scale.setScalar(q4PmState === "RUN" ? 1.12 : 0.84);
      pmIdle.m.scale.setScalar(q4PmState === "IDLE" ? 1.12 : 0.84);
      pmOff.m.scale.setScalar(q4PmState === "OFF" ? 1.12 : 0.84);
    },
  });

  A.registerQuestion(4, {
    badge: "Q4 / 并发任务调度与电源状态机",
    ask: "多个模型同时提交任务时，内核怎么在不死锁的前提下驱动双核并自动省电？",
    why: "左侧滑道把用户请求投入 daemon 转臂，双路并流注入 Core0/1 Wait-Link 环形芯粒；右侧 PM 转盘指针在 RUN / IDLE / OFF 间顺滑切换，并由红色六角互斥锁护盾杜绝提交与关电抢锁冲突。",
    legend: [
      ["#38bdf8", "tskTCB_queue 优先滑道"],
      ["#a78bfa", "daemon 转臂 & Task B"],
      ["#fb923c", "双 NPU 芯粒 + WaitLink/IRQ"],
      ["#34d399", "PM RUN/READY 高频态"],
      ["#fbbf24", "IDLE 计时器 & PM 指针"],
    ],
    defaultNode: "q4_pmrun",
    buildSimUI: (box) => {
      box.innerHTML = `
        <div class="sec-title">Q4 并发提交与 PM 电源状态演练</div>
        <div class="btn-row-3">
          <button data-pm="RUN" class="q4-pm warn-active">⚡ 唤醒 RUN</button>
          <button data-pm="IDLE" class="q4-pm">🌙 进入 IDLE</button>
          <button data-pm="OFF" class="q4-pm">💤 超时 OFF</button>
        </div>
        <button id="q4-btn-mode" class="primary warn-active">🔀 调度模式: Parallel (双核并发)<span class="sub-lbl">对比双核并行 vs 串行单流</span></button>
        <button id="q4-btn-listadd" class="sync-btn">➕ list_add 头插高优 TCB 到 Slot[0]<span class="sub-lbl">演示 1D 链表头插右移</span></button>
      `;
      box.querySelectorAll(".q4-pm").forEach(btn => btn.onclick = () => {
        box.querySelectorAll(".q4-pm").forEach(x => x.classList.remove("warn-active"));
        btn.classList.add("warn-active");
        q4PmState = btn.dataset.pm;
        A.selectNode(q4PmState === "RUN" ? "q4_pmrun" : q4PmState === "IDLE" ? "q4_pmidle" : "q4_pmoff", false);
        A.updateDiffMirrors(
          `~ vipdrv_pm_send_evnt(evnt -> VIPDRV_POWER_${q4PmState})\n` +
          (q4PmState === "RUN" ? "+ clock ON, up_freq, Wait-Link running" : q4PmState === "IDLE" ? "~ 1/64 freq, start 200ms autosuspend timer" : "- clock OFF, power gate OFF"),
          `[PM] dial -> ${q4PmState} (AUTO_CORRECT_CONFLICTS=1 OK)`
        );
      });
      box.querySelector("#q4-btn-mode").onclick = (e) => {
        q4Parallel = !q4Parallel; e.currentTarget.classList.toggle("warn-active", q4Parallel);
        e.currentTarget.innerHTML = `🔀 调度模式: ${q4Parallel ? "Parallel (双核并发)" : "Serial (串行排队)"}<span class="sub-lbl">对比双核并行 vs 串行单流</span>`;
      };
      box.querySelector("#q4-btn-listadd").onclick = (e) => {
        q4HasUrgent = !q4HasUrgent;
        e.currentTarget.classList.toggle("warn-active", q4HasUrgent);
        rebuildQ4Strip(q4HasUrgent);
        q4QueueLblEl.textContent = q4HasUrgent
          ? "1D 链表已头插: [0]★Urgent → [1]TCB_A → [2]TCB_B"
          : "1D 双向链表队列: tskTCB_queue\nLIST_HEAD → [0] → [1] → [2] (list_add)";
        A.selectNode("q4_queue", false);
        A.updateDiffMirrors(
          q4HasUrgent
            ? "+ list_add(&urgent_tcb->list, &tskTCB_queue);\n~ 原 Slot[0..1] 整体右移至 Slot[1..2]，唤醒 daemon!"
            : "~ 复位 tskTCB_queue 默认 3 槽队列",
          q4HasUrgent ? "Slot[0]=Urgent(kref+3) -> Slot[1]=TCB_A -> Slot[2]=TCB_B" : "Slot[0]=TCB_A -> Slot[1]=TCB_B -> Slot[2]=TCB_C"
        );
      };
    },
    steps: [
      { chip: "1. 滑道入队", node: "q4_queue", activeIds: ["q4_queue"], caption: "ioctl(SUBMIT_TASK) 把 TCB 投入优先滑道即刻返回或触发等待信号。" },
      { chip: "2. 转臂选核并发", node: "q4_daemon", activeIds: ["q4_daemon", "q4_cores"], caption: "daemon 线程探测 Core0/1 空闲位图，平行投喂两颗芯粒并点亮 Wait-Link 环。" },
      { chip: "3. PM 护盾无锁升频", node: "q4_pmrun", activeIds: ["q4_pmrun", "q4_guard"], caption: "在六角递归锁保护下无冲突唤醒至 RUN 态满频运行。" },
      { chip: "4. IRQ 信标与降频", node: "q4_pmidle", activeIds: ["q4_cores", "q4_pmidle", "q4_pmoff"], caption: "drv_irq_handler 完成唤醒后，转盘指针按 200ms 超时平滑退回 IDLE / OFF。" },
    ],
  });

  // ===========================================================================
  // 问 5 · 排障黑匣子 + WebGL 画布内真实 3D 无损递归结构体空间塔 (#struct-layer)
  // ===========================================================================
  const st5 = A.makeStage(5, [0.0, 16.0, 34.4], [0, 2.4, 0]);
  A.wireStageInteractions(5);

  const q5DiagGrp = new THREE.Group(); st5.scene.add(q5DiagGrp);
  const q5TowerGrp = new THREE.Group(); q5TowerGrp.visible = false; st5.scene.add(q5TowerGrp);
  const structLayerEl = document.getElementById("struct-layer");

  const q5Mount = (id, x, y, z, mesh, yOffset, label, cls, meta) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.add(mesh); q5DiagGrp.add(g);
    A.registerNode(5, { id, mesh: g, label, cls: `${cls} box-top`, yOffset, dragGroup: g, dragKey: `q5_${id}`, meta });
    return { g, m: mesh };
  };

  // Diag View: Blackbox Beacon + Profile Bars + Fault Cards + 8 Monolith Summary Nodes
  q5Mount("q5_hang", -7.4, 2.2, -2.0, makeBox(3.1, 1.0, 2.0, 0xfb7185, 0.38), 0.85, "Hang Dump 黑匣子\ncmdbuf/MMU/AHB/SoftReset", "rose", {
    title: "NPU 挂死现场转储与软复位恢复", prov: "vip_drv_debug.c + nbg_lk_debug.c", provKey: "upstream",
    snippetKey: "drv_debug", chainKeys: ["q5:diag"],
    desc: "硬件超时未返回 IRQ 时转储问题 cmdbuf 字节码、MMU 页表与 AHB 状态并做核心软复位。",
  });
  q5Mount("q5_dbgfs", -7.5, 0.5, 2.7, makeWaveBars(8, 3.0, 0x38bdf8), 1.3, "debugfs / Profiling 探针\nvip_info · vip_profile · BW", "", {
    title: "Linux Debugfs 实测节点", prov: "vip_drv/src/os/linux/vip_drv_os_debug.c", provKey: "upstream",
    snippetKey: "drv_debug", chainKeys: ["q5:diag"],
    kv: [["sysfs/debugfs", "/sys/kernel/debug/viplite/vip_info"], ["性能节点", "vip_profile (总周期/DDR读写带宽)"]],
    desc: "查看实时硬件频率、各核占用率与 DDR 读写字节带宽统计。",
  });
  q5Mount("q5_faults", -2.7, 0.8, -0.3, makeBox(2.9, 0.9, 1.9, 0xf59e0b, 0.35), 0.78, "四大高频排障场景\nMMU Fault / KV溢出 / Cache脏", "amber", {
    title: "高频排障与根因对照", prov: "全栈定位", provKey: "tps", chainKeys: ["q5:diag"],
    desc: "1) MMU Fault -> 查 40VA 映射或 Patch；2) KV OOM -> 开启 FILL_PA/滑窗；3) 精度飘 -> 查 OPERATE_CACHE；4) 慢推理 -> 查 CPU 回退段。",
  });

  const stSpecs = [
    ["q5_s_llm",  1.3, 4.4, -2.4, 0x38bdf8, "llm_engine_t\nAcuityLLM 总控", "llm_engine_t"],
    ["q5_s_kv",   5.6, 4.4, -2.4, 0xfbbf24, "vip_llm_kv_cache_t\nPA 增量偏移", "vip_llm_kv_cache_t"],
    ["q5_s_net",  1.2, 2.5,  0.4, 0xa78bfa, "vip_network_t\nNBG 运行时核心", "vip_network_t"],
    ["q5_s_nbg",  4.6, 2.2,  0.9, 0xc084fc, "nbg_fmt_descriptor_t\n16节全格式描述", "nbg_fmt_descriptor_t"],
    ["q5_s_ctx",  8.2, 3.0, -1.6, 0xf97316, "vipdrv_context_t\n内核全局枢纽", "vipdrv_context_t"],
    ["q5_s_tsk",  1.3, 0.7,  3.1, 0x34d399, "vipdrv_task_t\n提交任务节点", "vipdrv_task_t"],
    ["q5_s_mmu",  4.6, 0.6,  3.5, 0x0ea5e9, "vipdrv_mmu_info_t\n40VA 页表树", "vipdrv_mmu_info_t"],
    ["q5_s_mem",  8.2, 1.2,  0.8, 0x10b981, "vipdrv_video_memory_t\n统一显存句柄", "vipdrv_video_memory_t"],
  ];
  stSpecs.forEach(([id, x, y, z, col, lbl, sk]) => {
    q5Mount(id, x, y, z, makeBox(2.4, 0.85, 1.8, col, 0.34), 0.75, lbl, "purple", {
      title: `结构体递归塔：${sk}`, prov: "点击「进入 3D 结构体塔」可在画布中展开完整 C/C++ 字段并向右生长子塔", provKey: "upstream",
      structKey: sk, chainKeys: [`struct:${sk}`],
      desc: `真实 C/C++ 定义 (${(A.MANIFEST.structs[sk] || {}).fields?.length || 0} 个实测字段)。`,
    });
  });
  const sPipe = addPipeCurve(q5DiagGrp, [[1.3, 4.4, -2.4], [5.6, 4.4, -2.4], [1.2, 2.5, 0.4], [4.6, 2.2, 0.9], [1.3, 0.7, 3.1], [8.2, 3.0, -1.6], [4.6, 0.6, 3.5], [8.2, 1.2, 0.8]], 0xa78bfa, 0.045, 0.35);

  // In-Canvas 3D Recursive Struct Towers Mode (true WebGL monoliths + .q5-sc-card + Tube arcs!)
  let q5TowerMode = false;
  let q5Chain = ["vip_network_t", "nbg_fmt_descriptor_t", "nbg_desc_operation_t"];
  const q5TowerAnchors = [];

  const esc = s => String(s || "").replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));

  function renderQ5Towers() {
    structLayerEl.innerHTML = "";
    while (q5TowerGrp.children.length) q5TowerGrp.remove(q5TowerGrp.children[0]);
    q5TowerAnchors.length = 0;
    if (!q5TowerMode) return;

    const n = q5Chain.length;
    const stepX = n <= 2 ? 10.6 : 9.0;
    const startX = -((n - 1) * stepX) / 2;

    q5Chain.forEach((sk, idx) => {
      const def = A.MANIFEST.structs[sk];
      if (!def) return;
      const x = startX + idx * stepX;
      const tower = new THREE.Mesh(
        new THREE.BoxGeometry(6.6, 11.4, 0.9),
        new THREE.MeshStandardMaterial({
          color: idx === 0 ? 0x0c4a6e : 0x451a03,
          emissive: idx === 0 ? 0x0284c7 : 0xb45309,
          emissiveIntensity: 0.28, transparent: true, opacity: 0.72
        })
      );
      tower.position.set(x, 6.0, 0);
      q5TowerGrp.add(tower);
      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(6.9, 0.4, 1.15),
        new THREE.MeshStandardMaterial({ color: idx === 0 ? 0x38bdf8 : 0xfbbf24, emissive: idx === 0 ? 0x38bdf8 : 0xfbbf24, emissiveIntensity: 0.65 })
      );
      cap.position.set(x, 11.9, 0);
      q5TowerGrp.add(cap);

      if (idx > 0) {
        const px = startX + (idx - 1) * stepX;
        const arc = new THREE.CatmullRomCurve3([new THREE.Vector3(px + 3.3, 7.0, 0.5), new THREE.Vector3((px + x) / 2, 9.2, 2.2), new THREE.Vector3(x - 3.3, 7.0, 0.5)]);
        q5TowerGrp.add(new THREE.Mesh(new THREE.TubeGeometry(arc, 24, 0.11, 8, false), new THREE.MeshBasicMaterial({ color: 0xfbbf24 })));
      }

      const card = document.createElement("div");
      card.className = "q5-sc-card" + (idx > 0 ? " child" : "");
      card.style.width = n >= 4 ? "205px" : "235px";
      card.innerHTML = `
        <div class="q5-sc-head">
          <div class="q5-sc-title"><span class="q5-sc-name">${esc(sk)}</span><button class="tl-btn subtle sc-cls" style="padding:1px 6px;">✕</button></div>
          <div class="q5-sc-loc">📁 ${esc(def.file)}:${def.line}-${def.endLine} (${def.fields.length}字段)</div>
          <div class="q5-sc-role">${esc(def.role)}</div>
        </div>
        <div class="q5-sc-fields">${def.fields.map(f => `
          <div class="q5-sf-row ${f.child ? "has-sub" : ""}" data-sub="${esc(f.child || "")}">
            <div class="q5-sf-top"><span>${esc(f.decl)}</span>${f.child ? `<span class="q5-sf-badge">▸ ${esc(f.child)}</span>` : ""}</div>
            ${f.comment ? `<div class="q5-sf-cmt">// ${esc(f.comment)}</div>` : ""}
          </div>`).join("")}
        </div>`;
      card.querySelector(".sc-cls").onclick = () => {
        q5Chain.splice(idx);
        if (q5Chain.length === 0) setQ5TowerMode(false);
        else renderQ5Towers();
      };
      card.querySelectorAll(".q5-sf-row.has-sub").forEach(r => r.onclick = () => {
        const sub = r.dataset.sub;
        q5Chain.splice(idx + 1);
        if (A.MANIFEST.structs[sub]) q5Chain.push(sub);
        renderQ5Towers();
        A.selectNode("q5_s_net", false);
        A.logEvt(`3D 结构体塔向右递归展开: ${sub}`);
      });
      structLayerEl.appendChild(card);
      q5TowerAnchors.push({ mesh: tower, card });
    });
  }

  function setQ5TowerMode(on, chain) {
    q5TowerMode = on;
    q5DiagGrp.visible = !on;
    q5TowerGrp.visible = on;
    structLayerEl.style.display = on ? "block" : "none";
    document.getElementById("l5").style.display = on ? "none" : "block";
    document.getElementById("s5").style.display = on ? "none" : "block";
    if (chain) q5Chain = [...chain];
    if (on) {
      st5.flyTo = { cam: new THREE.Vector3(0, 7.0, 34.5), tgt: new THREE.Vector3(0, 5.8, 0) };
      renderQ5Towers();
    } else {
      st5.flyTo = { cam: new THREE.Vector3(...st5.defCam), tgt: new THREE.Vector3(...st5.defTarget) };
      renderQ5Towers();
    }
    const bT = document.getElementById("q5-b-towers");
    if (bT) bT.classList.toggle("warn-active", on);
  }

  A.projectHooks.push({
    qIdx: 5,
    tick: (s) => {
      if (!q5TowerMode) return;
      const w = s.host.clientWidth, h = s.host.clientHeight;
      if (w < 10 || h < 10) return;
      const v = new THREE.Vector3();
      q5TowerAnchors.forEach(({ mesh, card }) => {
        mesh.getWorldPosition(v); v.project(s.cam);
        if (v.z > 1) { card.style.display = "none"; return; }
        card.style.display = "flex";
        card.style.left = `${((v.x * 0.5 + 0.5) * w).toFixed(1)}px`;
        card.style.top = `${((-v.y * 0.5 + 0.5) * h).toFixed(1)}px`;
      });
    },
  });

  A.registerQuestion(5, {
    badge: "Q5 / 故障黑匣与 22 结构体 3D 递归塔",
    ask: "上层业务与驱动出问题时怎么定位？核心 C/C++ 结构体之间到底如何逐层嵌套？",
    why: "左区提供 Hang Dump / Debugfs 实时诊断；点击「🏛 3D 结构体递归展开塔」更可在画布内把结构体竖成玻璃高塔，所有真实字段原样列出，点任意指针字段向右生长子塔！",
    legend: [
      ["#fb7185", "Hang Dump & 软复位"],
      ["#38bdf8", "debugfs & LLM 结构体"],
      ["#f59e0b", "高频排障自查指南"],
      ["#a78bfa", "NBG & 内核核心结构体塔"],
      ["#34d399", "Task / MMU / VideoMemory"],
    ],
    defaultNode: "q5_s_net",
    onEnter: () => setQ5TowerMode(false),
    buildSimUI: (box) => {
      box.innerHTML = `
        <div class="sec-title">Q5 3D 结构体空间塔 & 排障切换</div>
        <button id="q5-b-towers" class="sync-btn">🏛 进入 3D 结构体递归展开塔<span class="sub-lbl">点字段向右生长子塔 (带发光金弧)</span></button>
        <div class="btn-row-3">
          <button data-sc="vip_network_t,nbg_fmt_descriptor_t,nbg_desc_operation_t" class="q5-pre">CV NBG 链</button>
          <button data-sc="llm_engine_t,llm_phase_info_t,llm_network_t" class="q5-pre">LLM 链</button>
          <button data-sc="vipdrv_context_t,vipdrv_device_t,vipdrv_mmu_info_t" class="q5-pre">内核驱动链</button>
        </div>
        <div class="btn-row" style="margin-top:3px;">
          <button id="q5-b-fault" class="danger">🚨 Hang 超时模拟<span class="sub-lbl">切回排障视图</span></button>
          <button id="q5-b-prof" class="primary">📊 Debugfs Profile<span class="sub-lbl">vip_info/bw</span></button>
        </div>
      `;
      box.querySelector("#q5-b-towers").onclick = () => setQ5TowerMode(!q5TowerMode);
      box.querySelectorAll(".q5-pre").forEach(b => b.onclick = () => setQ5TowerMode(true, b.dataset.sc.split(",")));
      box.querySelector("#q5-b-fault").onclick = () => {
        setQ5TowerMode(false);
        A.selectNode("q5_hang", false);
        A.updateDiffMirrors(
          "! WAIT_TASK timeout -> drv_hang_dump()\n+ 1. Dump NPU cmdbuf & PA/40VA page table\n+ 2. Dump AHB / DMA / MMU fault status regs\n+ 3. vipdrv_hw_reset() -> signal VIP_ERROR_TIMEOUT",
          "cat /sys/kernel/debug/viplite/vip_info\n[viplite] core0=IDLE cmd_hung=0x001a0400 reset=OK"
        );
      };
      box.querySelector("#q5-b-prof").onclick = () => {
        setQ5TowerMode(false);
        A.selectNode("q5_dbgfs", false);
        A.updateDiffMirrors(
          "+ vipdrv_debug_create_fs(): /sys/kernel/debug/viplite/{vip_info, vip_profile}\n+ 记录: inference_time, total_cycle, total_read/write DDR bytes",
          "cat /sys/kernel/debug/viplite/vip_profile\ntask_id=12 core=0..1 time=14.2ms read_bw=1.8GB/s"
        );
      };
    },
    steps: [
      { chip: "1. Hang Dump 现场", node: "q5_hang", activeIds: ["q5_hang"], onStep: () => setQ5TowerMode(false), caption: "硬件超时先保护性转储物理 cmdbuf 与 MMU 页表，再软复位 NPU 避免整卡死。" },
      { chip: "2. debugfs 带宽剖析", node: "q5_dbgfs", activeIds: ["q5_dbgfs", "q5_faults"], onStep: () => setQ5TowerMode(false), caption: "通过 vip_info / vip_profile 定位 DDR 带宽、CPU Hook 回退或 KV-Cache 扩页耗时。" },
      { chip: "3. 3D CV/LLM 结构体塔", node: "q5_s_llm", activeIds: ["q5_s_llm", "q5_s_kv"], onStep: () => setQ5TowerMode(true, ["llm_engine_t", "llm_phase_info_t", "llm_network_t"]), caption: "画布内竖起 3D 递归结构体空间塔：点击字段成员右侧金黄色标签即可向右衍生子结构体塔。" },
      { chip: "4. 3D 内核驱动结构体塔", node: "q5_s_ctx", activeIds: ["q5_s_ctx", "q5_s_mmu"], onStep: () => setQ5TowerMode(true, ["vipdrv_context_t", "vipdrv_device_t", "vipdrv_mmu_info_t"]), caption: "无损直读 vipdrv_context_t -> vipdrv_device_t -> vipdrv_mmu_info_t 全部真实内核字段。" },
    ],
  });

  A.boot();
})();
