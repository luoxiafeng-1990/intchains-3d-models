// Auto-generated verbatim from real viplite-9200o headers (100% member parity)
window.PROJECT_STRUCT_CATEGORIES = [
  {
    "id": "all",
    "label": "全部(53)"
  },
  {
    "id": "vfs",
    "label": "VFS/字符设备(7)"
  },
  {
    "id": "drv",
    "label": "驱动/TPS/PM(15)"
  },
  {
    "id": "mmu",
    "label": "40VA/MMU显存(11)"
  },
  {
    "id": "task",
    "label": "TCB队列/调度(7)"
  },
  {
    "id": "nbg",
    "label": "NBG格式/网络(7)"
  },
  {
    "id": "llm",
    "label": "AcuityLLM(6)"
  }
];
window.PROJECT_STRUCT_DEFAULT_CHAIN = ["vip_network_t", "nbg_fmt_descriptor_t", "nbg_desc_operation_t"];
window.PROJECT_STRUCT_PRESETS = [
  {
    "label": "VFS→vipcore闭环",
    "chain": [
      "file",
      "inode",
      "file_operations",
      "vipdrv_vipcore_driver_t",
      "vipdrv_vipcore_device_t",
      "vipdrv_context_t"
    ]
  },
  {
    "label": "TCB优先级堆→NPU核",
    "chain": [
      "vipdrv_device_t",
      "vipdrv_queue_t",
      "vipdrv_priority_queue_t",
      "vipdrv_max_heap_t",
      "vipdrv_task_control_block_t",
      "vipdrv_hardware_t"
    ]
  },
  {
    "label": "40VA MMU页表",
    "chain": [
      "vipdrv_context_t",
      "vipdrv_mmu_info_t",
      "vipdrv_MTLB_info_t",
      "vipdrv_STLB_info_t",
      "vipdrv_video_mem_phy_handle_t"
    ]
  },
  {
    "label": "TPS DTS 硬件资源",
    "chain": [
      "vipdrv_vipcore_driver_t",
      "vipdrv_vipcore_vendor_t",
      "vipdrv_vendor_device_t",
      "vipdrv_phy_device_t",
      "vipdrv_phy_core_t"
    ]
  },
  {
    "label": "NBG .nb加载链路",
    "chain": [
      "vip_network_t",
      "nbglk_segment_t",
      "nbg_fmt_descriptor_t",
      "nbg_desc_operation_t"
    ]
  },
  {
    "label": "AcuityLLM多模态",
    "chain": [
      "llm_engine_t",
      "PhaseBase",
      "llm_phase_info_t",
      "llm_block_t",
      "llm_nbg_t"
    ]
  }
];
window.PROJECT_STRUCT_DB = {
  "file": {
    "name": "struct file",
    "cat": "vfs",
    "loc": "include/linux/fs.h:994 (Linux VFS ABI)",
    "role": "userspace open(\"/dev/vipcore\") 生成的内核打开实例；chrdev_open() 按 probes[199] replace_fops 换表。",
    "fields": [
      {
        "name": "f_path",
        "type": "struct path",
        "sub": "dentry",
        "val": "关联 dentry(/dev/vipcore) + vfsmount"
      },
      {
        "name": "f_inode",
        "type": "struct inode *",
        "sub": "inode",
        "val": "指向 /dev/vipcore inode (199:0)"
      },
      {
        "name": "f_op",
        "type": "const struct file_operations *",
        "sub": "file_operations",
        "key": true,
        "val": "def_chr_fops -> &file_operations (vipcore)"
      },
      {
        "name": "private_data",
        "type": "void *",
        "sub": "vipdrv_vipcore_driver_t",
        "val": "drv_open() 置为 kdriver，drv_ioctl() 解引用"
      }
    ]
  },
  "dentry": {
    "name": "struct dentry",
    "cat": "vfs",
    "loc": "include/linux/dcache.h:91 (Linux VFS ABI)",
    "role": "devtmpfs 目录项节点；仅负责路径字符串 /dev/vipcore 解析，通过 d_inode 关联 inode。",
    "fields": [
      {
        "name": "d_name",
        "type": "struct qstr",
        "key": true,
        "val": "\"vipcore\""
      },
      {
        "name": "d_parent",
        "type": "struct dentry *",
        "val": "devtmpfs \"/dev\" dentry"
      },
      {
        "name": "d_inode",
        "type": "struct inode *",
        "sub": "inode",
        "key": true,
        "val": "指向 chrdev inode (199:0)"
      }
    ]
  },
  "inode": {
    "name": "struct inode",
    "cat": "vfs",
    "loc": "include/linux/fs.h:616 (Linux VFS ABI)",
    "role": "init_special_inode() 写入 S_IFCHR 与 i_rdev=MKDEV(199,0)，首次 open 缓存 i_cdev。",
    "fields": [
      {
        "name": "i_mode",
        "type": "umode_t",
        "val": "S_IFCHR | 0666 (vip_devnode)"
      },
      {
        "name": "i_rdev",
        "type": "dev_t",
        "key": true,
        "val": "MKDEV(199,0) [drvType=0] 或 MKDEV(10,minor)"
      },
      {
        "name": "i_fop",
        "type": "const struct file_operations *",
        "val": "def_chr_fops (触发 chrdev_open)"
      },
      {
        "name": "i_cdev",
        "type": "struct cdev *",
        "sub": "cdev",
        "key": true,
        "val": "chrdev_open 查 probes[199] 后缓存"
      }
    ]
  },
  "cdev": {
    "name": "struct cdev",
    "cat": "vfs",
    "loc": "include/linux/cdev.h:14 (fs/char_dev.c:285)",
    "role": "register_chrdev(199,\"vipcore\",&file_operations) 内核分配并插入 probes[199] 的字符设备对象。",
    "fields": [
      {
        "name": "ops",
        "type": "const struct file_operations *",
        "sub": "file_operations",
        "key": true,
        "val": "&file_operations (vip_drv_vipcore_device.c:346)"
      },
      {
        "name": "dev",
        "type": "dev_t",
        "val": "MKDEV(199, 0)"
      },
      {
        "name": "count",
        "type": "unsigned int",
        "key": true,
        "val": "256 (minor 0..255 全段共享一条 probe)"
      },
      {
        "name": "owner",
        "type": "struct module *",
        "val": "THIS_MODULE (vipcore.ko)"
      }
    ]
  },
  "dma_buf": {
    "name": "struct dma_buf (导入只读参考)",
    "cat": "vfs",
    "loc": "include/linux/dma-buf.h (vip_drv_mem_allocator_wrap_dma_buf.c:167)",
    "role": "Viplite 不导出 anon:dmabuf；仅在 WRAP_USER_FD(18) 通过 dma_buf_get(fd) 导入外部 DMA-BUF 的 sg_table 与 40VA 页表！",
    "fields": [
      {
        "name": "size",
        "type": "size_t",
        "key": true,
        "val": "导入缓冲字节长度 (校验 <= memory->size)"
      },
      {
        "name": "exp_name",
        "type": "const char *",
        "val": "由上游 DMA-Heap/V4L2/DRM 导出方设置"
      },
      {
        "name": "ops",
        "type": "const struct dma_buf_ops *",
        "val": "由 dma_buf_attach + dma_buf_map_attachment 取 sg_table"
      }
    ]
  },
  "file_operations": {
    "name": "struct file_operations (vipcore 实表)",
    "cat": "vfs",
    "loc": "vip_drv/src/os/linux/vip_drv_vipcore_device.c:346-358",
    "role": "实表仅绑定 5 个成员（无 .mmap！用户态虚址映射通过 ALLOC/LOCK/WRAP ioctl 调 vm_mmap 完成）。",
    "fields": [
      {
        "name": "owner",
        "type": "THIS_MODULE",
        "val": "THIS_MODULE"
      },
      {
        "name": "open",
        "type": "drv_open",
        "val": "drv_open() · 初始化硬件与增计数",
        "sub": "vipdrv_vipcore_driver_t",
        "key": true
      },
      {
        "name": "release",
        "type": "drv_release",
        "val": "drv_release() · 关闭 fd 与引用清理",
        "key": true
      },
      {
        "name": "unlocked_ioctl",
        "type": "drv_ioctl",
        "val": "drv_ioctl(VIPDRV_IOCTL=30000) · 拷贝 ioctl_data",
        "sub": "ioctl_data",
        "key": true
      },
      {
        "name": "compat_ioctl",
        "type": "drv_compat_ioctl",
        "val": "drv_compat_ioctl() · 32位兼容透传"
      }
    ]
  },
  "miscdevice": {
    "name": "struct miscdevice (vipmisc_device · drvType=1)",
    "cat": "vfs",
    "loc": "vip_drv/src/os/linux/vip_drv_vipcore_device.c:360-365",
    "role": "仅在 insmod 参数 drvType=1 时经 misc_register() 走 Major 10；默认 drvType=0 走 M199。",
    "fields": [
      {
        "name": "minor",
        "type": "MISC_DYNAMIC_MINOR",
        "val": "MISC_DYNAMIC_MINOR (动态分配 M10 次设备号)"
      },
      {
        "name": "name",
        "type": "DEVICE_NAME",
        "val": "DEVICE_NAME (\"vipcore\")"
      },
      {
        "name": "fops",
        "type": "&file_operations",
        "val": "&file_operations (共用 probes[10] 二次换表)",
        "sub": "file_operations",
        "key": true
      },
      {
        "name": "mode",
        "type": "S_IRUSR | S_IWUSR | S_IRGRP | S_IWGRP | S_IROTH | S_IWOTH",
        "val": "S_IRUSR|S_IWUSR|S_IRGRP|S_IWGRP|S_IROTH|S_IWOTH (0666)"
      }
    ]
  },
  "ioctl_data": {
    "name": "struct ioctl_data",
    "cat": "drv",
    "loc": "vip_drv/src/os/linux/vip_drv_os.h:61-66",
    "role": "用户态 viphal_os_call_drv() 与内核 drv_ioctl() 唯一交互结构；strict 成员顺序: command → error → bytes → buffer。",
    "fields": [
      {
        "name": "command",
        "type": "vipdrv_intrface_e",
        "val": "VIPDRV_INTRFACE_* (0..33 中 28 个有效 cmd)",
        "key": true
      },
      {
        "name": "error",
        "type": "vip_status_e",
        "val": "返回执行状态 vip_status_e"
      },
      {
        "name": "bytes",
        "type": "vip_uint32_t",
        "val": "copy_from_user 载荷长度"
      },
      {
        "name": "buffer",
        "type": "vip_uint64_t",
        "val": "用户态参数结构体 u64 指针",
        "key": true
      }
    ]
  },
  "vipdrv_vipcore_driver_t": {
    "name": "struct _vipdrv_vipcore_driver_t",
    "cat": "drv",
    "loc": "vip_drv/src/os/linux/vip_drv_vipcore_driver.h:65-73",
    "role": "Linux platform_driver 全局唯一单例 kdriver，贯穿 probe/open/ioctl/release/remove。",
    "fields": [
      {
        "name": "vipcore_dev",
        "type": "vipdrv_vipcore_device_t",
        "val": "vipdrv_vipcore_device_t",
        "sub": "vipdrv_vipcore_device_t",
        "key": true
      },
      {
        "name": "vipcore_vendor",
        "type": "vipdrv_vipcore_vendor_t*",
        "val": "vipdrv_vipcore_vendor_t*",
        "sub": "vipdrv_vipcore_vendor_t",
        "key": true
      },
      {
        "name": "device",
        "type": "struct platform_device*",
        "val": "struct platform_device*"
      },
      {
        "name": "driver",
        "type": "struct platform_driver*",
        "val": "struct platform_driver*"
      },
      {
        "name": "open_device_count",
        "type": "vip_uint32_t",
        "val": "0 → 1 (drv_open++ / drv_release--)",
        "key": true
      }
    ]
  },
  "vipdrv_vipcore_vendor_t": {
    "name": "struct _vipdrv_vipcore_vendor",
    "cat": "drv",
    "loc": "vip_drv/src/os/linux/vendor/vip_drv_vipcore_vendor.h:203-208",
    "role": "platform 板级 vendor 容器，持有 DTS/保留堆/寄存器物理表。",
    "fields": [
      {
        "name": "device_count",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "device",
        "type": "vipdrv_vendor_device_t*",
        "val": "vipdrv_vendor_device_t*",
        "sub": "vipdrv_vendor_device_t",
        "key": true
      }
    ]
  },
  "vipdrv_vendor_device_t": {
    "name": "struct _vipdrv_vendor_device_t",
    "cat": "drv",
    "loc": "vip_drv/src/os/linux/vendor/vip_drv_vipcore_vendor.h:117-201",
    "role": "TPS (\"tps,npu\") 解析 DTS/IRQ/AHB/heap-exclusive/cluster regulator 后全部写入此结构。",
    "fields": [
      {
        "name": "ops",
        "type": "vipdrv_vendor_operations_t*",
        "val": "vipdrv_vendor_operations_t*",
        "key": true
      },
      {
        "name": "index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "vipcore_vendor",
        "type": "vipdrv_vipcore_vendor_t*",
        "val": "vipdrv_vipcore_vendor_t*",
        "sub": "vipdrv_vipcore_vendor_t"
      },
      {
        "name": "irq_line",
        "type": "vip_uint32_t [vipdMAX_CORE]",
        "val": "of_irq_get(child_node, 0)",
        "key": true
      },
      {
        "name": "flexa_dma_irq_line",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "subsys_reg_phy",
        "type": "vip_uint32_t",
        "val": "[if vpmdFLEXA_DMA & if vpmdENABLE_FLEXA_DMA_DUMP] vip_uint32_t"
      },
      {
        "name": "subsys_reg_size",
        "type": "vip_uint32_t",
        "val": "[if vpmdENABLE_SUBSYSTEM] vip_uint32_t"
      },
      {
        "name": "subsys_reg_base",
        "type": "volatile void*",
        "val": "[if vpmdENABLE_SUBSYSTEM] volatile void*"
      },
      {
        "name": "register_base",
        "type": "volatile void* [vipdMAX_CORE]",
        "val": "[if vpmdENABLE_SUBSYSTEM] volatile void* [vipdMAX_CORE]"
      },
      {
        "name": "register_size",
        "type": "vip_uint32_t [vipdMAX_CORE]",
        "val": "vip_uint32_t [vipdMAX_CORE]"
      },
      {
        "name": "register_physical",
        "type": "vip_physical_t [vipdMAX_CORE]",
        "val": "TPS AHB 基址",
        "key": true
      },
      {
        "name": "heap_physical",
        "type": "vip_physical_t [VIDEO_MEMORY_HEAP_MAX_CNT + 1]",
        "val": "vip_physical_t [VIDEO_MEMORY_HEAP_MAX_CNT + 1]",
        "key": true
      },
      {
        "name": "heap_name",
        "type": "vip_char_t* [VIDEO_MEMORY_HEAP_MAX_CNT + 1]",
        "val": "[\"heap-exclusive\"]",
        "key": true
      },
      {
        "name": "heap_memsize",
        "type": "vip_uint64_t [VIDEO_MEMORY_HEAP_MAX_CNT + 1]",
        "val": "[if vpmdENABLE_VIDEO_MEMORY_HEAP] vip_uint64_t [VIDEO_MEMORY_HEAP_MAX_CNT + 1]",
        "key": true
      },
      {
        "name": "reserve_physical_base",
        "type": "vip_physical_t",
        "val": "[if vpmdENABLE_VIDEO_MEMORY_HEAP] vip_physical_t"
      },
      {
        "name": "reserve_physical_size",
        "type": "vip_uint32_t",
        "val": "[if vpmdENABLE_RESERVE_PHYSICAL] vip_uint32_t"
      },
      {
        "name": "axi_sram_size",
        "type": "vip_uint32_t [vipdMAX_CORE]",
        "val": "[if vpmdENABLE_RESERVE_PHYSICAL] vip_uint32_t [vipdMAX_CORE]"
      },
      {
        "name": "axi_sram_base",
        "type": "vip_physical_t",
        "val": "vip_physical_t"
      },
      {
        "name": "vip_sram_base",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "l2_sram_base",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "l2_sram_size",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "pdev",
        "type": "struct pci_dev*",
        "val": "struct pci_dev*"
      },
      {
        "name": "core_count",
        "type": "vip_uint32_t",
        "val": "[elif defined(USE_LINUX_PLATFORM_DEVICE)] vip_uint32_t",
        "key": true
      },
      {
        "name": "core_clock_freq",
        "type": "vip_uint64_t [vipdMAX_CORE]",
        "val": "vip_uint64_t [vipdMAX_CORE]"
      },
      {
        "name": "device_core_number",
        "type": "vip_uint32_t [vipdMAX_CORE]",
        "val": "vip_uint32_t [vipdMAX_CORE]"
      }
    ]
  },
  "vipdrv_vipcore_device_t": {
    "name": "struct _vipdrv_vipcore_device",
    "cat": "drv",
    "loc": "vip_drv/src/os/linux/vip_drv_vipcore_device.h:137-163",
    "role": "Linux 设备容器：汇总物理设备、逻辑设备、视频堆数量以及 chrdev /dev/vipcore 状态。",
    "fields": [
      {
        "name": "phy_dev_cnt",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "phy_dev",
        "type": "vipdrv_phy_device_t*",
        "val": "vipdrv_phy_device_t*",
        "sub": "vipdrv_phy_device_t",
        "key": true
      },
      {
        "name": "logi_dev_cnt",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "logi_dev",
        "type": "vipdrv_logi_device_t*",
        "val": "vipdrv_logi_device_t*",
        "sub": "vipdrv_logi_device_t",
        "key": true
      },
      {
        "name": "logi_infos",
        "type": "vipdrv_device_info_t*",
        "val": "vipdrv_device_info_t*"
      },
      {
        "name": "heap_count",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "heap_infos",
        "type": "vipdrv_videomem_heap_info_t*",
        "val": "[if vpmdENABLE_VIDEO_MEMORY_HEAP] vipdrv_videomem_heap_info_t*"
      },
      {
        "name": "sys_heap_size",
        "type": "vip_uint32_t",
        "val": "[if vpmdENABLE_VIDEO_MEMORY_HEAP] vip_uint32_t"
      },
      {
        "name": "registered",
        "type": "vip_int32_t",
        "val": "1=已注册 /dev/vipcore (major=199)",
        "key": true
      },
      {
        "name": "class",
        "type": "struct class*",
        "val": "struct class*"
      }
    ]
  },
  "vipdrv_phy_device_t": {
    "name": "struct _vipdrv_phy_device",
    "cat": "drv",
    "loc": "vip_drv/src/os/linux/vip_drv_vipcore_device.h:120-135",
    "role": "物理芯片封装对象，挂载 TPS vendor 资源与物理 NPU Core 阵列。",
    "fields": [
      {
        "name": "vendor",
        "type": "vipdrv_vendor_device_t*",
        "val": "vipdrv_vendor_device_t*",
        "sub": "vipdrv_vendor_device_t",
        "key": true
      },
      {
        "name": "device",
        "type": "struct device*",
        "val": "struct device*"
      },
      {
        "name": "index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "vipcore_dev",
        "type": "vipdrv_vipcore_device_t*",
        "val": "vipdrv_vipcore_device_t*",
        "sub": "vipdrv_vipcore_device_t"
      },
      {
        "name": "phy_core_cnt",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "phy_core",
        "type": "vipdrv_phy_core_t*",
        "val": "vipdrv_phy_core_t*",
        "sub": "vipdrv_phy_core_t",
        "key": true
      },
      {
        "name": "created",
        "type": "vip_int32_t",
        "val": "vip_int32_t"
      }
    ]
  },
  "vipdrv_phy_core_t": {
    "name": "struct _vipdrv_phy_core",
    "cat": "drv",
    "loc": "vip_drv/src/os/linux/vip_drv_vipcore_device.h:90-118",
    "role": "单颗物理 NPU Core 的 Linux OS IRQ 队列、ioremap AHB 基址与电源状态。",
    "fields": [
      {
        "name": "index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "id",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "phy_dev",
        "type": "vipdrv_phy_device_t*",
        "val": "vipdrv_phy_device_t*",
        "sub": "vipdrv_phy_device_t"
      },
      {
        "name": "irq_name",
        "type": "vip_char_t*",
        "val": "vip_char_t*"
      },
      {
        "name": "irq_registed",
        "type": "vip_int32_t",
        "val": "vip_int32_t"
      },
      {
        "name": "irq_queue",
        "type": "wait_queue_head_t",
        "val": "wait_queue_head_t",
        "key": true
      },
      {
        "name": "irq_count",
        "type": "vipdrv_atomic",
        "val": "vipdrv_atomic"
      },
      {
        "name": "irq_value",
        "type": "volatile vip_uint32_t",
        "val": "volatile vip_uint32_t",
        "key": true
      },
      {
        "name": "irq_map",
        "type": "vip_uint8_t",
        "val": "vip_uint8_t"
      },
      {
        "name": "register_base",
        "type": "volatile void*",
        "val": "volatile void*",
        "key": true
      },
      {
        "name": "register_size",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "power_status",
        "type": "volatile vip_uint32_t",
        "val": "volatile vip_uint32_t",
        "key": true
      },
      {
        "name": "flexa_dma_irq_registed",
        "type": "vip_int32_t",
        "val": "vip_int32_t"
      },
      {
        "name": "flexa_dma_irq_queue",
        "type": "wait_queue_head_t",
        "val": "[if vpmdENABLE_FLEXA_DMA_DUMP] wait_queue_head_t"
      },
      {
        "name": "flexa_dma_irq_line",
        "type": "vip_uint32_t",
        "val": "[if vpmdENABLE_FLEXA_DMA_DUMP] vip_uint32_t"
      },
      {
        "name": "flexa_dma_irq",
        "type": "volatile vipdrv_flexa_dma_irq_t",
        "val": "[if vpmdENABLE_FLEXA_DMA_DUMP] volatile vipdrv_flexa_dma_irq_t"
      }
    ]
  },
  "vipdrv_logi_device_t": {
    "name": "struct _vipdrv_logi_device",
    "cat": "drv",
    "loc": "vip_drv/src/os/linux/vip_drv_vipcore_device.h:77-88",
    "role": "OS 层逻辑设备拆分描述符，关联物理设备与连续核段。",
    "fields": [
      {
        "name": "index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "core_cnt",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "core_start_index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "phy_dev",
        "type": "vipdrv_phy_device_t*",
        "val": "vipdrv_phy_device_t*",
        "sub": "vipdrv_phy_device_t",
        "key": true
      },
      {
        "name": "core_fscale_percent",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      }
    ]
  },
  "vipdrv_context_t": {
    "name": "struct _vipdrv_context",
    "cat": "drv",
    "loc": "vip_drv/src/vip_drv_context.h:180-257",
    "role": "内核驱动唯一核心上下文 kcontext，持有设备数组、mem_database、mem_props、mmu_hashmap 与 initialize 计数。",
    "fields": [
      {
        "name": "initialize",
        "type": "volatile vip_int32_t",
        "val": "多进程引用计数",
        "key": true
      },
      {
        "name": "process_id",
        "type": "vipdrv_hashmap_t",
        "val": "vipdrv_hashmap_t"
      },
      {
        "name": "core_count",
        "type": "vip_uint32_t",
        "val": "TPS SoC 双核=2"
      },
      {
        "name": "device_count",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "device",
        "type": "vipdrv_device_t*",
        "val": "vipdrv_device_t*",
        "sub": "vipdrv_device_t",
        "key": true
      },
      {
        "name": "sys_heap_size",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "reserve_phy_base",
        "type": "vip_physical_t",
        "val": "[if vpmdENABLE_SYS_MEMORY_HEAP] vip_physical_t"
      },
      {
        "name": "reserve_phy_size",
        "type": "vip_uint32_t",
        "val": "[if vpmdENABLE_RESERVE_PHYSICAL] vip_uint32_t"
      },
      {
        "name": "reserve_virtual",
        "type": "vip_virtual_t",
        "val": "[if vpmdENABLE_RESERVE_PHYSICAL] vip_virtual_t"
      },
      {
        "name": "mem_prop_cnt",
        "type": "vip_uint32_t",
        "val": "[if vpmdENABLE_RESERVE_PHYSICAL] vip_uint32_t"
      },
      {
        "name": "mem_props",
        "type": "vipdrv_mem_property_t*",
        "val": "vipdrv_mem_property_t*",
        "sub": "vipdrv_mem_property_t",
        "key": true
      },
      {
        "name": "mmu_hashmap",
        "type": "vipdrv_hashmap_t",
        "val": "vipdrv_hashmap_t",
        "sub": "vipdrv_mmu_info_t",
        "key": true
      },
      {
        "name": "vip_sram_size",
        "type": "vip_uint32_t [vipdMP_NUM * vipdMAX_DEVICE_NUM]",
        "val": "[if vpmdENABLE_MMU] vip_uint32_t [vipdMP_NUM * vipdMAX_DEVICE_NUM]"
      },
      {
        "name": "vip_sram_address",
        "type": "vip_virtual_t",
        "val": "vip_virtual_t"
      },
      {
        "name": "axi_sram_size",
        "type": "vip_uint32_t [vipdMAX_DEVICE_NUM]",
        "val": "vip_uint32_t [vipdMAX_DEVICE_NUM]"
      },
      {
        "name": "func_config",
        "type": "vipdrv_feature_config_t",
        "val": "vipdrv_feature_config_t"
      },
      {
        "name": "axi_sram_address",
        "type": "vip_virtual_t",
        "val": "[if (vpmdENABLE_BW_PROFILING || vpmdENABLE_CNN_PROFILING)] vip_virtual_t"
      },
      {
        "name": "axi_sram_physical",
        "type": "vip_physical_t",
        "val": "vip_physical_t"
      },
      {
        "name": "l2_sram_address",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "l2_sram_size",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "l2_sram_heap",
        "type": "vipdrv_mem_heap_t*",
        "val": "vipdrv_mem_heap_t*"
      },
      {
        "name": "initialize_mutex",
        "type": "vipdrv_mutex",
        "val": "[if vpmdENABLE_L2_SCHEDULE] vipdrv_mutex"
      },
      {
        "name": "mem_database",
        "type": "vipdrv_database_t",
        "val": "[if vpmdENABLE_MULTIPLE_TASK] vipdrv_database_t",
        "key": true
      },
      {
        "name": "register_dump_buffer",
        "type": "vipdrv_video_memory_t",
        "val": "vipdrv_video_memory_t"
      },
      {
        "name": "register_dump_count",
        "type": "vip_uint32_t",
        "val": "[if vpmdENABLE_CAPTURE || (vpmdENABLE_HANG_DUMP > 1)] vip_uint32_t"
      },
      {
        "name": "tskDesc_database",
        "type": "vipdrv_database_t",
        "val": "[if vpmdENABLE_CAPTURE || (vpmdENABLE_HANG_DUMP > 1)] vipdrv_database_t"
      },
      {
        "name": "tskTCB_hashmap",
        "type": "vipdrv_hashmap_t",
        "val": "vipdrv_hashmap_t"
      },
      {
        "name": "alloc_list_head",
        "type": "vipdrv_allocator_t*",
        "val": "[if vpmdTASK_QUEUE_USED] vipdrv_allocator_t*",
        "sub": "vipdrv_allocator_t",
        "key": true
      },
      {
        "name": "flexa_dma_irq_queue",
        "type": "vip_uint32_t*",
        "val": "vip_uint32_t*"
      },
      {
        "name": "flexa_dma_thread_handle",
        "type": "void*",
        "val": "[if vpmdENABLE_FLEXA_DMA_DUMP] void*"
      },
      {
        "name": "flexa_dma_thread_running",
        "type": "volatile vip_bool_e",
        "val": "[if vpmdENABLE_FLEXA_DMA_DUMP] volatile vip_bool_e"
      },
      {
        "name": "is_manual_exit",
        "type": "vip_bool_e",
        "val": "[if vpmdENABLE_FLEXA_DMA_DUMP] vip_bool_e"
      },
      {
        "name": "flexa_dma_irq",
        "type": "volatile vipdrv_flexa_dma_irq_t* volatile",
        "val": "[if vpmdENABLE_FLEXA_DMA_DUMP] volatile vipdrv_flexa_dma_irq_t* volatile"
      },
      {
        "name": "subsys_reg_base",
        "type": "volatile void*",
        "val": "[if vpmdENABLE_FLEXA_DMA_DUMP] volatile void*"
      },
      {
        "name": "subsys_reg_mutex",
        "type": "vipdrv_mutex",
        "val": "vipdrv_mutex"
      }
    ]
  },
  "vipdrv_device_t": {
    "name": "struct _vipdrv_device",
    "cat": "drv",
    "loc": "vip_drv/src/vip_drv_device.h:105-173",
    "role": "核心逻辑设备对象：绑定 NPU hardware_t[] 阵列与 tskTCB_queue 调度队列 (vpmdTASK_QUEUE_USED)。",
    "fields": [
      {
        "name": "device_index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "hardware_count",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "hardware",
        "type": "vipdrv_hardware_t*",
        "val": "vipdrv_hardware_t*",
        "sub": "vipdrv_hardware_t",
        "key": true
      },
      {
        "name": "context",
        "type": "vipdrv_context_t*",
        "val": "vipdrv_context_t*"
      },
      {
        "name": "chip_ver1",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "chip_ver2",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "chip_cid",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "chip_date",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "hw_type",
        "type": "vip_hardware_type_e",
        "val": "vip_hardware_type_e"
      },
      {
        "name": "feature_db",
        "type": "union { vip_hw_feature_db_t* vip_database; vipllm_hw_feature_db_t* vipllm_databa }",
        "val": "union { vip_hw_feature_db_t* vip_database; vipllm_hw_feature_db_t* vipllm_databa }"
      },
      {
        "name": "init_command",
        "type": "vipdrv_video_memory_t",
        "val": "vipdrv_video_memory_t"
      },
      {
        "name": "init_command_size",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "tskTCB_queue",
        "type": "vipdrv_queue_t",
        "val": "vipdrv_queue_t",
        "sub": "vipdrv_queue_t",
        "key": true
      },
      {
        "name": "tskTCB_thread_running",
        "type": "volatile vip_bool_e",
        "val": "[if vpmdTASK_QUEUE_USED] volatile vip_bool_e",
        "key": true
      },
      {
        "name": "tskTCB_submit_signal",
        "type": "vipdrv_signal",
        "val": "[if vpmdTASK_QUEUE_USED] vipdrv_signal"
      },
      {
        "name": "tskTCB_recover_signal",
        "type": "vipdrv_signal",
        "val": "[if vpmdTASK_QUEUE_USED] vipdrv_signal"
      },
      {
        "name": "submit_thread_handle",
        "type": "void*",
        "val": "[if vpmdTASK_QUEUE_USED] void*"
      },
      {
        "name": "submit_thread_exit_signal",
        "type": "vipdrv_signal",
        "val": "[if vpmdTASK_QUEUE_USED] vipdrv_signal"
      },
      {
        "name": "wait_thread_handle",
        "type": "void*",
        "val": "[if vpmdTASK_QUEUE_USED] void*"
      },
      {
        "name": "wait_thread_exit_signal",
        "type": "vipdrv_signal",
        "val": "[if vpmdTASK_QUEUE_USED & if vpmdTASK_PARALLEL_ASYNC] vipdrv_signal"
      },
      {
        "name": "disable_recover",
        "type": "vipdrv_atomic",
        "val": "[if vpmdTASK_QUEUE_USED & if vpmdTASK_PARALLEL_ASYNC] vipdrv_atomic"
      },
      {
        "name": "irq_queue",
        "type": "void*",
        "val": "[if vpmdTASK_QUEUE_USED & if vpmdTASK_PARALLEL_ASYNC] void*"
      },
      {
        "name": "irq_value",
        "type": "volatile vip_uint32_t*",
        "val": "[if vpmdTASK_QUEUE_USED & if vpmdTASK_PARALLEL_ASYNC] volatile vip_uint32_t*"
      },
      {
        "name": "tskTCB",
        "type": "vipdrv_task_control_block_t",
        "val": "[if vpmdTASK_QUEUE_USED & if vpmdTASK_PARALLEL_ASYNC] vipdrv_task_control_block_t"
      },
      {
        "name": "read_queue_cnt",
        "type": "volatile vip_uint32_t",
        "val": "[!(if vpmdTASK_QUEUE_USED)] volatile vip_uint32_t"
      },
      {
        "name": "send_notify_cnt",
        "type": "volatile vip_uint32_t",
        "val": "[if vpmdTASK_DISPATCH_DEBUG & if vpmdTASK_PARALLEL_SYNC] volatile vip_uint32_t"
      },
      {
        "name": "submit_hw_cnt",
        "type": "volatile vip_uint32_t",
        "val": "[if vpmdTASK_DISPATCH_DEBUG & elif vpmdTASK_SERIAL_SYNC] volatile vip_uint32_t"
      },
      {
        "name": "wait_hw_cnt",
        "type": "volatile vip_uint32_t",
        "val": "[if vpmdTASK_DISPATCH_DEBUG & elif vpmdTASK_SERIAL_SYNC] volatile vip_uint32_t"
      },
      {
        "name": "recover_done_cnt",
        "type": "volatile vip_uint32_t",
        "val": "[if vpmdTASK_DISPATCH_DEBUG & elif vpmdTASK_PARALLEL_ASYNC] volatile vip_uint32_t"
      },
      {
        "name": "mem_prop",
        "type": "vipdrv_mem_property_t*",
        "val": "[if vpmdTASK_DISPATCH_DEBUG & elif vpmdTASK_PARALLEL_ASYNC] vipdrv_mem_property_t*",
        "sub": "vipdrv_mem_property_t"
      },
      {
        "name": "share_mem_device_vis",
        "type": "vip_uint64_t",
        "val": "[if vpmdENABLE_MMU] vip_uint64_t"
      }
    ]
  },
  "vipdrv_hardware_t": {
    "name": "struct _vipdrv_hardware",
    "cat": "drv",
    "loc": "vip_drv/src/vip_drv_hardware.h:156-239",
    "role": "单 NPU Core 硬件运行时状态机：持有寄存器基址、WAIT-LINK 环形表、IRQ 等待与 PM 状态。",
    "fields": [
      {
        "name": "core_id",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "core_index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "device",
        "type": "vipdrv_device_t*",
        "val": "vipdrv_device_t*",
        "sub": "vipdrv_device_t"
      },
      {
        "name": "reg_base",
        "type": "volatile void*",
        "val": "volatile void*",
        "key": true
      },
      {
        "name": "irq_queue",
        "type": "void*",
        "val": "void*"
      },
      {
        "name": "irq_count",
        "type": "vipdrv_atomic*",
        "val": "[if !vpmdENABLE_POLLING] vipdrv_atomic*"
      },
      {
        "name": "irq_value",
        "type": "volatile vip_uint32_t*",
        "val": "[if !vpmdENABLE_POLLING] volatile vip_uint32_t*",
        "key": true
      },
      {
        "name": "irq_local_value",
        "type": "volatile vip_uint32_t",
        "val": "volatile vip_uint32_t"
      },
      {
        "name": "pwr_management",
        "type": "vipdrv_pm_t",
        "val": "vipdrv_pm_t",
        "sub": "vipdrv_pm_t",
        "key": true
      },
      {
        "name": "core_fscale_percent",
        "type": "vip_uint8_t",
        "val": "[if vpmdENABLE_POWER_MANAGEMENT] vip_uint8_t"
      },
      {
        "name": "disable_clock_suspend",
        "type": "vip_uint32_t",
        "val": "[if vpmdENABLE_POWER_MANAGEMENT] vip_uint32_t"
      },
      {
        "name": "clock_suspended",
        "type": "vip_bool_e",
        "val": "[if vpmdENABLE_POWER_MANAGEMENT] vip_bool_e"
      },
      {
        "name": "idle",
        "type": "vipdrv_atomic",
        "val": "[if vpmdENABLE_POWER_MANAGEMENT & if vpmdENABLE_CLOCK_SUSPEND] vipdrv_atomic"
      },
      {
        "name": "user_submit_count",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "hw_submit_count",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "reg_mutex",
        "type": "vipdrv_mutex",
        "val": "vipdrv_mutex"
      },
      {
        "name": "wait_thread_handle",
        "type": "void*",
        "val": "[if vpmdENABLE_MULTIPLE_TASK] void*"
      },
      {
        "name": "tcb_index",
        "type": "volatile vip_uint32_t",
        "val": "[if vpmdENABLE_MULTIPLE_TASK & if vpmdTASK_PARALLEL_SYNC] volatile vip_uint32_t"
      },
      {
        "name": "core_thread_run_signal",
        "type": "vipdrv_signal",
        "val": "[if vpmdENABLE_MULTIPLE_TASK & if vpmdTASK_PARALLEL_SYNC] vipdrv_signal"
      },
      {
        "name": "core_thread_exit_signal",
        "type": "vipdrv_signal",
        "val": "[if vpmdENABLE_MULTIPLE_TASK & if vpmdTASK_PARALLEL_SYNC] vipdrv_signal"
      },
      {
        "name": "dispatch",
        "type": "volatile vip_bool_e",
        "val": "[if vpmdENABLE_MULTIPLE_TASK & if vpmdTASK_PARALLEL_SYNC] volatile vip_bool_e"
      },
      {
        "name": "wl_memory",
        "type": "vipdrv_video_memory_t",
        "val": "[if vpmdENABLE_MULTIPLE_TASK & if vpmdTASK_PARALLEL_SYNC] vipdrv_video_memory_t"
      },
      {
        "name": "wl_table",
        "type": "vipdrv_wait_link_table_t [WL_TABLE_COUNT]",
        "val": "[if vpmdENABLE_MULTIPLE_TASK & elif vpmdTASK_PARALLEL_ASYNC] vipdrv_wait_link_table_t [WL_TABLE_COUNT]"
      },
      {
        "name": "wl_start_index",
        "type": "volatile vip_uint32_t",
        "val": "[if vpmdENABLE_MULTIPLE_TASK & elif vpmdTASK_PARALLEL_ASYNC] volatile vip_uint32_t"
      },
      {
        "name": "wl_end_index",
        "type": "volatile vip_uint32_t",
        "val": "[if vpmdENABLE_MULTIPLE_TASK & elif vpmdTASK_PARALLEL_ASYNC] volatile vip_uint32_t"
      },
      {
        "name": "MMU_flush_table",
        "type": "vipdrv_mmu_cmd_t [WL_TABLE_COUNT]",
        "val": "[if vpmdENABLE_MULTIPLE_TASK & elif vpmdTASK_PARALLEL_ASYNC] vipdrv_mmu_cmd_t [WL_TABLE_COUNT]"
      },
      {
        "name": "MMU_flush",
        "type": "vipdrv_mmu_cmd_t",
        "val": "[if vpmdENABLE_MMU & if vpmdTASK_PARALLEL_ASYNC] vipdrv_mmu_cmd_t"
      },
      {
        "name": "MMU_switch",
        "type": "vipdrv_mmu_cmd_t",
        "val": "[if vpmdENABLE_MMU & !(if vpmdTASK_PARALLEL_ASYNC)] vipdrv_mmu_cmd_t"
      },
      {
        "name": "flush_mmu",
        "type": "volatile vip_bool_e",
        "val": "[if vpmdENABLE_MMU & !(if vpmdTASK_PARALLEL_ASYNC)] volatile vip_bool_e",
        "key": true
      },
      {
        "name": "flushed_mmu_generation",
        "type": "volatile vip_uint32_t",
        "val": "[if vpmdENABLE_MMU] volatile vip_uint32_t"
      },
      {
        "name": "recovery_times",
        "type": "volatile vip_int8_t",
        "val": "[if vpmdENABLE_MMU & if vpmdMMU_SINGLE_PAGE] volatile vip_int8_t"
      },
      {
        "name": "previous_task_id",
        "type": "vip_uint32_t*",
        "val": "[if vpmdENABLE_RECOVERY] vip_uint32_t*"
      },
      {
        "name": "previous_subtask_index",
        "type": "vip_uint32_t*",
        "val": "vip_uint32_t*"
      },
      {
        "name": "pre_start_index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "pre_end_index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "init_done",
        "type": "vip_bool_e",
        "val": "vip_bool_e"
      },
      {
        "name": "cur_mmu_id",
        "type": "volatile vipdrv_mmu_id_t",
        "val": "volatile vipdrv_mmu_id_t",
        "key": true
      },
      {
        "name": "get_notify_cnt",
        "type": "volatile vip_uint32_t",
        "val": "[if vpmdENABLE_MMU] volatile vip_uint32_t"
      },
      {
        "name": "submit_hw_cnt",
        "type": "volatile vip_uint32_t",
        "val": "[if vpmdTASK_DISPATCH_DEBUG & if vpmdTASK_PARALLEL_SYNC] volatile vip_uint32_t"
      },
      {
        "name": "wait_hw_cnt",
        "type": "volatile vip_uint32_t",
        "val": "[if vpmdTASK_DISPATCH_DEBUG & if vpmdTASK_PARALLEL_SYNC] volatile vip_uint32_t"
      }
    ]
  },
  "vipdrv_pm_t": {
    "name": "struct _vipdrv_pm",
    "cat": "drv",
    "loc": "vip_drv/src/vip_drv_pm.h:144-165",
    "role": "NPU Core 6 态电源管理状态机 + 200ms 延迟定时关电/时钟门控与并发计数。",
    "fields": [
      {
        "name": "state",
        "type": "volatile vipdrv_power_state_e",
        "val": "OFF(8) | IDLE(1) | READY(2) | RUN(4) | SUSPEND(32) | STOP(16)",
        "key": true
      },
      {
        "name": "mutex",
        "type": "vipdrv_recursive_mutex",
        "val": "vipdrv_recursive_mutex",
        "key": true
      },
      {
        "name": "resume_signal",
        "type": "vipdrv_signal",
        "val": "vipdrv_signal"
      },
      {
        "name": "last_state",
        "type": "vipdrv_power_state_e",
        "val": "[if vpmdENABLE_SUSPEND_RESUME] vipdrv_power_state_e"
      },
      {
        "name": "timer",
        "type": "vipdrv_timer",
        "val": "[if vpmdENABLE_SUSPEND_RESUME] vipdrv_timer",
        "key": true
      },
      {
        "name": "signal",
        "type": "vipdrv_signal",
        "val": "[if vpmdPOWER_OFF_TIMEOUT] vipdrv_signal"
      },
      {
        "name": "thread",
        "type": "void*",
        "val": "[if vpmdPOWER_OFF_TIMEOUT] void*"
      },
      {
        "name": "thread_running",
        "type": "volatile vip_uint8_t",
        "val": "[if vpmdPOWER_OFF_TIMEOUT] volatile vip_uint8_t"
      },
      {
        "name": "enable_timer",
        "type": "vip_uint8_t",
        "val": "[if vpmdPOWER_OFF_TIMEOUT] vip_uint8_t",
        "key": true
      },
      {
        "name": "exit_signal",
        "type": "vipdrv_signal",
        "val": "[if vpmdPOWER_OFF_TIMEOUT] vipdrv_signal"
      },
      {
        "name": "user_power_off",
        "type": "vip_uint8_t",
        "val": "[if vpmdPOWER_OFF_TIMEOUT] vip_uint8_t",
        "key": true
      },
      {
        "name": "user_power_stop",
        "type": "vip_uint8_t",
        "val": "[if vpmdENABLE_USER_CONTROL_POWER] vip_uint8_t"
      }
    ]
  },
  "vipdrv_mmu_info_t": {
    "name": "struct _vipdrv_mmu_info",
    "cat": "mmu",
    "loc": "vip_drv/src/memory/vip_drv_mmu.h:170-197",
    "role": "40-bit MMU 全局核心表：1 个 MTLB 页目录 + STLB 阵列 + 公司 76ed7fe page_generation 单页 TLB 安全版本！",
    "fields": [
      {
        "name": "MTLB",
        "type": "vipdrv_video_memory_t",
        "val": "vipdrv_video_memory_t",
        "sub": "vipdrv_video_memory_t",
        "key": true
      },
      {
        "name": "MTLB_cnt",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "MTLB_info",
        "type": "vipdrv_MTLB_info_t*",
        "val": "vipdrv_MTLB_info_t*",
        "sub": "vipdrv_MTLB_info_t",
        "key": true
      },
      {
        "name": "STLB_memory",
        "type": "vip_uint32_t*",
        "val": "vip_uint32_t*",
        "key": true
      },
      {
        "name": "STLB_info",
        "type": "void**",
        "val": "void**"
      },
      {
        "name": "mmu_mutex",
        "type": "vipdrv_mutex",
        "val": "vipdrv_mutex",
        "key": true
      },
      {
        "name": "page_generation",
        "type": "vip_uint32_t",
        "val": "[if vpmdENABLE_MULTIPLE_TASK] 公司 76ed7fe 修复: 每次 STLB 更新自增，0 表示未刷 TLB",
        "key": true
      },
      {
        "name": "free_list",
        "type": "vipdrv_STLB_info_t [VIPDRV_MMU_PAGE_MAX]",
        "val": "[if vpmdMMU_SINGLE_PAGE] vipdrv_STLB_info_t [VIPDRV_MMU_PAGE_MAX]",
        "sub": "vipdrv_STLB_info_t"
      },
      {
        "name": "mmu_index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "mem_prop",
        "type": "vipdrv_mem_property_t*",
        "val": "vipdrv_mem_property_t*",
        "sub": "vipdrv_mem_property_t"
      }
    ]
  },
  "vipdrv_MTLB_info_t": {
    "name": "struct _vipdrv_MTLB_info",
    "cat": "mmu",
    "loc": "vip_drv/src/memory/vip_drv_mmu.h:163-168",
    "role": "40VA MTLB 位图管理元信息：1GB 槽位占用位图、页粒度类型与关联 STLB 数组。",
    "fields": [
      {
        "name": "bitmap",
        "type": "vip_uint8_t*",
        "val": "vip_uint8_t*",
        "key": true
      },
      {
        "name": "type",
        "type": "vipdrv_mmu_page_type_e",
        "val": "4K / 64K / 1M / 16M page type",
        "key": true
      },
      {
        "name": "STLB",
        "type": "vipdrv_STLB_info_t*",
        "val": "vipdrv_STLB_info_t*",
        "sub": "vipdrv_STLB_info_t",
        "key": true
      },
      {
        "name": "used_cnt",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      }
    ]
  },
  "vipdrv_STLB_info_t": {
    "name": "struct _vipdrv_STLB_info",
    "cat": "mmu",
    "loc": "vip_drv/src/memory/vip_drv_mmu.h:157-161",
    "role": "二级页表物理与 CPU 逻辑地址元数据节点。",
    "fields": [
      {
        "name": "next",
        "type": "struct _vipdrv_STLB_info*",
        "val": "struct _vipdrv_STLB_info*",
        "sub": "vipdrv_STLB_info_t",
        "key": true
      },
      {
        "name": "physical",
        "type": "vip_physical_t",
        "val": "vip_physical_t",
        "key": true
      },
      {
        "name": "logical",
        "type": "vip_uint8_t*",
        "val": "vip_uint8_t*",
        "key": true
      }
    ]
  },
  "vipdrv_video_mem_handle_t": {
    "name": "struct _vipdrv_video_mem_handle",
    "cat": "mmu",
    "loc": "vip_drv/src/memory/vip_drv_video_memory.h:95-105",
    "role": "存入 context->mem_database[mem_id] 的虚拟地址映射句柄，关联共享物理句柄与 MMU 句柄。",
    "fields": [
      {
        "name": "handle",
        "type": "vipdrv_video_mem_phy_handle_t*",
        "val": "vipdrv_video_mem_phy_handle_t*",
        "sub": "vipdrv_video_mem_phy_handle_t",
        "key": true
      },
      {
        "name": "vip_address",
        "type": "vip_address_t",
        "val": "vip_address_t",
        "key": true
      },
      {
        "name": "mmu_id",
        "type": "vipdrv_mmu_id_t",
        "val": "vipdrv_mmu_id_t",
        "key": true
      },
      {
        "name": "mmu_handle",
        "type": "void*",
        "val": "void*",
        "key": true
      }
    ]
  },
  "vipdrv_video_mem_phy_handle_t": {
    "name": "struct _vipdrv_video_mem_phy_handle",
    "cat": "mmu",
    "loc": "vip_drv/src/memory/vip_drv_video_memory.h:129-168",
    "role": "13 路分配器共用的物理页描述符：physical_table[]/size_table[] 经 vipdrv_mmu_map 写入 STLB。",
    "fields": [
      {
        "name": "allocator_type",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "mem_flag",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "size",
        "type": "vip_size_t",
        "val": "vip_size_t",
        "key": true
      },
      {
        "name": "align",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "pid",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "user_logical",
        "type": "vip_uint8_t*",
        "val": "vip_uint8_t*"
      },
      {
        "name": "kerl_logical",
        "type": "vip_uint8_t*",
        "val": "vip_uint8_t*"
      },
      {
        "name": "flush_handle",
        "type": "void*",
        "val": "void*"
      },
      {
        "name": "alloc_handle",
        "type": "void*",
        "val": "void*"
      },
      {
        "name": "alloc_handle_ext",
        "type": "void*",
        "val": "void*"
      },
      {
        "name": "physical_num",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "physical_table",
        "type": "vip_physical_t*",
        "val": "vip_physical_t*",
        "key": true
      },
      {
        "name": "size_table",
        "type": "vip_size_t*",
        "val": "vip_size_t*"
      },
      {
        "name": "device_vis",
        "type": "vip_uint64_t",
        "val": "vip_uint64_t"
      },
      {
        "name": "allocator",
        "type": "vipdrv_allocator_t*",
        "val": "vipdrv_allocator_t*",
        "sub": "vipdrv_allocator_t",
        "key": true
      },
      {
        "name": "ref_count",
        "type": "volatile vip_uint32_t",
        "val": "volatile vip_uint32_t",
        "key": true
      }
    ]
  },
  "vipdrv_video_memory_t": {
    "name": "struct _vipdrv_video_memory",
    "cat": "mmu",
    "loc": "vip_drv/src/memory/vip_drv_video_memory.h:107-114",
    "role": "内核内部显存简明句柄（如 MTLB / WLFE / MMU_entry 本体）。",
    "fields": [
      {
        "name": "mem_id",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "physical",
        "type": "vip_address_t",
        "val": "vip_address_t",
        "key": true
      },
      {
        "name": "logical",
        "type": "void*",
        "val": "void*",
        "key": true
      },
      {
        "name": "size",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      }
    ]
  },
  "vipdrv_mem_property_t": {
    "name": "struct _vipdrv_mem_property",
    "cat": "mmu",
    "loc": "vip_drv/src/memory/vip_drv_video_memory.h:116-127",
    "role": "每组独立 MMU 域属性：记录 MMU_entry / flush_mem / switch_mem。",
    "fields": [
      {
        "name": "MMU_entry",
        "type": "vipdrv_video_memory_t",
        "val": "vipdrv_video_memory_t",
        "sub": "vipdrv_video_memory_t",
        "key": true
      },
      {
        "name": "default_mem",
        "type": "vipdrv_video_memory_t",
        "val": "[if vpmdENABLE_MMU] vipdrv_video_memory_t",
        "key": true
      },
      {
        "name": "mmu_flush_mem",
        "type": "vipdrv_video_memory_t",
        "val": "[if vpmdENABLE_MMU] vipdrv_video_memory_t",
        "key": true
      },
      {
        "name": "mmu_flush_virtual",
        "type": "vip_virtual_t",
        "val": "[if vpmdENABLE_MMU] vip_virtual_t"
      },
      {
        "name": "mmu_switch_mem",
        "type": "vipdrv_video_memory_t",
        "val": "[if vpmdENABLE_MMU] vipdrv_video_memory_t"
      },
      {
        "name": "mmu_switch_virtual",
        "type": "vip_virtual_t",
        "val": "[if vpmdENABLE_MMU] vip_virtual_t"
      },
      {
        "name": "index",
        "type": "vip_uint32_t",
        "val": "[if vpmdENABLE_MMU] vip_uint32_t",
        "key": true
      },
      {
        "name": "device_vis",
        "type": "vip_uint64_t",
        "val": "vip_uint64_t"
      }
    ]
  },
  "vipdrv_allocator_t": {
    "name": "struct _vipdrv_allocator",
    "cat": "mmu",
    "loc": "vip_drv/src/memory/vip_drv_mem_allocator.h:140-149",
    "role": "面向对象的显存分配器基类（vip_drv_mem_allocator_array.h 注册 13 个实例描述符）。",
    "fields": [
      {
        "name": "callback",
        "type": "vipdrv_allocator_callback_t",
        "val": "vipdrv_allocator_callback_t",
        "key": true
      },
      {
        "name": "alctor_type",
        "type": "vipdrv_allocator_type_e",
        "val": "vipdrv_allocator_type_e",
        "key": true
      },
      {
        "name": "mem_flag",
        "type": "vipdrv_mem_flag_e",
        "val": "vipdrv_mem_flag_e"
      },
      {
        "name": "name",
        "type": "const vip_char_t*",
        "val": "const vip_char_t*",
        "key": true
      },
      {
        "name": "mmu_map",
        "type": "vip_uint8_t",
        "val": "vip_uint8_t",
        "key": true
      },
      {
        "name": "device_vis",
        "type": "vip_uint64_t",
        "val": "vip_uint64_t",
        "key": true
      }
    ]
  },
  "vipdrv_queue_t": {
    "name": "struct _vipdrv_queue",
    "cat": "task",
    "loc": "vip_drv/src/vip_drv_util.h:165-173",
    "role": "tskTCB_queue 真身！由 vipdrv_mutex 保护，vpmdENABLE_PREEMPTION=1 时内含 max_heap 优先级堆队列 (无 list_head)。",
    "fields": [
      {
        "name": "mutex",
        "type": "vipdrv_mutex",
        "val": "vipdrv_mutex 互斥信号量",
        "key": true
      },
      {
        "name": "queue_stop",
        "type": "vip_bool_e",
        "val": "vip_bool_e",
        "key": true
      },
      {
        "name": "queue",
        "type": "vipdrv_priority_queue_t",
        "val": "[vpmdENABLE_PREEMPTION] vipdrv_priority_queue_t (max_heap；关闭抢占时为 vipdrv_fifo_queue)",
        "sub": "vipdrv_priority_queue_t",
        "key": true
      }
    ]
  },
  "vipdrv_priority_queue_t": {
    "name": "struct _vipdrv_priority_queue",
    "cat": "task",
    "loc": "vip_drv/src/vip_drv_util.h:150-155",
    "role": "优先级任务队列：max_heap 是 vipdrv_max_heap_t 数组 (task_heap_count+1 个，末元素 max_heap[max_heap_count] 为链表哨兵，util.c:279-281/390)。",
    "fields": [
      {
        "name": "max_heap",
        "type": "vipdrv_max_heap_t*",
        "val": "vipdrv_max_heap_t*",
        "sub": "vipdrv_max_heap_t",
        "key": true
      },
      {
        "name": "max_heap_count",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "cur_count",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "sum_count",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      }
    ]
  },
  "vipdrv_max_heap_t": {
    "name": "struct _vipdrv_max_heap",
    "cat": "task",
    "loc": "vip_drv/src/vip_drv_util.h:143-148",
    "role": "单个任务堆：head 是 vipdrv_queue_node_t 数组 (QUEUE_CAPABILITY 槽) 按 parent=(i-1)/2 维护二叉最大堆 (util.c:319-355)；非空堆经 left/right 串成按 head[0] 排序的双向链 (util.c:476-493)。",
    "fields": [
      {
        "name": "head",
        "type": "vipdrv_queue_node_t*",
        "val": "vipdrv_queue_node_t*",
        "sub": "vipdrv_queue_node_t",
        "key": true
      },
      {
        "name": "property",
        "type": "vipdrv_queue_property_t",
        "val": "vipdrv_queue_property_t",
        "key": true
      },
      {
        "name": "left",
        "type": "struct _vipdrv_max_heap*",
        "val": "struct _vipdrv_max_heap*",
        "sub": "vipdrv_max_heap_t",
        "key": true
      },
      {
        "name": "right",
        "type": "struct _vipdrv_max_heap*",
        "val": "struct _vipdrv_max_heap*",
        "sub": "vipdrv_max_heap_t",
        "key": true
      }
    ]
  },
  "vipdrv_queue_node_t": {
    "name": "struct _vipdrv_queue_node",
    "cat": "task",
    "loc": "vip_drv/src/vip_drv_util.h:137-141",
    "role": "优先队列节点（记录入堆顺序 index 与数据负载 data 指针）。",
    "fields": [
      {
        "name": "index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "data",
        "type": "vipdrv_queue_data_t*",
        "val": "vipdrv_queue_data_t*",
        "sub": "vipdrv_queue_data_t",
        "key": true
      }
    ]
  },
  "vipdrv_queue_data_t": {
    "name": "struct _vipdrv_queue_data",
    "cat": "task",
    "loc": "vip_drv/src/vip_drv_util.h:106-121",
    "role": "排队任务描述符（源码原生命名 v1/v2：v1=task_id，v2=推理状态，外加 res_mask 与 priority）。",
    "fields": [
      {
        "name": "v1",
        "type": "volatile vip_uint32_t",
        "val": "源码字段名 v1 (存储 task_id)",
        "key": true
      },
      {
        "name": "v2",
        "type": "volatile vip_status_e",
        "val": "源码字段名 v2 (/* the status of task inference */)",
        "key": true
      },
      {
        "name": "time",
        "type": "vip_uint64_t",
        "val": "vip_uint64_t",
        "key": true
      },
      {
        "name": "res_mask",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "l2_size",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "priority",
        "type": "vip_uint8_t",
        "val": "[if vpmdENABLE_L2_SCHEDULE] vip_uint8_t",
        "key": true
      }
    ]
  },
  "vipdrv_task_t": {
    "name": "struct _vipdrv_task",
    "cat": "task",
    "loc": "vip_drv/src/task/vip_drv_task_common.h:109-119",
    "role": "子任务绑定描述符（所属设备 device、起始核心 core_index、占用核数 core_cnt）。",
    "fields": [
      {
        "name": "task_id",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "subtask_index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "subtask_count",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "device",
        "type": "vipdrv_device_t*",
        "val": "vipdrv_device_t*",
        "sub": "vipdrv_device_t",
        "key": true
      },
      {
        "name": "core_index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "core_cnt",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      }
    ]
  },
  "vipdrv_task_control_block_t": {
    "name": "struct _vipdrv_task_control_block",
    "cat": "task",
    "loc": "vip_drv/src/task/vip_drv_task_common.h:121-142",
    "role": "TSK 任务控制块：持有 task/status/cancel_mutex/queue_data 与 wait_signal。",
    "fields": [
      {
        "name": "task",
        "type": "vipdrv_task_t",
        "val": "vipdrv_task_t",
        "sub": "vipdrv_task_t",
        "key": true
      },
      {
        "name": "status",
        "type": "volatile vipdrv_task_status_e",
        "val": "volatile vipdrv_task_status_e",
        "key": true
      },
      {
        "name": "cancel_mutex",
        "type": "vipdrv_mutex",
        "val": "vipdrv_mutex",
        "key": true
      },
      {
        "name": "hw_ready_mask",
        "type": "volatile vip_uint8_t",
        "val": "volatile vip_uint8_t"
      },
      {
        "name": "queue_data",
        "type": "vipdrv_queue_data_t*",
        "val": "[if vpmdTASK_QUEUE_USED & if vpmdTASK_PARALLEL_ASYNC] vipdrv_queue_data_t*",
        "sub": "vipdrv_queue_data_t",
        "key": true
      },
      {
        "name": "wait_signal",
        "type": "vipdrv_signal",
        "val": "[if vpmdTASK_QUEUE_USED] vipdrv_signal",
        "key": true
      },
      {
        "name": "time_out",
        "type": "vip_uint32_t",
        "val": "[if vpmdTASK_QUEUE_USED] vip_uint32_t",
        "key": true
      },
      {
        "name": "l2_size",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "l2_addr",
        "type": "vip_uint32_t",
        "val": "[if vpmdENABLE_L2_SCHEDULE] vip_uint32_t"
      }
    ]
  },
  "nbglk_segment_t": {
    "name": "struct _nbg_segment",
    "cat": "nbg",
    "loc": "nbg_linker/inc/nbg_lk_network.h:367-410",
    "role": "NBG 链接分段单元（network->segments[i] 数组元素，区分 NPU 硬件段与 CPU Hook 段）。",
    "fields": [
      {
        "name": "network",
        "type": "vip_network",
        "val": "vip_network"
      },
      {
        "name": "index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "operation_cnt",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "operations",
        "type": "nbg_desc_operation_t*",
        "val": "nbg_desc_operation_t*"
      },
      {
        "name": "name",
        "type": "vip_char_t*",
        "val": "vip_char_t*"
      },
      {
        "name": "sh_cmd_buffer",
        "type": "nbglk_videomemory_t",
        "val": "nbglk_videomemory_t"
      },
      {
        "name": "states_buffer",
        "type": "nbglk_videomemory_t",
        "val": "nbglk_videomemory_t",
        "key": true
      },
      {
        "name": "command_size",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "is_sw_segm",
        "type": "volatile vip_bool_e",
        "val": "volatile vip_bool_e"
      },
      {
        "name": "sw_segm",
        "type": "nbglk_sw_base_t*",
        "val": "nbglk_sw_base_t*"
      },
      {
        "name": "split_info",
        "type": "nbglk_split_info_t*",
        "val": "nbglk_split_info_t*"
      },
      {
        "name": "record_list",
        "type": "nbglk_hashmap_t",
        "val": "nbglk_hashmap_t"
      },
      {
        "name": "start_time",
        "type": "vip_uint64_t",
        "val": "[if vpmdENABLE_RECORD_INFO] vip_uint64_t"
      },
      {
        "name": "end_time",
        "type": "vip_uint64_t",
        "val": "[if vpmdENABLE_CNN_PROFILING] vip_uint64_t"
      },
      {
        "name": "core_id_mask",
        "type": "vip_uint8_t",
        "val": "[if vpmdENABLE_CNN_PROFILING] vip_uint8_t"
      },
      {
        "name": "submitted",
        "type": "vip_uint8_t",
        "val": "[if vpmdENABLE_CNN_PROFILING] vip_uint8_t"
      },
      {
        "name": "uid",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "bp_hook_cnt",
        "type": "vip_uint32_t",
        "val": "[if vpmdENABLE_CAPTURE || vpmdENABLE_CNN_PROFILING] vip_uint32_t"
      },
      {
        "name": "bp_hooks",
        "type": "nbglk_hook_info_t**",
        "val": "[if vpmdENABLE_CANCELATION > 1] nbglk_hook_info_t**"
      },
      {
        "name": "multi_core",
        "type": "nbglk_multicore_patch_info_t",
        "val": "[if vpmdENABLE_CANCELATION > 1] nbglk_multicore_patch_info_t"
      },
      {
        "name": "l2_patch",
        "type": "nbglk_l2_sram_patch_info_t",
        "val": "nbglk_l2_sram_patch_info_t"
      }
    ]
  },
  "nbglk_device_t": {
    "name": "struct _nbglk_device",
    "cat": "nbg",
    "loc": "nbg_linker/inc/nbg_lk_context.h:103-124",
    "role": "libNBGlinker.so 单设备状态描述符（SRAM / device_vis / hw_target）。",
    "fields": [
      {
        "name": "index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "core_count",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "core_id",
        "type": "vip_uint32_t*",
        "val": "vip_uint32_t*"
      },
      {
        "name": "axi_sram_base",
        "type": "vip_virtual_t",
        "val": "vip_virtual_t"
      },
      {
        "name": "axi_sram_size",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "hw_target",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "hw_type",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "vip_sram_base",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "vip_sram_size",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "l2_sram_base",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "l2_sram_size",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "device_vis",
        "type": "vip_uint64_t",
        "val": "vip_uint64_t",
        "key": true
      },
      {
        "name": "mem_align_size",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "share_mem_device_vis",
        "type": "vip_uint64_t",
        "val": "vip_uint64_t"
      }
    ]
  },
  "nbglk_context_t": {
    "name": "struct _nbglk_context",
    "cat": "nbg",
    "loc": "nbg_linker/inc/nbg_lk_context.h:126-141",
    "role": "libNBGlinker.so 用户态全局上下文（持有 devices[] 设备数组与 initialize 引用计数）。",
    "fields": [
      {
        "name": "initialize",
        "type": "volatile vip_int8_t",
        "val": "volatile vip_int8_t",
        "key": true
      },
      {
        "name": "initialize_mutex",
        "type": "void*",
        "val": "void*"
      },
      {
        "name": "device_count",
        "type": "vip_uint32_t",
        "val": "[if vpmdENABLE_MULTIPLE_TASK] vip_uint32_t",
        "key": true
      },
      {
        "name": "devices",
        "type": "nbglk_device_t*",
        "val": "nbglk_device_t*",
        "sub": "nbglk_device_t",
        "key": true
      },
      {
        "name": "file_path",
        "type": "vip_char_t*",
        "val": "vip_char_t*"
      },
      {
        "name": "func_config",
        "type": "viphal_feature_config_t",
        "val": "viphal_feature_config_t"
      }
    ]
  },
  "vip_network_t": {
    "name": "struct _vip_network",
    "cat": "nbg",
    "loc": "nbg_linker/inc/nbg_lk_network.h:450-641",
    "role": "libNBGlinker.so 核心运行时网络实例：解析 VPMN，挂载段表 segments[]、Coeff 与输入/输出表。",
    "fields": [
      {
        "name": "object",
        "type": "nbglk_object_t",
        "val": "nbglk_object_t"
      },
      {
        "name": "context",
        "type": "nbglk_context",
        "val": "nbglk_context",
        "sub": "nbglk_context_t"
      },
      {
        "name": "device",
        "type": "nbglk_device_t*",
        "val": "nbglk_device_t*"
      },
      {
        "name": "core_index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "no_schedule",
        "type": "vip_uint8_t",
        "val": "vip_uint8_t"
      },
      {
        "name": "nbg_desc",
        "type": "nbg_fmt_descriptor_t",
        "val": "nbg_fmt_descriptor_t",
        "sub": "nbg_fmt_descriptor_t",
        "key": true
      },
      {
        "name": "op_property",
        "type": "nbglk_op_property_t*",
        "val": "nbglk_op_property_t*"
      },
      {
        "name": "hook_infos",
        "type": "nbglk_hook_info_t*",
        "val": "nbglk_hook_info_t*"
      },
      {
        "name": "coeff_header",
        "type": "nbglk_videomemory_t",
        "val": "nbglk_videomemory_t"
      },
      {
        "name": "coeff_data",
        "type": "nbglk_videomemory_t",
        "val": "nbglk_videomemory_t"
      },
      {
        "name": "nnCmds",
        "type": "nbglk_videomemory_t",
        "val": "nbglk_videomemory_t"
      },
      {
        "name": "tpCmds",
        "type": "nbglk_videomemory_t",
        "val": "nbglk_videomemory_t"
      },
      {
        "name": "gdmaCmds",
        "type": "nbglk_videomemory_t",
        "val": "nbglk_videomemory_t"
      },
      {
        "name": "edmaCmds",
        "type": "nbglk_videomemory_t",
        "val": "nbglk_videomemory_t"
      },
      {
        "name": "ppu_instr",
        "type": "nbglk_videomemory_t",
        "val": "nbglk_videomemory_t"
      },
      {
        "name": "dyna_io",
        "type": "nbglk_videomemory_t",
        "val": "nbglk_videomemory_t"
      },
      {
        "name": "ICD",
        "type": "nbglk_videomemory_t",
        "val": "nbglk_videomemory_t"
      },
      {
        "name": "load_states",
        "type": "vip_uint8_t*",
        "val": "vip_uint8_t*"
      },
      {
        "name": "memory_pool",
        "type": "nbglk_pool_patch_info_t",
        "val": "nbglk_pool_patch_info_t",
        "key": true
      },
      {
        "name": "nllm_sequence_length",
        "type": "nbglk_generic_patch_list_info_t",
        "val": "nbglk_generic_patch_list_info_t"
      },
      {
        "name": "nllm_input_offset",
        "type": "nbglk_generic_patch_list_info_t",
        "val": "[if vpmdENABLE_NLLM] nbglk_generic_patch_list_info_t"
      },
      {
        "name": "network_state",
        "type": "volatile vip_network_state_e",
        "val": "[if vpmdENABLE_NLLM] volatile vip_network_state_e"
      },
      {
        "name": "dup_type",
        "type": "volatile nbglk_dup_type_e",
        "val": "volatile nbglk_dup_type_e"
      },
      {
        "name": "create_type",
        "type": "nbg_create_network_from_e",
        "val": "nbg_create_network_from_e"
      },
      {
        "name": "max_vipsram_offset",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "max_vipsram_used",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "network_inputs",
        "type": "nbglk_io_patch_info_t*",
        "val": "nbglk_io_patch_info_t*"
      },
      {
        "name": "network_outputs",
        "type": "nbglk_io_patch_info_t*",
        "val": "nbglk_io_patch_info_t*"
      },
      {
        "name": "gdma_region_base",
        "type": "nbglk_gdma_region_base_t*",
        "val": "nbglk_gdma_region_base_t*"
      },
      {
        "name": "flexa_dma_sbi_param",
        "type": "nbglk_flexa_dma_sbi_param_t",
        "val": "[if vpmdGENERIC_DMA] nbglk_flexa_dma_sbi_param_t"
      },
      {
        "name": "dma_global_cmd",
        "type": "nbglk_videomemory_t",
        "val": "[if vpmdFLEXA_DMA] nbglk_videomemory_t"
      },
      {
        "name": "dma_local_cmd",
        "type": "nbglk_videomemory_t",
        "val": "[if vpmdFLEXA_DMA] nbglk_videomemory_t"
      },
      {
        "name": "dma_enabled_mask",
        "type": "vip_uint32_t",
        "val": "[if vpmdFLEXA_DMA] vip_uint32_t"
      },
      {
        "name": "dpp_param",
        "type": "nbglk_denoise_post_process_t",
        "val": "[if vpmdFLEXA_DMA] nbglk_denoise_post_process_t"
      },
      {
        "name": "dataGenerator",
        "type": "vip_pattern_generator_t",
        "val": "[if vpmdFLEXA_DMA] vip_pattern_generator_t"
      },
      {
        "name": "dataGeneratorDual",
        "type": "vip_pattern_generator_t",
        "val": "[if vpmdFLEXA_DMA] vip_pattern_generator_t"
      },
      {
        "name": "vbus_seq_ctl",
        "type": "vip_flexa_dma_vbus_seq_ctl_t",
        "val": "[if vpmdFLEXA_DMA] vip_flexa_dma_vbus_seq_ctl_t"
      },
      {
        "name": "segments",
        "type": "nbglk_segment_t*",
        "val": "[if vpmdFLEXA_DMA] nbglk_segment_t*",
        "sub": "nbglk_segment_t",
        "key": true
      },
      {
        "name": "segment_num",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "init_commands",
        "type": "nbglk_videomemory_t",
        "val": "nbglk_videomemory_t"
      },
      {
        "name": "flash",
        "type": "nbglk_videomemory_t",
        "val": "nbglk_videomemory_t"
      },
      {
        "name": "coeff_property",
        "type": "nbglk_coeff_property_t*",
        "val": "nbglk_coeff_property_t*"
      },
      {
        "name": "coeff_count",
        "type": "vip_uint32_t",
        "val": "[if vpmdPRELOAD_COEFF] vip_uint32_t"
      },
      {
        "name": "nn_header_size",
        "type": "vip_uint32_t",
        "val": "[if vpmdPRELOAD_COEFF] vip_uint32_t"
      },
      {
        "name": "app_preload_coeff",
        "type": "nbglk_videomemory_t*",
        "val": "[if vpmdPRELOAD_COEFF] nbglk_videomemory_t*"
      },
      {
        "name": "app_preload_in_axisram",
        "type": "vip_uint8_t",
        "val": "[if vpmdPRELOAD_COEFF] vip_uint8_t"
      },
      {
        "name": "preload_instr",
        "type": "nbglk_videomemory_t",
        "val": "[if vpmdPRELOAD_COEFF] nbglk_videomemory_t"
      },
      {
        "name": "preload_cmd",
        "type": "nbglk_videomemory_t",
        "val": "[if vpmdPRELOAD_COEFF & if vpmdPRELOAD_COEFF > 1] nbglk_videomemory_t"
      },
      {
        "name": "preload_cmd_size",
        "type": "vip_uint32_t",
        "val": "[if vpmdPRELOAD_COEFF & if vpmdPRELOAD_COEFF > 1] vip_uint32_t"
      },
      {
        "name": "capture_done",
        "type": "volatile vip_uint8_t",
        "val": "[if vpmdPRELOAD_COEFF & if vpmdPRELOAD_COEFF > 1] volatile vip_uint8_t"
      },
      {
        "name": "total_time",
        "type": "vip_uint64_t",
        "val": "[if vpmdENABLE_CAPTURE || (vpmdENABLE_HANG_DUMP > 1)] vip_uint64_t"
      },
      {
        "name": "nld",
        "type": "nbglk_nld_t",
        "val": "[if vpmdENABLE_CNN_PROFILING] nbglk_nld_t"
      },
      {
        "name": "change_ppu_param",
        "type": "volatile vip_uint8_t",
        "val": "[if vpmdENABLE_LAYER_DUMP] volatile vip_uint8_t"
      },
      {
        "name": "ppu_param_info",
        "type": "vip_ppu_param_patch_info_t*",
        "val": "[if vpmdENABLE_CHANGE_PPU_PARAM] vip_ppu_param_patch_info_t*"
      },
      {
        "name": "ppu_work_dim",
        "type": "vip_uint8_t",
        "val": "[if vpmdENABLE_CHANGE_PPU_PARAM] vip_uint8_t"
      },
      {
        "name": "stop_cmds",
        "type": "nbglk_videomemory_t",
        "val": "[if vpmdENABLE_CHANGE_PPU_PARAM] nbglk_videomemory_t"
      },
      {
        "name": "mpsync_cmd_total",
        "type": "vip_uint32_t",
        "val": "[if vpmdENABLE_CANCELATION > 1] vip_uint32_t"
      },
      {
        "name": "mpsync_cmds",
        "type": "nbglk_mpsync_cmd_t*",
        "val": "[if vpmdENABLE_MULTIPLE_VIP] nbglk_mpsync_cmd_t*"
      },
      {
        "name": "mpsync_cmd_count",
        "type": "vip_uint32_t",
        "val": "[if vpmdENABLE_MULTIPLE_VIP] vip_uint32_t"
      },
      {
        "name": "repatch_mutex",
        "type": "void*",
        "val": "[if vpmdENABLE_MULTIPLE_VIP] void*"
      },
      {
        "name": "hangcapture_file",
        "type": "viphal_file_t",
        "val": "[if vpmdENABLE_MULTIPLE_TASK] viphal_file_t"
      },
      {
        "name": "halcapture_file",
        "type": "viphal_file_t",
        "val": "[if vpmdENABLE_HANG_DUMP > 1] viphal_file_t"
      },
      {
        "name": "dump_file",
        "type": "viphal_file_t",
        "val": "[if vpmdENABLE_CAPTURE] viphal_file_t"
      },
      {
        "name": "npd",
        "type": "nbglk_ndp_t",
        "val": "[if vpmdTASK_CMD_DUMP] nbglk_ndp_t"
      },
      {
        "name": "checksum",
        "type": "vip_uint32_t [NBGLK_CHECKSUM_MAX]",
        "val": "[if vpmdENABLE_NPD] vip_uint32_t [NBGLK_CHECKSUM_MAX]"
      },
      {
        "name": "check_status",
        "type": "vip_uint8_t [NBGLK_CHECKSUM_MAX]",
        "val": "[if vpmdENABLE_CHECKSUM] vip_uint8_t [NBGLK_CHECKSUM_MAX]"
      },
      {
        "name": "check_sect_status",
        "type": "vip_uint8_t [NBGLK_SECTION_CHECKSUM_MAX]",
        "val": "[if vpmdENABLE_CHECKSUM] vip_uint8_t [NBGLK_SECTION_CHECKSUM_MAX]"
      },
      {
        "name": "fsync_ntcmd_in",
        "type": "nbglk_fsync_cmd_t*",
        "val": "nbglk_fsync_cmd_t*"
      },
      {
        "name": "fsync_ntcmd_out",
        "type": "nbglk_fsync_cmd_t*",
        "val": "[if vpmdFLEXA_SYNC] nbglk_fsync_cmd_t*"
      },
      {
        "name": "parent_network",
        "type": "vip_network",
        "val": "[if vpmdFLEXA_SYNC] vip_network"
      },
      {
        "name": "child_network",
        "type": "nbglk_hashmap_t",
        "val": "nbglk_hashmap_t"
      },
      {
        "name": "postmulshift_update",
        "type": "vip_uint32_t :1",
        "val": "vip_uint32_t :1"
      },
      {
        "name": "lazy_alloc",
        "type": "vip_uint32_t :1",
        "val": "vip_uint32_t :1"
      },
      {
        "name": "realloc_sh_buff",
        "type": "vip_uint32_t :1",
        "val": "vip_uint32_t :1"
      },
      {
        "name": "belong_to_group",
        "type": "vip_uint32_t :1",
        "val": "vip_uint32_t :1"
      },
      {
        "name": "occur_hang",
        "type": "vip_uint32_t :1",
        "val": "vip_uint32_t :1"
      },
      {
        "name": "command_flush_cache",
        "type": "vip_uint32_t :1",
        "val": "vip_uint32_t :1"
      },
      {
        "name": "memory_pool_use_region",
        "type": "vip_uint32_t :1",
        "val": "vip_uint32_t :1"
      },
      {
        "name": "dynamic_io_use_region",
        "type": "vip_uint32_t :1",
        "val": "vip_uint32_t :1"
      },
      {
        "name": "coeff_use_region",
        "type": "vip_uint32_t :1",
        "val": "vip_uint32_t :1"
      },
      {
        "name": "continue_mode",
        "type": "vip_uint32_t :1",
        "val": "vip_uint32_t :1"
      },
      {
        "name": "reserved",
        "type": "vip_uint32_t :22",
        "val": "[if vpmdFLEXA_DMA] vip_uint32_t :22"
      },
      {
        "name": "task_id",
        "type": "vip_uint32_t",
        "val": "[!(if vpmdFLEXA_DMA)] vip_uint32_t"
      },
      {
        "name": "priority",
        "type": "vip_uint8_t",
        "val": "vip_uint8_t"
      },
      {
        "name": "ft_debug",
        "type": "nbglk_net_feature_debug_t",
        "val": "nbglk_net_feature_debug_t"
      },
      {
        "name": "reader",
        "type": "nbg_fmt_reader_t",
        "val": "nbg_fmt_reader_t"
      },
      {
        "name": "videomemory_info",
        "type": "nbglk_video_memory_info_t",
        "val": "nbglk_video_memory_info_t"
      },
      {
        "name": "appset_info",
        "type": "nbglk_app_set_info_t",
        "val": "nbglk_app_set_info_t"
      }
    ]
  },
  "nbg_fmt_descriptor_t": {
    "name": "struct _nbg_fmt_descriptor",
    "cat": "nbg",
    "loc": "nbg_fmt/inc/nbg_fmt_descriptor.h:599-683",
    "role": ".nb (\"VPMN\") 解码总描述符：fixed_header + operations/layers/SH ops/Coeff/HW init 等 16+ 节表。",
    "fields": [
      {
        "name": "fixed",
        "type": "nbg_desc_fixed_header_t",
        "val": "nbg_desc_fixed_header_t"
      },
      {
        "name": "net_info",
        "type": "nbg_desc_network_info_t",
        "val": "nbg_desc_network_info_t"
      },
      {
        "name": "mem_info",
        "type": "nbg_desc_memory_info_t",
        "val": "nbg_desc_memory_info_t"
      },
      {
        "name": "check_sum",
        "type": "nbg_desc_section_checksum_t",
        "val": "nbg_desc_section_checksum_t"
      },
      {
        "name": "inputs",
        "type": "nbg_desc_input_output_t*",
        "val": "nbg_desc_input_output_t*"
      },
      {
        "name": "outputs",
        "type": "nbg_desc_input_output_t*",
        "val": "nbg_desc_input_output_t*"
      },
      {
        "name": "layers",
        "type": "nbg_desc_layer_t*",
        "val": "nbg_desc_layer_t*",
        "key": true
      },
      {
        "name": "operations",
        "type": "nbg_desc_operation_t*",
        "val": "nbg_desc_operation_t*",
        "sub": "nbg_desc_operation_t",
        "key": true
      },
      {
        "name": "coeff_header_table",
        "type": "nbg_desc_data_table_t*",
        "val": "nbg_desc_data_table_t*"
      },
      {
        "name": "coeff_data_table",
        "type": "nbg_desc_data_table_t*",
        "val": "nbg_desc_data_table_t*"
      },
      {
        "name": "ppu_instr_table",
        "type": "nbg_desc_data_table_t*",
        "val": "nbg_desc_data_table_t*"
      },
      {
        "name": "dyna_io_table",
        "type": "nbg_desc_data_table_t*",
        "val": "nbg_desc_data_table_t*"
      },
      {
        "name": "load_states_table",
        "type": "nbg_desc_data_table_t*",
        "val": "nbg_desc_data_table_t*"
      },
      {
        "name": "ppu_param",
        "type": "nbg_desc_ppu_param_t*",
        "val": "nbg_desc_ppu_param_t*"
      },
      {
        "name": "sh_ops",
        "type": "nbg_desc_sh_operation_t*",
        "val": "nbg_desc_sh_operation_t*"
      },
      {
        "name": "sw_ops",
        "type": "nbg_desc_sw_operation_t*",
        "val": "nbg_desc_sw_operation_t*"
      },
      {
        "name": "pd_sections",
        "type": "nbg_desc_patch_t*",
        "val": "nbg_desc_patch_t*"
      },
      {
        "name": "lp_entries",
        "type": "nbg_desc_layer_parameter_t*",
        "val": "nbg_desc_layer_parameter_t*",
        "key": true
      },
      {
        "name": "init_ops",
        "type": "nbg_desc_hw_init_operation_t*",
        "val": "nbg_desc_hw_init_operation_t*"
      },
      {
        "name": "ICDT",
        "type": "nbg_desc_data_table_t*",
        "val": "nbg_desc_data_table_t*"
      },
      {
        "name": "flexa_dma",
        "type": "nbg_desc_flexa_dma_info_t*",
        "val": "nbg_desc_flexa_dma_info_t*"
      },
      {
        "name": "load_state_info",
        "type": "nbg_desc_load_state_info_t*",
        "val": "nbg_desc_load_state_info_t*"
      },
      {
        "name": "gdma_region_base",
        "type": "nbg_desc_gdma_region_base_t*",
        "val": "nbg_desc_gdma_region_base_t*"
      },
      {
        "name": "n_gdma_region_base",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_inputs",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_outputs",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_layers",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_operations",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_coeff_header",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_coeff_data",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_load_state",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_ppu_instr",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_dyna_io",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_nn_ops",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_tp_ops",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_sh_ops",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_pd_sections",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_layer_param",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_sw_ops",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_hw_init_ops",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_ICDT",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_ppu_param",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_flexa_dma",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "ldump_patch_data",
        "type": "nbg_desc_patch_t*",
        "val": "nbg_desc_patch_t*"
      },
      {
        "name": "ldump_outputs",
        "type": "nbg_desc_ldump_output_t*",
        "val": "nbg_desc_ldump_output_t*"
      },
      {
        "name": "ldump_operation",
        "type": "nbg_desc_ldump_operation_t*",
        "val": "nbg_desc_ldump_operation_t*"
      },
      {
        "name": "ldump_instr_table",
        "type": "nbg_desc_data_table_t*",
        "val": "nbg_desc_data_table_t*"
      },
      {
        "name": "ldump_load_states_table",
        "type": "nbg_desc_data_table_t*",
        "val": "nbg_desc_data_table_t*"
      },
      {
        "name": "ldump_load_states_logical",
        "type": "void*",
        "val": "void*"
      },
      {
        "name": "ldump_load_states_size",
        "type": "vip_size_t",
        "val": "vip_size_t"
      },
      {
        "name": "ldump_instr_logical",
        "type": "void*",
        "val": "void*"
      },
      {
        "name": "ldump_instr_size",
        "type": "vip_size_t",
        "val": "vip_size_t"
      },
      {
        "name": "n_ldump_patch_data",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_ldump_outputs",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_ldump_operation",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_ldump_instr_table",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "n_ldump_load_states_table",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "coeff_data_writable",
        "type": "vip_bool_e",
        "val": "vip_bool_e"
      },
      {
        "name": "corrupted",
        "type": "vip_bool_e",
        "val": "vip_bool_e"
      },
      {
        "name": "nbg_section_align_size",
        "type": "nbg_desc_section_align_size_t",
        "val": "nbg_desc_section_align_size_t"
      },
      {
        "name": "postmulshift_table",
        "type": "nbg_desc_postmulshift_table_t*",
        "val": "nbg_desc_postmulshift_table_t*"
      },
      {
        "name": "n_postmulshift",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "postmulshift_data",
        "type": "void*",
        "val": "void*"
      },
      {
        "name": "postmulshift_data_size",
        "type": "vip_size_t",
        "val": "vip_size_t"
      },
      {
        "name": "flexa_dma_sbi_addition",
        "type": "nbg_desc_flexa_dma_sbi_addition_t*",
        "val": "nbg_desc_flexa_dma_sbi_addition_t*"
      },
      {
        "name": "modelmeta_param",
        "type": "nbg_desc_modelmeta_param_t",
        "val": "[if vpmdFLEXA_DMA] nbg_desc_modelmeta_param_t"
      }
    ]
  },
  "nbg_desc_operation_t": {
    "name": "struct _nbg_desc_operation",
    "cat": "nbg",
    "loc": "nbg_fmt/inc/nbg_fmt_descriptor.h:140-168",
    "role": "单个可执行 Segment/Op 描述符（SH/NN/TP/SW(CPU)/INIT/END 分流类型）。",
    "fields": [
      {
        "name": "type",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "layer_index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "states_index",
        "type": "vip_uint32_t :31",
        "val": "vip_uint32_t :31"
      },
      {
        "name": "states_type",
        "type": "vip_uint32_t :1",
        "val": "vip_uint32_t :1"
      },
      {
        "name": "patch_index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "patch_count",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "preempt",
        "type": "vip_uint32_t :4",
        "val": "vip_uint32_t :4"
      },
      {
        "name": "abs_share_id",
        "type": "vip_uint32_t :27",
        "val": "vip_uint32_t :27"
      },
      {
        "name": "shared_wb",
        "type": "vip_uint32_t :1",
        "val": "vip_uint32_t :1"
      },
      {
        "name": "abs_op_id",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "seg_index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "self_index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      }
    ]
  },
  "vip_llm_task_t": {
    "name": "struct _vip_llm_task",
    "cat": "nbg",
    "loc": "nbg_linker/llm/nbg_llm_task.h:23-47",
    "role": "NBG Linker LLM 批任务容器（多子网并发提交、capture/hang_dump）。",
    "fields": [
      {
        "name": "tasks",
        "type": "nbgllm_task_item_t*",
        "val": "nbgllm_task_item_t*"
      },
      {
        "name": "max_task_num",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "add_task_num",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "run_task_num",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "mutex",
        "type": "void*",
        "val": "void*"
      },
      {
        "name": "context",
        "type": "nbglk_context",
        "val": "[if vpmdENABLE_MULTIPLE_TASK] nbglk_context"
      },
      {
        "name": "device",
        "type": "nbglk_device_t*",
        "val": "nbglk_device_t*"
      },
      {
        "name": "core_index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "capture_file",
        "type": "viphal_file_t",
        "val": "viphal_file_t"
      },
      {
        "name": "task_id",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "need_schedule",
        "type": "vip_bool_e",
        "val": "vip_bool_e"
      },
      {
        "name": "cycle",
        "type": "vip_uint64_t",
        "val": "vip_uint64_t"
      },
      {
        "name": "max_vipsram_used",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "hal_capture",
        "type": "vip_uint32_t :2",
        "val": "vip_uint32_t :2"
      },
      {
        "name": "reserved",
        "type": "vip_uint32_t :30",
        "val": "vip_uint32_t :30"
      }
    ]
  },
  "vipdrv_query_database_t": {
    "name": "struct _vipdrv_query_database",
    "cat": "drv",
    "loc": "vip_drv/inc/vip_drv_share.h:329-343",
    "role": "IOCTL QUERY_DATABASE 用户/内核交互载荷：返回 hw_cid[]、hw_type[]、device_count 与 sys_heap_size。",
    "fields": [
      {
        "name": "sys_heap_size",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "hw_cid",
        "type": "vip_uint32_t [vipdMAX_DEVICE_NUM]",
        "val": "[if vpmdENABLE_SYS_MEMORY_HEAP] vip_uint32_t [vipdMAX_DEVICE_NUM]",
        "key": true
      },
      {
        "name": "device_count",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "hw_type",
        "type": "vip_uint32_t [vipdMAX_DEVICE_NUM]",
        "val": "vip_uint32_t [vipdMAX_DEVICE_NUM]",
        "key": true
      },
      {
        "name": "func_config",
        "type": "vipdrv_feature_config_t",
        "val": "vipdrv_feature_config_t"
      }
    ]
  },
  "vipdrv_wrap_user_physical_t": {
    "name": "struct _vipdrv_wrap_user_physical",
    "cat": "mmu",
    "loc": "vip_drv/inc/vip_drv_share.h:261-283",
    "role": "WRAP_USER_PHYSICAL IOCTL 参数块：传入 physical_table[]、size_table[] 与返回 virtual_addr/mem_id。",
    "fields": [
      {
        "name": "physical_table",
        "type": "vip_address_t [MAX_WRAP_USER_PHYSICAL_TABLE_SIZE]",
        "val": "vip_address_t [MAX_WRAP_USER_PHYSICAL_TABLE_SIZE]",
        "key": true
      },
      {
        "name": "size_table",
        "type": "vip_size_t [MAX_WRAP_USER_PHYSICAL_TABLE_SIZE]",
        "val": "vip_size_t [MAX_WRAP_USER_PHYSICAL_TABLE_SIZE]",
        "key": true
      },
      {
        "name": "physical_num",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "memory_type",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "device_vis",
        "type": "vip_uint64_t",
        "val": "vip_uint64_t"
      },
      {
        "name": "device_index",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      },
      {
        "name": "mem_id",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "virtual_addr",
        "type": "vip_address_t",
        "val": "vip_address_t",
        "key": true
      },
      {
        "name": "logical",
        "type": "vip_uint64_t",
        "val": "vip_uint64_t"
      },
      {
        "name": "alloc_flag",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t"
      }
    ]
  },
  "vipdrv_mmu_page_info_t": {
    "name": "struct _vipdrv_mmu_page_info",
    "cat": "mmu",
    "loc": "vip_drv/src/memory/vip_drv_mmu.c:74-80",
    "role": "一次 40VA 映射占用的 MTLB/STLB 起止索引范围与页大小类型 (4K/64K/1M/16M)。",
    "fields": [
      {
        "name": "mtlb_start",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "mtlb_end",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "stlb_start",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "stlb_end",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "page_type",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      }
    ]
  },
  "vipdrv_alloc_mgt_t": {
    "name": "struct _vipdrv_alloc_mgt",
    "cat": "mmu",
    "loc": "vip_drv/src/memory/vip_drv_mem_allocator.h:152-157",
    "role": "显存分配器管理链表节点：内嵌 vipdrv_allocator_t 基类并以 next 单向串接 context->alloc_list_head。",
    "fields": [
      {
        "name": "allocator",
        "type": "vipdrv_allocator_t",
        "val": "vipdrv_allocator_t",
        "key": true
      },
      {
        "name": "next",
        "type": "struct _vipdrv_allocator*",
        "val": "struct _vipdrv_allocator*",
        "sub": "vipdrv_allocator_t",
        "key": true
      },
      {
        "name": "base_callback",
        "type": "vipdrv_allocator_callback_t",
        "val": "vipdrv_allocator_callback_t"
      }
    ]
  },
  "vip_dual_bus_config_t": {
    "name": "struct _vip_dual_bus_config",
    "cat": "drv",
    "loc": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c:75-81",
    "role": "TPS SoC Dual-Bus 读写配比与寄存器基址配置 (rw_ratio[4] = {0x47,0x24,0x47,0x24})。",
    "fields": [
      {
        "name": "reg_size",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "rw_ratio",
        "type": "vip_uint32_t [4]",
        "val": "vip_uint32_t [4]",
        "key": true
      },
      {
        "name": "enable_dual_bus",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "reg_phy_base",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "reg_base",
        "type": "void *",
        "val": "void *",
        "key": true
      }
    ]
  },
  "vip_platform_vendor_t": {
    "name": "struct _vip_platform_vendor",
    "cat": "drv",
    "loc": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c:84-92",
    "role": "TPS 板级平台全局容器 tps_platform：含 base(vendor)、regulator[vipdMAX_CORE] 与 dual_bus_config。",
    "fields": [
      {
        "name": "base",
        "type": "vipdrv_vipcore_vendor_t",
        "val": "vipdrv_vipcore_vendor_t",
        "sub": "vipdrv_vipcore_vendor_t",
        "key": true
      },
      {
        "name": "device_number",
        "type": "vip_uint32_t",
        "val": "vip_uint32_t",
        "key": true
      },
      {
        "name": "heap_page",
        "type": "struct page *",
        "val": "struct page *"
      },
      {
        "name": "regulator",
        "type": "struct regulator * [vipdMAX_CORE]",
        "val": "struct regulator * [vipdMAX_CORE]",
        "key": true
      },
      {
        "name": "regulator_voltage",
        "type": "vip_uint32_t [vipdMAX_CORE]",
        "val": "vip_uint32_t [vipdMAX_CORE]",
        "key": true
      },
      {
        "name": "dual_bus_config",
        "type": "vip_dual_bus_config_t",
        "val": "vip_dual_bus_config_t",
        "sub": "vip_dual_bus_config_t",
        "key": true
      }
    ]
  },
  "llm_engine_t": {
    "name": "struct _llm_engine",
    "cat": "llm",
    "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/inc/vip_llm_init.h:215-292",
    "role": "libviplite_llm.so (vip_llm) 核心引擎状态：持有 phases[] 阶段向量、KV-Cache/RoPE 张量、权重共享标记。",
    "fields": [
      {
        "name": "tree",
        "type": "cJSON*",
        "val": "cJSON*"
      },
      {
        "name": "version",
        "type": "llm_float_t",
        "val": "llm_float_t"
      },
      {
        "name": "model_name",
        "type": "llm_char_t*",
        "val": "llm_char_t*"
      },
      {
        "name": "alm_file_path",
        "type": "llm_char_t*",
        "val": "llm_char_t*"
      },
      {
        "name": "alm_ptr",
        "type": "llm_char_t*",
        "val": "llm_char_t*"
      },
      {
        "name": "total_model_size",
        "type": "llm_uint64_t",
        "val": "llm_uint64_t"
      },
      {
        "name": "debug_param",
        "type": "llm_debug_param_t",
        "val": "llm_debug_param_t"
      },
      {
        "name": "model_param",
        "type": "llm_model_param_t",
        "val": "llm_model_param_t"
      },
      {
        "name": "eos_count",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "eos_id",
        "type": "llm_uint32_t*",
        "val": "llm_uint32_t*"
      },
      {
        "name": "all_tokens",
        "type": "llm_int32_t*",
        "val": "llm_int32_t*"
      },
      {
        "name": "tokens",
        "type": "llm_int32_t*",
        "val": "llm_int32_t*",
        "sub": "llm_tensor_t",
        "key": true
      },
      {
        "name": "token_cnt",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "tensor_count",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "tensors",
        "type": "llm_tensor_t*",
        "val": "llm_tensor_t*"
      },
      {
        "name": "phase_count",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "phases",
        "type": "llm_vector<PhaseBase*>",
        "val": "llm_vector<PhaseBase*>",
        "sub": "PhaseBase",
        "key": true
      },
      {
        "name": "model_inputs",
        "type": "llm_vector<backend_tensor_t*>",
        "val": "llm_vector<backend_tensor_t*>"
      },
      {
        "name": "engine_api_param",
        "type": "engine_api_param_t",
        "val": "engine_api_param_t"
      },
      {
        "name": "llm_prefill_token_postprocess",
        "type": "llm_token_postprocess_t",
        "val": "llm_token_postprocess_t"
      },
      {
        "name": "llm_decode_token_postprocess",
        "type": "llm_token_postprocess_t",
        "val": "llm_token_postprocess_t"
      },
      {
        "name": "fast_load_mode",
        "type": "llm_uint32_t :1",
        "val": "llm_uint32_t :1"
      },
      {
        "name": "create_from_nbg",
        "type": "llm_uint32_t :1",
        "val": "llm_uint32_t :1"
      },
      {
        "name": "reserved",
        "type": "llm_uint32_t :30",
        "val": "llm_uint32_t :30"
      },
      {
        "name": "kv_cache_size",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "kv_cache_user_memory",
        "type": "llm_ptr",
        "val": "llm_ptr"
      },
      {
        "name": "decode_valid_length",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "lm_head_embedding_share_all_info",
        "type": "llm_lm_head_embedding_share_all_info_t*",
        "val": "llm_lm_head_embedding_share_all_info_t*"
      }
    ]
  },
  "PhaseBase": {
    "name": "class PhaseBase",
    "cat": "llm",
    "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/inc/vip_llm_phase.h:18-45",
    "role": "LLM 单推理阶段基类 (仅 2 个成员: m_phase_info + m_cpu_time)；展开 m_phase_info 可见 blocks[] / update_tensors[]。",
    "fields": [
      {
        "name": "m_phase_info",
        "type": "llm_phase_info_t*",
        "val": "llm_phase_info_t*",
        "sub": "llm_phase_info_t",
        "key": true
      },
      {
        "name": "m_cpu_time",
        "type": "llm_uint64_t",
        "val": "llm_uint64_t",
        "key": true
      }
    ]
  },
  "llm_phase_info_t": {
    "name": "struct _llm_phase_info",
    "cat": "llm",
    "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/inc/vip_llm_phase_info.h:103-153",
    "role": "PhaseBase 内部核心状态对象：管理 phase_type、iterations、blocks[] (NBG)、phase_rt[] 与 update_tensors[]。",
    "fields": [
      {
        "name": "llm",
        "type": "llm_engine_t*",
        "val": "llm_engine_t*",
        "sub": "llm_engine_t"
      },
      {
        "name": "phase_type",
        "type": "llm_phase_type_e",
        "val": "llm_phase_type_e",
        "key": true
      },
      {
        "name": "phase_name",
        "type": "llm_string",
        "val": "llm_string",
        "key": true
      },
      {
        "name": "input_size",
        "type": "llm_uint32_t*",
        "val": "llm_uint32_t*"
      },
      {
        "name": "iterations",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "current_iter",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "update_tensor_count",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "update_tensors",
        "type": "llm_tensor_t**",
        "val": "llm_tensor_t**",
        "sub": "llm_tensor_t",
        "key": true
      },
      {
        "name": "blocks_count",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "blocks",
        "type": "llm_block_t*",
        "val": "llm_block_t*",
        "sub": "llm_block_t",
        "key": true
      },
      {
        "name": "phase_rt_count",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "phase_rt",
        "type": "llm_phase_runtime_t*",
        "val": "llm_phase_runtime_t*",
        "key": true
      },
      {
        "name": "current_rt_index",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "phase_status",
        "type": "llm_phase_status_e",
        "val": "llm_phase_status_e",
        "key": true
      },
      {
        "name": "total_time_infer",
        "type": "llm_float_t",
        "val": "llm_float_t"
      },
      {
        "name": "total_time",
        "type": "llm_float_t",
        "val": "llm_float_t"
      }
    ]
  },
  "llm_block_t": {
    "name": "struct _llm_block",
    "cat": "llm",
    "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/inc/vip_llm_phase_info.h:71-85",
    "role": "LLM Phase 下挂的 NBG 块节点（blocks[j]）：持有 nbgs[] 数组与 nbgs IO 缓冲池。",
    "fields": [
      {
        "name": "index",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t",
        "key": true
      },
      {
        "name": "phase",
        "type": "llm_phase_info_t*",
        "val": "llm_phase_info_t*",
        "sub": "llm_phase_info_t",
        "key": true
      },
      {
        "name": "type",
        "type": "llm_block_type_e",
        "val": "llm_block_type_e",
        "key": true
      },
      {
        "name": "nbg_count",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t",
        "key": true
      },
      {
        "name": "nbgs",
        "type": "llm_nbg_t*",
        "val": "llm_nbg_t*",
        "sub": "llm_nbg_t",
        "key": true
      },
      {
        "name": "nbg_io_mem_pool",
        "type": "llm_nbg_io_memory_pool_t",
        "val": "llm_nbg_io_memory_pool_t"
      }
    ]
  },
  "llm_nbg_t": {
    "name": "struct _llm_nbg",
    "cat": "llm",
    "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/inc/vip_llm_network.h:22-87",
    "role": "单个预编译 LLM NBG 网络描述对象（nbg_data[] / nbg_size[] / inputs / outputs / weight_share）。",
    "fields": [
      {
        "name": "index",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t",
        "key": true
      },
      {
        "name": "nbg_name",
        "type": "std::string",
        "val": "std::string",
        "key": true
      },
      {
        "name": "path",
        "type": "std::string",
        "val": "std::string"
      },
      {
        "name": "alm_offset",
        "type": "llm_uint64_t*",
        "val": "llm_uint64_t*"
      },
      {
        "name": "alm_size",
        "type": "llm_uint64_t*",
        "val": "llm_uint64_t*"
      },
      {
        "name": "input_count",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "inputs",
        "type": "llm_tensor_t**",
        "val": "llm_tensor_t**"
      },
      {
        "name": "output_count",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "outputs",
        "type": "llm_tensor_t**",
        "val": "llm_tensor_t**"
      },
      {
        "name": "weight_share_nbg",
        "type": "llm_nbg_t*",
        "val": "llm_nbg_t*",
        "key": true
      },
      {
        "name": "nbg_data",
        "type": "llm_ptr*",
        "val": "llm_ptr*",
        "key": true
      },
      {
        "name": "nbg_size",
        "type": "llm_uint64_t*",
        "val": "llm_uint64_t*",
        "key": true
      },
      {
        "name": "block",
        "type": "llm_block_t*",
        "val": "llm_block_t*",
        "sub": "llm_block_t"
      },
      {
        "name": "llm_network",
        "type": "llm_network_t**",
        "val": "llm_network_t**"
      },
      {
        "name": "llm_task",
        "type": "llm_task_t*",
        "val": "llm_task_t*",
        "sub": "vip_llm_task_t",
        "key": true
      },
      {
        "name": "next_in_task",
        "type": "llm_nbg_t*",
        "val": "llm_nbg_t*"
      },
      {
        "name": "pre_in_task",
        "type": "llm_nbg_t*",
        "val": "llm_nbg_t*"
      },
      {
        "name": "weight_share_out",
        "type": "llm_uint32_t :1",
        "val": "llm_uint32_t :1"
      },
      {
        "name": "dup_network",
        "type": "llm_uint32_t :1",
        "val": "llm_uint32_t :1"
      },
      {
        "name": "dup_count",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "dup_networks",
        "type": "llm_network_t**",
        "val": "llm_network_t**"
      },
      {
        "name": "reserved",
        "type": "llm_uint32_t :30",
        "val": "llm_uint32_t :30"
      }
    ]
  },
  "llm_tensor_t": {
    "name": "struct _llm_tensor",
    "cat": "llm",
    "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/inc/vip_llm_tensor.h:268-384",
    "role": "AcuityLLM 核心张量描述符（承载 mem_id/40VA 零拷贝缓冲、量化/形状与 KV 偏移更新）。",
    "fields": [
      {
        "name": "index",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "config_name",
        "type": "llm_char_t*",
        "val": "llm_char_t*"
      },
      {
        "name": "desc",
        "type": "llm_tensor_descriptor_t",
        "val": "llm_tensor_descriptor_t"
      },
      {
        "name": "status",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "usage",
        "type": "llm_int32_t",
        "val": "llm_int32_t"
      },
      {
        "name": "buffer",
        "type": "vip_buffer",
        "val": "vip_buffer"
      },
      {
        "name": "map_logical",
        "type": "llm_ptr",
        "val": "llm_ptr"
      },
      {
        "name": "alloc_size",
        "type": "llm_uint64_t",
        "val": "llm_uint64_t"
      },
      {
        "name": "update_type",
        "type": "llm_update_type_e",
        "val": "llm_update_type_e"
      },
      {
        "name": "update_type_str",
        "type": "llm_string",
        "val": "llm_string"
      },
      {
        "name": "postprocess",
        "type": "Parameters",
        "val": "Parameters"
      },
      {
        "name": "update_tensor",
        "type": "llm_tensor_t*",
        "val": "llm_tensor_t*"
      },
      {
        "name": "check_info",
        "type": "llm_tensor_check_info_t",
        "val": "llm_tensor_check_info_t"
      },
      {
        "name": "kv_output",
        "type": "vip_llm_kv_output_e",
        "val": "vip_llm_kv_output_e"
      },
      {
        "name": "kv_cache",
        "type": "vip_llm_kv_cache_t",
        "val": "vip_llm_kv_cache_t"
      },
      {
        "name": "kv_expand_pa_tensors",
        "type": "llm_kv_cache_expand_pa_tensor*",
        "val": "llm_kv_cache_expand_pa_tensor*"
      },
      {
        "name": "view_offset",
        "type": "llm_uint32_t",
        "val": "llm_uint32_t"
      },
      {
        "name": "decode_tensor",
        "type": "llm_uint32_t :1",
        "val": "llm_uint32_t :1"
      },
      {
        "name": "reserved",
        "type": "llm_uint32_t :31",
        "val": "llm_uint32_t :31"
      },
      {
        "name": "tensor_param",
        "type": "Parameters",
        "val": "Parameters"
      }
    ]
  }
};
