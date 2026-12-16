// libdec24_workbench_hooks.js — libdec24 Tab 7 Domain Profile, Callers & VCMD/MMU Object Extractor (for unified v42 tab7_workbench_3d.js)
(function () {
  'use strict';

  window.TAB7_DEFAULT_PROFILE = 'libdec24';
  window.TAB7_MID_LEGEND_LABEL = '中:VFS/misc10/Array';
  window.TAB7_PURE_DIR_HEADERS = ['/sys/class/misc/', '/sys/kernel/debug/vcmd/', '/proc/umap/vdec/'];

  const SO_LIB_META = {
    libtapipeline: {
      badge: 'libtapipeline.so',
      kind: 'so',
      loc: 'packages/taco-pipeline/lib/CMakeLists.txt:86,126',
      desc: '媒体流管线共享库 (taco-pipeline SHARED)，上层通过 taco_vdec_* / libdec24.so 串联解码输出与缓冲传递。'
    },
    libdec24: {
      badge: 'libdec24.so (TACO VDEC + DWL)',
      kind: 'so',
      loc: 'packages/libdec24/cmake/dec24.cmake:37 · software/ta_api/taco_vdec_chn_api.c · software/linux/dwl/dwl_linux.c',
      desc: 'libdec24 解码用户态共享库 (SHARED dec24)：TACO VDEC → Hevc/H264Dec → DWLInit open("/dev/hantrodec" + "/dev/mem")，output buffer 通过 libdmabufheap.so 分配/建 SubFD。'
    },
    libtacosys: {
      badge: 'libtacosys.so (taco_sys_api.c)',
      kind: 'bridge',
      loc: 'packages/taco-sys/CMakeLists.txt:35 · src/taco_sys_api.c',
      desc: 'TACO 系统接口包装库：协同 libdmabufheap.so 管理用户态缓冲池与物理地址句柄。'
    },
    libdmabufheap: {
      badge: 'libdmabufheap.so (BufferAllocator)',
      kind: 'bridge',
      loc: 'packages/libdmabufheap/CMakeLists.txt:35 · BufferAllocator.cpp:51,89,223,303',
      desc: 'DMA-Heap 用户态共享库 (dec24.cmake 链接)：DWL 分配/同步输出帧 DMA-BUF 及双 SubFD 拆分时调用（注：VCMD reg/cmdbuf/status 3×2MB 池由内核 hantrodec.ko 自管理，不走 dma_heap）。'
    }
  };
  window.TAB7_SO_LIB_META = SO_LIB_META;

  window.TAB7_CALLER_RESOLVER = function (fileObj, chain, activeFk) {
    const FUNCS = window.TAB7_FUNC_SOURCES || {};
    const AST_CALLERS_MAP = window.TAB7_AST_CALLERS || {};
    const srcRec = (activeFk && FUNCS[activeFk]) || null;
    const cid = (chain && chain.id) || '';
    const fid = (fileObj && fileObj.id) || '';
    const beatFks = new Set(((chain && chain.beats) || []).map(b => b.funcKey).filter(Boolean));

    const mkLib = (key, shortName, badgeOverride) => {
      const base = SO_LIB_META[key] || { badge: shortName, kind: 'so', loc: '', desc: '' };
      return {
        shortName,
        kind: base.kind,
        badge: badgeOverride || base.badge,
        loc: base.loc,
        desc: base.desc
      };
    };

    if (cid === 'ch_proc_umap' || fid === 'libdec24_umap_c' || fid === 'libdec24_proc_fs_c') {
      const fnNm = (srcRec && srcRec.fn) || '';
      const isInitOrExit = /init|exit/i.test(fnNm);
      if (isInitOrExit || fid === 'libdec24_proc_fs_c') {
        const callers = (fnNm && AST_CALLERS_MAP[fnNm]) || [];
        return {
          kind: callers.length ? 'kernel_internal' : 'standalone',
          hasUserspaceApp: false,
          hasSoChain: false,
          headerLabel: callers.length ? '内核AST调用方\n(无App · 实证)' : '独立导出函数\n(AST 0调用方)',
          summary: callers.length
            ? `${callers.join(' / ')} → ${fnNm}() (Clang AST 实证)`
            : `${fnNm || 'proc_libdec24_init'}() Clang AST 扫描 0 直接调用方 (EXPORT_SYMBOL / 独立接口)`,
          triggerSteps: [{
            lbl: callers.length ? `K0: ${callers[0].split(':')[1]}()` : 'K0: EXPORT_SYMBOL / 独立入口',
            depth: 0,
            loc: srcRec ? `${srcRec.file}:${srcRec.line}` : (fileObj ? fileObj.path : ''),
            desc: callers.length ? `由 ${callers.join(', ')} 直接调用。` : 'libdec24.mk 当前未从 hantrodec_probe() 调用 proc_libdec24_init()，实际 proc 由 libdec24_umap_init() 创建。'
          }],
          targetLabel: fnNm ? `${fnNm}()` : 'procfs'
        };
      }
      return {
        kind: 'userspace_to_kernel',
        hasUserspaceApp: true,
        hasSoChain: false,
        summary: '终端 cat → read("/proc/umap/vdec/...") → seq_read（直读 procfs，无 .so 中间链）',
        triggerSteps: [
          { lbl: 'U1: cat /proc/umap/vdec/*', depth: 0, loc: 'procfs VFS 入口 (无 libdec24.so)', desc: '命令行或监控脚本读取 /proc/umap/vdec/decode|pp 帧率与耗时统计。' },
          { lbl: 'U2: vfs_read → seq_read', depth: 1, loc: 'software/linux/subsys_driver/libdec24_umap.c', desc: '经 VFS proc_ops->seq_read 回调 umap show 函数。' }
        ],
        headLabel: 'H:/proc读取',
        libs: [],
        targetLabel: 'read("/proc/umap/vdec/{decode,pp}/frame_{rate,timing}")'
      };
    }

    if (srcRec && srcRec.origin && !beatFks.has(activeFk)) return srcRec.origin;
    if (chain && chain.origin && (!srcRec || beatFks.has(activeFk))) return chain.origin;
    if (srcRec && srcRec.origin) return srcRec.origin;

    if (fileObj && fileObj.isKernel === false) {
      const libs = [mkLib('libdec24', 'libdec24.so\nTACO/DWL')];
      if (fid === 'dwl_linux_c') {
        libs.push(mkLib('libdmabufheap', 'libdmabufheap.so\nDMABUF输出帧'));
      }
      return {
        kind: 'userspace_to_kernel',
        hasUserspaceApp: true,
        hasSoChain: true,
        summary: `taco-ffmpeg / 解码 App → libdec24.so (${fileObj.path}) → /dev/hantrodec`,
        triggerSteps: [
          { lbl: 'U1: taco-ffmpeg / 解码测试', depth: 0, loc: 'packages/taco-ffmpeg / packages/libdec24', desc: '应用层送流、取解码帧与回收显示缓冲。' },
          { lbl: `U2: ${(srcRec && srcRec.fn) || fid}()`, depth: 1, loc: srcRec ? `${srcRec.file}:${srcRec.line}` : fileObj.path, desc: 'libdec24.so 内部调用 DWL 封装读写 /dev/hantrodec 与 /dev/mem。' }
        ],
        headLabel: 'H:解码App',
        libs,
        targetLabel: 'open("/dev/hantrodec") + ioctl(HANTRO_VCMD_IOCH_*)'
      };
    }

    const fnName = (srcRec && srcRec.fn) || '';
    const astCallers = (fnName && AST_CALLERS_MAP[fnName]) || [];
    return {
      kind: astCallers.length ? 'kernel_internal' : 'standalone',
      hasUserspaceApp: false,
      hasSoChain: false,
      headerLabel: astCallers.length ? '内核内部触发\n(AST 实证 · 无App)' : '独立工具/导出函数\n(Clang AST 实证)',
      summary: astCallers.length
        ? `${astCallers.join(' / ')} → ${fnName}()（Clang AST 实证内核调用，0 用户态伪造 App/.so）`
        : `${fnName || fid}() 在本仓 Clang AST 中无直接外部调用链，按源码逻辑独立检视。`,
      triggerSteps: astCallers.length
        ? astCallers.slice(0, 2).map((cfk, idx) => ({
            lbl: `K${idx}: ${cfk.split(':')[1]}()`,
            depth: idx === 0 ? 0 : 1,
            loc: FUNCS[cfk] ? `${FUNCS[cfk].file}:${FUNCS[cfk].line}` : (fileObj ? fileObj.path : ''),
            desc: 'Clang AST 实证内核调用源（不伪造用户态 App/.so）。'
          }))
        : [{
            lbl: `S0: ${fnName || fid}()`,
            depth: 0,
            loc: srcRec ? `${srcRec.file}:${srcRec.line}` : (fileObj ? fileObj.path : ''),
            desc: '当前函数在本文件 Clang AST 扫描中为独立辅助/条件宏隔离入口。'
          }],
      targetLabel: `Clang AST 实证（${fileObj ? fileObj.path : 'libdec24'}）`
    };
  };

  window.TAB7_DERIVE_OBJECTS = function (srcRec) {
    if (!srcRec || !Array.isArray(srcRec.lines)) return [];
    const code = srcRec.lines.map(r => r[1]).join('\n');
    const loc = `${srcRec.file}:${srcRec.line}`;
    const out = [];
    const pushIf = (re, op, cat, name, detail) => {
      if (re.test(code) && !out.some(x => x.name === name)) {
        out.push({ op, cat, name, detail, loc });
      }
    };
    pushIf(/\b(kzalloc|kmalloc|kcalloc|kvzalloc|kmalloc_array|vmalloc|vzalloc)\b/, '+', 'MEM', 'slab/堆内存分配', `${srcRec.fn}() 申请动态结构体或数组缓存`);
    pushIf(/\bdma_alloc_coherent\b/, '+', 'DMA', 'dma_alloc_coherent(2MB)', `${srcRec.fn}() 分配 VCMD 一致性物理 DMA 池 (cpu va + dma_addr_t)`);
    pushIf(/\bdma_free_coherent\b/, '-', 'DMA', 'dma_free_coherent()', `${srcRec.fn}() 释放 VCMD 2MB 一致性 DMA 物理池`);
    pushIf(/\b(MMUKernelMemNodeMap|MMUMemNodeMap)\b/, '+', 'MMU', 'MMU IOVA 页表映射', `${srcRec.fn}() 分配 4KB 页表并映射 bus_address → IOVA`);
    pushIf(/\bMMUEnable\b/, '~', 'MMU', 'MMUEnable() 写页目录寄存器', `${srcRec.fn}() 将页表基址写入硬件 MMU 寄存器`);
    pushIf(/\bAXIFEEnable\b/, '~', 'AXIFE', 'AXIFEEnable() 写 AXI 事务配置', `${srcRec.fn}() 配置 AXI 前端通道`);
    pushIf(/\bAFBCBypass\b/, '~', 'AFBC', 'AFBCBypass() (#if 0 未编入)', `${srcRec.fn}() 仅静态存在（#if 0 屏蔽）`);
    pushIf(/\b(bi_list_insert_node_tail|bi_list_insert_node_before|create_cmdbuf_node)\b/, '+', 'LIST', 'VCMD cmdbuf bi_list 入链', `${srcRec.fn}() 将命令节点挂入 VCMD 双向循环链表`);
    pushIf(/\bvcmd_link_cmdbuf\b/, '~', 'VCMD', 'vcmd_link_cmdbuf() JMP 热链接', `${srcRec.fn}() 原地覆写前节点末尾 JMP 指令触发运行`);
    pushIf(/\b(request_irq|free_irq)\b/, '~', 'IRQ', 'VCMD 中断注册/释放', `${srcRec.fn}() 注册/释放解码完成与异常 IRQ 处理句柄`);
    pushIf(/\b(DWLInit|DWLMallocLinear|DWLReserveCmdBuf)\b/, '+', 'DWL', 'DWL 用户态硬件桥接', `${srcRec.fn}() 打开 /dev/hantrodec + /dev/mem 並申请/保留命令缓冲`);
    pushIf(/\btaco_vdec_/, '+', 'TACO', 'TACO VDEC 业务状态机', `${srcRec.fn}() 推进解码通道/DPB/SubFD 双分流/PP128 管线`);
    pushIf(/\b(misc_register|device_create|libdec24_umap_init|umap_init|proc_create)\b/, '+', 'FS', '注册 /dev 或 /proc 节点', '生成 miscdev / devtmpfs 或 procfs 状态节点');
    pushIf(/\b(kref_init|kref_get|get_dma_buf)\b/, '+', 'REF', '引用计数递增', '持有对象强引用防止并发释放');
    pushIf(/\b(kfree|kvfree|misc_deregister|libdec24_umap_exit|umap_exit)\b/, '-', 'FREE', '销毁对象与释放资源', '逆序注销字符节点并释放 slab / procfs 资源');
    return out.slice(0, 5);
  };
})();
