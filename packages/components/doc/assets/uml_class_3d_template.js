/* ============================================================================
 * uml_class_3d_template.js — 通用 C++ 类 3D 模板引擎 (Generic UML Class 3D Prefab)
 *
 * 核心原则：只有一个通用的 `buildUmlClass3D(spec)` 模型构造器。
 * 任何 C++ 类（IDataSourceNavigator / IEncodedPacketSource / EncodedPacketSourceFromFile
 * / WorkerBase / Connector / 你新设计的类）都只是传入这个模板的一份 JSON 参数实例，
 * 且能直接双向编译为合法的 C++ .hpp/.cpp 代码！
 *
 * 一个通用 3D 类模型的标准三层物理解剖（对应 UML Class Box 的 3 个分舱）：
 *   1. [Header Cap 顶盖]   Stereotype (<<interface>>/<<abstract>>/<<class>>) + ClassName
 *   2. [Attributes 中舱]   成员变量条带 (visibility +/-/#, type, name, default)
 *   3. [Operations 底舱]   成员方法条带 (pure = 0 亮金突出 / virtual / override / normal)
 *   +  [Relation Tubes]    标准 UML 类间连线：
 *        - inheritance  (实线 + 空心三角锥箭头 -> 指向基类)
 *        - realization  (虚线 + 空心三角锥箭头 -> 指向接口)
 *        - composition  (实心菱形 + 实线 -> HAS-A 强拥有)
 *        - aggregation  (空心菱形 + 实线 -> 共享引用 shared_ptr/weak_ptr)
 *        - dependency   (虚线 + 箭头 -> 参数/返回值依赖)
 * ============================================================================ */
