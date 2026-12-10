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
    const isLibdec = st.profile === 'libdec24' || (st.staticHeader && st.staticHeader.indexOf('libdec24') >= 0);
    const staticBracket = makeEdgesBox(8.2, 0.24, 0.28, clsReady ? 0x0284c7 : 0x1e293b, clsReady ? 0x7dd3fc : 0x475569, 0.96, 0.48);
    staticBracket.position.set(-2.35, 10.10, 0);
    g.add(staticBracket);
    addLabelFn(staticBracket, st.staticHeader || (clsReady ? 'VFS×devtmpfs\n静态(dentry+inode)' : 'VFS×devtmpfs\n(未create)'),
      't4-layer-tag ' + (st.litClass ? 'active-field' : ''), {
        title: st.staticTitle || 'VfsTripleMatrix3D · 静态两列 (devtmpfs dentry + inode)',
        structId: 'super_block',
        desc: st.staticDesc || '1:1 复刻三列立体网格：前两列(dentry+inode)属于 VFS×devtmpfs 静态层；第3列 struct file #1 在每次 open() 时动态创建并 replace_fops 换成真 fops！',
        loc: st.loc || 'drivers/base/devtmpfs.c:204 · fs/inode.c:2336 · fs/char_dev.c:412'
      }, { nodeId: 't7_vfs_static_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const fileBracket = makeEdgesBox(3.6, 0.24, 0.28, hasFile ? 0x7c3aed : 0x1e293b, hasFile ? 0xc4b5fd : 0x475569, 0.96, hasFile ? 0.48 : 0.22);
    fileBracket.position.set(4.70, 10.10, 0);
    g.add(fileBracket);
    addLabelFn(fileBracket, st.fileHeader || 'open()句柄\n(file #1)', 't4-layer-tag file-tag ' + (st.litFile ? 'active-field' : ''), {
      title: st.fileTitle || 'open() 动态句柄层: chrdev_open() → replace_fops()',
      structId: 'file',
      desc: st.fileDesc || 'open() 首入 chrdev_open 按 i_rdev 查右图 cdev_map 取驱动 fops，再由 replace_fops 替换到 file->f_op！',
      loc: st.fileLoc || 'fs/open.c:932 · fs/char_dev.c:412'
    }, { nodeId: 't7_vfs_file_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    // Exact 3 Column Headers (x = [-4.7, 0.0, +4.7], y = +7.35 -> clear above back!)
    const xs = [-4.7, 0.0, 4.7];
    const colHdrs = st.colHdrs || [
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
          addLabelFn(delM, '- 已销毁 (device_destroy)', 't4-cell del-field', null, {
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

      addLabelFn(iMesh, rw.inodeText || `i_rdev=${rw.rdev}\n${dOpen ? 'i_cdev缓存' : '&def_chr_fops'}`, c1Cls, {
        title: `列2: inode (i_rdev=${rw.rdev})`, structId: 'inode',
        desc: 'init_special_inode 写入整数 dev_t 与 &def_chr_fops；首次 open 缓存 i_cdev。', loc: 'fs/inode.c:2336 · fs/char_dev.c:395'
      }, { nodeId: `t7_vfs_r${ri}_c1`, dy: 3, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });

      const activeFops = rw.fopsLabel || st.fopsLabel || st.fopsName || st.fileOpsLabel || (rw.key === 'hantrodec' || rw.key === 'hantrodec_pp' ? '&hantrodec_fops' : (rw.key === 'mem' ? '&memory_fops' : (rw.key === 'galcore' ? '&driver_fops' : '&dma_heap_fops')));
      const unopenTxt = st.unopenLabel || '&def_chr_fops\n(未open · file=NULL)';
      const privStr = st.priv || (isLibdec ? 'vcmd_mgr' : 'XA[0]');
      const fTxt = rw.fileText || (rw.isMisc
        ? (dOpen ? (rw.swapFops || '&misc→\n&umap_ops') : (rw.fileTxt || (rw.swapFops ? `misc→\n${rw.swapFops}` : 'misc→lookup\n(二次换fops)')))
        : (dOpen ? `${activeFops}\n[${privStr}]` : (isFocus ? unopenTxt : (rw.fileTxt || `${activeFops}\n(共用fops)`))));
      const fLoc = rw.loc || ((rw.key === 'hantrodec' || rw.key === 'hantrodec_pp')
        ? 'fs/char_dev.c:412 · drivers/char/misc.c · hantro_dec.c:2401'
        : (rw.key === 'mem' ? 'fs/char_dev.c:412 · drivers/char/mem.c'
          : (rw.key && rw.key.indexOf('carveout') >= 0 ? 'fs/char_dev.c:412 · drivers/dma-buf/dma-heap.c:208' : (st.loc || 'fs/char_dev.c:412'))));
      addLabelFn(fMesh, fTxt, c2Cls, {
        title: `列3: ${rw.col3Title || 'struct file #1'} (${rw.key})`, structId: st.colHdrs ? 'Client' : 'file',
        desc: rw.desc || (dOpen ? '已由 replace_fops 替换成真实 fops 并填入 private_data！' : '尚未 open()，未创建打开句柄 struct file。'),
        loc: fLoc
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
    const isLibdecCdev = (cd.profile === 'libdec24' || cd.mode === 'misc10' || cd.major === 10 || !!(cd.capText && cd.capText.indexOf('M10') >= 0));

    addLabelFn(bracket, '字符驱动映射表\n(cdev_map)', 't4-layer-tag map-tag', {
      title: 'CdevMapProbesRack3D (struct kobj_map)',
      structId: isLibdecCdev ? 'miscdevice' : 'kobj_map',
      desc: isLibdecCdev
        ? 'cdev_map->probes[255] 只认 dev_t 主次设备号：hantrodec / hantrodec_pp / umap 全走 MISC_MAJOR=10 挂入 misc_list；/dev/mem 走 MEM_MAJOR=1！'
        : 'probes[MAJOR(dev)%255] 只认 dev_t 整数不存路径名！dma_heap 由 alloc_chrdev_region 动态分得主号并共用 &dma_heap_fops。',
      loc: isLibdecCdev ? 'drivers/char/misc.c:297 · hantro_dec.c:2643' : 'drivers/base/map.c:19-30 · fs/char_dev.c:479'
    }, { nodeId: 't7_cdev_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const rackHdr = makeEdgesBox(4.1, 0.42, 0.42, 0x1e3a5f, 0x38bdf8, 0.95, 0.42);
    rackHdr.position.set(0, 7.35, 0);
    g.add(rackHdr);
    addLabelFn(rackHdr, 'cdev_map->\nprobes[255]', 't4-box', null, {
      nodeId: 't7_cdev_rackhdr', dy: -7, anchorCfg: { ax: 0, ay: 0.21, az: 0, attach: 'bottom' }
    });

    if (isLibdecCdev) {
      let miscAnchor = null, miscCap = null, memMesh = null, heapMesh = null;
      if (cd.mode === 'none') {
        miscAnchor = makeEdgesBox(4.1, 0.64, 0.72, 0x0f172a, 0x38bdf8, 0.72, 0.24);
        miscAnchor.position.set(0, 4.80, 0);
        g.add(miscAnchor);
        addLabelFn(miscAnchor, cd.noneText || 'M10 (&misc_fops)\nmisc_list 暂无 vdec', 't4-cell dim-field', {
          title: 'MISC_MAJOR=10 (&misc_fops 空载框架)', structId: 'miscdevice',
          desc: 'misc_init() 已静态注册 MISC_MAJOR=10，但在 hantrodec_probe() 调用 misc_register() 前，misc_list 中没有 hantrodec 节点。',
          loc: 'drivers/char/misc.c:297 · hantro_dec.c:3422'
        }, { nodeId: 't7_cdev_m10', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });
        miscCap = miscAnchor;
      } else if (cd.mode === 'reserve') {
        miscAnchor = makeEdgesBox(4.1, 0.64, 0.72, 0x451a03, 0xfbbf24, 0.88, 0.44);
        miscAnchor.position.set(0, 4.80, 0);
        g.add(miscAnchor);
        addLabelFn(miscAnchor, cd.reserveText || cd.reserveTxt || 'M10 probes[10]\n等待 misc_register()', 't4-cell ' + (cd.lit === 'reserve' ? 'active-field' : 'done-field'), {
          title: 'probes[10] MISC_MAJOR 待挂接', structId: 'miscdevice',
          desc: 'hantrodec_probe() 正在解析 DTS reg/irq 与 48-bit DMA 掩码，下一步于 L2643 调用 misc_register() 分配动态 minor。',
          loc: 'hantro_dec.c:2553,2639-2643'
        }, { nodeId: 't7_cdev_m10', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });
        miscCap = miscAnchor;
      } else if (cd.mode === 'deleted') {
        miscAnchor = makeEdgesBox(4.1, 0.64, 0.72, 0x4c0519, 0xf43f5e, 0.85, 0.48);
        miscAnchor.position.set(0, 4.80, 0);
        g.add(miscAnchor);
        addLabelFn(miscAnchor, cd.deletedText || cd.delTxt || '- misc_deregister 已删\n(M10 list 清空 vdec)', 't4-cell del-field', {
          title: 'misc_deregister(&subsys_mgr.hantrodec_dev)', structId: 'miscdevice',
          desc: 'rmmod 触发 hantrodec_remove()：释放 VCMD/umap 并调用 misc_deregister() 归还 M10 动态次号。',
          loc: 'hantro_dec.c:2965-2968'
        }, { nodeId: 't7_cdev_m10', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });
        miscCap = miscAnchor;
      } else {
        const m10G = new THREE.Group();
        m10G.position.set(0, 4.80, 0);
        g.add(m10G);
        const tray = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.22, 0.88), new THREE.MeshStandardMaterial({ color: 0x0c4a6e, roughness: 0.45 }));
        tray.position.set(0, -0.26, 0);
        m10G.add(tray);

        const cnt = cd.pillarCount !== undefined ? cd.pillarCount : (cd.mode === 'pillar1' ? 1 : 2);
        const slotDefs = [
          { nm: 'hantrodec', modalKey: 'hantrodec', col: 0x10b981, active: (cd.lit === 'misc10' || cd.lit === 'pillar0' || cd.lit === 'hantrodec') },
          { nm: '_pp',       modalKey: 'hantrodec_pp', col: 0x38bdf8, active: (cd.lit === 'pillar1' || cd.lit === 'hantrodec_pp') },
          { nm: 'umap',      modalKey: 'hantrodec', col: 0x2dd4bf, active: (cd.lit === 'umap') }
        ];
        const pillars = [];
        for (let k = 0; k < 3; k++) {
          const px = -1.25 + k * 1.25;
          const present = (k === 0) || (k === 1 && cnt >= 2) || (k === 2 && (cd.umapRegistered || cnt >= 3));
          const sd = slotDefs[k];
          if (present) {
            const pil = makeEdgesBox(0.82, 0.66, 0.56, sd.active ? 0xf59e0b : sd.col, sd.active ? 0xfde047 : 0x6ee7b7, 0.96, sd.active ? 0.68 : 0.38);
            pil.position.set(px, 0.14, 0);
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
        const cap = makeEdgesBox(4.1, 0.22, 0.72, isM10Lit ? 0x10b981 : 0x0284c7, isM10Lit ? 0x6ee7b7 : 0x7dd3fc, 0.98, isM10Lit ? 0.56 : 0.34);
        cap.position.set(0, 0.58, 0);
        m10G.add(cap);
        addLabelFn(cap, cd.capText || 'M10: &misc_fops→\n&hantrodec_fops', 't4-cell t7-cdev-cell ' + (isM10Lit ? 'active-field' : 'done-field'), {
          title: 'cdev_map->probes[10] (MISC_MAJOR=10 → misc_list)',
          structId: 'miscdevice',
          desc: 'drivers/char/misc.c:297 注册 MISC_MAJOR=10 (&misc_fops)；hantro_dec.c:2643 调 misc_register() 从动态次号池取 minor 并链入 misc_list；open() 时 misc_open() 二次 replace_fops(&hantrodec_fops)！',
          loc: cd.reserveLoc || 'drivers/char/misc.c:297 · hantro_dec.c:2643'
        }, { nodeId: 't7_cdev_m10', yOffset: -0.45, dy: 2, anchorCfg: { ax: 0, ay: -0.45, az: 0, attach: 'top' } });

        miscAnchor = (cd.lit === 'pillar1' && pillars[1]) ? pillars[1] : (pillars[0] || cap);
        miscCap = cap;
      }

      // Secondary real kernel rows under probes[255]: M1 (/dev/mem) + optional dynM (dma_heap) / kernel baseline
      const isMemLit = cd.lit === 'mem1';
      memMesh = makeEdgesBox(4.1, 0.60, 0.72, isMemLit ? 0xd97706 : (cd.memOpen ? 0x059669 : 0x0284c7), isMemLit ? 0xfde047 : 0xbae6fd, 0.94, isMemLit ? 0.66 : 0.34);
      memMesh.position.set(0, 1.55, 0);
      g.add(memMesh);
      addLabelFn(memMesh, cd.m1Lbl || 'M1: &memory_fops\n[/dev/mem mmap]', 't4-cell t7-cdev-cell ' + (isMemLit ? 'active-field' : (cd.memOpen ? 'done-field' : '')), {
        title: 'M1: MEM_MAJOR (&memory_fops · /dev/mem 1:1)',
        structId: 'cdev',
        desc: '因 hantrodec_fops.mmap == NULL，dwl_linux_hw.c:542 必须额外 open("/dev/mem")，通过 M1 (&memory_fops->mmap) 映射 VCMD 3×2MB DMA 物理池到用户空间！',
        loc: 'drivers/char/mem.c:768 · dwl_linux_hw.c:542,640'
      }, { nodeId: 't7_cdev_m1', dy: 2, anchorCfg: { ax: 0, ay: -0.30, az: 0, attach: 'top' } });

      if (cd.showDmaHeap) {
        const isHeapLit = (cd.lit === 'heap_dyn' || cd.lit === 'reserve');
        heapMesh = makeEdgesBox(4.1, 0.60, 0.72, isHeapLit ? 0xd97706 : 0x0f766e, isHeapLit ? 0xfde047 : 0x5eead4, 0.94, isHeapLit ? 0.66 : 0.34);
        heapMesh.position.set(0, -1.35, 0);
        g.add(heapMesh);
        addLabelFn(heapMesh, cd.mHeapLbl || 'dynM: &dma_heap_fops\n[carveout-cacheable]', 't4-cell t7-cdev-cell ' + (isHeapLit ? 'active-field' : 'done-field'), {
          title: 'dynM: alloc_chrdev_region 动态主号 (&dma_heap_fops)',
          structId: 'cdev',
          desc: '独立于 hantrodec M10：drivers/dma-buf/dma-heap.c:482 通过 alloc_chrdev_region 动态申请主设备号供 /dev/dma_heap/carveout-heap-cacheable 分配输出帧 DMA-BUF。',
          loc: 'drivers/dma-buf/dma-heap.c:304,482 · dwl_linux.c:896'
        }, { nodeId: 't7_cdev_heap', dy: 2, anchorCfg: { ax: 0, ay: -0.30, az: 0, attach: 'top' } });
      } else {
        const ref1 = makeEdgesBox(4.1, 0.56, 0.66, 0x0f172a, 0x475569, 0.68, 0.16);
        ref1.position.set(0, -1.35, 0);
        g.add(ref1);
        addLabelFn(ref1, 'M4: &tty_fops\n[串口终端基准]', 't4-cell t7-cdev-cell dim-field', {
          title: 'M4: TTY_MAJOR (内核参照桶位)', structId: 'cdev',
          desc: '仅作 probes[255] 主设备号桶位对照；libdec24 驱动自身不使用动态主号区间。', loc: 'drivers/tty/tty_io.c'
        }, { nodeId: 't7_cdev_ref', dy: 2, anchorCfg: { ax: 0, ay: -0.28, az: 0, attach: 'top' } });
      }

      const ref2 = makeEdgesBox(4.1, 0.56, 0.66, 0x0f172a, 0x475569, 0.68, 0.16);
      ref2.position.set(0, -4.15, 0);
      g.add(ref2);
      addLabelFn(ref2, 'M226: &drm_fops\n[显示引擎基准]', 't4-cell t7-cdev-cell dim-field', {
        title: 'M226: DRM_MAJOR (&drm_stub_fops 参照)', structId: 'cdev',
        desc: 'Linux 内核标准 DRM 字符设备主号参照（展示多子系统共用 probes[255] 哈希桶结构）。', loc: 'drivers/gpu/drm/drm_drv.c:1090'
      }, { nodeId: 't7_cdev_m226', dy: 2, anchorCfg: { ax: 0, ay: -0.28, az: 0, attach: 'top' } });

      const activeProbe = isMemLit ? memMesh : ((cd.lit === 'heap_dyn' && heapMesh) ? heapMesh : miscAnchor);
      const activeCap = (cd.lit === 'heap_dyn' && heapMesh) ? heapMesh : (isMemLit ? memMesh : miscCap);
      return { group: g, probeAnchorMesh: activeProbe, fopsCapMesh: activeCap, miscMesh: miscAnchor, memMesh, heapMesh };
    }

    // Legacy Row 0: Primary registered major slot at y = +4.80
    let m250Anchor = null, m250Cap = null;
    if (cd.mode === 'none') {
      const maj = cd.major || 250;
      m250Anchor = makeEdgesBox(4.0, 0.62, 0.72, 0x0f172a, 0x475569, 0.55, 0.2);
      m250Anchor.position.set(0, 4.80, 0);
      g.add(m250Anchor);
      addLabelFn(m250Anchor, cd.noneText || `chrdevs[${maj}] 未分配\n(probes[${maj}] 0 条目)`, 't4-cell dim-field', null, {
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
      const maj = cd.major || 250;
      m250Anchor = makeEdgesBox(4.0, 0.62, 0.72, 0x451a03, 0xfbbf24, 0.85, 0.42);
      m250Anchor.position.set(0, 4.80, 0);
      g.add(m250Anchor);
      addLabelFn(m250Anchor, cd.reserveText || cd.reserveTxt || `chrdevs[${maj}]占号\n(0柱·尚无fops)`, 't4-cell ' + (cd.lit === 'reserve' ? 'active-field' : 'done-field'), {
        title: `chrdevs[${maj}] 主设备号占位（尚无 cdev 柱）`, structId: 'char_device_struct',
        desc: cd.reserveLoc ? `alloc_chrdev_region() 仅登记 /proc/devices 主号 ${maj}；必须等 cdev_add() 才会插入 probes[${maj}]！(${cd.reserveLoc})` : `alloc_chrdev_region() 仅登记 /proc/devices 主号 ${maj}；必须等 cdev_add() 才会把 struct probe 插入 probes[${maj}]！`,
        loc: cd.reserveLoc || 'fs/char_dev.c:96-145,236'
      }, { nodeId: 't7_cdev_reserve', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });
      m250Cap = m250Anchor;
    } else if (cd.mode === 'deleted') {
      const maj = cd.major || 250;
      m250Anchor = makeEdgesBox(4.0, 0.62, 0.72, 0x4c0519, 0xf43f5e, 0.82, 0.48);
      m250Anchor.position.set(0, 4.80, 0);
      g.add(m250Anchor);
      addLabelFn(m250Anchor, cd.deletedText || cd.delTxt || `- M${maj}第0柱已删!\n(已摘桶释放)`, 't4-cell del-field', null, {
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
      const capMaj = cd.major || 250;
      const capFops = cd.fopsName || '&dma_heap_fops';
      addLabelFn(cap, cd.m250Text || `M${capMaj}: ${cnt}柱共用\n${capFops}`, 't4-cell t7-cdev-cell ' + (cd.lit === 'pillar0' ? 'active-field' : 'done-field'), {
        title: `cdev_map->probes[${capMaj}] (${cnt} 柱共用 ${capFops})`,
        structId: 'cdev',
        desc: `static ${capFops} 全局唯一；cdev_add() 为每个设备向 probes[${capMaj}] 插入独立 struct cdev 柱，顶帽共同指向同一份 ${capFops}！`,
        loc: cd.reserveLoc || 'drivers/dma-buf/dma-heap.c:304,420-421'
      }, { nodeId: 't7_cdev_m250', yOffset: -0.45, dy: 2, anchorCfg: { ax: 0, ay: -0.45, az: 0, attach: 'top' } });
      m250Anchor = pillars[0] || tray;
      m250Cap = cap;
    }

    // Invariant Baseline Reference Buckets (M10, M226/M250, M1)
    let miscBarMesh = null;
    [
      { major: 10,  y: 1.70,  col: 0x0ea5e9, lbl: cd.m10Lbl || 'M10: &misc_fops\n[共享条 m126]',
        title: 'M10: MISC_MAJOR (&misc_fops)',
        desc: 'misc_register() 共享 probes[10] 一整段 range=256 的 &misc_fops，open 时二次换表到目标驱动 fops。',
        loc: 'drivers/char/misc.c:122-165' },
      { major: 226, y: -1.10, col: 0x38bdf8, lbl: cd.mMidLbl || 'M226: &drm_fops\n[dri/card0]',
        title: cd.mMidLbl ? '对照主设备号桶' : 'M226: DRM_MAJOR (&drm_stub_fops)',
        desc: '内核常见字符驱动参照桶位对比。',
        loc: 'drivers/gpu/drm/drm_drv.c:1090' },
      { major: 1,   y: -3.90, col: 0x0284c7, lbl: cd.m1Lbl || 'M1: &memory_fops\n[mem / null]',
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
    const customOps = xa.opsNames || xa.labels || null;
    const isCustomRack = !!(xa.headerLabel || customOps || xa.profile === 'libdec24') && !xa.isXArray;
    const hdr = makeEdgesBox(4.6, 0.24, 0.28, 0x8b5cf6, 0xddd6fe, 0.96, 0.50);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 5.20, 0);
    g.add(hdr);
    const hdrText = xa.headerLabel || (isGchal ? 'gckDEVICE 分发\n(ioctl 30000)' : (isPhys ? 'carveout_phys_map\n(XArray pfn)' : 'XArray 二级分发\n(iminor→heap->ops)'));
    const hdrMeta = xa.headerMeta || (isCustomRack ? {
      title: hdrText.replace(/\n/g, ' '),
      desc: xa.desc || '当前阶段真实内核/用户态分派槽位或硬件池状态（非 dma-heap XArray）。',
      loc: xa.loc || 'software/linux/subsys_driver/hantro_dec.c'
    } : {
      title: isGchal ? 'gckDEVICE_Dispatch / 5-Allocator / coreIndex 路由' : (isPhys ? 'carveout_phys_map XArray (paddr>>PAGE_SHIFT → backing)' : 'dma_heap_minors XArray 二级分发'),
      desc: isGchal ? '唯一 drv_ioctl(30000) 按 command + coreIndex(0=npu1 / 1=npu2) 二级分发到内存分配、MMU 40VA 映射与 WAIT-LINK 命令提交！' : (isPhys ? '按物理页帧 pfn 索引每段 backing，供 CARVEOUT_HEAP_IOCTL_LOOKUP_BY_PHYS 跨进程复原 dma_buf fd。' : '解决 4 个次设备共用 1 份 &dma_heap_fops 后的精细路由：xa_load(&dma_heap_minors, iminor(inode)) 按次号 O(1) 分发到各自的 heap->ops！'),
      loc: isGchal ? 'gc_hal_kernel_driver.c:695 · gc_hal_kernel.c' : (isPhys ? 'drivers/dma-buf/heaps/carveout_heap.c:78-94' : 'drivers/dma-buf/dma-heap.c:56,201,409')
    });
    addLabelFn(hdr, hdrText, 't4-layer-tag xa-tag', hdrMeta, { nodeId: 't7_xa_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const opsNames = customOps || (isGchal
      ? ['cmd[0]: ATTACH', 'cmd[1]: ALLOC 40VA', 'cmd[2]: vm_mmap', 'cmd[3]: COMMIT WLFE']
      : (isPhys
        ? ['XA[pfn#0]: backing#0', 'XA[pfn#1]: backing#1', 'XA[pfn#2]: (空页帧槽)', 'XA[pfn#3]: (空页帧槽)']
        : ['XA[0]: carveout_ops', 'XA[1]: cacheable_ops', 'XA[2]: system_ops', 'XA[3]: cma_ops']));
    const slotYs = [2.45, 0.72, -1.00, -2.72];
    const nFilled = Math.max(0, xa.slots !== undefined ? xa.slots : 4);
    let activeSlot = back;

    if (nFilled === 0 && (isCustomRack || xa.idleText)) {
      const idleB = makeEdgesBox(4.15, 0.90, 0.50, 0x160f30, 0x4c1d95, 0.55, 0.18);
      idleB.position.set(0, 0.35, 0);
      g.add(idleB);
      addLabelFn(idleB, xa.idleText || '(当前阶段暂无激活槽位)', 't1-xa-slot dim-field', null, { nodeId: 't7_xa_0', noLeader: true });
      return { group: g, activeSlotMesh: idleB };
    }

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
      const txt = filled ? opsNames[i] : (isCustomRack ? `(槽${i}空闲)` : `XA[${i}]: (空槽位)`);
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

    const customSpecs = Array.isArray(an.specs) && an.specs.length > 0;
    const isCustomAnon = customSpecs || !!an.headerLabel;
    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x9333ea, 0xe9d5ff, 0.96, 0.50);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, an.headerLabel || 'anon_inodefs (无/dev路径) → file#2 (&dma_buf_fops)', 't4-layer-tag anon-tag', an.headerMeta || {
      title: isCustomAnon ? (an.headerLabel || '核心防御机制与 SubFD 晶体') : 'AnonInodesFops3D (dma_buf_mnt)',
      structId: customSpecs ? 'taco_vdec_output_ctx' : 'dma_buf',
      desc: an.desc || (customSpecs
        ? '业务层 6 大核心防御与零拷贝机制晶体矩阵（DPB防死锁 / JPEG软解回退 / Reset代际隔离 / Capture零IO / SubFD双路PP / PP128池）。'
        : '匿名文件节点文件系统：dma_buf_getfile() 创建无 /dev 路径的 anon:dmabuf 节点与 file#2，挂 &dma_buf_fops 与下方 ioctl！'),
      loc: an.loc || (customSpecs ? 'software/ta_api/taco_vdec_interface.c' : 'drivers/dma-buf/dma-buf.c:592-717')
    }, { nodeId: 't7_anon_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const ready = (an.state === 'dmabuf_ready' || an.state === 'ioctl_ready');
    const isAlloc = an.state === 'allocating';
    const isRel = an.state === 'released';
    const xs = [-4.85, 0.0, 4.85];

    // Row A (y = +2.90): entry | center crystal | fops/callback
    const rowConn = new THREE.Mesh(
      new THREE.BoxGeometry(9.4, 0.08, 0.12),
      new THREE.MeshStandardMaterial({ color: ready ? 0x9333ea : 0x334155 })
    );
    rowConn.position.set(0, 2.90, -0.14);
    g.add(rowConn);

    const allocBox = makeEdgesBox(3.2, 0.62, 0.54, ready || isAlloc ? 0x10b981 : 0x334155, ready || isAlloc ? 0x6ee7b7 : 0x64748b, 0.95, 0.42);
    allocBox.position.set(xs[0], 2.90, 0);
    g.add(allocBox);
    const entryTxt = an.rowEntryLabel || an.allocLabel || 'ALLOC ioctl\n(file#1入口)';
    addLabelFn(allocBox, entryTxt, 't4-cell ' + (isAlloc ? 'active-field' : (ready ? 'done-field' : 'dim-field')), null, {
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
      addLabelFn(fruitMesh, an.readyLabel || an.fdLabel || 'anon:dmabuf\n(vb_linear · file#2)', 't4-cell active-field', {
        title: an.fdLabel || 'anon_inode:dmabuf (file#2)', structId: customSpecs ? 'taco_vdec_output_ctx' : 'dma_buf',
        desc: an.fdDesc || 'alloc_anon_inode(dma_buf_mnt->mnt_sb) + alloc_file_pseudo(..., &dma_buf_fops) + fd_install！',
        loc: an.loc || 'drivers/dma-buf/dma-buf.c:687,768,860'
      }, { nodeId: 't7_anon_fruit', dy: 3, anchorCfg: { ax: 0, ay: -0.35, az: 0, attach: 'top' } });
    } else {
      fruitMesh = makeEdgesBox(3.0, 0.54, 0.40, isAlloc ? 0x78350f : (isRel ? 0x4c0519 : 0x1e1b4b), isAlloc ? 0xfde047 : (isRel ? 0xf43f5e : 0x6366f1), 0.78, 0.35);
      fruitMesh.position.set(xs[1], 2.90, 0);
      g.add(fruitMesh);
      const t = isAlloc
        ? (an.waitLabel || an.allocText || 'allocate()分配中\n(尚未调getfile)')
        : (isRel ? (an.relLabel || '- anon:dmabuf已删\n(fput释放)') : (an.idleText || an.waitLabel || '(等待 ALLOC\n0个dmabuf)'));
      addLabelFn(fruitMesh, t, 't4-cell ' + (isAlloc ? 'active-field' : (isRel ? 'del-field' : 'dim-field')), null, {
        nodeId: 't7_anon_slot', dy: 3, anchorCfg: { ax: 0, ay: -0.25, az: 0, attach: 'top' }
      });
    }

    const fopsBox = makeEdgesBox(3.2, 0.62, 0.54, ready ? 0x9333ea : 0x1e293b, ready ? 0xe9d5ff : 0x475569, 0.95, ready ? 0.50 : 0.22);
    fopsBox.position.set(xs[2], 2.90, 0);
    g.add(fopsBox);
    addLabelFn(fopsBox, ready ? (an.fopsReadyLabel || 'file#2 →\n&dma_buf_fops') : (an.fopsIdleLabel || '(file#2未建)'), 't4-cell ' + (ready ? 'done-field' : 'dim-field'), null, {
      nodeId: 't7_anon_f2', dy: 3, anchorCfg: { ax: 0, ay: -0.31, az: 0, attach: 'top' }
    });

    // Rows B & C (y = 0.0 & y = -2.90): Custom 6 specs OR 6 dma_buf_ioctl crystals
    const specs = customSpecs ? an.specs : [
      { id: 'sync',     txt: 'SYNC\n(原生)',     x: xs[0], y:  0.00, col: 0x38bdf8, key: 'SYNC' },
      { id: 'name',     txt: 'SET_NAME\n(原生)', x: xs[1], y:  0.00, col: 0x22d3ee, key: 'SET_NAME' },
      { id: 'expsync',  txt: 'EXP_SYNC\n(原生)', x: xs[2], y:  0.00, col: 0x0ea5e9, key: 'EXPORT_SYNC' },
      { id: 'impsync',  txt: 'IMP_SYNC\n(原生)', x: xs[0], y: -2.90, col: 0x0284c7, key: 'IMPORT_SYNC' },
      { id: 'phys',     txt: 'PHYS\n(★BSP)',     x: xs[1], y: -2.90, col: 0xec4899, key: 'PHYS' },
      { id: 'subfd',    txt: 'SUBFD\n(★BSP)',    x: xs[2], y: -2.90, col: 0xf59e0b, key: 'SUBFD' }
    ];
    specs.forEach(sp => {
      const lit = an.ioctlLit === sp.key || an.ioctlLit === sp.id;
      const isActiveCrystal = ready || customSpecs;
      const m = makeEdgesBox(3.0, 0.56, 0.48, isActiveCrystal ? (lit ? 0x92400e : sp.col) : 0x1e293b, lit ? 0xfde047 : (isActiveCrystal ? 0xe2e8f0 : 0x475569), 0.94, isActiveCrystal ? (lit ? 0.75 : 0.38) : 0.16);
      m.position.set(sp.x, sp.y, 0);
      g.add(m);
      addLabelFn(m, sp.txt, 't4-cell ' + (lit ? 'active-field' : (isActiveCrystal ? 'done-field' : 'dim-field')), sp.desc ? {
        title: String(sp.txt).replace(/\n/g, ' '), desc: sp.desc, loc: sp.loc || ''
      } : null, {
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
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    const isCustomList = ls.profile === 'libdec24' || listName !== 'heap_list';
    addLabelFn(hdr, ls.headerLabel || `LinkedList1DStrip3D (${listName})`, 't4-layer-tag', {
      title: `LinkedList1DStrip3D: ${listName}`,
      structId: ls.structId || (isCustomList ? 'bi_list' : 'list_head'),
      desc: ls.desc || (isCustomList
        ? '双向链表实时结构：固定链表头 + 上方并发锁保护条 + next/prev 双向箭头与元素节点。'
        : '1:1 复刻标准链表条带：固定 LIST_HEAD 哨兵头 + 上方 MUTEX 互斥护栏 + 前侧青色 next → / 后侧琥珀色 ← prev + 轨下循环回环 + 细胞上方堆叠 3D kref 方块！'),
      loc: ls.loc || (isCustomList ? 'software/linux/subsys_driver/bidirect_list.c · hantro_vcmd.c' : 'drivers/dma-buf/dma-heap.c:52,68,326,456')
    }, { nodeId: 't7_list_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const rack = makeEdgesBox(12.4, 0.24, 2.55, 0x0f172a, 0x1e3a5f, 0.95, 0.36);
    rack.position.set(0, -1.55, 0);
    g.add(rack);

    // Overhead amber lock crossbar
    const lockName = ls.lockName || `${listName}_lock`;
    const lockBar = makeEdgesBox(11.4, 0.20, 0.42, ls.locked ? 0xf59e0b : 0xb45309, 0xfef3c7, 0.94, ls.locked ? 0.68 : 0.34);
    lockBar.position.set(0, 2.55, 0);
    g.add(lockBar);
    addLabelFn(lockBar, ls.lockLabel || (ls.locked ? `lock(&${lockName}) ★` : `DEFINE_LOCK(${lockName})`),
      't4-cell t7-mutex-tag ' + (ls.locked ? 'active-field' : 'done-field'), null, {
        nodeId: 't7_list_lock', dy: -4, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' }
      });

    // Fixed 5-column rail: H:LIST_HEAD + Slot[0..3]
    const headX = -5.75;
    const stepX = 2.90;
    const headMesh = makeEdgesBox(1.48, 0.84, 1.65, 0xf59e0b, 0xfef3c7, 0.97, 0.42);
    headMesh.position.set(headX, -0.95, 0);
    g.add(headMesh);
    addLabelFn(headMesh, ls.headLabel || 'H:LIST_HEAD', 't4-cell t7-list-cell done-field', null, {
      nodeId: 't7_list_head', yOffset: -0.42, dy: 2, anchorCfg: { ax: 0, ay: -0.44, az: 0, attach: 'top' }
    });

    if (items.length === 0) {
      for (let i = 0; i < 4; i++) {
        const vx = headX + (i + 1) * stepX;
        const gCell = makeEdgesBox(1.52, 0.62, 1.35, 0x0f172a, ls.state === 'put_zero' && i === 0 ? 0xf43f5e : 0x334155, 0.45, 0.18);
        gCell.position.set(vx, -0.95, 0);
        g.add(gCell);
        if (i === 1) {
          addLabelFn(gCell, ls.emptyText || (ls.state === 'put_zero' ? '- list_del 已摘除!' : '(空链表 · 0格)'),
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

      const maxChr = ls.labelMaxChars || 15;
      const shortNm = String(nm).replace('linux,', '').slice(0, maxChr);
      addLabelFn(slab, `[${idx}] ${shortNm}${lit && ls.kref !== undefined ? `\nk=${ls.kref}` : ''}`,
        't4-cell t7-list-cell ' + (lit ? 'active-field' : 'done-field'), {
          title: `${listName}[${idx}]: ${nm}`,
          structId: ls.structId || (isCustomList ? 'bi_list_node' : 'list_head'),
          desc: ls.nodeDesc || '通过双向指针节点遍历内核队列；上方堆叠方块表示关联引用或负载层级。',
          loc: ls.loc || (isCustomList ? 'software/linux/subsys_driver/bidirect_list.c · hantro_vcmd.c' : 'drivers/dma-buf/dma-heap.c:73,456')
        }, {
          nodeId: `t7_list_${idx}`,
          yOffset: -0.36,
          dy: idx % 2 === 0 ? 12 : -14,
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
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, st.headerLabel || 'DevtmpfsWoodTree3D\n(devtmpfsd 内核线程建树)', 't4-layer-tag wood-tag', {
      title: 'DevtmpfsWoodTree3D (/dev 目录树生长)',
      structId: 'dentry',
      desc: st.desc || 'misc_register() -> device_create() 唤醒 devtmpfsd 线程：长出蓝色 dentry 叶 + 绿色球状 inode 果实，无伪造静态 /dev 节点。',
      loc: st.loc || 'drivers/base/devtmpfs.c:114-237'
    }, { nodeId: 't7_wood_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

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
    addLabelFn(trunk, st.rootLabel || '/dev (tmpfs根)', 't4-cell done-field', null, {
      nodeId: 't7_wood_root', yOffset: -1.45, dy: 2, anchorCfg: { ax: 0, ay: -1.45, az: 0, attach: 'top' }
    });

    const isDel = st.stage === 'deleted';
    const dirReady = st.stage === 'dev_ready' || st.stage === 'fops_swapped' || st.stage === 'mkdir_ready';
    const limb = makeOrthoBranch([
      new THREE.Vector3(-4.2, 1.35, 0),
      new THREE.Vector3(-0.6, 1.35, 0)
    ], 0.11, isDel ? 0x9f1239 : (dirReady ? 0x8b5a2b : 0x475569)).mesh;
    g.add(limb);

    const dirLeaf = makeEdgesBox(2.4, 0.52, 0.56, isDel ? 0x4c0519 : (dirReady ? 0x0284c7 : 0x1e293b), isDel ? 0xf43f5e : (dirReady ? 0x7dd3fc : 0x475569), (dirReady || isDel) ? 0.96 : 0.52, 0.38);
    dirLeaf.position.set(-0.3, 1.35, 0);
    g.add(dirLeaf);
    addLabelFn(dirLeaf, st.dirLabel || st.dirReadyLabel || st.dirWaitLabel || st.dirLbl || (isDel ? 'device_destroy() ✓' : (dirReady ? 'devtmpfsd create_node ✓' : '等待 misc_register()')),
      't4-cell t7-wood-lbl ' + (isDel ? 'del-field' : (dirReady ? 'active-field' : 'dim-field')), null, {
        nodeId: 't7_wood_dir', dy: 4, anchorCfg: { ax: 0, ay: -0.26, az: 0, attach: 'top' }
      });

    if (dirReady) {
      const subLimb = makeOrthoBranch([
        new THREE.Vector3(-0.3, 1.15, 0),
        new THREE.Vector3(-0.3, -1.35, 0),
        new THREE.Vector3(1.5, -1.35, 0)
      ], 0.085, 0x6b472f).mesh;
      g.add(subLimb);
      const bud = createDevtmpfsBud({ leafCol: 0x0ea5e9, fruitCol: 0x10b981, isAnon: false });
      bud.group.position.set(1.75, -1.35, 0);
      bud.group.scale.setScalar(1.45);
      g.add(bud.group);
      const budBase = st.leafLabel || st.budLbl || st.nodeName;
      const budTxt = budBase || (st.profile === 'libdec24' ? '/dev/hantrodec [10:dyn0]\n(dentry蓝叶 + inode绿果)' : 'carveout-heap [250:0]\n(dentry蓝叶 + inode绿果)');
      addLabelFn(bud.inodeMesh, budTxt, 't4-cell done-field', null, {
        nodeId: 't7_wood_bud', dy: 2, anchorCfg: { ax: 0, ay: -0.45, az: 0, attach: 'top' }
      });

      if (st.leaf2Label) {
        const subLimb2 = makeOrthoBranch([
          new THREE.Vector3(-0.3, -1.35, 0),
          new THREE.Vector3(-0.3, -3.15, 0),
          new THREE.Vector3(1.5, -3.15, 0)
        ], 0.075, 0x6b472f).mesh;
        g.add(subLimb2);
        const bud2 = createDevtmpfsBud({ leafCol: 0x38bdf8, fruitCol: 0x2dd4bf, isAnon: false });
        bud2.group.position.set(1.75, -3.15, 0);
        bud2.group.scale.setScalar(1.30);
        g.add(bud2.group);
        addLabelFn(bud2.inodeMesh, st.leaf2Label, 't4-cell active-field', null, {
          nodeId: 't7_wood_bud2', dy: 2, anchorCfg: { ax: 0, ay: -0.45, az: 0, attach: 'top' }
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
    // Strict Pure-Filesystem Filter: strip ALL non-path commentary, C calls, or `$ cmd` lines from Shell Tree!
    if (/^\$/.test(text)
      || /^\((?:此域无变更|尚无|尚未|仍无|已无|等待|无|anon_inodefs|fd=\d+)/.test(text)
      || /^\/(?:dev|sys|proc)\/\s*\(/.test(text)
      || /(?:\[内核\]|kmalloc|kzalloc|dma_alloc_coherent\(|misc_register\(|cdev_add\(|debugfs_create_dir\(|umap_init\(|libdec24_umap_init\(|device_create\(|copy_from_user|copy_to_user|MMUEnable\(|MMUKernelMemNodeMap\(|AXIFEEnable\(|hantrovcmd_init\(|扫描|等后续|未注册|暂未创建|if \(!vcmd\)|仅当\s*SUPPORT_DBGFS)/.test(text)) {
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

    // Bare relative subdir header lines (e.g. 'dma_heap/', 'umap/', 'misc/')
    const mBareDir = text.match(/^([a-z0-9_.,-]+)\/\s*(?:\(\d+\s*[^)]*\))?$/i);
    if (mBareDir) {
      const h = String(secHint || '').toLowerCase();
      const baseSegs = h.includes('/sys') ? ['sys', 'class'] : (h.includes('/proc') ? ['proc'] : (h.includes('/tmp') ? ['tmp'] : ['dev']));
      return { dirs: baseSegs.concat([mBareDir[1]]), leaf: null, cls, op, isDirOnly: true };
    }

    // Infer canonical folder from secHint
    const hint = String(secHint || '').toLowerCase();
    if (hint.includes('/tmp')) {
      pathParts = ['tmp'];
    } else if (hint.includes('/dev')) {
      if (text.includes('carveout') || text.includes('cacheable') || text === 'system' || text.startsWith('system ') || text.includes('linux,cma')) {
        pathParts = ['dev', 'dma_heap'];
      } else {
        pathParts = ['dev'];
      }
    } else if (hint.includes('/sys')) {
      if (text.includes('VCDEC') || text.includes('debug')) {
        pathParts = ['sys', 'kernel', 'debug', 'VCDEC'];
      } else if (text.includes('misc')) {
        pathParts = ['sys', 'class', 'misc'];
      } else if (text.includes('char') || /^\d+:\d+/.test(text)) {
        pathParts = ['sys', 'dev', 'char'];
      } else {
        pathParts = ['sys', 'class', 'misc'];
      }
    } else if (hint.includes('self/fd') || text.includes('fd=')) {
      pathParts = ['proc', 'self', 'fd'];
    } else if (hint.includes('umap') || text.includes('frame_rate') || text.includes('frame_timing')) {
      pathParts = ['proc', 'umap'];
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
      const dirCls = node.diffRank === 3 ? 't4-tree-dir has-add' : (node.diffRank === 2 ? 't4-tree-dir has-mod' : 't4-tree-dir');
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
    const stepY = Math.min(6.2, Math.max(3.8, 16.5 / Math.max(1, totalRows - 1)));
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const back = makeEdgesBox(4.0, 19.6, 0.28, 0x0b1028, 0x7c3aed, 0.90, 0.38);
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
  // CANONICAL MODEL 14: GenPoolMemory3D / VCMD 3x2MB DMA + MMU Physical Pool
  // Cleanly supports libdec24 independent dma_alloc_coherent 2MB buffers + MMU IOVA
  // without fabricating gen_pool_chunk / c4iw_rdev metadata!
  // -------------------------------------------------------------------
  function buildMatureGenPoolMemory3D(parentGroup, cfg, addLabelFn) {
    const o = cfg || {};
    const cx = o.cx !== undefined ? o.cx : 1.5;
    const cy = o.cy !== undefined ? o.cy : 1.5;
    const sc = o.scale || 1.0;
    const st = o.state || {};
    const mode = st.mode || 'genpool'; // 'genpool' | 'dma_pools' | 'sgtable' | 'cma'
    const isLibdec = st.profile === 'libdec24' || mode === 'dma_pools' || !!st.noGenPool;
    const g = new THREE.Group();
    g.position.set(cx, cy, 0);
    g.scale.setScalar(sc);
    parentGroup.add(g);

    const isSg = mode === 'sgtable';
    const isCma = mode === 'cma';
    const isBitmapPanel = !isSg;
    const chassisEdge = isSg ? 0x38bdf8 : (isCma ? 0xf59e0b : 0x10b981);
    const hdrFill = isSg ? 0x0284c7 : (isCma ? 0xd97706 : 0x059669);
    const hdrEdge = isSg ? 0xbae6fd : (isCma ? 0xfef08a : 0x6ee7b7);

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
        : (isCma ? (st.hdrLabel || 'CmaBitmap3D (连续CMA位图 + 3D DDR)') : (st.hdrLabel || 'GenPoolBitmap3D')));
    addLabelFn(hdr, hdrTxt, 't4-layer-tag t7-gp-hdr', st.panelMeta || {
      title: hdrTxt,
      desc: st.desc || (isLibdec
        ? 'vcmd_init() 独立调用 3 次 dma_alloc_coherent(..., 0x0020_0000 [2 MB]) 分配 3 段物理不保证连续的 DMA 缓冲池，并经 MMUKernelMemNodeMap(&addr) 映射到硬件可寻址 IOVA！'
        : '物理内存池与位图分配器状态。'),
      loc: st.loc || 'software/linux/subsys_driver/hantro_vcmd.c:3599-3674'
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

    if (isBitmapPanel) {
      if (isMultiPool) {
        const pools = st.pools.slice(0, 3);
        const nPools = pools.length;
        const maxChunks = Math.max(...pools.map(p => (p.chunks || []).length), 2);
        const bmpW = nPools >= 3 ? 35.6 : 36.0;
        const bmpH = nPools >= 3 ? 18.2 : (nPools >= 2 ? 16.4 : 15.0);
        const bmpD = 0.28;
        const bmpY = nPools >= 3 ? 21.0 : (nPools >= 2 ? 14.5 : 9.7);
        const totalShelfSpan = nPools >= 3 ? 42.0 : 38.0;
        const slabGap = nPools >= 3 ? 16.8 : 15.6;

        back.geometry.dispose();
        back.geometry = new THREE.BoxGeometry(bmpW + 1.4, nPools >= 3 ? 75.0 : (nPools >= 2 ? 44.6 : 32.0), 0.28);
        back.position.set(0, nPools >= 3 ? 6.2 : (nPools >= 2 ? 3.5 : 4.5), -0.45);
        hdr.geometry.dispose();
        hdr.geometry = new THREE.BoxGeometry(bmpW - 1.2, 0.28, 0.30);
        hdr.position.set(0, nPools >= 3 ? 52.6 : (nPools >= 2 ? 34.4 : 26.2), 0);

        const bmpFrontMesh = makeEdgesBox(bmpW, bmpH, bmpD, 0x04121b, 0xfde047, 0.94, 0.34);
        bmpFrontMesh.position.set(0, bmpY, 0.12);
        bmpFrontMesh.userData.t7Meta = st.panelMeta || {
          title: st.hdrLabel || `多池管理模型 (${nPools} 个独立 DMA 内存池)`,
          pills: pools.map((p, pi) => [pi === 0 ? 'green' : (pi === 1 ? 'amber' : 'blue'), `${p.title || ('Pool#' + pi)} ${p.unitLabel || ''}`]),
          desc: st.desc || '每个 DMA 分配块拥有独立总线地址与 MMUKernelMemNodeMap 页表映射区间。',
          loc: st.loc || 'software/linux/subsys_driver/hantro_vcmd.c:3599-3674'
        };
        g.add(bmpFrontMesh);

        if (nPools === 2 && st.crossGapText) {
          const crossBox = makeEdgesBox(14.4, 0.72, 0.42, 0x64748b, 0xf1f5f9, 0.82, 0.20);
          crossBox.position.set(0, -15.4, 0.10);
          g.add(crossBox);
          g.add(makeStraightArrow(new THREE.Vector3(0, -14.7, 0.45), new THREE.Vector3(0, -11.4, 0.45), 0xf8fafc, 0.085));
          g.add(makeStraightArrow(new THREE.Vector3(0, -16.1, 0.45), new THREE.Vector3(0, -19.8, 0.45), 0xf8fafc, 0.085));
          const xGapPivot = new THREE.Object3D();
          xGapPivot.position.set(0, -15.4, 0.65);
          g.add(xGapPivot);
          addLabelFn(xGapPivot, st.crossGapText, 't4-cell t7-gp-hole-lbl', bmpFrontMesh.userData.t7Meta, {
            nodeId: 't7_gp_cross_gap', anchorCfg: { ax: 0, ay: 0, az: 0, attach: 'center' }
          });
        }

        let activeChunkMesh = null;
        pools.forEach((pool, pi) => {
          const pChunks = (pool.chunks || []).slice(0, 3);
          const nCh = Math.max(1, pChunks.length);
          const barY = nPools >= 3 ? (pi === 0 ? -9.6 : (pi === 1 ? -22.2 : -34.8)) : (nPools >= 2 ? (pi === 0 ? -9.0 : -21.8) : -11.4);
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

          const holeMeta = (pChunks[0] && pChunks[0].holeAfter) || null;
          if (nCh >= 2 && holeMeta) {
            const gx = slotPositions[0].gapMidX;
            const gapBox = makeEdgesBox(slabGap - 0.8, 1.06, 0.78, 0x64748b, 0xf1f5f9, 0.85, 0.22);
            gapBox.position.set(gx, barY, 0.10);
            g.add(gapBox);
            g.add(makeStraightArrow(new THREE.Vector3(gx - 1.4, barY + 0.64, 0.55), new THREE.Vector3(gx - slabGap * 0.5 + 0.12, barY + 0.64, 0.55), 0xf8fafc, 0.12));
            g.add(makeStraightArrow(new THREE.Vector3(gx + 1.4, barY + 0.64, 0.55), new THREE.Vector3(gx + slabGap * 0.5 - 0.12, barY + 0.64, 0.55), 0xf8fafc, 0.12));
            const hMpPivot = new THREE.Object3D();
            hMpPivot.position.set(gx, nPools >= 3 ? barY + 0.16 : barY - 0.08, 0.72);
            g.add(hMpPivot);
            const holeText = `${holeMeta.short || ('◄ 非连续空洞 ' + (holeMeta.size || '') + ' ►')}`;
            addLabelFn(hMpPivot, holeText, 't4-cell t7-gp-hole-lbl', {
              title: `${pool.poolId || ('pool#' + pi)} 非连续间隔 (${holeMeta.size || ''})`,
              pills: [['amber', holeMeta.range || '']],
              desc: holeMeta.desc || '独立 dma_alloc_coherent 分配在物理/IOVA 空间上不保证连续。'
            }, { nodeId: `t7_gp_hole_${pi}`, dy: nPools >= 3 ? -1 : 1, anchorCfg: { ax: 0, ay: 0, az: 0, attach: 'center' } });
          }

          const pTagPivot = new THREE.Object3D();
          pTagPivot.position.set(xBase - 1.3, barY, 0.68);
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

            chGroup.userData.t7Meta = ch.meta || {
              title: `${pool.title || ('Pool#' + pi)} · ${ch.name || ('Buf#' + ci)}`,
              pills: [
                [ch.full ? 'amber' : (ch.active ? 'green' : 'blue'), ch.availLabel || '已映射'],
                ['amber', `${ch.addr || ''} ~ ${ch.endAddr || ''} [${ch.sizeLabel || ''}]`]
              ],
              desc: ch.desc || `${pool.title || 'DMA 缓冲池'} 对应物理/MMU 地址段 [${ch.sizeLabel || ''}]。`,
              loc: st.loc || 'software/linux/subsys_driver/hantro_vcmd.c:3599-3674'
            };
            if (ch.active || !activeChunkMesh) activeChunkMesh = chGroup;

            const arrowCol = chState === 'freed' ? 0xfb7185 : (ch.active ? 0xfde047 : (isAmber ? 0xf59e0b : 0x34d399));
            const arrowTop = nPools >= 3 ? (pi === 0 ? -5.8 : barY + 2.8) : (nPools >= 2 ? (pi === 0 ? -2.2 : -17.4) : -1.8);
            const arrowBot = barY + 0.82;
            const arrowX = sx + slabW * 0.24;
            g.add(makeStraightArrow(new THREE.Vector3(arrowX, arrowTop, 0.24), new THREE.Vector3(arrowX, arrowBot, 0.24), arrowCol, 0.080));

            const tlPivot = new THREE.Object3D();
            tlPivot.position.set(sx - slabW * 0.5, barY + 0.90, 0.65);
            g.add(tlPivot);
            addLabelFn(tlPivot, ch.tlAddr || ch.addr || '', 't4-cell t7-gp-tl-lbl', chGroup.userData.t7Meta, {
              nodeId: `t7_gp_mp_tl_${pi}_${ci}`, dy: -2, anchorCfg: { ax: -0.45, ay: -0.2, az: 0, attach: 'bottom' }
            });

            const lblPivot = new THREE.Object3D();
            lblPivot.position.set(sx, nPools >= 3 ? barY - 1.05 : barY - 0.86, 0.60);
            g.add(lblPivot);
            const lblTxt = ch.ddrCaption || `${ch.name} [${ch.sizeLabel || ''}]`;
            const lblCls = 't4-cell t7-gp-mc-lbl ' + (chState === 'freed' ? 'warn-field' : (ch.active ? 'active-field' : (ch.full ? 'warn-field' : 'done-field')));
            addLabelFn(lblPivot, lblTxt, lblCls, chGroup.userData.t7Meta, {
              nodeId: `t7_gp_mp_lbl_${pi}_${ci}`, yOffset: nPools >= 3 ? -0.32 : -0.22, dy: nPools >= 3 ? 6 : 4, anchorCfg: { ax: 0, ay: 0.05, az: 0, attach: 'top' }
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
      bmpFrontMesh.userData.t7Meta = st.panelMeta || {
        title: isLibdec
          ? (st.hdrLabel || `VCMD ${nCh}×2MB 独立 DMA 缓冲池 + MMU 页表映射`)
          : `struct gen_pool->chunks 链表 (${nCh} 个独立段)`,
        pills: [
          ['green', st.unitLabel || (isLibdec ? '3 × dma_alloc_coherent (0x0020_0000 [2 MB])' : `order=${st.order !== undefined ? st.order : 12}`)],
          ['amber', st.subPills || (isLibdec ? 'MMUKernelMemNodeMap(&addr) -> mmu_bus_address' : `${nCh} 个独立物理段`)]
        ],
        desc: st.segMetaDesc || st.desc || (isLibdec
          ? 'hantro_vcmd.c 依次调用 3 次 dma_alloc_coherent(..., 0x0020_0000 [2 MB], &bus_address, GFP_KERNEL) 分配 vcmd_buf / vcmd_status / vcmd_registers 池，物理总线地址并不保证连续；随后调用 MMUKernelMemNodeMap(&addr) 写入 STLB/MTLB 映射出 MMU IOVA！'
          : '每段对应独立起止范围与分配状态。'),
        loc: st.loc || 'software/linux/subsys_driver/hantro_vcmd.c:3599-3674'
      };
      g.add(bmpFrontMesh);

      if (isMultiChunk) {
        const barY = -11.2;
        const gap = nCh >= 3 ? 8.4 : 11.2;
        const totalSpan = nCh >= 3 ? 42.0 : (nCh === 2 ? 32.0 : 14.4);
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
            chGroup.add(makeEdgesBox(slabW, 1.46, 1.18, 0x92400e, 0xfbbf24, 0.96, 0.45));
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
            chGroup.add(makeEdgesBox(slabW, 1.48, 1.18, 0x0c3460, ch.active ? 0xfde047 : 0x38bdf8, 0.98, ch.active ? 0.70 : 0.55));
          }

          chGroup.userData.t7Meta = ch.meta || {
            title: `${ch.name || ('DMA Pool #' + ci)} 独立相干 DMA 缓冲池`,
            pills: [
              [ch.full ? 'amber' : (ch.active ? 'green' : 'blue'), ch.availLabel || '2 MB (512 × 4 KB)'],
              ['amber', `${ch.addr || '<runtime dma_addr_t>'} [${ch.sizeLabel || '2 MB'}]`]
            ],
            desc: ch.desc || `由第 ${ci + 1} 次 dma_alloc_coherent(..., 0x0020_0000 [2 MB]) 分配，经 MMUKernelMemNodeMap(&addr) 映射到硬件 IOVA。`,
            loc: ch.loc || st.loc || 'software/linux/subsys_driver/hantro_vcmd.c:3599-3674'
          };
          if (ch.active || !activeChunkMesh) activeChunkMesh = chGroup;

          const arrowCol = chState === 'freed' ? 0xfb7185 : (ch.active ? 0xfde047 : 0x34d399);
          const arrowX = sx + slabW * 0.26;
          g.add(makeStraightArrow(new THREE.Vector3(arrowX, -1.6, 0.24), new THREE.Vector3(arrowX, -9.8, 0.24), arrowCol, 0.072));

          const tlPivot = new THREE.Object3D();
          tlPivot.position.set(sx - slabW * 0.5, barY + 0.96, 0.68);
          g.add(tlPivot);
          addLabelFn(tlPivot, ch.tlAddr || ch.addr || '', 't4-cell t7-gp-tl-lbl', chGroup.userData.t7Meta, {
            nodeId: `t7_gp_tl_${ci}`, dy: -2, anchorCfg: { ax: -0.45, ay: -0.2, az: 0, attach: 'bottom' }
          });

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
            const hLbl = ch.holeAfter.short || (isLibdec ? '◄ 非连续 DMA 间隙 ►\n(3次独立分配)' : `◄ 空 ${ch.holeAfter.size || ''} ►\n(未托管)`);
            addLabelFn(hPivot, hLbl, 't4-cell t7-gp-hole-lbl', {
              title: ch.holeAfter.title || '独立 dma_alloc_coherent 非连续间隙',
              pills: [['amber', ch.holeAfter.range || '物理地址非连续']],
              desc: ch.holeAfter.desc || '3 次独立 dma_alloc_coherent 返回各自总线地址 dma_addr_t，物理上不保证连续，必须分别传入 MMUKernelMemNodeMap(&addr)！'
            }, { nodeId: `t7_gp_hole_${ci}`, dy: 2, anchorCfg: { ax: 0, ay: 0, az: 0, attach: 'center' } });
          }

          const lblPivot = new THREE.Object3D();
          lblPivot.position.set(sx, barY - 1.15, 0.60);
          g.add(lblPivot);
          const lblTxt = ch.ddrCaption || `${ch.name || ('Pool#' + ci)} [${ch.sizeLabel || '2 MB'}]`;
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

      const totalBarW = 24.2;
      const barY = -9.2;
      const barGroup = new THREE.Group();
      barGroup.position.set(0, barY, 0.24);
      g.add(barGroup);

      const usedRuns = Array.isArray(st.usedRuns) && st.usedRuns.length
        ? st.usedRuns
        : (allocN > 0 ? [{ start: st.allocStart || 0, len: allocN, label: st.allocLabel || `${allocN * (st.pageKB || 4)} KB` }] : []);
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
        barGroup.add(makeEdgesBox(totalBarW, 1.48, 1.18, 0x0c3460, 0x38bdf8, 0.98, 0.62));
      }
      g.add(makeStraightArrow(new THREE.Vector3(2.2, -1.2, 0.24), new THREE.Vector3(2.2, -8.2, 0.24), chunkLit ? 0xfde047 : 0x34d399, 0.090));
      const baseText = st.baseAddr || '<runtime dma_addr_t>';
      const tlSingle = new THREE.Object3D();
      tlSingle.position.set(-totalBarW * 0.5, barY + 0.92, 0.65);
      g.add(tlSingle);
      addLabelFn(tlSingle, baseText, 't4-cell t7-gp-tl-lbl', null, {
        nodeId: 't7_gp_single_tl', dy: -2, anchorCfg: { ax: -0.45, ay: -0.2, az: 0, attach: 'bottom' }
      });
      const ddrLblPivot = new THREE.Object3D();
      ddrLblPivot.position.set(0, barY - 0.92, 0.60);
      g.add(ddrLblPivot);
      const ddrCaption = st.ddrCaption || `区间 [${baseText} | ${st.sizeLabel || '2 MB'}]`;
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
        title: `MMU PageEntry[${i}]`,
        pills: [[isAllocSeg ? 'amber' : 'green', isAllocSeg ? (segState === 'free' ? '- Unmap 清理' : '★ STLB 写入页表项') : '空闲页表项']],
        desc: st.segMetaDesc || 'hantro_mmu.c STLB 4 KB 页表槽位。',
        loc: st.loc || 'software/linux/subsys_driver/hantro_mmu.c'
      };
      g.add(blk);
      if (i === 0) activeChunkMesh = blk;
    }
    addLabelFn(tray, st.chunkLabel || 'STLB 4 KB 页表槽位', 't4-cell t7-gp-wide ' + (chunkLit ? 'active-field' : 'done-field'), st.chunkMeta || null, {
      nodeId: 't7_gp_chunk_lbl', yOffset: -1.15, dy: 6, anchorCfg: { ax: 0, ay: -0.62, az: 0, attach: 'top' }
    });
    return { group: g, focusMesh: activeChunkMesh, chunkMesh: activeChunkMesh };
  }

  // -------------------------------------------------------------------
  // CANONICAL MODEL 15: ProcSysFsTree3D (procfs / sysfs dir, file & symlinks)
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
      desc: st.desc || '真实映射 umap_init / libdec24_umap_init / misc_register / debugfs_create_dir 在内核虚拟文件系统中新建或拆除的节点。',
      loc: st.loc || 'software/linux/subsys_driver/libdec24_umap.c'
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

  global.CodeExplainer3DPrefabs = {
    version: 'v41',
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
      'ProcSysFsTree3D'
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
    buildMatureStructTower3D: buildMatureStructTower3D,
    buildMatureGenPoolMemory3D: buildMatureGenPoolMemory3D,
    buildMatureProcSysFsTree3D: buildMatureProcSysFsTree3D,
    renderKernelStateShellHtml: renderKernelStateShellHtml,
    mountKernelTreeShell: mountKernelTreeShell,
    computeSafeShellBounds: computeSafeShellBounds,
    createFuncCallChain3D: createFuncCallChain3D
  };
})(typeof window !== 'undefined' ? window : globalThis);
