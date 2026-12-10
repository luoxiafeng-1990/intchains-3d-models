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
        desc: '1:1 三列立体网格：前两列(dentry+inode)由 devtmpfsd / device_create 静态构建；第3列 struct file #1 在每次 open("/dev/galcore") 时动态创建并经 chrdev_open() → replace_fops(&driver_fops) 换表！',
        loc: 'drivers/base/devtmpfs.c · fs/inode.c · gc_hal_kernel_driver.c:1038-1076'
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

      addLabelFn(dMesh, rw.path, c0Cls, {
        title: `列1: dentry (${rw.key})`, structId: 'dentry',
        desc: 'devtmpfs dentry 只管目录树路径，d_inode 指向列2 inode。', loc: 'drivers/base/devtmpfs.c:219'
      }, { nodeId: `t7_vfs_r${ri}_c0`, dy: 3, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });

      addLabelFn(iMesh, `i_rdev=${rw.rdev}\n${dOpen ? 'i_cdev缓存' : '&def_chr_fops'}`, c1Cls, {
        title: `列2: inode (i_rdev=${rw.rdev})`, structId: 'inode',
        desc: 'init_special_inode 写入整数 dev_t 与 &def_chr_fops；首次 open 缓存 i_cdev。', loc: 'fs/inode.c:2336 · fs/char_dev.c:395'
      }, { nodeId: `t7_vfs_r${ri}_c1`, dy: 3, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });

      const activeFops = st.fopsLabel || st.fopsName || '&driver_fops';
      const unopenTxt = st.unopenLabel || '&def_chr_fops\n(file=NULL)';
      const fTxt = rw.isMisc
        ? (dOpen ? '&misc_fops→\n&driver_fops' : (rw.fileTxt || 'misc→driver_fops\n(type=1 二次换表)'))
        : (dOpen ? `${activeFops}\n[${st.priv || 'gcsHAL_PRIV'}]` : (isFocus ? unopenTxt : (rw.fileTxt || `共用 fops\n(${activeFops})`)));
      addLabelFn(fMesh, fTxt, c2Cls, {
        title: `列3: struct file #1 (${rw.key})`, structId: 'file',
        desc: dOpen
          ? 'drv_open() 已由 replace_fops(&driver_fops) 接管，并在 private_data 存入 gcsHAL_PRIVATE_DATA (无 .mmap)。'
          : '尚未 open("/dev/galcore")，未创建打开句柄 struct file。',
        loc: 'fs/char_dev.c · hal/os/linux/kernel/gc_hal_kernel_driver.c:450,919'
      }, { nodeId: `t7_vfs_r${ri}_c2`, dy: 3, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });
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

    const back = makeEdgesBox(5.0, 12.8, 0.28, 0x0b1528, 0x1e3a5f, 0.92, 0.42);
    back.position.set(0, -0.45, -0.42);
    g.add(back);

    const bracket = makeEdgesBox(4.6, 0.24, 0.28, 0x059669, 0x34d399, 0.96, 0.48);
    bracket.position.set(0, 10.10, 0);
    g.add(bracket);
    addLabelFn(bracket, '字符驱动映射表\n(cdev_map)', 't4-layer-tag map-tag', {
      title: 'CdevMapProbesRack3D (struct kobj_map)',
      structId: 'kobj_map',
      desc: 'probes[MAJOR(dev)%255] 只认 dev_t 整数不存路径名！galcore 当 type=0 调用 register_chrdev(199,"galcore",&driver_fops) 向 probes[199] 插入一整段 range=256 共享横条。',
      loc: 'drivers/base/map.c · fs/char_dev.c · gc_hal_kernel_driver.c:1038'
    }, { nodeId: 't7_cdev_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const rackHdr = makeEdgesBox(4.1, 0.42, 0.42, 0x1e3a5f, 0x38bdf8, 0.95, 0.42);
    rackHdr.position.set(0, 7.35, 0);
    g.add(rackHdr);
    addLabelFn(rackHdr, 'cdev_map->\nprobes[255]', 't4-box', null, {
      nodeId: 't7_cdev_rackhdr', dy: -7, anchorCfg: { ax: 0, ay: 0.21, az: 0, attach: 'bottom' }
    });

    // Row 0: Primary registered major slot at y = +4.80
    let majAnchor = null, majCap = null;
    const primMaj = cd.major || 199;
    if (cd.mode === 'none') {
      majAnchor = makeEdgesBox(4.0, 0.62, 0.72, 0x0f172a, 0x475569, 0.55, 0.2);
      majAnchor.position.set(0, 4.80, 0);
      g.add(majAnchor);
      addLabelFn(majAnchor, `chrdevs[${primMaj}] 未分配\n(probes[${primMaj}] 0 条目)`, 't4-cell dim-field', null, {
        nodeId: 't7_cdev_m199_none', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' }
      });
      majCap = majAnchor;
    } else if (cd.mode === 'shared199') {
      const barLit = cd.lit === 'pillar0';
      const bar = makeEdgesBox(4.15, 0.66, 0.72, barLit ? 0xd97706 : 0xfbbf24, barLit ? 0xfde047 : 0xfef08a, 0.96, barLit ? 0.68 : 0.40);
      bar.position.set(0, 4.80, 0);
      g.add(bar);
      addLabelFn(bar, cd.minorLbl || 'M199: &driver_fops\n[galcore 0..255 共享]', 't4-cell ' + (barLit ? 'active-field' : 'done-field'), {
        title: 'M199: galcore (&driver_fops · 0..255 全段共享)',
        structId: 'cdev',
        desc: 'register_chrdev(199, "galcore", &driver_fops) 向 probes[199] 插入一根 range=256 共享横条（双核 NPU 共用 /dev/galcore）。',
        loc: 'hal/os/linux/kernel/gc_hal_kernel_driver.c:1038'
      }, { nodeId: 't7_cdev_m199', dy: 4, anchorCfg: { ax: 0, ay: -0.33, az: 0, attach: 'top' } });
      majAnchor = bar;
      majCap = bar;
    } else if (cd.mode === 'reserve') {
      majAnchor = makeEdgesBox(4.0, 0.62, 0.72, 0x451a03, 0xfbbf24, 0.85, 0.42);
      majAnchor.position.set(0, 4.80, 0);
      g.add(majAnchor);
      addLabelFn(majAnchor, cd.reserveTxt || `chrdevs[${primMaj}]占号\n(0柱·尚无fops)`, 't4-cell ' + (cd.lit === 'reserve' ? 'active-field' : 'done-field'), {
        title: `chrdevs[${primMaj}] 主设备号占位（尚无 cdev 柱）`, structId: 'char_device_struct',
        desc: cd.reserveLoc ? `__register_chrdev_region(${primMaj},0,256) 先登记主号 ${primMaj}，等待 cdev_add() 插入 probes[${primMaj}] (${cd.reserveLoc})` : `__register_chrdev_region(${primMaj},0,256) 先登记主号 ${primMaj}，随后 cdev_add() 插入 probes[${primMaj}]！`,
        loc: cd.reserveLoc || 'gc_hal_kernel_driver.c:1038'
      }, { nodeId: 't7_cdev_reserve', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' } });
      majCap = majAnchor;
    } else if (cd.mode === 'deleted') {
      majAnchor = makeEdgesBox(4.0, 0.62, 0.72, 0x4c0519, 0xf43f5e, 0.82, 0.48);
      majAnchor.position.set(0, 4.80, 0);
      g.add(majAnchor);
      addLabelFn(majAnchor, cd.delTxt || `- M${primMaj} 已注销!\n(unregister_chrdev)`, 't4-cell del-field', null, {
        nodeId: 't7_cdev_del', dy: 4, anchorCfg: { ax: 0, ay: -0.32, az: 0, attach: 'top' }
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
      addLabelFn(cap, `M${primMaj}: ${capFops}\n(cdev_add已挂载)`, 't4-cell t7-cdev-cell ' + (cd.lit === 'pillar0' ? 'active-field' : 'done-field'), {
        title: `cdev_map->probes[${primMaj}] (${capFops})`,
        structId: 'cdev',
        desc: `static ${capFops} 在内核模块内唯一；register_chrdev(${primMaj},"galcore",${capFops}) 将 0..255 range 挂入 probes[${primMaj}]。`,
        loc: cd.reserveLoc || 'hal/os/linux/kernel/gc_hal_kernel_driver.c:1038'
      }, { nodeId: 't7_cdev_m199_cap', yOffset: -0.45, dy: 2, anchorCfg: { ax: 0, ay: -0.45, az: 0, attach: 'top' } });
      majAnchor = pillars[0] || tray;
      majCap = cap;
    }

    // Invariant Baseline Reference Buckets (M10, M240/M226, M1)
    let miscBarMesh = null;
    [
      { major: 10,  y: 1.70,  col: 0x0ea5e9, lbl: cd.m10Lbl || 'M10: &misc_fops\n[type=1 dyn分支]',
        title: 'M10: MISC_MAJOR (&misc_fops · type=1)',
        desc: '当模块参数 type=1 时，viv_misc_device_node_create() 走 misc_register(&viv_misc_device)，共享 probes[10] 再二次换表到 &driver_fops。',
        loc: 'hal/os/linux/kernel/gc_hal_kernel_driver.c:936 · gc_hal_kernel_parameter.h:489' },
      { major: 240, y: -1.10, col: 0x38bdf8, lbl: cd.mMidLbl || 'M240: &hx280enc\n[动态misc/cdev参照]',
        title: cd.mMidLbl ? '对照主设备号桶' : 'M240 / 动态桶参照',
        desc: '内核字符驱动其它主设备号桶位对比，与 galcore M199 并立在 cdev_map->probes[255] 中。',
        loc: 'fs/char_dev.c' },
      { major: 1,   y: -3.90, col: 0x0284c7, lbl: cd.m1Lbl || 'M1: &memory_fops\n[mem / null]',
        title: 'M1: MEM_MAJOR (&memory_fops · /dev/mem, /dev/null)',
        desc: 'fs_initcall(chr_dev_init) 静态注册 Major 1 共享长条。',
        loc: 'drivers/char/mem.c' }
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

    const back = makeEdgesBox(5.0, 8.5, 0.28, 0x160f30, 0xa78bfa, 0.92, 0.40);
    back.position.set(0, -0.35, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(4.6, 0.24, 0.28, 0x8b5cf6, 0xddd6fe, 0.96, 0.50);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 5.20, 0);
    g.add(hdr);
    addLabelFn(hdr, dp.headerLabel || 'gckDEVICE 分发\n(ioctl 30000)', 't4-layer-tag dsp-tag', {
      title: dp.headerTitle || 'gckDEVICE_Dispatch → gckKERNEL_Dispatch (IOCTL 30000)',
      structId: 'gckDEVICE',
      desc: dp.headerDesc || '唯一入口 drv_ioctl(30000) 先路由 gckDEVICE_Dispatch()，按 Interface->coreIndex 选择 Device->kernels[coreIndex] (0=npu1 / 1=npu2)，再在 gckKERNEL_Dispatch() 按 command 开关分发！',
      loc: dp.loc || 'gc_hal_kernel_driver.c:814 · gc_hal_kernel.c:3083-3529,5696-5752'
    }, { nodeId: 't7_dsp_hdr', dy: -6, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const opsNames = dp.opsNames || [
      'gcvHAL_ATTACH L3529',
      'ALLOC_VM L3083',
      'LOCK_VM L3094',
      'COMMIT L3158'
    ];
    const slotYs = [2.45, 0.65, -1.15, -2.95];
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

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x1a0b2e, 0xa855f7, 0.92, 0.40);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x9333ea, 0xe9d5ff, 0.96, 0.50);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, 'anon_inodefs ([galcore]) → Allocator->anon_file (&tmp_fops)', 't4-layer-tag anon-tag', {
      title: 'AnonInodesFops3D (gckOS_ImportAllocators anon_file)',
      structId: 'gcsALLOCATOR',
      desc: 'driver_fops 没有定义 .mmap！内核启动时 gckOS_ImportAllocators() 调用 anon_inode_getfd("[galcore]", &tmp_fops, NULL, O_RDWR) 创建匿名 file 并存为 Allocator->anon_file，供后续 vm_mmap(Allocator->anon_file, ...) 映射！',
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
    addLabelFn(fopsEntryBox, 'driver_fops\n(无 .mmap 槽)', 't4-cell ' + (isImporting ? 'active-field' : (ready ? 'done-field' : 'dim-field')), null, {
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
      addLabelFn(fruitMesh, 'anon_inode:[galcore]\n(anon_inode_getfd)', 't4-cell active-field', {
        title: 'anon_inode:[galcore] (ufd · Allocator->anon_file)', structId: 'gcsALLOCATOR',
        desc: 'gckOS_ImportAllocators() 通过 anon_inode_getfd("[galcore]", &tmp_fops, gcvNULL, O_RDWR) 与 fget(ufd) 绑定到每个分配器的 anon_file 字段。',
        loc: 'hal/os/linux/kernel/gc_hal_kernel_allocator.c:127-149'
      }, { nodeId: 't7_anon_fruit', dy: 3, anchorCfg: { ax: 0, ay: -0.35, az: 0, attach: 'top' } });
    } else {
      fruitMesh = makeEdgesBox(3.0, 0.54, 0.40, isImporting ? 0x78350f : (isRel ? 0x4c0519 : 0x1e1b4b), isImporting ? 0xfde047 : (isRel ? 0xf43f5e : 0x6366f1), 0.78, 0.35);
      fruitMesh.position.set(xs[1], 2.90, 0);
      g.add(fruitMesh);
      const t = isImporting ? 'ImportAllocators()\n创建[galcore]' : (isRel ? '- FreeAllocators()\nfput(anon_file)' : '(未ImportAllocators\n无anon_file)');
      addLabelFn(fruitMesh, t, 't4-cell ' + (isImporting ? 'active-field' : (isRel ? 'del-field' : 'dim-field')), null, {
        nodeId: 't7_anon_slot', dy: 3, anchorCfg: { ax: 0, ay: -0.25, az: 0, attach: 'top' }
      });
    }

    const tmpFopsBox = makeEdgesBox(3.2, 0.62, 0.54, ready ? 0x9333ea : 0x1e293b, ready ? 0xe9d5ff : 0x475569, 0.95, ready ? 0.50 : 0.22);
    tmpFopsBox.position.set(xs[2], 2.90, 0);
    g.add(tmpFopsBox);
    addLabelFn(tmpFopsBox, ready ? 'anon_file →\n&tmp_fops (vm_mmap)' : '(anon_file=NULL)', 't4-cell ' + (ready ? 'done-field' : 'dim-field'), null, {
      nodeId: 't7_anon_f2', dy: 3, anchorCfg: { ax: 0, ay: -0.31, az: 0, attach: 'top' }
    });

    // Rows B & C (y = 0.0 & y = -2.90): 5 allocatorArray[] backends + vm_mmap/LOCK_VIDMEM
    const specs = [
      { id: 'gfp',      txt: 'allocator[0]\ngfp',            x: xs[0], y:  0.00, col: 0x38bdf8, key: 'gfp' },
      { id: 'user',     txt: 'allocator[1]\nuser',           x: xs[1], y:  0.00, col: 0x22d3ee, key: 'user' },
      { id: 'dmabuf',   txt: 'allocator[2]\ndmabuf(fd)',     x: xs[2], y:  0.00, col: 0x0ea5e9, key: 'dmabuf' },
      { id: 'dma',      txt: 'allocator[3]\ndma(vm_mmap)',   x: xs[0], y: -2.90, col: 0xf59e0b, key: 'dma' },
      { id: 'rsv',      txt: 'allocator[4]\nreserved-mem',   x: xs[1], y: -2.90, col: 0x10b981, key: 'reserved-mem' },
      { id: 'lockvm',   txt: 'LOCK_VIDMEM\nvm_mmap回填',      x: xs[2], y: -2.90, col: 0xec4899, key: 'LOCK_VIDMEM' }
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

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x091326, 0x0284c7, 0.90, 0.36);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x0369a1, 0x7dd3fc, 0.96, 0.48);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, `LinkedList1DStrip3D\n(Os->${listName})`, 't4-layer-tag list-hdr-tag', {
      title: `LinkedList1DStrip3D: INIT_LIST_HEAD(&Os->${listName})`,
      structId: ls.structId || 'gcsALLOCATOR',
      desc: ls.desc || '内核真实双向链表：Os->allocatorList 串联 gfp / user / dmabuf / dma / reserved-mem 等 gcsALLOCATOR 实例，前侧青色 next → 与后侧琥珀色 ← prev 构成环路（无 kref）。',
      loc: ls.loc || 'hal/os/linux/kernel/gc_hal_kernel_linux.h:264 · gc_hal_kernel_allocator.c:133,151'
    }, { nodeId: 't7_list_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const rack = makeEdgesBox(12.4, 0.24, 2.55, 0x0f172a, 0x1e3a5f, 0.95, 0.36);
    rack.position.set(0, -1.95, 0);
    g.add(rack);

    // Owner/lock crossbar (only labels DEFINE_MUTEX if ls.lockLabel is explicitly given!)
    const barLbl = ls.lockLabel || `INIT_LIST_HEAD(&Os->${listName})`;
    const lockBar = makeEdgesBox(11.4, 0.20, 0.42, ls.locked ? 0xf59e0b : 0x0369a1, ls.locked ? 0xfef3c7 : 0x7dd3fc, 0.94, ls.locked ? 0.68 : 0.34);
    lockBar.position.set(0, 2.55, 0);
    g.add(lockBar);
    addLabelFn(lockBar, barLbl, 't4-cell t7-mutex-tag ' + (ls.locked ? 'active-field' : 'done-field'), null, {
      nodeId: 't7_list_lock', dy: -4, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' }
    });

    // Dynamic columns: H:LIST_HEAD + up to 5 slots cleanly within chassis & clear of Zone 3
    const nSlots = Math.max(4, Math.min(5, items.length || 4));
    const headX = nSlots === 5 ? -5.45 : -5.35;
    const stepX = nSlots === 5 ? 1.94 : 2.68;
    const cellW = nSlots === 5 ? 1.24 : 1.56;
    const headMesh = makeEdgesBox(cellW * 0.96, 0.84, 1.65, 0xf59e0b, 0xfef3c7, 0.97, 0.42);
    headMesh.position.set(headX, -1.05, 0);
    g.add(headMesh);
    addLabelFn(headMesh, ls.headLabel || 'H:allocatorList', 't4-cell t7-list-cell done-field', null, {
      nodeId: 't7_list_head', yOffset: 0.50, dy: -2, anchorCfg: { ax: 0, ay: 0.42, az: 0, attach: 'bottom' }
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

      const shortNm = String(nm).replace('reserved-mem', 'rsv-mem').slice(0, 11);
      const badgeTxt = (ls.badgeKey && lit) ? `\n${ls.badgeKey}` : (showKref && lit && ls.kref !== undefined ? `\nrefs=${ls.kref}` : '');
      const isUpRow = (idx % 2 === 0);
      addLabelFn(slab, `[${idx}] ${shortNm}${badgeTxt}`,
        't4-cell t7-list-cell ' + (lit ? 'active-field' : 'done-field'), {
          title: `${listName}[${idx}]: ${nm}`,
          structId: ls.structId || 'gcsALLOCATOR',
          desc: ls.nodeDesc || '通过 struct list_head link 串联双向链表。',
          loc: ls.loc || 'gc_hal_kernel_allocator.c:133,151'
        }, {
          nodeId: `t7_list_${idx}`,
          yOffset: isUpRow ? 1.60 : 0.40,
          dy: -2,
          anchorCfg: { ax: 0, ay: 0.38, az: 0, attach: 'bottom' }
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
    addLabelFn(hdr, 'DevtmpfsWoodTree3D\n(devtmpfsd 建树)', 't4-layer-tag wood-tag', {
      title: 'DevtmpfsWoodTree3D (/dev 目录树生长)',
      structId: 'dentry',
      desc: st.desc || 'device_create() 唤醒 devtmpfsd 线程：首次注册创建 /dev/ 设备目录与节点，再 vfs_mknod() 长出 dentry 蓝叶 + 球状 inode 果实。',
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
    addLabelFn(trunk, '/dev (tmpfs)', 't4-cell done-field', null, {
      nodeId: 't7_wood_root', yOffset: -1.45, dy: 2, anchorCfg: { ax: 0, ay: -1.45, az: 0, attach: 'top' }
    });

    const dirReady = st.stage === 'dev_ready' || st.stage === 'fops_swapped' || st.stage === 'mkdir_ready' || st.stage === 'misc_ready';
    const limb = makeOrthoBranch([
      new THREE.Vector3(-4.2, 0.85, 0),
      new THREE.Vector3(0.3, 0.85, 0)
    ], 0.11, dirReady ? 0x8b5a2b : 0x475569).mesh;
    g.add(limb);

    const dirLeaf = makeEdgesBox(2.4, 0.52, 0.56, dirReady ? 0x0284c7 : 0x1e293b, dirReady ? 0x7dd3fc : 0x475569, dirReady ? 0.96 : 0.52, 0.38);
    dirLeaf.position.set(0.3, 0.85, 0);
    g.add(dirLeaf);
    addLabelFn(dirLeaf, st.dirLabel || st.dirLbl || (dirReady ? 'dev_mkdir() ✓' : '等待 device_create()'),
      't4-cell t7-wood-lbl ' + (dirReady ? 'active-field' : 'dim-field'), null, {
        nodeId: 't7_wood_dir', yOffset: 0.30, dy: -2, anchorCfg: { ax: 0, ay: 0.26, az: 0, attach: 'bottom' }
      });

    if (dirReady) {
      const subLimb = makeOrthoBranch([
        new THREE.Vector3(0.3, 0.60, 0),
        new THREE.Vector3(0.3, -1.15, 0),
        new THREE.Vector3(1.5, -1.15, 0)
      ], 0.085, 0x6b472f).mesh;
      g.add(subLimb);
      const bud = createDevtmpfsBud({ leafCol: 0x0ea5e9, fruitCol: 0x10b981, isAnon: false });
      bud.group.position.set(1.75, -1.15, 0);
      bud.group.scale.setScalar(1.45);
      g.add(bud.group);
      const budTxt = st.budLbl ? `${st.budLbl}\n(dentry蓝叶+inode绿果)` : '/dev/galcore [199:0]\n(dentry蓝叶+inode绿果)';
      addLabelFn(bud.inodeMesh, budTxt, 't4-cell t7-wood-bud done-field', null, {
        nodeId: 't7_wood_bud', dy: 2, anchorCfg: { ax: 0, ay: -0.45, az: 0, attach: 'top' }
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

    return `
      <div class="t4-sh-head">
        <span class="t4-sh-title">${esc(o.title || '外部视图 (/dev · /sys · /proc)')}</span>
        <span class="t4-sh-badge ${esc(o.badgeCls || '')}">${esc(o.badge || '')}</span>
      </div>
      <div class="t4-sh-body"><div class="t4-tree-root">${renderNode(root, '', true, true)}</div></div>`;
  }

  function bindKernelStateShellEvents(cardEl, rerenderFn) {
    if (!cardEl || cardEl.dataset.treeBound === '1') return;
    cardEl.dataset.treeBound = '1';
    cardEl.addEventListener('click', ev => {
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

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x091326, 0x0284c7, 0.90, 0.36);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const isVx = sp.mode !== 'default';
    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x0369a1, 0x7dd3fc, 0.96, 0.48);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 5.05, 0);
    g.add(hdr);
    addLabelFn(hdr, isVx ? 'SelectorPriorityArray3D\n(34算子 vx_first[5])' : 'SelectorPriorityArray3D\n(default_pirority[5])', 't4-layer-tag list-hdr-tag', {
      title: isVx ? 'REGISTER_VX_FIRST_KERNEL_SELECTOR (34 Ops)' : 'default_pirority[] 5-Backend 数组',
      structId: 'vsi_nn_kernel_pirority_t',
      desc: isVx
        ? 'vsi_nn_kernel_selector.c:103-116 对 34 个算子按权重排序: {SP:4, VX:3, EVIS:2, CL:1, CPU:0}（静态顺序结构体数组，非链表、无 mutex/kref）。'
        : 'vsi_nn_kernel.c:1230 默认后端优先级数组: {SP:5, EVIS:4, CL:3, VX:2, CPU:1}（静态结构体数组 vsi_nn_kernel_pirority_t[5]）。',
      loc: isVx ? 'OVXLIB_dev/src/kernel/vsi_nn_kernel_selector.c:103-116' : 'OVXLIB_dev/src/kernel/vsi_nn_kernel.c:1230'
    }, { nodeId: 't7_prio_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -4, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const tableName = isVx ? 'struct vsi_nn_kernel_pirority_t vx_first[5]' : 'struct vsi_nn_kernel_pirority_t default_pirority[5]';
    const bar = makeEdgesBox(11.6, 0.22, 0.44, 0x0369a1, 0x7dd3fc, 0.94, 0.36);
    bar.position.set(0, 3.65, 0);
    g.add(bar);
    addLabelFn(bar, tableName, 't4-layer-tag t7-mutex-tag done-field', null, {
      nodeId: 't7_prio_bar', yOffset: 0.12, dy: -2, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' }
    });

    const basePlate = makeEdgesBox(11.6, 0.24, 2.0, 0x0f172a, 0x1e3a5f, 0.95, 0.36);
    basePlate.position.set(0, -2.05, 0);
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
    const xs = [-4.2, -2.1, 0.0, 2.1, 4.2];
    defs.forEach((d, i) => {
      const lit = i === (sp.litIdx !== undefined ? sp.litIdx : -1);
      const h = 0.55 + d.fps * 0.30;
      const box = makeEdgesBox(1.62, h, 1.35, lit ? 0xd97706 : d.col, lit ? 0xfde047 : 0xe2e8f0, 0.96, lit ? 0.68 : 0.38);
      box.position.set(xs[i], -1.90 + h * 0.5, 0);
      g.add(box);
      slotMeshes.push(box);
      addLabelFn(box, `[${i}] ${d.type}:${d.fps}`, 't4-cell prio-cell ' + (lit ? 'active-field' : 'done-field'), {
        title: `pirority[${i}]: type=${d.type} (fps=${d.fps})`,
        structId: 'vsi_nn_kernel_pirority_t',
        desc: '结构体成员仅包含 kernel type 与整数评分 fps，按降序数组遍历匹配算子支持。',
        loc: isVx ? 'vsi_nn_kernel_selector.c:103-116' : 'vsi_nn_kernel.c:1230'
      }, {
        nodeId: `t7_prio_${i}`,
        yOffset: h * 0.5 + ((i % 2 === 0) ? 0.10 : 1.55),
        dy: -2,
        anchorCfg: { ax: 0, ay: h * 0.5 + 0.08, az: 0, attach: 'bottom' }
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

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x0a1628, 0x10b981, 0.92, 0.36);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x059669, 0xa7f3d0, 0.96, 0.48);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, 'PlatformDtConfigRack3D\n(dts "tps,npu" & gpd)', 't4-layer-tag list-hdr-tag', {
      title: 'gpu_parse_dt() + gpu_add_power_domains()',
      structId: 'gcsPLATFORM_OPERATIONS',
      desc: 'platform_driver 按 of_match "tps,npu" 绑定：gpu_parse_dt 设置保留内存 contiguousBase=0x180000000 / Size=0x8000000，gpu_add_power_domains 挂接 npu1 / npu2 时钟电源域。',
      loc: 'platform/default/gc_hal_kernel_platform_default.c:274,301-302,323,364-365,372'
    }, { nodeId: 't7_plat_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const cells = [
      { id: 'compat', txt: 'compatible\n"tps,npu"',         x: -4.6, y:  2.3, col: 0x0284c7 },
      { id: 'base',   txt: 'contigBase\n0x180000000',     x:  0.0, y:  1.1, col: 0x059669 },
      { id: 'size',   txt: 'contigSize\n0x8000000',       x:  4.6, y:  2.3, col: 0x0d9488 },
      { id: 'c0',     txt: 'local_core[0]\nnpu1 clk/pd',  x: -3.2, y: -2.0, col: 0x7c3aed },
      { id: 'c1',     txt: 'local_core[1]\nnpu2 clk/pd',  x:  3.2, y: -2.0, col: 0x9333ea }
    ];
    cells.forEach((c, idx) => {
      const active = idx <= (pd.activeCount !== undefined ? pd.activeCount : 4);
      const lit = idx === pd.litField;
      const m = makeEdgesBox(3.1, 0.88, 0.72, lit ? 0xd97706 : (active ? c.col : 0x1e293b), lit ? 0xfde047 : 0xa7f3d0, active ? 0.95 : 0.45, lit ? 0.72 : 0.36);
      m.position.set(c.x, c.y, 0);
      g.add(m);
      addLabelFn(m, c.txt, 't4-cell ' + (lit ? 'active-field' : (active ? 'done-field' : 'dim-field')), null, {
        nodeId: `t7_plat_${c.id}`, dy: 2, anchorCfg: { ax: 0, ay: -0.44, az: 0, attach: 'top' }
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

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x0b1528, 0x38bdf8, 0.92, 0.38);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x0284c7, 0x7dd3fc, 0.96, 0.48);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, 'MmuPageTableRack3D\n(40VA_40PA · _SetPage)', 't4-layer-tag list-hdr-tag', {
      title: 'gckMMU 40-bit VA/PA (processPageTable=0 全局共享)',
      structId: 'gckMMU',
      desc: 'unify-9200O.mk 启用 VIVANTE_ENABLE_40BITS_VA=1 + MMU_40VA_40PA=1，gc_hal_kernel.c:709 设置 processPageTable=0；MTLB[39:30] → STLB[29:12] → _SetPage 写入低32+Ext高8位物理页！',
      loc: 'hal/kernel/gc_hal_kernel_mmu.h:110-138 · gc_hal_kernel_mmu.c:203-235 · gc_hal_kernel.c:709'
    }, { nodeId: 't7_mmu_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const topFields = [
      { id: 'mtlb', txt: 'VA[39:30]\nMTLB(10b)',    x: -4.6, y: 2.35, col: 0x0284c7 },
      { id: 'stlb', txt: 'VA[29:12]\nSTLB(18b)',    x:  0.0, y: 1.25, col: 0x7c3aed },
      { id: 'off',  txt: 'VA[11:0]\nPageOff(12b)',  x:  4.6, y: 2.35, col: 0x0d9488 }
    ];
    topFields.forEach((f, idx) => {
      const lit = idx === mm.litIdx;
      const m = makeEdgesBox(3.1, 0.88, 0.68, lit ? 0xd97706 : f.col, lit ? 0xfde047 : 0xbae6fd, 0.96, lit ? 0.72 : 0.36);
      m.position.set(f.x, f.y, 0);
      g.add(m);
      addLabelFn(m, f.txt, 't4-cell ' + (lit ? 'active-field' : 'done-field'), null, {
        nodeId: `t7_mmu_${f.id}`, dy: 2, anchorCfg: { ax: 0, ay: -0.44, az: 0, attach: 'top' }
      });
    });

    const pteLit = mm.litIdx === 3;
    const pte = makeEdgesBox(11.4, 1.05, 0.72, pteLit ? 0xd97706 : 0x1e293b, pteLit ? 0xfde047 : 0x38bdf8, 0.96, pteLit ? 0.68 : 0.36);
    pte.position.set(0, -1.45, 0);
    g.add(pte);
    addLabelFn(pte, '_SetPage: PA | (Ext<<4) | W | P', 't4-cell t7-mutex-tag ' + (pteLit ? 'active-field' : 'done-field'), null, {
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

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x0b1528, 0xf59e0b, 0.92, 0.36);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0xd97706, 0xfef08a, 0.96, 0.48);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, 'WaitLinkCommandRack3D (WLFE 前端微环)', 't4-layer-tag', {
      title: 'gckCOMMAND WLFE WAIT-LINK 环',
      structId: 'gckCOMMAND',
      desc: '_StartWaitLinkFE(L1571) 启动后 FE 在 WAIT 空转；gckCOMMAND_Commit(L2931) → _CommitWaitLinkOnce(L1964) 追加 CmdBuf 并覆写 waitPos LINK(L2520) 无缝跳转下一帧！',
      loc: 'hal/kernel/gc_hal_kernel_command.c:1571,1964,2520,2931'
    }, { nodeId: 't7_wl_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const slots = [
      { id: 'cmd',  txt: 'User CmdBuf\n(_Commit)',    x: -4.5, y:  1.7, col: 0x0284c7 },
      { id: 'wait', txt: 'WAIT 驻留\n(waitPos L2520)', x: -1.5, y: -0.9, col: 0x059669 },
      { id: 'link', txt: 'LINK 回跳\n(WLFE_WaitLink)', x:  1.5, y:  1.7, col: 0x7c3aed },
      { id: 'irq',  txt: 'INTR / Signal\n(EVENT)',     x:  4.5, y: -0.9, col: 0xd97706 }
    ];
    slots.forEach((s, idx) => {
      const lit = idx === wl.litIdx;
      const m = makeEdgesBox(2.55, 1.15, 0.90, lit ? 0xf59e0b : s.col, lit ? 0xfde047 : 0xfef3c7, 0.96, lit ? 0.72 : 0.36);
      m.position.set(s.x, s.y, 0);
      g.add(m);
      addLabelFn(m, s.txt, 't4-cell ' + (lit ? 'active-field' : 'done-field'), null, {
        nodeId: `t7_wl_${s.id}`, dy: 2, anchorCfg: { ax: 0, ay: -0.55, az: 0, attach: 'top' }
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

    const back = makeEdgesBox(13.4, 9.4, 0.28, 0x0b1228, 0xa855f7, 0.92, 0.36);
    back.position.set(0, 0, -0.42);
    g.add(back);

    const isNbrun = vx.mode === 'nbrun';
    const hdr = makeEdgesBox(12.2, 0.24, 0.28, 0x7c3aed, 0xe9d5ff, 0.96, 0.48);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 4.95, 0);
    g.add(hdr);
    addLabelFn(hdr, isNbrun ? 'TaOpVxPipelineRack3D (nbrun · NBG + OVX)' : 'TaOpVxPipelineRack3D (libvx.so OpenVX Graph)', 't4-layer-tag file-tag', {
      title: isNbrun ? 'nbrun 用户态推理流水线' : 'ta_op OpenVX 多节点图流水线',
      structId: 'vx_graph',
      desc: isNbrun
        ? 'nbrun/main.c 用户态依次执行 vxImportKernelFromURL(L274) → vnn_CreateNeuralNetwork(L317) → vxSetGraphAttribute(DEVICE_INDEX, L332) → vnn_VerifyGraph(L336) → pthread_create(L344)！'
        : 'ta_op/vx_common.c 以 vx_node 串联前处理算子，HOST_PHYSICAL 零拷贝传 phys 指针 (L448) 并可按 kernel 选择器下发给双 NPU！',
      loc: isNbrun ? 'asymmetric_quantized-u8/nbrun/main.c:274,317,332,336,344' : 'ta_op/vx_common.c:448,479,840,866'
    }, { nodeId: 't7_vx_hdr', dy: o.hdrDy !== undefined ? o.hdrDy : -5, anchorCfg: { ax: 0, ay: 0.12, az: 0, attach: 'bottom' } });

    const steps = isNbrun
      ? [
          { id: 'n0', txt: 'ImportKernel\n(L274 URL)',    x: -4.5, y:  1.7, col: 0x7c3aed },
          { id: 'n1', txt: 'CreateNN\n(L317 · 1 NBG)',   x: -1.5, y: -0.9, col: 0x6366f1 },
          { id: 'n2', txt: 'DEV_INDEX\n(L332 · core)',   x:  1.5, y:  1.7, col: 0x0284c7 },
          { id: 'n3', txt: 'ProcessGraph\n(L344 thread)', x: 4.5, y: -0.9, col: 0x10b981 }
        ]
      : [
          { id: 'n0', txt: 'HOST_PHYSICAL\n(L448 YUV)', x: -4.5, y:  1.7, col: 0x0284c7 },
          { id: 'n1', txt: 'vx_node[0..2]\n(L840)',     x: -1.5, y: -0.9, col: 0x7c3aed },
          { id: 'n2', txt: 'vx_node[3..5]\n(L866/877)', x:  1.5, y:  1.7, col: 0x6366f1 },
          { id: 'n3', txt: 'vxProcessGraph\n(kernel)',  x:  4.5, y: -0.9, col: 0x10b981 }
        ];
    steps.forEach((s, idx) => {
      const lit = idx === vx.litIdx;
      const m = makeEdgesBox(2.55, 1.15, 0.90, lit ? 0xd97706 : s.col, lit ? 0xfde047 : 0xe9d5ff, 0.96, lit ? 0.72 : 0.36);
      m.position.set(s.x, s.y, 0);
      g.add(m);
      addLabelFn(m, s.txt, 't4-cell ' + (lit ? 'active-field' : 'done-field'), null, {
        nodeId: `t7_vx_${s.id}`, dy: 2, anchorCfg: { ax: 0, ay: -0.55, az: 0, attach: 'top' }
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

    const back = makeEdgesBox(7.0, 8.5, 0.28, 0x160f30, 0x34d399, 0.92, 0.40);
    back.position.set(0, -0.35, -0.42);
    g.add(back);

    const hdr = makeEdgesBox(6.4, 0.24, 0.28, 0x059669, 0xa7f3d0, 0.96, 0.50);
    hdr.position.set(0, o.hdrY !== undefined ? o.hdrY : 5.20, 0);
    g.add(hdr);
    addLabelFn(hdr, 'gcvPOWER 状态机\n(PmClockControl)', 't4-layer-tag pm-hdr-tag', {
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
    const slotYs = [2.45, 0.65, -1.15, -2.95];
    states.forEach((nm, i) => {
      const lit = i === pm.activeIdx;
      const b = makeEdgesBox(6.2, 0.58, 0.50, lit ? 0xd97706 : 0x064e3b, lit ? 0xfde047 : 0x6ee7b7, lit ? 0.98 : 0.72, lit ? 0.72 : 0.26);
      b.position.set(0, slotYs[i], 0);
      g.add(b);
      addLabelFn(b, nm, 't1-dsp-slot pm-slot-lbl ' + (lit ? 'chain-lit' : 'dim-field'), null, { nodeId: `t7_pm_${i}`, noLeader: true });
    });

    return { group: g };
  }

  global.CodeExplainer3DPrefabs = {
    version: 'v40',
    models: [
      'ChronoCallTree3D',
      'DevtmpfsWoodTree3D',
      'VfsTripleMatrix3D',
      'AnonInodesFops3D',
      'CdevMapProbesRack3D',
      'gckDEVICE_DispatchRack3D',
      'LinkedList1DStrip3D',
      'SelectorPriorityArray3D',
      'PlatformDtConfigRack3D',
      'MmuPageTableRack3D',
      'WaitLinkCommandRack3D',
      'TaOpVxPipelineRack3D',
      'PmPowerStateRack3D',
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
    renderKernelStateShellHtml: renderKernelStateShellHtml,
    bindKernelStateShellEvents: bindKernelStateShellEvents,
    computeSafeShellBounds: computeSafeShellBounds,
    createFuncCallChain3D: createFuncCallChain3D
  };
})(typeof window !== 'undefined' ? window : globalThis);
