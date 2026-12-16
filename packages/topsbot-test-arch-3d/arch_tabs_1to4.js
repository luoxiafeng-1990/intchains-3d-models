/* =========================================================================
 * arch_tabs_1to4.js — TopsBot Dec-8 Reviewed Target Implementation 3D Architecture
 * Uses standardized CodeExplainer3DPrefabs:
 *   Tab 1: 双仓解耦总架构 (components无ROS引擎 vs qa_ros2多型探针) & T0→T5 闭环 + 改造前后对照
 *   Tab 2: 多消息探针矩阵 (VfsTripleMatrix3D 契约 + XArrayDispatchRack3D 9种消息 + QoS条带)
 *   Tab 3: 会审 12+12 模块裁剪阵列 (ArrayCuboidRack3D 保留12模块 vs 豁免11模块 + 单包增量队列)
 *   Tab 4: 6大源码Bug与会审陷阱防线 (ChronoCallTree3D + DevtmpfsWoodTree3D 话题/文件运行时树)
 * ========================================================================= */
(function () {
  'use strict';

  const bridge = window.DMA_HEAP_3D_BRIDGE || {};
  const PREFABS = window.CodeExplainer3DPrefabs || {};
  let scene, camera, renderer, controls, canvasEl, labelLayer, svgEl;
  let mainGroup = null;
  let backPipeGroup = null;
  let labels = [];
  let svgConnectors = [];
  let raycaster, pointer;
  let pointerDownXY = { x: 0, y: 0 };
  let isInit = false;
  let currentSubTab = 1;
  let userCamDirty = false;

  // States
  let t1Variant = 'target'; // 'target' | 'contrast' | 'single_pkg'
  let t1StepIdx = 2;
  let t1PlayTimer = null;

  let t2Mode = 'matrix'; // 'matrix' | 'webviz' | 'ai_pose'
  let t2StepIdx = 0;

  let t3Filter = 'all'; // 'all' | 'keep' | 'drop' | 'single'
  let t3Queue = ['usb_cam30', 'yoloPose', 'webviz ★'];
  let t3LitIdx = 2;

  let t4FocusIdx = 0;

  const TAB_CAMERAS = {
    1: { pos: [1.5, -1.5, 62.0], target: [1.5, -1.5, 0] },
    2: { pos: [1.8, -1.5, 64.0], target: [1.8, -1.5, 0] },
    3: { pos: [3.6, -1.5, 76.0], target: [3.6, -1.5, 0] },
    4: { pos: [1.8, -1.0, 56.0], target: [1.8, -1.0, 0] }
  };

  function escHtml(s) {
    return bridge.escHtml ? bridge.escHtml(s) : String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function makeEdgesBox(w, h, d, fillHex, edgeHex, opacity, emissiveInt) {
    return PREFABS.makeEdgesBox(w, h, d, fillHex, edgeHex, opacity, emissiveInt);
  }

  // Route pipes strictly behind chassis backplates (z <= -0.95) so labels stay 100% clear
  function makeBackPlanePipe(meshA, meshB, colorHex, radius, bowZ) {
    if (!meshA || !meshB || !backPipeGroup) return null;
    meshA.updateMatrixWorld(true);
    meshB.updateMatrixWorld(true);
    const pa = new THREE.Vector3(), pb = new THREE.Vector3();
    meshA.getWorldPosition(pa);
    meshB.getWorldPosition(pb);
    if (pa.distanceToSquared(pb) < 0.04) return null;
    const mid = pa.clone().lerp(pb, 0.5);
    mid.z = bowZ !== undefined ? bowZ : -1.35;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(pa.x, pa.y, -0.45),
      mid,
      new THREE.Vector3(pb.x, pb.y, -0.45)
    ]);
    const r = radius || 0.05;
    const mat = new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.6, transparent: true, opacity: 0.85 });
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, r, 8, false), mat);
    const tan = curve.getTangent(0.86).normalize();
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r * 3.0, Math.max(0.26, r * 7.2), 10), mat);
    cone.position.copy(curve.getPoint(0.86));
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
    tube.add(cone);
    backPipeGroup.add(tube);
    return tube;
  }

  function clearSceneObjects() {
    if (mainGroup) {
      while (mainGroup.children.length > 0) mainGroup.remove(mainGroup.children[0]);
    }
    backPipeGroup = new THREE.Group();
    if (mainGroup) mainGroup.add(backPipeGroup);
    labels.forEach(l => l.el && l.el.remove());
    labels = [];
    if (svgEl) svgEl.innerHTML = '';
    svgConnectors = [];
  }

  function addLabel(mesh, text, cls, meta, opts) {
    if (!labelLayer || !mesh) return null;
    const o = opts || {};
    const div = document.createElement('div');
    div.className = 'label-3d ' + (cls || 't4-cell');
    if (o.nodeId) div.setAttribute('data-node-id', o.nodeId);
    div.textContent = text;
    if (meta) {
      div.style.pointerEvents = 'auto';
      div.style.cursor = 'pointer';
      div.addEventListener('mouseenter', ev => showTooltip(meta, ev, false));
      div.addEventListener('mouseleave', () => hideTooltip());
      div.addEventListener('click', ev => {
        ev.stopPropagation();
        hideTooltip();
        if (meta._onClick) meta._onClick();
        if (bridge.inspectMeta) bridge.inspectMeta(meta);
      });
      div.addEventListener('dblclick', ev => {
        ev.stopPropagation();
        if (bridge.togglePinTooltip) bridge.togglePinTooltip('arch:' + (o.nodeId || text), () => showTooltip(meta, ev, true));
      });
    }
    div.addEventListener('wheel', ev => {
      if (!canvasEl) return;
      canvasEl.dispatchEvent(new WheelEvent('wheel', {
        deltaY: ev.deltaY, deltaX: ev.deltaX, deltaMode: ev.deltaMode,
        clientX: ev.clientX, clientY: ev.clientY, ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey, bubbles: true
      }));
    }, { passive: true });
    labelLayer.appendChild(div);

    let lineEl = null;
    if (svgEl && !o.noLeader) {
      lineEl = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      lineEl.setAttribute('stroke', 'rgba(148,163,184,0.45)');
      lineEl.setAttribute('stroke-width', '1.1');
      svgEl.appendChild(lineEl);
    }
    const rec = { mesh, el: div, lineEl, opts: o };
    labels.push(rec);
    return rec;
  }

  function showTooltip(meta, ev, forcePin) {
    if (!bridge.tooltipEl) return;
    if (bridge.ttPin && bridge.ttPin.active && !forcePin) return;
    const tt = bridge.tooltipEl;
    tt.innerHTML = `<div class="tt-title">${escHtml(meta.title || '')}</div>`
      + (forcePin ? '<div class="tt-pin-hint">📌 已钉住 · 双击或 ESC 关闭</div>' : '')
      + `<div class="tt-desc">${escHtml(meta.desc || '')}</div>`
      + (meta.loc ? `<div class="tt-loc">📍 ${escHtml(meta.loc)}</div>` : '');
    tt.style.display = 'block';
    const x = Math.min(window.innerWidth - 375, (ev ? ev.clientX : 400) + 14);
    const y = Math.min(window.innerHeight - 160, (ev ? ev.clientY : 200) + 12);
    tt.style.left = Math.max(12, x) + 'px';
    tt.style.top = Math.max(12, y) + 'px';
  }
  function hideTooltip() {
    if (!bridge.tooltipEl || (bridge.ttPin && bridge.ttPin.active)) return;
    bridge.tooltipEl.style.display = 'none';
  }

  function renderShellTree(tabIdx, badge, sections) {
    const sh = document.getElementById(`tab${tabIdx}-shell-card`);
    if (!sh || !PREFABS.renderKernelStateShellHtml) return;
    sh.innerHTML = PREFABS.renderKernelStateShellHtml({
      shellKey: `arch_tab${tabIdx}`,
      title: 'LiveEnvTree (纯净路径)',
      badge,
      sections,
      escHtml
    });
    if (PREFABS.mountKernelTreeShell) {
      PREFABS.mountKernelTreeShell(sh, () => renderShellTree(tabIdx, badge, sections));
    }
  }

  function updateOverlayAndCode(showCode, pathTxt, badgeTxt, beats, activeBeat, codeLines, noteTxt) {
    const ov = document.getElementById('tl-code-overlay');
    if (!ov) return;
    ov.style.display = showCode ? 'flex' : 'none';
    if (!showCode) return;
    document.getElementById('tl-code-path').textContent = pathTxt || '';
    document.getElementById('tl-code-badge').textContent = badgeTxt || '';
    const bar = document.getElementById('tl-beat-bar');
    bar.innerHTML = (beats || []).map((b, idx) =>
      `<button class="t7-beat-btn ${idx === activeBeat ? 'active' : ''}" onclick="TpsTabs1To4.selectStep(${idx})">${escHtml(b)}</button>`
    ).join('');
    document.getElementById('tl-code-lines').innerHTML = (codeLines || []).map(l =>
      `<div class="tl-cl ${l.hl ? 'hl' : ''}">${escHtml(l.t)}</div>`
    ).join('');
    document.getElementById('tl-code-note').textContent = noteTxt || '';
  }

  // ---------------- TAB 1: 双仓解耦总架构 & T0→T5 批跑闭环 ----------------
  function buildTab1() {
    const banner = document.getElementById('t14-seq-banner');
    const stepLabels = ['T0: CLI --suite/--module', 'T1: Ros2Suite模块筛选', 'T2: 固定输入Pub启动', 'T3: 被测Node launch', 'T4: 探针+SysSnap采集', 'T5: 逆序killpg+JudgeRegistry'];

    const subTitleMap = {
      target: 'Tab 1 · Target v1.0 全架构：components [PluginFactory #14 UTILITY / qa_cases+webui_server双挂] ↔ qa_ros2 ↔ /opt/tbros/humble',
      contrast: 'Tab 1 · 对齐改造前后：feat-ros2 v0.1（无Suite/造CPU轮子/漏webui_server）→ Target v1.0（Ros2Suite+JudgeRegistry+SystemSnapshot NPU）',
      single_pkg: 'Tab 1 · 单包补丁触发模式：qa_cases ros2 --module topsbot_webviz（跳过全局 --json 陷阱，走 --report summary.json）'
    };
    banner.textContent = subTitleMap[t1Variant] || subTitleMap.target;

    // Zone 1 (Left): ChronoCallTree3D
    const t1Depths = [0, 1, 2, 2, 2, 1];
    const treeSteps = stepLabels.map((lbl, i) => ({
      lbl,
      depth: t1Depths[i] || 0,
      isDone: i < t1StepIdx,
      isActive: i === t1StepIdx,
      meta: {
        title: lbl,
        structId: i <= 1 ? 'Ros2Suite' : (i === 4 ? 'SystemSnapshotCollector' : (i === 5 ? 'JudgeRegistry' : 'CaseRunner')),
        desc: [
          'CLI11 解析 --suite rc1 / --module topsbot_webviz / --report；避开 GlobalCliOptions --json 全局拦截。',
          'Ros2Suite（对齐 SysSuite 模式）过滤出 12 保留模块，跳过 11 豁免包，并按 Bitable 契约打印 Result: PASSED/FAILED。',
          'fork+setpgid 启动 qa_media_pub，按固定视频流/JPG序列/固定PCD/空帧 发流；无硬件摄像头依赖。',
          'source /opt/tbros/humble/setup.bash 后 ros2 launch 启动被测节点（如 topsbot_yolo / topsbot_webviz）。',
          '挂载 qa_topic_probe / qa_webviz_probe.py / srv / lerobot；CaseRunner 直接复用 libcomponents.la 的 perf::SystemSnapshotCollector 采集 CPU/Mem/NPU。',
          '按 Probe → Launch → Pub 严格逆序 killpg；JudgeRegistry（仿 OpencvOpRegistry 策略表）判定并写 summary/junit/html。'
        ][i],
        loc: 'components/test_cases/ros2/{Ros2Plugin,Ros2Suite,CaseRunner,JudgeRegistry}.cpp'
      },
      onClick: () => { t1StepIdx = i; rebuildCurrentTab(); }
    }));

    const callTree = PREFABS.buildCanonicalChronoCallTree3D(mainGroup, {
      trunkX: -21.5,
      theme: 'sdk',
      headerLabel: 'T0→T5 批跑执行链\n(ChronoCallTree)',
      hdrDx: 3.2,
      hdrY: 13.5,
      yTop: 10.5,
      yBot: -10.0,
      steps: treeSteps,
      arcs: [
        { from: 0, to: 1, kind: 'direct', isLit: t1StepIdx <= 1 },
        { from: 1, to: 2, kind: 'direct', isLit: t1StepIdx === 2 },
        { from: 2, to: 3, kind: 'direct', isLit: t1StepIdx === 3 },
        { from: 3, to: 4, kind: 'direct', isLit: t1StepIdx === 4 },
        { from: 4, to: 5, kind: 'return', isLit: t1StepIdx === 5 }
      ]
    }, addLabel);

    // Zone 2 Top: components Engine Rack (XArrayDispatchRack3D)
    const engSlots = t1Variant === 'contrast'
      ? [
          'v0.1: 单case → v1.0: Ros2Suite(仿SysSuite)',
          'v0.1: 自写CPU读 → v1.0: 复用SystemSnapshot(NPU)',
          'v0.1: 漏QoS/Pose → v1.0: JudgeRegistry策略表',
          'v0.1: 单挂/误检 → v1.0: 双目标同挂+去rclcpp检查'
        ]
      : [
          'Ros2Plugin (#14 UTILITY · 禁--json)',
          'Ros2Suite (仿SysSuite · Result契约)',
          'CaseRunner (PGID+复用SysSnap/NPU)',
          'JudgeRegistry (仿OpencvOpRegistry表)'
        ];

    const engineRack = PREFABS.buildMatureXArrayRack3D(mainGroup, {
      cx: -6.2, cy: 4.5, scale: 0.78,
      state: {
        hdrLabel: 'struct components::ros2\n(双目标共用 · 零rclcpp)',
        title: 'components UTILITY 运行与判定层（qa_cases + webui_server 共用 PluginFactory）',
        desc: '遵循 components 现行设计：Thin Ros2Plugin + Ros2Suite(仿 SysSuite) + CaseRunner(复用 perf::SystemSnapshotCollector 与 log4cplus) + JudgeRegistry(仿 OpencvOpRegistry 显式策略注册表)。',
        loc: 'components/test_cases/ros2/ & PluginFactory.cpp:82',
        slots: engSlots,
        litIdx: t1StepIdx <= 1 ? (t1StepIdx === 0 ? 0 : 1) : (t1StepIdx === 5 ? 3 : 2)
      }
    }, addLabel);

    // Zone 2 Bottom: Fixtures & Test Data Strip (LinkedList1DStrip3D)
    const fixRail = PREFABS.buildMatureLinkedList1D3D(mainGroup, {
      cx: -5.8, cy: -14.8, scale: 0.48,
      headX: -14.0,
      hideLockBar: true,
      nodeIdPrefix: 't1_fix',
      state: {
        listName: 'fixtures',
        hdrLabel: 'tps-test::Fixtures (固定输入资产 · 替代硬件)',
        headLabel: 'tps-test',
        nodes: [
          t1Variant === 'single_pkg' ? 'cam30' : 'video',
          'img/',
          'pcd/',
          '30fps'
        ],
        litIdx: t1StepIdx === 2 ? 0 : -1
      }
    }, addLabel);

    // Zone 3 Top: qa_ros2 Probe Layer (XArrayDispatchRack3D)
    const probeSlots = t1Variant === 'single_pkg'
      ? [
          'qa_media_pub: 推 /tbmem_img',
          'qa_webviz_probe: :9090 ★',
          'qa_topic_probe: overlay',
          'qa_srv_param_probe: 重启'
        ]
      : [
          'qa_media_pub (Vid/Img/PCD)',
          'qa_topic_probe (9消息+QoS)',
          'qa_webviz_probe (:9090 FPS)',
          'qa_srv_param / lerobot_env'
        ];

    const probeRack = PREFABS.buildMatureXArrayRack3D(mainGroup, {
      cx: 8.0, cy: 4.5, scale: 0.76,
      state: {
        hdrLabel: 'qa_ros2::ProbeAdapters\n(依赖 rclcpp)',
        title: 'topsbot_ws/tools/packages/qa_ros2 (多协议测试探针层)',
        desc: '只测量不判定：负责把 Topic / WebViz WS / Service / Python 环境运行事实记录成 QA_MEASURE_V2 JSON 块。',
        loc: 'qa_ros2/{src,scripts}/',
        slots: probeSlots,
        litIdx: t1StepIdx === 4 ? 2 : (t1StepIdx === 2 ? 0 : -1)
      }
    }, addLabel);

    // Zone 3 Bottom: SUT Layer (XArrayDispatchRack3D compact)
    const sutRack = PREFABS.buildMatureXArrayRack3D(mainGroup, {
      cx: 9.2, cy: -9.8, scale: 0.65,
      state: {
        hdrLabel: 'SUT (/opt/tbros/humble · 12模块)',
        title: '被测 ROS2 系统 (12 个保留模块)',
        desc: '通过 ros2 launch 启动：usb_cam / cv / codec / yolo(新) / mobilenet / segformer / ppocr / kp / centerpoint / ai_infer / webviz / lerobot(py)。',
        loc: '/opt/tbros/humble/ & lerobot_tools/',
        slots: [
          'usb_cam(30Hz) + cv + codec',
          'topsbot_yolo(Pose)+ai_infer',
          'seg + ppocr(1Hz) + pcd',
          'webviz(:9090)+lerobot'
        ],
        litIdx: t1StepIdx === 3 ? 1 : -1
      }
    }, addLabel);

    // Back-plane connectors (z = -1.4, never crossing foreground text)
    makeBackPlanePipe(callTree.leafMeshes[Math.min(t1StepIdx, 5)], engineRack.activeSlotMesh, 0x38bdf8, 0.055, -1.6);
    makeBackPlanePipe(engineRack.activeSlotMesh, probeRack.activeSlotMesh, 0xfbbf24, 0.055, -1.6);
    makeBackPlanePipe(probeRack.activeSlotMesh, sutRack.activeSlotMesh, 0x10b981, 0.055, -1.5);
    makeBackPlanePipe(fixRail.headMesh, sutRack.activeSlotMesh, 0xa855f7, 0.045, -1.7);

    // Pure Linux Shell tree
    const shellSections = t1Variant === 'single_pkg'
      ? [
          { header: '/usr/lib/qa_ros2/', lines: ['+ cases/topsbot_webviz/ws_single_ch.json', '+ cases/topsbot_webviz/ws_yolo_overlay.json', '  cases/topsbot_yolo/ (本轮跳过)'] },
          { header: '/tmp/qa_runs/', lines: ['+ webviz_patch_01/launch.log', '+ webviz_patch_01/webviz_probe.log', '+ webviz_patch_01/summary.json'] },
          { header: '/proc/', lines: ['~ /proc/stat (CPU peak)', '~ /proc/meminfo (MemAvailable)'] }
        ]
      : [
          { header: '/usr/lib/qa_ros2/', lines: ['+ cases/ (12保留模块原子JSON)', '~ qa_topic_probe (9消息+QoS)', '+ scripts/qa_webviz_probe.py'] },
          { header: '/dev/', lines: ['/dev/video0 (30fps USB 相机)', '/dev/shm/fastrtps_* (零拷贝段)'] },
          { header: '/tmp/qa_runs/', lines: ['+ rc1_run/summary.json', '+ rc1_run/junit.xml', '+ rc1_run/report.html'] }
        ];
    renderShellTree(1, t1Variant === 'single_pkg' ? '单包触发:--module' : 'Target v1.0', shellSections);

    // Code overlay matching current beat
    const codeSnips = [
      [{ t: '// T0: qa_cases ros2 CLI11 参数入口 (避开 GlobalCliOptions --json)', hl: false }, { t: 'app.add_option("--module,-m", module_filter_);', hl: true }, { t: 'app.add_option("--report,-r", report_path_); // 不可注册 --json', hl: true }],
      [{ t: '// T1: Ros2Suite (仿 SysSuite) 按 12 保留模块过滤', hl: false }, { t: 'cases = discoverAndFilter(case_dir, module, suite, tag);', hl: true }, { t: '// 自动跳过 11 个会审豁免模块，末尾打印 Result: PASSED/FAILED', hl: false }],
      [{ t: '// T2: 固定输入发布 (不依赖真机硬件)', hl: false }, { t: 'spawn(pub, {"qa_media_pub", "--ros-args", "-p", "mode:=video", "-p", "topic:=/tbmem_img"});', hl: true }],
      [{ t: '// T3: 独立进程组拉起被测 ROS2 节点', hl: false }, { t: 'setpgid(0, 0); // 防 ros2 launch 残留孤儿', hl: true }, { t: 'exec ros2 launch topsbot_yolo yolo.launch.py', hl: false }],
      [{ t: '// T4: 挂载 4 类探针 + 复用 perf::SystemSnapshotCollector 采样 NPU', hl: false }, { t: 'sys_snap_.begin(); // CPU/Mem + EA65xx NPU core_loading + vip_freq', hl: true }, { t: 'qa_webviz_probe.py --ws ws://127.0.0.1:9090 --duration 30 --min-fps 30', hl: false }],
      [{ t: '// T5: Sub -> Launch -> Pub 逆序清理 + JudgeRegistry 查表判定', hl: false }, { t: 'stopChild(sub); stopChild(launch); stopChild(pub);', hl: true }, { t: 'JudgeRegistry::instance().judgeAll(measure, criterion, rows);', hl: true }]
    ];
    updateOverlayAndCode(true, 'Target Architecture Beat', stepLabels[t1StepIdx], ['T0', 'T1', 'T2', 'T3', 'T4', 'T5'], t1StepIdx, codeSnips[t1StepIdx],
      '点击顶部 [▶ 播放] 或步骤按钮，对照观察 components 引擎层、qa_ros2 探针层与 SUT 节点如何按 1 块/步联动。');
  }

  // ---------------- TAB 2: 探针统一协议与多消息分发 ----------------
  function buildTab2() {
    const banner = document.getElementById('t14-seq-banner');
    const modes = {
      matrix: 'Tab 2 · 统一探针适配契约：为何只需 4 类通用探针即可覆盖全部 12 个异构模块',
      webviz: 'Tab 2 · WebViz WS :9090 Protobuf 帧率方案（落实“区分浏览器预览 FPS 与 ros2 topic hz”）',
      ai_pose: 'Tab 2 · AI 节点契约（topsbot_yolo Pose-17关键点+空场心跳 / PPOCR>=1Hz / SegFormer 720p拒收）'
    };
    banner.textContent = modes[t2Mode] || modes.matrix;

    // Left: ChronoCallTree3D
    const callSteps = t2Mode === 'webviz'
      ? [
          { lbl: '1. 30fps相机出流', isDone: t2StepIdx > 0, isActive: t2StepIdx === 0 },
          { lbl: '2. PB编码JPEG', isDone: t2StepIdx > 1, isActive: t2StepIdx === 1 },
          { lbl: '3. WS:9090收帧', isDone: t2StepIdx > 2, isActive: t2StepIdx === 2 },
          { lbl: '4. 判fps>=30', isDone: false, isActive: t2StepIdx === 3 }
        ]
      : (t2Mode === 'ai_pose'
        ? [
            { lbl: '1. 播固定素材', isDone: t2StepIdx > 0, isActive: t2StepIdx === 0 },
            { lbl: '2. NPU模型推理', isDone: t2StepIdx > 1, isActive: t2StepIdx === 1 },
            { lbl: '3. probe校验', isDone: t2StepIdx > 2, isActive: t2StepIdx === 2 },
            { lbl: '4. Judge验契约', isDone: false, isActive: t2StepIdx === 3 }
          ]
        : [
            { lbl: '1. 读case探针', isDone: t2StepIdx > 0, isActive: t2StepIdx === 0 },
            { lbl: '2. 选4类探针', isDone: t2StepIdx > 1, isActive: t2StepIdx === 1 },
            { lbl: '3. 写MEASURE', isDone: t2StepIdx > 2, isActive: t2StepIdx === 2 },
            { lbl: '4. Judge比阈值', isDone: false, isActive: t2StepIdx === 3 }
          ]);
    callSteps.forEach((s, idx) => {
      s.depth = (idx === 1 || idx === 2) ? 1 : 0;
      s.onClick = () => { t2StepIdx = idx; rebuildCurrentTab(); };
      s.meta = { title: s.lbl, desc: '点击切换测量链路节拍。', loc: 'qa_ros2/src/qa_topic_probe.cpp' };
    });

    PREFABS.buildCanonicalChronoCallTree3D(mainGroup, {
      trunkX: -22.5, theme: 'sdk',
      headerLabel: '探针采集分流\n(ProbeDispatch)',
      hdrDx: 3.0, hdrY: 13.0, yTop: 9.5, yBot: -7.0,
      steps: callSteps,
      arcs: [[0, 1], [1, 2], [2, 3]].map(([a, b]) => ({ from: a, to: b, kind: 'direct', isLit: t2StepIdx === b }))
    }, addLabel);

    // Center: VfsTripleMatrix3D scaled cleanly to avoid overlap
    PREFABS.buildMatureVfsTripleMatrix3D(mainGroup, {
      cx: -2.0, cy: 3.5, scale: 0.54,
      state: {
        stage: 'fops_swapped',
        allRows: true,
        staticHeader: '输入激励 & SUT被测节点 (Input -> Launch)',
        fileHeader: '输出探针 (Probe)',
        colHdrs: [
          { lbl: '列1: 输入源\n(InputSource)', col: 0x0284c7, edge: 0x7dd3fc },
          { lbl: '列2: 被测节点\n(SUT Node)', col: 0xd97706, edge: 0xfcd34d },
          { lbl: '列3: 输出探针\n(OutputProbe)', col: 0x7c3aed, edge: 0xc4b5fd }
        ],
        rows: [
          { key: 'r0', path: '30fps相机', rdev: 'usb_cam+webviz', present: true, active: t2Mode === 'webviz' },
          { key: 'r1', path: '固定视频流', rdev: 'topsbot_yolo', present: true, active: t2Mode === 'ai_pose' },
          { key: 'r2', path: '图片+720p', rdev: 'seg/ppocr', present: true, active: false },
          { key: 'r3', path: '固定点云pcd', rdev: 'centerpoint', present: true, active: false },
          { key: 'r4', path: 'Py依赖环境', rdev: 'lerobot_py', present: true, active: false }
        ]
      }
    }, addLabel);

    // Right: XArrayDispatchRack3D for 9+ Msg/Protocol Slots
    PREFABS.buildMatureXArrayRack3D(mainGroup, {
      cx: 10.6, cy: 3.8, scale: 0.74,
      state: {
        hdrLabel: 'MsgTypeRegistry\n(多协议订阅)',
        title: '支持的 ROS2 IDL & 非话题探针槽位',
        desc: 'qa_topic_probe.cpp 支持通过 msg_type 参数切换真实 ROS2 C++ 消息类型；WebViz/Service/Python 走各自专用探针。',
        loc: 'topsbot_msgs/**/msg/*.msg',
        slots: t2Mode === 'webviz'
          ? ['WebFrameMessage (proto3)', 'image.jpeg (帧率计数)', 'overlay.targets / ocr', 'vs ros2 topic hz(弃)']
          : ['sensor_msgs/Image & PC2', 'TbMsg{480P,540P,1080P}', 'TbPerceptionTargets', 'Tb{Ocr,Seg,Cls}/PyEnv'],
        litIdx: t2StepIdx % 4
      }
    }, addLabel);

    // Bottom: LinkedList1DStrip3D QA_MEASURE_V2 -> JudgeRegistry pipeline
    PREFABS.buildMatureLinkedList1D3D(mainGroup, {
      cx: -1.0, cy: -11.5, scale: 0.54,
      headX: -10.0,
      hideLockBar: true,
      nodeIdPrefix: 't2_meas',
      state: {
        listName: 'QA_MEASURE_V2',
        hdrLabel: 'struct QaMeasureV2;\n// 探针只记录指标 → JudgeRegistry 策略表',
        headLabel: 'START',
        nodes: ['qos_cfg', 'first_fps', 'kps17_hb', 'ws_fps ★'],
        litIdx: t2StepIdx
      }
    }, addLabel);

    renderShellTree(2, t2Mode, [
      { header: '/opt/tbros/humble/', lines: ['+ tb_det_msgs/TbPerceptionTargets.msg', '+ tb_ocr_msgs/TbOcrTargets.msg', '+ tb_img_msgs/TbMsg{480,540,1080}P.msg'] },
      { header: '/tmp/qa_runs/', lines: ['+ qa_topic_probe.log (QA_MEASURE_V2)', '~ ws://127.0.0.1:9090 (WebFrameMessage)'] }
    ]);
    updateOverlayAndCode(false);
  }

  // ---------------- TAB 3: 会审 12+12 模块裁剪矩阵 & 单包增量队列 ----------------
  function buildTab3() {
    const banner = document.getElementById('t14-seq-banner');
    banner.textContent = 'Tab 3 · Dec-8 会审 24 模块（381 条）完整落地方位：左阵列[12 个待实现] vs 右阵列[11 个豁免裁撤 + 1 待定]';

    const showKeep = t3Filter === 'all' || t3Filter === 'keep' || t3Filter === 'single';
    const showDrop = t3Filter === 'all' || t3Filter === 'drop';

    const keepItems = [
      { label: '#1 usb_cam\n30fps+WebViz', lit: t3Filter === 'single' ? false : true, structId: 'QaWebVizProbe', desc: '采购30fps相机；按实采支持格式精简；用WebViz浏览器FPS作门禁。' },
      { label: '#5 topsbot_cv\nDemo子集', lit: false, desc: '仅覆盖当前已集成接口；独立PP多YUV待后续需要再扩展。' },
      { label: '#6 codec\n硬编解码(10)', lit: false, desc: '自研核心包，保留 DMABUF 零拷贝与持帧契约测试。' },
      { label: '#7 yolo (新)\nPose17+视频', lit: true, structId: 'TbPerceptionTargets', desc: '替代旧 topsbot_yolo_det；加在线/离线Pose、空场心跳、不验算法精度。' },
      { label: '#8 mobilenet\n固定分类校验', lit: false, desc: '不卡算法精度本身，验证分类接口与异常处理。' },
      { label: '#9 segformer\n禁720p枚举', lit: false, desc: '改写“硬件预处理引擎 vs CPU”；720p 定性为非法枚举拒收健壮性测试。' },
      { label: '#10 ppocr\n门禁 >=1Hz', lit: false, desc: '研发实测 5Hz 过严，调整为平均帧率 >= 1Hz。' },
      { label: '#11 kp_nodes\nface/gest/mp', lit: false, desc: '保留视觉关键点节点输入输出测试（注意被砍的是 #17 hand_det WebUI）。' },
      { label: '#12 pointcld\n固定>=2Hz', lit: false, desc: '无需真雷达，用固定点云即可测且新版本需发。' },
      { label: '#13 ai_infer\n多核+空/det', lit: false, desc: '支撑 YOLO/Seg/Cls/OCR 调度与空 /detections 防占位校验。' },
      { label: '#16 webviz\n:9090单跑 ★', lit: t3Filter === 'single', structId: 'WebFrameMessage', desc: '支持 --module topsbot_webviz 单包补丁触发 + WS :9090 FPS 采样。' },
      { label: '#23 LeRobot\nEnv依赖跑通', lit: false, desc: '不接真臂硬件，每版发完校验 Python 环境与依赖可运行即可。' }
    ];

    const dropItems = [
      { label: '#2 3D深度\n豁免:原厂外设', populated: false, desc: '无全套昂贵硬件且属原厂包；场景组手工按文档验证可用。' },
      { label: '#3 雷达2D/3D\n临港自测', populated: false, desc: '评论 #19：测试资源不足，临港自己测试。' },
      { label: '#4 IMU串口\n豁免:不单测', populated: false, desc: '评论 #20：不用测试。' },
      { label: '#14 语音ASR\n豁免:需麦', populated: false, desc: '付海旭会中建议+AI纪要列入豁免；可再核对是否留纯离线PCM。' },
      { label: '#17 hand_UI\n裁撤:淡化', populated: false, desc: '评论 #5：这个包可以不测了，后续淡化其作用。' },
      { label: '#18 fastdds\n被零拷贝覆盖', populated: false, desc: '评论 #22 + 会中：前方零拷贝已覆盖，其余属开源中间件。' },
      { label: '#19 Gazebo\n裁撤:不仿真', populated: false, desc: '评论 #23：不用测。' },
      { label: '#20 SO-101\n裁撤:未上传', populated: false, desc: '评论 #24 + 会中：未上线、未调试。' },
      { label: '#21 Bench\n裁撤:研发工具', populated: false, desc: '评论 #25 + 会中：不进发版包，研发自己测性能用。' },
      { label: '#22 Motor\n裁撤:研发自验', populated: false, desc: '评论 #26 + 会中：外设驱动，白龙龙等研发自行验证。' },
      { label: '#24 ModelZoo\n裁撤:标准SDK', populated: false, desc: '评论 #28 + 会中：属标准 SDK 范畴。' },
      { label: '#15 gesture\n待定:随Gazebo', populated: false, desc: '未批注；因 Gazebo 已砍，建议二选一：只测/cmd_vel或一并裁撤。' }
    ];

    if (showKeep) {
      PREFABS.buildMatureArrayCuboidRack3D(mainGroup, {
        cx: showDrop ? -13.0 : 0.0,
        cy: 10.6,
        scale: 0.44,
        nodeIdPrefix: 't3_keepA_',
        state: {
          cols: 2,
          arrayName: 'KEEP_MEDIA_AI_TOP',
          cType: 'SuiteModule',
          bound: 6,
          headerLabel: 'KEEP[0..5] 相机/CV/编解码/YOLO/Seg',
          litIdx: t3Filter === 'single' ? -1 : 3,
          elements: keepItems.slice(0, 6)
        }
      }, addLabel);
      PREFABS.buildMatureArrayCuboidRack3D(mainGroup, {
        cx: showDrop ? -13.0 : 0.0,
        cy: -2.2,
        scale: 0.44,
        nodeIdPrefix: 't3_keepB_',
        state: {
          cols: 2,
          arrayName: 'KEEP_AI_APP_BOT',
          cType: 'SuiteModule',
          bound: 6,
          headerLabel: 'KEEP[6..11] OCR/点云/调度/WebViz/Env',
          litIdx: t3Filter === 'single' ? 4 : -1,
          elements: keepItems.slice(6, 12)
        }
      }, addLabel);
    }

    if (showDrop) {
      PREFABS.buildMatureArrayCuboidRack3D(mainGroup, {
        cx: showKeep ? 6.6 : 0.0,
        cy: 10.6,
        scale: 0.44,
        nodeIdPrefix: 't3_dropA_',
        state: {
          cols: 2,
          arrayName: 'EXEMPT_HW_TOP',
          cType: 'SkippedModule',
          bound: 6,
          headerLabel: 'EXEMPT[0..5] 3D相机/雷达/IMU/ASR/DDS',
          litIdx: -1,
          elements: dropItems.slice(0, 6)
        }
      }, addLabel);
      PREFABS.buildMatureArrayCuboidRack3D(mainGroup, {
        cx: showKeep ? 6.6 : 0.0,
        cy: -2.2,
        scale: 0.44,
        nodeIdPrefix: 't3_dropB_',
        state: {
          cols: 2,
          arrayName: 'DROP_SW_BOT',
          cType: 'SkippedModule',
          bound: 6,
          headerLabel: 'DROP[6..11] 仿真/Bench/Motor/RVV/待定',
          litIdx: -1,
          elements: dropItems.slice(6, 12)
        }
      }, addLabel);
    }

    // Bottom: Single-Package / Suite Execution Queue
    PREFABS.buildMatureLinkedList1D3D(mainGroup, {
      cx: -3.2, cy: -15.6, scale: 0.48,
      headX: -12.0,
      hideLockBar: true,
      nodeIdPrefix: 't3_q',
      state: {
        listName: 'run_queue',
        hdrLabel: 'Ros2Suite 调度队列 (--suite rc1 全跑12 | --module webviz 单包)',
        headLabel: 'FILTER',
        nodes: t3Queue,
        litIdx: t3LitIdx
      }
    }, addLabel);

    renderShellTree(3, '12 KEEP / 11 DROP', [
      { header: '/usr/lib/qa_ros2/cases/', lines: ['+ topsbot_usb_cam/ (30fps+实际格式)', '+ topsbot_yolo/ (替代yolo_det+Pose)', '+ topsbot_webviz/ (支持--module单跑)', '- moveit_so101/ (未上线不生成)', '- ros_benchmark/ (自用工具不生成)'] },
      { header: '/tmp/qa_runs/', lines: ['+ skipped_exempt.json (11模块豁免说明)'] }
    ]);
    updateOverlayAndCode(false);
  }

  // ---------------- TAB 4: 6大源码Bug与会审陷阱防线 ----------------
  function buildTab4() {
    const banner = document.getElementById('t14-seq-banner');
    banner.textContent = 'Tab 4 · 动笔写代码前必修的 6 大真实源码缺陷与会审避坑清单（点击左侧分支切换定位）';

    const bugs = [
      {
        lbl: '1. CaseRunner L261/281\n非string参数静默丢弃',
        loc: 'components@feat-ros2 CaseRunner.cpp:261,281',
        desc: '原代码 if(!it.value().is_string()) continue; 会直接跳过 JSON 里的 int/double/bool 参数（如 rate_hz: 30），导致节点用到默认值而不报错！新代码必须统一 stringify(is_number/is_boolean)。',
        code: [
          { t: '// [原 Bug] CaseRunner.cpp:261 & 281', hl: false },
          { t: 'if (!it.value().is_string()) { continue; } // 整数/布尔全丢失!', hl: true },
          { t: '// [修复目标] 统一转字符串传入 --ros-args -p k:=v', hl: false },
          { t: 'params.emplace_back(it.key(), jsonScalarToString(it.value()));', hl: true }
        ]
      },
      {
        lbl: '2. CaseRunner L328\nQoS与msg_type未透传',
        loc: 'components@feat-ros2 CaseRunner.cpp:328',
        desc: '原 buildCommands() 只向订阅探针传 topic/log_path/timeout_sec，完全没传递 subscriber.qos_* 和 msg_type，也仅支持 sensor_msgs/Image。新代码须完整透传并分型调度。',
        code: [
          { t: '// [原缺陷] CaseRunner.cpp:328-334 漏传 qos & msg_type', hl: false },
          { t: 'sub_cmd_.push_back("topic:=" + ...); sub_cmd_.push_back("timeout_sec:=...");', hl: true },
          { t: '// [修复目标] 透传 msg_type + qos_depth/reliability/durability', hl: false },
          { t: 'appendRosParams(sub_cmd_, subscriber_);', hl: true }
        ]
      },
      {
        lbl: '3. 帧率门禁陷阱\nWebViz FPS vs topic hz',
        loc: 'Dec-8 会议 00:12:59 · 评论 #7/#18',
        desc: 'ros2 topic hz CLI 逐帧拷贝+解压导致大图像实测 FPS 明显偏低！会审拍板：以浏览器 WebViz 预览 FPS (>=30fps) 作门禁，由 qa_webviz_probe.py 直连 :9090 收 WebFrameMessage。',
        code: [
          { t: '// [禁止] ros2 topic hz /tbmem_img -> 全量 memory copy 导致假低帧率', hl: false },
          { t: '// [正确] qa_webviz_probe.py 直连 :9090 解析 WebFrameMessage.image.jpeg', hl: true },
          { t: 'assert measure["ws_preview_fps"] >= 30.0 # 新购30fps USB摄像头标准', hl: true }
        ]
      },
      {
        lbl: '4. YOLO替代+空场契约\nyolo_det -> topsbot_yolo',
        loc: 'topsbot_yolo · 评论 #6/#12/#21',
        desc: '旧包 topsbot_yolo_det 已废弃；新包 topsbot_yolo 需测在线/离线 Pose、COCO-17 关键点数、有人↔无人切换不卡顿且空场仍按帧发 targets=[]，用固定视频即可，不校验算法精度。',
        code: [
          { t: '// topsbot_yolo 契约校验（JudgeRegistry["pose_contract"]）', hl: false },
          { t: 'expect(targets_nonempty_frame.points[0].point.size() == 17);', hl: true },
          { t: 'expect(empty_scene_frame.header.stamp_advances && targets.empty());', hl: true }
        ]
      },
      {
        lbl: '5. SegFormer 720p与\nPP-OCR 1Hz阈值口径',
        loc: 'segformer_visualizer_node.cpp:68 · 评论 #14/#15',
        desc: 'SegFormer 能处理 720p 图但 tb_img_profile 枚举只认 480p/540p/1080p，因此传 tb_img_profile:=720p 属于负例健壮性测试（应拒收防崩溃）；PP-OCR 原 >=5Hz 过严，调整为 >=1Hz。',
        code: [
          { t: '// segformer: expect_result="FAIL" 或 error_regex="invalid.*720p"', hl: true },
          { t: '// ppocr: criterion.min_fps = 1.0 (由 5Hz 下调为 1Hz)', hl: true }
        ]
      },
      {
        lbl: '6. 双目标与CLI陷阱\nwebui_server/--json/NPU',
        loc: 'Makefile.am + GlobalCliOptions.cpp + SystemSnapshot.hpp',
        desc: '1) feat-ros2 误让 check-sysroot 要求链 rclcpp，且 PluginFactory 被 qa_cases+webui_server 共用，ros2/*.cpp 必须双挂载；2) GlobalCliOptions 始终拦截 --json，Ros2Plugin 须用 --report；3) 复用 perf::SystemSnapshotCollector 采样 NPU，禁重造 readCpuTimes。',
        code: [
          { t: '// 1. Makefile.am: qa_cases_SOURCES 与 webui_server_SOURCES 双挂 ros2/*.cpp', hl: true },
          { t: '// 2. GlobalCliOptions.cpp:93 拦截 --json -> 改用 app.add_option("--report,-r")', hl: true },
          { t: 'perf::SystemSnapshotCollector snap; // 复用 NPU core_loading + CPU/Mem', hl: true }
        ]
      }
    ];

    const t4Depths = [0, 1, 0, 1, 0, 0];
    const steps = bugs.map((b, i) => ({
      lbl: b.lbl.split('\n')[0] + ' ' + b.lbl.split('\n')[1],
      depth: t4Depths[i] || 0,
      isDone: i < t4FocusIdx,
      isActive: i === t4FocusIdx,
      meta: { title: b.lbl.replace(/\n/g, ' · '), desc: b.desc, loc: b.loc },
      onClick: () => { t4FocusIdx = i; rebuildCurrentTab(); }
    }));

    PREFABS.buildCanonicalChronoCallTree3D(mainGroup, {
      trunkX: -16.5, theme: 'userspace',
      headerLabel: '6 大必修缺陷\n(点击展开)',
      hdrDx: 3.0, hdrY: 13.0, yTop: 10.0, yBot: -9.0,
      steps,
      arcs: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]].map(([a, b]) => ({ from: a, to: b, kind: 'dispatch', isLit: t4FocusIdx === b }))
    }, addLabel);

    // DevtmpfsWoodTree3D adapted as Topic & Runtime FS Tree (zero fake CLI)
    const dirLabelMap = [
      'params 标量修复',
      'QoS+msg 透传',
      'WS :9090 FPS门禁',
      '/detections 契约',
      'profile 枚举拒收',
      '双目标+SysSnap+禁--json'
    ];
    const leafMap = [
      'rate_hz:=30 正常传',
      'qos_depth+best_effort',
      'WebFrame >= 30.0fps',
      'YOLO 固定视频+空场',
      '720p拒收 /ocr>=1Hz',
      'webui_server+NPU快照'
    ];
    PREFABS.buildMatureDevtmpfsWoodTree3D(mainGroup, {
      cx: 5.8, cy: 1.8, scale: 0.78,
      state: {
        stage: 'dev_ready',
        headerLabel: 'TopsBot 运行时防线树 (6大源码Bug守护)',
        rootLabel: '/opt/tbros (SUT)',
        title: 'TopsBot 运行时契约验证点',
        structId: 'CaseRunner',
        dirLabel: dirLabelMap[t4FocusIdx],
        leafLabel: `${leafMap[t4FocusIdx]}\n-> /tmp/qa_runs/result.json`,
        desc: bugs[t4FocusIdx].desc,
        loc: bugs[t4FocusIdx].loc
      }
    }, addLabel);

    renderShellTree(4, `防线 #${t4FocusIdx + 1}/6`, [
      { header: '/opt/tbros/humble/', lines: ['~ topsbot_yolo (替代yolo_det)', '~ segformer_visualizer_node', '~ /detections + /ocr'] },
      { header: '/tmp/qa_runs/', lines: ['+ params_expanded.yaml', '+ webviz_ws_fps.json', '+ typed_judge_report.json'] }
    ]);

    const cur = bugs[t4FocusIdx];
    updateOverlayAndCode(true, cur.loc, `防线 ${t4FocusIdx + 1}/6`, ['1:参数', '2:QoS', '3:WebViz', '4:YOLO', '5:Seg/OCR', '6:单包/编译'], t4FocusIdx, cur.code, cur.desc);
  }

  // Projection loop keeping SVG leaders & --lbl-zoom synced
  function updateLabelsAndConnectors() {
    if (!renderer || !camera || !canvasEl) return;
    const w = canvasEl.clientWidth, h = canvasEl.clientHeight;
    if (w < 10 || h < 10) return;

    const camRef = TAB_CAMERAS[currentSubTab] ? TAB_CAMERAS[currentSubTab].pos[2] : 46.0;
    const dist = camera.position.distanceTo(controls.target);
    const zoomRatio = Math.max(0.55, Math.min(2.4, camRef / Math.max(10.0, dist)));
    const lblZoom = Math.pow(zoomRatio, 0.72);
    if (labelLayer) labelLayer.style.setProperty('--lbl-zoom', lblZoom.toFixed(3));

    const v = new THREE.Vector3();
    labels.forEach(item => {
      item.mesh.updateMatrixWorld(true);
      item.mesh.getWorldPosition(v);
      const ac = item.opts.anchorCfg;
      if (ac) {
        v.x += ac.ax || 0;
        v.y += ac.ay || 0;
        v.z += ac.az || 0;
      }
      v.y += (item.opts.yOffset || 0);
      v.project(camera);
      if (v.z < -1 || v.z > 1) {
        item.el.style.display = 'none';
        if (item.lineEl) item.lineEl.style.display = 'none';
        return;
      }
      const sx = (v.x * 0.5 + 0.5) * w + (item.opts.dx || 0);
      const sy = (-v.y * 0.5 + 0.5) * h + (item.opts.dy || 0);
      item.el.style.display = '';
      item.el.style.left = sx + 'px';
      item.el.style.top = sy + 'px';
      if (item.lineEl) {
        item.mesh.getWorldPosition(v);
        v.project(camera);
        const ax = (v.x * 0.5 + 0.5) * w;
        const ay = (-v.y * 0.5 + 0.5) * h;
        item.lineEl.style.display = '';
        item.lineEl.setAttribute('x1', ax);
        item.lineEl.setAttribute('y1', ay);
        item.lineEl.setAttribute('x2', sx);
        item.lineEl.setAttribute('y2', sy);
      }
    });
  }

  function rebuildCurrentTab() {
    if (!isInit) return;
    clearSceneObjects();
    const camCfg = TAB_CAMERAS[currentSubTab] || TAB_CAMERAS[1];
    if (!userCamDirty) {
      camera.position.set(...camCfg.pos);
      controls.target.set(...camCfg.target);
      controls.update();
    }
    if (currentSubTab === 1) buildTab1();
    else if (currentSubTab === 2) buildTab2();
    else if (currentSubTab === 3) buildTab3();
    else if (currentSubTab === 4) buildTab4();
    updateLabelsAndConnectors();
  }

  function initIfNeeded() {
    if (isInit) return;
    canvasEl = document.getElementById('t14-canvas-host');
    labelLayer = document.getElementById('t14-label-layer');
    svgEl = document.getElementById('t14-leader-svg');
    if (!canvasEl) return;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050a14);
    scene.add(new THREE.AmbientLight(0xdbeafe, 0.85));
    const dl = new THREE.DirectionalLight(0xe0f2fe, 0.92);
    dl.position.set(16, 28, 34);
    scene.add(dl);
    const grid = new THREE.GridHelper(68, 34, 0x1e293b, 0x0f172a);
    grid.position.y = -15.5;
    scene.add(grid);

    const w = canvasEl.clientWidth || 1000, h = canvasEl.clientHeight || 640;
    camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 260);
    renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.addEventListener('start', () => { userCamDirty = true; });

    mainGroup = new THREE.Group();
    scene.add(mainGroup);

    raycaster = new THREE.Raycaster();
    pointer = new THREE.Vector2();
    canvasEl.addEventListener('pointerdown', ev => { pointerDownXY = { x: ev.clientX, y: ev.clientY }; });
    canvasEl.addEventListener('click', ev => {
      if (Math.hypot(ev.clientX - pointerDownXY.x, ev.clientY - pointerDownXY.y) > 5) return;
      const rect = canvasEl.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(mainGroup.children, true);
      if (hits.length) {
        let obj = hits[0].object;
        while (obj && !obj.userData._meta) obj = obj.parent;
        if (obj && obj.userData._meta && bridge.inspectMeta) bridge.inspectMeta(obj.userData._meta);
      }
    });

    isInit = true;
    rebuildCurrentTab();
  }

  function syncSize() {
    if (!isInit || !canvasEl || !renderer) return;
    const host = canvasEl.parentElement;
    if (!host || host.clientWidth < 10) return;
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    updateLabelsAndConnectors();
  }

  function tickFrame() {
    if (!isInit || currentSubTab > 4) return;
    controls.update();
    updateLabelsAndConnectors();
    renderer.render(scene, camera);
  }

  function activateTab(n) {
    currentSubTab = n;
    userCamDirty = false;
    document.querySelectorAll('.t14-shell-box').forEach(el => { el.style.display = 'none'; });
    const sh = document.getElementById(`tab${n}-shell-card`);
    if (sh) sh.style.display = 'block';
    initIfNeeded();
    rebuildCurrentTab();
    syncSize();
  }

  function selectStep(i) {
    if (currentSubTab === 1) t1StepIdx = Math.max(0, Math.min(5, i));
    else if (currentSubTab === 2) t2StepIdx = Math.max(0, Math.min(3, i));
    else if (currentSubTab === 4) t4FocusIdx = Math.max(0, Math.min(5, i));
    rebuildCurrentTab();
  }

  function setTab1Variant(v) {
    t1Variant = v;
    document.querySelectorAll('[data-t1var]').forEach(b => b.classList.toggle('active', b.dataset.t1var === v));
    rebuildCurrentTab();
  }
  function stepTab1(d) { t1StepIdx = (t1StepIdx + d + 6) % 6; rebuildCurrentTab(); }
  function togglePlayTab1() {
    const btn = document.getElementById('btn-t1-play');
    if (t1PlayTimer) { clearInterval(t1PlayTimer); t1PlayTimer = null; if (btn) btn.textContent = '▶ 播放'; return; }
    if (btn) btn.textContent = '⏸ 暂停';
    t1PlayTimer = setInterval(() => { t1StepIdx = (t1StepIdx + 1) % 6; if (currentSubTab === 1) rebuildCurrentTab(); }, 1800);
  }
  function setTab2Mode(m) {
    t2Mode = m; t2StepIdx = 0;
    document.querySelectorAll('[data-t2mode]').forEach(b => b.classList.toggle('active', b.dataset.t2mode === m));
    rebuildCurrentTab();
  }
  function setTab3Filter(f) {
    t3Filter = f;
    document.querySelectorAll('[data-t3flt]').forEach(b => b.classList.toggle('active', b.dataset.t3flt === f));
    if (f === 'single') { t3Queue = ['ws_single', 'ws_yolo ★']; t3LitIdx = 1; }
    else { t3Queue = ['usb_cam30', 'yoloPose', 'webviz ★']; t3LitIdx = 2; }
    rebuildCurrentTab();
  }
  function setTab4Bug(i) { t4FocusIdx = Math.max(0, Math.min(5, i)); rebuildCurrentTab(); }
  function resetCamera() { userCamDirty = false; rebuildCurrentTab(); }
  function openModal() { const m = document.getElementById('cdev-modal'); if (m) m.style.display = 'flex'; }
  function closeModal() { const m = document.getElementById('cdev-modal'); if (m) m.style.display = 'none'; }

  function auditTab1Layout() {
    const cr = canvasEl ? canvasEl.getBoundingClientRect() : null;
    const ov = document.getElementById('tl-code-overlay');
    const sh = document.getElementById(`tab${currentSubTab}-shell-card`);
    const codeRect = (ov && ov.style.display !== 'none') ? ov.getBoundingClientRect() : null;
    const shellRect = (sh && sh.style.display !== 'none') ? sh.getBoundingClientRect() : null;
    const clipped = [], overlaps = [], shellOverlaps = [], codeOverlaps = [];
    const vis = labels.filter(l => l.el.style.display !== 'none').map(l => ({ txt: l.el.textContent.replace(/\s+/g, ' ').slice(0, 26), r: l.el.getBoundingClientRect() }));
    const hit = (a, b) => !(a.right <= b.left + 1 || a.left >= b.right - 1 || a.bottom <= b.top + 1 || a.top >= b.bottom - 1);
    vis.forEach(it => {
      if (cr && (it.r.left < cr.left - 2 || it.r.right > cr.right + 2 || it.r.top < cr.top - 2 || it.r.bottom > cr.bottom + 2)) {
        clipped.push(it.txt);
      }
      if (codeRect && hit(it.r, codeRect)) codeOverlaps.push(it.txt);
      if (shellRect && hit(it.r, shellRect)) shellOverlaps.push(it.txt);
    });
    for (let i = 0; i < vis.length; i++) {
      for (let j = i + 1; j < vis.length; j++) {
        if (hit(vis[i].r, vis[j].r)) overlaps.push([vis[i].txt, vis[j].txt]);
      }
    }
    return { tab: currentSubTab, labelCount: vis.length, clipped, overlaps, shellOverlaps, codeOverlaps };
  }

  window.TpsTabs1To4 = {
    initIfNeeded, activateTab, syncSize, tickFrame,
    selectStep, setTab1Variant, stepTab1, togglePlayTab1,
    setTab2Mode, setTab3Filter, setTab4Bug, resetCamera, openModal, closeModal,
    auditTab1Layout
  };
  window._auditTab1Layout = auditTab1Layout;
})();
