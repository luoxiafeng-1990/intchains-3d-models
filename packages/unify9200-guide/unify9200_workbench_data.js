// AUTO-GENERATED CODE-GRAPH VERIFIED TAB 7 WORKBENCH DATA FOR unify-9200O
window.TAB7_WORKBENCH_FILES = [
  {
    "id": "drv_c",
    "path": "hal/os/linux/kernel/gc_hal_kernel_driver.c",
    "shortName": "gc_hal_kernel_driver.c",
    "obj": "galcore.ko",
    "prov": "upstream",
    "isKernel": true,
    "summary": "【M199 字符驱动入口 · 全20函数 AST 实证】module_init(viv_dev_init) → viv_dev_probe → drv_init → register_chrdev(199, \"galcore\")；drv_open / drv_ioctl(30000) / drv_release 为 driver_fops 独立系统调用入口（互不调用）。",
    "outline": [
      {
        "fn": "viv_dev_init",
        "line": 1498,
        "chainId": "ch_boot_m199",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "viv_dev_probe",
        "line": 1175,
        "chainId": "ch_boot_m199",
        "beatIdx": 1,
        "kind": "callback"
      },
      {
        "fn": "_InitModuleParam",
        "line": 101,
        "chainId": "ch_boot_m199",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "_SyncModuleParam",
        "line": 306,
        "chainId": "ch_boot_m199",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "drv_init",
        "line": 1097,
        "chainId": "ch_boot_m199",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "gckOS_DumpParam",
        "line": 444,
        "chainId": "ch_boot_m199",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "viv_misc_device_node_create",
        "line": 936,
        "chainId": "ch_boot_m199",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "viv_char_device_node_create",
        "line": 1029,
        "chainId": "ch_boot_m199",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "drv_open",
        "line": 565,
        "chainId": "ch_drv_open",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "viv_get_dev_index",
        "line": 87,
        "chainId": "ch_drv_open",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "drv_ioctl",
        "line": 695,
        "chainId": "ch_drv_ioctl",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "drv_release",
        "line": 626,
        "chainId": "ch_drv_release",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "viv_dev_exit",
        "line": 1522,
        "chainId": "ch_drv_teardown",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "viv_dev_remove",
        "line": 1331,
        "chainId": "ch_drv_teardown",
        "beatIdx": 1,
        "kind": "callback"
      },
      {
        "fn": "drv_exit",
        "line": 1147,
        "chainId": "ch_drv_teardown",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "viv_char_device_node_destroy",
        "line": 1023,
        "chainId": "ch_drv_teardown",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "viv_misc_device_node_destroy",
        "line": 1013,
        "chainId": "ch_drv_teardown",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "viv_dev_shutdown",
        "line": 1361,
        "chainId": "ch_drv_teardown",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "viv_dev_suspend",
        "line": 1368,
        "chainId": "ch_drv_pm",
        "beatIdx": 0,
        "kind": "callback"
      },
      {
        "fn": "viv_dev_resume",
        "line": 1403,
        "chainId": "ch_drv_pm",
        "beatIdx": 1,
        "kind": "callback"
      }
    ],
    "chains": {
      "ch_boot_m199": {
        "id": "ch_boot_m199",
        "origin": {
          "kind": "kernel_initcall",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核启动/卸载触发\n(module_init · 无App)",
          "triggerSteps": [
            {
              "lbl": "K0: insmod / rmmod",
              "loc": "kernel/module.c:do_init_module"
            },
            {
              "lbl": "K1: module_init(viv_dev_init)",
              "loc": "hal/os/linux/kernel/gc_hal_kernel_driver.c:1498"
            }
          ],
          "summary": "内核 init/exit 段由 do_one_initcall/delete_module 自举执行 viv_dev_init()，无上层 App 调用",
          "targetLabel": "module_init(viv_dev_init)"
        },
        "title": "驱动装载→DT探测→建 M199: viv_dev_init →[platform总线]→ viv_dev_probe → drv_init → viv_char_device_node_create",
        "mounts": [
          "vfs",
          "cdev_map",
          "devtmpfs_tree",
          "shell"
        ],
        "mountNames": [
          "KernelTriggerTree3D",
          "ChronoCallTree3D",
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D",
          "DevtmpfsWoodTree3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: viv_dev_init()",
            "funcKey": "drv_c:viv_dev_init",
            "line": "gc_hal_kernel_driver.c:1498",
            "sub": "module_init → 注册 platform_driver\n(此时 0 App、尚无 /dev/galcore)"
          },
          {
            "fn": "B: viv_dev_probe()",
            "funcKey": "drv_c:viv_dev_probe",
            "line": "gc_hal_kernel_driver.c:1175",
            "sub": "DT matched \"tps,npu\"\n_InitModuleParam + adjustParam",
            "params": [
              {
                "name": "pdev",
                "type": "struct platform_device *",
                "val": "struct platform_device *"
              }
            ]
          },
          {
            "fn": "C: drv_init()",
            "funcKey": "drv_c:drv_init",
            "line": "gc_hal_kernel_driver.c:1097",
            "sub": "gckGALDEVICE_Construct/Start\n双核 NPU + 共享 40VA MMU"
          },
          {
            "fn": "D: char_device_node_create",
            "funcKey": "drv_c:viv_char_device_node_create",
            "line": "gc_hal_kernel_driver.c:1029",
            "sub": "register_chrdev(199, &driver_fops)\n+ device_create(/dev/galcore)",
            "params": [
              {
                "name": "dev_index",
                "type": "uint32_t",
                "val": "uint32_t"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/4 init(无App)",
            "activeNodeIdx": 0,
            "funcKey": "drv_c:viv_dev_init",
            "hl": [
              1498,
              1509
            ],
            "note": "T0(insmod/initcall): do_one_initcall() 调 viv_dev_init 注册 viv_dev_driver；无任何用户 App 参与！cdev_map 无 M199，/dev/galcore 尚不存在！",
            "mounts": [
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "gcsPLATFORM",
                  "highlightFields": [
                    "driver",
                    "name",
                    "ops"
                  ],
                  "overrides": {
                    "name": "\"galcore\"",
                    "driver": "&viv_dev_driver (.probe=viv_dev_probe)"
                  },
                  "runtimeDeps": {
                    "ops": {
                      "structId": "gcsPLATFORM_OPERATIONS",
                      "badge": "&default_ops"
                    }
                  }
                }
              ],
              "shell": {
                "badge": "T0: module_init",
                "badgeCls": "",
                "dev": [
                  "/dev/mem (1:1)",
                  "/dev/hx280 (240:0)"
                ],
                "sys": [
                  "+ /sys/bus/platform/drivers/galcore/module -> /sys/module/galcore"
                ],
                "proc": [
                  "/proc/devices",
                  "/proc/iomem"
                ]
              }
            }
          },
          {
            "label": "2/4 probe(DT)",
            "activeNodeIdx": 1,
            "funcKey": "drv_c:viv_dev_probe",
            "hl": [
              1175,
              1291
            ],
            "note": "T1(platform 总线匹配 tps,npu): really_probe() 回调 viv_dev_probe(pdev) → _InitModuleParam → adjustParam(_AdjustParam) → L1300 调 drv_init。",
            "mounts": [
              "plat_dt",
              "struct",
              "shell"
            ],
            "modelState": {
              "plat_dt": {
                "activeCount": 4,
                "litField": 1
              },
              "structs": [
                {
                  "structId": "gcsPLATFORM",
                  "highlightFields": [
                    "device",
                    "ops",
                    "coreCount",
                    "params"
                  ],
                  "overrides": {
                    "coreCount": "2 (npu1 + npu2)",
                    "ops": "&default_ops"
                  },
                  "runtimeDeps": {
                    "ops": {
                      "structId": "gcsPLATFORM_OPERATIONS",
                      "badge": "adjustParam"
                    }
                  }
                }
              ],
              "shell": {
                "badge": "T1: DT probe",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/mem (1:1)",
                  "/dev/hx280 (240:0)"
                ],
                "sys": [
                  "+ /sys/devices/platform/vip_npu/driver -> /sys/bus/platform/drivers/galcore"
                ],
                "proc": [
                  "+ /proc/device-tree/vip_npu/compatible",
                  "+ /proc/iomem/180000000_contiguous"
                ]
              }
            }
          },
          {
            "label": "3/4 drv_init",
            "activeNodeIdx": 2,
            "funcKey": "drv_c:drv_init",
            "hl": [
              1097,
              1131
            ],
            "note": "T2+T3: drv_init 先调 gckGALDEVICE_Construct/Start 初始化双核、MMU、WAIT-LINK 环与守护线程，再于 L1131 调 viv_char_device_node_create。",
            "mounts": [
              "list",
              "struct",
              "shell"
            ],
            "modelState": {
              "list": {
                "listName": "allocatorList",
                "nodes": [
                  "gfp",
                  "user",
                  "dmabuf",
                  "dma",
                  "reserved-mem"
                ],
                "litIdx": 4,
                "noKref": true
              },
              "structs": [
                {
                  "structId": "gckGALDEVICE",
                  "highlightFields": [
                    "platform",
                    "devCount",
                    "devices[gcdDEVICE_COUNT]",
                    "contiguousBases[gcdSYSTEM_RESERVE_COUNT]"
                  ],
                  "overrides": {
                    "devCount": "1 (2 cores)",
                    "contiguousBases[gcdSYSTEM_RESERVE_COUNT]": "0x180000000 (128MB)"
                  }
                }
              ],
              "shell": {
                "badge": "T2+T3: Start就绪",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/vidmem",
                  "+ /sys/kernel/irq/npu1/actions"
                ],
                "proc": [
                  "+ /proc/interrupts",
                  "+ /proc/self/fd/0 -> anon_inode:[galcore]"
                ]
              }
            }
          },
          {
            "label": "4/4 M199+节点",
            "activeNodeIdx": 3,
            "funcKey": "drv_c:viv_char_device_node_create",
            "hl": [
              1038,
              1070
            ],
            "note": "T4: register_chrdev(199, \"galcore\", &driver_fops) 先占 chrdevs[199] 再插 cdev_map->probes[199]（两表经 MKDEV(199,0) 桥接、严格分离）；device_create 建 /dev/galcore (199:0)，此时 struct file=NULL！",
            "mounts": [
              "vfs",
              "chrdevs",
              "cdev_map",
              "devtmpfs_tree",
              "struct",
              "shell"
            ],
            "modelState": {
              "vfs": {
                "stage": "node_ready",
                "focusRow": "galcore",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  },
                  {
                    "key": "hx280",
                    "path": "/dev/hx280",
                    "rdev": "240:0",
                    "present": true
                  }
                ],
                "litDentry": true,
                "litInode": true
              },
              "chrdevs": {
                "id": "chrdevs",
                "accent": "amber",
                "hdrLabel": "chrdevs[255]",
                "typeName": "struct char_device_struct *",
                "structId": "char_device_struct",
                "loc": "fs/char_dev.c:119",
                "desc": "反事实分离：chrdevs[199] 占 199:0..255 主设备号，cdev_map->probes[199] 挂 &driver_fops，经 dev_t 整数桥接！",
                "rows": [
                  {
                    "idxLbl": "[199]",
                    "state": "add",
                    "label": "[199] +\"galcore\"\n(char_device_struct *)"
                  },
                  {
                    "idxLbl": "[10]",
                    "state": "used",
                    "label": "[10] \"misc\""
                  },
                  {
                    "idxLbl": "[240]",
                    "state": "used",
                    "label": "[240] \"hx280\""
                  },
                  {
                    "idxLbl": "[1]",
                    "state": "used",
                    "label": "[1] \"mem\""
                  }
                ]
              },
              "cdev": {
                "mode": "shared199",
                "major": 199,
                "lit": "pillar0"
              },
              "wood": {
                "stage": "dev_ready",
                "dirLabel": "device_create\n(\"/dev/galcore\") ★",
                "budLbl": "/dev/galcore [199:0]"
              },
              "structs": [
                {
                  "structId": "cdev",
                  "highlightFields": [
                    "ops",
                    "dev",
                    "count"
                  ],
                  "overrides": {
                    "ops": "&driver_fops (无 .mmap!)",
                    "dev": "MKDEV(199, 0)",
                    "count": "256"
                  },
                  "runtimeDeps": {
                    "ops": {
                      "structId": "file_operations",
                      "badge": "&driver_fops"
                    }
                  }
                }
              ],
              "shell": {
                "badge": "T4: 节点就绪",
                "badgeCls": "",
                "dev": [
                  "+ /dev/galcore (199:0)",
                  "/dev/hx280 (240:0)"
                ],
                "sys": [
                  "+ /sys/class/graphics_class/galcore/dev",
                  "+ /sys/class/graphics_class/galcore/subsystem -> /sys/class/graphics_class"
                ],
                "proc": [
                  "+ /proc/devices"
                ]
              }
            }
          }
        ]
      },
      "ch_drv_open": {
        "id": "ch_drv_open",
        "origin": {
          "kind": "userspace_to_kernel",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(syscall → VFS)",
          "headLabel": "H:nbrun/ta",
          "triggerSteps": [
            {
              "lbl": "U1: 用户进程 (open)",
              "loc": "unify-9200O/asymmetric_quantized-u8/nbrun/main.c"
            },
            {
              "lbl": "U2: libGAL.so OS封装",
              "loc": "unify-9200O/hal/os/linux/user/gc_hal_user_os.c:1114,2910"
            }
          ],
          "soLibs": [
            {
              "shortName": "libovxlib / libvx",
              "badge": "libovxlib.so / libvx.so (OVX/EVIS)",
              "kind": "so",
              "loc": "ta_op/ · OVXLIB"
            },
            {
              "shortName": "libGAL.so\nsys/ioctl 入口",
              "badge": "libGAL.so (gc_hal_user_os.c)",
              "kind": "bridge",
              "loc": "hal/os/linux/user/gc_hal_user_os.c:2910"
            }
          ],
          "summary": "用户进程通过 VFS open 系统调用经 driver_fops.open 进入内核 drv_open()",
          "targetLabel": "sys_open → driver_fops.open (drv_open)"
        },
        "title": "driver_fops.open 入口: open(\"/dev/galcore\") → drv_open(L565) → viv_get_dev_index(L87)",
        "mounts": [
          "vfs",
          "chrdevs",
          "cdev_map",
          "dispatch",
          "struct",
          "shell"
        ],
        "mountNames": [
          "UserspaceCallTree3D",
          "CrossLibLinkedList3D",
          "ChronoCallTree3D",
          "VfsTripleMatrix3D",
          "ArrayCuboidRack3D",
          "CdevMapProbesRack3D",
          "gckDEVICE_DispatchRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: drv_open()",
            "funcKey": "drv_c:drv_open",
            "line": "gc_hal_kernel_driver.c:565",
            "sub": "VFS replace_fops 后首次调入\n分配 gcsHAL_PRIVATE_DATA",
            "params": [
              {
                "name": "inode",
                "type": "struct inode *",
                "val": "struct inode *",
                "structId": "inode"
              },
              {
                "name": "filp",
                "type": "struct file *",
                "val": "struct file *",
                "structId": "file"
              }
            ]
          },
          {
            "fn": "B: viv_get_dev_index()",
            "funcKey": "drv_c:viv_get_dev_index",
            "line": "gc_hal_kernel_driver.c:87",
            "sub": "L578: 按 inode 次设备号\n映射设备索引 index=0",
            "params": [
              {
                "name": "minor",
                "type": "uint32_t",
                "val": "uint32_t"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/2 drv_open()",
            "activeNodeIdx": 0,
            "funcKey": "drv_c:drv_open",
            "hl": [
              565,
              608
            ],
            "note": "仅当用户态调 open(\"/dev/galcore\") 时，VFS replace_fops 换成 &driver_fops 并回调 drv_open；注意 drv_open 不会调 drv_ioctl 或 drv_release！",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "galcore",
                "priv": "tgid",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ],
                "litFile": true
              },
              "chrdevs": {
                "id": "chrdevs",
                "accent": "amber",
                "hdrLabel": "chrdevs[255]",
                "typeName": "struct char_device_struct *",
                "structId": "char_device_struct",
                "rows": [
                  {
                    "idxLbl": "[199]",
                    "state": "used",
                    "label": "[199] \"galcore\""
                  },
                  {
                    "idxLbl": "[10]",
                    "state": "used",
                    "label": "[10] \"misc\""
                  }
                ]
              },
              "cdev": {
                "mode": "shared199",
                "major": 199,
                "lit": "pillar0"
              },
              "dispatch": {
                "slots": 4,
                "litIdx": 0
              },
              "structs": [
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op",
                    "private_data",
                    "f_inode"
                  ],
                  "overrides": {
                    "f_op": "&driver_fops (replace_fops 换表!)",
                    "private_data": "kzalloc(gcsHAL_PRIVATE_DATA)"
                  },
                  "runtimeDeps": {
                    "private_data": {
                      "structId": "gcsHAL_PRIVATE_DATA",
                      "badge": "drv_open 分配"
                    },
                    "f_op": {
                      "structId": "file_operations",
                      "badge": "&driver_fops"
                    }
                  }
                }
              ],
              "shell": {
                "badge": "open 绑定 file#1",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/class/graphics_class/galcore/dev"
                ],
                "proc": [
                  "+ /proc/self/fd/3 -> /dev/galcore",
                  "+ /proc/self/fdinfo/3"
                ]
              }
            }
          },
          {
            "label": "2/2 viv_get_dev_index",
            "activeNodeIdx": 1,
            "funcKey": "drv_c:viv_get_dev_index",
            "hl": [
              87
            ],
            "note": "AST 实证调用关系: drv_open() @ L578 直接调用 viv_get_dev_index(inode) 确定 gckGALDEVICE 实例并关联 gckDB。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "galcore",
                "priv": "dev[0]",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ],
                "litFile": true
              },
              "chrdevs": {
                "id": "chrdevs",
                "accent": "amber",
                "hdrLabel": "chrdevs[255]",
                "typeName": "struct char_device_struct *",
                "structId": "char_device_struct",
                "rows": [
                  {
                    "idxLbl": "[199]",
                    "state": "mod",
                    "label": "[199] iminor=0 → dev[0]"
                  }
                ]
              },
              "cdev": {
                "mode": "shared199",
                "major": 199,
                "lit": "pillar0"
              },
              "dispatch": {
                "slots": 4,
                "litIdx": 0
              },
              "structs": [
                {
                  "structId": "gcsHAL_PRIVATE_DATA",
                  "highlightFields": [
                    "device",
                    "pidOpen",
                    "devIndex"
                  ],
                  "overrides": {
                    "devIndex": "0",
                    "device": "galDevice->devices[0]"
                  }
                }
              ],
              "shell": {
                "badge": "绑定进程PID",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/clients"
                ],
                "proc": [
                  "~ /proc/self/fd/3 -> /dev/galcore"
                ]
              }
            }
          }
        ]
      },
      "ch_drv_ioctl": {
        "id": "ch_drv_ioctl",
        "origin": {
          "kind": "userspace_to_kernel",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(syscall → VFS)",
          "headLabel": "H:nbrun/ta",
          "triggerSteps": [
            {
              "lbl": "U1: 用户进程 (unlocked_ioctl)",
              "loc": "unify-9200O/asymmetric_quantized-u8/nbrun/main.c"
            },
            {
              "lbl": "U2: libGAL.so OS封装",
              "loc": "unify-9200O/hal/os/linux/user/gc_hal_user_os.c:1114,2910"
            }
          ],
          "soLibs": [
            {
              "shortName": "libovxlib / libvx",
              "badge": "libovxlib.so / libvx.so (OVX/EVIS)",
              "kind": "so",
              "loc": "ta_op/ · OVXLIB"
            },
            {
              "shortName": "libGAL.so\nsys/ioctl 入口",
              "badge": "libGAL.so (gc_hal_user_os.c)",
              "kind": "bridge",
              "loc": "hal/os/linux/user/gc_hal_user_os.c:2910"
            }
          ],
          "summary": "用户进程通过 VFS unlocked_ioctl 系统调用经 driver_fops.unlocked_ioctl 进入内核 drv_ioctl()",
          "targetLabel": "sys_unlocked_ioctl → driver_fops.unlocked_ioctl (drv_ioctl)"
        },
        "title": "driver_fops.unlocked_ioctl 入口: drv_ioctl(30000) → viv_get_dev_index(L716) / gckDEVICE_Dispatch(L814)",
        "mounts": [
          "vfs",
          "cdev_map",
          "dispatch",
          "struct",
          "shell"
        ],
        "mountNames": [
          "UserspaceCallTree3D",
          "CrossLibLinkedList3D",
          "ChronoCallTree3D",
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D",
          "gckDEVICE_DispatchRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: drv_ioctl(30000)",
            "funcKey": "drv_c:drv_ioctl",
            "line": "gc_hal_kernel_driver.c:695",
            "sub": "仅支持 30000/30001\n无 .mmap 入口",
            "params": [
              {
                "name": "filp",
                "type": "struct file *",
                "val": "struct file *",
                "structId": "file"
              },
              {
                "name": "ioctlCode",
                "type": "unsigned int",
                "val": "unsigned int"
              },
              {
                "name": "arg",
                "type": "unsigned long",
                "val": "unsigned long"
              }
            ]
          },
          {
            "fn": "B: viv_get_dev_index()",
            "funcKey": "drv_c:viv_get_dev_index",
            "line": "gc_hal_kernel_driver.c:87",
            "sub": "L716: 查设备索引",
            "params": [
              {
                "name": "minor",
                "type": "uint32_t",
                "val": "uint32_t"
              }
            ]
          },
          {
            "fn": "C: gckDEVICE_Dispatch()",
            "funcKey": "kernel_c:gckDEVICE_Dispatch",
            "line": "gc_hal_kernel.c:5695",
            "sub": "L814: 按 coreIndex 与\ncommand 进核内分支",
            "isExternal": true,
            "params": [
              {
                "name": "Device",
                "type": "gckDEVICE",
                "val": "gckDEVICE"
              },
              {
                "name": "Interface",
                "type": "gcsHAL_INTERFACE_PTR",
                "val": "gcsHAL_INTERFACE_PTR",
                "structId": "gcsHAL_INTERFACE"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/3 drv_ioctl(30000)",
            "activeNodeIdx": 0,
            "funcKey": "drv_c:drv_ioctl",
            "hl": [
              695,
              744
            ],
            "note": "sys_ioctl(fd, 30000, &iface) 直接命中 driver_fops.unlocked_ioctl；drv_ioctl 依次扇出调用 viv_get_dev_index 与 gckDEVICE_Dispatch。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "galcore",
                "priv": "30000",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ],
                "litFile": true
              },
              "cdev": {
                "mode": "shared199",
                "major": 199,
                "lit": "pillar0"
              },
              "dispatch": {
                "slots": 4,
                "litIdx": 1
              },
              "structs": [
                {
                  "structId": "gcsHAL_INTERFACE",
                  "highlightFields": [
                    "command",
                    "hardwareType",
                    "coreIndex"
                  ],
                  "overrides": {
                    "command": "gcvHAL_LOCK_VIDEO_MEMORY"
                  }
                }
              ],
              "shell": {
                "badge": "ioctl(30000)",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "~ /sys/kernel/debug/gc/vidmem"
                ],
                "proc": [
                  "~ /proc/self/fd/3 -> /dev/galcore"
                ]
              }
            }
          },
          {
            "label": "2/3 viv_get_dev_index",
            "activeNodeIdx": 1,
            "funcKey": "drv_c:viv_get_dev_index",
            "hl": [
              87
            ],
            "note": "L716: 从 filp->f_inode 查出 device 索引，取出 galDevice。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "galcore",
                "priv": "dev[0]",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ]
              },
              "cdev": {
                "mode": "shared199",
                "major": 199
              },
              "dispatch": {
                "slots": 4,
                "litIdx": 0
              },
              "structs": [
                {
                  "structId": "gcsHAL_PRIVATE_DATA",
                  "highlightFields": [
                    "device",
                    "devIndex"
                  ]
                }
              ],
              "shell": {
                "badge": "定位 device[0]",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/kernel/debug/gc/clients"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/galcore"
                ]
              }
            }
          },
          {
            "label": "3/3 gckDEVICE_Dispatch",
            "activeNodeIdx": 2,
            "funcKey": "kernel_c:gckDEVICE_Dispatch",
            "hl": [
              5695
            ],
            "note": "drv_ioctl @ L814 调用 gckDEVICE_Dispatch()：按 iface.hardwareType/coreIndex 路由至 npu1/npu2 的 gckKERNEL_Dispatch。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "galcore",
                "priv": "core=0/1",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ],
                "litFile": true
              },
              "cdev": {
                "mode": "shared199",
                "major": 199,
                "lit": "pillar0"
              },
              "dispatch": {
                "slots": 4,
                "litIdx": 3
              },
              "structs": [
                {
                  "structId": "gcsDEVICE",
                  "highlightFields": [
                    "coreNum",
                    "kernels[gcvCORE_COUNT]",
                    "mmus[gcvHARDWARE_NUM_TYPES]"
                  ]
                }
              ],
              "shell": {
                "badge": "跨核 Dispatch 完成",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/idle"
                ],
                "proc": [
                  "~ /proc/self/fd/3 -> /dev/galcore",
                  "+ /proc/self/maps"
                ]
              }
            }
          }
        ]
      },
      "ch_drv_release": {
        "id": "ch_drv_release",
        "origin": {
          "kind": "userspace_to_kernel",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(syscall → VFS)",
          "headLabel": "H:nbrun/ta",
          "triggerSteps": [
            {
              "lbl": "U1: 用户进程 (release)",
              "loc": "unify-9200O/asymmetric_quantized-u8/nbrun/main.c"
            },
            {
              "lbl": "U2: libGAL.so OS封装",
              "loc": "unify-9200O/hal/os/linux/user/gc_hal_user_os.c:1114,2910"
            }
          ],
          "soLibs": [
            {
              "shortName": "libovxlib / libvx",
              "badge": "libovxlib.so / libvx.so (OVX/EVIS)",
              "kind": "so",
              "loc": "ta_op/ · OVXLIB"
            },
            {
              "shortName": "libGAL.so\nsys/ioctl 入口",
              "badge": "libGAL.so (gc_hal_user_os.c)",
              "kind": "bridge",
              "loc": "hal/os/linux/user/gc_hal_user_os.c:2910"
            }
          ],
          "summary": "用户进程通过 VFS release 系统调用经 driver_fops.release 进入内核 drv_release()",
          "targetLabel": "sys_release → driver_fops.release (drv_release)"
        },
        "title": "driver_fops.release 入口: close(fd)/退出 → __fput → drv_release(L626) → viv_get_dev_index(L640)",
        "mounts": [
          "vfs",
          "cdev_map",
          "struct",
          "shell"
        ],
        "mountNames": [
          "UserspaceCallTree3D",
          "CrossLibLinkedList3D",
          "ChronoCallTree3D",
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: drv_release()",
            "funcKey": "drv_c:drv_release",
            "line": "gc_hal_kernel_driver.c:626",
            "sub": "释放 commitMutex / 回收残留显存\n+ kfree(private_data)",
            "params": [
              {
                "name": "inode",
                "type": "struct inode *",
                "val": "struct inode *",
                "structId": "inode"
              },
              {
                "name": "filp",
                "type": "struct file *",
                "val": "struct file *",
                "structId": "file"
              }
            ]
          },
          {
            "fn": "B: viv_get_dev_index()",
            "funcKey": "drv_c:viv_get_dev_index",
            "line": "gc_hal_kernel_driver.c:87",
            "sub": "L640: 取 device 索引",
            "params": [
              {
                "name": "minor",
                "type": "uint32_t",
                "val": "uint32_t"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/2 drv_release()",
            "activeNodeIdx": 0,
            "funcKey": "drv_c:drv_release",
            "hl": [
              626,
              684
            ],
            "note": "仅当最后一个 file#1 引用归零时由内核 __fput() 触发 driver_fops.release；/dev/galcore 静态节点仍在 devtmpfs。",
            "modelState": {
              "vfs": {
                "stage": "deleted",
                "focusRow": "galcore",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": false,
                    "present": true
                  }
                ]
              },
              "cdev": {
                "mode": "shared199",
                "major": 199
              },
              "structs": [
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_count",
                    "private_data"
                  ],
                  "overrides": {
                    "f_count": "0 → __fput()",
                    "private_data": "kfree(data)"
                  }
                }
              ],
              "shell": {
                "badge": "release 清理 PID",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/class/graphics_class/galcore/dev"
                ],
                "proc": [
                  "- /proc/self/fd/3 -> /dev/galcore"
                ]
              }
            }
          },
          {
            "label": "2/2 DetachProcess",
            "activeNodeIdx": 1,
            "funcKey": "drv_c:viv_get_dev_index",
            "hl": [
              87
            ],
            "note": "L640 调用 viv_get_dev_index 后，遍历双核执行 gckKERNEL_AttachProcessEx(..., FALSE) 回收进程全部未释放显存。",
            "modelState": {
              "vfs": {
                "stage": "node_ready",
                "focusRow": "galcore",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": false,
                    "present": true
                  }
                ]
              },
              "cdev": {
                "mode": "shared199",
                "major": 199
              },
              "structs": [
                {
                  "structId": "gckDB",
                  "highlightFields": [
                    "dbMutex",
                    "lastDatabase",
                    "videoMemList"
                  ]
                }
              ],
              "shell": {
                "badge": "显存回收完成",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "- /sys/kernel/debug/gc/clients"
                ],
                "proc": [
                  "/proc/devices"
                ]
              }
            }
          }
        ]
      },
      "ch_drv_teardown": {
        "id": "ch_drv_teardown",
        "origin": {
          "kind": "kernel_initcall",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核启动/卸载触发\n(module_exit · 无App)",
          "triggerSteps": [
            {
              "lbl": "K0: insmod / rmmod",
              "loc": "kernel/module.c:do_init_module"
            },
            {
              "lbl": "K1: module_exit(viv_dev_exit)",
              "loc": "hal/os/linux/kernel/gc_hal_kernel_driver.c:1522"
            }
          ],
          "summary": "内核 init/exit 段由 do_one_initcall/delete_module 自举执行 viv_dev_exit()，无上层 App 调用",
          "targetLabel": "module_exit(viv_dev_exit)"
        },
        "title": "驱动卸载链 (无App): viv_dev_exit →[platform_driver.remove]→ viv_dev_remove → drv_exit → node_destroy",
        "mounts": [
          "vfs",
          "chrdevs",
          "cdev_map",
          "devtmpfs_tree",
          "shell"
        ],
        "mountNames": [
          "KernelTriggerTree3D",
          "ChronoCallTree3D",
          "VfsTripleMatrix3D",
          "ArrayCuboidRack3D",
          "CdevMapProbesRack3D",
          "DevtmpfsWoodTree3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: viv_dev_exit()",
            "funcKey": "drv_c:viv_dev_exit",
            "line": "gc_hal_kernel_driver.c:1522",
            "sub": "module_exit 卸载入口\nplatform_driver_unregister"
          },
          {
            "fn": "B: viv_dev_remove()",
            "funcKey": "drv_c:viv_dev_remove",
            "line": "gc_hal_kernel_driver.c:1331",
            "sub": "viv_dev_driver.remove\nputPower + dmaExit",
            "params": [
              {
                "name": "pdev",
                "type": "struct platform_device *",
                "val": "struct platform_device *"
              }
            ]
          },
          {
            "fn": "C: drv_exit()",
            "funcKey": "drv_c:drv_exit",
            "line": "gc_hal_kernel_driver.c:1147",
            "sub": "先 destroy 节点再\nunregister_chrdev(199)"
          },
          {
            "fn": "D: char_node_destroy",
            "funcKey": "drv_c:viv_char_device_node_destroy",
            "line": "gc_hal_kernel_driver.c:1023",
            "sub": "device_destroy(199, 0)\n删除 /dev/galcore",
            "params": [
              {
                "name": "dev_index",
                "type": "uint32_t",
                "val": "uint32_t"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/4 exit",
            "activeNodeIdx": 0,
            "funcKey": "drv_c:viv_dev_exit",
            "hl": [
              1522
            ],
            "note": "rmmod 触发 viv_dev_exit → platform_driver_unregister(&viv_dev_driver)，无用户态 App 直接调用。",
            "mounts": [
              "vfs",
              "cdev_map",
              "shell"
            ],
            "modelState": {
              "vfs": {
                "stage": "node_ready",
                "focusRow": "galcore",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ]
              },
              "cdev": {
                "mode": "shared199",
                "major": 199
              },
              "shell": {
                "badge": "rmmod 卸载开始",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "~ /sys/bus/platform/drivers/galcore"
                ],
                "proc": [
                  "/proc/devices"
                ]
              }
            }
          },
          {
            "label": "2/4 remove",
            "activeNodeIdx": 1,
            "funcKey": "drv_c:viv_dev_remove",
            "hl": [
              1331
            ],
            "note": "总线回调 .remove = viv_dev_remove，L1344 调 drv_exit()。",
            "mounts": [
              "vfs",
              "cdev_map",
              "devtmpfs_tree",
              "shell"
            ],
            "modelState": {
              "vfs": {
                "stage": "node_ready",
                "focusRow": "galcore",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ]
              },
              "cdev": {
                "mode": "shared199",
                "major": 199
              },
              "wood": {
                "stage": "dev_ready",
                "dirLabel": "device_create\n(\"/dev/galcore\") ★",
                "budLbl": "/dev/galcore [199:0]"
              },
              "shell": {
                "badge": ".remove 回调",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "- /sys/devices/platform/vip_npu/driver"
                ],
                "proc": [
                  "/proc/devices"
                ]
              }
            }
          },
          {
            "label": "3/4 drv_exit",
            "activeNodeIdx": 2,
            "funcKey": "drv_c:drv_exit",
            "hl": [
              1147
            ],
            "note": "逆序清理：先 destroy /dev 节点与 misc，再 unregister_chrdev(199)、Stop 与 Destroy gckGALDEVICE。",
            "mounts": [
              "vfs",
              "chrdevs",
              "cdev_map",
              "devtmpfs_tree",
              "shell"
            ],
            "modelState": {
              "vfs": {
                "stage": "deleted",
                "focusRow": "galcore",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": false,
                    "present": false,
                    "delGhost": true
                  }
                ]
              },
              "chrdevs": {
                "id": "chrdevs",
                "accent": "amber",
                "hdrLabel": "chrdevs[255]",
                "typeName": "struct char_device_struct *",
                "structId": "char_device_struct",
                "rows": [
                  {
                    "idxLbl": "[199]",
                    "state": "del",
                    "label": "[199] -已释放 (unregister)"
                  },
                  {
                    "idxLbl": "[10]",
                    "state": "used",
                    "label": "[10] \"misc\""
                  }
                ]
              },
              "cdev": {
                "mode": "deleted",
                "major": 199
              },
              "wood": {
                "stage": "deleted"
              },
              "shell": {
                "badge": "drv_exit 逆序回收",
                "badgeCls": "diff-del",
                "dev": [
                  "- /dev/galcore (199:0)"
                ],
                "sys": [
                  "- /sys/class/graphics_class/galcore"
                ],
                "proc": [
                  "- /proc/devices"
                ]
              }
            }
          },
          {
            "label": "4/4 node_destroy",
            "activeNodeIdx": 3,
            "funcKey": "drv_c:viv_char_device_node_destroy",
            "hl": [
              1023
            ],
            "note": "L1025: device_destroy(galDevice->class, MKDEV(major, 0)) 从 devtmpfs 移除设备节点。",
            "mounts": [
              "vfs",
              "cdev_map",
              "devtmpfs_tree",
              "shell"
            ],
            "modelState": {
              "vfs": {
                "stage": "deleted",
                "focusRow": "galcore",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": false,
                    "present": false,
                    "delGhost": true
                  }
                ]
              },
              "cdev": {
                "mode": "deleted",
                "major": 199
              },
              "wood": {
                "stage": "deleted"
              },
              "shell": {
                "badge": "卸载完成",
                "badgeCls": "diff-del",
                "dev": [
                  "- /dev/galcore (199:0)",
                  "/dev/hx280 (240:0)"
                ],
                "sys": [
                  "- /sys/bus/platform/drivers/galcore"
                ],
                "proc": [
                  "- /proc/devices"
                ]
              }
            }
          }
        ]
      },
      "ch_drv_pm": {
        "id": "ch_drv_pm",
        "origin": {
          "kind": "kernel_bus_probe",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "总线卸载/PM回调\n(viv_dev_driver · 无App)",
          "triggerSteps": [
            {
              "lbl": "K0: device_del / dpm_suspend",
              "loc": "drivers/base/dd.c"
            },
            {
              "lbl": "K1: vtable:viv_dev_driver.suspend",
              "loc": "hal/os/linux/kernel/gc_hal_kernel_driver.c:1368"
            }
          ],
          "summary": "内核驱动模型生命周期/电源管理回调 viv_dev_suspend()（无用户态 App 调用）",
          "targetLabel": "vtable:viv_dev_driver.suspend"
        },
        "title": "Linux PM 并列回调 (无App · 互不调用): viv_dev_suspend & viv_dev_resume",
        "mounts": [
          "pm_state",
          "struct",
          "shell"
        ],
        "mountNames": [
          "KernelTriggerTree3D",
          "ChronoCallTree3D",
          "PmPowerStateRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: viv_dev_suspend()",
            "funcKey": "drv_c:viv_dev_suspend",
            "line": "gc_hal_kernel_driver.c:1368",
            "sub": "gckHARDWARE_SetPowerState\n(gcvPOWER_OFF)",
            "params": [
              {
                "name": "dev",
                "type": "struct platform_device *",
                "val": "struct platform_device *"
              },
              {
                "name": "state",
                "type": "int",
                "val": "int"
              }
            ]
          },
          {
            "fn": "B: viv_dev_resume()",
            "funcKey": "drv_c:viv_dev_resume",
            "line": "gc_hal_kernel_driver.c:1403",
            "sub": "gckHARDWARE_SetPowerState\n(gcvPOWER_ON)",
            "params": [
              {
                "name": "dev",
                "type": "struct platform_device *",
                "val": "struct platform_device *"
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/2 suspend()",
            "activeNodeIdx": 0,
            "funcKey": "drv_c:viv_dev_suspend",
            "hl": [
              1368
            ],
            "note": "dev_pm_ops 休眠独立回调：与 resume 为兄弟钩子，互不调用。",
            "modelState": {
              "pm": {
                "activeIdx": 3
              },
              "structs": [
                {
                  "structId": "gckKERNEL",
                  "highlightFields": [
                    "core",
                    "hardware",
                    "sema"
                  ]
                }
              ],
              "shell": {
                "badge": "PM 休眠",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "~ /sys/devices/platform/vip_npu/power/runtime_status"
                ],
                "proc": [
                  "/proc/interrupts"
                ]
              }
            }
          },
          {
            "label": "2/2 resume()",
            "activeNodeIdx": 1,
            "funcKey": "drv_c:viv_dev_resume",
            "hl": [
              1403
            ],
            "note": "dev_pm_ops 唤醒独立回调：恢复各核电源与时钟状态。",
            "modelState": {
              "pm": {
                "activeIdx": 0
              },
              "structs": [
                {
                  "structId": "gckKERNEL",
                  "highlightFields": [
                    "core",
                    "hardware",
                    "sema"
                  ]
                }
              ],
              "shell": {
                "badge": "PM 唤醒",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "+ /sys/devices/platform/vip_npu/power/runtime_status"
                ],
                "proc": [
                  "/proc/interrupts"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "plat_c",
    "path": "hal/os/linux/kernel/platform/default/gc_hal_kernel_platform_default.c",
    "shortName": "gc_hal_kernel_platform_default.c",
    "obj": "galcore.ko",
    "prov": "modified",
    "isKernel": true,
    "summary": "【🛠 Intchains 定制平台适配 · 全10函数 AST 实证】_AdjustParam 同时调用 gpu_parse_dt(硬编码0x180000000/128MB) 与 gpu_add_power_domains(含 num_clks 未回写及越界缺陷)；_set_clock/_set_power 为独立 default_ops 钩子。",
    "outline": [
      {
        "fn": "_AdjustParam",
        "line": 729,
        "chainId": "ch_dt_clk",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "gpu_parse_dt",
        "line": 323,
        "chainId": "ch_dt_clk",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "gpu_add_power_domains",
        "line": 274,
        "chainId": "ch_dt_clk",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "get_global_core_index",
        "line": 208,
        "chainId": "ch_dt_clk",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "gckPLATFORM_Init",
        "line": 1094,
        "chainId": "ch_plat_init",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "gckPLATFORM_Terminate",
        "line": 1177,
        "chainId": "ch_plat_init",
        "beatIdx": 1,
        "kind": "root"
      },
      {
        "fn": "gpu_remove_power_domains",
        "line": 254,
        "chainId": "ch_plat_init",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "_set_clock",
        "line": 219,
        "chainId": "ch_plat_vtable",
        "beatIdx": 0,
        "kind": "callback"
      },
      {
        "fn": "_set_power",
        "line": 247,
        "chainId": "ch_plat_vtable",
        "beatIdx": 1,
        "kind": "callback"
      },
      {
        "fn": "_GetGPUPhysical",
        "line": 935,
        "chainId": "ch_plat_vtable",
        "beatIdx": 2,
        "kind": "callback"
      }
    ],
    "chains": {
      "ch_dt_clk": {
        "id": "ch_dt_clk",
        "origin": {
          "kind": "kernel_bus_probe",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "Platform总线匹配\n(DTS→probe · 无App)",
          "triggerSteps": [
            {
              "lbl": "K0: really_probe(\"tps,npu\")",
              "loc": "drivers/base/dd.c"
            },
            {
              "lbl": "K1: 回调 _AdjustParam()",
              "loc": "hal/os/linux/kernel/platform/default/gc_hal_kernel_platform_default.c:729"
            }
          ],
          "summary": "设备树 compatible=\"tps,npu\" 绑定触发 platform_driver.probe 链路执行 _AdjustParam()（0 用户态调用）",
          "targetLabel": "bus probe → _AdjustParam()"
        },
        "title": "Intchains 平台 probe 参数链 (无App): _AdjustParam 扇出→ { gpu_parse_dt, gpu_add_power_domains → get_global_core_index }",
        "mounts": [
          "plat_dt",
          "pm_state",
          "shell"
        ],
        "mountNames": [
          "KernelTriggerTree3D",
          "ChronoCallTree3D",
          "PlatformDtConfigRack3D",
          "PmPowerStateRack3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: _AdjustParam()",
            "funcKey": "plat_c:_AdjustParam",
            "line": "gc_hal_kernel_platform_default.c:729",
            "sub": "L733 调 gpu_parse_dt\nL734 调 gpu_add_power_domains",
            "params": [
              {
                "name": "Platform",
                "type": "gcsPLATFORM *",
                "val": "gcsPLATFORM *",
                "structId": "gcsPLATFORM"
              },
              {
                "name": "Args",
                "type": "gcsMODULE_PARAMETERS *",
                "val": "gcsMODULE_PARAMETERS *"
              }
            ]
          },
          {
            "fn": "B: gpu_parse_dt()",
            "funcKey": "plat_c:gpu_parse_dt",
            "line": "gc_hal_kernel_platform_default.c:323",
            "sub": "L364 硬编码 0x180000000\nL356 be32读reg风险",
            "params": [
              {
                "name": "pdev",
                "type": "struct platform_device *",
                "val": "struct platform_device *"
              },
              {
                "name": "params",
                "type": "gcsMODULE_PARAMETERS *",
                "val": "gcsMODULE_PARAMETERS *"
              }
            ]
          },
          {
            "fn": "C: gpu_add_power_domains()",
            "funcKey": "plat_c:gpu_add_power_domains",
            "line": "gc_hal_kernel_platform_default.c:274",
            "sub": "L283 局部 num_clks 未回写\nL302 index[-1] 越界隐患",
            "params": [
              {
                "name": "pdev",
                "type": "struct platform_device *",
                "val": "struct platform_device *"
              }
            ]
          },
          {
            "fn": "D: get_global_core_index()",
            "funcKey": "plat_c:get_global_core_index",
            "line": "gc_hal_kernel_platform_default.c:208",
            "sub": "L301: 时钟名映射核心号\n未匹配返回 -1!",
            "params": [
              {
                "name": "name",
                "type": "const char *",
                "val": "const char *"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/4 _AdjustParam",
            "activeNodeIdx": 0,
            "funcKey": "plat_c:_AdjustParam",
            "hl": [
              729,
              733,
              734
            ],
            "note": "viv_dev_probe 通过 default_ops.adjustParam 进入 _AdjustParam；分别调用 gpu_parse_dt (L733) 与 gpu_add_power_domains (L734)。",
            "mounts": [
              "plat_dt",
              "pm_state",
              "struct",
              "shell"
            ],
            "modelState": {
              "plat_dt": {
                "activeCount": 1,
                "litField": 0
              },
              "pm": {
                "activeIdx": 1
              },
              "structs": [
                {
                  "structId": "gcsPLATFORM",
                  "highlightFields": [
                    "ops",
                    "params",
                    "coreCount"
                  ],
                  "runtimeDeps": {
                    "ops": {
                      "structId": "gcsPLATFORM_OPERATIONS",
                      "badge": "adjustParam"
                    }
                  }
                }
              ],
              "shell": {
                "badge": "probe: _AdjustParam",
                "badgeCls": "",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "/sys/bus/platform/devices/vip_npu"
                ],
                "proc": [
                  "/proc/device-tree/vip_npu/compatible"
                ]
              }
            }
          },
          {
            "label": "2/4 DT硬编码",
            "activeNodeIdx": 1,
            "funcKey": "plat_c:gpu_parse_dt",
            "hl": [
              356,
              364
            ],
            "note": "AST L733 调用点：L364-365 硬编码 contiguousBase=0x180000000 (128MB) 而未读 DTS memory-region；且 L356 用 be32_to_cpu 读 64-bit reg。",
            "mounts": [
              "plat_dt",
              "struct",
              "shell"
            ],
            "modelState": {
              "plat_dt": {
                "activeCount": 3,
                "litField": 1
              },
              "structs": [
                {
                  "structId": "gckGALDEVICE",
                  "highlightFields": [
                    "contiguousBases[gcdSYSTEM_RESERVE_COUNT]",
                    "contiguousSizes[gcdSYSTEM_RESERVE_COUNT]"
                  ],
                  "overrides": {
                    "contiguousBases[gcdSYSTEM_RESERVE_COUNT]": "0x180000000 (40PA)"
                  }
                }
              ],
              "shell": {
                "badge": "DT 128MB硬编码",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "~ /sys/devices/platform/vip_npu/of_node"
                ],
                "proc": [
                  "+ /proc/iomem/180000000_contiguous"
                ]
              }
            }
          },
          {
            "label": "3/4 时钟数组Bug!",
            "activeNodeIdx": 2,
            "funcKey": "plat_c:gpu_add_power_domains",
            "hl": [
              278,
              302
            ],
            "note": "实查两处 Bug: 局部 num_clks 未回写 gpd.num_clks(卸载泄露); L302 get_global_core_index() 返回 -1 时越界写 local_core_index[-1]！",
            "mounts": [
              "plat_dt",
              "array_table",
              "pm_state",
              "shell"
            ],
            "modelState": {
              "plat_dt": {
                "activeCount": 4,
                "litField": 3
              },
              "pm": {
                "activeIdx": 0
              },
              "arrayTable": {
                "id": "gpd_idx",
                "accent": "amber",
                "hdrLabel": "gpd.local_core_index[]",
                "typeName": "int[gcvCORE_COUNT]",
                "desc": "gpu_add_power_domains@L302: 未检查 index < 0，返回 -1 时直接越界写入 local_core_index[-1]！",
                "loc": "gc_hal_kernel_platform_default.c:302",
                "rows": [
                  {
                    "idxLbl": "[-1]",
                    "state": "del",
                    "label": "[-1] !越界写(index<0未判)"
                  },
                  {
                    "idxLbl": "[0]",
                    "state": "mod",
                    "label": "[0] clk_core0 (npu1)"
                  },
                  {
                    "idxLbl": "[1]",
                    "state": "mod",
                    "label": "[1] clk_core1 (npu2)"
                  }
                ]
              },
              "shell": {
                "badge": "⚠ 越界/泄露陷阱",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "~ /sys/kernel/debug/clk/npu1/clk_enable_count"
                ],
                "proc": [
                  "~ /proc/device-tree/vip_npu/clocks"
                ]
              }
            }
          },
          {
            "label": "4/4 get_core_index",
            "activeNodeIdx": 3,
            "funcKey": "plat_c:get_global_core_index",
            "hl": [
              208
            ],
            "note": "AST L301 调用点：解析 \"clk_core0\" / \"clk_core1\" 映射 core index；若 DT 名字不匹配直接 return -1。",
            "mounts": [
              "plat_dt",
              "pm_state",
              "shell"
            ],
            "modelState": {
              "plat_dt": {
                "activeCount": 4,
                "litField": 4
              },
              "pm": {
                "activeIdx": 0
              },
              "shell": {
                "badge": "核号映射返回",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "~ /sys/kernel/debug/clk/npu1/clk_rate",
                  "~ /sys/kernel/debug/clk/npu2/clk_rate"
                ],
                "proc": [
                  "/proc/device-tree/vip_npu/clock-names"
                ]
              }
            }
          }
        ]
      },
      "ch_plat_init": {
        "id": "ch_plat_init",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核内部调用源\n(AST 实证 · 无App)",
          "triggerSteps": [
            {
              "lbl": "K0: viv_dev_init()",
              "loc": "hal/os/linux/kernel/gc_hal_kernel_driver.c:1502",
              "desc": "AST 实测直接调用方 viv_dev_init() @ L1502"
            }
          ],
          "summary": "仅由内核内部函数 viv_dev_init 调用，无上层 App 直接入口",
          "targetLabel": "Kernel AST callers → gckPLATFORM_Init()"
        },
        "title": "平台实例生命周期 (viv_dev_init / viv_dev_exit 调用): Init 与 Terminate → gpu_remove_power_domains",
        "mounts": [
          "plat_dt",
          "pm_state",
          "struct",
          "shell"
        ],
        "mountNames": [
          "KernelTriggerTree3D",
          "ChronoCallTree3D",
          "PlatformDtConfigRack3D",
          "PmPowerStateRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: gckPLATFORM_Init()",
            "funcKey": "plat_c:gckPLATFORM_Init",
            "line": "gc_hal_kernel_platform_default.c:1094",
            "sub": "viv_dev_init@L1502 调用",
            "params": [
              {
                "name": "pdrv",
                "type": "struct platform_driver *",
                "val": "struct platform_driver *"
              },
              {
                "name": "platform",
                "type": "struct _gcsPLATFORM **",
                "val": "struct _gcsPLATFORM **",
                "structId": "gcsPLATFORM"
              }
            ]
          },
          {
            "fn": "B: gckPLATFORM_Terminate()",
            "funcKey": "plat_c:gckPLATFORM_Terminate",
            "line": "gc_hal_kernel_platform_default.c:1177",
            "sub": "viv_dev_exit@L1526 调用",
            "params": [
              {
                "name": "platform",
                "type": "struct _gcsPLATFORM *",
                "val": "struct _gcsPLATFORM *",
                "structId": "gcsPLATFORM"
              }
            ]
          },
          {
            "fn": "C: gpu_remove_power_domains()",
            "funcKey": "plat_c:gpu_remove_power_domains",
            "line": "gc_hal_kernel_platform_default.c:254",
            "sub": "L1201: 释放电源域 clk_put",
            "params": [
              {
                "name": "pdev",
                "type": "struct platform_device *",
                "val": "struct platform_device *"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 1,
            "to": 2,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/3 Init()",
            "activeNodeIdx": 0,
            "funcKey": "plat_c:gckPLATFORM_Init",
            "hl": [
              1094
            ],
            "note": "绑定 platform->ops = &default_ops 供后续 viv_dev_probe 调用。",
            "modelState": {
              "plat_dt": {
                "activeCount": 1,
                "litField": 0
              },
              "pm": {
                "activeIdx": 1
              },
              "structs": [
                {
                  "structId": "gcsPLATFORM",
                  "highlightFields": [
                    "ops",
                    "driver"
                  ]
                }
              ],
              "shell": {
                "badge": "gckPLATFORM_Init",
                "badgeCls": "",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "+ /sys/bus/platform/drivers/galcore"
                ],
                "proc": [
                  "/proc/devices"
                ]
              }
            }
          },
          {
            "label": "2/3 Terminate()",
            "activeNodeIdx": 1,
            "funcKey": "plat_c:gckPLATFORM_Terminate",
            "hl": [
              1201
            ],
            "note": "模块卸载 viv_dev_exit@L1526 调用；于 L1201 进入 gpu_remove_power_domains。",
            "modelState": {
              "plat_dt": {
                "activeCount": 4,
                "litField": 3
              },
              "pm": {
                "activeIdx": 3
              },
              "structs": [
                {
                  "structId": "gcsPLATFORM",
                  "highlightFields": [
                    "ops",
                    "dev"
                  ]
                }
              ],
              "shell": {
                "badge": "Terminate 卸载",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "- /sys/bus/platform/devices/vip_npu/driver"
                ],
                "proc": [
                  "/proc/devices"
                ]
              }
            }
          },
          {
            "label": "3/3 remove_pd",
            "activeNodeIdx": 2,
            "funcKey": "plat_c:gpu_remove_power_domains",
            "hl": [
              254
            ],
            "note": "遍历 gpd.num_clks 执行 clk_put(gpd.clks[i])（受前面 num_clks=0 bug 影响）。",
            "modelState": {
              "plat_dt": {
                "activeCount": 4,
                "litField": 4
              },
              "pm": {
                "activeIdx": 3
              },
              "structs": [
                {
                  "structId": "gcsPLATFORM_OPERATIONS",
                  "highlightFields": [
                    "putPower",
                    "setClock"
                  ]
                }
              ],
              "shell": {
                "badge": "释放电源域",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "- /sys/kernel/debug/clk/npu1/clk_enable_count"
                ],
                "proc": [
                  "/proc/interrupts"
                ]
              }
            }
          }
        ]
      },
      "ch_plat_vtable": {
        "id": "ch_plat_vtable",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核平台虚表回调\n(default_ops · 无App)",
          "triggerSteps": [
            {
              "lbl": "K0: gckOS 平台钩子",
              "loc": "hal/os/linux/kernel/gc_hal_kernel_os.c"
            },
            {
              "lbl": "K1: vtable:default_ops.setClock",
              "loc": "hal/os/linux/kernel/platform/default/gc_hal_kernel_platform_default.c:219"
            }
          ],
          "summary": "内核 HAL 通过 gcsPLATFORM_OPERATIONS 虚表回调 _set_clock()（无 App 直接调用）",
          "targetLabel": "vtable:default_ops.setClock"
        },
        "title": "default_ops 独立电源/地址钩子 (无App · 互不调用): _set_clock / _set_power / _GetGPUPhysical",
        "mounts": [
          "plat_dt",
          "pm_state",
          "struct",
          "shell"
        ],
        "mountNames": [
          "KernelTriggerTree3D",
          "ChronoCallTree3D",
          "PlatformDtConfigRack3D",
          "PmPowerStateRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: _set_clock()",
            "funcKey": "plat_c:_set_clock",
            "line": "gc_hal_kernel_platform_default.c:219",
            "sub": "clk_prepare_enable 开关 NPU 时钟",
            "params": [
              {
                "name": "Platform",
                "type": "gcsPLATFORM *",
                "val": "gcsPLATFORM *",
                "structId": "gcsPLATFORM"
              },
              {
                "name": "DevIndex",
                "type": "gctUINT32",
                "val": "gctUINT32"
              },
              {
                "name": "GPU",
                "type": "gceCORE",
                "val": "gceCORE"
              },
              {
                "name": "Enable",
                "type": "gctBOOL",
                "val": "gctBOOL"
              }
            ]
          },
          {
            "fn": "B: _set_power()",
            "funcKey": "plat_c:_set_power",
            "line": "gc_hal_kernel_platform_default.c:247",
            "sub": "Intchains 改为空桩直接 OK",
            "params": [
              {
                "name": "Platform",
                "type": "gcsPLATFORM *",
                "val": "gcsPLATFORM *",
                "structId": "gcsPLATFORM"
              },
              {
                "name": "DevIndex",
                "type": "gctUINT32",
                "val": "gctUINT32"
              },
              {
                "name": "GPU",
                "type": "gceCORE",
                "val": "gceCORE"
              },
              {
                "name": "Enable",
                "type": "gctBOOL",
                "val": "gctBOOL"
              }
            ]
          },
          {
            "fn": "C: _GetGPUPhysical()",
            "funcKey": "plat_c:_GetGPUPhysical",
            "line": "gc_hal_kernel_platform_default.c:935",
            "sub": "40-bit CPU/GPU 物理地址直通",
            "params": [
              {
                "name": "Platform",
                "type": "gcsPLATFORM *",
                "val": "gcsPLATFORM *",
                "structId": "gcsPLATFORM"
              },
              {
                "name": "CPUPhysical",
                "type": "gctPHYS_ADDR_T",
                "val": "gctPHYS_ADDR_T"
              },
              {
                "name": "GPUPhysical",
                "type": "gctPHYS_ADDR_T *",
                "val": "gctPHYS_ADDR_T *"
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/3 _set_clock",
            "activeNodeIdx": 0,
            "funcKey": "plat_c:_set_clock",
            "hl": [
              219
            ],
            "note": "default_ops.setClock 钩子：开关 NPU 时钟（兄弟虚表项，互不调用）。",
            "modelState": {
              "plat_dt": {
                "activeCount": 4,
                "litField": 3
              },
              "pm": {
                "activeIdx": 0
              },
              "structs": [
                {
                  "structId": "gcsPLATFORM_OPERATIONS",
                  "highlightFields": [
                    "setClock"
                  ]
                }
              ],
              "shell": {
                "badge": "_set_clock 800MHz",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/clk/npu1/clk_enable_count"
                ],
                "proc": [
                  "/proc/interrupts"
                ]
              }
            }
          },
          {
            "label": "2/3 _set_power",
            "activeNodeIdx": 1,
            "funcKey": "plat_c:_set_power",
            "hl": [
              247
            ],
            "note": "default_ops.setPower 被定制为空桩（返回 gcvSTATUS_OK）。",
            "modelState": {
              "plat_dt": {
                "activeCount": 4,
                "litField": 4
              },
              "pm": {
                "activeIdx": 0
              },
              "structs": [
                {
                  "structId": "gcsPLATFORM_OPERATIONS",
                  "highlightFields": [
                    "setPower"
                  ]
                }
              ],
              "shell": {
                "badge": "_set_power 空桩",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "~ /sys/devices/platform/vip_npu/power/runtime_status"
                ],
                "proc": [
                  "/proc/iomem"
                ]
              }
            }
          },
          {
            "label": "3/3 _GetGPUPhys",
            "activeNodeIdx": 2,
            "funcKey": "plat_c:_GetGPUPhysical",
            "hl": [
              935
            ],
            "note": "default_ops.getGPUPhysical：芯片总线地址无偏移，直接 *Physical = CPUPhysical。",
            "modelState": {
              "plat_dt": {
                "activeCount": 4,
                "litField": 1
              },
              "pm": {
                "activeIdx": 0
              },
              "structs": [
                {
                  "structId": "gcsPLATFORM_OPERATIONS",
                  "highlightFields": [
                    "getGPUPhysical",
                    "getCPUPhysical"
                  ]
                }
              ],
              "shell": {
                "badge": "物理地址直通",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/bus/platform/devices/vip_npu"
                ],
                "proc": [
                  "+ /proc/iomem/180000000_contiguous"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "mmu_c",
    "path": "hal/kernel/gc_hal_kernel_mmu.c",
    "shortName": "gc_hal_kernel_mmu.c",
    "obj": "galcore.ko",
    "prov": "upstream",
    "isKernel": true,
    "summary": "【40VA→40PA MMU 核心 · 58函数 AST 实证】gckKERNEL_Construct 调 gckMMU_Construct 建共享页表；gckMMU_AllocatePagesEx 划分 32VA/40VA；gckMMU_SetPage → _SetPage 将 PA[39:32] 写入 STLB bit[11:4]。",
    "outline": [
      {
        "fn": "gckMMU_Construct",
        "line": 2953,
        "chainId": "ch_mmu_40",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "_Construct",
        "line": 2270,
        "chainId": "ch_mmu_40",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "gckMMU_FillFlatMapping",
        "line": 3654,
        "chainId": "ch_mmu_40",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "gckMMU_FillFlatMappingWithPage4K",
        "line": 1585,
        "chainId": "ch_mmu_40",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "_SetPage",
        "line": 202,
        "chainId": "ch_mmu_setpage",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "gckMMU_SetPage",
        "line": 3339,
        "chainId": "ch_mmu_setpage",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "gckMMU_AllocatePagesEx",
        "line": 3318,
        "chainId": "ch_mmu_alloc",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "_AllocatePages",
        "line": 2988,
        "chainId": "ch_mmu_alloc",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "_Collect",
        "line": 131,
        "chainId": "ch_mmu_alloc",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "_Link",
        "line": 81,
        "chainId": "ch_mmu_alloc",
        "beatIdx": 3,
        "kind": "hop"
      }
    ],
    "chains": {
      "ch_mmu_40": {
        "id": "ch_mmu_40",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核内部调用源\n(AST 实证 · 无App)",
          "triggerSteps": [
            {
              "lbl": "K0: gckMMU_ConstructProcessMMU()",
              "loc": "hal/kernel/gc_hal_kernel_mmu.c:4551",
              "desc": "AST 实测直接调用方 gckMMU_ConstructProcessMMU() @ L4551"
            },
            {
              "lbl": "K1: gckKERNEL_Construct()",
              "loc": "hal/kernel/gc_hal_kernel.c:755",
              "desc": "AST 实测直接调用方 gckKERNEL_Construct() @ L755"
            }
          ],
          "summary": "仅由内核内部函数 gckMMU_ConstructProcessMMU, gckKERNEL_Construct 调用，无上层 App 直接入口",
          "targetLabel": "Kernel AST callers → gckMMU_Construct()"
        },
        "title": "probe 期 40VA 页表初始化链 (无App): gckMMU_Construct → _Construct → FillFlatMapping → Page4K → _SetPage",
        "mounts": [
          "mmu_pt",
          "array_table",
          "struct",
          "shell"
        ],
        "mountNames": [
          "KernelTriggerTree3D",
          "ChronoCallTree3D",
          "MmuPageTableRack3D",
          "ArrayCuboidRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: gckMMU_Construct()",
            "funcKey": "mmu_c:gckMMU_Construct",
            "line": "gc_hal_kernel_mmu.c:2953",
            "sub": "gckKERNEL_Construct@L755 调用",
            "params": [
              {
                "name": "Kernel",
                "type": "gckKERNEL",
                "val": "gckKERNEL",
                "structId": "gckKERNEL"
              },
              {
                "name": "MmuSize",
                "type": "gctSIZE_T",
                "val": "gctSIZE_T"
              },
              {
                "name": "Mmu",
                "type": "gckMMU *",
                "val": "gckMMU *",
                "structId": "gckMMU"
              }
            ]
          },
          {
            "fn": "B: _Construct()",
            "funcKey": "mmu_c:_Construct",
            "line": "gc_hal_kernel_mmu.c:2270",
            "sub": "建共享 MTLB + 32VA/40VA池",
            "params": [
              {
                "name": "Kernel",
                "type": "gckKERNEL",
                "val": "gckKERNEL",
                "structId": "gckKERNEL"
              },
              {
                "name": "MmuSize",
                "type": "gctSIZE_T",
                "val": "gctSIZE_T"
              },
              {
                "name": "Mmu",
                "type": "gckMMU *",
                "val": "gckMMU *",
                "structId": "gckMMU"
              }
            ]
          },
          {
            "fn": "C: FillFlatMapping()",
            "funcKey": "mmu_c:gckMMU_FillFlatMapping",
            "line": "gc_hal_kernel_mmu.c:3654",
            "sub": "L2571: 平坦映射 contiguousPool",
            "params": [
              {
                "name": "Mmu",
                "type": "gckMMU",
                "val": "gckMMU",
                "structId": "gckMMU"
              },
              {
                "name": "PhysBase",
                "type": "gctUINT64",
                "val": "gctUINT64"
              },
              {
                "name": "Size",
                "type": "gctSIZE_T",
                "val": "gctSIZE_T"
              },
              {
                "name": "Reserved",
                "type": "gctBOOL",
                "val": "gctBOOL"
              },
              {
                "name": "AbleToShift",
                "type": "gctBOOL",
                "val": "gctBOOL"
              },
              {
                "name": "GpuBaseAddress",
                "type": "gctADDRESS *",
                "val": "gctADDRESS *"
              }
            ]
          },
          {
            "fn": "D: FillFlatWithPage4K()",
            "funcKey": "mmu_c:gckMMU_FillFlatMappingWithPage4K",
            "line": "gc_hal_kernel_mmu.c:1585",
            "sub": "L3848 → L1826 _SetPage",
            "params": [
              {
                "name": "Mmu",
                "type": "gckMMU",
                "val": "gckMMU",
                "structId": "gckMMU"
              },
              {
                "name": "PhysBase",
                "type": "gctUINT64",
                "val": "gctUINT64"
              },
              {
                "name": "flatSize",
                "type": "gctSIZE_T",
                "val": "gctSIZE_T"
              },
              {
                "name": "reserved",
                "type": "gctBOOL",
                "val": "gctBOOL"
              },
              {
                "name": "needShiftMapping",
                "type": "gctBOOL",
                "val": "gctBOOL"
              },
              {
                "name": "specificFlatMapping",
                "type": "gctBOOL",
                "val": "gctBOOL"
              },
              {
                "name": "reqVirtualBase",
                "type": "gctADDRESS",
                "val": "gctADDRESS"
              },
              {
                "name": "GpuBaseAddress",
                "type": "gctADDRESS *",
                "val": "gctADDRESS *"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/4 Construct",
            "activeNodeIdx": 0,
            "funcKey": "mmu_c:gckMMU_Construct",
            "hl": [
              2953
            ],
            "note": "由驱动 probe 期 gckKERNEL_Construct(L755) 调用（此时无任何用户进程），直入 _Construct。",
            "modelState": {
              "mmu_pt": {
                "litIdx": 0
              },
              "arrayTable": {
                "id": "mtlb",
                "accent": "sky",
                "hdrLabel": "mtlbLogical[1024]",
                "typeName": "gctUINT32 *",
                "structId": "gckMMU",
                "rows": [
                  {
                    "idxLbl": "[0]",
                    "state": "add",
                    "label": "[0] MTLB Low32VA"
                  },
                  {
                    "idxLbl": "[6]",
                    "state": "add",
                    "label": "[6] MTLB 0x180000000"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gckMMU",
                  "highlightFields": [
                    "mtlbLogical",
                    "mtlbEntries",
                    "mtlbPhysical"
                  ]
                }
              ],
              "shell": {
                "badge": "MMU 初始化(无App)",
                "badgeCls": "",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/mmu"
                ],
                "proc": [
                  "/proc/iomem"
                ]
              }
            }
          },
          {
            "label": "2/4 _Construct",
            "activeNodeIdx": 1,
            "funcKey": "mmu_c:_Construct",
            "hl": [
              2270,
              2270
            ],
            "note": "初始化 MTLB[39:30]、dynamicLowArea(<4GB FE 命令用) 与 dynamicArea(>=4GB 40VA)，于 L2571 调 FillFlatMapping。",
            "modelState": {
              "mmu_pt": {
                "litIdx": 1
              },
              "arrayTable": {
                "id": "areas",
                "accent": "sky",
                "hdrLabel": "gckMMU dynamicAreas",
                "typeName": "gcsMMU_MAP *",
                "structId": "gckMMU",
                "rows": [
                  {
                    "idxLbl": "[Low32]",
                    "state": "add",
                    "label": "[0] dynamicLowArea4K"
                  },
                  {
                    "idxLbl": "[Hi40]",
                    "state": "add",
                    "label": "[1] dynamicArea4K"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gckMMU",
                  "highlightFields": [
                    "dynamicLowArea4K",
                    "dynamicArea4K",
                    "staticSTLB"
                  ]
                }
              ],
              "shell": {
                "badge": "建 32/40VA 两域",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "~ /sys/kernel/debug/gc/mmu"
                ],
                "proc": [
                  "/proc/iomem"
                ]
              }
            }
          },
          {
            "label": "3/4 FillFlatMapping",
            "activeNodeIdx": 2,
            "funcKey": "mmu_c:gckMMU_FillFlatMapping",
            "hl": [
              3654,
              3848
            ],
            "note": "映射预留 128MB 物理池 (0x180000000 -> VA 0xC0000000) 并按页粒度分派至 WithPage16M/1M/64K/4K。",
            "modelState": {
              "mmu_pt": {
                "litIdx": 2
              },
              "arrayTable": {
                "id": "flat",
                "accent": "emerald",
                "hdrLabel": "gpuPhysicalRanges[]",
                "typeName": "gctPHYS_ADDR_T[]",
                "structId": "gckMMU",
                "rows": [
                  {
                    "idxLbl": "[0]",
                    "state": "mod",
                    "label": "[0] 0x180000000..0x187ffffff"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gckMMU",
                  "highlightFields": [
                    "flatMapping",
                    "gpuPhysicalRanges[gcdMAX_FLAT_MAPPING_COUNT]"
                  ]
                }
              ],
              "shell": {
                "badge": "平坦映射 128MB",
                "badgeCls": "",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/mmu"
                ],
                "proc": [
                  "+ /proc/iomem/180000000_contiguous"
                ]
              }
            }
          },
          {
            "label": "4/4 FillPage4K",
            "activeNodeIdx": 3,
            "funcKey": "mmu_c:gckMMU_FillFlatMappingWithPage4K",
            "hl": [
              1585,
              1827
            ],
            "note": "循环填写每页 STLB，在 L1826 调用 _SetPage() 编码 40-bit 物理地址高 8 位！",
            "modelState": {
              "mmu_pt": {
                "litIdx": 3
              },
              "arrayTable": {
                "id": "stlb4k",
                "accent": "emerald",
                "hdrLabel": "stlb4K[] PTE",
                "typeName": "gctUINT32[]",
                "structId": "gckMMU",
                "rows": [
                  {
                    "idxLbl": "[0]",
                    "state": "add",
                    "label": "[0] PA_lo | (Ext<<4) | W | P"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gckMMU",
                  "highlightFields": [
                    "staticSTLB",
                    "pageTableOver4G"
                  ]
                }
              ],
              "shell": {
                "badge": "4K Flat页表落盘",
                "badgeCls": "",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/mmu"
                ],
                "proc": [
                  "/proc/vmallocinfo"
                ]
              }
            }
          }
        ]
      },
      "ch_mmu_alloc": {
        "id": "ch_mmu_alloc",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核内部调用源\n(AST 实证 · 无App)",
          "triggerSteps": [
            {
              "lbl": "K0: gckMMU_AllocatePages()",
              "loc": "hal/kernel/gc_hal_kernel_mmu.c:3314",
              "desc": "AST 实测直接调用方 gckMMU_AllocatePages() @ L3314"
            },
            {
              "lbl": "K1: gckVIDMEM_MapVidMemBlock()",
              "loc": "hal/kernel/gc_hal_kernel_video_memory.c:1510",
              "desc": "AST 实测直接调用方 gckVIDMEM_MapVidMemBlock() @ L1510"
            },
            {
              "lbl": "K2: gckVIDMEM_LockVirtual()",
              "loc": "hal/kernel/gc_hal_kernel_video_memory.c:2382",
              "desc": "AST 实测直接调用方 gckVIDMEM_LockVirtual() @ L2382"
            }
          ],
          "summary": "仅由内核内部函数 gckMMU_AllocatePages, gckVIDMEM_MapVidMemBlock, gckVIDMEM_LockVirtual 调用，无上层 App 直接入口",
          "targetLabel": "Kernel AST callers → gckMMU_AllocatePagesEx()"
        },
        "title": "VA 槽分配 AST 链 (无App): gckMMU_AllocatePagesEx → _AllocatePages → { _Collect, _Link }",
        "mounts": [
          "mmu_pt",
          "array_table",
          "struct",
          "shell"
        ],
        "mountNames": [
          "KernelTriggerTree3D",
          "ChronoCallTree3D",
          "MmuPageTableRack3D",
          "ArrayCuboidRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: AllocatePagesEx()",
            "funcKey": "mmu_c:gckMMU_AllocatePagesEx",
            "line": "gc_hal_kernel_mmu.c:3318",
            "sub": "vidmem 锁页入口 L3318",
            "params": [
              {
                "name": "Mmu",
                "type": "gckMMU",
                "val": "gckMMU",
                "structId": "gckMMU"
              },
              {
                "name": "PageCount",
                "type": "gctSIZE_T",
                "val": "gctSIZE_T"
              },
              {
                "name": "Type",
                "type": "gceVIDMEM_TYPE",
                "val": "gceVIDMEM_TYPE"
              },
              {
                "name": "PageType",
                "type": "gcePAGE_TYPE",
                "val": "gcePAGE_TYPE"
              },
              {
                "name": "LowVA",
                "type": "gctBOOL",
                "val": "gctBOOL"
              },
              {
                "name": "Secure",
                "type": "gctBOOL",
                "val": "gctBOOL"
              },
              {
                "name": "PageTable",
                "type": "gctPOINTER *",
                "val": "gctPOINTER *"
              },
              {
                "name": "Address",
                "type": "gctADDRESS *",
                "val": "gctADDRESS *"
              }
            ]
          },
          {
            "fn": "B: _AllocatePages()",
            "funcKey": "mmu_c:_AllocatePages",
            "line": "gc_hal_kernel_mmu.c:2988",
            "sub": "L3326: 选 Low32VA 或 High40VA",
            "params": [
              {
                "name": "Mmu",
                "type": "gckMMU",
                "val": "gckMMU",
                "structId": "gckMMU"
              },
              {
                "name": "PageCount",
                "type": "gctSIZE_T",
                "val": "gctSIZE_T"
              },
              {
                "name": "Type",
                "type": "gceVIDMEM_TYPE",
                "val": "gceVIDMEM_TYPE"
              },
              {
                "name": "PageType",
                "type": "gcePAGE_TYPE",
                "val": "gcePAGE_TYPE"
              },
              {
                "name": "LowVA",
                "type": "gctBOOL",
                "val": "gctBOOL"
              },
              {
                "name": "Secure",
                "type": "gctBOOL",
                "val": "gctBOOL"
              },
              {
                "name": "PageTable",
                "type": "gctPOINTER *",
                "val": "gctPOINTER *"
              },
              {
                "name": "Address",
                "type": "gctADDRESS *",
                "val": "gctADDRESS *"
              }
            ]
          },
          {
            "fn": "C: _Collect()",
            "funcKey": "mmu_c:_Collect",
            "line": "gc_hal_kernel_mmu.c:131",
            "sub": "L3072: 合并相邻空闲块",
            "params": [
              {
                "name": "Area",
                "type": "gcsADDRESS_AREA_PTR",
                "val": "gcsADDRESS_AREA_PTR"
              }
            ]
          },
          {
            "fn": "D: _Link()",
            "funcKey": "mmu_c:_Link",
            "line": "gc_hal_kernel_mmu.c:81",
            "sub": "L3086: 插入空闲区表",
            "params": [
              {
                "name": "Area",
                "type": "gcsADDRESS_AREA_PTR",
                "val": "gcsADDRESS_AREA_PTR"
              },
              {
                "name": "Index",
                "type": "gctUINT32",
                "val": "gctUINT32"
              },
              {
                "name": "Next",
                "type": "gctUINT32",
                "val": "gctUINT32"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct"
          },
          {
            "from": 1,
            "to": 3,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/4 AllocatePagesEx",
            "activeNodeIdx": 0,
            "funcKey": "mmu_c:gckMMU_AllocatePagesEx",
            "hl": [
              3318
            ],
            "note": "gckVIDMEM_LockVirtual@L2382 / MapVidMemBlock@L1510 调用；由内核显存管理直接调用。",
            "modelState": {
              "mmu_pt": {
                "litIdx": 0
              },
              "arrayTable": {
                "id": "areamap",
                "accent": "sky",
                "hdrLabel": "area->map[]",
                "typeName": "gctUINT32[]",
                "rows": [
                  {
                    "idxLbl": "[0]",
                    "state": "used",
                    "label": "[0] Free VA Run"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gckMMU",
                  "highlightFields": [
                    "dynamicArea4K",
                    "pageTableMutex"
                  ]
                }
              ],
              "shell": {
                "badge": "分配虚拟页槽",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "~ /sys/kernel/debug/gc/mmu"
                ],
                "proc": [
                  "/proc/vmallocinfo"
                ]
              }
            }
          },
          {
            "label": "2/4 _AllocatePages",
            "activeNodeIdx": 1,
            "funcKey": "mmu_c:_AllocatePages",
            "hl": [
              2988,
              3072
            ],
            "note": "根据 type 分流至 Low32VA 或 High40VA；调用 _Collect / _Link 维护 area->map 数组空闲索引。",
            "modelState": {
              "mmu_pt": {
                "litIdx": 1
              },
              "arrayTable": {
                "id": "areamap",
                "accent": "sky",
                "hdrLabel": "area->map[]",
                "typeName": "gctUINT32[]",
                "rows": [
                  {
                    "idxLbl": "[idx]",
                    "state": "mod",
                    "label": "[idx] Split Slot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gckMMU",
                  "highlightFields": [
                    "dynamicLowArea4K",
                    "dynamicArea4K"
                  ]
                }
              ],
              "shell": {
                "badge": "区池检索分裂",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "~ /sys/kernel/debug/gc/mmu"
                ],
                "proc": [
                  "/proc/vmallocinfo"
                ]
              }
            }
          },
          {
            "label": "3/4 _Collect()",
            "activeNodeIdx": 2,
            "funcKey": "mmu_c:_Collect",
            "hl": [
              131
            ],
            "note": "AST L3072: 若当前空闲碎片不足，扫描 area->map 合并相邻空闲块。",
            "modelState": {
              "mmu_pt": {
                "litIdx": 2
              },
              "arrayTable": {
                "id": "areamap",
                "accent": "emerald",
                "hdrLabel": "area->map[]",
                "typeName": "gctUINT32[]",
                "rows": [
                  {
                    "idxLbl": "[free]",
                    "state": "add",
                    "label": "[free] Merged Range"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gckMMU",
                  "highlightFields": [
                    "dynamicArea4K"
                  ]
                }
              ],
              "shell": {
                "badge": "碎片合并",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/mmu"
                ],
                "proc": [
                  "/proc/vmallocinfo"
                ]
              }
            }
          },
          {
            "label": "4/4 _Link()",
            "activeNodeIdx": 3,
            "funcKey": "mmu_c:_Link",
            "hl": [
              81
            ],
            "note": "AST L3086: 将分裂剩下的余块索引重插 area->map 空闲区链。",
            "modelState": {
              "mmu_pt": {
                "litIdx": 1
              },
              "arrayTable": {
                "id": "areamap",
                "accent": "sky",
                "hdrLabel": "area->map[]",
                "typeName": "gctUINT32[]",
                "rows": [
                  {
                    "idxLbl": "[next]",
                    "state": "add",
                    "label": "[next] Remainder Slot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gckMMU",
                  "highlightFields": [
                    "dynamicArea4K"
                  ]
                }
              ],
              "shell": {
                "badge": "更新空闲槽索引",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/mmu"
                ],
                "proc": [
                  "/proc/vmallocinfo"
                ]
              }
            }
          }
        ]
      },
      "ch_mmu_setpage": {
        "id": "ch_mmu_setpage",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核内部调用源\n(AST 实证 · 无App)",
          "triggerSteps": [
            {
              "lbl": "K0: gckHARDWARE_HandleFault()",
              "loc": "hal/kernel/arch/gc_hal_kernel_hardware.c:9173",
              "desc": "AST 实测直接调用方 gckHARDWARE_HandleFault() @ L9173"
            },
            {
              "lbl": "K1: gckOS_MapPagesEx()",
              "loc": "hal/os/linux/kernel/gc_hal_kernel_os.c:3544",
              "desc": "AST 实测直接调用方 gckOS_MapPagesEx() @ L3544"
            },
            {
              "lbl": "K2: gckOS_Map1MPages()",
              "loc": "hal/os/linux/kernel/gc_hal_kernel_os.c:3664",
              "desc": "AST 实测直接调用方 gckOS_Map1MPages() @ L3664"
            }
          ],
          "summary": "仅由内核内部函数 gckHARDWARE_HandleFault, gckOS_MapPagesEx, gckOS_Map1MPages 调用，无上层 App 直接入口",
          "targetLabel": "Kernel AST callers → gckMMU_SetPage()"
        },
        "title": "40PA 写入 STLB AST 链: gckMMU_SetPage(L3339) → _SetPage(L202)",
        "mounts": [
          "mmu_pt",
          "array_table",
          "struct",
          "shell"
        ],
        "mountNames": [
          "KernelTriggerTree3D",
          "ChronoCallTree3D",
          "MmuPageTableRack3D",
          "ArrayCuboidRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: gckMMU_SetPage()",
            "funcKey": "mmu_c:gckMMU_SetPage",
            "line": "gc_hal_kernel_mmu.c:3339",
            "sub": "gckOS_MapPagesEx@L3544 调用",
            "params": [
              {
                "name": "Mmu",
                "type": "gckMMU",
                "val": "gckMMU",
                "structId": "gckMMU"
              },
              {
                "name": "PageAddress",
                "type": "gctPHYS_ADDR_T",
                "val": "gctPHYS_ADDR_T"
              },
              {
                "name": "PageType",
                "type": "gcePAGE_TYPE",
                "val": "gcePAGE_TYPE"
              },
              {
                "name": "LowVA",
                "type": "gctBOOL",
                "val": "gctBOOL"
              },
              {
                "name": "Writable",
                "type": "gctBOOL",
                "val": "gctBOOL"
              },
              {
                "name": "PageEntry",
                "type": "gctUINT32 *",
                "val": "gctUINT32 *"
              }
            ]
          },
          {
            "fn": "B: _SetPage()",
            "funcKey": "mmu_c:_SetPage",
            "line": "gc_hal_kernel_mmu.c:202",
            "sub": "L203: PA[39:32] << 4\n塞入 32位 PTE bit[11:4]",
            "params": [
              {
                "name": "PageAddress",
                "type": "gctUINT32",
                "val": "gctUINT32"
              },
              {
                "name": "PageAddressExt",
                "type": "gctUINT32",
                "val": "gctUINT32"
              },
              {
                "name": "Writable",
                "type": "gctBOOL",
                "val": "gctBOOL"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/2 SetPage",
            "activeNodeIdx": 0,
            "funcKey": "mmu_c:gckMMU_SetPage",
            "hl": [
              3339,
              3340
            ],
            "note": "拆分 40-bit PageAddress 与 PageAddressExt=PageAddress>>32，在 L3365 调 _SetPage。",
            "modelState": {
              "mmu_pt": {
                "litIdx": 2
              },
              "arrayTable": {
                "id": "stlb_entry",
                "accent": "sky",
                "hdrLabel": "stlb[] 32-bit PTE",
                "typeName": "gctUINT32",
                "rows": [
                  {
                    "idxLbl": "[31:12]",
                    "state": "used",
                    "label": "PageAddress (PA_lo)"
                  },
                  {
                    "idxLbl": "[11:4]",
                    "state": "mod",
                    "label": "PageAddressExt (PA_hi)"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gckMMU",
                  "highlightFields": [
                    "mtlbLogical",
                    "staticSTLB"
                  ]
                }
              ],
              "shell": {
                "badge": "拆分 40-bit 物理页",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "~ /sys/kernel/debug/gc/mmu"
                ],
                "proc": [
                  "/proc/self/maps"
                ]
              }
            }
          },
          {
            "label": "2/2 _SetPage bit[11:4]",
            "activeNodeIdx": 1,
            "funcKey": "mmu_c:_SetPage",
            "hl": [
              202,
              203
            ],
            "note": "硬件 VIP MMU 每个 PTE 仅 32 位，高 8 位物理页帧通过 ((PageAddressExt & 0xFF) << 4) 放入 STLB bit[11:4]！",
            "modelState": {
              "mmu_pt": {
                "litIdx": 3
              },
              "arrayTable": {
                "id": "stlb_entry",
                "accent": "amber",
                "hdrLabel": "stlb[idx] = _SetPage()",
                "typeName": "gctUINT32",
                "rows": [
                  {
                    "idxLbl": "[31:12]",
                    "state": "add",
                    "label": "PA[31:12]"
                  },
                  {
                    "idxLbl": "[11:4]",
                    "state": "add",
                    "label": "Ext<<4 (PA[39:32])"
                  },
                  {
                    "idxLbl": "[2:0]",
                    "state": "used",
                    "label": "Writable|Present"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gckMMU",
                  "highlightFields": [
                    "pageTableOver4G",
                    "staticSTLB"
                  ]
                }
              ],
              "shell": {
                "badge": "40PA PTE 落盘",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/mmu"
                ],
                "proc": [
                  "/proc/self/maps"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "cmd_c",
    "path": "hal/kernel/gc_hal_kernel_command.c",
    "shortName": "gc_hal_kernel_command.c",
    "obj": "galcore.ko",
    "prov": "upstream",
    "isKernel": true,
    "summary": "【WAIT-LINK 前端命令调度 · 49函数 AST 实证】区分核启动路径 (gckMMU_Construct/gckCOMMAND_Construct & Start) 与运行期 ioctl 提交路径 (gckCOMMAND_Commit → EnterCommit / _CommitWaitLinkOnce → CheckFlushMMU)。",
    "outline": [
      {
        "fn": "gckCOMMAND_Construct",
        "line": 1175,
        "chainId": "ch_cmd_boot",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "gckCOMMAND_Start",
        "line": 1752,
        "chainId": "ch_cmd_boot",
        "beatIdx": 1,
        "kind": "root"
      },
      {
        "fn": "_StartWaitLinkFE",
        "line": 1570,
        "chainId": "ch_cmd_boot",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "_NewQueue",
        "line": 182,
        "chainId": "ch_cmd_boot",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "gckCOMMAND_Commit",
        "line": 2951,
        "chainId": "ch_wlfe",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "gckCOMMAND_EnterCommit",
        "line": 1471,
        "chainId": "ch_wlfe",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "_CommitWaitLinkOnce",
        "line": 1963,
        "chainId": "ch_wlfe",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "gckCOMMAND_CheckFlushMMU",
        "line": 344,
        "chainId": "ch_wlfe",
        "beatIdx": 3,
        "kind": "hop"
      }
    ],
    "chains": {
      "ch_cmd_boot": {
        "id": "ch_cmd_boot",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核内部调用源\n(AST 实证 · 无App)",
          "triggerSteps": [
            {
              "lbl": "K0: gckKERNEL_Construct()",
              "loc": "hal/kernel/gc_hal_kernel.c:812",
              "desc": "AST 实测直接调用方 gckKERNEL_Construct() @ L812"
            }
          ],
          "summary": "仅由内核内部函数 gckKERNEL_Construct 调用，无上层 App 直接入口",
          "targetLabel": "Kernel AST callers → gckCOMMAND_Construct()"
        },
        "title": "核构造/启动阶段 (无App · Construct 与 Start 由 gckKERNEL_Construct 分别调用): Start → _StartWaitLinkFE → _NewQueue",
        "mounts": [
          "cmd_ring",
          "pm_state",
          "shell"
        ],
        "mountNames": [
          "KernelTriggerTree3D",
          "ChronoCallTree3D",
          "WaitLinkCommandRack3D",
          "PmPowerStateRack3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: COMMAND_Construct()",
            "funcKey": "cmd_c:gckCOMMAND_Construct",
            "line": "gc_hal_kernel_command.c:1175",
            "sub": "gckKERNEL_Construct@L812\n建 2x4KB 32VA 队列",
            "params": [
              {
                "name": "Kernel",
                "type": "gckKERNEL",
                "val": "gckKERNEL",
                "structId": "gckKERNEL"
              },
              {
                "name": "FeType",
                "type": "gceHW_FE_TYPE",
                "val": "gceHW_FE_TYPE"
              },
              {
                "name": "Command",
                "type": "gckCOMMAND *",
                "val": "gckCOMMAND *",
                "structId": "gckCOMMAND"
              }
            ]
          },
          {
            "fn": "B: COMMAND_Start()",
            "funcKey": "cmd_c:gckCOMMAND_Start",
            "line": "gc_hal_kernel_command.c:1752",
            "sub": "gckKERNEL_Construct@L877\n启动硬件 FE 前端环",
            "params": [
              {
                "name": "Command",
                "type": "gckCOMMAND",
                "val": "gckCOMMAND",
                "structId": "gckCOMMAND"
              }
            ]
          },
          {
            "fn": "C: _StartWaitLinkFE()",
            "funcKey": "cmd_c:_StartWaitLinkFE",
            "line": "gc_hal_kernel_command.c:1570",
            "sub": "L1760: gckWLFE_WaitLink\n写入首组 WAIT-LINK",
            "params": [
              {
                "name": "Command",
                "type": "gckCOMMAND",
                "val": "gckCOMMAND",
                "structId": "gckCOMMAND"
              }
            ]
          },
          {
            "fn": "D: _NewQueue()",
            "funcKey": "cmd_c:_NewQueue",
            "line": "gc_hal_kernel_command.c:182",
            "sub": "L1606: 获取当前内核队列",
            "params": [
              {
                "name": "Command",
                "type": "gckCOMMAND",
                "val": "gckCOMMAND",
                "structId": "gckCOMMAND"
              },
              {
                "name": "Stalled",
                "type": "gctBOOL",
                "val": "gctBOOL"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 1,
            "to": 2,
            "kind": "direct"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/4 Construct",
            "activeNodeIdx": 0,
            "funcKey": "cmd_c:gckCOMMAND_Construct",
            "hl": [
              1175
            ],
            "note": "gckKERNEL_Construct@L812 独立调用 Construct 分配 2×4KB 32VA 队列（注意 Construct 并不直接调用 Start）。",
            "modelState": {
              "cmd_ring": {
                "litIdx": 0
              },
              "arrayTable": {
                "id": "cmd_q",
                "accent": "sky",
                "hdrLabel": "queues[gcdCOMMAND_QUEUES]",
                "typeName": "gcsCOMMAND_QUEUE[8]",
                "rows": [
                  {
                    "idxLbl": "[0]",
                    "state": "add",
                    "label": "[0] 4KB 32VA Ring"
                  },
                  {
                    "idxLbl": "[1]",
                    "state": "add",
                    "label": "[1] 4KB 32VA Ring"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gckCOMMAND",
                  "highlightFields": [
                    "queues[gcdCOMMAND_QUEUES]",
                    "size",
                    "feType"
                  ]
                }
              ],
              "shell": {
                "badge": "Command 队列初始化",
                "badgeCls": "",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/cmd"
                ],
                "proc": [
                  "/proc/iomem"
                ]
              }
            }
          },
          {
            "label": "2/4 Start()",
            "activeNodeIdx": 1,
            "funcKey": "cmd_c:gckCOMMAND_Start",
            "hl": [
              1752,
              1760
            ],
            "note": "gckKERNEL_Construct@L877 / SwitchMMU@L6085 / PM 恢复调用 Start()，于 L1760 进 _StartWaitLinkFE。",
            "modelState": {
              "cmd_ring": {
                "litIdx": 1
              },
              "pm": {
                "activeIdx": 0
              },
              "structs": [
                {
                  "structId": "gckCOMMAND",
                  "highlightFields": [
                    "running",
                    "waitPos",
                    "idle"
                  ]
                }
              ],
              "shell": {
                "badge": "Start() 启动 FE",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "~ /sys/kernel/debug/gc/cmd"
                ],
                "proc": [
                  "/proc/interrupts"
                ]
              }
            }
          },
          {
            "label": "3/4 _StartWaitLinkFE",
            "activeNodeIdx": 2,
            "funcKey": "cmd_c:_StartWaitLinkFE",
            "hl": [
              1570,
              1601
            ],
            "note": "写 WAIT(200cycles)+LINK 回自身首地址并调 _NewQueue，开启 NPU 前端自旋转等待！",
            "modelState": {
              "cmd_ring": {
                "litIdx": 2
              },
              "pm": {
                "activeIdx": 0
              },
              "structs": [
                {
                  "structId": "gckCOMMAND",
                  "highlightFields": [
                    "waitPos",
                    "logical",
                    "address"
                  ]
                }
              ],
              "shell": {
                "badge": "FE 空转 WAIT-LINK",
                "badgeCls": "",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/cmd"
                ],
                "proc": [
                  "/proc/interrupts"
                ]
              }
            }
          },
          {
            "label": "4/4 _NewQueue",
            "activeNodeIdx": 3,
            "funcKey": "cmd_c:_NewQueue",
            "hl": [
              182
            ],
            "note": "AST L1606: 提交新 queue index / 发送挂起同步信号完成启动准备。",
            "modelState": {
              "cmd_ring": {
                "litIdx": 3
              },
              "pm": {
                "activeIdx": 0
              },
              "structs": [
                {
                  "structId": "gckCOMMAND",
                  "highlightFields": [
                    "index",
                    "newQueue",
                    "queues[gcdCOMMAND_QUEUES]"
                  ]
                }
              ],
              "shell": {
                "badge": "队列同步完成",
                "badgeCls": "",
                "dev": [
                  "/dev/mem (1:1)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/cmd"
                ],
                "proc": [
                  "/proc/interrupts"
                ]
              }
            }
          }
        ]
      },
      "ch_wlfe": {
        "id": "ch_wlfe",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核内部调用源\n(AST 实证 · 无App)",
          "triggerSteps": [
            {
              "lbl": "K0: _Commit()",
              "loc": "hal/kernel/gc_hal_kernel.c:2764",
              "desc": "AST 实测直接调用方 _Commit() @ L2764"
            }
          ],
          "summary": "仅由内核内部函数 _Commit 调用，无上层 App 直接入口",
          "targetLabel": "Kernel AST callers → gckCOMMAND_Commit()"
        },
        "title": "运行时提交命令链: gckCOMMAND_Commit → { EnterCommit, _CommitWaitLinkOnce → CheckFlushMMU }",
        "mounts": [
          "cmd_ring",
          "array_table",
          "dispatch",
          "struct",
          "shell"
        ],
        "mountNames": [
          "KernelTriggerTree3D",
          "ChronoCallTree3D",
          "WaitLinkCommandRack3D",
          "ArrayCuboidRack3D",
          "gckDEVICE_DispatchRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: COMMAND_Commit()",
            "funcKey": "cmd_c:gckCOMMAND_Commit",
            "line": "gc_hal_kernel_command.c:2951",
            "sub": "_Commit@L2764 调入",
            "params": [
              {
                "name": "Command",
                "type": "gckCOMMAND",
                "val": "gckCOMMAND",
                "structId": "gckCOMMAND"
              },
              {
                "name": "SubCommit",
                "type": "gcsHAL_SUBCOMMIT *",
                "val": "gcsHAL_SUBCOMMIT *"
              },
              {
                "name": "ProcessId",
                "type": "gctUINT32",
                "val": "gctUINT32"
              },
              {
                "name": "Shared",
                "type": "gctBOOL",
                "val": "gctBOOL"
              },
              {
                "name": "CommitStamp",
                "type": "gctUINT64_PTR",
                "val": "gctUINT64_PTR"
              },
              {
                "name": "contextSwitched",
                "type": "gctBOOL *",
                "val": "gctBOOL *"
              }
            ]
          },
          {
            "fn": "B: EnterCommit()",
            "funcKey": "cmd_c:gckCOMMAND_EnterCommit",
            "line": "gc_hal_kernel_command.c:1471",
            "sub": "L3021: 持锁 & 递增 commitAtom",
            "params": [
              {
                "name": "Command",
                "type": "gckCOMMAND",
                "val": "gckCOMMAND",
                "structId": "gckCOMMAND"
              },
              {
                "name": "FromPower",
                "type": "gctBOOL",
                "val": "gctBOOL"
              }
            ]
          },
          {
            "fn": "C: _CommitWaitLinkOnce()",
            "funcKey": "cmd_c:_CommitWaitLinkOnce",
            "line": "gc_hal_kernel_command.c:1963",
            "sub": "L3028: 写新WAIT+LINK\n原子改写旧 WAIT→LINK!",
            "params": [
              {
                "name": "Command",
                "type": "gckCOMMAND",
                "val": "gckCOMMAND",
                "structId": "gckCOMMAND"
              },
              {
                "name": "Context",
                "type": "gckCONTEXT",
                "val": "gckCONTEXT"
              },
              {
                "name": "CommandBuffer",
                "type": "gcsHAL_COMMAND_LOCATION *",
                "val": "gcsHAL_COMMAND_LOCATION *"
              },
              {
                "name": "StateDelta",
                "type": "gcsSTATE_DELTA_PTR",
                "val": "gcsSTATE_DELTA_PTR"
              },
              {
                "name": "ProcessID",
                "type": "gctUINT32",
                "val": "gctUINT32"
              },
              {
                "name": "Shared",
                "type": "gctBOOL",
                "val": "gctBOOL"
              },
              {
                "name": "contextSwitched",
                "type": "gctBOOL *",
                "val": "gctBOOL *"
              },
              {
                "name": "PreemptCommit",
                "type": "gctPOINTER",
                "val": "gctPOINTER"
              },
              {
                "name": "InPreemptThread",
                "type": "gctBOOL",
                "val": "gctBOOL"
              },
              {
                "name": "MaxAsyncTimeStamp",
                "type": "gctUINT64",
                "val": "gctUINT64"
              }
            ]
          },
          {
            "fn": "D: CheckFlushMMU()",
            "funcKey": "cmd_c:gckCOMMAND_CheckFlushMMU",
            "line": "gc_hal_kernel_command.c:344",
            "sub": "L2061: 检查是否插 FLUSH_MMU",
            "params": [
              {
                "name": "Command",
                "type": "gckCOMMAND",
                "val": "gckCOMMAND",
                "structId": "gckCOMMAND"
              },
              {
                "name": "Hardware",
                "type": "gckHARDWARE",
                "val": "gckHARDWARE"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/4 Commit()",
            "activeNodeIdx": 0,
            "funcKey": "cmd_c:gckCOMMAND_Commit",
            "hl": [
              2951,
              3028
            ],
            "note": "gckKERNEL_Dispatch → _Commit@L2764 调用 gckCOMMAND_Commit，先拿 commitMutex 再切页表并扇出 EnterCommit/_CommitWaitLinkOnce。",
            "modelState": {
              "cmd_ring": {
                "litIdx": 0
              },
              "dispatch": {
                "slots": 4,
                "litIdx": 3
              },
              "structs": [
                {
                  "structId": "gckCOMMAND",
                  "highlightFields": [
                    "mutexContext",
                    "queues[gcdCOMMAND_QUEUES]",
                    "waitPos"
                  ]
                }
              ],
              "shell": {
                "badge": "COMMAND_Commit",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "~ /sys/kernel/debug/gc/cmd"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/galcore"
                ]
              }
            }
          },
          {
            "label": "2/4 EnterCommit",
            "activeNodeIdx": 1,
            "funcKey": "cmd_c:gckCOMMAND_EnterCommit",
            "hl": [
              1471
            ],
            "note": "AST L3021: 电源开启、增加 commitAtom 原子计数以统计执行批次。",
            "modelState": {
              "cmd_ring": {
                "litIdx": 1
              },
              "dispatch": {
                "slots": 4,
                "litIdx": 3
              },
              "structs": [
                {
                  "structId": "gckCOMMAND",
                  "highlightFields": [
                    "atomCommit",
                    "powerSemaphore"
                  ]
                }
              ],
              "shell": {
                "badge": "EnterCommit 上电",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "~ /sys/kernel/debug/gc/cmd"
                ],
                "proc": [
                  "/proc/interrupts"
                ]
              }
            }
          },
          {
            "label": "3/4 CommitWLOnce!",
            "activeNodeIdx": 2,
            "funcKey": "cmd_c:_CommitWaitLinkOnce",
            "hl": [
              1963,
              2037
            ],
            "note": "L2061 检查刷新 MMU；随后在用户命令尾挂新 WAIT-LINK，并原子覆写旧 WAIT → LINK(用户cmd)！",
            "modelState": {
              "cmd_ring": {
                "litIdx": 2
              },
              "arrayTable": {
                "id": "cmd_q",
                "accent": "amber",
                "hdrLabel": "queues[] WAIT→LINK",
                "typeName": "gcsCOMMAND_QUEUE[8]",
                "rows": [
                  {
                    "idxLbl": "[waitPos]",
                    "state": "mod",
                    "label": "old WAIT => LINK(user_cmd)"
                  }
                ]
              },
              "dispatch": {
                "slots": 4,
                "litIdx": 3
              },
              "structs": [
                {
                  "structId": "gckCOMMAND",
                  "highlightFields": [
                    "waitPos",
                    "commitStamp"
                  ]
                }
              ],
              "shell": {
                "badge": "⚡ WAIT→LINK 唤醒",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/cmd"
                ],
                "proc": [
                  "+ /proc/interrupts"
                ]
              }
            }
          },
          {
            "label": "4/4 CheckFlushMMU",
            "activeNodeIdx": 3,
            "funcKey": "cmd_c:gckCOMMAND_CheckFlushMMU",
            "hl": [
              344
            ],
            "note": "AST L2061: 若本次刚改写 40VA STLB 页表项，则在用户任务前插入 FLUSH_MMU 清理硬件 TLB 缓存。",
            "modelState": {
              "cmd_ring": {
                "litIdx": 3
              },
              "dispatch": {
                "slots": 4,
                "litIdx": 2
              },
              "structs": [
                {
                  "structId": "gckMMU",
                  "highlightFields": [
                    "mtlbLogical",
                    "staticSTLB"
                  ]
                }
              ],
              "shell": {
                "badge": "刷新 GPU TLB",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/mmu"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/galcore"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "uos_c",
    "path": "hal/os/linux/user/gc_hal_user_os.c",
    "shortName": "gc_hal_user_os.c",
    "obj": "libGAL.so",
    "prov": "upstream",
    "isKernel": false,
    "summary": "【用户态 libGAL.so 底座 · 147函数 AST 实证】gcoOS_GetTLS → _GetTLS(_ModuleConstructor 只建 TLS key) + _OpenDevice(open /dev/galcore 失败5s调exit(1)) → _QueryVideoMemory → gcoOS_DeviceControl(ioctl 30000)。",
    "outline": [
      {
        "fn": "gcoOS_GetTLS",
        "line": 1524,
        "chainId": "ch_lazy_open",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "_GetTLS",
        "line": 1428,
        "chainId": "ch_lazy_open",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "_ModuleConstructor",
        "line": 976,
        "chainId": "ch_lazy_open",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "_OpenDevice",
        "line": 1114,
        "chainId": "ch_lazy_open",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "_QueryVideoMemory",
        "line": 542,
        "chainId": "ch_lazy_open",
        "beatIdx": 4,
        "kind": "hop"
      },
      {
        "fn": "gcoOS_DeviceControl",
        "line": 2910,
        "chainId": "ch_lazy_open",
        "beatIdx": 5,
        "kind": "hop"
      }
    ],
    "chains": {
      "ch_lazy_open": {
        "id": "ch_lazy_open",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(首次调 libGAL)",
          "headLabel": "H:nbrun/ta",
          "triggerSteps": [
            {
              "lbl": "U1: nbrun / ovx_tutorial",
              "loc": "asymmetric_quantized-u8/nbrun/main.c:269"
            },
            {
              "lbl": "U2: vxCreateContext()",
              "loc": "driver/khronos/libOpenVX"
            }
          ],
          "soLibs": [
            {
              "shortName": "libovxlib.so\n上下文请求",
              "badge": "libovxlib.so (OVXLIB)",
              "kind": "so",
              "loc": "OVXLIB"
            },
            {
              "shortName": "libOpenVX.so\ngcoHAL_Construct",
              "badge": "libOpenVX.so (gc_vx_context)",
              "kind": "so",
              "loc": "libOpenVX"
            }
          ],
          "summary": "libOpenVX/libCL30 → libGAL.so::gcoOS_GetTLS(L1524) 完成线程 TLS 建key与 _OpenDevice 懒打开 /dev/galcore",
          "targetLabel": "gcoOS_GetTLS() → open(\"/dev/galcore\") + ioctl(30000)"
        },
        "title": "libGAL.so 懒加载真实 AST 调用链: gcoOS_GetTLS → { _GetTLS→_ModuleConstructor, _OpenDevice→_QueryVideoMemory→DeviceControl }",
        "mounts": [
          "vfs",
          "cdev_map",
          "struct",
          "shell"
        ],
        "mountNames": [
          "UserspaceCallTree3D",
          "CrossLibLinkedList3D",
          "ChronoCallTree3D",
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: gcoOS_GetTLS()",
            "funcKey": "uos_c:gcoOS_GetTLS",
            "line": "gc_hal_user_os.c:1524",
            "sub": "L1532 _GetTLS + L1536 _OpenDevice",
            "params": [
              {
                "name": "TLS",
                "type": "gcsTLS_PTR *",
                "val": "gcsTLS_PTR *",
                "structId": "gcsTLS"
              }
            ]
          },
          {
            "fn": "B: _GetTLS()",
            "funcKey": "uos_c:_GetTLS",
            "line": "gc_hal_user_os.c:1428",
            "sub": "L1442 懒调用 _ModuleConstructor",
            "params": [
              {
                "name": "TLS",
                "type": "gcsTLS_PTR *",
                "val": "gcsTLS_PTR *",
                "structId": "gcsTLS"
              }
            ]
          },
          {
            "fn": "C: _ModuleConstructor()",
            "funcKey": "uos_c:_ModuleConstructor",
            "line": "gc_hal_user_os.c:976",
            "sub": "仅建 Key 与 os 堆\nbDeviceOpen 仍为 FALSE"
          },
          {
            "fn": "D: _OpenDevice()",
            "funcKey": "uos_c:_OpenDevice",
            "line": "gc_hal_user_os.c:1114",
            "sub": "open('/dev/galcore') 最多5s\n失败直接 exit(1)!",
            "params": [
              {
                "name": "Os",
                "type": "gcoOS",
                "val": "gcoOS",
                "structId": "_gcoOS"
              }
            ]
          },
          {
            "fn": "E: _QueryVideoMemory()",
            "funcKey": "uos_c:_QueryVideoMemory",
            "line": "gc_hal_user_os.c:542",
            "sub": "L1274 探测显存信息",
            "params": [
              {
                "name": "InternalPhysName",
                "type": "gctUINT32 *",
                "val": "gctUINT32 *"
              },
              {
                "name": "InternalSize",
                "type": "gctSIZE_T *",
                "val": "gctSIZE_T *"
              },
              {
                "name": "ExternalPhysName",
                "type": "gctUINT32 *",
                "val": "gctUINT32 *"
              },
              {
                "name": "ExternalSize",
                "type": "gctSIZE_T *",
                "val": "gctSIZE_T *"
              },
              {
                "name": "ContiguousPhysName",
                "type": "gctUINT32 *",
                "val": "gctUINT32 *"
              },
              {
                "name": "ContiguousSize",
                "type": "gctSIZE_T *",
                "val": "gctSIZE_T *"
              }
            ]
          },
          {
            "fn": "F: gcoOS_DeviceControl()",
            "funcKey": "uos_c:gcoOS_DeviceControl",
            "line": "gc_hal_user_os.c:2910",
            "sub": "L571: ioctl(fd, 30000, &iface)",
            "params": [
              {
                "name": "Os",
                "type": "gcoOS",
                "val": "gcoOS",
                "structId": "_gcoOS"
              },
              {
                "name": "IoControlCode",
                "type": "gctUINT32",
                "val": "gctUINT32"
              },
              {
                "name": "InputBuffer",
                "type": "gctPOINTER",
                "val": "gctPOINTER"
              },
              {
                "name": "InputBufferSize",
                "type": "gctSIZE_T",
                "val": "gctSIZE_T"
              },
              {
                "name": "OutputBuffer",
                "type": "gctPOINTER",
                "val": "gctPOINTER"
              },
              {
                "name": "OutputBufferSize",
                "type": "gctSIZE_T",
                "val": "gctSIZE_T"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct"
          },
          {
            "from": 0,
            "to": 3,
            "kind": "direct"
          },
          {
            "from": 3,
            "to": 4,
            "kind": "direct"
          },
          {
            "from": 4,
            "to": 5,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/6 GetTLS",
            "activeNodeIdx": 0,
            "funcKey": "uos_c:gcoOS_GetTLS",
            "hl": [
              1524
            ],
            "note": "任意 HAL 接口首次调用 gcoOS_GetTLS (L1524)：L1532 调 _GetTLS，L1536 检查 !bDeviceOpen 调 _OpenDevice。",
            "mounts": [
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "gcsTLS",
                  "highlightFields": [
                    "currentCoreIndex",
                    "currentDevIndex",
                    "currentHardware"
                  ],
                  "runtimeDeps": {
                    "defaultHardware": {
                      "structId": "_gcoHARDWARE",
                      "badge": "TLS defaultHW"
                    }
                  }
                }
              ],
              "shell": {
                "badge": "GetTLS 检测",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/class/graphics_class/galcore/dev"
                ],
                "proc": [
                  "/proc/devices"
                ]
              }
            }
          },
          {
            "label": "2/6 _GetTLS",
            "activeNodeIdx": 1,
            "funcKey": "uos_c:_GetTLS",
            "hl": [
              1428
            ],
            "note": "AST L1442：加进程锁检查 gcProcessKey，未初始化时先跑 _ModuleConstructor。",
            "mounts": [
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "gcsTLS",
                  "highlightFields": [
                    "currentType",
                    "currentCoreIndex"
                  ]
                }
              ],
              "shell": {
                "badge": "_GetTLS 加锁",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/class/graphics_class/galcore/dev"
                ],
                "proc": [
                  "/proc/self/maps"
                ]
              }
            }
          },
          {
            "label": "3/6 _ModuleConstructor",
            "activeNodeIdx": 2,
            "funcKey": "uos_c:_ModuleConstructor",
            "hl": [
              976
            ],
            "note": "创建 pthread_key 与 _ConstructOs()；严格遵循懒加载设计，此时不 open /dev/galcore。",
            "mounts": [
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "gcsPLS",
                  "highlightFields": [
                    "os",
                    "hal",
                    "contiguousSize"
                  ]
                }
              ],
              "shell": {
                "badge": "constructor(未open)",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/class/graphics_class/galcore/dev"
                ],
                "proc": [
                  "/proc/self/fd/0",
                  "/proc/self/fd/1"
                ]
              }
            }
          },
          {
            "label": "4/6 _OpenDevice",
            "activeNodeIdx": 3,
            "funcKey": "uos_c:_OpenDevice",
            "hl": [
              1153,
              1274
            ],
            "note": "回到 gcoOS_GetTLS@L1536 调 _OpenDevice()：open('/dev/galcore') 失败重试5秒后直接 exit(1)！",
            "mounts": [
              "vfs",
              "chrdevs",
              "cdev_map",
              "struct",
              "shell"
            ],
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "galcore",
                "priv": "bOpen=1",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ],
                "litFile": true
              },
              "chrdevs": {
                "id": "chrdevs",
                "accent": "amber",
                "hdrLabel": "chrdevs[255]",
                "typeName": "struct char_device_struct *",
                "rows": [
                  {
                    "idxLbl": "[199]",
                    "state": "used",
                    "label": "[199] \"galcore\""
                  }
                ]
              },
              "cdev": {
                "mode": "shared199",
                "major": 199,
                "lit": "pillar0"
              },
              "structs": [
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op",
                    "private_data"
                  ],
                  "overrides": {
                    "f_op": "&driver_fops"
                  }
                }
              ],
              "shell": {
                "badge": "open 建 fd=3!",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/class/graphics_class/galcore/dev"
                ],
                "proc": [
                  "+ /proc/self/fd/3 -> /dev/galcore"
                ]
              }
            }
          },
          {
            "label": "5/6 QueryVidMem",
            "activeNodeIdx": 4,
            "funcKey": "uos_c:_QueryVideoMemory",
            "hl": [
              542
            ],
            "note": "AST L571：查询显存基址与容量，内部调用 gcoOS_DeviceControl 查询内核。",
            "mounts": [
              "vfs",
              "cdev_map",
              "struct",
              "shell"
            ],
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "galcore",
                "priv": "QueryVidMem",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ]
              },
              "cdev": {
                "mode": "shared199",
                "major": 199,
                "lit": "pillar0"
              },
              "structs": [
                {
                  "structId": "gcsPLS",
                  "highlightFields": [
                    "contiguousSize",
                    "contiguousPhysName",
                    "internalSize"
                  ]
                }
              ],
              "shell": {
                "badge": "查询保留显存池",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "~ /sys/kernel/debug/gc/vidmem"
                ],
                "proc": [
                  "~ /proc/self/fd/3 -> /dev/galcore"
                ]
              }
            }
          },
          {
            "label": "6/6 DeviceControl",
            "activeNodeIdx": 5,
            "funcKey": "uos_c:gcoOS_DeviceControl",
            "hl": [
              2910
            ],
            "note": "用户态唯一 ioctl 出口：附带 tls->currentCoreIndex 跨越边界进入 drv_ioctl(30000)。",
            "mounts": [
              "vfs",
              "cdev_map",
              "dispatch",
              "struct",
              "shell"
            ],
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "galcore",
                "priv": "core=tls->idx",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ],
                "litFile": true
              },
              "cdev": {
                "mode": "shared199",
                "major": 199,
                "lit": "pillar0"
              },
              "dispatch": {
                "slots": 4,
                "litIdx": 1
              },
              "structs": [
                {
                  "structId": "gcsHAL_INTERFACE",
                  "highlightFields": [
                    "command",
                    "coreIndex",
                    "hardwareType"
                  ]
                }
              ],
              "shell": {
                "badge": "ioctl(30000) 入核",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "~ /sys/kernel/debug/gc/idle"
                ],
                "proc": [
                  "~ /proc/self/fd/3 -> /dev/galcore"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "taop_c",
    "path": "ta_op/vx_common.c",
    "shortName": "ta_op/vx_common.c",
    "obj": "libvx.so",
    "prov": "added",
    "isKernel": false,
    "summary": "【✨ Intchains 自研 24 CV API AST 实证】各 API 相互独立！实查调用方在 packages/libmm/tacocv/src/{ta_cv_yuv2rgb.c:78, ta_cv_morph.c:52, ta_cv_add_weighted.c:23}；ta_draw_* 入度为 0。",
    "outline": [
      {
        "fn": "ta_yuv2rgb_vx",
        "line": 436,
        "chainId": "ch_ta_yuv",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "ta_test_save_nbg",
        "line": 110,
        "chainId": "ch_ta_yuv",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "ta_erode_vx",
        "line": 819,
        "chainId": "ch_ta_erode",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "ta_save_nbg_file",
        "line": 14,
        "chainId": "ch_ta_erode",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "ta_add_weighted_vx",
        "line": 2059,
        "chainId": "ch_ta_addw",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "ta_draw_rectangle_vx",
        "line": 9,
        "chainId": "ch_ta_orphan",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "ta_draw_line_vx",
        "line": 157,
        "chainId": "ch_ta_orphan",
        "beatIdx": 1,
        "kind": "root"
      },
      {
        "fn": "swap_color",
        "line": 151,
        "chainId": "ch_ta_orphan",
        "beatIdx": 2,
        "kind": "hop"
      }
    ],
    "chains": {
      "ch_ta_yuv": {
        "id": "ch_ta_yuv",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层SDK调用方\n(tacocv 实证)",
          "headLabel": "H:tacocv",
          "triggerSteps": [
            {
              "lbl": "U1: ta_cv_yuv2bgr()",
              "loc": "libmm/tacocv/src/ta_cv_yuv2rgb.c:78",
              "desc": "实查 AST 调用点 libmm/tacocv/src/ta_cv_yuv2rgb.c:78"
            }
          ],
          "soLibs": [
            {
              "shortName": "libtacocv.so\nta_cv_yuv2rgb.c:78",
              "badge": "libtacocv.so (ta_cv_yuv2bgr@ta_cv_yuv2rgb.c:78)",
              "kind": "so",
              "loc": "libmm/tacocv/src/ta_cv_yuv2rgb.c:78"
            },
            {
              "shortName": "libvx.so\nta_yuv2rgb_vx() L436",
              "badge": "libvx.so (ta_op/vx_common.c:436)",
              "kind": "bridge",
              "loc": "ta_op/vx_common.c:436"
            }
          ],
          "summary": "实查 packages/ 调用方: libmm/tacocv/src/ta_cv_yuv2rgb.c:78 ta_cv_yuv2bgr() → ta_yuv2rgb_vx()",
          "targetLabel": "ta_yuv2rgb_vx() @ ta_op/vx_common.c:436"
        },
        "title": "tacocv yuv2rgb 调用链 (AST L436→L521): ta_yuv2rgb_vx → ta_test_save_nbg",
        "mounts": [
          "vfs",
          "cdev_map",
          "vx_pipeline",
          "struct",
          "shell"
        ],
        "mountNames": [
          "UserspaceCallTree3D",
          "CrossLibLinkedList3D",
          "ChronoCallTree3D",
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D",
          "TaOpVxPipelineRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: ta_yuv2rgb_vx()",
            "funcKey": "taop_c:ta_yuv2rgb_vx",
            "line": "vx_common.c:436",
            "sub": "packages/libmm/tacocv/ta_cv_yuv2rgb.c:78 调用\n含 #ifdef enum 死代码与 YUV420P data[1] bug",
            "params": [
              {
                "name": "input",
                "type": "ta_avframe_t",
                "val": "ta_avframe_t",
                "structId": "ta_avframe"
              },
              {
                "name": "output",
                "type": "ta_avframe_t",
                "val": "ta_avframe_t",
                "structId": "ta_avframe"
              },
              {
                "name": "image_format_in",
                "type": "int",
                "val": "int"
              },
              {
                "name": "image_format_out",
                "type": "int",
                "val": "int"
              },
              {
                "name": "width",
                "type": "int",
                "val": "int"
              },
              {
                "name": "height",
                "type": "int",
                "val": "int"
              }
            ]
          },
          {
            "fn": "B: ta_test_save_nbg()",
            "funcKey": "taop_c:ta_test_save_nbg",
            "line": "vx_common.c:110",
            "sub": "L521: 按 TA_NO_SAVE_NBG\n或默认导出 .nb 模型",
            "params": [
              {
                "name": "graph",
                "type": "vx_graph",
                "val": "vx_graph"
              },
              {
                "name": "nbg_size",
                "type": "vx_size *",
                "val": "vx_size *"
              },
              {
                "name": "input_num",
                "type": "int",
                "val": "int"
              },
              {
                "name": "image_in",
                "type": "vx_reference *",
                "val": "vx_reference *"
              },
              {
                "name": "output_num",
                "type": "int",
                "val": "int"
              },
              {
                "name": "image_out",
                "type": "vx_reference *",
                "val": "vx_reference *"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/2 yuv2rgb(隐患)",
            "activeNodeIdx": 0,
            "funcKey": "taop_c:ta_yuv2rgb_vx",
            "hl": [
              436,
              447
            ],
            "note": "上游仅来自 tacocv ta_cv_yuv2bgr()；实查含 #ifdef VX_MEMORY_TYPE_HOST_PHYSICAL 恒假与 YUV420P V=data[1] 重复 bug。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "galcore",
                "priv": "JIT每帧建",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ],
                "litFile": true
              },
              "cdev": {
                "mode": "shared199",
                "major": 199,
                "lit": "pillar0"
              },
              "vx_pipeline": {
                "mode": "taop",
                "litIdx": 0
              },
              "structs": [
                {
                  "structId": "ta_avframe",
                  "highlightFields": [
                    "data[TA_AV_NUM_DATA_POINTERS]",
                    "linesize[TA_AV_NUM_DATA_POINTERS]",
                    "format"
                  ]
                }
              ],
              "shell": {
                "badge": "⚠ ta_yuv2rgb 隐患",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/kernel/debug/gc/vidmem"
                ],
                "proc": [
                  "~ /proc/self/fd/3 -> /dev/galcore"
                ]
              }
            }
          },
          {
            "label": "2/2 test_save_nbg",
            "activeNodeIdx": 1,
            "funcKey": "taop_c:ta_test_save_nbg",
            "hl": [
              110
            ],
            "note": "AST L521 调用点：调 vxGenerateNBG() 将用户 VXC 图序列化导出为 .nb。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "galcore",
                "priv": "NBG导出",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ]
              },
              "cdev": {
                "mode": "shared199",
                "major": 199
              },
              "vx_pipeline": {
                "mode": "taop",
                "litIdx": 3
              },
              "structs": [
                {
                  "structId": "vx_Kernel_info",
                  "highlightFields": [
                    "resource_name",
                    "kernel_index"
                  ]
                }
              ],
              "shell": {
                "badge": "导出 NBG 钩子",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/kernel/debug/gc/idle"
                ],
                "proc": [
                  "+ /proc/self/fd/4"
                ]
              }
            }
          }
        ]
      },
      "ch_ta_erode": {
        "id": "ch_ta_erode",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层SDK调用方\n(tacocv 实证)",
          "headLabel": "H:tacocv",
          "triggerSteps": [
            {
              "lbl": "U1: ta_cv_image_morph()",
              "loc": "libmm/tacocv/src/ta_cv_morph.c:52",
              "desc": "实查 AST 调用点 libmm/tacocv/src/ta_cv_morph.c:52"
            }
          ],
          "soLibs": [
            {
              "shortName": "libtacocv.so\nta_cv_morph.c:52",
              "badge": "libtacocv.so (ta_cv_image_morph@ta_cv_morph.c:52)",
              "kind": "so",
              "loc": "libmm/tacocv/src/ta_cv_morph.c:52"
            },
            {
              "shortName": "libvx.so\nta_erode_vx() L819",
              "badge": "libvx.so (ta_op/vx_common.c:819)",
              "kind": "bridge",
              "loc": "ta_op/vx_common.c:819"
            }
          ],
          "summary": "实查 packages/ 调用方: libmm/tacocv/src/ta_cv_morph.c:52 ta_cv_image_morph() → ta_erode_vx()",
          "targetLabel": "ta_erode_vx() @ ta_op/vx_common.c:819"
        },
        "title": "tacocv morph 调用链 (AST L819→L934): ta_erode_vx → ta_save_nbg_file (node[6] 栈溢出!)",
        "mounts": [
          "vx_pipeline",
          "array_table",
          "struct",
          "shell"
        ],
        "mountNames": [
          "UserspaceCallTree3D",
          "CrossLibLinkedList3D",
          "ChronoCallTree3D",
          "TaOpVxPipelineRack3D",
          "ArrayCuboidRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: ta_erode_vx()",
            "funcKey": "taop_c:ta_erode_vx",
            "line": "vx_common.c:819",
            "sub": "ta_cv_morph.c:52 调用\nvx_node node[3] 写至 node[6]!",
            "params": [
              {
                "name": "input",
                "type": "ta_avframe_t",
                "val": "ta_avframe_t",
                "structId": "ta_avframe"
              },
              {
                "name": "output",
                "type": "ta_avframe_t",
                "val": "ta_avframe_t",
                "structId": "ta_avframe"
              },
              {
                "name": "kw",
                "type": "int",
                "val": "int"
              },
              {
                "name": "kh",
                "type": "int",
                "val": "int"
              },
              {
                "name": "kernel",
                "type": "vx_int8 *",
                "val": "vx_int8 *"
              }
            ]
          },
          {
            "fn": "B: ta_save_nbg_file()",
            "funcKey": "taop_c:ta_save_nbg_file",
            "line": "vx_common.c:14",
            "sub": "L934: 缓存 NBG 离线模型",
            "params": [
              {
                "name": "graph",
                "type": "vx_graph",
                "val": "vx_graph"
              },
              {
                "name": "input_num",
                "type": "int",
                "val": "int"
              },
              {
                "name": "image_in",
                "type": "vx_image *",
                "val": "vx_image *"
              },
              {
                "name": "output_num",
                "type": "int",
                "val": "int"
              },
              {
                "name": "image_out",
                "type": "vx_image *",
                "val": "vx_image *"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/2 erode栈越界",
            "activeNodeIdx": 0,
            "funcKey": "taop_c:ta_erode_vx",
            "hl": [
              840,
              866
            ],
            "note": "栈上 vx_node node[3] 在 RGB24 分支越界写至 node[6]！",
            "modelState": {
              "vx_pipeline": {
                "mode": "taop",
                "litIdx": 2
              },
              "arrayTable": {
                "id": "erode_nodes",
                "accent": "amber",
                "hdrLabel": "vx_node node[3] (OOB!)",
                "typeName": "vx_node[3]",
                "loc": "ta_op/vx_common.c:866",
                "rows": [
                  {
                    "idxLbl": "[0..2]",
                    "state": "used",
                    "label": "[0..2] 合法栈槽"
                  },
                  {
                    "idxLbl": "[6]",
                    "state": "del",
                    "label": "[6] !越界写入 node[6]"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "ta_avframe",
                  "highlightFields": [
                    "data[TA_AV_NUM_DATA_POINTERS]",
                    "width",
                    "height"
                  ]
                }
              ],
              "shell": {
                "badge": "致命: 栈溢出",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/kernel/debug/gc/vidmem"
                ],
                "proc": [
                  "~ /proc/self/maps"
                ]
              }
            }
          },
          {
            "label": "2/2 save_nbg_file",
            "activeNodeIdx": 1,
            "funcKey": "taop_c:ta_save_nbg_file",
            "hl": [
              14
            ],
            "note": "AST L934 调用点：把 12 算子重构成 User VXC 以便 vxGenerateNBG 落盘。",
            "modelState": {
              "vx_pipeline": {
                "mode": "taop",
                "litIdx": 3
              },
              "structs": [
                {
                  "structId": "vx_Kernel_info",
                  "highlightFields": [
                    "resource_name",
                    "kernel"
                  ]
                }
              ],
              "shell": {
                "badge": "save_nbg_file",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/kernel/debug/gc/idle"
                ],
                "proc": [
                  "+ /proc/self/fd/4"
                ]
              }
            }
          }
        ]
      },
      "ch_ta_addw": {
        "id": "ch_ta_addw",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层SDK调用方\n(tacocv 实证)",
          "headLabel": "H:tacocv",
          "triggerSteps": [
            {
              "lbl": "U1: ta_cv_image_add_weighted()",
              "loc": "libmm/tacocv/src/ta_cv_add_weighted.c:23",
              "desc": "实查 AST 调用点 libmm/tacocv/src/ta_cv_add_weighted.c:23"
            }
          ],
          "soLibs": [
            {
              "shortName": "libtacocv.so\nta_cv_add_weighted.c:23",
              "badge": "libtacocv.so (ta_cv_image_add_weighted@ta_cv_add_weighted.c:23)",
              "kind": "so",
              "loc": "libmm/tacocv/src/ta_cv_add_weighted.c:23"
            },
            {
              "shortName": "libvx.so\nta_add_weighted_vx() L2059",
              "badge": "libvx.so (ta_op/vx_common.c:2059)",
              "kind": "bridge",
              "loc": "ta_op/vx_common.c:2059"
            }
          ],
          "summary": "实查 packages/ 调用方: libmm/tacocv/src/ta_cv_add_weighted.c:23 ta_cv_image_add_weighted() → ta_add_weighted_vx()",
          "targetLabel": "ta_add_weighted_vx() @ ta_op/vx_common.c:2059"
        },
        "title": "tacocv add_weighted 调用链 (AST L2059→L2155): ta_add_weighted_vx → ta_save_nbg_file",
        "mounts": [
          "vx_pipeline",
          "array_table",
          "struct",
          "shell"
        ],
        "mountNames": [
          "UserspaceCallTree3D",
          "CrossLibLinkedList3D",
          "ChronoCallTree3D",
          "TaOpVxPipelineRack3D",
          "ArrayCuboidRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: ta_add_weighted_vx()",
            "funcKey": "taop_c:ta_add_weighted_vx",
            "line": "vx_common.c:2059",
            "sub": "ta_cv_add_weighted.c:23 调用\nGRAY8*3 越界 & NULL 解引用",
            "params": [
              {
                "name": "input_1",
                "type": "ta_avframe_t",
                "val": "ta_avframe_t",
                "structId": "ta_avframe"
              },
              {
                "name": "alpha",
                "type": "float",
                "val": "float"
              },
              {
                "name": "input_2",
                "type": "ta_avframe_t",
                "val": "ta_avframe_t",
                "structId": "ta_avframe"
              },
              {
                "name": "beta",
                "type": "float",
                "val": "float"
              },
              {
                "name": "output",
                "type": "ta_avframe_t",
                "val": "ta_avframe_t",
                "structId": "ta_avframe"
              },
              {
                "name": "gamma",
                "type": "float",
                "val": "float"
              }
            ]
          },
          {
            "fn": "B: ta_save_nbg_file()",
            "funcKey": "taop_c:ta_save_nbg_file",
            "line": "vx_common.c:14",
            "sub": "L2155: 缓存 NBG 模型",
            "params": [
              {
                "name": "graph",
                "type": "vx_graph",
                "val": "vx_graph"
              },
              {
                "name": "input_num",
                "type": "int",
                "val": "int"
              },
              {
                "name": "image_in",
                "type": "vx_image *",
                "val": "vx_image *"
              },
              {
                "name": "output_num",
                "type": "int",
                "val": "int"
              },
              {
                "name": "image_out",
                "type": "vx_image *",
                "val": "vx_image *"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/2 NULL+越界",
            "activeNodeIdx": 0,
            "funcKey": "taop_c:ta_add_weighted_vx",
            "hl": [
              2072
            ],
            "note": "GRAY8 错乘 3 步长越界，且 input_2_vx[0]=NULL 直接传给 create_add_weighted_node！",
            "modelState": {
              "vx_pipeline": {
                "mode": "taop",
                "litIdx": 1
              },
              "arrayTable": {
                "id": "addw_in",
                "accent": "amber",
                "hdrLabel": "input_2_vx[]",
                "typeName": "vx_image[4]",
                "rows": [
                  {
                    "idxLbl": "[0]",
                    "state": "del",
                    "label": "[0] = NULL !解引用风险"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "ta_avframe",
                  "highlightFields": [
                    "format",
                    "linesize[TA_AV_NUM_DATA_POINTERS]"
                  ]
                }
              ],
              "shell": {
                "badge": "致命: NULL 解引用",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/kernel/debug/gc/vidmem"
                ],
                "proc": [
                  "~ /proc/self/maps"
                ]
              }
            }
          },
          {
            "label": "2/2 save_nbg_file",
            "activeNodeIdx": 1,
            "funcKey": "taop_c:ta_save_nbg_file",
            "hl": [
              14
            ],
            "note": "AST L2155 调用 ta_save_nbg_file。",
            "modelState": {
              "vx_pipeline": {
                "mode": "taop",
                "litIdx": 3
              },
              "structs": [
                {
                  "structId": "vx_Kernel_info",
                  "highlightFields": [
                    "resource_name"
                  ]
                }
              ],
              "shell": {
                "badge": "save_nbg_file",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/kernel/debug/gc/idle"
                ],
                "proc": [
                  "+ /proc/self/fd/4"
                ]
              }
            }
          }
        ]
      },
      "ch_ta_orphan": {
        "id": "ch_ta_orphan",
        "origin": {
          "kind": "standalone",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "triggerSteps": [],
          "summary": "全仓检索无外部上层调用方 (0 AST callers)",
          "targetLabel": "0 AST callers"
        },
        "title": "0-caller 独立/遗留函数: ta_draw_rectangle_vx (空桩) · ta_draw_line_vx → swap_color",
        "mounts": [
          "vx_pipeline",
          "struct",
          "shell"
        ],
        "mountNames": [
          "ChronoCallTree3D",
          "TaOpVxPipelineRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: ta_draw_rectangle_vx()",
            "funcKey": "taop_c:ta_draw_rectangle_vx",
            "line": "vx_common.c:9",
            "sub": "0 callers · 空桩仅 return 0",
            "params": [
              {
                "name": "input",
                "type": "vx_uint8 *",
                "val": "vx_uint8 *"
              },
              {
                "name": "output",
                "type": "vx_uint8 *",
                "val": "vx_uint8 *"
              },
              {
                "name": "image_format",
                "type": "int",
                "val": "int"
              },
              {
                "name": "width",
                "type": "int",
                "val": "int"
              },
              {
                "name": "height",
                "type": "int",
                "val": "int"
              }
            ]
          },
          {
            "fn": "B: ta_draw_line_vx()",
            "funcKey": "taop_c:ta_draw_line_vx",
            "line": "vx_common.c:157",
            "sub": "0 callers in tacocv · L187→swap_color",
            "params": [
              {
                "name": "in_output",
                "type": "ta_avframe_t",
                "val": "ta_avframe_t",
                "structId": "ta_avframe"
              },
              {
                "name": "start_x",
                "type": "int",
                "val": "int"
              },
              {
                "name": "start_y",
                "type": "int",
                "val": "int"
              },
              {
                "name": "end_x",
                "type": "int",
                "val": "int"
              },
              {
                "name": "end_y",
                "type": "int",
                "val": "int"
              },
              {
                "name": "thick",
                "type": "int",
                "val": "int"
              },
              {
                "name": "width",
                "type": "int",
                "val": "int"
              },
              {
                "name": "height",
                "type": "int",
                "val": "int"
              },
              {
                "name": "color",
                "type": "vx_uint8 *",
                "val": "vx_uint8 *"
              },
              {
                "name": "image_format",
                "type": "int",
                "val": "int"
              }
            ]
          },
          {
            "fn": "C: swap_color()",
            "funcKey": "taop_c:swap_color",
            "line": "vx_common.c:151",
            "sub": "仅被 ta_draw_line_vx 调用",
            "params": [
              {
                "name": "r",
                "type": "unsigned char *",
                "val": "unsigned char *"
              },
              {
                "name": "b",
                "type": "unsigned char *",
                "val": "unsigned char *"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 1,
            "to": 2,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/3 draw_rect(空桩)",
            "activeNodeIdx": 0,
            "funcKey": "taop_c:ta_draw_rectangle_vx",
            "hl": [
              9
            ],
            "note": "全仓检索入度为 0，且函数体仅 return 0。",
            "modelState": {
              "vx_pipeline": {
                "mode": "taop",
                "litIdx": -1
              },
              "structs": [
                {
                  "structId": "ta_avframe",
                  "highlightFields": [
                    "width",
                    "height"
                  ]
                }
              ],
              "shell": {
                "badge": "∅ 0 AST callers",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/class/graphics_class/galcore/dev"
                ],
                "proc": [
                  "/proc/devices"
                ]
              }
            }
          },
          {
            "label": "2/3 draw_line",
            "activeNodeIdx": 1,
            "funcKey": "taop_c:ta_draw_line_vx",
            "hl": [
              187
            ],
            "note": "全仓无外部 callers；内部于 L187 调用 swap_color()。",
            "modelState": {
              "vx_pipeline": {
                "mode": "taop",
                "litIdx": 1
              },
              "structs": [
                {
                  "structId": "ta_avframe",
                  "highlightFields": [
                    "data[TA_AV_NUM_DATA_POINTERS]",
                    "format"
                  ]
                }
              ],
              "shell": {
                "badge": "draw_line 内部调用",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/class/graphics_class/galcore/dev"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/galcore"
                ]
              }
            }
          },
          {
            "label": "3/3 swap_color",
            "activeNodeIdx": 2,
            "funcKey": "taop_c:swap_color",
            "hl": [
              151
            ],
            "note": "交换颜色分量字节顺序。",
            "modelState": {
              "vx_pipeline": {
                "mode": "taop",
                "litIdx": 2
              },
              "structs": [
                {
                  "structId": "ta_avframe",
                  "highlightFields": [
                    "format"
                  ]
                }
              ],
              "shell": {
                "badge": "swap_color",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/class/graphics_class/galcore/dev"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/galcore"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "nbrun_c",
    "path": "asymmetric_quantized-u8/nbrun/main.c",
    "shortName": "nbrun/main.c",
    "obj": "nbrun",
    "prov": "added",
    "isKernel": false,
    "summary": "【✨ NBG 离线双核推理程序 · 全8函数 AST 实证】main() 本身即 OS 顶层入口（无更外层 App），依次扇出调用 CreateNeuralNetwork → VerifyGraph → pthread_create(vnn_ProcessGraph) → PostProcess → Release。",
    "outline": [
      {
        "fn": "main",
        "line": 225,
        "chainId": "ch_nbrun_dual",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "vnn_CreateNeuralNetwork",
        "line": 195,
        "chainId": "ch_nbrun_dual",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "vnn_VerifyGraph",
        "line": 88,
        "chainId": "ch_nbrun_dual",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "vnn_ProcessGraph",
        "line": 111,
        "chainId": "ch_nbrun_dual",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "vnn_PostProcessNeuralNetwork",
        "line": 61,
        "chainId": "ch_nbrun_dual",
        "beatIdx": 4,
        "kind": "hop"
      },
      {
        "fn": "vnn_ReleaseNeuralNetwork",
        "line": 49,
        "chainId": "ch_nbrun_dual",
        "beatIdx": 5,
        "kind": "hop"
      }
    ],
    "chains": {
      "ch_nbrun_dual": {
        "id": "ch_nbrun_dual",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "进程启动入口\n(OS execve → main)",
          "triggerSteps": [
            {
              "lbl": "OS: execve(\"./nbrun\")",
              "loc": "fs/exec.c"
            },
            {
              "lbl": "glibc: __libc_start_main",
              "loc": "crt1.o → main()"
            }
          ],
          "summary": "nbrun 本身即用户态顶层可执行程序 (./nbrun model.nb in.dat 2)，无更外层 App",
          "targetLabel": "OS execve → main()"
        },
        "title": "nbrun main() 扇出调用链 (AST 实证): main() 依次调用 CreateNN / VerifyGraph / pthread_create(ProcessGraph) / Post / Release",
        "mounts": [
          "vfs",
          "vx_pipeline",
          "array_table",
          "dispatch",
          "struct",
          "shell"
        ],
        "mountNames": [
          "KernelTriggerTree3D",
          "ChronoCallTree3D",
          "VfsTripleMatrix3D",
          "TaOpVxPipelineRack3D",
          "ArrayCuboidRack3D",
          "gckDEVICE_DispatchRack3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: main()",
            "funcKey": "nbrun_c:main",
            "line": "main.c:225",
            "sub": "进程入口 · 传末参数 2 起双核\n依次扇出调用 B/C/D/E/F",
            "params": [
              {
                "name": "argc",
                "type": "int",
                "val": "int"
              },
              {
                "name": "argv",
                "type": "char **",
                "val": "char **"
              }
            ]
          },
          {
            "fn": "B: CreateNeuralNetwork()",
            "funcKey": "nbrun_c:vnn_CreateNeuralNetwork",
            "line": "main.c:195",
            "sub": "L317: 加载单节点 VSI_NN_OP_NBG",
            "params": [
              {
                "name": "data_file_name",
                "type": "const char *",
                "val": "const char *"
              },
              {
                "name": "input",
                "type": "inout_param *",
                "val": "inout_param *"
              },
              {
                "name": "in_cnt",
                "type": "vx_int32",
                "val": "vx_int32"
              },
              {
                "name": "output",
                "type": "inout_param *",
                "val": "inout_param *"
              },
              {
                "name": "out_cnt",
                "type": "vx_int32",
                "val": "vx_int32"
              }
            ]
          },
          {
            "fn": "C: VerifyGraph()",
            "funcKey": "nbrun_c:vnn_VerifyGraph",
            "line": "main.c:88",
            "sub": "L336: Patch40bitVa 瞬完成",
            "params": [
              {
                "name": "graph",
                "type": "int *",
                "val": "int *"
              }
            ]
          },
          {
            "fn": "D: ProcessGraph()×2",
            "funcKey": "nbrun_c:vnn_ProcessGraph",
            "line": "main.c:111",
            "sub": "L344: pthread_create 双线程并发",
            "params": [
              {
                "name": "args",
                "type": "Args *",
                "val": "Args *"
              }
            ]
          },
          {
            "fn": "E: PostProcess()",
            "funcKey": "nbrun_c:vnn_PostProcessNeuralNetwork",
            "line": "main.c:61",
            "sub": "L365: 输出推理 Top-5",
            "params": [
              {
                "name": "graph",
                "type": "int *",
                "val": "int *"
              },
              {
                "name": "deviceIndex",
                "type": "uint32_t",
                "val": "uint32_t"
              }
            ]
          },
          {
            "fn": "F: Release()",
            "funcKey": "nbrun_c:vnn_ReleaseNeuralNetwork",
            "line": "main.c:49",
            "sub": "L378: 回收图与上下文",
            "params": [
              {
                "name": "graph",
                "type": "int *",
                "val": "int *"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct"
          },
          {
            "from": 0,
            "to": 3,
            "kind": "dispatch"
          },
          {
            "from": 0,
            "to": 4,
            "kind": "direct"
          },
          {
            "from": 0,
            "to": 5,
            "kind": "direct"
          }
        ],
        "beats": [
          {
            "label": "1/6 main(入参2)",
            "activeNodeIdx": 0,
            "funcKey": "nbrun_c:main",
            "hl": [
              302,
              344
            ],
            "note": "nbrun 本身是终端执行进程(OS execve->main)；不设 env 并传参 2 启动双 pthread，并依次扇出调 B..F。",
            "modelState": {
              "vfs": {
                "stage": "node_ready",
                "focusRow": "galcore",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ]
              },
              "vx_pipeline": {
                "mode": "nbrun",
                "litIdx": 0
              },
              "arrayTable": {
                "id": "threads",
                "accent": "violet",
                "hdrLabel": "pthread_t thread[2]",
                "typeName": "pthread_t[2]",
                "rows": [
                  {
                    "idxLbl": "[0]",
                    "state": "add",
                    "label": "[0] coreIndex=0 (npu1)"
                  },
                  {
                    "idxLbl": "[1]",
                    "state": "add",
                    "label": "[1] coreIndex=1 (npu2)"
                  }
                ]
              },
              "dispatch": {
                "slots": 4,
                "litIdx": 0
              },
              "structs": [
                {
                  "structId": "vsi_nn_graph",
                  "highlightFields": [
                    "ctx",
                    "g",
                    "nodes"
                  ]
                }
              ],
              "shell": {
                "badge": "main() 扇出起点",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/class/graphics_class/galcore/dev"
                ],
                "proc": [
                  "/proc/self/task/main"
                ]
              }
            }
          },
          {
            "label": "2/6 CreateNN",
            "activeNodeIdx": 1,
            "funcKey": "nbrun_c:vnn_CreateNeuralNetwork",
            "hl": [
              195
            ],
            "note": "AST main.c:317 调用：通过单节点 VSI_NN_OP_NBG 加载 .nb（对比老路 123 节点 4652 行）。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "galcore",
                "priv": "NBG 1-node",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ],
                "litFile": true
              },
              "vx_pipeline": {
                "mode": "nbrun",
                "litIdx": 1
              },
              "dispatch": {
                "slots": 4,
                "litIdx": 1
              },
              "structs": [
                {
                  "structId": "vsi_nn_graph",
                  "highlightFields": [
                    "tensors",
                    "nodes",
                    "node_table"
                  ]
                }
              ],
              "shell": {
                "badge": "仅 1 个 NBG 节点",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "~ /sys/kernel/debug/gc/vidmem"
                ],
                "proc": [
                  "+ /proc/self/fd/3 -> /dev/galcore",
                  "+ /proc/self/fd/4"
                ]
              }
            }
          },
          {
            "label": "3/6 VerifyGraph",
            "activeNodeIdx": 2,
            "funcKey": "nbrun_c:vnn_VerifyGraph",
            "hl": [
              88
            ],
            "note": "AST main.c:336 调用：仅执行 Patch40bitVa 重定位 32VA cmd + 40VA weight（毫秒级，对比老路 14.58s）。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "galcore",
                "priv": "40VA重定位",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ]
              },
              "vx_pipeline": {
                "mode": "nbrun",
                "litIdx": 2
              },
              "dispatch": {
                "slots": 4,
                "litIdx": 2
              },
              "structs": [
                {
                  "structId": "vsi_nn_graph",
                  "highlightFields": [
                    "g",
                    "tensors",
                    "tensor_num"
                  ]
                }
              ],
              "shell": {
                "badge": "Patch40bitVa完成",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/mmu"
                ],
                "proc": [
                  "+ /proc/self/maps"
                ]
              }
            }
          },
          {
            "label": "4/6 pthread Process",
            "activeNodeIdx": 3,
            "funcKey": "nbrun_c:vnn_ProcessGraph",
            "hl": [
              111
            ],
            "note": "AST main.c:344 通过 pthread_create 启动两路并发：分别向 coreIndex=0(npu1) 与 coreIndex=1(npu2) 提交 ioctl(30000)。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "galcore",
                "priv": "core 0 || 1",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ],
                "litFile": true
              },
              "vx_pipeline": {
                "mode": "nbrun",
                "litIdx": 3
              },
              "arrayTable": {
                "id": "threads",
                "accent": "emerald",
                "hdrLabel": "pthread_t thread[2]",
                "typeName": "pthread_t[2]",
                "rows": [
                  {
                    "idxLbl": "[0]",
                    "state": "add",
                    "label": "[0] RUNNING npu1"
                  },
                  {
                    "idxLbl": "[1]",
                    "state": "add",
                    "label": "[1] RUNNING npu2"
                  }
                ]
              },
              "dispatch": {
                "slots": 4,
                "litIdx": 3
              },
              "structs": [
                {
                  "structId": "gcsHAL_INTERFACE",
                  "highlightFields": [
                    "command",
                    "coreIndex",
                    "commitMutex"
                  ]
                }
              ],
              "shell": {
                "badge": "双核并发执行",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "+ /sys/kernel/debug/gc/idle"
                ],
                "proc": [
                  "+ /proc/interrupts",
                  "+ /proc/self/task/thread0",
                  "+ /proc/self/task/thread1"
                ]
              }
            }
          },
          {
            "label": "5/6 PostProcess",
            "activeNodeIdx": 4,
            "funcKey": "nbrun_c:vnn_PostProcessNeuralNetwork",
            "hl": [
              61
            ],
            "note": "AST main.c:365 调用：pthread_join 汇合后打印双核推理结果。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "galcore",
                "priv": "后处理",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true
                  }
                ]
              },
              "vx_pipeline": {
                "mode": "nbrun",
                "litIdx": 3
              },
              "dispatch": {
                "slots": 4,
                "litIdx": 3
              },
              "structs": [
                {
                  "structId": "vsi_nn_graph",
                  "highlightFields": [
                    "tensors",
                    "tensor_table"
                  ]
                }
              ],
              "shell": {
                "badge": "输出结果",
                "badgeCls": "",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "/sys/kernel/debug/gc/idle"
                ],
                "proc": [
                  "/proc/self/fd/1"
                ]
              }
            }
          },
          {
            "label": "6/6 Release",
            "activeNodeIdx": 5,
            "funcKey": "nbrun_c:vnn_ReleaseNeuralNetwork",
            "hl": [
              49
            ],
            "note": "AST main.c:378 调用：释放 NBG 图与 OpenVX Context 并关闭句柄。",
            "modelState": {
              "vfs": {
                "stage": "deleted",
                "focusRow": "galcore",
                "fopsLabel": "&driver_fops",
                "rows": [
                  {
                    "key": "galcore",
                    "path": "/dev/galcore",
                    "rdev": "199:0",
                    "active": false,
                    "present": true
                  }
                ]
              },
              "vx_pipeline": {
                "mode": "nbrun",
                "litIdx": -1
              },
              "dispatch": {
                "slots": 4,
                "litIdx": -1
              },
              "structs": [
                {
                  "structId": "vsi_nn_graph",
                  "highlightFields": [
                    "ctx",
                    "g"
                  ]
                }
              ],
              "shell": {
                "badge": "释放退出",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/galcore (199:0)"
                ],
                "sys": [
                  "- /sys/kernel/debug/gc/vidmem"
                ],
                "proc": [
                  "- /proc/self/fd/3 -> /dev/galcore"
                ]
              }
            }
          }
        ]
      }
    }
  }
];
