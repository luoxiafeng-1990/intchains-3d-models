// =====================================================================
// TAB 6: DEDICATED MAKEFILE x KCONFIG COMPILED .O VS UNCOMPILED GRAY TREE
// Renders interactive 3D collapsible directory tree (left) wired via
// TubeGeometry link bundles to built-in.a / vmlinux / .ko / .so collectors
// (right), contrasting compiled .c->.o alongside gray uncompiled files.
// =====================================================================
(function () {
  const DATA = window.MAKEFILE_BUILD_TREE_DATA || { profile: {}, collectors: [], dirs: [] };
  const bridge = window.DMA_HEAP_3D_BRIDGE || {};
  const escHtml = bridge.escHtml || (s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const inspectMeta = bridge.inspectMeta || (() => {});
  const isObjVisible = bridge.isObjVisible || (() => true);

  const t6Host = document.getElementById('t6-canvas-host');
  const t6Layer = document.getElementById('t6-label-layer');
  const t6Svg = document.getElementById('t6-leader-svg');
  if (!t6Host || !t6Layer) return;

  let t6Booted = false;
  let t6Scene = null, t6Camera = null, t6Renderer = null, t6Controls = null;
  let t6Group = null;
  let t6RefCamZ = 60.0;
  let t6Labels = [];
  function installZoomToCursor(cam, ctl, dom) {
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
      const newDist = Math.max(ctl.minDistance || 6, Math.min(ctl.maxDistance || 400, dist * k));
      const s = newDist / Math.max(1e-6, dist);
      const off = cam.position.clone().sub(ctl.target);
      ctl.target.copy(hit).add(ctl.target.clone().sub(hit).multiplyScalar(s));
      cam.position.copy(ctl.target).add(off.multiplyScalar(s));
      ctl.update();
    }, { passive: false });
  }
  let t6Interactables = [];
  let t6Expanded = {};
  let t6Filter = 'all'; // 'all' | 'compiled' | 'gray'
  let t6ProvFilter = 'all'; // 'all' | 'upstream' | 'modified' | 'added'
  let t6SelectedId = null;
  const PROV_META = {
    upstream: { label: '原生', full: 'Linux 原生 (0 修改)', color: 0x10b981, cls: 't6-prov-upstream', pill: 'green' },
    modified: { label: '公司改', full: '公司团队修改 (原文件有改动)', color: 0xf59e0b, cls: 't6-prov-modified', pill: 'amber' },
    added:    { label: '公司新增', full: '公司团队完全新增', color: 0xf43f5e, cls: 't6-prov-added', pill: 'purple' }
  };
  const t6Raycaster = new THREE.Raycaster();
  const t6Mouse = new THREE.Vector2();

  function resetDefaultExpansion() {
    t6Expanded = {};
    (DATA.dirs || []).forEach(d => { t6Expanded[d.id] = !!d.defaultExpanded; });
  }
  resetDefaultExpansion();

  function addT6Log(msg) {
    const box = document.getElementById('t6-log');
    if (!box) return;
    const div = document.createElement('div');
    div.className = 'log-line';
    div.textContent = `[${new Date().toTimeString().slice(0, 8)}] ${msg}`;
    box.prepend(div);
  }

  function clearT6Scene() {
    if (bridge.tooltipEl) bridge.tooltipEl.style.display = 'none';
    if (t6Group) {
      while (t6Group.children.length > 0) t6Group.remove(t6Group.children[0]);
    }
    t6Labels = [];
    t6Interactables = [];
    t6Layer.innerHTML = '';
    if (t6Svg) t6Svg.innerHTML = '';
  }

  function addT6Label(mesh, text, cls, meta, onClick, dx = 0, dy = 0, anchorCfg = null) {
    const el = document.createElement('div');
    el.className = 'label-3d ' + (cls || '');
    el.textContent = text;
    el.style.cursor = 'pointer';
    el.style.pointerEvents = 'auto';
    el.addEventListener('pointerenter', e => {
      const tt = bridge.tooltipEl;
      if (!tt || !meta) return;
      const kvHtml = meta.kv
        ? `<div class="tt-kv">${Object.entries(meta.kv).map(([k, v]) => `<div class="tt-kv-row"><span class="tt-k">${escHtml(k)}</span><span class="tt-v">${escHtml(String(v))}</span></div>`).join('')}</div>`
        : '';
      tt.innerHTML = `<div class="tt-hint">🧱 Tab 6 Makefile 编译与 .o 链接树 · ${meta.isDir ? '单击折叠/展开目录' : '单击查看 Makefile & Kconfig 详情'}</div>` +
        `<div class="tt-title">${escHtml(meta.title)}</div><div class="tt-desc">${escHtml(meta.desc)}</div>${kvHtml}` +
        (meta.loc ? `<div class="tt-loc">📁 ${escHtml(meta.loc)}</div>` : '');
      tt.style.display = 'block';
      const rect = tt.getBoundingClientRect();
      tt.style.left = Math.max(8, Math.min(e.clientX + 16, window.innerWidth - rect.width - 12)) + 'px';
      tt.style.top = Math.max(8, Math.min(e.clientY + 14, window.innerHeight - rect.height - 12)) + 'px';
    });
    el.addEventListener('pointerleave', () => { if (bridge.tooltipEl) bridge.tooltipEl.style.display = 'none'; });
    el.addEventListener('click', ev => {
      ev.stopPropagation();
      if (onClick) onClick();
      if (meta) inspectMeta(meta, el);
    });
    t6Layer.appendChild(el);

    let lineEl = null, dotEl = null;
    if (t6Svg) {
      const ns = 'http://www.w3.org/2000/svg';
      lineEl = document.createElementNS(ns, 'line');
      lineEl.setAttribute('stroke', meta && meta.compiled === false ? 'rgba(100,116,139,0.5)' : 'rgba(56,189,248,0.68)');
      lineEl.setAttribute('stroke-width', '1.25');
      dotEl = document.createElementNS(ns, 'circle');
      dotEl.setAttribute('r', '2.7');
      dotEl.setAttribute('fill', meta && meta.isDir ? '#fbbf24' : (meta && meta.compiled === false ? '#64748b' : '#10b981'));
      t6Svg.appendChild(lineEl);
      t6Svg.appendChild(dotEl);
    }

    const cfg = Object.assign({ ax: 0, ay: 0, az: 0, attach: (cls || '').includes('t6-row') ? 'left' : 'bottom' }, anchorCfg || {});
    const rec = { mesh, el, dx, dy, meta, lineEl, dotEl, anchorCfg: cfg };
    t6Labels.push(rec);
    return rec;
  }

  function frameT6Camera(rowCount) {
    if (!t6Camera || !t6Controls) return;
    const zDist = Math.max(60.0, 20 + rowCount * 1.18);
    t6RefCamZ = zDist;
    t6Camera.position.set(0.0, 1.8, zDist);
    t6Controls.target.set(0.0, 1.4, 0.0);
    t6Controls.update();
  }

  function computeStats() {
    let totalFiles = 0, compiled = 0, uncompiled = 0;
    let provUpstream = 0, provModified = 0, provAdded = 0;
    (DATA.dirs || []).forEach(d => {
      d.files.forEach(f => {
        const w = f.cnt || 1;
        totalFiles += w;
        if (f.compiled) compiled += w; else uncompiled += w;
        const p = f.prov || 'upstream';
        if (p === 'added') provAdded += w;
        else if (p === 'modified') provModified += w;
        else provUpstream += w;
      });
    });
    return { dirCount: (DATA.dirs || []).length, totalFiles, compiled, uncompiled, provUpstream, provModified, provAdded };
  }

  function renderT6SidebarAndBanner() {
    const stats = computeStats();
    const sBox = document.getElementById('t6-stats-box');
    if (sBox) {
      sBox.innerHTML =
        `<div><b>配置</b>: <span style="color:#7dd3fc;">${escHtml(DATA.profile.product || '')}</span></div>` +
        `<div><b>编译</b>: <span style="color:#34d399;">${stats.compiled} 编→.o</span> / <span style="color:#94a3b8;">${stats.uncompiled} 灰跳过</span> (${stats.dirCount} 目录)</div>` +
        `<div><b>来源</b>: <span style="color:#34d399;">🐧原生 ${stats.provUpstream}</span> · <span style="color:#fbbf24;">🛠公司改 ${stats.provModified}</span> · <span style="color:#fb7185;">✨公司新增 ${stats.provAdded}</span></div>` +
        `<div style="color:#94a3b8;font-size:9.2px;margin-top:2px;">基线: ${escHtml(DATA.profile.gitBase || '')}</div>`;
    }

    const sbTree = document.getElementById('t6-sidebar-tree');
    if (sbTree) {
      sbTree.innerHTML = (DATA.dirs || []).map(d => {
        const exp = !!t6Expanded[d.id];
        const compCnt = d.files.filter(f => f.compiled).reduce((a, f) => a + (f.cnt || 1), 0);
        const grayCnt = d.files.filter(f => !f.compiled).reduce((a, f) => a + (f.cnt || 1), 0);
        const modCnt = d.files.filter(f => f.prov === 'modified').reduce((a, f) => a + (f.cnt || 1), 0);
        const addCnt = d.files.filter(f => f.prov === 'added').reduce((a, f) => a + (f.cnt || 1), 0);
        const provTag = (addCnt || modCnt)
          ? ` <span style="color:#fb7185;">+${addCnt}</span><span style="color:#fbbf24;">~${modCnt}</span>`
          : ` <span style="color:#34d399;">原生</span>`;
        return `<div class="t6-dir-sb-row" data-t6sdir="${escHtml(d.id)}">
          <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><b style="color:#fbbf24;">${exp ? '▼' : '▶'}</b> ${escHtml(d.name.replace(/^linux\//, ''))}</span>
          <span style="white-space:nowrap;flex-shrink:0;"><span style="color:#34d399;">${compCnt}编</span>/<span style="color:#94a3b8;">${grayCnt}灰</span>${provTag}</span>
        </div>`;
      }).join('');
      sbTree.querySelectorAll('[data-t6sdir]').forEach(el => {
        el.onclick = () => toggleT6Dir(el.dataset.t6sdir);
      });
    }

    const chipsBox = document.getElementById('t6-dir-chips');
    if (chipsBox) {
      chipsBox.innerHTML = `<span style="color:#94a3b8;font-weight:700;">点击目录折叠/展开:</span> ` +
        (DATA.dirs || []).map(d => {
          const exp = !!t6Expanded[d.id];
          const shortDir = d.name.replace(/^linux\//, '').replace(/\/$/, '');
          return `<span class="seq-chip ${exp ? 'done' : ''}" data-t6chip="${escHtml(d.id)}" style="border-color:${exp ? '#fbbf24' : '#475569'};color:${exp ? '#fef08a' : '#94a3b8'};">${exp ? '▼' : '▶'} ${escHtml(shortDir)}</span>`;
        }).join('');
      chipsBox.querySelectorAll('[data-t6chip]').forEach(el => {
        el.onclick = () => toggleT6Dir(el.dataset.t6chip);
      });
    }

    document.querySelectorAll('[data-t6filter]').forEach(b => {
      b.classList.toggle('active', b.dataset.t6filter === t6Filter);
    });
    document.querySelectorAll('[data-t6prov]').forEach(b => {
      b.classList.toggle('active', b.dataset.t6prov === t6ProvFilter);
    });
  }

  function toggleT6Dir(dirId) {
    t6Expanded[dirId] = !t6Expanded[dirId];
    const dir = (DATA.dirs || []).find(d => d.id === dirId);
    addT6Log(`${t6Expanded[dirId] ? '展开' : '折叠'}目录 ${dir ? dir.name : dirId}`);
    rebuildT6Scene(true);
    if (dir) {
      inspectMeta({
        title: `${dir.name} (${t6Expanded[dir.id] ? '已展开' : '已折叠'})`,
        pills: [['amber', '目录节点'], ['blue', dir.makefile]],
        desc: dir.desc,
        kv: {
          '触发开关': dir.trigger,
          '归属目标': dir.collector,
          '已编译文件': `${dir.files.filter(f => f.compiled).length} 项`,
          '未编译(灰)': `${dir.files.filter(f => !f.compiled).length} 项`
        },
        loc: dir.makefile,
        code: `/* 再次单击此目录可${t6Expanded[dir.id] ? '折叠收起' : '展开显示全部编译与未编译文件'} */\n// ${dir.trigger}`
      }, null);
    }
  }

  function rebuildT6Scene(reframe = true) {
    if (!t6Booted) return;
    clearT6Scene();

    // 1. Build linear list of visible tree rows to determine uniform spacing
    const rows = [];
    (DATA.dirs || []).forEach(dir => {
      const exp = !!t6Expanded[dir.id];
      const files = dir.files.filter(f => {
        const passComp = t6Filter === 'all' || (t6Filter === 'compiled' ? f.compiled : !f.compiled);
        const fp = f.prov || 'upstream';
        const passProv = t6ProvFilter === 'all' || fp === t6ProvFilter;
        return passComp && passProv;
      });
      const modCnt = dir.files.filter(f => f.prov === 'modified').reduce((a, f) => a + (f.cnt || 1), 0);
      const addCnt = dir.files.filter(f => f.prov === 'added').reduce((a, f) => a + (f.cnt || 1), 0);
      rows.push({
        type: 'dir', dir, exp, modCnt, addCnt,
        compCnt: dir.files.filter(f => f.compiled).reduce((a, f) => a + (f.cnt || 1), 0),
        grayCnt: dir.files.filter(f => !f.compiled).reduce((a, f) => a + (f.cnt || 1), 0)
      });
      if (exp) {
        files.forEach((f, idx) => rows.push({ type: 'file', dir, file: f, isLast: idx === files.length - 1 }));
      }
    });

    const nRows = Math.max(1, rows.length);
    const rowStep = nRows > 28 ? 0.88 : 1.04;
    const treeMidY = -1.6;
    const treeTopY = treeMidY + ((nRows - 1) * rowStep) * 0.5;
    const treeX = -20.5;

    // 2. Vertical wooden trunk spine (familiar tree CLI metaphor)
    const trunkH = Math.max(4, (nRows - 1) * rowStep + 1.4);
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.16, trunkH, 10),
      new THREE.MeshStandardMaterial({ color: 0x6b472f, emissive: 0x451a03, emissiveIntensity: 0.25 })
    );
    trunk.position.set(treeX, treeMidY, 0);
    t6Group.add(trunk);

    // 3. Build Right Link Target Collector Chambers (well right of 248px tree labels!)
    const colAnchor = {};
    const topColId = DATA.topCollectorId || 'vmlinux';
    const leftCollectors = (DATA.collectors || []).filter(c => c.id !== topColId);
    const colStartY = 8.4;
    const colStep = 4.1;
    const colX = 9.0;

    leftCollectors.forEach((c, ci) => {
      const cy = colStartY - ci * colStep;
      const wBox = 3.1, hBox = 1.12, dBox = 0.72;
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(wBox, hBox, dBox),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: c.color, emissiveIntensity: 0.34, roughness: 0.35 })
      );
      box.add(new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: c.color })));
      box.position.set(colX, cy, 0);
      t6Group.add(box);
      const cMeta = {
        title: c.title,
        pills: [['green', c.badge], ['blue', c.parent ? `归并入 ${c.parent}` : '独立产物']],
        desc: c.desc,
        kv: { '编译产物': c.title, '链接归宿': c.parent || '独立输出 (.ko / .so)', 'Makefile': c.loc },
        loc: c.loc,
        code: `// ${c.loc}\n// ${c.title}`
      };
      box.userData._t6Meta = cMeta;
      t6Interactables.push(box);
      addT6Label(box, c.shortTitle || `${c.title}\n[${c.badge}]`, 't6-collector', cMeta, null, 0, -2, { ax: 0, ay: hBox * 0.5, az: 0, attach: 'bottom' });
      colAnchor[c.id] = new THREE.Vector3(colX, cy, 0);
    });

    // Top final target on far right (vmlinux or release_install)
    const vmDef = (DATA.collectors || []).find(c => c.id === topColId);
    if (vmDef) {
      const topX = 18.2, topY = -1.2;
      const vmBox = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 4.2, 1.0),
        new THREE.MeshStandardMaterial({ color: 0x1e1b4b, emissive: vmDef.color, emissiveIntensity: 0.42, roughness: 0.25 })
      );
      vmBox.add(new THREE.LineSegments(new THREE.EdgesGeometry(vmBox.geometry), new THREE.LineBasicMaterial({ color: 0xfbbf24 })));
      vmBox.position.set(topX, topY, 0);
      t6Group.add(vmBox);
      const vmMeta = {
        title: vmDef.title,
        pills: [['amber', vmDef.topPill || '最终内核镜像'], ['green', vmDef.topSubPill || 'ar + link-vmlinux']],
        desc: vmDef.desc,
        kv: { 'Kbuild 汇总': vmDef.kvSummary || './built-in.a → vmlinux.a → vmlinux.o → vmlinux', 'Makefile': vmDef.loc },
        loc: vmDef.loc,
        code: vmDef.code || `vmlinux.a: $(KBUILD_VMLINUX_OBJS)\nvmlinux: vmlinux.o $(KBUILD_LDS) modpost`
      };
      vmBox.userData._t6Meta = vmMeta;
      t6Interactables.push(vmBox);
      addT6Label(vmBox, vmDef.shortTitle || `vmlinux\n(built-in.a→zImage)`, 't6-collector vmlinux-col', vmMeta, null, 0, 0, { ax: -1.6, ay: 0, az: 0, attach: 'bottom' });
      colAnchor[topColId] = new THREE.Vector3(topX - 1.6, topY, 0);

      // Archive merge tubes -> top target
      leftCollectors.forEach(c => {
        if (!c.parent || !colAnchor[c.parent]) return;
        const pFrom = colAnchor[c.id].clone().add(new THREE.Vector3(1.6, 0, 0));
        const pTo = c.parent === topColId ? colAnchor[topColId] : colAnchor[c.parent].clone().add(new THREE.Vector3(0, -0.58, 0));
        const pMid = new THREE.Vector3((pFrom.x + pTo.x) * 0.5, (pFrom.y + pTo.y) * 0.5, 0.8);
        const tube = new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3([pFrom, pMid, pTo]), 16, 0.055, 7, false),
          new THREE.MeshStandardMaterial({ color: c.color, emissive: c.color, emissiveIntensity: 0.72, transparent: true, opacity: 0.88 })
        );
        t6Group.add(tube);
      });
    }

    // 4. Populate tree rows + tubes from compiled files -> collector
    const dirFileAnchors = {};
    rows.forEach((r, idx) => {
      const y = treeTopY - idx * rowStep;
      if (r.type === 'dir') {
        const d = r.dir;
        const rung = new THREE.Mesh(
          new THREE.CylinderGeometry(0.04, 0.04, 1.0, 8),
          new THREE.MeshStandardMaterial({ color: 0x7c583a })
        );
        rung.rotation.z = Math.PI * 0.5;
        rung.position.set(treeX + 0.5, y, 0);
        t6Group.add(rung);

        const dMesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.92, 0.52, 0.58),
          new THREE.MeshStandardMaterial({ color: r.exp ? 0xf59e0b : 0xb45309, emissive: 0xd97706, emissiveIntensity: r.exp ? 0.55 : 0.3, roughness: 0.3 })
        );
        dMesh.position.set(treeX + 1.15, y, 0);
        t6Group.add(dMesh);

        const dMeta = {
          isDir: true,
          title: d.name,
          pills: [['amber', r.exp ? '已展开 (单击折叠)' : '已折叠 (单击展开)'], ['green', `${r.compCnt} 编 / ${r.grayCnt} 灰`]],
          desc: d.desc,
          kv: { 'Makefile': d.makefile, '准入条件': d.trigger, '链接去向': d.collector },
          loc: d.makefile,
          code: `// ${d.trigger}`
        };
        dMesh.userData._t6Meta = dMeta;
        dMesh.userData._t6DirId = d.id;
        t6Interactables.push(dMesh);

        const shortDir = d.name.replace(/^linux\//, '');
        const provSummary = (r.addCnt || r.modCnt) ? ` · 新${r.addCnt}/改${r.modCnt}` : ' · 全原生';
        const lbl = `${r.exp ? '▼' : '▶'} ${shortDir} [${r.compCnt}编·${r.grayCnt}灰${provSummary}]`;
        addT6Label(dMesh, lbl, 't6-row t6-dir', dMeta, () => toggleT6Dir(d.id), 4, 0, { ax: 0.46, ay: 0, az: 0, attach: 'left' });

        // When collapsed & not filtering strictly to gray, show dashed/thin conduit to collector
        if (!r.exp && t6Filter !== 'gray' && colAnchor[d.collector]) {
          const p0 = new THREE.Vector3(treeX + 1.6, y, 0);
          const p2 = colAnchor[d.collector].clone().add(new THREE.Vector3(-1.6, 0, 0));
          const p1 = new THREE.Vector3((p0.x + p2.x) * 0.5, (p0.y + p2.y) * 0.5, 0.65);
          t6Group.add(new THREE.Mesh(
            new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p0, p1, p2]), 18, 0.036, 6, false),
            new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.45, transparent: true, opacity: 0.55 })
          ));
        }
        dirFileAnchors[d.id] = { x: treeX + 1.15, y };
      } else {
        const f = r.file;
        const d = r.dir;
        const fx = treeX + 2.15;
        const pAnchor = dirFileAnchors[d.id];
        if (pAnchor) {
          const vStem = new THREE.Mesh(
            new THREE.CylinderGeometry(0.025, 0.025, rowStep, 6),
            new THREE.MeshStandardMaterial({ color: f.compiled ? 0x8b5a2b : 0x475569 })
          );
          vStem.position.set(treeX + 1.15, y + rowStep * 0.5, 0);
          t6Group.add(vStem);
        }
        const hTwig = new THREE.Mesh(
          new THREE.CylinderGeometry(0.028, 0.028, 0.85, 6),
          new THREE.MeshStandardMaterial({ color: f.compiled ? 0x8b5a2b : 0x475569 })
        );
        hTwig.rotation.z = Math.PI * 0.5;
        hTwig.position.set(treeX + 1.58, y, 0);
        t6Group.add(hTwig);

        const provKey = f.prov || 'upstream';
        const pm = PROV_META[provKey] || PROV_META.upstream;
        let fCol = 0x475569, fCls = 't6-gray';
        if (f.compiled) {
          // Color 3D bar & label strictly by real Git Provenance so user spots upstream vs modified vs added at 1 glance!
          fCol = pm.color;
          fCls = pm.cls;
        }
        const fGeom = new THREE.BoxGeometry(f.compiled ? (provKey === 'added' ? 0.96 : provKey === 'modified' ? 0.86 : 0.76) : 0.72, f.compiled ? 0.36 : 0.28, f.compiled ? 0.46 : 0.34);
        const fMat = f.compiled
          ? new THREE.MeshStandardMaterial({ color: fCol, emissive: fCol, emissiveIntensity: provKey === 'added' ? 0.62 : 0.45, roughness: 0.26 })
          : new THREE.MeshStandardMaterial({ color: 0x334155, emissive: 0x1e293b, emissiveIntensity: 0.14, transparent: true, opacity: 0.38, roughness: 0.48 });
        const fMesh = new THREE.Mesh(fGeom, fMat);
        if (!f.compiled) {
          fMesh.add(new THREE.LineSegments(
            new THREE.EdgesGeometry(fGeom),
            new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.78 })
          ));
        }
        fMesh.position.set(fx, y, 0);
        t6Group.add(fMesh);

        const fMeta = {
          compiled: f.compiled,
          prov: provKey,
          title: f.compiled ? `${f.name} → ${f.obj}` : `${f.name} (未编译 · 灰显对比)`,
          pills: [
            [pm.pill, pm.full],
            [f.compiled ? 'green' : 'purple', f.compiled ? '已编译并链接' : '未编译跳过'],
            ['blue', f.mkLine]
          ],
          desc: f.note,
          kv: {
            'Git 代码来源': pm.full,
            'Git Diff 实证': f.gitDiff || '0 修改',
            '所属目录': d.name,
            'Makefile 规则': `${f.mkLine} (${f.cfg})`,
            'defconfig/Kconfig': f.defLine,
            '最终链接产物': f.compiled ? `${f.obj} → ${f.collector}` : '无 (.o 未生成)'
          },
          loc: `${d.name}${f.name} (${f.mkLine})`,
          code: f.compiled
            ? `// [${pm.full}] ${f.gitDiff || ''}\n// ${f.mkLine}: ${f.cfg}\n// 编译输出: ${f.obj} -> 链接进 ${f.collector}`
            : `// [${pm.full}] ${f.gitDiff || ''}\n// ${f.mkLine}: ${f.cfg}\n// 当前 defconfig 未开启此开关，不生成 .o，不参与链接`
        };
        fMesh.userData._t6Meta = fMeta;
        t6Interactables.push(fMesh);

        const prefix = r.isLast ? '└── ' : '├── ';
        const dispSrc = f.short || f.name;
        const dispObj = f.shortObj || f.obj;
        const lbl = f.compiled
          ? `${prefix}[${pm.label}] ${dispSrc} → ${dispObj}`
          : `${prefix}[未编·${pm.label}] ${dispSrc}`;
        addT6Label(fMesh, lbl, `t6-row ${fCls}`, fMeta, () => {
          t6SelectedId = f.name;
          addT6Log(`${f.compiled ? '✅' : '🩶'} [${pm.label}] ${f.name}: ${f.gitDiff || f.cfg}`);
        }, 4, 0, { ax: 0.42, ay: 0, az: 0, attach: 'left' });

        // Link tube from compiled .o -> owning built-in.a / .ko / .so collector (NEVER for uncompiled gray!)
        if (f.compiled && f.collector && colAnchor[f.collector]) {
          const p0 = new THREE.Vector3(fx + 0.4, y, 0);
          const p2 = colAnchor[f.collector].clone().add(new THREE.Vector3(-1.6, 0, 0));
          const p1 = new THREE.Vector3((p0.x + p2.x) * 0.5, (p0.y + p2.y) * 0.5, 0.55);
          t6Group.add(new THREE.Mesh(
            new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p0, p1, p2]), 18, 0.032, 6, false),
            new THREE.MeshStandardMaterial({ color: fCol, emissive: fCol, emissiveIntensity: 0.52, transparent: true, opacity: 0.72 })
          ));
        }
      }
    });

    renderT6SidebarAndBanner();
    if (reframe) frameT6Camera(nRows);
  }

  function initTab6IfNeeded() {
    if (t6Booted) return;
    t6Booted = true;
    t6Scene = new THREE.Scene();
    t6Scene.background = new THREE.Color(0x050a14);
    t6Scene.fog = new THREE.FogExp2(0x050a14, 0.0012);

    const w = Math.max(1, t6Host.clientWidth), h = Math.max(1, t6Host.clientHeight);
    t6Camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 240);
    t6Camera.position.set(0, 3.4, 56.0);

    t6Renderer = new THREE.WebGLRenderer({ antialias: true });
    t6Renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    t6Renderer.setSize(w, h);
    t6Host.appendChild(t6Renderer.domElement);

    t6Controls = new THREE.OrbitControls(t6Camera, t6Renderer.domElement);
    t6Controls.enableDamping = true;
    t6Controls.dampingFactor = 0.06;
    installZoomToCursor(t6Camera, t6Controls, t6Renderer.domElement);
    t6Layer.addEventListener('wheel', e => {
      if (!t6Renderer || !t6Renderer.domElement) return;
      e.preventDefault();
      e.stopPropagation();
      t6Renderer.domElement.dispatchEvent(new WheelEvent('wheel', {
        deltaX: e.deltaX, deltaY: e.deltaY, deltaZ: e.deltaZ, deltaMode: e.deltaMode,
        clientX: e.clientX, clientY: e.clientY, ctrlKey: e.ctrlKey, shiftKey: e.shiftKey,
        altKey: e.altKey, metaKey: e.metaKey, bubbles: true, cancelable: true
      }));
    }, { passive: false });

    t6Scene.add(new THREE.AmbientLight(0xf1f5f9, 1.15));
    const dl = new THREE.DirectionalLight(0xffffff, 1.25);
    dl.position.set(14, 24, 22);
    t6Scene.add(dl);
    const t6Grid = new THREE.GridHelper(76, 38, 0x1e3a5f, 0x0f172a);
    t6Grid.position.set(0, -14.5, 0);
    t6Scene.add(t6Grid);

    t6Group = new THREE.Group();
    t6Scene.add(t6Group);

    t6Host.addEventListener('pointermove', e => {
      if (!t6Booted || !t6Interactables.length) return;
      const r = t6Host.getBoundingClientRect();
      t6Mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      t6Mouse.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      t6Raycaster.setFromCamera(t6Mouse, t6Camera);
      const hits = t6Raycaster.intersectObjects(t6Interactables, false);
      const tt = bridge.tooltipEl;
      if (hits.length > 0 && hits[0].object.userData._t6Meta) {
        const m = hits[0].object.userData._t6Meta;
        if (tt) {
          tt.innerHTML = `<div class="tt-hint">🧱 Tab 6 Makefile 构建节点</div><div class="tt-title">${escHtml(m.title)}</div><div class="tt-desc">${escHtml(m.desc)}</div><div class="tt-loc">📁 ${escHtml(m.loc)}</div>`;
          tt.style.display = 'block';
          tt.style.left = Math.min(e.clientX + 14, window.innerWidth - 320) + 'px';
          tt.style.top = Math.min(e.clientY + 12, window.innerHeight - 160) + 'px';
        }
      } else if (tt) {
        tt.style.display = 'none';
      }
    });

    t6Host.addEventListener('click', e => {
      if (!t6Booted || !t6Interactables.length) return;
      const r = t6Host.getBoundingClientRect();
      t6Mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      t6Mouse.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      t6Raycaster.setFromCamera(t6Mouse, t6Camera);
      const hits = t6Raycaster.intersectObjects(t6Interactables, false);
      if (hits.length > 0) {
        const obj = hits[0].object;
        if (obj.userData._t6DirId) toggleT6Dir(obj.userData._t6DirId);
        if (obj.userData._t6Meta) inspectMeta(obj.userData._t6Meta, null);
      }
    });

    document.querySelectorAll('[data-t6filter]').forEach(btn => {
      btn.onclick = () => {
        t6Filter = btn.dataset.t6filter;
        addT6Log(`切换编译过滤: ${t6Filter}`);
        rebuildT6Scene(true);
      };
    });
    document.querySelectorAll('[data-t6prov]').forEach(btn => {
      btn.onclick = () => {
        t6ProvFilter = btn.dataset.t6prov;
        if (t6ProvFilter !== 'all') {
          (DATA.dirs || []).forEach(d => {
            if (d.files.some(f => (f.prov || 'upstream') === t6ProvFilter)) t6Expanded[d.id] = true;
          });
        }
        addT6Log(`切换源码来源过滤: ${t6ProvFilter}`);
        rebuildT6Scene(true);
      };
    });
    const bExpAll = document.getElementById('btn-t6-expand-all');
    if (bExpAll) bExpAll.onclick = () => { (DATA.dirs || []).forEach(d => { t6Expanded[d.id] = true; }); rebuildT6Scene(true); };
    const bColAll = document.getElementById('btn-t6-collapse-all');
    if (bColAll) bColAll.onclick = () => { (DATA.dirs || []).forEach(d => { t6Expanded[d.id] = false; }); rebuildT6Scene(true); };
    const bDef = document.getElementById('btn-t6-default-view');
    if (bDef) bDef.onclick = () => { t6Filter = 'all'; t6ProvFilter = 'all'; resetDefaultExpansion(); rebuildT6Scene(true); };
    const bCam = document.getElementById('btn-t6-reset-cam');
    if (bCam) bCam.onclick = () => rebuildT6Scene(true);

    rebuildT6Scene(true);
  }

  window._initTab6IfNeeded = initTab6IfNeeded;
  window._t6SyncSize = () => {
    if (!t6Booted || !t6Renderer) return;
    const w = Math.max(1, t6Host.clientWidth), h = Math.max(1, t6Host.clientHeight);
    t6Camera.aspect = w / h;
    t6Camera.updateProjectionMatrix();
    t6Renderer.setSize(w, h);
  };
  window._t6TickFrame = () => {
    if (!t6Booted || !t6Renderer) return;
    t6Controls.update();
    const zoomRatio = (t6Camera && t6Controls)
      ? (t6RefCamZ / Math.max(6, t6Camera.position.distanceTo(t6Controls.target)))
      : 1.0;
    const t6Zoom = Math.max(0.62, Math.min(2.6, Math.pow(zoomRatio, 0.76)));
    t6Layer.style.setProperty('--lbl-zoom', t6Zoom.toFixed(3));
    const w6 = t6Host.clientWidth, h6 = t6Host.clientHeight;
    const pv = new THREE.Vector3(), ap = new THREE.Vector3();
    for (const l of t6Labels) {
      if (!isObjVisible(l.mesh)) {
        l.el.style.display = 'none';
        if (l.lineEl) l.lineEl.style.display = 'none';
        if (l.dotEl) l.dotEl.style.display = 'none';
        continue;
      }
      l.mesh.getWorldPosition(pv);
      pv.project(t6Camera);
      if (pv.z > 1) {
        l.el.style.display = 'none';
        if (l.lineEl) l.lineEl.style.display = 'none';
        if (l.dotEl) l.dotEl.style.display = 'none';
      } else {
        l.el.style.display = 'block';
        const sx = (pv.x * 0.5 + 0.5) * w6 + (l.dx || 0);
        const sy = (-pv.y * 0.5 + 0.5) * h6 + (l.dy || 0);
        l.el.style.left = sx + 'px';
        l.el.style.top = sy + 'px';
        if (l.lineEl && l.dotEl) {
          l.mesh.getWorldPosition(ap);
          ap.x += l.anchorCfg.ax;
          ap.y += l.anchorCfg.ay;
          ap.z += l.anchorCfg.az;
          ap.project(t6Camera);
          const ax = (ap.x * 0.5 + 0.5) * w6;
          const ay = (-ap.y * 0.5 + 0.5) * h6;
          const lx = l.anchorCfg.attach === 'left' ? sx + 8 : sx;
          const ly = l.anchorCfg.attach === 'bottom' ? sy + (l.el.offsetHeight || 14) * 0.5 : sy;
          l.lineEl.style.display = 'block';
          l.dotEl.style.display = 'block';
          l.lineEl.setAttribute('x1', ax.toFixed(1));
          l.lineEl.setAttribute('y1', ay.toFixed(1));
          l.lineEl.setAttribute('x2', lx.toFixed(1));
          l.lineEl.setAttribute('y2', ly.toFixed(1));
          l.dotEl.setAttribute('cx', ax.toFixed(1));
          l.dotEl.setAttribute('cy', ay.toFixed(1));
        }
      }
    }
    t6Renderer.render(t6Scene, t6Camera);
  };
  window._auditTab6Layout = () => {
    if (!t6Booted) return null;
    const vp = t6Host.getBoundingClientRect();
    const ban = document.getElementById('t6-seq-banner');
    const banBottom = ban ? ban.getBoundingClientRect().bottom : (vp.top + 110);
    const rects = t6Labels.filter(l => l.el.style.display !== 'none').map(l => {
      const r = l.el.getBoundingClientRect();
      return {
        text: l.el.textContent,
        cls: l.el.className,
        left: r.left, right: r.right, top: r.top, bottom: r.bottom,
        inVp: r.left >= vp.left && r.right <= vp.right && r.top >= banBottom - 1 && r.bottom <= vp.bottom - 2
      };
    });
    const overlaps = [];
    for (let i = 0; i < rects.length; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i], b = rects[j];
        if (a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1) {
          overlaps.push([a.text, b.text]);
        }
      }
    }
    return {
      booted: t6Booted,
      totalVisible: rects.length,
      clipped: rects.filter(r => !r.inVp).map(r => r.text),
      overlaps,
      expandedDirs: Object.entries(t6Expanded).filter(([, v]) => v).map(([k]) => k),
      collapsedDirs: Object.entries(t6Expanded).filter(([, v]) => !v).map(([k]) => k),
      compiledLabels: rects.filter(r => r.cls.includes('t6-prov-')).length,
      upstreamLabels: rects.filter(r => r.cls.includes('t6-prov-upstream')).length,
      modifiedLabels: rects.filter(r => r.cls.includes('t6-prov-modified')).length,
      addedLabels: rects.filter(r => r.cls.includes('t6-prov-added')).length,
      grayLabels: rects.filter(r => r.cls.includes('t6-gray')).length,
      tubes: t6Group ? t6Group.children.filter(c => c.geometry && c.geometry.type === 'TubeGeometry').length : 0
    };
  };
})();
