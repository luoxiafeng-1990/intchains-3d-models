// =====================================================================
// libenc24_tab1_causality.js
// Tab 1: Canonical 4-Zone Driver x VFS x cdev_map x Live Shell Scene
// 1:1 Causal TimelineCodeBeatSync (S0..S7, sub-beats 1/3..3/3)
// Zero future-line spoilers, zero '$' commands in Live Shell,
// EdgesGeometry boxes only (never wireframe over text), dblclick pin!
// =====================================================================
(function () {
  "use strict";

  const M = window.LIBENC24_MANIFEST || window.LIBENC24_SOURCE_MANIFEST || { snippets: {} };
  const PREFABS = window.CodeExplainer3DPrefabs || {};
  const bridge = window.DMA_HEAP_3D_BRIDGE || {};
  const ttHelper = window._libencTooltip || {};
  const escHtml = bridge.escHtml || (s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])));
  const inspectMeta = bridge.inspectMeta || (() => {});

  const t1Host = document.getElementById("canvas-host");
  const t1Layer = document.getElementById("label-layer");
  const t1Svg = document.getElementById("t1-leader-svg");
  const logBox = document.getElementById("event-log");
  if (!t1Host || !t1Layer) return;

  const T1_TREE_X = -28.6;
  const T1_VFS_CX = -8.6;
  const T1_MAP_X = 5.4;
  const T1_SHELL_X = 17.5, T1_SHELL_Y = 0.2, T1_SHELL_W = 12.6, T1_SHELL_H = 24.4, T1_SHELL_D = 0.66;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050a14);
  scene.fog = new THREE.FogExp2(0x050a14, 0.0014);

  const w0 = Math.max(1, t1Host.clientWidth), h0 = Math.max(1, t1Host.clientHeight);
  const camera = new THREE.PerspectiveCamera(42, w0 / h0, 0.1, 260);
  camera.position.set(-0.2, -1.2, 86.0);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w0, h0);
  t1Host.appendChild(renderer.domElement);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.target.set(-0.2, -1.5, 0.0);
  let t1UserCameraDirty = false;
  controls.addEventListener("start", () => { t1UserCameraDirty = true; });
  renderer.domElement.addEventListener("wheel", () => { t1UserCameraDirty = true; }, { passive: true });
  const t1FwdWheel = el => {
    if (!el || !renderer) return;
    el.addEventListener("wheel", ev => {
      const shBody = ev.target.closest(".t4-sh-body");
      if (shBody && shBody.scrollHeight > shBody.clientHeight + 2) return;
      ev.preventDefault();
      renderer.domElement.dispatchEvent(new WheelEvent("wheel", {
        deltaX: ev.deltaX, deltaY: ev.deltaY, deltaZ: ev.deltaZ, deltaMode: ev.deltaMode,
        clientX: ev.clientX, clientY: ev.clientY, ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey, bubbles: false, cancelable: true
      }));
    }, { passive: false });
  };
  t1FwdWheel(t1Layer);
  t1FwdWheel(document.getElementById("t1-shell-card"));

  scene.add(new THREE.AmbientLight(0xf1f5f9, 1.16));
  const dl = new THREE.DirectionalLight(0xffffff, 1.25);
  dl.position.set(14, 24, 22);
  scene.add(dl);
  const rim = new THREE.DirectionalLight(0x38bdf8, 0.48);
  rim.position.set(-22, 14, -12);
  scene.add(rim);
  const grid = new THREE.GridHelper(84, 42, 0x1e3a5f, 0x0f172a);
  grid.position.set(0, -14.6, 0);
  scene.add(grid);

  const rootGroup = new THREE.Group();
  const pipeGroup = new THREE.Group();
  const shellGroup = new THREE.Group();
  scene.add(rootGroup, pipeGroup, shellGroup);

  let shellMesh = null;
  let labels = [];
  let interactables = [];
  let showLabels = true;
  let curStep = -1; // -1 = panorama, 0..7 = causal steps
  let curBeat = 0;
  let playTimer = null;
  let codeDismissed = false;
  let t1ClickTimer = null;

  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();

  function addLog(msg) {
    if (!logBox) return;
    const div = document.createElement("div");
    div.className = "log-line";
    div.textContent = `[${new Date().toTimeString().slice(0, 8)}] ${msg}`;
    logBox.prepend(div);
    while (logBox.children.length > 26) logBox.removeChild(logBox.lastChild);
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
    if (!showLabels) el.style.display = "none";

    if (meta) {
      el.addEventListener("pointerenter", (e) => ttHelper.showRichTooltip && ttHelper.showRichTooltip(meta, e, "🔬 单击锁右侧详情 · 双击固定卡片", false));
      el.addEventListener("pointermove", (e) => { if (!(window._ttPin && window._ttPin.pinned)) ttHelper.showRichTooltip && ttHelper.showRichTooltip(meta, e, "🔬 单击锁右侧详情 · 双击固定卡片", false); });
      el.addEventListener("pointerleave", () => ttHelper.hideRichTooltip && ttHelper.hideRichTooltip(false));
      el.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        if (t1ClickTimer) { clearTimeout(t1ClickTimer); t1ClickTimer = null; }
        window._togglePinTooltip && window._togglePinTooltip("t1:" + (o.nodeId || text), () =>
          ttHelper.showRichTooltip && ttHelper.showRichTooltip(meta, e, "📌 已固定 · 再次双击取消", true)
        );
      });
    }
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      if (t1ClickTimer) clearTimeout(t1ClickTimer);
      t1ClickTimer = setTimeout(() => {
        t1ClickTimer = null;
        if (o.onClick) o.onClick();
        if (meta) inspectMeta(meta, el);
        labels.forEach((l) => l.el.classList.toggle("chain-lit", l.el === el));
        const chkModal = document.getElementById("chk-auto-cdev-modal");
        if (meta && (meta.isCdev || meta.structId === "cdev") && (!chkModal || chkModal.checked)) {
          if (window.libencOpenCdevModal) window.libencOpenCdevModal();
        }
      }, 175);
    });
    t1Layer.appendChild(el);

    if (meta && mesh) {
      mesh.userData.t1Meta = meta;
      mesh.userData.t1OnClick = o.onClick || null;
      interactables.push(mesh);
    }

    let lineEl = null, dotEl = null;
    if (t1Svg && !o.noLeader) {
      lineEl = document.createElementNS("http://www.w3.org/2000/svg", "line");
      dotEl = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dotEl.setAttribute("r", "2.6");
      t1Svg.appendChild(lineEl);
      t1Svg.appendChild(dotEl);
    }
    labels.push({
      mesh, el,
      dx: o.dx || 0,
      dy: o.dy || 0,
      yOffset: o.yOffset || 0,
      lineEl, dotEl,
      anchorCfg: o.anchorCfg || null
    });
  }

  function makeArchedPipe(mA, mB, col, radius, liftY) {
    if (!mA || !mB) return;
    const p1 = new THREE.Vector3(), p2 = new THREE.Vector3();
    mA.updateWorldMatrix(true, false);
    mB.updateWorldMatrix(true, false);
    mA.getWorldPosition(p1);
    mB.getWorldPosition(p2);
    if (p1.distanceToSquared(p2) < 0.04) return;
    const mid = new THREE.Vector3().lerpVectors(p1, p2, 0.5);
    mid.y += (liftY !== undefined ? liftY : 2.1);
    mid.z += 1.6;
    const curve = new THREE.CatmullRomCurve3([p1, mid, p2]);
    const r = radius || 0.055;
    const mat = new THREE.MeshStandardMaterial({ color: col || 0x38bdf8, emissive: col || 0x38bdf8, emissiveIntensity: 0.55, transparent: true, opacity: 0.9 });
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, r, 8, false), mat);
    const tan = curve.getTangent(0.86).normalize();
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r * 3.0, Math.max(0.28, r * 7.4), 10), mat);
    cone.position.copy(curve.getPoint(0.86));
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
    tube.add(cone);
    pipeGroup.add(tube);
  }

  function getSnip(key, fallbackLines, path, func) {
    const s = M.snippets && M.snippets[key];
    if (s && s.lines) return { path: s.path, func: s.func, lines: s.lines };
    return { path: path || "linux_reference/kernel_module/hx280enc.c", func: func || key, lines: fallbackLines || [] };
  }

  // Exit snippet verified from hx280enc.c:405-423 & :520-524
  const EXIT_SNIP_LINES = [
    [419, "    device_destroy(g_venc_class, hx280enc_data->devt);"],
    [520, "static void venc_chrdev_exit(void) {"],
    [522, "    unregister_chrdev_region(MKDEV(hx280enc_major, 0), VENC_DEV_NUM_MAX);"],
    [523, "    class_destroy(g_venc_class);"],
    [524, "}"]
  ];

  // ===================================================================
  // STRICT 1:1 CODE-BEAT STATE SPECIFICATION (S0..S7 + -1 PANORAMA)
  // Zero future-line spoilers: each sub-beat changes ONLY what ran!
  // ===================================================================
  const VFS_ROW_HX0 = { key: "hx2800", path: "/dev/\nhx2800", rdev: "249:0", present: false, active: false, hasFile: false };
  const VFS_ROW_HX1 = { key: "hx2801", path: "/dev/\nhx2801", rdev: "249:1", present: false, active: false, hasFile: false };
  const VFS_ROW_MEM = { key: "mem",    path: "/dev/\nmem (MMIO)", rdev: "1:1", present: true, active: false, hasFile: false, fopsName: "&memory_fops" };

  function mkRows(o) {
    return [
      Object.assign({}, VFS_ROW_HX0, o.hx0 || {}),
      Object.assign({}, VFS_ROW_HX1, o.hx1 || {}),
      Object.assign({}, VFS_ROW_MEM, o.mem || {})
    ];
  }

  const T1_STEPS = [
    {
      id: "S0", label: "S0:hx280enc_init()", shortLbl: "S0:init+umap建class",
      snipKey: "hx_init",
      beats: [
        {
          tag: "1/4 alloc_chrdev",
          hl: [501, 507],
          note: "insmod hwenc.ko 首先调用 venc_chrdev_init() → alloc_chrdev_region(&devt, 0, 2)：向 chrdevs[249] 登记 2 个保留号，此时尚无 class、尚无 cdev 柱、尚无 /dev/hx2800！",
          sig: "ret = alloc_chrdev_region(&devt, 0, 2, \"hx280\") → hx280enc_major = 249",
          vfs: { stage: "rows_custom", rows: mkRows({ mem: { present: true } }) },
          cdev: { mode: "reserve", major: 249, lit: "reserve", reserveTxt: "chrdevs[249]占号\n(0柱·尚无fops)", fopsName: "&hx280enc_fops", mMidLbl: "M226: &drm_fops [card0]" },
          anon: { state: "idle", emptyText: "(尚未打开设备\neventfd=0 · dmabuf=0)" },
          xa: { slots: 0, litIdx: -1, headerLabel: "H1 双核与SysV Sem\n(静态核槽 · 等probe)" },
          shell: {
            badge: "S0 1/4 · insmod 占主号", badgeCls: "warn",
            dev: ["  /dev/mem (1:1)"],
            sys: [],
            proc: ["+ /proc/devices/249 hx280"]
          }
        },
        {
          tag: "2/4 class_create",
          hl: [509],
          note: "g_venc_class = class_create(\"hx280\") 在 /sys/class/ 建空目录等待 device_create()；此时 cdev_map probes[249] 仍为 0 柱！",
          sig: "g_venc_class = class_create(VENC_MODULE_NAME)",
          vfs: { stage: "rows_custom", litClass: true, rows: mkRows({ mem: { present: true } }) },
          cdev: { mode: "reserve", major: 249, reserveTxt: "chrdevs[249]占号\n(0柱·等probe)" },
          anon: { state: "idle", emptyText: "(尚无匿名fd)" },
          xa: { slots: 0, litIdx: -1, headerLabel: "H1 双核与SysV Sem\n(静态核槽 · 等probe)" },
          shell: {
            badge: "S0 2/4 · class_create", badgeCls: "warn",
            dev: ["  /dev/mem (1:1)"],
            sys: ["+ /sys/class/hx280/"],
            proc: ["  /proc/devices/249 hx280"]
          }
        },
        {
          tag: "3/4 venc_umap_init",
          snipKey: "hx_umap_init",
          hl: [559, 566, 570],
          note: "hx280enc_init() 第 612 行接着调用 venc_umap_init()：通过 umap_init({.module_name=\"venc\"}) 与 umap_entry_register 注册 h264/frame_rate 与 jpeg/frame_rate 节点！",
          sig: "venc_umap_init() → /proc/umap/venc/{h264,jpeg}/frame_rate",
          vfs: { stage: "rows_custom", rows: mkRows({ mem: { present: true } }) },
          cdev: { mode: "reserve", major: 249, reserveTxt: "chrdevs[249]占号\n(UMAP已就绪)" },
          anon: { state: "idle", emptyText: "(尚无匿名fd)" },
          xa: { slots: 0, litIdx: -1, headerLabel: "H1 双核与SysV Sem\n(静态核槽 · 等probe)" },
          shell: {
            badge: "S0 3/4 · venc_umap_init", badgeCls: "warn",
            dev: ["  /dev/mem (1:1)"],
            sys: ["  /sys/class/hx280/"],
            proc: ["  /proc/devices/249 hx280", "+ /proc/umap/venc/h264/frame_rate", "+ /proc/umap/venc/jpeg/frame_rate"]
          }
        },
        {
          tag: "4/4 platform_drv",
          snipKey: "hx_init",
          hl: [618],
          note: "hx280enc_init() 第 618 行注册 hx280enc_driver，触发与 ea65xx.dtsi 中 venc0@0xc900_0000 与 venc1@0xc910_0000 的 compatible=\"hx280enc,v1h6\" 匹配。",
          sig: "platform_driver_register(&hx280enc_driver) → 匹配 dts compatible",
          vfs: { stage: "rows_custom", rows: mkRows({ mem: { present: true } }) },
          cdev: { mode: "reserve", major: 249, reserveTxt: "chrdevs[249]占号\n(匹配DTS中)" },
          anon: { state: "idle", emptyText: "(等待probe+EWLInit)" },
          xa: { slots: 0, litIdx: -1, headerLabel: "DT 匹配队列\n(静态核槽 · 待probe)" },
          shell: {
            badge: "S0 4/4 · 驱动总线就绪",
            dev: ["  /dev/mem (1:1)"],
            sys: ["  /sys/class/hx280/", "+ /sys/bus/platform/drivers/hx280enc"],
            proc: ["  /proc/devices/249 hx280", "  /proc/umap/venc/h264/frame_rate", "  /proc/umap/venc/jpeg/frame_rate"]
          }
        }
      ]
    },
    {
      id: "S1", label: "S1:probe0(venc0)", shortLbl: "S1:probe0(hx2800)",
      snipKey: "hx_cdev",
      beats: [
        {
          tag: "1/3 irq+sysreg",
          snipKey: "hx_probe",
          hl: [341, 345, 356, 374, 379],
          note: "probe(venc0): 映射 iomem 0xc900_0000、sysreg 0xc9f0_0020 写入 share_mem=1，开 500MHz bus_clk，申请 PLIC IRQ135，ReserveIO + ResetAsic！此时 /dev/hx2800 仍未出现。",
          sig: "hx280enc_probe(venc0@0xc900_0000): sysreg+IRQ135",
          vfs: { stage: "rows_custom", rows: mkRows({ mem: { present: true } }) },
          cdev: { mode: "reserve", major: 249, reserveTxt: "chrdevs[249]\nCore0硬件已就绪" },
          anon: { state: "idle", emptyText: "(cdev尚未添加)" },
          xa: { slots: 1, litIdx: 0, headerLabel: "H1 双核与SysV Sem\n(静态核槽 · Core0就绪)", opsNames: ["Core0 0xc900_0000 IRQ135 ★", "Core1 (待probe)", "sysreg0: 0xc9f0_0020 (share=1)", "sysreg1 (未初始化)"] },
          shell: {
            badge: "S1 1/3 · Core0 硬件唤醒", badgeCls: "warn",
            dev: ["  /dev/mem (1:1)"],
            sys: ["  /sys/class/hx280/", "  /sys/bus/platform/drivers/hx280enc"],
            proc: ["  /proc/devices/249 hx280", "+ /proc/interrupts/135 venc0", "+ /proc/iomem/c900_0000-c900_04af venc0"]
          }
        },
        {
          tag: "2/3 cdev_add(249:0)",
          hl: [384, 388, 390],
          note: "cdev_init 绑上 hx280enc_fops 后调用 cdev_add(&cdev, MKDEV(249,0), 1)：cdev_map 终于挂上第 1 根柱子(249:0)，注意 devtmpfs 里依然没有 /dev/hx2800！",
          sig: "cdev_init(&data->cdev, &hx280enc_fops); cdev_add(..., MKDEV(249,0), 1);",
          vfs: { stage: "rows_custom", rows: mkRows({ mem: { present: true } }) },
          cdev: { mode: "pillar1", major: 249, minorCnt: 1, slotCount: 2, lit: "pillar0", litIdx: 0, fopsName: "&hx280enc_fops" },
          anon: { state: "idle", idleTxt: "(等待 device_create)" },
          xa: { slots: 1, litIdx: 0, opsNames: ["Core0: cdev(249:0)已入cdev_map", "Core1 (待probe)", "sysreg0: 0xc9f0_0020", "sysreg1 (空)"] },
          shell: {
            badge: "S1 2/3 · cdev_add 入桶", badgeCls: "warn",
            dev: ["  /dev/mem (1:1)"],
            sys: ["  /sys/class/hx280/"],
            proc: ["  /proc/devices/249 hx280enc", "  /proc/interrupts/135 venc0"]
          }
        },
        {
          tag: "3/3 dev_create(hx0)",
          hl: [397],
          note: "device_create() 通知 devtmpfsd 创造 /dev/hx2800 dentry 与 inode(i_rdev=249:0)——现在 ls /dev/hx2800 可见！而 struct file 仍为空(还没 open)。",
          sig: "device_create(g_venc_class, NULL, MKDEV(249,0), NULL, \"hx2800\")",
          vfs: { stage: "rows_custom", rows: mkRows({ hx0: { present: true, active: true }, mem: { present: true } }) },
          cdev: { mode: "pillar1", major: 249, minorCnt: 1, slotCount: 2, litIdx: 0, fopsName: "&hx280enc_fops" },
          anon: { state: "idle", idleTxt: "(尚未open → 无eventfd)" },
          xa: { slots: 1, litIdx: 0, opsNames: ["Core0 0xc900_0000 (hx2800)", "Core1 (待probe)", "sysreg0: 0xc9f0_0020", "sysreg1 (空)"] },
          shell: {
            badge: "S1 3/3 · /dev/hx2800 出生!",
            dev: ["+ /dev/hx2800 (249:0)", "  /dev/mem (1:1)"],
            sys: ["+ /sys/class/hx280/hx2800/uevent", "+ /sys/dev/char/249:0 -> ../../devices/platform/c9000000.hx280enc"],
            proc: ["  /proc/devices/249 hx280enc", "  /proc/interrupts/135 venc0"]
          }
        }
      ]
    },
    {
      id: "S2", label: "S2:probe1(venc1)", shortLbl: "S2:probe1(hx2801)",
      snipKey: "hx_cdev",
      beats: [
        {
          tag: "1/2 cdev_add(249:1)",
          hl: [384, 388, 390],
          note: "第 2 个 DTS 节点 venc1@0xc910_0000 触发 probe：申请 IRQ137 并以 MKDEV(249,1) 向 probes[249] 追加第 2 根 cdev 柱，两柱共用 &hx280enc_fops！",
          sig: "cdev_add(&hx280enc_data->cdev, MKDEV(249, 1), 1) + IRQ137",
          vfs: { stage: "rows_custom", rows: mkRows({ hx0: { present: true }, mem: { present: true } }) },
          cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, lit: "pillar0", litIdx: 1, fopsName: "&hx280enc_fops" },
          anon: { state: "idle", idleTxt: "(等待device_create hx2801)" },
          xa: { slots: 2, litIdx: 1, opsNames: ["Core0 0xc900_0000 IRQ135", "Core1 0xc910_0000 IRQ137 ★", "sysreg0: 0xc9f0_0020", "sysreg1: 0xc9f0_0420 ★"] },
          shell: {
            badge: "S2 1/2 · Core1 cdev 入桶", badgeCls: "warn",
            dev: ["  /dev/hx2800 (249:0)", "  /dev/mem (1:1)"],
            sys: ["  /sys/class/hx280/hx2800/uevent", "  /sys/dev/char/249:0 -> venc0"],
            proc: ["+ /proc/interrupts/137 venc1", "+ /proc/iomem/c910_0000-c910_04af venc1"]
          }
        },
        {
          tag: "2/2 dev_create(hx1)",
          hl: [397],
          note: "创建 /dev/hx2801 (249:1)！双编码核设备节点在 devtmpfs 就位，VFS 第 3 列 struct file 仍为 NULL 等待用户态 open()。",
          sig: "device_create(g_venc_class, NULL, MKDEV(249,1), NULL, \"hx2801\")",
          vfs: { stage: "rows_custom", rows: mkRows({ hx0: { present: true }, hx1: { present: true, active: true }, mem: { present: true } }) },
          cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, litIdx: 1, fopsName: "&hx280enc_fops" },
          anon: { state: "idle", idleTxt: "(尚未open → 无eventfd)" },
          xa: { slots: 2, litIdx: 1, opsNames: ["Core0 0xc900_0000 (249:0)", "Core1 0xc910_0000 (249:1)", "sysreg0: 0xc9f0_0020", "sysreg1: 0xc9f0_0420"] },
          shell: {
            badge: "S2 2/2 · 双核节点就绪",
            dev: ["  /dev/hx2800 (249:0)", "+ /dev/hx2801 (249:1)", "  /dev/mem (1:1)"],
            sys: ["  /sys/class/hx280/hx2800/uevent", "+ /sys/class/hx280/hx2801/uevent", "+ /sys/dev/char/249:1 -> venc1"],
            proc: ["  /proc/devices/249 hx280enc", "  /proc/interrupts/135 venc0", "  /proc/interrupts/137 venc1"]
          }
        }
      ]
    },
    {
      id: "S3", label: "S3:EWLInit(mem→core→SIGIO)", shortLbl: "S3:EWLInit实序",
      snipKey: "ewl_init",
      beats: [
        {
          tag: "1/3 mem+Allocator",
          snipKey: "ewl_init",
          hl: [442, 458],
          note: "EWLInit() 实际先 open(\"/dev/mem\", O_RDWR|O_SYNC)（因为 hx280enc_mmap 返回 -EINVAL），并在 USE_TACOSYS=1 时创建 CreateDmabufHeapBufferAllocator() 句柄；此时尚未打开 /dev/hx280N，也未分配 dmabuf！",
          sig: "fd_mem = open(\"/dev/mem\", O_RDWR|O_SYNC); allocator = CreateDmabufHeapBufferAllocator();",
          vfs: {
            stage: "fops_swapped", fopsName: "&memory_fops", priv: "MMIO", litFile: true,
            rows: mkRows({ hx0: { present: true }, hx1: { present: true }, mem: { present: true, active: true, hasFile: true, fileTxt: "&memory_fops\n[fd_mem]" } })
          },
          cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, lit: "mem1", fopsName: "&hx280enc_fops" },
          anon: { state: "idle", emptyText: "(ewl_open_core 下一拍\n才创建 eventfd)" },
          xa: { slots: 2, litIdx: 0, headerLabel: "H1 双核与SysV Sem\n(静态核槽 · EWLInit)", opsNames: ["Core0 待ewl_open_core", "Core1 待ewl_open_core", "sysreg0: 0xc9f0_0020", "sysreg1: 0xc9f0_0420"] },
          shell: {
            badge: "S3 1/3 · /dev/mem + Allocator", badgeCls: "warn",
            dev: ["  /dev/hx2800 (249:0)", "  /dev/hx2801 (249:1)", "~ /dev/mem (1:1 O_SYNC)"],
            sys: ["  /sys/class/mem/mem", "  /sys/class/hx280/hx2800", "  /sys/class/hx280/hx2801"],
            proc: ["+ /proc/self/fd/3 -> /dev/mem"]
          }
        },
        {
          tag: "2/3 ewl_open_core",
          snipKey: "ewl_open_core",
          hl: [220, 226, 238, 241, 249],
          note: "接着循环调 ewl_open_core(core=0,1)：open(\"/dev/hx280N\") 撞 cdev_map 换表 &hx280enc_fops、经 /dev/mem mmap pRegBases[N]、创建 SysV Sem(0x8070/0x8080) 与匿名 eventfd(0, EFD_CLOEXEC|EFD_NONBLOCK) 并写入 g_irq_table[128]！",
          sig: "ewl_open_core(0..1): open(/dev/hx280N) → MapAsicRegisters → Sem → eventfd(0)",
          vfs: {
            stage: "fops_swapped", fopsName: "&hx280enc_fops", priv: "hx280enc_t*", litFile: true,
            rows: mkRows({ hx0: { present: true, active: true, hasFile: true }, hx1: { present: true, hasFile: true }, mem: { present: true, hasFile: true, fileTxt: "&memory_fops\n[pRegBases]" } })
          },
          cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, lit: "pillar0", litIdx: 0, fopsName: "&hx280enc_fops" },
          anon: {
            state: "dmabuf_ready",
            headerLabel: "anon_inodefs → irq_eventfds (EWLInit 无 dmabuf!)",
            allocLbl: "eventfd(0)\n(ewl_open_core)",
            fruitLbl: "anon:eventfd\n[6..7]\n(irq_eventfds)",
            f2Lbl: "file#2 →\n&eventfd_fops"
          },
          xa: { slots: 4, litIdx: 0, headerLabel: "H1 双核与SysV Sem\n(静态核槽 · 全双核就绪)", opsNames: ["Core0 Sem 0x8070 (fd4)", "Core1 Sem 0x8080 (fd5)", "sysreg0: 0xc9f0_0020", "sysreg1: 0xc9f0_0420"] },
          shell: {
            badge: "S3 2/3 · ewl_open_core + eventfd",
            dev: ["~ /dev/hx2800 (249:0)", "~ /dev/hx2801 (249:1)", "  /dev/mem (1:1)"],
            sys: ["  /sys/dev/char/249:0", "  /sys/dev/char/249:1"],
            proc: ["  /proc/self/fd/3 -> /dev/mem", "+ /proc/self/fd/4 -> /dev/hx2800", "+ /proc/self/fd/5 -> /dev/hx2801", "+ /proc/self/fd/6 -> anon_inode:[eventfd]", "+ /proc/self/fd/7 -> anon_inode:[eventfd]"]
          }
        },
        {
          tag: "3/3 BindCore+SIGIO",
          snipKey: "ewl_init",
          hl: [489, 492],
          note: "EWLInit 收尾调 EWLBindCore() 绑定首选核并调 HandleSIGIO() 登记信号处理函数。注意：EWLInit 阶段仅产生匿名 eventfd，dma_buf 直到后续 EWLMallocLinear(H.264) 或 jpeg_pool_init(JPEG) 才按需从 carveout-heap-cacheable 申请！",
          sig: "EWLBindCore(enc, preferred); HandleSIGIO(enc);",
          vfs: {
            stage: "fops_swapped", fopsName: "&hx280enc_fops", priv: "hx280enc_t*",
            rows: mkRows({ hx0: { present: true, active: true, hasFile: true }, hx1: { present: true, hasFile: true }, mem: { present: true, hasFile: true, fileTxt: "&memory_fops\n[pRegBases]" } })
          },
          cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, litIdx: 0, fopsName: "&hx280enc_fops" },
          anon: {
            state: "dmabuf_ready",
            headerLabel: "anon_inodefs → irq_eventfds (dmabuf按需分配)",
            allocLbl: "HandleSIGIO\n(g_irq_table)",
            fruitLbl: "anon:eventfd\n[6..7]\n(就绪等IRQ)",
            f2Lbl: "file#2 →\n&eventfd_fops",
            ioctlLit: "EVENTFD"
          },
          xa: { slots: 4, litIdx: 0, headerLabel: "H1 双核与SysV Sem\n(静态核槽 · BindCore)", opsNames: ["Core0 Sem 0x8070 (fd4)", "Core1 Sem 0x8080 (fd5)", "sysreg0: 0xc9f0_0020", "sysreg1: 0xc9f0_0420"] },
          shell: {
            badge: "S3 3/3 · SIGIO 就绪",
            dev: ["  /dev/hx2800 (249:0)", "  /dev/hx2801 (249:1)", "  /dev/mem (1:1)"],
            sys: ["  /sys/class/hx280/hx2800", "  /sys/class/hx280/hx2801"],
            proc: ["  /proc/self/fd/3 -> /dev/mem", "  /proc/self/fd/4 -> /dev/hx2800", "  /proc/self/fd/5 -> /dev/hx2801", "  /proc/self/fd/6 -> anon_inode:[eventfd]", "  /proc/self/fd/7 -> anon_inode:[eventfd]"]
          }
        }
      ]
    },
    {
      id: "S4", label: "S4:EWLReserveHw窃核", shortLbl: "S4:Sem窃核0/1",
      snipKey: "ewl_reserve",
      beats: [
        {
          tag: "1/3 try Sem8070",
          hl: [315, 316],
          note: "单帧开始前调用 EWLReserveHw：在循环中以 ewl_try_core() → IPC_NOWAIT 尝试抢首选核 Core0 的 SysV 信号量 Sem(0x8070)。",
          sig: "ewl_try_core(enc, preferred) → semop(semids[0]=0x8070, IPC_NOWAIT)",
          vfs: { stage: "fops_swapped", rows: mkRows({ hx0: { present: true, active: true, hasFile: true }, hx1: { present: true, hasFile: true }, mem: { present: true, hasFile: true, fileTxt: "&memory_fops" } }) },
          cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, litIdx: 0, fopsName: "&hx280enc_fops" },
          anon: { state: "dmabuf_ready", fruitLbl: "anon:eventfd\n[6] (等待中)" },
          xa: { slots: 4, litIdx: 0, headerLabel: "H1 双核与SysV Sem\n(静态核槽 · try Core0)", opsNames: ["Core0 Sem 0x8070 (探测中)", "Core1 Sem 0x8080 (IDLE)", "sysreg0: 0xc9f0_0020", "sysreg1: 0xc9f0_0420"] },
          shell: {
            badge: "S4 1/3 · 试锁首选 Core0",
            dev: ["  /dev/hx2800 (249:0)", "  /dev/hx2801 (249:1)"],
            sys: ["  /sys/dev/char/249:0", "  /sys/dev/char/249:1"],
            proc: ["~ /proc/sysvipc/sem/0x8070 (val=0)"]
          }
        },
        {
          tag: "2/3 窃核Core1",
          hl: [315, 316, 323],
          note: "Core0 返回 EAGAIN！for 循环递增 c 取 core = (preferred + c) % enc->ncores 转向另一空闲硬件核 Core1 的 Sem(0x8080)，实现跨进程/跨格式双核负载均衡！",
          sig: "if (busy) core = (preferred + 1) % ncores → got = 1 (Sem 0x8080)",
          vfs: { stage: "fops_swapped", rows: mkRows({ hx0: { present: true, hasFile: true }, hx1: { present: true, active: true, hasFile: true }, mem: { present: true, hasFile: true, fileTxt: "&memory_fops" } }) },
          cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, litIdx: 1, fopsName: "&hx280enc_fops" },
          anon: { state: "dmabuf_ready", fruitLbl: "窃核锁定 Core1!" },
          xa: { slots: 4, litIdx: 1, opsNames: ["Core0 Sem 0x8070 (BUSY!)", "Core1 Sem 0x8080 (窃取成功! ★)", "sysreg0: 0xc9f0_0020", "sysreg1: 0xc9f0_0420"] },
          shell: {
            badge: "S4 2/3 · EAGAIN 窃核Core1", badgeCls: "warn",
            dev: ["  /dev/hx2800 (249:0)", "~ /dev/hx2801 (249:1)"],
            sys: ["  /sys/dev/char/249:0", "  /sys/dev/char/249:1 -> venc1"],
            proc: ["  /proc/sysvipc/sem/0x8070 (val=0)", "~ /proc/sysvipc/sem/0x8080 (1->0)"]
          }
        },
        {
          tag: "3/3 regBase=Core1",
          hl: [329, 331],
          note: "ewl_finish_lock_core(enc, got) 调用 EWLBindCore() 将 enc->core_id / fd_enc / pRegBase 切换指向 Core1 (0xc910_0000)，准备写入高 4 位页窗与 regMirror[296]。",
          sig: "ewl_finish_lock_core(enc, got) → EWLBindCore(enc, 1)",
          vfs: { stage: "fops_swapped", rows: mkRows({ hx0: { present: true, hasFile: true }, hx1: { present: true, active: true, hasFile: true }, mem: { present: true, hasFile: true, fileTxt: "&memory_fops\n[pRegBases[1]]" } }) },
          cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, litIdx: 1, fopsName: "&hx280enc_fops" },
          anon: { state: "dmabuf_ready", fruitLbl: "regBase → 0xc910_0000" },
          xa: { slots: 4, litIdx: 3, opsNames: ["Core0 Sem 0x8070 (Busy)", "Core1 Sem 0x8080 (Locked)", "sysreg0: 0xc9f0_0020", "sysreg1: 0xc9f0_0420 (激活) ★"] },
          shell: {
            badge: "S4 3/3 · 句柄指向 Core1",
            dev: ["~ /dev/hx2801 (249:1)", "  /dev/mem (1:1 -> 0xc910_0000)"],
            sys: ["  /sys/dev/char/249:1 -> venc1"],
            proc: ["  /proc/self/fd/5 -> /dev/hx2801", "  /proc/sysvipc/sem/0x8080 (val=0)"]
          }
        }
      ]
    },
    {
      id: "S5", label: "S5:sysreg+0x38点火", shortLbl: "S5:sysreg+0x38点火",
      snipKey: "hx_ioctl",
      beats: [
        {
          tag: "1/3 PHYHIGH",
          snipKey: "hx_ioctl",
          hl: [242, 244],
          note: "突破 32 位 ASIC 限制的内核唯一强写入口：ioctl(HX280ENC_IOCSETPHYHIGH) 把 64-bit 编码缓冲物理页高 4 位写入 sysreg1 (0xc9f0_0420)。",
          sig: "ioctl(fd_encs[1], HX280ENC_IOCSETPHYHIGH, &high4bits)",
          vfs: { stage: "fops_swapped", rows: mkRows({ hx0: { present: true, hasFile: true }, hx1: { present: true, active: true, hasFile: true }, mem: { present: true, hasFile: true, fileTxt: "&memory_fops" } }) },
          cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, litIdx: 1, fopsName: "&hx280enc_fops" },
          anon: { state: "ioctl_ready", ioctlLit: "PHYS", fruitLbl: "ioctl(\nIOCSETPHYHIGH)" },
          xa: { slots: 4, litIdx: 3, opsNames: ["Core0 Sem 0x8070", "Core1 Sem 0x8080", "sysreg0: 0xc9f0_0020", "sysreg1: 页窗=high4bits ★"] },
          shell: {
            badge: "S5 1/3 · sysreg 高4位窗口", badgeCls: "warn",
            dev: ["~ /dev/hx2801 (249:1)", "  /dev/dma_heap/carveout-heap-cacheable"],
            sys: ["  /sys/dev/char/249:1 -> venc1"],
            proc: ["  /proc/self/fd/5 -> /dev/hx2801", "~ /proc/iomem/c9f0_0420-c9f0_0427 sysreg1"]
          }
        },
        {
          tag: "2/3 Sync+WriteReg",
          snipKey: "ewl_sync",
          hl: [998, 1001, 1002],
          note: "用户态先通过 EWLDCacheRangeFlush() 对 carveout-heap-cacheable 分配的 dma_buf 执行 D-Cache flush (kSyncWrite)，再逐寄存器调用 EWLWriteReg(enc, offset, regMirror[i]) 写入 MMIO（并非一次性 memcpy 整块写）！",
          sig: "EWLDCacheRangeFlush() + for (i) EWLWriteReg(enc, offset, regMirror[i])",
          vfs: { stage: "fops_swapped", rows: mkRows({ hx0: { present: true, hasFile: true }, hx1: { present: true, hasFile: true }, mem: { present: true, active: true, hasFile: true, fileTxt: "&memory_fops\n[EWLWriteReg]" } }) },
          cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, lit: "mem1", fopsName: "&hx280enc_fops" },
          anon: { state: "ioctl_ready", ioctlLit: "SYNC", fruitLbl: "DMA Sync +\nEWLWriteReg" },
          xa: { slots: 4, litIdx: 1, opsNames: ["Core0", "Core1 EWLWriteReg 逐项写 ★", "sysreg0", "sysreg1"] },
          shell: {
            badge: "S5 2/3 · Flush+逐寄存器写",
            dev: ["~ /dev/mem (1:1 -> 0xc910_0000)", "  /dev/dma_heap/carveout-heap-cacheable"],
            sys: ["  /sys/dev/char/249:1 -> venc1"],
            proc: ["  /proc/iomem/c910_0000-c910_04af venc1", "~ /proc/self/fd/8 -> anon_inode:dmabuf"]
          }
        },
        {
          tag: "3/3 0x38点火",
          snipKey: "ewl_enable",
          hl: [682, 683, 684, 694],
          note: "在 EWLEnableHW() 内通过 fcntl(F_SETOWN / F_SETSIG / FASYNC) 把当前线程 TID 绑定到 fd_enc 后，调用 EWLWriteRegChecked(0x38, val) 点火启动并立即回读校验总线写！",
          sig: "EWLEnableHW(): fcntl(F_SETOWN/SETSIG) → EWLWriteRegChecked(0x38, val)",
          vfs: { stage: "fops_swapped", rows: mkRows({ hx0: { present: true, hasFile: true }, hx1: { present: true, active: true, hasFile: true }, mem: { present: true, hasFile: true, fileTxt: "&memory_fops" } }) },
          cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, litIdx: 1, fopsName: "&hx280enc_fops" },
          anon: { state: "ioctl_ready", ioctlLit: "MMAP", fruitLbl: "0x38 点火运行中 🔥" },
          xa: { slots: 4, litIdx: 1, opsNames: ["Core0", "Core1 0xc910_0038=1(RUN!) ★", "sysreg0", "sysreg1"] },
          shell: {
            badge: "S5 3/3 · ASIC 点火运算", badgeCls: "warn",
            dev: ["~ /dev/hx2801 (249:1)", "  /dev/mem (1:1 -> 0xc910_0038)"],
            sys: ["  /sys/kernel/debug/clk/ea65xx_bus6_clk (500MHz)"],
            proc: ["  /proc/iomem/c910_0000-c910_04af venc1", "~ /proc/interrupts/137 venc1"]
          }
        }
      ]
    },
    {
      id: "S6", label: "S6:ISR→eventfd→放锁", shortLbl: "S6:ISR→eventfd→放锁",
      snipKey: "hx_isr",
      beats: [
        {
          tag: "1/3 ISR清0x04",
          snipKey: "hx_isr",
          hl: [698, 703, 712],
          note: "硬件完成整帧压缩拉高 IRQ137 进入内核 hx280enc_isr：读出 irq_status 后执行 writel(irq_status & (~0x101), dev->hwregs + 0x04) 按位清中断 (忽略单纯 0x100 JPEG slice 就绪)。",
          sig: "hx280enc_isr(irq=137) → writel(irq_status & (~0x101), hwregs + 0x04);",
          vfs: { stage: "fops_swapped", rows: mkRows({ hx0: { present: true, hasFile: true }, hx1: { present: true, active: true, hasFile: true }, mem: { present: true, hasFile: true, fileTxt: "&memory_fops" } }) },
          cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, litIdx: 1, fopsName: "&hx280enc_fops" },
          anon: { state: "ioctl_ready", ioctlLit: "EVENTFD", fruitLbl: "IRQ137 进 ISR!" },
          xa: { slots: 4, litIdx: 1, opsNames: ["Core0", "Core1 IRQ137 触发 ISR ★", "sysreg0", "sysreg1"] },
          shell: {
            badge: "S6 1/3 · 硬中断进 ISR", badgeCls: "warn",
            dev: ["  /dev/hx2801 (249:1)"],
            sys: ["  /sys/dev/char/249:1 -> venc1"],
            proc: ["~ /proc/interrupts/137 venc1 (+1)"]
          }
        },
        {
          tag: "2/3 kill_fasync",
          snipKey: "hx_isr",
          hl: [724, 726],
          note: "内核 ISR 第 726 行遍历 hx280enc_t.async_queue 调用 kill_fasync(&dev->async_queue, SIGIO, POLL_IN)，内核把 Core1 fd 填进 siginfo.si_fd 精确投递至发起线程！",
          sig: "kill_fasync(&dev->async_queue, SIGIO, POLL_IN) → siginfo.si_fd",
          vfs: { stage: "fops_swapped", rows: mkRows({ hx0: { present: true, hasFile: true }, hx1: { present: true, active: true, hasFile: true }, mem: { present: true, hasFile: true, fileTxt: "&memory_fops" } }) },
          cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, litIdx: 1, fopsName: "&hx280enc_fops" },
          anon: { state: "ioctl_ready", ioctlLit: "EVENTFD", fruitLbl: "fasync→\nSIGRTMAX\n(si_fd)" },
          xa: { slots: 4, litIdx: 1, opsNames: ["Core0", "Core1 async_queue→si_fd ★", "sysreg0", "sysreg1"] },
          shell: {
            badge: "S6 2/3 · 定向异步信号",
            dev: ["~ /dev/hx2801 (249:1)"],
            sys: ["  /sys/dev/char/249:1 -> venc1"],
            proc: ["~ /proc/self/fd/5 -> /dev/hx2801", "  /proc/self/fd/7 -> anon_inode:[eventfd]"]
          }
        },
        {
          tag: "3/3 eventfd+放锁",
          snipKey: "ewl_sig",
          hl: [195, 207, 211],
          note: "异步信号处理函数 sig_handler_irq() 无锁扫描定长数组 g_irq_table[128] 找到对应 eventfd 写入 1，唤醒 poll() 中的 EWLWaitHwRdy()，随即调 EWLReleaseHw() 归还 Sem(0x8080)！",
          sig: "sig_handler_irq → write(evfd, 1) → poll()唤醒 → EWLReleaseHw()",
          vfs: { stage: "fops_swapped", rows: mkRows({ hx0: { present: true, hasFile: true }, hx1: { present: true, active: true, hasFile: true }, mem: { present: true, hasFile: true, fileTxt: "&memory_fops" } }) },
          cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, litIdx: 1, fopsName: "&hx280enc_fops" },
          anon: { state: "dmabuf_ready", ioctlLit: "EVENTFD", fruitLbl: "eventfd 唤醒 + 释放核 ✅" },
          xa: { slots: 4, litIdx: 1, opsNames: ["Core0 Sem 0x8070", "Core1 Sem 0x8080 (已归还=1!) ★", "sysreg0", "sysreg1"] },
          shell: {
            badge: "S6 3/3 · 唤醒与核锁归还",
            dev: ["  /dev/hx2801 (249:1)"],
            sys: ["  /sys/dev/char/249:1 -> venc1"],
            proc: ["~ /proc/self/fd/7 -> anon_inode:[eventfd]", "~ /proc/sysvipc/sem/0x8080 (0->1)"]
          }
        }
      ]
    },
    {
      id: "S7", label: "S7:rmmod卸载销毁", shortLbl: "S7:rmmod销毁",
      snipObj: { path: "linux_reference/kernel_module/hx280enc.c", func: "hx280enc_move / venc_chrdev_exit", lines: EXIT_SNIP_LINES },
      beats: [
        {
          tag: "1/3 device_destroy",
          hl: [419],
          note: "卸载顺序第一拍：close 用户态句柄后，platform remove 调用 device_destroy(g_venc_class, devt) 从 devtmpfs 和 /sys/dev/char 中彻底删去 /dev/hx2800 與 /dev/hx2801！",
          sig: "device_destroy(g_venc_class, hx280enc_data->devt);",
          vfs: { stage: "deleted", rows: mkRows({ hx0: { delGhost: true }, hx1: { delGhost: true }, mem: { present: true } }) },
          cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, fopsName: "&hx280enc_fops" },
          anon: { state: "released" },
          xa: { slots: 2, litIdx: -1, opsNames: ["Core0 关闭/停机", "Core1 关闭/停机", "sysreg0", "sysreg1"] },
          shell: {
            badge: "S7 1/3 · devtmpfs 节点删除", badgeCls: "del",
            dev: ["- /dev/hx2800", "- /dev/hx2801", "  /dev/mem (1:1)"],
            sys: ["- /sys/class/hx280/hx2800", "- /sys/class/hx280/hx2801", "- /sys/dev/char/249:0", "- /sys/dev/char/249:1"],
            proc: ["  /proc/devices/249 hx280enc"]
          }
        },
        {
          tag: "2/3 unregister+devres",
          hl: [417, 628],
          note: "platform_driver_unregister 触发 hx280enc_move → ReleaseIO(iounmap)，devres 自动归还 devm_request_irq(135/137)（注意：该 BSP 源码未显式调 cdev_del）。",
          sig: "platform_driver_unregister() → ReleaseIO + devres释放IRQ135/137",
          vfs: { stage: "rows_custom", rows: mkRows({ mem: { present: true } }) },
          cdev: { mode: "deleted", major: 249, delTxt: "- driver removed\n(设备柱待退号清)" },
          anon: { state: "released" },
          xa: { slots: 0, litIdx: -1, title: "EWL 双核槽位\n(已摘除释放)" },
          shell: {
            badge: "S7 2/3 · cdev_map 摘桶", badgeCls: "del",
            dev: ["  /dev/mem (1:1)"],
            sys: ["  /sys/class/hx280/"],
            proc: ["- /proc/interrupts/135 venc0", "- /proc/interrupts/137 venc1", "  /proc/devices/249 hx280enc"]
          }
        },
        {
          tag: "3/3 unreg+class",
          hl: [522, 523],
          note: "hx280enc_cleanup 收尾：归还主号 249 (unregister_chrdev_region) 与 class_destroy(g_venc_class)，系统彻底恢复为加载 hwenc.ko 前的干净状态！",
          sig: "unregister_chrdev_region(MKDEV(249, 0), 2); class_destroy(g_venc_class);",
          vfs: { stage: "rows_custom", rows: mkRows({ mem: { present: true } }) },
          cdev: { mode: "none", major: 249, noneTxt: "chrdevs[249] 未分配\n(probes[249] 0 柱)" },
          anon: { state: "idle", idleTxt: "(驱动未载入 · 空)" },
          xa: { slots: 0, litIdx: -1, title: "EWL 双核槽位\n(驱动未载入)" },
          shell: {
            badge: "S7 3/3 · 回归空白内核", badgeCls: "del",
            dev: ["  /dev/mem (1:1)"],
            sys: ["- /sys/class/hx280/"],
            proc: ["- /proc/devices/249 hx280enc"]
          }
        }
      ]
    }
  ];

  // Steady-state Panorama (-1)
  const PANORAMA_STATE = {
    vfs: {
      stage: "fops_swapped", fopsName: "&hx280enc_fops", priv: "hx280enc_t*",
      rows: mkRows({
        hx0: { present: true, active: true, hasFile: true },
        hx1: { present: true, hasFile: true },
        mem: { present: true, hasFile: true, fileTxt: "&memory_fops\n[pRegBases]" }
      })
    },
    cdev: { mode: "pillar2", major: 249, minorCnt: 2, slotCount: 2, litIdx: 0, fopsName: "&hx280enc_fops" },
    anon: { state: "dmabuf_ready", headerLabel: "anon_inodefs → eventfd (+ 按需dmabuf)", allocLbl: "eventfd(0)", fruitLbl: "anon:eventfd\n[6..7]\n(按需dmabuf)", f2Lbl: "file#2 →\n&anon_fops" },
    xa: { slots: 4, litIdx: -1, headerLabel: "H1 双核硬件 & SysV Sem\n(静态核槽 · 核心槽位)", opsNames: ["Core0 0xc900_0000 Sem8070", "Core1 0xc910_0000 Sem8080", "sysreg0: 0xc9f0_0020", "sysreg1: 0xc9f0_0420"] },
    shell: {
      badge: "全局四区稳态",
      dev: ["  /dev/hx2800 (249:0)", "  /dev/hx2801 (249:1)", "  /dev/mem (1:1)", "  /dev/dma_heap/carveout-heap-cacheable"],
      sys: ["  /sys/class/hx280/hx2800", "  /sys/class/hx280/hx2801", "  /sys/dev/char/249:0", "  /sys/dev/char/249:1"],
      proc: ["  /proc/devices/249 hx280enc", "  /proc/interrupts/135 venc0", "  /proc/interrupts/137 venc1", "  /proc/umap/venc/h264/frame_rate", "  /proc/self/fd/3 -> /dev/mem", "  /proc/self/fd/4 -> /dev/hx2800", "  /proc/self/fd/6 -> anon_inode:[eventfd]"]
    }
  };

  function getActiveState() {
    if (curStep < 0) return PANORAMA_STATE;
    const st = T1_STEPS[curStep] || T1_STEPS[0];
    return (st.beats && st.beats[curBeat]) || st.beats[0];
  }

  function updateShellCard(state) {
    const sc = document.getElementById("t1-shell-card");
    if (!sc) return;
    const sh = (state && state.shell) || PANORAMA_STATE.shell;
    const clsMap = (txt) => {
      const t = String(txt || "").trim();
      if (t.startsWith("+")) return "t4-sh-line t4-sh-add";
      if (t.startsWith("~")) return "t4-sh-line t4-sh-mod";
      if (t.startsWith("-")) return "t4-sh-line t4-sh-del";
      if (t.includes("尚无") || t.includes("仍") || t.includes("未")) return "t4-sh-line t4-sh-dim";
      return "t4-sh-line";
    };
    const sections = [
      { header: "/dev/ (devtmpfs)", lines: (sh.dev || []).map((t) => [t, clsMap(t)]) },
      { header: "/sys/class/hx280 & /sys/dev/", lines: (sh.sys || []).map((t) => [t, clsMap(t)]) },
      { header: "/proc/{devices, self/fd, irq}", lines: (sh.proc || []).map((t) => [t, clsMap(t)]) }
    ];
    sc.innerHTML = PREFABS.renderKernelStateShellHtml
      ? PREFABS.renderKernelStateShellHtml({ shellKey: "tab1", title: "Linux 文件树 (/)", badge: sh.badge, badgeCls: sh.badgeCls || "", sections, escHtml })
      : "";
    if (PREFABS.mountKernelTreeShell) PREFABS.mountKernelTreeShell(sc, () => updateShellCard(getActiveState()));
  }

  function syncCameraForCodeOverlay(hasCode, force) {
    if (t1UserCameraDirty && !force) return;
    if (force) t1UserCameraDirty = false;
    const ty = hasCode ? -1.6 : -1.2;
    const tz = hasCode ? 87.0 : 86.0;
    camera.position.set(-0.2, ty, tz);
    controls.target.set(-0.2, ty, 0);
    controls.update();
  }

  function renderCodeOverlay() {
    const ov = document.getElementById("tl-code-overlay");
    if (!ov) return;
    if (curStep < 0 || codeDismissed) {
      ov.style.display = "none";
      syncCameraForCodeOverlay(false);
      return;
    }
    const step = T1_STEPS[curStep];
    const beat = (step.beats && step.beats[curBeat]) || step.beats[0];
    const snip = beat.snipObj || (beat.snipKey ? getSnip(beat.snipKey, [], "linux_reference/kernel_module/hx280enc.c", beat.tag || step.label) : null) || step.snipObj || getSnip(step.snipKey, [], "linux_reference/kernel_module/hx280enc.c", step.label);

    ov.style.display = "block";
    document.getElementById("tl-code-path").textContent = "📁 " + (snip.path || "");
    document.getElementById("tl-code-func").textContent = "fn " + (snip.func || "");
    document.getElementById("tl-code-note").textContent = "💡 " + (beat.note || "");
    document.getElementById("tl-sig-strip").innerHTML = `<span class="t3-sig-kw">▶ 执行帧:</span> <span>${escHtml(beat.sig || "")}</span>`;

    const hlSet = new Set(beat.hl || []);
    const clEl = document.getElementById("tl-code-lines");
    const rawLines = (snip.lines || []).map((it) => Array.isArray(it) ? it : [it.ln, it.text]);
    let viewLines = rawLines;
    if (rawLines.length > 10 && beat.hl && beat.hl.length) {
      const targetLn = beat.hl[0];
      let bestIdx = rawLines.findIndex(([ln]) => ln >= targetLn);
      if (bestIdx < 0) bestIdx = 0;
      const start = Math.max(0, bestIdx - 2);
      viewLines = rawLines.slice(start, start + 9);
    }
    clEl.innerHTML = viewLines.map(([ln, txt]) =>
      `<div class="tl-cl ${hlSet.has(ln) ? "hl" : ""}"><span class="tl-ln">${ln}</span><span>${escHtml(txt)}</span></div>`
    ).join("");

    const beatBar = document.getElementById("tl-beat-bar");
    beatBar.innerHTML = (step.beats || []).map((b, i) =>
      `<button class="tl-beat-btn ${i === curBeat ? "active" : ""}" data-t1beat="${i}">${escHtml(b.tag)}</button>`
    ).join("");
    beatBar.querySelectorAll("[data-t1beat]").forEach((btn) => {
      btn.onclick = () => {
        stopPlay();
        applyCausalStep(curStep, parseInt(btn.dataset.t1beat, 10));
      };
    });
    syncCameraForCodeOverlay(true);
  }

  function rebuildScene() {
    while (rootGroup.children.length) rootGroup.remove(rootGroup.children[0]);
    while (pipeGroup.children.length) pipeGroup.remove(pipeGroup.children[0]);
    while (shellGroup.children.length) shellGroup.remove(shellGroup.children[0]);
    labels.forEach((l) => {
      if (l.el && l.el.parentNode) l.el.parentNode.removeChild(l.el);
      if (l.lineEl && l.lineEl.parentNode) l.lineEl.parentNode.removeChild(l.lineEl);
      if (l.dotEl && l.dotEl.parentNode) l.dotEl.parentNode.removeChild(l.dotEl);
    });
    labels = [];
    interactables = [];

    const st = getActiveState();

    // Zone 1: Far Left ChronoCallTree3D (S0..S7, stepped depth for caller->callee & aligned peers)
    const T1_STEP_DEPTHS = [0, 0, 0, 0, 1, 2, 1, 0];
    const treeSteps = T1_STEPS.map((s, idx) => ({
      nodeId: "t1_tree_" + s.id,
      lbl: s.label,
      depth: T1_STEP_DEPTHS[idx] || 0,
      isActive: curStep === idx,
      isDone: curStep < 0 || curStep > idx,
      meta: {
        title: s.label,
        pills: [["amber", "1:1 源码时序"], ["blue", s.beats[0].tag]],
        desc: s.beats.map((b) => `• ${b.tag}: ${b.note}`).join("\n"),
        loc: (s.snipObj ? s.snipObj.path : (M.snippets[s.snipKey] && M.snippets[s.snipKey].path)) || "hx280enc.c",
        isCdev: idx <= 2,
        structId: idx <= 2 ? "cdev" : (idx === 3 ? "file" : "hx280enc_t")
      },
      onClick: () => { stopPlay(); applyCausalStep(idx, 0); }
    }));
    const treeArcs = [
      { from: 0, to: 1, isLit: curStep === 1 },
      { from: 0, to: 2, isLit: curStep === 2 },
      { from: 1, to: 3, isLit: curStep === 3 },
      { from: 3, to: 4, isLit: curStep === 4 },
      { from: 4, to: 5, isLit: curStep === 5 },
      { from: 5, to: 6, kind: "return", isLit: curStep === 6 }
    ];
    let treeBuilt = null;
    if (PREFABS.buildCanonicalChronoCallTree3D) {
      treeBuilt = PREFABS.buildCanonicalChronoCallTree3D(rootGroup, {
        trunkX: T1_TREE_X,
        headerLabel: "hwenc×EWL时序树\n(S0..S7因果)",
        steps: treeSteps,
        arcs: treeArcs
      }, addLabel);
    }

    // Zone 2 Upper: VfsTripleMatrix3D
    const vfsRefs = PREFABS.buildMatureVfsTripleMatrix3D ? PREFABS.buildMatureVfsTripleMatrix3D(rootGroup, {
      cx: T1_VFS_CX, cy: 6.2, scale: 0.48,
      state: st.vfs
    }, addLabel) : null;

    // Zone 2 Lower: AnonInodesFops3D
    const anonRefs = PREFABS.buildMatureAnonInodes3D ? PREFABS.buildMatureAnonInodes3D(rootGroup, {
      cx: T1_VFS_CX, cy: -8.8, scale: 0.48,
      state: Object.assign({
        title: "anon_inodefs (无/dev路径) → eventfd + dmabuf",
        structId: "fasync_struct"
      }, st.anon)
    }, addLabel) : null;

    // Zone 3 Upper: CdevMapProbesRack3D
    const cdevRefs = PREFABS.buildMatureCdevMapRack3D ? PREFABS.buildMatureCdevMapRack3D(rootGroup, {
      cx: T1_MAP_X, cy: 6.4, scale: 0.54,
      state: Object.assign({ major: 249, fopsName: "&hx280enc_fops", slotCount: 2 }, st.cdev)
    }, addLabel) : null;

    // Zone 3 Lower: H1 Dual-Core Hardware + SysV Sem Slot Rack (canonical 4-slot rack frame)
    const xaRefs = PREFABS.buildMatureXArrayRack3D ? PREFABS.buildMatureXArrayRack3D(rootGroup, {
      cx: T1_MAP_X, cy: -8.6, scale: 0.62,
      hdrY: 4.10,
      state: Object.assign({
        headerLabel: "H1 双核与 SysV Sem 槽\n(静态硬件槽)",
        title: "H1 双核硬件资源与 sysreg 槽位",
        desc: "复用标准 4 槽紫架展示 venc0/venc1 硬件基址、SysV 信号量 (0x8070/0x8080) 与 sysreg 高4位窗口；hx280enc 驱动按固定核数组直接索引。",
        loc: "ewl_x280_common.c:213 · ewl_x280_irq.c:291 · hx280enc.c:242"
      }, st.xa)
    }, addLabel) : null;

    // Cross-Zone 3D Glowing Bridges
    if (vfsRefs && cdevRefs && st.cdev && st.cdev.mode !== "none" && st.cdev.mode !== "reserve" && st.cdev.mode !== "deleted") {
      makeArchedPipe(vfsRefs.inodeAnchorMesh, cdevRefs.probeAnchorMesh, 0x38bdf8, 0.055, 2.0);
      if (st.vfs && st.vfs.stage === "fops_swapped") {
        makeArchedPipe(cdevRefs.fopsCapMesh, vfsRefs.fileAnchorMesh, 0x10b981, 0.055, 2.6);
      }
    }
    if (cdevRefs && xaRefs && st.xa && st.xa.slots > 0) {
      makeArchedPipe(cdevRefs.fopsCapMesh, xaRefs.activeSlotMesh, 0xa78bfa, 0.055, 2.0);
    }
    if (xaRefs && anonRefs && st.anon && (st.anon.state === "dmabuf_ready" || st.anon.state === "ioctl_ready")) {
      makeArchedPipe(xaRefs.activeSlotMesh, anonRefs.file2Mesh, 0xc084fc, 0.055, 4.0);
    }
    if (treeBuilt && treeBuilt.leafMeshes && curStep >= 0 && treeBuilt.leafMeshes[curStep]) {
      const target = (curStep <= 0 && cdevRefs) ? cdevRefs.probeAnchorMesh
        : (curStep >= 5 && anonRefs) ? anonRefs.file2Mesh
        : (curStep === 4 && xaRefs) ? xaRefs.activeSlotMesh
        : (vfsRefs ? vfsRefs.dentryAnchorMesh : null);
      if (target) makeArchedPipe(treeBuilt.leafMeshes[curStep], target, 0xfde047, 0.06, 4.4);
    }

    // Zone 4: Far Right Full-Height LiveKernelStateShell3D
    const shellHdr = makeBox(T1_SHELL_W, 0.24, 0.28, 0x16a34a, 0x4ade80, 0.96);
    shellHdr.position.set(T1_SHELL_X, 14.6, 0);
    shellGroup.add(shellHdr);
    addLabel(shellHdr, "外部可见视图\n(/dev·/sys·/proc)", "t4-layer-tag shell-tag", {
      title: "LiveKernelStateShell3D (纯状态，无CLI命令)",
      pills: [["green", "devtmpfs + sysfs + /proc"], ["amber", "+新增 / ~修改 / -销毁"]],
      desc: "严格 1:1 对齐当前 C 代码执行拍：只显示这一行代码真正创造或更改的内核对象，绝不超前剧透。",
      loc: "hx280enc.c · ewl_x280_common.c"
    }, { nodeId: "t1_shell_hdr", dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: "bottom" } });

    const slab = makeBox(T1_SHELL_W, T1_SHELL_H, T1_SHELL_D, 0x05131f, 0x22c55e, 0.94);
    slab.position.set(T1_SHELL_X, T1_SHELL_Y, 0);
    shellGroup.add(slab);
    shellMesh = slab;

    const cap = makeBox(T1_SHELL_W + 0.18, 0.34, T1_SHELL_D + 0.12, 0x22c55e, 0x4ade80, 0.98);
    cap.position.set(T1_SHELL_X, T1_SHELL_Y + T1_SHELL_H * 0.5 + 0.22, 0);
    shellGroup.add(cap);

    updateShellCard(st);
  }

  function updateBannerUi() {
    document.querySelectorAll("#tab1-stage .tl-chip").forEach((c) => {
      const idx = parseInt(c.dataset.tl, 10);
      c.classList.toggle("active", idx === curStep);
      c.classList.toggle("done", curStep < 0 || idx < curStep);
    });
    const cap = document.getElementById("timeline-caption");
    if (!cap) return;
    if (curStep < 0) {
      cap.textContent = "🌐 常驻全貌：双击任意标签固定详情卡；点击 S0..S7 任一节点按 1/3..3/3 逐行因果推演！";
    } else {
      const s = T1_STEPS[curStep];
      const b = s.beats[curBeat];
      cap.textContent = `▶ ${s.label} [${b.tag}] — ${b.sig}`;
    }
  }

  function applyCausalStep(stepIdx, beatIdx) {
    curStep = stepIdx;
    curBeat = beatIdx || 0;
    if (stepIdx >= 0) codeDismissed = false;
    renderCodeOverlay();
    rebuildScene();
    updateBannerUi();
    if (stepIdx >= 0) {
      const s = T1_STEPS[stepIdx];
      addLog(`${s.label} (${s.beats[curBeat].tag})`);
    }
    if (scene && window._t1TickFrame) {
      scene.updateMatrixWorld(true);
      window._t1TickFrame();
    }
  }

  function stopPlay() {
    if (playTimer) { clearInterval(playTimer); playTimer = null; }
    const b = document.getElementById("btn-tl-play");
    if (b) { b.textContent = "▶ 播放全程"; b.classList.remove("playing"); }
  }

  function advanceBeat(delta) {
    if (curStep < 0) {
      applyCausalStep(delta > 0 ? 0 : T1_STEPS.length - 1, 0);
      return;
    }
    const beats = T1_STEPS[curStep].beats;
    let nb = curBeat + delta;
    let ns = curStep;
    if (nb >= beats.length) {
      if (ns < T1_STEPS.length - 1) { ns++; nb = 0; }
      else { stopPlay(); return; }
    } else if (nb < 0) {
      if (ns > 0) { ns--; nb = T1_STEPS[ns].beats.length - 1; }
      else { nb = 0; }
    }
    applyCausalStep(ns, nb);
  }

  // Controls Wiring
  document.querySelectorAll("#tab1-stage [data-tl]").forEach((ch) => {
    ch.onclick = () => { stopPlay(); applyCausalStep(parseInt(ch.dataset.tl, 10), 0); };
  });
  const bReset = document.getElementById("btn-tl-reset");
  if (bReset) bReset.onclick = () => { stopPlay(); applyCausalStep(0, 0); };
  const bFull = document.getElementById("btn-tl-full");
  if (bFull) bFull.onclick = () => { stopPlay(); syncCameraForCodeOverlay(false, true); applyCausalStep(-1, 0); };
  const bPrev = document.getElementById("btn-tl-prev");
  if (bPrev) bPrev.onclick = () => { stopPlay(); advanceBeat(-1); };
  const bNext = document.getElementById("btn-tl-next");
  if (bNext) bNext.onclick = () => { stopPlay(); advanceBeat(1); };
  const bPlay = document.getElementById("btn-tl-play");
  if (bPlay) bPlay.onclick = () => {
    if (playTimer) { stopPlay(); return; }
    if (curStep < 0) applyCausalStep(0, 0);
    bPlay.textContent = "⏸ 暂停推演";
    bPlay.classList.add("playing");
    playTimer = setInterval(() => advanceBeat(1), 1650);
  };
  const bCloseCode = document.getElementById("btn-tl-code-close");
  if (bCloseCode) bCloseCode.onclick = () => {
    codeDismissed = true;
    document.getElementById("tl-code-overlay").style.display = "none";
    syncCameraForCodeOverlay(false);
  };

  // Left sidebar shortcut triggers
  const bBootSeq = document.getElementById("btn-t1-boot-seq");
  if (bBootSeq) bBootSeq.onclick = () => { stopPlay(); applyCausalStep(0, 0); bPlay.click(); };
  const bSteal = document.getElementById("btn-t1-steal-core");
  if (bSteal) bSteal.onclick = () => { stopPlay(); applyCausalStep(4, 1); };
  const bFire = document.getElementById("btn-t1-fire-irq");
  if (bFire) bFire.onclick = () => { stopPlay(); applyCausalStep(5, 2); };
  const bRmmod = document.getElementById("btn-t1-rmmod");
  if (bRmmod) bRmmod.onclick = () => { stopPlay(); applyCausalStep(7, 0); };
  const bPano = document.getElementById("btn-panorama-highlight");
  if (bPano) bPano.onclick = () => { stopPlay(); syncCameraForCodeOverlay(false, true); applyCausalStep(-1, 0); addLog("已还原四区驱动×VFS×cdev_map×Shell稳态全貌"); };
  const bTogLbl = document.getElementById("btn-toggle-labels");
  if (bTogLbl) bTogLbl.onclick = () => {
    showLabels = !showLabels;
    labels.forEach((l) => { l.el.style.display = showLabels ? "block" : "none"; });
    if (t1Svg) t1Svg.style.display = showLabels ? "block" : "none";
  };
  const bClr = document.getElementById("btn-clear-highlight");
  if (bClr) bClr.onclick = () => { labels.forEach((l) => l.el.classList.remove("chain-lit")); window._unpinTooltip && window._unpinTooltip(); };
  const bResCam = document.getElementById("btn-reset-cam");
  if (bResCam) bResCam.onclick = () => syncCameraForCodeOverlay(curStep >= 0 && !codeDismissed, true);
  const bExpJson = document.getElementById("btn-export-layout");
  if (bExpJson) bExpJson.onclick = () => {
    addLog(`导出当前 Tab1 快照: S=${curStep}, beat=${curBeat}`);
  };

  // Canvas Raycast Click
  renderer.domElement.addEventListener("click", (ev) => {
    const r = renderer.domElement.getBoundingClientRect();
    mouse.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
    mouse.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const hits = raycaster.intersectObjects(interactables, false);
    if (hits.length) {
      const m = hits[0].object;
      if (m.userData.t1OnClick) m.userData.t1OnClick();
      if (m.userData.t1Meta) inspectMeta(m.userData.t1Meta, null);
    }
  });

  function projectShellCard() {
    const sc = document.getElementById("t1-shell-card");
    if (!sc || !shellMesh) return;
    const stg = document.getElementById("tab1-stage");
    if (!stg || stg.style.display === "none") { sc.style.display = "none"; return; }
    const w = t1Host.clientWidth, h = t1Host.clientHeight;
    const wp = new THREE.Vector3();
    shellMesh.getWorldPosition(wp);
    const pLT = new THREE.Vector3(wp.x - T1_SHELL_W * 0.5, wp.y + T1_SHELL_H * 0.5, wp.z + T1_SHELL_D * 0.5 + 0.04).project(camera);
    const pRB = new THREE.Vector3(wp.x + T1_SHELL_W * 0.5, wp.y - T1_SHELL_H * 0.5, wp.z + T1_SHELL_D * 0.5 + 0.04).project(camera);
    const pC = wp.clone().project(camera);
    if (pC.z > 1) { sc.style.display = "none"; return; }
    const rawW = Math.abs((pRB.x - pLT.x) * 0.5 * w);
    const rawH = Math.abs((pLT.y - pRB.y) * 0.5 * h);
    const cw = Math.max(182, Math.min(238, Math.round(rawW || 204)));
    const ov = document.getElementById("tl-code-overlay");
    const bounds = PREFABS.computeSafeShellBounds
      ? PREFABS.computeSafeShellBounds(t1Host, sc, ov, { minTopWithOverlay: 170, minTop: 176, maxBot: 635 })
      : { minTop: 174, maxBot: h - 180 };
    const ch = Math.max(205, Math.min(395, Math.min(bounds.maxBot - bounds.minTop, Math.round(rawH || 355))));
    const cx = (pC.x * 0.5 + 0.5) * w;
    const cy = (-pC.y * 0.5 + 0.5) * h;
    sc.style.display = "flex";
    sc.style.left = Math.round(cx) + "px";
    sc.style.top = Math.round(cy) + "px";
    sc.style.width = cw + "px";
    sc.style.height = ch + "px";
  }

  window._t1SyncSize = () => {
    const w = Math.max(1, t1Host.clientWidth), h = Math.max(1, t1Host.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };

  const pv = new THREE.Vector3(), ap = new THREE.Vector3();
  window._t1TickFrame = () => {
    controls.update();
    const w = t1Host.clientWidth, h = t1Host.clientHeight;
    const t1Dist = camera.position.distanceTo(controls.target);
    const t1Zoom = Math.max(0.76, Math.min(1.85, Math.pow(81.5 / Math.max(24.0, t1Dist), 0.72)));
    if (t1Layer) t1Layer.style.setProperty("--lbl-zoom", t1Zoom.toFixed(3));
    if (showLabels) {
      for (const l of labels) {
        l.mesh.getWorldPosition(pv);
        pv.y += l.yOffset;
        pv.project(camera);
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
          ap.project(camera);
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
    }
    projectShellCard();
    renderer.render(scene, camera);
  };

  window._t1ApplyStep = applyCausalStep;
  window._auditTab1Layout = () => {
    const vp = t1Host.getBoundingClientRect();
    const ban = document.querySelector("#tab1-stage .seq-banner");
    const banBot = ban ? ban.getBoundingClientRect().bottom : (vp.top + 102);
    const ov = document.getElementById("tl-code-overlay");
    const cr = (ov && getComputedStyle(ov).display !== "none") ? ov.getBoundingClientRect() : null;
    const sc = document.getElementById("t1-shell-card");
    const sr = (sc && getComputedStyle(sc).display !== "none") ? sc.getBoundingClientRect() : null;
    const rects = labels.filter((l) => l.el.style.display !== "none").map((l) => {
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
    if (sr && cr && sr.left < cr.right - 2 && sr.right > cr.left + 2 && sr.top < cr.bottom - 2 && sr.bottom > cr.top + 2) shellOverlaps.push("tl-code-overlay");
    return {
      booted: true,
      curStep, curBeat,
      renderedCodeLines: document.querySelectorAll("#tl-code-lines .tl-cl").length,
      hlCodeLines: document.querySelectorAll("#tl-code-lines .tl-cl.hl").length,
      totalVisible: rects.length,
      clipped: rects.filter((r) => !r.inVp).map((r) => r.id),
      overlaps, shellOverlaps, codeOverlaps,
      shellHasDollar: sc ? sc.innerText.includes("$") : false,
      visibleVfsRows: document.querySelectorAll("#label-layer [data-node-id^='t7_vfs_r'][data-node-id$='_c0']").length,
      anonReady: !!document.querySelector("#label-layer [data-node-id='t7_anon_fruit']")
    };
  };

  applyCausalStep(-1, 0);
})();
