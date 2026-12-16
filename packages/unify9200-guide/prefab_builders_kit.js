/**
 * Code Explainer 3D — unify-9200O & OVXLIB/tacocv Prefab Builders Kit (v40 · three@0.147.0 UMD)
 * Canonical 1:1 full-scale architectural prefabs tailored strictly to unify-9200O NPU kernel/user HAL,
 * Linux VFS/chrdev/devtmpfs/anon_inodefs/allocatorList, MMU 40VA, WLFE Wait-Link, and OVX/ta_op.
 *
 * Architectural Contract (Strict Source Fidelity):
 *   Every 3D rack, crossbar, array slot, bitfield, and device node reflects actual structs,
 *   arrays, linked lists, and paths in unify-9200O and libmm/tacocv.
 */
(function (global) {
  'use strict';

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
    const yTop = o.yTop !== undefined ? o.yTop : 11.4;
    const yBot = o.yBot !== undefined ? o.yBot : -10.4;
    const ys = stepDefs.map((s, idx) => {
      if (s.y !== undefined) return s.y;
      if (n === 1) return (yTop + yBot) * 0.5;
      const minSpan = o.minSpan !== undefined ? o.minSpan : 8.0;
      const maxSpan = Math.max(2.0, yTop - yBot);
      const span = Math.min(maxSpan, Math.max(minSpan, (n - 1) * (o.stepPitch || 3.1)));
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
    const defaultHdrY = (o.yTop !== undefined && !isLeftOrigin) ? (maxY + 1.1) : Math.max(15.6, maxY + 2.2);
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

    // Backing panel stays cleanly below header boxes (y=-0.45, h=12.8 -> top=+5.95)
    const back = makeEdgesBox(13.4, 12.8, 0.28, 0x0b1528, 0x1e3a5f, 1.0, 0.42);
    back.position.set(0, -0.45, -0.42);
    g.add(back);

    // Exact Top Layer Ownership Brackets (raised to y = +10.1 so open() file#1 clears 列3!)
    const clsReady = st.stage !== 'none';
    const hasFile = st.stage === 'fops_swapped';
    const staticBracket = makeEdgesBox(7.4, 0.24, 0.28, clsReady ? 0x0284c7 : 0x1e293b, clsReady ? 0x7dd3fc : 0x475569, 0.96, 0.48);
    staticBracket.position.set(-2.75, 10.95, 0);
    g.add(staticBracket);
    addLabelFn(staticBracket, clsReady ? 'VFS×devtmpfs\n(dentry*+inode*)' : 'VFS×devtmpfs\n(未create)',
      't4-layer-tag t7-vfs-stat-hdr ' + (st.litClass ? 'active-field' : ''), {
        title: 'VfsTripleMatrix3D · 静态两列 (struct dentry * + struct inode *)',
        structId: 'super_block',
        desc: '1:1 三列立体网格：前两列(struct dentry * + struct inode *)由 devtmpfsd / device_create 静态构建；第3列 struct file * #1 在每次 open("/dev/galcore") 时动态创建并经 chrdev_open() → replace_fops(&driver_fops) 换表！',
        loc: 'drivers/base/devtmpfs.c · fs/inode.c · gc_hal_kernel_driver.c:1038-1076'
      }, { nodeId: 't7_vfs_static_hdr', dy: -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const fileBracket = makeEdgesBox(3.2, 0.24, 0.28, hasFile ? 0x7c3aed : 0x1e293b, hasFile ? 0xc4b5fd : 0x475569, 0.96, hasFile ? 0.48 : 0.22);
    fileBracket.position.set(4.95, 10.95, 0);
    g.add(fileBracket);
    addLabelFn(fileBracket, 'open();\n// 产出 struct file *', 't4-layer-tag file-tag ' + (st.litFile ? 'active-field' : ''), {
      title: 'open() 动态句柄层: chrdev_open() → replace_fops()',
      structId: 'file',
      desc: 'S2 先继承 &def_chr_fops，S3 chrdev_open 按 i_rdev 撞右图 cdev_map 取真 fops，S4 replace_fops 换成真实驱动 const struct file_operations *！',
      loc: 'fs/open.c:932 · fs/char_dev.c:412'
    }, { nodeId: 't7_vfs_file_hdr', dy: -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    // Exact 3 Column Headers (x = [-4.7, 0.0, +4.7], y = +7.55 -> clear between top brackets and rows!)
    const xs = [-4.7, 0.0, 4.7];
    const colHdrs = [
      { lbl: '1: dentry*\n(VFS)',    col: 0x0284c7, edge: 0x7dd3fc },
      { lbl: '2: inode*\n(rdev)',    col: 0xd97706, edge: 0xfcd34d },
      { lbl: '3: file*\n(fops*)',   col: 0x7c3aed, edge: 0xc4b5fd }
    ];
    colHdrs.forEach((ch, ci) => {
      const hm = makeEdgesBox(3.45, 0.42, 0.42, ch.col, ch.edge, 0.95, 0.36);
      hm.position.set(xs[ci], 7.55, 0);
      g.add(hm);
      addLabelFn(hm, ch.lbl, 't4-box', null, {
        nodeId: `t7_vfs_chdr${ci}`, noLeader: true
      });
    });

    if (st.stage === 'none' || st.stage === 'class_only') {
      const ph = makeEdgesBox(10.6, 1.35, 0.36, 0x0f172a, st.stage === 'class_only' ? 0xfbbf24 : 0x64748b, 0.65, 0.32);
      ph.position.set(0, 1.2, 0);
      g.add(ph);
      addLabelFn(ph, st.emptyText || (st.stage === 'class_only'
        ? 'S0: 仍无 /dev/ 节点\n(仅建类或探测中)'
        : 'S0: 尚无 /dev/ 节点\n(等待 class_create / device_create)'),
        't4-cell vfs-empty-lbl ' + (st.stage === 'class_only' ? 'active-field' : 'dim-field'), null, {
          nodeId: 't7_vfs_empty', dy: 2, anchorCfg: { ax: 0, ay: -0.45, az: 0, attach: 'top' }
        });
      return { group: g, dentryAnchorMesh: ph, inodeAnchorMesh: ph, fileAnchorMesh: ph };
    }

    // Exact 5 Canonical Row Positions inside 13.4 x 14.0 Grid Frame
    const rowYs = [4.8, 2.4, 0.0, -2.4, -4.8];
    const focusName = st.focusRow || 'galcore';
    const isDeleted = st.stage === 'deleted';
    const rowDefs = st.rows || [
      { key: 'galcore',       path: '/dev/\ngalcore',       rdev: st.minor || '199:0', active: focusName === 'galcore', present: !isDeleted, delGhost: isDeleted },
      { key: 'galcore-misc',  path: '/dev/\ngalcore (misc)',rdev: '10:dyn', present: !!st.showMiscRow || !!st.allRows || focusName === 'galcore-misc', active: focusName === 'galcore-misc', isMisc: true },
      { key: 'npu1-sub',      path: 'NPU核心#0\n(coreIndex=0)', rdev: '199:0', present: !!st.allRows, active: false },
      { key: 'npu2-sub',      path: 'NPU核心#1\n(coreIndex=1)', rdev: '199:0', present: !!st.allRows, active: false },
      { key: 'mem',           path: '/dev/\nmem (参照)',    rdev: '1:1',   present: !!st.allRows, active: false }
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
          const waitConn = new THREE.Mesh(
            new THREE.BoxGeometry(9.4, 0.05, 0.08),
            new THREE.MeshStandardMaterial({ color: 0x1e293b })
          );
          waitConn.position.set(0, ry, -0.14);
          g.add(waitConn);
          const ghost = makeEdgesBox(10.8, 0.46, 0.24, 0x0f172a, 0x334155, 0.35, 0.14);
          ghost.position.set(0, ry, 0);
          g.add(ghost);
          if (ri === 1) {
            const shortK = String(rw.key || '').slice(0, 14);
            addLabelFn(ghost, `(${shortK}\n未启用)`, 't4-cell dim-field', null, {
              nodeId: `t7_vfs_r${ri}_wait`, dy: 2, anchorCfg: { ax: 0, ay: -0.22, az: 0, attach: 'top' }
            });
          }
        }
        return;
      }

      const conn = new THREE.Mesh(
        new THREE.BoxGeometry(9.4, 0.07, 0.10),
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

      const c0Cls = 't4-cell vfs-cell ' + (isFocus && st.litDentry ? 'active-field' : (isFocus ? 'done-field' : 'dim-field'));
      const c1Cls = 't4-cell vfs-cell ' + (isFocus && st.litInode ? 'active-field' : (isFocus ? 'done-field' : 'dim-field'));
      const c2Cls = 't4-cell vfs-cell ' + (dOpen ? (st.litFile ? 'active-field' : 'done-field') : 'dim-field');

      addLabelFn(dMesh, rw.path, c0Cls + ' vfs-centered', {
        title: `列1: dentry (${rw.key})`, structId: 'dentry',
        desc: 'devtmpfs dentry 只管目录树路径，d_inode 指向列2 inode。', loc: 'drivers/base/devtmpfs.c:219'
      }, { nodeId: `t7_vfs_r${ri}_c0`, noLeader: true });

      addLabelFn(iMesh, `${rw.rdev}\n${dOpen ? 'i_cdev' : 'def_chr'}`, c1Cls + ' vfs-centered', {
        title: `列2: inode (i_rdev=${rw.rdev})`, structId: 'inode',
        desc: 'init_special_inode 写入整数 dev_t 与 &def_chr_fops；首次 open 缓存 i_cdev。', loc: 'fs/inode.c:2336 · fs/char_dev.c:395'
      }, { nodeId: `t7_vfs_r${ri}_c1`, noLeader: true });

      const activeFops = st.fopsLabel || st.fopsName || '&driver_fops';
      const unopenTxt = st.unopenLabel || '&def_chr\n(NULL)';
      const fTxt = rw.isMisc
        ? (dOpen ? '&misc→\ndrv_fops' : (rw.fileTxt || 'misc→drv\n(type=1)'))
        : (dOpen ? `${activeFops}\n[open]` : (isFocus ? unopenTxt : (rw.fileTxt || `${activeFops}`)));
      addLabelFn(fMesh, fTxt, c2Cls + ' vfs-centered', {
        title: `列3: struct file #1 (${rw.key})`, structId: 'file',
        desc: dOpen
          ? 'drv_open() 已由 replace_fops(&driver_fops) 接管，并在 private_data 存入 gcsHAL_PRIVATE_DATA (无 .mmap)。'
          : '尚未 open("/dev/galcore")，未创建打开句柄 struct file。',
        loc: 'fs/char_dev.c · hal/os/linux/kernel/gc_hal_kernel_driver.c:450,919'
      }, { nodeId: `t7_vfs_r${ri}_c2`, noLeader: true });
    });

    return { group: g, dentryAnchorMesh: retDentry || back, inodeAnchorMesh: retInode || back, fileAnchorMesh: retFile || back };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 3: CdevMapProbesRack3D (unify-9200O M199 + M10 + M240 + M1)
  // Chassis 5.0 x 14.0
  // -------------------------------------------------------------------
  function buildMatureCdevMapRack3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : 5.7;
    const cy = o.cy !== undefined ? o.cy : 5.4;
    const sc = o.scale || 1.0;
    const cd = o.state || { mode: 'none', major: 199 };
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(5.0, 12.8, 0.28, 0x0b1528, 0x1e3a5f, 1.0, 0.42);
    back.position.set(0, -0.45, -0.42);
    g.add(back);

    const bracket = makeEdgesBox(4.6, 0.24, 0.28, 0x059669, 0x34d399, 0.96, 0.48);
    bracket.position.set(0, 10.95, 0);
    g.add(bracket);
    addLabelFn(bracket, '字符映射表\n// static struct kobj_map *cdev_map', 't4-layer-tag map-tag', {
      title: 'CdevMapProbesRack3D: static struct kobj_map *cdev_map',
      structId: 'kobj_map',
      desc: 'probes[MAJOR(dev)%255] 只认 dev_t 整数不存路径名！与全局数组 chrdevs[255] (struct char_device_struct *) 严格分离、互不合并；galcore 当 type=0 调用 register_chrdev(199,"galcore",&driver_fops) 向 probes[199] 插入一整段 range=256 共享横条。',
      loc: 'drivers/base/map.c · fs/char_dev.c · gc_hal_kernel_driver.c:1038'
    }, { nodeId: 't7_cdev_hdr', dy: -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const rackHdr = makeEdgesBox(4.1, 0.42, 0.42, 0x1e3a5f, 0x38bdf8, 0.95, 0.42);
    rackHdr.position.set(0, 7.55, 0);
    g.add(rackHdr);
    addLabelFn(rackHdr, 'cdev_map->probes[255]\n// 元素: struct probe *', 't4-box', null, {
      nodeId: 't7_cdev_rackhdr', noLeader: true
    });

    // Row 0: Primary registered major slot at y = +4.80
    let majAnchor = null, majCap = null;
    const primMaj = cd.major || 199;
    if (cd.mode === 'none') {
      majAnchor = makeEdgesBox(4.0, 0.62, 0.72, 0x0f172a, 0x475569, 0.55, 0.2);
      majAnchor.position.set(0, 4.80, 0);
      g.add(majAnchor);
      addLabelFn(majAnchor, `probes[${primMaj}] 0条目`, 't4-cell t7-cdev-cell vfs-centered dim-field', null, {
        nodeId: 't7_cdev_m199_none', noLeader: true
      });
      majCap = majAnchor;
    } else if (cd.mode === 'shared199') {
      const barLit = cd.lit === 'pillar0';
      const bar = makeEdgesBox(4.15, 0.66, 0.72, barLit ? 0xd97706 : 0xfbbf24, barLit ? 0xfde047 : 0xfef08a, 0.96, barLit ? 0.68 : 0.40);
      bar.position.set(0, 4.80, 0);
      g.add(bar);
      addLabelFn(bar, cd.minorLbl || 'M199: &driver_fops\n[0..255共享]', 't4-cell t7-cdev-cell vfs-centered ' + (barLit ? 'active-field' : 'done-field'), {
        title: 'M199: galcore (&driver_fops · 0..255 全段共享)',
        structId: 'cdev',
        desc: 'register_chrdev(199, "galcore", &driver_fops) 向 probes[199] 插入一根 range=256 共享横条（双核 NPU 共用 /dev/galcore）。',
        loc: 'hal/os/linux/kernel/gc_hal_kernel_driver.c:1038'
      }, { nodeId: 't7_cdev_m199', noLeader: true });
      majAnchor = bar;
      majCap = bar;
    } else if (cd.mode === 'reserve') {
      majAnchor = makeEdgesBox(4.0, 0.62, 0.72, 0x451a03, 0xfbbf24, 0.85, 0.42);
      majAnchor.position.set(0, 4.80, 0);
      g.add(majAnchor);
      addLabelFn(majAnchor, cd.reserveTxt || `chrdevs[${primMaj}]占号\n(尚无fops)`, 't4-cell t7-cdev-cell vfs-centered ' + (cd.lit === 'reserve' ? 'active-field' : 'done-field'), {
        title: `chrdevs[${primMaj}] 主设备号占位（尚无 cdev 柱）`, structId: 'char_device_struct',
        desc: cd.reserveLoc ? `__register_chrdev_region(${primMaj},0,256) 先登记主号 ${primMaj}，等待 cdev_add() 插入 probes[${primMaj}] (${cd.reserveLoc})` : `__register_chrdev_region(${primMaj},0,256) 先登记主号 ${primMaj}，随后 cdev_add() 插入 probes[${primMaj}]！`,
        loc: cd.reserveLoc || 'gc_hal_kernel_driver.c:1038'
      }, { nodeId: 't7_cdev_reserve', noLeader: true });
      majCap = majAnchor;
    } else if (cd.mode === 'deleted') {
      majAnchor = makeEdgesBox(4.0, 0.62, 0.72, 0x4c0519, 0xf43f5e, 0.82, 0.48);
      majAnchor.position.set(0, 4.80, 0);
      g.add(majAnchor);
      addLabelFn(majAnchor, cd.delTxt || `- M${primMaj} 已注销`, 't4-cell t7-cdev-cell vfs-centered del-field', null, {
        nodeId: 't7_cdev_del', noLeader: true
      });
      majCap = majAnchor;
    } else {
      const majG = new THREE.Group();
      majG.position.set(0, 4.80, 0);
      g.add(majG);
      const tray = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.22, 0.88), new THREE.MeshStandardMaterial({ color: 0x172554, roughness: 0.5 }));
      tray.position.set(0, -0.26, 0);
      majG.add(tray);

      const cnt = cd.mode === 'pillar1' ? 1 : (cd.pillarCount || 2);
      const pilColors = [0x84cc16, 0x10b981, 0x38bdf8, 0x2dd4bf];
      const pillars = [];
      for (let k = 0; k < cnt; k++) {
        const px = cnt === 1 ? -1.45 : (-1.1 + k * 2.2);
        const isLit = (k === 0 && cd.lit === 'pillar0') || (k === cd.litIdx);
        const pil = makeEdgesBox(0.62, 0.66, 0.52, isLit ? 0xf59e0b : pilColors[k % 4], isLit ? 0xfde047 : 0x34d399, 0.96, isLit ? 0.65 : 0.36);
        pil.position.set(px, 0.14, 0);
        majG.add(pil);
        pillars.push(pil);
      }
      const cap = makeEdgesBox(4.1, 0.22, 0.72, 0x10b981, 0x6ee7b7, 0.98, 0.55);
      cap.position.set(0, 0.58, 0);
      majG.add(cap);
      const capFops = cd.fopsName || '&driver_fops';
      addLabelFn(cap, `M${primMaj}: ${capFops}`, 't4-cell t7-cdev-cell vfs-centered ' + (cd.lit === 'pillar0' ? 'active-field' : 'done-field'), {
        title: `cdev_map->probes[${primMaj}] (${capFops})`,
        structId: 'cdev',
        desc: `static ${capFops} 在内核模块内唯一；register_chrdev(${primMaj},"galcore",${capFops}) 将 0..255 range 挂入 probes[${primMaj}]。`,
        loc: cd.reserveLoc || 'hal/os/linux/kernel/gc_hal_kernel_driver.c:1038'
      }, { nodeId: 't7_cdev_m199_cap', noLeader: true });
      majAnchor = pillars[0] || tray;
      majCap = cap;
    }

    // Invariant Baseline Reference Buckets (M10, M240/M226, M1)
    let miscBarMesh = null;
    [
      { major: 10,  y: 1.65,  col: 0x0ea5e9, lbl: cd.m10Lbl || 'M10: &misc_fops',
        title: 'M10: MISC_MAJOR (&misc_fops · type=1)',
        desc: '当模块参数 type=1 时，viv_misc_device_node_create() 走 misc_register(&viv_misc_device)，共享 probes[10] 再二次换表到 &driver_fops。',
        loc: 'hal/os/linux/kernel/gc_hal_kernel_driver.c:936 · gc_hal_kernel_parameter.h:489' },
      { major: 240, y: -1.35, col: 0x38bdf8, lbl: cd.mMidLbl || 'M240: &hx280enc',
        title: cd.mMidLbl ? '对照主设备号桶' : 'M240 / 动态桶参照',
        desc: '内核字符驱动其它主设备号桶位对比，与 galcore M199 并立在 cdev_map->probes[255] 中。',
        loc: 'fs/char_dev.c' },
      { major: 1,   y: -4.35, col: 0x0284c7, lbl: cd.m1Lbl || 'M1: &memory_fops',
        title: 'M1: MEM_MAJOR (&memory_fops · /dev/mem, /dev/null)',
        desc: 'fs_initcall(chr_dev_init) 静态注册 Major 1 共享长条。',
        loc: 'drivers/char/mem.c' }
    ].forEach(md => {
      const isMiscLit = md.major === 10 && (cd.mode === 'misc10' || cd.lit === 'misc10');
      const bar = makeEdgesBox(4.1, 0.60, 0.72, isMiscLit ? 0xd97706 : md.col, isMiscLit ? 0xfde047 : 0xbae6fd, 0.94, isMiscLit ? 0.65 : 0.34);
      bar.position.set(0, md.y, 0);
      g.add(bar);
      if (md.major === 10) miscBarMesh = bar;
      addLabelFn(bar, md.lbl, 't4-cell t7-cdev-cell vfs-centered ' + (isMiscLit ? 'active-field' : ''), {
        title: md.title, structId: md.major === 10 ? 'probe' : 'cdev', desc: md.desc, loc: md.loc
      }, { nodeId: `t7_cdev_m${md.major}`, noLeader: true });
    });

    return { group: g, probeAnchorMesh: majAnchor, fopsCapMesh: majCap, miscMesh: miscBarMesh };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 4: gckDEVICE_DispatchRack3D (unify-9200O IOCTL 30000!)
  // Chassis 5.0 x 9.4, Bracket y=+5.20, 4 Kernel Dispatch Slots
  // -------------------------------------------------------------------
  function buildGckDeviceDispatchRack3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : 5.7;
    const cy = o.cy !== undefined ? o.cy : -8.3;
    const sc = o.scale || 1.0;
    const dp = o.state || { slots: 4, litIdx: -1 };
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(5.0, 8.5, 0.28, 0x160f30, 0xa78bfa, 1.0, 0.40);
    back.position.set(0, -0.35, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(4.6, 0.24, 0.28, 0x8b5cf6, 0xddd6fe, 0.96, 0.50);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 5.20, 0);
    g.add(hdr);
    addLabelFn(hdr, dp.headerLabel || 'gckDEVICE 分发\n(drv_ioctl cmd=30000)', 't4-layer-tag dsp-tag', {
      title: dp.headerTitle || 'gckDEVICE_Dispatch(gckDEVICE *) → gckKERNEL_Dispatch(gckKERNEL *)',
      structId: 'gckDEVICE',
      desc: dp.headerDesc || '唯一入口 drv_ioctl(30000) 先路由 gckDEVICE_Dispatch(gckDEVICE *)，按 Interface->coreIndex 选择 Device->kernels[coreIndex] (0=npu1 / 1=npu2)，再在 gckKERNEL_Dispatch 按 gceHAL_COMMAND_CODES 开关分发！',
      loc: dp.loc || 'gc_hal_kernel_driver.c:814 · gc_hal_kernel.c:3083-3529,5696-5752'
    }, { nodeId: 't7_dsp_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const opsNames = dp.opsNames || [
      'gcvHAL_ATTACH L3529',
      'ALLOC_VM L3083',
      'LOCK_VM L3094',
      'COMMIT L3158'
    ];
    const slotYs = [2.75, 0.75, -1.25, -3.25];
    const nFilled = Math.max(0, dp.slots !== undefined ? dp.slots : 4);
    let activeSlot = back;

    for (let i = 0; i < 4; i++) {
      const filled = i < nFilled;
      const lit = filled && (i === dp.litIdx);
      const b = makeEdgesBox(
        4.15, 0.58, 0.50,
        lit ? 0x92400e : (filled ? 0x5b21b6 : 0x160f30),
        lit ? 0xfde047 : (filled ? 0xc4b5fd : 0x4c1d95),
        filled ? 0.96 : 0.45,
        lit ? 0.72 : (filled ? 0.34 : 0.14)
      );
      b.position.set(0, slotYs[i], 0);
      g.add(b);
      if (lit || (filled && i === 0)) activeSlot = b;
      const txt = filled ? opsNames[i] : `slot[${i}]: (未激活)`;
      const cls = 't1-dsp-slot ' + (lit ? 'chain-lit' : (filled ? '' : 'dim-field'));
      addLabelFn(b, txt, cls, null, { nodeId: `t7_dsp_${i}`, noLeader: true });
    }
    return { group: g, activeSlotMesh: activeSlot };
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

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x1a0b2e, 0xa855f7, 1.0, 0.40);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x9333ea, 0xe9d5ff, 0.96, 0.50);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, 'anon_inodefs → Allocator->anon_file (struct file * · &tmp_fops)', 't4-layer-tag anon-tag', {
      title: 'AnonInodesFops3D (gckOS_ImportAllocators · struct file *anon_file)',
      structId: 'gcsALLOCATOR',
      desc: 'const struct file_operations driver_fops 没有定义 .mmap！内核启动时 gckOS_ImportAllocators() 调用 anon_inode_getfd("[galcore]", &tmp_fops, NULL, O_RDWR) 创建匿名 struct file 并存为 gcsALLOCATOR->anon_file，供后续 vm_mmap(Allocator->anon_file, ...) 映射！',
      loc: 'gc_hal_kernel_driver.c:919 · gc_hal_kernel_allocator.c:127 · allocator_dma.c:427'
    }, { nodeId: 't7_anon_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const ready = (an.state === 'anon_ready' || an.state === 'mmap_active' || an.state === 'dmabuf_ready');
    const isImporting = an.state === 'importing';
    const isRel = an.state === 'released';
    const xs = [-4.7, 0.0, 4.7];

    // Row A (y = +2.90): driver_fops(无.mmap) | anon_inode:[galcore] crystal | Allocator->anon_file (&tmp_fops)
    const rowConn = new THREE.Mesh(
      new THREE.BoxGeometry(9.4, 0.08, 0.12),
      new THREE.MeshStandardMaterial({ color: ready ? 0x9333ea : 0x334155 })
    );
    rowConn.position.set(0, 2.90, -0.14);
    g.add(rowConn);

    const fopsEntryBox = makeEdgesBox(3.2, 0.62, 0.54, ready || isImporting ? 0x10b981 : 0x334155, ready || isImporting ? 0x6ee7b7 : 0x64748b, 0.95, 0.42);
    fopsEntryBox.position.set(xs[0], 2.90, 0);
    g.add(fopsEntryBox);
    addLabelFn(fopsEntryBox, 'file_operations driver_fops\n(无 .mmap 槽)', 't4-cell ' + (isImporting ? 'active-field' : (ready ? 'done-field' : 'dim-field')), null, {
      nodeId: 't7_anon_alloc', dy: 3, anchorCfg: { ax: 0, ay: -0.31, az: 0, attach: 'top' }
    });

    let fruitMesh;
    if (ready) {
      fruitMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.48, 1),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.72, roughness: 0.2 })
      );
      fruitMesh.position.set(xs[1], 2.90, 0.15);
      g.add(fruitMesh);
      addLabelFn(fruitMesh, 'anon_inode:[galcore]\n// int ufd → struct file *', 't4-cell active-field', {
        title: 'anon_inode:[galcore] — int ufd → struct file *anon_file', structId: 'gcsALLOCATOR',
        desc: 'gckOS_ImportAllocators() 通过 anon_inode_getfd("[galcore]", &tmp_fops, gcvNULL, O_RDWR) 与 fget(ufd) 绑定到每个 gcsALLOCATOR 的 struct file *anon_file 字段。',
        loc: 'hal/os/linux/kernel/gc_hal_kernel_allocator.c:127-149'
      }, { nodeId: 't7_anon_fruit', dy: 3, anchorCfg: { ax: 0, ay: -0.35, az: 0, attach: 'top' } });
    } else {
      fruitMesh = makeEdgesBox(3.0, 0.54, 0.40, isImporting ? 0x78350f : (isRel ? 0x4c0519 : 0x1e1b4b), isImporting ? 0xfde047 : (isRel ? 0xf43f5e : 0x6366f1), 0.78, 0.35);
      fruitMesh.position.set(xs[1], 2.90, 0);
      g.add(fruitMesh);
      const t = isImporting ? 'ImportAllocators()\n创建[galcore]' : (isRel ? '- FreeAllocators()\nfput(anon_file)' : '(未ImportAllocators\nstruct file *=NULL)');
      addLabelFn(fruitMesh, t, 't4-cell ' + (isImporting ? 'active-field' : (isRel ? 'del-field' : 'dim-field')), null, {
        nodeId: 't7_anon_slot', dy: 3, anchorCfg: { ax: 0, ay: -0.25, az: 0, attach: 'top' }
      });
    }

    const tmpFopsBox = makeEdgesBox(3.2, 0.62, 0.54, ready ? 0x9333ea : 0x1e293b, ready ? 0xe9d5ff : 0x475569, 0.95, ready ? 0.50 : 0.22);
    tmpFopsBox.position.set(xs[2], 2.90, 0);
    g.add(tmpFopsBox);
    addLabelFn(tmpFopsBox, ready ? 'struct file *anon_file\n→ &tmp_fops (.mmap)' : '(struct file *anon_file=NULL)', 't4-cell ' + (ready ? 'done-field' : 'dim-field'), null, {
      nodeId: 't7_anon_f2', dy: 3, anchorCfg: { ax: 0, ay: -0.31, az: 0, attach: 'top' }
    });

    // Rows B & C (y = 0.0 & y = -2.90): 5 allocatorArray[] backends + vm_mmap/LOCK_VIDMEM
    const specs = [
      { id: 'gfp',      txt: 'gcsALLOCATOR *\n[0] gfp',            x: xs[0], y:  0.00, col: 0x38bdf8, key: 'gfp' },
      { id: 'user',     txt: 'gcsALLOCATOR *\n[1] user',           x: xs[1], y:  0.00, col: 0x22d3ee, key: 'user' },
      { id: 'dmabuf',   txt: 'gcsALLOCATOR *\n[2] dmabuf(fd)',     x: xs[2], y:  0.00, col: 0x0ea5e9, key: 'dmabuf' },
      { id: 'dma',      txt: 'gcsALLOCATOR *\n[3] dma(vm_mmap)',   x: xs[0], y: -2.90, col: 0xf59e0b, key: 'dma' },
      { id: 'rsv',      txt: 'gcsALLOCATOR *\n[4] reserved-mem',   x: xs[1], y: -2.90, col: 0x10b981, key: 'reserved-mem' },
      { id: 'lockvm',   txt: 'LOCK_VIDMEM\nunsigned long vm_mmap', x: xs[2], y: -2.90, col: 0xec4899, key: 'LOCK_VIDMEM' }
    ];
    specs.forEach(sp => {
      const lit = an.ioctlLit === sp.key || an.ioctlLit === sp.id;
      const m = makeEdgesBox(3.0, 0.56, 0.48, ready ? (lit ? 0x92400e : sp.col) : 0x1e293b, lit ? 0xfde047 : (ready ? 0xe2e8f0 : 0x475569), 0.94, ready ? (lit ? 0.75 : 0.38) : 0.16);
      m.position.set(sp.x, sp.y, 0);
      g.add(m);
      addLabelFn(m, sp.txt, 't4-cell ' + (lit ? 'active-field' : (ready ? 'done-field' : 'dim-field')), null, {
        nodeId: `t7_anon_i_${sp.id}`, dy: 3, anchorCfg: { ax: 0, ay: -0.28, az: 0, attach: 'top' }
      });
    });

    return { group: g, allocMesh: fopsEntryBox, file2Mesh: fruitMesh, fopsMesh: tmpFopsBox };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 6: LinkedList1DStrip3D (unify-9200O Os->allocatorList!)
  // Chassis 13.4 x 9.4: LIST_HEAD + optional owner crossbar + next/prev arrows +
  // under-rail TubeGeometry loop (only renders kref cubes if showKref === true)
  // -------------------------------------------------------------------
  function buildMatureLinkedList1D3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : -5.1;
    const cy = o.cy !== undefined ? o.cy : -8.3;
    const sc = o.scale || 1.0;
    const ls = o.state || { nodes: [], litIdx: -1, noKref: true };
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const listName = ls.listName || 'allocatorList';
    const items = ls.nodes || [];
    const showKref = !!(ls.showKref && !ls.noKref);

    const back = makeEdgesBox(19.6, 9.4, 0.28, 0x091326, 0x0284c7, 1.0, 0.36);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(18.0, 0.24, 0.28, 0x0369a1, 0x7dd3fc, 0.96, 0.48);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    const elemType = ls.elemType || 'struct _gcsALLOCATOR *';
    addLabelFn(hdr, ls.hdrLabel || `LinkedList1DStrip3D\n(struct list_head ${listName} → ${elemType})`, 't4-layer-tag list-hdr-tag', {
      title: `LinkedList1DStrip3D: struct list_head ${listName} (${elemType})`,
      structId: ls.structId || 'gcsALLOCATOR',
      desc: ls.desc || '内核真实双向链表：struct list_head allocatorList 串联 gfp / user / dmabuf / dma / reserved-mem 等 struct _gcsALLOCATOR 实例，前侧青色 next → 与后侧琥珀色 ← prev 构成环路（无 kref）。',
      loc: ls.loc || 'hal/os/linux/kernel/gc_hal_kernel_linux.h:264 · gc_hal_kernel_allocator.c:133,151'
    }, { nodeId: 't7_list_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const rack = makeEdgesBox(12.4, 0.24, 2.55, 0x0f172a, 0x1e3a5f, 0.95, 0.36);
    rack.position.set(0, -1.95, 0);
    g.add(rack);

    // Owner/lock crossbar: only render if ls.lockLabel is explicitly given (zero duplicate header on lockless lists!)
    if (ls.lockLabel) {
      const lockBar = makeEdgesBox(11.4, 0.20, 0.42, ls.locked ? 0xf59e0b : 0x0369a1, ls.locked ? 0xfef3c7 : 0x7dd3fc, 0.94, ls.locked ? 0.68 : 0.34);
      lockBar.position.set(0, 2.55, 0);
      g.add(lockBar);
      addLabelFn(lockBar, ls.lockLabel, 't4-cell t7-mutex-tag ' + (ls.locked ? 'active-field' : 'done-field'), null, {
        nodeId: 't7_list_lock', dy: -4, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' }
      });
    }

    // Dynamic columns: H:LIST_HEAD + up to 5 slots cleanly within chassis & clear of Zone 3
    const nSlots = Math.max(4, Math.min(5, items.length || 4));
    const headX = nSlots === 5 ? -8.0 : -7.6;
    const stepX = nSlots === 5 ? 3.8 : 4.6;
    const cellW = nSlots === 5 ? 1.36 : 1.62;
    const headMesh = makeEdgesBox(cellW * 0.96, 0.84, 1.65, 0xf59e0b, 0xfef3c7, 0.97, 0.42);
    headMesh.position.set(headX, -1.05, 0);
    g.add(headMesh);
    addLabelFn(headMesh, ls.headLabel || `list_head\nH:${listName.slice(0, 8)}`, 't4-cell t7-list-cell done-field', null, {
      nodeId: 't7_list_head', yOffset: 0.55, dy: -4, anchorCfg: { ax: 0, ay: 0.42, az: 0, attach: 'bottom' }
    });

    if (items.length === 0) {
      for (let i = 0; i < 4; i++) {
        const vx = headX + (i + 1) * 2.68;
        const gCell = makeEdgesBox(1.52, 0.62, 1.35, 0x0f172a, ls.state === 'put_zero' && i === 0 ? 0xf43f5e : 0x334155, 0.45, 0.18);
        gCell.position.set(vx, -1.05, 0);
        g.add(gCell);
        if (i === 1) {
          addLabelFn(gCell, ls.state === 'put_zero' ? '- list_del 已摘除!' : '(空链表 · 0格)',
            't4-cell t7-list-cell ' + (ls.state === 'put_zero' ? 'del-field' : 'dim-field'), null, {
              nodeId: 't7_list_empty', yOffset: 0.50, dy: -2, anchorCfg: { ax: 0, ay: 0.36, az: 0, attach: 'bottom' }
            });
        }
      }
      return { group: g, headMesh, slots: [] };
    }

    const slotXs = [headX];
    const nodeColors = [0x10b981, 0x34d399, 0x38bdf8, 0x2dd4bf, 0xa855f7];
    const nodeMeshes = [];
    for (let idx = 0; idx < nSlots; idx++) {
      const nx = headX + (idx + 1) * stepX;
      if (idx >= items.length) {
        const emptySlot = makeEdgesBox(cellW * 0.94, 0.54, 1.25, 0x0f172a, 0x334155, 0.35, 0.14);
        emptySlot.position.set(nx, -1.05, 0);
        g.add(emptySlot);
        continue;
      }
      slotXs.push(nx);
      const nm = items[idx];
      const lit = idx === ls.litIdx;
      const baseCol = lit ? 0xd97706 : nodeColors[idx % nodeColors.length];
      const slab = makeEdgesBox(cellW, 0.72, 1.50, baseCol, lit ? 0xfde047 : 0xe2e8f0, 0.96, lit ? 0.68 : 0.34);
      slab.position.set(nx, -1.05, 0);
      g.add(slab);
      nodeMeshes.push(slab);

      if (showKref) {
        const kv = (lit && ls.kref !== undefined) ? ls.kref : 1;
        for (let k = 0; k < Math.max(0, Math.min(4, kv)); k++) {
          const kBlk = makeEdgesBox(0.56, 0.30, 0.56, k === 0 ? 0x34d399 : 0xfbbf24, 0xfef3c7, 0.98, 0.50);
          kBlk.position.set(nx, -0.50 + k * 0.34, 0);
          g.add(kBlk);
        }
      }

      if (lit && ls.scanning) {
        const scan = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(cellW + 0.30, 1.15, 1.85)),
          new THREE.LineBasicMaterial({ color: 0xfde047 })
        );
        scan.position.set(nx, -0.95, 0);
        g.add(scan);
      }

      const shortNm = String(nm).replace('reserved-mem', 'rsv-mem').slice(0, 9);
      const badgeTxt = (ls.badgeKey && lit) ? `\n${ls.badgeKey}` : (showKref && lit && ls.kref !== undefined ? `\nrefs=${ls.kref}` : '');
      const isUpRow = (idx % 2 === 1);
      addLabelFn(slab, `[${idx}] ${shortNm}${badgeTxt}`,
        't4-cell t7-list-cell ' + (isUpRow ? '' : 't7-list-bot ') + (lit ? 'active-field' : 'done-field'), {
          title: `${listName}[${idx}]: ${nm}`,
          structId: ls.structId || 'gcsALLOCATOR',
          desc: ls.nodeDesc || '通过 struct list_head link 串联双向链表。',
          loc: ls.loc || 'gc_hal_kernel_allocator.c:133,151'
        }, {
          nodeId: `t7_list_${idx}`,
          yOffset: isUpRow ? 0.80 : -0.75,
          dy: isUpRow ? -4 : 4,
          anchorCfg: { ax: 0, ay: isUpRow ? 0.36 : -0.36, az: 0, attach: isUpRow ? 'bottom' : 'top' }
        });
    }

    // Front cyan next -> & rear amber <- prev arrows
    const halfCell = 0.78;
    for (let i = 0; i < slotXs.length - 1; i++) {
      const x1 = slotXs[i] + halfCell, x2 = slotXs[i + 1] - halfCell;
      if (x2 > x1 + 0.06) {
        g.add(makeStraightArrow(new THREE.Vector3(x1, -0.82, -0.56), new THREE.Vector3(x2, -0.82, -0.56), 0x38bdf8, 0.042));
        g.add(makeStraightArrow(new THREE.Vector3(x2, -1.08, 0.56), new THREE.Vector3(x1, -1.08, 0.56), 0xfbbf24, 0.036));
      }
    }

    // Under-rail circular return loop TubeGeometry back to H:LIST_HEAD
    const tailX = slotXs[slotXs.length - 1];
    const loopCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(tailX, -1.32, 0),
      new THREE.Vector3(tailX, -2.55, -1.3),
      new THREE.Vector3(headX, -2.55, -1.3),
      new THREE.Vector3(headX, -1.32, 0)
    ]);
    g.add(new THREE.Mesh(
      new THREE.TubeGeometry(loopCurve, 28, 0.038, 8, false),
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

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x0a1322, 0x92400e, 1.0, 0.34);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x92400e, 0xfbbf24, 0.96, 0.46);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, 'DevtmpfsWoodTree3D\n(devtmpfsd: struct dentry * + struct inode *)', 't4-layer-tag wood-tag', {
      title: 'DevtmpfsWoodTree3D (/dev 目录树 · struct dentry * + struct inode *)',
      structId: 'dentry',
      desc: st.desc || 'device_create() 唤醒 devtmpfsd 线程：首次注册创建 /dev/ 设备目录与节点，再 vfs_mknod() 长出 struct dentry * 蓝叶 + 球状 struct inode * 果实。',
      loc: st.loc || 'drivers/base/devtmpfs.c:114-237'
    }, { nodeId: 't7_wood_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const soil = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 2.05, 0.32, 24),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
    );
    soil.position.set(-4.6, -3.55, 0);
    g.add(soil);

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.28, 6.2, 12),
      new THREE.MeshStandardMaterial({ color: 0x6b472f, emissive: 0x78350f, emissiveIntensity: 0.35, roughness: 0.78 })
    );
    trunk.position.set(-4.6, -0.35, 0);
    g.add(trunk);
    addLabelFn(trunk, '/dev (tmpfs)', 't4-cell done-field', null, {
      nodeId: 't7_wood_root', yOffset: -2.2, dy: 4, anchorCfg: { ax: 0, ay: -2.1, az: 0, attach: 'top' }
    });

    const dirReady = st.stage === 'dev_ready' || st.stage === 'fops_swapped' || st.stage === 'mkdir_ready' || st.stage === 'misc_ready';
    const limb = makeOrthoBranch([
      new THREE.Vector3(-4.6, 1.35, 0),
      new THREE.Vector3(0.0, 1.35, 0)
    ], 0.11, dirReady ? 0x8b5a2b : 0x475569).mesh;
    g.add(limb);

    const dirLeaf = makeEdgesBox(2.4, 0.52, 0.56, dirReady ? 0x0284c7 : 0x1e293b, dirReady ? 0x7dd3fc : 0x475569, dirReady ? 0.96 : 0.52, 0.38);
    dirLeaf.position.set(0.0, 1.35, 0);
    g.add(dirLeaf);
    addLabelFn(dirLeaf, st.dirLabel || st.dirLbl || (dirReady ? 'dev_mkdir() ✓' : '等待 device_create()'),
      't4-cell t7-wood-lbl ' + (dirReady ? 'active-field' : 'dim-field'), null, {
        nodeId: 't7_wood_dir', yOffset: 0.45, dy: -3, anchorCfg: { ax: 0, ay: 0.26, az: 0, attach: 'bottom' }
      });

    if (dirReady) {
      const subLimb = makeOrthoBranch([
        new THREE.Vector3(0.0, 1.10, 0),
        new THREE.Vector3(0.0, -0.85, 0),
        new THREE.Vector3(2.4, -0.85, 0)
      ], 0.085, 0x6b472f).mesh;
      g.add(subLimb);
      const bud = createDevtmpfsBud({ leafCol: 0x0ea5e9, fruitCol: 0x10b981, isAnon: false });
      bud.group.position.set(2.65, -0.85, 0);
      bud.group.scale.setScalar(1.45);
      g.add(bud.group);
      const budTxt = st.budLbl ? `${st.budLbl}\n(dentry+inode)` : '/dev/galcore [199:0]\n(dentry+inode)';
      addLabelFn(bud.inodeMesh, budTxt, 't4-cell t7-wood-bud done-field', null, {
        nodeId: 't7_wood_bud', dy: 4, anchorCfg: { ax: 0, ay: -0.45, az: 0, attach: 'top' }
      });
    }

    return { group: g, trunk };
  }

  function renderKernelStateShellHtml(opts) {
    const o = opts || {};
    const esc = o.escHtml || (s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])));
    const collapsed = (typeof window !== 'undefined')
      ? (window._t4ShellCollapsed || (window._t4ShellCollapsed = new Set()))
      : new Set();

    // Pure Linux / directory tree builder: strictly /dev/, /sys/, /proc/ paths & symlinks (ZERO prose!)
    const root = { name: '/', fullPath: '/', isDir: true, children: new Map(), diffCls: '', meta: '' };
    const rankDiff = cls => (String(cls || '').includes('t4-sh-del') ? 4 : String(cls || '').includes('t4-sh-add') ? 3 : String(cls || '').includes('t4-sh-mod') ? 2 : String(cls || '').includes('t4-sh-dim') ? 1 : 0);

    const insertPath = (rawTxt, rawCls) => {
      let s = String(rawTxt || '').trim();
      let cls = rawCls || 't4-sh-line';
      if (s.startsWith('+')) { cls = 't4-sh-line t4-sh-add'; s = s.slice(1).trim(); }
      else if (s.startsWith('~')) { cls = 't4-sh-line t4-sh-mod'; s = s.slice(1).trim(); }
      else if (s.startsWith('!') || (s.startsWith('-') && !s.startsWith('---'))) { cls = 't4-sh-line t4-sh-del'; s = s.slice(1).trim(); }
      if (/^crw[-rwxs]+\s+/.test(s)) s = s.replace(/^crw[-rwxs]+\s+/, '');

      const m = s.match(/^(\/(?:dev|sys|proc)(?:\/[^\s(]*)?)(?:\s+(.*))?$/);
      if (!m) return; // Reject non-path prose strictly!
      const rawPath = m[1];
      let suffix = (m[2] || '').trim();
      const isTrailingDir = rawPath.endsWith('/');
      const parts = rawPath.split('/').filter(Boolean);
      if (!parts.length) return;

      let cur = root;
      let acc = '';
      parts.forEach((seg, idx) => {
        acc += '/' + seg;
        const isLast = idx === parts.length - 1;
        const asDir = !isLast || isTrailingDir;
        if (!cur.children.has(seg)) {
          cur.children.set(seg, { name: seg, fullPath: acc, isDir: asDir, children: new Map(), diffCls: '', meta: '' });
        }
        const node = cur.children.get(seg);
        if (asDir) node.isDir = true;
        if (isLast) {
          if (rankDiff(cls) >= rankDiff(node.diffCls)) node.diffCls = cls;
          if (suffix) {
            const symM = suffix.match(/^(->\s*\S+)/);
            const devM = suffix.match(/^(\[[^\]]+\]|\(\d+:\d+\))/);
            if (symM) node.meta = symM[1];
            else if (devM) node.meta = devM[1];
          }
        }
        cur = node;
      });
    };

    (o.sections || []).forEach(sec => {
      (sec.lines || []).forEach(([txt, cls]) => insertPath(txt, cls));
    });
    if (!root.children.size) {
      ['dev', 'sys', 'proc'].forEach(d => {
        root.children.set(d, { name: d, fullPath: '/' + d, isDir: true, children: new Map(), diffCls: 't4-sh-dim', meta: '' });
      });
    }

    const renderNode = (node, prefix, isLast, isRootNode) => {
      const hasKids = node.children.size > 0;
      const isCol = collapsed.has(node.fullPath);
      const diffMark = String(node.diffCls || '').includes('t4-sh-add') ? '+ '
        : String(node.diffCls || '').includes('t4-sh-mod') ? '~ '
        : String(node.diffCls || '').includes('t4-sh-del') ? '- ' : '';
      const clsAttr = node.diffCls ? ` ${node.diffCls}` : '';
      let html = '';
      if (isRootNode) {
        html += `<div class="t4-tree-row t4-tree-dir" data-tree-path="/"><span class="t4-tree-caret">${isCol ? '▸' : '▾'}</span><span>📁 /</span></div>`;
      } else {
        const branch = isLast ? '└─' : '├─';
        if (node.isDir) {
          const caret = hasKids ? (isCol ? '▸' : '▾') : '·';
          html += `<div class="t4-tree-row t4-tree-dir${clsAttr}" data-tree-path="${esc(node.fullPath)}"><span class="t4-tree-glyph">${prefix}${branch}</span><span class="t4-tree-caret">${caret}</span><span class="t4-tree-name">📁 ${esc(diffMark + node.name)}/</span></div>`;
        } else {
          const isSym = node.meta.startsWith('->');
          const isDev = node.fullPath.startsWith('/dev/') || /\[\d+:\d+\]|\(\d+:\d+\)/.test(node.meta);
          const icon = isSym ? '🔗' : (isDev ? '🔌' : '📄');
          const metaHtml = node.meta ? ` <span class="t4-tree-sym">${esc(node.meta)}</span>` : '';
          html += `<div class="t4-tree-row${clsAttr}"><span class="t4-tree-glyph">${prefix}${branch}</span><span class="t4-tree-name">${icon} ${esc(diffMark + node.name)}${metaHtml}</span></div>`;
        }
      }
      if (hasKids && !isCol) {
        const kids = Array.from(node.children.values());
        const nextPrefix = isRootNode ? '' : (prefix + (isLast ? '  ' : '│ '));
        kids.forEach((k, idx) => {
          html += renderNode(k, nextPrefix, idx === kids.length - 1, false);
        });
      }
      return html;
    };

    const hasCollapsedAny = collapsed.size > 0;
    const toggleBtn = o.noCollapseAll ? '' : `<button type="button" class="t4-tree-toggle" data-tree-toggle="all" title="${hasCollapsedAny ? '展开全部路径' : '折叠子目录'}">${hasCollapsedAny ? '⊞ 展开' : '⊟ 折叠'}</button>`;
    return `
      <div class="t4-sh-head">
        <span class="t4-sh-title">${esc(o.title || '内核目录树 (/dev·/sys·/proc)')}</span>
        <span class="t4-sh-actions">${toggleBtn}<span class="t4-sh-badge ${esc(o.badgeCls || '')}">${esc(o.badge || '')}</span></span>
      </div>
      <div class="t4-sh-body"><div class="t4-tree-root">${renderNode(root, '', true, true)}</div></div>`;
  }

  function bindKernelStateShellEvents(cardEl, rerenderFn) {
    if (!cardEl || cardEl.dataset.treeBound === '1') return;
    cardEl.dataset.treeBound = '1';
    cardEl.addEventListener('click', ev => {
      const toggleEl = ev.target.closest('[data-tree-toggle="all"]');
      if (toggleEl) {
        ev.stopPropagation();
        const col = window._t4ShellCollapsed || (window._t4ShellCollapsed = new Set());
        if (col.size > 0) {
          col.clear();
        } else {
          cardEl.querySelectorAll('.t4-tree-dir[data-tree-path]').forEach(el => {
            const dp = el.dataset.treePath;
            if (dp && dp !== '/') col.add(dp);
          });
          if (!col.size) col.add('/sys');
        }
        if (rerenderFn) rerenderFn();
        return;
      }
      const dirEl = ev.target.closest('.t4-tree-dir');
      if (!dirEl) return;
      ev.stopPropagation();
      const p = dirEl.dataset.treePath;
      if (!p) return;
      const col = window._t4ShellCollapsed || (window._t4ShellCollapsed = new Set());
      if (col.has(p)) col.delete(p); else col.add(p);
      if (rerenderFn) rerenderFn();
    });
  }

  function mountKernelTreeShell(hostEl, opts) {
    if (!hostEl) return;
    hostEl.innerHTML = renderKernelStateShellHtml(opts);
    bindKernelStateShellEvents(hostEl, () => mountKernelTreeShell(hostEl, opts));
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
    const stepY = Math.min(6.2, Math.max(3.8, 16.5 / Math.max(1, totalRows - 1)));
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(4.0, 19.6, 0.28, 0x0b1028, 0x7c3aed, 1.0, 0.38);
    back.position.set(0, 0, -0.44);
    g.add(back);

    const hdr = makeEdgesBox(3.6, 0.24, 0.28, 0x6d28d9, 0xe9d5ff, 0.96, 0.48);
    hdr.position.set(0, 14.60, 0);
    g.add(hdr);
    addLabelFn(hdr, o.headerLabel || '跨项目.so链表\n(LinkedList3D)', 't4-layer-tag file-tag t7-solist-hdr', o.headerMeta || null, {
      nodeId: 't7_solist_hdr', dy: -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' }
    });

    const rail = makeEdgesBox(0.32, 20.6, 1.55, 0x0f172a, 0x3b0764, 0.95, 0.36);
    rail.position.set(-0.55, 0, 0);
    g.add(rail);

    const topY = ((totalRows - 1) * stepY) * 0.5;
    const headMesh = makeEdgesBox(2.25, 0.78, 1.35, 0x059669, 0xa7f3d0, 0.97, 0.46);
    headMesh.position.set(0.15, topY, 0);
    g.add(headMesh);
    addLabelFn(headMesh, o.headLabel || 'H:main()入口', 't4-cell t7-so-cell done-field', o.headMeta || null, {
      nodeId: 't7_so_head', yOffset: -0.42, dy: 2, anchorCfg: { ax: 0, ay: -0.40, az: 0, attach: 'top' }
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
  // SPECIALIZED MODEL 8: SelectorPriorityArray3D (OVXLIB default_pirority[5] vs vx_first)
  // Chassis 13.4 x 9.4 — Authentic 5-element integer .fps priority array (NO list_head / kref!)
  // -------------------------------------------------------------------
  function buildSelectorPriorityArray3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : -5.1;
    const cy = o.cy !== undefined ? o.cy : -8.3;
    const sc = o.scale || 1.0;
    const sp = o.state || { mode: 'vx_first', litIdx: 0 };
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x091326, 0x0284c7, 1.0, 0.36);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const isVx = sp.mode !== 'default';
    const tableCName = isVx ? 'vx_first[5]' : 'default_pirority[5]';
    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x0369a1, 0x7dd3fc, 0.96, 0.48);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, `ArrayCuboidRack3D\n(vsi_nn_kernel_pirority_t ${tableCName})`, 't4-layer-tag list-hdr-tag', {
      title: isVx ? 'REGISTER_VX_FIRST_KERNEL_SELECTOR (vsi_nn_kernel_pirority_t[5])' : 'default_pirority[] (vsi_nn_kernel_pirority_t[5])',
      structId: 'vsi_nn_kernel_pirority_t',
      desc: isVx
        ? 'vsi_nn_kernel_selector.c:103-116 静态结构体数组 {SP:4, VX:3, EVIS:2, CL:1, CPU:0}：填充背景矩形容器 + 每个数组元素对应凸出 3D 长方体（非链表、无 mutex/kref）。'
        : 'vsi_nn_kernel.c:1230 默认后端优先级静态结构体数组 vsi_nn_kernel_pirority_t[5]: {SP:5, EVIS:4, CL:3, VX:2, CPU:1}。',
      loc: isVx ? 'OVXLIB_dev/src/kernel/vsi_nn_kernel_selector.c:103-116' : 'OVXLIB_dev/src/kernel/vsi_nn_kernel.c:1230'
    }, { nodeId: 't7_prio_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const basePlate = makeEdgesBox(11.8, 0.28, 1.95, 0x0f172a, 0x1e3a5f, 0.95, 0.36);
    basePlate.position.set(0, -1.75, -0.10);
    g.add(basePlate);

    const defs = isVx
      ? [
          { type: 'SP',   fps: 4, col: 0xa855f7 },
          { type: 'VX',   fps: 3, col: 0x10b981 },
          { type: 'EVIS', fps: 2, col: 0x38bdf8 },
          { type: 'CL',   fps: 1, col: 0x0284c7 },
          { type: 'CPU',  fps: 0, col: 0x64748b }
        ]
      : [
          { type: 'SP',   fps: 5, col: 0xa855f7 },
          { type: 'EVIS', fps: 4, col: 0x38bdf8 },
          { type: 'CL',   fps: 3, col: 0x0284c7 },
          { type: 'VX',   fps: 2, col: 0x10b981 },
          { type: 'CPU',  fps: 1, col: 0x64748b }
        ];

    const slotMeshes = [];
    const xs = [-4.4, -2.2, 0.0, 2.2, 4.4];
    defs.forEach((d, i) => {
      const lit = i === (sp.litIdx !== undefined ? sp.litIdx : -1);
      // Filled slot tray + forward-protruding 3D element cuboid (z > 0)
      const slotTray = makeEdgesBox(1.88, 3.60, 0.22, 0x0a1c2e, 0x1e3a5f, 0.88, 0.20);
      slotTray.position.set(xs[i], 0.35, -0.22);
      g.add(slotTray);

      const h = 0.80 + d.fps * 0.42;
      const cd = 0.72 + d.fps * 0.14;
      const box = makeEdgesBox(1.56, h, cd, lit ? 0xd97706 : d.col, lit ? 0xfde047 : 0xe2e8f0, 0.98, lit ? 0.72 : 0.40);
      box.position.set(xs[i], -1.35 + h * 0.5, cd * 0.5 + 0.08);
      g.add(box);
      slotMeshes.push(box);
      const isOdd = (i % 2 === 1);
      addLabelFn(box, `[${i}] ${d.type}\n(fps=${d.fps})`, 't4-cell t7-arr-cell prio-cell ' + (isOdd ? 'prio-bot ' : '') + (lit ? 'active-field' : 'done-field'), {
        title: `${tableCName}[${i}]: vsi_nn_kernel_pirority_t`,
        structId: 'vsi_nn_kernel_pirority_t',
        desc: `vsi_nn_kernel_type_e type=${d.type}; uint32_t fps=${d.fps} — 顺序结构体数组元素按 fps 权重降序匹配算子后端。`,
        loc: isVx ? 'vsi_nn_kernel_selector.c:103-116' : 'vsi_nn_kernel.c:1230'
      }, {
        nodeId: `t7_prio_${i}`,
        yOffset: isOdd ? (-h * 0.5 - 0.95) : (h * 0.5 + 0.35),
        dy: isOdd ? 6 : -4,
        anchorCfg: { ax: 0, ay: isOdd ? (-h * 0.5) : (h * 0.5), az: 0, attach: isOdd ? 'top' : 'bottom' }
      });
    });

    return { group: g, slots: slotMeshes };
  }

  // -------------------------------------------------------------------
  // SPECIALIZED MODEL 9: PlatformDtConfigRack3D (gpu_parse_dt & gpd cores)
  // Chassis 13.4 x 9.4 — platform_driver / "tps,npu" DTS / contiguous / gpd
  // -------------------------------------------------------------------
  function buildPlatformDtConfigRack3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : -5.1;
    const cy = o.cy !== undefined ? o.cy : -8.3;
    const sc = o.scale || 1.0;
    const pd = o.state || { stage: 'all', litField: -1 };
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x0a1628, 0x10b981, 1.0, 0.36);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x059669, 0xa7f3d0, 0.96, 0.48);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, 'PlatformDtConfigRack3D\n(struct _gcsPLATFORM_OPERATIONS *)', 't4-layer-tag list-hdr-tag', {
      title: 'gpu_parse_dt() + gpu_add_power_domains()',
      structId: 'gcsPLATFORM_OPERATIONS',
      desc: 'platform_driver 按 of_match "tps,npu" 绑定：gpu_parse_dt 设置保留内存 contiguousBase=0x180000000 / Size=0x8000000，gpu_add_power_domains 挂接 npu1 / npu2 时钟电源域。',
      loc: 'platform/default/gc_hal_kernel_platform_default.c:274,301-302,323,364-365,372'
    }, { nodeId: 't7_plat_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const cells = [
      { id: 'compat', txt: 'compatible\n"tps,npu"',        x: -4.8, y:  2.75, col: 0x0284c7, bot: false },
      { id: 'base',   txt: 'PA base\n0x180000000',       x:  0.0, y:  2.75, col: 0x059669, bot: false },
      { id: 'size',   txt: 'size\n0x8000000',            x:  4.8, y:  2.75, col: 0x0d9488, bot: false },
      { id: 'c0',     txt: 'core[0]\nnpu1',              x: -3.4, y: -2.45, col: 0x7c3aed, center: true },
      { id: 'c1',     txt: 'core[1]\nnpu2',              x:  3.4, y: -2.45, col: 0x9333ea, center: true }
    ];
    cells.forEach((c, idx) => {
      const active = idx <= (pd.activeCount !== undefined ? pd.activeCount : 4);
      const lit = idx === pd.litField;
      const m = makeEdgesBox(3.1, 0.88, 0.72, lit ? 0xd97706 : (active ? c.col : 0x1e293b), lit ? 0xfde047 : 0xa7f3d0, active ? 0.95 : 0.45, lit ? 0.72 : 0.36);
      m.position.set(c.x, c.y, 0);
      g.add(m);
      const posCls = c.center ? 'vfs-centered' : (c.bot ? 'prio-cell prio-bot' : 'prio-cell');
      addLabelFn(m, c.txt, 't4-cell ' + posCls + ' ' + (lit ? 'active-field' : (active ? 'done-field' : 'dim-field')), null, {
        nodeId: `t7_plat_${c.id}`,
        dy: c.center ? 0 : (c.bot ? 4 : -4),
        noLeader: !!c.center,
        anchorCfg: c.center ? null : { ax: 0, ay: c.bot ? -0.44 : 0.44, az: 0, attach: c.bot ? 'top' : 'bottom' }
      });
    });

    return { group: g };
  }

  // -------------------------------------------------------------------
  // SPECIALIZED MODEL 10: MmuPageTableRack3D (40VA / 40PA MTLB->STLB->_SetPage)
  // Chassis 13.4 x 9.4 — Exact gcdMMU_40VA_40PA (unify-9200O.mk:39-40)
  // -------------------------------------------------------------------
  function buildMmuPageTableRack3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : -5.1;
    const cy = o.cy !== undefined ? o.cy : -8.3;
    const sc = o.scale || 1.0;
    const mm = o.state || { stage: 'all', litIdx: -1 };
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x0b1528, 0x38bdf8, 1.0, 0.38);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x0284c7, 0x7dd3fc, 0.96, 0.48);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, 'MmuPageTableRack3D\n(struct _gckMMU · 40VA_40PA)', 't4-layer-tag list-hdr-tag', {
      title: 'gckMMU 40-bit VA/PA (processPageTable=0 全局共享)',
      structId: 'gckMMU',
      desc: 'unify-9200O.mk 启用 VIVANTE_ENABLE_40BITS_VA=1 + MMU_40VA_40PA=1，gc_hal_kernel.c:709 设置 processPageTable=0；MTLB[39:30] → STLB[29:12] → _SetPage 写入低32+Ext高8位物理页！',
      loc: 'hal/kernel/gc_hal_kernel_mmu.h:110-138 · gc_hal_kernel_mmu.c:203-235 · gc_hal_kernel.c:709'
    }, { nodeId: 't7_mmu_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const topFields = [
      { id: 'mtlb', txt: 'VA[39:30]\nMTLB[1024]',   x: -4.5, y: 2.55, col: 0x0284c7 },
      { id: 'stlb', txt: 'VA[29:12]\nSTLB[4K/1M]',  x:  0.0, y: 0.55, col: 0x7c3aed },
      { id: 'off',  txt: 'VA[11:0]\nPageOff(12b)', x:  4.5, y: 2.55, col: 0x0d9488 }
    ];
    topFields.forEach((f, idx) => {
      const lit = idx === mm.litIdx;
      const m = makeEdgesBox(3.1, 0.88, 0.68, lit ? 0xd97706 : f.col, lit ? 0xfde047 : 0xbae6fd, 0.96, lit ? 0.72 : 0.36);
      m.position.set(f.x, f.y, 0);
      g.add(m);
      addLabelFn(m, f.txt, 't4-cell vfs-centered ' + (lit ? 'active-field' : 'done-field'), null, {
        nodeId: `t7_mmu_${f.id}`, noLeader: true
      });
    });

    const pteLit = mm.litIdx === 3;
    const pte = makeEdgesBox(11.4, 1.05, 0.36, pteLit ? 0xd97706 : 0x1e293b, pteLit ? 0xfde047 : 0x38bdf8, 0.96, pteLit ? 0.68 : 0.36);
    pte.position.set(0, -1.65, -0.15);
    g.add(pte);
    // 4 protruding 3D bit-field cuboids on top of the STLB/MTLB entry container
    [
      { x: -3.9, w: 3.4, col: 0x0284c7 },
      { x: -0.5, w: 2.8, col: 0x7c3aed },
      { x:  2.4, w: 2.1, col: 0x10b981 },
      { x:  4.6, w: 1.6, col: 0xf59e0b }
    ].forEach(c => {
      const cb = makeEdgesBox(c.w, 0.66, 0.62, pteLit ? 0xb45309 : c.col, pteLit ? 0xfde047 : 0xbae6fd, 0.95, 0.36);
      cb.position.set(c.x, -1.65, 0.34);
      g.add(cb);
    });
    addLabelFn(pte, '_SetPage: (gctUINT32) PA | (Ext<<4) | W | P', 't4-cell t7-mutex-tag ' + (pteLit ? 'active-field' : 'done-field'), null, {
      nodeId: 't7_mmu_pte', dy: 2, anchorCfg: { ax: 0, ay: -0.45, az: 0, attach: 'top' }
    });

    return { group: g };
  }

  // -------------------------------------------------------------------
  // SPECIALIZED MODEL 11: WaitLinkCommandRack3D (WLFE Command Ring)
  // Chassis 13.4 x 9.4 — _StartWaitLinkFE / _CommitWaitLinkOnce / gckCOMMAND_Commit
  // -------------------------------------------------------------------
  function buildWaitLinkCommandRack3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : -5.1;
    const cy = o.cy !== undefined ? o.cy : -8.3;
    const sc = o.scale || 1.0;
    const wl = o.state || { litIdx: -1 };
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x0b1528, 0xf59e0b, 1.0, 0.36);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0xd97706, 0xfef08a, 0.96, 0.48);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, 'WaitLinkCommandRack3D\n(struct _gckCOMMAND · WLFE)', 't4-layer-tag', {
      title: 'gckCOMMAND WLFE WAIT-LINK 环',
      structId: 'gckCOMMAND',
      desc: '_StartWaitLinkFE(L1571) 启动后 FE 在 WAIT 空转；gckCOMMAND_Commit(L2931) → _CommitWaitLinkOnce(L1964) 追加 CmdBuf 并覆写 waitPos LINK(L2520) 无缝跳转下一帧！',
      loc: 'hal/kernel/gc_hal_kernel_command.c:1571,1964,2520,2931'
    }, { nodeId: 't7_wl_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const slots = [
      { id: 'cmd',  txt: 'gcsQUEUE *\nCmdBuf (_Commit)',  x: -4.65, y:  1.95, col: 0x0284c7 },
      { id: 'wait', txt: 'gctUINT32\nwaitPos (L2520)',    x: -1.55, y: -1.15, col: 0x059669 },
      { id: 'link', txt: 'gctPOINTER\nWLFE_WaitLink',    x:  1.55, y:  1.95, col: 0x7c3aed },
      { id: 'irq',  txt: 'gctSIGNAL\nINTR Event',        x:  4.65, y: -1.15, col: 0xd97706 }
    ];
    slots.forEach((s, idx) => {
      const lit = idx === wl.litIdx;
      const isBot = idx % 2 === 1;
      const m = makeEdgesBox(2.55, 1.15, 0.90, lit ? 0xf59e0b : s.col, lit ? 0xfde047 : 0xfef3c7, 0.96, lit ? 0.72 : 0.36);
      m.position.set(s.x, s.y, 0);
      g.add(m);
      addLabelFn(m, s.txt, 't4-cell prio-cell ' + (isBot ? 'prio-bot ' : '') + (lit ? 'active-field' : 'done-field'), null, {
        nodeId: `t7_wl_${s.id}`,
        dy: isBot ? 4 : -4,
        anchorCfg: { ax: 0, ay: isBot ? -0.55 : 0.55, az: 0, attach: isBot ? 'top' : 'bottom' }
      });
      if (idx < slots.length - 1) {
        g.add(makeStraightArrow(new THREE.Vector3(s.x + 1.1, s.y, 0), new THREE.Vector3(slots[idx + 1].x - 1.1, slots[idx + 1].y, 0), 0x38bdf8, 0.042));
      }
    });

    const retCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(4.5, -1.6, 0),
      new THREE.Vector3(4.5, -2.9, -0.8),
      new THREE.Vector3(-4.5, -2.9, -0.8),
      new THREE.Vector3(-4.5, 1.0, 0)
    ]);
    g.add(new THREE.Mesh(
      new THREE.TubeGeometry(retCurve, 28, 0.04, 8, false),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.45 })
    ));

    return { group: g };
  }

  // -------------------------------------------------------------------
  // SPECIALIZED MODEL 12: TaOpVxPipelineRack3D (libvx.so / nbrun OpenVX Graph)
  // Chassis 13.4 x 9.4 — Authentic OpenVX nodes & NBG import (userspace)
  // -------------------------------------------------------------------
  function buildTaOpVxPipelineRack3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : -5.1;
    const cy = o.cy !== undefined ? o.cy : -8.3;
    const sc = o.scale || 1.0;
    const vx = o.state || { mode: 'taop', litIdx: -1 };
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x0b1228, 0xa855f7, 1.0, 0.36);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const isNbrun = vx.mode === 'nbrun';
    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x7c3aed, 0xe9d5ff, 0.96, 0.48);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, isNbrun ? 'TaOpVxPipelineRack3D\n(vsi_nn_graph_t * · NBG+OVX)' : 'TaOpVxPipelineRack3D\n(vx_graph · vx_node[] · libvx)', 't4-layer-tag file-tag', {
      title: isNbrun ? 'nbrun 用户态推理流水线' : 'ta_op OpenVX 多节点图流水线',
      structId: 'vx_graph',
      desc: isNbrun
        ? 'nbrun/main.c 用户态依次执行 vxImportKernelFromURL(L274) → vnn_CreateNeuralNetwork(L317) → vxSetGraphAttribute(DEVICE_INDEX, L332) → vnn_VerifyGraph(L336) → pthread_create(L344)！'
        : 'ta_op/vx_common.c 以 vx_node 串联前处理算子，HOST_PHYSICAL 零拷贝传 phys 指针 (L448) 并可按 kernel 选择器下发给双 NPU！',
      loc: isNbrun ? 'asymmetric_quantized-u8/nbrun/main.c:274,317,332,336,344' : 'ta_op/vx_common.c:448,479,840,866'
    }, { nodeId: 't7_vx_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const steps = isNbrun
      ? [
          { id: 'n0', txt: 'ImportKernel\n(L274 URL)',    x: -4.65, y:  1.95, col: 0x7c3aed },
          { id: 'n1', txt: 'CreateNN\n(L317 · 1 NBG)',   x: -1.55, y: -1.15, col: 0x6366f1 },
          { id: 'n2', txt: 'DEV_INDEX\n(L332 · core)',   x:  1.55, y:  1.95, col: 0x0284c7 },
          { id: 'n3', txt: 'ProcessGraph\n(L344 thread)', x: 4.65, y: -1.15, col: 0x10b981 }
        ]
      : [
          { id: 'n0', txt: 'HOST_PHYSICAL\n(L448 YUV)', x: -4.65, y:  1.95, col: 0x0284c7 },
          { id: 'n1', txt: 'vx_node[0..2]\n(L840)',     x: -1.55, y: -1.15, col: 0x7c3aed },
          { id: 'n2', txt: 'vx_node[3..5]\n(L866/877)', x:  1.55, y:  1.95, col: 0x6366f1 },
          { id: 'n3', txt: 'vxProcessGraph\n(kernel)',  x:  4.65, y: -1.15, col: 0x10b981 }
        ];
    steps.forEach((s, idx) => {
      const lit = idx === vx.litIdx;
      const isBot = idx % 2 === 1;
      const m = makeEdgesBox(2.55, 1.15, 0.90, lit ? 0xd97706 : s.col, lit ? 0xfde047 : 0xe9d5ff, 0.96, lit ? 0.72 : 0.36);
      m.position.set(s.x, s.y, 0);
      g.add(m);
      addLabelFn(m, s.txt, 't4-cell prio-cell ' + (isBot ? 'prio-bot ' : '') + (lit ? 'active-field' : 'done-field'), null, {
        nodeId: `t7_vx_${s.id}`,
        dy: isBot ? 4 : -4,
        anchorCfg: { ax: 0, ay: isBot ? -0.55 : 0.55, az: 0, attach: isBot ? 'top' : 'bottom' }
      });
      if (idx < steps.length - 1) {
        g.add(makeStraightArrow(new THREE.Vector3(s.x + 1.1, s.y, 0), new THREE.Vector3(steps[idx + 1].x - 1.1, steps[idx + 1].y, 0), 0xc084fc, 0.042));
      }
    });

    return { group: g };
  }

  // -------------------------------------------------------------------
  // SPECIALIZED MODEL 13: PmPowerStateRack3D (gcvPOWER_ON/IDLE/SUSPEND/OFF)
  // Chassis 5.0 x 8.5 — hardware->chipPowerState & _PmClockControl (L5591-6122)
  // -------------------------------------------------------------------
  function buildPmPowerStateRack3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : 5.7;
    const cy = o.cy !== undefined ? o.cy : -8.3;
    const sc = o.scale || 1.0;
    const pm = o.state || { activeIdx: 0 };
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(7.0, 8.5, 0.28, 0x160f30, 0x34d399, 1.0, 0.40);
    back.position.set(0, -0.35, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(6.4, 0.24, 0.28, 0x059669, 0xa7f3d0, 0.96, 0.50);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 5.20, 0);
    g.add(hdr);
    addLabelFn(hdr, 'enum _gceCHIPPOWERSTATE\n(gckHARDWARE · PmClockControl)', 't4-layer-tag pm-hdr-tag', {
      title: 'gckHARDWARE chipPowerState 状态机',
      structId: 'gckHARDWARE',
      desc: 'gc_hal_kernel_hardware.c:5591-6122 定义 4 种核心电源态，经 _PmClockControl() 控时钟门控与 suspend/resume 回调！',
      loc: 'hal/kernel/arch/gc_hal_kernel_hardware.c:5591-5592,5676-5718,5946'
    }, { nodeId: 't7_pm_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const states = [
      'gcvPOWER_ON (0)',
      'gcvPOWER_IDLE (1)',
      'gcvPOWER_SUSPEND (2)',
      'gcvPOWER_OFF (3)'
    ];
    const slotYs = [2.75, 0.75, -1.25, -3.25];
    states.forEach((nm, i) => {
      const lit = i === pm.activeIdx;
      const b = makeEdgesBox(6.2, 0.58, 0.50, lit ? 0xd97706 : 0x064e3b, lit ? 0xfde047 : 0x6ee7b7, lit ? 0.98 : 0.72, lit ? 0.72 : 0.26);
      b.position.set(0, slotYs[i], 0);
      g.add(b);
      addLabelFn(b, nm, 't1-dsp-slot pm-slot-lbl ' + (lit ? 'chain-lit' : 'dim-field'), null, { nodeId: `t7_pm_${i}`, noLeader: true });
    });

    return { group: g };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 14: ProcSysFsTree3D (procfs / sysfs Dirs · Files · Symlinks)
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

    const back = makeEdgesBox(22.0, 14.0, 0.28, 0x081426, 0x0ea5e9, 1.0, 0.36);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(20.0, 0.24, 0.28, 0x0284c7, 0x7dd3fc, 0.96, 0.48);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 8.2, 0);
    g.add(hdr);
    addLabelFn(hdr, st.hdrLabel || 'ProcSysFsTree3D\n(struct proc_dir_entry * · class * · device *)', 't4-layer-tag', {
      title: st.hdrLabel || 'ProcSysFsTree3D',
      desc: st.desc || '真实映射 gckDEBUGFS_Node / class_create / device_create / proc_create_data 在内核 procfs / sysfs 中新建的目录、属性文件、设备节点与符号链接。',
      loc: st.loc || 'gc_hal_kernel_driver.c · gc_hal_kernel_debugfs.c'
    }, { nodeId: 't7_ps_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const nodes = Array.isArray(st.nodes) ? st.nodes.slice(0, 6) : [];
    const defaultPos = nodes.length <= 4
      ? [[-7.2, 3.8], [7.2, 3.8], [-7.2, -3.8], [7.2, -3.8]]
      : [[-7.2, 4.4], [7.2, 4.4], [-7.2, 0.0], [7.2, 0.0], [-7.2, -4.4], [7.2, -4.4]];
    const nodeMeshes = [];
    let focusMesh = back;

    nodes.forEach((nd, i) => {
      const pos = nd.pos || defaultPos[i] || [0, 0];
      const kind = nd.kind || 'file';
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

      const cls = 't4-cell t7-gp-cell t7-ps-cell ' + (isLit ? 'active-field' : (isDel ? 'del-field' : (isPend ? 'dim-field' : 'done-field')));
      addLabelFn(m, nd.label || '', cls, nd.meta || {
        title: (nd.label || '').replace(/\n/g, ' '),
        pills: [[isDel ? 'amber' : 'blue', kind.toUpperCase()]],
        desc: nd.desc || '当前代码拍真实创建/挂载或移除的内核虚拟文件系统节点。',
        loc: st.loc || ''
      }, { nodeId: `t7_ps_n${i}`, noLeader: true });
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
  // CANONICAL MODEL 15: StructTower3D (1:1 Dynamic 3D Struct Tower)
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
      const isOps = String(f.type || '').includes('(*)') || String(f.name || '').includes('ops');
      const col = isLit ? 0xfde047 : (hasSub ? 0xfbbf24 : (isOps ? 0xa78bfa : (f.key ? 0x34d399 : 0x38bdf8)));
      const bw = isLit ? 0.88 : (hasSub ? 0.64 : 0.42);
      const brick = makeEdgesBox(bw, sliceH, towerD + (isLit ? 0.42 : (hasSub ? 0.28 : 0.14)), col, col, 0.96, isLit ? 0.92 : (hasSub ? 0.50 : 0.24));
      brick.position.set(towerW * 0.5 + bw * 0.45, yOff, 0);
      tG.add(brick);
      fieldBrickMap[fi] = brick;
    });

    return { group: tG, focusMesh: cap, box, towerW, towerH, towerD, fieldBrickMap, fieldCount: fields.length };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 17: ArrayCuboidRack3D (Filled-Background Rect + 3D Element Cuboids)
  // Renders kernel pointer/index arrays (chrdevs[255], queues[], g_npu_drv[])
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
      violet:  { backFill: 0x171033, backEdge: 0x8b5cf6, hdrFill: 0x6d28d9, hdrEdge: 0xc4b5fd, usedFill: 0x5b21b6, usedEdge: 0xa78bfa, tagCls: 'map-tag' },
      amber:   { backFill: 0x1f1708, backEdge: 0xf59e0b, hdrFill: 0xb45309, hdrEdge: 0xfde047, usedFill: 0x92400e, usedEdge: 0xfbbf24, tagCls: 'map-tag' },
      sky:     { backFill: 0x081b2e, backEdge: 0x38bdf8, hdrFill: 0x0284c7, hdrEdge: 0x7dd3fc, usedFill: 0x0369a1, usedEdge: 0xbae6fd, tagCls: '' }
    }[accent] || { backFill: 0x0a241b, backEdge: 0x10b981, hdrFill: 0x059669, hdrEdge: 0x34d399, usedFill: 0x047857, usedEdge: 0x6ee7b7, tagCls: '' };

    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const rows = Array.isArray(st.rows) ? st.rows.slice(0, 6) : [];
    const nRows = Math.max(1, rows.length);
    const pitch = o.pitch || 3.05;
    const backH = o.backH || Math.max(12.8, nRows * pitch + 2.4);
    const backW = o.backW || 6.4;
    const back = makeEdgesBox(backW, backH, 0.30, ACC.backFill, ACC.backEdge, 1.0, 0.42);
    back.position.set(0, -0.45, -0.48);
    g.add(back);

    const hdrY = o.hdrY !== undefined ? o.hdrY : (backH * 0.5 + 0.90);
    const bracket = makeEdgesBox(backW - 0.6, 0.26, 0.30, ACC.hdrFill, ACC.hdrEdge, 0.96, 0.48);
    bracket.position.set(0, hdrY, 0);
    g.add(bracket);
    const nidPfx = o.nodeIdPrefix || ('t7_arr_' + (st.id || 'tbl'));
    const cTypeHint = st.typeName ? `\n(${st.typeName})` : (st.colHeader ? `\n(${String(st.colHeader).replace(/\n/g, ' ')})` : '');
    const hdrText = `${st.hdrLabel || 'ArrayCuboidRack3D'}${cTypeHint}`;
    addLabelFn(bracket, hdrText, `t4-layer-tag ${ACC.tagCls}`, {
      title: st.metaTitle || st.hdrLabel || 'ArrayCuboidRack3D',
      structId: st.structId || null,
      desc: st.desc || '背景填充矩形容器 + 每个数组元素对应一个凸出 3D 长方体，清晰展现下标元素新增/修改/释放与主表分离关系。',
      loc: st.loc || ''
    }, { nodeId: `${nidPfx}_hdr`, dy: o.hdrDy !== undefined ? o.hdrDy : -6, anchorCfg: { ax: 0, ay: 0.13, az: 0, attach: 'bottom' } });

    const topSlotY = ((nRows - 1) * pitch) * 0.5 - 0.45;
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

      const cw = isDimSlot ? (backW - 2.0) : (backW - 1.35);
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
        desc: rw.desc || st.desc || '数组元素 3D 凸出长方体',
        loc: rw.loc || st.loc || ''
      }, {
        nodeId: `${nidPfx}_r${ri}`, noLeader: true
      });
    });

    return { group: g, focusMesh, slots, rowMeshes };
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

  global.CodeExplainer3DPrefabs = {
    version: 'v43',
    models: [
      'ChronoCallTree3D',
      'DevtmpfsWoodTree3D',
      'VfsTripleMatrix3D',
      'AnonInodesFops3D',
      'CdevMapProbesRack3D',
      'gckDEVICE_DispatchRack3D',
      'LinkedList1DStrip3D',
      'SelectorPriorityArray3D',
      'ArrayCuboidRack3D',
      'PlatformDtConfigRack3D',
      'MmuPageTableRack3D',
      'WaitLinkCommandRack3D',
      'TaOpVxPipelineRack3D',
      'PmPowerStateRack3D',
      'ProcSysFsTree3D',
      'LiveKernelStateShell3D',
      'StructTower3D',
      'Struct2ColCard3D',
      'MakefileBuildTree3D',
      'Cdev4StationModal3D',
      'TimelineCodeBeatSync',
      'FileFunctionWorkbench3D'
    ],
    makeEdgesBox: makeEdgesBox,
    makeStraightArrow: makeStraightArrow,
    makeOrthoBranch: makeOrthoBranch,
    createDevtmpfsBud: createDevtmpfsBud,
    computeChronoTreeDepths: computeChronoTreeDepths,
    createChronoCallTree3D: createChronoCallTree3D,
    buildCanonicalChronoCallTree3D: buildCanonicalChronoCallTree3D,
    buildCdevMapRow: buildCdevMapRow,
    buildMatureVfsTripleMatrix3D: buildMatureVfsTripleMatrix3D,
    buildMatureCdevMapRack3D: buildMatureCdevMapRack3D,
    buildGckDeviceDispatchRack3D: buildGckDeviceDispatchRack3D,
    buildMatureAnonInodes3D: buildMatureAnonInodes3D,
    buildMatureLinkedList1D3D: buildMatureLinkedList1D3D,
    buildSelectorPriorityArray3D: buildSelectorPriorityArray3D,
    buildPlatformDtConfigRack3D: buildPlatformDtConfigRack3D,
    buildMmuPageTableRack3D: buildMmuPageTableRack3D,
    buildWaitLinkCommandRack3D: buildWaitLinkCommandRack3D,
    buildTaOpVxPipelineRack3D: buildTaOpVxPipelineRack3D,
    buildPmPowerStateRack3D: buildPmPowerStateRack3D,
    buildCrossLibLinkedList3D: buildCrossLibLinkedList3D,
    buildMatureDevtmpfsWoodTree3D: buildMatureDevtmpfsWoodTree3D,
    buildMatureProcSysFsTree3D: buildMatureProcSysFsTree3D,
    buildMatureStructTower3D: buildMatureStructTower3D,
    buildMatureArrayTable3D: buildMatureArrayTable3D,
    renderKernelStateShellHtml: renderKernelStateShellHtml,
    bindKernelStateShellEvents: bindKernelStateShellEvents,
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
