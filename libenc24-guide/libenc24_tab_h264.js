/* libenc24_tab_h264.js
 * Tab 2: H.264 Core Business Logic 3D Engine Room (source/h264/).
 * Visualizes in genuine interactive 3D:
 *   A. GOP / IDR / LTR Cadence + streamHeaders[1024] Prepend Strip
 *   B. HRD Leaky Bucket Water Tank (virtualBuffer.bucketFullness) + PicSkip + R-Q QP Pillar
 *   C. 3-Slot DPB Rotating Carousel (refPic[0..2]) enforcing ChrBaseR != ChrBaseW
 *   D. 4-Tier SpeedPreset Hardware Switchboard (H264SpeedPresetTools)
 */
(function () {
  "use strict";
  const E = window.ENC3D;
  const gH264 = new THREE.Group();
  gH264.visible = false;
  E.scene.add(gH264);

  // Interactive simulation state
  let speedPreset = 0; // 0:DEFAULT, 1:FAST, 2:FASTER, 3:FASTEST
  let levelGE31 = false;
  let hrdLevel = 0.52; // 0..1.15
  let hrdOverflow = false;
  let qpValue = 26;
  let dpbRotationTarget = 0;
  let dpbStepIdx = 0;
  let gopTick = 0;
  let prependActive = true;
  let h264ActiveStep = 0;

  // Scene handles
  let gopGroup, hdrSlideMesh, frameCubes = [];
  let hrdGroup, tankLiquid, overflowRing, qpBar, skipBadgeMesh;
  let dpbGroup, dpbCarousel, dpbSlots = [];
  let spdGroup, spdBlocks = {};
  let h264TreeGroup, h264TreeNodes = [], h264TreeLabels = [];
  let pipeGroup = new THREE.Group();
  gH264.add(pipeGroup);

  const SPEED_NAMES = ["DEFAULT (0)", "FAST (1)", "FASTER (2)", "FASTEST (3)"];

  function computeSpeedTools(spd, ge31) {
    // Mirrors source/h264/H264SpeedPreset.h:20-26 verbatim
    return {
      cabac: spd < 2,
      qpel: spd === 0,
      deblock_off: spd === 3,
      split_mv: spd === 0,
      inter4x4_off: spd !== 0 || ge31,
    };
  }

  function buildH264Scene() {
    // 1. Sleek flat PCB H.264 Core Dispatcher Disc at center (keeps sightlines open!)
    const hub = E.makeCylinder(1.15, 1.25, 0.36, 0x0e7490, { emissive: 0x0891b2, wire: true });
    hub.position.set(0, -0.65, 0);
    E.bindHit(hub, "h2_core");
    gH264.add(hub);

    // 2. Machine A (Back-Left): GOP Strip + streamHeaders[1024] Prepend
    gopGroup = new THREE.Group();
    gopGroup.position.set(-3.8, 0.2, -2.55);
    const gopTrack = E.makeBox(6.0, 0.26, 2.0, 0x1e293b, { edgeColor: 0xf59e0b });
    gopTrack.position.y = -0.6;
    E.bindHit(gopTrack, "h2_gop", gopGroup);
    gopGroup.add(gopTrack);

    const frameColors = [0xf59e0b, 0x38bdf8, 0x38bdf8, 0x10b981, 0x38bdf8]; // IDR, P, P, LTR, P
    for (let i = 0; i < 5; i++) {
      const c = E.makeBox(0.78, i === 0 ? 1.2 : 0.85, 0.8, frameColors[i], { emissive: frameColors[i] });
      c.position.set(-1.95 + i * 1.02, i === 0 ? 0.15 : 0.0, 0);
      E.bindHit(c, "h2_gop", gopGroup);
      gopGroup.add(c);
      frameCubes.push(c);
    }
    // Sliding SPS/PPS 1024B Golden Block
    hdrSlideMesh = E.makeBox(0.58, 1.2, 0.86, 0xfbbf24, { emissive: 0xd97706 });
    hdrSlideMesh.position.set(-2.72, 0.15, 0);
    E.bindHit(hdrSlideMesh, "h2_gop", gopGroup);
    gopGroup.add(hdrSlideMesh);
    gH264.add(gopGroup);

    // 3. Machine B (Front-Left): HRD Leaky Bucket Translucent Tank + QP R-Q Pillar
    hrdGroup = new THREE.Group();
    hrdGroup.position.set(-3.8, 0.35, 2.65);
    const tankGlass = E.makeBox(1.85, 3.0, 1.85, 0x0f172a, { transparent: true, opacity: 0.14, edgeColor: 0x38bdf8, edgeOpacity: 0.92 });
    E.bindHit(tankGlass, "h2_hrd", hrdGroup);
    tankGlass.userData.noDim = true;
    hrdGroup.add(tankGlass);

    // Liquid inner column clearly visible inside glass cage
    const liqGeom = new THREE.BoxGeometry(1.36, 2.6, 1.36);
    liqGeom.translate(0, 1.3, 0);
    const liqMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.52, transparent: true, opacity: 0.86 });
    tankLiquid = new THREE.Mesh(liqGeom, liqMat);
    tankLiquid.position.set(0, -1.35, 0);
    E.bindHit(tankLiquid, "h2_hrd", hrdGroup);
    hrdGroup.add(tankLiquid);

    // Red overflow threshold ring near top (y = +0.92)
    overflowRing = E.makeBox(2.02, 0.12, 2.02, 0xf43f5e, { emissive: 0xe11d48, wire: false });
    overflowRing.position.y = 0.92;
    overflowRing.userData.noDim = true;
    hrdGroup.add(overflowRing);

    // Skip warning indicator beacon
    skipBadgeMesh = E.makeBox(1.75, 0.4, 0.45, 0xf43f5e, { emissive: 0xf43f5e });
    skipBadgeMesh.position.set(0, 1.9, 0);
    skipBadgeMesh.visible = false;
    E.bindHit(skipBadgeMesh, "h2_hrd", hrdGroup);
    hrdGroup.add(skipBadgeMesh);

    // Adjacent R-Q qpHdr Bar
    const qpGeom = new THREE.BoxGeometry(0.72, 2.6, 0.72);
    qpGeom.translate(0, 1.3, 0);
    qpBar = new THREE.Mesh(qpGeom, new THREE.MeshStandardMaterial({ color: 0xa78bfa, emissive: 0x7c3aed, emissiveIntensity: 0.45 }));
    qpBar.position.set(1.65, -1.35, 0);
    E.bindHit(qpBar, "h2_hrd", hrdGroup);
    hrdGroup.add(qpBar);
    gH264.add(hrdGroup);

    // 4. Machine C (Front-Right): Compact 3-Slot DPB Carousel
    dpbGroup = new THREE.Group();
    dpbGroup.position.set(3.8, 0.0, 2.55);
    const dpbBase = E.makeCylinder(2.05, 2.2, 0.28, 0x1e293b, { wire: true });
    dpbBase.position.y = -0.8;
    E.bindHit(dpbBase, "h2_dpb", dpbGroup);
    dpbGroup.add(dpbBase);

    dpbCarousel = new THREE.Group();
    const slotAngles = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
    const slotMeta = [
      { label: "cur_pic (W)", col: 0x10b981 },
      { label: "last_pic / ipf (R)", col: 0x38bdf8 },
      { label: "LTR / grf (R)", col: 0xf59e0b },
    ];
    for (let i = 0; i < 3; i++) {
      const ang = slotAngles[i];
      const disc = E.makeCylinder(0.72, 0.72, 0.52, slotMeta[i].col, { wire: true, emissive: slotMeta[i].col });
      disc.position.set(Math.cos(ang) * 1.15, 0.08, Math.sin(ang) * 1.15);
      E.bindHit(disc, "h2_dpb", dpbGroup);
      dpbCarousel.add(disc);
      dpbSlots.push(disc);
    }
    dpbGroup.add(dpbCarousel);

    // Non-rotating Recon Write probe (emerald) and Ref Read probe (cyan) proving ChrR != ChrW
    const probeW = E.makeBox(0.42, 0.95, 0.42, 0x34d399, { emissive: 0x10b981 });
    probeW.position.set(-2.15, 0.35, 0); E.bindHit(probeW, "h2_dpb", dpbGroup);
    const probeR = E.makeBox(0.42, 0.95, 0.42, 0x22d3ee, { emissive: 0x06b6d4 });
    probeR.position.set(0, 0.35, 2.15); E.bindHit(probeR, "h2_dpb", dpbGroup);
    dpbGroup.add(probeW, probeR);
    gH264.add(dpbGroup);

    // 5. Machine D (Back-Right): SpeedPreset Hardware Switchboard (5 Sub-Tools)
    spdGroup = new THREE.Group();
    spdGroup.position.set(3.8, 0.1, -2.55);
    const pcb = E.makeBox(5.6, 0.28, 2.5, 0x0f172a, { edgeColor: 0x10b981 });
    pcb.position.y = -0.6;
    E.bindHit(pcb, "h2_speed", spdGroup);
    spdGroup.add(pcb);

    const toolsCfg = [
      { key: "cabac", x: -1.85, col: 0x22d3ee },
      { key: "qpel", x: -0.92, col: 0xf59e0b },
      { key: "split_mv", x: 0.0, col: 0x10b981 },
      { key: "inter4x4", x: 0.92, col: 0xa78bfa },
      { key: "deblock", x: 1.85, col: 0x38bdf8 },
    ];
    toolsCfg.forEach((tc) => {
      const bm = E.makeBox(0.88, 1.45, 1.6, tc.col, { emissive: tc.col });
      bm.position.set(tc.x, 0.3, 0);
      E.bindHit(bm, "h2_speed", spdGroup);
      spdGroup.add(bm);
      spdBlocks[tc.key] = bm;
    });
    gH264.add(spdGroup);

    // Left ChronoCallTree3D Execution Control Spine syncing 1:1 with H264EncStrmEncode phases
    h264TreeGroup = new THREE.Group();
    h264TreeGroup.position.set(-9.6, 0.2, 0.2);
    const trunk = E.makeCylinder(0.08, 0.11, 6.2, 0x8b5a2b, { emissive: 0x451a03 });
    h264TreeGroup.add(trunk);
    const spineDefs = [
      { y: 2.3, depth: 0, node: "h2_gop", title: "1.GOP/SPS", sub: "streamHeaders[1024]", target: () => gopGroup.position },
      { y: 0.8, depth: 1, node: "h2_hrd", title: "2.PicRc/Skip", sub: "bucketFullness", target: () => hrdGroup.position },
      { y: -0.7, depth: 1, node: "h2_dpb", title: "3.DPB SetRef", sub: "ChrR != ChrW", target: () => dpbGroup.position },
      { y: -2.2, depth: 1, node: "h2_speed", title: "4.SpeedPreset", sub: "5工具实时开关", target: () => spdGroup.position },
    ];
    h264TreeNodes = [];
    const h2Coords = [];
    let h2StemLastY = null;
    spineDefs.forEach((sd, idx) => {
      const depth = sd.depth || 0;
      const leafX = 1.05 + depth * 0.82;
      if (depth > 0 && h2Coords[0]) {
        const px = h2Coords[0].x;
        const pyStart = h2StemLastY !== null ? h2StemLastY : (h2Coords[0].y - 0.21);
        h2StemLastY = sd.y;
        const dropH = Math.abs(pyStart - sd.y);
        if (dropH > 0.02) {
          const drop = E.makeBox(0.06, dropH, 0.06, 0x38bdf8, { emissive: 0x0284c7 });
          drop.position.set(px, (pyStart + sd.y) * 0.5, 0);
          h264TreeGroup.add(drop);
        }
        const twigLen = Math.max(0.14, (leafX - 0.34) - px);
        const twig = E.makeBox(twigLen, 0.065, 0.065, 0x38bdf8, { emissive: 0x0284c7 });
        twig.position.set(px + twigLen * 0.5, sd.y, 0);
        h264TreeGroup.add(twig);
      } else {
        const twig = E.makeBox(0.74, 0.08, 0.08, 0x6b472f, { emissive: 0x451a03 });
        twig.position.set(0.37, sd.y, 0);
        h264TreeGroup.add(twig);
      }
      const leaf = E.makeBox(0.68, 0.42, 0.36, idx === h264ActiveStep ? 0xd97706 : 0x059669, {
        emissive: idx === h264ActiveStep ? 0xf59e0b : 0x10b981,
        edgeColor: idx === h264ActiveStep ? 0xfde047 : 0x6ee7b7
      });
      leaf.position.set(leafX, sd.y, 0);
      h2Coords[idx] = { x: leafX, y: sd.y };
      E.bindHit(leaf, sd.node, h264TreeGroup);
      h264TreeGroup.add(leaf);
      h264TreeNodes.push({ leaf, sd, idx });
    });
    gH264.add(h264TreeGroup);

    rebuildH264Pipes();

    // Register H.264 business nodes
    E.registerNode({
      id: "h2_core", title: "H264EncStrmEncode 核心帧调度状态机", badge: "TIER-3 CORE", provenance: "hantro",
      file: "packages/libenc24/source/h264/H264EncApi.c:1475-2029",
      what: "单帧编码全序列：EWLReserveHw 抢核 → GDR → H264BeforePicRc → FrameSkip 判定 → 指针越界校验 → NALU 64位对齐 → EncPreProcess → SetRef → H264CodeFrame。",
      why: "只有严格按这个顺序执行，才能把软件的 RC/GOP/DPB 状态机转成 ASIC regMirror[296] 的确定性硬件快照。",
      tags: ["H264EncStrmEncode", "GDR", "NALU 64-bit"],
      snippetKey: "hapi_enc", modalKey: "h264_biz",
      chainKeys: ["h2_core", "h2_gop", "h2_hrd", "h2_dpb", "h2_speed"],
    });
    E.registerNode({
      id: "h2_gop", title: "GOP/LTR 决策 & streamHeaders[1024] 关键帧拼接", badge: "TACO TIER-2", provenance: "taco",
      file: "packages/libenc24/source/h264/taco_venc_api.c:357-486 & :629-683",
      what: "管理 forceIdr / GOP 长度 / LTR 间隔；IDR 输出前自动 memmove 后移码流并前置拷贝 1024B SPS/PPS；若跳帧则置 lastStreamSkipped 返回 STREAM_EMPTY。",
      why: "解码器与播放器必须从 SPS+PPS 才能随机起播。如果没有 lastStreamSkipped 标志，上层会把 0 字节返回当成硬件卡死超时。",
      pitfall: "注意 streamHeaders[1024] 在首帧 encode_h264_frame_direct() (!streamStarted → H264EncStrmStart) 时抓取一次保存于 channel_t 中，后续 IDR 输出前 memmove 并前置拼接。",
      tags: ["streamHeaders[1024]", "lastStreamSkipped", "LTR"],
      snippetKey: "tv_get_hdr", modalKey: "h264_biz",
      chainKeys: ["h2_gop", "h2_core"],
    });
    E.registerNode({
      id: "h2_hrd", title: "HRD 虚拟漏桶码率控制 (PicSkip + R-Q 模型)", badge: "RATE CONTROL", provenance: "hantro",
      file: "packages/libenc24/source/h264/H264RateControl.c:504-605 & :856-915",
      what: "用 virtualBuffer.bucketFullness 建模 HRD 接收缓冲，R-Q 二次模型推算 qpHdr；一旦桶满溢则调 PicSkip() 弃编码本帧并用虚拟比特抵消超发。",
      why: "保证弱网/固定码流场景下码率瞬间爆发不会撑爆前端缓冲区，代偿代价是平稳地降低瞬时帧率而非花屏。",
      pitfall: "PicSkip 返回给上层 streamSize==0，必须配合 Tier 2 的 TACO_CODEC_STREAM_EMPTY 语义。",
      tags: ["bucketFullness", "PicSkip", "qpHdr R-Q"],
      snippetKey: "hrc_skip", modalKey: "h264_biz",
      chainKeys: ["h2_hrd", "h2_gop", "h2_core"],
    });
    E.registerNode({
      id: "h2_dpb", title: "3-Slot DPB 参考帧轮转与重建色度读写分离", badge: "DPB CAROUSEL", provenance: "hantro",
      file: "packages/libenc24/source/h264/H264PictureBuffer.c:180-350",
      what: "管理 refPic[BUFFER_SIZE+1] (共 3 槽：cur_pic 重建写、last_pic/ipf 前一帧、grf/LTR 长期参考)，每次调用 H264PictureBufferSetRef 更新 ASIC 读写基址。",
      why: "硬件不能对同一块色度内存同时读参考又写重建！源码明确断言 internalImageChrBaseR[0] != internalImageChrBaseW，因此至少需要 3 槽安全轮转 (含 LTR)。",
      pitfall: "若误以 <stdbool.h> 混合编译旧 bool 结构体会导致 refPic 数组偏移错位崩溃 — 详见 Tab 5 3D ABI 排雷实验！",
      tags: ["refPic[3]", "ChrR != ChrW", "ipf / grf"],
      snippetKey: "hpb_ref", modalKey: "h264_biz",
      chainKeys: ["h2_dpb", "h2_core"],
      members: [{ name: "看 refPic 3D ABI 排雷", type: "Tab5", note: "跳转查看 enum bool vs stdbool 崩溃对比", jump: "structs:st_abi" }]
    });
    E.registerNode({
      id: "h2_speed", title: "4 档 SpeedPreset 硬件编码工具动态开关", badge: "TACO PATCH", provenance: "taco",
      file: "packages/libenc24/source/h264/H264SpeedPreset.h:6-28",
      what: "通过 ta_venc_set_speed 实时切换 DEFAULT / FAST / FASTER / FASTEST 四档，精确开闭 QPel、SplitMV、Inter4x4、CABAC 与环路去块滤波。",
      why: "实时视频流经常需要在高画质 (CABAC+QPel) 和高帧率/低功耗 (CAVLC+关去块) 间瞬时切换，无需重构编码通道。",
      pitfall: "注意：只要 Level >= 3.1，即使选 DEFAULT 也会关闭 Inter4x4；切为 FASTER 则把熵编码从 CABAC 切回 CAVLC (节省 cabacCtx 查表带宽)。",
      tags: ["CABAC vs CAVLC", "QPel / SplitMV", "Deblock Off"],
      snippetKey: "speed_preset", modalKey: "h264_biz",
      chainKeys: ["h2_speed", "h2_core"],
    });
  }

  function syncH264TreeVisuals() {
    h264TreeNodes.forEach(({ leaf, idx }) => {
      const active = idx === h264ActiveStep;
      const done = idx < h264ActiveStep;
      leaf.material.color.setHex(active ? 0xd97706 : (done ? 0x059669 : 0x1e293b));
      leaf.material.emissive.setHex(active ? 0xf59e0b : (done ? 0x10b981 : 0x0f172a));
    });
    h264TreeLabels.forEach((rec, idx) => {
      const domEl = rec && rec.el ? rec.el : rec;
      if (!domEl || !domEl.classList) return;
      domEl.classList.toggle("active-field", idx === h264ActiveStep);
      domEl.classList.toggle("done-field", idx < h264ActiveStep);
    });
  }

  function rebuildH264Pipes() {
    while (pipeGroup.children.length) pipeGroup.remove(pipeGroup.children[0]);
    const c = new THREE.Vector3(0, -0.2, 0);
    [gopGroup.position, hrdGroup.position, dpbGroup.position, spdGroup.position].forEach((p, i) => {
      const cols = [0xf59e0b, 0x38bdf8, 0x10b981, 0xa78bfa];
      pipeGroup.add(E.makeTube([c, p.clone().setY(0)], 0.06, cols[i], 0.72));
    });
    h264TreeNodes.forEach(({ leaf, sd, idx }) => {
      const p1 = new THREE.Vector3(h264TreeGroup.position.x + leaf.position.x + 0.35, h264TreeGroup.position.y + leaf.position.y, 0.2);
      const p2 = sd.target().clone().add(new THREE.Vector3(0, 0.1, 0));
      const cols = [0xf59e0b, 0x38bdf8, 0x10b981, 0xa78bfa];
      pipeGroup.add(E.makeTube([p1, p2], 0.036, cols[idx], 0.58));
    });
  }

  function updateSpeedVisuals() {
    const t = computeSpeedTools(speedPreset, levelGE31);
    const states = {
      cabac: t.cabac,
      qpel: t.qpel,
      split_mv: t.split_mv,
      inter4x4: !t.inter4x4_off,
      deblock: !t.deblock_off,
    };
    Object.keys(states).forEach((k) => {
      const m = spdBlocks[k];
      if (!m) return;
      const on = states[k];
      m.scale.y = on ? 1.0 : 0.25;
      m.position.y = on ? 0.3 : -0.25;
      m.material.opacity = on ? 1.0 : 0.35;
      m.material.transparent = !on;
      m.material.emissiveIntensity = on ? 0.48 : 0.05;
    });
  }

  const h264Steps = [
    { id: "s_gop", title: "1. GOP / LTR 决定帧型 + SPS 头前置", badge: "TIER-2", node: "h2_gop", desc: "关键帧触发 memmove+memcpy 拼接 streamHeaders[1024]。" },
    { id: "s_hrd", title: "2. H264BeforePicRc 漏桶算 QP/跳帧", badge: "RC", node: "h2_hrd", desc: "超桶溢流 -> PicSkip 吐 0 字节；正常则更新 qpHdr。" },
    { id: "s_dpb", title: "3. DPB 3槽参考轮转 (ChrR != ChrW)", badge: "DPB", node: "h2_dpb", desc: "锁定 cur_pic Recon 写槽与 ipf/grf Ref 读槽分离。" },
    { id: "s_spd", title: "4. SpeedPreset 物理开闭 ASIC 工具", badge: "ASIC", node: "h2_speed", desc: "按速度档决定 QPel/SplitMV/CABAC/Deblock 开关。" },
  ];

  function renderH264Left() {
    const t = computeSpeedTools(speedPreset, levelGE31);
    document.getElementById("left-body").innerHTML = `
      <div class="q-banner">
        <div class="q-tag">Q2 · H.264 业务编码核心机房</div>
        <div class="q-title">一帧 H.264 在业务层经历哪些决策？漏桶为何跳帧？3槽 DPB 怎么转？</div>
        <div class="q-sub">直接点击下方实验开关，观察右方 4 台 3D 机器同步动作与源码高亮。</div>
      </div>

      <div class="section-label">实验 1：4 档 SpeedPreset 硬件开关矩阵</div>
      <div class="ctl-grid">
        ${SPEED_NAMES.map((nm, i) => `<button class="ctl-btn ${speedPreset === i ? "active" : ""}" data-spd="${i}">${nm}</button>`).join("")}
        <button class="ctl-btn amber ${levelGE31 ? "active" : ""}" id="h2-btn-lvl">H.264 Level &ge; 3.1 (${levelGE31 ? "ON: 关Inter4x4" : "OFF"})</button>
      </div>
      <div style="font-size:10.5px;color:#cbd5e1;margin-bottom:8px;font-family:var(--mono);">
        CABAC=${t.cabac ? 1 : 0} | QPel=${t.qpel ? 1 : 0} | SplitMV=${t.split_mv ? 1 : 0} | Inter4x4=${t.inter4x4_off ? 0 : 1} | Deblock=${t.deblock_off ? 0 : 1}
      </div>

      <div class="section-label">实验 2：HRD 虚拟漏桶溢出 &amp; PicSkip</div>
      <div class="ctl-grid">
        <button class="ctl-btn danger ${hrdOverflow ? "active" : ""}" id="h2-btn-ovf">🔥 注入高复杂度帧 (溢出触发 PicSkip)</button>
        <button class="ctl-btn emerald ${!hrdOverflow ? "active" : ""}" id="h2-btn-norm">💧 恢复稳态码控</button>
      </div>

      <div class="section-label">实验 3：DPB 参考槽轮转 &amp; 关键帧前置</div>
      <div class="ctl-grid">
        <button class="ctl-btn active" id="h2-btn-dpb">↻ DPB 旋转 1 帧 (slot ${dpbStepIdx % 3})</button>
        <button class="ctl-btn amber" id="h2-btn-hdr">🧩 演示 SPS+PPS 前置拼接</button>
      </div>

      <div class="section-label">逐层业务步骤</div>
      ${h264Steps.map((s, idx) => `
        <div class="step-card ${idx === h264ActiveStep ? "active" : ""}" data-h2step="${idx}">
          <div class="step-head"><span>${s.title}</span><span class="step-badge">${s.badge}</span></div>
          <div class="step-desc">${s.desc}</div>
        </div>
      `).join("")}
      <button class="ctl-btn" id="h2-btn-reset-cam" style="width:100%;margin-top:6px;">🎯 重置 Tab 3 3D 视角</button>
    `;

    document.querySelectorAll("[data-spd]").forEach((b) => {
      b.onclick = () => {
        speedPreset = Number(b.dataset.spd);
        updateSpeedVisuals();
        renderH264Left();
        E.selectNode("h2_speed");
      };
    });
    document.getElementById("h2-btn-lvl").onclick = () => {
      levelGE31 = !levelGE31;
      updateSpeedVisuals();
      renderH264Left();
      E.selectNode("h2_speed");
    };
    document.getElementById("h2-btn-ovf").onclick = () => {
      hrdOverflow = true; hrdLevel = 1.06; qpValue = 44;
      skipBadgeMesh.visible = true;
      E.spawnPacket(gH264, [new THREE.Vector3(0, 1.5, 0), hrdGroup.position.clone().setY(2.2)], 0xf43f5e, 0.28, 2.2, false);
      renderH264Left();
      E.selectNode("h2_hrd");
    };
    document.getElementById("h2-btn-norm").onclick = () => {
      hrdOverflow = false; hrdLevel = 0.52; qpValue = 26;
      skipBadgeMesh.visible = false;
      renderH264Left();
      E.selectNode("h2_hrd");
    };
    document.getElementById("h2-btn-dpb").onclick = () => {
      dpbStepIdx++;
      dpbRotationTarget = dpbStepIdx * ((2 * Math.PI) / 3);
      E.spawnPacket(gH264, [dpbGroup.position.clone().add(new THREE.Vector3(0, 0.6, 2.6)), new THREE.Vector3(0, 0.2, 0), dpbGroup.position.clone().add(new THREE.Vector3(-2.6, 0.6, 0))], 0x22d3ee, 0.22, 1.9, false);
      renderH264Left();
      E.selectNode("h2_dpb");
    };
    document.getElementById("h2-btn-hdr").onclick = () => {
      prependActive = !prependActive;
      gopTick = 0;
      E.spawnPacket(gH264, [gopGroup.position.clone().add(new THREE.Vector3(-3.3, 1.0, 0)), new THREE.Vector3(0, 0.2, 0)], 0xfbbf24, 0.25, 1.8, false);
      E.selectNode("h2_gop");
    };
    document.querySelectorAll("[data-h2step]").forEach((el) => {
      el.onclick = () => E.registerTab && window.ENC3D_H264_STEP(Number(el.dataset.h2step));
    });
    const bH2Res = document.getElementById("h2-btn-reset-cam");
    if (bH2Res) bH2Res.onclick = () => E.setCamera([-0.4, 11.6, 24.0], [-0.4, -1.5, 0.1], true);
  }

  window.ENC3D_H264_STEP = (idx) => {
    h264ActiveStep = idx;
    tabMod.activeStep = idx;
    syncH264TreeVisuals();
    renderH264Left();
    E.selectNode(h264Steps[idx].node);
  };

  const tabMod = {
    group: gH264,
    defaultCam: { pos: [-0.4, 11.6, 24.0], target: [-0.4, -1.5, 0.1] },
    steps: h264Steps,
    activeStep: 0,
    onDragUpdate: rebuildH264Pipes,
    selectStep: window.ENC3D_H264_STEP,
    activate: () => {
      E.setCamera([-0.4, 11.6, 24.0], [-0.4, -1.5, 0.1], true);
      h264TreeLabels = h264TreeNodes.map(({ leaf, sd, idx }) =>
        E.addLabel(leaf, new THREE.Vector3(0, 0.45, 0), sd.title, sd.sub, sd.node, idx === h264ActiveStep ? "active-field" : "")
      );
      E.addLabel(gopGroup, new THREE.Vector3(0, 1.95, -0.4), "A. GOP/LTR & SPS/PPS 拼接带", "streamHeaders[1024] + lastStreamSkipped", "h2_gop", "custom");
      E.addLabel(hrdGroup, new THREE.Vector3(-0.3, -1.55, 1.4), "B. HRD 漏桶 & R-Q QP 柱", "bucketFullness > bufferSize -> PicSkip", "h2_hrd", hrdOverflow ? "warn" : "");
      E.addLabel(dpbGroup, new THREE.Vector3(0.4, -1.35, 1.4), "C. 3-Slot DPB 旋转木马", "cur_pic(W) vs ipf/grf(R) · ChrR!=ChrW", "h2_dpb");
      E.addLabel(spdGroup, new THREE.Vector3(0, 1.95, -0.4), "D. SpeedPreset 工具开关台", "CABAC/QPel/SplitMV/Inter4x4/Deblock", "h2_speed", "custom");
      syncH264TreeVisuals();
      updateSpeedVisuals();
      renderH264Left();
      E.selectNode("h2_core");
    },
    tick: (dt) => {
      // Animate HRD liquid tank & QP pillar smoothly
      if (tankLiquid) {
        tankLiquid.scale.y += (hrdLevel - tankLiquid.scale.y) * Math.min(1, dt * 6);
        tankLiquid.material.color.setHex(hrdOverflow ? 0xf43f5e : 0x0ea5e9);
        tankLiquid.material.emissive.setHex(hrdOverflow ? 0xe11d48 : 0x0284c7);
      }
      if (qpBar) {
        const qpTarget = Math.max(0.2, Math.min(1.05, qpValue / 51));
        qpBar.scale.y += (qpTarget - qpBar.scale.y) * Math.min(1, dt * 6);
      }
      if (skipBadgeMesh && skipBadgeMesh.visible) {
        skipBadgeMesh.position.y = 2.25 + Math.sin(performance.now() * 0.008) * 0.12;
      }
      // Smoothly rotate 3-slot DPB carousel
      if (dpbCarousel) {
        dpbCarousel.rotation.y += (dpbRotationTarget - dpbCarousel.rotation.y) * Math.min(1, dt * 7);
      }
      // Slide SPS/PPS prepend block next to IDR frame
      gopTick += dt;
      if (hdrSlideMesh) {
        const targetX = prependActive ? (-3.22 + Math.sin(gopTick * 2.2) * 0.2) : -3.95;
        hdrSlideMesh.position.x += (targetX - hdrSlideMesh.position.x) * Math.min(1, dt * 6);
      }
    },
  };

  buildH264Scene();
  E.registerTab("h264", tabMod);
})();
