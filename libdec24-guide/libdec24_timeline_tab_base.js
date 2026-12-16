/* Unified Canonical 1:1 Timeline + Sub-Beat + 4-Zone 3D Stage Engine for Tabs 1..4 */
(() => {
  'use strict';

  function createTimelineSceneTab(cfg) {
    const P = window.CodeExplainer3DPrefabs;
    const APP = window.LIBDEC24_APP;
    const B = window.DMA_HEAP_3D_BRIDGE;
    const esc = B.escHtml;

    const host = document.getElementById(cfg.hostId);
    const labelLayer = document.getElementById(cfg.labelLayerId);
    const leaderSvg = document.getElementById(cfg.leaderSvgId);
    const shellCard = document.getElementById(cfg.shellCardId);
    const overlay = document.getElementById(cfg.codeOverlayId);
    const captionEl = document.getElementById(cfg.captionId);
    const statusEl = document.getElementById(cfg.statusId);

    if (!host) return null;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050a14);
    scene.fog = new THREE.FogExp2(0x050a14, 0.0011);

    const w0 = Math.max(1, host.clientWidth || 900);
    const h0 = Math.max(1, host.clientHeight || 600);
    const camera = new THREE.PerspectiveCamera(42, w0 / h0, 0.1, 260);
    const baseCam = cfg.baseCam || { x: 0.4, y: 1.5, z: 54.0, tx: 0.4, ty: 1.2, tz: 0 };
    camera.position.set(baseCam.x, baseCam.y, baseCam.z);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w0, h0);
    host.appendChild(renderer.domElement);

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.target.set(baseCam.tx, baseCam.ty, baseCam.tz);
    controls.update();
    let userCameraDirty = false;
    controls.addEventListener('start', () => { userCameraDirty = true; });
    renderer.domElement.addEventListener('wheel', () => { userCameraDirty = true; }, { passive: true });

    scene.add(new THREE.AmbientLight(0xf1f5f9, 1.16));
    const dl = new THREE.DirectionalLight(0xffffff, 1.25);
    dl.position.set(16, 26, 24);
    scene.add(dl);
    const grid = new THREE.GridHelper(86, 42, 0x1e3a5f, 0x0f172a);
    grid.position.set(0, -15.2, 0);
    scene.add(grid);

    const rootGroup = new THREE.Group();
    const baysGroup = new THREE.Group();
    const pipeGroup = new THREE.Group();
    rootGroup.add(baysGroup);
    rootGroup.add(pipeGroup);
    scene.add(rootGroup);

    const proj = APP.createStageProjector(host, labelLayer, leaderSvg, camera, {
      target: controls.target,
      refDist: Math.max(8, camera.position.distanceTo(controls.target)),
      onWheel: () => { userCameraDirty = true; }
    });
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    let interactables = [];
    let shellSlabMesh = null;
    let curStepIdx = cfg.steps.length - 1; // Panorama default
    let curBeatIdx = 0;
    let isPanorama = true;
    let playTimer = null;
    let activeFocusSet = null;
    let userClosedOverlay = false;

    function disposeGroup(g) {
      while (g.children.length > 0) {
        const c = g.children[0];
        g.remove(c);
        if (c.children && c.children.length) disposeGroup(c);
        if (c.geometry) c.geometry.dispose();
        if (c.material) {
          if (Array.isArray(c.material)) c.material.forEach(m => m.dispose());
          else c.material.dispose();
        }
      }
    }

    function applyFocusSet(idSet) {
      activeFocusSet = idSet && idSet.size ? idSet : null;
      proj.entries.forEach(e => {
        if (!activeFocusSet) {
          e.el.classList.remove('chain-lit', 'chain-dim');
        } else if (activeFocusSet.has(e.id)) {
          e.el.classList.add('chain-lit');
          e.el.classList.remove('chain-dim');
        } else {
          e.el.classList.add('chain-dim');
          e.el.classList.remove('chain-lit');
        }
      });
      const clearBtn = document.getElementById(cfg.clearBtnId || 'btn-hud-clear');
      if (clearBtn && cfg.tabNum === 1) clearBtn.style.display = activeFocusSet ? 'inline-block' : 'none';
    }

    function addLabelAndTrack(mesh, txt, cls, meta, opts = {}) {
      const m = meta ? Object.assign({}, meta) : null;
      if (m && !m.structId && opts.defaultStructId) m.structId = opts.defaultStructId;
      if (opts.isCdev && m) { m.isCdev = true; m.cdevKey = opts.cdevKey || 'hantrodec'; }
      const origClick = opts.onClick;
      const rec = proj.addLabel(`t${cfg.tabNum}`, mesh, txt, cls, m, Object.assign({}, opts, {
        onClick: () => {
          if (typeof origClick === 'function') origClick();
          else if (opts.chainIds && opts.chainIds.length) applyFocusSet(new Set(opts.chainIds));
          else if (opts.nodeId) applyFocusSet(new Set([opts.nodeId]));
        }
      }));
      if (mesh && m) {
        mesh.userData._tabMeta = m;
        mesh.userData._tabRec = rec;
        interactables.push(mesh);
      }
      return rec;
    }

    function makeArchedPipe(mA, mB, col = 0x38bdf8, radius = 0.055, arch = 2.4) {
      if (!mA || !mB) return;
      const p1 = new THREE.Vector3(), p2 = new THREE.Vector3();
      mA.getWorldPosition(p1);
      mB.getWorldPosition(p2);
      if (p1.distanceTo(p2) < 0.2) return;
      const s1 = p1.clone(); s1.z = Math.min(s1.z, -0.35);
      const s2 = p2.clone(); s2.z = Math.min(s2.z, -0.35);
      const mid = new THREE.Vector3().lerpVectors(s1, s2, 0.5);
      mid.z = Math.min(s1.z, s2.z) - Math.max(1.20, Math.abs(arch || 1.6) * 0.72);
      mid.y += Math.abs(arch || 1.6) * 0.14;
      const curve = new THREE.CatmullRomCurve3([p1, s1, mid, s2, p2]);
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 26, radius, 8, false),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.72, transparent: true, opacity: 0.88 })
      );
      pipeGroup.add(tube);
      const tan = curve.getTangent(0.92).normalize();
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(radius * 2.9, radius * 7.2, 10),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.75 })
      );
      cone.position.copy(curve.getPoint(0.92));
      cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
      pipeGroup.add(cone);
    }

    function updateShellCard(sh) {
      if (!shellCard || !P || !P.renderKernelStateShellHtml) return;
      const s = sh || { badge: '运行态', dev: [], sys: [], proc: [] };
      const secs = [
        { header: '/dev/', lines: (s.dev || []).map(l => classifyLine(l)) },
        { header: '/sys/', lines: (s.sys || []).map(l => classifyLine(l)) },
        { header: '/proc/', lines: (s.proc || []).map(l => classifyLine(l)) },
        ...(s.tmp && s.tmp.length ? [{ header: '/tmp/', lines: s.tmp.map(l => classifyLine(l)) }] : [])
      ];
      shellCard.innerHTML = P.renderKernelStateShellHtml({
        title: s.title || 'Linux 文件树',
        badge: s.badge || '',
        badgeCls: s.badgeCls || '',
        shellKey: `t${cfg.tabNum}_shell`,
        sections: secs,
        escHtml: esc
      });
      if (P.mountKernelTreeShell) {
        P.mountKernelTreeShell(shellCard, () => updateShellCard(sh));
      }
    }

    function classifyLine(raw) {
      const s = String(raw || '');
      const t = s.trim();
      if (t.startsWith('+')) return [s, 't4-sh-line t4-sh-add'];
      if (t.startsWith('~')) return [s, 't4-sh-line t4-sh-mod'];
      if ((t.startsWith('-') && !t.startsWith('---')) || t.startsWith('!')) return [s, 't4-sh-line t4-sh-del'];
      if (t.includes('尚未') || t.includes('等待') || t.includes('0 ') || t.includes('无变更') || t.includes('空')) {
        return [s, 't4-sh-line t4-sh-dim'];
      }
      return [s, 't4-sh-line'];
    }

    function computeFitCam(showingOverlay) {
      const w = Math.max(1, host.clientWidth || 900);
      const h = Math.max(1, host.clientHeight || 600);
      const aspect = Math.max(0.55, w / h);
      const vTan = Math.tan((42 * 0.5) * Math.PI / 180);
      const worldHalfW = cfg.worldHalfW || 37.5;
      const worldHalfH = showingOverlay ? (cfg.worldHalfHOverlay || 24.5) : (cfg.worldHalfH || 20.0);
      const zW = worldHalfW / (vTan * aspect);
      const zH = worldHalfH / vTan;
      const zDist = Math.max(46.0, Math.min(96.0, Math.max(zW, zH)));
      const cy = showingOverlay ? (baseCam.ty - 2.4) : (baseCam.ty + 0.8);
      return { x: baseCam.x, y: cy + 0.4, z: zDist, tx: baseCam.tx, ty: cy, tz: baseCam.tz || 0 };
    }

    function syncCameraForCodeOverlay(showingOverlay, forceReset = false) {
      if (userCameraDirty && !forceReset) return;
      const c = computeFitCam(showingOverlay);
      camera.position.set(c.x, c.y, c.z);
      controls.target.set(c.tx, c.ty, c.tz);
      controls.update();
      if (proj && proj.setRefDist) proj.setRefDist(camera.position.distanceTo(controls.target));
    }

    function renderCodeOverlay(step, beat, bIdx) {
      if (!overlay) return;
      if (!beat || userClosedOverlay) {
        overlay.style.display = 'none';
        syncCameraForCodeOverlay(false);
        return;
      }
      overlay.style.display = 'block';
      const pathEl = document.getElementById(cfg.codePathId);
      const funcEl = document.getElementById(cfg.codeFuncId);
      const beatBar = document.getElementById(cfg.beatBarId);
      const sigEl = document.getElementById(cfg.sigStripId);
      const linesEl = document.getElementById(cfg.codeLinesId);
      const noteEl = document.getElementById(cfg.codeNoteId);

      if (pathEl) pathEl.textContent = beat.loc || step.loc || '';
      if (funcEl) funcEl.textContent = beat.funcName || step.title || '';
      if (beatBar) {
        const beats = step.beats || [];
        beatBar.innerHTML = beats.map((b, i) =>
          `<button type="button" class="tl-beat-chip ${i === bIdx ? 'active' : ''}" data-bidx="${i}">节拍 ${i + 1}/${beats.length}: ${esc(b.short)}</button>`
        ).join('');
        beatBar.querySelectorAll('.tl-beat-chip').forEach(btn => {
          btn.onclick = () => {
            stopPlay();
            syncSceneToCodeBeat(curStepIdx, parseInt(btn.dataset.bidx, 10), false);
          };
        });
      }
      if (sigEl) {
        sigEl.style.display = beat.sig ? 'block' : 'none';
        sigEl.innerHTML = beat.sig ? `<strong>签名:</strong> ${esc(beat.sig)}` : '';
      }
      if (linesEl) {
        const hlSet = new Set(beat.hl || []);
        const codeLines = beat.lines || [];
        linesEl.innerHTML = codeLines.map(([ln, txt]) =>
          `<div class="tl-cl ${hlSet.has(ln) ? 'hl' : ''}"><span class="ln">${ln}</span><span>${esc(txt)}</span></div>`
        ).join('');
        const firstHl = linesEl.querySelector('.tl-cl.hl');
        if (firstHl) firstHl.scrollIntoView({ block: 'nearest' });
      }
      if (noteEl) noteEl.textContent = beat.note || '';
      syncCameraForCodeOverlay(true);
    }

    function syncSceneToCodeBeat(stepIdx, beatIdx = 0, panorama = false) {
      isPanorama = !!panorama;
      curStepIdx = Math.max(0, Math.min(cfg.steps.length - 1, stepIdx));
      const step = cfg.steps[curStepIdx];
      const beats = step.beats || [];
      curBeatIdx = Math.max(0, Math.min(Math.max(0, beats.length - 1), beatIdx));
      const beat = beats[curBeatIdx] || beats[0];

      // Update timeline chips UI
      document.querySelectorAll(cfg.chipSelector).forEach(ch => {
        const idx = parseInt(ch.dataset[cfg.chipDataAttr], 10);
        ch.classList.toggle('active', !isPanorama && idx === curStepIdx);
        ch.classList.toggle('done', isPanorama || idx < curStepIdx);
      });
      if (captionEl) captionEl.textContent = isPanorama ? cfg.panoramaCaption : `${step.chipLabel}: ${beat ? beat.caption : step.desc}`;
      if (statusEl) statusEl.textContent = isPanorama ? cfg.panoramaStatus : `正在联动 [${step.chipLabel}] 节拍 ${curBeatIdx + 1}/${Math.max(1, beats.length)}`;

      // Rebuild 3D bays strictly matching beat state (NO future spoilers!)
      disposeGroup(baysGroup);
      disposeGroup(pipeGroup);
      proj.clear();
      interactables = [];
      shellSlabMesh = null;

      const st = (beat && beat.state) || step.state || {};
      const mounts = st.mounts || cfg.defaultMounts || ['tree', 'vfs', 'anon', 'cdev_map', 'xarray', 'shell'];
      const refs = {};
      let activeLeafMesh = null;

      const activeLeafIdx = curStepIdx;
      // Zone 1: Far Left ChronoCallTree3D (-24.4)
      if (mounts.includes('tree') && P.buildCanonicalChronoCallTree3D) {
        const treeSteps = cfg.steps.map((s, idx) => {
          const isFuture = !isPanorama && idx > curStepIdx;
          return {
            nodeId: `t${cfg.tabNum}_tree_${idx}`,
            lbl: s.treeLabel || s.chipLabel,
            depth: s.depth || 0,
            isCaller: !!s.isCaller,
            isActive: !isPanorama && idx === curStepIdx,
            isDone: isPanorama || idx < curStepIdx,
            col: idx === curStepIdx ? 0xf59e0b : (isFuture ? 0x334155 : 0x10b981),
            visible: cfg.showFutureTreeNodes ? true : !isFuture,
            meta: {
              title: `${s.chipLabel}: ${s.title}`,
              pills: [['amber', `Step ${idx + 1}/${cfg.steps.length}`], ['blue', s.loc || '']],
              desc: s.desc,
              structId: s.structId,
              loc: s.loc,
              code: (s.beats && s.beats[0] && s.beats[0].lines)
                ? s.beats[0].lines.map(([ln, c]) => `${ln}: ${c}`).join('\n') : ''
            },
            onClick: () => { stopPlay(); syncSceneToCodeBeat(idx, 0, false); }
          };
        });
        const treeArcs = [];
        for (let i = 0; i < treeSteps.length - 1; i++) {
          if (treeSteps[i].visible === false || treeSteps[i + 1].visible === false) continue;
          treeArcs.push({ from: i, to: i + 1, kind: i === curStepIdx - 1 ? 'dispatch' : 'direct', isLit: !isPanorama && i === curStepIdx });
        }
        const tRes = P.buildCanonicalChronoCallTree3D(baysGroup, {
          trunkX: -27.8,
          steps: treeSteps,
          arcs: treeArcs,
          headerLabel: cfg.treeHeader || '时序调用树\n(ChronoCallTree)'
        }, (m, txt, cls, mt, o) => addLabelAndTrack(m, txt, cls, mt, o));
        activeLeafMesh = tRes.leafMeshes[activeLeafIdx] || tRes.leafMeshes.find(Boolean) || null;
      }

      // Zone 2 Upper (-5.4, +8.2): VfsTripleMatrix3D or LinkedList1DStrip3D (scale tuned to 28x21.6 v42 chassis!)
      if (mounts.includes('vfs') && P.buildMatureVfsTripleMatrix3D) {
        refs.vfs = P.buildMatureVfsTripleMatrix3D(baysGroup, {
          cx: -5.4, cy: 8.2, scale: 0.56, state: Object.assign({ profile: 'libdec24' }, st.vfs || { stage: 'none' })
        }, (m, txt, cls, mt, o) => addLabelAndTrack(m, txt, cls, mt, Object.assign({ defaultStructId: 'file' }, o)));
      }
      if (mounts.includes('list_upper') && P.buildMatureLinkedList1D3D) {
        refs.list = P.buildMatureLinkedList1D3D(baysGroup, {
          cx: -5.4, cy: 8.2, scale: 0.62, state: Object.assign({ profile: 'libdec24' }, st.list || { nodes: [], litIdx: -1 })
        }, (m, txt, cls, mt, o) => addLabelAndTrack(m, txt, cls, mt, Object.assign({ defaultStructId: 'bi_list' }, o)));
      }

      // Zone 2 Lower (-5.4, -10.8): AnonInodesFops3D, DevtmpfsWoodTree3D, or LinkedList1DStrip3D
      if (mounts.includes('anon') && P.buildMatureAnonInodes3D) {
        refs.anon = P.buildMatureAnonInodes3D(baysGroup, {
          cx: -5.4, cy: -10.8, scale: 0.54, state: Object.assign({ profile: 'libdec24' }, st.anon || { state: 'idle' })
        }, (m, txt, cls, mt, o) => addLabelAndTrack(m, txt, cls, mt, Object.assign({ defaultStructId: st.anon && st.anon.specs ? 'taco_vdec_output_ctx' : 'dma_buf' }, o)));
      } else if (mounts.includes('devtmpfs_tree') && P.buildMatureDevtmpfsWoodTree3D) {
        refs.wood = P.buildMatureDevtmpfsWoodTree3D(baysGroup, {
          cx: -5.4, cy: -10.8, scale: 0.62, state: Object.assign({ profile: 'libdec24' }, st.wood || { stage: 'wait' })
        }, (m, txt, cls, mt, o) => addLabelAndTrack(m, txt, cls, mt, Object.assign({ defaultStructId: 'dentry' }, o)));
      } else if (mounts.includes('list_lower') && P.buildMatureLinkedList1D3D) {
        refs.list = P.buildMatureLinkedList1D3D(baysGroup, {
          cx: -5.4, cy: -10.8, scale: 0.62, state: Object.assign({ profile: 'libdec24' }, st.list || { nodes: [], litIdx: -1 })
        }, (m, txt, cls, mt, o) => addLabelAndTrack(m, txt, cls, mt, Object.assign({ defaultStructId: 'bi_list' }, o)));
      }

      // Zone 3 Upper (+10.4, +8.2): CdevMapProbesRack3D
      if (mounts.includes('cdev_map') && P.buildMatureCdevMapRack3D) {
        refs.cdev = P.buildMatureCdevMapRack3D(baysGroup, {
          cx: 10.4, cy: 8.2, scale: 0.62, state: Object.assign({ profile: 'libdec24' }, st.cdev || { mode: 'none' })
        }, (m, txt, cls, mt, o) => {
          const isCdevNode = o && (o.nodeId === 't7_cdev_m10' || o.nodeId === 't7_cdev_m1' || o.nodeId === 't7_cdev_heap' || o.nodeId === 't7_cdev_reserve' || o.nodeId === 't7_cdev_m250');
          return addLabelAndTrack(m, txt, cls, mt, Object.assign({
            defaultStructId: 'miscdevice',
            isCdev: isCdevNode,
            cdevKey: (st.cdev && st.cdev.modalKey) || 'hantrodec'
          }, o));
        });
      }

      // Zone 3 Lower (+10.4, -10.8): ArrayCuboidRack3D / IOCTL / XArray Dispatch Rack
      if (mounts.includes('array') && P.buildMatureArrayCuboidRack3D) {
        refs.array = P.buildMatureArrayCuboidRack3D(baysGroup, {
          cx: 10.4, cy: -10.8, scale: 0.68, state: Object.assign({ profile: 'libdec24' }, st.array || { elements: [] })
        }, (m, txt, cls, mt, o) => addLabelAndTrack(m, txt, cls, mt, Object.assign({ defaultStructId: 'hantrodec_t' }, o)));
      }
      if (mounts.includes('xarray') && P.buildMatureXArrayRack3D) {
        refs.xarray = P.buildMatureXArrayRack3D(baysGroup, {
          cx: 10.4, cy: -10.8, scale: 0.68, state: Object.assign({ profile: 'libdec24' }, st.xa || { slots: 4, litIdx: -1 })
        }, (m, txt, cls, mt, o) => addLabelAndTrack(m, txt, cls, mt, Object.assign({ defaultStructId: 'hantrodec_t' }, o)));
      }

      // Zone 4 Far Right (+25.4, -0.4): LiveKernelStateShell3D (Command-free)
      if (mounts.includes('shell')) {
        const shW = 12.6, shH = 20.4, shD = 0.66, shX = 25.4, shY = -2.4;
        const shHdr = P.makeEdgesBox(shW, 0.24, 0.28, 0x16a34a, 0x4ade80, 0.96, 0.45);
        shHdr.position.set(shX, 15.2, 0);
        baysGroup.add(shHdr);
        addLabelAndTrack(shHdr, cfg.shellHeader || '外部状态\n(/dev·/sys·/proc)', 't4-layer-tag shell-tag', {
          title: 'LiveKernelStateShell3D · 1:1 代码节拍同步状态',
          pills: [['green', 'devtmpfs + sysfs + proc'], ['amber', '+新增 / ~变更 / -销毁']],
          desc: '仅展示当前节拍后内核真实存在的 /dev、/sys、/proc 与核心池状态，绝不含虚构终端命令。',
          loc: step.loc || ''
        }, { nodeId: `t${cfg.tabNum}_shell_hdr`, dy: -16, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

        const slab = P.makeEdgesBox(shW, shH, shD, 0x05131f, 0x22c55e, 0.94, 0.35);
        slab.position.set(shX, shY, 0);
        baysGroup.add(slab);
        shellSlabMesh = slab;
        shellSlabMesh.userData._shDims = { w: shW, h: shH, d: shD };

        const cap = P.makeEdgesBox(shW + 0.18, 0.34, shD + 0.12, 0x22c55e, 0x4ade80, 0.98, 0.55);
        cap.position.set(shX, shY + shH * 0.5 + 0.22, 0);
        baysGroup.add(cap);
        updateShellCard(st.shell);
      }

      // 3D Connecting Pipes (faithful to active major/device & stage)
      const cdevActive = st.cdev && st.cdev.mode !== 'none' && st.cdev.mode !== 'deleted';
      if (refs.vfs && refs.cdev && st.vfs && st.vfs.stage !== 'none' && st.vfs.stage !== 'class_only' && cdevActive) {
        const tgtCdev = refs.cdev.probeAnchorMesh || refs.cdev.miscMesh;
        makeArchedPipe(refs.vfs.inodeAnchorMesh, tgtCdev, 0x38bdf8, 0.052, 2.2);
        if (st.vfs.stage === 'fops_swapped') {
          makeArchedPipe(refs.cdev.fopsCapMesh || tgtCdev, refs.vfs.fileAnchorMesh, 0x10b981, 0.055, 2.6);
        }
      }
      if (refs.cdev && refs.xarray && cdevActive && !st.noCdevXaPipe) {
        makeArchedPipe(refs.cdev.fopsCapMesh || refs.cdev.probeAnchorMesh, refs.xarray.activeSlotMesh, 0xa78bfa, 0.052, 2.2);
      }
      if (refs.xarray && refs.anon && st.anon && (st.anon.state === 'dmabuf_ready' || st.anon.specs) && !st.noXaAnonPipe) {
        makeArchedPipe(refs.xarray.activeSlotMesh, refs.anon.allocMesh, 0xc084fc, 0.052, 2.0);
      }
      if (refs.wood && refs.vfs && st.vfs && st.vfs.stage !== 'none' && st.vfs.stage !== 'class_only') {
        makeArchedPipe(refs.wood.trunk, refs.vfs.dentryAnchorMesh, 0x0ea5e9, 0.052, 2.0);
      }
      if (refs.list && refs.xarray && st.list && (st.list.nodes && st.list.nodes.length > 0)) {
        makeArchedPipe(refs.list.slots[st.list.litIdx ?? 0] || refs.list.headMesh, refs.xarray.activeSlotMesh, 0xfbbf24, 0.052, 2.0);
      }
      if (activeLeafMesh) {
        const tgt = (st.pipeTarget === 'cdev' && refs.cdev) ? (refs.cdev.probeAnchorMesh || refs.cdev.miscMesh)
          : (st.pipeTarget === 'list' && refs.list) ? (refs.list.slots[st.list?.litIdx ?? 0] || refs.list.headMesh)
            : (st.pipeTarget === 'anon' && refs.anon) ? refs.anon.file2Mesh
              : (st.pipeTarget === 'xarray' && refs.xarray) ? refs.xarray.activeSlotMesh
                : (st.pipeTarget === 'wood' && refs.wood) ? refs.wood.trunk
                  : (refs.vfs ? refs.vfs.dentryAnchorMesh : (refs.list ? refs.list.headMesh : (refs.xarray ? refs.xarray.activeSlotMesh : null)));
        if (tgt) makeArchedPipe(activeLeafMesh, tgt, 0xfde047, 0.06, 2.5);
      }

      if (st.focusIds) applyFocusSet(new Set(st.focusIds));
      else applyFocusSet(null);

      // Update Code Overlay + Inspect Panel
      renderCodeOverlay(step, isPanorama ? null : beat, curBeatIdx);
      if (!isPanorama && beat) {
        APP.inspectMeta({
          title: `${step.chipLabel} · ${beat.funcName || step.title}`,
          pills: [['amber', `Beat ${curBeatIdx + 1}/${beats.length}`], ['green', `Tab ${cfg.tabNum} 时序实态`]],
          desc: beat.note || step.desc,
          structId: beat.structId || step.structId,
          kv: Object.assign({ '源码文件': beat.loc || step.loc || '' }, beat.kv || {}),
          loc: beat.loc || step.loc || '',
          code: (beat.lines || []).map(([ln, c]) => `${ln}: ${c}`).join('\n')
        }, null);
      }
    }

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      const b = document.getElementById(cfg.btnPlayId);
      if (b) { b.classList.remove('playing'); b.textContent = cfg.playBtnText || '▶ 播放全程'; }
    }

    function stepForward() {
      const step = cfg.steps[curStepIdx];
      const beats = step.beats || [];
      if (isPanorama) {
        userClosedOverlay = false;
        syncSceneToCodeBeat(0, 0, false);
        return true;
      }
      if (curBeatIdx + 1 < beats.length) {
        syncSceneToCodeBeat(curStepIdx, curBeatIdx + 1, false);
        return true;
      }
      if (curStepIdx + 1 < cfg.steps.length) {
        syncSceneToCodeBeat(curStepIdx + 1, 0, false);
        return true;
      }
      return false;
    }

    function stepBackward() {
      if (isPanorama) {
        userClosedOverlay = false;
        const lastIdx = cfg.steps.length - 1;
        syncSceneToCodeBeat(lastIdx, Math.max(0, (cfg.steps[lastIdx].beats || []).length - 1), false);
        return;
      }
      if (curBeatIdx > 0) {
        syncSceneToCodeBeat(curStepIdx, curBeatIdx - 1, false);
      } else if (curStepIdx > 0) {
        const ps = cfg.steps[curStepIdx - 1];
        syncSceneToCodeBeat(curStepIdx - 1, Math.max(0, (ps.beats || []).length - 1), false);
      }
    }

    // Bind Transport Buttons
    const bReset = document.getElementById(cfg.btnResetId);
    if (bReset) bReset.onclick = () => { stopPlay(); userCameraDirty = false; userClosedOverlay = false; syncSceneToCodeBeat(0, 0, false); syncCameraForCodeOverlay(!!(overlay && overlay.style.display !== 'none'), true); };
    const panIdx = cfg.panoramaStepIdx !== undefined ? cfg.panoramaStepIdx : (cfg.steps.length - 1);
    const bFull = document.getElementById(cfg.btnFullId);
    if (bFull) bFull.onclick = () => { stopPlay(); userCameraDirty = false; userClosedOverlay = false; syncSceneToCodeBeat(panIdx, 0, true); syncCameraForCodeOverlay(false, true); };
    const bPrev = document.getElementById(cfg.btnPrevId);
    if (bPrev) bPrev.onclick = () => { stopPlay(); userClosedOverlay = false; stepBackward(); };
    const bNext = document.getElementById(cfg.btnNextId);
    if (bNext) bNext.onclick = () => { stopPlay(); userClosedOverlay = false; stepForward(); };
    const bPlay = document.getElementById(cfg.btnPlayId);
    if (bPlay) {
      bPlay.onclick = () => {
        if (playTimer) { stopPlay(); return; }
        userClosedOverlay = false;
        if (isPanorama || (curStepIdx === cfg.steps.length - 1 && curBeatIdx >= (cfg.steps[curStepIdx].beats || []).length - 1)) {
          syncSceneToCodeBeat(0, 0, false);
        }
        bPlay.classList.add('playing');
        bPlay.textContent = '⏸ 暂停播放';
        playTimer = setInterval(() => {
          if (!stepForward()) stopPlay();
        }, 1650);
      };
    }
    const bCloseOv = document.getElementById(cfg.btnCloseCodeId);
    if (bCloseOv) bCloseOv.onclick = () => { userClosedOverlay = true; if (overlay) overlay.style.display = 'none'; syncCameraForCodeOverlay(false); };

    document.querySelectorAll(cfg.chipSelector).forEach(ch => {
      ch.onclick = () => {
        stopPlay();
        userClosedOverlay = false;
        syncSceneToCodeBeat(parseInt(ch.dataset[cfg.chipDataAttr], 10), 0, false);
      };
    });

    if (cfg.clearBtnId) {
      const bc = document.getElementById(cfg.clearBtnId);
      if (bc) bc.onclick = () => applyFocusSet(null);
    }

    // Raycast hover + click + dblclick pin
    let canvasClickTimer = null;
    host.addEventListener('pointermove', e => {
      if (APP.getActiveTab() !== cfg.tabNum || !interactables.length) return;
      const r = host.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouse.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(interactables, false);
      if (hits.length > 0 && hits[0].object.userData._tabMeta) {
        APP.showNodeTooltip(e, hits[0].object.userData._tabMeta, '🧱 单击检查详情 · 双击固定卡片');
      } else {
        APP.hideNodeTooltip();
      }
    });
    host.addEventListener('click', e => {
      if (APP.getActiveTab() !== cfg.tabNum || !interactables.length) return;
      const r = host.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouse.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(interactables, false);
      if (hits.length > 0) {
        const obj = hits[0].object;
        if (canvasClickTimer) clearTimeout(canvasClickTimer);
        canvasClickTimer = setTimeout(() => {
          canvasClickTimer = null;
          if (obj.userData._tabRec && typeof obj.userData._tabRec.onClick === 'function') obj.userData._tabRec.onClick();
          if (obj.userData._tabMeta) APP.inspectMeta(obj.userData._tabMeta, obj.userData._tabRec || null);
        }, 185);
      } else {
        applyFocusSet(null);
      }
    });
    host.addEventListener('dblclick', e => {
      if (APP.getActiveTab() !== cfg.tabNum || !interactables.length) return;
      if (canvasClickTimer) { clearTimeout(canvasClickTimer); canvasClickTimer = null; }
      const r = host.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouse.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(interactables, false);
      if (hits.length > 0 && hits[0].object.userData._tabMeta) {
        const m = hits[0].object.userData._tabMeta;
        window._togglePinTooltip(`canvas_t${cfg.tabNum}:${m.title}`, () => APP.showNodeTooltip(e, m, '📌 已固定 · 再次双击取消', true));
      } else if (window._ttPin.pinned) {
        window._unpinTooltip();
      }
    });

    function syncSize() {
      const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      syncCameraForCodeOverlay(!!(overlay && overlay.style.display !== 'none'));
    }

    function tick() {
      controls.update();
      proj.tick();
      APP.projectShellCardRect(host, shellCard, (overlay && overlay.style.display !== 'none') ? overlay : null, shellSlabMesh, camera, (shellSlabMesh && shellSlabMesh.userData._shDims) || null);
      renderer.render(scene, camera);
    }

    function auditLayout() {
      const vp = host.getBoundingClientRect();
      const labels = Array.from(labelLayer.querySelectorAll('.label-3d')).filter(el => el.style.display !== 'none');
      const clipped = [], labelBoxes = [];
      const ovRect = (overlay && overlay.style.display !== 'none') ? overlay.getBoundingClientRect() : null;
      const shRect = (shellCard && shellCard.style.display !== 'none') ? shellCard.getBoundingClientRect() : null;
      const codeOverlaps = [], shellOverlaps = [];
      for (const el of labels) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (r.left < vp.left - 4 || r.right > vp.right + 4 || r.top < vp.top - 4 || r.bottom > vp.bottom + 4) {
          clipped.push(el.textContent.trim().slice(0, 26));
        }
        if (ovRect && r.left < ovRect.right - 2 && r.right > ovRect.left + 2 && r.top < ovRect.bottom - 2 && r.bottom > ovRect.top + 2) {
          codeOverlaps.push(el.textContent.trim().slice(0, 26));
        }
        if (shRect && r.left < shRect.right - 2 && r.right > shRect.left + 2 && r.top < shRect.bottom - 2 && r.bottom > shRect.top + 2) {
          shellOverlaps.push(el.textContent.trim().slice(0, 26));
        }
        labelBoxes.push({ text: el.textContent.trim().slice(0, 22), r });
      }
      const overlaps = [];
      for (let i = 0; i < labelBoxes.length; i++) {
        for (let j = i + 1; j < labelBoxes.length; j++) {
          const a = labelBoxes[i].r, b = labelBoxes[j].r;
          if (a.left < b.right - 3 && a.right > b.left + 3 && a.top < b.bottom - 3 && a.bottom > b.top + 3) {
            overlaps.push([labelBoxes[i].text, labelBoxes[j].text]);
          }
        }
      }
      return {
        tab: cfg.tabNum,
        stepIdx: curStepIdx,
        beatIdx: curBeatIdx,
        isPanorama,
        visibleLabels: labelBoxes.length,
        clipped,
        overlaps,
        codeOverlaps,
        shellOverlaps
      };
    }

    syncSceneToCodeBeat(cfg.panoramaStepIdx !== undefined ? cfg.panoramaStepIdx : (cfg.steps.length - 1), 0, true);

    const api = {
      syncSceneToCodeBeat,
      applyFocusSet,
      syncSize,
      tick,
      auditLayout,
      onActivate: () => syncSize(),
      centerEntry: entry => {
        if (!entry || !entry.mesh) return;
        const p = new THREE.Vector3();
        entry.mesh.getWorldPosition(p);
        controls.target.copy(p);
        camera.position.set(p.x, p.y + 1.5, 22.0);
        controls.update();
      },
      resetOffsets: () => {
        proj.entries.forEach(e => { e.dx = 0; e.dy = 0; });
      },
      resetCamera: () => {
        userCameraDirty = false;
        syncCameraForCodeOverlay(!!(overlay && overlay.style.display !== 'none'), true);
      },
      getCameraState: () => ({
        dirty: userCameraDirty,
        x: camera.position.x,
        y: camera.position.y,
        z: camera.position.z,
        tx: controls.target.x,
        ty: controls.target.y
      }),
      zoomCameraFactor: factor => {
        userCameraDirty = true;
        const c = computeFitCam(!!(overlay && overlay.style.display !== 'none'));
        const prevDamp = controls.enableDamping;
        controls.enableDamping = false;
        camera.position.set(controls.target.x, controls.target.y, Math.max(8, c.z / Math.max(0.2, factor || 1)));
        controls.update();
        controls.enableDamping = prevDamp;
        return camera.position.z;
      }
    };
    if (cfg.tabNum === 1) window._auditTab1Layout = auditLayout;
    window[`_t${cfg.tabNum}Ctrl`] = api;
    APP.registerTabController(cfg.tabNum, api);
    return api;
  }

  window.LIBDEC24_CREATE_SCENE_TAB = createTimelineSceneTab;
})();
