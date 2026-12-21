/* ============================================================================
 * cpp_class_role_3d.js — C++ Class-Role & Abstract Interface 3D Engine
 * Built atop CodeExplainer3DPrefabs (three@0.147.0).
 *
 * Visual Grammar (Shape-Semantics Isomorphism for C++ OOP):
 *   1. Abstract Interface / Base Class -> Wide Contract Socket Pedestal + VTable Pins
 *      (hollow gold border = pure virtual = 0; cyan half-pin = virtual w/ default)
 *   2. IS-A Inheritance -> Vertical Snap-Fit Pillars + Plugged Concrete Cartridge
 *      (supports live polymorphic swap on the SAME interface socket!)
 *   3. Private/Protected Members -> Embedded Class Chassis + jump to M9 StructTower3D
 *   4. HAS-A Composition -> TubeGeometry Conduit anchored strictly on Abstract Interface
 *   5. Method Execution -> Click any VTable Pin to drill down into Tab 5 Code Beats
 * ============================================================================ */
(function (global) {
  'use strict';

  function mountCppClassRole3D(userOpts) {
    const opts = userOpts || {};
    const container = document.getElementById(opts.containerId || 't1-canvas-host');
    const labelsLayer = document.getElementById(opts.labelsLayerId || 't1-label-layer');
    const leaderSvg = document.getElementById(opts.leaderSvgId || 't1-leader-svg');
    const PREFABS = global.CodeExplainer3DPrefabs || {};
    const DB = global.COMPONENTS_CLASS_ROLES || {};
    if (!container || !labelsLayer || !leaderSvg || typeof PREFABS.makeEdgesBox !== 'function') {
      return null;
    }

    const escHtml = (s) => String(s ?? '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));

    const state = {
      preset: opts.initialPreset || 'datasource_poly',
      packetBinding: 'EncodedPacketSourceFromBuffer', // 'EncodedPacketSourceFromBuffer' | 'EncodedPacketSourceFromFile'
      rawBinding: 'RawFrameSourceFromBuffer',          // 'RawFrameSourceFromBuffer' | 'RawFrameSourceFromFile'
      selectedClassId: 'IEncodedPacketSource',
      selectedPin: null,
      showLabels: true,
      showPins: true,
      userCameraDirty: false,
      booted: true
    };

    const PRESET_META = {
      datasource_poly: {
        title: 'DataSource 抽象接口与多态可插拔架构 (IDataSourceNavigator → IEncodedPacketSource / IRawFrameSource)',
        cam: [0.0, 17.5, 50.0],
        target: [0.0, 0.8, 0.5],
        summary: '底层基座 = 抽象接口契约 (定义角色能干什么)；上方插卡 = 具体实现类 (可热切换 FromFile ⇄ FromBuffer)；左右 Worker 的 HAS-A 导管只插在抽象接口上，体现依赖倒置。'
      },
      worker_connector: {
        title: 'WorkerBase + Connector + BufferPool + IBufferConsumer 角色协作图',
        cam: [0.0, 17.5, 48.0],
        target: [0.5, 0.4, 0.5],
        summary: 'WorkerBase 继承 IDataSourceNavigator 并组合 IBufferPoolBuilder；Connector 按 SourceKind 向 Worker 注入抽象源；IBufferConsumer 通过纯虚 consume() 完成外部消费闭环。'
      },
      vendor_hal: {
        title: 'vendor/contracts HAL 硬件抽象契约层 (解耦芯片 SDK 与核心框架)',
        cam: [0.0, 16.5, 46.0],
        target: [0.0, 0.4, 0.0],
        summary: 'IDecoderVendorExtension / IEncoderVendorExtension / IMemoryProvider / IDisplayDevice / IBufferPoolBuilder 五大 HAL 抽象接口定义职责边界，TACO 与软件实现作为插件咬合其上。'
      },
      full_panorama: {
        title: 'components 核心 C++ 类与抽象基类全景角色地图',
        cam: [0.0, 24.5, 66.0],
        target: [-1.0, 0.4, 0.5],
        summary: '四域全景：左翼 DataSource 多态族 · 中央 WorkerBase/Connector/BufferPool 生产链 · 右翼 IBufferConsumer 消费端 · 前排 MultiWorkerProductionLine 与 HAL 契约。'
      }
    };

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050a14);
    scene.fog = new THREE.FogExp2(0x050a14, 0.0055);

    const w0 = Math.max(1, container.clientWidth || window.innerWidth);
    const h0 = Math.max(1, container.clientHeight || window.innerHeight);
    const camera = new THREE.PerspectiveCamera(44, w0 / h0, 0.1, 320);
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(w0, h0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.addEventListener('start', () => { state.userCameraDirty = true; });
    renderer.domElement.addEventListener('wheel', () => { state.userCameraDirty = true; }, { passive: true });

    labelsLayer.addEventListener('wheel', (ev) => {
      renderer.domElement.dispatchEvent(new WheelEvent('wheel', {
        deltaX: ev.deltaX, deltaY: ev.deltaY, deltaZ: ev.deltaZ, deltaMode: ev.deltaMode,
        clientX: ev.clientX, clientY: ev.clientY, ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey,
        bubbles: true, cancelable: true
      }));
      ev.preventDefault();
    }, { passive: false });

    scene.add(new THREE.AmbientLight(0xf1f5f9, 1.05));
    const dirLight = new THREE.DirectionalLight(0xe0f2fe, 1.15);
    dirLight.position.set(14, 26, 22);
    scene.add(dirLight);

    const gridHelper = new THREE.GridHelper(90, 45, 0x1e3a5f, 0x0b1322);
    gridHelper.position.y = -5.4;
    scene.add(gridHelper);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    let interactiveMeshes = [];
    let labelEntries = [];
    let flowParticles = [];
    const pinMeshIndex = new Map();

    function clearScene() {
      while (rootGroup.children.length > 0) rootGroup.remove(rootGroup.children[0]);
      labelsLayer.innerHTML = '';
      leaderSvg.innerHTML = '';
      interactiveMeshes = [];
      labelEntries = [];
      flowParticles = [];
      pinMeshIndex.clear();
    }

    function addFrontNameplate(group, width, baseBottomY, frontZ, title, sub, colorHex, active) {
      if (typeof PREFABS.addDataflowFrontNameplate === 'function') {
        PREFABS.addDataflowFrontNameplate(group, width, baseBottomY, frontZ, title, sub, colorHex, active !== false);
      }
    }

    function registerLabel(cfg) {
      const el = document.createElement('div');
      el.className = 'node-label ' + (cfg.extraCls || '');
      el.dataset.nodeId = cfg.id;
      el.innerHTML = `${escHtml(cfg.title)}<span class="sub">${escHtml(cfg.sub || '')}</span>`;
      el.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (cfg.onClick) cfg.onClick();
      });
      labelsLayer.appendChild(el);

      const ns = 'http://www.w3.org/2000/svg';
      const lineEl = document.createElementNS(ns, 'line');
      const dotEl = document.createElementNS(ns, 'circle');
      dotEl.setAttribute('r', '3.0');
      leaderSvg.appendChild(lineEl);
      leaderSvg.appendChild(dotEl);

      labelEntries.push({
        id: cfg.id,
        el,
        lineEl,
        dotEl,
        mesh: cfg.mesh || null,
        labelSide: cfg.labelSide !== undefined ? cfg.labelSide : 1,
        anchorWorld: cfg.anchorWorld,
        labelWorld: cfg.labelWorld
      });
    }

    function makeMethodPin(parent, x, y, z, method, classId, isOverride, active) {
      const isPure = !!method.pure;
      const pinColor = isOverride ? 0x10b981 : (isPure ? 0xfbbf24 : 0x38bdf8);
      const pin = PREFABS.makeEdgesBox(0.42, 0.34, 0.34, active ? pinColor : 0x334155, isPure ? 0xfde047 : 0x7dd3fc, active ? 0.96 : 0.45, active ? 0.72 : 0.15);
      pin.position.set(x, y, z);
      pin.userData = {
        kind: 'pin',
        classId,
        method,
        isOverride
      };
      parent.add(pin);
      interactiveMeshes.push(pin);
      pinMeshIndex.set(`${classId}::${method.name}`, pin);
      return pin;
    }

    // Build Abstract Interface / Base Class Pedestal
    function buildInterfacePedestal(spec) {
      const rec = DB[spec.id] || {
        id: spec.id,
        cppDecl: 'class ' + spec.id,
        roleTitle: spec.sub || spec.id,
        loc: '',
        methods: []
      };
      const [x, y, z] = spec.pos;
      const [W, H, D] = spec.size || [8.2, 1.35, 3.6];
      const col = spec.colorHex !== undefined ? spec.colorHex : 0x0284c7;
      const edgeCol = spec.edgeHex !== undefined ? spec.edgeHex : 0x38bdf8;
      const g = new THREE.Group();
      g.position.set(x, y, z);
      rootGroup.add(g);

      const base = PREFABS.makeEdgesBox(W, H, D, 0x09162d, edgeCol, 0.92, 0.45);
      base.userData = { kind: 'class', classId: spec.id };
      g.add(base);
      interactiveMeshes.push(base);

      // Top socket rim (recessed gold/cyan connector collar)
      const rim = PREFABS.makeEdgesBox(W * 0.92, 0.24, D * 0.86, col, 0xfde047, 0.94, 0.6);
      rim.position.set(0, H * 0.5 + 0.12, 0);
      rim.userData = { kind: 'class', classId: spec.id };
      g.add(rim);
      interactiveMeshes.push(rim);

      // Method Pins along front face
      const methods = (rec.methods || []).filter(m => m.pure || m.virtual).slice(0, spec.maxPins || 10);
      if (state.showPins && methods.length) {
        const span = Math.min(W - 0.9, methods.length * 0.68);
        const startX = -span * 0.5;
        const step = methods.length > 1 ? span / (methods.length - 1) : 0;
        methods.forEach((m, idx) => {
          const px = methods.length === 1 ? 0 : (startX + idx * step);
          makeMethodPin(g, px, 0.08, D * 0.5 + 0.22, m, spec.id, false, true);
        });
      }

      addFrontNameplate(g, Math.min(4.6, W * 0.72), -H * 0.5, D * 0.5 + 0.18, spec.label || spec.id, spec.sub || `${rec.pureCount || 0} pure virtual (=0)`, edgeCol, true);

      const side = spec.labelSide !== undefined ? spec.labelSide : -1;
      const dy = side >= 0 ? (H * 0.5 + 1.35) : (-H * 0.5 - 2.35);
      registerLabel({
        id: 'cls_' + spec.id,
        title: `🧩 ${spec.id} [抽象契约]`,
        sub: spec.sub || `${rec.pureCount || methods.length} 接口方法`,
        extraCls: 'iface-label' + (state.selectedClassId === spec.id ? ' focused' : ''),
        labelSide: side,
        anchorWorld: new THREE.Vector3(x, y + (side >= 0 ? H * 0.5 : -H * 0.5), z),
        labelWorld: new THREE.Vector3(x, y + dy, z + (side < 0 ? 0.65 : 0)),
        onClick: () => selectClass(spec.id)
      });

      return { group: g, pos: [x, y, z], size: [W, H, D] };
    }

    // Build Concrete Implementation Class (either plugged into socket OR standby)
    function buildConcreteClassCartridge(spec) {
      const rec = DB[spec.id] || {
        id: spec.id,
        cppDecl: 'class ' + spec.id,
        roleTitle: spec.sub || spec.id,
        loc: '',
        fields: [],
        methods: []
      };
      const isPlugged = spec.plugged !== false;
      const [x, y, z] = spec.pos;
      const [W, H, D] = spec.size || [4.6, 2.2, 2.7];
      const fillCol = isPlugged ? (spec.colorHex || 0x065f46) : 0x1e293b;
      const edgeCol = isPlugged ? (spec.edgeHex || 0x34d399) : 0x64748b;

      const g = new THREE.Group();
      g.position.set(x, y, z);
      rootGroup.add(g);

      const body = PREFABS.makeEdgesBox(W, H, D, fillCol, edgeCol, isPlugged ? 0.94 : 0.34, isPlugged ? 0.52 : 0.12);
      body.userData = { kind: 'class', classId: spec.id, switchTarget: spec.switchTarget || null };
      g.add(body);
      interactiveMeshes.push(body);

      // Top cap showing class status
      const cap = PREFABS.makeEdgesBox(W + 0.16, 0.24, D + 0.16, isPlugged ? edgeCol : 0x475569, edgeCol, isPlugged ? 0.96 : 0.38, 0.5);
      cap.position.set(0, H * 0.5 + 0.12, 0);
      cap.userData = { kind: 'class', classId: spec.id, switchTarget: spec.switchTarget || null };
      g.add(cap);
      interactiveMeshes.push(cap);

      // Internal member bricks on right flank (visualizing private fields!)
      const keyFields = (rec.fields || []).slice(0, 6);
      keyFields.forEach((f, fi) => {
        const fy = H * 0.36 - fi * (H * 0.72 / Math.max(1, keyFields.length));
        const bCol = f.sub ? 0xfbbf24 : (f.key ? 0x38bdf8 : 0x64748b);
        const brick = PREFABS.makeEdgesBox(0.38, 0.22, D * 0.62, bCol, bCol, isPlugged ? 0.92 : 0.32, 0.35);
        brick.position.set(W * 0.5 + 0.20, fy, 0);
        brick.userData = { kind: 'field', classId: spec.id, field: f };
        g.add(brick);
        interactiveMeshes.push(brick);
      });

      // Override pins at bottom skirt matching base interface
      const ovMethods = (rec.methods || []).filter(m => m.override).slice(0, 6);
      if (state.showPins && ovMethods.length) {
        const span = Math.min(W - 0.8, ovMethods.length * 0.62);
        const startX = -span * 0.5;
        const step = ovMethods.length > 1 ? span / (ovMethods.length - 1) : 0;
        ovMethods.forEach((m, idx) => {
          const px = ovMethods.length === 1 ? 0 : (startX + idx * step);
          makeMethodPin(g, px, -H * 0.5 - 0.16, D * 0.5 + 0.16, m, spec.id, true, isPlugged);
        });
      }

      addFrontNameplate(
        g,
        Math.min(3.8, W * 0.86),
        -H * 0.5,
        D * 0.5 + 0.15,
        spec.label || spec.id,
        isPlugged ? (spec.sub || `${rec.fieldCount || 0} 成员 · 已绑定`) : '[待命多态实现 · 点击切换]',
        edgeCol,
        isPlugged
      );

      const side = spec.labelSide !== undefined ? spec.labelSide : 1;
      const dy = side >= 0 ? (H * 0.5 + 1.05) : (-H * 0.5 - 1.15);
      registerLabel({
        id: 'cls_' + spec.id,
        title: `${isPlugged ? '🟢' : '⚪'} ${spec.id}`,
        sub: isPlugged ? (spec.sub || `${rec.fieldCount || 0} 成员 · ${rec.overrideCount || 0} override`) : '点击切入此多态实现',
        extraCls: (isPlugged ? 'concrete-label' : 'standby-label') + (state.selectedClassId === spec.id ? ' focused' : ''),
        labelSide: side,
        anchorWorld: new THREE.Vector3(x, y + (side >= 0 ? H * 0.5 : -H * 0.5), z),
        labelWorld: new THREE.Vector3(x + (spec.labelDx || 0), y + dy, z),
        onClick: () => {
          if (spec.switchTarget) {
            if (spec.switchTarget === 'packet') state.packetBinding = spec.id;
            else if (spec.switchTarget === 'raw') state.rawBinding = spec.id;
            state.selectedClassId = spec.id;
            rebuildScene();
            return;
          }
          selectClass(spec.id);
        }
      });

      return { group: g, pos: [x, y, z], size: [W, H, D] };
    }

    // Vertical IS-A Inheritance Snap-Fit Pillars
    function buildInheritanceLink(fromPos, toPos, active) {
      const p1 = new THREE.Vector3(fromPos[0], fromPos[1], fromPos[2]);
      const p2 = new THREE.Vector3(toPos[0], toPos[1], toPos[2]);
      const len = p1.distanceTo(p2);
      if (len < 0.1) return;
      const cyl = new THREE.Mesh(
        new THREE.CylinderGeometry(active ? 0.14 : 0.08, active ? 0.14 : 0.08, len, 10),
        new THREE.MeshBasicMaterial({ color: active ? 0x38bdf8 : 0x475569, transparent: true, opacity: active ? 0.85 : 0.32 })
      );
      cyl.position.copy(p1).add(p2).multiplyScalar(0.5);
      cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p2.clone().sub(p1).normalize());
      rootGroup.add(cyl);

      // Hollow-triangle style IS-A cone at bottom (pointing to Base class)
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.30, 0.52, 4),
        new THREE.MeshBasicMaterial({ color: active ? 0x7dd3fc : 0x475569, transparent: true, opacity: active ? 0.92 : 0.35 })
      );
      cone.position.copy(p1).add(new THREE.Vector3(0, 0.35, 0));
      cone.rotation.x = Math.PI;
      rootGroup.add(cone);
    }

    // Horizontal HAS-A Composition Conduit (anchored strictly on Abstract Interface)
    function buildCompositionPipe(points, colorHex, speed, count) {
      const vecs = points.map(p => new THREE.Vector3(p[0], p[1], p[2]));
      const curve = new THREE.CatmullRomCurve3(vecs);
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 32, 0.09, 8, false),
        new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.65 })
      );
      rootGroup.add(tube);
      const n = count || 2;
      for (let i = 0; i < n; i++) {
        const pm = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 10), new THREE.MeshBasicMaterial({ color: colorHex }));
        rootGroup.add(pm);
        flowParticles.push({ curve, mesh: pm, speed: speed || 0.36, offset: i / n });
      }
    }

    function selectClass(classId) {
      state.selectedClassId = classId;
      state.selectedPin = null;
      const rec = DB[classId];
      if (!rec) return;
      labelsLayer.querySelectorAll('.node-label').forEach(el => {
        el.classList.toggle('focused', el.dataset.nodeId === 'cls_' + classId);
      });
      if (typeof opts.onInspectClass === 'function') {
        opts.onInspectClass(rec, null);
      }
    }

    function selectPin(classId, method, isOverride) {
      state.selectedClassId = classId;
      state.selectedPin = method.name;
      const rec = DB[classId];
      if (typeof opts.onInspectClass === 'function') {
        opts.onInspectClass(rec, { method, isOverride });
      }
    }

    function rebuildScene() {
      clearScene();
      const pm = PRESET_META[state.preset] || PRESET_META.datasource_poly;
      if (!state.userCameraDirty) {
        camera.position.set(pm.cam[0], pm.cam[1], pm.cam[2]);
        controls.target.set(pm.target[0], pm.target[1], pm.target[2]);
        controls.update();
      }
      const banner = document.getElementById('t1-seq-banner');
      if (banner) banner.textContent = `ClassRole3D · ${pm.title}`;
      const sumBox = document.getElementById('t1-preset-summary');
      if (sumBox) sumBox.textContent = pm.summary;

      if (state.preset === 'datasource_poly') {
        // Bottom Foundation: IDataSourceNavigator
        buildInterfacePedestal({
          id: 'IDataSourceNavigator',
          label: 'IDataSourceNavigator',
          sub: '20 纯虚接口 (=0) · 统一导航基座',
          pos: [0.0, -4.1, 0.0],
          size: [18.6, 1.35, 4.0],
          colorHex: 0x0369a1,
          edgeHex: 0x38bdf8,
          maxPins: 12,
          labelSide: -1
        });

        // Middle Wing 1: IEncodedPacketSource
        buildInterfacePedestal({
          id: 'IEncodedPacketSource',
          label: 'IEncodedPacketSource',
          sub: 'acquireEncodedPacket / commit / cancel',
          pos: [-6.8, -0.3, 0.0],
          size: [10.8, 1.3, 3.6],
          colorHex: 0xb45309,
          edgeHex: 0xfbbf24,
          maxPins: 4,
          labelSide: -1
        });
        buildInheritanceLink([-6.8, -3.3, 0.0], [-6.8, -1.0, 0.0], true);

        // Middle Wing 2: IRawFrameSource
        buildInterfacePedestal({
          id: 'IRawFrameSource',
          label: 'IRawFrameSource',
          sub: 'readRawFrame / readRawFrameByPts',
          pos: [6.8, -0.3, 0.0],
          size: [10.8, 1.3, 3.6],
          colorHex: 0x0e7490,
          edgeHex: 0x22d3ee,
          maxPins: 4,
          labelSide: -1
        });
        buildInheritanceLink([6.8, -3.3, 0.0], [6.8, -1.0, 0.0], true);

        // Polymorphic Concrete Cartridges for IEncodedPacketSource
        const bufOn = state.packetBinding === 'EncodedPacketSourceFromBuffer';
        buildConcreteClassCartridge({
          id: 'EncodedPacketSourceFromBuffer',
          label: 'FromBuffer (1:1 / 1:N)',
          sub: 'source_pool_ + cv_subscribers_',
          pos: [-10.0, bufOn ? 3.2 : 5.8, 0.0],
          size: [4.3, 2.2, 2.5],
          colorHex: 0x065f46,
          edgeHex: 0x34d399,
          plugged: bufOn,
          switchTarget: 'packet',
          labelSide: 1,
          labelDx: -0.6
        });
        buildInheritanceLink([-10.0, 0.5, 0.0], [-10.0, bufOn ? 2.1 : 4.7, 0.0], bufOn);

        buildConcreteClassCartridge({
          id: 'EncodedPacketSourceFromFile',
          label: 'FromFile (MP4/RTSP/Img)',
          sub: 'avformat_open_input + Kind',
          pos: [-4.4, !bufOn ? 3.2 : 5.8, 0.0],
          size: [4.3, 2.2, 2.5],
          colorHex: 0x065f46,
          edgeHex: 0x34d399,
          plugged: !bufOn,
          switchTarget: 'packet',
          labelSide: 1,
          labelDx: -0.8
        });
        buildInheritanceLink([-4.4, 0.5, 0.0], [-4.4, !bufOn ? 2.1 : 4.7, 0.0], !bufOn);

        // Polymorphic Concrete Cartridges for IRawFrameSource
        const rawBufOn = state.rawBinding === 'RawFrameSourceFromBuffer';
        buildConcreteClassCartridge({
          id: 'RawFrameSourceFromBuffer',
          label: 'RawFromBuffer',
          sub: '共享帧池 / direct_frame_',
          pos: [4.4, rawBufOn ? 3.2 : 5.8, 0.0],
          size: [4.3, 2.2, 2.5],
          colorHex: 0x065f46,
          edgeHex: 0x34d399,
          plugged: rawBufOn,
          switchTarget: 'raw',
          labelSide: 1,
          labelDx: 0.8
        });
        buildInheritanceLink([4.4, 0.5, 0.0], [4.4, rawBufOn ? 2.1 : 4.7, 0.0], rawBufOn);

        buildConcreteClassCartridge({
          id: 'RawFrameSourceFromFile',
          label: 'RawFromFile (YUV/RGB)',
          sub: 'fread + loop_count_',
          pos: [10.0, !rawBufOn ? 3.2 : 5.8, 0.0],
          size: [4.3, 2.2, 2.5],
          colorHex: 0x065f46,
          edgeHex: 0x34d399,
          plugged: !rawBufOn,
          switchTarget: 'raw',
          labelSide: 1,
          labelDx: 0.6
        });
        buildInheritanceLink([10.0, 0.5, 0.0], [10.0, !rawBufOn ? 2.1 : 4.7, 0.0], !rawBufOn);

        // Host Classes (HAS-A Composition targeting Abstract Interface Socket ONLY!)
        buildConcreteClassCartridge({
          id: 'FFmpegDecodeWorker',
          label: 'FFmpegDecodeWorker',
          sub: 'HAS-A shared_ptr<IEncodedPacketSource>',
          pos: [-15.8, -0.2, 2.2],
          size: [4.6, 2.5, 2.6],
          colorHex: 0x312e81,
          edgeHex: 0xa78bfa,
          plugged: true,
          labelSide: -1
        });
        // Conduit from Worker to Abstract IEncodedPacketSource pedestal
        buildCompositionPipe([[-13.5, -0.3, 2.2], [-12.6, -0.3, 1.2], [-12.2, -0.3, 0.0]], 0xf59e0b, 0.42, 3);

        buildConcreteClassCartridge({
          id: 'FFmpegEncodeWorker',
          label: 'FFmpegEncodeWorker',
          sub: 'HAS-A shared_ptr<IRawFrameSource>',
          pos: [15.8, -0.2, 2.2],
          size: [4.6, 2.5, 2.6],
          colorHex: 0x7c2d12,
          edgeHex: 0xfb923c,
          plugged: true,
          labelSide: -1
        });
        buildCompositionPipe([[13.5, -0.3, 2.2], [12.6, -0.3, 1.2], [12.2, -0.3, 0.0]], 0x22d3ee, 0.42, 3);

      } else if (state.preset === 'worker_connector') {
        buildInterfacePedestal({
          id: 'IDataSourceNavigator',
          label: 'IDataSourceNavigator',
          sub: '数据源导航契约底座',
          pos: [-10.0, -4.1, 0.0],
          size: [12.4, 1.3, 3.6],
          colorHex: 0x0369a1,
          edgeHex: 0x38bdf8,
          maxPins: 8,
          labelSide: -1
        });
        buildInterfacePedestal({
          id: 'WorkerBase',
          label: 'WorkerBase (抽象基类)',
          sub: 'fillBuffer=0 · builder_ · registerBufferPool',
          pos: [-10.0, -0.2, 0.0],
          size: [12.6, 1.4, 3.6],
          colorHex: 0x4338ca,
          edgeHex: 0x818cf8,
          maxPins: 6,
          labelSide: -1
        });
        buildInheritanceLink([-10.0, -3.3, 0.0], [-10.0, -1.0, 0.0], true);

        buildConcreteClassCartridge({
          id: 'FFmpegDecodeWorker',
          label: 'FFmpegDecodeWorker',
          sub: 'taco 硬解 / 软解实现',
          pos: [-14.8, 3.6, 0.0],
          size: [4.3, 2.3, 2.6],
          colorHex: 0x1e40af,
          edgeHex: 0x60a5fa,
          plugged: true,
          labelSide: 1
        });
        buildConcreteClassCartridge({
          id: 'FfmpegPacketRecorderWorker',
          label: 'PacketRecorderWorker',
          sub: '抽包不解码 · PACKET_VIDEO',
          pos: [-5.4, 3.6, 0.0],
          size: [4.3, 2.3, 2.6],
          colorHex: 0x065f46,
          edgeHex: 0x34d399,
          plugged: true,
          labelSide: 1
        });
        buildInheritanceLink([-14.8, 0.6, 0.0], [-14.8, 2.4, 0.0], true);
        buildInheritanceLink([-5.4, 0.6, 0.0], [-5.4, 2.4, 0.0], true);

        buildConcreteClassCartridge({
          id: 'Connector',
          label: 'Connector (拓扑路由)',
          sub: 'Mode × SourceKind -> I*Source',
          pos: [2.2, 0.5, 0.0],
          size: [5.2, 2.4, 2.8],
          colorHex: 0x0284c7,
          edgeHex: 0x38bdf8,
          plugged: true,
          labelSide: 1
        });
        buildConcreteClassCartridge({
          id: 'BufferPool',
          label: 'BufferPool (调度器)',
          sub: 'free_queue_ ⇄ filled_queue_',
          pos: [2.2, -3.8, 0.0],
          size: [5.2, 2.0, 2.8],
          colorHex: 0x92400e,
          edgeHex: 0xfbbf24,
          plugged: true,
          labelSide: -1
        });
        buildInterfacePedestal({
          id: 'IBufferConsumer',
          label: 'IBufferConsumer (策略接口)',
          sub: 'consume(buffers, idx) = 0',
          pos: [12.0, -0.2, 0.0],
          size: [7.6, 1.4, 3.4],
          colorHex: 0x6d28d9,
          edgeHex: 0xc084fc,
          maxPins: 6,
          labelSide: -1
        });
        buildConcreteClassCartridge({
          id: 'MultiWorkerProductionLine',
          label: 'MultiWorkerProductionLine',
          sub: 'Build/Run 分离 · WorkerGroupRuntime',
          pos: [12.0, 3.6, 0.0],
          size: [5.6, 2.3, 2.6],
          colorHex: 0x581c87,
          edgeHex: 0xe879f9,
          plugged: true,
          labelSide: 1
        });

        buildCompositionPipe([[-3.7, -0.2, 0.0], [-0.4, 0.5, 0.0]], 0x38bdf8, 0.4, 2);
        buildCompositionPipe([[2.2, -0.7, 0.0], [2.2, -2.8, 0.0]], 0xf59e0b, 0.4, 2);
        buildCompositionPipe([[4.8, -3.8, 0.0], [8.2, -0.2, 0.0]], 0x10b981, 0.4, 2);
        buildCompositionPipe([[9.2, 3.6, 0.0], [4.8, 0.8, 0.0]], 0xa855f7, 0.35, 2);

      } else if (state.preset === 'vendor_hal') {
        const hals = [
          { id: 'IDecoderVendorExtension', pos: [-12.6, -2.0, 0], sub: 'codecName / resolvePhysicalAddress / PP', side: -1 },
          { id: 'IEncoderVendorExtension', pos: [-4.2, -2.0, 0], sub: '硬编扩展接口', side: 1 },
          { id: 'IMemoryProvider', pos: [4.2, -2.0, 0], sub: 'allocate / deallocate / getCapabilities', side: 1 },
          { id: 'IBufferPoolBuilder', pos: [12.6, -2.0, 0], sub: 'allocatePoolWithBuffers / injectBuffer', side: -1 }
        ];
        hals.forEach(h => {
          buildInterfacePedestal({
            id: h.id,
            label: h.id,
            sub: h.sub,
            pos: h.pos,
            size: [6.8, 1.35, 3.4],
            colorHex: 0x0e7490,
            edgeHex: 0x22d3ee,
            maxPins: 6,
            labelSide: h.side
          });
        });
        buildConcreteClassCartridge({
          id: 'WorkerBase',
          label: 'WorkerBase (持有 builder_)',
          sub: 'unique_ptr<IBufferPoolBuilder>',
          pos: [12.6, 2.4, 0],
          size: [5.4, 2.2, 2.6],
          colorHex: 0x312e81,
          edgeHex: 0x818cf8,
          plugged: true,
          labelSide: 1
        });
        buildConcreteClassCartridge({
          id: 'FFmpegDecodeWorker',
          label: 'FFmpegDecodeWorker (调 HAL)',
          sub: '通过 IDecoderVendorExtension 解耦',
          pos: [-12.6, 2.4, 0],
          size: [5.4, 2.2, 2.6],
          colorHex: 0x1e40af,
          edgeHex: 0x60a5fa,
          plugged: true,
          labelSide: 1
        });
        buildCompositionPipe([[-12.6, 1.3, 0], [-12.6, -1.2, 0]], 0x38bdf8, 0.35, 2);
        buildCompositionPipe([[12.6, 1.3, 0], [12.6, -1.2, 0]], 0xf59e0b, 0.35, 2);
        buildCompositionPipe([[9.2, -2.0, 0], [7.6, -2.0, 0]], 0x10b981, 0.35, 2);

      } else {
        // full_panorama
        buildInterfacePedestal({ id: 'IDataSourceNavigator', label: 'IDataSourceNavigator', sub: '20 接口基座', pos: [-13.5, -4.4, 0], size: [18.5, 1.3, 3.6], colorHex: 0x0369a1, edgeHex: 0x38bdf8, maxPins: 8, labelSide: -1 });
        buildInterfacePedestal({ id: 'IEncodedPacketSource', label: 'IEncodedPacketSource', sub: 'acquire/commit/cancel', pos: [-19.5, -0.5, 0], size: [6.8, 1.25, 3.2], colorHex: 0xb45309, edgeHex: 0xfbbf24, maxPins: 4, labelSide: -1 });
        buildInterfacePedestal({ id: 'IRawFrameSource', label: 'IRawFrameSource', sub: 'readRawFrame/ByPts', pos: [-7.5, -0.5, 0], size: [6.4, 1.25, 3.2], colorHex: 0x0e7490, edgeHex: 0x22d3ee, maxPins: 4, labelSide: 1 });
        buildInheritanceLink([-19.5, -3.6, 0], [-19.5, -1.2, 0], true);
        buildInheritanceLink([-7.5, -3.6, 0], [-7.5, -1.2, 0], true);

        buildConcreteClassCartridge({ id: 'EncodedPacketSourceFromBuffer', label: 'FromBuffer', sub: '1:N 发布订阅', pos: [-19.5, 3.2, 0], size: [4.6, 2.0, 2.4], colorHex: 0x065f46, edgeHex: 0x34d399, plugged: true, labelSide: 1 });
        buildConcreteClassCartridge({ id: 'RawFrameSourceFromFile', label: 'RawFromFile', sub: 'YUV/RGB 读盘', pos: [-7.5, 3.2, 0], size: [4.6, 2.0, 2.4], colorHex: 0x1e40af, edgeHex: 0x60a5fa, plugged: true, labelSide: 1 });
        buildInheritanceLink([-19.5, 0.3, 0], [-19.5, 2.2, 0], true);
        buildInheritanceLink([-7.5, 0.3, 0], [-7.5, 2.2, 0], true);

        buildInterfacePedestal({ id: 'WorkerBase', label: 'WorkerBase', sub: 'fillBuffer=0 + builder_', pos: [4.2, -4.4, 0], size: [8.4, 1.3, 3.4], colorHex: 0x4338ca, edgeHex: 0x818cf8, maxPins: 5, labelSide: -1 });
        buildConcreteClassCartridge({ id: 'FFmpegDecodeWorker', label: 'FFmpegDecodeWorker', sub: '解码生产者', pos: [4.2, -0.3, 0], size: [4.8, 2.1, 2.4], colorHex: 0x1e40af, edgeHex: 0x60a5fa, plugged: true, labelSide: -1 });
        buildInheritanceLink([4.2, -3.6, 0], [4.2, -1.4, 0], true);
        buildConcreteClassCartridge({ id: 'Connector', label: 'Connector', sub: '1:1 / 1:N 装配', pos: [4.2, 3.4, 0], size: [4.8, 2.0, 2.4], colorHex: 0x0284c7, edgeHex: 0x38bdf8, plugged: true, labelSide: 1 });
        buildConcreteClassCartridge({ id: 'BufferPool', label: 'BufferPool', sub: 'free ⇄ filled 队列', pos: [15.5, -4.2, 0], size: [5.0, 2.0, 2.6], colorHex: 0x92400e, edgeHex: 0xfbbf24, plugged: true, labelSide: -1 });
        buildInterfacePedestal({ id: 'IBufferConsumer', label: 'IBufferConsumer', sub: 'consume=0 消费策略', pos: [15.5, -0.3, 0], size: [6.4, 1.3, 3.2], colorHex: 0x6d28d9, edgeHex: 0xc084fc, maxPins: 5, labelSide: -1 });
        buildConcreteClassCartridge({ id: 'MultiWorkerProductionLine', label: 'MultiWorkerProductionLine', sub: 'Build/Run 编排', pos: [15.5, 3.4, 0], size: [5.6, 2.1, 2.4], colorHex: 0x581c87, edgeHex: 0xe879f9, plugged: true, labelSide: 1 });

        buildCompositionPipe([[1.8, -0.3, 0], [-16.1, -0.5, 0]], 0xf59e0b, 0.4, 2);
        buildCompositionPipe([[6.6, -0.3, 0], [13.0, -4.2, 0]], 0x10b981, 0.4, 2);
        buildCompositionPipe([[15.5, -3.1, 0], [15.5, -1.0, 0]], 0xa855f7, 0.4, 2);
      }

      selectClass(state.selectedClassId);
    }

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    renderer.domElement.addEventListener('click', (ev) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (!hits.length) return;
      const ud = hits[0].object.userData || {};
      if (ud.kind === 'pin') {
        selectPin(ud.classId, ud.method, ud.isOverride);
      } else if (ud.kind === 'class') {
        if (ud.switchTarget === 'packet' && ud.classId !== state.packetBinding) {
          state.packetBinding = ud.classId;
          state.selectedClassId = ud.classId;
          rebuildScene();
        } else if (ud.switchTarget === 'raw' && ud.classId !== state.rawBinding) {
          state.rawBinding = ud.classId;
          state.selectedClassId = ud.classId;
          rebuildScene();
        } else {
          selectClass(ud.classId);
        }
      } else if (ud.kind === 'field' && ud.classId) {
        selectClass(ud.classId);
      }
    });

    const tmpWorld = new THREE.Vector3();
    const tmpAnchor = new THREE.Vector3();

    function projectLabels() {
      if (!state.showLabels) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const pm = PRESET_META[state.preset] || PRESET_META.datasource_poly;
      const refD = Math.hypot(pm.cam[0] - pm.target[0], pm.cam[1] - pm.target[1], pm.cam[2] - pm.target[2]);
      const curD = camera.position.distanceTo(controls.target);
      const lz = Math.max(0.72, Math.min(1.9, Math.pow(refD / Math.max(6, curD), 0.72)));
      labelsLayer.style.setProperty('--lbl-zoom', lz.toFixed(3));

      labelEntries.forEach(entry => {
        tmpWorld.copy(entry.labelWorld).project(camera);
        if (tmpWorld.z > 1) {
          entry.el.style.display = 'none';
          entry.lineEl.style.display = 'none';
          entry.dotEl.style.display = 'none';
          return;
        }
        const sx = (tmpWorld.x * 0.5 + 0.5) * w;
        const sy = (-tmpWorld.y * 0.5 + 0.5) * h;
        entry.el.style.display = 'block';
        entry.el.style.left = `${sx.toFixed(1)}px`;
        entry.el.style.top = `${sy.toFixed(1)}px`;
        entry.el.style.transform = entry.labelSide < 0 ? 'translate(-50%, 0%)' : 'translate(-50%, -100%)';

        tmpAnchor.copy(entry.anchorWorld).project(camera);
        const ax = (tmpAnchor.x * 0.5 + 0.5) * w;
        const ay = (-tmpAnchor.y * 0.5 + 0.5) * h;
        const lit = entry.el.classList.contains('focused');
        entry.lineEl.style.display = 'block';
        entry.dotEl.style.display = 'block';
        entry.lineEl.setAttribute('x1', ax.toFixed(1));
        entry.lineEl.setAttribute('y1', ay.toFixed(1));
        entry.lineEl.setAttribute('x2', sx.toFixed(1));
        entry.lineEl.setAttribute('y2', sy.toFixed(1));
        entry.lineEl.setAttribute('stroke', lit ? '#fbbf24' : 'rgba(56, 189, 248, 0.72)');
        entry.lineEl.setAttribute('stroke-width', lit ? '2.0' : '1.2');
        entry.dotEl.setAttribute('cx', ax.toFixed(1));
        entry.dotEl.setAttribute('cy', ay.toFixed(1));
        entry.dotEl.setAttribute('fill', lit ? '#fde047' : '#38bdf8');
      });
    }

    function tickFrame(nowMs) {
      if (!state.booted) return;
      controls.update();
      const tSec = (nowMs || performance.now()) * 0.001;
      flowParticles.forEach(fp => {
        fp.mesh.position.copy(fp.curve.getPointAt((tSec * fp.speed + fp.offset) % 1.0));
      });
      projectLabels();
      renderer.render(scene, camera);
    }

    function syncSize() {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    rebuildScene();

    global._auditClassRoleLayout = function () {
      const rect = container.getBoundingClientRect();
      const boxes = [];
      const clipped = [];
      labelsLayer.querySelectorAll('.node-label').forEach(el => {
        if (el.style.display === 'none') return;
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) return;
        const id = el.dataset.nodeId;
        if (r.left < rect.left || r.right > rect.right || r.top < rect.top || r.bottom > rect.bottom) {
          clipped.push({ id, left: Math.round(r.left - rect.left), right: Math.round(r.right - rect.left) });
        }
        boxes.push({ id, rect: r });
      });
      const overlaps = [];
      for (let i = 0; i < boxes.length; i++) {
        for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i].rect, b = boxes[j].rect;
          const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
          const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
          if (ox > 4 && oy > 4) {
            overlaps.push({ a: boxes[i].id, b: boxes[j].id, ox: Math.round(ox), oy: Math.round(oy) });
          }
        }
      }
      return { preset: state.preset, packetBinding: state.packetBinding, labelCount: boxes.length, clipped, overlaps };
    };

    return {
      state,
      setPreset: (p) => { if (PRESET_META[p]) { state.preset = p; state.userCameraDirty = false; rebuildScene(); } },
      togglePacketBinding: () => {
        state.packetBinding = state.packetBinding === 'EncodedPacketSourceFromBuffer'
          ? 'EncodedPacketSourceFromFile'
          : 'EncodedPacketSourceFromBuffer';
        state.selectedClassId = state.packetBinding;
        rebuildScene();
        return state.packetBinding;
      },
      toggleRawBinding: () => {
        state.rawBinding = state.rawBinding === 'RawFrameSourceFromBuffer'
          ? 'RawFrameSourceFromFile'
          : 'RawFrameSourceFromBuffer';
        state.selectedClassId = state.rawBinding;
        rebuildScene();
        return state.rawBinding;
      },
      focusClass: (cid) => { selectClass(cid); },
      togglePins: () => { state.showPins = !state.showPins; rebuildScene(); return state.showPins; },
      resetCamera: () => { state.userCameraDirty = false; rebuildScene(); },
      syncSize,
      tickFrame
    };
  }

  global.mountCppClassRole3D = mountCppClassRole3D;
})(typeof window !== 'undefined' ? window : globalThis);
