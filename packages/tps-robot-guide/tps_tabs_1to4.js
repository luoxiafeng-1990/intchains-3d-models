/* =========================================================================
 * tps_tabs_1to4.js
 * Implements Tabs 1, 2, 3, 4 on top of standardized CodeExplainer3DPrefabs:
 *   Tab 1: 测试例双仓架构全景 & T0→T4 时序因果 (ChronoCallTree3D + 双仓组件
 *          + XArray判定架 + 无命令行 LiveKernelStateShell3D + TimelineCodeBeatSync)
 *   Tab 2: 怎么测 & ROS2 订阅/QoS 设计 (Without vs With 对比 + 1:N/N:1 + QoS 匹配)
 *   Tab 3: 测试需求全景 · 1:N 动态队列(LinkedList1DStrip3D) + V0.6 47+22 门禁
 *   Tab 4: 真实话题树(DevtmpfsWoodTree3D) + hz 门禁 + Bug/缺口/踩坑归因树
 * ========================================================================= */
(function () {
  'use strict';

  const bridge = window.DMA_HEAP_3D_BRIDGE || {};
  let scene, camera, renderer, controls, canvasEl, labelLayer, svgEl;
  let mainGroup = null;
  let labels = [];
  let svgConnectors = [];
  let pulseTargets = [];
  let animObjects = [];
  let raycaster, pointer;
  let pointerDownXY = { x: 0, y: 0 };
  let isInit = false;
  let currentSubTab = 1;

  // ---------- Tab 1 State ----------
  let t1Variant = 'online'; // 'online' | 'offline' | 'neg'
  let t1StepIdx = 0;
  let t1BeatIdx = 0;
  let t1PlayTimer = null;

  // ---------- Tab 2 State ----------
  let t2Mode = 'decouple'; // 'decouple' | 'qos' | 'zerocopy'
  let t2StepIdx = 0;
  let t2BeatIdx = 0;

  // ---------- Tab 3 State ----------
  let t3Queue = ['qa_cv ★', 'webviz', 'yolo11'];
  let t3LitIdx = 0;
  let t3Kref = 3;
  let t3Tier = 'SYS'; // 'NODE' | 'SIM' | 'SOP47' | 'SYS' | 'GATE'
  let t3NextId = 3;

  // ---------- Tab 4 State ----------
  let t4Mode = 'code_bugs'; // 'code_bugs' | 'gaps' | 'ros2_traps'
  let t4GateStep = 1; // 0: 30s采样, 1: ≥25 PASS, 2: [24.5,25) 60s复采, 3: <24.5 FAIL

  const TAB_CAMERAS = {
    1: { pos: [1.5, -0.6, 52.0], target: [1.5, -0.6, 0] },
    2: { pos: [0.0, -0.8, 39.0], target: [0.0, -0.8, 0] },
    3: { pos: [0.0, -0.2, 47.0], target: [0.0, -0.2, 0] },
    4: { pos: [1.4, -0.2, 42.0], target: [1.4, -0.2, 0] }
  };

  function escHtml(s) {
    return bridge.escHtml ? bridge.escHtml(s) : String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function makeEdgesBox(w, h, d, fillHex, edgeHex, opacity, emissiveInt) {
    const geom = new THREE.BoxGeometry(w, h, d);
    const mat = new THREE.MeshStandardMaterial({
      color: fillHex, emissive: fillHex, emissiveIntensity: emissiveInt || 0.25,
      transparent: opacity !== undefined && opacity < 1, opacity: opacity === undefined ? 0.94 : opacity, roughness: 0.32
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geom), new THREE.LineBasicMaterial({ color: edgeHex || 0x38bdf8 })));
    return mesh;
  }

  function makeArchedPipe(meshA, meshB, colorHex, radius, arcH) {
    if (!meshA || !meshB) return null;
    const pa = new THREE.Vector3(), pb = new THREE.Vector3();
    meshA.getWorldPosition(pa);
    meshB.getWorldPosition(pb);
    if (pa.distanceToSquared(pb) < 0.04) return null;
    const mid = pa.clone().lerp(pb, 0.5);
    mid.z += (arcH !== undefined ? arcH : 1.8);
    const curve = new THREE.CatmullRomCurve3([pa, mid, pb]);
    const r = radius || 0.055;
    const mat = new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.65, transparent: true, opacity: 0.85 });
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, r, 8, false), mat);
    const tan = curve.getTangent(0.86).normalize();
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r * 3.0, Math.max(0.28, r * 7.4), 10), mat);
    cone.position.copy(curve.getPoint(0.86));
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
    tube.add(cone);
    mainGroup.add(tube);
    return tube;
  }

  function clearLabelsAndConnectors() {
    labels.forEach(l => l.el && l.el.remove());
    labels = [];
    if (svgEl) svgEl.innerHTML = '';
    svgConnectors = [];
    pulseTargets = [];
    animObjects = [];
  }

  function addLabel(mesh, text, cls, meta, opts) {
    if (!labelLayer) return null;
    const o = opts || {};
    const div = document.createElement('div');
    div.className = 'label-3d ' + (cls || 't4-cell');
    if (o.nodeId) div.setAttribute('data-node-id', o.nodeId);
    div.textContent = text;
    if (o.fontSize) div.style.fontSize = o.fontSize + 'px';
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
        if (bridge.togglePinTooltip) bridge.togglePinTooltip('t14lbl:' + (o.nodeId || text), () => showTooltip(meta, ev, true));
      });
    }
    div.addEventListener('wheel', ev => {
      if (!canvasEl) return;
      canvasEl.dispatchEvent(new WheelEvent('wheel', {
        deltaX: ev.deltaX, deltaY: ev.deltaY, deltaZ: ev.deltaZ, deltaMode: ev.deltaMode,
        clientX: ev.clientX, clientY: ev.clientY, ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey, bubbles: true, cancelable: true
      }));
      ev.preventDefault();
    }, { passive: false });
    labelLayer.appendChild(div);
    labels.push({ mesh, el: div, yOffset: o.yOffset || 0, dx: o.dx || 0, dy: o.dy || 0, anchorCfg: o.anchorCfg || null });
    return div;
  }

  function showTooltip(meta, ev, forcePin) {
    const tt = bridge.tooltipEl;
    if (!tt) return;
    if (bridge.ttPin && bridge.ttPin.active && !forcePin) return;
    tt.innerHTML =
      `<div class="tt-title">${escHtml(meta.title || '')}</div>` +
      (forcePin ? `<div class="tt-pin-hint">📌 已钉住（双击或点取消钉住关闭）</div>` : '') +
      `<div class="tt-desc">${escHtml(meta.desc || '')}</div>` +
      (meta.loc ? `<div class="tt-loc">📍 ${escHtml(meta.loc)}</div>` : '');
    tt.style.display = 'block';
    const x = Math.min(window.innerWidth - 380, (ev ? ev.clientX : 400) + 14);
    const y = Math.min(window.innerHeight - 190, (ev ? ev.clientY : 260) + 12);
    tt.style.left = Math.max(8, x) + 'px';
    tt.style.top = Math.max(48, y) + 'px';
  }
  function hideTooltip() {
    if (bridge.ttPin && bridge.ttPin.active) return;
    if (bridge.tooltipEl) bridge.tooltipEl.style.display = 'none';
  }

  // =========================================================================
  // TAB 1: 双仓测试架构全景 & T0→T4 时序因果
  // =========================================================================
  function getTab1Steps() {
    const isOff = t1Variant === 'offline';
    const isNeg = t1Variant === 'neg';
    return [
      {
        id: 'T0', chip: 'T0 前置与展开',
        banner: `T0 [${t1Variant}]: Ros2Plugin::run() → CaseRunner::buildCommands() → 清理旧产物 & 展开 {work_dir}`,
        cLines: [
          '/* CaseRunner.cpp:494-537 + Ros2Plugin.cpp:110 */',
          'CaseRunner runner(spec, case_file, work_dir, dry_run_);',
          'buildCommands(); // 拼 pub_cmd_ / launch_cmd_ / sub_cmd_ (注意非string Bug!)',
          'makeDirs(work_dir_); cleanArtifact(); // rm -rf 旧 dump，新建工作目录',
          '// ⚠️ 此时尚未 fork 任何子进程，DDS 话题与 QA_MEASURE 均不存在！'
        ],
        beats: [{
          label: 'b0 构造与展开 params.yaml', hl: 2,
          note: 'Ros2Plugin 读取 case.json；CaseRunner 展开 {work_dir} 写入 params.yaml，但尚未启动任何 ROS2 节点！',
          focus: ['T0_setup'], runnerStage: 'ready', pubOn: false, dutOn: false, subOn: false, judgeIdx: -1,
          shellKey: 't0'
        }]
      },
      {
        id: 'T1', chip: 'T1 发布者',
        banner: isOff ? 'T1 [离线用例]: 无 publisher1，跳过直接进入 T2 file_cli' : (isNeg ? 'T1 [负例]: cv_empty_input 启动 qa_cv_pub (publish_empty:=true ⚠️当前CaseRunner会丢该bool参数)' : 'T1 [在线用例]: spawn(publisher) → qa_cv_pub 读目录 jpg 发布 /image_raw'),
        cLines: isOff ? [
          '/* cv_file_cli.json 无 publisher1 段 */',
          'if (!pub_cmd_.empty()) { ... } // 跳过 publisher spawn',
          '// 离线链路直接由 file_cli.launch.py 读取本地 test.jpg'
        ] : [
          '/* CaseRunner.cpp:542-557 & qa_cv_pub.cpp:176 */',
          'spawn(publisher, pub_cmd_, work_dir_ + "/publisher.log"); // setpgid(0,0)',
          'sleep_for(start_delay_sec_); // 等待 DDS 发现就绪',
          'pollChild(publisher); if (publisher.done) return kExitSetup(2);',
          '// qa_cv_pub 已上线发布 /image_raw，但 topsbot_cv 与 qa_cv 尚未启动'
        ],
        beats: [{
          label: isOff ? 'b0 跳过 publisher1' : 'b0 fork qa_cv_pub', hl: 1,
          note: isOff ? '离线 file_cli 不需要话题发布者，直接进入 T2。' : '发布者先启动独立进程组并等待 start_delay_sec，确保被测节点启动时输入源已在跑。',
          focus: ['T1_pub'], runnerStage: 'pub', pubOn: !isOff, dutOn: false, subOn: false, judgeIdx: -1,
          shellKey: 't1'
        }]
      },
      {
        id: 'T2', chip: 'T2 被测launch',
        banner: isOff ? 'T2: spawn(launch) → ros2 launch topsbot_cv file_cli.launch.py → 写 dump/out_0.jpg' : 'T2: spawn(launch) → ros2 launch topsbot_cv image_processor.launch.py (独立进程组)',
        cLines: [
          '/* CaseRunner.cpp:559-574 */',
          'spawn(launch, launch_cmd_, work_dir_ + "/launch.log"); // 独立 pgid',
          'sleep_for(start_delay_sec_); // DDS 发现缓冲',
          'pollChild(launch); if (launch.done) { stopChild(publisher); return kExitSetup; }',
          '// ros2 launch 已拉起被测节点，但此时测试订阅者 qa_cv 尚未接入'
        ],
        beats: [{
          label: 'b0 ros2 launch 被测节点', hl: 1,
          note: 'launch 进程单独成组（setpgid），这样 T4 时可以用 killpg 一次杀掉 ros2 launch 连同它派生的所有子节点。',
          focus: ['T2_dut'], runnerStage: 'dut', pubOn: !isOff, dutOn: true, subOn: false, judgeIdx: isOff ? 0 : -1,
          shellKey: 't2'
        }]
      },
      {
        id: 'T3', chip: 'T3 订阅与观察',
        banner: isOff ? 'T3 [无订阅者]: watch(launch) 等待一次性离线进程退出 + 采样整机指标' : 'T3: spawn(qa_cv) → watch() 每 200ms tail qa_cv.log 并采样 CPU/Mem/Disk/Temp',
        cLines: isOff ? [
          '/* CaseRunner.cpp:440-480 (has_sub_ == false) */',
          'Child& watcher = has_sub_ ? subscriber : launch;',
          'while (!watcher.done && now < deadline) { sampleSystem(peak_); sleep(200ms); }'
        ] : [
          '/* CaseRunner.cpp:440-480 & qa_cv.cpp:284 */',
          'spawn(subscriber, sub_cmd_, work_dir_ + "/subscriber.log");',
          '// qa_cv 订阅 /image_cv_out，只记录帧信息，观测窗满写出 QA_MEASURE_BEGIN/END',
          'watch(subscriber, launch); // 实时 tail qa_cv.log + 采 /proc/stat & thermal_zone'
        ],
        beats: [{
          label: isOff ? 'b0 等离线进程结束' : 'b0 qa_cv 观测窗 + 采样', hl: 2,
          note: isOff ? '无订阅者时 watch 等 launch 自己退出后检查 artifact。' : '核心解耦点：qa_cv 只统计帧数/首帧时延/间隔/checksum 并写 log，不写死任何 PASS/FAIL 逻辑！',
          focus: ['T3_sub'], runnerStage: 'watch', pubOn: !isOff, dutOn: true, subOn: !isOff, judgeIdx: 1,
          shellKey: 't3'
        }]
      },
      {
        id: 'T4', chip: 'T4 逆序关停&判定',
        banner: `T4: 严格逆序 stopChild(Sub → Launch → Pub) → 解析 QA_MEASURE/artifact → 比对 expect_result=${isNeg ? 'FAIL' : 'PASS'}`,
        cLines: [
          '/* CaseRunner.cpp:601-657 */',
          'stopChild(subscriber, 5); stopChild(launch, 5); stopChild(publisher, 5); // 逆序 killpg!',
          'has_measure_ = has_sub_ && readMeasurements(measure_);',
          'rows = has_sub_ ? judgeMessages(measure_, criterion, peak_) : judgeSystem(peak_);',
          'const bool expect_ok = (actual == expect_result_); // 负例 FAIL==FAIL → 总结果 PASS!'
        ],
        beats: [{
          label: 'b0 逆序清理 & 写 result.json', hl: 4,
          note: '若某步被 killpg SIGTERM 5s 内不退则强杀 SIGKILL；随后比对实际结果与 expect_result，返回 0(符合预期)/1(不符)/2(环境问题)。',
          focus: ['T4_judge'], runnerStage: 'done', pubOn: false, dutOn: false, subOn: false, judgeIdx: 3,
          shellKey: 't4'
        }]
      }
    ];
  }

  function buildTab1Shell(key) {
    const isOff = t1Variant === 'offline';
    const isNeg = t1Variant === 'neg';
    if (key === 't0') {
      return {
        devTree: [{ t: '<work_dir>/ (已创建)', tag: 'add' }, { t: '+ params.yaml ({work_dir}展开)', tag: 'add' }, { t: '- dump/ (cleanArtifact 已清空)', tag: 'del' }],
        sysTree: [{ t: 'ROS2 进程组 (尚无)', tag: 'dim' }, { t: '  pub: 未起 | launch: 未起 | sub: 未起', tag: 'dim' }],
        procTree: [{ t: '输出与报告', tag: 'dim' }, { t: '  qa_cv.log / result.json 尚未生成', tag: 'dim' }]
      };
    }
    if (key === 't1') {
      return {
        devTree: [{ t: '<work_dir>/publisher.log', tag: isOff ? 'dim' : 'add' }, { t: isOff ? '  (离线用例无发布者)' : '+ qa_cv_pub [pgid=101] 已运行', tag: isOff ? 'dim' : 'add' }],
        sysTree: [{ t: 'DDS Topics', tag: '' }, { t: isOff ? '  (无话题)' : '+ /image_raw (Publisher=1, Sub=0)', tag: isOff ? 'dim' : 'add' }],
        procTree: [{ t: '采样状态', tag: 'dim' }, { t: '  等待 T2 ros2 launch...', tag: 'dim' }]
      };
    }
    if (key === 't2') {
      return {
        devTree: [{ t: '<work_dir>/launch.log', tag: 'add' }, { t: '+ ros2 launch [pgid=102] 已就绪', tag: 'add' }],
        sysTree: [{ t: 'DDS Topics', tag: '' }, { t: isOff ? '+ 产物目录 dump/out_0.jpg' : '+ /image_cv_out (topsbot_cv 发布中)', tag: 'add' }],
        procTree: [{ t: 'SystemPeak (尚未采样)', tag: 'dim' }, { t: '  等待 T3 进入 watch() 周期采样', tag: 'dim' }]
      };
    }
    if (key === 't3') {
      return {
        devTree: [{ t: isOff ? 'dump/out_0.jpg (artifact 存在)' : '<work_dir>/qa_cv.log (实时 tail 中)', tag: 'add' }, { t: isOff ? '+ size >= 1024 bytes' : (isNeg ? '~ messages_total=0 (空输入/无输入)' : '+ msg #1..#101 960x540 nv12'), tag: isNeg ? 'mod' : 'add' }],
        sysTree: [{ t: 'SystemPeak 整机采样', tag: 'mod' }, { t: '~ CPU: 34.2%  Mem: 28.5%  Temp: 48.1 C', tag: 'mod' }],
        procTree: [{ t: 'QA_MEASURE 协议块', tag: 'add' }, { t: isOff ? '  (离线用例无 QA_MEASURE)' : '+ ===== QA_MEASURE_BEGIN/END =====', tag: 'add' }]
      };
    }
    return {
      devTree: [{ t: '进程组清理 (Sub → Launch → Pub)', tag: 'del' }, { t: '- 全部测试进程已 killpg 回收', tag: 'del' }],
      sysTree: [{ t: 'Checks 判定', tag: isNeg ? 'mod' : 'add' }, { t: isNeg ? '~ actual=FAIL == expect(FAIL) → PASS!' : '+ content/count/first/interval 全 PASS', tag: isNeg ? 'add' : 'add' }],
      procTree: [{ t: '<work_dir>/result.json', tag: 'add' }, { t: '+ exit_code=0 (用例符合预期)', tag: 'add' }]
    };
  }

  function buildTab1Scene() {
    const PREFABS = window.CodeExplainer3DPrefabs;
    const steps = getTab1Steps();
    const step = steps[t1StepIdx] || steps[0];
    const beat = (step.beats && step.beats[t1BeatIdx]) || step.beats[0];

    // 1. Zone 1 (Left x=-16.8): Standardized Depth-Indented ChronoCallTree3D (T0..T4)
    const callSteps = [
      { id: 'T0_setup', depth: 0, text: 'T0: buildCommands + cleanArtifact', desc: 'CaseRunner::run() 初始化命令参数与 {work_dir}' },
      { id: 'T1_pub',   depth: 1, text: 'T1: spawn(qa_cv_pub)',              desc: '在独立进程组启动输入发布者 (setpgid)' },
      { id: 'T2_dut',   depth: 1, text: 'T2: ros2 launch DUT',               desc: '在独立进程组拉起被测 ROS2 节点 (topsbot_cv)' },
      { id: 'T3_sub',   depth: 1, text: 'T3: spawn(qa_cv) + SystemPeak',     desc: '启动通用订阅端并并行采样整机 /proc 指标' },
      { id: 'T4_judge', depth: 0, text: 'T4: 逆序 stopChild + judge()',      desc: '按 Sub → Launch → Pub 逆序回收并输出 result.json' }
    ];
    const focusSet = new Set(beat.focus || []);
    const treeSteps = callSteps.map((cs, idx) => {
      const lit = focusSet.has(cs.id);
      const done = idx < t1StepIdx;
      return {
        nodeId: 't1_' + cs.id,
        lbl: cs.text,
        depth: cs.depth,
        isActive: lit,
        isDone: done,
        col: lit ? 0xf59e0b : (done ? 0x10b981 : 0x38bdf8),
        meta: {
          title: cs.text,
          loc: 'CaseRunner.cpp:494-657',
          desc: cs.desc,
          _onClick: () => setTab1Step(idx)
        },
        onClick: () => setTab1Step(idx)
      };
    });
    PREFABS.buildCanonicalChronoCallTree3D(mainGroup, {
      trunkX: -20.8,
      headerLabel: 'ChronoCallTree3D\nCaseRunner 因果轴',
      hdrDx: 2.2,
      hdrY: 8.2,
      yTop: 5.6,
      yBot: -5.6,
      minSpan: 6.0,
      minTrunkH: 12.2,
      steps: treeSteps,
      arcs: [
        { from: 0, to: 1, kind: 'dispatch', isLit: focusSet.has('T1_pub') },
        { from: 0, to: 2, kind: 'dispatch', isLit: focusSet.has('T2_dut') },
        { from: 0, to: 3, kind: 'dispatch', isLit: focusSet.has('T3_sub') }
      ]
    }, addLabel);

    // 2. Zone 2 (Center-Left): Dual-Repo Architecture Blocks (components vs topsbot_cc)
    const runnerBox = makeEdgesBox(6.8, 3.2, 0.75, 0x0c4a6e, 0x38bdf8, 0.94, 0.38);
    runnerBox.position.set(-4.0, 4.5, 0);
    mainGroup.add(runnerBox);
    addLabel(runnerBox, 'components@feat-ros2\nRos2Plugin + CaseRunner\n[纯POSIX fork/proc · 不链rclcpp!]', 't4-cell active-field', {
      title: 'components 运行引擎层', structId: 'CaseRunner', loc: 'components/test_cases/ros2/CaseRunner.cpp',
      desc: '只管拼命令行、fork+setpgid 启停进程组、采样整机 /proc 指标并读取 QA_MEASURE 判定。'
    }, { nodeId: 'comp_runner_box' });

    const pubBox = makeEdgesBox(4.4, 2.2, 0.65, beat.pubOn ? 0x065f46 : 0x0f172a, beat.pubOn ? 0x34d399 : 0x334155, 0.92, beat.pubOn ? 0.52 : 0.2);
    pubBox.position.set(-6.6, 0.4, 0);
    mainGroup.add(pubBox);
    if (beat.pubOn) pulseTargets.push(pubBox);
    addLabel(pubBox, beat.pubOn ? 'qa_cv_pub (运行中)\n发 /image_raw' : 'qa_cv_pub (待起/已停)\njpg回放或空帧', 't4-cell ' + (beat.pubOn ? 'done-field' : 'dim-field'), {
      title: 'qa_cv_pub 发布节点', structId: 'QaCvPubNode', loc: 'topsbot_cc/.../qa_cv_pub.cpp',
      desc: 'topsbot_cc 测试包提供：读目录 jpg 或发 0x0 空帧。'
    });

    const dutBox = makeEdgesBox(4.8, 2.4, 0.75, beat.dutOn ? 0x1e3a8a : 0x0f172a, beat.dutOn ? 0x60a5fa : 0x334155, 0.94, beat.dutOn ? 0.55 : 0.2);
    dutBox.position.set(-0.4, -1.8, 0.15);
    mainGroup.add(dutBox);
    if (beat.dutOn) pulseTargets.push(dutBox);
    addLabel(dutBox, beat.dutOn ? 'DUT: topsbot_cv ★\n(ros2 launch 运行中)' : 'DUT 被测节点\n(image_proc / file_cli)', 't4-cell ' + (beat.dutOn ? 'active-field' : 'dim-field'), {
      title: '被测 ROS2 节点 (topsbot_cv 等)', structId: 'CaseJsonSpec', loc: '/opt/tbros/humble/share/topsbot_cv/',
      desc: '通过 ros2 launch 启动，使用独立 pgid 进程组，支持 params_file 注入。'
    });

    const subBox = makeEdgesBox(4.8, 2.2, 0.65, beat.subOn ? 0x065f46 : 0x0f172a, beat.subOn ? 0x34d399 : 0x334155, 0.92, beat.subOn ? 0.55 : 0.2);
    subBox.position.set(5.4, 0.4, 0);
    mainGroup.add(subBox);
    if (beat.subOn) pulseTargets.push(subBox);
    addLabel(subBox, beat.subOn ? 'qa_cv (测量中)\n写 QA_MEASURE_BEGIN/END' : 'qa_cv 订阅节点\n(只记录不判定)', 't4-cell ' + (beat.subOn ? 'done-field' : 'dim-field'), {
      title: 'qa_cv 通用测试订阅者', structId: 'QaCvNode', loc: 'topsbot_cc/.../qa_cv.cpp:162',
      desc: '仅统计 messages_total/empty/first_message_ms/avg_interval_ms/checksum，绝不硬编码判定。'
    });

    if (beat.pubOn && beat.dutOn) makeArchedPipe(pubBox, dutBox, 0x10b981, 0.055, 1.2);
    if (beat.dutOn && beat.subOn) makeArchedPipe(dutBox, subBox, 0x38bdf8, 0.06, 1.2);
    makeArchedPipe(runnerBox, dutBox, 0xa78bfa, 0.04, -0.8);

    // 3. Zone 3 (Right): XArrayDispatchRack3D -> 判定槽位矩阵 (cleanly clear right of subBox)
    PREFABS.buildMatureXArrayRack3D(mainGroup, {
      cx: 12.0, cy: 1.5, scale: 0.76,
      state: {
        slots: 4, litIdx: beat.judgeIdx,
        hdrText: 'CaseRunner 判定槽位 (QA_MEASURE + Artifact)',
        title: 'CaseRunner::judgeMessages() & checkArtifact()',
        desc: '依次检查 content(非空/宽高/编码)、min_messages、first_msg_time、avg_msg_interval 与整机 SystemPeak，最后比对 expect_result。',
        loc: 'CaseRunner.cpp:622-710',
        labels: ['0:content非空', '1:count+首帧', '2:avg_interval', '3:expect比对']
      }
    }, (m, t, c, mt, o) => addLabel(m, t, c, mt, o));

    // 4. Zone 4 (Bottom-Center): tps-test data & artifact note
    const dataBox = makeEdgesBox(8.6, 1.5, 0.45, 0x0f172a, 0x475569, 0.9, 0.22);
    dataBox.position.set(1.6, -5.5, 0);
    mainGroup.add(dataBox);
    addLabel(dataBox, 'tps-test 数据仓 (jpg/视频/.sdf/.nb)\n⇄ ${work_dir}/result.json + dump/out_0.jpg', 't4-cell', {
      title: '数据与产物路径约定', loc: 'components/test_cases/ros2/README.md:54',
      desc: '用例 JSON 内相对路径统一相对 --case-dir 解析；仅 YAML 内部支持 {work_dir} 占位符展开。'
    });

    renderLiveShell('#tab1-shell-card', buildTab1Shell(beat.shellKey), step.id);
    renderTimelineOverlay(steps, t1StepIdx, t1BeatIdx, 'CaseRunner.cpp', step.id);
    renderTab1Controls(steps);
    applySafeShellCamera(1, step.cLines.length);
  }

  // =========================================================================
  // TAB 2: 怎么测 & ROS2 订阅 / QoS 设计
  // =========================================================================
  function getTab2Steps() {
    if (t2Mode === 'decouple') {
      return [
        {
          id: 'CMP0', chip: '对比① 节点职责', banner: 'Without vs With: 为什么把“测量节点 (qa_cv)”与“判定引擎 (CaseRunner)”拆开？',
          cLines: [
            '// Without 解耦: 测试节点既要订阅又要硬编码阈值判定，且 components 必须链接 rclcpp',
            '// With 解耦 (当前架构):',
            '//   1) qa_cv.cpp 只订阅 & 写 QA_MEASURE_BEGIN/END JSON，零判定逻辑',
            '//   2) CaseRunner.cpp 只 fork + 读 JSON + 对照 case.json criterion 判定 PASS/FAIL'
          ],
          beats: [{ label: 'b0 双层解耦优势', hl: 2, note: '同一份 qa_cv 二进制可被任意 json/yaml 驱动（正例、负例、不同分辨率/频率），且 components 不依赖 ROS2 库。' }]
        },
        {
          id: 'CMP1', chip: '对比② 负例怎么测', banner: '正例 PASS vs 负例 FAIL 统一收口：expect_result 机制',
          cLines: [
            '// cv_no_input.json / cv_empty_input.json:',
            '"case": { "name": "cv_empty_input", "expect_result": "FAIL" }',
            '// qa_cv 从建订阅(t_window_start_)起计时，10s 无有效帧则输出 messages_total=0',
            'const bool expect_ok = (actual == expect_result_); // FAIL == FAIL → 回归退出码 0!'
          ],
          beats: [{ label: 'b0 负例闭环验证', hl: 3, note: '观察窗口从建订阅起算（而非首帧到达），保证无发布者或发空帧时不会死等，并精准钉住故障预期。' }]
        }
      ];
    }
    if (t2Mode === 'qos') {
      return [
        {
          id: 'QOS0', chip: 'QoS① 参数设计', banner: 'ROS2 订阅者如何参数化设计？qa_cv 已支持 depth / reliability / durability',
          cLines: [
            '/* topsbot_cc/.../qa_cv/src/qa_cv.cpp:173-189 */',
            'rclcpp::QoS qos(rclcpp::KeepLast(depth > 0 ? depth : 1));',
            'if (reliability == "best_effort") qos.best_effort(); else qos.reliable();',
            'if (durability == "transient_local") qos.transient_local(); else qos.durability_volatile();',
            '// 待扩展: CaseRunner.cpp 需把 case.json 里的 qos_* + deadline/lifespan/liveliness/partition 透传进来'
          ],
          beats: [{ label: 'b0 订阅端 QoS 构造', hl: 1, note: '节点测试需求要求验证 14 项 DDS QoS（缓存重传、历史消息、KeepAll、Lifespan、Liveliness、Partition），不能改动发布者 QoS。' }]
        },
        {
          id: 'QOS1', chip: 'QoS② 兼容矩阵', banner: 'Humble QoS 匹配规则：/tbmem_img (BEST_EFFORT) vs /detections (RELIABLE)',
          cLines: [
            '// 规则: 发布端提供 >= 订阅端要求 才能匹配成功！',
            '// 1) /tbmem_img: 相机 SensorDataQoS(BEST_EFFORT) + RELIABLE 订阅 → ❌ 不兼容 (SYS-FAULT-04 无帧!)',
            '// 2) /detections: YOLO QoS(10, RELIABLE) + BEST_EFFORT 订阅 → ✅ Humble 可匹配收到!',
            '// 3) /image_raw: 相机 QoS(100, RELIABLE) + YOLO SensorDataQoS(BEST_EFFORT) → ✅ 可通 (SYS-PERF-03)'
          ],
          beats: [{ label: 'b0 发布/订阅兼容性', hl: 2, note: '这是测试文档 §6 特别强调的易错点：不要看到 BEST_EFFORT 订阅 /detections 能通就误判 YOLO-03 失败！' }]
        }
      ];
    }
    return [
      {
        id: 'ZC0', chip: '零拷贝① SHM vs DMA', banner: 'Fast DDS SHM (phys_addr=0) vs DMA-BUF (phys_addr!=0) vs Cyclone DDS',
        cLines: [
          '// 零拷贝前置环境 (zc_env.launch.py):',
          '//   Fast DDS SHM (默认): RMW_FASTRTPS_USE_QOS_FROM_XML',
          '//   Cyclone DDS SHM (USBCAM-08): RMW_IMPLEMENTATION=rmw_cyclonedds_cpp + CYCLONEDDS_URI + iox-roudi',
          '// 若未配对 zc_env 且 zero_copy:=true → check_zero_copy_env 报错 (SYS-FAULT-06)!'
        ],
        beats: [{ label: 'b0 零拷贝环境校验', hl: 1, note: 'V0.6 SOP USBCAM-01/02/08 验证了 SHM(phys_addr=0) 与 DMABUF(phys_addr!=0) 及 Cyclone iox-roudi 代表用例。' }]
      },
      {
        id: 'ZC1', chip: '零拷贝② 扩展多消息', banner: '下一步测试订阅器扩展：除 sensor_msgs/Image 外还需订阅 5 类 Topsbot 消息',
        cLines: [
          '// 当前 qa_cv 仅订阅 sensor_msgs::msg::Image (普通拷贝路径)',
          '// 后续需按模板/多消息探针扩展订阅:',
          '//   tb_img_msgs (480p/540p/1080p 零拷贝) | tb_det_msgs (/detections)',
          '//   tb_cls_msgs (/classifications) | tb_seg_msgs (/segmentation) | tb_ocr_msgs (/ocr)'
        ],
        beats: [{ label: 'b0 多消息类型探针', hl: 2, note: '特别注意 YOLO setup_subscriptions() 不认 auto，需显式指定 tb_img_profile 匹配发布者分辨率类型！' }]
      }
    ];
  }

  function buildTab2Scene() {
    const PREFABS = window.CodeExplainer3DPrefabs;
    const steps = getTab2Steps();
    const step = steps[t2StepIdx] || steps[0];
    const beat = (step.beats && step.beats[t2BeatIdx]) || step.beats[0];

    if (t2Mode === 'decouple') {
      // Left: Without Separation
      const wOut = makeEdgesBox(9.2, 8.8, 0.4, 0x2d0a16, 0xf43f5e, 0.88, 0.25);
      wOut.position.set(-7.6, 0.8, -0.3);
      mainGroup.add(wOut);
      addLabel(wOut, 'Without 双层解耦（痛点）', 't4-layer-tag del-field', { title: '耦合方案缺点', desc: '测试工具直接链接 ROS2 库，Buildroot 交叉编译耦合重，换用例就改 C++ 代码。' }, { anchorCfg: { ax: 0, ay: 4.4, az: 0, attach: 'bottom' }, dy: -4 });

      const wA = makeEdgesBox(7.4, 1.8, 0.5, 0x4c0519, 0xf43f5e, 0.94, 0.4);
      wA.position.set(-7.6, 2.5, 0.15);
      mainGroup.add(wA);
      addLabel(wA, 'qa_cases 强行链接 librclcpp.so\n交叉编译依赖整个 ROS2 sysroot', 't4-cell del-field', { title: 'Makefile.am:315 历史遗留', desc: 'check-sysroot:315 仍残存检查 lib(rclcpp|rcl).so 的脚本待移除。' });

      const wB = makeEdgesBox(7.4, 1.8, 0.5, 0x4c0519, 0xf43f5e, 0.94, 0.4);
      wB.position.set(-7.6, -0.6, 0.15);
      mainGroup.add(wB);
      addLabel(wB, '订阅节点内硬编码断言阈值\n换参数/负例需重编 ROS2 包', 't4-cell del-field', { title: '不可复用', desc: '无法用同一二进制同时跑 PASS 正例与 FAIL 负例。' });
      makeArchedPipe(wA, wB, 0xf43f5e, 0.045, 0.6);

      // Right: With Separation
      const wIn = makeEdgesBox(10.0, 8.8, 0.4, 0x052e22, 0x10b981, 0.88, 0.25);
      wIn.position.set(5.4, 0.8, -0.3);
      mainGroup.add(wIn);
      addLabel(wIn, 'With 双仓解耦（现行设计）★', 't4-layer-tag vfs-tag', { title: '双仓解耦方案', desc: 'components 纯进程引擎 + topsbot_cc 纯测量节点 + case.json 数据驱动。' }, { anchorCfg: { ax: 0, ay: 4.4, az: 0, attach: 'bottom' }, dy: -4 });

      const gA = makeEdgesBox(8.2, 1.7, 0.5, 0x064e3b, 0x34d399, 0.95, 0.45);
      gA.position.set(5.4, 2.6, 0.15);
      mainGroup.add(gA);
      addLabel(gA, 'components: CaseRunner (零 rclcpp)\n只 fork 节点 + 采整机 + 读 JSON 判定', 't4-cell done-field', { title: 'CaseRunner', structId: 'CaseRunner', loc: 'components/test_cases/ros2/CaseRunner.cpp' });

      const gB = makeEdgesBox(8.2, 1.7, 0.5, 0x0c4a6e, 0x38bdf8, 0.95, 0.45);
      gB.position.set(5.4, 0.2, 0.15);
      mainGroup.add(gB);
      addLabel(gB, 'topsbot_cc: qa_cv (只记录 QA_MEASURE)\n不写死阈值 · 窗口从建订阅起算', 't4-cell active-field', { title: 'qa_cv', structId: 'QaCvNode', loc: 'topsbot_cc/.../qa_cv.cpp' });

      const gC = makeEdgesBox(8.2, 1.5, 0.5, 0x3b0764, 0xa78bfa, 0.95, 0.45);
      gC.position.set(5.4, -2.1, 0.15);
      mainGroup.add(gC);
      addLabel(gC, 'case.json + expect_result: PASS | FAIL\n正负例同一套引擎闭环回归', 't4-cell', { title: 'case.json 契约', structId: 'CaseJsonSpec' });
      makeArchedPipe(gA, gB, 0x10b981, 0.05, 0.8);
      makeArchedPipe(gB, gC, 0x38bdf8, 0.05, 0.8);
    } else if (t2Mode === 'qos') {
      // Publisher -> DDS QoS Rack -> 1:N Subscribers
      const pub = makeEdgesBox(5.4, 3.0, 0.7, 0x0c4a6e, 0x38bdf8, 0.95, 0.45);
      pub.position.set(-10.2, 1.2, 0);
      mainGroup.add(pub);
      addLabel(pub, '被测发布者 (固定 QoS)\n• usb_cam: BEST_EFFORT, KeepLast(5)\n• yolo: /detections RELIABLE(10)', 't4-cell active-field', {
        title: '被测节点固定 QoS', structId: 'RosQosProfile', desc: '测试规范 §3：发布者 QoS 不在运行时修改，靠测试订阅端调整策略验证 14 项 QoS 用例。'
      });

      PREFABS.buildMatureXArrayRack3D(mainGroup, {
        cx: -1.4, cy: 1.4, scale: 0.96,
        state: {
          slots: 4, litIdx: t2StepIdx === 1 ? 1 : 0,
          hdrText: 'ROS2 DDS QoS 匹配检查门 (14项测试用例核心)',
          title: 'DDS QoS 匹配策略矩阵',
          desc: 'Reliability(BestEffort/Reliable) · Durability(Volatile/TransientLocal) · History(KeepLast/KeepAll) · Lifespan · Liveliness · Partition',
          loc: 'Topsbot测试方案 §3.4 & §6',
          labels: ['0:Reliability匹配', '1:Durability缓存', '2:Deadline/Alive', '3:Partition隔离']
        }
      }, (m, t, c, mt, o) => addLabel(m, t, c, mt, o));

      const subs = [
        { y: 4.0, t: 'Sub#1 (BEST_EFFORT)\n兼容 /tbmem_img & /detections ★', c: 'done-field', ok: true },
        { y: 1.2, t: 'Sub#2 (RELIABLE)\n订 /tbmem_img → ❌ 不兼容无帧!', c: 'del-field', ok: false },
        { y: -1.6, t: 'Sub#3..N (1:N 并发/动态增减)\nPartition 交集 + Liveliness 监听', c: 'active-field', ok: true }
      ];
      subs.forEach(s => {
        const sb = makeEdgesBox(6.2, 1.8, 0.6, s.ok ? 0x064e3b : 0x4c0519, s.ok ? 0x34d399 : 0xf43f5e, 0.94, 0.45);
        sb.position.set(8.2, s.y, 0.15);
        mainGroup.add(sb);
        addLabel(sb, s.t, 't4-cell ' + s.c, { title: s.t, structId: 'QaCvNode', desc: 'qa_cv.cpp 已支持 qos_depth / qos_reliability / qos_durability 参数化构造。' });
        makeArchedPipe(pub, sb, s.ok ? 0x10b981 : 0xf43f5e, 0.048, 1.1);
      });
    } else {
      // Zero-Copy vs Sensor + Multi-msg extension
      const modes = [
        { y: 3.8, t: '路径A: Fast DDS SHM 零拷贝 (/tbmem_img)\nRMW_FASTRTPS_USE_QOS_FROM_XML · phys_addr=0', col: 0x065f46, edge: 0x34d399 },
        { y: 0.8, t: '路径B: DMABUF / Cyclone SHM (USBCAM-02/08)\nphys_addr!=0 或 rmw_cyclonedds_cpp + iox-roudi', col: 0x0c4a6e, edge: 0x38bdf8 },
        { y: -2.2, t: '路径C: 普通 sensor_msgs/Image (/image_raw)\nRELIABLE(100) → 无需 zc_env · 供通用回归', col: 0x3b0764, edge: 0xa78bfa }
      ];
      const hub = makeEdgesBox(5.8, 6.2, 0.75, 0x0f172a, 0x38bdf8, 0.94, 0.35);
      hub.position.set(7.6, 0.8, 0.15);
      mainGroup.add(hub);
      addLabel(hub, '下一步扩展: 多消息探针矩阵\n• tb_img_msgs (480p/540p/1080p)\n• tb_det_msgs (/detections)\n• tb_cls / seg / ocr / audio / Point32', 't4-cell active-field', {
        title: '多消息类型测试订阅器规划', structId: 'SensorImageMsg', desc: '当前 qa_cv 仅支持 Image；为自动化 V0.6 47条 SOP 与 SYS-*，需支持 tb_img/det/cls/seg/ocr 等消息订阅测量。'
      });
      modes.forEach(m => {
        const b = makeEdgesBox(8.6, 1.9, 0.6, m.col, m.edge, 0.94, 0.42);
        b.position.set(-5.8, m.y, 0.1);
        mainGroup.add(b);
        addLabel(b, m.t, 't4-cell', { title: m.t, structId: 'SensorImageMsg' });
        makeArchedPipe(b, hub, m.edge, 0.052, 0.9);
      });
    }

    renderTimelineOverlay(steps, t2StepIdx, t2BeatIdx, t2Mode === 'qos' ? 'qa_cv.cpp' : 'CaseRunner.cpp', step.id);
    renderTab2Controls(steps);
    applySafeShellCamera(2, step.cLines.length);
  }

  // =========================================================================
  // TAB 3: 1:N 动态订阅拓扑 (LinkedList1DStrip3D) + V0.6 47+22 测试需求全景
  // =========================================================================
  function buildTab3Scene() {
    const PREFABS = window.CodeExplainer3DPrefabs;
    const ban = document.getElementById('t14-seq-banner');
    if (ban) ban.textContent = `Tab 3 · 1:N 多订阅拓扑 (${t3Queue.length} 订阅者) ↔ 节点/仿真/真机V0.6 测试需求全景 [${t3Tier}]`;

    // 1. Canonical LinkedList1DStrip3D for 1:N / N:1 Subscribers!
    PREFABS.buildMatureLinkedList1D3D(mainGroup, {
      cx: -9.6, cy: 5.2, scale: 0.68,
      state: { listName: 'Topic /tbmem_img 并发订阅链 (1:N)', nodes: t3Queue, litIdx: t3LitIdx, kref: t3Kref }
    }, (m, t, c, mt, o) => addLabel(m, t, c, mt, o));

    // 2. Lower-Left: 1:N & N:1 Topology Contrast Boxes (stacked cleanly to stay well clear of right column)
    const topoA = makeEdgesBox(6.8, 2.5, 0.7, 0x064e3b, 0x34d399, 0.95, 0.42);
    topoA.position.set(-9.6, -2.0, 0.15);
    mainGroup.add(topoA);
    addLabel(topoA, '1:N 广播 / 多模型复用\nSYS-E2E-01: YOLO + MobileNet\nSYS-PERF-05: +1 / +4 并发订阅', 't4-cell done-field', {
      title: '1:N 拓扑需求', desc: '测试架构不能写死 1:1；CaseRunner 需支持 subscribers[] 数组同时拉起多个测量订阅者。'
    });

    const topoB = makeEdgesBox(6.8, 2.5, 0.7, 0x1e1b4b, 0xa78bfa, 0.95, 0.42);
    topoB.position.set(-9.6, -5.8, 0.15);
    mainGroup.add(topoB);
    addLabel(topoB, 'N:1 多路融合 / 10轮反复启停\nSYS-STAB-04: 查 /dev/video*\n与 8000/8080/9090 端口释放', 't4-cell', {
      title: 'N:1 与反复启停', desc: '支持多路感知输入融合（publishers[]）以及多轮循环启停后的设备/端口清理校验。'
    });

    // 3. Right: 5 Test Tiers & V0.6 Gate Matrix
    const tierBack = makeEdgesBox(10.6, 12.6, 0.3, 0x0b1526, 0x38bdf8, 0.90, 0.22);
    tierBack.position.set(4.8, 0.2, -0.35);
    mainGroup.add(tierBack);
    addLabel(tierBack, '测试需求全景 (主方案 + V0.6 SOP)', 't4-layer-tag chrono-tag', {
      title: '全量测试需求分级', desc: '点击右侧任一层查看详细清单；纯 SDK (OpenCV RVV/Eigen/OpenBLAS) 与 Firmware 不在此框架内。'
    }, { anchorCfg: { ax: 0, ay: 6.3, az: 0, attach: 'bottom' }, dy: -4 });

    const tiers = [
      { id: 'NODE', y: 4.5, lbl: '1. 节点测试 (Unit/DDS)\nQoS 14项 · CV · WebViz · 2D/3D相机/IMU/麦', col: 0x0284c7 },
      { id: 'SIM',  y: 2.3, lbl: '2. 仿真集成 (ros2 bag + Gazebo)\nmcap+zstd 回放 · gz sim headless (.sdf)', col: 0x0ea5e9 },
      { id: 'SOP47',y: 0.1, lbl: '3. V0.6 场景 SOP (47条: 46 PASS/1 FAIL)\nUSBCAM(8)·YOLO(12)·PPOCR(FAIL)', col: 0x059669 },
      { id: 'SYS',  y: -2.1,lbl: '4. 真机系统补充 SYS-* (22条)\nE2E(5) · PERF(6) · STAB(4) · FAULT(7)', col: 0x7c3aed },
      { id: 'GATE', y: -4.3,lbl: '5. 三级发版门禁\n冒烟(2)·发版(6)·RMW/相机/NPU(+5)', col: 0xd97706 }
    ];
    let prevT = null;
    tiers.forEach(tr => {
      const lit = t3Tier === tr.id;
      const box = makeEdgesBox(9.2, 1.48, 0.6, lit ? tr.col : 0x0f172a, lit ? 0xfbbf24 : tr.col, 0.94, lit ? 0.6 : 0.25);
      box.position.set(4.8, tr.y, 0.15);
      mainGroup.add(box);
      if (lit) pulseTargets.push(box);
      if (prevT) makeArchedPipe(prevT, box, 0x38bdf8, 0.04, 0.4);
      prevT = box;
      addLabel(box, (lit ? '▶ ' : '') + tr.lbl, 't4-cell ' + (lit ? 'active-field' : 'dim-field'), {
        title: tr.lbl, desc: '点击切换到该需求层级，右侧实时状态台同步显示详细用例条目！',
        _onClick: () => setTab3Tier(tr.id)
      });
    });

    const tierShells = {
      NODE: {
        devTree: [{ t: 'DDS QoS (14项)', tag: 'add' }, { t: '+ BestEffort/Reliable/TransientLocal/KeepAll', tag: 'add' }, { t: '+ Lifespan/Liveliness/Partition/1:N/N:1', tag: 'add' }],
        sysTree: [{ t: '节点能力覆盖', tag: 'mod' }, { t: '~ 2D/3D相机热插拔 · CV 4种算子+非法丢弃', tag: 'mod' }],
        procTree: [{ t: '空白待确认项', tag: 'warn' }, { t: '- Mic / IMU / Ai_infer 表待补；跨机DDS待定', tag: 'warn' }]
      },
      SIM: {
        devTree: [{ t: 'ros2 bag (mcap + zstd/lz4)', tag: 'add' }, { t: '+ --clock --loop --wait-for-all-acked', tag: 'add' }],
        sysTree: [{ t: 'Gazebo SIL/HIL (.sdf)', tag: 'mod' }, { t: '~ gz sim -s -r --headless-rendering', tag: 'mod' }],
        procTree: [{ t: '替换原则', tag: '' }, { t: '  只替感知与执行物理节点；决策/规划跑真码', tag: '' }]
      },
      SOP47: {
        devTree: [{ t: 'V0.6 47条 SOP (46 PASS)', tag: 'add' }, { t: '+ USBCAM-01~08 (08为Cyclone)', tag: 'add' }, { t: '+ YOLO-01~12 · SEGFORMER(540p) · CENTERPOINT', tag: 'add' }],
        sysTree: [{ t: 'V0.6 唯一 FAIL 项', tag: 'warn' }, { t: '! PPOCR-01: /ocr 3.710Hz < 5Hz (BUG-010)', tag: 'warn' }],
        procTree: [{ t: '已下线/取消项', tag: 'dim' }, { t: '  VDEC-01/02 已删；POSE-01/02 已取消', tag: 'dim' }]
      },
      SYS: {
        devTree: [{ t: 'SYS-E2E-01~05 & SYS-PERF-01~06', tag: 'add' }, { t: '+ 双模型同订 · 不成对负例 · P50/P95时延', tag: 'add' }],
        sysTree: [{ t: 'SYS-STAB-01~04 (长稳≥4h)', tag: 'mod' }, { t: '~ 15min短稳 · ≥4h RSS · 10轮端口释放', tag: 'mod' }],
        procTree: [{ t: 'SYS-FAULT-01~07 (故障注入)', tag: 'warn' }, { t: '! 无发布/假设备/拔插/QoS失配/杀进程/缺nb', tag: 'warn' }]
      },
      GATE: {
        devTree: [{ t: '冒烟门禁 (2条)', tag: 'add' }, { t: '+ YOLO-03 + SYS-FAULT-01', tag: 'add' }],
        sysTree: [{ t: '发版门禁 (6条)', tag: 'mod' }, { t: '~ YOLO-03/02/USBCAM-06 + PERF-01/STAB-01/FAULT-03', tag: 'mod' }],
        procTree: [{ t: '改 RMW/相机/NPU (+5条)', tag: 'add' }, { t: '+ USBCAM-01/08 + E2E-02/PERF-03/STAB-04', tag: 'add' }]
      }
    };
    renderLiveShell('#tab3-shell-card', tierShells[t3Tier] || tierShells.SYS, t3Tier);
    applySafeShellCamera(3, 0);
  }

  // =========================================================================
  // TAB 4: 真实话题树 · hz 门禁 · Bug/缺口/ROS2 排雷树
  // =========================================================================
  function buildTab4Scene() {
    const PREFABS = window.CodeExplainer3DPrefabs;
    const ban = document.getElementById('t14-seq-banner');
    if (ban) ban.textContent = `Tab 4 · V0.6 实测话题设备树 + hz 采样门禁 (Step ${t4GateStep}) + 排雷/Bug 归因树 [${t4Mode}]`;

    // 1. DevtmpfsWoodTree3D for board devices & topics
    PREFABS.buildMatureDevtmpfsWoodTree3D(mainGroup, {
      cx: -10.8, cy: 5.8, scale: 0.84,
      state: { stage: 'bud', dirLabel: '/dev/video0 + /dev/vipcore ★', budLabel: '/tbmem_img (SHM/DMA)\n/detections /ocr /seg' }
    }, (m, t, c, mt, o) => addLabel(m, t, c, mt, o));

    // 2. XArrayDispatchRack3D for hz 采样判定门禁
    PREFABS.buildMatureXArrayRack3D(mainGroup, {
      cx: -10.8, cy: -6.8, scale: 0.86,
      state: {
        slots: 4, litIdx: t4GateStep,
        hdrText: 'topic hz 门禁判定流水线 (相机+WebViz 全开)',
        title: 'USBCAM 频率采样门禁规则',
        desc: '必须先开相机+WebViz 且 framerate:=30；先采 30s average rate (两位小数)，落入 [24.50, 25) 必须复采 60s 定胜负！',
        loc: 'Topsbot测试方案 §6 章首',
        labels: ['0:开双端采30s', '1:≥25.00 PASS★', '2:[24.5,25)复采60s', '3:<24.50 FAIL']
      }
    }, (m, t, c, mt, o) => addLabel(m, t, c, mt, o));

    // 3. Top-Right: Architecture Coverage Gap Summary
    const gapBox = makeEdgesBox(8.8, 3.8, 0.55, 0x0f172a, 0x38bdf8, 0.94, 0.30);
    gapBox.position.set(3.8, 6.2, 0);
    mainGroup.add(gapBox);
    addLabel(gapBox, '当前参考底座 vs 完整需求差距总览\n• 已打样: Image 1:1 (qa_cv + CaseRunner)\n• 待修: 非string参数Bug / check-sysroot / /opt/tbors\n• 待扩: QoS透传 / 1:N多路 / tb_* 非Image探针', 't4-cell done-field', {
      title: '当前底座与目标差距', desc: '修完 3 个 Bug 并扩展 QoS/多节点/多消息探针后，即可平滑承载全部节点与 SYS-* 测试例。'
    });

    // 4. Right-Center: Fault / Bug / Trap Attribution Tree
    const bugTrees = {
      code_bugs: {
        title: '排雷 ①: 现有参考分支实测发现的 3 处源码 Bug',
        nodes: [
          { t: '1. CaseRunner.cpp:265,281: if(!it.value().is_string()) continue → 丢弃数字/布尔参数!', short: '1. CaseRunner 丢弃数字/布尔参', c: 'del-field', s: 'CaseRunner' },
          { t: '2. 连锁影响: cv_empty_input.json 的 publish_empty:true / rate_hz:10 被静默跳过', short: '2. 空输入 publish_empty 被跳过', c: 'active-field', s: 'CaseJsonSpec' },
          { t: '3. Makefile.am:315: check-sysroot 仍强查 lib(rclcpp|rcl).so，与注释不链接矛盾', short: '3. Makefile check-sysroot 矛盾', c: 'active-field', s: 'Ros2Plugin' },
          { t: '4. cv_no_input.json: launch.file 误拼为 /opt/tbors/humble/... (应为 tbros)', short: '4. cv_no_input /opt/tbors 拼写错', c: 'done-field', s: 'CaseJsonSpec' }
        ]
      },
      gaps: {
        title: '排雷 ②: 编写全量测试例前需扩展的 4 项引擎能力',
        nodes: [
          { t: '1. QoS 透传缺口: qa_cv.cpp 已收 qos_* 参数，CaseRunner.cpp 尚未从 JSON 透传', short: '1. QoS 透传 JSON 缺口', c: 'active-field', s: 'QaCvNode' },
          { t: '2. 拓扑缺口: CaseRunner 仅支持 0..1 pub + 0..1 sub，需扩至 1:N / N:1 数组', short: '2. 拓扑扩至 1:N / N:1 数组', c: 'active-field', s: 'CaseRunner' },
          { t: '3. 消息缺口: 需补充 tb_img(phys_addr)、tb_det、tb_cls、tb_seg、tb_ocr 探针', short: '3. 补 tb_img/det/cls/seg/ocr 探针', c: 'done-field', s: 'SensorImageMsg' },
          { t: '4. 故障与时延: 需支持分阶段 kill/restart 子进程、端口释放检查、P50/P95 分位', short: '4. kill/restart 与 P50/P95 时延', c: 'done-field', s: 'SystemPeak' }
        ]
      },
      ros2_traps: {
        title: '排雷 ③: 测试需求文档强调的 ROS2 / 板端 5 大易踩坑',
        nodes: [
          { t: '1. 本地节点不是 LifecycleNode: 不做 §3.1 configure/activate 状态机', short: '1. 非 LifecycleNode 节点', c: 'active-field', s: 'QaCvNode' },
          { t: '2. demo launch 不转发 use_sim_time / video_device: 必须拆包 launch 或改 yaml', short: '2. demo launch 不转发参数', c: 'del-field', s: 'CaseJsonSpec' },
          { t: '3. YOLO auto 陷阱: setup_subscriptions() 不认 auto，会走 else 订 TbMsg480P', short: '3. YOLO auto 误退 TbMsg480P', c: 'del-field', s: 'SensorImageMsg' },
          { t: '4. QoS 不对称: /tbmem_img(BEST_EFFORT)+RELIABLE 订=断；/detections(RELIABLE)+BE 订=通', short: '4. QoS RELIABLE vs BE 不对称', c: 'done-field', s: 'RosQosProfile' }
        ]
      }
    };
    const bt = bugTrees[t4Mode] || bugTrees.code_bugs;
    const btDepths = [0, 1, 0, 1];
    const btSteps = bt.nodes.map((bn, i) => ({
      nodeId: `t4_bt_${i}`,
      lbl: bn.short || bn.t,
      depth: btDepths[i] || 0,
      isActive: i === 0,
      isDone: i >= 2,
      col: i === 0 ? 0xf43f5e : (i === 1 ? 0xfbbf24 : 0x10b981),
      meta: { title: bn.t, structId: bn.s, desc: bn.t + ' — ' + bt.title }
    }));
    PREFABS.buildCanonicalChronoCallTree3D(mainGroup, {
      trunkX: -0.4,
      headerLabel: bt.title.replace(/:\s*/, '\n'),
      hdrDx: 3.4,
      hdrY: 2.5,
      yTop: 0.2,
      yBot: -6.8,
      minSpan: 4.5,
      minTrunkH: 8.0,
      trunkPadTop: 0.6,
      trunkPadBot: 0.6,
      nodeIdPrefix: 't4_bt_',
      steps: btSteps,
      arcs: [{ from: 0, to: 1, kind: 'direct', isLit: true }, { from: 2, to: 3, kind: 'direct' }]
    }, addLabel);

    renderLiveShell('#tab4-shell-card', {
      devTree: [{ t: '/dev/video0 & /dev/vipcore', tag: '' }, { t: '+ 端口守卫: 8000 / 8080 / 9090', tag: 'add' }],
      sysTree: [{ t: '环境变量 & RMW', tag: 'mod' }, { t: '~ RMW_FASTRTPS_USE_QOS_FROM_XML | CYCLONEDDS_URI', tag: 'mod' }],
      procTree: [{ t: '当前诊断模式', tag: 'mod' }, { t: `~ [${t4Mode}] · hz门禁步=${t4GateStep}`, tag: 'mod' }]
    }, t4Mode);
    applySafeShellCamera(4, 0);
  }

  // =========================================================================
  // UI HELPERS: Command-Free LiveKernelStateShell3D & TimelineCodeBeatSync
  // =========================================================================
  function renderLiveShell(selector, shellObj, focusToken) {
    const host = document.querySelector(selector);
    if (!host || !shellObj) return;
    const renderLines = (arr) => (arr || []).map(item => {
      const txt = item.t || '';
      const cls = item.tag === 'add' ? 't4-sh-add' : (item.tag === 'del' ? 't4-sh-del' : (item.tag === 'warn' ? 't4-sh-warn' : (item.tag === 'mod' ? 't4-sh-mod' : '')));
      const hl = focusToken && txt.includes(focusToken) ? ' style="background:rgba(56,189,248,.18);border-radius:3px;"' : '';
      return `<div class="sh-line ${cls}"${hl}>${escHtml(txt)}</div>`;
    }).join('');
    host.innerHTML =
      `<div class="sh-hdr">🐧 LiveStateShell3D (实时状态视图 · 无CLI)</div>` +
      `<div class="sh-sec"><b>工作目录与日志状态</b>${renderLines(shellObj.devTree)}</div>` +
      `<div class="sh-sec"><b>DDS / 系统状态</b>${renderLines(shellObj.sysTree)}</div>` +
      `<div class="sh-sec"><b>测量与判定结论</b>${renderLines(shellObj.procTree)}</div>`;
  }

  function renderTimelineOverlay(steps, sIdx, bIdx, fileName, badgeId) {
    const ov = document.getElementById('tl-code-overlay');
    if (!ov) return;
    if (currentSubTab !== 1 && currentSubTab !== 2) {
      ov.style.display = 'none';
      return;
    }
    ov.style.display = 'flex';
    const step = steps[sIdx];
    const beat = (step.beats && step.beats[bIdx]) || step.beats[0];
    document.getElementById('tl-code-path').textContent = fileName + ' · ' + badgeId;
    document.getElementById('tl-code-badge').textContent = step.chip;

    const beatBar = document.getElementById('tl-beat-bar');
    beatBar.innerHTML = step.beats.map((b, i) =>
      `<button class="t7-beat-btn${i === bIdx ? ' active' : ''}" data-t14beat="${i}">${escHtml(b.label)}</button>`
    ).join('');
    beatBar.querySelectorAll('[data-t14beat]').forEach(btn => {
      btn.onclick = () => {
        if (currentSubTab === 1) { t1BeatIdx = Number(btn.dataset.t14beat); rebuildCurrentTab(); }
        else { t2BeatIdx = Number(btn.dataset.t14beat); rebuildCurrentTab(); }
      };
    });

    const linesEl = document.getElementById('tl-code-lines');
    linesEl.innerHTML = (step.cLines || []).map((ln, idx) =>
      `<div class="tl-cl${idx === beat.hl ? ' hl' : ''}">${idx === beat.hl ? '▶ ' : '  '}${escHtml(ln)}</div>`
    ).join('');
    document.getElementById('tl-code-note').textContent = beat.note || step.banner;
    const seq = document.getElementById('t14-seq-banner');
    if (seq) seq.textContent = step.banner;
  }

  function renderTab1Controls(steps) {
    const bar = document.getElementById('t1-tl-chips');
    if (!bar) return;
    bar.innerHTML = steps.map((s, idx) =>
      `<button class="chip-btn${idx === t1StepIdx ? ' active' : ''}" data-t1step="${idx}">${escHtml(s.chip)}</button>`
    ).join('');
    bar.querySelectorAll('[data-t1step]').forEach(b => {
      b.onclick = () => { t1StepIdx = Number(b.dataset.t1step); t1BeatIdx = 0; rebuildCurrentTab(); };
    });
    document.querySelectorAll('[data-t1var]').forEach(b => {
      b.classList.toggle('active', b.dataset.t1var === t1Variant);
    });
  }

  function renderTab2Controls(steps) {
    const bar = document.getElementById('t2-tl-chips');
    if (bar) {
      bar.innerHTML = steps.map((s, idx) =>
        `<button class="chip-btn${idx === t2StepIdx ? ' active' : ''}" data-t2step="${idx}">${escHtml(s.chip)}</button>`
      ).join('');
      bar.querySelectorAll('[data-t2step]').forEach(b => {
        b.onclick = () => { t2StepIdx = Number(b.dataset.t2step); t2BeatIdx = 0; rebuildCurrentTab(); };
      });
    }
    document.querySelectorAll('[data-t2mode]').forEach(b => {
      b.classList.toggle('active', b.dataset.t2mode === t2Mode);
    });
  }

  function applySafeShellCamera(tabN) {
    if (!camera || !controls) return;
    const def = TAB_CAMERAS[tabN] || TAB_CAMERAS[1];
    camera.position.set(def.pos[0], def.pos[1], def.pos[2]);
    controls.target.set(def.target[0], def.target[1], def.target[2]);
    controls.update();
  }

  function rebuildCurrentTab() {
    if (!isInit) return;
    while (mainGroup.children.length) mainGroup.remove(mainGroup.children[0]);
    clearLabelsAndConnectors();
    const ov = document.getElementById('tl-code-overlay');
    if (ov) ov.style.display = (currentSubTab === 1 || currentSubTab === 2) ? 'flex' : 'none';

    if (currentSubTab === 1) buildTab1Scene();
    else if (currentSubTab === 2) buildTab2Scene();
    else if (currentSubTab === 3) buildTab3Scene();
    else if (currentSubTab === 4) buildTab4Scene();

    updateLabelsAndConnectors();
  }

  function updateLabelsAndConnectors() {
    if (!camera || !canvasEl || currentSubTab > 4) return;
    const w = canvasEl.clientWidth || 1000, h = canvasEl.clientHeight || 600;
    const defCam = TAB_CAMERAS[currentSubTab] || TAB_CAMERAS[1];
    const refZ = (defCam && defCam.pos && defCam.pos[2]) || 44.0;
    const dist = controls ? camera.position.distanceTo(controls.target) : refZ;
    const lblZoom = Math.max(0.70, Math.min(2.05, Math.pow(refZ / Math.max(8, dist), 0.72)));
    if (labelLayer) labelLayer.style.setProperty('--lbl-zoom', lblZoom.toFixed(3));
    const posCache = new Map();
    const projectPoint = (mesh, yOff, anchorCfg) => {
      const v = new THREE.Vector3();
      if (anchorCfg) {
        v.set(anchorCfg.ax || 0, anchorCfg.ay || 0, anchorCfg.az || 0);
        mesh.localToWorld(v);
      } else {
        mesh.getWorldPosition(v);
        v.y += (yOff || 0);
      }
      v.project(camera);
      return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h, z: v.z };
    };

    labels.forEach(item => {
      const { mesh, el, yOffset, dx, dy, anchorCfg } = item;
      const p = projectPoint(mesh, yOffset, anchorCfg);
      if (p.z > 1) { el.style.display = 'none'; return; }
      el.style.display = 'block';
      const px = p.x + (dx || 0);
      const py = p.y + (dy || 0);
      el.style.left = px + 'px';
      el.style.top = py + 'px';
      posCache.set(mesh, { x: px, y: py });
    });

    svgConnectors.forEach(sc => {
      const pa = posCache.get(sc.objA) || projectPoint(sc.objA, 0, null);
      const pb = posCache.get(sc.objB) || projectPoint(sc.objB, 0, null);
      if (pa.z > 1 || pb.z > 1) { sc.path.setAttribute('d', ''); return; }
      const mx = (pa.x + pb.x) * 0.5 + (sc.bend || 0);
      const my = (pa.y + pb.y) * 0.5;
      sc.path.setAttribute('d', `M ${pa.x.toFixed(1)} ${pa.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${pb.x.toFixed(1)} ${pb.y.toFixed(1)}`);
    });
  }

  function initIfNeeded() {
    if (isInit) return;
    canvasEl = document.getElementById('t14-canvas-host');
    labelLayer = document.getElementById('t14-label-layer');
    svgEl = document.getElementById('t14-leader-svg');
    if (!canvasEl) return;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060b16);
    scene.add(new THREE.AmbientLight(0xffffff, 0.72));
    const dl = new THREE.DirectionalLight(0xe0f2fe, 0.92);
    dl.position.set(16, 28, 30);
    scene.add(dl);
    const grid = new THREE.GridHelper(64, 32, 0x1e293b, 0x0f172a);
    grid.position.y = -9.5;
    scene.add(grid);

    const w = canvasEl.clientWidth || 1000, h = canvasEl.clientHeight || 640;
    camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 200);
    renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;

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
        if (obj && obj.userData._meta) {
          if (obj.userData._meta._onClick) obj.userData._meta._onClick();
          if (bridge.inspectMeta) bridge.inspectMeta(obj.userData._meta);
        }
      }
    });

    isInit = true;
    rebuildCurrentTab();
  }

  function syncSize() {
    if (!isInit || !canvasEl || !renderer) return;
    const host = canvasEl.parentElement;
    if (!host || host.clientWidth < 10) return;
    const w = host.clientWidth, h = host.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    updateLabelsAndConnectors();
  }

  function tickFrame() {
    if (!isInit || currentSubTab > 4) return;
    const t = performance.now() * 0.0025;
    pulseTargets.forEach((m, i) => {
      if (m.material) m.material.emissiveIntensity = 0.45 + 0.25 * Math.sin(t * 2 + i);
    });
    animObjects.forEach(m => { m.rotation.y += 0.005; });
    controls.update();
    updateLabelsAndConnectors();
    renderer.render(scene, camera);
  }

  function activateTab(n) {
    currentSubTab = n;
    document.querySelectorAll('.t14-shell-box').forEach(el => { el.style.display = 'none'; });
    const sh = document.getElementById(`tab${n}-shell-card`);
    if (sh) sh.style.display = 'block';
    initIfNeeded();
    rebuildCurrentTab();
    syncSize();
  }
  function setTab1Variant(v) { t1Variant = v; rebuildCurrentTab(); }
  function setTab1Step(i) { t1StepIdx = Math.max(0, Math.min(i, getTab1Steps().length - 1)); t1BeatIdx = 0; rebuildCurrentTab(); }
  function stepTab1Beat(delta) {
    const steps = getTab1Steps();
    const cur = steps[t1StepIdx];
    if (delta > 0) {
      if (t1BeatIdx + 1 < cur.beats.length) t1BeatIdx++;
      else if (t1StepIdx + 1 < steps.length) { t1StepIdx++; t1BeatIdx = 0; }
    } else {
      if (t1BeatIdx > 0) t1BeatIdx--;
      else if (t1StepIdx > 0) { t1StepIdx--; t1BeatIdx = steps[t1StepIdx].beats.length - 1; }
    }
    rebuildCurrentTab();
  }
  function togglePlayTab1() {
    const btn = document.getElementById('btn-t1-play');
    if (t1PlayTimer) { clearInterval(t1PlayTimer); t1PlayTimer = null; if (btn) btn.textContent = '▶ 播放'; return; }
    if (btn) btn.textContent = '⏸ 暂停';
    t1PlayTimer = setInterval(() => {
      const steps = getTab1Steps();
      if (t1StepIdx === steps.length - 1 && t1BeatIdx === steps[t1StepIdx].beats.length - 1) { togglePlayTab1(); return; }
      stepTab1Beat(1);
    }, 1800);
  }
  function resetTab1() { if (t1PlayTimer) togglePlayTab1(); t1StepIdx = 0; t1BeatIdx = 0; rebuildCurrentTab(); }

  function setTab2Mode(m) { t2Mode = m; t2StepIdx = 0; t2BeatIdx = 0; rebuildCurrentTab(); }
  function stepTab2Beat(d) { const s = getTab2Steps(); t2StepIdx = (t2StepIdx + d + s.length) % s.length; rebuildCurrentTab(); }

  function triggerTab3SubAdd() {
    t3Queue.push(`sub#${t3NextId++}`);
    if (t3Queue.length > 5) t3Queue.shift();
    t3LitIdx = t3Queue.length - 1;
    t3Kref = Math.min(5, t3Kref + 1);
    if (currentSubTab === 3) rebuildCurrentTab();
  }
  function replayTab3FromSingle() {
    t3Queue = ['qa_cv ★'];
    t3LitIdx = 0;
    t3Kref = 1;
    if (currentSubTab === 3) rebuildCurrentTab();
    setTimeout(() => { t3Queue = ['qa_cv', 'webviz ★']; t3LitIdx = 1; t3Kref = 2; if (currentSubTab === 3) rebuildCurrentTab(); }, 380);
  }
  function setTab3Tier(t) { t3Tier = t; if (currentSubTab === 3) rebuildCurrentTab(); }

  function setTab4BugMode(m) { t4Mode = m; if (currentSubTab === 4) rebuildCurrentTab(); }
  function setTab4GateStep(lvl) { t4GateStep = lvl; if (currentSubTab === 4) rebuildCurrentTab(); }

  function openCdevModal() { const m = document.getElementById('cdev-modal'); if (m) m.style.display = 'flex'; }
  function closeCdevModal() { const m = document.getElementById('cdev-modal'); if (m) m.style.display = 'none'; }

  function auditTab1Layout() {
    const cr = canvasEl ? canvasEl.getBoundingClientRect() : null;
    const ov = document.getElementById('tl-code-overlay');
    const sh = document.querySelector(`#tab${currentSubTab}-shell-card`) || document.querySelector('#tab1-shell-card');
    const codeRect = (ov && ov.style.display !== 'none') ? ov.getBoundingClientRect() : null;
    const shellRect = (sh && sh.style.display !== 'none') ? sh.getBoundingClientRect() : null;
    const clipped = [], codeOverlaps = [], shellOverlaps = [], overlaps = [];
    const vis = labels.filter(l => l.el.style.display !== 'none').map(l => ({ txt: l.el.textContent.slice(0, 24), r: l.el.getBoundingClientRect() }));
    const hit = (a, b) => !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom);
    vis.forEach(item => {
      if (cr && (item.r.left < cr.left - 2 || item.r.right > cr.right + 2 || item.r.top < cr.top - 2 || item.r.bottom > cr.bottom + 2)) {
        clipped.push(item.txt);
      }
      if (codeRect && hit(item.r, codeRect)) codeOverlaps.push(item.txt);
      if (shellRect && hit(item.r, shellRect)) shellOverlaps.push(item.txt);
    });
    for (let i = 0; i < vis.length; i++) {
      for (let j = i + 1; j < vis.length; j++) {
        if (hit(vis[i].r, vis[j].r)) overlaps.push([vis[i].txt, vis[j].txt]);
      }
    }
    return { tab: currentSubTab, t1Step: getTab1Steps()[t1StepIdx].id, labelCount: vis.length, clipped, overlaps, shellOverlaps, codeOverlaps };
  }

  window.TpsTabs1To4 = {
    initIfNeeded, activateTab, syncSize, tickFrame,
    setTab1Variant, setTab1Step, stepTab1Beat, togglePlayTab1, resetTab1,
    setTab2Mode, stepTab2Beat,
    triggerTab3SubAdd, replayTab3FromSingle, setTab3Tier,
    setTab4BugMode, setTab4GateStep, openCdevModal, closeCdevModal,
    auditTab1Layout
  };
  window._auditTab1Layout = auditTab1Layout;
})();
