/**
 * Code Explainer 3D — Named Reusable Prefab Builders Kit (v34 · three@0.147.0 UMD)
 * Canonical 1:1 full-scale visual grammar distilled directly from
 * /home/ubuntu/intchains/test/dma-heap-guide/dma_heap_3d.html (Tabs 1, 2, 3, 4).
 *
 * Architectural Contract (Strict Cross-Tab Frame Invariance):
 *   A canonical model ALWAYS renders at full 1.0x frame geometry, proportions,
 *   brackets, columns, and reference anchors regardless of which Tab hosts it;
 *   only the dynamic state (pillars, kref stacks, swapped fops, lit cells,
 *   spawned fruits, active tree rung) mutates per step/beat!
 */
(function (global) {
  'use strict';

  function fmtHex4(val, padDigits) {
    if (val === null || val === undefined || val === '') return '';
    let s = '';
    if (typeof val === 'bigint') {
      s = val.toString(16).toLowerCase();
    } else if (typeof val === 'number' && Number.isFinite(val)) {
      s = Math.max(0, Math.floor(val)).toString(16).toLowerCase();
    } else {
      s = String(val).trim().toLowerCase().replace(/^0x/, '').replace(/_/g, '');
      if (!/^[0-9a-f]+$/.test(s)) return String(val);
    }
    const targetLen = padDigits || (s.length <= 8 ? (s.length <= 4 ? 4 : 8) : 16);
    if (s.length < targetLen) s = s.padStart(targetLen, '0');
    else if (s.length % 4 !== 0) s = s.padStart(Math.ceil(s.length / 4) * 4, '0');
    const chunks = [];
    for (let i = s.length; i > 0; i -= 4) {
      chunks.unshift(s.slice(Math.max(0, i - 4), i));
    }
    return '0x' + chunks.join('_');
  }

  function makeEdgesBox(w, h, d, fillHex, edgeHex, fillOpacity, emissiveInt) {
    const geom = new THREE.BoxGeometry(w, h, d);
    const mat = new THREE.MeshStandardMaterial({
      color: fillHex,
      emissive: fillHex,
      emissiveIntensity: emissiveInt !== undefined ? emissiveInt : 0.30,
      transparent: fillOpacity !== undefined && fillOpacity < 1,
      opacity: fillOpacity !== undefined ? fillOpacity : 1.0,
      roughness: 0.34
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(geom),
      new THREE.LineBasicMaterial({ color: edgeHex || 0x38bdf8, transparent: true, opacity: 0.92 })
    ));
    return mesh;
  }

  function makeStraightArrow(p1, p2, colorHex, radius) {
    const g = new THREE.Group();
    const r = radius || 0.044;
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    if (len < 0.05) return g;
    const mat = new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.48, roughness: 0.25 });
    const shaftLen = Math.max(0.05, len - 0.32);
    const nDir = dir.clone().normalize();
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r, r, shaftLen, 10), mat);
    cyl.position.copy(p1).addScaledVector(nDir, shaftLen * 0.5);
    cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), nDir);
    g.add(cyl);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r * 2.7, 0.34, 10), mat);
    cone.position.copy(p1).addScaledVector(nDir, len - 0.17);
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), nDir);
    g.add(cone);
    return g;
  }

  function makeOrthoBranch(points, radius, colorHex) {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: colorHex || 0x6b472f,
      roughness: 0.82,
      metalness: 0.08
    });
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i], p2 = points[i + 1];
      const dir = new THREE.Vector3().subVectors(p2, p1);
      const len = dir.length();
      if (len < 0.001) continue;
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 12), mat);
      cyl.position.copy(p1).addScaledVector(dir, 0.5);
      cyl.quaternion.setFromUnitVectors(up, dir.clone().normalize());
      g.add(cyl);
      if (i > 0) {
        const joint = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.18, 10, 10), mat);
        joint.position.copy(p1);
        g.add(joint);
      }
    }
    return { mesh: g };
  }

  function createDevtmpfsBud(opts) {
    const o = opts || {};
    const g = new THREE.Group();
    const dentry = new THREE.Mesh(
      new THREE.BoxGeometry(o.leafW || 0.92, 0.18, 0.54),
      new THREE.MeshStandardMaterial({ color: o.leafCol || 0x0ea5e9, emissive: o.leafCol || 0x0284c7, emissiveIntensity: 0.32 })
    );
    dentry.position.set(0, 0.10, 0);
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.54, 8),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35 })
    );
    stem.rotation.z = Math.PI / 2;
    stem.position.set(0.36, 0.04, 0);
    const fruitGeom = o.isAnon
      ? new THREE.OctahedronGeometry(0.30, 1)
      : new THREE.SphereGeometry(0.26, 20, 20);
    const fruit = new THREE.Mesh(
      fruitGeom,
      new THREE.MeshStandardMaterial({ color: o.fruitCol || 0x10b981, emissive: o.fruitCol || 0x059669, emissiveIntensity: 0.42 })
    );
    fruit.position.set(0.74, 0.0, 0);
    g.add(dentry, stem, fruit);
    return { group: g, dentryMesh: dentry, inodeMesh: fruit };
  }

  function computeChronoTreeDepths(stepDefs, arcs, maxDepth) {
    const steps = Array.isArray(stepDefs) ? stepDefs : [];
    const cap = maxDepth !== undefined ? maxDepth : 4;
    const depths = steps.map(s => (s && s.depth !== undefined) ? Math.max(0, Math.min(cap, s.depth)) : 0);
    if (!Array.isArray(arcs) || !arcs.length) return depths;
    arcs.forEach(ar => {
      if (!ar || ar.kind === 'return' || ar.kind === 'sibling') return;
      const u = ar.from, v = ar.to;
      if (u === undefined || v === undefined || v <= u) return;
      if (u < 0 || v >= steps.length) return;
      if (steps[v] && steps[v].depth === undefined) {
        depths[v] = Math.max(depths[v], Math.min(cap, depths[u] + 1));
      }
    });
    return depths;
  }

  function createChronoCallTree3D(scene, trunkX, stepDefs, registerFn) {
    const group = new THREE.Group();
    scene.add(group);
    const ys = stepDefs.map(d => d.y);
    const yMin = Math.min.apply(null, ys) - 1.2;
    const yMax = Math.max.apply(null, ys) + 1.2;
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.20, Math.max(4, yMax - yMin), 12),
      new THREE.MeshStandardMaterial({ color: 0xb45309, emissive: 0x78350f, emissiveIntensity: 0.35 })
    );
    trunk.position.set(trunkX, (yMin + yMax) * 0.5, 0);
    group.add(trunk);

    const indentStep = 1.45;
    const leafHalfW = 0.37;
    const resolvedDepths = stepDefs.map(bd => Math.max(0, Math.min(4, bd.depth || 0)));
    const leafCoords = [];
    const stemLastY = new Map();
    const leaves = [];
    stepDefs.forEach((bd, idx) => {
      const depth = resolvedDepths[idx];
      const leafX = trunkX + 1.15 + depth * indentStep;
      let parentIdx = -1;
      if (depth > 0) {
        for (let p = idx - 1; p >= 0; p--) {
          if (resolvedDepths[p] < depth) { parentIdx = p; break; }
        }
      }
      if (parentIdx >= 0 && leafCoords[parentIdx]) {
        const px = leafCoords[parentIdx].x;
        const pyTop = stemLastY.has(parentIdx) ? stemLastY.get(parentIdx) : (leafCoords[parentIdx].y - 0.21);
        stemLastY.set(parentIdx, bd.y);
        group.add(makeOrthoBranch([
          new THREE.Vector3(px, pyTop, 0),
          new THREE.Vector3(px, bd.y, 0),
          new THREE.Vector3(Math.max(px + 0.12, leafX - leafHalfW), bd.y, 0)
        ], 0.048, 0x38bdf8).mesh);
      } else {
        group.add(makeOrthoBranch([
          new THREE.Vector3(trunkX, bd.y, 0),
          new THREE.Vector3(leafX - leafHalfW, bd.y, 0)
        ], 0.055, bd.col || 0x92400e).mesh);
      }
      const leaf = makeEdgesBox(0.74, 0.42, 0.54, bd.col || 0xf59e0b, 0xfef3c7, 0.96);
      leaf.position.set(leafX, bd.y, 0);
      group.add(leaf);
      leafCoords[idx] = { x: leafX, y: bd.y };
      if (typeof registerFn === 'function') registerFn(bd, leaf, group);
      leaves.push({ step: bd.step, id: bd.id, mesh: leaf, baseLbl: bd.lbl, depth });
    });
    return { group, trunk, leaves };
  }

  function buildCdevMapRow(parentGroup, row, rz, cfg) {
    const c = cfg || {};
    const cols = c.cols || 5;
    const cellW = c.cellW || 1.65;
    const cellD = c.cellD || 1.15;
    const xStart = c.xStart !== undefined ? c.xStart : -3.1;
    for (let m = 0; m < cols; m++) {
      const cx = xStart + m * cellW;
      const cell = makeEdgesBox(cellW * 0.92, 0.10, cellD * 0.92, 0x0f172a, row.color, 0.22);
      cell.position.set(cx, 0.36, rz);
      parentGroup.add(cell);
    }
    const anchor = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.28, 0.42),
      new THREE.MeshStandardMaterial({ color: row.color, emissive: row.color, emissiveIntensity: 0.42 })
    );
    anchor.position.set(xStart - 1.15, 0.42, rz);
    parentGroup.add(anchor);
    return anchor;
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 1: ChronoCallTree3D (Tab 1 / Tab 4 Left Wood Spine!)
  // Time-ordered function tree TOP -> BOTTOM + curved AST call/return arcs
  // -------------------------------------------------------------------
  function buildCanonicalChronoCallTree3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const trunkX = o.trunkX !== undefined ? o.trunkX : -24.4;
    const stepDefs = o.steps || [];
    const arcs = o.arcs || [];
    const g = new THREE.Group();
    parentGroup.add(g);

    const n = Math.max(1, stepDefs.length);
    const isUserspace = (o.theme === 'userspace');
    const isKernelTrigger = (o.theme === 'kernel_trigger');
    const isSdk = (o.theme === 'sdk');
    const isLeftOrigin = isUserspace || isKernelTrigger;
    const extraStepPad = (!isLeftOrigin && n > 5) ? (n - 5) * 2.85 : 0;
    const yTop = o.yTop !== undefined ? o.yTop : (12.2 + extraStepPad * 0.65);
    const yBot = o.yBot !== undefined ? o.yBot : (-10.8 - extraStepPad * 0.95);
    const ys = stepDefs.map((s, idx) => {
      if (s.y !== undefined) return s.y;
      if (n === 1) return (yTop + yBot) * 0.5;
      const minSpan = o.minSpan !== undefined ? o.minSpan : 8.5;
      const maxSpan = Math.max(2.0, yTop - yBot);
      const span = Math.min(maxSpan, Math.max(minSpan, (n - 1) * (o.stepPitch || 4.3)));
      const midY = (o.centerY !== undefined) ? o.centerY : (isLeftOrigin ? (yTop + yBot) * 0.5 : 1.0);
      const top = Math.min(yTop, midY + span * 0.5);
      return top - idx * (span / (n - 1));
    });

    const minY = Math.min.apply(null, ys.concat([isLeftOrigin ? yBot : (o.yBot !== undefined ? o.yBot : yBot * 0.65)])) - (o.trunkPadBot !== undefined ? o.trunkPadBot : (isLeftOrigin ? 0.8 : (o.yBot !== undefined ? 0.9 : 1.5)));
    const maxY = Math.max.apply(null, ys.concat([isLeftOrigin ? yTop : (o.yTop !== undefined ? o.yTop : 8.0)])) + (o.trunkPadTop !== undefined ? o.trunkPadTop : (isLeftOrigin ? 1.0 : (o.yTop !== undefined ? 1.0 : 2.0)));
    const trunkH = Math.max(o.minTrunkH || 14.0, maxY - minY);
    const trunkCy = (maxY + minY) * 0.5;

    const trunkCol = isUserspace ? 0x7c3aed : (isKernelTrigger ? 0x059669 : (isSdk ? 0x0284c7 : 0xb45309));
    const trunkEmissive = isUserspace ? 0x4c1d95 : (isKernelTrigger ? 0x047857 : (isSdk ? 0x0c4a6e : 0x78350f));
    const hdrEdge = isUserspace ? 0xe9d5ff : (isKernelTrigger ? 0xa7f3d0 : (isSdk ? 0x7dd3fc : 0xfef3c7));
    const tagCls = isUserspace ? 't7-utree-tag' : (isKernelTrigger ? 't7-trig-tag' : (isSdk ? 't7-sdk-tag' : ''));

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(isLeftOrigin ? 0.12 : 0.14, isLeftOrigin ? 0.16 : 0.20, trunkH, 12),
      new THREE.MeshStandardMaterial({
        color: trunkCol,
        emissive: trunkEmissive,
        emissiveIntensity: 0.42
      })
    );
    trunk.position.set(trunkX, trunkCy, 0);
    g.add(trunk);

    const hdrBar = makeEdgesBox(o.hdrW || 4.2, 0.24, 0.28, trunkCol, hdrEdge, 0.96, 0.48);
    const defaultHdrY = (o.yTop !== undefined && !isLeftOrigin) ? (maxY + 1.1) : Math.max(14.60, maxY + 1.8);
    hdrBar.position.set(trunkX + (o.hdrDx !== undefined ? o.hdrDx : 2.6), o.hdrY !== undefined ? o.hdrY : defaultHdrY, 0);
    g.add(hdrBar);
    addLabelFn(hdrBar, o.headerLabel || '时序调用树\n(ChronoCallTree)', `t4-layer-tag ${tagCls}`, o.headerMeta || null, {
      nodeId: o.hdrNodeId || 't7_tree_hdr', dy: -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' }
    });

    const indentStep = (o.indentStep !== undefined) ? o.indentStep : (isUserspace ? 0.55 : 1.45);
    const resolvedDepths = o.autoDepthFromArcs
      ? computeChronoTreeDepths(stepDefs, arcs, 4)
      : stepDefs.map(sd => Math.max(0, Math.min(4, (sd && sd.depth) || 0)));
    const leafCoords = [];
    const stemLastY = new Map();
    const leafMeshes = [];
    stepDefs.forEach((sd, idx) => {
      if (sd.visible === false) { leafMeshes.push(null); leafCoords.push(null); return; }
      const y = ys[idx];
      const depth = resolvedDepths[idx] || 0;
      const depthShift = depth * indentStep;
      const leafX = trunkX + 1.12 + depthShift;

      let parentIdx = -1;
      if (depth > 0) {
        for (let p = idx - 1; p >= 0; p--) {
          if (leafCoords[p] && resolvedDepths[p] < depth) { parentIdx = p; break; }
        }
      }

      if (parentIdx >= 0 && leafCoords[parentIdx]) {
        const px = leafCoords[parentIdx].x;
        const pyStart = stemLastY.has(parentIdx) ? stemLastY.get(parentIdx) : (leafCoords[parentIdx].y - 0.21);
        stemLastY.set(parentIdx, y);
        const stemCol = isUserspace ? 0xa855f7 : (isKernelTrigger ? 0x10b981 : (sd.isActive ? 0xfbbf24 : 0x38bdf8));
        const stemMat = new THREE.MeshStandardMaterial({ color: stemCol, emissive: stemCol, emissiveIntensity: 0.36 });
        const dropH = Math.abs(pyStart - y);
        if (dropH > 0.02) {
          const drop = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, dropH, 8), stemMat);
          drop.position.set(px, (pyStart + y) * 0.5, 0);
          g.add(drop);
        }
        const joint = new THREE.Mesh(new THREE.SphereGeometry(0.056, 8, 8), stemMat);
        joint.position.set(px, y, 0);
        g.add(joint);
        const endX = Math.max(px + 0.14, leafX - 0.37);
        const twigLen = Math.max(0.14, endX - px);
        const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.040, twigLen, 8), stemMat);
        twig.rotation.z = Math.PI * 0.5;
        twig.position.set(px + twigLen * 0.5, y, 0);
        g.add(twig);
      } else {
        const rungLen = Math.max(0.75, 0.78 + depthShift);
        const rung = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.045, rungLen, 8),
          new THREE.MeshStandardMaterial({ color: isUserspace ? 0x6d28d9 : (isKernelTrigger ? 0x047857 : (isSdk ? 0x0369a1 : 0x92400e)) })
        );
        rung.rotation.z = Math.PI * 0.5;
        rung.position.set(trunkX + rungLen * 0.5, y, 0);
        g.add(rung);
      }

      const defaultCol = isUserspace ? 0x8b5cf6 : (isKernelTrigger ? 0x10b981 : 0x38bdf8);
      const col = sd.isCaller ? (isKernelTrigger ? 0x059669 : 0x9333ea) : (sd.isActive ? 0xf59e0b : (sd.isExternal ? 0xa855f7 : (sd.isDone ? 0x10b981 : (sd.col || defaultCol))));
      const leafEdge = isUserspace ? 0xe9d5ff : (isKernelTrigger ? 0xa7f3d0 : (sd.isActive ? 0xfde047 : 0xfef3c7));
      const leaf = makeEdgesBox(0.76, 0.42, 0.54, col, leafEdge, 0.96, sd.isActive ? 0.72 : 0.45);
      leaf.position.set(leafX, y, 0);
      leaf.userData.depth = depth;
      g.add(leaf);
      leafCoords[idx] = { x: leafX, y: y };
      // 挂世界坐标回调：跨 Group 画管道时 getWorldPosition 前需 updateMatrixWorld，
      // 否则首帧拿到 (0,0,0) 会画出从原点乱窜的线
      leaf.userData.getWorld = (v) => { leaf.updateMatrixWorld(true); return leaf.getWorldPosition(v); };
      leafMeshes.push(leaf);

      const stateCls = isUserspace ? 'tree-user' : (isKernelTrigger ? 'tree-trigger' : (sd.isCaller ? 'tree-caller' : (sd.isActive ? 'tree-active-now' : (sd.isDone ? 'tree-done' : 'tree-pending'))));
      const txt = sd.isActive ? `${sd.lbl} ★` : sd.lbl;
      const metaForLbl = (sd.meta && sd.onClick && !sd.meta._onClick) ? Object.assign({}, sd.meta, { _onClick: sd.onClick }) : (sd.meta || null);
      addLabelFn(leaf, txt, `tree-row boot ${stateCls} ${o.rowCls || ''}`, metaForLbl, {
        nodeId: sd.nodeId || `${o.nodeIdPrefix || 't7_tree_'}${idx}`,
        dx: o.lblDx !== undefined ? o.lblDx : 10,
        dy: 0,
        anchorCfg: { ax: 0.42, ay: 0, az: 0, attach: 'left' },
        onClick: sd.onClick
      });
    });

    // Left-flank curved AST call & return tubes along the chronological spine
    arcs.forEach((ar, ai) => {
      const mA = leafMeshes[ar.from], mB = leafMeshes[ar.to];
      if (!mA || !mB || ar.from === ar.to) return;
      const p1 = mA.position.clone();
      const p2 = mB.position.clone();
      const isRet = ar.kind === 'return';
      const bowX = (isLeftOrigin ? -1.15 : -1.65) - (ai % 2) * (isLeftOrigin ? 0.35 : 0.55);
      const mid = new THREE.Vector3().lerpVectors(p1, p2, 0.5);
      mid.x = trunkX + bowX;
      mid.z = isRet ? 0.55 : -0.35;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(trunkX - 0.15, p1.y, 0),
        mid,
        new THREE.Vector3(trunkX - 0.15, p2.y, 0)
      ]);
      const col = ar.isLit ? 0xfde047 : (isRet ? 0xf59e0b : (isUserspace ? 0xc084fc : (isKernelTrigger ? 0x34d399 : (ar.kind === 'dispatch' ? 0xc084fc : 0x38bdf8))));
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 22, ar.isLit ? 0.055 : 0.036, 8, false),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: ar.isLit ? 0.85 : 0.45, transparent: true, opacity: ar.isLit ? 0.98 : 0.82 })
      );
      g.add(tube);
      const tan = curve.getTangent(0.92).normalize();
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(ar.isLit ? 0.16 : 0.12, 0.32, 10),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.7 })
      );
      cone.position.copy(curve.getPoint(0.92));
      cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
      g.add(cone);
    });

    return { group: g, trunk, leafMeshes };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 2: VfsTripleMatrix3D (1:1 FULL TAB 1 / TAB 4 SIZE!)
  // Chassis 13.4 x 14.0, Brackets y=+9.2, ColHeaders y=+7.2, 5 Rows
  // -------------------------------------------------------------------
  function buildMatureVfsTripleMatrix3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : -5.1;
    const cy = o.cy !== undefined ? o.cy : 5.4;
    const sc = o.scale || 1.0;
    const st = o.state || { stage: 'none' };
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    // Backing panel stays cleanly below header boxes (tall enough for widened 4.1u row pitch)
    const back = makeEdgesBox(28.0, 21.6, 0.28, 0x0b1528, 0x1e3a5f, 0.92, 0.42);
    back.position.set(0, -0.35, -0.42);
    g.add(back);

    const xs = [-11.2, 0.0, 11.2];
    const colHdrs = (Array.isArray(st.colHdrs) && st.colHdrs.length >= 3) ? st.colHdrs : [
      { lbl: '列1: dentry*', col: 0x0284c7, edge: 0x7dd3fc },
      { lbl: '列2: inode*', col: 0xd97706, edge: 0xfcd34d },
      { lbl: '列3: file*', col: 0x7c3aed, edge: 0xc4b5fd }
    ];
    const hasTallColHdr = colHdrs.some(c => String(c.lbl || '').includes('\n'));
    const topHdrY = hasTallColHdr ? 19.6 : 16.80;
    const clsReady = st.stage !== 'none';
    const hasFile = st.stage === 'fops_swapped';
    const staticBracket = makeEdgesBox(14.4, 0.24, 0.28, clsReady ? 0x0284c7 : 0x1e293b, clsReady ? 0x7dd3fc : 0x475569, 0.96, 0.48);
    staticBracket.position.set(-6.2, topHdrY, 0);
    g.add(staticBracket);
    addLabelFn(staticBracket, st.staticHeader || 'VFS×devtmpfs',
      't4-layer-tag ' + (st.litClass ? 'active-field' : ''), {
        title: st.staticTitle || 'VfsTripleMatrix3D · 静态两列 (devtmpfs dentry + inode)',
        structId: 'super_block',
        desc: st.staticDesc || '1:1 复刻 Tab 1 / Tab 4 三列立体网格：前两列(dentry+inode)属于 VFS×devtmpfs 静态层；第3列 struct file #1 在每次 open() 时动态创建并 replace_fops 换成真 fops！',
        loc: st.loc || 'drivers/base/devtmpfs.c:204 · fs/inode.c:2336 · fs/char_dev.c:412'
      }, { nodeId: 't7_vfs_static_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const fileBracket = makeEdgesBox(4.8, 0.24, 0.28, hasFile ? 0x7c3aed : 0x1e293b, hasFile ? 0xc4b5fd : 0x475569, 0.96, hasFile ? 0.48 : 0.22);
    fileBracket.position.set(11.20, topHdrY, 0);
    g.add(fileBracket);
    addLabelFn(fileBracket, st.fileHeader || 'open() file*', 't4-layer-tag file-tag ' + (st.litFile ? 'active-field' : ''), {
      title: st.fileTitle || 'open() 动态句柄层: chrdev_open() → replace_fops()',
      structId: 'file',
      desc: st.fileDesc || 'S2 先继承 &def_chr_fops，S3 chrdev_open 按 i_rdev 撞右图 cdev_map 取真 fops，S4 replace_fops 换成真实驱动 fops！',
      loc: st.fileLoc || 'fs/open.c:932 · fs/char_dev.c:412'
    }, { nodeId: 't7_vfs_file_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    // Exact 3 Column Headers (x = [-11.2, 0.0, +11.2], y = +11.60 -> cleanly above Row 0 at +8.2!)
    colHdrs.forEach((ch, ci) => {
      const hm = makeEdgesBox(3.45, 0.42, 0.42, ch.col || 0x0284c7, ch.edge || 0x7dd3fc, 0.95, 0.36);
      hm.position.set(xs[ci], 11.75, 0);
      g.add(hm);
      addLabelFn(hm, ch.lbl, 't4-box', null, {
        nodeId: `t7_vfs_chdr${ci}`, dy: -7, anchorCfg: { ax: 0, ay: 0.21, az: 0, attach: 'bottom' }
      });
    });

    if (st.stage === 'none' || st.stage === 'class_only') {
      const ph = makeEdgesBox(10.6, 1.35, 0.36, 0x0f172a, st.stage === 'class_only' ? 0xfbbf24 : 0x64748b, 0.65, 0.32);
      ph.position.set(0, 1.2, 0);
      g.add(ph);
      addLabelFn(ph, st.emptyText || (st.stage === 'class_only'
        ? 'S0: 仍无 /dev/ 节点\n(仅建类或探测中)'
        : 'S0: 尚无 /dev/ 节点\n(等待 class_create / device_create)'),
        't4-cell ' + (st.stage === 'class_only' ? 'active-field' : 'dim-field'), null, {
          nodeId: 't7_vfs_empty', dy: 2, anchorCfg: { ax: 0, ay: -0.45, az: 0, attach: 'top' }
        });
      return { group: g, dentryAnchorMesh: ph, inodeAnchorMesh: ph, fileAnchorMesh: ph };
    }

    // Exact 5 Canonical Row Positions inside widened 28.0 x 21.6 Grid Frame (4.1u pitch prevents R0..R4 overlap!)
    const rowYs = [8.2, 4.1, 0.0, -4.1, -8.2];
    const focusName = st.focusRow || 'carveout-heap';
    const isDeleted = st.stage === 'deleted';
    const rowDefs = st.rows || [
      { key: 'carveout-heap',           path: '/dev/dma_heap/\ncarveout-heap', rdev: st.minor || '250:0', active: focusName === 'carveout-heap', present: !isDeleted, delGhost: isDeleted },
      { key: 'carveout-heap-cacheable', path: '/dev/dma_heap/\n...-cacheable', rdev: '250:1', present: !!st.allRows || focusName === 'carveout-heap-cacheable', active: focusName === 'carveout-heap-cacheable' },
      { key: 'system',                  path: '/dev/dma_heap/\nsystem',        rdev: '250:2', present: !!st.allRows || focusName === 'system', active: focusName === 'system' },
      { key: 'linux,cma',               path: '/dev/dma_heap/\nlinux,cma',     rdev: '250:3', present: !!st.allRows || focusName === 'linux,cma', active: focusName === 'linux,cma' },
      { key: 'carveout-lookup',         path: '/dev/carveout\n-lookup',        rdev: '10:126', present: !!st.showMiscRow || !!st.allRows, active: !!st.litMisc, isMisc: true }
    ];

    let retDentry = null, retInode = null, retFile = null;
    rowDefs.forEach((rw, ri) => {
      const ry = rowYs[ri];
      if (!rw.present) {
        if (rw.delGhost) {
          const delM = makeEdgesBox(11.2, 0.60, 0.36, 0x4c0519, 0xf43f5e, 0.85, 0.42);
          delM.position.set(0, ry, 0);
          g.add(delM);
          addLabelFn(delM, '- 已销毁节点 (device_destroy)', 't4-cell del-field', null, {
            nodeId: `t7_vfs_r${ri}_del`, dy: 2, anchorCfg: { ax: 0, ay: -0.28, az: 0, attach: 'top' }
          });
          if (!retInode) retInode = delM;
        } else {
          // Dashed uncreated row outline preserving the 1:1 5-row canonical matrix frame!
          const waitConn = new THREE.Mesh(
            new THREE.BoxGeometry(22.2, 0.05, 0.08),
            new THREE.MeshStandardMaterial({ color: 0x1e293b })
          );
          waitConn.position.set(0, ry, -0.14);
          g.add(waitConn);
          const ghost = makeEdgesBox(23.2, 0.46, 0.24, 0x0f172a, 0x334155, 0.35, 0.14);
          ghost.position.set(0, ry, 0);
          g.add(ghost);
          if (ri === 1) {
            const shortK = String(rw.key || '').replace('carveout-heap-', 'co-');
            addLabelFn(ghost, `(${shortK}\n未注册)`, 't4-cell t7-vfs-cell dim-field', null, {
              nodeId: `t7_vfs_r${ri}_wait`, dy: 4, anchorCfg: { ax: 0, ay: -0.22, az: 0, attach: 'top' }
            });
          }
        }
        return;
      }

      const conn = new THREE.Mesh(
        new THREE.BoxGeometry(22.2, 0.07, 0.10),
        new THREE.MeshStandardMaterial({ color: rw.active ? 0x64748b : 0x334155, emissive: 0x1e293b })
      );
      conn.position.set(0, ry, -0.14);
      g.add(conn);

      const isFocus = !!rw.active;
      const dOpen = isFocus && hasFile;
      const dCol = isFocus ? 0x0ea5e9 : 0x0284c7;
      const iCol = isFocus ? 0xf59e0b : 0xb45309;
      const fCol = rw.isMisc
        ? (dOpen ? 0x0ea5e9 : 0x334155)
        : (dOpen ? 0x10b981 : 0x334155);

      const dMesh = makeEdgesBox(3.25, 0.64, 0.56, dCol, isFocus ? 0xfde047 : 0x7dd3fc, isFocus ? 0.96 : 0.72, isFocus ? 0.42 : 0.2);
      dMesh.position.set(xs[0], ry, 0);
      const iMesh = makeEdgesBox(3.25, 0.64, 0.56, iCol, isFocus ? 0xfde047 : 0xfbbf24, isFocus ? 0.96 : 0.72, isFocus ? 0.42 : 0.2);
      iMesh.position.set(xs[1], ry, 0);
      const fMesh = makeEdgesBox(3.25, 0.64, 0.56, fCol, dOpen ? 0x6ee7b7 : 0x64748b, isFocus ? 0.96 : 0.72, dOpen ? 0.45 : 0.18);
      fMesh.position.set(xs[2], ry, 0);
      g.add(dMesh, iMesh, fMesh);

      if (isFocus || !retDentry) { retDentry = dMesh; retInode = iMesh; retFile = fMesh; }

      const c0Cls = 't4-cell t7-vfs-cell ' + (isFocus && st.litDentry ? 'active-field' : (isFocus ? 'done-field' : 'dim-field'));
      const c1Cls = 't4-cell t7-vfs-cell ' + (isFocus && st.litInode ? 'active-field' : (isFocus ? 'done-field' : 'dim-field'));
      const c2Cls = 't4-cell t7-vfs-cell ' + (dOpen ? (st.litFile ? 'active-field' : 'done-field') : 'dim-field');

      addLabelFn(dMesh, rw.path, c0Cls, {
        title: `列1: dentry (${rw.key})`, structId: 'dentry',
        desc: 'devtmpfs dentry 只管目录树路径，d_inode 指向列2 inode。', loc: 'drivers/base/devtmpfs.c:219'
      }, { nodeId: `t7_vfs_r${ri}_c0`, dy: 3, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });

      const iTxt = rw.inodeTxt || rw.inodeText || ((rw.rdev === 'proc' || rw.rdev === 'procfs')
        ? 'proc: seq_file'
        : `dev_t ${rw.rdev}\n${dOpen ? 'cdev* i_cdev' : '*def_chr_fops'}`);
      addLabelFn(iMesh, iTxt, c1Cls, {
        title: (rw.rdev === 'proc' || rw.rdev === 'procfs') ? '列2: procfs inode' : `列2: inode (i_rdev=${rw.rdev})`, structId: 'inode',
        desc: (rw.rdev === 'proc' || rw.rdev === 'procfs') ? 'procfs 属性文件 inode：由 proc_create/seq_file 提供可读视图。' : 'init_special_inode 写入整数 dev_t 与 &def_chr_fops；首次 open 缓存 i_cdev。', loc: 'fs/inode.c:2336 · fs/char_dev.c:395'
      }, { nodeId: `t7_vfs_r${ri}_c1`, dy: 3, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });

      const defaultFops = rw.key === 'galcore'
        ? '&driver_fops'
        : (rw.key && rw.key.indexOf('hantro') >= 0
          ? '&hantrodec_fops'
          : (rw.key === 'mem'
            ? '&memory_fops'
            : (rw.key && rw.key.indexOf('heap') >= 0 ? '&dma_heap_fops' : '&misc_fops')));
      const activeFops = rw.fopsLabel || rw.fopsName || st.fopsLabel || st.fopsName || st.fileOpsLabel || defaultFops;
      const unopenTxt = st.unopenLabel || ((st.fopsName && /NULL/i.test(st.fopsName)) ? st.fopsName : '&def_chr_fops\n(未open)');
      const fTxt = rw.fileText
        ? rw.fileText
        : (rw.isMisc
          ? (dOpen ? (rw.miscTxt || `${activeFops}\npriv=${st.priv || '&carveout_heap'}`) : (rw.fileTxt || 'misc→lookup\n(二次换fops)'))
          : (dOpen
            ? `${activeFops}\npriv=${st.priv || '&carveout_heap'}`
            : (isFocus ? unopenTxt : (rw.fileTxt || `${activeFops}\n(共用 fops)`))));
      addLabelFn(fMesh, fTxt, c2Cls, {
        title: `列3: struct file #1 (${rw.key})`, structId: 'file',
        desc: dOpen ? '已由 replace_fops 替换成真实 fops 并填入 private_data！' : '尚未 open()，未创建打开句柄 struct file。', loc: st.fileLoc || 'fs/char_dev.c:412 · dma-heap.c:208'
      }, { nodeId: `t7_vfs_r${ri}_c2`, dy: 3, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });
    });

    return { group: g, dentryAnchorMesh: retDentry || back, inodeAnchorMesh: retInode || back, fileAnchorMesh: retFile || back };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 3: CdevMapProbesRack3D (1:1 FULL TAB 1 / TAB 4 SIZE!)
  // Chassis 5.0 x 14.0, M250 + M10 + M226 + M1 invariant buckets
  // -------------------------------------------------------------------
  function buildMatureCdevMapRack3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : 5.7;
    const cy = o.cy !== undefined ? o.cy : 5.4;
    const sc = o.scale || 1.0;
    const cd = o.state || { mode: 'none' };
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(5.8, 21.4, 0.28, 0x0b1528, 0x1e3a5f, 0.92, 0.42);
    back.position.set(0, -1.2, -0.42);
    g.add(back);

    // 唯一精简表头：cdev_map 指向 struct kobj_map，内含 255 个 struct probe * 桶头指针（与 chrdevs[] 独立）
    const rackHdr = makeEdgesBox(4.8, 0.44, 0.42, 0x065f46, 0x34d399, 0.96, 0.46);
    rackHdr.position.set(0, 10.2, 0);
    g.add(rackHdr);
    addLabelFn(rackHdr, '② static struct kobj_map *cdev_map;\n// 内含 struct probe *probes[255]', 't4-box', {
      title: '② static struct kobj_map *cdev_map — 按设备号反查 cdev/fops 的哈希桶表',
      structId: 'kobj_map',
      desc: 'static struct kobj_map *cdev_map（fs/char_dev.c:28）指向内核唯一的 kobj_map 对象，内部是 255 个链表头指针 probes[255]。只由 cdev_add() 插入 struct probe 节点、open() 时 kobj_lookup() 查找；alloc_chrdev_region() 不写这张表。',
      loc: 'fs/char_dev.c:28 · drivers/base/map.c:19-30,147-151'
    }, {
      nodeId: 't7_cdev_rackhdr', dy: -6, anchorCfg: { ax: 0, ay: 0.22, az: 0, attach: 'bottom' }
    });

    // Row 0: Primary registered major slot at y = +4.80 (world +10.20 matching Tab 1!)
    // pillarCount / litIdx / activeMinor / lit:"pillarN" 驱动「一维 probes[MAJOR] 链表 → 3D 分立柱」逐步生长
    function resolveCdevLitIdx(st) {
      if (typeof st.litIdx === 'number') return st.litIdx;
      if (typeof st.activeMinor === 'number') return st.activeMinor;
      if (typeof st.lit === 'string') {
        const m = /^pillar(\d+)$/.exec(st.lit);
        if (m) return Number(m[1]);
      }
      return -1;
    }
    function resolvePillarCount(st) {
      if (typeof st.pillarCount === 'number') return Math.max(0, Math.min(4, st.pillarCount));
      if (st.mode === 'pillar1') return 1;
      if (st.mode === 'pillar2') return 2;
      // dual / mature / 默认：展示完整 4 柱机架（教学拍用 pillarCount 逐步长出）
      return 4;
    }
    let m250Anchor = null, m250Cap = null;
    const ptrMesh = rackHdr;

    const isLibdecCdev = !!(cd.profile === 'libdec24' || cd.capText || cd.showDmaHeap || cd.memOpen !== undefined || cd.noneText || cd.deletedText);
    if (isLibdecCdev && cd.major !== 250 && cd.major !== 249 && cd.mode !== 'shared199') {
      let miscAnchor = null, miscCap = null, memMesh = null, heapMesh = null;
      if (cd.mode === 'none') {
        miscAnchor = makeEdgesBox(4.1, 0.64, 0.72, 0x0f172a, 0x38bdf8, 0.72, 0.24);
        miscAnchor.position.set(0, 5.60, 0);
        g.add(miscAnchor);
        addLabelFn(miscAnchor, cd.noneText || 'M10 (&misc_fops)\nmisc_list 暂无 vdec', 't4-cell t7-cdev-cell dim-field', {
          title: 'MISC_MAJOR=10 (&misc_fops 空载框架)', structId: 'miscdevice',
          desc: 'drivers/char/misc.c:297 已静态注册 MISC_MAJOR=10，但在 probe 调用 misc_register() 前，misc_list 中无节点。',
          loc: 'drivers/char/misc.c:297 · hantro_dec.c:3422'
        }, { nodeId: 't7_cdev_m10', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });
        miscCap = miscAnchor;
      } else if (cd.mode === 'reserve') {
        miscAnchor = makeEdgesBox(4.1, 0.64, 0.72, 0x451a03, 0xfbbf24, 0.88, 0.44);
        miscAnchor.position.set(0, 5.60, 0);
        g.add(miscAnchor);
        addLabelFn(miscAnchor, cd.reserveText || cd.reserveTxt || 'M10 probes[10]\n等待 misc_register()', 't4-cell t7-cdev-cell ' + (cd.lit === 'reserve' ? 'active-field' : 'done-field'), {
          title: 'probes[10] MISC_MAJOR 待挂接', structId: 'miscdevice',
          desc: 'hantrodec_probe() 正在解析 DTS reg/irq 与 48-bit DMA 掩码，下一步调用 misc_register() 分配动态 minor。',
          loc: 'hantro_dec.c:2553,2639-2643'
        }, { nodeId: 't7_cdev_m10', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });
        miscCap = miscAnchor;
      } else if (cd.mode === 'deleted') {
        miscAnchor = makeEdgesBox(4.1, 0.64, 0.72, 0x4c0519, 0xf43f5e, 0.85, 0.48);
        miscAnchor.position.set(0, 5.60, 0);
        g.add(miscAnchor);
        addLabelFn(miscAnchor, cd.deletedText || cd.delTxt || '- misc_deregister 已删\n(M10 list 清空)', 't4-cell t7-cdev-cell del-field', {
          title: 'misc_deregister(&subsys_mgr.hantrodec_dev)', structId: 'miscdevice',
          desc: 'rmmod 触发 hantrodec_remove()：释放 VCMD/umap 并调用 misc_deregister() 归还 M10 动态次号。',
          loc: 'hantro_dec.c:2965-2968'
        }, { nodeId: 't7_cdev_m10', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });
        miscCap = miscAnchor;
      } else {
        const m10G = new THREE.Group();
        m10G.position.set(0, 5.60, 0.22);
        g.add(m10G);
        const tray = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.24, 0.96), new THREE.MeshStandardMaterial({ color: 0x0c4a6e, roughness: 0.45 }));
        tray.position.set(0, -0.26, 0);
        m10G.add(tray);

        const cnt = cd.pillarCount !== undefined ? cd.pillarCount : (cd.mode === 'pillar1' ? 1 : 2);
        const slotDefs = [
          { nm: 'hantrodec', col: 0x10b981, active: (cd.lit === 'misc10' || cd.lit === 'pillar0' || cd.lit === 'hantrodec') },
          { nm: '_pp',       col: 0x38bdf8, active: (cd.lit === 'pillar1' || cd.lit === 'hantrodec_pp') },
          { nm: 'umap',      col: 0x2dd4bf, active: (cd.lit === 'umap') }
        ];
        const pillars = [];
        for (let k = 0; k < 3; k++) {
          const px = -1.25 + k * 1.25;
          const present = (k === 0) || (k === 1 && cnt >= 2) || (k === 2 && (cd.umapRegistered || cnt >= 3));
          const sd = slotDefs[k];
          if (present) {
            const pil = makeEdgesBox(0.84, 0.68, 0.78, sd.active ? 0xf59e0b : sd.col, sd.active ? 0xfde047 : 0x6ee7b7, 0.97, sd.active ? 0.68 : 0.38);
            pil.position.set(px, 0.14, 0.12);
            m10G.add(pil);
            pillars.push(pil);
          } else {
            const ghostP = makeEdgesBox(0.76, 0.50, 0.42, 0x0f172a, 0x334155, 0.34, 0.12);
            ghostP.position.set(px, 0.08, 0);
            m10G.add(ghostP);
            pillars.push(null);
          }
        }
        const isM10Lit = (cd.lit === 'misc10' || cd.lit === 'pillar0' || cd.lit === 'pillar1' || cd.lit === 'hantrodec' || cd.lit === 'hantrodec_pp');
        const cap = makeEdgesBox(4.2, 0.24, 0.88, isM10Lit ? 0x10b981 : 0x0284c7, isM10Lit ? 0x6ee7b7 : 0x7dd3fc, 0.98, isM10Lit ? 0.56 : 0.34);
        cap.position.set(0, 0.58, 0.08);
        m10G.add(cap);
        addLabelFn(cap, cd.capText || 'M10: struct miscdevice *\n// ops: &misc_fops → &hantrodec_fops', 't4-cell t7-cdev-cell ' + (isM10Lit ? 'active-field' : 'done-field'), {
          title: 'cdev_map->probes[10] · MISC_MAJOR=10 → misc_list',
          structId: 'miscdevice',
          desc: 'drivers/char/misc.c:297 注册 MISC_MAJOR=10 (&misc_fops)；hantro_dec.c:2643 调 misc_register() 分配动态次号并链入 misc_list；open() 二次 replace_fops(&hantrodec_fops)！',
          loc: cd.reserveLoc || 'drivers/char/misc.c:297 · hantro_dec.c:2643'
        }, { nodeId: 't7_cdev_m10', yOffset: -0.45, dy: 2, anchorCfg: { ax: 0, ay: -0.45, az: 0, attach: 'top' } });

        miscAnchor = (cd.lit === 'pillar1' && pillars[1]) ? pillars[1] : (pillars[0] || cap);
        miscCap = cap;
      }

      const isMemLit = cd.lit === 'mem1';
      memMesh = makeEdgesBox(4.2, 0.64, 0.98, isMemLit ? 0xd97706 : (cd.memOpen ? 0x059669 : 0x0284c7), isMemLit ? 0xfde047 : 0xbae6fd, 0.97, isMemLit ? 0.66 : 0.34);
      memMesh.position.set(0, 1.15, 0.24);
      g.add(memMesh);
      addLabelFn(memMesh, cd.m1Lbl || 'M1: struct cdev *\n// ops: &memory_fops · /dev/mem', 't4-cell t7-cdev-cell ' + (isMemLit ? 'active-field' : (cd.memOpen ? 'done-field' : '')), {
        title: 'M1: MEM_MAJOR · struct cdev * → &memory_fops · /dev/mem 1:1',
        structId: 'cdev',
        desc: '因 hantrodec_fops.mmap == NULL，dwl_linux_hw.c:542 额外 open("/dev/mem")，通过 M1 (&memory_fops->mmap) 映射 VCMD 3×2MB DMA 物理池！',
        loc: 'drivers/char/mem.c:768 · dwl_linux_hw.c:542,640'
      }, { nodeId: 't7_cdev_m1', dy: 2, anchorCfg: { ax: 0, ay: -0.32, az: 0.24, attach: 'top' } });

      if (cd.showDmaHeap) {
        const isHeapLit = (cd.lit === 'heap_dyn' || cd.lit === 'reserve');
        heapMesh = makeEdgesBox(4.2, 0.64, 0.98, isHeapLit ? 0xd97706 : 0x0f766e, isHeapLit ? 0xfde047 : 0x5eead4, 0.97, isHeapLit ? 0.66 : 0.34);
        heapMesh.position.set(0, -3.25, 0.24);
        g.add(heapMesh);
        addLabelFn(heapMesh, cd.mHeapLbl || 'dynM: struct cdev *\n// ops: &dma_heap_fops · cacheable', 't4-cell t7-cdev-cell ' + (isHeapLit ? 'active-field' : 'done-field'), {
          title: 'dynM: alloc_chrdev_region 动态主号 · struct cdev * → &dma_heap_fops',
          structId: 'cdev',
          desc: 'drivers/dma-buf/dma-heap.c:482 通过 alloc_chrdev_region 动态申请主设备号供 /dev/dma_heap/carveout-heap-cacheable 分配输出帧 DMA-BUF。',
          loc: 'drivers/dma-buf/dma-heap.c:304,482 · dwl_linux.c:896'
        }, { nodeId: 't7_cdev_heap', dy: 2, anchorCfg: { ax: 0, ay: -0.32, az: 0.24, attach: 'top' } });
      } else {
        const ref1 = makeEdgesBox(4.2, 0.58, 0.88, 0x0f172a, 0x475569, 0.82, 0.16);
        ref1.position.set(0, -3.25, 0.20);
        g.add(ref1);
        addLabelFn(ref1, 'M4: struct cdev *\n// ops: &tty_fops 参照桶', 't4-cell t7-cdev-cell dim-field', {
          title: 'M4: TTY_MAJOR · struct cdev * 参照', structId: 'cdev',
          desc: '仅作 probes[255] 主设备号桶位对照；libdec24 驱动自身不使用动态主号区间。', loc: 'drivers/tty/tty_io.c'
        }, { nodeId: 't7_cdev_ref', dy: 2, anchorCfg: { ax: 0, ay: -0.29, az: 0.20, attach: 'top' } });
      }

      const ref2 = makeEdgesBox(4.2, 0.58, 0.88, 0x0f172a, 0x475569, 0.82, 0.16);
      ref2.position.set(0, -7.65, 0.20);
      g.add(ref2);
      addLabelFn(ref2, 'M226: struct cdev *\n// ops: &drm_fops 参照桶', 't4-cell t7-cdev-cell dim-field', {
        title: 'M226: DRM_MAJOR · struct cdev * → &drm_stub_fops 参照', structId: 'cdev',
        desc: 'Linux 内核标准 DRM 字符设备主号参照（展示多子系统共用 probes[255] 哈希桶结构）。', loc: 'drivers/gpu/drm/drm_drv.c:1090'
      }, { nodeId: 't7_cdev_m226', dy: 2, anchorCfg: { ax: 0, ay: -0.29, az: 0.20, attach: 'top' } });

      const activeProbe = isMemLit ? memMesh : ((cd.lit === 'heap_dyn' && heapMesh) ? heapMesh : miscAnchor);
      const activeCap = (cd.lit === 'heap_dyn' && heapMesh) ? heapMesh : (isMemLit ? memMesh : miscCap);
      return { group: g, probeAnchorMesh: activeProbe, fopsCapMesh: activeCap, miscMesh: miscAnchor, memMesh, heapMesh, ptrMesh, entityMesh: back };
    }

    if (cd.mode === 'none' || cd.mode === 'empty250') {
      const maj = cd.major || 250;
      m250Anchor = makeEdgesBox(3.1, 0.54, 0.72, 0x0f172a, 0x475569, 0.55, 0.2);
      m250Anchor.position.set(0, 5.60, 0);
      g.add(m250Anchor);
      m250Anchor.userData.getWorld = (v) => { m250Anchor.updateMatrixWorld(true); return m250Anchor.getWorldPosition(v); };
      const emptyLbl = cd.emptyLabel || `probes[${maj}] 空桶\n(->NULL)`;
      addLabelFn(m250Anchor, emptyLbl, 't4-cell t7-cdev-cell dim-field', {
        title: `cdev_map->probes[${maj}] 空桶（一维指针数组槽）`,
        structId: 'kobj_map',
        desc: (cd.mapHint ? cd.mapHint + '。' : '') + '源码是 struct probe *probes[255] 一维桶头数组。3D 机架把「桶行」画成托盘，不是三维数组。',
        loc: 'drivers/base/map.c:19-30'
      }, {
        nodeId: 't7_cdev_m250_none', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' }
      });
      m250Cap = m250Anchor;
    } else if (cd.mode === 'shared199' || cd.mode === 'shared_bar') {
      const barLit = cd.lit === 'pillar0';
      const maj = cd.major || 199;
      const bar = makeEdgesBox(4.15, 0.66, 0.72, barLit ? 0xd97706 : 0xfbbf24, barLit ? 0xfde047 : 0xfef08a, 0.96, barLit ? 0.68 : 0.40);
      bar.position.set(0, 5.60, 0);
      g.add(bar);
      addLabelFn(bar, cd.sharedLbl || 'M199: &driver_fops\n[galcore 0..255 共享]', 't4-cell t7-cdev-cell ' + (barLit ? 'active-field' : 'done-field'), {
        title: cd.sharedTitle || 'M199: galcore (&driver_fops · 0..255 全段共享)',
        structId: 'cdev',
        desc: cd.sharedDesc || 'register_chrdev(199, "galcore", &driver_fops) 向 probes[199] 插入一根 range=256 共享横条（双核共用 /dev/galcore）。',
        loc: cd.reserveLoc || 'hal/os/linux/kernel/gc_hal_kernel_driver.c:1038'
      }, { nodeId: cd.mode === 'shared_bar' ? 't7_cdev_shared' : 't7_cdev_m199', dy: 4, anchorCfg: { ax: 0, ay: -0.33, az: 0, attach: 'top' } });
      m250Anchor = bar;
      m250Cap = bar;
    } else if (cd.mode === 'reserve') {
      const maj = cd.major || 250;
      m250Anchor = makeEdgesBox(3.1, 0.54, 0.72, 0x0f172a, 0x475569, 0.55, 0.20);
      m250Anchor.position.set(0, 5.60, 0);
      g.add(m250Anchor);
      addLabelFn(m250Anchor, cd.reserveTxt || `probes[${maj}]: struct probe * = NULL;\n// 空桶 · alloc 只写 chrdevs[]`, 't4-cell t7-cdev-cell ' + (cd.lit === 'reserve' ? 'active-field' : 'done-field'), {
        title: `cdev_map->probes[${maj}] 空桶（cdev_add 之前）`, structId: 'kobj_map',
        desc: cd.reserveDesc || `alloc_chrdev_region() 只写 chrdevs[${maj}] 的 char_device_struct（cdev=NULL），并把 dev_t 回写调用方；它不创建 struct probe，也不写 cdev_map。此刻 probes[${maj}] 仍是空桶，必须等 cdev_add()->kobj_map() 才插入 struct probe。`,
        loc: cd.reserveLoc || 'fs/char_dev.c:96-145,236 · drivers/base/map.c:19-30,95-130'
      }, { nodeId: 't7_cdev_reserve', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });
      m250Cap = m250Anchor;
    } else if (cd.mode === 'deleted') {
      const maj = cd.major || 250;
      m250Anchor = makeEdgesBox(4.0, 0.62, 0.72, 0x4c0519, 0xf43f5e, 0.82, 0.48);
      m250Anchor.position.set(0, 5.60, 0);
      g.add(m250Anchor);
      addLabelFn(m250Anchor, cd.delTxt || `- M${maj}第0柱已删!\n(cdev_del 摘桶)`, 't4-cell t7-cdev-cell del-field', null, {
        nodeId: 't7_cdev_del', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' }
      });
      m250Cap = m250Anchor;
    } else {
      const m250G = new THREE.Group();
      m250G.position.set(0, 5.60, 0);
      g.add(m250G);
      const tray = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.22, 0.88), new THREE.MeshStandardMaterial({ color: 0x172554, roughness: 0.5 }));
      tray.position.set(0, -0.26, 0);
      m250G.add(tray);

      const cnt = resolvePillarCount(cd);
      const litIdx = resolveCdevLitIdx(cd);
      const pilColors = [0x84cc16, 0x10b981, 0x38bdf8, 0x2dd4bf];
      const pillars = [];
      for (let k = 0; k < cnt; k++) {
        const px = cnt === 1 ? -1.45 : (-1.45 + k * 0.96);
        const isLit = (litIdx >= 0 && k === litIdx) || (litIdx < 0 && k === 0 && cd.lit === 'pillar0');
        const pil = makeEdgesBox(0.56, 0.66, 0.52, isLit ? 0xf59e0b : pilColors[k], isLit ? 0xfde047 : 0x34d399, 0.96, isLit ? 0.65 : 0.36);
        pil.position.set(px, 0.14, 0);
        m250G.add(pil);
        pillars.push(pil);
      }
      // Show subtle unpopulated pillar slots up to 4 so M250 tray always reflects 4 minor slots!
      if (cnt < 4) {
        for (let k = cnt; k < 4; k++) {
          const px = -1.45 + k * 0.96;
          const ghostP = makeEdgesBox(0.52, 0.54, 0.44, 0x0f172a, 0x334155, 0.35, 0.12);
          ghostP.position.set(px, 0.08, 0);
          m250G.add(ghostP);
        }
      }
      const anyLit = litIdx >= 0 || cd.lit === 'pillar0';
      if (cnt > 0) {
        const cap = makeEdgesBox(4.1, 0.22, 0.72, 0x10b981, 0x6ee7b7, 0.98, 0.55);
        cap.position.set(0, 0.58, 0);
        m250G.add(cap);
        const capMaj = cd.major || 250;
        const capFops = cd.fopsName || '&dma_heap_fops';
        const capTxt = cd.major
          ? `M${capMaj}: ${cnt}柱共用\n${capFops}`
          : `probes[250]→struct cdev (${cnt}柱)\nconst file_operations *`;
        const mapHint = cd.mapHint || `一维 probes[${capMaj}] 链表 ${cnt} 节点 → 3D ${cnt} 柱`;
        addLabelFn(cap, capTxt, 't4-cell t7-cdev-cell ' + (anyLit ? 'active-field' : 'done-field'), {
          title: `cdev_map->probes[${capMaj}] (${cnt} 柱共用 ${capFops})`,
          structId: 'cdev',
          desc: `${mapHint}。内存仍是一维桶头 probes[${capMaj}]→probe→next…；3D 把每个 range=1 的链表节点立成柱，顶帽共用 ${capFops}。`,
          loc: cd.reserveLoc || 'drivers/base/map.c:19-30 · fs/char_dev.c:479'
        }, { nodeId: 't7_cdev_m250', yOffset: 0.35, dy: -2, anchorCfg: { ax: 0, ay: 0.15, az: 0, attach: 'top' } });
        m250Cap = cap;
      } else {
        const emptyMaj = cd.major || 250;
        addLabelFn(tray, `probes[${emptyMaj}]=NULL\n(托盘空 · 尚无柱)`, 't4-cell t7-cdev-cell dim-field', {
          title: `probes[${emptyMaj}] 空链表`,
          structId: 'kobj_map',
          desc: '一维数组槽存在，但链表头为 NULL。等 cdev_add 才长出柱。',
          loc: 'drivers/base/map.c:19-30'
        }, { nodeId: 't7_cdev_m250_tray', yOffset: 0.25, dy: -2, anchorCfg: { ax: 0, ay: -0.12, az: 0, attach: 'top' } });
        m250Cap = tray;
      }
      m250Anchor = pillars[Math.max(0, litIdx)] || pillars[0] || tray;
    }
    if (m250Anchor) {
      m250Anchor.userData.getWorld = (v) => { m250Anchor.updateMatrixWorld(true); return m250Anchor.getWorldPosition(v); };
    }

    // Invariant Baseline Reference Buckets (M10, M226, M1) — identical to Tab 1 Zone 3 Upper!
    let miscBarMesh = null;
    [
      { major: 10,  y: -1.65, col: 0x0ea5e9, lbl: cd.m10Lbl || cd.miscLabel || 'M10: cdev* &misc_fops',
        title: cd.m10Title || cd.miscTitle || 'M10: MISC_MAJOR (&misc_fops)',
        desc: cd.m10Desc || cd.miscDesc || 'misc_register() 共享 probes[10] 一整段 range=256 的 &misc_fops！',
        loc: cd.m10Loc || cd.miscLoc || 'drivers/char/misc.c:122-165' },
      { major: 226, y: -5.65, col: 0x38bdf8, lbl: cd.mMidLbl || 'M226: cdev* &drm_fops',
        title: cd.mMidTitle || 'M226: DRM_MAJOR (&drm_stub_fops)',
        desc: cd.mMidDesc || 'DRM 显示/GPU 驱动框架占据 Major 226 共享长条。',
        loc: cd.mMidLoc || 'drivers/gpu/drm/drm_drv.c:1090' },
      { major: 1,   y: -9.65, col: 0x0284c7, lbl: cd.m1Lbl || 'M1: cdev* &memory_fops',
        title: cd.m1Title || 'M1: MEM_MAJOR (&memory_fops · /dev/mem, /dev/null)',
        desc: cd.m1Desc || 'fs_initcall(chr_dev_init) 静态注册 Major 1 共享长条。',
        loc: cd.m1Loc || 'drivers/char/mem.c:768-792' }
    ].forEach(md => {
      const isMiscLit = md.major === 10 && (cd.mode === 'misc10' || cd.lit === 'misc10');
      const bar = makeEdgesBox(4.1, 0.60, 0.72, isMiscLit ? 0xd97706 : md.col, isMiscLit ? 0xfde047 : 0xbae6fd, 0.94, isMiscLit ? 0.65 : 0.34);
      bar.position.set(0, md.y, 0);
      g.add(bar);
      if (md.major === 10) miscBarMesh = bar;
      bar.userData.getWorld = (v) => { bar.updateMatrixWorld(true); return bar.getWorldPosition(v); };
      // 链表拍只保留 M10 对照条，隐藏 M226/M1 标签，避免与链表字段标签抢空间
      if (!(o.quiet && md.major !== 10)) {
        addLabelFn(bar, md.lbl, 't4-cell t7-cdev-cell ' + (isMiscLit ? 'active-field' : ''), {
          title: md.title, structId: md.major === 10 ? 'probe' : 'cdev', desc: md.desc, loc: md.loc
        }, { nodeId: `t7_cdev_m${md.major}`, dy: 2, anchorCfg: { ax: 0, ay: -0.30, az: 0, attach: 'top' } });
      }
    });

    return {
      group: g,
      probeAnchorMesh: m250Anchor,   // 机架上的桶行（probes[250] 那一格）——语义是「实体内部成员」
      fopsCapMesh: m250Cap,
      miscMesh: miscBarMesh,
      ptrMesh: ptrMesh,              // ★ cdev_map 指针节点——外部箭头应指向这里，不是机架
      entityMesh: back               // struct kobj_map 实体背板
    };
  }

  // -------------------------------------------------------------------
  // PROBE LINKED LIST: ProbesBucketLinkedList3D
  //  真实链表可视化：probes[250] 桶头 → struct probe 节点（next 串）→ base 哨兵 → NULL
  //  每个 probe.data ↓ 指向一个 struct cdev；所有 cdev.ops → &dma_heap_fops
  //  源码依据：drivers/base/map.c:19-30,31-64,95-130,135-154
  // -------------------------------------------------------------------
  function buildProbeLinkedList3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const st = o.state || {};
    const count = Math.max(0, Math.min(4, (st.count !== undefined ? st.count : 4)));
    const cx = o.cx !== undefined ? o.cx : 0;
    const cy = o.cy !== undefined ? o.cy : -3.0;
    const sc = o.scale || 1.0;
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    // 四个 dma_heap_add() 调用点（本地源码 6.6）：
    //   carveout_heap.c:719 / :730(cacheable) / cma_heap.c:402 / system_heap.c:432
    // minor 由 xa_alloc 运行时分配，250:x 只是示意；这里显式标注 heap 身份，避免「匿名柱」歧义。
    const HEAP_NAMES = ['carveout', 'carveout-cacheable', 'cma', 'system'];
    const NODE_EDG = [0xbef264, 0x6ee7b7, 0x7dd3fc, 0x5eead4];
    const NODE_Y = 2.6;
    const NODE_X0 = -4.8;
    const DX = 3.8;
    const CDEV_Y = -1.4;
    const BUCKET_X = -8.4;

    const tag = (mesh, text, cls, title, desc, loc, opt) =>
      addLabelFn(mesh, text, cls, { title: title, desc: desc, loc: loc }, opt || {});

    // 标题横幅：区分「数组桶」与「链表节点」
    const titleBar = makeEdgesBox(16.4, 0.46, 0.34, 0x0f172a, 0x38bdf8, 0.96, 0.42);
    titleBar.position.set(0.2, 5.30, -0.1);
    g.add(titleBar);
    tag(titleBar,
      'probes[255] = 桶头数组 · 桶里挂 struct probe 的 next 链表',
      't4-layer-tag probe-list-title',
      '数组是桶，链表才是设备登记',
      'probes[255] 只有 255 个 struct probe * 桶头。真正的登记节点是 struct probe，通过 next 串成单链表。kobj_map() 用头插法 p->next=*s; *s=p 插入（map.c:95-130）。',
      'drivers/base/map.c:19-30,95-130',
      { nodeId: 'probe_list_title', dy: -6, anchorCfg: { ax: 0, ay: 0.23, az: 0, attach: 'bottom' } });

    // 桶头：数组槽（不是设备）
    const bucket = makeEdgesBox(2.8, 2.0, 0.64, 0x1e293b, 0x64748b, 0.96, 0.34);
    bucket.position.set(BUCKET_X, NODE_Y, 0);
    g.add(bucket);
    bucket.userData.getWorld = (v) => { bucket.updateMatrixWorld(true); return bucket.getWorldPosition(v); };
    tag(bucket,
      st.bucketLabel || ('probes[250]\n桶头指针\n(struct probe *)'),
      't4-cell probe-list-bucket',
      'probes[250] —— 数组槽 = 链表头指针',
      '这是 struct kobj_map::probes[250]，类型 struct probe *。它不是设备，只是指向链表首节点。下标 = MAJOR(dev)%255；250%255=250 只是巧合。kobj_map_init() 把 255 槽全预置成 base 哨兵。',
      'drivers/base/map.c:28,95-130,147-151',
      { nodeId: 'probe_list_bucket', dy: 2, anchorCfg: { ax: 0, ay: -1.0, az: 0, attach: 'bottom' } });

    let sentinelMesh = null, fopsCapMesh = null, headMesh = null, nullMesh = null;
    const nodeMeshes = [], cdevMeshes = [];

    // base 哨兵 + NULL 的公共构造（空桶与满桶都画，保证「空线」永远可见）
    function makeSentinel(baseX, label) {
      const sm = makeEdgesBox(2.6, 2.05, 0.60, 0x1f2937, 0x94a3b8, 0.94, 0.34);
      sm.position.set(baseX, NODE_Y, 0);
      g.add(sm);
      tag(sm, label, 't4-cell probe-list-sentinel',
        'base 哨兵：所有桶的公共链尾',
        'kobj_map_init() 把 base 填成 dev=1, range=~0, get=base_probe，255 个桶头全指向它。base 由 kzalloc 分配，所以 base->next = NULL。真实链表末端是 base → NULL，不会凭空消失。',
        'drivers/base/map.c:135-154',
        { nodeId: 'probe_list_base', dy: 2, anchorCfg: { ax: 0, ay: -1.03, az: 0, attach: 'bottom' } });
      const nm = makeEdgesBox(1.2, 0.66, 0.40, 0x450a0a, 0xf87171, 0.94, 0.44);
      nm.position.set(baseX + 2.1, NODE_Y + 0.65, 0);
      g.add(nm);
      g.add(makeStraightArrow(new THREE.Vector3(baseX + 1.42, NODE_Y + 0.65, 0.08), new THREE.Vector3(baseX + 1.54, NODE_Y + 0.65, 0.08), 0x94a3b8, 0.042));
      tag(nm, 'NULL', 't4-cell probe-list-null',
        '链表终点 NULL',
        'probe->next 走到 NULL 才结束；base->next 也是 NULL（kzalloc 零初始化）。',
        'drivers/base/map.c:95-130,135-154',
        { nodeId: 'probe_list_null', dy: 1, anchorCfg: { ax: 0, ay: -0.40, az: 0, attach: 'bottom' } });
      return { sentinel: sm, nullBox: nm };
    }

    if (count === 0) {
      // 空桶：probes[250] → base → NULL（没有真实设备，但链尾仍在）
      const baseX = BUCKET_X + DX;
      g.add(makeStraightArrow(new THREE.Vector3(BUCKET_X + 1.45, NODE_Y, 0.06), new THREE.Vector3(baseX - 1.45, NODE_Y, 0.06), 0x38bdf8, 0.058));
      const tail = makeSentinel(baseX,
        'base 哨兵（kobj_map_init 预置）\ndev=1 · range=~0 · get=base_probe\nnext = NULL\n→ 空桶也有这一步');
      sentinelMesh = tail.sentinel;
      nullMesh = tail.nullBox;
      headMesh = sentinelMesh;
    } else {
      // 桶头 → p0（头插法：最新节点在链头）
      g.add(makeStraightArrow(new THREE.Vector3(BUCKET_X + 1.45, NODE_Y, 0.06), new THREE.Vector3(NODE_X0 - 1.42, NODE_Y, 0.06), 0x38bdf8, 0.060));

      for (let i = 0; i < count; i++) {
        const nx = NODE_X0 + i * DX;
        const ng = new THREE.Group();
        ng.position.set(nx, NODE_Y, 0);
        g.add(ng);
        const back = makeEdgesBox(2.6, 2.05, 0.60, 0x0b1528, NODE_EDG[i], 0.97, 0.36);
        ng.add(back);
        // 四个字段砖：next / dev / range / data（逐字段可视化，不是匿名柱）
        [['next', 0x0284c7, 0.65], ['dev', 0xd97706, 0.22],
         ['range', 0x7c3aed, -0.21], ['data', 0xea580c, -0.64]].forEach(f => {
          const b = makeEdgesBox(2.24, 0.33, 0.62, f[1], 0xe2e8f0, 0.92, 0.42);
          b.position.set(0, f[2], 0.03);
          ng.add(b);
        });
        const hname = (st.names && st.names[i]) || HEAP_NAMES[i];
        const minor = (st.minors && st.minors[i] !== undefined) ? st.minors[i] : i;
        tag(back,
          'p' + i + ' [' + hname + ']  250:' + minor + '\n' +
          'next → ' + (i < count - 1 ? 'p' + (i + 1) : 'base') + ' · range=1\n' +
          'data → cdev' + i,
          't4-cell probe-list-node',
          'struct probe 节点 p' + i + ' —— ' + hname,
          '链表节点，不是独立设备。next 指向下一节点；dev/range 是 cdev.dev/count 的副本；data 是 void*，指向 struct cdev。fops 不在 probe 里。完整五字段见鼠标悬浮提示。',
          'drivers/base/map.c:19-30,95-130 · fs/char_dev.c:479-481',
          { nodeId: 'probe_list_node' + i, dy: -58 - (i % 2) * 34, anchorCfg: { ax: 0, ay: 1.05, az: 0, attach: 'bottom' } });

        const nextAnchor = new THREE.Object3D();
        nextAnchor.position.set(1.40, 0.65, 0.10);
        ng.add(nextAnchor);
        nextAnchor.userData.getWorld = (v) => { nextAnchor.updateMatrixWorld(true); return nextAnchor.getWorldPosition(v); };
        const dataAnchor = new THREE.Object3D();
        dataAnchor.position.set(0, -1.08, 0.10);
        ng.add(dataAnchor);
        dataAnchor.userData.getWorld = (v) => { dataAnchor.updateMatrixWorld(true); return dataAnchor.getWorldPosition(v); };
        nodeMeshes.push({ group: ng, back: back, nextAnchor: nextAnchor, dataAnchor: dataAnchor });
        if (i === 0) headMesh = back;

        if (i < count - 1) {
          g.add(makeStraightArrow(
            new THREE.Vector3(nx + 1.42, NODE_Y + 0.65, 0.08),
            new THREE.Vector3(nx + DX - 1.42, NODE_Y + 0.65, 0.08),
            0x38bdf8, 0.054));
        }
      }

      // 最后节点 → base 哨兵
      const baseX = NODE_X0 + count * DX;
      const lastRight = NODE_X0 + (count - 1) * DX + 1.42;
      g.add(makeStraightArrow(new THREE.Vector3(lastRight, NODE_Y + 0.65, 0.08), new THREE.Vector3(baseX - 1.42, NODE_Y + 0.65, 0.08), 0x38bdf8, 0.054));
      const tail = makeSentinel(baseX,
        'base 哨兵（kobj_map_init 预置）\ndev=1 · range=~0\nget=base_probe · next=NULL\n← 真实链尾');
      sentinelMesh = tail.sentinel;
      nullMesh = tail.nullBox;

      // 每个 probe.data ↓ 一个 cdev；每个 cdev.ops → 同一顶帽
      for (let i = 0; i < count; i++) {
        const nx = NODE_X0 + i * DX;
        const cb = makeEdgesBox(2.5, 1.55, 0.60, 0x052e2b, 0x34d399, 0.97, 0.42);
        cb.position.set(nx, CDEV_Y, 0);
        g.add(cb);
        cb.userData.getWorld = (v) => { cb.updateMatrixWorld(true); return cb.getWorldPosition(v); };
        const hname = (st.names && st.names[i]) || HEAP_NAMES[i];
        const minor = (st.minors && st.minors[i] !== undefined) ? st.minors[i] : i;
        tag(cb,
          'cdev' + i + ' [' + hname + ']\n' +
          'dev=250:' + minor + ' · count=1\n' +
          'ops → &dma_heap_fops',
          't4-cell probe-list-cdev',
          'struct cdev' + i + ' —— ' + hname,
          'probe.data 指向这个 cdev（不是 fops）。cdev.dev/count 与 probe.dev/range 是同一个值写两处。cdev.ops 才存 &dma_heap_fops。',
          'include/linux/cdev.h:14-21 · fs/char_dev.c:479-481',
          { nodeId: 'probe_list_cdev' + i, dy: 4 + (i % 2) * 34, anchorCfg: { ax: 0, ay: -0.80, az: 0, attach: 'bottom' } });
        cdevMeshes.push(cb);
        g.add(makeStraightArrow(new THREE.Vector3(nx, NODE_Y - 1.10, 0.10), new THREE.Vector3(nx, CDEV_Y + 0.82, 0.10), 0xea580c, 0.060));
      }

      const capW = DX * (count - 1) + 3.0;
      fopsCapMesh = makeEdgesBox(capW, 0.56, 0.64, 0x4c1d95, 0xc4b5fd, 0.98, 0.60);
      fopsCapMesh.position.set(NODE_X0 + (count - 1) * DX * 0.5, CDEV_Y - 1.55, 0);
      g.add(fopsCapMesh);
      fopsCapMesh.userData.getWorld = (v) => { fopsCapMesh.updateMatrixWorld(true); return fopsCapMesh.getWorldPosition(v); };
      tag(fopsCapMesh,
        '&dma_heap_fops（唯一一份 · ' + count + ' 个 cdev 共用）',
        't4-cell probe-list-fops',
        '共享的 &dma_heap_fops',
        'cdev_init(&heap->heap_cdev, &dma_heap_fops) 把同一个 fops 指针写进每个 cdev.ops。fops 不在 probe 里。',
        'drivers/dma-buf/dma-heap.c:304-311,420',
        { nodeId: 'probe_list_fops', dy: 1, anchorCfg: { ax: 0, ay: -0.30, az: 0, attach: 'bottom' } });
      for (let i = 0; i < count; i++) {
        const nx = NODE_X0 + i * DX;
        g.add(makeStraightArrow(new THREE.Vector3(nx, CDEV_Y - 0.80, 0.10), new THREE.Vector3(nx, CDEV_Y - 1.26, 0.10), 0xa78bfa, 0.046));
      }
    }

    // 读图例：箭头颜色语义 + 头插法提示
    const legend = makeEdgesBox(16.4, 0.40, 0.30, 0x0b1528, 0xf59e0b, 0.94, 0.32);
    legend.position.set(0.2, -4.05, -0.1);
    g.add(legend);
    tag(legend,
      '蓝=next链(头插法,最新在链头) · 橙=probe.data→cdev · 紫=cdev.ops→fops · 灰=base哨兵→NULL',
      't4-layer-tag probe-list-legend',
      '链表读图例',
      'kobj_map() 是头插法：p->next=*s; *s=p（map.c:95-130），遍历顺序与注册顺序相反；链尾永远是 base → NULL。',
      'drivers/base/map.c:95-130,135-154',
      { nodeId: 'probe_list_legend', dy: 5, anchorCfg: { ax: 0, ay: 0.20, az: 0, attach: 'top' } });

    return {
      group: g,
      bucketMesh: bucket,
      headMesh: headMesh,
      sentinelMesh: sentinelMesh,
      nullMesh: nullMesh,
      nodeMeshes: nodeMeshes,
      cdevMeshes: cdevMeshes,
      fopsCapMesh: fopsCapMesh,
      count: count
    };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 4: XArrayDispatchRack3D (1:1 FULL TAB 1 ZONE 3 LOWER!)
  // Real XArray splits strictly into:
  //   Top Struct Container: `struct xarray <var>` { xa_lock; xa_flags; *xa_head; }
  //   Pointer Edge: `*xa_head -> struct xa_node`
  //   Bottom Array Container: `struct xa_node` member `void __rcu *slots[64]`
  // Non-XArray callers (hasCustomSlots / GCHAL dispatch) retain compact switch rack.
  // -------------------------------------------------------------------
  function buildMatureXArrayRack3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : 5.7;
    const cy = o.cy !== undefined ? o.cy : -8.3;
    const sc = o.scale || 1.0;
    const xa = o.state || { slots: 4, litIdx: -1, prefix: 'XA' };
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const isPhys = xa.prefix === 'PHYS_XA';
    const isGchal = xa.prefix === 'GCHAL';
    if (!document.getElementById('prefab-xa-inner-css')) {
      const xst = document.createElement('style');
      xst.id = 'prefab-xa-inner-css';
      xst.textContent = `
        .label-3d.t4-layer-tag.xa-struct-tag {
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
        .label-3d.t4-cell.xa-struct-field {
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
        .label-3d.t4-cell.xa-struct-field.active-field {
          border-color: #38bdf8 !important;
          color: #e0f2fe !important;
          background: rgba(10, 28, 52, 0.96) !important;
          box-shadow: 0 0 10px rgba(56, 189, 248, 0.32);
        }
        .label-3d.t4-layer-tag.xa-node-tag {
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
        .label-3d.xa-inner-hdr {
          max-width: calc(225px * var(--lbl-zoom, 1)) !important;
          font-size: calc(5.8px * var(--lbl-zoom, 1)) !important;
          line-height: 1.08 !important;
          padding: calc(1px * var(--lbl-zoom, 1)) calc(3.5px * var(--lbl-zoom, 1)) !important;
          white-space: pre-line !important;
          text-align: left !important;
          background: rgba(15, 23, 42, 0.96) !important;
          border-color: #60a5fa !important;
          color: #dbeafe !important;
        }
        .label-3d.t1-xa-slot {
          max-width: calc(235px * var(--lbl-zoom, 1)) !important;
          font-size: calc(6.0px * var(--lbl-zoom, 1)) !important;
          white-space: pre-line !important;
          text-align: left !important;
          line-height: 1.08 !important;
          padding: calc(1px * var(--lbl-zoom, 1)) calc(3.5px * var(--lbl-zoom, 1)) !important;
        }
      `;
      document.head.appendChild(xst);
    }

    const defaultHdr = isGchal
      ? 'uint32_t cmd = 30000;\n// gckDEVICE ioctl 二级分发表'
      : (isPhys
        ? 'static DEFINE_XARRAY(carveout_phys_map);\n// 结构体变量: static struct xarray carveout_phys_map;'
        : 'static DEFINE_XARRAY_ALLOC(dma_heap_minors);\n// 结构体变量: static struct xarray dma_heap_minors;');
    const resolvedHdr = xa.headerLabel || xa.hdrLabel || xa.hdrText || defaultHdr;
    const hasCustomSlots = !!(xa.opsNames || xa.labels || Array.isArray(xa.slots) || xa.headerLabel || xa.hdrLabel || xa.hdrText);
    const isRealXArray = !isGchal && (isPhys || !hasCustomSlots || /xarray|dma_heap_minors|carveout_phys_map/i.test(resolvedHdr));

    const slotStrings = Array.isArray(xa.slots) ? xa.slots : null;
    const rawOps = xa.opsNames || xa.labels || slotStrings || (isGchal
      ? ['cmd[0]: ATTACH', 'cmd[1]: ALLOC 40VA', 'cmd[2]: vm_mmap', 'cmd[3]: COMMIT WLFE']
      : (isPhys
        ? [
          'slots[0] = (void *)backing;\n// void * → struct carveout_heap_backing * (paddr>>PAGE_SHIFT)',
          'slots[1] = (void *)backing;\n// void * → struct carveout_heap_backing * (paddr>>PAGE_SHIFT)',
          'slots[2] = NULL;\n// void * 空槽位 (尚未 xa_store)',
          'slots[3] = NULL;\n// void * 空槽位 (尚未 xa_store)'
        ]
        : [
          'slots[0] = (void *)&carveout_heap;\n// 原类型 void *, 实存 struct dma_heap * ("carveout-heap")',
          'slots[1] = (void *)&cacheable_heap;\n// 原类型 void *, 实存 struct dma_heap * ("...-cacheable")',
          'slots[2] = (void *)&system_heap;\n// 原类型 void *, 实存 struct dma_heap * ("system")',
          'slots[3] = (void *)&cma_heap;\n// 原类型 void *, 实存 struct dma_heap * ("linux,cma")'
        ]));
    const opsNames = isRealXArray
      ? rawOps.map(s => String(s).replace(/\bXA\[(\d+)\]/g, 'slots[$1]'))
      : rawOps;
    const nFilled = Math.max(0, slotStrings ? slotStrings.length : (xa.slots !== undefined ? xa.slots : 4));

    if (!isRealXArray) {
      const back = makeEdgesBox(6.4, 15.6, 0.30, 0x160f30, 0xa78bfa, 0.94, 0.42);
      back.position.set(0, -0.25, -0.45);
      g.add(back);

      const hdr = makeEdgesBox(5.6, 0.26, 0.30, 0x8b5cf6, 0xddd6fe, 0.96, 0.50);
      hdr.position.set(0, 8.45, 0);
      g.add(hdr);
      addLabelFn(hdr, resolvedHdr,
        't4-layer-tag xa-tag', {
          title: xa.title || xa.hdrLabel || xa.hdrText || 'gckDEVICE ioctl 命令分发表',
          desc: xa.desc || '唯一 drv_ioctl(30000) 按 command + coreIndex(0=npu1 / 1=npu2) 二级分发到内存分配、MMU 40VA 映射与 WAIT-LINK 命令提交！',
          loc: xa.loc || 'gc_hal_kernel_driver.c:695 · gc_hal_kernel.c'
        }, { nodeId: 't7_xa_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

      const slotYs = [5.4, 1.8, -1.8, -5.4];
      let activeSlot = back;
      for (let i = 0; i < 4; i++) {
        const filled = i < nFilled;
        const lit = filled && (i === xa.litIdx);
        const b = makeEdgesBox(
          4.8, filled ? 0.92 : 0.88, filled ? 0.96 : 0.28,
          lit ? 0x92400e : (filled ? 0x5b21b6 : 0x160f30),
          lit ? 0xfde047 : (filled ? 0xc4b5fd : 0x4c1d95),
          filled ? 0.96 : 0.45,
          lit ? 0.72 : (filled ? 0.34 : 0.14)
        );
        b.position.set(0, slotYs[i], filled ? 0.30 : -0.08);
        g.add(b);
        if (lit || (filled && i === 0)) activeSlot = b;
        const txt = filled ? opsNames[i] : `${xa.emptyPrefix || 'Slot'}[${i}]: (空槽位)`;
        const cls = 't1-xa-slot ' + (lit ? 'chain-lit' : (filled ? '' : 'dim-field'));
        addLabelFn(b, txt, cls, null, { nodeId: `t7_xa_${i}`, noLeader: true });
      }
      return { group: g, activeSlotMesh: activeSlot };
    }

    // REAL KERNEL XARRAY: Part 1 = `struct xarray` struct variable (3 real fields)
    const varName = isPhys ? 'carveout_phys_map' : 'dma_heap_minors';
    const hasNode = nFilled > 0;

    const structHdr = makeEdgesBox(8.6, 0.26, 0.32, 0x0284c7, 0x7dd3fc, 0.96, 0.50);
    structHdr.position.set(0, 17.8, 0);
    g.add(structHdr);
    addLabelFn(structHdr, resolvedHdr, 't4-layer-tag xa-struct-tag', {
      title: xa.title || (isPhys ? 'static DEFINE_XARRAY(carveout_phys_map);' : 'static DEFINE_XARRAY_ALLOC(dma_heap_minors);'),
      structId: 'xarray',
      desc: xa.desc || (isPhys
        ? 'static DEFINE_XARRAY(carveout_phys_map) 定义了一个全局 struct xarray 结构体变量（非数组！只有 xa_lock / xa_flags / *xa_head 3个字段）；其中 *xa_head 指向下方 struct xa_node，其内 slots[64] 才存 void * 映射。'
        : 'static DEFINE_XARRAY_ALLOC(dma_heap_minors) 定义的是一个 struct xarray 结构体变量（不是 C 数组！），仅有 xa_lock / xa_flags / void __rcu *xa_head 3 个字段。真正的 pointer array 是 *xa_head 所指 struct xa_node 中的成员 void __rcu *slots[64]！'),
      loc: xa.loc || (isPhys ? 'drivers/dma-buf/heaps/carveout_heap.c:78-94 · include/linux/xarray.h:296' : 'drivers/dma-buf/dma-heap.c:56,201,409 · include/linux/xarray.h:296-301,1158-1174')
    }, { nodeId: 't7_xa_hdr', dy: -5, anchorCfg: { ax: 0, ay: 0.13, az: 0, attach: 'bottom' } });

    const structBack = makeEdgesBox(8.8, 5.4, 0.36, 0x081526, 0x38bdf8, 0.95, 0.38);
    structBack.position.set(0, 13.0, -0.18);
    g.add(structBack);

    // Three subtle physical field ribs visually separating the 3 C members inside `struct xarray`
    [14.6, 13.0, 11.4].forEach((fy, ri) => {
      const rib = makeEdgesBox(7.8, 0.88, 0.30, ri === 2 && hasNode ? 0x0c4a6e : 0x0f172a, ri === 2 && hasNode ? 0x38bdf8 : 0x334155, 0.92, ri === 2 && hasNode ? 0.50 : 0.18);
      rib.position.set(0, fy, 0.08);
      g.add(rib);
    });

    const structDefTxt =
      `spinlock_t xa_lock;   // 并发锁\n` +
      `gfp_t      xa_flags;  // ${isPhys ? '0' : 'XA_FLAGS_ALLOC'}\n` +
      `void __rcu *xa_head;  // ${hasNode ? '指向下方 struct xa_node 实例' : 'NULL (空树)'}`;
    addLabelFn(structBack, structDefTxt, 't4-cell xa-struct-field' + (hasNode ? ' active-field' : ''), {
      title: `struct xarray ${varName} 真实定义 (include/linux/xarray.h:296-301)`,
      structId: 'xarray',
      desc: '1) DMA-Heap 里的 dma_heap_minors 是 struct xarray 结构体变量，而非 C 数组。\n2) 它精确包含 3 个成员：spinlock_t xa_lock; gfp_t xa_flags; void __rcu *xa_head;。\n3) xa_alloc()/xa_store() 分配 radix 节点 struct xa_node 并让 xa_head 指向它；节点内部成员 void __rcu *slots[64] 才是真正的 void * 指针数组！',
      loc: 'include/linux/xarray.h:296-301,1158-1174 · dma-heap.c:56,409'
    }, { nodeId: 't7_xa_struct_inner', noLeader: true });

    // Pointer Edge across open gap: struct xarray.xa_head -> struct xa_node
    g.add(makeStraightArrow(
      new THREE.Vector3(0, 10.25, 0.14),
      new THREE.Vector3(0, 3.85, 0.14),
      hasNode ? 0x38bdf8 : 0x475569,
      hasNode ? 0.072 : 0.042
    ));

    // REAL KERNEL XARRAY: Part 2 = `struct xa_node` & its real array member `void __rcu *slots[64]`
    const nodeHdr = makeEdgesBox(8.6, 0.72, 0.36, hasNode ? 0x5b21b6 : 0x1e293b, hasNode ? 0xc4b5fd : 0x64748b, hasNode ? 0.96 : 0.65, hasNode ? 0.44 : 0.18);
    nodeHdr.position.set(0, 2.25, 0.10);
    g.add(nodeHdr);
    addLabelFn(nodeHdr,
      hasNode
        ? 'struct xa_node { void __rcu *slots[64]; };\n// 由上方 xa_head 指针指向的内部节点'
        : 'struct xa_node *node = NULL;\n// 空树: xa_head == NULL, 尚无 slots[64]',
      't4-layer-tag xa-node-tag', {
        title: 'struct xa_node 内部节点及其真实指针数组 void __rcu *slots[64]',
        structId: 'xa_node',
        desc: 'struct xa_node 定义于 include/linux/xarray.h:1158-1174，由 xa_alloc()/xa_store() 按需 slab 分配并由 xa_head 指向。节点内的 void __rcu *slots[XA_CHUNK_SIZE] (64 槽) 才是存储 void * (struct dma_heap *) 的 C 数组实体！',
        loc: 'include/linux/xarray.h:1146,1158-1174 · lib/xarray.c:677'
      }, { nodeId: 't7_xa_node_hdr', noLeader: true });

    const arrayBack = makeEdgesBox(8.8, 20.6, 0.30, 0x160f30, hasNode ? 0xa78bfa : 0x475569, hasNode ? 0.94 : 0.45, hasNode ? 0.36 : 0.14);
    arrayBack.position.set(0, -9.80, -0.45);
    g.add(arrayBack);

    const slotYs = [-1.80, -7.10, -12.40, -17.70];
    let activeSlot = hasNode ? arrayBack : structBack;
    const heapStructIds = isPhys
      ? ['carveout_heap_backing', 'carveout_heap_backing', 'xa_node', 'xa_node']
      : ['dma_heap', 'dma_heap', 'dma_heap', 'dma_heap'];

    for (let i = 0; i < 4; i++) {
      const filled = i < nFilled;
      const lit = filled && (i === xa.litIdx);
      const b = makeEdgesBox(
        7.0, filled ? 0.94 : 0.78, filled ? 0.96 : 0.28,
        lit ? 0x92400e : (filled ? 0x5b21b6 : 0x160f30),
        lit ? 0xfde047 : (filled ? 0xc4b5fd : 0x4c1d95),
        filled ? 0.96 : 0.45,
        lit ? 0.72 : (filled ? 0.34 : 0.14)
      );
      b.position.set(0, slotYs[i], filled ? 0.30 : -0.08);
      g.add(b);
      if (lit || (filled && i === 0)) activeSlot = b;
      const txt = filled
        ? opsNames[i]
        : `slots[${i}] = NULL;\n// 原类型 void *, 空槽位 (尚未写入)`;
      const cls = 't1-xa-slot ' + (lit ? 'chain-lit' : (filled ? '' : 'dim-field'));
      addLabelFn(b, txt, cls, {
        title: `${varName}.xa_head -> struct xa_node -> slots[${i}]`,
        structId: filled ? heapStructIds[i] : 'xa_node',
        desc: filled
          ? (isPhys
            ? `struct xa_node 中的 slots[] (void *) 保存的 backing 实例指针 (carveout_heap.c:84 xa_store)。`
            : `struct xa_node 中的 slots[${i}] (void *) 保存了 dma_heap_add() 传入的 struct dma_heap *heap 指针 (dma-heap.c:409 xa_alloc)。`)
          : `struct xa_node 中的 slots[${i}] 当前尚未写入指针 (NULL)。`,
        loc: isPhys ? 'drivers/dma-buf/heaps/carveout_heap.c:84 · include/linux/xarray.h:1169' : 'drivers/dma-buf/dma-heap.c:409 · include/linux/xarray.h:1169'
      }, { nodeId: `t7_xa_${i}`, noLeader: true });
    }
    return { group: g, activeSlotMesh: activeSlot, structMesh: structBack, nodeMesh: arrayBack, xaHeadMesh: structBack };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 5: AnonInodesFops3D (1:1 FULL TAB 1 ZONE 2 LOWER!)
  // Chassis 13.4 x 9.4, Top Bar y=+4.95, Row A + 6 IOCTL Crystals
  // -------------------------------------------------------------------
  function buildMatureAnonInodes3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : -5.1;
    const cy = o.cy !== undefined ? o.cy : -8.3;
    const sc = o.scale || 1.0;
    const an = o.state || { state: 'idle' };
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(27.6, 16.4, 0.28, 0x1a0b2e, 0xa855f7, 0.92, 0.40);
    back.position.set(0, 0.2, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(24.8, 0.24, 0.28, 0x9333ea, 0xe9d5ff, 0.96, 0.50);
    hdr.position.set(0, 10.4, 0);
    g.add(hdr);
    addLabelFn(hdr, an.headerLabel || 'static struct vfsmount *dma_buf_mnt;\n// anon_inodefs 产出 struct file *file2 → &dma_buf_fops', 't4-layer-tag anon-tag', {
      title: an.hdrTitle || 'AnonInodesFops3D (dma_buf_mnt)',
      structId: an.structId || 'dma_buf',
      desc: an.hdrDesc || '1:1 复刻 Tab 1 中左下匿名文件系统：dma_buf_getfile() 创建无 /dev 路径的 anon:dmabuf 节点与 file#2，挂 &dma_buf_fops 与下方 6 个 ioctl！',
      loc: an.hdrLoc || 'drivers/dma-buf/dma-buf.c:592-717'
    }, { nodeId: 't7_anon_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const ready = (an.state === 'dmabuf_ready' || an.state === 'ioctl_ready');
    const isAlloc = an.state === 'allocating';
    const isRel = an.state === 'released';
    const xs = [-10.4, 0.0, 10.4];

    // Row A (y = +4.8): labels attach UPWARD (bottom) so 4.8u gap above Row B stays 100% open!
    const rowConn = new THREE.Mesh(
      new THREE.BoxGeometry(19.2, 0.08, 0.12),
      new THREE.MeshStandardMaterial({ color: ready ? 0x9333ea : 0x334155 })
    );
    rowConn.position.set(0, 4.8, -0.14);
    g.add(rowConn);

    const allocBox = makeEdgesBox(3.6, 0.72, 0.58, ready || isAlloc ? 0x10b981 : 0x334155, ready || isAlloc ? 0x6ee7b7 : 0x64748b, 0.95, 0.42);
    allocBox.position.set(xs[0], 4.8, 0);
    g.add(allocBox);
    addLabelFn(allocBox, an.allocLbl || 'ALLOC(file1)', 't4-cell t7-anon-cell ' + (isAlloc ? 'active-field' : (ready ? 'done-field' : 'dim-field')), null, {
      nodeId: 't7_anon_alloc', dy: -4, anchorCfg: { ax: 0, ay: 0.36, az: 0, attach: 'bottom' }
    });

    let fruitMesh;
    if (ready) {
      fruitMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.52, 1),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.72, roughness: 0.2 })
      );
      fruitMesh.position.set(xs[1], 4.8, 0.15);
      g.add(fruitMesh);
      addLabelFn(fruitMesh, an.fruitLbl || 'anon:dmabuf\n#1001', 't4-cell t7-anon-cell active-field', {
        title: an.fruitTitle || 'anon_inode:dmabuf (#1001 · fd=4)', structId: an.structId || 'dma_buf',
        desc: an.fruitDesc || 'alloc_anon_inode(dma_buf_mnt->mnt_sb) + alloc_file_pseudo(..., &dma_buf_fops) + fd_install(4)！',
        loc: an.fruitLoc || 'drivers/dma-buf/dma-buf.c:687,768,860'
      }, { nodeId: 't7_anon_fruit', dy: -4, anchorCfg: { ax: 0, ay: 0.50, az: 0, attach: 'bottom' } });
    } else {
      fruitMesh = makeEdgesBox(3.4, 0.64, 0.44, isAlloc ? 0x78350f : (isRel ? 0x4c0519 : 0x1e1b4b), isAlloc ? 0xfde047 : (isRel ? 0xf43f5e : 0x6366f1), 0.78, 0.35);
      fruitMesh.position.set(xs[1], 4.8, 0);
      g.add(fruitMesh);
      const t = an.emptyText || (isAlloc ? 'allocate中' : (isRel ? '- 已fput删' : '(0 dmabuf)'));
      addLabelFn(fruitMesh, t, 't4-cell t7-anon-cell ' + (isAlloc ? 'active-field' : (isRel ? 'del-field' : 'dim-field')), null, {
        nodeId: 't7_anon_slot', dy: -4, anchorCfg: { ax: 0, ay: 0.32, az: 0, attach: 'bottom' }
      });
    }

    const fopsBox = makeEdgesBox(3.6, 0.72, 0.58, ready ? 0x9333ea : 0x1e293b, ready ? 0xe9d5ff : 0x475569, 0.95, ready ? 0.50 : 0.22);
    fopsBox.position.set(xs[2], 4.8, 0);
    g.add(fopsBox);
    addLabelFn(fopsBox, ready ? (an.f2Lbl || 'file2→fops') : '(file2未建)', 't4-cell t7-anon-cell ' + (ready ? 'done-field' : 'dim-field'), null, {
      nodeId: 't7_anon_f2', dy: -4, anchorCfg: { ax: 0, ay: 0.36, az: 0, attach: 'bottom' }
    });

    // Rows B & C (y = +0.1 & y = -4.6): 6 dma_buf_ioctl crystals with clean 4.7u row gap!
    const rawSpecs = Array.isArray(an.specs) && an.specs.length ? an.specs : [
      { id: 'sync',     txt: 'SYNC',     x: xs[0], y:  0.10, col: 0x38bdf8, key: 'SYNC' },
      { id: 'name',     txt: 'SET_NAME', x: xs[1], y:  0.10, col: 0x22d3ee, key: 'SET_NAME' },
      { id: 'expsync',  txt: 'EXP_SYNC', x: xs[2], y:  0.10, col: 0x0ea5e9, key: 'EXPORT_SYNC' },
      { id: 'impsync',  txt: 'IMP_SYNC', x: xs[0], y: -4.60, col: 0x0284c7, key: 'IMPORT_SYNC' },
      { id: 'phys',     txt: 'PHYS ★',   x: xs[1], y: -4.60, col: 0xec4899, key: 'PHYS' },
      { id: 'subfd',    txt: 'SUBFD ★',  x: xs[2], y: -4.60, col: 0xf59e0b, key: 'SUBFD' }
    ];
    const specs = rawSpecs.map((sp, idx) => ({
      ...sp,
      x: xs[idx % 3],
      y: idx < 3 ? 0.10 : -4.60
    }));
    specs.forEach(sp => {
      const lit = an.ioctlLit === sp.key || an.ioctlLit === sp.id;
      const m = makeEdgesBox(3.0, 0.56, 0.48, ready ? (lit ? 0x92400e : sp.col) : 0x1e293b, lit ? 0xfde047 : (ready ? 0xe2e8f0 : 0x475569), 0.94, ready ? (lit ? 0.75 : 0.38) : 0.16);
      m.position.set(sp.x, sp.y, 0);
      g.add(m);
      addLabelFn(m, sp.txt, 't4-cell t7-anon-cell ' + (lit ? 'active-field' : (ready ? 'done-field' : 'dim-field')), null, {
        nodeId: `t7_anon_i_${sp.id}`, dy: 3, anchorCfg: { ax: 0, ay: -0.28, az: 0, attach: 'top' }
      });
    });

    return { group: g, allocMesh: allocBox, file2Mesh: fruitMesh, fopsMesh: fopsBox };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 6: LinkedList1DStrip3D (Full-Scale Tab 2 Track!)
  // Chassis 13.4 x 9.4: LIST_HEAD + overhead mutex crossbar + next/prev arrows +
  // under-rail TubeGeometry loop + 3D stacked kref cubes + yellow scanner!
  // -------------------------------------------------------------------
  function buildMatureLinkedList1D3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : -5.1;
    const cy = o.cy !== undefined ? o.cy : -8.3;
    const sc = o.scale || 1.0;
    const ls = o.state || { nodes: [], litIdx: -1, kref: 1 };
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const listName = ls.listName || 'heap_list';
    const items = ls.nodes || [];
    const customXs = Array.isArray(o.slotXs) && o.slotXs.length ? o.slotXs : null;
    const tall = !!o.tallTrack && !customXs;
    const nidPfx = o.nodeIdPrefix || 't7_list';
    const headX = o.headX !== undefined ? o.headX : -15.4;
    const stepX = customXs ? 5.4 : 8.4;
    const targetXs = customXs || [0, 1, 2, 3].map(idx => headX + 8.8 + idx * stepX);
    const minRailX = Math.min(headX, ...targetXs) - (customXs ? 4.2 : 3.4);
    const maxRailX = Math.max(headX, ...targetXs) + (customXs ? 4.2 : 3.4);
    const midX = customXs ? (minRailX + maxRailX) * 0.5 : 0;
    const backW = customXs ? Math.max(13.4, maxRailX - minRailX) : 39.6;
    const backH = customXs ? 6.4 : (tall ? 19.2 : 15.8);

    const back = makeEdgesBox(backW, backH, 0.28, 0x091326, 0x0284c7, 0.90, 0.36);
    back.position.set(midX, customXs ? -0.7 : (tall ? 2.8 : 1.4), -0.42);
    g.add(back);

    const hdr = makeEdgesBox(Math.max(12.2, backW - 1.2), 0.24, 0.28, 0x0369a1, 0x7dd3fc, 0.96, 0.48);
    hdr.position.set(midX, customXs ? 3.15 : (tall ? 13.6 : 10.65), 0);
    g.add(hdr);
    const hdrTxt = ls.hdrLabel || o.hdrTitle || `static struct list_head ${listName};\n// 双向循环链表 · 节点含 struct kref`;
    addLabelFn(hdr, hdrTxt, customXs ? 't4-layer-tag t7-deplist-hdr' : 't4-layer-tag', {
      title: ls.title || o.hdrMetaTitle || `LinkedList1DStrip3D: LIST_HEAD(${listName})`,
      structId: ls.structId || 'list_head',
      desc: ls.desc || '双向循环链表轨道：H:LIST_HEAD 哨兵头 + 前侧青色 next → / 后侧琥珀色 ← prev + 轨下循环回环指针。',
      loc: ls.loc || 'drivers/dma-buf/dma-heap.c:52,68,326,456'
    }, { nodeId: `${nidPfx}_hdr`, dy: customXs ? -8 : -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const rack = makeEdgesBox(Math.max(12.4, backW - 1.0), 0.24, 2.55, 0x0f172a, 0x1e3a5f, 0.95, 0.36);
    rack.position.set(midX, -1.55, 0);
    g.add(rack);

    if (!o.hideLockBar) {
      const lockBar = makeEdgesBox(Math.max(11.4, backW - 2.0), 0.20, 0.42, ls.locked ? 0xf59e0b : 0xb45309, 0xfef3c7, 0.94, ls.locked ? 0.68 : 0.34);
      lockBar.position.set(midX, customXs ? 1.45 : (tall ? 7.4 : 4.95), 0);
      g.add(lockBar);
      const lockTxt = ls.lockLabel || o.lockLabel || (ls.locked ? `mutex_lock(&${listName}_lock) ★` : `DEFINE_MUTEX(${listName}_lock)`);
      addLabelFn(lockBar, lockTxt,
        't4-cell t7-mutex-tag ' + (ls.locked ? 'active-field' : 'done-field'), null, {
          nodeId: `${nidPfx}_lock`, dy: -4, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' }
        });
    }

    const headW = customXs ? 2.6 : 1.48;
    const headMesh = makeEdgesBox(headW, 0.84, 1.65, 0xf59e0b, 0xfef3c7, 0.97, 0.42);
    headMesh.position.set(headX, -0.95, 0);
    g.add(headMesh);
    addLabelFn(headMesh, ls.headLabel || (customXs ? `H:${listName}` : `H:LIST_HEAD`),
      't4-cell t7-list-cell ' + (customXs ? 't7-deplist-cell ' : '') + 'done-field', null, {
        nodeId: `${nidPfx}_head`,
        yOffset: customXs ? 0.64 : (tall ? 0.48 : 0.88),
        dy: customXs ? -7 : (tall ? -4 : -7),
        anchorCfg: { ax: 0, ay: 0.44, az: 0, attach: 'bottom' }
      });

    if (items.length === 0) {
      for (let i = 0; i < 4; i++) {
        const vx = targetXs[i];
        const gCell = makeEdgesBox(1.52, 0.62, 1.35, 0x0f172a, ls.state === 'put_zero' && i === 0 ? 0xf43f5e : 0x334155, 0.45, 0.18);
        gCell.position.set(vx, -0.95, 0);
        g.add(gCell);
        if (i === 1) {
          addLabelFn(gCell, ls.emptyLabel || (ls.state === 'put_zero' ? '- list_del 已摘除!' : '(空链表 · 0格)'),
            't4-cell t7-list-cell ' + (ls.state === 'put_zero' ? 'del-field' : 'dim-field'), null, {
              nodeId: `${nidPfx}_empty`, yOffset: -0.36, dy: 4, anchorCfg: { ax: 0, ay: -0.36, az: 0, attach: 'top' }
            });
        }
      }
      return { group: g, headMesh, slots: [] };
    }

    const slotMeta = [{ x: headX, halfW: headW * 0.5 }];
    const nodeColors = [0x10b981, 0x34d399, 0x38bdf8, 0x2dd4bf];
    const nodeMeshes = [];
    const totalSlots = customXs ? items.length : 4;
    const slabW = customXs ? 2.6 : 1.56;
    for (let idx = 0; idx < totalSlots; idx++) {
      const nx = targetXs[idx];
      if (idx >= items.length) {
        const emptySlot = makeEdgesBox(1.48, 0.54, 1.25, 0x0f172a, 0x334155, 0.35, 0.14);
        emptySlot.position.set(nx, -0.95, 0);
        g.add(emptySlot);
        continue;
      }
      const itemObj = items[idx];
      const isObj = itemObj && typeof itemObj === 'object';
      const isEll = !!(isObj && itemObj._isEllipsis);
      const nm = isObj ? (itemObj.label || itemObj.nodeName || `[${idx}]`) : String(itemObj);
      const lit = isObj ? !!itemObj.lit : (idx === ls.litIdx);
      const baseCol = isEll ? 0x1e293b : (lit ? 0xd97706 : nodeColors[idx % nodeColors.length]);
      const edgeCol = isEll ? 0x94a3b8 : (lit ? 0xfde047 : 0xe2e8f0);
      const slab = makeEdgesBox(isEll ? 3.0 : slabW, 0.72, 1.50, baseCol, edgeCol, isEll ? 0.65 : 0.96, lit ? 0.68 : 0.34);
      slab.position.set(nx, -0.95, 0);
      g.add(slab);
      nodeMeshes.push(slab);
      slotMeta.push({ x: nx, halfW: (isEll ? 3.0 : slabW) * 0.5 });

      if (!customXs || ls.showKref) {
        const kv = (lit && ls.kref !== undefined) ? ls.kref : 1;
        for (let k = 0; k < Math.max(0, Math.min(4, kv)); k++) {
          const kBlk = makeEdgesBox(0.56, 0.30, 0.56, k === 0 ? 0x34d399 : 0xfbbf24, 0xfef3c7, 0.98, 0.50);
          kBlk.position.set(nx, -0.40 + k * 0.34, 0);
          g.add(kBlk);
        }
      }

      if (lit && ls.scanning) {
        const scan = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(slabW + 0.32, 1.22, 1.85)),
          new THREE.LineBasicMaterial({ color: 0xfde047 })
        );
        scan.position.set(nx, -0.82, 0);
        g.add(scan);
      }

      const shortNm = isObj ? nm : String(nm).replace('linux,', '').slice(0, 9);
      const dispIdx = (isObj && itemObj._origIdx !== undefined) ? itemObj._origIdx : idx;
      const lblTxt = isEll
        ? `… 省略 ${itemObj._skippedCount} 节点 …`
        : (customXs ? `[${dispIdx}] ${shortNm}` : `[${idx}] ${shortNm}${lit && ls.kref !== undefined ? `\nk=${ls.kref}` : ''}`);
      addLabelFn(slab, lblTxt,
        't4-cell t7-list-cell ' + (customXs ? 't7-deplist-cell ' : '') + (isEll ? 'dim-field' : (lit ? 'active-field' : 'done-field')), {
          title: isEll ? `省略中间 ${itemObj._skippedCount} 个链表节点` : `${listName}[${dispIdx}]: ${shortNm}`,
          structId: ls.structId || 'list_head',
          desc: isEll
            ? `双向链表共 ${itemObj._totalCount} 个节点（超过 5 个时按规则保留前 2 个 + 末尾节点，省略中间 #${itemObj._skippedStart}..#${itemObj._skippedEnd}）。`
            : (ls.nodeDesc || '通过双向指针节点串联结构体实例；下方箭头指向该节点对应的 StructTower3D 实体卡。'),
          loc: ls.loc || 'linux/include/linux/genalloc.h:72-80'
        }, {
          nodeId: `${nidPfx}_${idx}`,
          yOffset: (idx % 2 === 1) ? (customXs ? 0.64 : (tall ? 0.48 : 0.88)) : (customXs ? -0.55 : -1.95),
          dy: (idx % 2 === 1) ? (customXs ? -7 : (tall ? -4 : -7)) : 6,
          anchorCfg: (idx % 2 === 1) ? { ax: 0, ay: 0.38, az: 0, attach: 'bottom' } : { ax: 0, ay: -0.36, az: 0, attach: 'top' }
        });
    }

    for (let i = 0; i < slotMeta.length - 1; i++) {
      const x1 = slotMeta[i].x + slotMeta[i].halfW, x2 = slotMeta[i + 1].x - slotMeta[i + 1].halfW;
      if (x2 > x1 + 0.06) {
        g.add(makeStraightArrow(new THREE.Vector3(x1, -0.82, -0.56), new THREE.Vector3(x2, -0.82, -0.56), 0x38bdf8, 0.052));
        g.add(makeStraightArrow(new THREE.Vector3(x2, -1.08, 0.56), new THREE.Vector3(x1, -1.08, 0.56), 0xfbbf24, 0.044));
      }
    }

    const tailX = slotMeta[slotMeta.length - 1].x;
    const loopCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(tailX, -1.32, 0),
      new THREE.Vector3(tailX, -2.55, -1.3),
      new THREE.Vector3(headX, -2.55, -1.3),
      new THREE.Vector3(headX, -1.32, 0)
    ]);
    g.add(new THREE.Mesh(
      new THREE.TubeGeometry(loopCurve, 36, 0.044, 8, false),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.45, roughness: 0.3 })
    ));

    return { group: g, headMesh, slots: nodeMeshes };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 7: DevtmpfsWoodTree3D (Full-Scale 13.4 x 9.4 Tree!)
  // Soil cylinder + tapered wood spine + ortho limbs + dentry/inode buds
  // -------------------------------------------------------------------
  function buildMatureDevtmpfsWoodTree3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : -5.1;
    const cy = o.cy !== undefined ? o.cy : -8.3;
    const sc = o.scale || 1.0;
    const st = o.state || { stage: 'req' };
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(19.6, 10.8, 0.28, 0x0a1322, 0x92400e, 0.88, 0.34);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(16.4, 0.24, 0.28, 0x92400e, 0xfbbf24, 0.96, 0.46);
    hdr.position.set(0, 5.55, 0);
    g.add(hdr);
    addLabelFn(hdr, 'DevtmpfsWoodTree3D (devtmpfsd 内核线程建树)', 't4-layer-tag wood-tag', {
      title: 'DevtmpfsWoodTree3D (/dev 目录树生长)',
      structId: 'dentry',
      desc: st.desc || 'device_create() 唤醒 devtmpfsd 线程：首次注册创建 /dev/ 设备目录与节点，再 vfs_mknod() 长出 dentry 蓝叶 + 球状 inode 果实。',
      loc: st.loc || 'drivers/base/devtmpfs.c:114-237'
    }, { nodeId: 't7_wood_hdr', dy: -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const soil = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 2.05, 0.32, 24),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
    );
    soil.position.set(-7.0, -3.75, 0);
    g.add(soil);

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.28, 6.4, 12),
      new THREE.MeshStandardMaterial({ color: 0x6b472f, emissive: 0x78350f, emissiveIntensity: 0.35, roughness: 0.78 })
    );
    trunk.position.set(-7.0, -0.45, 0);
    g.add(trunk);
    addLabelFn(trunk, '/dev (tmpfs根)', 't4-cell done-field', null, {
      nodeId: 't7_wood_root', yOffset: -1.8, dy: 4, anchorCfg: { ax: 0, ay: -1.8, az: 0, attach: 'top' }
    });

    const dirReady = st.stage === 'dev_ready' || st.stage === 'fops_swapped' || st.stage === 'mkdir_ready';
    const limb = makeOrthoBranch([
      new THREE.Vector3(-7.0, 2.05, 0),
      new THREE.Vector3(-0.6, 2.05, 0)
    ], 0.11, dirReady ? 0x8b5a2b : 0x475569).mesh;
    g.add(limb);

    const dirLeaf = makeEdgesBox(2.4, 0.52, 0.56, dirReady ? 0x0284c7 : 0x1e293b, dirReady ? 0x7dd3fc : 0x475569, dirReady ? 0.96 : 0.52, 0.38);
    dirLeaf.position.set(-0.2, 2.05, 0);
    g.add(dirLeaf);
    const woodDirTxt = dirReady
      ? (st.dirLabel || st.dirLbl || st.dirReadyLabel || (st.profile === 'libdec24' || (st.nodeName && /hantro/i.test(st.nodeName)) ? 'misc /dev/hantrodec ★' : 'dev_mkdir("dma_heap") ★'))
      : (st.dirWaitLabel || st.dirLabel || '等待 create_path()');
    addLabelFn(dirLeaf, woodDirTxt,
      't4-cell t7-wood-lbl ' + (dirReady ? 'active-field' : 'dim-field'), null, {
        nodeId: 't7_wood_dir', yOffset: 0.45, dy: -4, anchorCfg: { ax: 0, ay: 0.26, az: 0, attach: 'bottom' }
      });

    if (dirReady) {
      const subLimb = makeOrthoBranch([
        new THREE.Vector3(-0.2, 1.85, 0),
        new THREE.Vector3(-0.2, -1.65, 0),
        new THREE.Vector3(5.8, -1.65, 0)
      ], 0.085, 0x6b472f).mesh;
      g.add(subLimb);
      const bud = createDevtmpfsBud({ leafCol: 0x0ea5e9, fruitCol: 0x10b981, isAnon: false });
      bud.group.position.set(6.2, -1.65, 0);
      bud.group.scale.setScalar(1.85);
      g.add(bud.group);
      const budTxt = st.leafLabel || (st.budLbl ? `${st.budLbl}\n(dentry蓝叶+inode绿果)` : (st.nodeName ? `${st.nodeName}\n(dentry蓝叶+inode绿果)` : (st.profile === 'libdec24' ? '/dev/hantrodec [10:dyn0]\n(dentry蓝叶+inode绿果)' : 'carveout-heap [250:0]\n(dentry蓝叶+inode绿果)')));
      addLabelFn(bud.inodeMesh, budTxt, 't4-cell done-field', null, {
        nodeId: 't7_wood_bud', dy: 6, anchorCfg: { ax: 0, ay: -0.45, az: 0, attach: 'top' }
      });
      if (st.leaf2Label) {
        const subLimb2 = makeOrthoBranch([
          new THREE.Vector3(-0.2, -1.65, 0),
          new THREE.Vector3(-0.2, -5.2, 0),
          new THREE.Vector3(5.8, -5.2, 0)
        ], 0.075, 0x6b472f).mesh;
        g.add(subLimb2);
        const bud2 = createDevtmpfsBud({ leafCol: 0x38bdf8, fruitCol: 0x2dd4bf, isAnon: false });
        bud2.group.position.set(6.2, -5.2, 0);
        bud2.group.scale.setScalar(1.60);
        g.add(bud2.group);
        addLabelFn(bud2.inodeMesh, st.leaf2Label, 't4-cell active-field', null, {
          nodeId: 't7_wood_bud2', dy: 6, anchorCfg: { ax: 0, ay: -0.45, az: 0, attach: 'top' }
        });
      }
    }

    return { group: g, trunk };
  }

  const _shellCollapsedState = new Map();

  function _cleanTreeNodeText(raw) {
    let s = String(raw || '').trim();
    let op = '';
    if (/^[+~!]/.test(s)) { op = s[0]; s = s.slice(1).trim(); }
    else if (s.startsWith('-') && !s.startsWith('---')) { op = '-'; s = s.slice(1).trim(); }
    s = s.replace(/^[│├└─\s]+/g, '').trim();
    return { op, text: s };
  }

  function _parseShellLineToPaths(secHint, raw) {
    const { op, text } = _cleanTreeNodeText(raw);
    if (!text) return null;
    // Strict Pure-Filesystem Filter: strip ALL prose commentary / C runtime status descriptions from Shell Tree!
    if (/^\$/.test(text)
      || /^\((?:此域无变更|尚无|尚未|仍无|已无|等待|无|anon_inodefs|fd=\d+)/.test(text)
      || /^\/dev\/\s*\((?:尚无|仍无|尚未|等后续)/.test(text)
      || /^\/sys\/class\/\s*\(/.test(text)
      || /(?:\[内核\]|kmalloc|kzalloc|dma_alloc_coherent\(|misc_register\(|cdev_add\(|debugfs_create_dir\(|umap_init\(|libdec24_umap_init\(|device_create\(|copy_from_user|copy_to_user|MMUEnable\(|MMUKernelMemNodeMap\(|AXIFEEnable\(|hantrovcmd_init\(|扫描|等后续|未注册|暂未创建|if \(!vcmd\)|仅当\s*SUPPORT_DBGFS|分配物理中|调用方用完|dup_sg_table|alloc_largest|cdev_get\(|kobj_lookup|i_cdev=NULL|carveout_heap_do_allocate|物理内存归还|mutex_lock|xa_for_each|dev_get_cma_area|snapshot_put|backing_put|carveout_phys_map\s*擦除|carveout_heap_buf_ops|heap->ops->allocate|取出\s*heap_priv|读取\s*heap->|devnode\s*回调|req\s*入队|kdevtmpfsd\s*取|__register_chrdev_region|手敲\s*mknod|^L\d+\s|^\*addr\s*=|^fget\(4\)|^ioctl\(|^M250\s*插柱|^probe->get|^db_list|^fput\(|^list_del|^probe\s*节点|^释放\s*view|^backing\(paddr|^backing->|^view->backing|^carveout-heap\s+refcount|^sg_dma_address|^新\s*fd\s*→\s*view|^cmp\s|跳过链表|heap_list\(按名\)|准备创建匿名)/.test(text)) {
      return null;
    }
    let cls = 't4-sh-line';
    if (op === '+') cls += ' t4-sh-add';
    else if (op === '~' || op === '!') cls += ' t4-sh-mod';
    else if (op === '-') cls += ' t4-sh-del';

    const prefix = op ? `${op} ` : '';
    let pathParts = [];
    let leaf = text;

    // Normalize explicit /dev/, /sys/, /proc/, /tmp/ paths
    const mAbs = text.match(/^(\/(?:dev|sys|proc|tmp)(?:\/[^\s]*)*)(.*)$/);
    if (mAbs && !text.startsWith('/{')) {
      const pClean = mAbs[1].replace(/\/\*?$/, '');
      const rest = (mAbs[2] || '').trim();
      const segs = pClean.split('/').filter(Boolean);
      const isCountSummary = /^\(\d+\s*[^)]*\)$/.test(rest);
      if (mAbs[1].endsWith('/') && (!rest || isCountSummary)) {
        return { dirs: segs, leaf: null, cls, op, isDirOnly: true };
      }
      if (segs.length >= 2) {
        pathParts = segs.slice(0, -1);
        leaf = segs[segs.length - 1] + (rest ? ' ' + rest : '');
      } else {
        pathParts = [segs[0]];
        leaf = rest || segs[0];
      }
      return { dirs: pathParts, leaf: prefix + leaf, cls, op };
    }

    // Bare relative subdir header lines (e.g. 'dma_heap/' or 'dma_heap/ (4个)')
    const mBareDir = text.match(/^([a-z0-9_.,-]+)\/\s*(?:\(\d+\s*[^)]*\))?$/i);
    if (mBareDir) {
      const h = String(secHint || '').toLowerCase();
      const baseSegs = h.includes('/sys') ? ['sys', 'class'] : (h.includes('/proc') ? ['proc'] : (h.includes('/tmp') ? ['tmp'] : ['dev']));
      return { dirs: baseSegs.concat([mBareDir[1]]), leaf: null, cls, op, isDirOnly: true };
    }

    // Infer section folder from secHint
    const hint = String(secHint || '').toLowerCase();
    if (hint.includes('/tmp')) {
      pathParts = ['tmp'];
    } else if (hint.includes('/dev')) {
      if (text.includes('carveout-heap') || text.includes('cacheable') || text === 'system' || text.startsWith('system ') || text.includes('linux,cma')) {
        pathParts = ['dev', 'dma_heap'];
      } else {
        pathParts = ['dev'];
      }
    } else if (hint.includes('/sys')) {
      if (text.includes('dmabuf') || text.includes('stats') || text.includes('buffers')) {
        pathParts = ['sys', 'kernel', 'dmabuf'];
      } else if (text.includes('misc')) {
        pathParts = ['sys', 'class', 'misc'];
      } else if (text.includes('char') || /^\d+:\d+/.test(text)) {
        pathParts = ['sys', 'dev', 'char'];
      } else {
        pathParts = ['sys', 'class', 'dma_heap'];
      }
    } else if (hint.includes('bufinfo')) {
      pathParts = ['proc', 'dma_buf', 'bufinfo'];
    } else if (hint.includes('heapinfo')) {
      pathParts = ['proc', 'dma_buf', 'heapinfo'];
    } else if (hint.includes('self/fd') || text.includes('fd=')) {
      pathParts = ['proc', 'self', 'fd'];
    } else if (text.startsWith('devices:') || /\b250\s+dma_heap\b/.test(text) || text.includes('misc:')) {
      pathParts = ['proc', text.includes('misc') ? 'misc' : 'devices'];
      leaf = text.replace(/^(devices|misc):\s*/i, '');
    } else if (text.startsWith('heapinfo:') || text.includes('heapinfo')) {
      pathParts = ['proc', 'dma_buf', 'heapinfo'];
    } else if (text.startsWith('bufinfo:') || text.includes('bufinfo') || text.includes('anon:dmabuf')) {
      pathParts = ['proc', 'dma_buf', 'bufinfo'];
    } else if (hint.includes('/proc')) {
      pathParts = ['proc'];
    } else {
      pathParts = [hint.replace(/[^a-z0-9_/-]/g, '') || 'runtime'];
    }
    return { dirs: pathParts, leaf: prefix + leaf, cls, op };
  }

  function renderKernelStateShellHtml(opts) {
    const o = opts || {};
    const esc = o.escHtml || (s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])));
    const shellKey = o.shellKey || 'default';
    let collapsed = _shellCollapsedState.get(shellKey);
    if (!collapsed) { collapsed = new Set(); _shellCollapsedState.set(shellKey, collapsed); }

    const root = { name: '/', path: '/', children: new Map(), files: [], diffRank: 0 };
    const ensureDir = (segs) => {
      let cur = root;
      let acc = '';
      for (const s of segs) {
        acc += '/' + s;
        if (!cur.children.has(s)) {
          cur.children.set(s, { name: s, path: acc, children: new Map(), files: [], diffRank: 0 });
        }
        cur = cur.children.get(s);
      }
      return cur;
    };

    const sections = o.sections || [
      ...(o.dev ? [{ header: '/dev/', lines: o.dev }] : []),
      ...(o.sys ? [{ header: '/sys/', lines: o.sys }] : []),
      ...(o.proc ? [{ header: '/proc/', lines: o.proc }] : []),
    ];

    for (const sec of sections) {
      for (const entry of (sec.lines || [])) {
        const raw = Array.isArray(entry) ? entry[0] : entry;
        const explicitCls = Array.isArray(entry) ? entry[1] : '';
        const parsed = _parseShellLineToPaths(sec.header, raw);
        if (!parsed) continue;
        const dirNode = ensureDir(parsed.dirs);
        if (parsed.isDirOnly && parsed.op) {
          if (parsed.op === '+') dirNode.diffRank = Math.max(dirNode.diffRank, 3);
          else if (parsed.op === '~' || parsed.op === '!') dirNode.diffRank = Math.max(dirNode.diffRank, 2);
          else if (parsed.op === '-') dirNode.diffRank = Math.max(dirNode.diffRank, 1);
        }
        if (parsed.leaf) {
          let cls = explicitCls || parsed.cls;
          if (!explicitCls && parsed.op === '+') cls = 't4-sh-line t4-sh-add';
          else if (!explicitCls && parsed.op === '~') cls = 't4-sh-line t4-sh-mod';
          else if (!explicitCls && parsed.op === '-') cls = 't4-sh-line t4-sh-del';
          const isLink = parsed.leaf.includes('->') || parsed.leaf.includes('→') || parsed.leaf.includes('symlink');
          dirNode.files.push({ text: parsed.leaf, cls, isLink });
          if (cls.includes('t4-sh-add')) dirNode.diffRank = Math.max(dirNode.diffRank, 3);
          else if (cls.includes('t4-sh-mod')) dirNode.diffRank = Math.max(dirNode.diffRank, 2);
          else if (cls.includes('t4-sh-del')) dirNode.diffRank = Math.max(dirNode.diffRank, 1);
        }
      }
    }

    const renderDir = (node, depth, prefixStr, isLast) => {
      const hasSub = node.children.size > 0 || node.files.length > 0;
      const isRoot = depth === 0;
      const isOpen = isRoot || !collapsed.has(node.path);
      const branch = isRoot ? '' : (isLast ? '└─' : '├─');
      const icon = isOpen ? '▾ 📁' : '▸ 📁';
      const cnt = node.children.size + node.files.length;
      const dirCls = node.diffRank === 3
        ? 't4-tree-dir has-add'
        : (node.diffRank === 2 ? 't4-tree-dir has-mod' : (node.diffRank === 1 ? 't4-tree-dir has-del' : 't4-tree-dir'));
      let html = `
        <div class="${dirCls}" data-tree-path="${esc(node.path)}" title="点击折叠/展开 ${esc(node.path)}">
          <span class="t4-tree-guide">${esc(prefixStr + branch)}</span>
          <span class="t4-tree-lbl">${icon} ${esc(node.name)}${isRoot ? '' : '/'}</span>
          <span class="t4-tree-cnt">${cnt}</span>
        </div>`;
      if (!hasSub || !isOpen) return html;

      const nextPrefix = isRoot ? '' : (prefixStr + (isLast ? '  ' : '│ '));
      const childDirs = Array.from(node.children.values());
      const totalItems = childDirs.length + node.files.length;
      let idx = 0;
      html += `<div class="t4-tree-children">`;
      for (const ch of childDirs) {
        idx++;
        html += renderDir(ch, depth + 1, nextPrefix, idx === totalItems);
      }
      for (const f of node.files) {
        idx++;
        const fBranch = idx === totalItems ? '└─' : '├─';
        const fIcon = f.isLink ? '🔗' : '📄';
        html += `
          <div class="t4-tree-file ${esc(f.cls)}">
            <span class="t4-tree-guide">${esc(nextPrefix + fBranch)}</span>
            <span class="t4-tree-ficon">${fIcon}</span>
            <span class="t4-tree-ftext">${esc(f.text)}</span>
          </div>`;
      }
      html += `</div>`;
      return html;
    };

    const treeBody = (root.children.size || root.files.length)
      ? renderDir(root, 0, '', true)
      : `<div class="t4-sh-line t4-sh-dim">▾ 📁 / (当前节拍尚未创建任何节点)</div>`;

    return `
      <div class="t4-sh-head">
        <span class="t4-sh-title">${esc(o.title || 'Linux 文件树')}</span>
        <div style="display:flex;align-items:center;gap:3px;min-width:0;">
          <button type="button" class="t4-tree-toggle-all" data-shell-key="${esc(shellKey)}" title="全部展开 / 折叠子目录">⊟</button>
          <span class="t4-sh-badge ${o.badgeCls || ''}">${esc(o.badge || '')}</span>
        </div>
      </div>
      <div class="t4-sh-body t4-tree-body" data-shell-key="${esc(shellKey)}">${treeBody}</div>`;
  }

  function mountKernelTreeShell(scEl, rerenderFn) {
    if (!scEl) return;
    const body = scEl.querySelector('.t4-tree-body');
    const key = (body && body.dataset.shellKey) || scEl.id || 'default';
    let collapsed = _shellCollapsedState.get(key);
    if (!collapsed) { collapsed = new Set(); _shellCollapsedState.set(key, collapsed); }

    scEl.querySelectorAll('.t4-tree-dir[data-tree-path]').forEach(el => {
      const p = el.dataset.treePath;
      if (!p || p === '/') return;
      el.onclick = ev => {
        ev.stopPropagation();
        if (collapsed.has(p)) collapsed.delete(p);
        else collapsed.add(p);
        if (typeof rerenderFn === 'function') rerenderFn();
      };
    });
    const toggleBtn = scEl.querySelector('.t4-tree-toggle-all');
    if (toggleBtn) {
      toggleBtn.onclick = ev => {
        ev.stopPropagation();
        const dirs = Array.from(scEl.querySelectorAll('.t4-tree-dir[data-tree-path]')).map(e => e.dataset.treePath).filter(p => p && p !== '/');
        if (collapsed.size > 0) collapsed.clear();
        else dirs.forEach(p => collapsed.add(p));
        if (typeof rerenderFn === 'function') rerenderFn();
      };
    }
  }

  function computeSafeShellBounds(hostEl, shellCardEl, overlayEl, baseBounds) {
    const b = baseBounds || {};
    const h1 = hostEl.clientHeight;
    const minTop = (overlayEl && overlayEl.style.display !== 'none') ? (b.minTopWithOverlay || 154) : (b.minTop || 185);
    let maxBot = Math.min(h1 - 12, b.maxBot || 622);
    if (overlayEl && overlayEl.style.display !== 'none') {
      const hp = hostEl.getBoundingClientRect();
      const cp = overlayEl.getBoundingClientRect();
      if (cp.height > 0) {
        maxBot = Math.min(maxBot, Math.max(minTop + 210, Math.round(cp.top - hp.top - 8)));
      }
    }
    return { minTop, maxBot };
  }

  function createFuncCallChain3D(sceneOrGroup, chainSpec, opts) {
    const o = opts || {};
    const group = new THREE.Group();
    sceneOrGroup.add(group);
    const nodes = (chainSpec && chainSpec.nodes) || [];
    const arrows = (chainSpec && chainSpec.arrows) || [];
    const stepX = o.stepX || 5.4;
    const baseY = o.baseY !== undefined ? o.baseY : 5.2;
    const startX = o.startX !== undefined ? o.startX : -((nodes.length - 1) * stepX) * 0.5;
    const fnMeshes = [];

    nodes.forEach((n, idx) => {
      const x = startX + idx * stepX;
      const y = baseY - (idx % 2) * (o.staggerY || 0.0);
      const isExt = !!(n.external || n.isExternal);
      const mesh = makeEdgesBox(
        o.boxW || 3.4, o.boxH || 1.15, o.boxD || 0.65,
        isExt ? 0x3b0764 : 0x0f172a,
        isExt ? 0xc084fc : 0x38bdf8,
        0.94
      );
      mesh.position.set(x, y, 0);
      mesh.userData.fnIndex = idx;
      mesh.userData.fnName = typeof n === 'string' ? n : n.fn;
      group.add(mesh);
      fnMeshes.push(mesh);
    });

    arrows.forEach(a => {
      const mA = fnMeshes[a.from], mB = fnMeshes[a.to];
      if (!mA || !mB) return;
      const p1 = mA.position.clone();
      const p2 = mB.position.clone();
      const isRet = a.kind === 'return';
      const bow = isRet ? -1.85 : 0.9;
      const mid = new THREE.Vector3().lerpVectors(p1, p2, 0.5);
      mid.y += bow;
      mid.z += 0.45;
      const curve = new THREE.CatmullRomCurve3([p1, mid, p2]);
      const col = isRet ? 0xfbbf24 : (a.kind === 'dispatch' ? 0xc084fc : 0x38bdf8);
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 20, isRet ? 0.028 : 0.04, 8, false),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45, transparent: true, opacity: isRet ? 0.72 : 0.9 })
      );
      group.add(tube);
      const tan = curve.getTangent(0.95).normalize();
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.16, 0.42, 10),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.55 })
      );
      cone.position.copy(curve.getPoint(0.94));
      cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
      group.add(cone);
    });
    return { group: group, fnMeshes: fnMeshes };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 7B: CrossLibLinkedList3D (LinkedList1DStrip3D for .so!)
  // Vertical 1D linked-list column placed cleanly LEFT of Kernel ChronoCallTree3D
  // -------------------------------------------------------------------
  function buildCrossLibLinkedList3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : -30.5;
    const cy = o.cy !== undefined ? o.cy : 0.4;
    const sc = o.scale || 1.0;
    const libs = o.libs || [];
    const totalRows = libs.length + 1;
    const stepY = Math.min(7.2, Math.max(5.8, 25.6 / Math.max(1, totalRows - 1)));
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(4.0, 29.6, 0.28, 0x0b1028, 0x7c3aed, 0.90, 0.38);
    back.position.set(0, 0.8, -0.44);
    g.add(back);

    const hdr = makeEdgesBox(3.6, 0.24, 0.28, 0x6d28d9, 0xe9d5ff, 0.96, 0.48);
    hdr.position.set(0, 18.20, 0);
    g.add(hdr);
    addLabelFn(hdr, o.headerLabel || '跨项目.so链表\n(LinkedList3D)', 't4-layer-tag file-tag t7-solist-hdr', o.headerMeta || null, {
      nodeId: 't7_solist_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' }
    });

    const rail = makeEdgesBox(0.32, 22.8, 1.55, 0x0f172a, 0x3b0764, 0.95, 0.36);
    rail.position.set(-0.55, 0, 0);
    g.add(rail);

    const topY = ((totalRows - 1) * stepY) * 0.5;
    const headMesh = makeEdgesBox(2.25, 0.78, 1.35, 0x059669, 0xa7f3d0, 0.97, 0.46);
    headMesh.position.set(0.15, topY, 0);
    g.add(headMesh);
    addLabelFn(headMesh, o.headLabel || 'H:用户App', 't4-cell t7-so-cell done-field', o.headMeta || null, {
      nodeId: 't7_so_head', yOffset: 0.46, dy: -4, anchorCfg: { ax: 0, ay: 0.40, az: 0, attach: 'bottom' }
    });

    const rowYs = [topY];
    const libMeshes = [];
    const colPalette = [0x7c3aed, 0x8b5cf6, 0x6366f1, 0xd97706, 0xa855f7];
    libs.forEach((lb, idx) => {
      const ny = topY - (idx + 1) * stepY;
      rowYs.push(ny);
      const isBridge = lb.kind === 'bridge' || idx === libs.length - 1;
      const slabCol = isBridge ? 0xd97706 : colPalette[idx % colPalette.length];
      const edgeCol = isBridge ? 0xfef08a : 0xe9d5ff;
      const slab = makeEdgesBox(2.35, 0.74, 1.35, slabCol, edgeCol, 0.97, isBridge ? 0.64 : 0.44);
      slab.position.set(0.15, ny, 0);
      g.add(slab);
      libMeshes.push(slab);

      const cap = makeEdgesBox(0.46, 0.46, 0.46, isBridge ? 0xfbbf24 : 0x38bdf8, 0xfef3c7, 0.96, 0.48);
      cap.position.set(1.52, ny, 0);
      g.add(cap);

      addLabelFn(slab, `[.so${idx + 1}] ${lb.shortName}`, `t4-cell t7-so-cell ${isBridge ? 'active-field' : 'file-tag'}`, lb.meta || null, {
        nodeId: `t7_so_${idx}`, yOffset: -0.40, dy: 2, anchorCfg: { ax: 0, ay: -0.38, az: 0, attach: 'top' }
      });
    });

    // Forward cyan next (downward) & return amber prev (upward) 1D list arrows + circular return loop
    const halfH = 0.42;
    for (let i = 0; i < rowYs.length - 1; i++) {
      const y1 = rowYs[i] - halfH, y2 = rowYs[i + 1] + halfH;
      if (y1 > y2 + 0.12) {
        g.add(makeStraightArrow(new THREE.Vector3(-0.35, y1, 0.56), new THREE.Vector3(-0.35, y2, 0.56), 0x38bdf8, 0.044));
        g.add(makeStraightArrow(new THREE.Vector3(0.75, y2, -0.52), new THREE.Vector3(0.75, y1, -0.52), 0xfbbf24, 0.036));
      }
    }

    const botY = rowYs[rowYs.length - 1];
    const loopCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.95, botY, 0),
      new THREE.Vector3(-1.95, botY, -0.9),
      new THREE.Vector3(-1.95, topY, -0.9),
      new THREE.Vector3(-0.95, topY, 0)
    ]);
    g.add(new THREE.Mesh(
      new THREE.TubeGeometry(loopCurve, 28, 0.038, 8, false),
      new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x6d28d9, emissiveIntensity: 0.45, roughness: 0.3 })
    ));

    return { group: g, headMesh, slots: libMeshes, tailMesh: libMeshes[libMeshes.length - 1] || headMesh };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 14: GenPoolMemory3D (gen_pool / Buddy sg_table / CMA)
  // Full-scale 13.4 x 9.4 physical allocator & backing memory digital twin
  // -------------------------------------------------------------------
  function buildMatureGenPoolMemory3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : 1.5;
    const cy = o.cy !== undefined ? o.cy : 1.5;
    const sc = o.scale || 1.0;
    const st = o.state || {};
    const mode = st.mode || 'genpool'; // 'genpool' | 'sgtable' | 'cma'
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const isSg = mode === 'sgtable';
    const isCma = mode === 'cma';
    const isVa = mode === 'va_window';
    const isLibdec = st.profile === 'libdec24' || mode === 'dma_pools' || !!st.noGenPool;
    const isBitmapPanel = !isSg; // genpool, va_window & cma use widget-style pixel bitmap + flat continuous 3D DDR/VA prism
    const chassisEdge = isSg ? 0x38bdf8 : (isVa ? 0xa855f7 : (isCma ? 0xf59e0b : 0x10b981));
    const hdrFill = isSg ? 0x0284c7 : (isVa ? 0x7e22ce : (isCma ? 0xd97706 : 0x059669));
    const hdrEdge = isSg ? 0xbae6fd : (isVa ? 0xe9d5ff : (isCma ? 0xfef08a : 0x6ee7b7));
    const chunkLitEarly = st.lit === 'chunk' || st.lit === 'bitmap' || st.lit === 'alloc' || st.lit === 'free' || !!st.lit;

    if (o.inlineBar3D || st.inlineBar3D) {
      const totalBarW = 12.2;
      const iBack = makeEdgesBox(13.4, 8.6, 0.28, 0x06151c, chassisEdge, 0.90, 0.34);
      iBack.position.set(0, 0.25, -0.42);
      g.add(iBack);
      const iHdr = makeEdgesBox(12.2, 0.24, 0.28, hdrFill, hdrEdge, 0.96, 0.48);
      iHdr.position.set(0, 4.65, 0);
      g.add(iHdr);
      const iHdrTxt = st.hdrLabel || (isVa ? '40VA MMU Continuous Virtual Address Window' : 'Viplite NPU Memory Pool');
      addLabelFn(iHdr, iHdrTxt, 't4-layer-tag t7-gp-hdr', {
        title: iHdrTxt, desc: st.desc || '连续虚拟地址窗口或保留物理内存条。', loc: st.loc || ''
      }, { nodeId: 't7_gp_hdr', dy: -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

      const runs = Array.isArray(st.usedRuns) ? st.usedRuns : [];
      const tPx = st.totalCells || 32;
      const barGroup = new THREE.Group();
      barGroup.position.set(0, -0.2, 0.18);
      g.add(barGroup);
      const barFill = isVa ? 0x4c1d95 : 0x0c3460;
      const barEdge = isVa ? 0xc084fc : 0x38bdf8;
      if (runs.length > 0) {
        let cur = 0;
        runs.forEach(r => {
          const sp = Math.max(cur, Math.min(tPx, r.start || 0));
          const ln = Math.max(1, Math.min(tPx - sp, r.len || 1));
          if (sp > cur) {
            const wFree = totalBarW * ((sp - cur) / tPx);
            const mFree = makeEdgesBox(Math.max(0.25, wFree - 0.06), 1.0, 0.85, barFill, barEdge, 0.92, 0.35);
            mFree.position.set(-totalBarW * 0.5 + totalBarW * (cur / tPx) + wFree * 0.5, 0, 0);
            barGroup.add(mFree);
          }
          const wUsed = Math.max(0.9, totalBarW * (ln / tPx));
          const mUsed = makeEdgesBox(wUsed - 0.06, 1.15, 0.98, r.kind === 'freed' ? 0x881337 : (isVa ? 0x9333ea : 0xd97706), r.lit ? 0xfde047 : 0xfef08a, 0.98, r.lit ? 0.72 : 0.45);
          mUsed.position.set(-totalBarW * 0.5 + totalBarW * (sp / tPx) + wUsed * 0.5, 0, 0.06);
          barGroup.add(mUsed);
          cur = sp + ln;
        });
        if (cur < tPx) {
          const wTail = totalBarW * ((tPx - cur) / tPx);
          const mTail = makeEdgesBox(Math.max(0.25, wTail - 0.06), 1.0, 0.85, barFill, barEdge, 0.92, 0.35);
          mTail.position.set(totalBarW * 0.5 - wTail * 0.5, 0, 0);
          barGroup.add(mTail);
        }
      } else {
        barGroup.add(makeEdgesBox(totalBarW, 1.05, 0.90, barFill, barEdge, 0.96, 0.52));
      }
      const tlPivot = new THREE.Object3D();
      tlPivot.position.set(-totalBarW * 0.5, 0.72, 0.55);
      g.add(tlPivot);
      addLabelFn(tlPivot, fmtHex4(st.baseAddr || '0x0000_0040_0000_0000'), 't4-cell t7-gp-tl-lbl', null, {
        nodeId: 't7_gp_inline_tl', dy: -2, anchorCfg: { ax: -0.45, ay: -0.2, az: 0, attach: 'bottom' }
      });
      const capPivot = new THREE.Object3D();
      capPivot.position.set(0, -1.65, 0.55);
      g.add(capPivot);
      addLabelFn(capPivot, st.chunkLabel || `${fmtHex4(st.baseAddr || '0x0000_0040_0000_0000')} [${st.sizeLabel || '256 GB (40VA)'}]`,
        't4-cell t7-gp-wide ' + (chunkLitEarly ? 'active-field' : 'done-field'), null, {
          nodeId: 't7_gp_inline_lbl', dy: 6, anchorCfg: { ax: 0, ay: 0, az: 0, attach: 'top' }
        });
      return { group: g, focusMesh: barGroup, chunkMesh: barGroup };
    }

    const back = makeEdgesBox(isBitmapPanel ? 26.8 : 13.4, isBitmapPanel ? 23.6 : 8.0, 0.28, 0x06151c, chassisEdge, 0.90, 0.32);
    back.position.set(0, isBitmapPanel ? 3.2 : 0.20, -0.45);
    g.add(back);

    const hdr = makeEdgesBox(isBitmapPanel ? 23.4 : 12.2, 0.28, 0.30, hdrFill, hdrEdge, 0.96, 0.48);
    hdr.position.set(0, isBitmapPanel ? 19.6 : 4.65, 0);
    g.add(hdr);

    const hdrTxt = isSg
      ? (st.hdrLabel || 'SgTablePages3D (Buddy散页 → sg_table)')
      : (isLibdec
        ? (st.hdrLabel || 'VCMD 3×2MB DMA Pools + MMU IOVA 物理内存栈')
        : (isCma ? (st.hdrLabel || 'CmaBitmap3D (连续CMA位图 + 3D DDR)') : (st.hdrLabel || 'GenPoolBitmap3D (1驱动多池 · 同池共order不等长块)')));
    addLabelFn(hdr, hdrTxt, 't4-layer-tag t7-gp-hdr', st.panelMeta || {
      title: hdrTxt,
      desc: st.desc || (isLibdec
        ? 'vcmd_init() 独立调用 3 次 dma_alloc_coherent(..., 0x0020_0000 [2 MB]) 分配 3 段物理 DMA 缓冲池，并经 MMUKernelMemNodeMap(&addr) 映射到硬件可寻址 IOVA！'
        : '1 驱动可建多 gen_pool (order 跨池可异)；1 池挂 0/1/N 个 chunk (块大小可不等)，所有 chunk 共用所属 pool->min_alloc_order，各含独立 bits[]。'),
      loc: st.loc || (isLibdec ? 'software/linux/subsys_driver/hantro_vcmd.c:3599-3674' : 'lib/genalloc.c:153-207')
    }, { nodeId: 't7_gp_hdr', dy: -8, anchorCfg: { ax: 0, ay: 0.14, az: 0, attach: 'bottom' } });

    const parseSlabSizeBytes = lbl => {
      if (!lbl) return 0;
      const m = String(lbl).match(/([\d,.]+)\s*([KMGT]?B)/i);
      if (!m) return 0;
      const num = parseFloat(m[1].replace(/,/g, '')) || 0;
      const u = (m[2] || '').toUpperCase();
      return num * (u === 'GB' ? 1073741824 : (u === 'MB' ? 1048576 : (u === 'KB' ? 1024 : 1)));
    };
    const computePropWidths = (chunksArr, availW) => {
      const n = Math.max(1, chunksArr.length);
      if (n === 1) return [availW];
      const szs = chunksArr.map(c => parseSlabSizeBytes(c.sizeLabel) || (c.totalBits || c.totalCells || 1));
      const maxS = Math.max(...szs, 1);
      const weights = szs.map(s => Math.max(0.55, Math.min(1.0, s / maxS)));
      const sumW = weights.reduce((a, b) => a + b, 0) || n;
      return weights.map(w => (availW * w) / sumW);
    };

    const isMultiPool = Array.isArray(st.pools) && st.pools.length > 0;
    const isMultiChunk = !isMultiPool && Array.isArray(st.chunks) && st.chunks.length > 0;
    const chunkLit = st.lit === 'chunk' || st.lit === 'bitmap' || st.lit === 'alloc' || st.lit === 'free' || !!st.lit;
    const totalPx = st.totalCells || 32;
    const allocN = st.allocCount || 0;
    const segState = st.chunkState || 'ready';

    // Mode A: libdmabufheap DmabufHeapMemPool 16 x 4MB circular fd ring (userspace ring pool)
    if (mode === 'dmabuf_pool') {
      const bmpW = 33.0, bmpH = 14.8, bmpD = 0.28, bmpY = 9.4;
      back.geometry.dispose();
      back.geometry = new THREE.BoxGeometry(34.6, 37.6, 0.28);
      back.position.set(0, 3.6, -0.45);
      hdr.geometry.dispose();
      hdr.geometry = new THREE.BoxGeometry(28.8, 0.28, 0.30);
      hdr.position.set(0, 23.6, 0);

      const bmpFrontMesh = makeEdgesBox(bmpW, bmpH, bmpD, 0x04121b, chunkLit ? 0xfde047 : 0x10b981, 0.94, 0.34);
      bmpFrontMesh.position.set(0, bmpY, 0.12);
      bmpFrontMesh.userData.t7Meta = {
        title: st.panelTitle || 'DmabufHeapMemPool::ring_[16] (16 × 4 MB carveout-heap-cacheable)',
        pills: [['green', '16次 loop Alloc(4MB)'], ['amber', 'sem_t items_ / slots_ + head_ / tail_']],
        desc: st.desc || 'DmabufHeapCreateMemPool() 在用户态 for 循环 16 次调用 BufferAllocator::Alloc("carveout-heap-cacheable", 4MB)，将 16 个独立 dma_buf fd 存入 std::vector<int> ring_；热路径 Pop()/Push() 仅移动游标，零内核重分配。',
        loc: st.loc || 'packages/libdmabufheap/BufferAllocator.cpp:132-179'
      };
      g.add(bmpFrontMesh);

      const ringGroup = new THREE.Group();
      ringGroup.position.set(0, -8.0, 0.22);
      g.add(ringGroup);

      const slots = Array.isArray(st.ringSlots) && st.ringSlots.length === 16
        ? st.ringSlots
        : Array.from({ length: 16 }, (_, idx) => ({ idx, fd: 20 + idx, state: idx === (st.litIdx ?? -1) ? 'popped' : 'avail' }));
      const cols = 8;
      const dx = 3.85;
      const baseX = -((cols - 1) * dx) * 0.5;
      const tailIdx = st.tailIdx !== undefined ? st.tailIdx : 0;
      let activeSlotMesh = bmpFrontMesh;

      slots.forEach((sl, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const sx = baseX + col * dx;
        const sy = (row === 0 ? 2.4 : -2.4);
        const sState = sl.state || 'avail';
        const isPop = sState === 'popped' || sState === 'lit' || idx === st.litIdx;
        const isEmpty = sState === 'empty';
        const fillC = isPop ? 0xd97706 : (isEmpty ? 0x0f172a : 0x065f46);
        const edgeC = isPop ? 0xfef08a : (isEmpty ? 0x475569 : 0x34d399);
        const blk = makeEdgesBox(2.60, 1.32, 0.92, fillC, edgeC, isEmpty ? 0.45 : 0.96, isPop ? 0.72 : (isEmpty ? 0.14 : 0.36));
        blk.position.set(sx, sy, 0);
        blk.userData.t7Meta = {
          title: `ring_[${idx}] · ${isEmpty ? '-1 (已弹出)' : ('4 MB dma_buf fd=' + (sl.fd || (20 + idx)))}`,
          pills: [[isPop ? 'amber' : (isEmpty ? 'purple' : 'green'), isPop ? 'Pop() 使用中' : (isEmpty ? '空槽待 Push()' : '空闲在池')]],
          desc: `第 ${idx} 号环形槽位对应 1 个独立 4 MB carveout-heap-cacheable dma_buf fd (${isPop ? '已弹出传给输出' : '驻留 ring_ 等待 Pop'})。`,
          loc: st.loc || 'BufferAllocator.cpp:147-163, 210-255'
        };
        ringGroup.add(blk);
        if (isPop || idx === 0) activeSlotMesh = blk;

        if (idx === 0 || idx === 7 || idx === 8 || idx === 15 || isPop || idx === tailIdx) {
          const badgeTxt = isPop
            ? `[${idx}] fd=${sl.fd || (20 + idx)} ★Pop`
            : (isEmpty ? `[${idx}] empty (-1)` : `[${idx}] fd=${sl.fd || (20 + idx)} 4MB`);
          const dyOff = row === 0
            ? ((col % 2 === 1) ? -16 : -2)
            : ((col % 2 === 1) ? 4 : -4);
          const putAbove = row === 0 || (col % 2 === 0);
          addLabelFn(blk, badgeTxt, 't4-cell t7-gp-cell ' + (isPop ? 'active-field' : (isEmpty ? 'dim-field' : 'done-field')), blk.userData.t7Meta, {
            nodeId: `t7_gp_ring_${idx}`, dy: dyOff, anchorCfg: { ax: 0, ay: putAbove ? 0.66 : -0.66, az: 0, attach: putAbove ? 'bottom' : 'top' }
          });
        }
      });

      g.add(makeStraightArrow(new THREE.Vector3(-4.2, -0.6, 0.24), new THREE.Vector3(-4.2, -5.0, 0.24), 0x34d399, 0.085));
      g.add(makeStraightArrow(new THREE.Vector3(4.2, -0.6, 0.24), new THREE.Vector3(4.2, -5.0, 0.24), 0xfde047, 0.085));

      const ringFoot = new THREE.Object3D();
      ringFoot.position.set(0, -16.4, 0.55);
      g.add(ringFoot);
      addLabelFn(ringFoot, st.ringFootLabel || 'DmabufHeapMemPool: 16 个独立 4MB carveout dma_buf fd 环形队列 (总计 64 MB)', 't4-cell t7-gp-wide active-field', bmpFrontMesh.userData.t7Meta, {
        nodeId: 't7_gp_ddr_lbl', yOffset: -0.25, dy: 8, anchorCfg: { ax: 0, ay: 0.05, az: 0, attach: 'top' }
      });

      return { group: g, focusMesh: bmpFrontMesh, chunkMesh: ringGroup, bmpFrontMesh, bmpW, bmpH, bmpD };
    }

    // Mode B: Physical MMIO + Sysreg Interval Stack (DTS ea65xx.dtsi)
    if (mode === 'mmio_stack') {
      const bmpW = 36.0, bmpH = 15.2, bmpD = 0.28, bmpY = 8.9;
      back.geometry.dispose();
      back.geometry = new THREE.BoxGeometry(37.6, 35.6, 0.28);
      back.position.set(0, 5.4, -0.45);
      hdr.geometry.dispose();
      hdr.geometry = new THREE.BoxGeometry(34.0, 0.28, 0.30);
      hdr.position.set(0, 24.4, 0);

      const bmpFrontMesh = makeEdgesBox(bmpW, bmpH, bmpD, 0x04121b, chunkLit ? 0xfde047 : 0x38bdf8, 0.94, 0.34);
      bmpFrontMesh.position.set(0, bmpY, 0.12);
      bmpFrontMesh.userData.t7Meta = {
        title: st.panelTitle || 'DTS MMIO + SYSREG 物理地址区间分布',
        pills: [['green', 'MMIO 物理窗口'], ['amber', 'SYSREG 页窗扩展']],
        desc: st.desc || 'DTS 静态划定的物理 MMIO 与 SYSREG 区间，由内核 devm_ioremap_resource() 或用户态 mmap("/dev/mem") 映射为虚拟指针。',
        loc: st.loc || ''
      };
      g.add(bmpFrontMesh);

      const mmGroup = new THREE.Group();
      mmGroup.position.set(0, -9.2, 0.24);
      g.add(mmGroup);
      const regions = Array.isArray(st.regions) && st.regions.length ? st.regions : [
        { lbl: 'venc0 MMIO\n0xc900_0000\n[1.172 KB]', x: -14.8, w: 5.2, lit: st.litCore === 0 || st.lit === 'venc0', hole: false },
        { lbl: 'HOLE\n[0.9989 MB]', x: -7.4, w: 4.0, lit: false, hole: true },
        { lbl: 'venc1 MMIO\n0xc910_0000\n[1.172 KB]', x: 0.0, w: 5.2, lit: st.litCore === 1 || st.lit === 'venc1', hole: false },
        { lbl: 'HOLE\n[13.9989 MB]', x: 7.4, w: 4.8, lit: false, hole: true },
        { lbl: 'sysreg0/1\n0xc9f0_0020/420\n[8 B × 2]', x: 14.8, w: 4.8, lit: st.lit === 'sysreg', hole: false }
      ];
      const slotPitch = regions.length > 1 ? (29.6 / (regions.length - 1)) : 0;
      regions.forEach((rg, ri) => {
        const rx = regions.length === 5 ? (-14.8 + ri * slotPitch) : rg.x;
        const fill = rg.hole ? 0x334155 : (rg.lit ? 0xd97706 : 0x0c3460);
        const edge = rg.hole ? 0x94a3b8 : (rg.lit ? 0xfde047 : 0x38bdf8);
        const bx = makeEdgesBox(rg.w, rg.hole ? 1.05 : 1.48, rg.hole ? 0.85 : 1.18, fill, edge, rg.hole ? 0.65 : 0.98, rg.lit ? 0.72 : 0.36);
        bx.position.set(rx, 0, 0);
        mmGroup.add(bx);
        addLabelFn(bx, rg.lbl, 't4-cell ' + (rg.hole ? 't7-gp-hole-lbl' : (rg.lit ? 'active-field t7-gp-mc-lbl' : 'done-field t7-gp-mc-lbl')), bmpFrontMesh.userData.t7Meta, {
          nodeId: `t7_gp_mmio_${ri}`,
          yOffset: rg.hole ? 2.5 : 0.0,
          dy: rg.hole ? 0 : 8,
          anchorCfg: { ax: 0, ay: rg.hole ? 0.54 : -0.76, az: 0, attach: rg.hole ? 'bottom' : 'top' }
        });
      });
      g.add(makeStraightArrow(new THREE.Vector3(-4.0, -1.2, 0.24), new THREE.Vector3(-4.0, -7.8, 0.24), 0x38bdf8, 0.085));
      g.add(makeStraightArrow(new THREE.Vector3(4.0, -1.2, 0.24), new THREE.Vector3(4.0, -7.8, 0.24), 0xfbbf24, 0.085));
      return { group: g, focusMesh: bmpFrontMesh, chunkMesh: mmGroup, bmpFrontMesh, bmpW, bmpH, bmpD };
    }

    // Mode C: Contiguous Linear Carveout DMA-BUF (EWLMallocLinear / DmabufHeapAlloc)
    if (mode === 'carveout_linear') {
      const bmpW = 28.0, bmpH = 15.2, bmpD = 0.28, bmpY = 8.9;
      back.geometry.dispose();
      back.geometry = new THREE.BoxGeometry(29.6, 34.4, 0.28);
      back.position.set(0, 5.7, -0.45);
      hdr.geometry.dispose();
      hdr.geometry = new THREE.BoxGeometry(26.8, 0.28, 0.30);
      hdr.position.set(0, 24.4, 0);

      const bmpFrontMesh = makeEdgesBox(bmpW, bmpH, bmpD, 0x04121b, chunkLit ? 0xfde047 : 0x10b981, 0.94, 0.34);
      bmpFrontMesh.position.set(0, bmpY, 0.12);
      bmpFrontMesh.userData.t7Meta = {
        title: st.panelTitle || 'EWLMallocLinear → carveout-heap-cacheable 物理连续缓冲区',
        pills: [['green', 'DmabufHeapAlloc("carveout-heap-cacheable")'], ['amber', 'physAddr (64b) + busAddr (32b) + dmabuf_fd']],
        desc: st.desc || '通过 libdmabufheap 从 carveout-heap-cacheable 申请物理连续 DMA-BUF，获取 dmabuf_fd 后再用 GET_PHYS 读出 64-bit 物理基址。',
        loc: st.loc || ''
      };
      g.add(bmpFrontMesh);

      const totalBarW = 24.2, barY = -9.2;
      const barGroup = new THREE.Group();
      barGroup.position.set(0, barY, 0.24);
      g.add(barGroup);
      const isFree = segState === 'free';
      const fillC = isFree ? 0x881337 : (segState === 'alloc' || segState === 'mapped' ? 0xd97706 : 0x0c3460);
      const edgeC = isFree ? 0xfb7185 : (segState === 'alloc' || segState === 'mapped' ? 0xfef08a : 0x38bdf8);
      barGroup.add(makeEdgesBox(totalBarW, 1.48, 1.18, fillC, edgeC, 0.98, 0.62));
      g.add(makeStraightArrow(new THREE.Vector3(0, -1.2, 0.24), new THREE.Vector3(0, -8.2, 0.24), chunkLit ? 0xfde047 : 0x34d399, 0.090));

      const baseText = st.baseAddr || '0x0000_0001_2000_0000';
      const tlSingle = new THREE.Object3D();
      tlSingle.position.set(-totalBarW * 0.5, barY + 0.92, 0.65);
      g.add(tlSingle);
      addLabelFn(tlSingle, baseText, 't4-cell t7-gp-tl-lbl', bmpFrontMesh.userData.t7Meta, {
        nodeId: 't7_gp_single_tl', dy: -2, anchorCfg: { ax: -0.45, ay: -0.2, az: 0, attach: 'bottom' }
      });
      const ddrLblPivot = new THREE.Object3D();
      ddrLblPivot.position.set(0, barY - 0.92, 0.60);
      g.add(ddrLblPivot);
      const ddrCaption = st.ddrCaption || `物理连续 carveout DDR [${baseText} | ${st.sizeLabel || '4 MB'}] (dmabuf_fd)`;
      addLabelFn(ddrLblPivot, ddrCaption, 't4-cell t7-gp-wide active-field', bmpFrontMesh.userData.t7Meta, {
        nodeId: 't7_gp_ddr_lbl', yOffset: -0.25, dy: 4, anchorCfg: { ax: 0, ay: 0.05, az: 0, attach: 'top' }
      });

      return { group: g, focusMesh: bmpFrontMesh, chunkMesh: barGroup, bmpFrontMesh, bmpW, bmpH, bmpD };
    }

    if (isBitmapPanel) {
      if (isMultiPool) {
        const pools = st.pools.slice(0, 3);
        const nPools = pools.length;
        const maxChunks = Math.max(...pools.map(p => (p.chunks || []).length), 2);
        const bmpW = nPools >= 3 ? 35.6 : 36.0;
        const bmpH = nPools >= 3 ? 18.2 : (nPools >= 2 ? 15.6 : 15.0);
        const bmpD = 0.28;
        const bmpY = nPools >= 3 ? 21.0 : (nPools >= 2 ? 14.8 : 9.7);
        const totalShelfSpan = nPools >= 3 ? 44.0 : 45.0;
        const slabGap = nPools >= 3 ? 17.6 : 19.0;

        back.geometry.dispose();
        back.geometry = new THREE.BoxGeometry(bmpW + 1.4, nPools >= 3 ? 82.0 : (nPools >= 2 ? 48.0 : 32.0), 0.28);
        back.position.set(0, nPools >= 3 ? 4.2 : (nPools >= 2 ? 2.2 : 4.5), -0.45);
        hdr.geometry.dispose();
        hdr.geometry = new THREE.BoxGeometry(bmpW - 1.2, 0.28, 0.30);
        hdr.position.set(0, nPools >= 3 ? 52.6 : (nPools >= 2 ? 34.4 : 26.2), 0);

        const bmpFrontMesh = makeEdgesBox(bmpW, bmpH, bmpD, 0x04121b, 0xfde047, 0.94, 0.34);
        bmpFrontMesh.position.set(0, bmpY, 0.12);
        bmpFrontMesh.userData.t7Meta = {
          title: `多 Pool × 多 Chunk 管理模型 (${nPools} 个独立 gen_pool)`,
          pills: pools.map((p, pi) => [pi === 0 ? 'green' : (pi === 1 ? 'amber' : 'blue'), `${p.title || ('Pool#' + pi)} order=${p.order}`]),
          desc: '一个驱动对象 (c4iw_rdev) 可同时持有多个独立 struct gen_pool，各自设定不同 min_alloc_order (如 8/10/12)，同池共用同一 order，但各 chunk 大小允许不等 (如 chunk>>=1 切出 2K+1K)！',
          loc: st.loc || 'drivers/infiniband/hw/cxgb4/resource.c:265-511'
        };
        g.add(bmpFrontMesh);

        if (nPools === 2) {
          const crossBox = makeEdgesBox(14.4, 0.72, 0.42, 0x64748b, 0xf1f5f9, 0.82, 0.20);
          crossBox.position.set(0, -16.5, 0.10);
          g.add(crossBox);
          g.add(makeStraightArrow(new THREE.Vector3(0, -15.7, 0.45), new THREE.Vector3(0, -12.8, 0.45), 0xf8fafc, 0.085));
          g.add(makeStraightArrow(new THREE.Vector3(0, -17.3, 0.45), new THREE.Vector3(0, -21.0, 0.45), 0xf8fafc, 0.085));
          const xGapPivot = new THREE.Object3D();
          xGapPivot.position.set(0, -16.5, 0.65);
          g.add(xGapPivot);
          addLabelFn(xGapPivot, '↕ 跨池空 255 MB', 't4-cell t7-gp-hole-lbl', bmpFrontMesh.userData.t7Meta, {
            nodeId: 't7_gp_cross_gap', anchorCfg: { ax: 0, ay: 0, az: 0, attach: 'center' }
          });
        }

        let activeChunkMesh = null;
        pools.forEach((pool, pi) => {
          const pChunks = (pool.chunks || []).slice(0, 3);
          const nCh = Math.max(1, pChunks.length);
          const barY = nPools >= 3 ? (pi === 0 ? -6.2 : (pi === 1 ? -21.2 : -36.2)) : (nPools >= 2 ? (pi === 0 ? -7.5 : -23.6) : -11.4);
          const spanUse = nCh === 1 ? 16.0 : totalShelfSpan;
          const availSlabW = spanUse - slabGap * (nCh - 1);
          const slabWs = computePropWidths(pChunks, availSlabW);
          const xBase = -(spanUse * 0.5);
          const isAmber = pool.accent === 'amber' || pi === 1;
          const isSky = pool.accent === 'sky' || pi === 2;

          let xCur = xBase;
          const slotPositions = pChunks.map((ch, ci) => {
            const sw = slabWs[ci];
            const sx = xCur + sw * 0.5;
            const gapMidX = xCur + sw + slabGap * 0.5;
            xCur += sw + slabGap;
            return { sx, sw, gapMidX };
          });

          // Grey unmanaged gap prism + prominent outward arrows between C0 and C1
          const holeMeta = (pChunks[0] && pChunks[0].holeAfter) || null;
          if (nCh >= 2) {
            const gx = slotPositions[0].gapMidX;
            const gapBox = makeEdgesBox(slabGap - 0.8, 1.06, 0.78, 0x64748b, 0xf1f5f9, 0.85, 0.22);
            gapBox.position.set(gx, barY, 0.10);
            g.add(gapBox);
            g.add(makeStraightArrow(new THREE.Vector3(gx - 1.4, barY + 0.64, 0.55), new THREE.Vector3(gx - slabGap * 0.5 + 0.12, barY + 0.64, 0.55), 0xf8fafc, 0.12));
            g.add(makeStraightArrow(new THREE.Vector3(gx + 1.4, barY + 0.64, 0.55), new THREE.Vector3(gx + slabGap * 0.5 - 0.12, barY + 0.64, 0.55), 0xf8fafc, 0.12));
            if (holeMeta) {
              const hMpPivot = new THREE.Object3D();
              hMpPivot.position.set(gx, nPools >= 3 ? barY + 0.16 : barY + 0.35, 0.72);
              g.add(hMpPivot);
              const holeText = nPools >= 3
                ? `${holeMeta.short || ('◄ 空 ' + holeMeta.size + ' ►')}`
                : `${holeMeta.short || ('◄ 空 ' + holeMeta.size + ' ►')}\n(未托管)`;
              addLabelFn(hMpPivot, holeText, 't4-cell t7-gp-hole-lbl', {
                title: `${pool.poolId || ('pool#' + pi)} chunk 间空洞 (${holeMeta.size})`,
                pills: [['amber', holeMeta.range || '']],
                desc: `两块 SRAM chunk 之间存在 ${holeMeta.size} 未托管空洞 (${holeMeta.range})。`
              }, { nodeId: `t7_gp_hole_${pi}`, dy: nPools >= 3 ? -1 : -3, anchorCfg: { ax: 0, ay: 0, az: 0, attach: 'center' } });
            }
          }

          // Place Pool lane badge cleanly to the LEFT of C0 so it NEVER covers the center hole!
          const pTagPivot = new THREE.Object3D();
          pTagPivot.position.set(xBase - 2.4, barY + 0.45, 0.68);
          g.add(pTagPivot);
          const poolShort = (pool.poolId || `pool#${pi}`);
          addLabelFn(pTagPivot, `P${pi}:${poolShort}\n(${pool.unitLabel || ''})`, 't4-layer-tag t7-gp-pool-lbl', bmpFrontMesh.userData.t7Meta, {
            nodeId: `t7_gp_pool_lbl_${pi}`, anchorCfg: { ax: 0, ay: 0, az: 0, attach: 'right' }
          });

          pChunks.forEach((ch, ci) => {
            const sx = slotPositions[ci].sx;
            const slabW = slotPositions[ci].sw;
            const chGroup = new THREE.Group();
            chGroup.position.set(sx, barY, 0.24);
            g.add(chGroup);

            const chTotal = ch.totalCells || 8;
            const chState = ch.state || 'ready';
            const chRuns = Array.isArray(ch.usedRuns) ? ch.usedRuns : [];
            const litRun = chRuns.find(r => r.lit) || chRuns[chRuns.length - 1] || null;

            if (ch.full) {
              chGroup.add(makeEdgesBox(slabW, 1.32, 1.10, 0x92400e, 0xfbbf24, 0.96, 0.45));
            } else if (litRun && (litRun.len || 0) > 0) {
              const spx = Math.max(0, Math.min(chTotal, litRun.start || 0));
              const lpx = Math.max(1, Math.min(chTotal - spx, litRun.len || 1));
              const isFree = chState === 'freed' || litRun.kind === 'freed';
              const fillC = isFree ? 0x881337 : (litRun.lit ? 0xd97706 : 0x78350f);
              const edgeC = isFree ? 0xfb7185 : (litRun.lit ? 0xfef08a : 0xf59e0b);
              const lW = slabW * (spx / chTotal);
              const sW = Math.max(1.8, slabW * (lpx / chTotal));
              const rW = Math.max(0, slabW - lW - sW);
              if (lW > 0.25) {
                const lm = makeEdgesBox(lW - 0.08, 1.24, 1.02, 0x0f294a, 0x38bdf8, 0.95, 0.34);
                lm.position.set(-slabW * 0.5 + lW * 0.5, 0, 0);
                chGroup.add(lm);
              }
              const sm = makeEdgesBox(sW - 0.08, 1.42, 1.18, fillC, edgeC, 0.99, litRun.lit ? 0.72 : 0.42);
              sm.position.set(-slabW * 0.5 + lW + sW * 0.5, 0, 0.08);
              chGroup.add(sm);
              if (rW > 0.25) {
                const rm = makeEdgesBox(rW - 0.08, 1.24, 1.02, 0x0f294a, 0x38bdf8, 0.95, 0.34);
                rm.position.set(slabW * 0.5 - rW * 0.5, 0, 0);
                chGroup.add(rm);
              }
            } else {
              const baseFill = isAmber ? 0x241908 : (isSky ? 0x082f49 : 0x0c3460);
              const baseEdge = ch.active ? 0xfde047 : (isAmber ? 0xf59e0b : 0x38bdf8);
              chGroup.add(makeEdgesBox(slabW, 1.32, 1.10, baseFill, baseEdge, 0.98, ch.active ? 0.65 : 0.45));
            }

            chGroup.userData.t7Meta = {
              title: `${pool.title || ('Pool#' + pi)} · ${ch.name || ('Chunk#' + ci)}`,
              pills: [
                [ch.full ? 'amber' : (ch.active ? 'green' : 'blue'), ch.availLabel || '空闲'],
                ['amber', `${ch.addr || ''} ~ ${ch.endAddr || ''} [${ch.sizeLabel || ''}]`]
              ],
              desc: `${pool.title} 统一按 order=${pool.order} (${pool.unitLabel}) 管理；gen_pool_chunk 无独立 order 字段，但各 chunk 的 size=${ch.sizeLabel || ''} 与 bits[] 相互独立（同池大小可不等）。`,
              loc: st.loc || 'drivers/infiniband/hw/cxgb4/resource.c:300-511'
            };
            if (ch.active || !activeChunkMesh) activeChunkMesh = chGroup;

            const arrowCol = chState === 'freed' ? 0xfb7185 : (ch.active ? 0xfde047 : (isAmber ? 0xf59e0b : 0x34d399));
            const arrowTop = nPools >= 3 ? (pi === 0 ? -2.8 : barY + 2.8) : (nPools >= 2 ? (pi === 0 ? -1.4 : -19.4) : -1.8);
            const arrowBot = barY + 0.82;
            const arrowX = sx + slabW * 0.24;
            g.add(makeStraightArrow(new THREE.Vector3(arrowX, arrowTop, 0.24), new THREE.Vector3(arrowX, arrowBot, 0.24), arrowCol, 0.080));

            // Top-left corner start address badge
            const tlPivot = new THREE.Object3D();
            tlPivot.position.set(sx - slabW * 0.5, barY + 0.90, 0.65);
            g.add(tlPivot);
            addLabelFn(tlPivot, ch.tlAddr || ch.addr || '', 't4-cell t7-gp-tl-lbl', chGroup.userData.t7Meta, {
              nodeId: `t7_gp_mp_tl_${pi}_${ci}`, dy: -2, anchorCfg: { ax: -0.45, ay: -0.2, az: 0, attach: 'bottom' }
            });

            const lblPivot = new THREE.Object3D();
            lblPivot.position.set(sx, nPools >= 3 ? barY - 1.05 : barY - 1.05, 0.60);
            g.add(lblPivot);
            const lblTxt = ch.ddrCaption || `${ch.name}: ~${ch.endAddr}\n[${ch.sizeLabel}]`;
            const lblCls = 't4-cell t7-gp-mc-lbl ' + (chState === 'freed' ? 'warn-field' : (ch.active ? 'active-field' : (ch.full ? 'warn-field' : 'done-field')));
            addLabelFn(lblPivot, lblTxt, lblCls, chGroup.userData.t7Meta, {
              nodeId: `t7_gp_mp_lbl_${pi}_${ci}`, yOffset: nPools >= 3 ? -0.32 : -0.15, dy: nPools >= 3 ? 6 : 4, anchorCfg: { ax: 0, ay: 0.05, az: 0, attach: 'top' }
            });
          });
        });

        return {
          group: g,
          focusMesh: bmpFrontMesh,
          chunkMesh: activeChunkMesh || bmpFrontMesh,
          bmpFrontMesh,
          bmpW,
          bmpH,
          bmpD,
          isMultiChunk: true,
          isMultiPool: true,
          nPools,
          nChunks: maxChunks
        };
      }

      const nCh = isMultiChunk ? Math.min(3, st.chunks.length) : 1;
      // Upper bay: exact 3D front backing panel matching #t7-genpool-card 1:1
      const bmpW = isMultiChunk ? (nCh >= 3 ? 37.6 : (nCh === 2 ? 32.0 : 26.4)) : 28.0;
      const bmpH = isMultiChunk ? 17.6 : 15.2;
      const bmpD = 0.28;
      const bmpY = isMultiChunk ? 11.6 : 8.9;
      if (isMultiChunk) {
        back.geometry.dispose();
        back.geometry = new THREE.BoxGeometry(bmpW + 1.4, 41.6, 0.28);
        back.position.set(0, 8.2, -0.45);
        hdr.geometry.dispose();
        hdr.geometry = new THREE.BoxGeometry(bmpW - 1.2, 0.28, 0.30);
        hdr.position.set(0, 31.0, 0);
      } else {
        back.geometry.dispose();
        back.geometry = new THREE.BoxGeometry(bmpW + 1.4, 34.4, 0.28);
        back.position.set(0, 5.7, -0.45);
        hdr.geometry.dispose();
        hdr.geometry = new THREE.BoxGeometry(bmpW - 1.2, 0.28, 0.30);
        hdr.position.set(0, 24.4, 0);
      }
      const bmpFrontMesh = makeEdgesBox(bmpW, bmpH, bmpD, 0x04121b, chunkLit ? 0xfde047 : chassisEdge, 0.94, 0.32);
      bmpFrontMesh.position.set(0, bmpY, 0.12);
      bmpFrontMesh.userData.t7Meta = {
        title: isMultiChunk
          ? `struct list_head chunks;  // ${nCh} 个 struct gen_pool_chunk`
          : (isCma ? 'cma->bitmap 连续页位图' : 'struct gen_pool_chunk->bits[] 唯一位图'),
        pills: [['green', `order=${st.order !== undefined ? st.order : 12} (同池全块共 1像素=${st.pageKB || 4}KB)`], ['amber', isMultiChunk ? `${nCh} 块各自独立 size/bits[] (可不等长)` : '0=空闲 · 1=占用']],
        desc: st.segMetaDesc || (isMultiChunk
          ? '同一 struct gen_pool 下所有 chunk 共用同一个 pool->min_alloc_order，但各 chunk 的 size 与柔性 bits[] 各自独立（大小允许不等，如 4MB+4MB+2MB）！'
          : '像素位图直接管理下方扁长连续物理 DDR；点亮几个连续 1 就切出对应偏移物理段。'),
        loc: st.loc || 'lib/genalloc.c:184-207'
      };
      g.add(bmpFrontMesh);

      if (isMultiChunk) {
        const barY = -11.2;
        const gap = nCh >= 3 ? 9.8 : 11.2;
        const totalSpan = nCh >= 3 ? 48.0 : (nCh === 2 ? 32.0 : 14.4);
        const mcChunks = st.chunks.slice(0, 3);
        const slabWs = computePropWidths(mcChunks, totalSpan - gap * (nCh - 1));
        let mcX = -(totalSpan * 0.5);
        const mcSlots = mcChunks.map((_, ci) => {
          const sw = slabWs[ci];
          const sx = mcX + sw * 0.5;
          const gx = mcX + sw + gap * 0.5;
          mcX += sw + gap;
          return { sx, sw, gx };
        });
        let activeChunkMesh = null;

        mcChunks.forEach((ch, ci) => {
          const sx = mcSlots[ci].sx;
          const slabW = mcSlots[ci].sw;
          const chGroup = new THREE.Group();
          chGroup.position.set(sx, barY, 0.24);
          g.add(chGroup);

          const chTotal = ch.totalCells || 8;
          const chState = ch.state || 'ready';
          const chRuns = Array.isArray(ch.usedRuns) ? ch.usedRuns : [];
          const activeRun = chRuns[chRuns.length - 1] || null;
          const litRun = chRuns.find(r => r.lit) || activeRun;

          if (ch.full) {
            const fullBar = makeEdgesBox(slabW, 1.46, 1.18, 0x92400e, 0xfbbf24, 0.96, 0.45);
            chGroup.add(fullBar);
          } else if (litRun && (litRun.len || 0) > 0) {
            const spx = Math.max(0, Math.min(chTotal, litRun.start || 0));
            const lpx = Math.max(1, Math.min(chTotal - spx, litRun.len || 1));
            const isFree = chState === 'freed' || litRun.kind === 'freed';
            const fillC = isFree ? 0x881337 : 0xd97706;
            const edgeC = isFree ? 0xfb7185 : 0xfef08a;
            const isFoldedSlab = !!(ch.totalBits ? ch.totalBits > chTotal : /\b(MB|GB)\b/i.test(ch.sizeLabel || ''));
            const lW = isFoldedSlab ? (spx > 0 ? Math.min(slabW * 0.25, slabW * (spx / chTotal)) : 0) : slabW * (spx / chTotal);
            const sW = isFoldedSlab
              ? Math.max(1.2, Math.min(slabW * 0.20, slabW * (lpx / chTotal)))
              : Math.max(1.8, slabW * (lpx / chTotal));
            const rW = Math.max(0, slabW - lW - sW);
            const preFill = (ch.tailOccupied || chRuns.some(r => r !== litRun && r.kind !== 'freed')) ? 0x78350f : 0x0f294a;
            const preEdge = (ch.tailOccupied || chRuns.some(r => r !== litRun && r.kind !== 'freed')) ? 0xf59e0b : 0x38bdf8;
            if (lW > 0.25) {
              const lm = makeEdgesBox(lW - 0.08, 1.35, 1.10, preFill, preEdge, 0.95, 0.34);
              lm.position.set(-slabW * 0.5 + lW * 0.5, 0, 0);
              chGroup.add(lm);
            }
            const sm = makeEdgesBox(sW - 0.08, 1.54, 1.26, fillC, edgeC, 0.99, 0.72);
            sm.position.set(-slabW * 0.5 + lW + sW * 0.5, 0, 0.08);
            chGroup.add(sm);
            if (rW > 0.25) {
              const hasPostUsed = ch.tailOccupied || chRuns.some(r => r !== litRun && (r.start || 0) >= spx + lpx && r.kind !== 'freed');
              const postFill = hasPostUsed ? 0x78350f : 0x0f294a;
              const postEdge = hasPostUsed ? 0xf59e0b : 0x38bdf8;
              const rm = makeEdgesBox(rW - 0.08, 1.35, 1.10, postFill, postEdge, 0.95, 0.34);
              rm.position.set(slabW * 0.5 - rW * 0.5, 0, 0);
              chGroup.add(rm);
            }
          } else {
            const emptyBar = makeEdgesBox(slabW, 1.48, 1.18, 0x0c3460, ch.active ? 0xfde047 : 0x38bdf8, 0.98, ch.active ? 0.70 : 0.55);
            chGroup.add(emptyBar);
          }

          chGroup.userData.t7Meta = {
            title: `${ch.name || ('Chunk #' + ci)} 独立物理/DMA 内存段`,
            pills: [
              [ch.full ? 'amber' : (ch.active ? 'green' : 'blue'), ch.availLabel || (ch.full ? 'avail=0 (已满)' : '可用空闲')],
              ['amber', `${ch.addr || '0xffff_0000_0000_0000'} [${ch.sizeLabel || '2 MB'}]`]
            ],
            desc: ch.desc || `由第 ${ci + 1} 次 gen_pool_add*() 创建并挂入 pool->chunks 链表，拥有独立 bits[] 与物理起止地址。`,
            loc: st.loc || 'lib/genalloc.c:184-207'
          };
          if (ch.active || !activeChunkMesh) activeChunkMesh = chGroup;

          const arrowCol = chState === 'freed' ? 0xfb7185 : (ch.active ? 0xfde047 : 0x34d399);
          const arrowX = sx + slabW * 0.26;
          g.add(makeStraightArrow(new THREE.Vector3(arrowX, -1.6, 0.24), new THREE.Vector3(arrowX, -9.8, 0.24), arrowCol, 0.072));

          // Top-left corner start address badge right on the rectangular prism
          const tlPivot = new THREE.Object3D();
          tlPivot.position.set(sx - slabW * 0.5, barY + 0.96, 0.68);
          g.add(tlPivot);
          addLabelFn(tlPivot, ch.tlAddr || ch.addr || '', 't4-cell t7-gp-tl-lbl', chGroup.userData.t7Meta, {
            nodeId: `t7_gp_tl_${ci}`, dy: -2, anchorCfg: { ax: -0.45, ay: -0.2, az: 0, attach: 'bottom' }
          });

          // Grey unmanaged hole prism + prominent outward arrows between Ci and Ci+1
          if (ci < nCh - 1 && ch.holeAfter) {
            const gx = mcSlots[ci].gx;
            const holeBox = makeEdgesBox(gap - 0.7, 1.06, 0.78, 0x64748b, 0xf1f5f9, 0.85, 0.22);
            holeBox.position.set(gx, barY, 0.10);
            g.add(holeBox);
            g.add(makeStraightArrow(new THREE.Vector3(gx - 0.9, barY + 0.66, 0.55), new THREE.Vector3(sx + slabW * 0.5 + 0.10, barY + 0.66, 0.55), 0xf8fafc, 0.125));
            g.add(makeStraightArrow(new THREE.Vector3(gx + 0.9, barY + 0.66, 0.55), new THREE.Vector3(sx + slabW * 0.5 + gap - 0.10, barY + 0.66, 0.55), 0xf8fafc, 0.125));
            const hPivot = new THREE.Object3D();
            hPivot.position.set(gx, barY - 0.12, 0.72);
            g.add(hPivot);
            const hLbl = `${ch.holeAfter.short || ('◄ 空 ' + ch.holeAfter.size + ' ►')}\n(未托管)`;
            addLabelFn(hPivot, hLbl, 't4-cell t7-gp-hole-lbl', {
              title: `chunk 间未托管物理空洞 (${ch.holeAfter.size})`,
              pills: [['amber', ch.holeAfter.range || '']],
              desc: `C${ci} 与 C${ci + 1} 之间隔着 ${ch.holeAfter.size} 未加入 gen_pool 的空洞地址空间；gen_pool 用 chunks 链表把这两段不连续内存串成一个统一池。`
            }, { nodeId: `t7_gp_hole_${ci}`, dy: 2, anchorCfg: { ax: 0, ay: 0, az: 0, attach: 'center' } });
          }

          const lblPivot = new THREE.Object3D();
          lblPivot.position.set(sx, barY - 1.15, 0.60);
          g.add(lblPivot);
          const lblTxt = ch.ddrCaption || `${ch.name || ('C' + ci)} [${ch.addr || ''}]`;
          const lblCls = 't4-cell t7-gp-mc-lbl ' + (chState === 'freed' ? 'warn-field' : (ch.active ? 'active-field' : (ch.full ? 'warn-field' : 'done-field')));
          addLabelFn(lblPivot, lblTxt, lblCls, chGroup.userData.t7Meta, {
            nodeId: `t7_gp_ddr_lbl_${ci}`, yOffset: -0.22, dy: 12, anchorCfg: { ax: 0, ay: 0.05, az: 0, attach: 'top' }
          });
        });

        return {
          group: g,
          focusMesh: bmpFrontMesh,
          chunkMesh: activeChunkMesh || bmpFrontMesh,
          bmpFrontMesh,
          bmpW,
          bmpH,
          bmpD,
          isMultiChunk: true,
          nChunks: nCh
        };
      }

      // Lower bay: REAL 3D FLAT LONG CONTINUOUS DDR PRISM clearly visible BELOW #t7-genpool-card (y = -9.2)!
      const totalBarW = 24.2;
      const barY = -9.2;
      const barGroup = new THREE.Group();
      barGroup.position.set(0, barY, 0.24);
      g.add(barGroup);

      const usedRuns = Array.isArray(st.usedRuns) && st.usedRuns.length
        ? st.usedRuns
        : (allocN > 0 ? [{ start: st.allocStart || 0, len: allocN, label: st.allocLabel || `${allocN * (st.pageKB || 4)}KB` }] : []);
      const activeRun = usedRuns[0];
      const slicePx = activeRun ? Math.min(totalPx, activeRun.len) : 0;
      const startPx = activeRun ? Math.max(0, Math.min(totalPx - slicePx, activeRun.start || 0)) : 0;

      if (slicePx > 0 && (segState === 'alloc' || segState === 'mapped' || segState === 'free')) {
        const isFree = segState === 'free';
        const isMap = segState === 'mapped';
        const sFill = isFree ? 0x881337 : (isMap ? 0x6d28d9 : 0xd97706);
        const sEdge = isFree ? 0xfb7185 : (isMap ? 0xe9d5ff : 0xfef08a);
        const leftW = totalBarW * (startPx / totalPx);
        const sliceW = Math.max(2.2, Math.min(3.2, totalBarW * (slicePx / totalPx)));
        const rightW = Math.max(0, totalBarW - leftW - sliceW);

        if (leftW > 0.3) {
          const lm = makeEdgesBox(leftW - 0.12, 1.35, 1.10, 0x0f294a, 0x38bdf8, 0.95, 0.34);
          lm.position.set(-totalBarW * 0.5 + leftW * 0.5, 0, 0);
          barGroup.add(lm);
        }
        const sm = makeEdgesBox(sliceW - 0.12, 1.50, 1.24, sFill, sEdge, 0.99, 0.70);
        sm.position.set(-totalBarW * 0.5 + leftW + sliceW * 0.5, 0, 0.08);
        barGroup.add(sm);
        if (rightW > 0.3) {
          const rm = makeEdgesBox(rightW - 0.12, 1.35, 1.10, 0x0f294a, 0x38bdf8, 0.95, 0.34);
          rm.position.set(totalBarW * 0.5 - rightW * 0.5, 0, 0);
          barGroup.add(rm);
        }
      } else {
        const wholeBar = makeEdgesBox(totalBarW, 1.48, 1.18, 0x0c3460, 0x38bdf8, 0.98, 0.62);
        barGroup.add(wholeBar);
      }
      g.add(makeStraightArrow(new THREE.Vector3(2.2, -1.2, 0.24), new THREE.Vector3(2.2, -8.2, 0.24), chunkLit ? 0xfde047 : 0x34d399, 0.090));
      const baseText = st.baseAddr || '0x0000_0002_0000_1000';
      const tlSingle = new THREE.Object3D();
      tlSingle.position.set(-totalBarW * 0.5, barY + 0.92, 0.65);
      g.add(tlSingle);
      addLabelFn(tlSingle, baseText, 't4-cell t7-gp-tl-lbl', null, {
        nodeId: 't7_gp_single_tl', dy: -2, anchorCfg: { ax: -0.45, ay: -0.2, az: 0, attach: 'bottom' }
      });
      const ddrLblPivot = new THREE.Object3D();
      ddrLblPivot.position.set(0, barY - 0.92, 0.60);
      g.add(ddrLblPivot);
      const rangeText = st.endAddr ? `${baseText} ~ ${st.endAddr}` : baseText;
      const ddrCaption = slicePx > 0
        ? `DDR [${baseText}] 切 ${slicePx * (st.pageKB || 4)} KB / ${st.sizeLabel || '4 GB - 4 KB'}`
        : `DDR [${rangeText} | ${st.sizeLabel || '4 GB - 4 KB'}]`;
      addLabelFn(ddrLblPivot, ddrCaption, 't4-cell t7-gp-wide ' + (slicePx > 0 ? 'active-field' : 'done-field'), null, {
        nodeId: 't7_gp_ddr_lbl', yOffset: -0.25, dy: 4, anchorCfg: { ax: 0, ay: 0.05, az: 0, attach: 'top' }
      });

      return {
        group: g,
        focusMesh: bmpFrontMesh,
        chunkMesh: barGroup,
        bmpFrontMesh,
        bmpW,
        bmpH,
        bmpD
      };
    }

    // sgtable mode
    const nSeg = st.segCount || 8;
    const tray = makeEdgesBox(12.2, 2.2, 0.28, 0x071a22, chunkLit ? 0xfde047 : chassisEdge, 0.90, 0.22);
    tray.position.set(0, 0.2, -0.14);
    g.add(tray);

    let activeChunkMesh = tray;
    const segW = 1.12, stepX = 1.38;
    const startX = -((nSeg - 1) * stepX) * 0.5;
    for (let i = 0; i < nSeg; i++) {
      const isAllocSeg = i < allocN;
      let fillC = 0x0284c7, edgeC = 0x7dd3fc, op = 0.94;
      if (segState === 'alloc' && isAllocSeg) { fillC = 0xb45309; edgeC = 0xfde047; }
      else if (segState === 'mapped' && isAllocSeg) { fillC = 0x7c3aed; edgeC = 0xe9d5ff; }
      else if (segState === 'free' && isAllocSeg) { fillC = 0x881337; edgeC = 0xf43f5e; op = 0.65; }
      const blk = makeEdgesBox(segW, 0.92, 0.64, fillC, edgeC, op, isAllocSeg ? 0.60 : 0.32);
      blk.position.set(startX + i * stepX, 0.25, 0.16);
      blk.userData.t7Meta = {
        title: `scatterlist[${i}]`,
        pills: [[isAllocSeg ? 'amber' : 'green', isAllocSeg ? (segState === 'free' ? '- 已释放归还' : '★ 本次占用散页') : '空闲页块']],
        desc: st.segMetaDesc || 'sg_table->sgl[] 散聚段，对应物理离散 compound page 块。',
        loc: st.loc || 'drivers/dma-buf/heaps/system_heap.c'
      };
      g.add(blk);
      if (i === 0) activeChunkMesh = blk;
    }
    addLabelFn(tray, st.chunkLabel || 'sg_table->sgl[] 散聚页段', 't4-cell t7-gp-wide ' + (chunkLit ? 'active-field' : 'done-field'), st.chunkMeta || null, {
      nodeId: 't7_gp_chunk_lbl', yOffset: -1.15, dy: 6, anchorCfg: { ax: 0, ay: -0.62, az: 0, attach: 'top' }
    });
    return { group: g, focusMesh: activeChunkMesh, chunkMesh: activeChunkMesh };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 15: ProcSysFsTree3D (procfs / sysfs dir, file & symlinks)
  // Chassis 13.4 x 9.4 modeling real directories, files, dev nodes & symlinks
  // -------------------------------------------------------------------
  function buildMatureProcSysFsTree3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : -5.1;
    const cy = o.cy !== undefined ? o.cy : 5.4;
    const sc = o.scale || 1.0;
    const st = o.state || {};
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(27.6, 17.0, 0.28, 0x081426, 0x0ea5e9, 0.92, 0.36);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(25.0, 0.24, 0.28, 0x0284c7, 0x7dd3fc, 0.96, 0.48);
    hdr.position.set(0, 9.8, 0);
    g.add(hdr);
    addLabelFn(hdr, st.hdrLabel || 'ProcSysFsTree3D (目录·文件·符号链接树)', 't4-layer-tag', {
      title: st.hdrLabel || 'ProcSysFsTree3D',
      desc: st.desc || '真实映射 proc_mkdir / umap_init / proc_create_data / class_create / device_create 在内核 VFS/procfs/sysfs 中新建的目录、只读文件、设备节点及符号链接。',
      loc: st.loc || 'drivers/dma-buf/dma-buf-proc.c · lib/umap/umap_core.c'
    }, { nodeId: 't7_ps_hdr', dy: -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const nodes = Array.isArray(st.nodes) ? st.nodes.slice(0, 6) : [];
    const hasBottomRow = nodes.some(nd => Array.isArray(nd.pos) && nd.pos[1] < -1.2);
    const scalePos = p => {
      if (!Array.isArray(p)) return p;
      const nx = Math.abs(p[0]) > 0.1 ? p[0] * 1.45 : p[0];
      let ny = p[1];
      if (!hasBottomRow && Math.abs(ny - 0.25) < 0.8 && ny >= -0.4 && ny <= 1.2) ny = -2.6;
      else if (ny >= 1.5 && ny < 4.2) ny = 4.4;
      else if (ny <= -1.5 && ny > -4.2) ny = -4.8;
      return [nx, ny];
    };
    const defaultPos = nodes.length <= 4
      ? [[-9.6, 4.4], [9.6, 4.4], [-9.6, -4.4], [9.6, -4.4]]
      : [[-9.6, 5.2], [9.6, 5.2], [-9.6, 0.0], [9.6, 0.0], [-9.6, -5.2], [9.6, -5.2]];
    const nodeMeshes = [];
    let focusMesh = back;

    nodes.forEach((nd, i) => {
      const pos = nd.pos ? scalePos(nd.pos) : (defaultPos[i] || [0, 0]);
      const kind = nd.kind || 'file'; // 'dir' | 'file' | 'dev' | 'cb' | 'link' | 'del' | 'pending'
      const isLit = !!nd.lit;
      const isDel = kind === 'del' || nd.op === '-';
      const isPend = kind === 'pending';

      let fill = 0x0f172a, edge = 0x475569, w = 2.6, h = 0.66, d = 0.58;
      if (!isPend && !isDel) {
        if (kind === 'dir') { fill = isLit ? 0x92400e : 0x1d4ed8; edge = isLit ? 0xfde047 : 0x93c5fd; w = 2.4; h = 0.72; d = 0.68; }
        else if (kind === 'file') { fill = isLit ? 0x92400e : 0x065f46; edge = isLit ? 0xfde047 : 0x34d399; w = 2.5; h = 0.62; d = 0.26; }
        else if (kind === 'dev') { fill = isLit ? 0x92400e : 0x0e7490; edge = isLit ? 0xfde047 : 0x67e8f9; w = 2.4; h = 0.66; d = 0.62; }
        else if (kind === 'cb') { fill = isLit ? 0x92400e : 0x5b21b6; edge = isLit ? 0xfde047 : 0xd8b4fe; w = 2.5; h = 0.62; d = 0.48; }
        else { fill = isLit ? 0x92400e : 0x0369a1; edge = isLit ? 0xfde047 : 0x7dd3fc; }
      } else if (isDel) {
        fill = 0x4c0519; edge = 0xf43f5e;
      }

      const m = makeEdgesBox(w, h, d, fill, edge, isPend ? 0.45 : 0.96, isLit ? 0.68 : 0.34);
      m.position.set(pos[0], pos[1], 0);
      g.add(m);
      if (kind === 'dir' && !isPend) {
        const tab = makeEdgesBox(0.95, 0.22, 0.52, fill, edge, 0.96, 0.42);
        tab.position.set(pos[0] - 0.65, pos[1] + h * 0.5 + 0.11, 0);
        g.add(tab);
      }
      nodeMeshes.push(m);
      if (isLit) focusMesh = m;

      const cls = 't4-cell t7-gp-cell ' + (isLit ? 'active-field' : (isDel ? 'del-field' : (isPend ? 'dim-field' : 'done-field')));
      addLabelFn(m, nd.label || '', cls, nd.meta || {
        title: (nd.label || '').replace(/\n/g, ' '),
        pills: [[isDel ? 'amber' : 'blue', kind.toUpperCase()]],
        desc: nd.desc || '当前代码拍真实创建/挂载或移除的内核虚拟文件系统对象。',
        loc: st.loc || ''
      }, { nodeId: `t7_ps_n${i}`, dy: 3, anchorCfg: { ax: 0, ay: -h * 0.5, az: 0, attach: 'top' } });
    });

    (st.links || []).forEach(lk => {
      const mA = nodeMeshes[lk[0]], mB = nodeMeshes[lk[1]];
      if (!mA || !mB) return;
      const p1 = mA.position.clone().add(new THREE.Vector3(0, 0, 0.22));
      const p2 = mB.position.clone().add(new THREE.Vector3(0, 0, 0.22));
      const colHex = lk[2] === 'symlink' ? 0x22d3ee : (lk[2] === 'cb' ? 0xc084fc : 0x34d399);
      g.add(makeStraightArrow(p1, p2, colHex, 0.052));
    });

    return { group: g, focusMesh, slots: nodeMeshes };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 16: KernelObjectLedger3D (Software Behavior Artifact Rack)
  // Renders +alloc / ~mutate / ?lookup / -free items in compact (5.0w) or wide (13.4w)
  // -------------------------------------------------------------------
  function buildMatureKernelObjectLedger3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const compact = o.compact !== false;
    const hChassis = o.height || (compact ? 8.5 : 9.4);
    const wChassis = compact ? 5.0 : 13.4;
    const cx = o.cx !== undefined ? o.cx : (compact ? 5.7 : -5.1);
    const cy = o.cy !== undefined ? o.cy : -8.3;
    const sc = o.scale || 1.0;
    const st = o.state || {};
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const backY = hChassis > 10 ? 0 : -0.35;
    const hdrY = hChassis > 10 ? 7.35 : (compact ? 4.20 : 4.68);
    const back = makeEdgesBox(wChassis, hChassis, 0.28, 0x0a1324, 0xf59e0b, 0.92, 0.38);
    back.position.set(0, backY, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(wChassis - 0.5, 0.24, 0.28, 0xd97706, 0xfef08a, 0.96, 0.48);
    hdr.position.set(0, hdrY, 0);
    g.add(hdr);
    addLabelFn(hdr, st.hdrLabel || '本拍软件造物\n(内存/池/文件)', 't4-layer-tag xa-tag', {
      title: 'KernelObjectLedger3D · 本执行拍真实造物与资源变更',
      desc: '按真实执行 C 行列出本函数刚刚申请的内存 (kzalloc/kasprintf)、创建的池/链表/索引、新建目录/文件/符号链接或释放操作 (kfree/erase)。',
      loc: st.loc || ''
    }, { nodeId: 't7_obj_hdr', dy: -3, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const items = Array.isArray(st.items) ? st.items : [];
    const maxItems = compact ? (hChassis > 10 ? 6 : 4) : 6;
    const shown = items.slice(0, maxItems);
    let focusMesh = back;

    const opStyle = {
      '+': { fill: 0x065f46, edge: 0x34d399, cls: 'done-field' },
      '~': { fill: 0x92400e, edge: 0xfde047, cls: 'active-field' },
      '?': { fill: 0x0e7490, edge: 0x38bdf8, cls: '' },
      '-': { fill: 0x4c0519, edge: 0xf43f5e, cls: 'del-field' }
    };

    if (shown.length === 0) {
      const emptyBox = makeEdgesBox(wChassis - 0.9, 0.64, 0.44, 0x0f172a, 0x334155, 0.48, 0.16);
      emptyBox.position.set(0, 0, 0);
      g.add(emptyBox);
      addLabelFn(emptyBox, '(纯计算/无新增造物)', 't4-cell t7-obj-pill dim-field', null, { nodeId: 't7_obj_empty', noLeader: true });
      return { group: g, focusMesh: emptyBox, slots: [] };
    }

    const slots = [];
    if (compact) {
      const topSlotY = hChassis > 10 ? 5.10 : 2.35;
      const stepY = hChassis > 10 ? 2.25 : 1.80;
      shown.forEach((it, idx) => {
        const y = topSlotY - idx * stepY;
        const stl = opStyle[it.op] || opStyle['+'];
        const lit = it.lit || (idx === 0 && it.op === '+');
        const box = makeEdgesBox(
          4.25, 0.66, 0.50,
          lit && it.op !== '-' ? 0x92400e : stl.fill,
          lit && it.op !== '-' ? 0xfde047 : stl.edge,
          0.96, lit ? 0.62 : 0.36
        );
        box.position.set(0, y, 0);
        g.add(box);
        slots.push(box);
        if (idx === 0 || lit) focusMesh = box;

        const txt = `${it.op || '+'} [${it.cat || 'OBJ'}]\n${it.name}`;
        addLabelFn(box, txt, 't4-cell t7-obj-pill ' + (lit && it.op !== '-' ? 'active-field' : stl.cls), {
          title: `${it.op || '+'} [${it.cat || 'OBJ'}] ${it.name}`,
          pills: [[it.op === '-' ? 'amber' : 'green', it.op === '-' ? '释放/销毁' : (it.op === '~' ? '修改/链接' : (it.op === '?' ? '查找/读取' : '新创建/申请'))], ['blue', it.cat || 'OBJ']],
          desc: it.detail || it.name,
          loc: it.loc || st.loc || ''
        }, { nodeId: `t7_obj_${idx}`, noLeader: true });
      });
    } else {
      const xs = [-3.35, 3.35];
      const ys = [2.45, 0.05, -2.35];
      shown.forEach((it, idx) => {
        const col = idx % 2, row = Math.floor(idx / 2);
        const x = xs[col], y = ys[row];
        const stl = opStyle[it.op] || opStyle['+'];
        const lit = it.lit || (idx === 0 && it.op === '+');
        const box = makeEdgesBox(
          4.6, 0.72, 0.54,
          lit && it.op !== '-' ? 0x92400e : stl.fill,
          lit && it.op !== '-' ? 0xfde047 : stl.edge,
          0.96, lit ? 0.62 : 0.36
        );
        box.position.set(x, y, 0);
        g.add(box);
        slots.push(box);
        if (idx === 0 || lit) focusMesh = box;

        const txt = `${it.op || '+'} [${it.cat || 'OBJ'}]\n${it.name}`;
        addLabelFn(box, txt, 't4-cell t7-obj-wide ' + (lit && it.op !== '-' ? 'active-field' : stl.cls), {
          title: `${it.op || '+'} [${it.cat || 'OBJ'}] ${it.name}`,
          pills: [[it.op === '-' ? 'amber' : 'green', it.cat || 'OBJ']],
          desc: it.detail || it.name,
          loc: it.loc || st.loc || ''
        }, { nodeId: `t7_obj_${idx}`, dy: 3, anchorCfg: { ax: 0, ay: -0.36, az: 0, attach: 'top' } });
      });
    }

    return { group: g, focusMesh, slots };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 9A: StructTower3D (1:1 Tab 5 Dynamic 3D Struct Tower)
  // -------------------------------------------------------------------
  function buildMatureStructTower3D(parentGroup, cfg) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : 5.7;
    const cy = o.cy !== undefined ? o.cy : 5.4;
    const def = o.def || { fields: [] };
    const fields = def.fields || [];
    const hlSet = new Set(o.highlightFields || []);
    const isChild = !!o.isChild;
    const towerW = o.towerW || 5.4;
    const towerH = o.towerH || Math.max(14.5, Math.min(25.5, 8.2 + fields.length * 3.1));
    const towerD = o.towerD || 1.9;
    const borderCol = isChild ? 0xfbbf24 : 0x38bdf8;
    const fillCol = isChild ? 0x162447 : 0x0b162d;

    const tG = new THREE.Group();
    tG.position.set(cx, cy, 0);
    parentGroup.add(tG);

    const box = makeEdgesBox(towerW, towerH, towerD, fillCol, borderCol, 0.90, 0.34);
    tG.add(box);

    const cap = makeEdgesBox(towerW + 0.24, 0.38, towerD + 0.24, borderCol, borderCol, 0.98, 0.55);
    cap.position.set(0, towerH * 0.5 + 0.20, 0);
    tG.add(cap);

    const ped = makeEdgesBox(towerW + 0.30, 0.28, towerD + 0.30, 0x1e293b, borderCol, 0.92, 0.22);
    ped.position.set(0, -towerH * 0.5 - 0.14, 0);
    tG.add(ped);

    const maxBricks = Math.min(fields.length, 32);
    const sliceStep = (towerH * 0.84) / Math.max(1, maxBricks);
    const sliceH = Math.max(0.18, Math.min(0.46, sliceStep * 0.72));
    const fieldBrickMap = [];
    fields.forEach((f, fi) => {
      const mappedSlot = Math.floor((fi / Math.max(1, fields.length)) * maxBricks);
      if (fields.length > maxBricks && fi % Math.ceil(fields.length / maxBricks) !== 0 && !hlSet.has(f.name) && !f.sub && !f.key) return;
      const yOff = (towerH * 0.42) - (mappedSlot + 0.5) * sliceStep;
      const isLit = hlSet.has(f.name);
      const hasSub = !!f.sub;
      const isOps = String(f.type || '').includes('(*') || String(f.name || '').includes('ops');
      const col = isLit ? 0xfde047 : (hasSub ? 0xfbbf24 : (isOps ? 0xa78bfa : (f.key ? 0x34d399 : 0x38bdf8)));
      const bw = isLit ? 0.88 : (hasSub ? 0.64 : 0.42);
      const brick = makeEdgesBox(bw, sliceH, towerD + (isLit ? 0.42 : (hasSub ? 0.28 : 0.14)), col, col, 0.96, isLit ? 0.92 : (hasSub ? 0.50 : 0.24));
      brick.position.set(towerW * 0.5 + bw * 0.45, yOff, 0);
      tG.add(brick);
      fieldBrickMap[fi] = brick;
    });

    cap.userData.getWorld = (v) => { cap.updateMatrixWorld(true); return cap.getWorldPosition(v); };
    box.userData.getWorld = (v) => { box.updateMatrixWorld(true); return box.getWorldPosition(v); };
    return { group: tG, focusMesh: cap, box, towerW, towerH, towerD, fieldBrickMap, fieldCount: fields.length };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 17: ArrayCuboidRack3D (Filled-Background Rect + 3D Element Cuboids)
  // Renders kernel pointer/index arrays (chrdevs[255], fdt->fd[], sgl[])
  // as a filled background rectangle housing protruding 3D cuboid elements.
  // -------------------------------------------------------------------
  function buildMatureArrayTable3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : 0.35;
    const cy = o.cy !== undefined ? o.cy : 5.4;
    const sc = o.scale || 1.0;
    const st = o.state || {};
    const accent = st.accent || 'emerald';
    const ACC = {
      emerald: { backFill: 0x0a241b, backEdge: 0x10b981, hdrFill: 0x059669, hdrEdge: 0x34d399, usedFill: 0x047857, usedEdge: 0x6ee7b7, tagCls: '' },
      violet:  { backFill: 0x171033, backEdge: 0x8b5cf6, hdrFill: 0x6d28d9, hdrEdge: 0xc4b5fd, usedFill: 0x5b21b6, usedEdge: 0xa78bfa, tagCls: 'xa-tag' },
      amber:   { backFill: 0x1f1708, backEdge: 0xf59e0b, hdrFill: 0xb45309, hdrEdge: 0xfde047, usedFill: 0x92400e, usedEdge: 0xfbbf24, tagCls: 'map-tag' }
    }[accent] || { backFill: 0x0a241b, backEdge: 0x10b981, hdrFill: 0x059669, hdrEdge: 0x34d399, usedFill: 0x047857, usedEdge: 0x6ee7b7, tagCls: '' };

    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const rows = Array.isArray(st.rows) ? st.rows.slice(0, 6) : [];
    const nRows = Math.max(1, rows.length);
    const pitch = Math.max(5.25, 21.8 / nRows);
    const backH = Math.max(17.5, nRows * pitch + 3.6);
    const back = makeEdgesBox(6.8, backH, 0.30, ACC.backFill, ACC.backEdge, 0.94, 0.42);
    back.position.set(0, -0.35, -0.48);
    g.add(back);

    const bracket = makeEdgesBox(6.0, 0.26, 0.30, ACC.hdrFill, ACC.hdrEdge, 0.96, 0.48);
    bracket.position.set(0, backH * 0.5 + 1.15, 0);
    g.add(bracket);
    const nidPfx = o.nodeIdPrefix || ('t7_arr_' + (st.id || 'tbl'));
    const idxHint = st.colHeader ? `\n(${String(st.colHeader).replace(/\n/g, ' ')})` : '';
    const hdrText = `${st.hdrLabel || '数组矩形容器 (Array)'}${idxHint}`;
    addLabelFn(bracket, hdrText, `t4-layer-tag ${ACC.tagCls}`, {
      title: st.metaTitle || st.hdrLabel || 'ArrayCuboidRack3D 模型',
      structId: st.structId || null,
      desc: st.desc || '背景填充矩形容器 + 每个数组元素对应一个凸出 3D 长方体，清晰展现元素新增/修改/释放与主表分离关系。',
      loc: st.loc || ''
    }, { nodeId: `${nidPfx}_hdr`, dy: -6, anchorCfg: { ax: 0, ay: 0.13, az: 0, attach: 'bottom' } });

    const topSlotY = ((nRows - 1) * pitch) * 0.5 - 0.35;
    const slots = [];
    const rowMeshes = {};
    let focusMesh = back;

    rows.forEach((rw, ri) => {
      const ry = topSlotY - ri * pitch;
      const rState = rw.state || 'used'; // 'used' | 'add' | 'mod' | 'del' | 'empty' | 'ellipsis'
      const isDimSlot = (rState === 'empty' || rState === 'ellipsis');
      let fill = ACC.usedFill, edge = ACC.usedEdge, op = 0.96, em = 0.36, lblCls = 'done-field';
      if (rState === 'add') {
        fill = 0x15803d; edge = 0x86efac; op = 0.99; em = 0.72; lblCls = 'active-field';
      } else if (rState === 'mod') {
        fill = 0xb45309; edge = 0xfde047; op = 0.99; em = 0.72; lblCls = 'active-field';
      } else if (rState === 'del') {
        fill = 0x4c0519; edge = 0xf43f5e; op = 0.94; em = 0.52; lblCls = 'del-field';
      } else if (isDimSlot) {
        fill = 0x0f172a; edge = 0x475569; op = 0.44; em = 0.14; lblCls = 'dim-field';
      }

      // Populated array elements render as full 3D cuboids protruding forward; empty indices stay recessed
      const cw = isDimSlot ? 4.2 : 4.85;
      const ch = isDimSlot ? 0.54 : 1.08;
      const cd = isDimSlot ? 0.22 : 1.18;
      const cz = isDimSlot ? -0.10 : 0.42;
      const cell = makeEdgesBox(cw, ch, cd, fill, edge, op, em);
      cell.position.set(0, ry, cz);
      g.add(cell);
      cell.userData.getWorld = (v) => { cell.updateMatrixWorld(true); return cell.getWorldPosition(v); };
      slots.push(cell);
      if (rw.key !== undefined) rowMeshes[rw.key] = cell;
      if (rState === 'add' || rState === 'mod' || rState === 'del') focusMesh = cell;

      const txt = rw.label || `${rw.idxLbl || `[${ri}]`} ${rw.val || ''}`;
      addLabelFn(cell, txt, `t4-cell t7-arr-cell ${lblCls}`, rw.meta || {
        title: rw.title || `${st.id || 'array'}${rw.idxLbl || `[${ri}]`}`,
        structId: rw.structId || st.structId || null,
        desc: rw.desc || st.desc || '数组元素 3D 长方体块',
        loc: rw.loc || st.loc || ''
      }, {
        nodeId: `${nidPfx}_r${ri}`, dy: 3, anchorCfg: { ax: 0, ay: -ch * 0.5, az: 0, attach: 'top' }
      });
    });

    return { group: g, focusMesh, slots, rowMeshes };
  }

  function buildMatureArrayCuboidRack3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : 5.7;
    const cy = o.cy !== undefined ? o.cy : -8.3;
    const sc = o.scale || 1.0;
    const st = o.state || {};
    const prefix = o.nodeIdPrefix || 't7_arr_';
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const rawEls = Array.isArray(st.elements) ? st.elements : (Array.isArray(st.labels) ? st.labels : []);
    const els = rawEls.slice(0, 6);
    const nCols = Math.max(1, Math.min(2, st.cols || (els.length <= 1 ? 1 : 2)));
    const nRows = Math.max(1, Math.ceil(els.length / nCols));
    const rectW = Math.max(9.2, nCols * 11.4 + 3.0);
    const rectH = Math.max(8.2, nRows * 5.8 + 2.8);

    const rectFill = new THREE.Mesh(
      new THREE.BoxGeometry(rectW, rectH, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x0c1930, roughness: 0.72, metalness: 0.12 })
    );
    rectFill.position.set(0, -0.35, -0.28);
    rectFill.add(new THREE.LineSegments(new THREE.EdgesGeometry(rectFill.geometry), new THREE.LineBasicMaterial({ color: 0x38bdf8 })));
    g.add(rectFill);

    const hdr = makeEdgesBox(rectW - 0.6, 0.26, 0.30, 0x0284c7, 0x7dd3fc, 0.97, 0.48);
    hdr.position.set(0, rectH * 0.5 + 2.35, 0.04);
    g.add(hdr);
    const arrHdrTxt = st.headerLabel || `${st.cType || 'void *'} ${st.arrayName || 'array'}[${st.bound || els.length}]`;
    addLabelFn(hdr, arrHdrTxt, 't4-layer-tag arr-tag', {
      title: `ArrayCuboidRack3D: ${arrHdrTxt.replace(/\n/g, ' ')}`,
      structId: st.structId || 'hantrodec_t',
      desc: st.desc || '以带填充底色的矩形代表数组连续空间，内部每个数组元素为向 +Z 轴凸起的 3D 立方体（BoxGeometry），标明下标、C 类型与实时值。',
      loc: st.loc || ''
    }, { nodeId: `${prefix}hdr`, dy: -6, anchorCfg: { ax: 0, ay: 0.13, az: 0.04, attach: 'bottom' } });

    const slots = [];
    let focusMesh = rectFill;
    const cellPitchX = Math.max(11.2, (rectW - 2.0) / nCols);
    const cellPitchY = Math.max(5.6, (rectH - 2.2) / nRows);
    const startX = -((nCols - 1) * cellPitchX) * 0.5;
    const startY = ((nRows - 1) * cellPitchY) * 0.5 - 0.35;

    els.forEach((item, i) => {
      const obj = (item && typeof item === 'object') ? item : { label: String(item || `[${i}]`) };
      const r = Math.floor(i / nCols);
      const c = i % nCols;
      const ex = startX + c * cellPitchX;
      const ey = startY - r * cellPitchY;
      const lit = (st.litIdx === i) || !!obj.lit;
      const populated = obj.populated !== false && !obj.empty;
      const fillC = lit ? 0xb45309 : (populated ? 0x0e7490 : 0x1e293b);
      const edgeC = lit ? 0xfde047 : (populated ? 0x67e8f9 : 0x475569);
      const cubW = Math.min(2.65, cellPitchX * 0.52);
      const cubH = 0.84;
      const cubD = lit ? 1.15 : (populated ? 0.92 : 0.44);
      const cub = makeEdgesBox(cubW, cubH, cubD, fillC, edgeC, populated || lit ? 0.98 : 0.55, lit ? 0.74 : 0.34);
      cub.position.set(ex, ey, lit ? 0.42 : (populated ? 0.30 : 0.08));
      g.add(cub);
      slots.push(cub);
      if (lit || i === 0) focusMesh = cub;
      const cTypePrefix = obj.type ? `${obj.type} ` : '';
      const lblTxt = obj.label || `[${i}] ${cTypePrefix}${obj.val || ''}`;
      const putBelow = r > 0;
      const posCls = putBelow ? 'below-anchor' : 'above-anchor';
      const dyOff = putBelow ? 4 : -4;
      addLabelFn(cub, lblTxt, `t7-arr-slot ${posCls} ` + (lit ? 'chain-lit' : (populated ? '' : 'dim-field')), {
        title: `${st.arrayName || 'array'}[${i}]${obj.type ? ' (' + obj.type + ')' : ''}`,
        structId: obj.structId || st.structId,
        desc: obj.desc || st.desc || '数组元素 3D 凸起立方体实体。',
        loc: obj.loc || st.loc || ''
      }, {
        nodeId: `${prefix}${i}`,
        yOffset: putBelow ? -0.46 : 0.46,
        dy: dyOff,
        anchorCfg: { ax: 0, ay: putBelow ? -0.42 : 0.42, az: cubD * 0.5, attach: putBelow ? 'top' : 'bottom' }
      });
    });
    return { group: g, focusMesh, slots, activeSlotMesh: focusMesh, chassisMesh: rectFill };
  }

  // =====================================================================
  // CODE SYMBOL RESOLVER, HOVER VALUE ENGINE & CALL-CHAIN PARAMS EXTRACTOR
  // Shared across Tab 7 (all 7 guides) and Tabs 1/3/4 code overlays!
  // =====================================================================
  const escHtml = s => String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function ensureCodeVarCss() {
    if (typeof document === 'undefined' || document.getElementById('prefab-codevar-css')) return;
    const st = document.createElement('style');
    st.id = 'prefab-codevar-css';
    st.textContent = `
      .t7-code-var {
        cursor: help;
        color: #93c5fd;
        border-bottom: 1px dotted rgba(56, 189, 248, 0.48);
        border-radius: 2px;
        transition: background 0.1s, color 0.1s, box-shadow 0.1s;
      }
      .t7-code-var.is-struct-var { color: #6ee7b7; border-bottom-color: rgba(16, 185, 129, 0.56); }
      .t7-code-var.is-func-var { color: #c4b5fd; border-bottom-color: rgba(192, 132, 252, 0.50); }
      .tl-cl.hl .t7-code-var {
        color: #fde047;
        background: rgba(251, 191, 36, 0.18);
        border-bottom: 1.5px dashed #fbbf24;
        padding: 0 2px;
      }
      .tl-cl.hl .t7-code-var.is-struct-var {
        color: #6ee7b7;
        background: rgba(16, 185, 129, 0.18);
        border-bottom: 1.5px solid #34d399;
      }
      .tl-cl.hl .t7-code-var.is-func-var {
        color: #e9d5ff;
        background: rgba(168, 85, 247, 0.18);
        border-bottom: 1.5px dotted #c084fc;
      }
      .t7-code-var:hover, .tl-cl.hl .t7-code-var:hover {
        background: rgba(56, 189, 248, 0.38) !important;
        color: #ffffff !important;
        border-bottom-color: #ffffff !important;
        box-shadow: 0 0 8px rgba(56, 189, 248, 0.48);
      }
      .t7-lp-col { min-width: 122px !important; }
      .t7-lp-sig-top { display: flex; align-items: center; justify-content: space-between; gap: 4px; margin-bottom: 2px; }
      .t7-lp-kind {
        display: inline-block; font-size: 7.4px; font-weight: 800; line-height: 1.15;
        padding: 0.5px 4px; border-radius: 3px; white-space: nowrap; flex-shrink: 0;
        font-family: ui-monospace, monospace;
      }
      .t7-lp-kind.is-struct { background: rgba(14, 116, 144, 0.35); border: 1px solid #38bdf8; color: #7dd3fc; }
      .t7-lp-kind.is-var { background: rgba(6, 95, 70, 0.40); border: 1px solid #10b981; color: #6ee7b7; }
      .t7-lp-kind.is-call { background: rgba(88, 28, 135, 0.45); border: 1px solid #c084fc; color: #e9d5ff; }
      .t7-lp-kind.is-vars-bag { background: rgba(120, 53, 15, 0.48); border: 1px solid #f59e0b; color: #fde68a; }
      .t7-lp-chainbar {
        display: flex; align-items: center; gap: 3px; flex-wrap: nowrap;
        overflow-x: auto; scrollbar-width: none; max-width: 44%;
      }
      .t7-lp-chainbar::-webkit-scrollbar { display: none; }
      .t7-lp-cnode {
        font-family: ui-monospace, monospace; font-size: 7.5px; font-weight: 700;
        padding: 0.5px 5px; border-radius: 999px; white-space: nowrap; cursor: pointer;
        border: 1px solid #334155; background: rgba(15, 23, 42, 0.90); color: #94a3b8;
        transition: all 0.12s;
      }
      .t7-lp-cnode:hover { border-color: #38bdf8; color: #e0f2fe; }
      .t7-lp-cnode.active { border-color: #fde047; background: rgba(120, 53, 15, 0.72); color: #fef08a; }
      .t7-lp-mems { max-height: 118px; overflow-y: auto; scrollbar-width: thin; }
      .t7-lp-mems::-webkit-scrollbar { width: 4px; }
      .t7-lp-mems::-webkit-scrollbar-thumb { background: #334155; border-radius: 3px; }
      #tooltip { max-width: min(520px, calc(100vw - 32px)); }
      .tt-mem-row { grid-template-columns: 88px minmax(112px, 148px) 1fr !important; }
      .tt-m-type { white-space: normal !important; overflow: visible !important; text-overflow: unset !important; word-break: break-word !important; }
      .sidebar.right .kv-row { align-items: flex-start !important; gap: 6px !important; }
      .sidebar.right .kv-k { white-space: normal !important; max-width: 44%; word-break: break-word !important; overflow-wrap: anywhere !important; text-align: left !important; }
      .sidebar.right .kv-v { min-width: 0 !important; flex: 1 1 0% !important; text-align: right !important; word-break: break-word !important; overflow-wrap: anywhere !important; }
    `;
    document.head.appendChild(st);
  }

  const CODE_KEYWORDS = new Set([
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue',
    'return', 'goto', 'struct', 'union', 'enum', 'typedef', 'static', 'const', 'volatile',
    'extern', 'inline', 'void', 'int', 'unsigned', 'signed', 'char', 'short', 'long',
    'float', 'double', 'bool', 'size_t', 'ssize_t', 'u8', 'u16', 'u32', 'u64', 's8', 's16',
    's32', 's64', '__u32', '__u64', '__s32', '__s64', 'uint8_t', 'uint16_t', 'uint32_t',
    'uint64_t', 'int32_t', 'int64_t', 'dev_t', 'umode_t', 'phys_addr_t', 'pgoff_t',
    'pid_t', 'gfp_t', 'lofft', 'loff_t', 'sizeof', 'typeof', 'auto', 'class', 'public',
    'private', 'protected', 'namespace', 'using', 'template', 'typename', 'virtual',
    'override', 'final', 'nullptr', 'true', 'false', 'self', 'def', 'import', 'from',
    'as', 'pass', 'raise', 'try', 'except', 'with', 'lambda', 'yield', 'async', 'await',
    'None', 'True', 'False', '__user', '__rcu', '__iomem', '__maybe_unused', 'EXPORT_SYMBOL_GPL',
    'EXPORT_SYMBOL_NS_GPL', 'subsys_initcall', 'module_init', 'module_exit', 'DEFINE_MUTEX',
    'LIST_HEAD', 'DEFINE_XARRAY', 'DEFINE_XARRAY_ALLOC', 'pr_err', 'pr_info', 'pr_warn', 'dev_err'
  ]);

  const STD_CONST_DEFS = {
    NULL: { type: 'void *', val: '0 / 空指针 ((void *)0)', kind: 'macro' },
    GFP_KERNEL: { type: 'gfp_t', val: '___GFP_RECLAIM | __GFP_IO | __GFP_FS (进程上下文可睡眠分配)', kind: 'macro' },
    GFP_ATOMIC: { type: 'gfp_t', val: '__GFP_HIGH | __GFP_ATOMIC (中断/原子上下文不可睡眠)', kind: 'macro' },
    GFP_NOWAIT: { type: 'gfp_t', val: '0 (不等待内存回收)', kind: 'macro' },
    __GFP_ZERO: { type: 'gfp_t', val: '0x100 (分配后物理页清零)', kind: 'macro' },
    O_RDONLY: { type: 'int', val: '00 (只读打开)', kind: 'macro' },
    O_WRONLY: { type: 'int', val: '01 (只写打开)', kind: 'macro' },
    O_RDWR: { type: 'int', val: '02 (可读可写)', kind: 'macro' },
    O_CLOEXEC: { type: 'int', val: '02000000 (execve 时自动关闭 fd)', kind: 'macro' },
    O_ACCMODE: { type: 'int', val: '00000003 (O_RDONLY|O_WRONLY|O_RDWR 掩码)', kind: 'macro' },
    O_NONBLOCK: { type: 'int', val: '04000 (非阻塞 I/O)', kind: 'macro' },
    S_IFCHR: { type: 'umode_t', val: '0020000 (字符设备文件类型位)', kind: 'macro' },
    PAGE_SIZE: { type: 'unsigned long', val: '4096 (0x1000, 1UL << PAGE_SHIFT)', kind: 'macro' },
    PAGE_SHIFT: { type: 'int', val: '12 (4 KB 页偏移位宽)', kind: 'macro' },
    THIS_MODULE: { type: 'struct module *', val: '(&__this_module, 当前内核模块句柄)', kind: 'macro' },
    EINVAL: { type: 'int', val: '22 (-EINVAL: 非法参数)', kind: 'macro' },
    ENOMEM: { type: 'int', val: '12 (-ENOMEM: 内存不足)', kind: 'macro' },
    ENODEV: { type: 'int', val: '19 (-ENODEV: 设备不存在)', kind: 'macro' },
    ENOTTY: { type: 'int', val: '25 (-ENOTTY: 不支持的 ioctl 命令)', kind: 'macro' },
    EFAULT: { type: 'int', val: '14 (-EFAULT: 用户态/内核态拷贝地址错误)', kind: 'macro' },
    EBUSY: { type: 'int', val: '16 (-EBUSY: 资源或设备号被占用)', kind: 'macro' },
    EEXIST: { type: 'int', val: '17 (-EEXIST: 目标已存在)', kind: 'macro' },
    EPERM: { type: 'int', val: '1 (-EPERM: 权限不足)', kind: 'macro' },
    IOC_IN: { type: 'unsigned int', val: '0x4000_0000 (用户态写入内核方向位)', kind: 'macro' },
    IOC_OUT: { type: 'unsigned int', val: '0x8000_0000 (内核态写回用户方向位)', kind: 'macro' },
    INT_MAX: { type: 'int', val: '2147483647 (0x7fff_ffff)', kind: 'macro' },
    DMA_BIDIRECTIONAL: { type: 'enum dma_data_direction', val: '0 (双向 DMA 同步)', kind: 'enum' },
    DMA_TO_DEVICE: { type: 'enum dma_data_direction', val: '1 (CPU → 设备/NPU)', kind: 'enum' },
    DMA_FROM_DEVICE: { type: 'enum dma_data_direction', val: '2 (设备/NPU → CPU)', kind: 'enum' }
  };

  const KERNEL_API_DEFS = {
    alloc_chrdev_region: {
      sig: 'int alloc_chrdev_region(dev_t *dev, unsigned baseminor, unsigned count, const char *name)',
      loc: 'fs/char_dev.c:236',
      note: '向 chrdevs[major%255] 动态申请一段主次设备号区间并将首个 dev_t 写回 *dev（不写 cdev_map、不建 /dev）',
      params: [
        { name: 'dev', type: 'dev_t *', out: true },
        { name: 'baseminor', type: 'unsigned' },
        { name: 'count', type: 'unsigned' },
        { name: 'name', type: 'const char *' }
      ]
    },
    unregister_chrdev_region: {
      sig: 'void unregister_chrdev_region(dev_t from, unsigned count)',
      loc: 'fs/char_dev.c:311',
      note: '归还 chrdevs[major%255] 已占用的主次设备号区间',
      params: [{ name: 'from', type: 'dev_t' }, { name: 'count', type: 'unsigned' }]
    },
    class_create: {
      sig: 'struct class *class_create(const char *name)',
      loc: 'drivers/base/class.c',
      note: '创建 /sys/class/<name>/ 空类目录及 class->p subsys_private 骨架',
      params: [{ name: 'name', type: 'const char *' }]
    },
    xa_alloc: {
      sig: 'int xa_alloc(struct xarray *xa, u32 *id, void *entry, struct xa_limit limit, gfp_t gfp)',
      loc: 'lib/xarray.c',
      note: '在 limit 区间内寻找空闲索引写入 *id，并将 XArray 槽位 slots[*id] 存为 (void *)entry',
      params: [
        { name: 'xa', type: 'struct xarray *', structId: 'xarray' },
        { name: 'id', type: 'u32 *', out: true },
        { name: 'entry', type: 'void *' },
        { name: 'limit', type: 'struct xa_limit' },
        { name: 'gfp', type: 'gfp_t' }
      ]
    },
    xa_load: {
      sig: 'void *xa_load(struct xarray *xa, unsigned long index)',
      loc: 'lib/xarray.c',
      note: 'RCU 无锁按整数键 O(1) 读取 xa_node.slots[] 中保存的 (void *) 业务对象指针',
      params: [
        { name: 'xa', type: 'struct xarray *', structId: 'xarray' },
        { name: 'index', type: 'unsigned long' }
      ]
    },
    xa_store: {
      sig: 'void *xa_store(struct xarray *xa, unsigned long index, void *entry, gfp_t gfp)',
      loc: 'lib/xarray.c',
      note: '将 XArray 的 slots[index] 写入/覆盖为 (void *)entry',
      params: [
        { name: 'xa', type: 'struct xarray *', structId: 'xarray' },
        { name: 'index', type: 'unsigned long' },
        { name: 'entry', type: 'void *' },
        { name: 'gfp', type: 'gfp_t' }
      ]
    },
    xa_erase: {
      sig: 'void *xa_erase(struct xarray *xa, unsigned long index)',
      loc: 'lib/xarray.c',
      note: '从 XArray 清空 slots[index] 槽位（置 NULL）',
      params: [
        { name: 'xa', type: 'struct xarray *', structId: 'xarray' },
        { name: 'index', type: 'unsigned long' }
      ]
    },
    cdev_init: {
      sig: 'void cdev_init(struct cdev *cdev, const struct file_operations *fops)',
      loc: 'fs/char_dev.c',
      note: '初始化 struct cdev 并将 cdev->ops 绑定为驱动共享 file_operations 表',
      params: [
        { name: 'cdev', type: 'struct cdev *', structId: 'cdev' },
        { name: 'fops', type: 'const struct file_operations *', structId: 'file_operations' }
      ]
    },
    cdev_add: {
      sig: 'int cdev_add(struct cdev *p, dev_t dev, unsigned count)',
      loc: 'fs/char_dev.c:479',
      note: '调用 kobj_map() 分配 struct probe 插入 cdev_map->probes[MAJOR(dev)%255]，同时回填 chrdevs[].cdev',
      params: [
        { name: 'p', type: 'struct cdev *', structId: 'cdev' },
        { name: 'dev', type: 'dev_t' },
        { name: 'count', type: 'unsigned' }
      ]
    },
    cdev_del: {
      sig: 'void cdev_del(struct cdev *p)',
      loc: 'fs/char_dev.c',
      note: '从 cdev_map->probes[MAJOR(dev)%255] 摘除 struct probe 并释放 cdev kobject',
      params: [{ name: 'p', type: 'struct cdev *', structId: 'cdev' }]
    },
    device_create: {
      sig: 'struct device *device_create(const struct class *cls, struct device *parent, dev_t devt, void *drvdata, const char *fmt, ...)',
      loc: 'drivers/base/core.c:4340',
      note: '创建 /sys/class/<cls>/<name> 与 sysfs dev 属性，并经 class->devnode 回调在 devtmpfs 建 /dev 节点',
      params: [
        { name: 'class', type: 'const struct class *', structId: 'class' },
        { name: 'parent', type: 'struct device *' },
        { name: 'devt', type: 'dev_t' },
        { name: 'drvdata', type: 'void *' },
        { name: 'fmt', type: 'const char *' }
      ]
    },
    device_destroy: {
      sig: 'void device_destroy(const struct class *cls, dev_t devt)',
      loc: 'drivers/base/core.c',
      note: '注销 /sys 与 /dev 下对应 devt 的字符设备节点',
      params: [{ name: 'class', type: 'const struct class *', structId: 'class' }, { name: 'devt', type: 'dev_t' }]
    },
    list_add: {
      sig: 'void list_add(struct list_head *new, struct list_head *head)',
      loc: 'include/linux/list.h',
      note: '双向循环链表头插：把 new 插入 head 之后的首元位置',
      params: [{ name: 'new', type: 'struct list_head *' }, { name: 'head', type: 'struct list_head *' }]
    },
    list_del: {
      sig: 'void list_del(struct list_head *entry)',
      loc: 'include/linux/list.h',
      note: '将节点 entry 从所在双向循环链表摘除',
      params: [{ name: 'entry', type: 'struct list_head *' }]
    },
    dma_buf_fd: {
      sig: 'int dma_buf_fd(struct dma_buf *dmabuf, int flags)',
      loc: 'drivers/dma-buf/dma-buf.c',
      note: '从当前进程 fdtable 申请空闲 fd 并把 anon_inode:dmabuf file* 绑定安装上去',
      params: [{ name: 'dmabuf', type: 'struct dma_buf *', structId: 'dma_buf' }, { name: 'flags', type: 'int' }]
    },
    dma_buf_put: {
      sig: 'void dma_buf_put(struct dma_buf *dmabuf)',
      loc: 'drivers/dma-buf/dma-buf.c',
      note: '调用 fput(dmabuf->file) 递减匿名 file 引用，归零后触发 dma_buf_release',
      params: [{ name: 'dmabuf', type: 'struct dma_buf *', structId: 'dma_buf' }]
    },
    dma_buf_export: {
      sig: 'struct dma_buf *dma_buf_export(const struct dma_buf_export_info *exp_info)',
      loc: 'drivers/dma-buf/dma-buf.c',
      note: '创建 struct dma_buf、绑定 anon_inode:dmabuf 伪文件 &dma_buf_fops 并挂入 db_list',
      params: [{ name: 'exp_info', type: 'const struct dma_buf_export_info *', structId: 'dma_buf_export_info' }]
    },
    kref_init: {
      sig: 'void kref_init(struct kref *kref)',
      loc: 'include/linux/kref.h',
      note: '原子初始化引用计数 refs = 1',
      params: [{ name: 'kref', type: 'struct kref *', structId: 'kref' }]
    },
    kref_get: {
      sig: 'void kref_get(struct kref *kref)',
      loc: 'include/linux/kref.h',
      note: '引用计数 +1（防止对象在使用期间被提前 release）',
      params: [{ name: 'kref', type: 'struct kref *', structId: 'kref' }]
    },
    kref_put: {
      sig: 'int kref_put(struct kref *kref, void (*release)(struct kref *))',
      loc: 'include/linux/kref.h',
      note: '引用计数 -1，若归零则立即同步调用 release 回调函数',
      params: [{ name: 'kref', type: 'struct kref *', structId: 'kref' }, { name: 'release', type: 'void (*)(struct kref *)' }]
    },
    kzalloc: {
      sig: 'void *kzalloc(size_t size, gfp_t flags)',
      loc: 'include/linux/slab.h',
      note: '从内核 slab 分配并清零一块对象内存',
      params: [{ name: 'size', type: 'size_t' }, { name: 'flags', type: 'gfp_t' }]
    },
    copy_from_user: {
      sig: 'unsigned long copy_from_user(void *to, const void __user *from, unsigned long n)',
      loc: 'include/linux/uaccess.h',
      note: '安全地将用户态结构体参数拷贝至内核栈/堆缓冲区',
      params: [{ name: 'to', type: 'void *' }, { name: 'from', type: 'const void __user *' }, { name: 'n', type: 'unsigned long' }]
    },
    copy_to_user: {
      sig: 'unsigned long copy_to_user(void __user *to, const void *from, unsigned long n)',
      loc: 'include/linux/uaccess.h',
      note: '将分配到的新 fd 等结果写回用户空间结构体',
      params: [{ name: 'to', type: 'void __user *' }, { name: 'from', type: 'const void *' }, { name: 'n', type: 'unsigned long' }]
    },
    kasprintf: {
      sig: 'char *kasprintf(gfp_t gfp, const char *fmt, ...)',
      loc: 'mm/util.c',
      note: '格式化并在内核堆动态分配字符串（如 "dma_heap/<name>"）',
      params: [{ name: 'gfp', type: 'gfp_t' }, { name: 'fmt', type: 'const char *' }]
    },
    gen_pool_alloc: {
      sig: 'unsigned long gen_pool_alloc(struct gen_pool *pool, size_t size)',
      loc: 'lib/genalloc.c',
      note: '扫描 chunk->bits 位图按 order 划拨一段连续物理地址（失败返回 0）',
      params: [{ name: 'pool', type: 'struct gen_pool *', structId: 'gen_pool' }, { name: 'size', type: 'size_t' }]
    },
    gen_pool_free: {
      sig: 'void gen_pool_free(struct gen_pool *pool, unsigned long addr, size_t size)',
      loc: 'lib/genalloc.c',
      note: '清零对应物理区间的 chunk->bits[] 位图位并归还至池',
      params: [{ name: 'pool', type: 'struct gen_pool *', structId: 'gen_pool' }, { name: 'addr', type: 'unsigned long' }, { name: 'size', type: 'size_t' }]
    },
    cma_alloc: {
      sig: 'struct page *cma_alloc(struct cma *cma, unsigned long count, unsigned int align, bool no_warn)',
      loc: 'mm/cma.c',
      note: '从 CMA 连续预留区位图中按对齐要求分配 count 个连续物理页框',
      params: [{ name: 'cma', type: 'struct cma *' }, { name: 'count', type: 'unsigned long' }, { name: 'align', type: 'unsigned int' }, { name: 'no_warn', type: 'bool' }]
    },
    cma_release: {
      sig: 'bool cma_release(struct cma *cma, const struct page *pages, unsigned long count)',
      loc: 'mm/cma.c',
      note: '把 cma_alloc 借出的连续页释放归还给 CMA 位图/伙伴系统',
      params: [{ name: 'cma', type: 'struct cma *' }, { name: 'pages', type: 'const struct page *' }, { name: 'count', type: 'unsigned long' }]
    },
    nonseekable_open: {
      sig: 'int nonseekable_open(struct inode *inode, struct file *filp)',
      loc: 'fs/open.c',
      note: '清除 FMODE_LSEEK/PREAD/PWRITE，声明该字符设备不支持 lseek 定位',
      params: [{ name: 'inode', type: 'struct inode *', structId: 'inode' }, { name: 'filp', type: 'struct file *', structId: 'file' }]
    },
    get_device: {
      sig: 'struct device *get_device(struct device *dev)',
      loc: 'drivers/base/core.c',
      note: '增加 struct device kobject 引用计数防止提前销毁',
      params: [{ name: 'dev', type: 'struct device *', structId: 'device' }]
    },
    put_device: {
      sig: 'void put_device(struct device *dev)',
      loc: 'drivers/base/core.c',
      note: '递减 struct device kobject 引用计数',
      params: [{ name: 'dev', type: 'struct device *', structId: 'device' }]
    },
    mutex_lock: {
      sig: 'void mutex_lock(struct mutex *lock)',
      loc: 'kernel/locking/mutex.c',
      note: '获取互斥锁，防止并发修改全局链表/设备状态',
      params: [{ name: 'lock', type: 'struct mutex *' }]
    },
    mutex_unlock: {
      sig: 'void mutex_unlock(struct mutex *lock)',
      loc: 'kernel/locking/mutex.c',
      note: '释放互斥锁并唤醒等待队列',
      params: [{ name: 'lock', type: 'struct mutex *' }]
    }
  };

  function stripCodeCommentsRaw(s) {
    return String(s || '')
      .replace(/\/\*[\s\S]*?\*\//g, ' ')
      .replace(/\/\/[^\n]*/g, ' ');
  }

  function splitTopLevelArgs(argStr) {
    const out = [];
    let cur = '', depthP = 0, depthB = 0, depthC = 0, inStr = null, esc = false;
    for (let i = 0; i < argStr.length; i++) {
      const ch = argStr[i];
      if (inStr) {
        cur += ch;
        if (esc) { esc = false; continue; }
        if (ch === '\\') { esc = true; continue; }
        if (ch === inStr) inStr = null;
        continue;
      }
      if (ch === '"' || ch === "'") { inStr = ch; cur += ch; continue; }
      if (ch === '(') depthP++;
      else if (ch === ')') depthP = Math.max(0, depthP - 1);
      else if (ch === '[') depthB++;
      else if (ch === ']') depthB = Math.max(0, depthB - 1);
      else if (ch === '{') depthC++;
      else if (ch === '}') depthC = Math.max(0, depthC - 1);
      if (ch === ',' && depthP === 0 && depthB === 0 && depthC === 0) {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  function joinCodeStatements(displayLines, hlSet) {
    const stmts = [];
    let curText = '', startLn = 0, endLn = 0, hasHl = false, parenBal = 0;
    for (let i = 0; i < (displayLines || []).length; i++) {
      const row = displayLines[i];
      const ln = Array.isArray(row) ? row[0] : (i + 1);
      const rawCode = Array.isArray(row) ? String(row[1] || '') : String(row || '');
      const clean = stripCodeCommentsRaw(rawCode).trim();
      if (!clean) continue;
      if (!startLn) startLn = ln;
      endLn = ln;
      curText += (curText ? ' ' : '') + clean;
      if (hlSet && hlSet.has(ln)) hasHl = true;
      for (let k = 0; k < clean.length; k++) {
        if (clean[k] === '(') parenBal++;
        else if (clean[k] === ')') parenBal = Math.max(0, parenBal - 1);
      }
      if ((/[;{}:]$/.test(clean) && parenBal === 0) || /^#/.test(clean)) {
        stmts.push({ startLn, endLn, text: curText.trim(), hasHl });
        curText = ''; startLn = 0; endLn = 0; hasHl = false; parenBal = 0;
      }
    }
    if (curText.trim()) stmts.push({ startLn, endLn, text: curText.trim(), hasHl });
    return stmts;
  }

  function resolveStructMembersArray(structId, structDb, overrides) {
    if (!structId || !structDb || !structDb[structId] || !Array.isArray(structDb[structId].fields)) return [];
    const ov = overrides || {};
    return structDb[structId].fields.map(f => [
      f.name, f.type, ov[f.name] !== undefined ? String(ov[f.name]) : String(f.val || '')
    ]);
  }

  function extractCallExprOnLine(text) {
    const clean = stripCodeCommentsRaw(text);
    const out = [];
    const re = /\b([A-Za-z_][A-Za-z0-9_]*)\s*\(/g;
    let m;
    while ((m = re.exec(clean)) !== null) {
      const fn = m[1];
      if (CODE_KEYWORDS.has(fn) || /^(?:XA_LIMIT|MKDEV|MAJOR|MINOR|ERR_PTR|PTR_ERR|ERR_CAST|IS_ERR|ARRAY_SIZE|PAGE_ALIGN|_IOC_NR|_IOC_SIZE|max|min|sizeof|container_of|array_index_nospec|IS_ERR_OR_NULL|strcmp|strncmp|likely|unlikely)$/.test(fn)) {
        continue;
      }
      let idx = m.index + m[0].length;
      let depth = 1, inStr = null, esc = false;
      while (idx < clean.length && depth > 0) {
        const ch = clean[idx++];
        if (inStr) {
          if (esc) esc = false;
          else if (ch === '\\') esc = true;
          else if (ch === inStr) inStr = null;
          continue;
        }
        if (ch === '"' || ch === "'") inStr = ch;
        else if (ch === '(') depth++;
        else if (ch === ')') depth--;
      }
      const argSlice = clean.slice(m.index + m[0].length, depth === 0 ? idx - 1 : idx);
      // Skip function declaration header lines (`static int dma_heap_init(void)`)
      const before = clean.slice(0, m.index).trim();
      if (/^(?:static|inline|extern|__maybe_unused|virtual)?[\w\s\*]+$/.test(before) && !before.includes('=') && !before.includes('return') && clean.slice(idx).trim() === '') {
        continue;
      }
      out.push({ fn, args: splitTopLevelArgs(argSlice), rawArgs: argSlice.trim(), pos: m.index });
    }
    return out;
  }

  function buildCodeSymbolTable(ctx) {
    const symMap = new Map();
    const srcRec = (ctx && ctx.srcRec) || null;
    const beat = (ctx && ctx.beat) || null;
    const chain = (ctx && ctx.chain) || null;
    const liveParams = Array.isArray(ctx && ctx.liveParams) ? ctx.liveParams : [];
    const funcsMap = (ctx && ctx.funcsMap) || (typeof window !== 'undefined' && window.TAB7_FUNC_SOURCES) || {};
    const structDb = (ctx && ctx.structDb) || (typeof window !== 'undefined' && window.PROJECT_STRUCT_DB) || {};
    const symbolValues = (ctx && ctx.symbolValues) || (typeof window !== 'undefined' && window.TAB7_SYMBOL_VALUES) || {};
    const displayLines = (ctx && ctx.lines) || (srcRec && srcRec.lines) || [];
    const hlArr = Array.isArray(ctx && ctx.hl) ? ctx.hl : ((beat && Array.isArray(beat.hl)) ? beat.hl : []);
    const hlSet = new Set(hlArr);
    const maxHlLn = hlArr.length ? Math.max(...hlArr) : 9999999;
    const filePath = (ctx && ctx.file) || (srcRec && srcRec.file) || '';
    const fnByName = {};
    Object.values(funcsMap).forEach(r => { if (r && r.fn) fnByName[r.fn] = r; });

    function putSym(sym, patch) {
      if (!sym) return;
      const cur = symMap.get(sym) || { sym };
      const merged = Object.assign({}, cur, patch);
      if (cur.structId && !patch.structId) merged.structId = cur.structId;
      if (cur.members && (!patch.members || !patch.members.length)) merged.members = cur.members;
      if (cur.loc && !patch.loc) merged.loc = cur.loc;
      symMap.set(sym, merged);
    }

    // Tier 0: Built-in Linux / C standard constants
    Object.entries(STD_CONST_DEFS).forEach(([k, info]) => {
      putSym(k, Object.assign({ sym: k, scope: '标准常量' }, info));
    });

    // Tier 1: Extracted file/header macros & static globals (window.TAB7_SYMBOL_VALUES)
    const globDict = symbolValues._global || {};
    Object.entries(globDict).forEach(([k, v]) => {
      putSym(k, Object.assign({ sym: k, scope: '头文件定义' }, v));
    });
    if (filePath) {
      const fDict = symbolValues[filePath] || Object.entries(symbolValues).find(([p]) => p !== '_global' && filePath.endsWith(p.split('/').pop()))?.[1];
      if (fDict) {
        Object.entries(fDict).forEach(([k, v]) => {
          putSym(k, Object.assign({ sym: k, scope: '当前文件全局/宏' }, v));
        });
      }
    }

    // Tier 2: Chain / Struct Runtime Context (`beat.modelState.structs` + `STRUCT_DB` + runtime states)
    const ms = (beat && beat.modelState) || {};
    const structAliasMap = {
      dma_heap: ['heap', 'h', 'dma_heap'],
      dma_heap_export_info: ['exp_info'],
      dma_heap_allocation_data: ['heap_allocation', 'kdata', 'alloc_data'],
      dma_buf: ['dmabuf', 'buf', 'parent'],
      dma_buf_export_info: ['exp_info'],
      char_device_struct: ['cd', 'chrdevs'],
      cdev: ['cdev', 'heap_cdev', 'heap->heap_cdev'],
      probe: ['probe', 'probes'],
      class: ['dma_heap_class', 'cls'],
      device: ['dev', 'heap_dev', 'heap->heap_dev'],
      file: ['file', 'filp'],
      inode: ['inode'],
      file_operations: ['fops', 'dma_heap_fops', 'dma_buf_fops', 'def_chr_fops'],
      xarray: ['dma_heap_minors', 'carveout_phys_map', 'xa'],
      kref: ['ref', 'refcount', 'heap->refcount'],
      carveout_heap_priv: ['heap_priv', 'priv'],
      carveout_heap_backing: ['backing'],
      carveout_heap_view: ['view'],
      cma_heap: ['cma_heap'],
      cma_heap_buffer: ['buffer'],
      system_heap: ['sys_heap'],
      system_heap_buffer: ['buffer'],
      gen_pool: ['pool'],
      sg_table: ['table', 'sgt', 'sg_table']
    };

    const beatStructs = Array.isArray(ms.structs) ? ms.structs : [];
    beatStructs.forEach(bs => {
      if (!bs || !bs.structId || !structDb[bs.structId]) return;
      const ov = bs.overrides || {};
      const mems = resolveStructMembersArray(bs.structId, structDb, ov);
      const valPreview = Object.keys(ov).length
        ? '{ ' + Object.entries(ov).slice(0, 4).map(([k, v]) => `.${k}=${v}`).join(', ') + ' }'
        : `struct ${bs.structId} (含 ${mems.length} 成员)`;
      const aliases = structAliasMap[bs.structId] || [bs.structId];
      putSym(bs.structId, {
        type: `struct ${bs.structId}`,
        val: valPreview,
        kind: 'struct',
        scope: '本拍激活结构体',
        structId: bs.structId,
        members: mems,
        loc: structDb[bs.structId].loc || ''
      });
      aliases.forEach(a => {
        if (!symMap.has(a) || a.includes('->')) {
          putSym(a, {
            type: `struct ${bs.structId} *`,
            val: valPreview,
            kind: 'struct',
            scope: '运行期实例',
            structId: bs.structId,
            members: mems
          });
        } else {
          putSym(a, { structId: bs.structId, members: mems });
        }
        mems.forEach(([mf, mt, mv]) => {
          if (mv) {
            putSym(`${a}->${mf}`, { type: mt, val: mv, kind: 'field', scope: `${a} (${bs.structId})` });
            putSym(`${a}.${mf}`, { type: mt, val: mv, kind: 'field', scope: `${a} (${bs.structId})` });
          }
        });
      });
    });

    // Helper for evaluating simple C constants/expressions using already resolved symbols
    function evalExpr(rawExpr, depth) {
      if (depth > 4) return String(rawExpr || '').trim();
      const e = String(rawExpr || '').trim();
      if (!e) return '';
      if (/^"(?:\\.|[^"])*"$/.test(e) || /^'(?:\\.|[^'])*'$/.test(e)) return e;
      if (/^-?(?:0x[0-9a-fA-F_]+|\d+(?:ULL|UL|LL|U|L)?)$/.test(e)) return e;
      if (symMap.has(e)) {
        const hit = symMap.get(e);
        if (hit && hit.val && !String(hit.val).startsWith('(静态全局')) return hit.val;
      }
      // Match simple arithmetic `IDENT - NUM` or `IDENT + NUM`
      const mArith = e.match(/^([A-Za-z_]\w*)\s*([+-])\s*(\d+)$/);
      if (mArith && symMap.has(mArith[1])) {
        const baseNum = parseInt(String(symMap.get(mArith[1]).val || '').replace(/[^\d-]/g, ''), 10);
        if (!isNaN(baseNum)) {
          const res = mArith[2] === '-' ? (baseNum - parseInt(mArith[3], 10)) : (baseNum + parseInt(mArith[3], 10));
          return `${res} (${e})`;
        }
      }
      // Match &var
      if (e.startsWith('&') && /^[A-Za-z_]\w*(?:->[A-Za-z_]\w*)*$/.test(e.slice(1).trim())) {
        const inner = e.slice(1).trim();
        const hit = symMap.get(inner);
        if (hit && hit.val && !String(hit.val).includes('运行期')) return `&${inner} → ${hit.val}`;
        return e;
      }
      // Known macros
      const mXaLim = e.match(/^XA_LIMIT\s*\(([^,]+),([^)]+)\)$/);
      if (mXaLim) return `range [${evalExpr(mXaLim[1], depth + 1)} .. ${evalExpr(mXaLim[2], depth + 1)}]`;
      const mMkdev = e.match(/^MKDEV\s*\(([^,]+),([^)]+)\)$/);
      if (mMkdev) {
        const maj = /dma_heap_devt/.test(mMkdev[1]) ? '250' : evalExpr(mMkdev[1], depth + 1);
        const mn = evalExpr(mMkdev[2], depth + 1).split(/\s+/)[0];
        return `MKDEV(${maj}, ${mn}) → ${maj}:${mn}`;
      }
      const mPageAlign = e.match(/^PAGE_ALIGN\s*\(([^)]+)\)$/);
      if (mPageAlign) {
        const innerVal = evalExpr(mPageAlign[1], depth + 1);
        return `4KB页对齐(${innerVal})`;
      }
      // Member chain like `exp_info->name`
      const mMem = e.match(/^([A-Za-z_]\w*)(->|\.)([A-Za-z_]\w*)$/);
      if (mMem) {
        const full = `${mMem[1]}${mMem[2]}${mMem[3]}`;
        if (symMap.has(full)) return symMap.get(full).val;
        const baseRec = symMap.get(mMem[1]);
        if (baseRec && Array.isArray(baseRec.members)) {
          const fnd = baseRec.members.find(m => m[0] === mMem[3]);
          if (fnd && fnd[2]) return fnd[2];
        }
      }
      return e;
    }

    // Tier 3: Function signature params + callers' rich liveParams + chain nodes
    const allChainNodes = Array.isArray(chain && chain.nodes) ? chain.nodes : [];
    const mergeParamList = (pList, scopeLabel) => {
      (pList || []).forEach(p => {
        if (!p || !p.name || p.name === '(void)') return;
        const mems = (Array.isArray(p.members) && p.members.length)
          ? p.members
          : resolveStructMembersArray(p.structId, structDb, null);
        putSym(p.name, {
          type: p.type || 'param',
          val: p.val || (p.structId ? `&${p.name} (struct ${p.structId})` : ''),
          kind: p.structId ? 'struct_param' : 'param',
          scope: scopeLabel || '当前函数入参',
          note: p.note || '',
          structId: p.structId || null,
          members: mems,
          loc: srcRec ? `${srcRec.file}:${srcRec.line}` : ''
        });
        mems.forEach(([mf, mt, mv]) => {
          putSym(`${p.name}->${mf}`, { type: mt, val: mv || '(待赋值)', kind: 'field', scope: `${p.name} 成员`, structId: p.structId || null });
          putSym(`${p.name}.${mf}`, { type: mt, val: mv || '(待赋值)', kind: 'field', scope: `${p.name} 成员`, structId: p.structId || null });
        });
      });
    };
    mergeParamList(liveParams, '当前函数入参');
    // Apply beat struct overrides back onto matching liveParams (e.g. `heap->heap_devt`)
    beatStructs.forEach(bs => {
      if (!bs || !bs.structId) return;
      const ov = bs.overrides || {};
      Object.entries(ov).forEach(([fnm, fval]) => {
        liveParams.forEach(lp => {
          if (lp.structId === bs.structId) {
            putSym(`${lp.name}->${fnm}`, { val: String(fval), scope: `${lp.name} 运行值` });
          }
        });
      });
    });

    // Inject beat runtime contextual values (devt / minor / xarray / genpool / shell) BEFORE dataflow so rhs uses them!
    if (ms.chrdevs && Array.isArray(ms.chrdevs.rows)) {
      const hitRow = ms.chrdevs.rows.find(r => r && (r.state === 'add' || (r.key && r.key === 'm250')));
      if (hitRow && filePath.includes('dma-heap')) {
        putSym('dma_heap_devt', {
          type: 'static dev_t',
          val: 'MKDEV(250, 0) (主号=250, baseminor=0..127 · L482写回)',
          kind: 'global',
          scope: '文件全局静态变量 (运行值)',
          loc: 'drivers/dma-buf/dma-heap.c:54'
        });
      }
    }
    if (ms.xarray && typeof ms.xarray.litIdx === 'number' && ms.xarray.litIdx >= 0) {
      const idx = ms.xarray.litIdx;
      const slotNames = ['carveout-heap', 'carveout-heap-cacheable', 'system', 'linux,cma'];
      putSym('minor', {
        type: 'unsigned int',
        val: `${idx} (由 xa_alloc 分配出的次设备号 · "${slotNames[idx] || ('slot' + idx)}")`,
        kind: 'local',
        scope: '本拍运行局部变量',
        loc: srcRec ? `${srcRec.file}:386` : ''
      });
      putSym('dma_heap_minors', {
        type: 'static struct xarray',
        val: `xa_head → xa_node.slots[${idx}] = &carveout_heap (void * → struct dma_heap *)`,
        kind: 'struct',
        scope: '全局 XArray 结构体 (运行态)',
        structId: 'xarray',
        members: resolveStructMembersArray('xarray', structDb, { xa_head: `&xa_node (node->slots[${idx}] = &carveout_heap)` })
      });
    } else if (ms.vfs && ms.vfs.minor && /250:(\d+)/.test(String(ms.vfs.minor))) {
      const mMatch = String(ms.vfs.minor).match(/250:(\d+)/);
      if (mMatch) putSym('minor', { type: 'unsigned int', val: `${mMatch[1]} (iminor(inode)=${mMatch[1]})`, kind: 'local', scope: '设备次号' });
    }
    if (ms.vfs && ms.vfs.stage === 'class_only') {
      putSym('dma_heap_class', {
        type: 'static struct class *',
        val: 'class_create("dma_heap") → /sys/class/dma_heap/',
        kind: 'struct',
        scope: '文件全局类指针 (运行态)',
        structId: 'class',
        members: resolveStructMembersArray('class', structDb, { name: '"dma_heap"', devnode: hlSet.has(491) ? 'dma_heap_devnode' : 'NULL (L491挂载)' })
      });
    } else if (filePath.includes('dma-heap')) {
      putSym('dma_heap_class', {
        type: 'static struct class *',
        val: 'struct class * ("dma_heap", .devnode = dma_heap_devnode)',
        kind: 'struct',
        scope: '文件全局类指针',
        structId: 'class',
        members: resolveStructMembersArray('class', structDb, { name: '"dma_heap"', devnode: 'dma_heap_devnode' })
      });
    }

    // Tier 4: Intra-function dataflow scanner over statements in displayLines
    const stmts = joinCodeStatements(displayLines, hlSet);
    const localTypes = {};
    stmts.forEach(st => {
      const s = st.text;
      if (s.startsWith('#')) return;
      // 4A. Local declarations (including multi-declarator `struct dma_heap *heap, *h, *err_ret;`)
      const mDecl = s.match(/^((?:const\s+|static\s+|volatile\s+|unsigned\s+|signed\s+|struct\s+|enum\s+)*[A-Za-z_]\w*)\s+([*\w\s,\[\]=().>\-]+);$/);
      if (mDecl && !/^(?:return|case|goto|else)\b/.test(s)) {
        const baseType = mDecl[1].trim();
        const isStructMatch = baseType.match(/^(?:const\s+|static\s+)?struct\s+([A-Za-z_]\w*)$/);
        const declStructId = isStructMatch ? isStructMatch[1] : null;
        const declItems = splitTopLevelArgs(mDecl[2]);
        declItems.forEach(item => {
          const [lhsPart, rhsPart] = item.split('=').map(x => x.trim());
          const ptrStars = (lhsPart.match(/\*/g) || []).join('');
          const nmMatch = lhsPart.replace(/\*/g, '').match(/^([A-Za-z_]\w*)(?:\[([^\]]+)\])?$/);
          if (!nmMatch) return;
          const varNm = nmMatch[1];
          const arrSz = nmMatch[2];
          if (CODE_KEYWORDS.has(varNm)) return;
          const fullType = baseType + (ptrStars ? ' ' + ptrStars : '') + (arrSz ? `[${arrSz}]` : '');
          localTypes[varNm] = fullType;
          const existing = symMap.get(varNm);
          const resolvedRhs = rhsPart ? evalExpr(rhsPart, 0) : '';
          let inhStructId = declStructId;
          let inhMembers = inhStructId ? resolveStructMembersArray(inhStructId, structDb, null) : [];
          if (rhsPart && symMap.has(rhsPart)) {
            const rHit = symMap.get(rhsPart);
            if (rHit && rHit.structId) { inhStructId = rHit.structId; inhMembers = rHit.members || inhMembers; }
          }
          if (!existing || resolvedRhs) {
            putSym(varNm, {
              type: fullType,
              val: resolvedRhs || (arrSz ? `栈缓冲区 char[${arrSz}]` : (existing && existing.val) || `(局部声明 @ L${st.startLn})`),
              kind: 'local',
              scope: `局部变量 (L${st.startLn})`,
              structId: inhStructId,
              members: inhMembers,
              loc: srcRec ? `${srcRec.file}:${st.startLn}` : ''
            });
          } else {
            putSym(varNm, { type: existing.type || fullType, structId: existing.structId || inhStructId });
          }
          // Copy alias fields like `heap_allocation = data;`
          if (rhsPart && inhMembers.length) {
            inhMembers.forEach(([mf, mt, mv]) => {
              if (!symMap.has(`${varNm}->${mf}`)) {
                putSym(`${varNm}->${mf}`, { type: mt, val: mv, kind: 'field', scope: `${varNm} (${inhStructId})` });
              }
            });
          }
        });
      }

      // 4B. Assignments up to maxHlLn (e.g. `heap = kzalloc(...)`, `heap->name = exp_info->name;`, `ret = xa_alloc(...)`)
      if (st.startLn <= maxHlLn || st.hasHl) {
        const mAssign = s.match(/^([A-Za-z_]\w*(?:(?:\s*->\s*|\s*\.\s*)[A-Za-z_]\w*)*)\s*=\s*([^=][\s\S]*);$/);
        if (mAssign && !/^(?:if|while|for|return|case)\b/.test(mAssign[1])) {
          const lhs = mAssign[1].replace(/\s+/g, '');
          const rhs = mAssign[2].trim();
          const resVal = evalExpr(rhs, 0);
          // If LHS is `ret` or `fd` receiving call return value, annotate expected return cleanly
          const callInRhs = rhs.match(/^([A-Za-z_]\w*)\s*\(/);
          let dispVal = resVal;
          if (callInRhs) {
            const fnC = callInRhs[1];
            if (fnC === 'alloc_chrdev_region') dispVal = '0 (成功占主号; <0 为 -EBUSY/-ENOMEM)';
            else if (fnC === 'xa_alloc') dispVal = '0 (成功抢占 minor=0; <0 为 -EBUSY/-ENOMEM)';
            else if (fnC === 'cdev_add') dispVal = '0 (成功挂载至 cdev_map->probes[250]; <0 失败)';
            else if (fnC === 'class_create') dispVal = 'struct class * ("dma_heap" · /sys/class/dma_heap/)';
            else if (fnC === 'device_create') dispVal = 'struct device * (触发 devtmpfs 建 /dev 节点)';
            else if (fnC === 'kzalloc' || fnC === 'kmalloc') dispVal = `slab 新分配 ${localTypes[lhs] || '对象'} (GFP_KERNEL)`;
            else if (fnC === 'dma_heap_buffer_alloc_internal' || fnC === 'dma_buf_fd') dispVal = 'fd >= 0 (已安装的 dma_buf fd, 如 fd=4)';
            else if (fnC === 'xa_load') dispVal = '&carveout_heap (经 dma_heap_minors.xa_head->slots[minor] 查得 struct dma_heap *)';
            else dispVal = `${rhs} 返回值`;
          }
          const existing = symMap.get(lhs);
          // Keep existing concrete override (e.g. `heap->heap_devt = MKDEV(250, 0)`) if rhs expression stayed symbolic
          const preferExisting = existing && existing.scope && /运行值|本拍运行/.test(existing.scope);
          putSym(lhs, {
            type: (existing && existing.type) || localTypes[lhs] || (lhs.includes('->') ? '结构体成员' : '局部变量'),
            val: preferExisting ? existing.val : dispVal,
            kind: lhs.includes('->') ? 'field' : 'local',
            scope: `赋于 L${st.startLn}`,
            loc: srcRec ? `${srcRec.file}:${st.startLn}` : ''
          });
          // Propagate member values back to beat struct if applicable (e.g. `heap->name` when `struct dma_heap` present)
          if (lhs.includes('->')) {
            const [baseObj, baseFld] = lhs.split('->');
            const objRec = symMap.get(baseObj);
            if (objRec && Array.isArray(objRec.members)) {
              objRec.members = objRec.members.map(m => m[0] === baseFld ? [m[0], m[1], preferExisting ? existing.val : dispVal] : m);
            }
          }
        }

        // 4C. Track call arguments & out-params for every call on/before maxHlLn
        const calls = extractCallExprOnLine(s);
        calls.forEach(call => {
          const apiDef = fnByName[call.fn] || KERNEL_API_DEFS[call.fn] || null;
          const matchingNode = allChainNodes.find(nd => nd && ((nd.fn && nd.fn.includes(call.fn)) || (nd.funcKey && nd.funcKey.endsWith(':' + call.fn))));
          const formalParams = (matchingNode && Array.isArray(matchingNode.params) && matchingNode.params.length)
            ? matchingNode.params
            : ((apiDef && Array.isArray(apiDef.params)) ? apiDef.params : []);
          // Out-parameter propagation like `alloc_chrdev_region(&dma_heap_devt, ...)`
          call.args.forEach((argExpr, ai) => {
            const fp = formalParams[ai];
            const cleanArg = argExpr.trim();
            if (fp && (fp.out || /alloc_chrdev_region|xa_alloc/.test(call.fn) && ai <= 1) && cleanArg.startsWith('&')) {
              const tgtVar = cleanArg.slice(1).trim();
              if (/^[A-Za-z_]\w*$/.test(tgtVar) && (!symMap.has(tgtVar) || !/运行/.test(symMap.get(tgtVar).scope || ''))) {
                const autoOut = call.fn === 'alloc_chrdev_region'
                  ? 'MKDEV(250, 0) (主号=250, baseminor=0 · 输出参数)'
                  : (call.fn === 'xa_alloc' ? '0 (分配到的空闲次号 · 输出参数)' : `${call.fn}() 输出写回`);
                putSym(tgtVar, { val: autoOut, scope: `输出写回 @ ${call.fn}()` });
              }
            }
          });
          // Register callable symbol on symMap with bound arguments
          const boundArgsSummary = call.args.map((argExpr, ai) => {
            const fp = formalParams[ai];
            const lbl = fp ? `${fp.name}` : `arg${ai}`;
            const rv = evalExpr(argExpr, 0);
            return `${lbl} = ${rv !== argExpr ? `${argExpr} (${rv})` : argExpr}`;
          });
          const fkv = {};
          call.args.forEach((argExpr, ai) => {
            const fp = formalParams[ai];
            const rv = evalExpr(argExpr, 0);
            const key = fp ? `${fp.type} ${fp.name}` : `实参#${ai + 1}`;
            fkv[key] = rv !== argExpr ? `${argExpr}  ⇒  ${rv}` : argExpr;
          });
          putSym(call.fn, {
            type: '函数调用',
            val: boundArgsSummary.join(' ; ') || '(无参数)',
            sig: (apiDef && apiDef.sig) || `${call.fn}(...)`,
            note: (apiDef && (apiDef.note || apiDef.summary)) || '函数调用实参绑定',
            kind: 'func',
            scope: `调用于 L${st.startLn}`,
            kv: fkv,
            loc: (apiDef && apiDef.file) ? `${apiDef.file}:${apiDef.line}` : ((apiDef && apiDef.loc) || '')
          });
        });
      }
    });

    // Tier 5: Explicit beat variable overrides (`beat.varValues` / `beat.codeVars`) always take highest precedence
    const explicitVars = Object.assign({}, (beat && beat.varValues) || {}, (beat && beat.codeVars) || {});
    Object.entries(explicitVars).forEach(([k, v]) => {
      if (v && typeof v === 'object') {
        putSym(k, Object.assign({ scope: '本拍显式实值' }, v));
      } else {
        putSym(k, { val: String(v), scope: '本拍显式实值', kind: 'local' });
      }
    });

    symMap._evalExpr = expr => evalExpr(expr, 0);
    return symMap;
  }

  function tokenizeAnnotatedC(code, symMap, isHlLine) {
    const src = String(code || '');
    // Split comments & string/char literals first so we never annotate inside strings/comments
    const segRe = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\*[\s\S]*?\*\/|\/\/[^\n]*)/g;
    let out = '', pos = 0, m;
    const annotateCodeChunk = chunk => {
      let res = '', cp = 0, cm;
      const identRe = /\b([A-Za-z_][A-Za-z0-9_]*(?:(?:\s*->\s*|\s*\.\s*)[A-Za-z_][A-Za-z0-9_]*)*)/g;
      while ((cm = identRe.exec(chunk)) !== null) {
        res += escHtml(chunk.slice(cp, cm.index));
        const fullRaw = cm[1];
        const normFull = fullRaw.replace(/\s+/g, '');
        const afterChar = chunk.slice(cm.index + cm[0].length).match(/^\s*\(/);
        const parts = fullRaw.split(/(\s*->\s*|\s*\.\s*)/);
        if (parts.length === 1) {
          const hit = symMap && symMap.get(normFull);
          if (hit && (!CODE_KEYWORDS.has(normFull) || normFull === 'NULL' || normFull === 'true' || normFull === 'false')) {
            const extraCls = hit.kind === 'func' ? ' is-func-var' : ((hit.structId || hit.kind === 'struct' || hit.kind === 'struct_param') ? ' is-struct-var' : '');
            res += `<span class="t7-code-var${extraCls}" data-sym="${escHtml(normFull)}">${escHtml(fullRaw)}</span>`;
          } else {
            res += escHtml(fullRaw);
          }
        } else {
          // Member chain e.g. `heap->heap_devt` or `heap->ops->allocate`:
          // Wrap base identifier for struct lookup, AND wrap tail field for exact member lookup!
          let acc = '';
          for (let pi = 0; pi < parts.length; pi++) {
            const pTxt = parts[pi];
            if (pi % 2 === 1) {
              res += escHtml(pTxt);
              acc += pTxt.trim();
              continue;
            }
            const cleanPart = pTxt.trim();
            acc = pi === 0 ? cleanPart : (acc + cleanPart);
            if (pi === 0) {
              const bHit = symMap && symMap.get(cleanPart);
              if (bHit) {
                const extraCls = (bHit.structId || bHit.kind === 'struct' || bHit.kind === 'struct_param') ? ' is-struct-var' : '';
                res += `<span class="t7-code-var${extraCls}" data-sym="${escHtml(cleanPart)}">${escHtml(pTxt)}</span>`;
              } else {
                res += escHtml(pTxt);
              }
            } else {
              const fHit = symMap && (symMap.get(acc) || symMap.get(cleanPart));
              const symKey = (symMap && symMap.has(acc)) ? acc : (symMap && symMap.has(cleanPart) ? cleanPart : '');
              if (fHit && symKey) {
                const extraCls = (fHit.structId || fHit.kind === 'struct') ? ' is-struct-var' : (afterChar && pi === parts.length - 1 ? ' is-func-var' : '');
                res += `<span class="t7-code-var${extraCls}" data-sym="${escHtml(symKey)}">${escHtml(pTxt)}</span>`;
              } else {
                res += escHtml(pTxt);
              }
            }
          }
        }
        cp = cm.index + cm[0].length;
      }
      res += escHtml(chunk.slice(cp));
      return res;
    };
    while ((m = segRe.exec(src)) !== null) {
      out += annotateCodeChunk(src.slice(pos, m.index));
      const lit = m[0];
      if (lit.startsWith('"') || lit.startsWith("'")) {
        out += `<span style="color:#86efac;">${escHtml(lit)}</span>`;
      } else {
        out += `<span style="color:#64748b;font-style:italic;">${escHtml(lit)}</span>`;
      }
      pos = m.index + m[0].length;
    }
    out += annotateCodeChunk(src.slice(pos));
    return out;
  }

  function renderAnnotatedCodeLines(codeLinesEl, displayLines, hlSet, symMap) {
    if (!codeLinesEl) return;
    ensureCodeVarCss();
    const hSet = hlSet instanceof Set ? hlSet : new Set(hlSet || []);
    codeLinesEl.innerHTML = (displayLines || []).map(([ln, code]) => {
      const isHl = hSet.has(ln);
      const htmlSrc = symMap ? tokenizeAnnotatedC(code, symMap, isHl) : escHtml(code);
      return `<div class="tl-cl ${isHl ? 'hl' : ''}"><span class="ln">${isHl ? '▶ ' : ''}${ln}</span><span class="src">${htmlSrc}</span></div>`;
    }).join('');
  }

  function formatSymTooltipMeta(symEntry, funcsMap, structDb) {
    if (!symEntry) return null;
    const isFunc = symEntry.kind === 'func';
    const scopeLbl = symEntry.scope || (symEntry.kind === 'macro' ? '宏常量' : '变量');
    const pills = [
      [isFunc ? 'purple' : (symEntry.structId ? 'blue' : 'green'), scopeLbl],
      ...(symEntry.type ? [['amber', symEntry.type]] : []),
      ...(symEntry.structId ? [['blue', `struct ${symEntry.structId}`]] : [])
    ];
    let members = Array.isArray(symEntry.members) ? symEntry.members : [];
    if (!members.length && symEntry.structId && structDb && structDb[symEntry.structId]) {
      members = resolveStructMembersArray(symEntry.structId, structDb, null);
    }
    const kv = Object.assign({ '变量/符号名': symEntry.sym }, symEntry.type ? { '类型': symEntry.type } : {});
    if (symEntry.sig && symEntry.sig !== symEntry.sym) kv['函数签名'] = symEntry.sig;
    kv[isFunc ? '当前调用实参' : '代码实值 / 定义'] = symEntry.val || '(见源码)';
    if (symEntry.kv) Object.assign(kv, symEntry.kv);
    if (symEntry.note) kv['说明'] = symEntry.note;
    const extraDesc = members.length
      ? `代码中 ${symEntry.sym} (${symEntry.type || ''}) = ${symEntry.val || ''}${symEntry.note ? ' · ' + symEntry.note : ''}`
      : (isFunc ? (symEntry.note || symEntry.sig || '') : `代码中 ${symEntry.sym} 的解析值（${scopeLbl}）`);
    return {
      title: isFunc ? `函数 ${symEntry.sym}()` : `${symEntry.sym} = ${symEntry.val || symEntry.type || ''}`,
      pills,
      desc: extraDesc,
      kv,
      params: members.length ? [{ name: symEntry.sym, type: symEntry.type || ('struct ' + symEntry.structId), val: symEntry.val || '', structId: symEntry.structId, members }] : null,
      structId: symEntry.structId || null,
      loc: symEntry.loc || ''
    };
  }

  function bindCodeVarTooltip(codeLinesEl, symMap, bridge, overlayEl) {
    if (!codeLinesEl || !symMap) return;
    codeLinesEl._t7SymMap = symMap;
    codeLinesEl._t7Bridge = bridge || {};
    codeLinesEl._t7OverlayEl = overlayEl || codeLinesEl.closest('#t7-code-overlay, #tl-code-overlay, #t3-code-overlay, #t4-code-overlay');
    if (codeLinesEl._t7VarBound) return;
    codeLinesEl._t7VarBound = true;

    const placeAboveCodeOverlay = (tt, ev, ovEl) => {
      if (!tt || !ev) return;
      const rect = tt.getBoundingClientRect();
      const tw = Math.min(520, Math.max(260, rect.width || 440));
      const th = Math.min(window.innerHeight - 24, rect.height || 220);
      const stageEl = ovEl && (ovEl.closest('#tab7-stage, #tab1-stage, #tab2-stage, #tab3-stage, #tab4-stage, #viewport') || ovEl.parentElement);
      const stageR = stageEl ? stageEl.getBoundingClientRect() : null;
      const banEl = stageEl ? stageEl.querySelector('.seq-banner') : null;
      const banR = (banEl && getComputedStyle(banEl).display !== 'none') ? banEl.getBoundingClientRect() : null;
      const minLeft = Math.max(12, stageR ? stageR.left + 8 : 12);
      const maxLeft = Math.max(minLeft, Math.min(window.innerWidth - tw - 12, stageR ? stageR.right - tw - 8 : window.innerWidth - tw - 12));
      const minTop = Math.max(46, stageR ? stageR.top + 8 : 46, banR ? banR.bottom + 6 : 46);
      const maxTop = Math.max(minTop, Math.min(window.innerHeight - th - 12, stageR ? stageR.bottom - th - 8 : window.innerHeight - th - 12));
      const clamp = (lx, ty) => [Math.max(minLeft, Math.min(maxLeft, lx)), Math.max(minTop, Math.min(maxTop, ty))];
      const ovR = ovEl ? ovEl.getBoundingClientRect() : null;
      const lpEl = document.getElementById('t7-live-params-card');
      const lpR = (lpEl && getComputedStyle(lpEl).display !== 'none' && lpEl.getBoundingClientRect().height > 12) ? lpEl.getBoundingClientRect() : null;
      const hardBlockers = [];
      const softBlockers = [];
      document.querySelectorAll('.seq-banner, .t4-struct-card, #t7-shell-card, #t7-genpool-card, #t7-live-params-card, #t7-code-overlay, #tl-code-overlay, #t3-code-overlay, #t4-code-overlay').forEach(el => {
        const st = getComputedStyle(el);
        if (st.display === 'none' || st.visibility === 'hidden') return;
        const br = el.getBoundingClientRect();
        if (br.width <= 12 || br.height <= 12) return;
        if (el === ovEl || el.classList.contains('seq-banner') || el.id === 't7-code-overlay' || el.id === 'tl-code-overlay' || el.id === 't3-code-overlay' || el.id === 't4-code-overlay') {
          hardBlockers.push(br);
        } else {
          softBlockers.push(br);
        }
      });
      const cands = [
        clamp(ev.clientX - tw * 0.45, (ovR ? ovR.top : ev.clientY) - th - 10),
        lpR ? clamp(ev.clientX - tw * 0.45, lpR.top - th - 10) : null,
        lpR ? clamp(lpR.left - tw - 12, (ovR ? ovR.top : lpR.bottom) - th - 8) : null,
        lpR ? clamp(lpR.right + 12, (ovR ? ovR.top : lpR.bottom) - th - 8) : null,
        clamp(minLeft, (ovR ? ovR.top : ev.clientY) - th - 10),
        clamp(maxLeft, (ovR ? ovR.top : ev.clientY) - th - 10),
        clamp(ovR ? ovR.left - tw - 12 : ev.clientX - tw - 16, Math.min(maxTop, (ovR ? ovR.bottom : ev.clientY) - th)),
        clamp(ev.clientX - tw * 0.45, minTop + 4)
      ].filter(Boolean);
      let best = cands[0], bestScore = Infinity;
      for (const [cx, cy] of cands) {
        let ov = 0;
        for (const b of hardBlockers) {
          const ix = Math.max(0, Math.min(cx + tw, b.right) - Math.max(cx, b.left));
          const iy = Math.max(0, Math.min(cy + th, b.bottom) - Math.max(cy, b.top));
          ov += ix * iy * 100;
        }
        for (const b of softBlockers) {
          const ix = Math.max(0, Math.min(cx + tw, b.right) - Math.max(cx, b.left));
          const iy = Math.max(0, Math.min(cy + th, b.bottom) - Math.max(cy, b.top));
          ov += ix * iy;
        }
        if (ov === 0) { best = [cx, cy]; break; }
        if (ov < bestScore) { bestScore = ov; best = [cx, cy]; }
      }
      tt.style.left = Math.round(best[0]) + 'px';
      tt.style.top = Math.round(best[1]) + 'px';
    };

    const showVarMeta = (symKey, ev, force) => {
      const mapNow = codeLinesEl._t7SymMap;
      const brNow = codeLinesEl._t7Bridge || {};
      const tt = brNow.tooltipEl || document.getElementById('tooltip');
      if (!tt || !mapNow) return;
      if (!force && brNow.ttPin && brNow.ttPin.pinned) return;
      const entry = mapNow.get(symKey);
      if (!entry) return;
      const meta = formatSymTooltipMeta(entry, null, (typeof window !== 'undefined' && window.PROJECT_STRUCT_DB) || {});
      if (!meta) return;
      if (typeof brNow.showTooltip === 'function') {
        brNow.showTooltip(meta, ev, force);
        placeAboveCodeOverlay(tt, ev, codeLinesEl._t7OverlayEl);
        return;
      }
      const pillsHtml = (meta.pills || []).map(([c, t]) => `<span class="pill ${escHtml(c)}" style="margin-bottom:3px;">${escHtml(t)}</span>`).join('');
      const ms = (meta.params && meta.params[0] && meta.params[0].members) || [];
      const memHtml = ms.length ? `<div class="tt-params"><div class="tt-params-hdr">📦 关联结构体成员 (${escHtml(entry.structId || '')})</div><div class="tt-members">${ms.slice(0, 10).map(m => `<div class="tt-mem-row"><span class="tt-m-name">.${escHtml(m[0])}</span><span class="tt-m-type">${escHtml(m[1])}</span><span class="tt-m-val">${escHtml(m[2])}</span></div>`).join('')}</div></div>` : '';
      const kvHtml = `<div class="tt-kv">${Object.entries(meta.kv || {}).slice(0, 8).map(([k, v]) => `<div class="tt-kv-row"><span class="tt-k">${escHtml(k)}</span><span class="tt-v">${escHtml(v)}</span></div>`).join('')}</div>`;
      const pinBar = `<div class="tt-pin-bar">${(brNow.ttPin && brNow.ttPin.pinned) ? '<span>📌 已固定（双击关闭）</span><button type="button" class="tt-unpin-btn">✕</button>' : '<span>💡 代码变量实时解析 · <b>双击</b> 固定</span>'}</div>`;
      tt.innerHTML = pinBar + `<div class="tt-title">${escHtml(meta.title)}</div>` + (pillsHtml ? `<div>${pillsHtml}</div>` : '') + kvHtml + memHtml + (meta.loc ? `<div class="tt-loc">📁 ${escHtml(meta.loc)}</div>` : '');
      const ub = tt.querySelector('.tt-unpin-btn');
      if (ub) ub.onclick = e2 => { e2.stopPropagation(); if (brNow.unpinTooltip) brNow.unpinTooltip(); else tt.style.display = 'none'; };
      tt.style.display = 'block';
      placeAboveCodeOverlay(tt, ev, codeLinesEl._t7OverlayEl);
    };

    codeLinesEl.addEventListener('pointermove', ev => {
      const sp = ev.target && ev.target.closest ? ev.target.closest('.t7-code-var') : null;
      const brNow = codeLinesEl._t7Bridge || {};
      const tt = brNow.tooltipEl || document.getElementById('tooltip');
      if (!sp) {
        if (tt && !(brNow.ttPin && brNow.ttPin.pinned) && codeLinesEl._lastVarHover) {
          codeLinesEl._lastVarHover = null;
          tt.style.display = 'none';
        }
        return;
      }
      const sym = sp.dataset.sym;
      codeLinesEl._lastVarHover = sym;
      showVarMeta(sym, ev, false);
    });
    codeLinesEl.addEventListener('pointerleave', () => {
      const brNow = codeLinesEl._t7Bridge || {};
      const tt = brNow.tooltipEl || document.getElementById('tooltip');
      if (tt && !(brNow.ttPin && brNow.ttPin.pinned) && codeLinesEl._lastVarHover) {
        tt.style.display = 'none';
      }
      codeLinesEl._lastVarHover = null;
    });
    codeLinesEl.addEventListener('click', ev => {
      const sp = ev.target && ev.target.closest ? ev.target.closest('.t7-code-var') : null;
      if (!sp) return;
      ev.stopPropagation();
      const mapNow = codeLinesEl._t7SymMap;
      const brNow = codeLinesEl._t7Bridge || {};
      const entry = mapNow && mapNow.get(sp.dataset.sym);
      if (entry && typeof brNow.inspectMeta === 'function') {
        const meta = formatSymTooltipMeta(entry, null, (typeof window !== 'undefined' && window.PROJECT_STRUCT_DB) || {});
        if (meta) brNow.inspectMeta(meta, null);
      }
    });
    codeLinesEl.addEventListener('dblclick', ev => {
      const sp = ev.target && ev.target.closest ? ev.target.closest('.t7-code-var') : null;
      if (!sp) return;
      ev.stopPropagation();
      const brNow = codeLinesEl._t7Bridge || {};
      if (typeof brNow.togglePinTooltip === 'function') {
        brNow.togglePinTooltip('codevar:' + sp.dataset.sym, () => showVarMeta(sp.dataset.sym, ev, true));
      }
    });
  }

  function extractCallChainArgsAndVars(ctx) {
    const chain = (ctx && ctx.chain) || null;
    const beat = (ctx && ctx.beat) || null;
    const srcRec = (ctx && ctx.srcRec) || null;
    const liveParams = Array.isArray(ctx && ctx.liveParams) ? ctx.liveParams : [];
    const symMap = (ctx && ctx.symMap) || buildCodeSymbolTable(ctx);
    const funcsMap = (ctx && ctx.funcsMap) || (typeof window !== 'undefined' && window.TAB7_FUNC_SOURCES) || {};
    const structDb = (ctx && ctx.structDb) || (typeof window !== 'undefined' && window.PROJECT_STRUCT_DB) || {};
    const fnByName = {};
    Object.values(funcsMap).forEach(r => { if (r && r.fn) fnByName[r.fn] = r; });

    const hlLines = new Set((beat && Array.isArray(beat.hl)) ? beat.hl : []);
    const displayLines = (srcRec && srcRec.lines) || (beat && beat.lines) || [];
    const stmts = joinCodeStatements(displayLines, hlLines);
    const activeStmts = stmts.filter(s => s.hasHl);
    const nodes = Array.isArray(chain && chain.nodes) ? chain.nodes : [];

    // 1. Collect calls on the active highlighted statements (e.g. `alloc_chrdev_region(...)`, `xa_alloc(...)`)
    const activeCalleeCards = [];
    const seenCallee = new Set();
    activeStmts.forEach(st => {
      extractCallExprOnLine(st.text).forEach(call => {
        if (seenCallee.has(call.fn)) return;
        seenCallee.add(call.fn);
        const matchNode = nodes.find(nd => nd && ((nd.fn && nd.fn.includes(call.fn)) || (nd.funcKey && nd.funcKey.endsWith(':' + call.fn))));
        const apiDef = fnByName[call.fn] || KERNEL_API_DEFS[call.fn] || null;
        const formalParams = (matchNode && Array.isArray(matchNode.params) && matchNode.params.length)
          ? matchNode.params
          : ((apiDef && Array.isArray(apiDef.params)) ? apiDef.params : []);
        const argItems = call.args.map((argExpr, ai) => {
          const fp = formalParams[ai];
          const cleanArg = argExpr.trim();
          const rv = symMap._evalExpr ? symMap._evalExpr(cleanArg) : cleanArg;
          const baseIdent = cleanArg.replace(/^[&*]+/, '').split(/->|\./)[0].trim();
          const symEntry = symMap.get(cleanArg) || symMap.get(baseIdent) || null;
          const sid = (fp && fp.structId) || (symEntry && symEntry.structId) || null;
          const mems = sid ? resolveStructMembersArray(sid, structDb, null) : [];
          return {
            paramName: fp ? fp.name : `arg${ai}`,
            argExpr: cleanArg,
            type: (fp && fp.type) || (symEntry && symEntry.type) || '',
            val: (fp && fp.val && rv === cleanArg) ? fp.val : (rv !== cleanArg ? `${cleanArg} = ${rv}` : (symEntry && symEntry.val ? `${cleanArg} (${symEntry.val})` : cleanArg)),
            structId: sid,
            members: mems
          };
        });
        if (argItems.length) {
          activeCalleeCards.push({
            kind: 'call',
            fn: call.fn,
            sig: (apiDef && apiDef.sig) || `${call.fn}(${call.rawArgs})`,
            loc: (apiDef && apiDef.file) ? `${apiDef.file}:${apiDef.line}` : ((apiDef && apiDef.loc) || ''),
            note: (apiDef && (apiDef.note || apiDef.summary)) || '',
            args: argItems
          });
        }
      });
    });

    // Fallback: if chain node points to another node not literally written in highlighted line (e.g., macro/indirect)
    // and caller is (void) with 0 callee cards parsed, include any non-void downstream chain node!
    const realLiveParams = liveParams.filter(p => p && p.name && p.name !== '(void)');
    if (!realLiveParams.length && !activeCalleeCards.length && nodes.length > 1) {
      nodes.forEach((nd, ni) => {
        if (beat && ni === beat.activeNodeIdx) return;
        const np = Array.isArray(nd.params) ? nd.params.filter(p => p && p.name && p.name !== '(void)') : [];
        if (np.length && !seenCallee.has(nd.fn || 'node_' + ni)) {
          seenCallee.add(nd.fn || 'node_' + ni);
          activeCalleeCards.push({
            kind: 'call',
            fn: (nd.fn || '').replace(/^[A-Z]:\s*/, ''),
            sig: nd.line || '',
            loc: nd.line || '',
            note: nd.sub || '',
            args: np.map(p => ({
              paramName: p.name, argExpr: p.name, type: p.type, val: p.val || '',
              structId: p.structId || null,
              members: (p.members && p.members.length) ? p.members : resolveStructMembersArray(p.structId, structDb, null)
            }))
          });
        }
      });
    }

    // 2. Collect active runtime structs from `beat.modelState.structs` not already rendered as a caller param
    const ms = (beat && beat.modelState) || {};
    const paramStructIds = new Set(realLiveParams.map(p => p.structId).filter(Boolean));
    const runtimeStructs = [];
    (Array.isArray(ms.structs) ? ms.structs : []).forEach(bs => {
      if (!bs || !bs.structId || !structDb[bs.structId]) return;
      const ov = bs.overrides || {};
      const mems = resolveStructMembersArray(bs.structId, structDb, ov);
      const hlF = new Set(bs.highlightFields || []);
      const sortedMems = mems.filter(m => ov[m[0]] !== undefined || hlF.has(m[0])).concat(mems.filter(m => ov[m[0]] === undefined && !hlF.has(m[0])));
      const alreadyShownAsIdentical = paramStructIds.has(bs.structId) && !Object.keys(ov).length;
      if (!alreadyShownAsIdentical) {
        runtimeStructs.push({
          kind: 'struct',
          structId: bs.structId,
          title: `struct ${bs.structId}`,
          members: sortedMems,
          highlights: bs.highlightFields || [],
          overrides: ov,
          loc: structDb[bs.structId].loc || ''
        });
      }
    });

    // 3. Collect scalar / pointer locals & constants actively used on highlighted statements
    const paramNames = new Set(realLiveParams.map(p => p.name));
    const activeVars = [];
    const seenVars = new Set();
    const tokSources = activeStmts.length ? activeStmts.map(s => s.text).join(' ') : '';
    const toks = tokSources.match(/\b[A-Za-z_][A-Za-z0-9_]*(?:(?:\s*->\s*)[A-Za-z_][A-Za-z0-9_]*)?\b/g) || [];
    toks.forEach(rawT => {
      const t = rawT.replace(/\s+/g, '');
      if (seenVars.has(t) || paramNames.has(t) || CODE_KEYWORDS.has(t)) return;
      const entry = symMap.get(t);
      if (!entry || entry.kind === 'func') return;
      seenVars.add(t);
      activeVars.push(entry);
    });

    // 4. Chain-wide node summary (so every link in caller -> callee shows its structs & vars count)
    const chainSummary = nodes.map((nd, ni) => {
      const np = (Array.isArray(nd.params) && nd.params.length)
        ? nd.params
        : ((nd.funcKey && funcsMap[nd.funcKey] && funcsMap[nd.funcKey].params) || []);
      const realNp = np.filter(p => p && p.name && p.name !== '(void)');
      const nStructs = realNp.filter(p => !!p.structId).length;
      const nVars = realNp.length - nStructs;
      return {
        nodeIdx: ni,
        label: (nd.fn || `S${ni}`).split('\n')[0],
        funcKey: nd.funcKey || null,
        params: realNp,
        structCount: nStructs,
        varCount: nVars
      };
    });

    return {
      callerParams: realLiveParams,
      hasVoidCaller: liveParams.some(p => p && p.name === '(void)'),
      calleeCalls: activeCalleeCards,
      runtimeStructs,
      activeVars: activeVars.slice(0, 12),
      chainSummary,
      symMap
    };
  }

  // =====================================================================
  // M17: DataflowRoleTopology3D — Macro Dataflow-Oriented Role Architecture
  // Distilled from components_graph_3d.html:
  //   6 Roles: ExternalSource (outside) · TopologyBoundary · Worker
  //            QueuePool (1xN Tray) · Connector (3-Mode Glue) · Comparator/Sink
  //   With domain-iconic 3D glyphs, welded -0.52rad front nameplates,
  //   animated gears, live particle pipes, and 4-phase pool slot cycling.
  // =====================================================================
  function makeDataflowPlaqueTexture(title, sub, bgHex, accentHex) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 176;
    const ctx = c.getContext('2d');

    ctx.fillStyle = bgHex || '#0b1220';
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.strokeStyle = accentHex || '#38bdf8';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, c.width - 8, c.height - 8);

    ctx.fillStyle = accentHex || '#38bdf8';
    ctx.fillRect(0, 0, c.width, 16);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 32px -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(title || '').slice(0, 26), c.width / 2, 74);

    const subLine = String(sub || '').split('\n')[0].slice(0, 34);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '22px ui-monospace, Menlo, "PingFang SC", sans-serif';
    ctx.fillText(subLine, c.width / 2, 128);

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  function addDataflowFrontNameplate(group, width, baseBottomY, frontZ, title, sub, colorHex, active) {
    const isAct = active !== false;
    const pw = Math.max(2.35, Math.min(3.55, width || 2.6));
    const ph = 0.78;
    const geo = new THREE.BoxGeometry(pw, ph, 0.09);
    const bgHex = isAct ? '#0b1220' : '#070b14';
    const hexNum = typeof colorHex === 'number' ? colorHex : 0x38bdf8;
    const accentStr = '#' + hexNum.toString(16).padStart(6, '0');
    const plaqueTex = makeDataflowPlaqueTexture(title, sub, bgHex, accentStr);
    const faceMat = new THREE.MeshBasicMaterial({ map: plaqueTex, transparent: true, opacity: isAct ? 0.98 : 0.42 });
    const edgeMat = new THREE.MeshStandardMaterial({
      color: isAct ? 0x1e293b : 0x0f172a,
      roughness: 0.55,
      transparent: true,
      opacity: isAct ? 0.95 : 0.35
    });
    const plaque = new THREE.Mesh(geo, [edgeMat, edgeMat, edgeMat, edgeMat, faceMat, edgeMat]);
    plaque.position.set(0, baseBottomY - 0.04, frontZ + 0.68);
    plaque.rotation.x = -0.52;
    plaque.userData.isNameplate = true;
    group.add(plaque);
    return plaque;
  }

  function addDataflowGear(group, radius, x, y, z, colorHex, active) {
    const isAct = active !== false;
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: isAct ? 0.28 : 0.05,
      roughness: 0.35,
      transparent: !isAct,
      opacity: isAct ? 0.96 : 0.30
    });
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.72, radius * 0.72, 0.16, 18), mat);
    hub.rotation.x = Math.PI / 2;
    g.add(hub);
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(radius * 0.28, radius * 0.34, 0.16), mat);
      tooth.position.set(Math.cos(ang) * radius * 0.88, Math.sin(ang) * radius * 0.88, 0);
      tooth.rotation.z = ang + Math.PI / 2;
      g.add(tooth);
    }
    const centerHole = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.24, radius * 0.24, 0.20, 12),
      new THREE.MeshBasicMaterial({ color: 0x0f172a })
    );
    centerHole.rotation.x = Math.PI / 2;
    g.add(centerHole);
    group.add(g);
    return g;
  }

  function buildDataflowRoleGlyph3D(cfg) {
    const o = cfg || {};
    const id = o.id || 'role';
    const glyphKind = o.glyphKind || o.kind || 'dispatcher';
    const size = Array.isArray(o.size) ? o.size : [3.2, 2.0, 2.0];
    const colorHex = o.colorHex !== undefined ? o.colorHex : 0x0284c7;
    const active = o.active !== false;
    const op = active ? 0.92 : 0.28;
    const W = size[0], H = size[1], D = size[2];
    const g = new THREE.Group();
    const gears = [];

    const mkMat = (col, emi) => new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: active ? (emi !== undefined ? emi : 0.16) : 0.03,
      roughness: 0.36,
      transparent: !active || op < 1,
      opacity: op
    });
    const mkBox = (w, h, d, fill, edge, fillOp) => makeEdgesBox(w, h, d, fill, edge, fillOp !== undefined ? fillOp : op, active ? 0.22 : 0.04);

    let spec = null;

    if (glyphKind === 'src_video') {
      g.add(mkBox(2.2, 1.35, 0.62, active ? 0x0369a1 : 0x1e293b, active ? 0x38bdf8 : 0x475569));
      const clapper = mkBox(2.24, 0.28, 0.66, active ? 0xf8fafc : 0x334155, 0x0f172a);
      clapper.position.set(0, 0.78, 0);
      clapper.rotation.z = 0.08;
      g.add(clapper);
      [-0.75, -0.25, 0.25, 0.75].forEach((sx, k) => {
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.29, 0.68), mkMat(k % 2 === 0 ? 0x0f172a : 0x38bdf8));
        stripe.position.set(sx, 0.78 + sx * 0.08, 0);
        stripe.rotation.z = 0.08;
        g.add(stripe);
      });
      const triShape = new THREE.Shape();
      triShape.moveTo(-0.28, -0.34);
      triShape.lineTo(0.42, 0.0);
      triShape.lineTo(-0.28, 0.34);
      triShape.closePath();
      const triGeo = new THREE.ExtrudeGeometry(triShape, { depth: 0.14, bevelEnabled: false });
      const playMesh = new THREE.Mesh(triGeo, new THREE.MeshBasicMaterial({ color: active ? 0xffffff : 0x64748b }));
      playMesh.position.set(-0.04, -0.04, 0.32);
      g.add(playMesh);
      [-0.55, 0.55].forEach(rx => {
        const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.18, 16), mkMat(active ? 0x38bdf8 : 0x475569));
        reel.rotation.x = Math.PI / 2;
        reel.position.set(rx, 0.96, -0.22);
        g.add(reel);
      });
      spec = { topY: 1.25, botY: -0.75, frontZ: 0.45, pw: 2.35 };
    } else if (glyphKind === 'src_rtsp' || glyphKind === 'src_stream') {
      const camBody = mkBox(1.55, 0.78, 0.85, active ? 0x0284c7 : 0x1e293b, 0x7dd3fc);
      camBody.position.set(-0.15, 0.15, 0);
      g.add(camBody);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.55, 16), mkMat(active ? 0x0f172a : 0x334155));
      lens.rotation.z = -Math.PI / 2;
      lens.position.set(0.82, 0.15, 0);
      g.add(lens);
      const recDot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), new THREE.MeshBasicMaterial({ color: active ? 0xef4444 : 0x475569 }));
      recDot.position.set(-0.55, 0.42, 0.46);
      g.add(recDot);
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.65, 8), mkMat(0x94a3b8));
      ant.position.set(-0.45, 0.82, -0.15);
      g.add(ant);
      [0.32, 0.54, 0.76].forEach(r => {
        const arc = new THREE.Mesh(new THREE.TorusGeometry(r, 0.04, 8, 20, Math.PI * 0.75), new THREE.MeshBasicMaterial({ color: active ? 0x38bdf8 : 0x475569 }));
        arc.position.set(0.75, 0.45, 0);
        arc.rotation.z = -Math.PI * 0.2;
        g.add(arc);
      });
      spec = { topY: 1.18, botY: -0.45, frontZ: 0.45, pw: 2.35 };
    } else if (glyphKind === 'src_image') {
      g.add(mkBox(2.05, 1.48, 0.24, active ? 0x1e293b : 0x0f172a, active ? 0x38bdf8 : 0x475569));
      const sky = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.18, 0.26), mkMat(active ? 0x0284c7 : 0x1e293b, 0.15));
      g.add(sky);
      const m1 = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.68, 4), mkMat(active ? 0x10b981 : 0x334155));
      m1.rotation.y = Math.PI / 4;
      m1.position.set(-0.28, -0.22, 0.12);
      const m2 = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.52, 4), mkMat(active ? 0x34d399 : 0x475569));
      m2.rotation.y = Math.PI / 4;
      m2.position.set(0.26, -0.28, 0.12);
      const sun = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), new THREE.MeshBasicMaterial({ color: active ? 0xfbbf24 : 0x475569 }));
      sun.position.set(0.42, 0.28, 0.14);
      g.add(m1, m2, sun);
      spec = { topY: 0.85, botY: -0.78, frontZ: 0.24, pw: 2.35 };
    } else if (glyphKind === 'src_imagedir') {
      const backPlate = mkBox(2.15, 1.35, 0.18, active ? 0xb45309 : 0x1e293b, 0xfbbf24);
      backPlate.position.set(0, 0.05, -0.22);
      const tab = mkBox(0.85, 0.26, 0.18, active ? 0xf59e0b : 0x334155, 0xfde047);
      tab.position.set(-0.65, 0.82, -0.22);
      g.add(backPlate, tab);
      [-0.36, 0.04, 0.44].forEach((px, idx) => {
        const card = mkBox(0.75, 0.96, 0.08, active ? 0x38bdf8 : 0x334155, 0xe0f2fe);
        card.position.set(px, 0.25 + idx * 0.08, -0.06 + idx * 0.08);
        card.rotation.z = (idx - 1) * -0.14;
        g.add(card);
      });
      const frontPocket = mkBox(2.22, 0.96, 0.22, active ? 0xd97706 : 0x1e293b, 0xfbbf24);
      frontPocket.position.set(0, -0.18, 0.24);
      frontPocket.rotation.x = 0.14;
      g.add(frontPocket);
      spec = { topY: 0.98, botY: -0.72, frontZ: 0.42, pw: 2.35 };
    } else if (glyphKind === 'src_raw' || glyphKind === 'ref_doc') {
      const docShape = new THREE.Shape();
      docShape.moveTo(-0.88, -0.95);
      docShape.lineTo(0.88, -0.95);
      docShape.lineTo(0.88, 0.48);
      docShape.lineTo(0.42, 0.95);
      docShape.lineTo(-0.88, 0.95);
      docShape.closePath();
      const docGeo = new THREE.ExtrudeGeometry(docShape, { depth: 0.26, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 });
      docGeo.translate(0, 0, -0.13);
      const docCol = glyphKind === 'ref_doc' ? 0x0ea5e9 : (active ? 0x0284c7 : 0x1e293b);
      const docMesh = new THREE.Mesh(docGeo, mkMat(docCol, 0.14));
      docMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(docGeo), new THREE.LineBasicMaterial({ color: active ? 0x7dd3fc : 0x475569 })));
      g.add(docMesh);
      const flap = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.30), mkMat(active ? 0xbae6fd : 0x334155));
      flap.position.set(0.60, 0.67, 0.02);
      flap.rotation.z = Math.PI / 4;
      flap.scale.set(0.7, 0.7, 1);
      g.add(flap);
      [0xf8fafc, 0x38bdf8, 0x10b981].forEach((barCol, bi) => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.18, 0.08), new THREE.MeshBasicMaterial({ color: active ? barCol : 0x475569 }));
        bar.position.set(-0.08, 0.32 - bi * 0.38, 0.17);
        g.add(bar);
      });
      if (glyphKind === 'ref_doc') {
        const clampL = mkBox(0.24, 2.25, 0.75, 0xf59e0b, 0xfef08a, 0.90);
        clampL.position.set(-1.35, 0, 0);
        const clampR = mkBox(0.24, 2.25, 0.75, 0xf59e0b, 0xfef08a, 0.90);
        clampR.position.set(1.35, 0, 0);
        g.add(clampL, clampR);
      }
      spec = { topY: 1.05, botY: -0.98, frontZ: 0.35, pw: glyphKind === 'ref_doc' ? 3.2 : 2.35 };
    } else if (glyphKind === 'src_gen_clock') {
      const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.24, 24), mkMat(active ? 0x0ea5e9 : 0x1e293b));
      dial.rotation.x = Math.PI / 2;
      const hHand = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.45, 0.08), new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
      hHand.position.set(0, 0.18, 0.16);
      const mHand = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 0.08), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      mHand.position.set(0.18, 0, 0.16);
      g.add(dial, hHand, mHand);
      spec = { topY: 0.95, botY: -0.95, frontZ: 0.24, pw: 2.35 };
    } else if (glyphKind === 'worker_recorder') {
      const base = mkBox(W * 0.88, H * 0.46, D * 0.76, 0x1d4ed8, 0x93c5fd);
      base.position.set(0, -0.25, 0);
      const funnel = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 0.55, 0.95, 6), mkMat(0x2563eb, 0.18));
      funnel.position.set(0, 0.52, 0);
      g.add(base, funnel);
      [-0.35, 0.35].forEach(pz => {
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.72, 10), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
        cap.rotation.z = Math.PI / 2;
        cap.position.set(0.85, -0.25, pz);
        g.add(cap);
      });
      gears.push(addDataflowGear(g, 0.42, -0.55, 0.48, D * 0.42, 0x60a5fa, active));
      spec = { topY: 1.05, botY: -0.82, frontZ: D * 0.45, pw: W * 0.85 };
    } else if (glyphKind === 'worker_decode_hw' || glyphKind === 'worker_decode_sw' || glyphKind === 'worker_generic') {
      const isHw = glyphKind !== 'worker_decode_sw';
      const chassis = mkBox(W * 0.9, H * 0.55, D * 0.84, isHw ? 0x1e40af : 0x334155, isHw ? 0x38bdf8 : 0x94a3b8);
      chassis.position.set(0, -0.18, 0);
      const chip = mkBox(W * 0.54, 0.45, D * 0.52, isHw ? 0x0284c7 : 0x475569, isHw ? 0x7dd3fc : 0xcbd5e1);
      chip.position.set(-0.22, 0.45, 0);
      g.add(chassis, chip);
      for (let fi = -2; fi <= 2; fi++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.32, D * 0.46), mkMat(isHw ? 0x38bdf8 : 0x94a3b8));
        fin.position.set(-0.22 + fi * 0.28, 0.82, 0);
        g.add(fin);
      }
      gears.push(addDataflowGear(g, 0.50, W * 0.28, 0.42, D * 0.28, isHw ? 0x38bdf8 : 0xcbd5e1, active));
      if (isHw) gears.push(addDataflowGear(g, 0.34, W * 0.28 - 0.72, 0.74, D * 0.28, 0x60a5fa, active));
      if (Array.isArray(o.ports) && o.ports.length) {
        o.ports.forEach((pCol, pi) => {
          const pz = (pi - (o.ports.length - 1) * 0.5) * 1.1;
          const port = mkBox(0.45, 0.36, 0.45, pCol || (pi === 0 ? 0xf59e0b : 0x10b981), 0xf8fafc, 0.95);
          port.position.set(W * 0.48, -0.12, pz);
          g.add(port);
        });
      }
      spec = { topY: 1.05, botY: -0.78, frontZ: D * 0.45, pw: W * 0.86 };
    } else if (glyphKind === 'worker_encode') {
      const anvil = mkBox(W * 0.9, 0.55, D * 0.84, 0x92400e, 0xfbbf24);
      anvil.position.set(0, -0.35, 0);
      const topJaw = mkBox(W * 0.76, 0.45, D * 0.72, 0xd97706, 0xfde047);
      topJaw.position.set(0, 0.48, 0);
      g.add(anvil, topJaw);
      [-0.8, 0.8].forEach(px => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.95, 10), mkMat(0xf59e0b));
        post.position.set(px, 0.08, D * 0.28);
        g.add(post);
      });
      gears.push(addDataflowGear(g, 0.44, 0, 0.12, D * 0.44, 0xfbbf24, active));
      spec = { topY: 0.82, botY: -0.68, frontZ: D * 0.45, pw: W * 0.86 };
    } else if (glyphKind === 'conn_1to1' || glyphKind === 'conn_1ton' || glyphKind === 'conn_existing' || glyphKind === 'conn_file') {
      const mainCol = glyphKind === 'conn_existing' ? 0xf59e0b : 0x0ea5e9;
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, W * 0.62, 18), mkMat(mainCol, 0.18));
      hub.rotation.z = Math.PI / 2;
      g.add(hub);
      [-W * 0.30, W * 0.30].forEach(fx => {
        const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.22, 18), mkMat(0xbae6fd));
        flange.rotation.z = Math.PI / 2;
        flange.position.set(fx, 0, 0);
        g.add(flange);
      });
      if (glyphKind === 'conn_1ton') {
        [-0.65, 0.65].forEach(rz => {
          const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 1.35, 12), mkMat(0x38bdf8));
          branch.rotation.z = Math.PI / 2;
          branch.rotation.y = rz > 0 ? -0.45 : 0.45;
          branch.position.set(0.75, 0, rz * 0.72);
          g.add(branch);
        });
      } else if (glyphKind === 'conn_existing') {
        const arch = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.12, 10, 20, Math.PI), mkMat(0xfde047));
        arch.position.set(0, 0.32, 0);
        g.add(arch);
      }
      const gateRing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.08, 8, 20), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      gateRing.rotation.y = Math.PI / 2;
      g.add(gateRing);
      spec = { topY: 1.0, botY: -0.78, frontZ: 0.78, pw: Math.max(2.5, W * 0.8) };
    } else if (glyphKind === 'comparator') {
      const ped = mkBox(W * 0.62, 0.36, D * 0.62, 0x581c87, 0xc084fc);
      ped.position.set(0, -0.58, 0);
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.45, 12), mkMat(0x9333ea));
      pillar.position.set(0, 0.12, 0);
      const beam = mkBox(W * 0.88, 0.16, 0.24, 0xc084fc, 0xf3e8ff);
      beam.position.set(0, 0.72, 0);
      g.add(ped, pillar, beam);
      [-W * 0.36, W * 0.36].forEach((px, pi) => {
        const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.42, 0.16, 16), mkMat(pi === 0 ? 0x38bdf8 : 0xf59e0b));
        pan.position.set(px, 0.25, 0);
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.48, 8), mkMat(0xe2e8f0));
        rod.position.set(px, 0.48, 0);
        g.add(pan, rod);
      });
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), new THREE.MeshBasicMaterial({ color: 0xe879f9 }));
      gem.position.set(0, 1.12, 0);
      g.add(gem);
      spec = { topY: 1.38, botY: -0.78, frontZ: D * 0.38, pw: W * 0.82 };
    } else if (glyphKind === 'display') {
      const standBase = mkBox(1.4, 0.18, 1.0, 0x064e3b, 0x34d399);
      standBase.position.set(0, -0.72, 0);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.65, 10), mkMat(0x10b981));
      neck.position.set(0, -0.35, -0.1);
      const bezel = mkBox(2.65, 1.48, 0.22, 0x0f172a, 0x34d399);
      bezel.position.set(0, 0.35, 0);
      const screen = new THREE.Mesh(new THREE.BoxGeometry(2.38, 1.24, 0.24), new THREE.MeshBasicMaterial({ color: 0x059669 }));
      screen.position.set(0, 0.35, 0.02);
      g.add(standBase, neck, bezel, screen);
      spec = { topY: 1.15, botY: -0.82, frontZ: 0.35, pw: 2.5 };
    } else if (glyphKind === 'save') {
      const disk = mkBox(1.85, 1.85, 0.34, 0x0f766e, 0x5eead4);
      const shutter = mkBox(0.95, 0.56, 0.38, 0xcbd5e1, 0xf8fafc);
      shutter.position.set(-0.1, 0.58, 0);
      const labelArea = mkBox(1.32, 0.72, 0.38, 0xf8fafc, 0x14b8a6);
      labelArea.position.set(0, -0.38, 0);
      g.add(disk, shutter, labelArea);
      spec = { topY: 0.98, botY: -0.95, frontZ: 0.35, pw: 2.35 };
    } else if (glyphKind === 'npu') {
      const base = mkBox(2.0, 0.35, 1.6, 0x4c1d95, 0xa78bfa);
      base.position.set(0, -0.55, 0);
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 1), mkMat(0x8b5cf6, 0.28));
      core.position.set(0, 0.28, 0);
      g.add(base, core);
      [[-0.75, -0.55], [0.75, -0.55], [-0.75, 0.55], [0.75, 0.55]].forEach(([px, pz]) => {
        const pin = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), new THREE.MeshBasicMaterial({ color: 0xc4b5fd }));
        pin.position.set(px, -0.25, pz);
        g.add(pin);
      });
      spec = { topY: 1.0, botY: -0.75, frontZ: 0.85, pw: 2.35 };
    } else if (glyphKind === 'preview') {
      const win = mkBox(2.3, 1.48, 0.26, 0x0e7490, 0x22d3ee);
      const bar = mkBox(2.3, 0.28, 0.30, 0x164e63, 0x67e8f9);
      bar.position.set(0, 0.58, 0);
      g.add(win, bar);
      spec = { topY: 0.85, botY: -0.78, frontZ: 0.32, pw: 2.35 };
    } else if (glyphKind === 'queue_strip') {
      const railW = Math.max(W, 4.4);
      const rail = mkBox(railW, 0.24, 1.55, 0x0c4a6e, 0x38bdf8, 0.92);
      rail.position.set(0, -0.45, 0);
      g.add(rail);
      for (let qi = -1.5; qi <= 1.51; qi += 1.0) {
        const card = mkBox(0.32, 0.98, 1.24, 0x0284c7, 0x7dd3fc, 0.92);
        card.position.set(qi * 0.96, 0.16, 0);
        g.add(card);
      }
      const dirBar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, railW * 0.78, 10), new THREE.MeshBasicMaterial({ color: 0xa855f7 }));
      dirBar.rotation.z = Math.PI / 2;
      dirBar.position.set(0, 0.78, 0);
      const dirHead = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.42, 10), new THREE.MeshBasicMaterial({ color: 0xe879f9 }));
      dirHead.rotation.z = -Math.PI / 2;
      dirHead.position.set(railW * 0.41, 0.78, 0);
      g.add(dirBar, dirHead);
      spec = { topY: 1.02, botY: -0.68, frontZ: 0.85, pw: Math.max(3.0, railW * 0.72) };
    } else if (glyphKind === 'noop_empty') {
      const geo = new THREE.BoxGeometry(W, H, D);
      const cage = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.08, depthWrite: false }));
      cage.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 })));
      const arrow = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, W * 0.72, 12), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      arrow.rotation.z = Math.PI / 2;
      const head = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.55, 12), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      head.rotation.z = -Math.PI / 2;
      head.position.set(W * 0.38, 0, 0);
      g.add(cage, arrow, head);
      spec = { topY: H * 0.52, botY: -H * 0.52, frontZ: D * 0.52, pw: 3.1 };
    } else if (glyphKind === 'lock_gate') {
      const col = colorHex || 0xf59e0b;
      const body = mkBox(1.55, 1.15, 1.05, 0x78350f, col);
      body.position.set(0, -0.18, 0);
      const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.13, 10, 22, Math.PI), mkMat(0xfde047, 0.25));
      shackle.position.set(0, 0.40, 0);
      const keyCore = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.16, 12), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
      keyCore.rotation.x = Math.PI / 2;
      keyCore.position.set(0, -0.18, 0);
      g.add(body, shackle, keyCore);
      spec = { topY: 1.05, botY: -0.78, frontZ: 0.65, pw: 2.55 };
    } else if (glyphKind === 'state_node') {
      const col = colorHex || 0x0284c7;
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.38, 0.42, 8), mkMat(0x0f172a, 0.14));
      ped.position.set(0, -0.45, 0);
      const collar = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.08, 8, 24), new THREE.MeshBasicMaterial({ color: col }));
      collar.rotation.x = Math.PI / 2;
      collar.position.set(0, -0.22, 0);
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.96, 0.68, 8), mkMat(col, 0.28));
      core.position.set(0, 0.14, 0);
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), new THREE.MeshBasicMaterial({ color: o.gemColor || col }));
      gem.position.set(0, 0.82, 0);
      g.add(ped, collar, core, gem);
      spec = { topY: 1.15, botY: -0.70, frontZ: 1.25, pw: 2.65 };
    } else {
      const col = colorHex || 0x059669;
      const diskBase = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.56, 0.45, 8), mkMat(col, 0.14));
      diskBase.position.set(0, -0.52, 0);
      const colTower = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.82, 1.05, 8), mkMat(col, 0.18));
      colTower.position.set(0, 0.18, 0);
      const ringHalo = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.10, 10, 24), new THREE.MeshBasicMaterial({ color: 0x34d399 }));
      ringHalo.rotation.x = Math.PI / 2;
      ringHalo.position.set(0, 0.25, 0);
      g.add(diskBase, colTower, ringHalo);
      spec = { topY: 0.85, botY: -0.78, frontZ: 1.45, pw: 2.8 };
    }

    if (o.pos) g.position.set(o.pos[0], o.pos[1], o.pos[2]);
    if (o.title) {
      addDataflowFrontNameplate(g, spec.pw, spec.botY, spec.frontZ, o.title, o.sub || '', colorHex, active);
    }
    return { group: g, topY: spec.topY, botY: spec.botY, frontZ: spec.frontZ, pw: spec.pw, animatedGears: gears, id };
  }

  function buildDataflowPoolTray3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const id = o.id || 'pool';
    const cols = Math.max(2, o.cols || 5);
    const size = Array.isArray(o.size) ? o.size : [3.6, 2.4, 2.4];
    const tableW = Math.max(size[0], 3.85);
    const tableH = 0.62;
    const tableD = Math.max(size[2] * 0.82, 1.68);
    const poolColor = o.colorHex !== undefined ? o.colorHex : (id.indexOf('packet') >= 0 ? 0x3b82f6 : (id.indexOf('encode') >= 0 ? 0xea580c : 0xd97706));
    const tokenShape = o.tokenShape || ((id.indexOf('packet') >= 0 || id.indexOf('encode') >= 0) ? 'packet' : 'frame');

    const group = new THREE.Group();
    if (o.pos) group.position.set(o.pos[0], o.pos[1], o.pos[2]);

    const tray = makeEdgesBox(tableW, 0.14, tableD, 0x0f172a, poolColor, 0.94, 0.16);
    tray.position.set(0, -tableH * 0.42, 0);
    group.add(tray);

    const hdr = makeEdgesBox(tableW, 0.22, 0.22, poolColor, 0xfef08a, 0.95, 0.30);
    hdr.position.set(0, 0.36, -tableD * 0.44);
    group.add(hdr);

    const cellW = (tableW - 0.24) / cols;
    const slots = [];
    for (let c = 0; c < cols; c++) {
      const cx = -tableW * 0.5 + 0.12 + (c + 0.5) * cellW;
      const cellRim = makeEdgesBox(cellW * 0.92, 0.50, tableD * 0.78, 0x1e293b, 0x64748b, 0.22, 0.06);
      cellRim.position.set(cx, 0.0, 0.04);
      group.add(cellRim);

      let tokenGeo;
      if (tokenShape === 'packet') {
        tokenGeo = new THREE.CylinderGeometry(cellW * 0.28, cellW * 0.28, tableD * 0.54, 12);
        tokenGeo.rotateX(Math.PI / 2);
      } else {
        tokenGeo = new THREE.BoxGeometry(cellW * 0.72, 0.36, tableD * 0.60);
      }
      const token = new THREE.Mesh(
        tokenGeo,
        new THREE.MeshStandardMaterial({ color: 0x64748b, emissive: 0x0f172a, emissiveIntensity: 0.12, roughness: 0.35 })
      );
      token.position.set(cx, 0.02, 0.04);
      token.add(new THREE.LineSegments(
        new THREE.EdgesGeometry(tokenGeo),
        new THREE.LineBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.55 })
      ));
      group.add(token);
      slots.push({ mesh: token, idx: c });
    }

    const title = o.title || id;
    const sub = o.sub || '';
    addDataflowFrontNameplate(group, Math.min(3.35, tableW * 0.92), -0.45, tableD * 0.48, `📊 ${title} [1×${cols}表]`, sub, poolColor, true);

    if (parentGroup) parentGroup.add(group);
    if (typeof addLabelFn === 'function') {
      const labelSide = o.labelSide !== undefined ? o.labelSide : -1;
      const topY = 0.55, botY = -0.62;
      addLabelFn(group, `📊 ${title} [1×${cols}]\n${String(sub).split('\n')[0]}`, 't4-layer-tag pool-label', o.meta || { title, desc: sub }, {
        nodeId: id,
        labelSide,
        topY,
        botY
      });
    }
    return { group, slots, topY: 0.55, botY: -0.62, cols };
  }

  function buildDataflowBoundaryBox3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const center = o.center || [0, 0, 0];
    const size = o.size || [10, 5, 6];
    const edgeColor = o.edgeColor !== undefined ? o.edgeColor : 0xc084fc;
    const geo = new THREE.BoxGeometry(size[0], size[1], size[2]);
    const mat = new THREE.MeshBasicMaterial({ color: 0x0d1b36, transparent: true, opacity: 0.18, depthWrite: false });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(center[0], center[1], center[2]);
    mesh.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(geo),
      new THREE.LineBasicMaterial({ color: edgeColor, transparent: true, opacity: 0.82 })
    ));
    if (parentGroup) parentGroup.add(mesh);
    if (typeof addLabelFn === 'function') {
      addLabelFn(mesh, `📦 ${o.title || o.id || 'Zone'}\n${o.sub || ''}`, 'zone-label', o.meta || { title: o.title, desc: o.sub }, {
        nodeId: o.id || 'zone',
        isZone: true,
        anchorWorldDirect: new THREE.Vector3(center[0], center[1] + size[1] / 2, center[2] - size[2] / 2),
        labelWorld: new THREE.Vector3(center[0], center[1] + size[1] / 2 + 1.35, center[2] - size[2] / 2)
      });
    }
    return mesh;
  }

  function buildDataflowPipe3D(parentGroup, cfg) {
    const o = cfg || {};
    const pts = (o.points || []).map(p => (p instanceof THREE.Vector3 ? p : new THREE.Vector3(p[0], p[1], p[2])));
    if (pts.length < 2) return { tube: null, particles: [] };
    const colorHex = o.colorHex !== undefined ? o.colorHex : 0x38bdf8;
    const speed = o.speed !== undefined ? o.speed : 0.42;
    const particleCount = o.particleCount !== undefined ? o.particleCount : 2;
    const dashed = !!o.dashed;

    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 36, dashed ? 0.08 : 0.10, 8, false),
      new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: dashed ? 0.35 : 0.58 })
    );
    if (parentGroup) parentGroup.add(tube);

    const particles = [];
    for (let i = 0; i < particleCount; i++) {
      const pMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.20, 10, 10),
        new THREE.MeshBasicMaterial({ color: colorHex })
      );
      if (parentGroup) parentGroup.add(pMesh);
      particles.push({ curve, particleMesh: pMesh, speed, offset: i / Math.max(1, particleCount) });
    }
    return { tube, particles };
  }

  function buildMatureDataflowRoleTopology3D(parentGroup, cfg, registerLabelFn) {
    const o = cfg || {};
    const root = new THREE.Group();
    if (parentGroup) parentGroup.add(root);

    const interactiveMeshes = [];
    const interactiveGroups = [];
    const poolSlotGroups = [];
    const animatedGears = [];
    const flowCurves = [];

    function registerInteractive(id, group, active) {
      const mats = [];
      group.traverse(obj => {
        if (obj.isMesh && !obj.userData.isNameplate) {
          obj.userData.nodeId = id;
          obj.userData.active = active !== false;
          interactiveMeshes.push(obj);
          const list = Array.isArray(obj.material) ? obj.material : [obj.material];
          list.forEach(m => {
            if (m && m.emissive && m.userData._baseEmissive === undefined) {
              m.userData._baseEmissive = m.emissive.getHex();
              m.userData._baseEmissiveIntensity = m.emissiveIntensity !== undefined ? m.emissiveIntensity : 0.15;
              mats.push(m);
            }
          });
        }
      });
      interactiveGroups.push({ id, group, mats, active: active !== false });
    }

    function emitLabel(id, mesh, title, sub, extraCls, opts) {
      if (typeof registerLabelFn !== 'function') return;
      registerLabelFn(Object.assign({ id, mesh, title, sub, extraCls }, opts || {}));
    }

    // 1. Boundary Containers
    (o.boundaries || []).forEach(b => {
      const mesh = buildDataflowBoundaryBox3D(root, b, null);
      const center = b.center || [0, 0, 0];
      const size = b.size || [10, 5, 6];
      emitLabel(b.id, null, `📦 ${b.title}`, b.sub || '', 'zone-label', {
        isZone: true,
        anchorWorldDirect: new THREE.Vector3(center[0], center[1] + size[1] / 2, center[2] - size[2] / 2),
        labelWorld: new THREE.Vector3(center[0], center[1] + size[1] / 2 + 1.35, center[2] - size[2] / 2)
      });
      if (b.meta) mesh.userData.meta = b.meta;
    });

    // 1b. Optional Control-vs-Data Plane Dividers (Dimension F: Zero-Copy Domain Split)
    (o.planes || []).forEach(pl => {
      const pw = pl.width || 28;
      const pd = pl.depth || 12;
      const pCol = pl.colorHex !== undefined ? pl.colorHex : 0x38bdf8;
      const slab = makeEdgesBox(pw, 0.12, pd, pCol, pCol, 0.14, 0.18);
      slab.position.set(pl.x || 0, pl.y || 0, pl.z || 0);
      root.add(slab);
      const ax = pl.labelX !== undefined ? pl.labelX : ((pl.x || 0) - pw * 0.36);
      const ay = pl.labelY !== undefined ? pl.labelY : (pl.y || 0);
      const az = pl.labelZ !== undefined ? pl.labelZ : ((pl.z || 0) - pd * 0.45);
      emitLabel(pl.id || 'plane', null, pl.title || 'Plane Boundary', pl.sub || '', 'zone-label', {
        isZone: true,
        anchorWorldDirect: new THREE.Vector3(ax, ay, az),
        labelWorld: new THREE.Vector3(ax, ay + 1.15, az)
      });
    });

    // 2. External Physical / Protocol Sources
    (o.sources || []).forEach(s => {
      const isOn = s.active !== false;
      const res = buildDataflowRoleGlyph3D({
        id: s.id,
        glyphKind: s.glyphKind || s.id,
        title: s.title,
        sub: s.sub,
        pos: s.pos,
        size: s.size || [2.4, 1.35, 1.4],
        colorHex: isOn ? (s.colorHex !== undefined ? s.colorHex : 0x0284c7) : 0x334155,
        active: isOn
      });
      root.add(res.group);
      registerInteractive(s.id, res.group, isOn);
      if (isOn) {
        emitLabel(s.id, res.group, s.title, s.sub || '', '', {
          labelSide: s.labelSide !== undefined ? s.labelSide : (s.pos && s.pos[1] > 0 ? 1 : -1),
          topY: res.topY,
          botY: res.botY,
          pos: s.pos
        });
        if (s.targetPt) {
          const sx = s.pos[0] + 1.35;
          const sy = s.pos[1];
          const sz = s.pos[2];
          const tp = s.targetPt;
          const pRes = buildDataflowPipe3D(root, {
            points: [[sx, sy, sz], [(sx + tp[0]) * 0.5, (sy + tp[1]) * 0.5, (sz + tp[2]) * 0.5], tp],
            colorHex: s.pipeColor !== undefined ? s.pipeColor : 0x38bdf8,
            speed: 0.42,
            particleCount: 2
          });
          pRes.particles.forEach(p => flowCurves.push(p));
        }
      }
    });

    // 3. Processing / Pool / Connector / Comparator / Sink Roles
    (o.roles || []).forEach(r => {
      if (r.kind === 'pool') {
        const pRes = buildDataflowPoolTray3D(root, r, null);
        poolSlotGroups.push(pRes.slots);
        registerInteractive(r.id, pRes.group, true);
        emitLabel(r.id, pRes.group, `📊 ${r.title} [1×${pRes.slots.length}]`, r.sub || '', 'pool-label', {
          labelSide: r.labelSide !== undefined ? r.labelSide : -1,
          topY: pRes.topY,
          botY: pRes.botY,
          pos: r.pos
        });
      } else {
        const isOn = r.active !== false;
        const res = buildDataflowRoleGlyph3D(r);
        root.add(res.group);
        res.animatedGears.forEach(gg => animatedGears.push(gg));
        registerInteractive(r.id, res.group, isOn);
        if (isOn) {
          emitLabel(r.id, res.group, r.title, r.sub || '', r.extraClass || '', {
            labelSide: r.labelSide !== undefined ? r.labelSide : 1,
            topY: res.topY,
            botY: res.botY,
            pos: r.pos
          });
        }
      }
    });

    // 4. Dataflow Pipes
    (o.pipes || []).forEach(p => {
      const pRes = buildDataflowPipe3D(root, p);
      pRes.particles.forEach(pt => flowCurves.push(pt));
    });

    function syncBeat(focusIds, beatIdx) {
      const focusSet = focusIds instanceof Set ? focusIds : new Set(focusIds || []);
      const bIdx = beatIdx || 0;
      interactiveGroups.forEach(item => {
        if (!item.active) return;
        const isFocused = focusSet.has(item.id);
        item.mats.forEach(m => {
          const base = m.userData._baseEmissive !== undefined ? m.userData._baseEmissive : 0x000000;
          const baseInt = m.userData._baseEmissiveIntensity !== undefined ? m.userData._baseEmissiveIntensity : 0.14;
          m.emissive.setHex(isFocused ? 0x78350f : base);
          m.emissiveIntensity = isFocused ? 0.68 : baseInt;
        });
      });
      poolSlotGroups.forEach(slots => {
        const n = slots.length;
        slots.forEach(slot => {
          const phase = (slot.idx - bIdx + n * 4) % n;
          if (phase === 0) slot.mesh.material.color.setHex(0xf59e0b);      // FILLING
          else if (phase === 1) slot.mesh.material.color.setHex(0x10b981); // FILLED
          else if (phase === 2) slot.mesh.material.color.setHex(0x38bdf8); // CONSUMED
          else slot.mesh.material.color.setHex(0x475569);                  // IDLE
        });
      });
    }

    function stepAnim(nowSec) {
      flowCurves.forEach(fc => {
        fc.particleMesh.position.copy(fc.curve.getPointAt((nowSec * fc.speed + fc.offset) % 1.0));
      });
      animatedGears.forEach((gear, gi) => {
        gear.rotation.z = nowSec * (gi % 2 === 0 ? 1.4 : -1.4);
      });
    }

    return {
      group: root,
      interactiveMeshes,
      interactiveGroups,
      poolSlotGroups,
      animatedGears,
      flowCurves,
      syncBeat,
      stepAnim
    };
  }

  // =====================================================================
  // M18: ConcurrencyLockSwimlane3D — Orthogonal Dimension A
  // Renders parallel OS Thread / IRQ Swimlanes, Lock-Order & Condvar Gates,
  // and Barrier synchronization edges without code-line clutter.
  // =====================================================================
  function buildMatureConcurrencyLockSwimlane3D(parentGroup, cfg, registerLabelFn) {
    const o = cfg || {};
    const swimlanes = Array.isArray(o.swimlanes) ? o.swimlanes : [];
    const roles = [];
    const planes = [];
    const laneLen = o.laneWidth || 30;

    swimlanes.forEach(lane => {
      const lCol = lane.colorHex !== undefined ? lane.colorHex : 0x38bdf8;
      const w = lane.width || laneLen;
      const cx = lane.cx !== undefined ? lane.cx : 0;
      const y = lane.y || 0;
      const z = lane.z || 0;
      const d = lane.depth || 3.4;
      planes.push({
        id: lane.id,
        x: cx,
        y,
        z,
        width: w,
        depth: d,
        title: `🧵 ${lane.title}`,
        sub: lane.sub || '',
        colorHex: lCol,
        labelX: cx - w * 0.5 - 1.2,
        labelY: y + 0.1,
        labelZ: z
      });
    });

    (o.nodes || []).forEach(n => roles.push(n));
    (o.locks || []).forEach(lk => {
      roles.push(Object.assign({
        glyphKind: 'lock_gate',
        colorHex: lk.colorHex !== undefined ? lk.colorHex : 0xf59e0b,
        labelSide: lk.labelSide !== undefined ? lk.labelSide : 1,
        size: [2.4, 1.8, 1.8]
      }, lk));
    });

    return buildMatureDataflowRoleTopology3D(parentGroup, {
      boundaries: [],
      planes,
      sources: [],
      roles,
      pipes: o.pipes || []
    }, registerLabelFn);
  }

  // =====================================================================
  // M19: LifecycleStateMachine3D — Orthogonal Dimension B + E
  // Renders Entity Lifecycle States + Ownership Custody Plaques +
  // Happy / Backpressure-Retry / Fault-Teardown transition arcs.
  // =====================================================================
  function buildMatureLifecycleStateMachine3D(parentGroup, cfg, registerLabelFn) {
    const o = cfg || {};
    const stateColors = {
      normal: 0x0284c7,
      ready: 0x10b981,
      wait: 0xf59e0b,
      fault: 0xf43f5e,
      terminal: 0x64748b
    };
    const roles = (o.states || []).map(st => {
      const col = st.colorHex !== undefined ? st.colorHex : (stateColors[st.stateKind] || 0x0284c7);
      return {
        id: st.id,
        glyphKind: 'state_node',
        title: st.title,
        sub: st.owner ? `Owner: ${st.owner}` : (st.sub || ''),
        pos: st.pos,
        size: [2.8, 1.9, 2.8],
        colorHex: col,
        gemColor: col,
        labelSide: st.labelSide !== undefined ? st.labelSide : 1,
        active: st.active !== false
      };
    });

    return buildMatureDataflowRoleTopology3D(parentGroup, {
      boundaries: o.boundaries || [],
      sources: [],
      roles,
      pipes: o.transitions || o.pipes || []
    }, registerLabelFn);
  }

  global.CodeExplainer3DPrefabs = {
    version: 'v44',
    models: [
      'ChronoCallTree3D',
      'DevtmpfsWoodTree3D',
      'VfsTripleMatrix3D',
      'AnonInodesFops3D',
      'CdevMapProbesRack3D',
      'XArrayDispatchRack3D',
      'LinkedList1DStrip3D',
      'LiveKernelStateShell3D',
      'StructTower3D',
      'Struct2ColCard3D',
      'MakefileBuildTree3D',
      'Cdev4StationModal3D',
      'TimelineCodeBeatSync',
      'FileFunctionWorkbench3D',
      'GenPoolMemory3D',
      'ProcSysFsTree3D',
      'ArrayTableStack3D',
      'ArrayCuboidRack3D',
      'KernelObjectLedger3D',
      'DataflowRoleTopology3D',
      'ConcurrencyLockSwimlane3D',
      'LifecycleStateMachine3D'
    ],
    makeEdgesBox: makeEdgesBox,
    fmtHex4: fmtHex4,
    makeStraightArrow: makeStraightArrow,
    makeOrthoBranch: makeOrthoBranch,
    createDevtmpfsBud: createDevtmpfsBud,
    computeChronoTreeDepths: computeChronoTreeDepths,
    createChronoCallTree3D: createChronoCallTree3D,
    buildCanonicalChronoCallTree3D: buildCanonicalChronoCallTree3D,
    buildCdevMapRow: buildCdevMapRow,
    buildMatureVfsTripleMatrix3D: buildMatureVfsTripleMatrix3D,
    buildMatureCdevMapRack3D: buildMatureCdevMapRack3D,
    buildProbeLinkedList3D: buildProbeLinkedList3D,
    buildMatureXArrayRack3D: buildMatureXArrayRack3D,
    buildMatureAnonInodes3D: buildMatureAnonInodes3D,
    buildMatureLinkedList1D3D: buildMatureLinkedList1D3D,
    buildCrossLibLinkedList3D: buildCrossLibLinkedList3D,
    buildMatureDevtmpfsWoodTree3D: buildMatureDevtmpfsWoodTree3D,
    buildMatureStructTower3D: buildMatureStructTower3D,
    buildMatureGenPoolMemory3D: buildMatureGenPoolMemory3D,
    buildMatureProcSysFsTree3D: buildMatureProcSysFsTree3D,
    buildMatureArrayTable3D: buildMatureArrayTable3D,
    buildMatureArrayCuboidRack3D: buildMatureArrayCuboidRack3D,
    buildMatureKernelObjectLedger3D: buildMatureKernelObjectLedger3D,
    makeDataflowPlaqueTexture: makeDataflowPlaqueTexture,
    addDataflowFrontNameplate: addDataflowFrontNameplate,
    addDataflowGear: addDataflowGear,
    buildDataflowRoleGlyph3D: buildDataflowRoleGlyph3D,
    buildDataflowPoolTray3D: buildDataflowPoolTray3D,
    buildDataflowBoundaryBox3D: buildDataflowBoundaryBox3D,
    buildDataflowPipe3D: buildDataflowPipe3D,
    buildMatureDataflowRoleTopology3D: buildMatureDataflowRoleTopology3D,
    buildMatureConcurrencyLockSwimlane3D: buildMatureConcurrencyLockSwimlane3D,
    buildMatureLifecycleStateMachine3D: buildMatureLifecycleStateMachine3D,
    renderKernelStateShellHtml: renderKernelStateShellHtml,
    mountKernelTreeShell: mountKernelTreeShell,
    computeSafeShellBounds: computeSafeShellBounds,
    createFuncCallChain3D: createFuncCallChain3D,
    ensureCodeVarCss: ensureCodeVarCss,
    buildCodeSymbolTable: buildCodeSymbolTable,
    renderAnnotatedCodeLines: renderAnnotatedCodeLines,
    bindCodeVarTooltip: bindCodeVarTooltip,
    extractCallChainArgsAndVars: extractCallChainArgsAndVars
  };
})(typeof window !== 'undefined' ? window : globalThis);
