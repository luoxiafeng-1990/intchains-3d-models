(() => {
  "use strict";
  const A = window.VIPLITE_APP;
  const {
    makeBox, makeCylinder, addGlassDeck, addPipeCurve,
    makeChipDie, makeDiskStack, makeGridMatrix, makeFunnel, makeGearRotor, makeWaveBars,
    makeOrthoBranch
  } = A;

  // ===========================================================================
  // 问 0 · Makefile 编译 DAG 与六层全栈 3D 硬件/软件建筑数字孪生
  // ===========================================================================
  const st0 = A.makeStage(0, [18.2, 18.4, 38.6], [0, 6.2, 0]);
  A.wireStageInteractions(0);

  let q0Exploded = false;
  const q0Decks = [];
  const deckSpecs = [
    { y: 12.5, dy: 16.0, col: 0x34d399, lbl: "L5 业务入口与双上层生态", prov: "ta-runtime / vpm_run / AcuityLLM CLI" },
    { y: 10.0, dy: 12.8, col: 0x38bdf8, lbl: "L4 多模态前置与 vip_llm 编排", prov: "processor / tokenizer / PhaseInitializer" },
    { y:  7.5, dy:  9.6, col: 0xa78bfa, lbl: "L3 libNBGlinker.so + nbg_fmt", prov: "NBGv2 解析 · 分段 · 40VA Patch · Group · LLM" },
    { y:  5.0, dy:  6.4, col: 0x0ea5e9, lbl: "L2 libVIPhal.so & 构建配置", prov: "ioctl 封包 · viplite-9200o.mk · Kbuild" },
    { y:  2.5, dy:  3.2, col: 0xf59e0b, lbl: "L1 vipcore.ko Linux 内核驱动", prov: "vendor/tps · 40VA MMU · parallel_sync · PM" },
    { y:  0.2, dy:  0.0, col: 0xf97316, lbl: "L0 NPU 硅片与内存", prov: "Core0/Core1 芯片 · VIP-SRAM · heap-exclusive" },
  ];

  deckSpecs.forEach((ds, idx) => {
    const d = addGlassDeck(st0.scene, 19.2, 9.6, ds.y, ds.col, 0.11);
    q0Decks.push({ grp: d, baseY: ds.y, expY: ds.dy });
    const marker = makeBox(0.5, 0.28, 0.5, ds.col, 0.65);
    marker.position.set(-9.5, 0.22, 4.7);
    d.add(marker);
    A.registerNode(0, {
      id: `q0_deck_${idx}`, mesh: marker, label: ds.lbl, cls: "deck-lbl", yOffset: 0.42,
      meta: {
        title: ds.lbl, prov: ds.prov, provKey: idx === 1 ? "llm" : idx === 0 ? "caller" : idx === 4 ? "tps" : "upstream",
        snippetKey: idx === 3 ? "mk_top" : undefined,
        desc: `Viplite 全栈第 ${6 - idx} 层。可点击“分层爆炸展开”拉开 6 层三维间距观察跨层信号流。`,
      },
    });
  });

  const mountMesh = (deckIdx, id, x, yLocal, z, mesh, yOffset, label, cls, meta) => {
    const grp = new THREE.Group();
    grp.position.set(x, yLocal, z);
    grp.add(mesh);
    q0Decks[deckIdx].grp.add(grp);
    A.registerNode(0, {
      id, mesh: grp, label, cls: `${cls} box-top`, yOffset,
      dragGroup: grp, dragKey: `q0_${id}`, meta,
    });
    return grp;
  };

  // L5 (deck 0)
  mountMesh(0, "q0_ta", -6.2, 0.52, -1.2, makeBox(3.6, 0.85, 2.1, 0x34d399, 0.36), 0.72, "ta-runtime + model-hub\nCV .nb 视觉调用入口", "green", {
    title: "下游 CV 生态：ta-runtime / model-hub (EA65xxRuntime)",
    prov: "外部调用方 (packages/ta-runtime & model-hub)", provKey: "caller",
    structKey: "vip_network_t", snippetKey: "ta_entry", chainKeys: ["pipe:cv"],
    kv: [["依赖库", "libNBGlinker.so + libVIPhal.so"], ["入口", "ta_runtime_load_model()"]],
    desc: "视觉与 YOLO/检测业务通过 libta_runtime.so 调起 vip_create_network / vip_run_network 运行单张或 Group 合批 .nb 模型。",
  });
  mountMesh(0, "q0_vpm", 0.0, 0.50, -1.6, makeBox(2.7, 0.8, 1.9, 0x10b981, 0.34), 0.68, "vpm_run / vpm_init\nebf_loader 验证工具", "green", {
    title: "原生命令行工具：vpm_run · vpm_init · ebf_main",
    prov: "Vivante 上游验证工具 (vpm_run/vpm_run.c)", provKey: "upstream",
    snippetKey: "vpm_run", chainKeys: ["pipe:cv"],
    kv: [["Makefile", "vpm_run/makefile.linux"], ["输出", "bin_r/vpm_run, vpm_init, ebf_main"]],
    desc: "不依赖上层 SDK 直接验收 NBG 精度、Profiling 周期/带宽及 Group/EBF 权重分块按需加载。",
  });
  mountMesh(0, "q0_acuity", 6.2, 0.52, -1.2, makeBox(4.0, 0.85, 2.1, 0x38bdf8, 0.36), 0.72, "AcuityLLM_Runtime (libacuityllm_rt.so)\n5大 CLI: chat/asr/image/sd/tts", "", {
    title: "AcuityLLM_Runtime CMake 总入口",
    prov: "LLM/多模态扩展层 (AcuityLLM_Runtime/CMakeLists.txt)", provKey: "llm",
    snippetKey: "acuity_init", chainKeys: ["pipe:llm"],
    kv: [["编译系统", "CMake (C++17 Release)"], ["产出", "libacuityllm_rt.so + 5 CLI + vpm-llm-run"]],
    desc: "统一封装纯文本 LLM、Qwen-VL 视觉问答、Whisper/Qwen3-ASR 语音识别、OuteTTS 与 SDXL 生图 C API。",
  });

  // L4 (deck 1)
  mountMesh(1, "q0_proctok", -4.8, 0.48, 0.8, makeWaveBars(9, 3.8, 0x38bdf8), 1.35, "processor + tokenizer + ICU\n9模态前端 · 14族分词/模板", "", {
    title: "多模态前处理与分词层：processor & tokenizer",
    prov: "LLM 多模态扩展 (AcuityLLM_Runtime/{processor,tokenizer})", provKey: "llm",
    snippetKey: "proc_factory", chainKeys: ["pipe:llm"],
    kv: [["静态库", "libprocessor.a + libfeature-extractor.a + libacuity-llm-tokenizer.a"], ["外部依赖", "cJSON + ICU 72.1 (+eigen/stb/libjpeg-turbo/OpenNMT)"]],
    desc: "用频谱/图像切片栅格化音视频并经 TokenizerIntf + ChatTemplate 合成为整数 token_ids。",
  });
  mountMesh(1, "q0_vipllm", 4.8, 0.52, 0.8, makeBox(4.4, 0.82, 2.1, 0x6366f1, 0.35), 0.68, "libviplite_llm.so / libvipllm.a\nPhase工厂 · PA KV-Cache · CPU Gather", "purple", {
    title: "vip_llm 核心执行引擎",
    prov: "LLM 核心编排 (vip_llm/vip_llm_*.cc)", provKey: "llm",
    structKey: "llm_engine_t", snippetKey: "phase_factory", chainKeys: ["pipe:llm"],
    kv: [["入口工厂", "PhaseInitializerFactory::create"], ["关键创新", "LOCK_VA+FILL_PA KV扩页 · Weight-Tie CPU解码"]],
    desc: "串联 ViT/Prefill/Decode/SDXL 多 NBG 阶段，管好动态 PA KV-Cache、GDN Ping-Pong 与 CPU Embedding/RoPE/采样。",
  });

  // L3 (deck 2)
  mountMesh(2, "q0_nbgfmt", -6.0, 0.2, 0.0, makeDiskStack([
    { y: 0.25, h: 0.28, r: 1.3, col: 0x7c3aed },
    { y: 0.65, h: 0.28, r: 1.25, col: 0xa78bfa },
    { y: 1.05, h: 0.25, r: 1.15, col: 0xfbbf24 },
  ]), 1.45, "nbg_fmt/\n'VPMN' 16张动态表切片", "purple", {
    title: "NBG v1/v2 格式解析器 (nbg_fmt_v2.c)",
    prov: "Vivante NBG Format Parser", provKey: "upstream",
    structKey: "nbg_fmt_descriptor_t", snippetKey: "nbg_parse", chainKeys: ["pipe:cv", "pipe:llm"],
    desc: "将 .nb 二进制切片解析为 64B 固定头与 16 张动态表，组装为 nbg_fmt_descriptor_t。",
  });
  mountMesh(2, "q0_linker", 0.0, 0.52, 0.0, makeBox(4.0, 0.85, 2.2, 0x8b5cf6, 0.35), 0.72, "libNBGlinker.so\n分段 · VIP-SRAM · 40VA Patch · Coeff", "purple", {
    title: "核心用户态链接运行时：libNBGlinker.so",
    prov: "Vivante Core (nbg_linker/makefile.linux)", provKey: "upstream",
    structKey: "vip_network_t", snippetKey: "nbg_prepare", chainKeys: ["pipe:cv", "pipe:llm"],
    kv: [["编译开关", "ENABLE_LLM=1 开启 llm/*.c"], ["核心流程", "vip_create -> vip_prepare -> vip_run"]],
    desc: "切分 NPU/CPU 段、去重 coeff_header、填补 40-bit VA 偏移并下发任务。",
  });
  mountMesh(2, "q0_llmlk", 6.0, 0.52, 0.0, makeBox(3.2, 0.8, 2.0, 0xc084fc, 0.34), 0.68, "nbg_linker/llm + group\n多Phase串联 · 合批提交", "purple", {
    title: "NBG LLM/Group 扩展 (nbg_llm.c & nbg_lk_group.c)",
    prov: "LLM + Group 模式扩展 (ENABLE_LLM=1)", provKey: "llm",
    structKey: "vip_group_t", snippetKey: "nbg_llm", chainKeys: ["pipe:llm", "pipe:cv"],
    desc: "把多 NBG 打包成 vip_llm_create_task_t 或 vip_group_t，并暴露 lm_head 解压缩权重排布。",
  });

  // L2 (deck 3)
  mountMesh(3, "q0_hal", -4.4, 0.50, 0.0, makeBox(4.2, 0.82, 2.1, 0x0ea5e9, 0.34), 0.68, "libVIPhal.so (vip_hal/src)\nopen/ioctl · lock_va · Cache维护", "", {
    title: "用户态 HAL 桥梁：libVIPhal.so",
    prov: "Vivante HAL (vip_hal/src/makefile.linux)", provKey: "upstream",
    driverKey: "viphal", snippetKey: "mk_linker", chainKeys: ["pipe:cv", "pipe:llm", "pipe:drv"],
    desc: "封装 alloc / lock_va / submit / flush_cache 为 ioctl 调用走进 /dev/vipcore。",
  });
  mountMesh(3, "q0_mkdag", 4.6, 0.52, 0.0, makeGearRotor(1.15, 0x0284c7), 1.0, "Makefile 总控开关链\n40BITVA=1 · LLM=1 · VENDOR=tps", "amber", {
    title: "构建 DAG 总控：viplite-9200o.mk & makefile.linux.def",
    prov: "TPS/Buildroot 集成配置", provKey: "tps",
    snippetKey: "mk_top", chainKeys: ["pipe:drv"],
    kv: [["BUILDTYPE", "release (DEBUG=0)"], ["ENABLE_40BITVA", "1 (vpmdENABLE_MMU=1)"], ["ENABLE_LLM", "1"]],
    desc: "一根顶层 Makefile 同时统领 Kbuild (vipcore.ko)、libVIPhal.so、libNBGlinker.so 与 AcuityLLM CMake。",
  });

  // L1 (deck 4)
  mountMesh(4, "q0_kcore", -4.8, 0.52, 0.0, makeBox(4.4, 0.85, 2.2, 0xf59e0b, 0.34), 0.72, "vipcore.ko + vendor/tps\n/dev/vipcore · DT探测 · DualBus", "amber", {
    title: "Linux 内核模块：vipcore.ko & vendor/tps 平台层",
    prov: "TPS 平台定制 (vendor/tps/vip_drv_device_platform.c)", provKey: "tps",
    driverKey: "vipcore", structKey: "vipdrv_context_t", snippetKey: "tps_probe", chainKeys: ["pipe:drv", "pipe:cv", "pipe:llm"],
    kv: [["设备节点", "/dev/vipcore (miscdevice)"], ["DT 兼容", "\"tps,npu\" + memory-region"]],
    desc: "Kbuild 以 VENDOR_NAME=tps 编译进 vendor/tps/：完成 cluster0/1 调压、Dual-Bus 配比，并暴露 28 路 ioctl 分发。",
  });
  mountMesh(4, "q0_ksched", 4.8, 0.52, 0.0, makeBox(4.4, 0.85, 2.2, 0xd97706, 0.34), 0.72, "MMU 40VA · parallel_sync · PM FSM\n11分配器 · daemon工作线程", "amber", {
    title: "内核调度、40VA 页表与电源状态机",
    prov: "Vivante 内核核心 (vip_drv/src/{memory,task}, vip_drv_pm.c)", provKey: "upstream",
    structKey: "vipdrv_mmu_info_t", snippetKey: "parallel_sync", chainKeys: ["pipe:drv"],
    desc: "维护 MTLB->STLB 二级 40-bit MMU，管理 11 类分配器；daemon 线程分派双核并联动 6 态 PM FSM。",
  });

  // L0 (deck 5): Dual Physical NPU Dies + VIP-SRAM Bank + DDR Stack
  const dualDies = new THREE.Group();
  const d0 = makeChipDie(1.75, 1.85, 0xf97316, 0xfbbf24); d0.position.set(-1.1, 0, 0);
  const d1 = makeChipDie(1.75, 1.85, 0xea580c, 0xfbbf24); d1.position.set( 1.1, 0, 0);
  dualDies.add(d0, d1);
  mountMesh(5, "q0_silicon", -3.4, 0.12, 2.0, dualDies, 0.78, "NPU Core0 / Core1 双芯粒\nNN · TP · SH · Wait-Link + IRQ", "orange", {
    title: "EA6530 NPU 双核物理集群",
    prov: "硬件物理硅片", provKey: "tps",
    structKey: "vipdrv_hardware_t", snippetKey: "drv_intf", chainKeys: ["pipe:drv", "pipe:cv", "pipe:llm"],
    desc: "两颗独立 NPU 核心通过 Wait-Link 环读取指令并以中断上报完成，既可单核独立运行也可双核协同。",
  });
  mountMesh(5, "q0_sram", 1.5, 0.14, 0.4, makeGridMatrix(2, 4, 0.55, 0.14, 0xfbbf24, 0.42), 0.78, "VIP-SRAM / AXI-SRAM\n片上高速系数与中间缓冲", "orange", {
    title: "NPU 片上 SRAM 阵列",
    prov: "硬件片上存储", provKey: "upstream",
    structKey: "nbg_desc_memory_info_t", chainKeys: ["pipe:cv", "pipe:llm"],
    desc: "MMU 开启时在页表中预留独立区间；vip_prepare_network 支持热点权重预加载进 VIP-SRAM 降带宽。",
  });
  mountMesh(5, "q0_dram", 6.1, 0.1, -1.2, makeDiskStack([
    { y: 0.22, h: 0.26, r: 1.5, col: 0xc2410c },
    { y: 0.56, h: 0.26, r: 1.45, col: 0xea580c },
    { y: 0.90, h: 0.26, r: 1.4, col: 0xf59e0b },
  ]), 1.35, "heap-exclusive + 40VA 页池\n权重 · KV-Cache 4KB 动态页", "orange", {
    title: "物理 DDR 预留独占堆与动态页池",
    prov: "TPS DTS reserved-memory", provKey: "tps",
    structKey: "vipdrv_video_memory_t", snippetKey: "vidmem_alloc", chainKeys: ["pipe:drv", "pipe:llm"],
    desc: "DTS memory-region 交给 heap-exclusive（默认配置 0x180000000 基址），KV-Cache 则用 LOCK_VA+FILL_PA 动态扩页。",
  });

  // Cross-layer Dataflow & Build Spine Pipes
  const pipeCv = addPipeCurve(st0.scene, [[-6.2, 12.6, -1.2], [-6.0, 7.8, 0.0], [-4.4, 5.2, 0.0], [-4.8, 2.7, 0.0], [-3.9, 0.6, 2.3]], 0x34d399, 0.06, 0.45);
  const pipeLlm = addPipeCurve(st0.scene, [[6.2, 12.6, -1.2], [4.8, 10.2, 0.8], [6.0, 7.7, 0.0], [0.0, 5.2, 0.0], [4.8, 2.7, 0.0], [6.1, 0.6, -1.2]], 0x38bdf8, 0.06, 0.45);
  const pipeMk1 = addPipeCurve(st0.scene, [[4.6, 5.2, 0.0], [4.8, 2.7, 0.0]], 0xfbbf24, 0.04, 0.35);
  const pipeMk2 = addPipeCurve(st0.scene, [[4.6, 5.2, 0.0], [0.0, 7.7, 0.0], [4.8, 10.2, 0.8]], 0xfbbf24, 0.04, 0.35);

  const orbCv = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), new THREE.MeshBasicMaterial({ color: 0x34d399 }));
  const orbLlm = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  st0.scene.add(orbCv, orbLlm);
  let q0FlowMode = 0, q0BuildTreeMode = false, q0TreeFilter = "all";

  // Canonical Prefab 5: Collapsible Wooden Makefile x .ko/.so Compiled-vs-Gray Build Tree
  const buildTreeGrp = new THREE.Group(); buildTreeGrp.visible = false; st0.scene.add(buildTreeGrp);
  const treeDynMeshes = new THREE.Group(); buildTreeGrp.add(treeDynMeshes);

  const Q0_MK_COLLECTORS = [
    { id: "vipcore", x: 5.8, y: 4.1, col: 0xf59e0b, lbl: "vipcore.ko\n[Kbuild · 驱动模块]" },
    { id: "libVIPhal", x: 5.8, y: 1.4, col: 0x0ea5e9, lbl: "libVIPhal.so\n[Make · 用户态 HAL]" },
    { id: "libNBGlinker", x: 5.8, y: -1.3, col: 0xa78bfa, lbl: "libNBGlinker.so\n[Make · NBG/LLM链接]" },
    { id: "libacuity", x: 5.8, y: -4.0, col: 0x38bdf8, lbl: "libacuityllm_rt.so\n[CMake · +viplite_llm.so]" },
  ];
  const collectorPos = {};
  Q0_MK_COLLECTORS.forEach(c => {
    const cg = new THREE.Group(); cg.position.set(c.x, c.y, 0); buildTreeGrp.add(cg);
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(3.0, 1.08, 0.72),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: c.col, emissiveIntensity: 0.38, roughness: 0.35 })
    );
    box.add(new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: c.col })));
    cg.add(box);
    collectorPos[c.id] = new THREE.Vector3(c.x - 1.5, c.y, 0);
    A.registerNode(0, {
      id: `q0_col_${c.id}`, mesh: cg, label: c.lbl, cls: "box-top", yOffset: 0.75,
      meta: { title: `链接产物: ${c.id}`, prov: "viplite-9200o.mk release_install/", provKey: c.id === "libacuity" ? "llm" : c.id === "vipcore" ? "tps" : "upstream", desc: `由对应目录已编译的 .o 静态归档与动态链接产出：${c.lbl.replace("\n", " ")}` },
    });
  });

  const Q0_MK_DIRS = [
    {
      id: "d_vendor", name: "vendor/ (VENDOR_NAME=tps)", expanded: true, collector: "vipcore",
      files: [
        { id: "f_tps", name: "tps/vip_drv_device_platform.c → .o", compiled: true, col: 0x22d3ee, collector: "vipcore", desc: "VENDOR_NAME=tps 选中并编入 vipcore.ko：解析 \"tps,npu\" DTS 与 Dual-Bus 配比。" },
        { id: "f_vother", name: "allwinner/ · intchain/ · freescale/ [灰]", compiled: false, col: 0x475569, collector: "vipcore", desc: "未编译对比：因 VENDOR_NAME=tps（非 allwinner/intchain），Kbuild 不编入这些厂商文件。" },
      ],
    },
    {
      id: "d_drv", name: "vip_drv/src/Kbuild [核心驱动]", expanded: true, collector: "vipcore",
      files: [
        { id: "f_drvcore", name: "vip_drv_main.c + vip_drv_interface.c → .o", compiled: true, col: 0x10b981, collector: "vipcore", desc: "注册 misc_register(/dev/vipcore) 与 28 路 ioctl 分发总机。" },
        { id: "f_drvmmu", name: "memory/vip_drv_mmu.c (40BITVA=1)", compiled: true, col: 0x10b981, collector: "vipcore", desc: "ENABLE_40BITVA=1 开启 MTLB->STLB 二级 40-bit MMU 与延迟扩页。" },
        { id: "f_drvtask", name: "task/vip_drv_task_parallel_sync.c → .o", compiled: true, col: 0x10b981, collector: "vipcore", desc: "编译双核异步调度与 tskTCB_queue 守护线程。" },
        { id: "f_drvos", name: "os/NuttX/ · os/freeRTOS/ [灰]", compiled: false, col: 0x475569, collector: "vipcore", desc: "未编译对比：当前为 Linux Kbuild 构建，RTOS 移植层保持灰显未编。" },
      ],
    },
    {
      id: "d_hal", name: "vip_hal/src/makefile.linux [用户态HAL]", expanded: false, collector: "libVIPhal",
      files: [
        { id: "f_halos", name: "vip_hal_os.c + user_mem.c → libVIPhal.so", compiled: true, col: 0x0ea5e9, collector: "libVIPhal", desc: "封装 open/ioctl 与用户态 VA/DMA-BUF 句柄映射。" },
        { id: "f_haldbg", name: "vip_hal_debug_stub.c [BUILDTYPE=release 灰]", compiled: false, col: 0x475569, collector: "libVIPhal", desc: "未编译对比：Release 构建关闭调试存根，仅产出精简版 libVIPhal.so。" },
      ],
    },
    {
      id: "d_linker", name: "nbg_linker/ + nbg_fmt/ [NBG解析链]", expanded: true, collector: "libNBGlinker",
      files: [
        { id: "f_nbg", name: "nbg_fmt_v2.c + nbg_lk_network.c → .o", compiled: true, col: 0xa78bfa, collector: "libNBGlinker", desc: "解析 'VPMN' Header 与 16 表，分段打补丁并下发执行。" },
        { id: "f_llm", name: "llm/nbg_llm.c (ENABLE_LLM=1) → .o", compiled: true, col: 0x22d3ee, collector: "libNBGlinker", desc: "ENABLE_LLM=1 激活：多 Phase 打包与 LLM 权重排布导出。" },
        { id: "f_sw", name: "software_layers/ [ENABLE_SW=0 灰]", compiled: false, col: 0x475569, collector: "libNBGlinker", desc: "未编译对比：关闭内置软件算子回退路径，由上层 CPU Hook 承接。" },
      ],
    },
    {
      id: "d_acuity", name: "AcuityLLM_Runtime/CMake [C++17]", expanded: false, collector: "libacuity",
      files: [
        { id: "f_accore", name: "processor/ + tokenizer/ + vip_llm/ → .so", compiled: true, col: 0x38bdf8, collector: "libacuity", desc: "CMake C++17 Release 编译多模态前端、分词器及 KV-Cache 编排引擎。" },
      ],
    },
  ];

  const treeX = -7.6;
  const dirObjs = {}, fileObjs = {};
  Q0_MK_DIRS.forEach(d => {
    const dg = new THREE.Group(); buildTreeGrp.add(dg);
    const dBox = makeBox(0.84, 0.46, 0.54, 0xf59e0b, 0.48); dg.add(dBox);
    const el = A.registerNode(0, {
      id: `q0_dir_${d.id}`, mesh: dg, label: `▼ ${d.name}`, cls: "tree-row tree-folder", yOffset: 0.0,
      meta: {
        title: d.name, prov: "Makefile / Kbuild / CMake 目录节点 (点击折叠/展开)", provKey: "tps",
        desc: `当前含 ${d.files.filter(f => f.compiled).length} 个已编译项、${d.files.filter(f => !f.compiled).length} 个未编译灰显 sibling 项。再次点击可折叠或展开子树。`,
        onSelect: () => { d.expanded = !d.expanded; rebuildQ0TreeLayout(); A.logEvt(`${d.expanded ? "展开" : "折叠"}目录 ${d.name}`); },
      },
    });
    dirObjs[d.id] = { grp: dg, box: dBox, el };

    d.files.forEach(f => {
      const fg = new THREE.Group(); buildTreeGrp.add(fg);
      const geom = new THREE.BoxGeometry(0.7, f.compiled ? 0.32 : 0.26, f.compiled ? 0.42 : 0.32);
      const mat = f.compiled
        ? new THREE.MeshStandardMaterial({ color: f.col, emissive: f.col, emissiveIntensity: 0.46, roughness: 0.28 })
        : new THREE.MeshStandardMaterial({ color: 0x334155, emissive: 0x1e293b, emissiveIntensity: 0.14, transparent: true, opacity: 0.38, roughness: 0.48 });
      const fMesh = new THREE.Mesh(geom, mat);
      if (!f.compiled) {
        fMesh.add(new THREE.LineSegments(
          new THREE.EdgesGeometry(geom),
          new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.78 })
        ));
      }
      fg.add(fMesh);
      const fel = A.registerNode(0, {
        id: `q0_file_${f.id}`, mesh: fg, label: (f.compiled ? "├─ " : "└─ ") + f.name,
        cls: f.compiled ? "tree-row" : "tree-row tree-gray", yOffset: 0.0,
        meta: {
          title: f.name, prov: f.compiled ? `已编译 → ${f.collector}` : "未编译 · 灰显对照", provKey: f.compiled ? "upstream" : "tps",
          snippetKey: "mk_top", desc: f.desc,
        },
      });
      fileObjs[f.id] = { grp: fg, el: fel };
    });
  });

  function rebuildQ0TreeLayout() {
    while (treeDynMeshes.children.length) treeDynMeshes.remove(treeDynMeshes.children[0]);
    const rows = [];
    Q0_MK_DIRS.forEach(d => {
      const visFiles = d.files.filter(f => q0TreeFilter === "all" || (q0TreeFilter === "compiled" ? f.compiled : !f.compiled));
      rows.push({ kind: "dir", d, visFiles });
      if (d.expanded) visFiles.forEach(f => rows.push({ kind: "file", d, f }));
    });

    const step = rows.length > 13 ? 0.84 : 0.98;
    const topY = ((rows.length - 1) * step) * 0.5 + 0.4;
    const trunkH = Math.max(3.5, (rows.length - 1) * step + 1.2);
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.15, trunkH, 10),
      new THREE.MeshStandardMaterial({ color: 0x6b472f, emissive: 0x451a03, emissiveIntensity: 0.22 })
    );
    trunk.position.set(treeX, topY - (rows.length - 1) * step * 0.5, 0);
    treeDynMeshes.add(trunk);

    Object.values(fileObjs).forEach(fo => { fo.grp.visible = false; });

    rows.forEach((r, idx) => {
      const y = topY - idx * step;
      if (r.kind === "dir") {
        const doj = dirObjs[r.d.id];
        doj.grp.visible = true;
        doj.grp.position.set(treeX + 1.1, y, 0);
        doj.box.material.color.setHex(r.d.expanded ? 0xf59e0b : 0xb45309);
        doj.el.textContent = `${r.d.expanded ? "▼" : "▶"} ${r.d.name}`;
        treeDynMeshes.add(makeOrthoBranch([[treeX, y, 0], [treeX + 0.68, y, 0]], 0.045, 0x7c583a));
        if (!r.d.expanded && q0TreeFilter !== "gray" && collectorPos[r.d.collector]) {
          const p0 = new THREE.Vector3(treeX + 1.55, y, 0), p2 = collectorPos[r.d.collector];
          const p1 = new THREE.Vector3((p0.x + p2.x) * 0.5, (p0.y + p2.y) * 0.5, 0.55);
          treeDynMeshes.add(new THREE.Mesh(
            new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p0, p1, p2]), 18, 0.036, 6, false),
            new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.45, transparent: true, opacity: 0.6 })
          ));
        }
      } else {
        const foj = fileObjs[r.f.id];
        foj.grp.visible = true;
        foj.grp.position.set(treeX + 2.05, y, 0);
        treeDynMeshes.add(makeOrthoBranch([[treeX + 1.1, y + step * 0.5, 0], [treeX + 1.1, y, 0], [treeX + 1.7, y, 0]], 0.032, r.f.compiled ? 0x8b5a2b : 0x475569));
        if (r.f.compiled && collectorPos[r.f.collector]) {
          const p0 = new THREE.Vector3(treeX + 2.45, y, 0), p2 = collectorPos[r.f.collector];
          const p1 = new THREE.Vector3((p0.x + p2.x) * 0.5, (p0.y + p2.y) * 0.5, 0.45);
          treeDynMeshes.add(new THREE.Mesh(
            new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p0, p1, p2]), 18, 0.03, 6, false),
            new THREE.MeshStandardMaterial({ color: r.f.col, emissive: r.f.col, emissiveIntensity: 0.52, transparent: true, opacity: 0.72 })
          ));
        }
      }
    });
  }
  rebuildQ0TreeLayout();

  function applyQ0Mode(treeOn) {
    q0BuildTreeMode = treeOn;
    q0Decks.forEach(d => { d.grp.visible = !treeOn; });
    [pipeCv.mesh, pipeLlm.mesh, pipeMk1.mesh, pipeMk2.mesh].forEach(p => { p.visible = !treeOn; });
    buildTreeGrp.visible = treeOn;
    const mkBtn = document.getElementById("q0-btn-mk");
    const tfRow = document.getElementById("q0-tf-row");
    if (mkBtn) mkBtn.classList.toggle("warn-active", treeOn);
    if (tfRow) tfRow.style.display = treeOn ? "grid" : "none";
    if (treeOn) {
      rebuildQ0TreeLayout();
      st0.flyTo = { cam: new THREE.Vector3(0.0, 1.4, 31.8), tgt: new THREE.Vector3(0.0, 0.2, 0.0) };
    } else {
      st0.flyTo = { cam: new THREE.Vector3(...st0.defCam), tgt: new THREE.Vector3(...st0.defTarget) };
    }
  }

  A.animHooks.push({
    qIdx: 0,
    tick: (t) => {
      orbCv.visible = !q0BuildTreeMode && q0FlowMode !== 2;
      orbLlm.visible = !q0BuildTreeMode && q0FlowMode !== 1;
      orbCv.position.copy(pipeCv.curve.getPointAt((t * 0.28) % 1));
      orbLlm.position.copy(pipeLlm.curve.getPointAt((t * 0.24 + 0.5) % 1));
    },
  });

  A.registerQuestion(0, {
    badge: "Q0 / 构建 DAG 与六层全景",
    ask: "Viplite 到底解决了什么问题？Makefile 如何编译出从内核到 LLM 的六层全栈？",
    why: "顶层 viplite-9200o.mk 通过 VENDOR_NAME=tps、ENABLE_40BITVA=1、ENABLE_LLM=1 串起 Make/Kbuild 与 CMake 两条构建链；支持在 6 层架构 twin 与同款『可折叠木纹 Makefile × .o/.ko/.so 构建树』间一键切换。",
    legend: [
      ["#34d399", "CV 视觉生态 & 已编译驱动 (.o)"],
      ["#38bdf8", "AcuityLLM 与多模态 / HAL"],
      ["#a78bfa", "nbg_fmt & NBGlinker 核心"],
      ["#fbbf24", "可折叠目录 / Makefile 开关"],
      ["#64748b", "灰显跳过文件 (未激活平台/OS)"],
    ],
    defaultNode: "q0_linker",
    buildSimUI: (box) => {
      box.innerHTML = `
        <div class="sec-title">Q0 互动总控台：6层孪生 × Makefile折叠树</div>
        <div class="btn-row">
          <button id="q0-btn-explode" class="primary">💥 分层爆炸展开<span class="sub-lbl">拉大 6 层 Y 轴距离</span></button>
          <button id="q0-btn-mk" class="sync-btn${q0BuildTreeMode ? " warn-active" : ""}">🪵 Makefile × .o 折叠树<span class="sub-lbl">切换已编译 vs 灰显构建树</span></button>
        </div>
        <div class="btn-row">
          <button id="q0-btn-cv" class="step-btn">🟢 高亮 CV 视觉链路<span class="sub-lbl">ta-runtime → NBGlinker</span></button>
          <button id="q0-btn-llm" class="primary">🔵 高亮 LLM 多模态链<span class="sub-lbl">AcuityLLM → vip_llm → NPU</span></button>
        </div>
        <div class="btn-row-3" id="q0-tf-row" style="display:${q0BuildTreeMode ? "grid" : "none"};">
          <button data-tf="all" class="q0-tf ${q0TreeFilter === "all" ? "warn-active" : ""}">全部对照</button>
          <button data-tf="compiled" class="q0-tf ${q0TreeFilter === "compiled" ? "warn-active" : ""}">仅已编译</button>
          <button data-tf="gray" class="q0-tf ${q0TreeFilter === "gray" ? "warn-active" : ""}">仅灰显跳过</button>
        </div>
        <div class="btn-row-3">
          <button data-pf="0" class="q0-pf warn-active">全部血统</button>
          <button data-pf="1" class="q0-pf">Vivante上游</button>
          <button data-pf="2" class="q0-pf">TPS/LLM</button>
        </div>
      `;
      box.querySelector("#q0-btn-explode").onclick = (e) => {
        if (q0BuildTreeMode) applyQ0Mode(false);
        q0Exploded = !q0Exploded;
        e.currentTarget.classList.toggle("warn-active", q0Exploded);
        box.querySelector("#q0-btn-mk").classList.remove("warn-active");
        box.querySelector("#q0-tf-row").style.display = "none";
        q0Decks.forEach(d => { d.grp.position.y = q0Exploded ? d.expY : d.baseY; });
        A.logEvt(q0Exploded ? "六层建筑已爆炸展开" : "六层建筑已紧凑合拢");
      };
      box.querySelector("#q0-btn-cv").onclick = () => {
        if (q0BuildTreeMode) applyQ0Mode(false);
        box.querySelector("#q0-btn-mk").classList.remove("warn-active");
        box.querySelector("#q0-tf-row").style.display = "none";
        q0FlowMode = 1; A.selectNode("q0_ta", false);
        A.updateDiffMirrors(
          "+ 视觉链路: ta-runtime -> vip_create_network -> vip_prepare_network -> vip_run_network\n+ 编译核心: libNBGlinker.so + libVIPhal.so + vipcore.ko",
          "$ ./vpm_run -s sample.txt\n[NBG] create_network -> parse 'VPMN'\n[HAL] ioctl(SUBMIT_TASK) -> [Core0/1] IRQ Done"
        );
      };
      box.querySelector("#q0-btn-llm").onclick = () => {
        if (q0BuildTreeMode) applyQ0Mode(false);
        box.querySelector("#q0-btn-mk").classList.remove("warn-active");
        box.querySelector("#q0-tf-row").style.display = "none";
        q0FlowMode = 2; A.selectNode("q0_vipllm", false);
        A.updateDiffMirrors(
          "+ 大模型链路: acuityllm_rt -> processor/tokenizer -> vip_llm -> nbg_linker/llm -> vipcore\n+ 关键特性: Phase 串联 + PA KV扩页 + Weight-Tie CPU 解码",
          "$ ./acuity-llm-cli -c config.json\n[Proc] Tokenizer+ChatTemplate -> tokens[N]\n[Phase] Prefill (LOCK_VA+FILL_PA) -> Decode loop"
        );
      };
      box.querySelector("#q0-btn-mk").onclick = (e) => {
        applyQ0Mode(!q0BuildTreeMode);
        e.currentTarget.classList.toggle("warn-active", q0BuildTreeMode);
        box.querySelector("#q0-tf-row").style.display = q0BuildTreeMode ? "grid" : "none";
        q0FlowMode = 0;
        if (q0BuildTreeMode) A.selectNode("q0_dir_d_drv", false);
        else A.selectNode("q0_mkdag", false);
        A.updateDiffMirrors(
          "+ viplite-9200o.mk (BUILDTYPE=release VENDOR_NAME=tps ENABLE_40BITVA=1 ENABLE_LLM=1)\n+   ├─ vip_drv/src/Kbuild        -> vipcore.ko (+ vendor/tps)\n+   ├─ vip_hal/src/makefile.linux -> libVIPhal.so\n+   ├─ nbg_linker/makefile.linux -> libNBGlinker.so (+ nbg_fmt + llm)\n+   └─ AcuityLLM_Runtime/CMake   -> libviplite_llm.so + libacuityllm_rt.so",
          "Buildroot install:\n  release_install/lib/{libVIPhal.so, libNBGlinker.so, libviplite_llm.so, libacuityllm_rt.so}\n  release_install/drivers/vipcore.ko  (单击黄色▼目录可实时折叠/展开!)"
        );
      };
      box.querySelectorAll(".q0-tf").forEach(btn => btn.onclick = () => {
        box.querySelectorAll(".q0-tf").forEach(x => x.classList.remove("warn-active"));
        btn.classList.add("warn-active");
        q0TreeFilter = btn.dataset.tf;
        rebuildQ0TreeLayout();
        A.logEvt(`Makefile 树过滤: ${btn.textContent}`);
      });
      box.querySelectorAll(".q0-pf").forEach(btn => btn.onclick = () => {
        box.querySelectorAll(".q0-pf").forEach(x => x.classList.remove("warn-active"));
        btn.classList.add("warn-active");
        const f = parseInt(btn.dataset.pf, 10);
        A.setProvFilter(f === 2 ? 2 : f);
        A.logEvt(`源码血统过滤: ${btn.textContent}`);
      });
    },
    steps: [
      { chip: "1. Buildroot/Makefile", node: "q0_mkdag", activeIds: ["q0_mkdag"], caption: "顶层 viplite-9200o.mk 传入 VENDOR_NAME=tps、ENABLE_40BITVA=1、ENABLE_LLM=1，联编内核驱动、HAL、NBG Linker 与 AcuityLLM（可点右侧🪵切换木纹折叠构建树）。", onStep: () => applyQ0Mode(false) },
      { chip: "2. 视觉 CV 入口", node: "q0_ta", activeIds: ["q0_ta", "q0_linker"], caption: "model-hub / ta-runtime / vpm_run 直接把离线生成的 .nb 交给 libNBGlinker.so 解析执行。", onStep: () => applyQ0Mode(false) },
      { chip: "3. LLM 多模态入口", node: "q0_acuity", activeIds: ["q0_acuity", "q0_proctok", "q0_vipllm"], caption: "AcuityLLM_Runtime 通过 Processor + Tokenizer 处理图文声输入，由 vip_llm 编排多阶段 NBG 与动态 KV-Cache。", onStep: () => applyQ0Mode(false) },
      { chip: "4. HAL & vipcore.ko", node: "q0_kcore", activeIds: ["q0_hal", "q0_kcore", "q0_ksched", "q0_silicon"], caption: "libVIPhal.so 封装 28 路 ioctl 进入 /dev/vipcore，vendor/tps 探测双核及内存，由 40VA MMU 与工作线程投喂 NPU 双芯粒。", onStep: () => applyQ0Mode(false) },
    ],
  });

  // ===========================================================================
  // 问 1 · CV 业务逻辑：.nb 光盘解剖塔 -> Y型分流铁轨 -> 40VA Patch 齿轮转子 -> 优化装置
  // ===========================================================================
  const st1 = A.makeStage(1, [0.0, 15.8, 33.8], [0, 2.4, 0]);
  A.wireStageInteractions(1);

  const q1Mount = (id, x, y, z, mesh, yOffset, label, cls, meta) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.add(mesh); st1.scene.add(g);
    A.registerNode(1, { id, mesh: g, label, cls: `${cls} box-top`, yOffset, dragGroup: g, dragKey: `q1_${id}`, meta });
    return { g, m: mesh };
  };

  // Left: NBG v2 3D Platter Spire (VPMN)
  q1Mount("q1_hdr", -7.8, 4.9, -1.2, makeDiskStack([{ y: 0.25, h: 0.45, r: 1.45, col: 0xa78bfa }]), 0.9, "Fixed Header 64B\n魔数 'VPMN' · PID", "purple", {
    title: "NBG v2 固定头 (nbg_desc_fixed_header_t)", prov: "nbg_fmt/nbg_fmt_v2.c", provKey: "upstream",
    structKey: "nbg_desc_fixed_header_t", snippetKey: "nbg_parse", chainKeys: ["q1:parse"],
    desc: "校验 magic='VPMN' 与格式版本/目标芯片 PID (EA6530 NPU PID)，确认硬件特征兼容性。",
  });
  q1Mount("q1_meta", -6.6, 3.1, 1.8, makeDiskStack([{ y: 0.22, h: 0.36, r: 1.5, col: 0x8b5cf6 }, { y: 0.65, h: 0.36, r: 1.35, col: 0x6366f1 }]), 1.15, "net_info / mem_info\ninputs / outputs / layers", "purple", {
    title: "网络与内存元信息盘 (nbg_fmt_descriptor_t)", prov: "nbg_fmt/inc/nbg_fmt_descriptor.h", provKey: "upstream",
    structKey: "nbg_fmt_descriptor_t", snippetKey: "nbg_create", chainKeys: ["q1:parse"],
    desc: "读取输入/输出张量量化参数、VIP-SRAM 尺寸与所需 memory pool 大小。",
  });
  q1Mount("q1_tables", -7.8, 0.7, -1.2, makeGridMatrix(2, 4, 0.55, 0.14, 0x7c3aed, 0.4), 0.72, "16 张动态节表\ndyna_io · coeff · load_states", "purple", {
    title: "NBG 16 张动态表光栅", prov: "nbg_fmt/nbg_fmt_v2.c", provKey: "upstream",
    structKey: "nbg_desc_operation_t", chainKeys: ["q1:parse", "q1:patch"],
    desc: "包含 nn_ops、tp_ops、sh_ops、sw_ops、ppu_instr、coeff_header/data、dyna_io_table 与 load_states。",
  });

  // Center: Y-Splitter Prepare Rails + Rotating 40VA Patch Gear + HW Chip vs CPU Hook
  q1Mount("q1_prep", -1.4, 0.5, 2.8, makeBox(3.1, 0.85, 2.0, 0x38bdf8, 0.35), 0.75, "vip_prepare_network\nY型分段分流器", "", {
    title: "核心准备入口：vip_prepare_network()", prov: "nbg_linker/nbg_lk_network.c", provKey: "upstream",
    structKey: "vip_network_t", snippetKey: "nbg_prepare", chainKeys: ["q1:parse", "q1:patch", "q1:exec"],
    desc: "遍历 operations[] 把连续硬件算子编为硬件微码 Segment；若含 CPU 算子则切出独立软件回退段。",
  });
  const segHw = q1Mount("q1_seghw", -2.2, 1.3, -2.5, makeChipDie(2.7, 2.0, 0x34d399, 0x38bdf8), 1.0, "Hardware Segment\nNN / TP / SH 微码执行芯", "green", {
    title: "NPU 硬件指令段", prov: "nbg_linker/nbg_lk_network.c", provKey: "upstream",
    structKey: "nbg_desc_operation_t", chainKeys: ["q1:exec"],
    desc: "收集相邻 NN/TP/SH/PPU 指令并加载 states 配置，送 NPU 单次 Wait-Link 连续执行。",
  });
  q1Mount("q1_segcpu", 2.2, 1.5, -2.5, makeBox(2.6, 0.85, 1.9, 0xfb7185, 0.38), 0.75, "CPU Hook / VIP-SRAM\n软件旁路 + 片上预加载", "rose", {
    title: "CPU 自定义层钩子 & VIP-SRAM 权重预加载", prov: "nbg_linker/nbg_lk_cpu.c", provKey: "upstream",
    structKey: "nbg_desc_memory_info_t", chainKeys: ["q1:exec"],
    desc: "遇不支持算子则暂停硬件链切 CPU 运行 (nbg_lk_cpu.c)；支持将热点系数预加载进 VIP-SRAM。",
  });
  const patchRotor = q1Mount("q1_patch", 1.8, 0.9, 0.4, makeGearRotor(1.3, 0xfbbf24), 0.9, "40VA 运行时 Patch 转子\nnbg_desc_patch_t 改写地址", "amber", {
    title: "40-bit VA 实时填址：network_prepare_patch_info()", prov: "nbg_linker/nbg_lk_network.c", provKey: "tps",
    structKey: "nbg_desc_patch_t", snippetKey: "nbg_patch", chainKeys: ["q1:patch"],
    desc: "把编译期生成的相对偏移按当帧绑定的 VA 实时填进命令流，零重新编译即可切换 IO 缓冲。",
  });

  // Right: Coeff Twin Pillars + MemPool Vat + Group Linked Carts
  const coeffGrp = new THREE.Group();
  const cPillar1 = makeCylinder(0.42, 0.42, 1.6, 0x10b981, 0.4); cPillar1.position.set(-0.6, 0.8, 0);
  const cPillar2 = makeCylinder(0.42, 0.42, 1.6, 0x34d399, 0.4); cPillar2.position.set( 0.6, 0.8, 0);
  coeffGrp.add(cPillar1, cPillar2);
  q1Mount("q1_coeff", 6.8, 3.6, -1.6, coeffGrp, 1.9, "Coeff Header 去重共享\n多实例合并共用只读权重柱", "green", {
    title: "权重系数头共享 (nbg_lk_coeff.c)", prov: "nbg_linker/nbg_lk_coeff.c", provKey: "upstream",
    snippetKey: "nbg_coeff", chainKeys: ["q1:exec"],
    desc: "当两网络/两实例共享同签名 coeff 时直接合二为一复用只读显存（开关关闭时分裂回两根独立权重柱）。",
  });
  const poolNode = q1Mount("q1_pool", 7.8, 1.7, 0.8, makeCylinder(1.25, 1.1, 1.1, 0x0ea5e9, 0.36), 0.95, "Mutex Memory Pool 储池\n互斥阶段共用中间张量", "", {
    title: "Memory Pool 跨网络复用 (SET_MEMORY_POOL)", prov: "nbg_linker/nbg_lk_network.c", provKey: "upstream",
    structKey: "vip_buffer_t", chainKeys: ["q1:exec"],
    desc: "互斥阶段通过 vip_set_network 共享同一块中间 buffer 池，削减峰值 DDR。",
  });
  const groupCarts = new THREE.Group();
  [-0.95, 0, 0.95].forEach(cx => {
    const c = makeBox(0.75, 0.65, 1.15, 0xf59e0b, 0.4); c.position.set(cx, 0.35, 0); groupCarts.add(c);
  });
  const coupler = makeBox(2.3, 0.14, 0.18, 0xfde047, 0.7); coupler.position.set(0, 0.35, 0); groupCarts.add(coupler);
  const groupNode = q1Mount("q1_group", 6.6, 0.5, 3.0, groupCarts, 0.95, "Group 合批列车\nvip_run_group 串行打包提交", "amber", {
    title: "多网络 Group 合批执行 (nbg_lk_group.c)", prov: "nbg_linker/nbg_lk_group.c", provKey: "upstream",
    structKey: "vip_group_t", snippetKey: "nbg_group", chainKeys: ["q1:exec"],
    desc: "将一组串行 .nb 绑进同一辆挂钩列车，一次 ioctl SUBMIT_TASK 送入硬件，大幅压低切换延时。",
  });

  const q1Pipe1 = addPipeCurve(st1.scene, [[-6.6, 3.4, 1.8], [-1.4, 1.0, 2.8], [1.8, 0.9, 0.4], [-2.2, 1.5, -2.5]], 0x38bdf8, 0.055, 0.4);
  const q1PipeCPU = addPipeCurve(st1.scene, [[-1.4, 1.0, 2.8], [2.2, 1.6, -2.5]], 0xfb7185, 0.045, 0.38);
  const q1Pipe2 = addPipeCurve(st1.scene, [[1.8, 0.9, 0.4], [6.8, 3.9, -1.6], [6.6, 0.7, 3.0]], 0xfbbf24, 0.05, 0.4);
  const q1Orb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 14), new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
  st1.scene.add(q1Orb);

  let q1CoeffOn = true, q1PoolOn = true, q1GroupOn = true, q1Enable40 = true;
  A.animHooks.push({
    qIdx: 1,
    tick: (t) => {
      q1Orb.position.copy((Math.floor(t * 0.4) % 2 === 0 ? q1Pipe1 : q1Pipe2).curve.getPointAt((t * 0.4) % 1));
      patchRotor.m.rotation.y = q1Enable40 ? t * 1.1 : 0.0;
      cPillar1.position.x = q1CoeffOn ? 0.0 : -0.68;
      cPillar2.visible = !q1CoeffOn;
      poolNode.m.scale.setScalar(q1PoolOn ? 1.08 : 0.65);
      coupler.visible = q1GroupOn;
      groupNode.m.scale.setScalar(q1GroupOn ? 1.05 : 0.78);
    },
  });

  A.registerQuestion(1, {
    badge: "Q1 / CV .nb 全链业务逻辑",
    ask: "一个编译好的 .nb 模型是如何被解析、分段、40VA 填址并高效提交到 NPU 的？",
    why: "左侧 'VPMN' 二进制切片经 Prepare Y 型轨道分流硬件段/CPU 旁路，由中央 40VA 齿轮原地换帧填址，再配合右侧 Coeff 权重合一、MemPool 共用与 Group 合批列车压榨极限吞吐。",
    legend: [
      ["#a78bfa", "NBGv2 二进制切片盘 ('VPMN')"],
      ["#38bdf8", "Prepare 分段与 MemPool"],
      ["#fbbf24", "40VA Patch 转子 & Group 列车"],
      ["#34d399", "NPU 硬件段 & Coeff 去重"],
      ["#fb7185", "CPU Hook 回退旁路"],
    ],
    defaultNode: "q1_patch",
    buildSimUI: (box) => {
      box.innerHTML = `
        <div class="sec-title">Q1 .nb 链路特性 3D 机关开关</div>
        <div class="btn-row">
          <button id="q1-t-coeff" class="step-btn warn-active">♻ Coeff 去重共享: ON<span class="sub-lbl">观察右侧权重双柱合一</span></button>
          <button id="q1-t-pool" class="primary warn-active">🧬 MemPool 复用: ON<span class="sub-lbl">互斥阶段共享储池</span></button>
        </div>
        <div class="btn-row">
          <button id="q1-t-group" class="primary warn-active">🔗 Group 合批列车: ON<span class="sub-lbl">车厢耦合 vs 分开提交</span></button>
          <button id="q1-t-40va" class="step-btn warn-active">🗺 40VA Patch 转子: ON<span class="sub-lbl">对比 40VA 填址 vs 32PA</span></button>
        </div>
      `;
      const syncText = () => A.updateDiffMirrors(
        `  NBG_OPT: CoeffShare=${q1CoeffOn ? "ON(双实例合一柱)" : "OFF(各自独立复制)"} MemPool=${q1PoolOn ? "ON(互斥共享中间池)" : "OFF(独立分配)"}\n` +
        `  SUBMIT : Mode=${q1GroupOn ? "GroupBatch(车厢耦合1次提交)" : "SingleRun(逐模型ioctl)"} Addr=${q1Enable40 ? "40-bit MMU VA" : "32-bit PA"}`,
        `vip_create_network(nb_buf) -> magic 'VPMN' OK\n` +
        `vip_prepare_network() -> hw_seg + patch(addr=${q1Enable40 ? "0x40VA" : "0x32PA"})\n` +
        `${q1GroupOn ? "vip_run_group(count=3) -> 1x SUBMIT_TASK" : "3x vip_run_network() -> 3x SUBMIT_TASK"}`
      );
      box.querySelector("#q1-t-coeff").onclick = (e) => {
        q1CoeffOn = !q1CoeffOn; e.currentTarget.classList.toggle("warn-active", q1CoeffOn);
        e.currentTarget.innerHTML = `♻ Coeff 去重共享: ${q1CoeffOn ? "ON" : "OFF"}<span class="sub-lbl">观察右侧权重双柱合一</span>`; syncText();
      };
      box.querySelector("#q1-t-pool").onclick = (e) => {
        q1PoolOn = !q1PoolOn; e.currentTarget.classList.toggle("warn-active", q1PoolOn);
        e.currentTarget.innerHTML = `🧬 MemPool 复用: ${q1PoolOn ? "ON" : "OFF"}<span class="sub-lbl">互斥阶段共享储池</span>`; syncText();
      };
      box.querySelector("#q1-t-group").onclick = (e) => {
        q1GroupOn = !q1GroupOn; e.currentTarget.classList.toggle("warn-active", q1GroupOn);
        e.currentTarget.innerHTML = `🔗 Group 合批列车: ${q1GroupOn ? "ON" : "OFF"}<span class="sub-lbl">车厢耦合 vs 分开提交</span>`; syncText();
      };
      box.querySelector("#q1-t-40va").onclick = (e) => {
        q1Enable40 = !q1Enable40; e.currentTarget.classList.toggle("warn-active", q1Enable40);
        e.currentTarget.innerHTML = `🗺 40VA Patch 转子: ${q1Enable40 ? "ON" : "OFF"}<span class="sub-lbl">对比 40VA 填址 vs 32PA</span>`; syncText();
      };
    },
    steps: [
      { chip: "1. Read Header", node: "q1_hdr", activeIds: ["q1_hdr", "q1_meta"], caption: "vip_create_network() 拆解顶部 'VPMN' 64B 光盘头与网络/内存元信息。" },
      { chip: "2. 16 动态节表", node: "q1_tables", activeIds: ["q1_tables"], caption: "建立 dyna_io、coeff_header/data 与各算子索引光栅。" },
      { chip: "3. Y型分段分流", node: "q1_prep", activeIds: ["q1_prep", "q1_seghw", "q1_segcpu"], caption: "vip_prepare_network 将算子分别导向 NPU 芯片执行轨与 CPU Hook 回退旁路。" },
      { chip: "4. Coeff & MemPool", node: "q1_coeff", activeIds: ["q1_coeff", "q1_pool"], caption: "nbg_lk_coeff 将相同权重签名柱二合一，互斥阶段绑定同一 MemPool 储池。" },
      { chip: "5. 40VA 转子填址", node: "q1_patch", activeIds: ["q1_patch"], caption: "network_prepare_patch_info 转动填址转子，按当前输入输出 VA 重写微码命令。" },
      { chip: "6. Group 列车提交", node: "q1_group", activeIds: ["q1_group"], caption: "多个串行网络挂钩进 Group 列车，单次 SUBMIT_TASK 送入内核队列。" },
    ],
  });

  // ===========================================================================
  // 问 2 · AcuityLLM 多模态变形前端 + Phase 桥 + Weight-Tie 棱镜 + PA KV + 采样漏斗
  // ===========================================================================
  const st2 = A.makeStage(2, [0.0, 16.0, 34.4], [0, 2.2, 0]);
  A.wireStageInteractions(2);

  const q2Mount = (id, x, y, z, mesh, yOffset, label, cls, meta) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.add(mesh); st2.scene.add(g);
    const el = A.registerNode(2, { id, mesh: g, label, cls: `${cls} box-top`, yOffset, dragGroup: g, dragKey: `q2_${id}`, meta });
    return { g, m: mesh, el };
  };

  // Left: Dynamic Modality Front-End (3x3 Image Patch Mosaic OR Audio Mel Wavebars + Tokenizer Funnel)
  const modBay = new THREE.Group();
  const visGrid = makeGridMatrix(3, 3, 0.52, 0.14, 0x38bdf8, 0.36); visGrid.position.set(0, 0.4, 0);
  const audWave = makeWaveBars(9, 2.8, 0x34d399); audWave.position.set(0, 0.25, 0); audWave.visible = false;
  modBay.add(visGrid, audWave);
  const nProc = q2Mount("q2_proc", -7.6, 0.6, 2.4, modBay, 1.15, "Processor + FeatureExtractor\n文本 / VL 切块 / STFT Mel", "", {
    title: "Processor 工厂 (Processor::Create)", prov: "AcuityLLM_Runtime/processor/", provKey: "llm",
    snippetKey: "proc_factory", chainKeys: ["q2:front", "q2:all"],
    desc: "可切换纯文本、Qwen-VL/InternVL 3x3 图像分块栅格、Whisper/Qwen3-ASR 声学 Mel 频谱柱状波纹、OuteTTS 与 SDXL。",
  });
  const nTok = q2Mount("q2_tok", -7.4, 2.9, -2.5, makeFunnel([
    [1.4, 0.9, 0.45, 0.65, 0x38bdf8],
    [0.9, 0.45, 0.45, 0.2, 0x0284c7],
  ]), 1.1, "TokenizerIntf + ChatTemplate\nBPE / SP / Trie / 22套模板", "", {
    title: "TokenizerIntf 分词漏斗与模板", prov: "AcuityLLM_Runtime/tokenizer/", provKey: "llm",
    snippetKey: "tok_factory", chainKeys: ["q2:front", "q2:all"],
    desc: "将图文声标记合并经 PretrainedTokenizerRust / SentencePiece / TrieTree 精确切分，产成 token_ids。",
  });

  // Center: Phase Relay + Floating Golden Octahedron (Weight-Tie) + Prefill Chip + Decode Ping-Pong Twin Buffer
  const nPhase = q2Mount("q2_phase", -1.6, 2.2, -1.2, makeBox(3.3, 0.78, 1.9, 0xa78bfa, 0.36), 0.72, "PhaseInitializerFactory\nVit -> Prefill -> Decode 串联", "purple", {
    title: "多阶段管线工厂 (PhaseInitializerFactory::create)", prov: "vip_llm/vip_llm_phase_initializer.cc", provKey: "llm",
    structKey: "llm_phase_info_t", snippetKey: "phase_factory", chainKeys: ["q2:prefill", "q2:all"],
    desc: "把 VitEncoder/Whisper/T5 与 Prefill/Decode 串联，共用 nbg_memory_pool 与 ping-pong IO 缓冲。",
  });
  const embPrism = new THREE.Mesh(
    new THREE.OctahedronGeometry(1.05, 0),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xfbbf24, emissiveIntensity: 0.48, roughness: 0.2, metalness: 0.4 })
  );
  const nEmb = q2Mount("q2_embtie", 2.7, 3.1, -3.0, embPrism, 1.25, "Weight-Tie CPU 解码棱镜\nRAM直解 lm_head PGQI4/8", "amber", {
    title: "Weight-Tie 省显存黑科技 (vip_llm_embedding_cpu.cc)", prov: "vip_llm/vip_llm_embedding_cpu.cc", provKey: "llm",
    snippetKey: "emb_cpu", chainKeys: ["q2:prefill", "q2:decode", "q2:all"],
    desc: "用旋转金字塔代表直接在 RAM 内读取 \"lm_head\" NBG 交织重排的 PGQI4/PGQI8 比特流解码词嵌入，省掉一张 NBG。",
  });

  const nPrefill = q2Mount("q2_prefill", -2.2, 0.4, 2.2, makeChipDie(3.0, 2.0, 0x34d399, 0x38bdf8), 1.05, "LlmPrefill::run_impl\n首轮推理 + 1D/3D mRoPE", "green", {
    title: "Prefill 阶段执行器 (LlmPrefill::run_impl)", prov: "vip_llm/vip_llm_transformer_prefill.cc", provKey: "llm",
    structKey: "llm_network_t", snippetKey: "llm_prefill", chainKeys: ["q2:prefill", "q2:all"],
    desc: "触发初始 PA KV 分配，注入 cos/sin/mRoPE 与因果掩码，一次性并行算完 prompt 所有 tokens。",
  });
  const decPingPong = new THREE.Group();
  const decDie = makeChipDie(2.5, 1.8, 0x10b981, 0xfbbf24); decPingPong.add(decDie);
  const slotA = makeCylinder(0.32, 0.32, 0.9, 0x38bdf8, 0.45); slotA.position.set(-1.55, 0.45, 0.4);
  const slotB = makeCylinder(0.32, 0.32, 0.9, 0xa78bfa, 0.45); slotB.position.set( 1.55, 0.45, 0.4);
  decPingPong.add(slotA, slotB);
  const nDecode = q2Mount("q2_decode", 2.0, 0.4, 2.6, decPingPong, 1.05, "LlmDecode::run_impl + GDN\n桶切换 & Ping-Pong A↔B", "green", {
    title: "Decode 自回归循环 & GDN 双缓冲 (LlmDecode::run_impl)", prov: "vip_llm/vip_llm_transformer_decode.cc", provKey: "llm",
    structKey: "llm_task_t", snippetKey: "llm_decode", chainKeys: ["q2:decode", "q2:all"],
    desc: "双侧发光柱代表 iter>0 时 conv_cache / recurrent_state 在 Slot A↔B 间 Ping-Pong 对调，以及动态扩展 decode bucket。",
  });

  // Right: 12-Cell PA KV-Cache Rack + 4-Ring Inverted Sampling Funnel
  const kvRack = new THREE.Group();
  kvRack.position.set(7.4, 1.5, -1.8);
  st2.scene.add(kvRack);
  const kvArenaWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(4.2, 2.3, 2.8)),
    new THREE.LineBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.78 })
  );
  kvRack.add(kvArenaWire);
  const paCubes = [];
  for (let i = 0; i < 12; i++) {
    const col = i % 4, row = Math.floor(i / 4);
    const c = makeBox(0.82, 0.52, 0.7, 0x334155, 0.12);
    c.position.set(-1.26 + col * 0.84, 0.68 - row * 0.68, (i % 2 === 0 ? -0.42 : 0.42));
    kvRack.add(c); paCubes.push(c);
  }
  A.registerNode(2, {
    id: "q2_kv", mesh: kvRack, label: "动态 PA KV-Cache 晶格架\nLOCK_VA 虚笼 + FILL_PA 4KB页", cls: "amber box-top", yOffset: 1.5,
    dragGroup: kvRack, dragKey: "q2_kv",
    meta: {
      title: "动态 PA 扩页 KV-Cache 与 Sliding Window", prov: "vip_llm/vip_llm_kv_cache.cc", provKey: "llm",
      structKey: "vip_llm_kv_cache_t", snippetKey: "kv_expand", chainKeys: ["q2:prefill", "q2:decode", "q2:all"],
      desc: "金线框为 LOCK_VA 锁住的 40VA 虚拟区间，内部晶体随对话 real_len++ 逐格点亮真实 4KB 物理页。",
    },
  });

  const nPost = q2Mount("q2_post", 7.2, 0.4, 3.0, makeFunnel([
    [1.65, 1.25, 0.35, 1.15, 0xfb7185],
    [1.25, 0.88, 0.35, 0.75, 0xf43f5e],
    [0.88, 0.52, 0.35, 0.38, 0xfbbf24],
    [0.42, 0.25, 0.30, 0.08, 0x34d399],
  ]), 1.45, "4级 Sampling 采样漏斗\nINVALIDATE→Suppress→Temp→TopP", "rose", {
    title: "后处理采样漏斗 (llm_postprocess_compute)", prov: "vip_llm/vip_llm_postprocess.cc", provKey: "llm",
    structKey: "llm_tensor_t", snippetKey: "postproc", chainKeys: ["q2:decode", "q2:all"],
    desc: "logits 出锅先 INVALIDATE Cache，再逐级穿过 Whisper 抑制、重复惩罚、Temperature、Top-K/Top-P 漏斗吐出 Token。",
  });

  const p2Front = addPipeCurve(st2.scene, [[-7.6, 0.9, 2.4], [-7.4, 2.9, -2.5], [-1.6, 2.2, -1.2], [-2.2, 0.8, 2.2], [2.0, 0.8, 2.6], [7.2, 1.2, 3.0]], 0x38bdf8, 0.055, 0.42);
  const q2Orb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 14), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  st2.scene.add(q2Orb);

  let q2Tokens = 3, q2Sliding = false, q2WeightTie = true, q2Workload = "text";
  const refreshKvVisual = () => {
    paCubes.forEach((c, idx) => {
      let lit = false, isHead = false;
      if (!q2Sliding) { lit = idx < q2Tokens; isHead = idx === q2Tokens - 1; }
      else { const win = 6, pos = (q2Tokens - 1) % win; lit = idx < win; isHead = idx === pos; }
      const col = isHead ? 0xfbbf24 : lit ? 0x34d399 : 0x1e293b;
      c.material.color.setHex(col); c.material.emissive.setHex(col);
      c.material.emissiveIntensity = isHead ? 0.85 : lit ? 0.45 : 0.08;
    });
  };
  refreshKvVisual();

  const WORKLOADS = {
    text: { mode: "vis", lbl: "Processor: 纯文本 Prompt\nTextTokenize (无图像/声学)", tok: "TokenizerIntf: Qwen2/Llama3\nchat_template -> input_ids", phase: "Phase 串联: Embedding(CPU/NPU)\n-> Prefill -> Decode[bucket]", diff: "+ Workload: Pure Text LLM\n+ 阶段: Embedding -> Prefill -> Decode(1024/2048) -> Postprocess", shell: "acuity-llm-cli -p '你好'\n[KV] 4KB pages=3 -> TopP -> Token" },
    vl:   { mode: "vis", lbl: "Qwen2_5Vl/InternVL 图像切片\n3x3 网格 -> 9D 转置 -> VitEncoder", tok: "Tokenizer: mRoPE 3D (t,h,w)\n扩充 <|image_pad|> 占位", phase: "Phase 串联: VitEncoder (2D RoPE)\n-> Embed -> Prefill -> Decode", diff: "+ Workload: Qwen2.5-VL / InternVL / FastVLM\n+ 3D前端点亮 3x3 视觉贴片栅格!", shell: "acuity-llm-image-cli -i img.jpg\n[Vit] grid=[1,28,28] -> Vit NBG -> 196 tokens" },
    asr:  { mode: "aud", lbl: "Whisper / Qwen3ASR 声学波纹\nSTFT n_fft=400 + 128-bin Mel", tok: "WhisperTokenizer (99 语种)\n<|startoftranscript|> + lang", phase: "Phase 串联: Audio Encode NBG\n-> Cross-Attn Prefill -> Decode", diff: "+ Workload: Whisper / Qwen3-ASR\n+ 3D前端切为动态 Mel 频谱柱!", shell: "acuity-llm-asr-cli -a speech.wav\n[Mel] 16kHz -> STFT -> [128, 3000]" },
    tts:  { mode: "aud", lbl: "OutettsProcessor 声码重组\nICU NFKC + c1/c2 码本注入", tok: "Tokenizer: 2x1025 c1/c2\nLlama3 + Audio Codebook", phase: "Phase 串联: Prefill -> Decode\n-> c1[1025]/c2[1025] -> .tensor", diff: "+ Workload: Llama-OuteTTS\n+ 解码映射 128256..130305 声码并输出 44.1kHz wav", shell: "acuity-llm-tts-cli -s spk.json\n[Decode] result.tensor -> audio_generate.py" },
    sdxl: { mode: "vis", lbl: "SdxlProcessor 文生图\n77-token 截断 · stbi_write_jpg", tok: "ClipTokenizer: CJK+小写\n追加 </w> -> 双 CLIP Encode", phase: "Phase 串联: CLIP/T5 Encode\n-> SdxlDenoise (CFG) -> AutoEncode", diff: "+ Workload: Stable Diffusion XL\n+ SdxlDenoise 切换正/负 text_feature 跑 CFG", shell: "acuity-llm-sd-cli -p 'cyberpunk'\n[UNet] step 1..20 (CFG) -> AutoEncode -> out.jpg" },
  };

  A.animHooks.push({
    qIdx: 2,
    tick: (t) => {
      q2Orb.position.copy(p2Front.curve.getPointAt((t * 0.25) % 1));
      embPrism.rotation.y = t * 1.3;
      embPrism.scale.setScalar(q2WeightTie ? 1.08 : 0.55);
      // Animate ping-pong buffers & wavebars dynamically
      const ping = Math.sin(t * 2.8) > 0;
      slotA.scale.y = ping ? 1.3 : 0.7;
      slotB.scale.y = ping ? 0.7 : 1.3;
      if (audWave.visible) {
        audWave.userData.bars.forEach((b, i) => { b.scale.y = 0.6 + 0.7 * Math.abs(Math.sin(t * 4.0 + i * 0.6)); });
      }
    },
  });

  A.registerQuestion(2, {
    badge: "Q2 / LLM 与多模态 NPU 业务全闭环",
    ask: "AcuityLLM_Runtime 如何把纯文本对话、图文 VL、语音 ASR/TTS 与文生图跑在双核 NPU 上？",
    why: "左侧可变形前端把图像切块/音频Mel频谱喂入 Tokenizer 漏斗，经中央 Phase 桥梁与旋转的 Weight-Tie PGQI4/8 棱镜，在 Decode 阶段伴随 Ping-Pong 双槽交替并逐步点亮右侧 4KB PA KV-Cache 晶体，最后穿过四级采样漏斗吐出 Token。",
    legend: [
      ["#38bdf8", "可变模态前端 & 分词漏斗"],
      ["#a78bfa", "PhaseInitializer 接力桥"],
      ["#34d399", "Prefill / Decode & Ping-Pong"],
      ["#fbbf24", "PA KV-Cache 晶格 & Weight-Tie 棱镜"],
      ["#fb7185", "4级 Sampling 采样漏斗"],
    ],
    defaultNode: "q2_kv",
    buildSimUI: (box) => {
      box.innerHTML = `
        <div class="sec-title">Q2 切换五大业务工作负载（前端 3D 联动变形）</div>
        <div class="btn-row-3">
          <button data-wl="text" class="q2-wl warn-active">纯文本 LLM</button>
          <button data-wl="vl" class="q2-wl">VL 视觉</button>
          <button data-wl="asr" class="q2-wl">Whisper/ASR</button>
        </div>
        <div class="btn-row">
          <button data-wl="tts" class="q2-wl">OuteTTS 语音</button>
          <button data-wl="sdxl" class="q2-wl">SDXL 文生图</button>
        </div>
        <div class="sec-title" style="margin-top:4px;">KV-Cache & Weight-Tie 实时仿真</div>
        <div class="btn-row">
          <button id="q2-btn-step" class="step-btn">▶ 推进 Token (real_len++)<span class="sub-lbl">已点亮: <b id="q2-len-txt">3</b> / 12 块 4KB 页</span></button>
          <button id="q2-btn-slide" class="primary">🔁 滑窗回环模式: OFF<span class="sub-lbl">real_len % win 覆写</span></button>
        </div>
        <button id="q2-btn-tie" class="sync-btn warn-active">⚡ Weight-Tie CPU 解码: ON<span class="sub-lbl">RAM 直解 lm_head PGQI4/8 棱镜</span></button>
      `;
      box.querySelectorAll(".q2-wl").forEach(btn => btn.onclick = () => {
        box.querySelectorAll(".q2-wl").forEach(x => x.classList.remove("warn-active"));
        btn.classList.add("warn-active");
        q2Workload = btn.dataset.wl;
        const w = WORKLOADS[q2Workload];
        visGrid.visible = w.mode === "vis";
        audWave.visible = w.mode === "aud";
        nProc.el.textContent = w.lbl; nTok.el.textContent = w.tok; nPhase.el.textContent = w.phase;
        A.updateDiffMirrors(w.diff, w.shell);
        A.logEvt(`切换 LLM 业务场景: ${btn.textContent}`);
      });
      box.querySelector("#q2-btn-step").onclick = () => {
        q2Tokens = (q2Tokens % 12) + 1;
        box.querySelector("#q2-len-txt").textContent = String(q2Tokens);
        refreshKvVisual();
        const bucket = q2Tokens <= 6 ? 1024 : 2048;
        A.selectNode("q2_kv", false);
        A.updateDiffMirrors(
          `+ LlmDecode iter: real_len -> page #${q2Tokens} (${q2Sliding ? "Sliding Window wrap" : "FILL_PA 4KB 页扩充"})\n+ 动态桶选择: decode_output_max_len=${bucket}, Ping-Pong conv_cache swap`,
          `[KV] LOCK_VA(base) + FILL_PA(4KB page[${q2Tokens - 1}])\n[POST] INVALIDATE -> TopP -> token_id`
        );
      };
      box.querySelector("#q2-btn-slide").onclick = (e) => {
        q2Sliding = !q2Sliding; e.currentTarget.classList.toggle("warn-active", q2Sliding);
        e.currentTarget.innerHTML = `🔁 滑窗回环模式: ${q2Sliding ? "ON" : "OFF"}<span class="sub-lbl">real_len % win 覆写</span>`;
        refreshKvVisual();
      };
      box.querySelector("#q2-btn-tie").onclick = (e) => {
        q2WeightTie = !q2WeightTie; e.currentTarget.classList.toggle("warn-active", q2WeightTie);
        e.currentTarget.innerHTML = `⚡ Weight-Tie CPU 解码: ${q2WeightTie ? "ON" : "OFF"}<span class="sub-lbl">${q2WeightTie ? "RAM 直解 lm_head PGQI4/8 棱镜" : "回退加载独立 embedding NBG"}</span>`;
      };
    },
    steps: [
      { chip: "1. 多模态预处理", node: "q2_proc", activeIds: ["q2_proc", "q2_tok"], caption: "视觉/声学前端根据负载变形为 3x3 贴片栅格或 STFT Mel 频谱柱，喂给 Tokenizer 漏斗产出 token_ids。" },
      { chip: "2. Phase 工厂装配", node: "q2_phase", activeIds: ["q2_phase"], caption: "PhaseInitializerFactory 按需串联 Vit/Encode/Prefill/Decode 并共享内存池。" },
      { chip: "3. Weight-Tie 棱镜", node: "q2_embtie", activeIds: ["q2_embtie"], caption: "从 \"lm_head\" NBG 直接 CPU 解压缩 PGQI4/PGQI8 权重，彻底砍掉 Embedding 独立模型。" },
      { chip: "4. Prefill & PA KV", node: "q2_prefill", activeIds: ["q2_prefill", "q2_kv"], caption: "以 LOCK_VA 锁死虚址框架，并在物理格子内按 4KB 逐页 FILL_PA 动态扩张。" },
      { chip: "5. Decode & GDN A↔B", node: "q2_decode", activeIds: ["q2_decode"], caption: "Decode 自回归切桶推进，同时双侧 Ping-Pong 缓冲交替交换 conv_cache / recurrent_state。" },
      { chip: "6. 4级采样漏斗", node: "q2_post", activeIds: ["q2_post"], caption: "Invalidate 输出后穿过 4 级采样倒漏斗（Suppress -> RepPen -> Temp -> TopK/P）生成下个 token。" },
    ],
  });
})();
