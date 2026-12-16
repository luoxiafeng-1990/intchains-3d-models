// =====================================================================
// TAB 5: DEDICATED IMPORTANT PROJECT STRUCTS 3D RECURSIVE EXPLORER
// Builds every core project struct as a 3D Volumetric Tower + 3D field slice
// bricks. Clicking ANY nested struct / struct* field spawns that member's
// FULL declared field tower to the right with glowing TubeGeometry connectors.
// =====================================================================
(function () {
  const DB = window.PROJECT_STRUCT_DB || {};
  const CATS = window.PROJECT_STRUCT_CATEGORIES || [];
  const bridge = window.UNIFY9200_3D_BRIDGE || {};
  const escHtml = bridge.escHtml || (s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const inspectMeta = bridge.inspectMeta || (() => {});

  const t5Host = document.getElementById('t5-canvas-host');
  const t5Layer = document.getElementById('t5-struct-layer');
  if (!t5Host || !t5Layer) return;

  let t5Booted = false;
  let t5Scene = null, t5Camera = null, t5Renderer = null, t5Controls = null;
  let t5Group = null;
  let t5Towers = [];
  let t5BrickMeshes = [];
  let t5Chain = [];
  let t5ActiveCat = 'all';
  let t5SearchQuery = '';
  const t5Raycaster = new THREE.Raycaster();
  const t5Mouse = new THREE.Vector2();

  function addT5Log(msg) {
    const box = document.getElementById('t5-log');
    if (!box) return;
    const div = document.createElement('div');
    div.className = 'log-line';
    div.textContent = `[${new Date().toTimeString().slice(0, 8)}] ${msg}`;
    box.prepend(div);
  }

  function clearT5Scene() {
    if (bridge.tooltipEl) bridge.tooltipEl.style.display = 'none';
    if (t5Group) {
      while (t5Group.children.length > 0) t5Group.remove(t5Group.children[0]);
    }
    t5Towers = [];
    t5BrickMeshes = [];
    t5Layer.innerHTML = '';
  }

  function frameT5Camera(focusColIdx = -1) {
    if (!t5Camera || !t5Controls || !t5Towers.length) return;
    const n = t5Towers.length;
    if (focusColIdx === -1) {
      const midX = (t5Towers[0].worldX + t5Towers[n - 1].worldX) * 0.5;
      const zAll = n === 1 ? 24.5 : n === 2 ? 32.0 : Math.max(45.5, 11 + n * 10.8);
      t5Camera.position.set(midX, 0.3, zAll);
      t5Controls.target.set(midX, 0.0, 0.0);
      t5Controls.update();
      return;
    }
    const i0 = Math.max(0, Math.min(n - 1, focusColIdx));
    const i1 = Math.min(n - 1, i0 + 1);
    const fx = (t5Towers[i0].worldX + t5Towers[i1].worldX) * 0.5;
    const zDist = n === 1 ? 24.5 : 32.5;
    t5Camera.position.set(fx, 0.3, zDist);
    t5Controls.target.set(fx, 0.0, 0.0);
    t5Controls.update();
  }

  function updateT5Breadcrumb() {
    const bc = document.getElementById('t5-breadcrumb');
    const st = document.getElementById('t5-status-text');
    if (st) st.textContent = `当前 3D 结构体链 (${t5Chain.length}级): ${t5Chain.map(n => n.structId).join(' → ')}`;
    if (!bc) return;
    bc.innerHTML = t5Chain.map((n, i) =>
      `<button class="tl-btn subtle" data-t5focus="${i}" style="padding:1px 6px;font-size:9.8px;border-color:${i === 0 ? '#38bdf8' : '#fbbf24'};color:${i === 0 ? '#bae6fd' : '#fef08a'};">[${i}] ${escHtml(n.structId)} (${(DB[n.structId]?.fields || []).length})</button>`
    ).join(' <span style="color:#64748b;">▸</span> ');
    bc.querySelectorAll('[data-t5focus]').forEach(btn => {
      btn.onclick = () => frameT5Camera(parseInt(btn.dataset.t5focus, 10));
    });
  }

  function toggleOrExpandField(colIdx, fi, cardEl, rowEl) {
    const node = t5Chain[colIdx];
    const def = node && DB[node.structId];
    const f = def && def.fields[fi];
    if (!f) return;

    inspectMeta({
      title: `struct ${node.structId}.${f.name}`,
      pills: [['blue', f.type], [f.sub && DB[f.sub] ? 'amber' : 'green', f.sub && DB[f.sub] ? `嵌套结构体 -> struct ${f.sub}` : '基础/指针成员']],
      structId: f.sub && DB[f.sub] ? f.sub : node.structId,
      desc: `${f.val || ''}\n\n所属结构体说明：${def.role}`,
      kv: {
        '成员声明': `${f.type} ${f.name};`,
        '总成员数': `${def.fields.length} 个`,
        '源码定义': def.loc
      },
      loc: def.loc,
      code: `${f.type} ${f.name}; /* ${f.val || ''} */`,
      triggers: f.sub && DB[f.sub] ? `单击已向右展开 struct ${f.sub} 全部成员！` : '该成员非嵌套结构体'
    }, null);

    if (!f.sub || !DB[f.sub]) return;
    const activeNext = t5Chain[colIdx + 1];
    if (activeNext && activeNext.parentCol === colIdx && activeNext.parentFieldIdx === fi) {
      t5Chain = t5Chain.slice(0, colIdx + 1);
      renderT5StructScene(true, Math.max(0, colIdx));
      return;
    }
    const listBox = cardEl ? cardEl.querySelector('.t4-sc-fields') : null;
    const frac = (listBox && rowEl && listBox.scrollHeight > 0)
      ? Math.max(0.08, Math.min(0.92, (rowEl.offsetTop - listBox.scrollTop + rowEl.offsetHeight * 0.5) / Math.max(1, listBox.clientHeight)))
      : (fi + 0.5) / Math.max(1, def.fields.length);
    t5Chain = t5Chain.slice(0, colIdx + 1);
    t5Chain.push({ structId: f.sub, parentCol: colIdx, parentFieldIdx: fi, parentFieldFrac: frac });
    renderT5StructScene(true, colIdx);
    addT5Log(`展开 ${node.structId}.${f.name} → struct ${f.sub} (全${DB[f.sub].fields.length}成员)`);
  }

  function renderT5StructScene(reframe = true, focusCol = -1) {
    if (!t5Booted) return;
    clearT5Scene();

    const towerW = 7.6, towerH = 11.4, towerD = 0.9;
    const colStep = 9.4;
    const centerShift = ((t5Chain.length - 1) * colStep) * 0.5;

    t5Chain.forEach((node, colIdx) => {
      const def = DB[node.structId];
      if (!def) return;
      const tx = colIdx * colStep - centerShift;
      const tG = new THREE.Group();
      tG.position.set(tx, 0, 0);
      t5Group.add(tG);

      const isRoot = colIdx === 0;
      const borderCol = isRoot ? 0x38bdf8 : 0xfbbf24;
      const bodyGeom = new THREE.BoxGeometry(towerW, towerH, towerD);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x091326,
        emissive: isRoot ? 0x0c4a6e : 0x78350f,
        emissiveIntensity: 0.25,
        roughness: 0.45,
        transparent: true,
        opacity: 0.86
      });
      const box = new THREE.Mesh(bodyGeom, bodyMat);
      box.add(new THREE.LineSegments(new THREE.EdgesGeometry(bodyGeom), new THREE.LineBasicMaterial({ color: borderCol })));
      tG.add(box);

      // Top glowing structural header cap + bottom pedestal
      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(towerW + 0.18, 0.36, towerD + 0.18),
        new THREE.MeshStandardMaterial({ color: borderCol, emissive: borderCol, emissiveIntensity: 0.48 })
      );
      cap.position.set(0, towerH * 0.5 + 0.18, 0);
      tG.add(cap);

      const ped = new THREE.Mesh(
        new THREE.BoxGeometry(towerW + 0.24, 0.24, towerD + 0.24),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
      );
      ped.position.set(0, -towerH * 0.5 - 0.12, 0);
      tG.add(ped);

      // 3D Stacked Volumetric Member Bricks along tower flanks
      const activeNext = t5Chain[colIdx + 1];
      const maxBricks = Math.min(def.fields.length, 36);
      const sliceStep = (towerH * 0.84) / Math.max(1, maxBricks);
      const sliceH = Math.max(0.14, Math.min(0.42, sliceStep * 0.72));
      const fieldBrickMap = [];
      def.fields.forEach((f, fi) => {
        const mappedSlot = Math.floor((fi / Math.max(1, def.fields.length)) * maxBricks);
        if (def.fields.length > maxBricks && fi % Math.ceil(def.fields.length / maxBricks) !== 0 && !f.sub && !f.key) return;
        const yOff = (towerH * 0.42) - (mappedSlot + 0.5) * sliceStep;
        const hasSub = Boolean(f.sub && DB[f.sub]);
        const isExp = Boolean(activeNext && activeNext.parentCol === colIdx && activeNext.parentFieldIdx === fi);
        const isOps = String(f.type).includes('(*)') || String(f.name).includes('ops');
        const col = isExp ? 0xfde047 : (hasSub ? 0xfbbf24 : (isOps ? 0xa78bfa : (f.key ? 0x34d399 : 0x38bdf8)));
        const bw = hasSub ? 0.62 : 0.38;
        const brick = new THREE.Mesh(
          new THREE.BoxGeometry(bw, sliceH, towerD + (hasSub ? 0.32 : 0.14)),
          new THREE.MeshStandardMaterial({
            color: col,
            emissive: col,
            emissiveIntensity: isExp ? 0.9 : (hasSub ? 0.48 : 0.22),
            roughness: 0.3
          })
        );
        brick.position.set(towerW * 0.5 + bw * 0.45, yOff, 0);
        brick.userData = {
          _t5ColIdx: colIdx,
          _t5FieldIdx: fi,
          _t5Meta: {
            title: `${node.structId}.${f.name}`,
            pills: [['blue', f.type], [hasSub ? 'amber' : 'green', hasSub ? `可 3D 展开 struct ${f.sub}` : '成员字段']],
            desc: `${f.val || ''}`,
            loc: def.loc
          }
        };
        tG.add(brick);
        t5BrickMeshes.push(brick);
        fieldBrickMap[fi] = brick;
      });

      // Glowing Tube connecting parent clicked member brick -> child tower
      let inPipe = null;
      if (colIdx > 0 && t5Towers[colIdx - 1]) {
        const prevTw = t5Towers[colIdx - 1];
        const py = prevTw.worldY + (towerH * 0.42) - (node.parentFieldFrac || 0.3) * (towerH * 0.84);
        const fromV = new THREE.Vector3(prevTw.worldX + towerW * 0.5 + 0.45, py, 0.25);
        const toV = new THREE.Vector3(tx - towerW * 0.5, 4.4, 0.25);
        const midV = new THREE.Vector3((fromV.x + toV.x) * 0.5, (fromV.y + toV.y) * 0.5, 1.45);
        inPipe = new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3([fromV, midV, toV]), 22, 0.06, 8, false),
          new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.88 })
        );
        t5Group.add(inPipe);
      }

      // Projected Full-Member Card on tower front
      const card = document.createElement('div');
      card.className = 't4-struct-card t5-struct-card' + (isRoot ? '' : ' is-child');
      card.dataset.colIdx = String(colIdx);
      card.dataset.structId = node.structId;

      const fieldsHtml = def.fields.map((f, fi) => {
        const hasSub = Boolean(f.sub && DB[f.sub]);
        const isExp = Boolean(activeNext && activeNext.parentCol === colIdx && activeNext.parentFieldIdx === fi);
        return `<div class="t4-sf-row${hasSub ? ' has-sub' : ''}${f.key ? ' is-key' : ''}${isExp ? ' is-expanded' : ''}" data-col="${colIdx}" data-fi="${fi}" data-sub="${f.sub || ''}">
          <div class="t4-sf-col1">
            <span class="t4-sf-decl"><span style="color:#64748b;">${fi + 1}.</span> <span class="t4-sf-type">${escHtml(f.type)}</span> <span class="t4-sf-fname">${escHtml(f.name).replace(/\[/g, '<wbr>[')}</span>${hasSub ? ` <span class="t4-sf-arrow" title="展开 struct ${escHtml(f.sub)}">${isExp ? '▾' : '▸'}</span>` : ''}</span>
          </div>
          <div class="t4-sf-val">${escHtml(f.val || '')}</div>
        </div>`;
      }).join('');

      card.innerHTML = `
        <div class="t4-sc-head" title="拖拽标题移动 · 拖拽右下角⤡自由伸缩大小">
          <div class="t4-sc-title-row">
            <span class="t4-sc-name">${escHtml(def.name)}</span>
            <div class="t4-sc-actions">
              <button class="t4-sc-expand-btn" title="放大 / 还原窗口尺寸">⤢</button>
              ${colIdx > 0 ? `<button class="t4-sc-close" data-close-col="${colIdx}" title="收起此分支">✕</button>` : `<span style="font-size:8.8px;color:#38bdf8;white-space:nowrap;">${def.fields.length}成员</span>`}
            </div>
          </div>
          <div class="t4-sc-loc">📁 ${escHtml(String(def.loc || '').replace(/^packages\/unify-9200[O0]\//i, '')).replace(/\//g, '/<wbr>')}</div>
        </div>
        <div class="t4-sc-colhdr"><span>成员</span><span>含义与运行值</span></div>
        <div class="t4-sc-fields">${fieldsHtml}</div>
        <div class="t4-sc-resize-r" title="水平拉伸宽度"></div>
        <div class="t4-sc-resize-b" title="垂直拉伸高度"></div>
        <div class="t4-sc-resize-grip" title="按住拖拽自由缩放宽高"></div>
      `;

      card.querySelectorAll('.t4-sf-row').forEach(rowEl => {
        const fi = parseInt(rowEl.dataset.fi, 10);
        rowEl.addEventListener('pointerenter', () => {
          const b = fieldBrickMap[fi];
          if (b) b.scale.set(1.35, 1.35, 1.35);
        });
        rowEl.addEventListener('pointerleave', () => {
          const b = fieldBrickMap[fi];
          if (b) b.scale.set(1, 1, 1);
        });
        rowEl.addEventListener('click', () => toggleOrExpandField(colIdx, fi, card, rowEl));
      });
      const closeBtn = card.querySelector('.t4-sc-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', ev => {
          ev.stopPropagation();
          t5Chain = t5Chain.slice(0, colIdx);
          renderT5StructScene(true, Math.max(0, colIdx - 1));
        });
      }

      t5Layer.appendChild(card);
      const twRec = {
        colIdx, tG, worldX: tx, worldY: 0, parentFieldFrac: node.parentFieldFrac || 0.3,
        towerW, towerH, towerD, box, inPipe, cardEl: card, structId: node.structId, fieldBrickMap,
        userW: null, userH: null, userDx: 0, userDy: 0, pxPerWorld: 24,
        onMoveRigid(stepDx, stepDy) {
          const ppw = twRec.pxPerWorld || 24;
          twRec.worldX += stepDx / ppw;
          twRec.worldY -= stepDy / ppw;
          tG.position.set(twRec.worldX, twRec.worldY, 0);
          rebuildT5Pipes();
        }
      };
      if (bridge.attachStructCardResize) bridge.attachStructCardResize(card, twRec, () => ({ w: t5Host.clientWidth, h: t5Host.clientHeight }));
      t5Towers.push(twRec);
    });

    if (reframe) frameT5Camera(focusCol);
    updateT5Breadcrumb();
    renderT5SidebarList();
  }

  function renderT5SidebarList() {
    const catBar = document.getElementById('t5-cat-bar');
    const listBox = document.getElementById('t5-struct-list');
    if (!catBar || !listBox) return;

    catBar.innerHTML = CATS.map(c =>
      `<button class="t5-cat-btn${t5ActiveCat === c.id ? ' active' : ''}" data-t5cat="${escHtml(c.id)}">${escHtml(c.label)}</button>`
    ).join('');
    catBar.querySelectorAll('.t5-cat-btn').forEach(b => {
      b.onclick = () => { t5ActiveCat = b.dataset.t5cat; renderT5SidebarList(); };
    });

    const q = (t5SearchQuery || '').trim().toLowerCase();
    const activeRoot = t5Chain[0] ? t5Chain[0].structId : '';
    const items = Object.entries(DB).filter(([id, def]) => {
      if (t5ActiveCat !== 'all' && def.cat !== t5ActiveCat) return false;
      if (!q) return true;
      if (id.toLowerCase().includes(q) || def.name.toLowerCase().includes(q) || def.loc.toLowerCase().includes(q)) return true;
      return def.fields.some(f => f.name.toLowerCase().includes(q) || f.type.toLowerCase().includes(q));
    });

    listBox.innerHTML = items.map(([id, def]) => {
      const subCnt = def.fields.filter(f => f.sub && DB[f.sub]).length;
      return `<button class="t5-pick-btn${activeRoot === id ? ' active' : ''}" data-t5pick="${escHtml(id)}">
        <span>struct ${escHtml(id)}</span>
        <span style="color:#94a3b8;font-size:9px;">${def.fields.length}字段${subCnt ? ` · ${subCnt}▸` : ''}</span>
      </button>`;
    }).join('');

    listBox.querySelectorAll('.t5-pick-btn').forEach(b => {
      b.onclick = () => {
        const sid = b.dataset.t5pick;
        t5Chain = [{ structId: sid, parentCol: -1, parentFieldIdx: -1, parentFieldFrac: 0.5 }];
        renderT5StructScene(true, -1);
        const def = DB[sid];
        if (def) inspectMeta({ title: def.name, pills: [['blue', `全${def.fields.length}成员`]], structId: sid, desc: def.role, kv: { '源码': def.loc }, loc: def.loc, code: '' }, null);
      };
    });
  }

  function rebuildT5Pipes() {
    for (let i = 1; i < t5Towers.length; i++) {
      const tw = t5Towers[i];
      const prevTw = t5Towers[i - 1];
      if (!tw || !prevTw) continue;
      if (tw.inPipe && t5Group) {
        t5Group.remove(tw.inPipe);
        if (tw.inPipe.geometry) tw.inPipe.geometry.dispose();
      }
      const py = prevTw.worldY + (prevTw.towerH * 0.42) - (tw.parentFieldFrac || 0.3) * (prevTw.towerH * 0.84);
      const fromV = new THREE.Vector3(prevTw.worldX + prevTw.towerW * 0.5 + 0.45, py, 0.25);
      const toV = new THREE.Vector3(tw.worldX - tw.towerW * 0.5, tw.worldY + 4.4, 0.25);
      const midV = new THREE.Vector3((fromV.x + toV.x) * 0.5, (fromV.y + toV.y) * 0.5, 1.45);
      const pipe = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3([fromV, midV, toV]), 22, 0.06, 8, false),
        new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.88 })
      );
      t5Group.add(pipe);
      tw.inPipe = pipe;
    }
  }

  function projectT5Cards() {
    if (!t5Booted || !t5Towers.length) return;
    const w5 = t5Host.clientWidth, h5 = t5Host.clientHeight;
    if (w5 <= 0 || h5 <= 0) return;
    const pLT = new THREE.Vector3(), pRB = new THREE.Vector3(), pC = new THREE.Vector3();
    t5Towers.forEach(tw => {
      const zf = tw.towerD * 0.5 + 0.05;
      pLT.set(tw.worldX - tw.towerW * 0.5, tw.worldY + tw.towerH * 0.5, zf).project(t5Camera);
      pRB.set(tw.worldX + tw.towerW * 0.5, tw.worldY - tw.towerH * 0.5, zf).project(t5Camera);
      pC.set(tw.worldX, tw.worldY, zf).project(t5Camera);
      const cx = (pC.x * 0.5 + 0.5) * w5;
      const cy = (-pC.y * 0.5 + 0.5) * h5;
      const projW = Math.abs((pRB.x - pLT.x) * 0.5 * w5);
      const projH = Math.abs((pLT.y - pRB.y) * 0.5 * h5);
      tw.pxPerWorld = projW / Math.max(0.1, tw.towerW);
      const cw = tw.userW ? Math.round(tw.userW) : Math.max(t5Towers.length >= 4 ? 175 : 225, Math.min(350, Math.round(projW)));
      const ch = tw.userH ? Math.round(tw.userH) : Math.max(320, Math.min(540, Math.round(projH)));
      const fx = cx + (tw.userDx || 0);
      const fy = cy + (tw.userDy || 0);
      const off = pC.z > 1 || pC.z < -1 || (fx + cw * 0.5 < -40 || fx - cw * 0.5 > w5 + 40);
      tw.cardEl.style.display = off ? 'none' : 'flex';
      if (!off) {
        tw.cardEl.style.left = Math.round(fx) + 'px';
        tw.cardEl.style.top = Math.round(fy) + 'px';
        tw.cardEl.style.width = cw + 'px';
        tw.cardEl.style.height = ch + 'px';
      }
    });
  }

  function setT5ChainIds(ids) {
    if (!t5Booted) initTab5IfNeeded();
    t5Chain = (ids || ['gckGALDEVICE']).filter(sid => DB[sid]).map((sid, i, arr) => {
      if (i === 0) return { structId: sid, parentCol: -1, parentFieldIdx: -1, parentFieldFrac: 0.5 };
      const prev = DB[arr[i - 1]];
      const fi = prev ? Math.max(0, prev.fields.findIndex(f => f.sub === sid)) : 0;
      const frac = prev ? (fi + 0.5) / Math.max(1, prev.fields.length) : 0.35;
      return { structId: sid, parentCol: i - 1, parentFieldIdx: fi, parentFieldFrac: frac };
    });
    renderT5StructScene(true, -1);
  }

  function initTab5IfNeeded() {
    if (t5Booted) return;
    t5Booted = true;
    t5Scene = new THREE.Scene();
    t5Scene.background = new THREE.Color(0x050a14);
    t5Scene.fog = new THREE.FogExp2(0x050a14, 0.0014);

    const w = Math.max(1, t5Host.clientWidth), h = Math.max(1, t5Host.clientHeight);
    t5Camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 240);
    t5Camera.position.set(0, 0.3, 45.5);

    t5Renderer = new THREE.WebGLRenderer({ antialias: true });
    t5Renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    t5Renderer.setSize(w, h);
    t5Host.appendChild(t5Renderer.domElement);

    t5Controls = new THREE.OrbitControls(t5Camera, t5Renderer.domElement);
    t5Controls.enableDamping = true;
    t5Controls.dampingFactor = 0.06;

    // Forward non-scrolling wheel events on HTML Struct2ColCard3D to Three.js OrbitControls
    t5Layer.addEventListener('wheel', ev => {
      const box = ev.target.closest('.t4-sc-fields');
      if (box && box.scrollHeight > box.clientHeight + 2) {
        const atTop = box.scrollTop <= 0 && ev.deltaY < 0;
        const atBot = box.scrollTop + box.clientHeight >= box.scrollHeight - 1 && ev.deltaY > 0;
        if (!atTop && !atBot) return;
      }
      if (t5Renderer && t5Renderer.domElement) {
        ev.preventDefault();
        t5Renderer.domElement.dispatchEvent(new WheelEvent('wheel', ev));
      }
    }, { passive: false });

    t5Scene.add(new THREE.AmbientLight(0xf1f5f9, 1.15));
    const dl = new THREE.DirectionalLight(0xffffff, 1.25);
    dl.position.set(14, 24, 22);
    t5Scene.add(dl);
    t5Scene.add(new THREE.GridHelper(72, 36, 0x1e3a5f, 0x0f172a));

    t5Group = new THREE.Group();
    t5Scene.add(t5Group);

    // WebGL brick raycasting (hover + click directly on 3D bricks)
    t5Host.addEventListener('pointermove', e => {
      if (!t5Booted || !t5BrickMeshes.length) return;
      const r = t5Host.getBoundingClientRect();
      t5Mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      t5Mouse.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      t5Raycaster.setFromCamera(t5Mouse, t5Camera);
      const hits = t5Raycaster.intersectObjects(t5BrickMeshes, false);
      const tt = bridge.tooltipEl;
      if (hits.length > 0 && hits[0].object.userData._t5Meta) {
        const m = hits[0].object.userData._t5Meta;
        if (tt) {
          tt.innerHTML = `<div class="tt-hint">🧱 Tab 5 3D 结构体字段块</div><div class="tt-title">${escHtml(m.title)}</div><div class="tt-desc">${escHtml(m.desc)}</div><div class="tt-loc">📁 ${escHtml(m.loc)}</div>`;
          tt.style.display = 'block';
          tt.style.left = Math.min(e.clientX + 14, window.innerWidth - 320) + 'px';
          tt.style.top = Math.min(e.clientY + 12, window.innerHeight - 160) + 'px';
        }
      } else if (tt) {
        tt.style.display = 'none';
      }
    });
    t5Host.addEventListener('click', e => {
      if (!t5Booted || !t5BrickMeshes.length) return;
      const r = t5Host.getBoundingClientRect();
      t5Mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      t5Mouse.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      t5Raycaster.setFromCamera(t5Mouse, t5Camera);
      const hits = t5Raycaster.intersectObjects(t5BrickMeshes, false);
      if (hits.length > 0) {
        const u = hits[0].object.userData;
        const tw = t5Towers[u._t5ColIdx];
        toggleOrExpandField(u._t5ColIdx, u._t5FieldIdx, tw ? tw.cardEl : null, null);
      }
    });

    const searchEl = document.getElementById('t5-struct-search');
    if (searchEl) searchEl.addEventListener('input', () => { t5SearchQuery = searchEl.value; renderT5SidebarList(); });
    document.querySelectorAll('[data-t5chain]').forEach(b => {
      b.onclick = () => setT5ChainIds(b.dataset.t5chain.split(','));
    });
    const btnOv = document.getElementById('btn-t5-overview');
    if (btnOv) btnOv.onclick = () => frameT5Camera(-1);
    const btnRes = document.getElementById('btn-t5-reset-cam');
    if (btnRes) btnRes.onclick = () => frameT5Camera(-1);
    const btnTrim = document.getElementById('btn-t5-trim-root');
    if (btnTrim) btnTrim.onclick = () => {
      if (t5Chain.length) { t5Chain = [t5Chain[0]]; renderT5StructScene(true, -1); }
    };

    setT5ChainIds(window.T5_DEFAULT_CHAIN || (DB.gckGALDEVICE ? ['gckGALDEVICE', 'gcsDEVICE', 'gckKERNEL'] : Object.keys(DB).slice(0, 3)));
  }

  window._initTab5IfNeeded = initTab5IfNeeded;
  window._t5OpenStructChain = setT5ChainIds;
  window._t5SyncSize = () => {
    if (!t5Booted || !t5Renderer) return;
    const w = Math.max(1, t5Host.clientWidth), h = Math.max(1, t5Host.clientHeight);
    t5Camera.aspect = w / h;
    t5Camera.updateProjectionMatrix();
    t5Renderer.setSize(w, h);
  };
  window._t5TickFrame = () => {
    if (!t5Booted || !t5Renderer) return;
    t5Controls.update();
    projectT5Cards();
    t5Renderer.render(t5Scene, t5Camera);
  };
  window._t5AuditStructs = () => {
    if (!t5Booted) return null;
    const vp = t5Host.getBoundingClientRect();
    const cards = Array.from(t5Layer.querySelectorAll('.t5-struct-card')).filter(c => c.style.display !== 'none').map(c => {
      const r = c.getBoundingClientRect();
      return {
        colIdx: parseInt(c.dataset.colIdx, 10),
        structId: c.dataset.structId,
        fieldCount: c.querySelectorAll('.t4-sf-row').length,
        left: r.left, right: r.right, top: r.top, bottom: r.bottom,
        inVp: r.left >= vp.left && r.right <= vp.right && r.top >= vp.top + 80 && r.bottom <= vp.bottom - 2
      };
    });
    const cardOverlaps = [];
    for (let i = 0; i < cards.length; i++) {
      for (let j = i + 1; j < cards.length; j++) {
        const a = cards[i], b = cards[j];
        if (a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1) {
          cardOverlaps.push([a.structId, b.structId]);
        }
      }
    }
    return {
      booted: t5Booted,
      totalCatalogStructs: Object.keys(DB).length,
      chain: t5Chain.map(n => n.structId),
      visibleCards: cards,
      cardOverlaps,
      bricks: t5BrickMeshes.length,
      tubes: t5Group ? t5Group.children.filter(c => c.geometry && c.geometry.type === 'TubeGeometry').length : 0
    };
  };
})();
