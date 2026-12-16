/* libenc24_tab_jpeg_pp.js
 * Tab 3: PreProcess + CamStab 3D Optical Bench (Left) & JPEG 64-bit Header-Entropy Stitcher (Right).
 */
(function () {
  "use strict";
  const E = window.ENC3D;
  const gJpeg = new THREE.Group();
  gJpeg.visible = false;
  E.scene.add(gJpeg);

  // State
  let ppFormat = "YUV420P"; // 'YUV420P' | 'RGBX8888'
  let rot90 = false;
  let camStabJitter = false;
  let high32Mismatch = false;
  let restartSliceMode = false;
  let jpegActiveStep = 0;

  // Meshes
  let ppGroup, inputStackGroup, cropFrameMesh, sadGridGroup, rotStageMesh, scaleBranchMesh, roiBranchMesh;
  let jpgGroup, cpuHdrMesh, msbLatch, lsbLatch, ddrWordsGroup, tempDmaMesh, rstMarkers = [];
  let poolGroup, poolSlots = [], poolPoppedIdx = 0;
  let jpegTreeGroup, jpegTreeNodes = [], jpegTreeLabels = [];
  let pipeGroup = new THREE.Group();
  gJpeg.add(pipeGroup);

  function buildJpegPpScene() {
    /* ---------- LEFT LAB: PreProcess + CamStab Optical Bench ---------- */
    ppGroup = new THREE.Group();
    ppGroup.position.set(-4.3, 0.0, 0.0);
    gJpeg.add(ppGroup);

    const ppBase = E.makeBox(7.2, 0.28, 6.4, 0x0f172a, { edgeColor: 0x14b8a6 });
    ppBase.position.y = -1.5;
    E.bindHit(ppBase, "j3_pp", ppGroup);
    ppGroup.add(ppBase);

    // Input format planes stack (Z = -1.6)
    inputStackGroup = new THREE.Group();
    inputStackGroup.position.set(-2.1, 0.0, -1.5);
    for (let i = 0; i < 3; i++) {
      const cols = [0x38bdf8, 0x818cf8, 0xc084fc];
      const pl = E.makeBox(1.8, 1.25, 0.22, cols[i], { emissive: cols[i] });
      pl.position.z = i * 0.32;
      E.bindHit(pl, "j3_pp", ppGroup);
      inputStackGroup.add(pl);
    }
    ppGroup.add(inputStackGroup);

    // CamStab 3x3 SAD Grid floating neatly above input stack
    sadGridGroup = new THREE.Group();
    sadGridGroup.position.set(-2.0, 2.0, -1.3);
    for (let r = -1; r <= 1; r++) {
      for (let c = -1; c <= 1; c++) {
        const cell = E.makeBox(0.45, 0.45, 0.2, (r === 0 && c === 0) ? 0x14b8a6 : 0x0ea5e9, { emissive: 0x0f766e });
        cell.position.set(c * 0.56, r * 0.56, 0);
        E.bindHit(cell, "j3_camstab", ppGroup);
        sadGridGroup.add(cell);
      }
    }
    ppGroup.add(sadGridGroup);

    // Dynamic Crop Window Frame driven by CamStab GMV
    cropFrameMesh = E.makeBox(1.5, 1.05, 0.3, 0xfbbf24, { transparent: true, opacity: 0.24, edgeColor: 0xfbbf24, edgeOpacity: 0.95 });
    cropFrameMesh.position.set(-0.2, 0.0, -1.2);
    E.bindHit(cropFrameMesh, "j3_camstab", ppGroup);
    ppGroup.add(cropFrameMesh);

    // 90° Rotator + BT.601/709 Color Conversion Prism
    rotStageMesh = E.makeBox(1.25, 1.0, 0.5, 0x7c3aed, { emissive: 0x6d28d9 });
    rotStageMesh.position.set(1.25, 0.0, -0.4);
    E.bindHit(rotStageMesh, "j3_pp", ppGroup);
    ppGroup.add(rotStageMesh);

    // 3 Output Branches: Main H1 Enc, AI Bypass YUYV Scaler, Adaptive ROI Map
    const mainOut = E.makeBox(1.3, 0.78, 0.78, 0x22d3ee, { emissive: 0x0891b2 });
    mainOut.position.set(2.6, 0.0, -1.5);
    E.bindHit(mainOut, "j3_pp", ppGroup);
    ppGroup.add(mainOut);

    scaleBranchMesh = E.makeBox(1.25, 0.68, 0.78, 0x10b981, { emissive: 0x059669 });
    scaleBranchMesh.position.set(2.2, -0.35, 1.4);
    E.bindHit(scaleBranchMesh, "j3_ai_roi", ppGroup);
    ppGroup.add(scaleBranchMesh);

    roiBranchMesh = E.makeBox(1.25, 0.68, 0.78, 0xf59e0b, { emissive: 0xd97706 });
    roiBranchMesh.position.set(0.2, -0.35, 2.0);
    E.bindHit(roiBranchMesh, "j3_ai_roi", ppGroup);
    ppGroup.add(roiBranchMesh);

    /* ---------- RIGHT LAB: JPEG 64-bit Stitcher + High-32-bit Fallback ---------- */
    jpgGroup = new THREE.Group();
    jpgGroup.position.set(4.1, 0.0, 0.0);
    gJpeg.add(jpgGroup);

    const jpgBase = E.makeBox(7.2, 0.28, 6.4, 0x0f172a, { edgeColor: 0xf59e0b });
    jpgBase.position.y = -1.5;
    E.bindHit(jpgBase, "j3_stitch", jpgGroup);
    jpgGroup.add(jpgBase);

    // Row of 64-bit aligned DDR Word Blocks (distinct Violet header vs Cyan payload words)
    ddrWordsGroup = new THREE.Group();
    ddrWordsGroup.position.set(0, -0.65, -1.6);
    for (let i = 0; i < 6; i++) {
      const col = i < 2 ? 0x9333ea : 0x06b6d4;
      const w = E.makeBox(0.92, 0.78, 1.12, col, { emissive: col });
      w.position.set(-2.5 + i * 1.02, 0, 0);
      E.bindHit(w, i < 2 ? "j3_stitch" : "j3_pool", jpgGroup);
      ddrWordsGroup.add(w);
    }
    jpgGroup.add(ddrWordsGroup);

    // CPU Header Block (Purple-Violet) vs Rose/Crimson 32-bit MSB & LSB Bit-Stitcher Latches
    cpuHdrMesh = E.makeBox(1.9, 0.62, 0.95, 0xa855f7, { emissive: 0x7e22ce });
    cpuHdrMesh.position.set(-2.0, 1.35, -1.6);
    E.bindHit(cpuHdrMesh, "j3_stitch", jpgGroup);
    jpgGroup.add(cpuHdrMesh);

    msbLatch = E.makeBox(1.2, 0.68, 0.95, 0xf43f5e, { emissive: 0xe11d48 });
    msbLatch.position.set(-0.85, 0.55, 0.25);
    E.bindHit(msbLatch, "j3_stitch", jpgGroup);
    lsbLatch = E.makeBox(1.2, 0.68, 0.95, 0xfb7185, { emissive: 0xe11d48 });
    lsbLatch.position.set(0.65, 0.55, 0.25);
    E.bindHit(lsbLatch, "j3_stitch", jpgGroup);
    jpgGroup.add(msbLatch, lsbLatch);

    // High-32-bit Same-Bank Temp DMA-BUF + CPU memcpy bypass (Front-Left of JPEG lab)
    tempDmaMesh = E.makeBox(3.1, 0.8, 1.3, 0xf59e0b, { emissive: 0xd97706, transparent: true, opacity: 0.94 });
    tempDmaMesh.position.set(-1.1, -0.2, 2.25);
    tempDmaMesh.visible = false;
    E.bindHit(tempDmaMesh, "j3_high32", jpgGroup);
    jpgGroup.add(tempDmaMesh);

    // Global DMA Pool 16-slot ring (DmabufHeapMemPool::ring_[16], 16 x 4MB carveout fds) cleanly at right-front corner
    poolGroup = new THREE.Group();
    poolGroup.position.set(2.55, 0.05, 1.45);
    const poolTray = E.makeBox(2.2, 0.14, 2.2, 0x064e3b, { edgeColor: 0x34d399 });
    poolTray.position.y = -0.35;
    E.bindHit(poolTray, "j3_pool", jpgGroup);
    poolGroup.add(poolTray);
    poolSlots = [];
    for (let pi = 0; pi < 16; pi++) {
      const r = Math.floor(pi / 4), c = pi % 4;
      const isPop = pi === poolPoppedIdx;
      const slMesh = E.makeBox(0.38, 0.56, 0.38, isPop ? 0xd97706 : 0x10b981, {
        emissive: isPop ? 0xf59e0b : 0x059669,
        edgeColor: isPop ? 0xfde047 : 0x6ee7b7
      });
      slMesh.position.set(-0.72 + c * 0.48, 0.02, -0.72 + r * 0.48);
      E.bindHit(slMesh, "j3_pool", jpgGroup);
      poolGroup.add(slMesh);
      poolSlots.push(slMesh);
    }
    jpgGroup.add(poolGroup);

    // Left ChronoCallTree3D Control Spine for Tab 4 (PreProcess -> High32 -> 64b Stitch -> g_dma_pool)
    jpegTreeGroup = new THREE.Group();
    jpegTreeGroup.position.set(-10.2, 0.2, 0.2);
    const jTrunk = E.makeCylinder(0.08, 0.11, 6.2, 0x8b5a2b, { emissive: 0x451a03 });
    jpegTreeGroup.add(jTrunk);
    const jSpineDefs = [
      { y: 2.3, depth: 0, node: "j3_pp", title: "1.PreProcess+SAD", sub: "17格式/防抖/AI缩放", target: () => ppGroup.position },
      { y: 0.8, depth: 1, node: "j3_high32", title: "2.High-32bit检查", sub: "Temp DMA+memcpy", target: () => jpgGroup.position.clone().add(new THREE.Vector3(-0.3, 0.8, 0.8)) },
      { y: -0.7, depth: 1, node: "j3_stitch", title: "3.MSB/LSB缝合", sub: "outputStrmBase&=~7", target: () => jpgGroup.position.clone().add(new THREE.Vector3(-0.3, 1.1, 0)) },
      { y: -2.2, depth: 0, node: "j3_pool", title: "4.g_dma_pool[16]", sub: "Pop/Push 4MB ring_", target: () => jpgGroup.position.clone().add(poolGroup.position) },
    ];
    jpegTreeNodes = [];
    const jCoords = [];
    let jStemLastY = null;
    jSpineDefs.forEach((sd, idx) => {
      const depth = sd.depth || 0;
      const leafX = 1.05 + depth * 0.82;
      if (depth > 0 && jCoords[0]) {
        const px = jCoords[0].x;
        const pyStart = jStemLastY !== null ? jStemLastY : (jCoords[0].y - 0.21);
        jStemLastY = sd.y;
        const dropH = Math.abs(pyStart - sd.y);
        if (dropH > 0.02) {
          const drop = E.makeBox(0.06, dropH, 0.06, 0x38bdf8, { emissive: 0x0284c7 });
          drop.position.set(px, (pyStart + sd.y) * 0.5, 0);
          jpegTreeGroup.add(drop);
        }
        const twigLen = Math.max(0.14, (leafX - 0.34) - px);
        const twig = E.makeBox(twigLen, 0.065, 0.065, 0x38bdf8, { emissive: 0x0284c7 });
        twig.position.set(px + twigLen * 0.5, sd.y, 0);
        jpegTreeGroup.add(twig);
      } else {
        const twig = E.makeBox(0.74, 0.08, 0.08, 0x6b472f, { emissive: 0x451a03 });
        twig.position.set(0.37, sd.y, 0);
        jpegTreeGroup.add(twig);
      }
      const leaf = E.makeBox(0.68, 0.42, 0.36, idx === jpegActiveStep ? 0xd97706 : 0x059669, {
        emissive: idx === jpegActiveStep ? 0xf59e0b : 0x10b981,
        edgeColor: idx === jpegActiveStep ? 0xfde047 : 0x6ee7b7
      });
      leaf.position.set(leafX, sd.y, 0);
      jCoords[idx] = { x: leafX, y: sd.y };
      E.bindHit(leaf, sd.node, jpegTreeGroup);
      jpegTreeGroup.add(leaf);
      jpegTreeNodes.push({ leaf, sd, idx });
    });
    gJpeg.add(jpegTreeGroup);

    // Restart-Interval Slice Markers (DRI / RST0..RST2)
    for (let k = 0; k < 3; k++) {
      const m = E.makeBox(0.16, 1.15, 1.3, 0xfef08a, { emissive: 0xeab308 });
      m.position.set(0.02 + k * 1.02, -0.5, -1.6);
      m.visible = false;
      E.bindHit(m, "j3_stitch", jpgGroup);
      jpgGroup.add(m);
      rstMarkers.push(m);
    }

    rebuildJpegPipes();

    // Register detailed Tab 3 nodes
    E.registerNode({
      id: "j3_pp", title: "EncPreProcess 统一前处理器 (17格式/裁剪/旋转/CSC)", badge: "COMMON PP", provenance: "hantro",
      file: "packages/libenc24/source/common/encpreprocess.c:192 & :288-382",
      what: "查表 rgb32InputSwap[17] 处理字节序，执行 16px Overfill 补边、动态裁剪、90度转置与 BT.601/709 色彩空间转换，供 H.264 与 JPEG 共用。",
      why: "不用 CPU swscale！摄像头出来的 YUYV/NV12/RGBX8888 传感器原图一次 DMA 进入芯片直接变成标准宏观编码输入。",
      tags: ["rgb32InputSwap[17]", "90° Rotate", "BT.601 / BT.709"],
      snippetKey: "pp_swap", modalKey: "jpeg_stitch",
      chainKeys: ["j3_pp", "j3_camstab", "j3_ai_roi", "j3_stitch"],
    });
    E.registerNode({
      id: "j3_camstab", title: "VideoStb 硬件视频防抖 (Reg40..50 & 3x3 SAD)", badge: "CAMSTAB", provenance: "hantro",
      file: "packages/libenc24/source/camstab/vidstabcommon.c:30-62 & vidstabapi.c:230",
      what: "硬件输出下一帧 3x3 九宫格灰阶运动 SAD 矩阵 regMirror[40..50] 及亚像素 rGmvX/Y，实时微调 EncPreProcess 的裁剪框 offset。",
      why: "相比在 ARM/RISC-V CPU 上跑块匹配光流省下极大算力，同时与主编码共享前处理窗，几乎无延迟。",
      snippetKey: "vs_common",
      chainKeys: ["j3_camstab", "j3_pp"],
    });
    E.registerNode({
      id: "j3_ai_roi", title: "旁路 AI 缩放输出 (scaledImage) & 肤色/滤波 AROI 辅助", badge: "BYPASS AI/ROI", provenance: "hantro",
      file: "packages/libenc24/source/common/encpreprocess.c:391,528-868 · H264CodeFrame.c:420-617",
      what: "encpreprocess.c 计算旁路小分辨率 scaledImage 并提供 SkinMb/FilterMap/ScoreMb 肤色与滤波算分，协同 H264CodeFrame.c 生成 AROI segmentMap；JPEG 侧主要使用 scaledImage 旁路缩放与防抖裁剪。",
      why: "一鱼多吃：主码流高画质编码、旁路小图送 AI 推理，H.264 场景下前背景自适应调整 QP 省流。",
      snippetKey: "pp_fn",
      chainKeys: ["j3_pp", "j3_ai_roi"],
    });
    E.registerNode({
      id: "j3_stitch", title: "JPEG 64-bit 软硬接力拼接 (strmStartMSB / LSB)", badge: "64-BIT STITCH", provenance: "hantro",
      file: "packages/libenc24/source/jpeg/EncJpegCodeFrame.c:189-236",
      what: "CPU 先在码流缓冲写完 SOI..SOS 头，算出 byteCnt & 7 的剩余 1..7 字节与 firstFreeBit，搬进 strmStartMSB/LSB；硬件从 outputStrmBase &= ~7 (8字节对齐) 无缝续写熵编码直达 EOI(FFD9)。",
      why: "JPEG 各种 APP/DQT/DHT/COM 段长度不是 8 的倍数，而 ASIC AXI/DMA 只接受 64-bit 对齐首地址。没有这对 MSB/LSB 寄存器，软件得额外拼接全帧数据。",
      pitfall: "开启 Restart Interval (DRI) 时，每过 N 个 MCU 会插 RSTm 同步标并触发 slice IRQ (0x100)；kernel 需忽略 0x100 单独到达防提前唤醒！",
      tags: ["outputStrmBase &= ~7", "strmStartMSB/LSB", "DRI / RSTm"],
      snippetKey: "jcf_fn", modalKey: "jpeg_stitch",
      chainKeys: ["j3_stitch", "j3_pool", "j3_pp"],
    });
    E.registerNode({
      id: "j3_high32", title: "高 32 位地址不一致兜底 (Temp DMA + CPU memcpy)", badge: "TACO CRITICAL", provenance: "taco",
      file: "packages/libenc24/source/jpeg/taco_jenc_interface.c:481-523 & :618-630",
      what: "检测 (input_phys_addr>>32 & 0xF) != (output_phys_addr>>32 & 0xF)。只要跨了 4GB 段，立即临时申请同高 32 位 DMA-BUF 供硬件写入，完成后 memcpy 回用户 output。",
      why: "单核仅有一条 sysreg 高 4 位地址窗口，输入输出不能分处不同高段！这是 64 位片上内存超越 4GB 后极其真实且隐蔽的硬件踩坑解决补丁。",
      tags: ["input_high_bits != output", "use_custom_allocation", "memcpy fallback"],
      snippetKey: "tj_high32", modalKey: "jpeg_stitch",
      chainKeys: ["j3_high32", "j3_stitch", "j3_pool"],
    });
    E.registerNode({
      id: "j3_pool", title: "64MB (16×4MB) 全局 g_dma_pool 与 FFmpeg 按帧分配", badge: "TACO POOL", provenance: "taco",
      file: "packages/libenc24/source/jpeg/taco_jenc_interface.c:102-112,202-225,677-739",
      what: "首个 taco_jenc_create() 且 is_external_mem!=1 时按需创建默认 64MB (PREALLOCATED_SIZE_DEFAULT 4MB × 16，可由 /boot/firmware/config.txt 调整) carveout-heap-cacheable 全局池 g_dma_pool；常规帧 O(1) MemPoolPop/Push 复用，FFmpeg 大帧超单块上限则走专用 DmabufHeapAlloc(dedicated=1)。",
      why: "高频连续抓拍如果每帧走内核 dma-buf alloc+free 延迟巨大，按需建池能压平 P99 耗时。",
      tags: ["g_dma_pool 64MB(16×4MB)", "DmabufHeapMemPoolPop", "FFmpeg dedicated=1"],
      snippetKey: "tj_ffmpeg", modalKey: "jpeg_stitch",
      chainKeys: ["j3_pool", "j3_stitch"],
    });
  }

  function rebuildJpegPipes() {
    while (pipeGroup.children.length) pipeGroup.remove(pipeGroup.children[0]);
    // Main bridge from PreProcess to JPEG DDR words
    pipeGroup.add(E.makeTube([new THREE.Vector3(-1.7, 0.0, -1.5), new THREE.Vector3(1.6, -0.65, -1.6)], 0.065, 0x22d3ee, 0.85));
    // CPU header -> MSB/LSB -> DDR word 2
    pipeGroup.add(E.makeTube([new THREE.Vector3(2.1, 1.35, -1.6), new THREE.Vector3(3.3, 0.55, 0.25)], 0.05, 0xa855f7, 0.85));
    pipeGroup.add(E.makeTube([new THREE.Vector3(4.75, 0.55, 0.25), new THREE.Vector3(4.6, -0.65, -1.6)], 0.05, 0xf43f5e, 0.85));
    jpegTreeNodes.forEach(({ leaf, sd, idx }) => {
      const p1 = new THREE.Vector3(jpegTreeGroup.position.x + leaf.position.x + 0.35, jpegTreeGroup.position.y + leaf.position.y, 0.2);
      const p2 = sd.target();
      const cols = [0x14b8a6, 0xf43f5e, 0xa855f7, 0x10b981];
      pipeGroup.add(E.makeTube([p1, p2], 0.036, cols[idx], 0.58));
    });
  }

  function syncJpegTreeAndPoolVisuals() {
    poolSlots.forEach((sl, pi) => {
      const isPop = pi === poolPoppedIdx;
      sl.material.color.setHex(isPop ? 0xd97706 : 0x10b981);
      sl.material.emissive.setHex(isPop ? 0xf59e0b : 0x059669);
      sl.scale.y = isPop ? 1.45 : 1.0;
      sl.position.y = isPop ? 0.18 : 0.02;
    });
    jpegTreeNodes.forEach(({ leaf, idx }) => {
      const active = idx === jpegActiveStep;
      const done = idx < jpegActiveStep;
      leaf.material.color.setHex(active ? 0xd97706 : (done ? 0x059669 : 0x1e293b));
      leaf.material.emissive.setHex(active ? 0xf59e0b : (done ? 0x10b981 : 0x0f172a));
    });
    jpegTreeLabels.forEach((rec, idx) => {
      const domEl = rec && rec.el ? rec.el : rec;
      if (!domEl || !domEl.classList) return;
      domEl.classList.toggle("active-field", idx === jpegActiveStep);
      domEl.classList.toggle("done-field", idx < jpegActiveStep);
    });
  }

  function applyJpegStates() {
    if (!ppGroup) return;
    // Format stack change
    inputStackGroup.children.forEach((pl, idx) => {
      if (ppFormat === "RGBX8888") {
        pl.material.color.setHex([0xf43f5e, 0x10b981, 0x3b82f6][idx]);
        pl.position.z = idx * 0.14;
      } else {
        pl.material.color.setHex([0x38bdf8, 0x818cf8, 0xc084fc][idx]);
        pl.position.z = idx * 0.36;
      }
    });
    tempDmaMesh.visible = high32Mismatch;
    rstMarkers.forEach((m) => { m.visible = restartSliceMode; });
  }

  const jpegSteps = [
    { id: "js1", title: "1. EncPreProcess + VideoStb 光学预处理", badge: "PP", node: "j3_pp", desc: "17种格式归一 + 防抖 3x3 SAD 动态裁剪 + 90°旋转 + 旁路 AI 缩放图。" },
    { id: "js2", title: "2. High-32-bit PhysAddr 同段检测", badge: "TACO", node: "j3_high32", desc: "若 input/output 高4位不同，临时分配同高段缓冲并在编后 CPU memcpy。" },
    { id: "js3", title: "3. CPU 写 SOI..SOS + MSB/LSB 位缝合", badge: "STITCH", node: "j3_stitch", desc: "尾零 1..7 字节进 strmStartMSB/LSB，硬件从 addr&~7 无缝写入 EOI。" },
    { id: "js4", title: "4. g_dma_pool 64MB (16×4MB) 池化零拷贝归还", badge: "POOL", node: "j3_pool", desc: "DmabufHeapMemPoolPop/Push 复用物理连续帧与码流缓冲。" },
  ];

  function renderJpegLeft() {
    document.getElementById("left-body").innerHTML = `
      <div class="q-banner">
        <div class="q-tag">Q3 · 预处理/防抖 + JPEG 软硬接力实验台</div>
        <div class="q-title">CPU 写的 JPEG 头与硬件怎么在 64-bit 地址缝合？跨 4GB 高位不同怎么办？</div>
        <div class="q-sub">左侧看 17格式/防抖/AI缩放；右侧看 SOI..SOS 如何借 MSB/LSB 与硬件对齐拼接。</div>
      </div>

      <div class="section-label">左侧 PreProcess &amp; 防抖实验</div>
      <div class="ctl-grid">
        <button class="ctl-btn ${ppFormat === "RGBX8888" ? "amber active" : ""}" id="j3-btn-fmt">格式: ${ppFormat === "RGBX8888" ? "RGBX8888 (Swap表)" : "YUV420P 3平面"}</button>
        <button class="ctl-btn ${rot90 ? "active" : ""}" id="j3-btn-rot">↻ 90° 硬件旋转: ${rot90 ? "ON" : "OFF"}</button>
        <button class="ctl-btn emerald ${camStabJitter ? "active" : ""}" id="j3-btn-stab">📷 注入抖动触发 CamStab: ${camStabJitter ? "补偿中" : "关闭"}</button>
      </div>

      <div class="section-label">右侧 JPEG 拼接 &amp; 坑点复现</div>
      <div class="ctl-grid">
        <button class="ctl-btn danger ${high32Mismatch ? "active" : ""}" id="j3-btn-h32">⚠ 模拟高低 32 位地址冲突 (Temp+memcpy)</button>
        <button class="ctl-btn ${restartSliceMode ? "active" : ""}" id="j3-btn-ri">✂ Restart Interval Slice 切片: ${restartSliceMode ? "ON" : "OFF"}</button>
        <button class="ctl-btn emerald" id="j3-btn-pop">🔄 Pop 4MB dma_buf (ring_[${poolPoppedIdx}])</button>
      </div>

      <div class="section-label">软硬接力 4 步</div>
      ${jpegSteps.map((s, idx) => `
        <div class="step-card ${idx === jpegActiveStep ? "active" : ""}" data-j3step="${idx}">
          <div class="step-head"><span>${s.title}</span><span class="step-badge">${s.badge}</span></div>
          <div class="step-desc">${s.desc}</div>
        </div>
      `).join("")}
      <button class="ctl-btn" id="j3-btn-reset-cam" style="width:100%;margin-top:6px;">🎯 重置 Tab 4 3D 视角</button>
    `;

    document.getElementById("j3-btn-fmt").onclick = () => {
      ppFormat = (ppFormat === "YUV420P") ? "RGBX8888" : "YUV420P";
      applyJpegStates(); renderJpegLeft(); E.selectNode("j3_pp");
    };
    document.getElementById("j3-btn-rot").onclick = () => {
      rot90 = !rot90; renderJpegLeft(); E.selectNode("j3_pp");
    };
    document.getElementById("j3-btn-stab").onclick = () => {
      camStabJitter = !camStabJitter; renderJpegLeft(); E.selectNode("j3_camstab");
    };
    document.getElementById("j3-btn-h32").onclick = () => {
      high32Mismatch = !high32Mismatch;
      applyJpegStates(); renderJpegLeft();
      if (high32Mismatch) {
        E.spawnPacket(gJpeg, [new THREE.Vector3(-2.4, 0, -1.8), new THREE.Vector3(5.4, 0.2, 2.25), new THREE.Vector3(8.6, 0.2, 1.5)], 0xf59e0b, 0.28, 1.6, true);
      } else { E.clearPackets(); }
      E.selectNode("j3_high32");
    };
    document.getElementById("j3-btn-ri").onclick = () => {
      restartSliceMode = !restartSliceMode; applyJpegStates(); renderJpegLeft(); E.selectNode("j3_stitch");
    };
    const bPop = document.getElementById("j3-btn-pop");
    if (bPop) bPop.onclick = () => {
      poolPoppedIdx = (poolPoppedIdx + 1) % 16;
      syncJpegTreeAndPoolVisuals();
      renderJpegLeft();
      E.selectNode("j3_pool");
    };
    const bJ3Res = document.getElementById("j3-btn-reset-cam");
    if (bJ3Res) bJ3Res.onclick = () => E.setCamera([-0.4, 11.2, 25.0], [-0.4, -1.65, 0], true);
    document.querySelectorAll("[data-j3step]").forEach((el) => {
      el.onclick = () => tabMod.selectStep(Number(el.dataset.j3step));
    });
  }

  const tabMod = {
    group: gJpeg,
    defaultCam: { pos: [-0.4, 11.2, 25.0], target: [-0.4, -1.65, 0] },
    steps: jpegSteps,
    activeStep: 0,
    onDragUpdate: rebuildJpegPipes,
    selectStep: (idx) => {
      jpegActiveStep = idx;
      tabMod.activeStep = idx;
      if (idx === 3) poolPoppedIdx = (poolPoppedIdx + 1) % 16;
      syncJpegTreeAndPoolVisuals();
      renderJpegLeft();
      E.selectNode(jpegSteps[idx].node);
    },
    activate: () => {
      E.setCamera([-0.4, 11.2, 25.0], [-0.4, -1.65, 0], true);
      jpegTreeLabels = jpegTreeNodes.map(({ leaf, sd, idx }) =>
        E.addLabel(leaf, new THREE.Vector3(0, 0.45, 0), sd.title, sd.sub, sd.node, idx === jpegActiveStep ? "active-field" : "")
      );
      E.addLabel(sadGridGroup, new THREE.Vector3(0, 1.45, 0), "CamStab 3x3 SAD", "Reg40..50 -> GMV", "j3_camstab");
      E.addLabel(ppGroup, new THREE.Vector3(0.8, 0.9, -1.5), "EncPreProcess", "17格式/裁剪/90°旋/BT601", "j3_pp");
      E.addLabel(scaleBranchMesh, new THREE.Vector3(-0.7, 0.8, 0.6), "旁路 AI 缩放 & ROI", "scaledImage + segmentMap", "j3_ai_roi");
      E.addLabel(cpuHdrMesh, new THREE.Vector3(0, 1.1, 0), "CPU JPEG Header", "SOI/APP0/DQT/SOF0/DHT/SOS", "j3_stitch", "custom");
      E.addLabel(msbLatch, new THREE.Vector3(-0.35, 1.55, 0), "64-bit strmStartMSB/LSB", "余数位接力 & addr&=~7", "j3_stitch", "warn");
      E.addLabel(tempDmaMesh, new THREE.Vector3(-0.3, 0.85, 0.6), "高32位冲突中转 DMA", "Temp + CPU memcpy()", "j3_high32", "custom");
      E.addLabel(jpgGroup, new THREE.Vector3(2.90, 1.55, 1.4), "g_dma_pool 16×4MB ring_", "DmabufHeapMemPool Pop/Push", "j3_pool");
      applyJpegStates();
      syncJpegTreeAndPoolVisuals();
      renderJpegLeft();
      E.selectNode("j3_stitch");
    },
    tick: (dt) => {
      const t = performance.now() * 0.004;
      if (rotStageMesh) {
        const targetZ = rot90 ? Math.PI * 0.5 : 0;
        rotStageMesh.rotation.z += (targetZ - rotStageMesh.rotation.z) * Math.min(1, dt * 7);
      }
      if (cropFrameMesh) {
        cropFrameMesh.position.x = -0.2 + (camStabJitter ? Math.sin(t * 2.1) * 0.42 : 0);
        cropFrameMesh.position.y = camStabJitter ? Math.cos(t * 1.7) * 0.25 : 0;
      }
      if (high32Mismatch && tempDmaMesh) {
        tempDmaMesh.material.emissiveIntensity = 0.35 + Math.sin(t * 1.5) * 0.2;
      }
    },
  };

  buildJpegPpScene();
  E.registerTab("jpeg", tabMod);
})();
