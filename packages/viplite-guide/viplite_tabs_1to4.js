/* =========================================================================
 * viplite_tabs_1to4.js
 * Implements Tabs 1, 2, 3, 4 on top of standardized CodeExplainer3DPrefabs (M1..M16):
 *   Tab 1: 全景 & vipcore 四区闭环 (ChronoCallTree3D + VfsTripleMatrix3D
 *          + GenPoolMemory3D (40VA/dma_buf_get) + CdevMapProbesRack3D(shared M199/M10)
 *          + 28路 switch(command) 调度架 + LiveKernelStateShell3D)
 *   Tab 2: 业务逻辑: CV .nb & AcuityLLM 多模态 (libacuityllm_rt → libviplite_llm → libNBGlinker → libVIPhal)
 *   Tab 3: 核心队列 tskTCB_queue (vipdrv_priority_queue_t max_heap) & PM 六态机 + Dual Core0/1
 *   Tab 4: TPS 实板 ("tps,npu" DTS ProcSysFsTree3D) · 40VA MTLB/STLB (GenPoolMemory3D) · 13分配器 · Bug树
 * ========================================================================= */
(function () {
  'use strict';

  const bridge = window.CODE_EXPLAINER_3D_BRIDGE || window.DMA_HEAP_3D_BRIDGE || {};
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
  let t1Variant = 'chr199'; // 'chr199' | 'misc10'
  let t1StepIdx = 0;
  let t1BeatIdx = 0;
  let t1PlayTimer = null;
  let t1UserCameraDirty = false;

  // ---------- Tab 2 State ----------
  let t2Mode = 'contrast'; // 'cv' | 'llm' | 'contrast'
  let t2StepIdx = 0;
  let t2BeatIdx = 0;
  let t2PlayTimer = null;

  // ---------- Tab 3 State ----------
  let t3Queue = ['pri=9:TCB#1 ★', 'pri=5:TCB#0', 'pri=2:TCB#2'];
  let t3LitIdx = 0;
  let t3PmState = 'RUN'; // OFF | IDLE | READY | RUN | SUSPEND
  let t3NextId = 3;

  // ---------- Tab 4 State ----------
  let t4Mode = 'tlb_bug'; // 'tlb_bug' | 'hang_dump' | 'oom_40va'
  let t4WalkStep = 2; // 0: VA Split, 1: MTLB, 2: STLB->PFN

  const TAB_CAMERAS = {
    1: { pos: [7.5, -1.6, 114.0], target: [7.5, -1.6, 0] },
    2: { pos: [0.0, -1.0, 37.5], target: [0.0, -1.0, 0] },
    3: { pos: [-5.6, 1.0, 58.0], target: [-5.6, 1.0, 0] },
    4: { pos: [-1.5, -0.8, 68.0], target: [-1.5, -0.8, 0] }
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
    // Back-plane routing: dock behind each chassis and run along z=-1.35 so wires never cross faces/labels.
    const zBack = (arcH !== undefined && arcH < 0) ? arcH : -1.35;
    const d1 = new THREE.Vector3(pa.x, pa.y, Math.min(pa.z, -0.32));
    const b1 = new THREE.Vector3(pa.x, pa.y, zBack);
    const b2 = new THREE.Vector3(pb.x, pb.y, zBack);
    const d2 = new THREE.Vector3(pb.x, pb.y, Math.min(pb.z, -0.32));
    const curve = new THREE.CurvePath();
    if (d1.distanceToSquared(b1) > 1e-4) curve.add(new THREE.LineCurve3(d1, b1));
    if (b1.distanceToSquared(b2) > 1e-4) curve.add(new THREE.LineCurve3(b1, b2));
    if (b2.distanceToSquared(d2) > 1e-4) curve.add(new THREE.LineCurve3(b2, d2));
    if (!curve.curves.length) return null;
    const r = radius || 0.055;
    const mat = new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.65, transparent: true, opacity: 0.88 });
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, r, 8, false), mat);
    const mainDir = new THREE.Vector3().subVectors(b2, b1);
    if (mainDir.length() > 1.8) {
      mainDir.normalize();
      const cone = new THREE.Mesh(new THREE.ConeGeometry(r * 3.0, Math.max(0.28, r * 7.4), 10), mat);
      cone.position.copy(b1).lerp(b2, 0.86);
      cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), mainDir);
      tube.add(cone);
    }
    mainGroup.add(tube);
    return tube;
  }


  // Zoom-to-cursor wheel (labels forward their wheel here): dolly toward the world point under the mouse
  function installZoomToCursor(cam, ctl, dom, onDirty) {
    ctl.enableZoom = false;
    const rc = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), hit = new THREE.Vector3();
    dom.addEventListener('wheel', ev => {
      ev.preventDefault();
      const r = dom.getBoundingClientRect();
      ndc.set(((ev.clientX - r.left) / Math.max(1, r.width)) * 2 - 1, -((ev.clientY - r.top) / Math.max(1, r.height)) * 2 + 1);
      rc.setFromCamera(ndc, cam);
      if (!rc.ray.intersectPlane(plane, hit)) hit.copy(ctl.target);
      const dist = cam.position.distanceTo(ctl.target);
      const step = Math.min(3, Math.abs(ev.deltaY) / 100 || 1);
      const k = ev.deltaY > 0 ? Math.pow(1.12, step) : Math.pow(1 / 1.12, step);
      const newDist = Math.max(ctl.minDistance || 6, Math.min(ctl.maxDistance || 900, dist * k));
      const s = newDist / Math.max(1e-6, dist);
      const off = cam.position.clone().sub(ctl.target);
      ctl.target.copy(hit).add(ctl.target.clone().sub(hit).multiplyScalar(s));
      cam.position.copy(ctl.target).add(off.multiplyScalar(s));
      ctl.update();
      if (onDirty) onDirty();
    }, { passive: false });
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
    div.textContent = text;
    if (o.fontSize) div.style.fontSize = o.fontSize + 'px';
    if (meta) {
      div.style.pointerEvents = 'auto';
      div.style.cursor = 'pointer';
      div.addEventListener('mouseenter', ev => showTooltip(meta, ev, false));
      div.addEventListener('mouseleave', () => hideTooltip());
      div.addEventListener('click', ev => {
        ev.stopPropagation();
        if (meta._onClick) meta._onClick();
        if (bridge.inspectMeta) bridge.inspectMeta(meta);
      });
      div.addEventListener('dblclick', ev => {
        ev.stopPropagation();
        if (bridge.togglePinTooltip) bridge.togglePinTooltip('t14lbl:' + (o.nodeId || text), () => showTooltip(meta, ev, true));
      });
    }
    labelLayer.appendChild(div);
    labels.push({ mesh, el: div, yOffset: o.yOffset || 0, dx: o.dx || 0, dy: o.dy || 0, anchorCfg: o.anchorCfg || null });
    return div;
  }

  function registerSvgConnector(objA, objB, colorHex, dashed, labelText, bend) {
    if (!svgEl || !objA || !objB) return;
    const ns = 'http://www.w3.org/2000/svg';
    const path = document.createElementNS(ns, 'path');
    const col = typeof colorHex === 'number' ? ('#' + colorHex.toString(16).padStart(6, '0')) : (colorHex || '#38bdf8');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', col);
    path.setAttribute('stroke-width', '2.2');
    if (dashed) path.setAttribute('stroke-dasharray', '6 4');
    svgEl.appendChild(path);
    let txtEl = null;
    if (labelText) {
      txtEl = document.createElementNS(ns, 'text');
      txtEl.textContent = labelText;
      txtEl.setAttribute('fill', '#e2e8f0');
      txtEl.setAttribute('font-size', '10.5');
      txtEl.setAttribute('font-weight', '700');
      svgEl.appendChild(txtEl);
    }
    svgConnectors.push({ objA, objB, path, txtEl, bend: bend || 0 });
  }

  function showTooltip(meta, ev, force) {
    const tt = bridge.tooltipEl;
    if (!tt || !meta) return;
    if (bridge.ttPin && bridge.ttPin.active && !force) return;
    const pills = (meta.pills || []).map(([c, t]) => `<span class="pill ${c}">${escHtml(t)}</span>`).join('');
    const kv = meta.kv ? Object.entries(meta.kv).map(([k, v]) => `<div class="kv"><b>${escHtml(k)}:</b> ${escHtml(v)}</div>`).join('') : '';
    tt.innerHTML =
      `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">` +
      `<div class="tt-title">${escHtml(meta.title || '')}</div>` +
      `<span class="tt-pin-hint">${force ? '📌 已钉住 (双击/ESC解锁)' : '💡 双击钉住'}</span></div>` +
      `<div class="tt-pills">${pills}</div>` +
      `<div class="tt-desc">${escHtml(meta.desc || '')}</div>${kv}` +
      (meta.loc ? `<div class="tt-loc">📍 ${escHtml(meta.loc)}</div>` : '') +
      (meta.code ? `<pre class="tt-code">${escHtml(meta.code)}</pre>` : '');
    tt.style.display = 'block';
    const x = ev && ev.clientX ? ev.clientX : 420;
    const y = ev && ev.clientY ? ev.clientY : 160;
    tt.style.left = Math.max(10, Math.min(x + 14, window.innerWidth - 360)) + 'px';
    tt.style.top = Math.max(44, Math.min(y + 12, window.innerHeight - 280)) + 'px';
  }

  function hideTooltip() {
    const tt = bridge.tooltipEl;
    if (!tt) return;
    if (bridge.ttPin && bridge.ttPin.active) return;
    tt.style.display = 'none';
  }

  // =========================================================================
  // TAB 1 DATA: TimelineCodeBeatSync (S0 -> S5) + Verbatim C Source Beats
  // =========================================================================
  function getTab1Steps() {
    const isMisc = t1Variant === 'misc10';
    return [
      {
        id: 'S0', chip: 'S0 probe建号', banner: 'S0 [纯内核probe · 无App]: module_drv_init → vipdrv_platform_probe → drv_init → ' + (isMisc ? 'drvType=1 暂不占号' : 'vipdrv_register_chrdev(199, &file_operations)'),
        cLines: isMisc
          ? [
              '/* vip_drv_vipcore_driver.c:673,850 + vip_drv_vipcore_device.c:132,1363 (drvType=1) */',
              'module_init(module_drv_init); /* platform_driver_register -> vipdrv_platform_probe */',
              'static vip_int32_t drvType = 1; /* 1 - Misc Driver */',
              'drv_construct_device(vendor, vipcore_dev) { /* drvType=1 跳过 register_chrdev */ }',
              '// 本拍结论 [纯内核态]: /dev/vipcore 与 vipcore_class 均尚未创建!'
            ]
          : [
              '/* vip_drv_vipcore_driver.c:673,850 + vip_drv_vipcore_device.c:127,444,1363 */',
              'module_init(module_drv_init); /* really_probe -> vipdrv_platform_probe -> drv_init */',
              'ret = vipdrv_register_chrdev(vipcore_dev); /* major=199, &file_operations */',
              '/* vipdrv_create_class(vipcore_dev) 下一步才执行，现在无 /dev 节点! */',
              '// 本拍结论 [纯内核态 · 无App]: chrdevs[199]+probes[199] 占号，无 /dev/vipcore!'
            ],
        beats: [
          {
            label: 'b0 probe进入 drv_construct', hl: 1,
            note: 'S0 起点（纯内核 platform_probe 触发，绝无上层 App）：进入 drv_construct_device(drvType=0, major=199)，VFS 与 probes[199] 均未注册。',
            callFocus: ['S0_entry'], shellFocus: '/proc/devices',
            vfs: { stage: 'none', emptyText: 'S0: 尚无 /dev/vipcore\n(纯内核 platform_probe · 无App)' },
            cdev: isMisc
              ? { mode: 'none', major: 199, lit: 'misc10', noneLabel: 'drvType=1 跳过 chrdev[199]', baselines: getVipBaselines(false) }
              : { mode: 'none', major: 199, noneLabel: 'chrdevs[199] 未注册\n(即将 register_chrdev)', baselines: getVipBaselines(false) },
            mem: {
              mode: 'cma', inlineBar3D: true, chunkState: 'ready',
              baseAddr: '0x0000_0001_8000_0000',
              sizeLabel: 'heap-exclusive (DTS rmem)',
              hdrLabel: '40VA MMU + heap-exclusive (probe起点)',
              desc: 'probe 起点已从 TPS DTS 读出 reserved heap 物理窗口，尚未 open/mmap 或导入 dma_buf。',
              loc: 'vip_drv/src/os/linux/allocator/vip_drv_mem_allocator_array.h:92',
              chunkLabel: '0x0000_0001_8000_0000 [heap-exclusive · 等待 open / WRAP_FD]',
              usedRuns: []
            },
            sw: {
              hdrLabel: 'vipdrv_interface_call(\nvipdrv_intrface_e command, void *data) switch(command) 28路 (未open)',
              title: 'vipdrv_interface_call() switch(command) 28路分发',
              desc: 'vip_drv_interface.c:1280 根据 ioctl command 号分派 28 个内核命令；S0.b0 尚未挂载 fops。',
              loc: 'vip_drv/src/vip_drv_interface.c:1280',
              slots: 4, litIdx: -1,
              opsNames: ['[0] INIT / DESTROY', '[6] ALLOC / [18] WRAP_FD', '[33] LOCK_VA (40VA)', '[5] SUBMIT / [7] WAIT']
            },
            shell: buildT1Shell('s0_b0', isMisc)
          },
          {
            label: 'b1 register_chrdev(199)', hl: 2,
            note: isMisc ? 'drvType=1 跳过 chrdevs[199] 占号，待后续 misc_register。' : 'vip_drv_vipcore_device.c:449 执行 register_chrdev(199, "vipcore", &file_operations) 插入 probes[199] range=256 共享条！',
            callFocus: ['S0_reg'], shellFocus: '199:vipcore',
            vfs: { stage: 'none', emptyText: 'S0.b1: chrdevs[199] 共享条已建\n(仍无 /dev/vipcore 节点!)' },
            cdev: isMisc
              ? { mode: 'none', major: 199, lit: 'misc10', noneLabel: 'chrdevs[199] 未使用', baselines: getVipBaselines(true) }
              : { mode: 'shared', major: 199, name: 'vipcore', lit: 'pillar0', barLabel: 'M199: &file_operations\n[vipcore 0..255 共享 ★]', barTitle: 'register_chrdev(199, "vipcore", &file_operations)', barDesc: 'vip_drv_vipcore_device.c:449 注册连续 256 个次号的共享横条 (非 alloc_chrdev_region 多柱)。', baselines: getVipBaselines(false) },
            mem: {
              mode: 'cma', inlineBar3D: true, chunkState: 'ready',
              baseAddr: '0x0000_0001_8000_0000',
              sizeLabel: 'heap-exclusive (仅登记 chrdev)',
              hdrLabel: '40VA MMU + heap-exclusive (未触发页表)',
              desc: 'register_chrdev 只登记 cdev_map probes[199]，不分配显存或映射页表。',
              loc: 'vip_drv_vipcore_device.c:449',
              chunkLabel: '0x0000_0001_8000_0000 [register_chrdev 只登记 cdev_map · 无页表分配]',
              usedRuns: []
            },
            sw: {
              hdrLabel: 'vipdrv_interface_call(\nvipdrv_intrface_e command, void *data) switch(command) 28路已挂 fops',
              title: 'file_operations.unlocked_ioctl → drv_ioctl → switch(command)',
              desc: 'probes[199] 已挂载 &file_operations（.unlocked_ioctl = drv_ioctl），等待用户态 open/ioctl。',
              loc: 'vip_drv_vipcore_device.c:449 · vip_drv_interface.c:1280',
              slots: 4, litIdx: 0,
              opsNames: ['[0] INIT (已挂 fops ★)', '[6] ALLOC / [18] WRAP_FD', '[33] LOCK_VA (40VA)', '[5] SUBMIT / [7] WAIT']
            },
            shell: buildT1Shell('s0_b1', isMisc)
          }
        ]
      },
      {
        id: 'S0.2', chip: 'S0.2 class_create', banner: 'S0.2 [纯内核]: vipdrv_create_class() → class_create("vipcore_class") + devnode=vip_devnode',
        cLines: [
          '/* vip_drv_vipcore_device.c:474-496, 1369 */',
          'ret = vipdrv_create_class(vipcore_dev);',
          'vipcore_dev->class = class_create("vipcore_class");',
          'vipcore_dev->class->devnode = vip_devnode; /* 赋 0666 权限 */',
          '// /sys/class/vipcore_class/ 空目录已建，等待 vipdrv_create_chrdev 建 /dev/vipcore'
        ],
        beats: [
          {
            label: 'b0 class_create("vipcore_class")', hl: 2,
            note: '在 sysfs 建出 /sys/class/vipcore_class/ 空类并挂载 vip_devnode() 赋权回调（第492行），但 /dev/ 下仍无 vipcore！',
            callFocus: ['S0_class'], shellFocus: '/sys/class/vipcore_class',
            vfs: { stage: 'class_only', classOnlyText: 'S0.2: /sys/class/vipcore_class 空类\n(仍无 /dev/vipcore!)' },
            cdev: isMisc
              ? { mode: 'none', major: 199, lit: 'misc10', noneLabel: '走 M10 misc_dev', baselines: getVipBaselines(true) }
              : { mode: 'shared', major: 199, name: 'vipcore', lit: 'pillar0', barLabel: 'M199: &file_operations\n[待 device_create]', baselines: getVipBaselines(false) },
            mem: {
              mode: 'va_window', inlineBar3D: true, chunkState: 'ready',
              baseAddr: '0x0000_0040_0000_0000',
              sizeLabel: '40VA MMU 虚地址窗',
              hdrLabel: '40VA MMU + 13分配器 (仅 sysfs 类就绪)',
              desc: 'vipcore_class 已创建并挂载 vip_devnode(0666)，40VA MMU 页表窗口待命。',
              loc: 'vip_drv_vipcore_device.c:474',
              chunkLabel: '0x0000_0040_0000_0000 [40VA MTLB[1024] 虚地址窗口待命]',
              usedRuns: []
            },
            sw: {
              hdrLabel: 'vipdrv_interface_call(\nvipdrv_intrface_e command, void *data) switch(command) 28路待命',
              title: 'vipdrv_interface_call() switch(command) (sysfs类已建)',
              desc: '/sys/class/vipcore_class 已创建，等待 device_create 建节点后进入 open/ioctl。',
              loc: 'vip_drv_vipcore_device.c:474 · vip_drv_interface.c:1280',
              slots: 4, litIdx: 0,
              opsNames: ['[0] INIT (class就绪)', '[6] ALLOC / [18] WRAP_FD', '[33] LOCK_VA (40VA)', '[5] SUBMIT / [7] WAIT']
            },
            shell: buildT1Shell('s0_2', isMisc)
          }
        ]
      },
      {
        id: 'S1', chip: 'S1 建/dev/vipcore', banner: isMisc ? 'S1: misc_register(&vipmisc_device) → /dev/vipcore [10:dyn]' : 'S1: device_create(vipcore_class, MKDEV(199,0), "vipcore") → devtmpfsd 建果!',
        cLines: isMisc
          ? [
              '/* vip_drv_vipcore_device.c:360, 1412 (drvType=1) */',
              'static struct miscdevice vipmisc_device = { .minor=MISC_DYNAMIC_MINOR, .name="vipcore", .fops=&file_operations };',
              'misc_register(&vipmisc_device); /* 占据 Major 10 动态次号 */',
              '// devtmpfsd 创建 /dev/vipcore [10:dyn]，inode->i_fop 初始指向 &def_chr_fops'
            ]
          : [
              '/* vip_drv_vipcore_device.c:1395-1410 (默认 drvType=0 · LOOP_PHY_DEV_START) */',
              'LOOP_PHY_DEV_START  /* 遍历 phy_dev[index] (index < phy_dev_cnt) */',
              '    device_create(vipcore_dev->class, NULL, MKDEV(199, index), NULL, "vipcore");',
              'LOOP_PHY_DEV_END    /* 并在 dev0/ 创建 debugfs 15 项观测文件 */',
              '// init_special_inode() 写入 i_rdev=199:0 与 &def_chr_fops，devtmpfsd 长出节点!'
            ],
        beats: [
          {
            label: 'b0 device_create → /dev/vipcore', hl: 2,
            note: '内核遍历 phy_dev_cnt 调用 device_create 唤醒 devtmpfsd，创建 dentry(/dev/vipcore) 与 inode(i_rdev=199:0, i_fop=&def_chr_fops)！',
            callFocus: ['S1_dev'], shellFocus: 'vipcore',
            vfs: {
              stage: 'created', focusRow: isMisc ? 'vipmisc' : 'vipcore',
              rows: [
                { key: 'vipcore', path: '/dev/\nvipcore', rdev: '199:0', active: !isMisc, present: !isMisc, fopsLabel: '&file_operations' },
                { key: 'vipmisc', path: '/dev/vipcore\n[drvType=1]', rdev: '10:dyn', active: isMisc, present: isMisc, isMisc: true, miscIdleLbl: '&def_chr_fops\n(待misc_open)' }
              ]
            },
            cdev: isMisc
              ? { mode: 'none', major: 199, lit: 'misc10', noneLabel: '未走 chrdev[199]', baselines: getVipBaselines(true) }
              : { mode: 'shared', major: 199, name: 'vipcore', lit: 'pillar0', barLabel: 'M199: vipcore[199:0]\n&file_operations 共享', baselines: getVipBaselines(false) },
            mem: {
              mode: 'va_window', inlineBar3D: true, chunkState: 'ready', lit: true,
              baseAddr: '0x0000_0040_0000_0000',
              sizeLabel: 'dev0/ debugfs (15项已建)',
              hdrLabel: '40VA MMU + debugfs/dev0/ (15项观测 ★)',
              desc: 'vip_drv_os_debug.c:2564 创建 /sys/kernel/debug/viplite/dev0/* 等 15 个观测节点。',
              loc: 'vip_drv_os_debug.c:2564',
              chunkLabel: '0x0000_0040_0000_0000 [dev0/ 15观测已建 · 等待 open/ioctl]',
              usedRuns: []
            },
            sw: {
              hdrLabel: 'vipdrv_interface_call(\nvipdrv_intrface_e command, void *data) switch(command) 28路 · dev0/',
              title: 'device_create + dev0/ 15项debugfs + switch(command)',
              desc: '/dev/vipcore 与 debugfs/dev0/ 均已就绪，等待 libVIPhal.so open() + ioctl()。',
              loc: 'vip_drv_os_debug.c:2564 · vip_drv_interface.c:1280',
              slots: 4, litIdx: 0,
              opsNames: ['[0] INIT / dev0/(15项)', '[6] ALLOC / [18] WRAP_FD', '[33] LOCK_VA (40VA)', '[5] SUBMIT / [7] WAIT']
            },
            shell: buildT1Shell('s1', isMisc)
          }
        ]
      },
      {
        id: 'S2', chip: 'S2 open 换表', banner: 'S2 [用户态系统调用]: libVIPhal.so open("/dev/vipcore") → probes[' + (isMisc ? '10' : '199') + '] → drv_open()',
        cLines: [
          '/* vip_hal_os.c:91 + fs/char_dev.c + vip_drv_vipcore_device.c:201 */',
          'private->device_fd = open("/dev/vipcore", O_RDWR); /* libVIPhal.so */',
          'chrdev_open() -> kobj_lookup(cdev_map, 199:0) -> replace_fops(filp, &file_operations);',
          'static vip_int32_t drv_open(struct inode* inode, struct file* file) /* L201 */',
          '    kdriver->open_device_count++; file->private_data = (void*)kdriver;'
        ],
        beats: [
          {
            label: 'b0 open() 撞 probes 表', hl: 3,
            note: 'viphal_os_init (vip_hal_os.c:91) 首次进入系统调用边界：chrdev_open 撞击 probes[199] 换表并在 L209 写 file->private_data=kdriver！',
            callFocus: ['S2_open'], shellFocus: 'f_op',
            vfs: {
              stage: 'fops_swapped', focusRow: isMisc ? 'vipmisc' : 'vipcore', priv: 'kdriver',
              fopsLabel: '&file_operations',
              rows: [
                { key: 'vipcore', path: '/dev/\nvipcore', rdev: '199:0', active: !isMisc, present: !isMisc, fopsLabel: '&file_operations' },
                { key: 'vipmisc', path: '/dev/vipcore\n[drvType=1]', rdev: '10:dyn', active: isMisc, present: isMisc, isMisc: true, miscActiveLbl: '&misc→\n&file_operations' }
              ]
            },
            cdev: isMisc
              ? { mode: 'none', major: 199, lit: 'misc10', noneLabel: '走 M10 二次换表', baselines: getVipBaselines(true) }
              : { mode: 'shared', major: 199, name: 'vipcore', lit: 'pillar0', barLabel: 'M199: 撞条命中!\n→ &file_operations', baselines: getVipBaselines(false) },
            mem: {
              mode: 'va_window', inlineBar3D: true, chunkState: 'alloc', lit: true,
              baseAddr: '0x0000_0040_0000_0000',
              sizeLabel: 'MTLB[1024] + 13分配器',
              hdrLabel: '40VA MMU 就绪 (kdriver open_device_count=1 ★)',
              desc: 'file#1->f_op 换表完毕并写 file->private_data = kdriver，随时响应 VIPDRV_IOCTL。',
              loc: 'vip_drv_vipcore_device.c:201',
              chunkLabel: '0x0000_0040_0000_0000 [file#1->f_op 换表完毕 · kdriver 就绪]',
              usedRuns: [{ start: 0, len: 4, lit: true }]
            },
            sw: {
              hdrLabel: 'vipdrv_interface_call(\nvipdrv_intrface_e command, void *data) switch(command) 已通 (fops换表)',
              title: 'open() 完成 chrdev_open 二次换表，ioctl 通道打通',
              desc: 'file->f_op = &file_operations，后续 VIPDRV_IOCTL(30000) 直接进 switch(command)。',
              loc: 'vip_drv_vipcore_device.c:201 · vip_drv_interface.c:1280',
              slots: 4, litIdx: 0,
              opsNames: ['[0] INIT ★ 上下文就绪', '[6] ALLOC / [18] WRAP_FD', '[33] LOCK_VA (40VA)', '[5] SUBMIT / [7] WAIT']
            },
            shell: buildT1Shell('s2', isMisc)
          }
        ]
      },
      {
        id: 'S3', chip: 'S3 WRAP/MMU', banner: 'S3 [syscall ioctl]: viphal_os_call_drv() → drv_ioctl → vipdrv_interface_call(WRAP_USER_FD) → vipdrv_mmu_map',
        cLines: [
          '/* vip_hal_os.c:229 + vip_drv_interface.c:951,1280 + vip_drv_video_memory.c:1310 + vip_drv_mmu.c:1574 */',
          'ioctl(fd, VIPDRV_IOCTL, &ioctl_data); /* cmd = WRAP_USER_FD(18) / LOCK_VA(33) */',
          'vipdrv_interface_call() -> do_wrap_user_fd() -> vipdrv_mem_wrap_userfd(fd=4, ...);',
          'vipdrv_mmu_map(mmu_handle, phys_table, phys_num, size_table, &va, ...); /* 内核内部页表映射 */',
          '// dma_buf_get(4) + 40-bit MTLB->STLB 页表写入完成!'
        ],
        beats: [
          {
            label: 'b0 dma_buf 导入 + 40VA', hl: 2,
            note: 'drv_ioctl → vipdrv_interface_call(18) → do_wrap_user_fd (L951) → vipdrv_mem_wrap_userfd → vipdrv_mmu_map (L1574)！',
            callFocus: ['S3_wrap'], shellFocus: 'mem_mapping',
            vfs: { stage: 'fops_swapped', focusRow: isMisc ? 'vipmisc' : 'vipcore', priv: 'kdriver', fopsLabel: '&file_operations', rows: [{ key: 'vipcore', path: '/dev/\nvipcore', rdev: isMisc ? '10:dyn' : '199:0', active: true, present: true, isMisc, fopsLabel: '&file_operations' }] },
            cdev: isMisc
              ? { mode: 'none', major: 199, lit: 'misc10', noneLabel: 'M10 drv_ioctl', baselines: getVipBaselines(true) }
              : { mode: 'shared', major: 199, name: 'vipcore', lit: 'pillar0', barLabel: 'M199: drv_ioctl()\ncmd=18,33 命中', baselines: getVipBaselines(false) },
            mem: {
              mode: 'sgtable', chunkState: 'mapped', lit: 'sgt', segCount: 8, allocCount: 6,
              hdrLabel: 'dma_buf_get(fd=4) 导入 → 40VA STLB + mem_database',
              topLeftActive: true, topLeftLabel: '外部 dma_buf(fd=4)\ndma_buf_get() 导入',
              topRightActive: true, topRightLabel: 'vipdrv_mmu_map() ★\nMTLB→STLB 写 PTE',
              topLink: true, segTitlePrefix: 'imported_sg_pfn',
              chunkLabel: 'sg_table → 40VA STLB + mem_database',
              botLeftActive: true, botLeftLabel: 'wrap-dma-buf 分配器\n(非本驱动导出)',
              botRightActive: true, botRightLabel: 'page_generation++ ★\n76ed7fe TLB 安全'
            },
            sw: {
              hdrLabel: 'vipdrv_interface_call(\nvipdrv_intrface_e command, void *data) switch(command) → MMU 映射',
              title: 'case 18 WRAP_USER_FD + case 33 LOCK_VA 分发',
              desc: 'vip_drv_interface.c:1280 switch(command) 命中 do_wrap_user_fd(18) / LOCK_VA(33)。',
              loc: 'vip_drv_interface.c:951, 1280',
              slots: 4, litIdx: 1,
              opsNames: ['[0] INIT (已完成)', '[18] WRAP_USER_FD ★ fd=4', '[33] LOCK_VA ★ 40VA窗口', '[5] SUBMIT / [7] WAIT']
            },
            shell: buildT1Shell('s3', isMisc)
          }
        ]
      },
      {
        id: 'S4', chip: 'S4 SUBMIT → IRQ', banner: 'S4 [ioctl→kthread]: do_submit_task → vipdrv_task_desc_submit → daemon/core kthread → IRQ 唤醒',
        cLines: [
          '/* vip_drv_interface.c:702,708 + vip_drv_task_common.c + vip_drv_task_parallel_sync.c:97,163 */',
          'do_submit_task() -> vipdrv_task_desc_submit(sbmt_para); /* -> vipdrv_task_tcb_submit 入队 */',
          'vipdrv_task_daemon_thread_handle() -> query_hardware_dispatch() -> vipdrv_os_set_signal(); /* kthread */',
          'vipdrv_task_core_thread_handle() -> 写 NPU REG -> wait IRQ -> wake(wait_signal); /* kthread */',
          '// daemon 与 core 为 vipdrv_os_create_thread 启动的内核异步线程，非 App 直调!'
        ],
        beats: [
          {
            label: 'b0 任务入队与双核执行', hl: 1,
            note: 'do_submit_task (L708) 调 vipdrv_task_desc_submit 入队 tskTCB_queue，再由内核线程 daemon/core_thread_handle (L97/L163) 异步驱动 Core0/1！',
            callFocus: ['S4_submit'], shellFocus: 'core_loading',
            vfs: { stage: 'fops_swapped', focusRow: isMisc ? 'vipmisc' : 'vipcore', priv: 'kdriver', fopsLabel: '&file_operations', rows: [{ key: 'vipcore', path: '/dev/\nvipcore', rdev: isMisc ? '10:dyn' : '199:0', active: true, present: true, isMisc, fopsLabel: '&file_operations' }] },
            cdev: isMisc
              ? { mode: 'none', major: 199, lit: 'misc10', noneLabel: 'M10 SUBMIT', baselines: getVipBaselines(true) }
              : { mode: 'shared', major: 199, name: 'vipcore', lit: 'pillar0', barLabel: 'M199: drv_ioctl()\ncmd=5 SUBMIT_TASK', baselines: getVipBaselines(false) },
            mem: {
              mode: 'sgtable', chunkState: 'mapped', lit: 'pool', segCount: 8, allocCount: 8,
              hdrLabel: 'NPU Core0/1 DMA 访存 (40VA MMU → 物理显存)',
              topLeftActive: true, topLeftLabel: 'tskTCB max_heap ★\ndaemon→core 调度',
              topRightActive: true, topRightLabel: 'NPU 40VA DMA ★\ngeneration 校验安全',
              topLink: true, segTitlePrefix: 'npu_dma_seg',
              chunkLabel: 'Core0 / Core1 执行 WAIT-LINK 命令流 → 完成产生 IRQ 唤醒 wait_signal',
              botLeftActive: true, botLeftLabel: 'dev0/task_dispatch',
              botRightActive: true, botRightLabel: 'PM = RUN (0x4)'
            },
            sw: {
              hdrLabel: 'vipdrv_interface_call(\nvipdrv_intrface_e command, void *data) switch(command) → Core0/1',
              title: 'case 5 SUBMIT_TASK + case 7 WAIT_TASK 分发',
              desc: 'switch(command) 命中 do_submit_task(5) 入 max_heap，daemon/core kthread 执行后由 WAIT_TASK(7) 唤醒。',
              loc: 'vip_drv_interface.c:708, 1280',
              slots: 4, litIdx: 3,
              opsNames: ['[0] INIT (已完成)', '[18] WRAP_FD (fd=4)', '[33] LOCK_VA (40VA)', '[5/7] SUBMIT ★ → WAIT']
            },
            shell: buildT1Shell('s4', isMisc)
          }
        ]
      },
      {
        id: 'S5', chip: 'S5 release/destroy', banner: 'S5 [close + rmmod]: drv_release() | module_exit → vipdrv_platform_remove → drv_destroy_device() 逆序拆除',
        cLines: [
          '/* vip_drv_vipcore_device.c:225, 1492-1539 + vip_drv_vipcore_driver.c:704,851 */',
          'drv_release() -> kdriver->open_device_count--; vipdrv_destroy(); /* L225,234 */',
          'drv_destroy_device(): /* 严格与 probe 构造逆序! */',
          '    vipdrv_debug_destroy_fs() -> vipdrv_destroy_chrdev(199:0) -> vipdrv_destroy_class();',
          '    vipdrv_unregister_chrdev() -> unregister_chrdev(199, "vipcore"); /* L1532 摘 probes[199]! */'
        ],
        beats: [
          {
            label: 'b0 逆序销毁节点', hl: 3,
            note: 'close(fd) 进入 drv_release (L225)；rmmod 按 debugfs -> destroy_chrdev -> destroy_class -> unregister_chrdev 严格逆序清理！',
            callFocus: ['S5_exit'], shellFocus: '-',
            vfs: { stage: 'deleted', focusRow: 'vipcore', rows: [{ key: 'vipcore', path: '/dev/\nvipcore', rdev: '199:0', active: false, present: false, delGhost: true }] },
            cdev: { mode: 'deleted', major: 199, delLabel: '- M199 已摘除!\n(unregister_chrdev)', baselines: getVipBaselines(isMisc) },
            mem: {
              mode: 'va_window', inlineBar3D: true, chunkState: 'free', lit: true,
              baseAddr: '0x0000_0040_0000_0000',
              sizeLabel: 'MMU unmap + dma_buf_put',
              hdrLabel: '40VA MMU unmap + dma_buf_put() 清理完毕',
              desc: '逆序释放 40VA STLB 与导入外部 dma_buf 引用，清空 mem_database。',
              loc: 'vip_drv_vipcore_device.c:225, 1492',
              chunkLabel: '0x0000_0040_0000_0000 [逆序清理 40VA STLB 与导入 dma_buf]',
              usedRuns: [{ start: 0, len: 6, kind: 'freed', lit: true }]
            },
            sw: {
              hdrLabel: 'vipdrv_interface_call(\nvipdrv_intrface_e command, void *data) switch(command) · 已销毁',
              title: 'drv_release & drv_destroy_device 完成',
              desc: 'dev0/ debugfs -> device_destroy -> class_destroy -> unregister_chrdev(199) 逆序清空。',
              loc: 'vip_drv_vipcore_device.c:225, 1492',
              slots: 4, litIdx: -1,
              opsNames: ['- debugfs/dev0/ 已销毁', '- /dev/vipcore 已摘除', '- vipcore_class 已拆除', '- probes[199] 已释放']
            },
            shell: buildT1Shell('s5', isMisc)
          }
        ]
      }
    ];
  }

  function getVipBaselines(miscLit) {
    return [
      {
        major: 10, y: 1.05, col: 0x0ea5e9, dim: !miscLit,
        lbl: miscLit ? 'M10: &misc_fops\n[vipmisc_dev ★]' : 'M10: &misc_fops\n[drvType=1 可选]',
        title: 'M10: MISC_MAJOR (vip_drv_vipcore_device.c:363 drvType=1)',
        desc: '仅当加载模块指定 drvType=1 时使用 misc_register(&vipmisc_device)；默认 drvType=0 走 M199。',
        loc: 'vip_drv_vipcore_device.c:363, 429'
      }
    ];
  }

  function buildT1Shell(beatKey, isMisc) {
    const devSpec = isMisc ? 'c 10:dyn 0666' : 'c 199:0 0666';
    if (beatKey === 's0_b0') {
      return {
        devTree: [{ t: '/dev/', tag: 'dim' }],
        sysTree: [{ t: '/sys/class/', tag: 'dim' }],
        procTree: [{ t: '/proc/devices [10:misc]', tag: '' }]
      };
    }
    if (beatKey === 's0_b1') {
      return {
        devTree: [{ t: '/dev/', tag: 'dim' }],
        sysTree: [{ t: '/sys/class/', tag: 'dim' }],
        procTree: [isMisc ? { t: '+ /proc/devices [10:misc]', tag: 'add' } : { t: '+ /proc/devices [199:vipcore]', tag: 'add' }]
      };
    }
    if (beatKey === 's0_2') {
      return {
        devTree: [{ t: '/dev/', tag: 'dim' }],
        sysTree: [{ t: '+ /sys/class/vipcore_class/', tag: 'add' }],
        procTree: [{ t: isMisc ? '/proc/devices [10:misc]' : '/proc/devices [199:vipcore]', tag: '' }]
      };
    }
    if (beatKey === 's1') {
      return {
        devTree: [{ t: `+ /dev/vipcore (${devSpec})`, tag: 'add' }],
        sysTree: [
          { t: `+ /sys/class/vipcore_class/vipcore -> /sys/devices/virtual/vipcore_class/vipcore`, tag: 'add' },
          { t: `+ /sys/dev/char/${isMisc ? '10:dyn' : '199:0'} -> /sys/devices/virtual/${isMisc ? 'misc/vipcore' : 'vipcore_class/vipcore'}`, tag: 'add' },
          { t: '+ /sys/kernel/debug/viplite/dev0/vip_info', tag: 'add' },
          { t: '+ /sys/kernel/debug/viplite/dev0/vip_freq', tag: 'add' },
          { t: '+ /sys/kernel/debug/viplite/dev0/core_loading', tag: 'add' },
          { t: '+ /sys/kernel/debug/viplite/dev0/mem_mapping', tag: 'add' }
        ],
        procTree: [{ t: isMisc ? '/proc/devices [10:misc]' : '/proc/devices [199:vipcore]', tag: '' }]
      };
    }
    if (beatKey === 's2') {
      return {
        devTree: [{ t: `~ /dev/vipcore (${devSpec} open=1)`, tag: 'mod' }],
        sysTree: [
          { t: '/sys/class/vipcore_class/vipcore -> /sys/devices/virtual/vipcore_class/vipcore', tag: '' },
          { t: '~ /sys/kernel/debug/viplite/dev0/vip_info (Core0/Core1 MMIO)', tag: 'mod' }
        ],
        procTree: [{ t: '+ /proc/self/fd/3 -> /dev/vipcore', tag: 'add' }]
      };
    }
    if (beatKey === 's3') {
      return {
        devTree: [{ t: `/dev/vipcore (${devSpec} open=1)`, tag: '' }],
        sysTree: [
          { t: '+ /sys/kernel/debug/viplite/dev0/mem_mapping (0x0000_0040_0000_0000)', tag: 'add' },
          { t: '~ /sys/kernel/debug/viplite/dev0/mem_profile (page_generation=7)', tag: 'mod' }
        ],
        procTree: [
          { t: '/proc/self/fd/3 -> /dev/vipcore', tag: '' },
          { t: '+ /proc/self/fd/4 -> dma_buf_imported', tag: 'add' }
        ]
      };
    }
    if (beatKey === 's4') {
      return {
        devTree: [{ t: `~ /dev/vipcore (${devSpec} SUBMIT_TASK)`, tag: 'mod' }],
        sysTree: [
          { t: '~ /sys/kernel/debug/viplite/dev0/task_dispatch (max_heap[0])', tag: 'mod' },
          { t: '~ /sys/kernel/debug/viplite/dev0/core_loading (Core0=94% Core1=92%)', tag: 'mod' }
        ],
        procTree: [
          { t: '/proc/self/fd/3 -> /dev/vipcore', tag: '' },
          { t: '/proc/self/fd/4 -> dma_buf_imported', tag: '' }
        ]
      };
    }
    return {
      devTree: [{ t: '- /dev/vipcore (removed)', tag: 'del' }],
      sysTree: [
        { t: '- /sys/class/vipcore_class/vipcore', tag: 'del' },
        { t: '- /sys/kernel/debug/viplite/dev0/vip_info', tag: 'del' }
      ],
      procTree: [{ t: isMisc ? '- /proc/devices [10:misc]' : '- /proc/devices [199:vipcore]', tag: 'del' }]
    };
  }

  // =========================================================================
  // BUILD TAB 1: FULL 1:1 4-ZONE VIPCORE SCENE + TIMELINE CODE-BEAT SYNC
  // =========================================================================
  function buildTab1Scene() {
    const PREFABS = window.CodeExplainer3DPrefabs;
    const steps = getTab1Steps();
    if (t1StepIdx >= steps.length) t1StepIdx = 0;
    const step = steps[t1StepIdx];
    if (t1BeatIdx >= step.beats.length) t1BeatIdx = 0;
    const beat = step.beats[t1BeatIdx];

    // 1. Zone 1 (Left x=-30.5): Canonical Depth-Indented ChronoCallTree3D — separates Kernel Probe vs Syscall vs Kthread
    const callTreeNodes = [
      { id: 'S0_entry', depth: 0, tier: 'kernel',  label: '① [probe] drv_construct_device()', cls: 't4-cell', desc: 'module_drv_init(L850) → vipdrv_platform_probe(L673) → drv_init(L428) 纯内核探测，无上层 App', loc: 'vip_drv_vipcore_driver.c:428 · device.c:1341' },
      { id: 'S0_reg',   depth: 1, tier: 'kernel',  label: '② register_chrdev(199)',           cls: 't4-cell', desc: 'chrdevs[199] 占号 + probes[199] 挂载 &file_operations', loc: 'vip_drv_vipcore_device.c:444,1364', structId: 'file_operations' },
      { id: 'S0_class', depth: 1, tier: 'kernel',  label: '③ class_create("vipcore_class")',  cls: 't4-cell', desc: '建 sysfs 类并绑定 vip_devnode 0666', loc: 'vip_drv_vipcore_device.c:474,1369' },
      { id: 'S1_dev',   depth: 1, tier: 'kernel',  label: '④ create_chrdev(199:0) ★节点',       cls: 't4-cell', desc: 'device_create 唤醒 devtmpfsd 长出 /dev/vipcore 静态果实', loc: 'vip_drv_vipcore_device.c:367,1410', structId: 'inode' },
      { id: 'S2_open',  depth: 0, tier: 'syscall', label: '⑤ [syscall] open("/dev/vipcore")', cls: 't4-cell', desc: 'viphal_os_init(L91) open("/dev/vipcore") → probes[199] 换表进 drv_open(L201)', loc: 'vip_hal_os.c:91 · device.c:201', structId: 'file' },
      { id: 'S3_wrap',  depth: 1, tier: 'syscall', label: '⑥ ioctl WRAP_USER_FD / mmu_map',   cls: 't4-cell', desc: 'drv_ioctl → interface_call(L1280) → do_wrap_user_fd(L951) → mmu_map(L1574)', loc: 'vip_drv_interface.c:951 · mmu.c:1574', structId: 'vipdrv_mmu_info_t' },
      { id: 'S4_submit',depth: 1, tier: 'kthread', label: '⑦ [kthread] daemon/core 调度',     cls: 't4-cell', desc: 'do_submit_task(L708) → desc_submit → kthread daemon(L97)/core(L163) 等 IRQ', loc: 'vip_drv_interface.c:708 · sync.c:97,163', structId: 'vipdrv_task_control_block_t' },
      { id: 'S5_exit',  depth: 0, tier: 'kernel',  label: '⑧ [退出] drv_release / destroy()', cls: 't4-cell', desc: 'close→drv_release(L225) | rmmod→platform_remove→drv_destroy_device(L1492)', loc: 'vip_drv_vipcore_device.c:225,1492' }
    ];

    const firstLitIdx = callTreeNodes.findIndex(x => (beat.callFocus || []).includes(x.id));
    const treeSteps = callTreeNodes.map((cn, idx) => {
      const isLit = (beat.callFocus || []).includes(cn.id);
      const isDone = firstLitIdx >= 0 && idx < firstLitIdx;
      return {
        nodeId: 't1_' + cn.id,
        lbl: cn.label,
        depth: cn.depth,
        isActive: isLit,
        isDone: isDone,
        isCaller: cn.tier === 'syscall' && !isLit && !isDone,
        col: isLit ? 0xf59e0b : (isDone ? 0x10b981 : (cn.tier === 'syscall' ? 0xa855f7 : (cn.tier === 'kthread' ? 0x34d399 : 0x38bdf8))),
        meta: {
          title: cn.label,
          structId: cn.structId,
          desc: cn.desc,
          loc: cn.loc,
          pills: [['cyan', 'ChronoCallTree3D'], isLit ? ['amber', '当前拍'] : ['blue', cn.tier]],
          _onClick: () => { if (idx <= 5) setTab1Step(Math.min(idx, steps.length - 1)); }
        },
        onClick: () => { if (idx <= 5) setTab1Step(Math.min(idx, steps.length - 1)); }
      };
    });
    PREFABS.buildCanonicalChronoCallTree3D(mainGroup, {
      trunkX: -35.2,
      headerLabel: `Zone 1 · 时序调用树\n(${t1Variant === 'misc10' ? 'drvType=1 M10对比' : 'Probe + Syscall + Exit'})`,
      hdrY: 11.4,
      yTop: 8.6,
      yBot: -9.8,
      steps: treeSteps,
      arcs: [
        { from: 0, to: 1, kind: 'direct', isLit: (beat.callFocus || []).includes('S0_reg') },
        { from: 0, to: 2, kind: 'direct', isLit: (beat.callFocus || []).includes('S0_class') },
        { from: 0, to: 3, kind: 'direct', isLit: (beat.callFocus || []).includes('S1_dev') },
        { from: 4, to: 5, kind: 'dispatch', isLit: (beat.callFocus || []).includes('S3_wrap') },
        { from: 4, to: 6, kind: 'dispatch', isLit: (beat.callFocus || []).includes('S4_submit') }
      ]
    }, addLabel);

    // 2. Zone 2 Upper (-2.5, +6.0): VfsTripleMatrix3D
    const vfsRefs = PREFABS.buildMatureVfsTripleMatrix3D(mainGroup, { cx: -2.5, cy: 6.0, scale: 0.62, state: beat.vfs }, (m, t, c, mt, o) => addLabel(m, t, c, mt, o));
    // 3. Zone 2 Lower (-2.5, -9.8): GenPoolMemory3D (40VA MMU + dma_buf_get import, ZERO fake anon_inode export!)
    const memRefs = PREFABS.buildMatureGenPoolMemory3D(mainGroup, { cx: -2.5, cy: -9.8, scale: 0.52, state: beat.mem }, (m, t, c, mt, o) => addLabel(m, t, c, mt, o));
    // 4. Zone 3 Upper (+17.8, +6.6): CdevMapProbesRack3D (shared M199 bar or M10 misc)
    const cdevRefs = PREFABS.buildMatureCdevMapRack3D(mainGroup, { cx: 17.8, cy: 6.6, scale: 0.56, state: beat.cdev }, (m, t, c, mt, o) => addLabel(m, t, c, mt, Object.assign({}, o, {
      _hookClick: true
    })));
    // Allow clicking M199 rack anchor to open Cdev4StationModal3D!
    if (cdevRefs.probeAnchorMesh) {
      cdevRefs.probeAnchorMesh.userData._meta = {
        title: 'M199 vipcore (点击展开四站寻址弹窗)',
        structId: 'file_operations',
        desc: '点击按钮或在左侧打开「M199 四站寻址弹窗 (Cdev4StationModal3D)」详细追踪 file → inode → probes[199] → drv_ioctl！',
        loc: 'vip_drv_vipcore_device.c:346,1363',
        _onClick: () => openCdevModal()
      };
    }

    // 5. Zone 3 Lower (+17.8, -8.8): buildMatureXArrayRack3D visual rack strictly labeled vipdrv_interface_call() switch(command)
    const swRefs = PREFABS.buildMatureXArrayRack3D(mainGroup, { cx: 17.8, cy: -8.8, scale: 0.64, state: beat.sw }, (m, t, c, mt, o) => addLabel(m, t, c, mt, o));
    const swAnchor = swRefs.focusMesh || swRefs.activeSlotMesh;

    // Arched 3D pipes between zones at exact causal moment (ZERO spoiler!)
    if (vfsRefs.fileAnchorMesh && cdevRefs.probeAnchorMesh && beat.vfs.stage !== 'none' && beat.vfs.stage !== 'class_only') {
      const targetCdev = t1Variant === 'misc10' && cdevRefs.miscMesh ? cdevRefs.miscMesh : cdevRefs.probeAnchorMesh;
      makeArchedPipe(vfsRefs.inodeAnchorMesh, targetCdev, 0x38bdf8, 0.052, 2.2);
      if (beat.vfs.stage === 'fops_swapped') {
        makeArchedPipe(cdevRefs.fopsCapMesh, vfsRefs.fileAnchorMesh, 0x10b981, 0.058, 2.8);
      }
    }
    if (cdevRefs.fopsCapMesh && swAnchor && beat.vfs.stage === 'fops_swapped') {
      makeArchedPipe(cdevRefs.fopsCapMesh, swAnchor, 0xa78bfa, 0.055, 2.1);
    }
    if (swAnchor && memRefs.focusMesh && beat.mem && beat.mem.chunkState === 'mapped') {
      makeArchedPipe(swAnchor, memRefs.focusMesh, 0x34d399, 0.058, 2.0);
    }

    // 6. Render Right Zone 4 LiveKernelStateShell3D (strictly command-free!)
    renderLiveShell('#tab1-shell-card', beat.shell, beat.shellFocus);
    // 7. Render Bottom TimelineCodeBeatSync Overlay
    renderTimelineOverlay(steps, t1StepIdx, t1BeatIdx, 'vip_drv_vipcore_device.c', step.id);
    // 8. Sync sidebar step chips & camera avoidance
    renderTab1Controls(steps);
    applySafeShellCamera(1, step.cLines.length);
  }

  // =========================================================================
  // TAB 2: 业务逻辑 — CV .nb & AcuityLLM 多模态 + Before/After 对比 + 5模态
  // =========================================================================
  function getTab2Steps() {
    if (t2Mode === 'contrast') {
      return [
        {
          id: 'T2_CMP', chip: '对照: 无vs有 LOCK_VA/Tie',
          banner: '宏观对比 framing: 无 Weight-Tie & LOCK_VA 方案 (左·红) vs Viplite/AcuityLLM 量产方案 (右·绿)',
          cLines: [
            '/* nbg_fmt_descriptor.h:160 + vip_llm_kv_cache.cc */',
            'vip_uint32_t shared_wb:1; /* 1: 权重留在友网络共享缓冲，禁止重复拷贝! */',
            'vip_drv_interface(VIPDRV_INTRFACE_LOCK_VIDEO_MEMORY, ...); /* 锁定连续 40VA */',
            'vipdrv_mmu_map(phys_table, ..., fixed_40va); /* Decode每token零重编译切换PA! */'
          ],
          beats: [
            { label: 'b0 双方案并发对比', hl: 1, note: '左侧传统单模型独立拷贝权重+固定死KV槽导致 OOM 与 Prefill/Decode 割裂；右侧通过 shared_wb Weight-Tie + LOCK_VA/FILL_PA 零拷贝解决！' }
          ]
        }
      ];
    }
    if (t2Mode === 'cv') {
      return [
        {
          id: 'CV0', chip: 'VPMN .nb加载',
          banner: 'CV 经典视觉链 Step 1: 磁盘 .nb ("VPMN" 64B Header + 16 动态节区表) → ta-runtime/vpm_run → vip_create_network()',
          cLines: [
            '/* nbg_fmt/inc/nbg_fmt_v1.h:81 + nbg_linker/nbg_lk.c:513 + ta-runtime-api.c:325 */',
            'typedef struct _nbg_header { vip_char_t magic[4]; /* "VPMN" */ ... };',
            'vip_create_network(&net_param, sizeof(net_param), &ctx->network);',
            '// 解析 16 张动态表 (layers/ops/coeff/patch/ppu) 写入 nbg_fmt_descriptor_t!'
          ],
          beats: [{ label: 'b0 校验 VPMN 与 16 段', hl: 2, note: 'Code-Graph 实证 ta-runtime-api.c:325 与 vip_llm_network.cc:370 调用 nbg_lk.c:513 vip_create_network。' }]
        },
        {
          id: 'CV1', chip: 'Prepare + Y分流',
          banner: 'CV 经典视觉链 Step 2: vip_prepare_network() → 40VA 补丁打桩 + Y 型分流 NPU 段 vs CPU Hook',
          cLines: [
            '/* nbg_linker/nbg_lk.c:736 + nbg_linker/inc/nbg_lk_network.h:519 */',
            'vip_prepare_network(network);',
            '/* layer index: | | | O | | -> 切分成 Seg0(NPU) + Seg1(CPU Hook) + Seg2(NPU) */',
            'vip_set_input / vip_set_output -> patch_data_table 注入真实 40VA!'
          ],
          beats: [{ label: 'b0 Y型分段与VA打桩', hl: 1, note: '不支持 NPU 的自定义后处理算子会被拆入 nbglk_segment_t CPU segment，由 nbglk_sw_do_layer 接力！' }]
        },
        {
          id: 'CV2', chip: 'Run + 引擎执行',
          banner: 'CV 经典视觉链 Step 3: vip_run_network() → NN(Convolution)/TP(Tensor)/SH(Shader)/PPU 硬件流水',
          cLines: [
            '/* nbg_linker/nbg_lk.c:858 + nbg_linker/inc/nbg_lk_cpu.h:124 */',
            'vip_run_network(network);',
            '// NPU Segment → libVIPhal ioctl(SUBMIT_TASK) → NN/TP/SH 核心并行',
            '// CPU Hook    → nbglk_sw_do_layer() 计算后自动续跑下一 NPU Segment!'
          ],
          beats: [{ label: 'b0 NPU+CPU接力完结', hl: 1, note: '单次 vip_run_network 串起整个 DAG；通过 vip_wait_network(nbglk_wait_network) 等待中断完成。' }]
        }
      ];
    }
    return [
      {
        id: 'LLM0', chip: '5模态前端路由',
        banner: 'AcuityLLM 5大模态统一进门: acuityllm-example → backend_viplite_llm.cc → vip_llm_create_engine()',
        cLines: [
          '/* AcuityLLM_Runtime/examples/... + backend_viplite_llm.cc:32 + vip_llm.cc:505 */',
          'vip_llm_create_engine(engine_json_file, &llm);',
          '// 按模态自动装载: Encode(Img/Mel) → Embedding → Prefill → Decode Loop → Postprocess'
        ],
        beats: [{ label: 'b0 多模态 Phase 构建', hl: 1, note: 'Whisper/Qwen3-ASR 先过 Eigen Mel/Encode，Qwen-VL 先跑 Vision ViT，随后统一汇聚进 Transformer Prefill。' }]
      },
      {
        id: 'LLM1', chip: 'LOCK_VA + KV环',
        banner: 'AcuityLLM KV-Cache 核心: LOCK_VA 锁 40VA + vip_llm_run_engine() (RoPE/Mask/Phase)',
        cLines: [
          '/* vip_llm_kv_cache.cc:61 + vip_llm.cc:716,726,736,743 */',
          'llm_kv_cache_tensor_set(llm, llm_tensor); /* LLM_TENSOR_USAGE_KV_CACHE */',
          'llm_rotary_generate_cos_sin(llm); llm_mask_generate_mask(llm);',
          'for (PhaseBase* phase : llm->phases) llmOnError(phase->run(llm));'
        ],
        beats: [{ label: 'b0 自回归 Token 循环', hl: 2, note: '每个 Token 经 llm_rotary_generate_cos_sin 与 llm_mask_generate_mask 更新位置编码/掩码后调用 phase->run(llm)！' }]
      }
    ];
  }

  function buildTab2Scene() {
    const steps = getTab2Steps();
    if (t2StepIdx >= steps.length) t2StepIdx = 0;
    const step = steps[t2StepIdx];
    const beat = step.beats[0];

    if (t2Mode === 'contrast') {
      // Side-by-side Before (Red/Left) vs After (Emerald/Right) Contrastive 3D Comparison!
      const badWall = makeEdgesBox(11.5, 13.0, 0.35, 0x2c0a14, 0xf43f5e, 0.9, 0.28);
      badWall.position.set(-7.5, 0.0, -0.4);
      mainGroup.add(badWall);
      addLabel(badWall, '❌ 传统孤立方案 (无 Weight-Tie / 无 LOCK_VA)', 't4-layer-tag del-field', {
        title: '传统推理痛点 (Before Framing)', desc: 'Prefill 与 Decode 各存一份权重导致 DDR 翻倍占用；自回归每扩容必重新 compile/map 导致卡顿或 OOM。', loc: 'acuityllm_runtime vs 传统实现'
      }, { anchorCfg: { ax: 0, ay: 6.5, az: 0, attach: 'bottom' }, dy: -4 });

      const badRows = [
        { y: 3.8, txt: 'Prefill 副本权重 (2.4 GB)', col: 0x9f1239 },
        { y: 1.4, txt: 'Decode 副本权重 (+2.4 GB 重复!)', col: 0xbe123c },
        { y: -1.0, txt: 'KV Cache 固定死长 → 越界 OOM!', col: 0xe11d48 },
        { y: -3.4, txt: '单算子回落 CPU → 全局中断断流', col: 0x881337 }
      ];
      badRows.forEach(r => {
        const b = makeEdgesBox(8.6, 1.35, 0.6, r.col, 0xfda4af, 0.92, 0.42);
        b.position.set(-7.5, r.y, 0.2);
        mainGroup.add(b);
        addLabel(b, r.txt, 't4-cell del-field', { title: r.txt, desc: '未经 Viplite shared_wb 与 40VA LOCK_VA 优化的典型痛点。' });
      });

      const goodWall = makeEdgesBox(12.2, 13.0, 0.35, 0x052e2b, 0x10b981, 0.9, 0.28);
      goodWall.position.set(7.5, 0.0, -0.4);
      mainGroup.add(goodWall);
      addLabel(goodWall, '✅ Viplite + AcuityLLM 方案 (Weight-Tie + LOCK_VA)', 't4-layer-tag done-field', {
        title: 'Viplite + AcuityLLM 优化闭环 (After)', desc: '1 份权重 shared_wb 全 Phase 复用 + 40VA LOCK_VA/FILL_PA 无感扩容 KV-Cache！', loc: 'nbg_fmt_descriptor.h:160 · vip_llm_kv_cache.cc'
      }, { anchorCfg: { ax: 0, ay: 6.5, az: 0, attach: 'bottom' }, dy: -4 });

      const sharedW = makeEdgesBox(8.8, 1.55, 0.85, 0x065f46, 0x34d399, 0.96, 0.52);
      sharedW.position.set(7.5, 3.6, 0.3);
      mainGroup.add(sharedW);
      pulseTargets.push(sharedW);
      addLabel(sharedW, '1 份 Coeff 显存 (shared_wb=1 Weight-Tie ★)\nPrefill + Decode + 5模态共享零拷贝', 't4-cell done-field', {
        title: 'shared_wb=1 Weight-Tie', structId: 'nbg_desc_operation_t', desc: 'abs_share_id 跨网络共享 coeff_data 显存，省下 50% DDR。', loc: 'nbg_fmt_descriptor.h:160'
      });

      const kvPool = makeEdgesBox(8.8, 1.45, 0.72, 0x0284c7, 0x38bdf8, 0.94, 0.45);
      kvPool.position.set(7.5, 1.1, 0.25);
      mainGroup.add(kvPool);
      addLabel(kvPool, '40VA LOCK_VA 锁虚址 + FILL_PA 按页递增\n自回归千 Token 零重编译扩容', 't4-cell active-field', {
        title: 'LOCK_VA + FILL_PA', structId: 'llm_tensor_t', desc: 'VIPDRV_INTRFACE_LOCK_VIDEO_MEMORY 先锁定连续 40-bit 虚址，推理推进按页绑定物理 PA。', loc: 'vip_drv_interface.c · vip_llm_kv_cache.cc'
      });

      const ySplit = makeEdgesBox(8.8, 1.45, 0.72, 0x4f46e5, 0xa5b4fc, 0.94, 0.42);
      ySplit.position.set(7.5, -1.4, 0.25);
      mainGroup.add(ySplit);
      addLabel(ySplit, 'Y 型调度: libacuityllm_rt.so → libviplite_llm.so (+libvipllm.a)\n→ libNBGlinker.so → libVIPhal.so → NPU Core0/1', 't4-cell active-field', {
        title: 'Y 型分段调度', structId: 'vip_network_t', desc: 'NPU 算子聚拢为硬件高速段，nbglk_sw_do_layer CPU 后处理无缝接力。', loc: 'nbg_linker/inc/nbg_lk_network.h:519'
      });

      const perf = makeEdgesBox(8.8, 1.35, 0.65, 0x0f766e, 0x5eead4, 0.92, 0.38);
      perf.position.set(7.5, -3.7, 0.2);
      mainGroup.add(perf);
      addLabel(perf, 'Qwen3-ASR Eigen 提速 18x (-O2) + 多核均衡\nper-core utilization + ta-log 闭环观测', 't4-cell done-field', {
        title: 'AcuityLLM TPS 公司深度优化', desc: '参见 CMakeLists.txt:6 (-O2 消除 Eigen ASR 18x 瓶颈)、76ed7fe TLB 修复、1eab137 利用率统计。', loc: 'AcuityLLM_Runtime/CMakeLists.txt:4-9'
      });

      makeArchedPipe(sharedW, kvPool, 0x10b981, 0.06, 0.6);
      makeArchedPipe(kvPool, ySplit, 0x38bdf8, 0.06, 0.6);
    } else if (t2Mode === 'cv') {
      // CV .nb Disk ("VPMN" + 16 Tables) -> Parse -> Y-Splitter -> NN/TP/SH Cores!
      const disk = new THREE.Mesh(
        new THREE.CylinderGeometry(2.6, 2.6, 2.2, 24),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0ea5e9, emissiveIntensity: t2StepIdx === 0 ? 0.6 : 0.3, roughness: 0.25 })
      );
      disk.position.set(-10.5, 1.5, 0);
      disk.add(new THREE.LineSegments(new THREE.EdgesGeometry(disk.geometry), new THREE.LineBasicMaterial({ color: 0x7dd3fc })));
      mainGroup.add(disk);
      animObjects.push(disk);
      addLabel(disk, 'model.nb 磁盘镜像\n"VPMN" 64B头 + 16 动态节区表', 't4-cell ' + (t2StepIdx === 0 ? 'active-field' : 'done-field'), {
        title: 'nbg_fixed_header_t ("VPMN")', structId: 'nbg_fmt_descriptor_t',
        desc: '含 header(magic="VPMN"), memory_pool, layer_table, operation_table, patch_data_table, coeff_data 等 16 段。', loc: 'nbg_fmt/inc/nbg_fmt_v1.h:81-148'
      });

      const linker = makeEdgesBox(5.6, 3.6, 0.7, 0x1e293b, t2StepIdx === 1 ? 0xfbbf24 : 0x38bdf8, 0.94, t2StepIdx === 1 ? 0.52 : 0.28);
      linker.position.set(-1.5, 1.5, 0);
      mainGroup.add(linker);
      addLabel(linker, 'vip_prepare_network()\n① Alloc显存 ② 40VA打桩 ③ Y型拆段', 't4-cell ' + (t2StepIdx === 1 ? 'active-field' : 'done-field'), {
        title: 'nbg_linker Y 型分发器', structId: 'vip_network_t',
        desc: '按 layer ops 是否支持 NPU，切为连续 NPU Seg 与 CPU Hook Seg，并对 input/output/pool 执行 40VA Patch。', loc: 'nbg_linker/nbg_lk.c:737'
      });

      const npuSeg = makeEdgesBox(5.0, 2.2, 0.75, 0x065f46, 0x34d399, 0.95, t2StepIdx === 2 ? 0.58 : 0.32);
      npuSeg.position.set(8.5, 3.6, 0.2);
      mainGroup.add(npuSeg);
      addLabel(npuSeg, '硬件 Seg0/Seg2 → NPU 流水\nNN(卷积) · TP(张量) · SH(Shader) · PPU', 't4-cell ' + (t2StepIdx === 2 ? 'active-field' : 'done-field'), {
        title: 'NPU 硬件执行段', structId: 'nbg_desc_operation_t', desc: '通过 SUBMIT_TASK 下发至 vipcore.ko 双核执行。', loc: 'nbg_linker/nbg_lk.c:859'
      });

      const cpuHook = makeEdgesBox(5.0, 1.8, 0.65, 0x451a03, 0xfbbf24, 0.94, 0.38);
      cpuHook.position.set(8.5, -1.2, 0.2);
      mainGroup.add(cpuHook);
      addLabel(cpuHook, 'CPU Hook Seg1 (SW 算子)\nnbglk_sw_do_layer 接力回 NPU', 't4-cell t4-sh-mod', {
        title: 'CPU Fallback / Custom Op Hook', desc: 'nbglk_sw_do_layer() 执行自定义 SW 层后触发下一段 NPU segment。', loc: 'nbg_linker/inc/nbg_lk_cpu.h:124'
      });

      makeArchedPipe(disk, linker, 0x38bdf8, 0.06, 1.4);
      makeArchedPipe(linker, npuSeg, 0x10b981, 0.06, 1.6);
      makeArchedPipe(linker, cpuHook, 0xfbbf24, 0.055, 1.4);
      makeArchedPipe(cpuHook, npuSeg, 0xf59e0b, 0.045, 0.9);
    } else {
      // AcuityLLM 5-Modality Frontends -> PhaseBase Orchestrator -> Decode Loop & KV-Cache!
      const modalities = [
        { y: 5.2, nm: 'Chat Text (Llama/Qwen)', sub: 'Tokenizer → Embed → Prefill' },
        { y: 2.8, nm: 'Qwen2.5 / Qwen3.5-VL', sub: 'Vision ViT → Patch Merge → LLM' },
        { y: 0.4, nm: 'Whisper / Qwen3-ASR ★', sub: 'Eigen Mel (-O2) → Encode → Decode' },
        { y: -2.0, nm: 'TTS 语音合成', sub: 'Text Phase → Acoustic Codec' },
        { y: -4.4, nm: 'SDXL 图生/文生图', sub: 'T5/CLIP Encode → UNet → VAE' }
      ];
      const hub = makeEdgesBox(4.8, 7.6, 0.8, 0x1e1b4b, 0xa78bfa, 0.95, 0.44);
      hub.position.set(0.5, 0.4, 0.2);
      mainGroup.add(hub);
      addLabel(hub, 'libviplite_llm.so (+libvipllm.a)\nvip_llm_engine_t · PhaseBase[] 中枢\n(model_config.json 驱动)', 't4-cell active-field', {
        title: 'llm_engine_t & libviplite_llm.so', structId: 'llm_engine_t',
        desc: 'libacuityllm_rt.so 经 backend_viplite_llm.cc (libviplite_llm.so / libvipllm.a) 装配 PhaseBase[]，再串联 libNBGlinker.so + libVIPhal.so。', loc: 'vip_llm/vip_llm.cc:505'
      });

      modalities.forEach((m, i) => {
        const box = makeEdgesBox(5.8, 1.35, 0.55, i === 2 ? 0x065f46 : 0x0f172a, i === 2 ? 0x34d399 : 0x38bdf8, 0.94, i === 2 ? 0.45 : 0.28);
        box.position.set(-10.5, m.y, 0);
        mainGroup.add(box);
        addLabel(box, `${m.nm}\n${m.sub}`, 't4-cell ' + (i === 2 ? 'done-field' : 'active-field'), {
          title: m.nm, structId: 'PhaseBase', desc: m.sub, loc: 'AcuityLLM_Runtime/src/'
        });
        makeArchedPipe(box, hub, i === 2 ? 0x10b981 : 0x38bdf8, 0.042, -0.8);
      });

      const kvBox = makeEdgesBox(5.2, 2.5, 0.78, 0x064e3b, 0x34d399, 0.96, t2StepIdx === 1 ? 0.58 : 0.34);
      kvBox.position.set(10.5, 3.0, 0.2);
      mainGroup.add(kvBox);
      pulseTargets.push(kvBox);
      addLabel(kvBox, 'KV-Cache 共享池\nLOCK_VA(连续40VA) + FILL_PA\n+ RoPE cos/sin view 递增', 't4-cell active-field', {
        title: 'vip_llm_kv_cache 管理', structId: 'llm_tensor_t',
        desc: 'Decode 每生成 1 个 Token，刷新 kv_offset 与 mask/cos/sin view，无需重建 .nb。', loc: 'vip_llm/vip_llm_kv_cache.cc'
      });

      const postBox = makeEdgesBox(5.2, 2.2, 0.68, 0x451a03, 0xfbbf24, 0.94, 0.40);
      postBox.position.set(10.5, -2.0, 0.2);
      mainGroup.add(postBox);
      addLabel(postBox, 'CPU Postprocess & 采样环\nTop-K / Top-P / Temperature / Penalty', 't4-cell t4-sh-mod', {
        title: 'vip_llm_postprocess.cc', structId: 'vip_llm_task_t',
        desc: 'd0cf4fa 提交修复采样逻辑；支持 ArgMax 与流式 token 回调吐字。', loc: 'vip_llm/vip_llm_postprocess.cc'
      });

      makeArchedPipe(hub, kvBox, 0x10b981, 0.058, -0.9);
      makeArchedPipe(kvBox, postBox, 0xfbbf24, 0.055, -0.8);
      makeArchedPipe(postBox, hub, 0xa78bfa, 0.048, -1.2);
    }

    renderTimelineOverlay(steps, t2StepIdx, 0, t2Mode === 'cv' ? 'nbg_lk.c' : 'vip_llm.cc', step.id);
    renderTab2Controls(steps);
    applySafeShellCamera(2, step.cLines.length);
  }

  // =========================================================================
  // TAB 3: tskTCB_queue (vipdrv_priority_queue_t max_heap) & PM 六态状态机 + Dual Core0/1
  // =========================================================================
  function buildTab3Scene() {
    const PREFABS = window.CodeExplainer3DPrefabs;
    const ban = document.getElementById('t14-seq-banner');
    if (ban) ban.textContent = `Tab 3 · tskTCB_queue max_heap 优先级堆队列 (${t3Queue.length}/32节点) ↔ 双核调度 ↔ PM 六态 [${t3PmState}]`;

    // 1. Source-true queue model (vip_drv_util.c:270-380):
    //    queue->max_heap = vipdrv_max_heap_t[task_heap_count + 1] (last = sentinel list head),
    //    each max_heap[i].head = vipdrv_queue_node_t[QUEUE_CAPABILITY=32] used as an array binary heap,
    //    non-empty heaps are chained via max_heap->left/right from the sentinel (sorted by head[0]).
    const heapRows = t3Queue.slice(0, 4).map((q, i) => ({
      idxLbl: `[${i}]`,
      label: `head[${i}] ${String(q).replace(' ★', '')}${i === 0 ? '\n(堆顶 max)' : (i <= 2 ? `\n(parent=[0])` : `\n(parent=[1])`)}`,
      state: (i === 0 && t3PmState === 'RUN') ? 'mod' : (i === t3LitIdx ? 'add' : 'used')
    }));
    if (t3Queue.length < 32) heapRows.push({ idxLbl: `[${t3Queue.length}..31]`, label: `[${t3Queue.length}..31] 空槽\n(capacity=32)`, state: 'empty' });
    const headRefs = PREFABS.buildMatureArrayTable3D(mainGroup, {
      cx: -22.0, cy: 1.2, scale: 0.62, nodeIdPrefix: 't3_heap',
      state: {
        id: 'max_heap0_head', accent: 'emerald',
        hdrLabel: 'vipdrv_queue_node_t *head;\n// max_heap[0] 二叉堆数组',
        colHeader: 'cmp_node(priority) 下标 i → 左 2i+1 / 右 2i+2',
        structId: 'vipdrv_queue_node_t',
        desc: 'queue_initialize() 为每个 max_heap[i] 分配 vipdrv_queue_node_t[QUEUE_CAPABILITY=32]（util.c:287），heap_up/heap_down 用数组下标维护最大堆（util.c:320-350）。',
        loc: 'vip_drv/src/vip_drv_util.c:287,320-350 · vip_drv_util.h:105',
        rows: heapRows
      }
    }, (m, t, c, mt, o) => addLabel(m, t, c, mt, o));
    const heapArrRefs = PREFABS.buildMatureArrayTable3D(mainGroup, {
      cx: -11.6, cy: 1.2, scale: 0.62, nodeIdPrefix: 't3_mh',
      state: {
        id: 'max_heap', accent: 'violet',
        hdrLabel: 'vipdrv_max_heap_t *max_heap;\n// 容量: task_heap_count + 1',
        colHeader: 'heap_index → 各自 head[] + property',
        structId: 'vipdrv_max_heap_t',
        desc: 'queue_initialize() 分配 task_heap_count+1 个 vipdrv_max_heap_t（util.c:279）；最后一个 max_heap[max_heap_count] 只作排序链表哨兵。',
        loc: 'vip_drv/src/vip_drv_util.c:279-293',
        rows: [
          { idxLbl: '[0]', label: `[0] head→32 节点\ntask_count=${t3Queue.length}`, state: t3Queue.length ? 'mod' : 'used' },
          { idxLbl: '[1]', label: '[1] head→32 节点\ntask_count=0', state: 'used' },
          { idxLbl: '[N]', label: '[max_heap_count]\n哨兵 (left/right 链头)', state: 'used' }
        ]
      }
    }, (m, t, c, mt, o) => addLabel(m, t, c, mt, o));
    const chainRefs = PREFABS.buildMatureLinkedList1D3D(mainGroup, {
      cx: -6.4, cy: 13.6, scale: 0.62,
      state: {
        listName: 'max_heap->left/right',
        hdrLabel: 'vipdrv_max_heap_t *left, *right;\n// 非空堆按 head[0] 排序双向链',
        structId: 'vipdrv_max_heap_t',
        headLabel: 'H:max_heap[N]',
        lockLabel: 'vipdrv_mutex queue->mutex',
        locked: t3PmState === 'RUN',
        showKref: false,
        scanning: t3Queue.length > 0 && t3PmState === 'RUN',
        nodes: t3Queue.length ? [{ label: `max_heap[0] (${t3Queue.length} 任务)`, lit: true }] : [],
        litIdx: 0,
        nodeDesc: 'queue_write() 后若该堆变为非空，就按 head[0] 优先级插入哨兵链（util.c:355-380）；queue_read() 从 max_heap[N].right 起遍历（util.c:390）。',
        loc: 'vip_drv/src/vip_drv_util.c:355-390'
      }
    }, (m, t, c, mt, o) => addLabel(m, t, c, mt, o));
    if (heapArrRefs && headRefs) makeArchedPipe(heapArrRefs.slots[0], headRefs.focusMesh, 0x34d399, 0.045);
    if (heapArrRefs && chainRefs && chainRefs.headMesh) makeArchedPipe(heapArrRefs.slots[2], chainRefs.headMesh, 0xa78bfa, 0.045);

    // 2. Dual NPU Compute Cores (Core 0 + Core 1) on Lower-Left
    const core0 = makeEdgesBox(4.8, 3.0, 0.8, t3PmState === 'RUN' ? 0x065f46 : 0x0f172a, t3PmState === 'RUN' ? 0x34d399 : 0x38bdf8, 0.95, t3PmState === 'RUN' ? 0.55 : 0.25);
    core0.position.set(-20.4, -9.8, 0.2);
    mainGroup.add(core0);
    if (t3PmState === 'RUN') pulseTargets.push(core0);
    addLabel(core0, `NPU Core 0\n${t3PmState === 'RUN' ? '★ INFER_START (94%)' : '空闲 Wait-Link'}\nvipdrv_task_core_thread`, 't4-cell ' + (t3PmState === 'RUN' ? 'active-field' : 'done-field'), {
      title: 'vipdrv_hardware_t[0] (Core 0)', structId: 'vipdrv_hardware_t',
      desc: '持有 reg_base、irq_queue、flushed_mmu_generation 与 pwr_management，中断到达后唤醒用户 wait_signal。', loc: 'vip_drv_task_parallel_sync.c:163'
    });

    const core1 = makeEdgesBox(4.8, 3.0, 0.8, t3PmState === 'RUN' ? 0x064e3b : 0x0f172a, 0x38bdf8, 0.95, t3PmState === 'RUN' ? 0.45 : 0.25);
    core1.position.set(-12.2, -9.8, 0.2);
    mainGroup.add(core1);
    addLabel(core1, `NPU Core 1\n${t3PmState === 'RUN' ? '并行计算中 (92%)' : '待命中 (avg_utilization)'}\nvipdrv_task_core_thread`, 't4-cell ' + (t3PmState === 'RUN' ? 'done-field' : 'dim-field'), {
      title: 'vipdrv_hardware_t[1] (Core 1)', structId: 'vipdrv_hardware_t',
      desc: '支持双核独立单核或 2-core 联合提交 (res_mask=0x3)；e3c3aa8 提交增加了单核利用率追踪。', loc: 'vip_drv_os_debug.c (avg_utilization)'
    });

    // 3. 6-State PM FSM Ring cleanly centered right (x=+4.6), well left of right Shell panel
    const pmRingBack = makeEdgesBox(8.6, 12.2, 0.3, 0x0b1526, 0xa78bfa, 0.88, 0.22);
    pmRingBack.position.set(1.6, 0.2, -0.35);
    mainGroup.add(pmRingBack);
    addLabel(pmRingBack, 'PM 六态状态机 (vip_drv_pm.h:78)\nAUTO_CORRECT_CONFLICTS=1 护盾', 't4-layer-tag map-tag', {
      title: 'vipdrv_pm_t 6态转换图', structId: 'vipdrv_pm_t',
      desc: 'OFF(0x8) ↔ IDLE(0x1, 200ms定时器) ↔ READY(0x2) ↔ RUN(0x4) ↔ SYS_SUSPEND(0x10)；Kbuild 内置自动修正宏冲突防护。', loc: 'vip_drv/src/vip_drv_pm.h:60-165'
    }, { anchorCfg: { ax: 0, ay: 6.1, az: 0, attach: 'bottom' }, dy: -4 });

    const pmStates = [
      { id: 'NONE',    y: 4.85,  lbl: 'NONE (0x0): 未初始化态\nvipdrv_power_state_e 初值',   col: 0x1e293b },
      { id: 'OFF',     y: 2.95,  lbl: 'OFF (0x8): 外断电 + 时钟关\ntps regulator_disable',   col: 0x334155 },
      { id: 'IDLE',    y: 1.05,  lbl: 'IDLE (0x1): 外电开 · 1/64低频\n200ms 空闲定时器守卫',    col: 0x0284c7 },
      { id: 'READY',   y: -0.85, lbl: 'READY (0x2): 时钟全开待命\n时钟 flag>0 无任务执行',      col: 0x0ea5e9 },
      { id: 'RUN',     y: -2.75, lbl: 'RUN (0x4): 全频触发 Wait-Link\nTask 提交 → 中断退出',    col: 0x059669 },
      { id: 'SUSPEND', y: -4.65, lbl: 'SYS_SUSPEND (0x10): 系统休眠\n保存 last_state + 清理未决', col: 0x7c3aed }
    ];
    let prevPm = null;
    pmStates.forEach(ps => {
      const lit = t3PmState === ps.id;
      const box = makeEdgesBox(7.2, 1.12, 0.6, lit ? ps.col : 0x0f172a, lit ? 0xfbbf24 : ps.col, 0.94, lit ? 0.62 : 0.25);
      box.position.set(1.6, ps.y, 0.15);
      mainGroup.add(box);
      if (lit) pulseTargets.push(box);
      if (prevPm) makeArchedPipe(prevPm, box, 0x38bdf8, 0.04, 0.4);
      prevPm = box;
      addLabel(box, (lit ? '▶ ' : '') + ps.lbl, 't4-cell ' + (lit ? 'active-field' : 'dim-field'), {
        title: `VIPDRV_POWER_${ps.id}`, structId: 'vipdrv_pm_t', desc: '点击切换到此电源状态或使用左侧状态按钮！', loc: 'vip_drv_pm.h:60',
        _onClick: () => setTab3PmState(ps.id)
      });
    });

    // Live command-free telemetry Shell for Tab 3
    renderLiveShell('#tab3-shell-card', {
      devTree: [{ t: `~ /dev/vipcore (c 199:0 q=${t3Queue.length}/32)`, tag: 'mod' }],
      sysTree: [
        { t: '~ /sys/kernel/debug/viplite/dev0/task_dispatch (max_heap[0])', tag: 'mod' },
        { t: t3PmState === 'RUN' ? '~ /sys/kernel/debug/viplite/dev0/core_loading (94% / 92% @ 1000MHz)' : `~ /sys/kernel/debug/viplite/dev0/core_loading (PM=${t3PmState})`, tag: 'mod' }
      ],
      procTree: [{ t: '/proc/self/fd/3 -> /dev/vipcore', tag: '' }]
    }, 'PM=' + t3PmState);
    applySafeShellCamera(3, 0);
  }

  // =========================================================================
  // TAB 4: TPS 实板 · 40VA MMU 页表 · 13 分配器 · 排障 Bug 树
  // =========================================================================
  function buildTab4Scene() {
    const PREFABS = window.CodeExplainer3DPrefabs;
    const ban = document.getElementById('t14-seq-banner');
    if (ban) ban.textContent = `Tab 4 · TPS "tps,npu" DTS + 40VA MTLB→STLB (Step ${t4WalkStep}) + 13 分配器 + 排障 Bug 树 [${t4Mode}]`;

    // 1. Left-Top (-19.5, +6.2): Canonical ProcSysFsTree3D modeling actual TPS DTS "tps,npu" of_node
    PREFABS.buildMatureProcSysFsTree3D(mainGroup, {
      cx: -19.5, cy: 6.2, scale: 0.56,
      state: {
        hdrLabel: 'TPS DTS of_node ("tps,npu") 硬件解析树',
        loc: 'vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c:293-403',
        nodes: [
          { kind: 'dir', lit: true, label: 'of_node "tps,npu"\nplatform_device ★' },
          { kind: 'file', lit: true, label: 'memory-region\nheap-exclusive' },
          { kind: 'dev', lit: true, label: 'Core0/1 AHB + IRQ\nioremap + of_irq_get' },
          { kind: 'cb', label: 'Dual-Bus 0x47/0x24\ncluster0/1 + pm 200ms' }
        ],
        links: [[0, 1, 'link'], [0, 2, 'link'], [0, 3, 'cb']]
      }
    }, (m, t, c, mt, o) => addLabel(m, t, c, mt, o));

    // 2. Left-Bottom (-9.6, -6.5): Canonical GenPoolMemory3D (inlineBar3D) modeling 40VA MTLB[1024] -> STLB -> PFN & heap-exclusive
    const isOomMode = t4Mode === 'oom_40va';
    const base40Va = PREFABS.fmtHex4('0x4000000000');
    const baseHeap = PREFABS.fmtHex4('0x180000000');
    const walkStates = [
      {
        lit: 'priv', chunkState: 'alloc', allocCount: 2,
        usedRuns: [{ start: 0, len: 5, lit: true }],
        chunkLabel: isOomMode
          ? `${baseHeap} [heap-exclusive] | Step 0: VA[39:30] 索引 MTLB[0..1023]`
          : `${base40Va} [Step 0: 高 10 bit (MTLB_SHIFT=30) 定位 1GB 页目录]`
      },
      {
        lit: 'chunk', chunkState: 'alloc', allocCount: 6,
        usedRuns: [{ start: 0, len: 12, lit: true }],
        chunkLabel: isOomMode
          ? `${baseHeap} 满 → Step 1: 回退 40VA STLB (${base40Va})`
          : `${base40Va} [Step 1: 读取 STLB 基址并按 VA[29:12] 定位 4K/64K/1M PTE]`
      },
      {
        lit: 'sgt', chunkState: 'mapped', allocCount: 8,
        usedRuns: [{ start: 0, len: 18, lit: true }],
        chunkLabel: isOomMode
          ? `${baseHeap} vs ${base40Va} [Step 2: DynAlloc 40VA 映射 PFN]`
          : `${base40Va} [Step 2: 合成 40-bit 物理 PFN · flushed_gen == page_generation]`
      }
    ];
    const curW = walkStates[Math.max(0, Math.min(2, t4WalkStep))] || walkStates[2];
    PREFABS.buildMatureGenPoolMemory3D(mainGroup, {
      cx: -19.5, cy: -8.6, scale: 0.62,
      state: Object.assign({
        mode: isOomMode ? 'cma' : 'va_window',
        inlineBar3D: true,
        baseAddr: isOomMode ? baseHeap : base40Va,
        sizeLabel: isOomMode ? 'heap-exclusive → 40VA' : '256 GB (40VA MTLB[1024])',
        hdrLabel: isOomMode
          ? `heap-exclusive (${baseHeap}) → 40VA (${base40Va})`
          : `40VA MMU 两级寻址 (MTLB[1024] → STLB → PFN)`,
        loc: 'vip_drv_mmu.h:157-197 · vip_drv_mmu.c:1574',
        totalCells: 32
      }, curW)
    }, (m, t, c, mt, o) => addLabel(m, t, c, mt, o));

    // 3. Middle (-1.8, -0.5): vipdrv_allocator_desc_t video_mem_allocator_array[] (allocator_array.h:92) as ArrayCuboidRack3D
    PREFABS.buildMatureArrayTable3D(mainGroup, {
      cx: -1.8, cy: -0.5, scale: 0.42, nodeIdPrefix: 't4_alloc',
      state: {
        id: 'video_mem_allocator_array', accent: 'amber',
        hdrLabel: 'vipdrv_allocator_desc_t\nvideo_mem_allocator_array[]',
        colHeader: 'VIPDRV_DEFINE_ALLOCATOR_DESC(\nname, init, type)',
        structId: 'vipdrv_allocator_t',
        desc: 'vip_drv_mem_allocator_array.h:92 静态注册表（Linux 版最多 13 项）：dyn-gfp/64K/1M/16M-continue/continue/cma/ion · heap-reserved/exclusive/exclusive-dma · wrap-user-phy/user-mem/dma-buf。',
        loc: 'vip_drv/src/os/linux/allocator/vip_drv_mem_allocator_array.h:92-128',
        rows: [
          { idxLbl: '[0]', label: '[0] "dyn-gfp"\nDYN_ALLOC', state: 'used' },
          { idxLbl: '[5]', label: '[5] "dyn-cma"\nDYN_ALLOC', state: 'used' },
          { idxLbl: '[8]', label: '[8] "heap-exclusive" ★\nVIDO_HEAP (DTS rmem)', state: t4Mode === 'oom_40va' ? 'mod' : 'add' },
          { idxLbl: '[9]', label: '[9] "heap-exclusive-dma"\nVIDO_HEAP', state: 'used' },
          { idxLbl: '[12]', label: '[12] "wrap-dma-buf"\nWRAP_DMA_BUF', state: 'used' },
          { idxLbl: '…', label: '… 其余 8 项\n(64K/1M/16M/ion/reserved/user)', state: 'ellipsis' }
        ]
      }
    }, (m, t, c, mt, o) => addLabel(m, t, c, mt, o));

    // 4. Right-Center (+3.6, -3.4): ChronoCallTree3D Real Fault / Hang / TLB Bug Attribution Tree!
    const bugTrees = {
      tlb_bug: {
        title: 'Bug 归因 ①: 单页映射 TLB 漏刷导致推理偶发错数 (76ed7fe 已修)',
        nodes: [
          { t: '1. 故障表征: 小尺寸单页激活/KV映射偶发读出前次残余数据', short: '1. 故障: 小单页读到残余数据', c: 'del-field', s: 'vipdrv_mmu_info_t' },
          { t: '2. 根因溯源: 仅在首次创建页表设 flush_mmu=1，复用 slot 漏置位', short: '2. 根因: 复用slot漏flush_mmu', c: 'active-field', s: 'vipdrv_hardware_t' },
          { t: '3. 修复链路: mmu_info->page_generation++ vs core->flushed_mmu_generation', short: '3. 修复: page_gen!=flushed', c: 'done-field', s: 'vipdrv_mmu_info_t' },
          { t: '4. 防线兜底: 核线程执行前比对两代际号，不等即插 MMU_flush 包!', short: '4. 防线: 执行前插MMU_flush', c: 'done-field', s: 'vipdrv_hardware_t' }
        ]
      },
      hang_dump: {
        title: 'Bug 归因 ②: NPU Hang 超时排障流水线 (hang_dump + rt_hang_capture)',
        nodes: [
          { t: '1. 故障表征: WAIT_TASK 超过 time_out (ms)，wait_signal 超时未唤醒', short: '1. 故障: WAIT_TASK超时无响应', c: 'del-field', s: 'vipdrv_task_control_block_t' },
          { t: '2. 现场采集: /sys/kernel/debug/viplite/vip_pc_value 读回卡死 PC', short: '2. 采集: vip_pc_value卡死PC', c: 'active-field', s: 'vipdrv_phy_core_t' },
          { t: '3. 指令抓取: vipdrv_hang_dump (L873) 导出 nnCmds + ICD + MMU 快照', short: '3. 抓包: hang_dump导出快照', c: 'done-field', s: 'nbg_fmt_descriptor_t' },
          { t: '4. 恢复机制: vipdrv_task_recover() + vipdrv_pm_device_recover → vipdrv_hw_reset()', short: '4. 恢复: recover+hw_reset()', c: 'done-field', s: 'vipdrv_device_t' }
        ]
      },
      oom_40va: {
        title: 'Bug 归因 ③: 32位硬件截断 / 保留显存 OOM 排查路径',
        nodes: [
          { t: '1. 故障表征: 大模型加载报 LLM_ERROR_OUT_OF_MEMORY (-6)', short: '1. 故障: 加载OOM(-6)', c: 'del-field', s: 'vipdrv_video_mem_phy_handle_t' },
          { t: `2. 查证节点: mem_profile 与 mem_mapping 核对 ${baseHeap} 剩余池`, short: '2. 查证: mem_profile余量', c: 'active-field', s: 'vipdrv_vipcore_device_t' },
          { t: `3. 策略回退: VideoHeap 满后自动 Fallback 至 DynAlloc 40VA (${base40Va})!`, short: '3. 回退: VideoHeap→40VA', c: 'done-field', s: 'vipdrv_allocator_t' },
          { t: '4. 严查标志: 若误传 VIPDRV_VIDEO_MEM_ALLOC_4GB_ADDR 会锁死低4G!', short: '4. 严查: 禁误传4GB_ADDR标志', c: 'active-field', s: 'vipdrv_video_mem_handle_t' }
        ]
      }
    };
    const bt = bugTrees[t4Mode] || bugTrees.tlb_bug;
    const btDepths = [0, 1, 1, 0];
    const btSteps = bt.nodes.map((bn, i) => ({
      nodeId: `t4_bt_${i}`,
      lbl: bn.short || bn.t,
      depth: btDepths[i] || 0,
      isActive: i === 1,
      isDone: i >= 2,
      col: i === 0 ? 0xf43f5e : (i === 1 ? 0xfbbf24 : 0x10b981),
      meta: { title: bn.t, structId: bn.s, desc: bn.t + ' — ' + bt.title }
    }));
    PREFABS.buildCanonicalChronoCallTree3D(mainGroup, {
      trunkX: 6.4,
      headerLabel: bt.title.replace(/:\s*/, '\n'),
      hdrDx: 3.4,
      hdrY: 5.4,
      yTop: 2.2,
      yBot: -7.2,
      nodeIdPrefix: 't4_bt_',
      steps: btSteps,
      arcs: [{ from: 0, to: 1, kind: 'direct', isLit: true }, { from: 0, to: 2, kind: 'direct' }]
    }, addLabel);

    renderLiveShell('#tab4-shell-card', {
      devTree: [{ t: '/dev/vipcore (c 199:0 heap-exclusive)', tag: '' }],
      sysTree: [
        { t: '+ /sys/devices/platform/tps,npu/of_node\n  -> /sys/firmware/devicetree/base/npu', tag: 'add' },
        { t: '~ /sys/kernel/debug/viplite/dev0/dump_mmu_table', tag: 'mod' },
        { t: '~ /sys/kernel/debug/viplite/dev0/hang_dump', tag: 'mod' },
        { t: '~ /sys/kernel/debug/viplite/dev0/vip_pc_value', tag: 'mod' },
        { t: `~ /sys/kernel/debug/viplite/dev0/mem_profile (${t4Mode === 'tlb_bug' ? 'gen=7==flushed_gen' : (t4Mode === 'oom_40va' ? baseHeap : 'hang_capture')})`, tag: 'mod' }
      ],
      procTree: [{ t: `/proc/iomem (tps,npu ${baseHeap})`, tag: '' }]
    }, t4Mode);
    applySafeShellCamera(4, 0);
  }

  // =========================================================================
  // UI HELPERS: Command-Free LiveKernelStateShell3D & TimelineCodeBeatSync
  // =========================================================================
  function renderLiveShell(selector, shellObj, focusToken) {
    const PREFABS = window.CodeExplainer3DPrefabs;
    const host = document.querySelector(selector);
    if (!host || !shellObj) return;
    if (PREFABS && PREFABS.renderKernelStateShellHtml && PREFABS.mountKernelTreeShell) {
      const toLines = arr => (arr || []).map(item => {
        const cls = item.tag === 'add' ? 't4-sh-line t4-sh-add'
          : (item.tag === 'del' ? 't4-sh-line t4-sh-del'
            : (item.tag === 'mod' ? 't4-sh-line t4-sh-mod'
              : (item.tag === 'dim' ? 't4-sh-line t4-sh-dim' : 't4-sh-line')));
        return [item.t || '', cls];
      });
      host.innerHTML = PREFABS.renderKernelStateShellHtml({
        shellKey: selector.replace(/^#/, ''),
        title: 'LiveKernelState (内核树)',
        badge: focusToken || '纯状态',
        badgeCls: '',
        dev: toLines(shellObj.devTree),
        sys: toLines(shellObj.sysTree),
        proc: toLines(shellObj.procTree),
        escHtml
      });
      PREFABS.mountKernelTreeShell(host, () => renderLiveShell(selector, shellObj, focusToken));
      return;
    }
    const renderLines = (arr) => (arr || []).map(item => {
      const txt = item.t || '';
      const cls = item.tag === 'add' ? 't4-sh-add' : (item.tag === 'del' ? 't4-sh-del' : (item.tag === 'mod' ? 't4-sh-mod' : ''));
      const hl = focusToken && txt.includes(focusToken) ? ' style="background:rgba(56,189,248,.18);border-radius:3px;"' : '';
      return `<div class="sh-line ${cls}"${hl}>${escHtml(txt)}</div>`;
    }).join('');
    host.innerHTML =
      `<div class="sh-hdr">🐧 LiveKernelStateShell3D (实时状态 tree)</div>` +
      `<div class="sh-sec"><b>/dev 设备树</b>${renderLines(shellObj.devTree)}</div>` +
      `<div class="sh-sec"><b>/sys & debugfs</b>${renderLines(shellObj.sysTree)}</div>` +
      `<div class="sh-sec"><b>/proc & 运行统计</b>${renderLines(shellObj.procTree)}</div>`;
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

  function computeSafeShellBounds() {
    if (!canvasEl) return null;
    const ov = document.getElementById('tl-code-overlay');
    const cr = canvasEl.getBoundingClientRect();
    let botObstruction = 0;
    if (ov && ov.style.display !== 'none') {
      const or = ov.getBoundingClientRect();
      if (or.height > 10) botObstruction = cr.bottom - or.top + 8;
    }
    return { viewTop: 48, viewBot: Math.max(240, cr.height - botObstruction) };
  }

  function applySafeShellCamera(tabN, codeLinesCount, forceReset) {
    if (!camera || !controls) return;
    if (t1UserCameraDirty && !forceReset) return;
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
    const safe = computeSafeShellBounds();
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
    scene.add(new THREE.GridHelper(64, 32, 0x1e293b, 0x0f172a));

    const w = canvasEl.clientWidth || 1000, h = canvasEl.clientHeight || 640;
    camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 200);
    renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.addEventListener('start', () => { t1UserCameraDirty = true; });
    installZoomToCursor(camera, controls, renderer.domElement, () => { t1UserCameraDirty = true; });
    if (labelLayer) {
      labelLayer.addEventListener('wheel', ev => {
        ev.preventDefault();
        renderer.domElement.dispatchEvent(new WheelEvent('wheel', {
          deltaX: ev.deltaX, deltaY: ev.deltaY, deltaZ: ev.deltaZ, deltaMode: ev.deltaMode,
          clientX: ev.clientX, clientY: ev.clientY, ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey,
          altKey: ev.altKey, metaKey: ev.metaKey, bubbles: false, cancelable: true
        }));
      }, { passive: false });
    }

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
    if (labelLayer && camera && controls) {
      const def = TAB_CAMERAS[currentSubTab] || TAB_CAMERAS[1];
      const refD = Math.hypot(def.pos[0] - def.target[0], def.pos[1] - def.target[1], def.pos[2] - def.target[2]);
      const dist = camera.position.distanceTo(controls.target);
      const ratio = refD / Math.max(6.0, dist);
      const z = ratio <= 1.03 ? Math.max(0.82, ratio) : Math.min(2.4, Math.pow(ratio, 0.76));
      labelLayer.style.setProperty('--lbl-zoom', z.toFixed(3));
    }
    const t = performance.now() * 0.0025;
    pulseTargets.forEach((m, i) => {
      if (m.material) m.material.emissiveIntensity = 0.45 + 0.25 * Math.sin(t * 2 + i);
    });
    animObjects.forEach(m => { m.rotation.y += 0.005; });
    controls.update();
    updateLabelsAndConnectors();
    renderer.render(scene, camera);
  }

  // ---------- Action APIs ----------
  function activateTab(n) {
    if (n !== currentSubTab) t1UserCameraDirty = false;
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
      if (t1StepIdx === steps.length - 1 && t1BeatIdx === steps[t1StepIdx].beats.length - 1) {
        togglePlayTab1();
        return;
      }
      stepTab1Beat(1);
    }, 1800);
  }
  function resetTab1() {
    if (t1PlayTimer) togglePlayTab1();
    t1UserCameraDirty = false;
    t1StepIdx = 0;
    t1BeatIdx = 0;
    rebuildCurrentTab();
    applySafeShellCamera(1, 0, true);
  }

  function setTab2Mode(m) { t2Mode = m; t2StepIdx = 0; t2BeatIdx = 0; rebuildCurrentTab(); }
  function setTab2Step(i) { t2StepIdx = i; t2BeatIdx = 0; rebuildCurrentTab(); }
  function stepTab2Beat(d) { const s = getTab2Steps(); t2StepIdx = (t2StepIdx + d + s.length) % s.length; rebuildCurrentTab(); }

  function triggerTab3ListAdd() {
    t3Queue.unshift(`pri=9:TCB#${t3NextId++} ★`);
    if (t3Queue.length > 4) t3Queue.pop();
    t3LitIdx = 0;
    t3PmState = 'RUN';
    if (currentSubTab === 3) rebuildCurrentTab();
  }
  function replayTab3FromEmpty() {
    t3Queue = [];
    t3PmState = 'IDLE';
    if (currentSubTab === 3) rebuildCurrentTab();
    setTimeout(() => { t3Queue = ['pri=5:TCB#0']; t3LitIdx = 0; t3PmState = 'READY'; if (currentSubTab === 3) rebuildCurrentTab(); }, 320);
    setTimeout(() => { t3Queue = ['pri=9:TCB#1 ★', 'pri=5:TCB#0']; t3LitIdx = 0; t3PmState = 'RUN'; if (currentSubTab === 3) rebuildCurrentTab(); }, 700);
  }
  function setTab3PmState(st) { t3PmState = st; if (currentSubTab === 3) rebuildCurrentTab(); }

  function setTab4BugMode(m) { t4Mode = m; if (currentSubTab === 4) rebuildCurrentTab(); }
  function setTab4WalkLevel(lvl) { t4WalkStep = lvl; if (currentSubTab === 4) rebuildCurrentTab(); }

  function openCdevModal() {
    const modal = document.getElementById('cdev-modal');
    if (modal) modal.style.display = 'flex';
  }
  function closeCdevModal() {
    const modal = document.getElementById('cdev-modal');
    if (modal) modal.style.display = 'none';
  }

  function auditTabs1To4() {
    const sh = document.querySelector(`#tab${currentSubTab}-shell-card`) || document.querySelector('#tab1-shell-card');
    const shText = sh ? sh.innerText : '';
    const shellHasDollar = /\$\s*\S/.test(shText);
    const lblRects = labels.filter(l => l.el.style.display !== 'none').map(l => ({
      txt: l.el.textContent.slice(0, 26), r: l.el.getBoundingClientRect()
    }));
    const ov = document.getElementById('tl-code-overlay');
    const codeRect = (ov && ov.style.display !== 'none') ? ov.getBoundingClientRect() : null;
    const codeOverlaps = [];
    if (codeRect) {
      lblRects.forEach(item => {
        if (!(item.r.right < codeRect.left || item.r.left > codeRect.right || item.r.bottom < codeRect.top || item.r.top > codeRect.bottom)) {
          codeOverlaps.push(item.txt);
        }
      });
    }
    const labelOverlaps = [];
    for (let i = 0; i < lblRects.length; i++) {
      for (let j = i + 1; j < lblRects.length; j++) {
        const a = lblRects[i].r, b = lblRects[j].r;
        if (a.left < b.right - 2 && a.right > b.left + 2 && a.top < b.bottom - 2 && a.bottom > b.top + 2) labelOverlaps.push([lblRects[i].txt, lblRects[j].txt]);
      }
    }
    const shR = (sh && getComputedStyle(sh).display !== 'none') ? sh.getBoundingClientRect() : null;
    const banEl = document.getElementById('t14-seq-banner');
    const banR = banEl ? banEl.getBoundingClientRect() : null;
    const cvR = canvasEl ? canvasEl.getBoundingClientRect() : null;
    const shellOverlaps = [], clipped = [];
    lblRects.forEach(it => {
      const r = it.r;
      if (shR && r.left < shR.right - 2 && r.right > shR.left + 2 && r.top < shR.bottom - 2 && r.bottom > shR.top + 2) shellOverlaps.push(it.txt);
      if (banR && r.left < banR.right - 2 && r.right > banR.left + 2 && r.top < banR.bottom - 2 && r.bottom > banR.top + 2) clipped.push('banner:' + it.txt);
      if (cvR && (r.left < cvR.left - 1 || r.right > cvR.right + 1 || r.top < cvR.top - 1 || r.bottom > cvR.bottom + 1)) clipped.push('edge:' + it.txt);
    });
    const devFiles = Array.from(sh ? sh.querySelectorAll('[data-tree-path="/dev"] + .t4-tree-children .t4-tree-file:not(.t4-sh-del)') : []);
    const clsDir = sh ? sh.querySelector('[data-tree-path="/sys/class/vipcore_class"]') : null;
    const clsNotDeleted = clsDir && (!clsDir.nextElementSibling || !clsDir.nextElementSibling.classList.contains('t4-tree-children') || clsDir.nextElementSibling.querySelectorAll('.t4-tree-file:not(.t4-sh-del)').length > 0);
    return {
      tab: currentSubTab,
      t1Step: getTab1Steps()[t1StepIdx].id,
      t1Beat: t1BeatIdx,
      t1Variant,
      cameraDirty: t1UserCameraDirty,
      labelCount: lblRects.length,
      shellHasDollar,
      codeOverlaps,
      labelOverlaps,
      shellOverlaps,
      clipped,
      devHasVipcore: sh && sh.querySelector('.t4-tree-body') ? devFiles.some(el => el.textContent.includes('vipcore')) : (shText.includes('vipcore') && !shText.includes('尚无 /dev/vipcore') && !shText.includes('仍无 /dev/vipcore') && !shText.includes('摘节点')),
      sysHasClass: sh && sh.querySelector('.t4-tree-body') ? Boolean(clsNotDeleted) : (shText.includes('vipcore_class') && !shText.includes('尚未创建') && !shText.includes('仍无') && !shText.includes('拆除'))
    };
  }

  window.VipliteTabs1To4 = {
    initIfNeeded, activateTab, syncSize, tickFrame,
    setTab1Variant, setTab1Step, stepTab1Beat, togglePlayTab1, resetTab1,
    setTab2Mode, setTab2Step, stepTab2Beat,
    triggerTab3ListAdd, replayTab3FromEmpty, setTab3PmState,
    setTab4BugMode, setTab4WalkLevel, openCdevModal, closeCdevModal,
    isCameraDirty: () => t1UserCameraDirty,
    getCameraPos: () => camera ? [camera.position.x, camera.position.y, camera.position.z] : null,
    resetCamera: () => { t1UserCameraDirty = false; applySafeShellCamera(currentSubTab, 0, true); },
    auditTabs1To4
  };
  window._auditTabs1To4 = auditTabs1To4;
})();
