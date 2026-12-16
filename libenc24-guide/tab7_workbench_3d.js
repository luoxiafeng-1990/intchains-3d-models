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
function fieldDeclHtml(f) {
  // 优先使用与源码逐字一致的 decl；type/name 仅在缺 decl 时拼接
  if (f && f.decl) return escHtml(String(f.decl));
  const t = String(f && f.type || '');
  const n = String(f && f.name || '');
  if (/\(\*[A-Za-z_]/.test(t) && t.indexOf(n) >= 0) return escHtml(t);
  if (/\[[^\]]*\]$/.test(n)) return escHtml(t + ' ' + n);
  const star = /[*\s]$/.test(t) ? '' : ' ';
  return escHtml(t + star + n);
  }
  const inspectMeta = bridge.inspectMeta || (() => {});

  const t7Host = document.getElementById('t7-canvas-host');
  const t7Layer = document.getElementById('t7-label-layer');
  const t7StructLayer = document.getElementById('t7-struct-layer');
  const t7Svg = document.getElementById('t7-leader-svg');
  if (!t7Host || !t7Layer) return;

  // Canonical Horizontal Left-to-Right Spatial Architecture (Origin-Gated v38):
  //   Zone 0A (x=-42.2): UserspaceCallTree3D (ONLY when AST verifies userspace callers)
  //   Zone 0B (x=-30.2): CrossLibLinkedList3D (ONLY when .so chain exists)
  //   Zone 0K (x=-35.8): KernelTriggerTree3D (initcall / platform probe / HW IRQ / internal caller)
  //   Zone 1  (x=-24.2): Target ChronoCallTree3D (Kernel or SDK/源码调用树)
  //   Zones 2-4: VFS(-5.1), cdev_map(+5.7), Shell(+17.5), ParamsRack(-5.5, -18.0)
  let T7_UTREE_X = -42.2;
  let T7_SOLIST_CX = -30.2;
  const T7_SOLIST_CY = 0.2;
  let T7_KTRIG_X = -35.8;
  let T7_TREE_X = -24.2;
  let T7_VFS_CX = -4.5;
  let T7_ARRAY_X = 2.5;
  let T7_MAP_X = 9.0;
  let T7_STRUCT_X = 25.0;
  let T7_SHELL_X = 22.0;
  let T7_SHELL_Y = 0.5;
  const T7_SHELL_W = 13.6, T7_SHELL_H = 24.4, T7_SHELL_D = 0.66;
  let T7_PARAMS_CX = -7.0, T7_PARAMS_CY = -20.8, T7_PARAMS_W = 54.0;
  const T7_PARAMS_H = 7.8, T7_PARAMS_D = 0.56;
  let t7IsWideStage = false;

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
  let t7GenPoolAnchor = null;
  let t7StructTowers = [];
  let t7ListRails = [];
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
  let t7RefCamZ = 108.0;
  let t7ExpandedDeps = [];
  let t7LastBeatSig = '';
  let t7TemporalInfo = { bayFirstBeat: {}, bayOrd: {}, curOrdMap: {}, totalBeats: 1, beatIdx: 0, isLookupFlow: false };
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

  function resolveParamVal(p, ms) {
    if (!p) return '';
    if (p.val !== undefined && p.val !== null && String(p.val).trim() !== '' && String(p.val) !== 'undefined') {
      return String(p.val);
    }
    const nm = String(p.name || '');
    const tp = String(p.type || '');
    if (p.structId && ms && ms.length) {
      const mPreview = ms.slice(0, 2).map(m => `.${m[0]}=${m[2] || m[1]}`).join(', ');
      return `&${nm || 'obj'} (${p.structId}: ${mPreview})`;
    }
    if (p.structId) return `&${nm || 'obj'} (struct ${p.structId})`;
    if (/hwregs|regs/i.test(nm) || /volatile\s+unsigned\s+char\s*\*/i.test(tp)) return 'ioremap(base, iosize) mmio*';
    if (/inode/i.test(nm) || /struct\s+inode\s*\*/i.test(tp)) return 'dev_t (inode*)';
    if (/filp|file/i.test(nm) || /struct\s+file\s*\*/i.test(tp)) return 'fd (file*)';
    if (/pdev|platform_device/i.test(nm) || /platform_device/i.test(tp)) return '&pdev (platform_device*)';
    if (/vcmd_mgr/i.test(nm) || /vcmd_mgr_t/i.test(tp)) return 'vcmd_manager (3x2MB pools)';
    if (/DecInst|dec_inst|pp_inst|inst/i.test(tp + ' ' + nm)) return 'dec_cont* (active inst)';
    if (/H264DecInput|HevcDecInput|JpegDecInput|DecInput/i.test(tp)) return 'in_stream (bus_addr, len)';
    if (/DecOutput|DecPicture|Picture|pic/i.test(tp + ' ' + nm)) return 'out_pic (VA/bus_addr)';
    if (/arg|cmd/i.test(nm) && !tp.includes('*')) return '_IOC_TYPE/NR ioctl arg';
    if (tp.includes('*')) return `&${nm || 'ptr'} (${tp.replace(/\s*\*$/, '').trim()})`;
    return `${nm || 'arg'} (runtime ${tp})`;
  }

  function enrichParamsForFuncKey(fk, rawParams) {
    const base = (rawParams && rawParams.length) ? rawParams : ((FUNCS[fk] && FUNCS[fk].params) || []);
    return base.map(p => {
      const members = resolveParamMembers(p);
      return Object.assign({}, p, { members, val: resolveParamVal(p, members) });
    });
  }

  function formatParamsForKv(params) {
    const out = {};
    (params || []).forEach(p => {
      const ms = resolveParamMembers(p);
      const valTxt = resolveParamVal(p, ms);
      const mSummary = ms.length
        ? ' { ' + ms.slice(0, 4).map(m => `${m[0]} = ${m[2]}`).join('; ') + (ms.length > 4 ? '; ...' : '') + ' }'
        : (p.note ? ` (${p.note})` : '');
      out[`入参 ${p.name}`] = `${p.type} = ${valTxt}${mSummary}`;
    });
    return out;
  }

  function positionTooltip(tt, ev, preferRightOfSidebar) {
    const r = tt.getBoundingClientRect();
    const tw = Math.min(490, Math.max(260, r.width || 440));
    const th = Math.min(window.innerHeight - 24, r.height || 260);
    const minLeft = preferRightOfSidebar ? 292 : 12;
    const maxLeft = Math.max(minLeft, window.innerWidth - tw - 12);
    const maxTop = Math.max(44, window.innerHeight - th - 12);
    const clamp = (lx, ty) => [Math.max(minLeft, Math.min(maxLeft, lx)), Math.max(44, Math.min(maxTop, ty))];
    const blockers = Array.from(document.querySelectorAll('.t4-struct-card, #t7-shell-card, #t7-genpool-card, #t7-live-params-card, #t7-code-overlay')).map(el => {
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden') return null;
      const br = el.getBoundingClientRect();
      return (br.width > 12 && br.height > 12) ? br : null;
    }).filter(Boolean);
    const candidates = [
      clamp(ev.clientX - tw - 18, ev.clientY - th * 0.45),
      clamp(ev.clientX + 18, ev.clientY + 14),
      clamp(ev.clientX + 18, ev.clientY - th - 16),
      clamp(ev.clientX - tw - 18, ev.clientY + 14),
      clamp(ev.clientX - tw - 18, ev.clientY - th - 16),
      clamp(minLeft + 8, maxTop - 8),
      clamp(minLeft + 8, 56)
    ];
    let best = candidates[1], bestScore = Infinity;
    for (const [cx, cy] of candidates) {
      let ov = 0;
      for (const b of blockers) {
        const ix = Math.max(0, Math.min(cx + tw, b.right) - Math.max(cx, b.left));
        const iy = Math.max(0, Math.min(cy + th, b.bottom) - Math.max(cy, b.top));
        ov += ix * iy;
      }
      if (ov === 0) { best = [cx, cy]; break; }
      if (ov < bestScore) { bestScore = ov; best = [cx, cy]; }
    }
    tt.style.left = Math.round(best[0]) + 'px';
    tt.style.top = Math.round(best[1]) + 'px';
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
    t7GenPoolAnchor = null;
    t7StructTowers = [];
    t7ListRails = [];
    t7Layer.innerHTML = '';
    if (t7StructLayer) t7StructLayer.innerHTML = '';
    const gpCard = document.getElementById('t7-genpool-card');
    if (gpCard) gpCard.style.display = 'none';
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

  const T7_CIRC = ['', '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫'];
  function toCircNum(n) {
    const k = Math.round(n || 0);
    return (k >= 1 && k < T7_CIRC.length) ? T7_CIRC[k] : `(${k})`;
  }

  function ensureT7TemporalCss() {
    if (document.getElementById('t7-temporal-order-css')) return;
    const st = document.createElement('style');
    st.id = 't7-temporal-order-css';
    st.textContent = `
      #tab7-stage .label-3d.t7-pipe-badge {
        transform: translate(-50%, -50%) !important;
        transform-origin: center center !important;
        font-size: clamp(9.0px, calc(8.8px * var(--lbl-zoom, 1)), 15.5px) !important;
        line-height: 1.16 !important;
        padding: 1.5px 5.5px !important;
        border-radius: 999px !important;
        white-space: nowrap !important;
        max-width: clamp(160px, calc(190px * var(--lbl-zoom, 1)), 280px) !important;
        overflow: visible;
        background: rgba(7, 15, 30, 0.96) !important;
        border: 1.2px solid #fbbf24 !important;
        color: #fef08a !important;
        font-weight: 800;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.78);
        pointer-events: auto;
        cursor: grab;
        z-index: 6;
      }
      #tab7-stage .label-3d.t7-pipe-badge.is-origin {
        border-color: rgba(52, 211, 153, 0.88) !important;
        color: #a7f3d0 !important;
        font-size: clamp(8.8px, calc(8.4px * var(--lbl-zoom, 1)), 14px) !important;
        opacity: 0.92;
      }
      #tab7-stage .label-3d.t7-pipe-badge.is-param {
        border-color: rgba(217, 119, 6, 0.72) !important;
        color: #fcd34d !important;
        font-size: clamp(8.6px, calc(8.2px * var(--lbl-zoom, 1)), 14px) !important;
        opacity: 0.88;
      }
      #tab7-stage .label-3d.t7-pipe-badge.is-struct {
        border-color: rgba(56, 189, 248, 0.90) !important;
        color: #bae6fd !important;
        font-size: clamp(8.8px, calc(8.4px * var(--lbl-zoom, 1)), 14px) !important;
      }
      #tab7-stage .label-3d .t7-bay-ord,
      .t7-struct-card .t7-bay-ord {
        display: inline-block;
        padding: 0 3.5px;
        border-radius: 999px;
        font-weight: 800;
        font-size: 0.80em;
        line-height: 1.20;
        vertical-align: middle;
        background: rgba(14, 116, 144, 0.50);
        border: 1px solid rgba(56, 189, 248, 0.78);
        color: #bae6fd;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .t7-struct-card .t7-bay-ord {
        font-size: max(9.5px, 0.84em);
      }
      #tab7-stage .label-3d .t7-bay-ord {
        display: table;
        margin: 0 auto 2px;
        padding: 0.5px 4.5px;
        font-size: clamp(9.2px, 0.88em, 11.5px);
      }
      #tab7-stage .label-3d[data-node-id="t7_vfs_static_hdr"] .t7-bay-ord {
        font-size: clamp(7.8px, 0.84em, 10.5px);
        padding: 0.5px 3px;
      }
      #tab7-stage .label-3d .t7-bay-ord.is-new,
      .t7-struct-card .t7-bay-ord.is-new {
        background: rgba(180, 83, 9, 0.60);
        border-color: #fbbf24;
        color: #fef08a;
      }
      #tab7-stage .label-3d .t7-bay-ord.is-passive,
      .t7-struct-card .t7-bay-ord.is-passive {
        background: rgba(30, 41, 59, 0.72);
        border-color: rgba(100, 116, 139, 0.60);
        color: #94a3b8;
        font-weight: 600;
      }
      #tab7-stage .label-3d.t4-layer-tag.xa-tag {
        max-width: calc(250px * var(--lbl-zoom, 1)) !important;
        white-space: pre-line !important;
        text-align: left !important;
        font-size: calc(7.1px * var(--lbl-zoom, 1)) !important;
      }
      #tab7-stage .label-3d.t4-layer-tag.xa-struct-tag {
        max-width: calc(260px * var(--lbl-zoom, 1)) !important;
        font-size: calc(6.7px * var(--lbl-zoom, 1)) !important;
        line-height: 1.12 !important;
        padding: calc(1.5px * var(--lbl-zoom, 1)) calc(4.5px * var(--lbl-zoom, 1)) !important;
        white-space: pre-line !important;
        text-align: left !important;
        background: rgba(8, 22, 42, 0.96) !important;
        border-color: #38bdf8 !important;
        color: #bae6fd !important;
      }
      #tab7-stage .label-3d.t4-cell.xa-struct-field {
        max-width: calc(250px * var(--lbl-zoom, 1)) !important;
        font-size: calc(5.8px * var(--lbl-zoom, 1)) !important;
        line-height: 1.12 !important;
        padding: calc(2px * var(--lbl-zoom, 1)) calc(5px * var(--lbl-zoom, 1)) !important;
        white-space: pre !important;
        text-align: left !important;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace !important;
        background: rgba(10, 20, 38, 0.96) !important;
        border-color: #38bdf8 !important;
        color: #e0f2fe !important;
      }
      #tab7-stage .label-3d.t4-cell.xa-struct-field.active-field {
        border-color: #38bdf8 !important;
        color: #e0f2fe !important;
        background: rgba(10, 28, 52, 0.96) !important;
        box-shadow: 0 0 10px rgba(56, 189, 248, 0.32);
      }
      #tab7-stage .label-3d.t4-layer-tag.xa-node-tag {
        max-width: calc(265px * var(--lbl-zoom, 1)) !important;
        font-size: calc(6.2px * var(--lbl-zoom, 1)) !important;
        line-height: 1.12 !important;
        padding: calc(1.5px * var(--lbl-zoom, 1)) calc(5px * var(--lbl-zoom, 1)) !important;
        white-space: pre-line !important;
        text-align: left !important;
        transform: translate(-50%, -50%) !important;
        background: rgba(24, 15, 48, 0.96) !important;
        border-color: #a78bfa !important;
        color: #e9d5ff !important;
      }
      #tab7-stage .label-3d.t1-xa-slot {
        max-width: calc(235px * var(--lbl-zoom, 1)) !important;
        white-space: pre-line !important;
        text-align: left !important;
        line-height: 1.08 !important;
        font-size: calc(6.0px * var(--lbl-zoom, 1)) !important;
        padding: calc(1px * var(--lbl-zoom, 1)) calc(3.5px * var(--lbl-zoom, 1)) !important;
      }
    `;
    document.head.appendChild(st);
  }

  function isBeatLookupFlow(beat) {
    const st = (beat && beat.modelState) || {};
    if (st.vfs && st.vfs.stage === 'fops_swapped') return true;
    const lbl = String((beat && beat.label) || '');
    return /\b(open|chrdev_open|lookup|ioctl|alloc|mmap)\b/i.test(lbl);
  }

  function getCausalOrderForBeat(beat) {
    const st = (beat && beat.modelState) || {};
    const mnts = Array.isArray(beat && beat.mounts) ? beat.mounts : [];
    const isPhysXa = !!((st.xa && st.xa.prefix === 'PHYS_XA') || (st.xarray && st.xarray.prefix === 'PHYS_XA'));
    if (isPhysXa && (st.genpool || mnts.includes('genpool'))) {
      return ['genpool', 'vfs', 'chrdevs', 'cdev_map', 'xarray', 'array_table', 'array', 'devtmpfs_tree', 'anon', 'list'];
    }
    return isBeatLookupFlow(beat)
      ? ['vfs', 'chrdevs', 'cdev_map', 'xarray', 'array_table', 'array', 'genpool', 'devtmpfs_tree', 'anon', 'list']
      : ['chrdevs', 'xarray', 'cdev_map', 'genpool', 'devtmpfs_tree', 'vfs', 'array_table', 'array', 'anon', 'list'];
  }

  function beatHasShellDiff(chain, bi) {
    const beats = (chain && chain.beats) || [];
    const beat = beats[bi];
    if (!beat) return false;
    const fkNorm = normFocusBayKey(beat.focusBay);
    if (fkNorm === 'shell') return true;
    const sh = (beat.modelState && beat.modelState.shell) || null;
    if (!sh) return false;
    const lines = [...(sh.dev || []), ...(sh.sys || []), ...(sh.proc || [])];
    if (lines.some(l => /^[+~!\-]/.test(String(l).trim()) && !String(l).trim().startsWith('---'))) return true;
    const prev = bi > 0 ? beats[bi - 1] : null;
    const pSh = (prev && prev.modelState && prev.modelState.shell) || null;
    if (!pSh) return false;
    const pSet = new Set([...(pSh.dev || []), ...(pSh.sys || []), ...(pSh.proc || [])].map(s => String(s).trim()));
    return lines.some(s => s && !pSet.has(String(s).trim()));
  }

  const T7_FOCUS_ALIAS = {
    procfs: 'shell',
    procfs_sys: 'shell',
    wood: 'devtmpfs_tree',
    xa: 'xarray',
    cdev: 'cdev_map',
    arrayTable: 'array_table',
    structs: 'struct'
  };
  function normFocusBayKey(fb) {
    return fb ? (T7_FOCUS_ALIAS[fb] || fb) : '';
  }
  function getBayStateSlice(st, bayKey) {
    if (!st) return undefined;
    if (bayKey === 'xarray') return st.xa || st.xarray;
    if (bayKey === 'cdev_map') return st.cdev;
    if (bayKey === 'devtmpfs_tree') return st.wood;
    if (bayKey === 'array_table') return st.arrayTable;
    return st[bayKey];
  }
  function isBayPlaceholderInBeat(b, bayKey) {
    const st = (b && b.modelState) || {};
    if (bayKey === 'vfs') return !st.vfs || ['none', 'class_only', 'unmounted', 'empty'].includes(st.vfs.stage);
    if (bayKey === 'cdev_map') return !st.cdev || st.cdev.mode === 'none' || st.cdev.mode === 'reserve';
    if (bayKey === 'xarray') return !(st.xa || st.xarray);
    if (bayKey === 'genpool') return !st.genpool;
    if (bayKey === 'anon') return !st.anon;
    if (bayKey === 'devtmpfs_tree') return !st.wood;
    if (bayKey === 'chrdevs') return !st.chrdevs;
    if (bayKey === 'list') {
      return !st.list || (Array.isArray(st.list.nodes) && st.list.nodes.length === 0 && (st.list.litIdx === undefined || st.list.litIdx < 0));
    }
    return false;
  }
  function isDeLitTransition(prevSl, curSl) {
    if (!prevSl || !curSl) return false;
    try {
      const strip = s => JSON.stringify(s, (k, v) => (k === 'litIdx' || k === 'lit' ? undefined : v));
      if (strip(prevSl) !== strip(curSl)) return false;
      const curLitOff = (curSl.litIdx === -1 || curSl.lit === undefined || curSl.lit === false);
      const prevLitOn = (prevSl.litIdx >= 0 || (prevSl.lit !== undefined && prevSl.lit !== false && prevSl.lit !== -1));
      return curLitOff && prevLitOn;
    } catch (_) { return false; }
  }
  function isBayActiveInBeat(chain, bi, bayKey) {
    const beats = (chain && chain.beats) || [];
    const b = beats[bi] || {};
    if (Array.isArray(b.activeBays)) return b.activeBays.includes(bayKey);
    if (isBayPlaceholderInBeat(b, bayKey)) return false;
    const focusKey = normFocusBayKey(b.focusBay);
    if (focusKey === bayKey) return true;

    const st = b.modelState || {};
    const prev = bi > 0 ? beats[bi - 1] : null;
    const prevSt = (prev && prev.modelState) || {};
    const mList = Array.isArray(b.mounts) ? b.mounts : ((chain && chain.mounts) || []);
    const pmList = prev ? (Array.isArray(prev.mounts) ? prev.mounts : ((chain && chain.mounts) || [])) : [];
    const wasMounted = !!prev && pmList.includes(bayKey) && !isBayPlaceholderInBeat(prev, bayKey);

    if (bayKey === 'chrdevs') {
      const rows = (st.chrdevs && st.chrdevs.rows) || [];
      return rows.some(r => r && (r.state === 'add' || r.state === 'del' || r.lit === true)) || (!wasMounted && bi === 0);
    }
    const curSl = getBayStateSlice(st, bayKey);
    const prevSl = getBayStateSlice(prevSt, bayKey);
    const isLookup = isBeatLookupFlow(b);

    if (bayKey === 'vfs') {
      if (!wasMounted) return true;
      if (curSl.stage !== prevSl.stage) return true;
      if (curSl.priv !== prevSl.priv && curSl.priv !== '未open') return true;
      if (!focusKey && isLookup && (curSl.litDentry || curSl.litInode || curSl.litFile) && (
        curSl.litDentry !== prevSl.litDentry || curSl.litInode !== prevSl.litInode || curSl.litFile !== prevSl.litFile || (!mList.includes('cdev_map') && !mList.includes('xarray'))
      )) return true;
      return false;
    }
    if (bayKey === 'cdev_map') {
      if (!wasMounted) return true;
      if (curSl.mode !== prevSl.mode) return true;
      if (curSl.mapHint && curSl.mapHint !== prevSl.mapHint) return true;
      if (st.vfs && prevSt.vfs && st.vfs.stage === 'fops_swapped' && prevSt.vfs.stage !== 'fops_swapped') return true;
      if (!focusKey && isLookup && curSl.lit && !isDeLitTransition(prevSl, curSl)) return true;
      return false;
    }
    if (bayKey === 'xarray') {
      if (!wasMounted) return true;
      if (curSl.slots !== prevSl.slots || curSl.prefix !== prevSl.prefix) return true;
      if (JSON.stringify(curSl.opsNames) !== JSON.stringify(prevSl.opsNames)) return true;
      if (curSl.litIdx !== undefined && curSl.litIdx >= 0) return true;
      if (!focusKey && isLookup && curSl.litIdx !== prevSl.litIdx) return true;
      return false;
    }
    if (!wasMounted) return true;
    if (JSON.stringify(curSl) !== JSON.stringify(prevSl) && !isDeLitTransition(prevSl, curSl)) return true;
    return false;
  }

  function computeBeatTemporalOrder(chain, beatIdx) {
    const beats = (chain && chain.beats) || [];
    const bayFirstBeat = {};
    const bayOrd = {};
    const curOrdMap = {};
    const activeBaysMap = {};
    const placeholderBaysMap = {};
    let ordCounter = 0;
    const regBay = (key, bi) => {
      if (bayFirstBeat[key] === undefined) {
        bayFirstBeat[key] = bi;
        ordCounter += 1;
        bayOrd[key] = ordCounter;
      }
    };
    const isDynamicFor = b => Array.isArray(b && b.mounts);
    const maxBi = Math.min(beatIdx, beats.length - 1);
    for (let bi = 0; bi <= maxBi; bi++) {
      const b = beats[bi] || {};
      const st = b.modelState || {};
      const mList = Array.isArray(b.mounts) ? b.mounts : ((chain && chain.mounts) || []);
      const dyn = isDynamicFor(b);
      const present = {
        vfs: mList.includes('vfs') || (!dyn && !!st.vfs),
        chrdevs: mList.includes('chrdevs') || (!dyn && !!st.chrdevs),
        cdev_map: mList.includes('cdev_map') || (!dyn && !!st.cdev),
        xarray: mList.includes('xarray') || (!dyn && !!(st.xa || st.xarray)),
        array_table: (mList.includes('array_table') && !st.array) || (!dyn && !!st.arrayTable),
        array: ((mList.includes('array') || !!st.array) && !st.arrayTable),
        genpool: mList.includes('genpool') || (!dyn && !!st.genpool),
        procfs_sys: false,
        devtmpfs_tree: mList.includes('devtmpfs_tree') || (!dyn && !!st.wood),
        anon: mList.includes('anon') || (!dyn && !!st.anon),
        list: mList.includes('list') || (!dyn && !!st.list)
      };
      let curSeq = 0;
      const orderKeys = getCausalOrderForBeat(b);
      orderKeys.forEach(k => {
        if (!present[k]) return;
        const isPh = isBayPlaceholderInBeat(b, k);
        if (!isPh) regBay(k, bi);
        if (bi === maxBi) {
          if (isPh) {
            placeholderBaysMap[k] = true;
            return;
          }
          const activeNow = isBayActiveInBeat(chain, bi, k);
          if (activeNow) {
            activeBaysMap[k] = true;
            curSeq += 1;
            curOrdMap[k] = curSeq;
            if (isBeatLookupFlow(b) && k === 'cdev_map' && present.vfs && st.vfs && st.vfs.stage === 'fops_swapped') {
              curSeq += 1; // match return replace_fops hop number
            }
          }
        }
      });
      const bStructs = Array.isArray(st.structs) ? st.structs : [];
      let structBaseOrd = null;
      bStructs.forEach((sp, si) => {
        if (sp && sp.structId) {
          const sk = 'struct:' + sp.structId;
          regBay(sk, bi);
          if (bi === maxBi) {
            if (si === 0) {
              curSeq += 1;
              structBaseOrd = curSeq;
              curOrdMap[sk] = curSeq;
            } else if (structBaseOrd !== null) {
              curOrdMap[sk] = structBaseOrd;
            }
          }
        }
      });
      if (beatHasShellDiff(chain, bi)) {
        regBay('shell', bi);
        if (bi === maxBi) {
          curSeq += 1;
          curOrdMap['shell'] = curSeq;
        }
      }
    }
    if (bayFirstBeat.shell === undefined) regBay('shell', beatIdx);
    t7TemporalInfo = {
      bayFirstBeat,
      bayOrd,
      curOrdMap,
      activeBaysMap,
      placeholderBaysMap,
      totalBeats: Math.max(1, beats.length),
      beatIdx,
      isLookupFlow: isBeatLookupFlow(beats[beatIdx])
    };
    return t7TemporalInfo;
  }

  function applyTemporalBadgeToHeader(rec, bayKey) {
    if (!rec || !rec.el || rec.el.querySelector('.t7-bay-ord')) return;
    const info = t7TemporalInfo || {};
    const curOrd = info.curOrdMap && info.curOrdMap[bayKey];
    const globOrd = info.bayOrd && info.bayOrd[bayKey];
    const fb = info.bayFirstBeat && info.bayFirstBeat[bayKey];
    const isPh = !!(info.placeholderBaysMap && info.placeholderBaysMap[bayKey]);
    if (isPh) {
      const rawTxt = rec.el.textContent || '';
      rec.el.textContent = '';
      const sp = document.createElement('span');
      sp.className = 't7-bay-ord is-passive';
      sp.textContent = (rec.nodeId === 't7_vfs_static_hdr') ? '⏱待建' : '⏱待建 · 本拍未生成';
      const lbl = document.createElement('span');
      lbl.className = 't7-hdr-main';
      lbl.textContent = rawTxt;
      rec.el.appendChild(sp);
      rec.el.appendChild(lbl);
      return;
    }
    if ((curOrd === undefined && globOrd === undefined) || fb === undefined) return;
    const isNew = (curOrd !== undefined && fb === info.beatIdx);
    const isPassive = (curOrd === undefined);
    const total = info.totalBeats || 1;
    const ordTxt = curOrd !== undefined
      ? `⏱${toCircNum(curOrd)}`
      : (fb === info.beatIdx ? '⏱基线' : '⏱上下文');
    const stateTxt = isNew
      ? `新${fb + 1}/${total}★`
      : (fb === info.beatIdx ? '未变更' : `承前@${fb + 1}/${total}`);
    const tagTxt = (rec.nodeId === 't7_vfs_static_hdr')
      ? (curOrd !== undefined ? `${ordTxt}·${fb + 1}/${total}${isNew ? '★' : ''}` : (fb === info.beatIdx ? '⏱基线·未变更' : `⏱承前·${fb + 1}/${total}`))
      : `${ordTxt} · ${stateTxt}`;
    const rawTxt = rec.el.textContent || '';
    rec.el.textContent = '';
    const sp = document.createElement('span');
    sp.className = 't7-bay-ord' + (isNew ? ' is-new' : (isPassive ? ' is-passive' : ''));
    sp.textContent = tagTxt;
    const lbl = document.createElement('span');
    lbl.className = 't7-hdr-main';
    lbl.textContent = rawTxt;
    rec.el.appendChild(sp);
    rec.el.appendChild(lbl);
  }

  function tagBayTemporalHeader(startLabelIdx, bayKey) {
    for (let i = startLabelIdx; i < t7Labels.length; i++) {
      const rec = t7Labels[i];
      if (!rec || !rec.nodeId) continue;
      if (rec.nodeId === 't7_vfs_static_hdr' || rec.nodeId.endsWith('_hdr') || rec.nodeId.endsWith('rackhdr')) {
        applyTemporalBadgeToHeader(rec, bayKey);
        break;
      }
    }
  }

  function drawPipeSpecNow(sp, withBeam) {
    if (!sp || !sp.pA || !sp.pB || !t7PipeGroup) return;
    sp.pA.updateMatrixWorld(true);
    sp.pB.updateMatrixWorld(true);
    const wp1 = new THREE.Vector3(), wp2 = new THREE.Vector3();
    sp.pA.getWorldPosition(wp1);
    sp.pB.getWorldPosition(wp2);
    if (wp1.distanceToSquared(wp2) < 0.04) return;
    // Strict linear back-plane CurvePath (zero CatmullRom overshoot): exits back (-0.32) -> back plane -> target back (-0.32)
    const zBack = (sp.zBow !== undefined && sp.zBow < 0) ? sp.zBow : -1.35;
    const p1Dock = new THREE.Vector3(wp1.x, wp1.y, Math.min(wp1.z, -0.32));
    const b1 = new THREE.Vector3(wp1.x, wp1.y, zBack);
    const b2 = new THREE.Vector3(wp2.x, wp2.y, zBack);
    const p2Dock = new THREE.Vector3(wp2.x, wp2.y, Math.min(wp2.z, -0.32));
    const curve = new THREE.CurvePath();
    if (p1Dock.distanceToSquared(b1) > 1e-4) curve.add(new THREE.LineCurve3(p1Dock, b1));
    if (b1.distanceToSquared(b2) > 1e-4) curve.add(new THREE.LineCurve3(b1, b2));
    if (b2.distanceToSquared(p2Dock) > 1e-4) curve.add(new THREE.LineCurve3(b2, p2Dock));
    const mat = new THREE.MeshStandardMaterial({
      color: sp.colHex, emissive: sp.colHex,
      emissiveIntensity: sp.role === 'param' ? 0.34 : 0.60,
      transparent: true, opacity: sp.role === 'param' ? 0.66 : 0.92
    });
    const r = sp.radius || 0.055;
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, r, 8, false), mat);
    t7PipeGroup.add(tube);

    // Directional 3D ConeGeometry arrowhead along visible main span (b1 -> b2) or entry dock
    const mainDir = new THREE.Vector3().subVectors(b2, b1);
    const mainLen = mainDir.length();
    if (mainLen > 2.2) {
      mainDir.normalize();
      const conePos = b1.clone().lerp(b2, sp.arrowT !== undefined ? sp.arrowT : 0.86);
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(r * 3.1, r * 7.6, 12),
        new THREE.MeshStandardMaterial({ color: sp.colHex, emissive: sp.colHex, emissiveIntensity: 0.78 })
      );
      cone.position.copy(conePos);
      cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), mainDir);
      t7PipeGroup.add(cone);
    } else if (b2.distanceTo(p2Dock) > 0.25) {
      const dockDir = new THREE.Vector3().subVectors(p2Dock, b2).normalize();
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(r * 2.8, r * 6.8, 12),
        new THREE.MeshStandardMaterial({ color: sp.colHex, emissive: sp.colHex, emissiveIntensity: 0.78 })
      );
      cone.position.copy(b2).lerp(p2Dock, 0.72);
      cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dockDir);
      t7PipeGroup.add(cone);
    }

    // Attach live-updating numbered temporal pipe badge cleanly in inter-bay air gap
    if (sp.badgeText) {
      if (!sp._initWp1) {
        sp._initWp1 = wp1.clone();
        sp._initWp2 = wp2.clone();
      }
      let midPt;
      if (sp.fixedMidPos) {
        const dx = 0.5 * ((wp1.x - sp._initWp1.x) + (wp2.x - sp._initWp2.x));
        const dy = 0.5 * ((wp1.y - sp._initWp1.y) + (wp2.y - sp._initWp2.y));
        midPt = new THREE.Vector3(sp.fixedMidPos.x + dx, sp.fixedMidPos.y + dy, 0.25);
      } else {
        midPt = b1.clone().lerp(b2, sp.midT !== undefined ? sp.midT : 0.5);
        if (sp.clampMinX !== undefined) midPt.x = Math.max(midPt.x, sp.clampMinX);
        if (sp.clampMaxX !== undefined) midPt.x = Math.min(midPt.x, sp.clampMaxX);
        midPt.y += (sp.midYOff || 0);
        midPt.z = 0.25;
      }
      if (!sp._midObj) {
        sp._midObj = new THREE.Object3D();
        sp._midObj.position.copy(midPt);
        t7PipeGroup.add(sp._midObj);
        const roleCls = sp.role ? `is-${sp.role}` : '';
        sp._labelRec = addLabel(sp._midObj, sp.badgeText, `t7-pipe-badge ${roleCls}`, sp.meta || null, {
          nodeId: sp.nodeId || '',
          noLeader: true,
          anchorCfg: { ax: 0, ay: 0, az: 0, attach: 'center' }
        });
      } else {
        sp._midObj.position.copy(midPt);
        if (sp._midObj.parent !== t7PipeGroup) t7PipeGroup.add(sp._midObj);
      }
    }

    if (withBeam) fireT7Beam(curve, sp.colHex);
  }

  function rebuildT7Pipes(withBeam) {
    if (!t7PipeGroup) return;
    while (t7PipeGroup.children.length > 0) t7PipeGroup.remove(t7PipeGroup.children[0]);
    t7PipeSpecs.forEach(sp => drawPipeSpecNow(sp, !!withBeam));
  }

  function makeArchedBridgePipe(pA, pB, colHex, radius, zBow, pipeOpts) {
    if (!pA || !pB) return;
    const o = pipeOpts || {};
    const sp = {
      pA, pB, colHex, radius, zBow,
      role: o.role || 'causal',
      badgeText: o.badge || o.badgeText || '',
      fixedMidPos: o.fixedMidPos || null,
      midT: o.midT,
      midYOff: o.midYOff,
      clampMinX: o.clampMinX,
      clampMaxX: o.clampMaxX,
      arrowT: o.arrowT,
      nodeId: o.nodeId || '',
      meta: o.meta || null
    };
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
        const cSpecForRole = f.chains && f.chains[it.chainId];
        const roleTag = cSpecForRole && cSpecForRole.isCallbackSet
          ? `回调${k + 1}`
          : (it.kind === 'callback' ? '回调' : (it.kind === 'hop' ? `跳${k + 1}` : (it.isExtra ? '源码' : (isMulti ? '链根' : '独立'))));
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
        const hdrTitle = cSpec && cSpec.isCallbackSet
          ? `📋 并列回调集合#${cNum} (${items.length}回调→同1张3D图·播放=逐个查看)`
          : (isMulti
            ? `🔗 AST调用链#${cNum} (${items.length}函数→同1张3D图)`
            : `⚙ 入口#${cNum}`);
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
        <div class="t7-file-summary"><span style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#e2e8f0;font-weight:700;" title="${escHtml(f.path)}">${escHtml(f.path)}</span>${f.obj ? `(${escHtml(f.obj)}) · ` : ''}共 ${base.length + extras.length} 函数<br/>${escHtml(f.summary)}</div>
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
  const SO_LIB_META = window.TAB7_SO_LIB_META || {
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
    const rawSoLibs = Array.isArray(rawOrig.soLibs || rawOrig.libs) ? (rawOrig.soLibs || rawOrig.libs) : [];
    const soLibs = rawSoLibs.map(lb => typeof lb === 'string'
      ? { shortName: lb, badge: lb.split('\n')[0], kind: 'so', loc: '', desc: lb }
      : lb);
    const hasSoChain = rawOrig.hasSoChain !== undefined
      ? !!rawOrig.hasSoChain
      : (hasUserspaceApp && soLibs.length > 0);
    const rawSteps = Array.isArray(rawOrig.triggerSteps || rawOrig.userSteps || rawOrig.steps)
      ? (rawOrig.triggerSteps || rawOrig.userSteps || rawOrig.steps) : [];
    const steps = rawSteps.map((s, si) => typeof s === 'string'
      ? { lbl: s, depth: si === 0 ? 0 : 1, loc: '', desc: s }
      : s);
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
        cid === 'ch_co_ops' || cid === 'ch_sys_ops' || cid === 'ch_cma_ops' ||
        cid === 'ch_genalloc_multichunk' || cid === 'ch_cxgb4_multipool') {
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
        ch_cma_ops:    { k0: 'K0: dma_buf_get_phys_addr / vmap', l0: 'drivers/dma-buf/dma-buf.c:462', k1: 'K1: dmabuf->ops->get_phys_addr★', l1: 'drivers/dma-buf/heaps/cma_heap.c:246', s: '内核 dma_buf_get_phys_addr() 通过 cma_heap_buf_ops 回调（0 App 直接调用）' },
        ch_genalloc_multichunk: { k0: 'K0: hl_mmu_hr_init / alloc_hop', l0: 'drivers/accel/habanalabs/common/mmu/mmu.c:832,1071', k1: 'K1: 循环+满池扩容调 gen_pool_add_virt', l1: 'lib/genalloc.c:184,277,487', s: 'habanalabs MMU 页表池循环挂入多个 Chunk，并在池满时 L1084 追加 SZ_2M 新 Chunk 后跨链表 alloc（0 App/.so）' },
        ch_cxgb4_multipool: { k0: 'K0: c4iw_rdev_open() L856,861', l0: 'drivers/infiniband/hw/cxgb4/device.c:856,861', k1: 'K1: pblpool/rqtpool_create + alloc/free', l1: 'drivers/infiniband/hw/cxgb4/resource.c:265-420', s: 'Chelsio RDMA c4iw_rdev 同时维护 pbl_pool (256B/bit) 与 rqt_pool (1KB/bit) 两座 gen_pool，各自串多块不连续 Chunk (0 App/.so)' }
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

    const hasArrowEdges = Array.isArray(chain && chain.arrows) && chain.arrows.length > 0;
    const astNodeDepths = hasArrowEdges
      ? (PREFABS.computeChronoTreeDepths
          ? PREFABS.computeChronoTreeDepths(nodes, chain.arrows, 3)
          : nodes.map(n => (n && n.depth !== undefined) ? n.depth : 0))
      : nodes.map(n => (n && n.depth !== undefined) ? n.depth : 0);
    const beatFuncKeys = [];
    const beatDepths = beats.map((b, i) => {
      const ni = b.activeNodeIdx !== undefined ? b.activeNodeIdx : i;
      const nd = nodes[ni] || nodes[0] || {};
      const fk = b.funcKey || nd.funcKey || `${f.id}:${String(nd.fn || b.label).replace(/^[A-D]:\s*/, '').split(/[\n(/]/)[0].trim()}`;
      beatFuncKeys[i] = fk;
      if (b.depth !== undefined) return Math.max(0, Math.min(3, b.depth));
      if (nd.depth !== undefined) return Math.max(0, Math.min(3, nd.depth));
      if (hasArrowEdges) return Math.max(0, Math.min(3, astNodeDepths[ni] || 0));
      const cleanFn = String(nd.fn || (FUNCS[fk] && FUNCS[fk].fn) || b.label)
        .replace(/^[A-D0-9]+[:/.]\s*/, '')
        .split(/[\s(<\n]/)[0]
        .trim();
      for (let p = i - 1; p >= 0; p--) {
        if (beatFuncKeys[p] === fk) return undefined; // resolved in pass 2 to match caller depth
      }
      if (cleanFn && cleanFn !== 'return') {
        for (let p = i - 1; p >= 0; p--) {
          const pf = FUNCS[beatFuncKeys[p]];
          const pCallees = (pf && Array.isArray(pf.callees)) ? pf.callees.map(c => String(c).split('@')[0].trim()) : [];
          if (pCallees.includes(cleanFn)) return { callerIdx: p };
        }
      }
      return 0;
    });
    for (let i = 0; i < beatDepths.length; i++) {
      const v = beatDepths[i];
      if (v === undefined) {
        let matched = 0;
        for (let p = i - 1; p >= 0; p--) {
          if (beatFuncKeys[p] === beatFuncKeys[i]) { matched = typeof beatDepths[p] === 'number' ? beatDepths[p] : 0; break; }
        }
        beatDepths[i] = matched;
      } else if (v && typeof v === 'object' && v.callerIdx !== undefined) {
        const pd = typeof beatDepths[v.callerIdx] === 'number' ? beatDepths[v.callerIdx] : 0;
        beatDepths[i] = Math.min(3, pd + 1);
      }
    }

    const beatSteps = beats.map((b, i) => {
      const nd = nodes[b.activeNodeIdx] || nodes[0] || {};
      const fk = b.funcKey || nd.funcKey || `${f.id}:${String(nd.fn || b.label).replace(/^[A-D]:\s*/, '').split(/[\n(/]/)[0].trim()}`;
      const srcRec = FUNCS[fk] || null;
      const fnShort = (nd.fn || (srcRec ? srcRec.fn : b.label)).split(/[\n(]/)[0].trim();
      const params = enrichParamsForFuncKey(fk, nd.params);
      const cleanLabel = (nd.treeLbl || b.label).replace(/\s+/g, ' ').slice(0, 32);
      const chainVarInfo = (PREFABS.extractCallChainArgsAndVars && PREFABS.buildCodeSymbolTable)
        ? PREFABS.extractCallChainArgsAndVars({
            chain, beat: b, srcRec, liveParams: params, funcsMap: FUNCS, structDb: STRUCT_DB,
            symbolValues: window.TAB7_SYMBOL_VALUES || {}
          })
        : null;
      const mergedParams = params.filter(p => p && p.name && p.name !== '(void)');
      const extraKv = {};
      if (chainVarInfo) {
        (chainVarInfo.calleeCalls || []).forEach(c => {
          (c.args || []).forEach(a => {
            mergedParams.push({
              name: `${c.fn}(${a.paramName})`,
              type: a.type || 'call arg',
              val: a.val,
              structId: a.structId || null,
              members: a.members || []
            });
          });
        });
        (chainVarInfo.runtimeStructs || []).forEach(rs => {
          if (!mergedParams.some(mp => mp.structId === rs.structId)) {
            mergedParams.push({
              name: rs.structId,
              type: `struct ${rs.structId}`,
              val: Object.keys(rs.overrides || {}).length ? `{ ${Object.entries(rs.overrides).slice(0, 3).map(([k, v]) => `.${k}=${v}`).join(', ')} }` : `${rs.members.length} 成员`,
              structId: rs.structId,
              members: rs.members.slice(0, 10)
            });
          }
        });
        (chainVarInfo.activeVars || []).slice(0, 6).forEach(v => {
          extraKv[`变量 ${v.sym}`] = `${v.type || ''} = ${v.val}`;
        });
      }
      const displayParams = mergedParams.length ? mergedParams : params;
      return {
        nodeId: `t7_tree_${i}`,
        lbl: cleanLabel,
        depth: beatDepths[i] || 0,
        isActive: i === beatIdx,
        isDone: i < beatIdx,
        isExternal: !!(nd.isExternal || (srcRec && srcRec.file && !f.path.endsWith(srcRec.file))),
        col: (i === beatIdx) ? 0xf59e0b : (i < beatIdx ? 0x10b981 : 0x38bdf8),
        meta: {
          title: `${cleanLabel} (${fnShort})`,
          pills: [
            [nd.isExternal ? 'purple' : 'blue', (srcRec && srcRec.file) || f.shortName],
            ['amber', displayParams.length ? `${displayParams.length} 结构体/变量实参` : `Beat ${i + 1}/${beats.length}`]
          ],
          desc: (nd.sub ? nd.sub.replace(/\n/g, ' · ') : '') || b.note || '',
          sig: nd.sig || (srcRec && srcRec.sig) || fnShort,
          params: displayParams,
          kv: Object.assign({
            '源码行号': nd.line || f.path,
            '当前阶段': `${i + 1}/${beats.length}`
          }, formatParamsForKv(displayParams), extraKv),
          loc: nd.line || (srcRec ? `${srcRec.file}:${srcRec.line}-${srcRec.endLine}` : f.path),
          code: (nd.code && nd.code.length) ? nd.code.map(([ln, c]) => `${ln}: ${c}`).join('\n') : ((srcRec && srcRec.lines) ? srcRec.lines.map(([ln, c]) => `${ln}: ${c}`).join('\n') : '')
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
      const is3PTree = !!(t7ComputedSpan && t7ComputedSpan.isThreePool);
      kTreeRes = PREFABS.buildCanonicalChronoCallTree3D(kWrap, {
        theme: isKernelFile ? 'kernel' : 'sdk',
        trunkX: T7_TREE_X,
        indentStep: 1.75,
        steps: beatSteps,
        arcs: arcs,
        stepPitch: is3PTree ? 5.0 : undefined,
        yTop: is3PTree ? 18.0 : undefined,
        yBot: is3PTree ? -16.0 : undefined,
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
        const midLeg = window.TAB7_MID_LEGEND_LABEL || '中:VFS/cdev/XA';
        legEl.innerHTML = `${origDot}
          <span><i class="dot" style="background:${isKernelFile ? '#d97706' : '#0284c7'};"></i>${z1Name}</span>
          <span><i class="dot" style="background:#38bdf8;"></i>${escHtml(midLeg)}</span>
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
            makeArchedBridgePipe(uTail, soListRes.headMesh, 0xc084fc, 0.055, -1.65, {
              role: 'origin', badge: '⓪-1 用户→.so', fixedMidPos: { x: 0.5 * (T7_UTREE_X + T7_SOLIST_CX), y: -14.6 }
            });
          }
          if (soListRes && soListRes.tailMesh && firstKernelMesh) {
            makeArchedBridgePipe(soListRes.tailMesh, firstKernelMesh, 0xfbbf24, 0.062, -1.85, {
              role: 'origin', badge: '⓪-2 .so→入口', fixedMidPos: { x: 0.5 * (T7_SOLIST_CX + T7_TREE_X), y: -14.6 }
            });
          }
        } else if (uTail && firstKernelMesh) {
          makeArchedBridgePipe(uTail, firstKernelMesh, 0xc084fc, 0.058, -1.75, {
            role: 'origin', badge: '⓪ App触发', fixedMidPos: { x: 0.5 * (T7_UTREE_X + T7_TREE_X), y: -14.6 }
          });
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
          hdrDx: T7_KTRIG_X < -85 ? 3.8 : 1.8,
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
          makeArchedBridgePipe(ktTail, firstKernelMesh, 0x34d399, 0.060, -1.75, {
            role: 'origin', badge: '⓪ 内核触发', fixedMidPos: { x: 0.5 * (T7_KTRIG_X + T7_TREE_X), y: -14.6 }
          });
        }
      }
    }

    return { treeRes: kTreeRes, activeLeafMesh, curBeat, callerProf };
  }

  // -----------------------------------------------------------------
  // ZONES 2 & 3 (CENTER-LEFT & CENTER-RIGHT):
  // FULL-SCALE 1:1 REUSED MODELS MATCHING TAB 1 / TAB 2 / TAB 4!
  // -----------------------------------------------------------------
  function sliceListNodesForDisplay(rawNodes) {
    const list = Array.isArray(rawNodes)
      ? rawNodes.map((n, idx) => Object.assign({}, n, { _origIdx: idx, _totalCount: rawNodes.length }))
      : [];
    const N = list.length;
    if (N <= 5) return list;
    return [
      list[0],
      list[1],
      {
        _isEllipsis: true,
        _origIdx: 2,
        _totalCount: N,
        _skippedCount: N - 3,
        _skippedStart: 2,
        _skippedEnd: N - 2,
        nodeName: `… 省略 ${N - 3} 个 …`,
        badge: `省略 ${N - 3} 节点`,
        lit: false,
        highlightFields: [],
        overrides: {}
      },
      list[N - 1]
    ];
  }

  function getT7ListLayoutMetrics(dispCount) {
    const cnt = Math.max(1, dispCount || 1);
    const numCols = 1 + cnt;
    const ov = document.getElementById('t7-code-overlay');
    const ovOpen = !!(ov && ov.style.display !== 'none');
    const baseZ = cnt <= 1 ? 248.0 : (cnt === 2 ? 254.0 : (cnt === 3 ? 264.0 : (cnt === 4 ? 278.0 : 288.0)));
    const camZ = baseZ + (ovOpen ? 6.0 : 0.0);
    const hostW = Math.max(820, (t7Host && t7Host.clientWidth) || 1050);
    const hostH = Math.max(600, (t7Host && t7Host.clientHeight) || 850);
    const halfTan = t7Camera ? Math.tan((t7Camera.fov * Math.PI) / 360.0) : Math.tan((42 * Math.PI) / 360.0);
    const pxPerUnit = hostH / (2.0 * halfTan * camZ);
    const availPx = hostW - 48;
    const maxCw = cnt <= 1 ? 210 : (cnt === 2 ? 204 : (cnt === 3 ? 192 : (cnt === 4 ? 176 : 160)));
    const gapPx = cnt >= 4 ? 22 : 28;
    const firstGapPx = cnt <= 2 ? 132 : (cnt === 3 ? 108 : (cnt === 4 ? 92 : 80));
    const fitCw = Math.floor((availPx - firstGapPx - Math.max(0, cnt - 1) * gapPx) / numCols);
    const cw = Math.max(142, Math.min(maxCw, fitCw));
    const nodeStep = (cw + gapPx) / pxPerUnit;
    const firstOffset = (cw + firstGapPx) / pxPerUnit;
    const headOffset = (cw * 0.5 + firstGapPx * 0.54) / pxPerUnit;
    return { cw, nodeStep, firstOffset, headOffset, camZ, pxPerUnit };
  }

  function buildT7StructBay(spec, cx, cy, colIdx) {
    if (!spec || !spec.structId || !PREFABS.buildMatureStructTower3D) return null;
    const def = STRUCT_DB[spec.structId];
    if (!def) return null;
    const isChild = colIdx > 0;
    const isEllipsis = !!spec._isEllipsis;
    const tw = PREFABS.buildMatureStructTower3D(t7MountGroup, {
      cx, cy, def, highlightFields: isEllipsis ? [] : (spec.highlightFields || []), isChild
    });
    tw.worldX = cx;
    tw.worldY = cy;
    tw._fieldIndexMap = {};
    (def.fields || []).forEach((f, fi) => { tw._fieldIndexMap[f.name] = fi; });
    const dragKey = 'struct_' + colIdx;
    registerT7DraggableGroup(tw.group, dragKey);

    if (!t7StructLayer) return tw;
    const hlSet = new Set(spec.highlightFields || []);
    const overrides = spec.overrides || {};
    const rDeps = spec.runtimeDeps || null;
    const card = document.createElement('div');
    card.className = 't4-struct-card t7-struct-card' + (isChild ? ' is-child' : '') + (isEllipsis ? ' is-ellipsis' : '');
    card.dataset.colIdx = String(colIdx);
    card.dataset.structId = isEllipsis ? '__ellipsis__' : spec.structId;
    if (isEllipsis) card.dataset.ellipsis = '1';
    if (spec._isListNode) {
      card.dataset.listNode = '1';
      card.dataset.listOrigIdx = String(spec._listOrigIdx !== undefined ? spec._listOrigIdx : 0);
      if (spec._listNodeLit) card.style.borderColor = '#fbbf24';
      else if (!isEllipsis) card.style.borderColor = '#38bdf8';
    }

    const shortStructName = String(def.name || '').replace(/\s*[（(].*[)）]$/, '').trim() || def.name;
    if (isEllipsis) {
      const skipped = spec._skippedCount || 0;
      const tot = spec._listTotalCount || 0;
      card.innerHTML = `
        <div class="t4-sc-head" title="链表超过 5 个节点，按规则保留前 2 个 + 末尾 1 个（拖拽与3D占位柱同步移动）">
          <div class="t4-sc-title-row">
            <span class="t4-sc-name">… 省略 ${skipped} 个节点</span>
            <div class="t4-sc-actions">
              <span class="t4-sc-loc-inline">${escHtml(shortStructName)} · 共 ${tot} 块</span>
              <span style="font-size:8.2px;color:#94a3b8;white-space:nowrap;">#${spec._skippedStart}..#${spec._skippedEnd}</span>
            </div>
          </div>
        </div>
        <div class="t7-sc-depbanner is-listnode">🔗 链表折叠 · 保留前 2 + 末尾 1 (省略 ${skipped}/${tot})</div>
        <div class="t7-sc-ellipsis-body">
          <div class="t7-sc-el-dots">⇄ &nbsp; · · · &nbsp; ⇄</div>
          <div class="t7-sc-el-count">省略中间 ${skipped} 个链表节点</div>
          <div class="t7-sc-el-note">${escHtml(spec._listHeadName || 'chunks')} 共 ${tot} 个节点（超过 5 个时保留前 2 个 #0、#1 与末尾 #${tot - 1}，中间 #${spec._skippedStart}..#${spec._skippedEnd} 折叠展示）</div>
          <div class="t7-sc-el-ptr">[0] ⇄ [1] ⇄ … ${skipped} 块 … ⇄ [${tot - 1}]</div>
        </div>
        <div class="t4-sc-resize-r" title="水平拉伸宽度"></div>
        <div class="t4-sc-resize-b" title="垂直拉伸高度"></div>
        <div class="t4-sc-resize-grip" title="按住拖拽自由缩放宽高"></div>
      `;
    } else {
      const fieldsHtml = (def.fields || []).map((f, fi) => {
        const rDep = (rDeps && rDeps[f.name] && STRUCT_DB[rDeps[f.name].structId]) ? rDeps[f.name] : null;
        const hasRuntimeDep = Boolean(rDep);
        const isDepOpen = hasRuntimeDep && t7ExpandedDeps.some(d => d.parentColIdx === colIdx && d.fieldName === f.name);
        const isLit = hlSet.has(f.name);
        const valTxt = overrides[f.name] !== undefined ? overrides[f.name] : (f.val || '');
        const depBadgeHtml = hasRuntimeDep
          ? `<span class="t4-sf-depbadge" title="本链当前运行期已绑定依赖：点击在 Tab 7 3D 就地${isDepOpen ? '收起' : '展开'} ${rDep.isListHead ? 'list_head 链表 + ' : ''}struct ${escHtml(rDep.structId)}">⚡ ${isDepOpen ? '▾ 已展开' : '▸ ' + escHtml(rDep.badge || rDep.structId)}</span>`
          : '';
        return `<div class="t4-sf-row${hasRuntimeDep ? ' has-runtime-dep' : ''}${isDepOpen ? ' is-dep-open' : ''}${f.key ? ' is-key' : ''}${isLit ? ' is-expanded' : ''}" data-fi="${fi}" data-fname="${escHtml(f.name)}" data-rdep="${hasRuntimeDep ? escHtml(f.name) : ''}" data-static-sub="${escHtml(f.sub || '')}" title="${escHtml(valTxt)}">
          <div class="t4-sf-col1">
            <span class="t4-sf-decl"><span style="color:#64748b;">${fi + 1}.</span> ${fieldDeclHtml(f)}${depBadgeHtml}</span>
          </div>
          <div class="t4-sf-val">${escHtml(valTxt)}</div>
        </div>`;
      }).join('');

      const depBannerHtml = spec._isListNode
        ? `<div class="t7-sc-depbanner is-listnode" title="双向链表展开节点">🔗 链表节点 [${(spec._listOrigIdx || 0) + 1}/${spec._listTotalCount || 1}] ${escHtml(spec._listNodeLabel || '')} ← ${escHtml(spec._parentStructId || '')}.${escHtml(spec._parentField || '')}</div>`
        : (spec._parentStructId
          ? `<div class="t7-sc-depbanner" title="当前运行步产生并绑定的子结构体依赖">🔗 运行依赖展开 ← ${escHtml(spec._parentStructId)}.${escHtml(spec._parentField)} (${escHtml(spec._parentBadge || '')})</div>`
          : '');
      const hdrTitleTxt = spec._isListNode ? `${spec._listNodeLabel}` : shortStructName;
      const hdrSubLocTxt = spec._isListNode
        ? `${shortStructName} · ${(def.loc || '').split('/').pop()}`
        : (def.loc || '');
      const stKey = `struct:${spec.structId}`;
      const stCurOrd = t7TemporalInfo && t7TemporalInfo.curOrdMap && t7TemporalInfo.curOrdMap[stKey];
      const stOrd = stCurOrd;
      const stFb = t7TemporalInfo && t7TemporalInfo.bayFirstBeat && t7TemporalInfo.bayFirstBeat[stKey];
      const stTot = (t7TemporalInfo && t7TemporalInfo.totalBeats) || 1;
      const stIsNew = (stFb !== undefined && stFb === (t7TemporalInfo && t7TemporalInfo.beatIdx));
      const stIsPassive = (stOrd === undefined);
      const stRelTag = (stOrd !== undefined && colIdx > 0) ? '↳' : '';
      const stOrdHtml = (!spec._isListNode && !spec._parentStructId && stFb !== undefined)
        ? `<span class="t7-bay-ord${stIsNew ? ' is-new' : (stIsPassive ? ' is-passive' : '')}">${stIsPassive ? '⏱上下文' : `⏱${toCircNum(stOrd)}${stRelTag}`}·${stIsNew ? (stIsPassive ? '基线' : `新${stFb + 1}/${stTot}★`) : `承前@${stFb + 1}/${stTot}`}</span>`
        : '';
      card.innerHTML = `
        <div class="t4-sc-head" title="${escHtml(def.name + '\n' + (def.role || ''))} (拖拽标题与3D模型整体同步移动 · 右下角⤡缩放)">
          <div class="t4-sc-title-row">
            <span class="t4-sc-name">${escHtml(hdrTitleTxt)}</span>
            <div class="t4-sc-actions">
              <button class="t4-sc-expand-btn" title="放大 / 还原窗口尺寸">⤢</button>
              <span style="font-size:8.2px;color:#38bdf8;white-space:nowrap;">${(def.fields || []).length}成员</span>
            </div>
          </div>
          <div class="t7-sc-metarow" style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:2px;">
            ${stOrdHtml}
            <span class="t4-sc-loc-inline">${escHtml(hdrSubLocTxt)}</span>
          </div>
        </div>
        ${depBannerHtml}
        <div class="t4-sc-colhdr"><span>列1 · 成员声明</span><span>列2 · 含义与运行值</span></div>
        <div class="t4-sc-fields">${fieldsHtml}</div>
        <div class="t4-sc-resize-r" title="水平拉伸宽度"></div>
        <div class="t4-sc-resize-b" title="垂直拉伸高度"></div>
        <div class="t4-sc-resize-grip" title="按住拖拽自由缩放宽高"></div>
      `;

      card.querySelectorAll('.t4-sf-row').forEach(rowEl => {
        const fi = parseInt(rowEl.dataset.fi, 10);
        const fname = rowEl.dataset.fname || '';
        const rdepKey = rowEl.dataset.rdep || '';
        const staticSub = rowEl.dataset.staticSub || '';
        const valTxt = overrides[fname] !== undefined ? overrides[fname] : ((def.fields[fi] && def.fields[fi].val) || '');
        rowEl.addEventListener('pointerenter', () => {
          const b = tw.fieldBrickMap[fi];
          if (b) b.scale.set(1.35, 1.35, 1.35);
        });
        rowEl.addEventListener('pointerleave', () => {
          const b = tw.fieldBrickMap[fi];
          if (b) b.scale.set(1, 1, 1);
        });
        if (rdepKey && rDeps && rDeps[rdepKey]) {
          rowEl.addEventListener('click', ev => {
            ev.stopPropagation();
            toggleT7RuntimeDep(colIdx, rdepKey, rDeps[rdepKey]);
          });
        } else {
          rowEl.addEventListener('click', ev => {
            ev.stopPropagation();
            inspectMeta({
              title: `${shortStructName}.${fname}`,
              pills: [['slate', staticSub ? `静态定义含 struct ${staticSub} (本链当前步未产生，不建依赖)` : '普通成员']],
              desc: staticSub
                ? `当前执行流至本步并未产生/绑定该 ${staticSub} 实例，按运行时因果规则不建立 Tab 7 自动展开依赖。`
                : `成员当前值: ${valTxt || '(未修改)'}`,
              kv: { '所属结构体': shortStructName, '成员': fname, '当前值': valTxt || '(默认)', '运行时依赖': '无 (非本执行流当前步产出)' },
              loc: def.loc || ''
            }, null);
          });
        }
      });
    }

    t7StructLayer.appendChild(card);
    const rec = {
      colIdx,
      structId: spec.structId,
      isListNode: !!spec._isListNode,
      isEllipsis: isEllipsis,
      listDispCount: spec._listDispCount || 0,
      fieldCount: tw.fieldCount || (def.fields || []).length,
      tG: tw.group,
      worldX: tw.group.position.x,
      worldY: tw.group.position.y,
      towerW: tw.towerW,
      towerH: tw.towerH,
      lastZoomK: 1.0,
      cardEl: card,
      userW: null, userH: null, userDx: 0, userDy: 0,
      onDragWorld: (dxPx, dyPx, startWorld) => {
        if (!t7Camera || !t7Host) return;
        const dist = Math.max(4, t7Camera.position.z - (tw.group.position.z || 0));
        const vFov = (t7Camera.fov * Math.PI) / 180;
        const visH = 2 * Math.tan(vFov * 0.5) * dist;
        const worldPerPx = visH / Math.max(1, t7Host.clientHeight);
        rec.worldX = startWorld.x + dxPx * worldPerPx;
        rec.worldY = startWorld.y - dyPx * worldPerPx;
        tw.worldX = rec.worldX;
        tw.worldY = rec.worldY;
        tw.group.position.set(rec.worldX, rec.worldY, 0);
        t7ModelOffsets[dragKey] = { x: rec.worldX, y: rec.worldY, z: 0 };
        rec.userDx = 0;
        rec.userDy = 0;
        rebuildT7Pipes();
      }
    };
    if (bridge.attachStructCardResize) {
      bridge.attachStructCardResize(card, rec, () => ({ w: t7Host.clientWidth, h: t7Host.clientHeight }));
    }
    t7StructTowers.push(rec);
    return tw;
  }

  function resolveT7ExpandedStructSpecs(st) {
    const base = Array.isArray(st && st.structs) ? st.structs.filter(s => s && STRUCT_DB[s.structId]) : [];
    const specs = base.map((s, idx) => ({ ...s, _colIdx: idx }));
    for (const exp of t7ExpandedDeps) {
      const parent = specs[exp.parentColIdx];
      const dep = parent && parent.runtimeDeps && parent.runtimeDeps[exp.fieldName];
      if (!dep || !STRUCT_DB[dep.structId]) break;
      if (dep.isListHead && Array.isArray(dep.listNodes) && dep.listNodes.length > 0) {
        const rawNodes = dep.listNodes;
        const dispNodes = sliceListNodesForDisplay(rawNodes);
        const lgId = `lg_${exp.parentColIdx}_${exp.fieldName}`;
        dispNodes.forEach((nd, dIdx) => {
          specs.push({
            structId: dep.structId,
            highlightFields: nd.highlightFields || dep.highlightFields || [],
            overrides: nd.overrides || dep.overrides || {},
            runtimeDeps: nd.runtimeDeps || dep.runtimeDeps || null,
            _colIdx: specs.length,
            _parentCol: exp.parentColIdx,
            _parentStructId: parent.structId,
            _parentField: exp.fieldName,
            _parentBadge: nd.badge || dep.badge || dep.structId,
            _isListNode: true,
            _listGroupId: lgId,
            _listHeadName: dep.headName || exp.fieldName,
            _listNodeIdx: dIdx,
            _listOrigIdx: nd._origIdx !== undefined ? nd._origIdx : dIdx,
            _listTotalCount: rawNodes.length,
            _listDispCount: dispNodes.length,
            _listNodeLabel: nd.nodeName || `[${dIdx}]`,
            _listNodeLit: !!nd.lit,
            _isEllipsis: !!nd._isEllipsis,
            _skippedCount: nd._skippedCount || 0,
            _skippedStart: nd._skippedStart || 0,
            _skippedEnd: nd._skippedEnd || 0
          });
        });
      } else {
        specs.push({
          structId: dep.structId,
          highlightFields: dep.highlightFields || [],
          overrides: dep.overrides || {},
          runtimeDeps: dep.runtimeDeps || null,
          _colIdx: specs.length,
          _parentCol: exp.parentColIdx,
          _parentStructId: parent.structId,
          _parentField: exp.fieldName,
          _parentBadge: dep.badge || dep.structId
        });
      }
    }
    return specs;
  }

  function rerenderActiveBeatKeepCamera() {
    const chain = getCurChain();
    const beat = chain && chain.beats && chain.beats[curBeatIdx];
    if (!chain || !beat) return;
    applyBeatStageMetrics(chain, beat);
    clearSceneGroups();
    const { activeLeafMesh } = buildLeftChronoCallTree(chain, curBeatIdx);
    buildMountedBays(chain, beat, activeLeafMesh);
    syncT7CameraForOverlay(false);
  }

  function toggleT7RuntimeDep(colIdx, fieldName, depSpec) {
    if (!depSpec || !STRUCT_DB[depSpec.structId]) return;
    const wasOpen = t7ExpandedDeps.some(d => d.parentColIdx === colIdx && d.fieldName === fieldName);
    t7ExpandedDeps = t7ExpandedDeps.filter(d => d.parentColIdx < colIdx);
    if (!wasOpen) {
      t7ExpandedDeps.push({ parentColIdx: colIdx, fieldName, depSpec });
      addT7Log(`🔗 运行依赖展开: [${colIdx}] .${fieldName} → struct ${depSpec.structId} (${depSpec.badge || 'active run'})`);
    } else {
      addT7Log(`收起运行依赖: .${fieldName} → struct ${depSpec.structId}`);
    }
    rerenderActiveBeatKeepCamera();
  }

  function renderMemStackHtml(memStack) {
    if (!Array.isArray(memStack) || !memStack.length) return '';
    const rows = memStack.map((r, ri) => {
      const edgeTag = r.edge === 'top_bot'
        ? '[顶部/底] '
        : (r.edge === 'top' ? '[顶部] ' : (r.edge === 'bot' ? '[底部] ' : (ri === 0 ? '[顶部] ' : (ri === memStack.length - 1 ? '[底部] ' : '      '))));
      return `<div class="t7-gp-msrow"><span class="rg">${escHtml(edgeTag + r.range)}</span><span class="ds">[${escHtml(r.size)}] ${escHtml(r.desc || '')} · <span class="pl">${escHtml(r.pill || '')}</span></span></div>`;
    }).join('');
    return `<div class="t7-gp-memstack"><div class="t7-gp-mshdr"><span>物理内存栈 (高地址在上 ↓ 低地址在下)</span><span>状态药丸</span></div>${rows}</div>`;
  }

  function parseGenPoolSizeBytes(lbl) {
    if (!lbl) return 0;
    const s = String(lbl).trim();
    const parts = s.match(/[+-]?\s*[\d,.]+\s*[KMGT]?B?/gi);
    if (!parts || !parts.length) return 0;
    let total = 0;
    for (const raw of parts) {
      const m = raw.match(/^\s*([+-]?)\s*([\d,.]+)\s*([KMGT]?B?)/i);
      if (!m) continue;
      const sign = m[1] === '-' ? -1 : 1;
      const num = parseFloat(m[2].replace(/,/g, ''));
      if (!isFinite(num)) continue;
      const u = (m[3] || '').toUpperCase();
      const mult = u.startsWith('G') ? 1073741824 : (u.startsWith('M') ? 1048576 : (u.startsWith('K') ? 1024 : 1));
      total += sign * num * mult;
    }
    return Math.max(0, Math.round(total));
  }

  function fmtGenPoolBytes(bytes, compact) {
    const b = Math.max(0, Math.round(bytes));
    if (b >= 1073741824) {
      const gb = Math.round(b / 1073741824);
      const diffKB = Math.round((gb * 1073741824 - b) / 1024);
      if (diffKB === 0) return compact ? `${gb}GB` : `${gb} GB`;
      if (diffKB > 0 && diffKB <= 1024) return compact ? `${gb}G-${diffKB}K` : `${gb} GB - ${diffKB} KB`;
      return `${(b / 1073741824).toFixed(2)} GB`;
    }
    if (b >= 1048576 && b % 1048576 === 0) return compact ? `${b / 1048576}MB` : `${b / 1048576} MB`;
    if (b >= 1048576 && b >= 16 * 1048576) return compact ? `${(b / 1048576).toFixed(1)}M` : `${(b / 1048576).toFixed(1)} MB`;
    if (b >= 1024) {
      const kb = Math.round(b / 1024);
      return compact ? `${kb.toLocaleString()}K` : `${kb.toLocaleString()} KB`;
    }
    return `${b} B`;
  }

  function fmtGenPoolBitsShort(n) {
    if (n >= 100000) return Math.round(n / 1000) + 'k';
    return n.toLocaleString();
  }

  function calcGenPoolBitStats(spec) {
    const order = spec.order !== undefined ? spec.order : 12;
    let unitB = spec.unitBytes || 0;
    if (!unitB && spec.unitStr) {
      const um = String(spec.unitStr).match(/([\d.]+)\s*([KM]?B)/i);
      if (um) unitB = Math.round(parseFloat(um[1]) * (um[2].toUpperCase() === 'KB' ? 1024 : (um[2].toUpperCase() === 'MB' ? 1048576 : 1)));
    }
    if (!unitB) unitB = spec.pageKB ? spec.pageKB * 1024 : Math.pow(2, order);
    const shownBits = Math.max(1, spec.shownBits || 8);
    let totalBits = spec.totalBits ? Math.round(spec.totalBits) : 0;
    if (!totalBits) {
      const sz = parseGenPoolSizeBytes(spec.sizeLabel);
      totalBits = sz > 0 ? Math.max(shownBits, Math.round(sz / unitB)) : shownBits;
    }
    const remBits = Math.max(0, totalBits - shownBits);
    const isFolded = remBits > 0;
    const winBytes = shownBits * unitB;
    const remBytes = remBits * unitB;
    const pct = (shownBits / totalBits) * 100;
    const pctStr = !isFolded ? '100%' : (pct < 0.01 ? '<0.01%' : (pct < 1 ? pct.toFixed(2) + '%' : pct.toFixed(1) + '%'));
    const ulongs = Math.max(1, Math.ceil(totalBits / 64));
    const tailUsed = !!(spec.full || spec.tailOccupied);
    return {
      unitB, shownBits, totalBits, remBits, isFolded,
      winBytes, remBytes, pctStr, ulongs, tailUsed,
      badge: isFolded ? `视窗${shownBits}/${fmtGenPoolBitsShort(totalBits)}b` : `1:1全${shownBits}b`,
    };
  }

  function buildBitSplitAndDdrHtml(opts) {
    const stats = opts.stats;
    const cols = opts.cols || 4;
    const pxHtml = opts.pxHtml;
    const segsHtml = opts.segsHtml;
    const compact = !!opts.compact;
    const compact3 = !!opts.compact3;
    const winPct = opts.winPct || (compact3 ? 56 : (stats.shownBits >= 16 ? 56 : 46));
    const winSzLbl = fmtGenPoolBytes(stats.winBytes, compact);
    const remSzLbl = fmtGenPoolBytes(stats.remBytes, compact);

    if (!stats.isFolded) {
      return {
        bwrapHtml: `<div class="t7-gp-pxgrid" style="grid-template-columns:repeat(${cols},1fr);">${pxHtml}</div>`,
        ddrHtml: `<div class="t7-gp-ddrtape" title="1:1 全量位图共 ${stats.totalBits} bit（${fmtGenPoolBytes(stats.winBytes, false)}），无折叠省略">${segsHtml}</div>`,
      };
    }
    const foldTop = compact3
      ? `…+${fmtGenPoolBitsShort(stats.remBits)}b${stats.tailUsed ? '占' : '空'}`
      : (compact ? `…余${stats.remBits.toLocaleString()}b (共${stats.totalBits.toLocaleString()}b)` : `… 余 ${stats.remBits.toLocaleString()} bit ${stats.tailUsed ? '全1' : '全0'}`);
    const foldSub = compact3
      ? `${remSzLbl}${stats.tailUsed ? '占' : '空'}`
      : (compact ? `${remSzLbl}${stats.tailUsed ? '占' : '空'} · ${stats.ulongs}×u64` : `${remSzLbl}${stats.tailUsed ? '占' : '空闲'} · 共${stats.totalBits.toLocaleString()}b (${stats.ulongs}×u64)`);
    const foldTitle = `总位图共 ${stats.totalBits.toLocaleString()} bit（${stats.ulongs} 个 64 位 unsigned long）；前 ${stats.shownBits} bit 视窗仅管最左 ${fmtGenPoolBytes(stats.winBytes, false)} (${stats.pctStr})，其余 ${stats.remBits.toLocaleString()} bit（${fmtGenPoolBytes(stats.remBytes, false)}）折叠省略${stats.tailUsed ? '（均为 1 已分配）' : '（均为 0 空闲）'}`;
    const tailTxt = compact3
      ? `${remSzLbl}${stats.tailUsed ? '占' : '空'}`
      : (compact ? `余${remSzLbl}${stats.tailUsed ? '占' : '空'}` : `⋯ 余 ${remSzLbl} (${stats.remBits.toLocaleString()}b${stats.tailUsed ? '占' : '空'})`);

    return {
      bwrapHtml: `
        <div class="t7-gp-bwrap">
          <div class="t7-gp-pxwin" style="flex:0 0 ${winPct}%;" title="${escHtml(foldTitle)}">
            <div class="t7-gp-pxwin-lbl"><span>0..${stats.shownBits - 1}(${winSzLbl})</span><span>${escHtml(stats.pctStr)}</span></div>
            <div class="t7-gp-pxgrid" style="grid-template-columns:repeat(${cols},1fr);">${pxHtml}</div>
          </div>
          <div class="t7-gp-fold${stats.tailUsed ? ' used-tail' : ''}" title="${escHtml(foldTitle)}">
            <div class="t7-gp-fold-top">${escHtml(foldTop)}</div>
            <div class="t7-gp-fold-sub">${escHtml(foldSub)}</div>
          </div>
        </div>`,
      ddrHtml: `
        <div class="t7-gp-ddrtape is-folded" title="${escHtml(foldTitle)}">
          <div class="t7-gp-ddrwin" style="flex:0 0 ${winPct}%;">${segsHtml}</div>
          <div class="t7-gp-ddrtail${stats.tailUsed ? ' used-tail' : ''}">${escHtml(tailTxt)}</div>
        </div>`,
    };
  }

  function renderChunkColumnsHtml(chunks, pageKB, unitStr, gpOrder, forceCompact) {
    const uLbl = unitStr || `${pageKB} KB`;
    const isC3 = !!(forceCompact || chunks.length >= 3);
    return chunks.slice(0, 3).map((ch, ci) => {
      const chTotal = ch.totalCells || 8;
      const chCols = ch.cols || 4;
      const chRuns = Array.isArray(ch.usedRuns) ? ch.usedRuns : [];
      const hasExplicitKind = chRuns.some(r => !!r.kind);
      const own = new Array(chTotal).fill(null);
      chRuns.forEach((r, ri) => {
        const s = Math.max(0, r.start || 0);
        const e = Math.min(chTotal, s + (r.len || 0));
        for (let i = s; i < e; i++) own[i] = { ...r, ri };
      });
      const stats = calcGenPoolBitStats({
        sizeLabel: ch.sizeLabel,
        order: ch.order !== undefined ? ch.order : gpOrder,
        pageKB: ch.pageKB || pageKB,
        unitStr,
        shownBits: chTotal,
        totalBits: ch.totalBits,
        full: ch.full,
        state: ch.state,
        tailOccupied: ch.tailOccupied,
        usedRuns: chRuns,
      });
      const pxHtml = Array.from({ length: chTotal }, (_, idx) => {
        const o = own[idx];
        const isFreed = o ? (o.kind === 'freed' || (!hasExplicitKind && ch.state === 'freed')) : false;
        const b = (ch.full || (o && !isFreed)) ? '1' : '0';
        const cls = ch.full
          ? 't7-gp-px used'
          : (!o ? 't7-gp-px' : (isFreed ? 't7-gp-px freed' : 't7-gp-px used'));
        return `<div class="${cls}" title="${escHtml(ch.name || ('Chunk #' + ci))} bits[${idx}]=${b} (${ch.addr || ''} · 1格=${uLbl} · 共${stats.totalBits.toLocaleString()}bit)">${b}</div>`;
      }).join('');

      const segs = [];
      let cur = 0;
      while (cur < chTotal) {
        const o = own[cur];
        let nxt = cur + 1;
        while (nxt < chTotal && ((own[nxt] && own[nxt].ri) === (o && o.ri))) nxt++;
        segs.push({ len: nxt - cur, o });
        cur = nxt;
      }
      const winLbl = fmtGenPoolBytes(stats.winBytes, true) + '空';
      const segsHtml = ch.full
        ? `<div class="t7-gp-seg used" style="flex:1;">${stats.isFolded ? fmtGenPoolBytes(stats.winBytes, true) + '满' : ('已满 ' + escHtml(ch.sizeLabel || ''))}</div>`
        : segs.map(sg => {
            const isFreed = sg.o ? (sg.o.kind === 'freed' || (!hasExplicitKind && ch.state === 'freed')) : false;
            const kCls = !sg.o ? 'free' : (isFreed ? 'freed' : 'used');
            const segBytesStr = fmtGenPoolBytes(sg.len * stats.unitB, isC3 || stats.isFolded);
            const rawTxt = sg.o
              ? (sg.o.label || (isFreed ? '还' + segBytesStr : segBytesStr))
              : (stats.isFolded ? (segs.length > 1 ? segBytesStr : winLbl) : (ch.addrShort || '空闲'));
            const txt = isC3 ? String(rawTxt).replace(/^★/, '').replace(/\s+KB$/i, 'K').replace(/^avail=/, '') : rawTxt;
            return `<div class="t7-gp-seg ${kCls}" style="flex:${sg.len};">${escHtml(txt)}</div>`;
          }).join('');

      const split = buildBitSplitAndDdrHtml({
        stats, cols: chCols, pxHtml, segsHtml, compact: true, compact3: isC3,
      });
      const stCls = ch.state === 'freed' ? 'freed' : (ch.full ? 'full' : (ch.active ? 'active' : ''));
      const rawStLbl = ch.availLabel || (ch.full ? 'avail=0 B' : '空闲');
      const stLbl = isC3 ? rawStLbl.replace(/^avail=/, '').replace(/\s+B$/i, 'B').replace(/\s+KB$/i, 'K') : rawStLbl;
      const badgeCls = stats.isFolded ? 't7-gp-wtag' : 't7-gp-wtag full11';
      const badgeTxt = isC3 ? (stats.isFolded ? `${stats.shownBits}/${fmtGenPoolBitsShort(stats.totalBits)}b` : `全${stats.shownBits}b`) : stats.badge;
      const linkEl = ci < Math.min(3, chunks.length) - 1
        ? `<div class="t7-gp-link" title="chunk->next_chunk 链表指针">⇄</div>`
        : '';
      return `
        <div class="t7-gp-chunk-col ${stCls}">
          <div class="t7-gp-chdr"><span>${escHtml(ch.name || ('Chunk #' + ci))}</span><span class="${badgeCls}" title="总 ${stats.totalBits.toLocaleString()} bit">${escHtml(badgeTxt)}</span><span class="st">${escHtml(stLbl)}</span></div>
          ${split.bwrapHtml}
          ${split.ddrHtml}
        </div>${linkEl}`;
    }).join('');
  }

  function buildGenPoolRuleBarHtml(gpState) {
    const st = gpState || {};
    if (!gpState || st.mode === 'cma' || st.mode === 'sgtable') return '';
    if (typeof window.TAB7_GENPOOL_RULE_HTML === 'function') {
      const custom = window.TAB7_GENPOOL_RULE_HTML(st);
      if (custom) return custom;
    }
    if (Array.isArray(st.rulePills) && st.rulePills.length) {
      const inner = st.rulePills.map(rp => {
        const cls = Array.isArray(rp) ? (rp[0] || 'c') : (rp.cls || 'c');
        const txt = Array.isArray(rp) ? rp[1] : (rp.text || '');
        const ttl = Array.isArray(rp) ? '' : (rp.title || '');
        return `<span class="t7-gp-rpill ${escHtml(cls)}" title="${escHtml(ttl || txt)}">${escHtml(txt)}</span>`;
      }).join('');
      return inner ? `<div class="t7-gp-rulebar">${inner}</div>` : '';
    }
    if (st.profile === 'libdec24' || st.mode === 'dma_pools' || st.noGenPool) {
      return `<div class="t7-gp-rulebar">
        <span class="t7-gp-rpill p" title="vcmd_init() 对 buf/status/registers 各自调用 dma_alloc_coherent(..., 0x0020_0000 [2 MB])">3×2MB 独立DMA池</span>
        <span class="t7-gp-rpill c" title="三段 2MB 物理页各自向 DMA/CMA 申请，物理地址不保证连续">物理不保证连续</span>
        <span class="t7-gp-rpill s" title="hantro_mmu.c: MMUKernelMemNodeMap(&addr) 将 bus_address 映射为硬件 MMU IOVA (4KB 页表)">MMU 4KB 页表→IOVA</span>
        <span class="t7-gp-rpill o" title="CPU virtualAddress 与 VCMD bus_address_for_hw 严格区分">VA ≠ Bus ≠ IOVA</span>
      </div>`;
    }
    if (st.mode === 'dmabuf_pool') {
      const h = st.headIdx !== undefined ? st.headIdx : 0;
      const t = st.tailIdx !== undefined ? st.tailIdx : 0;
      const it = st.itemsSem !== undefined ? st.itemsSem : 16;
      const sl = st.slotsSem !== undefined ? st.slotsSem : 0;
      return `<div class="t7-gp-rulebar">
        <span class="t7-gp-rpill p">DmabufHeapCreateMemPool: Alloc×16 (各4 MB)</span>
        <span class="t7-gp-rpill c">ring_[16] atomic head_=${h} · tail_=${t}</span>
        <span class="t7-gp-rpill s">sem_t items_=${it} · slots_=${sl}</span>
        <span class="t7-gp-rpill o">热路径 Pop()/Push() 零内核重分配</span>
      </div>`;
    }
    if (st.mode === 'mmio_stack') {
      return `<div class="t7-gp-rulebar">
        <span class="t7-gp-rpill p">venc0: 0xc900_0000~04af [1.172 KB]</span>
        <span class="t7-gp-rpill s">venc1: 0xc910_0000~04af [1.172 KB]</span>
        <span class="t7-gp-rpill o">sysreg0/1: 0xc9f0_0020/420 [8 B]</span>
        <span class="t7-gp-rpill c">open("/dev/mem") + mmap() 直映</span>
      </div>`;
    }
    if (st.mode === 'carveout_linear') {
      return `<div class="t7-gp-rulebar">
        <span class="t7-gp-rpill p">DmabufHeapAlloc("carveout-heap-cacheable")</span>
        <span class="t7-gp-rpill c">EWLMallocLinear: 连续物理 DDR</span>
        <span class="t7-gp-rpill s">GET_PHYS → 64-bit phyAddress</span>
        <span class="t7-gp-rpill o">DMA_BUF_IOCTL_SYNC Cache同步</span>
      </div>`;
    }
    return `<div class="t7-gp-rulebar">
      <span class="t7-gp-rpill p" title="实际驱动可建多个 gen_pool（如 cxgb4 device.c:856-866 c4iw_rdev_open 连建 pbl_pool / rqt_pool / ocqp_pool 3 池），各池独立">1驱动→N池(cxgb4×3)</span>
      <span class="t7-gp-rpill c" title="lib/genalloc.c:160,184: gen_pool_create 后为 0 块空池; 支持单块、while 循环多块及运行期加锁扩容">1池→0/1/N块</span>
      <span class="t7-gp-rpill s" title="lib/genalloc.c:188,198: 每个 gen_pool_chunk 独立计算 size 与 bits[]; cxgb4 chunk>>=1 (2K+1K) 与 mmu.c (4M+2M) 同池块大小可不等">同池块大小:可不等</span>
      <span class="t7-gp-rpill o" title="include/linux/genalloc.h:61,72: min_alloc_order 仅存在于 struct gen_pool（chunk 无此字段），故池内统一、跨池允许不同(8/10/12)">order:池内同·跨池异</span>
    </div>`;
  }

  function updateT7GenPoolCard(gpState) {
    const el = document.getElementById('t7-genpool-card');
    if (!el || !gpState || gpState.mode === 'sgtable') {
      if (el) el.style.display = 'none';
      return;
    }
    const ruleBarHtml = buildGenPoolRuleBarHtml(gpState);
    if (gpState.mode === 'dmabuf_pool') {
      const slots = Array.isArray(gpState.ringSlots) && gpState.ringSlots.length === 16
        ? gpState.ringSlots
        : Array.from({ length: 16 }, (_, idx) => ({ idx, fd: 20 + idx, state: idx === (gpState.litIdx ?? -1) ? 'popped' : 'avail' }));
      const slotsHtml = slots.map((sl, idx) => {
        const sState = sl.state || 'avail';
        const isPop = sState === 'popped' || sState === 'lit' || idx === gpState.litIdx;
        const isEmpty = sState === 'empty';
        const cls = isPop ? 'popped' : (isEmpty ? 'empty' : 'avail');
        return `<div class="t7-gp-ring-slot ${cls}" title="ring_[${idx}] · ${isEmpty ? '-1 (已Pop占用中)' : ('4 MB carveout dma_buf fd=' + (sl.fd || (20 + idx)))}">[${idx}]<br/>${isEmpty ? 'empty' : ('fd=' + (sl.fd || (20 + idx)))}</div>`;
      }).join('');
      const msHtml = Array.isArray(gpState.memStack) && gpState.memStack.length ? renderMemStackHtml(gpState.memStack) : '';
      el.className = 't7-gp-card';
      el.innerHTML = `
        <div class="t7-gp-hdrbar">
          <span>🔄 ${escHtml(gpState.panelTitle || 'DmabufHeapMemPool::ring_[16] (16 × 4 MB 环形 fd 队列)')}</span>
          <span>total=${escHtml(gpState.totalLabel || '64 MB (16×4MB)')}</span>
        </div>
        ${ruleBarHtml}
        <div class="t7-gp-ring-grid">${slotsHtml}</div>
        ${msHtml}
      `;
      return;
    }
    if (gpState.mode === 'mmio_stack') {
      const msHtml = Array.isArray(gpState.memStack) && gpState.memStack.length ? renderMemStackHtml(gpState.memStack) : '';
      el.className = 't7-gp-card';
      el.innerHTML = `
        <div class="t7-gp-hdrbar">
          <span>🧱 ${escHtml(gpState.panelTitle || 'DTS · MMIO + SYSREG 物理内存栈 (高→低)')}</span>
          <span>${escHtml(gpState.totalLabel || 'MMIO + SYSREG')}</span>
        </div>
        ${ruleBarHtml}
        ${msHtml}
      `;
      return;
    }
    if (gpState.mode === 'carveout_linear') {
      const baseT = gpState.baseAddr || '0x0000_0001_2000_0000';
      const szT = gpState.sizeLabel || '4 MB';
      const segCls = gpState.chunkState === 'free' ? 'freed' : (gpState.chunkState === 'mapped' ? 'mapped' : 'used');
      const msHtml = Array.isArray(gpState.memStack) && gpState.memStack.length ? renderMemStackHtml(gpState.memStack) : '';
      el.className = 't7-gp-card';
      el.innerHTML = `
        <div class="t7-gp-hdrbar">
          <span>💾 ${escHtml(gpState.panelTitle || 'EWLMallocLinear → carveout-heap-cacheable 物理连续段')}</span>
          <span>${escHtml(szT)}</span>
        </div>
        ${ruleBarHtml}
        <div class="t7-gp-ddrtape">
          <div class="t7-gp-seg ${segCls}" style="flex:1;">${escHtml(gpState.segLabel || (baseT + ' ~ ' + (gpState.endAddr || '') + ' [' + szT + ']'))}</div>
        </div>
        ${msHtml}
      `;
      return;
    }
    const isLibdec = !!(gpState.profile === 'libdec24' || gpState.mode === 'dma_pools' || gpState.noGenPool);
    if (Array.isArray(gpState.pools) && gpState.pools.length > 0) {
      const nPools = gpState.pools.length;
      el.classList.toggle('multipool', nPools >= 2);
      el.classList.toggle('threepool', nPools >= 3);
      const poolsHtml = gpState.pools.slice(0, 3).map((p, pi) => {
        const accentCls = p.accent === 'amber' ? 'amber' : (p.accent === 'sky' ? 'sky' : (pi === 1 ? 'amber' : (pi === 2 ? 'sky' : '')));
        const unitStr = p.unitLabel || (p.order === 8 ? '256 B' : (p.order === 12 ? '4 KB' : '1 KB'));
        const colsHtml = renderChunkColumnsHtml(p.chunks || [], null, unitStr, p.order, nPools >= 3);
        const szSet = new Set((p.chunks || []).map(c => c.sizeLabel).filter(Boolean));
        const sizeRuleNote = (p.chunks || []).length >= 2
          ? (szSet.size >= 2 ? '块大小不等' : '等长多块')
          : (isLibdec ? '单段 2 MB' : '单块');
        return `
          <div class="t7-gp-pool-box ${accentCls}">
            <div class="t7-gp-pool-hdr">
              <span>${escHtml(p.title || ('Pool #' + pi))}</span>
              <span class="sub" title="order 仅存于该池，同池全 chunk 共用">order=${p.order}(${escHtml(unitStr)}·${sizeRuleNote}) · ${escHtml(p.windowLabel || '')}</span>
            </div>
            <div class="t7-gp-chunks-row">${colsHtml}</div>
          </div>`;
      }).join('');
      const msHtml = nPools >= 3 ? '' : renderMemStackHtml(gpState.memStack);
      const hdrL = gpState.hdrTitle || (isLibdec ? `① ${nPools} 段独立 DMA/MMU 内存区` : `① c4iw_rdev 持有 ${nPools} 座独立 gen_pool`);
      const hdrR = gpState.hdrSub || (isLibdec ? 'VA / Bus / MMU IOVA 分层视图' : '各池独立 chunks & order (1:1全量)');
      el.innerHTML = `
        <div class="t7-gp-hdrbar">
          <span>${escHtml(hdrL)}</span>
          <span>${escHtml(hdrR)}</span>
        </div>
        ${ruleBarHtml}
        <div class="t7-gp-pools-stack">${poolsHtml}</div>
        ${msHtml}
      `;
      return;
    }
    el.classList.remove('threepool');
    if (Array.isArray(gpState.chunks) && gpState.chunks.length > 0) {
      el.classList.remove('multipool');
      const order = gpState.order !== undefined ? gpState.order : 12;
      const pageKB = gpState.pageKB || 4;
      const chunksHtml = renderChunkColumnsHtml(gpState.chunks, pageKB, `${pageKB} KB`, order);
      const msHtml = renderMemStackHtml(gpState.memStack);
      const hdrL = gpState.hdrTitle || (isLibdec ? `① VCMD ${gpState.chunks.length}×2MB 独立 DMA 池 (dma_alloc_coherent)` : `① gen_pool->chunks 链表 (${gpState.chunks.length} 块)`);
      const hdrR = gpState.hdrSub || `2^${order}=${pageKB} KB · ${gpState.windowLabel || gpState.algo || (isLibdec ? 'MMU IOVA 映射' : 'first_fit')}`;
      const footHint = isLibdec
        ? '↓ 三段 DMA 池各自独立分配（物理可能不连续）· 经 MMUKernelMemNodeMap 映射 IOVA ↓'
        : '↓ 各 chunk 地址不连续 · 独立 bits[] 管理下方 3D 块 ↓';

      el.innerHTML = `
        <div class="t7-gp-hdrbar">
          <span>${escHtml(hdrL)}</span>
          <span>${escHtml(hdrR)}</span>
        </div>
        ${ruleBarHtml}
        <div class="t7-gp-chunks-row">${chunksHtml}</div>
        ${msHtml || `<div class="t7-gp-arrow">${escHtml(footHint)}</div>`}
      `;
      return;
    }

    el.classList.remove('multipool', 'threepool');
    const isCma = gpState.mode === 'cma';
    const total = gpState.totalCells || 32;
    const cols = gpState.cols || 16;
    const pageKB = gpState.pageKB || 4;
    const order = gpState.order !== undefined ? gpState.order : 12;
    const baseHex = gpState.baseAddr || '0x0000_0002_0000_1000';
    const segState = gpState.chunkState || 'ready';
    const runs = (Array.isArray(gpState.usedRuns) && gpState.usedRuns.length)
      ? gpState.usedRuns
      : ((gpState.allocCount || 0) > 0 ? [{ start: gpState.allocStart || 0, len: gpState.allocCount, label: gpState.allocLabel || `${gpState.allocCount * pageKB}KB` }] : []);

    const bitOwners = new Array(total).fill(null);
    runs.forEach((r, ri) => {
      const s = Math.max(0, r.start || 0);
      const e = Math.min(total, s + (r.len || 0));
      for (let i = s; i < e; i++) bitOwners[i] = { ...r, ri };
    });

    const stats = calcGenPoolBitStats({
      sizeLabel: gpState.sizeLabel,
      order,
      pageKB,
      shownBits: total,
      totalBits: gpState.totalBits,
      full: false,
      state: segState,
      tailOccupied: gpState.tailOccupied,
      usedRuns: runs,
    });

    const pxClsFor = idx => {
      if (!bitOwners[idx]) return 't7-gp-px';
      if (segState === 'free') return 't7-gp-px freed';
      if (segState === 'mapped') return 't7-gp-px mapped';
      return 't7-gp-px used';
    };

    const gridHtml = Array.from({ length: total }, (_, idx) => {
      const own = bitOwners[idx];
      const bitVal = (own && segState !== 'free') ? '1' : '0';
      const kbOff = idx * pageKB;
      return `<div class="${pxClsFor(idx)}" data-bit="${idx}" title="bit[${idx}]=${bitVal} → ${baseHex} + ${kbOff}KB (1格=${pageKB}KB · 总${stats.totalBits.toLocaleString()}bit)">${bitVal}</div>`;
    }).join('');

    // Build flat DDR tape segments strictly matching bit runs inside the visible window
    const segs = [];
    let cur = 0;
    while (cur < total) {
      const own = bitOwners[cur];
      let nxt = cur + 1;
      while (nxt < total && ((bitOwners[nxt] && bitOwners[nxt].ri) === (own && own.ri))) nxt++;
      segs.push({ start: cur, len: nxt - cur, own });
      cur = nxt;
    }

    const segsHtml = segs.map(sg => {
      const kindCls = !sg.own ? 'free' : (segState === 'free' ? 'freed' : (segState === 'mapped' ? 'mapped' : 'used'));
      const kbStr = `${sg.len * pageKB}KB`;
      const txt = sg.own
        ? (segState === 'free' ? `还${kbStr}` : kbStr)
        : (segs.length > 1 ? `空${kbStr}` : `视窗${kbStr}`);
      return `<div class="t7-gp-seg ${kindCls}" style="flex:${sg.len};" title="${escHtml(sg.own ? (sg.own.label || kbStr) : txt)} bits[${sg.start}..${sg.start + sg.len - 1}]">${escHtml(txt)}</div>`;
    }).join('');

    const split = buildBitSplitAndDdrHtml({
      stats, cols, pxHtml: gridHtml, segsHtml, compact: false, compact3: false, winPct: 56,
    });
    const msHtml = renderMemStackHtml(gpState.memStack);
    const badgeCls = stats.isFolded ? 't7-gp-wtag' : 't7-gp-wtag full11';
    el.innerHTML = `
      <div class="t7-gp-hdrbar">
        <span>${isCma ? 'cma->bitmap' : '② 位图 chunk->bits[]'} · <span class="${badgeCls}">${escHtml(stats.badge)}</span></span>
        <span>order=${order} (1bit=${pageKB}KB) · 总${stats.totalBits.toLocaleString()}b · ${escHtml(gpState.algo || 'first_fit')}</span>
      </div>
      ${ruleBarHtml}
      ${split.bwrapHtml}
      ${split.ddrHtml}
      ${msHtml}
    `;
  }

  function buildMountedBays(chain, beat, activeLeafMesh) {
    const st = (beat && beat.modelState) || {};
    const leftMounts = Array.isArray(beat && beat.mounts)
      ? beat.mounts.filter(m => m !== 'shell')
      : (chain.mounts || []).filter(m => m !== 'shell');
    const isDynamic = Array.isArray(beat && beat.mounts);
    const hasVfs = leftMounts.includes('vfs') || (!isDynamic && !!st.vfs);
    const hasAnon = leftMounts.includes('anon') || (!isDynamic && !!st.anon);
    const hasCdev = leftMounts.includes('cdev_map') || (!isDynamic && !!st.cdev);
    const hasXa = leftMounts.includes('xarray') || (!isDynamic && !!(st.xa || st.xarray));
    const hasList = leftMounts.includes('list') || (!isDynamic && !!st.list);
    const hasWood = leftMounts.includes('devtmpfs_tree') || (!isDynamic && !!st.wood);
    const hasGenPool = leftMounts.includes('genpool') || (!isDynamic && !!st.genpool);
    const hasProcfs = false;
    const hasChrdevs = leftMounts.includes('chrdevs') || (!isDynamic && !!st.chrdevs);
    const hasArr = leftMounts.includes('array_table') || leftMounts.includes('array') || (!isDynamic && !!(st.arrayTable || st.array));
    const structSpecs = resolveT7ExpandedStructSpecs(st);
    const hasStruct = leftMounts.includes('struct') || structSpecs.length > 0;
    const builtRefs = {};

    const defProf = window.TAB7_DEFAULT_PROFILE || '';
    const mkBaySt = (raw, defObj) => Object.assign(defProf ? { profile: defProf } : {}, defObj || {}, raw || {});

    // Dedicated Collision-Free Horizontal Lane Placement (Zero Vertical Pile-up!)
    const laneFor = (key, defX, defY) => {
      const ln = t7MiddleLanes && t7MiddleLanes[key];
      return ln ? { cx: ln.cx, cy: ln.cy } : { cx: defX, cy: defY };
    };

    if (hasVfs && PREFABS.buildMatureVfsTripleMatrix3D) {
      const s0 = t7Labels.length;
      const p = laneFor('vfs', T7_VFS_CX, 1.5);
      builtRefs.vfs = PREFABS.buildMatureVfsTripleMatrix3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, state: mkBaySt(st.vfs, { stage: 'none' })
      }, addLabel);
      tagBayTemporalHeader(s0, 'vfs');
      registerT7DraggableGroup(builtRefs.vfs.group, 'vfs');
    }

    if (hasChrdevs && PREFABS.buildMatureArrayTable3D) {
      const s0 = t7Labels.length;
      const p = laneFor('chrdevs', T7_ARRAY_X, 1.5);
      builtRefs.chrdevs = PREFABS.buildMatureArrayTable3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, nodeIdPrefix: 't7_chrdevs',
        state: mkBaySt(st.chrdevs, {
          id: 'chrdevs',
          accent: 'emerald',
          hdrLabel: '① static struct char_device_struct\n*chrdevs[255]',
          metaTitle: 'chrdevs[255] —— 字符设备主号占号数组 (fs/char_dev.c:30)',
          colHeader: 'major%255 → char_device_struct',
          structId: 'char_device_struct',
          desc: 'static struct char_device_struct *chrdevs[255]：矩形容器 + 元素长方体。alloc_chrdev_region()/unregister_chrdev_region() 仅读写此表；cdev_map->probes[255] 是另一张独立表。',
          loc: 'fs/char_dev.c:30-37,96-145,236',
          rows: [
            { idxLbl: '[1]', label: '[1] mem\n0..255 (保留)', state: 'used' },
            { idxLbl: '[10]', label: '[10] misc\n0..255 (保留)', state: 'used' },
            { idxLbl: '[250]', label: '[250] dma_heap\n0..127 (cdev=NULL)', state: 'add' },
            { idxLbl: '[254]', label: '[254] (空闲槽位)\nNULL', state: 'empty' }
          ]
        })
      }, addLabel);
      tagBayTemporalHeader(s0, 'chrdevs');
      registerT7DraggableGroup(builtRefs.chrdevs.group, 'chrdevs');
    }

    if (hasCdev && PREFABS.buildMatureCdevMapRack3D) {
      const s0 = t7Labels.length;
      const p = laneFor('cdev_map', T7_MAP_X, 2.0);
      builtRefs.cdev_map = PREFABS.buildMatureCdevMapRack3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, state: mkBaySt(st.cdev, { mode: 'none' })
      }, addLabel);
      tagBayTemporalHeader(s0, 'cdev_map');
      registerT7DraggableGroup(builtRefs.cdev_map.group, 'cdev_map');
    }

    if (hasArr) {
      if ((st.array || leftMounts.includes('array')) && !st.arrayTable && PREFABS.buildMatureArrayCuboidRack3D) {
        const s0 = t7Labels.length;
        const p = laneFor('array', T7_ARRAY_X, 1.5);
        builtRefs.array = PREFABS.buildMatureArrayCuboidRack3D(t7MountGroup, {
          cx: p.cx, cy: p.cy, scale: 1.0, state: mkBaySt(st.array, { elements: [] })
        }, addLabel);
        tagBayTemporalHeader(s0, 'array');
        registerT7DraggableGroup(builtRefs.array.group, 'array');
      } else if (PREFABS.buildMatureArrayTable3D) {
        const s0 = t7Labels.length;
        const p = laneFor('array_table', T7_ARRAY_X, 1.5);
        builtRefs.array_table = PREFABS.buildMatureArrayTable3D(t7MountGroup, {
          cx: p.cx, cy: p.cy, scale: 1.0, nodeIdPrefix: 't7_arrtbl',
          state: mkBaySt(st.arrayTable, { id: 'array_table', rows: [] })
        }, addLabel);
        tagBayTemporalHeader(s0, 'array_table');
        registerT7DraggableGroup(builtRefs.array_table.group, 'array_table');
      }
    }

    if (hasGenPool && PREFABS.buildMatureGenPoolMemory3D) {
      const s0 = t7Labels.length;
      const gpState = mkBaySt(st.genpool, defProf === 'libdec24' ? { mode: 'dma_pools', noGenPool: true } : { mode: 'genpool' });
      const isSgMode = !!(gpState && gpState.mode === 'sgtable');
      const isMPState = !!(gpState && Array.isArray(gpState.pools) && gpState.pools.length >= 2);
      const gpCy = isSgMode ? 1.5 : (isMPState ? 5.6 : 2.2);
      const p = laneFor('genpool', T7_VFS_CX + 0.5, gpCy);
      builtRefs.genpool = PREFABS.buildMatureGenPoolMemory3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, state: gpState
      }, addLabel);
      tagBayTemporalHeader(s0, 'genpool');
      registerT7DraggableGroup(builtRefs.genpool.group, 'genpool');
      t7GenPoolAnchor = builtRefs.genpool;
      updateT7GenPoolCard(gpState);
    }

    const isGpBitmapStage = !!(hasGenPool && (!st.genpool || st.genpool.mode !== 'sgtable'));

    if (hasAnon && PREFABS.buildMatureAnonInodes3D) {
      const s0 = t7Labels.length;
      const p = laneFor('anon', T7_VFS_CX, 1.5);
      builtRefs.anon = PREFABS.buildMatureAnonInodes3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, state: mkBaySt(st.anon, { state: 'idle' })
      }, addLabel);
      tagBayTemporalHeader(s0, 'anon');
      registerT7DraggableGroup(builtRefs.anon.group, 'anon');
    }

    if (hasList && PREFABS.buildMatureLinkedList1D3D) {
      const s0 = t7Labels.length;
      const p = laneFor('list', T7_VFS_CX, 1.5);
      builtRefs.list = PREFABS.buildMatureLinkedList1D3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, tallTrack: true, state: mkBaySt(st.list, { nodes: [], litIdx: -1 })
      }, addLabel);
      tagBayTemporalHeader(s0, 'list');
      registerT7DraggableGroup(builtRefs.list.group, 'list');
    }

    if (hasWood && PREFABS.buildMatureDevtmpfsWoodTree3D) {
      const s0 = t7Labels.length;
      const p = laneFor('devtmpfs_tree', T7_VFS_CX, 1.5);
      builtRefs.devtmpfs_tree = PREFABS.buildMatureDevtmpfsWoodTree3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, state: mkBaySt(st.wood, { stage: 'req' })
      }, addLabel);
      tagBayTemporalHeader(s0, 'devtmpfs_tree');
      registerT7DraggableGroup(builtRefs.devtmpfs_tree.group, 'devtmpfs_tree');
    }

    if (hasXa && PREFABS.buildMatureXArrayRack3D) {
      const s0 = t7Labels.length;
      const p = laneFor('xarray', T7_MAP_X, 1.5);
      builtRefs.xarray = PREFABS.buildMatureXArrayRack3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, state: mkBaySt(st.xa || st.xarray, { slots: 4, litIdx: -1 })
      }, addLabel);
      tagBayTemporalHeader(s0, 'xarray');
      registerT7DraggableGroup(builtRefs.xarray.group, 'xarray');
    }

    // Dynamic Collision-Free StructTower3D + Runtime-Only Causal Dependency + 1:N list_head LinkedList1DStrip3D Expansion
    if (hasStruct && structSpecs.length > 0) {
      builtRefs.structs = [];
      builtRefs.depRails = [];
      const isGpStructStage = !!(isGpBitmapStage || (hasGenPool && t7IsWideStage));
      const baseSpecsCount = structSpecs.filter(s => s._parentCol === undefined).length;
      const hasExpanded = structSpecs.some(s => s._parentCol !== undefined);
      const hasExpandedList = structSpecs.some(s => s._isListNode);
      const nonListExpandedCount = structSpecs.filter(s => s._parentCol !== undefined && !s._isListNode).length;
      const listGroupsBuilt = {};
      structSpecs.forEach((sp, si) => {
        let sx = T7_STRUCT_X, sy = 5.5;
        if (sp._isListNode) {
          const dispCnt = sp._listDispCount || 1;
          const lm = getT7ListLayoutMetrics(dispCnt);
          const pTw = builtRefs.structs[sp._parentCol];
          const baseX = pTw ? pTw.worldX : T7_STRUCT_X;
          sx = baseX + lm.firstOffset + (sp._listNodeIdx || 0) * lm.nodeStep;
          sy = -14.0;
          const lgId = sp._listGroupId || `lg_${sp._parentCol}`;
          if (!listGroupsBuilt[lgId]) {
            const grpSpecs = structSpecs.filter(x => x._listGroupId === lgId);
            const headXWorld = baseX + lm.headOffset;
            const slotXsWorld = grpSpecs.map((_, k) => baseX + lm.firstOffset + k * lm.nodeStep);
            const railOriginX = (headXWorld + slotXsWorld[slotXsWorld.length - 1]) * 0.5;
            const railCy = 30.0;
            let rail = null;
            if (PREFABS.buildMatureLinkedList1D3D) {
              const totCnt = sp._listTotalCount || grpSpecs.length;
              const omitSuffix = totCnt > 5 ? ` · >5保留前2+尾1` : '';
              rail = PREFABS.buildMatureLinkedList1D3D(t7MountGroup, {
                cx: railOriginX,
                cy: railCy,
                scale: 1.0,
                headX: headXWorld - railOriginX,
                slotXs: slotXsWorld.map(wx => wx - railOriginX),
                nodeIdPrefix: `t7_deplist_${lgId}`,
                hdrTitle: `LinkedList1DStrip3D (${sp._listHeadName || sp._parentField} · ${totCnt} 节点${omitSuffix})`,
                hdrMetaTitle: `${sp._parentStructId || 'struct'}.${sp._listHeadName || 'chunks'} (list_head 双向链表)`,
                hideLockBar: true,
                state: {
                  listName: sp._listHeadName || sp._parentField || 'chunks',
                  structId: sp.structId,
                  showKref: false,
                  desc: `由 ${sp._parentStructId}.${sp._parentField} 运行期动态串联的双向循环链表（总计 ${totCnt} 个 ${sp.structId} 实例${omitSuffix}），下方每条垂线连接到对应 StructTower3D 实体卡。`,
                  nodes: grpSpecs.map(gs => ({
                    nodeName: gs._listNodeLabel,
                    lit: !!gs._listNodeLit,
                    _origIdx: gs._listOrigIdx,
                    _totalCount: gs._listTotalCount,
                    _isEllipsis: !!gs._isEllipsis,
                    _skippedCount: gs._skippedCount,
                    _skippedStart: gs._skippedStart,
                    _skippedEnd: gs._skippedEnd
                  }))
                }
              }, addLabel);
              registerT7DraggableGroup(rail.group, 'deprail_' + lgId);
              builtRefs.depRails.push(rail);
              t7ListRails.push(rail);
              if (pTw && rail.headMesh) {
                const fi = (pTw._fieldIndexMap && sp._parentField) ? pTw._fieldIndexMap[sp._parentField] : undefined;
                const srcBrick = (fi !== undefined && pTw.fieldBrickMap && pTw.fieldBrickMap[fi]) ? pTw.fieldBrickMap[fi] : pTw.focusMesh;
                makeArchedBridgePipe(srcBrick, rail.headMesh, 0x34d399, 0.062, 2.4);
              }
            }
            listGroupsBuilt[lgId] = { rail, nodeTws: [], specs: grpSpecs };
          }
        } else if (sp._parentCol !== undefined && builtRefs.structs[sp._parentCol]) {
          const pTw = builtRefs.structs[sp._parentCol];
          if (hasExpandedList) {
            sx = pTw.worldX;
            sy = -15.0;
          } else if (isGpStructStage) {
            if (structSpecs.length >= 3) {
              sx = T7_STRUCT_X;
              sy = sp._colIdx === 1 ? -1.4 : -30.5;
            } else {
              sx = pTw.worldX;
              sy = (pTw.worldY !== undefined ? pTw.worldY : 33.0) - 48.0;
            }
          } else {
            const hasLoBay = hasXa || hasAnon || hasList || hasWood || hasProcfs;
            const nonGpStep = hasLoBay ? 47.0 : 44.0;
            sx = (pTw.worldX !== undefined ? pTw.worldX : T7_STRUCT_X) + nonGpStep;
            sy = pTw.worldY !== undefined ? pTw.worldY : 20.5;
          }
        } else {
          // Dedicated Zone 3.5 Struct column (T7_STRUCT_X) — NEVER pile onto Zone 2 or XArray!
          sx = T7_STRUCT_X;
          if (hasExpandedList) {
            sy = nonListExpandedCount > 0 ? 37.0 : -4.0;
          } else if (isGpStructStage) {
            sy = (hasExpanded && !t7UserCameraDirty) ? (structSpecs.length >= 3 ? 39.2 : 33.0) : (baseSpecsCount >= 2 ? (si === 0 ? 18.0 : 18.0 - si * 36.0) : 12.0);
          } else if (baseSpecsCount >= 2 && !hasExpanded) {
            sy = si === 0 ? 15.5 : (15.5 - si * 30.0);
          } else {
            sy = hasExpanded ? 20.5 : 5.0;
          }
        }
        const tw = buildT7StructBay(sp, sx, sy, si);
        if (tw) {
          builtRefs.structs[si] = tw;
          if (sp._isListNode) {
            const grp = listGroupsBuilt[sp._listGroupId || `lg_${sp._parentCol}`];
            const nodeIdx = sp._listNodeIdx || 0;
            if (grp) {
              grp.nodeTws[nodeIdx] = tw;
              if (grp.rail && grp.rail.slots && grp.rail.slots[nodeIdx]) {
                makeArchedBridgePipe(grp.rail.slots[nodeIdx], tw.focusMesh, sp._isEllipsis ? 0x94a3b8 : 0x38bdf8, 0.056, 2.0);
              }
              if (nodeIdx > 0 && grp.nodeTws[nodeIdx - 1]) {
                const prevSp = grp.specs && grp.specs[nodeIdx - 1];
                const pipeCol = (sp._isEllipsis || (prevSp && prevSp._isEllipsis)) ? 0x94a3b8 : 0xfbbf24;
                makeArchedBridgePipe(grp.nodeTws[nodeIdx - 1].focusMesh, tw.focusMesh, pipeCol, 0.050, 2.4);
              }
            }
          } else if (sp._parentCol !== undefined && builtRefs.structs[sp._parentCol]) {
            const parentTw = builtRefs.structs[sp._parentCol];
            const fi = (parentTw._fieldIndexMap && sp._parentField) ? parentTw._fieldIndexMap[sp._parentField] : undefined;
            const srcBrick = (fi !== undefined && parentTw.fieldBrickMap && parentTw.fieldBrickMap[fi]) ? parentTw.fieldBrickMap[fi] : parentTw.focusMesh;
            makeArchedBridgePipe(srcBrick, tw.focusMesh, 0x34d399, 0.060, -1.65, {
              role: 'struct', badge: `↳ 展开 ${sp._parentField || sp.structId}`, midT: 0.50
            });
          }
        }
      });
      if (baseSpecsCount >= 2 && builtRefs.structs[0] && builtRefs.structs[1] && structSpecs[1]._parentCol === undefined && !hasExpandedList) {
        makeArchedBridgePipe(builtRefs.structs[0].focusMesh, builtRefs.structs[1].focusMesh, 0x38bdf8, 0.048, -1.55, {
          role: 'struct', badge: '↳ 同拍关联结构体', midT: 0.50
        });
      }
    }

    // Zone 4 (Far Right): LiveKernelStateShell3D (13.6 x 24.4 x 0.66)
    const shellS0 = t7Labels.length;
    const isFar3PShell = !!(hasGenPool && st.genpool && Array.isArray(st.genpool.pools) && st.genpool.pools.length >= 3);
    const shellHdrBar = makeBox(T7_SHELL_W, 0.24, 0.28, 0x16a34a, 0x4ade80, 0.96);
    shellHdrBar.position.set(T7_SHELL_X, T7_SHELL_Y + T7_SHELL_H * 0.5 + (isFar3PShell ? 6.5 : 3.2), 0);
    t7ShellGroup.add(shellHdrBar);
    addLabel(shellHdrBar, '外部可见视图\n(/dev·/sys·/proc)', 't4-layer-tag shell-tag', {
      title: 'LiveKernelStateShell3D · 与当前执行步 1:1 同步',
      pills: [['green', 'devtmpfs + sysfs + /proc'], ['amber', '+新增 / ~修改 / -删除']],
      desc: '仅显示真实 Linux 文件系统树 (/dev · /sys · /proc)，当执行创建/修改/删除节点时对应文件自动高亮！',
      loc: 'drivers/base/devtmpfs.c · fs/proc'
    }, { nodeId: 't7_shell_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });
    tagBayTemporalHeader(shellS0, 'shell');

    const shellSlab = makeBox(T7_SHELL_W, T7_SHELL_H, T7_SHELL_D, 0x05131f, 0x22c55e, 0.94);
    shellSlab.position.set(T7_SHELL_X, T7_SHELL_Y, 0);
    t7ShellGroup.add(shellSlab);
    t7ShellMesh = shellSlab;

    const shellLeftAnchor = new THREE.Object3D();
    shellLeftAnchor.position.set(T7_SHELL_X - T7_SHELL_W * 0.5 - 0.15, T7_SHELL_Y + 2.0, 0);
    t7ShellGroup.add(shellLeftAnchor);

    const shellCap = makeBox(T7_SHELL_W + 0.18, 0.34, T7_SHELL_D + 0.12, 0x22c55e, 0x4ade80, 0.98);
    shellCap.position.set(T7_SHELL_X, T7_SHELL_Y + T7_SHELL_H * 0.5 + 0.22, 0);
    t7ShellGroup.add(shellCap);
    registerT7DraggableGroup(t7ShellGroup, 'shell');

    updateT7ShellCard(chain, curBeatIdx);

    // Ordered Causal Execution Pipe Chain (Zero Spiderwebs! Strict chronological numbering ①->②->③ + arrowheads)
    const isLookup = isBeatLookupFlow(beat);
    const hasShellChange = beatHasShellDiff(chain, curBeatIdx);
    const orderedSteps = [];
    const cdevIn = (builtRefs.cdev_map && ((st.cdev && (st.cdev.mode === 'misc10' || st.cdev.lit === 'misc10' || st.cdev.lit === 'misc') && builtRefs.cdev_map.miscMesh) ? builtRefs.cdev_map.miscMesh : builtRefs.cdev_map.probeAnchorMesh)) || null;
    const cdevOut = (builtRefs.cdev_map && (builtRefs.cdev_map.fopsCapMesh || cdevIn)) || null;

    const bayDescriptor = key => {
      if (key === 'vfs' && builtRefs.vfs) {
        return {
          key: 'vfs',
          inMesh: builtRefs.vfs.dentryAnchorMesh,
          outMesh: isLookup ? (builtRefs.vfs.inodeAnchorMesh || builtRefs.vfs.dentryAnchorMesh) : (builtRefs.vfs.fileAnchorMesh || builtRefs.vfs.inodeAnchorMesh || builtRefs.vfs.dentryAnchorMesh),
          verb: isLookup ? '定位 VFS 节点' : '落 VFS dentry+inode',
          col: 0x38bdf8
        };
      }
      if (key === 'chrdevs' && builtRefs.chrdevs) {
        return { key: 'chrdevs', inMesh: builtRefs.chrdevs.focusMesh, outMesh: builtRefs.chrdevs.focusMesh, verb: isLookup ? '核对 chrdevs[M]' : '占 chrdevs[M] 号段', col: 0x34d399 };
      }
      if (key === 'cdev_map' && builtRefs.cdev_map) {
        return { key: 'cdev_map', inMesh: cdevIn, outMesh: cdevOut, verb: (isLookup && builtRefs.vfs) ? 'kobj_lookup 查 cdev' : 'cdev_add 插 probes[M]', col: 0x38bdf8 };
      }
      if (key === 'xarray' && builtRefs.xarray) {
        const isPhysXa = !!((st.xa && st.xa.prefix === 'PHYS_XA') || (st.xarray && st.xarray.prefix === 'PHYS_XA'));
        const xVerb = isPhysXa
          ? (isLookup ? '扫描 carveout_phys_map' : 'xa_store 写入物理反查')
          : (isLookup ? 'xa_load 按 minor 查堆' : 'xa_alloc 写入 slots[minor]');
        return { key: 'xarray', inMesh: builtRefs.xarray.activeSlotMesh, outMesh: builtRefs.xarray.activeSlotMesh, verb: xVerb, col: 0xa78bfa };
      }
      if (key === 'array_table' && builtRefs.array_table) {
        return { key: 'array_table', inMesh: builtRefs.array_table.focusMesh, outMesh: builtRefs.array_table.focusMesh, verb: isLookup ? '查表索引槽' : '写入表槽位', col: 0x38bdf8 };
      }
      if (key === 'array' && builtRefs.array) {
        return { key: 'array', inMesh: builtRefs.array.focusMesh, outMesh: builtRefs.array.focusMesh, verb: isLookup ? '按索引取项' : '追加数组元素块', col: 0x38bdf8 };
      }
      if (key === 'genpool' && builtRefs.genpool) {
        return { key: 'genpool', inMesh: builtRefs.genpool.focusMesh, outMesh: builtRefs.genpool.chunkMesh || builtRefs.genpool.focusMesh, verb: isLookup ? '按位图分配物理块' : '建池/挂载 Chunk 位图', col: 0xfbbf24 };
      }
      if (key === 'devtmpfs_tree' && builtRefs.devtmpfs_tree) {
        return { key: 'devtmpfs_tree', inMesh: builtRefs.devtmpfs_tree.trunk, outMesh: builtRefs.devtmpfs_tree.trunk, verb: 'devtmpfsd 建 /dev 节点', col: 0x0ea5e9 };
      }
      if (key === 'anon' && builtRefs.anon) {
        return { key: 'anon', inMesh: builtRefs.anon.allocMesh || builtRefs.anon.file2Mesh, outMesh: builtRefs.anon.file2Mesh, verb: '生成 anon_inode 伪文件', col: 0xc084fc };
      }
      if (key === 'list' && builtRefs.list) {
        const slotM = builtRefs.list.slots && builtRefs.list.slots[st.list && st.list.litIdx >= 0 ? st.list.litIdx : 0];
        return { key: 'list', inMesh: builtRefs.list.headMesh || slotM, outMesh: slotM || builtRefs.list.headMesh, verb: isLookup ? '遍历链表取节点' : 'list_add 挂入全局链表', col: 0xfbbf24 };
      }
      return null;
    };

    const actMap = (t7TemporalInfo && t7TemporalInfo.activeBaysMap) || null;
    getCausalOrderForBeat(beat).forEach(k => {
      if (actMap && !actMap[k]) return;
      const desc = bayDescriptor(k);
      if (desc && desc.inMesh) orderedSteps.push(desc);
    });
    if (builtRefs.structs && builtRefs.structs[0] && builtRefs.structs[0].focusMesh) {
      orderedSteps.push({
        key: 'struct0',
        inMesh: builtRefs.structs[0].focusMesh,
        outMesh: builtRefs.structs[0].focusMesh,
        verb: isLookup ? '读写结构体字段' : '填充/绑定 struct 成员',
        col: 0xfbbf24
      });
    }
    if (hasShellChange) {
      orderedSteps.push({
        key: 'shell',
        inMesh: shellLeftAnchor,
        outMesh: shellLeftAnchor,
        verb: '刷新 /dev·/sys·/proc',
        col: 0x22c55e
      });
    }

    let pipeOrd = 1;
    let prevOutMesh = activeLeafMesh;
    let prevKey = 'zone1';
    const wpA = new THREE.Vector3(), wpB = new THREE.Vector3();
    const computeCorridorMid = (kA, kB, yOff) => {
      const lnB = t7MiddleLanes && t7MiddleLanes[kB];
      const lnA = t7MiddleLanes && t7MiddleLanes[kA];
      if (kA === 'zone1' && lnB) {
        const z1RightEst = T7_TREE_X + 38.0;
        const lnBLeft = lnB.cx - (lnB.hw || 12.0);
        const xGap = lnBLeft > z1RightEst ? (z1RightEst + lnBLeft) * 0.5 : (lnBLeft - 4.0);
        const yPos = kB === 'genpool' ? 14.0 : ((kB === 'chrdevs' || kB === 'cdev_map') ? -12.6 : ((lnB.cy || 0) * 0.45));
        return { x: Math.max(T7_TREE_X + 41.0, xGap), y: yPos + (yOff || 0) };
      }
      if (lnA && lnB) {
        if (Math.abs(lnA.cx - lnB.cx) < 2.5) {
          // Stacked vertical pair inside same column -> sit cleanly in open horizontal gap y=0
          return { x: lnA.cx, y: 0.0 + (yOff || 0) };
        }
        const edgeRight = lnA.cx + (lnA.hw || 12.0);
        const edgeLeft = lnB.cx - (lnB.hw || 12.0);
        const gapX = edgeLeft > edgeRight ? (edgeRight + edgeLeft) * 0.5 : (lnA.cx + lnB.cx) * 0.5;
        let midY = (lnA.cy + lnB.cy) * 0.5;
        if (yOff !== undefined && yOff !== 0) {
          midY = (yOff > 0) ? 14.8 : -12.6;
        } else if (kA === 'chrdevs' || kB === 'cdev_map' || kA === 'cdev_map') {
          midY = -12.6;
        } else if (lnA.cy < -10 && lnB.cy > -8) {
          midY = lnB.cy + 1.5;
        } else if (lnA.cy > 10 && lnB.cy < 8) {
          midY = lnB.cy + 1.5;
        }
        return { x: gapX, y: midY };
      }
      if (lnA && kB === 'struct0') {
        const edgeRight = lnA.cx + (lnA.hw || 12.0);
        const edgeLeft = T7_STRUCT_X - 15.0;
        const gapX = edgeLeft > edgeRight ? (edgeRight + edgeLeft) * 0.5 : (edgeRight + 3.8);
        return { x: gapX, y: -13.2 + (yOff || 0) };
      }
      if (kA === 'zone1' && (kB === 'struct0' || kB === 'shell')) {
        const laneVals = Object.values(t7MiddleLanes || {});
        if (laneVals.length > 0) {
          const has2Row = !!(t7ComputedSpan && t7ComputedSpan.hasTwoRowMid);
          const midCx = laneVals.reduce((s, l) => s + l.cx, 0) / laneVals.length;
          const clrY = has2Row ? -31.0 : (hasChrdevs ? -15.2 : -12.6);
          return { x: midCx, y: clrY + (yOff || 0) };
        }
      }
      return null;
    };
    for (let si = 0; si < orderedSteps.length; si++) {
      const step = orderedSteps[si];
      if (!prevOutMesh || !step.inMesh) {
        prevOutMesh = step.outMesh || step.inMesh;
        prevKey = step.key;
        continue;
      }
      const isPrimaryFirst = (si === 0);
      const isBidirectionalVfsCdev = (isLookup && prevKey === 'vfs' && step.key === 'cdev_map' && st.vfs && st.vfs.stage === 'fops_swapped' && builtRefs.vfs && builtRefs.cdev_map);
      const colUse = isPrimaryFirst ? 0xfde047 : step.col;
      let fixedMid = computeCorridorMid(prevKey, step.key, isBidirectionalVfsCdev ? 2.6 : 0.0);
      if (!fixedMid && prevOutMesh && step.inMesh) {
        prevOutMesh.updateMatrixWorld(true);
        step.inMesh.updateMatrixWorld(true);
        prevOutMesh.getWorldPosition(wpA);
        step.inMesh.getWorldPosition(wpB);
        if (step.key === 'shell') {
          fixedMid = { x: (wpA.x + wpB.x) * 0.5, y: -14.2 };
        }
      }
      makeArchedBridgePipe(prevOutMesh, step.inMesh, colUse, isPrimaryFirst ? 0.060 : 0.054, -1.45, {
        role: 'causal',
        badge: `${toCircNum(pipeOrd++)} ${step.verb}`,
        fixedMidPos: fixedMid,
        midT: isPrimaryFirst ? 0.72 : (isBidirectionalVfsCdev ? 0.42 : 0.50),
        clampMinX: isPrimaryFirst ? (T7_TREE_X + 36.0) : undefined,
        midYOff: isBidirectionalVfsCdev ? 2.6 : 0.0
      });
      if (isBidirectionalVfsCdev) {
        const revMid = computeCorridorMid('vfs', 'cdev_map', -2.6);
        makeArchedBridgePipe(builtRefs.cdev_map.fopsCapMesh || cdevOut, builtRefs.vfs.fileAnchorMesh, 0x10b981, 0.054, -2.05, {
          role: 'causal',
          badge: `${toCircNum(pipeOrd++)} replace_fops 回写 file*`,
          fixedMidPos: revMid,
          midT: 0.58,
          midYOff: -2.6
        });
        prevOutMesh = builtRefs.vfs.fileAnchorMesh || step.outMesh;
      } else {
        prevOutMesh = step.outMesh || step.inMesh;
      }
      prevKey = step.key;
    }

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
      makeArchedBridgePipe(activeLeafMesh, pCubes[0] || paramsTopBar, 0xb45309, 0.036, -1.65, {
        role: 'param', badge: '入参传值', fixedMidPos: { x: T7_TREE_X + 20.0, y: T7_PARAMS_CY + T7_PARAMS_H * 0.5 + 3.0 }
      });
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
    if (PREFABS.ensureCodeVarCss) PREFABS.ensureCodeVarCss();
    const beat = (chain && chain.beats && chain.beats[beatIdx]) || (chain && chain.beats && chain.beats[0]);
    const srcRec = (activeFk && FUNCS[activeFk]) || null;
    const fnDisplay = srcRec ? `${srcRec.fn}()` : ((beat && beat.func) || '');
    const lblDisplay = (beat && beat.label) || fnDisplay;

    const usingBeatFunc = !curSelectedFnKey || curSelectedFnKey === (beat && beat.funcKey);
    const fxObjs = usingBeatFunc
      ? ((beat && Array.isArray(beat.objects)) ? beat.objects : ((beat && beat.modelState && beat.modelState.obj && beat.modelState.obj.items) || []))
      : (typeof window.TAB7_DERIVE_OBJECTS === 'function' ? window.TAB7_DERIVE_OBJECTS(srcRec) : deriveObjectsFromFuncCode(srcRec));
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

    const chainData = (PREFABS.extractCallChainArgsAndVars && PREFABS.buildCodeSymbolTable)
      ? PREFABS.extractCallChainArgsAndVars({
          chain, beat, srcRec, liveParams, funcsMap: FUNCS, structDb: STRUCT_DB,
          symbolValues: window.TAB7_SYMBOL_VALUES || {}
        })
      : { callerParams: (liveParams || []).filter(p => p && p.name !== '(void)'), hasVoidCaller: false, calleeCalls: [], runtimeStructs: [], activeVars: [], chainSummary: [] };

    const inspectEntries = [];
    const colHtmlParts = [];

    // 1. Caller / Current Function Params (Structs & Variables)
    (chainData.callerParams || []).forEach(p => {
      const ms = resolveParamMembers(p);
      const isSt = !!(ms.length || p.structId);
      const idx = inspectEntries.length;
      const locStr = srcRec ? `${srcRec.file}:${srcRec.line}-${srcRec.endLine}` : '';
      inspectEntries.push({
        title: `函数入参 ${p.type} ${p.name}`,
        pills: [['amber', p.val], ...(p.structId ? [['blue', `struct ${p.structId}`]] : [['green', '变量/指针']])],
        desc: p.note || `${fnDisplay} 入参 (${isSt ? '结构体' : '标量/指针'}) 与当前拍实测值`,
        params: ms.length ? [p] : null,
        kv: { '参数声明': `${p.type} ${p.name}`, '当前运行值': p.val || '', ...(p.note ? { '用途说明': p.note } : {}) },
        structId: p.structId || null,
        loc: locStr
      });
      const mHtml = ms.length
        ? `<div class="t7-lp-mems">${ms.slice(0, 10).map(m =>
            `<div class="t7-lp-mrow"><span class="t7-lp-mk">.${escHtml(m[0])}</span><span class="t7-lp-mv" title="${escHtml(m[1] + ': ' + m[2])}">${escHtml(m[2] || m[1])}</span></div>`
          ).join('')}${ms.length > 10 ? `<div class="t7-lp-mrow"><span class="t7-lp-mk">…</span><span class="t7-lp-mv">共 ${ms.length} 成员 (双击看全)</span></div>` : ''}</div>`
        : (p.note ? `<div class="t7-lp-mems"><div class="t7-lp-mrow"><span class="t7-lp-mk">用途</span><span class="t7-lp-mv">${escHtml(p.note)}</span></div></div>` : '');
      colHtmlParts.push(`<div class="t7-lp-col" data-lpidx="${idx}" title="单击同步右栏 · 双击固定完整参数详情">
        <div class="t7-lp-sig-top"><span class="t7-lp-kind ${isSt ? 'is-struct' : 'is-var'}">${isSt ? '入参·结构体' : '入参·变量'}</span></div>
        <div class="t7-lp-sig"><span class="tp">${escHtml(p.type)}</span> <span class="nm">${escHtml(p.name)}</span> = <span class="vl">${escHtml(p.val)}</span></div>
        ${mHtml}
      </div>`);
    });

    // 2. Highlighted Line Callee Arguments (`alloc_chrdev_region`, `xa_alloc`, `cdev_add`, `device_create`, etc.)
    (chainData.calleeCalls || []).forEach(c => {
      const idx = inspectEntries.length;
      const argParams = c.args.map(a => ({
        name: a.paramName, type: a.type || 'arg', val: a.val, structId: a.structId || null, members: a.members || []
      }));
      inspectEntries.push({
        title: `调用实参: ${c.fn}()`,
        pills: [['purple', '高亮行下级调用'], ...(c.loc ? [['blue', c.loc]] : [])],
        desc: c.note || c.sig || `${c.fn}() 调用传入实参及解析值`,
        params: argParams,
        kv: Object.fromEntries(c.args.map(a => [`${a.paramName} (${a.type || 'arg'})`, a.val])),
        structId: (c.args.find(a => a.structId) || {}).structId || null,
        loc: c.loc || ''
      });
      const argsHtml = c.args.map(a =>
        `<div class="t7-lp-mrow"><span class="t7-lp-mk">${escHtml(a.paramName)}${a.structId ? '📦' : ''}</span><span class="t7-lp-mv" title="${escHtml(a.type + ': ' + a.val)}">${escHtml(a.val)}</span></div>`
      ).join('');
      colHtmlParts.push(`<div class="t7-lp-col" data-lpidx="${idx}" title="高亮行调用实参 · 单击右栏 / 双击固定">
        <div class="t7-lp-sig-top"><span class="t7-lp-kind is-call">调 ${escHtml(c.fn)}() 实参</span></div>
        <div class="t7-lp-sig"><span class="tp">${escHtml(c.args.length)}个实参</span> <span class="nm">${escHtml(c.fn)}</span></div>
        <div class="t7-lp-mems">${argsHtml}</div>
      </div>`);
    });

    // 3. Active Runtime Structs Touched in Beat (`modelState.structs`)
    (chainData.runtimeStructs || []).forEach(rs => {
      const idx = inspectEntries.length;
      inspectEntries.push({
        title: `本拍结构体: ${rs.title}`,
        pills: [['blue', '结构体状态'], ['amber', `${rs.members.length} 成员`]],
        desc: `当前步读写的 ${rs.title} 成员字段实时值`,
        params: [{ name: rs.structId, type: rs.title, val: `${rs.members.length} 成员`, structId: rs.structId, members: rs.members }],
        kv: Object.fromEntries(rs.members.slice(0, 8).map(m => [`.${m[0]} (${m[1]})`, m[2]])),
        structId: rs.structId,
        loc: rs.loc || ''
      });
      const ovKeys = Object.keys(rs.overrides || {}).length;
      const mHtml = rs.members.slice(0, 8).map(m =>
        `<div class="t7-lp-mrow"><span class="t7-lp-mk">.${escHtml(m[0])}</span><span class="t7-lp-mv" title="${escHtml(m[1] + ': ' + m[2])}">${escHtml(m[2] || m[1])}</span></div>`
      ).join('');
      colHtmlParts.push(`<div class="t7-lp-col" data-lpidx="${idx}" title="单击同步结构体 · 双击查看全成员">
        <div class="t7-lp-sig-top"><span class="t7-lp-kind is-struct">结构体${ovKeys ? '·已写' + ovKeys + '字段' : ''}</span></div>
        <div class="t7-lp-sig"><span class="tp">struct</span> <span class="nm">${escHtml(rs.structId)}</span></div>
        <div class="t7-lp-mems">${mHtml}</div>
      </div>`);
    });

    // 4. Scalar / Pointer Variables & Constants on Active Lines (`ret`, `minor`, `dma_heap_devt`, `DEVNAME`, `NUM_HEAP_MINORS`, ...)
    if (chainData.activeVars && chainData.activeVars.length) {
      const idx = inspectEntries.length;
      inspectEntries.push({
        title: `本拍变量与宏常量 (${chainData.activeVars.length}项)`,
        pills: [['green', '局部/全局/宏解析值']],
        desc: `${fnDisplay} 高亮执行语句引用的变量、指针与常量定义`,
        kv: Object.fromEntries(chainData.activeVars.map(v => [`${v.sym} (${v.type || 'var'})`, `${v.val}${v.loc ? ' [' + v.loc + ']' : ''}`])),
        loc: srcRec ? `${srcRec.file}:${srcRec.line}-${srcRec.endLine}` : ''
      });
      const vRows = chainData.activeVars.map(v =>
        `<div class="t7-lp-mrow"><span class="t7-lp-mk">${escHtml(v.sym)}</span><span class="t7-lp-mv" title="${escHtml((v.type || '') + ' = ' + (v.val || ''))}">${escHtml(v.val || v.type)}</span></div>`
      ).join('');
      colHtmlParts.push(`<div class="t7-lp-col" data-lpidx="${idx}" title="高亮语句内变量与宏定义实值 · 双击固定">
        <div class="t7-lp-sig-top"><span class="t7-lp-kind is-vars-bag">变量 · 宏 (${chainData.activeVars.length})</span></div>
        <div class="t7-lp-sig"><span class="nm">${escHtml(fnDisplay)} 上下文变量</span></div>
        <div class="t7-lp-mems">${vRows}</div>
      </div>`);
    }

    const colsHtml = colHtmlParts.length
      ? colHtmlParts.join('')
      : `<div class="t7-lp-col"><div class="t7-lp-sig"><span class="tp">(void)</span> <span class="nm">${escHtml(fnDisplay)}</span> — 无入参且无局部/调用变量</div></div>`;

    const cSummary = chainData.chainSummary || [];
    const activeNodeIdxNow = beat && beat.activeNodeIdx !== undefined ? beat.activeNodeIdx : 0;
    const chainBarHtml = cSummary.length > 1
      ? `<div class="t7-lp-chainbar" title="调用链各环节参数概览 (结构体S / 变量V · 点击跳步)">${cSummary.map(cs => {
          const shortNm = cs.label.replace(/^[A-Z]:\s*/, '').replace(/\s*\(.*/, '').slice(0, 18);
          const svTag = (cs.structCount || cs.varCount)
            ? `${cs.structCount ? cs.structCount + '构' : ''}${cs.structCount && cs.varCount ? '+' : ''}${cs.varCount ? cs.varCount + '变' : ''}`
            : 'void';
          return `<span class="t7-lp-cnode${cs.nodeIdx === activeNodeIdxNow ? ' active' : ''}" data-cni="${cs.nodeIdx}" title="${escHtml(cs.label + ' · ' + svTag)}">${escHtml(shortNm)}(${svTag})</span>`;
        }).join('')}</div>`
      : '';

    const voidSuffix = (chainData.hasVoidCaller && !chainData.callerParams.length) ? ' (void)' : '';
    const subSummary = `${chainData.callerParams.length}入参 · ${chainData.calleeCalls.length}调用 · ${chainData.runtimeStructs.length}结构体 · ${(chainData.activeVars || []).length}变量`;

    card.innerHTML = `
      <div class="t7-lp-head">
        <span>📦 调用链参数·结构体×变量: <span style="color:#fff;">${escHtml(lblDisplay)} · ${escHtml(fnDisplay)}${voidSuffix}</span></span>
        ${chainBarHtml}
        <span class="t7-lp-sub">${escHtml(subSummary)}</span>
      </div>
      <div class="t7-lp-main"><div class="t7-lp-grid">${colsHtml}</div>${fxColHtml}</div>`;

    card.querySelectorAll('.t7-lp-cnode[data-cni]').forEach(el => {
      const ni = parseInt(el.dataset.cni, 10);
      const cs = cSummary.find(x => x.nodeIdx === ni);
      el.addEventListener('click', ev => {
        ev.stopPropagation();
        if (!chain || !chain.beats) return;
        const targetBeat = chain.beats.findIndex(b => b && b.activeNodeIdx === ni);
        if (targetBeat >= 0) { stopT7Play(); applyBeat(targetBeat, null, null); }
        else if (cs && cs.funcKey && FUNCS[cs.funcKey]) { stopT7Play(); applyBeat(curBeatIdx, FUNCS[cs.funcKey].fn, cs.funcKey); }
      });
      if (cs && bridge.tooltipEl) {
        el.addEventListener('pointerenter', ev => {
          if (bridge.ttPin && bridge.ttPin.pinned) return;
          window._showT7Tooltip({
            title: `链节点参数: ${cs.label}`,
            pills: [['blue', `${cs.structCount} 结构体`], ['green', `${cs.varCount} 变量`]],
            desc: cs.params.length ? '该调用链环节的参数与成员实值 (单击跳至该步)' : '此入口函数签名为 (void)，详见下级调用与全局变量卡片',
            params: cs.params,
            loc: srcRec ? `${srcRec.file}:${srcRec.line}` : ''
          }, ev, false, false);
        });
        el.addEventListener('pointerleave', () => {
          if (!(bridge.ttPin && bridge.ttPin.pinned) && bridge.tooltipEl) bridge.tooltipEl.style.display = 'none';
        });
      }
    });

    card.querySelectorAll('.t7-lp-col[data-lpidx]').forEach(el => {
      const meta = inspectEntries[parseInt(el.dataset.lpidx, 10)];
      if (!meta) return;
      el.addEventListener('click', ev => {
        ev.stopPropagation();
        if (t7ClickTimer) clearTimeout(t7ClickTimer);
        t7ClickTimer = setTimeout(() => {
          t7ClickTimer = null;
          inspectMeta(meta, null);
        }, 185);
      });
      if (bridge.tooltipEl) {
        el.addEventListener('dblclick', ev => {
          ev.stopPropagation();
          if (t7ClickTimer) { clearTimeout(t7ClickTimer); t7ClickTimer = null; }
          if (bridge.togglePinTooltip) bridge.togglePinTooltip('t7livep:' + meta.title, () => window._showT7Tooltip(meta, ev, false, true));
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

    // Only auto-promote diffs when the beat didn't specify explicit +/-/~ markers AND baseline mem/null aren't highlighted
    if (!hasExplicitDiff) {
      const norm = normShellText(t);
      const extraDirs = window.TAB7_PURE_DIR_HEADERS || [];
      const isBaseLine = /\/dev\/(?:mem|null)\s+\[1:[13]\]/.test(t) || /^\/proc\/devices:\s*1 mem/.test(t);
      const isPureDirHeader = t === '/dev/' || t === '/dev/dma_heap/' || t === '/sys/class/dma_heap/' || extraDirs.includes(t) || (/^\/(?:dev|sys|proc)\/[\w./-]*\/$/.test(t) && !t.includes(' '));
      if (!isPureDirHeader && !isBaseLine && prevNormSet && !prevNormSet.has(norm)) {
        return [`+ ${raw}`, 't4-sh-line t4-sh-add'];
      }
      if (!isPureDirHeader && !isBaseLine && !prevNormSet && (t.includes('★') || t.includes('=') || t.includes('kref=') || t.includes('→'))) {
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

    const classifySec = (arr, secKey) => {
      if (!arr || !arr.length) return [];
      const prevSet = makePrevSet(secKey);
      return arr.map(s => classifyShellLine(s, prevSet, hasExplicitDiff));
    };

    if (PREFABS.renderKernelStateShellHtml) {
      sc.innerHTML = PREFABS.renderKernelStateShellHtml({
        title: 'Linux 文件树',
        shellKey: 't7-shell-card',
        badge: sh.badge || '',
        badgeCls: sh.badgeCls || '',
        escHtml,
        sections: [
          { header: '/dev/', lines: classifySec(sh.dev, 'dev') },
          { header: '/sys/', lines: classifySec(sh.sys, 'sys') },
          { header: '/proc/', lines: classifySec(sh.proc, 'proc') },
        ]
      });
      if (PREFABS.mountKernelTreeShell) {
        PREFABS.mountKernelTreeShell(sc, () => updateT7ShellCard(chain, beatIdx));
      }
      return;
    }

    const renderSecLines = (arr, secKey) => {
      if (!arr || !arr.length) return '<div class="t4-sh-line t4-sh-dim">(此域无变更)</div>';
      return classifySec(arr, secKey).map(([txt, cls]) => `<div class="${cls}">${escHtml(txt)}</div>`).join('');
    };
    sc.innerHTML = `
      <div class="t4-sh-head">
        <span class="t4-sh-title">Linux 文件树</span>
        <span class="t4-sh-badge ${escHtml(sh.badgeCls || '')}">${escHtml(sh.badge || '')}</span>
      </div>
      <div class="t4-sh-body">
        <div class="t4-sh-sec"><div class="t4-sh-cmd">/dev/</div>${renderSecLines(sh.dev, 'dev')}</div>
        <div class="t4-sh-sec"><div class="t4-sh-cmd">/sys/</div>${renderSecLines(sh.sys, 'sys')}</div>
        <div class="t4-sh-sec"><div class="t4-sh-cmd">/proc/</div>${renderSecLines(sh.proc, 'proc')}</div>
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

    const codeLinesEl = document.getElementById('t7-code-lines');
    const symMap = (PREFABS.buildCodeSymbolTable && displayLines.length)
      ? PREFABS.buildCodeSymbolTable({
          srcRec, beat, chain, liveParams, funcsMap: FUNCS, structDb: STRUCT_DB,
          symbolValues: window.TAB7_SYMBOL_VALUES || {}, lines: displayLines,
          hl: Array.from(hlSet), file: srcRec ? srcRec.file : (f ? f.path : '')
        })
      : null;
    if (PREFABS.renderAnnotatedCodeLines && symMap) {
      PREFABS.renderAnnotatedCodeLines(codeLinesEl, displayLines, hlSet, symMap);
      if (PREFABS.bindCodeVarTooltip) {
        PREFABS.bindCodeVarTooltip(codeLinesEl, symMap, Object.assign({}, bridge, {
          showTooltip: (m, ev, force) => window._showT7Tooltip(m, ev, false, force)
        }), ov);
      }
      const nVars = codeLinesEl.querySelectorAll('.tl-cl.hl .t7-code-var').length;
      document.getElementById('t7-code-note').textContent = '💡 ' + noteTxt + (nVars ? ` · 🔍 悬停高亮行 ${nVars} 处变量/宏看实值` : '');
    } else {
      document.getElementById('t7-code-note').textContent = '💡 ' + noteTxt;
      codeLinesEl.innerHTML = displayLines.map(([ln, code]) => {
        const isHl = hlSet.has(ln);
        return `<div class="tl-cl ${isHl ? 'hl' : ''}"><span class="ln">${isHl ? '▶ ' : ''}${ln}</span><span class="src">${escHtml(code)}</span></div>`;
      }).join('');
    }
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

  let t7MiddleLanes = {};
  let t7ComputedSpan = null;

  function applyBeatStageMetrics(chain, beat) {
    const st = (beat && beat.modelState) || {};
    const mounts = Array.isArray(beat && beat.mounts) ? beat.mounts : (chain && chain.mounts) || [];
    const isDynamic = Array.isArray(beat && beat.mounts);
    const isSgMode = !!(st.genpool && st.genpool.mode === 'sgtable');
    const hasGenPool = mounts.includes('genpool') || (!isDynamic && !!st.genpool);
    const isGpBitmapStage = !isSgMode && hasGenPool;
    const isMultiPool = !!(isGpBitmapStage && st.genpool && Array.isArray(st.genpool.pools) && st.genpool.pools.length > 0);
    const isThreePool = !!(isMultiPool && st.genpool.pools.length >= 3);
    const isMultiChunk = !!(isMultiPool || (isGpBitmapStage && st.genpool && Array.isArray(st.genpool.chunks) && st.genpool.chunks.length > 0));
    const hasChrdevs = mounts.includes('chrdevs') || (!isDynamic && !!st.chrdevs);
    const hasArr = mounts.includes('array_table') || mounts.includes('array') || (!isDynamic && !!(st.arrayTable || st.array));
    const hasCdev = mounts.includes('cdev_map') || (!isDynamic && !!st.cdev);
    const hasVfs = mounts.includes('vfs') || (!isDynamic && !!st.vfs);
    const hasWood = mounts.includes('devtmpfs_tree') || (!isDynamic && !!st.wood);
    const hasProcfs = false;
    const hasList = mounts.includes('list') || (!isDynamic && !!st.list);
    const hasXa = mounts.includes('xarray') || (!isDynamic && !!(st.xa || st.xarray));
    const hasAnon = mounts.includes('anon') || (!isDynamic && !!st.anon);
    const structSpecs = resolveT7ExpandedStructSpecs(st);
    const hasStruct = mounts.includes('struct') || structSpecs.length > 0;
    const fk = (curSelectedFnKey && FUNCS[curSelectedFnKey]) ? curSelectedFnKey : (beat && beat.funcKey);
    const prof = resolveUserCallerProfile(getCurFile(), chain, fk);
    const trigSteps = (prof && prof.triggerSteps) || [];
    const hasSo = !!(prof && prof.hasUserspaceApp && prof.hasSoChain && prof.libs && prof.libs.length > 0);
    const hasAppOnly = !!(prof && prof.hasUserspaceApp && !hasSo && trigSteps.length > 0);
    const hasKTrig = !!(prof && !prof.hasUserspaceApp && trigSteps.length > 0);
    const expDepth = hasStruct ? t7ExpandedDeps.length : 0;
    const expSpecsPre = hasStruct ? structSpecs : [];
    const expListPre = expSpecsPre.filter(s => s._isListNode);
    const hasExpList = expListPre.length > 0;

    t7IsWideStage = !!(hasGenPool || hasStruct || hasChrdevs || hasVfs || hasProcfs || hasList || hasWood || hasXa || hasCdev || hasArr);
    T7_SHELL_Y = 0.5;

    // 1. Left origin + call-tree columns (tighter non-overlapping horizontal gaps so models fill viewport!)
    T7_TREE_X = -34.0;
    let minWorldX = T7_TREE_X - 8.5;
    if (hasSo) {
      T7_SOLIST_CX = T7_TREE_X - 24.5;
      T7_UTREE_X = T7_SOLIST_CX - 46.5;
      T7_KTRIG_X = T7_UTREE_X;
      minWorldX = T7_UTREE_X - 13.5;
    } else if (hasAppOnly || hasKTrig) {
      T7_UTREE_X = T7_TREE_X - 42.0;
      T7_SOLIST_CX = T7_TREE_X - 24.5;
      T7_KTRIG_X = T7_TREE_X - 42.0;
      minWorldX = T7_KTRIG_X - 13.5;
    } else {
      T7_UTREE_X = T7_TREE_X - 31.0;
      T7_SOLIST_CX = T7_TREE_X - 24.5;
      T7_KTRIG_X = T7_TREE_X - 31.0;
    }

    // 2. Chronological left-to-right causal middle grid (so every arrow advances Left->Right, Top->Bot with zero backwards crossovers!)
    let xCur = T7_TREE_X + (isThreePool ? 46.0 : (isMultiPool ? 42.0 : (isGpBitmapStage ? 52.0 : (hasXa ? 48.0 : (hasChrdevs ? 50.0 : 40.0)))));
    t7MiddleLanes = {};
    const midSpecByKey = {
      genpool: { key: 'genpool', hw: isSgMode ? 12.0 : (isThreePool ? 35.0 : 33.0), cySingle: isSgMode ? 1.5 : (isMultiPool ? 5.6 : 2.2) },
      vfs: { key: 'vfs', hw: 18.5 },
      chrdevs: { key: 'chrdevs', hw: 10.5 },
      cdev_map: { key: 'cdev_map', hw: 14.0 },
      procfs_sys: { key: 'procfs_sys', hw: 15.5 },
      devtmpfs_tree: { key: 'devtmpfs_tree', hw: 11.5 },
      list: { key: 'list', hw: 21.5 },
      xarray: { key: 'xarray', hw: 17.5 },
      array_table: { key: 'array_table', hw: 15.0 },
      array: { key: 'array', hw: 15.0 },
      anon: { key: 'anon', hw: 18.0 }
    };
    const isPresentMid = {
      genpool: hasGenPool, vfs: hasVfs, chrdevs: hasChrdevs, cdev_map: hasCdev,
      procfs_sys: hasProcfs, devtmpfs_tree: hasWood, list: hasList, xarray: hasXa,
      array_table: hasArr && !((st.array || mounts.includes('array')) && !st.arrayTable),
      array: hasArr && !!((st.array || mounts.includes('array')) && !st.arrayTable),
      anon: hasAnon
    };
    const activeMid = [];
    getCausalOrderForBeat(beat).forEach(k => {
      if (isPresentMid[k] && midSpecByKey[k]) activeMid.push(midSpecByKey[k]);
    });

    let hasTwoRowMid = false;
    const hasTallGenpoolPair = activeMid.length === 3 && (activeMid[0].key === 'genpool' || activeMid[1].key === 'genpool') && !hasXa;
    const hasTallChrdevsTriad = activeMid.length === 3 && activeMid[0].key === 'chrdevs';
    const midGutter = hasXa ? 9.5 : 7.5;
    if (activeMid.length <= 2 || hasTallGenpoolPair || hasTallChrdevsTriad) {
      activeMid.forEach(item => {
        const cx = xCur + item.hw;
        t7MiddleLanes[item.key] = { cx, cy: item.cySingle !== undefined ? item.cySingle : 1.8, hw: item.hw };
        xCur = cx + item.hw + midGutter;
      });
    } else if (activeMid.length === 3 && activeMid[2].key === 'vfs') {
      // Creation flow ending at VFS (e.g. procfs -> devtmpfs -> vfs): keep [0,1] stacked cleanly left, tall VFS centered right!
      hasTwoRowMid = true;
      const topItem = activeMid[0];
      const botItem = activeMid[1];
      const colHw = Math.max(topItem.hw, botItem.hw);
      const colCx = xCur + colHw;
      t7MiddleLanes[topItem.key] = { cx: colCx, cy: 18.5, hw: colHw };
      t7MiddleLanes[botItem.key] = { cx: colCx, cy: -19.5, hw: colHw };
      xCur = colCx + colHw + midGutter;
      const vfsItem = activeMid[2];
      const cxV = xCur + vfsItem.hw;
      t7MiddleLanes[vfsItem.key] = { cx: cxV, cy: 2.0, hw: vfsItem.hw };
      xCur = cxV + vfsItem.hw + midGutter;
    } else {
      hasTwoRowMid = true;
      const first = activeMid[0];
      const cx0 = xCur + first.hw;
      t7MiddleLanes[first.key] = { cx: cx0, cy: first.cySingle !== undefined ? first.cySingle : 2.0, hw: first.hw };
      xCur = cx0 + first.hw + midGutter;
      const rest = activeMid.slice(1);
      for (let i = 0; i < rest.length; i += 2) {
        const topItem = rest[i];
        const botItem = rest[i + 1];
        const colHw = Math.max(topItem.hw, botItem ? botItem.hw : 0);
        const colCx = xCur + colHw;
        const topCy = botItem ? ((topItem.key === 'xarray') ? 24.0 : 18.5) : (topItem.cySingle !== undefined ? topItem.cySingle : 2.0);
        t7MiddleLanes[topItem.key] = { cx: colCx, cy: topCy, hw: colHw };
        if (botItem) {
          const botCy = (topItem.key === 'xarray' && botItem.key === 'anon') ? -25.0 : -19.5;
          t7MiddleLanes[botItem.key] = { cx: colCx, cy: botCy, hw: colHw };
        }
        xCur = colCx + colHw + midGutter;
      }
    }

    T7_VFS_CX = (t7MiddleLanes.vfs || t7MiddleLanes.genpool || t7MiddleLanes.procfs_sys || t7MiddleLanes.list || t7MiddleLanes.devtmpfs_tree || t7MiddleLanes.anon || { cx: xCur + 10.0 }).cx;
    T7_ARRAY_X = (t7MiddleLanes.chrdevs || t7MiddleLanes.array_table || { cx: xCur + 8.0 }).cx;
    T7_MAP_X = (t7MiddleLanes.cdev_map || t7MiddleLanes.xarray || { cx: xCur + 9.0 }).cx;

    // 3. Dedicated Struct column cleanly clear of middle lanes & XArray
    let structRightX = xCur;
    if (hasStruct) {
      T7_STRUCT_X = xCur + (activeMid.length === 0 ? 27.0 : 19.5);
      if (hasExpList) {
        const dispCnt = expListPre[0]._listDispCount || expListPre.length;
        const lm = getT7ListLayoutMetrics(dispCnt);
        structRightX = T7_STRUCT_X + lm.firstOffset + (dispCnt - 1) * lm.nodeStep + 20.0;
      } else if (expDepth > 0) {
        structRightX = T7_STRUCT_X + expDepth * 47.0 + 18.0;
      } else {
        structRightX = T7_STRUCT_X + 18.5;
      }
    } else {
      T7_STRUCT_X = xCur + 15.0;
    }

    // 4. Far-right LiveKernelStateShell3D & Bottom ActiveParamsRack3D
    T7_SHELL_X = structRightX + 17.5;
    const maxWorldX = T7_SHELL_X + 11.5;

    T7_PARAMS_W = Math.max(54.0, Math.min(82.0, Math.max(54.0, xCur - T7_TREE_X)));
    T7_PARAMS_CX = (T7_TREE_X + Math.max(T7_TREE_X + 36.0, xCur)) * 0.5;
    const hasMultiStruct = hasStruct && !hasExpList && expSpecsPre.filter(s => s._parentCol === undefined).length >= 2;
    const hasLowMid = hasTwoRowMid || hasCdev || hasArr || hasChrdevs || hasXa || hasMultiStruct;
    T7_PARAMS_CY = isGpBitmapStage
      ? (isThreePool ? -56.0 : (hasTwoRowMid ? (hasXa ? -51.0 : -47.0) : -36.5))
      : (hasTwoRowMid ? -44.5 : (hasLowMid ? -34.0 : -26.0));
    const midBotY = isGpBitmapStage ? (isThreePool ? -40.0 : (hasTwoRowMid && hasXa ? -34.0 : -30.0)) : (hasTwoRowMid ? -29.0 : (hasLowMid ? -18.0 : -14.0));
    const minY = Math.min(midBotY, T7_PARAMS_CY - 12.0);
    const maxY = hasTwoRowMid ? (hasXa ? 47.0 : 34.0) : 28.0;

    t7ComputedSpan = { minX: minWorldX, maxX: maxWorldX, minY, maxY, hasTwoRowMid, hasExpList, expDepth, isThreePool, isMultiChunk, isGpBitmapStage };
  }

  function syncT7CameraForOverlay(force) {
    if (!t7Camera || !t7Controls) return;
    const ov = document.getElementById('t7-code-overlay');
    const ovOpen = !!(ov && ov.style.display !== 'none');
    const chain = getCurChain();
    const curFile = getCurFile();
    const beat = (chain && chain.beats && chain.beats[curBeatIdx]) || null;
    const fk = (curSelectedFnKey && FUNCS[curSelectedFnKey]) ? curSelectedFnKey : (beat && beat.funcKey);
    const prof = resolveUserCallerProfile(curFile, chain, fk);
    const sp = t7ComputedSpan || { minX: -62.0, maxX: 68.0, minY: -38.0, maxY: 28.0, hasTwoRowMid: false, hasExpList: false, expDepth: 0, isThreePool: false, isMultiChunk: false, isGpBitmapStage: false };
    const is3P = !!sp.isThreePool;
    const isMP = !!(t7GenPoolAnchor && t7GenPoolAnchor.isMultiPool && (t7GenPoolAnchor.nPools || 1) >= 2);
    const listTws = t7StructTowers.filter(t => t.isListNode);

    let camX = (sp.minX + sp.maxX) * 0.5;
    let camY = is3P ? (ovOpen ? -8.0 : -2.0) : (sp.hasTwoRowMid ? (ovOpen ? -10.5 : -3.5) : (isMP ? (ovOpen ? -2.8 : -1.4) : (ovOpen ? -2.5 : -1.0)));
    const spanW = Math.max(82.0, sp.maxX - sp.minX + 6.0);
    const aspect = (t7Host && t7Host.clientHeight > 0) ? (t7Host.clientWidth / t7Host.clientHeight) : 1.15;
    const halfTan = Math.tan(21.0 * Math.PI / 180.0);
    const botRatio = ovOpen ? 0.165 : 0.34;
    const vNeedZ = (sp.minY !== undefined) ? Math.max(0, (camY - (sp.minY - 3.5)) / botRatio) : 0;
    let camZ = Math.max(92.0, (spanW * 1.02) / (2.0 * halfTan * Math.max(0.75, aspect)), vNeedZ);
    if (ovOpen) camZ += 6.0;

    if (listTws.length > 0) {
      const lm = getT7ListLayoutMetrics(listTws.length);
      const parentTw = t7StructTowers.find(t => !t.isListNode) || t7StructTowers[0];
      const halfCardU = (lm.cw * 0.5 + 8) / lm.pxPerUnit;
      const minX = parentTw ? (parentTw.worldX - halfCardU) : sp.minX;
      const maxX = listTws[listTws.length - 1].worldX + halfCardU;
      camX = (minX + maxX) * 0.5;
      camY = ovOpen ? -2.0 : 0.5;
      camZ = Math.max(camZ, lm.camZ);
    }
    if (!force && (t7UserCameraDirty || (ovOpen === t7CamForCode && Math.abs(t7Camera.position.z - camZ) < 0.5 && Math.abs(t7Controls.target.x - camX) < 0.2))) return;
    t7RefCamZ = camZ;
    t7CamForCode = ovOpen;
    const prevDamp = t7Controls.enableDamping;
    t7Controls.enableDamping = false;
    t7Camera.position.set(camX, camY, camZ);
    t7Controls.target.set(camX, camY, 0.0);
    t7Controls.update();
    t7Controls.enableDamping = prevDamp;
  }

  function applyBeat(beatIdx, fromOutlineFn, fromOutlineFk) {
    const chain = getCurChain();
    const curFile = getCurFile();
    if (!chain || !chain.beats || !chain.beats.length) return;
    curBeatIdx = Math.max(0, Math.min(chain.beats.length - 1, beatIdx));
    const beatSig = `${curFile ? curFile.id : ''}::${curChainId || ''}::${curBeatIdx}`;
    if (beatSig !== t7LastBeatSig) {
      t7ExpandedDeps = [];
      t7LastBeatSig = beatSig;
    }
    if (fromOutlineFn !== undefined) curSelectedFn = fromOutlineFn;
    if (fromOutlineFk !== undefined) curSelectedFnKey = fromOutlineFk;
    const beat = chain.beats[curBeatIdx];
    ensureT7TemporalCss();
    computeBeatTemporalOrder(chain, curBeatIdx);
    applyBeatStageMetrics(chain, beat);
    clearSceneGroups();
    const { activeLeafMesh, callerProf } = buildLeftChronoCallTree(chain, curBeatIdx);
    buildMountedBays(chain, beat, activeLeafMesh);
    renderCodeOverlayAndBanner(chain, curBeatIdx);
    renderExplorerAndOutline();

    const activeFk = (curSelectedFnKey && FUNCS[curSelectedFnKey]) ? curSelectedFnKey : beat.funcKey;
    const srcRec = (activeFk && FUNCS[activeFk]) || null;
    const chainNode = (chain.nodes && chain.nodes[beat.activeNodeIdx]) || (chain.nodes && chain.nodes[0]);
    const params = enrichParamsForFuncKey(activeFk, chainNode && chainNode.params);
    const beatArgsVars = (PREFABS.extractCallChainArgsAndVars && PREFABS.buildCodeSymbolTable)
      ? PREFABS.extractCallChainArgsAndVars({
          chain, beat, srcRec, liveParams: params, funcsMap: FUNCS, structDb: STRUCT_DB,
          symbolValues: window.TAB7_SYMBOL_VALUES || {}
        })
      : null;
    const beatVarKv = {};
    if (beatArgsVars) {
      (beatArgsVars.calleeCalls || []).forEach(c => {
        beatVarKv[`下级调用 ${c.fn}()`] = c.args.map(a => `${a.paramName}=${a.val}`).join('; ');
      });
      (beatArgsVars.runtimeStructs || []).forEach(rs => {
        const ovS = Object.entries(rs.overrides || {}).map(([k, v]) => `.${k}=${v}`).join(', ');
        if (ovS) beatVarKv[`结构体 struct ${rs.structId}`] = `{ ${ovS} }`;
      });
      (beatArgsVars.activeVars || []).slice(0, 6).forEach(v => {
        beatVarKv[`变量 ${v.sym}`] = `${v.type || ''} = ${v.val}`;
      });
    }
    const kvParamsList = (beatArgsVars && ((beatArgsVars.calleeCalls || []).length || (beatArgsVars.runtimeStructs || []).length || (beatArgsVars.activeVars || []).length))
      ? beatArgsVars.callerParams
      : params;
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
          ? srcRec.callers.join('\n')
          : ((srcRec && srcRec.fn && AST_CALLERS_MAP[srcRec.fn] && AST_CALLERS_MAP[srcRec.fn].length)
            ? AST_CALLERS_MAP[srcRec.fn].join('\n')
            : (callerProf ? callerProf.kind : 'standalone')),
        'AST 直接 calls': (srcRec && srcRec.callees && srcRec.callees.length)
          ? (srcRec.callees.length > 2 ? srcRec.callees.join('\n') : srcRec.callees.join(', '))
          : '叶子函数',
        '同台挂载模型': (chain.mountNames || []).join(' + ')
      }, formatParamsForKv(kvParamsList), beatVarKv),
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
    t7UserCameraDirty = false;
    addT7Log(`切换文件 ${f.path} (ChronoCallTree + 全尺寸复用模型 + Live Shell)`);
    applyBeat(0, null, null);
  }

  function selectOutlineItem(chainId, beatIdx, fnName, fnKey) {
    stopT7Play();
    t7CodeDismissed = false;
    const sameChain = (curChainId === chainId);
    if (!sameChain) t7UserCameraDirty = false;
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

  function getT7CardZoomScale(wp) {
    if (!t7Camera || !t7Host || !wp) return 1.0;
    const w = Math.max(1, t7Host.clientWidth), h = Math.max(1, t7Host.clientHeight);
    const refZ = Math.min(126.0, Math.max(20, t7RefCamZ || 114.0));
    const halfTan = Math.tan((t7Camera.fov * Math.PI) / 360.0);
    const refPxPerUnit = h / (2.0 * halfTan * refZ);
    const camRight = new THREE.Vector3(1, 0, 0).applyQuaternion(t7Camera.quaternion);
    const pC = wp.clone().project(t7Camera);
    const pR = wp.clone().addScaledVector(camRight, 1.0).project(t7Camera);
    const curPxPerUnit = Math.hypot((pR.x - pC.x) * 0.5 * w, (pR.y - pC.y) * 0.5 * h);
    if (!isFinite(curPxPerUnit) || refPxPerUnit <= 0) return 1.0;
    return Math.max(0.32, Math.min(8.5, curPxPerUnit / refPxPerUnit));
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
    const zoomK = getT7CardZoomScale(wp);
    const pLT = new THREE.Vector3(wp.x - T7_SHELL_W * 0.5, wp.y + T7_SHELL_H * 0.5, zFront).project(t7Camera);
    const pRB = new THREE.Vector3(wp.x + T7_SHELL_W * 0.5, wp.y - T7_SHELL_H * 0.5, zFront).project(t7Camera);
    const pC = new THREE.Vector3(wp.x, wp.y, zFront).project(t7Camera);
    if (pC.z > 1) { sc.style.display = 'none'; return; }

    const rawW = Math.abs((pRB.x - pLT.x) * 0.5 * w);
    const rawH = Math.abs((pLT.y - pRB.y) * 0.5 * h);
    const baseRawW = rawW / Math.max(0.1, zoomK);
    const baseRawH = rawH / Math.max(0.1, zoomK);
    const cw = Math.max(184, Math.min(340, Math.round(baseRawW * 1.06)));
    const ch = Math.max(165, Math.min(480, Math.round(baseRawH * 0.98)));
    const cxRaw = (pC.x * 0.5 + 0.5) * w;
    const cyRaw = (-pC.y * 0.5 + 0.5) * h;

    const mX = Math.max(180, cw * zoomK * 0.55 + 40);
    const mY = Math.max(180, ch * zoomK * 0.55 + 40);
    if (cxRaw < -mX || cxRaw > w + mX || cyRaw < -mY || cyRaw > h + mY) {
      sc.style.display = 'none';
      return;
    }

    sc.classList.toggle('compact', cw < 182);
    sc.style.display = 'flex';
    sc.style.left = Math.round(cxRaw) + 'px';
    sc.style.top = Math.round(cyRaw) + 'px';
    sc.style.width = cw + 'px';
    sc.style.height = ch + 'px';
    sc.style.transformOrigin = 'center center';
    sc.style.transform = `translate(-50%, -50%) scale(${zoomK.toFixed(4)})`;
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
    const zoomK = getT7CardZoomScale(wp);
    const pLT = new THREE.Vector3(wp.x - T7_PARAMS_W * 0.5, wp.y + T7_PARAMS_H * 0.5, zFront).project(t7Camera);
    const pRB = new THREE.Vector3(wp.x + T7_PARAMS_W * 0.5, wp.y - T7_PARAMS_H * 0.5, zFront).project(t7Camera);
    const pC = new THREE.Vector3(wp.x, wp.y, zFront).project(t7Camera);
    if (pC.z > 1) { pc.style.display = 'none'; return; }

    const rawW = Math.abs((pRB.x - pLT.x) * 0.5 * w);
    const rawH = Math.abs((pLT.y - pRB.y) * 0.5 * h);
    const baseRawW = rawW / Math.max(0.1, zoomK);
    const baseRawH = rawH / Math.max(0.1, zoomK);
    const lpScale = Math.max(0.84, Math.min(4.5, zoomK));
    const lpWLimit = Math.max(460, Math.round((w - 28) / lpScale));
    const cw = Math.min(lpWLimit, Math.max(520, Math.min(620, Math.round(baseRawW * 1.04))));
    const ch = Math.max(114, Math.min(176, Math.round(baseRawH * 1.2)));
    const cxRaw = (pC.x * 0.5 + 0.5) * w;
    let cyRaw = (-pC.y * 0.5 + 0.5) * h;
    const ov = document.getElementById('t7-code-overlay');
    const ovR = (ov && getComputedStyle(ov).display !== 'none') ? ov.getBoundingClientRect() : null;
    if (ovR && t7Host) {
      const stR = t7Host.getBoundingClientRect();
      const ovTopRel = ovR.top - stR.top;
      const hh = ch * lpScale * 0.5;
      const untampered = !t7UserCameraDirty && (!t7ParamsGroup || (Math.abs(t7ParamsGroup.position.x) < 0.05 && Math.abs(t7ParamsGroup.position.y) < 0.05));
      if (untampered && ovTopRel - hh - 8 > cyRaw) cyRaw = ovTopRel - hh - 8;
      if (cyRaw + hh > ovTopRel - 6) cyRaw = Math.max(hh + 46, ovTopRel - hh - 6);
    }

    const mX = Math.max(380, cw * lpScale * 0.55 + 40);
    const mY = Math.max(160, ch * lpScale * 0.55 + 40);
    if (cxRaw < -mX || cxRaw > w + mX || cyRaw < -mY || cyRaw > h + mY) {
      pc.style.display = 'none';
      return;
    }

    pc.style.display = 'flex';
    pc.style.left = Math.round(cxRaw) + 'px';
    pc.style.top = Math.round(cyRaw) + 'px';
    pc.style.width = cw + 'px';
    pc.style.height = ch + 'px';
    pc.style.transformOrigin = 'center center';
    pc.style.transform = `translate(-50%, -50%) scale(${lpScale.toFixed(4)})`;
  }

  function projectT7GenPoolCard() {
    const el = document.getElementById('t7-genpool-card');
    if (!el || !t7GenPoolAnchor || !t7GenPoolAnchor.bmpFrontMesh || !t7Camera) {
      if (el) el.style.display = 'none';
      return;
    }
    const st = document.getElementById('tab7-stage');
    if (!st || st.style.display === 'none') { el.style.display = 'none'; return; }
    const w = t7Host.clientWidth, h = t7Host.clientHeight;
    const m = t7GenPoolAnchor.bmpFrontMesh;
    m.updateMatrixWorld(true);
    const wp = new THREE.Vector3();
    m.getWorldPosition(wp);
    const zoomK = getT7CardZoomScale(wp);
    const halfW = (t7GenPoolAnchor.bmpW || 12.6) * 0.5 * (t7GenPoolAnchor.group ? t7GenPoolAnchor.group.scale.x : 1.0);
    const halfH = (t7GenPoolAnchor.bmpH || 7.4) * 0.5 * (t7GenPoolAnchor.group ? t7GenPoolAnchor.group.scale.y : 1.0);
    const zFront = wp.z + (t7GenPoolAnchor.bmpD || 0.28) * 0.5 + 0.05;
    const pLT = new THREE.Vector3(wp.x - halfW, wp.y + halfH, zFront).project(t7Camera);
    const pRB = new THREE.Vector3(wp.x + halfW, wp.y - halfH, zFront).project(t7Camera);
    const pC = new THREE.Vector3(wp.x, wp.y, zFront).project(t7Camera);
    if (pC.z > 1) { el.style.display = 'none'; return; }

    const rawW = Math.abs((pRB.x - pLT.x) * 0.5 * w);
    const rawH = Math.abs((pLT.y - pRB.y) * 0.5 * h);
    const baseRawW = rawW / Math.max(0.1, zoomK);
    const baseRawH = rawH / Math.max(0.1, zoomK);
    const cxRaw = (pC.x * 0.5 + 0.5) * w;
    const cyRaw = (-pC.y * 0.5 + 0.5) * h;

    const is3P = !!(t7GenPoolAnchor && t7GenPoolAnchor.nPools >= 3);
    const isMP = !!(t7GenPoolAnchor && t7GenPoolAnchor.isMultiPool && (t7GenPoolAnchor.nPools || 1) >= 2);
    const isMC = !!(t7GenPoolAnchor && t7GenPoolAnchor.isMultiChunk);
    const nCh = (t7GenPoolAnchor && t7GenPoolAnchor.nChunks) || 1;
    const isExp = t7ExpandedDeps.length > 0;
    const mpMinW = is3P ? 372 : (isExp ? 382 : 392);
    const mcMinW = isExp ? (nCh >= 3 ? 386 : 356) : (nCh >= 3 ? 388 : 372);
    const cw = isMP
      ? Math.max(mpMinW, Math.min(is3P ? 386 : (isExp ? 404 : 420), Math.round(baseRawW * (isExp ? 1.04 : 1.08))))
      : (isMC
        ? Math.max(mcMinW, Math.min(isExp ? 398 : 416, Math.round(baseRawW * (isExp ? 1.03 : 1.06))))
        : Math.max(384, Math.min(402, Math.round(baseRawW * 1.05))));
    const mpMinH = is3P ? 214 : ((t7ExpandedDeps.length >= 2) ? 188 : (isExp ? 212 : 220));
    const ch = is3P
      ? Math.max(mpMinH, Math.min(220, Math.round(baseRawH * 1.02)))
      : (isMP
        ? Math.max(mpMinH, Math.min(isExp ? 222 : 234, Math.round(baseRawH * 1.04)))
        : (isMC
          ? Math.max(isExp ? 174 : 184, Math.min(194, Math.round(baseRawH * 1.03)))
          : Math.max(160, Math.min(172, Math.round(baseRawH * 1.02)))));

    const mX = Math.max(240, cw * zoomK * 0.55 + 40);
    const mY = Math.max(180, ch * zoomK * 0.55 + 40);
    if (cxRaw < -mX || cxRaw > w + mX || cyRaw < -mY || cyRaw > h + mY) {
      el.style.display = 'none';
      return;
    }

    el.style.display = 'flex';
    el.style.left = Math.round(cxRaw) + 'px';
    el.style.top = Math.round(cyRaw) + 'px';
    el.style.width = cw + 'px';
    el.style.height = ch + 'px';
    el.style.transformOrigin = 'center center';
    el.style.transform = `translate(-50%, -50%) scale(${zoomK.toFixed(4)})`;
  }

  function projectT7StructCards() {
    if (!t7StructTowers.length || !t7Camera || !t7Host) return;
    const w = t7Host.clientWidth, h = t7Host.clientHeight;
    const wp = new THREE.Vector3(), pTop = new THREE.Vector3(), pBot = new THREE.Vector3();
    const listTwSample = t7StructTowers.find(t => t.isListNode);
    const hasExpList = !!listTwSample;
    const listLm = listTwSample ? getT7ListLayoutMetrics(listTwSample.listDispCount || 1) : null;
    for (const tw of t7StructTowers) {
      if (!tw.tG || !tw.cardEl) continue;
      tw.tG.updateMatrixWorld(true);
      tw.tG.getWorldPosition(wp);
      const pvC = wp.clone().project(t7Camera);
      if (pvC.z > 1) { tw.cardEl.style.display = 'none'; continue; }
      const zoomK = getT7CardZoomScale(wp);
      tw.lastZoomK = zoomK;
      pTop.set(wp.x, wp.y + tw.towerH * 0.48, wp.z).project(t7Camera);
      pBot.set(wp.x, wp.y - tw.towerH * 0.48, wp.z).project(t7Camera);
      const cxRaw = (pvC.x * 0.5 + 0.5) * w + (tw.userDx || 0);
      const cyRaw = (-pvC.y * 0.5 + 0.5) * h + (tw.userDy || 0);
      const is3pStage = !!(t7GenPoolAnchor && t7GenPoolAnchor.nPools >= 3);
      let cw = tw.userW || (is3pStage ? 190 : Math.max(204, Math.min(212, Math.round(w * 0.130))));
      let ch = tw.userH || 216;
      if (hasExpList && listLm) {
        cw = tw.userW || listLm.cw;
        if (tw.isListNode) {
          ch = tw.userH || (tw.isEllipsis ? 196 : 210);
        } else if (t7ExpandedDeps.length >= 2) {
          ch = tw.userH || (tw.colIdx === 0 ? 238 : 150);
        } else {
          ch = tw.userH || Math.max(166, Math.min(240, 76 + (tw.fieldCount || 4) * 32));
        }
      } else {
        const compactGpStack = !!(t7ExpandedDeps.length > 0 && t7GenPoolAnchor);
        const stackCardH = (compactGpStack && t7ExpandedDeps.length >= 2) ? (tw.colIdx === 0 ? 258 : 144) : 0;
        const multiVertical = t7StructTowers.filter(t => !t.isListNode).length >= 2 && !t7ExpandedDeps.length;
        const needH = compactGpStack
          ? (t7ExpandedDeps.length >= 2 ? stackCardH : 216)
          : Math.min(multiVertical ? 214 : 336, 84 + (tw.fieldCount || 4) * 37);
        ch = tw.userH || (stackCardH || Math.max(168, needH));
      }
      tw.cardEl.classList.toggle('is-compact-list', cw <= 184);
      const mX = Math.max(260, cw * zoomK * 0.55 + 40);
      const mY = Math.max(240, ch * zoomK * 0.55 + 40);
      if (cxRaw < -mX || cxRaw > w + mX || cyRaw < -mY || cyRaw > h + mY) {
        tw.cardEl.style.display = 'none';
        continue;
      }
      tw.cardEl.style.display = 'flex';
      tw.cardEl.style.left = Math.round(cxRaw) + 'px';
      tw.cardEl.style.top = Math.round(cyRaw) + 'px';
      tw.cardEl.style.width = cw + 'px';
      tw.cardEl.style.height = ch + 'px';
      tw.cardEl.style.transformOrigin = 'center center';
      tw.cardEl.style.transform = `translate(-50%, -50%) scale(${zoomK.toFixed(4)})`;
    }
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
      t7Scene.fog = new THREE.FogExp2(0x050a14, 0.0005);
      t7Camera = new THREE.PerspectiveCamera(42, Math.max(1, t7Host.clientWidth) / Math.max(1, t7Host.clientHeight), 0.1, 1500);
      t7Camera.position.set(-9.8, -2.5, 108.0);
      t7Renderer = new THREE.WebGLRenderer({ antialias: true });
      t7Renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      t7Renderer.setSize(Math.max(1, t7Host.clientWidth), Math.max(1, t7Host.clientHeight));
      t7Host.appendChild(t7Renderer.domElement);

      t7Controls = new THREE.OrbitControls(t7Camera, t7Renderer.domElement);
      t7Controls.minDistance = 8;
      t7Controls.maxDistance = 900;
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
      // Forward mouse-wheel zoom cleanly from non-scrolling floating cards (like #t7-genpool-card) onto 3D OrbitControls
      const fwdWheel = el => {
        if (!el || !t7Renderer) return;
        el.addEventListener('wheel', ev => {
          const scBody = ev.target.closest('.t4-sc-fields, .t4-sh-body');
          if (scBody && scBody.scrollHeight > scBody.clientHeight + 2) return;
          ev.preventDefault();
          const clone = new WheelEvent('wheel', {
            deltaX: ev.deltaX, deltaY: ev.deltaY, deltaZ: ev.deltaZ, deltaMode: ev.deltaMode,
            clientX: ev.clientX, clientY: ev.clientY, ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey,
            altKey: ev.altKey, metaKey: ev.metaKey, bubbles: false, cancelable: true
          });
          t7Renderer.domElement.dispatchEvent(clone);
        }, { passive: false });
      };
      fwdWheel(document.getElementById('t7-genpool-card'));
      fwdWheel(document.getElementById('t7-shell-card'));
      fwdWheel(document.getElementById('t7-live-params-card'));
      fwdWheel(document.getElementById('t7-struct-layer'));
      fwdWheel(t7Layer);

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
    const t7Dist = t7Camera.position.distanceTo(t7Controls.target);
    const refZ = Math.max(80.0, t7RefCamZ || 108.0);
    const baseFit = Math.max(0.68, Math.min(1.0, 120.0 / Math.max(80.0, refZ)));
    const zoomRatio = refZ / Math.max(18.0, t7Dist);
    const t7Zoom = zoomRatio <= 1.03 ? baseFit : Math.min(2.25, baseFit * Math.pow(zoomRatio, 0.78));
    t7Layer.style.setProperty('--lbl-zoom', t7Zoom.toFixed(3));
    for (let i = t7Beams.length - 1; i >= 0; i--) {
      const b = t7Beams[i];
      b.t += 0.02 * b.speed;
      if (b.t >= 1) { t7Scene.remove(b.sphere); t7Beams.splice(i, 1); }
      else b.curve.getPointAt(b.t, b.sphere.position);
    }
    const w = t7Host.clientWidth, h = t7Host.clientHeight;
    const isCanvasPanned = !!(t7ListRails.length > 0 || t7UserCameraDirty);
    const vpClip = isCanvasPanned ? t7Host.getBoundingClientRect() : null;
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
      const sx = (pv.x * 0.5 + 0.5) * w + l.dx;
      const sy = (-pv.y * 0.5 + 0.5) * h + l.dy;
      if (sx < -6 || sx > w + 6 || sy < -6 || sy > h + 6) {
        l.el.style.display = 'none';
        if (l.lineEl) l.lineEl.style.display = 'none';
        if (l.dotEl) l.dotEl.style.display = 'none';
        continue;
      }
      l.el.style.display = 'block';
      l.el.style.left = sx + 'px';
      l.el.style.top = sy + 'px';
      if (isCanvasPanned && vpClip && (sx < 165 || sx > w - 165)) {
        const lr = l.el.getBoundingClientRect();
        if (lr.left < vpClip.left + 1 || lr.right > vpClip.right - 1 || lr.top < vpClip.top + 1 || lr.bottom > vpClip.bottom - 1) {
          l.el.style.display = 'none';
          if (l.lineEl) l.lineEl.style.display = 'none';
          if (l.dotEl) l.dotEl.style.display = 'none';
          continue;
        }
      }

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
    projectT7GenPoolCard();
    projectT7StructCards();
    if (typeof resolveT7PipeBadgeOverlaps === 'function') resolveT7PipeBadgeOverlaps();
    t7Renderer.render(t7Scene, t7Camera);
  };

  function resolveT7PipeBadgeOverlaps() {
    if (!t7Host) return;
    const hostRect = t7Host.getBoundingClientRect();
    const banEl = document.getElementById('t7-seq-banner');
    const banR = banEl ? banEl.getBoundingClientRect() : null;
    const minL = hostRect.left + 8, maxR = hostRect.right - 8;
    const minT = Math.max(hostRect.top + 8, (banR ? banR.bottom + 4 : hostRect.top + 116));
    const maxB = hostRect.bottom - 8;
    const obs = [];
    for (let i = 0; i < t7Labels.length; i++) {
      const r = t7Labels[i];
      if (!r || !r.el || r.el.style.display === 'none' || r.el.classList.contains('t7-pipe-badge')) continue;
      const b = r.el.getBoundingClientRect();
      if (b.width > 2 && b.height > 2) obs.push(b);
    }
    document.querySelectorAll('#tab7-stage .t7-struct-card, #t7-shell-card, #t7-live-params-card, #t7-genpool-card, #t7-code-overlay, #t7-seq-banner').forEach(el => {
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden') return;
      const b = el.getBoundingClientRect();
      if (b.width > 4 && b.height > 4) obs.push(b);
    });
    const dxs = [0, -45, 45, -90, 90, -140, 140];
    const dys = [0, -18, 18, -38, 38, -60, 60, -86, 86, -116, 116, -148, 148];
    const cands = [];
    for (let yi = 0; yi < dys.length; yi++) {
      for (let xi = 0; xi < dxs.length; xi++) {
        cands.push([dxs[xi], dys[yi]]);
      }
    }
    cands.sort((a, b) => (a[0] * a[0] + a[1] * a[1]) - (b[0] * b[0] + b[1] * b[1]));
    for (let i = 0; i < t7Labels.length; i++) {
      const l = t7Labels[i];
      if (!l || !l.el || l.el.style.display === 'none' || !l.el.classList.contains('t7-pipe-badge') || l.dx || l.dy) continue;
      const br = l.el.getBoundingClientRect();
      if (br.width < 2 || br.height < 2) continue;
      const sx0 = parseFloat(l.el.style.left) || 0;
      const sy0 = parseFloat(l.el.style.top) || 0;
      let best = [0, 0], bestScore = Infinity;
      for (let ci = 0; ci < cands.length; ci++) {
        const ox = cands[ci][0], oy = cands[ci][1];
        const lft = br.left + ox, rgt = br.right + ox, top = br.top + oy, bot = br.bottom + oy;
        let score = 0;
        if (lft < minL) score += (minL - lft) * 300;
        if (rgt > maxR) score += (rgt - maxR) * 300;
        if (top < minT) score += (minT - top) * 300;
        if (bot > maxB) score += (bot - maxB) * 300;
        for (let oi = 0; oi < obs.length; oi++) {
          const ob = obs[oi];
          const ix = Math.min(rgt + 2, ob.right) - Math.max(lft - 2, ob.left);
          const iy = Math.min(bot + 2, ob.bottom) - Math.max(top - 2, ob.top);
          if (ix > 0 && iy > 0) score += (ix * iy) + 80;
        }
        if (score === 0) { best = cands[ci]; bestScore = 0; break; }
        if (score < bestScore) { bestScore = score; best = cands[ci]; }
      }
      if (best[0] !== 0 || best[1] !== 0) {
        l.el.style.left = (sx0 + best[0]) + 'px';
        l.el.style.top = (sy0 + best[1]) + 'px';
      }
      obs.push({ left: br.left + best[0], right: br.right + best[0], top: br.top + best[1], bottom: br.bottom + best[1] });
    }
  }

  window._t7SelectFile = selectFile;
  window._t7SelectOutlineItem = selectOutlineItem;
  window._t7ZoomCameraFactor = (factor, focusX, focusY) => {
    if (!t7Camera || !t7Controls) return null;
    const f = Math.max(0.12, Math.min(4.5, factor || 1));
    t7UserCameraDirty = true;
    const tgt = t7Controls.target;
    const tx = focusX !== undefined ? focusX : tgt.x;
    const ty = focusY !== undefined ? focusY : tgt.y;
    const prevDamp = t7Controls.enableDamping;
    t7Controls.enableDamping = false;
    t7Controls.target.set(tx, ty, 0.0);
    t7Camera.position.set(tx, ty, Math.max(12, (t7RefCamZ || 108) / f));
    t7Controls.update();
    t7Controls.enableDamping = prevDamp;
    projectT7ShellCard();
    projectT7ParamsCard();
    projectT7GenPoolCard();
    projectT7StructCards();
    if (typeof resolveT7PipeBadgeOverlaps === 'function') resolveT7PipeBadgeOverlaps();
    return { camZ: t7Camera.position.z, refCamZ: t7RefCamZ };
  };
  window._t7GetZoomMetrics = () => {
    const out = { refCamZ: t7RefCamZ, curCamZ: t7Camera ? t7Camera.position.z : null };
    const w = t7Host ? t7Host.clientWidth : 0;
    const meshProjWidth = (mesh, worldW) => {
      if (!mesh || !t7Camera || !w) return null;
      mesh.updateMatrixWorld(true);
      const wp = new THREE.Vector3();
      mesh.getWorldPosition(wp);
      const pL = new THREE.Vector3(wp.x - worldW * 0.5, wp.y, wp.z).project(t7Camera);
      const pR = new THREE.Vector3(wp.x + worldW * 0.5, wp.y, wp.z).project(t7Camera);
      return Math.abs((pR.x - pL.x) * 0.5 * w);
    };
    const rectW = sel => {
      const el = document.querySelector(sel);
      if (!el || getComputedStyle(el).display === 'none') return null;
      return Math.round(el.getBoundingClientRect().width);
    };
    out.gpMeshW = (t7GenPoolAnchor && t7GenPoolAnchor.bmpFrontMesh) ? meshProjWidth(t7GenPoolAnchor.bmpFrontMesh, t7GenPoolAnchor.bmpW || 32) : null;
    out.gpCardW = rectW('#t7-genpool-card');
    out.shMeshW = t7ShellMesh ? meshProjWidth(t7ShellMesh, T7_SHELL_W) : null;
    out.shCardW = rectW('#t7-shell-card');
    out.lpMeshW = t7ParamsMesh ? meshProjWidth(t7ParamsMesh, T7_PARAMS_W) : null;
    out.lpCardW = rectW('#t7-live-params-card');
    out.stMeshW = (t7StructTowers[0] && t7StructTowers[0].tG) ? meshProjWidth(t7StructTowers[0].tG, t7StructTowers[0].towerW || 4) : null;
    out.stCardW = rectW('#t7-struct-layer .t7-struct-card');
    out.scales = {
      gp: t7GenPoolAnchor && t7GenPoolAnchor.bmpFrontMesh ? getT7CardZoomScale(t7GenPoolAnchor.bmpFrontMesh.getWorldPosition(new THREE.Vector3())) : null,
      sh: t7ShellMesh ? getT7CardZoomScale(t7ShellMesh.getWorldPosition(new THREE.Vector3())) : null,
      lp: t7ParamsMesh ? getT7CardZoomScale(t7ParamsMesh.getWorldPosition(new THREE.Vector3())) : null,
      st: (t7StructTowers[0] && t7StructTowers[0].tG) ? t7StructTowers[0].lastZoomK : null,
    };
    return out;
  };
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
      if (cr && cr.left < r.right - 2 && cr.right > r.left + 2 && cr.top < r.bottom - 2 && cr.bottom > r.top + 2) codeOverlaps.push(r.id);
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
    const visStructCards = t7StructLayer
      ? Array.from(t7StructLayer.querySelectorAll('.t7-struct-card'))
        .filter(c => getComputedStyle(c).display !== 'none')
        .map(c => ({ id: c.dataset.structId + '@' + c.dataset.colIdx, isList: c.dataset.listNode === '1', isEl: c.dataset.ellipsis === '1', r: c.getBoundingClientRect() }))
      : [];
    const gpEl = document.getElementById('t7-genpool-card');
    const gpR = (gpEl && getComputedStyle(gpEl).display !== 'none') ? gpEl.getBoundingClientRect() : null;
    const rectHit = (a, b, pad) => a && b && a.left < b.right - pad && a.right > b.left + pad && a.top < b.bottom - pad && a.bottom > b.top + pad;
    const structCardOverlaps = [];
    for (let i = 0; i < visStructCards.length; i++) {
      for (let j = i + 1; j < visStructCards.length; j++) {
        if (rectHit(visStructCards[i].r, visStructCards[j].r, 1)) structCardOverlaps.push([visStructCards[i].id, visStructCards[j].id]);
      }
      if (rectHit(visStructCards[i].r, cr, 1)) structCardOverlaps.push([visStructCards[i].id, 'code-overlay']);
      if (rectHit(visStructCards[i].r, sr, 1)) structCardOverlaps.push([visStructCards[i].id, 'shell-card']);
      if (rectHit(visStructCards[i].r, pr, 1)) structCardOverlaps.push([visStructCards[i].id, 'params-card']);
      if (rectHit(visStructCards[i].r, gpR, 1)) structCardOverlaps.push([visStructCards[i].id, 'genpool-card']);
      if (visStructCards[i].r.top < banBot - 1) structCardOverlaps.push([visStructCards[i].id, 'banner-top']);
    }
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
      genPoolCardVisible: !!gpR,
      genPoolPxCount: document.querySelectorAll('#t7-genpool-card .t7-gp-px').length,
      structCardCount: t7StructLayer ? t7StructLayer.querySelectorAll('.t7-struct-card').length : 0,
      structIds: t7StructLayer ? Array.from(t7StructLayer.querySelectorAll('.t7-struct-card')).map(c => c.dataset.structId) : [],
      expandedStructDeps: t7ExpandedDeps.map(d => ({ parentColIdx: d.parentColIdx, fieldName: d.fieldName, childStructId: d.depSpec && d.depSpec.structId })),
      listRailCount: t7ListRails.length,
      listRailSlotCount: t7ListRails.reduce((s, r) => s + ((r && r.slots) ? r.slots.length : 0), 0),
      listNodeCardCount: visStructCards.filter(v => v.isList).length,
      ellipsisCardCount: visStructCards.filter(v => v.isEl).length,
      structCardOverlaps,
      listCardsOutOfVp: visStructCards.filter(v => v.isList && (v.r.left < vp.left - 1 || v.r.right > vp.right + 1)).map(v => v.id),
      runtimeDepRowCount: t7StructLayer ? t7StructLayer.querySelectorAll('.t4-sf-row.has-runtime-dep').length : 0,
      pipeCount: t7PipeSpecs.length,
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
  window._t7SetRuntimeDepTestList = (parentColIdx, fieldName, listNodes) => {
    const ch = getCurChain();
    const beat = ch && ch.beats && ch.beats[curBeatIdx];
    const structs = beat && beat.modelState && beat.modelState.structs;
    const parent = structs && structs[parentColIdx || 0];
    if (!parent || !parent.runtimeDeps || !parent.runtimeDeps[fieldName]) return null;
    const dep = parent.runtimeDeps[fieldName];
    dep.isListHead = true;
    dep.listNodes = listNodes;
    if (parent.overrides && fieldName === 'chunks' && Array.isArray(listNodes) && listNodes.length > 5) {
      parent.overrides.chunks = `★ 共 ${listNodes.length} 块入链: #${listNodes.length - 1} ⇄ #${listNodes.length - 2} ⇄ … ⇄ #0`;
    }
    t7ExpandedDeps = t7ExpandedDeps.filter(d => d.parentColIdx < (parentColIdx || 0));
    t7ExpandedDeps.push({ parentColIdx: parentColIdx || 0, fieldName, depSpec: dep });
    t7UserCameraDirty = false;
    rerenderActiveBeatKeepCamera();
    return window._auditTab7Layout();
  };
})();
