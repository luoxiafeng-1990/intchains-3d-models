// viplite_workbench_hooks.js — Viplite NPU Tab 7 Domain Hooks & Object Extractor (for unified v42 tab7_workbench_3d.js)
(function () {
  'use strict';

  window.TAB7_MID_LEGEND_LABEL = '中:VFS/M199/MMU';
  if (!window.TAB7_PURE_DIR_HEADERS) {
    window.TAB7_PURE_DIR_HEADERS = ['/dev/vipcore/', '/sys/class/vipcore_class/', '/sys/kernel/debug/viplite/', '/sys/kernel/debug/viplite/dev0/'];
  }
  window.TAB7_SO_LIB_META = window.TAB7_SO_LIB_META || {
    libVIPlite: {
      badge: 'libVIPlite.so',
      kind: 'so',
      loc: 'packages/viplite/hal/user/viplite/CMakeLists.txt',
      desc: 'VIPlite 用户态顶层 API 与 NBG/LLM 运行时共享库。'
    },
    libVIPhal: {
      badge: 'libVIPhal.so (vip_hal_os.c)',
      kind: 'bridge',
      loc: 'packages/viplite/vip_hal/os/linux/user/vip_hal_os.c',
      desc: 'HAL 用户态内核桥接层：open("/dev/vipcore") + ioctl(CMD_WRAP_USER_FD / SUBMIT_TASK)。'
    }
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
    pushIf(/\b(kzalloc|kmalloc|kcalloc|kvzalloc|kmalloc_array|vipdrv_os_allocate_memory|gcvip_os_allocate_memory)\b/, '+', 'MEM', '内核动态内存申请', `${srcRec.fn}() 申请结构体或页表缓存`);
    pushIf(/\b(viphal_allocate_memory|vip_alloc_videomemory)\b/, '+', 'MEM', 'HAL/显存缓冲分配', `${srcRec.fn}() 触发 NPU 视频/系统内存分配`);
    pushIf(/\b(vipdrv_os_free_memory|kfree|kvfree)\b/, '-', 'FREE', '释放内核结构体内存', `${srcRec.fn}() 回收动态分配对象`);
    pushIf(/\b(register_chrdev|vipdrv_register_chrdev|misc_register|vipdrv_create_chrdev)\b/, '+', 'CDEV', '注册主/混杂字符设备', `${srcRec.fn}() 向 cdev_map 挂载 f_op`);
    pushIf(/\b(class_create|device_create|vipdrv_create_class)\b/, '+', 'FS', '创建 /sys/class 与 /dev 节点', `${srcRec.fn}() 触发 uevent/devtmpfs 建节点`);
    pushIf(/\b(debugfs_create_dir|debugfs_create_file)\b/, '+', 'DBGFS', '注册 debugfs 调试树节点', `${srcRec.fn}() 创建 /sys/kernel/debug/viplite/dev0`);
    pushIf(/\b(devm_regulator_get|clk_get|of_irq_get)\b/, '+', 'HW', '读取 DTS 供电/时钟/IRQ', `${srcRec.fn}() 解析 tps,npu 设备树硬件资源`);
    pushIf(/\b(vipdrv_os_ioremap|vipdrv_AHB_register_map|setDualBusConfig)\b/, '~', 'MMIO', 'AHB 寄存器映射/DualBus', `${srcRec.fn}() ioremap 硬件寄存器与总线接口`);
    pushIf(/\b(vipdrv_mmu_map|vipdrv_mmu_lock_va|fill_stlb)\b/, '~', 'MMU', '40VA MTLB/STLB 页表填充', `${srcRec.fn}() 写入 1MB MTLB 与 4K/1M STLB 页表项`);
    pushIf(/\b(dma_buf_get|dma_buf_attach|dma_buf_map_attachment)\b/, '?', 'DMABUF', '导入外部 dma-buf fd', `${srcRec.fn}() dma_buf_get(fd) 建立 IOMMU/MMU 映射`);
    pushIf(/\b(vipdrv_queue_write|vipdrv_queue_read|vipdrv_max_heap)\b/, '~', 'QUEUE', 'priority_queue / max_heap', `${srcRec.fn}() 加互斥锁读写任务优先级堆队列`);
    pushIf(/\b(nbglk_prepare_network|nbglk_allocate_pool|vip_create_network)\b/, '+', 'NBG', '构建 NBG 网络/内存池', `${srcRec.fn}() 解析 NBG 并创建 network 运行时实例`);
    pushIf(/\b(vip_llm_init|vip_llm_run|PhaseBase)\b/, '~', 'LLM', 'LLM Engine / Phase / KV 调度', `${srcRec.fn}() 初始化并推进大语言模型执行阶段`);
    pushIf(/\b(device_destroy|unregister_chrdev|cdev_del)\b/, '-', 'FREE', '销毁设备与卸载节点', '逆序清理字符设备与 devtmpfs 节点');
    return out.slice(0, 5);
  };
})();
