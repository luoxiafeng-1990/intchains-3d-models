// =====================================================================
// TAB 7: FileFunctionWorkbench3D (Model M13 - v34 Full-Scale 4-Zone Parity)
// Spatial Architecture (1:1 Parity with Tab 1 / Tab 2 / Tab 4):
//   Zone 1 (Far Left,  x = -24.4): ChronoCallTree3D (Time-ordered call tree + arcs)
//   Zone 2 (Center-L,  x =  -5.1): Full 1.0x VfsTripleMatrix3D (13.4x14.0)
//                                  + Full 1.0x AnonInodes / LinkedList1D / Devtmpfs
//   Zone 3 (Center-R,  x =  +5.7): Full 1.0x CdevMapProbesRack3D (5.0x14.0)
//                                  + Full 1.0x gckDEVICE_DispatchRack3D / PmPowerStateRack3D
//   Zone 4 (Far Right, x = +17.5): Full-Size LiveKernelStateShell3D (12.6x24.4)
//                                  w/ Prev-Beat Diff + Explicit [+ / ~ / -] Glow
// =====================================================================
(function () {
  const FILES = window.TAB7_WORKBENCH_FILES || [];
  const FUNCS = window.TAB7_FUNC_SOURCES || {};
  const STRUCT_DB = window.PROJECT_STRUCT_DB || {};
  const PREFABS = window.CodeExplainer3DPrefabs || {};
  const bridge = window.UNIFY9200_3D_BRIDGE || window.CODE_EXPLAINER_3D_BRIDGE || {};
  const escHtml = bridge.escHtml || (s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  function fieldDeclHtml(f) {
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

  // Dynamic Collision-Free Horizontal Stage Architecture (Code-Graph Verified):
  let T7_UTREE_X = -70.5;
  let T7_SOLIST_CX = -63.0;
  const T7_SOLIST_CY = 0.2;
  let T7_KTRIG_X = -70.5;
  let T7_TREE_X = -34.0;
  let T7_VFS_CX = -5.1;
  let T7_ARRAY_X = 4.5;
  let T7_MAP_X = 9.5;
  let T7_STRUCT_X = 25.0;
  let T7_SHELL_X = 44.0, T7_SHELL_Y = 0.4;
  const T7_SHELL_W = 13.6, T7_SHELL_H = 24.4, T7_SHELL_D = 0.66;
  let T7_PARAMS_CX = -8.0, T7_PARAMS_CY = -24.5, T7_PARAMS_W = 54.0;
  const T7_PARAMS_H = 5.4, T7_PARAMS_D = 0.56;
  let t7IsWideStage = false;
  let t7RefCamZ = 118.0;
  let t7ComputedSpan = null;
  let t7MiddleLanes = {};
  let t7MountedBays = [];
  let t7StructTowers = [];
  let t7ExpandedDeps = [];
  let t7ListRails = [];
  let t7LastBeatSig = '';
  const t7ExpCollapsed = new Set();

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
  let curChainId = (FILES[0] && FILES[0].chains && FILES[0].chains.ch_boot_m199)
    ? 'ch_boot_m199'
    : (FILES[0] && FILES[0].outline[0] ? FILES[0].outline[0].chainId : null);
  let curBeatIdx = 0;
  let curSelectedFn = null;
  let curSelectedFnKey = null;
  let curDynamicChain = null;
  let t7PlayTimer = null;
  let t7TemporalInfo = null;
  let t7ClickTimer = null;
  let t7CodeDismissed = false;
  let t7CodeExpanded = false;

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
    if (curDynamicChain && curDynamicChain.fileId === curFileId && curDynamicChain.funcKey === curSelectedFnKey) {
      return curDynamicChain;
    }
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
        ? ' { ' + ms.slice(0, 4).map(m => `${m[0]} = ${m[2]}`).join('; ') + (ms.length > 4 ? '; ...' : '') + ' }'
        : (p.note ? ` (${p.note})` : '');
      out[`入参 ${p.name}`] = `${p.type} = ${p.val}${mSummary}`;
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

  function fwdT7Wheel(ev) {
    if (!t7Renderer || !t7Renderer.domElement) return;
    const scEl = ev.target && ev.target.closest ? ev.target.closest('.t4-sc-fields, .t4-sh-body, .tl-code-lines') : null;
    if (scEl && scEl.scrollHeight > scEl.clientHeight + 2) return;
    ev.preventDefault();
    ev.stopPropagation();
    t7Renderer.domElement.dispatchEvent(new WheelEvent('wheel', ev));
  }

  function addLabel(mesh, text, cls, meta, opts) {
    const o = opts || {};
    const el = document.createElement('div');
    el.className = 'label-3d ' + (cls || '');
    el.textContent = text;
    if (o.nodeId) el.dataset.nodeId = o.nodeId;
    el.style.pointerEvents = 'auto';
    el.style.cursor = 'grab';
    el.addEventListener('wheel', fwdT7Wheel, { passive: false });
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
    t7MountedBays = [];
    t7StructTowers = [];
    t7ListRails = [];
    t7ShellMesh = null;
    t7ParamsMesh = null;
    t7Layer.innerHTML = '';
    if (t7StructLayer) t7StructLayer.innerHTML = '';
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
        max-width: clamp(118px, calc(126px * var(--lbl-zoom, 1)), 176px) !important;
        overflow: hidden;
        text-overflow: ellipsis;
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
    `;
    document.head.appendChild(st);
  }

  function isBeatLookupFlow(beat) {
    const st = (beat && beat.modelState) || {};
    if (st.vfs && st.vfs.stage === 'fops_swapped') return true;
    const lbl = String((beat && beat.label) || '');
    return /\b(open|chrdev_open|lookup|ioctl|alloc|mmap|commit|wait|irq|pm)\b/i.test(lbl);
  }

  function getCausalOrderForBeat(beat) {
    return isBeatLookupFlow(beat)
      ? ['vfs', 'chrdevs', 'cdev_map', 'dispatch', 'array_table', 'plat_dt', 'mmu_pt', 'cmd_ring', 'vx_pipeline', 'pm_state', 'devtmpfs_tree', 'anon', 'list']
      : ['chrdevs', 'plat_dt', 'cdev_map', 'dispatch', 'devtmpfs_tree', 'vfs', 'mmu_pt', 'cmd_ring', 'vx_pipeline', 'pm_state', 'array_table', 'anon', 'list'];
  }

  function beatHasShellDiff(chain, bi) {
    const beats = (chain && chain.beats) || [];
    const beat = beats[bi];
    if (!beat) return false;
    if (beat.focusBay === 'procfs' || beat.focusBay === 'procfs_sys' || beat.focusBay === 'shell') return true;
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

  function computeBeatTemporalOrder(chain, beatIdx) {
    const beats = (chain && chain.beats) || [];
    const bayFirstBeat = {};
    const bayOrd = {};
    const curOrdMap = {};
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
        dispatch: mList.includes('dispatch') || (!dyn && !!st.dispatch),
        array_table: mList.includes('array_table') || (!dyn && !!st.arrayTable),
        plat_dt: mList.includes('plat_dt') || (!dyn && !!st.plat_dt),
        mmu_pt: mList.includes('mmu_pt') || (!dyn && !!st.mmu_pt),
        cmd_ring: mList.includes('cmd_ring') || (!dyn && !!st.cmd_ring),
        vx_pipeline: mList.includes('vx_pipeline') || (!dyn && !!st.vx_pipeline),
        pm_state: mList.includes('pm_state') || (!dyn && !!st.pm),
        procfs_sys: false,
        devtmpfs_tree: mList.includes('devtmpfs_tree') || (!dyn && !!st.wood),
        anon: mList.includes('anon') || (!dyn && !!st.anon),
        list: mList.includes('list') || (!dyn && !!st.list)
      };
      let curSeq = 0;
      getCausalOrderForBeat(b).forEach(k => {
        if (!present[k]) return;
        regBay(k, bi);
        if (bi === maxBi) {
          curSeq += 1;
          curOrdMap[k] = curSeq;
          if (isBeatLookupFlow(b) && k === 'cdev_map' && present.vfs && st.vfs && st.vfs.stage === 'fops_swapped') {
            curSeq += 1;
          }
        }
      });
      const bStructs = Array.isArray(st.structs) ? st.structs : [];
      bStructs.forEach((sp, si) => {
        if (sp && sp.structId) {
          const sk = 'struct:' + sp.structId;
          regBay(sk, bi);
          if (bi === maxBi && si === 0) {
            curSeq += 1;
            curOrdMap[sk] = curSeq;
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
    if ((curOrd === undefined && globOrd === undefined) || fb === undefined) return;
    const isNew = (fb === info.beatIdx);
    const total = info.totalBeats || 1;
    const ordTxt = curOrd !== undefined ? `⏱${toCircNum(curOrd)}` : `⏱基线`;
    const stateTxt = isNew
      ? `新${fb + 1}/${total}★`
      : (curOrd !== undefined ? `承前@${fb + 1}/${total}` : `首见${fb + 1}/${total}`);
    const tagTxt = (rec.nodeId === 't7_vfs_static_hdr')
      ? `${ordTxt}·${fb + 1}/${total}${isNew ? '★' : ''}`
      : `${ordTxt} · ${stateTxt}`;
    const rawTxt = rec.el.textContent || '';
    rec.el.textContent = '';
    const sp = document.createElement('span');
    sp.className = 't7-bay-ord' + (isNew ? ' is-new' : '');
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
      if (!rec) continue;
      const isHdrEl = rec.el && rec.el.classList && (rec.el.classList.contains('t4-layer-tag') || (rec.nodeId && (rec.nodeId === 't7_vfs_static_hdr' || rec.nodeId.endsWith('_hdr') || rec.nodeId.endsWith('rackhdr'))));
      if (isHdrEl) {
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
    const dx = wp2.x - wp1.x;
    const dy = wp2.y - wp1.y;
    const zBow = (sp.zBow !== undefined && sp.zBow < 0) ? Math.min(-1.85, sp.zBow) : -2.25;
    const bz = Math.min(wp1.z, wp2.z) + zBow;
    const pts = [wp1.clone(), new THREE.Vector3(wp1.x, wp1.y, bz)];
    if (Math.abs(dx) > 14) {
      const hasTwoRow = !!(t7ComputedSpan && t7ComputedSpan.hasTwoRowMid);
      let spineY = hasTwoRow ? 0.0 : -8.8;
      if (wp2.y < -15.0 || wp1.y < -15.0) {
        spineY = Math.min(wp1.y, wp2.y) - 3.6;
      } else if (wp1.y > 10.0 && wp2.y > 10.0) {
        spineY = Math.max(wp1.y, wp2.y) + 4.8;
      }
      pts.push(new THREE.Vector3(wp1.x, spineY, bz - 0.55));
      pts.push(new THREE.Vector3(wp2.x, spineY, bz - 0.55));
    } else if (Math.hypot(dx, dy) > 6.5) {
      pts.push(new THREE.Vector3((wp1.x + wp2.x) * 0.5, (wp1.y + wp2.y) * 0.5, bz - 0.45));
    }
    pts.push(new THREE.Vector3(wp2.x, wp2.y, bz), wp2.clone());
    const curve = new THREE.CatmullRomCurve3(pts);
    const r = sp.radius || 0.055;
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, pts.length > 4 ? 32 : 22, r, 8, false),
      new THREE.MeshStandardMaterial({
        color: sp.colHex, emissive: sp.colHex,
        emissiveIntensity: sp.role === 'param' ? 0.34 : 0.60,
        transparent: true, opacity: sp.role === 'param' ? 0.66 : 0.92
      })
    );
    tube.userData.midZ = bz;
    t7PipeGroup.add(tube);

    const arrowT = sp.arrowT !== undefined ? sp.arrowT : 0.84;
    const arrowPos = curve.getPointAt(arrowT);
    const arrowDir = curve.getTangentAt(arrowT).normalize();
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(r * 3.1, r * 7.6, 12),
      new THREE.MeshStandardMaterial({ color: sp.colHex, emissive: sp.colHex, emissiveIntensity: 0.78 })
    );
    cone.position.copy(arrowPos);
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), arrowDir);
    t7PipeGroup.add(cone);

    if (sp.badgeText) {
      if (!sp._initWp1) {
        sp._initWp1 = wp1.clone();
        sp._initWp2 = wp2.clone();
      }
      let midPt;
      if (sp.fixedMidPos) {
        const mdx = 0.5 * ((wp1.x - sp._initWp1.x) + (wp2.x - sp._initWp2.x));
        const mdy = 0.5 * ((wp1.y - sp._initWp1.y) + (wp2.y - sp._initWp2.y));
        midPt = new THREE.Vector3(sp.fixedMidPos.x + mdx, sp.fixedMidPos.y + mdy, 0.25);
      } else {
        midPt = curve.getPointAt(sp.midT !== undefined ? sp.midT : 0.5);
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
    const callers = (srcRec && Array.isArray(srcRec.callers) && srcRec.callers.length)
      ? srcRec.callers.join(' · ')
      : ((chain && chain.origin && chain.origin.kind !== 'standalone' && chain.origin.summary)
        ? chain.origin.summary
        : '∅ 无上层调用方 (0 AST callers)');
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
    const parts = String(filePath || '').split('/').filter(Boolean);
    for (let d = 1; d < parts.length; d++) {
      t7ExpCollapsed.delete(parts.slice(0, d).join('/'));
    }
  }

  function buildDynamicFuncChain(fileObj, srcRec) {
    if (!fileObj || !srcRec) return null;
    const rt = srcRec.runtime || {};
    const ops = Array.isArray(rt.ops) ? rt.ops : [];
    const structs = Array.isArray(rt.structs) ? rt.structs.filter(s => s && STRUCT_DB[s.structId]) : [];
    const fk = `${fileObj.id}:${srcRec.fn}`;
    const baseMounts = [];
    const mountNames = [];
    if (rt.hasVfs) { baseMounts.push('vfs'); mountNames.push('VfsTripleMatrix3D'); }
    if (rt.hasPlat) { baseMounts.push('plat_dt'); mountNames.push('PlatformDtConfigRack3D'); }
    if (rt.hasMmu) { baseMounts.push('mmu_pt'); mountNames.push('MmuPageTableRack3D'); }
    if (rt.hasCmd) { baseMounts.push('cmd_ring'); mountNames.push('WaitLinkCommandRack3D'); }
    if (rt.hasVx) { baseMounts.push('vx_pipeline'); mountNames.push('TaOpVxPipelineRack3D'); }
    if (rt.hasArray && Array.isArray(rt.arrayRows) && rt.arrayRows.length > 0) {
      baseMounts.push('array_table'); mountNames.push('ArrayCuboidRack3D');
    }
    if (rt.hasList) { baseMounts.push('list'); mountNames.push('LinkedList1DStrip3D'); }
    if (structs.length > 0) { baseMounts.push('struct'); mountNames.push('StructTower3D + Struct2ColCard3D'); }
    baseMounts.push('shell');
    mountNames.push('LiveKernelStateShell3D');

    const objItems = ops.slice(0, 6).map((o, idx) => ({
      op: o.op || '~',
      cat: o.cat || 'OP',
      name: String(o.name || '').slice(0, 26),
      detail: o.detail || o.name,
      loc: o.loc || `${srcRec.file}:${srcRec.line}`,
      lit: idx === 0
    }));
    if (!objItems.length) {
      (srcRec.params || []).slice(0, 3).forEach((p, idx) => {
        objItems.push({
          op: '?', cat: 'PARAM', name: `${p.name}: ${String(p.type || '').slice(0, 14)}`,
          detail: `${p.type} ${p.name} (${srcRec.sig})`, loc: `${srcRec.file}:${srcRec.line}`, lit: idx === 0
        });
      });
      (srcRec.callees || []).slice(0, 3).forEach((c, idx) => {
        objItems.push({
          op: '+', cat: 'CALL', name: String(c).split(' @ ')[0],
          detail: c, loc: `${srcRec.file}:${srcRec.line}`, lit: idx === 0 && objItems.length === 0
        });
      });
    }

    const shRaw = rt.shell || {};
    const makeShellState = step => {
      const prefixAdd = step === 1 ? '+ ' : '';
      return {
        badge: shRaw.badge || `${srcRec.fn}() AST`,
        dev: (shRaw.dev && shRaw.dev.length) ? shRaw.dev : (fileObj.isKernel ? ['/dev/galcore (199:0)'] : ['/dev/galcore']),
        sys: (shRaw.sys && shRaw.sys.length) ? shRaw.sys : ['/sys/bus/platform/drivers/galcore'],
        proc: (shRaw.proc && shRaw.proc.length) ? shRaw.proc.map((p, i) => (step === 1 && i === 0 && !/^[+~-]/.test(p)) ? (prefixAdd + p) : p) : ['/proc/self/fd/3 -> /dev/galcore']
      };
    };

    const arrState = rt.hasArray ? {
      id: `${srcRec.fn}_arr`,
      accent: fileObj.isKernel ? 'amber' : 'sky',
      hdrLabel: `${srcRec.fn}()\n数组索引`,
      typeName: (rt.arrayRows && rt.arrayRows[0]) ? String(rt.arrayRows[0].label || '').split('[')[0] + '[]' : 'element[]',
      desc: `AST 从 ${srcRec.file}:${srcRec.line} 提取的真实数组访问`,
      loc: `${srcRec.file}:${srcRec.line}`,
      rows: rt.arrayRows || []
    } : null;

    const procState = null;

    const listState = rt.hasList ? {
      listName: `${srcRec.fn}_list`,
      nodes: (objItems.length ? objItems : [{ name: srcRec.fn, cat: 'LIST' }]).slice(0, 4).map(it => ({
        nodeName: String(it.name || '').slice(0, 18),
        badge: it.cat || 'NODE'
      })),
      litIdx: 0
    } : null;

    const nodes = [{
      fn: srcRec.fn,
      funcKey: fk,
      line: `L${srcRec.line}-${srcRec.endLine}`,
      sub: (srcRec.callers && srcRec.callers.length)
        ? `callers: ${srcRec.callers.slice(0, 2).join(', ')}`
        : ((srcRec.origin && srcRec.origin.summary) || '0 AST callers (standalone)'),
      params: srcRec.params || []
    }];

    const opHlLines = ops.map(o => {
      const m = String(o.loc || '').match(/:(\d+)$/);
      return m ? parseInt(m[1], 10) : null;
    }).filter(Boolean);

    const beats = [{
      label: `A: ${srcRec.fn}() 入口`,
      func: `${srcRec.fn}()`,
      funcKey: fk,
      activeNodeIdx: 0,
      hl: [srcRec.line],
      mounts: baseMounts,
      note: `[AST 全函数动态建模] ${srcRec.fn}() (${srcRec.file}:${srcRec.line}-${srcRec.endLine}) · 挂载 ${mountNames.join(' + ')}`,
      modelState: {
        vfs: rt.hasVfs ? { stage: 'inode_linked' } : undefined,
        structs,
        arrayTable: arrState,
        procfs: procState,
        list: listState,
        fxItems: objItems,
        plat_dt: rt.hasPlat ? { activeIdx: 0 } : undefined,
        mmu_pt: rt.hasMmu ? { stage: '40pa' } : undefined,
        cmd_ring: rt.hasCmd ? { litIdx: 0 } : undefined,
        vx_pipeline: rt.hasVx ? { mode: fileObj.id === 'nbrun_c' ? 'nbrun' : 'taop', litIdx: 0 } : undefined,
        shell: makeShellState(0)
      }
    }];

    const calleeList = (srcRec.callees || []).filter(c => !/^(printf|fflush|memset|memcpy|gcmkHEADER|gcmkFOOTER|TEST_CHECK|ZEROS|atoi|getenv)\b/.test(c));
    if (calleeList.length > 0 || opHlLines.length > 0) {
      calleeList.slice(0, 2).forEach((cStr, ci) => {
        const cName = String(cStr).split(' @ ')[0].trim();
        const cFk = `${fileObj.id}:${cName}`;
        const hasLocal = !!FUNCS[cFk];
        nodes.push({
          fn: cName,
          funcKey: hasLocal ? cFk : fk,
          isExternal: !hasLocal,
          line: String(cStr).split(' @ ')[1] || `L${srcRec.line}`,
          sub: `AST 直接调用 (${srcRec.fn} → ${cName})`,
          params: (FUNCS[cFk] && FUNCS[cFk].params) || []
        });
      });
      const opItemsStep2 = objItems.map((it, idx) => Object.assign({}, it, { lit: idx > 0 || objItems.length === 1 }));
      beats.push({
        label: calleeList.length ? `B: → ${String(calleeList[0]).split(' @ ')[0]}()` : `B: ${srcRec.fn}() 状态变更`,
        func: `${srcRec.fn}()`,
        funcKey: fk,
        activeNodeIdx: nodes.length > 1 ? 1 : 0,
        hl: opHlLines.length ? opHlLines.slice(0, 4) : [srcRec.line],
        mounts: baseMounts,
        note: calleeList.length
          ? `[AST 子调用实证] ${srcRec.fn}() → ${calleeList.slice(0, 3).join(' · ')}`
          : `[AST 运行时状态变迁] ${ops.slice(0, 3).map(o => o.name).join(' · ')}`,
        modelState: {
          vfs: rt.hasVfs ? { stage: 'fops_swapped' } : undefined,
          structs,
          arrayTable: arrState,
          procfs: procState,
          list: listState ? Object.assign({}, listState, { litIdx: Math.min(1, listState.nodes.length - 1) }) : null,
          fxItems: opItemsStep2,
          plat_dt: rt.hasPlat ? { activeIdx: 1 } : undefined,
          mmu_pt: rt.hasMmu ? { stage: 'mapped' } : undefined,
          cmd_ring: rt.hasCmd ? { litIdx: 1 } : undefined,
          vx_pipeline: rt.hasVx ? { mode: fileObj.id === 'nbrun_c' ? 'nbrun' : 'taop', litIdx: 2 } : undefined,
          shell: makeShellState(1)
        }
      });
    }

    const arrows = nodes.slice(1).map((_, idx) => ({ from: 0, to: idx + 1, kind: 'direct' }));
    return {
      id: `dyn_${fk}`,
      isDynamic: true,
      fileId: fileObj.id,
      funcKey: fk,
      title: `[全函数动态3D] ${fileObj.shortName} :: ${srcRec.fn}()`,
      zone1Title: `${srcRec.fn}()`,
      mounts: baseMounts,
      mountNames,
      origin: srcRec.origin || { kind: 'standalone', hasUserspaceApp: false, hasSoChain: false, triggerSteps: [] },
      nodes,
      arrows,
      beats
    };
  }

  function renderExplorerAndOutline() {
    const expBox = document.getElementById('t7-vsc-explorer');
    const outBox = document.getElementById('t7-vsc-outline');
    const mountBox = document.getElementById('t7-mounted-pills');
    const f = getCurFile();
    const chain = getCurChain();

    if (expBox) {
      const rootNode = { name: 'packages/', fullPath: '', dirs: new Map(), files: [] };
      FILES.forEach(file => {
        const parts = String(file.path || file.shortName).split('/').filter(Boolean);
        let curNode = rootNode;
        for (let i = 0; i < parts.length - 1; i++) {
          const seg = parts[i];
          const pKey = parts.slice(0, i + 1).join('/');
          if (!curNode.dirs.has(seg)) curNode.dirs.set(seg, { name: seg + '/', fullPath: pKey, dirs: new Map(), files: [] });
          curNode = curNode.dirs.get(seg);
        }
        curNode.files.push(file);
      });

      const renderTreeNode = (node, depth) => {
        let html = '';
        for (const sub of node.dirs.values()) {
          const isOpen = !t7ExpCollapsed.has(sub.fullPath);
          const pad = 4 + depth * 10;
          html += `
            <div class="t7-dir-row" data-t7dir="${escHtml(sub.fullPath)}" style="padding-left:${pad}px;" title="${escHtml(sub.fullPath)}/">
              <span class="t7-dir-caret">${isOpen ? '▾' : '▸'}</span>
              <span class="t7-dir-ico">📁</span>
              <span class="t7-dir-name">${escHtml(sub.name)}</span>
            </div>`;
          if (isOpen) html += renderTreeNode(sub, depth + 1);
        }
        for (const file of node.files) {
          const active = file.id === curFileId;
          const pv = PROV_BADGE[file.prov] || PROV_BADGE.upstream;
          const { base, extras } = buildFullOutlineItems(file);
          const cnt = base.length + extras.length;
          const pad = 4 + depth * 10;
          html += `
            <div class="t7-file-row ${active ? 'active' : ''}" data-t7file="${escHtml(file.id)}" style="padding-left:${pad}px;" title="${escHtml(file.path)}">
              <div style="display:flex;align-items:center;gap:4px;min-width:0;">
                <span style="color:${active ? '#fde047' : '#38bdf8'};font-weight:700;">📄</span>
                <span class="t7-fname">${escHtml(file.shortName)}</span>
                <span class="t7-prov-pill ${pv.cls}">${pv.txt}</span>
              </div>
              <span class="t7-fcnt">${cnt}</span>
            </div>`;
        }
        return html;
      };

      expBox.innerHTML = `<div class="t7-dir-row is-root" style="padding-left:4px;"><span class="t7-dir-caret">▾</span><span class="t7-dir-ico">🗂</span><span class="t7-dir-name">packages/</span></div>` + renderTreeNode(rootNode, 1);
      expBox.querySelectorAll('.t7-dir-row[data-t7dir]').forEach(el => {
        el.onclick = ev => {
          ev.stopPropagation();
          const dp = el.dataset.t7dir;
          if (t7ExpCollapsed.has(dp)) t7ExpCollapsed.delete(dp);
          else t7ExpCollapsed.add(dp);
          renderExplorerAndOutline();
        };
      });
      expBox.querySelectorAll('.t7-file-row').forEach(el => {
        el.onclick = () => selectFile(el.dataset.t7file);
      });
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
        const fk = `${f.id}:${it.fn}`;
        const isDynNow = !!(curDynamicChain && curDynamicChain.funcKey === fk);
        const isBeatNow = isDynNow || (isChainActive && (curSelectedFn
          ? it.fn === curSelectedFn
          : (it.beatIdx === curBeatIdx || (chain && chain.beats[curBeatIdx] && it.beatIdx === chain.beats[curBeatIdx].activeNodeIdx))));
        const roleTag = it.kind === 'callback' ? '回调' : (it.kind === 'hop' ? `跳${k + 1}` : (it.isExtra ? '3D动态' : (isMulti ? '链根' : '独立')));
        return `
          <div class="t7-out-row ${isChainActive || isDynNow ? 'in-chain' : ''} ${isBeatNow ? 'active' : ''}"
               data-t7chain="${escHtml(it.chainId)}" data-t7beat="${it.beatIdx}" data-t7fn="${escHtml(it.fn)}" data-t7fk="${escHtml(fk)}" data-t7extra="${it.isExtra ? '1' : '0'}">
            <span class="t7-out-tree">${prefix}</span>
            <span class="t7-out-fn">${escHtml(it.fn)}()</span>
            <span class="t7-out-meta">:${it.line} · ${roleTag}</span>
          </div>`;
      };

      const groupedHtml = chainOrder.map(cid => {
        const items = base.filter(it => it.chainId === cid);
        const cNum = chainIdxMap[cid];
        const isChainActive = !curDynamicChain && cid === (chain && chain.id);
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
        <div class="t7-out-group ${curDynamicChain ? 'active' : ''}">
          <div class="t7-out-ghdr" data-t7chain="${escHtml(extras[0].chainId)}">
            <span>⚙ 本文件全部其余函数 (${extras.length} fn · AST 实时3D建模)</span>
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
            selectOutlineItem(el.dataset.t7chain, parseInt(el.dataset.t7beat, 10) || 0, el.dataset.t7fn, el.dataset.t7fk, el.dataset.t7extra === '1');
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
        el.onclick = () => selectOutlineItem(el.dataset.t7chain, 0, null, null, false);
      });
    }

    if (mountBox && chain) {
      const MOUNT_LABEL_MAP = {
        vfs: 'VfsTripleMatrix3D',
        anon: 'AnonInodesFops3D',
        chrdevs: 'ArrayCuboidRack3D (chrdevs)',
        cdev_map: 'CdevMapProbesRack3D',
        dispatch: 'gckDEVICE_DispatchRack3D',
        list: 'LinkedList1DStrip3D',
        devtmpfs_tree: 'DevtmpfsWoodTree3D',
        plat_dt: 'PlatformDtConfigRack3D',
        mmu_pt: 'MmuPageTableRack3D',
        cmd_ring: 'WaitLinkCommandRack3D',
        vx_pipeline: 'TaOpVxPipelineRack3D',
        array_table: 'ArrayCuboidRack3D',
        procfs_sys: 'LiveKernelStateShell3D',
        pm_state: 'PmPowerStateRack3D',
        struct: 'StructTower3D + Struct2ColCard3D',
        shell: 'LiveKernelStateShell3D'
      };
      const rawMounts = (chain.beats && chain.beats[curBeatIdx] && Array.isArray(chain.beats[curBeatIdx].mounts))
        ? chain.beats[curBeatIdx].mounts.map(k => MOUNT_LABEL_MAP[k] || k)
        : (chain.mountNames || []);
      const seen = new Set();
      const mNames = rawMounts.filter(nm => {
        const key = String(nm);
        if (!key || seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      mountBox.innerHTML = mNames.map(nm =>
        `<span class="pill blue" style="margin:0;">${escHtml(nm)}</span>`
      ).join('');
    }
  }

  // -----------------------------------------------------------------
  // ORIGIN-GATED CALLER PROFILE RESOLUTION (100% AST-Verified for unify-9200O)
  // Zero fabricated fallback App / .so chains! Returns standalone when 0 callers.
  // -----------------------------------------------------------------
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
      headLabel: rawOrig.headLabel || 'H:main()入口',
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
    if (chain && chain.origin) {
      return normalizeOriginProfile(chain.origin);
    }
    if (srcRec && srcRec.origin) {
      return normalizeOriginProfile(srcRec.origin);
    }
    return normalizeOriginProfile({
      kind: 'standalone',
      hasUserspaceApp: false,
      hasSoChain: false,
      triggerSteps: [],
      summary: '全仓 AST 未发现外部调用方 (0 callers)',
      targetLabel: '0 AST callers'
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
        if (beatFuncKeys[p] === fk) return undefined;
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
      const fnShort = (srcRec ? srcRec.fn : (nd.fn || b.label)).split(/[\n(]/)[0].trim();
      const params = enrichParamsForFuncKey(fk, nd.params);
      const cleanLabel = b.label.replace(/\s+/g, ' ').slice(0, 32);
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
          desc: b.note || (nd.sub ? nd.sub.replace(/\n/g, ' · ') : ''),
          sig: (srcRec && srcRec.sig) || fnShort,
          params: displayParams,
          kv: Object.assign({
            '源码行号': nd.line || f.path,
            '当前阶段': `${i + 1}/${beats.length}`
          }, formatParamsForKv(displayParams), extraKv),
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
      const z1HdrPrefix = (callerProf && callerProf.kind === 'standalone' && !trigSteps.length) ? (isKernelFile ? '内核树' : 'SDK源码') : z1Prefix;
      const z1NoCallerTag = (callerProf && callerProf.kind === 'standalone' && !trigSteps.length) ? '·0 callers' : '';
      kTreeRes = PREFABS.buildCanonicalChronoCallTree3D(kWrap, {
        theme: isKernelFile ? 'kernel' : 'sdk',
        trunkX: T7_TREE_X,
        indentStep: 1.75,
        steps: beatSteps,
        arcs: arcs,
        headerLabel: `${chain.zone1Title || z1HdrPrefix} (${beatSteps.length}步${z1NoCallerTag})\n${f.shortName}`,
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
      const z1Name = isKernelFile ? '左:内核树' : '左:SDK树';
      if (legEl) {
        const origDot = (callerProf && callerProf.hasUserspaceApp)
          ? `<span><i class="dot" style="background:#8b5cf6;"></i>${callerProf.hasSoChain ? 'App+.so链' : '上层App'}</span>`
          : ((callerProf && trigSteps.length > 0)
            ? `<span><i class="dot" style="background:#10b981;"></i>${escHtml((callerProf.headerLabel || '内核触发').replace(/\n/g, ' '))}</span>`
            : `<span><i class="dot" style="background:#64748b;"></i>∅0调用</span>`);
        legEl.innerHTML = `${origDot}
          <span><i class="dot" style="background:${isKernelFile ? '#d97706' : '#0284c7'};"></i>${z1Name}</span>
          <span><i class="dot" style="background:#38bdf8;"></i>VFS/cdev/硬件模型</span>
          <span><i class="dot" style="background:#22c55e;"></i>运行态</span>
          <span><i class="dot" style="background:#fbbf24;"></i>参数实展</span>`;
      }
      if (hintSpan) {
        const flowTxt = (callerProf && callerProf.hasUserspaceApp)
          ? (callerProf.hasSoChain ? `App→.so→${z1Name}` : `App→${z1Name}`)
          : ((callerProf && trigSteps.length > 0) ? `内核触发→${z1Name}` : `${z1Name}(0 callers)`);
        hintSpan.textContent = `${flowTxt} | 拖标签/卡片 · Shift+拖3D`;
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
        const trigBadge = (!isKernelFile && callerProf.headerLabel && callerProf.headerLabel.includes('execve'))
          ? 'OS 进程启动入口 (execve · 无外层App)'
          : (callerProf.kind === 'kernel_irq'
            ? 'HW中断机制 (无App调用)'
            : (callerProf.kind === 'kernel_bus_probe'
              ? 'Platform Bus 匹配 (无App调用)'
              : (callerProf.kind === 'kernel_initcall' ? 'Kernel Initcall (无App调用)' : '内部源码调用 (无App调用)')));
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
          makeArchedBridgePipe(ktTail, firstKernelMesh, 0x34d399, 0.060, -1.80, {
            role: 'origin', badge: '⓪ 内核触发', fixedMidPos: { x: 0.5 * (T7_KTRIG_X + T7_TREE_X), y: -10.8 }
          });
        }
      }
    }

    return { treeRes: kTreeRes, activeLeafMesh, curBeat, callerProf };
  }

  // -----------------------------------------------------------------
  // ZONES 2, 3 & 3.5: FULL-SCALE REUSED MODELS + DYNAMIC LANE ALLOCATOR
  // + StructTower3D / ArrayCuboidRack3D / ProcSysFsTree3D / ObjectLedger3D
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
    const baseZ = cnt <= 1 ? 210.0 : (cnt === 2 ? 222.0 : (cnt === 3 ? 236.0 : (cnt === 4 ? 250.0 : 265.0)));
    const camZ = baseZ + (ovOpen ? 8.0 : 0.0);
    const hostW = Math.max(820, (t7Host && t7Host.clientWidth) || 1050);
    const hostH = Math.max(600, (t7Host && t7Host.clientHeight) || 850);
    const halfTan = t7Camera ? Math.tan((t7Camera.fov * Math.PI) / 360.0) : Math.tan((42 * Math.PI) / 360.0);
    const pxPerUnit = hostH / (2.0 * halfTan * camZ);
    const availPx = hostW - 48;
    const maxCw = cnt <= 1 ? 204 : (cnt === 2 ? 196 : (cnt === 3 ? 184 : (cnt === 4 ? 168 : 152)));
    const gapPx = cnt >= 4 ? 20 : 26;
    const firstGapPx = cnt <= 2 ? 124 : (cnt === 3 ? 98 : (cnt === 4 ? 82 : 70));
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
    t7MountedBays.push({ id: `struct_${colIdx}_${spec.structId}`, group: tw.group, isStruct: true });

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
    card.addEventListener('wheel', fwdT7Wheel, { passive: false });

    const shortStructName = String(def.name || '').replace(/\s*[（(].*[)）]$/, '').trim() || def.name;
    if (isEllipsis) {
      const skipped = spec._skippedCount || 0;
      const tot = spec._listTotalCount || 0;
      card.innerHTML = `
        <div class="t4-sc-head" title="链表超过 5 个节点，保留前 2 个 + 末尾 1 个">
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
          <div class="t7-sc-el-note">${escHtml(spec._listHeadName || 'list')} 共 ${tot} 节点（保留 #0、#1 与末尾 #${tot - 1}）</div>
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
          ? `<span class="t4-sf-depbadge" title="运行期已绑定依赖：点击在 3D 中${isDepOpen ? '收起' : '展开'} ${rDep.isListHead ? 'list_head 链表 + ' : ''}struct ${escHtml(rDep.structId)}">⚡ ${isDepOpen ? '▾ 已展开' : '▸ ' + escHtml(rDep.badge || rDep.structId)}</span>`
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
      const shortLocLeaf = (def.loc || '').split('/').pop();
      const hdrSubLocTxt = spec._isListNode
        ? `${shortStructName} · ${shortLocLeaf}`
        : shortLocLeaf;
      const stKey = `struct:${spec.structId}`;
      const stCurOrd = t7TemporalInfo && t7TemporalInfo.curOrdMap && t7TemporalInfo.curOrdMap[stKey];
      const stOrd = stCurOrd !== undefined ? stCurOrd : (t7TemporalInfo && t7TemporalInfo.bayOrd && t7TemporalInfo.bayOrd[stKey]);
      const stFb = t7TemporalInfo && t7TemporalInfo.bayFirstBeat && t7TemporalInfo.bayFirstBeat[stKey];
      const stTot = (t7TemporalInfo && t7TemporalInfo.totalBeats) || 1;
      const stIsNew = (stFb !== undefined && stFb === (t7TemporalInfo && t7TemporalInfo.beatIdx));
      const stOrdHtml = (stOrd !== undefined && !spec._isListNode && !spec._parentStructId)
        ? `<span class="t7-bay-ord${stIsNew ? ' is-new' : ''}">⏱${toCircNum(stOrd)}·${stIsNew ? `新${stFb + 1}/${stTot}★` : `承前@${stFb + 1}/${stTot}`}</span>`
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
              pills: [['slate', staticSub ? `静态定义含 ${staticSub} (本链当前步未产生，不建依赖)` : '成员字段']],
              desc: staticSub
                ? `当前执行流至本步并未产生/绑定该 ${staticSub} 实例，按运行时因果规则不自动展开依赖。`
                : `成员当前运行值: ${valTxt || '(未修改)'}`,
              kv: { '所属结构体': shortStructName, '成员': fname, '当前值': valTxt || '(默认)' },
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

  function applyBeatStageMetrics(chain, beat) {
    const st = (beat && beat.modelState) || {};
    const mounts = Array.isArray(beat && beat.mounts) ? beat.mounts : (chain && chain.mounts) || [];
    const isDynamic = Array.isArray(beat && beat.mounts);
    const hasVfs = mounts.includes('vfs') || (!isDynamic && !!st.vfs);
    const hasChrdevs = mounts.includes('chrdevs') || (!isDynamic && !!st.chrdevs);
    const hasCdev = mounts.includes('cdev_map') || (!isDynamic && !!st.cdev);
    const hasProcfs = false;
    const hasWood = mounts.includes('devtmpfs_tree') || (!isDynamic && !!st.wood);
    const hasPlatDt = mounts.includes('plat_dt') || (!isDynamic && !!st.plat_dt);
    const hasMmuPt = mounts.includes('mmu_pt') || (!isDynamic && !!st.mmu_pt);
    const hasCmdRing = mounts.includes('cmd_ring') || (!isDynamic && !!st.cmd_ring);
    const hasVxPipe = mounts.includes('vx_pipeline') || (!isDynamic && !!st.vx_pipeline);
    const hasArr = mounts.includes('array_table') || (!isDynamic && !!st.arrayTable);
    const hasList = mounts.includes('list') || (!isDynamic && !!st.list);
    const hasAnon = mounts.includes('anon') || (!isDynamic && !!st.anon);
    const hasDispatch = mounts.includes('dispatch') || (!isDynamic && !!st.dispatch);
    const hasPm = mounts.includes('pm_state') || (!isDynamic && !!st.pm);

    const structSpecs = resolveT7ExpandedStructSpecs(st);
    const hasStruct = mounts.includes('struct') || structSpecs.length > 0;
    const fk = (curSelectedFnKey && FUNCS[curSelectedFnKey]) ? curSelectedFnKey : (beat && beat.funcKey);
    const prof = resolveUserCallerProfile(getCurFile(), chain, fk);
    const trigSteps = (prof && prof.triggerSteps) || [];
    const hasSo = !!(prof && prof.hasUserspaceApp && prof.hasSoChain && prof.libs && prof.libs.length > 0);
    const hasAppOnly = !!(prof && prof.hasUserspaceApp && !hasSo && trigSteps.length > 0);
    const hasKTrig = !!(prof && !prof.hasUserspaceApp && trigSteps.length > 0);
    const expListPre = hasStruct ? structSpecs.filter(s => s._isListNode) : [];
    const hasExpList = expListPre.length > 0;
    const expDepth = hasStruct ? t7ExpandedDeps.length : 0;

    t7IsWideStage = !!(hasStruct || hasChrdevs || hasVfs || hasProcfs || hasList || hasWood || hasCdev || hasArr || hasPlatDt || hasMmuPt || hasCmdRing || hasVxPipe);
    T7_SHELL_Y = 0.4;

    // 1. Left origin + call-tree columns (tighter zero-waste framing)
    T7_TREE_X = -30.0;
    let minWorldX = T7_TREE_X - 8.2;
    if (hasSo) {
      T7_SOLIST_CX = T7_TREE_X - 21.0;
      T7_UTREE_X = T7_SOLIST_CX - 25.0;
      T7_KTRIG_X = T7_UTREE_X;
      minWorldX = T7_UTREE_X - 9.0;
    } else if (hasAppOnly || hasKTrig) {
      T7_UTREE_X = T7_TREE_X - 21.5;
      T7_SOLIST_CX = T7_TREE_X - 21.0;
      T7_KTRIG_X = T7_TREE_X - 21.5;
      minWorldX = T7_KTRIG_X - 9.0;
    } else {
      T7_UTREE_X = T7_TREE_X - 21.5;
      T7_SOLIST_CX = T7_TREE_X - 21.0;
      T7_KTRIG_X = T7_TREE_X - 21.5;
    }

    // 2. Deterministic middle lanes: <=2 items sit in 1 clean horizontal row; >=3 pack in 2 spacious rows
    let xCur = T7_TREE_X + 36.0;
    t7MiddleLanes = {};
    const activeMid = [];
    const midSpecByKey = {
      vfs: { key: 'vfs', hw: 9.6 },
      chrdevs: { key: 'chrdevs', hw: 7.4 },
      cdev_map: { key: 'cdev_map', hw: 6.0 },
      procfs_sys: { key: 'procfs_sys', hw: 12.0 },
      devtmpfs_tree: { key: 'devtmpfs_tree', hw: 8.2 },
      plat_dt: { key: 'plat_dt', hw: 8.4 },
      mmu_pt: { key: 'mmu_pt', hw: 8.4 },
      cmd_ring: { key: 'cmd_ring', hw: 8.4 },
      vx_pipeline: { key: 'vx_pipeline', hw: 8.4 },
      array_table: { key: 'array_table', hw: 7.6 },
      list: { key: 'list', hw: 8.8 },
      anon: { key: 'anon', hw: 9.4 },
      dispatch: { key: 'dispatch', hw: 6.0 },
      pm_state: { key: 'pm_state', hw: 5.8 }
    };
    const isPresentMid = {
      vfs: hasVfs, chrdevs: hasChrdevs, cdev_map: hasCdev, procfs_sys: hasProcfs,
      devtmpfs_tree: hasWood, plat_dt: hasPlatDt, mmu_pt: hasMmuPt, cmd_ring: hasCmdRing,
      vx_pipeline: hasVxPipe, array_table: hasArr, list: hasList, anon: hasAnon,
      dispatch: hasDispatch, pm_state: hasPm
    };
    getCausalOrderForBeat(beat).forEach(k => {
      if (isPresentMid[k] && midSpecByKey[k]) activeMid.push(midSpecByKey[k]);
    });

    let hasTwoRowMid = false;
    if (activeMid.length <= 2) {
      activeMid.forEach(item => {
        const cx = xCur + item.hw;
        t7MiddleLanes[item.key] = { cx, cy: 2.0, hw: item.hw };
        xCur = cx + item.hw + 4.8;
      });
    } else if (activeMid.length === 3 && activeMid[2].key === 'vfs') {
      hasTwoRowMid = true;
      const topItem = activeMid[0];
      const botItem = activeMid[1];
      const colHw = Math.max(topItem.hw, botItem.hw);
      const colCx = xCur + colHw;
      t7MiddleLanes[topItem.key] = { cx: colCx, cy: 16.5, hw: colHw };
      t7MiddleLanes[botItem.key] = { cx: colCx, cy: -16.5, hw: colHw };
      xCur = colCx + colHw + 4.8;
      const vfsItem = activeMid[2];
      const cxV = xCur + vfsItem.hw;
      t7MiddleLanes[vfsItem.key] = { cx: cxV, cy: 2.0, hw: vfsItem.hw };
      xCur = cxV + vfsItem.hw + 4.8;
    } else {
      hasTwoRowMid = true;
      for (let i = 0; i < activeMid.length; i += 2) {
        const topItem = activeMid[i];
        const botItem = activeMid[i + 1];
        const colHw = Math.max(topItem.hw, botItem ? botItem.hw : 0);
        const colCx = xCur + colHw;
        t7MiddleLanes[topItem.key] = { cx: colCx, cy: botItem ? 16.5 : 2.0, hw: colHw };
        if (botItem) t7MiddleLanes[botItem.key] = { cx: colCx, cy: -16.5, hw: colHw };
        xCur = colCx + colHw + 4.8;
      }
    }

    T7_VFS_CX = (t7MiddleLanes.vfs || t7MiddleLanes.procfs_sys || t7MiddleLanes.list || t7MiddleLanes.devtmpfs_tree || t7MiddleLanes.anon || t7MiddleLanes.objects || { cx: xCur + 7.5 }).cx;
    T7_ARRAY_X = (t7MiddleLanes.chrdevs || t7MiddleLanes.array_table || { cx: xCur + 6.5 }).cx;
    T7_MAP_X = (t7MiddleLanes.cdev_map || t7MiddleLanes.dispatch || { cx: xCur + 6.5 }).cx;

    // 3. Dedicated Struct column cleanly clear of middle lanes & shell
    let structRightX = xCur;
    const nonListCount = structSpecs.filter(s => !s._isListNode).length;
    if (hasStruct && structSpecs.length > 0) {
      T7_STRUCT_X = xCur + 10.5;
      if (hasExpList) {
        const dispCnt = expListPre[0]._listDispCount || expListPre.length;
        const lm = getT7ListLayoutMetrics(dispCnt);
        structRightX = T7_STRUCT_X + lm.firstOffset + (dispCnt - 1) * lm.nodeStep + 14.0;
      } else {
        const structCols = Math.max(1, nonListCount);
        structRightX = T7_STRUCT_X + (structCols - 1) * 34.0 + 13.5;
      }
    } else {
      T7_STRUCT_X = xCur + 8.5;
    }

    // 4. Far-right LiveKernelStateShell3D & Bottom ActiveParamsRack3D
    T7_SHELL_X = structRightX + 10.5;
    const maxWorldX = T7_SHELL_X + 9.0;

    T7_PARAMS_W = Math.max(48.0, Math.min(80.0, Math.max(48.0, xCur - T7_TREE_X)));
    T7_PARAMS_CX = (T7_TREE_X + Math.max(T7_TREE_X + 36.0, xCur)) * 0.5;
    T7_PARAMS_CY = hasTwoRowMid ? -33.5 : -24.5;

    t7ComputedSpan = {
      minX: minWorldX,
      maxX: maxWorldX,
      minY: T7_PARAMS_CY - 7.5,
      maxY: hasExpList ? 36.0 : (hasTwoRowMid ? 31.5 : 22.0),
      hasExpList,
      expDepth,
      hasTwoRowMid
    };
  }

  function rerenderActiveBeatKeepCamera() {
    const chain = getCurChain();
    const beat = chain && chain.beats && chain.beats[curBeatIdx];
    if (!chain || !beat) return;
    ensureT7TemporalCss();
    computeBeatTemporalOrder(chain, curBeatIdx);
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
      addT7Log(`🔗 运行依赖展开: [${colIdx}] .${fieldName} → struct ${depSpec.structId} (${depSpec.badge || 'active'})`);
    } else {
      addT7Log(`收起运行依赖: .${fieldName} → struct ${depSpec.structId}`);
    }
    rerenderActiveBeatKeepCamera();
  }

  function buildMountedBays(chain, beat, activeLeafMesh) {
    const st = (beat && beat.modelState) || {};
    const leftMounts = Array.isArray(beat && beat.mounts)
      ? beat.mounts.filter(m => m !== 'shell')
      : (chain.mounts || []).filter(m => m !== 'shell');
    const isDynamic = Array.isArray(beat && beat.mounts);
    const hasVfs = leftMounts.includes('vfs') || (!isDynamic && !!st.vfs);
    const hasAnon = leftMounts.includes('anon') || (!isDynamic && !!st.anon);
    const hasChrdevs = leftMounts.includes('chrdevs') || (!isDynamic && !!st.chrdevs);
    const hasCdev = leftMounts.includes('cdev_map') || (!isDynamic && !!st.cdev);
    const hasDispatch = leftMounts.includes('dispatch') || (!isDynamic && !!st.dispatch);
    const hasList = leftMounts.includes('list') || (!isDynamic && !!st.list);
    const hasWood = leftMounts.includes('devtmpfs_tree') || (!isDynamic && !!st.wood);
    const hasProcfs = false;
    const hasArr = leftMounts.includes('array_table') || (!isDynamic && !!st.arrayTable);
    const hasPlatDt = leftMounts.includes('plat_dt') || (!isDynamic && !!st.plat_dt);
    const hasMmuPt = leftMounts.includes('mmu_pt') || (!isDynamic && !!st.mmu_pt);
    const hasCmdRing = leftMounts.includes('cmd_ring') || (!isDynamic && !!st.cmd_ring);
    const hasVxPipe = leftMounts.includes('vx_pipeline') || (!isDynamic && !!st.vx_pipeline);
    const hasPm = leftMounts.includes('pm_state') || (!isDynamic && !!st.pm);
    const structSpecs = resolveT7ExpandedStructSpecs(st);
    const hasStruct = leftMounts.includes('struct') || structSpecs.length > 0;
    const builtRefs = {};

    const laneFor = (key, defX, defY) => {
      const ln = t7MiddleLanes && t7MiddleLanes[key];
      return ln ? { cx: ln.cx, cy: ln.cy } : { cx: defX, cy: defY };
    };
    const trackBay = (id, ref) => {
      if (!ref || !ref.group) return;
      registerT7DraggableGroup(ref.group, id);
      t7MountedBays.push({ id, group: ref.group });
    };

    if (hasVfs && PREFABS.buildMatureVfsTripleMatrix3D) {
      const s0 = t7Labels.length;
      const p = laneFor('vfs', T7_VFS_CX, 2.0);
      builtRefs.vfs = PREFABS.buildMatureVfsTripleMatrix3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, state: st.vfs || { stage: 'none' }
      }, addLabel);
      tagBayTemporalHeader(s0, 'vfs');
      trackBay('vfs', builtRefs.vfs);
    }

    if (hasChrdevs && PREFABS.buildMatureArrayTable3D) {
      const s0 = t7Labels.length;
      const p = laneFor('chrdevs', T7_ARRAY_X, 2.0);
      builtRefs.chrdevs = PREFABS.buildMatureArrayTable3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, hdrY: 4.95, hdrDy: -5, nodeIdPrefix: 't7_chrdevs',
        state: st.chrdevs || {
          id: 'chrdevs',
          accent: 'amber',
          hdrLabel: 'static struct char_device_struct *chrdevs[255];\n// 主号占号指针数组',
          typeName: 'struct char_device_struct *',
          metaTitle: 'chrdevs[255] —— 字符设备主号占号数组 (fs/char_dev.c)',
          colHeader: 'major%255 → char_device_struct *',
          structId: 'char_device_struct',
          desc: '反事实隔离：register_chrdev(199, "galcore") 写入 chrdevs[199]；cdev_map->probes[199] 是另一张独立表，两者通过 dev_t(199:0) 桥接。',
          loc: 'fs/char_dev.c:119',
          rows: [
            { idxLbl: '[199]', label: '[199] "galcore"\n(char_device_struct *)', state: 'add' },
            { idxLbl: '[10]', label: '[10] "misc"', state: 'used' },
            { idxLbl: '[1]', label: '[1] "mem"', state: 'used' }
          ]
        }
      }, addLabel);
      tagBayTemporalHeader(s0, 'chrdevs');
      trackBay('chrdevs', builtRefs.chrdevs);
    }

    if (hasCdev && PREFABS.buildMatureCdevMapRack3D) {
      const s0 = t7Labels.length;
      const p = laneFor('cdev_map', T7_MAP_X, 2.0);
      builtRefs.cdev_map = PREFABS.buildMatureCdevMapRack3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, state: st.cdev || { mode: 'none', major: 199 }
      }, addLabel);
      tagBayTemporalHeader(s0, 'cdev_map');
      trackBay('cdev_map', builtRefs.cdev_map);
    }

    if (hasArr && PREFABS.buildMatureArrayTable3D) {
      const s0 = t7Labels.length;
      const p = laneFor('array_table', T7_ARRAY_X, 2.0);
      builtRefs.array_table = PREFABS.buildMatureArrayTable3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, hdrY: 4.95, hdrDy: -5, nodeIdPrefix: 't7_arrtbl',
        state: st.arrayTable || { id: 'array_table', rows: [] }
      }, addLabel);
      tagBayTemporalHeader(s0, 'array_table');
      trackBay('array_table', builtRefs.array_table);
    }

    if (hasAnon && PREFABS.buildMatureAnonInodes3D) {
      const s0 = t7Labels.length;
      const p = laneFor('anon', T7_VFS_CX, 2.0);
      builtRefs.anon = PREFABS.buildMatureAnonInodes3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, hdrY: 4.95, hdrDy: -5,
        state: st.anon || { state: 'idle' }
      }, addLabel);
      tagBayTemporalHeader(s0, 'anon');
      trackBay('anon', builtRefs.anon);
    }

    if (hasList && PREFABS.buildMatureLinkedList1D3D) {
      const s0 = t7Labels.length;
      const p = laneFor('list', T7_VFS_CX, 2.0);
      builtRefs.list = PREFABS.buildMatureLinkedList1D3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, hdrY: 4.95, hdrDy: -5, hideLockBar: true,
        state: Object.assign({ noKref: true }, st.list || { nodes: [], litIdx: -1 })
      }, addLabel);
      tagBayTemporalHeader(s0, 'list');
      trackBay('list', builtRefs.list);
    }

    if (hasWood && PREFABS.buildMatureDevtmpfsWoodTree3D) {
      const s0 = t7Labels.length;
      const p = laneFor('devtmpfs_tree', T7_VFS_CX, 2.0);
      builtRefs.devtmpfs_tree = PREFABS.buildMatureDevtmpfsWoodTree3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, hdrY: 4.95, hdrDy: -5,
        state: st.wood || { stage: 'req' }
      }, addLabel);
      tagBayTemporalHeader(s0, 'devtmpfs_tree');
      trackBay('devtmpfs_tree', builtRefs.devtmpfs_tree);
    }

    if (hasPlatDt && PREFABS.buildPlatformDtConfigRack3D) {
      const s0 = t7Labels.length;
      const p = laneFor('plat_dt', T7_VFS_CX, 2.0);
      builtRefs.plat_dt = PREFABS.buildPlatformDtConfigRack3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, hdrY: 4.95, hdrDy: -5, state: st.plat_dt || {}
      }, addLabel);
      tagBayTemporalHeader(s0, 'plat_dt');
      trackBay('plat_dt', builtRefs.plat_dt);
    }

    if (hasMmuPt && PREFABS.buildMmuPageTableRack3D) {
      const s0 = t7Labels.length;
      const p = laneFor('mmu_pt', T7_VFS_CX, 2.0);
      builtRefs.mmu_pt = PREFABS.buildMmuPageTableRack3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, hdrY: 4.95, hdrDy: -5, state: st.mmu_pt || {}
      }, addLabel);
      tagBayTemporalHeader(s0, 'mmu_pt');
      trackBay('mmu_pt', builtRefs.mmu_pt);
    }

    if (hasCmdRing && PREFABS.buildWaitLinkCommandRack3D) {
      const s0 = t7Labels.length;
      const p = laneFor('cmd_ring', T7_VFS_CX, 2.0);
      builtRefs.cmd_ring = PREFABS.buildWaitLinkCommandRack3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, hdrY: 4.95, hdrDy: -5, state: st.cmd_ring || {}
      }, addLabel);
      tagBayTemporalHeader(s0, 'cmd_ring');
      trackBay('cmd_ring', builtRefs.cmd_ring);
    }

    if (hasVxPipe && PREFABS.buildTaOpVxPipelineRack3D) {
      const s0 = t7Labels.length;
      const p = laneFor('vx_pipeline', T7_VFS_CX, 2.0);
      builtRefs.vx_pipeline = PREFABS.buildTaOpVxPipelineRack3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, hdrY: 4.95, hdrDy: -5, state: st.vx_pipeline || {}
      }, addLabel);
      tagBayTemporalHeader(s0, 'vx_pipeline');
      trackBay('vx_pipeline', builtRefs.vx_pipeline);
    }

    if (hasDispatch && PREFABS.buildGckDeviceDispatchRack3D) {
      const s0 = t7Labels.length;
      const p = laneFor('dispatch', T7_MAP_X, 2.0);
      builtRefs.dispatch = PREFABS.buildGckDeviceDispatchRack3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, hdrY: 5.20,
        state: st.dispatch || { slots: 4, litIdx: -1 }
      }, addLabel);
      tagBayTemporalHeader(s0, 'dispatch');
      trackBay('dispatch', builtRefs.dispatch);
    }

    if (hasPm && PREFABS.buildPmPowerStateRack3D) {
      const s0 = t7Labels.length;
      const p = laneFor('pm_state', T7_MAP_X, 2.0);
      builtRefs.pm_state = PREFABS.buildPmPowerStateRack3D(t7MountGroup, {
        cx: p.cx, cy: p.cy, scale: 1.0, hdrY: 5.20, state: st.pm || { activeIdx: 0 }
      }, addLabel);
      tagBayTemporalHeader(s0, 'pm_state');
      trackBay('pm_state', builtRefs.pm_state);
    }

    // Zone 3.5: StructTower3D + Struct2ColCard3D (+ list_head LinkedList1DStrip3D Expansion)
    if (hasStruct && structSpecs.length > 0) {
      builtRefs.structs = [];
      builtRefs.depRails = [];
      const hasExpandedList = structSpecs.some(s => s._isListNode);
      const listGroupsBuilt = {};
      let nonListCol = 0;
      structSpecs.forEach((sp, si) => {
        let sx = T7_STRUCT_X, sy = 2.0;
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
              const omitSuffix = totCnt > 5 ? ' · >5保留前2+尾1' : '';
              rail = PREFABS.buildMatureLinkedList1D3D(t7MountGroup, {
                cx: railOriginX, cy: railCy, scale: 1.0,
                headX: headXWorld - railOriginX,
                slotXs: slotXsWorld.map(wx => wx - railOriginX),
                nodeIdPrefix: `t7_deplist_${lgId}`,
                hdrTitle: `LinkedList1DStrip3D (${sp._listHeadName || sp._parentField} · ${totCnt} 节点${omitSuffix})`,
                hdrMetaTitle: `${sp._parentStructId || 'struct'}.${sp._listHeadName || 'list'} (list_head 双向链表)`,
                hideLockBar: true,
                state: {
                  listName: sp._listHeadName || sp._parentField || 'list',
                  structId: sp.structId,
                  showKref: false,
                  desc: `由 ${sp._parentStructId}.${sp._parentField} 运行期动态串联的双向循环链表（共 ${totCnt} 个 ${sp.structId} 实例${omitSuffix}）。`,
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
              t7MountedBays.push({ id: 'deprail_' + lgId, group: rail.group });
              builtRefs.depRails.push(rail);
              t7ListRails.push(rail);
              if (pTw && rail.headMesh) {
                const fi = (pTw._fieldIndexMap && sp._parentField) ? pTw._fieldIndexMap[sp._parentField] : undefined;
                const srcBrick = (fi !== undefined && pTw.fieldBrickMap && pTw.fieldBrickMap[fi]) ? pTw.fieldBrickMap[fi] : pTw.focusMesh;
                makeArchedBridgePipe(srcBrick, rail.headMesh, 0x34d399, 0.062, -1.80);
              }
            }
            listGroupsBuilt[lgId] = { rail, nodeTws: [], specs: grpSpecs };
          }
        } else {
          sx = T7_STRUCT_X + nonListCol * 34.0;
          sy = hasExpandedList ? -4.0 : 2.0;
          nonListCol++;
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
                makeArchedBridgePipe(grp.rail.slots[nodeIdx], tw.focusMesh, sp._isEllipsis ? 0x94a3b8 : 0x38bdf8, 0.056, -1.65);
              }
              if (nodeIdx > 0 && grp.nodeTws[nodeIdx - 1]) {
                const prevSp = grp.specs && grp.specs[nodeIdx - 1];
                const pipeCol = (sp._isEllipsis || (prevSp && prevSp._isEllipsis)) ? 0x94a3b8 : 0xfbbf24;
                makeArchedBridgePipe(grp.nodeTws[nodeIdx - 1].focusMesh, tw.focusMesh, pipeCol, 0.050, -1.75);
              }
            }
          } else if (sp._parentCol !== undefined && builtRefs.structs[sp._parentCol]) {
            const parentTw = builtRefs.structs[sp._parentCol];
            const fi = (parentTw._fieldIndexMap && sp._parentField) ? parentTw._fieldIndexMap[sp._parentField] : undefined;
            const srcBrick = (fi !== undefined && parentTw.fieldBrickMap && parentTw.fieldBrickMap[fi]) ? parentTw.fieldBrickMap[fi] : parentTw.focusMesh;
            makeArchedBridgePipe(srcBrick, tw.focusMesh, 0x34d399, 0.060, -2.05, {
              role: 'struct', badge: `↳ 展开 ${sp._parentField || sp.structId}`, midT: 0.50
            });
          }
        }
      });
    }

    // Zone 4 (Far Right): Full-Height LiveKernelStateShell3D (13.6 x 24.4 x 0.66)
    const shellS0 = t7Labels.length;
    const shellHdrBar = makeBox(T7_SHELL_W, 0.24, 0.28, 0x16a34a, 0x4ade80, 0.96);
    shellHdrBar.position.set(T7_SHELL_X, T7_SHELL_Y + T7_SHELL_H * 0.5 + 1.80, 0);
    t7ShellGroup.add(shellHdrBar);
    addLabel(shellHdrBar, '外部可见视图\n(/dev·/sys·/proc)', 't4-layer-tag shell-tag', {
      title: 'LiveKernelStateShell3D · 与当前执行步 1:1 同步',
      pills: [['green', 'devtmpfs + sysfs + /proc'], ['amber', '+新增 / ~修改 / -删除']],
      desc: '纯 Linux VFS 目录树展示（支持 ⊟/⊞ 折叠），新增项绿色 [+ ★]、修改项琥珀色 [~]、销毁项红色 [-]。',
      loc: 'drivers/base/devtmpfs.c · fs/proc'
    }, { nodeId: 't7_shell_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });
    tagBayTemporalHeader(shellS0, 'shell');

    const shellSlab = makeBox(T7_SHELL_W, T7_SHELL_H, T7_SHELL_D, 0x05131f, 0x22c55e, 1.0);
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

    // Ordered Causal Execution Pipe Chain (Zero Spiderwebs! Strict ①->②->③ + ConeGeometry arrowheads)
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
      if (key === 'dispatch' && builtRefs.dispatch) {
        return { key: 'dispatch', inMesh: builtRefs.dispatch.activeSlotMesh || builtRefs.dispatch.group, outMesh: builtRefs.dispatch.activeSlotMesh || builtRefs.dispatch.group, verb: 'ioctl cmd 分发槽位', col: 0xa78bfa };
      }
      if (key === 'array_table' && builtRefs.array_table) {
        return { key: 'array_table', inMesh: builtRefs.array_table.focusMesh, outMesh: builtRefs.array_table.focusMesh, verb: isLookup ? '查表索引槽' : '写入表槽位', col: 0x38bdf8 };
      }
      if (key === 'devtmpfs_tree' && builtRefs.devtmpfs_tree) {
        return { key: 'devtmpfs_tree', inMesh: builtRefs.devtmpfs_tree.trunk, outMesh: builtRefs.devtmpfs_tree.trunk, verb: 'devtmpfsd 建 /dev 节点', col: 0x0ea5e9 };
      }
      if (key === 'plat_dt' && builtRefs.plat_dt) {
        return { key: 'plat_dt', inMesh: builtRefs.plat_dt.group, outMesh: builtRefs.plat_dt.group, verb: '匹配设备树与平台资源', col: 0x38bdf8 };
      }
      if (key === 'mmu_pt' && builtRefs.mmu_pt) {
        return { key: 'mmu_pt', inMesh: builtRefs.mmu_pt.group, outMesh: builtRefs.mmu_pt.group, verb: '建立 NPU MMU 页表映射', col: 0x34d399 };
      }
      if (key === 'cmd_ring' && builtRefs.cmd_ring) {
        return { key: 'cmd_ring', inMesh: builtRefs.cmd_ring.group, outMesh: builtRefs.cmd_ring.group, verb: '写入 wait-link 命令环', col: 0xfbbf24 };
      }
      if (key === 'vx_pipeline' && builtRefs.vx_pipeline) {
        return { key: 'vx_pipeline', inMesh: builtRefs.vx_pipeline.group, outMesh: builtRefs.vx_pipeline.group, verb: '驱动 TA/VX 执行流水线', col: 0xc084fc };
      }
      if (key === 'pm_state' && builtRefs.pm_state) {
        return { key: 'pm_state', inMesh: builtRefs.pm_state.group, outMesh: builtRefs.pm_state.group, verb: '切换电源时钟门控态', col: 0x10b981 };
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

    getCausalOrderForBeat(beat).forEach(k => {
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
        return { x: Math.max(T7_TREE_X + 22.0, (T7_TREE_X + 17.0 + (lnB.cx - (lnB.hw || 8.5))) * 0.5), y: (lnB.cy || 0) * 0.45 + (yOff || 0) };
      }
      if (lnA && lnB) {
        if (Math.abs(lnA.cx - lnB.cx) < 2.5) {
          return { x: lnA.cx, y: 0.0 + (yOff || 0) };
        }
        const edgeRight = lnA.cx + (lnA.hw || 8.5);
        const edgeLeft = lnB.cx - (lnB.hw || 8.5);
        const gapX = edgeLeft > edgeRight ? (edgeRight + edgeLeft) * 0.5 : (lnA.cx + lnB.cx) * 0.5;
        let midY = (lnA.cy + lnB.cy) * 0.5;
        if (yOff !== undefined && yOff !== 0) {
          midY = (yOff > 0) ? 14.5 : -12.6;
        } else if (lnA.cy < -10 && lnB.cy > -8) {
          midY = lnB.cy + 1.5;
        } else if (lnA.cy > 10 && lnB.cy < 8) {
          midY = lnB.cy + 1.5;
        }
        return { x: gapX, y: midY };
      }
      if (lnA && kB === 'struct0') {
        const edgeRight = lnA.cx + (lnA.hw || 8.5);
        const edgeLeft = T7_STRUCT_X - 12.0;
        const gapX = edgeLeft > edgeRight ? (edgeRight + edgeLeft) * 0.5 : (edgeRight + 3.4);
        return { x: gapX, y: (lnA.cy || 0) * 0.55 + (yOff || 0) };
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
          fixedMid = { x: (wpA.x + wpB.x) * 0.5, y: wpB.y + 1.5 };
        }
      }
      makeArchedBridgePipe(prevOutMesh, step.inMesh, colUse, isPrimaryFirst ? 0.060 : 0.054, -1.85, {
        role: 'causal',
        badge: `${toCircNum(pipeOrd++)} ${step.verb}`,
        fixedMidPos: fixedMid,
        midT: isPrimaryFirst ? 0.72 : (isBidirectionalVfsCdev ? 0.42 : 0.50),
        clampMinX: isPrimaryFirst ? (T7_TREE_X + 20.0) : undefined,
        midYOff: isBidirectionalVfsCdev ? 2.6 : 0.0
      });
      if (isBidirectionalVfsCdev) {
        const revMid = computeCorridorMid('vfs', 'cdev_map', -2.6);
        makeArchedBridgePipe(builtRefs.cdev_map.fopsCapMesh || cdevOut, builtRefs.vfs.fileAnchorMesh, 0x10b981, 0.054, -2.10, {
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

    // Bottom Zone: ActiveParamsRack3D
    const paramsBack = makeBox(T7_PARAMS_W, T7_PARAMS_H, 0.36, 0x0b1528, 0xf59e0b, 1.0);
    paramsBack.position.set(T7_PARAMS_CX, T7_PARAMS_CY, -0.35);
    t7ParamsGroup.add(paramsBack);
    t7ParamsMesh = paramsBack;

    const paramsTopBar = makeBox(T7_PARAMS_W + 0.16, 0.22, 0.44, 0xd97706, 0xfef08a, 0.96);
    paramsTopBar.position.set(T7_PARAMS_CX, T7_PARAMS_CY + T7_PARAMS_H * 0.5 + 0.16, 0);
    t7ParamsGroup.add(paramsTopBar);

    const activeFk = (curSelectedFnKey && FUNCS[curSelectedFnKey]) ? curSelectedFnKey : (beat && beat.funcKey);
    const chainNode = (chain.nodes && beat && chain.nodes[beat.activeNodeIdx]) || (chain.nodes && chain.nodes[0]);
    const liveParams = enrichParamsForFuncKey(activeFk, chainNode && chainNode.params);
    const pCubes = [];
    const pCount = Math.max(1, liveParams.length);
    const pStep = Math.min(11.0, (T7_PARAMS_W - 6.0) / Math.max(1, pCount));
    const pStartX = T7_PARAMS_CX - ((pCount - 1) * pStep) * 0.5;
    for (let pi = 0; pi < pCount; pi++) {
      const cb = makeBox(1.6, 0.72, 0.95, 0xf59e0b, 0xfde047, 0.96);
      cb.position.set(pStartX + pi * pStep, T7_PARAMS_CY + T7_PARAMS_H * 0.5 - 0.12, 0.15);
      t7ParamsGroup.add(cb);
      pCubes.push(cb);
    }
    registerT7DraggableGroup(t7ParamsGroup, 'params');
    if (activeLeafMesh) {
      makeArchedBridgePipe(activeLeafMesh, pCubes[0] || paramsBack, 0xb45309, 0.036, -1.75, {
        role: 'param', badge: '入参传值', fixedMidPos: { x: T7_PARAMS_CX - T7_PARAMS_W * 0.34, y: -13.8 }
      });
    }
    updateT7LiveParamsCard(chain, curBeatIdx, liveParams, activeFk);
  }

  function updateT7LiveParamsCard(chain, beatIdx, liveParams, activeFk) {
    const card = document.getElementById('t7-live-params-card');
    if (!card) return;
    if (PREFABS.ensureCodeVarCss) PREFABS.ensureCodeVarCss();
    const beat = (chain && chain.beats && chain.beats[beatIdx]) || (chain && chain.beats && chain.beats[0]);
    const srcRec = (activeFk && FUNCS[activeFk]) || null;
    const fnDisplay = srcRec ? `${srcRec.fn}()` : ((beat && beat.func) || '');
    const lblDisplay = (beat && beat.label) || fnDisplay;

    const fxObjs = (beat && beat.modelState && Array.isArray(beat.modelState.fxItems) && beat.modelState.fxItems)
      || (srcRec && srcRec.runtime && Array.isArray(srcRec.runtime.ops) && srcRec.runtime.ops)
      || [];
    const fxOpMap = { '+': ['+增', 'add'], '~': ['~改', 'mod'], '?': ['?查', 'qry'], '-': ['-删', 'del'] };
    const fxColHtml = fxObjs.length
      ? `<div class="t7-lp-col t7-lp-fx" title="当前代码拍实时造物/操作与状态变更">
          <div class="t7-fx-hdr">⚡ 本拍实造 / 变更物 (${fxObjs.length}项)</div>
          <div class="t7-fx-list">${fxObjs.slice(0, 6).map(it => {
            const [lbl, cls] = fxOpMap[it.op] || fxOpMap['+'];
            return `<div class="t7-fx-row" title="${escHtml(it.detail || it.name)}"><span class="t7-fx-op ${cls}">${lbl}</span><span class="t7-fx-nm">[${escHtml(it.cat || 'OP')}] ${escHtml(it.name)}</span></div>`;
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
        structId: p.structId || null, loc: locStr
      });
      const mHtml = ms.length
        ? `<div class="t7-lp-mems">${ms.slice(0, 10).map(m =>
            `<div class="t7-lp-mrow"><span class="t7-lp-mk">.${escHtml(m[0])}</span><span class="t7-lp-mv" title="${escHtml(m[1] + ': ' + m[2])}">${escHtml(m[2] || m[1])}</span></div>`
          ).join('')}${ms.length > 10 ? `<div class="t7-lp-mrow"><span class="t7-lp-mk">…</span><span class="t7-lp-mv">共 ${ms.length} 成员 (双击看全)</span></div>` : ''}</div>`
        : (p.note ? `<div class="t7-lp-mems"><div class="t7-lp-mrow"><span class="t7-lp-mk">用途</span><span class="t7-lp-mv">${escHtml(p.note)}</span></div></div>` : '');
      colHtmlParts.push(`<div class="t7-lp-col" data-lpidx="${idx}" title="单击右栏 · 双击固定">
        <div class="t7-lp-sig-top"><span class="t7-lp-kind ${isSt ? 'is-struct' : 'is-var'}">${isSt ? '入参·结构体' : '入参·变量'}</span></div>
        <div class="t7-lp-sig"><span class="tp">${escHtml(p.type)}</span> <span class="nm">${escHtml(p.name)}</span> = <span class="vl">${escHtml(p.val)}</span></div>
        ${mHtml}
      </div>`);
    });
    (chainData.calleeCalls || []).forEach(c => {
      const idx = inspectEntries.length;
      const argParams = c.args.map(a => ({ name: a.paramName, type: a.type || 'arg', val: a.val, structId: a.structId || null, members: a.members || [] }));
      inspectEntries.push({
        title: `调用实参: ${c.fn}()`,
        pills: [['purple', '高亮行下级调用'], ...(c.loc ? [['blue', c.loc]] : [])],
        desc: c.note || c.sig || `${c.fn}() 调用传入实参及解析值`,
        params: argParams,
        kv: Object.fromEntries(c.args.map(a => [`${a.paramName} (${a.type || 'arg'})`, a.val])),
        structId: (c.args.find(a => a.structId) || {}).structId || null, loc: c.loc || ''
      });
      const argsHtml = c.args.map(a => `<div class="t7-lp-mrow"><span class="t7-lp-mk">${escHtml(a.paramName)}${a.structId ? '📦' : ''}</span><span class="t7-lp-mv" title="${escHtml(a.type + ': ' + a.val)}">${escHtml(a.val)}</span></div>`).join('');
      colHtmlParts.push(`<div class="t7-lp-col" data-lpidx="${idx}" title="高亮行调用实参 · 单击右栏 / 双击固定">
        <div class="t7-lp-sig-top"><span class="t7-lp-kind is-call">调 ${escHtml(c.fn)}() 实参</span></div>
        <div class="t7-lp-sig"><span class="tp">${escHtml(c.args.length)}个实参</span> <span class="nm">${escHtml(c.fn)}</span></div>
        <div class="t7-lp-mems">${argsHtml}</div>
      </div>`);
    });
    (chainData.runtimeStructs || []).forEach(rs => {
      const idx = inspectEntries.length;
      inspectEntries.push({
        title: `本拍结构体: ${rs.title}`,
        pills: [['blue', '结构体状态'], ['amber', `${rs.members.length} 成员`]],
        desc: `当前步读写的 ${rs.title} 成员字段实时值`,
        params: [{ name: rs.structId, type: rs.title, val: `${rs.members.length} 成员`, structId: rs.structId, members: rs.members }],
        kv: Object.fromEntries(rs.members.slice(0, 8).map(m => [`.${m[0]} (${m[1]})`, m[2]])),
        structId: rs.structId, loc: rs.loc || ''
      });
      const ovKeys = Object.keys(rs.overrides || {}).length;
      const mHtml = rs.members.slice(0, 8).map(m => `<div class="t7-lp-mrow"><span class="t7-lp-mk">.${escHtml(m[0])}</span><span class="t7-lp-mv" title="${escHtml(m[1] + ': ' + m[2])}">${escHtml(m[2] || m[1])}</span></div>`).join('');
      colHtmlParts.push(`<div class="t7-lp-col" data-lpidx="${idx}" title="单击同步结构体 · 双击查看全成员">
        <div class="t7-lp-sig-top"><span class="t7-lp-kind is-struct">结构体${ovKeys ? '·已写' + ovKeys + '字段' : ''}</span></div>
        <div class="t7-lp-sig"><span class="tp">struct</span> <span class="nm">${escHtml(rs.structId)}</span></div>
        <div class="t7-lp-mems">${mHtml}</div>
      </div>`);
    });
    if (chainData.activeVars && chainData.activeVars.length) {
      const idx = inspectEntries.length;
      inspectEntries.push({
        title: `本拍变量与宏常量 (${chainData.activeVars.length}项)`,
        pills: [['green', '局部/全局/宏解析值']],
        desc: `${fnDisplay} 高亮执行语句引用的变量、指针与常量定义`,
        kv: Object.fromEntries(chainData.activeVars.map(v => [`${v.sym} (${v.type || 'var'})`, `${v.val}${v.loc ? ' [' + v.loc + ']' : ''}`])),
        loc: srcRec ? `${srcRec.file}:${srcRec.line}-${srcRec.endLine}` : ''
      });
      const vRows = chainData.activeVars.map(v => `<div class="t7-lp-mrow"><span class="t7-lp-mk">${escHtml(v.sym)}</span><span class="t7-lp-mv" title="${escHtml((v.type || '') + ' = ' + (v.val || ''))}">${escHtml(v.val || v.type)}</span></div>`).join('');
      colHtmlParts.push(`<div class="t7-lp-col" data-lpidx="${idx}" title="高亮语句内变量与宏定义实值 · 双击固定">
        <div class="t7-lp-sig-top"><span class="t7-lp-kind is-vars-bag">变量 · 宏 (${chainData.activeVars.length})</span></div>
        <div class="t7-lp-sig"><span class="nm">${escHtml(fnDisplay)} 上下文变量</span></div>
        <div class="t7-lp-mems">${vRows}</div>
      </div>`);
    }
    const colsHtml = colHtmlParts.length ? colHtmlParts.join('') : `<div class="t7-lp-col"><div class="t7-lp-sig"><span class="tp">(void)</span> <span class="nm">${escHtml(fnDisplay)}</span> — 无入参且无局部/调用变量</div></div>`;
    const cSummary = chainData.chainSummary || [];
    const activeNodeIdxNow = beat && beat.activeNodeIdx !== undefined ? beat.activeNodeIdx : 0;
    const chainBarHtml = cSummary.length > 1
      ? `<div class="t7-lp-chainbar" title="调用链各环节参数概览 (结构体/变量 · 点击跳步)">${cSummary.map(cs => {
          const shortNm = cs.label.replace(/^[A-Z]:\s*/, '').replace(/\s*\(.*/, '').slice(0, 18);
          const svTag = (cs.structCount || cs.varCount) ? `${cs.structCount ? cs.structCount + '构' : ''}${cs.structCount && cs.varCount ? '+' : ''}${cs.varCount ? cs.varCount + '变' : ''}` : 'void';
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
      <div class="t7-lp-main">${fxColHtml}<div class="t7-lp-grid">${colsHtml}</div></div>`;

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
          window._showT7Tooltip({ title: `链节点参数: ${cs.label}`, pills: [['blue', `${cs.structCount} 结构体`], ['green', `${cs.varCount} 变量`]], desc: cs.params.length ? '该调用链环节的参数与成员实值' : '此入口签名为 (void)', params: cs.params, loc: srcRec ? `${srcRec.file}:${srcRec.line}` : '' }, ev, false, false);
        });
        el.addEventListener('pointerleave', () => { if (!(bridge.ttPin && bridge.ttPin.pinned) && bridge.tooltipEl) bridge.tooltipEl.style.display = 'none'; });
      }
    });
    card.querySelectorAll('.t7-lp-col[data-lpidx]').forEach(el => {
      const meta = inspectEntries[parseInt(el.dataset.lpidx, 10)];
      if (!meta) return;
      el.addEventListener('click', ev => {
        ev.stopPropagation();
        if (t7ClickTimer) clearTimeout(t7ClickTimer);
        t7ClickTimer = setTimeout(() => { t7ClickTimer = null; inspectMeta(meta, null); }, 185);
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

    // Only auto-promote diffs when the beat didn't specify explicit +/-/~ markers
    if (!hasExplicitDiff) {
      const norm = normShellText(t);
      const extraDirs = window.TAB7_PURE_DIR_HEADERS || [];
      const isPureDirHeader = t === '/dev/' || t === '/sys/class/graphics_class/' || extraDirs.includes(t) || (/^\/(?:dev|sys|proc)\/[\w./-]*\/$/.test(t) && !t.includes(' '));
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

    const shellTitle = sh.title || (chain && chain.shellTitle) || '内核目录树';
    const renderT7ShellNow = () => {
      const PREFABS = window.CodeExplainer3DPrefabs || {};
      const shellPayload = {
        title: shellTitle,
        badge: sh.badge || '运行实态',
        badgeCls: sh.badgeCls || '',
        escHtml,
        sections: [
          { header: '/dev/', lines: (sh.dev || []).map(s => classifyShellLine(s, makePrevSet('dev'), hasExplicitDiff)) },
          { header: '/sys/', lines: (sh.sys || []).map(s => classifyShellLine(s, makePrevSet('sys'), hasExplicitDiff)) },
          { header: '/proc/', lines: (sh.proc || []).map(s => classifyShellLine(s, makePrevSet('proc'), hasExplicitDiff)) }
        ]
      };
      if (PREFABS.mountKernelTreeShell) {
        PREFABS.mountKernelTreeShell(sc, shellPayload);
      } else if (PREFABS.renderKernelStateShellHtml) {
        sc.innerHTML = PREFABS.renderKernelStateShellHtml(shellPayload);
        if (PREFABS.bindKernelStateShellEvents) {
          PREFABS.bindKernelStateShellEvents(sc, renderT7ShellNow);
        }
      }
    };
    renderT7ShellNow();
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
    codeLinesEl.style.maxHeight = t7CodeExpanded ? '250px' : '72px';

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
    const sp = t7ComputedSpan || { minX: -72.0, maxX: 60.0, minY: -28.0, maxY: 22.0, hasExpList: false, hasTwoRowMid: false };
    const listTws = t7StructTowers.filter(t => t.isListNode);

    let camX = (sp.minX + sp.maxX) * 0.5;
    const aspect = (t7Host && t7Host.clientHeight > 0) ? (t7Host.clientWidth / t7Host.clientHeight) : 1.15;
    const halfTan = Math.tan(21.0 * Math.PI / 180.0);
    const spanW = Math.max(96.0, sp.maxX - sp.minX + 12.0);
    const camZHoriz = (spanW * 1.05) / (2.0 * halfTan * Math.max(0.75, aspect));
    const minY = sp.minY !== undefined ? sp.minY : -30.5;
    const maxY = sp.maxY !== undefined ? sp.maxY : 22.0;
    const spanH = Math.max(50.0, maxY - minY + 4.0);
    const viewH = (t7Host && t7Host.clientHeight > 0) ? t7Host.clientHeight : 760;
    const hostRect = t7Host ? t7Host.getBoundingClientRect() : { top: 0, height: viewH };
    const bannerEl = document.getElementById('t7-seq-banner');
    const bannerRect = bannerEl ? bannerEl.getBoundingClientRect() : null;
    const topEdgePx = (bannerRect && bannerRect.height > 0)
      ? Math.max(106, Math.round(bannerRect.bottom - hostRect.top + 16))
      : 122;
    const ovRect = (ovOpen && ov) ? ov.getBoundingClientRect() : null;
    const botEdgePx = (ovRect && ovRect.height > 0)
      ? Math.min(viewH - 40, Math.round(ovRect.top - hostRect.top - 10))
      : (viewH - 16);
    const usablePx = Math.max(200, botEdgePx - topEdgePx);
    const safeFrac = usablePx / viewH;
    const camZVert = (spanH / safeFrac) / (2.0 * halfTan);
    let camZ = Math.max(122.0, camZHoriz, camZVert);
    const visH = 2.0 * halfTan * camZ;
    const midObjY = (minY + maxY) * 0.5;
    const targetCenterPx = 0.5 * (topEdgePx + botEdgePx);
    const normOffsetY = (0.5 * viewH - targetCenterPx) / Math.max(100, 0.5 * viewH);
    let camY = midObjY - normOffsetY * (visH * 0.5);

    if (listTws.length > 0) {
      const lm = getT7ListLayoutMetrics(listTws.length);
      const parentTw = t7StructTowers.find(t => !t.isListNode) || t7StructTowers[0];
      const halfCardU = (lm.cw * 0.5 + 8) / lm.pxPerUnit;
      const lMinX = parentTw ? (parentTw.worldX - halfCardU) : sp.minX;
      const lMaxX = listTws[listTws.length - 1].worldX + halfCardU;
      camX = (lMinX + lMaxX) * 0.5;
      camY = ovOpen ? -2.0 : 0.5;
      camZ = Math.max(camZ, lm.camZ);
    }

    if (!force && (t7UserCameraDirty || (ovOpen === t7CamForCode && Math.abs(t7Camera.position.z - camZ) < 0.6 && Math.abs(t7Controls.target.x - camX) < 0.4))) return;
    t7RefCamZ = camZ;
    t7CamForCode = ovOpen;
    if (t7Camera.far < camZ + 300) {
      t7Camera.far = Math.max(1200, camZ + 400);
      t7Camera.updateProjectionMatrix();
    }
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
    const beatSig = `${curFile ? curFile.id : ''}::${chain.id || curChainId || ''}::${curBeatIdx}`;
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
      (beatArgsVars.calleeCalls || []).forEach(c => { beatVarKv[`下级调用 ${c.fn}()`] = c.args.map(a => `${a.paramName}=${a.val}`).join('; '); });
      (beatArgsVars.runtimeStructs || []).forEach(rs => {
        const ovS = Object.entries(rs.overrides || {}).map(([k, v]) => `.${k}=${v}`).join(', ');
        if (ovS) beatVarKv[`结构体 struct ${rs.structId}`] = `{ ${ovS} }`;
      });
      (beatArgsVars.activeVars || []).slice(0, 6).forEach(v => { beatVarKv[`变量 ${v.sym}`] = `${v.type || ''} = ${v.val}`; });
    }
    const kvParamsList = (beatArgsVars && ((beatArgsVars.calleeCalls || []).length || (beatArgsVars.runtimeStructs || []).length || (beatArgsVars.activeVars || []).length))
      ? beatArgsVars.callerParams
      : params;
    const originKv = (!callerProf)
      ? {}
      : (callerProf.hasUserspaceApp
          ? {
              '上层用户触发 (AST实证)': (callerProf.triggerSteps || []).map(u => u.lbl).join(' → '),
              '跨项目 .so 库链': callerProf.hasSoChain && (callerProf.libs || []).length
                ? callerProf.libs.map(l => (l.badge || l.shortName || '').replace(/\n/g, ' ')).join(' → ')
                : '无中间 .so 跨链（直接调用）'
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
        'AST 上层 callers': (srcRec && srcRec.callers && srcRec.callers.length) ? srcRec.callers.join(' · ') : (callerProf ? callerProf.kind : 'standalone'),
        'AST 直接 calls': (srcRec && srcRec.callees && srcRec.callees.length) ? srcRec.callees.join(', ') : '叶子函数',
        '同台挂载模型': (chain.mountNames || []).join(' + ')
      }, formatParamsForKv(kvParamsList), beatVarKv),
      loc: srcRec ? `${srcRec.file}:${srcRec.line}-${srcRec.endLine}` : (beat.file || ''),
      code: srcRec ? srcRec.lines.map(([ln, c]) => `${ln}: ${c}`).join('\n') : '',
      triggers: '悬停左侧时序调用树叶、左边大纲或下方入参胶囊可随时展开参数成员与实测值；右侧 Shell 绿色/琥珀高亮显示当前执行步增量变化。'
    }, null);
    if (window._t7TickFrame) window._t7TickFrame();
  }

  function selectFile(fileId) {
    stopT7Play();
    const f = FILES.find(x => x.id === fileId);
    if (!f) return;
    ensureFileDirsExpanded(f.path);
    curFileId = f.id;
    curSelectedFn = null;
    curSelectedFnKey = null;
    curDynamicChain = null;
    t7UserCameraDirty = false;
    const defMap = window.TAB7_DEFAULT_CHAIN_MAP || {};
    curChainId = (f.defaultChainId && f.chains && f.chains[f.defaultChainId])
      ? f.defaultChainId
      : ((defMap[f.id] && f.chains && f.chains[defMap[f.id]])
        ? defMap[f.id]
        : (f.outline && f.outline[0] ? f.outline[0].chainId : Object.keys(f.chains)[0]));
    if (f.id === 'drv_c' && f.chains.ch_boot_m199) curChainId = 'ch_boot_m199';
    curBeatIdx = 0;
    t7CodeDismissed = false;
    addT7Log(`切换文件 ${f.path} (ChronoCallTree + 全尺寸复用模型 + Live Shell)`);
    applyBeat(0, null, null);
  }

  function selectOutlineItem(chainId, beatIdx, fnName, fnKey, isExtra) {
    stopT7Play();
    t7CodeDismissed = false;
    if (bridge.tooltipEl && !(bridge.ttPin && bridge.ttPin.pinned)) bridge.tooltipEl.style.display = 'none';
    const f = getCurFile();
    const resolvedFk = fnKey || (f && fnName ? `${f.id}:${fnName}` : null);
    const srcRec = (resolvedFk && FUNCS[resolvedFk]) || null;
    const targetChain = f && f.chains && f.chains[chainId];
    const targetBeat = targetChain && targetChain.beats && targetChain.beats[beatIdx || 0];
    const matchesCuratedBeat = !isExtra && targetBeat && (!resolvedFk || targetBeat.funcKey === resolvedFk);

    if (srcRec && resolvedFk && !matchesCuratedBeat) {
      curDynamicChain = buildDynamicFuncChain(f, srcRec);
      curChainId = curDynamicChain.id;
      curSelectedFn = srcRec.fn;
      curSelectedFnKey = resolvedFk;
      t7UserCameraDirty = false;
      addT7Log(`⚙ AST全函数动态建模 → ${srcRec.fn}() (${curDynamicChain.mountNames.join(' + ')})`);
      applyBeat(0, srcRec.fn, resolvedFk);
      return;
    }

    const wasDynamic = !!curDynamicChain;
    curDynamicChain = null;
    const sameChain = !wasDynamic && (curChainId === chainId);
    if (!sameChain) t7UserCameraDirty = false;
    curChainId = chainId;
    addT7Log(`${sameChain ? '同链聚焦' : '切换调用链'} → ${fnName || chainId}`);
    applyBeat(beatIdx || 0, fnName || null, resolvedFk || null);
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
    const refZ = Math.min(118.0, Math.max(24.0, t7RefCamZ || 112.0));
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
    const cw = Math.max(150, Math.min(340, Math.round(baseRawW * 1.06)));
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
    const cxRaw = (pC.x * 0.5 + 0.5) * w + (t7CardOffsets.params.dx || 0);
    let cyRaw = (-pC.y * 0.5 + 0.5) * h + (t7CardOffsets.params.dy || 0);
    const ov = document.getElementById('t7-code-overlay');
    const ovR = (ov && getComputedStyle(ov).display !== 'none') ? ov.getBoundingClientRect() : null;
    if (ovR && t7Host && (t7CardOffsets.params.dy || 0) === 0) {
      const stR = t7Host.getBoundingClientRect();
      const ovTopRel = ovR.top - stR.top;
      const hh = ch * lpScale * 0.5;
      const untampered = !t7UserCameraDirty && (!t7ParamsGroup || (Math.abs(t7ParamsGroup.position.x) < 0.05 && Math.abs(t7ParamsGroup.position.y) < 0.05));
      if (untampered && ovTopRel - hh - 8 > cyRaw) cyRaw = ovTopRel - hh - 8;
      if (cyRaw + hh > ovTopRel - 6) cyRaw = Math.max(hh + 46, ovTopRel - hh - 6);
    }

    const mX = Math.max(360, cw * lpScale * 0.55 + 40);
    const mY = Math.max(150, ch * lpScale * 0.55 + 40);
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

  function projectT7StructCards() {
    if (!t7StructTowers.length || !t7Camera || !t7Host) return;
    const w = t7Host.clientWidth, h = t7Host.clientHeight;
    const wp = new THREE.Vector3();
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
      const cxRaw = (pvC.x * 0.5 + 0.5) * w + (tw.userDx || 0);
      const cyRaw = (-pvC.y * 0.5 + 0.5) * h + (tw.userDy || 0);
      let cw = tw.userW || Math.max(216, Math.min(242, Math.round(w * 0.145)));
      let ch = tw.userH || 218;
      if (hasExpList && listLm) {
        cw = tw.userW || listLm.cw;
        if (tw.isListNode) {
          ch = tw.userH || (tw.isEllipsis ? 196 : 210);
        } else {
          ch = tw.userH || Math.max(166, Math.min(240, 76 + (tw.fieldCount || 4) * 32));
        }
      } else {
        const needH = Math.min(310, 84 + (tw.fieldCount || 4) * 35);
        ch = tw.userH || Math.max(168, needH);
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
      t7Scene.fog = new THREE.FogExp2(0x050a14, 0.00045);
      t7Camera = new THREE.PerspectiveCamera(42, Math.max(1, t7Host.clientWidth) / Math.max(1, t7Host.clientHeight), 0.1, 1200);
      t7Camera.position.set(-9.8, -2.8, 111.5);
      t7Renderer = new THREE.WebGLRenderer({ antialias: true });
      t7Renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      t7Renderer.setSize(Math.max(1, t7Host.clientWidth), Math.max(1, t7Host.clientHeight));
      t7Host.appendChild(t7Renderer.domElement);

      t7Controls = new THREE.OrbitControls(t7Camera, t7Renderer.domElement);
      t7Controls.enableDamping = true;
      t7Controls.dampingFactor = 0.08;
      t7Controls.target.set(-9.8, -2.8, 0.0);
      t7Controls.addEventListener('start', () => { t7UserCameraDirty = true; });
      t7Renderer.domElement.addEventListener('wheel', () => { t7UserCameraDirty = true; }, { passive: true });

      t7Scene.add(new THREE.AmbientLight(0xf1f5f9, 1.18));
      const key = new THREE.DirectionalLight(0xffffff, 1.25);
      key.position.set(14, 24, 22);
      t7Scene.add(key);
      const grid = new THREE.GridHelper(260, 64, 0x1e3a5f, 0x0f172a);
      grid.position.set(10.0, -39.0, 0);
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
        shellCard.addEventListener('wheel', fwdT7Wheel, { passive: false });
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

      // Drag Params Card header & Code Overlay header cleanly
      const paramsCard = document.getElementById('t7-live-params-card');
      if (paramsCard) {
        paramsCard.addEventListener('wheel', fwdT7Wheel, { passive: false });
        let pDrag = false, px0 = 0, py0 = 0, odx = 0, ody = 0;
        paramsCard.addEventListener('pointerdown', ev => {
          if (!ev.target.closest('.t7-lp-head')) return;
          ev.stopPropagation();
          pDrag = true; px0 = ev.clientX; py0 = ev.clientY;
          odx = t7CardOffsets.params.dx; ody = t7CardOffsets.params.dy;
          try { paramsCard.setPointerCapture(ev.pointerId); } catch (_) {}
        });
        paramsCard.addEventListener('pointermove', ev => {
          if (!pDrag) return;
          t7CardOffsets.params.dx = odx + (ev.clientX - px0);
          t7CardOffsets.params.dy = ody + (ev.clientY - py0);
        });
        paramsCard.addEventListener('pointerup', ev => {
          if (!pDrag) return; pDrag = false;
          try { paramsCard.releasePointerCapture(ev.pointerId); } catch (_) {}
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
        secs.forEach(s => { s.classList.toggle('open', isCurrentlySolo ? true : (s === secEl)); });
        syncAccordionUi();
      }
      document.querySelectorAll('#tab7-left-controls .t7-acc-hdr').forEach(hdr => {
        const sec = hdr.closest('.t7-acc-sec');
        if (!sec) return;
        hdr.addEventListener('click', ev => {
          const soloBtn = ev.target.closest('.t7-acc-solo');
          if (soloBtn) { ev.stopPropagation(); toggleSoloSec(sec); return; }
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
      addT7Log('Tab 7 v43 就绪：全 317 函数动态 3D 建模 + StructTower3D + ArrayCuboidRack3D + Backplane 布线');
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
    if (t7Scene) t7Scene.updateMatrixWorld(true);
    const t7Dist = t7Camera.position.distanceTo(t7Controls.target);
    const refZ = Math.max(80.0, t7RefCamZ || 112.0);
    const baseFit = Math.max(0.68, Math.min(1.0, 120.0 / Math.max(80.0, refZ)));
    const zoomRatio = refZ / Math.max(18.0, t7Dist);
    const t7Zoom = zoomRatio <= 1.03 ? baseFit : Math.min(2.15, baseFit * Math.pow(zoomRatio, 0.78));
    t7Layer.style.setProperty('--lbl-zoom', t7Zoom.toFixed(3));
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
    const f = Math.max(0.15, Math.min(4.5, factor || 1));
    t7UserCameraDirty = true;
    const tgt = t7Controls.target;
    const tx = focusX !== undefined ? focusX : tgt.x;
    const ty = focusY !== undefined ? focusY : tgt.y;
    const prevDamp = t7Controls.enableDamping;
    t7Controls.enableDamping = false;
    t7Controls.target.set(tx, ty, 0.0);
    t7Camera.position.set(tx, ty, Math.max(14, (t7RefCamZ || 112) / f));
    t7Controls.update();
    t7Controls.enableDamping = prevDamp;
    if (window._t7TickFrame) window._t7TickFrame();
    return {
      camZ: t7Camera.position.z,
      refCamZ: t7RefCamZ,
      lblZoom: parseFloat(t7Layer.style.getPropertyValue('--lbl-zoom')) || 1
    };
  };
  window._t7GetZoomMetrics = () => {
    const out = {
      refCamZ: t7RefCamZ,
      curCamZ: t7Camera ? t7Camera.position.z : null,
      lblZoom: parseFloat(t7Layer.style.getPropertyValue('--lbl-zoom')) || 1
    };
    const rectW = sel => {
      const el = document.querySelector(sel);
      if (!el || getComputedStyle(el).display === 'none') return null;
      return Math.round(el.getBoundingClientRect().width);
    };
    out.shCardW = rectW('#t7-shell-card');
    out.lpCardW = rectW('#t7-live-params-card');
    out.stCardW = rectW('#t7-struct-layer .t7-struct-card');
    out.scales = {
      sh: t7ShellMesh ? getT7CardZoomScale(t7ShellMesh.getWorldPosition(new THREE.Vector3())) : null,
      lp: t7ParamsMesh ? getT7CardZoomScale(t7ParamsMesh.getWorldPosition(new THREE.Vector3())) : null,
      st: (t7StructTowers[0] && t7StructTowers[0].tG) ? t7StructTowers[0].lastZoomK : null
    };
    return out;
  };
  window._auditTab7Layout = () => {
    if (!t7Booted) return null;
    if (window._t7TickFrame) window._t7TickFrame();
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

    const visStructCards = t7StructLayer
      ? Array.from(t7StructLayer.querySelectorAll('.t7-struct-card'))
        .filter(c => getComputedStyle(c).display !== 'none')
        .map(c => ({ id: c.dataset.structId + '@' + c.dataset.colIdx, isList: c.dataset.listNode === '1', isEl: c.dataset.ellipsis === '1', r: c.getBoundingClientRect() }))
      : [];
    const rectHit = (a, b, pad) => a && b && a.left < b.right - pad && a.right > b.left + pad && a.top < b.bottom - pad && a.bottom > b.top + pad;
    const structCardOverlaps = [];
    for (let i = 0; i < visStructCards.length; i++) {
      for (let j = i + 1; j < visStructCards.length; j++) {
        if (rectHit(visStructCards[i].r, visStructCards[j].r, 1)) structCardOverlaps.push([visStructCards[i].id, visStructCards[j].id]);
      }
      if (rectHit(visStructCards[i].r, cr, 1)) structCardOverlaps.push([visStructCards[i].id, 'code-overlay']);
      if (rectHit(visStructCards[i].r, sr, 1)) structCardOverlaps.push([visStructCards[i].id, 'shell-card']);
      if (rectHit(visStructCards[i].r, pr, 1)) structCardOverlaps.push([visStructCards[i].id, 'params-card']);
      if (visStructCards[i].r.top < banBot - 1) structCardOverlaps.push([visStructCards[i].id, 'banner-top']);
    }

    const interModelOverlaps = [];
    const bayBoxes = t7MountedBays
      .filter(b => b && b.group && b.id !== 'solist')
      .map(b => ({ id: b.id, box: new THREE.Box3().setFromObject(b.group) }));
    for (let i = 0; i < bayBoxes.length; i++) {
      for (let j = i + 1; j < bayBoxes.length; j++) {
        const a = bayBoxes[i], b = bayBoxes[j];
        if (a.box.min.x < b.box.max.x - 0.25 && a.box.max.x > b.box.min.x + 0.25 &&
            a.box.min.y < b.box.max.y - 0.25 && a.box.max.y > b.box.min.y + 0.25) {
          interModelOverlaps.push([a.id, b.id]);
        }
      }
    }

    let minTubeZ = 0, maxTubeMidZ = -999;
    if (t7PipeGroup) {
      t7PipeGroup.children.forEach(c => {
        if (c.userData && typeof c.userData.midZ === 'number') {
          minTubeZ = Math.min(minTubeZ, c.userData.midZ);
          maxTubeMidZ = Math.max(maxTubeMidZ, c.userData.midZ);
        }
      });
    }

    return {
      booted: t7Booted,
      curFileId, curChainId, curBeatIdx,
      isDynamicChain: !!(ch && ch.isDynamic),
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
      structCardCount: t7StructLayer ? t7StructLayer.querySelectorAll('.t7-struct-card').length : 0,
      structIds: t7StructLayer ? Array.from(t7StructLayer.querySelectorAll('.t7-struct-card')).map(c => c.dataset.structId) : [],
      expandedStructDeps: t7ExpandedDeps.map(d => ({ parentColIdx: d.parentColIdx, fieldName: d.fieldName, childStructId: d.depSpec && d.depSpec.structId })),
      listRailCount: t7ListRails.length,
      structCardOverlaps,
      interModelOverlaps,
      arrayCellCount: rects.filter(r => r.id.startsWith('t7_chrdevs') || r.id.startsWith('t7_arrtbl')).length,
      procSysNodes: rects.filter(r => r.id.startsWith('t7_ps_')).length,
      objectLedgerNodes: rects.filter(r => r.id.startsWith('t7_obj_')).length,
      shellTreeRows: sc ? sc.querySelectorAll('.t4-tree-row').length : 0,
      pipeCount: t7PipeSpecs.length,
      minTubeZ,
      maxTubeMidZ: maxTubeMidZ === -999 ? 0 : maxTubeMidZ,
      lblZoom: parseFloat(t7Layer.style.getPropertyValue('--lbl-zoom')) || 1,
      shellDiffCount: shellAddCount + shellModCount + shellDelCount,
      shellAddCount, shellModCount, shellDelCount,
      totalVisible: rects.length,
      clipped: rects.filter(r => !r.inVp).map(r => r.id),
      overlaps, shellOverlaps, paramsOverlaps, codeOverlaps,
      shellHasDollar: sc ? sc.innerText.includes('$') : false
    };
  };
})();