(function (global) {
  'use strict';

  const STEREOTYPE_STYLE = {
    interface: { badge: '<<interface>>', fill: 0x0c2d48, edge: 0x38bdf8, cap: 0x0284c7, cssBorder: '#38bdf8' },
    abstract:  { badge: '<<abstract>>',  fill: 0x241642, edge: 0xa78bfa, cap: 0x6d28d9, cssBorder: '#a78bfa' },
    concrete:  { badge: '<<class>>',     fill: 0x0b2b22, edge: 0x34d399, cap: 0x059669, cssBorder: '#34d399' },
    struct:    { badge: '<<struct>>',    fill: 0x2b1d0c, edge: 0xfbbf24, cap: 0xd97706, cssBorder: '#fbbf24' }
  };

  function makeEdgesBox(w, h, d, fillHex, edgeHex, opacity, emissiveInt) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mat = new THREE.MeshStandardMaterial({
      color: fillHex,
      emissive: fillHex,
      emissiveIntensity: emissiveInt !== undefined ? emissiveInt : 0.22,
      roughness: 0.38,
      transparent: opacity !== undefined && opacity < 1,
      opacity: opacity !== undefined ? opacity : 0.94
    });
    const m = new THREE.Mesh(geo, mat);
    m.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(geo),
      new THREE.LineBasicMaterial({ color: edgeHex || 0x38bdf8, transparent: true, opacity: 0.92 })
    ));
    return m;
  }

  function makeCompartmentTexture(lines, wPx, hPx, accentHex, headerMode) {
    const c = document.createElement('canvas');
    c.width = wPx;
    c.height = hPx;
    const ctx = c.getContext('2d');
    ctx.fillStyle = headerMode ? '#091428' : '#060c1a';
    ctx.fillRect(0, 0, wPx, hPx);
    if (headerMode) {
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, wPx, 10);
    }
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, wPx - 4, hPx - 4);

    if (headerMode) {
      const [stereo, name, role] = lines;
      ctx.fillStyle = accentHex;
      ctx.font = 'bold 22px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(stereo || '', wPx / 2, 36, wPx - 28);
      ctx.fillStyle = '#f8fafc';
      let fSize = 34;
      while (fSize > 18) {
        ctx.font = `bold ${fSize}px ui-monospace, Menlo, monospace`;
        if (ctx.measureText(name || '').width <= wPx - 36) break;
        fSize -= 2;
      }
      ctx.fillText(name || '', wPx / 2, 76, wPx - 32);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '19px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText(role || '', wPx / 2, 112, wPx - 32);
    } else {
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      const pad = 20;
      const maxW = wPx - pad * 2;
      const rowH = hPx / Math.max(1, lines.length);
      lines.forEach((item, i) => {
        const cy = (i + 0.5) * rowH;
        ctx.fillStyle = item.color || '#cbd5e1';
        const txt = item.text || '';
        let fSize = 21;
        while (fSize > 13) {
          ctx.font = `${item.bold ? 'bold ' : ''}${fSize}px ui-monospace, Menlo, monospace`;
          if (ctx.measureText(txt).width <= maxW) break;
          fSize -= 1;
        }
        ctx.fillText(txt, pad, cy, maxW);
      });
    }
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  /**
   * 核心通用 3D 类模板：同一套函数实例出 DataSource、WorkerBase 或任何 C++ 类
   * 将三层 UML 分舱直接绘制在 3D 立方体前表面（零 HTML 浮层遮挡！）
   */
  function buildUmlClass3D(parentGroup, cls) {
    const st = STEREOTYPE_STYLE[cls.stereotype] || STEREOTYPE_STYLE.concrete;
    const attrs = Array.isArray(cls.attributes) ? cls.attributes : [];
    const ops = Array.isArray(cls.operations) ? cls.operations : [];

    const W = cls.width || 6.4;
    const D = cls.depth || 1.6;
    const capH = 1.45;
    const attrH = Math.max(0.72, 0.25 + Math.max(1, attrs.length) * 0.44);
    const opH = Math.max(0.85, 0.25 + Math.max(1, ops.length) * 0.44);
    const gap = 0.08;
    const totalH = capH + attrH + opH + gap * 2;

    const g = new THREE.Group();
    const pos = cls.pos || [0, 0, 0];
    g.position.set(pos[0], pos[1], pos[2]);
    parentGroup.add(g);

    const interactiveMeshes = [];
    const yTop = totalH * 0.5;
    const accentStr = '#' + st.edge.toString(16).padStart(6, '0');
    const darkMat = new THREE.MeshStandardMaterial({ color: st.fill, roughness: 0.45 });

    // 1. 顶舱：Header Cap (<<stereotype>> + ClassName + Role 直接贴在 3D 表面)
    const capY = yTop - capH * 0.5;
    const capTex = makeCompartmentTexture([st.badge, cls.name, cls.role || ''], 640, 136, accentStr, true);
    const capMesh = new THREE.Mesh(
      new THREE.BoxGeometry(W, capH, D),
      [darkMat, darkMat, new THREE.MeshBasicMaterial({ color: st.cap }), darkMat, new THREE.MeshBasicMaterial({ map: capTex }), darkMat]
    );
    capMesh.position.set(0, capY, 0);
    capMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(capMesh.geometry), new THREE.LineBasicMaterial({ color: st.edge })));
    capMesh.userData = { kind: 'class', classId: cls.id };
    g.add(capMesh);
    interactiveMeshes.push(capMesh);

    // 2. 中舱：Attributes 成员变量区 (直接贴在 3D 前表面 + 侧面凸条)
    const attrY = capY - capH * 0.5 - gap - attrH * 0.5;
    const attrLines = attrs.length
      ? attrs.map(a => ({
          text: `${a.visibility || '-'} ${a.name}: ${a.type}`,
          color: a.visibility === '+' ? '#6ee7b7' : (a.visibility === '#' ? '#fde68a' : '#fca5a5')
        }))
      : [{ text: '(no member fields)', color: '#64748b' }];
    const attrTex = makeCompartmentTexture(attrLines, 640, Math.max(80, attrLines.length * 44), accentStr, false);
    const attrMesh = new THREE.Mesh(
      new THREE.BoxGeometry(W, attrH, D * 0.96),
      [darkMat, darkMat, darkMat, darkMat, new THREE.MeshBasicMaterial({ map: attrTex }), darkMat]
    );
    attrMesh.position.set(0, attrY, 0);
    attrMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(attrMesh.geometry), new THREE.LineBasicMaterial({ color: st.edge, opacity: 0.75, transparent: true })));
    attrMesh.userData = { kind: 'class', classId: cls.id };
    g.add(attrMesh);
    interactiveMeshes.push(attrMesh);

    // 3. 底舱：Operations 成员方法区 (pure = 0 亮金；override 亮绿)
    const opY = attrY - attrH * 0.5 - gap - opH * 0.5;
    const opLines = ops.length
      ? ops.map(m => ({
          text: `${m.visibility || '+'} ${m.name}(${m.params || ''})${m.pure ? ' = 0' : ''}`,
          color: m.pure ? '#fde047' : (m.override ? '#6ee7b7' : (m.virtual ? '#7dd3fc' : '#cbd5e1')),
          bold: !!(m.pure || m.override)
        }))
      : [{ text: '(no methods)', color: '#64748b' }];
    const opTex = makeCompartmentTexture(opLines, 640, Math.max(96, opLines.length * 44), accentStr, false);
    const opMesh = new THREE.Mesh(
      new THREE.BoxGeometry(W, opH, D * 0.96),
      [darkMat, darkMat, darkMat, darkMat, new THREE.MeshBasicMaterial({ map: opTex }), darkMat]
    );
    opMesh.position.set(0, opY, 0);
    opMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(opMesh.geometry), new THREE.LineBasicMaterial({ color: st.edge, opacity: 0.85, transparent: true })));
    opMesh.userData = { kind: 'class', classId: cls.id };
    g.add(opMesh);
    interactiveMeshes.push(opMesh);

    const selGeo = new THREE.BoxGeometry(W + 0.34, totalH + 0.34, D + 0.34);
    const selBox = new THREE.LineSegments(
      new THREE.EdgesGeometry(selGeo),
      new THREE.LineBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.96 })
    );
    selBox.visible = false;
    g.add(selBox);

    const selGlow = new THREE.Mesh(
      selGeo,
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.08, depthWrite: false })
    );
    selGlow.visible = false;
    g.add(selGlow);

    function setSelected(on) {
      selBox.visible = !!on;
      selGlow.visible = !!on;
    }

    return {
      id: cls.id,
      group: g,
      style: st,
      bounds: { x: pos[0], y: pos[1], z: pos[2], w: W, h: totalH, d: D },
      anchors: {
        top:    [pos[0], pos[1] + totalH * 0.5 + 0.12, pos[2]],
        bottom: [pos[0], pos[1] - totalH * 0.5 - 0.12, pos[2]],
        left:   [pos[0] - W * 0.5 - 0.12, pos[1], pos[2]],
        right:  [pos[0] + W * 0.5 + 0.12, pos[1], pos[2]]
      },
      interactiveMeshes,
      setSelected
    };
  }

  /**
   * 标准 UML 类关系连线：inheritance / realization / composition / aggregation / dependency
   */
  function curveLabelPoint(a, m, b, t) {
    const c = new THREE.CatmullRomCurve3([a, m, b]);
    return c.getPoint(Math.max(0.15, Math.min(0.85, t)));
  }

  function buildUmlRelation3D(parentGroup, fromNode, toNode, rel) {
    const kind = rel.kind || 'inheritance';
    const isDashed = (kind === 'realization' || kind === 'dependency');
    const colorMap = {
      inheritance: 0x38bdf8,
      realization: 0x22d3ee,
      composition: 0xf59e0b,
      aggregation: 0xa78bfa,
      dependency:  0x94a3b8
    };
    const col = colorMap[kind] || 0x38bdf8;

    let pStart = fromNode.anchors[rel.fromSide || 'top'].slice();
    let pEnd = toNode.anchors[rel.toSide || 'bottom'].slice();
    if (rel.fromOffsetX) pStart[0] += rel.fromOffsetX;
    if (rel.toOffsetX) pEnd[0] += rel.toOffsetX;
    if (rel.fromOffsetY) pStart[1] += rel.fromOffsetY;
    if (rel.toOffsetY) pEnd[1] += rel.toOffsetY;
    const vStart = new THREE.Vector3(pStart[0], pStart[1], pStart[2]);
    const vEnd = new THREE.Vector3(pEnd[0], pEnd[1], pEnd[2]);
    const mid = vStart.clone().add(vEnd).multiplyScalar(0.5);
    if (rel.bowX) mid.x += rel.bowX;
    if (rel.bowY) mid.y += rel.bowY;
    if (rel.bowZ) mid.z += rel.bowZ;
    const labelPoint = curveLabelPoint(vStart, mid, vEnd, rel.labelT ?? 0.5);

    const curve = new THREE.CatmullRomCurve3([vStart, mid, vEnd]);
    const mat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: isDashed ? 0.52 : 0.88 });

    if (isDashed) {
      for (let i = 0; i < 12; i++) {
        const t0 = i / 12, t1 = (i + 0.58) / 12;
        const seg = new THREE.CatmullRomCurve3([curve.getPoint(t0), curve.getPoint(Math.min(1, t1))]);
        parentGroup.add(new THREE.Mesh(new THREE.TubeGeometry(seg, 6, 0.06, 6, false), mat));
      }
    } else {
      parentGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.075, 8, false), mat));
    }

    // Target marker: hollow-style pyramid for inheritance/realization
    const dirToEnd = vEnd.clone().sub(mid).normalize();
    if (kind === 'inheritance' || kind === 'realization') {
      const head = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.62, 4), new THREE.MeshBasicMaterial({ color: col, wireframe: true }));
      head.position.copy(vEnd).sub(dirToEnd.clone().multiplyScalar(0.32));
      head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirToEnd);
      parentGroup.add(head);
    } else if (kind === 'composition' || kind === 'aggregation') {
      const dirFromStart = mid.clone().sub(vStart).normalize();
      const diamond = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.32, 0),
        new THREE.MeshBasicMaterial({ color: col, wireframe: kind === 'aggregation' })
      );
      diamond.position.copy(vStart).add(dirFromStart.clone().multiplyScalar(0.35));
      parentGroup.add(diamond);
    } else {
      const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.48, 8), new THREE.MeshBasicMaterial({ color: col }));
      arrow.position.copy(vEnd).sub(dirToEnd.clone().multiplyScalar(0.24));
      arrow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirToEnd);
      parentGroup.add(arrow);
    }

    return { curve, midPoint: labelPoint, color: col };
  }

  /**
   * 模型直接编译为可编译的 C++ 头文件/源码 (UML Blueprint -> C++)
   */
  function compileUmlBlueprintToCpp(blueprint) {
    const classes = blueprint.classes || [];
    const relations = blueprint.relations || [];
    const outFiles = [];

    classes.forEach(cls => {
      const parents = relations
        .filter(r => r.from === cls.id && (r.kind === 'inheritance' || r.kind === 'realization'))
        .map(r => {
          const base = classes.find(c => c.id === r.to);
          return base ? `public ${base.name}` : null;
        })
        .filter(Boolean);

      const includes = new Set(['#include <memory>', '#include <string>']);
      relations.filter(r => r.from === cls.id).forEach(r => {
        const tgt = classes.find(c => c.id === r.to);
        if (tgt && tgt.name !== cls.name) includes.add(`#include "${tgt.name}.hpp"`);
      });

      const inhClause = parents.length ? ` : ${parents.join(', ')}` : '';
      const isStruct = cls.stereotype === 'struct';
      const lines = [
        `// Auto-generated from 3D UML Class Model: ${cls.name}`,
        `// Stereotype: ${STEREOTYPE_STYLE[cls.stereotype]?.badge || '<<class>>'} | Role: ${cls.role || ''}`,
        `#pragma once`,
        '',
        ...Array.from(includes),
        '',
        `${isStruct ? 'struct' : 'class'} ${cls.name}${inhClause} {`,
        `public:`
      ];

      if (cls.stereotype === 'interface' || cls.stereotype === 'abstract') {
        lines.push(`    virtual ~${cls.name}() = default;`);
      }

      const pubOps = (cls.operations || []).filter(o => o.visibility !== '-');
      const privOps = (cls.operations || []).filter(o => o.visibility === '-');
      pubOps.forEach(op => {
        const prefix = (op.virtual || op.pure) ? 'virtual ' : '';
        const constSuf = op.isConst ? ' const' : '';
        const tail = op.pure ? ' = 0;' : (op.override ? ' override;' : ';');
        lines.push(`    ${prefix}${op.ret || 'void'} ${op.name}(${op.params || ''})${constSuf}${tail}`);
      });

      const pubAttrs = (cls.attributes || []).filter(a => a.visibility === '+');
      pubAttrs.forEach(a => {
        const def = a.defaultVal ? ` = ${a.defaultVal}` : '';
        lines.push(`    ${a.type} ${a.name}${def};`);
      });

      const protAttrs = (cls.attributes || []).filter(a => a.visibility === '#');
      if (protAttrs.length) {
        lines.push('', 'protected:');
        protAttrs.forEach(a => {
          const def = a.defaultVal ? ` = ${a.defaultVal}` : '';
          lines.push(`    ${a.type} ${a.name}${def};`);
        });
      }

      const privAttrs = (cls.attributes || []).filter(a => !a.visibility || a.visibility === '-');
      if (privAttrs.length || privOps.length) {
        lines.push('', 'private:');
        privOps.forEach(op => {
          const constSuf = op.isConst ? ' const' : '';
          lines.push(`    ${op.ret || 'void'} ${op.name}(${op.params || ''})${constSuf};`);
        });
        privAttrs.forEach(a => {
          const def = a.defaultVal ? ` = ${a.defaultVal}` : '';
          lines.push(`    ${a.type} ${a.name}${def};`);
        });
      }

      lines.push('};', '');
      outFiles.push({ path: `include/${cls.name}.hpp`, content: lines.join('\n') });
    });

    return outFiles;
  }

  global.UmlClass3DTemplate = {
    STEREOTYPE_STYLE,
    buildUmlClass3D,
    buildUmlRelation3D,
    compileUmlBlueprintToCpp
  };
})(typeof window !== 'undefined' ? window : globalThis);
