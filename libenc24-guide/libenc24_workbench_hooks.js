// Domain hooks for libenc24_3d Tab 7 (cleanly decouples domain origins from shared v42 engine)
(function () {
  'use strict';

  const SO_LIB_META = {
    libenc24: {
      badge: 'libenc24.so (ta_venc / taco_venc / EWL)', kind: 'so',
      loc: 'packages/libenc24/CMakeLists.txt:69 · linux_reference/Makefile',
      desc: '视频编码器核心共享库 (libenc24.so)：包含 ta_venc_* / taco_venc_* / taco_jenc_* / H264Enc* / EncJpeg* 与 EWL 层，通过 /dev/hx280N 与 /dev/mem 驱动 H1 编码硬件。'
    },
    libumap: {
      badge: 'libumap.so (UMAP_ATTR 注册)', kind: 'so',
      loc: 'packages/libumap · taco_venc_api.c:518 · taco_jenc_interface.c:362',
      desc: '用户态统计节点注册库 (-lumap)：向内核 venc 模块注册 /proc/umap/venc/h264/frame_rate 与 /proc/umap/venc/jpeg/frame_rate 状态视图。'
    },
    libdmabufheap: {
      badge: 'libdmabufheap.so (BufferAllocator)', kind: 'bridge',
      loc: 'packages/libdmabufheap · ewl_x280_common.c:458,831 · taco_jenc_interface.c:217',
      desc: 'DMA-BUF Heap C++ 包装库：USE_TACOSYS=1 时供 EWL H.264 线性内存与 JPEG 64MB 预分配池从 "carveout-heap-cacheable" 分配与同步零拷贝物理帧缓冲。'
    },
    libta_log: {
      badge: 'libta_log.so (日志输出)', kind: 'so',
      loc: 'packages/ta-logger · linux_reference/Makefile:243 (-lta_log)',
      desc: '编码器运行时日志库 (-lta_log)：供 taco-common / taco_venc_api / taco_jenc_interface / EWL 打印错误与调试日志。'
    }
  };
  window.TAB7_SO_LIB_META = SO_LIB_META;
  window.TAB7_MID_LEGEND_LABEL = '中:VFS/cdev/EWL';
  window.TAB7_DEFAULT_CHAIN_MAP = {
    hx280enc_c: 'ch_hx_init_cleanup',
    taco_common_c: 'ch_ta_create',
    taco_venc_api_c: 'ch_tv_create',
    taco_jenc_interface_c: 'ch_jenc_flow',
    ewl_x280_common_c: 'ch_ewl_init',
    ewl_x280_irq_c: 'ch_ewl_steal'
  };

  window.TAB7_CALLER_RESOLVER = function (fileObj, chain, activeFk) {
    const FUNCS = window.TAB7_FUNC_SOURCES || {};
    const srcRec = (activeFk && FUNCS[activeFk]) || null;
    const beatFks = new Set(((chain && chain.beats) || []).map(b => b.funcKey).filter(Boolean));
    if (srcRec && srcRec.origin && !beatFks.has(activeFk)) return srcRec.origin;
    if (chain && chain.origin) return chain.origin;
    if (srcRec && srcRec.origin) return srcRec.origin;

    const cid = (chain && chain.id) || '';
    const isKernelFile = fileObj ? (fileObj.isKernel !== false) : false;
    if (isKernelFile) {
      const isInit = cid.includes('init');
      return {
        kind: isInit ? 'kernel_initcall' : 'kernel_internal',
        hasUserspaceApp: false,
        hasSoChain: false,
        headerLabel: isInit ? '内核启动触发\n(initcall · 无App)' : '内核/中断触发\n(Kernel · 无App)',
        summary: isInit
          ? '内核模块加载入口 init/main.c::do_one_initcall() → module_init(hx280enc_init) 触发（无上层 App/.so 调用）'
          : '内核驱动内部执行或硬件中断上下文（无用户态 App 伪造触发）',
        triggerSteps: [
          { lbl: isInit ? 'K0: module_init()' : 'K0: 内核/硬件触发', depth: 0, loc: (fileObj && fileObj.path) || 'hx280enc.c', desc: '来自真实内核代码流，不伪造上层用户态 App。' }
        ],
        targetLabel: 'hx280enc.ko 内核执行流'
      };
    }
    const callers = (srcRec && Array.isArray(srcRec.callers)) ? srcRec.callers : [];
    const libs = [];
    if (fileObj && fileObj.isEwl) {
      libs.push(Object.assign({ shortName: 'libenc24.so\nEWL接口' }, SO_LIB_META.libenc24));
    }
    return {
      kind: callers.length ? 'userspace_sdk_chain' : 'standalone',
      hasUserspaceApp: callers.length > 0,
      hasSoChain: libs.length > 0,
      summary: callers.length
        ? `AST 实证调用源: ${callers.slice(0, 3).join(' · ')}`
        : '本仓 AST 0 上层调用（对外公开 API / 示例需由测试程序调用）',
      headerLabel: callers.length ? '用户态调用起源\n(AST Callers)' : '对外导出 API\n(0 内部调用者)',
      triggerSteps: callers.slice(0, 3).map((c, i) => ({
        lbl: c,
        depth: i === 0 ? 0 : 1,
        loc: (srcRec && srcRec.file) || (fileObj && fileObj.path) || '',
        desc: `Code-Graph 实证 caller: ${c}`
      })),
      libs,
      targetLabel: (srcRec && srcRec.fn) ? `${srcRec.fn}()` : cid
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
    pushIf(/\b(alloc_chrdev_region|register_chrdev)\b/, '+', 'DEV', 'chrdevs[249] 主设备号', `${srcRec.fn}() 登记字符设备主号`);
    pushIf(/\b(cdev_init|cdev_add)\b/, '+', 'MAP', 'cdev_map->probes[249]', `${srcRec.fn}() 插入 cdev 实例并绑定 &hx280enc_fops`);
    pushIf(/\b(class_create|device_create)\b/, '+', 'FS', 'devtmpfs/sysfs 设备节点', `${srcRec.fn}() 创建 /dev/hx280N 与 /sys/class/hx280/*`);
    pushIf(/\b(of_iomap|ioremap|request_mem_region)\b/, '+', 'MMIO', 'ioremap VENC/sysreg', `${srcRec.fn}() 映射 MMIO/sysreg 基址`);
    pushIf(/\b(request_irq|devm_request_irq|platform_get_irq)\b/, '+', 'IRQ', 'PLIC IRQ 135/137 注册', `${srcRec.fn}() 注册硬件编码完成中断`);
    pushIf(/\b(umap_init|umap_entry_register)\b/, '+', 'PROC', '/proc/umap/venc/* 节点', `${srcRec.fn}() 注册 UMAP procfs 状态文件`);
    pushIf(/\bDmabufHeapCreateMemPool\b/, '+', 'POOL', 'DmabufHeapMemPool::ring_[16]', `${srcRec.fn}() 循环 Alloc 16×4MB carveout dma_buf fd`);
    pushIf(/\b(EWLMallocLinear|DmabufHeapAlloc)\b/, '+', 'DMA', 'carveout-heap-cacheable 线性块', `${srcRec.fn}() 申请物理连续 DMA-BUF 与 phyAddress`);
    pushIf(/\bDmabufHeapMemPoolPop\b/, '~', 'POOL', 'MemPool::Pop() 取 4MB fd', `${srcRec.fn}() 从环形队列弹出可用 dmabuf_fd`);
    pushIf(/\bDmabufHeapMemPoolPush\b/, '~', 'POOL', 'MemPool::Push() 还 fd 入环', `${srcRec.fn}() 编码完毕归还 dmabuf_fd`);
    pushIf(/\b(DmabufCpuSyncStart|DmabufCpuSyncEnd|DMA_BUF_IOCTL_SYNC)\b/, '~', 'SYNC', 'DMA-BUF Cache 同步', `${srcRec.fn}() 冲刷 CPU Cache 保持 DMA 一致性`);
    pushIf(/\b(eventfd|EWLRegisterIrqFd)\b/, '+', 'FD', 'anon_inode:[eventfd] + g_irq_table', `${srcRec.fn}() 创建异步中断通知 eventfd`);
    pushIf(/\bkill_fasync\b/, '~', 'SIG', 'kill_fasync(SIGIO)', `${srcRec.fn}() 从 ISR 向注册进程触发实时信号`);
    pushIf(/\b(EWLReserveHw|semop)\b/, '~', 'LOCK', 'SysV Sem 0x8070/0x8080', `${srcRec.fn}() 获取/窃取双核编码硬件锁`);
    pushIf(/\b(H264EncStrmEncode|H264BeforePicRc|H264PictureBufferSetRef|EncJpegCodeFrame|EncPreProcess)\b/, '~', 'ENC', 'regMirror[296] / 流水线', `${srcRec.fn}() 推进编码状态机与 ASIC 快照`);
    pushIf(/\b(kfree|devm_kfree|device_destroy|cdev_del|umap_exit|DmabufHeapDestroyMemPool|EWLFreeLinear)\b/, '-', 'FREE', '逆序释放资源与句柄', `${srcRec.fn}() 销毁设备/池/线性 DMA-BUF`);
    return out.slice(0, 5);
  };
})();
