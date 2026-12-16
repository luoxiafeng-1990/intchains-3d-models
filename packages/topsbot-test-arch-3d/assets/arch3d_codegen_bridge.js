/* ============================================================================
 * arch3d_codegen_bridge.js — Six-Link 3D Architecture Design <-> Code Output Engine
 * Self-contained UMD plugin for code-explainer-3d 7-Tab workbenches.
 * Enables:
 *   1. Inspecting live Architecture IR (Structs, Modules, Call Chains, Build Tree)
 *   2. Designing/editing new 3D Structs & Modules directly inside the 3D workbench
 *      (live-updating Tab 5 StructTower3D and Tab 7 FileFunctionWorkbench3D)
 *   3. Compiling the designed 3D architecture back into C/C++/Python source files,
 *      headers, Makefile/CMakeLists, and canonical .arch3d.json blueprints.
 * ============================================================================ */
(function (global) {
  'use strict';

  const STORAGE_PREFIX = 'arch3d_design_delta_v1:';
  const MODAL_ID = 'arch3d-codegen-modal';
  const STYLE_ID = 'arch3d-codegen-style';

  function storageKey() {
    return STORAGE_PREFIX + (global.location ? global.location.pathname : 'default');
  }

  function escHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function sanitizeIdent(raw, fallback) {
    const cleaned = String(raw || '').replace(/[^A-Za-z0-9_]/g, '_').replace(/^(\d)/, '_$1');
    return cleaned || fallback || 'item';
  }

  function loadDelta() {
    try {
      const raw = global.localStorage ? global.localStorage.getItem(storageKey()) : null;
      return raw ? JSON.parse(raw) : { structs: {}, files: [] };
    } catch (_) {
      return { structs: {}, files: [] };
    }
  }

  function saveDelta(delta) {
    try {
      if (global.localStorage) global.localStorage.setItem(storageKey(), JSON.stringify(delta));
    } catch (_) {}
  }

  function detectBuildTree() {
    const cands = [
      global.MAKEFILE_BUILD_TREE,
      global.MAKEFILE_BUILD_TREE_DATA,
      global.ARCH_MAKEFILE_TREE,
      global.PROJECT_MAKEFILE_TREE,
      global.LIBDEC24_MAKEFILE_DATA,
      global.LIBENC24_MAKEFILE_DATA,
      global.VIPLITE_MAKEFILE_DATA,
      global.UNIFY9200_MAKEFILE_DATA,
      global.TPS_MAKEFILE_TREE_DATA
    ];
    for (const c of cands) {
      if (c) return c;
    }
    return null;
  }

  function normalizeStructList() {
    const db = global.PROJECT_STRUCT_DB || {};
    return Object.entries(db).map(([id, def]) => ({
      id,
      name: def.name || ('struct ' + id),
      cat: def.cat || 'core',
      loc: def.loc || '',
      role: def.role || '',
      fields: (def.fields || []).map(f => ({
        name: f.name || '',
        type: f.type || '',
        decl: f.decl || '',
        val: f.val || '',
        sub: f.sub || null,
        key: !!f.key,
        note: f.note || ''
      }))
    }));
  }

  function normalizeFileList() {
    const files = global.TAB7_WORKBENCH_FILES || [];
    const funcs = global.TAB7_FUNC_SOURCES || {};
    return files.map(f => {
      const chains = {};
      Object.entries(f.chains || {}).forEach(([cid, ch]) => {
        chains[cid] = {
          id: cid,
          title: ch.title || '',
          origin: ch.origin || { kind: f.isKernel ? 'kernel_internal' : 'userspace_sdk_chain' },
          mounts: ch.mounts || f.mounts || [],
          nodes: ch.nodes || [],
          arrows: ch.arrows || [],
          beats: (ch.beats || []).map(b => {
            const srcRec = b.funcKey && funcs[b.funcKey] ? funcs[b.funcKey] : null;
            return {
              func: b.func || '',
              funcKey: b.funcKey || '',
              label: b.label || '',
              hl: b.hl || [],
              note: b.note || '',
              callerBridge: b.callerBridge || '',
              lines: srcRec && Array.isArray(srcRec.lines) ? srcRec.lines : [],
              callees: srcRec && Array.isArray(srcRec.callees) ? srcRec.callees : [],
              shell: b.modelState && b.modelState.shell ? b.modelState.shell : null,
              structs: b.modelState && b.modelState.structs ? b.modelState.structs : []
            };
          })
        };
      });
      return {
        id: f.id,
        path: f.path || f.name || f.id,
        name: f.name || f.title || f.id,
        pkg: f.pkg || 'core',
        prov: f.prov || 'upstream',
        isKernel: !!f.isKernel,
        lang: f.lang || (String(f.path || '').endsWith('.py') ? 'python' : (String(f.path || '').match(/\.(hpp|cpp|cc)$/) ? 'cpp' : 'c')),
        desc: f.desc || '',
        mounts: f.mounts || [],
        outline: f.outline || [],
        chains
      };
    });
  }

  function buildArchitectureIR() {
    return {
      schema: 'arch3d.blueprint.v1',
      title: (document.title || 'Project 3D Architecture').trim(),
      exportedAt: new Date().toISOString(),
      sourcePage: global.location ? global.location.href : '',
      summary: {
        structCount: Object.keys(global.PROJECT_STRUCT_DB || {}).length,
        moduleFileCount: (global.TAB7_WORKBENCH_FILES || []).length,
        funcCount: Object.keys(global.TAB7_FUNC_SOURCES || {}).length
      },
      structs: normalizeStructList(),
      modules: normalizeFileList(),
      buildTree: detectBuildTree()
    };
  }

  function guessLangForStruct(st) {
    const loc = String(st.loc || '') + ' ' + String(st.name || '');
    if (loc.includes('.hpp') || loc.includes('.cpp') || loc.includes('class ') || loc.includes('std::')) return 'cpp';
    return 'c';
  }

  function emitStructHeader(st) {
    const lang = guessLangForStruct(st);
    const idSym = sanitizeIdent(st.id, 'Struct');
    const guard = idSym.toUpperCase() + '_H';
    const rawName = String(st.name || ('struct ' + idSym)).replace(/\[.*?\]/g, '').trim();
    const isClass = rawName.startsWith('class ');
    const cand = rawName.replace(/^(struct|class|enum|typedef)\s+/, '').split(/[:{\s—\-(]/)[0];
    const typeName = sanitizeIdent(/^[A-Za-z_][A-Za-z0-9_:]*$/.test(cand) ? cand : idSym, idSym);
    const inheritance = (rawName.includes(':') && /^[A-Za-z0-9_:\s,<>]+$/.test(rawName.split(':')[1] || '')) ? (' :' + rawName.split(':').slice(1).join(':')) : '';
    const deps = Array.from(new Set((st.fields || []).map(f => f.sub).filter(Boolean)));

    const lines = [
      `/* Auto-generated from 3D StructTower3D & Struct2ColCard3D blueprint */`,
      `/* Source coordinate: ${st.loc || 'designed-in-3d'} */`,
      lang === 'cpp' ? `#pragma once` : `#ifndef ${guard}\n#define ${guard}`,
      ''
    ];
    if (lang === 'c') {
      lines.push(`#include <linux/types.h>`, `#include <stddef.h>`, '');
    } else {
      lines.push(`#include <cstdint>`, `#include <string>`, `#include <vector>`, '');
    }
    deps.forEach(dep => {
      lines.push(`/* Sub-struct reference in 3D tower: ${dep} */`);
    });
    if (deps.length) lines.push('');
    lines.push(`/**`);
    lines.push(` * ${st.role || '3D Architecture Component'}`);
    lines.push(` */`);
    lines.push(`${isClass ? 'class' : 'struct'} ${typeName}${inheritance} {`);
    if (isClass) lines.push(`public:`);
    (st.fields || []).forEach(f => {
      const comment = f.note ? ` /* ${f.note.replace(/\*\//g, '* /')} */` : '';
      if (f.decl) {
        const cleanDecl = f.decl.trim().replace(/;+$/, '');
        lines.push(`    ${cleanDecl};${comment}`);
      } else {
        const ftype = (f.type || (lang === 'cpp' ? 'std::string' : 'void *')).trim();
        const fname = sanitizeIdent(f.name || 'field');
        const defVal = (lang === 'cpp' && f.val && !f.val.includes('...') && /^[A-Za-z0-9_."'\-]+$/.test(f.val)) ? ` = ${f.val}` : '';
        const sep = ftype.endsWith('*') ? '' : ' ';
        lines.push(`    ${ftype}${sep}${fname}${defVal};${comment}`);
      }
    });
    lines.push(`};`, '');
    if (lang === 'c') lines.push(`#endif /* ${guard} */`);
    return { path: `include/${typeName}.${lang === 'cpp' ? 'hpp' : 'h'}`, lang, content: lines.join('\n') };
  }

  function emitModuleSource(mod, ir) {
    const lang = mod.lang || 'c';
    const chains = Object.values(mod.chains || {});
    const isPy = lang === 'python';
    const cmt = isPy ? '#' : '//';
    const out = [
      `${cmt} Auto-generated from 3D FileFunctionWorkbench3D (${mod.path})`,
      `${cmt} Provenance: ${mod.prov} | Package: ${mod.pkg}`,
      `${cmt} Responsibility: ${mod.desc || 'Designed in 3D Workbench'}`,
      ''
    ];
    if (!isPy) {
      if (lang === 'cpp') {
        out.push(`#include <iostream>`, `#include <string>`, `#include <vector>`, '');
      } else {
        out.push(mod.isKernel ? `#include <linux/module.h>\n#include <linux/kernel.h>\n#include <linux/errno.h>\n` : `#include <errno.h>\n#include <stdint.h>\n#include <stddef.h>\n`);
      }
    } else {
      out.push(`import logging`, `from typing import Any, Dict, List`, '', `log = logging.getLogger(__name__)`, '');
    }

    const seenFns = new Set();
    chains.forEach(ch => {
      const okind = (ch.origin && ch.origin.kind) || 'internal';
      const origSum = (ch.origin && ch.origin.summary) || '';
      out.push(`${cmt} === Call Chain [${okind}]: ${ch.title || ch.id} ===`);
      if (origSum) out.push(`${cmt} Upstream Origin / Caller-Variable Bridge: ${origSum}`);
      if (ch.mounts && ch.mounts.length) out.push(`${cmt} Active 3D Subsystems: ${ch.mounts.join(', ')}`);

      // Group beats by function name
      const byFn = new Map();
      (ch.beats || []).forEach((b, idx) => {
        const fn = sanitizeIdent((b.func || 'step_' + idx).split('(')[0].replace(/[:.]/g, '_'), 'fn_' + idx);
        if (!byFn.has(fn)) byFn.set(fn, []);
        byFn.get(fn).push({ beatIdx: idx, beat: b });
      });

      byFn.forEach((items, fn) => {
        if (seenFns.has(fn)) return;
        seenFns.add(fn);
        const origFnName = (items[0].beat.func || fn).trim();
        if (isPy) {
          out.push(`def ${fn}(ctx: Dict[str, Any]) -> int:`);
          out.push(`    """3D Chain ${ch.id} (${okind}): ${origFnName}"""`);
          items.forEach(({ beatIdx, beat }) => {
            out.push(`    # Beat ${beatIdx + 1}: ${beat.label || ''} — ${beat.note || ''}`);
            if (beat.callerBridge) out.push(`    # Caller-Variable Bridge: ${beat.callerBridge}`);
            if (beat.lines && beat.lines.length) {
              const snippet = beat.lines.slice(0, 6).map(x => Array.isArray(x) ? x[1] : String(x));
              snippet.forEach(ln => {
                const trimmed = ln.trim();
                if (trimmed && !trimmed.startsWith('def ') && !trimmed.startsWith('#')) {
                  out.push(`    # [ref] ${trimmed}`);
                }
              });
            }
          });
          out.push(`    return 0`, '');
        } else {
          const retType = lang === 'cpp' ? 'int' : 'int';
          out.push(`${cmt} Original symbol: ${origFnName}`);
          out.push(`${retType} ${fn}(void *ctx)`);
          out.push(`{`);
          out.push(`    if (!ctx) return -EINVAL;`);
          items.forEach(({ beatIdx, beat }) => {
            out.push(`    /* Beat ${beatIdx + 1}: ${beat.label || ''} — ${beat.note || ''} */`);
            if (beat.callerBridge) out.push(`    /* Caller-Variable Bridge: ${beat.callerBridge} */`);
            if (beat.structs && beat.structs.length) {
              beat.structs.forEach(s => {
                out.push(`    /* Touching 3D struct: ${s.structId || ''} (${s.varLabel || ''}) [${(s.highlightFields || []).join(', ')}] */`);
              });
            }
            if (beat.shell && (beat.shell.dev || beat.shell.sys || beat.shell.proc)) {
              const paths = [].concat(beat.shell.dev || [], beat.shell.sys || [], beat.shell.proc || []).slice(0, 4);
              if (paths.length) out.push(`    /* OS / Runtime state delta: ${paths.join(' | ')} */`);
            }
            if (beat.lines && beat.lines.length) {
              beat.lines.slice(0, 6).forEach(x => {
                const text = Array.isArray(x) ? x[1] : String(x);
                if (text.trim()) out.push(`    /* src: ${text.trim().replace(/\*\//g, '* /')} */`);
              });
            }
          });
          out.push(`    return 0;`);
          out.push(`}`, '');
        }
      });
    });

    if (seenFns.size === 0) {
      out.push(isPy ? `def init_module() -> int:\n    return 0\n` : `int init_module(void) { return 0; }\n`);
    }
    return { path: mod.path, lang, content: out.join('\n') };
  }

  function emitBuildSpec(ir) {
    const kMods = ir.modules.filter(m => m.isKernel).map(m => m.path);
    const uMods = ir.modules.filter(m => !m.isKernel).map(m => m.path);
    const lines = [
      `# Auto-generated Build Specification from 3D Blueprint (${ir.title})`,
      `# Matches Tab 6 Build Tree & Tab 7 Modules`,
      ''
    ];
    if (kMods.length) {
      lines.push(`# --- Kernel Objects (Kbuild) ---`);
      kMods.forEach(p => {
        const obj = p.replace(/\.c$/, '.o');
        lines.push(`obj-y += ${obj}`);
      });
      lines.push('');
    }
    if (uMods.length) {
      lines.push(`# --- Userspace / SDK Targets (CMake) ---`);
      lines.push(`cmake_minimum_required(VERSION 3.16)`);
      lines.push(`project(arch3d_generated LANGUAGES C CXX)`);
      lines.push(`include_directories(include)`);
      const ccFiles = uMods.filter(p => /\.(c|cpp|cc)$/.test(p));
      if (ccFiles.length) {
        lines.push(`add_library(arch3d_core OBJECT`);
        ccFiles.forEach(p => lines.push(`    ${p}`));
        lines.push(`)`);
      }
      const pyFiles = uMods.filter(p => p.endsWith('.py'));
      if (pyFiles.length) {
        lines.push(`# Python Probes/Tools: ${pyFiles.join(', ')}`);
      }
    }
    return { path: 'build/CMakeLists_and_Kbuild.txt', lang: 'cmake', content: lines.join('\n') };
  }

  function generateCodeBundle() {
    const ir = buildArchitectureIR();
    const byPath = new Map();
    const pushFile = f => {
      if (!f || !f.path) return;
      if (byPath.has(f.path)) {
        const prev = byPath.get(f.path);
        if (f.content && !prev.content.includes(f.content)) prev.content += '\n\n' + f.content;
      } else {
        byPath.set(f.path, Object.assign({}, f));
      }
    };
    ir.structs.forEach(st => pushFile(emitStructHeader(st)));
    ir.modules.forEach(mod => pushFile(emitModuleSource(mod, ir)));
    pushFile(emitBuildSpec(ir));
    pushFile({ path: 'blueprint.arch3d.json', lang: 'json', content: JSON.stringify(ir, null, 2) });
    return { ir, files: Array.from(byPath.values()) };
  }

  function applyCustomDeltaToRuntime(delta) {
    if (!delta) return;
    global.PROJECT_STRUCT_DB = global.PROJECT_STRUCT_DB || {};
    Object.entries(delta.structs || {}).forEach(([id, st]) => {
      global.PROJECT_STRUCT_DB[id] = st;
    });

    global.TAB7_WORKBENCH_FILES = global.TAB7_WORKBENCH_FILES || [];
    global.TAB7_FUNC_SOURCES = global.TAB7_FUNC_SOURCES || {};
    (delta.files || []).forEach(f => {
      if (f._funcSources) {
        Object.entries(f._funcSources).forEach(([fk, rec]) => {
          global.TAB7_FUNC_SOURCES[fk] = rec;
        });
      }
      const cleanFile = Object.assign({}, f);
      delete cleanFile._funcSources;
      const idx = global.TAB7_WORKBENCH_FILES.findIndex(x => x.id === cleanFile.id);
      if (idx >= 0) global.TAB7_WORKBENCH_FILES[idx] = cleanFile;
      else global.TAB7_WORKBENCH_FILES.push(cleanFile);
    });
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = `
      #${MODAL_ID} { position: fixed; inset: 0; z-index: 260; background: rgba(2, 6, 23, 0.86); backdrop-filter: blur(8px); display: none; align-items: center; justify-content: center; padding: 18px; }
      #${MODAL_ID}.open { display: flex; }
      .a3d-card { width: min(1160px, 95vw); height: min(86vh, 840px); background: #091120; border: 1.5px solid #38bdf8; border-radius: 12px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 22px 64px rgba(0,0,0,0.8); color: #e2e8f0; font-family: system-ui, -apple-system, "Noto Sans SC", sans-serif; }
      .a3d-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 14px; background: linear-gradient(90deg, #0b162b, #0f1f3a); border-bottom: 1px solid #1e3a5f; }
      .a3d-head h3 { margin: 0; font-size: 14px; color: #f8fafc; display: flex; align-items: center; gap: 8px; }
      .a3d-badge { font-size: 10.5px; padding: 2px 8px; border-radius: 99px; background: rgba(16,185,129,0.16); color: #34d399; border: 1px solid rgba(16,185,129,0.45); font-weight: 700; }
      .a3d-tabs { display: flex; gap: 6px; padding: 8px 14px; background: #070e1b; border-bottom: 1px solid #1e293b; flex-wrap: wrap; }
      .a3d-tab { background: #132036; border: 1px solid #334155; color: #cbd5e1; border-radius: 6px; padding: 5px 11px; font-size: 11.5px; font-weight: 700; cursor: pointer; }
      .a3d-tab.active { background: #0284c7; border-color: #38bdf8; color: #fff; }
      .a3d-body { flex: 1; min-height: 0; overflow: hidden; display: flex; }
      .a3d-pane { display: none; width: 100%; height: 100%; overflow: auto; padding: 14px; gap: 12px; }
      .a3d-pane.active { display: flex; flex-direction: column; }
      .a3d-pane.split.active { display: grid; grid-template-columns: 310px 1fr; flex-direction: row; }
      .a3d-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
      .a3d-fld { display: flex; flex-direction: column; gap: 4px; font-size: 11.5px; color: #cbd5e1; }
      .a3d-fld label { font-weight: 700; color: #7dd3fc; font-size: 11px; }
      .a3d-fld input, .a3d-fld select, .a3d-fld textarea { background: #030712; border: 1px solid #334155; border-radius: 6px; color: #f8fafc; padding: 6px 8px; font-family: ui-monospace, monospace; font-size: 11.5px; }
      .a3d-fld textarea { min-height: 115px; resize: vertical; line-height: 1.45; }
      .a3d-btn { background: #0ea5e9; border: 1px solid #38bdf8; color: #fff; border-radius: 6px; padding: 6px 12px; font-size: 11.5px; font-weight: 700; cursor: pointer; }
      .a3d-btn.sec { background: #1e293b; border-color: #475569; color: #e2e8f0; }
      .a3d-btn.green { background: #059669; border-color: #34d399; }
      .a3d-filelist { display: flex; flex-direction: column; gap: 4px; overflow-y: auto; border-right: 1px solid #1e293b; padding-right: 10px; }
      .a3d-fitem { text-align: left; background: #0f172a; border: 1px solid #1e293b; color: #cbd5e1; padding: 6px 8px; border-radius: 6px; font-family: ui-monospace, monospace; font-size: 11px; cursor: pointer; }
      .a3d-fitem.active { border-color: #38bdf8; background: rgba(14,165,233,0.2); color: #fff; font-weight: 700; }
      .a3d-codebox { flex: 1; background: #020617; border: 1px solid #1e293b; border-radius: 8px; padding: 10px 12px; font-family: ui-monospace, monospace; font-size: 11.5px; line-height: 1.5; color: #a7f3d0; overflow: auto; white-space: pre-wrap; overflow-wrap: anywhere; }
      .a3d-trigger-btn { width: auto !important; flex-shrink: 0 !important; display: inline-flex !important; align-items: center; gap: 4px; background: linear-gradient(135deg, #059669, #0284c7) !important; border: 1px solid #34d399 !important; color: #fff !important; font-weight: 800 !important; padding: 4px 10px !important; border-radius: 6px !important; font-size: 11px !important; cursor: pointer; white-space: nowrap; }
    `;
    document.head.appendChild(st);
  }

  function downloadText(filename, text) {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 300);
  }

  function createModal() {
    if (document.getElementById(MODAL_ID)) return document.getElementById(MODAL_ID);
    const modal = document.createElement('div');
    modal.id = MODAL_ID;
    modal.innerHTML = `
      <div class="a3d-card">
        <div class="a3d-head">
          <h3>🏗 Six-Link 3D 架构设计 ↔ 反生成源码工作台 <span class="a3d-badge">Blueprint → Code</span></h3>
          <div style="display:flex;gap:6px;align-items:center;">
            <span id="a3d-status-msg" style="font-size:11px;color:#34d399;"></span>
            <button type="button" class="a3d-btn sec" id="a3d-close-btn">✕ 关闭</button>
          </div>
        </div>
        <div class="a3d-tabs">
          <button type="button" class="a3d-tab active" data-a3dpane="codegen">📤 1. 从 3D 模型导出源码 &amp; 架构蓝图</button>
          <button type="button" class="a3d-tab" data-a3dpane="struct">🧱 2. 设计 3D 结构体 (同步 Tab 5)</button>
          <button type="button" class="a3d-tab" data-a3dpane="module">🧩 3. 设计 3D 模块与调用链 (同步 Tab 7)</button>
        </div>
        <div class="a3d-body">
          <div class="a3d-pane split active" data-a3dpane="codegen">
            <div style="display:flex;flex-direction:column;gap:8px;min-height:0;">
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="a3d-btn green" id="a3d-dl-ir">⬇ 导出 .arch3d.json</button>
                <button type="button" class="a3d-btn" id="a3d-copy-file">📋 复制当前源码</button>
                <button type="button" class="a3d-btn sec" id="a3d-dl-file">⬇ 下载当前文件</button>
              </div>
              <div style="font-size:11px;color:#94a3b8;line-height:1.45;">
                配合 CLI 生成完整目录树：<br/>
                <code style="color:#7dd3fc;">python3 ~/.gemini/config/skills/code-explainer-3d/scripts/arch3d_to_code.py blueprint.arch3d.json --out-dir ./gen_src</code>
              </div>
              <div class="a3d-filelist" id="a3d-filelist"></div>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;min-width:0;min-height:0;">
              <div id="a3d-cur-path" style="font-family:ui-monospace,monospace;font-size:11.5px;color:#fbbf24;font-weight:700;"></div>
              <pre class="a3d-codebox" id="a3d-code-preview"></pre>
            </div>
          </div>

          <div class="a3d-pane" data-a3dpane="struct">
            <div class="a3d-grid2">
              <div class="a3d-fld"><label>结构体 ID / 符号名</label><input id="a3d-st-id" value="ArchPipelineCtx" /></div>
              <div class="a3d-fld"><label>完整声明 (struct / class)</label><input id="a3d-st-name" value="struct ArchPipelineCtx" /></div>
              <div class="a3d-fld"><label>目标头文件坐标 (file:line)</label><input id="a3d-st-loc" value="include/ArchPipelineCtx.hpp:12" /></div>
              <div class="a3d-fld"><label>职责说明 (写入代码注释 &amp; 3D 卡片)</label><input id="a3d-st-role" value="在 3D 架构图中新设计的流水线上下文，携带输入句柄与硬件状态机。" /></div>
            </div>
            <div class="a3d-fld" style="flex:1;">
              <label>成员列表 (每行一条：类型 | 成员名 | 默认示例值 | 子结构体ID(可空) | 注释)</label>
              <textarea id="a3d-st-fields">int | channel_id | 0 | | 通道编号
uint64_t | phys_base | 0x0000_0001_0000_0000 | | DDR 连续物理基址
struct dma_heap * | heap_ref | NULL | dma_heap | 关联内存池对象</textarea>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="a3d-btn green" id="a3d-save-struct">✅ 写入 3D 模型并在 Tab 5 渲染 + 反生成头文件</button>
            </div>
          </div>

          <div class="a3d-pane" data-a3dpane="module">
            <div class="a3d-grid2">
              <div class="a3d-fld"><label>模块目标路径 (决定导出文件路径与语言)</label><input id="a3d-mod-path" value="src/arch_pipeline_stage.cpp" /></div>
              <div class="a3d-fld"><label>触发起源 originKind</label>
                <select id="a3d-mod-origin">
                  <option value="userspace_sdk_chain">userspace_sdk_chain (SDK/用户态调用树)</option>
                  <option value="kernel_initcall">kernel_initcall (内核启动注册)</option>
                  <option value="kernel_bus_probe">kernel_bus_probe (平台设备 probe)</option>
                  <option value="kernel_irq">kernel_irq (硬中断/ISR 唤醒)</option>
                  <option value="kernel_internal">kernel_internal (内核子系统内部)</option>
                </select>
              </div>
              <div class="a3d-fld"><label>所属模块包名 / 编译目标</label><input id="a3d-mod-pkg" value="arch_core" /></div>
              <div class="a3d-fld"><label>主函数名与传值桥说明 (Caller-Variable Bridge)</label><input id="a3d-mod-fn" value="execute_pipeline_stage" /></div>
            </div>
            <div class="a3d-fld" style="flex:1;">
              <label>分拍逻辑节拍 JSON (beats: 每拍 label / note / callerBridge / mounts / shellPaths)</label>
              <textarea id="a3d-mod-beats">[
  { "label": "B0: 校验配置与分配上下文", "note": "初始化输入输出缓冲队列与通道句柄", "callerBridge": "ctx->channel_id -> downstream_submit()", "mounts": ["struct", "shell"], "shell": { "dev": ["+ /dev/arch_pipe0"], "sys": ["+ /sys/class/arch/pipe0"], "proc": [] } },
  { "label": "B1: 提交任务并同步结果", "note": "写入物理地址并等待完成回调", "callerBridge": "ctx->phys_base -> reg_addr_lsb/msb", "mounts": ["struct", "shell"], "shell": { "dev": ["/dev/arch_pipe0"], "sys": ["~ state=DONE"], "proc": ["+ /proc/self/fd/4 -> anon:arch"] } }
]</textarea>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="a3d-btn green" id="a3d-save-mod">✅ 写入 3D 工作台并在 Tab 7 推演 + 反生成源码</button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    let activeBundle = null;
    let selectedIdx = 0;

    function refreshCodegenView() {
      activeBundle = generateCodeBundle();
      const listEl = modal.querySelector('#a3d-filelist');
      listEl.innerHTML = activeBundle.files.map((f, i) =>
        `<button type="button" class="a3d-fitem ${i === selectedIdx ? 'active' : ''}" data-idx="${i}">[${escHtml(f.lang)}] ${escHtml(f.path)}</button>`
      ).join('');
      const f = activeBundle.files[selectedIdx] || activeBundle.files[0];
      modal.querySelector('#a3d-cur-path').textContent = `${f.path}  (${activeBundle.ir.summary.structCount} structs · ${activeBundle.ir.summary.moduleFileCount} modules)`;
      modal.querySelector('#a3d-code-preview').textContent = f.content;
      listEl.querySelectorAll('.a3d-fitem').forEach(btn => {
        btn.onclick = () => { selectedIdx = parseInt(btn.dataset.idx, 10) || 0; refreshCodegenView(); };
      });
    }

    modal.querySelector('#a3d-close-btn').onclick = () => modal.classList.remove('open');
    modal.addEventListener('click', ev => { if (ev.target === modal) modal.classList.remove('open'); });

    modal.querySelectorAll('.a3d-tab').forEach(tbtn => {
      tbtn.onclick = () => {
        const key = tbtn.dataset.a3dpane;
        modal.querySelectorAll('.a3d-tab').forEach(x => x.classList.toggle('active', x.dataset.a3dpane === key));
        modal.querySelectorAll('.a3d-pane').forEach(x => x.classList.toggle('active', x.dataset.a3dpane === key));
        if (key === 'codegen') refreshCodegenView();
      };
    });

    modal.querySelector('#a3d-dl-ir').onclick = () => {
      refreshCodegenView();
      downloadText('blueprint.arch3d.json', JSON.stringify(activeBundle.ir, null, 2));
      modal.querySelector('#a3d-status-msg').textContent = '已导出 blueprint.arch3d.json';
    };
    modal.querySelector('#a3d-copy-file').onclick = async () => {
      if (!activeBundle) refreshCodegenView();
      const f = activeBundle.files[selectedIdx] || activeBundle.files[0];
      try { await navigator.clipboard.writeText(f.content); modal.querySelector('#a3d-status-msg').textContent = '已复制: ' + f.path; }
      catch (_) { modal.querySelector('#a3d-status-msg').textContent = '剪贴板受限，请直接用下载按钮'; }
    };
    modal.querySelector('#a3d-dl-file').onclick = () => {
      if (!activeBundle) refreshCodegenView();
      const f = activeBundle.files[selectedIdx] || activeBundle.files[0];
      downloadText(f.path.split('/').pop(), f.content);
    };

    modal.querySelector('#a3d-save-struct').onclick = () => {
      const id = sanitizeIdent(modal.querySelector('#a3d-st-id').value, 'CustomStruct');
      const name = modal.querySelector('#a3d-st-name').value.trim() || ('struct ' + id);
      const loc = modal.querySelector('#a3d-st-loc').value.trim();
      const role = modal.querySelector('#a3d-st-role').value.trim();
      const fields = modal.querySelector('#a3d-st-fields').value.split('\n').map(l => l.trim()).filter(Boolean).map(line => {
        const parts = line.split('|').map(x => x.trim());
        const subVal = parts[3] || null;
        return {
          type: parts[0] || 'int',
          name: parts[1] || 'field',
          val: parts[2] || '',
          sub: subVal || undefined,
          key: !!subVal,
          note: parts[4] || ''
        };
      });
      const structDef = { name, cat: 'all', loc, role, fields };
      const delta = loadDelta();
      delta.structs[id] = structDef;
      saveDelta(delta);
      applyCustomDeltaToRuntime(delta);
      modal.classList.remove('open');
      if (typeof global.switchSceneTab === 'function') global.switchSceneTab(5);
      setTimeout(() => {
        if (typeof global._t5OpenStructChain === 'function') global._t5OpenStructChain([id]);
      }, 120);
    };

    modal.querySelector('#a3d-save-mod').onclick = () => {
      const modPath = modal.querySelector('#a3d-mod-path').value.trim() || 'src/arch_new_module.cpp';
      const modId = sanitizeIdent(modPath.split('/').pop(), 'new_mod');
      const originKind = modal.querySelector('#a3d-mod-origin').value;
      const pkg = modal.querySelector('#a3d-mod-pkg').value.trim() || 'core';
      const fnName = sanitizeIdent(modal.querySelector('#a3d-mod-fn').value, 'run_stage');
      let beatsInput = [];
      try { beatsInput = JSON.parse(modal.querySelector('#a3d-mod-beats').value); }
      catch (e) { alert('Beats JSON 语法有误: ' + e.message); return; }

      const fnKey = `${modId}:${fnName}`;
      const isKernel = originKind.startsWith('kernel_');
      const lang = modPath.endsWith('.py') ? 'python' : (modPath.match(/\.(cpp|cc|hpp)$/) ? 'cpp' : 'c');
      const codeLines = [[1, `// ${modPath} :: ${fnName} (Designed in 3D Architect Studio)`]];
      beatsInput.forEach((b, idx) => {
        codeLines.push([idx + 2, `// [Beat ${idx + 1}] ${b.label || ''} :: ${b.callerBridge || b.note || ''}`]);
      });

      const chId = 'ch_' + modId;
      const chainObj = {
        id: chId,
        title: `${fnName}() · Architect Designed Chain`,
        mounts: ['struct', 'shell'],
        origin: {
          kind: originKind,
          hasUserspaceApp: originKind.startsWith('userspace_'),
          hasSoChain: false,
          headerLabel: isKernel ? '内核触发起源' : 'SDK/设计入口',
          summary: `${modPath} -> ${fnName}()`
        },
        nodes: beatsInput.map((b, i) => ({
          fn: b.label || ('Step ' + i),
          funcKey: fnKey,
          line: `${modPath}:${i + 2}`,
          sub: b.note || ''
        })),
        arrows: beatsInput.slice(1).map((_, i) => [i, i + 1, 'direct']),
        beats: beatsInput.map((b, i) => ({
          nodeIdx: i,
          activeNodeIdx: i,
          focus: [fnName + '_' + i],
          funcKey: fnKey,
          func: fnName,
          label: b.label || ('Beat ' + i),
          hl: [i + 2],
          note: b.note || '',
          callerBridge: b.callerBridge || '',
          mounts: b.mounts || ['struct', 'shell'],
          modelState: {
            structs: [{ structId: Object.keys(global.PROJECT_STRUCT_DB || {})[0] || '', varLabel: 'ctx' }],
            shell: Object.assign({ badge: `Beat ${i + 1}/${beatsInput.length}` }, b.shell || { dev: [], sys: [], proc: [] })
          }
        }))
      };

      const fileObj = {
        id: modId,
        path: modPath,
        shortName: modPath.split('/').pop() + ' [3D设计]',
        title: modPath.split('/').pop(),
        name: modPath.split('/').pop(),
        badge: '3D架构设计',
        pkg,
        prov: 'added',
        isKernel,
        lang,
        desc: `由 3D 架构工作台设计并可反生成源码：${fnName}()`,
        mounts: ['struct', 'shell'],
        outline: [{ fn: fnName, line: 2, chainId: chId, beatIdx: 0, kind: 'root' }],
        chains: { [chId]: chainObj },
        _funcSources: {
          [fnKey]: { path: modPath, fn: fnName, origin: chainObj.origin, callees: [], lines: codeLines }
        }
      };

      const delta = loadDelta();
      delta.files = (delta.files || []).filter(x => x.id !== fileObj.id);
      delta.files.push(fileObj);
      saveDelta(delta);
      applyCustomDeltaToRuntime(delta);
      modal.classList.remove('open');
      if (typeof global.switchSceneTab === 'function') global.switchSceneTab(7);
      setTimeout(() => {
        if (typeof global._t7SelectFile === 'function') global._t7SelectFile(fileObj.id);
      }, 150);
    };

    modal._refresh = refreshCodegenView;
    return modal;
  }

  function mountTriggerButton() {
    injectStyles();
    const delta = loadDelta();
    if ((delta.files && delta.files.length) || (delta.structs && Object.keys(delta.structs).length)) {
      applyCustomDeltaToRuntime(delta);
    }
    if (document.getElementById('btn-open-arch3d-studio')) return;
    const targetHosts = ['#top-actions', '#top-tabs', '#top-bar', 'header'];
    let host = null;
    for (const sel of targetHosts) {
      const el = document.querySelector(sel);
      if (el) { host = el; break; }
    }
    if (!host) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btn-open-arch3d-studio';
    btn.className = 'a3d-trigger-btn';
    btn.textContent = '🏗 3D设计↔代码';
    btn.title = '打开 Six-Link 3D 架构设计与反生成代码工作台';
    btn.onclick = () => {
      const m = createModal();
      m.classList.add('open');
      if (m._refresh) m._refresh();
    };
    host.appendChild(btn);
  }

  global.Arch3DCodegenBridge = {
    buildArchitectureIR,
    exportBlueprint: buildArchitectureIR,
    generateCodeBundle,
    openStudio: () => {
      const m = createModal();
      m.classList.add('open');
      if (m._refresh) m._refresh();
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountTriggerButton);
  } else {
    mountTriggerButton();
  }
})(typeof window !== 'undefined' ? window : globalThis);
