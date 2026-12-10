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

    const leaves = [];
    stepDefs.forEach(bd => {
      group.add(makeOrthoBranch([
        new THREE.Vector3(trunkX, bd.y, 0),
        new THREE.Vector3(trunkX + 1.15, bd.y, 0)
      ], 0.055, bd.col || 0x92400e).mesh);
      const leaf = makeEdgesBox(0.74, 0.42, 0.54, bd.col || 0xf59e0b, 0xfef3c7, 0.96);
      leaf.position.set(trunkX + 1.15, bd.y, 0);
      group.add(leaf);
      if (typeof registerFn === 'function') registerFn(bd, leaf, group);
      leaves.push({ step: bd.step, id: bd.id, mesh: leaf, baseLbl: bd.lbl });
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

    const minY = Math.min.apply(null, ys.concat([isLeftOrigin ? yBot : yBot * 0.65])) - (o.trunkPadBot !== undefined ? o.trunkPadBot : (isLeftOrigin ? 0.8 : 1.5));
    const maxY = Math.max.apply(null, ys.concat([isLeftOrigin ? yTop : 8.0])) + (o.trunkPadTop !== undefined ? o.trunkPadTop : (isLeftOrigin ? 1.0 : 2.0));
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
    hdrBar.position.set(trunkX + (o.hdrDx !== undefined ? o.hdrDx : 2.6), o.hdrY !== undefined ? o.hdrY : 14.60, 0);
    g.add(hdrBar);
    addLabelFn(hdrBar, o.headerLabel || '时序调用树\n(ChronoCallTree)', `t4-layer-tag ${tagCls}`, o.headerMeta || null, {
      nodeId: o.hdrNodeId || 't7_tree_hdr', dy: -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' }
    });

    const leafMeshes = [];
    stepDefs.forEach((sd, idx) => {
      if (sd.visible === false) { leafMeshes.push(null); return; }
      const y = ys[idx];
      const depthShift = (sd.depth || 0) * 0.24;
      const rung = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.045, 0.78 + depthShift, 8),
        new THREE.MeshStandardMaterial({ color: isUserspace ? 0x6d28d9 : (isKernelTrigger ? 0x047857 : (isSdk ? 0x0369a1 : 0x92400e)) })
      );
      rung.rotation.z = Math.PI * 0.5;
      rung.position.set(trunkX + (0.78 + depthShift) * 0.5, y, 0);
      g.add(rung);

      const defaultCol = isUserspace ? 0x8b5cf6 : (isKernelTrigger ? 0x10b981 : 0x38bdf8);
      const col = sd.isCaller ? (isKernelTrigger ? 0x059669 : 0x9333ea) : (sd.isActive ? 0xf59e0b : (sd.isExternal ? 0xa855f7 : (sd.isDone ? 0x10b981 : (sd.col || defaultCol))));
      const leafEdge = isUserspace ? 0xe9d5ff : (isKernelTrigger ? 0xa7f3d0 : (sd.isActive ? 0xfde047 : 0xfef3c7));
      const leaf = makeEdgesBox(0.76, 0.42, 0.54, col, leafEdge, 0.96, sd.isActive ? 0.72 : 0.45);
      leaf.position.set(trunkX + 1.12 + depthShift, y, 0);
      g.add(leaf);
      leafMeshes.push(leaf);

      const stateCls = isUserspace ? 'tree-user' : (isKernelTrigger ? 'tree-trigger' : (sd.isCaller ? 'tree-caller' : (sd.isActive ? 'tree-active-now' : (sd.isDone ? 'tree-done' : 'tree-pending'))));
      const txt = sd.isActive ? `${sd.lbl} ★` : sd.lbl;
      addLabelFn(leaf, txt, `tree-row boot ${stateCls} ${o.rowCls || ''}`, sd.meta || null, {
        nodeId: sd.nodeId || `${o.nodeIdPrefix || 't7_tree_'}${idx}`,
        dx: 4,
        dy: 0,
        anchorCfg: { ax: 0.38, ay: 0, az: 0, attach: 'left' },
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
    const back = makeEdgesBox(13.4, 12.8, 0.28, 0x0b1528, 0x1e3a5f, 0.92, 0.42);
    back.position.set(0, -0.45, -0.42);
    g.add(back);

    // Exact Top Layer Ownership Brackets (raised to y = +10.1 so open() file#1 clears 列3!)
    const clsReady = st.stage !== 'none';
    const hasFile = st.stage === 'fops_swapped';
    const staticBracket = makeEdgesBox(8.2, 0.24, 0.28, clsReady ? 0x0284c7 : 0x1e293b, clsReady ? 0x7dd3fc : 0x475569, 0.96, 0.48);
    staticBracket.position.set(-2.35, 10.10, 0);
    g.add(staticBracket);
    addLabelFn(staticBracket, clsReady ? 'VFS×devtmpfs\n静态(dentry+inode)' : 'VFS×devtmpfs\n(未create)',
      't4-layer-tag ' + (st.litClass ? 'active-field' : ''), {
        title: 'VfsTripleMatrix3D · 静态两列 (devtmpfs dentry + inode)',
        structId: 'super_block',
        desc: '1:1 复刻 Tab 1 / Tab 4 三列立体网格：前两列(dentry+inode)属于 VFS×devtmpfs 静态层；第3列 struct file #1 在每次 open() 时动态创建并 replace_fops 换成真 fops！',
        loc: 'drivers/base/devtmpfs.c:204 · fs/inode.c:2336 · fs/char_dev.c:412'
      }, { nodeId: 't7_vfs_static_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const fileBracket = makeEdgesBox(3.6, 0.24, 0.28, hasFile ? 0x7c3aed : 0x1e293b, hasFile ? 0xc4b5fd : 0x475569, 0.96, hasFile ? 0.48 : 0.22);
    fileBracket.position.set(4.70, 10.10, 0);
    g.add(fileBracket);
    addLabelFn(fileBracket, 'open()句柄\n(file #1)', 't4-layer-tag file-tag ' + (st.litFile ? 'active-field' : ''), {
      title: 'open() 动态句柄层: chrdev_open() → replace_fops()',
      structId: 'file',
      desc: 'S2 先继承 &def_chr_fops，S3 chrdev_open 按 i_rdev 撞右图 cdev_map 取真 fops，S4 replace_fops 换成真实驱动 fops！',
      loc: 'fs/open.c:932 · fs/char_dev.c:412'
    }, { nodeId: 't7_vfs_file_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    // Exact 3 Column Headers (x = [-4.7, 0.0, +4.7], y = +7.35 -> clear above back!)
    const xs = [-4.7, 0.0, 4.7];
    const colHdrs = [
      { lbl: '列1: dentry\n(Path路径)', col: 0x0284c7, edge: 0x7dd3fc },
      { lbl: '列2: inode\n(i_rdev)',    col: 0xd97706, edge: 0xfcd34d },
      { lbl: '列3: file#1\n(f_op 换表)', col: 0x7c3aed, edge: 0xc4b5fd }
    ];
    colHdrs.forEach((ch, ci) => {
      const hm = makeEdgesBox(3.45, 0.42, 0.42, ch.col, ch.edge, 0.95, 0.36);
      hm.position.set(xs[ci], 7.35, 0);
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

    // Exact 5 Canonical Row Positions inside 13.4 x 14.0 Grid Frame (matching Tab 1!)
    const rowYs = [4.8, 2.4, 0.0, -2.4, -4.8];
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
            new THREE.BoxGeometry(9.4, 0.05, 0.08),
            new THREE.MeshStandardMaterial({ color: 0x1e293b })
          );
          waitConn.position.set(0, ry, -0.14);
          g.add(waitConn);
          const ghost = makeEdgesBox(10.8, 0.46, 0.24, 0x0f172a, 0x334155, 0.35, 0.14);
          ghost.position.set(0, ry, 0);
          g.add(ghost);
          if (ri === 1) {
            const shortK = String(rw.key || '').replace('carveout-heap-', 'co-');
            addLabelFn(ghost, `(${shortK}\n尚未注册)`, 't4-cell dim-field', null, {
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

      const c0Cls = 't4-cell ' + (isFocus && st.litDentry ? 'active-field' : (isFocus ? 'done-field' : 'dim-field'));
      const c1Cls = 't4-cell ' + (isFocus && st.litInode ? 'active-field' : (isFocus ? 'done-field' : 'dim-field'));
      const c2Cls = 't4-cell ' + (dOpen ? (st.litFile ? 'active-field' : 'done-field') : 'dim-field');

      addLabelFn(dMesh, rw.path, c0Cls, {
        title: `列1: dentry (${rw.key})`, structId: 'dentry',
        desc: 'devtmpfs dentry 只管目录树路径，d_inode 指向列2 inode。', loc: 'drivers/base/devtmpfs.c:219'
      }, { nodeId: `t7_vfs_r${ri}_c0`, dy: 3, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });

      addLabelFn(iMesh, `i_rdev=${rw.rdev}\n${dOpen ? 'i_cdev缓存' : '&def_chr_fops'}`, c1Cls, {
        title: `列2: inode (i_rdev=${rw.rdev})`, structId: 'inode',
        desc: 'init_special_inode 写入整数 dev_t 与 &def_chr_fops；首次 open 缓存 i_cdev。', loc: 'fs/inode.c:2336 · fs/char_dev.c:395'
      }, { nodeId: `t7_vfs_r${ri}_c1`, dy: 3, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });

      const activeFops = st.fopsLabel || (rw.key === 'galcore' ? '&driver_fops' : '&dma_heap_fops');
      const fTxt = rw.isMisc
        ? (dOpen ? '&misc→\n&carveout_lookup' : 'misc→lookup\n(二次换fops)')
        : (dOpen ? `${activeFops}\n[priv=${st.priv || 'XA[0]'}]` : (isFocus ? '&def_chr_fops\n(未open)' : `共用 fops\n(${activeFops})`));
      addLabelFn(fMesh, fTxt, c2Cls, {
        title: `列3: struct file #1 (${rw.key})`, structId: 'file',
        desc: dOpen ? '已由 replace_fops 替换成真实 fops 并填入 private_data！' : '尚未 open()，未创建打开句柄 struct file。', loc: 'fs/char_dev.c:412 · dma-heap.c:208'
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

    const back = makeEdgesBox(5.0, 12.8, 0.28, 0x0b1528, 0x1e3a5f, 0.92, 0.42);
    back.position.set(0, -0.45, -0.42);
    g.add(back);

    const bracket = makeEdgesBox(4.6, 0.24, 0.28, 0x059669, 0x34d399, 0.96, 0.48);
    bracket.position.set(0, 10.10, 0);
    g.add(bracket);
    addLabelFn(bracket, '字符驱动映射表\n(cdev_map)', 't4-layer-tag map-tag', {
      title: 'CdevMapProbesRack3D (struct kobj_map)',
      structId: 'kobj_map',
      desc: '1:1 复刻 Tab 1 / Tab 4 机架：probes[MAJOR(dev)%255] 只认 dev_t 整数不存路径名！M250 的 4 个次设备共用 1 份 &dma_heap_fops 顶冠。',
      loc: 'drivers/base/map.c:19-30 · fs/char_dev.c:479'
    }, { nodeId: 't7_cdev_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const rackHdr = makeEdgesBox(4.1, 0.42, 0.42, 0x1e3a5f, 0x38bdf8, 0.95, 0.42);
    rackHdr.position.set(0, 7.35, 0);
    g.add(rackHdr);
    addLabelFn(rackHdr, 'cdev_map->\nprobes[255]', 't4-box', null, {
      nodeId: 't7_cdev_rackhdr', dy: -7, anchorCfg: { ax: 0, ay: 0.21, az: 0, attach: 'bottom' }
    });

    // Row 0: Primary registered major slot at y = +4.80 (world +10.20 matching Tab 1!)
    let m250Anchor = null, m250Cap = null;
    if (cd.mode === 'none') {
      const maj = cd.major || 250;
      m250Anchor = makeEdgesBox(4.0, 0.62, 0.72, 0x0f172a, 0x475569, 0.55, 0.2);
      m250Anchor.position.set(0, 4.80, 0);
      g.add(m250Anchor);
      addLabelFn(m250Anchor, `chrdevs[${maj}] 未分配\n(probes[${maj}] 0 条目)`, 't4-cell dim-field', null, {
        nodeId: 't7_cdev_m250_none', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' }
      });
      m250Cap = m250Anchor;
    } else if (cd.mode === 'shared199') {
      const barLit = cd.lit === 'pillar0';
      const bar = makeEdgesBox(4.15, 0.66, 0.72, barLit ? 0xd97706 : 0xfbbf24, barLit ? 0xfde047 : 0xfef08a, 0.96, barLit ? 0.68 : 0.40);
      bar.position.set(0, 4.80, 0);
      g.add(bar);
      addLabelFn(bar, 'M199: &driver_fops\n[galcore 0..255 共享]', 't4-cell ' + (barLit ? 'active-field' : 'done-field'), {
        title: 'M199: galcore (&driver_fops · 0..255 全段共享)',
        structId: 'cdev',
        desc: 'register_chrdev(199, "galcore", &driver_fops) 向 probes[199] 插入一根 range=256 共享横条（双核共用 /dev/galcore）。',
        loc: 'hal/os/linux/kernel/gc_hal_kernel_driver.c:1038'
      }, { nodeId: 't7_cdev_m199', dy: 4, anchorCfg: { ax: 0, ay: -0.33, az: 0, attach: 'top' } });
      m250Anchor = bar;
      m250Cap = bar;
    } else if (cd.mode === 'reserve') {
      m250Anchor = makeEdgesBox(4.0, 0.62, 0.72, 0x451a03, 0xfbbf24, 0.85, 0.42);
      m250Anchor.position.set(0, 4.80, 0);
      g.add(m250Anchor);
      addLabelFn(m250Anchor, 'chrdevs[250]占号\n(0柱·尚无fops)', 't4-cell ' + (cd.lit === 'reserve' ? 'active-field' : 'done-field'), {
        title: 'chrdevs[250] 主设备号占位（尚无 cdev 柱）', structId: 'char_device_struct',
        desc: 'alloc_chrdev_region() 仅登记 /proc/devices 主号 250；必须等 cdev_add() 才会把 struct probe 插入 probes[250]！',
        loc: 'fs/char_dev.c:96-145,236'
      }, { nodeId: 't7_cdev_reserve', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });
      m250Cap = m250Anchor;
    } else if (cd.mode === 'deleted') {
      m250Anchor = makeEdgesBox(4.0, 0.62, 0.72, 0x4c0519, 0xf43f5e, 0.82, 0.48);
      m250Anchor.position.set(0, 4.80, 0);
      g.add(m250Anchor);
      addLabelFn(m250Anchor, '- M250第0柱已删!\n(cdev_del 摘桶)', 't4-cell del-field', null, {
        nodeId: 't7_cdev_del', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' }
      });
      m250Cap = m250Anchor;
    } else {
      const m250G = new THREE.Group();
      m250G.position.set(0, 4.80, 0);
      g.add(m250G);
      const tray = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.22, 0.88), new THREE.MeshStandardMaterial({ color: 0x172554, roughness: 0.5 }));
      tray.position.set(0, -0.26, 0);
      m250G.add(tray);

      const cnt = cd.mode === 'pillar1' ? 1 : 4;
      const pilColors = [0x84cc16, 0x10b981, 0x38bdf8, 0x2dd4bf];
      const pillars = [];
      for (let k = 0; k < cnt; k++) {
        const px = cnt === 1 ? -1.45 : (-1.45 + k * 0.96);
        const isLit = (k === 0 && cd.lit === 'pillar0') || (k === cd.litIdx);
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
      const cap = makeEdgesBox(4.1, 0.22, 0.72, 0x10b981, 0x6ee7b7, 0.98, 0.55);
      cap.position.set(0, 0.58, 0);
      m250G.add(cap);
      addLabelFn(cap, `M250: ${cnt}柱共用\n&dma_heap_fops`, 't4-cell t7-cdev-cell ' + (cd.lit === 'pillar0' ? 'active-field' : 'done-field'), {
        title: `cdev_map->probes[250] (${cnt} 柱共用 &dma_heap_fops)`,
        structId: 'cdev',
        desc: 'dma-heap.c:304 仅有一份 static &dma_heap_fops；cdev_add() 为每个堆向 probes[250] 插入独立 struct cdev 柱，顶帽共同指向同一份 &dma_heap_fops！',
        loc: 'drivers/dma-buf/dma-heap.c:304,420-421'
      }, { nodeId: 't7_cdev_m250', yOffset: -0.45, dy: 2, anchorCfg: { ax: 0, ay: -0.45, az: 0, attach: 'top' } });
      m250Anchor = pillars[0] || tray;
      m250Cap = cap;
    }

    // Invariant Baseline Reference Buckets (M10, M226, M1) — identical to Tab 1 Zone 3 Upper!
    let miscBarMesh = null;
    [
      { major: 10,  y: 1.90,  col: 0x0ea5e9, lbl: cd.miscLabel || 'M10: &misc_fops\n[共享条 m126]',
        title: cd.miscTitle || 'M10: MISC_MAJOR (&misc_fops · 10:126 carveout-lookup)',
        desc: cd.miscDesc || 'misc_register(&carveout_lookup_dev) 共享 probes[10] 一整段 range=256 的 &misc_fops，open 时二次换表到 &carveout_lookup_fops！',
        loc: cd.miscLoc || 'drivers/char/misc.c:122-165 · carveout_heap.c:775' },
      { major: 226, y: -1.00, col: 0x38bdf8, lbl: 'M226: &drm_fops\n[dri/card0]',
        title: 'M226: DRM_MAJOR (&drm_stub_fops)',
        desc: 'DRM 显示/GPU 驱动框架占据 Major 226 共享长条。',
        loc: 'drivers/gpu/drm/drm_drv.c:1090' },
      { major: 1,   y: -3.90, col: 0x0284c7, lbl: 'M1: &memory_fops\n[mem / null]',
        title: 'M1: MEM_MAJOR (&memory_fops · /dev/mem, /dev/null)',
        desc: 'fs_initcall(chr_dev_init) 静态注册 Major 1 共享长条。',
        loc: 'drivers/char/mem.c:768-792' }
    ].forEach(md => {
      const isMiscLit = md.major === 10 && (cd.mode === 'misc10' || cd.lit === 'misc10');
      const bar = makeEdgesBox(4.1, 0.60, 0.72, isMiscLit ? 0xd97706 : md.col, isMiscLit ? 0xfde047 : 0xbae6fd, 0.94, isMiscLit ? 0.65 : 0.34);
      bar.position.set(0, md.y, 0);
      g.add(bar);
      if (md.major === 10) miscBarMesh = bar;
      addLabelFn(bar, md.lbl, 't4-cell t7-cdev-cell ' + (isMiscLit ? 'active-field' : ''), {
        title: md.title, structId: md.major === 10 ? 'probe' : 'cdev', desc: md.desc, loc: md.loc
      }, { nodeId: `t7_cdev_m${md.major}`, dy: 2, anchorCfg: { ax: 0, ay: -0.30, az: 0, attach: 'top' } });
    });

    return { group: g, probeAnchorMesh: m250Anchor, fopsCapMesh: m250Cap, miscMesh: miscBarMesh };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 4: XArrayDispatchRack3D (1:1 FULL TAB 1 ZONE 3 LOWER!)
  // Chassis 5.0 x 9.4, Bracket y=+4.95, 4 Invariant Slots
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

    const back = makeEdgesBox(5.0, 8.5, 0.28, 0x160f30, 0xa78bfa, 0.92, 0.40);
    back.position.set(0, -0.35, -0.42);
    g.add(back);

    const isPhys = xa.prefix === 'PHYS_XA';
    const isGchal = xa.prefix === 'GCHAL';
    const hdr = makeEdgesBox(4.6, 0.24, 0.28, 0x8b5cf6, 0xddd6fe, 0.96, 0.50);
    hdr.position.set(0, 5.20, 0);
    g.add(hdr);
    addLabelFn(hdr, isGchal ? 'gckDEVICE 分发\n(ioctl 30000)' : (isPhys ? 'carveout_phys_map\n(XArray pfn)' : 'XArray 二级分发\n(iminor→heap->ops)'),
      't4-layer-tag xa-tag', {
        title: isGchal ? 'gckDEVICE_Dispatch / 5-Allocator / coreIndex 路由' : (isPhys ? 'carveout_phys_map XArray (paddr>>PAGE_SHIFT → backing)' : 'dma_heap_minors XArray 二级分发'),
        desc: isGchal ? '唯一 drv_ioctl(30000) 按 command + coreIndex(0=npu1 / 1=npu2) 二级分发到内存分配、MMU 40VA 映射与 WAIT-LINK 命令提交！' : (isPhys ? '按物理页帧 pfn 索引每段 backing，供 CARVEOUT_HEAP_IOCTL_LOOKUP_BY_PHYS 跨进程复原 dma_buf fd。' : '解决 4 个次设备共用 1 份 &dma_heap_fops 后的精细路由：xa_load(&dma_heap_minors, iminor(inode)) 按次号 O(1) 分发到各自的 heap->ops！'),
        loc: isGchal ? 'gc_hal_kernel_driver.c:695 · gc_hal_kernel.c' : (isPhys ? 'drivers/dma-buf/heaps/carveout_heap.c:78-94' : 'drivers/dma-buf/dma-heap.c:56,201,409')
      }, { nodeId: 't7_xa_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const opsNames = xa.opsNames || (isGchal
      ? ['cmd[0]: ATTACH', 'cmd[1]: ALLOC 40VA', 'cmd[2]: vm_mmap', 'cmd[3]: COMMIT WLFE']
      : (isPhys
        ? ['XA[pfn#0]: backing#0', 'XA[pfn#1]: backing#1', 'XA[pfn#2]: (空页帧槽)', 'XA[pfn#3]: (空页帧槽)']
        : ['XA[0]: carveout_ops', 'XA[1]: cacheable_ops', 'XA[2]: system_ops', 'XA[3]: cma_ops']));
    const slotYs = [2.45, 0.65, -1.15, -2.95];
    const nFilled = Math.max(0, xa.slots !== undefined ? xa.slots : 4);
    let activeSlot = back;

    for (let i = 0; i < 4; i++) {
      const filled = i < nFilled;
      const lit = filled && (i === xa.litIdx);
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
      const txt = filled ? opsNames[i] : `XA[${i}]: (空槽位)`;
      const cls = 't1-xa-slot ' + (lit ? 'chain-lit' : (filled ? '' : 'dim-field'));
      addLabelFn(b, txt, cls, null, { nodeId: `t7_xa_${i}`, noLeader: true });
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

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x1a0b2e, 0xa855f7, 0.92, 0.40);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x9333ea, 0xe9d5ff, 0.96, 0.50);
    hdr.position.set(0, 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, 'anon_inodefs (无/dev路径) → file#2 (&dma_buf_fops)', 't4-layer-tag anon-tag', {
      title: 'AnonInodesFops3D (dma_buf_mnt)',
      structId: 'dma_buf',
      desc: '1:1 复刻 Tab 1 中左下匿名文件系统：dma_buf_getfile() 创建无 /dev 路径的 anon:dmabuf 节点与 file#2，挂 &dma_buf_fops 与下方 6 个 ioctl！',
      loc: 'drivers/dma-buf/dma-buf.c:592-717'
    }, { nodeId: 't7_anon_hdr', dy: -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const ready = (an.state === 'dmabuf_ready' || an.state === 'ioctl_ready');
    const isAlloc = an.state === 'allocating';
    const isRel = an.state === 'released';
    const xs = [-4.7, 0.0, 4.7];

    // Row A (y = +2.90): ALLOC | anon:dmabuf crystal + file#2 | &dma_buf_fops
    const rowConn = new THREE.Mesh(
      new THREE.BoxGeometry(9.4, 0.08, 0.12),
      new THREE.MeshStandardMaterial({ color: ready ? 0x9333ea : 0x334155 })
    );
    rowConn.position.set(0, 2.90, -0.14);
    g.add(rowConn);

    const allocBox = makeEdgesBox(3.2, 0.62, 0.54, ready || isAlloc ? 0x10b981 : 0x334155, ready || isAlloc ? 0x6ee7b7 : 0x64748b, 0.95, 0.42);
    allocBox.position.set(xs[0], 2.90, 0);
    g.add(allocBox);
    addLabelFn(allocBox, 'ALLOC ioctl\n(file#1入口)', 't4-cell ' + (isAlloc ? 'active-field' : (ready ? 'done-field' : 'dim-field')), null, {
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
      addLabelFn(fruitMesh, 'anon:dmabuf\n#1001 (fd=4)', 't4-cell active-field', {
        title: 'anon_inode:dmabuf (#1001 · fd=4)', structId: 'dma_buf',
        desc: 'alloc_anon_inode(dma_buf_mnt->mnt_sb) + alloc_file_pseudo(..., &dma_buf_fops) + fd_install(4)！',
        loc: 'drivers/dma-buf/dma-buf.c:687,768,860'
      }, { nodeId: 't7_anon_fruit', dy: 3, anchorCfg: { ax: 0, ay: -0.35, az: 0, attach: 'top' } });
    } else {
      fruitMesh = makeEdgesBox(3.0, 0.54, 0.40, isAlloc ? 0x78350f : (isRel ? 0x4c0519 : 0x1e1b4b), isAlloc ? 0xfde047 : (isRel ? 0xf43f5e : 0x6366f1), 0.78, 0.35);
      fruitMesh.position.set(xs[1], 2.90, 0);
      g.add(fruitMesh);
      const t = isAlloc ? 'allocate()分配中\n(尚未调getfile)' : (isRel ? '- anon:dmabuf已删\n(fput释放)' : '(未ALLOC\n0个dmabuf)');
      addLabelFn(fruitMesh, t, 't4-cell ' + (isAlloc ? 'active-field' : (isRel ? 'del-field' : 'dim-field')), null, {
        nodeId: 't7_anon_slot', dy: 3, anchorCfg: { ax: 0, ay: -0.25, az: 0, attach: 'top' }
      });
    }

    const fopsBox = makeEdgesBox(3.2, 0.62, 0.54, ready ? 0x9333ea : 0x1e293b, ready ? 0xe9d5ff : 0x475569, 0.95, ready ? 0.50 : 0.22);
    fopsBox.position.set(xs[2], 2.90, 0);
    g.add(fopsBox);
    addLabelFn(fopsBox, ready ? 'file#2 →\n&dma_buf_fops' : '(file#2未建)', 't4-cell ' + (ready ? 'done-field' : 'dim-field'), null, {
      nodeId: 't7_anon_f2', dy: 3, anchorCfg: { ax: 0, ay: -0.31, az: 0, attach: 'top' }
    });

    // Rows B & C (y = 0.0 & y = -2.90): Exact 6 dma_buf_ioctl crystals matching Tab 1!
    const specs = [
      { id: 'sync',     txt: 'SYNC\n(原生)',     x: xs[0], y:  0.00, col: 0x38bdf8, key: 'SYNC' },
      { id: 'name',     txt: 'SET_NAME\n(原生)', x: xs[1], y:  0.00, col: 0x22d3ee, key: 'SET_NAME' },
      { id: 'expsync',  txt: 'EXP_SYNC\n(原生)', x: xs[2], y:  0.00, col: 0x0ea5e9, key: 'EXPORT_SYNC' },
      { id: 'impsync',  txt: 'IMP_SYNC\n(原生)', x: xs[0], y: -2.90, col: 0x0284c7, key: 'IMPORT_SYNC' },
      { id: 'phys',     txt: 'PHYS\n(★BSP)',     x: xs[1], y: -2.90, col: 0xec4899, key: 'PHYS' },
      { id: 'subfd',    txt: 'SUBFD\n(★BSP)',    x: xs[2], y: -2.90, col: 0xf59e0b, key: 'SUBFD' }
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

    // Canonical 13.4 x 9.4 dark chassis + steel horizontal track bed
    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x091326, 0x0284c7, 0.90, 0.36);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x0369a1, 0x7dd3fc, 0.96, 0.48);
    hdr.position.set(0, 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, `LinkedList1DStrip3D (${listName}+kref)`, 't4-layer-tag', {
      title: `LinkedList1DStrip3D: LIST_HEAD(${listName})`,
      structId: ls.structId || 'list_head',
      desc: ls.desc || '1:1 复刻 Tab 2 成熟链表条带：固定 LIST_HEAD 哨兵头 + 上方 MUTEX 互斥护栏 + 前侧青色 next → / 后侧琥珀色 ← prev + 轨下循环回环 + 细胞上方堆叠 3D kref 方块！',
      loc: ls.loc || 'drivers/dma-buf/dma-heap.c:52,68,326,456'
    }, { nodeId: 't7_list_hdr', dy: -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const rack = makeEdgesBox(12.4, 0.24, 2.55, 0x0f172a, 0x1e3a5f, 0.95, 0.36);
    rack.position.set(0, -1.55, 0);
    g.add(rack);

    // Overhead amber DEFINE_MUTEX(heap_list_lock) crossbar
    const lockBar = makeEdgesBox(11.4, 0.20, 0.42, ls.locked ? 0xf59e0b : 0xb45309, 0xfef3c7, 0.94, ls.locked ? 0.68 : 0.34);
    lockBar.position.set(0, 2.55, 0);
    g.add(lockBar);
    addLabelFn(lockBar, ls.locked ? `mutex_lock(&${listName}_lock) ★` : `DEFINE_MUTEX(${listName}_lock)`,
      't4-cell t7-mutex-tag ' + (ls.locked ? 'active-field' : 'done-field'), null, {
        nodeId: 't7_list_lock', dy: -4, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' }
      });

    // Fixed 5-column rail: H:LIST_HEAD + Slot[0..3]
    const headX = -4.9;
    const stepX = 2.40;
    const headMesh = makeEdgesBox(1.48, 0.84, 1.65, 0xf59e0b, 0xfef3c7, 0.97, 0.42);
    headMesh.position.set(headX, -0.95, 0);
    g.add(headMesh);
    addLabelFn(headMesh, `H:LIST_HEAD`, 't4-cell t7-list-cell done-field', null, {
      nodeId: 't7_list_head', yOffset: -0.42, dy: 2, anchorCfg: { ax: 0, ay: -0.44, az: 0, attach: 'top' }
    });

    if (items.length === 0) {
      for (let i = 0; i < 4; i++) {
        const vx = headX + (i + 1) * stepX;
        const gCell = makeEdgesBox(1.52, 0.62, 1.35, 0x0f172a, ls.state === 'put_zero' && i === 0 ? 0xf43f5e : 0x334155, 0.45, 0.18);
        gCell.position.set(vx, -0.95, 0);
        g.add(gCell);
        if (i === 1) {
          addLabelFn(gCell, ls.state === 'put_zero' ? '- list_del 已摘除!' : '(空链表 · 0格)',
            't4-cell t7-list-cell ' + (ls.state === 'put_zero' ? 'del-field' : 'dim-field'), null, {
              nodeId: 't7_list_empty', yOffset: -0.36, dy: 4, anchorCfg: { ax: 0, ay: -0.36, az: 0, attach: 'top' }
            });
        }
      }
      return { group: g, headMesh, slots: [] };
    }

    const slotXs = [headX];
    const nodeColors = [0x10b981, 0x34d399, 0x38bdf8, 0x2dd4bf];
    const nodeMeshes = [];
    for (let idx = 0; idx < 4; idx++) {
      const nx = headX + (idx + 1) * stepX;
      if (idx >= items.length) {
        const emptySlot = makeEdgesBox(1.48, 0.54, 1.25, 0x0f172a, 0x334155, 0.35, 0.14);
        emptySlot.position.set(nx, -0.95, 0);
        g.add(emptySlot);
        continue;
      }
      slotXs.push(nx);
      const nm = items[idx];
      const lit = idx === ls.litIdx;
      const baseCol = lit ? 0xd97706 : nodeColors[idx % nodeColors.length];
      const slab = makeEdgesBox(1.56, 0.72, 1.50, baseCol, lit ? 0xfde047 : 0xe2e8f0, 0.96, lit ? 0.68 : 0.34);
      slab.position.set(nx, -0.95, 0);
      g.add(slab);
      nodeMeshes.push(slab);

      // Stacked 3D kref cubes directly on top of the node slab (exact Tab 2 grammar!)
      const kv = (lit && ls.kref !== undefined) ? ls.kref : 1;
      for (let k = 0; k < Math.max(0, Math.min(4, kv)); k++) {
        const kBlk = makeEdgesBox(0.56, 0.30, 0.56, k === 0 ? 0x34d399 : 0xfbbf24, 0xfef3c7, 0.98, 0.50);
        kBlk.position.set(nx, -0.40 + k * 0.34, 0);
        g.add(kBlk);
      }

      if (lit && ls.scanning) {
        const scan = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(1.88, 1.22, 1.85)),
          new THREE.LineBasicMaterial({ color: 0xfde047 })
        );
        scan.position.set(nx, -0.82, 0);
        g.add(scan);
      }

      const shortNm = String(nm).replace('linux,', '').slice(0, 9);
      addLabelFn(slab, `[${idx}] ${shortNm}${lit && ls.kref !== undefined ? `\nk=${ls.kref}` : ''}`,
        't4-cell t7-list-cell ' + (lit ? 'active-field' : 'done-field'), {
          title: `${listName}[${idx}]: ${nm}`,
          structId: ls.structId || 'list_head',
          desc: ls.nodeDesc || '通过双向指针节点遍历内核队列与引用计数生命周期；上方堆叠方块表示 atomic kref / locked 层数。',
          loc: ls.loc || 'drivers/dma-buf/dma-heap.c:73,456'
        }, {
          nodeId: `t7_list_${idx}`,
          yOffset: -0.36,
          dy: idx % 2 === 0 ? 27 : 2,
          anchorCfg: { ax: 0, ay: -0.36, az: 0, attach: 'top' }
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

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x0a1322, 0x92400e, 0.88, 0.34);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x92400e, 0xfbbf24, 0.96, 0.46);
    hdr.position.set(0, 4.95, 0);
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
    soil.position.set(-4.2, -3.55, 0);
    g.add(soil);

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.28, 6.2, 12),
      new THREE.MeshStandardMaterial({ color: 0x6b472f, emissive: 0x78350f, emissiveIntensity: 0.35, roughness: 0.78 })
    );
    trunk.position.set(-4.2, -0.35, 0);
    g.add(trunk);
    addLabelFn(trunk, '/dev (tmpfs根)', 't4-cell done-field', null, {
      nodeId: 't7_wood_root', yOffset: -2.2, dy: 4, anchorCfg: { ax: 0, ay: -2.2, az: 0, attach: 'top' }
    });

    const dirReady = st.stage === 'dev_ready' || st.stage === 'fops_swapped' || st.stage === 'mkdir_ready';
    const limb = makeOrthoBranch([
      new THREE.Vector3(-4.2, 1.35, 0),
      new THREE.Vector3(-0.6, 1.35, 0)
    ], 0.11, dirReady ? 0x8b5a2b : 0x475569).mesh;
    g.add(limb);

    const dirLeaf = makeEdgesBox(2.4, 0.52, 0.56, dirReady ? 0x0284c7 : 0x1e293b, dirReady ? 0x7dd3fc : 0x475569, dirReady ? 0.96 : 0.52, 0.38);
    dirLeaf.position.set(-0.3, 1.35, 0);
    g.add(dirLeaf);
    addLabelFn(dirLeaf, dirReady ? 'dev_mkdir("dma_heap") ★' : '等待 create_path()',
      't4-cell t7-wood-lbl ' + (dirReady ? 'active-field' : 'dim-field'), null, {
        nodeId: 't7_wood_dir', dy: 4, anchorCfg: { ax: 0, ay: -0.26, az: 0, attach: 'top' }
      });

    if (dirReady) {
      const subLimb = makeOrthoBranch([
        new THREE.Vector3(-0.3, 1.15, 0),
        new THREE.Vector3(-0.3, -1.25, 0),
        new THREE.Vector3(2.2, -1.25, 0)
      ], 0.085, 0x6b472f).mesh;
      g.add(subLimb);
      const bud = createDevtmpfsBud({ leafCol: 0x0ea5e9, fruitCol: 0x10b981, isAnon: false });
      bud.group.position.set(2.45, -1.25, 0);
      bud.group.scale.setScalar(1.85);
      g.add(bud.group);
      addLabelFn(bud.inodeMesh, 'carveout-heap [250:0]\n(dentry蓝叶 + inode绿果)', 't4-cell done-field', null, {
        nodeId: 't7_wood_bud', dy: 6, anchorCfg: { ax: 0, ay: -0.45, az: 0, attach: 'top' }
      });
    }

    return { group: g, trunk };
  }

  function renderKernelStateShellHtml(opts) {
    const o = opts || {};
    const esc = o.escHtml || (s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])));
    const secHtml = (o.sections || []).map(sec => `
      <div class="t4-sh-sec">
        <div class="t4-sh-cmd">${esc(sec.header)}</div>
        ${(sec.lines || []).map(([txt, cls]) => `<div class="${cls || 't4-sh-line'}">${esc(txt)}</div>`).join('')}
      </div>`).join('');
    return `
      <div class="t4-sh-head">
        <span class="t4-sh-title">${esc(o.title || '内核外部视图 (/dev · /sys · /proc)')}</span>
        <span class="t4-sh-badge ${o.badgeCls || ''}">${esc(o.badge || '')}</span>
      </div>
      <div class="t4-sh-body">${secHtml}</div>`;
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
    const stepY = Math.min(4.8, Math.max(3.6, 17.5 / Math.max(1, totalRows - 1)));
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(4.0, 22.8, 0.28, 0x0b1028, 0x7c3aed, 0.90, 0.38);
    back.position.set(0, 0, -0.44);
    g.add(back);

    const hdr = makeEdgesBox(3.6, 0.24, 0.28, 0x6d28d9, 0xe9d5ff, 0.96, 0.48);
    hdr.position.set(0, 14.20, 0);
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
    addLabelFn(headMesh, o.headLabel || 'H:用户App', 't4-cell t7-so-cell done-field', o.headMeta || null, {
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
    const cx = o.cx !== undefined ? o.cx : -5.1;
    const cy = o.cy !== undefined ? o.cy : -8.3;
    const sc = o.scale || 1.0;
    const st = o.state || {};
    const mode = st.mode || 'genpool'; // 'genpool' | 'sgtable' | 'cma'
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const isSg = mode === 'sgtable';
    const isCma = mode === 'cma';
    const chassisEdge = isSg ? 0x38bdf8 : (isCma ? 0xf59e0b : 0x10b981);
    const hdrFill = isSg ? 0x0284c7 : (isCma ? 0xd97706 : 0x059669);
    const hdrEdge = isSg ? 0xbae6fd : (isCma ? 0xfef08a : 0x6ee7b7);

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x06151c, chassisEdge, 0.92, 0.36);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(12.2, 0.24, 0.28, hdrFill, hdrEdge, 0.96, 0.48);
    hdr.position.set(0, cy < 0 ? 4.68 : 4.95, 0);
    g.add(hdr);

    const hdrTxt = isSg
      ? (st.hdrLabel || 'SgTablePages3D (Buddy散页 → sg_table)')
      : (isCma ? (st.hdrLabel || 'CmaContiguousPool3D (CMA 连续物理页)') : (st.hdrLabel || 'GenPoolMemory3D (gen_pool + reserved_mem)'));
    addLabelFn(hdr, hdrTxt, 't4-layer-tag t7-gp-hdr', {
      title: hdrTxt,
      desc: st.desc || '1:1 物理内存池与页分配建模：严格按当前已执行代码行呈现 DTS 物理区、priv=kzalloc、gen_pool_create/add 位图块、sg_table 散页段或 CMA 连续页分配/释放。',
      loc: st.loc || 'drivers/dma-buf/heaps/carveout_heap.c:577-640'
    }, { nodeId: 't7_gp_hdr', dy: cy < 0 ? -2 : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    // Top row (y = +3.10, labels centered inside boxes so middle bay y=+2.4..-0.6 stays 100% open air!)
    const litKey = st.lit || '';
    const leftLit = litKey === 'dts' || litKey === 'priv' || litKey === 'orders' || litKey === 'cma';
    const rightLit = litKey === 'pool' || litKey === 'buffer' || litKey === 'sgt';

    const topL = makeEdgesBox(
      4.4, 0.80, 0.62,
      st.topLeftActive ? (leftLit ? 0x92400e : 0x065f46) : 0x0f172a,
      leftLit ? 0xfde047 : (st.topLeftActive ? 0x34d399 : 0x475569),
      st.topLeftActive ? 0.96 : 0.68, leftLit ? 0.64 : 0.34
    );
    topL.position.set(-3.60, 3.15, 0);
    g.add(topL);
    addLabelFn(topL, st.topLeftLabel || 'DTS rmem + priv\n(kzalloc)', 't4-cell t7-gp-cell ' + (leftLit ? 'active-field' : (st.topLeftActive ? 'done-field' : 'dim-field')), st.topLeftMeta || null, {
      nodeId: 't7_gp_topL', dy: 0, anchorCfg: { ax: 0, ay: 0, az: 0.32, attach: 'center' }
    });

    const topR = makeEdgesBox(
      4.6, 0.80, 0.62,
      st.topRightActive ? (rightLit ? 0x92400e : 0x0e7490) : 0x0f172a,
      rightLit ? 0xfde047 : (st.topRightActive ? 0x38bdf8 : 0x475569),
      st.topRightActive ? 0.96 : 0.56, rightLit ? 0.64 : 0.30
    );
    topR.position.set(3.60, 3.15, 0);
    g.add(topR);
    addLabelFn(topR, st.topRightLabel || '(gen_pool 未create)', 't4-cell t7-gp-cell ' + (rightLit ? 'active-field' : (st.topRightActive ? 'done-field' : 'dim-field')), st.topRightMeta || null, {
      nodeId: 't7_gp_topR', dy: 0, anchorCfg: { ax: 0, ay: 0, az: 0.32, attach: 'center' }
    });

    if (st.topLink) {
      g.add(makeStraightArrow(new THREE.Vector3(-1.25, 3.15, 0.15), new THREE.Vector3(1.15, 3.15, 0.15), rightLit || leftLit ? 0xfde047 : 0x38bdf8, 0.048));
    }

    // Middle row: for genpool show Two-Tier bitmap[] <-> 1:1 pins <-> raw DDR; for sgtable/cma keep clean block strip
    const chunkLit = litKey === 'chunk' || litKey === 'bitmap' || litKey === 'alloc' || litKey === 'free';
    const nSeg = st.segCount || 8;
    const allocN = st.allocCount || 0;
    const segState = st.chunkState || (st.hasChunk ? 'ready' : 'empty'); // 'empty' | 'ready' | 'alloc' | 'free' | 'mapped'
    const isGenPool = !isSg && !isCma;

    function makeDecalPlane(w, h, drawFn) {
      const cvs = document.createElement('canvas');
      cvs.width = 512;
      cvs.height = Math.max(64, Math.round(512 * (h / Math.max(0.1, w))));
      const ctx = cvs.getContext('2d');
      drawFn(ctx, cvs.width, cvs.height);
      const tex = new THREE.CanvasTexture(cvs);
      tex.needsUpdate = true;
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
      return new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    }

    const tray = makeEdgesBox(
      11.4, isGenPool ? 2.24 : 1.24, 0.34,
      segState === 'empty' ? 0x0b1220 : 0x071a18,
      chunkLit ? 0xfde047 : (segState === 'empty' ? 0x334155 : chassisEdge),
      segState === 'empty' ? 0.56 : 0.92, 0.24
    );
    tray.position.set(0, isGenPool ? 0.58 : 0.52, -0.10);
    g.add(tray);

    let activeChunkMesh = topR;
    if (isGenPool && segState === 'empty') {
      // Contrastive BEFORE (gen_pool_create done, gen_pool_add NOT called yet):
      // Upper slot explicitly shows missing bitmap, lower bar shows raw unmanaged DDR
      const emptyBmp = makeEdgesBox(10.8, 0.70, 0.34, 0x0f172a, 0x94a3b8, 0.88, 0.32);
      emptyBmp.position.set(0, 1.32, 0.12);
      g.add(emptyBmp);
      const emptyBmpDecal = makeDecalPlane(10.6, 0.58, (ctx, cw, ch) => {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.fillRect(0, 0, cw, ch);
        ctx.strokeStyle = '#94a3b8';
        ctx.setLineDash([14, 8]);
        ctx.lineWidth = 4;
        ctx.strokeRect(5, 4, cw - 10, ch - 8);
        ctx.setLineDash([]);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('bitmap[] = NULL   (chunks 为空 · 尚未 gen_pool_add · avail = 0)', cw / 2, ch / 2);
      });
      emptyBmpDecal.position.set(0, 1.32, 0.33);
      g.add(emptyBmpDecal);

      const rawDdr = makeEdgesBox(10.8, 0.60, 0.40, 0x0b1526, 0x475569, 0.88, 0.28);
      rawDdr.position.set(0, -0.02, 0.12);
      g.add(rawDdr);
      const rawDdrDecal = makeDecalPlane(10.6, 0.50, (ctx, cw, ch) => {
        ctx.fillStyle = 'rgba(11, 21, 38, 0.92)';
        ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('物理保留 DDR [0x2_00001000..+4GB] (无 struct page · 尚未托管)', cw / 2, ch / 2);
      });
      rawDdrDecal.position.set(0, -0.02, 0.36);
      g.add(rawDdrDecal);

      addLabelFn(tray, st.chunkLabel || '空管家已建: chunks=[], avail=0 (尚无位图, 还不能 alloc)', 't4-cell t7-gp-wide dim-field', null, {
        nodeId: 't7_gp_chunk_empty', yOffset: -0.90, dy: 2, anchorCfg: { ax: 0, ay: -0.68, az: 0, attach: 'top' }
      });
    } else if (segState === 'empty') {
      addLabelFn(tray, st.chunkLabel || '(chunks 为空 · gen_pool_add 未执行)', 't4-cell t7-gp-wide dim-field', null, {
        nodeId: 't7_gp_chunk_empty', yOffset: -0.78, dy: 4, anchorCfg: { ax: 0, ay: -0.55, az: 0, attach: 'top' }
      });
    } else if (isGenPool) {
      // Two-Tier Visual Architecture for GenPoolMemory3D:
      // Tier A (y=+1.34): External vzalloc bitmap[0..nSeg-1] bits (0=free emerald, 1=alloc gold, freed=rose)
      // Vertical 1:1 pins (y=+0.66): Bit[i] <--> DDR slice[i]
      // Tier B (y=-0.02): Contiguous raw physical DDR strip (reserved-mem, no struct page)
      const tierHdr = makeDecalPlane(11.0, 0.36, (ctx, cw, ch) => {
        ctx.clearRect(0, 0, cw, ch);
        ctx.fillStyle = chunkLit ? '#fde047' : '#6ee7b7';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('外置位图 bitmap[0..7] (vzalloc · 1 bit = 4KB页)  ↓ 1:1 映射托管 ↓', 10, ch / 2);
      });
      tierHdr.position.set(0, 1.98, 0.14);
      g.add(tierHdr);

      const ddrRail = makeEdgesBox(10.8, 0.64, 0.48, 0x0f172a, chunkLit ? 0x38bdf8 : 0x2563eb, 0.94, 0.32);
      ddrRail.position.set(0, -0.02, 0.12);
      g.add(ddrRail);

      const segW = 1.06, stepX = 1.32;
      const startX = -((nSeg - 1) * stepX) * 0.5;
      for (let i = 0; i < nSeg; i++) {
        const isAllocSeg = i < allocN;
        const px = startX + i * stepX;

        // Tier A: Large Bitmap Bit Cell
        let bitFill = 0x059669, bitEdge = 0xa7f3d0, bitOp = 0.98;
        let bitChar = '0', bitBg = '#065f46', bitTextColor = '#ffffff';
        if (segState === 'alloc' && isAllocSeg) {
          bitFill = 0xd97706; bitEdge = 0xfef08a; bitChar = '1'; bitBg = '#b45309'; bitTextColor = '#ffffff';
        } else if (segState === 'mapped' && isAllocSeg) {
          bitFill = 0x7c3aed; bitEdge = 0xe9d5ff; bitChar = '1'; bitBg = '#5b21b6'; bitTextColor = '#ffffff';
        } else if (segState === 'free' && isAllocSeg) {
          bitFill = 0x9f1239; bitEdge = 0xfda4af; bitOp = 0.85; bitChar = '0'; bitBg = '#881337'; bitTextColor = '#ffe4e6';
        }
        const bitBlk = makeEdgesBox(segW, 0.72, 0.44, bitFill, bitEdge, bitOp, isAllocSeg ? 0.64 : 0.34);
        bitBlk.position.set(px, 1.34, 0.16);
        bitBlk.userData.t7Meta = {
          title: `bitmap[${i}] = ${bitChar} (${isAllocSeg ? (segState === 'free' ? '刚 clear 归还 1→0' : '已置位 0→1 占用') : '空闲 bit=0'})`,
          pills: [[isAllocSeg ? 'amber' : 'green', `bit=${bitChar} · 1bit=4KB`]],
          desc: st.segMetaDesc || 'gen_pool_chunk->bits[] 由 vzalloc_node 额外分配；Buddy 不知道这块内存存在，全靠此位图记账。',
          loc: st.loc || 'lib/genalloc.c:184-207'
        };
        g.add(bitBlk);

        const bitDecal = makeDecalPlane(0.92, 0.60, (ctx, cw, ch) => {
          ctx.fillStyle = bitBg;
          ctx.fillRect(0, 0, cw, ch);
          ctx.fillStyle = bitTextColor;
          ctx.font = 'bold 260px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(bitChar, cw / 2, ch * 0.54);
        });
        bitDecal.position.set(px, 1.34, 0.40);
        g.add(bitDecal);
        if (i === 0) activeChunkMesh = bitBlk;

        // Vertical 1:1 Pin (Bit[i] <-> Physical DDR Slice[i])
        const pinColor = isAllocSeg ? (segState === 'free' ? 0xf43f5e : 0xfacc15) : 0x34d399;
        const pinMat = new THREE.MeshBasicMaterial({ color: pinColor, transparent: true, opacity: 0.98 });
        const pinMesh = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.62, 0.08), pinMat);
        pinMesh.position.set(px, 0.65, 0.16);
        g.add(pinMesh);

        // Tier B: Physical DDR slice inside reserved-mem strip
        let ddrFill = 0x1e3a8a, ddrEdge = 0x60a5fa, ddrOp = 0.92;
        if (segState === 'alloc' && isAllocSeg) {
          ddrFill = 0x92400e; ddrEdge = 0xfbbf24;
        } else if (segState === 'mapped' && isAllocSeg) {
          ddrFill = 0x5b21b6; ddrEdge = 0xc4b5fd;
        } else if (segState === 'free' && isAllocSeg) {
          ddrFill = 0x4c0519; ddrEdge = 0xfb7185; ddrOp = 0.72;
        }
        const ddrSeg = makeEdgesBox(segW * 0.96, 0.50, 0.54, ddrFill, ddrEdge, ddrOp, isAllocSeg ? 0.58 : 0.28);
        ddrSeg.position.set(px, -0.02, 0.16);
        ddrSeg.userData.t7Meta = {
          title: `物理 DDR 区段[${i}]`,
          pills: [['blue', 'DTS reserved-mem · 无 struct page']],
          desc: '设备树挖出的物理 DDR 切片，Buddy/kmalloc 完全不可见；通过上方 bitmap[i] 一对一控制租借与归还。',
          loc: st.loc || 'drivers/dma-buf/heaps/carveout_heap.c:592'
        };
        g.add(ddrSeg);
      }

      const ddrDecal = makeDecalPlane(10.6, 0.36, (ctx, cw, ch) => {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.78)';
        ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = '#f0f9ff';
        ctx.font = 'bold 23px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('物理保留 DDR [0x2_00001000 .. +4GB-4KB] (无 struct page)', cw / 2, ch / 2);
      });
      ddrDecal.position.set(0, -0.02, 0.46);
      g.add(ddrDecal);

      if (st.hasChunk || segState !== 'empty') {
        g.add(makeStraightArrow(new THREE.Vector3(3.35, 2.68, 0.08), new THREE.Vector3(0.4, 2.08, 0.08), chunkLit ? 0xfde047 : 0x34d399, 0.044));
      }
      addLabelFn(tray, st.chunkLabel || 'gen_pool_chunk: bitmap[0..7]=00000000 ↕ 物理DDR托管', 't4-cell t7-gp-wide ' + (chunkLit ? 'active-field' : (segState === 'free' ? 'del-field' : 'done-field')), st.chunkMeta || null, {
        nodeId: 't7_gp_chunk_lbl', yOffset: -0.90, dy: 2, anchorCfg: { ax: 0, ay: -0.68, az: 0, attach: 'top' }
      });
    } else {
      const segW = 1.08, stepX = 1.32;
      const startX = -((nSeg - 1) * stepX) * 0.5;
      for (let i = 0; i < nSeg; i++) {
        const isAllocSeg = i < allocN;
        let fillC = isSg ? 0x0284c7 : 0x059669;
        let edgeC = 0xa7f3d0;
        let op = 0.94;
        if (segState === 'alloc' && isAllocSeg) {
          fillC = 0xb45309; edgeC = 0xfde047;
        } else if (segState === 'mapped' && isAllocSeg) {
          fillC = 0x7c3aed; edgeC = 0xe9d5ff;
        } else if (segState === 'free' && isAllocSeg) {
          fillC = 0x881337; edgeC = 0xf43f5e; op = 0.65;
        }
        const blk = makeEdgesBox(segW, 0.76, 0.56, fillC, edgeC, op, isAllocSeg ? 0.60 : 0.32);
        blk.position.set(startX + i * stepX, 0.58, 0.14);
        blk.userData.t7Meta = {
          title: `${isSg ? 'scatterlist' : 'CMA page'}[${i}]`,
          pills: [[isAllocSeg ? 'amber' : 'green', isAllocSeg ? (segState === 'free' ? '- 已释放归还' : '★ 本次占用区段') : '空闲页块']],
          desc: st.segMetaDesc || (isSg ? 'sg_table->sgl[] 散聚段，对应物理离散 compound page 块。' : 'cma_alloc 分配的连续物理页区段，分配失败时触发内存迁移腾挪。'),
          loc: st.loc || 'drivers/dma-buf/heaps/system_heap.c'
        };
        g.add(blk);
        if (i === 0) activeChunkMesh = blk;
      }
      if (st.hasChunk || segState !== 'empty') {
        g.add(makeStraightArrow(new THREE.Vector3(3.35, 2.05, 0.08), new THREE.Vector3(0.4, 1.05, 0.08), chunkLit ? 0xfde047 : 0x34d399, 0.044));
      }
      addLabelFn(tray, st.chunkLabel || '连续页区段: 空闲可分配', 't4-cell t7-gp-wide ' + (chunkLit ? 'active-field' : (segState === 'free' ? 'del-field' : 'done-field')), st.chunkMeta || null, {
        nodeId: 't7_gp_chunk_lbl', yOffset: -0.92, dy: 6, anchorCfg: { ax: 0, ay: -0.62, az: 0, attach: 'top' }
      });
    }

    // Bottom row (y = -3.12, wider horizontal separation ±3.60 so botL & botR never touch)
    const botLOn = !!st.botLeftActive;
    const botROn = !!st.botRightActive;
    const botL = makeEdgesBox(
      4.6, 0.74, 0.56,
      botLOn ? (litKey === 'botL' ? 0x92400e : 0x1e3a8a) : 0x0f172a,
      litKey === 'botL' ? 0xfde047 : (botLOn ? 0x60a5fa : 0x334155),
      botLOn ? 0.95 : 0.48, litKey === 'botL' ? 0.58 : 0.24
    );
    botL.position.set(-3.60, -3.32, 0);
    g.add(botL);
    addLabelFn(botL, st.botLeftLabel || '(尚未绑定 heap#0)', 't4-cell t7-gp-cell ' + (litKey === 'botL' ? 'active-field' : (botLOn ? 'done-field' : 'dim-field')), null, {
      nodeId: 't7_gp_botL', dy: 0, anchorCfg: { ax: 0, ay: 0, az: 0.30, attach: 'center' }
    });

    const botR = makeEdgesBox(
      4.6, 0.74, 0.56,
      botROn ? (litKey === 'botR' ? 0x92400e : 0x4c1d95) : 0x0f172a,
      litKey === 'botR' ? 0xfde047 : (botROn ? 0xc084fc : 0x334155),
      botROn ? 0.95 : 0.48, litKey === 'botR' ? 0.58 : 0.24
    );
    botR.position.set(3.60, -3.32, 0);
    g.add(botR);
    addLabelFn(botR, st.botRightLabel || '(尚未绑定 heap#1)', 't4-cell t7-gp-cell ' + (litKey === 'botR' ? 'active-field' : (botROn ? 'done-field' : 'dim-field')), null, {
      nodeId: 't7_gp_botR', dy: 0, anchorCfg: { ax: 0, ay: 0, az: 0.30, attach: 'center' }
    });

    if (botLOn) g.add(makeStraightArrow(new THREE.Vector3(-2.6, -2.60, 0.08), new THREE.Vector3(-1.4, -0.45, 0.08), 0x38bdf8, 0.04));
    if (botROn) g.add(makeStraightArrow(new THREE.Vector3(2.6, -2.60, 0.08), new THREE.Vector3(1.4, -0.45, 0.08), 0xc084fc, 0.04));

    const focusMesh = rightLit ? topR : (leftLit ? topL : (chunkLit ? activeChunkMesh : (litKey === 'botL' ? botL : (litKey === 'botR' ? botR : activeChunkMesh))));
    return { group: g, focusMesh, poolMesh: topR, privMesh: topL, chunkMesh: activeChunkMesh };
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

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x081426, 0x0ea5e9, 0.92, 0.36);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x0284c7, 0x7dd3fc, 0.96, 0.48);
    hdr.position.set(0, 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, st.hdrLabel || 'ProcSysFsTree3D (目录·文件·符号链接树)', 't4-layer-tag', {
      title: st.hdrLabel || 'ProcSysFsTree3D',
      desc: st.desc || '真实映射 proc_mkdir / umap_init / proc_create_data / class_create / device_create 在内核 VFS/procfs/sysfs 中新建的目录、只读文件、设备节点及符号链接。',
      loc: st.loc || 'drivers/dma-buf/dma-buf-proc.c · lib/umap/umap_core.c'
    }, { nodeId: 't7_ps_hdr', dy: -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const nodes = Array.isArray(st.nodes) ? st.nodes.slice(0, 6) : [];
    const defaultPos = [
      [-3.5, 2.95], [3.5, 2.95],
      [-3.5, 0.25], [3.5, 0.25],
      [-3.5, -2.55], [3.5, -2.55]
    ];
    const nodeMeshes = [];
    let focusMesh = back;

    nodes.forEach((nd, i) => {
      const pos = nd.pos || defaultPos[i] || [0, 0];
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

  global.CodeExplainer3DPrefabs = {
    version: 'v39',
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
      'KernelObjectLedger3D'
    ],
    makeEdgesBox: makeEdgesBox,
    makeStraightArrow: makeStraightArrow,
    makeOrthoBranch: makeOrthoBranch,
    createDevtmpfsBud: createDevtmpfsBud,
    createChronoCallTree3D: createChronoCallTree3D,
    buildCanonicalChronoCallTree3D: buildCanonicalChronoCallTree3D,
    buildCdevMapRow: buildCdevMapRow,
    buildMatureVfsTripleMatrix3D: buildMatureVfsTripleMatrix3D,
    buildMatureCdevMapRack3D: buildMatureCdevMapRack3D,
    buildMatureXArrayRack3D: buildMatureXArrayRack3D,
    buildMatureAnonInodes3D: buildMatureAnonInodes3D,
    buildMatureLinkedList1D3D: buildMatureLinkedList1D3D,
    buildCrossLibLinkedList3D: buildCrossLibLinkedList3D,
    buildMatureDevtmpfsWoodTree3D: buildMatureDevtmpfsWoodTree3D,
    buildMatureGenPoolMemory3D: buildMatureGenPoolMemory3D,
    buildMatureProcSysFsTree3D: buildMatureProcSysFsTree3D,
    buildMatureKernelObjectLedger3D: buildMatureKernelObjectLedger3D,
    renderKernelStateShellHtml: renderKernelStateShellHtml,
    computeSafeShellBounds: computeSafeShellBounds,
    createFuncCallChain3D: createFuncCallChain3D
  };
})(typeof window !== 'undefined' ? window : globalThis);
