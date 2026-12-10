// Auto-generated verbatim C/C++ sources + Code-Graph callers/callees/origin
window.TAB7_FUNC_SOURCES = {
  "vipcore_device_c:drv_open": {
    "fn": "drv_open",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 201,
    "endLine": 223,
    "sig": "static vip_int32_t drv_open(struct inode* inode, struct file* file)",
    "params": [
      {
        "name": "file",
        "type": "struct/ctx",
        "val": "libVIPhal open() → replace_fops(&file_operations)",
        "note": "chrdev_open() 按 probes[199] 完成换表，进入 drv_open 递增 open_device_count 并设 file->private_data。",
        "structId": "file"
      }
    ],
    "callers": [],
    "callees": [
      "vipdrv_get_vipcore_driver",
      "vipdrv_os_get_pid",
      "vipdrv_os_get_tid",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "userspace_to_kernel",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:vpm_run / CV",
      "summary": "vpm_run / model-hub → libta_runtime.so → libNBGlinker.so → libVIPhal.so → /dev/vipcore",
      "triggerSteps": [
        {
          "lbl": "U1: vpm_run / model-hub",
          "depth": 0,
          "loc": "vpm_run/vpm_run.c · model-hub/src/hal/ea65xx_runtime.cpp:56",
          "desc": "用户态推理程序发起 NPU 加载或推理。"
        },
        {
          "lbl": "U2: viphal_os_init/call_drv",
          "depth": 1,
          "loc": "vip_hal/src/os/linux/vip_hal_os.c:78,229",
          "desc": "libVIPhal.so 执行 open(\"/dev/vipcore\") / ioctl(VIPDRV_IOCTL) 陷入内核。"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nCV推理入口",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "ta_runtime 加载 .nb 模型并调 NBG 接口"
        },
        {
          "shortName": "libNBGlinker.so\nvip_create/run",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 VPMN 与分段调用 libVIPhal"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "open/ioctl(\"/dev/vipcore\") 用户态唯一核外通信库"
        }
      ],
      "targetLabel": "syscall → drv_open()"
    },
    "lines": [
      [
        201,
        "static vip_int32_t drv_open(struct inode* inode, struct file* file)"
      ],
      [
        202,
        "{"
      ],
      [
        203,
        "    vip_int32_t ret = 0;"
      ],
      [
        204,
        "    vipdrv_vipcore_driver_t* kdriver = vipdrv_get_vipcore_driver();"
      ],
      [
        205,
        ""
      ],
      [
        206,
        "    mutex_lock(&open_mutex);"
      ],
      [
        207,
        "    kdriver->open_device_count++;"
      ],
      [
        208,
        ""
      ],
      [
        209,
        "    file->private_data = (void*)kdriver;"
      ],
      [
        210,
        "    PRINTK_D(\"drv open process pid=%x, tid=%x\\n\", vipdrv_os_get_pid(), vipdrv_os_get_tid());"
      ],
      [
        211,
        ""
      ],
      [
        212,
        "#if !vpmdTASK_QUEUE_USED"
      ],
      [
        213,
        "    if (kdriver->open_device_count > kdriver->vipcore_dev.phy_dev_cnt) {"
      ],
      [
        214,
        "        ret = -1;"
      ],
      [
        215,
        "        kdriver->open_device_count--;"
      ],
      [
        216,
        "        PRINTK_E(\"open device, not used task queue open cnt=%d, device_cnt=%d\\n\", kdriver->open_device_count,"
      ],
      [
        217,
        "                 kdriver->vipcore_dev.phy_dev_cnt);"
      ],
      [
        218,
        "    }"
      ],
      [
        219,
        "#endif"
      ],
      [
        220,
        "    mutex_unlock(&open_mutex);"
      ],
      [
        221,
        ""
      ],
      [
        222,
        "    return ret;"
      ],
      [
        223,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_release": {
    "fn": "drv_release",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 225,
    "endLine": 238,
    "sig": "static vip_int32_t drv_release(struct inode* inode, struct file* file)",
    "params": [
      {
        "name": "file",
        "type": "struct/ctx",
        "val": "close(fd) → open_device_count-- → vipdrv_destroy()",
        "note": "用户态关闭 fd 后，内核递减 open_device_count 并在最后引用退出时释放上下文资源。",
        "structId": "file"
      }
    ],
    "callers": [],
    "callees": [
      "vipdrv_get_vipcore_driver",
      "vipdrv_os_get_pid",
      "vipdrv_os_get_tid",
      "vipdrv_destroy",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "userspace_to_kernel",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:vpm_run / CV",
      "summary": "vpm_run / model-hub → libta_runtime.so → libNBGlinker.so → libVIPhal.so → /dev/vipcore",
      "triggerSteps": [
        {
          "lbl": "U1: vpm_run / model-hub",
          "depth": 0,
          "loc": "vpm_run/vpm_run.c · model-hub/src/hal/ea65xx_runtime.cpp:56",
          "desc": "用户态推理程序发起 NPU 加载或推理。"
        },
        {
          "lbl": "U2: viphal_os_init/call_drv",
          "depth": 1,
          "loc": "vip_hal/src/os/linux/vip_hal_os.c:78,229",
          "desc": "libVIPhal.so 执行 open(\"/dev/vipcore\") / ioctl(VIPDRV_IOCTL) 陷入内核。"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nCV推理入口",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "ta_runtime 加载 .nb 模型并调 NBG 接口"
        },
        {
          "shortName": "libNBGlinker.so\nvip_create/run",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 VPMN 与分段调用 libVIPhal"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "open/ioctl(\"/dev/vipcore\") 用户态唯一核外通信库"
        }
      ],
      "targetLabel": "syscall → drv_release()"
    },
    "lines": [
      [
        225,
        "static vip_int32_t drv_release(struct inode* inode, struct file* file)"
      ],
      [
        226,
        "{"
      ],
      [
        227,
        "    vipdrv_vipcore_driver_t* kdriver = vipdrv_get_vipcore_driver();"
      ],
      [
        228,
        ""
      ],
      [
        229,
        "    mutex_lock(&open_mutex);"
      ],
      [
        230,
        "    kdriver->open_device_count--;"
      ],
      [
        231,
        ""
      ],
      [
        232,
        "    PRINTK_D(\"drv release process pid=%x, tid=%x\\n\", vipdrv_os_get_pid(), vipdrv_os_get_tid());"
      ],
      [
        233,
        ""
      ],
      [
        234,
        "    vipdrv_destroy();"
      ],
      [
        235,
        "    mutex_unlock(&open_mutex);"
      ],
      [
        236,
        ""
      ],
      [
        237,
        "    return 0;"
      ],
      [
        238,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_ioctl": {
    "fn": "drv_ioctl",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 240,
    "endLine": 320,
    "sig": "static long drv_ioctl(struct file* file, unsigned int ioctl_code, unsigned long arg)",
    "params": [
      {
        "name": "ioctl_data",
        "type": "struct/ctx",
        "val": "copy_from_user(ioctl_data) → vipdrv_interface_call(28路)",
        "note": "从用户态拷贝 command + bytes + buffer 并经纯 C switch(command) 路由至 28 条有效命令。",
        "structId": "ioctl_data"
      }
    ],
    "callers": [
      "drv_compat_ioctl (vip_drv_vipcore_device.c:328)"
    ],
    "callees": [
      "vipdrv_os_allocate_memory",
      "vipdrv_interface_call",
      "vipdrv_os_free_memory",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "userspace_to_kernel",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:vpm_run / CV",
      "summary": "vpm_run / model-hub → libta_runtime.so → libNBGlinker.so → libVIPhal.so → /dev/vipcore",
      "triggerSteps": [
        {
          "lbl": "U1: vpm_run / model-hub",
          "depth": 0,
          "loc": "vpm_run/vpm_run.c · model-hub/src/hal/ea65xx_runtime.cpp:56",
          "desc": "用户态推理程序发起 NPU 加载或推理。"
        },
        {
          "lbl": "U2: viphal_os_init/call_drv",
          "depth": 1,
          "loc": "vip_hal/src/os/linux/vip_hal_os.c:78,229",
          "desc": "libVIPhal.so 执行 open(\"/dev/vipcore\") / ioctl(VIPDRV_IOCTL) 陷入内核。"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nCV推理入口",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "ta_runtime 加载 .nb 模型并调 NBG 接口"
        },
        {
          "shortName": "libNBGlinker.so\nvip_create/run",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 VPMN 与分段调用 libVIPhal"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "open/ioctl(\"/dev/vipcore\") 用户态唯一核外通信库"
        }
      ],
      "targetLabel": "syscall → drv_ioctl()"
    },
    "lines": [
      [
        240,
        "static long drv_ioctl(struct file* file, unsigned int ioctl_code, unsigned long arg)"
      ],
      [
        241,
        "{"
      ],
      [
        242,
        "    struct ioctl_data arguments;"
      ],
      [
        243,
        "    void __user* uarg = (void __user*)arg;"
      ],
      [
        244,
        "    void* data = VIP_NULL;"
      ],
      [
        245,
        "    void* heap_data = VIP_NULL;"
      ],
      [
        246,
        "    vipdrv_command_data stack_data;"
      ],
      [
        247,
        ""
      ],
      [
        248,
        "    if (ioctl_code != VIPDRV_IOCTL) {"
      ],
      [
        249,
        "        PRINTK(\"vipcore, error ioctl code is %d\\n\", ioctl_code);"
      ],
      [
        250,
        "        return -1;"
      ],
      [
        251,
        "    }"
      ],
      [
        252,
        "    if (uarg == VIP_NULL) {"
      ],
      [
        253,
        "        PRINTK(\"vipcore, error arg is NULL\\n\");"
      ],
      [
        254,
        "        return -1;"
      ],
      [
        255,
        "    }"
      ],
      [
        256,
        "    if (copy_from_user(&arguments, uarg, sizeof(arguments)) != 0) {"
      ],
      [
        257,
        "        PRINTK(\"vipcore, fail to copy arguments\\n\");"
      ],
      [
        258,
        "        return -1;"
      ],
      [
        259,
        "    }"
      ],
      [
        260,
        "    data = &stack_data;"
      ],
      [
        261,
        "    if (arguments.bytes > 0) {"
      ],
      [
        262,
        "        if (arguments.bytes >= sizeof(vipdrv_command_data)) {"
      ],
      [
        263,
        "            vipdrv_os_allocate_memory(arguments.bytes, (void**)&heap_data);"
      ],
      [
        264,
        "            if (VIP_NULL == heap_data) {"
      ],
      [
        265,
        "                PRINTK(\"vipcore, fail to malloc memory for ioctl data\");"
      ],
      [
        266,
        "                return -1;"
      ],
      [
        267,
        "            }"
      ],
      [
        268,
        "            data = heap_data;"
      ],
      [
        269,
        "        }"
      ],
      [
        270,
        ""
      ],
      [
        271,
        "        if (copy_from_user(data, (void*)(vipdrv_uintptr_t)(arguments.buffer), arguments.bytes) != 0) {"
      ],
      [
        272,
        "            PRINTK(\"vipcore, %s fail to copy arguments buffer, size: %d\\n\", __func__, arguments.bytes);"
      ],
      [
        273,
        "            goto error;"
      ],
      [
        274,
        "        }"
      ],
      [
        275,
        "    }"
      ],
      [
        276,
        ""
      ],
      [
        277,
        "    /* Execute vip-drv command. */"
      ],
      [
        278,
        "    arguments.error = vipdrv_interface_call(arguments.command, data);"
      ],
      [
        279,
        "    if (arguments.error != VIP_SUCCESS) {"
      ],
      [
        280,
        "        if (copy_to_user(uarg, &arguments, sizeof(arguments)) != 0) {"
      ],
      [
        281,
        "            PRINTK(\"vipcore, fail to copy data to user arguments\\n\");"
      ],
      [
        282,
        "        }"
      ],
      [
        283,
        "        goto error;"
      ],
      [
        284,
        "    }"
      ],
      [
        285,
        ""
      ],
      [
        286,
        "    if (arguments.bytes > 0) {"
      ],
      [
        287,
        "        if (copy_to_user((void*)(vipdrv_uintptr_t)arguments.buffer, data, arguments.bytes) != 0) {"
      ],
      [
        288,
        "            PRINTK(\"vipcore, %s fail to copy data to user arguments buffer, size: %d\\n\", __func__,"
      ],
      [
        289,
        "                   arguments.bytes);"
      ],
      [
        290,
        "            goto error;"
      ],
      [
        291,
        "        }"
      ],
      [
        292,
        "    }"
      ],
      [
        293,
        ""
      ],
      [
        294,
        "    if (copy_to_user(uarg, &arguments, sizeof(arguments)) != 0) {"
      ],
      [
        295,
        "        PRINTK(\"vipcore, fail to copy data to user arguments\\n\");"
      ],
      [
        296,
        "        goto error;"
      ],
      [
        297,
        "    }"
      ],
      [
        298,
        ""
      ],
      [
        299,
        "    if (heap_data != VIP_NULL) {"
      ],
      [
        300,
        "        vipdrv_os_free_memory(heap_data);"
      ],
      [
        301,
        "    }"
      ],
      [
        302,
        "    return 0;"
      ],
      [
        303,
        ""
      ],
      [
        304,
        "error:"
      ],
      [
        305,
        "    /* ... (81 lines total; see L240-320) ... */"
      ],
      [
        320,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_compat_ioctl": {
    "fn": "drv_compat_ioctl",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 322,
    "endLine": 333,
    "sig": "static long drv_compat_ioctl(struct file* file, unsigned int ioctl_code, unsigned long arg)",
    "params": [],
    "callers": [],
    "callees": [
      "drv_ioctl"
    ],
    "origin": {
      "kind": "userspace_to_kernel",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:vpm_run / CV",
      "summary": "vpm_run / model-hub → libta_runtime.so → libNBGlinker.so → libVIPhal.so → /dev/vipcore",
      "triggerSteps": [
        {
          "lbl": "U1: vpm_run / model-hub",
          "depth": 0,
          "loc": "vpm_run/vpm_run.c · model-hub/src/hal/ea65xx_runtime.cpp:56",
          "desc": "用户态推理程序发起 NPU 加载或推理。"
        },
        {
          "lbl": "U2: viphal_os_init/call_drv",
          "depth": 1,
          "loc": "vip_hal/src/os/linux/vip_hal_os.c:78,229",
          "desc": "libVIPhal.so 执行 open(\"/dev/vipcore\") / ioctl(VIPDRV_IOCTL) 陷入内核。"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nCV推理入口",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "ta_runtime 加载 .nb 模型并调 NBG 接口"
        },
        {
          "shortName": "libNBGlinker.so\nvip_create/run",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 VPMN 与分段调用 libVIPhal"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "open/ioctl(\"/dev/vipcore\") 用户态唯一核外通信库"
        }
      ],
      "targetLabel": "syscall → drv_compat_ioctl()"
    },
    "lines": [
      [
        322,
        "static long drv_compat_ioctl(struct file* file, unsigned int ioctl_code, unsigned long arg)"
      ],
      [
        323,
        "{"
      ],
      [
        324,
        "#ifdef CONFIG_COMPAT"
      ],
      [
        325,
        "#if LINUX_VERSION_CODE >= KERNEL_VERSION(5, 4, 4)"
      ],
      [
        326,
        "    return compat_ptr_ioctl(file, ioctl_code, arg);"
      ],
      [
        327,
        "#else"
      ],
      [
        328,
        "    return drv_ioctl(file, ioctl_code, (unsigned long)compat_ptr(arg));"
      ],
      [
        329,
        "#endif"
      ],
      [
        330,
        "#else"
      ],
      [
        331,
        "    return drv_ioctl(file, ioctl_code, arg);"
      ],
      [
        332,
        "#endif"
      ],
      [
        333,
        "}"
      ]
    ]
  },
  "vipcore_device_c:vipdrv_create_chrdev": {
    "fn": "vipdrv_create_chrdev",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 367,
    "endLine": 403,
    "sig": "static vip_int32_t vipdrv_create_chrdev(vipdrv_phy_device_t* phy_dev)",
    "params": [
      {
        "name": "inode",
        "type": "struct/ctx",
        "val": "device_create(199:0) → /dev/vipcore + debugfs/dev0/",
        "note": "device_create() 唤醒 devtmpfsd 创建 /dev/vipcore [199:0] (inode i_fop=&def_chr_fops)，同时初始化 debugfs dev0/。",
        "structId": "inode"
      }
    ],
    "callers": [
      "drv_construct_device (vip_drv_vipcore_device.c:1410)"
    ],
    "callees": [
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_bus_probe",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "总线匹配探测\n(DTS→probe · 无App)",
      "summary": "由内核 platform_driver.probe (DTS \"tps,npu\") 触发，VFS 建静态节点或配置硬件寄存器，无用户态 App。",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init()",
          "depth": 0,
          "loc": "vip_drv_vipcore_driver.c:780,814",
          "desc": "module_init 注册 vipdrv_platform_driver。"
        },
        {
          "lbl": "K2: vipdrv_platform_probe",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:673,692",
          "desc": "DTS compatible=\"tps,npu\" 匹配后纯内核探测路径。"
        }
      ],
      "targetLabel": "内核 probe → vipdrv_create_chrdev()"
    },
    "lines": [
      [
        367,
        "static vip_int32_t vipdrv_create_chrdev(vipdrv_phy_device_t* phy_dev)"
      ],
      [
        368,
        "{"
      ],
      [
        369,
        "    vip_int32_t ret = 0;"
      ],
      [
        370,
        "    vipdrv_vipcore_device_t* vipcore_dev = phy_dev->vipcore_dev;"
      ],
      [
        371,
        "    struct device* device = VIP_NULL;"
      ],
      [
        372,
        ""
      ],
      [
        373,
        "    /* Create the device. */"
      ],
      [
        374,
        "#if LINUX_VERSION_CODE >= KERNEL_VERSION(2, 6, 27)"
      ],
      [
        375,
        "    if (phy_dev->index == 0) {"
      ],
      [
        376,
        "        device = device_create(vipcore_dev->class, NULL, MKDEV(major, phy_dev->index), NULL, DEVICE_NAME);"
      ],
      [
        377,
        "    } else {"
      ],
      [
        378,
        "        device = device_create(vipcore_dev->class, NULL, MKDEV(major, phy_dev->index), NULL, \"%s%d\","
      ],
      [
        379,
        "                               DEVICE_NAME, phy_dev->index);"
      ],
      [
        380,
        "    }"
      ],
      [
        381,
        "#else"
      ],
      [
        382,
        "    if (phy_dev->index == 0) {"
      ],
      [
        383,
        "        device = device_create(vipcore_dev->class, NULL, MKDEV(major, phy_dev->index), DEVICE_NAME);"
      ],
      [
        384,
        "    } else {"
      ],
      [
        385,
        "        device = device_create(vipcore_dev->class, NULL, MKDEV(major, phy_dev->index), \"%s%d\", DEVICE_NAME,"
      ],
      [
        386,
        "                               phy_dev->index);"
      ],
      [
        387,
        "    }"
      ],
      [
        388,
        "#endif"
      ],
      [
        389,
        "    if (device == NULL) {"
      ],
      [
        390,
        "        PRINTK_E(\"vipcore, device_create failed for device:%d\\n\", phy_dev->index);"
      ],
      [
        391,
        "        return -1;"
      ],
      [
        392,
        "    }"
      ],
      [
        393,
        "    if (VIP_NULL == phy_dev->device) {"
      ],
      [
        394,
        "        PRINTK_D(\"vipcore, set device to 0x%\"PRPx\"\\n\", device);"
      ],
      [
        395,
        "        phy_dev->device = device;"
      ],
      [
        396,
        "    }"
      ],
      [
        397,
        "    PRINTK_D(\"vipcore, created vipcore %d, device=0x%\"PRPx\", major=%d minor:%d\\n\", phy_dev->index, device,"
      ],
      [
        398,
        "             major, phy_dev->index);"
      ],
      [
        399,
        ""
      ],
      [
        400,
        "    phy_dev->created = 1;"
      ],
      [
        401,
        ""
      ],
      [
        402,
        "    return ret;"
      ],
      [
        403,
        "}"
      ]
    ]
  },
  "vipcore_device_c:vipdrv_destroy_chrdev": {
    "fn": "vipdrv_destroy_chrdev",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 405,
    "endLine": 420,
    "sig": "static vip_int32_t vipdrv_destroy_chrdev(vipdrv_phy_device_t* phy_dev)",
    "params": [],
    "callers": [
      "drv_destroy_device (vip_drv_vipcore_device.c:1523)"
    ],
    "callees": [
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: drv_destroy_device (vip_drv_vipcore_device.c:1523)",
      "triggerSteps": [
        {
          "lbl": "K1: drv_destroy_device (vip_drv_vipcore_device.c:1523)",
          "depth": 0,
          "loc": "drv_destroy_device (vip_drv_vipcore_device.c:1523)",
          "desc": "Code-Graph 实证内核调用方 drv_destroy_device (vip_drv_vipcore_device.c:1523)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_destroy_chrdev()"
    },
    "lines": [
      [
        405,
        "static vip_int32_t vipdrv_destroy_chrdev(vipdrv_phy_device_t* phy_dev)"
      ],
      [
        406,
        "{"
      ],
      [
        407,
        "    vip_int32_t ret = 0;"
      ],
      [
        408,
        "    if (IS_ERR(phy_dev->vipcore_dev->class)) {"
      ],
      [
        409,
        "        PRINTK_E(\"vipcore, class is null\\n\");"
      ],
      [
        410,
        "        return -1;"
      ],
      [
        411,
        "    }"
      ],
      [
        412,
        ""
      ],
      [
        413,
        "    if (phy_dev->created) {"
      ],
      [
        414,
        "        /* Destroy the device. */"
      ],
      [
        415,
        "        device_destroy(phy_dev->vipcore_dev->class, MKDEV(major, phy_dev->index));"
      ],
      [
        416,
        "        phy_dev->created = 0;"
      ],
      [
        417,
        "    }"
      ],
      [
        418,
        ""
      ],
      [
        419,
        "    return ret;"
      ],
      [
        420,
        "}"
      ]
    ]
  },
  "vipcore_device_c:vipdrv_create_miscdev": {
    "fn": "vipdrv_create_miscdev",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 422,
    "endLine": 435,
    "sig": "static vip_int32_t vipdrv_create_miscdev(vipdrv_phy_device_t* phy_dev)",
    "params": [],
    "callers": [
      "drv_construct_device (vip_drv_vipcore_device.c:1416)"
    ],
    "callees": [
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_bus_probe",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "总线匹配探测\n(DTS→probe · 无App)",
      "summary": "由内核 platform_driver.probe (DTS \"tps,npu\") 触发，VFS 建静态节点或配置硬件寄存器，无用户态 App。",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init()",
          "depth": 0,
          "loc": "vip_drv_vipcore_driver.c:780,814",
          "desc": "module_init 注册 vipdrv_platform_driver。"
        },
        {
          "lbl": "K2: vipdrv_platform_probe",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:673,692",
          "desc": "DTS compatible=\"tps,npu\" 匹配后纯内核探测路径。"
        }
      ],
      "targetLabel": "内核 probe → vipdrv_create_miscdev()"
    },
    "lines": [
      [
        422,
        "static vip_int32_t vipdrv_create_miscdev(vipdrv_phy_device_t* phy_dev)"
      ],
      [
        423,
        "{"
      ],
      [
        424,
        "    /* Register as misc driver. */"
      ],
      [
        425,
        "    pr_debug(\"vipcore: register misc device\\n\");"
      ],
      [
        426,
        "    if (phy_dev->index > 0) {"
      ],
      [
        427,
        "        vipmisc_device.name = kasprintf(GFP_KERNEL, \"%s%d\", DEVICE_NAME, phy_dev->index);"
      ],
      [
        428,
        "    }"
      ],
      [
        429,
        "    if (misc_register(&vipmisc_device) < 0) {"
      ],
      [
        430,
        "        PRINTK_E(\"vipcore, fail to register misc device\\n\");"
      ],
      [
        431,
        "        return -1;"
      ],
      [
        432,
        "    }"
      ],
      [
        433,
        ""
      ],
      [
        434,
        "    return 0;"
      ],
      [
        435,
        "}"
      ]
    ]
  },
  "vipcore_device_c:vipdrv_destroy_miscdev": {
    "fn": "vipdrv_destroy_miscdev",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 437,
    "endLine": 442,
    "sig": "static vip_int32_t vipdrv_destroy_miscdev(vipdrv_phy_device_t* phy_dev)",
    "params": [],
    "callers": [
      "drv_destroy_device (vip_drv_vipcore_device.c:1525)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_initcall",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核启动/退出\n(init/exit · 无App)",
      "summary": "由内核 module_init/module_exit (insmod/rmmod) 触发，无用户态 App/.so 调用。",
      "triggerSteps": [
        {
          "lbl": "K1: do_initcalls / rmmod",
          "depth": 0,
          "loc": "init/main.c",
          "desc": "内核模块加载或卸载阶段执行。"
        },
        {
          "lbl": "K2: module_drv_init / exit",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:780,850",
          "desc": "驱动平台设备注册或逆序注销。"
        }
      ],
      "targetLabel": "内核态 vipdrv_destroy_miscdev()"
    },
    "lines": [
      [
        437,
        "static vip_int32_t vipdrv_destroy_miscdev(vipdrv_phy_device_t* phy_dev)"
      ],
      [
        438,
        "{"
      ],
      [
        439,
        "    misc_deregister(&vipmisc_device);"
      ],
      [
        440,
        ""
      ],
      [
        441,
        "    return 0;"
      ],
      [
        442,
        "}"
      ]
    ]
  },
  "vipcore_device_c:vipdrv_register_chrdev": {
    "fn": "vipdrv_register_chrdev",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 444,
    "endLine": 461,
    "sig": "static vip_int32_t vipdrv_register_chrdev(vipdrv_vipcore_device_t* vipcore_dev)",
    "params": [
      {
        "name": "file_operations",
        "type": "struct/ctx",
        "val": "register_chrdev(199, \"vipcore\", &file_operations)",
        "note": "向 chrdevs[199] 与 cdev_map->probes[199] 插入一整段 range=256 的共享横条并挂 &file_operations（此时仍无 /dev 节点）。",
        "structId": "file_operations"
      }
    ],
    "callers": [
      "drv_construct_device (vip_drv_vipcore_device.c:1364)"
    ],
    "callees": [
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_bus_probe",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "总线匹配探测\n(DTS→probe · 无App)",
      "summary": "由内核 platform_driver.probe (DTS \"tps,npu\") 触发，VFS 建静态节点或配置硬件寄存器，无用户态 App。",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init()",
          "depth": 0,
          "loc": "vip_drv_vipcore_driver.c:780,814",
          "desc": "module_init 注册 vipdrv_platform_driver。"
        },
        {
          "lbl": "K2: vipdrv_platform_probe",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:673,692",
          "desc": "DTS compatible=\"tps,npu\" 匹配后纯内核探测路径。"
        }
      ],
      "targetLabel": "内核 probe → vipdrv_register_chrdev()"
    },
    "lines": [
      [
        444,
        "static vip_int32_t vipdrv_register_chrdev(vipdrv_vipcore_device_t* vipcore_dev)"
      ],
      [
        445,
        "{"
      ],
      [
        446,
        "    vip_int32_t result = 0;"
      ],
      [
        447,
        ""
      ],
      [
        448,
        "    /* Register device. */"
      ],
      [
        449,
        "    result = register_chrdev(major, DEVICE_NAME, &file_operations);"
      ],
      [
        450,
        "    if (result < 0) {"
      ],
      [
        451,
        "        PRINTK_E(\"vipcore, register_chrdev failed ret=%d\\n\", result);"
      ],
      [
        452,
        "        return -1;"
      ],
      [
        453,
        "    }"
      ],
      [
        454,
        "    if (0 == major) {"
      ],
      [
        455,
        "        major = result;"
      ],
      [
        456,
        "    }"
      ],
      [
        457,
        ""
      ],
      [
        458,
        "    vipcore_dev->registered = 1;"
      ],
      [
        459,
        ""
      ],
      [
        460,
        "    return 0;"
      ],
      [
        461,
        "}"
      ]
    ]
  },
  "vipcore_device_c:vipdrv_unregister_chrdev": {
    "fn": "vipdrv_unregister_chrdev",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 463,
    "endLine": 472,
    "sig": "static vip_int32_t vipdrv_unregister_chrdev(vipdrv_vipcore_device_t* vipcore_dev)",
    "params": [],
    "callers": [
      "drv_destroy_device (vip_drv_vipcore_device.c:1532)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_initcall",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核启动/退出\n(init/exit · 无App)",
      "summary": "由内核 module_init/module_exit (insmod/rmmod) 触发，无用户态 App/.so 调用。",
      "triggerSteps": [
        {
          "lbl": "K1: do_initcalls / rmmod",
          "depth": 0,
          "loc": "init/main.c",
          "desc": "内核模块加载或卸载阶段执行。"
        },
        {
          "lbl": "K2: module_drv_init / exit",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:780,850",
          "desc": "驱动平台设备注册或逆序注销。"
        }
      ],
      "targetLabel": "内核态 vipdrv_unregister_chrdev()"
    },
    "lines": [
      [
        463,
        "static vip_int32_t vipdrv_unregister_chrdev(vipdrv_vipcore_device_t* vipcore_dev)"
      ],
      [
        464,
        "{"
      ],
      [
        465,
        "    if (vipcore_dev->registered) {"
      ],
      [
        466,
        "        /* Unregister the device. */"
      ],
      [
        467,
        "        unregister_chrdev(major, DEVICE_NAME);"
      ],
      [
        468,
        "        vipcore_dev->registered = 0;"
      ],
      [
        469,
        "    }"
      ],
      [
        470,
        ""
      ],
      [
        471,
        "    return 0;"
      ],
      [
        472,
        "}"
      ]
    ]
  },
  "vipcore_device_c:vipdrv_create_class": {
    "fn": "vipdrv_create_class",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 474,
    "endLine": 496,
    "sig": "static vip_int32_t vipdrv_create_class(vipdrv_vipcore_device_t* vipcore_dev)",
    "params": [
      {
        "name": "vipdrv_vipcore_device_t",
        "type": "struct/ctx",
        "val": "class_create(\"vipcore_class\") + devnode(0666)",
        "note": "在 sysfs 建立空类目录 /sys/class/vipcore_class/ 并绑定 vip_devnode() 赋权 0666。",
        "structId": "vipdrv_vipcore_device_t"
      }
    ],
    "callers": [
      "drv_construct_device (vip_drv_vipcore_device.c:1369)"
    ],
    "callees": [
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_bus_probe",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "总线匹配探测\n(DTS→probe · 无App)",
      "summary": "由内核 platform_driver.probe (DTS \"tps,npu\") 触发，VFS 建静态节点或配置硬件寄存器，无用户态 App。",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init()",
          "depth": 0,
          "loc": "vip_drv_vipcore_driver.c:780,814",
          "desc": "module_init 注册 vipdrv_platform_driver。"
        },
        {
          "lbl": "K2: vipdrv_platform_probe",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:673,692",
          "desc": "DTS compatible=\"tps,npu\" 匹配后纯内核探测路径。"
        }
      ],
      "targetLabel": "内核 probe → vipdrv_create_class()"
    },
    "lines": [
      [
        474,
        "static vip_int32_t vipdrv_create_class(vipdrv_vipcore_device_t* vipcore_dev)"
      ],
      [
        475,
        "{"
      ],
      [
        476,
        "    if (vipcore_dev->class) {"
      ],
      [
        477,
        "        PRINTK_E(\"vipcore, vipcore_dev->class is %p which not null\\n\", vipcore_dev->class);"
      ],
      [
        478,
        "        return -1;"
      ],
      [
        479,
        "    }"
      ],
      [
        480,
        ""
      ],
      [
        481,
        "    /* Create the graphics class. */"
      ],
      [
        482,
        "#if LINUX_VERSION_CODE >= KERNEL_VERSION(6, 4, 0)"
      ],
      [
        483,
        "    vipcore_dev->class = class_create(CLASS_NAME);"
      ],
      [
        484,
        "#else"
      ],
      [
        485,
        "    vipcore_dev->class = class_create(THIS_MODULE, CLASS_NAME);"
      ],
      [
        486,
        "#endif"
      ],
      [
        487,
        "    if (IS_ERR(vipcore_dev->class)) {"
      ],
      [
        488,
        "        PRINTK_E(\"vipcore, class_create failed\\n\");"
      ],
      [
        489,
        "        return -1;"
      ],
      [
        490,
        "    }"
      ],
      [
        491,
        ""
      ],
      [
        492,
        "    vipcore_dev->class->devnode = vip_devnode;"
      ],
      [
        493,
        "    pr_debug(\"vipcore: prepare vipcore device, vipcore_dev->class=0x%p\\n\", vipcore_dev->class);"
      ],
      [
        494,
        ""
      ],
      [
        495,
        "    return 0;"
      ],
      [
        496,
        "}"
      ]
    ]
  },
  "vipcore_device_c:vipdrv_destroy_class": {
    "fn": "vipdrv_destroy_class",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 498,
    "endLine": 507,
    "sig": "static vip_int32_t vipdrv_destroy_class(vipdrv_vipcore_device_t* vipcore_dev)",
    "params": [],
    "callers": [
      "drv_destroy_device (vip_drv_vipcore_device.c:1531)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_initcall",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核启动/退出\n(init/exit · 无App)",
      "summary": "由内核 module_init/module_exit (insmod/rmmod) 触发，无用户态 App/.so 调用。",
      "triggerSteps": [
        {
          "lbl": "K1: do_initcalls / rmmod",
          "depth": 0,
          "loc": "init/main.c",
          "desc": "内核模块加载或卸载阶段执行。"
        },
        {
          "lbl": "K2: module_drv_init / exit",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:780,850",
          "desc": "驱动平台设备注册或逆序注销。"
        }
      ],
      "targetLabel": "内核态 vipdrv_destroy_class()"
    },
    "lines": [
      [
        498,
        "static vip_int32_t vipdrv_destroy_class(vipdrv_vipcore_device_t* vipcore_dev)"
      ],
      [
        499,
        "{"
      ],
      [
        500,
        "    if (vipcore_dev->class != VIP_NULL) {"
      ],
      [
        501,
        "        /* Destroy the class. */"
      ],
      [
        502,
        "        class_destroy(vipcore_dev->class);"
      ],
      [
        503,
        "        vipcore_dev->class = VIP_NULL;"
      ],
      [
        504,
        "    }"
      ],
      [
        505,
        ""
      ],
      [
        506,
        "    return 0;"
      ],
      [
        507,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_irq_handler": {
    "fn": "drv_irq_handler",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 513,
    "endLine": 612,
    "sig": "static irqreturn_t drv_irq_handler(int irq, void* data)",
    "params": [],
    "callers": [],
    "callees": [
      "vipdrv_os_inc_atomic",
      "vipdrv_os_wakeup_interrupt"
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "summary": "drv_irq_handler() 在全仓 Code-Graph 入度为 0 (独立函数 / 回调占位，绝无伪造 App 调用方)",
      "triggerSteps": [],
      "targetLabel": "drv_irq_handler() [0 AST callers]"
    },
    "lines": [
      [
        513,
        "static irqreturn_t drv_irq_handler(int irq, void* data)"
      ],
      [
        514,
        "{"
      ],
      [
        515,
        "    uint32_t value = 0;"
      ],
      [
        516,
        "    uint8_t handled_flag = 0;"
      ],
      [
        517,
        "    vipdrv_phy_core_t* phy_core = (vipdrv_phy_core_t*)data;"
      ],
      [
        518,
        "    vipdrv_phy_device_t* phy_dev = phy_core->phy_dev;"
      ],
      [
        519,
        "    uint8_t* register_base = (uint8_t*)phy_core->register_base;"
      ],
      [
        520,
        "    vipdrv_phy_core_t* phy_core_map = VIP_NULL;"
      ],
      [
        521,
        "#if vpmdFLEXA_DMA"
      ],
      [
        522,
        "#if vpmdENABLE_FLEXA_DMA_DUMP || vpmdENABLE_FLEXA_DMA_INTERRUPT"
      ],
      [
        523,
        "    uint32_t dma_value = 0;"
      ],
      [
        524,
        "#endif"
      ],
      [
        525,
        "#if vpmdENABLE_FLEXA_DMA_INTERRUPT && (!vpmdENABLE_FLEXA_DMA_DUMP)"
      ],
      [
        526,
        "    uint8_t* top_register_base = VIP_NULL;"
      ],
      [
        527,
        "#endif"
      ],
      [
        528,
        "#endif"
      ],
      [
        529,
        "    if (phy_core->index >= vipdMP_NUM) {"
      ],
      [
        530,
        "        return IRQ_NONE;"
      ],
      [
        531,
        "    }"
      ],
      [
        532,
        ""
      ],
      [
        533,
        "    if (VIP_NULL == register_base) {"
      ],
      [
        534,
        "        return IRQ_NONE;"
      ],
      [
        535,
        "    }"
      ],
      [
        536,
        "    /* Read interrupt status. */"
      ],
      [
        537,
        "    value = readl(register_base + 0x00010);"
      ],
      [
        538,
        "#if vpmdFLEXA_DMA"
      ],
      [
        539,
        "#if vpmdENABLE_FLEXA_DMA_DUMP"
      ],
      [
        540,
        "    dma_value = readl(register_base + 0x02C18);"
      ],
      [
        541,
        "    if ((((((vip_uint32_t) (dma_value)) >> (0 ? 18:18)) & ((vip_uint32_t) ((((1 ? 18:18) - (0 ? 18:18) + 1) == 32) ? ~0U : (~0U & ((1U << (((1 ? 18:18) - (0 ? 18:18) + 1))) - 1U))))) )) {"
      ],
      [
        542,
        "        PRINTK(\"core%d GPO MMU page table switch...\\n\", phy_core->index);"
      ],
      [
        543,
        "    }"
      ],
      [
        544,
        "#endif"
      ],
      [
        545,
        "#endif"
      ],
      [
        546,
        "    if (value != 0x00) {"
      ],
      [
        547,
        "        /* Combine with current interrupt flags. */"
      ],
      [
        548,
        "        phy_core->irq_value = value;"
      ],
      [
        549,
        "        while (0 != value) {"
      ],
      [
        550,
        "            value &= (value - 1);"
      ],
      [
        551,
        "            vipdrv_os_inc_atomic(phy_core->irq_count);"
      ],
      [
        552,
        "        }"
      ],
      [
        553,
        "        phy_core_map = &phy_dev->phy_core[phy_core->irq_map];"
      ],
      [
        554,
        "        phy_core_map->irq_value |= IRQ_VALUE_FLAG;"
      ],
      [
        555,
        "        /* Wake up any waiters. */"
      ],
      [
        556,
        "        vipdrv_os_wakeup_interrupt(&phy_core_map->irq_queue);"
      ],
      [
        557,
        "        handled_flag = 1;"
      ],
      [
        558,
        "    }"
      ],
      [
        559,
        "#if vpmdFLEXA_DMA"
      ],
      [
        560,
        "#if vpmdENABLE_FLEXA_DMA_DUMP"
      ],
      [
        561,
        "    else {"
      ],
      [
        562,
        "        dma_value = readl(register_base + 0x02C18);"
      ],
      [
        563,
        "        if ((((((vip_uint32_t) (dma_value)) >> (0 ? 17:17)) & ((vip_uint32_t) ((((1 ? 17:17) - (0 ? 17:17) + 1) == 32) ? ~0U : (~0U & ((1U << (((1 ? 17:17) - (0 ? 17:17) + 1))) - 1U))))) )) {"
      ],
      [
        564,
        "            phy_core->flexa_dma_irq.flexa_dma_irq_flag = 0x1;"
      ],
      [
        565,
        "            phy_core->flexa_dma_irq.flexa_dma_vip_status = dma_value;"
      ],
      [
        566,
        "            vipdrv_os_wakeup_interrupt(&phy_core->flexa_dma_irq_queue);"
      ],
      [
        567,
        "        }"
      ],
      [
        568,
        "        return IRQ_HANDLED;"
      ],
      [
        569,
        "    }"
      ],
      [
        570,
        "#endif"
      ],
      [
        571,
        "#if vpmdENABLE_FLEXA_DMA_INTERRUPT && (!vpmdENABLE_FLEXA_DMA_DUMP)"
      ],
      [
        572,
        "    /* Read dma interrupt status. */"
      ],
      [
        573,
        "    top_register_base = (uint8_t*)phy_dev->vendor->subsys_reg_base;"
      ],
      [
        574,
        "    phy_core_map = &phy_dev->phy_core[phy_core->irq_map];"
      ],
      [
        575,
        "    dma_value = readl((uint8_t*)top_register_base + 0x02D54);"
      ],
      [
        576,
        "    if ((((((vip_uint32_t) (dma_value)) >> (0 ? 25:25)) & ((vip_uint32_t) ((((1 ? 25:25) - (0 ? 25:25) + 1) == 32) ? ~0U : (~0U & ((1U << (((1 ? 25:25) - (0 ? 25:25) + 1))) - 1U))))) )) {"
      ],
      [
        577,
        "        phy_core_map->irq_value = IRQ_VALUE_DMA;"
      ],
      [
        578,
        "    /* ... (100 lines total; see L513-612) ... */"
      ],
      [
        612,
        "}"
      ]
    ]
  },
  "vipcore_device_c:irq_flexa_dma_handler": {
    "fn": "irq_flexa_dma_handler",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 619,
    "endLine": 680,
    "sig": "static irqreturn_t irq_flexa_dma_handler(int irq, void* data)",
    "params": [],
    "callers": [],
    "callees": [
      "vipdrv_os_inc_atomic",
      "vipdrv_os_wakeup_interrupt"
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "summary": "irq_flexa_dma_handler() 在全仓 Code-Graph 入度为 0 (独立函数 / 回调占位，绝无伪造 App 调用方)",
      "triggerSteps": [],
      "targetLabel": "irq_flexa_dma_handler() [0 AST callers]"
    },
    "lines": [
      [
        619,
        "static irqreturn_t irq_flexa_dma_handler(int irq, void* data)"
      ],
      [
        620,
        "{"
      ],
      [
        621,
        "    vipdrv_phy_core_t* phy_core = (vipdrv_phy_core_t*)data;"
      ],
      [
        622,
        "    vipdrv_phy_device_t* phy_dev = phy_core->phy_dev;"
      ],
      [
        623,
        "    uint8_t* register_base = (uint8_t*)phy_dev->vendor->subsys_reg_base;"
      ],
      [
        624,
        "    vipdrv_phy_core_t* phy_core_map = VIP_NULL;"
      ],
      [
        625,
        "    phy_core_map = &phy_dev->phy_core[phy_core->irq_map];"
      ],
      [
        626,
        ""
      ],
      [
        627,
        "    if (phy_core->index == 0) {"
      ],
      [
        628,
        "        /* read irq status */"
      ],
      [
        629,
        "        vip_uint32_t intr0 = 0, intr2 = 0;"
      ],
      [
        630,
        "        intr0 = readl(register_base + 0x02D54);"
      ],
      [
        631,
        "        intr2 = readl(register_base + 0x02D58);"
      ],
      [
        632,
        "#if vpmdENABLE_FLEXA_DMA_INTERRUPT"
      ],
      [
        633,
        "        if ((((((vip_uint32_t) (intr0)) >> (0 ? 25:25)) & ((vip_uint32_t) ((((1 ? 25:25) - (0 ? 25:25) + 1) == 32) ? ~0U : (~0U & ((1U << (((1 ? 25:25) - (0 ? 25:25) + 1))) - 1U))))) )) {"
      ],
      [
        634,
        "            /* DMA7 complete irq */"
      ],
      [
        635,
        "            phy_core_map->irq_value = IRQ_VALUE_DMA;"
      ],
      [
        636,
        "            vipdrv_os_inc_atomic(phy_core_map->irq_count);"
      ],
      [
        637,
        "            vipdrv_os_wakeup_interrupt(&phy_core_map->irq_queue);"
      ],
      [
        638,
        "        } else if ((((((vip_uint32_t) (intr0)) >> (0 ? 29:29)) & ((vip_uint32_t) ((((1 ? 29:29) - (0 ? 29:29) + 1) == 32) ? ~0U : (~0U & ((1U << (((1 ? 29:29) - (0 ? 29:29) + 1))) - 1U))))) )) {"
      ],
      [
        639,
        "            /* dma7 & dma8 complete irq */"
      ],
      [
        640,
        "            phy_core_map->irq_value = IRQ_VALUE_DMA;"
      ],
      [
        641,
        "            vipdrv_os_inc_atomic(phy_core_map->irq_count);"
      ],
      [
        642,
        "            vipdrv_os_wakeup_interrupt(&phy_core_map->irq_queue);"
      ],
      [
        643,
        "        }"
      ],
      [
        644,
        "#endif"
      ],
      [
        645,
        ""
      ],
      [
        646,
        "        intr0 = ((((vip_uint32_t) (intr0)) & ~(((vip_uint32_t) (((vip_uint32_t) ((((1 ?"
      ],
      [
        647,
        " 25:25) - (0 ?"
      ],
      [
        648,
        " 25:25) + 1) == 32) ?"
      ],
      [
        649,
        " ~0U : (~0U & ((1U << (((1 ?"
      ],
      [
        650,
        " 25:25) - (0 ?"
      ],
      [
        651,
        " 25:25) + 1))) - 1U)))))) << (0 ?"
      ],
      [
        652,
        " 25:25))) | (((vip_uint32_t) ((vip_uint32_t) (0) & ((vip_uint32_t) ((((1 ?"
      ],
      [
        653,
        " 25:25) - (0 ?"
      ],
      [
        654,
        " 25:25) + 1) == 32) ?"
      ],
      [
        655,
        " ~0U : (~0U & ((1U << (((1 ?"
      ],
      [
        656,
        " 25:25) - (0 ? 25:25) + 1))) - 1U)))))) << (0 ? 25:25)));"
      ],
      [
        657,
        "        intr0 = ((((vip_uint32_t) (intr0)) & ~(((vip_uint32_t) (((vip_uint32_t) ((((1 ?"
      ],
      [
        658,
        " 29:29) - (0 ?"
      ],
      [
        659,
        " 29:29) + 1) == 32) ?"
      ],
      [
        660,
        " ~0U : (~0U & ((1U << (((1 ?"
      ],
      [
        661,
        " 29:29) - (0 ?"
      ],
      [
        662,
        " 29:29) + 1))) - 1U)))))) << (0 ?"
      ],
      [
        663,
        " 29:29))) | (((vip_uint32_t) ((vip_uint32_t) (0) & ((vip_uint32_t) ((((1 ?"
      ],
      [
        664,
        " 29:29) - (0 ?"
      ],
      [
        665,
        " 29:29) + 1) == 32) ?"
      ],
      [
        666,
        " ~0U : (~0U & ((1U << (((1 ?"
      ],
      [
        667,
        " 29:29) - (0 ? 29:29) + 1))) - 1U)))))) << (0 ? 29:29)));"
      ],
      [
        668,
        "        if ((intr0 != 0) || (intr2 != 0)) {"
      ],
      [
        669,
        "            /* Wake up any waiters. */"
      ],
      [
        670,
        "            phy_core_map->flexa_dma_irq.flexa_dma_intr_status = intr0;"
      ],
      [
        671,
        "            phy_core_map->flexa_dma_irq.flexa_dma_intr_status2 = intr2;"
      ],
      [
        672,
        "            phy_core_map->flexa_dma_irq.flexa_dma_irq_flag = 0x1;"
      ],
      [
        673,
        "            vipdrv_os_wakeup_interrupt(&phy_core_map->flexa_dma_irq_queue);"
      ],
      [
        674,
        "        }"
      ],
      [
        675,
        "        /* We handled the IRQ. */"
      ],
      [
        676,
        "        return IRQ_HANDLED;"
      ],
      [
        677,
        "    }"
      ],
      [
        678,
        "    /* Not our IRQ. */"
      ],
      [
        679,
        "    return IRQ_NONE;"
      ],
      [
        680,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_prepare_irq": {
    "fn": "drv_prepare_irq",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 683,
    "endLine": 772,
    "sig": "static vip_int32_t drv_prepare_irq(vipdrv_phy_device_t* phy_dev)",
    "params": [],
    "callers": [
      "drv_construct_device (vip_drv_vipcore_device.c:1423)"
    ],
    "callees": [
      "vipdrv_os_create_atomic"
    ],
    "origin": {
      "kind": "kernel_bus_probe",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "总线匹配探测\n(DTS→probe · 无App)",
      "summary": "由内核 platform_driver.probe (DTS \"tps,npu\") 触发，VFS 建静态节点或配置硬件寄存器，无用户态 App。",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init()",
          "depth": 0,
          "loc": "vip_drv_vipcore_driver.c:780,814",
          "desc": "module_init 注册 vipdrv_platform_driver。"
        },
        {
          "lbl": "K2: vipdrv_platform_probe",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:673,692",
          "desc": "DTS compatible=\"tps,npu\" 匹配后纯内核探测路径。"
        }
      ],
      "targetLabel": "内核 probe → drv_prepare_irq()"
    },
    "lines": [
      [
        683,
        "static vip_int32_t drv_prepare_irq(vipdrv_phy_device_t* phy_dev)"
      ],
      [
        684,
        "{"
      ],
      [
        685,
        "    vip_uint32_t j = 0, core_cnt = 0, irq_index = 0;"
      ],
      [
        686,
        "    vip_uint32_t core_idx = 0;"
      ],
      [
        687,
        "#if !vpmdENABLE_POLLING"
      ],
      [
        688,
        "    vip_uint32_t name_size = 20;"
      ],
      [
        689,
        "#if vpmdFLEXA_DMA"
      ],
      [
        690,
        "#if vpmdENABLE_FLEXA_DMA_DUMP"
      ],
      [
        691,
        "    vip_char_t* irq_flexa_dma_name = \"vipcore_flexa_dma\";"
      ],
      [
        692,
        "#endif"
      ],
      [
        693,
        "#endif"
      ],
      [
        694,
        ""
      ],
      [
        695,
        "    /* Install IRQ. */"
      ],
      [
        696,
        "    for (core_idx = 0; core_idx < phy_dev->phy_core_cnt; core_idx++) {"
      ],
      [
        697,
        "        vipdrv_phy_core_t* phy_core = &phy_dev->phy_core[core_idx];"
      ],
      [
        698,
        "        vip_uint32_t irq_line = 0;"
      ],
      [
        699,
        ""
      ],
      [
        700,
        "        if (core_idx >= vipdMP_NUM) {"
      ],
      [
        701,
        "            PRINTK_E(\"vipcore, fail core_index=%d\\n\", core_idx);"
      ],
      [
        702,
        "            continue;"
      ],
      [
        703,
        "        }"
      ],
      [
        704,
        "        irq_line = phy_dev->vendor->irq_line[core_idx];"
      ],
      [
        705,
        "        phy_core->irq_name = kzalloc(name_size, GFP_KERNEL);"
      ],
      [
        706,
        "        if (!phy_core->irq_name) {"
      ],
      [
        707,
        "            return -ENOMEM;"
      ],
      [
        708,
        "        }"
      ],
      [
        709,
        "        snprintf(phy_core->irq_name, name_size, \"%s%d\", \"vipcore_\", core_idx);"
      ],
      [
        710,
        ""
      ],
      [
        711,
        "        pr_debug(\"vipcore: device%d core%d, irqline=%d, name=%s\\n\", phy_dev->index, phy_core->index, irq_line,"
      ],
      [
        712,
        "               phy_core->irq_name);"
      ],
      [
        713,
        ""
      ],
      [
        714,
        "        if (request_irq(irq_line, drv_irq_handler, gcdVIP_IRQ_FLAG, phy_core->irq_name, (void*)phy_core)) {"
      ],
      [
        715,
        "            PRINTK_E(\"vipcore, request_irq failed line=%d\\n\", irq_line);"
      ],
      [
        716,
        "            return -1;"
      ],
      [
        717,
        "        }"
      ],
      [
        718,
        "        phy_core->irq_registed = 1;"
      ],
      [
        719,
        ""
      ],
      [
        720,
        "        vipdrv_os_create_atomic(&phy_core->irq_count);"
      ],
      [
        721,
        ""
      ],
      [
        722,
        "        /* Initialize the wait queue. */"
      ],
      [
        723,
        "        init_waitqueue_head(&phy_core->irq_queue);"
      ],
      [
        724,
        "#if vpmdFLEXA_DMA"
      ],
      [
        725,
        "#if vpmdENABLE_FLEXA_DMA_DUMP"
      ],
      [
        726,
        "        phy_core->flexa_dma_irq_line = phy_dev->vendor->flexa_dma_irq_line;"
      ],
      [
        727,
        "        pr_debug(\"vipcore: flexa dma request irqline=%d, name=%s\\n\", phy_core->flexa_dma_irq_line, irq_flexa_dma_name);"
      ],
      [
        728,
        "        /* flexa dma irq handler attached to phy core0, and only register once */"
      ],
      [
        729,
        "        if (phy_core->index == 0) {"
      ],
      [
        730,
        "            if (request_irq(phy_core->flexa_dma_irq_line, irq_flexa_dma_handler, gcdVIP_IRQ_FLAG,"
      ],
      [
        731,
        "                            irq_flexa_dma_name, (void*)phy_core)) {"
      ],
      [
        732,
        "                PRINTK_E(\"flexa dma, request_irq failed line=%d\\n\", phy_core->flexa_dma_irq_line);"
      ],
      [
        733,
        "                return -1;"
      ],
      [
        734,
        "            }"
      ],
      [
        735,
        "            init_waitqueue_head(&phy_core->flexa_dma_irq_queue);"
      ],
      [
        736,
        "        } else {"
      ],
      [
        737,
        "            if (phy_dev->phy_core[0].flexa_dma_irq_registed) {"
      ],
      [
        738,
        "                phy_core->flexa_dma_irq_queue = phy_dev->phy_core[0].flexa_dma_irq_queue;"
      ],
      [
        739,
        "            } else {"
      ],
      [
        740,
        "                PRINTK_E(\"phy core0 not register flexa dma irq\\n\");"
      ],
      [
        741,
        "                return -1;"
      ],
      [
        742,
        "            }"
      ],
      [
        743,
        "        }"
      ],
      [
        744,
        "        phy_core->flexa_dma_irq_registed = 1;"
      ],
      [
        745,
        "#endif"
      ],
      [
        746,
        "#endif"
      ],
      [
        747,
        "    }"
      ],
      [
        748,
        "    /* ... (90 lines total; see L683-772) ... */"
      ],
      [
        772,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_unprepare_irq": {
    "fn": "drv_unprepare_irq",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 774,
    "endLine": 806,
    "sig": "static void drv_unprepare_irq(vipdrv_phy_device_t* phy_dev)",
    "params": [],
    "callers": [
      "drv_destroy_device (vip_drv_vipcore_device.c:1515)"
    ],
    "callees": [
      "vipdrv_os_destroy_atomic"
    ],
    "origin": {
      "kind": "kernel_bus_probe",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "总线匹配探测\n(DTS→probe · 无App)",
      "summary": "由内核 platform_driver.probe (DTS \"tps,npu\") 触发，VFS 建静态节点或配置硬件寄存器，无用户态 App。",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init()",
          "depth": 0,
          "loc": "vip_drv_vipcore_driver.c:780,814",
          "desc": "module_init 注册 vipdrv_platform_driver。"
        },
        {
          "lbl": "K2: vipdrv_platform_probe",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:673,692",
          "desc": "DTS compatible=\"tps,npu\" 匹配后纯内核探测路径。"
        }
      ],
      "targetLabel": "内核 probe → drv_unprepare_irq()"
    },
    "lines": [
      [
        774,
        "static void drv_unprepare_irq(vipdrv_phy_device_t* phy_dev)"
      ],
      [
        775,
        "{"
      ],
      [
        776,
        "#if !vpmdENABLE_POLLING"
      ],
      [
        777,
        "    vip_uint32_t core_idx = 0;"
      ],
      [
        778,
        "    for (core_idx = 0; core_idx < phy_dev->phy_core_cnt; core_idx++) {"
      ],
      [
        779,
        "        vipdrv_phy_core_t* phy_core = &phy_dev->phy_core[core_idx];"
      ],
      [
        780,
        "        vip_uint32_t irq_line = phy_dev->vendor->irq_line[core_idx];"
      ],
      [
        781,
        ""
      ],
      [
        782,
        "        if (phy_core->irq_registed) {"
      ],
      [
        783,
        "            free_irq(irq_line, (void*)phy_core);"
      ],
      [
        784,
        "            if (phy_core->irq_name) {"
      ],
      [
        785,
        "                kfree(phy_core->irq_name);"
      ],
      [
        786,
        "                phy_core->irq_name = VIP_NULL;"
      ],
      [
        787,
        "            }"
      ],
      [
        788,
        "            phy_core->irq_registed = 0;"
      ],
      [
        789,
        "        }"
      ],
      [
        790,
        "        if (phy_core->irq_count != VIP_NULL) {"
      ],
      [
        791,
        "            vipdrv_os_destroy_atomic(phy_core->irq_count);"
      ],
      [
        792,
        "            phy_core->irq_count = VIP_NULL;"
      ],
      [
        793,
        "        }"
      ],
      [
        794,
        "#if vpmdFLEXA_DMA"
      ],
      [
        795,
        "#if vpmdENABLE_FLEXA_DMA_DUMP"
      ],
      [
        796,
        "        if (phy_core->flexa_dma_irq_registed) {"
      ],
      [
        797,
        "            if (phy_core->index == 0) {"
      ],
      [
        798,
        "                free_irq(phy_core->flexa_dma_irq_line, (void*)phy_core);"
      ],
      [
        799,
        "            }"
      ],
      [
        800,
        "            phy_core->flexa_dma_irq_registed = 0;"
      ],
      [
        801,
        "        }"
      ],
      [
        802,
        "#endif"
      ],
      [
        803,
        "#endif"
      ],
      [
        804,
        "    }"
      ],
      [
        805,
        "#endif"
      ],
      [
        806,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_prepare_register": {
    "fn": "drv_prepare_register",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 808,
    "endLine": 821,
    "sig": "static vip_int32_t drv_prepare_register(vipdrv_phy_device_t* phy_dev)",
    "params": [],
    "callers": [
      "drv_construct_device (vip_drv_vipcore_device.c:1429)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_bus_probe",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "总线匹配探测\n(DTS→probe · 无App)",
      "summary": "由内核 platform_driver.probe (DTS \"tps,npu\") 触发，VFS 建静态节点或配置硬件寄存器，无用户态 App。",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init()",
          "depth": 0,
          "loc": "vip_drv_vipcore_driver.c:780,814",
          "desc": "module_init 注册 vipdrv_platform_driver。"
        },
        {
          "lbl": "K2: vipdrv_platform_probe",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:673,692",
          "desc": "DTS compatible=\"tps,npu\" 匹配后纯内核探测路径。"
        }
      ],
      "targetLabel": "内核 probe → drv_prepare_register()"
    },
    "lines": [
      [
        808,
        "static vip_int32_t drv_prepare_register(vipdrv_phy_device_t* phy_dev)"
      ],
      [
        809,
        "{"
      ],
      [
        810,
        "    vipdrv_vendor_device_t* vendor = phy_dev->vendor;"
      ],
      [
        811,
        "    vipdrv_phy_core_t* phy_core = VIP_NULL;"
      ],
      [
        812,
        "    vip_uint32_t core_idx = 0;"
      ],
      [
        813,
        ""
      ],
      [
        814,
        "    for (core_idx = 0; core_idx < phy_dev->phy_core_cnt; core_idx++) {"
      ],
      [
        815,
        "        phy_core = &phy_dev->phy_core[core_idx];"
      ],
      [
        816,
        "        phy_core->register_base = vendor->register_base[core_idx];"
      ],
      [
        817,
        "        phy_core->register_size = vendor->register_size[core_idx];"
      ],
      [
        818,
        "    }"
      ],
      [
        819,
        ""
      ],
      [
        820,
        "    return 0;"
      ],
      [
        821,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_unprepare_register": {
    "fn": "drv_unprepare_register",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 823,
    "endLine": 826,
    "sig": "static void drv_unprepare_register(vipdrv_phy_device_t* phy_dev)",
    "params": [],
    "callers": [
      "drv_destroy_device (vip_drv_vipcore_device.c:1514)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_bus_probe",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "总线匹配探测\n(DTS→probe · 无App)",
      "summary": "由内核 platform_driver.probe (DTS \"tps,npu\") 触发，VFS 建静态节点或配置硬件寄存器，无用户态 App。",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init()",
          "depth": 0,
          "loc": "vip_drv_vipcore_driver.c:780,814",
          "desc": "module_init 注册 vipdrv_platform_driver。"
        },
        {
          "lbl": "K2: vipdrv_platform_probe",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:673,692",
          "desc": "DTS compatible=\"tps,npu\" 匹配后纯内核探测路径。"
        }
      ],
      "targetLabel": "内核 probe → drv_unprepare_register()"
    },
    "lines": [
      [
        823,
        "static void drv_unprepare_register(vipdrv_phy_device_t* phy_dev)"
      ],
      [
        824,
        "{"
      ],
      [
        825,
        "    return;"
      ],
      [
        826,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_mem_get_deviceVis": {
    "fn": "drv_mem_get_deviceVis",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 829,
    "endLine": 843,
    "sig": "static vip_uint64_t drv_mem_get_deviceVis(vipdrv_vipcore_device_t* vipcore_dev, vip_uint32_t dev_idx)",
    "params": [],
    "callers": [
      "drv_prepare_video_memory (vip_drv_vipcore_device.c:937)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: drv_prepare_video_memory (vip_drv_vipcore_device.c:937)",
      "triggerSteps": [
        {
          "lbl": "K1: drv_prepare_video_memory (vip_drv_vipcore_device.c:937)",
          "depth": 0,
          "loc": "drv_prepare_video_memory (vip_drv_vipcore_device.c:937)",
          "desc": "Code-Graph 实证内核调用方 drv_prepare_video_memory (vip_drv_vipcore_device.c:937)"
        }
      ],
      "targetLabel": "内部调用 → drv_mem_get_deviceVis()"
    },
    "lines": [
      [
        829,
        "static vip_uint64_t drv_mem_get_deviceVis(vipdrv_vipcore_device_t* vipcore_dev, vip_uint32_t dev_idx)"
      ],
      [
        830,
        "{"
      ],
      [
        831,
        "    vip_uint32_t logi_idx = 0;"
      ],
      [
        832,
        "    vip_uint64_t device_vis = 0;"
      ],
      [
        833,
        ""
      ],
      [
        834,
        "    for (logi_idx = 0; logi_idx < vipcore_dev->logi_dev_cnt; logi_idx++) {"
      ],
      [
        835,
        "        vipdrv_logi_device_t* logi_dev = &vipcore_dev->logi_dev[logi_idx];"
      ],
      [
        836,
        "        vipdrv_phy_device_t* phy_dev = logi_dev->phy_dev;"
      ],
      [
        837,
        "        if (phy_dev->index == dev_idx) {"
      ],
      [
        838,
        "            device_vis |= 1 << logi_dev->index;"
      ],
      [
        839,
        "        }"
      ],
      [
        840,
        "    }"
      ],
      [
        841,
        ""
      ],
      [
        842,
        "    return device_vis;"
      ],
      [
        843,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_heap_overlap_check": {
    "fn": "drv_heap_overlap_check",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 857,
    "endLine": 885,
    "sig": "static vip_int32_t drv_heap_overlap_check(vipdrv_vipcore_device_t* vipcore_dev, vip_physical_t physical, vip_uint64_t size, vip_uint32_t* heap_index)",
    "params": [],
    "callers": [
      "drv_prepare_video_memory (vip_drv_vipcore_device.c:929)"
    ],
    "callees": [
      "vipdrv_mem_get_devindex",
      "vipdrv_drv_get_cpuphysical",
      "vipdrv_memory_overlap_check"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: drv_prepare_video_memory (vip_drv_vipcore_device.c:929)",
      "triggerSteps": [
        {
          "lbl": "K1: drv_prepare_video_memory (vip_drv_vipcore_device.c:929)",
          "depth": 0,
          "loc": "drv_prepare_video_memory (vip_drv_vipcore_device.c:929)",
          "desc": "Code-Graph 实证内核调用方 drv_prepare_video_memory (vip_drv_vipcore_device.c:929)"
        }
      ],
      "targetLabel": "内部调用 → drv_heap_overlap_check()"
    },
    "lines": [
      [
        857,
        "static vip_int32_t drv_heap_overlap_check(vipdrv_vipcore_device_t* vipcore_dev, vip_physical_t physical,"
      ],
      [
        858,
        "                                          vip_uint64_t size, vip_uint32_t* heap_index)"
      ],
      [
        859,
        "{"
      ],
      [
        860,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        861,
        "    vip_int32_t index = 0;"
      ],
      [
        862,
        "    vip_uint32_t dev_idx = 0;"
      ],
      [
        863,
        ""
      ],
      [
        864,
        "    for (index = 0; index < vipcore_dev->heap_count; index++) {"
      ],
      [
        865,
        "        vip_physical_t cpu_phy = 0, mem_size = 0;"
      ],
      [
        866,
        "        vipdrv_videomem_heap_info_t* heap = &vipcore_dev->heap_infos[index];"
      ],
      [
        867,
        "        mem_size = heap->vip_memsize;"
      ],
      [
        868,
        "        dev_idx = vipdrv_mem_get_devindex(heap->device_vis);"
      ],
      [
        869,
        "        cpu_phy = vipdrv_drv_get_cpuphysical(dev_idx, heap->vip_physical);"
      ],
      [
        870,
        ""
      ],
      [
        871,
        "        if ((physical == cpu_phy) && (size == mem_size)) {"
      ],
      [
        872,
        "            *heap_index = index;"
      ],
      [
        873,
        "            return 2;"
      ],
      [
        874,
        "        }"
      ],
      [
        875,
        ""
      ],
      [
        876,
        "        status = vipdrv_memory_overlap_check(physical, size, cpu_phy, mem_size);"
      ],
      [
        877,
        "        if (status != VIP_SUCCESS) {"
      ],
      [
        878,
        "            *heap_index = index;"
      ],
      [
        879,
        "            pr_err(\"vipcore: heap_%d overlaps cpu_physical=0x%\"PRIx64\", size=0x%\"PRIx64\"\\n\", index, cpu_phy, mem_size);"
      ],
      [
        880,
        "            return 1;"
      ],
      [
        881,
        "        }"
      ],
      [
        882,
        "    }"
      ],
      [
        883,
        ""
      ],
      [
        884,
        "    return 0;"
      ],
      [
        885,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_prepare_video_memory": {
    "fn": "drv_prepare_video_memory",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 887,
    "endLine": 984,
    "sig": "static vip_int32_t drv_prepare_video_memory(vipdrv_vipcore_device_t* vipcore_dev)",
    "params": [],
    "callers": [
      "drv_construct_device (vip_drv_vipcore_device.c:1457)"
    ],
    "callees": [
      "vipdrv_os_allocate_memory",
      "vipdrv_os_zero_memory",
      "drv_heap_overlap_check",
      "drv_mem_get_deviceVis",
      "vipdrv_os_strcmp",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: drv_construct_device (vip_drv_vipcore_device.c:1457)",
      "triggerSteps": [
        {
          "lbl": "K1: drv_construct_device (vip_drv_vipcore_device.c:1457)",
          "depth": 0,
          "loc": "drv_construct_device (vip_drv_vipcore_device.c:1457)",
          "desc": "Code-Graph 实证内核调用方 drv_construct_device (vip_drv_vipcore_device.c:1457)"
        }
      ],
      "targetLabel": "内部调用 → drv_prepare_video_memory()"
    },
    "lines": [
      [
        887,
        "static vip_int32_t drv_prepare_video_memory(vipdrv_vipcore_device_t* vipcore_dev)"
      ],
      [
        888,
        "{"
      ],
      [
        889,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        890,
        "    vip_int32_t ret = 0;"
      ],
      [
        891,
        "    vip_uint32_t i = 0;"
      ],
      [
        892,
        "    vip_uint32_t heap_cnt = 0;"
      ],
      [
        893,
        "    vip_uint32_t dev_idx = 0;"
      ],
      [
        894,
        "    vip_uint32_t size = 0;"
      ],
      [
        895,
        ""
      ],
      [
        896,
        "    if (0 == vipcore_dev->logi_dev_cnt) {"
      ],
      [
        897,
        "        PRINTK_E(\"logical dev cnt is 0, should prepare dev before\\n\");"
      ],
      [
        898,
        "        return -1;"
      ],
      [
        899,
        "    }"
      ],
      [
        900,
        "    if (0 == VIDEO_MEMORY_HEAP_MAX_CNT) {"
      ],
      [
        901,
        "        PRINTK_E(\"VIDEO_MEMORY_HEAP_MAX_CNT is 0\\n\");"
      ],
      [
        902,
        "        return -1;"
      ],
      [
        903,
        "    }"
      ],
      [
        904,
        ""
      ],
      [
        905,
        "    size = sizeof(vipdrv_videomem_heap_info_t) * vipcore_dev->phy_dev_cnt * VIDEO_MEMORY_HEAP_MAX_CNT;"
      ],
      [
        906,
        "    status = vipdrv_os_allocate_memory(size, (void**)&vipcore_dev->heap_infos);"
      ],
      [
        907,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        908,
        "        PRINTK_E(\"alloc memory for phy_dev\\n\");"
      ],
      [
        909,
        "        return -1;"
      ],
      [
        910,
        "    }"
      ],
      [
        911,
        "    vipdrv_os_zero_memory(vipcore_dev->heap_infos, size);"
      ],
      [
        912,
        ""
      ],
      [
        913,
        "    for (dev_idx = 0; dev_idx < vipcore_dev->phy_dev_cnt; dev_idx++) {"
      ],
      [
        914,
        "        vipdrv_phy_device_t* phy_dev = &vipcore_dev->phy_dev[dev_idx];"
      ],
      [
        915,
        "        vipdrv_vendor_device_t* vendor_dev = phy_dev->vendor;"
      ],
      [
        916,
        "        for (i = 0; i < VIDEO_MEMORY_HEAP_MAX_CNT; i++) {"
      ],
      [
        917,
        "            vip_uint32_t heap_index = 0;"
      ],
      [
        918,
        "            vip_uint64_t device_vis = 0;"
      ],
      [
        919,
        "            if ((vendor_dev->heap_memsize[i] < MIN_VIDEO_MEMORY_SIZE) ||"
      ],
      [
        920,
        "                (VIP_NULL == vendor_dev->heap_name[i]) || (0 == vendor_dev->heap_physical[i])) {"
      ],
      [
        921,
        "                continue;"
      ],
      [
        922,
        "            }"
      ],
      [
        923,
        "            if ((vendor_dev->heap_physical[i] & (vipdMEMORY_HAEAP_BASE_ADDRESS_ALIGN - 1)) != 0) {"
      ],
      [
        924,
        "                PRINTK_E(\"dev% heap%d cpu_phy=0x%\"PRIx64\" not align\\n\", dev_idx, i,"
      ],
      [
        925,
        "                         vendor_dev->heap_physical[i]);"
      ],
      [
        926,
        "                continue;"
      ],
      [
        927,
        "            }"
      ],
      [
        928,
        ""
      ],
      [
        929,
        "            ret = drv_heap_overlap_check(vipcore_dev, vendor_dev->heap_physical[i],"
      ],
      [
        930,
        "                                         vendor_dev->heap_memsize[i], &heap_index);"
      ],
      [
        931,
        "            if (ret == 1) {"
      ],
      [
        932,
        "                PRINTK_E(\"dev%d heap%d  physical=0x%\"PRIx64\", size=0x%\"PRIx64\" overlap with heap_%d\\n\","
      ],
      [
        933,
        "                         dev_idx, i, vendor_dev->heap_physical[i], vendor_dev->heap_memsize[i], heap_index);"
      ],
      [
        934,
        "                continue;"
      ],
      [
        935,
        "            }"
      ],
      [
        936,
        ""
      ],
      [
        937,
        "            device_vis = drv_mem_get_deviceVis(vipcore_dev, phy_dev->index);"
      ],
      [
        938,
        ""
      ],
      [
        939,
        "            /* same heap info, only need update deviceVis mapping bit */"
      ],
      [
        940,
        "            if (ret == 2) {"
      ],
      [
        941,
        "                vipcore_dev->heap_infos[heap_index].device_vis |= device_vis;"
      ],
      [
        942,
        "                PRINTK_F(\"found same heap_%d physical=0x%\"PRIx64\", size=0x%\" PRIx64"
      ],
      [
        943,
        "                         \". update deviceVis=0x%x\\n\","
      ],
      [
        944,
        "                         heap_index, vendor_dev->heap_physical[i], vendor_dev->heap_memsize[i],"
      ],
      [
        945,
        "                         vipcore_dev->heap_infos[heap_index].device_vis);"
      ],
      [
        946,
        "                continue;"
      ],
      [
        947,
        "            }"
      ],
      [
        948,
        ""
      ],
      [
        949,
        "            if (0 == vipdrv_os_strcmp(ALLOCATOR_NAME_HEAP_EXCLUSIVE, vendor_dev->heap_name[i])) {"
      ],
      [
        950,
        "                /* map reserved memory in boot time */"
      ],
      [
        951,
        "                struct resource* region = VIP_NULL;"
      ],
      [
        952,
        "    /* ... (98 lines total; see L887-984) ... */"
      ],
      [
        984,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_unprepare_video_memory": {
    "fn": "drv_unprepare_video_memory",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 986,
    "endLine": 1014,
    "sig": "static vip_int32_t drv_unprepare_video_memory(vipdrv_vipcore_device_t* vipcore_dev)",
    "params": [],
    "callers": [
      "drv_destroy_device (vip_drv_vipcore_device.c:1504)"
    ],
    "callees": [
      "vipdrv_os_strcmp",
      "vipdrv_mem_get_devindex",
      "vipdrv_os_free_memory"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: drv_destroy_device (vip_drv_vipcore_device.c:1504)",
      "triggerSteps": [
        {
          "lbl": "K1: drv_destroy_device (vip_drv_vipcore_device.c:1504)",
          "depth": 0,
          "loc": "drv_destroy_device (vip_drv_vipcore_device.c:1504)",
          "desc": "Code-Graph 实证内核调用方 drv_destroy_device (vip_drv_vipcore_device.c:1504)"
        }
      ],
      "targetLabel": "内部调用 → drv_unprepare_video_memory()"
    },
    "lines": [
      [
        986,
        "static vip_int32_t drv_unprepare_video_memory(vipdrv_vipcore_device_t* vipcore_dev)"
      ],
      [
        987,
        "{"
      ],
      [
        988,
        "    vip_uint32_t i = 0;"
      ],
      [
        989,
        "    vipdrv_videomem_heap_info_t* heap_info = VIP_NULL;"
      ],
      [
        990,
        "    vip_uint32_t dev_index;"
      ],
      [
        991,
        ""
      ],
      [
        992,
        "    for (i = 0; i < vipcore_dev->heap_count; i++) {"
      ],
      [
        993,
        "        heap_info = &vipcore_dev->heap_infos[i];"
      ],
      [
        994,
        "        if (VIP_NULL == heap_info) {"
      ],
      [
        995,
        "            continue;"
      ],
      [
        996,
        "        }"
      ],
      [
        997,
        "        if (heap_info->name != VIP_NULL) {"
      ],
      [
        998,
        "            if (0 == vipdrv_os_strcmp(ALLOCATOR_NAME_HEAP_EXCLUSIVE, heap_info->name)) {"
      ],
      [
        999,
        "                dev_index = vipdrv_mem_get_devindex(heap_info->device_vis);"
      ],
      [
        1000,
        "                release_mem_region(heap_info->ops.phy_vip2cpu(dev_index, heap_info->vip_physical),"
      ],
      [
        1001,
        "                                   heap_info->vip_memsize);"
      ],
      [
        1002,
        "            }"
      ],
      [
        1003,
        "        }"
      ],
      [
        1004,
        "        heap_info->vip_memsize = 0;"
      ],
      [
        1005,
        "        heap_info->vip_physical = 0;"
      ],
      [
        1006,
        "    }"
      ],
      [
        1007,
        ""
      ],
      [
        1008,
        "    if (vipcore_dev->heap_infos != VIP_NULL) {"
      ],
      [
        1009,
        "        vipdrv_os_free_memory(vipcore_dev->heap_infos);"
      ],
      [
        1010,
        "        vipcore_dev->heap_infos = VIP_NULL;"
      ],
      [
        1011,
        "    }"
      ],
      [
        1012,
        ""
      ],
      [
        1013,
        "    return 0;"
      ],
      [
        1014,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_show_params": {
    "fn": "drv_show_params",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 1018,
    "endLine": 1159,
    "sig": "static vip_int32_t drv_show_params(vipdrv_vipcore_device_t* vipcore_dev)",
    "params": [],
    "callers": [
      "drv_construct_device (vip_drv_vipcore_device.c:1479)"
    ],
    "callees": [
      "vipdrv_os_copy_memory",
      "vipdrv_os_snprint",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: drv_construct_device (vip_drv_vipcore_device.c:1479)",
      "triggerSteps": [
        {
          "lbl": "K1: drv_construct_device (vip_drv_vipcore_device.c:1479)",
          "depth": 0,
          "loc": "drv_construct_device (vip_drv_vipcore_device.c:1479)",
          "desc": "Code-Graph 实证内核调用方 drv_construct_device (vip_drv_vipcore_device.c:1479)"
        }
      ],
      "targetLabel": "内部调用 → drv_show_params()"
    },
    "lines": [
      [
        1018,
        "static vip_int32_t drv_show_params(vipdrv_vipcore_device_t* vipcore_dev)"
      ],
      [
        1019,
        "{"
      ],
      [
        1020,
        "#define NAME_HEADER_SIZE 20"
      ],
      [
        1021,
        "    vip_char_t info[256];"
      ],
      [
        1022,
        "    vip_char_t* tmp = VIP_NULL;"
      ],
      [
        1023,
        "    vipdrv_phy_device_t* phy_dev = VIP_NULL;"
      ],
      [
        1024,
        "    vipdrv_vendor_device_t* vendor_dev = VIP_NULL;"
      ],
      [
        1025,
        "    vip_uint32_t i = 0, j = 0;"
      ],
      [
        1026,
        ""
      ],
      [
        1027,
        "    if (0 == verbose) {"
      ],
      [
        1028,
        "        return 0;"
      ],
      [
        1029,
        "    }"
      ],
      [
        1030,
        "    for (i = 0; i < vipcore_dev->phy_dev_cnt; i++) {"
      ],
      [
        1031,
        "#if vpmdENABLE_VIDEO_MEMORY_HEAP"
      ],
      [
        1032,
        "        vip_uint32_t valid_heap_cnt = 0;"
      ],
      [
        1033,
        "#endif"
      ],
      [
        1034,
        "        phy_dev = &vipcore_dev->phy_dev[i];"
      ],
      [
        1035,
        "        vendor_dev = phy_dev->vendor;"
      ],
      [
        1036,
        "#if vpmdENABLE_VIDEO_MEMORY_HEAP"
      ],
      [
        1037,
        "        for (j = 0; j < VIDEO_MEMORY_HEAP_MAX_CNT; j++) {"
      ],
      [
        1038,
        "            if (0 == vendor_dev->heap_memsize[j]) {"
      ],
      [
        1039,
        "                continue;"
      ],
      [
        1040,
        "            }"
      ],
      [
        1041,
        "            if (0 == vendor_dev->heap_physical[j]) {"
      ],
      [
        1042,
        "                continue;"
      ],
      [
        1043,
        "            }"
      ],
      [
        1044,
        "            if (VIP_NULL == vendor_dev->heap_name[j]) {"
      ],
      [
        1045,
        "                continue;"
      ],
      [
        1046,
        "            }"
      ],
      [
        1047,
        "            valid_heap_cnt++;"
      ],
      [
        1048,
        "        }"
      ],
      [
        1049,
        "#endif"
      ],
      [
        1050,
        ""
      ],
      [
        1051,
        "        PRINTK(\"=======vipcore dev%d vendor param=====\\n\", i);"
      ],
      [
        1052,
        "        tmp = info;"
      ],
      [
        1053,
        "        vipdrv_os_copy_memory(tmp, \"registerMemBase     \", NAME_HEADER_SIZE);"
      ],
      [
        1054,
        "        tmp += NAME_HEADER_SIZE;"
      ],
      [
        1055,
        "        LOOP_PHY_DEV_CORE_START"
      ],
      [
        1056,
        "        vipdrv_os_snprint(tmp, 20, \"0x%012x, \", vendor_dev->register_physical[core]);"
      ],
      [
        1057,
        "        tmp += 16;"
      ],
      [
        1058,
        "        LOOP_PHY_DEV_CORE_END"
      ],
      [
        1059,
        "        PRINTK(\"%s\\n\", info);"
      ],
      [
        1060,
        ""
      ],
      [
        1061,
        "        tmp = info;"
      ],
      [
        1062,
        "        vipdrv_os_copy_memory(tmp, \"registerMemSize     \", NAME_HEADER_SIZE);"
      ],
      [
        1063,
        "        tmp += NAME_HEADER_SIZE;"
      ],
      [
        1064,
        "        LOOP_PHY_DEV_CORE_START"
      ],
      [
        1065,
        "        vipdrv_os_snprint(tmp, 20, \"0x%08x, \", vendor_dev->register_size[core]);"
      ],
      [
        1066,
        "        tmp += 12;"
      ],
      [
        1067,
        "        LOOP_PHY_DEV_CORE_END"
      ],
      [
        1068,
        "        PRINTK(\"%s\\n\", info);"
      ],
      [
        1069,
        ""
      ],
      [
        1070,
        "        tmp = info;"
      ],
      [
        1071,
        "        vipdrv_os_copy_memory(tmp, \"irqLine             \", NAME_HEADER_SIZE);"
      ],
      [
        1072,
        "        tmp += NAME_HEADER_SIZE;"
      ],
      [
        1073,
        "        LOOP_PHY_DEV_CORE_START"
      ],
      [
        1074,
        "        vipdrv_os_snprint(tmp, 20, \"0x%08x, \", vendor_dev->irq_line[core]);"
      ],
      [
        1075,
        "        tmp += 12;"
      ],
      [
        1076,
        "        LOOP_PHY_DEV_CORE_END"
      ],
      [
        1077,
        "        PRINTK(\"%s\\n\", info);"
      ],
      [
        1078,
        ""
      ],
      [
        1079,
        "#if vpmdENABLE_VIDEO_MEMORY_HEAP"
      ],
      [
        1080,
        "        tmp = info;"
      ],
      [
        1081,
        "        vipdrv_os_copy_memory(tmp, \"contiguousSize      \", NAME_HEADER_SIZE);"
      ],
      [
        1082,
        "        tmp += NAME_HEADER_SIZE;"
      ],
      [
        1083,
        "    /* ... (142 lines total; see L1018-1159) ... */"
      ],
      [
        1159,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_disable_internel_clock": {
    "fn": "drv_disable_internel_clock",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 1163,
    "endLine": 1188,
    "sig": "static vip_int32_t drv_disable_internel_clock(vipdrv_phy_device_t* phy_dev)",
    "params": [],
    "callers": [
      "drv_construct_device (vip_drv_vipcore_device.c:1437)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: drv_construct_device (vip_drv_vipcore_device.c:1437)",
      "triggerSteps": [
        {
          "lbl": "K1: drv_construct_device (vip_drv_vipcore_device.c:1437)",
          "depth": 0,
          "loc": "drv_construct_device (vip_drv_vipcore_device.c:1437)",
          "desc": "Code-Graph 实证内核调用方 drv_construct_device (vip_drv_vipcore_device.c:1437)"
        }
      ],
      "targetLabel": "内部调用 → drv_disable_internel_clock()"
    },
    "lines": [
      [
        1163,
        "static vip_int32_t drv_disable_internel_clock(vipdrv_phy_device_t* phy_dev)"
      ],
      [
        1164,
        "{"
      ],
      [
        1165,
        "    vip_uint32_t value = 0;"
      ],
      [
        1166,
        ""
      ],
      [
        1167,
        "    value = VIP_SETBIT(value, 0, 1);"
      ],
      [
        1168,
        "    value = VIP_SETBIT(value, 1, 1);"
      ],
      [
        1169,
        "    value = VIP_SETBIT(value, 2, 1);"
      ],
      [
        1170,
        "    value = VIP_SETBIT(value, 9, 1);"
      ],
      [
        1171,
        ""
      ],
      [
        1172,
        "    LOOP_PHY_DEV_CORE_START"
      ],
      [
        1173,
        "    if (VIP_NULL == phy_dev->vendor->register_base[core]) {"
      ],
      [
        1174,
        "        PRINTK_E(\"register is NULL\\n\");"
      ],
      [
        1175,
        "        return -1;"
      ],
      [
        1176,
        "    }"
      ],
      [
        1177,
        "    writel(value, (uint8_t*)phy_dev->vendor->register_base[core] + 0x00000);"
      ],
      [
        1178,
        "    LOOP_PHY_DEV_CORE_END"
      ],
      [
        1179,
        ""
      ],
      [
        1180,
        "    value = VIP_SETBIT(value, 9, 0);"
      ],
      [
        1181,
        ""
      ],
      [
        1182,
        "    LOOP_PHY_DEV_CORE_START"
      ],
      [
        1183,
        "    writel(value, (uint8_t*)phy_dev->vendor->register_base[core] + 0x00000);"
      ],
      [
        1184,
        "    LOOP_PHY_DEV_CORE_END"
      ],
      [
        1185,
        "    pr_debug(\"vipcore: internal clock disabled\\n\");"
      ],
      [
        1186,
        ""
      ],
      [
        1187,
        "    return 0;"
      ],
      [
        1188,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_init_logical_device": {
    "fn": "drv_init_logical_device",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 1191,
    "endLine": 1260,
    "sig": "static vip_int32_t drv_init_logical_device(vipdrv_vipcore_device_t* vipcore_dev)",
    "params": [],
    "callers": [
      "drv_construct_device (vip_drv_vipcore_device.c:1443)"
    ],
    "callees": [
      "vipdrv_os_allocate_memory",
      "vipdrv_os_zero_memory",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: drv_construct_device (vip_drv_vipcore_device.c:1443)",
      "triggerSteps": [
        {
          "lbl": "K1: drv_construct_device (vip_drv_vipcore_device.c:1443)",
          "depth": 0,
          "loc": "drv_construct_device (vip_drv_vipcore_device.c:1443)",
          "desc": "Code-Graph 实证内核调用方 drv_construct_device (vip_drv_vipcore_device.c:1443)"
        }
      ],
      "targetLabel": "内部调用 → drv_init_logical_device()"
    },
    "lines": [
      [
        1191,
        "static vip_int32_t drv_init_logical_device(vipdrv_vipcore_device_t* vipcore_dev)"
      ],
      [
        1192,
        "{"
      ],
      [
        1193,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1194,
        "    vip_int32_t ret = 0;"
      ],
      [
        1195,
        "    vip_uint32_t dev_idx = 0, i = 0;"
      ],
      [
        1196,
        "    vip_uint32_t logi_dev_cnt = 0;"
      ],
      [
        1197,
        "    vip_uint32_t logi_dev_idx = 0;"
      ],
      [
        1198,
        "    vip_uint32_t size = 0;"
      ],
      [
        1199,
        ""
      ],
      [
        1200,
        "    for (dev_idx = 0; dev_idx < vipcore_dev->phy_dev_cnt; dev_idx++) {"
      ],
      [
        1201,
        "        vipdrv_phy_device_t* phy_dev = &vipcore_dev->phy_dev[dev_idx];"
      ],
      [
        1202,
        "        vipdrv_vendor_device_t* vendor_dev = phy_dev->vendor;"
      ],
      [
        1203,
        "        for (i = 0; i < vendor_dev->core_count; i++) {"
      ],
      [
        1204,
        "            if (vendor_dev->device_core_number[i] > vipdMP_NUM) {"
      ],
      [
        1205,
        "                PRINTK_E(\"phy_dev=%d logi_dev=%d core count=%d large than %d\\n\", dev_idx, i,"
      ],
      [
        1206,
        "                         vendor_dev->device_core_number[i], vipdMP_NUM);"
      ],
      [
        1207,
        "                goto error;"
      ],
      [
        1208,
        "            }"
      ],
      [
        1209,
        ""
      ],
      [
        1210,
        "            if (vendor_dev->device_core_number[i] > 0) {"
      ],
      [
        1211,
        "                logi_dev_cnt++;"
      ],
      [
        1212,
        "            } else {"
      ],
      [
        1213,
        "                break;"
      ],
      [
        1214,
        "            }"
      ],
      [
        1215,
        "        }"
      ],
      [
        1216,
        "    }"
      ],
      [
        1217,
        "    if (0 == logi_dev_cnt) {"
      ],
      [
        1218,
        "        PRINTK_E(\"logical device cnt is 0\\n\");"
      ],
      [
        1219,
        "        goto error;"
      ],
      [
        1220,
        "    }"
      ],
      [
        1221,
        ""
      ],
      [
        1222,
        "    vipcore_dev->logi_dev_cnt = logi_dev_cnt;"
      ],
      [
        1223,
        "    size = sizeof(vipdrv_logi_device_t) * logi_dev_cnt;"
      ],
      [
        1224,
        "    status = vipdrv_os_allocate_memory(size, (void**)&vipcore_dev->logi_dev);"
      ],
      [
        1225,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        1226,
        "        PRINTK_E(\"alloc memory for logical device\\n\");"
      ],
      [
        1227,
        "        goto error;"
      ],
      [
        1228,
        "    }"
      ],
      [
        1229,
        "    vipdrv_os_zero_memory(vipcore_dev->logi_dev, size);"
      ],
      [
        1230,
        ""
      ],
      [
        1231,
        "    for (dev_idx = 0; dev_idx < vipcore_dev->phy_dev_cnt; dev_idx++) {"
      ],
      [
        1232,
        "        vip_uint32_t core_start_index = 0;"
      ],
      [
        1233,
        "        vipdrv_phy_device_t* phy_dev = &vipcore_dev->phy_dev[dev_idx];"
      ],
      [
        1234,
        "        vipdrv_vendor_device_t* vendor_dev = phy_dev->vendor;"
      ],
      [
        1235,
        "        ;"
      ],
      [
        1236,
        "        for (i = 0; i < vendor_dev->core_count; i++) {"
      ],
      [
        1237,
        "            if (vendor_dev->device_core_number[i] > 0) {"
      ],
      [
        1238,
        "                vipdrv_logi_device_t* logi_device = &vipcore_dev->logi_dev[logi_dev_idx];"
      ],
      [
        1239,
        "                logi_device->index = logi_dev_idx;"
      ],
      [
        1240,
        "                logi_device->core_cnt = vendor_dev->device_core_number[i];"
      ],
      [
        1241,
        "                logi_device->phy_dev = phy_dev;"
      ],
      [
        1242,
        "                logi_device->core_start_index = core_start_index;"
      ],
      [
        1243,
        "                /* default full clock */"
      ],
      [
        1244,
        "                logi_device->core_fscale_percent = 100;"
      ],
      [
        1245,
        "                pr_debug(\"vipcore: logical device index=%d, phy_dev idx=%d, core_start_index=%d, core_cnt=%d, \""
      ],
      [
        1246,
        "                       \"freq_percent=%d\\n\","
      ],
      [
        1247,
        "                       logi_dev_idx, logi_device->phy_dev->index, logi_device->core_start_index,"
      ],
      [
        1248,
        "                       logi_device->core_cnt, logi_device->core_fscale_percent);"
      ],
      [
        1249,
        "                core_start_index += logi_device->core_cnt;"
      ],
      [
        1250,
        "                logi_dev_idx++;"
      ],
      [
        1251,
        "            } else {"
      ],
      [
        1252,
        "                break;"
      ],
      [
        1253,
        "            }"
      ],
      [
        1254,
        "        }"
      ],
      [
        1255,
        "    }"
      ],
      [
        1256,
        "    /* ... (70 lines total; see L1191-1260) ... */"
      ],
      [
        1260,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_uninit_logical_device": {
    "fn": "drv_uninit_logical_device",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 1262,
    "endLine": 1272,
    "sig": "static vip_int32_t drv_uninit_logical_device(vipdrv_vipcore_device_t* vipcore_dev)",
    "params": [],
    "callers": [
      "drv_destroy_device (vip_drv_vipcore_device.c:1509)"
    ],
    "callees": [
      "vipdrv_os_free_memory"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: drv_destroy_device (vip_drv_vipcore_device.c:1509)",
      "triggerSteps": [
        {
          "lbl": "K1: drv_destroy_device (vip_drv_vipcore_device.c:1509)",
          "depth": 0,
          "loc": "drv_destroy_device (vip_drv_vipcore_device.c:1509)",
          "desc": "Code-Graph 实证内核调用方 drv_destroy_device (vip_drv_vipcore_device.c:1509)"
        }
      ],
      "targetLabel": "内部调用 → drv_uninit_logical_device()"
    },
    "lines": [
      [
        1262,
        "static vip_int32_t drv_uninit_logical_device(vipdrv_vipcore_device_t* vipcore_dev)"
      ],
      [
        1263,
        "{"
      ],
      [
        1264,
        "    vip_int32_t ret = 0;"
      ],
      [
        1265,
        ""
      ],
      [
        1266,
        "    if (vipcore_dev->logi_dev != VIP_NULL) {"
      ],
      [
        1267,
        "        vipdrv_os_free_memory(vipcore_dev->logi_dev);"
      ],
      [
        1268,
        "        vipcore_dev->logi_dev = VIP_NULL;"
      ],
      [
        1269,
        "    }"
      ],
      [
        1270,
        ""
      ],
      [
        1271,
        "    return ret;"
      ],
      [
        1272,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_prepare_logical_device_info": {
    "fn": "drv_prepare_logical_device_info",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 1274,
    "endLine": 1329,
    "sig": "static vip_int32_t drv_prepare_logical_device_info(vipdrv_vipcore_device_t* vipcore_dev)",
    "params": [],
    "callers": [
      "drv_construct_device (vip_drv_vipcore_device.c:1449)"
    ],
    "callees": [
      "vipdrv_os_allocate_memory",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: drv_construct_device (vip_drv_vipcore_device.c:1449)",
      "triggerSteps": [
        {
          "lbl": "K1: drv_construct_device (vip_drv_vipcore_device.c:1449)",
          "depth": 0,
          "loc": "drv_construct_device (vip_drv_vipcore_device.c:1449)",
          "desc": "Code-Graph 实证内核调用方 drv_construct_device (vip_drv_vipcore_device.c:1449)"
        }
      ],
      "targetLabel": "内部调用 → drv_prepare_logical_device_info()"
    },
    "lines": [
      [
        1274,
        "static vip_int32_t drv_prepare_logical_device_info(vipdrv_vipcore_device_t* vipcore_dev)"
      ],
      [
        1275,
        "{"
      ],
      [
        1276,
        "    vip_uint32_t iter = 0;"
      ],
      [
        1277,
        "    vip_uint32_t core_idx = 0;"
      ],
      [
        1278,
        "    vip_uint32_t logi_idx = 0;"
      ],
      [
        1279,
        ""
      ],
      [
        1280,
        "    if (0 == vipcore_dev->logi_dev_cnt) {"
      ],
      [
        1281,
        "        PRINTK_E(\"logical dev cnt is 0\\n\");"
      ],
      [
        1282,
        "        return -1;"
      ],
      [
        1283,
        "    }"
      ],
      [
        1284,
        ""
      ],
      [
        1285,
        "    vipdrv_os_allocate_memory(sizeof(vipdrv_device_info_t) * vipcore_dev->logi_dev_cnt,"
      ],
      [
        1286,
        "                              (void**)&vipcore_dev->logi_infos);"
      ],
      [
        1287,
        ""
      ],
      [
        1288,
        "    if (VIP_NULL == vipcore_dev->logi_infos) {"
      ],
      [
        1289,
        "        PRINTK_E(\"alloc device info buffer\\n\");"
      ],
      [
        1290,
        "        return -1;"
      ],
      [
        1291,
        "    }"
      ],
      [
        1292,
        ""
      ],
      [
        1293,
        "    for (logi_idx = 0; logi_idx < vipcore_dev->logi_dev_cnt; logi_idx++) {"
      ],
      [
        1294,
        "        vipdrv_logi_device_t* logi_dev = &vipcore_dev->logi_dev[logi_idx];"
      ],
      [
        1295,
        "        vipdrv_phy_device_t* phy_dev = logi_dev->phy_dev;"
      ],
      [
        1296,
        "        vipdrv_device_info_t* info = &vipcore_dev->logi_infos[logi_idx];"
      ],
      [
        1297,
        ""
      ],
      [
        1298,
        "        info->core_count = logi_dev->core_cnt;"
      ],
      [
        1299,
        "        info->core_fscale_percent = logi_dev->core_fscale_percent;"
      ],
      [
        1300,
        "        info->vip_sram_base = phy_dev->vendor->vip_sram_base;"
      ],
      [
        1301,
        "        info->axi_sram_base = phy_dev->vendor->axi_sram_base;"
      ],
      [
        1302,
        "        for (iter = 0; iter < vipdMP_NUM; iter++) {"
      ],
      [
        1303,
        "            info->axi_sram_size[iter] = phy_dev->vendor->axi_sram_size[iter];"
      ],
      [
        1304,
        "        }"
      ],
      [
        1305,
        "        info->l2_sram_base = phy_dev->vendor->l2_sram_base;"
      ],
      [
        1306,
        "        info->l2_sram_size = phy_dev->vendor->l2_sram_size;"
      ],
      [
        1307,
        "#if vpmdENABLE_SUBSYSTEM"
      ],
      [
        1308,
        "        info->subsys_reg_base = phy_dev->vendor->subsys_reg_base;"
      ],
      [
        1309,
        "#endif"
      ],
      [
        1310,
        ""
      ],
      [
        1311,
        "        for (core_idx = 0; core_idx < logi_dev->core_cnt; core_idx++) {"
      ],
      [
        1312,
        "            vipdrv_phy_core_t* phy_core = &phy_dev->phy_core[logi_dev->core_start_index + core_idx];"
      ],
      [
        1313,
        "            info->core_id[core_idx] = phy_core->id;"
      ],
      [
        1314,
        "            info->vip_reg[core_idx] = phy_core->register_base;"
      ],
      [
        1315,
        "            info->irq_queue[core_idx] = (void*)&phy_core->irq_queue;"
      ],
      [
        1316,
        "            info->irq_count[core_idx] = &phy_core->irq_count;"
      ],
      [
        1317,
        "            info->irq_value[core_idx] = (vip_uint32_t*)&phy_core->irq_value;"
      ],
      [
        1318,
        "            pr_debug(\"vipcore: logical device:%d core_idx:%d core_id:%d reg_base:%p\\n\", logi_idx, core_idx,"
      ],
      [
        1319,
        "                   info->core_id[core_idx], info->vip_reg[core_idx]);"
      ],
      [
        1320,
        ""
      ],
      [
        1321,
        "#if vpmdENABLE_FLEXA_DMA_DUMP"
      ],
      [
        1322,
        "            info->flexa_dma_irq[core_idx] = (void*)&phy_core->flexa_dma_irq;"
      ],
      [
        1323,
        "            info->flexa_dma_irq_queue[core_idx] = (void*)&phy_core->flexa_dma_irq_queue;"
      ],
      [
        1324,
        "#endif"
      ],
      [
        1325,
        "        }"
      ],
      [
        1326,
        "    }"
      ],
      [
        1327,
        ""
      ],
      [
        1328,
        "    return 0;"
      ],
      [
        1329,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_unprepare_logical_device_info": {
    "fn": "drv_unprepare_logical_device_info",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 1331,
    "endLine": 1339,
    "sig": "static vip_int32_t drv_unprepare_logical_device_info(vipdrv_vipcore_device_t* vipcore_dev)",
    "params": [],
    "callers": [
      "drv_destroy_device (vip_drv_vipcore_device.c:1507)"
    ],
    "callees": [
      "vipdrv_os_free_memory"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: drv_destroy_device (vip_drv_vipcore_device.c:1507)",
      "triggerSteps": [
        {
          "lbl": "K1: drv_destroy_device (vip_drv_vipcore_device.c:1507)",
          "depth": 0,
          "loc": "drv_destroy_device (vip_drv_vipcore_device.c:1507)",
          "desc": "Code-Graph 实证内核调用方 drv_destroy_device (vip_drv_vipcore_device.c:1507)"
        }
      ],
      "targetLabel": "内部调用 → drv_unprepare_logical_device_info()"
    },
    "lines": [
      [
        1331,
        "static vip_int32_t drv_unprepare_logical_device_info(vipdrv_vipcore_device_t* vipcore_dev)"
      ],
      [
        1332,
        "{"
      ],
      [
        1333,
        "    if (vipcore_dev->logi_infos != VIP_NULL) {"
      ],
      [
        1334,
        "        vipdrv_os_free_memory(vipcore_dev->logi_infos);"
      ],
      [
        1335,
        "        vipcore_dev->logi_infos = VIP_NULL;"
      ],
      [
        1336,
        "    }"
      ],
      [
        1337,
        ""
      ],
      [
        1338,
        "    return 0;"
      ],
      [
        1339,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_construct_device": {
    "fn": "drv_construct_device",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 1341,
    "endLine": 1490,
    "sig": "vip_int32_t drv_construct_device(vipdrv_vipcore_vendor_t* vipcore_vendor, vipdrv_vipcore_device_t* vipcore_dev)",
    "params": [
      {
        "name": "vipdrv_vipcore_device_t",
        "type": "struct/ctx",
        "val": "LOOP_PHY_DEV_START 进入设备构建 (drvType=0, major=199)",
        "note": "在 platform_probe 阶段由 drv_init() 调用；遍历 phy_dev_cnt 物理设备，此时 probes[199] 与 /dev 均未建。",
        "structId": "vipdrv_vipcore_device_t"
      }
    ],
    "callers": [
      "drv_init (vip_drv_vipcore_driver.c:428)"
    ],
    "callees": [
      "vipdrv_os_allocate_memory",
      "vipdrv_os_zero_memory",
      "vipdrv_register_chrdev",
      "vipdrv_create_class",
      "vipdrv_create_chrdev",
      "vipdrv_create_miscdev",
      "drv_prepare_irq",
      "drv_prepare_register",
      "drv_disable_internel_clock",
      "drv_init_logical_device",
      "drv_prepare_logical_device_info",
      "drv_prepare_video_memory",
      "vipdrv_debug_get_videomemory_total_size",
      "vipdrv_debug_create_fs",
      "drv_show_params",
      "vipdrv_os_free_memory",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_bus_probe",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "总线匹配探测\n(DTS→probe · 无App)",
      "summary": "由内核 platform_driver.probe (DTS \"tps,npu\") 触发，VFS 建静态节点或配置硬件寄存器，无用户态 App。",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init()",
          "depth": 0,
          "loc": "vip_drv_vipcore_driver.c:780,814",
          "desc": "module_init 注册 vipdrv_platform_driver。"
        },
        {
          "lbl": "K2: vipdrv_platform_probe",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:673,692",
          "desc": "DTS compatible=\"tps,npu\" 匹配后纯内核探测路径。"
        }
      ],
      "targetLabel": "内核 probe → drv_construct_device()"
    },
    "lines": [
      [
        1341,
        "vip_int32_t drv_construct_device(vipdrv_vipcore_vendor_t* vipcore_vendor,"
      ],
      [
        1342,
        "                                 vipdrv_vipcore_device_t* vipcore_dev)"
      ],
      [
        1343,
        "{"
      ],
      [
        1344,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1345,
        "    vip_int32_t ret = 0;"
      ],
      [
        1346,
        "    vip_uint32_t size = 0;"
      ],
      [
        1347,
        "    vip_uint32_t i = 0;"
      ],
      [
        1348,
        "    vip_uint32_t core_id = 0;"
      ],
      [
        1349,
        ""
      ],
      [
        1350,
        "    pr_debug(\"vipcore: constructing devices: count=%d\\n\", vipcore_vendor->device_count);"
      ],
      [
        1351,
        ""
      ],
      [
        1352,
        "    vipcore_dev->phy_dev_cnt = vipcore_vendor->device_count;"
      ],
      [
        1353,
        ""
      ],
      [
        1354,
        "    /* 1. init physical device */"
      ],
      [
        1355,
        "    size = sizeof(vipdrv_phy_device_t) * vipcore_dev->phy_dev_cnt;"
      ],
      [
        1356,
        "    status = vipdrv_os_allocate_memory(size, (void**)&vipcore_dev->phy_dev);"
      ],
      [
        1357,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        1358,
        "        PRINTK_E(\"alloc memory for phy_dev\\n\");"
      ],
      [
        1359,
        "        return -1;"
      ],
      [
        1360,
        "    }"
      ],
      [
        1361,
        "    vipdrv_os_zero_memory(vipcore_dev->phy_dev, size);"
      ],
      [
        1362,
        ""
      ],
      [
        1363,
        "    if (0 == drvType) {"
      ],
      [
        1364,
        "        ret = vipdrv_register_chrdev(vipcore_dev);"
      ],
      [
        1365,
        "        if (ret < 0) {"
      ],
      [
        1366,
        "            pr_err(\"vipcore: failed to register character device: %d\\n\", ret);"
      ],
      [
        1367,
        "            goto error;"
      ],
      [
        1368,
        "        }"
      ],
      [
        1369,
        "        ret = vipdrv_create_class(vipcore_dev);"
      ],
      [
        1370,
        "        if (ret < 0) {"
      ],
      [
        1371,
        "            pr_err(\"vipcore: failed to create device class: %d\\n\", ret);"
      ],
      [
        1372,
        "            goto error;"
      ],
      [
        1373,
        "        }"
      ],
      [
        1374,
        "    }"
      ],
      [
        1375,
        ""
      ],
      [
        1376,
        "    LOOP_PHY_DEV_START"
      ],
      [
        1377,
        "    vipdrv_phy_device_t* phy_dev = &vipcore_dev->phy_dev[phy_dev_index];"
      ],
      [
        1378,
        "    vipdrv_vendor_device_t* vendor_dev = &vipcore_vendor->device[phy_dev_index];"
      ],
      [
        1379,
        ""
      ],
      [
        1380,
        "    /* 1.1 init physical device */"
      ],
      [
        1381,
        "    phy_dev->index = phy_dev_index;"
      ],
      [
        1382,
        "    phy_dev->vendor = vendor_dev;"
      ],
      [
        1383,
        "    phy_dev->vipcore_dev = vipcore_dev;"
      ],
      [
        1384,
        "#if defined(USE_LINUX_PLATFORM_DEVICE) || defined(USE_LINUX_PCIE_DEVICE)"
      ],
      [
        1385,
        "    phy_dev->device = &vendor_dev->pdev->dev;"
      ],
      [
        1386,
        "#endif"
      ],
      [
        1387,
        "    /* 1.2 init physical core */"
      ],
      [
        1388,
        "    phy_dev->phy_core_cnt = vendor_dev->core_count;"
      ],
      [
        1389,
        "    pr_debug(\"vipcore: phy_dev%d, core_cnt=%d\\n\", phy_dev->index, phy_dev->phy_core_cnt);"
      ],
      [
        1390,
        "    size = sizeof(vipdrv_phy_core_t) * phy_dev->phy_core_cnt;"
      ],
      [
        1391,
        "    status = vipdrv_os_allocate_memory(size, (void**)&phy_dev->phy_core);"
      ],
      [
        1392,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        1393,
        "        PRINTK_E(\"alloc memory for dev%d phy_core\\n\", phy_dev_index);"
      ],
      [
        1394,
        "        goto error;"
      ],
      [
        1395,
        "    }"
      ],
      [
        1396,
        "    vipdrv_os_zero_memory(phy_dev->phy_core, size);"
      ],
      [
        1397,
        "    for (i = 0; i < phy_dev->phy_core_cnt; i++) {"
      ],
      [
        1398,
        "        vipdrv_phy_core_t* phy_core = &phy_dev->phy_core[i];"
      ],
      [
        1399,
        "        phy_core->index = i;"
      ],
      [
        1400,
        "        phy_core->phy_dev = phy_dev;"
      ],
      [
        1401,
        "        phy_core->id = core_id;"
      ],
      [
        1402,
        "        core_id++;"
      ],
      [
        1403,
        "        if (core_id >= vipdMP_NUM) {"
      ],
      [
        1404,
        "            core_id = 0;"
      ],
      [
        1405,
        "        }"
      ],
      [
        1406,
        "    /* ... (150 lines total; see L1341-1490) ... */"
      ],
      [
        1490,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_destroy_device": {
    "fn": "drv_destroy_device",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 1492,
    "endLine": 1539,
    "sig": "void drv_destroy_device(vipdrv_vipcore_device_t* vipcore_dev)",
    "params": [],
    "callers": [
      "drv_exit (vip_drv_vipcore_driver.c:409)"
    ],
    "callees": [
      "vipdrv_debug_destroy_fs",
      "drv_unprepare_video_memory",
      "drv_unprepare_logical_device_info",
      "drv_uninit_logical_device",
      "drv_unprepare_register",
      "drv_unprepare_irq",
      "vipdrv_os_free_memory",
      "vipdrv_destroy_chrdev",
      "vipdrv_destroy_miscdev",
      "vipdrv_destroy_class",
      "vipdrv_unregister_chrdev"
    ],
    "origin": {
      "kind": "kernel_initcall",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核启动/退出\n(init/exit · 无App)",
      "summary": "由内核 module_init/module_exit (insmod/rmmod) 触发，无用户态 App/.so 调用。",
      "triggerSteps": [
        {
          "lbl": "K1: do_initcalls / rmmod",
          "depth": 0,
          "loc": "init/main.c",
          "desc": "内核模块加载或卸载阶段执行。"
        },
        {
          "lbl": "K2: module_drv_init / exit",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:780,850",
          "desc": "驱动平台设备注册或逆序注销。"
        }
      ],
      "targetLabel": "内核态 drv_destroy_device()"
    },
    "lines": [
      [
        1492,
        "void drv_destroy_device(vipdrv_vipcore_device_t* vipcore_dev)"
      ],
      [
        1493,
        "{"
      ],
      [
        1494,
        "    pr_debug(\"vipcore: destroying devices\\n\");"
      ],
      [
        1495,
        "    if (VIP_NULL == vipcore_dev->phy_dev) {"
      ],
      [
        1496,
        "        return;"
      ],
      [
        1497,
        "    }"
      ],
      [
        1498,
        ""
      ],
      [
        1499,
        "#if vpmdENABLE_DEBUGFS"
      ],
      [
        1500,
        "    vipdrv_debug_destroy_fs(vipcore_dev);"
      ],
      [
        1501,
        "#endif"
      ],
      [
        1502,
        ""
      ],
      [
        1503,
        "#if vpmdENABLE_VIDEO_MEMORY_HEAP"
      ],
      [
        1504,
        "    drv_unprepare_video_memory(vipcore_dev);"
      ],
      [
        1505,
        "#endif"
      ],
      [
        1506,
        ""
      ],
      [
        1507,
        "    drv_unprepare_logical_device_info(vipcore_dev);"
      ],
      [
        1508,
        ""
      ],
      [
        1509,
        "    drv_uninit_logical_device(vipcore_dev);"
      ],
      [
        1510,
        ""
      ],
      [
        1511,
        "    LOOP_PHY_DEV_START"
      ],
      [
        1512,
        "    vipdrv_phy_device_t* phy_dev = &vipcore_dev->phy_dev[phy_dev_index];"
      ],
      [
        1513,
        ""
      ],
      [
        1514,
        "    drv_unprepare_register(phy_dev);"
      ],
      [
        1515,
        "    drv_unprepare_irq(phy_dev);"
      ],
      [
        1516,
        ""
      ],
      [
        1517,
        "    if (phy_dev->phy_core != VIP_NULL) {"
      ],
      [
        1518,
        "        vipdrv_os_free_memory(phy_dev->phy_core);"
      ],
      [
        1519,
        "        phy_dev->phy_core = VIP_NULL;"
      ],
      [
        1520,
        "    }"
      ],
      [
        1521,
        ""
      ],
      [
        1522,
        "    if (0 == drvType) {"
      ],
      [
        1523,
        "        vipdrv_destroy_chrdev(phy_dev);"
      ],
      [
        1524,
        "    } else {"
      ],
      [
        1525,
        "        vipdrv_destroy_miscdev(phy_dev);"
      ],
      [
        1526,
        "    }"
      ],
      [
        1527,
        ""
      ],
      [
        1528,
        "    LOOP_PHY_DEV_END"
      ],
      [
        1529,
        ""
      ],
      [
        1530,
        "    if (0 == drvType) {"
      ],
      [
        1531,
        "        vipdrv_destroy_class(vipcore_dev);"
      ],
      [
        1532,
        "        vipdrv_unregister_chrdev(vipcore_dev);"
      ],
      [
        1533,
        "    }"
      ],
      [
        1534,
        ""
      ],
      [
        1535,
        "    vipdrv_os_free_memory(vipcore_dev->phy_dev);"
      ],
      [
        1536,
        "    vipcore_dev->phy_dev = VIP_NULL;"
      ],
      [
        1537,
        ""
      ],
      [
        1538,
        "    pr_debug(\"vipcore: devices released\\n\");"
      ],
      [
        1539,
        "}"
      ]
    ]
  },
  "vipcore_device_c:vipdrv_get_phy_device": {
    "fn": "vipdrv_get_phy_device",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 1541,
    "endLine": 1553,
    "sig": "vipdrv_phy_device_t* vipdrv_get_phy_device(vip_uint32_t index)",
    "params": [],
    "callers": [
      "flush_cache_continue (vip_drv_mem_allocator_common.c:378)",
      "flush_cache_destroy_continue (vip_drv_mem_allocator_common.c:365)",
      "flush_cache_destroy_pages (vip_drv_mem_allocator_common.c:271)",
      "flush_cache_init_continue (vip_drv_mem_allocator_common.c:329)",
      "flush_cache_init_pages (vip_drv_mem_allocator_common.c:182)",
      "flush_cache_pages (vip_drv_mem_allocator_common.c:293)",
      "multi_vip_show (vip_drv_os_debug.c:2917)",
      "vipdrv_map_user_dma_map (vip_drv_mem_allocator_common.c:807)",
      "vipdrv_mem_alloc_cma (vip_drv_mem_allocator_cma.c:169)",
      "vipdrv_mem_alloc_ion (vip_drv_mem_allocator_ion.c:168)",
      "vipdrv_mem_free_cma (vip_drv_mem_allocator_cma.c:237)",
      "vipdrv_mem_free_ion (vip_drv_mem_allocator_ion.c:254)",
      "vipdrv_multi_vip_set (vip_drv_os_debug.c:1702)",
      "vipdrv_seq_multi_vip_show (vip_drv_os_debug.c:2249)",
      "vipdrv_wrap_dma_buf_mem_alloc (vip_drv_mem_allocator_wrap_dma_buf.c:149)"
    ],
    "callees": [
      "vipdrv_get_vipcore_driver",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: flush_cache_continue (vip_drv_mem_allocator_common.c:378), flush_cache_destroy_continue (vip_drv_mem_allocator_common.c:365), flush_cache_destroy_pages (vip_drv_mem_allocator_common.c:271)",
      "triggerSteps": [
        {
          "lbl": "K1: flush_cache_continue (vip_drv_mem_allocator_common.c:378)",
          "depth": 0,
          "loc": "flush_cache_continue (vip_drv_mem_allocator_common.c:378)",
          "desc": "Code-Graph 实证内核调用方 flush_cache_continue (vip_drv_mem_allocator_common.c:378)"
        },
        {
          "lbl": "K2: flush_cache_destroy_continue (vip_drv_mem_allocator_common.c:365)",
          "depth": 1,
          "loc": "flush_cache_destroy_continue (vip_drv_mem_allocator_common.c:365)",
          "desc": "Code-Graph 实证内核调用方 flush_cache_destroy_continue (vip_drv_mem_allocator_common.c:365)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_get_phy_device()"
    },
    "lines": [
      [
        1541,
        "vipdrv_phy_device_t* vipdrv_get_phy_device(vip_uint32_t index)"
      ],
      [
        1542,
        "{"
      ],
      [
        1543,
        "    vipdrv_vipcore_driver_t* kdriver = vipdrv_get_vipcore_driver();"
      ],
      [
        1544,
        "    vipdrv_phy_device_t* phy_dev = VIP_NULL;"
      ],
      [
        1545,
        ""
      ],
      [
        1546,
        "    if (index >= kdriver->vipcore_dev.phy_dev_cnt) {"
      ],
      [
        1547,
        "        PRINTK_E(\"get phy device index=%d max dev_cnt=%d\\n\", index, kdriver->vipcore_dev.phy_dev_cnt);"
      ],
      [
        1548,
        "        index = 0;"
      ],
      [
        1549,
        "    }"
      ],
      [
        1550,
        "    phy_dev = &kdriver->vipcore_dev.phy_dev[index];"
      ],
      [
        1551,
        ""
      ],
      [
        1552,
        "    return phy_dev;"
      ],
      [
        1553,
        "}"
      ]
    ]
  },
  "vipcore_device_c:vipdrv_get_logi_device": {
    "fn": "vipdrv_get_logi_device",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 1555,
    "endLine": 1568,
    "sig": "vipdrv_logi_device_t* vipdrv_get_logi_device(vip_uint32_t index)",
    "params": [],
    "callers": [
      "vipdrv_vipfreq_set (vip_drv_os_debug.c:480)"
    ],
    "callees": [
      "vipdrv_get_vipcore_driver",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_vipfreq_set (vip_drv_os_debug.c:480)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_vipfreq_set (vip_drv_os_debug.c:480)",
          "depth": 0,
          "loc": "vipdrv_vipfreq_set (vip_drv_os_debug.c:480)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_vipfreq_set (vip_drv_os_debug.c:480)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_get_logi_device()"
    },
    "lines": [
      [
        1555,
        "vipdrv_logi_device_t* vipdrv_get_logi_device(vip_uint32_t index)"
      ],
      [
        1556,
        "{"
      ],
      [
        1557,
        "    vipdrv_vipcore_driver_t* kdriver = vipdrv_get_vipcore_driver();"
      ],
      [
        1558,
        "    vipdrv_logi_device_t* logi_dev = VIP_NULL;"
      ],
      [
        1559,
        ""
      ],
      [
        1560,
        "    if (index >= kdriver->vipcore_dev.logi_dev_cnt) {"
      ],
      [
        1561,
        "        PRINTK_E(\"get logi device index=%d max dev_cnt=%d, update index to 0\\n\", index,"
      ],
      [
        1562,
        "                 kdriver->vipcore_dev.logi_dev_cnt);"
      ],
      [
        1563,
        "        index = 0;"
      ],
      [
        1564,
        "    }"
      ],
      [
        1565,
        "    logi_dev = &kdriver->vipcore_dev.logi_dev[index];"
      ],
      [
        1566,
        ""
      ],
      [
        1567,
        "    return logi_dev;"
      ],
      [
        1568,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_platform_device_register": {
    "fn": "drv_platform_device_register",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 1571,
    "endLine": 1598,
    "sig": "vip_int32_t drv_platform_device_register(struct platform_driver* platform_drv)",
    "params": [],
    "callers": [
      "module_drv_init (vip_drv_vipcore_driver.c:809)"
    ],
    "callees": [
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: module_drv_init (vip_drv_vipcore_driver.c:809)",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init (vip_drv_vipcore_driver.c:809)",
          "depth": 0,
          "loc": "module_drv_init (vip_drv_vipcore_driver.c:809)",
          "desc": "Code-Graph 实证内核调用方 module_drv_init (vip_drv_vipcore_driver.c:809)"
        }
      ],
      "targetLabel": "内部调用 → drv_platform_device_register()"
    },
    "lines": [
      [
        1571,
        "vip_int32_t drv_platform_device_register(struct platform_driver* platform_drv)"
      ],
      [
        1572,
        "{"
      ],
      [
        1573,
        "    vip_int32_t ret = 0;"
      ],
      [
        1574,
        ""
      ],
      [
        1575,
        "    if (VIP_NULL == platform_drv) {"
      ],
      [
        1576,
        "        return -1;"
      ],
      [
        1577,
        "    }"
      ],
      [
        1578,
        ""
      ],
      [
        1579,
        "    default_dev = platform_device_alloc(platform_drv->driver.name, -1);"
      ],
      [
        1580,
        ""
      ],
      [
        1581,
        "    if (VIP_NULL == default_dev) {"
      ],
      [
        1582,
        "        PRINTK_E(\"vipcore: platform_device_alloc failed.\\n\");"
      ],
      [
        1583,
        "        return -ENOMEM;"
      ],
      [
        1584,
        "    }"
      ],
      [
        1585,
        ""
      ],
      [
        1586,
        "    /* Add device */"
      ],
      [
        1587,
        "    ret = platform_device_add(default_dev);"
      ],
      [
        1588,
        "    if (ret) {"
      ],
      [
        1589,
        "        PRINTK_E(\"vipcore: platform_device_add failed.\\n\");"
      ],
      [
        1590,
        "        goto put_dev;"
      ],
      [
        1591,
        "    }"
      ],
      [
        1592,
        ""
      ],
      [
        1593,
        "    return 0;"
      ],
      [
        1594,
        ""
      ],
      [
        1595,
        "put_dev:"
      ],
      [
        1596,
        "    platform_device_put(default_dev);"
      ],
      [
        1597,
        "    return -1;"
      ],
      [
        1598,
        "}"
      ]
    ]
  },
  "vipcore_device_c:drv_platform_device_unregister": {
    "fn": "drv_platform_device_unregister",
    "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "line": 1600,
    "endLine": 1610,
    "sig": "vip_int32_t drv_platform_device_unregister(void)",
    "params": [],
    "callers": [
      "module_drv_exit (vip_drv_vipcore_driver.c:835)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: module_drv_exit (vip_drv_vipcore_driver.c:835)",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_exit (vip_drv_vipcore_driver.c:835)",
          "depth": 0,
          "loc": "module_drv_exit (vip_drv_vipcore_driver.c:835)",
          "desc": "Code-Graph 实证内核调用方 module_drv_exit (vip_drv_vipcore_driver.c:835)"
        }
      ],
      "targetLabel": "内部调用 → drv_platform_device_unregister()"
    },
    "lines": [
      [
        1600,
        "vip_int32_t drv_platform_device_unregister(void)"
      ],
      [
        1601,
        "{"
      ],
      [
        1602,
        "    vip_int32_t ret = 0;"
      ],
      [
        1603,
        ""
      ],
      [
        1604,
        "    if (default_dev != VIP_NULL) {"
      ],
      [
        1605,
        "        platform_device_unregister(default_dev);"
      ],
      [
        1606,
        "        default_dev = VIP_NULL;"
      ],
      [
        1607,
        "    }"
      ],
      [
        1608,
        ""
      ],
      [
        1609,
        "    return ret;"
      ],
      [
        1610,
        "}"
      ]
    ]
  },
  "tps_platform_c:getDualBusConfig": {
    "fn": "getDualBusConfig",
    "file": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c",
    "line": 100,
    "endLine": 145,
    "sig": "static int getDualBusConfig(struct device *dev)",
    "params": [],
    "callers": [
      "setDualBusConfig (vip_drv_device_platform.c:152)"
    ],
    "callees": [
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_bus_probe",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "总线匹配探测\n(DTS→probe · 无App)",
      "summary": "由内核 platform_driver.probe (DTS \"tps,npu\") 触发，VFS 建静态节点或配置硬件寄存器，无用户态 App。",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init()",
          "depth": 0,
          "loc": "vip_drv_vipcore_driver.c:780,814",
          "desc": "module_init 注册 vipdrv_platform_driver。"
        },
        {
          "lbl": "K2: vipdrv_platform_probe",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:673,692",
          "desc": "DTS compatible=\"tps,npu\" 匹配后纯内核探测路径。"
        }
      ],
      "targetLabel": "内核 probe → getDualBusConfig()"
    },
    "lines": [
      [
        100,
        "static int getDualBusConfig(struct device *dev)"
      ],
      [
        101,
        "{"
      ],
      [
        102,
        "    struct device_node *np = dev->of_node;"
      ],
      [
        103,
        "    int ret = 0;"
      ],
      [
        104,
        "    vip_uint32_t reg_phy_base_u32;"
      ],
      [
        105,
        "    "
      ],
      [
        106,
        "    ret = of_property_read_u32(np, \"npu-dual-bus\", &tps_platform.dual_bus_config.enable_dual_bus);"
      ],
      [
        107,
        "    if (ret < 0) {"
      ],
      [
        108,
        "        PRINTK_E(\"failed to read enable-dual-bus property\\n\");"
      ],
      [
        109,
        "        return ret;"
      ],
      [
        110,
        "    }"
      ],
      [
        111,
        "    "
      ],
      [
        112,
        "    if (tps_platform.dual_bus_config.enable_dual_bus) {"
      ],
      [
        113,
        "        //get dual-bus register size && register base address"
      ],
      [
        114,
        "        ret = of_property_read_u32_index(np, \"npu-dual-bus-reg\", 0, &reg_phy_base_u32);"
      ],
      [
        115,
        "        if (ret < 0) {"
      ],
      [
        116,
        "            PRINTK_E(\"failed to read dual-bus-reg physical base property\\n\");"
      ],
      [
        117,
        "            return ret;"
      ],
      [
        118,
        "        } else {"
      ],
      [
        119,
        "            tps_platform.dual_bus_config.reg_phy_base = (vip_physical_t)reg_phy_base_u32;"
      ],
      [
        120,
        "            PRINTK_D(\"dual-bus-reg-phy-base: 0x%llx\\n\", tps_platform.dual_bus_config.reg_phy_base);"
      ],
      [
        121,
        "        }"
      ],
      [
        122,
        "        "
      ],
      [
        123,
        "        ret = of_property_read_u32_index(np, \"npu-dual-bus-reg\", 1, &tps_platform.dual_bus_config.reg_size);"
      ],
      [
        124,
        "        if (ret < 0) {"
      ],
      [
        125,
        "            PRINTK_E(\"failed to read dual-bus-reg-size property\\n\");"
      ],
      [
        126,
        "            return ret;"
      ],
      [
        127,
        "        } else {"
      ],
      [
        128,
        "            PRINTK_D(\"dual-bus-reg-size: 0x%x\\n\", tps_platform.dual_bus_config.reg_size);"
      ],
      [
        129,
        "        }"
      ],
      [
        130,
        "        // get dual-bus rw ratio"
      ],
      [
        131,
        "        ret = of_property_read_u32_array(np, \"npu-dual-bus-ratio\", tps_platform.dual_bus_config.rw_ratio, 4);"
      ],
      [
        132,
        "        if (ret < 0) {"
      ],
      [
        133,
        "            tps_platform.dual_bus_config.rw_ratio[0] = 0x47;"
      ],
      [
        134,
        "            tps_platform.dual_bus_config.rw_ratio[1] = 0x24;"
      ],
      [
        135,
        "            tps_platform.dual_bus_config.rw_ratio[2] = 0x47;"
      ],
      [
        136,
        "            tps_platform.dual_bus_config.rw_ratio[3] = 0x24;"
      ],
      [
        137,
        "        } else {"
      ],
      [
        138,
        "            PRINTK_D(\"dual-bus-rw-ratio: 0x%x 0x%x 0x%x 0x%x\\n\","
      ],
      [
        139,
        "                tps_platform.dual_bus_config.rw_ratio[0], tps_platform.dual_bus_config.rw_ratio[1],"
      ],
      [
        140,
        "                tps_platform.dual_bus_config.rw_ratio[2], tps_platform.dual_bus_config.rw_ratio[3]);"
      ],
      [
        141,
        "        }"
      ],
      [
        142,
        ""
      ],
      [
        143,
        "    }"
      ],
      [
        144,
        "    return 0;"
      ],
      [
        145,
        "}"
      ]
    ]
  },
  "tps_platform_c:setDualBusConfig": {
    "fn": "setDualBusConfig",
    "file": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c",
    "line": 147,
    "endLine": 181,
    "sig": "static int setDualBusConfig(vipdrv_vendor_device_t *device)",
    "params": [
      {
        "name": "vipdrv_vendor_device_t",
        "type": "struct/ctx",
        "val": "L392 → setDualBusConfig() 写 0x47/0x24 + pm_runtime 200ms",
        "note": "向子系统总线寄存器写入 AXI/AHB Dual-Bus 0x47/0x24 并启用 200ms autosuspend。",
        "structId": "vipdrv_vendor_device_t"
      }
    ],
    "callers": [
      "vendor_adjust_param (vip_drv_device_platform.c:392)"
    ],
    "callees": [
      "getDualBusConfig",
      "vipdrv_AHB_register_map",
      "vipdrv_AHB_register_unmap",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_bus_probe",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "总线匹配探测\n(DTS→probe · 无App)",
      "summary": "由内核 platform_driver.probe (DTS \"tps,npu\") 触发，VFS 建静态节点或配置硬件寄存器，无用户态 App。",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init()",
          "depth": 0,
          "loc": "vip_drv_vipcore_driver.c:780,814",
          "desc": "module_init 注册 vipdrv_platform_driver。"
        },
        {
          "lbl": "K2: vipdrv_platform_probe",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:673,692",
          "desc": "DTS compatible=\"tps,npu\" 匹配后纯内核探测路径。"
        }
      ],
      "targetLabel": "内核 probe → setDualBusConfig()"
    },
    "lines": [
      [
        147,
        "static int setDualBusConfig(vipdrv_vendor_device_t *device)"
      ],
      [
        148,
        "{"
      ],
      [
        149,
        "    int ret = 0;"
      ],
      [
        150,
        "    struct platform_device *pdev = device->pdev;"
      ],
      [
        151,
        "    "
      ],
      [
        152,
        "    ret = getDualBusConfig(&pdev->dev);"
      ],
      [
        153,
        "    if (ret < 0) {"
      ],
      [
        154,
        "        PRINTK_E(\"failed to get dual-bus config\\n\");"
      ],
      [
        155,
        "        return ret;"
      ],
      [
        156,
        "    }"
      ],
      [
        157,
        "    if (!tps_platform.dual_bus_config.enable_dual_bus) {"
      ],
      [
        158,
        "        PRINTK_D(\"dual-bus is not enabled\\n\");"
      ],
      [
        159,
        "        return 0;"
      ],
      [
        160,
        "    }"
      ],
      [
        161,
        "    //map dual-bus register"
      ],
      [
        162,
        "    ret = vipdrv_AHB_register_map(device, tps_platform.dual_bus_config.reg_phy_base,"
      ],
      [
        163,
        "                                  tps_platform.dual_bus_config.reg_size,"
      ],
      [
        164,
        "                                  (void**)&tps_platform.dual_bus_config.reg_base);"
      ],
      [
        165,
        "    if (ret < 0) {"
      ],
      [
        166,
        "        PRINTK_E(\"failed to map dual-bus register\\n\");"
      ],
      [
        167,
        "        return ret;"
      ],
      [
        168,
        "    }"
      ],
      [
        169,
        "    writel(tps_platform.dual_bus_config.rw_ratio[0], (vip_uint8_t *)tps_platform.dual_bus_config.reg_base + 0x34);"
      ],
      [
        170,
        "    writel(tps_platform.dual_bus_config.rw_ratio[1], (vip_uint8_t *)tps_platform.dual_bus_config.reg_base + 0x3c);"
      ],
      [
        171,
        "    writel(tps_platform.dual_bus_config.rw_ratio[2], (vip_uint8_t *)tps_platform.dual_bus_config.reg_base + 0x30);"
      ],
      [
        172,
        "    writel(tps_platform.dual_bus_config.rw_ratio[3], (vip_uint8_t *)tps_platform.dual_bus_config.reg_base + 0x38);"
      ],
      [
        173,
        "    writel(0x1111, (vip_uint8_t *)tps_platform.dual_bus_config.reg_base + 0x40);  "
      ],
      [
        174,
        ""
      ],
      [
        175,
        "    PRINTK_D(\"register 0x40 value: 0x%lx\\n\", readl((vip_uint8_t *)tps_platform.dual_bus_config.reg_base + 0x40));"
      ],
      [
        176,
        "    PRINTK_D(\"register 0x34 value: 0x%lx\\n\", readl((vip_uint8_t *)tps_platform.dual_bus_config.reg_base + 0x34));"
      ],
      [
        177,
        "    PRINTK_D(\"register 0x30 value: 0x%lx\\n\", readl((vip_uint8_t *)tps_platform.dual_bus_config.reg_base + 0x30));"
      ],
      [
        178,
        "    PRINTK_D(\"register 0x38 value: 0x%lx\\n\", readl((vip_uint8_t *)tps_platform.dual_bus_config.reg_base + 0x38));"
      ],
      [
        179,
        "    vipdrv_AHB_register_unmap(device, tps_platform.dual_bus_config.reg_phy_base, tps_platform.dual_bus_config.reg_size, (void*)tps_platform.dual_bus_config.reg_base);"
      ],
      [
        180,
        "    return 0;"
      ],
      [
        181,
        "}"
      ]
    ]
  },
  "tps_platform_c:getRegulatorVoltage": {
    "fn": "getRegulatorVoltage",
    "file": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c",
    "line": 183,
    "endLine": 202,
    "sig": "static int getRegulatorVoltage(struct device *dev, uint32_t* volt_array, int core_count)",
    "params": [],
    "callers": [
      "vendor_adjust_param (vip_drv_device_platform.c:380)"
    ],
    "callees": [
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_bus_probe",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "总线匹配探测\n(DTS→probe · 无App)",
      "summary": "由内核 platform_driver.probe (DTS \"tps,npu\") 触发，VFS 建静态节点或配置硬件寄存器，无用户态 App。",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init()",
          "depth": 0,
          "loc": "vip_drv_vipcore_driver.c:780,814",
          "desc": "module_init 注册 vipdrv_platform_driver。"
        },
        {
          "lbl": "K2: vipdrv_platform_probe",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:673,692",
          "desc": "DTS compatible=\"tps,npu\" 匹配后纯内核探测路径。"
        }
      ],
      "targetLabel": "内核 probe → getRegulatorVoltage()"
    },
    "lines": [
      [
        183,
        "static int getRegulatorVoltage(struct device *dev, uint32_t* volt_array, int core_count)"
      ],
      [
        184,
        "{"
      ],
      [
        185,
        "  "
      ],
      [
        186,
        "    struct device_node *np = dev->of_node;"
      ],
      [
        187,
        "    int n, ret;"
      ],
      [
        188,
        ""
      ],
      [
        189,
        "    n = of_property_count_elems_of_size(np, \"npu-init-microvolt\", sizeof(u32));"
      ],
      [
        190,
        "    if (n == 0 || n != core_count) {"
      ],
      [
        191,
        "        PRINTK_E(\"npu-init-microvolt property not found or count mismatch\\n\");"
      ],
      [
        192,
        "        return -EINVAL;"
      ],
      [
        193,
        "    } "
      ],
      [
        194,
        ""
      ],
      [
        195,
        "    ret = of_property_read_u32_array(np, \"npu-init-microvolt\", volt_array, n);"
      ],
      [
        196,
        "    if (ret < 0) {"
      ],
      [
        197,
        "        PRINTK_E(\"failed to read npu-init-microvolt property\\n\");"
      ],
      [
        198,
        "    }"
      ],
      [
        199,
        "    PRINTK_D(\"npu-init-microvolt property read success, count=%d\\n\", n);"
      ],
      [
        200,
        "    PRINTK_D(\"volt_array: %d, %d\\n\", volt_array[0], volt_array[1]);"
      ],
      [
        201,
        "    return 0;"
      ],
      [
        202,
        "}"
      ]
    ]
  },
  "tps_platform_c:setRegulatorVoltage": {
    "fn": "setRegulatorVoltage",
    "file": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c",
    "line": 204,
    "endLine": 228,
    "sig": "static int setRegulatorVoltage(struct device *dev, vip_uint32_t core_count)",
    "params": [],
    "callers": [
      "vendor_adjust_param (vip_drv_device_platform.c:386)"
    ],
    "callees": [
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_bus_probe",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "总线匹配探测\n(DTS→probe · 无App)",
      "summary": "由内核 platform_driver.probe (DTS \"tps,npu\") 触发，VFS 建静态节点或配置硬件寄存器，无用户态 App。",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init()",
          "depth": 0,
          "loc": "vip_drv_vipcore_driver.c:780,814",
          "desc": "module_init 注册 vipdrv_platform_driver。"
        },
        {
          "lbl": "K2: vipdrv_platform_probe",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:673,692",
          "desc": "DTS compatible=\"tps,npu\" 匹配后纯内核探测路径。"
        }
      ],
      "targetLabel": "内核 probe → setRegulatorVoltage()"
    },
    "lines": [
      [
        204,
        "static int setRegulatorVoltage(struct device *dev, vip_uint32_t core_count)"
      ],
      [
        205,
        "{"
      ],
      [
        206,
        "    struct regulator *regulator ;"
      ],
      [
        207,
        "    int ret = 0;"
      ],
      [
        208,
        "    for (int i = 0; i < core_count; i++) {"
      ],
      [
        209,
        ""
      ],
      [
        210,
        "        regulator = tps_platform.regulator[i];"
      ],
      [
        211,
        "        if (!regulator) {"
      ],
      [
        212,
        "            PRINTK_E(\"regulator for core %u is NULL, skip voltage setting\\n\", i);"
      ],
      [
        213,
        "            return -EINVAL;  "
      ],
      [
        214,
        "        }"
      ],
      [
        215,
        "        ret = regulator_set_voltage(regulator, tps_platform.regulator_voltage[i], "
      ],
      [
        216,
        "                                   tps_platform.regulator_voltage[i]);"
      ],
      [
        217,
        "        if (ret < 0) {"
      ],
      [
        218,
        "            PRINTK_E(\"failed to set voltage to %uuV for core %u: %d\\n\", "
      ],
      [
        219,
        "                     tps_platform.regulator_voltage[i], i, ret);"
      ],
      [
        220,
        "            return ret;"
      ],
      [
        221,
        "        }"
      ],
      [
        222,
        "    "
      ],
      [
        223,
        "        PRINTK_D(\"voltage set to %uuV for core %u\\n\", "
      ],
      [
        224,
        "                tps_platform.regulator_voltage[i], i);"
      ],
      [
        225,
        "    }"
      ],
      [
        226,
        "    "
      ],
      [
        227,
        "    return 0;"
      ],
      [
        228,
        "}"
      ]
    ]
  },
  "tps_platform_c:enableClock": {
    "fn": "enableClock",
    "file": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c",
    "line": 232,
    "endLine": 249,
    "sig": "static int enableClock(struct device *dev, const char *id, vip_uint64_t *clock_freq)",
    "params": [],
    "callers": [
      "set_vip_power_clk (vip_drv_device_platform.c:136)",
      "set_vip_power_clk (vip_drv_device_platform_taurus.c:161)",
      "vendor_power_on (vip_drv_device_platform.c:473)",
      "vendor_power_on (vip_drv_device_platform_tps.c:267)"
    ],
    "callees": [
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: set_vip_power_clk (vip_drv_device_platform.c:136), set_vip_power_clk (vip_drv_device_platform_taurus.c:161), vendor_power_on (vip_drv_device_platform.c:473)",
      "triggerSteps": [
        {
          "lbl": "K1: set_vip_power_clk (vip_drv_device_platform.c:136)",
          "depth": 0,
          "loc": "set_vip_power_clk (vip_drv_device_platform.c:136)",
          "desc": "Code-Graph 实证内核调用方 set_vip_power_clk (vip_drv_device_platform.c:136)"
        },
        {
          "lbl": "K2: set_vip_power_clk (vip_drv_device_platform_taurus.c:161)",
          "depth": 1,
          "loc": "set_vip_power_clk (vip_drv_device_platform_taurus.c:161)",
          "desc": "Code-Graph 实证内核调用方 set_vip_power_clk (vip_drv_device_platform_taurus.c:161)"
        }
      ],
      "targetLabel": "内部调用 → enableClock()"
    },
    "lines": [
      [
        232,
        "static int enableClock(struct device *dev, const char *id, vip_uint64_t *clock_freq)"
      ],
      [
        233,
        "{"
      ],
      [
        234,
        "    int ret = -1;"
      ],
      [
        235,
        "    struct clk *clk_npu = devm_clk_get(dev, id);"
      ],
      [
        236,
        "    if (IS_ERR(clk_npu)) {"
      ],
      [
        237,
        "        dev_err(dev, \"failed to get clock %s: %ld\\n\", id, PTR_ERR(clk_npu));"
      ],
      [
        238,
        "        return -1;"
      ],
      [
        239,
        "    }"
      ],
      [
        240,
        ""
      ],
      [
        241,
        "    ret = clk_prepare_enable(clk_npu);"
      ],
      [
        242,
        "    if (ret < 0) {"
      ],
      [
        243,
        "        dev_err(dev, \"failed to enable clock %s: %d\\n\", id, ret);"
      ],
      [
        244,
        "        return ret;"
      ],
      [
        245,
        "    }"
      ],
      [
        246,
        "    *clock_freq = clk_get_rate(clk_npu);"
      ],
      [
        247,
        "    PRINTK_D(\"get %s clk rate = %llu\\n\", id, *clock_freq);"
      ],
      [
        248,
        "    return 0;"
      ],
      [
        249,
        "}"
      ]
    ]
  },
  "tps_platform_c:disableClock": {
    "fn": "disableClock",
    "file": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c",
    "line": 251,
    "endLine": 261,
    "sig": "static int disableClock(struct device *dev, const char *id, vip_uint64_t *clock_freq)",
    "params": [],
    "callers": [
      "vendor_power_off (vip_drv_device_platform.c:299)",
      "vendor_power_off (vip_drv_device_platform.c:505)",
      "vendor_power_off (vip_drv_device_platform_tps.c:292)",
      "vipdrv_platform_power_off (vip_drv_device_platform_taurus.c:336)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vendor_power_off (vip_drv_device_platform.c:299), vendor_power_off (vip_drv_device_platform.c:505), vendor_power_off (vip_drv_device_platform_tps.c:292)",
      "triggerSteps": [
        {
          "lbl": "K1: vendor_power_off (vip_drv_device_platform.c:299)",
          "depth": 0,
          "loc": "vendor_power_off (vip_drv_device_platform.c:299)",
          "desc": "Code-Graph 实证内核调用方 vendor_power_off (vip_drv_device_platform.c:299)"
        },
        {
          "lbl": "K2: vendor_power_off (vip_drv_device_platform.c:505)",
          "depth": 1,
          "loc": "vendor_power_off (vip_drv_device_platform.c:505)",
          "desc": "Code-Graph 实证内核调用方 vendor_power_off (vip_drv_device_platform.c:505)"
        }
      ],
      "targetLabel": "内部调用 → disableClock()"
    },
    "lines": [
      [
        251,
        "static int disableClock(struct device *dev, const char *id, vip_uint64_t *clock_freq)"
      ],
      [
        252,
        "{"
      ],
      [
        253,
        "    struct clk *clk_npu = devm_clk_get(dev, id);"
      ],
      [
        254,
        "    if (IS_ERR(clk_npu)) {"
      ],
      [
        255,
        "        dev_err(dev, \"failed to get clock %s: %ld\\n\", id, PTR_ERR(clk_npu));"
      ],
      [
        256,
        "        return -1;"
      ],
      [
        257,
        "    }"
      ],
      [
        258,
        "    clk_disable_unprepare(clk_npu);"
      ],
      [
        259,
        "    *clock_freq = 0;"
      ],
      [
        260,
        "    return 0;"
      ],
      [
        261,
        "}"
      ]
    ]
  },
  "tps_platform_c:vendor_adjust_param": {
    "fn": "vendor_adjust_param",
    "file": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c",
    "line": 278,
    "endLine": 404,
    "sig": "static vip_int32_t vendor_adjust_param(vipdrv_vendor_device_t *device)",
    "params": [
      {
        "name": "vipdrv_vendor_device_t",
        "type": "struct/ctx",
        "val": "L293-391 读取 DTS of_node: memory-region(heap-exclusive) / IRQ / AHB",
        "note": "解析 memory-region -> heap-exclusive (0x0000_0001_8000_0000)，循环子节点读 IRQ 与 AHB 基址 ioremap，设 cluster0/1 电压。",
        "structId": "vipdrv_vendor_device_t"
      }
    ],
    "callers": [],
    "callees": [
      "vipdrv_AHB_register_map",
      "getRegulatorVoltage",
      "setRegulatorVoltage",
      "setDualBusConfig",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_bus_probe",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "总线匹配探测\n(DTS→probe · 无App)",
      "summary": "由内核 platform_driver.probe (DTS \"tps,npu\") 触发，VFS 建静态节点或配置硬件寄存器，无用户态 App。",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init()",
          "depth": 0,
          "loc": "vip_drv_vipcore_driver.c:780,814",
          "desc": "module_init 注册 vipdrv_platform_driver。"
        },
        {
          "lbl": "K2: vipdrv_platform_probe",
          "depth": 1,
          "loc": "vip_drv_vipcore_driver.c:673,692",
          "desc": "DTS compatible=\"tps,npu\" 匹配后纯内核探测路径。"
        }
      ],
      "targetLabel": "内核 probe → vendor_adjust_param()"
    },
    "lines": [
      [
        278,
        "static vip_int32_t vendor_adjust_param("
      ],
      [
        279,
        "    vipdrv_vendor_device_t *device"
      ],
      [
        280,
        "    )"
      ],
      [
        281,
        "{"
      ],
      [
        282,
        "    struct platform_device *pdev = device->pdev;"
      ],
      [
        283,
        "    int core_count = 0;"
      ],
      [
        284,
        "    int ret = 0;"
      ],
      [
        285,
        "    struct resource res;"
      ],
      [
        286,
        "    struct device_node *npu_node, *child_node;"
      ],
      [
        287,
        "    static  const char* supply_name[] = { \"cluster0\", \"cluster1\" };"
      ],
      [
        288,
        "    if (VIP_NULL == pdev) {"
      ],
      [
        289,
        "        PRINTK(\"platform device is NULL \\n\");"
      ],
      [
        290,
        "        return -1;"
      ],
      [
        291,
        "    }"
      ],
      [
        292,
        ""
      ],
      [
        293,
        "    npu_node = pdev->dev.of_node;"
      ],
      [
        294,
        "    if (!npu_node) {"
      ],
      [
        295,
        "        pr_err(\"NPU node not found\\n\");"
      ],
      [
        296,
        "        return -ENODEV;"
      ],
      [
        297,
        "    }"
      ],
      [
        298,
        ""
      ],
      [
        299,
        "    struct device_node *rmem_node = of_parse_phandle(npu_node, \"memory-region\", 0);"
      ],
      [
        300,
        "    if (!rmem_node) {"
      ],
      [
        301,
        "        PRINTK_E(\"Failed to get memory-region node\\n\");"
      ],
      [
        302,
        "        return -EINVAL;"
      ],
      [
        303,
        "    }"
      ],
      [
        304,
        ""
      ],
      [
        305,
        "    // 获取预留内存的物理地址范围"
      ],
      [
        306,
        "    if (of_address_to_resource(rmem_node, 0, &res)) {"
      ],
      [
        307,
        "        PRINTK_E(\"Failed to get reserved memory resource\\n\");"
      ],
      [
        308,
        "        of_node_put(rmem_node);"
      ],
      [
        309,
        "        return -EINVAL;"
      ],
      [
        310,
        "    }"
      ],
      [
        311,
        ""
      ],
      [
        312,
        "    PRINTK_D(\"Reserved memory: base=0x%llx, size=0x%llx\\n\","
      ],
      [
        313,
        "             res.start, resource_size(&res));"
      ],
      [
        314,
        ""
      ],
      [
        315,
        "    #if vpmdENABLE_VIDEO_MEMORY_HEAP"
      ],
      [
        316,
        "    if (0 == device->heap_physical[0]) {"
      ],
      [
        317,
        "        device->heap_physical[0] = res.start; "
      ],
      [
        318,
        "    }"
      ],
      [
        319,
        ""
      ],
      [
        320,
        "    if (0 == device->heap_memsize[0]) {"
      ],
      [
        321,
        "        device->heap_memsize[0] = resource_size(&res);"
      ],
      [
        322,
        "        //  device->heap_memsize[0] =  0x80000000;"
      ],
      [
        323,
        "    }"
      ],
      [
        324,
        "   "
      ],
      [
        325,
        ""
      ],
      [
        326,
        "    device->heap_name[0] = ALLOCATOR_NAME_HEAP_EXCLUSIVE;"
      ],
      [
        327,
        "    PRINTK(\"vipcore, video memory heap cpu physical=0x%llx, size=0x%llx name=%s\\n\","
      ],
      [
        328,
        "            device->heap_physical[0], device->heap_memsize[0], device->heap_name[0]);"
      ],
      [
        329,
        "#endif"
      ],
      [
        330,
        "    for_each_child_of_node(npu_node, child_node)"
      ],
      [
        331,
        "    {"
      ],
      [
        332,
        "    "
      ],
      [
        333,
        "        device->irq_line[core_count] = of_irq_get(child_node, 0); "
      ],
      [
        334,
        "        if (device->irq_line[core_count] < 0) {"
      ],
      [
        335,
        "            PRINTK_E(\"get vipcore irq resource error\\n\");"
      ],
      [
        336,
        "            return -EINVAL;"
      ],
      [
        337,
        "        }"
      ],
      [
        338,
        "        PRINTK_D(\" the irq line is %d \\n\", device->irq_line[core_count]);"
      ],
      [
        339,
        "        "
      ],
      [
        340,
        "        ret = of_address_to_resource(child_node, 0, &res);"
      ],
      [
        341,
        "        if(ret < 0) {"
      ],
      [
        342,
        "            PRINTK_E(\"Failed to get register resource for %s (core %d), ret=%d\\n\", "
      ],
      [
        343,
        "    /* ... (127 lines total; see L278-404) ... */"
      ],
      [
        404,
        "}"
      ]
    ]
  },
  "tps_platform_c:vendor_unadjust_param": {
    "fn": "vendor_unadjust_param",
    "file": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c",
    "line": 411,
    "endLine": 442,
    "sig": "static vip_int32_t vendor_unadjust_param(vipdrv_vendor_device_t *device)",
    "params": [],
    "callers": [],
    "callees": [
      "vipdrv_AHB_register_unmap",
      "vipdrv_vendor_free_page"
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "summary": "vendor_unadjust_param() 在全仓 Code-Graph 入度为 0 (独立函数 / 回调占位，绝无伪造 App 调用方)",
      "triggerSteps": [],
      "targetLabel": "vendor_unadjust_param() [0 AST callers]"
    },
    "lines": [
      [
        411,
        "static vip_int32_t vendor_unadjust_param("
      ],
      [
        412,
        "    vipdrv_vendor_device_t *device"
      ],
      [
        413,
        "    )"
      ],
      [
        414,
        "{"
      ],
      [
        415,
        "    "
      ],
      [
        416,
        "    "
      ],
      [
        417,
        "    struct platform_device *pdev = device->pdev;"
      ],
      [
        418,
        "    vipdrv_AHB_register_unmap(device, device->register_physical[0],"
      ],
      [
        419,
        "                device->register_size[0], (void*)device->register_base[0]);"
      ],
      [
        420,
        ""
      ],
      [
        421,
        "    vipdrv_AHB_register_unmap(device, device->register_physical[1],"
      ],
      [
        422,
        "                device->register_size[1], (void*)device->register_base[1]);"
      ],
      [
        423,
        "                "
      ],
      [
        424,
        "#if vpmdENABLE_VIDEO_MEMORY_HEAP"
      ],
      [
        425,
        "    if (tps_platform.heap_page != VIP_NULL) {"
      ],
      [
        426,
        "        vipdrv_vendor_free_page(device->heap_memsize[0], tps_platform.heap_page);"
      ],
      [
        427,
        "        tps_platform.heap_page = VIP_NULL;"
      ],
      [
        428,
        "    }"
      ],
      [
        429,
        "    device->heap_memsize[0] = 0;"
      ],
      [
        430,
        "    device->heap_physical[0] = 0;"
      ],
      [
        431,
        "#endif"
      ],
      [
        432,
        ""
      ],
      [
        433,
        "    for (int i = 0; i < device->core_count && i < vipdMAX_CORE; i++) {"
      ],
      [
        434,
        "        if (tps_platform.regulator[i]) {"
      ],
      [
        435,
        "            tps_platform.regulator[i] = NULL;"
      ],
      [
        436,
        "            PRINTK_D(\"Cleared regulator reference for core %d\\n\", i);"
      ],
      [
        437,
        "        }"
      ],
      [
        438,
        "    }"
      ],
      [
        439,
        "    pm_runtime_dont_use_autosuspend(&pdev->dev);"
      ],
      [
        440,
        "    pm_runtime_disable(&pdev->dev);"
      ],
      [
        441,
        "    return 0;"
      ],
      [
        442,
        "}"
      ]
    ]
  },
  "tps_platform_c:vendor_power_on": {
    "fn": "vendor_power_on",
    "file": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c",
    "line": 450,
    "endLine": 483,
    "sig": "static vip_int32_t vendor_power_on(vipdrv_vendor_device_t *device, vip_uint32_t core_index)",
    "params": [],
    "callers": [
      "vendor_adjust_param (vip_drv_device_platform_vim3.c:325)"
    ],
    "callees": [
      "enableClock",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vendor_adjust_param (vip_drv_device_platform_vim3.c:325)",
      "triggerSteps": [
        {
          "lbl": "K1: vendor_adjust_param (vip_drv_device_platform_vim3.c:325)",
          "depth": 0,
          "loc": "vendor_adjust_param (vip_drv_device_platform_vim3.c:325)",
          "desc": "Code-Graph 实证内核调用方 vendor_adjust_param (vip_drv_device_platform_vim3.c:325)"
        }
      ],
      "targetLabel": "内部调用 → vendor_power_on()"
    },
    "lines": [
      [
        450,
        "static vip_int32_t vendor_power_on("
      ],
      [
        451,
        "    vipdrv_vendor_device_t *device,"
      ],
      [
        452,
        "    vip_uint32_t core_index"
      ],
      [
        453,
        "    )"
      ],
      [
        454,
        "{"
      ],
      [
        455,
        "    vip_int32_t ret = -1;"
      ],
      [
        456,
        "    struct platform_device *pdev = device->pdev;"
      ],
      [
        457,
        ""
      ],
      [
        458,
        "    PRINTK_D(\"vipcore, device init..\\n\");"
      ],
      [
        459,
        "    PRINTK_D(\"vipcore: initializing core %u\\n\", core_index);"
      ],
      [
        460,
        ""
      ],
      [
        461,
        "    if (VIP_NULL == pdev) {"
      ],
      [
        462,
        "        PRINTK_E(\"platform device is NULL \\n\");"
      ],
      [
        463,
        "        return -ENODEV;"
      ],
      [
        464,
        "    }"
      ],
      [
        465,
        ""
      ],
      [
        466,
        "    ret = pm_runtime_resume_and_get(&pdev->dev);"
      ],
      [
        467,
        "    if( ret < 0)"
      ],
      [
        468,
        "    {"
      ],
      [
        469,
        "        PRINTK_E(\"vipcore: failed to resume pm runtime\\n\");"
      ],
      [
        470,
        "        return ret;"
      ],
      [
        471,
        "    }"
      ],
      [
        472,
        "    "
      ],
      [
        473,
        "    ret = enableClock(&pdev->dev, \"npu\", &device->core_clock_freq[core_index]);"
      ],
      [
        474,
        "    if( ret < 0)"
      ],
      [
        475,
        "    {"
      ],
      [
        476,
        "        PRINTK_E(\"vipcore: failed to initialize core %u\\n\", core_index);"
      ],
      [
        477,
        "        pm_runtime_put(&pdev->dev);"
      ],
      [
        478,
        "        return ret;"
      ],
      [
        479,
        "    }"
      ],
      [
        480,
        ""
      ],
      [
        481,
        "    return 0;"
      ],
      [
        482,
        ""
      ],
      [
        483,
        "}"
      ]
    ]
  },
  "tps_platform_c:vendor_power_off": {
    "fn": "vendor_power_off",
    "file": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c",
    "line": 491,
    "endLine": 517,
    "sig": "static vip_int32_t vendor_power_off(vipdrv_vendor_device_t *device, vip_uint32_t core_index)",
    "params": [],
    "callers": [],
    "callees": [
      "disableClock",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "summary": "vendor_power_off() 在全仓 Code-Graph 入度为 0 (独立函数 / 回调占位，绝无伪造 App 调用方)",
      "triggerSteps": [],
      "targetLabel": "vendor_power_off() [0 AST callers]"
    },
    "lines": [
      [
        491,
        "static vip_int32_t vendor_power_off("
      ],
      [
        492,
        "    vipdrv_vendor_device_t *device,"
      ],
      [
        493,
        "    vip_uint32_t core_index"
      ],
      [
        494,
        "    )"
      ],
      [
        495,
        "{"
      ],
      [
        496,
        "    struct platform_device *pdev = device->pdev;"
      ],
      [
        497,
        "    int ret = -1;"
      ],
      [
        498,
        ""
      ],
      [
        499,
        "    if (VIP_NULL == pdev) "
      ],
      [
        500,
        "    {"
      ],
      [
        501,
        "        PRINTK_E(\"platform device is NULL \\n\");"
      ],
      [
        502,
        "        return -ENODEV;"
      ],
      [
        503,
        "    }"
      ],
      [
        504,
        "    "
      ],
      [
        505,
        "    ret = disableClock(&pdev->dev,\"npu\", &device->core_clock_freq[core_index]);"
      ],
      [
        506,
        "    if( ret < 0)"
      ],
      [
        507,
        "    {"
      ],
      [
        508,
        "        PRINTK_E(\"vipcore: failed to disable core %u\\n\", core_index);"
      ],
      [
        509,
        "        return VIP_ERROR_IO;"
      ],
      [
        510,
        "    }"
      ],
      [
        511,
        " "
      ],
      [
        512,
        "    pm_runtime_mark_last_busy(&pdev->dev);"
      ],
      [
        513,
        "    pm_runtime_put_autosuspend(&pdev->dev);"
      ],
      [
        514,
        "    return 0;"
      ],
      [
        515,
        ""
      ],
      [
        516,
        ""
      ],
      [
        517,
        "}"
      ]
    ]
  },
  "tps_platform_c:vendor_get_vipphysical": {
    "fn": "vendor_get_vipphysical",
    "file": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c",
    "line": 524,
    "endLine": 532,
    "sig": "static vip_physical_t vendor_get_vipphysical(vipdrv_vendor_device_t *device, vip_physical_t cpu_physical)",
    "params": [],
    "callers": [],
    "callees": [],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "summary": "vendor_get_vipphysical() 在全仓 Code-Graph 入度为 0 (独立函数 / 回调占位，绝无伪造 App 调用方)",
      "triggerSteps": [],
      "targetLabel": "vendor_get_vipphysical() [0 AST callers]"
    },
    "lines": [
      [
        524,
        "static vip_physical_t vendor_get_vipphysical("
      ],
      [
        525,
        "    vipdrv_vendor_device_t *device,"
      ],
      [
        526,
        "    vip_physical_t cpu_physical"
      ],
      [
        527,
        "    )"
      ],
      [
        528,
        "{"
      ],
      [
        529,
        "    vip_physical_t vip_hysical = cpu_physical;"
      ],
      [
        530,
        ""
      ],
      [
        531,
        "    return vip_hysical;"
      ],
      [
        532,
        "}"
      ]
    ]
  },
  "tps_platform_c:vendor_get_cpuphysical": {
    "fn": "vendor_get_cpuphysical",
    "file": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c",
    "line": 539,
    "endLine": 546,
    "sig": "static vip_physical_t vendor_get_cpuphysical(vipdrv_vendor_device_t *device, vip_physical_t vip_physical)",
    "params": [],
    "callers": [],
    "callees": [],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "summary": "vendor_get_cpuphysical() 在全仓 Code-Graph 入度为 0 (独立函数 / 回调占位，绝无伪造 App 调用方)",
      "triggerSteps": [],
      "targetLabel": "vendor_get_cpuphysical() [0 AST callers]"
    },
    "lines": [
      [
        539,
        "static vip_physical_t vendor_get_cpuphysical("
      ],
      [
        540,
        "    vipdrv_vendor_device_t *device,"
      ],
      [
        541,
        "    vip_physical_t vip_physical"
      ],
      [
        542,
        "    )"
      ],
      [
        543,
        "{"
      ],
      [
        544,
        "    vip_physical_t cpu_hysical = vip_physical;"
      ],
      [
        545,
        "    return cpu_hysical;"
      ],
      [
        546,
        "}"
      ]
    ]
  },
  "tps_platform_c:vipdrv_vipcore_vendor_init": {
    "fn": "vipdrv_vipcore_vendor_init",
    "file": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c",
    "line": 565,
    "endLine": 583,
    "sig": "vip_int32_t vipdrv_vipcore_vendor_init(vipdrv_vipcore_vendor_t **vipcore_vendor)",
    "params": [
      {
        "name": "vipdrv_vendor_device_t",
        "type": "struct/ctx",
        "val": "L565 初始化 vipdrv_vendor_device_t 骨架（尚无 DTS 物理映射）",
        "note": "分配并绑定 TPS vendor ops 表；此时 heap_physical、register_base 与 IRQ 尚未从设备树填充。",
        "structId": "vipdrv_vendor_device_t"
      }
    ],
    "callers": [
      "module_drv_init (vip_drv_vipcore_driver.c:795)"
    ],
    "callees": [
      "vipdrv_platform_device_auto_probe",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: module_drv_init (vip_drv_vipcore_driver.c:795)",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_init (vip_drv_vipcore_driver.c:795)",
          "depth": 0,
          "loc": "module_drv_init (vip_drv_vipcore_driver.c:795)",
          "desc": "Code-Graph 实证内核调用方 module_drv_init (vip_drv_vipcore_driver.c:795)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_vipcore_vendor_init()"
    },
    "lines": [
      [
        565,
        "vip_int32_t vipdrv_vipcore_vendor_init("
      ],
      [
        566,
        "    vipdrv_vipcore_vendor_t **vipcore_vendor"
      ],
      [
        567,
        "    )"
      ],
      [
        568,
        "{"
      ],
      [
        569,
        "    vip_int32_t ret = 0;"
      ],
      [
        570,
        "    vip_uint32_t vipcore_match_devcnt = sizeof(vipcore_dev_match) / sizeof(vipcore_dev_match[0]);"
      ],
      [
        571,
        "    *vipcore_vendor = (vipdrv_vipcore_vendor_t *)(&tps_platform);"
      ],
      [
        572,
        "    ret = vipdrv_platform_device_auto_probe((struct of_device_id*)&vipcore_dev_match,"
      ],
      [
        573,
        "            vipcore_match_devcnt, &vendor_operations, *vipcore_vendor);"
      ],
      [
        574,
        "    if (ret != 0) {"
      ],
      [
        575,
        "        PRINTK_E(\"vipcore, fail to init platform device\\n\");"
      ],
      [
        576,
        "        goto error;"
      ],
      [
        577,
        "    }"
      ],
      [
        578,
        ""
      ],
      [
        579,
        "    pr_debug(\"vipcore: matched devices=%u, attached devices=%u\\n\","
      ],
      [
        580,
        "            vipcore_match_devcnt, (*vipcore_vendor)->device_count);"
      ],
      [
        581,
        "error:"
      ],
      [
        582,
        "    return ret;"
      ],
      [
        583,
        "}"
      ]
    ]
  },
  "tps_platform_c:vipdrv_vipcore_vendor_uninit": {
    "fn": "vipdrv_vipcore_vendor_uninit",
    "file": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c",
    "line": 589,
    "endLine": 596,
    "sig": "vip_int32_t vipdrv_vipcore_vendor_uninit(vipdrv_vipcore_vendor_t *vipcore_vendor)",
    "params": [],
    "callers": [
      "module_drv_exit (vip_drv_vipcore_driver.c:841)",
      "module_drv_init (vip_drv_vipcore_driver.c:825)"
    ],
    "callees": [
      "vipdrv_platform_device_auto_remove"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: module_drv_exit (vip_drv_vipcore_driver.c:841), module_drv_init (vip_drv_vipcore_driver.c:825)",
      "triggerSteps": [
        {
          "lbl": "K1: module_drv_exit (vip_drv_vipcore_driver.c:841)",
          "depth": 0,
          "loc": "module_drv_exit (vip_drv_vipcore_driver.c:841)",
          "desc": "Code-Graph 实证内核调用方 module_drv_exit (vip_drv_vipcore_driver.c:841)"
        },
        {
          "lbl": "K2: module_drv_init (vip_drv_vipcore_driver.c:825)",
          "depth": 1,
          "loc": "module_drv_init (vip_drv_vipcore_driver.c:825)",
          "desc": "Code-Graph 实证内核调用方 module_drv_init (vip_drv_vipcore_driver.c:825)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_vipcore_vendor_uninit()"
    },
    "lines": [
      [
        589,
        "vip_int32_t vipdrv_vipcore_vendor_uninit("
      ],
      [
        590,
        "    vipdrv_vipcore_vendor_t *vipcore_vendor"
      ],
      [
        591,
        "    )"
      ],
      [
        592,
        "{"
      ],
      [
        593,
        "    vipdrv_platform_device_auto_remove(vipcore_vendor);"
      ],
      [
        594,
        ""
      ],
      [
        595,
        "    return 0;"
      ],
      [
        596,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_init": {
    "fn": "do_init",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 83,
    "endLine": 254,
    "sig": "static vip_status_e do_init(void* data)",
    "params": [],
    "callers": [
      "vipdrv_init (vip_drv_interface.c:1185)",
      "vipdrv_interface_call (vip_drv_interface.c:1203)"
    ],
    "callees": [
      "vipdrv_get_context",
      "vipdrv_os_get_pid",
      "vipdrv_os_zero_memory",
      "vipdrv_os_create_mutex",
      "vipdrv_os_lock_mutex",
      "vipdrv_hashmap_full",
      "vipdrv_hashmap_expand",
      "vipdrv_hashmap_insert",
      "vipdrv_hashmap_free_pos",
      "vipdrv_hashmap_get_by_index",
      "vipdrv_hashmap_unuse",
      "vipdrv_os_unlock_mutex",
      "vipdrv_os_init",
      "vipdrv_context_init",
      "vipdrv_video_memory_init",
      "vipdrv_pm_init",
      "vipdrv_register_dump_init",
      "vipdrv_device_hw_reset",
      "vipdrv_device_prepare_initcmd",
      "vipdrv_hw_wl_table_init",
      "vipdrv_device_hw_init",
      "vipdrv_report_clock",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_init (vip_drv_interface.c:1185), vipdrv_interface_call (vip_drv_interface.c:1203)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_init (vip_drv_interface.c:1185)",
          "depth": 0,
          "loc": "vipdrv_init (vip_drv_interface.c:1185)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_init (vip_drv_interface.c:1185)"
        },
        {
          "lbl": "K2: vipdrv_interface_call (vip_drv_interface.c:1203)",
          "depth": 1,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1203)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1203)"
        }
      ],
      "targetLabel": "内部调用 → do_init()"
    },
    "lines": [
      [
        83,
        "static vip_status_e do_init(void* data)"
      ],
      [
        84,
        "{"
      ],
      [
        85,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        86,
        "    vipdrv_initialize_t* init_data = (vipdrv_initialize_t*)data;"
      ],
      [
        87,
        "    vipdrv_context_t* context = (vipdrv_context_t*)vipdrv_get_context(VIPDRV_CONTEXT_PROP_ALL);"
      ],
      [
        88,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        89,
        "    vip_uint32_t pid = vipdrv_os_get_pid();"
      ],
      [
        90,
        "#endif"
      ],
      [
        91,
        ""
      ],
      [
        92,
        "    /* sanity check */"
      ],
      [
        93,
        "    if (init_data->version != ((VERSION_MAJOR << 16) | (VERSION_MINOR << 8) | (VERSION_SUB_MINOR))) {"
      ],
      [
        94,
        "        PRINTK_E(\"lib version mismatch, VIPHal.so=0x%08x, vipcore.ko=0x%08x.\\n\", init_data->version,"
      ],
      [
        95,
        "                 (VERSION_MAJOR << 16) | (VERSION_MINOR << 8) | (VERSION_SUB_MINOR));"
      ],
      [
        96,
        "        vipGoOnError(VIP_ERROR_NOT_SUPPORTED);"
      ],
      [
        97,
        "    }"
      ],
      [
        98,
        "#if vpmdENABLE_40BITVA"
      ],
      [
        99,
        "    if ((sizeof(vip_address_t) <= 4) || (sizeof(vip_virtual_t) <= 4)) {"
      ],
      [
        100,
        "        PRINTK_E(\"check vip_address_t data size addr=%d, va=%d\\n\", sizeof(vip_address_t),"
      ],
      [
        101,
        "                 sizeof(vip_virtual_t));"
      ],
      [
        102,
        "        vipGoOnError(VIP_ERROR_NOT_SUPPORTED);"
      ],
      [
        103,
        "    }"
      ],
      [
        104,
        "    if (sizeof(vip_size_t) <= 4) {"
      ],
      [
        105,
        "        PRINTK_E(\"check vip_size_t type size=%d\\n\", sizeof(vip_size_t));"
      ],
      [
        106,
        "        vipGoOnError(VIP_ERROR_NOT_SUPPORTED);"
      ],
      [
        107,
        "    }"
      ],
      [
        108,
        "#endif"
      ],
      [
        109,
        ""
      ],
      [
        110,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        111,
        "#if defined(LINUX)"
      ],
      [
        112,
        "    mutex_lock(&kinit_mutex);"
      ],
      [
        113,
        "#endif"
      ],
      [
        114,
        "    if (VIP_NULL == context->initialize_mutex) {"
      ],
      [
        115,
        "        PRINTK_D(\"start create initialize mutex ...\\n\");"
      ],
      [
        116,
        "        vipdrv_os_zero_memory(context, sizeof(vipdrv_context_t));"
      ],
      [
        117,
        "        status = vipdrv_os_create_mutex(&context->initialize_mutex);"
      ],
      [
        118,
        "        if (status != VIP_SUCCESS) {"
      ],
      [
        119,
        "            PRINTK_E(\"create mutex for initialize\\n\");"
      ],
      [
        120,
        "            vipGoOnError(VIP_ERROR_IO);"
      ],
      [
        121,
        "        }"
      ],
      [
        122,
        "    }"
      ],
      [
        123,
        "    vipdrv_os_lock_mutex(context->initialize_mutex);"
      ],
      [
        124,
        ""
      ],
      [
        125,
        "    if (context->initialize >= 1) {"
      ],
      [
        126,
        "        vip_uint32_t index = 0;"
      ],
      [
        127,
        "        /* Mark initialized. */"
      ],
      [
        128,
        "        if (vip_true_e == vipdrv_hashmap_full(&context->process_id)) {"
      ],
      [
        129,
        "            status = vipdrv_hashmap_expand(&context->process_id);"
      ],
      [
        130,
        "            if (VIP_SUCCESS != status) {"
      ],
      [
        131,
        "                PRINTK_E(\"initialize, task id is full.\\n\");"
      ],
      [
        132,
        "                vipGoOnError(VIP_ERROR_IO);"
      ],
      [
        133,
        "            }"
      ],
      [
        134,
        "        }"
      ],
      [
        135,
        "        vipdrv_hashmap_insert(&context->process_id, (vip_uint64_t)pid, &index);"
      ],
      [
        136,
        "        context->initialize++;"
      ],
      [
        137,
        "        PRINTK_D(\"vipcore has been initialized num=%d, pid=0x%x\\n\", context->initialize, pid);"
      ],
      [
        138,
        ""
      ],
      [
        139,
        "#if (vpmdENABLE_DEBUG_LOG >= 4)"
      ],
      [
        140,
        "        {"
      ],
      [
        141,
        "            vip_uint32_t i = 0;"
      ],
      [
        142,
        "            void* handle = VIP_NULL;"
      ],
      [
        143,
        "            PRINTK(\"pids: \\n\");"
      ],
      [
        144,
        "            for (i = 1; i < vipdrv_hashmap_free_pos(&context->process_id); i++) {"
      ],
      [
        145,
        "                vipdrv_hashmap_get_by_index(&context->process_id, i, &handle);"
      ],
      [
        146,
        "                if (VIP_NULL != handle) {"
      ],
      [
        147,
        "                    PRINTK(\"index=%d, pid=%x\\n\", i, handle);"
      ],
      [
        148,
        "    /* ... (172 lines total; see L83-254) ... */"
      ],
      [
        254,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_destroy": {
    "fn": "do_destroy",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 259,
    "endLine": 375,
    "sig": "static vip_status_e do_destroy(void)",
    "params": [],
    "callers": [
      "vipdrv_destroy (vip_drv_interface.c:1171)",
      "vipdrv_interface_call (vip_drv_interface.c:1207)"
    ],
    "callees": [
      "vipdrv_get_context",
      "vipdrv_os_lock_mutex",
      "vipdrv_os_print",
      "vipdrv_task_pre_uninit",
      "vipdrv_register_dump_uninit",
      "vipdrv_context_uninit",
      "vipdrv_os_unlock_mutex",
      "vipdrv_os_destroy_mutex",
      "vipdrv_os_zero_memory"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_destroy (vip_drv_interface.c:1171), vipdrv_interface_call (vip_drv_interface.c:1207)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_destroy (vip_drv_interface.c:1171)",
          "depth": 0,
          "loc": "vipdrv_destroy (vip_drv_interface.c:1171)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_destroy (vip_drv_interface.c:1171)"
        },
        {
          "lbl": "K2: vipdrv_interface_call (vip_drv_interface.c:1207)",
          "depth": 1,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1207)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1207)"
        }
      ],
      "targetLabel": "内部调用 → do_destroy()"
    },
    "lines": [
      [
        259,
        "static vip_status_e do_destroy(void)"
      ],
      [
        260,
        "{"
      ]
    ]
  },
  "vip_drv_interface_c:do_read_register": {
    "fn": "do_read_register",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 380,
    "endLine": 432,
    "sig": "static vip_status_e do_read_register(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1211)"
    ],
    "callees": [
      "vipdrv_read_subsys_register",
      "vipdrv_get_device",
      "vipdrv_get_hardware",
      "vipdrv_pm_check_power",
      "vipdrv_pm_send_evnt",
      "vipdrv_read_register",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1211)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1211)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1211)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1211)"
        }
      ],
      "targetLabel": "内部调用 → do_read_register()"
    },
    "lines": [
      [
        380,
        "static vip_status_e do_read_register(void* data)"
      ],
      [
        381,
        "{"
      ],
      [
        382,
        "    vipdrv_reg_t* reg_data = (vipdrv_reg_t*)data;"
      ],
      [
        383,
        "    vipdrv_device_t* device = VIP_NULL;"
      ],
      [
        384,
        "    vipdrv_hardware_t* hardware = VIP_NULL;"
      ],
      [
        385,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        386,
        ""
      ],
      [
        387,
        "    if (VIP_NULL == data) {"
      ],
      [
        388,
        "        PRINTK_E(\"read register, parameter is NULL\\n\");"
      ],
      [
        389,
        "        return VIP_ERROR_FAILURE;"
      ],
      [
        390,
        "    }"
      ],
      [
        391,
        ""
      ],
      [
        392,
        "#if vpmdFLEXA_DMA"
      ],
      [
        393,
        "    if (WR_SUBSYSTEM_REGISTER == reg_data->dev_index) {"
      ],
      [
        394,
        "        status = vipdrv_read_subsys_register(reg_data->reg, &reg_data->data);"
      ],
      [
        395,
        "    } else"
      ],
      [
        396,
        "#endif"
      ],
      [
        397,
        "    {"
      ],
      [
        398,
        "        device = vipdrv_get_device(reg_data->dev_index);"
      ],
      [
        399,
        "        vipIsNULL(device);"
      ],
      [
        400,
        ""
      ],
      [
        401,
        "        hardware = vipdrv_get_hardware(device, reg_data->core_index);"
      ],
      [
        402,
        "        vipIsNULL(hardware);"
      ],
      [
        403,
        ""
      ],
      [
        404,
        "#if vpmdPOWER_OFF_TIMEOUT"
      ],
      [
        405,
        "        status = vipdrv_pm_check_power(hardware);"
      ],
      [
        406,
        "        if (status != VIP_SUCCESS) {"
      ],
      [
        407,
        "            PRINTK_E(\"check power in read reg status=%d\\n\", status);"
      ],
      [
        408,
        "            vipGoOnError(status);"
      ],
      [
        409,
        "        }"
      ],
      [
        410,
        "#endif"
      ],
      [
        411,
        "#if vpmdENABLE_CLOCK_SUSPEND"
      ],
      [
        412,
        "        status = vipdrv_pm_send_evnt(hardware, VIPDRV_PWR_EVNT_CLK_ON, VIP_NULL);"
      ],
      [
        413,
        "        if (status != VIP_SUCCESS) {"
      ],
      [
        414,
        "            PRINTK_E(\"enable hardare%d clock\\n\", hardware->core_id);"
      ],
      [
        415,
        "            vipGoOnError(status);"
      ],
      [
        416,
        "        }"
      ],
      [
        417,
        "#endif"
      ],
      [
        418,
        ""
      ],
      [
        419,
        "        status = vipdrv_read_register(hardware, reg_data->reg, &reg_data->data);"
      ],
      [
        420,
        ""
      ],
      [
        421,
        "#if vpmdENABLE_CLOCK_SUSPEND"
      ],
      [
        422,
        "        status |= vipdrv_pm_send_evnt(hardware, VIPDRV_PWR_EVNT_CLK_OFF, VIP_NULL);"
      ],
      [
        423,
        "#endif"
      ],
      [
        424,
        "    }"
      ],
      [
        425,
        ""
      ],
      [
        426,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        427,
        "        PRINTK_E(\"read hardware register status=%d\\n\", status);"
      ],
      [
        428,
        "        vipGoOnError(status);"
      ],
      [
        429,
        "    }"
      ],
      [
        430,
        "onError:"
      ],
      [
        431,
        "    return status;"
      ],
      [
        432,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_write_register": {
    "fn": "do_write_register",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 437,
    "endLine": 487,
    "sig": "static vip_status_e do_write_register(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1215)"
    ],
    "callees": [
      "vipdrv_write_subsys_register",
      "vipdrv_get_device",
      "vipdrv_get_hardware",
      "vipdrv_pm_check_power",
      "vipdrv_pm_send_evnt",
      "vipdrv_write_register",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1215)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1215)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1215)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1215)"
        }
      ],
      "targetLabel": "内部调用 → do_write_register()"
    },
    "lines": [
      [
        437,
        "static vip_status_e do_write_register(void* data)"
      ],
      [
        438,
        "{"
      ],
      [
        439,
        "    vipdrv_reg_t* reg_data = (vipdrv_reg_t*)data;"
      ],
      [
        440,
        "    vipdrv_device_t* device = VIP_NULL;"
      ],
      [
        441,
        "    vipdrv_hardware_t* hardware = VIP_NULL;"
      ],
      [
        442,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        443,
        ""
      ],
      [
        444,
        "    if (VIP_NULL == data) {"
      ],
      [
        445,
        "        PRINTK_E(\"write register, parameter is NULL\\n\");"
      ],
      [
        446,
        "        return VIP_ERROR_FAILURE;"
      ],
      [
        447,
        "    }"
      ],
      [
        448,
        ""
      ],
      [
        449,
        "#if vpmdFLEXA_DMA"
      ],
      [
        450,
        "    if (WR_SUBSYSTEM_REGISTER == reg_data->dev_index) {"
      ],
      [
        451,
        "        status = vipdrv_write_subsys_register(reg_data->reg, reg_data->data);"
      ],
      [
        452,
        "    } else"
      ],
      [
        453,
        "#endif"
      ],
      [
        454,
        "    {"
      ],
      [
        455,
        "        device = vipdrv_get_device(reg_data->dev_index);"
      ],
      [
        456,
        "        vipIsNULL(device);"
      ],
      [
        457,
        ""
      ],
      [
        458,
        "        hardware = vipdrv_get_hardware(device, reg_data->core_index);"
      ],
      [
        459,
        "        vipIsNULL(hardware);"
      ],
      [
        460,
        ""
      ],
      [
        461,
        "#if vpmdPOWER_OFF_TIMEOUT"
      ],
      [
        462,
        "        status = vipdrv_pm_check_power(hardware);"
      ],
      [
        463,
        "        if (status != VIP_SUCCESS) {"
      ],
      [
        464,
        "            PRINTK_E(\"check power in write reg status=%d\\n\", status);"
      ],
      [
        465,
        "            vipGoOnError(status);"
      ],
      [
        466,
        "        }"
      ],
      [
        467,
        "#endif"
      ],
      [
        468,
        "#if vpmdENABLE_CLOCK_SUSPEND"
      ],
      [
        469,
        "        status = vipdrv_pm_send_evnt(hardware, VIPDRV_PWR_EVNT_CLK_ON, VIP_NULL);"
      ],
      [
        470,
        "        if (status != VIP_SUCCESS) {"
      ],
      [
        471,
        "            PRINTK_E(\"enable hardare%d clock\\n\", hardware->core_id);"
      ],
      [
        472,
        "            vipGoOnError(status);"
      ],
      [
        473,
        "        }"
      ],
      [
        474,
        "#endif"
      ],
      [
        475,
        "        status = vipdrv_write_register(hardware, reg_data->reg, reg_data->data);"
      ],
      [
        476,
        "#if vpmdENABLE_CLOCK_SUSPEND"
      ],
      [
        477,
        "        status |= vipdrv_pm_send_evnt(hardware, VIPDRV_PWR_EVNT_CLK_OFF, VIP_NULL);"
      ],
      [
        478,
        "#endif"
      ],
      [
        479,
        "    }"
      ],
      [
        480,
        ""
      ],
      [
        481,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        482,
        "        PRINTK_E(\"write hardware register\\n\");"
      ],
      [
        483,
        "        vipGoOnError(status);"
      ],
      [
        484,
        "    }"
      ],
      [
        485,
        "onError:"
      ],
      [
        486,
        "    return status;"
      ],
      [
        487,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_allocation_videomem": {
    "fn": "do_allocation_videomem",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 494,
    "endLine": 540,
    "sig": "static vip_status_e do_allocation_videomem(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1227)"
    ],
    "callees": [
      "vipdrv_task_desc_valid_check",
      "vipdrv_get_device",
      "gen_mmu_id",
      "vipdrv_os_get_pid",
      "vipdrv_mem_allocate_videomemory",
      "vipdrv_os_snprint",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "userspace_to_kernel",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:vpm_run / CV",
      "summary": "vpm_run / model-hub → libta_runtime.so → libNBGlinker.so → libVIPhal.so → /dev/vipcore",
      "triggerSteps": [
        {
          "lbl": "U1: vpm_run / model-hub",
          "depth": 0,
          "loc": "vpm_run/vpm_run.c · model-hub/src/hal/ea65xx_runtime.cpp:56",
          "desc": "用户态推理程序发起 NPU 加载或推理。"
        },
        {
          "lbl": "U2: viphal_os_init/call_drv",
          "depth": 1,
          "loc": "vip_hal/src/os/linux/vip_hal_os.c:78,229",
          "desc": "libVIPhal.so 执行 open(\"/dev/vipcore\") / ioctl(VIPDRV_IOCTL) 陷入内核。"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nCV推理入口",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "ta_runtime 加载 .nb 模型并调 NBG 接口"
        },
        {
          "shortName": "libNBGlinker.so\nvip_create/run",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 VPMN 与分段调用 libVIPhal"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "open/ioctl(\"/dev/vipcore\") 用户态唯一核外通信库"
        }
      ],
      "targetLabel": "syscall → do_allocation_videomem()"
    },
    "lines": [
      [
        494,
        "static vip_status_e do_allocation_videomem(void* data)"
      ],
      [
        495,
        "{"
      ],
      [
        496,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        497,
        "    vipdrv_allocation_t* allocation = (vipdrv_allocation_t*)data;"
      ],
      [
        498,
        "    vip_uint32_t alloc_flag = allocation->alloc_flag;"
      ],
      [
        499,
        "    vip_uint32_t mem_id = 0;"
      ],
      [
        500,
        "    void* user_logical = VIP_NULL;"
      ],
      [
        501,
        "    vip_physical_t physical = allocation->physical;"
      ],
      [
        502,
        "    vipdrv_mmu_id_t mmu_id = {0};"
      ],
      [
        503,
        ""
      ],
      [
        504,
        "    vipOnError(vipdrv_task_desc_valid_check(allocation->task_id));"
      ],
      [
        505,
        ""
      ],
      [
        506,
        "#if vpmdENABLE_MMU"
      ],
      [
        507,
        "    {"
      ],
      [
        508,
        "        vipdrv_device_t* device = vipdrv_get_device(allocation->device_index);"
      ],
      [
        509,
        "        vipAssert(VIP_NULL != device, \"device is null\");"
      ],
      [
        510,
        "        mmu_id = gen_mmu_id(vipdrv_os_get_pid(), allocation->task_id, device->mem_prop->index);"
      ],
      [
        511,
        "    }"
      ],
      [
        512,
        "#else"
      ],
      [
        513,
        "    mmu_id = gen_mmu_id(vipdrv_os_get_pid(), allocation->task_id, 0);"
      ],
      [
        514,
        "#endif"
      ],
      [
        515,
        ""
      ],
      [
        516,
        "    vipOnError(vipdrv_mem_allocate_videomemory(allocation->size, &mem_id, &user_logical, &physical,"
      ],
      [
        517,
        "                                               allocation->align, alloc_flag, mmu_id, allocation->device_vis,"
      ],
      [
        518,
        "                                               allocation->specified));"
      ],
      [
        519,
        ""
      ],
      [
        520,
        "    if (VIPDRV_VIDEO_MEM_ALLOC_MAP_USER & alloc_flag) {"
      ],
      [
        521,
        "        allocation->logical = VIPDRV_PTR_TO_UINT64(user_logical);"
      ],
      [
        522,
        "    } else {"
      ],
      [
        523,
        "        allocation->logical = VIP_NULL;"
      ],
      [
        524,
        "    }"
      ],
      [
        525,
        "    allocation->mem_id = mem_id;"
      ],
      [
        526,
        "    allocation->physical = physical;"
      ],
      [
        527,
        "    PRINTK_D(\"allocate video memory size=0x%x, align=0x%x, type=0x%x, mem_id=0x%x phy=0x%\"PRIx64\"\\n\","
      ],
      [
        528,
        "             allocation->size, allocation->align, allocation->alloc_flag, mem_id, physical);"
      ],
      [
        529,
        ""
      ],
      [
        530,
        "    return status;"
      ],
      [
        531,
        "onError:"
      ],
      [
        532,
        "    allocation->logical = 0;"
      ],
      [
        533,
        "    allocation->physical = 0;"
      ],
      [
        534,
        "    allocation->mem_id = 0;"
      ],
      [
        535,
        "    PRINTK_E(\"allocate video memory size=0x%x alig=%d aloc_flag=0x%x dev_idx=%d dev_vis=0x%\"PRIx64\"\""
      ],
      [
        536,
        "             \" speci=%d tsk_id=0x%x status=%d\\n\","
      ],
      [
        537,
        "             allocation->size, allocation->align, allocation->alloc_flag, allocation->device_index,"
      ],
      [
        538,
        "             allocation->device_vis, allocation->specified, allocation->task_id, status);"
      ],
      [
        539,
        "    return status;"
      ],
      [
        540,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_wrap_videomem": {
    "fn": "do_wrap_videomem",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 542,
    "endLine": 581,
    "sig": "static vip_status_e do_wrap_videomem(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1318)"
    ],
    "callees": [
      "vipdrv_task_desc_valid_check",
      "vipdrv_get_device",
      "gen_mmu_id",
      "vipdrv_os_get_pid",
      "vipdrv_mem_wrap_videomemory",
      "vipdrv_os_snprint",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1318)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1318)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1318)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1318)"
        }
      ],
      "targetLabel": "内部调用 → do_wrap_videomem()"
    },
    "lines": [
      [
        542,
        "static vip_status_e do_wrap_videomem(void* data)"
      ],
      [
        543,
        "{"
      ],
      [
        544,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        545,
        "    vipdrv_wrap_videomemory_t* wrap_param = (vipdrv_wrap_videomemory_t*)data;"
      ],
      [
        546,
        "    vip_uint32_t mem_id = 0;"
      ],
      [
        547,
        "    vipdrv_mmu_id_t mmu_id = {0};"
      ],
      [
        548,
        "    void* user_logical = VIP_NULL;"
      ],
      [
        549,
        "    vip_physical_t physical = 0;"
      ],
      [
        550,
        ""
      ],
      [
        551,
        "    vipOnError(vipdrv_task_desc_valid_check(wrap_param->task_id));"
      ],
      [
        552,
        ""
      ],
      [
        553,
        "#if vpmdENABLE_MMU"
      ],
      [
        554,
        "    {"
      ],
      [
        555,
        "        vipdrv_device_t* device = vipdrv_get_device(wrap_param->device_index);"
      ],
      [
        556,
        "        vipAssert(VIP_NULL != device, \"device is null\");"
      ],
      [
        557,
        "        mmu_id = gen_mmu_id(vipdrv_os_get_pid(), wrap_param->task_id, device->mem_prop->index);"
      ],
      [
        558,
        "    }"
      ],
      [
        559,
        "#else"
      ],
      [
        560,
        "    mmu_id = gen_mmu_id(vipdrv_os_get_pid(), wrap_param->task_id, 0);"
      ],
      [
        561,
        "#endif"
      ],
      [
        562,
        ""
      ],
      [
        563,
        "    status = vipdrv_mem_wrap_videomemory(&mem_id, &user_logical, &physical, wrap_param->src_mem_id, mmu_id);"
      ],
      [
        564,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        565,
        "        PRINTK_E(\"wrap video memory src_mem_id=0x%x tsk_id=0x%x dev_idx=%d status=%d\\n\","
      ],
      [
        566,
        "                 wrap_param->src_mem_id, wrap_param->task_id, wrap_param->device_index, status);"
      ],
      [
        567,
        "        vipGoOnError(status);"
      ],
      [
        568,
        "    }"
      ],
      [
        569,
        ""
      ],
      [
        570,
        "    wrap_param->logical = VIPDRV_PTR_TO_UINT64(user_logical);"
      ],
      [
        571,
        "    wrap_param->mem_id = mem_id;"
      ],
      [
        572,
        "    wrap_param->physical = physical;"
      ],
      [
        573,
        "    PRINTK_D(\"wrap video memory, mem_id=0x%x phy=0x%\"PRIx64\"\\n\", mem_id, physical);"
      ],
      [
        574,
        "    return status;"
      ],
      [
        575,
        "onError:"
      ],
      [
        576,
        "    wrap_param->logical = 0;"
      ],
      [
        577,
        "    wrap_param->physical = 0;"
      ],
      [
        578,
        "    wrap_param->mem_id = 0;"
      ],
      [
        579,
        ""
      ],
      [
        580,
        "    return status;"
      ],
      [
        581,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_lock_videomem": {
    "fn": "do_lock_videomem",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 584,
    "endLine": 614,
    "sig": "static vip_status_e do_lock_videomem(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1263)"
    ],
    "callees": [
      "vipdrv_get_device",
      "vipdrv_task_desc_valid_check",
      "gen_mmu_id",
      "vipdrv_os_get_pid",
      "vipdrv_mem_lock_videomemory",
      "vipdrv_os_snprint",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "userspace_to_kernel",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:vpm_run / CV",
      "summary": "vpm_run / model-hub → libta_runtime.so → libNBGlinker.so → libVIPhal.so → /dev/vipcore",
      "triggerSteps": [
        {
          "lbl": "U1: vpm_run / model-hub",
          "depth": 0,
          "loc": "vpm_run/vpm_run.c · model-hub/src/hal/ea65xx_runtime.cpp:56",
          "desc": "用户态推理程序发起 NPU 加载或推理。"
        },
        {
          "lbl": "U2: viphal_os_init/call_drv",
          "depth": 1,
          "loc": "vip_hal/src/os/linux/vip_hal_os.c:78,229",
          "desc": "libVIPhal.so 执行 open(\"/dev/vipcore\") / ioctl(VIPDRV_IOCTL) 陷入内核。"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nCV推理入口",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "ta_runtime 加载 .nb 模型并调 NBG 接口"
        },
        {
          "shortName": "libNBGlinker.so\nvip_create/run",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 VPMN 与分段调用 libVIPhal"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "open/ioctl(\"/dev/vipcore\") 用户态唯一核外通信库"
        }
      ],
      "targetLabel": "syscall → do_lock_videomem()"
    },
    "lines": [
      [
        584,
        "static vip_status_e do_lock_videomem(void* data)"
      ],
      [
        585,
        "{"
      ],
      [
        586,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        587,
        "    vipdrv_lock_video_mem_t* lock_video_mem = (vipdrv_lock_video_mem_t*)data;"
      ],
      [
        588,
        "    vip_uint32_t alloc_flag = lock_video_mem->alloc_flag;"
      ],
      [
        589,
        "    vip_uint32_t mem_id = 0;"
      ],
      [
        590,
        "    vip_physical_t physical = 0;"
      ],
      [
        591,
        "    vipdrv_mmu_id_t mmu_id = {0};"
      ],
      [
        592,
        "    vipdrv_device_t* device = vipdrv_get_device(lock_video_mem->device_index);"
      ],
      [
        593,
        ""
      ],
      [
        594,
        "    vipOnError(vipdrv_task_desc_valid_check(lock_video_mem->task_id));"
      ],
      [
        595,
        "    vipAssert(VIP_NULL != device, \"device is null\");"
      ],
      [
        596,
        "    mmu_id = gen_mmu_id(vipdrv_os_get_pid(), lock_video_mem->task_id, device->mem_prop->index);"
      ],
      [
        597,
        ""
      ],
      [
        598,
        "    vipOnError(vipdrv_mem_lock_videomemory(lock_video_mem->size, &mem_id, &physical, lock_video_mem->align,"
      ],
      [
        599,
        "                                           alloc_flag, mmu_id, lock_video_mem->device_vis));"
      ],
      [
        600,
        "    lock_video_mem->mem_id = mem_id;"
      ],
      [
        601,
        "    lock_video_mem->physical = physical;"
      ],
      [
        602,
        "    PRINTK_D(\"lock video memory size=0x%x, align=0x%x, type=0x%x, mem_id=0x%x phy=0x%\"PRIx64\"\\n\","
      ],
      [
        603,
        "             lock_video_mem->size, lock_video_mem->align, lock_video_mem->alloc_flag, mem_id, physical);"
      ],
      [
        604,
        ""
      ],
      [
        605,
        "    return status;"
      ],
      [
        606,
        "onError:"
      ],
      [
        607,
        "    lock_video_mem->physical = 0;"
      ],
      [
        608,
        "    lock_video_mem->mem_id = 0;"
      ],
      [
        609,
        "    PRINTK_E(\"allocate video memory size=0x%x alig=%d aloc_flag=0x%x dev_idx=%d dev_vis=0x%\"PRIx64\"\""
      ],
      [
        610,
        "             \" tsk_id=0x%x status=%d\\n\","
      ],
      [
        611,
        "             lock_video_mem->size, lock_video_mem->align, lock_video_mem->alloc_flag,"
      ],
      [
        612,
        "             lock_video_mem->device_index, lock_video_mem->device_vis, lock_video_mem->task_id, status);"
      ],
      [
        613,
        "    return status;"
      ],
      [
        614,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_free_videomem": {
    "fn": "do_free_videomem",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 620,
    "endLine": 633,
    "sig": "static vip_status_e do_free_videomem(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1231)"
    ],
    "callees": [
      "vipdrv_mem_free_videomemory",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1231)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1231)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1231)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1231)"
        }
      ],
      "targetLabel": "内部调用 → do_free_videomem()"
    },
    "lines": [
      [
        620,
        "static vip_status_e do_free_videomem(void* data)"
      ],
      [
        621,
        "{"
      ],
      [
        622,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        623,
        "    vipdrv_deallocation_t* allocation = (vipdrv_deallocation_t*)data;"
      ],
      [
        624,
        ""
      ],
      [
        625,
        "    status = vipdrv_mem_free_videomemory(allocation->mem_id);"
      ],
      [
        626,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        627,
        "        PRINTK_E(\"free video memory mem_id=0x%x\\n\", allocation->mem_id);"
      ],
      [
        628,
        "        vipGoOnError(status);"
      ],
      [
        629,
        "    }"
      ],
      [
        630,
        ""
      ],
      [
        631,
        "onError:"
      ],
      [
        632,
        "    return status;"
      ],
      [
        633,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_map_user_logical": {
    "fn": "do_map_user_logical",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 638,
    "endLine": 652,
    "sig": "static vip_status_e do_map_user_logical(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1235)"
    ],
    "callees": [
      "vipdrv_mem_map_userlogical",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1235)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1235)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1235)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1235)"
        }
      ],
      "targetLabel": "内部调用 → do_map_user_logical()"
    },
    "lines": [
      [
        638,
        "static vip_status_e do_map_user_logical(void* data)"
      ],
      [
        639,
        "{"
      ],
      [
        640,
        "    vipdrv_map_user_logical_t* map = (vipdrv_map_user_logical_t*)data;"
      ],
      [
        641,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        642,
        "    void* logical = VIP_NULL;"
      ],
      [
        643,
        ""
      ],
      [
        644,
        "    vipOnError(vipdrv_mem_map_userlogical(map->mem_id, &logical));"
      ],
      [
        645,
        "    map->logical = VIPDRV_PTR_TO_UINT64(logical);"
      ],
      [
        646,
        ""
      ],
      [
        647,
        "    PRINTK_I(\"map user logical=0x%\"PRIx64\", mem_id=0x%x\\n\", map->logical, map->mem_id);"
      ],
      [
        648,
        "    return status;"
      ],
      [
        649,
        "onError:"
      ],
      [
        650,
        "    PRINTK_E(\"map mem_id=0x%x user logical\\n\", map->mem_id);"
      ],
      [
        651,
        "    return status;"
      ],
      [
        652,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_unmap_user_logical": {
    "fn": "do_unmap_user_logical",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 657,
    "endLine": 668,
    "sig": "static vip_status_e do_unmap_user_logical(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1238)"
    ],
    "callees": [
      "vipdrv_mem_unmap_userlogical",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1238)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1238)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1238)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1238)"
        }
      ],
      "targetLabel": "内部调用 → do_unmap_user_logical()"
    },
    "lines": [
      [
        657,
        "static vip_status_e do_unmap_user_logical(void* data)"
      ],
      [
        658,
        "{"
      ],
      [
        659,
        "    vipdrv_unmap_user_logical_t* unmap = (vipdrv_unmap_user_logical_t*)data;"
      ],
      [
        660,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        661,
        ""
      ],
      [
        662,
        "    vipOnError(vipdrv_mem_unmap_userlogical(unmap->mem_id));"
      ],
      [
        663,
        ""
      ],
      [
        664,
        "    return status;"
      ],
      [
        665,
        "onError:"
      ],
      [
        666,
        "    PRINTK_E(\"unmap user logical mem_id=0x%x\\n\", unmap->mem_id);"
      ],
      [
        667,
        "    return status;"
      ],
      [
        668,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_wait_task": {
    "fn": "do_wait_task",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 670,
    "endLine": 683,
    "sig": "static vip_status_e do_wait_task(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1219)"
    ],
    "callees": [
      "vipdrv_task_desc_wait",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1219)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1219)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1219)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1219)"
        }
      ],
      "targetLabel": "内部调用 → do_wait_task()"
    },
    "lines": [
      [
        670,
        "static vip_status_e do_wait_task(void* data)"
      ],
      [
        671,
        "{"
      ],
      [
        672,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        673,
        "    vipdrv_wait_task_param_t* wait_para = (vipdrv_wait_task_param_t*)data;"
      ],
      [
        674,
        "    vipIsNULL(wait_para);"
      ],
      [
        675,
        ""
      ],
      [
        676,
        "    status = vipdrv_task_desc_wait(wait_para);"
      ],
      [
        677,
        "    if ((status != VIP_SUCCESS) && (status != VIP_ERROR_CANCELED) && (status != VIP_ERROR_NOT_FINISH)) {"
      ],
      [
        678,
        "        PRINTK_E(\"do cmd wait, status=%d.\\n\", status);"
      ],
      [
        679,
        "    }"
      ],
      [
        680,
        ""
      ],
      [
        681,
        "onError:"
      ],
      [
        682,
        "    return status;"
      ],
      [
        683,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_cancel_task": {
    "fn": "do_cancel_task",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 686,
    "endLine": 699,
    "sig": "static vip_status_e do_cancel_task(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1269)"
    ],
    "callees": [
      "vipdrv_task_tcb_cancel"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1269)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1269)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1269)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1269)"
        }
      ],
      "targetLabel": "内部调用 → do_cancel_task()"
    },
    "lines": [
      [
        686,
        "static vip_status_e do_cancel_task(void* data)"
      ],
      [
        687,
        "{"
      ],
      [
        688,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        689,
        "    vipdrv_cancel_task_param_t* cancel = (vipdrv_cancel_task_param_t*)data;"
      ],
      [
        690,
        "    vipIsNULL(cancel);"
      ],
      [
        691,
        ""
      ],
      [
        692,
        "    status = vipdrv_task_tcb_cancel(cancel);"
      ],
      [
        693,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        694,
        "        PRINTK_E(\"do cmd cancel, status=%d.\\n\", status);"
      ],
      [
        695,
        "    }"
      ],
      [
        696,
        ""
      ],
      [
        697,
        "onError:"
      ],
      [
        698,
        "    return status;"
      ],
      [
        699,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_submit_task": {
    "fn": "do_submit_task",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 702,
    "endLine": 716,
    "sig": "static vip_status_e do_submit_task(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1223)"
    ],
    "callees": [
      "vipdrv_task_desc_submit",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "userspace_to_kernel",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:vpm_run / CV",
      "summary": "vpm_run / model-hub → libta_runtime.so → libNBGlinker.so → libVIPhal.so → /dev/vipcore",
      "triggerSteps": [
        {
          "lbl": "U1: vpm_run / model-hub",
          "depth": 0,
          "loc": "vpm_run/vpm_run.c · model-hub/src/hal/ea65xx_runtime.cpp:56",
          "desc": "用户态推理程序发起 NPU 加载或推理。"
        },
        {
          "lbl": "U2: viphal_os_init/call_drv",
          "depth": 1,
          "loc": "vip_hal/src/os/linux/vip_hal_os.c:78,229",
          "desc": "libVIPhal.so 执行 open(\"/dev/vipcore\") / ioctl(VIPDRV_IOCTL) 陷入内核。"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nCV推理入口",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "ta_runtime 加载 .nb 模型并调 NBG 接口"
        },
        {
          "shortName": "libNBGlinker.so\nvip_create/run",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 VPMN 与分段调用 libVIPhal"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "open/ioctl(\"/dev/vipcore\") 用户态唯一核外通信库"
        }
      ],
      "targetLabel": "syscall → do_submit_task()"
    },
    "lines": [
      [
        702,
        "static vip_status_e do_submit_task(void* data)"
      ],
      [
        703,
        "{"
      ],
      [
        704,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        705,
        "    vipdrv_submit_task_param_t* sbmt_para = (vipdrv_submit_task_param_t*)data;"
      ],
      [
        706,
        "    vipIsNULL(sbmt_para);"
      ],
      [
        707,
        ""
      ],
      [
        708,
        "    status = vipdrv_task_desc_submit(sbmt_para);"
      ],
      [
        709,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        710,
        "        PRINTK_E(\"do cmd submit status=%d.\\n\", status);"
      ],
      [
        711,
        "        vipGoOnError(status);"
      ],
      [
        712,
        "    }"
      ],
      [
        713,
        ""
      ],
      [
        714,
        "onError:"
      ],
      [
        715,
        "    return status;"
      ],
      [
        716,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_query_database": {
    "fn": "do_query_database",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 721,
    "endLine": 772,
    "sig": "static vip_status_e do_query_database(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1242)"
    ],
    "callees": [
      "vipdrv_get_context",
      "vipdrv_os_lock_mutex",
      "vipdrv_drv_get_hardware_info",
      "vipdrv_os_unlock_mutex",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1242)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1242)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1242)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1242)"
        }
      ],
      "targetLabel": "内部调用 → do_query_database()"
    },
    "lines": [
      [
        721,
        "static vip_status_e do_query_database(void* data)"
      ],
      [
        722,
        "{"
      ],
      [
        723,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        724,
        "    vip_uint32_t i = 0;"
      ],
      [
        725,
        "    vipdrv_device_t* device = VIP_NULL;"
      ],
      [
        726,
        "    vipdrv_hardware_info_t hw_info = {0};"
      ],
      [
        727,
        "    vipdrv_query_database_t* database = (vipdrv_query_database_t*)data;"
      ],
      [
        728,
        "    vipdrv_context_t* context = (vipdrv_context_t*)vipdrv_get_context(VIPDRV_CONTEXT_PROP_ALL);"
      ],
      [
        729,
        ""
      ],
      [
        730,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        731,
        "    if (context->initialize_mutex != VIP_NULL) {"
      ],
      [
        732,
        "        vipdrv_os_lock_mutex(context->initialize_mutex);"
      ],
      [
        733,
        "    }"
      ],
      [
        734,
        "#endif"
      ],
      [
        735,
        ""
      ],
      [
        736,
        "    if (context->initialize > 0) {"
      ],
      [
        737,
        "        status = vipdrv_drv_get_hardware_info(&hw_info);"
      ],
      [
        738,
        "        if (status != VIP_SUCCESS) {"
      ],
      [
        739,
        "            PRINTK_E(\"get hardware information, status=%d.\\n\", status);"
      ],
      [
        740,
        "            vipGoOnError(status);"
      ],
      [
        741,
        "        }"
      ],
      [
        742,
        "        for (i = 0; i < hw_info.device_count; i++) {"
      ],
      [
        743,
        "            device = &context->device[i];"
      ],
      [
        744,
        "            database->hw_cid[i] = device->chip_cid;"
      ],
      [
        745,
        "            database->hw_type[i] = device->hw_type;"
      ],
      [
        746,
        "        }"
      ],
      [
        747,
        "        database->device_count = context->device_count;"
      ],
      [
        748,
        "#if vpmdENABLE_SYS_MEMORY_HEAP"
      ],
      [
        749,
        "        database->sys_heap_size = context->sys_heap_size;"
      ],
      [
        750,
        "#endif"
      ],
      [
        751,
        "#if vpmdENABLE_BW_PROFILING"
      ],
      [
        752,
        "        database->func_config.enable_bw_profile = context->func_config.enable_bw_profile;"
      ],
      [
        753,
        "#endif"
      ],
      [
        754,
        "#if vpmdENABLE_CNN_PROFILING"
      ],
      [
        755,
        "        database->func_config.enable_cnn_profile = context->func_config.enable_cnn_profile;"
      ],
      [
        756,
        "#endif"
      ],
      [
        757,
        "        database->func_config.enable_hal_capture = context->func_config.enable_hal_capture;"
      ],
      [
        758,
        "        database->func_config.enable_hang_capture = context->func_config.enable_hang_capture;"
      ],
      [
        759,
        "        database->func_config.log_level = context->func_config.log_level;"
      ],
      [
        760,
        "    } else {"
      ],
      [
        761,
        "        PRINTK_E(\"query databse, please call do init first\\n\");"
      ],
      [
        762,
        "        status = VIP_ERROR_IO;"
      ],
      [
        763,
        "    }"
      ],
      [
        764,
        ""
      ],
      [
        765,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        766,
        "    if (context->initialize_mutex != VIP_NULL) {"
      ],
      [
        767,
        "        vipdrv_os_unlock_mutex(context->initialize_mutex);"
      ],
      [
        768,
        "    }"
      ],
      [
        769,
        "#endif"
      ],
      [
        770,
        "onError:"
      ],
      [
        771,
        "    return status;"
      ],
      [
        772,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_query_driver_status": {
    "fn": "do_query_driver_status",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 777,
    "endLine": 808,
    "sig": "static vip_status_e do_query_driver_status(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1246)"
    ],
    "callees": [
      "vipdrv_get_context",
      "vipdrv_os_lock_mutex",
      "vipdrv_get_device",
      "vipdrv_os_unlock_mutex"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1246)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1246)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1246)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1246)"
        }
      ],
      "targetLabel": "内部调用 → do_query_driver_status()"
    },
    "lines": [
      [
        777,
        "static vip_status_e do_query_driver_status(void* data)"
      ],
      [
        778,
        "{"
      ],
      [
        779,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        780,
        "    vipdrv_device_t* device = VIP_NULL;"
      ],
      [
        781,
        "    vipdrv_query_driver_status_t* drv_status = (vipdrv_query_driver_status_t*)data;"
      ],
      [
        782,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        783,
        "    vipdrv_context_t* context = (vipdrv_context_t*)vipdrv_get_context(VIPDRV_CONTEXT_PROP_ALL);"
      ],
      [
        784,
        "#endif"
      ],
      [
        785,
        "    vipIsNULL(drv_status);"
      ],
      [
        786,
        ""
      ],
      [
        787,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        788,
        "    if (context->initialize_mutex != VIP_NULL) {"
      ],
      [
        789,
        "        vipdrv_os_lock_mutex(context->initialize_mutex);"
      ],
      [
        790,
        "    }"
      ],
      [
        791,
        "#endif"
      ],
      [
        792,
        "    device = vipdrv_get_device(drv_status->device_index);"
      ],
      [
        793,
        "    vipIsNULL(device);"
      ],
      [
        794,
        "    drv_status->commit_count = device->hardware[0].user_submit_count;"
      ],
      [
        795,
        ""
      ],
      [
        796,
        "    /* for saving initialize command into capture file */"
      ],
      [
        797,
        "    drv_status->init_cmd_physical = device->init_command.physical;"
      ],
      [
        798,
        "    drv_status->init_cmd_size = device->init_command_size;"
      ],
      [
        799,
        "    drv_status->init_cmd_handle = device->init_command.mem_id;"
      ],
      [
        800,
        ""
      ],
      [
        801,
        "onError:"
      ],
      [
        802,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        803,
        "    if (context->initialize_mutex != VIP_NULL) {"
      ],
      [
        804,
        "        vipdrv_os_unlock_mutex(context->initialize_mutex);"
      ],
      [
        805,
        "    }"
      ],
      [
        806,
        "#endif"
      ],
      [
        807,
        "    return status;"
      ],
      [
        808,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_query_device_info": {
    "fn": "do_query_device_info",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 810,
    "endLine": 843,
    "sig": "static vip_status_e do_query_device_info(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1250)"
    ],
    "callees": [
      "vipdrv_get_context",
      "vipdrv_get_device",
      "vipdrv_drv_get_hardware_info",
      "vipdrv_os_snprint",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1250)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1250)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1250)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1250)"
        }
      ],
      "targetLabel": "内部调用 → do_query_device_info()"
    },
    "lines": [
      [
        810,
        "static vip_status_e do_query_device_info(void* data)"
      ],
      [
        811,
        "{"
      ],
      [
        812,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        813,
        "    vip_uint32_t iter1 = 0;"
      ],
      [
        814,
        "    vipdrv_hardware_info_t hw_info = {0};"
      ],
      [
        815,
        "    vipdrv_device_info_t* drv_dev_info = VIP_NULL;"
      ],
      [
        816,
        "    vipdrv_context_t* context = (vipdrv_context_t*)vipdrv_get_context(VIPDRV_CONTEXT_PROP_ALL);"
      ],
      [
        817,
        "    vipdrv_query_device_info_t* query_dev_info = (vipdrv_query_device_info_t*)data;"
      ],
      [
        818,
        "    vipdrv_device_t* device = vipdrv_get_device(query_dev_info->device_index);"
      ],
      [
        819,
        "    vipAssert(VIP_NULL != device, \"device is null\");"
      ],
      [
        820,
        ""
      ],
      [
        821,
        "    query_dev_info->share_mem_device_vis = device->share_mem_device_vis;"
      ],
      [
        822,
        "    query_dev_info->core_count = device->hardware_count;"
      ],
      [
        823,
        "    for (iter1 = 0; iter1 < query_dev_info->core_count; iter1++) {"
      ],
      [
        824,
        "        vipdrv_hardware_t* hardware = &device->hardware[iter1];"
      ],
      [
        825,
        "        query_dev_info->core_id[iter1] = hardware->core_id;"
      ],
      [
        826,
        "    }"
      ],
      [
        827,
        ""
      ],
      [
        828,
        "    status = vipdrv_drv_get_hardware_info(&hw_info);"
      ],
      [
        829,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        830,
        "        PRINTK_E(\"get hardware information, status=%d.\\n\", status);"
      ],
      [
        831,
        "        vipGoOnError(status);"
      ],
      [
        832,
        "    }"
      ],
      [
        833,
        "    drv_dev_info = &hw_info.device_info[query_dev_info->device_index];"
      ],
      [
        834,
        "    query_dev_info->vip_sram_base = context->vip_sram_address;"
      ],
      [
        835,
        "    query_dev_info->vip_sram_size[0] = context->vip_sram_size[0];"
      ],
      [
        836,
        "    query_dev_info->axi_sram_base = context->axi_sram_address;"
      ],
      [
        837,
        "    query_dev_info->axi_sram_size = drv_dev_info->axi_sram_size[0];"
      ],
      [
        838,
        "    query_dev_info->l2_sram_base = drv_dev_info->l2_sram_base;"
      ],
      [
        839,
        "    query_dev_info->l2_sram_size = drv_dev_info->l2_sram_size;"
      ],
      [
        840,
        ""
      ],
      [
        841,
        "onError:"
      ],
      [
        842,
        "    return status;"
      ],
      [
        843,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_flush_cache": {
    "fn": "do_flush_cache",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 849,
    "endLine": 865,
    "sig": "static vip_status_e do_flush_cache(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1275)"
    ],
    "callees": [
      "vipdrv_mem_flush_cache"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1275)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1275)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1275)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1275)"
        }
      ],
      "targetLabel": "内部调用 → do_flush_cache()"
    },
    "lines": [
      [
        849,
        "static vip_status_e do_flush_cache(void* data)"
      ],
      [
        850,
        "{"
      ],
      [
        851,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        852,
        "    vipdrv_operate_cache_t* operate = (vipdrv_operate_cache_t*)data;"
      ],
      [
        853,
        ""
      ],
      [
        854,
        "    if (VIP_NULL == operate) {"
      ],
      [
        855,
        "        PRINTK_E(\"flush cache, parameter is NULL\\n\");"
      ],
      [
        856,
        "        return VIP_ERROR_FAILURE;"
      ],
      [
        857,
        "    }"
      ],
      [
        858,
        ""
      ],
      [
        859,
        "    vipOnError(vipdrv_mem_flush_cache(operate->mem_id, operate->type));"
      ],
      [
        860,
        "    return status;"
      ],
      [
        861,
        ""
      ],
      [
        862,
        "onError:"
      ],
      [
        863,
        "    PRINTK_E(\"do flush cache. mem_id=0x%x, type=%d\\n\", operate->mem_id, operate->type);"
      ],
      [
        864,
        "    return status;"
      ],
      [
        865,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_wrap_user_physical": {
    "fn": "do_wrap_user_physical",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 868,
    "endLine": 904,
    "sig": "static vip_status_e do_wrap_user_physical(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1254)"
    ],
    "callees": [
      "vipdrv_get_device",
      "gen_mmu_id",
      "vipdrv_os_get_pid",
      "vipdrv_mem_wrap_userphysical",
      "vipdrv_os_snprint",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1254)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1254)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1254)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1254)"
        }
      ],
      "targetLabel": "内部调用 → do_wrap_user_physical()"
    },
    "lines": [
      [
        868,
        "static vip_status_e do_wrap_user_physical(void* data)"
      ],
      [
        869,
        "{"
      ],
      [
        870,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        871,
        ""
      ],
      [
        872,
        "    vipdrv_wrap_user_physical_t* memory = (vipdrv_wrap_user_physical_t*)data;"
      ],
      [
        873,
        "    vip_uint32_t mem_id = 0;"
      ],
      [
        874,
        "    vipdrv_mmu_id_t mmu_id = {0};"
      ],
      [
        875,
        ""
      ],
      [
        876,
        "#if vpmdENABLE_MMU"
      ],
      [
        877,
        "    {"
      ],
      [
        878,
        "        vipdrv_device_t* device = vipdrv_get_device(memory->device_index);"
      ],
      [
        879,
        "        vipAssert(VIP_NULL != device, \"device is null\");"
      ],
      [
        880,
        "        mmu_id = gen_mmu_id(vipdrv_os_get_pid(), 0, device->mem_prop->index);"
      ],
      [
        881,
        "    }"
      ],
      [
        882,
        "#else"
      ],
      [
        883,
        "    mmu_id = gen_mmu_id(vipdrv_os_get_pid(), 0, 0);"
      ],
      [
        884,
        "#endif"
      ],
      [
        885,
        ""
      ],
      [
        886,
        "    memory->mem_id = 0;"
      ],
      [
        887,
        "    status = vipdrv_mem_wrap_userphysical(memory->physical_table, memory->size_table, memory->physical_num,"
      ],
      [
        888,
        "                                          memory->alloc_flag, memory->memory_type, mmu_id, memory->device_vis,"
      ],
      [
        889,
        "                                          &memory->virtual_addr, (void**)&memory->logical, &mem_id);"
      ],
      [
        890,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        891,
        "        PRINTK_E(\"wrap user physical dev_idx=%d dev_vis=0x%\"PRIx64\" memory_type=0x%x status=%d\\n\","
      ],
      [
        892,
        "                 memory->device_index, memory->device_vis, memory->memory_type, status);"
      ],
      [
        893,
        "        vipGoOnError(VIP_ERROR_FAILURE);"
      ],
      [
        894,
        "    }"
      ],
      [
        895,
        ""
      ],
      [
        896,
        "    PRINTK_D(\"wrap user physical, physical[0]=0x%\"PRIx64\", physical number=%d, \""
      ],
      [
        897,
        "             \"visibility=0x%\"PRIx64\", virtual=0x%\"PRIx64\", mem_id=0x%x\\n\","
      ],
      [
        898,
        "             memory->physical_table[0], memory->physical_num, memory->device_vis, memory->virtual_addr,"
      ],
      [
        899,
        "             mem_id);"
      ],
      [
        900,
        ""
      ],
      [
        901,
        "    memory->mem_id = mem_id;"
      ],
      [
        902,
        "onError:"
      ],
      [
        903,
        "    return status;"
      ],
      [
        904,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_wrap_user_memory": {
    "fn": "do_wrap_user_memory",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 909,
    "endLine": 944,
    "sig": "static vip_status_e do_wrap_user_memory(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1258)"
    ],
    "callees": [
      "vipdrv_get_device",
      "gen_mmu_id",
      "vipdrv_os_get_pid",
      "vipdrv_mem_wrap_usermemory",
      "vipdrv_os_snprint",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1258)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1258)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1258)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1258)"
        }
      ],
      "targetLabel": "内部调用 → do_wrap_user_memory()"
    },
    "lines": [
      [
        909,
        "static vip_status_e do_wrap_user_memory(void* data)"
      ],
      [
        910,
        "{"
      ],
      [
        911,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        912,
        ""
      ],
      [
        913,
        "    vipdrv_wrap_user_memory_t* memory = (vipdrv_wrap_user_memory_t*)data;"
      ],
      [
        914,
        "    vip_uint32_t mem_id = 0;"
      ],
      [
        915,
        "    vipdrv_mmu_id_t mmu_id = {0};"
      ],
      [
        916,
        ""
      ],
      [
        917,
        "#if vpmdENABLE_MMU"
      ],
      [
        918,
        "    {"
      ],
      [
        919,
        "        vipdrv_device_t* device = vipdrv_get_device(memory->device_index);"
      ],
      [
        920,
        "        vipAssert(VIP_NULL != device, \"device is null\");"
      ],
      [
        921,
        "        mmu_id = gen_mmu_id(vipdrv_os_get_pid(), 0, device->mem_prop->index);"
      ],
      [
        922,
        "    }"
      ],
      [
        923,
        "#else"
      ],
      [
        924,
        "    mmu_id = gen_mmu_id(vipdrv_os_get_pid(), 0, 0);"
      ],
      [
        925,
        "#endif"
      ],
      [
        926,
        ""
      ],
      [
        927,
        "    memory->mem_id = 0;"
      ],
      [
        928,
        "    status = vipdrv_mem_wrap_usermemory(VIPDRV_UINT64_TO_PTR(memory->logical), memory->size,"
      ],
      [
        929,
        "                                        memory->memory_type, mmu_id, memory->device_vis,"
      ],
      [
        930,
        "                                        &memory->virtual_addr, &mem_id);"
      ],
      [
        931,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        932,
        "        PRINTK_E(\"wrap user memory, status=%d\\n\", status);"
      ],
      [
        933,
        "        vipGoOnError(VIP_ERROR_FAILURE);"
      ],
      [
        934,
        "    }"
      ],
      [
        935,
        ""
      ],
      [
        936,
        "    PRINTK_D(\"wrap user memory, logical=0x%\"PRIx64\", visibility=0x%\"PRIx64\", size=0x%08x, \""
      ],
      [
        937,
        "             \"virtual=0x%08x, mem_id=0x%x\\n\","
      ],
      [
        938,
        "             memory->logical, memory->size, memory->virtual_addr, mem_id);"
      ],
      [
        939,
        ""
      ],
      [
        940,
        "    memory->mem_id = mem_id;"
      ],
      [
        941,
        ""
      ],
      [
        942,
        "onError:"
      ],
      [
        943,
        "    return status;"
      ],
      [
        944,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_wrap_user_fd": {
    "fn": "do_wrap_user_fd",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 951,
    "endLine": 989,
    "sig": "static vip_status_e do_wrap_user_fd(void* data)",
    "params": [
      {
        "name": "vipdrv_video_mem_handle_t",
        "type": "struct/ctx",
        "val": "L970 vipdrv_mem_wrap_userfd → dma_buf_get(4) + 40VA STLB",
        "note": "导入外部进程 dma_buf fd：dma_buf_get(fd) 提取 sg_table 并填入 40VA STLB，存入 mem_database 返回 mem_id！",
        "structId": "vipdrv_video_mem_handle_t"
      }
    ],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1281)"
    ],
    "callees": [
      "vipdrv_get_device",
      "gen_mmu_id",
      "vipdrv_os_get_pid",
      "vipdrv_mem_wrap_userfd",
      "vipdrv_os_snprint",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "userspace_to_kernel",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:vpm_run / CV",
      "summary": "vpm_run / model-hub → libta_runtime.so → libNBGlinker.so → libVIPhal.so → /dev/vipcore",
      "triggerSteps": [
        {
          "lbl": "U1: vpm_run / model-hub",
          "depth": 0,
          "loc": "vpm_run/vpm_run.c · model-hub/src/hal/ea65xx_runtime.cpp:56",
          "desc": "用户态推理程序发起 NPU 加载或推理。"
        },
        {
          "lbl": "U2: viphal_os_init/call_drv",
          "depth": 1,
          "loc": "vip_hal/src/os/linux/vip_hal_os.c:78,229",
          "desc": "libVIPhal.so 执行 open(\"/dev/vipcore\") / ioctl(VIPDRV_IOCTL) 陷入内核。"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nCV推理入口",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "ta_runtime 加载 .nb 模型并调 NBG 接口"
        },
        {
          "shortName": "libNBGlinker.so\nvip_create/run",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 VPMN 与分段调用 libVIPhal"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "open/ioctl(\"/dev/vipcore\") 用户态唯一核外通信库"
        }
      ],
      "targetLabel": "syscall → do_wrap_user_fd()"
    },
    "lines": [
      [
        951,
        "static vip_status_e do_wrap_user_fd(void* data)"
      ],
      [
        952,
        "{"
      ],
      [
        953,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        954,
        "    vipdrv_wrap_user_fd_t* memory = (vipdrv_wrap_user_fd_t*)data;"
      ],
      [
        955,
        "    vip_uint8_t* logical = VIP_NULL;"
      ],
      [
        956,
        "    vip_uint32_t mem_id = 0;"
      ],
      [
        957,
        "    vipdrv_mmu_id_t mmu_id = {0};"
      ],
      [
        958,
        ""
      ],
      [
        959,
        "#if vpmdENABLE_MMU"
      ],
      [
        960,
        "    {"
      ],
      [
        961,
        "        vipdrv_device_t* device = vipdrv_get_device(memory->device_index);"
      ],
      [
        962,
        "        vipAssert(VIP_NULL != device, \"device is null\");"
      ],
      [
        963,
        "        mmu_id = gen_mmu_id(vipdrv_os_get_pid(), 0, device->mem_prop->index);"
      ],
      [
        964,
        "    }"
      ],
      [
        965,
        "#else"
      ],
      [
        966,
        "    mmu_id = gen_mmu_id(vipdrv_os_get_pid(), 0, 0);"
      ],
      [
        967,
        "#endif"
      ],
      [
        968,
        ""
      ],
      [
        969,
        "    memory->mem_id = 0;"
      ],
      [
        970,
        "    status = vipdrv_mem_wrap_userfd(memory->fd, memory->size, memory->memory_type, mmu_id, memory->device_vis,"
      ],
      [
        971,
        "                                    &memory->virtual_addr, &logical, &mem_id);"
      ],
      [
        972,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        973,
        "        PRINTK_D(\"wrap user fd=%d, size=0x%08x, dev_idx=%d, dev_vis=0x%\"PRIx64\"\\n\", memory->fd,"
      ],
      [
        974,
        "                 memory->size, memory->device_index, memory->device_vis);"
      ],
      [
        975,
        ""
      ],
      [
        976,
        "        vipGoOnError(VIP_ERROR_FAILURE);"
      ],
      [
        977,
        "    }"
      ],
      [
        978,
        ""
      ],
      [
        979,
        "    PRINTK_D(\"wrap user fd=%d, size=0x%08x, type=0x%x dev_idx=%d, dev_vis=0x%\" PRIx64"
      ],
      [
        980,
        "             \", virtual=0x%08x, mem_id=0x%x\\n\","
      ],
      [
        981,
        "             memory->fd, memory->size, memory->memory_type, memory->device_index, memory->device_vis,"
      ],
      [
        982,
        "             memory->virtual_addr, mem_id);"
      ],
      [
        983,
        ""
      ],
      [
        984,
        "    memory->mem_id = mem_id;"
      ],
      [
        985,
        "    memory->logical = VIPDRV_PTR_TO_UINT64(logical);"
      ],
      [
        986,
        ""
      ],
      [
        987,
        "onError:"
      ],
      [
        988,
        "    return status;"
      ],
      [
        989,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_query_profiling": {
    "fn": "do_query_profiling",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 993,
    "endLine": 1006,
    "sig": "static vip_status_e do_query_profiling(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1287)"
    ],
    "callees": [
      "vipdrv_task_profile_query"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1287)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1287)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1287)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1287)"
        }
      ],
      "targetLabel": "内部调用 → do_query_profiling()"
    },
    "lines": [
      [
        993,
        "static vip_status_e do_query_profiling(void* data)"
      ],
      [
        994,
        "{"
      ],
      [
        995,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        996,
        "    vipdrv_query_profiling_t* profiling = (vipdrv_query_profiling_t*)data;"
      ],
      [
        997,
        "    vipIsNULL(data);"
      ],
      [
        998,
        ""
      ],
      [
        999,
        "    status = vipdrv_task_profile_query(profiling);"
      ],
      [
        1000,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        1001,
        "        PRINTK_E(\"query profiling status=%d\\n\", status);"
      ],
      [
        1002,
        "    }"
      ],
      [
        1003,
        ""
      ],
      [
        1004,
        "onError:"
      ],
      [
        1005,
        "    return status;"
      ],
      [
        1006,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_query_mmu_info": {
    "fn": "do_query_mmu_info",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 1010,
    "endLine": 1022,
    "sig": "static vip_status_e do_query_mmu_info(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1297)"
    ],
    "callees": [
      "vipdrv_mmu_query_mmu_info"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1297)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1297)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1297)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1297)"
        }
      ],
      "targetLabel": "内部调用 → do_query_mmu_info()"
    },
    "lines": [
      [
        1010,
        "static vip_status_e do_query_mmu_info(void* data)"
      ],
      [
        1011,
        "{"
      ],
      [
        1012,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1013,
        "    vipdrv_query_mmu_info_t* info = (vipdrv_query_mmu_info_t*)data;"
      ],
      [
        1014,
        ""
      ],
      [
        1015,
        "    vipIsNULL(data);"
      ],
      [
        1016,
        "    vipOnError(vipdrv_mmu_query_mmu_info(info));"
      ],
      [
        1017,
        ""
      ],
      [
        1018,
        "    return status;"
      ],
      [
        1019,
        "onError:"
      ],
      [
        1020,
        "    PRINTK_E(\"get mmu info\\n\");"
      ],
      [
        1021,
        "    return status;"
      ],
      [
        1022,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_power_management": {
    "fn": "do_power_management",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 1029,
    "endLine": 1052,
    "sig": "static vip_status_e do_power_management(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1292)"
    ],
    "callees": [
      "vipdrv_get_device",
      "vipdrv_pm_power_management",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1292)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1292)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1292)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1292)"
        }
      ],
      "targetLabel": "内部调用 → do_power_management()"
    },
    "lines": [
      [
        1029,
        "static vip_status_e do_power_management(void* data)"
      ],
      [
        1030,
        "{"
      ],
      [
        1031,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1032,
        "    vipdrv_device_t* device = VIP_NULL;"
      ],
      [
        1033,
        "    vipdrv_power_management_t* power = (vipdrv_power_management_t*)data;"
      ],
      [
        1034,
        "    vipIsNULL(power);"
      ],
      [
        1035,
        ""
      ],
      [
        1036,
        "    device = vipdrv_get_device(power->device_index);"
      ],
      [
        1037,
        "    vipIsNULL(device);"
      ],
      [
        1038,
        ""
      ],
      [
        1039,
        "#if vpmdENABLE_POWER_MANAGEMENT"
      ],
      [
        1040,
        "    VIPDRV_LOOP_HARDWARE_IN_DEVICE_START(device)"
      ],
      [
        1041,
        "    status |= vipdrv_pm_power_management(hw, power);"
      ],
      [
        1042,
        "    VIPDRV_LOOP_HARDWARE_IN_DEVICE_END"
      ],
      [
        1043,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        1044,
        "        PRINTK_E(\"set power management device%d.\\n\", power->device_index);"
      ],
      [
        1045,
        "    }"
      ],
      [
        1046,
        "#else"
      ],
      [
        1047,
        "    status = VIP_ERROR_NOT_SUPPORTED;"
      ],
      [
        1048,
        "    PRINTK_E(\"power management is disabled.\\n\");"
      ],
      [
        1049,
        "#endif"
      ],
      [
        1050,
        "onError:"
      ],
      [
        1051,
        "    return status;"
      ],
      [
        1052,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_query_register_dump": {
    "fn": "do_query_register_dump",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 1055,
    "endLine": 1071,
    "sig": "static vip_status_e do_query_register_dump(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1302)"
    ],
    "callees": [
      "vipdrv_get_context",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1302)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1302)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1302)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1302)"
        }
      ],
      "targetLabel": "内部调用 → do_query_register_dump()"
    },
    "lines": [
      [
        1055,
        "static vip_status_e do_query_register_dump(void* data)"
      ],
      [
        1056,
        "{"
      ],
      [
        1057,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1058,
        "    vipdrv_query_register_dump_t* info = (vipdrv_query_register_dump_t*)data;"
      ],
      [
        1059,
        "    vipdrv_context_t* context = (vipdrv_context_t*)vipdrv_get_context(VIPDRV_CONTEXT_PROP_ALL);"
      ],
      [
        1060,
        "    vipIsNULL(info);"
      ],
      [
        1061,
        ""
      ],
      [
        1062,
        "    info->physical = context->register_dump_buffer.physical;"
      ],
      [
        1063,
        "    info->count = context->register_dump_count;"
      ],
      [
        1064,
        "    info->mem_id = context->register_dump_buffer.mem_id;"
      ],
      [
        1065,
        ""
      ],
      [
        1066,
        "    PRINTK_D(\"register dump in vip-drv: mem_id=0x%x, physical=0x%x, count=0x%x.\\n\", info->mem_id,"
      ],
      [
        1067,
        "             info->physical, info->count);"
      ],
      [
        1068,
        ""
      ],
      [
        1069,
        "onError:"
      ],
      [
        1070,
        "    return status;"
      ],
      [
        1071,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_create_task": {
    "fn": "do_create_task",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 1074,
    "endLine": 1083,
    "sig": "static vip_status_e do_create_task(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1306)"
    ],
    "callees": [
      "vipdrv_task_desc_create"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1306)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1306)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1306)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1306)"
        }
      ],
      "targetLabel": "内部调用 → do_create_task()"
    },
    "lines": [
      [
        1074,
        "static vip_status_e do_create_task(void* data)"
      ],
      [
        1075,
        "{"
      ],
      [
        1076,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1077,
        "    vipdrv_create_task_param_t* pram = (vipdrv_create_task_param_t*)data;"
      ],
      [
        1078,
        "    vipIsNULL(pram);"
      ],
      [
        1079,
        ""
      ],
      [
        1080,
        "    status = vipdrv_task_desc_create(pram);"
      ],
      [
        1081,
        "onError:"
      ],
      [
        1082,
        "    return status;"
      ],
      [
        1083,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_set_task_property": {
    "fn": "do_set_task_property",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 1085,
    "endLine": 1094,
    "sig": "static vip_status_e do_set_task_property(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1309)"
    ],
    "callees": [
      "vipdrv_task_desc_set_property"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1309)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1309)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1309)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1309)"
        }
      ],
      "targetLabel": "内部调用 → do_set_task_property()"
    },
    "lines": [
      [
        1085,
        "static vip_status_e do_set_task_property(void* data)"
      ],
      [
        1086,
        "{"
      ],
      [
        1087,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1088,
        "    vipdrv_set_task_property_t* task_property = (vipdrv_set_task_property_t*)data;"
      ],
      [
        1089,
        "    vipIsNULL(task_property);"
      ],
      [
        1090,
        ""
      ],
      [
        1091,
        "    status = vipdrv_task_desc_set_property(task_property);"
      ],
      [
        1092,
        "onError:"
      ],
      [
        1093,
        "    return status;"
      ],
      [
        1094,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_destroy_task": {
    "fn": "do_destroy_task",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 1096,
    "endLine": 1106,
    "sig": "static vip_status_e do_destroy_task(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1312)"
    ],
    "callees": [
      "vipdrv_task_desc_destroy"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1312)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1312)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1312)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1312)"
        }
      ],
      "targetLabel": "内部调用 → do_destroy_task()"
    },
    "lines": [
      [
        1096,
        "static vip_status_e do_destroy_task(void* data)"
      ],
      [
        1097,
        "{"
      ],
      [
        1098,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1099,
        "    vipdrv_destroy_task_param_t* param = (vipdrv_destroy_task_param_t*)data;"
      ],
      [
        1100,
        "    vipIsNULL(param);"
      ],
      [
        1101,
        ""
      ],
      [
        1102,
        "    status = vipdrv_task_desc_destroy(param);"
      ],
      [
        1103,
        ""
      ],
      [
        1104,
        "onError:"
      ],
      [
        1105,
        "    return status;"
      ],
      [
        1106,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:do_query_task": {
    "fn": "do_query_task",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 1108,
    "endLine": 1118,
    "sig": "static vip_status_e do_query_task(void* data)",
    "params": [],
    "callers": [
      "vipdrv_interface_call (vip_drv_interface.c:1315)"
    ],
    "callees": [
      "vipdrv_task_desc_query"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_interface_call (vip_drv_interface.c:1315)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_interface_call (vip_drv_interface.c:1315)",
          "depth": 0,
          "loc": "vipdrv_interface_call (vip_drv_interface.c:1315)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_interface_call (vip_drv_interface.c:1315)"
        }
      ],
      "targetLabel": "内部调用 → do_query_task()"
    },
    "lines": [
      [
        1108,
        "static vip_status_e do_query_task(void* data)"
      ],
      [
        1109,
        "{"
      ],
      [
        1110,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1111,
        "    vipdrv_query_task_param_t* param = (vipdrv_query_task_param_t*)data;"
      ],
      [
        1112,
        "    vipIsNULL(param);"
      ],
      [
        1113,
        ""
      ],
      [
        1114,
        "    status = vipdrv_task_desc_query(param);"
      ],
      [
        1115,
        ""
      ],
      [
        1116,
        "onError:"
      ],
      [
        1117,
        "    return status;"
      ],
      [
        1118,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:vipdrv_destroy": {
    "fn": "vipdrv_destroy",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 1126,
    "endLine": 1177,
    "sig": "vip_status_e vipdrv_destroy(void)",
    "params": [],
    "callers": [
      "drv_release (vip_drv_vipcore_device.c:234)",
      "vip_debugfs_register_rw_write (vip_drv_os_debug.c:2425)",
      "vipdrv_vipfreq_show (vip_drv_os_debug.c:430)",
      "vipdrv_vipinfo_show (vip_drv_os_debug.c:320)"
    ],
    "callees": [
      "vipdrv_os_get_pid",
      "vipdrv_get_context",
      "vipdrv_os_lock_mutex",
      "vipdrv_hashmap_get_by_handle",
      "vipdrv_hashmap_unuse",
      "vipdrv_os_unlock_mutex",
      "vipdrv_os_delay",
      "vipdrv_task_desc_force_destroy",
      "vipdrv_mem_force_free_videomemory",
      "vipdrv_os_get_tid",
      "do_destroy",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: drv_release (vip_drv_vipcore_device.c:234), vip_debugfs_register_rw_write (vip_drv_os_debug.c:2425), vipdrv_vipfreq_show (vip_drv_os_debug.c:430)",
      "triggerSteps": [
        {
          "lbl": "K1: drv_release (vip_drv_vipcore_device.c:234)",
          "depth": 0,
          "loc": "drv_release (vip_drv_vipcore_device.c:234)",
          "desc": "Code-Graph 实证内核调用方 drv_release (vip_drv_vipcore_device.c:234)"
        },
        {
          "lbl": "K2: vip_debugfs_register_rw_write (vip_drv_os_debug.c:2425)",
          "depth": 1,
          "loc": "vip_debugfs_register_rw_write (vip_drv_os_debug.c:2425)",
          "desc": "Code-Graph 实证内核调用方 vip_debugfs_register_rw_write (vip_drv_os_debug.c:2425)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_destroy()"
    },
    "lines": [
      [
        1126,
        "vip_status_e vipdrv_destroy(void)"
      ],
      [
        1127,
        "{"
      ],
      [
        1128,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1129,
        "    vip_uint32_t process_id = vipdrv_os_get_pid();"
      ],
      [
        1130,
        "    vip_bool_e need_destroy = vip_false_e;"
      ],
      [
        1131,
        "    vip_uint32_t i = 0;"
      ],
      [
        1132,
        "    vipdrv_context_t* context = (vipdrv_context_t*)vipdrv_get_context(VIPDRV_CONTEXT_PROP_ALL);"
      ],
      [
        1133,
        ""
      ],
      [
        1134,
        "    /* destroy resource */"
      ],
      [
        1135,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        1136,
        "#if defined(LINUX)"
      ],
      [
        1137,
        "    mutex_lock(&kinit_mutex);"
      ],
      [
        1138,
        "#endif"
      ],
      [
        1139,
        "    if (context->initialize_mutex != VIP_NULL) {"
      ],
      [
        1140,
        "        vipdrv_os_lock_mutex(context->initialize_mutex);"
      ],
      [
        1141,
        "    }"
      ],
      [
        1142,
        "#endif"
      ],
      [
        1143,
        "    if (context->initialize > 0) {"
      ],
      [
        1144,
        "        vipdrv_hashmap_get_by_handle(&context->process_id, (vip_uint64_t)process_id, &i, VIP_NULL);"
      ],
      [
        1145,
        "        if (0 == i) {"
      ],
      [
        1146,
        "            need_destroy = vip_false_e;"
      ],
      [
        1147,
        "        } else {"
      ],
      [
        1148,
        "            need_destroy = vip_true_e;"
      ],
      [
        1149,
        "            vipdrv_hashmap_unuse(&context->process_id, i, vip_false_e);"
      ],
      [
        1150,
        "        }"
      ],
      [
        1151,
        "    }"
      ],
      [
        1152,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        1153,
        "    if (context->initialize_mutex != VIP_NULL) {"
      ],
      [
        1154,
        "        vipdrv_os_unlock_mutex(context->initialize_mutex);"
      ],
      [
        1155,
        "    }"
      ],
      [
        1156,
        "#if defined(LINUX)"
      ],
      [
        1157,
        "    mutex_unlock(&kinit_mutex);"
      ],
      [
        1158,
        "#endif"
      ],
      [
        1159,
        "#endif"
      ],
      [
        1160,
        ""
      ],
      [
        1161,
        "    if (vip_true_e == need_destroy) {"
      ],
      [
        1162,
        "        vipdrv_os_delay(60);"
      ],
      [
        1163,
        ""
      ],
      [
        1164,
        "        /* force destroy all related tasks */"
      ],
      [
        1165,
        "        vipdrv_task_desc_force_destroy(process_id);"
      ],
      [
        1166,
        ""
      ],
      [
        1167,
        "        /* free all video memory which created by this porcess */"
      ],
      [
        1168,
        "        vipdrv_mem_force_free_videomemory(process_id);"
      ],
      [
        1169,
        ""
      ],
      [
        1170,
        "        PRINTK_I(\"start to destroy resource, pid=%x, tid=%x\\n\", process_id, vipdrv_os_get_tid());"
      ],
      [
        1171,
        "        do_destroy();"
      ],
      [
        1172,
        "    } else {"
      ],
      [
        1173,
        "        PRINTK_I(\"vip destroyed or other tasks running, initialize=%d\\n\", context->initialize);"
      ],
      [
        1174,
        "    }"
      ],
      [
        1175,
        ""
      ],
      [
        1176,
        "    return status;"
      ],
      [
        1177,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:vipdrv_init": {
    "fn": "vipdrv_init",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 1182,
    "endLine": 1187,
    "sig": "vip_status_e vipdrv_init(vipdrv_initialize_t* init_data)",
    "params": [],
    "callers": [
      "vip_debugfs_register_rw_write (vip_drv_os_debug.c:2413)",
      "vipdrv_core_loading_get (vip_drv_os_debug.c:834)",
      "vipdrv_vipfreq_show (vip_drv_os_debug.c:385)",
      "vipdrv_vipinfo_show (vip_drv_os_debug.c:256)"
    ],
    "callees": [
      "do_init"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vip_debugfs_register_rw_write (vip_drv_os_debug.c:2413), vipdrv_core_loading_get (vip_drv_os_debug.c:834), vipdrv_vipfreq_show (vip_drv_os_debug.c:385)",
      "triggerSteps": [
        {
          "lbl": "K1: vip_debugfs_register_rw_write (vip_drv_os_debug.c:2413)",
          "depth": 0,
          "loc": "vip_debugfs_register_rw_write (vip_drv_os_debug.c:2413)",
          "desc": "Code-Graph 实证内核调用方 vip_debugfs_register_rw_write (vip_drv_os_debug.c:2413)"
        },
        {
          "lbl": "K2: vipdrv_core_loading_get (vip_drv_os_debug.c:834)",
          "depth": 1,
          "loc": "vipdrv_core_loading_get (vip_drv_os_debug.c:834)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_core_loading_get (vip_drv_os_debug.c:834)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_init()"
    },
    "lines": [
      [
        1182,
        "vip_status_e vipdrv_init(vipdrv_initialize_t* init_data)"
      ],
      [
        1183,
        "{"
      ],
      [
        1184,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1185,
        "    status = do_init((void*)init_data);"
      ],
      [
        1186,
        "    return status;"
      ],
      [
        1187,
        "}"
      ]
    ]
  },
  "vip_drv_interface_c:vipdrv_interface_call": {
    "fn": "vipdrv_interface_call",
    "file": "vip_drv/src/vip_drv_interface.c",
    "line": 1194,
    "endLine": 1326,
    "sig": "vip_status_e vipdrv_interface_call(vipdrv_intrface_e command, void* data)",
    "params": [
      {
        "name": "vipdrv_context_t",
        "type": "struct/ctx",
        "val": "switch(command=18) 命中 WRAP_USER_FD (28 路之一)",
        "note": "纯 C switch(command) 映射 0..33 中 28 条有效命令，第 1280 行命中 case VIPDRV_INTRFACE_WRAP_USER_FD。",
        "structId": "vipdrv_context_t"
      }
    ],
    "callers": [
      "drv_ioctl (vip_drv_vipcore_device.c:278)"
    ],
    "callees": [
      "do_init",
      "do_destroy",
      "do_read_register",
      "do_write_register",
      "do_wait_task",
      "do_submit_task",
      "do_allocation_videomem",
      "do_free_videomem",
      "do_map_user_logical",
      "do_unmap_user_logical",
      "do_query_database",
      "do_query_driver_status",
      "do_query_device_info",
      "do_wrap_user_physical",
      "do_wrap_user_memory",
      "do_lock_videomem",
      "do_cancel_task",
      "do_flush_cache",
      "do_wrap_user_fd",
      "do_query_profiling",
      "do_power_management",
      "do_query_mmu_info",
      "do_query_register_dump",
      "do_create_task",
      "do_set_task_property",
      "do_destroy_task",
      "do_query_task",
      "do_wrap_videomem",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "userspace_to_kernel",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:vpm_run / CV",
      "summary": "vpm_run / model-hub → libta_runtime.so → libNBGlinker.so → libVIPhal.so → /dev/vipcore",
      "triggerSteps": [
        {
          "lbl": "U1: vpm_run / model-hub",
          "depth": 0,
          "loc": "vpm_run/vpm_run.c · model-hub/src/hal/ea65xx_runtime.cpp:56",
          "desc": "用户态推理程序发起 NPU 加载或推理。"
        },
        {
          "lbl": "U2: viphal_os_init/call_drv",
          "depth": 1,
          "loc": "vip_hal/src/os/linux/vip_hal_os.c:78,229",
          "desc": "libVIPhal.so 执行 open(\"/dev/vipcore\") / ioctl(VIPDRV_IOCTL) 陷入内核。"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nCV推理入口",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "ta_runtime 加载 .nb 模型并调 NBG 接口"
        },
        {
          "shortName": "libNBGlinker.so\nvip_create/run",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 VPMN 与分段调用 libVIPhal"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "open/ioctl(\"/dev/vipcore\") 用户态唯一核外通信库"
        }
      ],
      "targetLabel": "syscall → vipdrv_interface_call()"
    },
    "lines": [
      [
        1194,
        "vip_status_e vipdrv_interface_call(vipdrv_intrface_e command, void* data)"
      ],
      [
        1195,
        "{"
      ],
      [
        1196,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1197,
        ""
      ],
      [
        1198,
        "    if ((command != VIPDRV_INTRFACE_INIT) && (command != VIPDRV_INTRFACE_DESTROY)) {"
      ],
      [
        1199,
        "        VIPDRV_CHECK_INIT();"
      ],
      [
        1200,
        "    }"
      ],
      [
        1201,
        "    switch (command) {"
      ],
      [
        1202,
        "    case VIPDRV_INTRFACE_INIT: /* VIP initialization command. */"
      ],
      [
        1203,
        "        status = do_init(data);"
      ],
      [
        1204,
        "        break;"
      ],
      [
        1205,
        ""
      ],
      [
        1206,
        "    case VIPDRV_INTRFACE_DESTROY: /* VIP terminate command. */"
      ],
      [
        1207,
        "        status = do_destroy();"
      ],
      [
        1208,
        "        break;"
      ],
      [
        1209,
        ""
      ],
      [
        1210,
        "    case VIPDRV_INTRFACE_READ_REG: /* VIP register read command. */"
      ],
      [
        1211,
        "        status = do_read_register(data);"
      ],
      [
        1212,
        "        break;"
      ],
      [
        1213,
        ""
      ],
      [
        1214,
        "    case VIPDRV_INTRFACE_WRITE_REG: /* VIP register write command. */"
      ],
      [
        1215,
        "        status = do_write_register(data);"
      ],
      [
        1216,
        "        break;"
      ],
      [
        1217,
        ""
      ],
      [
        1218,
        "    case VIPDRV_INTRFACE_WAIT_TASK: /* VIP interrupt wait task. */"
      ],
      [
        1219,
        "        status = do_wait_task(data);"
      ],
      [
        1220,
        "        break;"
      ],
      [
        1221,
        ""
      ],
      [
        1222,
        "    case VIPDRV_INTRFACE_SUBMIT_TASK: /* VIP command buffer submit task. */"
      ],
      [
        1223,
        "        status = do_submit_task(data);"
      ],
      [
        1224,
        "        break;"
      ],
      [
        1225,
        ""
      ],
      [
        1226,
        "    case VIPDRV_INTRFACE_ALLOCATION: /* VIP buffer allocation command. */"
      ],
      [
        1227,
        "        status = do_allocation_videomem(data);"
      ],
      [
        1228,
        "        break;"
      ],
      [
        1229,
        ""
      ],
      [
        1230,
        "    case VIPDRV_INTRFACE_DEALLOCATION: /* VIP memory reset command. */"
      ],
      [
        1231,
        "        status = do_free_videomem(data);"
      ],
      [
        1232,
        "        break;"
      ],
      [
        1233,
        ""
      ],
      [
        1234,
        "    case VIPDRV_INTRFACE_MAP_USER_LOGICAL:"
      ],
      [
        1235,
        "        status = do_map_user_logical(data);"
      ],
      [
        1236,
        "        break;"
      ],
      [
        1237,
        "    case VIPDRV_INTRFACE_UNMAP_USER_LOGICAL:"
      ],
      [
        1238,
        "        status = do_unmap_user_logical(data);"
      ],
      [
        1239,
        "        break;"
      ],
      [
        1240,
        ""
      ],
      [
        1241,
        "    case VIPDRV_INTRFACE_QUERY_DATABASE: /* query vip sram  and axi sram info */"
      ],
      [
        1242,
        "        status = do_query_database(data);"
      ],
      [
        1243,
        "        break;"
      ],
      [
        1244,
        ""
      ],
      [
        1245,
        "    case VIPDRV_INTRFACE_QUERY_DRIVER_STATUS:"
      ],
      [
        1246,
        "        status = do_query_driver_status(data);"
      ],
      [
        1247,
        "        break;"
      ],
      [
        1248,
        ""
      ],
      [
        1249,
        "    case VIPDRV_INTRFACE_QUERY_DEVICE_INFO:"
      ],
      [
        1250,
        "        status = do_query_device_info(data);"
      ],
      [
        1251,
        "        break;"
      ],
      [
        1252,
        ""
      ],
      [
        1253,
        "    case VIPDRV_INTRFACE_WRAP_USER_PHYSICAL: /* wrap user physical memory to VIP */"
      ],
      [
        1254,
        "        status = do_wrap_user_physical(data);"
      ],
      [
        1255,
        "        break;"
      ],
      [
        1256,
        ""
      ],
      [
        1257,
        "    case VIPDRV_INTRFACE_WRAP_USER_MEMORY: /* wrap user logical address memory to VIP virtual address */"
      ],
      [
        1258,
        "        status = do_wrap_user_memory(data);"
      ],
      [
        1259,
        "    /* ... (133 lines total; see L1194-1326) ... */"
      ],
      [
        1326,
        "}"
      ]
    ]
  },
  "task_parallel_sync_c:query_hardware_dispatch": {
    "fn": "query_hardware_dispatch",
    "file": "vip_drv/src/task/vip_drv_task_parallel_sync.c",
    "line": 66,
    "endLine": 80,
    "sig": "static vip_status_e query_hardware_dispatch(vipdrv_device_t* device, vip_uint32_t* flag)",
    "params": [],
    "callers": [
      "vipdrv_task_daemon_thread_handle (vip_drv_task_parallel_sync.c:115)",
      "vipdrv_task_submit_thread_handle (vip_drv_task_parallel_async.c:115)",
      "vipdrv_task_thread_handle (vip_drv_task_serial_sync.c:96)"
    ],
    "callees": [
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_task_daemon_thread_handle (vip_drv_task_parallel_sync.c:115), vipdrv_task_submit_thread_handle (vip_drv_task_parallel_async.c:115), vipdrv_task_thread_handle (vip_drv_task_serial_sync.c:96)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_task_daemon_thread_handle (vip_drv_task_parallel_sync.c:115)",
          "depth": 0,
          "loc": "vipdrv_task_daemon_thread_handle (vip_drv_task_parallel_sync.c:115)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_task_daemon_thread_handle (vip_drv_task_parallel_sync.c:115)"
        },
        {
          "lbl": "K2: vipdrv_task_submit_thread_handle (vip_drv_task_parallel_async.c:115)",
          "depth": 1,
          "loc": "vipdrv_task_submit_thread_handle (vip_drv_task_parallel_async.c:115)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_task_submit_thread_handle (vip_drv_task_parallel_async.c:115)"
        }
      ],
      "targetLabel": "内部调用 → query_hardware_dispatch()"
    },
    "lines": [
      [
        66,
        "static vip_status_e query_hardware_dispatch(vipdrv_device_t* device, vip_uint32_t* flag)"
      ],
      [
        67,
        "{"
      ],
      [
        68,
        "    vip_uint32_t mask = 0;"
      ],
      [
        69,
        ""
      ],
      [
        70,
        "    VIPDRV_LOOP_HARDWARE_IN_DEVICE_START(device)"
      ],
      [
        71,
        "    if (vip_false_e == hw->dispatch) {"
      ],
      [
        72,
        "        mask |= (1 << hw->core_id);"
      ],
      [
        73,
        "    }"
      ],
      [
        74,
        "    VIPDRV_LOOP_HARDWARE_IN_DEVICE_END"
      ],
      [
        75,
        ""
      ],
      [
        76,
        "    *flag = mask;"
      ],
      [
        77,
        "    PRINTK_D(\"query device %d dispatch 0x%x\\n\", device->device_index, mask);"
      ],
      [
        78,
        ""
      ],
      [
        79,
        "    return VIP_SUCCESS;"
      ],
      [
        80,
        "}"
      ]
    ]
  },
  "task_parallel_sync_c:set_hardware_dispatch": {
    "fn": "set_hardware_dispatch",
    "file": "vip_drv/src/task/vip_drv_task_parallel_sync.c",
    "line": 85,
    "endLine": 95,
    "sig": "static vip_status_e set_hardware_dispatch(vipdrv_task_control_block_t* tskTCB, vip_bool_e value)",
    "params": [],
    "callers": [
      "vipdrv_task_core_thread_handle (vip_drv_task_parallel_sync.c:226)",
      "vipdrv_task_daemon_thread_handle (vip_drv_task_parallel_sync.c:141)",
      "vipdrv_task_submit_thread_handle (vip_drv_task_parallel_async.c:161)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_task_core_thread_handle (vip_drv_task_parallel_sync.c:226), vipdrv_task_daemon_thread_handle (vip_drv_task_parallel_sync.c:141), vipdrv_task_submit_thread_handle (vip_drv_task_parallel_async.c:161)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_task_core_thread_handle (vip_drv_task_parallel_sync.c:226)",
          "depth": 0,
          "loc": "vipdrv_task_core_thread_handle (vip_drv_task_parallel_sync.c:226)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_task_core_thread_handle (vip_drv_task_parallel_sync.c:226)"
        },
        {
          "lbl": "K2: vipdrv_task_daemon_thread_handle (vip_drv_task_parallel_sync.c:141)",
          "depth": 1,
          "loc": "vipdrv_task_daemon_thread_handle (vip_drv_task_parallel_sync.c:141)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_task_daemon_thread_handle (vip_drv_task_parallel_sync.c:141)"
        }
      ],
      "targetLabel": "内部调用 → set_hardware_dispatch()"
    },
    "lines": [
      [
        85,
        "static vip_status_e set_hardware_dispatch(vipdrv_task_control_block_t* tskTCB, vip_bool_e value)"
      ],
      [
        86,
        "{"
      ],
      [
        87,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        88,
        "    vipdrv_task_t* task = &tskTCB->task;"
      ],
      [
        89,
        ""
      ],
      [
        90,
        "    VIPDRV_LOOP_HARDWARE_IN_TASK_START(task)"
      ],
      [
        91,
        "    hw->dispatch = value;"
      ],
      [
        92,
        "    VIPDRV_LOOP_HARDWARE_IN_TASK_END"
      ],
      [
        93,
        ""
      ],
      [
        94,
        "    return status;"
      ],
      [
        95,
        "}"
      ]
    ]
  },
  "task_parallel_sync_c:vipdrv_task_daemon_thread_handle": {
    "fn": "vipdrv_task_daemon_thread_handle",
    "file": "vip_drv/src/task/vip_drv_task_parallel_sync.c",
    "line": 97,
    "endLine": 161,
    "sig": "static vip_int32_t vipdrv_task_daemon_thread_handle(vip_ptr param)",
    "params": [
      {
        "name": "vipdrv_task_control_block_t",
        "type": "struct/ctx",
        "val": "vipdrv_queue_read() 从 max_heap 按优先级取节点并唤醒 core 线程",
        "note": "加锁 vipdrv_mutex 从 vipdrv_priority_queue_t->max_heap 取最高优先级任务，查找空闲核 mask 后发信号唤醒 core_thread。",
        "structId": "vipdrv_task_control_block_t"
      }
    ],
    "callers": [],
    "callees": [
      "vipdrv_os_set_signal",
      "vipdrv_os_wait_signal",
      "query_hardware_dispatch",
      "vipdrv_mem_heap_max_size",
      "vipdrv_queue_read",
      "vipdrv_hashmap_get_by_index",
      "vipdrv_os_lock_mutex",
      "vipdrv_os_unlock_mutex",
      "vipdrv_hashmap_remove_by_index",
      "vipdrv_hashmap_unuse",
      "set_hardware_dispatch",
      "vipdrv_task_alloc_L2",
      "vipdrv_task_patch_L2",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核异步 kthread\n(无上层App)",
      "summary": "由 vipdrv_task_tcb_init() → vipdrv_os_create_thread 创建的内核线程，受信号量与 IRQ 唤醒，无 App 直调。",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_task_tcb_init()",
          "depth": 0,
          "loc": "vip_drv_task_parallel_sync.c:284,306",
          "desc": "init 时通过内核线程启动守护与核工作线程。"
        },
        {
          "lbl": "K2: wait_signal / IRQ唤醒",
          "depth": 1,
          "loc": "vip_drv_task_parallel_sync.c:113,176",
          "desc": "等待内部提交信号量或 NPU 硬件中断。"
        }
      ],
      "targetLabel": "kthread: vipdrv_task_daemon_thread_handle()"
    },
    "lines": [
      [
        97,
        "static vip_int32_t vipdrv_task_daemon_thread_handle(vip_ptr param)"
      ],
      [
        98,
        "{"
      ],
      [
        99,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        100,
        "    vipdrv_queue_data_t* queue_data = VIP_NULL;"
      ],
      [
        101,
        "    vipdrv_task_control_block_t* tskTCB = VIP_NULL;"
      ],
      [
        102,
        "    vipdrv_device_t* device = (vipdrv_device_t*)param;"
      ],
      [
        103,
        "    vipdrv_queue_t* queue = &device->tskTCB_queue;"
      ],
      [
        104,
        "    vipdrv_hardware_t* hardware = VIP_NULL;"
      ],
      [
        105,
        "    vip_uint32_t core_mask = 0;"
      ],
      [
        106,
        "    vip_size_t l2_max_size = 0;"
      ],
      [
        107,
        "    vipdrv_hashmap_t* tskTCB_hashmap = &device->context->tskTCB_hashmap;"
      ],
      [
        108,
        ""
      ],
      [
        109,
        "    PRINTK_I(\"dev%d daemon-thread process thread start\\n\", device->device_index);"
      ],
      [
        110,
        "    vipdrv_os_set_signal(device->submit_thread_exit_signal, vip_false_e);"
      ],
      [
        111,
        ""
      ],
      [
        112,
        "    while (device->tskTCB_thread_running) {"
      ],
      [
        113,
        "        vipdrv_os_wait_signal(device->tskTCB_submit_signal, VIP_INFINITE);"
      ],
      [
        114,
        "        vipdrv_os_set_signal(device->tskTCB_submit_signal, vip_false_e);"
      ],
      [
        115,
        "        while (VIP_SUCCESS == query_hardware_dispatch(device, &core_mask) &&"
      ],
      [
        116,
        "#if vpmdENABLE_L2_SCHEDULE"
      ],
      [
        117,
        "               (l2_max_size = vipdrv_mem_heap_max_size(device->context->l2_sram_heap)) &&"
      ],
      [
        118,
        "#endif"
      ],
      [
        119,
        "               vip_true_e == vipdrv_queue_read(queue, core_mask, l2_max_size, &queue_data)) {"
      ],
      [
        120,
        "            TASK_COUNTER_HOOK(device, read_queue);"
      ],
      [
        121,
        "            if (VIP_NULL == queue_data) {"
      ],
      [
        122,
        "                PRINTK_E(\"dev%d read queue data is NULL\\n\", device->device_index);"
      ],
      [
        123,
        "                continue;"
      ],
      [
        124,
        "            }"
      ],
      [
        125,
        "            vipdrv_hashmap_get_by_index(tskTCB_hashmap, queue_data->v1, (void**)&tskTCB);"
      ],
      [
        126,
        "            if (VIP_NULL == tskTCB) {"
      ],
      [
        127,
        "                PRINTK_E(\"dev%d get task%d by index fail\\n\", device->device_index, queue_data->v1);"
      ],
      [
        128,
        "                continue;"
      ],
      [
        129,
        "            }"
      ],
      [
        130,
        "            vipdrv_os_lock_mutex(tskTCB->cancel_mutex);"
      ],
      [
        131,
        "            if (VIPDRV_TASK_READY != tskTCB->status) {"
      ],
      [
        132,
        "                PRINTK_I(\"dev%d task status=0x%x not need submit\\n\", device->device_index, tskTCB->status);"
      ],
      [
        133,
        "                vipdrv_os_unlock_mutex(tskTCB->cancel_mutex);"
      ],
      [
        134,
        "                vipdrv_hashmap_remove_by_index(tskTCB_hashmap, tskTCB->queue_data->v1, vip_false_e);"
      ],
      [
        135,
        "                vipdrv_hashmap_unuse(tskTCB_hashmap, tskTCB->queue_data->v1, vip_true_e);"
      ],
      [
        136,
        "                continue;"
      ],
      [
        137,
        "            }"
      ],
      [
        138,
        "            vipdrv_os_unlock_mutex(tskTCB->cancel_mutex);"
      ],
      [
        139,
        "            PRINTK_I(\"submit command task_id=0x%x\\n\", tskTCB->task.task_id);"
      ],
      [
        140,
        ""
      ],
      [
        141,
        "            set_hardware_dispatch(tskTCB, vip_true_e);"
      ],
      [
        142,
        "#if vpmdENABLE_L2_SCHEDULE"
      ],
      [
        143,
        "            vipdrv_task_alloc_L2(device->context->l2_sram_heap, queue_data->l2_size, &tskTCB->l2_addr);"
      ],
      [
        144,
        "            PRINTK_D(\"[L2_SRAM]:alloc task_id=0x%x, l2_sram_size=0x%x, l2_sram_addr=0x%x\\n\","
      ],
      [
        145,
        "                     tskTCB->task.task_id, queue_data->l2_size, tskTCB->l2_addr);"
      ],
      [
        146,
        "            vipdrv_task_patch_L2(tskTCB);"
      ],
      [
        147,
        "#endif"
      ],
      [
        148,
        "            hardware = &device->hardware[tskTCB->task.core_index];"
      ],
      [
        149,
        "            hardware->tcb_index = queue_data->v1;"
      ],
      [
        150,
        ""
      ],
      [
        151,
        "            PRINTK_I(\"wake up core%d thread\\n\", hardware->core_id);"
      ],
      [
        152,
        "            vipdrv_os_set_signal(hardware->core_thread_run_signal, vip_true_e);"
      ],
      [
        153,
        "            TASK_COUNTER_HOOK(device, send_notify);"
      ],
      [
        154,
        "        }"
      ],
      [
        155,
        "    }"
      ],
      [
        156,
        ""
      ],
      [
        157,
        "    vipdrv_os_set_signal(device->submit_thread_exit_signal, vip_true_e);"
      ],
      [
        158,
        "    PRINTK_I(\"daemon thread exit\\n\");"
      ],
      [
        159,
        ""
      ],
      [
        160,
        "    return (vip_int32_t)status;"
      ],
      [
        161,
        "}"
      ]
    ]
  },
  "task_parallel_sync_c:vipdrv_task_core_thread_handle": {
    "fn": "vipdrv_task_core_thread_handle",
    "file": "vip_drv/src/task/vip_drv_task_parallel_sync.c",
    "line": 163,
    "endLine": 253,
    "sig": "static vip_int32_t vipdrv_task_core_thread_handle(vip_ptr param)",
    "params": [
      {
        "name": "vipdrv_phy_core_t",
        "type": "struct/ctx",
        "val": "写 NPU 寄存器 + 休眠等待 irq_queue 中断返回",
        "note": "下发任务指令流至 AHB 寄存器后阻塞于 irq_queue，待 HW 中断置位 IRQ_VALUE_FLAG 后唤醒 SUBMIT Waiter。",
        "structId": "vipdrv_phy_core_t"
      }
    ],
    "callers": [],
    "callees": [
      "vipdrv_os_set_signal",
      "vipdrv_os_wait_signal",
      "vipdrv_hashmap_get_by_index",
      "vipdrv_hashmap_unuse",
      "vipdrv_pm_lock_device_hw",
      "vipdrv_os_lock_mutex",
      "vipdrv_task_submit",
      "vipdrv_os_unlock_mutex",
      "vipdrv_pm_unlock_device_hw",
      "vipdrv_task_wait",
      "vipdrv_hashmap_remove_by_index",
      "set_hardware_dispatch",
      "vipdrv_task_free_L2",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核异步 kthread\n(无上层App)",
      "summary": "由 vipdrv_task_tcb_init() → vipdrv_os_create_thread 创建的内核线程，受信号量与 IRQ 唤醒，无 App 直调。",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_task_tcb_init()",
          "depth": 0,
          "loc": "vip_drv_task_parallel_sync.c:284,306",
          "desc": "init 时通过内核线程启动守护与核工作线程。"
        },
        {
          "lbl": "K2: wait_signal / IRQ唤醒",
          "depth": 1,
          "loc": "vip_drv_task_parallel_sync.c:113,176",
          "desc": "等待内部提交信号量或 NPU 硬件中断。"
        }
      ],
      "targetLabel": "kthread: vipdrv_task_core_thread_handle()"
    },
    "lines": [
      [
        163,
        "static vip_int32_t vipdrv_task_core_thread_handle(vip_ptr param)"
      ],
      [
        164,
        "{"
      ],
      [
        165,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        166,
        "    vipdrv_wait_param_t wait_param = {0};"
      ],
      [
        167,
        "    vipdrv_task_control_block_t* tskTCB = VIP_NULL;"
      ],
      [
        168,
        "    vipdrv_task_t* task = VIP_NULL;"
      ],
      [
        169,
        "    vipdrv_hardware_t* hardware = (vipdrv_hardware_t*)param;"
      ],
      [
        170,
        "    vipdrv_device_t* device = hardware->device;"
      ],
      [
        171,
        "    vipdrv_hashmap_t* tskTCB_hashmap = &device->context->tskTCB_hashmap;"
      ],
      [
        172,
        "    wait_param.mask = IRQ_VALUE_FLAG;"
      ],
      [
        173,
        "    vipdrv_os_set_signal(hardware->core_thread_exit_signal, vip_false_e);"
      ],
      [
        174,
        ""
      ],
      [
        175,
        "    while (device->tskTCB_thread_running) {"
      ],
      [
        176,
        "        vipdrv_os_wait_signal(hardware->core_thread_run_signal, VIP_INFINITE);"
      ],
      [
        177,
        "        vipdrv_os_set_signal(hardware->core_thread_run_signal, vip_false_e);"
      ],
      [
        178,
        "        TASK_COUNTER_HOOK(hardware, get_notify);"
      ],
      [
        179,
        "        if (vip_false_e == device->tskTCB_thread_running) {"
      ],
      [
        180,
        "            continue;"
      ],
      [
        181,
        "        }"
      ],
      [
        182,
        "        vipdrv_hashmap_get_by_index(tskTCB_hashmap, hardware->tcb_index, (void**)&tskTCB);"
      ],
      [
        183,
        "        if (VIP_NULL == tskTCB) {"
      ],
      [
        184,
        "            vipdrv_hashmap_unuse(tskTCB_hashmap, hardware->tcb_index, vip_false_e);"
      ],
      [
        185,
        "            PRINTK_E(\"core=%d-thread submit is null\\n\", hardware->core_id);"
      ],
      [
        186,
        "            continue;"
      ],
      [
        187,
        "        }"
      ],
      [
        188,
        "        vipdrv_hashmap_unuse(tskTCB_hashmap, hardware->tcb_index, vip_false_e);"
      ],
      [
        189,
        "        task = &tskTCB->task;"
      ],
      [
        190,
        "#if vpmdENABLE_POWER_MANAGEMENT"
      ],
      [
        191,
        "        vipdrv_pm_lock_device_hw(device, task->core_index, task->core_cnt);"
      ],
      [
        192,
        "#endif"
      ],
      [
        193,
        "        vipdrv_os_lock_mutex(tskTCB->cancel_mutex);"
      ],
      [
        194,
        "        if (VIPDRV_TASK_READY == tskTCB->status) {"
      ],
      [
        195,
        "            PRINTK_I(\"core%d-thread start submit command, task_id=0x%x\\n\", hardware->core_id, task->task_id);"
      ],
      [
        196,
        "            status = vipdrv_task_submit(task);"
      ],
      [
        197,
        "            TASK_COUNTER_HOOK(hardware, submit_hw);"
      ],
      [
        198,
        "            tskTCB->status = VIPDRV_TASK_INFER_START;"
      ],
      [
        199,
        "            vipdrv_os_unlock_mutex(tskTCB->cancel_mutex);"
      ],
      [
        200,
        "#if vpmdENABLE_POWER_MANAGEMENT"
      ],
      [
        201,
        "            vipdrv_pm_unlock_device_hw(device, task->core_index, task->core_cnt);"
      ],
      [
        202,
        "#endif"
      ],
      [
        203,
        "            if (VIP_SUCCESS == status) {"
      ],
      [
        204,
        "                wait_param.time_out = tskTCB->time_out;"
      ],
      [
        205,
        "                status = vipdrv_task_wait(task, &wait_param);"
      ],
      [
        206,
        "                TASK_COUNTER_HOOK(hardware, wait_hw);"
      ],
      [
        207,
        "                if ((status != VIP_SUCCESS) && (status != VIP_ERROR_CANCELED)) {"
      ],
      [
        208,
        "                    PRINTK_E(\"wait interrupt in core thread, status=%d, task_id=0x%x\\n\", status,"
      ],
      [
        209,
        "                             task->task_id);"
      ],
      [
        210,
        "                }"
      ],
      [
        211,
        "                PRINTK_I(\"core%d-thread wait task done, task_id=0x%x\\n\", hardware->core_id, task->task_id);"
      ],
      [
        212,
        "            } else {"
      ],
      [
        213,
        "                PRINTK_E(\"submit task_id=0x%x, status=%d\\n\", task->task_id, status);"
      ],
      [
        214,
        "            }"
      ],
      [
        215,
        "            hardware->tcb_index = 0;"
      ],
      [
        216,
        "        } else {"
      ],
      [
        217,
        "            vip_bool_e wake_up_user = (VIP_ERROR_CANCELED == tskTCB->queue_data->v2);"
      ],
      [
        218,
        "            hardware->tcb_index = 0;"
      ],
      [
        219,
        "            vipdrv_os_unlock_mutex(tskTCB->cancel_mutex);"
      ],
      [
        220,
        "#if vpmdENABLE_POWER_MANAGEMENT"
      ],
      [
        221,
        "            vipdrv_pm_unlock_device_hw(device, task->core_index, task->core_cnt);"
      ],
      [
        222,
        "#endif"
      ],
      [
        223,
        "            PRINTK_I(\"core%d-thread task is canceled=%d or status=%d not READY, not need submit\\n\","
      ],
      [
        224,
        "                     hardware->core_id, tskTCB->queue_data->v2, tskTCB->status);"
      ],
      [
        225,
        "            vipdrv_hashmap_remove_by_index(tskTCB_hashmap, tskTCB->queue_data->v1, vip_false_e);"
      ],
      [
        226,
        "            set_hardware_dispatch(tskTCB, vip_false_e);"
      ],
      [
        227,
        "            vipdrv_hashmap_unuse(tskTCB_hashmap, tskTCB->queue_data->v1, wake_up_user);"
      ],
      [
        228,
        "    /* ... (91 lines total; see L163-253) ... */"
      ],
      [
        253,
        "}"
      ]
    ]
  },
  "task_parallel_sync_c:vipdrv_task_init": {
    "fn": "vipdrv_task_init",
    "file": "vip_drv/src/task/vip_drv_task_parallel_sync.c",
    "line": 255,
    "endLine": 317,
    "sig": "vip_status_e vipdrv_task_init(void)",
    "params": [],
    "callers": [
      "vipdrv_context_init (vip_drv_context.c:315)"
    ],
    "callees": [
      "vipdrv_os_create_signal",
      "vipdrv_os_set_signal",
      "vipdrv_os_snprint",
      "vipdrv_os_create_thread",
      "vipdrv_get_context"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_context_init (vip_drv_context.c:315)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_context_init (vip_drv_context.c:315)",
          "depth": 0,
          "loc": "vipdrv_context_init (vip_drv_context.c:315)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_context_init (vip_drv_context.c:315)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_task_init()"
    },
    "lines": [
      [
        255,
        "vip_status_e vipdrv_task_init(void)"
      ],
      [
        256,
        "{"
      ],
      [
        257,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        258,
        "    vip_char_t name[256] = {0};"
      ],
      [
        259,
        ""
      ],
      [
        260,
        "    VIPDRV_LOOP_DEVICE_START"
      ],
      [
        261,
        "    status = vipdrv_os_create_signal(&dev->tskTCB_submit_signal);"
      ],
      [
        262,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        263,
        "        PRINTK_E(\"create tskTCB submit signal\\n\");"
      ],
      [
        264,
        "        vipGoOnError(VIP_ERROR_IO);"
      ],
      [
        265,
        "    }"
      ],
      [
        266,
        "    vipdrv_os_set_signal(dev->tskTCB_submit_signal, vip_false_e);"
      ],
      [
        267,
        ""
      ],
      [
        268,
        "    status = vipdrv_os_create_signal(&dev->tskTCB_recover_signal);"
      ],
      [
        269,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        270,
        "        PRINTK_E(\"create tskTCB recover signal\\n\");"
      ],
      [
        271,
        "        vipGoOnError(VIP_ERROR_IO);"
      ],
      [
        272,
        "    }"
      ],
      [
        273,
        "    vipdrv_os_set_signal(dev->tskTCB_recover_signal, vip_true_e);"
      ],
      [
        274,
        ""
      ],
      [
        275,
        "    status = vipdrv_os_create_signal(&dev->submit_thread_exit_signal);"
      ],
      [
        276,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        277,
        "        PRINTK_E(\"create submit thread exit signal\\n\");"
      ],
      [
        278,
        "        vipGoOnError(VIP_ERROR_IO);"
      ],
      [
        279,
        "    }"
      ],
      [
        280,
        ""
      ],
      [
        281,
        "    dev->tskTCB_thread_running = vip_true_e;"
      ],
      [
        282,
        ""
      ],
      [
        283,
        "    vipdrv_os_snprint(name, 255, \"device%d_daemon_thrd\", dev->device_index);"
      ],
      [
        284,
        "    status = vipdrv_os_create_thread((vipdrv_thread_func)vipdrv_task_daemon_thread_handle, (vip_ptr)dev, name,"
      ],
      [
        285,
        "                                     &dev->submit_thread_handle);"
      ],
      [
        286,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        287,
        "        PRINTK_E(\"create daemon thread\\n\");"
      ],
      [
        288,
        "        vipGoOnError(VIP_ERROR_IO);"
      ],
      [
        289,
        "    }"
      ],
      [
        290,
        ""
      ],
      [
        291,
        "    VIPDRV_LOOP_HARDWARE_IN_DEVICE_START(dev)"
      ],
      [
        292,
        "    status = vipdrv_os_create_signal(&hw->core_thread_exit_signal);"
      ],
      [
        293,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        294,
        "        PRINTK_E(\"create core thread exit signal\\n\");"
      ],
      [
        295,
        "        vipGoOnError(VIP_ERROR_IO);"
      ],
      [
        296,
        "    }"
      ],
      [
        297,
        ""
      ],
      [
        298,
        "    status = vipdrv_os_create_signal(&hw->core_thread_run_signal);"
      ],
      [
        299,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        300,
        "        PRINTK_E(\"create core thread run signal\\n\");"
      ],
      [
        301,
        "        vipGoOnError(VIP_ERROR_IO);"
      ],
      [
        302,
        "    }"
      ],
      [
        303,
        "    vipdrv_os_set_signal(hw->core_thread_run_signal, vip_false_e);"
      ],
      [
        304,
        ""
      ],
      [
        305,
        "    vipdrv_os_snprint(name, 255, \"core%d_wait_thrd\", hw->core_id);"
      ],
      [
        306,
        "    status = vipdrv_os_create_thread((vipdrv_thread_func)vipdrv_task_core_thread_handle, (vip_ptr)hw, name,"
      ],
      [
        307,
        "                                     &hw->wait_thread_handle);"
      ],
      [
        308,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        309,
        "        PRINTK_E(\"create core%s thread\\n\", hw->core_id);"
      ],
      [
        310,
        "        vipGoOnError(VIP_ERROR_IO);"
      ],
      [
        311,
        "    }"
      ],
      [
        312,
        "    VIPDRV_LOOP_HARDWARE_IN_DEVICE_END"
      ],
      [
        313,
        "    VIPDRV_LOOP_DEVICE_END"
      ],
      [
        314,
        ""
      ],
      [
        315,
        "onError:"
      ],
      [
        316,
        "    return status;"
      ],
      [
        317,
        "}"
      ]
    ]
  },
  "task_parallel_sync_c:vipdrv_task_pre_uninit": {
    "fn": "vipdrv_task_pre_uninit",
    "file": "vip_drv/src/task/vip_drv_task_parallel_sync.c",
    "line": 319,
    "endLine": 342,
    "sig": "vip_status_e vipdrv_task_pre_uninit(void)",
    "params": [],
    "callers": [
      "do_destroy (vip_drv_interface.c:309)"
    ],
    "callees": [
      "vipdrv_os_set_signal",
      "vipdrv_os_wait_signal",
      "vipdrv_get_context"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: do_destroy (vip_drv_interface.c:309)",
      "triggerSteps": [
        {
          "lbl": "K1: do_destroy (vip_drv_interface.c:309)",
          "depth": 0,
          "loc": "do_destroy (vip_drv_interface.c:309)",
          "desc": "Code-Graph 实证内核调用方 do_destroy (vip_drv_interface.c:309)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_task_pre_uninit()"
    },
    "lines": [
      [
        319,
        "vip_status_e vipdrv_task_pre_uninit(void)"
      ],
      [
        320,
        "{"
      ],
      [
        321,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        322,
        ""
      ],
      [
        323,
        "    VIPDRV_LOOP_DEVICE_START"
      ],
      [
        324,
        "    dev->tskTCB_thread_running = vip_false_e;"
      ],
      [
        325,
        "    dev->tskTCB_queue.queue_stop = vip_true_e;"
      ],
      [
        326,
        "    /* exit multi-thread process */"
      ],
      [
        327,
        "    vipdrv_os_set_signal(dev->tskTCB_submit_signal, vip_true_e);"
      ],
      [
        328,
        "    vipdrv_os_set_signal(dev->tskTCB_recover_signal, vip_true_e);"
      ],
      [
        329,
        ""
      ],
      [
        330,
        "    VIPDRV_LOOP_HARDWARE_IN_DEVICE_START(dev)"
      ],
      [
        331,
        "    vipdrv_os_set_signal(hw->core_thread_run_signal, vip_true_e);"
      ],
      [
        332,
        "    VIPDRV_LOOP_HARDWARE_IN_DEVICE_END"
      ],
      [
        333,
        ""
      ],
      [
        334,
        "    VIPDRV_LOOP_HARDWARE_IN_DEVICE_START(dev)"
      ],
      [
        335,
        "    vipdrv_os_wait_signal(hw->core_thread_exit_signal, WAIT_SIGNAL_TIMEOUT);"
      ],
      [
        336,
        "    VIPDRV_LOOP_HARDWARE_IN_DEVICE_END"
      ],
      [
        337,
        ""
      ],
      [
        338,
        "    vipdrv_os_wait_signal(dev->submit_thread_exit_signal, WAIT_SIGNAL_TIMEOUT);"
      ],
      [
        339,
        "    VIPDRV_LOOP_DEVICE_END"
      ],
      [
        340,
        ""
      ],
      [
        341,
        "    return status;"
      ],
      [
        342,
        "}"
      ]
    ]
  },
  "task_parallel_sync_c:vipdrv_task_uninit": {
    "fn": "vipdrv_task_uninit",
    "file": "vip_drv/src/task/vip_drv_task_parallel_sync.c",
    "line": 344,
    "endLine": 377,
    "sig": "vip_status_e vipdrv_task_uninit(void)",
    "params": [],
    "callers": [
      "vipdrv_context_uninit (vip_drv_context.c:362)"
    ],
    "callees": [
      "vipdrv_os_destroy_thread",
      "vipdrv_os_destroy_signal",
      "vipdrv_get_context"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_context_uninit (vip_drv_context.c:362)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_context_uninit (vip_drv_context.c:362)",
          "depth": 0,
          "loc": "vipdrv_context_uninit (vip_drv_context.c:362)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_context_uninit (vip_drv_context.c:362)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_task_uninit()"
    },
    "lines": [
      [
        344,
        "vip_status_e vipdrv_task_uninit(void)"
      ],
      [
        345,
        "{"
      ],
      [
        346,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        347,
        "    VIPDRV_LOOP_DEVICE_START"
      ],
      [
        348,
        "    if (dev->submit_thread_handle != VIP_NULL) {"
      ],
      [
        349,
        "        vipdrv_os_destroy_thread(dev->submit_thread_handle);"
      ],
      [
        350,
        "    }"
      ],
      [
        351,
        "    if (dev->submit_thread_exit_signal != VIP_NULL) {"
      ],
      [
        352,
        "        vipdrv_os_destroy_signal(dev->submit_thread_exit_signal);"
      ],
      [
        353,
        "    }"
      ],
      [
        354,
        "    if (dev->tskTCB_submit_signal != VIP_NULL) {"
      ],
      [
        355,
        "        vipdrv_os_destroy_signal(dev->tskTCB_submit_signal);"
      ],
      [
        356,
        "    }"
      ],
      [
        357,
        "    if (dev->tskTCB_recover_signal != VIP_NULL) {"
      ],
      [
        358,
        "        vipdrv_os_destroy_signal(dev->tskTCB_recover_signal);"
      ],
      [
        359,
        "    }"
      ],
      [
        360,
        ""
      ],
      [
        361,
        "    VIPDRV_LOOP_HARDWARE_IN_DEVICE_START(dev)"
      ],
      [
        362,
        "    if (hw->core_thread_exit_signal != VIP_NULL) {"
      ],
      [
        363,
        "        vipdrv_os_destroy_signal(hw->core_thread_exit_signal);"
      ],
      [
        364,
        "    }"
      ],
      [
        365,
        ""
      ],
      [
        366,
        "    if (hw->core_thread_run_signal != VIP_NULL) {"
      ],
      [
        367,
        "        vipdrv_os_destroy_signal(hw->core_thread_run_signal);"
      ],
      [
        368,
        "    }"
      ],
      [
        369,
        ""
      ],
      [
        370,
        "    if (hw->wait_thread_handle != VIP_NULL) {"
      ],
      [
        371,
        "        vipdrv_os_destroy_thread(hw->wait_thread_handle);"
      ],
      [
        372,
        "    }"
      ],
      [
        373,
        "    VIPDRV_LOOP_HARDWARE_IN_DEVICE_END"
      ],
      [
        374,
        "    VIPDRV_LOOP_DEVICE_END"
      ],
      [
        375,
        ""
      ],
      [
        376,
        "    return status;"
      ],
      [
        377,
        "}"
      ]
    ]
  },
  "task_parallel_sync_c:vipdrv_task_dispatch_profile": {
    "fn": "vipdrv_task_dispatch_profile",
    "file": "vip_drv/src/task/vip_drv_task_parallel_sync.c",
    "line": 380,
    "endLine": 412,
    "sig": "vip_status_e vipdrv_task_dispatch_profile(vipdrv_device_t* device, vipdrv_task_dispatch_profile_e type)",
    "params": [],
    "callers": [
      "vipdrv_hang_dump (vip_drv_debug.c:894)",
      "vipdrv_task_dispatch_get (vip_drv_os_debug.c:1888)",
      "vipdrv_task_dispatch_set (vip_drv_os_debug.c:1906)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_hang_dump (vip_drv_debug.c:894), vipdrv_task_dispatch_get (vip_drv_os_debug.c:1888), vipdrv_task_dispatch_set (vip_drv_os_debug.c:1906)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_hang_dump (vip_drv_debug.c:894)",
          "depth": 0,
          "loc": "vipdrv_hang_dump (vip_drv_debug.c:894)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_hang_dump (vip_drv_debug.c:894)"
        },
        {
          "lbl": "K2: vipdrv_task_dispatch_get (vip_drv_os_debug.c:1888)",
          "depth": 1,
          "loc": "vipdrv_task_dispatch_get (vip_drv_os_debug.c:1888)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_task_dispatch_get (vip_drv_os_debug.c:1888)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_task_dispatch_profile()"
    },
    "lines": [
      [
        380,
        "vip_status_e vipdrv_task_dispatch_profile(vipdrv_device_t* device, vipdrv_task_dispatch_profile_e type)"
      ],
      [
        381,
        "{"
      ],
      [
        382,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        383,
        "    switch (type) {"
      ],
      [
        384,
        "    case VIPDRV_TASK_DIS_PROFILE_SHOW: {"
      ],
      [
        385,
        "        PRINTK(\"DEVICE %d TASK DISPATCH PROFILE START\\n\", device->device_index);"
      ],
      [
        386,
        "        PRINTK(\"device read from task quque : %lld\\n\", device->read_queue_cnt);"
      ],
      [
        387,
        "        PRINTK(\"device notify core thread   : %lld\\n\", device->send_notify_cnt);"
      ],
      [
        388,
        "        VIPDRV_LOOP_HARDWARE_IN_DEVICE_START(device)"
      ],
      [
        389,
        "        PRINTK(\"core %d thread get notice    : %lld\\n\", hw->core_index, hw->get_notify_cnt);"
      ],
      [
        390,
        "        PRINTK(\"core %d thread submit to HW  : %lld\\n\", hw->core_index, hw->submit_hw_cnt);"
      ],
      [
        391,
        "        PRINTK(\"core %d thread wait HW done  : %lld\\n\", hw->core_index, hw->wait_hw_cnt);"
      ],
      [
        392,
        "        PRINTK(\"core %d hardware dispatch    : %lld\\n\", hw->core_index, hw->dispatch);"
      ],
      [
        393,
        "        VIPDRV_LOOP_HARDWARE_IN_DEVICE_END"
      ],
      [
        394,
        "        PRINTK(\"DEVICE %d TASK DISPATCH PROFILE END\\n\", device->device_index);"
      ],
      [
        395,
        "    } break;"
      ],
      [
        396,
        ""
      ],
      [
        397,
        "    case VIPDRV_TASK_DIS_PROFILE_RESET: {"
      ],
      [
        398,
        "        device->read_queue_cnt = 0;"
      ],
      [
        399,
        "        device->send_notify_cnt = 0;"
      ],
      [
        400,
        "        VIPDRV_LOOP_HARDWARE_IN_DEVICE_START(device)"
      ],
      [
        401,
        "        hw->get_notify_cnt = 0;"
      ],
      [
        402,
        "        hw->submit_hw_cnt = 0;"
      ],
      [
        403,
        "        hw->wait_hw_cnt = 0;"
      ],
      [
        404,
        "        VIPDRV_LOOP_HARDWARE_IN_DEVICE_END"
      ],
      [
        405,
        "    } break;"
      ],
      [
        406,
        ""
      ],
      [
        407,
        "    default:"
      ],
      [
        408,
        "        break;"
      ],
      [
        409,
        "    }"
      ],
      [
        410,
        ""
      ],
      [
        411,
        "    return status;"
      ],
      [
        412,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_query_mmu_info": {
    "fn": "vipdrv_mmu_query_mmu_info",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 88,
    "endLine": 128,
    "sig": "vip_status_e vipdrv_mmu_query_mmu_info(vipdrv_query_mmu_info_t* info)",
    "params": [],
    "callers": [
      "do_query_mmu_info (vip_drv_interface.c:1016)"
    ],
    "callees": [
      "vipdrv_get_context",
      "vipdrv_mmu_page_get",
      "gen_mmu_id",
      "vipdrv_os_get_pid",
      "vipdrv_mmu_page_put",
      "vipdrv_mem_get_info"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: do_query_mmu_info (vip_drv_interface.c:1016)",
      "triggerSteps": [
        {
          "lbl": "K1: do_query_mmu_info (vip_drv_interface.c:1016)",
          "depth": 0,
          "loc": "do_query_mmu_info (vip_drv_interface.c:1016)",
          "desc": "Code-Graph 实证内核调用方 do_query_mmu_info (vip_drv_interface.c:1016)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_query_mmu_info()"
    },
    "lines": [
      [
        88,
        "vip_status_e vipdrv_mmu_query_mmu_info(vipdrv_query_mmu_info_t* info)"
      ],
      [
        89,
        "{"
      ],
      [
        90,
        "    vip_uint32_t i = 0;"
      ],
      [
        91,
        "    vipdrv_context_t* context = (vipdrv_context_t*)vipdrv_get_context(VIPDRV_CONTEXT_PROP_ALL);"
      ],
      [
        92,
        "    vipdrv_mem_property_t* mem_prop = VIP_NULL;"
      ],
      [
        93,
        "    vipdrv_mmu_info_t* mmu_info = VIP_NULL;"
      ],
      [
        94,
        "    vip_uint32_t stlb_mem_cnt = 0;"
      ],
      [
        95,
        "    vipdrv_mmu_id_t mmu_id = {0};"
      ],
      [
        96,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        97,
        ""
      ],
      [
        98,
        "    mem_prop = context->device[info->device_index].mem_prop;"
      ],
      [
        99,
        "    vipdrv_mmu_page_get(gen_mmu_id(vipdrv_os_get_pid(), info->task_id, mmu_id.mmu_prop_index), &mmu_info);"
      ],
      [
        100,
        "    vipAssert(VIP_NULL != mmu_info, \"mmu page is null\");"
      ],
      [
        101,
        "    if (0 == mmu_info->MTLB.mem_id) {"
      ],
      [
        102,
        "        PRINTK_E(\"get mmu info, page table is NULL\\n\");"
      ],
      [
        103,
        "        vipdrv_mmu_page_put(mmu_id);"
      ],
      [
        104,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        105,
        "    }"
      ],
      [
        106,
        ""
      ],
      [
        107,
        "    info->entry_physical = mem_prop->MMU_entry.physical;"
      ],
      [
        108,
        "    info->entry_size = mem_prop->MMU_entry.size;"
      ],
      [
        109,
        "    info->entry_mem_id = mem_prop->MMU_entry.mem_id;"
      ],
      [
        110,
        ""
      ],
      [
        111,
        "    info->mtlb_physical = mmu_info->MTLB.physical;"
      ],
      [
        112,
        "    info->mtlb_size = mmu_info->MTLB.size;"
      ],
      [
        113,
        "    info->mtlb_mem_id = mmu_info->MTLB.mem_id;"
      ],
      [
        114,
        ""
      ],
      [
        115,
        "    PRINTK_I(\"entry size=0x%x, mtlb size=0x%x\\n\", mem_prop->MMU_entry.size, mmu_info->MTLB.size);"
      ],
      [
        116,
        "    stlb_mem_cnt = mmu_info->STLB_memory[0] - 1;"
      ],
      [
        117,
        "    stlb_mem_cnt = stlb_mem_cnt <= MAX_STLB_MEM_CNT ? stlb_mem_cnt : MAX_STLB_MEM_CNT;"
      ],
      [
        118,
        "    for (i = 0; i < stlb_mem_cnt; i++) {"
      ],
      [
        119,
        "        info->stlb_mem_id[i] = mmu_info->STLB_memory[i + 1];"
      ],
      [
        120,
        "        vipdrv_mem_get_info(context, info->stlb_mem_id[i], VIP_NULL, VIP_NULL, &info->stlb_physical[i],"
      ],
      [
        121,
        "                            &info->stlb_size[i], VIP_NULL, VIP_NULL);"
      ],
      [
        122,
        "        PRINTK_I(\"stlb %d size=0x%x\\n\", i, info->stlb_size[i]);"
      ],
      [
        123,
        "    }"
      ],
      [
        124,
        ""
      ],
      [
        125,
        "    vipdrv_mmu_page_put(mmu_id);"
      ],
      [
        126,
        "onError:"
      ],
      [
        127,
        "    return status;"
      ],
      [
        128,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:ensure_STLB_capacity": {
    "fn": "ensure_STLB_capacity",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 131,
    "endLine": 232,
    "sig": "static vip_status_e ensure_STLB_capacity(vipdrv_mmu_info_t* mmu_info, vipdrv_mmu_page_type_e type)",
    "params": [],
    "callers": [
      "mmu_alloc_page_info (vip_drv_mmu.c:432)"
    ],
    "callees": [
      "vipdrv_mmu_page_macro",
      "vipdrv_mem_allocate_videomemory",
      "vipdrv_os_zero_memory",
      "vipdrv_os_allocate_memory",
      "vipdrv_os_copy_memory",
      "vipdrv_os_free_memory",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: mmu_alloc_page_info (vip_drv_mmu.c:432)",
      "triggerSteps": [
        {
          "lbl": "K1: mmu_alloc_page_info (vip_drv_mmu.c:432)",
          "depth": 0,
          "loc": "mmu_alloc_page_info (vip_drv_mmu.c:432)",
          "desc": "Code-Graph 实证内核调用方 mmu_alloc_page_info (vip_drv_mmu.c:432)"
        }
      ],
      "targetLabel": "内部调用 → ensure_STLB_capacity()"
    },
    "lines": [
      [
        131,
        "static vip_status_e ensure_STLB_capacity(vipdrv_mmu_info_t* mmu_info, vipdrv_mmu_page_type_e type)"
      ],
      [
        132,
        "{"
      ],
      [
        133,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        134,
        "    vip_uint32_t stlb_size = 0;"
      ],
      [
        135,
        ""
      ],
      [
        136,
        "    vipOnError(vipdrv_mmu_page_macro(type, VIP_NULL, &stlb_size, VIP_NULL, VIP_NULL, VIP_NULL, VIP_NULL));"
      ],
      [
        137,
        "    stlb_size *= sizeof(vip_uint32_t);"
      ],
      [
        138,
        ""
      ],
      [
        139,
        "    if (VIP_NULL == mmu_info->free_list[type].next) {"
      ],
      [
        140,
        "        vipdrv_STLB_info_t* STLB_info = VIP_NULL;"
      ],
      [
        141,
        "        vipdrv_STLB_info_t* new_STLB_info = VIP_NULL;"
      ],
      [
        142,
        "        vip_uint32_t i = 0;"
      ],
      [
        143,
        "        vip_uint8_t* logical = VIP_NULL;"
      ],
      [
        144,
        "        vip_physical_t physical = 0;"
      ],
      [
        145,
        "        if (VIPDRV_MMU_4K_PAGE == type) {"
      ],
      [
        146,
        "            vipdrv_mmu_id_t mmu_id = {0};"
      ],
      [
        147,
        "            vipdrv_video_memory_t STLB_memory = {0};"
      ],
      [
        148,
        "            vip_uint32_t flag = VIPDRV_VIDEO_MEM_ALLOC_CONTIGUOUS | VIPDRV_VIDEO_MEM_ALLOC_MAP_KERNEL |"
      ],
      [
        149,
        "                                VIPDRV_VIDEO_MEM_ALLOC_NO_MMU_PAGE | VIPDRV_VIDEO_MEM_ALLOC_MMU_PAGE_MEM;"
      ],
      [
        150,
        "#if !vpmdENABLE_VIDEO_MEMORY_CACHE"
      ],
      [
        151,
        "            flag |= VIPDRV_VIDEO_MEM_ALLOC_NONE_CACHE;"
      ],
      [
        152,
        "#endif"
      ],
      [
        153,
        "            STLB_memory.size = stlb_size * STLB_INFO_CNT;"
      ],
      [
        154,
        "            vipOnError(vipdrv_mem_allocate_videomemory("
      ],
      [
        155,
        "                        STLB_memory.size, &STLB_memory.mem_id, (void**)&STLB_memory.logical, &physical,"
      ],
      [
        156,
        "                        vipdMEMORY_ALIGN_SIZE, flag, mmu_id, mmu_info->mem_prop->device_vis, 0));"
      ],
      [
        157,
        "            vipdrv_os_zero_memory(STLB_memory.logical, STLB_memory.size);"
      ],
      [
        158,
        "            STLB_memory.physical = (vip_address_t)physical;"
      ],
      [
        159,
        "            logical = STLB_memory.logical;"
      ],
      [
        160,
        "            if ((mmu_info->MTLB.physical & 0xFF00000000) != (physical & 0xFF00000000)) {"
      ],
      [
        161,
        "                PRINTK_E(\"MTLB physical=0x%\"PRIx64\", STLB physical=0x%\"PRIx64\"\\n\","
      ],
      [
        162,
        "                         mmu_info->MTLB.physical, physical);"
      ],
      [
        163,
        "                vipGoOnError(VIP_ERROR_NOT_SUPPORTED);"
      ],
      [
        164,
        "            }"
      ],
      [
        165,
        ""
      ],
      [
        166,
        "            if (VIP_NULL == mmu_info->STLB_memory) {"
      ],
      [
        167,
        "                status = vipdrv_os_allocate_memory(sizeof(vip_uint32_t) * 2, (void**)&mmu_info->STLB_memory);"
      ],
      [
        168,
        "                if (VIP_SUCCESS != status) {"
      ],
      [
        169,
        "                    PRINTK_E(\"allocate memory for STLB memory array\\n\");"
      ],
      [
        170,
        "                    vipOnError(status);"
      ],
      [
        171,
        "                }"
      ],
      [
        172,
        "                vipdrv_os_zero_memory(mmu_info->STLB_memory, sizeof(vip_uint32_t) * 2);"
      ],
      [
        173,
        "                mmu_info->STLB_memory[0] = 2;"
      ],
      [
        174,
        "                mmu_info->STLB_memory[1] = STLB_memory.mem_id;"
      ],
      [
        175,
        "            } else {"
      ],
      [
        176,
        "                vip_uint32_t* temp = VIP_NULL;"
      ],
      [
        177,
        "                vip_uint32_t size = mmu_info->STLB_memory[0];"
      ],
      [
        178,
        "                vipOnError(vipdrv_os_allocate_memory(sizeof(vip_uint32_t) * (size + 1), (void**)&temp));"
      ],
      [
        179,
        "                vipdrv_os_zero_memory(temp, sizeof(vip_uint32_t) * (size + 1));"
      ],
      [
        180,
        "                vipdrv_os_copy_memory(temp, mmu_info->STLB_memory, size * sizeof(vip_uint32_t));"
      ],
      [
        181,
        "                vipdrv_os_free_memory(mmu_info->STLB_memory);"
      ],
      [
        182,
        "                mmu_info->STLB_memory = temp;"
      ],
      [
        183,
        "                mmu_info->STLB_memory[0] = size + 1;"
      ],
      [
        184,
        "                mmu_info->STLB_memory[size] = STLB_memory.mem_id;"
      ],
      [
        185,
        "            }"
      ],
      [
        186,
        "        } else {"
      ],
      [
        187,
        "            vipOnError(ensure_STLB_capacity(mmu_info, type + 1));"
      ],
      [
        188,
        "            STLB_info = mmu_info->free_list[type + 1].next;"
      ],
      [
        189,
        "            mmu_info->free_list[type + 1].next = STLB_info->next;"
      ],
      [
        190,
        "            STLB_info->next = VIP_NULL;"
      ],
      [
        191,
        ""
      ],
      [
        192,
        "            logical = STLB_info->logical;"
      ],
      [
        193,
        "            physical = STLB_info->physical;"
      ],
      [
        194,
        "        }"
      ],
      [
        195,
        ""
      ],
      [
        196,
        "    /* ... (102 lines total; see L131-232) ... */"
      ],
      [
        232,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:mmu_set_page": {
    "fn": "mmu_set_page",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 234,
    "endLine": 248,
    "sig": "static vip_uint32_t mmu_set_page(vip_uint32_t page_address, vip_uint32_t page_address_ext, vip_uint8_t writable)",
    "params": [],
    "callers": [
      "mmu_alloc_page_info (vip_drv_mmu.c:315)",
      "mmu_fill_stlb (vip_drv_mmu.c:584)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: mmu_alloc_page_info (vip_drv_mmu.c:315), mmu_fill_stlb (vip_drv_mmu.c:584)",
      "triggerSteps": [
        {
          "lbl": "K1: mmu_alloc_page_info (vip_drv_mmu.c:315)",
          "depth": 0,
          "loc": "mmu_alloc_page_info (vip_drv_mmu.c:315)",
          "desc": "Code-Graph 实证内核调用方 mmu_alloc_page_info (vip_drv_mmu.c:315)"
        },
        {
          "lbl": "K2: mmu_fill_stlb (vip_drv_mmu.c:584)",
          "depth": 1,
          "loc": "mmu_fill_stlb (vip_drv_mmu.c:584)",
          "desc": "Code-Graph 实证内核调用方 mmu_fill_stlb (vip_drv_mmu.c:584)"
        }
      ],
      "targetLabel": "内部调用 → mmu_set_page()"
    },
    "lines": [
      [
        234,
        "static vip_uint32_t mmu_set_page(vip_uint32_t page_address, vip_uint32_t page_address_ext,"
      ],
      [
        235,
        "                                 vip_uint8_t writable)"
      ],
      [
        236,
        "{"
      ],
      [
        237,
        "    vip_uint32_t l_align_address = page_address & ~((1 << 12) - 1);"
      ],
      [
        238,
        "    vip_uint32_t h_align_address = page_address_ext & 0xFF;"
      ],
      [
        239,
        "    vip_uint32_t entry = l_align_address | (h_align_address << 4)"
      ],
      [
        240,
        "#if MMU_PAGE_ALWAYS_WRITABLE"
      ],
      [
        241,
        "                         | (1 << 2)"
      ],
      [
        242,
        "#else"
      ],
      [
        243,
        "                         | ((writable & 0x1) << 2)"
      ],
      [
        244,
        "#endif"
      ],
      [
        245,
        "                         /* Enable exception */"
      ],
      [
        246,
        "                         | (1 << 1) | (1 << 0);"
      ],
      [
        247,
        "    return entry;"
      ],
      [
        248,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vip_drv_mmu_page_str": {
    "fn": "vip_drv_mmu_page_str",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 250,
    "endLine": 264,
    "sig": "vip_char_t* vip_drv_mmu_page_str(vipdrv_mmu_page_type_e type)",
    "params": [],
    "callers": [
      "mmu_alloc_page_info (vip_drv_mmu.c:397)",
      "mmu_alloc_page_info (vip_drv_mmu_stub.c:239)",
      "mmu_free_page_info (vip_drv_mmu.c:527)",
      "mmu_free_page_info (vip_drv_mmu_stub.c:349)",
      "vipdrv_dump_tlb (vip_drv_debug.c:295)",
      "vipdrv_mmu_map (vip_drv_mmu.c:1627)",
      "vipdrv_show_exception (vip_drv_debug.c:263)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: mmu_alloc_page_info (vip_drv_mmu.c:397), mmu_alloc_page_info (vip_drv_mmu_stub.c:239), mmu_free_page_info (vip_drv_mmu.c:527)",
      "triggerSteps": [
        {
          "lbl": "K1: mmu_alloc_page_info (vip_drv_mmu.c:397)",
          "depth": 0,
          "loc": "mmu_alloc_page_info (vip_drv_mmu.c:397)",
          "desc": "Code-Graph 实证内核调用方 mmu_alloc_page_info (vip_drv_mmu.c:397)"
        },
        {
          "lbl": "K2: mmu_alloc_page_info (vip_drv_mmu_stub.c:239)",
          "depth": 1,
          "loc": "mmu_alloc_page_info (vip_drv_mmu_stub.c:239)",
          "desc": "Code-Graph 实证内核调用方 mmu_alloc_page_info (vip_drv_mmu_stub.c:239)"
        }
      ],
      "targetLabel": "内部调用 → vip_drv_mmu_page_str()"
    },
    "lines": [
      [
        250,
        "vip_char_t* vip_drv_mmu_page_str(vipdrv_mmu_page_type_e type)"
      ],
      [
        251,
        "{"
      ],
      [
        252,
        "    switch (type) {"
      ],
      [
        253,
        "    case VIPDRV_MMU_16M_PAGE:"
      ],
      [
        254,
        "        return \"16M\";"
      ],
      [
        255,
        "    case VIPDRV_MMU_1M_PAGE:"
      ],
      [
        256,
        "        return \"1M\";"
      ],
      [
        257,
        "    case VIPDRV_MMU_64K_PAGE:"
      ],
      [
        258,
        "        return \"64K\";"
      ],
      [
        259,
        "    case VIPDRV_MMU_4K_PAGE:"
      ],
      [
        260,
        "        return \"4K\";"
      ],
      [
        261,
        "    default:"
      ],
      [
        262,
        "        return \"None\";"
      ],
      [
        263,
        "    }"
      ],
      [
        264,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:mmu_alloc_page_info": {
    "fn": "mmu_alloc_page_info",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 275,
    "endLine": 475,
    "sig": "static vip_status_e mmu_alloc_page_info(vipdrv_mmu_info_t* mmu_info, vipdrv_mmu_page_info_t* page_info, vip_uint32_t num_stlb, vip_uint8_t specified, vip_bool_e addr_over_4G)",
    "params": [],
    "callers": [
      "mmu_map_axi_sram (vip_drv_mmu.c:708)",
      "mmu_map_axi_sram (vip_drv_mmu_stub.c:390)",
      "mmu_map_memory_heap (vip_drv_mmu.c:873)",
      "mmu_map_mmu_flush (vip_drv_mmu.c:961)",
      "mmu_map_mmu_flush (vip_drv_mmu_stub.c:527)",
      "mmu_map_mmu_switch (vip_drv_mmu.c:1013)",
      "mmu_map_mmu_switch (vip_drv_mmu_stub.c:546)",
      "mmu_map_reserve_physical (vip_drv_mmu.c:779)",
      "mmu_map_reserve_physical (vip_drv_mmu_stub.c:487)",
      "mmu_map_vip_sram (vip_drv_mmu.c:645)",
      "mmu_map_vip_sram (vip_drv_mmu_stub.c:435)",
      "vipdrv_mmu_lock_va (vip_drv_mmu.c:1811)",
      "vipdrv_mmu_map_memory (vip_drv_mmu.c:1405)",
      "vipdrv_mmu_map_memory (vip_drv_mmu_stub.c:589)"
    ],
    "callees": [
      "vipdrv_mmu_page_macro",
      "mmu_set_page",
      "vip_drv_mmu_page_str",
      "ensure_STLB_capacity",
      "vipdrv_os_allocate_memory",
      "vipdrv_os_zero_memory",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: mmu_map_axi_sram (vip_drv_mmu.c:708), mmu_map_axi_sram (vip_drv_mmu_stub.c:390), mmu_map_memory_heap (vip_drv_mmu.c:873)",
      "triggerSteps": [
        {
          "lbl": "K1: mmu_map_axi_sram (vip_drv_mmu.c:708)",
          "depth": 0,
          "loc": "mmu_map_axi_sram (vip_drv_mmu.c:708)",
          "desc": "Code-Graph 实证内核调用方 mmu_map_axi_sram (vip_drv_mmu.c:708)"
        },
        {
          "lbl": "K2: mmu_map_axi_sram (vip_drv_mmu_stub.c:390)",
          "depth": 1,
          "loc": "mmu_map_axi_sram (vip_drv_mmu_stub.c:390)",
          "desc": "Code-Graph 实证内核调用方 mmu_map_axi_sram (vip_drv_mmu_stub.c:390)"
        }
      ],
      "targetLabel": "内部调用 → mmu_alloc_page_info()"
    },
    "lines": [
      [
        275,
        "static vip_status_e mmu_alloc_page_info(vipdrv_mmu_info_t* mmu_info, vipdrv_mmu_page_info_t* page_info,"
      ],
      [
        276,
        "                                        vip_uint32_t num_stlb, vip_uint8_t specified, vip_bool_e addr_over_4G)"
      ],
      [
        277,
        "{"
      ],
      [
        278,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        279,
        "    vip_uint32_t count = 0;"
      ],
      [
        280,
        "    vip_uint32_t stlb_entry_num = 0;"
      ],
      [
        281,
        "    vip_uint32_t default_value = DEFAULT_STLB_ENTRY_VALUE;"
      ],
      [
        282,
        "    vip_uint32_t mtlb_value = 0;"
      ],
      [
        283,
        "    vip_uint32_t page_type = 0;"
      ],
      [
        284,
        "    vip_uint32_t i = 0, j = 0;"
      ],
      [
        285,
        "    vip_uint32_t mtlb_index_4G = 0x100000000 / vipdMMU_PER_MTLB_MEMORY;"
      ],
      [
        286,
        ""
      ],
      [
        287,
        "#if !vpmdENABLE_40BITVA"
      ],
      [
        288,
        "    addr_over_4G = vip_false_e;"
      ],
      [
        289,
        "#endif"
      ],
      [
        290,
        "    if ((0 > (vip_int32_t)num_stlb) || (VIP_NULL == page_info)) {"
      ],
      [
        291,
        "        PRINTK_E(\"get stlb, parameter is 0 or tlb < 0\\n\");"
      ],
      [
        292,
        "        return VIP_ERROR_IO;"
      ],
      [
        293,
        "    }"
      ],
      [
        294,
        "    page_type = page_info->page_type;"
      ],
      [
        295,
        ""
      ],
      [
        296,
        "    vipOnError(vipdrv_mmu_page_macro(page_type, &mtlb_value, &stlb_entry_num, VIP_NULL, VIP_NULL, VIP_NULL,"
      ],
      [
        297,
        "                                     VIP_NULL));"
      ],
      [
        298,
        "    mtlb_value = (mtlb_value << 2) | (0 << 1) | (1 << 0);"
      ],
      [
        299,
        ""
      ],
      [
        300,
        "    if (VIPDRV_MMU_4K_PAGE == page_type) {"
      ],
      [
        301,
        "        if ((default_value & 0x5) == 0x5) {"
      ],
      [
        302,
        "            vip_uint32_t physical_low = 0;"
      ],
      [
        303,
        "            vip_uint32_t physical_high = 0;"
      ],
      [
        304,
        "            vip_physical_t physical = mmu_info->mem_prop->default_mem.physical;"
      ],
      [
        305,
        "            if ((0 == (physical & (vipdMMU_PAGE_4K_SIZE - 1))) &&"
      ],
      [
        306,
        "                (vipdMMU_PAGE_4K_SIZE == mmu_info->mem_prop->default_mem.size)) {"
      ],
      [
        307,
        "                physical_low = (vip_uint32_t)(physical & 0xFFFFFFFF);"
      ],
      [
        308,
        "                if (physical & 0xFFFFFFFF00000000ULL) {"
      ],
      [
        309,
        "                    vip_physical_t phy_tmp = physical >> 16;"
      ],
      [
        310,
        "                    physical_high = (vip_uint32_t)(phy_tmp >> 16);"
      ],
      [
        311,
        "                    if (physical_high > 0xFF) {"
      ],
      [
        312,
        "                        physical_high = physical_low = 0;"
      ],
      [
        313,
        "                    }"
      ],
      [
        314,
        "                }"
      ],
      [
        315,
        "                default_value = mmu_set_page(physical_low, physical_high, 1);"
      ],
      [
        316,
        "            }"
      ],
      [
        317,
        "        }"
      ],
      [
        318,
        "    }"
      ],
      [
        319,
        ""
      ],
      [
        320,
        "    if (vip_false_e == specified) {"
      ],
      [
        321,
        "        i = (vip_true_e == addr_over_4G) ? mtlb_index_4G : 0;"
      ],
      [
        322,
        "        for (; i < mmu_info->MTLB_cnt; i++) {"
      ],
      [
        323,
        "            vipdrv_MTLB_info_t* MTLB_info = &mmu_info->MTLB_info[i];"
      ],
      [
        324,
        "            if (mtlb_index_4G == i) {"
      ],
      [
        325,
        "                /* do not across 4G */"
      ],
      [
        326,
        "                count = 0;"
      ],
      [
        327,
        "            }"
      ],
      [
        328,
        ""
      ],
      [
        329,
        "            if (VIPDRV_MMU_NONE_PAGE == MTLB_info->type) {"
      ],
      [
        330,
        "                if (0 == count) {"
      ],
      [
        331,
        "                    page_info->mtlb_start = i;"
      ],
      [
        332,
        "                    page_info->stlb_start = 0;"
      ],
      [
        333,
        "                }"
      ],
      [
        334,
        "                if (count + stlb_entry_num >= num_stlb) {"
      ],
      [
        335,
        "                    page_info->mtlb_end = i;"
      ],
      [
        336,
        "                    page_info->stlb_end = num_stlb - count - 1;"
      ],
      [
        337,
        "                    count = num_stlb;"
      ],
      [
        338,
        "                    break;"
      ],
      [
        339,
        "                } else {"
      ],
      [
        340,
        "    /* ... (201 lines total; see L275-475) ... */"
      ],
      [
        475,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:mmu_free_page_info": {
    "fn": "mmu_free_page_info",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 482,
    "endLine": 531,
    "sig": "static vip_status_e mmu_free_page_info(vipdrv_mmu_info_t* mmu_info, vipdrv_mmu_page_info_t* page_info)",
    "params": [],
    "callers": [
      "vipdrv_mmu_unmap (vip_drv_mmu.c:1704)",
      "vipdrv_mmu_unmap (vip_drv_mmu_stub.c:690)"
    ],
    "callees": [
      "vipdrv_mmu_page_macro",
      "vipdrv_os_free_memory",
      "vip_drv_mmu_page_str",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mmu_unmap (vip_drv_mmu.c:1704), vipdrv_mmu_unmap (vip_drv_mmu_stub.c:690)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mmu_unmap (vip_drv_mmu.c:1704)",
          "depth": 0,
          "loc": "vipdrv_mmu_unmap (vip_drv_mmu.c:1704)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_unmap (vip_drv_mmu.c:1704)"
        },
        {
          "lbl": "K2: vipdrv_mmu_unmap (vip_drv_mmu_stub.c:690)",
          "depth": 1,
          "loc": "vipdrv_mmu_unmap (vip_drv_mmu_stub.c:690)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_unmap (vip_drv_mmu_stub.c:690)"
        }
      ],
      "targetLabel": "内部调用 → mmu_free_page_info()"
    },
    "lines": [
      [
        482,
        "static vip_status_e mmu_free_page_info(vipdrv_mmu_info_t* mmu_info, vipdrv_mmu_page_info_t* page_info)"
      ],
      [
        483,
        "{"
      ],
      [
        484,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        485,
        "    vip_uint32_t i = 0, j = 0;"
      ],
      [
        486,
        "    vip_uint32_t stlb_entry_num = 0;"
      ],
      [
        487,
        "    vip_uint32_t page_type = 0;"
      ],
      [
        488,
        ""
      ],
      [
        489,
        "    if (page_info == VIP_NULL) {"
      ],
      [
        490,
        "        PRINTK_E(\"free page info\\n\");"
      ],
      [
        491,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        492,
        "    }"
      ],
      [
        493,
        "    page_type = page_info->page_type;"
      ],
      [
        494,
        ""
      ],
      [
        495,
        "    vipOnError(vipdrv_mmu_page_macro(page_type, VIP_NULL, &stlb_entry_num, VIP_NULL, VIP_NULL, VIP_NULL,"
      ],
      [
        496,
        "                                     VIP_NULL));"
      ],
      [
        497,
        ""
      ],
      [
        498,
        "    for (i = page_info->mtlb_start; i <= page_info->mtlb_end; i++) {"
      ],
      [
        499,
        "        vipdrv_MTLB_info_t* MTLB_info = &mmu_info->MTLB_info[i];"
      ],
      [
        500,
        "        vip_uint32_t start = 0, end = stlb_entry_num - 1;"
      ],
      [
        501,
        "        if (i == page_info->mtlb_start) {"
      ],
      [
        502,
        "            start = page_info->stlb_start;"
      ],
      [
        503,
        "        }"
      ],
      [
        504,
        "        if (i == page_info->mtlb_end) {"
      ],
      [
        505,
        "            end = page_info->stlb_end;"
      ],
      [
        506,
        "        }"
      ],
      [
        507,
        ""
      ],
      [
        508,
        "        MTLB_info->used_cnt -= end - start + 1;"
      ],
      [
        509,
        "        for (j = start; j <= end; j++) {"
      ],
      [
        510,
        "            vip_uint32_t* stlb_logical = (vip_uint32_t*)MTLB_info->STLB->logical;"
      ],
      [
        511,
        "            _write_page_entry(stlb_logical + j, FREE_STLB_ENTRY_VALUE);"
      ],
      [
        512,
        "            MTLB_info->bitmap[j / UINT8_BIT_COUNT] &= ~(1 << (j % UINT8_BIT_COUNT));"
      ],
      [
        513,
        "        }"
      ],
      [
        514,
        ""
      ],
      [
        515,
        "        if (0 == MTLB_info->used_cnt) {"
      ],
      [
        516,
        "            MTLB_info->STLB->next = mmu_info->free_list[MTLB_info->type].next;"
      ],
      [
        517,
        "            mmu_info->free_list[MTLB_info->type].next = MTLB_info->STLB;"
      ],
      [
        518,
        "            MTLB_info->STLB = VIP_NULL;"
      ],
      [
        519,
        "            vipdrv_os_free_memory(MTLB_info->bitmap);"
      ],
      [
        520,
        "            MTLB_info->bitmap = VIP_NULL;"
      ],
      [
        521,
        "            MTLB_info->type = VIPDRV_MMU_NONE_PAGE;"
      ],
      [
        522,
        "        }"
      ],
      [
        523,
        "    }"
      ],
      [
        524,
        ""
      ],
      [
        525,
        "    PRINTK_D(\"free page mtlb: %d ~ %d, stlb : %d ~ %d, page type=%s\\n\", page_info->mtlb_start,"
      ],
      [
        526,
        "             page_info->mtlb_end, page_info->stlb_start, page_info->stlb_end,"
      ],
      [
        527,
        "             vip_drv_mmu_page_str(page_type));"
      ],
      [
        528,
        ""
      ],
      [
        529,
        "onError:"
      ],
      [
        530,
        "    return status;"
      ],
      [
        531,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:mmu_fill_stlb": {
    "fn": "mmu_fill_stlb",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 542,
    "endLine": 607,
    "sig": "static vip_status_e mmu_fill_stlb(vipdrv_mmu_info_t* mmu_info, vipdrv_mmu_page_info_t* info, vip_uint32_t physical_num, vip_physical_t* physical_table, vip_size_t* size_table, vip_uint8_t writable)",
    "params": [],
    "callers": [
      "mmu_map_axi_sram (vip_drv_mmu.c:723)",
      "mmu_map_memory_heap (vip_drv_mmu.c:913)",
      "mmu_map_mmu_flush (vip_drv_mmu.c:972)",
      "mmu_map_mmu_switch (vip_drv_mmu.c:1024)",
      "mmu_map_reserve_physical (vip_drv_mmu.c:813)",
      "vipdrv_mmu_map_memory (vip_drv_mmu.c:1460)"
    ],
    "callees": [
      "vipdrv_mmu_page_macro",
      "mmu_set_page",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: mmu_map_axi_sram (vip_drv_mmu.c:723), mmu_map_memory_heap (vip_drv_mmu.c:913), mmu_map_mmu_flush (vip_drv_mmu.c:972)",
      "triggerSteps": [
        {
          "lbl": "K1: mmu_map_axi_sram (vip_drv_mmu.c:723)",
          "depth": 0,
          "loc": "mmu_map_axi_sram (vip_drv_mmu.c:723)",
          "desc": "Code-Graph 实证内核调用方 mmu_map_axi_sram (vip_drv_mmu.c:723)"
        },
        {
          "lbl": "K2: mmu_map_memory_heap (vip_drv_mmu.c:913)",
          "depth": 1,
          "loc": "mmu_map_memory_heap (vip_drv_mmu.c:913)",
          "desc": "Code-Graph 实证内核调用方 mmu_map_memory_heap (vip_drv_mmu.c:913)"
        }
      ],
      "targetLabel": "内部调用 → mmu_fill_stlb()"
    },
    "lines": [
      [
        542,
        "static vip_status_e mmu_fill_stlb(vipdrv_mmu_info_t* mmu_info, vipdrv_mmu_page_info_t* info,"
      ],
      [
        543,
        "                                  vip_uint32_t physical_num, vip_physical_t* physical_table,"
      ],
      [
        544,
        "                                  vip_size_t* size_table, vip_uint8_t writable)"
      ],
      [
        545,
        "{"
      ],
      [
        546,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        547,
        "    vip_uint32_t i = 0;"
      ],
      [
        548,
        "    vip_uint32_t stlb_entry_num = 0;"
      ],
      [
        549,
        "    vip_uint32_t page_size = 0;"
      ],
      [
        550,
        "    vip_uint32_t page_mask = 0;"
      ],
      [
        551,
        "    vip_uint32_t page_type = info->page_type;"
      ],
      [
        552,
        "    vip_uint32_t mtlb_start = info->mtlb_start;"
      ],
      [
        553,
        "    vip_uint32_t stlb_start = info->stlb_start;"
      ],
      [
        554,
        ""
      ],
      [
        555,
        "    if (VIP_NULL == mmu_info) {"
      ],
      [
        556,
        "        PRINTK_E(\"fill stlb, parameter is NULL\\n\");"
      ],
      [
        557,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        558,
        "    }"
      ],
      [
        559,
        ""
      ],
      [
        560,
        "    vipOnError(vipdrv_mmu_page_macro(page_type, VIP_NULL, &stlb_entry_num, VIP_NULL, VIP_NULL, &page_mask,"
      ],
      [
        561,
        "                                     &page_size));"
      ],
      [
        562,
        ""
      ],
      [
        563,
        "    for (i = 0; i < physical_num; i++) {"
      ],
      [
        564,
        "        vip_uint32_t entry_value = 0;"
      ],
      [
        565,
        "        vip_physical_t physical = physical_table[i] & ~(vip_address_t)page_mask;"
      ],
      [
        566,
        "        vip_physical_t physical_end = physical_table[i] + size_table[i];"
      ],
      [
        567,
        "        vip_physical_t physical_low = 0;"
      ],
      [
        568,
        "        vip_physical_t physical_high = 0;"
      ],
      [
        569,
        "        vip_uint32_t* stlb_logical = VIP_NULL;"
      ],
      [
        570,
        "        while (physical < physical_end) {"
      ],
      [
        571,
        "            physical_low = (vip_uint32_t)(physical & 0xFFFFFFFF);"
      ],
      [
        572,
        "            if (physical & 0xFFFFFFFF00000000ULL) {"
      ],
      [
        573,
        "                /* make 32-bits system happy */"
      ],
      [
        574,
        "                vip_physical_t phy_tmp = physical >> 16;"
      ],
      [
        575,
        "                physical_high = (vip_uint32_t)(phy_tmp >> 16);"
      ],
      [
        576,
        "                if (physical_high > 0xFF) {"
      ],
      [
        577,
        "                    PRINTK_E(\"fill mem stlb physical=0x%\"PRIx64\", high=0x%x, low=0x%x\\n\", physical,"
      ],
      [
        578,
        "                             physical_high, physical_low);"
      ],
      [
        579,
        "                    vipGoOnError(VIP_ERROR_NOT_SUPPORTED);"
      ],
      [
        580,
        "                }"
      ],
      [
        581,
        "            } else {"
      ],
      [
        582,
        "                physical_high = 0;"
      ],
      [
        583,
        "            }"
      ],
      [
        584,
        "            entry_value = mmu_set_page(physical_low, physical_high, writable);"
      ],
      [
        585,
        "            stlb_logical = (vip_uint32_t*)mmu_info->MTLB_info[mtlb_start].STLB->logical;"
      ],
      [
        586,
        "            _write_page_entry(stlb_logical + stlb_start, entry_value);"
      ],
      [
        587,
        ""
      ],
      [
        588,
        "#if ENABLE_MMU_MAPPING_LOG"
      ],
      [
        589,
        "            PRINTK(\"map index=%d, mtlb=%d, stlb=%d, physical=0x%\"PRIx64\"\\n\", i, mtlb_start, stlb_start,"
      ],
      [
        590,
        "                   physical);"
      ],
      [
        591,
        "#endif"
      ],
      [
        592,
        ""
      ],
      [
        593,
        "            physical += page_size;"
      ],
      [
        594,
        "            stlb_start++;"
      ],
      [
        595,
        ""
      ],
      [
        596,
        "            if (stlb_start >= stlb_entry_num) {"
      ],
      [
        597,
        "                mtlb_start++;"
      ],
      [
        598,
        "                stlb_start = 0;"
      ],
      [
        599,
        "            }"
      ],
      [
        600,
        "        }"
      ],
      [
        601,
        "    }"
      ],
      [
        602,
        ""
      ],
      [
        603,
        "    return status;"
      ],
      [
        604,
        "onError:"
      ],
      [
        605,
        "    VIPDRV_DUMP_STACK();"
      ],
      [
        606,
        "    return status;"
      ],
      [
        607,
        "    /* ... (66 lines total; see L542-607) ... */"
      ],
      [
        607,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:mmu_map_vip_sram": {
    "fn": "mmu_map_vip_sram",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 612,
    "endLine": 669,
    "sig": "static vip_status_e mmu_map_vip_sram(vipdrv_mmu_info_t* mmu_info)",
    "params": [],
    "callers": [
      "vipdrv_mmu_init (vip_drv_mmu_stub.c:712)",
      "vipdrv_mmu_page_init (vip_drv_mmu.c:1926)"
    ],
    "callees": [
      "vipdrv_get_context",
      "vipdrv_mmu_page_macro",
      "mmu_alloc_page_info",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mmu_init (vip_drv_mmu_stub.c:712), vipdrv_mmu_page_init (vip_drv_mmu.c:1926)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mmu_init (vip_drv_mmu_stub.c:712)",
          "depth": 0,
          "loc": "vipdrv_mmu_init (vip_drv_mmu_stub.c:712)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_init (vip_drv_mmu_stub.c:712)"
        },
        {
          "lbl": "K2: vipdrv_mmu_page_init (vip_drv_mmu.c:1926)",
          "depth": 1,
          "loc": "vipdrv_mmu_page_init (vip_drv_mmu.c:1926)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_page_init (vip_drv_mmu.c:1926)"
        }
      ],
      "targetLabel": "内部调用 → mmu_map_vip_sram()"
    },
    "lines": [
      [
        612,
        "static vip_status_e mmu_map_vip_sram(vipdrv_mmu_info_t* mmu_info)"
      ],
      [
        613,
        "{"
      ],
      [
        614,
        "    vipdrv_context_t* context = (vipdrv_context_t*)vipdrv_get_context(VIPDRV_CONTEXT_PROP_ALL);"
      ],
      [
        615,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        616,
        "    vipdrv_mmu_page_info_t info = {0};"
      ],
      [
        617,
        "    vip_int32_t num_stlb = 0;"
      ],
      [
        618,
        "    vip_uint32_t i = 0;"
      ],
      [
        619,
        "    vip_uint32_t vip_sram_size = 0;"
      ],
      [
        620,
        "    vip_uint32_t stlb_shift = 0;"
      ],
      [
        621,
        "    vip_uint32_t stlb_mask = 0;"
      ],
      [
        622,
        "    vip_uint32_t stlb_entry_num = 0;"
      ],
      [
        623,
        "    vip_uint32_t page_size = 0;"
      ],
      [
        624,
        "#if vpmdENABLE_40BITVA"
      ],
      [
        625,
        "    vip_uint32_t page_type = VIPDRV_MMU_16M_PAGE;"
      ],
      [
        626,
        "#else"
      ],
      [
        627,
        "    vip_uint32_t page_type = VIPDRV_MMU_1M_PAGE;"
      ],
      [
        628,
        "#endif"
      ],
      [
        629,
        "    vipdrv_mmu_page_macro(page_type, VIP_NULL, &stlb_entry_num, &stlb_shift, &stlb_mask, VIP_NULL,"
      ],
      [
        630,
        "                          &page_size);"
      ],
      [
        631,
        ""
      ],
      [
        632,
        "    for (i = 0; i < vipdMP_NUM; i++) {"
      ],
      [
        633,
        "        vip_sram_size = VIP_MAX(context->vip_sram_size[i], vip_sram_size);"
      ],
      [
        634,
        "    }"
      ],
      [
        635,
        ""
      ],
      [
        636,
        "    num_stlb = (vip_sram_size + page_size - 1) / page_size;"
      ],
      [
        637,
        "    if (num_stlb > 0) {"
      ],
      [
        638,
        "        PRINTK_D(\"mapping VIP-SRAM size=0x%x..\\n\", vip_sram_size);"
      ],
      [
        639,
        "        info.page_type = page_type;"
      ],
      [
        640,
        "        context->vip_sram_address = 0x400000;"
      ],
      [
        641,
        ""
      ],
      [
        642,
        "        if (0 == context->vip_sram_address) {"
      ],
      [
        643,
        "#define MAP_OFFSET_M 4"
      ],
      [
        644,
        "            num_stlb = num_stlb + MAP_OFFSET_M + RESERVED_PAGE_NUM;"
      ],
      [
        645,
        "            vipOnError(mmu_alloc_page_info(mmu_info, &info, num_stlb, 0, vip_false_e));"
      ],
      [
        646,
        "            context->vip_sram_address = ((vip_virtual_t)info.mtlb_start << vipdMMU_MTLB_SHIFT) |"
      ],
      [
        647,
        "                                        (((vip_virtual_t)info.stlb_start + MAP_OFFSET_M) << stlb_shift);"
      ],
      [
        648,
        "#undef MAP_OFFSET_M"
      ],
      [
        649,
        "        } else {"
      ],
      [
        650,
        "            info.mtlb_start = (context->vip_sram_address & vipdMMU_MTLB_MASK) >> vipdMMU_MTLB_SHIFT;"
      ],
      [
        651,
        "            info.stlb_start = (context->vip_sram_address & stlb_mask) >> stlb_shift;"
      ],
      [
        652,
        "            /* align to a mtlb block */"
      ],
      [
        653,
        "            num_stlb = stlb_entry_num * info.mtlb_start + info.stlb_start + num_stlb + RESERVED_PAGE_NUM;"
      ],
      [
        654,
        "            info.mtlb_start = 0;"
      ],
      [
        655,
        "            info.stlb_start = 0;"
      ],
      [
        656,
        "            vipOnError(mmu_alloc_page_info(mmu_info, &info, num_stlb, 1, vip_false_e));"
      ],
      [
        657,
        "        }"
      ],
      [
        658,
        ""
      ],
      [
        659,
        "        PRINTK_D(\"mmu map vip sram size=0x%xbytes, mtlb : %d ~ %d, stlb : %d ~ %d, virtual=0x%08x\\n\","
      ],
      [
        660,
        "                 vip_sram_size, info.mtlb_start, info.mtlb_end, info.stlb_start, info.stlb_end,"
      ],
      [
        661,
        "                 context->vip_sram_address);"
      ],
      [
        662,
        "    }"
      ],
      [
        663,
        ""
      ],
      [
        664,
        "    return status;"
      ],
      [
        665,
        ""
      ],
      [
        666,
        "onError:"
      ],
      [
        667,
        "    PRINTK_E(\"map VIP-SRAM status=%d.\\n\", status);"
      ],
      [
        668,
        "    return status;"
      ],
      [
        669,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:mmu_map_axi_sram": {
    "fn": "mmu_map_axi_sram",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 674,
    "endLine": 734,
    "sig": "static vip_status_e mmu_map_axi_sram(vipdrv_mmu_info_t* mmu_info)",
    "params": [],
    "callers": [
      "vipdrv_mmu_init (vip_drv_mmu_stub.c:718)",
      "vipdrv_mmu_page_init (vip_drv_mmu.c:1932)"
    ],
    "callees": [
      "vipdrv_get_context",
      "vipdrv_mmu_page_macro",
      "mmu_alloc_page_info",
      "mmu_fill_stlb",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mmu_init (vip_drv_mmu_stub.c:718), vipdrv_mmu_page_init (vip_drv_mmu.c:1932)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mmu_init (vip_drv_mmu_stub.c:718)",
          "depth": 0,
          "loc": "vipdrv_mmu_init (vip_drv_mmu_stub.c:718)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_init (vip_drv_mmu_stub.c:718)"
        },
        {
          "lbl": "K2: vipdrv_mmu_page_init (vip_drv_mmu.c:1932)",
          "depth": 1,
          "loc": "vipdrv_mmu_page_init (vip_drv_mmu.c:1932)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_page_init (vip_drv_mmu.c:1932)"
        }
      ],
      "targetLabel": "内部调用 → mmu_map_axi_sram()"
    },
    "lines": [
      [
        674,
        "static vip_status_e mmu_map_axi_sram(vipdrv_mmu_info_t* mmu_info)"
      ],
      [
        675,
        "{"
      ],
      [
        676,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        677,
        "    vipdrv_context_t* context = (vipdrv_context_t*)vipdrv_get_context(VIPDRV_CONTEXT_PROP_ALL);"
      ],
      [
        678,
        "    vipdrv_mmu_page_info_t info = {0};"
      ],
      [
        679,
        "    vip_int32_t num_stlb = 0;"
      ],
      [
        680,
        "    vip_physical_t axi_physical = context->axi_sram_physical;"
      ],
      [
        681,
        "    vip_uint32_t offset = 0;"
      ],
      [
        682,
        "    vip_size_t axi_sram_size = 0;"
      ],
      [
        683,
        "    vip_uint32_t i = 0;"
      ],
      [
        684,
        "    vip_uint32_t stlb_shift = 0;"
      ],
      [
        685,
        "    vip_uint32_t stlb_mask = 0;"
      ],
      [
        686,
        "    vip_uint32_t page_mask = 0;"
      ],
      [
        687,
        "    vip_uint32_t page_size = 0;"
      ],
      [
        688,
        "#if vpmdENABLE_40BITVA"
      ],
      [
        689,
        "    vip_uint32_t page_type = VIPDRV_MMU_16M_PAGE;"
      ],
      [
        690,
        "#else"
      ],
      [
        691,
        "    vip_uint32_t page_type = VIPDRV_MMU_1M_PAGE;"
      ],
      [
        692,
        "#endif"
      ],
      [
        693,
        "    vipdrv_mmu_page_macro(page_type, VIP_NULL, VIP_NULL, &stlb_shift, &stlb_mask, &page_mask, &page_size);"
      ],
      [
        694,
        "    offset = (vip_uint32_t)(axi_physical & page_mask);"
      ],
      [
        695,
        ""
      ],
      [
        696,
        "    for (i = 0; i < context->device_count; i++) {"
      ],
      [
        697,
        "        axi_sram_size += context->axi_sram_size[i];"
      ],
      [
        698,
        "    }"
      ],
      [
        699,
        "    if (axi_sram_size == 0) {"
      ],
      [
        700,
        "        return VIP_SUCCESS;"
      ],
      [
        701,
        "    }"
      ],
      [
        702,
        "    num_stlb = (axi_sram_size + offset + page_size - 1) / page_size;"
      ],
      [
        703,
        ""
      ],
      [
        704,
        "    if (num_stlb > 0) {"
      ],
      [
        705,
        "        PRINTK_D(\"mapping AXI-SRAM size=0x%x..\\n\", axi_sram_size);"
      ],
      [
        706,
        "        info.page_type = page_type;"
      ],
      [
        707,
        "        if (0 == context->axi_sram_address) {"
      ],
      [
        708,
        "            vipOnError(mmu_alloc_page_info(mmu_info, &info, num_stlb, 0, vip_false_e));"
      ],
      [
        709,
        "            context->axi_sram_address = ((vip_virtual_t)info.mtlb_start << vipdMMU_MTLB_SHIFT) |"
      ],
      [
        710,
        "                                        ((vip_virtual_t)info.stlb_start << stlb_shift) | offset;"
      ],
      [
        711,
        "        } else {"
      ],
      [
        712,
        "            info.mtlb_start ="
      ],
      [
        713,
        "                        ((vip_virtual_t)context->axi_sram_address & vipdMMU_MTLB_MASK) >> vipdMMU_MTLB_SHIFT;"
      ],
      [
        714,
        "            info.stlb_start = ((vip_virtual_t)context->axi_sram_address & stlb_mask) >> stlb_shift;"
      ],
      [
        715,
        "            vipOnError(mmu_alloc_page_info(mmu_info, &info, num_stlb, 1, vip_false_e));"
      ],
      [
        716,
        "        }"
      ],
      [
        717,
        ""
      ],
      [
        718,
        "        PRINTK_D(\"mmu map axi sram size=0x%xbytes, mtlb: %d  ~ %d, stlb: %d ~ %d, \""
      ],
      [
        719,
        "                 \"physical=0x%10x to virtual=0x%\"PRIx64\"\\n\","
      ],
      [
        720,
        "                 axi_sram_size, info.mtlb_start, info.mtlb_end, info.stlb_start, info.stlb_end, axi_physical,"
      ],
      [
        721,
        "                 context->axi_sram_address);"
      ],
      [
        722,
        ""
      ],
      [
        723,
        "        status = mmu_fill_stlb(mmu_info, &info, 1, &axi_physical, &axi_sram_size, 1);"
      ],
      [
        724,
        "        if (status != VIP_SUCCESS) {"
      ],
      [
        725,
        "            PRINTK_E(\"fill stlb in map AXI SRAM, status=%d.\\n\", status);"
      ],
      [
        726,
        "        }"
      ],
      [
        727,
        "    }"
      ],
      [
        728,
        ""
      ],
      [
        729,
        "    return status;"
      ],
      [
        730,
        ""
      ],
      [
        731,
        "onError:"
      ],
      [
        732,
        "    PRINTK_E(\"map AXI-SRAM status=%d.\\n\", status);"
      ],
      [
        733,
        "    return status;"
      ],
      [
        734,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:mmu_map_reserve_physical": {
    "fn": "mmu_map_reserve_physical",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 737,
    "endLine": 823,
    "sig": "static vip_status_e mmu_map_reserve_physical(vipdrv_mmu_info_t* mmu_info)",
    "params": [],
    "callers": [
      "vipdrv_mmu_init (vip_drv_mmu_stub.c:725)",
      "vipdrv_mmu_page_init (vip_drv_mmu.c:1939)"
    ],
    "callees": [
      "vipdrv_get_context",
      "vipdrv_mmu_page_macro",
      "mmu_alloc_page_info",
      "mmu_fill_stlb"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mmu_init (vip_drv_mmu_stub.c:725), vipdrv_mmu_page_init (vip_drv_mmu.c:1939)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mmu_init (vip_drv_mmu_stub.c:725)",
          "depth": 0,
          "loc": "vipdrv_mmu_init (vip_drv_mmu_stub.c:725)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_init (vip_drv_mmu_stub.c:725)"
        },
        {
          "lbl": "K2: vipdrv_mmu_page_init (vip_drv_mmu.c:1939)",
          "depth": 1,
          "loc": "vipdrv_mmu_page_init (vip_drv_mmu.c:1939)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_page_init (vip_drv_mmu.c:1939)"
        }
      ],
      "targetLabel": "内部调用 → mmu_map_reserve_physical()"
    },
    "lines": [
      [
        737,
        "static vip_status_e mmu_map_reserve_physical(vipdrv_mmu_info_t* mmu_info)"
      ],
      [
        738,
        "{"
      ],
      [
        739,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        740,
        "    vipdrv_context_t* context = (vipdrv_context_t*)vipdrv_get_context(VIPDRV_CONTEXT_PROP_ALL);"
      ],
      [
        741,
        "    vip_physical_t reserve_phy_base = context->reserve_phy_base;"
      ],
      [
        742,
        "    vip_size_t reserve_size = context->reserve_phy_size;"
      ],
      [
        743,
        "    vip_uint32_t m_start = 0;"
      ],
      [
        744,
        "    vip_uint32_t s_start = 0;"
      ],
      [
        745,
        "    vip_int32_t num_stlb = 0;"
      ],
      [
        746,
        "    vipdrv_mmu_page_info_t info = {0};"
      ],
      [
        747,
        "    vip_uint32_t offset = 0;"
      ],
      [
        748,
        "    vip_uint32_t stlb_shift = 0;"
      ],
      [
        749,
        "    vip_uint32_t stlb_mask = 0;"
      ],
      [
        750,
        "    vip_uint32_t stlb_entry_num = 0;"
      ],
      [
        751,
        "    vip_uint32_t page_size = 0;"
      ],
      [
        752,
        "    vip_uint32_t page_mask = 0;"
      ],
      [
        753,
        "#if vpmdENABLE_40BITVA"
      ],
      [
        754,
        "    vip_uint32_t page_type = VIPDRV_MMU_16M_PAGE;"
      ],
      [
        755,
        "#else"
      ],
      [
        756,
        "    vip_uint32_t page_type = VIPDRV_MMU_1M_PAGE;"
      ],
      [
        757,
        "#endif"
      ],
      [
        758,
        "    vipdrv_mmu_page_macro(page_type, VIP_NULL, &stlb_entry_num, &stlb_shift, &stlb_mask, &page_mask,"
      ],
      [
        759,
        "                          &page_size);"
      ],
      [
        760,
        ""
      ],
      [
        761,
        "    if (0 == reserve_size) {"
      ],
      [
        762,
        "        return status;"
      ],
      [
        763,
        "    }"
      ],
      [
        764,
        "    if (reserve_size > vipdMMU_TOTAL_SIZE) {"
      ],
      [
        765,
        "        PRINTK_E(\"reserve physical size %d is bigger than video memory size %d\\n\", reserve_size,"
      ],
      [
        766,
        "                 vipdMMU_TOTAL_SIZE);"
      ],
      [
        767,
        "        return VIP_ERROR_IO;"
      ],
      [
        768,
        "    }"
      ],
      [
        769,
        ""
      ],
      [
        770,
        "    offset = (vip_uint32_t)(reserve_phy_base & page_mask);"
      ],
      [
        771,
        "    /* 16Mbytes per-MTLB, 1Mbytes per-STLB */"
      ],
      [
        772,
        "    num_stlb = (reserve_size + offset + page_size - 1) / page_size;"
      ],
      [
        773,
        ""
      ],
      [
        774,
        "    if (num_stlb > 0) {"
      ],
      [
        775,
        "        PRINTK_D(\"mapping reserve physical..\\n\");"
      ],
      [
        776,
        "        info.page_type = page_type;"
      ],
      [
        777,
        "        num_stlb += RESERVED_PAGE_NUM;"
      ],
      [
        778,
        "        if (0 == context->reserve_virtual) {"
      ],
      [
        779,
        "            vipOnError(mmu_alloc_page_info(mmu_info, &info, num_stlb, 0, vip_false_e));"
      ],
      [
        780,
        ""
      ],
      [
        781,
        "            m_start = info.mtlb_start;"
      ],
      [
        782,
        "            s_start = info.stlb_start;"
      ],
      [
        783,
        "            if ((s_start + RESERVED_PAGE_NUM) >= stlb_entry_num) {"
      ],
      [
        784,
        "                s_start = s_start + RESERVED_PAGE_NUM - stlb_entry_num;"
      ],
      [
        785,
        "                m_start += 1;"
      ],
      [
        786,
        "            } else {"
      ],
      [
        787,
        "                s_start += RESERVED_PAGE_NUM;"
      ],
      [
        788,
        "            }"
      ],
      [
        789,
        "            context->reserve_virtual = ((vip_virtual_t)m_start << vipdMMU_MTLB_SHIFT) |"
      ],
      [
        790,
        "                                       ((vip_virtual_t)s_start << stlb_shift) | offset;"
      ],
      [
        791,
        "        } else {"
      ],
      [
        792,
        "            m_start = (context->reserve_virtual & vipdMMU_MTLB_MASK) >> vipdMMU_MTLB_SHIFT;"
      ],
      [
        793,
        "            s_start = (context->reserve_virtual & stlb_mask) >> stlb_shift;"
      ],
      [
        794,
        "            if (s_start >= RESERVED_PAGE_NUM) {"
      ],
      [
        795,
        "                info.mtlb_start = m_start;"
      ],
      [
        796,
        "                info.stlb_start = s_start - RESERVED_PAGE_NUM;"
      ],
      [
        797,
        "            } else {"
      ],
      [
        798,
        "                info.mtlb_start = m_start - 1;"
      ],
      [
        799,
        "                info.stlb_start = s_start + stlb_entry_num - RESERVED_PAGE_NUM;"
      ],
      [
        800,
        "            }"
      ],
      [
        801,
        "            vipOnError(mmu_alloc_page_info(mmu_info, &info, num_stlb, 1, vip_false_e));"
      ],
      [
        802,
        "    /* ... (87 lines total; see L737-823) ... */"
      ],
      [
        823,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:mmu_map_memory_heap": {
    "fn": "mmu_map_memory_heap",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 830,
    "endLine": 933,
    "sig": "static vip_status_e mmu_map_memory_heap(vipdrv_mmu_info_t* mmu_info, vipdrv_alloc_mgt_heap_t* heap)",
    "params": [],
    "callers": [
      "vipdrv_mmu_map_heap_list (vip_drv_mmu.c:1867)"
    ],
    "callees": [
      "vipdrv_mmu_page_macro",
      "mmu_alloc_page_info",
      "vipdrv_heap_dump",
      "mmu_fill_stlb",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mmu_map_heap_list (vip_drv_mmu.c:1867)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mmu_map_heap_list (vip_drv_mmu.c:1867)",
          "depth": 0,
          "loc": "vipdrv_mmu_map_heap_list (vip_drv_mmu.c:1867)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_map_heap_list (vip_drv_mmu.c:1867)"
        }
      ],
      "targetLabel": "内部调用 → mmu_map_memory_heap()"
    },
    "lines": [
      [
        830,
        "static vip_status_e mmu_map_memory_heap(vipdrv_mmu_info_t* mmu_info, vipdrv_alloc_mgt_heap_t* heap)"
      ],
      [
        831,
        "{"
      ],
      [
        832,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        833,
        "    vip_physical_t heap_phy_base = heap->physical;"
      ],
      [
        834,
        "    vip_size_t heap_size = heap->total_size;"
      ],
      [
        835,
        "    vip_uint32_t m_start = 0;"
      ],
      [
        836,
        "    vip_uint32_t s_start = 0;"
      ],
      [
        837,
        "    vip_int32_t num_stlb = 0;"
      ],
      [
        838,
        "    vipdrv_mmu_page_info_t info = {0};"
      ],
      [
        839,
        "    vip_uint32_t offset = 0;"
      ],
      [
        840,
        "    vip_uint32_t stlb_shift = 0;"
      ],
      [
        841,
        "    vip_uint32_t stlb_mask = 0;"
      ],
      [
        842,
        "    vip_uint32_t stlb_entry_num = 0;"
      ],
      [
        843,
        "    vip_uint32_t page_size = 0;"
      ],
      [
        844,
        "    vip_uint32_t page_mask = 0;"
      ],
      [
        845,
        "#if vpmdENABLE_40BITVA"
      ],
      [
        846,
        "    vip_uint32_t page_type = VIPDRV_MMU_16M_PAGE;"
      ],
      [
        847,
        "#else"
      ],
      [
        848,
        "    vip_uint32_t page_type = VIPDRV_MMU_1M_PAGE;"
      ],
      [
        849,
        "#endif"
      ],
      [
        850,
        ""
      ],
      [
        851,
        "    if (0 == heap->allocator_mgt.allocator.mmu_map) {"
      ],
      [
        852,
        "        return status;"
      ],
      [
        853,
        "    }"
      ],
      [
        854,
        ""
      ],
      [
        855,
        "    vipdrv_mmu_page_macro(page_type, VIP_NULL, &stlb_entry_num, &stlb_shift, &stlb_mask, &page_mask,"
      ],
      [
        856,
        "                          &page_size);"
      ],
      [
        857,
        ""
      ],
      [
        858,
        "    if (heap_size > vipdMMU_TOTAL_SIZE) {"
      ],
      [
        859,
        "        PRINTK_E(\"video memory heap size %d is bigger than video memory size %d\\n\", heap_size,"
      ],
      [
        860,
        "                 vipdMMU_TOTAL_SIZE);"
      ],
      [
        861,
        "        return VIP_ERROR_IO;"
      ],
      [
        862,
        "    }"
      ],
      [
        863,
        ""
      ],
      [
        864,
        "    offset = (vip_uint32_t)(heap_phy_base & page_mask);"
      ],
      [
        865,
        "    /* 16Mbytes per-MTLB, 1Mbytes per-STLB */"
      ],
      [
        866,
        "    num_stlb = (heap_size + offset + page_size - 1) / page_size;"
      ],
      [
        867,
        ""
      ],
      [
        868,
        "    if (num_stlb > 0) {"
      ],
      [
        869,
        "        PRINTK_D(\"mapping video memory heap..\\n\");"
      ],
      [
        870,
        "        num_stlb += RESERVED_PAGE_NUM;"
      ],
      [
        871,
        "        info.page_type = page_type;"
      ],
      [
        872,
        "        if (vip_false_e == heap->mapped_mmu) {"
      ],
      [
        873,
        "            vipOnError(mmu_alloc_page_info(mmu_info, &info, num_stlb, 0, vip_false_e));"
      ],
      [
        874,
        ""
      ],
      [
        875,
        "            m_start = info.mtlb_start;"
      ],
      [
        876,
        "            s_start = info.stlb_start;"
      ],
      [
        877,
        "            if ((s_start + RESERVED_PAGE_NUM) >= stlb_entry_num) {"
      ],
      [
        878,
        "                s_start = s_start + RESERVED_PAGE_NUM - stlb_entry_num;"
      ],
      [
        879,
        "                m_start += 1;"
      ],
      [
        880,
        "            } else {"
      ],
      [
        881,
        "                s_start += RESERVED_PAGE_NUM;"
      ],
      [
        882,
        "            }"
      ],
      [
        883,
        ""
      ],
      [
        884,
        "            heap->virtual = ((vip_virtual_t)m_start << vipdMMU_MTLB_SHIFT) |"
      ],
      [
        885,
        "                            ((vip_virtual_t)s_start << stlb_shift) | offset;"
      ],
      [
        886,
        "            heap->mapped_mmu = vip_true_e;"
      ],
      [
        887,
        "        } else {"
      ],
      [
        888,
        "            m_start = (heap->virtual & vipdMMU_MTLB_MASK) >> vipdMMU_MTLB_SHIFT;"
      ],
      [
        889,
        "            s_start = (heap->virtual & stlb_mask) >> stlb_shift;"
      ],
      [
        890,
        "            if (s_start >= RESERVED_PAGE_NUM) {"
      ],
      [
        891,
        "                info.mtlb_start = m_start;"
      ],
      [
        892,
        "                info.stlb_start = s_start - RESERVED_PAGE_NUM;"
      ],
      [
        893,
        "            } else {"
      ],
      [
        894,
        "                info.mtlb_start = m_start - 1;"
      ],
      [
        895,
        "    /* ... (104 lines total; see L830-933) ... */"
      ],
      [
        933,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:mmu_map_mmu_flush": {
    "fn": "mmu_map_mmu_flush",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 936,
    "endLine": 982,
    "sig": "static vip_status_e mmu_map_mmu_flush(vipdrv_mmu_info_t* mmu_info)",
    "params": [],
    "callers": [
      "vipdrv_mmu_init (vip_drv_mmu_stub.c:728)",
      "vipdrv_mmu_page_init (vip_drv_mmu.c:1942)"
    ],
    "callees": [
      "vipdrv_mmu_page_macro",
      "mmu_alloc_page_info",
      "mmu_fill_stlb",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mmu_init (vip_drv_mmu_stub.c:728), vipdrv_mmu_page_init (vip_drv_mmu.c:1942)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mmu_init (vip_drv_mmu_stub.c:728)",
          "depth": 0,
          "loc": "vipdrv_mmu_init (vip_drv_mmu_stub.c:728)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_init (vip_drv_mmu_stub.c:728)"
        },
        {
          "lbl": "K2: vipdrv_mmu_page_init (vip_drv_mmu.c:1942)",
          "depth": 1,
          "loc": "vipdrv_mmu_page_init (vip_drv_mmu.c:1942)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_page_init (vip_drv_mmu.c:1942)"
        }
      ],
      "targetLabel": "内部调用 → mmu_map_mmu_flush()"
    },
    "lines": [
      [
        936,
        "static vip_status_e mmu_map_mmu_flush(vipdrv_mmu_info_t* mmu_info)"
      ],
      [
        937,
        "{"
      ],
      [
        938,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        939,
        "    vipdrv_mmu_page_info_t info = {0};"
      ],
      [
        940,
        "    vip_int32_t num_stlb = 0;"
      ],
      [
        941,
        "    vip_physical_t flush_address = mmu_info->mem_prop->mmu_flush_mem.physical;"
      ],
      [
        942,
        "    vip_uint32_t offset = 0;"
      ],
      [
        943,
        "    vip_size_t size = mmu_info->mem_prop->mmu_flush_mem.size;"
      ],
      [
        944,
        "    vip_uint32_t stlb_shift = 0;"
      ],
      [
        945,
        "    vip_uint32_t stlb_mask = 0;"
      ],
      [
        946,
        "    vip_uint32_t page_size = 0;"
      ],
      [
        947,
        "    vip_uint32_t page_mask = 0;"
      ],
      [
        948,
        "#if vpmdENABLE_40BITVA"
      ],
      [
        949,
        "    vip_uint32_t page_type = VIPDRV_MMU_16M_PAGE;"
      ],
      [
        950,
        "#else"
      ],
      [
        951,
        "    vip_uint32_t page_type = VIPDRV_MMU_1M_PAGE;"
      ],
      [
        952,
        "#endif"
      ],
      [
        953,
        ""
      ],
      [
        954,
        "    vipdrv_mmu_page_macro(page_type, VIP_NULL, VIP_NULL, &stlb_shift, &stlb_mask, &page_mask, &page_size);"
      ],
      [
        955,
        ""
      ],
      [
        956,
        "    offset = (vip_uint32_t)(flush_address & page_mask);"
      ],
      [
        957,
        "    num_stlb = (size + offset + page_size - 1) / page_size;"
      ],
      [
        958,
        "    if (num_stlb > 0) {"
      ],
      [
        959,
        "        info.page_type = page_type;"
      ],
      [
        960,
        "        if (0 == mmu_info->mem_prop->mmu_flush_virtual) {"
      ],
      [
        961,
        "            vipOnError(mmu_alloc_page_info(mmu_info, &info, num_stlb, 0, vip_false_e));"
      ],
      [
        962,
        ""
      ],
      [
        963,
        "            mmu_info->mem_prop->mmu_flush_virtual = ((vip_virtual_t)info.mtlb_start << vipdMMU_MTLB_SHIFT) |"
      ],
      [
        964,
        "                                                    ((vip_virtual_t)info.stlb_start << stlb_shift) | offset;"
      ],
      [
        965,
        "        } else {"
      ],
      [
        966,
        "            info.mtlb_start ="
      ],
      [
        967,
        "                        (mmu_info->mem_prop->mmu_flush_virtual & vipdMMU_MTLB_MASK) >> vipdMMU_MTLB_SHIFT;"
      ],
      [
        968,
        "            info.stlb_start = (mmu_info->mem_prop->mmu_flush_virtual & stlb_mask) >> stlb_shift;"
      ],
      [
        969,
        "            vipOnError(mmu_alloc_page_info(mmu_info, &info, num_stlb, 1, vip_false_e));"
      ],
      [
        970,
        "        }"
      ],
      [
        971,
        ""
      ],
      [
        972,
        "        status = mmu_fill_stlb(mmu_info, &info, 1, &flush_address, &size, 0);"
      ],
      [
        973,
        "        if (status != VIP_SUCCESS) {"
      ],
      [
        974,
        "            PRINTK_E(\"fill stlb in map MMU flush, status=%d.\\n\", status);"
      ],
      [
        975,
        "        }"
      ],
      [
        976,
        "    }"
      ],
      [
        977,
        ""
      ],
      [
        978,
        "    return status;"
      ],
      [
        979,
        "onError:"
      ],
      [
        980,
        "    PRINTK_E(\"map MMU flush status=%d.\\n\", status);"
      ],
      [
        981,
        "    return status;"
      ],
      [
        982,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:mmu_map_mmu_switch": {
    "fn": "mmu_map_mmu_switch",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 984,
    "endLine": 1034,
    "sig": "static vip_status_e mmu_map_mmu_switch(vipdrv_mmu_info_t* mmu_info)",
    "params": [],
    "callers": [
      "vipdrv_mmu_init (vip_drv_mmu_stub.c:734)",
      "vipdrv_mmu_page_init (vip_drv_mmu.c:1948)"
    ],
    "callees": [
      "vipdrv_context_query_featureDB",
      "vipdrv_mmu_page_macro",
      "mmu_alloc_page_info",
      "mmu_fill_stlb",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mmu_init (vip_drv_mmu_stub.c:734), vipdrv_mmu_page_init (vip_drv_mmu.c:1948)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mmu_init (vip_drv_mmu_stub.c:734)",
          "depth": 0,
          "loc": "vipdrv_mmu_init (vip_drv_mmu_stub.c:734)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_init (vip_drv_mmu_stub.c:734)"
        },
        {
          "lbl": "K2: vipdrv_mmu_page_init (vip_drv_mmu.c:1948)",
          "depth": 1,
          "loc": "vipdrv_mmu_page_init (vip_drv_mmu.c:1948)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_page_init (vip_drv_mmu.c:1948)"
        }
      ],
      "targetLabel": "内部调用 → mmu_map_mmu_switch()"
    },
    "lines": [
      [
        984,
        "static vip_status_e mmu_map_mmu_switch(vipdrv_mmu_info_t* mmu_info)"
      ],
      [
        985,
        "{"
      ],
      [
        986,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        987,
        "    vipdrv_mmu_page_info_t info = {0};"
      ],
      [
        988,
        "    vip_int32_t num_stlb = 0;"
      ],
      [
        989,
        "    vip_physical_t switch_address = mmu_info->mem_prop->mmu_switch_mem.physical;"
      ],
      [
        990,
        "    vip_uint32_t offset = 0;"
      ],
      [
        991,
        "    vip_size_t size = mmu_info->mem_prop->mmu_switch_mem.size;"
      ],
      [
        992,
        "    vip_uint32_t stlb_shift = 0;"
      ],
      [
        993,
        "    vip_uint32_t stlb_mask = 0;"
      ],
      [
        994,
        "    vip_uint32_t page_size = 0;"
      ],
      [
        995,
        "    vip_uint32_t page_mask = 0;"
      ],
      [
        996,
        "#if vpmdENABLE_40BITVA"
      ],
      [
        997,
        "    vip_uint32_t page_type = VIPDRV_MMU_16M_PAGE;"
      ],
      [
        998,
        "#else"
      ],
      [
        999,
        "    vip_uint32_t page_type = VIPDRV_MMU_1M_PAGE;"
      ],
      [
        1000,
        "#endif"
      ],
      [
        1001,
        ""
      ],
      [
        1002,
        "    if (vip_true_e == vipdrv_context_query_featureDB(0, VIP_FEATURE_MMU_PDMODE)) {"
      ],
      [
        1003,
        "        return VIP_SUCCESS;"
      ],
      [
        1004,
        "    }"
      ],
      [
        1005,
        ""
      ],
      [
        1006,
        "    vipdrv_mmu_page_macro(page_type, VIP_NULL, VIP_NULL, &stlb_shift, &stlb_mask, &page_mask, &page_size);"
      ],
      [
        1007,
        ""
      ],
      [
        1008,
        "    offset = (vip_uint32_t)(switch_address & page_mask);"
      ],
      [
        1009,
        "    num_stlb = (size + offset + page_size - 1) / page_size;"
      ],
      [
        1010,
        "    if (num_stlb > 0) {"
      ],
      [
        1011,
        "        info.page_type = page_type;"
      ],
      [
        1012,
        "        if (0 == mmu_info->mem_prop->mmu_switch_virtual) {"
      ],
      [
        1013,
        "            vipOnError(mmu_alloc_page_info(mmu_info, &info, num_stlb, 0, vip_false_e));"
      ],
      [
        1014,
        ""
      ],
      [
        1015,
        "            mmu_info->mem_prop->mmu_switch_virtual = ((vip_virtual_t)info.mtlb_start << vipdMMU_MTLB_SHIFT) |"
      ],
      [
        1016,
        "                                                     ((vip_virtual_t)info.stlb_start << stlb_shift) | offset;"
      ],
      [
        1017,
        "        } else {"
      ],
      [
        1018,
        "            info.mtlb_start ="
      ],
      [
        1019,
        "                        (mmu_info->mem_prop->mmu_switch_virtual & vipdMMU_MTLB_MASK) >> vipdMMU_MTLB_SHIFT;"
      ],
      [
        1020,
        "            info.stlb_start = (mmu_info->mem_prop->mmu_switch_virtual & stlb_mask) >> stlb_shift;"
      ],
      [
        1021,
        "            vipOnError(mmu_alloc_page_info(mmu_info, &info, num_stlb, 1, vip_false_e));"
      ],
      [
        1022,
        "        }"
      ],
      [
        1023,
        ""
      ],
      [
        1024,
        "        status = mmu_fill_stlb(mmu_info, &info, 1, &switch_address, &size, 0);"
      ],
      [
        1025,
        "        if (status != VIP_SUCCESS) {"
      ],
      [
        1026,
        "            PRINTK_E(\"fill stlb in map MMU switch, status=%d.\\n\", status);"
      ],
      [
        1027,
        "        }"
      ],
      [
        1028,
        "    }"
      ],
      [
        1029,
        ""
      ],
      [
        1030,
        "    return status;"
      ],
      [
        1031,
        "onError:"
      ],
      [
        1032,
        "    PRINTK_E(\"map MMU switch status=%d.\\n\", status);"
      ],
      [
        1033,
        "    return status;"
      ],
      [
        1034,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:free_mmu_info": {
    "fn": "free_mmu_info",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 1036,
    "endLine": 1094,
    "sig": "static vip_status_e free_mmu_info(vipdrv_mmu_info_t* mmu_info)",
    "params": [],
    "callers": [],
    "callees": [
      "vipdrv_mem_free_videomemory",
      "vipdrv_os_free_memory",
      "vipdrv_os_destroy_mutex"
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "summary": "free_mmu_info() 在全仓 Code-Graph 入度为 0 (独立函数 / 回调占位，绝无伪造 App 调用方)",
      "triggerSteps": [],
      "targetLabel": "free_mmu_info() [0 AST callers]"
    },
    "lines": [
      [
        1036,
        "static vip_status_e free_mmu_info(vipdrv_mmu_info_t* mmu_info)"
      ],
      [
        1037,
        "{"
      ],
      [
        1038,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1039,
        "    vip_uint32_t i = 0;"
      ],
      [
        1040,
        "    vipIsNULL(mmu_info);"
      ],
      [
        1041,
        ""
      ],
      [
        1042,
        "    if (0 != mmu_info->MTLB.mem_id) {"
      ],
      [
        1043,
        "        vipdrv_mem_free_videomemory(mmu_info->MTLB.mem_id);"
      ],
      [
        1044,
        "        mmu_info->MTLB.mem_id = 0;"
      ],
      [
        1045,
        "    }"
      ],
      [
        1046,
        ""
      ],
      [
        1047,
        "    if (VIP_NULL != mmu_info->MTLB_info) {"
      ],
      [
        1048,
        "        for (i = 0; i < mmu_info->MTLB_cnt; i++) {"
      ],
      [
        1049,
        "            vipdrv_MTLB_info_t* MTLB_info = &mmu_info->MTLB_info[i];"
      ],
      [
        1050,
        "            if (VIP_NULL != MTLB_info->bitmap) {"
      ],
      [
        1051,
        "                vipdrv_os_free_memory(MTLB_info->bitmap);"
      ],
      [
        1052,
        "                MTLB_info->bitmap = VIP_NULL;"
      ],
      [
        1053,
        "            }"
      ],
      [
        1054,
        "        }"
      ],
      [
        1055,
        ""
      ],
      [
        1056,
        "        vipdrv_os_free_memory(mmu_info->MTLB_info);"
      ],
      [
        1057,
        "        mmu_info->MTLB_info = VIP_NULL;"
      ],
      [
        1058,
        "    }"
      ],
      [
        1059,
        ""
      ],
      [
        1060,
        "    if (VIP_NULL != mmu_info->STLB_info) {"
      ],
      [
        1061,
        "        vip_uint32_t size = VIPDRV_PTR_TO_UINT32(mmu_info->STLB_info[0]);"
      ],
      [
        1062,
        "        for (i = 1; i < size; i++) {"
      ],
      [
        1063,
        "            if (VIP_NULL != mmu_info->STLB_info[i]) {"
      ],
      [
        1064,
        "                vipdrv_os_free_memory(mmu_info->STLB_info[i]);"
      ],
      [
        1065,
        "                mmu_info->STLB_info[i] = VIP_NULL;"
      ],
      [
        1066,
        "            }"
      ],
      [
        1067,
        "        }"
      ],
      [
        1068,
        ""
      ],
      [
        1069,
        "        vipdrv_os_free_memory(mmu_info->STLB_info);"
      ],
      [
        1070,
        "        mmu_info->STLB_info = VIP_NULL;"
      ],
      [
        1071,
        "    }"
      ],
      [
        1072,
        ""
      ],
      [
        1073,
        "    if (VIP_NULL != mmu_info->STLB_memory) {"
      ],
      [
        1074,
        "        vip_uint32_t size = mmu_info->STLB_memory[0];"
      ],
      [
        1075,
        "        for (i = 1; i < size; i++) {"
      ],
      [
        1076,
        "            if (VIP_NULL != mmu_info->STLB_memory[i]) {"
      ],
      [
        1077,
        "                vipdrv_mem_free_videomemory(mmu_info->STLB_memory[i]);"
      ],
      [
        1078,
        "                mmu_info->STLB_memory[i] = 0;"
      ],
      [
        1079,
        "            }"
      ],
      [
        1080,
        "        }"
      ],
      [
        1081,
        "        vipdrv_os_free_memory(mmu_info->STLB_memory);"
      ],
      [
        1082,
        "        mmu_info->STLB_memory = VIP_NULL;"
      ],
      [
        1083,
        "    }"
      ],
      [
        1084,
        ""
      ],
      [
        1085,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        1086,
        "    if (mmu_info->mmu_mutex != VIP_NULL) {"
      ],
      [
        1087,
        "        vipdrv_os_destroy_mutex(mmu_info->mmu_mutex);"
      ],
      [
        1088,
        "        mmu_info->mmu_mutex = VIP_NULL;"
      ],
      [
        1089,
        "    }"
      ],
      [
        1090,
        "#endif"
      ],
      [
        1091,
        ""
      ],
      [
        1092,
        "onError:"
      ],
      [
        1093,
        "    return status;"
      ],
      [
        1094,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_init": {
    "fn": "vipdrv_mmu_init",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 1100,
    "endLine": 1289,
    "sig": "vip_status_e vipdrv_mmu_init(void)",
    "params": [
      {
        "name": "vipdrv_mmu_info_t",
        "type": "struct/ctx",
        "val": "L1100 创建 vipdrv_mmu_info_t 与空白 MTLB[1024] 页目录",
        "note": "初始化 NPU 40VA 页表总控对象并清空 MTLB_info[]；此时尚未锁定 40VA 窗口，也未映射任何物理页。",
        "structId": "vipdrv_mmu_info_t"
      }
    ],
    "callers": [
      "vipdrv_video_memory_init (vip_drv_video_memory.c:1526)",
      "viphal_init (vip_hal_context_stub.c:353)"
    ],
    "callees": [
      "vipdrv_get_context",
      "vipdrv_os_print",
      "vipdrv_os_zero_memory",
      "vipdrv_os_free_memory"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_video_memory_init (vip_drv_video_memory.c:1526), viphal_init (vip_hal_context_stub.c:353)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_video_memory_init (vip_drv_video_memory.c:1526)",
          "depth": 0,
          "loc": "vipdrv_video_memory_init (vip_drv_video_memory.c:1526)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_video_memory_init (vip_drv_video_memory.c:1526)"
        },
        {
          "lbl": "K2: viphal_init (vip_hal_context_stub.c:353)",
          "depth": 1,
          "loc": "viphal_init (vip_hal_context_stub.c:353)",
          "desc": "Code-Graph 实证内核调用方 viphal_init (vip_hal_context_stub.c:353)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_init()"
    },
    "lines": [
      [
        1100,
        "vip_status_e vipdrv_mmu_init(void)"
      ],
      [
        1101,
        "{"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_uninit": {
    "fn": "vipdrv_mmu_uninit",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 1294,
    "endLine": 1325,
    "sig": "vip_status_e vipdrv_mmu_uninit(void)",
    "params": [],
    "callers": [
      "vipdrv_video_memory_uninit (vip_drv_video_memory.c:1576)",
      "viphal_destroy (vip_hal_context_stub.c:362)"
    ],
    "callees": [
      "vipdrv_get_context",
      "vipdrv_mem_free_videomemory",
      "vipdrv_mmu_page_uninit",
      "vipdrv_hashmap_destroy"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_video_memory_uninit (vip_drv_video_memory.c:1576), viphal_destroy (vip_hal_context_stub.c:362)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_video_memory_uninit (vip_drv_video_memory.c:1576)",
          "depth": 0,
          "loc": "vipdrv_video_memory_uninit (vip_drv_video_memory.c:1576)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_video_memory_uninit (vip_drv_video_memory.c:1576)"
        },
        {
          "lbl": "K2: viphal_destroy (vip_hal_context_stub.c:362)",
          "depth": 1,
          "loc": "viphal_destroy (vip_hal_context_stub.c:362)",
          "desc": "Code-Graph 实证内核调用方 viphal_destroy (vip_hal_context_stub.c:362)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_uninit()"
    },
    "lines": [
      [
        1294,
        "vip_status_e vipdrv_mmu_uninit(void)"
      ],
      [
        1295,
        "{"
      ],
      [
        1296,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1297,
        "    vip_uint32_t i = 0;"
      ],
      [
        1298,
        "    vipdrv_context_t* context = (vipdrv_context_t*)vipdrv_get_context(VIPDRV_CONTEXT_PROP_ALL);"
      ],
      [
        1299,
        ""
      ],
      [
        1300,
        "    for (i = 0; i < context->mem_prop_cnt; i++) {"
      ],
      [
        1301,
        "        vipdrv_mmu_id_t mmu_id = {0};"
      ],
      [
        1302,
        "        mmu_id.mmu_prop_index = i;"
      ],
      [
        1303,
        "        if (0 != context->mem_props[i].mmu_switch_mem.mem_id) {"
      ],
      [
        1304,
        "            vipdrv_mem_free_videomemory(context->mem_props[i].mmu_switch_mem.mem_id);"
      ],
      [
        1305,
        "            context->mem_props[i].mmu_switch_mem.mem_id = 0;"
      ],
      [
        1306,
        "        }"
      ],
      [
        1307,
        "        if (0 != context->mem_props[i].mmu_flush_mem.mem_id) {"
      ],
      [
        1308,
        "            vipdrv_mem_free_videomemory(context->mem_props[i].mmu_flush_mem.mem_id);"
      ],
      [
        1309,
        "            context->mem_props[i].mmu_flush_mem.mem_id = 0;"
      ],
      [
        1310,
        "        }"
      ],
      [
        1311,
        "        if (0 != context->mem_props[i].MMU_entry.mem_id) {"
      ],
      [
        1312,
        "            vipdrv_mem_free_videomemory(context->mem_props[i].MMU_entry.mem_id);"
      ],
      [
        1313,
        "            context->mem_props[i].MMU_entry.mem_id = 0;"
      ],
      [
        1314,
        "        }"
      ],
      [
        1315,
        "        if (0 != context->mem_props[i].default_mem.mem_id) {"
      ],
      [
        1316,
        "            vipdrv_mem_free_videomemory(context->mem_props[i].default_mem.mem_id);"
      ],
      [
        1317,
        "            context->mem_props[i].default_mem.mem_id = 0;"
      ],
      [
        1318,
        "        }"
      ],
      [
        1319,
        ""
      ],
      [
        1320,
        "        vipdrv_mmu_page_uninit(mmu_id);"
      ],
      [
        1321,
        "    }"
      ],
      [
        1322,
        "    vipdrv_hashmap_destroy(&context->mmu_hashmap);"
      ],
      [
        1323,
        ""
      ],
      [
        1324,
        "    return status;"
      ],
      [
        1325,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_map_memory": {
    "fn": "vipdrv_mmu_map_memory",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 1340,
    "endLine": 1481,
    "sig": "static vip_status_e vipdrv_mmu_map_memory(vipdrv_mmu_info_t* mmu_info, vipdrv_mmu_page_info_t* page_info, vip_physical_t* physical_table, vip_uint32_t physical_num, vip_size_t* size_table, vip_uint8_t page_type, vip_virtual_t* virtual_addr, vip_uint8_t writable, vip_uint8_t addr_4G, vip_uint8_t specified)",
    "params": [],
    "callers": [
      "vipdrv_mmu_map (vip_drv_mmu.c:1629)",
      "vipdrv_mmu_map (vip_drv_mmu_stub.c:675)"
    ],
    "callees": [
      "vipdrv_mmu_page_macro",
      "mmu_alloc_page_info",
      "mmu_fill_stlb",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mmu_map (vip_drv_mmu.c:1629), vipdrv_mmu_map (vip_drv_mmu_stub.c:675)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mmu_map (vip_drv_mmu.c:1629)",
          "depth": 0,
          "loc": "vipdrv_mmu_map (vip_drv_mmu.c:1629)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_map (vip_drv_mmu.c:1629)"
        },
        {
          "lbl": "K2: vipdrv_mmu_map (vip_drv_mmu_stub.c:675)",
          "depth": 1,
          "loc": "vipdrv_mmu_map (vip_drv_mmu_stub.c:675)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_map (vip_drv_mmu_stub.c:675)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_map_memory()"
    },
    "lines": [
      [
        1340,
        "static vip_status_e vipdrv_mmu_map_memory(vipdrv_mmu_info_t* mmu_info, vipdrv_mmu_page_info_t* page_info,"
      ],
      [
        1341,
        "                                          vip_physical_t* physical_table, vip_uint32_t physical_num,"
      ],
      [
        1342,
        "                                          vip_size_t* size_table, vip_uint8_t page_type,"
      ],
      [
        1343,
        "                                          vip_virtual_t* virtual_addr, vip_uint8_t writable,"
      ],
      [
        1344,
        "                                          vip_uint8_t addr_4G, vip_uint8_t specified)"
      ],
      [
        1345,
        "{"
      ],
      [
        1346,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1347,
        "    vip_int32_t num_stlb = 0;"
      ],
      [
        1348,
        "    vip_uint32_t i = 0;"
      ],
      [
        1349,
        "    vip_size_t total_size = 0;"
      ],
      [
        1350,
        "    vip_uint32_t head_margin = 0;"
      ],
      [
        1351,
        "    vip_size_t tail_margin = 0;"
      ],
      [
        1352,
        "    vipdrv_mmu_page_info_t info = {0};"
      ],
      [
        1353,
        "    vip_uint32_t mtlb_start = 0;"
      ],
      [
        1354,
        "    vip_uint32_t stlb_start = 0;"
      ],
      [
        1355,
        "    vip_uint32_t page_size = 0;"
      ],
      [
        1356,
        "    vip_uint32_t stlb_entry_num = 0;"
      ],
      [
        1357,
        "    vip_uint32_t stlb_shift = 0;"
      ],
      [
        1358,
        "    vip_uint32_t page_mask = 0;"
      ],
      [
        1359,
        "    vip_uint32_t stlb_mask = 0;"
      ],
      [
        1360,
        "    vip_uint32_t stlb_reserved_num = 0;"
      ],
      [
        1361,
        ""
      ],
      [
        1362,
        "    if (0 == specified) {"
      ],
      [
        1363,
        "        stlb_reserved_num = RESERVED_PAGE_NUM;"
      ],
      [
        1364,
        "    }"
      ],
      [
        1365,
        ""
      ],
      [
        1366,
        "    vipOnError(vipdrv_mmu_page_macro(page_type, VIP_NULL, &stlb_entry_num, &stlb_shift, &stlb_mask,"
      ],
      [
        1367,
        "                                     &page_mask, &page_size));"
      ],
      [
        1368,
        ""
      ],
      [
        1369,
        "    head_margin = (vip_uint32_t)physical_table[0] & page_mask;"
      ],
      [
        1370,
        "    total_size += head_margin;"
      ],
      [
        1371,
        "    total_size += size_table[0];"
      ],
      [
        1372,
        "    for (i = 1; i < physical_num; i++) {"
      ],
      [
        1373,
        "        total_size += size_table[i];"
      ],
      [
        1374,
        "        if (i == physical_num - 1) {"
      ],
      [
        1375,
        "            tail_margin = VIP_ALIGN(size_table[i], page_size) - size_table[i];"
      ],
      [
        1376,
        "            total_size += tail_margin;"
      ],
      [
        1377,
        "        }"
      ],
      [
        1378,
        "    }"
      ],
      [
        1379,
        ""
      ],
      [
        1380,
        "    if (1 == physical_num) {"
      ],
      [
        1381,
        "        PRINTK_D(\"mmu map memory physical=0x%\"PRIx64\", size=0x%\" PRIx64"
      ],
      [
        1382,
        "                 \"bytes, total_size=0x%llx, offset=0x%x\\n\","
      ],
      [
        1383,
        "                 physical_table[0], size_table[0], total_size, head_margin);"
      ],
      [
        1384,
        "        tail_margin = VIP_ALIGN(physical_table[0] + size_table[0], page_size) - physical_table[0] -"
      ],
      [
        1385,
        "                      size_table[0];"
      ],
      [
        1386,
        "        total_size += tail_margin;"
      ],
      [
        1387,
        "    }"
      ],
      [
        1388,
        ""
      ],
      [
        1389,
        "    if (total_size & page_mask) {"
      ],
      [
        1390,
        "        PRINTK_E(\"mmu page table, size not alignment to 0x%x bytes\\n\", page_size);"
      ],
      [
        1391,
        "        vipGoOnError(VIP_ERROR_NOT_SUPPORTED);"
      ],
      [
        1392,
        "    }"
      ],
      [
        1393,
        "    num_stlb = total_size / page_size;"
      ],
      [
        1394,
        ""
      ],
      [
        1395,
        "    if (num_stlb > 0) {"
      ],
      [
        1396,
        "        /* reserved page at the front and end page-section */"
      ],
      [
        1397,
        "        if (head_margin < vipdMMU_PAGE_4K_SIZE) {"
      ],
      [
        1398,
        "            num_stlb += stlb_reserved_num;"
      ],
      [
        1399,
        "        }"
      ],
      [
        1400,
        "        if (tail_margin < vipdMMU_PAGE_4K_SIZE) {"
      ],
      [
        1401,
        "            num_stlb += stlb_reserved_num;"
      ],
      [
        1402,
        "        }"
      ],
      [
        1403,
        "        info.page_type = page_type;"
      ],
      [
        1404,
        "        if (0 == *virtual_addr) {"
      ],
      [
        1405,
        "    /* ... (142 lines total; see L1340-1481) ... */"
      ],
      [
        1481,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:adjust_mmu_id": {
    "fn": "adjust_mmu_id",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 1483,
    "endLine": 1492,
    "sig": "static vipdrv_mmu_id_t adjust_mmu_id(vipdrv_mmu_id_t mmu_id)",
    "params": [],
    "callers": [
      "vipdrv_mmu_map (vip_drv_mmu.c:1658)",
      "vipdrv_mmu_page_get (vip_drv_mmu.c:2035)",
      "vipdrv_mmu_page_put (vip_drv_mmu.c:2103)",
      "vipdrv_mmu_page_switch (vip_drv_mmu.c:2265)",
      "vipdrv_mmu_page_uninit (vip_drv_mmu.c:2017)",
      "vipdrv_mmu_unmap (vip_drv_mmu.c:1727)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mmu_map (vip_drv_mmu.c:1658), vipdrv_mmu_page_get (vip_drv_mmu.c:2035), vipdrv_mmu_page_put (vip_drv_mmu.c:2103)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mmu_map (vip_drv_mmu.c:1658)",
          "depth": 0,
          "loc": "vipdrv_mmu_map (vip_drv_mmu.c:1658)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_map (vip_drv_mmu.c:1658)"
        },
        {
          "lbl": "K2: vipdrv_mmu_page_get (vip_drv_mmu.c:2035)",
          "depth": 1,
          "loc": "vipdrv_mmu_page_get (vip_drv_mmu.c:2035)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_page_get (vip_drv_mmu.c:2035)"
        }
      ],
      "targetLabel": "内部调用 → adjust_mmu_id()"
    },
    "lines": [
      [
        1483,
        "static vipdrv_mmu_id_t adjust_mmu_id(vipdrv_mmu_id_t mmu_id)"
      ],
      [
        1484,
        "{"
      ],
      [
        1485,
        "#if vpmdMMU_SINGLE_PAGE"
      ],
      [
        1486,
        "    mmu_id.pid = 0;"
      ],
      [
        1487,
        "    mmu_id.task_id = 0;"
      ],
      [
        1488,
        "#elif vpmdMMU_PER_PROCESS"
      ],
      [
        1489,
        "    mmu_id.task_id = 0;"
      ],
      [
        1490,
        "#endif"
      ],
      [
        1491,
        "    return mmu_id;"
      ],
      [
        1492,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:increase_page_generation": {
    "fn": "increase_page_generation",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 1495,
    "endLine": 1502,
    "sig": "static void increase_page_generation(vipdrv_mmu_info_t* mmu_info)",
    "params": [],
    "callers": [
      "vipdrv_mmu_map (vip_drv_mmu.c:1647)",
      "vipdrv_mmu_unmap (vip_drv_mmu.c:1718)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mmu_map (vip_drv_mmu.c:1647), vipdrv_mmu_unmap (vip_drv_mmu.c:1718)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mmu_map (vip_drv_mmu.c:1647)",
          "depth": 0,
          "loc": "vipdrv_mmu_map (vip_drv_mmu.c:1647)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_map (vip_drv_mmu.c:1647)"
        },
        {
          "lbl": "K2: vipdrv_mmu_unmap (vip_drv_mmu.c:1718)",
          "depth": 1,
          "loc": "vipdrv_mmu_unmap (vip_drv_mmu.c:1718)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_unmap (vip_drv_mmu.c:1718)"
        }
      ],
      "targetLabel": "内部调用 → increase_page_generation()"
    },
    "lines": [
      [
        1495,
        "static void increase_page_generation(vipdrv_mmu_info_t* mmu_info)"
      ],
      [
        1496,
        "{"
      ],
      [
        1497,
        "    mmu_info->page_generation++;"
      ],
      [
        1498,
        "    if (0 == mmu_info->page_generation) {"
      ],
      [
        1499,
        "        /* Zero means that a core has never flushed this page table. */"
      ],
      [
        1500,
        "        mmu_info->page_generation = 1;"
      ],
      [
        1501,
        "    }"
      ],
      [
        1502,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:get_page_type_by_size": {
    "fn": "get_page_type_by_size",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 1505,
    "endLine": 1558,
    "sig": "static vipdrv_mmu_page_type_e get_page_type_by_size(vip_physical_t* physical_table, vip_uint32_t physical_num, vip_size_t* size_table)",
    "params": [],
    "callers": [
      "vipdrv_mmu_map (vip_drv_mmu.c:1616)"
    ],
    "callees": [
      "vipdrv_mmu_page_macro",
      "vipdrv_mmu_get_page_type"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mmu_map (vip_drv_mmu.c:1616)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mmu_map (vip_drv_mmu.c:1616)",
          "depth": 0,
          "loc": "vipdrv_mmu_map (vip_drv_mmu.c:1616)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_map (vip_drv_mmu.c:1616)"
        }
      ],
      "targetLabel": "内部调用 → get_page_type_by_size()"
    },
    "lines": [
      [
        1505,
        "static vipdrv_mmu_page_type_e get_page_type_by_size(vip_physical_t* physical_table, vip_uint32_t physical_num,"
      ],
      [
        1506,
        "                                                    vip_size_t* size_table)"
      ],
      [
        1507,
        "{"
      ],
      [
        1508,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1509,
        "    vipdrv_mmu_page_type_e page_type = VIPDRV_MMU_NONE_PAGE;"
      ],
      [
        1510,
        "#if vpmdENABLE_40BITVA"
      ],
      [
        1511,
        "    vipdrv_mmu_page_type_e page_types[] = {VIPDRV_MMU_16M_PAGE, VIPDRV_MMU_1M_PAGE, VIPDRV_MMU_64K_PAGE,"
      ],
      [
        1512,
        "                                           VIPDRV_MMU_4K_PAGE};"
      ],
      [
        1513,
        "#else"
      ],
      [
        1514,
        "    vipdrv_mmu_page_type_e page_types[] = {VIPDRV_MMU_1M_PAGE, VIPDRV_MMU_64K_PAGE, VIPDRV_MMU_4K_PAGE};"
      ],
      [
        1515,
        "#endif"
      ],
      [
        1516,
        ""
      ],
      [
        1517,
        "    vip_uint32_t i = 0;"
      ],
      [
        1518,
        "    vip_uint32_t page_size = 0;"
      ],
      [
        1519,
        "    vip_uint32_t page_mask = 0;"
      ],
      [
        1520,
        ""
      ],
      [
        1521,
        "    for (i = 0; i < sizeof(page_types) / sizeof(vipdrv_mmu_page_type_e); i++) {"
      ],
      [
        1522,
        "        vipOnError(vipdrv_mmu_page_macro(page_types[i], VIP_NULL, VIP_NULL, VIP_NULL, VIP_NULL, &page_mask,"
      ],
      [
        1523,
        "                                         &page_size));"
      ],
      [
        1524,
        "        if (1 == physical_num) {"
      ],
      [
        1525,
        "            if (VIPDRV_MMU_4K_PAGE == page_types[i] ||"
      ],
      [
        1526,
        "                vipdrv_mmu_get_page_type(size_table[0]) == page_types[i]) {"
      ],
      [
        1527,
        "                /* find */"
      ],
      [
        1528,
        "                page_type = page_types[i];"
      ],
      [
        1529,
        "                break;"
      ],
      [
        1530,
        "            }"
      ],
      [
        1531,
        "        } else {"
      ],
      [
        1532,
        "            vip_uint32_t index = 0;"
      ],
      [
        1533,
        "            if ((physical_table[0] + size_table[0]) & page_mask) {"
      ],
      [
        1534,
        "                continue;"
      ],
      [
        1535,
        "            }"
      ],
      [
        1536,
        ""
      ],
      [
        1537,
        "            for (index = 1; index < physical_num; index++) {"
      ],
      [
        1538,
        "                if (physical_table[index] & page_mask) {"
      ],
      [
        1539,
        "                    break;"
      ],
      [
        1540,
        "                }"
      ],
      [
        1541,
        "                if (index != physical_num - 1) {"
      ],
      [
        1542,
        "                    if (size_table[index] % page_size) {"
      ],
      [
        1543,
        "                        break;"
      ],
      [
        1544,
        "                    }"
      ],
      [
        1545,
        "                }"
      ],
      [
        1546,
        "            }"
      ],
      [
        1547,
        ""
      ],
      [
        1548,
        "            if (index == physical_num) {"
      ],
      [
        1549,
        "                /* find */"
      ],
      [
        1550,
        "                page_type = page_types[i];"
      ],
      [
        1551,
        "                break;"
      ],
      [
        1552,
        "            }"
      ],
      [
        1553,
        "        }"
      ],
      [
        1554,
        "    }"
      ],
      [
        1555,
        ""
      ],
      [
        1556,
        "onError:"
      ],
      [
        1557,
        "    return page_type;"
      ],
      [
        1558,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_map": {
    "fn": "vipdrv_mmu_map",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 1574,
    "endLine": 1675,
    "sig": "vip_status_e vipdrv_mmu_map(void** mmu_handle, vip_physical_t* physical_table, vip_uint32_t physical_num, vip_size_t* size_table, vip_virtual_t* virtual_addr, vipdrv_mmu_id_t mmu_id, vip_uint8_t writable, vip_uint8_t addr_4G, vip_uint8_t specified)",
    "params": [
      {
        "name": "vipdrv_STLB_info_t",
        "type": "struct/ctx",
        "val": "写入 physical_table 离散 PFN → STLB PTE + page_generation++ (76ed7fe)",
        "note": "将物理离散页表 physical_table[] PFN 填入 STLB PTE (Present|Writable) 并递增 page_generation++ (6→7)，通知硬件重刷 TLB！",
        "structId": "vipdrv_STLB_info_t"
      }
    ],
    "callers": [
      "vipdrv_mem_allocate_videomemory (vip_drv_video_memory.c:1103)",
      "vipdrv_mem_wrap_userfd (vip_drv_video_memory.c:1310)",
      "vipdrv_mem_wrap_usermemory (vip_drv_video_memory.c:614)",
      "vipdrv_mem_wrap_userphysical (vip_drv_video_memory.c:469)",
      "vipdrv_mem_wrap_videomemory (vip_drv_video_memory.c:790)",
      "viphal_allocate_videomemory (vip_hal_context_stub.c:63)"
    ],
    "callees": [
      "vipdrv_mmu_page_get",
      "vipdrv_mmu_page_put",
      "vipdrv_os_lock_mutex",
      "vipdrv_os_allocate_memory",
      "vipdrv_os_zero_memory",
      "get_page_type_by_size",
      "vip_drv_mmu_page_str",
      "vipdrv_mmu_map_memory",
      "vipdrv_mem_flush_cache",
      "increase_page_generation",
      "vipdrv_os_unlock_mutex",
      "vipdrv_mmuid_equal",
      "adjust_mmu_id",
      "vipdrv_os_free_memory",
      "vipdrv_os_print",
      "vipdrv_get_context"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mem_allocate_videomemory (vip_drv_video_memory.c:1103), vipdrv_mem_wrap_userfd (vip_drv_video_memory.c:1310), vipdrv_mem_wrap_usermemory (vip_drv_video_memory.c:614)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mem_allocate_videomemory (vip_drv_video_memory.c:1103)",
          "depth": 0,
          "loc": "vipdrv_mem_allocate_videomemory (vip_drv_video_memory.c:1103)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mem_allocate_videomemory (vip_drv_video_memory.c:1103)"
        },
        {
          "lbl": "K2: vipdrv_mem_wrap_userfd (vip_drv_video_memory.c:1310)",
          "depth": 1,
          "loc": "vipdrv_mem_wrap_userfd (vip_drv_video_memory.c:1310)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mem_wrap_userfd (vip_drv_video_memory.c:1310)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_map()"
    },
    "lines": [
      [
        1574,
        "vip_status_e vipdrv_mmu_map(void** mmu_handle, vip_physical_t* physical_table, vip_uint32_t physical_num,"
      ],
      [
        1575,
        "                            vip_size_t* size_table, vip_virtual_t* virtual_addr, vipdrv_mmu_id_t mmu_id,"
      ],
      [
        1576,
        "                            vip_uint8_t writable, vip_uint8_t addr_4G, vip_uint8_t specified)"
      ],
      [
        1577,
        "{"
      ],
      [
        1578,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1579,
        "    vipdrv_mmu_info_t* mmu_info = VIP_NULL;"
      ],
      [
        1580,
        "    vipdrv_mmu_page_info_t* page_info = VIP_NULL;"
      ],
      [
        1581,
        "    vip_uint32_t page_type = VIPDRV_MMU_NONE_PAGE;"
      ],
      [
        1582,
        ""
      ],
      [
        1583,
        "    vip_uint32_t i = 0;"
      ],
      [
        1584,
        "    vip_uint32_t page_mask = 0;"
      ],
      [
        1585,
        ""
      ],
      [
        1586,
        "    if ((virtual_addr == VIP_NULL) || (mmu_handle == VIP_NULL) || (physical_table == VIP_NULL)) {"
      ],
      [
        1587,
        "        PRINTK_E(\"map dyn memory parameter is NULL\\n\");"
      ],
      [
        1588,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        1589,
        "    }"
      ],
      [
        1590,
        "    if (VIP_SUCCESS != vipdrv_mmu_page_get(mmu_id, &mmu_info)) {"
      ],
      [
        1591,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        1592,
        "    }"
      ],
      [
        1593,
        "    if (0 == mmu_info->MTLB.mem_id) {"
      ],
      [
        1594,
        "        PRINTK_E(\"mmu page table is NULL MTLB=0x%x, STLB=0x%x\\n\", mmu_info->MTLB.mem_id, 0);"
      ],
      [
        1595,
        "        vipdrv_mmu_page_put(mmu_id);"
      ],
      [
        1596,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        1597,
        "    }"
      ],
      [
        1598,
        ""
      ],
      [
        1599,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        1600,
        "    status = vipdrv_os_lock_mutex(mmu_info->mmu_mutex);"
      ],
      [
        1601,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        1602,
        "        PRINTK_E(\"lock mmu mutex\\n\");"
      ],
      [
        1603,
        "        vipdrv_mmu_page_put(mmu_id);"
      ],
      [
        1604,
        "        return VIP_ERROR_FAILURE;"
      ],
      [
        1605,
        "    }"
      ],
      [
        1606,
        "#endif"
      ],
      [
        1607,
        ""
      ],
      [
        1608,
        "    vipOnError(vipdrv_os_allocate_memory(sizeof(vipdrv_mmu_page_info_t), (void**)&page_info));"
      ],
      [
        1609,
        "    vipdrv_os_zero_memory(page_info, sizeof(vipdrv_mmu_page_info_t));"
      ],
      [
        1610,
        "    *mmu_handle = (void*)page_info;"
      ],
      [
        1611,
        ""
      ],
      [
        1612,
        "    if (2 == specified) {"
      ],
      [
        1613,
        "        page_type = VIPDRV_MMU_4K_PAGE;"
      ],
      [
        1614,
        "    }"
      ],
      [
        1615,
        "    if (VIPDRV_MMU_NONE_PAGE == page_type) {"
      ],
      [
        1616,
        "        page_type = get_page_type_by_size(physical_table, physical_num, size_table);"
      ],
      [
        1617,
        "    }"
      ],
      [
        1618,
        "    if (VIPDRV_MMU_NONE_PAGE == page_type) {"
      ],
      [
        1619,
        "        PRINTK_E(\"mmu map failed, no suitable page type\\n\");"
      ],
      [
        1620,
        "        PRINTK(\"mmu dump physical table, physical_num=%d\\n\", physical_num);"
      ],
      [
        1621,
        "        for (i = 0; i < physical_num; i++) {"
      ],
      [
        1622,
        "            PRINTK(\"%d, physical=0x%\"PRIx64\", size=0x%\"PRIx64\"\\n\", i, physical_table[i], size_table[i]);"
      ],
      [
        1623,
        "        }"
      ],
      [
        1624,
        "        vipGoOnError(VIP_ERROR_INVALID_ARGUMENTS);"
      ],
      [
        1625,
        "    }"
      ],
      [
        1626,
        ""
      ],
      [
        1627,
        "    PRINTK_D(\"mmu map physical_num=%d, page_type=%s\\n\", physical_num, vip_drv_mmu_page_str(page_type));"
      ],
      [
        1628,
        ""
      ],
      [
        1629,
        "    vipOnError(vipdrv_mmu_map_memory(mmu_info, page_info, physical_table, physical_num, size_table, page_type,"
      ],
      [
        1630,
        "                                     virtual_addr, writable, addr_4G, specified));"
      ],
      [
        1631,
        ""
      ],
      [
        1632,
        "    if ((*virtual_addr & page_mask) != (physical_table[0] & page_mask)) {"
      ],
      [
        1633,
        "        PRINTK_E(\"map mmu, physical_base=0x%\"PRIx64\", virutal=0x%x\\n\", physical_table[0], *virtual_addr);"
      ],
      [
        1634,
        "        vipGoOnError(VIP_ERROR_OUT_OF_MEMORY);"
      ],
      [
        1635,
        "    }"
      ],
      [
        1636,
        "#if vpmdENABLE_VIDEO_MEMORY_CACHE"
      ],
      [
        1637,
        "    vipdrv_mem_flush_cache(mmu_info->MTLB.mem_id, VIPDRV_CACHE_FLUSH);"
      ],
      [
        1638,
        "    if (VIP_NULL != mmu_info->STLB_memory) {"
      ],
      [
        1639,
        "    /* ... (102 lines total; see L1574-1675) ... */"
      ],
      [
        1675,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_unmap": {
    "fn": "vipdrv_mmu_unmap",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 1681,
    "endLine": 1744,
    "sig": "vip_status_e vipdrv_mmu_unmap(void* mmu_handle, vipdrv_mmu_id_t mmu_id)",
    "params": [],
    "callers": [
      "free_video_memory_handle (vip_drv_video_memory.c:1422)"
    ],
    "callees": [
      "vipdrv_mmu_page_get",
      "vipdrv_os_free_memory",
      "vipdrv_os_lock_mutex",
      "vipdrv_mmu_page_put",
      "mmu_free_page_info",
      "vipdrv_mem_flush_cache",
      "increase_page_generation",
      "vipdrv_os_unlock_mutex",
      "vipdrv_mmuid_equal",
      "adjust_mmu_id",
      "vipdrv_os_print",
      "vipdrv_get_context"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: free_video_memory_handle (vip_drv_video_memory.c:1422)",
      "triggerSteps": [
        {
          "lbl": "K1: free_video_memory_handle (vip_drv_video_memory.c:1422)",
          "depth": 0,
          "loc": "free_video_memory_handle (vip_drv_video_memory.c:1422)",
          "desc": "Code-Graph 实证内核调用方 free_video_memory_handle (vip_drv_video_memory.c:1422)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_unmap()"
    },
    "lines": [
      [
        1681,
        "vip_status_e vipdrv_mmu_unmap(void* mmu_handle, vipdrv_mmu_id_t mmu_id)"
      ],
      [
        1682,
        "{"
      ],
      [
        1683,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1684,
        "    vipdrv_mmu_info_t* mmu_info = VIP_NULL;"
      ],
      [
        1685,
        "    vipdrv_mmu_page_info_t* page_info = (vipdrv_mmu_page_info_t*)mmu_handle;"
      ],
      [
        1686,
        ""
      ],
      [
        1687,
        "    if (VIP_NULL == page_info) {"
      ],
      [
        1688,
        "        PRINTK_D(\"unmap page table mmory when page info is NULL\\n\");"
      ],
      [
        1689,
        "        return VIP_SUCCESS;"
      ],
      [
        1690,
        "    }"
      ],
      [
        1691,
        "    if (VIP_SUCCESS != vipdrv_mmu_page_get(mmu_id, &mmu_info)) {"
      ],
      [
        1692,
        "        vipdrv_os_free_memory(page_info);"
      ],
      [
        1693,
        "        mmu_handle = VIP_NULL;"
      ],
      [
        1694,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        1695,
        "    }"
      ],
      [
        1696,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        1697,
        "    status = vipdrv_os_lock_mutex(mmu_info->mmu_mutex);"
      ],
      [
        1698,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        1699,
        "        PRINTK_E(\"lock mmu mutex\\n\");"
      ],
      [
        1700,
        "        vipdrv_mmu_page_put(mmu_id);"
      ],
      [
        1701,
        "        return VIP_ERROR_FAILURE;"
      ],
      [
        1702,
        "    }"
      ],
      [
        1703,
        "#endif"
      ],
      [
        1704,
        "    vipOnError(mmu_free_page_info(mmu_info, page_info));"
      ],
      [
        1705,
        ""
      ],
      [
        1706,
        "#if vpmdENABLE_VIDEO_MEMORY_CACHE"
      ],
      [
        1707,
        "    vipdrv_mem_flush_cache(mmu_info->MTLB.mem_id, VIPDRV_CACHE_FLUSH);"
      ],
      [
        1708,
        "    if (VIP_NULL != mmu_info->STLB_memory) {"
      ],
      [
        1709,
        "        vip_uint32_t i = 0;"
      ],
      [
        1710,
        "        vip_uint32_t stlb_mem_cnt = mmu_info->STLB_memory[0] - 1;"
      ],
      [
        1711,
        "        for (i = 0; i < stlb_mem_cnt; i++) {"
      ],
      [
        1712,
        "            vipdrv_mem_flush_cache(mmu_info->STLB_memory[i + 1], VIPDRV_CACHE_FLUSH);"
      ],
      [
        1713,
        "        }"
      ],
      [
        1714,
        "    }"
      ],
      [
        1715,
        "#endif"
      ],
      [
        1716,
        "#if vpmdMMU_SINGLE_PAGE"
      ],
      [
        1717,
        "    /* Publish the new generation only after the PTE writes are visible. */"
      ],
      [
        1718,
        "    increase_page_generation(mmu_info);"
      ],
      [
        1719,
        "#endif"
      ],
      [
        1720,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        1721,
        "    if (VIP_SUCCESS != vipdrv_os_unlock_mutex(mmu_info->mmu_mutex)) {"
      ],
      [
        1722,
        "        PRINTK_E(\"unlock mmu mutex\\n\");"
      ],
      [
        1723,
        "    }"
      ],
      [
        1724,
        "#endif"
      ],
      [
        1725,
        ""
      ],
      [
        1726,
        "    VIPDRV_LOOP_HARDWARE_START"
      ],
      [
        1727,
        "    if (vip_true_e == vipdrv_mmuid_equal(adjust_mmu_id(mmu_id), adjust_mmu_id(hw->cur_mmu_id))) {"
      ],
      [
        1728,
        "        hw->flush_mmu = vip_true_e;"
      ],
      [
        1729,
        "    }"
      ],
      [
        1730,
        "    VIPDRV_LOOP_HARDWARE_END"
      ],
      [
        1731,
        ""
      ],
      [
        1732,
        "    vipdrv_mmu_page_put(mmu_id);"
      ],
      [
        1733,
        "    vipdrv_os_free_memory(page_info);"
      ],
      [
        1734,
        "    return status;"
      ],
      [
        1735,
        "onError:"
      ],
      [
        1736,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        1737,
        "    vipdrv_os_unlock_mutex(mmu_info->mmu_mutex);"
      ],
      [
        1738,
        "#endif"
      ],
      [
        1739,
        "    vipdrv_mmu_page_put(mmu_id);"
      ],
      [
        1740,
        "    vipdrv_os_free_memory(page_info);"
      ],
      [
        1741,
        "    mmu_handle = VIP_NULL;"
      ],
      [
        1742,
        "    PRINTK_E(\"unmap mmu\\n\");"
      ],
      [
        1743,
        "    return status;"
      ],
      [
        1744,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_free_handle": {
    "fn": "vipdrv_mmu_free_handle",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 1746,
    "endLine": 1758,
    "sig": "vip_status_e vipdrv_mmu_free_handle(void* mmu_handle)",
    "params": [],
    "callers": [
      "free_video_memory_handle (vip_drv_video_memory.c:1434)"
    ],
    "callees": [
      "vipdrv_os_free_memory",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: free_video_memory_handle (vip_drv_video_memory.c:1434)",
      "triggerSteps": [
        {
          "lbl": "K1: free_video_memory_handle (vip_drv_video_memory.c:1434)",
          "depth": 0,
          "loc": "free_video_memory_handle (vip_drv_video_memory.c:1434)",
          "desc": "Code-Graph 实证内核调用方 free_video_memory_handle (vip_drv_video_memory.c:1434)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_free_handle()"
    },
    "lines": [
      [
        1746,
        "vip_status_e vipdrv_mmu_free_handle(void* mmu_handle)"
      ],
      [
        1747,
        "{"
      ],
      [
        1748,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1749,
        "    vipdrv_mmu_page_info_t* page_info = (vipdrv_mmu_page_info_t*)mmu_handle;"
      ],
      [
        1750,
        ""
      ],
      [
        1751,
        "    if (VIP_NULL == page_info) {"
      ],
      [
        1752,
        "        PRINTK_D(\"when free mmu handle page info is NULL\\n\");"
      ],
      [
        1753,
        "        return VIP_SUCCESS;"
      ],
      [
        1754,
        "    }"
      ],
      [
        1755,
        ""
      ],
      [
        1756,
        "    vipdrv_os_free_memory(page_info);"
      ],
      [
        1757,
        "    return status;"
      ],
      [
        1758,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_lock_va": {
    "fn": "vipdrv_mmu_lock_va",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 1760,
    "endLine": 1849,
    "sig": "vip_status_e vipdrv_mmu_lock_va(void** mmu_handle, vip_size_t va_size, vip_virtual_t* virtual_addr, vipdrv_mmu_id_t mmu_id, vip_uint8_t addr_4G)",
    "params": [
      {
        "name": "vipdrv_mmu_info_t",
        "type": "struct/ctx",
        "val": "LOCK_VA: 位图扫描预留连续 40VA 虚拟地址窗口 (非物理分配)",
        "note": "加锁 mmu_mutex 在 MTLB/STLB 位图中预留连续 40-bit 虚拟地址窗口 (0x0000_0040_0000_0000)，此时仍不分配也不写入物理 PFN。",
        "structId": "vipdrv_mmu_info_t"
      }
    ],
    "callers": [
      "vipdrv_mem_lock_videomemory (vip_drv_video_memory.c:1218)"
    ],
    "callees": [
      "vipdrv_mmu_page_get",
      "vipdrv_mmu_page_put",
      "vipdrv_os_lock_mutex",
      "vipdrv_os_allocate_memory",
      "vipdrv_os_zero_memory",
      "vipdrv_mmu_page_macro",
      "mmu_alloc_page_info",
      "vipdrv_os_unlock_mutex",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mem_lock_videomemory (vip_drv_video_memory.c:1218)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mem_lock_videomemory (vip_drv_video_memory.c:1218)",
          "depth": 0,
          "loc": "vipdrv_mem_lock_videomemory (vip_drv_video_memory.c:1218)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mem_lock_videomemory (vip_drv_video_memory.c:1218)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_lock_va()"
    },
    "lines": [
      [
        1760,
        "vip_status_e vipdrv_mmu_lock_va(void** mmu_handle, vip_size_t va_size, vip_virtual_t* virtual_addr,"
      ],
      [
        1761,
        "                                vipdrv_mmu_id_t mmu_id, vip_uint8_t addr_4G)"
      ],
      [
        1762,
        "{"
      ],
      [
        1763,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1764,
        "    vipdrv_mmu_info_t* mmu_info = VIP_NULL;"
      ],
      [
        1765,
        "    vipdrv_mmu_page_info_t* page_info = VIP_NULL;"
      ],
      [
        1766,
        ""
      ],
      [
        1767,
        "    vipdrv_mmu_page_type_e page_type = VIPDRV_MMU_NONE_PAGE;"
      ],
      [
        1768,
        "    vip_uint32_t mtlb_start = 0;"
      ],
      [
        1769,
        "    vip_uint32_t stlb_start = 0;"
      ],
      [
        1770,
        "    vip_uint32_t stlb_entry_num = 0;"
      ],
      [
        1771,
        "    vip_uint32_t stlb_shift = 0;"
      ],
      [
        1772,
        "    vip_uint32_t stlb_mask = 0;"
      ],
      [
        1773,
        "    vip_int32_t num_stlb = 0;"
      ],
      [
        1774,
        "    vip_uint32_t page_size = 0;"
      ],
      [
        1775,
        "    vip_uint32_t page_mask = 0;"
      ],
      [
        1776,
        "    vipdrv_mmu_page_info_t info = {0};"
      ],
      [
        1777,
        ""
      ],
      [
        1778,
        "    if ((VIP_NULL == virtual_addr) || (VIP_NULL == mmu_handle)) {"
      ],
      [
        1779,
        "        PRINTK_E(\"mmu lock va map parameter is NULL\\n\");"
      ],
      [
        1780,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        1781,
        "    }"
      ],
      [
        1782,
        "    if (VIP_SUCCESS != vipdrv_mmu_page_get(mmu_id, &mmu_info)) {"
      ],
      [
        1783,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        1784,
        "    }"
      ],
      [
        1785,
        "    if (0 == mmu_info->MTLB.mem_id) {"
      ],
      [
        1786,
        "        PRINTK_E(\"mmu page table is NULL MTLB=0x%x, STLB=0x%x\\n\", mmu_info->MTLB.mem_id, 0);"
      ],
      [
        1787,
        "        vipdrv_mmu_page_put(mmu_id);"
      ],
      [
        1788,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        1789,
        "    }"
      ],
      [
        1790,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        1791,
        "    status = vipdrv_os_lock_mutex(mmu_info->mmu_mutex);"
      ],
      [
        1792,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        1793,
        "        PRINTK_E(\"lock mmu mutex\\n\");"
      ],
      [
        1794,
        "        vipdrv_mmu_page_put(mmu_id);"
      ],
      [
        1795,
        "        return VIP_ERROR_FAILURE;"
      ],
      [
        1796,
        "    }"
      ],
      [
        1797,
        "#endif"
      ],
      [
        1798,
        ""
      ],
      [
        1799,
        "    vipOnError(vipdrv_os_allocate_memory(sizeof(vipdrv_mmu_page_info_t), (void**)&page_info));"
      ],
      [
        1800,
        "    vipdrv_os_zero_memory(page_info, sizeof(vipdrv_mmu_page_info_t));"
      ],
      [
        1801,
        "    *mmu_handle = (void*)page_info;"
      ],
      [
        1802,
        ""
      ],
      [
        1803,
        "    /*set page type*/"
      ],
      [
        1804,
        "    page_type = VIPDRV_MMU_4K_PAGE;"
      ],
      [
        1805,
        "    vipOnError(vipdrv_mmu_page_macro(page_type, VIP_NULL, &stlb_entry_num, &stlb_shift, &stlb_mask,"
      ],
      [
        1806,
        "                                     &page_mask, &page_size));"
      ],
      [
        1807,
        ""
      ],
      [
        1808,
        "    num_stlb = va_size / page_size + 4;"
      ],
      [
        1809,
        "    if (num_stlb > 0) {"
      ],
      [
        1810,
        "        info.page_type = page_type;"
      ],
      [
        1811,
        "        vipOnError(mmu_alloc_page_info(mmu_info, &info, num_stlb, 0, (addr_4G ? vip_false_e : vip_true_e)));"
      ],
      [
        1812,
        "        if (info.mtlb_end >= vipdMMU_MTLB_COUNT) {"
      ],
      [
        1813,
        "            PRINTK_E(\"MMU MTLB size %d is greater than max mtlb size %d, page type=%d\\n\", info.mtlb_end,"
      ],
      [
        1814,
        "                     vipdMMU_MTLB_COUNT, page_type);"
      ],
      [
        1815,
        "            vipGoOnError(VIP_ERROR_NOT_SUPPORTED);"
      ],
      [
        1816,
        "        }"
      ],
      [
        1817,
        "        mtlb_start = info.mtlb_start;"
      ],
      [
        1818,
        "        stlb_start = info.stlb_start;"
      ],
      [
        1819,
        "        *virtual_addr = ((vip_virtual_t)mtlb_start << vipdMMU_MTLB_SHIFT) |"
      ],
      [
        1820,
        "                        ((vip_virtual_t)stlb_start << stlb_shift);"
      ],
      [
        1821,
        "        page_info->mtlb_start = info.mtlb_start;"
      ],
      [
        1822,
        "        page_info->stlb_start = info.stlb_start;"
      ],
      [
        1823,
        "        page_info->mtlb_end = info.mtlb_end;"
      ],
      [
        1824,
        "        page_info->stlb_end = info.stlb_end;"
      ],
      [
        1825,
        "    /* ... (90 lines total; see L1760-1849) ... */"
      ],
      [
        1849,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_map_heap_list": {
    "fn": "vipdrv_mmu_map_heap_list",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 1853,
    "endLine": 1876,
    "sig": "static vip_status_e vipdrv_mmu_map_heap_list(vipdrv_mmu_info_t* mmu_info, vipdrv_alloc_mgt_t* alloc_mgt)",
    "params": [],
    "callers": [
      "vipdrv_mmu_page_init (vip_drv_mmu.c:1957)"
    ],
    "callees": [
      "mmu_map_memory_heap",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mmu_page_init (vip_drv_mmu.c:1957)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mmu_page_init (vip_drv_mmu.c:1957)",
          "depth": 0,
          "loc": "vipdrv_mmu_page_init (vip_drv_mmu.c:1957)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_page_init (vip_drv_mmu.c:1957)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_map_heap_list()"
    },
    "lines": [
      [
        1853,
        "static vip_status_e vipdrv_mmu_map_heap_list(vipdrv_mmu_info_t* mmu_info, vipdrv_alloc_mgt_t* alloc_mgt)"
      ],
      [
        1854,
        "{"
      ],
      [
        1855,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1856,
        "    vipdrv_alloc_mgt_heap_t* heap = (vipdrv_alloc_mgt_heap_t*)alloc_mgt;"
      ],
      [
        1857,
        ""
      ],
      [
        1858,
        "    if (VIP_NULL == alloc_mgt) {"
      ],
      [
        1859,
        "        return status;"
      ],
      [
        1860,
        "    }"
      ],
      [
        1861,
        "    if (!(alloc_mgt->allocator.alctor_type & VIPDRV_ALLOCATOR_TYPE_VIDO_HEAP)) {"
      ],
      [
        1862,
        "        return status;"
      ],
      [
        1863,
        "    }"
      ],
      [
        1864,
        ""
      ],
      [
        1865,
        "    vipOnError(vipdrv_mmu_map_heap_list(mmu_info, (vipdrv_alloc_mgt_t*)alloc_mgt->next));"
      ],
      [
        1866,
        "    if (mmu_info->mem_prop->device_vis & heap->allocator_mgt.allocator.device_vis) {"
      ],
      [
        1867,
        "        status = mmu_map_memory_heap(mmu_info, heap);"
      ],
      [
        1868,
        "        if (status != VIP_SUCCESS) {"
      ],
      [
        1869,
        "            PRINTK_E(\"map video memory heap, status=%d\\n\", status);"
      ],
      [
        1870,
        "            vipGoOnError(status);"
      ],
      [
        1871,
        "        }"
      ],
      [
        1872,
        "    }"
      ],
      [
        1873,
        ""
      ],
      [
        1874,
        "onError:"
      ],
      [
        1875,
        "    return status;"
      ],
      [
        1876,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_page_init": {
    "fn": "vipdrv_mmu_page_init",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 1879,
    "endLine": 2012,
    "sig": "static vip_status_e vipdrv_mmu_page_init(vipdrv_mmu_info_t* mmu_info)",
    "params": [],
    "callers": [
      "vipdrv_mmu_page_get (vip_drv_mmu.c:2066)"
    ],
    "callees": [
      "vipdrv_context_query_featureDB",
      "vipdrv_os_create_mutex",
      "vipdrv_os_lock_mutex",
      "vipdrv_os_allocate_memory",
      "vipdrv_os_zero_memory",
      "vipdrv_mem_allocate_videomemory",
      "mmu_map_vip_sram",
      "mmu_map_axi_sram",
      "mmu_map_reserve_physical",
      "mmu_map_mmu_flush",
      "mmu_map_mmu_switch",
      "vipdrv_get_context",
      "vipdrv_mmu_map_heap_list",
      "vipdrv_mem_flush_cache",
      "vipdrv_os_unlock_mutex",
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mmu_page_get (vip_drv_mmu.c:2066)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mmu_page_get (vip_drv_mmu.c:2066)",
          "depth": 0,
          "loc": "vipdrv_mmu_page_get (vip_drv_mmu.c:2066)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_page_get (vip_drv_mmu.c:2066)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_page_init()"
    },
    "lines": [
      [
        1879,
        "static vip_status_e vipdrv_mmu_page_init(vipdrv_mmu_info_t* mmu_info)"
      ],
      [
        1880,
        "{"
      ],
      [
        1881,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1882,
        "    vip_uint32_t alloc_flag = VIPDRV_VIDEO_MEM_ALLOC_CONTIGUOUS | VIPDRV_VIDEO_MEM_ALLOC_MAP_KERNEL |"
      ],
      [
        1883,
        "#if !vpmdENABLE_VIDEO_MEMORY_CACHE"
      ],
      [
        1884,
        "                              VIPDRV_VIDEO_MEM_ALLOC_NONE_CACHE |"
      ],
      [
        1885,
        "#endif"
      ],
      [
        1886,
        "                              VIPDRV_VIDEO_MEM_ALLOC_NO_MMU_PAGE | VIPDRV_VIDEO_MEM_ALLOC_MMU_PAGE_MEM;"
      ],
      [
        1887,
        "    vip_uint32_t mtlb_align ="
      ],
      [
        1888,
        "                (vip_false_e == vipdrv_context_query_featureDB(0, VIP_FEATURE_MMU_PDMODE)) ? 1024 : 4096;"
      ],
      [
        1889,
        "    vip_uint64_t device_vis = mmu_info->mem_prop->device_vis;"
      ],
      [
        1890,
        "    vipdrv_mmu_id_t mmu_id = {0};"
      ],
      [
        1891,
        "    vip_physical_t physical = 0;"
      ],
      [
        1892,
        "    if (0 != mmu_info->MTLB.mem_id) {"
      ],
      [
        1893,
        "        return VIP_SUCCESS;"
      ],
      [
        1894,
        "    }"
      ],
      [
        1895,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        1896,
        "    status = vipdrv_os_create_mutex(&mmu_info->mmu_mutex);"
      ],
      [
        1897,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        1898,
        "        PRINTK_E(\"create mutex for mmu\\n\");"
      ],
      [
        1899,
        "        vipGoOnError(VIP_ERROR_IO);"
      ],
      [
        1900,
        "    }"
      ],
      [
        1901,
        "    status = vipdrv_os_lock_mutex(mmu_info->mmu_mutex);"
      ],
      [
        1902,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        1903,
        "        PRINTK_E(\"lock mmu mutex during init\\n\");"
      ],
      [
        1904,
        "        vipGoOnError(VIP_ERROR_IO);"
      ],
      [
        1905,
        "    }"
      ],
      [
        1906,
        "#endif"
      ],
      [
        1907,
        "    /* allocate memory for MTLB, STLB */"
      ],
      [
        1908,
        "    mmu_info->MTLB_cnt = vipdMMU_MTLB_COUNT;"
      ],
      [
        1909,
        "    vipOnError(vipdrv_os_allocate_memory(mmu_info->MTLB_cnt * sizeof(vipdrv_MTLB_info_t),"
      ],
      [
        1910,
        "                                         (void**)&mmu_info->MTLB_info));"
      ],
      [
        1911,
        "    vipdrv_os_zero_memory((void*)(mmu_info->MTLB_info), mmu_info->MTLB_cnt * sizeof(vipdrv_MTLB_info_t));"
      ],
      [
        1912,
        "    mmu_info->MTLB.size = vipdMMU_MTLB_COUNT * sizeof(vip_uint32_t);"
      ],
      [
        1913,
        "    mmu_info->MTLB.size = VIP_ALIGN(mmu_info->MTLB.size, vpmdCPU_CACHE_LINE_SIZE);"
      ],
      [
        1914,
        "    vipOnError(vipdrv_mem_allocate_videomemory(mmu_info->MTLB.size, &mmu_info->MTLB.mem_id,"
      ],
      [
        1915,
        "                                               (void**)&mmu_info->MTLB.logical, &physical, mtlb_align,"
      ],
      [
        1916,
        "                                               alloc_flag, mmu_id, device_vis, 0));"
      ],
      [
        1917,
        "    mmu_info->MTLB.physical = (vip_address_t)physical;"
      ],
      [
        1918,
        "    PRINTK_D(\"MTLB size=%dbytes, logical=0x%\"PRPx\", physical=0x%\"PRIx64\", mtlb_align=%d\\n\","
      ],
      [
        1919,
        "             mmu_info->MTLB.size, mmu_info->MTLB.logical, physical, mtlb_align);"
      ],
      [
        1920,
        "    if ((mmu_info->MTLB.physical & (mtlb_align - 1)) > 0) {"
      ],
      [
        1921,
        "        PRINTK_E(\"MTLB physical not align to %d\\n\", mtlb_align);"
      ],
      [
        1922,
        "        vipGoOnError(VIP_ERROR_IO);"
      ],
      [
        1923,
        "    }"
      ],
      [
        1924,
        "    vipdrv_os_zero_memory(mmu_info->MTLB.logical, mmu_info->MTLB.size);"
      ],
      [
        1925,
        ""
      ],
      [
        1926,
        "    status = mmu_map_vip_sram(mmu_info);"
      ],
      [
        1927,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        1928,
        "        PRINTK_E(\"map vip sram, status=%d.\\n\", status);"
      ],
      [
        1929,
        "        vipGoOnError(status);"
      ],
      [
        1930,
        "    }"
      ],
      [
        1931,
        ""
      ],
      [
        1932,
        "    status = mmu_map_axi_sram(mmu_info);"
      ],
      [
        1933,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        1934,
        "        PRINTK_E(\"map axi sram, status=%d.\\n\", status);"
      ],
      [
        1935,
        "        vipGoOnError(status);"
      ],
      [
        1936,
        "    }"
      ],
      [
        1937,
        ""
      ],
      [
        1938,
        "#if vpmdENABLE_RESERVE_PHYSICAL"
      ],
      [
        1939,
        "    vipOnError(mmu_map_reserve_physical(mmu_info));"
      ],
      [
        1940,
        "#endif"
      ],
      [
        1941,
        ""
      ],
      [
        1942,
        "    status = mmu_map_mmu_flush(mmu_info);"
      ],
      [
        1943,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        1944,
        "    /* ... (134 lines total; see L1879-2012) ... */"
      ],
      [
        2012,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_page_uninit": {
    "fn": "vipdrv_mmu_page_uninit",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 2014,
    "endLine": 2027,
    "sig": "vip_status_e vipdrv_mmu_page_uninit(vipdrv_mmu_id_t mmu_id)",
    "params": [],
    "callers": [
      "vipdrv_mmu_uninit (vip_drv_mmu.c:1320)",
      "vipdrv_task_desc_destroy (vip_drv_task_descriptor.c:582)"
    ],
    "callees": [
      "adjust_mmu_id",
      "vipdrv_mmuid_equal",
      "vipdrv_get_context",
      "vipdrv_os_copy_memory",
      "vipdrv_hashmap_remove"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mmu_uninit (vip_drv_mmu.c:1320), vipdrv_task_desc_destroy (vip_drv_task_descriptor.c:582)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mmu_uninit (vip_drv_mmu.c:1320)",
          "depth": 0,
          "loc": "vipdrv_mmu_uninit (vip_drv_mmu.c:1320)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_uninit (vip_drv_mmu.c:1320)"
        },
        {
          "lbl": "K2: vipdrv_task_desc_destroy (vip_drv_task_descriptor.c:582)",
          "depth": 1,
          "loc": "vipdrv_task_desc_destroy (vip_drv_task_descriptor.c:582)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_task_desc_destroy (vip_drv_task_descriptor.c:582)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_page_uninit()"
    },
    "lines": [
      [
        2014,
        "vip_status_e vipdrv_mmu_page_uninit(vipdrv_mmu_id_t mmu_id)"
      ],
      [
        2015,
        "{"
      ],
      [
        2016,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        2017,
        "    vipdrv_mmu_id_t new_mmu_id = adjust_mmu_id(mmu_id);"
      ],
      [
        2018,
        ""
      ],
      [
        2019,
        "    if (vip_true_e == vipdrv_mmuid_equal(new_mmu_id, mmu_id)) {"
      ],
      [
        2020,
        "        vipdrv_mmu_id_union_t mmu_id_union;"
      ],
      [
        2021,
        "        vipdrv_context_t* context = (vipdrv_context_t*)vipdrv_get_context(VIPDRV_CONTEXT_PROP_ALL);"
      ],
      [
        2022,
        "        /* free mmu info by its creator */"
      ],
      [
        2023,
        "        vipdrv_os_copy_memory((void*)&mmu_id_union.mmu_id, (void*)&mmu_id, sizeof(vipdrv_mmu_id_t));"
      ],
      [
        2024,
        "        vipdrv_hashmap_remove(&context->mmu_hashmap, mmu_id_union.value, vip_false_e);"
      ],
      [
        2025,
        "    }"
      ],
      [
        2026,
        "    return status;"
      ],
      [
        2027,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_page_get": {
    "fn": "vipdrv_mmu_page_get",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 2029,
    "endLine": 2096,
    "sig": "vip_status_e vipdrv_mmu_page_get(vipdrv_mmu_id_t mmu_id, vipdrv_mmu_info_t** mmu_info)",
    "params": [],
    "callers": [
      "mmu_commandmodel_switch (vip_drv_hardware.c:1139)",
      "mmu_pdmode_setup (vip_drv_hardware.c:951)",
      "vipdrv_dump_mmu_info (vip_drv_debug.c:320)",
      "vipdrv_dump_mmu_table (vip_drv_os_debug.c:1350)",
      "vipdrv_mmu_get_page_generation (vip_drv_mmu.c:2125)",
      "vipdrv_mmu_lock_va (vip_drv_mmu.c:1782)",
      "vipdrv_mmu_map (vip_drv_mmu.c:1590)",
      "vipdrv_mmu_query_mmu_info (vip_drv_mmu.c:99)",
      "vipdrv_mmu_unmap (vip_drv_mmu.c:1691)"
    ],
    "callees": [
      "vipdrv_get_context",
      "adjust_mmu_id",
      "vipdrv_hashmap_full",
      "vipdrv_hashmap_expand",
      "vipdrv_os_copy_memory",
      "vipdrv_hashmap_insert",
      "vipdrv_context_query_featureDB",
      "vipdrv_hashmap_get_by_index",
      "vipdrv_os_zero_memory",
      "vipdrv_mmu_page_init",
      "vipdrv_hashmap_unuse",
      "vipdrv_os_udelay",
      "vipdrv_os_lock_mutex",
      "vipdrv_os_unlock_mutex",
      "vipdrv_os_print",
      "vipdrv_os_snprint"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: mmu_commandmodel_switch (vip_drv_hardware.c:1139), mmu_pdmode_setup (vip_drv_hardware.c:951), vipdrv_dump_mmu_info (vip_drv_debug.c:320)",
      "triggerSteps": [
        {
          "lbl": "K1: mmu_commandmodel_switch (vip_drv_hardware.c:1139)",
          "depth": 0,
          "loc": "mmu_commandmodel_switch (vip_drv_hardware.c:1139)",
          "desc": "Code-Graph 实证内核调用方 mmu_commandmodel_switch (vip_drv_hardware.c:1139)"
        },
        {
          "lbl": "K2: mmu_pdmode_setup (vip_drv_hardware.c:951)",
          "depth": 1,
          "loc": "mmu_pdmode_setup (vip_drv_hardware.c:951)",
          "desc": "Code-Graph 实证内核调用方 mmu_pdmode_setup (vip_drv_hardware.c:951)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_page_get()"
    },
    "lines": [
      [
        2029,
        "vip_status_e vipdrv_mmu_page_get(vipdrv_mmu_id_t mmu_id, vipdrv_mmu_info_t** mmu_info)"
      ],
      [
        2030,
        "{"
      ],
      [
        2031,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        2032,
        "    vipdrv_mmu_id_union_t mmu_id_union;"
      ],
      [
        2033,
        "    vipdrv_context_t* context = (vipdrv_context_t*)vipdrv_get_context(VIPDRV_CONTEXT_PROP_ALL);"
      ],
      [
        2034,
        "    vip_uint32_t index = 0;"
      ],
      [
        2035,
        "    mmu_id = adjust_mmu_id(mmu_id);"
      ],
      [
        2036,
        "Expand:"
      ],
      [
        2037,
        "    if (vip_true_e == vipdrv_hashmap_full(&context->mmu_hashmap)) {"
      ],
      [
        2038,
        "        status = vipdrv_hashmap_expand(&context->mmu_hashmap);"
      ],
      [
        2039,
        "        if (VIP_SUCCESS != status) {"
      ],
      [
        2040,
        "            PRINTK_E(\"mmu page is full, not support so many pages\\n\");"
      ],
      [
        2041,
        "            vipGoOnError(VIP_ERROR_FAILURE);"
      ],
      [
        2042,
        "        }"
      ],
      [
        2043,
        "    }"
      ],
      [
        2044,
        "    vipdrv_os_copy_memory((void*)&mmu_id_union.mmu_id, (void*)&mmu_id, sizeof(vipdrv_mmu_id_t));"
      ],
      [
        2045,
        "    status = vipdrv_hashmap_insert(&context->mmu_hashmap, mmu_id_union.value, &index);"
      ],
      [
        2046,
        "    if (vip_false_e == vipdrv_context_query_featureDB(0, VIP_FEATURE_MMU_PDMODE)) {"
      ],
      [
        2047,
        "        if (index >= MMU_PAGE_COUNT) {"
      ],
      [
        2048,
        "            PRINTK_E(\"only support mmu page cnt=%d, current index=%d\\n\", MMU_PAGE_COUNT, index - 1);"
      ],
      [
        2049,
        "            vipGoOnError(VIP_ERROR_OUT_OF_RESOURCE);"
      ],
      [
        2050,
        "        }"
      ],
      [
        2051,
        "    }"
      ],
      [
        2052,
        "    if (VIP_SUCCESS == status || VIP_ERROR_INVALID_ARGUMENTS == status) {"
      ],
      [
        2053,
        "        vipdrv_hashmap_get_by_index(&context->mmu_hashmap, index, (void**)mmu_info);"
      ],
      [
        2054,
        "#if vpmdMMU_PER_PROCESS"
      ],
      [
        2055,
        "        if (VIP_SUCCESS == status) {"
      ],
      [
        2056,
        "            vipdrv_os_zero_memory(*mmu_info, sizeof(vipdrv_mmu_info_t));"
      ],
      [
        2057,
        "        }"
      ],
      [
        2058,
        "#endif"
      ],
      [
        2059,
        "    }"
      ],
      [
        2060,
        ""
      ],
      [
        2061,
        "    if (VIP_SUCCESS == status) {"
      ],
      [
        2062,
        "        PRINTK_D(\"mmu page init mmu_id=0x%\"PRIx64\", index=%d\\n\", mmu_id, index);"
      ],
      [
        2063,
        "        vipAssert(VIP_NULL != *mmu_info, \"mmu info is null\");"
      ],
      [
        2064,
        "        (*mmu_info)->mmu_index = index - 1;"
      ],
      [
        2065,
        "        (*mmu_info)->mem_prop = &context->mem_props[mmu_id.mmu_prop_index];"
      ],
      [
        2066,
        "        status = vipdrv_mmu_page_init(*mmu_info);"
      ],
      [
        2067,
        "        if (VIP_SUCCESS != status) {"
      ],
      [
        2068,
        "            vipdrv_hashmap_unuse(&context->mmu_hashmap, index, vip_false_e);"
      ],
      [
        2069,
        "            vipGoOnError(status);"
      ],
      [
        2070,
        "        }"
      ],
      [
        2071,
        "    } else {"
      ],
      [
        2072,
        "        if (VIP_ERROR_OUT_OF_RESOURCE == status) {"
      ],
      [
        2073,
        "            goto Expand;"
      ],
      [
        2074,
        "        } else if (VIP_ERROR_INVALID_ARGUMENTS == status) {"
      ],
      [
        2075,
        "            volatile vip_uint32_t* mem_id = VIP_NULL;"
      ],
      [
        2076,
        "            vipAssert(VIP_NULL != *mmu_info, \"mmu info is null\");"
      ],
      [
        2077,
        "            mem_id = &(*mmu_info)->MTLB.mem_id;"
      ],
      [
        2078,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        2079,
        "            /* wait current mmu page has been created by another thread */"
      ],
      [
        2080,
        "            while (0 == *mem_id) {"
      ],
      [
        2081,
        "                vipdrv_os_udelay(10);"
      ],
      [
        2082,
        "            }"
      ],
      [
        2083,
        "            vipdrv_os_lock_mutex((*mmu_info)->mmu_mutex);"
      ],
      [
        2084,
        "            vipdrv_os_unlock_mutex((*mmu_info)->mmu_mutex);"
      ],
      [
        2085,
        "#else"
      ],
      [
        2086,
        "            vipAssert(0 != *mem_id, \"mmu page is uninit\");"
      ],
      [
        2087,
        "#endif"
      ],
      [
        2088,
        "            status = VIP_SUCCESS;"
      ],
      [
        2089,
        "        } else {"
      ],
      [
        2090,
        "            vipGoOnError(status);"
      ],
      [
        2091,
        "        }"
      ],
      [
        2092,
        "    }"
      ],
      [
        2093,
        ""
      ],
      [
        2094,
        "    /* ... (68 lines total; see L2029-2096) ... */"
      ],
      [
        2096,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_page_put": {
    "fn": "vipdrv_mmu_page_put",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 2098,
    "endLine": 2113,
    "sig": "vip_status_e vipdrv_mmu_page_put(vipdrv_mmu_id_t mmu_id)",
    "params": [],
    "callers": [
      "mmu_commandmodel_switch (vip_drv_hardware.c:1193)",
      "mmu_pdmode_setup (vip_drv_hardware.c:977)",
      "vipdrv_dump_mmu_info (vip_drv_debug.c:429)",
      "vipdrv_dump_mmu_table (vip_drv_os_debug.c:1360)",
      "vipdrv_mmu_get_page_generation (vip_drv_mmu.c:2134)",
      "vipdrv_mmu_lock_va (vip_drv_mmu.c:1787)",
      "vipdrv_mmu_map (vip_drv_mmu.c:1595)",
      "vipdrv_mmu_query_mmu_info (vip_drv_mmu.c:103)",
      "vipdrv_mmu_unmap (vip_drv_mmu.c:1700)"
    ],
    "callees": [
      "vipdrv_get_context",
      "adjust_mmu_id",
      "vipdrv_os_copy_memory",
      "vipdrv_hashmap_insert",
      "vipdrv_hashmap_remove_by_index",
      "vipdrv_hashmap_unuse"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: mmu_commandmodel_switch (vip_drv_hardware.c:1193), mmu_pdmode_setup (vip_drv_hardware.c:977), vipdrv_dump_mmu_info (vip_drv_debug.c:429)",
      "triggerSteps": [
        {
          "lbl": "K1: mmu_commandmodel_switch (vip_drv_hardware.c:1193)",
          "depth": 0,
          "loc": "mmu_commandmodel_switch (vip_drv_hardware.c:1193)",
          "desc": "Code-Graph 实证内核调用方 mmu_commandmodel_switch (vip_drv_hardware.c:1193)"
        },
        {
          "lbl": "K2: mmu_pdmode_setup (vip_drv_hardware.c:977)",
          "depth": 1,
          "loc": "mmu_pdmode_setup (vip_drv_hardware.c:977)",
          "desc": "Code-Graph 实证内核调用方 mmu_pdmode_setup (vip_drv_hardware.c:977)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_page_put()"
    },
    "lines": [
      [
        2098,
        "vip_status_e vipdrv_mmu_page_put(vipdrv_mmu_id_t mmu_id)"
      ],
      [
        2099,
        "{"
      ],
      [
        2100,
        "    vip_uint32_t index = 0;"
      ],
      [
        2101,
        "    vipdrv_mmu_id_union_t mmu_id_union;"
      ],
      [
        2102,
        "    vipdrv_context_t* context = (vipdrv_context_t*)vipdrv_get_context(VIPDRV_CONTEXT_PROP_ALL);"
      ],
      [
        2103,
        "    mmu_id = adjust_mmu_id(mmu_id);"
      ],
      [
        2104,
        "    vipdrv_os_copy_memory((void*)&mmu_id_union.mmu_id, (void*)&mmu_id, sizeof(vipdrv_mmu_id_t));"
      ],
      [
        2105,
        "    if (VIP_ERROR_INVALID_ARGUMENTS !="
      ],
      [
        2106,
        "        vipdrv_hashmap_insert(&context->mmu_hashmap, mmu_id_union.value, &index)) {"
      ],
      [
        2107,
        "        /* impossible */"
      ],
      [
        2108,
        "        vipdrv_hashmap_remove_by_index(&context->mmu_hashmap, index, vip_false_e);"
      ],
      [
        2109,
        "        return VIP_SUCCESS;"
      ],
      [
        2110,
        "    }"
      ],
      [
        2111,
        "    vipdrv_hashmap_unuse(&context->mmu_hashmap, index, vip_false_e);"
      ],
      [
        2112,
        "    return VIP_SUCCESS;"
      ],
      [
        2113,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_get_page_generation": {
    "fn": "vipdrv_mmu_get_page_generation",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 2116,
    "endLine": 2149,
    "sig": "vip_status_e vipdrv_mmu_get_page_generation(vipdrv_mmu_id_t mmu_id, vip_uint32_t* generation)",
    "params": [],
    "callers": [
      "vipdrv_hw_submit_initcmd (vip_drv_hardware.c:1833)",
      "vipdrv_task_submit_bottom_half (vip_drv_task_common.c:811)"
    ],
    "callees": [
      "vipdrv_mmu_page_get",
      "vipdrv_os_lock_mutex",
      "vipdrv_mmu_page_put",
      "vipdrv_os_unlock_mutex"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_hw_submit_initcmd (vip_drv_hardware.c:1833), vipdrv_task_submit_bottom_half (vip_drv_task_common.c:811)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_hw_submit_initcmd (vip_drv_hardware.c:1833)",
          "depth": 0,
          "loc": "vipdrv_hw_submit_initcmd (vip_drv_hardware.c:1833)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_hw_submit_initcmd (vip_drv_hardware.c:1833)"
        },
        {
          "lbl": "K2: vipdrv_task_submit_bottom_half (vip_drv_task_common.c:811)",
          "depth": 1,
          "loc": "vipdrv_task_submit_bottom_half (vip_drv_task_common.c:811)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_task_submit_bottom_half (vip_drv_task_common.c:811)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_get_page_generation()"
    },
    "lines": [
      [
        2116,
        "vip_status_e vipdrv_mmu_get_page_generation(vipdrv_mmu_id_t mmu_id, vip_uint32_t* generation)"
      ],
      [
        2117,
        "{"
      ],
      [
        2118,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        2119,
        "    vipdrv_mmu_info_t* mmu_info = VIP_NULL;"
      ],
      [
        2120,
        ""
      ],
      [
        2121,
        "    if (VIP_NULL == generation) {"
      ],
      [
        2122,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        2123,
        "    }"
      ],
      [
        2124,
        ""
      ],
      [
        2125,
        "    status = vipdrv_mmu_page_get(mmu_id, &mmu_info);"
      ],
      [
        2126,
        "    if (VIP_SUCCESS != status) {"
      ],
      [
        2127,
        "        return status;"
      ],
      [
        2128,
        "    }"
      ],
      [
        2129,
        ""
      ],
      [
        2130,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        2131,
        "    status = vipdrv_os_lock_mutex(mmu_info->mmu_mutex);"
      ],
      [
        2132,
        "    if (VIP_SUCCESS != status) {"
      ],
      [
        2133,
        "        PRINTK_E(\"lock mmu mutex when reading page generation\\n\");"
      ],
      [
        2134,
        "        vipdrv_mmu_page_put(mmu_id);"
      ],
      [
        2135,
        "        return status;"
      ],
      [
        2136,
        "    }"
      ],
      [
        2137,
        "#endif"
      ],
      [
        2138,
        ""
      ],
      [
        2139,
        "    *generation = mmu_info->page_generation;"
      ],
      [
        2140,
        ""
      ],
      [
        2141,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        2142,
        "    if (VIP_SUCCESS != vipdrv_os_unlock_mutex(mmu_info->mmu_mutex)) {"
      ],
      [
        2143,
        "        PRINTK_E(\"unlock mmu mutex when reading page generation\\n\");"
      ],
      [
        2144,
        "    }"
      ],
      [
        2145,
        "#endif"
      ],
      [
        2146,
        "    vipdrv_mmu_page_put(mmu_id);"
      ],
      [
        2147,
        ""
      ],
      [
        2148,
        "    return status;"
      ],
      [
        2149,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_page_macro": {
    "fn": "vipdrv_mmu_page_macro",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 2152,
    "endLine": 2229,
    "sig": "vip_status_e vipdrv_mmu_page_macro(vipdrv_mmu_page_type_e type, vip_uint32_t* mtlb_value, vip_uint32_t* stlb_entry_num, vip_uint32_t* stlb_shift, vip_uint32_t* stlb_mask, vip_uint32_t* page_mask, vip_uint32_t* page_size)",
    "params": [],
    "callers": [
      "ensure_STLB_capacity (vip_drv_mmu.c:136)",
      "get_page_type_by_size (vip_drv_mmu.c:1522)",
      "mmu_alloc_page_info (vip_drv_mmu.c:296)",
      "mmu_alloc_page_info (vip_drv_mmu_stub.c:156)",
      "mmu_fill_stlb (vip_drv_mmu.c:560)",
      "mmu_free_page_info (vip_drv_mmu.c:495)",
      "mmu_free_page_info (vip_drv_mmu_stub.c:321)",
      "mmu_map_axi_sram (vip_drv_mmu.c:693)",
      "mmu_map_axi_sram (vip_drv_mmu_stub.c:382)",
      "mmu_map_memory_heap (vip_drv_mmu.c:855)",
      "mmu_map_mmu_flush (vip_drv_mmu.c:954)",
      "mmu_map_mmu_flush (vip_drv_mmu_stub.c:522)",
      "mmu_map_mmu_switch (vip_drv_mmu.c:1006)",
      "mmu_map_mmu_switch (vip_drv_mmu_stub.c:541)",
      "mmu_map_reserve_physical (vip_drv_mmu.c:758)",
      "mmu_map_reserve_physical (vip_drv_mmu_stub.c:466)",
      "mmu_map_vip_sram (vip_drv_mmu.c:629)",
      "mmu_map_vip_sram (vip_drv_mmu_stub.c:426)",
      "vipdrv_debug_dump_stlb (vip_drv_os_debug.c:1287)",
      "vipdrv_dump_tlb (vip_drv_debug.c:297)",
      "vipdrv_mmu_lock_va (vip_drv_mmu.c:1805)",
      "vipdrv_mmu_map (vip_drv_mmu_stub.c:662)",
      "vipdrv_mmu_map_memory (vip_drv_mmu.c:1366)",
      "vipdrv_mmu_map_memory (vip_drv_mmu_stub.c:569)",
      "vipdrv_show_exception (vip_drv_debug.c:254)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: ensure_STLB_capacity (vip_drv_mmu.c:136), get_page_type_by_size (vip_drv_mmu.c:1522), mmu_alloc_page_info (vip_drv_mmu.c:296)",
      "triggerSteps": [
        {
          "lbl": "K1: ensure_STLB_capacity (vip_drv_mmu.c:136)",
          "depth": 0,
          "loc": "ensure_STLB_capacity (vip_drv_mmu.c:136)",
          "desc": "Code-Graph 实证内核调用方 ensure_STLB_capacity (vip_drv_mmu.c:136)"
        },
        {
          "lbl": "K2: get_page_type_by_size (vip_drv_mmu.c:1522)",
          "depth": 1,
          "loc": "get_page_type_by_size (vip_drv_mmu.c:1522)",
          "desc": "Code-Graph 实证内核调用方 get_page_type_by_size (vip_drv_mmu.c:1522)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_page_macro()"
    },
    "lines": [
      [
        2152,
        "vip_status_e vipdrv_mmu_page_macro(vipdrv_mmu_page_type_e type, vip_uint32_t* mtlb_value,"
      ],
      [
        2153,
        "                                   vip_uint32_t* stlb_entry_num, vip_uint32_t* stlb_shift,"
      ],
      [
        2154,
        "                                   vip_uint32_t* stlb_mask, vip_uint32_t* page_mask, vip_uint32_t* page_size)"
      ],
      [
        2155,
        "{"
      ],
      [
        2156,
        "    vip_uint32_t _mtlb_value = 0;"
      ],
      [
        2157,
        "    vip_uint32_t _stlb_entry_num = 0;"
      ],
      [
        2158,
        "    vip_uint32_t _stlb_shift = 0;"
      ],
      [
        2159,
        "    vip_uint32_t _stlb_mask = 0;"
      ],
      [
        2160,
        "    vip_uint32_t _page_mask = 0;"
      ],
      [
        2161,
        "    vip_uint32_t _page_size = 0;"
      ],
      [
        2162,
        ""
      ],
      [
        2163,
        "    switch (type) {"
      ],
      [
        2164,
        "    case VIPDRV_MMU_16M_PAGE: {"
      ],
      [
        2165,
        "        _mtlb_value = 3;"
      ],
      [
        2166,
        "        _stlb_entry_num = vipdMMU_STLB_16M_ENTRY_NUM;"
      ],
      [
        2167,
        "        _page_size = vipdMMU_PAGE_16M_SIZE;"
      ],
      [
        2168,
        "        _stlb_shift = vipdMMU_STLB_16M_SHIFT;"
      ],
      [
        2169,
        "        _page_mask = vipdMMU_PAGE_16M_MASK;"
      ],
      [
        2170,
        "        _stlb_mask = vipdMMU_STLB_16M_MASK;"
      ],
      [
        2171,
        "    } break;"
      ],
      [
        2172,
        ""
      ],
      [
        2173,
        "    case VIPDRV_MMU_1M_PAGE: {"
      ],
      [
        2174,
        "        _mtlb_value = 2;"
      ],
      [
        2175,
        "        _stlb_entry_num = vipdMMU_STLB_1M_ENTRY_NUM;"
      ],
      [
        2176,
        "        _page_size = vipdMMU_PAGE_1M_SIZE;"
      ],
      [
        2177,
        "        _stlb_shift = vipdMMU_STLB_1M_SHIFT;"
      ],
      [
        2178,
        "        _page_mask = vipdMMU_PAGE_1M_MASK;"
      ],
      [
        2179,
        "        _stlb_mask = vipdMMU_STLB_1M_MASK;"
      ],
      [
        2180,
        "    } break;"
      ],
      [
        2181,
        ""
      ],
      [
        2182,
        "    case VIPDRV_MMU_64K_PAGE: {"
      ],
      [
        2183,
        "        _mtlb_value = 1;"
      ],
      [
        2184,
        "        _stlb_entry_num = vipdMMU_STLB_64K_ENTRY_NUM;"
      ],
      [
        2185,
        "        _page_size = vipdMMU_PAGE_64K_SIZE;"
      ],
      [
        2186,
        "        _stlb_shift = vipdMMU_STLB_64K_SHIFT;"
      ],
      [
        2187,
        "        _page_mask = vipdMMU_PAGE_64K_MASK;"
      ],
      [
        2188,
        "        _stlb_mask = vipdMMU_STLB_64K_MASK;"
      ],
      [
        2189,
        "    } break;"
      ],
      [
        2190,
        ""
      ],
      [
        2191,
        "    case VIPDRV_MMU_4K_PAGE: {"
      ],
      [
        2192,
        "        _mtlb_value = 0;"
      ],
      [
        2193,
        "        _stlb_entry_num = vipdMMU_STLB_4K_ENTRY_NUM;"
      ],
      [
        2194,
        "        _page_size = vipdMMU_PAGE_4K_SIZE;"
      ],
      [
        2195,
        "        _stlb_shift = vipdMMU_STLB_4K_SHIFT;"
      ],
      [
        2196,
        "        _page_mask = vipdMMU_PAGE_4K_MASK;"
      ],
      [
        2197,
        "        _stlb_mask = vipdMMU_STLB_4K_MASK;"
      ],
      [
        2198,
        "    } break;"
      ],
      [
        2199,
        ""
      ],
      [
        2200,
        "    default:"
      ],
      [
        2201,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        2202,
        "    }"
      ],
      [
        2203,
        ""
      ],
      [
        2204,
        "    if (VIP_NULL != mtlb_value) {"
      ],
      [
        2205,
        "        *mtlb_value = _mtlb_value;"
      ],
      [
        2206,
        "    }"
      ],
      [
        2207,
        ""
      ],
      [
        2208,
        "    if (VIP_NULL != stlb_entry_num) {"
      ],
      [
        2209,
        "        *stlb_entry_num = _stlb_entry_num;"
      ],
      [
        2210,
        "    }"
      ],
      [
        2211,
        ""
      ],
      [
        2212,
        "    if (VIP_NULL != page_size) {"
      ],
      [
        2213,
        "        *page_size = _page_size;"
      ],
      [
        2214,
        "    }"
      ],
      [
        2215,
        ""
      ],
      [
        2216,
        "    if (VIP_NULL != stlb_shift) {"
      ],
      [
        2217,
        "    /* ... (78 lines total; see L2152-2229) ... */"
      ],
      [
        2229,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_get_page_table_size": {
    "fn": "vipdrv_mmu_get_page_table_size",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 2231,
    "endLine": 2238,
    "sig": "vip_uint32_t vipdrv_mmu_get_page_table_size(void)",
    "params": [],
    "callers": [
      "allocator_heap_init (vip_drv_mem_allocator.c:439)"
    ],
    "callees": [
      "vipdrv_os_print"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: allocator_heap_init (vip_drv_mem_allocator.c:439)",
      "triggerSteps": [
        {
          "lbl": "K1: allocator_heap_init (vip_drv_mem_allocator.c:439)",
          "depth": 0,
          "loc": "allocator_heap_init (vip_drv_mem_allocator.c:439)",
          "desc": "Code-Graph 实证内核调用方 allocator_heap_init (vip_drv_mem_allocator.c:439)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_get_page_table_size()"
    },
    "lines": [
      [
        2231,
        "vip_uint32_t vipdrv_mmu_get_page_table_size(void)"
      ],
      [
        2232,
        "{"
      ],
      [
        2233,
        "    vip_uint32_t size = sizeof(vip_uint32_t) * vipdMMU_STLB_4K_ENTRY_NUM * STLB_INFO_CNT;"
      ],
      [
        2234,
        "    size = (((vipdMMU_TOTAL_VIDEO_MEMORY >> 10) + size - 1) / size) * size;"
      ],
      [
        2235,
        ""
      ],
      [
        2236,
        "    PRINTK_D(\"max mmu page table size=%u\\n\", size);"
      ],
      [
        2237,
        "    return size;"
      ],
      [
        2238,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_get_page_type": {
    "fn": "vipdrv_mmu_get_page_type",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 2240,
    "endLine": 2255,
    "sig": "vipdrv_mmu_page_type_e vipdrv_mmu_get_page_type(vip_size_t size)",
    "params": [],
    "callers": [
      "get_page_type_by_size (vip_drv_mmu.c:1526)",
      "vipdrv_alloc_mgt_heap_alloc (vip_drv_mem_heap.c:326)",
      "vipdrv_alloc_mgt_heap_alloc (vip_drv_mem_heap_v2.c:471)",
      "vipdrv_flag_convert (vip_drv_video_memory.c:237)",
      "vipdrv_mmu_map (vip_drv_mmu_stub.c:664)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: get_page_type_by_size (vip_drv_mmu.c:1526), vipdrv_alloc_mgt_heap_alloc (vip_drv_mem_heap.c:326), vipdrv_alloc_mgt_heap_alloc (vip_drv_mem_heap_v2.c:471)",
      "triggerSteps": [
        {
          "lbl": "K1: get_page_type_by_size (vip_drv_mmu.c:1526)",
          "depth": 0,
          "loc": "get_page_type_by_size (vip_drv_mmu.c:1526)",
          "desc": "Code-Graph 实证内核调用方 get_page_type_by_size (vip_drv_mmu.c:1526)"
        },
        {
          "lbl": "K2: vipdrv_alloc_mgt_heap_alloc (vip_drv_mem_heap.c:326)",
          "depth": 1,
          "loc": "vipdrv_alloc_mgt_heap_alloc (vip_drv_mem_heap.c:326)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_alloc_mgt_heap_alloc (vip_drv_mem_heap.c:326)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_get_page_type()"
    },
    "lines": [
      [
        2240,
        "vipdrv_mmu_page_type_e vipdrv_mmu_get_page_type(vip_size_t size)"
      ],
      [
        2241,
        "{"
      ],
      [
        2242,
        "#if vpmdENABLE_40BITVA"
      ],
      [
        2243,
        "    if (size > (vipdMMU_PAGE_16M_SIZE / 2)) {"
      ],
      [
        2244,
        "        return VIPDRV_MMU_16M_PAGE;"
      ],
      [
        2245,
        "    }"
      ],
      [
        2246,
        "#endif"
      ],
      [
        2247,
        "    if (size > (vipdMMU_PAGE_1M_SIZE / 2)) {"
      ],
      [
        2248,
        "        return VIPDRV_MMU_1M_PAGE;"
      ],
      [
        2249,
        "    }"
      ],
      [
        2250,
        "    if (size > (vipdMMU_PAGE_64K_SIZE / 2)) {"
      ],
      [
        2251,
        "        return VIPDRV_MMU_64K_PAGE;"
      ],
      [
        2252,
        "    }"
      ],
      [
        2253,
        ""
      ],
      [
        2254,
        "    return VIPDRV_MMU_4K_PAGE;"
      ],
      [
        2255,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_page_switch": {
    "fn": "vipdrv_mmu_page_switch",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 2257,
    "endLine": 2308,
    "sig": "vip_status_e vipdrv_mmu_page_switch(vipdrv_hardware_t* hardware, vipdrv_mmu_id_t mmu_id)",
    "params": [],
    "callers": [
      "vipdrv_hw_submit_initcmd (vip_drv_hardware.c:1831)",
      "vipdrv_task_submit_bottom_half (vip_drv_task_common.c:710)"
    ],
    "callees": [
      "adjust_mmu_id",
      "vipdrv_mmuid_equal",
      "vipdrv_mem_flush_cache",
      "vipdrv_hw_trigger",
      "vipdrv_read_register",
      "vipdrv_os_delay",
      "vipdrv_os_udelay",
      "vipdrv_hw_switch_mmu"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_hw_submit_initcmd (vip_drv_hardware.c:1831), vipdrv_task_submit_bottom_half (vip_drv_task_common.c:710)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_hw_submit_initcmd (vip_drv_hardware.c:1831)",
          "depth": 0,
          "loc": "vipdrv_hw_submit_initcmd (vip_drv_hardware.c:1831)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_hw_submit_initcmd (vip_drv_hardware.c:1831)"
        },
        {
          "lbl": "K2: vipdrv_task_submit_bottom_half (vip_drv_task_common.c:710)",
          "depth": 1,
          "loc": "vipdrv_task_submit_bottom_half (vip_drv_task_common.c:710)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_task_submit_bottom_half (vip_drv_task_common.c:710)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_page_switch()"
    },
    "lines": [
      [
        2257,
        "vip_status_e vipdrv_mmu_page_switch(vipdrv_hardware_t* hardware, vipdrv_mmu_id_t mmu_id)"
      ],
      [
        2258,
        "{"
      ],
      [
        2259,
        "#if vpmdMMU_PER_PROCESS || vpmdMMU_PER_VIP_TASK"
      ],
      [
        2260,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        2261,
        "    vip_virtual_t physical = hardware->MMU_flush.virtual;"
      ],
      [
        2262,
        "    vip_uint32_t* logical = (vip_uint32_t*)(hardware->MMU_flush.logical + FLUSH_MMU_STATES_SIZE);"
      ],
      [
        2263,
        "    vip_uint32_t idleState = 0;"
      ],
      [
        2264,
        "    vip_uint32_t try_count = 0;"
      ],
      [
        2265,
        "    vipdrv_mmu_id_t ad_mmu_id = adjust_mmu_id(mmu_id);"
      ],
      [
        2266,
        "    vipdrv_mmu_id_t ad_cur_mmu_id = adjust_mmu_id(hardware->cur_mmu_id);"
      ],
      [
        2267,
        ""
      ],
      [
        2268,
        "    if (vip_true_e == vipdrv_mmuid_equal(ad_mmu_id, ad_cur_mmu_id)) {"
      ],
      [
        2269,
        "        return VIP_SUCCESS;"
      ],
      [
        2270,
        "    }"
      ],
      [
        2271,
        "    PRINTK_D(\"dev%d hw%d switch page table mmu_id from 0x%\"PRIx64\" to 0x%\"PRIx64\"\\n\","
      ],
      [
        2272,
        "             hardware->device->device_index, hardware->core_index, ad_cur_mmu_id, ad_mmu_id);"
      ],
      [
        2273,
        ""
      ],
      [
        2274,
        "    hardware->cur_mmu_id = mmu_id;"
      ],
      [
        2275,
        "    hardware->flush_mmu = vip_false_e;"
      ],
      [
        2276,
        ""
      ],
      [
        2277,
        "    logical[0] = 0x10000000;"
      ],
      [
        2278,
        "    logical[1] = 0x0;"
      ],
      [
        2279,
        ""
      ],
      [
        2280,
        "#if vpmdENABLE_VIDEO_MEMORY_CACHE"
      ],
      [
        2281,
        "    vipdrv_mem_flush_cache(hardware->device->mem_prop->mmu_flush_mem.mem_id, VIPDRV_CACHE_FLUSH);"
      ],
      [
        2282,
        "#endif"
      ],
      [
        2283,
        ""
      ],
      [
        2284,
        "    vipdrv_hw_trigger(hardware, physical, hardware->MMU_flush.size);"
      ],
      [
        2285,
        ""
      ],
      [
        2286,
        "    vipdrv_read_register(hardware, 0x00004, &idleState);"
      ],
      [
        2287,
        "    while (((idleState & 0x01) != 0x01) && (try_count < 100)) {"
      ],
      [
        2288,
        "        try_count++;"
      ],
      [
        2289,
        "#if vpmdFPGA_BUILD"
      ],
      [
        2290,
        "        vipdrv_os_delay(10);"
      ],
      [
        2291,
        "#else"
      ],
      [
        2292,
        "        vipdrv_os_udelay(100);"
      ],
      [
        2293,
        "#endif"
      ],
      [
        2294,
        "        vipdrv_read_register(hardware, 0x00004, &idleState);"
      ],
      [
        2295,
        "    }"
      ],
      [
        2296,
        ""
      ],
      [
        2297,
        "    if (try_count >= 100) {"
      ],
      [
        2298,
        "        PRINTK_E(\"flush MMU, idleState=0x%x\\n\", idleState);"
      ],
      [
        2299,
        "        vipGoOnError(VIP_ERROR_TIMEOUT);"
      ],
      [
        2300,
        "    }"
      ],
      [
        2301,
        ""
      ],
      [
        2302,
        "    vipOnError(vipdrv_hw_switch_mmu(hardware));"
      ],
      [
        2303,
        "onError:"
      ],
      [
        2304,
        "    return status;"
      ],
      [
        2305,
        "#else"
      ],
      [
        2306,
        "    return VIP_SUCCESS;"
      ],
      [
        2307,
        "#endif"
      ],
      [
        2308,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmu_split_heap": {
    "fn": "vipdrv_mmu_split_heap",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 2310,
    "endLine": 2333,
    "sig": "vip_status_e vipdrv_mmu_split_heap(vipdrv_videomem_heap_info_t* heap_info, vip_uint32_t splite_size, vipdrv_videomem_heap_info_t* split_info)",
    "params": [],
    "callers": [
      "allocator_heap_init (vip_drv_mem_allocator.c:501)"
    ],
    "callees": [
      "vipdrv_os_print",
      "vipdrv_os_copy_memory"
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: allocator_heap_init (vip_drv_mem_allocator.c:501)",
      "triggerSteps": [
        {
          "lbl": "K1: allocator_heap_init (vip_drv_mem_allocator.c:501)",
          "depth": 0,
          "loc": "allocator_heap_init (vip_drv_mem_allocator.c:501)",
          "desc": "Code-Graph 实证内核调用方 allocator_heap_init (vip_drv_mem_allocator.c:501)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmu_split_heap()"
    },
    "lines": [
      [
        2310,
        "vip_status_e vipdrv_mmu_split_heap(vipdrv_videomem_heap_info_t* heap_info, vip_uint32_t splite_size,"
      ],
      [
        2311,
        "                                   vipdrv_videomem_heap_info_t* split_info)"
      ],
      [
        2312,
        "{"
      ]
    ]
  },
  "vip_drv_mmu_c:gen_mmu_id": {
    "fn": "gen_mmu_id",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 2336,
    "endLine": 2343,
    "sig": "vipdrv_mmu_id_t gen_mmu_id(vip_uint32_t pid, vip_uint32_t task_id, vip_uint32_t prop_index)",
    "params": [],
    "callers": [
      "do_allocation_videomem (vip_drv_interface.c:510)",
      "do_lock_videomem (vip_drv_interface.c:596)",
      "do_wrap_user_fd (vip_drv_interface.c:963)",
      "do_wrap_user_memory (vip_drv_interface.c:921)",
      "do_wrap_user_physical (vip_drv_interface.c:880)",
      "do_wrap_videomem (vip_drv_interface.c:557)",
      "vipdrv_device_prepare_initcmd (vip_drv_device.c:216)",
      "vipdrv_hw_enable_mmu (vip_drv_hardware.c:1121)",
      "vipdrv_hw_submit_initcmd (vip_drv_hardware.c:1830)",
      "vipdrv_hw_wl_table_init (vip_drv_hardware.c:1675)",
      "vipdrv_mmu_query_mmu_info (vip_drv_mmu.c:99)",
      "vipdrv_task_desc_destroy (vip_drv_task_descriptor.c:582)",
      "vipdrv_task_submit_bottom_half (vip_drv_task_common.c:709)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: do_allocation_videomem (vip_drv_interface.c:510), do_lock_videomem (vip_drv_interface.c:596), do_wrap_user_fd (vip_drv_interface.c:963)",
      "triggerSteps": [
        {
          "lbl": "K1: do_allocation_videomem (vip_drv_interface.c:510)",
          "depth": 0,
          "loc": "do_allocation_videomem (vip_drv_interface.c:510)",
          "desc": "Code-Graph 实证内核调用方 do_allocation_videomem (vip_drv_interface.c:510)"
        },
        {
          "lbl": "K2: do_lock_videomem (vip_drv_interface.c:596)",
          "depth": 1,
          "loc": "do_lock_videomem (vip_drv_interface.c:596)",
          "desc": "Code-Graph 实证内核调用方 do_lock_videomem (vip_drv_interface.c:596)"
        }
      ],
      "targetLabel": "内部调用 → gen_mmu_id()"
    },
    "lines": [
      [
        2336,
        "vipdrv_mmu_id_t gen_mmu_id(vip_uint32_t pid, vip_uint32_t task_id, vip_uint32_t prop_index)"
      ],
      [
        2337,
        "{"
      ],
      [
        2338,
        "    vipdrv_mmu_id_t mmu_id = {0};"
      ],
      [
        2339,
        "    mmu_id.mmu_prop_index = prop_index;"
      ],
      [
        2340,
        "    mmu_id.pid = pid;"
      ],
      [
        2341,
        "    mmu_id.task_id = task_id >> MMU_PROP_INDEX;"
      ],
      [
        2342,
        "    return mmu_id;"
      ],
      [
        2343,
        "}"
      ]
    ]
  },
  "vip_drv_mmu_c:vipdrv_mmuid_equal": {
    "fn": "vipdrv_mmuid_equal",
    "file": "vip_drv/src/memory/vip_drv_mmu.c",
    "line": 2345,
    "endLine": 2360,
    "sig": "vip_bool_e vipdrv_mmuid_equal(vipdrv_mmu_id_t x, vipdrv_mmu_id_t y)",
    "params": [],
    "callers": [
      "vipdrv_mem_wrap_videomemory (vip_drv_video_memory.c:782)",
      "vipdrv_mmu_map (vip_drv_mmu.c:1658)",
      "vipdrv_mmu_page_switch (vip_drv_mmu.c:2268)",
      "vipdrv_mmu_page_uninit (vip_drv_mmu.c:2019)",
      "vipdrv_mmu_unmap (vip_drv_mmu.c:1727)"
    ],
    "callees": [],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部 AST 调用\n(Kernel Internal)",
      "summary": "源码 Code-Graph 实证仅由内核内部调用: vipdrv_mem_wrap_videomemory (vip_drv_video_memory.c:782), vipdrv_mmu_map (vip_drv_mmu.c:1658), vipdrv_mmu_page_switch (vip_drv_mmu.c:2268)",
      "triggerSteps": [
        {
          "lbl": "K1: vipdrv_mem_wrap_videomemory (vip_drv_video_memory.c:782)",
          "depth": 0,
          "loc": "vipdrv_mem_wrap_videomemory (vip_drv_video_memory.c:782)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mem_wrap_videomemory (vip_drv_video_memory.c:782)"
        },
        {
          "lbl": "K2: vipdrv_mmu_map (vip_drv_mmu.c:1658)",
          "depth": 1,
          "loc": "vipdrv_mmu_map (vip_drv_mmu.c:1658)",
          "desc": "Code-Graph 实证内核调用方 vipdrv_mmu_map (vip_drv_mmu.c:1658)"
        }
      ],
      "targetLabel": "内部调用 → vipdrv_mmuid_equal()"
    },
    "lines": [
      [
        2345,
        "vip_bool_e vipdrv_mmuid_equal(vipdrv_mmu_id_t x, vipdrv_mmu_id_t y)"
      ],
      [
        2346,
        "{"
      ],
      [
        2347,
        "    if (x.mmu_prop_index != y.mmu_prop_index) {"
      ],
      [
        2348,
        "        return vip_false_e;"
      ],
      [
        2349,
        "    }"
      ],
      [
        2350,
        ""
      ],
      [
        2351,
        "    if (x.pid != y.pid) {"
      ],
      [
        2352,
        "        return vip_false_e;"
      ],
      [
        2353,
        "    }"
      ],
      [
        2354,
        ""
      ],
      [
        2355,
        "    if (x.task_id != y.task_id) {"
      ],
      [
        2356,
        "        return vip_false_e;"
      ],
      [
        2357,
        "    }"
      ],
      [
        2358,
        ""
      ],
      [
        2359,
        "    return vip_true_e;"
      ],
      [
        2360,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_get_pid": {
    "fn": "viphal_os_get_pid",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 55,
    "endLine": 61,
    "sig": "vip_uint32_t viphal_os_get_pid(void)",
    "params": [],
    "callers": [
      "nbglk_capture_init (nbg_lk_capture.c:1570)",
      "nbglk_npd_save_file (nbg_lk_npd.c:288)",
      "nbglkllm_capture_init (nbg_llm_task.c:74)",
      "network_segment_wait (nbg_lk_network.c:105)"
    ],
    "callees": [],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: nbglk_capture_init (nbg_lk_capture.c:1570), nbglk_npd_save_file (nbg_lk_npd.c:288), nbglkllm_capture_init (nbg_llm_task.c:74)",
      "triggerSteps": [
        {
          "lbl": "Caller: nbglk_capture_init (nbg_lk_capture.c:1570)",
          "depth": 0,
          "loc": "nbglk_capture_init (nbg_lk_capture.c:1570)",
          "desc": "Code-Graph 实证上层调用: nbglk_capture_init (nbg_lk_capture.c:1570)"
        },
        {
          "lbl": "Caller: nbglk_npd_save_file (nbg_lk_npd.c:288)",
          "depth": 1,
          "loc": "nbglk_npd_save_file (nbg_lk_npd.c:288)",
          "desc": "Code-Graph 实证上层调用: nbglk_npd_save_file (nbg_lk_npd.c:288)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_get_pid()"
    },
    "lines": [
      [
        55,
        "vip_uint32_t viphal_os_get_pid(void)"
      ],
      [
        56,
        "{"
      ],
      [
        57,
        "    vip_uint32_t pid = 0;"
      ],
      [
        58,
        ""
      ],
      [
        59,
        "    pid = (vip_uint32_t)getpid();"
      ],
      [
        60,
        "    return pid;"
      ],
      [
        61,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_get_tid": {
    "fn": "viphal_os_get_tid",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 66,
    "endLine": 72,
    "sig": "vip_uint32_t viphal_os_get_tid(void)",
    "params": [],
    "callers": [
      "nbglk_capture_init (nbg_lk_capture.c:1571)",
      "nbglk_dump_nbg (nbg_lk_debug.c:202)",
      "nbglk_exe_generate_nbgfile (nbg_lk_executable.c:242)",
      "nbglk_lock_recursive_mutex (nbg_lk_util.c:18)",
      "nbglk_npd_save_file (nbg_lk_npd.c:289)",
      "nbglk_unlock_recursive_mutex (nbg_lk_util.c:33)",
      "nbglkllm_capture_init (nbg_llm_task.c:75)",
      "network_segment_wait (nbg_lk_network.c:105)",
      "network_valid_nbg_check (nbg_lk_network.c:652)"
    ],
    "callees": [],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: nbglk_capture_init (nbg_lk_capture.c:1571), nbglk_dump_nbg (nbg_lk_debug.c:202), nbglk_exe_generate_nbgfile (nbg_lk_executable.c:242)",
      "triggerSteps": [
        {
          "lbl": "Caller: nbglk_capture_init (nbg_lk_capture.c:1571)",
          "depth": 0,
          "loc": "nbglk_capture_init (nbg_lk_capture.c:1571)",
          "desc": "Code-Graph 实证上层调用: nbglk_capture_init (nbg_lk_capture.c:1571)"
        },
        {
          "lbl": "Caller: nbglk_dump_nbg (nbg_lk_debug.c:202)",
          "depth": 1,
          "loc": "nbglk_dump_nbg (nbg_lk_debug.c:202)",
          "desc": "Code-Graph 实证上层调用: nbglk_dump_nbg (nbg_lk_debug.c:202)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_get_tid()"
    },
    "lines": [
      [
        66,
        "vip_uint32_t viphal_os_get_tid(void)"
      ],
      [
        67,
        "{"
      ],
      [
        68,
        "    vip_uint32_t tid = 0;"
      ],
      [
        69,
        ""
      ],
      [
        70,
        "    tid = (vip_uint32_t)pthread_self();"
      ],
      [
        71,
        "    return tid;"
      ],
      [
        72,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_init": {
    "fn": "viphal_os_init",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 78,
    "endLine": 115,
    "sig": "vip_status_e viphal_os_init(void** os)",
    "params": [
      {
        "name": "file",
        "type": "struct/ctx",
        "val": "L91: O_RDWR 打开 /dev/vipcore",
        "note": "获取 device_fd=3，存入 viphal_os_t 私有结构。",
        "structId": "file"
      }
    ],
    "callers": [
      "viphal_init (vip_hal.c:385)"
    ],
    "callees": [
      "viphal_allocate_memory",
      "viphal_os_zero_memory",
      "viphal_free_memory",
      "viphal_os_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: viphal_init (vip_hal.c:385)",
      "triggerSteps": [
        {
          "lbl": "Caller: viphal_init (vip_hal.c:385)",
          "depth": 0,
          "loc": "viphal_init (vip_hal.c:385)",
          "desc": "Code-Graph 实证上层调用: viphal_init (vip_hal.c:385)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_init()"
    },
    "lines": [
      [
        78,
        "vip_status_e viphal_os_init(void** os)"
      ],
      [
        79,
        "{"
      ],
      [
        80,
        "    const char* device_name = \"/dev/vipcore\";"
      ],
      [
        81,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        82,
        "    viphal_os_t* private = VIP_NULL;"
      ],
      [
        83,
        ""
      ],
      [
        84,
        "    viphal_allocate_memory(sizeof(viphal_os_t), (void**)&private);"
      ],
      [
        85,
        "    if (VIP_NULL == private) {"
      ],
      [
        86,
        "        vip_error(\"allocate meory for os private\\n\");"
      ],
      [
        87,
        "        return VIP_ERROR_OUT_OF_MEMORY;"
      ],
      [
        88,
        "    }"
      ],
      [
        89,
        "    viphal_os_zero_memory(private, sizeof(viphal_os_t));"
      ],
      [
        90,
        ""
      ],
      [
        91,
        "    private->device_fd = open(device_name, O_RDWR);"
      ],
      [
        92,
        "    if (private->device_fd == -1) {"
      ],
      [
        93,
        "        vip_error(\"open device %s\\n\", device_name);"
      ],
      [
        94,
        "        vipGoOnError(VIP_ERROR_IO);"
      ],
      [
        95,
        "    } else {"
      ],
      [
        96,
        "        vip_debug(\"open device %s successfully\\n\", device_name);"
      ],
      [
        97,
        "    }"
      ],
      [
        98,
        ""
      ],
      [
        99,
        "    *os = private;"
      ],
      [
        100,
        ""
      ],
      [
        101,
        "    return status;"
      ],
      [
        102,
        ""
      ],
      [
        103,
        "onError:"
      ],
      [
        104,
        "    if (private->device_fd != -1) {"
      ],
      [
        105,
        "        close(private->device_fd);"
      ],
      [
        106,
        "        private->device_fd = -1;"
      ],
      [
        107,
        "    }"
      ],
      [
        108,
        ""
      ],
      [
        109,
        "    if (private != VIP_NULL) {"
      ],
      [
        110,
        "        viphal_free_memory(private);"
      ],
      [
        111,
        "        private = VIP_NULL;"
      ],
      [
        112,
        "    }"
      ],
      [
        113,
        ""
      ],
      [
        114,
        "    return status;"
      ],
      [
        115,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_uninit": {
    "fn": "viphal_os_uninit",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 121,
    "endLine": 141,
    "sig": "vip_status_e viphal_os_uninit(void** os)",
    "params": [
      {
        "name": "file",
        "type": "struct/ctx",
        "val": "close(device_fd) 并释放 viphal_os_t",
        "note": "退出时关闭 /dev/vipcore fd 并释放用户态 HAL 上下文对象。",
        "structId": "file"
      }
    ],
    "callers": [
      "viphal_destroy (vip_hal.c:485)"
    ],
    "callees": [
      "viphal_free_memory",
      "viphal_os_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: viphal_destroy (vip_hal.c:485)",
      "triggerSteps": [
        {
          "lbl": "Caller: viphal_destroy (vip_hal.c:485)",
          "depth": 0,
          "loc": "viphal_destroy (vip_hal.c:485)",
          "desc": "Code-Graph 实证上层调用: viphal_destroy (vip_hal.c:485)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_uninit()"
    },
    "lines": [
      [
        121,
        "vip_status_e viphal_os_uninit(void** os)"
      ],
      [
        122,
        "{"
      ],
      [
        123,
        "    viphal_os_t* private = (viphal_os_t*)(*os);"
      ],
      [
        124,
        ""
      ],
      [
        125,
        "    if (VIP_NULL == private) {"
      ],
      [
        126,
        "        vip_error(\"failed os is NULL in uninit\\n\");"
      ],
      [
        127,
        "        return VIP_ERROR_OUT_OF_MEMORY;"
      ],
      [
        128,
        "    }"
      ],
      [
        129,
        ""
      ],
      [
        130,
        "    if (private->device_fd != -1) {"
      ],
      [
        131,
        "        close(private->device_fd);"
      ],
      [
        132,
        "        private->device_fd = -1;"
      ],
      [
        133,
        "    }"
      ],
      [
        134,
        ""
      ],
      [
        135,
        "    if (private != VIP_NULL) {"
      ],
      [
        136,
        "        viphal_free_memory(private);"
      ],
      [
        137,
        "        private = VIP_NULL;"
      ],
      [
        138,
        "    }"
      ],
      [
        139,
        ""
      ],
      [
        140,
        "    return VIP_SUCCESS;"
      ],
      [
        141,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_allocate_memory": {
    "fn": "viphal_os_allocate_memory",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 148,
    "endLine": 164,
    "sig": "vip_status_e viphal_os_allocate_memory(IN vip_size_t size, OUT void** memory)",
    "params": [],
    "callers": [
      "heap_alloc_memory (vip_hal.c:319)",
      "profile_add_node (vip_hal.c:115)",
      "viphal_allocate_memory (vip_hal.c:904)",
      "viphal_init (vip_hal.c:432)"
    ],
    "callees": [],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: heap_alloc_memory (vip_hal.c:319), profile_add_node (vip_hal.c:115), viphal_allocate_memory (vip_hal.c:904)",
      "triggerSteps": [
        {
          "lbl": "Caller: heap_alloc_memory (vip_hal.c:319)",
          "depth": 0,
          "loc": "heap_alloc_memory (vip_hal.c:319)",
          "desc": "Code-Graph 实证上层调用: heap_alloc_memory (vip_hal.c:319)"
        },
        {
          "lbl": "Caller: profile_add_node (vip_hal.c:115)",
          "depth": 1,
          "loc": "profile_add_node (vip_hal.c:115)",
          "desc": "Code-Graph 实证上层调用: profile_add_node (vip_hal.c:115)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_allocate_memory()"
    },
    "lines": [
      [
        148,
        "vip_status_e viphal_os_allocate_memory(IN vip_size_t size, OUT void** memory)"
      ],
      [
        149,
        "{"
      ],
      [
        150,
        "    void* allo_memory = VIP_NULL;"
      ],
      [
        151,
        ""
      ],
      [
        152,
        "    if (size == 0 || !memory) {"
      ],
      [
        153,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        154,
        "    }"
      ],
      [
        155,
        ""
      ],
      [
        156,
        "    allo_memory = malloc(size);"
      ],
      [
        157,
        "    if (!allo_memory) {"
      ],
      [
        158,
        "        return VIP_ERROR_OUT_OF_MEMORY;"
      ],
      [
        159,
        "    }"
      ],
      [
        160,
        ""
      ],
      [
        161,
        "    *memory = allo_memory;"
      ],
      [
        162,
        ""
      ],
      [
        163,
        "    return VIP_SUCCESS;"
      ],
      [
        164,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_free_memory": {
    "fn": "viphal_os_free_memory",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 170,
    "endLine": 179,
    "sig": "vip_status_e viphal_os_free_memory(IN void* memory)",
    "params": [],
    "callers": [
      "profile_remove_node (vip_hal.c:147)",
      "viphal_destroy (vip_hal.c:503)",
      "viphal_free_memory (vip_hal.c:944)"
    ],
    "callees": [],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: profile_remove_node (vip_hal.c:147), viphal_destroy (vip_hal.c:503), viphal_free_memory (vip_hal.c:944)",
      "triggerSteps": [
        {
          "lbl": "Caller: profile_remove_node (vip_hal.c:147)",
          "depth": 0,
          "loc": "profile_remove_node (vip_hal.c:147)",
          "desc": "Code-Graph 实证上层调用: profile_remove_node (vip_hal.c:147)"
        },
        {
          "lbl": "Caller: viphal_destroy (vip_hal.c:503)",
          "depth": 1,
          "loc": "viphal_destroy (vip_hal.c:503)",
          "desc": "Code-Graph 实证上层调用: viphal_destroy (vip_hal.c:503)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_free_memory()"
    },
    "lines": [
      [
        170,
        "vip_status_e viphal_os_free_memory(IN void* memory)"
      ],
      [
        171,
        "{"
      ],
      [
        172,
        "    if (!memory) {"
      ],
      [
        173,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        174,
        "    }"
      ],
      [
        175,
        ""
      ],
      [
        176,
        "    free(memory);"
      ],
      [
        177,
        ""
      ],
      [
        178,
        "    return VIP_SUCCESS;"
      ],
      [
        179,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_copy_memory": {
    "fn": "viphal_os_copy_memory",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 185,
    "endLine": 194,
    "sig": "vip_status_e viphal_os_copy_memory(IN void* dst, IN const void* src, IN vip_size_t size)",
    "params": [],
    "callers": [
      "viphal_copy_memory (vip_hal.c:972)"
    ],
    "callees": [],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: viphal_copy_memory (vip_hal.c:972)",
      "triggerSteps": [
        {
          "lbl": "Caller: viphal_copy_memory (vip_hal.c:972)",
          "depth": 0,
          "loc": "viphal_copy_memory (vip_hal.c:972)",
          "desc": "Code-Graph 实证上层调用: viphal_copy_memory (vip_hal.c:972)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_copy_memory()"
    },
    "lines": [
      [
        185,
        "vip_status_e viphal_os_copy_memory(IN void* dst, IN const void* src, IN vip_size_t size)"
      ],
      [
        186,
        "{"
      ],
      [
        187,
        "    if (!dst || !src || size == 0) {"
      ],
      [
        188,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        189,
        "    }"
      ],
      [
        190,
        ""
      ],
      [
        191,
        "    memcpy(dst, src, size);"
      ],
      [
        192,
        ""
      ],
      [
        193,
        "    return VIP_SUCCESS;"
      ],
      [
        194,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_zero_memory": {
    "fn": "viphal_os_zero_memory",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 200,
    "endLine": 221,
    "sig": "vip_status_e viphal_os_zero_memory(IN void* memory, IN vip_size_t size)",
    "params": [],
    "callers": [
      "nbglk_coeff_property_init (nbg_lk_coeff.c:791)",
      "nbglk_hashmap_expand (nbg_lk_util.c:173)",
      "nbglk_hashmap_init (nbg_lk_util.c:109)",
      "nbglk_init (nbg_lk_context.c:167)",
      "nbglk_network_get_profile (nbg_lk_network_util.c:383)",
      "nbglk_query_group (nbg_lk_group.c:211)",
      "vip_destroy_buffer (nbg_lk_buffer.c:964)",
      "vip_llm_query_task (nbg_llm_task.c:773)",
      "viphal_init (vip_hal.c:379)",
      "viphal_lock_videomemory (vip_hal.c:621)",
      "viphal_os_init (vip_hal_os.c:89)",
      "viphal_zero_memory (vip_hal.c:991)"
    ],
    "callees": [
      "viphal_os_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: nbglk_coeff_property_init (nbg_lk_coeff.c:791), nbglk_hashmap_expand (nbg_lk_util.c:173), nbglk_hashmap_init (nbg_lk_util.c:109)",
      "triggerSteps": [
        {
          "lbl": "Caller: nbglk_coeff_property_init (nbg_lk_coeff.c:791)",
          "depth": 0,
          "loc": "nbglk_coeff_property_init (nbg_lk_coeff.c:791)",
          "desc": "Code-Graph 实证上层调用: nbglk_coeff_property_init (nbg_lk_coeff.c:791)"
        },
        {
          "lbl": "Caller: nbglk_hashmap_expand (nbg_lk_util.c:173)",
          "depth": 1,
          "loc": "nbglk_hashmap_expand (nbg_lk_util.c:173)",
          "desc": "Code-Graph 实证上层调用: nbglk_hashmap_expand (nbg_lk_util.c:173)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_zero_memory()"
    },
    "lines": [
      [
        200,
        "vip_status_e viphal_os_zero_memory(IN void* memory, IN vip_size_t size)"
      ],
      [
        201,
        "{"
      ],
      [
        202,
        "    vip_uint8_t* data = (vip_uint8_t*)memory;"
      ],
      [
        203,
        ""
      ],
      [
        204,
        "    if (!memory) {"
      ],
      [
        205,
        "        vip_error(\"zero memory, memory is NULL\\n\");"
      ],
      [
        206,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        207,
        "    }"
      ],
      [
        208,
        ""
      ],
      [
        209,
        "#if 0"
      ],
      [
        210,
        "    {"
      ],
      [
        211,
        "    vip_size_t i = 0;"
      ],
      [
        212,
        "    for (i = 0; i < size; i++) {"
      ],
      [
        213,
        "        data[i] = 0;"
      ],
      [
        214,
        "    }"
      ],
      [
        215,
        "    }"
      ],
      [
        216,
        "#else"
      ],
      [
        217,
        "    memset(data, 0, size);"
      ],
      [
        218,
        "#endif"
      ],
      [
        219,
        ""
      ],
      [
        220,
        "    return VIP_SUCCESS;"
      ],
      [
        221,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_call_drv": {
    "fn": "viphal_os_call_drv",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 229,
    "endLine": 298,
    "sig": "vip_status_e viphal_os_call_drv(IN void* os, IN OUT vipdrv_intrface_e command, IN OUT void* data)",
    "params": [
      {
        "name": "ioctl_data",
        "type": "struct/ctx",
        "val": "打包 ioctl_data {cmd,err,bytes,buf} 陷入 drv_ioctl",
        "note": "按 cmd_bytes[command] 组装 struct ioctl_data 发起 ioctl(device_fd, VIPDRV_IOCTL=30000, &data)。",
        "structId": "ioctl_data"
      }
    ],
    "callers": [
      "viphal_allocate_videomemory (vip_hal.c:560)",
      "viphal_destroy (vip_hal.c:480)",
      "viphal_flush_cache (vip_hal.c:1232)",
      "viphal_free_videomemory (vip_hal.c:595)",
      "viphal_init (vip_hal.c:394)",
      "viphal_lock_videomemory (vip_hal.c:626)",
      "viphal_map_userlogical (vip_hal.c:662)",
      "viphal_power_management (vip_hal.c:1264)",
      "viphal_query_database (vip_hal.c:1098)",
      "viphal_query_device_info (vip_hal.c:1190)",
      "viphal_query_driver_status (vip_hal.c:1166)",
      "viphal_query_mmu_info (vip_hal.c:1079)",
      "viphal_query_profiling (vip_hal.c:1137)",
      "viphal_query_register_dump (vip_hal.c:1328)",
      "viphal_read_reg (vip_hal.c:1016)",
      "viphal_task_cancel (vip_hal.c:1613)",
      "viphal_task_create (vip_hal.c:1352)",
      "viphal_task_destroy (vip_hal.c:1371)",
      "viphal_task_query (vip_hal.c:1538)",
      "viphal_task_set_attribute (vip_hal.c:1501)",
      "viphal_task_set_command (vip_hal.c:1399)",
      "viphal_task_set_dup_info (vip_hal.c:1444)",
      "viphal_task_set_featurebit (vip_hal.c:1523)",
      "viphal_task_set_flexadma (vip_hal.c:1481)",
      "viphal_task_set_patch_info (vip_hal.c:1425)",
      "viphal_task_set_value (vip_hal.c:1463)",
      "viphal_task_submit (vip_hal.c:1567)",
      "viphal_task_wait (vip_hal.c:1588)",
      "viphal_unmap_userlogical (vip_hal.c:684)",
      "viphal_wrap_userfd (vip_hal.c:828)",
      "viphal_wrap_usermemory (vip_hal.c:782)",
      "viphal_wrap_userphysical (vip_hal.c:731)",
      "viphal_wrap_videomemory (vip_hal.c:859)",
      "viphal_write_reg (vip_hal.c:1046)"
    ],
    "callees": [
      "viphal_os_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: viphal_allocate_videomemory (vip_hal.c:560), viphal_destroy (vip_hal.c:480), viphal_flush_cache (vip_hal.c:1232)",
      "triggerSteps": [
        {
          "lbl": "Caller: viphal_allocate_videomemory (vip_hal.c:560)",
          "depth": 0,
          "loc": "viphal_allocate_videomemory (vip_hal.c:560)",
          "desc": "Code-Graph 实证上层调用: viphal_allocate_videomemory (vip_hal.c:560)"
        },
        {
          "lbl": "Caller: viphal_destroy (vip_hal.c:480)",
          "depth": 1,
          "loc": "viphal_destroy (vip_hal.c:480)",
          "desc": "Code-Graph 实证上层调用: viphal_destroy (vip_hal.c:480)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_call_drv()"
    },
    "lines": [
      [
        229,
        "vip_status_e viphal_os_call_drv(IN void* os, IN OUT vipdrv_intrface_e command, IN OUT void* data)"
      ],
      [
        230,
        "{"
      ],
      [
        231,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        232,
        "    viphal_os_t* private = (viphal_os_t*)os;"
      ],
      [
        233,
        "    struct ioctl_data ioctl_data;"
      ],
      [
        234,
        ""
      ],
      [
        235,
        "    vip_uint32_t cmd_bytes[VIPDRV_INTRFACE_MAX] = {"
      ],
      [
        236,
        "                sizeof(vipdrv_initialize_t),         /*    VIPDRV_INTRFACE_INIT = 0,               */"
      ],
      [
        237,
        "                0,                                   /*    VIPDRV_INTRFACE_DESTROY,                */"
      ],
      [
        238,
        "                sizeof(vipdrv_reg_t),                /*    VIPDRV_INTRFACE_READ_REG,               */"
      ],
      [
        239,
        "                sizeof(vipdrv_reg_t),                /*    VIPDRV_INTRFACE_WRITE_REG,              */"
      ],
      [
        240,
        "                sizeof(vipdrv_wait_task_param_t),    /*    VIPDRV_INTRFACE_WAIT_TASK,              */"
      ],
      [
        241,
        "                sizeof(vipdrv_submit_task_param_t),  /*    VIPDRV_INTRFACE_SUBMIT_TASK,            */"
      ],
      [
        242,
        "                sizeof(vipdrv_allocation_t),         /*    VIPDRV_INTRFACE_ALLOCATION,             */"
      ],
      [
        243,
        "                sizeof(vipdrv_deallocation_t),       /*    VIPDRV_INTRFACE_DEALLOCATION,           */"
      ],
      [
        244,
        "                0,                                   /*    NOT USED,                               */"
      ],
      [
        245,
        "                sizeof(vipdrv_query_address_info_t), /*    VIPDRV_INTRFACE_QUERY_ADDRESS_INFO      */"
      ],
      [
        246,
        "                sizeof(vipdrv_query_database_t),     /*    VIPDRV_INTRFACE_QUERY_DATABASE          */"
      ],
      [
        247,
        "                sizeof(vipdrv_operate_cache_t),      /*    VIPDRV_INTRFACE_OPERATE_CACHE           */"
      ],
      [
        248,
        "                sizeof(vipdrv_wrap_user_memory_t),   /*    VIPDRV_INTRFACE_WRAP_USER_MEMORY        */"
      ],
      [
        249,
        "                0,                                   /*    NOT USED,                               */"
      ],
      [
        250,
        "                0,                                   /*    NOT USED,                               */"
      ],
      [
        251,
        "                sizeof(vipdrv_power_management_t),   /*    VIPDRV_INTRFACE_POWER_MANAGEMENT        */"
      ],
      [
        252,
        "                sizeof(vipdrv_wrap_user_physical_t), /*    VIPDRV_INTRFACE_WRAP_USER_PHYSICAL      */"
      ],
      [
        253,
        "                0,                                   /*    NOT USED,                               */"
      ],
      [
        254,
        "                sizeof(vipdrv_wrap_user_fd_t),"
      ],
      [
        255,
        "                0, /*    NOT USED,                               */"
      ],
      [
        256,
        "                sizeof(vipdrv_query_profiling_t),"
      ],
      [
        257,
        "                sizeof(vipdrv_query_driver_status_t),"
      ],
      [
        258,
        "                sizeof(vipdrv_query_mmu_info_t),"
      ],
      [
        259,
        "                sizeof(vipdrv_map_user_logical_t),"
      ],
      [
        260,
        "                sizeof(vipdrv_unmap_user_logical_t),"
      ],
      [
        261,
        "                sizeof(vipdrv_cancel_task_param_t),   /*    VIPDRV_INTRFACE_CANCEL_TASK             */"
      ],
      [
        262,
        "                sizeof(vipdrv_query_register_dump_t), /*    VIPDRV_INTRFACE_QUERY_REGISTER_DUMP     */"
      ],
      [
        263,
        "                sizeof(vipdrv_create_task_param_t),   /*    VIPDRV_INTRFACE_CREATE_TASK             */"
      ],
      [
        264,
        "                sizeof(vipdrv_set_task_property_t),   /*    VIPDRV_INTRFACE_SET_TASK_PROPERTY       */"
      ],
      [
        265,
        "                sizeof(vipdrv_destroy_task_param_t),  /*    VIPDRV_INTRFACE_DESTROY_TASK            */"
      ],
      [
        266,
        "                sizeof(vipdrv_wrap_videomemory_t),    /*    VIPDRV_INTRFACE_WRAP_VIDEO_MEMORY       */"
      ],
      [
        267,
        "                sizeof(vipdrv_query_task_param_t),    /*    VIPDRV_INTRFACE_QUERY_TASK              */"
      ],
      [
        268,
        "                sizeof(vipdrv_query_device_info_t),   /*    VIPDRV_INTRFACE_QUERY_DEVICE_INFO       */"
      ],
      [
        269,
        "                sizeof(vipdrv_lock_video_mem_t),      /*    VIPDRV_INTRFACE_LOCK_VIDEO_MEMORY,      */"
      ],
      [
        270,
        "    };"
      ],
      [
        271,
        ""
      ],
      [
        272,
        "    if (VIP_NULL == private) {"
      ],
      [
        273,
        "        vip_error(\"failed os is NULL, command: %s\\n\", ioctl_cmd_string[command]);"
      ],
      [
        274,
        "        return VIP_ERROR_OUT_OF_MEMORY;"
      ],
      [
        275,
        "    }"
      ],
      [
        276,
        ""
      ],
      [
        277,
        "    if (command >= VIPDRV_INTRFACE_MAX) {"
      ],
      [
        278,
        "        vip_error(\"command is %d, the maximun comand is %d\\n\", command, VIPDRV_INTRFACE_MAX);"
      ],
      [
        279,
        "        return VIP_ERROR_OUT_OF_MEMORY;"
      ],
      [
        280,
        "    }"
      ],
      [
        281,
        ""
      ],
      [
        282,
        "    ioctl_data.command = command;"
      ],
      [
        283,
        "    ioctl_data.buffer = VIPPTR_TO_UINT64(data);"
      ],
      [
        284,
        "    ioctl_data.bytes = cmd_bytes[command];"
      ],
      [
        285,
        ""
      ],
      [
        286,
        "    if (ioctl(private->device_fd, VIPDRV_IOCTL, &ioctl_data) < 0) {"
      ],
      [
        287,
        "        if (ioctl_data.error != VIP_SUCCESS) {"
      ],
      [
        288,
        "            status = ioctl_data.error;"
      ],
      [
        289,
        "        }"
      ],
      [
        290,
        "        if ((status != VIP_SUCCESS) && (status != VIP_ERROR_CANCELED) && (status != VIP_ERROR_NOT_FINISH)) {"
      ],
      [
        291,
        "            vip_error(\"ioctl vipcore, command[%d]:%s, ioctldata_size=%u, status=%d\\n\", command,"
      ],
      [
        292,
        "                      ioctl_cmd_string[command], ioctl_data.bytes, status);"
      ],
      [
        293,
        "        }"
      ],
      [
        294,
        "    /* ... (70 lines total; see L229-298) ... */"
      ],
      [
        298,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_print": {
    "fn": "viphal_os_print",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 304,
    "endLine": 376,
    "sig": "vip_status_e viphal_os_print(vip_log_level level, IN const vip_char_t* message, ...)",
    "params": [],
    "callers": [
      "del_node (vip_hal_heap.c:52)",
      "generate_trsp2_instr_info (vip_hal_hardware.c:122)",
      "heap_alloc_memory (vip_hal.c:313)",
      "mmu_alloc_page_info (vip_drv_mmu_stub.c:151)",
      "mmu_free_page_info (vip_drv_mmu_stub.c:316)",
      "mmu_map_axi_sram (vip_drv_mmu_stub.c:388)",
      "mmu_map_vip_sram (vip_drv_mmu_stub.c:430)",
      "nbg_create_network_from_file (nbg_lk_network.c:1640)",
      "nbg_create_network_from_memory (nbg_lk_network.c:1679)",
      "nbg_create_network_from_network (nbg_lk_network.c:1844)",
      "nbglk_append_cmds (nbg_lk_relocate.c:1958)",
      "nbglk_capture_buffer (nbg_lk_capture.c:105)",
      "nbglk_capture_dump_states (nbg_lk_capture.c:581)",
      "nbglk_capture_hang_dump (nbg_lk_capture.c:385)",
      "nbglk_capture_header_info (nbg_lk_capture.c:854)",
      "nbglk_capture_init (nbg_lk_capture.c:1576)",
      "nbglk_capture_init_command (nbg_lk_capture.c:1438)",
      "nbglk_capture_network (nbg_lk_capture.c:2147)",
      "nbglk_capture_network_input (nbg_lk_capture.c:1943)",
      "nbglk_capture_network_output (nbg_lk_capture.c:1864)",
      "nbglk_capture_record_list (nbg_lk_capture.c:551)",
      "nbglk_capture_register_info (nbg_lk_capture.c:1356)",
      "nbglk_capture_uninit (nbg_lk_capture.c:1623)",
      "nbglk_check_buffer_size (nbg_lk_buffer.c:545)",
      "nbglk_coeff_get_property (nbg_lk_coeff.c:494)",
      "nbglk_coeff_share_in_network (nbg_lk_coeff.c:166)",
      "nbglk_coeff_shared_get_friend_operation (nbg_lk_coeff.c:97)",
      "nbglk_coeff_shared_get_parent_network (nbg_lk_coeff.c:40)",
      "nbglk_coeff_shared_update_coeff_pd (nbg_lk_coeff.c:314)",
      "nbglk_coeff_update_postmulshift (nbg_lk_coeff.c:1581)",
      "nbglk_commit_network (nbg_lk_network.c:2856)",
      "nbglk_context_init (nbg_lk_context.c:41)",
      "nbglk_create_network (nbg_lk_network.c:1506)",
      "nbglk_destroy (nbg_lk_context.c:267)",
      "nbglk_destroy_network (nbg_lk_network.c:1857)",
      "nbglk_finish_network (nbg_lk_network.c:2020)",
      "nbglk_generate_command (nbg_lk_relocate.c:2502)",
      "nbglk_generate_command_seg (nbg_lk_relocate.c:2163)",
      "nbglk_init (nbg_lk_context.c:148)",
      "nbglk_insert_link (nbg_lk_relocate.c:1866)",
      "nbglk_map_flash_videomemory (nbg_lk_network.c:3441)",
      "nbglk_network_buffer_check (nbg_lk_network_util.c:1053)",
      "nbglk_network_check_io_params (nbg_lk_network_util.c:559)",
      "nbglk_network_create_debug (nbg_lk_network_util.c:681)",
      "nbglk_network_disable_sbp (nbg_lk_network_util.c:1126)",
      "nbglk_network_dump (nbg_lk_network_util.c:1002)",
      "nbglk_network_get_io_param (nbg_lk_network_util.c:597)",
      "nbglk_network_prepare_hook (nbg_lk_network_util.c:1277)",
      "nbglk_network_query_debug (nbg_lk_network_util.c:772)",
      "nbglk_network_schedule (nbg_lk_network_util.c:1091)",
      "nbglk_network_set_debug (nbg_lk_network_util.c:857)",
      "nbglk_nld_enable (nbg_lk_nld.c:933)",
      "nbglk_nld_get_output (nbg_lk_nld.c:939)",
      "nbglk_patch_init_command (nbg_lk_relocate.c:1082)",
      "nbglk_patch_network_io (nbg_lk_relocate.c:2776)",
      "nbglk_prepare_network (nbg_lk_network.c:2517)",
      "nbglk_prepare_network_from_friend (nbg_lk_network.c:2758)",
      "nbglk_query_input (nbg_lk_network.c:3291)",
      "nbglk_query_network (nbg_lk_network.c:2375)",
      "nbglk_query_output (nbg_lk_network.c:3322)",
      "nbglk_repatch_command (nbg_lk_relocate.c:3092)",
      "nbglk_run_network (nbg_lk_network.c:3086)",
      "nbglk_section_checksum (nbg_lk_debug.c:498)",
      "nbglk_set_input (nbg_lk_network.c:3201)",
      "nbglk_set_network (nbg_lk_network.c:2121)",
      "nbglk_set_output (nbg_lk_network.c:3243)",
      "nbglk_trigger_network (nbg_lk_network.c:3004)",
      "nbglkllm_capture_init (nbg_llm_task.c:86)",
      "nbglkllm_capture_task (nbg_llm_task.c:120)",
      "nbglkllm_capture_uninit (nbg_llm_task.c:58)",
      "nbgllm_query_fc_first_coef (nbg_llm.c:146)",
      "nbgllm_query_fc_first_coef_cmd_info (nbg_llm.c:198)",
      "nbgllm_query_network (nbg_llm.c:222)",
      "nbgllm_run_task (nbg_llm_task.c:358)",
      "nbgllm_set_input (nbg_llm.c:25)",
      "nbgllm_set_output (nbg_llm.c:69)",
      "nbgllm_task_item_get_command (nbg_llm_task.c:255)",
      "nbgllm_wait_task (nbg_llm_task.c:458)",
      "network_alloc_memory (nbg_lk_network.c:1021)",
      "network_alloc_video_memory (nbg_lk_network.c:1244)",
      "network_cmdbuf_size (nbg_lk_network.c:197)",
      "network_create_segment (nbg_lk_network.c:535)",
      "network_prepare_init_command (nbg_lk_network.c:456)",
      "network_prepare_patch_info (nbg_lk_network.c:984)",
      "network_segment_wait (nbg_lk_network.c:71)",
      "network_set_task_attribute (nbg_lk_network.c:41)",
      "network_valid_nbg_check (nbg_lk_network.c:552)",
      "new_node (vip_hal_heap.c:29)",
      "patch_edma (nbg_lk_relocate.c:1466)",
      "patch_end (nbg_lk_relocate.c:1054)",
      "patch_ffd (nbg_lk_relocate.c:1658)",
      "patch_generic_dma (nbg_lk_relocate.c:1273)",
      "patch_nn (nbg_lk_relocate.c:450)",
      "patch_sh (nbg_lk_relocate.c:907)",
      "patch_source_misc_data (nbg_lk_relocate.c:417)",
      "patch_source_sram (nbg_lk_relocate.c:302)",
      "patch_tp (nbg_lk_relocate.c:765)",
      "split_node (vip_hal_heap.c:97)",
      "vip_map_buffer (nbg_lk_buffer.c:983)",
      "vipdrv_mmu_init (vip_drv_mmu_stub.c:714)",
      "vipdrv_mmu_map_memory (vip_drv_mmu_stub.c:575)",
      "vipdrv_mmu_unmap (vip_drv_mmu_stub.c:686)",
      "viphal_allocate_memory (vip_hal.c:893)",
      "viphal_allocate_videomemory (vip_hal.c:530)",
      "viphal_copy_memory (vip_hal.c:967)",
      "viphal_copy_memory (vip_hal_stub.c:63)",
      "viphal_destroy (vip_hal.c:482)",
      "viphal_dump_data (vip_hal.c:1284)",
      "viphal_dump_data (vip_hal_context_stub.c:379)",
      "viphal_free_memory (vip_hal.c:951)",
      "viphal_free_videomemory (vip_hal.c:596)",
      "viphal_hardware_fence (vip_hal_hardware.c:2430)",
      "viphal_hardware_trsp2_instr (vip_hal_hardware.c:1029)",
      "viphal_hardware_trsp2_loadstate (vip_hal_hardware.c:1071)",
      "viphal_heap_alloc (vip_hal_heap.c:169)",
      "viphal_heap_construct (vip_hal_heap.c:291)",
      "viphal_heap_free (vip_hal_heap.c:243)",
      "viphal_heap_get_memsize (vip_hal_heap.c:206)",
      "viphal_init (vip_hal.c:368)",
      "viphal_lock_videomemory (vip_hal.c:617)",
      "viphal_map_userlogical (vip_hal.c:663)",
      "viphal_os_call_drv (vip_hal_os.c:273)",
      "viphal_os_create_mutex (vip_hal_os.c:506)",
      "viphal_os_destroy_mutex (vip_hal_os.c:574)",
      "viphal_os_get_file_size (vip_hal_stub.c:255)",
      "viphal_os_init (vip_hal_os.c:86)",
      "viphal_os_lock_mutex (vip_hal_os.c:531)",
      "viphal_os_print_string (vip_hal_os.c:485)",
      "viphal_os_print_string (vip_hal_stub.c:232)",
      "viphal_os_read_file (vip_hal_os.c:422)",
      "viphal_os_read_file (vip_hal_stub.c:158)",
      "viphal_os_seek_file (vip_hal_os.c:460)",
      "viphal_os_seek_file (vip_hal_stub.c:206)",
      "viphal_os_uninit (vip_hal_os.c:126)",
      "viphal_os_unlock_mutex (vip_hal_os.c:554)",
      "viphal_os_write_file (vip_hal_os.c:438)",
      "viphal_os_write_file (vip_hal_stub.c:174)",
      "viphal_os_zero_memory (vip_hal_context_stub.c:145)",
      "viphal_os_zero_memory (vip_hal_os.c:205)",
      "viphal_power_management (vip_hal.c:1258)",
      "viphal_query_database (vip_hal.c:1099)",
      "viphal_query_device_info (vip_hal.c:1191)",
      "viphal_query_driver_status (vip_hal.c:1167)",
      "viphal_query_hw_feature (vip_hal.c:1633)",
      "viphal_query_hw_feature (vip_hal_context_stub.c:242)",
      "viphal_query_profiling (vip_hal.c:1138)",
      "viphal_read_reg (vip_hal.c:1017)",
      "viphal_task_create (vip_hal.c:1358)",
      "viphal_task_destroy (vip_hal.c:1372)",
      "viphal_task_query (vip_hal.c:1540)",
      "viphal_task_set_attribute (vip_hal.c:1502)",
      "viphal_task_set_command (vip_hal.c:1400)",
      "viphal_task_set_featurebit (vip_hal.c:1524)",
      "viphal_task_set_value (vip_hal.c:1464)",
      "viphal_task_submit (vip_hal.c:1568)",
      "viphal_task_wait (vip_hal.c:1590)",
      "viphal_unmap_userlogical (vip_hal.c:685)",
      "viphal_wrap_userfd (vip_hal.c:814)",
      "viphal_wrap_usermemory (vip_hal.c:772)",
      "viphal_wrap_userphysical (vip_hal.c:709)",
      "viphal_wrap_userphysical (vip_hal_context_stub.c:85)",
      "viphal_wrap_videomemory (vip_hal.c:873)",
      "viphal_write_reg (vip_hal.c:1047)",
      "viphal_zero_memory (vip_hal.c:988)",
      "viphal_zero_memory (vip_hal_stub.c:81)"
    ],
    "callees": [],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: del_node (vip_hal_heap.c:52), generate_trsp2_instr_info (vip_hal_hardware.c:122), heap_alloc_memory (vip_hal.c:313)",
      "triggerSteps": [
        {
          "lbl": "Caller: del_node (vip_hal_heap.c:52)",
          "depth": 0,
          "loc": "del_node (vip_hal_heap.c:52)",
          "desc": "Code-Graph 实证上层调用: del_node (vip_hal_heap.c:52)"
        },
        {
          "lbl": "Caller: generate_trsp2_instr_info (vip_hal_hardware.c:122)",
          "depth": 1,
          "loc": "generate_trsp2_instr_info (vip_hal_hardware.c:122)",
          "desc": "Code-Graph 实证上层调用: generate_trsp2_instr_info (vip_hal_hardware.c:122)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_print()"
    },
    "lines": [
      [
        304,
        "vip_status_e viphal_os_print(vip_log_level level, IN const vip_char_t* message, ...)"
      ],
      [
        305,
        "{"
      ],
      [
        306,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        307,
        ""
      ],
      [
        308,
        "#if (vpmdENABLE_DEBUG_LOG > 2)"
      ],
      [
        309,
        "    if ((level == VIP_LOG_DEBUG) || (level == VIP_LOG_INFO)) {"
      ],
      [
        310,
        "        static vip_uint32_t log_val = 1;"
      ],
      [
        311,
        "        static vip_uint8_t read_env = 0;"
      ],
      [
        312,
        "        if (0 == read_env) {"
      ],
      [
        313,
        "#if defined(__ANDROID__)"
      ],
      [
        314,
        "            char env[PROPERTY_VALUE_MAX];"
      ],
      [
        315,
        "            if (property_get(\"vendor.vip_log_level\", env, VIP_NULL) != 0) {"
      ],
      [
        316,
        "                log_val = atoi(env);"
      ],
      [
        317,
        "            }"
      ],
      [
        318,
        "#else"
      ],
      [
        319,
        "            char* env = VIP_NULL;"
      ],
      [
        320,
        "            env = getenv(\"VIP_LOG_LEVEL\");"
      ],
      [
        321,
        "            if (env) {"
      ],
      [
        322,
        "                log_val = atoi(env);"
      ],
      [
        323,
        "            }"
      ],
      [
        324,
        "#endif"
      ],
      [
        325,
        "            read_env = 1;"
      ],
      [
        326,
        "        }"
      ],
      [
        327,
        ""
      ],
      [
        328,
        "        if (0 == log_val) {"
      ],
      [
        329,
        "            return VIP_SUCCESS;"
      ],
      [
        330,
        "        }"
      ],
      [
        331,
        "    }"
      ],
      [
        332,
        "#endif"
      ],
      [
        333,
        ""
      ],
      [
        334,
        "    if ((g_hal_log_level == 0) || (g_hal_log_level < level)) {"
      ],
      [
        335,
        "        return VIP_SUCCESS;"
      ],
      [
        336,
        "    }"
      ],
      [
        337,
        ""
      ],
      [
        338,
        "#if defined(__ANDROID__)"
      ],
      [
        339,
        "#define MAX_MSG_LENGTH 1024"
      ],
      [
        340,
        "    vip_char_t arg_buffer[MAX_MSG_LENGTH] = {0};"
      ],
      [
        341,
        "    va_list arg;"
      ],
      [
        342,
        "    va_start(arg, message);"
      ],
      [
        343,
        "    vsnprintf(arg_buffer, MAX_MSG_LENGTH, message, arg);"
      ],
      [
        344,
        "    va_end(arg);"
      ],
      [
        345,
        "    __android_log_print(ANDROID_LOG_INFO, \"NPU\", \"%s\", arg_buffer);"
      ],
      [
        346,
        "#else"
      ],
      [
        347,
        "#ifdef VIP_USE_TA_LOG"
      ],
      [
        348,
        "    /* VIP_LOG_PRINT is also used for explicit dumps; preserve that channel. */"
      ],
      [
        349,
        "    if (level != VIP_LOG_PRINT) {"
      ],
      [
        350,
        "        ta_log_level severity;"
      ],
      [
        351,
        "        va_list args;"
      ],
      [
        352,
        "        switch (level) {"
      ],
      [
        353,
        "        case VIP_LOG_ERROR: severity = TA_LOG_ERROR; break;"
      ],
      [
        354,
        "        case VIP_LOG_WARN: severity = TA_LOG_WARN; break;"
      ],
      [
        355,
        "        case VIP_LOG_INFO: severity = TA_LOG_INFO; break;"
      ],
      [
        356,
        "        case VIP_LOG_DEBUG: severity = TA_LOG_DEBUG; break;"
      ],
      [
        357,
        "        default: return status;"
      ],
      [
        358,
        "        }"
      ],
      [
        359,
        "        va_start(args, message);"
      ],
      [
        360,
        "        (void)ta_log_module_vprintf(\"vip\", severity, NULL, 0, NULL, message, args);"
      ],
      [
        361,
        "        va_end(args);"
      ],
      [
        362,
        "        return status;"
      ],
      [
        363,
        "    }"
      ],
      [
        364,
        "#endif"
      ],
      [
        365,
        "    char strbuf[256] = {'\\0'};"
      ],
      [
        366,
        "    va_list arg;"
      ],
      [
        367,
        "    va_start(arg, message);"
      ],
      [
        368,
        "    vsnprintf(strbuf, 256, message, arg);"
      ],
      [
        369,
        "    /* ... (73 lines total; see L304-376) ... */"
      ],
      [
        376,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_snprint": {
    "fn": "viphal_os_snprint",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 383,
    "endLine": 394,
    "sig": "vip_status_e viphal_os_snprint(OUT vip_char_t* buffer, IN vip_uint32_t size, IN const vip_char_t* message, ...)",
    "params": [],
    "callers": [
      "capture_dump_buffer (nbg_lk_capture.c:465)",
      "nbg_create_network_from_network (nbg_lk_network.c:1803)",
      "nbglk_capture_buffer (nbg_lk_capture.c:109)",
      "nbglk_capture_header_info (nbg_lk_capture.c:860)",
      "nbglk_capture_init (nbg_lk_capture.c:1582)",
      "nbglk_capture_init_command (nbg_lk_capture.c:1522)",
      "nbglk_capture_memory_layout (nbg_lk_capture.c:186)",
      "nbglk_capture_register_info (nbg_lk_capture.c:1353)",
      "nbglk_capture_section_check (nbg_lk_capture.c:280)",
      "nbglk_check_buffer_size (nbg_lk_buffer.c:575)",
      "nbglk_context_init (nbg_lk_context.c:91)",
      "nbglk_create_network (nbg_lk_network.c:1615)",
      "nbglk_dump_nbg (nbg_lk_debug.c:201)",
      "nbglk_dump_network_inputs (nbg_lk_debug.c:180)",
      "nbglk_dump_network_outputs (nbg_lk_debug.c:154)",
      "nbglk_exe_generate_nbgfile (nbg_lk_executable.c:252)",
      "nbglk_network_check_io_params (nbg_lk_network_util.c:571)",
      "nbglk_network_dump_init (nbg_lk_debug.c:29)",
      "nbglk_npd_save_file (nbg_lk_npd.c:296)",
      "nbglk_save_raw_file (nbg_lk_debug.c:125)",
      "nbglkllm_capture_init (nbg_llm_task.c:80)",
      "network_segment_wait (nbg_lk_network.c:104)",
      "vip_create_group (nbg_lk_group.c:481)",
      "vip_llm_create_task (nbg_llm_task.c:694)",
      "viphal_hardware_multivip_sync (vip_hal_hardware.c:1640)",
      "viphal_task_create (vip_hal.c:1350)"
    ],
    "callees": [],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: capture_dump_buffer (nbg_lk_capture.c:465), nbg_create_network_from_network (nbg_lk_network.c:1803), nbglk_capture_buffer (nbg_lk_capture.c:109)",
      "triggerSteps": [
        {
          "lbl": "Caller: capture_dump_buffer (nbg_lk_capture.c:465)",
          "depth": 0,
          "loc": "capture_dump_buffer (nbg_lk_capture.c:465)",
          "desc": "Code-Graph 实证上层调用: capture_dump_buffer (nbg_lk_capture.c:465)"
        },
        {
          "lbl": "Caller: nbg_create_network_from_network (nbg_lk_network.c:1803)",
          "depth": 1,
          "loc": "nbg_create_network_from_network (nbg_lk_network.c:1803)",
          "desc": "Code-Graph 实证上层调用: nbg_create_network_from_network (nbg_lk_network.c:1803)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_snprint()"
    },
    "lines": [
      [
        383,
        "vip_status_e viphal_os_snprint(OUT vip_char_t* buffer, IN vip_uint32_t size, IN const vip_char_t* message,"
      ],
      [
        384,
        "                               ...)"
      ],
      [
        385,
        "{"
      ],
      [
        386,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        387,
        ""
      ],
      [
        388,
        "    va_list varg;"
      ],
      [
        389,
        "    va_start(varg, message);"
      ],
      [
        390,
        "    vsnprintf(buffer, size, message, varg);"
      ],
      [
        391,
        "    va_end(varg);"
      ],
      [
        392,
        ""
      ],
      [
        393,
        "    return status;"
      ],
      [
        394,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_open_file": {
    "fn": "viphal_os_open_file",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 401,
    "endLine": 410,
    "sig": "viphal_file_t viphal_os_open_file(const vip_char_t* name, viphal_file_mode_e mode)",
    "params": [],
    "callers": [
      "nbglk_capture_init (nbg_lk_capture.c:1588)",
      "nbglk_capture_network_output (nbg_lk_capture.c:1894)",
      "nbglk_dump_nbg (nbg_lk_debug.c:208)",
      "nbglk_dump_network_inputs (nbg_lk_debug.c:184)",
      "nbglk_dump_network_outputs (nbg_lk_debug.c:157)",
      "nbglk_nbg_file_checksum (nbg_lk_debug.c:892)",
      "nbglk_network_dump_init (nbg_lk_debug.c:32)",
      "nbglk_npd_save_file (nbg_lk_npd.c:298)",
      "nbglk_save_raw_file (nbg_lk_debug.c:126)",
      "nbglkllm_capture_init (nbg_llm_task.c:87)"
    ],
    "callees": [],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: nbglk_capture_init (nbg_lk_capture.c:1588), nbglk_capture_network_output (nbg_lk_capture.c:1894), nbglk_dump_nbg (nbg_lk_debug.c:208)",
      "triggerSteps": [
        {
          "lbl": "Caller: nbglk_capture_init (nbg_lk_capture.c:1588)",
          "depth": 0,
          "loc": "nbglk_capture_init (nbg_lk_capture.c:1588)",
          "desc": "Code-Graph 实证上层调用: nbglk_capture_init (nbg_lk_capture.c:1588)"
        },
        {
          "lbl": "Caller: nbglk_capture_network_output (nbg_lk_capture.c:1894)",
          "depth": 1,
          "loc": "nbglk_capture_network_output (nbg_lk_capture.c:1894)",
          "desc": "Code-Graph 实证上层调用: nbglk_capture_network_output (nbg_lk_capture.c:1894)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_open_file()"
    },
    "lines": [
      [
        401,
        "viphal_file_t viphal_os_open_file(const vip_char_t* name, viphal_file_mode_e mode)"
      ],
      [
        402,
        "{"
      ],
      [
        403,
        "    static const vip_char_t* mode_string[] = {"
      ],
      [
        404,
        "                \"wb\", \"ab+\", \"rb\", \"w\", \"a\", \"r\","
      ],
      [
        405,
        "    };"
      ],
      [
        406,
        ""
      ],
      [
        407,
        "    FILE* file = fopen(name, mode_string[mode]);"
      ],
      [
        408,
        ""
      ],
      [
        409,
        "    return (viphal_file_t*)file;"
      ],
      [
        410,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_read_file": {
    "fn": "viphal_os_read_file",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 412,
    "endLine": 427,
    "sig": "vip_status_e viphal_os_read_file(void* dst, vip_size_t size, viphal_file_t file)",
    "params": [],
    "callers": [
      "nbglk_capture_network_output (nbg_lk_capture.c:1899)",
      "nbglk_dump_nbg (nbg_lk_debug.c:214)",
      "nbglk_nbg_file_checksum (nbg_lk_debug.c:901)"
    ],
    "callees": [
      "viphal_os_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: nbglk_capture_network_output (nbg_lk_capture.c:1899), nbglk_dump_nbg (nbg_lk_debug.c:214), nbglk_nbg_file_checksum (nbg_lk_debug.c:901)",
      "triggerSteps": [
        {
          "lbl": "Caller: nbglk_capture_network_output (nbg_lk_capture.c:1899)",
          "depth": 0,
          "loc": "nbglk_capture_network_output (nbg_lk_capture.c:1899)",
          "desc": "Code-Graph 实证上层调用: nbglk_capture_network_output (nbg_lk_capture.c:1899)"
        },
        {
          "lbl": "Caller: nbglk_dump_nbg (nbg_lk_debug.c:214)",
          "depth": 1,
          "loc": "nbglk_dump_nbg (nbg_lk_debug.c:214)",
          "desc": "Code-Graph 实证上层调用: nbglk_dump_nbg (nbg_lk_debug.c:214)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_read_file()"
    },
    "lines": [
      [
        412,
        "vip_status_e viphal_os_read_file(void* dst, vip_size_t size, viphal_file_t file)"
      ],
      [
        413,
        "{"
      ],
      [
        414,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        415,
        "    FILE* ffile = (FILE*)file;"
      ],
      [
        416,
        "    vip_size_t value = 0;"
      ],
      [
        417,
        ""
      ],
      [
        418,
        "    value = fread(dst, 1, size, ffile);"
      ],
      [
        419,
        "    if (value != size) {"
      ],
      [
        420,
        "        vip_uint32_t* tmp = (vip_uint32_t*)dst;"
      ],
      [
        421,
        "        *tmp = 0;"
      ],
      [
        422,
        "        vip_error(\"read file size=%lu, read=%lu\\n\", size, value);"
      ],
      [
        423,
        "        status = VIP_ERROR_IO;"
      ],
      [
        424,
        "    }"
      ],
      [
        425,
        ""
      ],
      [
        426,
        "    return status;"
      ],
      [
        427,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_write_file": {
    "fn": "viphal_os_write_file",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 429,
    "endLine": 442,
    "sig": "vip_status_e viphal_os_write_file(void* data, vip_size_t size, viphal_file_t file)",
    "params": [],
    "callers": [
      "nbglk_dump_network_inputs (nbg_lk_debug.c:186)",
      "nbglk_dump_network_outputs (nbg_lk_debug.c:159)",
      "nbglk_network_dump_data (nbg_lk_debug.c:55)",
      "nbglk_npd_save_file (nbg_lk_npd.c:304)",
      "nbglk_save_raw_file (nbg_lk_debug.c:128)"
    ],
    "callees": [
      "viphal_os_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: nbglk_dump_network_inputs (nbg_lk_debug.c:186), nbglk_dump_network_outputs (nbg_lk_debug.c:159), nbglk_network_dump_data (nbg_lk_debug.c:55)",
      "triggerSteps": [
        {
          "lbl": "Caller: nbglk_dump_network_inputs (nbg_lk_debug.c:186)",
          "depth": 0,
          "loc": "nbglk_dump_network_inputs (nbg_lk_debug.c:186)",
          "desc": "Code-Graph 实证上层调用: nbglk_dump_network_inputs (nbg_lk_debug.c:186)"
        },
        {
          "lbl": "Caller: nbglk_dump_network_outputs (nbg_lk_debug.c:159)",
          "depth": 1,
          "loc": "nbglk_dump_network_outputs (nbg_lk_debug.c:159)",
          "desc": "Code-Graph 实证上层调用: nbglk_dump_network_outputs (nbg_lk_debug.c:159)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_write_file()"
    },
    "lines": [
      [
        429,
        "vip_status_e viphal_os_write_file(void* data, vip_size_t size, viphal_file_t file)"
      ],
      [
        430,
        "{"
      ],
      [
        431,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        432,
        "    FILE* ffile = (FILE*)file;"
      ],
      [
        433,
        "    vip_int32_t value = 0;"
      ],
      [
        434,
        ""
      ],
      [
        435,
        "    value = fwrite(data, size, 1, ffile);"
      ],
      [
        436,
        "    if (value == 0) {"
      ],
      [
        437,
        "        status = VIP_ERROR_IO;"
      ],
      [
        438,
        "        vip_error(\"write file size=%u\\n\", size);"
      ],
      [
        439,
        "    }"
      ],
      [
        440,
        ""
      ],
      [
        441,
        "    return status;"
      ],
      [
        442,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_close_file": {
    "fn": "viphal_os_close_file",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 444,
    "endLine": 448,
    "sig": "void viphal_os_close_file(viphal_file_t file)",
    "params": [],
    "callers": [
      "nbglk_capture_network_output (nbg_lk_capture.c:1903)",
      "nbglk_capture_uninit (nbg_lk_capture.c:1628)",
      "nbglk_dump_nbg (nbg_lk_debug.c:217)",
      "nbglk_dump_network_inputs (nbg_lk_debug.c:187)",
      "nbglk_dump_network_outputs (nbg_lk_debug.c:160)",
      "nbglk_nbg_file_checksum (nbg_lk_debug.c:914)",
      "nbglk_network_dump_uninit (nbg_lk_debug.c:45)",
      "nbglk_save_raw_file (nbg_lk_debug.c:129)",
      "nbglkllm_capture_uninit (nbg_llm_task.c:61)"
    ],
    "callees": [],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: nbglk_capture_network_output (nbg_lk_capture.c:1903), nbglk_capture_uninit (nbg_lk_capture.c:1628), nbglk_dump_nbg (nbg_lk_debug.c:217)",
      "triggerSteps": [
        {
          "lbl": "Caller: nbglk_capture_network_output (nbg_lk_capture.c:1903)",
          "depth": 0,
          "loc": "nbglk_capture_network_output (nbg_lk_capture.c:1903)",
          "desc": "Code-Graph 实证上层调用: nbglk_capture_network_output (nbg_lk_capture.c:1903)"
        },
        {
          "lbl": "Caller: nbglk_capture_uninit (nbg_lk_capture.c:1628)",
          "depth": 1,
          "loc": "nbglk_capture_uninit (nbg_lk_capture.c:1628)",
          "desc": "Code-Graph 实证上层调用: nbglk_capture_uninit (nbg_lk_capture.c:1628)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_close_file()"
    },
    "lines": [
      [
        444,
        "void viphal_os_close_file(viphal_file_t file)"
      ],
      [
        445,
        "{"
      ],
      [
        446,
        "    fflush((FILE*)file);"
      ],
      [
        447,
        "    fclose((FILE*)file);"
      ],
      [
        448,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_seek_file": {
    "fn": "viphal_os_seek_file",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 453,
    "endLine": 470,
    "sig": "vip_status_e viphal_os_seek_file(vip_size_t offset, viphal_file_seek_e pos, viphal_file_t file)",
    "params": [],
    "callers": [
      "nbglk_dump_nbg (nbg_lk_debug.c:213)",
      "nbglk_nbg_file_checksum (nbg_lk_debug.c:899)"
    ],
    "callees": [
      "viphal_os_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: nbglk_dump_nbg (nbg_lk_debug.c:213), nbglk_nbg_file_checksum (nbg_lk_debug.c:899)",
      "triggerSteps": [
        {
          "lbl": "Caller: nbglk_dump_nbg (nbg_lk_debug.c:213)",
          "depth": 0,
          "loc": "nbglk_dump_nbg (nbg_lk_debug.c:213)",
          "desc": "Code-Graph 实证上层调用: nbglk_dump_nbg (nbg_lk_debug.c:213)"
        },
        {
          "lbl": "Caller: nbglk_nbg_file_checksum (nbg_lk_debug.c:899)",
          "depth": 1,
          "loc": "nbglk_nbg_file_checksum (nbg_lk_debug.c:899)",
          "desc": "Code-Graph 实证上层调用: nbglk_nbg_file_checksum (nbg_lk_debug.c:899)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_seek_file()"
    },
    "lines": [
      [
        453,
        "vip_status_e viphal_os_seek_file(vip_size_t offset, viphal_file_seek_e pos, viphal_file_t file)"
      ],
      [
        454,
        "{"
      ],
      [
        455,
        "#define ORIGIN(pos) ((pos) & VIPHAL_FILE_SET) ? SEEK_SET : ((pos) & VIPHAL_FILE_END) ? SEEK_END : SEEK_CUR"
      ],
      [
        456,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        457,
        "    int origin = ORIGIN(pos);"
      ],
      [
        458,
        "    long tmp = (unsigned long)-1 >> 1;"
      ],
      [
        459,
        "    if (offset > (vip_size_t)tmp) {"
      ],
      [
        460,
        "        vip_error(\"fseek overlap\\n\");"
      ],
      [
        461,
        "        return VIP_ERROR_IO;"
      ],
      [
        462,
        "    }"
      ],
      [
        463,
        "    tmp = (VIPHAL_FILE_BACKWARD & pos) ? -(long)offset : (long)offset;"
      ],
      [
        464,
        "    if (0 != fseek((FILE*)file, tmp, origin)) {"
      ],
      [
        465,
        "        status = VIP_ERROR_IO;"
      ],
      [
        466,
        "    }"
      ],
      [
        467,
        ""
      ],
      [
        468,
        "    return status;"
      ],
      [
        469,
        "#undef ORIGIN"
      ],
      [
        470,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_print_string": {
    "fn": "viphal_os_print_string",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 477,
    "endLine": 491,
    "sig": "vip_status_e viphal_os_print_string(IN void* os, IN void* stream, IN vip_char_t* buffer)",
    "params": [],
    "callers": [
      "viphal_print_string (vip_hal.c:1063)",
      "viphal_print_string (vip_hal_context_stub.c:443)"
    ],
    "callees": [
      "viphal_os_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: viphal_print_string (vip_hal.c:1063), viphal_print_string (vip_hal_context_stub.c:443)",
      "triggerSteps": [
        {
          "lbl": "Caller: viphal_print_string (vip_hal.c:1063)",
          "depth": 0,
          "loc": "viphal_print_string (vip_hal.c:1063)",
          "desc": "Code-Graph 实证上层调用: viphal_print_string (vip_hal.c:1063)"
        },
        {
          "lbl": "Caller: viphal_print_string (vip_hal_context_stub.c:443)",
          "depth": 1,
          "loc": "viphal_print_string (vip_hal_context_stub.c:443)",
          "desc": "Code-Graph 实证上层调用: viphal_print_string (vip_hal_context_stub.c:443)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_print_string()"
    },
    "lines": [
      [
        477,
        "vip_status_e viphal_os_print_string(IN void* os, IN void* stream, IN vip_char_t* buffer)"
      ],
      [
        478,
        "{"
      ],
      [
        479,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        480,
        ""
      ],
      [
        481,
        "    if (stream != VIP_NULL) {"
      ],
      [
        482,
        "        fprintf((FILE*)stream, \"%s\", buffer);"
      ],
      [
        483,
        "        fflush((FILE*)stream);"
      ],
      [
        484,
        "    } else {"
      ],
      [
        485,
        "        vip_error(\"stream is NULL\\n\");"
      ],
      [
        486,
        "        vipGoOnError(VIP_ERROR_IO);"
      ],
      [
        487,
        "    }"
      ],
      [
        488,
        ""
      ],
      [
        489,
        "onError:"
      ],
      [
        490,
        "    return status;"
      ],
      [
        491,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_create_mutex": {
    "fn": "viphal_os_create_mutex",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 498,
    "endLine": 519,
    "sig": "vip_status_e viphal_os_create_mutex(vip_ptr* mutex)",
    "params": [],
    "callers": [
      "nbglk_hashmap_init (nbg_lk_util.c:101)",
      "nbglk_init (nbg_lk_context.c:168)",
      "vip_create_group (nbg_lk_group.c:485)",
      "vip_create_network (nbg_lk.c:654)",
      "vip_dup_network (nbg_lk.c:417)",
      "vip_llm_create_task (nbg_llm_task.c:698)",
      "vip_weak_dup_network (nbg_lk.c:489)",
      "viphal_init (vip_hal.c:381)"
    ],
    "callees": [
      "viphal_os_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: nbglk_hashmap_init (nbg_lk_util.c:101), nbglk_init (nbg_lk_context.c:168), vip_create_group (nbg_lk_group.c:485)",
      "triggerSteps": [
        {
          "lbl": "Caller: nbglk_hashmap_init (nbg_lk_util.c:101)",
          "depth": 0,
          "loc": "nbglk_hashmap_init (nbg_lk_util.c:101)",
          "desc": "Code-Graph 实证上层调用: nbglk_hashmap_init (nbg_lk_util.c:101)"
        },
        {
          "lbl": "Caller: nbglk_init (nbg_lk_context.c:168)",
          "depth": 1,
          "loc": "nbglk_init (nbg_lk_context.c:168)",
          "desc": "Code-Graph 实证上层调用: nbglk_init (nbg_lk_context.c:168)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_create_mutex()"
    },
    "lines": [
      [
        498,
        "vip_status_e viphal_os_create_mutex(vip_ptr* mutex)"
      ],
      [
        499,
        "{"
      ],
      [
        500,
        "    vip_status_e error = VIP_SUCCESS;"
      ],
      [
        501,
        "    vip_int32_t ret = 0;"
      ],
      [
        502,
        "    pthread_mutex_t* pmutex = VIP_NULL;"
      ],
      [
        503,
        ""
      ],
      [
        504,
        "    pmutex = (pthread_mutex_t*)malloc(sizeof(pthread_mutex_t));"
      ],
      [
        505,
        "    if (pmutex == VIP_NULL) {"
      ],
      [
        506,
        "        vip_error(\"allocate for pmutex\\n\");"
      ],
      [
        507,
        "        return VIP_ERROR_IO;"
      ],
      [
        508,
        "    }"
      ],
      [
        509,
        ""
      ],
      [
        510,
        "    ret = pthread_mutex_init(pmutex, VIP_NULL);"
      ],
      [
        511,
        "    if (ret != 0) {"
      ],
      [
        512,
        "        vip_error(\"create mutex failed.\\n\");"
      ],
      [
        513,
        "        error = VIP_ERROR_NOT_SUPPORTED;"
      ],
      [
        514,
        "    }"
      ],
      [
        515,
        ""
      ],
      [
        516,
        "    *mutex = pmutex;"
      ],
      [
        517,
        ""
      ],
      [
        518,
        "    return error;"
      ],
      [
        519,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_lock_mutex": {
    "fn": "viphal_os_lock_mutex",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 525,
    "endLine": 542,
    "sig": "vip_status_e viphal_os_lock_mutex(vip_ptr mutex)",
    "params": [],
    "callers": [
      "heap_alloc_memory (vip_hal.c:307)",
      "heap_free_memory (vip_hal.c:335)",
      "nbglk_commit_network (nbg_lk_network.c:2882)",
      "nbglk_destroy (nbg_lk_context.c:265)",
      "nbglk_hashmap_expand (nbg_lk_util.c:160)",
      "nbglk_hashmap_get_by_handle (nbg_lk_util.c:381)",
      "nbglk_hashmap_get_by_index (nbg_lk_util.c:352)",
      "nbglk_hashmap_insert (nbg_lk_util.c:250)",
      "nbglk_init (nbg_lk_context.c:177)",
      "nbglk_lock_recursive_mutex (nbg_lk_util.c:23)",
      "nbglk_repatch_command (nbg_lk_relocate.c:3085)",
      "nbglk_run_group (nbg_lk_group.c:355)",
      "nbgllm_run_task (nbg_llm_task.c:399)",
      "profile_add_node (vip_hal.c:108)",
      "profile_add_system_memory (vip_hal.c:270)",
      "profile_add_video_memory (vip_hal.c:237)",
      "profile_get_size (vip_hal.c:163)",
      "profile_query (vip_hal.c:190)",
      "profile_remove_node (vip_hal.c:134)",
      "profile_remove_system_memory (vip_hal.c:289)",
      "profile_remove_video_memory (vip_hal.c:255)",
      "vip_add_network (nbg_lk_group.c:612)",
      "vip_llm_add_network (nbg_llm_task.c:512)",
      "vip_llm_run_task (nbg_llm_task.c:873)",
      "vip_run_group (nbg_lk_group.c:775)",
      "vip_trigger_group (nbg_lk_group.c:832)"
    ],
    "callees": [
      "viphal_os_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: heap_alloc_memory (vip_hal.c:307), heap_free_memory (vip_hal.c:335), nbglk_commit_network (nbg_lk_network.c:2882)",
      "triggerSteps": [
        {
          "lbl": "Caller: heap_alloc_memory (vip_hal.c:307)",
          "depth": 0,
          "loc": "heap_alloc_memory (vip_hal.c:307)",
          "desc": "Code-Graph 实证上层调用: heap_alloc_memory (vip_hal.c:307)"
        },
        {
          "lbl": "Caller: heap_free_memory (vip_hal.c:335)",
          "depth": 1,
          "loc": "heap_free_memory (vip_hal.c:335)",
          "desc": "Code-Graph 实证上层调用: heap_free_memory (vip_hal.c:335)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_lock_mutex()"
    },
    "lines": [
      [
        525,
        "vip_status_e viphal_os_lock_mutex(vip_ptr mutex)"
      ],
      [
        526,
        "{"
      ],
      [
        527,
        "    vip_status_e error = VIP_SUCCESS;"
      ],
      [
        528,
        "    vip_int32_t ret = 0;"
      ],
      [
        529,
        ""
      ],
      [
        530,
        "    if (mutex == VIP_NULL) {"
      ],
      [
        531,
        "        vip_error(\"lock, mutex is NULL\\n\");"
      ],
      [
        532,
        "        return VIP_ERROR_OUT_OF_MEMORY;"
      ],
      [
        533,
        "    }"
      ],
      [
        534,
        ""
      ],
      [
        535,
        "    ret = pthread_mutex_lock((pthread_mutex_t*)mutex);"
      ],
      [
        536,
        "    if (ret != 0) {"
      ],
      [
        537,
        "        vip_error(\"a thread lock mutex failed.\\n\");"
      ],
      [
        538,
        "        error = VIP_ERROR_NOT_SUPPORTED;"
      ],
      [
        539,
        "    }"
      ],
      [
        540,
        ""
      ],
      [
        541,
        "    return error;"
      ],
      [
        542,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_unlock_mutex": {
    "fn": "viphal_os_unlock_mutex",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 548,
    "endLine": 565,
    "sig": "vip_status_e viphal_os_unlock_mutex(vip_ptr mutex)",
    "params": [],
    "callers": [
      "heap_alloc_memory (vip_hal.c:324)",
      "heap_free_memory (vip_hal.c:341)",
      "nbglk_commit_network (nbg_lk_network.c:2886)",
      "nbglk_destroy (nbg_lk_context.c:291)",
      "nbglk_hashmap_expand (nbg_lk_util.c:206)",
      "nbglk_hashmap_get_by_handle (nbg_lk_util.c:415)",
      "nbglk_hashmap_get_by_index (nbg_lk_util.c:367)",
      "nbglk_hashmap_insert (nbg_lk_util.c:342)",
      "nbglk_init (nbg_lk_context.c:184)",
      "nbglk_repatch_command (nbg_lk_relocate.c:3124)",
      "nbglk_run_group (nbg_lk_group.c:359)",
      "nbglk_unlock_recursive_mutex (nbg_lk_util.c:44)",
      "nbgllm_run_task (nbg_llm_task.c:403)",
      "profile_add_node (vip_hal.c:122)",
      "profile_add_system_memory (vip_hal.c:279)",
      "profile_add_video_memory (vip_hal.c:245)",
      "profile_get_size (vip_hal.c:177)",
      "profile_query (vip_hal.c:199)",
      "profile_remove_node (vip_hal.c:151)",
      "profile_remove_system_memory (vip_hal.c:294)",
      "profile_remove_video_memory (vip_hal.c:260)",
      "vip_add_network (nbg_lk_group.c:749)",
      "vip_llm_add_network (nbg_llm_task.c:643)",
      "vip_llm_run_task (nbg_llm_task.c:902)",
      "vip_run_group (nbg_lk_group.c:807)",
      "vip_trigger_group (nbg_lk_group.c:858)"
    ],
    "callees": [
      "viphal_os_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: heap_alloc_memory (vip_hal.c:324), heap_free_memory (vip_hal.c:341), nbglk_commit_network (nbg_lk_network.c:2886)",
      "triggerSteps": [
        {
          "lbl": "Caller: heap_alloc_memory (vip_hal.c:324)",
          "depth": 0,
          "loc": "heap_alloc_memory (vip_hal.c:324)",
          "desc": "Code-Graph 实证上层调用: heap_alloc_memory (vip_hal.c:324)"
        },
        {
          "lbl": "Caller: heap_free_memory (vip_hal.c:341)",
          "depth": 1,
          "loc": "heap_free_memory (vip_hal.c:341)",
          "desc": "Code-Graph 实证上层调用: heap_free_memory (vip_hal.c:341)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_unlock_mutex()"
    },
    "lines": [
      [
        548,
        "vip_status_e viphal_os_unlock_mutex(vip_ptr mutex)"
      ],
      [
        549,
        "{"
      ],
      [
        550,
        "    vip_status_e error = VIP_SUCCESS;"
      ],
      [
        551,
        "    vip_int32_t ret = 0;"
      ],
      [
        552,
        ""
      ],
      [
        553,
        "    if (mutex == VIP_NULL) {"
      ],
      [
        554,
        "        vip_error(\"unlock, mutex is NULL\\n\");"
      ],
      [
        555,
        "        return VIP_ERROR_OUT_OF_MEMORY;"
      ],
      [
        556,
        "    }"
      ],
      [
        557,
        ""
      ],
      [
        558,
        "    ret = pthread_mutex_unlock((pthread_mutex_t*)mutex);"
      ],
      [
        559,
        "    if (ret != 0) {"
      ],
      [
        560,
        "        vip_error(\"a thread unlock mutex failed.\\n\");"
      ],
      [
        561,
        "        error = VIP_ERROR_NOT_SUPPORTED;"
      ],
      [
        562,
        "    }"
      ],
      [
        563,
        ""
      ],
      [
        564,
        "    return error;"
      ],
      [
        565,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_destroy_mutex": {
    "fn": "viphal_os_destroy_mutex",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 571,
    "endLine": 582,
    "sig": "vip_status_e viphal_os_destroy_mutex(vip_ptr mutex)",
    "params": [],
    "callers": [
      "nbglk_destroy (nbg_lk_context.c:293)",
      "nbglk_destroy_network (nbg_lk_network.c:1861)",
      "nbglk_hashmap_destroy (nbg_lk_util.c:216)",
      "nbglk_hashmap_init (nbg_lk_util.c:136)",
      "vip_create_group (nbg_lk_group.c:504)",
      "vip_destroy_group (nbg_lk_group.c:537)",
      "vip_llm_create_task (nbg_llm_task.c:717)",
      "vip_llm_destroy_task (nbg_llm_task.c:745)",
      "viphal_destroy (vip_hal.c:496)"
    ],
    "callees": [
      "viphal_os_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: nbglk_destroy (nbg_lk_context.c:293), nbglk_destroy_network (nbg_lk_network.c:1861), nbglk_hashmap_destroy (nbg_lk_util.c:216)",
      "triggerSteps": [
        {
          "lbl": "Caller: nbglk_destroy (nbg_lk_context.c:293)",
          "depth": 0,
          "loc": "nbglk_destroy (nbg_lk_context.c:293)",
          "desc": "Code-Graph 实证上层调用: nbglk_destroy (nbg_lk_context.c:293)"
        },
        {
          "lbl": "Caller: nbglk_destroy_network (nbg_lk_network.c:1861)",
          "depth": 1,
          "loc": "nbglk_destroy_network (nbg_lk_network.c:1861)",
          "desc": "Code-Graph 实证上层调用: nbglk_destroy_network (nbg_lk_network.c:1861)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_destroy_mutex()"
    },
    "lines": [
      [
        571,
        "vip_status_e viphal_os_destroy_mutex(vip_ptr mutex)"
      ],
      [
        572,
        "{"
      ],
      [
        573,
        "    if (mutex == VIP_NULL) {"
      ],
      [
        574,
        "        vip_error(\"destory, mutex is NULL\\n\");"
      ],
      [
        575,
        "        return VIP_ERROR_OUT_OF_MEMORY;"
      ],
      [
        576,
        "    }"
      ],
      [
        577,
        ""
      ],
      [
        578,
        "    pthread_mutex_destroy((pthread_mutex_t*)mutex);"
      ],
      [
        579,
        "    free(mutex);"
      ],
      [
        580,
        ""
      ],
      [
        581,
        "    return VIP_SUCCESS;"
      ],
      [
        582,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_get_time": {
    "fn": "viphal_os_get_time",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 589,
    "endLine": 598,
    "sig": "vip_uint64_t viphal_os_get_time(void)",
    "params": [],
    "callers": [
      "nbglk_capture_init (nbg_lk_capture.c:1572)",
      "nbglk_end_cnn_profile (nbg_lk_debug.c:456)",
      "nbglk_exe_generate_nbgfile (nbg_lk_executable.c:243)",
      "nbglk_npd_save_file (nbg_lk_npd.c:290)",
      "nbglk_start_cnn_profile (nbg_lk_debug.c:446)",
      "nbglkllm_capture_init (nbg_llm_task.c:76)",
      "network_segment_wait (nbg_lk_network.c:103)"
    ],
    "callees": [],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: nbglk_capture_init (nbg_lk_capture.c:1572), nbglk_end_cnn_profile (nbg_lk_debug.c:456), nbglk_exe_generate_nbgfile (nbg_lk_executable.c:243)",
      "triggerSteps": [
        {
          "lbl": "Caller: nbglk_capture_init (nbg_lk_capture.c:1572)",
          "depth": 0,
          "loc": "nbglk_capture_init (nbg_lk_capture.c:1572)",
          "desc": "Code-Graph 实证上层调用: nbglk_capture_init (nbg_lk_capture.c:1572)"
        },
        {
          "lbl": "Caller: nbglk_end_cnn_profile (nbg_lk_debug.c:456)",
          "depth": 1,
          "loc": "nbglk_end_cnn_profile (nbg_lk_debug.c:456)",
          "desc": "Code-Graph 实证上层调用: nbglk_end_cnn_profile (nbg_lk_debug.c:456)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_get_time()"
    },
    "lines": [
      [
        589,
        "vip_uint64_t viphal_os_get_time(void)"
      ],
      [
        590,
        "{"
      ],
      [
        591,
        "    struct timeval tv;"
      ],
      [
        592,
        "    vip_uint64_t time = 0;"
      ],
      [
        593,
        ""
      ],
      [
        594,
        "    gettimeofday(&tv, 0);"
      ],
      [
        595,
        "    time = (tv.tv_sec * (vip_uint64_t)1000000) + tv.tv_usec;"
      ],
      [
        596,
        ""
      ],
      [
        597,
        "    return time;"
      ],
      [
        598,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_strcmp": {
    "fn": "viphal_os_strcmp",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 605,
    "endLine": 608,
    "sig": "vip_int32_t viphal_os_strcmp(const vip_char_t* s1, const vip_char_t* s2)",
    "params": [],
    "callers": [
      "nbglk_do_user_layer (nbg_lk_user_cpu.c:76)",
      "nbglk_sw_repatch_command (nbg_lk_cpu.c:1504)",
      "nbgllm_query_fc_first_coef (nbg_llm.c:121)",
      "nbgllm_query_fc_first_coef_cmd_info (nbg_llm.c:180)",
      "patch_sw_rpn (nbg_lk_cpu.c:1224)",
      "patch_sw_rpn_sort_nms (nbg_lk_cpu.c:1269)"
    ],
    "callees": [],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: nbglk_do_user_layer (nbg_lk_user_cpu.c:76), nbglk_sw_repatch_command (nbg_lk_cpu.c:1504), nbgllm_query_fc_first_coef (nbg_llm.c:121)",
      "triggerSteps": [
        {
          "lbl": "Caller: nbglk_do_user_layer (nbg_lk_user_cpu.c:76)",
          "depth": 0,
          "loc": "nbglk_do_user_layer (nbg_lk_user_cpu.c:76)",
          "desc": "Code-Graph 实证上层调用: nbglk_do_user_layer (nbg_lk_user_cpu.c:76)"
        },
        {
          "lbl": "Caller: nbglk_sw_repatch_command (nbg_lk_cpu.c:1504)",
          "depth": 1,
          "loc": "nbglk_sw_repatch_command (nbg_lk_cpu.c:1504)",
          "desc": "Code-Graph 实证上层调用: nbglk_sw_repatch_command (nbg_lk_cpu.c:1504)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_strcmp()"
    },
    "lines": [
      [
        605,
        "vip_int32_t viphal_os_strcmp(const vip_char_t* s1, const vip_char_t* s2)"
      ],
      [
        606,
        "{"
      ],
      [
        607,
        "    return strcmp(s1, s2);"
      ],
      [
        608,
        "}"
      ]
    ]
  },
  "vip_hal_os_c:viphal_os_strcpy": {
    "fn": "viphal_os_strcpy",
    "file": "vip_hal/src/os/linux/vip_hal_os.c",
    "line": 615,
    "endLine": 618,
    "sig": "vip_char_t* viphal_os_strcpy(vip_char_t* dest, vip_char_t* src)",
    "params": [],
    "callers": [
      "nbglk_network_get_io_param (nbg_lk_network_util.c:648)"
    ],
    "callees": [],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: nbglk_network_get_io_param (nbg_lk_network_util.c:648)",
      "triggerSteps": [
        {
          "lbl": "Caller: nbglk_network_get_io_param (nbg_lk_network_util.c:648)",
          "depth": 0,
          "loc": "nbglk_network_get_io_param (nbg_lk_network_util.c:648)",
          "desc": "Code-Graph 实证上层调用: nbglk_network_get_io_param (nbg_lk_network_util.c:648)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libNBGlinker.so\nnbg_linker API",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "解析 NBG 模型并调用 libVIPhal 接口"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "通过 open/ioctl 接入 /dev/vipcore"
        }
      ],
      "targetLabel": "viphal_os_strcpy()"
    },
    "lines": [
      [
        615,
        "vip_char_t* viphal_os_strcpy(vip_char_t* dest, vip_char_t* src)"
      ],
      [
        616,
        "{"
      ],
      [
        617,
        "    return strcpy(dest, src);"
      ],
      [
        618,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_get_version": {
    "fn": "vip_get_version",
    "file": "nbg_linker/nbg_lk.c",
    "line": 26,
    "endLine": 31,
    "sig": "VIP_API vip_uint32_t vip_get_version(void)",
    "params": [],
    "callers": [
      "main (vpm_run.c:3099)",
      "query_hardware_info (vpm_run.c:1395)",
      "ta_runtime_query (ta-runtime-api.c:534)"
    ],
    "callees": [],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: main (vpm_run.c:3099), query_hardware_info (vpm_run.c:1395), ta_runtime_query (ta-runtime-api.c:534)",
      "triggerSteps": [
        {
          "lbl": "Caller: main (vpm_run.c:3099)",
          "depth": 0,
          "loc": "main (vpm_run.c:3099)",
          "desc": "Code-Graph 实证上层调用: main (vpm_run.c:3099)"
        },
        {
          "lbl": "Caller: query_hardware_info (vpm_run.c:1395)",
          "depth": 1,
          "loc": "query_hardware_info (vpm_run.c:1395)",
          "desc": "Code-Graph 实证上层调用: query_hardware_info (vpm_run.c:1395)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "vip_get_version()"
    },
    "lines": [
      [
        26,
        "VIP_API"
      ],
      [
        27,
        "vip_uint32_t vip_get_version(void)"
      ],
      [
        28,
        "{"
      ],
      [
        29,
        "    vip_uint32_t version = (VERSION_MAJOR << 16) | (VERSION_MINOR << 8) | (VERSION_SUB_MINOR);"
      ],
      [
        30,
        "    return version;"
      ],
      [
        31,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_init": {
    "fn": "vip_init",
    "file": "nbg_linker/nbg_lk.c",
    "line": 36,
    "endLine": 49,
    "sig": "VIP_API vip_status_e vip_init(void)",
    "params": [],
    "callers": [
      "main (vpm_run.c:3102)",
      "ta_runtime_init (ta-runtime-api.c:1006)",
      "vip_llm_create_engine (vip_llm.cc:526)"
    ],
    "callees": [
      "nbglk_init"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: main (vpm_run.c:3102), ta_runtime_init (ta-runtime-api.c:1006), vip_llm_create_engine (vip_llm.cc:526)",
      "triggerSteps": [
        {
          "lbl": "Caller: main (vpm_run.c:3102)",
          "depth": 0,
          "loc": "main (vpm_run.c:3102)",
          "desc": "Code-Graph 实证上层调用: main (vpm_run.c:3102)"
        },
        {
          "lbl": "Caller: ta_runtime_init (ta-runtime-api.c:1006)",
          "depth": 1,
          "loc": "ta_runtime_init (ta-runtime-api.c:1006)",
          "desc": "Code-Graph 实证上层调用: ta_runtime_init (ta-runtime-api.c:1006)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "vip_init()"
    },
    "lines": [
      [
        36,
        "VIP_API"
      ],
      [
        37,
        "vip_status_e vip_init(void)"
      ],
      [
        38,
        "{"
      ],
      [
        39,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        40,
        "    /* You can config both sys_mem_size and video_mem_size there by your requirement."
      ],
      [
        41,
        "       No need to care about there two paramters on Linux system."
      ],
      [
        42,
        "       Because configure in gc_vip_platform_config.h file */"
      ],
      [
        43,
        "    vip_uint32_t sys_mem_size = 0;"
      ],
      [
        44,
        "    vip_uint32_t video_mem_size = 0;"
      ],
      [
        45,
        "    VIP_FUNC_ENTER"
      ],
      [
        46,
        "    status = nbglk_init(sys_mem_size, video_mem_size);"
      ],
      [
        47,
        "    VIP_FUNC_EXIT"
      ],
      [
        48,
        "    return status;"
      ],
      [
        49,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_destroy": {
    "fn": "vip_destroy",
    "file": "nbg_linker/nbg_lk.c",
    "line": 54,
    "endLine": 62,
    "sig": "VIP_API vip_status_e vip_destroy(void)",
    "params": [],
    "callers": [
      "main (vpm_run.c:3323)",
      "ta_runtime_deinit (ta-runtime-api.c:1057)",
      "ta_runtime_init (ta-runtime-api.c:1015)",
      "vip_llm_destroy_engine (vip_llm.cc:498)"
    ],
    "callees": [
      "nbglk_destroy"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: main (vpm_run.c:3323), ta_runtime_deinit (ta-runtime-api.c:1057), ta_runtime_init (ta-runtime-api.c:1015)",
      "triggerSteps": [
        {
          "lbl": "Caller: main (vpm_run.c:3323)",
          "depth": 0,
          "loc": "main (vpm_run.c:3323)",
          "desc": "Code-Graph 实证上层调用: main (vpm_run.c:3323)"
        },
        {
          "lbl": "Caller: ta_runtime_deinit (ta-runtime-api.c:1057)",
          "depth": 1,
          "loc": "ta_runtime_deinit (ta-runtime-api.c:1057)",
          "desc": "Code-Graph 实证上层调用: ta_runtime_deinit (ta-runtime-api.c:1057)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "vip_destroy()"
    },
    "lines": [
      [
        54,
        "VIP_API"
      ],
      [
        55,
        "vip_status_e vip_destroy(void)"
      ],
      [
        56,
        "{"
      ],
      [
        57,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        58,
        "    VIP_FUNC_ENTER"
      ],
      [
        59,
        "    status = nbglk_destroy();"
      ],
      [
        60,
        "    VIP_FUNC_EXIT"
      ],
      [
        61,
        "    return status;"
      ],
      [
        62,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_query_hardware": {
    "fn": "vip_query_hardware",
    "file": "nbg_linker/nbg_lk.c",
    "line": 70,
    "endLine": 137,
    "sig": "VIP_API vip_status_e vip_query_hardware(IN vip_query_hardware_property_e property, IN vip_uint32_t size, OUT void* value)",
    "params": [],
    "callers": [
      "llm_engine_create_tensors (vip_llm_tensor.cc:262)",
      "llm_preload_nbg_init (vip_llm.cc:349)",
      "llm_preload_nbg_uninit (vip_llm.cc:408)",
      "llm_prepare_engine (vip_llm.cc:437)",
      "query_hardware_info (vpm_run.c:1402)"
    ],
    "callees": [
      "nbglk_get_context",
      "viphal_query_hw_feature"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: llm_engine_create_tensors (vip_llm_tensor.cc:262), llm_preload_nbg_init (vip_llm.cc:349), llm_preload_nbg_uninit (vip_llm.cc:408)",
      "triggerSteps": [
        {
          "lbl": "Caller: llm_engine_create_tensors (vip_llm_tensor.cc:262)",
          "depth": 0,
          "loc": "llm_engine_create_tensors (vip_llm_tensor.cc:262)",
          "desc": "Code-Graph 实证上层调用: llm_engine_create_tensors (vip_llm_tensor.cc:262)"
        },
        {
          "lbl": "Caller: llm_preload_nbg_init (vip_llm.cc:349)",
          "depth": 1,
          "loc": "llm_preload_nbg_init (vip_llm.cc:349)",
          "desc": "Code-Graph 实证上层调用: llm_preload_nbg_init (vip_llm.cc:349)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "vip_query_hardware()"
    },
    "lines": [
      [
        70,
        "VIP_API"
      ],
      [
        71,
        "vip_status_e vip_query_hardware(IN vip_query_hardware_property_e property, IN vip_uint32_t size,"
      ],
      [
        72,
        "                                OUT void* value)"
      ],
      [
        73,
        "{"
      ],
      [
        74,
        "#define ELSE_SIZE_NOT_MATCH()                                                                 \\"
      ],
      [
        75,
        "    else                                                                                      \\"
      ],
      [
        76,
        "    {                                                                                         \\"
      ],
      [
        77,
        "        vip_error(\"query hw property=%d, value pointer size=%d no match\\n\", prop_type, size); \\"
      ],
      [
        78,
        "    }"
      ],
      [
        79,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        80,
        "    nbglk_context_t* context = nbglk_get_context();"
      ],
      [
        81,
        "    vip_int32_t* ptr_32 = (vip_int32_t*)value;"
      ],
      [
        82,
        "    vip_enum prop_type = (vip_enum)property;"
      ],
      [
        83,
        "    VIP_FUNC_ENTER"
      ],
      [
        84,
        "    NBGLK_CHECK_NULL(value);"
      ],
      [
        85,
        ""
      ],
      [
        86,
        "    if (context->initialize <= 0) {"
      ],
      [
        87,
        "        vip_error(\"not support please call vip_init first\\n\");"
      ],
      [
        88,
        "        return VIP_ERROR_NOT_SUPPORTED;"
      ],
      [
        89,
        "    }"
      ],
      [
        90,
        ""
      ],
      [
        91,
        "    switch (prop_type) {"
      ],
      [
        92,
        "    case VIP_QUERY_HW_PROP_CID:"
      ],
      [
        93,
        "        if (size >= sizeof(vip_uint32_t)) {"
      ],
      [
        94,
        "            *ptr_32 = context->devices[0].hw_target;"
      ],
      [
        95,
        "        }"
      ],
      [
        96,
        "        ELSE_SIZE_NOT_MATCH();"
      ],
      [
        97,
        "        break;"
      ],
      [
        98,
        "    case VIP_QUERY_HW_PROP_DEVICE_COUNT:"
      ],
      [
        99,
        "        if (size >= sizeof(vip_uint32_t)) {"
      ],
      [
        100,
        "            *ptr_32 = context->device_count;"
      ],
      [
        101,
        "        }"
      ],
      [
        102,
        "        ELSE_SIZE_NOT_MATCH();"
      ],
      [
        103,
        "        break;"
      ],
      [
        104,
        "    case VIP_QUERY_HW_PROP_CORE_COUNT_EACH_DEVICE:"
      ],
      [
        105,
        "        if (size >= (sizeof(vip_uint32_t) * context->device_count)) {"
      ],
      [
        106,
        "            vip_uint32_t i = 0;"
      ],
      [
        107,
        "            for (i = 0; i < context->device_count; i++) {"
      ],
      [
        108,
        "                ptr_32[i] = context->devices[i].core_count;"
      ],
      [
        109,
        "            }"
      ],
      [
        110,
        "        }"
      ],
      [
        111,
        "        ELSE_SIZE_NOT_MATCH();"
      ],
      [
        112,
        "        break;"
      ],
      [
        113,
        "    case VIP_QUERY_HW_PROP_MMU_BITS:"
      ],
      [
        114,
        "        if (size >= sizeof(vip_uint8_t)) {"
      ],
      [
        115,
        "            if (viphal_query_hw_feature(context->devices[0].index, VIP_FEATURE_MMU)) {"
      ],
      [
        116,
        "                if (vip_true_e == viphal_query_hw_feature(context->devices[0].index, VIP_FEATURE_MMU_40VA)) {"
      ],
      [
        117,
        "                    *ptr_32 = 40;"
      ],
      [
        118,
        "                } else {"
      ],
      [
        119,
        "                    *ptr_32 = 32;"
      ],
      [
        120,
        "                }"
      ],
      [
        121,
        "            } else {"
      ],
      [
        122,
        "                *ptr_32 = 0;"
      ],
      [
        123,
        "            }"
      ],
      [
        124,
        "        }"
      ],
      [
        125,
        "        ELSE_SIZE_NOT_MATCH();"
      ],
      [
        126,
        "        break;"
      ],
      [
        127,
        ""
      ],
      [
        128,
        "    default:"
      ],
      [
        129,
        "        vip_error(\"doesn't support this property=%d\\n\", property);"
      ],
      [
        130,
        "        status = VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        131,
        "        break;"
      ],
      [
        132,
        "    }"
      ],
      [
        133,
        ""
      ],
      [
        134,
        "onError:"
      ],
      [
        135,
        "    /* ... (68 lines total; see L70-137) ... */"
      ],
      [
        137,
        "}"
      ]
    ]
  },
  "nbg_lk_c:nbglk_map_flash_address": {
    "fn": "nbglk_map_flash_address",
    "file": "nbg_linker/nbg_lk.c",
    "line": 144,
    "endLine": 207,
    "sig": "static vip_status_e nbglk_map_flash_address(vip_network_t* network, void* data, vip_size_t size)",
    "params": [],
    "callers": [
      "vip_dup_network (nbg_lk.c:379)"
    ],
    "callees": [
      "viphal_wrap_usermemory",
      "viphal_wrap_userphysical"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: vip_dup_network (nbg_lk.c:379)",
      "triggerSteps": [
        {
          "lbl": "Caller: vip_dup_network (nbg_lk.c:379)",
          "depth": 0,
          "loc": "vip_dup_network (nbg_lk.c:379)",
          "desc": "Code-Graph 实证上层调用: vip_dup_network (nbg_lk.c:379)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "nbglk_map_flash_address()"
    },
    "lines": [
      [
        144,
        "static vip_status_e nbglk_map_flash_address(vip_network_t* network, void* data, vip_size_t size)"
      ],
      [
        145,
        "{"
      ],
      [
        146,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        147,
        "#if vpmdENABLE_MMU"
      ],
      [
        148,
        "    vip_address_t virtual = 0;"
      ],
      [
        149,
        "    viphal_wrap_mem_param_t param = {0};"
      ],
      [
        150,
        "    vip_info(\"nbg flash address=%p, size=0x%x\\n\", data, size);"
      ],
      [
        151,
        "    if (VIPPTR_TO_UINT64(data) % 4096) {"
      ],
      [
        152,
        "        vip_error(\"flash base address should align 4096, address=%p\\n\", data);"
      ],
      [
        153,
        "        return VIP_ERROR_NOT_SUPPORTED;"
      ],
      [
        154,
        "    }"
      ],
      [
        155,
        "    /* wrap the flash address to VIP virtual */"
      ],
      [
        156,
        "    param.memory_type = VIP_BUFFER_FROM_PHY_TYPE_HOST;"
      ],
      [
        157,
        "    param.size = size;"
      ],
      [
        158,
        "    param.device_vis = network->device->device_vis;"
      ],
      [
        159,
        "    param.device_index = network->device->index;"
      ],
      [
        160,
        "    status = viphal_wrap_usermemory(&param, &network->flash.mem_id, data, &virtual);"
      ],
      [
        161,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        162,
        "        vip_error(\"create buffer from handle=%p, size=0x%xbytes\\n\", data, size);"
      ],
      [
        163,
        "        return status;"
      ],
      [
        164,
        "    }"
      ],
      [
        165,
        "    network->flash.physical = virtual;"
      ],
      [
        166,
        "    network->flash.logical = (vip_uint8_t*)data;"
      ],
      [
        167,
        "    network->flash.size = SIZE_CAST(vip_uint32_t, size);"
      ],
      [
        168,
        "#else"
      ],
      [
        169,
        "    /* the *data means that contiguous physical, the NBG file is copied on the physical memory */"
      ],
      [
        170,
        "    {"
      ],
      [
        171,
        "        vip_address_t physical_table[1] = {0};"
      ],
      [
        172,
        "        vip_size_t size_table[1] = {0};"
      ],
      [
        173,
        "        vip_uint8_t* logical = VIP_NULL;"
      ],
      [
        174,
        "        vip_address_t vip_virtual = 0;"
      ],
      [
        175,
        "        vip_uint32_t mem_id = 0;"
      ],
      [
        176,
        "        vip_uint32_t vip_physical = *(vip_uint32_t*)data;"
      ],
      [
        177,
        "        viphal_wrap_phy_param_t param = {0};"
      ],
      [
        178,
        "        vip_info(\"nbg flash phy address=0x%x, size=0x%x\\n\", vip_physical, size);"
      ],
      [
        179,
        "        if (vip_physical % 4096) {"
      ],
      [
        180,
        "            vip_error(\"flash base address should align 4096, address=0x%x data=%p\\n\", vip_physical, data);"
      ],
      [
        181,
        "            return VIP_ERROR_NOT_SUPPORTED;"
      ],
      [
        182,
        "        }"
      ],
      [
        183,
        "        physical_table[0] = vip_physical;"
      ],
      [
        184,
        "        size_table[0] = SIZE_CAST(vip_uint32_t, size);"
      ],
      [
        185,
        "        param.alloc_flag = VIPDRV_VIDEO_MEM_ALLOC_MAP_USER;"
      ],
      [
        186,
        "        param.memory_type = VIP_BUFFER_FROM_PHY_TYPE_HOST;"
      ],
      [
        187,
        "        param.physical_num = 1;"
      ],
      [
        188,
        "        param.physical_table = physical_table;"
      ],
      [
        189,
        "        param.size_table = size_table;"
      ],
      [
        190,
        "        param.device_vis = network->device->device_vis;"
      ],
      [
        191,
        "        param.device_index = network->device->index;"
      ],
      [
        192,
        "        status = viphal_wrap_userphysical(&param, &mem_id, &logical, &vip_virtual);"
      ],
      [
        193,
        "        if (status != VIP_SUCCESS) {"
      ],
      [
        194,
        "            vip_error(\"create buffer from phy=0x%x, size=0x%xbytes\\n\", vip_physical, size);"
      ],
      [
        195,
        "            return status;"
      ],
      [
        196,
        "        }"
      ],
      [
        197,
        "        network->flash.physical = vip_virtual;"
      ],
      [
        198,
        "        network->flash.logical = logical;"
      ],
      [
        199,
        "        network->flash.size = size;"
      ],
      [
        200,
        "        network->flash.mem_id = mem_id;"
      ],
      [
        201,
        "        if (vip_physical != vip_virtual) {"
      ],
      [
        202,
        "            vip_error(\"nbg flash PA=0x%x, VA=0x%x\\n\", vip_physical, vip_virtual);"
      ],
      [
        203,
        "        }"
      ],
      [
        204,
        "    }"
      ],
      [
        205,
        "#endif"
      ],
      [
        206,
        "    return status;"
      ],
      [
        207,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_create_network": {
    "fn": "vip_create_network",
    "file": "nbg_linker/nbg_lk.c",
    "line": 513,
    "endLine": 673,
    "sig": "VIP_API vip_status_e vip_create_network(IN vip_create_network_param_t* param, IN vip_uint32_t param_size, OUT vip_network* network)",
    "params": [
      {
        "name": "vip_network_t",
        "type": "struct/ctx",
        "val": "L514 RAM 解析 \"VPMN\" 64B 与 16 段 (零 ioctl / 0 显存池)",
        "note": "在用户态内存中构造 _vip_network，验证 magic=\"VPMN\" 并解析 nbg_fmt_descriptor_t 节区（尚不触发 ioctl 或申请 NPU 显存池）。",
        "structId": "vip_network_t"
      }
    ],
    "callers": [
      "llm_network_create (vip_llm_network.cc:370)",
      "llm_network_create_need_loop (vip_llm_network.cc:287)",
      "ta_runtime_dup_network (ta-runtime-api.c:1122)",
      "ta_runtime_load_model_at_ddr (ta-runtime-api.c:325)",
      "ta_runtime_load_model_from_file (ta-runtime-api.c:437)",
      "vpm_create_network (vpm_run.c:1674)"
    ],
    "callees": [
      "nbglk_get_context",
      "viphal_allocate_memory",
      "viphal_zero_memory",
      "nbglk_network_init_debug",
      "nbglk_network_create_debug",
      "nbglk_flexa_init_property",
      "nbg_create_network_from_file",
      "nbg_create_network_from_memory",
      "nbglk_map_flash_videomemory",
      "nbglk_coeff_shared_update_coeff_pd",
      "nbg_create_network_from_network",
      "nbglk_hashmap_full",
      "nbglk_hashmap_expand",
      "nbglk_hashmap_insert",
      "viphal_os_create_mutex",
      "nbglk_destroy_network",
      "viphal_free_memory"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: llm_network_create (vip_llm_network.cc:370), llm_network_create_need_loop (vip_llm_network.cc:287), ta_runtime_dup_network (ta-runtime-api.c:1122)",
      "triggerSteps": [
        {
          "lbl": "Caller: llm_network_create (vip_llm_network.cc:370)",
          "depth": 0,
          "loc": "llm_network_create (vip_llm_network.cc:370)",
          "desc": "Code-Graph 实证上层调用: llm_network_create (vip_llm_network.cc:370)"
        },
        {
          "lbl": "Caller: llm_network_create_need_loop (vip_llm_network.cc:287)",
          "depth": 1,
          "loc": "llm_network_create_need_loop (vip_llm_network.cc:287)",
          "desc": "Code-Graph 实证上层调用: llm_network_create_need_loop (vip_llm_network.cc:287)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "vip_create_network()"
    },
    "lines": [
      [
        513,
        "VIP_API"
      ],
      [
        514,
        "vip_status_e vip_create_network(IN vip_create_network_param_t* param, IN vip_uint32_t param_size,"
      ],
      [
        515,
        "                                OUT vip_network* network)"
      ],
      [
        516,
        "{"
      ],
      [
        517,
        "    vip_network nw = VIP_NULL;"
      ],
      [
        518,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        519,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        520,
        "    VIP_FUNC_ENTER"
      ],
      [
        521,
        ""
      ],
      [
        522,
        "    if (VIP_NULL == param) {"
      ],
      [
        523,
        "        vip_error(\"create param is NULL\\n\");"
      ],
      [
        524,
        "        VIP_FUNC_EXIT"
      ],
      [
        525,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        526,
        "    }"
      ],
      [
        527,
        "    if (sizeof(vip_create_network_param_t) != param_size) {"
      ],
      [
        528,
        "        vip_error(\"wrong param size=%d\\n\", param_size);"
      ],
      [
        529,
        "        VIP_FUNC_EXIT"
      ],
      [
        530,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        531,
        "    }"
      ],
      [
        532,
        "    if (!((VIP_NET_CREATE_PROP_FROM_NBG | VIP_NET_CREATE_PROP_FROM_NETWORK) & param->prop)) {"
      ],
      [
        533,
        "        vip_error(\"no source prop=0x%x\\n\", param->prop);"
      ],
      [
        534,
        "        VIP_FUNC_EXIT"
      ],
      [
        535,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        536,
        "    }"
      ],
      [
        537,
        "    if (param->device_index >= nbglk_get_context()->device_count) {"
      ],
      [
        538,
        "        vip_error(\"wrong device index=%d\\n\", param->device_index);"
      ],
      [
        539,
        "        VIP_FUNC_EXIT"
      ],
      [
        540,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        541,
        "    }"
      ],
      [
        542,
        ""
      ],
      [
        543,
        "    status = viphal_allocate_memory(sizeof(vip_network_t), (void**)&nw);"
      ],
      [
        544,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        545,
        "        vip_error(\"allocate memory for network object\\n\");"
      ],
      [
        546,
        "        VIP_FUNC_EXIT"
      ],
      [
        547,
        "        return status;"
      ],
      [
        548,
        "    }"
      ],
      [
        549,
        "    viphal_zero_memory(nw, sizeof(vip_network_t));"
      ],
      [
        550,
        "    nw->context = nbglk_get_context();"
      ],
      [
        551,
        "    nbglk_network_init_debug(nw);"
      ],
      [
        552,
        "    nbglk_network_create_debug(nw, (vip_uint32_t)param->prop);"
      ],
      [
        553,
        "#if vpmdFLEXA_DMA"
      ],
      [
        554,
        "    nbglk_flexa_init_property(nw);"
      ],
      [
        555,
        "#endif"
      ],
      [
        556,
        ""
      ],
      [
        557,
        "    /* initialize the network */"
      ],
      [
        558,
        "    nw->object.type = NBGLK_OBJ_NETWORK;"
      ],
      [
        559,
        "    nw->create_type = NBG_CREATE_NETWORK_FROM_NONE;"
      ],
      [
        560,
        "    nw->dup_type = NBGLK_DUP_NONE;"
      ],
      [
        561,
        "    nw->device = &nw->context->devices[param->device_index];"
      ],
      [
        562,
        "    if (VIP_NET_CREATE_PROP_LAZY_ALLOC & param->prop) {"
      ],
      [
        563,
        "        nw->lazy_alloc = 1;"
      ],
      [
        564,
        "    }"
      ],
      [
        565,
        ""
      ],
      [
        566,
        "    if (VIP_NET_CREATE_PROP_FROM_NETWORK & param->prop) {"
      ],
      [
        567,
        "        vip_network_t* src_net = param->net.src_network;"
      ],
      [
        568,
        "        if (VIP_NULL == src_net) {"
      ],
      [
        569,
        "            vip_error(\"src_network is NULL then crte network from NETWORK prop=0x%x setting\\n\", param->prop);"
      ],
      [
        570,
        "            vipGoOnError(VIP_ERROR_INVALID_NETWORK);"
      ],
      [
        571,
        "        }"
      ],
      [
        572,
        "        NBGLK_INITIALIZE_CHECK(src_net);"
      ],
      [
        573,
        "        if (param->net.type != VIP_NET_CREATE_NET_SHARE_COEFF) {"
      ],
      [
        574,
        "            vip_error(\"not support create network net type=0x%x\\n\", param->nbg.type);"
      ],
      [
        575,
        "            vipGoOnError(VIP_ERROR_INVALID_NETWORK);"
      ],
      [
        576,
        "        }"
      ],
      [
        577,
        "        /* share coeff not support dup network repeatedly */"
      ],
      [
        578,
        "    /* ... (161 lines total; see L513-673) ... */"
      ],
      [
        673,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_dup_network": {
    "fn": "vip_dup_network",
    "file": "nbg_linker/nbg_lk.c",
    "line": 314,
    "endLine": 435,
    "sig": "VIP_API vip_status_e vip_dup_network(IN const void* data, IN vip_uint32_t size_of_data, IN vip_dup_network_type_e type, IN vip_network network, OUT vip_network* dup_network)",
    "params": [],
    "callers": [],
    "callees": [
      "viphal_allocate_memory",
      "viphal_zero_memory",
      "nbglk_get_context",
      "nbglk_network_init_debug",
      "nbglk_network_create_debug",
      "nbg_create_network_from_file",
      "nbg_create_network_from_memory",
      "nbglk_map_flash_address",
      "nbglk_coeff_shared_update_coeff_pd",
      "nbg_create_network_from_network",
      "viphal_os_create_mutex",
      "nbglk_destroy_network",
      "viphal_free_memory"
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "summary": "vip_dup_network() 在当前仓 Code-Graph 上层入度为 0 (独立/导出或静态辅助函数)",
      "triggerSteps": [],
      "targetLabel": "vip_dup_network()"
    },
    "lines": [
      [
        314,
        "VIP_API"
      ],
      [
        315,
        "vip_status_e vip_dup_network(IN const void* data, IN vip_uint32_t size_of_data,"
      ],
      [
        316,
        "                             IN vip_dup_network_type_e type, IN vip_network network,"
      ],
      [
        317,
        "                             OUT vip_network* dup_network)"
      ],
      [
        318,
        "{"
      ],
      [
        319,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        320,
        "    vip_network nw = VIP_NULL;"
      ],
      [
        321,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        322,
        "    NBGLK_INITIALIZE_CHECK(network);"
      ],
      [
        323,
        "    VIP_FUNC_ENTER"
      ],
      [
        324,
        ""
      ],
      [
        325,
        "    if (!network || !dup_network) {"
      ],
      [
        326,
        "        vip_error(\"unexpected null inputs.\\n\");"
      ],
      [
        327,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        328,
        "    }"
      ],
      [
        329,
        ""
      ],
      [
        330,
        "    /* share coeff support repeatedly dup */"
      ],
      [
        331,
        "    if (NBGLK_FROM_NETWORK_DUP_COMMAND == network->dup_type) {"
      ],
      [
        332,
        "        vip_error(\"share cmd network can't be dup network.it must be created by vip_create_network\\n\");"
      ],
      [
        333,
        "        vipGoOnError(VIP_ERROR_NOT_SUPPORTED);"
      ],
      [
        334,
        "    }"
      ],
      [
        335,
        ""
      ],
      [
        336,
        "    if ((type & VIP_DUP_FOR_CMD_BY_NBG) && network->nbg_desc.fixed.header.version < 0x00010018) {"
      ],
      [
        337,
        "        vip_error(\"nbg version is 0x%08x, not support dup cmd\\n\", network->nbg_desc.fixed.header.version);"
      ],
      [
        338,
        "        vipGoOnError(VIP_ERROR_NOT_SUPPORTED);"
      ],
      [
        339,
        "    }"
      ],
      [
        340,
        ""
      ],
      [
        341,
        "    if ((type & VIP_DUP_FOR_CMD_BY_NETWORK) && VIP_NET_CREATED == network->network_state) {"
      ],
      [
        342,
        "        vip_error(\"dup network, please prepare original network first\\n\");"
      ],
      [
        343,
        "        vipGoOnError(VIP_ERROR_NOT_SUPPORTED);"
      ],
      [
        344,
        "    }"
      ],
      [
        345,
        ""
      ],
      [
        346,
        "    if (VIP_NET_CREATED == network->network_state && (1 == network->lazy_alloc)) {"
      ],
      [
        347,
        "        vip_error(\"dup network, original network is lazy alloc, pls prepare firstly\\n\");"
      ],
      [
        348,
        "        vipGoOnError(VIP_ERROR_NOT_SUPPORTED);"
      ],
      [
        349,
        "    }"
      ],
      [
        350,
        ""
      ],
      [
        351,
        "    status = viphal_allocate_memory(sizeof(vip_network_t), (void**)&nw);"
      ],
      [
        352,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        353,
        "        vip_error(\"allocate memory for network object\\n\");"
      ],
      [
        354,
        "        VIP_FUNC_EXIT"
      ],
      [
        355,
        "        return status;"
      ],
      [
        356,
        "    }"
      ],
      [
        357,
        "    viphal_zero_memory(nw, sizeof(vip_network_t));"
      ],
      [
        358,
        ""
      ],
      [
        359,
        "    nw->context = nbglk_get_context();"
      ],
      [
        360,
        "    nbglk_network_init_debug(nw);"
      ],
      [
        361,
        "    nbglk_network_create_debug(nw, (vip_uint32_t)type);"
      ],
      [
        362,
        ""
      ],
      [
        363,
        "    nw->object.type = NBGLK_OBJ_NETWORK;"
      ],
      [
        364,
        "    nw->parent_network = network;"
      ],
      [
        365,
        "    /* network default works on device0 */"
      ],
      [
        366,
        "    nw->device = &nw->context->devices[0];"
      ],
      [
        367,
        "    nw->create_type = NBG_CREATE_NETWORK_FROM_NONE;"
      ],
      [
        368,
        ""
      ],
      [
        369,
        "    if (type & VIP_DUP_FOR_CMD_BY_NBG) {"
      ],
      [
        370,
        "        nw->dup_type = NBGLK_FROM_NBG_DUP_COMMAND;"
      ],
      [
        371,
        "        if (type & VIP_DUP_FROM_NBG_FILE) {"
      ],
      [
        372,
        "            nw->create_type = NBG_CREATE_NETWORK_FROM_FILE;"
      ],
      [
        373,
        "            status = nbg_create_network_from_file(nw, (vip_char_t_ptr)data, 0);"
      ],
      [
        374,
        "        } else if (type & VIP_DUP_FROM_NBG_MEMORY) {"
      ],
      [
        375,
        "            nw->create_type = NBG_CREATE_NETWORK_FROM_MEMORY;"
      ],
      [
        376,
        "            status = nbg_create_network_from_memory(nw, data, size_of_data);"
      ],
      [
        377,
        "        } else if (type & VIP_DUP_FROM_NBG_FLASH) {"
      ],
      [
        378,
        "            nw->create_type = NBG_CREATE_NETWORK_FROM_FLASH;"
      ],
      [
        379,
        "    /* ... (122 lines total; see L314-435) ... */"
      ],
      [
        435,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_weak_dup_network": {
    "fn": "vip_weak_dup_network",
    "file": "nbg_linker/nbg_lk.c",
    "line": 450,
    "endLine": 505,
    "sig": "VIP_API vip_status_e vip_weak_dup_network(IN vip_network network, OUT vip_network* dup_network)",
    "params": [],
    "callers": [],
    "callees": [
      "viphal_allocate_memory",
      "nbg_create_network_from_network",
      "nbglk_prepare_network_from_friend",
      "viphal_os_create_mutex",
      "nbglk_destroy_network",
      "viphal_free_memory"
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "summary": "vip_weak_dup_network() 在当前仓 Code-Graph 上层入度为 0 (独立/导出或静态辅助函数)",
      "triggerSteps": [],
      "targetLabel": "vip_weak_dup_network()"
    },
    "lines": [
      [
        450,
        "VIP_API"
      ],
      [
        451,
        "vip_status_e vip_weak_dup_network(IN vip_network network, OUT vip_network* dup_network)"
      ],
      [
        452,
        "{"
      ],
      [
        453,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        454,
        "    vip_network copy = VIP_NULL;"
      ],
      [
        455,
        "    VIP_FUNC_ENTER"
      ],
      [
        456,
        ""
      ],
      [
        457,
        "    if (!network || !dup_network) {"
      ],
      [
        458,
        "        vip_error(\"Unexpected null inputs.\");"
      ],
      [
        459,
        "        return VIP_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        460,
        "    }"
      ],
      [
        461,
        "    if (VIP_NET_CREATED == network->network_state) {"
      ],
      [
        462,
        "        vip_error(\"dup network, please prepare original network first\\n\");"
      ],
      [
        463,
        "        vipGoOnError(VIP_ERROR_NOT_SUPPORTED);"
      ],
      [
        464,
        "    }"
      ],
      [
        465,
        "    if (network->nbg_desc.net_info.core_count > 1) {"
      ],
      [
        466,
        "        vip_error(\"dup network not support core count=%d\\n\", network->nbg_desc.net_info.core_count);"
      ],
      [
        467,
        "        vipGoOnError(VIP_ERROR_NOT_SUPPORTED);"
      ],
      [
        468,
        "    }"
      ],
      [
        469,
        "    status = viphal_allocate_memory(sizeof(vip_network_t), (void**)&copy);"
      ],
      [
        470,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        471,
        "        vip_error(\"allocate memory for network object\\n\");"
      ],
      [
        472,
        "        vipGoOnError(status);"
      ],
      [
        473,
        "    }"
      ],
      [
        474,
        ""
      ],
      [
        475,
        "    status = nbg_create_network_from_network(network, copy);"
      ],
      [
        476,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        477,
        "        vip_error(\"create dup network status=%d\\n\", status);"
      ],
      [
        478,
        "        vipGoOnError(VIP_ERROR_FAILURE);"
      ],
      [
        479,
        "    }"
      ],
      [
        480,
        ""
      ],
      [
        481,
        "    status = nbglk_prepare_network_from_friend(copy);"
      ],
      [
        482,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        483,
        "        vip_error(\"prepare dup network status=%d\\n\", status);"
      ],
      [
        484,
        "        vipGoOnError(VIP_ERROR_FAILURE);"
      ],
      [
        485,
        "    }"
      ],
      [
        486,
        ""
      ],
      [
        487,
        "    *dup_network = copy;"
      ],
      [
        488,
        "#if vpmdENABLE_MULTIPLE_TASK"
      ],
      [
        489,
        "    status = viphal_os_create_mutex(&copy->repatch_mutex);"
      ],
      [
        490,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        491,
        "        vip_error(\"create network repatch_mutex\\n\");"
      ],
      [
        492,
        "        vipGoOnError(status);"
      ],
      [
        493,
        "    }"
      ],
      [
        494,
        "#endif"
      ],
      [
        495,
        "    VIP_FUNC_EXIT"
      ],
      [
        496,
        "    return status;"
      ],
      [
        497,
        "onError:"
      ],
      [
        498,
        "    *dup_network = VIP_NULL;"
      ],
      [
        499,
        "    if (copy != VIP_NULL) {"
      ],
      [
        500,
        "        nbglk_destroy_network(copy);"
      ],
      [
        501,
        "        viphal_free_memory(copy);"
      ],
      [
        502,
        "    }"
      ],
      [
        503,
        "    VIP_FUNC_EXIT"
      ],
      [
        504,
        "    return status;"
      ],
      [
        505,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_destroy_network": {
    "fn": "vip_destroy_network",
    "file": "nbg_linker/nbg_lk.c",
    "line": 679,
    "endLine": 693,
    "sig": "VIP_API vip_status_e vip_destroy_network(IN vip_network network)",
    "params": [],
    "callers": [
      "destroy_network (vpm_run.c:1054)",
      "llm_network_destroy (vip_llm_network.cc:228)",
      "llm_task_run (vip_llm_task.cc:384)",
      "ta_runtime_destroy_context (ta-runtime-api.c:779)",
      "ta_runtime_dup_network (ta-runtime-api.c:1192)",
      "ta_runtime_load_model_at_ddr (ta-runtime-api.c:400)",
      "ta_runtime_load_model_from_file (ta-runtime-api.c:499)"
    ],
    "callees": [
      "nbglk_destroy_network",
      "viphal_free_memory"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: destroy_network (vpm_run.c:1054), llm_network_destroy (vip_llm_network.cc:228), llm_task_run (vip_llm_task.cc:384)",
      "triggerSteps": [
        {
          "lbl": "Caller: destroy_network (vpm_run.c:1054)",
          "depth": 0,
          "loc": "destroy_network (vpm_run.c:1054)",
          "desc": "Code-Graph 实证上层调用: destroy_network (vpm_run.c:1054)"
        },
        {
          "lbl": "Caller: llm_network_destroy (vip_llm_network.cc:228)",
          "depth": 1,
          "loc": "llm_network_destroy (vip_llm_network.cc:228)",
          "desc": "Code-Graph 实证上层调用: llm_network_destroy (vip_llm_network.cc:228)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "vip_destroy_network()"
    },
    "lines": [
      [
        679,
        "VIP_API"
      ],
      [
        680,
        "vip_status_e vip_destroy_network(IN vip_network network)"
      ],
      [
        681,
        "{"
      ],
      [
        682,
        "    vip_network_t* nw = (vip_network_t*)network;"
      ],
      [
        683,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        684,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        685,
        "    VIP_FUNC_ENTER"
      ],
      [
        686,
        "    status = nbglk_destroy_network(network);"
      ],
      [
        687,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        688,
        "        vip_error(\"destroy network=%p\\n\", network);"
      ],
      [
        689,
        "    }"
      ],
      [
        690,
        "    status = viphal_free_memory(nw);"
      ],
      [
        691,
        "    VIP_FUNC_EXIT"
      ],
      [
        692,
        "    return status;"
      ],
      [
        693,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_query_network": {
    "fn": "vip_query_network",
    "file": "nbg_linker/nbg_lk.c",
    "line": 701,
    "endLine": 711,
    "sig": "VIP_API vip_status_e vip_query_network(IN vip_network network, IN vip_enum property, OUT void* value)",
    "params": [],
    "callers": [
      "inference_profile (vpm_run.c:2483)",
      "llm_mem_init_nbg_memory_pool (vip_llm_memory.cc:66)",
      "llm_mem_io_update_nbg_dup_networks_set_offset (vip_llm_memory.cc:465)",
      "llm_network_check_result (vip_llm_network.cc:834)",
      "llm_network_create_input_buffer (vip_llm_network.cc:513)",
      "llm_network_create_output_buffer (vip_llm_network.cc:615)",
      "llm_network_query_memory (vip_llm_network.cc:738)",
      "set_nbg_layer_dump (vpm_run.c:2947)",
      "ta_runtime_dup_network (ta-runtime-api.c:1155)",
      "ta_runtime_load_model_at_ddr (ta-runtime-api.c:358)",
      "ta_runtime_load_model_from_file (ta-runtime-api.c:465)",
      "ta_runtime_query (ta-runtime-api.c:566)",
      "ta_runtime_query_inout (ta-runtime-api.c:223)",
      "vpm_check_result (vpm_run.c:2527)",
      "vpm_create_network (vpm_run.c:1723)",
      "vpm_generate_exe_nbg (vpm_run.c:2967)"
    ],
    "callees": [
      "nbglk_query_network"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: inference_profile (vpm_run.c:2483), llm_mem_init_nbg_memory_pool (vip_llm_memory.cc:66), llm_mem_io_update_nbg_dup_networks_set_offset (vip_llm_memory.cc:465)",
      "triggerSteps": [
        {
          "lbl": "Caller: inference_profile (vpm_run.c:2483)",
          "depth": 0,
          "loc": "inference_profile (vpm_run.c:2483)",
          "desc": "Code-Graph 实证上层调用: inference_profile (vpm_run.c:2483)"
        },
        {
          "lbl": "Caller: llm_mem_init_nbg_memory_pool (vip_llm_memory.cc:66)",
          "depth": 1,
          "loc": "llm_mem_init_nbg_memory_pool (vip_llm_memory.cc:66)",
          "desc": "Code-Graph 实证上层调用: llm_mem_init_nbg_memory_pool (vip_llm_memory.cc:66)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "vip_query_network()"
    },
    "lines": [
      [
        701,
        "VIP_API"
      ],
      [
        702,
        "vip_status_e vip_query_network(IN vip_network network, IN vip_enum property, OUT void* value)"
      ],
      [
        703,
        "{"
      ],
      [
        704,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        705,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        706,
        "    NBGLK_INITIALIZE_CHECK(network);"
      ],
      [
        707,
        "    VIP_FUNC_ENTER"
      ],
      [
        708,
        "    status = nbglk_query_network(network, property, value);"
      ],
      [
        709,
        "    VIP_FUNC_EXIT"
      ],
      [
        710,
        "    return status;"
      ],
      [
        711,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_set_network": {
    "fn": "vip_set_network",
    "file": "nbg_linker/nbg_lk.c",
    "line": 719,
    "endLine": 729,
    "sig": "VIP_API vip_status_e vip_set_network(IN vip_network network, IN vip_enum property, IN void* value)",
    "params": [],
    "callers": [
      "llm_mem_init_nbg_memory_pool (vip_llm_memory.cc:107)",
      "llm_mem_set_nbg_memory_pool (vip_llm_memory.cc:195)",
      "llm_network_set (vip_llm_network.cc:479)",
      "llm_task_run (vip_llm_task.cc:280)",
      "set_nbg_layer_dump (vpm_run.c:2941)",
      "ta_runtime_dup_network (ta-runtime-api.c:1136)",
      "ta_runtime_load_model_at_ddr (ta-runtime-api.c:339)",
      "ta_runtime_load_model_from_file (ta-runtime-api.c:451)",
      "vpm_set_network (vpm_run.c:1884)"
    ],
    "callees": [
      "nbglk_set_network"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: llm_mem_init_nbg_memory_pool (vip_llm_memory.cc:107), llm_mem_set_nbg_memory_pool (vip_llm_memory.cc:195), llm_network_set (vip_llm_network.cc:479)",
      "triggerSteps": [
        {
          "lbl": "Caller: llm_mem_init_nbg_memory_pool (vip_llm_memory.cc:107)",
          "depth": 0,
          "loc": "llm_mem_init_nbg_memory_pool (vip_llm_memory.cc:107)",
          "desc": "Code-Graph 实证上层调用: llm_mem_init_nbg_memory_pool (vip_llm_memory.cc:107)"
        },
        {
          "lbl": "Caller: llm_mem_set_nbg_memory_pool (vip_llm_memory.cc:195)",
          "depth": 1,
          "loc": "llm_mem_set_nbg_memory_pool (vip_llm_memory.cc:195)",
          "desc": "Code-Graph 实证上层调用: llm_mem_set_nbg_memory_pool (vip_llm_memory.cc:195)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "vip_set_network()"
    },
    "lines": [
      [
        719,
        "VIP_API"
      ],
      [
        720,
        "vip_status_e vip_set_network(IN vip_network network, IN vip_enum property, IN void* value)"
      ],
      [
        721,
        "{"
      ],
      [
        722,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        723,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        724,
        "    NBGLK_INITIALIZE_CHECK(network);"
      ],
      [
        725,
        "    VIP_FUNC_ENTER"
      ],
      [
        726,
        "    status = nbglk_set_network(network, property, value);"
      ],
      [
        727,
        "    VIP_FUNC_EXIT"
      ],
      [
        728,
        "    return status;"
      ],
      [
        729,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_prepare_network": {
    "fn": "vip_prepare_network",
    "file": "nbg_linker/nbg_lk.c",
    "line": 736,
    "endLine": 780,
    "sig": "VIP_API vip_status_e vip_prepare_network(IN vip_network network)",
    "params": [
      {
        "name": "nbg_fmt_descriptor_t",
        "type": "struct/ctx",
        "val": "L736 nbglk_prepare_network: 分配显存池 + 40VA Patch + 分段",
        "note": "通过 libVIPhal ALLOC_VIDEOMEMORY 申请 Coeff 与 memory_pool，执行 40-bit VA 补丁重定位，切分 NPU/CPU Y型段。",
        "structId": "nbg_fmt_descriptor_t"
      }
    ],
    "callers": [
      "llm_network_create_need_loop (vip_llm_network.cc:297)",
      "llm_network_prepare (vip_llm_network.cc:431)",
      "llm_phase_dup_network (vip_llm_phase_info.cc:1409)",
      "llm_task_run (vip_llm_task.cc:266)",
      "main (vpm_run.c:3177)",
      "ta_runtime_dup_network (ta-runtime-api.c:1147)",
      "ta_runtime_load_model_at_ddr (ta-runtime-api.c:350)",
      "ta_runtime_load_model_from_file (ta-runtime-api.c:458)",
      "ta_runtime_run_network (ta-runtime-api.c:975)"
    ],
    "callees": [
      "viphal_task_set_featurebit",
      "viphal_query_hw_feature",
      "nbglk_capture_init",
      "nbglk_prepare_network_from_friend",
      "nbglk_prepare_network",
      "nbglk_finish_network"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: llm_network_create_need_loop (vip_llm_network.cc:297), llm_network_prepare (vip_llm_network.cc:431), llm_phase_dup_network (vip_llm_phase_info.cc:1409)",
      "triggerSteps": [
        {
          "lbl": "Caller: llm_network_create_need_loop (vip_llm_network.cc:297)",
          "depth": 0,
          "loc": "llm_network_create_need_loop (vip_llm_network.cc:297)",
          "desc": "Code-Graph 实证上层调用: llm_network_create_need_loop (vip_llm_network.cc:297)"
        },
        {
          "lbl": "Caller: llm_network_prepare (vip_llm_network.cc:431)",
          "depth": 1,
          "loc": "llm_network_prepare (vip_llm_network.cc:431)",
          "desc": "Code-Graph 实证上层调用: llm_network_prepare (vip_llm_network.cc:431)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "vip_prepare_network()"
    },
    "lines": [
      [
        736,
        "VIP_API"
      ],
      [
        737,
        "vip_status_e vip_prepare_network(IN vip_network network)"
      ],
      [
        738,
        "{"
      ],
      [
        739,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        740,
        "    viphal_task_featurebit_t feature = {0};"
      ],
      [
        741,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        742,
        "    NBGLK_INITIALIZE_CHECK(network);"
      ],
      [
        743,
        "    VIP_FUNC_ENTER"
      ],
      [
        744,
        "    vip_info(\"start prepare network=%p\\n\", network);"
      ],
      [
        745,
        ""
      ],
      [
        746,
        "    feature.cnn_profile = (network->ft_debug.cnn_profile > 0) ? 1 : 0;"
      ],
      [
        747,
        "    feature.bypass_sbmit = network->ft_debug.bypass_sbmit;"
      ],
      [
        748,
        "    feature.preload_vipsram = (network->appset_info.preload_vipsram > 0) ? 1 : 0;"
      ],
      [
        749,
        "    feature.app_profile = network->ft_debug.app_profile;"
      ],
      [
        750,
        "    feature.bw_profile = network->ft_debug.bw_profile;"
      ],
      [
        751,
        "    vipOnError(viphal_task_set_featurebit(network->task_id, &feature));"
      ],
      [
        752,
        ""
      ],
      [
        753,
        "    if (vip_true_e == viphal_query_hw_feature(network->device->index, VIP_FEATURE_MMU_40VA)) {"
      ],
      [
        754,
        "        if (network->nbg_desc.net_info.address_width != 40) {"
      ],
      [
        755,
        "            vip_error(\"HW is 40bit VA then NBG address_width=%d\\n\", network->nbg_desc.net_info.address_width);"
      ],
      [
        756,
        "            vipGoOnError(VIP_ERROR_NOT_SUPPORTED);"
      ],
      [
        757,
        "        }"
      ],
      [
        758,
        "    }"
      ],
      [
        759,
        ""
      ],
      [
        760,
        "#if vpmdENABLE_CAPTURE"
      ],
      [
        761,
        "    if (network->ft_debug.hal_capture) {"
      ],
      [
        762,
        "        vipOnError(nbglk_capture_init(network, VIP_NULL, NBGLK_CAPTURE_TYPE_CAP));"
      ],
      [
        763,
        "    }"
      ],
      [
        764,
        "#endif"
      ],
      [
        765,
        ""
      ],
      [
        766,
        "    if (NBGLK_FROM_NETWORK_DUP_COMMAND == network->dup_type) {"
      ],
      [
        767,
        "        status = nbglk_prepare_network_from_friend(network);"
      ],
      [
        768,
        "    } else {"
      ],
      [
        769,
        "        status = nbglk_prepare_network(network);"
      ],
      [
        770,
        "    }"
      ],
      [
        771,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        772,
        "        vip_error(\"prepare network.\\n\");"
      ],
      [
        773,
        "        nbg_fmt_dump_desc(&network->nbg_desc);"
      ],
      [
        774,
        "        nbglk_finish_network(network);"
      ],
      [
        775,
        "    }"
      ],
      [
        776,
        ""
      ],
      [
        777,
        "onError:"
      ],
      [
        778,
        "    VIP_FUNC_EXIT"
      ],
      [
        779,
        "    return status;"
      ],
      [
        780,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_query_input": {
    "fn": "vip_query_input",
    "file": "nbg_linker/nbg_lk.c",
    "line": 788,
    "endLine": 799,
    "sig": "VIP_API vip_status_e vip_query_input(IN vip_network network, IN vip_uint32_t index, IN vip_enum property, OUT void* value)",
    "params": [],
    "callers": [
      "get_input_size (vip_llm_network.cc:83)",
      "get_tensor_data (vip_llm_util.cc:320)",
      "get_tensor_data (vpm_run.c:1001)",
      "nbglk_flexa_dma_generate_global_cmd (nbg_lk_flexa.c:4384)",
      "nbglk_set_flexa_dma_denoise_postprocess (nbg_lk_flexa.c:8221)",
      "vpm_create_network (vpm_run.c:1736)"
    ],
    "callees": [
      "nbglk_query_input"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: get_input_size (vip_llm_network.cc:83), get_tensor_data (vip_llm_util.cc:320), get_tensor_data (vpm_run.c:1001)",
      "triggerSteps": [
        {
          "lbl": "Caller: get_input_size (vip_llm_network.cc:83)",
          "depth": 0,
          "loc": "get_input_size (vip_llm_network.cc:83)",
          "desc": "Code-Graph 实证上层调用: get_input_size (vip_llm_network.cc:83)"
        },
        {
          "lbl": "Caller: get_tensor_data (vip_llm_util.cc:320)",
          "depth": 1,
          "loc": "get_tensor_data (vip_llm_util.cc:320)",
          "desc": "Code-Graph 实证上层调用: get_tensor_data (vip_llm_util.cc:320)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "vip_query_input()"
    },
    "lines": [
      [
        788,
        "VIP_API"
      ],
      [
        789,
        "vip_status_e vip_query_input(IN vip_network network, IN vip_uint32_t index, IN vip_enum property,"
      ],
      [
        790,
        "                             OUT void* value)"
      ],
      [
        791,
        "{"
      ],
      [
        792,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        793,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        794,
        "    NBGLK_INITIALIZE_CHECK(network);"
      ],
      [
        795,
        "    VIP_FUNC_ENTER"
      ],
      [
        796,
        "    status = nbglk_query_input(network, index, property, value);"
      ],
      [
        797,
        "    VIP_FUNC_EXIT"
      ],
      [
        798,
        "    return status;"
      ],
      [
        799,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_query_output": {
    "fn": "vip_query_output",
    "file": "nbg_linker/nbg_lk.c",
    "line": 807,
    "endLine": 818,
    "sig": "VIP_API vip_status_e vip_query_output(IN vip_network network, IN vip_uint32_t index, IN vip_enum property, OUT void* value)",
    "params": [],
    "callers": [
      "get_output_element (vip_llm_network.cc:27)",
      "get_output_size (vip_llm_network.cc:55)",
      "llm_network_check_result (vip_llm_network.cc:854)",
      "nbglk_flexa_dma_generate_global_cmd (nbg_lk_flexa.c:4389)",
      "nbglk_set_flexa_dma_denoise_postprocess (nbg_lk_flexa.c:8226)",
      "vpm_check_result (vpm_run.c:2536)",
      "vpm_create_network (vpm_run.c:1797)"
    ],
    "callees": [
      "nbglk_query_output"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: get_output_element (vip_llm_network.cc:27), get_output_size (vip_llm_network.cc:55), llm_network_check_result (vip_llm_network.cc:854)",
      "triggerSteps": [
        {
          "lbl": "Caller: get_output_element (vip_llm_network.cc:27)",
          "depth": 0,
          "loc": "get_output_element (vip_llm_network.cc:27)",
          "desc": "Code-Graph 实证上层调用: get_output_element (vip_llm_network.cc:27)"
        },
        {
          "lbl": "Caller: get_output_size (vip_llm_network.cc:55)",
          "depth": 1,
          "loc": "get_output_size (vip_llm_network.cc:55)",
          "desc": "Code-Graph 实证上层调用: get_output_size (vip_llm_network.cc:55)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "vip_query_output()"
    },
    "lines": [
      [
        807,
        "VIP_API"
      ],
      [
        808,
        "vip_status_e vip_query_output(IN vip_network network, IN vip_uint32_t index, IN vip_enum property,"
      ],
      [
        809,
        "                              OUT void* value)"
      ],
      [
        810,
        "{"
      ],
      [
        811,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        812,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        813,
        "    NBGLK_INITIALIZE_CHECK(network);"
      ],
      [
        814,
        "    VIP_FUNC_ENTER"
      ],
      [
        815,
        "    status = nbglk_query_output(network, index, property, value);"
      ],
      [
        816,
        "    VIP_FUNC_EXIT"
      ],
      [
        817,
        "    return status;"
      ],
      [
        818,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_set_input": {
    "fn": "vip_set_input",
    "file": "nbg_linker/nbg_lk.c",
    "line": 825,
    "endLine": 835,
    "sig": "VIP_API vip_status_e vip_set_input(IN vip_network network, IN vip_uint32_t index, IN vip_buffer input)",
    "params": [],
    "callers": [
      "set_network_input_output (vpm_run.c:2100)",
      "ta_runtime_set_input_cva (ta-runtime-api.c:670)",
      "ta_runtime_set_input_pha (ta-runtime-api.c:725)"
    ],
    "callees": [
      "nbglk_set_input"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: set_network_input_output (vpm_run.c:2100), ta_runtime_set_input_cva (ta-runtime-api.c:670), ta_runtime_set_input_pha (ta-runtime-api.c:725)",
      "triggerSteps": [
        {
          "lbl": "Caller: set_network_input_output (vpm_run.c:2100)",
          "depth": 0,
          "loc": "set_network_input_output (vpm_run.c:2100)",
          "desc": "Code-Graph 实证上层调用: set_network_input_output (vpm_run.c:2100)"
        },
        {
          "lbl": "Caller: ta_runtime_set_input_cva (ta-runtime-api.c:670)",
          "depth": 1,
          "loc": "ta_runtime_set_input_cva (ta-runtime-api.c:670)",
          "desc": "Code-Graph 实证上层调用: ta_runtime_set_input_cva (ta-runtime-api.c:670)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "vip_set_input()"
    },
    "lines": [
      [
        825,
        "VIP_API"
      ],
      [
        826,
        "vip_status_e vip_set_input(IN vip_network network, IN vip_uint32_t index, IN vip_buffer input)"
      ],
      [
        827,
        "{"
      ],
      [
        828,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        829,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        830,
        "    NBGLK_INITIALIZE_CHECK(network);"
      ],
      [
        831,
        "    VIP_FUNC_ENTER"
      ],
      [
        832,
        "    status = nbglk_set_input(network, index, input);"
      ],
      [
        833,
        "    VIP_FUNC_EXIT"
      ],
      [
        834,
        "    return status;"
      ],
      [
        835,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_set_output": {
    "fn": "vip_set_output",
    "file": "nbg_linker/nbg_lk.c",
    "line": 842,
    "endLine": 852,
    "sig": "VIP_API vip_status_e vip_set_output(IN vip_network network, IN vip_uint32_t index, IN vip_buffer output)",
    "params": [],
    "callers": [
      "set_network_input_output (vpm_run.c:2109)",
      "ta_runtime_set_output (ta-runtime-api.c:895)"
    ],
    "callees": [
      "nbglk_set_output"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: set_network_input_output (vpm_run.c:2109), ta_runtime_set_output (ta-runtime-api.c:895)",
      "triggerSteps": [
        {
          "lbl": "Caller: set_network_input_output (vpm_run.c:2109)",
          "depth": 0,
          "loc": "set_network_input_output (vpm_run.c:2109)",
          "desc": "Code-Graph 实证上层调用: set_network_input_output (vpm_run.c:2109)"
        },
        {
          "lbl": "Caller: ta_runtime_set_output (ta-runtime-api.c:895)",
          "depth": 1,
          "loc": "ta_runtime_set_output (ta-runtime-api.c:895)",
          "desc": "Code-Graph 实证上层调用: ta_runtime_set_output (ta-runtime-api.c:895)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "vip_set_output()"
    },
    "lines": [
      [
        842,
        "VIP_API"
      ],
      [
        843,
        "vip_status_e vip_set_output(IN vip_network network, IN vip_uint32_t index, IN vip_buffer output)"
      ],
      [
        844,
        "{"
      ],
      [
        845,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        846,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        847,
        "    NBGLK_INITIALIZE_CHECK(network);"
      ],
      [
        848,
        "    VIP_FUNC_ENTER"
      ],
      [
        849,
        "    status = nbglk_set_output(network, index, output);"
      ],
      [
        850,
        "    VIP_FUNC_EXIT"
      ],
      [
        851,
        "    return status;"
      ],
      [
        852,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_run_network": {
    "fn": "vip_run_network",
    "file": "nbg_linker/nbg_lk.c",
    "line": 858,
    "endLine": 867,
    "sig": "VIP_API vip_status_e vip_run_network(IN vip_network network)",
    "params": [
      {
        "name": "nbg_desc_operation_t",
        "type": "struct/ctx",
        "val": "L858 nbglk_run_network: Y型分段提交 SUBMIT_TASK + CPU Hook",
        "note": "遍历 network->segments 链：硬件段经 libVIPhal SUBMIT_TASK 提交内核，CPU Hook 段在用户态执行。",
        "structId": "nbg_desc_operation_t"
      }
    ],
    "callers": [
      "main (vpm_run.c:3233)",
      "ta_runtime_run_network (ta-runtime-api.c:969)"
    ],
    "callees": [
      "nbglk_run_network"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: main (vpm_run.c:3233), ta_runtime_run_network (ta-runtime-api.c:969)",
      "triggerSteps": [
        {
          "lbl": "Caller: main (vpm_run.c:3233)",
          "depth": 0,
          "loc": "main (vpm_run.c:3233)",
          "desc": "Code-Graph 实证上层调用: main (vpm_run.c:3233)"
        },
        {
          "lbl": "Caller: ta_runtime_run_network (ta-runtime-api.c:969)",
          "depth": 1,
          "loc": "ta_runtime_run_network (ta-runtime-api.c:969)",
          "desc": "Code-Graph 实证上层调用: ta_runtime_run_network (ta-runtime-api.c:969)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "vip_run_network()"
    },
    "lines": [
      [
        858,
        "VIP_API"
      ],
      [
        859,
        "vip_status_e vip_run_network(IN vip_network network)"
      ],
      [
        860,
        "{"
      ],
      [
        861,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        862,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        863,
        "    VIP_FUNC_ENTER"
      ],
      [
        864,
        "    status = nbglk_run_network(network);"
      ],
      [
        865,
        "    VIP_FUNC_EXIT"
      ],
      [
        866,
        "    return status;"
      ],
      [
        867,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_trigger_network": {
    "fn": "vip_trigger_network",
    "file": "nbg_linker/nbg_lk.c",
    "line": 874,
    "endLine": 883,
    "sig": "VIP_API vip_status_e vip_trigger_network(IN vip_network network)",
    "params": [],
    "callers": [],
    "callees": [
      "nbglk_trigger_network"
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "summary": "vip_trigger_network() 在当前仓 Code-Graph 上层入度为 0 (独立/导出或静态辅助函数)",
      "triggerSteps": [],
      "targetLabel": "vip_trigger_network()"
    },
    "lines": [
      [
        874,
        "VIP_API"
      ],
      [
        875,
        "vip_status_e vip_trigger_network(IN vip_network network)"
      ],
      [
        876,
        "{"
      ],
      [
        877,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        878,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        879,
        "    VIP_FUNC_ENTER"
      ],
      [
        880,
        "    status = nbglk_trigger_network(network);"
      ],
      [
        881,
        "    VIP_FUNC_EXIT"
      ],
      [
        882,
        "    return status;"
      ],
      [
        883,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_wait_network": {
    "fn": "vip_wait_network",
    "file": "nbg_linker/nbg_lk.c",
    "line": 889,
    "endLine": 905,
    "sig": "VIP_API vip_status_e vip_wait_network(IN vip_network network)",
    "params": [],
    "callers": [],
    "callees": [
      "nbglk_wait_network"
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "summary": "vip_wait_network() 在当前仓 Code-Graph 上层入度为 0 (独立/导出或静态辅助函数)",
      "triggerSteps": [],
      "targetLabel": "vip_wait_network()"
    },
    "lines": [
      [
        889,
        "VIP_API"
      ],
      [
        890,
        "vip_status_e vip_wait_network(IN vip_network network)"
      ],
      [
        891,
        "{"
      ],
      [
        892,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        893,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        894,
        "    VIP_FUNC_ENTER"
      ],
      [
        895,
        ""
      ],
      [
        896,
        "    /* wait for last layer finish */"
      ],
      [
        897,
        "    status = nbglk_wait_network(network, VIP_INFINITE);"
      ],
      [
        898,
        "    if ((status != VIP_SUCCESS) && (status != VIP_ERROR_CANCELED)) {"
      ],
      [
        899,
        "        vip_error(\"wait network status=%d\\n\", status);"
      ],
      [
        900,
        "    }"
      ],
      [
        901,
        "    network->network_state = VIP_NET_COMPLETE;"
      ],
      [
        902,
        ""
      ],
      [
        903,
        "    VIP_FUNC_EXIT"
      ],
      [
        904,
        "    return status;"
      ],
      [
        905,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_cancel_network": {
    "fn": "vip_cancel_network",
    "file": "nbg_linker/nbg_lk.c",
    "line": 910,
    "endLine": 933,
    "sig": "VIP_API vip_status_e vip_cancel_network(IN vip_network network)",
    "params": [],
    "callers": [],
    "callees": [
      "nbglk_cancel_network"
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "summary": "vip_cancel_network() 在当前仓 Code-Graph 上层入度为 0 (独立/导出或静态辅助函数)",
      "triggerSteps": [],
      "targetLabel": "vip_cancel_network()"
    },
    "lines": [
      [
        910,
        "VIP_API"
      ],
      [
        911,
        "vip_status_e vip_cancel_network(IN vip_network network)"
      ],
      [
        912,
        "{"
      ],
      [
        913,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        914,
        "#if vpmdENABLE_CANCELATION"
      ],
      [
        915,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        916,
        "    VIP_FUNC_ENTER"
      ],
      [
        917,
        ""
      ],
      [
        918,
        "    /* cancel netowrk running on vip hardware */"
      ],
      [
        919,
        "    status = nbglk_cancel_network(network);"
      ],
      [
        920,
        "    if (status != VIP_SUCCESS) {"
      ],
      [
        921,
        "        vip_error(\"cancel network status=%d\\n\", status);"
      ],
      [
        922,
        "    } else {"
      ],
      [
        923,
        "        network->network_state = VIP_NET_COMPLETE;"
      ],
      [
        924,
        "    }"
      ],
      [
        925,
        ""
      ],
      [
        926,
        "    VIP_FUNC_EXIT"
      ],
      [
        927,
        "#else"
      ],
      [
        928,
        "    vip_error(\"not support cancel network, please set vpmdENABLE_CANCELATION to 1\\n\");"
      ],
      [
        929,
        "    status = VIP_ERROR_NOT_SUPPORTED;"
      ],
      [
        930,
        "#endif"
      ],
      [
        931,
        ""
      ],
      [
        932,
        "    return status;"
      ],
      [
        933,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_finish_network": {
    "fn": "vip_finish_network",
    "file": "nbg_linker/nbg_lk.c",
    "line": 939,
    "endLine": 951,
    "sig": "VIP_API vip_status_e vip_finish_network(IN vip_network network)",
    "params": [],
    "callers": [
      "llm_network_unprepare (vip_llm_network.cc:392)",
      "llm_task_run (vip_llm_task.cc:381)",
      "main (vpm_run.c:3299)",
      "ta_runtime_destroy_context (ta-runtime-api.c:773)",
      "ta_runtime_run_network (ta-runtime-api.c:973)"
    ],
    "callees": [
      "nbglk_capture_uninit",
      "nbglk_finish_network"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: llm_network_unprepare (vip_llm_network.cc:392), llm_task_run (vip_llm_task.cc:381), main (vpm_run.c:3299)",
      "triggerSteps": [
        {
          "lbl": "Caller: llm_network_unprepare (vip_llm_network.cc:392)",
          "depth": 0,
          "loc": "llm_network_unprepare (vip_llm_network.cc:392)",
          "desc": "Code-Graph 实证上层调用: llm_network_unprepare (vip_llm_network.cc:392)"
        },
        {
          "lbl": "Caller: llm_task_run (vip_llm_task.cc:381)",
          "depth": 1,
          "loc": "llm_task_run (vip_llm_task.cc:381)",
          "desc": "Code-Graph 实证上层调用: llm_task_run (vip_llm_task.cc:381)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libta_runtime.so\nta-runtime-api.c",
          "kind": "so",
          "loc": "ta-runtime/src/ta-runtime-api.c",
          "desc": "model-hub CV 推理直接调用 vip_create/prepare/run_network"
        },
        {
          "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
          "kind": "bridge",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "向下调 libVIPhal.so 提交硬件任务"
        }
      ],
      "targetLabel": "vip_finish_network()"
    },
    "lines": [
      [
        939,
        "VIP_API"
      ],
      [
        940,
        "vip_status_e vip_finish_network(IN vip_network network)"
      ],
      [
        941,
        "{"
      ],
      [
        942,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        943,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        944,
        "    VIP_FUNC_ENTER"
      ],
      [
        945,
        "#if vpmdENABLE_CAPTURE"
      ],
      [
        946,
        "    nbglk_capture_uninit(network, VIP_NULL);"
      ],
      [
        947,
        "#endif"
      ],
      [
        948,
        "    status = nbglk_finish_network(network);"
      ],
      [
        949,
        "    VIP_FUNC_EXIT"
      ],
      [
        950,
        "    return status;"
      ],
      [
        951,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_power_management": {
    "fn": "vip_power_management",
    "file": "nbg_linker/nbg_lk.c",
    "line": 960,
    "endLine": 1012,
    "sig": "VIP_API vip_status_e vip_power_management(IN vip_uint32_t device_index, IN vip_power_property_e property, IN void* value)",
    "params": [],
    "callers": [],
    "callees": [
      "nbglk_get_context",
      "viphal_power_management"
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "summary": "vip_power_management() 在当前仓 Code-Graph 上层入度为 0 (独立/导出或静态辅助函数)",
      "triggerSteps": [],
      "targetLabel": "vip_power_management()"
    },
    "lines": [
      [
        960,
        "VIP_API"
      ],
      [
        961,
        "vip_status_e vip_power_management(IN vip_uint32_t device_index, IN vip_power_property_e property,"
      ],
      [
        962,
        "                                  IN void* value)"
      ],
      [
        963,
        "{"
      ],
      [
        964,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        965,
        "#if vpmdENABLE_USER_CONTROL_POWER"
      ],
      [
        966,
        "    nbglk_context_t* context = nbglk_get_context();"
      ],
      [
        967,
        "    vipdrv_power_property_e prop = VIPDRV_POWER_PROPERTY_NONE;"
      ],
      [
        968,
        "    VIP_FUNC_ENTER"
      ],
      [
        969,
        ""
      ],
      [
        970,
        "    if ((property <= VIP_POWER_PROPERTY_NONE) || (property >= VIP_POWER_PROPERTY_MAX)) {"
      ],
      [
        971,
        "        vip_error(\"invalid power control property: %d\\n\", property);"
      ],
      [
        972,
        "        vipGoOnError(VIP_ERROR_INVALID_ARGUMENTS);"
      ],
      [
        973,
        "    }"
      ],
      [
        974,
        ""
      ],
      [
        975,
        "    if (device_index >= context->device_count) {"
      ],
      [
        976,
        "        vip_error(\"invalid device index: %d. (device count: %d)\\n\", device_index, context->device_count);"
      ],
      [
        977,
        "        vipGoOnError(VIP_ERROR_INVALID_ARGUMENTS);"
      ],
      [
        978,
        "    }"
      ],
      [
        979,
        ""
      ],
      [
        980,
        "    switch (property) {"
      ],
      [
        981,
        "    case VIP_POWER_PROPERTY_SET_FREQUENCY: {"
      ],
      [
        982,
        "        vip_power_frequency_t* freq = (vip_power_frequency_t*)value;"
      ],
      [
        983,
        "        prop = VIPDRV_POWER_PROPERTY_SET_FREQUENCY;"
      ],
      [
        984,
        "        value = (void*)&freq->fscale_percent;"
      ],
      [
        985,
        "        break;"
      ],
      [
        986,
        "    }"
      ],
      [
        987,
        "    case VIP_POWER_PROPERTY_OFF:"
      ],
      [
        988,
        "        prop = VIPDRV_POWER_PROPERTY_OFF;"
      ],
      [
        989,
        "        break;"
      ],
      [
        990,
        "    case VIP_POWER_PROPERTY_ON:"
      ],
      [
        991,
        "        prop = VIPDRV_POWER_PROPERTY_ON;"
      ],
      [
        992,
        "        break;"
      ],
      [
        993,
        "    case VIP_POWER_PROPERTY_STOP:"
      ],
      [
        994,
        "        prop = VIPDRV_POWER_PROPERTY_STOP;"
      ],
      [
        995,
        "        break;"
      ],
      [
        996,
        "    case VIP_POWER_PROPERTY_START:"
      ],
      [
        997,
        "        prop = VIPDRV_POWER_PROPERTY_START;"
      ],
      [
        998,
        "        break;"
      ],
      [
        999,
        "    default:"
      ],
      [
        1000,
        "        break;"
      ],
      [
        1001,
        "    }"
      ],
      [
        1002,
        ""
      ],
      [
        1003,
        "    status = viphal_power_management(prop, value, device_index);"
      ],
      [
        1004,
        ""
      ],
      [
        1005,
        "onError:"
      ],
      [
        1006,
        "    VIP_FUNC_EXIT"
      ],
      [
        1007,
        "#else"
      ],
      [
        1008,
        "    vip_error(\"not support power management, please set vpmdENABLE_USER_CONTROL_POWER 1\\n\");"
      ],
      [
        1009,
        "    status = VIP_ERROR_NOT_SUPPORTED;"
      ],
      [
        1010,
        "#endif"
      ],
      [
        1011,
        "    return status;"
      ],
      [
        1012,
        "}"
      ]
    ]
  },
  "nbg_lk_c:vip_set_ppu_param": {
    "fn": "vip_set_ppu_param",
    "file": "nbg_linker/nbg_lk.c",
    "line": 1020,
    "endLine": 1118,
    "sig": "VIP_API vip_status_e vip_set_ppu_param(IN vip_network network, IN vip_ppu_param_t* param, IN vip_uint32_t index)",
    "params": [],
    "callers": [],
    "callees": [
      "viphal_flush_cache"
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "summary": "vip_set_ppu_param() 在当前仓 Code-Graph 上层入度为 0 (独立/导出或静态辅助函数)",
      "triggerSteps": [],
      "targetLabel": "vip_set_ppu_param()"
    },
    "lines": [
      [
        1020,
        "VIP_API"
      ],
      [
        1021,
        "vip_status_e vip_set_ppu_param(IN vip_network network, IN vip_ppu_param_t* param, IN vip_uint32_t index)"
      ],
      [
        1022,
        "{"
      ],
      [
        1023,
        "    vip_status_e status = VIP_SUCCESS;"
      ],
      [
        1024,
        "#if vpmdENABLE_CHANGE_PPU_PARAM"
      ],
      [
        1025,
        "    vip_uint32_t global_offset[3] = {0, 0, 0};"
      ],
      [
        1026,
        "    vip_uint32_t global_scale[3] = {0, 0, 0};"
      ],
      [
        1027,
        "    vip_uint32_t work_size[3] = {0, 0, 0};"
      ],
      [
        1028,
        "    vip_uint32_t group_count[3] = {0, 0, 0};"
      ],
      [
        1029,
        "    vip_ppu_param_patch_info_t* ppu_param_i = VIP_NULL;"
      ],
      [
        1030,
        "    NBGLK_CHECK_NETWORK();"
      ],
      [
        1031,
        "    VIP_FUNC_ENTER"
      ],
      [
        1032,
        ""
      ],
      [
        1033,
        "    if (VIP_NULL == param) {"
      ],
      [
        1034,
        "        vip_error(\"set ppu param, param is NULL\\n\");"
      ],
      [
        1035,
        "        vipGoOnError(VIP_ERROR_INVALID_ARGUMENTS);"
      ],
      [
        1036,
        "    }"
      ],
      [
        1037,
        ""
      ],
      [
        1038,
        "    if (param->work_dim > 3) {"
      ],
      [
        1039,
        "        vip_error(\"set ppu param, work dim=%d\\n\", param->work_dim);"
      ],
      [
        1040,
        "        vipGoOnError(VIP_ERROR_INVALID_ARGUMENTS);"
      ],
      [
        1041,
        "    }"
      ],
      [
        1042,
        ""
      ],
      [
        1043,
        "    if (VIP_NULL == network->ppu_param_info) {"
      ],
      [
        1044,
        "        vip_error(\"set ppu param, not patch ppu param\\n\");"
      ],
      [
        1045,
        "        vipGoOnError(VIP_ERROR_FAILURE);"
      ],
      [
        1046,
        "    }"
      ],
      [
        1047,
        ""
      ],
      [
        1048,
        "    if (VIP_NET_CREATED == network->network_state) {"
      ],
      [
        1049,
        "        vip_error(\" please change ppu param after calling prepare network\\n\");"
      ],
      [
        1050,
        "        vipOnError(VIP_ERROR_FAILURE);"
      ],
      [
        1051,
        "    }"
      ],
      [
        1052,
        ""
      ],
      [
        1053,
        "    ppu_param_i = &network->ppu_param_info[index];"
      ],
      [
        1054,
        ""
      ],
      [
        1055,
        "    if (VIP_NULL == ppu_param_i) {"
      ],
      [
        1056,
        "        vip_error(\"change ppu param ppu_param_info is NULL\\n\");"
      ],
      [
        1057,
        "        vipGoOnError(VIP_ERROR_FAILURE);"
      ],
      [
        1058,
        "    }"
      ],
      [
        1059,
        ""
      ],
      [
        1060,
        "    if (param->work_dim != network->ppu_work_dim) {"
      ],
      [
        1061,
        "        vip_warning(\"warning set work-dim=%d, nbg work-dim=%d\\n\", param->work_dim, network->ppu_work_dim);"
      ],
      [
        1062,
        "    }"
      ],
      [
        1063,
        ""
      ],
      [
        1064,
        "    global_offset[0] = param->global_offset[0];"
      ],
      [
        1065,
        "    global_scale[0] = param->global_scale[0];"
      ],
      [
        1066,
        "    work_size[0] = param->local_size[0] ? param->local_size[0] : 1;"
      ],
      [
        1067,
        "    group_count[0] = param->global_size[0] / param->local_size[0];"
      ],
      [
        1068,
        ""
      ],
      [
        1069,
        "    if (param->work_dim > 1) {"
      ],
      [
        1070,
        "        global_offset[1] = param->global_offset[1];"
      ],
      [
        1071,
        "        global_scale[1] = param->global_scale[1];"
      ],
      [
        1072,
        "        work_size[1] = param->local_size[1] ? param->local_size[1] : 1;"
      ],
      [
        1073,
        "        group_count[1] = param->global_size[1] / param->local_size[1];"
      ],
      [
        1074,
        "    }"
      ],
      [
        1075,
        ""
      ],
      [
        1076,
        "    if (param->work_dim > 2) {"
      ],
      [
        1077,
        "        global_offset[2] = param->global_offset[2];"
      ],
      [
        1078,
        "        global_scale[2] = param->global_scale[2];"
      ],
      [
        1079,
        "        work_size[2] = param->local_size[2] ? param->local_size[2] : 1;"
      ],
      [
        1080,
        "        group_count[2] = param->global_size[2] / param->local_size[2];"
      ],
      [
        1081,
        "    }"
      ],
      [
        1082,
        ""
      ],
      [
        1083,
        "    NBGLK_SET_VALUE(ppu_param_i->glooffset_x_logic, global_offset[0]);"
      ],
      [
        1084,
        "    NBGLK_SET_VALUE(ppu_param_i->glooffset_y_logic, global_offset[1]);"
      ],
      [
        1085,
        "    /* ... (99 lines total; see L1020-1118) ... */"
      ],
      [
        1118,
        "}"
      ]
    ]
  },
  "vip_llm_cc:llm_dump_engine_param": {
    "fn": "llm_dump_engine_param",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 29,
    "endLine": 51,
    "sig": "static llm_status_e llm_dump_engine_param(llm_engine_t* llm)",
    "params": [],
    "callers": [
      "vip_llm_create_engine (vip_llm.cc:553)",
      "vip_llm_prepare_engine (vip_llm.cc:587)",
      "vip_llm_run_engine (vip_llm.cc:755)"
    ],
    "callees": [
      "vip_llm_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: vip_llm_create_engine (vip_llm.cc:553), vip_llm_prepare_engine (vip_llm.cc:587), vip_llm_run_engine (vip_llm.cc:755)",
      "triggerSteps": [
        {
          "lbl": "Caller: vip_llm_create_engine (vip_llm.cc:553)",
          "depth": 0,
          "loc": "vip_llm_create_engine (vip_llm.cc:553)",
          "desc": "Code-Graph 实证上层调用: vip_llm_create_engine (vip_llm.cc:553)"
        },
        {
          "lbl": "Caller: vip_llm_prepare_engine (vip_llm.cc:587)",
          "depth": 1,
          "loc": "vip_llm_prepare_engine (vip_llm.cc:587)",
          "desc": "Code-Graph 实证上层调用: vip_llm_prepare_engine (vip_llm.cc:587)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "llm_dump_engine_param()"
    },
    "lines": [
      [
        29,
        "static llm_status_e llm_dump_engine_param(llm_engine_t* llm) {"
      ],
      [
        30,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        31,
        "    llm_uint32_t i = 0;"
      ],
      [
        32,
        ""
      ],
      [
        33,
        "    llm_print(\"start dump LLM model parameters:\\n\");"
      ],
      [
        34,
        "    llm_print(\"fast_load_mode=%d weight_share=%d  use_group=%d, from_nbg=%d,\""
      ],
      [
        35,
        "              \"disable_preload_nbg=%d total_model_size=0x%llx\\n\","
      ],
      [
        36,
        "              llm->fast_load_mode, llm->model_param.weight_share, llm->debug_param.use_group, llm->create_from_nbg,"
      ],
      [
        37,
        "              llm->debug_param.disable_preload_nbg, llm->total_model_size);"
      ],
      [
        38,
        ""
      ],
      [
        39,
        "    for (const PhaseBase* phase : llm->phases) {"
      ],
      [
        40,
        "        llm_phase_info_t* phase_info = phase->get_info();"
      ],
      [
        41,
        "        if (phase_info->phase_rt_count > 1) {"
      ],
      [
        42,
        "            llm_print(\"%s phase input size:[\", phase_info->phase_name.c_str());"
      ],
      [
        43,
        "            for (i = 0; i < phase_info->phase_rt_count; i++) {"
      ],
      [
        44,
        "                llm_print(\"%d, \", phase_info->input_size[i]);"
      ],
      [
        45,
        "            }"
      ],
      [
        46,
        "            llm_print(\"]\\n\");"
      ],
      [
        47,
        "        }"
      ],
      [
        48,
        "    }"
      ],
      [
        49,
        ""
      ],
      [
        50,
        "    return status;"
      ],
      [
        51,
        "}"
      ]
    ]
  },
  "vip_llm_cc:llm_init_encode_real_len": {
    "fn": "llm_init_encode_real_len",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 53,
    "endLine": 106,
    "sig": "static llm_status_e llm_init_encode_real_len(llm_engine_t* llm)",
    "params": [],
    "callers": [
      "llm_reset_model_param (vip_llm.cc:229)"
    ],
    "callees": [
      "llm_phase_find",
      "llm_phase_get_info",
      "llm_os_zeromem_alloc",
      "llm_util_load_file",
      "llm_os_mem_free",
      "vip_llm_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: llm_reset_model_param (vip_llm.cc:229)",
      "triggerSteps": [
        {
          "lbl": "Caller: llm_reset_model_param (vip_llm.cc:229)",
          "depth": 0,
          "loc": "llm_reset_model_param (vip_llm.cc:229)",
          "desc": "Code-Graph 实证上层调用: llm_reset_model_param (vip_llm.cc:229)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "llm_init_encode_real_len()"
    },
    "lines": [
      [
        53,
        "static llm_status_e llm_init_encode_real_len(llm_engine_t* llm) {"
      ],
      [
        54,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        55,
        "    llm_uint32_t i = 0;"
      ],
      [
        56,
        "    llm_uint32_t* real_len_data = LLM_NULL;"
      ],
      [
        57,
        "    llm_phase_info_t* phase_info = LLM_NULL;"
      ],
      [
        58,
        ""
      ],
      [
        59,
        "    if (llm_phase_find(llm, LLM_PHASE_TYPE_T5_ENCODE)) {"
      ],
      [
        60,
        "        phase_info = llm_phase_get_info(llm, LLM_PHASE_TYPE_T5_ENCODE);"
      ],
      [
        61,
        "    } else {"
      ],
      [
        62,
        "        return LLM_SUCCESS;"
      ],
      [
        63,
        "    }"
      ],
      [
        64,
        ""
      ],
      [
        65,
        "    for (i = 0; i < phase_info->update_tensor_count; i++) {"
      ],
      [
        66,
        "        llm_tensor_t* llm_tensor = phase_info->update_tensors[i];"
      ],
      [
        67,
        ""
      ],
      [
        68,
        "        if ((!(LLM_UPDATE_TYPE_INPUT & llm_tensor->update_type)) ||"
      ],
      [
        69,
        "            (strstr(llm_tensor->config_name, \"real_length\") == NULL)) {"
      ],
      [
        70,
        "            continue;"
      ],
      [
        71,
        "        }"
      ],
      [
        72,
        ""
      ],
      [
        73,
        "        /*get from api*/"
      ],
      [
        74,
        "        if (llm->engine_api_param.enable) {"
      ],
      [
        75,
        "            if (llm->engine_api_param.input_ids_count != 0) {"
      ],
      [
        76,
        "                llm->model_param.encode_real_len = llm->engine_api_param.input_ids_count;"
      ],
      [
        77,
        "                llm_info(\"t5_encode real len from api: %d\\n\", llm->model_param.encode_real_len);"
      ],
      [
        78,
        "            } else {"
      ],
      [
        79,
        "                llm_error(\"engine api set t5_encode token count is 0\\n\");"
      ],
      [
        80,
        "            }"
      ],
      [
        81,
        "        }"
      ],
      [
        82,
        "        /*load from file*/"
      ],
      [
        83,
        "        else {"
      ],
      [
        84,
        "            llm_char_t len_filename[255] = {'\\0'};"
      ],
      [
        85,
        "            llmOnError(llm_os_zeromem_alloc((void**)&real_len_data, sizeof(llm_uint32_t)));"
      ],
      [
        86,
        "            sprintf(len_filename, \"%s/%s/%s.bin\", llm->debug_param.golden_file_path.c_str(),"
      ],
      [
        87,
        "                    phase_info->phase_name.c_str(), llm_tensor->config_name);"
      ],
      [
        88,
        "            llm_print(\"real len file name: %s\\n\", len_filename);"
      ],
      [
        89,
        "            if (!llm_util_load_file(len_filename, (void*)real_len_data)) {"
      ],
      [
        90,
        "                llm_error(\"read file %s\\n\", len_filename);"
      ],
      [
        91,
        "                llmOnError(LLM_ERROR_INVALID_ARGUMENTS);"
      ],
      [
        92,
        "            }"
      ],
      [
        93,
        "            llm->model_param.encode_real_len = real_len_data[0];"
      ],
      [
        94,
        "        }"
      ],
      [
        95,
        ""
      ],
      [
        96,
        "        llm_info(\"t5_encode real len value is: %d\\n\", llm->model_param.encode_real_len);"
      ],
      [
        97,
        ""
      ],
      [
        98,
        "        break;"
      ],
      [
        99,
        "    }"
      ],
      [
        100,
        ""
      ],
      [
        101,
        "onError:"
      ],
      [
        102,
        "    if (real_len_data) {"
      ],
      [
        103,
        "        llm_os_mem_free(real_len_data);"
      ],
      [
        104,
        "    }"
      ],
      [
        105,
        "    return status;"
      ],
      [
        106,
        "}"
      ]
    ]
  },
  "vip_llm_cc:llm_init_real_len": {
    "fn": "llm_init_real_len",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 108,
    "endLine": 178,
    "sig": "static llm_status_e llm_init_real_len(llm_engine_t* llm)",
    "params": [],
    "callers": [
      "llm_reset_model_param (vip_llm.cc:235)"
    ],
    "callees": [
      "llm_phase_find",
      "llm_phase_get_info",
      "llm_os_zeromem_alloc",
      "llm_util_load_file",
      "llm_os_mem_free",
      "vip_llm_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: llm_reset_model_param (vip_llm.cc:235)",
      "triggerSteps": [
        {
          "lbl": "Caller: llm_reset_model_param (vip_llm.cc:235)",
          "depth": 0,
          "loc": "llm_reset_model_param (vip_llm.cc:235)",
          "desc": "Code-Graph 实证上层调用: llm_reset_model_param (vip_llm.cc:235)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "llm_init_real_len()"
    },
    "lines": [
      [
        108,
        "static llm_status_e llm_init_real_len(llm_engine_t* llm) {"
      ],
      [
        109,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        110,
        "    llm_uint32_t i = 0;"
      ],
      [
        111,
        "    llm_uint32_t* real_len_data = LLM_NULL;"
      ],
      [
        112,
        "    llm_phase_info_t* phase_info = LLM_NULL;"
      ],
      [
        113,
        ""
      ],
      [
        114,
        "    if (llm_phase_find(llm, LLM_PHASE_TYPE_EMBEDDING_GEMMA_PREFILL)) {"
      ],
      [
        115,
        "        phase_info = llm_phase_get_info(llm, LLM_PHASE_TYPE_EMBEDDING_GEMMA_PREFILL);"
      ],
      [
        116,
        "    } else {"
      ],
      [
        117,
        "        phase_info = llm_phase_get_info(llm, LLM_PHASE_TYPE_LLM_PREFILL);"
      ],
      [
        118,
        "    }"
      ],
      [
        119,
        ""
      ],
      [
        120,
        "    for (i = 0; i < phase_info->update_tensor_count; i++) {"
      ],
      [
        121,
        "        llm_tensor_t* llm_tensor = phase_info->update_tensors[i];"
      ],
      [
        122,
        ""
      ],
      [
        123,
        "        if (!(LLM_UPDATE_TYPE_INCREASE & llm_tensor->update_type)) {"
      ],
      [
        124,
        "            continue;"
      ],
      [
        125,
        "        }"
      ],
      [
        126,
        ""
      ],
      [
        127,
        "        /*get from api*/"
      ],
      [
        128,
        "        if (llm->engine_api_param.enable) {"
      ],
      [
        129,
        "            if (llm->engine_api_param.input_ids_count != 0) {"
      ],
      [
        130,
        "                if (llm_phase_find(llm, LLM_PHASE_TYPE_T5_ENCODE)) {"
      ],
      [
        131,
        "                    llm->model_param.real_len = 1;"
      ],
      [
        132,
        "                } else {"
      ],
      [
        133,
        "                    llm->model_param.real_len = llm->engine_api_param.input_ids_count;"
      ],
      [
        134,
        "                }"
      ],
      [
        135,
        "                llm_info(\"real len from api: %d\\n\", llm->model_param.real_len);"
      ],
      [
        136,
        "            } else {"
      ],
      [
        137,
        "                llm_error(\"engine api set prefill token count is 0\\n\");"
      ],
      [
        138,
        "            }"
      ],
      [
        139,
        "        }"
      ],
      [
        140,
        "        /*load from file*/"
      ],
      [
        141,
        "        else {"
      ],
      [
        142,
        "            llm_char_t len_filename[255] = {'\\0'};"
      ],
      [
        143,
        "            llmOnError(llm_os_zeromem_alloc((void**)&real_len_data, sizeof(llm_uint32_t)));"
      ],
      [
        144,
        "            /* if (llm->version < 0.4) {"
      ],
      [
        145,
        "                sprintf(len_filename, \"%s/%s/%s.bin\", llm->debug_param.golden_file_path.c_str(), \"prefill\","
      ],
      [
        146,
        "                        llm_tensor->config_name);"
      ],
      [
        147,
        "            } else {"
      ],
      [
        148,
        "                sprintf(len_filename, \"%s/%s/%s.bin\", llm->debug_param.golden_file_path.c_str(), \"llm_prefill\","
      ],
      [
        149,
        "                        llm_tensor->config_name);"
      ],
      [
        150,
        "            } */"
      ],
      [
        151,
        "            sprintf(len_filename, \"%s/%s/%s.bin\", llm->debug_param.golden_file_path.c_str(),"
      ],
      [
        152,
        "                    phase_info->phase_name.c_str(), llm_tensor->config_name);"
      ],
      [
        153,
        "            llm_print(\"real len file name: %s\\n\", len_filename);"
      ],
      [
        154,
        "            if (!llm_util_load_file(len_filename, (void*)real_len_data)) {"
      ],
      [
        155,
        "                llm_error(\"read file %s\\n\", len_filename);"
      ],
      [
        156,
        "                llmOnError(LLM_ERROR_INVALID_ARGUMENTS);"
      ],
      [
        157,
        "            }"
      ],
      [
        158,
        "            llm->model_param.real_len = real_len_data[0];"
      ],
      [
        159,
        "        }"
      ],
      [
        160,
        ""
      ],
      [
        161,
        "        // check in llm_decode ts_decode_set_runtime_index function"
      ],
      [
        162,
        "        /* if (llm->model_param.real_len > llm->model_param.decode_output_max_len) {"
      ],
      [
        163,
        "            llm_error(\"real_len=%d, max_len=%d\\n\", llm->model_param.real_len, llm->model_param.decode_output_max_len);"
      ],
      [
        164,
        "            llm->model_param.real_len = 0;"
      ],
      [
        165,
        "            llmOnError(LLM_ERROR_INVALID_ARGUMENTS);"
      ],
      [
        166,
        "        } */"
      ],
      [
        167,
        "        llm->tokens = llm->all_tokens + llm->model_param.real_len;"
      ],
      [
        168,
        "        llm_info(\"real len value is: %d\\n\", llm->model_param.real_len);"
      ],
      [
        169,
        ""
      ],
      [
        170,
        "        break;"
      ],
      [
        171,
        "    }"
      ],
      [
        172,
        ""
      ],
      [
        173,
        "    /* ... (71 lines total; see L108-178) ... */"
      ],
      [
        178,
        "}"
      ]
    ]
  },
  "vip_llm_cc:llm_uninit_tokens_output": {
    "fn": "llm_uninit_tokens_output",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 180,
    "endLine": 189,
    "sig": "static llm_status_e llm_uninit_tokens_output(llm_engine_t* llm)",
    "params": [],
    "callers": [
      "vip_llm_destroy_engine (vip_llm.cc:492)"
    ],
    "callees": [
      "llm_os_mem_free"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: vip_llm_destroy_engine (vip_llm.cc:492)",
      "triggerSteps": [
        {
          "lbl": "Caller: vip_llm_destroy_engine (vip_llm.cc:492)",
          "depth": 0,
          "loc": "vip_llm_destroy_engine (vip_llm.cc:492)",
          "desc": "Code-Graph 实证上层调用: vip_llm_destroy_engine (vip_llm.cc:492)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "llm_uninit_tokens_output()"
    },
    "lines": [
      [
        180,
        "static llm_status_e llm_uninit_tokens_output(llm_engine_t* llm) {"
      ],
      [
        181,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        182,
        ""
      ],
      [
        183,
        "    if (llm->all_tokens) {"
      ],
      [
        184,
        "        llm_os_mem_free((void*)llm->all_tokens);"
      ],
      [
        185,
        "        llm->all_tokens = LLM_NULL;"
      ],
      [
        186,
        "    }"
      ],
      [
        187,
        ""
      ],
      [
        188,
        "    return status;"
      ],
      [
        189,
        "}"
      ]
    ]
  },
  "vip_llm_cc:llm_init_tokens_output": {
    "fn": "llm_init_tokens_output",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 191,
    "endLine": 201,
    "sig": "static llm_status_e llm_init_tokens_output(llm_engine_t* llm)",
    "params": [],
    "callers": [
      "vip_llm_prepare_engine (vip_llm.cc:573)"
    ],
    "callees": [
      "llm_os_zeromem_alloc"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: vip_llm_prepare_engine (vip_llm.cc:573)",
      "triggerSteps": [
        {
          "lbl": "Caller: vip_llm_prepare_engine (vip_llm.cc:573)",
          "depth": 0,
          "loc": "vip_llm_prepare_engine (vip_llm.cc:573)",
          "desc": "Code-Graph 实证上层调用: vip_llm_prepare_engine (vip_llm.cc:573)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "llm_init_tokens_output()"
    },
    "lines": [
      [
        191,
        "static llm_status_e llm_init_tokens_output(llm_engine_t* llm) {"
      ],
      [
        192,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        193,
        "    llm_uint64_t total_size = 0;"
      ],
      [
        194,
        "    // decode_output_max_len is actually the max lenth of kv_cache"
      ],
      [
        195,
        "    total_size = (llm->model_param.decode_output_max_len + 1) * sizeof(llm_int32_t);"
      ],
      [
        196,
        ""
      ],
      [
        197,
        "    llmOnError(llm_os_zeromem_alloc((void**)&llm->all_tokens, total_size));"
      ],
      [
        198,
        ""
      ],
      [
        199,
        "onError:"
      ],
      [
        200,
        "    return status;"
      ],
      [
        201,
        "}"
      ]
    ]
  },
  "vip_llm_cc:llm_reset_model_param": {
    "fn": "llm_reset_model_param",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 203,
    "endLine": 299,
    "sig": "static llm_status_e llm_reset_model_param(llm_engine_t* llm)",
    "params": [],
    "callers": [
      "vip_llm_run_engine (vip_llm.cc:719)"
    ],
    "callees": [
      "llm_init_encode_real_len",
      "llm_phase_find",
      "llm_init_real_len",
      "llm_os_memset",
      "llm_tensor_is_kv_cache",
      "llm_tensor_is_sliding_kv_cache",
      "llm_tensor_is_chunk_tensor",
      "llm_tensor_is_conv_cache_tensor",
      "llm_tensor_is_va",
      "llm_tensor_clear_buffer",
      "llm_tensor_destroy_buffer"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: vip_llm_run_engine (vip_llm.cc:719)",
      "triggerSteps": [
        {
          "lbl": "Caller: vip_llm_run_engine (vip_llm.cc:719)",
          "depth": 0,
          "loc": "vip_llm_run_engine (vip_llm.cc:719)",
          "desc": "Code-Graph 实证上层调用: vip_llm_run_engine (vip_llm.cc:719)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "llm_reset_model_param()"
    },
    "lines": [
      [
        203,
        "static llm_status_e llm_reset_model_param(llm_engine_t* llm) {"
      ],
      [
        204,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        205,
        "    llm_uint32_t i = 0, j = 0;"
      ],
      [
        206,
        ""
      ],
      [
        207,
        "    llm->model_param.current_iter = 0;"
      ],
      [
        208,
        ""
      ],
      [
        209,
        "    if (BACKEND_GENERATE_MODE_CONTIGUOUS == llm->engine_api_param.generate_mode) {"
      ],
      [
        210,
        "        llm->model_param.run_mode = LLM_RUN_MODE_CONTIGUOUS;"
      ],
      [
        211,
        "    } else if (BACKEND_GENERATE_MODE_NONE == llm->engine_api_param.generate_mode) {"
      ],
      [
        212,
        "        llm->model_param.run_mode = LLM_RUN_MODE_NONE;"
      ],
      [
        213,
        "    } else if (BACKEND_GENERATE_MODE_ONCE == llm->engine_api_param.generate_mode) {"
      ],
      [
        214,
        "        llm->model_param.run_mode = LLM_RUN_MODE_ONCE;"
      ],
      [
        215,
        "    }"
      ],
      [
        216,
        ""
      ],
      [
        217,
        "    if (0 == strcmp(llm->model_name, \"whisper\")) {"
      ],
      [
        218,
        "        llm_int32_t temp_algo = (llm_int32_t)llm->llm_prefill_token_postprocess.algo;"
      ],
      [
        219,
        "        if (llm->model_param.run_mode == LLM_RUN_MODE_ONCE) {"
      ],
      [
        220,
        "            temp_algo |= LLM_POSTPROCESS_ALGO_WHISPER_DETECT_LANGUAGE;"
      ],
      [
        221,
        "        } else {"
      ],
      [
        222,
        "            temp_algo &= (~LLM_POSTPROCESS_ALGO_WHISPER_DETECT_LANGUAGE);"
      ],
      [
        223,
        "        }"
      ],
      [
        224,
        "        llm->llm_prefill_token_postprocess.algo = static_cast<llm_postprocess_algorithm_e>(temp_algo);"
      ],
      [
        225,
        "    }"
      ],
      [
        226,
        ""
      ],
      [
        227,
        "    if (0 == strcmp(llm->model_name, \"t5\")) {"
      ],
      [
        228,
        "        /* init model_param.encode_real_len for t5 */"
      ],
      [
        229,
        "        llmOnError(llm_init_encode_real_len(llm));"
      ],
      [
        230,
        "    }"
      ],
      [
        231,
        ""
      ],
      [
        232,
        "    if (llm_phase_find(llm, LLM_PHASE_TYPE_LLM_PREFILL) ||"
      ],
      [
        233,
        "        llm_phase_find(llm, LLM_PHASE_TYPE_EMBEDDING_GEMMA_PREFILL)) {"
      ],
      [
        234,
        "        /* init model_param.real_len */"
      ],
      [
        235,
        "        llmOnError(llm_init_real_len(llm));"
      ],
      [
        236,
        "    }"
      ],
      [
        237,
        ""
      ],
      [
        238,
        "    if (LLM_RUN_MODE_CONTIGUOUS != llm->model_param.run_mode) {"
      ],
      [
        239,
        "        llm->model_param.kv_cache_len = 0;"
      ],
      [
        240,
        "        llm->token_cnt = 0;"
      ],
      [
        241,
        "        if (llm->all_tokens) {"
      ],
      [
        242,
        "            llm_uint64_t token_size = (llm->model_param.decode_output_max_len + 1) * sizeof(llm_int32_t);"
      ],
      [
        243,
        "            llm_os_memset(llm->all_tokens, token_size);"
      ],
      [
        244,
        "        }"
      ],
      [
        245,
        "        for (i = 0; i < llm->tensor_count; i++) {"
      ],
      [
        246,
        "            llm_tensor_t* tensor = &llm->tensors[i];"
      ],
      [
        247,
        "            llm_bool_t is_state_cache ="
      ],
      [
        248,
        "                (tensor->update_type_str == \"recurrent_state_input\") ||"
      ],
      [
        249,
        "                (tensor->update_type_str == \"recurrent_state_output\") ||"
      ],
      [
        250,
        "                (tensor->update_type_str == \"recurrent_state\") || (tensor->update_type_str == \"conv_cache\");"
      ],
      [
        251,
        "            llm_bool_t needs_reset ="
      ],
      [
        252,
        "                llm_tensor_is_kv_cache(tensor) || llm_tensor_is_sliding_kv_cache(tensor) ||"
      ],
      [
        253,
        "                llm_tensor_is_chunk_tensor(tensor) || llm_tensor_is_conv_cache_tensor(tensor) || is_state_cache;"
      ],
      [
        254,
        "            if (needs_reset && !llm_tensor_is_va(tensor)) {"
      ],
      [
        255,
        "                llmOnError(llm_tensor_clear_buffer(tensor));"
      ],
      [
        256,
        "            }"
      ],
      [
        257,
        "        }"
      ],
      [
        258,
        "    }"
      ],
      [
        259,
        ""
      ],
      [
        260,
        "    /* reset nbg input/output memory pool used */"
      ],
      [
        261,
        "    for (const PhaseBase* phase : llm->phases) {"
      ],
      [
        262,
        "        llm_phase_info_t* phase_info = phase->get_info();"
      ],
      [
        263,
        "        if (LLM_PHASE_TYPE_NONE == phase_info->phase_type) {"
      ],
      [
        264,
        "            continue;"
      ],
      [
        265,
        "        }"
      ],
      [
        266,
        "        for (j = 0; j < phase_info->blocks_count; j++) {"
      ],
      [
        267,
        "            llm_block_t* block = &phase_info->blocks[j];"
      ],
      [
        268,
        "    /* ... (97 lines total; see L203-299) ... */"
      ],
      [
        299,
        "}"
      ]
    ]
  },
  "vip_llm_cc:llm_load_alm": {
    "fn": "llm_load_alm",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 301,
    "endLine": 322,
    "sig": "static llm_status_e llm_load_alm(llm_engine_t* llm)",
    "params": [],
    "callers": [
      "llm_preload_nbg_init (vip_llm.cc:354)"
    ],
    "callees": [
      "llm_util_MallocAlignedBuffer",
      "llm_util_load_file"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: llm_preload_nbg_init (vip_llm.cc:354)",
      "triggerSteps": [
        {
          "lbl": "Caller: llm_preload_nbg_init (vip_llm.cc:354)",
          "depth": 0,
          "loc": "llm_preload_nbg_init (vip_llm.cc:354)",
          "desc": "Code-Graph 实证上层调用: llm_preload_nbg_init (vip_llm.cc:354)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "llm_load_alm()"
    },
    "lines": [
      [
        301,
        "static llm_status_e llm_load_alm(llm_engine_t* llm) {"
      ],
      [
        302,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        303,
        "    vip_uint64_t file_size = 0;"
      ],
      [
        304,
        "    if (llm->create_from_nbg) {"
      ],
      [
        305,
        "        return LLM_SUCCESS;"
      ],
      [
        306,
        "    }"
      ],
      [
        307,
        ""
      ],
      [
        308,
        "    llm_debug(\"alm file=%s\\n\", llm->alm_file_path);"
      ],
      [
        309,
        ""
      ],
      [
        310,
        "    llm->alm_ptr = static_cast<llm_char_t*>(llm_util_MallocAlignedBuffer(llm->total_model_size, 4096, 4096));"
      ],
      [
        311,
        "    if (LLM_NULL == llm->alm_ptr) {"
      ],
      [
        312,
        "        llm_error(\"load alm file not alloc memory size=0x%llx\\n\", llm->total_model_size);"
      ],
      [
        313,
        "        return LLM_ERROR_FAILURE;"
      ],
      [
        314,
        "    }"
      ],
      [
        315,
        "    file_size = llm_util_load_file(llm->alm_file_path, (void*)llm->alm_ptr);"
      ],
      [
        316,
        "    if (0 == file_size) {"
      ],
      [
        317,
        "        llm_error(\"load alm file size is 0\\n\");"
      ],
      [
        318,
        "        status = LLM_ERROR_FAILURE;"
      ],
      [
        319,
        "    }"
      ],
      [
        320,
        ""
      ],
      [
        321,
        "    return status;"
      ],
      [
        322,
        "}"
      ]
    ]
  },
  "vip_llm_cc:llm_unload_alm": {
    "fn": "llm_unload_alm",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 324,
    "endLine": 336,
    "sig": "static llm_status_e llm_unload_alm(llm_engine_t* llm)",
    "params": [],
    "callers": [
      "llm_preload_nbg_uninit (vip_llm.cc:427)"
    ],
    "callees": [
      "llm_util_FreeAlignedBuffer"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: llm_preload_nbg_uninit (vip_llm.cc:427)",
      "triggerSteps": [
        {
          "lbl": "Caller: llm_preload_nbg_uninit (vip_llm.cc:427)",
          "depth": 0,
          "loc": "llm_preload_nbg_uninit (vip_llm.cc:427)",
          "desc": "Code-Graph 实证上层调用: llm_preload_nbg_uninit (vip_llm.cc:427)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "llm_unload_alm()"
    },
    "lines": [
      [
        324,
        "static llm_status_e llm_unload_alm(llm_engine_t* llm) {"
      ],
      [
        325,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        326,
        "    if (llm->create_from_nbg) {"
      ],
      [
        327,
        "        return LLM_SUCCESS;"
      ],
      [
        328,
        "    }"
      ],
      [
        329,
        ""
      ],
      [
        330,
        "    if (llm->alm_ptr != LLM_NULL) {"
      ],
      [
        331,
        "        llm_util_FreeAlignedBuffer((llm_uint8_t*)llm->alm_ptr);"
      ],
      [
        332,
        "        llm->alm_ptr = LLM_NULL;"
      ],
      [
        333,
        "    }"
      ],
      [
        334,
        ""
      ],
      [
        335,
        "    return status;"
      ],
      [
        336,
        "}"
      ]
    ]
  },
  "vip_llm_cc:llm_preload_nbg_init": {
    "fn": "llm_preload_nbg_init",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 341,
    "endLine": 398,
    "sig": "static llm_status_e llm_preload_nbg_init(llm_engine_t* llm)",
    "params": [],
    "callers": [
      "vip_llm_prepare_engine (vip_llm.cc:575)"
    ],
    "callees": [
      "vip_query_hardware",
      "llm_load_alm",
      "llm_util_get_file_size",
      "llm_util_MallocAlignedBuffer",
      "llm_util_load_file",
      "llm_util_FreeAlignedBuffer"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: vip_llm_prepare_engine (vip_llm.cc:575)",
      "triggerSteps": [
        {
          "lbl": "Caller: vip_llm_prepare_engine (vip_llm.cc:575)",
          "depth": 0,
          "loc": "vip_llm_prepare_engine (vip_llm.cc:575)",
          "desc": "Code-Graph 实证上层调用: vip_llm_prepare_engine (vip_llm.cc:575)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "llm_preload_nbg_init()"
    },
    "lines": [
      [
        341,
        "static llm_status_e llm_preload_nbg_init(llm_engine_t* llm) {"
      ],
      [
        342,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        343,
        "    llm_uint32_t mmu_bits = 0;"
      ],
      [
        344,
        ""
      ],
      [
        345,
        "    if (1 == llm->debug_param.disable_preload_nbg) {"
      ],
      [
        346,
        "        return LLM_SUCCESS;"
      ],
      [
        347,
        "    }"
      ],
      [
        348,
        ""
      ],
      [
        349,
        "    vip_query_hardware(static_cast<vip_query_hardware_property_e>(0x1000), sizeof(llm_uint32_t), &mmu_bits);"
      ],
      [
        350,
        "    if (mmu_bits > 0) {"
      ],
      [
        351,
        "        llm_phase_info_t* phase_info;"
      ],
      [
        352,
        "        llm_uint32_t j = 0, k = 0, m = 0;"
      ],
      [
        353,
        ""
      ],
      [
        354,
        "        llmOnError(llm_load_alm(llm));"
      ],
      [
        355,
        ""
      ],
      [
        356,
        "        for (const PhaseBase* phase : llm->phases) {"
      ],
      [
        357,
        "            phase_info = phase->get_info();"
      ],
      [
        358,
        "            vip_uint64_t file_size = 0;"
      ],
      [
        359,
        "            for (j = 0; j < phase_info->blocks_count; j++) {"
      ],
      [
        360,
        "                llm_block_t* block = &phase_info->blocks[j];"
      ],
      [
        361,
        "                for (k = 0; k < block->nbg_count; k++) {"
      ],
      [
        362,
        "                    llm_nbg_t* nbg = &block->nbgs[k];"
      ],
      [
        363,
        "                    if (llm->create_from_nbg) {"
      ],
      [
        364,
        "                        file_size = llm_util_get_file_size(nbg->path.c_str());"
      ],
      [
        365,
        "                        if (0 == file_size) {"
      ],
      [
        366,
        "                            llm_error(\"load nbg file %s size is 0\\n\", nbg->path.c_str());"
      ],
      [
        367,
        "                            llmGoOnError(LLM_ERROR_FAILURE);"
      ],
      [
        368,
        "                        }"
      ],
      [
        369,
        "                        nbg->nbg_size[0] = file_size;"
      ],
      [
        370,
        "                        nbg->nbg_data[0] = (void*)llm_util_MallocAlignedBuffer(file_size, 4096, 4096);"
      ],
      [
        371,
        "                        if (!llm_util_load_file(nbg->path.c_str(), (void*)nbg->nbg_data)) {"
      ],
      [
        372,
        "                            llm_util_FreeAlignedBuffer((llm_uint8_t*)nbg->nbg_data);"
      ],
      [
        373,
        "                            return LLM_ERROR_FAILURE;"
      ],
      [
        374,
        "                        }"
      ],
      [
        375,
        "                    } else {"
      ],
      [
        376,
        "                        for (m = 0; m < phase_info->phase_rt_count; m++) {"
      ],
      [
        377,
        "                            nbg->nbg_size[m] = nbg->alm_size[m];"
      ],
      [
        378,
        "                            if (nbg->alm_offset[m] < llm->total_model_size) {"
      ],
      [
        379,
        "                                nbg->nbg_data[m] = (llm_ptr)(llm->alm_ptr + nbg->alm_offset[m]);"
      ],
      [
        380,
        "                            } else {"
      ],
      [
        381,
        "                                llm_error(\"nbg=%s offset=0x%llx larg than model size=0x%llx\\n\", nbg->nbg_name.c_str(),"
      ],
      [
        382,
        "                                          nbg->alm_offset[m], llm->total_model_size);"
      ],
      [
        383,
        "                            }"
      ],
      [
        384,
        "                        }"
      ],
      [
        385,
        "                    }"
      ],
      [
        386,
        "                }"
      ],
      [
        387,
        "                llm_debug(\"preload %s phase nbg file cnt=%d into memory\\n\", phase->get_phase_name(), block->nbg_count);"
      ],
      [
        388,
        "            }"
      ],
      [
        389,
        "        }"
      ],
      [
        390,
        "    } else {"
      ],
      [
        391,
        "        llm_info(\"mmu doesn't enable, not support preload nbg file\\n\");"
      ],
      [
        392,
        "    }"
      ],
      [
        393,
        ""
      ],
      [
        394,
        "    return status;"
      ],
      [
        395,
        "onError:"
      ],
      [
        396,
        "    llm_error(\"preload nbg file status=%d\\n\", status);"
      ],
      [
        397,
        "    return status;"
      ],
      [
        398,
        "}"
      ]
    ]
  },
  "vip_llm_cc:llm_preload_nbg_uninit": {
    "fn": "llm_preload_nbg_uninit",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 400,
    "endLine": 431,
    "sig": "static llm_status_e llm_preload_nbg_uninit(llm_engine_t* llm)",
    "params": [],
    "callers": [
      "vip_llm_destroy_engine (vip_llm.cc:490)"
    ],
    "callees": [
      "vip_query_hardware",
      "llm_util_FreeAlignedBuffer",
      "llm_unload_alm"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: vip_llm_destroy_engine (vip_llm.cc:490)",
      "triggerSteps": [
        {
          "lbl": "Caller: vip_llm_destroy_engine (vip_llm.cc:490)",
          "depth": 0,
          "loc": "vip_llm_destroy_engine (vip_llm.cc:490)",
          "desc": "Code-Graph 实证上层调用: vip_llm_destroy_engine (vip_llm.cc:490)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "llm_preload_nbg_uninit()"
    },
    "lines": [
      [
        400,
        "static llm_status_e llm_preload_nbg_uninit(llm_engine_t* llm) {"
      ],
      [
        401,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        402,
        "    llm_uint8_t mmu_bits = 0;"
      ],
      [
        403,
        "    if (1 == llm->debug_param.disable_preload_nbg) {"
      ],
      [
        404,
        "        return LLM_SUCCESS;"
      ],
      [
        405,
        "    }"
      ],
      [
        406,
        ""
      ],
      [
        407,
        "    if (llm->create_from_nbg) {"
      ],
      [
        408,
        "        vip_query_hardware(static_cast<vip_query_hardware_property_e>(0x1000), sizeof(llm_uint8_t), &mmu_bits);"
      ],
      [
        409,
        "        if (mmu_bits > 0) {"
      ],
      [
        410,
        "            llm_phase_info_t* phase_info;"
      ],
      [
        411,
        "            llm_uint32_t j = 0, k = 0;"
      ],
      [
        412,
        "            for (const PhaseBase* phase : llm->phases) {"
      ],
      [
        413,
        "                phase_info = phase->get_info();"
      ],
      [
        414,
        "                if (LLM_PHASE_TYPE_NONE == phase_info->phase_type) {"
      ],
      [
        415,
        "                    continue;"
      ],
      [
        416,
        "                }"
      ],
      [
        417,
        "                for (j = 0; j < phase_info->blocks_count; j++) {"
      ],
      [
        418,
        "                    llm_block_t* block = &phase_info->blocks[j];"
      ],
      [
        419,
        "                    for (k = 0; k < block->nbg_count; k++) {"
      ],
      [
        420,
        "                        llm_nbg_t* nbg = &block->nbgs[k];"
      ],
      [
        421,
        "                        llm_util_FreeAlignedBuffer((llm_uint8_t*)nbg->nbg_data);"
      ],
      [
        422,
        "                    }"
      ],
      [
        423,
        "                }"
      ],
      [
        424,
        "            }"
      ],
      [
        425,
        "        }"
      ],
      [
        426,
        "    } else {"
      ],
      [
        427,
        "        llm_unload_alm(llm);"
      ],
      [
        428,
        "    }"
      ],
      [
        429,
        ""
      ],
      [
        430,
        "    return status;"
      ],
      [
        431,
        "}"
      ]
    ]
  },
  "vip_llm_cc:llm_prepare_engine": {
    "fn": "llm_prepare_engine",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 433,
    "endLine": 467,
    "sig": "static llm_status_e llm_prepare_engine(llm_engine_t* llm)",
    "params": [],
    "callers": [
      "vip_llm_prepare_engine (vip_llm.cc:577)"
    ],
    "callees": [
      "vip_query_hardware",
      "prepare"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: vip_llm_prepare_engine (vip_llm.cc:577)",
      "triggerSteps": [
        {
          "lbl": "Caller: vip_llm_prepare_engine (vip_llm.cc:577)",
          "depth": 0,
          "loc": "vip_llm_prepare_engine (vip_llm.cc:577)",
          "desc": "Code-Graph 实证上层调用: vip_llm_prepare_engine (vip_llm.cc:577)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "llm_prepare_engine()"
    },
    "lines": [
      [
        433,
        "static llm_status_e llm_prepare_engine(llm_engine_t* llm) {"
      ],
      [
        434,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        435,
        "    llm_uint8_t mmu_bits = 0;"
      ],
      [
        436,
        ""
      ],
      [
        437,
        "    vip_query_hardware(static_cast<vip_query_hardware_property_e>(0x1000), sizeof(llm_uint8_t), &mmu_bits);"
      ],
      [
        438,
        "    if ((40 == mmu_bits) && (llm->debug_param.fast_load_mode == 1)) {"
      ],
      [
        439,
        "        llm->fast_load_mode = 1;"
      ],
      [
        440,
        "    } else {"
      ],
      [
        441,
        "        llm->fast_load_mode = 0;"
      ],
      [
        442,
        "    }"
      ],
      [
        443,
        ""
      ],
      [
        444,
        "    /* the size of NBG file less than 3G, force to use the fast load mode */"
      ],
      [
        445,
        "    if (llm->total_model_size < 0xC0000000) {"
      ],
      [
        446,
        "        llm->fast_load_mode = 1;"
      ],
      [
        447,
        "        llm_debug(\"total nbg size=0x%x, used the fast load mode\\n\", llm->total_model_size);"
      ],
      [
        448,
        "    }"
      ],
      [
        449,
        ""
      ],
      [
        450,
        "    // if (llm->debug_param.fast_load_mode == 0) {"
      ],
      [
        451,
        "    //     llm->fast_load_mode = 0;"
      ],
      [
        452,
        "    // }"
      ],
      [
        453,
        ""
      ],
      [
        454,
        "    if (llm->fast_load_mode) {"
      ],
      [
        455,
        "        for (PhaseBase* phase : llm->phases) {"
      ],
      [
        456,
        "            status = phase->prepare(llm);"
      ],
      [
        457,
        "            if (status != LLM_SUCCESS) {"
      ],
      [
        458,
        "                llm_phase_info_t* phase_info = phase->get_info();"
      ],
      [
        459,
        "                llm_error(\"phase '%s' prepare\\n\", phase_info->phase_name.c_str());"
      ],
      [
        460,
        "                llmGoOnError(LLM_ERROR_FAILURE);"
      ],
      [
        461,
        "            }"
      ],
      [
        462,
        "        }"
      ],
      [
        463,
        "    }"
      ],
      [
        464,
        ""
      ],
      [
        465,
        "onError:"
      ],
      [
        466,
        "    return status;"
      ],
      [
        467,
        "}"
      ]
    ]
  },
  "vip_llm_cc:llm_unprepare_engine": {
    "fn": "llm_unprepare_engine",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 469,
    "endLine": 483,
    "sig": "static llm_status_e llm_unprepare_engine(llm_engine_t* llm)",
    "params": [],
    "callers": [
      "vip_llm_destroy_engine (vip_llm.cc:488)"
    ],
    "callees": [
      "unprepare"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: vip_llm_destroy_engine (vip_llm.cc:488)",
      "triggerSteps": [
        {
          "lbl": "Caller: vip_llm_destroy_engine (vip_llm.cc:488)",
          "depth": 0,
          "loc": "vip_llm_destroy_engine (vip_llm.cc:488)",
          "desc": "Code-Graph 实证上层调用: vip_llm_destroy_engine (vip_llm.cc:488)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "llm_unprepare_engine()"
    },
    "lines": [
      [
        469,
        "static llm_status_e llm_unprepare_engine(llm_engine_t* llm) {"
      ],
      [
        470,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        471,
        ""
      ],
      [
        472,
        "    for (PhaseBase* phase : llm->phases) {"
      ],
      [
        473,
        "        status = phase->unprepare(llm);"
      ],
      [
        474,
        "        if (status != LLM_SUCCESS) {"
      ],
      [
        475,
        "            llm_phase_info_t* phase_info = phase->get_info();"
      ],
      [
        476,
        "            llm_error(\"phase '%s' unprepare\\n\", phase_info->phase_name.c_str());"
      ],
      [
        477,
        "            llmGoOnError(LLM_ERROR_FAILURE);"
      ],
      [
        478,
        "        }"
      ],
      [
        479,
        "    }"
      ],
      [
        480,
        ""
      ],
      [
        481,
        "onError:"
      ],
      [
        482,
        "    return status;"
      ],
      [
        483,
        "}"
      ]
    ]
  },
  "vip_llm_cc:vip_llm_destroy_engine": {
    "fn": "vip_llm_destroy_engine",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 485,
    "endLine": 503,
    "sig": "llm_status_e vip_llm_destroy_engine(llm_engine_t* llm)",
    "params": [],
    "callers": [
      "main (vpm_llm_run.cc:90)",
      "viplite_llm_backend_destroy (backend_viplite_llm.cc:91)"
    ],
    "callees": [
      "llm_unprepare_engine",
      "llm_preload_nbg_uninit",
      "llm_uninit_tokens_output",
      "llm_engine_destroy_tensors",
      "llm_uninit_engine",
      "vip_destroy"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: main (vpm_llm_run.cc:90), viplite_llm_backend_destroy (backend_viplite_llm.cc:91)",
      "triggerSteps": [
        {
          "lbl": "Caller: main (vpm_llm_run.cc:90)",
          "depth": 0,
          "loc": "main (vpm_llm_run.cc:90)",
          "desc": "Code-Graph 实证上层调用: main (vpm_llm_run.cc:90)"
        },
        {
          "lbl": "Caller: viplite_llm_backend_destroy (backend_viplite_llm.cc:91)",
          "depth": 1,
          "loc": "viplite_llm_backend_destroy (backend_viplite_llm.cc:91)",
          "desc": "Code-Graph 实证上层调用: viplite_llm_backend_destroy (backend_viplite_llm.cc:91)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "vip_llm_destroy_engine()"
    },
    "lines": [
      [
        485,
        "llm_status_e vip_llm_destroy_engine(llm_engine_t* llm) {"
      ],
      [
        486,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        487,
        ""
      ],
      [
        488,
        "    llm_unprepare_engine(llm);"
      ],
      [
        489,
        ""
      ],
      [
        490,
        "    llm_preload_nbg_uninit(llm);"
      ],
      [
        491,
        ""
      ],
      [
        492,
        "    llm_uninit_tokens_output(llm);"
      ],
      [
        493,
        ""
      ],
      [
        494,
        "    llm_engine_destroy_tensors(llm);"
      ],
      [
        495,
        ""
      ],
      [
        496,
        "    llm_uninit_engine(llm);"
      ],
      [
        497,
        ""
      ],
      [
        498,
        "    vip_destroy();"
      ],
      [
        499,
        ""
      ],
      [
        500,
        "    delete llm;"
      ],
      [
        501,
        ""
      ],
      [
        502,
        "    return status;"
      ],
      [
        503,
        "}"
      ]
    ]
  },
  "vip_llm_cc:vip_llm_create_engine": {
    "fn": "vip_llm_create_engine",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 505,
    "endLine": 557,
    "sig": "llm_status_e vip_llm_create_engine(const char* engine_file, llm_engine_t** llm)",
    "params": [
      {
        "name": "llm_engine_t",
        "type": "struct/ctx",
        "val": "L505 调 vip_init() 与 llm_init_engine() 构造 PhaseBase 向量",
        "note": "初始化 Viplite SDK，解析 model_config.json，构建 Encode / Prefill / Decode PhaseBase 与共享权重/KV-Cache 张量池。",
        "structId": "llm_engine_t"
      }
    ],
    "callers": [
      "main (vpm_llm_run.cc:67)",
      "viplite_llm_backend_create (backend_viplite_llm.cc:32)"
    ],
    "callees": [
      "llm_gettime",
      "vip_init",
      "llm_init_engine",
      "llm_dump_engine_param",
      "vip_llm_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: main (vpm_llm_run.cc:67), viplite_llm_backend_create (backend_viplite_llm.cc:32)",
      "triggerSteps": [
        {
          "lbl": "Caller: main (vpm_llm_run.cc:67)",
          "depth": 0,
          "loc": "main (vpm_llm_run.cc:67)",
          "desc": "Code-Graph 实证上层调用: main (vpm_llm_run.cc:67)"
        },
        {
          "lbl": "Caller: viplite_llm_backend_create (backend_viplite_llm.cc:32)",
          "depth": 1,
          "loc": "viplite_llm_backend_create (backend_viplite_llm.cc:32)",
          "desc": "Code-Graph 实证上层调用: viplite_llm_backend_create (backend_viplite_llm.cc:32)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "vip_llm_create_engine()"
    },
    "lines": [
      [
        505,
        "llm_status_e vip_llm_create_engine(const char* engine_file, llm_engine_t** llm) {"
      ],
      [
        506,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        507,
        "    llm_engine_t* engine = LLM_NULL;"
      ],
      [
        508,
        "    llm_uint64_t start = 0, end = 0;"
      ],
      [
        509,
        ""
      ],
      [
        510,
        "    if (NULL == engine_file) {"
      ],
      [
        511,
        "        llm_error(\"engine file is NULL\\n\");"
      ],
      [
        512,
        "        llmGoOnError(LLM_ERROR_INVALID_ARGUMENTS);"
      ],
      [
        513,
        "    }"
      ],
      [
        514,
        "    start = llm_gettime();"
      ],
      [
        515,
        ""
      ],
      [
        516,
        "    engine = new llm_engine_t();"
      ],
      [
        517,
        ""
      ],
      [
        518,
        "    engine->debug_param.check_result = 0;"
      ],
      [
        519,
        "    engine->debug_param.save_output = 0;"
      ],
      [
        520,
        "    /* default works in continuous mode */"
      ],
      [
        521,
        "    engine->debug_param.profiler = 0;"
      ],
      [
        522,
        "    engine->debug_param.use_group = 1;"
      ],
      [
        523,
        "    engine->debug_param.loop_count = -1;"
      ],
      [
        524,
        "    llm_info(\"viplite llm backend engine file=%s use_group=%d\\n\", engine_file, engine->debug_param.use_group);"
      ],
      [
        525,
        ""
      ],
      [
        526,
        "    status = static_cast<llm_status_e>(vip_init());"
      ],
      [
        527,
        "    if (status != LLM_SUCCESS) {"
      ],
      [
        528,
        "        llm_error(\"init viplite driver\\n\");"
      ],
      [
        529,
        "        llmGoOnError(status);"
      ],
      [
        530,
        "    }"
      ],
      [
        531,
        ""
      ],
      [
        532,
        "    status = llm_init_engine(engine_file, engine);"
      ],
      [
        533,
        "    if (status != LLM_SUCCESS) {"
      ],
      [
        534,
        "        llm_error(\"init llm engine\\n\");"
      ],
      [
        535,
        "        llmGoOnError(status);"
      ],
      [
        536,
        "    }"
      ],
      [
        537,
        ""
      ],
      [
        538,
        "    if (llm != NULL) {"
      ],
      [
        539,
        "        *llm = engine;"
      ],
      [
        540,
        "    } else {"
      ],
      [
        541,
        "        llm_error(\"llm args is null\\n\");"
      ],
      [
        542,
        "        llmGoOnError(LLM_ERROR_INVALID_ARGUMENTS);"
      ],
      [
        543,
        "    }"
      ],
      [
        544,
        ""
      ],
      [
        545,
        "    if (engine->debug_param.profiler) {"
      ],
      [
        546,
        "        end = llm_gettime();"
      ],
      [
        547,
        "        llm_printf(\"create engine time=%llums\\n\", (end - start) / 1000);"
      ],
      [
        548,
        "    }"
      ],
      [
        549,
        ""
      ],
      [
        550,
        "    return status;"
      ],
      [
        551,
        "onError:"
      ],
      [
        552,
        "    if (engine != LLM_NULL) {"
      ],
      [
        553,
        "        llm_dump_engine_param(engine);"
      ],
      [
        554,
        "    }"
      ],
      [
        555,
        "    llm_error(\"create engine\\n\");"
      ],
      [
        556,
        "    return status;"
      ],
      [
        557,
        "}"
      ]
    ]
  },
  "vip_llm_cc:vip_llm_prepare_engine": {
    "fn": "vip_llm_prepare_engine",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 559,
    "endLine": 591,
    "sig": "llm_status_e vip_llm_prepare_engine(llm_engine llm)",
    "params": [],
    "callers": [
      "main (vpm_llm_run.cc:73)",
      "viplite_llm_backend_prepare (backend_viplite_llm.cc:50)"
    ],
    "callees": [
      "llm_gettime",
      "llm_engine_create_tensors",
      "llm_init_tokens_output",
      "llm_preload_nbg_init",
      "llm_prepare_engine",
      "llm_dump_engine_param",
      "vip_llm_print"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: main (vpm_llm_run.cc:73), viplite_llm_backend_prepare (backend_viplite_llm.cc:50)",
      "triggerSteps": [
        {
          "lbl": "Caller: main (vpm_llm_run.cc:73)",
          "depth": 0,
          "loc": "main (vpm_llm_run.cc:73)",
          "desc": "Code-Graph 实证上层调用: main (vpm_llm_run.cc:73)"
        },
        {
          "lbl": "Caller: viplite_llm_backend_prepare (backend_viplite_llm.cc:50)",
          "depth": 1,
          "loc": "viplite_llm_backend_prepare (backend_viplite_llm.cc:50)",
          "desc": "Code-Graph 实证上层调用: viplite_llm_backend_prepare (backend_viplite_llm.cc:50)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "vip_llm_prepare_engine()"
    },
    "lines": [
      [
        559,
        "llm_status_e vip_llm_prepare_engine(llm_engine llm) {"
      ],
      [
        560,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        561,
        "    llm_engine_t* engine = llm;"
      ],
      [
        562,
        "    llm_uint64_t start = 0, end = 0;"
      ],
      [
        563,
        ""
      ],
      [
        564,
        "    if (llm == LLM_NULL) {"
      ],
      [
        565,
        "        llm_error(\"llm args is null\\n\");"
      ],
      [
        566,
        "        llmGoOnError(LLM_ERROR_INVALID_ARGUMENTS);"
      ],
      [
        567,
        "    }"
      ],
      [
        568,
        ""
      ],
      [
        569,
        "    start = llm_gettime();"
      ],
      [
        570,
        ""
      ],
      [
        571,
        "    llmOnError(llm_engine_create_tensors(engine));"
      ],
      [
        572,
        ""
      ],
      [
        573,
        "    llmOnError(llm_init_tokens_output(engine));"
      ],
      [
        574,
        ""
      ],
      [
        575,
        "    llmOnError(llm_preload_nbg_init(engine));"
      ],
      [
        576,
        ""
      ],
      [
        577,
        "    llmOnError(llm_prepare_engine(engine));"
      ],
      [
        578,
        ""
      ],
      [
        579,
        "    if (engine->debug_param.profiler) {"
      ],
      [
        580,
        "        end = llm_gettime();"
      ],
      [
        581,
        "        llm_printf(\"prepare engine time=%llums\\n\", (end - start) / 1000);"
      ],
      [
        582,
        "    }"
      ],
      [
        583,
        ""
      ],
      [
        584,
        "    return status;"
      ],
      [
        585,
        "onError:"
      ],
      [
        586,
        "    if (engine != LLM_NULL) {"
      ],
      [
        587,
        "        llm_dump_engine_param(engine);"
      ],
      [
        588,
        "    }"
      ],
      [
        589,
        "    llm_error(\"prepare engine\\n\");"
      ],
      [
        590,
        "    return status;"
      ],
      [
        591,
        "}"
      ]
    ]
  },
  "vip_llm_cc:vip_llm_query_engine": {
    "fn": "vip_llm_query_engine",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 593,
    "endLine": 621,
    "sig": "llm_status_e vip_llm_query_engine(llm_engine_t* llm, llm_query_type_e type, void* val_ptr)",
    "params": [],
    "callers": [
      "viplite_llm_backend_query (backend_viplite_llm.cc:67)"
    ],
    "callees": [
      "llm_phase_get_info"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: viplite_llm_backend_query (backend_viplite_llm.cc:67)",
      "triggerSteps": [
        {
          "lbl": "Caller: viplite_llm_backend_query (backend_viplite_llm.cc:67)",
          "depth": 0,
          "loc": "viplite_llm_backend_query (backend_viplite_llm.cc:67)",
          "desc": "Code-Graph 实证上层调用: viplite_llm_backend_query (backend_viplite_llm.cc:67)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "vip_llm_query_engine()"
    },
    "lines": [
      [
        593,
        "llm_status_e vip_llm_query_engine(llm_engine_t* llm, llm_query_type_e type, void* val_ptr) {"
      ],
      [
        594,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        595,
        "    if (llm == LLM_NULL) {"
      ],
      [
        596,
        "        llm_error(\"llm args is null\\n\");"
      ],
      [
        597,
        "        return LLM_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        598,
        "    }"
      ],
      [
        599,
        "    if (type == LLM_QUERY_KV_CACHE_SIZE) {"
      ],
      [
        600,
        "        *((llm_uint32_t*)val_ptr) = llm->kv_cache_size;"
      ],
      [
        601,
        "    } else if (type == LLM_QUERY_WHISPER_INPUT_FEATURE_SIZE) {"
      ],
      [
        602,
        "        if ((0 != strcmp(llm->model_name, \"whisper\")) &&"
      ],
      [
        603,
        "            (0 != strcmp(llm->model_name, \"qwen3_asr\"))) {"
      ],
      [
        604,
        "            llm_error(\"audio feature-size query is only valid for whisper or qwen3_asr\\n\");"
      ],
      [
        605,
        "        }"
      ],
      [
        606,
        "        llm_phase_info_t* encode_phase = llm_phase_get_info(llm, LLM_PHASE_TYPE_ENCODE);"
      ],
      [
        607,
        "        if (LLM_NULL == encode_phase->input_size) {"
      ],
      [
        608,
        "            llm_error(\"try to query 'LLM_QUERY_WHISPER_INPUT_FEATURE_SIZE', but input_size is null\\n\");"
      ],
      [
        609,
        "        }"
      ],
      [
        610,
        "        std::vector<llm_uint32_t>& val_vec = *(static_cast<std::vector<llm_uint32_t>*>(val_ptr));"
      ],
      [
        611,
        "        val_vec.clear();"
      ],
      [
        612,
        "        for (llm_uint32_t i = 0; i < encode_phase->phase_rt_count; i++) {"
      ],
      [
        613,
        "            val_vec.push_back(encode_phase->input_size[i]);"
      ],
      [
        614,
        "        }"
      ],
      [
        615,
        "    } else {"
      ],
      [
        616,
        "        llm_error(\"vip_llm_query_engine: invalid query type\\n\");"
      ],
      [
        617,
        "        llmGoOnError(LLM_ERROR_FAILURE);"
      ],
      [
        618,
        "    }"
      ],
      [
        619,
        "onError:"
      ],
      [
        620,
        "    return status;"
      ],
      [
        621,
        "}"
      ]
    ]
  },
  "vip_llm_cc:vip_llm_set_engine": {
    "fn": "vip_llm_set_engine",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 623,
    "endLine": 714,
    "sig": "llm_status_e vip_llm_set_engine(llm_engine_t* llm, llm_set_type_e type, const void* val_ptr)",
    "params": [],
    "callers": [
      "viplite_llm_backend_set (backend_viplite_llm.cc:82)"
    ],
    "callees": [],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: viplite_llm_backend_set (backend_viplite_llm.cc:82)",
      "triggerSteps": [
        {
          "lbl": "Caller: viplite_llm_backend_set (backend_viplite_llm.cc:82)",
          "depth": 0,
          "loc": "viplite_llm_backend_set (backend_viplite_llm.cc:82)",
          "desc": "Code-Graph 实证上层调用: viplite_llm_backend_set (backend_viplite_llm.cc:82)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "vip_llm_set_engine()"
    },
    "lines": [
      [
        623,
        "llm_status_e vip_llm_set_engine(llm_engine_t* llm, llm_set_type_e type, const void* val_ptr) {"
      ],
      [
        624,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        625,
        "    if (llm == LLM_NULL) {"
      ],
      [
        626,
        "        llm_error(\"llm args is null\\n\");"
      ],
      [
        627,
        "        return LLM_ERROR_INVALID_ARGUMENTS;"
      ],
      [
        628,
        "    }"
      ],
      [
        629,
        "    if (type == LLM_SET_KV_CACHE_PTR) {"
      ],
      [
        630,
        "        llm_uint64_t addr = 0;"
      ],
      [
        631,
        "        llm->kv_cache_user_memory = *(llm_ptr*)val_ptr;"
      ],
      [
        632,
        "        addr = (llm_uint64_t)llm->kv_cache_user_memory;"
      ],
      [
        633,
        "        if (addr % 4096 != 0) {"
      ],
      [
        634,
        "            llm_error(\"user pass kv cache address invalid, which must align with 4096 \\n\");"
      ],
      [
        635,
        "            llmGoOnError(LLM_ERROR_INVALID_ARGUMENTS);"
      ],
      [
        636,
        "        }"
      ],
      [
        637,
        "        llm_debug(\"set engine kv_cache_user_memory=%p\\n\", addr);"
      ],
      [
        638,
        "    } else if (type == LLM_SET_POSTPROCESS_DO_SAMPLE) {"
      ],
      [
        639,
        "        llm_int32_t temp_algo = (llm_int32_t)llm->llm_prefill_token_postprocess.algo;"
      ],
      [
        640,
        "        llm_bool_t do_sample = *(llm_bool_t*)val_ptr;"
      ],
      [
        641,
        "        if (do_sample == true) {"
      ],
      [
        642,
        "            temp_algo |= LLM_POSTPROCESS_ALGO_DO_SAMPLE;"
      ],
      [
        643,
        "            temp_algo &= (~LLM_POSTPROCESS_ALGO_ARGMAX);"
      ],
      [
        644,
        "        } else {"
      ],
      [
        645,
        "            temp_algo |= LLM_POSTPROCESS_ALGO_ARGMAX;"
      ],
      [
        646,
        "            temp_algo &= (~LLM_POSTPROCESS_ALGO_DO_SAMPLE);"
      ],
      [
        647,
        "        }"
      ],
      [
        648,
        "        llm->llm_prefill_token_postprocess.param.do_sample = do_sample;"
      ],
      [
        649,
        "        llm->llm_decode_token_postprocess.param.do_sample = do_sample;"
      ],
      [
        650,
        "        llm->llm_prefill_token_postprocess.algo = static_cast<llm_postprocess_algorithm_e>(temp_algo);"
      ],
      [
        651,
        "        llm->llm_decode_token_postprocess.algo = static_cast<llm_postprocess_algorithm_e>(temp_algo);"
      ],
      [
        652,
        "        llm_debug(\"set engine do_sample=%s\\n\", do_sample ? \"true\" : \"false\");"
      ],
      [
        653,
        "    } else if (type == LLM_SET_POSTPROCESS_K) {"
      ],
      [
        654,
        "        llm_int32_t temp_algo = (llm_int32_t)llm->llm_prefill_token_postprocess.algo;"
      ],
      [
        655,
        "        llm_int32_t k = *(llm_int32_t*)val_ptr;"
      ],
      [
        656,
        "        if (k > 0) {"
      ],
      [
        657,
        "            temp_algo |= LLM_POSTPROCESS_ALGO_TOP_K;"
      ],
      [
        658,
        "        } else {"
      ],
      [
        659,
        "            temp_algo &= (~LLM_POSTPROCESS_ALGO_TOP_K);"
      ],
      [
        660,
        "        }"
      ],
      [
        661,
        "        llm->llm_prefill_token_postprocess.param.k = k;"
      ],
      [
        662,
        "        llm->llm_decode_token_postprocess.param.k = k;"
      ],
      [
        663,
        "        llm->llm_prefill_token_postprocess.algo = static_cast<llm_postprocess_algorithm_e>(temp_algo);"
      ],
      [
        664,
        "        llm->llm_decode_token_postprocess.algo = static_cast<llm_postprocess_algorithm_e>(temp_algo);"
      ],
      [
        665,
        "        llm_debug(\"set engine k=%d\\n\", k);"
      ],
      [
        666,
        "    } else if (type == LLM_SET_POSTPROCESS_P) {"
      ],
      [
        667,
        "        llm_int32_t temp_algo = (llm_int32_t)llm->llm_prefill_token_postprocess.algo;"
      ],
      [
        668,
        "        llm_float_t p = *(llm_float_t*)val_ptr;"
      ],
      [
        669,
        "        if (p < 1.0) {"
      ],
      [
        670,
        "            temp_algo |= LLM_POSTPROCESS_ALGO_TOP_P;"
      ],
      [
        671,
        "        } else {"
      ],
      [
        672,
        "            temp_algo &= (~LLM_POSTPROCESS_ALGO_TOP_P);"
      ],
      [
        673,
        "        }"
      ],
      [
        674,
        "        llm->llm_prefill_token_postprocess.param.p = p;"
      ],
      [
        675,
        "        llm->llm_decode_token_postprocess.param.p = p;"
      ],
      [
        676,
        "        llm->llm_prefill_token_postprocess.algo = static_cast<llm_postprocess_algorithm_e>(temp_algo);"
      ],
      [
        677,
        "        llm->llm_decode_token_postprocess.algo = static_cast<llm_postprocess_algorithm_e>(temp_algo);"
      ],
      [
        678,
        "        llm_debug(\"set engine p=%f\\n\", p);"
      ],
      [
        679,
        "    } else if (type == LLM_SET_POSTPROCESS_TEMPERATURE) {"
      ],
      [
        680,
        "        llm_int32_t temp_algo = (llm_int32_t)llm->llm_prefill_token_postprocess.algo;"
      ],
      [
        681,
        "        llm_float_t temperature = *(llm_float_t*)val_ptr;"
      ],
      [
        682,
        "        if (temperature > 0) {"
      ],
      [
        683,
        "            temp_algo |= LLM_POSTPROCESS_ALGO_TEMPERATURE;"
      ],
      [
        684,
        "        } else {"
      ],
      [
        685,
        "            temp_algo &= (~LLM_POSTPROCESS_ALGO_TEMPERATURE);"
      ],
      [
        686,
        "        }"
      ],
      [
        687,
        "        llm->llm_prefill_token_postprocess.param.temperature = temperature;"
      ],
      [
        688,
        "    /* ... (92 lines total; see L623-714) ... */"
      ],
      [
        714,
        "}"
      ]
    ]
  },
  "vip_llm_cc:vip_llm_run_engine": {
    "fn": "vip_llm_run_engine",
    "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "line": 716,
    "endLine": 758,
    "sig": "llm_status_e vip_llm_run_engine(llm_engine_t* llm)",
    "params": [
      {
        "name": "PhaseBase",
        "type": "struct/ctx",
        "val": "L716 RoPE + Mask 准备与 PhaseBase::run() 自回归循环",
        "note": "计算 RoPE cos/sin 与 Attention Mask，推进 PhaseBase::run()（KV 偏移更新 + LOCK_VA/SUBMIT_TASK），输出 logits 与 token。",
        "structId": "PhaseBase"
      }
    ],
    "callers": [
      "main (vpm_llm_run.cc:82)",
      "viplite_llm_backend_generate (backend_viplite_llm.cc:106)"
    ],
    "callees": [
      "llm_reset_model_param",
      "llm_os_memcpy",
      "llm_phase_find",
      "llm_rotary_generate_cos_sin",
      "llm_mask_generate_mask",
      "run",
      "unprepare",
      "llm_dump_engine_param"
    ],
    "origin": {
      "kind": "userspace_sdk_chain",
      "hasUserspaceApp": true,
      "hasSoChain": true,
      "headLabel": "H:用户态上层",
      "summary": "Userspace SDK 实证调用方: main (vpm_llm_run.cc:82), viplite_llm_backend_generate (backend_viplite_llm.cc:106)",
      "triggerSteps": [
        {
          "lbl": "Caller: main (vpm_llm_run.cc:82)",
          "depth": 0,
          "loc": "main (vpm_llm_run.cc:82)",
          "desc": "Code-Graph 实证上层调用: main (vpm_llm_run.cc:82)"
        },
        {
          "lbl": "Caller: viplite_llm_backend_generate (backend_viplite_llm.cc:106)",
          "depth": 1,
          "loc": "viplite_llm_backend_generate (backend_viplite_llm.cc:106)",
          "desc": "Code-Graph 实证上层调用: viplite_llm_backend_generate (backend_viplite_llm.cc:106)"
        }
      ],
      "soLibs": [
        {
          "shortName": "libacuityllm_rt.so\nmultimodal rt",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
          "desc": "上层多模态运行时调用 builtin backend"
        },
        {
          "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
          "kind": "so",
          "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
          "desc": "backend_viplite_llm + vip_llm.cc 多阶段引擎"
        },
        {
          "shortName": "libNBGlinker.so\nvip_llm_network.cc",
          "kind": "so",
          "loc": "nbg_linker/nbg_lk.c",
          "desc": "加载各 Phase .nb 子网络"
        },
        {
          "shortName": "libVIPhal.so\nvip_hal_os.c",
          "kind": "bridge",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c",
          "desc": "最终 open/ioctl(/dev/vipcore)"
        }
      ],
      "targetLabel": "vip_llm_run_engine()"
    },
    "lines": [
      [
        716,
        "llm_status_e vip_llm_run_engine(llm_engine_t* llm) {"
      ],
      [
        717,
        "    llm_status_e status = LLM_SUCCESS;"
      ],
      [
        718,
        ""
      ],
      [
        719,
        "    llmOnError(llm_reset_model_param(llm));"
      ],
      [
        720,
        ""
      ],
      [
        721,
        "    if (llm->engine_api_param.enable) {"
      ],
      [
        722,
        "        llm_uint64_t size = llm->engine_api_param.input_ids_count * sizeof(llm_int32_t);"
      ],
      [
        723,
        "        llm_os_memcpy(llm->all_tokens, llm->engine_api_param.input_ids, size);"
      ],
      [
        724,
        ""
      ],
      [
        725,
        "        if (llm_phase_find(llm, LLM_PHASE_TYPE_LLM_PREFILL) && (llm->model_param.config_param.has(\"grid\"))) {"
      ],
      [
        726,
        "            status = llm_rotary_generate_cos_sin(llm);"
      ],
      [
        727,
        "            if (LLM_SUCCESS != status) {"
      ],
      [
        728,
        "                llm_error(\"generate mrope cos sin cache. status=%d\\n\", status);"
      ],
      [
        729,
        "                llmGoOnError(status);"
      ],
      [
        730,
        "            }"
      ],
      [
        731,
        "        }"
      ],
      [
        732,
        "    }"
      ],
      [
        733,
        ""
      ],
      [
        734,
        "    if (llm_phase_find(llm, LLM_PHASE_TYPE_LLM_PREFILL) || llm_phase_find(llm, LLM_PHASE_TYPE_LLM_DECODE) ||"
      ],
      [
        735,
        "        llm_phase_find(llm, LLM_PHASE_TYPE_EMBEDDING_GEMMA_PREFILL)) {"
      ],
      [
        736,
        "        llmOnError(llm_mask_generate_mask(llm));"
      ],
      [
        737,
        "    }"
      ],
      [
        738,
        ""
      ],
      [
        739,
        "    for (PhaseBase* phase : llm->phases) {"
      ],
      [
        740,
        "        if ((phase->get_type() == LLM_PHASE_TYPE_LLM_DECODE) && (llm->model_param.run_mode == LLM_RUN_MODE_ONCE)) {"
      ],
      [
        741,
        "            continue;"
      ],
      [
        742,
        "        }"
      ],
      [
        743,
        "        llmOnError(phase->run(llm));"
      ],
      [
        744,
        "    }"
      ],
      [
        745,
        ""
      ],
      [
        746,
        "onError:"
      ],
      [
        747,
        "    if ((0 == llm->fast_load_mode) && (1 == llm->model_param.weight_share)) {"
      ],
      [
        748,
        "        for (PhaseBase* phase : llm->phases) {"
      ],
      [
        749,
        "            if (phase->get_type() == LLM_PHASE_TYPE_LLM_PREFILL) {"
      ],
      [
        750,
        "                phase->unprepare(llm);"
      ],
      [
        751,
        "            }"
      ],
      [
        752,
        "        }"
      ],
      [
        753,
        "    }"
      ],
      [
        754,
        "    if (status != LLM_SUCCESS) {"
      ],
      [
        755,
        "        llm_dump_engine_param(llm);"
      ],
      [
        756,
        "    }"
      ],
      [
        757,
        "    return status;"
      ],
      [
        758,
        "}"
      ]
    ]
  }
};
