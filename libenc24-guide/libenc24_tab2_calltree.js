// =====================================================================
// libenc24_tab2_calltree.js
// Tab 2: 4-Branch Business Call Forest + Without-ta_venc Comparison +
// Slot/Queue Strip (channels[128] static array & g_irq_table[128] atomic CAS) +
// Core Load Balance Rack + Command-Free LiveKernelStateShell3D
// =====================================================================
(function () {
  "use strict";

  const M = window.LIBENC24_MANIFEST || window.LIBENC24_SOURCE_MANIFEST || { snippets: {} };
  const PREFABS = window.CodeExplainer3DPrefabs || {};
  const bridge = window.DMA_HEAP_3D_BRIDGE || {};
  const ttHelper = window._libencTooltip || {};
  const escHtml = bridge.escHtml || (s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])));
  const inspectMeta = bridge.inspectMeta || (() => {});

  const t2Host = document.getElementById("t2-canvas-host");
  const t2Layer = document.getElementById("t2-label-layer");
  const t2Svg = document.getElementById("t2-leader-svg");
  const t2Log = document.getElementById("t2-log");
  if (!t2Host || !t2Layer) return;

  const T2_SHELL_X = 17.5, T2_SHELL_Y = 0.2, T2_SHELL_W = 12.6, T2_SHELL_H = 24.4, T2_SHELL_D = 0.66;

  let t2Booted = false;
  let t2Scene, t2Camera, t2Renderer, t2Controls;
  let t2Group, t2PipeGroup, t2ShellGroup, t2ShellMesh;
  let t2Labels = [];
  let t2Interactables = [];
  let t2Ray = new THREE.Raycaster();
  let t2Mouse = new THREE.Vector2();
  let t2ClickTimer = null;

  // Interactive State
  let curBStep = -1; // -1 = full view, 0..5 = B0..B5
  let noFacadeMode = false; // false = With ta_venc, true = Without ta_venc
  let treeFilter = "all"; // 'all' | 'h264' | 'jpeg' | 'prov'
  let t2PlayTimer = null;
  let chnNodes = ["C0: Core0", "C1: Core1"];
  let irqNodes = ["ev[0] fd=3", "ev[1] fd=4"];
  let listMode = "channels"; // 'channels' | 'irq_table'
  let listLitIdx = -1;
  let listScanning = false;
  let coreLoads = [1, 1];
  let dmaPoolMb = 64;
  let dmaPoolPopped = 1;
  let t2UserCameraDirty = false;

  function addT2Log(msg) {
    if (!t2Log) return;
    const div = document.createElement("div");
    div.className = "log-line";
    div.textContent = `[${new Date().toTimeString().slice(0, 8)}] ${msg}`;
    t2Log.prepend(div);
    while (t2Log.children.length > 26) t2Log.removeChild(t2Log.lastChild);
  }

  function makeBox(w, h, d, fillHex, edgeHex, op) {
    if (PREFABS.makeEdgesBox) return PREFABS.makeEdgesBox(w, h, d, fillHex, edgeHex, op);
    const g = new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: fillHex, roughness: 0.35 }));
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: edgeHex || 0x38bdf8 })));
    return m;
  }

  function addLabel(mesh, text, cls, meta, opts) {
    const o = opts || {};
    const el = document.createElement("div");
    el.className = "label-3d " + (cls || "");
    el.textContent = text;
    if (o.nodeId) el.dataset.nodeId = o.nodeId;
    if (meta) {
      el.addEventListener("pointerenter", (e) => ttHelper.showRichTooltip && ttHelper.showRichTooltip(meta, e, "🌳 业务调用节点 · 双击固定卡片", false));
      el.addEventListener("pointermove", (e) => { if (!(window._ttPin && window._ttPin.pinned)) ttHelper.showRichTooltip && ttHelper.showRichTooltip(meta, e, "🌳 业务调用节点 · 双击固定卡片", false); });
      el.addEventListener("pointerleave", () => ttHelper.hideRichTooltip && ttHelper.hideRichTooltip(false));
      el.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        if (t2ClickTimer) { clearTimeout(t2ClickTimer); t2ClickTimer = null; }
        window._togglePinTooltip && window._togglePinTooltip("t2:" + (o.nodeId || text), () =>
          ttHelper.showRichTooltip && ttHelper.showRichTooltip(meta, e, "📌 已固定 · 再次双击取消", true)
        );
      });
    }
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      if (t2ClickTimer) clearTimeout(t2ClickTimer);
      t2ClickTimer = setTimeout(() => {
        t2ClickTimer = null;
        if (o.onClick) o.onClick();
        if (meta) inspectMeta(meta, el);
        t2Labels.forEach((l) => l.el.classList.toggle("chain-lit", l.el === el));
      }, 175);
    });
    t2Layer.appendChild(el);
    if (meta && mesh) {
      mesh.userData.t2Meta = meta;
      mesh.userData.t2OnClick = o.onClick || null;
      t2Interactables.push(mesh);
    }
    let lineEl = null, dotEl = null;
    if (t2Svg && !o.noLeader) {
      lineEl = document.createElementNS("http://www.w3.org/2000/svg", "line");
      dotEl = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dotEl.setAttribute("r", "2.5");
      t2Svg.appendChild(lineEl);
      t2Svg.appendChild(dotEl);
    }
    t2Labels.push({ mesh, el, dx: o.dx || 0, dy: o.dy || 0, yOffset: o.yOffset || 0, lineEl, dotEl, anchorCfg: o.anchorCfg || null });
  }

  function makePipe(mA, mB, col, radius, liftY) {
    if (!mA || !mB) return;
    const p1 = new THREE.Vector3(), p2 = new THREE.Vector3();
    mA.updateWorldMatrix(true, false);
    mB.updateWorldMatrix(true, false);
    mA.getWorldPosition(p1);
    mB.getWorldPosition(p2);
    const mid = new THREE.Vector3().lerpVectors(p1, p2, 0.5);
    mid.y += (liftY !== undefined ? liftY : 1.6);
    mid.z += 1.4;
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p1, mid, p2]), 22, radius || 0.048, 8, false),
      new THREE.MeshStandardMaterial({ color: col || 0x38bdf8, emissive: col || 0x38bdf8, emissiveIntensity: 0.5, transparent: true, opacity: 0.88 })
    );
    t2PipeGroup.add(tube);
  }

  const BSTEPS = [
    {
      label: "B0: dlopen(libenc24.so)", snipKey: "ewl_sig", hl: [93, 112],
      sig: "dlopen → ctor ewl_irq_table_init() 探测 RT 信号；g_ctx / g_dma_pool(64MB) 为首次 create 惰性初始化",
      note: "动态加载 ctor 仅清空静态数组 g_irq_table[128] 并向下探测可用 SIGRTMAX；global_context_t (taco_venc_api.c:544) 与 g_dma_pool 64MB=16×4MB (taco_jenc_interface.c:217) 均在首次 create 时按需初始化！",
      treeLit: 0, listMode: "irq_table", litIdx: -1,
      shell: { badge: "B0 · ctor加载 (零预分配池)", dev: ["  /dev/hx2800 (249:0)", "  /dev/hx2801 (249:1)", "  /dev/dma_heap/carveout-heap-cacheable"], sys: ["  /usr/lib/libenc24.so"], proc: ["  /proc/devices/249 hx280enc"] }
    },
    {
      label: "B1: ta_venc_create → chn[0]", snipKey: "tv_chn", hl: [140, 158],
      sig: "ta_venc_create(H264) → 惰性初始化 g_ctx → channels[0] (Core0 load=1)",
      note: "首次创建 H.264 通道初始化 g_ctx，比较 devices[0].channelCount <= devices[1].channelCount 后占用静态数组槽 channels[0]，注册 UMAP /proc/umap/venc/h264/frame_rate!",
      treeLit: 1, listMode: "channels", litIdx: 0,
      shell: { badge: "B1 · 创建通道 chn[0]", badgeCls: "warn", dev: ["~ /dev/hx2800 (249:0)"], sys: ["~ /sys/class/hx280/hx2800/uevent"], proc: ["+ /proc/umap/venc/h264/frame_rate", "+ /proc/self/fd/4 -> /dev/hx2800"] }
    },
    {
      label: "B2: 再建 1 路 → Core1 均衡", snipKey: "tv_chn", hl: [152, 162],
      sig: "第2路编码 → channels[1] 检测到 Core0(1)>Core1(0) 自动分布至 Core1",
      note: "第 2 路 H.264 自动均衡分配到 Core1 (channelCount=1)，防止单核过载，并允许帧级别 EWLReserveHw 在双核间窃取。",
      treeLit: 1, listMode: "channels", litIdx: 1,
      shell: { badge: "B2 · Core1 负载均衡", dev: ["  /dev/hx2800 (249:0)", "~ /dev/hx2801 (249:1)"], sys: ["  /sys/class/hx280/hx2800", "~ /sys/class/hx280/hx2801"], proc: ["  /proc/umap/venc/h264/frame_rate", "+ /proc/self/fd/5 -> /dev/hx2801"] }
    },
    {
      label: "B3: ta_venc_encode → ASIC", snipKey: "ta_encode", hl: [136, 145],
      sig: "ta_venc_encode(dmabuf_fd) → H264/JPEG + EncPreProcess → EWLReserveHw",
      note: "经由统一 ta_venc_encode 把输入 DMA-BUF 物理地址交给 H264EncStrmEncode 或 taco_jenc_encode，在 EncPreProcess 完成格式/旋转归一化后写入 ASIC。",
      treeLit: 2, listMode: "channels", litIdx: 0,
      shell: { badge: "B3 · 帧进入编码引擎", badgeCls: "warn", dev: ["  /dev/dma_heap/carveout-heap-cacheable", "~ /dev/mem (1:1 -> 0xc900_0000)"], sys: ["  /sys/kernel/debug/clk/ea65xx_bus6_clk (500MHz)"], proc: ["+ /proc/self/fd/8 -> anon_inode:dmabuf"] }
    },
    {
      label: "B4: SIGIO → g_irq_table[128] CAS扫", snipKey: "ewl_sig", hl: [195, 210],
      sig: "sig_handler_irq(si_fd) 扫静态数组 g_irq_table[128] → write(irq_eventfd, 1)",
      note: "为什么用定长静态数组 g_irq_table[128]（而非 mutex + 内核 list_head）？在异步信号处理安全区禁止加锁，原子 CAS 登记后无锁遍历 si_fd 即刻写 eventfd 唤醒等待线程！",
      treeLit: 3, listMode: "irq_table", litIdx: 0,
      shell: { badge: "B4 · ISR→g_irq_table 扫表", badgeCls: "warn", dev: ["~ /dev/hx2800 (249:0)"], sys: ["  /sys/dev/char/249:0 -> venc0"], proc: ["~ /proc/interrupts/135 venc0 (+1)", "~ /proc/self/fd/6 -> anon_inode:[eventfd]"] }
    },
    {
      label: "B5: get_stream + SPS/PPS 拼接", snipKey: "tv_get_hdr", hl: [656, 668],
      sig: "ta_venc_get_stream() → 若 IDR 则前置拷贝 streamHeaders[1024] | 若跳帧返回 STREAM_EMPTY",
      note: "Tier-2 拦截 IDR 关键帧并前置拷贝 streamHeaders[1024]，确保播放器可任意起播；若 HRD PicSkip 置位则向 FFmpeg 安全上报 STREAM_EMPTY。",
      treeLit: 0, listMode: "channels", litIdx: 0,
      shell: { badge: "B5 · 输出码流还池", dev: ["  /dev/dma_heap/carveout-heap-cacheable", "  /dev/hx2800 (249:0)"], sys: ["  /sys/class/hx280/hx2800", "  /sys/class/hx280/hx2801"], proc: ["  /proc/umap/venc/h264/frame_rate", "  /proc/self/fd/8 -> anon_inode:dmabuf"] }
    }
  ];

  function renderCodeOverlay() {
    const ov = document.getElementById("t2-code-overlay");
    if (!ov) return;
    if (curBStep < 0) { ov.style.display = "none"; return; }
    const b = BSTEPS[curBStep];
    const sn = (M.snippets && M.snippets[b.snipKey]) || { path: "packages/libenc24", func: b.label, lines: [] };
    ov.style.display = "block";
    document.getElementById("t2-code-path").textContent = "📁 " + sn.path;
    document.getElementById("t2-code-func").textContent = "fn " + sn.func;
    document.getElementById("t2-code-note").textContent = "💡 " + b.note;
    document.getElementById("t2-sig-strip").innerHTML = `<span class="t3-sig-kw">▶ 业务流:</span> <span>${escHtml(b.sig)}</span>`;
    const hlSet = new Set(b.hl || []);
    document.getElementById("t2-code-lines").innerHTML = (sn.lines || []).slice(0, 9).map((it) => {
      const [ln, txt] = Array.isArray(it) ? it : [it.ln, it.text];
      return `<div class="tl-cl ${hlSet.has(ln) ? "hl" : ""}"><span class="tl-ln">${ln}</span><span>${escHtml(txt)}</span></div>`;
    }).join("");
  }

  function updateShellCard() {
    const sc = document.getElementById("t2-shell-card");
    if (!sc) return;
    const sh = curBStep >= 0 ? BSTEPS[curBStep].shell : {
      badge: noFacadeMode ? "⚠ 无门面高耦合态" : "业务队列稳态",
      badgeCls: noFacadeMode ? "del" : "",
      dev: ["  /dev/dma_heap/carveout-heap-cacheable", "  /dev/hx2800 (249:0)", "  /dev/hx2801 (249:1)"],
      sys: ["  /sys/class/hx280/hx2800", "  /sys/class/hx280/hx2801", "  /sys/kernel/dmabuf/buffers"],
      proc: ["/proc/devices/249 hx280enc", "/proc/umap/venc/h264/frame_rate", "/proc/umap/venc/jpeg/frame_rate", "/proc/self/fd/4 -> /dev/hx2800", "/proc/self/fd/5 -> /dev/hx2801"]
    };
    const clsMap = (t) => {
      const s = String(t).trim();
      if (s.startsWith("+")) return "t4-sh-line t4-sh-add";
      if (s.startsWith("~")) return "t4-sh-line t4-sh-mod";
      if (s.startsWith("-")) return "t4-sh-line t4-sh-del";
      return "t4-sh-line";
    };
    sc.innerHTML = PREFABS.renderKernelStateShellHtml ? PREFABS.renderKernelStateShellHtml({
      shellKey: "tab2",
      title: "Linux 文件树 (/)",
      badge: sh.badge,
      badgeCls: sh.badgeCls || "",
      sections: [
        { header: "/dev/", lines: (sh.dev || []).map((t) => [t, clsMap(t)]) },
        { header: "/sys/", lines: (sh.sys || []).map((t) => [t, clsMap(t)]) },
        { header: "/proc/", lines: (sh.proc || []).map((t) => [t, clsMap(t)]) }
      ],
      escHtml
    }) : "";
    if (PREFABS.mountKernelTreeShell) PREFABS.mountKernelTreeShell(sc, updateShellCard);
  }

  function rebuildTab2Scene() {
    if (!t2Group) return;
    while (t2Group.children.length) t2Group.remove(t2Group.children[0]);
    while (t2PipeGroup.children.length) t2PipeGroup.remove(t2PipeGroup.children[0]);
    while (t2ShellGroup.children.length) t2ShellGroup.remove(t2ShellGroup.children[0]);
    t2Labels.forEach((l) => {
      if (l.el && l.el.parentNode) l.el.parentNode.removeChild(l.el);
      if (l.lineEl && l.lineEl.parentNode) l.lineEl.parentNode.removeChild(l.lineEl);
      if (l.dotEl && l.dotEl.parentNode) l.dotEl.parentNode.removeChild(l.dotEl);
    });
    t2Labels = [];
    t2Interactables = [];

    // 1. Far Left Tree 1 (x = -27.2): Callers & Tier-1 Facade
    const t1Lit = curBStep >= 0 && BSTEPS[curBStep].treeLit === 0;
    const t1Steps = noFacadeMode ? [
      { nodeId: "t2_nf_ff", lbl: "⚠ffmpeg直连2套SDK", isActive: true, meta: { title: "⚠ 无 ta_venc 门面: 直连 2 套异构 SDK", pills: [["amber", "架构对比"]], desc: "若移除 taco-common.c，ffmpeg 与 tacocv 不得不自己管 H264EncConfig、DPB 3槽、streamHeaders[1024]、JPEG MSB/LSB 对齐与高32位临时DMA，代码膨胀 3 倍！", loc: "packages/libenc24/source/common/taco-common.c" } },
      { nodeId: "t2_nf_cv", lbl: "⚠tacocv耦合私有头", isActive: true, meta: { title: "⚠ 无门面问题: 私有头泄漏", desc: "encdebug.h / H264Instance.h / stdbool ABI 差异将全部暴露给外部 App！", loc: "packages/libenc24/inc/ta_venc_api.h" } }
    ] : [
      { nodeId: "t2_t1_ff", depth: 0, lbl: "tamediacodec / tacocv", isCaller: true, meta: { title: "FFmpeg / tacocv 上层调用入口", pills: [["purple", "CALLERS"]], desc: "只需包含 ta_venc_api.h 并传入 TaVencConfig{type, width, height, fps, speed}。", loc: "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212" }, onClick: () => applyTab2Step(0) },
      { nodeId: "t2_t1_cr", depth: 1, lbl: "ta_venc_create()", isActive: t1Lit, isDone: true, meta: { title: "ta_venc_create() 统一门面", pills: [["amber", "TACO TIER-1"]], desc: "按 TACO_ENC_TYPE 分发到 taco_venc_create / taco_jenc_create，屏蔽双核和 Hantro 原生 API 差异。", loc: "source/common/taco-common.c:92-120", structId: "TaVencContext" }, onClick: () => applyTab2Step(1) },
      { nodeId: "t2_t1_spd", depth: 1, lbl: "ta_venc_set_speed()", isDone: true, meta: { title: "ta_venc_set_speed() 实时调档", desc: "动态透传 DEFAULT/FAST/FASTER/FASTEST，控制 CABAC/QPel/SplitMV。", loc: "source/common/taco-common.c:124-132" } },
      { nodeId: "t2_t1_enc", depth: 1, lbl: "ta_venc_encode()", isActive: curBStep === 3, isDone: true, meta: { title: "ta_venc_encode() 送帧编码", desc: "统一接收 TaVencFrame (DMA-BUF fd + physical addr + stride)，检查 JPEG bpp 整除校验。", loc: "source/common/taco-common.c:134-228", structId: "TaVencFrame" }, onClick: () => applyTab2Step(3) },
      { nodeId: "t2_t1_get", depth: 1, lbl: "ta_venc_get_stream()", isActive: curBStep === 5, isDone: true, meta: { title: "ta_venc_get_stream() 取码流/防空锁", desc: "处理 HRD Skip 返回 STREAM_EMPTY 或前置 SPS/PPS，并在 release 还缓冲进 g_dma_pool。", loc: "source/common/taco-common.c:230-315", structId: "TaVencStream" }, onClick: () => applyTab2Step(5) }
    ];
    let tree1Built = null;
    if (PREFABS.buildCanonicalChronoCallTree3D) {
      tree1Built = PREFABS.buildCanonicalChronoCallTree3D(t2Group, {
        trunkX: -27.5, headerLabel: noFacadeMode ? "⚠无ta_venc\n(紧耦合对照)" : "Tree1:Callers\n→ta_venc门面", steps: t1Steps,
        arcs: noFacadeMode ? [] : [{ from: 0, to: 1, isLit: t1Lit }, { from: 1, to: 3, isLit: curBStep === 3 }, { from: 3, to: 4, kind: "return", isLit: curBStep === 5 }]
      }, addLabel);
    }

    // 2. Center-Left Upper (trunkX = -16.0, y >= 1.1): Tree 2/3 Combined H.264 + JPEG + CamStab
    const t2Steps = [
      { nodeId: "t2_h_chn", depth: 0, lbl: "taco_venc_chn/enc", y: 11.6, isActive: curBStep === 1 || curBStep === 2, isDone: treeFilter !== "jpeg", meta: { title: "taco_venc_create_chn/encode() 128路管理", pills: [["amber", "H.264 TIER-2"]], desc: "create_chn 比较 devices[0/1] 负载均衡后 H264EncInit；encode 调 encode_h264_frame_direct → H264EncStrmEncode。", loc: "source/h264/taco_venc_api.c:140,357", structId: "channel_t" }, onClick: () => applyTab2Step(1) },
      { nodeId: "t2_h_api", depth: 1, lbl: "H264EncStrmEnc()", y: 9.5, isDone: treeFilter !== "jpeg", meta: { title: "H264EncStrmEncode 单帧状态机", desc: "实测 AST 顺序：EWLReserveHw → H264BeforePicRc → EncPreProcess → H264PictureBufferSetRef(3槽DPB) → H264CodeFrame。", loc: "source/h264/H264EncApi.c:1475", structId: "h264Instance_s" } },
      { nodeId: "t2_h_dpb", depth: 2, lbl: "SetRef + Speed", y: 7.4, isDone: treeFilter !== "jpeg", meta: { title: "3槽DPB & ABI uint32_t 排雷", pills: [["amber", "Hantro"]], desc: "确保 ChrR!=ChrW；H264PictureBuffer.h 已锁定 uint32_t 4B 修复 <stdbool.h> 崩溃。", loc: "source/h264/H264PictureBuffer.h:43-57", structId: "refPic" } },
      { nodeId: "t2_j_enc", depth: 0, lbl: "taco_jenc_enc()", y: 5.3, isActive: treeFilter === "jpeg", isDone: treeFilter !== "h264", meta: { title: "taco_jenc_encode 高32位检查", pills: [["amber", "JPEG TACO"]], desc: "AST 路径：taco_jenc_encode → jpeg_encode_common → jpeg_execute_encoding → JpegEncEncode。", loc: "source/jpeg/taco_jenc_interface.c:750,839", structId: "jpeg_config_t" } },
      { nodeId: "t2_j_cf", depth: 1, lbl: "EncJpegCodeFrm()", y: 3.2, isDone: treeFilter !== "h264", meta: { title: "64-bit strmStartMSB/LSB 拼接", desc: "CPU写SOI..SOS尾零进MSB/LSB，ASIC从 addr&=~7 对齐写满熵编码。", loc: "source/jpeg/EncJpegCodeFrame.c:48,189", structId: "jpegInstance_s" } },
      { nodeId: "t2_vs", depth: 1, lbl: "VideoStb3x3()", y: 1.1, isDone: treeFilter !== "h264", meta: { title: "3x3 SAD Reg40..50 硬件防抖", desc: "算出 GMV 偏移裁剪窗反馈给 EncPreProcess。", loc: "source/camstab/vidstabapi.c:216" } }
    ];
    let tree2Built = null;
    if (PREFABS.buildCanonicalChronoCallTree3D) {
      tree2Built = PREFABS.buildCanonicalChronoCallTree3D(t2Group, {
        trunkX: -16.0, headerLabel: "Tree2/3:H.264\n& JPEG/CamStab", steps: t2Steps,
        arcs: [{ from: 0, to: 1, isLit: curBStep === 1 }, { from: 1, to: 2 }, { from: 3, to: 4 }]
      }, addLabel);
    }

    // 3. Center-Right Upper (trunkX = -4.5, y >= 2.2): Tree 4 Exact Execution Order: EWLReserve → EncPreProcess → ASIC Sync/0x38 → [HW IRQ] hx280enc_isr
    const t4Steps = [
      { nodeId: "t2_ew_rsv", depth: 0, lbl: "EWLReserve(Sem)", isActive: curBStep === 3, isDone: true, y: 11.4, meta: { title: "SysV 信号量双核窃取 (AST实测先抢核)", desc: "H264EncStrmEncode/JpegEncEncode 最先调 EWLReserveHw：先 trywait 首选核 Sem，遇忙立刻窃跑另一核。", loc: "linux_reference/ewl/ewl_x280_irq.c:291", structId: "hx280ewl_t" } },
      { nodeId: "t2_ew_pp",  depth: 0, lbl: "EncPreProcess(17)", isDone: true, y: 8.6, meta: { title: "EncPreProcess 统一传感器预处理", desc: "H264EncStrmEncode/Jpeg 编码内调 EncPreProcess 处理17格式swap、裁剪、旋转、BT.601/709。", loc: "source/common/encpreprocess.c:288", structId: "preProcess_s" } },
      { nodeId: "t2_ew_as",  depth: 0, lbl: "AsicSync+0x38点火", isDone: true, y: 5.8, meta: { title: "EncAsicSyncBeforeStart + EWLEnableHW", desc: "H264CodeFrame/EncJpegCodeFrame 先 flush DMA-BUF D-Cache 回 DDR，写 regMirror[296] 后置 0x38=1 启动硬件。", loc: "source/common/encasiccontroller_v2.c:586 · ewl_x280_common.c:670", structId: "asicData_s" } },
      { nodeId: "t2_ew_isr", depth: 1, lbl: "hx280_isr[HW中断]", isActive: curBStep === 4, isDone: true, y: 3.0, isExternal: true, meta: { title: "HW PLIC IRQ135/137 → hx280enc_isr", desc: "由芯片硬件中断控制器异步触发内核 ISR (非 EWL 函数直调)，清 0x04 后经 kill_fasync 投递 SIGIO 到 sig_handler_irq。", loc: "linux_reference/kernel_module/hx280enc.c:698-735", structId: "fasync_struct" }, onClick: () => applyTab2Step(4) }
    ];
    let tree4Built = null;
    if (PREFABS.buildCanonicalChronoCallTree3D) {
      tree4Built = PREFABS.buildCanonicalChronoCallTree3D(t2Group, {
        trunkX: -4.5, headerLabel: "Tree4:EWL抢核→PP\n→ASIC→HW中断", steps: t4Steps,
        arcs: [{ from: 0, to: 1, isLit: curBStep === 3 }, { from: 1, to: 2 }, { from: 2, to: 3, kind: "dispatch", isLit: curBStep === 4 }]
      }, addLabel);
    }

    // 4. Zone 2 Lower (cx = -8.2, cy = -9.8): Slot Track for static arrays channels[128] OR g_irq_table[128]
    const items = listMode === "irq_table" ? irqNodes : chnNodes;
    let listRefs = null;
    if (PREFABS.buildMatureLinkedList1D3D) {
      listRefs = PREFABS.buildMatureLinkedList1D3D(t2Group, {
        cx: -8.2, cy: -9.8, scale: 0.64,
        state: {
          listName: listMode === "irq_table" ? "g_irq_table[128]" : "channels[128]",
          hdrLabel: listMode === "irq_table" ? "静态原子数组 g_irq_table[128]" : "静态通道数组 channels[128]",
          headLabel: listMode === "irq_table" ? "H:g_irq" : "H:chn",
          lockLabel: listMode === "irq_table" ? "atomic CAS 无锁槽位" : "pthread_mutex 通道表",
          desc: "使用线性槽位轨道展示实际源码中的定长静态 C 数组 (channels[128] / g_irq_table[128])，注意源码未使用内核 list_head 双向链表！",
          loc: listMode === "irq_table" ? "ewl_x280_irq.c:91 (g_irq_table[128])" : "taco_venc_api.c:66 (channels[128])",
          nodes: items,
          litIdx: listLitIdx,
          scanning: listScanning,
          locked: listMode === "channels",
          kref: listMode === "channels" ? 1 : 2
        }
      }, addLabel);
    }

    // 5. Zone 3 Lower (cx = +5.7, cy = -8.3): Decoupled Dual-Core Load Rack vs 16x4MB DmabufHeapMemPool Ring
    let rackRefs = null;
    if (listMode === "dma_pool") {
      const gpG = new THREE.Group();
      gpG.position.set(5.7, -8.3, 0);
      t2Group.add(gpG);
      const chassis = makeBox(5.2, 8.6, 0.34, 0x051821, 0x10b981, 0.94);
      chassis.position.set(0, -0.3, -0.36);
      gpG.add(chassis);
      const hdrBar = makeBox(5.0, 0.24, 0.30, 0x059669, 0x6ee7b7, 0.96);
      hdrBar.position.set(0, 4.35, 0.05);
      gpG.add(hdrBar);
      const semBar = makeBox(4.4, 0.52, 0.34, 0x0f172a, 0x38bdf8, 0.96);
      semBar.position.set(0, 3.15, 0.14);
      gpG.add(semBar);
      const popIdx = Math.max(0, Math.min(15, dmaPoolPopped - 1));
      let activeBlk = chassis;
      for (let idx = 0; idx < 16; idx++) {
        const col = idx % 4;
        const row = Math.floor(idx / 4);
        const isPop = idx === popIdx;
        const blk = makeBox(0.86, 0.62, isPop ? 0.68 : 0.44, isPop ? 0xd97706 : 0x065f46, isPop ? 0xfef08a : 0x34d399, 0.96);
        blk.position.set(-1.42 + col * 0.95, 1.35 - row * 1.05, isPop ? 0.28 : 0.12);
        gpG.add(blk);
        if (isPop) activeBlk = blk;
      }
      const popAnchor = new THREE.Object3D();
      popAnchor.position.set(0, -1.65, 0.45);
      gpG.add(popAnchor);
      const footBar = makeBox(4.6, 0.32, 0.32, 0x0c3460, 0x38bdf8, 0.94);
      footBar.position.set(0, -3.55, 0.12);
      gpG.add(footBar);
      const gpMeta = {
        title: `DmabufHeapMemPool::ring_[16] (16 × 4 MB 环形 fd 池)`,
        pills: [["green", "for(i=0..15) Alloc(4MB)"], ["amber", `Pop()=ring_[${popIdx}] fd=${20 + popIdx}`]],
        desc: "taco_jenc_create() 通过 libdmabufheap 创建 16×4MB carveout-heap-cacheable 环形 fd 池，编码热路径 Pop/Push 零内核重分配。",
        loc: "packages/libdmabufheap/BufferAllocator.cpp:132-179 · taco_jenc_interface.c:217"
      };
      addLabel(hdrBar, "DmabufHeapMemPool\nring_[16] (16×4MB)", "t4-layer-tag", gpMeta, {
        nodeId: "t2_gp_hdr", dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: "bottom" }
      });
      addLabel(semBar, `items_=${15} slots_=1\nhead_=${dmaPoolPopped % 16} tail_=0`, "t4-cell", gpMeta, {
        nodeId: "t2_gp_sem", dx: 0, dy: 0
      });
      addLabel(popAnchor, `ring_[${popIdx}] ★Pop fd=${20 + popIdx}`, "t4-cell active-field", gpMeta, {
        nodeId: "t2_gp_pop", dx: 0, dy: 0
      });
      addLabel(footBar, "64 MB (16×4MB)\ncarveout-cacheable", "t4-cell done-field", gpMeta, {
        nodeId: "t2_gp_foot", dy: 4
      });
      rackRefs = { activeSlotMesh: activeBlk };
    } else if (PREFABS.buildMatureXArrayRack3D) {
      rackRefs = PREFABS.buildMatureXArrayRack3D(t2Group, {
        cx: 6.4, cy: -9.8, scale: 0.78,
        state: {
          slots: 4,
          litIdx: (curBStep === 2 || listLitIdx === 1) ? 1 : (curBStep >= 0 ? 0 : -1),
          headerLabel: "VENC 双核负载均衡\n(devices[2] 核槽)",
          title: "devices[2].channelCount 与核心负载均衡 (独立于 g_dma_pool)",
          desc: "统计 Core0/Core1 当前通道分配数量与 SysV 信号量状态；JPEG 16×4MB 环形 fd 池由用户态 DmabufHeapMemPool::ring_[16] 独立管理。",
          loc: "packages/libenc24/source/h264/taco_venc_api.c:59,152",
          opsNames: [
            `Core0: ${coreLoads[0]}路 (0xc900_0000)`,
            `Core1: ${coreLoads[1]}路 (0xc910_0000)`,
            `Sem0/1: 0x8070 / 0x8080`,
            `负载均衡: min(chnCnt)`
          ]
        }
      }, addLabel);
    }

    // Cross pipes
    if (tree1Built && tree2Built && tree1Built.leafMeshes[1] && tree2Built.leafMeshes[0]) {
      makePipe(tree1Built.leafMeshes[1], tree2Built.leafMeshes[0], noFacadeMode ? 0xf43f5e : 0xf59e0b, 0.05, 1.5);
    }
    if (tree2Built && tree4Built && tree2Built.leafMeshes[1] && tree4Built.leafMeshes[0]) {
      makePipe(tree2Built.leafMeshes[1], tree4Built.leafMeshes[0], 0x38bdf8, 0.05, 1.5);
    }
    if (listRefs && rackRefs) {
      makePipe(listRefs.slots[0] || listRefs.headMesh, rackRefs.activeSlotMesh, 0x34d399, 0.05, 1.8);
    }

    // 6. Far Right (x = 18.0): Command-Free LiveKernelStateShell3D
    const shHdr = makeBox(T2_SHELL_W, 0.24, 0.28, 0x16a34a, 0x4ade80, 0.96);
    shHdr.position.set(T2_SHELL_X, 14.6, 0);
    t2ShellGroup.add(shHdr);
    addLabel(shHdr, "运行与队列状态\n(/dev·/sys·/proc)", "t4-layer-tag shell-tag", {
      title: "Tab 2 外部与进程内状态面板 (零命令)",
      desc: "同步展示 channels[128] 分配情况、双核负载计数与 g_irq_table O(N) 命中路径。",
      loc: "taco_venc_api.c · ewl_x280_irq.c"
    }, { nodeId: "t2_shell_hdr", dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: "bottom" } });

    const slab = makeBox(T2_SHELL_W, T2_SHELL_H, T2_SHELL_D, 0x05131f, 0x22c55e, 0.94);
    slab.position.set(T2_SHELL_X, T2_SHELL_Y, 0);
    t2ShellGroup.add(slab);
    t2ShellMesh = slab;

    const cap = makeBox(T2_SHELL_W + 0.18, 0.34, T2_SHELL_D + 0.12, 0x22c55e, 0x4ade80, 0.98);
    cap.position.set(T2_SHELL_X, T2_SHELL_Y + T2_SHELL_H * 0.5 + 0.22, 0);
    t2ShellGroup.add(cap);

    updateShellCard();
    if (t2Booted && t2Scene && window._t2TickFrame) {
      t2Scene.updateMatrixWorld(true);
      window._t2TickFrame();
    }
  }

  function applyTab2Step(idx) {
    curBStep = idx;
    if (idx >= 0) {
      const b = BSTEPS[idx];
      listMode = b.listMode;
      listLitIdx = b.litIdx;
      listScanning = (b.listMode === "irq_table");
      addT2Log(`${b.label} — ${b.sig}`);
    } else {
      listScanning = false;
      listLitIdx = -1;
    }
    document.querySelectorAll("#t2-seq-banner .t2-tl-chip").forEach((c) => {
      const ci = parseInt(c.dataset.t2tl, 10);
      c.classList.toggle("active", ci === idx);
      c.classList.toggle("done", idx < 0 || ci < idx);
    });
    const capEl = document.getElementById("t2-tl-caption");
    if (capEl) capEl.textContent = idx < 0
      ? "🌐 业务全景：左中 4 棵分叉树连通 Callers → H.264/JPEG → EWL/hx280；右下方轨道展示静态数组 channels[128] 与 g_irq_table[128]（注：非双向链表）！"
      : `▶ ${BSTEPS[idx].label} — ${BSTEPS[idx].sig}`;
    renderCodeOverlay();
    rebuildTab2Scene();
  }

  function initTab2IfNeeded() {
    if (t2Booted) return;
    t2Booted = true;
    t2Scene = new THREE.Scene();
    t2Scene.background = new THREE.Color(0x050a14);
    t2Scene.fog = new THREE.FogExp2(0x050a14, 0.0014);
    const w = Math.max(1, t2Host.clientWidth), h = Math.max(1, t2Host.clientHeight);
    t2Camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 260);
    t2Camera.position.set(-0.2, -1.5, 81.5);
    t2Renderer = new THREE.WebGLRenderer({ antialias: true });
    t2Renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    t2Renderer.setSize(w, h);
    t2Host.appendChild(t2Renderer.domElement);
    t2Controls = new THREE.OrbitControls(t2Camera, t2Renderer.domElement);
    t2Controls.enableDamping = true;
    t2Controls.dampingFactor = 0.07;
    t2Controls.target.set(-0.2, -1.5, 0);
    t2Controls.addEventListener("start", () => { t2UserCameraDirty = true; });
    t2Renderer.domElement.addEventListener("wheel", () => { t2UserCameraDirty = true; }, { passive: true });
    const t2FwdWheel = el => {
      if (!el || !t2Renderer) return;
      el.addEventListener("wheel", ev => {
        const shBody = ev.target.closest(".t4-sh-body");
        if (shBody && shBody.scrollHeight > shBody.clientHeight + 2) return;
        ev.preventDefault();
        t2Renderer.domElement.dispatchEvent(new WheelEvent("wheel", {
          deltaX: ev.deltaX, deltaY: ev.deltaY, deltaZ: ev.deltaZ, deltaMode: ev.deltaMode,
          clientX: ev.clientX, clientY: ev.clientY, ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey, bubbles: false, cancelable: true
        }));
      }, { passive: false });
    };
    t2FwdWheel(t2Layer);
    t2FwdWheel(document.getElementById("t2-shell-card"));

    t2Scene.add(new THREE.AmbientLight(0xf1f5f9, 1.16));
    const dl = new THREE.DirectionalLight(0xffffff, 1.25);
    dl.position.set(14, 24, 22);
    t2Scene.add(dl);
    const grid = new THREE.GridHelper(84, 42, 0x1e3a5f, 0x0f172a);
    grid.position.set(0, -14.6, 0);
    t2Scene.add(grid);

    t2Group = new THREE.Group();
    t2PipeGroup = new THREE.Group();
    t2ShellGroup = new THREE.Group();
    t2Scene.add(t2Group, t2PipeGroup, t2ShellGroup);

    t2Renderer.domElement.addEventListener("click", (ev) => {
      const r = t2Renderer.domElement.getBoundingClientRect();
      t2Mouse.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
      t2Mouse.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
      t2Ray.setFromCamera(t2Mouse, t2Camera);
      const hits = t2Ray.intersectObjects(t2Interactables, false);
      if (hits.length) {
        const m = hits[0].object;
        if (m.userData.t2OnClick) m.userData.t2OnClick();
        if (m.userData.t2Meta) inspectMeta(m.userData.t2Meta, null);
      }
    });

    // Wire Tab 2 Controls
    const stopPlay = () => {
      if (t2PlayTimer) { clearInterval(t2PlayTimer); t2PlayTimer = null; }
      const b = document.getElementById("btn-t2-tl-play");
      if (b) b.textContent = "▶ 播放全程";
    };
    document.querySelectorAll("#t2-seq-banner [data-t2tl]").forEach((ch) => {
      ch.onclick = () => { stopPlay(); applyTab2Step(parseInt(ch.dataset.t2tl, 10)); };
    });
    const bReset = document.getElementById("btn-t2-tl-reset");
    if (bReset) bReset.onclick = () => { stopPlay(); applyTab2Step(0); };
    const bFull = document.getElementById("btn-t2-tl-full");
    if (bFull) bFull.onclick = () => { stopPlay(); applyTab2Step(-1); };
    const bPrev = document.getElementById("btn-t2-tl-prev");
    if (bPrev) bPrev.onclick = () => { stopPlay(); applyTab2Step(curBStep <= 0 ? 0 : curBStep - 1); };
    const bNext = document.getElementById("btn-t2-tl-next");
    if (bNext) bNext.onclick = () => { stopPlay(); applyTab2Step(curBStep < 0 ? 0 : Math.min(BSTEPS.length - 1, curBStep + 1)); };
    const bPlay = document.getElementById("btn-t2-tl-play");
    if (bPlay) bPlay.onclick = () => {
      if (t2PlayTimer) { stopPlay(); return; }
      applyTab2Step(0);
      bPlay.textContent = "⏸ 暂停";
      t2PlayTimer = setInterval(() => {
        if (curBStep >= BSTEPS.length - 1) { stopPlay(); return; }
        applyTab2Step(curBStep + 1);
      }, 1800);
    };
    const bClose = document.getElementById("btn-t2-code-close");
    if (bClose) bClose.onclick = () => { document.getElementById("t2-code-overlay").style.display = "none"; };

    const bWith = document.getElementById("btn-t2-with-facade");
    const bNo = document.getElementById("btn-t2-no-facade");
    if (bWith) bWith.onclick = () => { noFacadeMode = false; rebuildTab2Scene(); addT2Log("切换为 With ta_venc 统一门面模式"); };
    if (bNo) bNo.onclick = () => { noFacadeMode = true; rebuildTab2Scene(); addT2Log("切换为 Without ta_venc 高耦合对照模式"); };

    document.querySelectorAll("[data-t2filter]").forEach((btn) => {
      btn.onclick = () => {
        treeFilter = btn.dataset.t2filter;
        document.querySelectorAll("[data-t2filter]").forEach((b) => b.classList.toggle("active-filter", b === btn));
        rebuildTab2Scene();
      };
    });

    const selT2 = document.getElementById("t2-target-select");
    if (selT2) selT2.onchange = () => {
      listMode = selT2.value === "jpeg" ? "dma_pool" : (selT2.value === "irq_fd" ? "irq_table" : "channels");
      rebuildTab2Scene();
    };
    const bAlloc = document.getElementById("btn-t2-alloc-chn");
    if (bAlloc) bAlloc.onclick = () => {
      const sel = document.getElementById("t2-target-select").value;
      if (sel === "irq_fd") {
        listMode = "irq_table";
        irqNodes = [`evfd[${irqNodes.length}] si_fd=${3 + irqNodes.length}`].concat(irqNodes).slice(0, 4);
        listLitIdx = 0;
        addT2Log("EWLRegisterIrqFd 头插绑定至 g_irq_table");
      } else if (sel === "jpeg") {
        listMode = "dma_pool";
        dmaPoolPopped = (dmaPoolPopped % 16) + 1;
        addT2Log(`DmabufHeapMemPool Pop() -> fd=${19 + dmaPoolPopped} (16×4MB ring_)`);
      } else {
        listMode = "channels";
        const idx = chnNodes.length;
        const pick = coreLoads[0] <= coreLoads[1] ? 0 : 1;
        coreLoads[pick]++;
        chnNodes = chnNodes.concat([`chn[${idx}] Core${pick} (kref=1)`]).slice(-4);
        listLitIdx = chnNodes.length - 1;
        addT2Log(`ta_venc_create → 均衡分配 Core${pick} (loads=${coreLoads[0]}:${coreLoads[1]})`);
      }
      rebuildTab2Scene();
    };
    const bIrq = document.getElementById("btn-t2-irq-lookup");
    if (bIrq) bIrq.onclick = () => {
      listMode = "irq_table";
      listScanning = true;
      listLitIdx = Math.min(1, irqNodes.length - 1);
      applyTab2Step(4);
    };
    const bResSlots = document.getElementById("btn-t2-reset");
    if (bResSlots) bResSlots.onclick = () => {
      chnNodes = ["C0: Core0", "C1: Core1"];
      irqNodes = ["ev[0] fd=3", "ev[1] fd=4"];
      coreLoads = [1, 1];
      noFacadeMode = false;
      listMode = "channels";
      applyTab2Step(-1);
    };
    const bResCam = document.getElementById("btn-t2-reset-cam");
    if (bResCam) bResCam.onclick = () => {
      t2UserCameraDirty = false;
      t2Camera.position.set(-0.2, -1.5, 81.5);
      t2Controls.target.set(-0.2, -1.5, 0);
      t2Controls.update();
    };

    addT2Log("Tab 2 就绪：4 棵业务调用树 + channels[128]/g_irq_table[128] 静态槽 + 64MB g_dma_pool");
    applyTab2Step(-1);
  }

  function projectShellCard() {
    const sc = document.getElementById("t2-shell-card");
    if (!sc || !t2ShellMesh || !t2Camera) return;
    const stg = document.getElementById("tab2-stage");
    if (!stg || stg.style.display === "none") { sc.style.display = "none"; return; }
    const w = t2Host.clientWidth, h = t2Host.clientHeight;
    const wp = new THREE.Vector3();
    t2ShellMesh.getWorldPosition(wp);
    const pC = wp.clone().project(t2Camera);
    if (pC.z > 1) { sc.style.display = "none"; return; }
    const cw = 200;
    const ov = document.getElementById("t2-code-overlay");
    const bounds = PREFABS.computeSafeShellBounds
      ? PREFABS.computeSafeShellBounds(t2Host, sc, ov, { minTopWithOverlay: 170, minTop: 176, maxBot: 635 })
      : { minTop: 174, maxBot: h - 180 };
    const ch = Math.max(205, Math.min(395, bounds.maxBot - bounds.minTop));
    const cx = (pC.x * 0.5 + 0.5) * w;
    const cy = (-pC.y * 0.5 + 0.5) * h;
    sc.style.display = "flex";
    sc.style.left = Math.round(cx) + "px";
    sc.style.top = Math.round(cy) + "px";
    sc.style.width = cw + "px";
    sc.style.height = ch + "px";
  }

  window._initTab2IfNeeded = initTab2IfNeeded;
  window._t2SyncSize = () => {
    if (!t2Booted || !t2Renderer) return;
    const w = Math.max(1, t2Host.clientWidth), h = Math.max(1, t2Host.clientHeight);
    t2Camera.aspect = w / h;
    t2Camera.updateProjectionMatrix();
    t2Renderer.setSize(w, h);
  };

  const pv = new THREE.Vector3(), ap = new THREE.Vector3();
  window._t2TickFrame = () => {
    if (!t2Booted || !t2Renderer) return;
    t2Controls.update();
    const t2Dist = t2Camera.position.distanceTo(t2Controls.target);
    const t2Zoom = Math.max(0.76, Math.min(1.85, Math.pow(81.5 / Math.max(24.0, t2Dist), 0.72)));
    if (t2Layer) t2Layer.style.setProperty("--lbl-zoom", t2Zoom.toFixed(3));
    const w = t2Host.clientWidth, h = t2Host.clientHeight;
    for (const l of t2Labels) {
      l.mesh.getWorldPosition(pv);
      pv.y += l.yOffset;
      pv.project(t2Camera);
      if (pv.z > 1) {
        l.el.style.display = "none";
        if (l.lineEl) l.lineEl.style.display = "none";
        if (l.dotEl) l.dotEl.style.display = "none";
        continue;
      }
      l.el.style.display = "block";
      const sx = (pv.x * 0.5 + 0.5) * w + l.dx;
      const sy = (-pv.y * 0.5 + 0.5) * h + l.dy;
      l.el.style.left = sx + "px";
      l.el.style.top = sy + "px";
      if (l.lineEl && l.dotEl && l.anchorCfg) {
        l.mesh.getWorldPosition(ap);
        ap.x += l.anchorCfg.ax || 0;
        ap.y += l.anchorCfg.ay || 0;
        ap.z += l.anchorCfg.az || 0;
        ap.project(t2Camera);
        const ax = (ap.x * 0.5 + 0.5) * w;
        const ay = (-ap.y * 0.5 + 0.5) * h;
        const lx = (l.anchorCfg.attach === "left") ? sx + 10 : sx;
        const isLit = l.el.classList.contains("active-field") || l.el.classList.contains("tree-active-now") || l.el.classList.contains("chain-lit");
        l.lineEl.style.display = "block";
        l.dotEl.style.display = "block";
        l.lineEl.setAttribute("x1", ax.toFixed(1));
        l.lineEl.setAttribute("y1", ay.toFixed(1));
        l.lineEl.setAttribute("x2", lx.toFixed(1));
        l.lineEl.setAttribute("y2", sy.toFixed(1));
        l.lineEl.setAttribute("stroke", isLit ? "#fbbf24" : "rgba(56, 189, 248, 0.58)");
        l.lineEl.setAttribute("stroke-width", isLit ? "1.9" : "1.1");
        l.dotEl.setAttribute("cx", ax.toFixed(1));
        l.dotEl.setAttribute("cy", ay.toFixed(1));
        l.dotEl.setAttribute("fill", isLit ? "#fde047" : "#38bdf8");
      }
    }
    projectShellCard();
    t2Renderer.render(t2Scene, t2Camera);
  };

  window._auditTab2Layout = () => {
    if (!t2Booted) return null;
    const vp = t2Host.getBoundingClientRect();
    const ban = document.getElementById("t2-seq-banner");
    const banBot = ban ? ban.getBoundingClientRect().bottom : (vp.top + 102);
    const ov = document.getElementById("t2-code-overlay");
    const cr = (ov && getComputedStyle(ov).display !== "none") ? ov.getBoundingClientRect() : null;
    const sc = document.getElementById("t2-shell-card");
    const sr = (sc && getComputedStyle(sc).display !== "none") ? sc.getBoundingClientRect() : null;
    const rects = t2Labels.filter((l) => l.el.style.display !== "none").map((l) => {
      const r = l.el.getBoundingClientRect();
      return {
        id: l.el.dataset.nodeId || l.el.textContent.trim(),
        left: r.left, right: r.right, top: r.top, bottom: r.bottom,
        inVp: r.left >= vp.left - 1 && r.right <= vp.right + 1 && r.top >= banBot - 1 && r.bottom <= vp.bottom - 2
      };
    });
    const overlaps = [], shellOverlaps = [], codeOverlaps = [];
    for (let i = 0; i < rects.length; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i], b = rects[j];
        if (a.left < b.right - 2 && a.right > b.left + 2 && a.top < b.bottom - 2 && a.bottom > b.top + 2) overlaps.push([a.id, b.id]);
      }
      const r = rects[i];
      if (sr && sr.left < r.right - 2 && sr.right > r.left + 2 && sr.top < r.bottom - 2 && sr.bottom > r.top + 2) shellOverlaps.push(r.id);
      if (cr && cr.left < r.right - 2 && cr.right > r.left + 2 && cr.top < r.bottom - 2 && cr.bottom > r.top + 2) codeOverlaps.push(r.id);
    }
    return {
      booted: t2Booted, curBStep, noFacadeMode,
      totalVisible: rects.length,
      clipped: rects.filter((r) => !r.inVp).map((r) => r.id),
      overlaps, shellOverlaps, codeOverlaps,
      shellHasDollar: sc ? sc.innerText.includes("$") : false
    };
  };
})();
