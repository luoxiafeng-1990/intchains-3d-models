// =====================================================================
// libenc24_v35_core.js
// Shared v35 Bridge, Double-Click Tooltip Pinning, Struct Card Resize,
// Cdev4StationModal3D (hx280enc.ko), Live webkitdirectory Sync,
// 7-Tab Dispatcher, and ENC3D Adapter for Tabs 3 (H.264) & 4 (JPEG/PP).
// =====================================================================
(function () {
  "use strict";

  const STORAGE_KEY = "libenc24_v35_state_v1";
  const MANIFEST_KEY = "libenc24_v35_manifest_v1";

  let LIB_MANIFEST = JSON.parse(JSON.stringify(window.LIBENC24_SOURCE_MANIFEST || {
    generatedAt: "builtin",
    sourceRoot: "/home/ubuntu/intchains/test/packages/libenc24",
    lines: {},
    drivers: {},
    snippets: {},
    build: { hw: { core0: { mmio: "0xc9000000", irq: 135 }, core1: { mmio: "0xc9100000", irq: 137 } } }
  }));
  try {
    const cachedM = localStorage.getItem(MANIFEST_KEY);
    if (cachedM) {
      const parsedM = JSON.parse(cachedM);
      if (parsedM && parsedM.browserSynced && parsedM.snippets) LIB_MANIFEST = parsedM;
    }
  } catch (e) {}
  window.LIBENC24_MANIFEST = LIB_MANIFEST;

  let savedState = { positions: {}, textEdits: {}, ui: { leftCollapsed: false, rightCollapsed: false } };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        savedState.positions = parsed.positions || {};
        savedState.textEdits = parsed.textEdits || {};
        savedState.ui = Object.assign({ leftCollapsed: false, rightCollapsed: false }, parsed.ui || {});
      }
    }
  } catch (e) {}
  window.LIBENC24_SAVED_STATE = savedState;
  function persistState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState)); } catch (e) {}
  }
  window.libencPersistState = persistState;

  // Helpers
  function escHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function isObjVisible(obj) {
    let cur = obj;
    while (cur) {
      if (cur.visible === false) return false;
      cur = cur.parent;
    }
    return true;
  }

  // Global Tooltip + Double-Click Pinning
  const tooltipEl = document.getElementById("tooltip");
  window._ttPin = { pinned: false, pinKey: null };
  window._setTooltipPinned = (pinned, key) => {
    window._ttPin.pinned = !!pinned;
    window._ttPin.pinKey = pinned ? (key || "pinned") : null;
    if (tooltipEl) {
      tooltipEl.classList.toggle("pinned", !!pinned);
      const bar = tooltipEl.querySelector(".tt-pin-bar");
      if (bar) {
        bar.innerHTML = pinned
          ? '<span>📌 已固定（再次双击当前项或本卡片取消）</span><button type="button" class="tt-unpin-btn" title="取消固定并关闭">✕</button>'
          : '<span>💡 悬停浏览 · <b>双击</b> 固定此卡片不消失</span>';
        const btn = bar.querySelector(".tt-unpin-btn");
        if (btn) btn.onclick = (ev) => { ev.stopPropagation(); window._unpinTooltip(); };
      }
      if (!pinned) tooltipEl.style.display = "none";
    }
  };
  window._unpinTooltip = () => window._setTooltipPinned(false, null);
  window._togglePinTooltip = (pinKey, renderNowFn) => {
    if (window._ttPin.pinned) {
      window._unpinTooltip();
    } else {
      if (typeof renderNowFn === "function") renderNowFn();
      window._setTooltipPinned(true, pinKey || "pinned");
    }
  };
  if (tooltipEl) {
    tooltipEl.addEventListener("dblclick", (ev) => {
      ev.stopPropagation();
      if (window._ttPin.pinned) window._unpinTooltip();
    });
  }

  function positionTooltipRect(e) {
    if (!tooltipEl) return;
    const rect = tooltipEl.getBoundingClientRect();
    const tw = Math.min(480, Math.max(250, rect.width || 380));
    const th = Math.min(window.innerHeight - 24, rect.height || 240);
    const left = Math.max(8, Math.min(e.clientX + 16, window.innerWidth - tw - 12));
    const top = Math.max(8, Math.min(e.clientY + 14, window.innerHeight - th - 12));
    tooltipEl.style.left = Math.round(left) + "px";
    tooltipEl.style.top = Math.round(top) + "px";
  }

  function showRichTooltip(meta, e, hint, force) {
    if (!tooltipEl || !meta) return;
    if (window._ttPin.pinned && !force) return;
    const pillsHtml = (meta.pills || []).map(([cls, txt]) =>
      `<span class="pill ${escHtml(cls)}" style="margin-bottom:3px;">${escHtml(txt)}</span>`
    ).join("");
    const kvEntries = Object.entries(meta.kv || {}).slice(0, 6);
    const kvHtml = kvEntries.length
      ? `<div class="tt-kv">${kvEntries.map(([k, v]) => `<div class="tt-kv-row"><span class="tt-k">${escHtml(k)}</span><span class="tt-v">${escHtml(String(v))}</span></div>`).join("")}</div>`
      : "";
    const locHtml = meta.loc ? `<div class="tt-loc">📁 ${escHtml(meta.loc)}</div>` : "";
    const pinBar = `<div class="tt-pin-bar">${window._ttPin.pinned
      ? '<span>📌 已固定（再次双击当前项或本卡片取消）</span><button type="button" class="tt-unpin-btn" title="取消固定并关闭">✕</button>'
      : '<span>💡 悬停浏览 · <b>双击</b> 固定此卡片不消失</span>'}</div>`;
    tooltipEl.innerHTML =
      pinBar +
      `<div class="tt-hint">${escHtml(hint || "✨ 悬停看完整释义 · 单击锁定右侧详情")}</div>` +
      `<div class="tt-title">${escHtml(meta.title || "")}</div>` +
      (pillsHtml ? `<div>${pillsHtml}</div>` : "") +
      (meta.desc ? `<div class="tt-desc">${escHtml(meta.desc)}</div>` : "") +
      kvHtml + locHtml;
    const ub = tooltipEl.querySelector(".tt-unpin-btn");
    if (ub) ub.onclick = (ev) => { ev.stopPropagation(); window._unpinTooltip(); };
    tooltipEl.style.display = "block";
    positionTooltipRect(e);
  }
  function hideRichTooltip(force) {
    if (!tooltipEl) return;
    if (window._ttPin.pinned && !force) return;
    tooltipEl.style.display = "none";
  }
  window._libencTooltip = { showRichTooltip, hideRichTooltip, positionTooltipRect };

  // Right Inspector shared across all 7 tabs
  function inspectMeta(meta, _labelEl) {
    if (!meta) return;
    const h = document.getElementById("inspect-header");
    const p = document.getElementById("inspect-pills");
    const d = document.getElementById("inspect-desc");
    const k = document.getElementById("inspect-kv");
    const l = document.getElementById("inspect-loc");
    const c = document.getElementById("inspect-code");
    const t = document.getElementById("inspect-triggers");
    const ec = document.getElementById("editor-card");
    const mb = document.getElementById("btn-open-cdev-modal");
    const sb = document.getElementById("btn-t4-inspect-struct");
    if (h) h.textContent = meta.title || "";
    if (p) p.innerHTML = (meta.pills || []).map(([cls, txt]) => `<span class="pill ${escHtml(cls)}">${escHtml(txt)}</span>`).join("");
    if (d) d.textContent = meta.desc || "";
    if (k) k.innerHTML = Object.entries(meta.kv || {}).map(([kk, vv]) =>
      `<div class="kv-row"><span class="kv-k">${escHtml(kk)}</span><span class="kv-v">${escHtml(String(vv))}</span></div>`
    ).join("");
    if (l) l.textContent = meta.loc || "";
    if (c) c.textContent = meta.code || "// (本节点暂无附加源码块)";
    if (t) t.textContent = meta.triggers || "";
    if (ec) ec.style.display = meta.editable ? "block" : "none";
    if (mb) {
      if (meta.isCdev || meta.modalKey === "hx280_drv") {
        mb.style.display = "block";
        mb.onclick = () => openCdevModal("hx280_drv");
      } else {
        mb.style.display = "none";
      }
    }
    if (sb) {
      const DB = window.PROJECT_STRUCT_DB || {};
      if (meta.structId && DB[meta.structId]) {
        sb.style.display = "block";
        sb.textContent = `🧱 去 Tab 5 展开 struct ${meta.structId} 全部成员 →`;
        sb.onclick = () => {
          switchSceneTab(5);
          if (window._t5OpenStructChain) window._t5OpenStructChain([meta.structId]);
        };
      } else {
        sb.style.display = "none";
      }
    }
  }

  // Draggable + Corner-Resizable Struct Cards (Model M10/Tab5/Tab7)
  function attachStructCardResize(cardEl, tw, getVp) {
    const bindDrag = (el, mode) => {
      if (!el) return;
      el.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button")) return;
        e.stopPropagation();
        e.preventDefault();
        el.setPointerCapture(e.pointerId);
        const startX = e.clientX, startY = e.clientY;
        const startW = cardEl.offsetWidth || 300;
        const startH = cardEl.offsetHeight || 420;
        const startDx = tw.userDx || 0;
        const startDy = tw.userDy || 0;
        const startWorld = { x: tw.worldX || 0, y: tw.worldY || 0 };
        const onMove = (ev) => {
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          const zK = (tw && tw.lastZoomK) || 1;
          const ldx = dx / zK;
          const ldy = dy / zK;
          const vp = getVp();
          if (mode === "move") {
            if (typeof tw.onDragWorld === "function") {
              tw.onDragWorld(dx, dy, startWorld);
            } else {
              tw.userDx = startDx + dx;
              tw.userDy = startDy + dy;
              cardEl.classList.add("is-resized");
            }
            return;
          }
          if (mode === "r" || mode === "rb") {
            const nw = Math.max(210, Math.min(vp.w - 16, startW + ldx));
            tw.userW = nw;
            tw.userDx = startDx + (nw - startW) * 0.5 * zK;
          }
          if (mode === "b" || mode === "rb") {
            const nh = Math.max(220, Math.min(vp.h - 132, startH + ldy));
            tw.userH = nh;
            tw.userDy = startDy + (nh - startH) * 0.5 * zK;
          }
          cardEl.classList.add("is-resized");
        };
        const onUp = () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerup", onUp);
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerup", onUp);
      });
    };
    bindDrag(cardEl.querySelector(".t4-sc-resize-grip"), "rb");
    bindDrag(cardEl.querySelector(".t4-sc-resize-r"), "r");
    bindDrag(cardEl.querySelector(".t4-sc-resize-b"), "b");
    bindDrag(cardEl.querySelector(".t4-sc-head"), "move");
    const expBtn = cardEl.querySelector(".t4-sc-expand-btn");
    if (expBtn) {
      expBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (tw.userW || tw.userH || tw.userDx || tw.userDy) {
          tw.userW = null; tw.userH = null; tw.userDx = 0; tw.userDy = 0;
          cardEl.classList.remove("is-resized");
          expBtn.textContent = "⤢";
        } else {
          const vp = getVp();
          tw.userW = Math.min(580, vp.w - 28);
          tw.userH = Math.min(640, vp.h - 142);
          tw.userDx = 0; tw.userDy = 0;
          cardEl.classList.add("is-resized");
          expBtn.textContent = "↺";
        }
      });
    }
  }

  // Export Bridge BEFORE tab5/6/7 load
  let activeTab = 1;
  window.DMA_HEAP_3D_BRIDGE = {
    inspectMeta,
    escHtml,
    isObjVisible,
    tooltipEl,
    switchSceneTab,
    attachStructCardResize,
    ttPin: window._ttPin,
    togglePinTooltip: window._togglePinTooltip,
    unpinTooltip: window._unpinTooltip
  };

  // =====================================================================
  // COLLAPSIBLE SIDEBARS + LIVE SOURCE SYNC
  // =====================================================================
  const appEl = document.getElementById("app");
  const btnToggleLeft = document.getElementById("btn-toggle-left");
  const btnToggleRight = document.getElementById("btn-toggle-right");
  function syncAllActiveSizes() {
    if (activeTab === 1 && window._t1SyncSize) window._t1SyncSize();
    if (activeTab === 2 && window._t2SyncSize) window._t2SyncSize();
    if ((activeTab === 3 || activeTab === 4) && window._enc34SyncSize) window._enc34SyncSize();
    if (activeTab === 5 && window._t5SyncSize) window._t5SyncSize();
    if (activeTab === 6 && window._t6SyncSize) window._t6SyncSize();
    if (activeTab === 7 && window._t7SyncSize) window._t7SyncSize();
  }
  function applyUiCollapseState() {
    if (!appEl) return;
    appEl.classList.toggle("left-collapsed", !!savedState.ui.leftCollapsed);
    appEl.classList.toggle("right-collapsed", !!savedState.ui.rightCollapsed);
    if (btnToggleLeft) btnToggleLeft.textContent = savedState.ui.leftCollapsed ? "▶" : "◀";
    if (btnToggleRight) btnToggleRight.textContent = savedState.ui.rightCollapsed ? "◀" : "▶";
    setTimeout(syncAllActiveSizes, 30);
  }
  if (btnToggleLeft) btnToggleLeft.onclick = () => {
    savedState.ui.leftCollapsed = !savedState.ui.leftCollapsed;
    persistState();
    applyUiCollapseState();
  };
  if (btnToggleRight) btnToggleRight.onclick = () => {
    savedState.ui.rightCollapsed = !savedState.ui.rightCollapsed;
    persistState();
    applyUiCollapseState();
  };
  applyUiCollapseState();

  const btnSync = document.getElementById("btn-sync-sources");
  const dirInput = document.getElementById("dir-sync-input");
  if (btnSync && dirInput) {
    btnSync.onclick = () => dirInput.click();
    dirInput.addEventListener("change", async (ev) => {
      const files = Array.from(ev.target.files || []);
      let matched = 0;
      const textMap = {};
      for (const f of files) {
        const rp = f.webkitRelativePath || f.name;
        if (/hx280enc\.c$|ewl_x280_common\.c$|ewl_x280_irq\.c$|taco-common\.c$|taco_venc_api\.c$|taco_jenc_interface\.c$/.test(rp)) {
          textMap[rp] = await f.text();
          matched++;
        }
      }
      if (matched > 0) {
        LIB_MANIFEST.generatedAt = new Date().toLocaleTimeString() + ` (浏览器已同步 ${matched} 文件)`;
        LIB_MANIFEST.browserSynced = true;
        try { localStorage.setItem(MANIFEST_KEY, JSON.stringify(LIB_MANIFEST)); } catch (e) {}
        const lbl = document.getElementById("sync-status-lbl");
        if (lbl) lbl.textContent = `已同步: ${LIB_MANIFEST.generatedAt}`;
      }
      dirInput.value = "";
    });
  }

  // =====================================================================
  // Cdev4StationModal3D (Model 10: hx280enc.ko 4-Station Modal)
  // =====================================================================
  const modalEl = document.getElementById("cdev-modal");
  const modalHost = document.getElementById("cdev-modal-canvas");
  const modalLabelsBox = document.getElementById("cdev-modal-labels");
  let cdevModalOpen = false;
  let modalBooted = false;
  let modalScene, modalCamera, modalRenderer, modalControls;
  let modalActors = null;
  let modalLabels = [];
  let modalStep = 0;
  let modalAutoTimer = null;

  function initModalThreeIfNeeded() {
    if (modalBooted || !modalHost) return;
    modalBooted = true;
    modalScene = new THREE.Scene();
    modalScene.background = new THREE.Color(0x040914);
    const mw = Math.max(1, modalHost.clientWidth), mh = Math.max(1, modalHost.clientHeight);
    modalCamera = new THREE.PerspectiveCamera(42, mw / mh, 0.1, 100);
    modalCamera.position.set(0.1, 4.2, 18.8);
    modalRenderer = new THREE.WebGLRenderer({ antialias: true });
    modalRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    modalRenderer.setSize(mw, mh);
    modalHost.appendChild(modalRenderer.domElement);
    modalControls = new THREE.OrbitControls(modalCamera, modalRenderer.domElement);
    modalControls.enableDamping = true;
    modalControls.target.set(0.1, 0.8, 0.0);

    modalScene.add(new THREE.AmbientLight(0xf1f5f9, 1.15));
    const dl = new THREE.DirectionalLight(0xffffff, 1.2);
    dl.position.set(8, 16, 12);
    modalScene.add(dl);
    modalScene.add(new THREE.GridHelper(22, 22, 0x1e3a5f, 0x0f172a));

    const devtCube = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 1.3, 1.3),
      new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.45 })
    );
    devtCube.position.set(-4.8, 0.85, 0);

    const cdevCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.70, 0.70, 1.45, 24),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35 })
    );
    cdevCyl.position.set(-1.7, 0.75, 0);

    const fopsPlate = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 0.30, 1.05),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.45 })
    );
    fopsPlate.position.set(-1.7, 2.35, 0);

    const rackSlot = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 1.65, 1.45),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, transparent: true, opacity: 0.42 })
    );
    rackSlot.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.45, 1.65, 1.45)), new THREE.LineBasicMaterial({ color: 0xf59e0b })));
    rackSlot.position.set(1.8, 0.85, 0);

    const probePlug = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.90, 0.92),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.45 })
    );
    probePlug.position.set(0.15, 0.85, 0);

    const miniTree = new THREE.Group();
    miniTree.position.set(4.9, 0, 0);
    const tStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.24, 2.3, 12),
      new THREE.MeshStandardMaterial({ color: 0x7c583a, roughness: 0.85 })
    );
    tStem.position.y = 1.15;
    const leaf0 = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 16), new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.48 }));
    leaf0.position.set(-0.62, 1.75, 0);
    const leaf1 = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 16), new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.48 }));
    leaf1.position.set(0.62, 2.25, 0);
    miniTree.add(tStem, leaf0, leaf1);

    const mkPipe = (x1, x2, col) => {
      const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(x1, 0.85, 0), new THREE.Vector3((x1 + x2) * 0.5, 1.4, 0.35), new THREE.Vector3(x2, 0.85, 0)]);
      return new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.055, 8, false), new THREE.MeshBasicMaterial({ color: col }));
    };
    const pipe12 = mkPipe(-4.0, -2.5, 0x38bdf8);
    const pipe23 = mkPipe(-0.9, 1.0, 0xfbbf24);
    const pipe34 = mkPipe(2.6, 4.1, 0x34d399);

    modalScene.add(devtCube, cdevCyl, fopsPlate, rackSlot, probePlug, miniTree, pipe12, pipe23, pipe34);
    modalActors = { devtCube, cdevCyl, fopsPlate, rackSlot, probePlug, miniTree, pipe12, pipe23, pipe34 };

    const defs = [
      { target: devtCube, yOff: 1.05, txt: "1. alloc_chrdev_region(0,2) dev_t" },
      { target: fopsPlate, yOff: 0.45, txt: "2. cdev_init(&hx280enc_fops)" },
      { target: rackSlot, yOff: 1.15, txt: "3. cdev_add → cdev_map[M%255]" },
      { target: miniTree, yOff: 2.75, txt: "4. device_create → /dev/hx2800..1" }
    ];
    modalLabels = defs.map((d) => {
      const el = document.createElement("div");
      el.className = "modal-label";
      el.textContent = d.txt;
      modalLabelsBox.appendChild(el);
      return { target: d.target, yOff: d.yOff, el };
    });
  }

  function applyModalStep(stepIdx) {
    modalStep = Math.max(0, Math.min(3, stepIdx));
    const drv = (LIB_MANIFEST.drivers && LIB_MANIFEST.drivers.hx280_drv) || {};
    const step = (drv.steps && drv.steps[modalStep]) || {};
    const apiEl = document.getElementById("modal-step-api");
    const locEl = document.getElementById("modal-step-loc");
    const sumEl = document.getElementById("modal-step-summary");
    const codeEl = document.getElementById("modal-step-code");
    const capEl = document.getElementById("modal-step-caption");
    const fpPills = document.getElementById("modal-fops-pills");
    const fpCode = document.getElementById("modal-fops-code");
    if (apiEl) apiEl.textContent = step.api || step.title || "";
    if (locEl) locEl.textContent = step.loc || "";
    if (sumEl) sumEl.textContent = step.summary || "";
    if (codeEl) codeEl.textContent = step.code || "";
    if (capEl) capEl.textContent = `站 ${modalStep + 1}/4: ${step.title || ""}`;
    if (fpPills && drv.fops && drv.fops.fields) {
      fpPills.innerHTML = drv.fops.fields.map((f) => `<span class="pill blue">${escHtml(f)}</span>`).join("");
    }
    if (fpCode && drv.fops) fpCode.textContent = drv.fops.snippet || "";
    document.querySelectorAll(".modal-step-btn").forEach((b) => {
      b.classList.toggle("active", parseInt(b.dataset.mstep, 10) === modalStep);
    });
    modalLabels.forEach((ml, i) => {
      if (ml.el) ml.el.classList.toggle("lit", i === modalStep);
    });
  }

  function openCdevModal() {
    if (!modalEl) return;
    initModalThreeIfNeeded();
    modalEl.classList.add("open");
    cdevModalOpen = true;
    setTimeout(() => {
      if (modalCamera && modalRenderer && modalHost) {
        const mw = Math.max(1, modalHost.clientWidth), mh = Math.max(1, modalHost.clientHeight);
        modalCamera.aspect = mw / mh;
        modalCamera.updateProjectionMatrix();
        modalRenderer.setSize(mw, mh);
      }
    }, 30);
    applyModalStep(0);
    if (modalAutoTimer) clearInterval(modalAutoTimer);
    modalAutoTimer = setInterval(() => {
      if (!cdevModalOpen) { clearInterval(modalAutoTimer); modalAutoTimer = null; return; }
      if (modalStep < 3) applyModalStep(modalStep + 1);
      else { clearInterval(modalAutoTimer); modalAutoTimer = null; }
    }, 2000);
  }
  function closeCdevModal() {
    cdevModalOpen = false;
    if (modalEl) modalEl.classList.remove("open");
    if (modalAutoTimer) { clearInterval(modalAutoTimer); modalAutoTimer = null; }
  }
  window.libencOpenCdevModal = openCdevModal;
  const bMClose = document.getElementById("btn-modal-close");
  if (bMClose) bMClose.onclick = closeCdevModal;
  const bMPlay = document.getElementById("btn-modal-play");
  if (bMPlay) bMPlay.onclick = openCdevModal;
  const bMPrev = document.getElementById("btn-modal-prev");
  if (bMPrev) bMPrev.onclick = () => { if (modalAutoTimer) clearInterval(modalAutoTimer); applyModalStep(modalStep - 1); };
  const bMNext = document.getElementById("btn-modal-next");
  if (bMNext) bMNext.onclick = () => { if (modalAutoTimer) clearInterval(modalAutoTimer); applyModalStep(modalStep + 1); };
  document.querySelectorAll(".modal-step-btn").forEach((b) => {
    b.onclick = () => { if (modalAutoTimer) clearInterval(modalAutoTimer); applyModalStep(parseInt(b.dataset.mstep, 10)); };
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && cdevModalOpen) closeCdevModal();
  });

  // =====================================================================
  // ENC3D ADAPTER FOR LEGACY TABS 3 (H.264) & 4 (JPEG/PREPROCESS)
  // =====================================================================
  const encScene = new THREE.Scene();
  encScene.background = new THREE.Color(0x050a14);
  encScene.fog = new THREE.FogExp2(0x050a14, 0.0014);
  const encCam = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 240);
  encCam.position.set(0, 12.2, 26.8);
  const encRenderer = new THREE.WebGLRenderer({ antialias: true });
  encRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const encControls = new THREE.OrbitControls(encCam, encRenderer.domElement);
  encControls.enableDamping = true;
  encControls.dampingFactor = 0.07;
  let encUserCameraDirty = false;
  encControls.addEventListener("start", () => { encUserCameraDirty = true; });
  encRenderer.domElement.addEventListener("wheel", () => { encUserCameraDirty = true; }, { passive: true });
  ["t3-label-layer", "t4-label-layer"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("wheel", (ev) => {
      ev.preventDefault();
      encRenderer.domElement.dispatchEvent(new WheelEvent("wheel", {
        deltaX: ev.deltaX, deltaY: ev.deltaY, deltaZ: ev.deltaZ, deltaMode: ev.deltaMode,
        clientX: ev.clientX, clientY: ev.clientY, ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey, bubbles: false, cancelable: true
      }));
    }, { passive: false });
  });

  encScene.add(new THREE.AmbientLight(0xf1f5f9, 1.15));
  const encDL = new THREE.DirectionalLight(0xffffff, 1.2);
  encDL.position.set(14, 24, 22);
  encScene.add(encDL);
  const encGrid = new THREE.GridHelper(34, 34, 0x1e3a5f, 0x0f172a);
  encGrid.position.y = -2.2;
  encScene.add(encGrid);

  const encNodes = {};
  const encTabs = {};
  const encPackets = [];
  const encLabels = [];
  let encSelectedNodeId = null;

  const legacyLeftBody = document.createElement("div");
  legacyLeftBody.id = "left-body";

  function encHostEl() {
    return document.getElementById(activeTab === 4 ? "t4-canvas-host" : "t3-canvas-host");
  }
  function encLabelLayer() {
    return document.getElementById(activeTab === 4 ? "t4-label-layer" : "t3-label-layer");
  }
  function encLeaderSvg() {
    return document.getElementById(activeTab === 4 ? "t4-leader-svg" : "t3-leader-svg");
  }

  function makeEncBox(w, h, d, color, opts) {
    const o = opts || {};
    const geom = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geom, new THREE.MeshStandardMaterial({
      color, roughness: 0.36, metalness: 0.22,
      transparent: !!o.transparent, opacity: o.opacity !== undefined ? o.opacity : 1,
      emissive: o.emissive || 0x000000, emissiveIntensity: 0.26
    }));
    if (o.wire !== false) {
      mesh.add(new THREE.LineSegments(
        new THREE.EdgesGeometry(geom),
        new THREE.LineBasicMaterial({ color: o.edgeColor || 0x93c5fd, transparent: true, opacity: o.edgeOpacity || 0.45 })
      ));
    }
    return mesh;
  }

  function makeEncCylinder(rt, rb, h, color, opts) {
    const o = opts || {};
    const geom = new THREE.CylinderGeometry(rt, rb, h, o.seg || 24);
    const mesh = new THREE.Mesh(geom, new THREE.MeshStandardMaterial({
      color, roughness: 0.35, metalness: 0.24,
      transparent: !!o.transparent, opacity: o.opacity !== undefined ? o.opacity : 1,
      emissive: o.emissive || 0x000000, emissiveIntensity: 0.28
    }));
    if (o.wire) {
      mesh.add(new THREE.LineSegments(
        new THREE.EdgesGeometry(geom),
        new THREE.LineBasicMaterial({ color: o.edgeColor || 0x7dd3fc, transparent: true, opacity: 0.38 })
      ));
    }
    return mesh;
  }

  function encSelectNode(nodeId) {
    encSelectedNodeId = nodeId;
    const n = encNodes[nodeId];
    if (!n) return;
    const sn = (LIB_MANIFEST.snippets && n.snippetKey && LIB_MANIFEST.snippets[n.snippetKey]) || null;
    const meta = {
      title: n.title,
      pills: [[n.provenance === "taco" ? "amber" : "blue", n.badge || n.provenance || "CORE"]],
      desc: (n.what || "") + (n.why ? "\n\n【为什么这样设计】" + n.why : "") + (n.pitfall ? "\n\n⚠【踩坑点】" + n.pitfall : ""),
      kv: { "定位": n.file || "", "标签": (n.tags || []).join(" · ") || "Core" },
      loc: sn ? sn.path : (n.file || ""),
      code: sn ? (sn.lines || []).map((it) => { const [ln, txt] = Array.isArray(it) ? it : [it.ln, it.text]; return `${String(ln).padStart(4, " ")}: ${txt}`; }).join("\n") : (n.file || ""),
      triggers: "依赖链: " + (n.chainKeys || []).join(" ↔ "),
      modalKey: n.modalKey
    };
    inspectMeta(meta, null);
    encLabels.forEach((l) => l.el.classList.toggle("chain-lit", l.nodeId === nodeId));

    // Render bottom code overlay for Tab 3 or Tab 4
    const pfx = activeTab === 4 ? "t4" : "t3";
    const ov = document.getElementById(pfx + "-code-overlay");
    if (ov && sn) {
      ov.style.display = "block";
      document.getElementById(pfx + "-code-path").textContent = "📁 " + sn.path;
      document.getElementById(pfx + "-code-func").textContent = "fn " + (sn.func || n.title);
      document.getElementById(pfx + "-code-note").textContent = "💡 " + (n.why || n.what || "");
      const clBox = document.getElementById(pfx + "-code-lines");
      const hiSet = new Set(sn.hl || []);
      clBox.innerHTML = (sn.lines || []).slice(0, 12).map((it) => {
        const [ln, txt] = Array.isArray(it) ? it : [it.ln, it.text];
        return `<div class="tl-cl ${hiSet.has(ln) ? "hl" : ""}"><span class="tl-ln">${ln}</span><span>${escHtml(txt)}</span></div>`;
      }).join("");
    }
  }

  ["t3", "t4"].forEach((pfx) => {
    const closeB = document.getElementById(`btn-${pfx}-code-close`);
    const ov = document.getElementById(`${pfx}-code-overlay`);
    if (closeB && ov) closeB.onclick = () => { ov.style.display = "none"; };
  });

  window.ENC3D = {
    M: LIB_MANIFEST,
    scene: encScene,
    camera: encCam,
    controls: encControls,
    renderer: encRenderer,
    makeBox: makeEncBox,
    makeCylinder: makeEncCylinder,
    makeTube: (pts, r, col, op) => new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 22, r || 0.05, 8, false),
      new THREE.MeshBasicMaterial({ color: col || 0x38bdf8, transparent: true, opacity: op || 0.8 })
    ),
    registerNode: (def) => { encNodes[def.id] = def; return def; },
    bindHit: (mesh, nodeId, dragGroup) => { mesh.userData.nodeId = nodeId; if (dragGroup) mesh.userData.dragGroup = dragGroup; return mesh; },
    registerTab: (name, mod) => { encTabs[name] = mod; },
    selectNode: encSelectNode,
    escapeHtml: escHtml,
    isObjVisible: isObjVisible,
    resetCameraDirty: () => { encUserCameraDirty = false; },
    setCamera: (pos, target, force) => {
      if (encUserCameraDirty && !force) return;
      if (force) encUserCameraDirty = false;
      // Pull camera back slightly so all labels clear the bottom code overlay safely
      encCam.position.set(pos[0] * 1.12, pos[1] * 1.12 + 0.8, pos[2] * 1.16);
      encControls.target.set(target[0], target[1] - 0.5, target[2]);
      encControls.update();
    },
    clearPackets: () => {
      while (encPackets.length) {
        const p = encPackets.pop();
        if (p.mesh && p.mesh.parent) p.mesh.parent.remove(p.mesh);
      }
    },
    spawnPacket: (parentGroup, waypoints, color, radius, speed, loop) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(radius || 0.22, 14, 14), new THREE.MeshBasicMaterial({ color: color || 0x38bdf8 }));
      m.position.copy(waypoints[0]);
      parentGroup.add(m);
      const p = { mesh: m, waypoints, seg: 0, t: 0, speed: speed || 1.6, loop: !!loop };
      encPackets.push(p);
      return p;
    },
    addLabel: (anchorObj, offset, title, sub, nodeId, cls) => {
      const ll = encLabelLayer();
      const sv = encLeaderSvg();
      if (!ll) return null;
      const el = document.createElement("div");
      el.className = "label-3d t4-cell " + (cls || "");
      el.style.maxWidth = "205px";
      el.innerHTML = `<span style="font-weight:700;">${escHtml(title)}</span>` + (sub ? `<br><span style="color:#94a3b8;font-size:8.6px;">${escHtml(sub)}</span>` : "");
      const makeMeta = () => {
        const n = encNodes[nodeId] || { title, what: sub };
        return {
          title: n.title || title,
          pills: [[n.provenance === "taco" ? "amber" : "blue", n.badge || "3D 节点"]],
          desc: n.what || sub || "",
          kv: { "定位": n.file || "", "标签": (n.tags || []).join(" · ") },
          loc: n.file || ""
        };
      };
      el.addEventListener("pointerenter", (e) => showRichTooltip(makeMeta(), e, "🔬 业务模块 · 双击固定卡片"));
      el.addEventListener("pointermove", (e) => { if (!window._ttPin.pinned) showRichTooltip(makeMeta(), e, "🔬 业务模块 · 双击固定卡片"); });
      el.addEventListener("pointerleave", () => hideRichTooltip(false));
      el.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        window._togglePinTooltip("enc:" + (nodeId || title), () => showRichTooltip(makeMeta(), e, "📌 已固定 · 再次双击取消", true));
      });
      el.addEventListener("click", (e) => { e.stopPropagation(); if (nodeId) encSelectNode(nodeId); });
      ll.appendChild(el);

      const svgNS = "http://www.w3.org/2000/svg";
      const lineEl = document.createElementNS(svgNS, "line");
      const dotEl = document.createElementNS(svgNS, "circle");
      dotEl.setAttribute("r", "2.6");
      if (sv) { sv.appendChild(lineEl); sv.appendChild(dotEl); }

      const rec = { el, anchorObj, offset: offset || new THREE.Vector3(), nodeId, lineEl, dotEl };
      encLabels.push(rec);
      return rec;
    }
  };

  // Raycast click inside Tab 3 / Tab 4 canvas
  const encRay = new THREE.Raycaster();
  const encMouse = new THREE.Vector2();
  encRenderer.domElement.addEventListener("click", (ev) => {
    const h = encHostEl();
    if (!h) return;
    const r = h.getBoundingClientRect();
    encMouse.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
    encMouse.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
    encRay.setFromCamera(encMouse, encCam);
    const hits = encRay.intersectObjects(encScene.children, true);
    for (const hit of hits) {
      if (hit.object && hit.object.userData && hit.object.userData.nodeId) {
        encSelectNode(hit.object.userData.nodeId);
        return;
      }
    }
  });

  function clearEncLabels() {
    while (encLabels.length) {
      const it = encLabels.pop();
      if (it.el && it.el.parentNode) it.el.parentNode.removeChild(it.el);
      if (it.lineEl && it.lineEl.parentNode) it.lineEl.parentNode.removeChild(it.lineEl);
      if (it.dotEl && it.dotEl.parentNode) it.dotEl.parentNode.removeChild(it.dotEl);
    }
  }

  function activateEncTab(tabNum) {
    const h = encHostEl();
    if (h && encRenderer.domElement.parentNode !== h) h.appendChild(encRenderer.domElement);
    const leftSlot = document.getElementById(tabNum === 4 ? "t4-legacy-host" : "t3-legacy-host");
    if (leftSlot && legacyLeftBody.parentNode !== leftSlot) leftSlot.appendChild(legacyLeftBody);

    clearEncLabels();
    window.ENC3D.clearPackets();
    if (encTabs.h264) encTabs.h264.group.visible = (tabNum === 3);
    if (encTabs.jpeg) encTabs.jpeg.group.visible = (tabNum === 4);

    const mod = tabNum === 4 ? encTabs.jpeg : encTabs.h264;
    if (mod && mod.activate) mod.activate();

    // Wire banner chips
    const pfx = tabNum === 4 ? "t4" : "t3";
    document.querySelectorAll(`[data-${pfx}step]`).forEach((chip) => {
      chip.onclick = () => {
        const idx = parseInt(chip.dataset[pfx + "step"], 10);
        if (mod && mod.selectStep) mod.selectStep(idx);
        document.querySelectorAll(`[data-${pfx}step]`).forEach((c) => {
          const ci = parseInt(c.dataset[pfx + "step"], 10);
          c.classList.toggle("active", ci === idx);
          c.classList.toggle("done", ci < idx);
        });
      };
    });
    window._enc34SyncSize();
  }

  window._enc34SyncSize = () => {
    const h = encHostEl();
    if (!h) return;
    const w = Math.max(1, h.clientWidth), hh = Math.max(1, h.clientHeight);
    encCam.aspect = w / hh;
    encCam.updateProjectionMatrix();
    encRenderer.setSize(w, hh);
  };

  let lastEncT = performance.now();
  const epv = new THREE.Vector3(), eap = new THREE.Vector3();
  window._enc34TickFrame = () => {
    const now = performance.now();
    const dt = Math.min(0.05, (now - lastEncT) * 0.001);
    lastEncT = now;
    encControls.update();
    const mod = activeTab === 4 ? encTabs.jpeg : encTabs.h264;
    if (mod && mod.tick) mod.tick(dt);

    // Animate moving packets
    for (let i = encPackets.length - 1; i >= 0; i--) {
      const p = encPackets[i];
      p.t += dt * p.speed;
      if (p.t >= 1) {
        p.t = 0;
        p.seg++;
        if (p.seg >= p.waypoints.length - 1) {
          if (p.loop) p.seg = 0;
          else { if (p.mesh.parent) p.mesh.parent.remove(p.mesh); encPackets.splice(i, 1); continue; }
        }
      }
      if (p.waypoints[p.seg] && p.waypoints[p.seg + 1]) {
        p.mesh.position.lerpVectors(p.waypoints[p.seg], p.waypoints[p.seg + 1], p.t);
      }
    }

    const h = encHostEl();
    const ll = encLabelLayer();
    if (ll) {
      const dist = encCam.position.distanceTo(encControls.target);
      const z = Math.max(0.76, Math.min(1.85, Math.pow(29.5 / Math.max(8.0, dist), 0.72)));
      ll.style.setProperty("--lbl-zoom", z.toFixed(3));
    }
    if (h) {
      const w = h.clientWidth, hh = h.clientHeight;
      for (const l of encLabels) {
        if (!isObjVisible(l.anchorObj)) {
          l.el.style.display = "none";
          l.lineEl.style.display = "none";
          l.dotEl.style.display = "none";
          continue;
        }
        l.anchorObj.getWorldPosition(epv);
        epv.add(l.offset);
        epv.project(encCam);
        if (epv.z > 1) {
          l.el.style.display = "none";
          l.lineEl.style.display = "none";
          l.dotEl.style.display = "none";
          continue;
        }
        const sx = (epv.x * 0.5 + 0.5) * w;
        const sy = (-epv.y * 0.5 + 0.5) * hh;
        l.el.style.display = "block";
        l.el.style.left = sx + "px";
        l.el.style.top = sy + "px";

        l.anchorObj.getWorldPosition(eap);
        eap.project(encCam);
        const ax = (eap.x * 0.5 + 0.5) * w;
        const ay = (-eap.y * 0.5 + 0.5) * hh;
        const lit = l.el.classList.contains("chain-lit");
        l.lineEl.style.display = "block";
        l.dotEl.style.display = "block";
        l.lineEl.setAttribute("x1", ax.toFixed(1));
        l.lineEl.setAttribute("y1", ay.toFixed(1));
        l.lineEl.setAttribute("x2", sx.toFixed(1));
        l.lineEl.setAttribute("y2", sy.toFixed(1));
        l.lineEl.setAttribute("stroke", lit ? "#fbbf24" : "rgba(56, 189, 248, 0.58)");
        l.lineEl.setAttribute("stroke-width", lit ? "1.9" : "1.1");
        l.dotEl.setAttribute("cx", ax.toFixed(1));
        l.dotEl.setAttribute("cy", ay.toFixed(1));
        l.dotEl.setAttribute("fill", lit ? "#fde047" : "#38bdf8");
      }
    }
    encRenderer.render(encScene, encCam);
  };

  function auditEncStage(tabNum) {
    const pfx = tabNum === 4 ? "t4" : "t3";
    const h = document.getElementById(pfx + "-canvas-host");
    if (!h) return null;
    const vp = h.getBoundingClientRect();
    const ban = document.getElementById(pfx + "-seq-banner");
    const banBot = ban ? ban.getBoundingClientRect().bottom : (vp.top + 88);
    const ov = document.getElementById(pfx + "-code-overlay");
    const cr = (ov && getComputedStyle(ov).display !== "none") ? ov.getBoundingClientRect() : null;
    const rects = encLabels.filter((l) => l.el.style.display !== "none").map((l) => {
      const r = l.el.getBoundingClientRect();
      return {
        text: l.el.textContent.trim(),
        left: r.left, right: r.right, top: r.top, bottom: r.bottom,
        inVp: r.left >= vp.left - 1 && r.right <= vp.right + 1 && r.top >= banBot - 1 && r.bottom <= vp.bottom - 2
      };
    });
    const overlaps = [], codeOverlaps = [];
    for (let i = 0; i < rects.length; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i], b = rects[j];
        if (a.left < b.right - 2 && a.right > b.left + 2 && a.top < b.bottom - 2 && a.bottom > b.top + 2) {
          overlaps.push([a.text, b.text]);
        }
      }
      const r = rects[i];
      if (cr && cr.left < r.right - 2 && cr.right > r.left + 2 && cr.top < r.bottom - 2 && cr.bottom > r.top + 2) {
        codeOverlaps.push(r.text);
      }
    }
    return { tabNum, totalVisible: rects.length, clipped: rects.filter((r) => !r.inVp).map((r) => r.text), overlaps, codeOverlaps };
  }
  window._auditTab3Layout = () => auditEncStage(3);
  window._auditTab4Layout = () => auditEncStage(4);

  // =====================================================================
  // 7-TAB DISPATCHER & UNIFIED RENDER LOOP
  // =====================================================================
  function switchSceneTab(tabNum) {
    activeTab = tabNum;
    [1, 2, 3, 4, 5, 6, 7].forEach((n) => {
      const b = document.getElementById("btn-tab-" + n);
      const lc = document.getElementById("tab" + n + "-left-controls");
      const st = document.getElementById("tab" + n + "-stage");
      if (b) b.classList.toggle("active", tabNum === n);
      if (lc) lc.style.display = tabNum === n ? "flex" : "none";
      if (st) st.style.display = tabNum === n ? "block" : "none";
    });
    window._unpinTooltip();
    if (tabNum === 1) {
      if (window._t1SyncSize) { window._t1SyncSize(); setTimeout(window._t1SyncSize, 80); }
    } else if (tabNum === 2) {
      if (window._initTab2IfNeeded) window._initTab2IfNeeded();
      if (window._t2SyncSize) { window._t2SyncSize(); setTimeout(window._t2SyncSize, 80); }
    } else if (tabNum === 3 || tabNum === 4) {
      activateEncTab(tabNum);
      setTimeout(() => window._enc34SyncSize && window._enc34SyncSize(), 80);
    } else if (tabNum === 5) {
      if (window._initTab5IfNeeded) window._initTab5IfNeeded();
      if (window._t5SyncSize) { window._t5SyncSize(); setTimeout(window._t5SyncSize, 80); }
      const DB = window.PROJECT_STRUCT_DB || {};
      const st5 = window._t5AuditStructs ? window._t5AuditStructs() : null;
      const rootSid = (st5 && st5.chain && st5.chain[0]) || "TaVencContext";
      const def = DB[rootSid];
      if (def) inspectMeta({ title: def.name, pills: [["blue", `全${def.fields.length}成员`], ["amber", "Tab 5 结构体塔"]], structId: rootSid, desc: def.role, kv: { "源码定位": def.loc, "成员数": String(def.fields.length) }, loc: def.loc, code: "// 单击塔中任意带 [▸] 的成员可继续向右侧 3D 展开", triggers: "Tab 5 全项目 54 个核心结构体递归图谱" }, null);
    } else if (tabNum === 6) {
      if (window._initTab6IfNeeded) window._initTab6IfNeeded();
      if (window._t6SyncSize) { window._t6SyncSize(); setTimeout(window._t6SyncSize, 80); }
      inspectMeta({ title: "libenc24 构建与 git 血统树 (USE_TACOSYS=y)", pills: [["green", "libenc24.so + hwenc.ko"], ["amber", "git ddd3955..HEAD"]], desc: "左侧目录树实时对比 CMakeLists.txt + configs/taco_*_defconfig / auto.conf + linux_reference/Makefile 真编入 .o 与跳过未编译源码（如 memalloc.c, polling, enctrace, test/camstab, test/common）。", kv: { "开关": "USE_TACOSYS=y, ENABLE_TEST=on, POLLING=n, DEBUG=n", "新增模块": "taco-common / taco_venc_api / taco_jenc" }, loc: "packages/libenc24/{CMakeLists.txt, libenc24.mk, linux_reference/Makefile}", code: "# USE_TACOSYS=y 跳过 memalloc.ko，EWL H.264 与 JPEG 64MB 池改用 carveout-heap-cacheable", triggers: "单击左侧或 3D 目录标签可展开/折叠各目录" }, null);
    } else if (tabNum === 7) {
      if (window._initTab7IfNeeded) window._initTab7IfNeeded();
      if (window._t7SyncSize) { window._t7SyncSize(); setTimeout(window._t7SyncSize, 80); }
    }
  }
  [1, 2, 3, 4, 5, 6, 7].forEach((n) => {
    const b = document.getElementById("btn-tab-" + n);
    if (b) b.onclick = () => switchSceneTab(n);
  });
  window.addEventListener("resize", () => syncAllActiveSizes());

  const mpv = new THREE.Vector3();
  function animateLoop() {
    requestAnimationFrame(animateLoop);
    if (activeTab === 1 && window._t1TickFrame) window._t1TickFrame();
    else if (activeTab === 2 && window._t2TickFrame) window._t2TickFrame();
    else if ((activeTab === 3 || activeTab === 4) && window._enc34TickFrame) window._enc34TickFrame();
    else if (activeTab === 5 && window._t5TickFrame) window._t5TickFrame();
    else if (activeTab === 6 && window._t6TickFrame) window._t6TickFrame();
    else if (activeTab === 7 && window._t7TickFrame) window._t7TickFrame();

    if (cdevModalOpen && modalRenderer && modalActors) {
      modalControls.update();
      const a = modalActors;
      a.devtCube.rotation.y += 0.015;
      const sc = modalStep === 0 ? 1.18 : 1.0;
      a.devtCube.scale.lerp(new THREE.Vector3(sc, sc, sc), 0.12);
      a.fopsPlate.position.y += ((modalStep >= 1 ? 1.02 : 2.35) - a.fopsPlate.position.y) * 0.12;
      a.probePlug.position.x += ((modalStep >= 2 ? 1.8 : 0.15) - a.probePlug.position.x) * 0.12;
      const ts = modalStep >= 3 ? 1.12 : 0.78;
      a.miniTree.scale.x += (ts - a.miniTree.scale.x) * 0.12;
      a.miniTree.scale.y += (ts - a.miniTree.scale.y) * 0.12;
      a.miniTree.scale.z += (ts - a.miniTree.scale.z) * 0.12;
      a.pipe12.visible = modalStep >= 1;
      a.pipe23.visible = modalStep >= 2;
      a.pipe34.visible = modalStep >= 3;
      const mw = modalHost.clientWidth, mh = modalHost.clientHeight;
      for (const ml of modalLabels) {
        ml.target.getWorldPosition(mpv);
        mpv.y += (ml.yOff || 0.9);
        mpv.project(modalCamera);
        const halfW = (ml.el.offsetWidth || 120) * 0.5 + 8;
        const lx = Math.max(halfW, Math.min(mw - halfW, (mpv.x * 0.5 + 0.5) * mw));
        ml.el.style.left = Math.round(lx) + "px";
        ml.el.style.top = Math.round((-mpv.y * 0.5 + 0.5) * mh) + "px";
      }
      modalRenderer.render(modalScene, modalCamera);
    }
  }
  function applyUrlDeepLink() {
    let qs;
    try { qs = new URLSearchParams(location.search); } catch (e) { return; }
    const tabN = parseInt(qs.get("tab"), 10);
    const stepN = parseInt(qs.get("step"), 10);
    if (Number.isFinite(tabN) && tabN >= 1 && tabN <= 7) switchSceneTab(tabN);
    if (Number.isFinite(stepN) && stepN >= 0 && stepN <= 7) {
      setTimeout(() => {
        if (typeof window._t1ApplyStep === "function") window._t1ApplyStep(stepN, 0);
      }, 260);
    }
  }
  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", applyUrlDeepLink);
  } else {
    applyUrlDeepLink();
  }
  animateLoop();
})();
