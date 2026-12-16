// ============================================================================
// UNIFY-9200O TABS 1-4 THREE.JS SCENE ENGINE (13 Standardized Models)
// Strictly adheres to Four Human Cognitive Axioms & 1:1 Code-Beat Causality:
//   - Tab 1: Full 4-Zone Driver Lifecycle Panorama (S0..S8 + Full + Sub-beats)
//   - Tab 2: Without-NBG vs With-NBG Twin Call Trees + 5-Backend PriorityArray
//   - Tab 3: ta_op (18 VXC) + libCL30 (ThreadWalker) + 5 Bugs + Full-Board cdev
//   - Tab 4: open -> replace_fops -> drv_ioctl(vm_mmap) -> 40VA STLB -> WAIT->LINK
// ============================================================================
(function () {
  'use strict';

  const PREFABS = window.CodeExplainer3DPrefabs || {};
  const bridge = window.UNIFY9200_3D_BRIDGE || {};
  const escHtml = bridge.escHtml || (s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c])));
  const inspectMeta = bridge.inspectMeta || (() => {});

  const SHELL_X = 18.8, SHELL_Y = 0.2, SHELL_W = 12.6, SHELL_H = 24.4, SHELL_D = 0.66;

  // --------------------------------------------------------------------------
  // SHARED TOOLTIP + PIN HELPER (mirrors Tab 7 double-click pin contract)
  // --------------------------------------------------------------------------
  function positionTooltip(tt, ev) {
    if (!tt || !ev) return;
    const r = tt.getBoundingClientRect();
    const tw = Math.min(470, Math.max(250, r.width || 420));
    const th = Math.min(window.innerHeight - 24, r.height || 240);
    let left = (ev.clientX || 320) + 16;
    if (left + tw > window.innerWidth - 12) left = Math.max(10, (ev.clientX || 320) - tw - 14);
    let top = (ev.clientY || 160) + 12;
    if (top + th > window.innerHeight - 10) top = Math.max(44, window.innerHeight - th - 12);
    tt.style.left = Math.round(left) + 'px';
    tt.style.top = Math.round(top) + 'px';
  }

  function showNodeTooltip(meta, ev, force) {
    const tt = bridge.tooltipEl;
    if (!tt || !meta) return;
    if (!force && bridge.ttPin && bridge.ttPin.pinned) return;
    const pillsHtml = (meta.pills || []).map(([c, t]) =>
      `<span class="pill ${escHtml(c)}" style="margin-bottom:3px;">${escHtml(t)}</span>`
    ).join('');
    let kvHtml = '';
    if (meta.kv && Object.keys(meta.kv).length) {
      kvHtml = `<div class="tt-kv">${Object.entries(meta.kv).slice(0, 8).map(([k, v]) =>
        `<div class="tt-kv-row"><span class="tt-k">${escHtml(k)}</span><span class="tt-v">${escHtml(v)}</span></div>`
      ).join('')}</div>`;
    }
    const pinBar = `<div class="tt-pin-bar">${(bridge.ttPin && bridge.ttPin.pinned)
      ? '<span>📌 已固定（再次双击当前项或本卡片取消）</span><button type="button" class="tt-unpin-btn" title="取消固定">✕</button>'
      : '<span>💡 悬停查看参数/源码 · <b>双击</b> 固定详情卡</span>'}</div>`;
    tt.innerHTML = pinBar
      + `<div class="tt-title">${escHtml(meta.title || '')}</div>`
      + (pillsHtml ? `<div style="margin-bottom:4px;">${pillsHtml}</div>` : '')
      + (meta.desc ? `<div class="tt-desc">${escHtml(meta.desc)}</div>` : '')
      + kvHtml
      + (meta.loc ? `<div class="tt-loc">📁 ${escHtml(meta.loc)}</div>` : '');
    const ub = tt.querySelector('.tt-unpin-btn');
    if (ub) ub.onclick = e2 => { e2.stopPropagation(); if (bridge.unpinTooltip) bridge.unpinTooltip(); };
    tt.style.display = 'block';
    positionTooltip(tt, ev);
  }

  // --------------------------------------------------------------------------
  // SHARED DIFF SHELL RENDERER (Command-Free, Never emits '$')
  // --------------------------------------------------------------------------
  function normShellLine(s) {
    return String(s || '').replace(/^[+\-~!]\s*/, '').replace(/\s*\[★.*?\]\s*$/, '').trim();
  }

  function renderDiffShell(cardEl, sh, prevSh) {
    if (!cardEl || !sh) return;
    const allCur = [...(sh.dev || []), ...(sh.sys || []), ...(sh.proc || [])];
    const hasExplicit = allCur.some(l => {
      const t = String(l || '').trim();
      return /^[+~!]/.test(t) || (t.startsWith('-') && !t.startsWith('---'));
    });

    const mkPrevSet = key => prevSh ? new Set((prevSh[key] || []).map(normShellLine).filter(Boolean)) : null;
    const mapLines = (arr, secKey) => {
      const prevSet = mkPrevSet(secKey);
      if (!arr || !arr.length) return [['(此域暂无变化)', 't4-sh-line t4-sh-dim']];
      return arr.map(raw => {
        const t = String(raw || '').trim();
        if (t.startsWith('+')) return [t, 't4-sh-line t4-sh-add'];
        if (t.startsWith('~')) return [t, 't4-sh-line t4-sh-mod'];
        if (t.startsWith('!') || (t.startsWith('-') && !t.startsWith('---'))) return [t, 't4-sh-line t4-sh-del'];
        if (/尚无|尚未|空槽|等待|未加载|未open|不变|已卸载|阻塞/.test(t)) return [t, 't4-sh-line t4-sh-dim'];
        if (!hasExplicit && prevSet && !prevSet.has(normShellLine(t))) {
          return [`+ ${t}`, 't4-sh-line t4-sh-add'];
        }
        return [t, 't4-sh-line'];
      });
    };

    const renderTreeNow = () => {
      const opts = {
        title: sh.title || '内核目录树 (/dev·/sys)',
        badge: sh.badge || '实时内核态',
        badgeCls: sh.badgeCls || '',
        escHtml,
        sections: [
          { header: '/dev/', lines: mapLines(sh.dev, 'dev') },
          { header: '/sys/', lines: mapLines(sh.sys, 'sys') },
          { header: '/proc/', lines: mapLines(sh.proc, 'proc') }
        ]
      };
      if (PREFABS.mountKernelTreeShell) {
        PREFABS.mountKernelTreeShell(cardEl, opts);
      } else if (PREFABS.renderKernelStateShellHtml) {
        cardEl.innerHTML = PREFABS.renderKernelStateShellHtml(opts);
        if (PREFABS.bindKernelStateShellEvents) PREFABS.bindKernelStateShellEvents(cardEl, renderTreeNow);
      }
    };
    renderTreeNow();
  }

  // --------------------------------------------------------------------------
  // SHARED 3D SCENE STAGE CONTROLLER (Unified Projection, Camera Avoidance, Audit)
  // --------------------------------------------------------------------------
  function createSceneStage(cfg) {
    const host = document.getElementById(cfg.hostId);
    const layer = document.getElementById(cfg.labelLayerId);
    const svg = document.getElementById(cfg.leaderSvgId);
    const shellCard = cfg.shellCardId ? document.getElementById(cfg.shellCardId) : null;
    const overlay = cfg.overlayId ? document.getElementById(cfg.overlayId) : null;
    const logBox = cfg.logId ? document.getElementById(cfg.logId) : null;
    if (!host || !layer) return null;

    let booted = false;
    let scene = null, camera = null, renderer = null, controls = null;
    let rootGroup = null, worldGroup = null, pipeGroup = null, shellGroup = null, shellMesh = null;
    let labels = [], interactables = [], beams = [];
    const seenIds = new Set();
    let clickTimer = null;
    let dragMode = false;
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const pv = new THREE.Vector3(), ap = new THREE.Vector3();

    function log(msg) {
      if (!logBox) return;
      const d = document.createElement('div');
      d.className = 'log-line';
      d.textContent = `[${new Date().toTimeString().slice(0, 8)}] ${msg}`;
      logBox.prepend(d);
    }

    function getDragOffsets() {
      if (!cfg.storageKey) return {};
      const st = window._unifySavedState || {};
      st.positions = st.positions || {};
      st.positions[cfg.storageKey] = st.positions[cfg.storageKey] || {};
      return st.positions[cfg.storageKey];
    }

    function saveDragOffset(nodeId, ox, oy) {
      if (!cfg.storageKey || !nodeId) return;
      const map = getDragOffsets();
      map[nodeId] = { dx: ox, dy: oy };
      if (window._unifyPersistState) window._unifyPersistState();
    }

    function clearStage() {
      if (bridge.tooltipEl && !(bridge.ttPin && bridge.ttPin.pinned)) bridge.tooltipEl.style.display = 'none';
      [worldGroup, pipeGroup, shellGroup].forEach(g => {
        if (!g) return;
        while (g.children.length > 0) g.remove(g.children[0]);
      });
      beams.forEach(b => { if (scene && b.sphere) scene.remove(b.sphere); });
      beams = [];
      labels = [];
      interactables = [];
      seenIds.clear();
      layer.innerHTML = '';
      if (svg) svg.innerHTML = '';
      shellMesh = null;
    }

    function addLabel(mesh, text, cls, meta, opts) {
      const o = opts || {};
      let nodeId = o.nodeId || ('lbl_' + labels.length);
      if (seenIds.has(nodeId)) {
        let k = 2;
        while (seenIds.has(`${nodeId}_${k}`)) k++;
        nodeId = `${nodeId}_${k}`;
      }
      seenIds.add(nodeId);

      const el = document.createElement('div');
      el.className = 'label-3d ' + (cls || '');
      el.textContent = text;
      el.dataset.nodeId = nodeId;
      el.style.pointerEvents = 'auto';
      el.style.cursor = 'pointer';

      const saved = getDragOffsets()[nodeId];
      const rec = {
        mesh, el, nodeId, meta,
        lineEl: null, dotEl: null,
        yOffset: o.yOffset !== undefined ? o.yOffset : 0,
        dx: o.dx || 0,
        dy: o.dy || 0,
        userDx: saved ? (saved.dx || 0) : 0,
        userDy: saved ? (saved.dy || 0) : 0,
        anchorCfg: o.noLeader ? null : (o.anchorCfg || { ax: 0, ay: 0, az: 0, attach: 'bottom' })
      };

      if (svg && !o.noLeader) {
        const lineEl = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        lineEl.setAttribute('stroke', 'rgba(56, 189, 248, 0.52)');
        lineEl.setAttribute('stroke-width', '1.15');
        svg.appendChild(lineEl);
        const dotEl = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        dotEl.setAttribute('r', '2.5');
        dotEl.setAttribute('fill', '#38bdf8');
        svg.appendChild(dotEl);
        rec.lineEl = lineEl;
        rec.dotEl = dotEl;
      }

      // Drag handle when dragMode is enabled
      el.addEventListener('pointerdown', ev => {
        if (!dragMode) return;
        ev.stopPropagation();
        ev.preventDefault();
        el.setPointerCapture(ev.pointerId);
        const sx = ev.clientX, sy = ev.clientY;
        const origDx = rec.userDx, origDy = rec.userDy;
        const onMove = mv => {
          rec.userDx = origDx + (mv.clientX - sx);
          rec.userDy = origDy + (mv.clientY - sy);
        };
        const onUp = () => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerup', onUp);
          saveDragOffset(rec.nodeId, Math.round(rec.userDx), Math.round(rec.userDy));
          log(`保存标签位置 ${rec.nodeId}: (${Math.round(rec.userDx)}, ${Math.round(rec.userDy)})`);
        };
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerup', onUp);
      });

      el.addEventListener('click', ev => {
        if (dragMode) return;
        ev.stopPropagation();
        if (clickTimer) clearTimeout(clickTimer);
        clickTimer = setTimeout(() => {
          clickTimer = null;
          if (o.onClick) o.onClick();
          if (meta) {
            const cMeta = Object.assign({}, meta, { _from3dClick: true });
            inspectMeta(cMeta, el);
          }
        }, 185);
      });

      el.addEventListener('dblclick', ev => {
        if (dragMode) return;
        ev.stopPropagation();
        if (clickTimer) { clearTimeout(clickTimer); clickTimer = null; }
        if (meta && bridge.togglePinTooltip) {
          bridge.togglePinTooltip(`${cfg.hostId}:${nodeId}:${meta.title || ''}`, () => showNodeTooltip(meta, ev, true));
        }
      });

      if (meta && bridge.tooltipEl) {
        el.addEventListener('mouseenter', ev => showNodeTooltip(meta, ev, false));
        el.addEventListener('mousemove', ev => {
          if (bridge.tooltipEl.style.display === 'block' && !(bridge.ttPin && bridge.ttPin.pinned)) positionTooltip(bridge.tooltipEl, ev);
        });
        el.addEventListener('mouseleave', () => {
          if (!(bridge.ttPin && bridge.ttPin.pinned) && bridge.tooltipEl) bridge.tooltipEl.style.display = 'none';
        });
      }
      el.addEventListener('wheel', ev => {
        if (renderer && renderer.domElement) {
          ev.preventDefault();
          renderer.domElement.dispatchEvent(new WheelEvent('wheel', ev));
        }
      }, { passive: false });

      layer.appendChild(el);
      labels.push(rec);
      if (meta || o.onClick) {
        mesh.userData._stageMeta = meta;
        mesh.userData._stageOnClick = o.onClick;
        interactables.push(mesh);
      }
      return rec;
    }

    function addBridgePipe(meshA, meshB, colHex, radius, zBow) {
      if (!meshA || !meshB || !pipeGroup) return;
      meshA.updateMatrixWorld(true);
      meshB.updateMatrixWorld(true);
      const wp1 = new THREE.Vector3(), wp2 = new THREE.Vector3();
      meshA.getWorldPosition(wp1);
      meshB.getWorldPosition(wp2);
      if (wp1.distanceToSquared(wp2) < 0.04) return;
      // Route straight behind opaque chassis (-Z) first, then follow unobstructed backplane aisle so cables never cut across slot gaps or cards!
      const bz = Math.min(wp1.z, wp2.z) + (zBow !== undefined && zBow < 0 ? Math.min(-2.1, zBow) : -2.4);
      const dx = wp2.x - wp1.x;
      const dy = wp2.y - wp1.y;
      const pts = [wp1.clone(), new THREE.Vector3(wp1.x, wp1.y, bz)];
      if (Math.abs(dx) > 14 && (Math.min(wp1.y, wp2.y) < -2.5 || Math.abs(dy) > 4.5)) {
        const spineY = (wp1.y > -2.5 && wp2.y > -2.5) ? -2.2 : Math.min(wp1.y, wp2.y) - 6.2;
        pts.push(new THREE.Vector3(wp1.x, spineY, bz - 0.5));
        pts.push(new THREE.Vector3(wp2.x, spineY, bz - 0.5));
      } else if (Math.hypot(dx, dy) > 6.5) {
        pts.push(new THREE.Vector3((wp1.x + wp2.x) * 0.5, (wp1.y + wp2.y) * 0.5, bz - 0.45));
      }
      pts.push(new THREE.Vector3(wp2.x, wp2.y, bz), wp2.clone());
      const curve = new THREE.CatmullRomCurve3(pts);
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, pts.length > 4 ? 34 : 24, radius || 0.055, 8, false),
        new THREE.MeshStandardMaterial({ color: colHex, emissive: colHex, emissiveIntensity: 0.6, transparent: true, opacity: 0.92 })
      );
      pipeGroup.add(tube);
      if (scene) {
        const sphere = new THREE.Mesh(
          new THREE.SphereGeometry(0.22, 12, 12),
          new THREE.MeshBasicMaterial({ color: colHex })
        );
        scene.add(sphere);
        beams.push({ sphere, curve, t: 0, speed: 1.35 });
      }
    }

    function addShellSlab(shState, prevShState, customX) {
      if (!shellGroup) return;
      const sx = customX !== undefined ? customX : SHELL_X;
      const hdr = PREFABS.makeEdgesBox(SHELL_W, 0.24, 0.28, 0x16a34a, 0x4ade80, 0.96, 0.45);
      hdr.position.set(sx, 14.60, 0);
      shellGroup.add(hdr);
      addLabel(hdr, '外部内核视图\n(/dev·/sys·/proc)', 't4-layer-tag shell-tag', {
        title: 'LiveKernelStateShell3D · 与执行拍 1:1 同步',
        pills: [['green', '外部真实可观测状态'], ['amber', '无伪 $ CLI 命令']],
        desc: '严格对照当前执行行展示 /dev/galcore、/sys/class/graphics_class、MMU 40VA 页表与 WAIT-LINK 运行态，新增项绿框高亮！',
        loc: 'drivers/base/devtmpfs.c · hal/os/linux/kernel/'
      }, { nodeId: `${cfg.prefix}_shell_hdr`, dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

      const slab = PREFABS.makeEdgesBox(SHELL_W, SHELL_H, SHELL_D, 0x05131f, 0x22c55e, 1.0, 0.3);
      slab.position.set(sx, SHELL_Y, 0);
      shellGroup.add(slab);
      shellMesh = slab;

      const cap = PREFABS.makeEdgesBox(SHELL_W + 0.18, 0.34, SHELL_D + 0.12, 0x22c55e, 0x4ade80, 0.98, 0.5);
      cap.position.set(sx, SHELL_Y + SHELL_H * 0.5 + 0.22, 0);
      shellGroup.add(cap);

      renderDiffShell(shellCard, shState, prevShState);
    }

    function syncCameraForOverlay() {
      if (!camera || !controls) return;
      const ovOpen = !!(overlay && overlay.style.display !== 'none');
      const cam = ovOpen ? cfg.camWithOverlay : cfg.camNoOverlay;
      camera.position.set(cam.px, cam.py, cam.pz);
      controls.target.set(cam.tx, cam.ty, cam.tz || 0);
      controls.update();
    }

    function projectShellCard() {
      if (!shellCard || !shellMesh || !camera) {
        if (shellCard) shellCard.style.display = 'none';
        return;
      }
      const w = host.clientWidth, h = host.clientHeight;
      const wp = new THREE.Vector3();
      shellMesh.getWorldPosition(wp);
      const pLT = new THREE.Vector3(wp.x - SHELL_W * 0.5, wp.y + SHELL_H * 0.5, wp.z + SHELL_D * 0.5 + 0.04).project(camera);
      const pRB = new THREE.Vector3(wp.x + SHELL_W * 0.5, wp.y - SHELL_H * 0.5, wp.z + SHELL_D * 0.5 + 0.04).project(camera);
      const pC = wp.clone().project(camera);
      if (pC.z > 1) { shellCard.style.display = 'none'; return; }

      const rawW = Math.abs((pRB.x - pLT.x) * 0.5 * w);
      const rawH = Math.abs((pLT.y - pRB.y) * 0.5 * h);
      const cw = Math.max(182, Math.min(242, Math.round(rawW || 205)));
      const bounds = PREFABS.computeSafeShellBounds
        ? PREFABS.computeSafeShellBounds(host, shellCard, overlay, { minTopWithOverlay: 146, minTop: 158, maxBot: 625 })
        : { minTop: 150, maxBot: Math.max(380, h - 180) };
      const ch = Math.max(195, Math.min(410, Math.min(bounds.maxBot - bounds.minTop, Math.round(rawH || 355))));
      const cxRaw = (pC.x * 0.5 + 0.5) * w;
      const cyRaw = (-pC.y * 0.5 + 0.5) * h;
      const cx = Math.max(cw * 0.5 + 8, Math.min(w - cw * 0.5 - 8, cxRaw));
      const cy = Math.max(bounds.minTop + ch * 0.5, Math.min(bounds.maxBot - ch * 0.5, cyRaw));
      shellCard.style.display = 'flex';
      shellCard.style.left = Math.round(cx) + 'px';
      shellCard.style.top = Math.round(cy) + 'px';
      shellCard.style.width = cw + 'px';
      shellCard.style.height = ch + 'px';
    }

    function boot() {
      if (booted) return;
      booted = true;
      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x050a14);
      scene.fog = new THREE.FogExp2(0x050a14, 0.0011);
      camera = new THREE.PerspectiveCamera(42, Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight), 0.1, 260);
      renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(Math.max(1, host.clientWidth), Math.max(1, host.clientHeight));
      host.prepend(renderer.domElement);

      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.maxDistance = 140;
      controls.minDistance = 16;

      if (shellCard && shellCard.dataset.wheelFwd !== '1') {
        shellCard.dataset.wheelFwd = '1';
        shellCard.addEventListener('wheel', ev => {
          const body = shellCard.querySelector('.t4-sh-body');
          if (body && body.contains(ev.target) && body.scrollHeight > body.clientHeight + 2) {
            const atTop = body.scrollTop <= 0 && ev.deltaY < 0;
            const atBot = body.scrollTop + body.clientHeight >= body.scrollHeight - 1 && ev.deltaY > 0;
            if (!atTop && !atBot) return;
          }
          if (renderer && renderer.domElement) {
            ev.preventDefault();
            renderer.domElement.dispatchEvent(new WheelEvent('wheel', ev));
          }
        }, { passive: false });
      }

      scene.add(new THREE.AmbientLight(0xe2e8f0, 0.95));
      const d1 = new THREE.DirectionalLight(0xffffff, 1.15);
      d1.position.set(16, 26, 30);
      scene.add(d1);
      const d2 = new THREE.DirectionalLight(0x38bdf8, 0.55);
      d2.position.set(-22, 10, 18);
      scene.add(d2);

      const grid = new THREE.GridHelper(66, 33, 0x1e3a5f, 0x0b162a);
      grid.position.set(-2, -13.6, 0);
      scene.add(grid);

      rootGroup = new THREE.Group();
      worldGroup = new THREE.Group();
      pipeGroup = new THREE.Group();
      shellGroup = new THREE.Group();
      rootGroup.add(worldGroup, pipeGroup, shellGroup);
      scene.add(rootGroup);

      syncCameraForOverlay();

      renderer.domElement.addEventListener('pointermove', ev => {
        if (!bridge.tooltipEl || (bridge.ttPin && bridge.ttPin.pinned)) return;
        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObjects(interactables, false);
        if (hits.length && hits[0].object.userData._stageMeta) {
          renderer.domElement.style.cursor = 'pointer';
          showNodeTooltip(hits[0].object.userData._stageMeta, ev, false);
        } else {
          renderer.domElement.style.cursor = 'grab';
          bridge.tooltipEl.style.display = 'none';
        }
      });

      renderer.domElement.addEventListener('click', ev => {
        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObjects(interactables, false);
        if (hits.length) {
          const ud = hits[0].object.userData;
          if (ud._stageOnClick) ud._stageOnClick();
          if (ud._stageMeta) inspectMeta(Object.assign({}, ud._stageMeta, { _from3dClick: true }), null);
        }
      });

      renderer.domElement.addEventListener('dblclick', ev => {
        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObjects(interactables, false);
        if (hits.length && hits[0].object.userData._stageMeta && bridge.togglePinTooltip) {
          const meta = hits[0].object.userData._stageMeta;
          bridge.togglePinTooltip(`${cfg.hostId}:mesh:${meta.title || ''}`, () => showNodeTooltip(meta, ev, true));
        } else if (bridge.ttPin && bridge.ttPin.pinned && bridge.unpinTooltip) {
          bridge.unpinTooltip();
        }
      });
    }

    function syncSize() {
      if (!booted || !renderer || !camera) return;
      const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    function tickFrame() {
      if (!booted || !renderer || !scene || !camera) return;
      controls.update();
      scene.updateMatrixWorld(true);
      if (layer) {
        const baseZ = (cfg.camNoOverlay && cfg.camNoOverlay.pz) ? cfg.camNoOverlay.pz : 78;
        const curDist = Math.max(12, camera.position.distanceTo(controls.target));
        const zRatio = Math.max(0.75, Math.min(2.6, baseZ / curDist));
        layer.style.setProperty('--lbl-zoom', Math.pow(zRatio, 0.78).toFixed(3));
      }
      for (let i = beams.length - 1; i >= 0; i--) {
        const b = beams[i];
        b.t += 0.018 * b.speed;
        if (b.t >= 1) b.t = 0;
        b.curve.getPointAt(b.t, b.sphere.position);
      }
      const w = host.clientWidth, h = host.clientHeight;
      for (const l of labels) {
        if (!l.mesh) continue;
        l.mesh.getWorldPosition(pv);
        pv.y += l.yOffset;
        pv.project(camera);
        if (pv.z > 1 || pv.z < -1) {
          l.el.style.display = 'none';
          if (l.lineEl) l.lineEl.style.display = 'none';
          if (l.dotEl) l.dotEl.style.display = 'none';
          continue;
        }
        l.el.style.display = 'block';
        const sx = (pv.x * 0.5 + 0.5) * w + l.dx + l.userDx;
        const sy = (-pv.y * 0.5 + 0.5) * h + l.dy + l.userDy;
        l.el.style.left = sx + 'px';
        l.el.style.top = sy + 'px';

        if (l.lineEl && l.dotEl && l.anchorCfg) {
          l.mesh.getWorldPosition(ap);
          ap.x += l.anchorCfg.ax || 0;
          ap.y += l.anchorCfg.ay || 0;
          ap.z += l.anchorCfg.az || 0;
          ap.project(camera);
          const ax = (ap.x * 0.5 + 0.5) * w;
          const ay = (-ap.y * 0.5 + 0.5) * h;
          const isLit = l.el.classList.contains('active-field') || l.el.classList.contains('tree-active-now') || l.el.classList.contains('chain-lit');
          const attach = l.anchorCfg.attach || 'bottom';
          const lx = attach === 'left' ? sx + 10 : sx;
          l.lineEl.style.display = 'block';
          l.dotEl.style.display = 'block';
          l.lineEl.setAttribute('x1', ax.toFixed(1));
          l.lineEl.setAttribute('y1', ay.toFixed(1));
          l.lineEl.setAttribute('x2', lx.toFixed(1));
          l.lineEl.setAttribute('y2', sy.toFixed(1));
          l.lineEl.setAttribute('stroke', isLit ? '#fbbf24' : 'rgba(56, 189, 248, 0.52)');
          l.lineEl.setAttribute('stroke-width', isLit ? '1.8' : '1.05');
          l.dotEl.setAttribute('cx', ax.toFixed(1));
          l.dotEl.setAttribute('cy', ay.toFixed(1));
          l.dotEl.setAttribute('fill', isLit ? '#fde047' : '#38bdf8');
        }
      }
      projectShellCard();
      renderer.render(scene, camera);
    }

    function auditLayout(bannerId) {
      if (!booted) return null;
      tickFrame();
      const vp = host.getBoundingClientRect();
      const ban = bannerId ? document.getElementById(bannerId) : null;
      const banBot = ban ? ban.getBoundingClientRect().bottom : (vp.top + 110);
      const cr = (overlay && getComputedStyle(overlay).display !== 'none') ? overlay.getBoundingClientRect() : null;
      const sr = (shellCard && getComputedStyle(shellCard).display !== 'none') ? shellCard.getBoundingClientRect() : null;

      const rects = labels.filter(l => l.el.style.display !== 'none').map(l => {
        const r = l.el.getBoundingClientRect();
        return {
          id: l.nodeId,
          text: l.el.textContent.trim(),
          left: r.left, right: r.right, top: r.top, bottom: r.bottom,
          inVp: r.left >= vp.left - 2 && r.right <= vp.right + 2 && r.top >= banBot - 2 && r.bottom <= vp.bottom - 2
        };
      });
      const overlaps = [], shellOverlaps = [], codeOverlaps = [];
      for (let i = 0; i < rects.length; i++) {
        for (let j = i + 1; j < rects.length; j++) {
          const a = rects[i], b = rects[j];
          if (a.left < b.right - 2 && a.right > b.left + 2 && a.top < b.bottom - 2 && a.bottom > b.top + 2) {
            overlaps.push([a.id, b.id]);
          }
        }
        const r = rects[i];
        if (sr && sr.left < r.right - 2 && sr.right > r.left + 2 && sr.top < r.bottom - 2 && sr.bottom > r.top + 2) shellOverlaps.push(r.id);
        if (cr && cr.left < r.right - 2 && cr.right > r.left + 2 && cr.top < r.bottom - 2 && cr.bottom > r.top + 2) codeOverlaps.push(r.id);
      }
      if (sr && cr && sr.left < cr.right - 2 && sr.right > cr.left + 2 && sr.top < cr.bottom - 2 && sr.bottom > cr.top + 2) {
        shellOverlaps.push(cfg.overlayId);
      }
      return {
        booted,
        totalVisible: rects.length,
        clipped: rects.filter(r => !r.inVp).map(r => r.id),
        overlaps,
        shellOverlaps,
        codeOverlaps,
        shellHasDollar: shellCard ? shellCard.innerText.includes('$') : false,
        shellTreeRows: shellCard ? shellCard.querySelectorAll('.t4-tree-row').length : 0,
        lblZoom: layer ? layer.style.getPropertyValue('--lbl-zoom') : ''
      };
    }

    return {
      boot,
      clearStage,
      getWorldGroup: () => worldGroup,
      addLabel,
      addBridgePipe,
      addShellSlab,
      syncCameraForOverlay,
      syncSize,
      tickFrame,
      auditLayout,
      log,
      setDragMode: v => { dragMode = !!v; },
      resetDragLayout: () => {
        if (cfg.storageKey && window._unifySavedState && window._unifySavedState.positions) {
          delete window._unifySavedState.positions[cfg.storageKey];
          if (window._unifyPersistState) window._unifyPersistState();
        }
        labels.forEach(l => { l.userDx = 0; l.userDy = 0; });
      },
      exportLayoutJson: () => JSON.stringify(getDragOffsets(), null, 2)
    };
  }

  // Helper to build standard unify-9200O VFS rows cleanly (baseline + /dev/galcore)
  function buildUnifyVfsRows(stage) {
    const presentGal = stage === 'node_ready' || stage === 'fops_swapped';
    if (stage === 'deleted') {
      return [
        { key: 'galcore', path: '/dev/galcore\n199:0', rdev: '199:0', active: true, present: false, delGhost: true, fopsLabel: '&driver_fops' },
        { key: 'galcore-misc', path: '/dev/galcore\n(type=1对比)', rdev: '10:dyn', present: false, active: false, isMisc: true, fopsLabel: '&misc→&driver_fops' },
        { key: 'hx280', path: '/dev/hx280\n240:0', rdev: '240:0', present: true, active: false, fopsLabel: '&hx280_fops' },
        { key: 'mem', path: '/dev/mem\n1:1', rdev: '1:1', present: true, active: false, fopsLabel: '&memory_fops' },
        { key: 'null', path: '/dev/null\n1:3', rdev: '1:3', present: false, active: false }
      ];
    }
    return [
      { key: 'galcore', path: '/dev/galcore\n双核通道', rdev: '199:0', active: true, present: presentGal, fopsLabel: '&driver_fops' },
      { key: 'galcore-misc', path: '/dev/galcore\n(type=1对比)', rdev: '10:dyn', present: false, active: false, isMisc: true, fopsLabel: '&misc→&driver_fops' },
      { key: 'hx280', path: '/dev/hx280\n240:0', rdev: '240:0', present: true, active: false, fopsLabel: '&hx280_fops' },
      { key: 'mem', path: '/dev/mem\n1:1', rdev: '1:1', present: true, active: false, fopsLabel: '&memory_fops' },
      { key: 'null', path: '/dev/null\n1:3', rdev: '1:3', present: false, active: false }
    ];
  }

  // Helper to paint bottom code overlay + beat bar consistently across Tabs 1, 2, 4
  function renderTabCodeOverlay(ids, stepObj, beatIdx, onSelectBeat, syncCamFn) {
    const ov = document.getElementById(ids.ov);
    const pEl = document.getElementById(ids.path);
    const fEl = document.getElementById(ids.func);
    const lEl = document.getElementById(ids.lines);
    const nEl = document.getElementById(ids.note);
    const bEl = ids.beat ? document.getElementById(ids.beat) : null;
    const sEl = ids.sig ? document.getElementById(ids.sig) : null;
    if (!ov || !stepObj) return;

    if (stepObj.hideOverlay) {
      ov.style.display = 'none';
      if (syncCamFn) syncCamFn();
      return;
    }

    const beats = stepObj.beats || [];
    const curBeat = beats[beatIdx] || beats[0];
    if (pEl) pEl.textContent = stepObj.file || '';
    if (fEl) fEl.textContent = stepObj.func || '';
    if (sEl) {
      if (stepObj.sig) { sEl.innerHTML = `<strong>签名:</strong> <code>${escHtml(stepObj.sig)}</code>`; sEl.style.display = 'block'; }
      else sEl.style.display = 'none';
    }
    if (bEl) {
      bEl.innerHTML = beats.map((b, i) =>
        `<button class="tl-beat-chip ${i === beatIdx ? 'active' : ''}" data-beat="${i}">${escHtml(b.label)}</button>`
      ).join('');
      bEl.querySelectorAll('button').forEach(btn => {
        btn.onclick = () => onSelectBeat(parseInt(btn.dataset.beat, 10));
      });
    }
    const hlSet = new Set(curBeat ? (curBeat.hl || []) : (stepObj.hl || []));
    if (lEl) {
      lEl.innerHTML = (stepObj.lines || []).map(([ln, code]) => {
        const isHl = hlSet.has(ln);
        return `<div class="tl-cl ${isHl ? 'hl' : ''}"><span class="ln">${isHl ? '▶ ' : ''}${ln}</span><span>${escHtml(code)}</span></div>`;
      }).join('');
    }
    if (nEl) nEl.textContent = '💡 ' + (curBeat && curBeat.note ? curBeat.note : (stepObj.note || ''));
    ov.style.display = 'block';
    if (syncCamFn) syncCamFn();
  }

  // ==========================================================================
  // TAB 1: PANORAMA (S0..S8 + Full Mode + M199 + 40VA MMU + WAIT-LINK)
  // ==========================================================================
  (function initTab1Controller() {
    const stage1 = createSceneStage({
      hostId: 't1-canvas-host',
      labelLayerId: 't1-label-layer',
      leaderSvgId: 't1-leader-svg',
      shellCardId: 't1-shell-card',
      overlayId: 't1-code-overlay',
      logId: 't1-log',
      prefix: 't1',
      storageKey: 'tab1',
      camWithOverlay: { px: -1.6, py: -2.0, pz: 100.0, tx: -1.6, ty: -2.0, tz: 0 },
      camNoOverlay: { px: -1.6, py: -0.5, pz: 95.0, tx: -1.6, ty: -0.5, tz: 0 }
    });
    if (!stage1) return;

    // 1:1 verified timeline steps (no spoilers on early beats!)
    const T1_STEPS = [
      {
        id: 'S0',
        chip: 'T0前 init',
        title: 'S0: insmod 入口 viv_dev_init() — 仅挂载 platform_driver，尚无 M199 与 /dev/galcore',
        chain: ['all', 'm199'],
        file: 'hal/os/linux/kernel/gc_hal_kernel_driver.c:1498-1530',
        func: 'viv_dev_init()',
        sig: 'static int __init viv_dev_init(void)',
        lines: [
          [1498, 'static int __init viv_dev_init(void) {'],
          [1509, '    ret = platform_driver_register(&viv_dev_driver);'],
          [1038, '    /* 注: register_chrdev(199) 要等 viv_dev_probe -> drv_init 才执行! */'],
          [1530, 'module_init(viv_dev_init);']
        ],
        beats: [
          { label: 'B1: platform_driver_register', hl: [1509], note: 'T0 前清场：此时尚未匹配 DT、probes[199] 为空、devtmpfs 中绝无 /dev/galcore！' }
        ],
        vfs: { stage: 'none', emptyText: 'T0 前: 尚无 /dev/galcore\n(仅挂载 platform_driver)' },
        cdev: { mode: 'none', major: 199 },
        list: { listName: 'allocatorList', nodes: [], litIdx: -1, noKref: true },
        dispatch: { slots: 0, litIdx: -1 },
        shell: {
          badge: 'T0: insmod 前', badgeCls: 'diff-mod',
          dev: ['/dev/mem (1:1)', '/dev/null (1:3)', '/dev/hx280 (240:0)'],
          sys: ['+ /sys/bus/platform/drivers/galcore/module -> /sys/module/galcore', '/sys/class/misc/'],
          proc: ['/proc/devices', '/proc/iomem']
        }
      },
      {
        id: 'S1',
        chip: 'S1 DT探测',
        title: 'S1: viv_dev_probe() → gpu_parse_dt() — 匹配 compatible="tps,npu"，硬编码 128MB 保留池',
        chain: ['all', 'mmu', 'intchains'],
        file: 'hal/os/linux/kernel/platform/default/gc_hal_kernel_platform_default.c:274,301-302,323,364-365',
        func: 'gpu_parse_dt() + gpu_add_power_domains()',
        sig: 'static int gpu_parse_dt(struct platform_device *pdev, gcsMODULE_PARAMETERS *params)',
        lines: [
          [278, 'int num_clks = 0; /* BUG风险: 错误路径未递减 gpd.num_clks */'],
          [284, 'num_clks = of_count_phandle_with_args(dev->of_node, "clocks", "#clock-cells");'],
          [301, 'index = get_global_core_index(string_names[i]);'],
          [302, 'gpd.local_core_index[index] = i; /* 未检查 -1 越界风险 */'],
          [364, 'params->contiguousBase = 0x180000000; /* EA6530 硬编码 40VA 起址 */'],
          [365, 'params->contiguousSize = 0x8000000;   /* 128MB */']
        ],
        beats: [
          { label: 'B1: 解析 clocks[2]', hl: [284, 301, 302], note: '读取 DT "tps,npu"：npu1/npu2 双时钟与 IRQ。注意 Intchains 自研代码 L302 未校验 -1！' },
          { label: 'B2: 128MB contig', hl: [364, 365], note: '硬编码 contiguousBase=0x180000000 (超过 4GB 线，必须 40VA MMU)! 仍未建 /dev/galcore。' }
        ],
        vfs: { stage: 'none', emptyText: 'S1 DT探测中: 尚无 /dev/galcore\n已定 contiguousBase=0x180000000' },
        cdev: { mode: 'none', major: 199 },
        list: { listName: 'allocatorList', nodes: [], litIdx: -1, noKref: true },
        dispatch: { slots: 0, litIdx: -1 },
        shell: {
          badge: 'S1: DT + 128MB',
          dev: ['/dev/mem (1:1)', '/dev/hx280 (240:0)'],
          sys: ['~ /sys/devices/platform/vip_npu/of_node -> /sys/firmware/devicetree/base/vip_npu', '+ /sys/devices/platform/vip_npu/driver -> /sys/bus/platform/drivers/galcore'],
          proc: ['+ /proc/device-tree/vip_npu/compatible', '+ /proc/iomem/reserved_0x180000000']
        }
      },
      {
        id: 'S2',
        chip: 'S2 双核MMU+分配器',
        title: 'S2: gckGALDEVICE_Construct() — 双核 gckKERNEL + 40VA MMU + gckOS_ImportAllocators()',
        chain: ['all', 'mmu'],
        file: 'hal/os/linux/kernel/gc_hal_kernel_device.c:2618 & allocator.c:133,151 & gc_hal_kernel.c:709',
        func: 'gckGALDEVICE_Construct() → gckOS_ImportAllocators()',
        sig: 'gceSTATUS gckGALDEVICE_Construct(gcsPLATFORM *Platform, gcsMODULE_PARAMETERS *Args, gckGALDEVICE *Device)',
        lines: [
          [2618, 'gceSTATUS gckGALDEVICE_Construct(gcsPLATFORM *Platform, ...) {'],
          [133, 'INIT_LIST_HEAD(&Os->allocatorList); /* gc_hal_kernel_allocator.c:133 */'],
          [151, 'list_add_tail(&allocator->link, &Os->allocatorList); /* 5类分配器 */'],
          [709, 'kernel->processPageTable = 0; /* 强制全进程共享同一张 40VA MMU! */']
        ],
        beats: [
          { label: 'B1: Construct 双核与分配器链表', hl: [2618, 133, 151], note: '构造 npu1/npu2 双 gckKERNEL 并建立 Os->allocatorList (gfp/user/dmabuf/dma/reserved-mem)。' },
          { label: 'B2: 40VA 共享表', hl: [709], note: '关键真相：gcdENABLE_40BIT_VA 把 processPageTable 强覆为 0，所有 NPU 进程共享全局 40-bit MMU！' }
        ],
        vfs: { stage: 'none', emptyText: 'S2 核内就绪: 2×gckKERNEL + 40VA MMU\n等待 gckGALDEVICE_Start' },
        cdev: { mode: 'none', major: 199 },
        list: { listName: 'allocatorList', nodes: ['gfp', 'user', 'dmabuf', 'dma', 'reserved-mem'], litIdx: 4, noKref: true },
        dispatch: { slots: 1, litIdx: 0 },
        shell: {
          badge: 'S2: 双核+40VA+分配器',
          dev: ['/dev/mem (1:1)', '/dev/hx280 (240:0)'],
          sys: ['+ /sys/module/galcore/parameters/gpuProfiler', '+ /sys/kernel/debug/gc/vidmem'],
          proc: ['+ /proc/self/fd/0 -> anon_inode:[galcore]', '+ /proc/vmallocinfo']
        }
      },
      {
        id: 'S3',
        chip: 'S3 Start+IRQ',
        title: 'S3: gckGALDEVICE_Start() — 起双核 galcore_deamon 守护线程 + request_irq + 启动 WAIT-LINK',
        chain: ['all'],
        file: 'hal/os/linux/kernel/gc_hal_kernel_device.c:2462,2497,3544 & command.c:1613',
        func: 'gckGALDEVICE_Start() + threadRoutine()',
        sig: 'gceSTATUS gckGALDEVICE_Start(gckGALDEVICE Device)',
        lines: [
          [3544, 'gceSTATUS gckGALDEVICE_Start(gckGALDEVICE Device) {'],
          [2497, '    task = kthread_run(threadRoutine, device->kernels[Core], "galcore_deamon/%d-%d", ...);'],
          [2462, 'int threadRoutine(void *ctxt) { /* 等待 kernel->sema 处理 EVENT */ }'],
          [1613, 'gcmkONERROR(gckWLFE_WaitLink(hardware, logical, address, 0, ...));']
        ],
        beats: [
          { label: 'B1: 起双内核线程', hl: [2497, 2462], note: '创建 galcore_deamon/0-0 与 0-1 两个内核守护线程，挂载双核硬中断 handler isrRoutine。' },
          { label: 'B2: 硬件 WAIT-LINK 空转', hl: [1613], note: '前端 FE 停在 WAIT ↔ LINK 死循环中待命（免后续重启 FE），仍无 /dev/galcore！' }
        ],
        vfs: { stage: 'none', emptyText: 'S3 kthread+IRQ 就绪\n下一拍 S4 才创建 /dev/galcore' },
        cdev: { mode: 'none', major: 199 },
        list: { listName: 'allocatorList', nodes: ['gfp', 'user', 'dmabuf', 'dma', 'reserved-mem'], litIdx: -1, noKref: true },
        dispatch: { slots: 2, litIdx: -1 },
        shell: {
          badge: 'S3: IRQ+WAIT-LINK',
          dev: ['/dev/mem (1:1)', '/dev/hx280 (240:0)'],
          sys: ['+ /sys/kernel/irq/npu1/actions', '+ /sys/kernel/irq/npu2/actions'],
          proc: ['+ /proc/interrupts', '+ /proc/irq/npu1/isrRoutine', '+ /proc/irq/npu2/isrRoutine']
        }
      },
      {
        id: 'S4',
        chip: 'S4 M199+/dev',
        title: 'S4: register_chrdev(199, "galcore", &driver_fops) + device_create(199:0) — 注册主号并建节点',
        chain: ['all', 'm199'],
        file: 'hal/os/linux/kernel/gc_hal_kernel_driver.c:1038-1076',
        func: 'viv_char_device_node_create()',
        sig: 'gceSTATUS viv_char_device_node_create(uint32_t dev_index)',
        lines: [
          [1038, 'result = register_chrdev(major, DEVICE_NAME, &driver_fops); /* major=199 */'],
          [1055, 'gpu_class = class_create(THIS_MODULE, "graphics_class");'],
          [1076, 'device_create(gpu_class, NULL, MKDEV(major, dev_index), NULL, DEVICE_NAME);']
        ],
        beats: [
          {
            label: 'B1: register_chrdev(199)',
            hl: [1038],
            note: '关键切面！向 cdev_map->probes[199] 插入 range=256 共享条；此时 VFS 尚未建出 /dev/galcore！',
            vfsOv: { stage: 'class_only', emptyText: 'S4-B1: M199 已占位\n(register_chrdev)\n尚无 /dev/galcore' },
            cdevOv: { mode: 'shared199', lit: 'pillar0' }
          },
          {
            label: 'B2: device_create(199:0)',
            hl: [1055, 1076],
            note: 'S4-B2 devtmpfs 创建 /dev/galcore (199:0)，inode->i_fop=&def_chr_fops（等待用户 open 换表）。',
            vfsOv: { stage: 'node_ready', rows: buildUnifyVfsRows('node_ready'), litDentry: true, litInode: true },
            cdevOv: { mode: 'shared199', lit: 'pillar0' }
          }
        ],
        vfs: { stage: 'node_ready', rows: buildUnifyVfsRows('node_ready'), litDentry: true, litInode: true },
        cdev: { mode: 'shared199', lit: 'pillar0' },
        list: { listName: 'allocatorList', nodes: ['gfp', 'user', 'dmabuf', 'dma', 'reserved-mem'], litIdx: -1, noKref: true },
        dispatch: { slots: 2, litIdx: 0 },
        shell: {
          badge: 'S4: M199 + /dev/galcore', badgeCls: 'diff-mod',
          dev: ['+ /dev/galcore (199:0)'],
          sys: ['+ /sys/class/graphics_class/galcore/dev', '+ /sys/class/graphics_class/galcore/subsystem -> /sys/class/graphics_class'],
          proc: ['+ /proc/devices']
        }
      },
      {
        id: 'S5',
        chip: 'S5 open换表',
        title: 'S5: libGAL.so 懒打开 open("/dev/galcore") → chrdev_open 换 &driver_fops + priv',
        chain: ['all', 'm199'],
        file: 'hal/os/linux/user/gc_hal_user_os.c:1115 & kernel/gc_hal_kernel_driver.c:565',
        func: 'drv_open()',
        sig: 'static int drv_open(struct inode *inode, struct file *filp)',
        lines: [
          [1115, '/* 用户态 libGAL */ Os->device = open("/dev/galcore", O_RDWR);'],
          [395, '/* fs/char_dev.c: chrdev_open */ replace_fops(filp, cdev->ops); /* -> &driver_fops */'],
          [565, 'static int drv_open(struct inode *inode, struct file *filp) {'],
          [580, '    data = kmalloc(sizeof(gcsHAL_PRIVATE_DATA), GFP_KERNEL);'],
          [595, '    filp->private_data = data; /* 记录本进程 PID 与 attached 状态 */']
        ],
        beats: [
          { label: 'B1: replace_fops换表', hl: [395, 565], note: '用户态 open() 先走 &def_chr_fops 撞 probes[199]，再 replace_fops 换成 &driver_fops！' },
          { label: 'B2: 填 private_data', hl: [580, 595], note: 'drv_open 建 gcsHAL_PRIVATE_DATA 挂进 file->private_data，打开第 3 列句柄！' }
        ],
        vfs: { stage: 'fops_swapped', rows: buildUnifyVfsRows('fops_swapped'), priv: 'tgid', fopsLabel: '&driver_fops', litFile: true },
        cdev: { mode: 'shared199', lit: 'pillar0' },
        list: { listName: 'allocatorList', nodes: ['gfp', 'user', 'dmabuf', 'dma', 'reserved-mem'], litIdx: -1, noKref: true },
        dispatch: { slots: 3, litIdx: 0 },
        shell: {
          badge: 'S5: fd=3 &driver_fops',
          dev: ['/dev/galcore (199:0)'],
          sys: ['/sys/class/graphics_class/galcore/dev', '/sys/class/graphics_class/galcore/power/runtime_status'],
          proc: ['+ /proc/self/fd/3 -> /dev/galcore', '+ /proc/self/fdinfo/3']
        }
      },
      {
        id: 'S6',
        chip: 'S6 40VA+vm_mmap',
        title: 'S6: ioctl(30000, ALLOCATE/LOCK) — 绕开 .mmap 缺失，直调 vm_mmap + 写 40VA STLB [11:4]',
        chain: ['all', 'mmu'],
        file: 'hal/kernel/gc_hal_kernel.c:3094 & gc_hal_kernel_mmu.c:203 & allocator_dma.c:427',
        func: 'gckKERNEL_Dispatch() + _SetPage()',
        sig: 'static gctUINT32 _SetPage(gctUINT32 PageAddress, gctUINT32 PageAddressExt, gctBOOL Writable)',
        lines: [
          [3094, 'case gcvHAL_LOCK_VIDEO_MEMORY: /* 通过 ioctl 映射替代 .mmap */'],
          [427, '    userLogical = (gctPOINTER)vm_mmap(Allocator->anon_file, ...); /* allocator_dma.c */'],
          [203, 'static gctUINT32 _SetPage(gctUINT32 PageAddress, gctUINT32 PageAddressExt, gctBOOL Writable) {'],
          [205, '    gctUINT32 entry = PageAddress | (PageAddressExt << 4) | (0 << 1) | (1 << 0);'],
          [215, '    if (Writable) entry |= (1 << 2);']
        ],
        beats: [
          { label: 'B1: LOCK→vm_mmap', hl: [3094, 427], note: '解惑！driver_fops 故意省去 .mmap；用户 LOCK ioctl 在核内由分配器直接 vm_mmap(Allocator->anon_file)！' },
          { label: 'B2: 40VA STLB [11:4]', hl: [203, 205, 215], note: '_SetPage 把 40-bit 物理高 8 位 PA[39:32] 塞入 STLB bit[11:4]，突破 4GB！' }
        ],
        vfs: { stage: 'fops_swapped', rows: buildUnifyVfsRows('fops_swapped'), priv: 'tgid', fopsLabel: '&driver_fops', litFile: true },
        cdev: { mode: 'shared199' },
        list: { listName: 'allocatorList', nodes: ['gfp', 'user', 'dmabuf', 'dma', 'reserved-mem'], litIdx: 3, badgeKey: 'vm_mmap', scanning: true, noKref: true },
        dispatch: { slots: 4, litIdx: 2 },
        shell: {
          badge: '40VA+vm_mmap', badgeCls: 'diff-mod',
          dev: ['/dev/galcore (199:0)'],
          sys: ['~ /sys/kernel/debug/gc/vidmem', '/sys/devices/platform/vip_npu/mmu'],
          proc: ['/proc/self/fd/3 -> /dev/galcore', '+ /proc/self/fd/4 -> anon_inode:[galcore]', '+ /proc/self/maps']
        }
      },
      {
        id: 'S7',
        chip: 'S7 WAIT-LINK→IRQ',
        title: 'S7: ioctl(30000, gcvHAL_COMMIT) — WAIT→LINK 覆写唤醒前端 + EVENT 槽硬中断唤醒用户态',
        chain: ['all', 'mmu'],
        file: 'hal/kernel/gc_hal_kernel_command.c:2952,1964 & gc_hal_kernel_device.c:2291 & event.c:1719',
        func: 'gckCOMMAND_Commit() → _CommitWaitLinkOnce() → isrRoutine()',
        sig: 'gceSTATUS gckCOMMAND_Commit(gckCOMMAND Command, gcsHAL_SUBCOMMIT *SubCommit, gctUINT32 ProcessID)',
        lines: [
          [2952, 'gceSTATUS gckCOMMAND_Commit(gckCOMMAND Command, gcsHAL_SUBCOMMIT *SubCommit, ...) {'],
          [3028, '    status = _CommitWaitLinkOnce(Command, context, cmdLoc, delta, ...);'],
          [2291, 'isrRoutine(int irq, void *ctxt) { status = gckHARDWARE_Interrupt(...); up(kernel->sema); }'],
          [1962, 'case gcvHAL_SIGNAL: gckOS_UserSignal(Event->os, signal, ...); /* wake_up */']
        ],
        beats: [
          { label: 'B1: WAIT→LINK 覆写', hl: [2952, 3028], note: '用户 32VA cmdbuf 末尾追加 LINK 回新内核 WAIT-LINK，再覆写旧 WAIT→LINK 跳去执行！' },
          { label: 'B2: IRQ → UserSignal', hl: [2291, 1962], note: 'HW EVENT[id] 触发 isrRoutine → up(sema) → galcore_deamon 唤醒 user signal！' }
        ],
        vfs: { stage: 'fops_swapped', rows: buildUnifyVfsRows('fops_swapped'), priv: 'tgid', fopsLabel: '&driver_fops', litFile: true },
        cdev: { mode: 'shared199' },
        list: { listName: 'allocatorList', nodes: ['gfp', 'user', 'dmabuf', 'dma', 'reserved-mem'], litIdx: 4, badgeKey: '0x180000000', noKref: true },
        dispatch: { slots: 4, litIdx: 3 },
        shell: {
          badge: 'S7: WAIT→LINK + IRQ',
          dev: ['/dev/galcore (199:0)'],
          sys: ['~ /sys/devices/platform/vip_npu/power/runtime_active_time', '~ /sys/kernel/debug/gc/idle'],
          proc: ['/proc/self/fd/3 -> /dev/galcore', '~ /proc/interrupts', '+ /proc/self/task/galcore_deamon']
        }
      },
      {
        id: 'S8',
        chip: 'S8 rmmod逆序',
        title: 'S8: rmmod galcore — 严格逆序销毁 (/dev/galcore → probes[199] → Stop IRQ/kthread → FreeAllocators)',
        chain: ['all', 'm199'],
        file: 'hal/os/linux/kernel/gc_hal_kernel_driver.c:1159-1169,1524 & allocator.c:173',
        func: 'viv_dev_remove() + drv_exit() + viv_dev_exit()',
        sig: 'static void __exit viv_dev_exit(void)',
        lines: [
          [1160, 'viv_char_device_node_destroy(dev_index); class_destroy(gpu_class);'],
          [1165, 'unregister_chrdev(major, DEVICE_NAME); /* 摘除 probes[199] 共享条 */'],
          [1168, 'gckGALDEVICE_Stop(galDevice); gckGALDEVICE_Destroy(galDevice); /* 调 FreeAllocators list_del */'],
          [1524, 'platform_driver_unregister(&viv_dev_driver);']
        ],
        beats: [
          { label: 'B1: 删节点摘M199', hl: [1160, 1165], note: '先删 /dev/galcore 与 /sys/class/graphics_class，再从 cdev_map->probes[199] 摘桶。' },
          { label: 'B2: 停IRQ与分配器', hl: [1168, 1524], note: '停中断与双守护线程、list_del 清空 Os->allocatorList，最后 platform_driver_unregister。' }
        ],
        vfs: { stage: 'deleted', rows: buildUnifyVfsRows('deleted') },
        cdev: { mode: 'deleted', major: 199 },
        list: { listName: 'allocatorList', nodes: [], litIdx: -1, state: 'put_zero', noKref: true },
        dispatch: { slots: 0, litIdx: -1 },
        shell: {
          badge: 'S8: rmmod 逆序销毁', badgeCls: 'diff-del',
          dev: ['- /dev/galcore (199:0)', '/dev/hx280 (240:0)', '/dev/mem (1:1)'],
          sys: ['- /sys/class/graphics_class/galcore/dev', '- /sys/bus/platform/drivers/galcore'],
          proc: ['- /proc/self/fd/3 -> /dev/galcore', '- /proc/irq/npu1/isrRoutine', '- /proc/devices']
        }
      }
    ];

    let curIdx = 0;
    let isFullMode = false;
    let curSubBeat = 0;
    let curChainFilter = 'all';
    let playTimer = null;

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      const bp = document.getElementById('btn-t1-tl-play');
      if (bp) { bp.textContent = '▶ 播放全链路'; bp.classList.remove('playing'); }
    }

    function applyState(idx, subIdx, fullFlag) {
      stage1.boot();
      stage1.clearStage();
      isFullMode = !!fullFlag;
      curIdx = Math.max(0, Math.min(T1_STEPS.length - 1, idx));
      const step = T1_STEPS[isFullMode ? 7 : curIdx];
      const beats = step.beats || [];
      curSubBeat = Math.max(0, Math.min(Math.max(0, beats.length - 1), subIdx || 0));
      const sub = beats[curSubBeat] || {};

      const wg = stage1.getWorldGroup();

      // Zone 1: Left ChronoCallTree3D (All S0..S8 + filter highlight)
      const treeSteps = T1_STEPS.map((st, i) => {
        const active = !isFullMode && i === curIdx;
        const done = isFullMode ? i <= 7 : i < curIdx;
        const chainHit = curChainFilter === 'all' || (st.chain && st.chain.includes(curChainFilter));
        return {
          nodeId: `t1_tree_${i}`,
          lbl: `${st.id} ${st.chip.replace(/^S\d+\s*/, '')}`,
          depth: i === 0 ? 0 : (i <= 4 ? 1 : (i <= 7 ? 2 : 1)),
          isActive: active,
          isDone: done,
          isExternal: st.chain.includes('intchains'),
          col: active ? 0xf59e0b : (!chainHit ? 0x334155 : (done ? 0x10b981 : 0x38bdf8)),
          meta: {
            title: st.title,
            pills: [['blue', st.id], [st.chain.includes('intchains') ? 'red' : 'green', st.chain.join('/')]],
            desc: (st.beats && st.beats[0] ? st.beats[0].note : st.title),
            kv: { '入口函数': st.func, '源码路径': st.file },
            loc: st.file,
            driverKey: st.id === 'S4' || st.id === 'S5' ? 'galcore_cdev' : (st.id === 'S6' ? 'mmu_40va' : (st.id === 'S7' ? 'wlfe_commit' : null))
          },
          onClick: () => { stopPlay(); applyState(i, 0, false); }
        };
      });
      const treeArcs = [
        { from: 0, to: 1, kind: 'dispatch', isLit: !isFullMode && curIdx <= 1 },
        { from: 1, to: 2, kind: 'direct',   isLit: !isFullMode && (curIdx === 1 || curIdx === 2) },
        { from: 1, to: 3, kind: 'direct',   isLit: !isFullMode && (curIdx === 1 || curIdx === 3) },
        { from: 1, to: 4, kind: 'direct',   isLit: !isFullMode && (curIdx === 1 || curIdx === 4) }
      ];
      const treeRes = PREFABS.buildCanonicalChronoCallTree3D(wg, {
        trunkX: -30.2, steps: treeSteps, arcs: treeArcs,
        headerLabel: 'galcore 启动/运行\n(S0→S8 时序树)'
      }, stage1.addLabel);

      // Zone 2 Upper: VfsTripleMatrix3D
      const vfsState = sub.vfsOv || step.vfs;
      const vfsRes = PREFABS.buildMatureVfsTripleMatrix3D(wg, {
        cx: -8.6, cy: 5.4, scale: 1.0, state: vfsState
      }, stage1.addLabel);

      // Zone 2 Lower: LinkedList1DStrip3D
      const listRes = PREFABS.buildMatureLinkedList1D3D(wg, {
        cx: -8.6, cy: -8.3, scale: 1.0, hdrY: 3.90, hdrDy: 0, state: step.list
      }, stage1.addLabel);

      // Zone 3A Upper: CdevMapProbesRack3D
      const cdevState = sub.cdevOv || step.cdev;
      const cdevRes = PREFABS.buildMatureCdevMapRack3D(wg, {
        cx: 2.0, cy: 5.4, scale: 1.0, state: cdevState
      }, stage1.addLabel);
      if (cdevRes && cdevRes.probeAnchorMesh) {
        cdevRes.probeAnchorMesh.userData._stageOnClick = () => {
          const chk = document.getElementById('chk-auto-cdev-modal');
          if (chk && chk.checked && window.openCdevModal) window.openCdevModal('galcore_cdev');
        };
      }

      // Zone 3B Upper: Counterfactual Non-Merge chrdevs[255] ArrayCuboidRack3D (cx = +9.2, clear left of SHELL_X=20.6!)
      const hasM199Reg = (cdevState.mode === 'shared199' || cdevState.mode === 'reserve' || cdevState.mode === 'pillar1');
      const isChrDel = (cdevState.mode === 'deleted');
      const chrState199 = isChrDel ? 'del' : (hasM199Reg ? (curIdx === 4 ? 'add' : 'used') : 'empty');
      const chrdevsRes = PREFABS.buildMatureArrayTable3D ? PREFABS.buildMatureArrayTable3D(wg, {
        cx: 8.5, cy: 5.4, scale: 1.0, backW: 5.0, backH: 12.8, hdrY: 10.95, hdrDy: -5, pitch: 2.85,
        nodeIdPrefix: 't1_chrdevs',
        state: {
          id: 'chrdevs',
          accent: 'amber',
          hdrLabel: 'chrdevs[255]',
          typeName: 'struct char_device_struct *',
          structId: 'char_device_struct',
          desc: '反事实非合并对照：register_chrdev(199,"galcore",&driver_fops) 分两步走：①先占全局号段表 chrdevs[199]；②再向驱动路由表 cdev_map->probes[199] 挂入 &driver_fops！两表经主叫整型 dev_t (199<<20|0) 桥接，严禁混为一表！',
          loc: 'fs/char_dev.c:119 · gc_hal_kernel_driver.c:1038',
          rows: [
            { key: 'm199', idxLbl: '[199]', state: chrState199,
              label: isChrDel ? '[199] -已释放\n(char_device_struct *)' : (hasM199Reg ? '[199] "galcore"\n(char_device_struct *)' : '[199] 空槽\n(未register_chrdev)') },
            { key: 'm10', idxLbl: '[10]', state: 'used', label: '[10] "misc"\n(range 0..255)' },
            { key: 'm240', idxLbl: '[240]', state: 'used', label: '[240] "hx280"\n(VPU 视频设备)' },
            { key: 'm1', idxLbl: '[1]', state: 'used', label: '[1] "mem"\n(MEM_MAJOR)' }
          ]
        }
      }, stage1.addLabel) : null;

      // Zone 3 Lower: gckDEVICE_DispatchRack3D (cx = +4.8 -> centered below cdevRes + chrdevsRes!)
      const dspRes = PREFABS.buildGckDeviceDispatchRack3D(wg, {
        cx: 4.8, cy: -8.3, scale: 1.0, state: step.dispatch
      }, stage1.addLabel);

      // Causal Neon Bridges routed strictly behind backplane (zBow <= -1.6) so text stays legible!
      if (hasM199Reg && chrdevsRes && cdevRes && chrdevsRes.rowMeshes && chrdevsRes.rowMeshes.m199) {
        stage1.addBridgePipe(chrdevsRes.rowMeshes.m199, cdevRes.probeAnchorMesh, 0x38bdf8, 0.048, -1.6);
      }
      if (cdevState.mode === 'shared199' && vfsRes && cdevRes) {
        stage1.addBridgePipe(vfsRes.inodeAnchorMesh, cdevRes.probeAnchorMesh, 0xfbbf24, 0.055, -1.6);
      }
      if (vfsState.stage === 'fops_swapped' && vfsRes && dspRes) {
        stage1.addBridgePipe(vfsRes.fileAnchorMesh, dspRes.activeSlotMesh, 0xa855f7, 0.05, -1.6);
      }
      if (!isFullMode && treeRes && treeRes.leafMeshes[curIdx]) {
        const targetAnchor = (curIdx <= 1) ? vfsRes.dentryAnchorMesh
          : (curIdx === 2 || curIdx === 3) ? (listRes.slots[0] || listRes.headMesh)
            : (curIdx === 4 || curIdx === 5) ? cdevRes.probeAnchorMesh
              : dspRes.activeSlotMesh;
        stage1.addBridgePipe(treeRes.leafMeshes[curIdx], targetAnchor, 0xfde047, 0.06, -1.8);
      }

      // Zone 4: LiveKernelStateShell3D (Prev-beat diff!)
      const prevStep = (!isFullMode && curIdx > 0) ? T1_STEPS[curIdx - 1] : null;
      stage1.addShellSlab(step.shell, prevStep ? prevStep.shell : null, 21.4);

      // UI Banner & Code Overlay Sync
      const cap = document.getElementById('t1-caption');
      if (cap) {
        cap.textContent = isFullMode
          ? '🌐 全貌总览：galcore.ko (M199) + /dev/galcore + 双核 gckKERNEL + 40VA 共享 MMU + ioctl(30000) WAIT→LINK 闭环！'
          : step.title;
      }
      const chips = document.getElementById('t1-tl-chips');
      if (chips) {
        chips.innerHTML = T1_STEPS.map((st, i) =>
          `<span class="seq-chip ${!isFullMode && i === curIdx ? 'active' : ((isFullMode || i < curIdx) ? 'done' : '')}" data-t1s="${i}">${escHtml(st.chip)}</span>`
        ).join('');
        chips.querySelectorAll('[data-t1s]').forEach(el => {
          el.onclick = () => { stopPlay(); applyState(parseInt(el.dataset.t1s, 10), 0, false); };
        });
      }

      renderTabCodeOverlay(
        { ov: 't1-code-overlay', path: 't1-code-path', func: 't1-code-func', lines: 't1-code-lines', note: 't1-code-note', beat: 't1-beat-bar', sig: 't1-sig-strip' },
        isFullMode ? { hideOverlay: true } : step,
        curSubBeat,
        bIdx => { stopPlay(); applyState(curIdx, bIdx, false); },
        stage1.syncCameraForOverlay
      );

      inspectMeta({
        title: step.title,
        pills: [['blue', step.id], ['amber', `Beat ${curSubBeat + 1}/${beats.length || 1}`], ['green', '1:1 Code-Beat']],
        desc: (sub && sub.note) || step.title,
        kv: { '源码文件': step.file, '当前函数': step.func, '阶段': step.chip },
        loc: step.file,
        code: (step.lines || []).map(([l, c]) => `${l}: ${c}`).join('\n'),
        driverKey: (curIdx === 4 || curIdx === 5) ? 'galcore_cdev' : (curIdx === 6 ? 'mmu_40va' : (curIdx === 7 ? 'wlfe_commit' : 'galcore_cdev'))
      }, null);
    }

    // Bind Tab 1 Controls
    document.getElementById('btn-t1-tl-reset')?.addEventListener('click', () => { stopPlay(); applyState(0, 0, false); });
    document.getElementById('btn-t1-tl-prev')?.addEventListener('click', () => { stopPlay(); applyState(isFullMode ? 7 : curIdx - 1, 0, false); });
    document.getElementById('btn-t1-tl-next')?.addEventListener('click', () => { stopPlay(); applyState(isFullMode ? 0 : curIdx + 1, 0, false); });
    document.getElementById('btn-t1-tl-full')?.addEventListener('click', () => { stopPlay(); applyState(7, 0, true); });
    document.getElementById('btn-t1-code-close')?.addEventListener('click', () => {
      const ov = document.getElementById('t1-code-overlay');
      if (ov) ov.style.display = 'none';
      stage1.syncCameraForOverlay();
    });
    document.getElementById('btn-t1-reset-cam')?.addEventListener('click', () => stage1.syncCameraForOverlay());

    const bPlay = document.getElementById('btn-t1-tl-play');
    bPlay?.addEventListener('click', () => {
      if (playTimer) { stopPlay(); return; }
      applyState(0, 0, false);
      bPlay.textContent = '⏸ 暂停';
      bPlay.classList.add('playing');
      playTimer = setInterval(() => {
        const st = T1_STEPS[curIdx];
        if (curSubBeat + 1 < (st.beats || []).length) { applyState(curIdx, curSubBeat + 1, false); }
        else if (curIdx + 1 < T1_STEPS.length) { applyState(curIdx + 1, 0, false); }
        else { stopPlay(); }
      }, 1600);
    });

    document.querySelectorAll('[data-t1jump]').forEach(btn => {
      btn.addEventListener('click', () => { stopPlay(); applyState(parseInt(btn.dataset.t1jump, 10), 0, false); });
    });
    document.querySelectorAll('[data-t1chain]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-t1chain]').forEach(x => x.classList.remove('active'));
        btn.classList.add('active');
        curChainFilter = btn.dataset.t1chain || 'all';
        stage1.log(`因果链过滤切换: ${curChainFilter}`);
        applyState(curIdx, curSubBeat, isFullMode);
      });
    });

    const bDrag = document.getElementById('btn-toggle-drag');
    let dragOn = false;
    bDrag?.addEventListener('click', () => {
      dragOn = !dragOn;
      stage1.setDragMode(dragOn);
      bDrag.textContent = dragOn ? '✋ 拖拽模式: 开' : '✋ 拖拽模式: 关';
      bDrag.classList.toggle('active', dragOn);
      stage1.log(dragOn ? '已开启标签拖拽（自动保存至 localStorage）' : '已关闭标签拖拽');
    });
    document.getElementById('btn-export-json')?.addEventListener('click', () => {
      const json = stage1.exportLayoutJson();
      stage1.log('导出布局 JSON: ' + json.replace(/\s+/g, ' ').slice(0, 120));
    });
    document.getElementById('btn-reset-layout')?.addEventListener('click', () => {
      stage1.resetDragLayout();
      stage1.log('已清空 Tab 1 自定义标签位置偏移');
    });
    document.getElementById('btn-t1-hud-clear')?.addEventListener('click', () => {
      curChainFilter = 'all';
      applyState(curIdx, curSubBeat, isFullMode);
    });

    window._initTab1IfNeeded = () => { if (!stage1._inited) { stage1._inited = true; applyState(0, 0, false); stage1.log('Tab 1 就绪：4区因果全景 + 1:1 Code-Beat + LiveKernelStateShell3D'); } };
    window._t1SetStep = (s) => { stopPlay(); stage1._inited = true; applyState(s, 0, false); };
    window._t1SyncSize = stage1.syncSize;
    window._t1TickFrame = stage1.tickFrame;
    window._auditTab1Layout = () => stage1.auditLayout('t1-seq-banner');
  })();

  // ==========================================================================
  // TAB 2: AI INFERENCE CONTRAST (Without-NBG vs With-NBG) + 5-BACKEND 1D
  // ==========================================================================
  (function initTab2Controller() {
    const stage2 = createSceneStage({
      hostId: 't2-canvas-host',
      labelLayerId: 't2-label-layer',
      leaderSvgId: 't2-leader-svg',
      shellCardId: 't2-shell-card',
      overlayId: 't2-code-overlay',
      logId: 't2-log',
      prefix: 't2',
      camWithOverlay: { px: -1.5, py: -2.6, pz: 86.0, tx: -1.5, ty: -2.6, tz: 0 },
      camNoOverlay: { px: -1.5, py: -1.8, pz: 75.5, tx: -1.5, ty: -1.8, tz: 0 }
    });
    if (!stage2) return;

    const T2_STEPS = [
      {
        id: 'B0',
        chip: '1. 双路建图对比',
        title: 'AI 双路建图对比：Without-NBG (resnet50 vnn_mynn.c 4652行·123节点) vs With-NBG (nbrun 1节点)',
        file: 'asymmetric_quantized-u8/resnet_v1_50_asymu8/vnn_mynn.c:81,180 & nbrun/main.c:274,317,332',
        func: 'vnn_CreateResnet50 (123算子) vs VSI_NN_OP_NBG (1节点)',
        lines: [
          [81, '#define NET_NODE_NUM (123) /* resnet50 vnn_mynn.c 共 4652 行 */'],
          [180, 'graph = vsi_nn_CreateGraph(ctx, NET_TOTAL_TENSOR_NUM, NET_NODE_NUM);'],
          [274, 'kernel = vxImportKernelFromURL(ctx, VX_VIVANTE_IMPORT_KERNEL_FROM_FILE, data_name); /* nbrun/main.c:274 */'],
          [332, 'vxSetGraphAttribute(graph[i]->g, VX_GRAPH_DEVICE_INDEX_VIV, &args[i].deviceIndex, 4);']
        ],
        beats: [
          { label: 'B1: 老路 123节点 vs 新路 1节点', hl: [81, 180, 274], note: '老路需逐层调 123 次 vsi_nn_AddNode；量产 nbrun 在 main.c:274 导入 .nb 并建 1 个 NBG 节点！' }
        ],
        litOld: 1, litNew: 1, selMode: 'sel5', litBackend: -1,
        shell: {
          badge: '建图量对比 123:1', badgeCls: 'diff-mod',
          dev: ['/dev/galcore (199:0)'],
          sys: ['/sys/class/graphics_class/galcore/dev', '/sys/devices/platform/vip_npu/power/runtime_status'],
          proc: ['/proc/self/fd/3 -> /dev/galcore', '+ /proc/self/maps']
        }
      },
      {
        id: 'B1',
        chip: '2. Verify vs 40VA重定位',
        title: '冷启动差距根因：老路 VerifyGraph 耗时 14,580ms vs 新路 Patch40bitVa() 毫秒级重定位',
        file: 'asymmetric_quantized-u8/resnet_v1_50_asymu8/log.txt:551 & gc_vx_binary.c:6803',
        func: 'vxoBinaryGraph_Patch40bitVa() vs VerifyGraph(14.58s)',
        lines: [
          [551, '/* resnet50 log.txt */ Verify Graph: 14580ms or 14580777us'],
          [11560, 'nbglk_create_memory(): 分配 DDR pool(40VA) + nnCmdBuff/tpCmdBuff(32VA)'],
          [6803, 'vxmONERROR(vxoBinaryGraph_Patch40bitVa(binLoad, NNCommand, patch_data, tensorPhysical, ...));'],
          [6806, '/* inputPatch[] / outputPatch[] 缓存重定位点，运行时 O(1) 换帧 */']
        ],
        beats: [
          { label: 'B1: 14,580ms vs Patch40VA', hl: [551, 6803], note: '老路 VerifyGraph 在线编译+图优化耗掉 14.58 秒；NBG 仅修补 40-bit 基址与 inputPatch[]！' }
        ],
        litOld: 2, litNew: 3, selMode: 'sel5', litBackend: 1,
        shell: {
          badge: '14,580ms vs O(1) Patch', badgeCls: 'diff-add',
          dev: ['/dev/galcore (199:0)'],
          sys: ['~ /sys/kernel/debug/gc/vidmem', '/sys/devices/platform/vip_npu/mmu'],
          proc: ['/proc/self/fd/3 -> /dev/galcore', '+ /proc/self/fd/4 -> anon_inode:[galcore]', '+ /proc/self/maps']
        }
      },
      {
        id: 'B2',
        chip: '3. 5后端×34算子VX提拔',
        title: 'OVXLIB 5-Backend 优先级数组：default_pirority[] vs 34 算子 VX-First 重排序',
        file: 'Vivante_ML_Toolkit_OVXLIB_dev/src/kernel/vsi_nn_kernel.c:1230 & vsi_nn_kernel_selector.c:103,145',
        func: 'default_pirority[] & REGISTER_VX_FIRST_KERNEL_SELECTOR()',
        lines: [
          [1230, 'vsi_nn_kernel_pirority_t default_pirority[] = { /* vsi_nn_kernel.c:1230 */'],
          [1231, '    { VSI_NN_KERNEL_TYPE_SP, 5 }, { VSI_NN_KERNEL_TYPE_EVIS, 4 },'],
          [1232, '    { VSI_NN_KERNEL_TYPE_CL, 3 }, { VSI_NN_KERNEL_TYPE_VX, 2 }, { VSI_NN_KERNEL_TYPE_CPU, 1 } };'],
          [103, '/* vsi_nn_kernel_selector.c:103-184 (34 算子提拔 {SP:4, VX:3, EVIS:2, CL:1, CPU:0}) */'],
          [145, 'REGISTER_VX_FIRST_KERNEL_SELECTOR(matrixmul) /* gelu / layer_norm 等共 34 个 */']
        ],
        beats: [
          { label: 'B1: 34 算子提拔 VX', hl: [103, 145], note: 'matrixmul/gelu/layer_norm 等 34 个算子把 VX 从 fps=2 提至 fps=3，跳过慢速 EVIS/CL！' }
        ],
        litOld: 2, litNew: 4, selMode: 'vxfirst', litBackend: 1,
        shell: {
          badge: 'VX-First(34)', badgeCls: 'diff-mod',
          dev: ['/dev/galcore (199:0)'],
          sys: ['/sys/module/galcore/parameters/type', '/sys/devices/platform/vip_npu/power/runtime_status'],
          proc: ['/proc/self/fd/3 -> /dev/galcore', '~ /proc/self/task/nbrun_core0', '~ /proc/self/task/nbrun_core1']
        }
      },
      {
        id: 'B3',
        chip: '4. 双核并发 SubmitWLFE',
        title: '双核并发运行态：vxProcessGraph() → SubmitWLFECommand() → ioctl(30000) 双 core 并发',
        file: 'driver/khronos/libOpenVX/driver/src/gc_vx_graph.c:35711,35782 & asymmetric_quantized-u8/nbrun/main.c:344',
        func: 'vxProcessGraph() + gcoVX_SwitchContext()',
        lines: [
          [344, 'ret[i] = pthread_create(&thread[i], NULL, (void*)&vnn_ProcessGraph, &args[i]);'],
          [35782, 'gcoVX_SwitchContext(graph->deviceID, ...); /* 按 graph 切 coreIndex */'],
          [35711, 'vx_status VX_API_CALL vxProcessGraph(vx_graph graph) { /* direct WLFE replay */ }'],
          [35990, '/* 若须导出 .nb，内置节点缺失 SaveShader 须改 User VXC */']
        ],
        beats: [
          { label: 'B1: 双核 TLS + WLFE Replay', hl: [344, 35782, 35711], note: 'pthread#0/1 共用同一 /dev/galcore fd，依赖 ioctl 参数 coreIndex=0/1 投递给双核 VIP9200O！' }
        ],
        litOld: 3, litNew: 4, selMode: 'vxfirst', litBackend: 0,
        shell: {
          badge: '双核 npu1+npu2 并发',
          dev: ['/dev/galcore (199:0)'],
          sys: ['~ /sys/devices/platform/vip_npu/power/runtime_active_time', '+ /sys/kernel/debug/gc/idle'],
          proc: ['/proc/self/fd/3 -> /dev/galcore', '+ /proc/interrupts']
        }
      }
    ];

    let curIdx = 0;
    let modeOverride = null; // null | 'compare' | 'sel5' | 'vxfirst'
    let playTimer = null;

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      const bp = document.getElementById('btn-t2-tl-play');
      if (bp) { bp.textContent = '▶ 播放对比'; bp.classList.remove('playing'); }
    }

    function renderStep(idx) {
      stage2.boot();
      stage2.clearStage();
      curIdx = Math.max(0, Math.min(T2_STEPS.length - 1, idx));
      const st = T2_STEPS[curIdx];
      const wg = stage2.getWorldGroup();

      // Tree 1 (Far Left): Without-NBG Old Path
      const oldTree = PREFABS.buildCanonicalChronoCallTree3D(wg, {
        trunkX: -29.5,
        headerLabel: '老路 Without-NBG\n(4652行 · 14.58s)',
        steps: [
          { nodeId: 't2_old_0', lbl: 'W0 vnn_Create', depth: 0, isDone: st.litOld > 0, isActive: st.litOld === 0, col: 0xfb7185, onClick: () => renderStep(0) },
          { nodeId: 't2_old_1', lbl: 'W1 123节点建图', depth: 1, isDone: st.litOld > 1, isActive: st.litOld === 1, col: 0xf43f5e, onClick: () => renderStep(0) },
          { nodeId: 't2_old_2', lbl: 'W2 Verify 14580ms!', depth: 2, isDone: st.litOld > 2, isActive: st.litOld === 2, isExternal: true, col: 0xe11d48, onClick: () => renderStep(1) },
          { nodeId: 't2_old_3', lbl: 'W3 单核串行 Run', depth: 1, isDone: st.litOld > 3, isActive: st.litOld === 3, col: 0xbe123c, onClick: () => renderStep(3) }
        ],
        arcs: [
          { from: 0, to: 1, kind: 'direct', isLit: st.litOld <= 1 },
          { from: 0, to: 2, kind: 'dispatch', isLit: st.litOld === 2 },
          { from: 0, to: 3, kind: 'direct', isLit: st.litOld === 3 }
        ]
      }, stage2.addLabel);

      // Tree 2 (Center Left): With-NBG New Path — AST fan-out from main()!
      const newTree = PREFABS.buildCanonicalChronoCallTree3D(wg, {
        trunkX: -15.0,
        headerLabel: '新路 With-NBG\n(1节点 · 双核nbrun)',
        steps: [
          { nodeId: 't2_new_0', lbl: 'N0 nbrun双线程', depth: 0, isDone: st.litNew > 0, isActive: st.litNew === 0, col: 0x10b981, onClick: () => renderStep(0) },
          { nodeId: 't2_new_1', lbl: 'N1 LoadNBG 1节点', depth: 1, isDone: st.litNew > 1, isActive: st.litNew === 1, col: 0x34d399, onClick: () => renderStep(0) },
          { nodeId: 't2_new_2', lbl: 'N2 mem(32+40VA)', depth: 2, isDone: st.litNew > 2, isActive: st.litNew === 2, col: 0x38bdf8, onClick: () => renderStep(1) },
          { nodeId: 't2_new_3', lbl: 'N3 Patch40bitVa', depth: 1, isDone: st.litNew > 3, isActive: st.litNew === 3, col: 0xf59e0b, onClick: () => renderStep(1) },
          { nodeId: 't2_new_4', lbl: 'N4 WLFE并发', depth: 1, isDone: st.litNew > 4, isActive: st.litNew === 4, col: 0x22c55e, onClick: () => renderStep(3) }
        ],
        arcs: [
          { from: 0, to: 1, kind: 'direct', isLit: true },
          { from: 0, to: 3, kind: 'direct', isLit: st.litNew >= 2 },
          { from: 3, to: 2, kind: 'dispatch', isLit: st.litNew >= 2 },
          { from: 0, to: 4, kind: 'dispatch', isLit: st.litNew >= 4 }
        ]
      }, stage2.addLabel);

      // Right Center Lower (x = +1.8, y = -5.6): 5-Backend Selector Priority Array
      const useVxFirst = modeOverride === 'vxfirst' || (modeOverride !== 'sel5' && st.selMode === 'vxfirst');
      const prioRes = PREFABS.buildSelectorPriorityArray3D(wg, {
        cx: 1.8, cy: -5.6, scale: 0.88,
        state: {
          mode: useVxFirst ? 'vx_first' : 'default',
          litIdx: useVxFirst ? 1 : (st.litBackend >= 0 ? st.litBackend : 0)
        }
      }, stage2.addLabel);

      // Right Center Upper (x = +1.8, y = +7.6): Dual NPU Core Dispatch Rack (npu1 + npu2)
      const npuBack = PREFABS.makeEdgesBox(11.6, 6.2, 0.28, 0x09162b, 0x38bdf8, 0.92, 0.35);
      npuBack.position.set(1.8, 7.6, -0.4);
      wg.add(npuBack);
      const c0 = PREFABS.makeEdgesBox(4.4, 2.2, 0.9, curIdx >= 3 ? 0x059669 : 0x0284c7, 0x6ee7b7, 0.96, curIdx >= 3 ? 0.68 : 0.35);
      c0.position.set(-1.0, 7.6, 0);
      const c1 = PREFABS.makeEdgesBox(4.4, 2.2, 0.9, curIdx >= 3 ? 0x059669 : 0x0ea5e9, 0x7dd3fc, 0.96, curIdx >= 3 ? 0.68 : 0.35);
      c1.position.set(4.6, 7.6, 0);
      wg.add(c0, c1);
      stage2.addLabel(c0, 'npu1 (core 0)\nDEVICE_INDEX=0', 't4-cell t3-wide-cell ' + (curIdx >= 3 ? 'active-field' : 'done-field'), {
        title: 'VIP9200O Core 0 (npu1)', desc: 'nbrun pthread#0 通过 VX_GRAPH_DEVICE_INDEX_VIV=0 绑定 npu1 并发执行！', loc: 'nbrun/main.c:332'
      }, { nodeId: 't2_npu1', dy: 4, anchorCfg: { ax: 0, ay: -1.1, az: 0, attach: 'top' } });
      stage2.addLabel(c1, 'npu2 (core 1)\nDEVICE_INDEX=1', 't4-cell t3-wide-cell ' + (curIdx >= 3 ? 'active-field' : 'done-field'), {
        title: 'VIP9200O Core 1 (npu2)', desc: 'nbrun pthread#1 绑定 npu2，共用全局 40VA 共享页表与 /dev/galcore！', loc: 'nbrun/main.c:332,344'
      }, { nodeId: 't2_npu2', dy: 4, anchorCfg: { ax: 0, ay: -1.1, az: 0, attach: 'top' } });

      if (newTree && newTree.leafMeshes[4] && c0) {
        stage2.addBridgePipe(newTree.leafMeshes[4], c0, 0x22c55e, 0.055, -1.6);
        stage2.addBridgePipe(newTree.leafMeshes[4], c1, 0x38bdf8, 0.05, -1.8);
      }
      if (oldTree && oldTree.leafMeshes[2] && prioRes && prioRes.slots[0]) {
        stage2.addBridgePipe(oldTree.leafMeshes[2], prioRes.slots[0], 0xfb7185, 0.05, -1.6);
      }

      const prevStep = curIdx > 0 ? T2_STEPS[curIdx - 1] : null;
      stage2.addShellSlab(st.shell, prevStep ? prevStep.shell : null);

      const cap = document.getElementById('t2-caption');
      if (cap) cap.textContent = st.title;
      const chips = document.getElementById('t2-tl-chips');
      if (chips) {
        chips.innerHTML = T2_STEPS.map((s, i) =>
          `<span class="seq-chip ${i === curIdx ? 'active' : (i < curIdx ? 'done' : '')}" data-t2s="${i}">${escHtml(s.chip)}</span>`
        ).join('');
        chips.querySelectorAll('[data-t2s]').forEach(el => {
          el.onclick = () => { stopPlay(); renderStep(parseInt(el.dataset.t2s, 10)); };
        });
      }

      renderTabCodeOverlay(
        { ov: 't2-code-overlay', path: 't2-code-path', func: 't2-code-func', lines: 't2-code-lines', note: 't2-code-note' },
        st, 0, () => {}, stage2.syncCameraForOverlay
      );
      inspectMeta({
        title: st.title, pills: [['amber', st.id], ['green', useVxFirst ? 'VX-First(34 ops)' : 'SP>EVIS>CL>VX>CPU']],
        desc: st.beats[0].note, kv: { '对比重点': st.chip, '源码': st.file }, loc: st.file
      }, null);
    }

    document.getElementById('btn-t2-tl-reset')?.addEventListener('click', () => { stopPlay(); modeOverride = null; renderStep(0); });
    document.getElementById('btn-t2-tl-prev')?.addEventListener('click', () => { stopPlay(); renderStep(curIdx - 1); });
    document.getElementById('btn-t2-tl-next')?.addEventListener('click', () => { stopPlay(); renderStep(curIdx + 1); });
    document.getElementById('btn-t2-code-close')?.addEventListener('click', () => {
      const ov = document.getElementById('t2-code-overlay');
      if (ov) ov.style.display = 'none';
      stage2.syncCameraForOverlay();
    });
    document.getElementById('btn-t2-reset-cam')?.addEventListener('click', () => stage2.syncCameraForOverlay());
    document.getElementById('btn-t2-tl-play')?.addEventListener('click', () => {
      const b = document.getElementById('btn-t2-tl-play');
      if (playTimer) { stopPlay(); return; }
      renderStep(0);
      b.textContent = '⏸ 暂停'; b.classList.add('playing');
      playTimer = setInterval(() => {
        if (curIdx + 1 >= T2_STEPS.length) { stopPlay(); return; }
        renderStep(curIdx + 1);
      }, 1800);
    });
    document.querySelectorAll('[data-t2mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        stopPlay();
        modeOverride = btn.dataset.t2mode;
        stage2.log(`切换对比视图: ${modeOverride}`);
        if (modeOverride === 'vxfirst') renderStep(2);
        else if (modeOverride === 'sel5') renderStep(2);
        else renderStep(0);
      });
    });

    window._initTab2IfNeeded = () => { if (!stage2._inited) { stage2._inited = true; renderStep(0); stage2.log('Tab 2 就绪：Without-NBG vs With-NBG 双树 + 5-Backend 1D'); } };
    window._t2SyncSize = stage2.syncSize;
    window._t2TickFrame = stage2.tickFrame;
    window._auditTab2Layout = () => stage2.auditLayout('t2-seq-banner');
  })();

  // ==========================================================================
  // TAB 3: ta_op (18 VXC) + libCL30 (ThreadWalker) + 5 VERIFIED BUGS + BOARD CDEV
  // ==========================================================================
  (function initTab3Controller() {
    const stage3 = createSceneStage({
      hostId: 't3-canvas-host',
      labelLayerId: 't3-label-layer',
      leaderSvgId: 't3-leader-svg',
      shellCardId: 't3-shell-card',
      overlayId: null,
      logId: 't3-log',
      prefix: 't3',
      camWithOverlay: { px: -1.2, py: -1.6, pz: 80.5, tx: -1.2, ty: -1.6, tz: 0 },
      camNoOverlay: { px: -1.2, py: -1.6, pz: 78.5, tx: -1.2, ty: -1.6, tz: 0 }
    });
    if (!stage3) return;

    const BUGS = [
      { id: 'bug1', title: 'BUG1: num_clks & -1越界', loc: 'gc_hal_kernel_platform_default.c:278,302', desc: 'get_global_core_index() 未判 <0 直接作 gpd.local_core_index[index] 下标；错误路径未更新 num_clks。' },
      { id: 'bug2', title: 'BUG2: #ifdef enum 死分支', loc: 'ta_op/vx_common.c:176,448 (20处)', desc: 'VX_MEMORY_TYPE_HOST_PHYSICAL 是 enum 而非宏，#ifdef 恒假导致零拷贝退化为 VX_MEMORY_TYPE_HOST 拷贝！' },
      { id: 'bug3', title: 'BUG3: YUV420P V=data[1]', loc: 'ta_op/vx_common.c:479', desc: 'ta_yuv2rgb_vx YUV420P 分支将 V 平面误写成 input.data[1]（与 U 重复），导致色彩失真！' },
      { id: 'bug4', title: 'BUG4: erode node[6]越界', loc: 'ta_op/vx_common.c:866', desc: 'ta_erode_vx 声明 vx_node node[3] 却在 RGB24 路径写入 node[3..6]，踩坏栈上 4 个指针！' },
      { id: 'bug5', title: 'BUG5: 11处泄漏 & mk硬编码', loc: 'ta_op/vx_common.c & unify-9200O.mk:93', desc: '11 个 API 仅调 vxReleaseGraph 漏释 vsi_nn_* 包装；mk:93 硬编码只安装 nbrun 与 vx_tutorial1..4！' }
    ];

    let curFilter = 'all';

    function renderTab3(filter) {
      stage3.boot();
      stage3.clearStage();
      curFilter = filter || 'all';
      const wg = stage3.getWorldGroup();

      // Zone 1: Dual Stack Tree (ta_op User VXC vs libCL30 ThreadWalker PPU)
      const treeSteps = [
        { nodeId: 't3_0', lbl: 'tacocv->libvx.so', depth: 0, isDone: curFilter !== 'cl30', isActive: curFilter === 'bug', col: 0xfb7185, onClick: () => inspectMeta({ title: 'ta_op (libvx.so · 21 APIs + 18 VXC)', pills: [['red', 'Intchains 新增'], ['amber', '4e700e5 搬出12算子以导出NBG']], desc: '为解决内置 OpenVX 算子无 SaveShader 无法导出 NBG，将 12 算子搬为自定义 VXC 着色器；含 #ifdef enum / erode[6] 等实查缺陷。', loc: 'ta_op/vx_common.c:14,176,436,866' }, null) },
        { nodeId: 't3_1', lbl: '18 VXC JIT编译', depth: 1, isDone: curFilter !== 'cl30', col: 0xf59e0b, onClick: () => {} },
        { nodeId: 't3_2', lbl: 'OpenVX (NN/TP/SP/PPU)', depth: 2, isDone: curFilter !== 'cl30', col: 0x10b981, onClick: () => {} },
        { nodeId: 't3_3', lbl: 'libCL30 useVA32', depth: 0, isActive: curFilter === 'cl30', isExternal: true, col: 0xa78bfa, onClick: () => inspectMeta({ title: 'libCL30: 默认强制 useVA32=TRUE', pills: [['purple', 'OpenCL 3.0'], ['amber', 'gc_cl_device.c:1645']], desc: 'if (1) /* disable 40bit VA */ 写死强制 useVA32=TRUE，需设 OCL_DEBUG_VA64=1 才用 40VA！', loc: 'driver/khronos/libCL30/gc_cl_device.c:1645-1648', driverKey: 'ocl_ppu' }, null) },
        { nodeId: 't3_4', lbl: 'ThreadWalker PPU', depth: 1, isActive: curFilter === 'cl30', isExternal: true, col: 0xc084fc, onClick: () => inspectMeta({ title: 'clfInvokeVIRKernel: 绕开 gcoHARDWARE', pills: [['purple', 'PPU Only'], ['blue', '0x0248=0xBADABEEB']], desc: 'inThread=TRUE 直接写 0x0250..0x0258 ThreadWalker 与 0x0580，并写 64-bit HW Fence (0x0E1A/0x0E26/0x0E1B) 等候完成。', loc: 'driver/khronos/libCL30/gc_cl_chip.c:1259,1599,2003', driverKey: 'ocl_ppu' }, null) }
      ];
      PREFABS.buildCanonicalChronoCallTree3D(wg, {
        trunkX: -27.2, steps: treeSteps,
        arcs: [{ from: 0, to: 1, kind: 'direct', isLit: curFilter !== 'cl30' }, { from: 1, to: 2, kind: 'direct', isLit: curFilter !== 'cl30' }, { from: 3, to: 4, kind: 'dispatch', isLit: curFilter === 'cl30' }],
        headerLabel: 'ta_op × libCL30\n(调用分流树)'
      }, stage3.addLabel);

      // Zone 2 Upper: 5 Verified Code Bug Wall (shifted to cx = -6.6)
      const bugBack = PREFABS.makeEdgesBox(13.4, 12.8, 0.28, 0x1c0a14, 0xfb7185, 0.90, 0.36);
      bugBack.position.set(-6.6, 5.0, -0.42);
      wg.add(bugBack);
      const bugHdr = PREFABS.makeEdgesBox(11.8, 0.24, 0.28, 0xe11d48, 0xfecdd3, 0.96, 0.45);
      bugHdr.position.set(-6.6, 13.6, 0);
      wg.add(bugHdr);
      stage3.addLabel(bugHdr, 'unify-9200O 实查 5 大代码隐患', 't4-layer-tag t3-wide-tag del-field', null, {
        nodeId: 't3_bug_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' }
      });

      BUGS.forEach((bg, bi) => {
        const py = 10.2 - bi * 2.50;
        const lit = curFilter === 'bug' || curFilter === 'all';
        const m = PREFABS.makeEdgesBox(11.6, 0.72, 0.56, lit ? 0x881337 : 0x1e293b, lit ? 0xfda4af : 0x475569, 0.95, lit ? 0.55 : 0.18);
        m.position.set(-6.6, py, 0);
        wg.add(m);
        stage3.addLabel(m, bg.title, 't4-cell t3-wide-cell ' + (lit ? 'del-field' : 'dim-field'), {
          title: bg.title, pills: [['red', '实查 Bug'], ['amber', bg.loc]], desc: bg.desc, loc: bg.loc
        }, { nodeId: `t3_${bg.id}`, dy: 4, anchorCfg: { ax: 0, ay: -0.35, az: 0, attach: 'top' } });
      });

      // Zone 2 Lower: 4 Hardware Engine Rack (2x2 spaced grid at cx = -6.6)
      const engBack = PREFABS.makeEdgesBox(13.4, 8.6, 0.28, 0x091326, 0x38bdf8, 0.90, 0.32);
      engBack.position.set(-6.6, -8.3, -0.42);
      wg.add(engBack);
      const engNames = [
        { k: 'NN', lbl: 'NN Engine', cl30: false, x: -10.0, y: -6.4 },
        { k: 'TP', lbl: 'TP Engine', cl30: false, x: -3.2, y: -6.4 },
        { k: 'SP', lbl: 'SP Engine', cl30: false, x: -10.0, y: -10.2 },
        { k: 'PPU', lbl: 'PPU/USC ★(CL30)', cl30: true, x: -3.2, y: -10.2 }
      ];
      engNames.forEach(en => {
        const isLit = (curFilter === 'cl30') ? en.cl30 : true;
        const em = PREFABS.makeEdgesBox(4.8, 1.45, 0.75, en.cl30 ? 0x7c3aed : (isLit ? 0x0369a1 : 0x1e293b), en.cl30 ? 0xe9d5ff : 0x7dd3fc, isLit ? 0.95 : 0.45, en.cl30 ? 0.65 : 0.3);
        em.position.set(en.x, en.y, 0);
        wg.add(em);
        stage3.addLabel(em, en.lbl, 't4-cell t3-wide-cell ' + (en.cl30 ? 'active-field' : (isLit ? 'done-field' : 'dim-field')), {
          title: `${en.k} 硬件计算引擎`, desc: en.cl30 ? 'libCL30 与 ta_op EVIS 共同使用的通用可编程处理器核 (PPU/USC)。' : 'libOpenVX / NBG 专属张量引擎；libCL30 无法直接使用 NN/TP/SP！', loc: 'gc_hal_user_vx.c & libCL30/gc_cl_chip.c'
        }, { nodeId: `t3_eng_${en.k}`, dy: 3, anchorCfg: { ax: 0, ay: -0.72, az: 0, attach: 'top' } });
      });

      // Zone 3: Full EA6530 Board cdev_map at x = +2.5 (extra air gap left of SHELL_X = 18.8!)
      const cmapBack = PREFABS.makeEdgesBox(4.6, 22.8, 0.28, 0x0b1528, 0xfbbf24, 0.92, 0.36);
      cmapBack.position.set(2.5, 0.8, -0.42);
      wg.add(cmapBack);
      const boardMajors = [
        { m: 226, y: 9.2, col: 0x0ea5e9, lbl: 'M226: drm\n(dri/card0 参照)', cls: 'done-field' },
        { m: 240, y: 5.1, col: 0x0ea5e9, lbl: 'M240: hx280\n(VPU编解码)', cls: 'done-field' },
        { m: 199, y: 0.8, col: 0xe11d48, lbl: 'M199: galcore⚡\nvipcore 互斥!', cls: 'del-field', modal: 'galcore_cdev' },
        { m: 10,  y: -3.5, col: 0x0284c7, lbl: 'M10: &misc_fops', cls: '' },
        { m: 1,   y: -7.6, col: 0x1d4ed8, lbl: 'M1: &memory_fops', cls: '' }
      ];
      boardMajors.forEach(bm => {
        const bar = PREFABS.makeEdgesBox(4.1, 0.72, 0.72, bm.col, bm.m === 199 ? 0xfecdd3 : 0xbae6fd, 0.96, bm.m === 199 ? 0.65 : 0.32);
        bar.position.set(2.5, bm.y, 0);
        wg.add(bar);
        stage3.addLabel(bar, bm.lbl, 't4-cell t3-wide-cell ' + bm.cls, {
          title: `EA6530 cdev_map->probes[${bm.m}]`,
          desc: bm.m === 199 ? '实板高危互斥点！galcore.ko (unify-9200O) 与 vipcore.ko (viplite) 均写死 major=199，不可同时 insmod！' : `EA6530 字符设备主号 Major ${bm.m}。`,
          loc: bm.m === 199 ? 'gc_hal_kernel_driver.c:1038' : 'drivers/char/',
          driverKey: bm.modal || null
        }, {
          nodeId: `t3_board_m${bm.m}`,
          dy: 4,
          anchorCfg: { ax: 0, ay: -0.36, az: 0, attach: 'top' },
          onClick: () => { if (bm.modal && window.openCdevModal) window.openCdevModal(bm.modal); }
        });
      });

      // Zone 4: LiveKernelStateShell3D (100% pure paths, No '$')
      stage3.addShellSlab({
        title: '全板 /dev·/sys·/proc',
        badge: curFilter === 'bug' ? '5 Bugs 追踪' : (curFilter === 'cl30' ? 'CL30 PPU' : '全板真实态'),
        badgeCls: curFilter === 'bug' ? 'diff-del' : '',
        dev: ['~ /dev/galcore (199:0)', '/dev/dri/card0 (226:0)', '/dev/hx280 (240:0)', '/dev/mem (1:1)'],
        sys: ['/sys/class/graphics_class/galcore/dev', '/sys/module/galcore/parameters/type', '/sys/devices/platform/vip_npu/clocks'],
        proc: ['/proc/devices', '/proc/self/maps', '/proc/interrupts']
      }, null);

      const chipsEl = document.getElementById('t3-tl-chips');
      if (chipsEl) {
        chipsEl.innerHTML = [
          ['all', '🌐 全景视图'],
          ['bug', '🐛 5大实查Bug'],
          ['cl30', '🧬 libCL30 PPU直踢']
        ].map(([k, txt]) =>
          `<button class="tl-btn ${curFilter === k ? '' : 'subtle'}" data-t3chip="${k}">${txt}</button>`
        ).join('');
        chipsEl.querySelectorAll('[data-t3chip]').forEach(b => b.onclick = () => renderTab3(b.dataset.t3chip));
      }
      stage3.syncCameraForOverlay();
      inspectMeta({
        title: 'Tab 3 · ta_op (18 VXC) × libCL30 × 5 大实查缺陷 × 全板 cdev',
        pills: [['red', '5处实查缺陷'], ['purple', 'libCL30 独占PPU'], ['amber', 'M199 galcore⚡vipcore互斥']],
        desc: curFilter === 'cl30'
          ? 'OpenCL 3.0 绕开 gcoHARDWARE 直接向 PPU 下发 ThreadWalker (0x0250..0x0258, 0x0580=0xBADABEEB)，强制 useVA32=TRUE 除非设置 OCL_DEBUG_VA64=1。'
          : 'ta_op 自研 18 VXC 以支持 NBG 导出；实查含 #ifdef VX_MEMORY_TYPE_HOST_PHYSICAL 恒假、YUV420P 绑定 V=data[1]、erode node[6] 溢出、11 处释放遗漏与 platform_default 时钟索引隐患。',
        kv: { '自研VXC': 'ta_op/vxc_resource.c (18个)', 'M199风险': '与 vipcore.ko 共争 Major 199', 'CL30栅栏': '64-bit HW Fence (0x0E1A/0x0E26/0x0E1B)' },
        loc: 'ta_op/vx_common.c:176,479,866 · libCL30/gc_cl_chip.c:1259,2003',
        driverKey: 'galcore_cdev'
      }, null);
    }

    document.querySelectorAll('[data-t3flt]').forEach(b => b.addEventListener('click', () => renderTab3(b.dataset.t3flt)));
    document.getElementById('btn-t3-open-modal')?.addEventListener('click', () => { if (window.openCdevModal) window.openCdevModal('galcore_cdev'); });
    document.getElementById('btn-t3-reset-cam')?.addEventListener('click', () => stage3.syncCameraForOverlay());

    window._initTab3IfNeeded = () => { if (!stage3._inited) { stage3._inited = true; renderTab3('all'); stage3.log('Tab 3 就绪：ta_op 5 Bugs + libCL30 PPU + 全板 M1/10/199/226/240'); } };
    window._t3SyncSize = stage3.syncSize;
    window._t3TickFrame = stage3.tickFrame;
    window._auditTab3Layout = () => stage3.auditLayout('t3-seq-banner');
  })();

  // ==========================================================================
  // TAB 4: MICROSCOPIC CLOSE-LOOP (open -> replace_fops -> drv_ioctl(vm_mmap) -> WAIT->LINK)
  // ==========================================================================
  (function initTab4Controller() {
    const stage4 = createSceneStage({
      hostId: 't4-canvas-host',
      labelLayerId: 't4-label-layer',
      leaderSvgId: 't4-leader-svg',
      shellCardId: 't4-shell-card',
      overlayId: 't4-code-overlay',
      logId: 't4-log',
      prefix: 't4',
      camWithOverlay: { px: -1.6, py: -2.0, pz: 100.0, tx: -1.6, ty: -2.0, tz: 0 },
      camNoOverlay: { px: -1.6, py: -0.5, pz: 95.0, tx: -1.6, ty: -0.5, tz: 0 }
    });
    if (!stage4) return;

    const T4_STEPS = [
      {
        id: 'T4_S0', chip: 'S0 建节点(未open)',
        title: 'S0: register_chrdev(199) + device_create("/dev/galcore") — 此时只有列1 dentry 与列2 inode',
        file: 'hal/os/linux/kernel/gc_hal_kernel_driver.c:1038,1076',
        func: 'viv_char_device_node_create()',
        lines: [
          [1038, 'result = register_chrdev(major, DEVICE_NAME, &driver_fops);'],
          [1076, 'device_create(gpu_class, NULL, MKDEV(major, dev_index), NULL, DEVICE_NAME);'],
          [2336, '/* fs/inode.c */ inode->i_rdev = MKDEV(199, 0); inode->i_fop = &def_chr_fops;']
        ],
        hl: [1038, 1076],
        note: '驱动装载注册 probes[199]=&driver_fops 并创建 /dev/galcore (199:0)，此时尚未创建打开句柄 struct file！',
        vfs: { stage: 'node_ready', rows: buildUnifyVfsRows('node_ready'), litDentry: true, litInode: true },
        cdev: { mode: 'shared199', lit: 'pillar0' },
        dispatch: { slots: 1, litIdx: -1 },
        pteLit: -1, wlLit: false,
        shell: {
          badge: 'S0: 静态199:0就绪',
          dev: ['+ /dev/galcore (199:0)'],
          sys: ['+ /sys/class/graphics_class/galcore/dev', '+ /sys/class/graphics_class/galcore/subsystem -> /sys/class/graphics_class'],
          proc: ['+ /proc/devices']
        }
      },
      {
        id: 'T4_S1', chip: 'S1 sys_open→def_chr_fops',
        title: 'S1: 用户 libGAL 调用 open("/dev/galcore") → do_dentry_open 继承 &def_chr_fops',
        file: 'hal/os/linux/user/gc_hal_user_os.c:1115 & fs/open.c',
        func: 'gcoOS_OpenDevice() -> chrdev_open()',
        lines: [
          [1115, '/* gc_hal_user_os.c */ Os->device = open("/dev/galcore", O_RDWR);'],
          [932, '/* fs/open.c */ filp->f_op = fops_get(inode->i_fop); /* &def_chr_fops */'],
          [385, '/* fs/char_dev.c: chrdev_open */ kobj = kobj_lookup(cdev_map, inode->i_rdev, &idx);']
        ],
        hl: [932, 385],
        note: 'libGAL 打开 /dev/galcore 时，VFS 用纯整数 199:0 查 cdev_map->probes[199] 匹配共享长条。',
        vfs: { stage: 'node_ready', rows: buildUnifyVfsRows('node_ready'), litInode: true },
        cdev: { mode: 'shared199', lit: 'pillar0' },
        dispatch: { slots: 2, litIdx: 0 },
        pteLit: -1, wlLit: false,
        shell: {
          badge: 'S1: 命中 probes[199]',
          dev: ['/dev/galcore (199:0)'],
          sys: ['/sys/class/graphics_class/galcore/dev'],
          proc: ['/proc/devices', '~ /proc/self/fd/3 -> /dev/galcore']
        }
      },
      {
        id: 'T4_S2', chip: 'S2 replace_fops换表',
        title: 'S2: replace_fops(filp, &driver_fops) → drv_open() 建 gcsHAL_PRIVATE_DATA',
        file: 'fs/char_dev.c & hal/os/linux/kernel/gc_hal_kernel_driver.c:565,919',
        func: 'drv_open() + driver_fops',
        lines: [
          [919, 'static const struct file_operations driver_fops = {'],
          [921, '    .open = drv_open, .release = drv_release,'],
          [923, '    .unlocked_ioctl = drv_ioctl, /* 注意: 无 .mmap 成员! */ };'],
          [565, 'static int drv_open(struct inode *inode, struct file *filp) { filp->private_data = data; }']
        ],
        hl: [923, 565],
        note: 'replace_fops 将 file#1->f_op 换为 &driver_fops 并调 drv_open 建 gcsHAL_PRIVATE_DATA，后续绕过 &def_chr_fops！',
        vfs: { stage: 'fops_swapped', rows: buildUnifyVfsRows('fops_swapped'), priv: 'tgid', fopsLabel: '&driver_fops', litFile: true },
        cdev: { mode: 'shared199', lit: 'pillar0' },
        dispatch: { slots: 3, litIdx: 0 },
        pteLit: -1, wlLit: false,
        shell: {
          badge: 'S2: 已换 &driver_fops', badgeCls: 'diff-add',
          dev: ['/dev/galcore (199:0)'],
          sys: ['/sys/class/graphics_class/galcore/dev', '/sys/module/galcore/refcnt'],
          proc: ['+ /proc/self/fd/3 -> /dev/galcore', '+ /proc/self/fdinfo/3']
        }
      },
      {
        id: 'T4_S3', chip: 'S3 解惑:为何无.mmap',
        title: 'S3 解惑: 为什么 driver_fops 没有 .mmap？因为统一改走 ioctl(30000) 内调 vm_mmap()！',
        file: 'hal/os/linux/kernel/gc_hal_kernel_driver.c:695,814,919 & gc_hal_kernel.c:3094',
        func: 'drv_ioctl(30000) -> gckDEVICE_Dispatch()',
        lines: [
          [695, 'static long drv_ioctl(struct file *filp, unsigned int ioctlCode, unsigned long arg) {'],
          [742, '    case IOCTL_GCHAL_INTERFACE: /* ioctlCode == 30000 */'],
          [814, '        status = gckDEVICE_Dispatch(gal_device->devices[dev_index], &iface);'],
          [3094, '    case gcvHAL_LOCK_VIDEO_MEMORY: /* 替代传统 mmap */'],
          [427, '        userLogical = vm_mmap(Allocator->anon_file, 0, bytes, ...); /* allocator_dma.c */']
        ],
        hl: [695, 814, 3094],
        note: '解惑核心！不提供 .mmap 是为了让所有 VA 映射经由 drv_ioctl(30000) → gckDEVICE_Dispatch 协同 5 分配器与 MMU 同步后再 vm_mmap！',
        vfs: { stage: 'fops_swapped', rows: buildUnifyVfsRows('fops_swapped'), priv: 'tgid', fopsLabel: '&driver_fops', litFile: true },
        cdev: { mode: 'shared199' },
        dispatch: { slots: 4, litIdx: 1 },
        pteLit: 0, wlLit: false,
        shell: {
          badge: 'S3: 无.mmap → ioctl(30000)', badgeCls: 'diff-mod',
          dev: ['/dev/galcore (199:0)'],
          sys: ['~ /sys/devices/platform/vip_npu/mmu', '/sys/kernel/debug/gc/vidmem'],
          proc: ['/proc/self/fd/3 -> /dev/galcore', '+ /proc/self/fd/4 -> anon_inode:[galcore]']
        }
      },
      {
        id: 'T4_S4', chip: 'S4 LOCK→STLB+vm_mmap',
        title: 'S4: LOCK_VIDEO_MEMORY → gckMMU_SetPage() 写 STLB bit[11:4] (40PA) + vm_mmap() 回传用户 VA',
        file: 'hal/kernel/gc_hal_kernel_mmu.c:203 & allocator_dma.c:427',
        func: '_SetPage() + vm_mmap()',
        lines: [
          [203, 'static gctUINT32 _SetPage(gctUINT32 PageAddress, gctUINT32 PageAddressExt, gctBOOL Writable) {'],
          [205, '    gctUINT32 entry = PageAddress        /* PA[31:12] */'],
          [207, '                      | (PageAddressExt << 4) /* PA[39:32] 塞入 STLB [11:4]! */'],
          [211, '                      | (1 << 0);             /* Present=1 */'],
          [427, 'userLogical = (gctPOINTER)vm_mmap(Allocator->anon_file, 0, bytes, PROT_READ|PROT_WRITE, MAP_SHARED, 0);']
        ],
        hl: [207, 427],
        note: '_SetPage 将 40PA 高 8 位塞入 STLB bit[11:4]，同时 allocator 调 vm_mmap 回传用户态指针。',
        vfs: { stage: 'fops_swapped', rows: buildUnifyVfsRows('fops_swapped'), priv: 'tgid', fopsLabel: '&driver_fops', litFile: true },
        cdev: { mode: 'shared199' },
        dispatch: { slots: 4, litIdx: 2 },
        pteLit: 1, wlLit: false,
        shell: {
          badge: 'S4: 40VA STLB + VMA', badgeCls: 'diff-add',
          dev: ['/dev/galcore (199:0)'],
          sys: ['~ /sys/kernel/debug/gc/vidmem', '~ /sys/devices/platform/vip_npu/mmu'],
          proc: ['/proc/self/fd/4 -> anon_inode:[galcore]', '+ /proc/self/maps']
        }
      },
      {
        id: 'T4_S5', chip: 'S5 COMMIT WAIT→LINK→IRQ',
        title: 'S5: gcvHAL_COMMIT → _CommitWaitLinkOnce() 覆写 WAIT→LINK → EVENT[id] → isrRoutine 唤醒',
        file: 'hal/kernel/gc_hal_kernel_command.c:2952,1964 & gc_hal_kernel_device.c:2291 & event.c:1719',
        func: '_CommitWaitLinkOnce() → isrRoutine() → wake_up()',
        lines: [
          [3028, 'status = _CommitWaitLinkOnce(Command, context, cmdLoc, delta, ...);'],
          [1613, '/* 在 user cmdbuf 尾追加 LINK 回新内核 WAIT-LINK；原子覆写旧 WAIT -> LINK */'],
          [2291, 'isrRoutine(int irq, void *ctxt) { gckHARDWARE_Interrupt(...); up(kernel->sema); }'],
          [1719, 'gckEVENT_Notify(): 取 EVENT[id] 唤醒 wait_event 等待线程']
        ],
        hl: [3028, 2291],
        note: 'COMMIT 覆写旧 WAIT 为 LINK 免重启 FE；HW 跑完触发 isrRoutine → up(sema) → wake_up 唤醒推理线程！',
        vfs: { stage: 'fops_swapped', rows: buildUnifyVfsRows('fops_swapped'), priv: 'tgid', fopsLabel: '&driver_fops', litFile: true },
        cdev: { mode: 'shared199' },
        dispatch: { slots: 4, litIdx: 3 },
        pteLit: 2, wlLit: true,
        shell: {
          badge: 'S5: 闭环唤醒!', badgeCls: 'diff-add',
          dev: ['/dev/galcore (199:0)'],
          sys: ['~ /sys/devices/platform/vip_npu/power/runtime_active_time'],
          proc: ['/proc/self/fd/3 -> /dev/galcore', '~ /proc/interrupts', '+ /proc/self/task/galcore_deamon']
        }
      }
    ];

    let curIdx = 0;
    let playTimer = null;

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      const b = document.getElementById('btn-t4-tl-play');
      if (b) { b.textContent = '▶ 播放闭环'; b.classList.remove('playing'); }
    }

    function renderStep(idx) {
      stage4.boot();
      stage4.clearStage();
      curIdx = Math.max(0, Math.min(T4_STEPS.length - 1, idx));
      const st = T4_STEPS[curIdx];
      const wg = stage4.getWorldGroup();

      // Zone 1: ChronoCallTree3D
      const treeSteps = T4_STEPS.map((s, i) => ({
        nodeId: `t4_tr_${i}`,
        lbl: s.chip,
        depth: i <= 1 ? 0 : (i <= 3 ? 1 : 2),
        isActive: i === curIdx,
        isDone: i < curIdx,
        col: i === curIdx ? 0xf59e0b : (i < curIdx ? 0x10b981 : 0x38bdf8),
        meta: { title: s.title, desc: s.func, loc: s.file },
        onClick: () => { stopPlay(); renderStep(i); }
      }));
      const treeRes = PREFABS.buildCanonicalChronoCallTree3D(wg, {
        trunkX: -29.0, steps: treeSteps,
        arcs: [
          { from: 0, to: 1, kind: 'dispatch', isLit: curIdx <= 1 },
          { from: 1, to: 2, kind: 'direct',   isLit: curIdx === 1 || curIdx === 2 },
          { from: 3, to: 4, kind: 'dispatch', isLit: curIdx === 3 || curIdx === 4 },
          { from: 3, to: 5, kind: 'dispatch', isLit: curIdx === 3 || curIdx === 5 }
        ],
        headerLabel: 'open→vm_mmap→WLFE\n(AST 因果分流)'
      }, stage4.addLabel);

      // Zone 2 Upper: VfsTripleMatrix3D
      const vfsRes = PREFABS.buildMatureVfsTripleMatrix3D(wg, {
        cx: -7.2, cy: 5.4, scale: 1.0, state: st.vfs
      }, stage4.addLabel);

      // Zone 2 Lower: 40VA STLB Bit-Fields & WAIT->LINK Ring Hardware Box
      const stlbBack = PREFABS.makeEdgesBox(13.4, 8.6, 0.28, 0x091326, st.wlLit ? 0xfde047 : 0x38bdf8, 0.92, 0.36);
      stlbBack.position.set(-7.2, -8.3, -0.42);
      wg.add(stlbBack);
      const stlbHdr = PREFABS.makeEdgesBox(12.0, 0.24, 0.28, 0x0284c7, 0x7dd3fc, 0.96, 0.45);
      stlbHdr.position.set(-7.2, -3.55, 0);
      wg.add(stlbHdr);
      stage4.addLabel(stlbHdr, '40VA STLB bit[11:4] & WAIT→LINK', 't4-layer-tag t3-wide-tag', null, {
        nodeId: 't4_stlb_hdr', dy: -2, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' }
      });

      const bitSlices = [
        { x: -10.5, y: -6.2, col: 0x0284c7, lbl: '[31:12] PA_lo\n页帧低20位', act: st.pteLit >= 0 },
        { x: -3.9,  y: -6.2, col: 0xf59e0b, lbl: '[11:4] PA_hi★\n扩展高8位(40PA)', act: st.pteLit >= 1 },
        { x: -10.5, y: -10.2, col: 0x10b981, lbl: '[2:0] W|Exc|P\n读写与在位标', act: st.pteLit >= 1 },
        { x: -3.9,  y: -10.2, col: st.wlLit ? 0xfbbf24 : 0x334155, lbl: st.wlLit ? 'WAIT→LINK ★\n原子覆写跳转!' : 'FE WAIT-LINK\n空闲等待环', act: st.wlLit }
      ];
      let stlbAnchor = stlbBack;
      bitSlices.forEach((bs, bi) => {
        const bm = PREFABS.makeEdgesBox(4.8, 1.35, 0.68, bs.act ? bs.col : 0x1e293b, bs.act ? 0xfde047 : 0x475569, bs.act ? 0.96 : 0.55, bs.act ? 0.65 : 0.18);
        bm.position.set(bs.x, bs.y, 0);
        wg.add(bm);
        if (bi === 1) stlbAnchor = bm;
        stage4.addLabel(bm, bs.lbl, 't4-cell t3-wide-cell ' + (bs.act ? 'active-field' : 'dim-field'), {
          title: bs.lbl.replace('\n', ' · '), desc: 'gc_hal_kernel_mmu.c:203 _SetPage() 精确位域 + gc_hal_kernel_command.c:1964 WAIT→LINK 跳转覆写。', loc: 'gc_hal_kernel_mmu.c:203 · command.c:1964'
        }, { nodeId: `t4_bit_${bi}`, dy: 3, anchorCfg: { ax: 0, ay: -0.68, az: 0, attach: 'top' } });
      });

      // Zone 3 Upper & Lower: CdevMap M199 + gckDEVICE_Dispatch (x = +5.2, clear right of VFS fileBracket!)
      const cdevRes = PREFABS.buildMatureCdevMapRack3D(wg, {
        cx: 5.2, cy: 5.4, scale: 1.0, state: st.cdev
      }, stage4.addLabel);
      const dspRes = PREFABS.buildGckDeviceDispatchRack3D(wg, {
        cx: 5.2, cy: -8.3, scale: 1.0, state: st.dispatch
      }, stage4.addLabel);

      if (curIdx >= 1 && vfsRes && cdevRes) {
        stage4.addBridgePipe(vfsRes.inodeAnchorMesh, cdevRes.probeAnchorMesh, 0xfbbf24, 0.055, -1.6);
      }
      if (curIdx >= 2 && vfsRes && dspRes) {
        stage4.addBridgePipe(vfsRes.fileAnchorMesh, dspRes.activeSlotMesh, 0xa855f7, 0.05, -1.6);
      }
      if (curIdx >= 4 && dspRes && stlbAnchor) {
        stage4.addBridgePipe(dspRes.activeSlotMesh, stlbAnchor, 0x22c55e, 0.055, -1.6);
      }
      if (treeRes && treeRes.leafMeshes[curIdx]) {
        stage4.addBridgePipe(treeRes.leafMeshes[curIdx], curIdx >= 4 ? stlbAnchor : vfsRes.dentryAnchorMesh, 0xfde047, 0.06, -2.0);
      }

      const prevSt = curIdx > 0 ? T4_STEPS[curIdx - 1] : null;
      stage4.addShellSlab(st.shell, prevSt ? prevSt.shell : null);

      const cap = document.getElementById('t4-caption');
      if (cap) cap.textContent = st.title;
      const chips = document.getElementById('t4-tl-chips');
      if (chips) {
        chips.innerHTML = T4_STEPS.map((s, i) =>
          `<span class="seq-chip ${i === curIdx ? 'active' : (i < curIdx ? 'done' : '')}" data-t4s="${i}">${escHtml(s.chip)}</span>`
        ).join('');
        chips.querySelectorAll('[data-t4s]').forEach(el => {
          el.onclick = () => { stopPlay(); renderStep(parseInt(el.dataset.t4s, 10)); };
        });
      }

      renderTabCodeOverlay(
        { ov: 't4-code-overlay', path: 't4-code-path', func: 't4-code-func', lines: 't4-code-lines', note: 't4-code-note' },
        st, 0, () => {}, stage4.syncCameraForOverlay
      );
      inspectMeta({
        title: st.title, pills: [['blue', st.id], ['amber', st.chip]],
        desc: st.func, kv: { '源码': st.file }, loc: st.file
      }, null);
    }

    document.getElementById('btn-t4-tl-prev')?.addEventListener('click', () => { stopPlay(); renderStep(curIdx - 1); });
    document.getElementById('btn-t4-tl-next')?.addEventListener('click', () => { stopPlay(); renderStep(curIdx + 1); });
    document.getElementById('btn-t4-code-close')?.addEventListener('click', () => {
      const ov = document.getElementById('t4-code-overlay');
      if (ov) ov.style.display = 'none';
      stage4.syncCameraForOverlay();
    });
    document.getElementById('btn-t4-reset-cam')?.addEventListener('click', () => stage4.syncCameraForOverlay());
    document.getElementById('btn-t4-tl-play')?.addEventListener('click', () => {
      const b = document.getElementById('btn-t4-tl-play');
      if (playTimer) { stopPlay(); return; }
      renderStep(0);
      b.textContent = '⏸ 暂停'; b.classList.add('playing');
      playTimer = setInterval(() => {
        if (curIdx + 1 >= T4_STEPS.length) { stopPlay(); return; }
        renderStep(curIdx + 1);
      }, 1700);
    });
    document.querySelectorAll('[data-t4tl]').forEach(b => b.addEventListener('click', () => { stopPlay(); renderStep(parseInt(b.dataset.t4tl, 10)); }));

    window._initTab4IfNeeded = () => { if (!stage4._inited) { stage4._inited = true; renderStep(0); stage4.log('Tab 4 就绪：open → replace_fops → drv_ioctl(vm_mmap) → STLB → WAIT→LINK'); } };
    window._t4SyncSize = stage4.syncSize;
    window._t4TickFrame = stage4.tickFrame;
    window._auditTab4Layout = () => stage4.auditLayout('t4-seq-banner');
  })();
})();
