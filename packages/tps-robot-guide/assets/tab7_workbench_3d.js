// =====================================================================
// TAB 7: FileFunctionWorkbench3D (Model M13 - v34 Full-Scale 4-Zone Parity)
// Spatial Architecture (1:1 Parity with Tab 1 / Tab 2 / Tab 4):
//   Zone 1 (Far Left,  x = -24.4): ChronoCallTree3D (Time-ordered call tree + arcs)
//   Zone 2 (Center-L,  x =  -5.1): Full 1.0x VfsTripleMatrix3D (13.4x14.0)
//                                  + Full 1.0x AnonInodes / LinkedList1D / Devtmpfs
//   Zone 3 (Center-R,  x =  +5.7): Full 1.0x CdevMapProbesRack3D (5.0x14.0)
//                                  + Full 1.0x XArrayDispatchRack3D (5.0x9.4)
//   Zone 4 (Far Right, x = +17.5): Full-Size LiveKernelStateShell3D (12.6x24.4)
//                                  w/ Prev-Beat Diff + Explicit [+ / ~ / -] Glow
// =====================================================================
(function () {
  const FILES = window.TAB7_WORKBENCH_FILES || [];
  const FUNCS = window.TAB7_FUNC_SOURCES || {};
  const STRUCT_DB = window.PROJECT_STRUCT_DB || {};
  const PREFABS = window.CodeExplainer3DPrefabs || {};
  const AST_CALLERS_MAP = {};
  Object.entries(FUNCS).forEach(([callerFk, rec]) => {
    const callees = (rec && Array.isArray(rec.callees)) ? rec.callees : [];
    callees.forEach(callee => {
      if (!callee) return;
      if (!AST_CALLERS_MAP[callee]) AST_CALLERS_MAP[callee] = [];
      if (!AST_CALLERS_MAP[callee].includes(callerFk)) AST_CALLERS_MAP[callee].push(callerFk);
    });
  });
  const bridge = window.DMA_HEAP_3D_BRIDGE || window.CODE_EXPLAINER_3D_BRIDGE || {};
  const escHtml = bridge.escHtml || (s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const inspectMeta = bridge.inspectMeta || (() => {});

  const t7Host = document.getElementById('t7-canvas-host');
  const t7Layer = document.getElementById('t7-label-layer');
  const t7Svg = document.getElementById('t7-leader-svg');
  if (!t7Host || !t7Layer) return;

  // Canonical Horizontal Left-to-Right Spatial Architecture (Origin-Gated v38):
  //   Zone 0A (x=-42.2): UserspaceCallTree3D (ONLY when AST verifies userspace callers)
  //   Zone 0B (x=-30.2): CrossLibLinkedList3D (ONLY when .so chain exists)
  //   Zone 0K (x=-35.8): KernelTriggerTree3D (initcall / platform probe / HW IRQ / internal caller)
  //   Zone 1  (x=-24.2): Target ChronoCallTree3D (Kernel or SDK/源码调用树)
  //   Zones 2-4: VFS(-5.1), cdev_map(+5.7), Shell(+17.5), ParamsRack(-5.5, -18.0)
  const T7_UTREE_X = -42.2;
  const T7_SOLIST_CX = -30.2;
  const T7_SOLIST_CY = 0.2;
  const T7_KTRIG_X = -35.8;
  const T7_TREE_X = -24.2;
  const T7_VFS_CX = -5.1;
  const T7_MAP_X = 5.7;
  const T7_SHELL_X = 17.5, T7_SHELL_Y = 0.2, T7_SHELL_W = 12.6, T7_SHELL_H = 24.4, T7_SHELL_D = 0.66;
  const T7_PARAMS_CX = -8.2, T7_PARAMS_CY = -20.4, T7_PARAMS_W = 51.0, T7_PARAMS_H = 8.0, T7_PARAMS_D = 0.56;

  let t7Booted = false;
  let t7Scene = null, t7Camera = null, t7Renderer = null, t7Controls = null;
  let t7Group = null;
  let t7ChainGroup = null;
  let t7MountGroup = null;
  let t7PipeGroup = null;
  let t7ShellGroup = null;
  let t7ParamsGroup = null;
  let t7ShellMesh = null;
  let t7ParamsMesh = null;
  let t7Labels = [];
  let t7Interactables = [];
  let t7Draggables = [];
  let t7PipeSpecs = [];
  let t7Beams = [];
  let t7DragMode = false;
  let t7ShiftDown = false;
  let t7ActiveDrag = null;
  let t7UserCameraDirty = false;
  let t7CamForCode = true;
  let t7DownPt = { x: 0, y: 0 };
  const t7DragPlane = new THREE.Plane();
  const t7DragHit = new THREE.Vector3();
  const t7ModelOffsets = {};
  const t7LabelOffsets = {};
  const t7CardOffsets = { code: { dx: 0, dy: 0 }, params: { dx: 0, dy: 0 } };

  let curFileId = FILES[0] ? FILES[0].id : null;
  let curChainId = (FILES[0] && FILES[0].chains && FILES[0].chains.ch_alloc_abcd)
    ? 'ch_alloc_abcd'
    : (FILES[0] && FILES[0].outline[0] ? FILES[0].outline[0].chainId : null);
  let curBeatIdx = 0;
  let curSelectedFn = null;
  let curSelectedFnKey = null;
  let t7PlayTimer = null;
  let t7ClickTimer = null;
  let t7CodeDismissed = false;
  let t7CodeExpanded = false;
  const t7CollapsedDirs = new Set();

  const t7Raycaster = new THREE.Raycaster();
  const t7Mouse = new THREE.Vector2();

  const PROV_BADGE = {
    upstream: { txt: '🐧原生', cls: 't7-prov-up' },
    modified: { txt: '🛠改',   cls: 't7-prov-mod' },
    added:    { txt: '✨增',   cls: 't7-prov-add' }
  };

  function getCurFile() {
    return FILES.find(f => f.id === curFileId) || FILES[0];
  }
  function getCurChain() {
    const f = getCurFile();
    if (!f || !f.chains) return null;
    return f.chains[curChainId] || Object.values(f.chains)[0];
  }

  function addT7Log(msg) {
    const box = document.getElementById('t7-log');
    if (!box) return;
    const div = document.createElement('div');
    div.className = 'log-line';
    div.textContent = `[${new Date().toTimeString().slice(0, 8)}] ${msg}`;
    box.prepend(div);
  }

  function makeBox(w, h, d, fillHex, edgeHex, op) {
    if (PREFABS.makeEdgesBox) return PREFABS.makeEdgesBox(w, h, d, fillHex, edgeHex, op);
    const g = new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({
      color: fillHex, emissive: fillHex, emissiveIntensity: 0.25,
      transparent: op !== undefined && op < 1, opacity: op !== undefined ? op : 1, roughness: 0.35
    }));
    m.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(g),
      new THREE.LineBasicMaterial({ color: edgeHex || 0x38bdf8, transparent: true, opacity: 0.92 })
    ));
    return m;
  }

  function resolveParamMembers(p) {
    if (!p) return [];
    if (Array.isArray(p.members) && p.members.length) return p.members;
    if (p.structId && STRUCT_DB[p.structId] && Array.isArray(STRUCT_DB[p.structId].fields)) {
      const fields = STRUCT_DB[p.structId].fields;
      const picked = fields.filter(f => f.key).concat(fields.filter(f => !f.key)).slice(0, 6);
      return picked.map(f => [f.name, f.type, f.val || '']);
    }
    return [];
  }

  function enrichParamsForFuncKey(fk, rawParams) {
    const base = (rawParams && rawParams.length) ? rawParams : ((FUNCS[fk] && FUNCS[fk].params) || []);
    return base.map(p => Object.assign({}, p, { members: resolveParamMembers(p) }));
  }

  function formatParamsForKv(params) {
    const out = {};
    (params || []).forEach(p => {
      const ms = resolveParamMembers(p);
      const mSummary = ms.length
        ? ' { ' + ms.slice(0, 4).map(m => `${m[0]}=${m[2]}`).join('; ') + (ms.length > 4 ? '; ...' : '') + ' }'
        : (p.note ? ` (${p.note})` : '');
      out[`入参 ${p.name}`] = `${p.type} = ${p.val}${mSummary}`;
    });
    return out;
  }

  function positionTooltip(tt, ev, preferRightOfSidebar) {
    const r = tt.getBoundingClientRect();
    const tw = Math.min(490, Math.max(260, r.width || 440));
    const th = Math.min(window.innerHeight - 24, r.height || 260);
    let left = preferRightOfSidebar ? Math.max(ev.clientX + 18, 292) : (ev.clientX + 16);
    if (left + tw > window.innerWidth - 12) left = Math.max(10, ev.clientX - tw - 14);
    let top = ev.clientY + 12;
    if (top + th > window.innerHeight - 10) top = Math.max(44, window.innerHeight - th - 12);
    tt.style.left = Math.round(left) + 'px';
    tt.style.top = Math.round(top) + 'px';
  }

  function makeT7LabelDraggable(rec, onClick) {
    const el = rec.el;
    let dragging = false, sx = 0, sy = 0, origDx = 0, origDy = 0, moved = false;
    el.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      e.stopPropagation();
      dragging = true;
      moved = false;
      sx = e.clientX;
      sy = e.clientY;
      origDx = rec.dx;
      origDy = rec.dy;
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
      el.style.cursor = 'grabbing';
      if (bridge.tooltipEl && !(bridge.ttPin && bridge.ttPin.pinned)) bridge.tooltipEl.style.display = 'none';
    });
    el.addEventListener('pointermove', e => {
      if (!dragging) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.hypot(dx, dy) > 3) moved = true;
      rec.dx = origDx + dx;
      rec.dy = origDy + dy;
      if (rec.nodeId) t7LabelOffsets[rec.nodeId] = { dx: rec.dx, dy: rec.dy };
    });
    el.addEventListener('pointerup', e => {
      if (!dragging) return;
      dragging = false;
      el.style.cursor = 'grab';
      try { el.releasePointerCapture(e.pointerId); } catch (_) {}
      if (moved) {
        if (rec.nodeId) t7LabelOffsets[rec.nodeId] = { dx: rec.dx, dy: rec.dy };
        addT7Log(`拖动标签 "${el.textContent.trim().slice(0, 20)}"`);
      } else {
        if (t7ClickTimer) clearTimeout(t7ClickTimer);
        t7ClickTimer = setTimeout(() => {
          t7ClickTimer = null;
          if (onClick) onClick();
          if (rec.meta) inspectMeta(rec.meta, null);
        }, 185);
      }
    });
  }

  function registerT7DraggableGroup(grp, key) {
    if (!grp || !key) return grp;
    const off = t7ModelOffsets[key];
    if (off) grp.position.set(off.x, off.y, off.z);
    grp.userData.compositeDrag = { target: grp, dragKey: key };
    grp.traverse(obj => {
      if (obj.isMesh) {
        obj.userData.dragTarget = grp;
        obj.userData.dragKey = key;
        if (!t7Draggables.includes(obj)) t7Draggables.push(obj);
      }
    });
    return grp;
  }

  function addLabel(mesh, text, cls, meta, opts) {
    const o = opts || {};
    const el = document.createElement('div');
    el.className = 'label-3d ' + (cls || '');
    el.textContent = text;
    if (o.nodeId) el.dataset.nodeId = o.nodeId;
    el.style.pointerEvents = 'auto';
    el.style.cursor = 'grab';
    if (meta && bridge.tooltipEl) {
      el.addEventListener('mouseenter', e => {
        if (window._showT7Tooltip) window._showT7Tooltip(meta, e, false, false);
      });
      el.addEventListener('mousemove', e => {
        if (bridge.tooltipEl && bridge.tooltipEl.style.display === 'block' && !(bridge.ttPin && bridge.ttPin.pinned)) {
          positionTooltip(bridge.tooltipEl, e, false);
        }
      });
      el.addEventListener('mouseleave', () => {
        if (!(bridge.ttPin && bridge.ttPin.pinned)) bridge.tooltipEl.style.display = 'none';
      });
      el.addEventListener('dblclick', e => {
        e.stopPropagation();
        if (t7ClickTimer) { clearTimeout(t7ClickTimer); t7ClickTimer = null; }
        if (bridge.togglePinTooltip) {
          bridge.togglePinTooltip('t7lbl:' + (o.nodeId || text), () => window._showT7Tooltip(meta, e, false, true));
        }
      });
    }
    t7Layer.appendChild(el);

    let lineEl = null, dotEl = null;
    if (t7Svg && !o.noLeader) {
      lineEl = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      dotEl = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dotEl.setAttribute('r', '2.5');
      t7Svg.appendChild(lineEl);
      t7Svg.appendChild(dotEl);
    }

    const anchorCfg = o.anchorCfg || (
      String(cls || '').includes('tree-row')
        ? { ax: 0.37, ay: 0, az: 0, attach: 'left' }
        : (String(cls || '').includes('t4-cell') ? { ax: 0, ay: -0.32, az: 0, attach: 'top' } : { ax: 0, ay: 0.14, az: 0, attach: 'bottom' })
    );

    const savedOff = o.nodeId ? t7LabelOffsets[o.nodeId] : null;
    const rec = {
      mesh, el, lineEl, dotEl,
      nodeId: o.nodeId || '',
      yOffset: o.yOffset !== undefined ? o.yOffset : 0,
      dx: savedOff ? savedOff.dx : (o.dx || 0),
      dy: savedOff ? savedOff.dy : (o.dy || 0),
      anchorCfg,
      meta
    };
    makeT7LabelDraggable(rec, o.onClick);
    t7Labels.push(rec);
    if (meta || o.onClick) {
      mesh.userData.t7Meta = meta;
      mesh.userData.t7OnClick = o.onClick;
      t7Interactables.push(mesh);
    }
    return rec;
  }

  function clearSceneGroups() {
    if (bridge.tooltipEl && !(bridge.ttPin && bridge.ttPin.pinned)) bridge.tooltipEl.style.display = 'none';
    [t7ChainGroup, t7MountGroup, t7PipeGroup, t7ShellGroup, t7ParamsGroup].forEach(g => {
      if (!g) return;
      while (g.children.length > 0) g.remove(g.children[0]);
    });
    if (t7ShellGroup) {
      const sOff = t7ModelOffsets.shell;
      t7ShellGroup.position.set(sOff ? sOff.x : 0, sOff ? sOff.y : 0, sOff ? sOff.z : 0);
    }
    if (t7ParamsGroup) {
      const pOff = t7ModelOffsets.params;
      t7ParamsGroup.position.set(pOff ? pOff.x : 0, pOff ? pOff.y : 0, pOff ? pOff.z : 0);
    }
    t7Beams.forEach(b => { if (t7Scene) t7Scene.remove(b.sphere); });
    t7Beams = [];
    t7Labels = [];
    t7Interactables = [];
    t7Draggables = [];
    t7PipeSpecs = [];
    t7ShellMesh = null;
    t7ParamsMesh = null;
    t7Layer.innerHTML = '';
    if (t7Svg) t7Svg.innerHTML = '';
  }

  function fireT7Beam(curve, colorHex) {
    if (!t7Scene || !curve) return;
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 14, 14),
      new THREE.MeshBasicMaterial({ color: colorHex || 0xfde047 })
    );
    t7Scene.add(sphere);
    t7Beams.push({ sphere, curve, t: 0, speed: 1.4 });
  }

  function drawPipeSpecNow(sp, withBeam) {
    if (!sp || !sp.pA || !sp.pB || !t7PipeGroup) return;
    sp.pA.updateMatrixWorld(true);
    sp.pB.updateMatrixWorld(true);
    const wp1 = new THREE.Vector3(), wp2 = new THREE.Vector3();
    sp.pA.getWorldPosition(wp1);
    sp.pB.getWorldPosition(wp2);
    if (wp1.distanceToSquared(wp2) < 0.04) return;
    const mid = new THREE.Vector3().lerpVectors(wp1, wp2, 0.5);
    mid.z += (sp.zBow !== undefined ? sp.zBow : 2.2);
    const curve = new THREE.CatmullRomCurve3([wp1, mid, wp2]);
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 22, sp.radius || 0.055, 8, false),
      new THREE.MeshStandardMaterial({ color: sp.colHex, emissive: sp.colHex, emissiveIntensity: 0.58, transparent: true, opacity: 0.92 })
    );
    t7PipeGroup.add(tube);
    if (withBeam) fireT7Beam(curve, sp.colHex);
  }

  function rebuildT7Pipes(withBeam) {
    if (!t7PipeGroup) return;
    while (t7PipeGroup.children.length > 0) t7PipeGroup.remove(t7PipeGroup.children[0]);
    t7PipeSpecs.forEach(sp => drawPipeSpecNow(sp, !!withBeam));
  }

  function makeArchedBridgePipe(pA, pB, colHex, radius, zBow) {
    if (!pA || !pB) return;
    const sp = { pA, pB, colHex, radius, zBow };
    t7PipeSpecs.push(sp);
    drawPipeSpecNow(sp, true);
  }

  // -----------------------------------------------------------------
  // LEFT SIDEBAR: VSCODE FILE EXPLORER + FULL AST FUNCTION OUTLINE
  // -----------------------------------------------------------------
  function buildFullOutlineItems(f) {
    const listed = new Set();
    const base = (f.outline || []).map(it => {
      listed.add(it.fn);
      return it;
    });
    const fallbackChainId = f.outline && f.outline.length ? f.outline[f.outline.length - 1].chainId : Object.keys(f.chains || {})[0];
    const extras = Object.entries(FUNCS)
      .filter(([k]) => k.startsWith(f.id + ':'))
      .map(([, src]) => src)
      .filter(src => !listed.has(src.fn))
      .sort((a, b) => a.line - b.line)
      .map(src => ({
        fn: src.fn, line: src.line, chainId: fallbackChainId, beatIdx: 0, kind: 'helper', isExtra: true
      }));
    return { base, extras };
  }

  function buildFuncMeta(fileObj, fnName, lineNo, chain, beatIdx) {
    const fk = `${fileObj.id}:${fnName}`;
    const srcRec = FUNCS[fk];
    let chainNode = null;
    if (chain && chain.nodes) {
      chainNode = chain.nodes.find(nd => nd.funcKey === fk || nd.fn.replace(/^[A-D]:\s*/, '').split(/[\n(/]/)[0].trim() === fnName);
    }
    const params = enrichParamsForFuncKey(fk, chainNode && chainNode.params);
    const callees = (srcRec && srcRec.callees && srcRec.callees.length) ? srcRec.callees.join(' · ') : '叶子函数 (无子调用)';
    const astCallerList = (srcRec && srcRec.fn && AST_CALLERS_MAP[srcRec.fn]) ? AST_CALLERS_MAP[srcRec.fn] : [];
    const callers = (srcRec && Array.isArray(srcRec.callers) && srcRec.callers.length)
      ? srcRec.callers.join(' · ')
      : (astCallerList.length
        ? astCallerList.join(' · ')
        : ((chain && chain.origin && chain.origin.kind !== 'standalone' && chain.origin.summary)
          ? chain.origin.summary
          : '∅ 无上层调用方 (0 AST callers)'));
    return {
      title: `${fnName}()  [${fileObj.shortName}:${lineNo}]`,
      pills: [
        ['blue', `${fileObj.path}:${lineNo}${srcRec ? '-' + srcRec.endLine : ''}`],
        [params.length ? 'amber' : 'green', params.length ? `${params.length} 个参数 (含成员实值)` : 'void 无入参']
      ],
      desc: (chainNode && chainNode.sub) ? chainNode.sub.replace(/\n/g, ' · ') : (srcRec ? srcRec.sig : ''),
      sig: (srcRec && srcRec.sig) || `${fnName}(...)`,
      params: params,
      kv: Object.assign({
        '函数签名': (srcRec && srcRec.sig) || fnName,
        'AST 上层调用 (callers)': callers,
        'AST 直接调用 (callees)': callees
      }, formatParamsForKv(params)),
      loc: `${fileObj.path}:${lineNo}${srcRec ? '-' + srcRec.endLine : ''}`,
      code: srcRec ? srcRec.lines.map(([ln, c]) => `${ln}: ${c}`).join('\n') : ''
    };
  }

  function ensureFileDirsExpanded(filePath) {
    const parts = String(filePath || '').replace(/^\/+/, '').split('/').filter(Boolean);
    let acc = '';
    for (let i = 0; i < parts.length - 1; i++) {
      acc = acc ? `${acc}/${parts[i]}` : parts[i];
      t7CollapsedDirs.delete(acc);
    }
  }

  function buildExplorerDirTree(files) {
    const root = { name: '', fullPath: '', dirs: new Map(), files: [] };
    (files || []).forEach(file => {
      const raw = String(file.path || file.shortName || file.id).replace(/^\/+/, '');
      const parts = raw.split('/').filter(Boolean);
      let node = root;
      for (let i = 0; i < parts.length - 1; i++) {
        const seg = parts[i];
        const fp = node.fullPath ? `${node.fullPath}/${seg}` : seg;
        if (!node.dirs.has(seg)) node.dirs.set(seg, { name: seg, fullPath: fp, dirs: new Map(), files: [] });
        node = node.dirs.get(seg);
      }
      node.files.push(file);
    });
    return root;
  }

  function dirContainsFile(dirNode, fileId) {
    if (dirNode.files.some(x => x.id === fileId)) return true;
    for (const sub of dirNode.dirs.values()) {
      if (dirContainsFile(sub, fileId)) return true;
    }
    return false;
  }

  function countDirFiles(dirNode) {
    let n = dirNode.files.length;
    for (const sub of dirNode.dirs.values()) n += countDirFiles(sub);
    return n;
  }

  function renderExplorerTreeHtml(expBox) {
    const root = buildExplorerDirTree(FILES);
    const rows = [];

    const walk = (node, pfxStr) => {
      const subDirs = Array.from(node.dirs.values()).sort((a, b) => a.name.localeCompare(b.name));
      const filesHere = node.files.slice();
      const children = [
        ...subDirs.map(d => ({ kind: 'dir', node: d })),
        ...filesHere.map(fl => ({ kind: 'file', file: fl }))
      ];
      children.forEach((entry, idx) => {
        const isLast = idx === children.length - 1;
        const branch = isLast ? '└─' : '├─';
        const nextPfx = pfxStr + (isLast ? '  ' : '│ ');
        if (entry.kind === 'dir') {
          const dn = entry.node;
          const collapsed = t7CollapsedDirs.has(dn.fullPath);
          const hasAct = dirContainsFile(dn, curFileId);
          const fCnt = countDirFiles(dn);
          rows.push(`
            <div class="t7-dir-row ${hasAct ? 'has-active' : ''}" data-t7dir="${escHtml(dn.fullPath)}" title="${escHtml(dn.fullPath + '/')}">
              <div style="display:flex;align-items:center;min-width:0;">
                <span class="t7-tree-pfx">${pfxStr}${branch}</span>
                <span class="t7-tree-caret">${collapsed ? '▸' : '▾'}</span>
                <span style="margin:0 3px 0 1px;flex-shrink:0;">📁</span>
                <span class="t7-fname">${escHtml(dn.name)}/</span>
              </div>
              <span class="t7-fcnt">${fCnt}f</span>
            </div>`);
          if (!collapsed) walk(dn, nextPfx);
        } else {
          const file = entry.file;
          const active = file.id === curFileId;
          const pv = PROV_BADGE[file.prov] || PROV_BADGE.upstream;
          const { base, extras } = buildFullOutlineItems(file);
          const cnt = base.length + extras.length;
          rows.push(`
            <div class="t7-file-row ${active ? 'active' : ''}" data-t7file="${escHtml(file.id)}" title="${escHtml(file.path)}">
              <div style="display:flex;align-items:center;gap:3px;min-width:0;">
                <span class="t7-tree-pfx">${pfxStr}${branch}</span>
                <span style="color:${active ? '#fde047' : '#38bdf8'};font-weight:700;flex-shrink:0;">📄</span>
                <span class="t7-fname">${escHtml(file.shortName)}</span>
                <span class="t7-prov-pill ${pv.cls}">${pv.txt}</span>
              </div>
              <span class="t7-fcnt">${cnt}fn</span>
            </div>`);
        }
      });
    };

    walk(root, '');
    expBox.innerHTML = rows.join('');
    expBox.querySelectorAll('.t7-dir-row').forEach(el => {
      el.onclick = () => {
        const dp = el.dataset.t7dir;
        if (t7CollapsedDirs.has(dp)) t7CollapsedDirs.delete(dp);
        else t7CollapsedDirs.add(dp);
        renderExplorerTreeHtml(expBox);
      };
    });
    expBox.querySelectorAll('.t7-file-row').forEach(el => {
      el.onclick = () => selectFile(el.dataset.t7file);
    });
  }

  function renderExplorerAndOutline() {
    const expBox = document.getElementById('t7-vsc-explorer');
    const outBox = document.getElementById('t7-vsc-outline');
    const mountBox = document.getElementById('t7-mounted-pills');
    const f = getCurFile();
    const chain = getCurChain();

    if (expBox) {
      renderExplorerTreeHtml(expBox);
    }

    if (outBox && f) {
      const { base, extras } = buildFullOutlineItems(f);
      const chainOrder = [];
      const chainIdxMap = {};
      base.forEach(it => {
        if (!(it.chainId in chainIdxMap)) {
          chainIdxMap[it.chainId] = chainOrder.length + 1;
          chainOrder.push(it.chainId);
        }
      });

      const renderRow = (it, isChainActive, isMulti, k, totalLen) => {
        const prefix = !isMulti ? '●' : (k === 0 ? '┌' : (k === totalLen - 1 ? '└' : '├'));
        const isBeatNow = isChainActive && (curSelectedFn
          ? it.fn === curSelectedFn
          : (it.beatIdx === curBeatIdx || (chain && chain.beats[curBeatIdx] && it.beatIdx === chain.beats[curBeatIdx].activeNodeIdx)));
        const roleTag = it.kind === 'callback' ? '回调' : (it.kind === 'hop' ? `跳${k + 1}` : (it.isExtra ? '源码' : (isMulti ? '链根' : '独立')));
        const fk = `${f.id}:${it.fn}`;
        return `
          <div class="t7-out-row ${isChainActive ? 'in-chain' : ''} ${isBeatNow ? 'active' : ''}"
               data-t7chain="${escHtml(it.chainId)}" data-t7beat="${it.beatIdx}" data-t7fn="${escHtml(it.fn)}" data-t7fk="${escHtml(fk)}">
            <span class="t7-out-tree">${prefix}</span>
            <span class="t7-out-fn">${escHtml(it.fn)}()</span>
            <span class="t7-out-meta">:${it.line} · ${roleTag}</span>
          </div>`;
      };

      const groupedHtml = chainOrder.map(cid => {
        const items = base.filter(it => it.chainId === cid);
        const cNum = chainIdxMap[cid];
        const isChainActive = cid === (chain && chain.id);
        const isMulti = items.length > 1;
        const rowsHtml = items.map((it, k) => renderRow(it, isChainActive, isMulti, k, items.length)).join('');
        const cSpec = f.chains && f.chains[cid];
        const hdrTitle = isMulti
          ? `🔗 AST调用链#${cNum} (${items.length}函数→同1张3D图)`
          : `⚙ 入口#${cNum}`;
        return `
          <div class="t7-out-group ${isChainActive ? 'active' : ''}">
            <div class="t7-out-ghdr" data-t7chain="${escHtml(cid)}">
              <span>${hdrTitle}</span>
              <span style="color:#94a3b8;font-size:8.5px;">${cSpec ? escHtml((cSpec.mountNames || []).length + '模型') : ''}</span>
            </div>
            ${rowsHtml}
          </div>`;
      }).join('');

      const extrasHtml = extras.length ? `
        <div class="t7-out-group">
          <div class="t7-out-ghdr" data-t7chain="${escHtml(extras[0].chainId)}">
            <span>📄 本文件其余全部函数 (${extras.length} fn · 点即看全源码)</span>
          </div>
          ${extras.map((it, k) => renderRow(it, false, false, k, extras.length)).join('')}
        </div>` : '';

      outBox.innerHTML = `
        <div class="t7-file-summary">${escHtml(f.path)} (${escHtml(f.obj)}) · 共 ${base.length + extras.length} 函数<br/>${escHtml(f.summary)}</div>
        ${groupedHtml}${extrasHtml}`;

      outBox.querySelectorAll('.t7-out-row').forEach(el => {
        el.onclick = ev => {
          ev.stopPropagation();
          if (t7ClickTimer) clearTimeout(t7ClickTimer);
          t7ClickTimer = setTimeout(() => {
            t7ClickTimer = null;
            selectOutlineItem(el.dataset.t7chain, parseInt(el.dataset.t7beat, 10) || 0, el.dataset.t7fn, el.dataset.t7fk);
          }, 185);
        };
        if (bridge.tooltipEl) {
          const getRowMeta = () => buildFuncMeta(f, el.dataset.t7fn, (FUNCS[el.dataset.t7fk] || {}).line || 0, f.chains[el.dataset.t7chain], parseInt(el.dataset.t7beat, 10) || 0);
          el.addEventListener('mouseenter', ev => {
            if (window._showT7Tooltip) window._showT7Tooltip(getRowMeta(), ev, true, false);
          });
          el.addEventListener('mousemove', ev => {
            if (bridge.tooltipEl && bridge.tooltipEl.style.display === 'block' && !(bridge.ttPin && bridge.ttPin.pinned)) positionTooltip(bridge.tooltipEl, ev, true);
          });
          el.addEventListener('mouseleave', () => {
            if (!(bridge.ttPin && bridge.ttPin.pinned)) bridge.tooltipEl.style.display = 'none';
          });
          el.addEventListener('dblclick', ev => {
            ev.stopPropagation();
            if (t7ClickTimer) { clearTimeout(t7ClickTimer); t7ClickTimer = null; }
            if (bridge.togglePinTooltip) {
              bridge.togglePinTooltip('t7out:' + el.dataset.t7fk, () => window._showT7Tooltip(getRowMeta(), ev, true, true));
            }
          });
        }
      });
      outBox.querySelectorAll('.t7-out-ghdr').forEach(el => {
        el.onclick = () => selectOutlineItem(el.dataset.t7chain, 0);
      });
    }

    if (mountBox && chain) {
      mountBox.innerHTML = (chain.mountNames || []).map(nm =>
        `<span class="pill blue" style="margin:0;">${escHtml(nm)}</span>`
      ).join('');
    }
  }

  // -----------------------------------------------------------------
  // USERSPACE CALLER & CROSS-PROJECT .SO LIBRARY PROFILES (Verified from packages/)
  // Skips intermediate libc/syscall glue; surfaces exact App + .so + Bridge calls!
  // -----------------------------------------------------------------
  const SO_LIB_META = {
    libtapipeline: {
      badge: 'libtapipeline.so', kind: 'so',
      loc: 'packages/taco-pipeline/lib/CMakeLists.txt:86,126',
      desc: '跨项目媒体流管线库 (taco-pipeline SHARED)，链接 libdmabufheap.so / libtacosys.so，串联 AI 与编码/显示零拷贝通道。'
    },
    libdec24: {
      badge: 'libdec24.so (DWLMalloc/Sync)', kind: 'so',
      loc: 'packages/libdec24/cmake/dec24.cmake:37 · software/linux/dwl/dwl_linux.c:84,896,962',
      desc: '视频解码器库 (SHARED dec24)：taco_vdec_chn_api.c → dwl_linux.c 调 DmabufHeapAlloc / GetPhysAddr / Sync / CreateSubBufferPair → 转调 libdmabufheap.so！'
    },
    libenc24: {
      badge: 'libenc24.so (EWL carveout)', kind: 'so',
      loc: 'packages/libenc24/CMakeLists.txt:69 · ewl_x280_common.c:872',
      desc: '视频编码器库 (libenc24.so)：直接链接并调用 libdmabufheap.so 的 DmabufHeapAlloc/GetPhysAddr/CpuSync（无中间 libtacosys）。'
    },
    libtaco_vo: {
      badge: 'libtavo.so (OUTPUT_NAME tavo)', kind: 'so',
      loc: 'packages/taco-vo/CMakeLists.txt:43,47 · core/ta_vo_dev.c:311 · ta_vo_layer.c:439',
      desc: '视频显示输出库 (libtavo.so)：ta_vo_dev / ta_vo_layer 直接调用 DmabufHeapAlloc("carveout-heap-cacheable") + GetPhysAddr()（无中间 libtacosys）。'
    },
    libtacosys: {
      badge: 'libtacosys.so (taco_sys_api.c)', kind: 'bridge',
      loc: 'packages/taco-sys/CMakeLists.txt:35 · src/taco_sys_api.c:212,298,307,315,319',
      desc: '系统缓冲包装库 (libtacosys.so)：为 tacocv/tademo 提供 taco_sys_get_block / handle2_phys_addr → 转调 libdmabufheap.so；release_block L315 直接 close(fd)。'
    },
    libdmabufheap: {
      badge: 'libdmabufheap.so (BufferAllocator)', kind: 'bridge',
      loc: 'packages/libdmabufheap/CMakeLists.txt:35 · BufferAllocator.cpp:51,89,189,217,236,303',
      desc: 'DMA-Heap 核心用户态共享库 (libdmabufheap.so)：直接对 /dev/dma_heap/*、fd、/dev/carveout-lookup 发起 open() + ioctl() 系统调用。'
    }
  };

  function normalizeOriginProfile(rawOrig) {
    if (!rawOrig) return null;
    const kind = rawOrig.kind || 'standalone';
    const hasUserspaceApp = rawOrig.hasUserspaceApp !== undefined
      ? !!rawOrig.hasUserspaceApp
      : (kind === 'userspace_to_kernel' || kind === 'userspace_sdk_chain');
    const soLibs = rawOrig.soLibs || rawOrig.libs || [];
    const hasSoChain = rawOrig.hasSoChain !== undefined
      ? !!rawOrig.hasSoChain
      : (hasUserspaceApp && soLibs.length > 0);
    const steps = rawOrig.triggerSteps || rawOrig.userSteps || rawOrig.steps || [];
    return {
      kind,
      hasUserspaceApp,
      hasSoChain,
      summary: rawOrig.summary || '',
      headerLabel: rawOrig.headerLabel || (hasUserspaceApp ? '上层App树\n(Userspace)' : (
        kind === 'kernel_irq' ? '硬件中断触发\n(HW PLIC → IRQ)' : (
          kind === 'kernel_bus_probe' ? '总线匹配触发\n(DTS → probe)' : (
            kind === 'kernel_initcall' ? '内核启动触发\n(initcall)' : '内核/内部调用\n(AST Callers)'
          )
        )
      )),
      headLabel: rawOrig.headLabel || 'H:用户App',
      triggerSteps: steps,
      userSteps: hasUserspaceApp ? steps : [],
      libs: hasSoChain ? soLibs : [],
      targetLabel: rawOrig.targetLabel || ''
    };
  }

  function resolveUserCallerProfile(fileObj, chain, activeFk) {
    if (typeof window.TAB7_CALLER_RESOLVER === 'function') {
      const custom = window.TAB7_CALLER_RESOLVER(fileObj, chain, activeFk);
      if (custom) return normalizeOriginProfile(custom);
    }
    const srcRec = (activeFk && FUNCS[activeFk]) || null;
    const beatFks = new Set(((chain && chain.beats) || []).map(b => b.funcKey).filter(Boolean));
    if (srcRec && srcRec.origin && !beatFks.has(activeFk)) {
      return normalizeOriginProfile(srcRec.origin);
    }
    if (srcRec && !beatFks.has(activeFk) && (!fileObj || fileObj.isKernel !== false)) {
      const astC = (srcRec.fn && AST_CALLERS_MAP[srcRec.fn]) || [];
      if (astC.length > 0) {
        return normalizeOriginProfile({
          kind: 'kernel_internal',
          hasUserspaceApp: false,
          hasSoChain: false,
          headerLabel: '内核AST调用方\n(无App · 实证)',
          summary: `${astC.join(' / ')} 直接调用 ${srcRec.fn}()（无用户态 App/.so）`,
          triggerSteps: astC.slice(0, 3).map((cfk, idx) => ({
            lbl: `K${idx}: ${cfk.split(':')[1]}()`,
            depth: idx === 0 ? 0 : 1,
            loc: FUNCS[cfk] ? `${FUNCS[cfk].file}:${FUNCS[cfk].line}` : 'drivers/dma-buf/',
            desc: `Tree-sitter AST 实证调用 ${srcRec.fn}()`
          })),
          targetLabel: `Kernel AST caller → ${srcRec.fn}()`
        });
      }
    }
    if (chain && chain.origin) {
      return normalizeOriginProfile(chain.origin);
    }
    if (srcRec && srcRec.origin) {
      return normalizeOriginProfile(srcRec.origin);
    }

    const cid = (chain && chain.id) || '';
    const fid = (fileObj && fileObj.id) || '';
    const mkLib = (key, shortName, badgeOverride) => {
      const base = SO_LIB_META[key] || { badge: shortName, kind: 'so', loc: '', desc: '' };
      return {
        shortName,
        kind: base.kind,
        badge: badgeOverride || base.badge,
        loc: base.loc,
        desc: base.desc
      };
    };

    if (cid === 'ch_co_lookup') {
      return normalizeOriginProfile({
        kind: 'userspace_to_kernel',
        hasUserspaceApp: true,
        hasSoChain: true,
        summary: '跨进程接收 App → libdmabufheap.so::LookupByPhys() → open("/dev/carveout-lookup")（无 libtacosys）',
        triggerSteps: [
          { lbl: 'U1: 跨进程接收方 App', depth: 0, loc: 'packages/libdmabufheap/include/BufferAllocator/BufferAllocator.h:433', desc: '另一进程拿到物理地址 phys 与长度后在本进程还原 dma_buf fd。' },
          { lbl: 'U2: LookupByPhys(phys)', depth: 1, loc: 'packages/libdmabufheap/BufferAllocator.cpp:236-254', desc: '直接进入 libdmabufheap.so::BufferAllocator::LookupByPhys() 打开 /dev/carveout-lookup（不经过 libtacosys）。' }
        ],
        headLabel: 'H:跨进程App',
        libs: [
          mkLib('libdmabufheap', 'libdmabufheap.so\nLookupByPhys L241', 'libdmabufheap.so (LookupByPhys L241)')
        ],
        targetLabel: 'open("/dev/carveout-lookup") + CARVEOUT_HEAP_IOCTL_LOOKUP_BY_PHYS'
      });
    }
    if (cid === 'ch_co_subfd') {
      return normalizeOriginProfile({
        kind: 'userspace_to_kernel',
        hasUserspaceApp: true,
        hasSoChain: true,
        summary: 'taco_vdec_split_frame_dmabuf → libdec24.so (dwl_linux) → libdmabufheap.so::CreateSubfds()',
        triggerSteps: [
          { lbl: 'U1: vdec_split_frame()', depth: 0, loc: 'packages/libdec24/software/ta_api/taco_vdec_chn_api.c:1591', desc: 'taco_vdec_split_frame_dmabuf() 切片大帧进入 DWL 后端。' },
          { lbl: 'U2: CreateSubBufferPair()', depth: 1, loc: 'packages/libdec24/software/linux/dwl/dwl_linux.c:962', desc: 'dwl_linux.c 直调 libdmabufheap.so::DmabufHeapCreateSubfds()（dec24.cmake:52 直链 dmabufheap）。' }
        ],
        headLabel: 'H:vdec解码',
        libs: [
          mkLib('libdec24', 'libdec24.so\nSubBufferPair L962'),
          mkLib('libdmabufheap', 'libdmabufheap.so\nCreateSubfds L303', 'libdmabufheap.so (CreateSubfds L303)')
        ],
        targetLabel: 'ioctl(fd, DMA_BUF_IOCTL_SUBFD_CREATE★)'
      });
    }
    if (cid === 'ch_db_ioctl' || cid === 'ch_co_phys') {
      return normalizeOriginProfile({
        kind: 'userspace_to_kernel',
        hasUserspaceApp: true,
        hasSoChain: true,
        summary: 'tacv_sample_crop → libtacosys.so (handle2_phys L319) → libdmabufheap.so (GetPhysAddr L223)',
        triggerSteps: [
          { lbl: 'U1: tacv_sample_crop()', depth: 0, loc: 'packages/libmm/tacocv/sample/tacv_sample_crop.cpp:31', desc: '应用层调用 taco_sys_handle2_phys_addr() 获取 dma_buf 物理地址。' },
          { lbl: 'U2: handle2_phys / GetPhys', depth: 1, loc: 'packages/taco-sys/src/taco_sys_api.c:298,319', desc: 'libtacosys.so 转调 libdmabufheap.so::GetPhysAddr() 触发 DMA_BUF_IOCTL_PHYS。' }
        ],
        headLabel: 'H:tacocv App',
        libs: [
          mkLib('libtacosys', 'libtacosys.so\nhandle2_phys L319'),
          mkLib('libdmabufheap', 'libdmabufheap.so\nGetPhysAddr L223')
        ],
        targetLabel: 'ioctl(dmabuf_fd, DMA_BUF_IOCTL_PHYS / SYNC)'
      });
    }
    if (cid === 'ch_co_release' || cid === 'ch_db_rel') {
      return normalizeOriginProfile({
        kind: 'userspace_to_kernel',
        hasUserspaceApp: true,
        hasSoChain: true,
        summary: 'app1_monitor → release_blocks_for_pid → libtacosys.so (taco_sys_release_block L315 直接 close(fd))',
        triggerSteps: [
          { lbl: 'U1: app1_monitor signal', depth: 0, loc: 'packages/tademo/ruijing-app/app/app1_monitor.c:38,73', desc: '守护进程收到 SIGTERM，调 release_blocks_for_pid() 清理缓冲区。' },
          { lbl: 'U2: taco_sys_release_block', depth: 1, loc: 'packages/taco-sys/src/taco_sys_api.c:307,315', desc: 'libtacosys.so 清理 fd 缓存后直接调用 POSIX close(fd)（不经过 libdmabufheap.so）。' }
        ],
        headLabel: 'H:monitor App',
        libs: [
          mkLib('libtacosys', 'libtacosys.so\nclose(fd) L315')
        ],
        targetLabel: 'close(dmabuf_fd) → dma_buf_file_release()'
      });
    }
    if (cid === 'ch_proc_heapinfo' || cid === 'ch_proc_umap') {
      return normalizeOriginProfile({
        kind: 'userspace_to_kernel',
        hasUserspaceApp: true,
        hasSoChain: false,
        summary: '终端 cat / WebServer → read("/proc/dma_buf/*") → seq_read（直读 procfs，无 .so 中间链）',
        triggerSteps: [
          { lbl: 'U1: cat /proc/dma_buf/*', depth: 0, loc: 'procfs VFS 入口 (无 libdmabufheap .so)', desc: '用户命令行或监控服务直接 read("/proc/dma_buf/heapinfo"|"umap")。' },
          { lbl: 'U2: vfs_read → seq_read', depth: 1, loc: 'drivers/dma-buf/dma-buf-proc.c:563,659', desc: '经 VFS proc_ops->seq_read 直接回调 dmabuf_proc_*_show()。' }
        ],
        headLabel: 'H:/proc读取',
        libs: [],
        targetLabel: cid === 'ch_proc_umap' ? 'read("/proc/dma_buf/umap")' : 'read("/proc/dma_buf/heapinfo")'
      });
    }
    if (cid === 'ch_init' || cid === 'ch_proc_init' || cid === 'ch_co_init' || cid === 'ch_sys_init' || cid === 'ch_cma_init' || cid === 'ch_chr_alloc') {
      const initDesc = {
        ch_init: { k0: 'K0: kernel_init→do_initcalls', l0: 'init/main.c:1329', k1: 'K1: subsys_initcall(dma_heap_init)', l1: 'drivers/dma-buf/dma-heap.c:495' },
        ch_chr_alloc: { k0: 'K0: subsys_initcall(dma_heap_init)', l0: 'drivers/dma-buf/dma-heap.c:495', k1: 'K1: dma_heap_init() L482', l1: 'drivers/dma-buf/dma-heap.c:482' },
        ch_proc_init: { k0: 'K0: subsys_initcall(dma_buf_init)', l0: 'drivers/dma-buf/dma-buf.c:1905', k1: 'K1: dma_buf_init() L1900', l1: 'drivers/dma-buf/dma-buf.c:1900' },
        ch_co_init: { k0: 'K0: kernel_init→do_initcalls', l0: 'init/main.c:1329', k1: 'K1: module_init(carveout_heap_init)', l1: 'drivers/dma-buf/heaps/carveout_heap.c:783' },
        ch_sys_init: { k0: 'K0: kernel_init→do_initcalls', l0: 'init/main.c:1329', k1: 'K1: module_init(system_heap_create)', l1: 'drivers/dma-buf/heaps/system_heap.c:438' },
        ch_cma_init: { k0: 'K0: kernel_init→do_initcalls', l0: 'init/main.c:1329', k1: 'K1: module_init(add_default_cma_heap)', l1: 'drivers/dma-buf/heaps/cma_heap.c:423' }
      }[cid];
      return normalizeOriginProfile({
        kind: 'kernel_initcall',
        hasUserspaceApp: false,
        hasSoChain: false,
        headerLabel: '内核启动触发\n(initcall · 无App)',
        summary: `Linux 启动阶段 ${initDesc.k0} → ${initDesc.k1} 自动执行（0 用户态 App/.so）`,
        triggerSteps: [
          { lbl: initDesc.k0, depth: 0, loc: initDesc.l0, desc: '内核启动阶段由 initcall 初始化段按优先级依次触发，此时尚无用户态程序参与。' },
          { lbl: initDesc.k1, depth: 1, loc: initDesc.l1, desc: '直接进入模块初始化入口完成字符设备号、类、节点或 procfs 注册。' }
        ],
        targetLabel: '内核启动阶段自身 initcall 触发（0 用户态 App）'
      });
    }
    if (cid === 'ch_find' || cid === 'ch_total_size' || cid === 'ch_put_rel' ||
        cid === 'ch_add' || cid === 'ch_chr_add' || cid === 'ch_chr_del' ||
        cid === 'ch_dev_create' || cid === 'ch_dev_remove' || cid === 'ch_helpers' ||
        cid === 'ch_kapi_alloc' || cid === 'ch_buf_free' || cid === 'ch_db_export' ||
        cid === 'ch_db_attach' || cid === 'ch_db_misc' ||
        cid === 'ch_co_alloc' || cid === 'ch_sys_alloc' || cid === 'ch_cma_alloc' ||
        cid === 'ch_co_ops' || cid === 'ch_sys_ops' || cid === 'ch_cma_ops') {
      const kMap = {
        ch_find:       { k0: 'K0: dmabuf_proc_heapinfo_show', l0: 'drivers/dma-buf/dma-buf-proc.c:740', k1: 'K1: L740 调 dma_heap_find()', l1: 'drivers/dma-buf/dma-buf-proc.c:740', s: 'procfs 汇总遍历中调用 dma_heap_find()（0 App/.so 直接调用）' },
        ch_total_size: { k0: 'K0: dmabuf_proc_heapinfo_show', l0: 'drivers/dma-buf/dma-buf-proc.c:743', k1: 'K1: L743 调 dma_heap_total_size()', l1: 'drivers/dma-buf/dma-buf-proc.c:743', s: 'procfs 查堆总大小直接调用 dma_heap_total_size()（0 App/.so 直接调用）' },
        ch_put_rel:    { k0: 'K0: dmabuf_proc_heapinfo_show', l0: 'drivers/dma-buf/dma-buf-proc.c:744', k1: 'K1: L744 dma_heap_put()→kref_put', l1: 'drivers/dma-buf/dma-heap.c:345', s: 'procfs/销毁方归还堆 kref，归零触发 dma_heap_release()' },
        ch_add:        { k0: 'K0: carveout/system/cma init', l0: 'carveout_heap.c:617,629 / system_heap.c:432', k1: 'K1: __add_cma_heap@L402 → add()', l1: 'cma_heap.c:402', s: '三个具体的堆驱动在初始化阶段调用 dma_heap_add() 注册自身（0 App/.so）' },
        ch_chr_add:    { k0: 'K0: heap init → dma_heap_add', l0: 'drivers/dma-buf/dma-heap.c:420', k1: 'K1: L420 cdev_init + cdev_add()', l1: 'drivers/dma-buf/dma-heap.c:421', s: 'dma_heap_add() 向 cdev_map->probes[250] 插入次设备 cdev（0 App/.so）' },
        ch_chr_del:    { k0: 'K0: dma_heap_release / add错误', l0: 'drivers/dma-buf/dma-heap.c:335,464', k1: 'K1: cdev_del() → cdev_unmap()', l1: 'fs/char_dev.c:601', s: '内核堆注销或失败回滚时从 cdev_map 摘除字符设备（0 App/.so）' },
        ch_dev_create: { k0: 'K0: dma_heap_add → device_create', l0: 'drivers/dma-buf/dma-heap.c:428', k1: 'K1: device_add() L3598 投递req', l1: 'drivers/base/core.c:3598', s: 'device_create→device_add 唤醒 kdevtmpfs 线程建节点（driver_init 启动）' },
        ch_dev_remove: { k0: 'K0: dma_heap_release→device_destroy', l0: 'drivers/dma-buf/dma-heap.c:334,461', k1: 'K1: device_del() 投递删除req', l1: 'drivers/base/core.c', s: '设备销毁阶段由 device_del() 唤醒 devtmpfsd 摘除节点（0 App/.so）' },
        ch_helpers:    { k0: 'K0: carveout_do_alloc / cma_alloc', l0: 'carveout_heap.c:192,512,549 / cma_heap.c:299,362', k1: 'K1: system_alloc L393 读私有字段', l1: 'system_heap.c:393', s: '仅限具体 heap 驱动内部调用的 EXPORT_SYMBOL_GPL 访问器（0 App/.so）' },
        ch_kapi_alloc: { k0: 'K0: 内核调用方 (EXPORT_SYMBOL_GPL)', l0: 'drivers/dma-buf/dma-heap.c:151,168', k1: 'K1: dma_heap_bufferfd_alloc L157', l1: 'drivers/dma-buf/dma-heap.c:157', s: '内核导出 API：dma_heap_bufferfd_alloc → dma_heap_buffer_alloc（0 App/.so）' },
        ch_buf_free:   { k0: 'K0: 内核出错/回收调用方', l0: 'drivers/dma-buf/dma-heap.c:99-103', k1: 'K1: EXPORT_SYMBOL_GPL(buffer_free)', l1: 'drivers/dma-buf/dma-heap.c:99', s: '内核导出 API dma_heap_buffer_free() 转调 dma_buf_put()（0 App/.so）' },
        ch_db_export:  { k0: 'K0: carveout_export_view / system', l0: 'carveout_heap.c:199 / system_heap.c:398', k1: 'K1: cma_heap_allocate L367 导出', l1: 'cma_heap.c:367', s: '三个堆驱动分配物理内存后调 dma_buf_export() 生成 dmabuf（0 App/.so）' },
        ch_db_attach:  { k0: 'K0: drm_prime / vb2 导入驱动', l0: 'drm_prime.c:927 / videobuf2-dma-contig.c:788', k1: 'K1: dma_buf_attach() 绑定外设', l1: 'drivers/dma-buf/dma-buf.c:1151', s: 'DRM/V4L2/外设 DMA 导入驱动在内核态绑 attach 与 map_attachment（0 App/.so）' },
        ch_db_misc:    { k0: 'K0: DRM/V4L2/外设 Kernel Driver', l0: 'drivers/dma-buf/dma-buf.c:885-901', k1: 'K1: dma_buf_get(fd) 换对象', l1: 'drivers/dma-buf/dma-buf.c:885', s: '内核驱动持 fd 调 dma_buf_get() 提取 struct dma_buf * 并持引用（0 App/.so）' },
        ch_co_alloc:   { k0: 'K0: dma_heap_buffer_alloc(_internal)', l0: 'drivers/dma-buf/dma-heap.c:131,185', k1: 'K1: heap->ops->allocate() 分发', l1: 'drivers/dma-buf/heaps/carveout_heap.c:529', s: 'dma-heap 核心在 ioctl/kAPI 内通过 heap->ops->allocate 回调本堆（0 直接 .so 调用）' },
        ch_sys_alloc:  { k0: 'K0: dma_heap_buffer_alloc(_internal)', l0: 'drivers/dma-buf/dma-heap.c:131,185', k1: 'K1: heap->ops->allocate() 分发', l1: 'drivers/dma-buf/heaps/system_heap.c:334', s: 'dma-heap 核心通过 heap->ops->allocate 回调 system_heap_allocate（0 直接 .so 调用）' },
        ch_cma_alloc:  { k0: 'K0: dma_heap_buffer_alloc(_internal)', l0: 'drivers/dma-buf/dma-heap.c:131,185', k1: 'K1: heap->ops->allocate() 分发', l1: 'drivers/dma-buf/heaps/cma_heap.c:294', s: 'dma-heap 核心通过 heap->ops->allocate 回调 cma_heap_allocate（0 直接 .so 调用）' },
        ch_co_ops:     { k0: 'K0: dma_buf_dynamic_attach/vmap/total', l0: 'drivers/dma-buf/dma-buf.c / dma-heap.c:87', k1: 'K1: dmabuf->ops->*(carveout)', l1: 'drivers/dma-buf/heaps/carveout_heap.c:210', s: '内核 DMA-BUF 框架通过 carveout_heap_buf_ops 函数表回调（0 App 直接调用）' },
        ch_sys_ops:    { k0: 'K0: dma_buf_dynamic_attach / vmap', l0: 'drivers/dma-buf/dma-buf.c:1096', k1: 'K1: dmabuf->ops->*(system)', l1: 'drivers/dma-buf/heaps/system_heap.c:82', s: '内核 DMA-BUF 框架通过 system_heap_buf_ops 函数表回调（0 App 直接调用）' },
        ch_cma_ops:    { k0: 'K0: dma_buf_get_phys_addr / vmap', l0: 'drivers/dma-buf/dma-buf.c:462', k1: 'K1: dmabuf->ops->get_phys_addr★', l1: 'drivers/dma-buf/heaps/cma_heap.c:246', s: '内核 dma_buf_get_phys_addr() 通过 cma_heap_buf_ops 回调（0 App 直接调用）' }
      }[cid];
      return normalizeOriginProfile({
        kind: 'kernel_internal',
        hasUserspaceApp: false,
        hasSoChain: false,
        headerLabel: '内核内部/回调触发\n(Kernel AST · 无App)',
        summary: kMap.s,
        triggerSteps: [
          { lbl: kMap.k0, depth: 0, loc: kMap.l0, desc: kMap.s },
          { lbl: kMap.k1, depth: 1, loc: kMap.l1, desc: 'Tree-sitter AST 与源码实证的内核真实直接调用链，无用户态 App/.so 伪造节点。' }
        ],
        targetLabel: '内核态 AST 实证调用源（0 用户态伪造 App/.so）'
      });
    }
    // ch_alloc_abcd / ch_open / ch_chr_open: verified userspace open()/ioctl(DMA_HEAP_IOCTL_ALLOC)
    return normalizeOriginProfile({
      kind: 'userspace_to_kernel',
      hasUserspaceApp: true,
      hasSoChain: true,
      summary: 'tacv_sample_crop main() → libtacosys.so (dmabuf_alloc L212) → libdmabufheap.so (DmabufAlloc/Open)',
      triggerSteps: [
        { lbl: 'U1: tacv_sample_crop main()', depth: 0, loc: 'packages/libmm/tacocv/sample/tacv_sample_crop.cpp:26,29', desc: '调 taco_sys_init() 与 taco_sys_get_block() 请求缓冲区（另有 libdec24 / libenc24 / libtavo 各自直接链接 libdmabufheap.so）。' },
        { lbl: 'U2: taco_sys_get_block()', depth: 1, loc: 'packages/taco-sys/src/taco_sys_api.c:212,272', desc: 'libtacosys.so::dmabuf_alloc() 转调 libdmabufheap.so 打开 /dev/dma_heap/* 并发起 ALLOC ioctl。' }
      ],
      headLabel: 'H:tacocv App',
      libs: [
        mkLib('libtacosys', 'libtacosys.so\ndmabuf_alloc L212'),
        mkLib('libdmabufheap', 'libdmabufheap.so\nDmabufAlloc L89', 'libdmabufheap.so (BufferAllocator)')
      ],
      targetLabel: `(${(fid === 'char_dev_c' || cid === 'ch_open' || cid === 'ch_chr_open') ? 'open("/dev/dma_heap/*")' : 'open + ioctl(DMA_HEAP_IOCTL_ALLOC)'})`
    });
  }

  // -----------------------------------------------------------------
  // ZONE 1 (FAR LEFT): ChronoCallTree3D + ORIGIN-GATED ZONE 0
  // Only renders Userspace App + .so list when AST proves real userspace callers!
  // Kernel initcall/probe/IRQ/internal render pure KernelTriggerTree3D (0 App / 0 .so).
  // Standalone 0-caller functions render Zone 1 alone!
  // -----------------------------------------------------------------
  function buildLeftChronoCallTree(chain, beatIdx) {
    const f = getCurFile();
    const beats = (chain && chain.beats) || [];
    const nodes = (chain && chain.nodes) || [];
    const curBeat = beats[beatIdx] || beats[0];
    const activeFk = (curSelectedFnKey && FUNCS[curSelectedFnKey]) ? curSelectedFnKey : (curBeat && curBeat.funcKey);
    const callerProf = resolveUserCallerProfile(f, chain, activeFk);
    const isKernelFile = f ? (f.isKernel !== false) : true;
    const trigSteps = (callerProf && callerProf.triggerSteps) || [];

    const beatSteps = beats.map((b, i) => {
      const nd = nodes[b.activeNodeIdx] || nodes[0] || {};
      const fk = b.funcKey || nd.funcKey || `${f.id}:${String(nd.fn || b.label).replace(/^[A-D]:\s*/, '').split(/[\n(/]/)[0].trim()}`;
      const srcRec = FUNCS[fk] || null;
      const fnShort = (srcRec ? srcRec.fn : (nd.fn || b.label)).split(/[\n(]/)[0].trim();
      const params = enrichParamsForFuncKey(fk, nd.params);
      const cleanLabel = b.label.replace(/\s+/g, ' ').slice(0, 32);
      return {
        nodeId: `t7_tree_${i}`,
        lbl: cleanLabel,
        depth: Math.min(2, b.activeNodeIdx || 0),
        isActive: i === beatIdx,
        isDone: i < beatIdx,
        isExternal: !!(nd.isExternal || (srcRec && srcRec.file && !f.path.endsWith(srcRec.file))),
        col: (i === beatIdx) ? 0xf59e0b : (i < beatIdx ? 0x10b981 : 0x38bdf8),
        meta: {
          title: `${cleanLabel} (${fnShort})`,
          pills: [
            [nd.isExternal ? 'purple' : 'blue', (srcRec && srcRec.file) || f.shortName],
            ['amber', params.length ? `${params.length} 入参 (已在底部3D参数板展开)` : `Beat ${i + 1}/${beats.length}`]
          ],
          desc: b.note || (nd.sub ? nd.sub.replace(/\n/g, ' · ') : ''),
          sig: (srcRec && srcRec.sig) || fnShort,
          params: params,
          kv: Object.assign({
            '源码行号': nd.line || f.path,
            '当前阶段': `${i + 1}/${beats.length}`
          }, formatParamsForKv(params)),
          loc: (srcRec ? `${srcRec.file}:${srcRec.line}-${srcRec.endLine}` : nd.line) || f.path,
          code: (srcRec && srcRec.lines) ? srcRec.lines.map(([ln, c]) => `${ln}: ${c}`).join('\n') : ''
        },
        onClick: () => {
          stopT7Play();
          applyBeat(i, null, null);
        }
      };
    });

    // Strictly map verified AST chain.arrows onto beat nodes (NEVER fabricate i -> i+1 sibling edges!)
    const hasExplicitArrows = Array.isArray(chain && chain.arrows);
    const arcs = [];
    if (hasExplicitArrows) {
      const nodeToBeats = new Map();
      beats.forEach((b, bi) => {
        const ni = b.activeNodeIdx !== undefined ? b.activeNodeIdx : bi;
        if (!nodeToBeats.has(ni)) nodeToBeats.set(ni, []);
        nodeToBeats.get(ni).push(bi);
      });
      chain.arrows.forEach(a => {
        const fromList = nodeToBeats.get(a.from) || [];
        const toList = nodeToBeats.get(a.to) || [];
        if (!fromList.length || !toList.length) return;
        const bFrom = fromList[0];
        const bTo = (a.kind === 'return')
          ? (toList[0])
          : (toList.find(idx => idx !== bFrom) !== undefined ? toList.find(idx => idx !== bFrom) : toList[0]);
        if (bFrom === bTo) return;
        arcs.push({
          from: bFrom,
          to: bTo,
          kind: a.kind || 'direct',
          isLit: bFrom === beatIdx || bTo === beatIdx
        });
      });
    } else {
      for (let i = 0; i < beatSteps.length - 1; i++) {
        const nA = beats[i].activeNodeIdx || 0;
        const nB = beats[i + 1].activeNodeIdx || 0;
        const isRet = nB < nA;
        arcs.push({
          from: i,
          to: i + 1,
          kind: isRet ? 'return' : 'direct',
          isLit: i === beatIdx || (i + 1) === beatIdx
        });
      }
    }

    let kTreeRes = null;
    if (PREFABS.buildCanonicalChronoCallTree3D) {
      const kWrap = new THREE.Group();
      t7ChainGroup.add(kWrap);
      const z1Prefix = isKernelFile ? '内核调用树' : 'SDK/源码调用树';
      const z1NoCallerTag = (callerProf && callerProf.kind === 'standalone' && !trigSteps.length) ? ' · 0 callers' : '';
      kTreeRes = PREFABS.buildCanonicalChronoCallTree3D(kWrap, {
        theme: isKernelFile ? 'kernel' : 'sdk',
        trunkX: T7_TREE_X,
        steps: beatSteps,
        arcs: arcs,
        headerLabel: `${chain.zone1Title || z1Prefix} (${beatSteps.length}步${z1NoCallerTag})\n${f.shortName}`,
        headerMeta: {
          title: `Zone 1 ChronoCallTree3D (${chain.title})`,
          pills: [
            [isKernelFile ? 'amber' : 'blue', `${beatSteps.length} ${isKernelFile ? '内核' : '源码'}执行步`],
            ['green', callerProf ? callerProf.kind : 'ast']
          ],
          desc: (callerProf && callerProf.summary)
            ? `触发起源: ${callerProf.summary}；双击可固定、拖标签或按Shift/开按钮拖 3D 模型！`
            : '仅展示基于 AST Code-Graph 验证的真实源码时序调用树；双击可固定、拖标签或按Shift/开按钮拖 3D 模型！',
          loc: f.path
        }
      }, addLabel);
      registerT7DraggableGroup(kWrap, 'ktree');
    }

    const activeLeafMesh = (kTreeRes && (kTreeRes.leafMeshes[beatIdx] || kTreeRes.leafMeshes[0])) || null;
    const firstKernelMesh = (kTreeRes && kTreeRes.leafMeshes[0]) || null;

    // Update top HUD legend & hint-pill dynamically so it never displays false App/.so copy on kernel triggers!
    const t7Stage = document.getElementById('tab7-stage');
    if (t7Stage) {
      const legEl = t7Stage.querySelector('.hud-top .legend');
      const hintSpan = t7Stage.querySelector('.hud-top .hint-pill span');
      const z1Name = isKernelFile ? '左:内核树' : '左:SDK源码树';
      if (legEl) {
        const origDot = (callerProf && callerProf.hasUserspaceApp)
          ? `<span><i class="dot" style="background:#8b5cf6;"></i>${callerProf.hasSoChain ? '上层App树+.so链表' : '上层App调用方'}</span>`
          : ((callerProf && trigSteps.length > 0)
            ? `<span><i class="dot" style="background:#10b981;"></i>${escHtml((callerProf.headerLabel || '内核/中断触发').replace(/\n/g, ' '))}</span>`
            : `<span><i class="dot" style="background:#64748b;"></i>∅ 0 上层调用(独立函数)</span>`);
        legEl.innerHTML = `${origDot}
          <span><i class="dot" style="background:${isKernelFile ? '#d97706' : '#0284c7'};"></i>${z1Name}</span>
          <span><i class="dot" style="background:#38bdf8;"></i>中:VFS/cdev/XA</span>
          <span><i class="dot" style="background:#22c55e;"></i>右:运行态视图</span>
          <span><i class="dot" style="background:#fbbf24;"></i>底:当前参数实展</span>`;
      }
      if (hintSpan) {
        const flowTxt = (callerProf && callerProf.hasUserspaceApp)
          ? (callerProf.hasSoChain ? `左App树→.so链表→${z1Name}` : `左App直接调用→${z1Name}`)
          : ((callerProf && trigSteps.length > 0) ? `左内核触发源(无App)→${z1Name}` : `${z1Name} (独立函数 · 0 callers)`);
        hintSpan.textContent = `${flowTxt} | 标签&卡片直接拖 · Shift/按钮拖3D模型`;
      }
    }

    // ORIGIN-GATED ZONE 0:
    // Case A: Verified Userspace callers -> UserspaceCallTree3D (+ optional .so CrossLibLinkedList3D)
    // Case B: Kernel/HW/Internal callers (hasUserspaceApp === false, trigSteps.length > 0) -> Emerald KernelTriggerTree3D (0 App / 0 .so!)
    // Case C: Standalone (0 callers in AST) -> ZERO Zone 0 trees!
    if (PREFABS.buildCanonicalChronoCallTree3D && callerProf && trigSteps.length > 0) {
      if (callerProf.hasUserspaceApp) {
        const hasSo = !!(callerProf.hasSoChain && callerProf.libs && callerProf.libs.length > 0 && PREFABS.buildCrossLibLinkedList3D);
        const uSteps = trigSteps.map((us, ui) => ({
          nodeId: `t7_utree_${ui}`,
          lbl: us.lbl,
          depth: us.depth || 0,
          meta: {
            title: `上层用户态函数 (AST实证): ${us.lbl}`,
            pills: [['purple', '上层 App 调用树'], ['green', us.loc || 'packages/']],
            desc: us.desc || '',
            kv: { '跨项目 .so 链': callerProf.summary, '触发入口': callerProf.targetLabel },
            loc: us.loc || 'packages/'
          }
        }));
        const uArcs = uSteps.length >= 2 ? uSteps.slice(0, -1).map((_, i) => ({ from: i, to: i + 1, kind: 'direct', isLit: true })) : [];
        const uWrap = new THREE.Group();
        t7ChainGroup.add(uWrap);
        const uTreeRes = PREFABS.buildCanonicalChronoCallTree3D(uWrap, {
          theme: 'userspace',
          trunkX: hasSo ? T7_UTREE_X : T7_KTRIG_X,
          yTop: 9.0,
          yBot: -4.0,
          minSpan: 8.5,
          stepPitch: 5.5,
          minTrunkH: 18.0,
          trunkPadBot: 2.0,
          trunkPadTop: 2.0,
          hdrY: 14.60,
          hdrDx: 1.8,
          hdrW: 4.0,
          hdrNodeId: 't7_utree_hdr',
          nodeIdPrefix: 't7_utree_',
          headerLabel: callerProf.headerLabel || '上层App树\n(Userspace)',
          headerMeta: {
            title: '独立上层应用调用树 (UserspaceCallTree3D)',
            pills: [['purple', '位于最左侧'], ['green', hasSo ? 'App → .so链表' : 'App → 直接入口']],
            desc: callerProf.summary,
            loc: (trigSteps[0] && trigSteps[0].loc) || 'packages/'
          },
          steps: uSteps,
          arcs: uArcs
        }, addLabel);
        registerT7DraggableGroup(uWrap, 'utree');
        const uTail = (uTreeRes && uTreeRes.leafMeshes[uTreeRes.leafMeshes.length - 1]) || null;

        if (hasSo) {
          const soLibs = (callerProf.libs || []).map((lb, li) => ({
            shortName: lb.shortName,
            kind: lb.kind,
            meta: {
              title: lb.badge || lb.shortName,
              pills: [[lb.kind === 'bridge' ? 'amber' : 'purple', '跨项目 .so 共享库'], ['blue', `第 ${li + 1} 跳`]],
              desc: lb.desc || '',
              kv: { '所属链路': callerProf.summary, '进入目标': callerProf.targetLabel },
              loc: lb.loc || ''
            }
          }));
          const soWrap = new THREE.Group();
          t7MountGroup.add(soWrap);
          const soListRes = PREFABS.buildCrossLibLinkedList3D(soWrap, {
            cx: T7_SOLIST_CX,
            cy: T7_SOLIST_CY,
            headLabel: callerProf.headLabel,
            headMeta: {
              title: `${callerProf.headLabel} → 跨项目 .so 调用链表起点`,
              pills: [['green', '上层入口头结点 H'], ['purple', `${soLibs.length} 个关联 .so`]],
              desc: callerProf.summary,
              loc: (trigSteps[0] && trigSteps[0].loc) || 'packages/'
            },
            headerLabel: '跨项目.so链表\n(LinkedList3D)',
            headerMeta: {
              title: '跨多个 .so 共享库的 3D 链表调用模型',
              pills: [['purple', '1:1 复用 LinkedList1DStrip3D'], ['amber', callerProf.targetLabel]],
              desc: '竖向布置于右侧调用树左侧：串联实测存在的 .so 动态库跳链并接入右侧代码调用树！',
              loc: 'packages/'
            },
            libs: soLibs
          }, addLabel);
          registerT7DraggableGroup(soWrap, 'solist');
          if (uTail && soListRes && soListRes.headMesh) {
            makeArchedBridgePipe(uTail, soListRes.headMesh, 0xc084fc, 0.055, 1.8);
          }
          if (soListRes && soListRes.tailMesh && firstKernelMesh) {
            makeArchedBridgePipe(soListRes.tailMesh, firstKernelMesh, 0xfbbf24, 0.062, 2.2);
          }
        } else if (uTail && firstKernelMesh) {
          makeArchedBridgePipe(uTail, firstKernelMesh, 0xc084fc, 0.058, 2.0);
        }
      } else {
        // Pure Kernel / Hardware IRQ / Internal Caller Trigger Tree — NO Userspace App Tree, NO .so list!
        const trigBadge = callerProf.kind === 'kernel_irq'
          ? 'HW中断机制 (无App调用)'
          : (callerProf.kind === 'kernel_bus_probe'
            ? 'Platform Bus 匹配 (无App调用)'
            : (callerProf.kind === 'kernel_initcall' ? 'Kernel Initcall (无App调用)' : '内部源码调用 (无App调用)'));
        const kOrigSteps = trigSteps.map((ks, ki) => ({
          nodeId: `t7_ktrig_${ki}`,
          lbl: ks.lbl,
          depth: ks.depth || 0,
          meta: {
            title: `真实触发起源 (${trigBadge}): ${ks.lbl}`,
            pills: [['green', trigBadge], ['blue', ks.loc || 'kernel']],
            desc: ks.desc || callerProf.summary,
            kv: { '触发类型': callerProf.kind, '目标': callerProf.targetLabel },
            loc: ks.loc || 'kernel'
          }
        }));
        const kOrigArcs = kOrigSteps.length >= 2 ? kOrigSteps.slice(0, -1).map((_, i) => ({ from: i, to: i + 1, kind: 'direct', isLit: true })) : [];
        const ktWrap = new THREE.Group();
        t7ChainGroup.add(ktWrap);
        const ktRes = PREFABS.buildCanonicalChronoCallTree3D(ktWrap, {
          theme: 'kernel_trigger',
          trunkX: T7_KTRIG_X,
          yTop: 9.0,
          yBot: -4.0,
          minSpan: 8.5,
          stepPitch: 5.5,
          minTrunkH: 18.0,
          trunkPadBot: 2.0,
          trunkPadTop: 2.0,
          hdrY: 14.60,
          hdrDx: 1.8,
          hdrW: 4.4,
          hdrNodeId: 't7_ktrig_hdr',
          nodeIdPrefix: 't7_ktrig_',
          headerLabel: callerProf.headerLabel,
          headerMeta: {
            title: `真实触发起源: ${trigBadge}`,
            pills: [['green', '0 用户态 App 伪造'], ['amber', callerProf.kind]],
            desc: callerProf.summary,
            loc: (trigSteps[0] && trigSteps[0].loc) || f.path
          },
          steps: kOrigSteps,
          arcs: kOrigArcs
        }, addLabel);
        registerT7DraggableGroup(ktWrap, 'ktrig');
        const ktTail = (ktRes && ktRes.leafMeshes[ktRes.leafMeshes.length - 1]) || null;
        if (ktTail && firstKernelMesh) {
          makeArchedBridgePipe(ktTail, firstKernelMesh, 0x34d399, 0.060, 2.0);
        }
      }
    }

    return { treeRes: kTreeRes, activeLeafMesh, curBeat, callerProf };
  }

  // -----------------------------------------------------------------
  // ZONES 2 & 3 (CENTER-LEFT & CENTER-RIGHT):
  // FULL-SCALE 1:1 REUSED MODELS MATCHING TAB 1 / TAB 2 / TAB 4!
  // -----------------------------------------------------------------
  function buildMountedBays(chain, beat, activeLeafMesh) {
    const st = (beat && beat.modelState) || {};
    const leftMounts = (chain.mounts || []).filter(m => m !== 'shell');
    const hasVfs = leftMounts.includes('vfs') || !!st.vfs;
    const hasAnon = leftMounts.includes('anon') || !!st.anon;
    const hasCdev = leftMounts.includes('cdev_map') || !!st.cdev;
    const hasXa = leftMounts.includes('xarray') || !!(st.xa || st.xarray);
    const hasList = leftMounts.includes('list') || !!st.list;
    const hasWood = leftMounts.includes('devtmpfs_tree') || !!st.wood;
    const hasGenPool = leftMounts.includes('genpool') || !!st.genpool;
    const hasProcfs = leftMounts.includes('procfs_sys') || !!st.procfs;
    const usingBeatFn = !curSelectedFnKey || curSelectedFnKey === (beat && beat.funcKey);
    const objectsList = usingBeatFn
      ? ((beat && Array.isArray(beat.objects)) ? beat.objects : ((st.obj && st.obj.items) || []))
      : deriveObjectsFromFuncCode(FUNCS[curSelectedFnKey]);
    const builtRefs = {};

    // Dynamic Collision-Free 4-Bay Slot Allocator across Zone 2 (cx=-5.1) & Zone 3 (cx=+5.7):
    // Guarantees zero overlaps while ensuring code-created allocators, dirs/files/links & heap allocs ALWAYS render in 3D!
    let z2U = false, z2L = false, z3U = false, z3L = false;
    const takeZ2 = preferUpper => {
      if (preferUpper) {
        if (!z2U) { z2U = true; return 5.4; }
        if (!z2L) { z2L = true; return -8.3; }
      } else {
        if (!z2L) { z2L = true; return -8.3; }
        if (!z2U) { z2U = true; return 5.4; }
      }
      return null;
    };

    if (hasVfs && PREFABS.buildMatureVfsTripleMatrix3D) {
      const cy = takeZ2(true);
      if (cy !== null) {
        builtRefs.vfs = PREFABS.buildMatureVfsTripleMatrix3D(t7MountGroup, {
          cx: T7_VFS_CX, cy, scale: 1.0, state: st.vfs || { stage: 'none' }
        }, addLabel);
        registerT7DraggableGroup(builtRefs.vfs.group, 'vfs');
      }
    }

    if (hasCdev && PREFABS.buildMatureCdevMapRack3D) {
      z3U = true;
      builtRefs.cdev_map = PREFABS.buildMatureCdevMapRack3D(t7MountGroup, {
        cx: T7_MAP_X, cy: 5.4, scale: 1.0, state: st.cdev || { mode: 'none' }
      }, addLabel);
      registerT7DraggableGroup(builtRefs.cdev_map.group, 'cdev_map');
    }

    if (hasGenPool && PREFABS.buildMatureGenPoolMemory3D) {
      const gpCy = takeZ2(hasAnon || hasList || hasWood);
      if (gpCy !== null) {
        builtRefs.genpool = PREFABS.buildMatureGenPoolMemory3D(t7MountGroup, {
          cx: T7_VFS_CX, cy: gpCy, scale: 1.0, state: st.genpool || { mode: 'genpool' }
        }, addLabel);
        registerT7DraggableGroup(builtRefs.genpool.group, 'genpool');
      }
    }

    if (hasAnon && PREFABS.buildMatureAnonInodes3D) {
      const anonCy = takeZ2(false);
      if (anonCy !== null) {
        builtRefs.anon = PREFABS.buildMatureAnonInodes3D(t7MountGroup, {
          cx: T7_VFS_CX, cy: anonCy, scale: 1.0, state: st.anon || { state: 'idle' }
        }, addLabel);
        registerT7DraggableGroup(builtRefs.anon.group, 'anon');
      }
    }

    if (hasList && PREFABS.buildMatureLinkedList1D3D) {
      const listCy = takeZ2(false);
      if (listCy !== null) {
        builtRefs.list = PREFABS.buildMatureLinkedList1D3D(t7MountGroup, {
          cx: T7_VFS_CX, cy: listCy, scale: 1.0, state: st.list || { nodes: [], litIdx: -1 }
        }, addLabel);
        registerT7DraggableGroup(builtRefs.list.group, 'list');
      }
    }

    if (hasWood && PREFABS.buildMatureDevtmpfsWoodTree3D) {
      const woodCy = takeZ2(false);
      if (woodCy !== null) {
        builtRefs.devtmpfs_tree = PREFABS.buildMatureDevtmpfsWoodTree3D(t7MountGroup, {
          cx: T7_VFS_CX, cy: woodCy, scale: 1.0, state: st.wood || { stage: 'req' }
        }, addLabel);
        registerT7DraggableGroup(builtRefs.devtmpfs_tree.group, 'devtmpfs_tree');
      }
    }

    if (hasProcfs && PREFABS.buildMatureProcSysFsTree3D) {
      const pCy = takeZ2(!z2U);
      if (pCy !== null) {
        builtRefs.procfs_sys = PREFABS.buildMatureProcSysFsTree3D(t7MountGroup, {
          cx: T7_VFS_CX, cy: pCy, scale: 1.0, state: st.procfs || { nodes: [], links: [] }
        }, addLabel);
        registerT7DraggableGroup(builtRefs.procfs_sys.group, 'procfs_sys');
      }
    }

    if (hasXa && PREFABS.buildMatureXArrayRack3D) {
      const xaCy = !z3L ? (z3L = true, -8.3) : (z3U = true, 5.4);
      builtRefs.xarray = PREFABS.buildMatureXArrayRack3D(t7MountGroup, {
        cx: T7_MAP_X, cy: xaCy, scale: 1.0, state: st.xa || st.xarray || { slots: 4, litIdx: -1 }
      }, addLabel);
      registerT7DraggableGroup(builtRefs.xarray.group, 'xarray');
    }

    // Mount KernelObjectLedger3D into any remaining free Bay (3U -> 3L -> 2L -> 2U) whenever objectsList exists!
    const hasFreeBay = !z3U || !z3L || !z2L || !z2U;
    if (objectsList.length && hasFreeBay && PREFABS.buildMatureKernelObjectLedger3D) {
      let objCfg;
      if (!z3U) { z3U = true; objCfg = { cx: T7_MAP_X, cy: 5.4, compact: true, height: z3L ? 14.0 : 14.0 }; }
      else if (!z3L) { z3L = true; objCfg = { cx: T7_MAP_X, cy: -8.3, compact: true, height: 8.5 }; }
      else if (!z2L) { z2L = true; objCfg = { cx: T7_VFS_CX, cy: -8.3, compact: false, height: 9.4 }; }
      else { z2U = true; objCfg = { cx: T7_VFS_CX, cy: 5.4, compact: false, height: 9.4 }; }
      builtRefs.obj = PREFABS.buildMatureKernelObjectLedger3D(t7MountGroup, Object.assign(objCfg, {
        scale: 1.0,
        state: {
          hdrLabel: (st.obj && st.obj.hdrLabel) || '本拍软件造物台\n(内存/池/目录/链接)',
          items: objectsList,
          loc: (beat && FUNCS[beat.funcKey] && `${FUNCS[beat.funcKey].file}:${FUNCS[beat.funcKey].line}`) || ''
        }
      }), addLabel);
      registerT7DraggableGroup(builtRefs.obj.group, 'obj');
    }

    // Cross-domain glowing 3D bridge pipes (world-space endpoints via getWorldPosition!)
    if (builtRefs.vfs && builtRefs.cdev_map && st.vfs && st.vfs.stage !== 'none' && st.vfs.stage !== 'class_only') {
      const targetCdev = (st.cdev && (st.cdev.mode === 'misc10' || st.cdev.lit === 'misc10') && builtRefs.cdev_map.miscMesh)
        ? builtRefs.cdev_map.miscMesh
        : builtRefs.cdev_map.probeAnchorMesh;
      makeArchedBridgePipe(builtRefs.vfs.inodeAnchorMesh, targetCdev, 0x38bdf8, 0.055, 2.2);
      if (st.vfs.stage === 'fops_swapped') {
        makeArchedBridgePipe(builtRefs.cdev_map.fopsCapMesh, builtRefs.vfs.fileAnchorMesh, 0x10b981, 0.055, 2.8);
      }
    }
    if (builtRefs.genpool && builtRefs.cdev_map && st.genpool && st.genpool.botLeftActive) {
      makeArchedBridgePipe(builtRefs.genpool.focusMesh, builtRefs.cdev_map.probeAnchorMesh, 0x34d399, 0.052, 2.4);
    }
    if (builtRefs.genpool && builtRefs.anon && st.anon && (st.anon.state === 'allocating' || st.anon.state === 'dmabuf_ready')) {
      makeArchedBridgePipe(builtRefs.genpool.chunkMesh || builtRefs.genpool.focusMesh, builtRefs.anon.file2Mesh, 0xfbbf24, 0.052, 2.2);
    }
    if (builtRefs.procfs_sys && builtRefs.obj) {
      makeArchedBridgePipe(builtRefs.procfs_sys.focusMesh, builtRefs.obj.focusMesh, 0x38bdf8, 0.048, 2.0);
    }
    if (builtRefs.cdev_map && builtRefs.xarray) {
      makeArchedBridgePipe(builtRefs.cdev_map.fopsCapMesh, builtRefs.xarray.activeSlotMesh, 0xa78bfa, 0.055, 2.2);
    }
    if (builtRefs.vfs && builtRefs.xarray && !builtRefs.cdev_map && st.vfs && st.vfs.stage === 'fops_swapped') {
      makeArchedBridgePipe(builtRefs.vfs.fileAnchorMesh, builtRefs.xarray.activeSlotMesh, 0xa78bfa, 0.055, 2.2);
    }
    if (builtRefs.xarray && builtRefs.anon) {
      makeArchedBridgePipe(builtRefs.xarray.activeSlotMesh, builtRefs.anon.allocMesh, 0xc084fc, 0.055, 2.2);
    }
    if (builtRefs.devtmpfs_tree && builtRefs.vfs) {
      makeArchedBridgePipe(builtRefs.devtmpfs_tree.trunk, builtRefs.vfs.dentryAnchorMesh, 0x0ea5e9, 0.055, 2.2);
    }
    if (builtRefs.list && builtRefs.anon && st.anon && st.anon.state === 'dmabuf_ready') {
      makeArchedBridgePipe(builtRefs.list.slots[0] || builtRefs.list.headMesh, builtRefs.anon.file2Mesh, 0xfbbf24, 0.055, 2.0);
    }

    // Active Tree Leaf -> Primary Target 3D Pipe (honors explicit beat.focusBay first!)
    if (activeLeafMesh) {
      let targetAnchor = null;
      const fb = beat && beat.focusBay;
      if (fb === 'genpool' && builtRefs.genpool) targetAnchor = builtRefs.genpool.focusMesh;
      else if (fb === 'procfs' && builtRefs.procfs_sys) targetAnchor = builtRefs.procfs_sys.focusMesh;
      else if (fb === 'obj' && builtRefs.obj) targetAnchor = builtRefs.obj.focusMesh;
      else if (fb === 'list' && builtRefs.list) targetAnchor = builtRefs.list.slots[st.list && st.list.litIdx >= 0 ? st.list.litIdx : 0] || builtRefs.list.headMesh;
      else if (fb === 'xarray' && builtRefs.xarray) targetAnchor = builtRefs.xarray.activeSlotMesh;
      else if (fb === 'cdev_map' && builtRefs.cdev_map) targetAnchor = (st.cdev && (st.cdev.mode === 'misc10' || st.cdev.lit === 'misc10' || st.cdev.lit === 'misc') && builtRefs.cdev_map.miscMesh) ? builtRefs.cdev_map.miscMesh : builtRefs.cdev_map.probeAnchorMesh;
      else if (fb === 'vfs' && builtRefs.vfs) targetAnchor = builtRefs.vfs.dentryAnchorMesh;
      else if (fb === 'anon' && builtRefs.anon) targetAnchor = builtRefs.anon.file2Mesh;

      if (!targetAnchor) {
        targetAnchor = (builtRefs.genpool && st.genpool && st.genpool.lit)
          ? builtRefs.genpool.focusMesh
          : ((builtRefs.procfs_sys && st.procfs)
            ? builtRefs.procfs_sys.focusMesh
            : ((builtRefs.cdev_map && st.cdev && (st.cdev.lit === 'reserve' || st.cdev.lit === 'pillar0' || st.cdev.lit === 'misc'))
              ? ((st.cdev.lit === 'misc' && builtRefs.cdev_map.miscMesh) ? builtRefs.cdev_map.miscMesh : builtRefs.cdev_map.probeAnchorMesh)
              : ((builtRefs.list && (st.list && st.list.scanning || (st.list && st.list.litIdx >= 0)))
                ? (builtRefs.list.slots[st.list.litIdx] || builtRefs.list.headMesh)
                : (builtRefs.anon && st.anon && (st.anon.state === 'allocating' || st.anon.state === 'dmabuf_ready' || st.anon.ioctlLit)
                  ? builtRefs.anon.file2Mesh
                  : (builtRefs.obj ? builtRefs.obj.focusMesh
                    : (builtRefs.vfs ? builtRefs.vfs.dentryAnchorMesh
                      : (builtRefs.xarray ? builtRefs.xarray.activeSlotMesh
                        : (builtRefs.cdev_map ? builtRefs.cdev_map.probeAnchorMesh : null))))))));
      }
      if (targetAnchor) makeArchedBridgePipe(activeLeafMesh, targetAnchor, 0xfde047, 0.06, 2.6);
      if (builtRefs.obj && targetAnchor !== builtRefs.obj.focusMesh) {
        makeArchedBridgePipe(activeLeafMesh, builtRefs.obj.focusMesh, 0x34d399, 0.044, 2.1);
      }
    }

    // Zone 4 (Far Right): EXACT Tab 1 Full-Height LiveKernelStateShell3D (12.6 x 24.4 x 0.66)!
    const shellHdrBar = makeBox(T7_SHELL_W, 0.24, 0.28, 0x16a34a, 0x4ade80, 0.96);
    shellHdrBar.position.set(T7_SHELL_X, 14.60, 0);
    t7ShellGroup.add(shellHdrBar);
    addLabel(shellHdrBar, '外部可见视图\n(/dev·/sys·/proc)', 't4-layer-tag shell-tag', {
      title: 'LiveKernelStateShell3D · 与当前执行步 1:1 同步',
      pills: [['green', 'devtmpfs + sysfs + /proc'], ['amber', '+新增 / ~修改 / -删除']],
      desc: '每推进一个执行节拍，本步新增条目以醒目绿色 [+ ★本步新增] 高亮、修改项以琥珀色 [~] 高亮、销毁项以红色 [-] 划线标出！',
      loc: 'drivers/base/devtmpfs.c · fs/proc'
    }, { nodeId: 't7_shell_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const shellSlab = makeBox(T7_SHELL_W, T7_SHELL_H, T7_SHELL_D, 0x05131f, 0x22c55e, 0.94);
    shellSlab.position.set(T7_SHELL_X, T7_SHELL_Y, 0);
    t7ShellGroup.add(shellSlab);
    t7ShellMesh = shellSlab;

    const shellCap = makeBox(T7_SHELL_W + 0.18, 0.34, T7_SHELL_D + 0.12, 0x22c55e, 0x4ade80, 0.98);
    shellCap.position.set(T7_SHELL_X, T7_SHELL_Y + T7_SHELL_H * 0.5 + 0.22, 0);
    t7ShellGroup.add(shellCap);
    registerT7DraggableGroup(t7ShellGroup, 'shell');

    updateT7ShellCard(chain, curBeatIdx);

    // Bottom Zone: ActiveParamsRack3D (3D card chassis + 1:1 camera-locked #t7-live-params-card!)
    const paramsBack = makeBox(T7_PARAMS_W, T7_PARAMS_H, T7_PARAMS_D, 0x080f1e, 0xf59e0b, 0.94);
    paramsBack.position.set(T7_PARAMS_CX, T7_PARAMS_CY, 0);
    t7ParamsGroup.add(paramsBack);
    t7ParamsMesh = paramsBack;

    const paramsTopBar = makeBox(T7_PARAMS_W + 0.16, 0.24, T7_PARAMS_D + 0.12, 0xd97706, 0xfef08a, 0.98);
    paramsTopBar.position.set(T7_PARAMS_CX, T7_PARAMS_CY + T7_PARAMS_H * 0.5 + 0.18, 0);
    t7ParamsGroup.add(paramsTopBar);

    const activeFk = (curSelectedFnKey && FUNCS[curSelectedFnKey]) ? curSelectedFnKey : (beat && beat.funcKey);
    const chainNode = (chain.nodes && beat && chain.nodes[beat.activeNodeIdx]) || (chain.nodes && chain.nodes[0]);
    const liveParams = enrichParamsForFuncKey(activeFk, chainNode && chainNode.params);
    const pCubes = [];
    const pCount = Math.max(1, liveParams.length);
    const pStep = Math.min(11.0, (T7_PARAMS_W - 8.0) / Math.max(1, pCount));
    const pStartX = T7_PARAMS_CX - ((pCount - 1) * pStep) * 0.5;
    for (let pi = 0; pi < pCount; pi++) {
      const cb = makeBox(1.1, 0.28, 0.58, 0xf59e0b, 0xfde047, 0.96);
      cb.position.set(pStartX + pi * pStep, T7_PARAMS_CY + T7_PARAMS_H * 0.5 + 0.26, 0.05);
      t7ParamsGroup.add(cb);
      pCubes.push(cb);
    }
    registerT7DraggableGroup(t7ParamsGroup, 'params');
    if (activeLeafMesh) {
      makeArchedBridgePipe(activeLeafMesh, pCubes[0] || paramsTopBar, 0xfbbf24, 0.052, 2.2);
    }
    updateT7LiveParamsCard(chain, curBeatIdx, liveParams, activeFk);
  }

  function deriveObjectsFromFuncCode(srcRec) {
    if (!srcRec || !Array.isArray(srcRec.lines)) return [];
    const code = srcRec.lines.map(r => r[1]).join('\n');
    const loc = `${srcRec.file}:${srcRec.line}`;
    const out = [];
    const pushIf = (re, op, cat, name, detail) => {
      if (re.test(code) && !out.some(x => x.name === name)) {
        out.push({ op, cat, name, detail, loc });
      }
    };
    pushIf(/\b(kzalloc|kmalloc|kcalloc|kvzalloc|kmalloc_array)\b/, '+', 'MEM', 'slab/堆内存分配', `${srcRec.fn}() 申请动态结构体或数组缓存`);
    pushIf(/\bkasprintf\b/, '+', 'MEM', 'kasprintf 动态字符串', `${srcRec.fn}() 格式化生成堆/设备名称字符串`);
    pushIf(/\bgen_pool_create\b/, '+', 'POOL', 'gen_pool_create()', '创建物理地址池管理器');
    pushIf(/\bgen_pool_add\b/, '+', 'POOL', 'gen_pool_add(chunk)', '注册 reserved_mem 物理chunk与位图');
    pushIf(/\bgen_pool_alloc\b/, '~', 'POOL', 'gen_pool_alloc()', '从位图划拨连续物理页块');
    pushIf(/\bgen_pool_free\b/, '-', 'POOL', 'gen_pool_free()', '清空位图归还物理段至 gen_pool');
    pushIf(/\b(sg_alloc_table|sg_set_page)\b/, '+', 'SG', 'sg_table + scatterlist', '构造物理散聚页段表');
    pushIf(/\bcma_alloc\b/, '+', 'CMA', 'cma_alloc() 连续页框', '从 CMA 保留区划拨物理连续页');
    pushIf(/\b(xa_alloc|xa_store)\b/, '+', 'XA', 'XArray 写入索引', '插入 minor 或 pfn 键值映射');
    pushIf(/\bxa_erase\b/, '-', 'XA', 'xa_erase() 擦除槽位', '移除 XArray 索引项');
    pushIf(/\b(list_add|list_add_tail)\b/, '+', 'LIST', 'list_add 挂入全局链表', '串联结构体 list_head 节点');
    pushIf(/\blist_del\b/, '-', 'LIST', 'list_del 摘除节点', '从双向链表解除挂接');
    pushIf(/\b(kref_init|kref_get|get_dma_buf)\b/, '+', 'REF', 'kref/引用计数初始化/递增', '持强引用防止对象提前释放');
    pushIf(/\b(kref_put|dma_buf_put|fput)\b/, '~', 'REF', 'kref_put/put 递减计数', '归零后触发 release 回收路径');
    pushIf(/\b(misc_register|device_create|vfs_mknod|umap_entry_register)\b/, '+', 'FS', '注册 /dev 或 /proc 节点', '生成文件系统节点与 sysfs/procfs 元数据');
    pushIf(/\b(dma_buf_export|dma_buf_getfile|dma_buf_fd|fd_install)\b/, '+', 'FD', 'dma_buf + anon_inode + fd', '封装 dmabuf 与伪文件并安装至 fdtable');
    pushIf(/\b(kfree|kvfree|device_destroy|cdev_del|umap_exit)\b/, '-', 'FREE', '销毁对象与释放内存', '逆序清理内核结构并归还 slab 内存');
    return out.slice(0, 5);
  }

  function updateT7LiveParamsCard(chain, beatIdx, liveParams, activeFk) {
    const card = document.getElementById('t7-live-params-card');
    if (!card) return;
    const beat = (chain && chain.beats && chain.beats[beatIdx]) || (chain && chain.beats && chain.beats[0]);
    const srcRec = (activeFk && FUNCS[activeFk]) || null;
    const fnDisplay = srcRec ? `${srcRec.fn}()` : ((beat && beat.func) || '');
    const lblDisplay = (beat && beat.label) || fnDisplay;

    const usingBeatFunc = !curSelectedFnKey || curSelectedFnKey === (beat && beat.funcKey);
    const fxObjs = usingBeatFunc
      ? ((beat && Array.isArray(beat.objects)) ? beat.objects : ((beat && beat.modelState && beat.modelState.obj && beat.modelState.obj.items) || []))
      : deriveObjectsFromFuncCode(srcRec);
    const fxOpMap = { '+': ['+增', 'add'], '~': ['~改', 'mod'], '?': ['?查', 'qry'], '-': ['-删', 'del'] };
    const fxColHtml = fxObjs.length
      ? `<div class="t7-lp-col t7-lp-fx" title="当前代码拍实时生成的内存/池/目录/文件/链接/销毁对象">
          <div class="t7-fx-hdr">⚡ 本拍实造 / 变更物 (${fxObjs.length}项)</div>
          <div class="t7-fx-list">${fxObjs.slice(0, 6).map(it => {
            const [lbl, cls] = fxOpMap[it.op] || fxOpMap['+'];
            return `<div class="t7-fx-row" title="${escHtml(it.detail || it.name)}"><span class="t7-fx-op ${cls}">${lbl}</span><span class="t7-fx-nm">[${escHtml(it.cat || 'OBJ')}] ${escHtml(it.name)}</span></div>`;
          }).join('')}</div>
        </div>`
      : '';

    const colsHtml = (liveParams && liveParams.length)
      ? liveParams.map((p, idx) => {
          const ms = resolveParamMembers(p);
          const mHtml = ms.length
            ? `<div class="t7-lp-mems">${ms.slice(0, 5).map(m =>
                `<div class="t7-lp-mrow"><span class="t7-lp-mk">.${escHtml(m[0])}</span><span class="t7-lp-mv" title="${escHtml(m[1] + ': ' + m[2])}">${escHtml(m[2] || m[1])}</span></div>`
              ).join('')}${ms.length > 5 ? `<div class="t7-lp-mrow"><span class="t7-lp-mk">…</span><span class="t7-lp-mv">共 ${ms.length} 成员 (双击看全)</span></div>` : ''}</div>`
            : (p.note ? `<div class="t7-lp-mems"><div class="t7-lp-mrow"><span class="t7-lp-mk">说明</span><span class="t7-lp-mv">${escHtml(p.note)}</span></div></div>` : '');
          return `<div class="t7-lp-col" data-lpidx="${idx}" title="双击固定完整参数详情">
            <div class="t7-lp-sig"><span class="tp">${escHtml(p.type)}</span> <span class="nm">${escHtml(p.name)}</span> = <span class="vl">${escHtml(p.val)}</span></div>
            ${mHtml}
          </div>`;
        }).join('')
      : `<div class="t7-lp-col"><div class="t7-lp-sig"><span class="tp">(void)</span> <span class="nm">${escHtml(fnDisplay)}</span> — 无入参 (init/空参回调)</div></div>`;

    card.innerHTML = `
      <div class="t7-lp-head">
        <span>📦 实参 &amp; 实造: <span style="color:#fff;">${escHtml(lblDisplay)} · ${escHtml(fnDisplay)}</span></span>
        <span class="t7-lp-sub">${liveParams ? liveParams.length : 0}入参·${fxObjs.length}造物 (单击同步·双击固定)</span>
      </div>
      <div class="t7-lp-main"><div class="t7-lp-grid">${colsHtml}</div>${fxColHtml}</div>`;

    card.querySelectorAll('.t7-lp-col[data-lpidx]').forEach(el => {
      const p = liveParams[parseInt(el.dataset.lpidx, 10)];
      if (!p) return;
      const ms = resolveParamMembers(p);
      const locStr = srcRec ? `${srcRec.file}:${srcRec.line}-${srcRec.endLine}` : '';
      const pMeta = {
        title: `参数 ${p.type} ${p.name}`,
        pills: [['amber', p.val], ...(p.structId ? [['blue', `struct ${p.structId}`]] : [])],
        desc: p.note || `${fnDisplay} 传入参数成员与当前拍实测值`,
        params: [p],
        loc: locStr
      };
      el.addEventListener('click', ev => {
        ev.stopPropagation();
        if (t7ClickTimer) clearTimeout(t7ClickTimer);
        t7ClickTimer = setTimeout(() => {
          t7ClickTimer = null;
          inspectMeta({
            title: pMeta.title, pills: pMeta.pills, desc: pMeta.desc,
            kv: Object.fromEntries(ms.map(m => [`->${m[0]} (${m[1]})`, m[2]])),
            structId: p.structId || null, loc: locStr
          }, null);
        }, 185);
      });
      if (bridge.tooltipEl) {
        el.addEventListener('dblclick', ev => {
          ev.stopPropagation();
          if (t7ClickTimer) { clearTimeout(t7ClickTimer); t7ClickTimer = null; }
          if (bridge.togglePinTooltip) bridge.togglePinTooltip('t7livep:' + p.name, () => window._showT7Tooltip(pMeta, ev, false, true));
        });
      }
    });
  }

  // -----------------------------------------------------------------
  // SHELL TERMINAL WITH EXPLICIT + AUTOMATIC PREV-BEAT DIFF HIGHLIGHT!
  // Ensures EVERY newly added/modified line on each step visibly pops!
  // -----------------------------------------------------------------
  function normShellText(txt) {
    return String(txt || '')
      .replace(/^[+\-~!]\s*/, '')
      .replace(/\s*\[★本步新增\]\s*$/, '')
      .trim();
  }

  function classifyShellLine(txt, prevNormSet, hasExplicitDiff) {
    const raw = String(txt || '');
    const t = raw.trim();
    if (!t) return [raw, 't4-sh-line'];
    if (t.startsWith('+')) return [raw, 't4-sh-line t4-sh-add'];
    if (t.startsWith('~')) return [raw, 't4-sh-line t4-sh-mod'];
    if (t.startsWith('-') && !t.startsWith('---')) return [raw, 't4-sh-line t4-sh-del'];
    if (t.startsWith('!')) return [raw, 't4-sh-line t4-sh-del'];
    const isDim = (t.includes('尚无') || t.includes('尚未') || t.includes('等待') || t.includes('空') || t.includes('不变') || t.includes('保持') || t.includes('保留') || t.includes('仍'));
    if (isDim) return [raw, 't4-sh-line t4-sh-dim'];

    // Only auto-promote diffs when the beat didn't specify explicit +/-/~ markers
    if (!hasExplicitDiff) {
      const norm = normShellText(t);
      const extraDirs = window.TAB7_PURE_DIR_HEADERS || [];
      const isPureDirHeader = t === '/dev/' || t === '/dev/dma_heap/' || t === '/sys/class/dma_heap/' || extraDirs.includes(t) || (/^\/(?:dev|sys|proc)\/[\w./-]*\/$/.test(t) && !t.includes(' '));
      if (!isPureDirHeader && prevNormSet && !prevNormSet.has(norm)) {
        return [`+ ${raw}`, 't4-sh-line t4-sh-add'];
      }
      if (!isPureDirHeader && !prevNormSet && (t.includes('★') || t.includes('=') || t.includes('kref=') || t.includes('→') || t.includes('['))) {
        return [`~ ${raw}`, 't4-sh-line t4-sh-mod'];
      }
    }
    return [raw, 't4-sh-line'];
  }

  function updateT7ShellCard(chain, beatIdx) {
    const sc = document.getElementById('t7-shell-card');
    if (!sc) return;
    const beats = (chain && chain.beats) || [];
    const beat = beats[beatIdx] || beats[0];
    const prevBeat = beatIdx > 0 ? beats[beatIdx - 1] : null;
    const prevSh = (prevBeat && prevBeat.modelState && prevBeat.modelState.shell) || null;
    const sh = (beat && beat.modelState && beat.modelState.shell) || { badge: '运行实态', dev: [], sys: [], proc: [] };
    const allCur = [...(sh.dev || []), ...(sh.sys || []), ...(sh.proc || [])];
    const hasExplicitDiff = allCur.some(l => /^[+~!]/.test(String(l).trim()) || (String(l).trim().startsWith('-') && !String(l).trim().startsWith('---')));

    const makePrevSet = key => {
      if (!prevSh) return null;
      return new Set((prevSh[key] || []).map(normShellText).filter(Boolean));
    };

    const renderSecLines = (arr, secKey) => {
      if (!arr || !arr.length) return '<div class="t4-sh-line t4-sh-dim">(此域无变更)</div>';
      const prevSet = makePrevSet(secKey);
      return arr.map(s => {
        const [txt, cls] = classifyShellLine(s, prevSet, hasExplicitDiff);
        return `<div class="${cls}">${escHtml(txt)}</div>`;
      }).join('');
    };

    sc.innerHTML = `
      <div class="t4-sh-head">
        <span class="t4-sh-title">外部视图</span>
        <span class="t4-sh-badge ${escHtml(sh.badgeCls || '')}">${escHtml(sh.badge || '')}</span>
      </div>
      <div class="t4-sh-body">
        <div class="t4-sh-sec">
          <div class="t4-sh-cmd">/dev/ (devtmpfs)</div>
          ${renderSecLines(sh.dev, 'dev')}
        </div>
        <div class="t4-sh-sec">
          <div class="t4-sh-cmd">/sys/class/ &amp; /sys/dev/ (sysfs)</div>
          ${renderSecLines(sh.sys, 'sys')}
        </div>
        <div class="t4-sh-sec">
          <div class="t4-sh-cmd">/proc/{devices, self/fd, dma_buf}</div>
          ${renderSecLines(sh.proc, 'proc')}
        </div>
      </div>`;
  }

  // -----------------------------------------------------------------
  // BOTTOM CODE OVERLAY: REAL VERBATIM FULL FUNCTION CODE + PARAM CHIPS
  // -----------------------------------------------------------------
  function renderCodeOverlayAndBanner(chain, beatIdx) {
    const f = getCurFile();
    const capEl = document.getElementById('t7-caption');
    const chipsEl = document.getElementById('t7-tl-chips');
    const ov = document.getElementById('t7-code-overlay');
    const beat = (chain && chain.beats && chain.beats[beatIdx]) || (chain && chain.beats && chain.beats[0]);

    const ucEl = document.getElementById('t7-usercall-strip');
    if (ucEl) ucEl.style.display = 'none';

    if (capEl && chain) capEl.textContent = chain.title;
    if (chipsEl && chain && chain.beats) {
      chipsEl.innerHTML = chain.beats.map((b, i) =>
        `<span class="seq-chip tl-chip ${i === beatIdx ? 'active' : (i < beatIdx ? 'done' : '')}" data-t7chip="${i}">${escHtml(b.label)}</span>`
      ).join('');
      chipsEl.querySelectorAll('[data-t7chip]').forEach(el => {
        el.onclick = () => { stopT7Play(); applyBeat(parseInt(el.dataset.t7chip, 10), null, null); };
      });
    }

    if (!ov || !beat) return;

    const activeFk = (curSelectedFnKey && FUNCS[curSelectedFnKey]) ? curSelectedFnKey : beat.funcKey;
    const srcRec = (activeFk && FUNCS[activeFk]) || null;
    const chainNode = (chain.nodes && chain.nodes[beat.activeNodeIdx]) || (chain.nodes && chain.nodes[0]);
    const liveParams = enrichParamsForFuncKey(activeFk, (srcRec && srcRec.fn === ((chainNode && chainNode.funcKey) ? (FUNCS[chainNode.funcKey] || {}).fn : '')) ? (chainNode && chainNode.params) : null);

    const fileDisplay = srcRec ? `${srcRec.file}:${srcRec.line}-${srcRec.endLine} (${srcRec.lines.length}行)` : (beat.file || f.path);
    const fnDisplay = srcRec ? `${srcRec.fn}()` : beat.func;
    const sigDisplay = srcRec ? srcRec.sig : (beat.sig || beat.func);

    document.getElementById('t7-code-path').textContent = '📁 ' + fileDisplay;
    document.getElementById('t7-code-func').textContent = fnDisplay;

    const sigEl = document.getElementById('t7-sig-strip');
    if (sigEl) {
      sigEl.innerHTML = '<strong>签名:</strong> <code>' + escHtml(sigDisplay) + '</code>';
      sigEl.style.display = 'block';
    }

    const pStrip = document.getElementById('t7-param-strip');
    if (pStrip) {
      pStrip.style.display = 'none';
    }

    const usingBeatFunc = !curSelectedFnKey || curSelectedFnKey === beat.funcKey;
    const hlSet = new Set(usingBeatFunc ? (beat.hl || []) : [srcRec ? srcRec.line : 0]);
    const displayLines = srcRec ? srcRec.lines : (beat.lines || []);
    const noteTxt = usingBeatFunc
      ? beat.note
      : `【完整源码浏览】${fnDisplay} · AST调用: ${srcRec && srcRec.callees && srcRec.callees.length ? srcRec.callees.join(', ') : '叶子函数 (无子调用)'}`;
    document.getElementById('t7-code-note').textContent = '💡 ' + noteTxt;

    const codeLinesEl = document.getElementById('t7-code-lines');
    codeLinesEl.innerHTML = displayLines.map(([ln, code]) => {
      const isHl = hlSet.has(ln);
      return `<div class="tl-cl ${isHl ? 'hl' : ''}"><span class="ln">${isHl ? '▶ ' : ''}${ln}</span><span class="src">${escHtml(code)}</span></div>`;
    }).join('');
    codeLinesEl.style.maxHeight = t7CodeExpanded ? '250px' : '90px';

    const firstHl = codeLinesEl.querySelector('.tl-cl.hl');
    if (firstHl) {
      const boxRect = codeLinesEl.getBoundingClientRect();
      const rowRect = firstHl.getBoundingClientRect();
      const relTop = (rowRect.top - boxRect.top) + codeLinesEl.scrollTop;
      codeLinesEl.scrollTop = Math.max(0, relTop - Math.round(codeLinesEl.clientHeight * 0.35));
    } else {
      codeLinesEl.scrollTop = 0;
    }

    document.getElementById('t7-beat-bar').innerHTML = (chain.beats || []).map((b, i) =>
      `<button class="tl-beat-chip ${i === beatIdx ? 'active' : ''}" data-t7beat="${i}">${escHtml(b.label)}</button>`
    ).join('');
    document.getElementById('t7-beat-bar').querySelectorAll('button').forEach(btn => {
      btn.onclick = () => { stopT7Play(); applyBeat(parseInt(btn.dataset.t7beat, 10), null, null); };
    });
    if (!t7CodeDismissed) ov.style.display = 'block';
    syncT7CameraForOverlay();
  }

  function syncT7CameraForOverlay(force) {
    if (!t7Camera || !t7Controls) return;
    const ov = document.getElementById('t7-code-overlay');
    const ovOpen = !!(ov && ov.style.display !== 'none');
    if (!force && (t7UserCameraDirty || ovOpen === t7CamForCode)) return;
    t7CamForCode = ovOpen;
    if (ovOpen) {
      t7Camera.position.set(-9.8, -2.5, 108.0);
      t7Controls.target.set(-9.8, -2.5, 0.0);
    } else {
      t7Camera.position.set(-9.8, -1.2, 98.0);
      t7Controls.target.set(-9.8, -1.2, 0.0);
    }
    t7Controls.update();
  }

  function applyBeat(beatIdx, fromOutlineFn, fromOutlineFk) {
    const chain = getCurChain();
    const curFile = getCurFile();
    if (!chain || !chain.beats || !chain.beats.length) return;
    curBeatIdx = Math.max(0, Math.min(chain.beats.length - 1, beatIdx));
    if (fromOutlineFn !== undefined) curSelectedFn = fromOutlineFn;
    if (fromOutlineFk !== undefined) curSelectedFnKey = fromOutlineFk;
    const beat = chain.beats[curBeatIdx];
    clearSceneGroups();
    const { activeLeafMesh, callerProf } = buildLeftChronoCallTree(chain, curBeatIdx);
    buildMountedBays(chain, beat, activeLeafMesh);
    renderCodeOverlayAndBanner(chain, curBeatIdx);
    renderExplorerAndOutline();

    const activeFk = (curSelectedFnKey && FUNCS[curSelectedFnKey]) ? curSelectedFnKey : beat.funcKey;
    const srcRec = (activeFk && FUNCS[activeFk]) || null;
    const chainNode = (chain.nodes && chain.nodes[beat.activeNodeIdx]) || (chain.nodes && chain.nodes[0]);
    const params = enrichParamsForFuncKey(activeFk, chainNode && chainNode.params);
    const originKv = (!callerProf)
      ? {}
      : (callerProf.hasUserspaceApp
          ? {
              '上层用户触发 (AST实证)': (callerProf.triggerSteps || []).map(u => u.lbl).join(' → '),
              '跨项目 .so 库链': callerProf.hasSoChain && (callerProf.libs || []).length ? callerProf.libs.map(l => l.badge).join(' → ') : '无中间 .so 跨链（直接调用）'
            }
          : {
              '真实触发起源 (AST实证)': (callerProf.triggerSteps && callerProf.triggerSteps.length)
                ? callerProf.triggerSteps.map(u => u.lbl).join(' → ')
                : '∅ 独立函数 (全仓 Code-Graph 0 上层调用)',
              '上层 App / .so 层': '无 (非用户态调用入口，已严格省略伪造App树)'
            });
    inspectMeta({
      title: (srcRec ? `${srcRec.fn}()` : beat.func) || chain.title,
      pills: [
        ['blue', curFile ? curFile.shortName : 'Tab 7'],
        ['amber', `Beat ${curBeatIdx + 1}/${chain.beats.length}`],
        ...(chain.mountNames || []).map(nm => ['purple', nm])
      ],
      desc: beat.note || chain.title,
      kv: Object.assign(originKv, {
        '所在文件': srcRec ? `${srcRec.file}:${srcRec.line}-${srcRec.endLine}` : (curFile ? curFile.path : ''),
        '函数签名': (srcRec && srcRec.sig) || beat.sig || '',
        'AST 上层 callers': (srcRec && srcRec.callers && srcRec.callers.length)
          ? srcRec.callers.join(' · ')
          : ((srcRec && srcRec.fn && AST_CALLERS_MAP[srcRec.fn] && AST_CALLERS_MAP[srcRec.fn].length)
            ? AST_CALLERS_MAP[srcRec.fn].join(' · ')
            : (callerProf ? callerProf.kind : 'standalone')),
        'AST 直接 calls': (srcRec && srcRec.callees && srcRec.callees.length) ? srcRec.callees.join(', ') : '叶子函数',
        '同台挂载模型': (chain.mountNames || []).join(' + ')
      }, formatParamsForKv(params)),
      loc: srcRec ? `${srcRec.file}:${srcRec.line}-${srcRec.endLine}` : (beat.file || ''),
      code: srcRec ? srcRec.lines.map(([ln, c]) => `${ln}: ${c}`).join('\n') : '',
      triggers: '悬停左侧时序调用树叶、左边大纲或下方入参胶囊可随时展开参数成员与实测值；右侧 Shell 绿色/琥珀高亮显示当前执行步增量变化。'
    }, null);
  }

  function selectFile(fileId) {
    stopT7Play();
    const f = FILES.find(x => x.id === fileId);
    if (!f) return;
    ensureFileDirsExpanded(f.path);
    curFileId = f.id;
    curSelectedFn = null;
    curSelectedFnKey = null;
    const defMap = window.TAB7_DEFAULT_CHAIN_MAP || {};
    curChainId = (defMap[f.id] && f.chains && f.chains[defMap[f.id]])
      ? defMap[f.id]
      : (f.outline && f.outline[0] ? f.outline[0].chainId : Object.keys(f.chains)[0]);
    if (f.id === 'dma_heap_c' && f.chains.ch_alloc_abcd) curChainId = 'ch_alloc_abcd';
    curBeatIdx = 0;
    t7CodeDismissed = false;
    addT7Log(`切换文件 ${f.path} (ChronoCallTree + 全尺寸复用模型 + Live Shell)`);
    applyBeat(0, null, null);
  }

  function selectOutlineItem(chainId, beatIdx, fnName, fnKey) {
    stopT7Play();
    t7CodeDismissed = false;
    const sameChain = (curChainId === chainId);
    curChainId = chainId;
    addT7Log(`${sameChain ? '同链聚焦' : '切换调用链'} → ${fnName || chainId}`);
    applyBeat(beatIdx || 0, fnName || null, fnKey || null);
  }

  function stopT7Play() {
    if (t7PlayTimer) { clearInterval(t7PlayTimer); t7PlayTimer = null; }
    const b = document.getElementById('btn-t7-play');
    if (b) { b.textContent = '▶ 播放本链'; b.classList.remove('playing'); }
  }

  function resetT7Camera() {
    t7UserCameraDirty = false;
    Object.keys(t7ModelOffsets).forEach(k => delete t7ModelOffsets[k]);
    Object.keys(t7LabelOffsets).forEach(k => delete t7LabelOffsets[k]);
    t7CardOffsets.code = { dx: 0, dy: 0 };
    t7CardOffsets.params = { dx: 0, dy: 0 };
    const ov = document.getElementById('t7-code-overlay');
    if (ov) { ov.style.left = ''; ov.style.bottom = ''; ov.style.transform = ''; }
    applyBeat(curBeatIdx, null, null);
    syncT7CameraForOverlay(true);
    addT7Log('已重置视角及全部 3D 模型/文本框拖拽偏移');
  }

  // Exact 1:1 3D-front-face tracking (moves & scales identically with orbit/pan/zoom/drag!)
  function projectT7ShellCard() {
    const sc = document.getElementById('t7-shell-card');
    if (!sc || !t7ShellMesh || !t7Camera) return;
    const st = document.getElementById('tab7-stage');
    if (!st || st.style.display === 'none') { sc.style.display = 'none'; return; }
    const w = t7Host.clientWidth, h = t7Host.clientHeight;
    t7ShellMesh.updateMatrixWorld(true);
    const wp = new THREE.Vector3();
    t7ShellMesh.getWorldPosition(wp);
    const zFront = wp.z + T7_SHELL_D * 0.5 + 0.05;
    const pLT = new THREE.Vector3(wp.x - T7_SHELL_W * 0.5, wp.y + T7_SHELL_H * 0.5, zFront).project(t7Camera);
    const pRB = new THREE.Vector3(wp.x + T7_SHELL_W * 0.5, wp.y - T7_SHELL_H * 0.5, zFront).project(t7Camera);
    const pC = new THREE.Vector3(wp.x, wp.y, zFront).project(t7Camera);
    if (pC.z > 1) { sc.style.display = 'none'; return; }

    const rawW = Math.abs((pRB.x - pLT.x) * 0.5 * w);
    const rawH = Math.abs((pLT.y - pRB.y) * 0.5 * h);
    const cxRaw = (pC.x * 0.5 + 0.5) * w;
    const cyRaw = (-pC.y * 0.5 + 0.5) * h;

    // Hide cleanly if panned far outside viewport
    if (cxRaw < -140 || cxRaw > w + 140 || cyRaw < -180 || cyRaw > h + 180) {
      sc.style.display = 'none';
      return;
    }

    const cw = Math.max(150, Math.min(340, Math.round(rawW * 1.06)));
    const ch = Math.max(165, Math.min(480, Math.round(rawH * 0.98)));
    sc.classList.toggle('compact', cw < 182);
    sc.style.display = 'flex';
    sc.style.left = Math.round(cxRaw) + 'px';
    sc.style.top = Math.round(cyRaw) + 'px';
    sc.style.width = cw + 'px';
    sc.style.height = ch + 'px';
  }

  // Exact 1:1 3D-front-face tracking (identical to projectT7ShellCard: NEVER detaches from its 3D chassis on zoom/pan/drag!)
  function projectT7ParamsCard() {
    const pc = document.getElementById('t7-live-params-card');
    if (!pc || !t7ParamsMesh || !t7Camera) return;
    const st = document.getElementById('tab7-stage');
    if (!st || st.style.display === 'none') { pc.style.display = 'none'; return; }
    const w = t7Host.clientWidth, h = t7Host.clientHeight;
    t7ParamsMesh.updateMatrixWorld(true);
    const wp = new THREE.Vector3();
    t7ParamsMesh.getWorldPosition(wp);
    const zFront = wp.z + T7_PARAMS_D * 0.5 + 0.05;
    const pLT = new THREE.Vector3(wp.x - T7_PARAMS_W * 0.5, wp.y + T7_PARAMS_H * 0.5, zFront).project(t7Camera);
    const pRB = new THREE.Vector3(wp.x + T7_PARAMS_W * 0.5, wp.y - T7_PARAMS_H * 0.5, zFront).project(t7Camera);
    const pC = new THREE.Vector3(wp.x, wp.y, zFront).project(t7Camera);
    if (pC.z > 1) { pc.style.display = 'none'; return; }

    const rawW = Math.abs((pRB.x - pLT.x) * 0.5 * w);
    const rawH = Math.abs((pLT.y - pRB.y) * 0.5 * h);
    const cxRaw = (pC.x * 0.5 + 0.5) * w;
    const cyRaw = (-pC.y * 0.5 + 0.5) * h;

    if (cxRaw < -380 || cxRaw > w + 380 || cyRaw < -160 || cyRaw > h + 160) {
      pc.style.display = 'none';
      return;
    }

    const cw = Math.max(360, Math.min(980, Math.round(rawW * 1.02)));
    const ch = Math.max(92, Math.min(260, Math.round(rawH * 1.05)));
    pc.style.display = 'flex';
    pc.style.left = Math.round(cxRaw) + 'px';
    pc.style.top = Math.round(cyRaw) + 'px';
    pc.style.width = cw + 'px';
    pc.style.height = ch + 'px';
  }

  window._showT7Tooltip = (meta, ev, preferRight, force) => {
    const tt = bridge.tooltipEl;
    if (!tt || !meta) return;
    if (!force && bridge.ttPin && bridge.ttPin.pinned) return;
    const pillsHtml = (meta.pills || []).map(([cls, txt]) =>
      `<span class="pill ${escHtml(cls)}" style="margin-bottom:3px;">${escHtml(txt)}</span>`
    ).join('');

    let paramsHtml = '';
    if (Array.isArray(meta.params) && meta.params.length) {
      paramsHtml = `<div class="tt-params">
        <div class="tt-params-hdr">📦 函数参数 &amp; 结构体成员实时值</div>
        ${meta.params.map(p => {
          const ms = resolveParamMembers(p);
          const mHtml = ms.length ? `<div class="tt-members">${ms.map(m =>
            `<div class="tt-mem-row"><span class="tt-m-name">.${escHtml(m[0])}</span><span class="tt-m-type">${escHtml(m[1])}</span><span class="tt-m-val">${escHtml(m[2])}</span></div>`
          ).join('')}</div>` : '';
          return `
            <div class="tt-param-item">
              <div class="tt-param-sig"><span class="tt-p-type">${escHtml(p.type)}</span> <span class="tt-p-name">${escHtml(p.name)}</span> = <span class="tt-p-val">${escHtml(p.val)}</span></div>
              ${mHtml}
            </div>`;
        }).join('')}
      </div>`;
    }

    let kvHtml = '';
    if (!paramsHtml && meta.kv && Object.keys(meta.kv).length) {
      kvHtml = `<div class="tt-kv">${Object.entries(meta.kv).slice(0, 8).map(([k, v]) =>
        `<div class="tt-kv-row"><span class="tt-k">${escHtml(k)}</span><span class="tt-v">${escHtml(v)}</span></div>`
      ).join('')}</div>`;
    }

    const pinBar = `<div class="tt-pin-bar">${(bridge.ttPin && bridge.ttPin.pinned)
      ? '<span>📌 已固定（再次双击当前项或本卡片取消）</span><button type="button" class="tt-unpin-btn" title="取消固定并关闭">✕</button>'
      : '<span>💡 悬停浏览 · <b>双击</b> 固定此卡片不消失</span>'}</div>`;

    tt.innerHTML = pinBar
      + `<div class="tt-title">${escHtml(meta.title || '')}</div>`
      + (pillsHtml ? `<div style="margin-bottom:4px;">${pillsHtml}</div>` : '')
      + (meta.desc ? `<div class="tt-desc">${escHtml(meta.desc)}</div>` : '')
      + paramsHtml
      + kvHtml
      + (meta.loc ? `<div class="tt-loc">📁 ${escHtml(meta.loc)}</div>` : '');
    const ub = tt.querySelector('.tt-unpin-btn');
    if (ub) ub.onclick = e2 => { e2.stopPropagation(); if (bridge.unpinTooltip) bridge.unpinTooltip(); };
    tt.style.display = 'block';
    positionTooltip(tt, ev, !!preferRight);
  };

  window._initTab7IfNeeded = function () {
    if (!t7Booted) {
      t7Scene = new THREE.Scene();
      t7Scene.background = new THREE.Color(0x050a14);
      t7Scene.fog = new THREE.FogExp2(0x050a14, 0.0012);
      t7Camera = new THREE.PerspectiveCamera(42, Math.max(1, t7Host.clientWidth) / Math.max(1, t7Host.clientHeight), 0.1, 240);
      t7Camera.position.set(-9.8, -2.5, 108.0);
      t7Renderer = new THREE.WebGLRenderer({ antialias: true });
      t7Renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      t7Renderer.setSize(Math.max(1, t7Host.clientWidth), Math.max(1, t7Host.clientHeight));
      t7Host.appendChild(t7Renderer.domElement);

      t7Controls = new THREE.OrbitControls(t7Camera, t7Renderer.domElement);
      t7Controls.enableDamping = true;
      t7Controls.dampingFactor = 0.08;
      t7Controls.target.set(-9.8, -2.5, 0.0);
      t7Controls.addEventListener('start', () => { t7UserCameraDirty = true; });
      t7Renderer.domElement.addEventListener('wheel', () => { t7UserCameraDirty = true; }, { passive: true });

      t7Scene.add(new THREE.AmbientLight(0xf1f5f9, 1.18));
      const key = new THREE.DirectionalLight(0xffffff, 1.25);
      key.position.set(14, 24, 22);
      t7Scene.add(key);
      const grid = new THREE.GridHelper(98, 48, 0x1e3a5f, 0x0f172a);
      grid.position.set(-9.0, -14.2, 0);
      t7Scene.add(grid);

      t7Group = new THREE.Group();
      t7ChainGroup = new THREE.Group();
      t7MountGroup = new THREE.Group();
      t7PipeGroup = new THREE.Group();
      t7ShellGroup = new THREE.Group();
      t7ParamsGroup = new THREE.Group();
      t7Group.add(t7ChainGroup, t7MountGroup, t7PipeGroup, t7ShellGroup, t7ParamsGroup);
      t7Scene.add(t7Group);

      window.addEventListener('keydown', e => { if (e.key === 'Shift') t7ShiftDown = true; });
      window.addEventListener('keyup', e => { if (e.key === 'Shift') t7ShiftDown = false; });

      function setT7Mouse(ev) {
        const r = t7Renderer.domElement.getBoundingClientRect();
        t7Mouse.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
        t7Mouse.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
      }

      t7Renderer.domElement.addEventListener('pointerdown', ev => {
        t7DownPt = { x: ev.clientX, y: ev.clientY };
        if (!(t7DragMode || t7ShiftDown || ev.shiftKey)) return;
        setT7Mouse(ev);
        t7Raycaster.setFromCamera(t7Mouse, t7Camera);
        const hits = t7Raycaster.intersectObjects(t7Draggables, false);
        if (hits.length > 0) {
          ev.stopImmediatePropagation();
          const hitMesh = hits[0].object;
          let p = hitMesh;
          while (p && !p.userData.compositeDrag) p = p.parent;
          const comp = p && p.userData.compositeDrag;
          const target = (comp && comp.target) || hitMesh.userData.dragTarget || hitMesh;
          const dragKey = (comp && comp.dragKey) || hitMesh.userData.dragKey || 'unknown';
          t7Controls.enabled = false;
          const wp = new THREE.Vector3();
          hitMesh.getWorldPosition(wp);
          const camDir = new THREE.Vector3();
          t7Camera.getWorldDirection(camDir);
          t7DragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), wp);
          t7Raycaster.ray.intersectPlane(t7DragPlane, t7DragHit);
          t7ActiveDrag = {
            target, dragKey,
            startHit: t7DragHit.clone(),
            startPos: target.position.clone()
          };
          t7Renderer.domElement.style.cursor = 'grabbing';
        }
      }, { capture: true });

      t7Renderer.domElement.addEventListener('pointermove', ev => {
        setT7Mouse(ev);
        if (t7ActiveDrag) {
          ev.stopImmediatePropagation();
          t7Raycaster.setFromCamera(t7Mouse, t7Camera);
          if (t7Raycaster.ray.intersectPlane(t7DragPlane, t7DragHit)) {
            const delta = new THREE.Vector3().subVectors(t7DragHit, t7ActiveDrag.startHit);
            t7ActiveDrag.target.position.set(
              t7ActiveDrag.startPos.x + delta.x,
              t7ActiveDrag.startPos.y + delta.y,
              t7ActiveDrag.startPos.z
            );
            t7ModelOffsets[t7ActiveDrag.dragKey] = {
              x: t7ActiveDrag.target.position.x,
              y: t7ActiveDrag.target.position.y,
              z: t7ActiveDrag.target.position.z
            };
            rebuildT7Pipes(false);
          }
          return;
        }
        t7Raycaster.setFromCamera(t7Mouse, t7Camera);
        const hits = t7Raycaster.intersectObjects(t7Draggables, false);
        t7Renderer.domElement.style.cursor = (t7DragMode || t7ShiftDown || ev.shiftKey) && hits.length ? 'grab' : (hits.length ? 'pointer' : 'grab');
      }, { capture: true });

      t7Renderer.domElement.addEventListener('pointerup', ev => {
        if (t7ActiveDrag) {
          ev.stopImmediatePropagation();
          addT7Log(`移动 3D 模块 "${t7ActiveDrag.dragKey}" 位置`);
          t7ActiveDrag = null;
          t7Controls.enabled = true;
          t7Renderer.domElement.style.cursor = 'grab';
          return;
        }
        if (Math.hypot(ev.clientX - t7DownPt.x, ev.clientY - t7DownPt.y) > 5) return;
        setT7Mouse(ev);
        t7Raycaster.setFromCamera(t7Mouse, t7Camera);
        const hits = t7Raycaster.intersectObjects(t7Interactables, false);
        if (hits.length) {
          const m = hits[0].object;
          if (t7ClickTimer) clearTimeout(t7ClickTimer);
          t7ClickTimer = setTimeout(() => {
            t7ClickTimer = null;
            if (m.userData.t7OnClick) m.userData.t7OnClick();
            if (m.userData.t7Meta) inspectMeta(m.userData.t7Meta, null);
          }, 185);
        }
      }, { capture: true });

      t7Renderer.domElement.addEventListener('dblclick', ev => {
        if (t7ClickTimer) { clearTimeout(t7ClickTimer); t7ClickTimer = null; }
        setT7Mouse(ev);
        t7Raycaster.setFromCamera(t7Mouse, t7Camera);
        const hits = t7Raycaster.intersectObjects(t7Interactables, false);
        if (hits.length && hits[0].object.userData.t7Meta && bridge.togglePinTooltip) {
          const meta = hits[0].object.userData.t7Meta;
          bridge.togglePinTooltip('t7mesh:' + meta.title, () => window._showT7Tooltip(meta, ev, false, true));
        } else if (bridge.ttPin && bridge.ttPin.pinned && bridge.unpinTooltip) {
          bridge.unpinTooltip();
        }
      });

      // Drag Shell Card header -> moves t7ShellGroup in 3D so card stays locked to green 3D bezel!
      const shellCard = document.getElementById('t7-shell-card');
      if (shellCard) {
        let sDrag = false, sx0 = 0, sy0 = 0, sp0 = null;
        shellCard.addEventListener('pointerdown', ev => {
          if (!ev.target.closest('.t4-sh-head')) return;
          ev.stopPropagation();
          sDrag = true;
          sx0 = ev.clientX;
          sy0 = ev.clientY;
          sp0 = t7ShellGroup.position.clone();
          try { shellCard.setPointerCapture(ev.pointerId); } catch (_) {}
        });
        shellCard.addEventListener('pointermove', ev => {
          if (!sDrag || !sp0 || !t7ShellMesh) return;
          const dxPx = ev.clientX - sx0, dyPx = ev.clientY - sy0;
          const dist = t7Camera.position.distanceTo(t7Controls.target);
          const visH = 2 * dist * Math.tan(THREE.MathUtils.degToRad(t7Camera.fov * 0.5));
          const pxPerUnit = Math.max(1, t7Host.clientHeight) / Math.max(1, visH);
          t7ShellGroup.position.set(sp0.x + dxPx / pxPerUnit, sp0.y - dyPx / pxPerUnit, sp0.z);
          t7ModelOffsets.shell = { x: t7ShellGroup.position.x, y: t7ShellGroup.position.y, z: t7ShellGroup.position.z };
          rebuildT7Pipes(false);
        });
        shellCard.addEventListener('pointerup', ev => {
          if (!sDrag) return;
          sDrag = false;
          try { shellCard.releasePointerCapture(ev.pointerId); } catch (_) {}
          addT7Log('拖动 3D 外部视图及其面板');
        });
      }

      // Drag Params Card header -> moves t7ParamsGroup in 3D space so HTML card stays 1:1 glued to its 3D chassis!
      const paramsCard = document.getElementById('t7-live-params-card');
      if (paramsCard) {
        let pDrag = false, px0 = 0, py0 = 0, pp0 = null;
        paramsCard.addEventListener('pointerdown', ev => {
          if (!ev.target.closest('.t7-lp-head')) return;
          ev.stopPropagation();
          pDrag = true; px0 = ev.clientX; py0 = ev.clientY;
          pp0 = t7ParamsGroup.position.clone();
          try { paramsCard.setPointerCapture(ev.pointerId); } catch (_) {}
        });
        paramsCard.addEventListener('pointermove', ev => {
          if (!pDrag || !pp0 || !t7ParamsMesh) return;
          const dxPx = ev.clientX - px0, dyPx = ev.clientY - py0;
          const dist = t7Camera.position.distanceTo(t7Controls.target);
          const visH = 2 * dist * Math.tan(THREE.MathUtils.degToRad(t7Camera.fov * 0.5));
          const pxPerUnit = Math.max(1, t7Host.clientHeight) / Math.max(1, visH);
          t7ParamsGroup.position.set(pp0.x + dxPx / pxPerUnit, pp0.y - dyPx / pxPerUnit, pp0.z);
          t7ModelOffsets.params = { x: t7ParamsGroup.position.x, y: t7ParamsGroup.position.y, z: t7ParamsGroup.position.z };
          rebuildT7Pipes(false);
        });
        paramsCard.addEventListener('pointerup', ev => {
          if (!pDrag) return; pDrag = false;
          try { paramsCard.releasePointerCapture(ev.pointerId); } catch (_) {}
          addT7Log('拖动 3D 参数展示板及其连接线');
        });
      }
      const codeOv = document.getElementById('t7-code-overlay');
      if (codeOv) {
        let cDrag = false, cx0 = 0, cy0 = 0, sLeft = 0, sTop = 0;
        codeOv.addEventListener('pointerdown', ev => {
          if (!ev.target.closest('.tl-code-head') || ev.target.closest('button')) return;
          ev.stopPropagation();
          const hostR = t7Host.getBoundingClientRect();
          const cr = codeOv.getBoundingClientRect();
          sLeft = cr.left - hostR.left; sTop = cr.top - hostR.top;
          codeOv.style.left = sLeft + 'px'; codeOv.style.top = sTop + 'px';
          codeOv.style.bottom = 'auto'; codeOv.style.right = 'auto'; codeOv.style.transform = 'none';
          cDrag = true; cx0 = ev.clientX; cy0 = ev.clientY;
          try { codeOv.setPointerCapture(ev.pointerId); } catch (_) {}
        });
        codeOv.addEventListener('pointermove', ev => {
          if (!cDrag) return;
          t7CardOffsets.code = { dx: ev.clientX - cx0, dy: ev.clientY - cy0 };
          codeOv.style.left = Math.round(sLeft + (ev.clientX - cx0)) + 'px';
          codeOv.style.top = Math.round(sTop + (ev.clientY - cy0)) + 'px';
        });
        codeOv.addEventListener('pointerup', ev => {
          if (!cDrag) return; cDrag = false;
          try { codeOv.releasePointerCapture(ev.pointerId); } catch (_) {}
        });
      }

      const bDrag = document.getElementById('btn-t7-drag-mode');
      if (bDrag) {
        bDrag.onclick = () => {
          t7DragMode = !t7DragMode;
          bDrag.classList.toggle('drag-on', t7DragMode);
          bDrag.textContent = t7DragMode ? '✋ 拖3D模型:开' : '✋ 拖3D模型';
        };
      }

      const bPrev = document.getElementById('btn-t7-prev');
      const bNext = document.getElementById('btn-t7-next');
      const bPlay = document.getElementById('btn-t7-play');
      const bReset = document.getElementById('btn-t7-reset');
      const bCam = document.getElementById('btn-t7-reset-cam');
      const bClose = document.getElementById('btn-t7-code-close');
      const bExp = document.getElementById('btn-t7-code-expand');
      if (bPrev) bPrev.onclick = () => { stopT7Play(); applyBeat(curBeatIdx - 1, null, null); };
      if (bNext) bNext.onclick = () => { stopT7Play(); applyBeat(curBeatIdx + 1, null, null); };
      if (bReset) bReset.onclick = () => { stopT7Play(); applyBeat(0, null, null); };
      if (bCam) bCam.onclick = resetT7Camera;
      if (bClose) bClose.onclick = () => {
        t7CodeDismissed = true;
        document.getElementById('t7-code-overlay').style.display = 'none';
        syncT7CameraForOverlay();
      };
      if (bExp) {
        bExp.onclick = () => {
          t7CodeExpanded = !t7CodeExpanded;
          bExp.textContent = t7CodeExpanded ? '⤡ 收起' : '⤢ 全码';
          renderCodeOverlayAndBanner(getCurChain(), curBeatIdx);
        };
      }
      if (bPlay) {
        bPlay.onclick = () => {
          if (t7PlayTimer) { stopT7Play(); return; }
          applyBeat(0, null, null);
          bPlay.textContent = '⏸ 暂停';
          bPlay.classList.add('playing');
          t7PlayTimer = setInterval(() => {
            const c = getCurChain();
            if (!c || curBeatIdx + 1 >= c.beats.length) { stopT7Play(); return; }
            applyBeat(curBeatIdx + 1, null, null);
          }, 1700);
        };
      }

      function syncAccordionUi() {
        const secs = Array.from(document.querySelectorAll('#tab7-left-controls .t7-acc-sec'));
        const openCount = secs.filter(s => s.classList.contains('open')).length;
        secs.forEach(s => {
          const isOpen = s.classList.contains('open');
          s.classList.toggle('collapsed', !isOpen);
          const caret = s.querySelector('.t7-acc-caret');
          if (caret) caret.textContent = isOpen ? '▾' : '▸';
          const soloBtn = s.querySelector('.t7-acc-solo');
          if (soloBtn) {
            const isSolo = isOpen && openCount === 1;
            soloBtn.classList.toggle('active', isSolo);
            soloBtn.textContent = isSolo ? '⤡ 多栏' : '⤢ 满列';
          }
        });
      }
      function toggleSoloSec(secEl) {
        const secs = Array.from(document.querySelectorAll('#tab7-left-controls .t7-acc-sec'));
        const isCurrentlySolo = secEl.classList.contains('open') && secs.filter(s => s.classList.contains('open')).length === 1;
        secs.forEach(s => {
          s.classList.toggle('open', isCurrentlySolo ? true : (s === secEl));
        });
        syncAccordionUi();
      }
      document.querySelectorAll('#tab7-left-controls .t7-acc-hdr').forEach(hdr => {
        const sec = hdr.closest('.t7-acc-sec');
        if (!sec) return;
        hdr.addEventListener('click', ev => {
          const soloBtn = ev.target.closest('.t7-acc-solo');
          if (soloBtn) {
            ev.stopPropagation();
            toggleSoloSec(sec);
            return;
          }
          sec.classList.toggle('open');
          syncAccordionUi();
        });
        hdr.addEventListener('dblclick', ev => {
          if (ev.target.closest('.t7-acc-solo')) return;
          ev.stopPropagation();
          toggleSoloSec(sec);
        });
      });
      syncAccordionUi();

      t7Booted = true;
      applyBeat(0, null, null);
      addT7Log('Tab 7 v38 就绪：VSCode 可折叠多栏 + AST 实证调用源 + 1:1 全尺寸模型');
    }
  };

  window._t7SyncSize = () => {
    if (!t7Booted || !t7Renderer) return;
    const w = Math.max(1, t7Host.clientWidth), h = Math.max(1, t7Host.clientHeight);
    t7Camera.aspect = w / h;
    t7Camera.updateProjectionMatrix();
    t7Renderer.setSize(w, h);
  };

  const pv = new THREE.Vector3();
  const ap = new THREE.Vector3();
  window._t7TickFrame = () => {
    if (!t7Booted || !t7Renderer) return;
    t7Controls.update();
    for (let i = t7Beams.length - 1; i >= 0; i--) {
      const b = t7Beams[i];
      b.t += 0.02 * b.speed;
      if (b.t >= 1) { t7Scene.remove(b.sphere); t7Beams.splice(i, 1); }
      else b.curve.getPointAt(b.t, b.sphere.position);
    }
    const w = t7Host.clientWidth, h = t7Host.clientHeight;
    for (const l of t7Labels) {
      l.mesh.getWorldPosition(pv);
      pv.y += l.yOffset;
      pv.project(t7Camera);
      if (pv.z > 1) {
        l.el.style.display = 'none';
        if (l.lineEl) l.lineEl.style.display = 'none';
        if (l.dotEl) l.dotEl.style.display = 'none';
        continue;
      }
      l.el.style.display = 'block';
      const sx = (pv.x * 0.5 + 0.5) * w + l.dx;
      const sy = (-pv.y * 0.5 + 0.5) * h + l.dy;
      l.el.style.left = sx + 'px';
      l.el.style.top = sy + 'px';

      if (l.lineEl && l.dotEl && l.anchorCfg) {
        l.mesh.getWorldPosition(ap);
        ap.x += l.anchorCfg.ax || 0;
        ap.y += l.anchorCfg.ay || 0;
        ap.z += l.anchorCfg.az || 0;
        ap.project(t7Camera);
        const ax = (ap.x * 0.5 + 0.5) * w;
        const ay = (-ap.y * 0.5 + 0.5) * h;
        const attach = l.anchorCfg.attach || 'bottom';
        const lx = attach === 'left' ? sx + 10 : sx;
        const isLit = l.el.classList.contains('active-field') || l.el.classList.contains('tree-active-now') || l.el.classList.contains('chain-lit');
        l.lineEl.style.display = 'block';
        l.dotEl.style.display = 'block';
        l.lineEl.setAttribute('x1', ax.toFixed(1));
        l.lineEl.setAttribute('y1', ay.toFixed(1));
        l.lineEl.setAttribute('x2', lx.toFixed(1));
        l.lineEl.setAttribute('y2', sy.toFixed(1));
        l.lineEl.setAttribute('stroke', isLit ? '#fbbf24' : 'rgba(56, 189, 248, 0.55)');
        l.lineEl.setAttribute('stroke-width', isLit ? '1.8' : '1.05');
        l.dotEl.setAttribute('cx', ax.toFixed(1));
        l.dotEl.setAttribute('cy', ay.toFixed(1));
        l.dotEl.setAttribute('fill', isLit ? '#fde047' : '#38bdf8');
      }
    }
    projectT7ShellCard();
    projectT7ParamsCard();
    t7Renderer.render(t7Scene, t7Camera);
  };

  window._t7SelectFile = selectFile;
  window._t7SelectOutlineItem = selectOutlineItem;
  window._auditTab7Layout = () => {
    if (!t7Booted) return null;
    const vp = t7Host.getBoundingClientRect();
    const ban = document.getElementById('t7-seq-banner');
    const banBot = ban ? ban.getBoundingClientRect().bottom : (vp.top + 115);
    const ov = document.getElementById('t7-code-overlay');
    const cr = (ov && getComputedStyle(ov).display !== 'none') ? ov.getBoundingClientRect() : null;
    const sc = document.getElementById('t7-shell-card');
    const sr = (sc && getComputedStyle(sc).display !== 'none') ? sc.getBoundingClientRect() : null;
    const pc = document.getElementById('t7-live-params-card');
    const pr = (pc && getComputedStyle(pc).display !== 'none') ? pc.getBoundingClientRect() : null;

    const rects = t7Labels.filter(l => l.el.style.display !== 'none').map(l => {
      const r = l.el.getBoundingClientRect();
      return {
        id: l.el.dataset.nodeId || l.el.textContent.trim(),
        text: l.el.textContent.trim(),
        left: r.left, right: r.right, top: r.top, bottom: r.bottom,
        inVp: r.left >= vp.left - 1 && r.right <= vp.right + 1 && r.top >= banBot - 1 && r.bottom <= vp.bottom - 2
      };
    });
    const overlaps = [], shellOverlaps = [], codeOverlaps = [], paramsOverlaps = [];
    for (let i = 0; i < rects.length; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i], b = rects[j];
        if (a.left < b.right - 2 && a.right > b.left + 2 && a.top < b.bottom - 2 && a.bottom > b.top + 2) {
          overlaps.push([a.id, b.id]);
        }
      }
      const r = rects[i];
      if (sr && sr.left < r.right - 2 && sr.right > r.left + 2 && sr.top < r.bottom - 2 && sr.bottom > r.top + 2) shellOverlaps.push(r.id);
      if (pr && pr.left < r.right - 2 && pr.right > r.left + 2 && pr.top < r.bottom - 2 && pr.bottom > r.top + 2) paramsOverlaps.push(r.id);
      if (cr && cr.left < r.right - 2 && cr.right > r.left + 2 && pr.top < r.bottom - 2 && cr.bottom > r.top + 2) codeOverlaps.push(r.id);
    }
    if (sr && cr && sr.left < cr.right - 2 && sr.right > cr.left + 2 && sr.top < cr.bottom - 2 && sr.bottom > cr.top + 2) {
      shellOverlaps.push('t7-code-overlay');
    }
    if (pr && cr && pr.left < cr.right - 2 && pr.right > cr.left + 2 && pr.top < cr.bottom - 2 && pr.bottom > cr.top + 2) {
      paramsOverlaps.push('t7-code-overlay');
    }
    if (sr && pr && sr.left < pr.right - 2 && sr.right > pr.left + 2 && sr.top < pr.bottom - 2 && sr.bottom > pr.top + 2) {
      paramsOverlaps.push('t7-shell-card');
    }
    const f = getCurFile();
    const ch = getCurChain();
    const { base, extras } = buildFullOutlineItems(f || {});
    const shellAddCount = sc ? sc.querySelectorAll('.t4-sh-add').length : 0;
    const shellModCount = sc ? sc.querySelectorAll('.t4-sh-mod').length : 0;
    const shellDelCount = sc ? sc.querySelectorAll('.t4-sh-del').length : 0;
    const curBeat = (ch && ch.beats && ch.beats[curBeatIdx]) || (ch && ch.beats && ch.beats[0]);
    const activeFkAudit = (curSelectedFnKey && FUNCS[curSelectedFnKey]) ? curSelectedFnKey : (curBeat && curBeat.funcKey);
    const origProf = resolveUserCallerProfile(f, ch, activeFkAudit);
    return {
      booted: t7Booted,
      curFileId, curChainId, curBeatIdx,
      originKind: origProf ? origProf.kind : null,
      hasUserspaceApp: origProf ? !!origProf.hasUserspaceApp : false,
      hasSoChain: origProf ? !!origProf.hasSoChain : false,
      fileCount: FILES.length,
      outlineTotalFn: base.length + extras.length,
      renderedCodeLines: document.querySelectorAll('#t7-code-lines .tl-cl').length,
      hlCodeLines: document.querySelectorAll('#t7-code-lines .tl-cl.hl').length,
      liveParamColCount: pc ? pc.querySelectorAll('.t7-lp-col').length : 0,
      liveParamMembersShown: pc ? pc.querySelectorAll('.t7-lp-mrow').length : 0,
      userTreeNodes: rects.filter(r => r.id.startsWith('t7_utree_') && !r.id.endsWith('_hdr')).length,
      kernelTrigNodes: rects.filter(r => r.id.startsWith('t7_ktrig_') && !r.id.endsWith('_hdr')).length,
      soListNodes: rects.filter(r => r.id.startsWith('t7_so_') && !r.id.endsWith('_hdr')).length,
      kernelTreeNodes: rects.filter(r => r.id.startsWith('t7_tree_') && !r.id.endsWith('_hdr')).length,
      genPoolNodes: rects.filter(r => r.id.startsWith('t7_gp_')).length,
      procSysNodes: rects.filter(r => r.id.startsWith('t7_ps_')).length,
      objectLedgerNodes: rects.filter(r => r.id.startsWith('t7_obj_')).length,
      shellDiffCount: shellAddCount + shellModCount + shellDelCount,
      shellAddCount, shellModCount, shellDelCount,
      totalVisible: rects.length,
      clipped: rects.filter(r => !r.inVp).map(r => r.id),
      overlaps, shellOverlaps, paramsOverlaps, codeOverlaps,
      shellHasDollar: sc ? sc.innerText.includes('$') : false
    };
  };
})();
