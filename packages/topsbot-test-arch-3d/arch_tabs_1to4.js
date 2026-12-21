/* =========================================================================
 * arch_tabs_1to4.js — TopsBot ROS2 Test Base Implemented 3D Architecture
 * Uses standardized CodeExplainer3DPrefabs:
 *   Tab 1: 双仓解耦总架构 (components零rclcpp引擎 vs qa_ros2多型探针) & T0→T5 闭环 + 实装对照
 *   Tab 2: 多消息探针矩阵 (VfsTripleMatrix3D 契约 + XArrayDispatchRack3D 9种消息 + QoS条带)
 *   Tab 3: 会审 12+12 模块裁剪阵列 (ArrayCuboidRack3D 12保留[175原子用例] vs 12豁免隔离 + 单包队列)
 *   Tab 4: feat-ros2 遗留6大源码隐患与已落地工程防线 (ChronoCallTree3D + DevtmpfsWoodTree3D)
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
    1: { pos: [0.0, -1.5, 68.0], target: [0.0, -1.5, 0] },
    2: { pos: [1.8, -1.5, 64.0], target: [1.8, -1.5, 0] },
    3: { pos: [0.0, -2.5, 102.0], target: [0.0, -2.5, 0] },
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
    const stepLabels = ['T0: CLI 选项路由', 'T1: Suite筛175用例', 'T2: 固定激励 Pub', 'T3: SUT 启动拉起', 'T4: 探针+NPU采集', 'T5: 逆序+11策略'];

    const subTitleMap = {
      target: 'Tab 1 · 实装双仓架构：components [PluginFactory #14 UTILITY / qa_cases+webui_server双挂] ↔ qa_ros2 (12保留/175用例) ↔ /opt/tbros/humble',
      contrast: 'Tab 1 · 重构对比：feat-ros2 v0.1（无Suite/造CPU轮子/丢参）→ 已落地实装（Ros2Suite + JudgeRegistry 11策略 + SystemSnapshot NPU）',
      single_pkg: 'Tab 1 · 单包补丁触发模式：qa_cases --ros2 --module topsbot_webviz（避开 GlobalCliOptions --json，走 --report summary.json）'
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
          'CLI11 解析 --suite all / --module topsbot_webviz / --report；严格避开 GlobalCliOptions.cpp:71 全局独占 --json。',
          'Ros2Suite（对齐 SysSuite 模式）过滤出 12 保留模块 175 条原子用例，隔离 12 豁免包，并按契约打印 Result: PASSED/FAILED。',
          'fork+setpgid 启动 qa_media_pub，按固定视频流/JPG序列/固定PCD/空帧 发流；无硬件摄像头依赖。',
          'source /opt/tbros/humble/setup.bash 后 ros2 launch 启动被测节点（如 topsbot_yolo / topsbot_webviz）。',
          '挂载 qa_topic_probe / qa_webviz_probe.py / srv / lerobot；CaseRunner 直接复用 libcomponents.la 的 perf::SystemSnapshotCollector 采集 CPU/Mem/NPU。',
          '按 Probe → Launch → Pub 严格逆序 killpg；JudgeRegistry（11 条显式注册策略）判定并写 summary/junit/html。'
        ][i],
        loc: 'components/test_cases/ros2/{Ros2Plugin,Ros2Suite,CaseRunner,JudgeRegistry}.cpp'
      },
      onClick: () => { t1StepIdx = i; rebuildCurrentTab(); }
    }));

    const callTree = PREFABS.buildCanonicalChronoCallTree3D(mainGroup, {
      trunkX: -24.5,
      theme: 'sdk',
      headerLabel: 'T0→T5 批跑执行链\n(ChronoCallTree)',
      hdrDx: 3.0,
      hdrY: 13.8,
      yTop: 11.2,
      yBot: -7.0,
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
          'v0.1: 单case → 实装: Ros2Suite(仿SysSuite)',
          'v0.1: 自写CPU读 → 实装: 复用SystemSnapshot(NPU)',
          'v0.1: 漏QoS/Pose → 实装: JudgeRegistry(11策略)',
          'v0.1: 单挂/误检 → 实装: 双目标+零rclcpp检查'
        ]
      : [
          'Ros2Plugin (#14 UTILITY · 禁--json)',
          'Ros2Suite (仿SysSuite · 175原子JSON)',
          'CaseRunner (PGID+复用SysSnap/NPU)',
          'JudgeRegistry (11策略表 · 仿OpRegistry)'
        ];

    const engineRack = PREFABS.buildMatureXArrayRack3D(mainGroup, {
      cx: -5.4, cy: 5.0, scale: 0.70,
      state: {
        hdrLabel: 'components::ros2\n(双目标共用 · 0 rclcpp)',
        title: 'components UTILITY 运行与判定层（qa_cases + webui_server 共用 PluginFactory）',
        desc: '遵循 components 现行设计：Thin Ros2Plugin + Ros2Suite(仿 SysSuite) + CaseRunner(复用 perf::SystemSnapshotCollector 与 log4cplus) + JudgeRegistry(仿 OpencvOpRegistry 显式策略注册表)。',
        loc: 'components/test_cases/ros2/ & PluginFactory.cpp:85',
        slots: engSlots,
        litIdx: t1StepIdx <= 1 ? (t1StepIdx === 0 ? 0 : 1) : (t1StepIdx === 5 ? 3 : 2)
      }
    }, addLabel);

    // Zone 2 Bottom: Fixtures & Test Data Strip (LinkedList1DStrip3D)
    const fixRail = PREFABS.buildMatureLinkedList1D3D(mainGroup, {
      cx: -6.8, cy: -15.2, scale: 0.44,
      headX: -12.5,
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

    // Zone 3 Top: qa_ros2 Probe Layer (XArrayDispatchRack3D) — shifted left so label clears #tab1-shell-card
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
      cx: 4.5, cy: 5.0, scale: 0.66,
      state: {
        hdrLabel: 'qa_ros2::ProbeAdapters\n(依赖 rclcpp)',
        title: 'topsbot_ws/tools/packages/qa_ros2 (多协议测试探针层)',
        desc: '只测量不判定：负责把 Topic / WebViz WS / Service / Python 环境运行事实记录成 QA_MEASURE_V2 JSON 块。',
        loc: 'qa_ros2/{src,scripts}/',
        slots: probeSlots,
        litIdx: t1StepIdx === 4 ? 2 : (t1StepIdx === 2 ? 0 : -1)
      }
    }, addLabel);

    // Zone 3 Bottom: SUT Layer (XArrayDispatchRack3D compact) — shifted left so label clears #tab1-shell-card
    const sutRack = PREFABS.buildMatureXArrayRack3D(mainGroup, {
      cx: 5.2, cy: -8.5, scale: 0.58,
      state: {
        hdrLabel: 'SUT (/opt/tbros/humble · 12保留模块)',
        title: '被测 ROS2 系统 (12 个保留模块 · 175 原子用例)',
        desc: '通过 ros2 launch / py 启动：usb_cam(25) / cv(19) / codec(10) / yolo(30) / mobilenet(10) / segformer(10) / ppocr(8) / keypoints(28) / centerpoint(8) / ai_infer(6) / webviz(19) / lerobot(2)。',
        loc: '/opt/tbros/humble/ & qa_ros2/cases/',
        slots: [
          'usb_cam(25)+cv(19)+codec(10)',
          'yolo(30)+mobilenet+segformer',
          'ppocr+keypoints(28)+pcd',
          'ai_infer+webviz(19)+lerobot(2)'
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
          { header: '/usr/lib/qa_ros2/', lines: ['+ cases/topsbot_webviz/ (19 JSON)', '+ cases/topsbot_webviz/ws_yolo_overlay.json', '  cases/topsbot_yolo/ (本轮跳过)'] },
          { header: '/tmp/qa_runs/', lines: ['+ webviz_patch_01/launch.log', '+ webviz_patch_01/webviz_probe.log', '+ webviz_patch_01/summary.json'] },
          { header: '/proc/', lines: ['~ /proc/stat (CPU peak)', '~ /proc/meminfo (MemAvailable)'] }
        ]
      : [
          { header: '/usr/lib/qa_ros2/', lines: ['+ cases/ (12保留模块 · 175原子JSON)', '~ qa_topic_probe (9消息+QoS)', '+ scripts/qa_webviz_probe.py'] },
          { header: '/dev/', lines: ['/dev/video0 (30fps USB 相机)', '/dev/shm/fastrtps_* (零拷贝段)'] },
          { header: '/tmp/qa_runs/', lines: ['+ rc1_run/summary.json', '+ rc1_run/junit.xml', '+ rc1_run/report.html'] }
        ];
    renderShellTree(1, t1Variant === 'single_pkg' ? '单包触发:--module' : '12模块/175用例', shellSections);

    // Code overlay matching current beat (real implemented code lines)
    const codeSnips = [
      [{ t: '// T0: Ros2Plugin.cpp:40,55 CLI11 参数注册 (禁注册 --json)', hl: false }, { t: 'app.add_option("--module,-m", module_filter_);', hl: true }, { t: 'app.add_option("--report,-r", report_path_); // GlobalCliOptions.cpp:71 独占--json', hl: true }],
      [{ t: '// T1: Ros2Suite.cpp:131 按 12 保留模块过滤 175 条原子用例', hl: false }, { t: 'const auto cases = discoverAndFilter(config_);', hl: true }, { t: '// exemptModules() 隔离 12 豁免模块，末尾打印 Result: PASSED/FAILED', hl: false }],
      [{ t: '// T2: qa_media_pub.cpp 确定性激励发流 (零硬件相机/雷达依赖)', hl: false }, { t: 'spawn(pub_child, "pub", pub_env_, pub_cmd_, pub_log_);', hl: true }],
      [{ t: '// T3: CaseRunner.cpp:566 fork 后双端 setpgid 独立进程组拉起 SUT', hl: false }, { t: '::setpgid(0, 0); ::setpgid(pid, pid); // 防 ros2 launch 残留孤儿', hl: true }],
      [{ t: '// T4: 探针采集 + 复用 perf::SystemSnapshotCollector 采样 NPU', hl: false }, { t: 'sys_collector.begin(true); // viplite core_loading + vip_freq + CPU/Mem', hl: true }, { t: 'qa_webviz_probe.py --ws-url ws://127.0.0.1:9090 --min-fps 30', hl: false }],
      [{ t: '// T5: 严格逆序 stopChild (Sub->Launch->Pub) + JudgeRegistry 11 策略', hl: false }, { t: 'stopChild(sub, 2); stopChild(launch, 2); stopChild(pub, 2);', hl: true }, { t: 'auto rows = JudgeRegistry::instance().evaluateAll(strategy_names, ctx);', hl: true }]
    ];
    updateOverlayAndCode(true, '已实现双仓调用流 (T0→T5)', stepLabels[t1StepIdx], ['T0', 'T1', 'T2', 'T3', 'T4', 'T5'], t1StepIdx, codeSnips[t1StepIdx],
      '点击顶部 [▶ 播放] 或步骤按钮，对照观察 components 零 rclcpp 控制层、qa_ros2 探针层与 175 原子用例链路联动。');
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
    banner.textContent = 'Tab 3 · Dec-8 会审 24 模块完整落地方位：左阵列[12 个已实现保留模块 · 175 原子用例] vs 右阵列[12 个豁免/裁撤隔离包]';

    const showKeep = t3Filter === 'all' || t3Filter === 'keep' || t3Filter === 'single';
    const showDrop = t3Filter === 'all' || t3Filter === 'drop';

    const keepItems = [
      { label: '#1 cam (25)\n30fps+WS', lit: t3Filter === 'single' ? false : true, structId: 'QaWebVizProbe', desc: 'topsbot_usb_cam 共25条原子JSON（含USBCAM-RAW-YUYV / SW-YUYV2RGB / IO-MMAP）；按实采30fps与WebViz门禁验证。' },
      { label: '#5 cv (19)\n已集成算子', lit: false, desc: 'topsbot_cv 共19条原子JSON（含已补回的 CV-OP-1080P-RESIZE 与 CV-OP-720P-CROP）。' },
      { label: '#6 codec (10)\n硬编解码', lit: false, desc: 'topsbot_codec 共10条原子JSON：自研核心包，保留 DMABUF 零拷贝与持帧契约测试。' },
      { label: '#7 yolo (30)\nPose17+空场', lit: true, structId: 'TbPerceptionTargets', desc: 'topsbot_yolo 共30条原子JSON：替代旧 topsbot_yolo_det；含在线/离线 Pose17、空场心跳，不验算法精度。' },
      { label: '#8 cls (10)\n固定分类', lit: false, desc: 'topsbot_mobilenet_cls 共10条原子JSON：不卡算法精度本身，验证分类接口与异常处理。' },
      { label: '#9 seg (10)\n720p拒收', lit: false, desc: 'topsbot_segformer 共10条原子JSON：验证非法枚举 tb_img_profile:=720p 的非零干净退出健壮性测试（expect_nonzero_clean_exit=true）。' },
      { label: '#10 ocr (8)\n>=1Hz', lit: false, desc: 'topsbot_ppocr 共8条原子JSON：会审口径下平均帧率 >= 1Hz。' },
      { label: '#11 kp (28)\nface/gest', lit: false, desc: 'topsbot_keypoints 共28条原子JSON：保留视觉关键点节点输入输出测试。' },
      { label: '#12 pcd (8)\n固定>=2Hz', lit: false, desc: 'topsbot_centerpoint 共8条原子JSON：无需真雷达，用固定点云即可测且新版本需发。' },
      { label: '#13 infer (6)\n多核+空帧', lit: false, desc: 'topsbot_ai_infer 共6条原子JSON：支撑 YOLO/Seg/Cls/OCR 调度与空 /detections 防占位校验。' },
      { label: '#16 webviz(19)\n:9090 ★', lit: t3Filter === 'single', structId: 'WebFrameMessage', desc: 'topsbot_webviz 共19条原子JSON：支持 --module topsbot_webviz 单包补丁触发 + WS :9090 FPS 采样。' },
      { label: '#23 LeRobot(2)\n0-ROS Env', lit: false, desc: 'topsbot_lerobot 共2条原子JSON（LEROBOT-01/02）：无真机机械臂，校验 Python 依赖导入与 CLI 入口存活。' }
    ];

    const dropItems = [
      { label: '#2 3D深度\n豁免:外设', populated: false, desc: 'orbbec_berxel_3d：无全套硬件且属原厂包；场景组手工按文档验证。' },
      { label: '#3 雷达\n临港自测', populated: false, desc: 'lidar_2d_3d · 评论 #19：测试资源不足，临港自己测试。' },
      { label: '#4 IMU\n免单测', populated: false, desc: 'yesense_imu · 评论 #20：不用测试。' },
      { label: '#14 语音ASR\n需麦克风', populated: false, desc: 'topsbot_whisper_asr：会中决议豁免（需真实麦克风外设）。' },
      { label: '#17 handUI\n淡化裁撤', populated: false, desc: 'topsbot_hand_det_mediapipe · 评论 #5：该包淡化并裁撤。' },
      { label: '#18 fastdds\n已覆盖', populated: false, desc: 'topsbot_fastdds · 评论 #22：前方零拷贝已覆盖，其余属开源 RMW。' },
      { label: '#19 Gazebo\n不仿真', populated: false, desc: 'gazebo_sim · 评论 #23：不做 Gazebo 仿真。' },
      { label: '#20 SO-101\n未上线', populated: false, desc: 'so101_moveit · 评论 #24：未上线、未调试。' },
      { label: '#21 Bench\n研发自测', populated: false, desc: 'topsbot_ros_benchmark · 评论 #25：不进发版包的研发自测工具。' },
      { label: '#22 Motor\n研发自验', populated: false, desc: 'topsbot_motor · 评论 #26：外设驱动由研发自行验证。' },
      { label: '#24 Zoo\n标准SDK', populated: false, desc: 'modelzoo_sdk · 评论 #28：属标准 SDK 范畴。' },
      { label: '#15 gesture\n无仓隔离', populated: false, desc: 'topsbot_gesture_ctrl：源码核查无独立仓库且依赖已裁撤 Gazebo，计入 skipped_modules.json #12。' }
    ];

    if (showKeep) {
      PREFABS.buildMatureArrayCuboidRack3D(mainGroup, {
        cx: showDrop ? -15.2 : 0.0,
        cy: 13.0,
        scale: 0.64,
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
        cx: showDrop ? -15.2 : 0.0,
        cy: -4.4,
        scale: 0.64,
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
        cx: showKeep ? 8.2 : 0.0,
        cy: 13.0,
        scale: 0.64,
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
        cx: showKeep ? 8.2 : 0.0,
        cy: -4.4,
        scale: 0.64,
        nodeIdPrefix: 't3_dropB_',
        state: {
          cols: 2,
          arrayName: 'DROP_SW_BOT',
          cType: 'SkippedModule',
          bound: 6,
          headerLabel: 'DROP[6..11] 仿真/Bench/Motor/Zoo/无仓',
          litIdx: -1,
          elements: dropItems.slice(6, 12)
        }
      }, addLabel);
    }

    // Bottom: Single-Package / Suite Execution Queue
    PREFABS.buildMatureLinkedList1D3D(mainGroup, {
      cx: -3.2, cy: -20.2, scale: 0.46,
      headX: -12.0,
      hideLockBar: true,
      nodeIdPrefix: 't3_q',
      state: {
        listName: 'run_queue',
        hdrLabel: 'Ros2Suite 调度队列 (--suite all 全跑12 | --module webviz 单包)',
        headLabel: 'FILTER',
        nodes: t3Queue,
        litIdx: t3LitIdx
      }
    }, addLabel);

    renderShellTree(3, '12 KEEP (175) / 12 EXEMPT', [
      { header: '/usr/lib/qa_ros2/cases/', lines: ['+ topsbot_yolo/ (30 · Pose17+空场)', '+ topsbot_usb_cam/ (25 · 30fps+MMAP)', '+ topsbot_webviz/ (19 · --module单跑)', '- skipped_modules.json (12豁免隔离)'] },
      { header: '/tmp/qa_runs/', lines: ['+ rc1_summary.json (12保留结果+12豁免声明)'] }
    ]);
    updateOverlayAndCode(false);
  }

  // ---------------- TAB 4: feat-ros2 6大源码隐患与已落地工程防线 ----------------
  function buildTab4() {
    const banner = document.getElementById('t14-seq-banner');
    banner.textContent = 'Tab 4 · feat-ros2 遗留 6 大源码隐患与已落地工程防线（对比 Before Bug → After 实装修复）';

    const bugs = [
      {
        lbl: '1. jsonScalarToString\n非string参数已修复',
        loc: 'Ros2Types.hpp:89 · CaseRunner.cpp',
        desc: 'Before: feat-ros2 L261/281 对 !is_string() 直接 continue 丢掉 int/bool（如 rate_hz: 30）。After: Ros2Types.hpp jsonScalarToString() 统一转字符串传入 --ros-args -p k:=v。',
        code: [
          { t: '// [Before Bug] if (!it.value().is_string()) continue; -> rate_hz丢失', hl: false },
          { t: '// [After Fixed] components/test_cases/ros2/Ros2Types.hpp:89', hl: true },
          { t: 'inline std::string jsonScalarToString(const nlohmann::json& val);', hl: true }
        ]
      },
      {
        lbl: '2. QoS与msg_type全透传\n9类IDL动态分发',
        loc: 'CaseRunner.cpp:327 · qa_topic_probe.cpp:348',
        desc: 'Before: CaseRunner L328 漏传 subscriber QoS/msg_type 且探针仅认 Image。After: buildSubscriberCommand() 完整透传 depth/reliability/durability + subscribePrimary() 分派 9 类消息。',
        code: [
          { t: '// [Before] 写死 sensor_msgs/Image + 默认 depth=10', hl: false },
          { t: '// [After] CaseRunner.cpp:327 -> qa_topic_probe.cpp:348', hl: true },
          { t: 'bool subscribePrimary(const string& topic, const string& mtype, const rclcpp::QoS& qos);', hl: true }
        ]
      },
      {
        lbl: '3. WebViz :9090 真FPS\n替代 ros2 topic hz',
        loc: 'qa_webviz_probe.py · WebvizFpsJudge',
        desc: 'ros2 topic hz CLI 逐帧拷贝+解压导致大图像假低帧率。已实装 qa_webviz_probe.py 自实现 RFC6455 AsyncWebSocket 直连 :9090 解包 WebFrameMessage 实测 ws_preview_fps >= 30.0。',
        code: [
          { t: '// [规避陷阱] ros2 topic hz /tbmem_img 触发全量 memory copy', hl: false },
          { t: '// [已实装] qa_webviz_probe.py:161 解析 WebFrameMessage.image.jpeg', hl: true },
          { t: 'ws_preview_fps >= 30.0 // WebvizFpsJudge (JudgeRegistry.cpp:403)', hl: true }
        ]
      },
      {
        lbl: '4. YOLO替代+空场契约\nPose17+header心跳',
        loc: 'qa_topic_probe.cpp:295 · JudgeRegistry.cpp:319',
        desc: '已使用 topsbot_yolo (30 条用例) 替代废弃 topsbot_yolo_det；PoseContractJudge 校验 COCO-17 关键点数、FNV-1a 防死图哈希与空场无人时 header.stamp 心跳（targets=[] 不断流）。',
        code: [
          { t: '// PoseContractJudge::evaluate (JudgeRegistry.cpp:323)', hl: false },
          { t: 'ctx.measure["min_keypoints"] >= 17; // COCO-17 完整关键点', hl: true },
          { t: 'ctx.measure["empty_scene_heartbeat_ok"] == true; // 空场不断流', hl: true }
        ]
      },
      {
        lbl: '5. SegFormer 720p与\nPP-OCR 1Hz阈值口径',
        loc: 'segformer_rob_01_reject_720p.json · OcrRateJudge',
        desc: 'SegFormer 仅枚举 480p/540p/1080p，传入 720p 为合法负例（criterion 设 expect_nonzero_clean_exit:true, expect_result:"PASS"，即干净拒收不崩即过）；PP-OCR 按会审口径下调至 >= 1Hz。',
        code: [
          { t: '// segformer_rob_01_reject_720p.json:24,58-59 (干净非零退出算 PASS)', hl: false },
          { t: '"expect_result": "PASS", "expect_nonzero_clean_exit": true', hl: true },
          { t: '// OcrRateJudge (JudgeRegistry.cpp:489): avg_fps >= 1.0 Hz', hl: true }
        ]
      },
      {
        lbl: '6. 双目标/禁--json与\n复用SysSnap(NPU)',
        loc: 'Makefile.am:131,180 · GlobalCliOptions.cpp:71',
        desc: '1) Makefile.am 同步挂载 ros2/*.cpp 至 qa_cases 与 webui_server，check-sysroot 无误报；2) 避开 GlobalCliOptions 全局 --json，改用 --report/-r；3) CaseRunner 直接复用 perf::SystemSnapshotCollector 采样 NPU。',
        code: [
          { t: '// Makefile.am:131,180 qa_cases 与 webui_server 共挂 6 个 ros2/*.cpp', hl: false },
          { t: 'app.add_option("--report,-r", report_path_); // GlobalCliOptions.cpp:71 独占 --json', hl: true },
          { t: 'perf::SystemSnapshotCollector sys_collector; // NPU busy% + vip_freq', hl: true }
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
