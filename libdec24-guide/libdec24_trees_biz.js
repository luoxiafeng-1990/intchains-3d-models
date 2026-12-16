/* Tabs 3 & 4: Canonical Archetype G (Labeled Business-Logic + DWL/Core Call Trees)
 *          & Canonical Archetype B (1D Slotted Doubly-Linked List Strip for VCMD JMP Ring + Scan Cursor + O(1) Pool) */
(() => {
  "use strict";
  const A = window.LIBDEC24_APP;

  // ===========================================================================
  // TAB 3: TACO SDK + DWL→VCMD 调用树 & Canonical 1D Slotted Doubly-Linked List Strip
  // ===========================================================================
  const st3 = A.makeStage(2, [0.4, 15.0, 56.0], [0.4, 5.2, 0]);
  A.wireStageInteractions(2);

  A.buildOrthoTree(2, st3.scene, {
    x: -18.5, yTop: 12.2, rootYOffset: -1.15, soilCol: 0x064e3b, dragKey: "t3_tree", rootId: "t3_root",
    rootTags: ["App → TACO SDK → VCMD Tree", "tag-app", "业务树", "so+vcmd", "同步闭环"],
    rootTitle: "FFmpeg/TacoCV → 4 大 SDK → DWL → VCMD 完整调用树",
    rootDesc: "按人类调用视角从左顶 App 入口贯穿至内核 VCMD 硬件链表尾节点铁律与崩溃缝合。",
    rows: [
      { id: "t3_fn_ff",   y: 11.4, depth: 0, fruitCol: 0x34d399, tags: ["tamediacodec / ta_cv → lock_vdec()", "tag-new", "自研", "taco_vdec_if:251", "🔒 扫32+三级锁"], meta: { title: "FFmpeg / TacoCV -> 三级单向锁防 UAF", snippetKey: "t2_s2_lock_create", structKey: "Client", chainKeys: ["biz:vdec"] } },
      { id: "t3_fn_cli",  y: 9.7,  depth: 1, parentY: 11.4, fruitCol: 0x38bdf8, tags: ["taco_ParseParams() + BSParser", "tag-mod", "魔改", "cli_parser:2458", "⚙ 纯栈+切帧Sync"], meta: { title: "纯栈伪 CLI 解析 + 内存 Annex-B 切帧", snippetKey: "t2_s3_cli_parse", structKey: "TestParams", chainKeys: ["biz:vdec"] } },
      { id: "t3_fn_dec",  y: 8.0,  depth: 1, parentY: 9.7,  fruitCol: 0xfbbf24, tags: ["taco_Decode() + split_dual_out()", "tag-mod", "魔改", "decapi:961", "⏱ sem+SUBFD双拆"], meta: { title: "同步状态机(sem_timedwait) + SubFD拆pp0/pp1与reset_gen回收", snippetKey: "t2_s6_taco_decode", structKey: "DecoderInstance", chainKeys: ["biz:vdec"] } },
      { id: "t3_fn_pp",   y: 6.3,  depth: 1, parentY: 11.4, fruitCol: 0xa78bfa, tags: ["taco_pp0/1 + jpeg + capture()", "tag-new", "自研", "pp_int/capture.c", "🎞 双128槽/-102落盘"], meta: { title: "PP0(vdec1/5s)/PP1(vdec0/LRU) + JPEG残帧 + Capture -102落盘", snippetKey: "q1_cap_ticket", structKey: "capture", chainKeys: ["biz:pp"] } },
      { id: "t3_dwl_en",  y: 4.6,  depth: 0, fruitCol: 0x0ea5e9, tags: ["DWLInit → Reserve → EnableCmdBuf()", "tag-up", "64b", "vcmd_common:62", "⚡ 2MB池+64b Opcode"], meta: { title: "用户态映射 2MB VCMD 池并编码 WREG/STALL/JMP_RDY0", snippetKey: "t4_s2_wreg_stall", structKey: "cmdbuf_obj", chainKeys: ["vcmd:ring"] } },
      { id: "t3_v_link",  y: 2.9,  depth: 1, parentY: 4.6,  fruitCol: 0x34d399, tags: ["vcmd_link_cmdbuf() + isr()", "tag-krn", "内核", "vcmd:1460,4878", "🔗 改JMP_RDY1+20×EINTR"], meta: { title: "原地把前驱尾 JMP_RDY0=>RDY1 连跳不唤醒CPU；ISR 抗信号唤醒", snippetKey: "t4_s4_link_run", structKey: "hantrovcmd_dev", chainKeys: ["vcmd:ring"] } },
      { id: "t3_v_tail",  y: 1.2,  depth: 2, parentY: 2.9,  fruitCol: 0xe11d48, tags: ["remove_cmdbuf() + release()", "tag-krn", "铁律", "vcmd:1160,2900", "⛔ 保尾+💥崩溃缝合"], meta: { title: "尾节点 PC 正停驻绝不删；进程崩溃时停核重缝前后节点 JMP", snippetKey: "t4_s8_tail_keep", structKey: "cmdbuf_obj", chainKeys: ["vcmd:ring"] } }
    ]
  });

  // Right Side: Canonical Prefab 3 1D Slotted Linked-List Strip
  const stripGrp = new THREE.Group(); stripGrp.position.set(8.6, 0, 0); st3.scene.add(stripGrp);
  const railGeom = new THREE.BoxGeometry(17.2, 0.24, 2.75);
  const rail = new THREE.Mesh(railGeom, new THREE.MeshStandardMaterial({ color: 0x0b1628, emissive: 0x0f172a, roughness: 0.72 }));
  rail.position.set(0, 4.2, 0); rail.add(new THREE.LineSegments(new THREE.EdgesGeometry(railGeom), new THREE.LineBasicMaterial({ color: 0x1e3a5f })));
  stripGrp.add(rail);
  A.registerNode(2, { id: "t3_list_head", mesh: rail, label: "1D 双向链表主轨：vcmd_mgr.list_manager", cls: "cat", yOffset: 5.0, meta: { title: "struct bi_list (bidirect_list.h) 硬件指令双向链表", structKey: "hantrovcmd_dev" } });

  const NODE_X = [-5.8, -1.9, 2.0, 5.9];
  const cellDefs = [
    { id: "t3_c_head", col: 0x0284c7, lbl: "H:list_head\nSlot[1]快照", subLbl: "vcmd_mgr.list_manager", krefCols: [] },
    { id: "t3_c_s2",   col: 0x334155, lbl: "Slot[2]完成\n已摘链", subLbl: "need_remove=1", krefCols: [0x34d399] },
    { id: "t3_c_s3",   col: 0x10b981, lbl: "Slot[3]运行中\nJMP_RDY1→4", subLbl: "链接 → Slot[4]物理地址", krefCols: [0x34d399, 0x34d399] },
    { id: "t3_c_s4",   col: 0xe11d48, lbl: "Slot[4]尾节点\nPC停驻不删", subLbl: "if(node->next) 绝不删!", krefCols: [0xfbbf24, 0xe11d48] }
  ];
  const cellMeshes = [], cellLbls = [];
  cellDefs.forEach((cd, i) => {
    const cx = NODE_X[i];
    const g = new THREE.BoxGeometry(2.85, 0.78, 1.85);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: cd.col, emissive: cd.col, emissiveIntensity: 0.4, roughness: 0.24 }));
    m.position.set(cx, 4.7, 0);
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.78 })));
    stripGrp.add(m); cellMeshes.push(m);
    cellLbls.push(A.registerNode(2, { id: cd.id, mesh: m, label: cd.lbl, cls: "cell-slot", yOffset: i % 2 === 0 ? -0.92 : -2.25, leader: true, meta: { title: cd.lbl.replace("\n"," "), desc: cd.subLbl, structKey: "cmdbuf_obj", snippetKey: "t4_s4_link_run", chainKeys: ["vcmd:ring"] } }));

    cd.krefCols.forEach((kc, ki) => {
      const kb = A.addBox(0.82, 0.36, 0.82, kc, 0.45);
      kb.position.set(cx, 5.32 + ki * 0.42, 0); stripGrp.add(kb);
    });
    if (i < cellDefs.length - 1) {
      A.makeStraightArrow(stripGrp, new THREE.Vector3(cx + 1.44, 4.78, -0.56), new THREE.Vector3(NODE_X[i+1] - 1.44, 4.78, -0.56), 0x38bdf8);
      A.makeStraightArrow(stripGrp, new THREE.Vector3(NODE_X[i+1] - 1.44, 4.62, 0.56), new THREE.Vector3(cx + 1.44, 4.62, 0.56), 0xfbbf24);
    }
  });
  const retCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(NODE_X[3] + 1.35, 4.45, -0.9),
    new THREE.Vector3(NODE_X[3] + 1.35, 3.15, -1.6),
    new THREE.Vector3(NODE_X[0] - 1.35, 3.15, -1.6),
    new THREE.Vector3(NODE_X[0] - 1.35, 4.45, -0.9)
  ]);
  stripGrp.add(new THREE.Mesh(new THREE.TubeGeometry(retCurve, 32, 0.042, 8, false), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.45 })));

  // Top Floating Opcode & sem_timedwait Scan Bar
  const scanBeam = A.addBox(2.4, 0.65, 1.3, 0x34d399, 0.55); scanBeam.position.set(NODE_X[2], 7.0, 0); stripGrp.add(scanBeam);
  const scanLbl = A.registerNode(2, { id: "t3_scan_bar", mesh: scanBeam, label: "64b扫描/sem_timedwait活塞\nRREG→WREG→STALL→JMP", cls: "box-top", yOffset: 0.72, leader: true, meta: { title: "DWLEnableCmdBuf + taco_Decode sem_timedwait 同步活塞", snippetKey: "t2_s6_taco_decode", structKey: "DecoderInstance", chainKeys: ["vcmd:ring"] } });

  // Bottom O(1) Array & Red Tail/Crash Delink Gate (Cleanly Separated!)
  const o1Tray = new THREE.Group(); o1Tray.position.set(-2.2, 0.8, 0); stripGrp.add(o1Tray);
  ["S[1]快照", "S[2]free", "S[3]运行", "S[4]尾"].forEach((lbl, idx) => {
    const b = A.addBox(1.85, 0.55, 1.15, [0xfbbf24, 0x334155, 0x10b981, 0xe11d48][idx], 0.35);
    b.position.set((idx - 1.5) * 3.1, 0, 0); o1Tray.add(b);
    A.registerNode(2, { id: `t3_o1_${idx}`, mesh: b, label: lbl, cls: "cell-slot", yOffset: -0.68, meta: { title: `global_cmdbuf_node[${idx+1}]`, structKey: "cmdbuf_obj" } });
  });
  const delinkGate = A.addBox(3.1, 1.15, 1.5, 0xe11d48, 0.46); delinkGate.position.set(7.8, 1.1, 0); stripGrp.add(delinkGate);
  A.registerNode(2, { id: "t3_delink_gate", mesh: delinkGate, label: "⛔ 尾节点 & 崩溃缝合闸\nvcmd_delink", cls: "cell-slot", yOffset: -0.82, leader: true, meta: { title: "vcmd_delink_rm_cmdbuf 崩溃缝合 vs if(node->next) 尾保护", snippetKey: "t4_s9_crash_fix", structKey: "cmdbuf_obj", chainKeys: ["vcmd:ring"] } });

  A.bindGroupDrag(stripGrp, "t3_strip");

  A.registerTab(2, {
    badge: "Tab 3 · SDK 与 VCMD 1D 双向链",
    macroTitle: "TACO SDK 全分支调用树 × Canonical 1D `list_head` VCMD 双向链表环",
    macroDesc: "左侧展示 App→TACO→DWL→VCMD 完整调用树；右侧沿用 dma_heap 1D Slotted Strip 模型展示 next/prev 直箭、O(1) 槽位池与尾/崩溃闸。",
    legend: [["#38bdf8","next→ / 64b指令"],["#fbbf24","←prev 反向链"],["#10b981","JMP_RDY1/放行"],["#e11d48","尾保护/崩溃缝合"]],
    defaultNode: "t3_c_s3",
    defaultCaption: "沿着 1D Strip 步进查看用户态写 64-bit 指令、sem_timedwait 背压阻塞、JMP_RDY0⇒RDY1 原地替换、尾保护与崩溃重缝！",
    onFull: () => { scanBeam.material.color.setHex(0x34d399); scanBeam.position.x = NODE_X[2]; cellMeshes[2].material.color.setHex(0x10b981); cellLbls[2].textContent = cellDefs[2].lbl; },
    steps: [
      { chip: "1. 三级锁+伪CLI切帧", func: "lock_vdec_handle & BSParser", snippetKey: "t2_s3_cli_parse", hlOffsets: [0,3,6], treeNow: ["t3_fn_ff","t3_fn_cli"], node: "t3_fn_cli", onStep: () => { scanBeam.position.x = NODE_X[0]; scanBeam.material.color.setHex(0x38bdf8); }, caption: "扫 [0..31] 三级锁防 UAF，纯栈解析伪参数并内存切帧进 Uncached buffers[0]。" },
      { chip: "2. sem_timedwait活塞堵", func: "taco_Decode()", snippetKey: "t2_s6_taco_decode", hlOffsets: [2,5,8], treeNow: ["t3_fn_dec"], node: "t3_scan_bar", onStep: () => { scanBeam.position.x = NODE_X[1]; scanBeam.material.color.setHex(0xe11d48); scanLbl.textContent = "🛑 DPB满：sem_timedwait等待clear"; }, caption: "零后台线程状态机遇 DPB 满精准阻塞于信号量，消费端 clear_output 触发 sem_post。" },
      { chip: "3. SubFD双路 & PP0/1", func: "try_split_dual_output & capture", snippetKey: "t2_s8_split_clear", hlOffsets: [0,4,8], treeNow: ["t3_fn_pp"], node: "t3_fn_pp", onStep: () => { scanBeam.position.x = NODE_X[2]; scanBeam.material.color.setHex(0xa78bfa); scanLbl.textContent = "✂ SubFD拆pp0/1 · Capture出票据"; }, caption: "4096B 页隔开拆出 pp0(NV12)+pp1(RGB)；PP0/PP1 各自独立 128 槽，Capture -102 才落盘。" },
      { chip: "4. JMP_RDY0⇒RDY1连跳", func: "vcmd_link_cmdbuf()", snippetKey: "t4_s4_link_run", hlOffsets: [2,6,10], treeNow: ["t3_dwl_en","t3_v_link"], node: "t3_c_s3", onStep: () => { scanBeam.position.x = NODE_X[2]; scanBeam.material.color.setHex(0x10b981); scanLbl.textContent = "✅ 原地把 Slot[3] 尾改为 JMP_RDY1"; cellMeshes[2].material.color.setHex(0x10b981); cellLbls[2].textContent = cellDefs[2].lbl; }, caption: "内核无需唤醒 CPU，原地把前驱末尾 JMP_RDY0 改写为 JMP_RDY1 并自增 RDY_CMDBUF_COUNT！" },
      { chip: "5. 尾保铁律与崩溃缝合", func: "remove_cmdbuf & delink", snippetKey: "t4_s9_crash_fix", hlOffsets: [0,4,8], treeNow: ["t3_v_tail"], node: "t3_delink_gate", onStep: () => { scanBeam.position.x = NODE_X[3]; scanBeam.material.color.setHex(0xe11d48); cellMeshes[2].material.color.setHex(0xf59e0b); cellLbls[2].textContent = "💥 Slot[3]崩溃!\n缝合 Slot2→4"; }, caption: "PC 停驻尾节点 Slot[4] 绝不删；若 Slot[3] 进程崩溃，停 VCMD 核后缝合前后节点 JMP 地址！" }
    ],
    buildControls: (box, cfg) => {
      box.innerHTML = `<div class="sec-title">1D 双向链 & SDK 背压演示</div>
        <div class="btn-row"><button id="t3-b-bp" class="danger">🛑 sem_timedwait 阻塞</button><button id="t3-b-link" class="step-btn">🔗 原地 JMP_RDY1 串接</button></div>
        <button id="t3-b-crash" class="warn-active">💥 模拟崩溃：停核摘除并缝合链表</button>`;
      box.querySelector("#t3-b-bp").onclick = () => cfg._goto(1);
      box.querySelector("#t3-b-link").onclick = () => cfg._goto(3);
      box.querySelector("#t3-b-crash").onclick = () => cfg._goto(4);
    }
  });

  // ===========================================================================
  // TAB 4: VCDec 18虚表 core + PPU0/1 函数调用树 & DPB/3池/Reset 对比矩阵
  // ===========================================================================
  const st4 = A.makeStage(3, [0.4, 15.0, 55.5], [0.4, 5.2, 0]);
  A.wireStageInteractions(3);

  A.buildOrthoTree(3, st4.scene, {
    x: -18.0, yTop: 12.0, rootYOffset: -1.15, soilCol: 0x1e1b4b, trunkCol: 0x6d28d9, dragKey: "t4_tree", rootId: "t4_root",
    rootTags: ["VCDecInst 18虚表树", "tag-up", "libhantrodec", "vcdecapi", "4引擎+PPU"],
    rootTitle: "Unified Decoder Core & PPU 调用树", rootDesc: "4 大解码引擎分发与 PPU/SWREG 寄存器落盘调用链。",
    rows: [
      { id: "t4_fn_vc",   y: 11.2, depth: 0, fruitCol: 0x38bdf8, tags: ["vcdecapi.c (VCDecInst)", "tag-mod", "调度", "vcdecapi:151", "🎯 18虚表"], meta: { title: "struct VCDecInst 统一虚表路由器", structKey: "VCDecInst", snippetKey: "t3_s1_vcdec", chainKeys: ["core:h264"] } },
      { id: "t4_fn_h264", y: 9.5,  depth: 1, parentY: 11.2, fruitCol: 0xfbbf24, tags: ["taco_H264DecDecode()", "tag-mod", "魔改", "h264decapi", "🧱 legacy解析"], meta: { title: "ENABLE_TACO_H264_SUPPORT 定向入口", snippetKey: "t3_s3_dpb_guard", structKey: "dpbPicture_t", chainKeys: ["core:h264"] } },
      { id: "t4_fn_dpb",  y: 7.8,  depth: 2, parentY: 9.5,  fruitCol: 0x34d399, tags: ["taco_h264UpdateAfterPic()", "tag-mod", "b084cf2", "h264:5589", "🛡 0x3护盾"], meta: { title: "防二次 MarkTempOutput 100% 自旋死锁", snippetKey: "t3_s3_dpb_guard", structKey: "dpbPicture_t", chainKeys: ["core:h264"] } },
      { id: "t4_fn_hevc", y: 6.1,  depth: 1, parentY: 11.2, fruitCol: 0xa78bfa, tags: ["HevcDecDecode() + skip_bits", "tag-up", "HEVC", "hevc:254", "⚠ L1891清零"], meta: { title: "HEVC 软解至 RPS 交硬件接管 + FakeRFC", snippetKey: "q3_hevc_quirk", structKey: "DecInput", chainKeys: ["core:hevc"] } },
      { id: "t4_fn_jpg",  y: 4.4,  depth: 1, parentY: 11.2, fruitCol: 0xf43f5e, tags: ["JpegDecGetImageInfo(Ns=1)", "tag-mod", "ad23b90", "jpeg:889", "↩ 拒收软回退"], meta: { title: "非交织 3 分量彩色返回 DEC_FORMAT_NOT_SUPPORTED", snippetKey: "t3_s5_jpeg_fb", structKey: "JpegDecoderImpl", chainKeys: ["core:jpg"] } },
      { id: "t4_fn_ppd",  y: 2.7,  depth: 1, parentY: 11.2, fruitCol: 0x0ea5e9, tags: ["PPDecode() [DEC_MODE=14]", "tag-up", "M2M", "ppapi:91", "🔁 旁路熵解"], meta: { title: "独立 PP 直接写 DEC_MODE=14", snippetKey: "q3_pp_mode14", structKey: "PpUnitIntConfig", chainKeys: ["core:pp"] } },
      { id: "t4_fn_ppu",  y: 1.0,  depth: 2, parentY: 2.7,  fruitCol: 0xc084fc, tags: ["PpUnitSetIntConfig / BufSize", "tag-up", "2123位", "ppu:2586", "🔄 RGB翻转+4K"], meta: { title: "PPU0(4K YUV) vs PPU1(1080p RGB翻转 + 1088B Lanczos)", snippetKey: "t3_s6_ppu_cfg", structKey: "PpUnitIntConfig", chainKeys: ["core:h264","core:pp"] } }
    ]
  });

  // Right Side of Tab 4: Wireframe Bordered DPB Guard & 3-Pool Physical Matrix
  const t4Mat = new THREE.Group(); t4Mat.position.set(8.8, 0, 0); st4.scene.add(t4Mat);
  const dpbRackGeom = new THREE.BoxGeometry(15.6, 3.2, 1.4);
  const dpbRack = new THREE.Mesh(dpbRackGeom, new THREE.MeshStandardMaterial({ color: 0x0a1529, emissive: 0x0f172a, roughness: 0.72 }));
  dpbRack.position.set(0, 8.2, -0.35); dpbRack.add(new THREE.LineSegments(new THREE.EdgesGeometry(dpbRackGeom), new THREE.LineBasicMaterial({ color: 0x34d399 })));
  t4Mat.add(dpbRack);
  A.registerNode(3, { id: "t4_dpb_rack", mesh: dpbRack, label: "Without vs With H.264 DPB 防死锁护盾对比轨", cls: "cat", yOffset: 2.6, meta: { title: "Commit b084cf2 DPB 防二次 MarkTempOutput 自旋死锁", structKey: "dpbPicture_t", snippetKey: "t3_s3_dpb_guard", chainKeys: ["core:h264"] } });

  const dpbBad = A.addBox(5.6, 1.05, 1.1, 0xe11d48, 0.35); dpbBad.position.set(-4.2, 8.2, 0.15); t4Mat.add(dpbBad);
  A.registerNode(3, { id: "t4_dpb_bad", mesh: dpbBad, label: "Without: 重复入队→sched_yield", cls: "box-top", yOffset: 0.9, leader: true, meta: { title: "原生无护盾路径：100% CPU 死循环", structKey: "dpbPicture_t", snippetKey: "t3_s3_dpb_guard" } });
  const dpbGood = A.addBox(5.6, 1.05, 1.1, 0x10b981, 0.55); dpbGood.position.set(4.2, 8.2, 0.15); t4Mat.add(dpbGood);
  A.registerNode(3, { id: "t4_dpb_good", mesh: dpbGood, label: "With: updated_fields&0x3跳过", cls: "box-top", yOffset: 0.9, leader: true, meta: { title: "Commit b084cf2 位掩码护盾：命中即 goto picture_done", structKey: "dpbPicture_t", snippetKey: "t3_s3_dpb_guard", chainKeys: ["core:h264"] } });

  const poolRackGeom = new THREE.BoxGeometry(15.6, 4.8, 1.4);
  const poolRack = new THREE.Mesh(poolRackGeom, new THREE.MeshStandardMaterial({ color: 0x0a1529, emissive: 0x1e1b4b, emissiveIntensity: 0.3, roughness: 0.72 }));
  poolRack.position.set(0, 2.8, -0.35); poolRack.add(new THREE.LineSegments(new THREE.EdgesGeometry(poolRackGeom), new THREE.LineBasicMaterial({ color: 0x38bdf8 })));
  t4Mat.add(poolRack);

  [
    ["t4_p_vcmd", -5.2, 3.8, 0xfbbf24, "池1:VCMD 2M×3\nSlot1+8KB"],
    ["t4_p_unc",   0.0, 3.8, 0x0ea5e9, "池2:carveout\nUncached码流"],
    ["t4_p_cac",   5.2, 3.8, 0xa78bfa, "池3:cacheable\n4096B SUBFD"],
    ["t4_p_rst",  -3.6, 0.8, 0xf43f5e, "flush≠reset(-11)\n-102唯重造"],
    ["t4_p_reg",   3.6, 0.8, 0x34d399, "swreg[2123] L2\nPPU1 RGB翻转"]
  ].forEach(([id, x, y, col, lbl]) => {
    const m = A.addBox(3.7, 1.05, 0.95, col, 0.38); m.position.set(x, y, 0.15);
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({ color: 0x94a3b8 })));
    t4Mat.add(m);
    A.registerNode(3, { id, mesh: m, label: lbl, cls: "t4-cell", yOffset: -0.72, meta: { title: lbl.replace(/\n/g," "), structKey: y < 2 ? "Client" : "DWLLinearMem", snippetKey: y < 2 ? "q3_reset_api" : "t3_s7_ppu_layout" } });
  });
  A.bindGroupDrag(t4Mat, "t4_matrix");

  const setDpbFocus = bad => { dpbBad.material.emissiveIntensity = bad ? 0.88 : 0.22; dpbGood.material.emissiveIntensity = bad ? 0.22 : 0.82; };

  A.registerTab(3, {
    badge: "Tab 4 · VCDec 18虚表与 PPU/3池对比",
    macroTitle: "vcdecapi 18虚表 → 4 引擎/PPU 调用树 + DPB 护盾 & 三物理池线框剖面",
    macroDesc: "展现 H.264/HEVC/JPEG/PPDEC 与 PPU0/1 的 2123 位域写盘边界，右侧对比原生自旋死锁 vs 位掩码护盾与三大 DMA 内存池。",
    legend: [["#10b981","With 位掩码"],["#e11d48","Without 死锁/-102"],["#a78bfa","HEVC/SUBFD 4096B"],["#fbbf24","VCMD 2MB/DPB"]],
    defaultNode: "t4_fn_dpb",
    defaultCaption: "沿 5 个步进查看 H264 DPB 护盾 → HEVC L1891 细节 → JPEG Ns=1 回退 → PPU1 RGB 翻转与 4096B 三池隔离！",
    onFull: () => setDpbFocus(false),
    steps: [
      { chip: "1. H264 AllocateDpb清零", func: "h264bsdAllocateDpbImage()", snippetKey: "t3_s2_h264_alloc", hlOffsets: [3,6], treeNow: ["t4_fn_vc","t4_fn_h264"], node: "t4_fn_h264", caption: "分配新 DPB 槽位时清零 taco_dpb_updated_fields。" },
      { chip: "2. b084cf2 防死锁护盾", func: "taco_h264UpdateAfterPictureDecode()", snippetKey: "t3_s3_dpb_guard", hlOffsets: [2,4,5], treeNow: ["t4_fn_dpb"], node: "t4_dpb_good", onStep: () => setDpbFocus(false), caption: "命中 updated_fields & 0x3 安全跳过重复入队，消除原生 100% sched_yield 死锁！" },
      { chip: "3. HEVC 跳读 + L1891", func: "VCDecHevcDecode & SliceHeader", snippetKey: "q3_hevc_quirk", hlOffsets: [3,4,5], treeNow: ["t4_fn_hevc"], node: "t4_fn_hevc", caption: "HEVC 软件解析 Slice Header 到 RPS 后交硬件；实测 vcdecapi.c:1891 在 memset 前赋值 dec_ctrl。" },
      { chip: "4. JPEG Ns=1 回退", func: "JpegDecGetImageInfo()", snippetKey: "t3_s5_jpeg_fb", hlOffsets: [3,5,7], treeNow: ["t4_fn_jpg"], node: "t4_fn_jpg", caption: "Commit ad23b90 主动拒收非交织 3 分量彩色图，交由上层切换 CPU 软解。" },
      { chip: "5. PPU翻转 + 4096B 3池", func: "PpUnitSetIntConfig & BufferSize", snippetKey: "t3_s6_ppu_cfg", hlOffsets: [3,6,9], treeNow: ["t4_fn_ppd","t4_fn_ppu"], node: "t4_p_cac", caption: "PPU1 做 RGB 小端字节翻转；两路输出隔开 4096B 页边界以配合 carveout-heap-cacheable 拆分 SubFD。" }
    ],
    buildControls: (box, cfg) => {
      box.innerHTML = `<div class="sec-title">引擎故障与内存池对照</div>
        <div class="btn-row"><button id="t4-b-bad" class="danger">⚠ Without 补丁 (死锁)</button><button id="t4-b-good" class="step-btn">🛡 With 位掩码护盾</button></div>
        <div class="btn-row"><button id="t4-b-rst" class="warn-active">🔁 Reset(-11) / -102</button><button id="t4-b-ppu" class="primary">🎨 PPU1 字节翻转</button></div>`;
      box.querySelector("#t4-b-bad").onclick = () => { setDpbFocus(true); A.selectNode("t4_dpb_bad"); };
      box.querySelector("#t4-b-good").onclick = () => cfg._goto(1);
      box.querySelector("#t4-b-rst").onclick = () => A.selectNode("t4_p_rst");
      box.querySelector("#t4-b-ppu").onclick = () => cfg._goto(4);
    }
  });
})();
