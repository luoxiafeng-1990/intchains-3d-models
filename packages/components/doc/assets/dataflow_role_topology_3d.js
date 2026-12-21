/* ============================================================================
 * dataflow_role_topology_3d.js — M17: DataflowRoleTopology3D Controller
 * Drop-in Macro Architecture & Dataflow-Role Topology 3D Engine (three@0.147.0).
 *
 * Uses window.CodeExplainer3DPrefabs.buildMatureDataflowRoleTopology3D() and
 * reads window.DATAFLOW_TOPOLOGY_DATA = {
 *   nodeInfo: { [id]: { title, role, file, desc, bullets[] } },
 *   matrices: [ { id, title, mode: 'single'|'multi', showWhenGraphs?:[], options:[{id,label,pillClass}] } ],
 *   taxonomies: [ { id, title, pillClass, items:[{ nodeId, label }] } ],
 *   graphs: {
 *     [graphId]: {
 *       tabLabel, cam:[x,y,z], target:[x,y,z], sched,
 *       examples, truth, structSummary, beats:[{title,focus[],desc}],
 *       buildScene(state, meta) -> { boundaries, sources, roles, pipes }
 *     }
 *   }
 * };
 * ============================================================================ */
(function (global) {
  'use strict';

  function mountDataflowRoleTopology3D(userOpts) {
    const opts = userOpts || {};
    const DATA = opts.data || global.DATAFLOW_TOPOLOGY_DATA;
    const PREFABS = global.CodeExplainer3DPrefabs || {};
    if (!DATA || !DATA.graphs || typeof PREFABS.buildMatureDataflowRoleTopology3D !== 'function') {
      return null;
    }

    const container = document.getElementById(opts.containerId || 'canvas-container');
    const labelsLayer = document.getElementById(opts.labelsLayerId || 'labels-layer');
    const leaderSvg = document.getElementById(opts.leaderSvgId || 'leader-svg');
    if (!container || !labelsLayer || !leaderSvg) return null;

    const NODE_INFO = DATA.nodeInfo || {};
    const GRAPHS = DATA.graphs || {};
    const graphKeys = Object.keys(GRAPHS);
    if (!graphKeys.length) return null;

    const state = {
      graph: opts.initialGraph && GRAPHS[opts.initialGraph] ? opts.initialGraph : graphKeys[0],
      matrixState: {},
      playing: opts.autoplay !== false,
      showLabels: true,
      beatIdx: 0,
      lastBeatTime: 0,
      userCameraDirty: false
    };

    (DATA.matrices || []).forEach(m => {
      if (m.mode === 'multi') {
        state.matrixState[m.id] = new Set(m.defaultSelected || (m.options[0] ? [m.options[0].id] : []));
      } else {
        state.matrixState[m.id] = m.defaultSelected || (m.options[0] ? m.options[0].id : '');
      }
    });

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060913);
    scene.fog = new THREE.FogExp2(0x060913, 0.0065);

    const w0 = container.clientWidth || window.innerWidth;
    const h0 = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(45, w0 / Math.max(1, h0), 0.1, 350);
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

    scene.add(new THREE.AmbientLight(0xffffff, 0.82));
    const dirLight = new THREE.DirectionalLight(0xe0f2fe, 0.88);
    dirLight.position.set(16, 28, 22);
    scene.add(dirLight);

    const gridHelper = new THREE.GridHelper(96, 48, 0x1e293b, 0x0f172a);
    gridHelper.position.y = -2.4;
    scene.add(gridHelper);

    const graphGroup = new THREE.Group();
    scene.add(graphGroup);

    let builtTopology = null;
    let labelEntries = [];

    function escHtml(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[c]));
    }

    function selectNode(nodeId) {
      const info = NODE_INFO[nodeId];
      if (!info) return;
      const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
      setTxt('insp-title', info.title || nodeId);
      setTxt('insp-role', info.role || '');
      setTxt('insp-file', info.file || '');
      setTxt('insp-desc', info.desc || '');
      const ul = document.getElementById('insp-list');
      if (ul) {
        ul.innerHTML = (info.bullets || []).map(b => `<li>${escHtml(b)}</li>`).join('');
      }
    }

    function clearScene() {
      while (graphGroup.children.length > 0) graphGroup.remove(graphGroup.children[0]);
      labelsLayer.innerHTML = '';
      leaderSvg.innerHTML = '';
      labelEntries = [];
      builtTopology = null;
    }

    function registerLabel(entryCfg) {
      const el = document.createElement('div');
      el.className = 'node-label' + (entryCfg.extraCls ? ' ' + entryCfg.extraCls : '');
      el.dataset.nodeId = entryCfg.id;
      const sub0 = String(entryCfg.sub || '').split('\n')[0];
      el.innerHTML = `${escHtml(entryCfg.title)}<span class="sub">${escHtml(sub0)}</span>`;
      if (!entryCfg.isZone) {
        el.addEventListener('click', (e) => { e.stopPropagation(); selectNode(entryCfg.id); });
      }
      labelsLayer.appendChild(el);

      const ns = 'http://www.w3.org/2000/svg';
      const lineEl = document.createElementNS(ns, 'line');
      const dotEl = document.createElementNS(ns, 'circle');
      dotEl.setAttribute('r', '3.2');
      leaderSvg.appendChild(lineEl);
      leaderSvg.appendChild(dotEl);

      if (entryCfg.isZone) {
        labelEntries.push({
          id: entryCfg.id,
          el,
          lineEl,
          dotEl,
          mesh: null,
          anchorWorldDirect: entryCfg.anchorWorldDirect,
          labelWorld: entryCfg.labelWorld
        });
      } else {
        const labelSide = entryCfg.labelSide !== undefined ? entryCfg.labelSide : 1;
        const dyWorld = labelSide >= 0 ? entryCfg.topY : entryCfg.botY;
        const tier = Math.max(1, Math.abs(labelSide));
        const yOffWorld = labelSide >= 0
          ? (entryCfg.topY + 0.95 + (tier - 1) * 2.15)
          : (entryCfg.botY - 0.90 - (tier - 1) * 2.15);
        const pos = entryCfg.pos || [0, 0, 0];
        labelEntries.push({
          id: entryCfg.id,
          el,
          lineEl,
          dotEl,
          mesh: entryCfg.mesh,
          labelSide,
          anchorLocal: new THREE.Vector3(0, dyWorld, 0),
          labelWorld: new THREE.Vector3(pos[0], pos[1] + yOffWorld, pos[2] + (labelSide < 0 ? 0.35 : 0))
        });
      }
    }

    function renderStaticPanels() {
      const tabsEl = document.getElementById('graph-tabs');
      if (tabsEl && !tabsEl.dataset.dfBound) {
        tabsEl.innerHTML = graphKeys.map((gk, idx) =>
          `<button class="tab-btn${gk === state.graph ? ' active' : ''}" data-graph="${escHtml(gk)}">${escHtml(GRAPHS[gk].tabLabel || `${idx + 1}. ${gk}`)}</button>`
        ).join('');
        tabsEl.querySelectorAll('.tab-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            tabsEl.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.graph = btn.dataset.graph;
            state.userCameraDirty = false;
            rebuildGraphScene();
          });
        });
        tabsEl.dataset.dfBound = '1';
      }

      const matHost = document.getElementById('df-matrices');
      if (matHost) {
        matHost.innerHTML = '';
        (DATA.matrices || []).forEach(m => {
          if (Array.isArray(m.showWhenGraphs) && !m.showWhenGraphs.includes(state.graph)) return;
          const sec = document.createElement('div');
          sec.className = 'panel-sec';
          sec.innerHTML = `<h2>${escHtml(m.title)}</h2><div class="pill-grid"></div>`;
          const grid = sec.querySelector('.pill-grid');
          m.options.forEach(opt => {
            const pill = document.createElement('span');
            const isActive = m.mode === 'multi'
              ? state.matrixState[m.id].has(opt.id)
              : state.matrixState[m.id] === opt.id;
            pill.className = `pill ${opt.pillClass || (m.mode === 'multi' ? 'pill-companion' : 'pill-driver')}${isActive ? ' active' : ''}`;
            pill.textContent = opt.label;
            pill.addEventListener('click', () => {
              if (m.mode === 'multi') {
                const set = state.matrixState[m.id];
                if (set.has(opt.id)) {
                  if (set.size > 1) set.delete(opt.id);
                } else {
                  set.add(opt.id);
                }
              } else {
                state.matrixState[m.id] = opt.id;
              }
              rebuildGraphScene();
            });
            grid.appendChild(pill);
          });
          matHost.appendChild(sec);
        });
      }

      const taxHost = document.getElementById('df-taxonomies');
      if (taxHost && !taxHost.dataset.dfBound) {
        taxHost.innerHTML = '';
        (DATA.taxonomies || []).forEach(tx => {
          const sec = document.createElement('div');
          sec.className = 'panel-sec';
          sec.innerHTML = `<h2>${escHtml(tx.title)}</h2><div class="pill-grid"></div>`;
          const grid = sec.querySelector('.pill-grid');
          (tx.items || []).forEach(item => {
            const pill = document.createElement('span');
            pill.className = `pill ${tx.pillClass || 'pill-src'}`;
            pill.dataset.node = item.nodeId;
            pill.textContent = item.label;
            pill.addEventListener('click', () => selectNode(item.nodeId));
            grid.appendChild(pill);
          });
          taxHost.appendChild(sec);
        });
        taxHost.dataset.dfBound = '1';
      }
    }

    function renderBeatSteps() {
      const el = document.getElementById('beat-steps');
      if (!el) return;
      const beats = (GRAPHS[state.graph] && GRAPHS[state.graph].beats) || [];
      el.innerHTML = '';
      beats.forEach((b, idx) => {
        const div = document.createElement('div');
        div.className = 'beat-pill' + (idx === state.beatIdx ? ' active' : '');
        div.innerHTML = `<span class="b-idx">B${idx + 1}</span>${escHtml((b.title || '').replace(/^\d+\.\s*/, ''))}<br><span style="color:#94a3b8;font-size:9px">${escHtml(b.desc || '')}</span>`;
        div.addEventListener('click', () => {
          state.beatIdx = idx;
          state.playing = false;
          const playBtn = document.getElementById('btn-play');
          if (playBtn) playBtn.textContent = '▶ 自动流转';
          renderBeatSteps();
          syncBeatHighlight();
        });
        el.appendChild(div);
      });
    }

    function syncBeatHighlight() {
      const beats = (GRAPHS[state.graph] && GRAPHS[state.graph].beats) || [];
      const curBeat = beats[state.beatIdx] || { focus: [] };
      const focusSet = new Set(curBeat.focus || []);
      if (builtTopology) builtTopology.syncBeat(focusSet, state.beatIdx);
      labelsLayer.querySelectorAll('.node-label').forEach(el => {
        el.classList.toggle('focused', focusSet.has(el.dataset.nodeId));
      });
    }

    function syncHudBounds() {
      const topBar = document.getElementById('top-bar');
      const botBar = document.getElementById('bottom-bar');
      const topY = (topBar ? topBar.offsetTop + topBar.offsetHeight : 82) + 8;
      const botH = (botBar ? botBar.offsetHeight : 64) + 18;
      const maxH = Math.max(200, (container.clientHeight || window.innerHeight) - topY - botH);
      ['left-panel', 'right-panel'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.style.top = `${topY}px`;
          el.style.maxHeight = `${maxH}px`;
        }
      });
    }

    function rebuildGraphScene() {
      clearScene();
      renderStaticPanels();

      const meta = GRAPHS[state.graph];
      if (!state.userCameraDirty && meta.cam && meta.target) {
        camera.position.set(meta.cam[0], meta.cam[1], meta.cam[2]);
        controls.target.set(meta.target[0], meta.target[1], meta.target[2]);
        controls.update();
      }

      const schedBadge = document.getElementById('sched-badge');
      if (schedBadge) schedBadge.textContent = meta.sched || '';
      const truthBox = document.getElementById('truth-box');
      if (truthBox) truthBox.innerHTML = meta.truth || '';

      const sceneSpec = typeof meta.buildScene === 'function'
        ? meta.buildScene(state, meta)
        : (meta.scene || {});

      const cliBox = document.getElementById('cli-example');
      if (cliBox) {
        cliBox.textContent = typeof sceneSpec.cliExample === 'string'
          ? sceneSpec.cliExample
          : (typeof meta.examples === 'string' ? meta.examples : (meta.examples && meta.examples._all) || '');
      }
      const structBox = document.getElementById('graph-struct-box');
      if (structBox) {
        structBox.textContent = sceneSpec.structSummary || meta.structSummary || '';
      }

      const activeSourceIds = new Set(
        (sceneSpec.sources || []).filter(s => s.active !== false).map(s => s.id)
      );
      document.querySelectorAll('.pill-src').forEach(p => {
        p.classList.toggle('active', activeSourceIds.has(p.dataset.node));
      });

      const builder = sceneSpec.viewKind === 'concurrency' && typeof PREFABS.buildMatureConcurrencyLockSwimlane3D === 'function'
        ? PREFABS.buildMatureConcurrencyLockSwimlane3D
        : (sceneSpec.viewKind === 'lifecycle' && typeof PREFABS.buildMatureLifecycleStateMachine3D === 'function'
          ? PREFABS.buildMatureLifecycleStateMachine3D
          : PREFABS.buildMatureDataflowRoleTopology3D);

      builtTopology = builder(graphGroup, sceneSpec, registerLabel);

      const beats = meta.beats || [];
      if (state.beatIdx >= beats.length) state.beatIdx = 0;
      renderBeatSteps();
      syncBeatHighlight();
      syncHudBounds();
    }

    const playBtn = document.getElementById('btn-play');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        state.playing = !state.playing;
        playBtn.textContent = state.playing ? '⏸ 暂停流转' : '▶ 自动流转';
      });
    }
    const labelsBtn = document.getElementById('btn-labels');
    if (labelsBtn) {
      labelsBtn.addEventListener('click', () => {
        state.showLabels = !state.showLabels;
        labelsBtn.textContent = state.showLabels ? '🏷️ 浮标: 开' : '🏷️ 浮标: 关';
        labelsLayer.style.display = state.showLabels ? 'block' : 'none';
        leaderSvg.style.display = state.showLabels ? 'block' : 'none';
      });
    }
    const resetCamBtn = document.getElementById('btn-reset-cam');
    if (resetCamBtn) {
      resetCamBtn.addEventListener('click', () => {
        const m = GRAPHS[state.graph];
        state.userCameraDirty = false;
        if (m && m.cam && m.target) {
          camera.position.set(m.cam[0], m.cam[1], m.cam[2]);
          controls.target.set(m.target[0], m.target[1], m.target[2]);
          controls.update();
        }
      });
    }

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    renderer.domElement.addEventListener('click', (event) => {
      if (!builtTopology) return;
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(builtTopology.interactiveMeshes);
      if (hits.length > 0 && hits[0].object.userData.nodeId) {
        selectNode(hits[0].object.userData.nodeId);
      }
    });

    window.addEventListener('resize', () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      syncHudBounds();
    });

    const tmpWorld = new THREE.Vector3();
    const tmpAnchor = new THREE.Vector3();

    function projectLabels() {
      if (!state.showLabels) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const gm = GRAPHS[state.graph] || {};
      const refD = (gm.cam && gm.target)
        ? Math.hypot(gm.cam[0] - gm.target[0], gm.cam[1] - gm.target[1], gm.cam[2] - gm.target[2])
        : 28.0;
      const curD = camera.position.distanceTo(controls.target);
      const lz = Math.max(0.72, Math.min(2.05, Math.pow(refD / Math.max(6, curD), 0.72)));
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
        entry.el.style.transform = (entry.labelSide !== undefined && entry.labelSide < 0)
          ? 'translate(-50%, 0%)'
          : 'translate(-50%, -100%)';

        if (entry.mesh) {
          entry.mesh.getWorldPosition(tmpAnchor).add(entry.anchorLocal);
        } else {
          tmpAnchor.copy(entry.anchorWorldDirect);
        }
        tmpAnchor.project(camera);
        const ax = (tmpAnchor.x * 0.5 + 0.5) * w;
        const ay = (-tmpAnchor.y * 0.5 + 0.5) * h;

        const isLit = entry.el.classList.contains('focused');
        entry.lineEl.style.display = 'block';
        entry.dotEl.style.display = 'block';
        entry.lineEl.setAttribute('x1', ax.toFixed(1));
        entry.lineEl.setAttribute('y1', ay.toFixed(1));
        entry.lineEl.setAttribute('x2', sx.toFixed(1));
        entry.lineEl.setAttribute('y2', sy.toFixed(1));
        entry.lineEl.setAttribute('stroke', isLit ? '#fbbf24' : 'rgba(56, 189, 248, 0.7)');
        entry.lineEl.setAttribute('stroke-width', isLit ? '2.0' : '1.2');
        entry.dotEl.setAttribute('cx', ax.toFixed(1));
        entry.dotEl.setAttribute('cy', ay.toFixed(1));
        entry.dotEl.setAttribute('fill', isLit ? '#fde047' : '#38bdf8');
      });
    }

    function animate(now) {
      requestAnimationFrame(animate);
      controls.update();

      const tSec = now * 0.001;
      if (builtTopology) builtTopology.stepAnim(tSec);

      if (state.playing && now - state.lastBeatTime > 1700) {
        state.lastBeatTime = now;
        const beats = (GRAPHS[state.graph] && GRAPHS[state.graph].beats) || [];
        if (beats.length) {
          state.beatIdx = (state.beatIdx + 1) % beats.length;
          renderBeatSteps();
          syncBeatHighlight();
        }
      }
      projectLabels();
      renderer.render(scene, camera);
    }

    const qp = new URLSearchParams(window.location.search || '');
    const qGraph = qp.get('graph');
    if (qGraph && GRAPHS[qGraph]) state.graph = qGraph;
    syncHudBounds();
    rebuildGraphScene();

    const qStep = qp.get('step');
    if (qStep !== null && qStep !== '') {
      const beats = (GRAPHS[state.graph] && GRAPHS[state.graph].beats) || [];
      const sn = Math.max(0, Math.min(beats.length - 1, parseInt(qStep, 10) || 0));
      state.beatIdx = sn;
      state.playing = false;
      if (playBtn) playBtn.textContent = '▶ 自动流转';
      renderBeatSteps();
      syncBeatHighlight();
    }

    projectLabels();
    renderer.render(scene, camera);
    requestAnimationFrame(animate);

    global._auditDataflowLayout = function () {
      const cRect = container.getBoundingClientRect();
      const boxes = [];
      const clipped = [];
      labelsLayer.querySelectorAll('.node-label').forEach(el => {
        if (el.style.display === 'none') return;
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) return;
        const id = el.dataset.nodeId || el.textContent.slice(0, 24);
        if (r.left < cRect.left - 1 || r.right > cRect.right + 1 || r.top < cRect.top - 1 || r.bottom > cRect.bottom + 1) {
          clipped.push({ id, left: Math.round(r.left - cRect.left), right: Math.round(r.right - cRect.left), top: Math.round(r.top - cRect.top), bottom: Math.round(r.bottom - cRect.top) });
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
      const hudBoxes = ['top-bar', 'bottom-bar', 'left-panel', 'right-panel']
        .map(id => document.getElementById(id))
        .filter(el => el && el.offsetParent !== null)
        .map(el => ({ id: el.id, rect: el.getBoundingClientRect() }));
      const hudOverlaps = [];
      boxes.forEach(b => {
        hudBoxes.forEach(h => {
          const ox = Math.min(b.rect.right, h.rect.right) - Math.max(b.rect.left, h.rect.left);
          const oy = Math.min(b.rect.bottom, h.rect.bottom) - Math.max(b.rect.top, h.rect.top);
          if (ox > 6 && oy > 6) {
            hudOverlaps.push({ label: b.id, hud: h.id, ox: Math.round(ox), oy: Math.round(oy) });
          }
        });
      });
      return {
        graph: state.graph,
        beatIdx: state.beatIdx,
        labelCount: boxes.length,
        poolCount: builtTopology ? builtTopology.poolSlotGroups.length : 0,
        clipped,
        overlaps,
        hudOverlaps
      };
    };

    return {
      state,
      rebuildGraphScene,
      selectNode,
      setGraph: (gid) => {
        if (!GRAPHS[gid]) return;
        state.graph = gid;
        state.userCameraDirty = false;
        rebuildGraphScene();
      }
    };
  }

  global.mountDataflowRoleTopology3D = mountDataflowRoleTopology3D;

  if (typeof document !== 'undefined' && global.DATAFLOW_TOPOLOGY_DATA && !global.DATAFLOW_TOPOLOGY_MANUAL_MOUNT) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => mountDataflowRoleTopology3D());
    } else {
      mountDataflowRoleTopology3D();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
