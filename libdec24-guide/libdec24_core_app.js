/* Core Application Controller, Global Tooltip Pinning, Struct Resize Bridge,
 * Right Inspector/Editor, LocalStorage Label Drag/Edit, & Cdev4StationModal3D */
(() => {
  'use strict';

  const STORAGE_KEY = 'libdec24_3d_user_edits_v1';
  let userEdits = {};
  try {
    userEdits = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch (_) {
    userEdits = {};
  }
  function saveEdits() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(userEdits)); } catch (_) {}
  }

  let activeTab = 1;
  const tabControllers = {};
  let activeInspectStructId = null;
  let activeInspectModalKey = null;
  let selectedEditEntry = null;

  const tooltipEl = document.getElementById('tooltip');
  const escHtml = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function isObjVisible(obj) {
    let cur = obj;
    while (cur) {
      if (!cur.visible) return false;
      cur = cur.parent;
    }
    return true;
  }

  // Global Double-Click Tooltip Pinning (v35)
  window._ttPin = { pinned: false, pinKey: null };
  window._setTooltipPinned = (pinned, key = null) => {
    window._ttPin.pinned = !!pinned;
    window._ttPin.pinKey = pinned ? key : null;
    if (tooltipEl) {
      tooltipEl.classList.toggle('pinned', !!pinned);
      const bar = tooltipEl.querySelector('.tt-pin-bar');
      if (bar) {
        bar.innerHTML = pinned
          ? '<span>📌 已固定（再次双击当前项或本卡片取消）</span><button type="button" class="tt-unpin-btn" title="取消固定并关闭">✕</button>'
          : '<span>💡 悬停浏览 · <b>双击</b> 固定此卡片不消失</span>';
        const btn = bar.querySelector('.tt-unpin-btn');
        if (btn) btn.onclick = ev => { ev.stopPropagation(); window._unpinTooltip(); };
      }
      if (!pinned) tooltipEl.style.display = 'none';
    }
  };
  window._unpinTooltip = () => window._setTooltipPinned(false, null);
  window._togglePinTooltip = (pinKey, renderNowFn) => {
    if (window._ttPin.pinned && (!pinKey || window._ttPin.pinKey === pinKey)) {
      window._unpinTooltip();
    } else {
      if (typeof renderNowFn === 'function') renderNowFn();
      window._setTooltipPinned(true, pinKey || 'pinned');
    }
  };
  if (tooltipEl) {
    tooltipEl.addEventListener('dblclick', ev => {
      ev.stopPropagation();
      if (window._ttPin.pinned) window._unpinTooltip();
    });
  }

  function positionTooltipRect(e) {
    if (!tooltipEl || !e) return;
    const rect = tooltipEl.getBoundingClientRect();
    const left = Math.max(8, Math.min((e.clientX || 120) + 16, window.innerWidth - rect.width - 12));
    const top = Math.max(8, Math.min((e.clientY || 120) + 14, window.innerHeight - rect.height - 12));
    tooltipEl.style.left = left + 'px';
    tooltipEl.style.top = top + 'px';
  }

  function showNodeTooltip(e, meta, modeHint, force = false) {
    if (!tooltipEl || !meta) return;
    if (window._ttPin.pinned && !force) return;
    const m = meta;
    const pillsHtml = (m.pills || []).map(([cls, txt]) =>
      `<span class="pill ${escHtml(cls)}" style="margin-bottom:3px;">${escHtml(txt)}</span>`
    ).join('');
    const kvEntries = Object.entries(m.kv || {}).slice(0, 6);
    const kvHtml = kvEntries.length ? `<div class="tt-kv">${kvEntries.map(([k, v]) =>
      `<div class="tt-kv-row"><span class="tt-k">${escHtml(k)}</span><span class="tt-v">${escHtml(v)}</span></div>`
    ).join('')}</div>` : '';
    const locHtml = m.loc ? `<div class="tt-loc">📁 ${escHtml(m.loc)}</div>` : '';
    const pinBar = `<div class="tt-pin-bar">${window._ttPin.pinned
      ? '<span>📌 已固定（再次双击当前项或本卡片取消）</span><button type="button" class="tt-unpin-btn" title="取消固定并关闭">✕</button>'
      : '<span>💡 悬停浏览 · <b>双击</b> 固定此卡片不消失</span>'}</div>`;
    tooltipEl.innerHTML =
      pinBar +
      `<div class="tt-hint">${escHtml(modeHint || '✨ 悬停看详情 · 双击固定卡片')}</div>` +
      `<div class="tt-title">${escHtml(m.title)}</div>` +
      (pillsHtml ? `<div>${pillsHtml}</div>` : '') +
      (m.desc ? `<div class="tt-desc">${escHtml(m.desc)}</div>` : '') +
      kvHtml + locHtml;
    const ub = tooltipEl.querySelector('.tt-unpin-btn');
    if (ub) ub.onclick = ev => { ev.stopPropagation(); window._unpinTooltip(); };
    tooltipEl.style.display = 'block';
    positionTooltipRect(e);
  }

  function hideNodeTooltip(force = false) {
    if (!tooltipEl) return;
    if (window._ttPin.pinned && !force) return;
    tooltipEl.style.display = 'none';
  }

  function inspectMeta(meta, entryForEditor = null) {
    if (!meta) return;
    const hdr = document.getElementById('inspect-header');
    const pills = document.getElementById('inspect-pills');
    const desc = document.getElementById('inspect-desc');
    const kv = document.getElementById('inspect-kv');
    const loc = document.getElementById('inspect-loc');
    const code = document.getElementById('inspect-code');
    const trig = document.getElementById('inspect-triggers');

    if (hdr) hdr.textContent = meta.title || '选中节点';
    if (pills) {
      pills.innerHTML = (meta.pills || []).map(([cls, txt]) =>
        `<span class="pill ${escHtml(cls)}">${escHtml(txt)}</span>`
      ).join('');
    }
    if (desc) desc.textContent = meta.desc || '';
    if (kv) {
      kv.innerHTML = Object.entries(meta.kv || {}).map(([k, v]) =>
        `<div class="kv-row"><span class="kv-k">${escHtml(k)}</span><span class="kv-v">${escHtml(v)}</span></div>`
      ).join('') || '<div class="footer-note">点击模型方块/树枝或代码芯片查看结构字段与调用关系</div>';
    }
    if (loc) loc.textContent = meta.loc ? `📁 ${meta.loc}` : '';
    if (code) code.textContent = meta.code || '// 暂无关联代码片段';
    if (trig) trig.textContent = meta.triggers || '支持拖拽悬浮标签微调位置，并自动持久化到 localStorage。';

    const btnModal = document.getElementById('btn-open-cdev-modal');
    activeInspectModalKey = meta.cdevKey || (meta.isCdev ? 'hantrodec' : null);
    if (btnModal) btnModal.style.display = activeInspectModalKey ? 'block' : 'none';

    const btnStruct = document.getElementById('btn-t4-inspect-struct');
    activeInspectStructId = meta.structId || null;
    if (btnStruct) {
      btnStruct.style.display = (activeInspectStructId && window.PROJECT_STRUCT_DB && window.PROJECT_STRUCT_DB[activeInspectStructId])
        ? 'block' : 'none';
    }

    const crossBox = document.getElementById('inspect-cross-btns');
    if (crossBox) crossBox.style.display = (activeInspectStructId || activeInspectModalKey) ? 'grid' : 'none';

    const editorCard = document.getElementById('editor-card');
    if (entryForEditor && entryForEditor.id) {
      selectedEditEntry = entryForEditor;
      if (editorCard) editorCard.style.display = 'block';
      const et = document.getElementById('edit-title');
      const el = document.getElementById('edit-label');
      const ed = document.getElementById('edit-desc');
      if (et) et.value = meta.title || '';
      if (el) el.value = entryForEditor.el ? entryForEditor.el.textContent : (entryForEditor.baseLbl || '');
      if (ed) ed.value = meta.desc || '';
    } else {
      selectedEditEntry = null;
      if (editorCard) editorCard.style.display = 'none';
    }
  }

  function makeLabelDraggable(tabKey, entry, onDragCommit) {
    if (!entry || !entry.el) return;
    let dragging = false, sx = 0, sy = 0, origDx = entry.dx || 0, origDy = entry.dy || 0, moved = false;
    let clickTimer = null;
    const storeId = `${tabKey}:${entry.id}`;
    const saved = userEdits[storeId];
    if (saved) {
      if (typeof saved.dx === 'number') entry.dx = saved.dx;
      if (typeof saved.dy === 'number') entry.dy = saved.dy;
      if (typeof saved.label === 'string' && saved.label.length > 0) {
        entry.el.textContent = saved.label;
        entry.el.classList.add('edited');
      }
      if (saved.title && entry.meta) entry.meta.title = saved.title;
      if (saved.desc && entry.meta) entry.meta.desc = saved.desc;
    }

    entry.el.addEventListener('pointerenter', e => {
      if (!dragging && entry.meta) showNodeTooltip(e, entry.meta, '✨ 悬停看源码/字段 · 单击高亮 · 双击固定卡片');
    });
    entry.el.addEventListener('pointermove', e => {
      if (!dragging && tooltipEl && tooltipEl.style.display === 'block' && !window._ttPin.pinned) positionTooltipRect(e);
    });
    entry.el.addEventListener('pointerleave', () => {
      if (!dragging) hideNodeTooltip();
    });
    entry.el.addEventListener('pointerdown', e => {
      e.stopPropagation();
      dragging = true;
      moved = false;
      sx = e.clientX;
      sy = e.clientY;
      origDx = entry.dx || 0;
      origDy = entry.dy || 0;
      try { entry.el.setPointerCapture(e.pointerId); } catch (_) {}
    });
    entry.el.addEventListener('pointermove', e => {
      if (!dragging) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
      entry.dx = origDx + dx;
      entry.dy = origDy + dy;
      if (typeof onDragCommit === 'function') onDragCommit(entry);
    });
    entry.el.addEventListener('pointerup', e => {
      if (!dragging) return;
      dragging = false;
      try { entry.el.releasePointerCapture(e.pointerId); } catch (_) {}
      if (moved) {
        userEdits[storeId] = Object.assign(userEdits[storeId] || {}, { dx: entry.dx, dy: entry.dy });
        saveEdits();
      } else {
        if (clickTimer) { clearTimeout(clickTimer); clickTimer = null; }
        clickTimer = setTimeout(() => {
          clickTimer = null;
          if (entry.meta) inspectMeta(entry.meta, entry);
          if (typeof entry.onClick === 'function') entry.onClick();
        }, 185);
      }
    });
    entry.el.addEventListener('dblclick', e => {
      e.stopPropagation();
      if (clickTimer) { clearTimeout(clickTimer); clickTimer = null; }
      if (entry.meta) {
        window._togglePinTooltip(storeId, () => showNodeTooltip(e, entry.meta, '📌 已固定 · 再次双击取消', true));
      }
    });
  }

  // Editor buttons
  const btnSaveEdit = document.getElementById('btn-save-edit');
  if (btnSaveEdit) {
    btnSaveEdit.onclick = () => {
      if (!selectedEditEntry) return;
      const t = document.getElementById('edit-title')?.value || '';
      const l = document.getElementById('edit-label')?.value || '';
      const d = document.getElementById('edit-desc')?.value || '';
      if (selectedEditEntry.meta) {
        selectedEditEntry.meta.title = t;
        selectedEditEntry.meta.desc = d;
      }
      if (selectedEditEntry.el && l) {
        selectedEditEntry.el.textContent = l;
        selectedEditEntry.el.classList.add('edited');
      }
      const key = `${selectedEditEntry.tabKey || 't' + activeTab}:${selectedEditEntry.id}`;
      userEdits[key] = Object.assign(userEdits[key] || {}, { title: t, label: l, desc: d });
      saveEdits();
      if (selectedEditEntry.meta) inspectMeta(selectedEditEntry.meta, selectedEditEntry);
    };
  }
  const btnCenterNode = document.getElementById('btn-center-node');
  if (btnCenterNode) {
    btnCenterNode.onclick = () => {
      const ctrl = tabControllers[activeTab];
      if (ctrl && typeof ctrl.centerEntry === 'function' && selectedEditEntry) ctrl.centerEntry(selectedEditEntry);
    };
  }
  const btnResetPos = document.getElementById('btn-reset-pos');
  if (btnResetPos) {
    btnResetPos.onclick = () => {
      Object.keys(userEdits).forEach(k => { delete userEdits[k].dx; delete userEdits[k].dy; });
      saveEdits();
      const ctrl = tabControllers[activeTab];
      if (ctrl && typeof ctrl.resetOffsets === 'function') ctrl.resetOffsets();
    };
  }
  const btnResetAll = document.getElementById('btn-reset-all');
  if (btnResetAll) {
    btnResetAll.onclick = () => {
      userEdits = {};
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      location.reload();
    };
  }

  // Cross-tab struct & modal triggers
  const btnOpenModal = document.getElementById('btn-open-cdev-modal');
  if (btnOpenModal) btnOpenModal.onclick = () => openCdevModal(activeInspectModalKey || 'hantrodec');
  const btnInspectStruct = document.getElementById('btn-t4-inspect-struct');
  if (btnInspectStruct) {
    btnInspectStruct.onclick = () => {
      const sid = activeInspectStructId;
      switchSceneTab(5);
      if (sid && window._t5OpenStructChain) window._t5OpenStructChain([sid]);
    };
  }
  const btnGoT4 = document.getElementById('btn-inspect-go-t4');
  if (btnGoT4) btnGoT4.onclick = () => switchSceneTab(4);
  const btnGoT5 = document.getElementById('btn-inspect-go-t5');
  if (btnGoT5) {
    btnGoT5.onclick = () => {
      const sid = activeInspectStructId;
      switchSceneTab(5);
      if (sid && window._t5OpenStructChain) window._t5OpenStructChain([sid]);
    };
  }

  // Struct Card Draggable & Corner-Resizable Helper (v41 + onDragWorld world sync)
  function attachStructCardResize(cardEl, tw, getVp) {
    const bindDrag = (el, mode) => {
      if (!el) return;
      el.addEventListener('pointerdown', e => {
        if (e.target.closest('button')) return;
        e.stopPropagation();
        e.preventDefault();
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
        const startX = e.clientX, startY = e.clientY;
        const startW = cardEl.offsetWidth || 300;
        const startH = cardEl.offsetHeight || 420;
        const startDx = tw.userDx || 0;
        const startDy = tw.userDy || 0;
        const startWorld = { x: tw.worldX || 0, y: tw.worldY || 0 };
        const onMove = ev => {
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          const zK = (tw && tw.lastZoomK) || 1;
          const ldx = dx / zK;
          const ldy = dy / zK;
          const vp = getVp();
          if (mode === 'move') {
            if (typeof tw.onDragWorld === 'function') {
              tw.onDragWorld(dx, dy, startWorld);
            } else {
              tw.userDx = startDx + dx;
              tw.userDy = startDy + dy;
              cardEl.classList.add('is-resized');
            }
            return;
          }
          if (mode === 'r' || mode === 'rb') {
            const nw = Math.max(210, Math.min(vp.w - 16, startW + ldx));
            tw.userW = nw;
            tw.userDx = startDx + (nw - startW) * 0.5 * zK;
          }
          if (mode === 'b' || mode === 'rb') {
            const nh = Math.max(220, Math.min(vp.h - 132, startH + ldy));
            tw.userH = nh;
            tw.userDy = startDy + (nh - startH) * 0.5 * zK;
          }
          cardEl.classList.add('is-resized');
        };
        const onUp = () => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerup', onUp);
        };
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerup', onUp);
      });
    };
    bindDrag(cardEl.querySelector('.t4-sc-resize-grip'), 'rb');
    bindDrag(cardEl.querySelector('.t4-sc-resize-r'), 'r');
    bindDrag(cardEl.querySelector('.t4-sc-resize-b'), 'b');
    bindDrag(cardEl.querySelector('.t4-sc-head'), 'move');
    const expBtn = cardEl.querySelector('.t4-sc-expand-btn');
    if (expBtn) {
      expBtn.addEventListener('click', ev => {
        ev.stopPropagation();
        if (tw.userW || tw.userH || tw.userDx || tw.userDy) {
          tw.userW = null; tw.userH = null; tw.userDx = 0; tw.userDy = 0;
          cardEl.classList.remove('is-resized');
          expBtn.textContent = '⤢';
        } else {
          const vp = getVp();
          tw.userW = Math.min(580, vp.w - 28);
          tw.userH = Math.min(640, vp.h - 142);
          tw.userDx = 0; tw.userDy = 0;
          cardEl.classList.add('is-resized');
          expBtn.textContent = '↺';
        }
      });
    }
  }

  // -------------------------------------------------------------------
  // Cdev4StationModal3D (Click any cdev / misc driver -> 4-station 3D drill-down)
  // -------------------------------------------------------------------
  const CDEV_MODAL_PROFILES = {
    hantrodec: {
      title: 'hantrodec.ko (vdec0 · MISC_MAJOR=10) 4 站式注册与开放流程',
      sub: 'verisilicon,vcd (DTS probe) → hantrodec_dev.fops=&hantrodec_fops → misc_register() → /dev/hantrodec',
      stations: [
        {
          api: '1. get_of_property() + ReadCoreConfig()',
          loc: 'software/linux/subsys_driver/hantro_dec.c:2538-2620',
          summary: '平台匹配 "verisilicon,vcd" 进入 hantrodec_probe()，读出双核寄存器基址、IRQ 与 48-bit DMA 掩码，设定 minor = MISC_DYNAMIC_MINOR。',
          code: '2639: subsys_mgr.hantrodec_dev.minor = MISC_DYNAMIC_MINOR;\n2640: subsys_mgr.hantrodec_dev.name = dec_dev_n; // "hantrodec"\n2641: subsys_mgr.hantrodec_dev.fops = &hantrodec_fops;'
        },
        {
          api: '2. miscdevice.fops = &hantrodec_fops',
          loc: 'software/linux/subsys_driver/hantro_dec.c:2469-2474',
          summary: '将 hantrodec_open / hantrodec_release / hantrodec_ioctl 三大回调挂上 struct miscdevice。',
          code: '2469: static const struct file_operations hantrodec_fops = {\n2470:   .owner = THIS_MODULE,\n2471:   .open = hantrodec_open,\n2472:   .release = hantrodec_release,\n2473:   .unlocked_ioctl = hantrodec_ioctl,\n2474: };'
        },
        {
          api: '3. misc_register(&subsys_mgr.hantrodec_dev)',
          loc: 'hantro_dec.c:2643 · drivers/char/misc.c:180',
          summary: '从 misc 共享池 probes[10] (&misc_fops) 分配动态次设备号，挂入 misc_list；未来 open() 时 misc_open() 按 minor 二次替换 file->f_op！',
          code: '2643: result = misc_register(&subsys_mgr.hantrodec_dev);\n// 按探针源码实序: L2643 misc_register -> L2670 ReserveIO\n// -> L2728 libdec24_umap_init -> L2769 hantrovcmd_init(3×2MB池)'
        },
        {
          api: '4. device_create() -> /dev/hantrodec',
          loc: 'drivers/char/misc.c:225 · devtmpfs.c:204',
          summary: '内核线程 devtmpfsd 创建 /dev/hantrodec [10:dyn0] 与 /sys/class/misc/hantrodec，等待 DWLInit open()。',
          code: '// sysfs: /sys/class/misc/hantrodec/dev -> "10:dyn0"\n// devtmpfs: /dev/hantrodec [crw-rw-rw-]\n// procfs: /proc/misc & /proc/umap/vdec/*'
        }
      ],
      fops: ['hantrodec_open (L2401)', 'hantrodec_ioctl (L1859)', 'hantrodec_release (L2439)', 'hantrovcmd_isr (L4881)'],
      fopsCode: 'static int hantrodec_open(struct inode *inode, struct file *filp) {\n  if (vcmd) {\n    filp->private_data = (void *)subsys_mgr.vcmd_mgr;\n    hantrovcmd_open(inode, filp);\n  }\n  return 0;\n}'
    },
    hantrodec_pp: {
      title: 'hantrodec_pp.ko (vdec1 · -DVCDPP_MODULE) 4 站式注册流程',
      sub: '同 10 源码换宏编译 → compatible="verisilicon,vcdpp" → /dev/hantrodec_pp (0xc610_0000 [VCDPP], IRQ 167)',
      stations: [
        { api: '1. -DVCDPP_MODULE 编译开关', loc: 'software/linux/subsys_driver/Makefile:63-66', summary: '编译器传入 HANTRODEC_DEV_NAME="hantrodec_pp" 与 compatible="verisilicon,vcdpp"，与 hantrodec.ko 共用同一份 10 个 C 文件。', code: 'ifeq ($(dec_dev),hantrodec_pp)\n  DEBFLAGS += -DHANTRODEC_DTS_COMPATIBLE="\\"verisilicon,vcdpp\\""\n  DEBFLAGS += -DVCDPP_MODULE\nendif' },
        { api: '2. &hantrodec_fops 独立实例副本', loc: 'hantro_dec.c:2469,2641', summary: '每个 .ko 在内核拥有独立的 static subsys_mgr 与 vcmd_mgr 实例，互不干扰。', code: 'subsys_mgr.hantrodec_dev.minor = MISC_DYNAMIC_MINOR;\nsubsys_mgr.hantrodec_dev.name = "hantrodec_pp";' },
        { api: '3. misc_register -> probes[10]', loc: 'hantro_dec.c:2643', summary: '在 MISC_MAJOR(10) 下再占用 1 个动态次设备号 (dyn1)，供独立 PP0 (taco_pp0_process) 打开。', code: 'misc_register(&subsys_mgr.hantrodec_dev);\n// libdec24_umap.c:#ifdef VCDPP_MODULE -> init_desc.module_name="indep_pp"' },
        { api: '4. /dev/hantrodec_pp + /proc/umap/indep_pp', loc: 'devtmpfs + libdec24_umap.c:106', summary: '同时长出 /dev/hantrodec_pp [10:dyn1] 与 /proc/umap/indep_pp/frame_{rate,timing}。', code: '// 用户态 dwl_linux_hw.c 按 dev 路径双实例隔离：\n// dec_dwl_devices[0] -> /dev/hantrodec\n// dec_dwl_devices[1] -> /dev/hantrodec_pp' }
      ],
      fops: ['hantrodec_open', 'hantrodec_ioctl', 'hantrovcmd_ioctl', 'hantrodec_release'],
      fopsCode: 'taco_pp0_process() -> DWLInit({dec_dev="/dev/hantrodec_pp"}) -> VCDecInit(DEC_PPDEC, DEC_MODE=14)'
    }
  };

  let modalBooted = false, mScene, mCam, mRen, mCtrl, mGroup, mMeshes = [], mLabels = [], mStep = 0, mPlayTimer = null;
  let curModalKey = 'hantrodec';

  function openCdevModal(driverKey = 'hantrodec') {
    curModalKey = CDEV_MODAL_PROFILES[driverKey] ? driverKey : 'hantrodec';
    const prof = CDEV_MODAL_PROFILES[curModalKey];
    const modal = document.getElementById('cdev-modal');
    if (!modal) return;
    modal.classList.add('open');
    document.getElementById('modal-driver-title').textContent = prof.title;
    document.getElementById('modal-driver-sub').textContent = prof.sub;
    const fopsPills = document.getElementById('modal-fops-pills');
    if (fopsPills) fopsPills.innerHTML = prof.fops.map(x => `<span class="pill blue">${escHtml(x)}</span>`).join('');
    const fopsCode = document.getElementById('modal-fops-code');
    if (fopsCode) fopsCode.textContent = prof.fopsCode;

    initModalSceneIfNeeded();
    setModalStep(0);
  }

  function closeCdevModal() {
    if (mPlayTimer) { clearInterval(mPlayTimer); mPlayTimer = null; }
    const modal = document.getElementById('cdev-modal');
    if (modal) modal.classList.remove('open');
  }

  function initModalSceneIfNeeded() {
    if (modalBooted) { syncModalSize(); return; }
    modalBooted = true;
    const host = document.getElementById('cdev-modal-canvas');
    const lblLayer = document.getElementById('cdev-modal-labels');
    mScene = new THREE.Scene();
    mScene.background = new THREE.Color(0x030712);
    const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
    mCam = new THREE.PerspectiveCamera(42, w / h, 0.1, 160);
    mCam.position.set(0, 5.4, 19.2);
    mRen = new THREE.WebGLRenderer({ antialias: true });
    mRen.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mRen.setSize(w, h);
    host.insertBefore(mRen.domElement, lblLayer);
    mCtrl = new THREE.OrbitControls(mCam, mRen.domElement);
    mCtrl.enableDamping = true;
    lblLayer.addEventListener('wheel', ev => {
      ev.preventDefault();
      mRen.domElement.dispatchEvent(new WheelEvent('wheel', {
        deltaX: ev.deltaX, deltaY: ev.deltaY, deltaZ: ev.deltaZ, deltaMode: ev.deltaMode,
        clientX: ev.clientX, clientY: ev.clientY, ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey,
        altKey: ev.altKey, metaKey: ev.metaKey, bubbles: false, cancelable: true
      }));
    }, { passive: false });

    mScene.add(new THREE.AmbientLight(0xf1f5f9, 1.15));
    const dl = new THREE.DirectionalLight(0xffffff, 1.25);
    dl.position.set(8, 16, 12);
    mScene.add(dl);
    mScene.add(new THREE.GridHelper(32, 16, 0x1e3a5f, 0x0f172a));
    mGroup = new THREE.Group();
    mScene.add(mGroup);

    const xs = [-5.4, -1.8, 1.8, 5.4];
    const titles = ['Station 1:\n分配 dev_t (10:dyn)', 'Station 2:\n绑定 &hantrodec_fops', 'Station 3:\n挂 probes[10] cdev_map', 'Station 4:\ndevtmpfs 建 /dev'];
    const cols = [0x38bdf8, 0xa78bfa, 0x10b981, 0xf59e0b];
    const P = window.CodeExplainer3DPrefabs;
    xs.forEach((x, idx) => {
      const box = P ? P.makeEdgesBox(2.5, 1.5, 1.5, 0x0f172a, cols[idx], 0.96, 0.36)
        : new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.5, 1.5), new THREE.MeshStandardMaterial({ color: cols[idx] }));
      box.position.set(x, 1.0, 0);
      box.userData._baseCol = cols[idx];
      mGroup.add(box);
      mMeshes.push(box);

      const el = document.createElement('div');
      el.className = 'modal-label';
      el.textContent = titles[idx];
      lblLayer.appendChild(el);
      mLabels.push({ el, mesh: box, idx });

      if (idx > 0 && P) {
        mGroup.add(P.makeStraightArrow(new THREE.Vector3(xs[idx - 1] + 1.35, 1.0, 0), new THREE.Vector3(x - 1.35, 1.0, 0), 0x38bdf8, 0.05));
      }
    });
  }

  function syncModalSize() {
    if (!modalBooted || !mRen) return;
    const host = document.getElementById('cdev-modal-canvas');
    if (!host) return;
    const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
    mCam.aspect = w / h;
    mCam.updateProjectionMatrix();
    mRen.setSize(w, h);
  }

  function setModalStep(stepIdx) {
    mStep = Math.max(0, Math.min(3, stepIdx));
    const prof = CDEV_MODAL_PROFILES[curModalKey];
    const st = prof.stations[mStep];
    document.querySelectorAll('.modal-step-btn').forEach(b => {
      const s = parseInt(b.dataset.mstep, 10);
      b.classList.toggle('active', s === mStep);
      b.classList.toggle('done', s < mStep);
    });
    const cap = document.getElementById('modal-step-caption');
    if (cap) cap.textContent = `站 ${mStep + 1}/4: ${st.api}`;
    document.getElementById('modal-step-api').textContent = st.api;
    document.getElementById('modal-step-loc').textContent = `📁 ${st.loc}`;
    document.getElementById('modal-step-summary').textContent = st.summary;
    document.getElementById('modal-step-code').textContent = st.code;

    mMeshes.forEach((m, i) => {
      const s = i === mStep ? 1.16 : 1.0;
      m.scale.set(s, s, s);
      if (m.material && m.material.color) {
        m.material.color.setHex(i === mStep ? 0x78350f : 0x0f172a);
        m.material.emissive.setHex(i === mStep ? 0xf59e0b : (m.userData._baseCol || 0x38bdf8));
        m.material.emissiveIntensity = i === mStep ? 0.65 : (i < mStep ? 0.32 : 0.14);
      }
    });
    mLabels.forEach((l, i) => {
      l.el.classList.toggle('lit', i === mStep);
    });
  }

  document.querySelectorAll('.modal-step-btn').forEach(b => {
    b.onclick = () => {
      if (mPlayTimer) { clearInterval(mPlayTimer); mPlayTimer = null; }
      setModalStep(parseInt(b.dataset.mstep, 10));
    };
  });
  const btnModalClose = document.getElementById('btn-modal-close');
  if (btnModalClose) btnModalClose.onclick = closeCdevModal;
  const btnModalPrev = document.getElementById('btn-modal-prev');
  if (btnModalPrev) btnModalPrev.onclick = () => setModalStep(mStep - 1);
  const btnModalNext = document.getElementById('btn-modal-next');
  if (btnModalNext) btnModalNext.onclick = () => setModalStep((mStep + 1) % 4);
  const btnModalPlay = document.getElementById('btn-modal-play');
  if (btnModalPlay) {
    btnModalPlay.onclick = () => {
      if (mPlayTimer) { clearInterval(mPlayTimer); mPlayTimer = null; return; }
      setModalStep(0);
      mPlayTimer = setInterval(() => {
        if (mStep >= 3) { clearInterval(mPlayTimer); mPlayTimer = null; return; }
        setModalStep(mStep + 1);
      }, 1100);
    };
  }
  window.addEventListener('keydown', e => { if (e.key === 'Escape') closeCdevModal(); });

  // -------------------------------------------------------------------
  // Tab Switching & Left/Right Sidebar Collapsing
  // -------------------------------------------------------------------
  function switchSceneTab(n) {
    activeTab = Math.max(1, Math.min(7, parseInt(n, 10) || 1));
    window._unpinTooltip();
    document.querySelectorAll('.top-tab-btn').forEach(b => b.classList.toggle('active', parseInt(b.dataset.tab, 10) === activeTab));
    for (let i = 1; i <= 7; i++) {
      const lc = document.getElementById(`tab${i}-left-controls`);
      const st = document.getElementById(`tab${i}-stage`);
      if (lc) lc.style.display = i === activeTab ? 'flex' : 'none';
      if (st) st.style.display = i === activeTab ? 'block' : 'none';
    }
    if (activeTab === 5 && window._initTab5IfNeeded) window._initTab5IfNeeded();
    if (activeTab === 6 && window._initTab6IfNeeded) window._initTab6IfNeeded();
    if (activeTab === 7 && window._initTab7IfNeeded) window._initTab7IfNeeded();
    const ctrl = tabControllers[activeTab];
    if (ctrl && typeof ctrl.onActivate === 'function') ctrl.onActivate();
    syncAllSizes();
  }

  function syncAllSizes() {
    const c = tabControllers[activeTab];
    if (c && typeof c.syncSize === 'function') c.syncSize();
    if (activeTab === 5 && window._t5SyncSize) window._t5SyncSize();
    if (activeTab === 6 && window._t6SyncSize) window._t6SyncSize();
    if (activeTab === 7 && window._t7SyncSize) window._t7SyncSize();
    syncModalSize();
  }

  document.querySelectorAll('.top-tab-btn').forEach(b => {
    b.onclick = () => switchSceneTab(parseInt(b.dataset.tab, 10));
  });

  const appEl = document.getElementById('app');
  const bLeft = document.getElementById('btn-toggle-left');
  const bRight = document.getElementById('btn-toggle-right');
  if (bLeft && appEl) {
    bLeft.onclick = () => {
      appEl.classList.toggle('left-collapsed');
      bLeft.textContent = appEl.classList.contains('left-collapsed') ? '▶' : '◀';
      setTimeout(syncAllSizes, 180);
    };
  }
  if (bRight && appEl) {
    bRight.onclick = () => {
      appEl.classList.toggle('right-collapsed');
      bRight.textContent = appEl.classList.contains('right-collapsed') ? '◀' : '▶';
      setTimeout(syncAllSizes, 180);
    };
  }
  window.addEventListener('resize', syncAllSizes);

  // Project 3D label + leader line + Shell card helper shared by Tabs 1-4
  function createStageProjector(hostEl, labelLayerEl, leaderSvgEl, camera, opts = {}) {
    const entries = [];
    const pv = new THREE.Vector3(), ap = new THREE.Vector3();
    const targetVec = opts.target || new THREE.Vector3();
    let refDist = opts.refDist || Math.max(8, camera.position.distanceTo(targetVec));

    if (labelLayerEl && hostEl) {
      labelLayerEl.addEventListener('wheel', ev => {
        const scBody = ev.target && ev.target.closest ? ev.target.closest('.t4-sc-fields, .t4-sh-body') : null;
        if (scBody && scBody.scrollHeight > scBody.clientHeight + 2) return;
        const canvas = hostEl.querySelector('canvas');
        if (!canvas) return;
        ev.preventDefault();
        if (typeof opts.onWheel === 'function') opts.onWheel(ev);
        canvas.dispatchEvent(new WheelEvent('wheel', {
          deltaX: ev.deltaX, deltaY: ev.deltaY, deltaZ: ev.deltaZ, deltaMode: ev.deltaMode,
          clientX: ev.clientX, clientY: ev.clientY, ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey,
          altKey: ev.altKey, metaKey: ev.metaKey, bubbles: false, cancelable: true
        }));
      }, { passive: false });
    }

    function setRefDist(d) {
      if (isFinite(d) && d > 4) refDist = d;
    }
    function clear() {
      entries.length = 0;
      if (labelLayerEl) labelLayerEl.innerHTML = '';
      if (leaderSvgEl) leaderSvgEl.innerHTML = '';
    }
    function addLabel(tabKey, mesh, text, cls, meta, opts = {}) {
      const el = document.createElement('div');
      el.className = 'label-3d ' + (cls || '');
      el.textContent = text;
      labelLayerEl.appendChild(el);
      let lineEl = null, dotEl = null;
      if (!opts.noLeader && leaderSvgEl) {
        const ns = 'http://www.w3.org/2000/svg';
        lineEl = document.createElementNS(ns, 'line');
        lineEl.setAttribute('stroke', opts.lineCol || 'rgba(56,189,248,0.42)');
        lineEl.setAttribute('stroke-width', '1');
        dotEl = document.createElementNS(ns, 'circle');
        dotEl.setAttribute('r', '2.1');
        dotEl.setAttribute('fill', opts.lineCol || '#38bdf8');
        leaderSvgEl.appendChild(lineEl);
        leaderSvgEl.appendChild(dotEl);
      }
      const rec = {
        id: opts.nodeId || `lbl_${entries.length}`,
        tabKey,
        mesh,
        el,
        lineEl,
        dotEl,
        meta,
        baseLbl: text,
        dx: opts.dx || 0,
        dy: opts.dy || 0,
        yOffset: opts.yOffset || 0,
        anchorCfg: opts.anchorCfg || { ax: 0, ay: 0, az: 0, attach: 'bottom' },
        onClick: opts.onClick
      };
      entries.push(rec);
      makeLabelDraggable(tabKey, rec);
      return rec;
    }
    function tick() {
      const w = hostEl.clientWidth, h = hostEl.clientHeight;
      if (w <= 0 || h <= 0) return;
      if (labelLayerEl) {
        const curDist = Math.max(4, camera.position.distanceTo(targetVec));
        const zoomRatio = Math.pow(refDist / curDist, 0.74);
        const clampedZoom = Math.max(0.84, Math.min(2.25, zoomRatio));
        labelLayerEl.style.setProperty('--lbl-zoom', clampedZoom.toFixed(3));
      }
      for (const l of entries) {
        if (!isObjVisible(l.mesh)) {
          l.el.style.display = 'none';
          if (l.lineEl) l.lineEl.style.display = 'none';
          if (l.dotEl) l.dotEl.style.display = 'none';
          continue;
        }
        l.mesh.getWorldPosition(pv);
        pv.y += (l.yOffset || 0);
        pv.project(camera);
        if (pv.z > 1) {
          l.el.style.display = 'none';
          if (l.lineEl) l.lineEl.style.display = 'none';
          if (l.dotEl) l.dotEl.style.display = 'none';
          continue;
        }
        l.el.style.display = 'block';
        const sx = (pv.x * 0.5 + 0.5) * w + (l.dx || 0);
        const sy = (-pv.y * 0.5 + 0.5) * h + (l.dy || 0);
        l.el.style.left = sx + 'px';
        l.el.style.top = sy + 'px';
        if (l.lineEl && l.dotEl) {
          l.mesh.getWorldPosition(ap);
          ap.x += (l.anchorCfg.ax || 0);
          ap.y += (l.anchorCfg.ay || 0);
          ap.z += (l.anchorCfg.az || 0);
          ap.project(camera);
          const ax = (ap.x * 0.5 + 0.5) * w;
          const ay = (-ap.y * 0.5 + 0.5) * h;
          l.lineEl.style.display = 'block';
          l.dotEl.style.display = 'block';
          l.lineEl.setAttribute('x1', sx.toFixed(1));
          l.lineEl.setAttribute('y1', sy.toFixed(1));
          l.lineEl.setAttribute('x2', ax.toFixed(1));
          l.lineEl.setAttribute('y2', ay.toFixed(1));
          l.dotEl.setAttribute('cx', ax.toFixed(1));
          l.dotEl.setAttribute('cy', ay.toFixed(1));
        }
      }
    }
    return { entries, clear, addLabel, tick, setRefDist };
  }

  function projectShellCardRect(hostEl, shellCardEl, overlayEl, shellMesh, camera, shellDims) {
    if (!shellCardEl || !shellMesh || !isObjVisible(shellMesh)) {
      if (shellCardEl) shellCardEl.style.display = 'none';
      return;
    }
    const w = hostEl.clientWidth, h = hostEl.clientHeight;
    if (w <= 0 || h <= 0) return;
    const d = shellDims || { w: 12.6, h: 24.4, d: 0.66 };
    const pC = new THREE.Vector3(), pLT = new THREE.Vector3(), pRB = new THREE.Vector3();
    shellMesh.getWorldPosition(pC);
    const zf = pC.z + d.d * 0.5 + 0.08;
    pLT.set(pC.x - d.w * 0.5, pC.y + d.h * 0.5, zf).project(camera);
    pRB.set(pC.x + d.w * 0.5, pC.y - d.h * 0.5, zf).project(camera);
    pC.z = zf;
    pC.project(camera);
    if (pC.z > 1) { shellCardEl.style.display = 'none'; return; }

    const sx = (pC.x * 0.5 + 0.5) * w;
    const sy = (-pC.y * 0.5 + 0.5) * h;
    const projW = Math.abs((pRB.x - pLT.x) * 0.5 * w);
    const projH = Math.abs((pLT.y - pRB.y) * 0.5 * h);
    const cardW = Math.max(150, Math.min(248, Math.round(projW)));
    const P = window.CodeExplainer3DPrefabs;
    const bounds = P && P.computeSafeShellBounds
      ? P.computeSafeShellBounds(hostEl, shellCardEl, overlayEl)
      : { minTop: 158, maxBot: h - 14 };
    const maxAvailH = Math.max(140, bounds.maxBot - bounds.minTop);
    const cardH = Math.max(150, Math.min(maxAvailH, Math.round(projH * 1.15)));
    const cy = Math.round(Math.max(bounds.minTop + cardH * 0.5, Math.min(bounds.maxBot - cardH * 0.5, sy)));
    const cx = Math.round(Math.max(cardW * 0.5 + 6, Math.min(w - cardW * 0.5 - 6, sx)));

    shellCardEl.classList.toggle('compact', cardH < 245);
    shellCardEl.style.display = 'flex';
    shellCardEl.style.left = cx + 'px';
    shellCardEl.style.top = cy + 'px';
    shellCardEl.style.width = cardW + 'px';
    shellCardEl.style.height = cardH + 'px';
  }

  function registerTabController(n, ctrl) {
    tabControllers[n] = ctrl;
  }

  function animate() {
    requestAnimationFrame(animate);
    const modal = document.getElementById('cdev-modal');
    if (modal && modal.classList.contains('open') && modalBooted && mRen) {
      mCtrl.update();
      const host = document.getElementById('cdev-modal-canvas');
      const w = host.clientWidth, h = host.clientHeight;
      const mv = new THREE.Vector3();
      mLabels.forEach(l => {
        l.mesh.getWorldPosition(mv);
        mv.y += 1.05;
        mv.project(mCam);
        l.el.style.display = mv.z > 1 ? 'none' : 'block';
        l.el.style.left = ((mv.x * 0.5 + 0.5) * w) + 'px';
        l.el.style.top = ((-mv.y * 0.5 + 0.5) * h) + 'px';
      });
      mRen.render(mScene, mCam);
    }

    if (activeTab <= 4) {
      const ctrl = tabControllers[activeTab];
      if (ctrl && typeof ctrl.tick === 'function') ctrl.tick();
    } else if (activeTab === 5 && window._t5TickFrame) {
      window._t5TickFrame();
    } else if (activeTab === 6 && window._t6TickFrame) {
      window._t6TickFrame();
    } else if (activeTab === 7 && window._t7TickFrame) {
      window._t7TickFrame();
    }
  }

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

  window.LIBDEC24_APP = {
    registerTabController,
    inspectMeta,
    showNodeTooltip,
    hideNodeTooltip,
    positionTooltipRect,
    openCdevModal,
    closeCdevModal,
    createStageProjector,
    projectShellCardRect,
    switchSceneTab,
    getActiveTab: () => activeTab,
    startLoop: animate
  };
})();
