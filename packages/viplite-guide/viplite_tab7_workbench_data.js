// Auto-generated Viplite Tab 7 Explorer + AST Outline + M14-M16 1:1 Code-Graph chains
window.TAB7_DEFAULT_CHAIN_MAP = {
  vipcore_device_c: 'ch_construct', tps_platform_c: 'ch_dts', vip_drv_interface_c: 'ch_wrap_fd',
  task_parallel_sync_c: 'ch_tcb_dispatch', vip_drv_mmu_c: 'ch_mmu_map', vip_hal_os_c: 'ch_hal_bridge',
  nbg_lk_c: 'ch_nbg_flow', vip_llm_cc: 'ch_llm_engine'
};
window.TAB7_PURE_DIR_HEADERS = ['/dev/vipcore/', '/sys/class/vipcore_class/', '/sys/kernel/debug/viplite/', '/sys/kernel/debug/viplite/dev0/'];
window.TAB7_CALLER_RESOLVER = function(fileObj, chain, activeFk) {
  const srcRec = (activeFk && window.TAB7_FUNC_SOURCES && window.TAB7_FUNC_SOURCES[activeFk]) || null;
  const beatFks = new Set(((chain && chain.beats) || []).map(b => b.funcKey).filter(Boolean));
  if (srcRec && srcRec.origin && !beatFks.has(activeFk)) return srcRec.origin;
  if (chain && chain.origin) return chain.origin;
  if (srcRec && srcRec.origin) return srcRec.origin;
  return { kind: 'standalone', hasUserspaceApp: false, hasSoChain: false, triggerSteps: [], summary: '0 AST callers' };
};
window.TAB7_WORKBENCH_FILES = [
  {
    "id": "vipcore_device_c",
    "path": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
    "shortName": "vip_drv_vipcore_device.c",
    "title": "vip_drv_vipcore_device.c",
    "name": "vip_drv_vipcore_device.c",
    "badge": "VFS / M199 入口",
    "pkg": "vip_drv",
    "prov": "modified",
    "isKernel": true,
    "lang": "c",
    "desc": "默认 drvType=0: register_chrdev(199,\"vipcore\",&file_operations) + class_create + LOOP_PHY_DEV_START device_create + debugfs/dev0。",
    "mounts": [
      "vfs",
      "cdev_map",
      "procfs_sys",
      "struct",
      "shell"
    ],
    "outline": [
      {
        "fn": "drv_open",
        "line": 201,
        "chainId": "ch_ioctl",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "drv_release",
        "line": 225,
        "chainId": "ch_ioctl",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "drv_ioctl",
        "line": 240,
        "chainId": "ch_ioctl",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "drv_compat_ioctl",
        "line": 322,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_create_chrdev",
        "line": 367,
        "chainId": "ch_construct",
        "beatIdx": 3,
        "kind": "chain"
      },
      {
        "fn": "vipdrv_destroy_chrdev",
        "line": 405,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_create_miscdev",
        "line": 422,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_destroy_miscdev",
        "line": 437,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_register_chrdev",
        "line": 444,
        "chainId": "ch_construct",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "vipdrv_unregister_chrdev",
        "line": 463,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_create_class",
        "line": 474,
        "chainId": "ch_construct",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "vipdrv_destroy_class",
        "line": 498,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_irq_handler",
        "line": 513,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "irq_flexa_dma_handler",
        "line": 619,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_prepare_irq",
        "line": 683,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_unprepare_irq",
        "line": 774,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_prepare_register",
        "line": 808,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_unprepare_register",
        "line": 823,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_mem_get_deviceVis",
        "line": 829,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_heap_overlap_check",
        "line": 857,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_prepare_video_memory",
        "line": 887,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_unprepare_video_memory",
        "line": 986,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_show_params",
        "line": 1018,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_disable_internel_clock",
        "line": 1163,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_init_logical_device",
        "line": 1191,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_uninit_logical_device",
        "line": 1262,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_prepare_logical_device_info",
        "line": 1274,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_unprepare_logical_device_info",
        "line": 1331,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_construct_device",
        "line": 1341,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "drv_destroy_device",
        "line": 1492,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_get_phy_device",
        "line": 1541,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_get_logi_device",
        "line": 1555,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_platform_device_register",
        "line": 1571,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "drv_platform_device_unregister",
        "line": 1600,
        "chainId": "ch_construct",
        "beatIdx": 0,
        "kind": "single"
      }
    ],
    "chains": {
      "ch_construct": {
        "id": "ch_construct",
        "title": "drv_construct_device → vipdrv_register_chrdev(199) → vipdrv_create_class → vipdrv_create_chrdev",
        "origin": {
          "kind": "kernel_bus_probe",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "总线匹配触发\n(module_init→probe)",
          "summary": "module_init(module_drv_init) → platform_probe → drv_init → drv_construct_device (纯内核路径 · 0 App)",
          "triggerSteps": [
            {
              "lbl": "K1: module_drv_init()",
              "depth": 0,
              "loc": "vip_drv_vipcore_driver.c:780,814",
              "desc": "module_init 注册 vipdrv_platform_driver (尚无 App 调用)。"
            },
            {
              "lbl": "K2: vipdrv_platform_probe",
              "depth": 1,
              "loc": "vip_drv_vipcore_driver.c:673,692",
              "desc": "DTS \"tps,npu\" 匹配触发 drv_init() → 调用 drv_construct_device()。"
            }
          ],
          "targetLabel": "probe → drv_construct_device() (内核自建 /dev/vipcore)"
        },
        "mounts": [
          "vfs",
          "cdev_map",
          "procfs_sys",
          "struct",
          "shell"
        ],
        "mountNames": [
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D (M199)",
          "ProcSysFsTree3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: drv_construct_device",
            "funcKey": "vipcore_device_c:drv_construct_device",
            "line": "vip_drv_vipcore_device.c:1341",
            "sub": "LOOP_PHY_DEV_START 进入设备构建 (drvType=0, major=199)",
            "params": [
              {
                "name": "vipdrv_vipcore_device_t",
                "type": "struct",
                "val": "LOOP_PHY_DEV_START 进入设备构建 (drvType=0, major=199)",
                "structId": "vipdrv_vipcore_device_t"
              }
            ]
          },
          {
            "fn": "B: vipdrv_register_chrdev",
            "funcKey": "vipcore_device_c:vipdrv_register_chrdev",
            "line": "vip_drv_vipcore_device.c:444",
            "sub": "register_chrdev(199, \"vipcore\", &file_operations)",
            "params": [
              {
                "name": "file_operations",
                "type": "struct",
                "val": "register_chrdev(199, \"vipcore\", &file_operations)",
                "structId": "file_operations"
              }
            ]
          },
          {
            "fn": "C: vipdrv_create_class",
            "funcKey": "vipcore_device_c:vipdrv_create_class",
            "line": "vip_drv_vipcore_device.c:474",
            "sub": "class_create(\"vipcore_class\") + devnode(0666)",
            "params": [
              {
                "name": "vipdrv_vipcore_device_t",
                "type": "struct",
                "val": "class_create(\"vipcore_class\") + devnode(0666)",
                "structId": "vipdrv_vipcore_device_t"
              }
            ]
          },
          {
            "fn": "D: vipdrv_create_chrdev",
            "funcKey": "vipcore_device_c:vipdrv_create_chrdev",
            "line": "vip_drv_vipcore_device.c:367",
            "sub": "device_create(199:0) → /dev/vipcore + debugfs/dev0/",
            "params": [
              {
                "name": "inode",
                "type": "struct",
                "val": "device_create(199:0) → /dev/vipcore + debugfs/dev0/",
                "structId": "inode"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "LOOP_PHY_DEV_START 进入设备构建 (drvType=0, major=199)"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "register_chrdev(199, \"vipcore\", &file_operations)"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "direct",
            "label": "class_create(\"vipcore_class\") + devnode(0666)"
          }
        ],
        "beats": [
          {
            "label": "1/4 A:drv_construct_devi",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "vipcore_device_c:drv_construct_device",
            "focusBay": "struct",
            "objects": [
              {
                "op": "?",
                "cat": "CFG",
                "name": "drvType=0 major=199",
                "detail": "vip_drv_vipcore_device.c:1357 检查 drvType"
              }
            ],
            "hl": [
              1341,
              1345
            ],
            "note": "在 platform_probe 阶段由 drv_init() 调用；遍历 phy_dev_cnt 物理设备，此时 probes[199] 与 /dev 均未建。",
            "modelState": {
              "cdev": {
                "mode": "none",
                "major": 199,
                "name": "vipcore",
                "lit": null,
                "barLabel": "M199: &file_operations\n[vipcore 0..255 共享]",
                "barTitle": "M199: register_chrdev(199, \"vipcore\", &file_operations)",
                "barDesc": "vip_drv_vipcore_device.c:449 调用 register_chrdev()，向 probes[199] 插入一整条 range=256 的共享横条（非多柱 alloc_chrdev_region）。",
                "barLoc": "vip_drv_vipcore_device.c:449 · fs/char_dev.c:285",
                "baselines": [
                  {
                    "major": 10,
                    "y": 1.05,
                    "col": 959977,
                    "dim": true,
                    "lbl": "M10: &misc_fops\n[drvType=1 可选]",
                    "title": "M10: MISC_MAJOR (vipmisc_device 仅 drvType=1 启用)",
                    "desc": "vip_drv_vipcore_device.c:429 仅在 insmod 参数 drvType=1 时调用 misc_register(&vipmisc_device)；默认 drvType=0 走上方 M199 共享横条。",
                    "loc": "vip_drv_vipcore_device.c:429"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "vipdrv_vipcore_device_t",
                  "highlightFields": [
                    "phy_dev_cnt",
                    "registered"
                  ],
                  "overrides": {
                    "registered": "0 (尚未注册 chrdev)"
                  }
                }
              ],
              "shell": {
                "badge": "probes[199] 待注册",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/"
                ],
                "sys": [
                  "/sys/class/"
                ],
                "proc": [
                  "/proc/devices"
                ]
              }
            },
            "mounts": [
              "cdev_map",
              "struct",
              "shell"
            ]
          },
          {
            "label": "2/4 B:vipdrv_register_ch",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "vipcore_device_c:vipdrv_register_chrdev",
            "focusBay": "cdev_map",
            "objects": [
              {
                "op": "+",
                "cat": "CDEV",
                "name": "probes[199] r=256 条",
                "detail": "register_chrdev(199, \"vipcore\", &file_operations) at L449"
              },
              {
                "op": "+",
                "cat": "PROC",
                "name": "/proc/devices: 199 vipcore",
                "detail": "登记字符主设备号 199"
              }
            ],
            "hl": [
              444,
              448
            ],
            "note": "向 chrdevs[199] 与 cdev_map->probes[199] 插入一整段 range=256 的共享横条并挂 &file_operations（此时仍无 /dev 节点）。",
            "modelState": {
              "cdev": {
                "mode": "shared",
                "major": 199,
                "name": "vipcore",
                "lit": "pillar0",
                "barLabel": "M199: &file_operations\n[vipcore 0..255 共享 ★]",
                "barTitle": "M199: register_chrdev(199, \"vipcore\", &file_operations)",
                "barDesc": "vip_drv_vipcore_device.c:449 调用 register_chrdev()，向 probes[199] 插入一整条 range=256 的共享横条（非多柱 alloc_chrdev_region）。",
                "barLoc": "vip_drv_vipcore_device.c:449 · fs/char_dev.c:285",
                "baselines": [
                  {
                    "major": 10,
                    "y": 1.05,
                    "col": 959977,
                    "dim": true,
                    "lbl": "M10: &misc_fops\n[drvType=1 可选]",
                    "title": "M10: MISC_MAJOR (vipmisc_device 仅 drvType=1 启用)",
                    "desc": "vip_drv_vipcore_device.c:429 仅在 insmod 参数 drvType=1 时调用 misc_register(&vipmisc_device)；默认 drvType=0 走上方 M199 共享横条。",
                    "loc": "vip_drv_vipcore_device.c:429"
                  }
                ]
              },
              "procfs": {
                "hdrLabel": "/proc/devices 已登记 · 仍无 /dev",
                "nodes": [
                  {
                    "kind": "file",
                    "lit": true,
                    "label": "/proc/devices\n199 vipcore ★"
                  },
                  {
                    "kind": "pending",
                    "label": "/sys/class/vipcore_class\n(待创建)"
                  },
                  {
                    "kind": "pending",
                    "label": "/dev/vipcore\n(待创建)"
                  }
                ],
                "links": [
                  [
                    0,
                    1,
                    "link"
                  ]
                ]
              },
              "structs": [
                {
                  "structId": "vipdrv_vipcore_device_t",
                  "highlightFields": [
                    "registered",
                    "phy_dev_cnt"
                  ],
                  "overrides": {
                    "registered": "1 (probes[199] r=256 ★)"
                  }
                }
              ],
              "shell": {
                "badge": "register_chrdev(199)",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/"
                ],
                "sys": [
                  "/sys/class/"
                ],
                "proc": [
                  "+ /proc/devices (199 vipcore)"
                ]
              }
            },
            "mounts": [
              "cdev_map",
              "procfs_sys",
              "struct",
              "shell"
            ]
          },
          {
            "label": "3/4 C:vipdrv_create_clas",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 2,
            "funcKey": "vipcore_device_c:vipdrv_create_class",
            "focusBay": "procfs",
            "objects": [
              {
                "op": "+",
                "cat": "SYSFS",
                "name": "/sys/class/vipcore_class/",
                "detail": "class_create(THIS_MODULE, CLASS_NAME)"
              },
              {
                "op": "~",
                "cat": "PERM",
                "name": "vip_devnode: *mode = 0666",
                "detail": "vip_drv_vipcore_device.c:340 赋读写权限"
              }
            ],
            "hl": [
              474,
              478
            ],
            "note": "在 sysfs 建立空类目录 /sys/class/vipcore_class/ 并绑定 vip_devnode() 赋权 0666。",
            "modelState": {
              "vfs": {
                "stage": "class_only",
                "classOnlyText": "vipcore_class 空类已建\n(仍无 /dev/vipcore!)"
              },
              "cdev": {
                "mode": "shared",
                "major": 199,
                "name": "vipcore",
                "lit": null,
                "barLabel": "M199: &file_operations\n[vipcore 0..255 共享]",
                "barTitle": "M199: register_chrdev(199, \"vipcore\", &file_operations)",
                "barDesc": "vip_drv_vipcore_device.c:449 调用 register_chrdev()，向 probes[199] 插入一整条 range=256 的共享横条（非多柱 alloc_chrdev_region）。",
                "barLoc": "vip_drv_vipcore_device.c:449 · fs/char_dev.c:285",
                "baselines": [
                  {
                    "major": 10,
                    "y": 1.05,
                    "col": 959977,
                    "dim": true,
                    "lbl": "M10: &misc_fops\n[drvType=1 可选]",
                    "title": "M10: MISC_MAJOR (vipmisc_device 仅 drvType=1 启用)",
                    "desc": "vip_drv_vipcore_device.c:429 仅在 insmod 参数 drvType=1 时调用 misc_register(&vipmisc_device)；默认 drvType=0 走上方 M199 共享横条。",
                    "loc": "vip_drv_vipcore_device.c:429"
                  }
                ]
              },
              "procfs": {
                "hdrLabel": "sysfs 类建完 · 准备 device_create",
                "nodes": [
                  {
                    "kind": "dir",
                    "lit": true,
                    "label": "/sys/class/\nvipcore_class ★"
                  },
                  {
                    "kind": "file",
                    "label": "/proc/devices\n199 vipcore"
                  },
                  {
                    "kind": "pending",
                    "label": "/dev/vipcore\n(下步create)"
                  }
                ],
                "links": [
                  [
                    0,
                    2,
                    "link"
                  ]
                ]
              },
              "structs": [
                {
                  "structId": "vipdrv_vipcore_device_t",
                  "highlightFields": [
                    "class"
                  ],
                  "overrides": {
                    "class": "class_create(\"vipcore_class\") ★"
                  }
                }
              ],
              "shell": {
                "badge": "class_create(vipcore_class)",
                "badgeCls": "diff-add",
                "dev": [
                  "/dev/"
                ],
                "sys": [
                  "+ /sys/class/vipcore_class/"
                ],
                "proc": [
                  "/proc/devices (199 vipcore)"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "procfs_sys",
              "struct",
              "shell"
            ]
          },
          {
            "label": "4/4 D:vipdrv_create_chrd",
            "activeNodeIdx": 3,
            "activeEdgeIdx": 3,
            "funcKey": "vipcore_device_c:vipdrv_create_chrdev",
            "focusBay": "vfs",
            "objects": [
              {
                "op": "+",
                "cat": "DEV",
                "name": "/dev/vipcore [199:0]",
                "detail": "device_create(vipcore_class, ..., MKDEV(199,0))"
              },
              {
                "op": "+",
                "cat": "SYSFS",
                "name": "/sys/dev/char/199:0",
                "detail": "sysfs 符号链接指回 platform 设备"
              },
              {
                "op": "+",
                "cat": "DBGFS",
                "name": "/sys/kernel/debug/viplite/dev0/",
                "detail": "vip_drv_os_debug.c:2564 创建 dev0 调试树"
              }
            ],
            "hl": [
              367,
              371
            ],
            "note": "device_create() 唤醒 devtmpfsd 创建 /dev/vipcore [199:0] (inode i_fop=&def_chr_fops)，同时初始化 debugfs dev0/。",
            "modelState": {
              "vfs": {
                "stage": "created",
                "focusRow": "vipcore",
                "priv": "kdriver",
                "fopsLabel": "&def_chr_fops\n(未open)",
                "loc": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
                "rows": [
                  {
                    "key": "vipcore",
                    "path": "/dev/\nvipcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true,
                    "fopsLabel": "&file_operations"
                  }
                ]
              },
              "cdev": {
                "mode": "shared",
                "major": 199,
                "name": "vipcore",
                "lit": "pillar0",
                "barLabel": "M199: vipcore[199:0]\n&file_operations 共享",
                "barTitle": "M199: register_chrdev(199, \"vipcore\", &file_operations)",
                "barDesc": "vip_drv_vipcore_device.c:449 调用 register_chrdev()，向 probes[199] 插入一整条 range=256 的共享横条（非多柱 alloc_chrdev_region）。",
                "barLoc": "vip_drv_vipcore_device.c:449 · fs/char_dev.c:285",
                "baselines": [
                  {
                    "major": 10,
                    "y": 1.05,
                    "col": 959977,
                    "dim": true,
                    "lbl": "M10: &misc_fops\n[drvType=1 可选]",
                    "title": "M10: MISC_MAJOR (vipmisc_device 仅 drvType=1 启用)",
                    "desc": "vip_drv_vipcore_device.c:429 仅在 insmod 参数 drvType=1 时调用 misc_register(&vipmisc_device)；默认 drvType=0 走上方 M199 共享横条。",
                    "loc": "vip_drv_vipcore_device.c:429"
                  }
                ]
              },
              "procfs": {
                "hdrLabel": "VFS / sysfs / debugfs 节点树",
                "nodes": [
                  {
                    "kind": "dev",
                    "lit": true,
                    "label": "/dev/vipcore ★\n[199:0] 0666"
                  },
                  {
                    "kind": "dir",
                    "label": "/sys/class/\nvipcore_class"
                  },
                  {
                    "kind": "link",
                    "label": "/sys/dev/char/199:0\n→ platform"
                  },
                  {
                    "kind": "dir",
                    "lit": true,
                    "label": "/sys/kernel/debug/\nviplite/dev0/*"
                  }
                ],
                "links": [
                  [
                    1,
                    0,
                    "link"
                  ],
                  [
                    2,
                    0,
                    "symlink"
                  ]
                ]
              },
              "structs": [
                {
                  "structId": "vipdrv_vipcore_device_t",
                  "highlightFields": [
                    "phy_dev",
                    "class"
                  ],
                  "overrides": {
                    "phy_dev": "device_create(199:0) → /dev/vipcore ★"
                  }
                }
              ],
              "shell": {
                "badge": "S1 device_create(199:0)",
                "badgeCls": "diff-add",
                "dev": [
                  "+ /dev/vipcore [199:0] (0666)"
                ],
                "sys": [
                  "+ /sys/class/vipcore_class/vipcore -> ../../devices/platform/npu/vipcore_class/vipcore",
                  "+ /sys/dev/char/199:0 -> ../../devices/platform/npu/vipcore_class/vipcore",
                  "+ /sys/kernel/debug/viplite/dev0/vip_info",
                  "+ /sys/kernel/debug/viplite/dev0/mem_mapping",
                  "+ /sys/kernel/debug/viplite/dev0/core_loading"
                ],
                "proc": [
                  "/proc/devices (199 vipcore)"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "procfs_sys",
              "struct",
              "shell"
            ]
          }
        ]
      },
      "ch_ioctl": {
        "id": "ch_ioctl",
        "title": "drv_open → drv_ioctl(VIPDRV_IOCTL) → drv_release (真实用户态系统调用链)",
        "origin": {
          "kind": "userspace_to_kernel",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headLabel": "H:vpm_run / CV",
          "summary": "vpm_run / model-hub → libta_runtime.so → libNBGlinker.so → libVIPhal.so → /dev/vipcore [199:0]",
          "triggerSteps": [
            {
              "lbl": "U1: vpm_run / model-hub",
              "depth": 0,
              "loc": "vpm_run/vpm_run.c · model-hub/src/hal/ea65xx_runtime.cpp:56",
              "desc": "用户态推理程序发起 open(\"/dev/vipcore\") + VIPDRV_IOCTL。"
            },
            {
              "lbl": "U2: viphal_os_init/call_drv",
              "depth": 1,
              "loc": "vip_hal/src/os/linux/vip_hal_os.c:78,229",
              "desc": "libVIPhal.so 通过 syscall 进入 file_operations 槽位。"
            }
          ],
          "soLibs": [
            {
              "shortName": "libta_runtime.so\nCV 推理封装",
              "kind": "so",
              "loc": "ta-runtime/src/ta-runtime-api.c",
              "desc": "调用 vip_init / vip_create_network / vip_run_network"
            },
            {
              "shortName": "libNBGlinker.so\nnbg_lk.c",
              "kind": "so",
              "loc": "nbg_linker/nbg_lk.c",
              "desc": "向 libVIPhal 提交硬件指令与内存操作"
            },
            {
              "shortName": "libVIPhal.so\nvip_hal_os.c",
              "kind": "bridge",
              "loc": "vip_hal/src/os/linux/vip_hal_os.c:78,229",
              "desc": "唯一打开 /dev/vipcore 并发起 ioctl 的用户态库"
            }
          ],
          "targetLabel": "open(\"/dev/vipcore\") + ioctl(VIPDRV_IOCTL) + close(fd)"
        },
        "mounts": [
          "vfs",
          "cdev_map",
          "procfs_sys",
          "struct",
          "shell"
        ],
        "mountNames": [
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D (M199)",
          "ProcSysFsTree3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: drv_open",
            "funcKey": "vipcore_device_c:drv_open",
            "line": "vip_drv_vipcore_device.c:201",
            "sub": "libVIPhal open() → replace_fops(&file_operations)",
            "params": [
              {
                "name": "file",
                "type": "struct",
                "val": "libVIPhal open() → replace_fops(&file_operations)",
                "structId": "file"
              }
            ]
          },
          {
            "fn": "B: drv_ioctl",
            "funcKey": "vipcore_device_c:drv_ioctl",
            "line": "vip_drv_vipcore_device.c:240",
            "sub": "copy_from_user(ioctl_data) → vipdrv_interface_call(28路)",
            "params": [
              {
                "name": "ioctl_data",
                "type": "struct",
                "val": "copy_from_user(ioctl_data) → vipdrv_interface_call(28路)",
                "structId": "ioctl_data"
              }
            ]
          },
          {
            "fn": "C: drv_release",
            "funcKey": "vipcore_device_c:drv_release",
            "line": "vip_drv_vipcore_device.c:225",
            "sub": "close(fd) → open_device_count-- → vipdrv_destroy()",
            "params": [
              {
                "name": "file",
                "type": "struct",
                "val": "close(fd) → open_device_count-- → vipdrv_destroy()",
                "structId": "file"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "libVIPhal open() → replace_fops(&file_operations)"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "copy_from_user(ioctl_data) → vipdrv_interface_call(28路)"
          }
        ],
        "beats": [
          {
            "label": "1/3 A:drv_open",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "vipcore_device_c:drv_open",
            "focusBay": "vfs",
            "objects": [
              {
                "op": "+",
                "cat": "FD",
                "name": "struct file#1 (fd=3)",
                "detail": "replace_fops(file, &file_operations)"
              },
              {
                "op": "~",
                "cat": "DRV",
                "name": "open_device_count++",
                "detail": "file->private_data = kdriver"
              }
            ],
            "hl": [
              201,
              205
            ],
            "note": "chrdev_open() 按 probes[199] 完成换表，进入 drv_open 递增 open_device_count 并设 file->private_data。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "vipcore",
                "priv": "kdriver",
                "fopsLabel": "&file_operations\n[priv=kdriver]",
                "loc": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
                "rows": [
                  {
                    "key": "vipcore",
                    "path": "/dev/\nvipcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true,
                    "fopsLabel": "&file_operations"
                  }
                ]
              },
              "cdev": {
                "mode": "shared",
                "major": 199,
                "name": "vipcore",
                "lit": "pillar0",
                "barLabel": "M199: ★open命中\n&file_operations",
                "barTitle": "M199: register_chrdev(199, \"vipcore\", &file_operations)",
                "barDesc": "vip_drv_vipcore_device.c:449 调用 register_chrdev()，向 probes[199] 插入一整条 range=256 的共享横条（非多柱 alloc_chrdev_region）。",
                "barLoc": "vip_drv_vipcore_device.c:449 · fs/char_dev.c:285",
                "baselines": [
                  {
                    "major": 10,
                    "y": 1.05,
                    "col": 959977,
                    "dim": true,
                    "lbl": "M10: &misc_fops\n[drvType=1 可选]",
                    "title": "M10: MISC_MAJOR (vipmisc_device 仅 drvType=1 启用)",
                    "desc": "vip_drv_vipcore_device.c:429 仅在 insmod 参数 drvType=1 时调用 misc_register(&vipmisc_device)；默认 drvType=0 走上方 M199 共享横条。",
                    "loc": "vip_drv_vipcore_device.c:429"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op",
                    "private_data"
                  ],
                  "overrides": {
                    "f_op": "&file_operations [probes[199]] ★",
                    "private_data": "kdriver"
                  },
                  "runtimeDeps": {
                    "f_op": {
                      "structId": "file_operations",
                      "badge": "file_operations",
                      "highlightFields": [
                        "open",
                        "unlocked_ioctl"
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "S2 open /dev/vipcore",
                "badgeCls": "diff-mod",
                "dev": [
                  "~ /dev/vipcore [199:0]"
                ],
                "sys": [
                  "/sys/kernel/debug/viplite/dev0/mem_mapping"
                ],
                "proc": [
                  "+ /proc/self/fd/3 -> /dev/vipcore"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "struct",
              "shell"
            ]
          },
          {
            "label": "2/3 B:drv_ioctl",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "vipcore_device_c:drv_ioctl",
            "focusBay": "xarray",
            "objects": [
              {
                "op": "?",
                "cat": "IOCTL",
                "name": "copy_from_user(ioctl_data)",
                "detail": "command / error / bytes / buffer (vip_drv_os.h:61)"
              },
              {
                "op": "~",
                "cat": "DISP",
                "name": "switch(command) 28路",
                "detail": "分发至 ALLOC / WRAP_FD / LOCK_VA / SUBMIT_TASK"
              },
              {
                "op": "~",
                "cat": "RET",
                "name": "copy_to_user 返回 status",
                "detail": "将结果写回用户态 buffer"
              }
            ],
            "hl": [
              240,
              244
            ],
            "note": "从用户态拷贝 command + bytes + buffer 并经纯 C switch(command) 路由至 28 条有效命令。",
            "modelState": {
              "cdev": {
                "mode": "shared",
                "major": 199,
                "name": "vipcore",
                "lit": "pillar0",
                "barLabel": "M199 → drv_ioctl()\nVIPDRV_IOCTL=30000",
                "barTitle": "M199: register_chrdev(199, \"vipcore\", &file_operations)",
                "barDesc": "vip_drv_vipcore_device.c:449 调用 register_chrdev()，向 probes[199] 插入一整条 range=256 的共享横条（非多柱 alloc_chrdev_region）。",
                "barLoc": "vip_drv_vipcore_device.c:449 · fs/char_dev.c:285",
                "baselines": [
                  {
                    "major": 10,
                    "y": 1.05,
                    "col": 959977,
                    "dim": true,
                    "lbl": "M10: &misc_fops\n[drvType=1 可选]",
                    "title": "M10: MISC_MAJOR (vipmisc_device 仅 drvType=1 启用)",
                    "desc": "vip_drv_vipcore_device.c:429 仅在 insmod 参数 drvType=1 时调用 misc_register(&vipmisc_device)；默认 drvType=0 走上方 M199 共享横条。",
                    "loc": "vip_drv_vipcore_device.c:429"
                  }
                ]
              },
              "xa": {
                "hdrLabel": "vipdrv_interface_call()\nswitch(command) (28路)",
                "title": "vipdrv_interface_call() 纯 C switch(command) 路由表",
                "desc": "严格按源码 vip_drv_interface.c:1194 switch(command) 分发，共 28 条有效 IOCTL。",
                "loc": "vip_drv/src/vip_drv_interface.c:1194-1315",
                "slots": 4,
                "litIdx": 2,
                "opsNames": [
                  "case 0..5: INIT/SUBMIT",
                  "case 6..12: ALLOC/FREE",
                  "case 18: WRAP_USER_FD ★",
                  "case 20..33: LOCK_VA"
                ]
              },
              "structs": [
                {
                  "structId": "ioctl_data",
                  "highlightFields": [
                    "command",
                    "bytes",
                    "buffer"
                  ],
                  "overrides": {
                    "command": "30000 (VIPDRV_IOCTL) → switch(cmd)"
                  }
                }
              ],
              "shell": {
                "badge": "tskTCB → Core0/1 RUN",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/vipcore [199:0]"
                ],
                "sys": [
                  "~ /sys/kernel/debug/viplite/dev0/task_dispatch",
                  "~ /sys/kernel/debug/viplite/dev0/core_loading",
                  "~ /sys/kernel/debug/viplite/dev0/vip_info"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/vipcore"
                ]
              }
            },
            "mounts": [
              "cdev_map",
              "xarray",
              "struct",
              "shell"
            ]
          },
          {
            "label": "3/3 C:drv_release",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 2,
            "funcKey": "vipcore_device_c:drv_release",
            "focusBay": "vfs",
            "objects": [
              {
                "op": "-",
                "cat": "FD",
                "name": "关闭 file#1 (fd=3)",
                "detail": "close(fd) 回收 struct file"
              },
              {
                "op": "~",
                "cat": "DRV",
                "name": "open_device_count--",
                "detail": "最后句柄退出触发 vipdrv_destroy()"
              }
            ],
            "hl": [
              225,
              229
            ],
            "note": "用户态关闭 fd 后，内核递减 open_device_count 并在最后引用退出时释放上下文资源。",
            "modelState": {
              "vfs": {
                "stage": "created",
                "focusRow": "vipcore",
                "priv": "kdriver",
                "fopsLabel": "&def_chr_fops\n(fd已close)",
                "loc": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
                "rows": [
                  {
                    "key": "vipcore",
                    "path": "/dev/\nvipcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true,
                    "fopsLabel": "&file_operations"
                  }
                ]
              },
              "cdev": {
                "mode": "shared",
                "major": 199,
                "name": "vipcore",
                "lit": "pillar0",
                "barLabel": "M199: release清理",
                "barTitle": "M199: register_chrdev(199, \"vipcore\", &file_operations)",
                "barDesc": "vip_drv_vipcore_device.c:449 调用 register_chrdev()，向 probes[199] 插入一整条 range=256 的共享横条（非多柱 alloc_chrdev_region）。",
                "barLoc": "vip_drv_vipcore_device.c:449 · fs/char_dev.c:285",
                "baselines": [
                  {
                    "major": 10,
                    "y": 1.05,
                    "col": 959977,
                    "dim": true,
                    "lbl": "M10: &misc_fops\n[drvType=1 可选]",
                    "title": "M10: MISC_MAJOR (vipmisc_device 仅 drvType=1 启用)",
                    "desc": "vip_drv_vipcore_device.c:429 仅在 insmod 参数 drvType=1 时调用 misc_register(&vipmisc_device)；默认 drvType=0 走上方 M199 共享横条。",
                    "loc": "vip_drv_vipcore_device.c:429"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op"
                  ],
                  "overrides": {
                    "f_op": "- close(fd) → drv_release()"
                  }
                }
              ],
              "shell": {
                "badge": "S1 device_create(199:0)",
                "badgeCls": "diff-add",
                "dev": [
                  "+ /dev/vipcore [199:0] (0666)"
                ],
                "sys": [
                  "+ /sys/class/vipcore_class/vipcore -> ../../devices/platform/npu/vipcore_class/vipcore",
                  "+ /sys/dev/char/199:0 -> ../../devices/platform/npu/vipcore_class/vipcore",
                  "+ /sys/kernel/debug/viplite/dev0/vip_info",
                  "+ /sys/kernel/debug/viplite/dev0/mem_mapping",
                  "+ /sys/kernel/debug/viplite/dev0/core_loading"
                ],
                "proc": [
                  "/proc/devices (199 vipcore)"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "struct",
              "shell"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "tps_platform_c",
    "path": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c",
    "shortName": "vip_drv_device_platform.c",
    "title": "vip_drv_device_platform.c",
    "name": "vip_drv_device_platform.c",
    "badge": "✨ 公司TPS新增 (DTS)",
    "pkg": "vip_drv",
    "prov": "added",
    "isKernel": true,
    "lang": "c",
    "desc": "TPS 实板硬件探测：vendor_init 骨架 → \"tps,npu\" DTS (memory-region heap-exclusive 0x0000_0001_8000_0000, AHB ioremap, IRQ, regulator) → Dual-Bus 0x47/0x24。",
    "mounts": [
      "genpool",
      "procfs_sys",
      "struct",
      "shell"
    ],
    "outline": [
      {
        "fn": "getDualBusConfig",
        "line": 100,
        "chainId": "ch_dts",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "setDualBusConfig",
        "line": 147,
        "chainId": "ch_dts",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "getRegulatorVoltage",
        "line": 183,
        "chainId": "ch_dts",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "setRegulatorVoltage",
        "line": 204,
        "chainId": "ch_dts",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "enableClock",
        "line": 232,
        "chainId": "ch_dts",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "disableClock",
        "line": 251,
        "chainId": "ch_dts",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vendor_adjust_param",
        "line": 278,
        "chainId": "ch_dts",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "vendor_unadjust_param",
        "line": 411,
        "chainId": "ch_dts",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vendor_power_on",
        "line": 450,
        "chainId": "ch_dts",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vendor_power_off",
        "line": 491,
        "chainId": "ch_dts",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vendor_get_vipphysical",
        "line": 524,
        "chainId": "ch_dts",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vendor_get_cpuphysical",
        "line": 539,
        "chainId": "ch_dts",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_vipcore_vendor_init",
        "line": 565,
        "chainId": "ch_dts",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "vipdrv_vipcore_vendor_uninit",
        "line": 589,
        "chainId": "ch_dts",
        "beatIdx": 0,
        "kind": "single"
      }
    ],
    "chains": {
      "ch_dts": {
        "id": "ch_dts",
        "title": "vipdrv_vipcore_vendor_init → vendor_adjust_param(\"tps,npu\") → setDualBusConfig (0x47/0x24)",
        "origin": {
          "kind": "kernel_bus_probe",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "总线匹配触发\n(DTS→probe · 无App)",
          "summary": "vipdrv_platform_probe → drv_adjust_vendor_params → vendor_adjust_param → setDualBusConfig (纯内核 DTS 探测 · 0 App)",
          "triggerSteps": [
            {
              "lbl": "K1: vipdrv_platform_probe",
              "depth": 0,
              "loc": "vip_drv_vipcore_driver.c:673,687",
              "desc": "matching \"tps,npu\" 后调 drv_adjust_vendor_params()。"
            },
            {
              "lbl": "K2: drv_adjust_vendor_params",
              "depth": 1,
              "loc": "vip_drv_vipcore_platform.c",
              "desc": "调用 TPS 扩展文件 vipdrv_vipcore_vendor_init / vendor_adjust_param()。"
            }
          ],
          "targetLabel": "vendor_init → DTS heap-exclusive & MMIO → Dual-Bus"
        },
        "mounts": [
          "genpool",
          "procfs_sys",
          "struct",
          "shell"
        ],
        "mountNames": [
          "StructTower3D",
          "ProcSysFsTree3D (of_node)",
          "GenPoolBitmap3D (heap-exclusive)",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: vipdrv_vipcore_vendor_init",
            "funcKey": "tps_platform_c:vipdrv_vipcore_vendor_init",
            "line": "vip_drv_device_platform.c:565",
            "sub": "L565 初始化 vipdrv_vendor_device_t 骨架（尚无 DTS 物理映射）",
            "params": [
              {
                "name": "vipdrv_vendor_device_t",
                "type": "struct",
                "val": "L565 初始化 vipdrv_vendor_device_t 骨架（尚无 DTS 物理映射）",
                "structId": "vipdrv_vendor_device_t"
              }
            ]
          },
          {
            "fn": "B: vendor_adjust_param",
            "funcKey": "tps_platform_c:vendor_adjust_param",
            "line": "vip_drv_device_platform.c:278",
            "sub": "L293-391 读取 DTS of_node: memory-region(heap-exclusive) / IRQ / AHB",
            "params": [
              {
                "name": "vipdrv_vendor_device_t",
                "type": "struct",
                "val": "L293-391 读取 DTS of_node: memory-region(heap-exclusive) / IRQ / AHB",
                "structId": "vipdrv_vendor_device_t"
              }
            ]
          },
          {
            "fn": "C: setDualBusConfig",
            "funcKey": "tps_platform_c:setDualBusConfig",
            "line": "vip_drv_device_platform.c:147",
            "sub": "L392 → setDualBusConfig() 写 0x47/0x24 + pm_runtime 200ms",
            "params": [
              {
                "name": "vipdrv_vendor_device_t",
                "type": "struct",
                "val": "L392 → setDualBusConfig() 写 0x47/0x24 + pm_runtime 200ms",
                "structId": "vipdrv_vendor_device_t"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L565 初始化 vipdrv_vendor_device_t 骨架（尚无 DTS 物理映射）"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "L293-391 读取 DTS of_node: memory-region(heap-exclusive) / IRQ / AHB"
          }
        ],
        "beats": [
          {
            "label": "1/3 A:vipdrv_vipcore_ven",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "tps_platform_c:vipdrv_vipcore_vendor_init",
            "focusBay": "struct",
            "objects": [
              {
                "op": "+",
                "cat": "STRUCT",
                "name": "vipdrv_vendor_device_t 骨架",
                "detail": "绑定 vendor_adjust_param / setDualBusConfig ops 指针"
              }
            ],
            "hl": [
              565,
              569
            ],
            "note": "分配并绑定 TPS vendor ops 表；此时 heap_physical、register_base 与 IRQ 尚未从设备树填充。",
            "modelState": {
              "structs": [
                {
                  "structId": "vipdrv_vendor_device_t",
                  "highlightFields": [
                    "ops",
                    "index",
                    "core_count"
                  ],
                  "overrides": {
                    "heap_physical": "0x0000_0000_0000_0000 (尚未读 DTS)",
                    "register_base": "NULL (待 ioremap)"
                  }
                }
              ],
              "shell": {
                "badge": "vendor_init (预探测前)",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/"
                ],
                "sys": [
                  "/sys/devices/platform/"
                ],
                "proc": [
                  "/proc/device-tree -> /sys/firmware/devicetree/base"
                ]
              }
            },
            "mounts": [
              "struct",
              "shell"
            ]
          },
          {
            "label": "2/3 B:vendor_adjust_para",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "tps_platform_c:vendor_adjust_param",
            "focusBay": "genpool",
            "objects": [
              {
                "op": "+",
                "cat": "MEM",
                "name": "heap-exclusive @0x0000_0001_8000_0000",
                "detail": "of_address_to_resource 设置保留物理基址与尺寸"
              },
              {
                "op": "+",
                "cat": "MMIO",
                "name": "vipdrv_AHB_register_map()",
                "detail": "ioremap Core0/1 AHB 寄存器至 register_base[]"
              },
              {
                "op": "+",
                "cat": "IRQ",
                "name": "of_irq_get(child_node)",
                "detail": "读取核中断线 irq_line[0..core_count-1]"
              }
            ],
            "hl": [
              278,
              282
            ],
            "note": "解析 memory-region -> heap-exclusive (0x0000_0001_8000_0000)，循环子节点读 IRQ 与 AHB 基址 ioremap，设 cluster0/1 电压。",
            "modelState": {
              "genpool": {
                "mode": "cma",
                "hdrLabel": "TPS heap-exclusive + AHB 物理映射 (L299-358)",
                "loc": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c:299-358",
                "lit": "dts",
                "baseAddr": "0x0000_0001_8000_0000",
                "endAddr": "0x0000_0001_8fff_ffff",
                "sizeLabel": "256 MB",
                "order": 12,
                "pageKB": 4,
                "totalCells": 32,
                "totalBits": 65536,
                "algo": "heap-exclusive @DTS",
                "bitmapTitle": "② DTS heap-exclusive 保留物理区 (0x0000_0001_8000_0000)",
                "memStack": [
                  {
                    "range": "0x0000_0001_8000_0000 ~ 0x0000_0001_8fff_ffff",
                    "size": "256 MB",
                    "desc": "DTS reserved-memory (heap-exclusive)",
                    "pill": "★ DTS预留物理区",
                    "edge": "top_bot"
                  }
                ]
              },
              "procfs": {
                "hdrLabel": "sysfs /of_node 设备树节点",
                "loc": "vip_drv_device_platform.c:293-387",
                "nodes": [
                  {
                    "kind": "link",
                    "lit": true,
                    "label": "/sys/devices/platform/\nnpu/of_node → dtb"
                  },
                  {
                    "kind": "dir",
                    "lit": true,
                    "label": "/sys/firmware/devicetree/\nbase/npu"
                  },
                  {
                    "kind": "file",
                    "lit": true,
                    "label": "reserved-memory/\n0x0000_0001_8000_0000"
                  },
                  {
                    "kind": "file",
                    "label": "/proc/interrupts\ntps,npu Core0/1"
                  }
                ],
                "links": [
                  [
                    0,
                    1,
                    "symlink"
                  ],
                  [
                    1,
                    2,
                    "link"
                  ],
                  [
                    1,
                    3,
                    "link"
                  ]
                ]
              },
              "structs": [
                {
                  "structId": "vipdrv_vendor_device_t",
                  "highlightFields": [
                    "heap_physical",
                    "heap_memsize",
                    "register_base",
                    "irq_line"
                  ],
                  "overrides": {
                    "heap_physical": "0x0000_0001_8000_0000 (heap-exclusive ★)"
                  }
                }
              ],
              "shell": {
                "badge": "TPS \"tps,npu\" DTS Probe",
                "badgeCls": "diff-add",
                "dev": [
                  "/dev/"
                ],
                "sys": [
                  "+ /sys/devices/platform/npu/of_node -> /sys/firmware/devicetree/base/npu",
                  "+ /sys/firmware/devicetree/base/reserved-memory/npu@0x0000_0001_8000_0000",
                  "+ /sys/devices/platform/npu/power/autosuspend_delay_ms"
                ],
                "proc": [
                  "+ /proc/iomem (0x0000_0001_8000_0000)",
                  "+ /proc/interrupts (tps,npu)"
                ]
              }
            },
            "mounts": [
              "genpool",
              "procfs_sys",
              "struct",
              "shell"
            ]
          },
          {
            "label": "3/3 C:setDualBusConfig",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 2,
            "funcKey": "tps_platform_c:setDualBusConfig",
            "focusBay": "struct",
            "objects": [
              {
                "op": "~",
                "cat": "MMIO",
                "name": "Dual-Bus = 0x47 / 0x24",
                "detail": "setDualBusConfig() 开启双总线通道"
              },
              {
                "op": "+",
                "cat": "PM",
                "name": "pm_runtime autosuspend 200ms",
                "detail": "L399-401 pm_runtime_set_autosuspend_delay(..., 200)"
              }
            ],
            "hl": [
              147,
              151
            ],
            "note": "向子系统总线寄存器写入 AXI/AHB Dual-Bus 0x47/0x24 并启用 200ms autosuspend。",
            "modelState": {
              "genpool": {
                "mode": "cma",
                "hdrLabel": "TPS heap-exclusive 物理预留区已就绪 (Dual-Bus 0x47/0x24)",
                "loc": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c:392-403",
                "lit": "alloc",
                "baseAddr": "0x0000_0001_8000_0000",
                "endAddr": "0x0000_0001_8fff_ffff",
                "sizeLabel": "256 MB",
                "order": 12,
                "pageKB": 4,
                "totalCells": 32,
                "totalBits": 65536,
                "chunkState": "alloc",
                "usedRuns": [
                  {
                    "start": 0,
                    "len": 4,
                    "label": "MMIO+Pool ★"
                  }
                ],
                "algo": "heap-exclusive + Dual-Bus",
                "bitmapTitle": "② heap-exclusive + AXI/AHB Dual-Bus 激活",
                "memStack": [
                  {
                    "range": "0x0000_0001_8000_0000 ~ 0x0000_0001_8fff_ffff",
                    "size": "256 MB",
                    "desc": "heap-exclusive NPU 物理主池 | Dual-Bus=0x47/0x24",
                    "pill": "★ HW Ready",
                    "edge": "top_bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "vipdrv_vendor_device_t",
                  "highlightFields": [
                    "subsys_reg_phy",
                    "subsys_reg_base",
                    "core_count"
                  ],
                  "overrides": {
                    "subsys_reg_base": "Dual-Bus 0x47/0x24 + pm=200ms ★"
                  }
                }
              ],
              "shell": {
                "badge": "TPS \"tps,npu\" DTS Probe",
                "badgeCls": "diff-add",
                "dev": [
                  "/dev/"
                ],
                "sys": [
                  "+ /sys/devices/platform/npu/of_node -> /sys/firmware/devicetree/base/npu",
                  "+ /sys/firmware/devicetree/base/reserved-memory/npu@0x0000_0001_8000_0000",
                  "+ /sys/devices/platform/npu/power/autosuspend_delay_ms"
                ],
                "proc": [
                  "+ /proc/iomem (0x0000_0001_8000_0000)",
                  "+ /proc/interrupts (tps,npu)"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "vip_drv_interface_c",
    "path": "vip_drv/src/vip_drv_interface.c",
    "shortName": "vip_drv_interface.c",
    "title": "vip_drv_interface.c",
    "name": "vip_drv_interface.c",
    "badge": "28 路 switch ioctl 总控",
    "pkg": "vip_drv",
    "prov": "upstream",
    "isKernel": true,
    "lang": "c",
    "desc": "vipdrv_interface_call() 纯 C switch(command) 分发 28 条有效命令；do_wrap_user_fd() 调用 dma_buf_get(fd) 导入外部缓冲至 mem_database。",
    "mounts": [
      "xarray",
      "genpool",
      "struct",
      "shell"
    ],
    "outline": [
      {
        "fn": "do_init",
        "line": 83,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_destroy",
        "line": 259,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_read_register",
        "line": 380,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_write_register",
        "line": 437,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_allocation_videomem",
        "line": 494,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_wrap_videomem",
        "line": 542,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_lock_videomem",
        "line": 584,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_free_videomem",
        "line": 620,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_map_user_logical",
        "line": 638,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_unmap_user_logical",
        "line": 657,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_wait_task",
        "line": 670,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_cancel_task",
        "line": 686,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_submit_task",
        "line": 702,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_query_database",
        "line": 721,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_query_driver_status",
        "line": 777,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_query_device_info",
        "line": 810,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_flush_cache",
        "line": 849,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_wrap_user_physical",
        "line": 868,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_wrap_user_memory",
        "line": 909,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_wrap_user_fd",
        "line": 951,
        "chainId": "ch_wrap_fd",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "do_query_profiling",
        "line": 993,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_query_mmu_info",
        "line": 1010,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_power_management",
        "line": 1029,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_query_register_dump",
        "line": 1055,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_create_task",
        "line": 1074,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_set_task_property",
        "line": 1085,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_destroy_task",
        "line": 1096,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "do_query_task",
        "line": 1108,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_destroy",
        "line": 1126,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_init",
        "line": 1182,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_interface_call",
        "line": 1194,
        "chainId": "ch_wrap_fd",
        "beatIdx": 0,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_wrap_fd": {
        "id": "ch_wrap_fd",
        "title": "vipdrv_interface_call → do_wrap_user_fd → dma_buf_get(fd=4) + 40VA MMU",
        "origin": {
          "kind": "userspace_to_kernel",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headLabel": "H:vpm_run / CV",
          "summary": "vpm_run / model-hub → libta_runtime.so → libNBGlinker.so → libVIPhal.so → drv_ioctl",
          "triggerSteps": [
            {
              "lbl": "U1: vpm_run / model-hub",
              "depth": 0,
              "loc": "vpm_run/vpm_run.c · model-hub/src/hal/ea65xx_runtime.cpp",
              "desc": "上层视觉推理传入外部 Camera dma_buf fd。"
            },
            {
              "lbl": "U2: viphal_os_call_drv()",
              "depth": 1,
              "loc": "vip_hal/src/os/linux/vip_hal_os.c:229",
              "desc": "携带 VIPDRV_INTRFACE_WRAP_USER_FD(18) 调用 ioctl → drv_ioctl。"
            }
          ],
          "soLibs": [
            {
              "shortName": "libta_runtime.so\nCV 推理调用",
              "kind": "so",
              "loc": "ta-runtime/src/ta-runtime-api.c",
              "desc": "绑定输入/输出 dma_buf CVA"
            },
            {
              "shortName": "libNBGlinker.so\nnbg_lk.c",
              "kind": "so",
              "loc": "nbg_linker/nbg_lk.c",
              "desc": "调用 viphal_wrap_userfd"
            },
            {
              "shortName": "libVIPhal.so\nviphal_os_call_drv",
              "kind": "bridge",
              "loc": "vip_hal/src/os/linux/vip_hal_os.c:229",
              "desc": "打包 command=18 进入 drv_ioctl → vipdrv_interface_call"
            }
          ],
          "targetLabel": "drv_ioctl() → vipdrv_interface_call(WRAP_USER_FD=18)"
        },
        "mounts": [
          "xarray",
          "genpool",
          "struct",
          "shell"
        ],
        "mountNames": [
          "switch(command) 28路",
          "SgTablePages3D (dma_buf_get)",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: vipdrv_interface_call",
            "funcKey": "vip_drv_interface_c:vipdrv_interface_call",
            "line": "vip_drv_interface.c:1194",
            "sub": "switch(command=18) 命中 WRAP_USER_FD (28 路之一)",
            "params": [
              {
                "name": "vipdrv_context_t",
                "type": "struct",
                "val": "switch(command=18) 命中 WRAP_USER_FD (28 路之一)",
                "structId": "vipdrv_context_t"
              }
            ]
          },
          {
            "fn": "B: do_wrap_user_fd",
            "funcKey": "vip_drv_interface_c:do_wrap_user_fd",
            "line": "vip_drv_interface.c:951",
            "sub": "L970 vipdrv_mem_wrap_userfd → dma_buf_get(4) + 40VA STLB",
            "params": [
              {
                "name": "vipdrv_video_mem_handle_t",
                "type": "struct",
                "val": "L970 vipdrv_mem_wrap_userfd → dma_buf_get(4) + 40VA STLB",
                "structId": "vipdrv_video_mem_handle_t"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "switch(command=18) 命中 WRAP_USER_FD (28 路之一)"
          }
        ],
        "beats": [
          {
            "label": "1/2 A:vipdrv_interface_c",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "vip_drv_interface_c:vipdrv_interface_call",
            "focusBay": "xarray",
            "objects": [
              {
                "op": "?",
                "cat": "IOCTL",
                "name": "switch(cmd=18 WRAP)",
                "detail": "vip_drv_interface.c:1194 28 路 switch 分发"
              },
              {
                "op": "?",
                "cat": "CTX",
                "name": "kcontext 初始化检查",
                "detail": "校验上下文已 INIT"
              }
            ],
            "hl": [
              1194,
              1198
            ],
            "note": "纯 C switch(command) 映射 0..33 中 28 条有效命令，第 1280 行命中 case VIPDRV_INTRFACE_WRAP_USER_FD。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "vipcore",
                "priv": "kdriver",
                "fopsLabel": "&file_operations\n[ioctl=18]",
                "loc": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
                "rows": [
                  {
                    "key": "vipcore",
                    "path": "/dev/\nvipcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true,
                    "fopsLabel": "&file_operations"
                  }
                ]
              },
              "cdev": {
                "mode": "shared",
                "major": 199,
                "name": "vipcore",
                "lit": "pillar0",
                "barLabel": "M199: drv_ioctl()\ncmd=18 WRAP_FD",
                "barTitle": "M199: register_chrdev(199, \"vipcore\", &file_operations)",
                "barDesc": "vip_drv_vipcore_device.c:449 调用 register_chrdev()，向 probes[199] 插入一整条 range=256 的共享横条（非多柱 alloc_chrdev_region）。",
                "barLoc": "vip_drv_vipcore_device.c:449 · fs/char_dev.c:285",
                "baselines": [
                  {
                    "major": 10,
                    "y": 1.05,
                    "col": 959977,
                    "dim": true,
                    "lbl": "M10: &misc_fops\n[drvType=1 可选]",
                    "title": "M10: MISC_MAJOR (vipmisc_device 仅 drvType=1 启用)",
                    "desc": "vip_drv_vipcore_device.c:429 仅在 insmod 参数 drvType=1 时调用 misc_register(&vipmisc_device)；默认 drvType=0 走上方 M199 共享横条。",
                    "loc": "vip_drv_vipcore_device.c:429"
                  }
                ]
              },
              "xa": {
                "hdrLabel": "vipdrv_interface_call()\nswitch(command) (28路)",
                "title": "vipdrv_interface_call() 纯 C switch(command) 路由表",
                "desc": "严格按源码 switch(command) 分发，case 18 命中 do_wrap_user_fd()。",
                "loc": "vip_drv/src/vip_drv_interface.c:1194-1315",
                "slots": 4,
                "litIdx": 2,
                "opsNames": [
                  "case 0..5: INIT/SUBMIT",
                  "case 6..12: ALLOC/FREE",
                  "case 18: WRAP_USER_FD ★",
                  "case 20..33: LOCK_VA"
                ]
              },
              "structs": [
                {
                  "structId": "ioctl_data",
                  "highlightFields": [
                    "command",
                    "bytes",
                    "buffer"
                  ],
                  "overrides": {
                    "command": "18 (VIPDRV_INTRFACE_WRAP_USER_FD ★)"
                  }
                }
              ],
              "shell": {
                "badge": "S2 open /dev/vipcore",
                "badgeCls": "diff-mod",
                "dev": [
                  "~ /dev/vipcore [199:0]"
                ],
                "sys": [
                  "/sys/kernel/debug/viplite/dev0/mem_mapping"
                ],
                "proc": [
                  "+ /proc/self/fd/3 -> /dev/vipcore"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "xarray",
              "struct",
              "shell"
            ]
          },
          {
            "label": "2/2 B:do_wrap_user_fd",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "vip_drv_interface_c:do_wrap_user_fd",
            "focusBay": "struct",
            "objects": [
              {
                "op": "?",
                "cat": "DMABUF",
                "name": "dma_buf_get(fd=4)",
                "detail": "vip_drv_mem_allocator_wrap_dma_buf.c:167 导入外部缓冲"
              },
              {
                "op": "~",
                "cat": "MMU",
                "name": "mmu_map(sg→40VA)",
                "detail": "将离散物理页表填入 0x0000_0040_0000_0000 STLB"
              },
              {
                "op": "+",
                "cat": "MEM",
                "name": "mem_database[id]",
                "detail": "返回 vipdrv_video_mem_handle_t 与 40VA 虚址"
              }
            ],
            "hl": [
              951,
              955
            ],
            "note": "导入外部进程 dma_buf fd：dma_buf_get(fd) 提取 sg_table 并填入 40VA STLB，存入 mem_database 返回 mem_id！",
            "modelState": {
              "genpool": {
                "mode": "sgtable",
                "hdrLabel": "SgTablePages3D: dma_buf_get(fd=4) 离散物理页 → 40VA STLB",
                "loc": "vip_drv/src/os/linux/allocator/vip_drv_mem_allocator_wrap_dma_buf.c:167",
                "lit": "sgt",
                "chunkState": "mapped",
                "segCount": 8,
                "allocCount": 6,
                "segTitlePrefix": "wrap_sg_pfn",
                "segMetaDesc": "外部 dma_buf sg_table->sgl[] 物理离散页块，填入 NPU 40VA STLB (0x0000_0040_0000_0000)。",
                "chunkLabel": "sg_table->sgl[] 离散物理散聚页 → 0x0000_0040_0000_0000 (40VA)"
              },
              "structs": [
                {
                  "structId": "vipdrv_video_mem_handle_t",
                  "highlightFields": [
                    "handle",
                    "vip_address",
                    "mmu_id"
                  ],
                  "overrides": {
                    "vip_address": "0x0000_0040_0000_0000 (40VA ★)"
                  },
                  "runtimeDeps": {
                    "handle": {
                      "structId": "vipdrv_video_mem_phy_handle_t",
                      "badge": "wrap-dma-buf ★",
                      "highlightFields": [
                        "allocator_type",
                        "physical_num",
                        "physical_table",
                        "ref_count"
                      ],
                      "overrides": {
                        "allocator_type": "wrap-dma-buf (13分配器之一)"
                      }
                    }
                  }
                }
              ],
              "shell": {
                "badge": "WRAP_USER_FD (dma_buf_get)",
                "badgeCls": "diff-add",
                "dev": [
                  "/dev/vipcore [199:0]"
                ],
                "sys": [
                  "+ /sys/kernel/debug/viplite/dev0/mem_mapping",
                  "~ /sys/kernel/debug/viplite/dev0/dump_mmu_table"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/vipcore",
                  "+ /proc/self/fd/4 -> dma_buf_fd_ext"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "task_parallel_sync_c",
    "path": "vip_drv/src/task/vip_drv_task_parallel_sync.c",
    "shortName": "vip_drv_task_parallel_sync.c",
    "title": "vip_drv_task_parallel_sync.c",
    "name": "vip_drv_task_parallel_sync.c",
    "badge": "tskTCB max_heap 双核调度",
    "pkg": "vip_drv",
    "prov": "upstream",
    "isKernel": true,
    "lang": "c",
    "desc": "daemon 内核线程从 tskTCB_queue (vipdrv_priority_queue_t max_heap) 按优先级出队并唤醒 core 线程驱动 NPU Core0/1 与 IRQ。",
    "mounts": [
      "list",
      "struct",
      "shell"
    ],
    "outline": [
      {
        "fn": "query_hardware_dispatch",
        "line": 66,
        "chainId": "ch_tcb_dispatch",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "set_hardware_dispatch",
        "line": 85,
        "chainId": "ch_tcb_dispatch",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_task_daemon_thread_handle",
        "line": 97,
        "chainId": "ch_tcb_dispatch",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "vipdrv_task_core_thread_handle",
        "line": 163,
        "chainId": "ch_tcb_dispatch",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "vipdrv_task_init",
        "line": 255,
        "chainId": "ch_tcb_dispatch",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_task_pre_uninit",
        "line": 319,
        "chainId": "ch_tcb_dispatch",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_task_uninit",
        "line": 344,
        "chainId": "ch_tcb_dispatch",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_task_dispatch_profile",
        "line": 380,
        "chainId": "ch_tcb_dispatch",
        "beatIdx": 0,
        "kind": "single"
      }
    ],
    "chains": {
      "ch_tcb_dispatch": {
        "id": "ch_tcb_dispatch",
        "title": "vipdrv_task_daemon_thread_handle → vipdrv_task_core_thread_handle (kthread)",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核异步 kthread\n(无上层App · 无.so)",
          "summary": "由 vipdrv_task_tcb_init() 经 vipdrv_os_create_thread 创建的独立内核线程，受信号量与硬件 IRQ 驱动（0 App）",
          "triggerSteps": [
            {
              "lbl": "K1: vipdrv_task_tcb_init()",
              "depth": 0,
              "loc": "vip_drv_task_parallel_sync.c:284,306",
              "desc": "初始化时启动守护与核工作 kthread。"
            },
            {
              "lbl": "K2: wait_signal / IRQ 唤醒",
              "depth": 1,
              "loc": "vip_drv_task_parallel_sync.c:113,176",
              "desc": "等待 tskTCB_submit_signal 或 NPU IRQ 完成信号，无任何 App 直调！"
            }
          ],
          "targetLabel": "kthread max_heap 出队与硬件写核"
        },
        "mounts": [
          "list",
          "struct",
          "shell"
        ],
        "mountNames": [
          "LinkedList1DStrip3D (max_heap)",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: vipdrv_task_daemon_thread_handle",
            "funcKey": "task_parallel_sync_c:vipdrv_task_daemon_thread_handle",
            "line": "vip_drv_task_parallel_sync.c:97",
            "sub": "vipdrv_queue_read() 从 max_heap 按优先级取节点并唤醒 core 线程",
            "params": [
              {
                "name": "vipdrv_task_control_block_t",
                "type": "struct",
                "val": "vipdrv_queue_read() 从 max_heap 按优先级取节点并唤醒 core 线程",
                "structId": "vipdrv_task_control_block_t"
              }
            ]
          },
          {
            "fn": "B: vipdrv_task_core_thread_handle",
            "funcKey": "task_parallel_sync_c:vipdrv_task_core_thread_handle",
            "line": "vip_drv_task_parallel_sync.c:163",
            "sub": "写 NPU 寄存器 + 休眠等待 irq_queue 中断返回",
            "params": [
              {
                "name": "vipdrv_phy_core_t",
                "type": "struct",
                "val": "写 NPU 寄存器 + 休眠等待 irq_queue 中断返回",
                "structId": "vipdrv_phy_core_t"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "vipdrv_queue_read() 从 max_heap 按优先级取节点并唤醒 core 线程"
          }
        ],
        "beats": [
          {
            "label": "1/2 A:vipdrv_task_daemon",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "task_parallel_sync_c:vipdrv_task_daemon_thread_handle",
            "focusBay": "struct",
            "objects": [
              {
                "op": "?",
                "cat": "QUEUE",
                "name": "vipdrv_queue_read(max_heap)",
                "detail": "加锁 queue->mutex 读取最高 priority queue_node"
              },
              {
                "op": "~",
                "cat": "SYNC",
                "name": "set_signal(core_thread)",
                "detail": "查空闲 Core0/1 mask 并唤醒工作线程"
              }
            ],
            "hl": [
              97,
              101
            ],
            "note": "加锁 vipdrv_mutex 从 vipdrv_priority_queue_t->max_heap 取最高优先级任务，查找空闲核 mask 后发信号唤醒 core_thread。",
            "modelState": {
              "list": {
                "listName": "tskTCB_queue",
                "hdrLabel": "vipdrv_priority_queue_t (max_heap)",
                "structId": "vipdrv_priority_queue_t",
                "headLabel": "H:max_heap[0]",
                "lockLabel": "vipdrv_mutex(&queue->mutex) ★",
                "locked": true,
                "showKref": false,
                "scanning": true,
                "nodes": [
                  "pri=9:TCB#1 ★",
                  "pri=5:TCB#0",
                  "pri=2:TCB#2"
                ],
                "litIdx": 0,
                "loc": "vip_drv/src/vip_drv_util.h:150-173"
              },
              "structs": [
                {
                  "structId": "vipdrv_priority_queue_t",
                  "highlightFields": [
                    "max_heap",
                    "cur_count"
                  ],
                  "overrides": {
                    "cur_count": "3 (读出 pri=9:TCB#1 ★)"
                  },
                  "runtimeDeps": {
                    "max_heap": {
                      "structId": "vipdrv_max_heap_t",
                      "badge": "max_heap[0]",
                      "highlightFields": [
                        "head",
                        "left",
                        "right"
                      ]
                    }
                  }
                },
                {
                  "structId": "vipdrv_task_control_block_t",
                  "highlightFields": [
                    "status",
                    "hw_ready_mask",
                    "wait_signal"
                  ],
                  "overrides": {
                    "hw_ready_mask": "0x1 (选中 Core0 ★)"
                  }
                }
              ],
              "shell": {
                "badge": "tskTCB → Core0/1 RUN",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/vipcore [199:0]"
                ],
                "sys": [
                  "~ /sys/kernel/debug/viplite/dev0/task_dispatch",
                  "~ /sys/kernel/debug/viplite/dev0/core_loading",
                  "~ /sys/kernel/debug/viplite/dev0/vip_info"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/vipcore"
                ]
              }
            },
            "mounts": [
              "list",
              "struct",
              "shell"
            ]
          },
          {
            "label": "2/2 B:vipdrv_task_core_t",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "task_parallel_sync_c:vipdrv_task_core_thread_handle",
            "focusBay": "struct",
            "objects": [
              {
                "op": "~",
                "cat": "MMIO",
                "name": "vipdrv_hw_submit() 写核",
                "detail": "写入 WAIT-LINK / Command Buffer 地址至 AHB"
              },
              {
                "op": "~",
                "cat": "IRQ",
                "name": "wait_irq → TASK_INFER_END",
                "detail": "NPU 完成中断触发后置 VIPDRV_TASK_INFER_END"
              }
            ],
            "hl": [
              163,
              167
            ],
            "note": "下发任务指令流至 AHB 寄存器后阻塞于 irq_queue，待 HW 中断置位 IRQ_VALUE_FLAG 后唤醒 SUBMIT Waiter。",
            "modelState": {
              "list": {
                "listName": "tskTCB_queue",
                "hdrLabel": "vipdrv_priority_queue_t (TCB#1 出队完毕)",
                "structId": "vipdrv_priority_queue_t",
                "headLabel": "H:max_heap[0]",
                "lockLabel": "vipdrv_mutex(&queue->mutex)",
                "locked": false,
                "showKref": false,
                "nodes": [
                  "pri=5:TCB#0 ★",
                  "pri=2:TCB#2"
                ],
                "litIdx": 0,
                "loc": "vip_drv/src/task/vip_drv_task_parallel_sync.c:176"
              },
              "structs": [
                {
                  "structId": "vipdrv_phy_core_t",
                  "highlightFields": [
                    "irq_queue",
                    "irq_value",
                    "power_status",
                    "register_base"
                  ],
                  "overrides": {
                    "irq_value": "IRQ_VALUE_FLAG=1 ★",
                    "power_status": "VIPDRV_POWER_RUN"
                  }
                }
              ],
              "shell": {
                "badge": "tskTCB → Core0/1 RUN",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/vipcore [199:0]"
                ],
                "sys": [
                  "~ /sys/kernel/debug/viplite/dev0/task_dispatch",
                  "~ /sys/kernel/debug/viplite/dev0/core_loading",
                  "~ /sys/kernel/debug/viplite/dev0/vip_info"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/vipcore"
                ]
              }
            },
            "mounts": [
              "list",
              "struct",
              "shell"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "vip_drv_mmu_c",
    "path": "vip_drv/src/memory/vip_drv_mmu.c",
    "shortName": "vip_drv_mmu.c",
    "title": "vip_drv_mmu.c",
    "name": "vip_drv_mmu.c",
    "badge": "🛠 公司改 (40VA+TLB Fix)",
    "pkg": "vip_drv",
    "prov": "modified",
    "isKernel": true,
    "lang": "c",
    "desc": "40-bit MTLB/STLB 二级页表映射：vipdrv_mmu_init 空白目录 → LOCK_VA 连续 40VA 虚址窗口 → mmu_map 离散 PFN 页表 + page_generation++ (76ed7fe Fix)。",
    "mounts": [
      "genpool",
      "struct",
      "shell"
    ],
    "outline": [
      {
        "fn": "vipdrv_mmu_query_mmu_info",
        "line": 88,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "ensure_STLB_capacity",
        "line": 131,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "mmu_set_page",
        "line": 234,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_drv_mmu_page_str",
        "line": 250,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "mmu_alloc_page_info",
        "line": 275,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "mmu_free_page_info",
        "line": 482,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "mmu_fill_stlb",
        "line": 542,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "mmu_map_vip_sram",
        "line": 612,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "mmu_map_axi_sram",
        "line": 674,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "mmu_map_reserve_physical",
        "line": 737,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "mmu_map_memory_heap",
        "line": 830,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "mmu_map_mmu_flush",
        "line": 936,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "mmu_map_mmu_switch",
        "line": 984,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "free_mmu_info",
        "line": 1036,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmu_init",
        "line": 1100,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "vipdrv_mmu_uninit",
        "line": 1294,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmu_map_memory",
        "line": 1340,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "adjust_mmu_id",
        "line": 1483,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "increase_page_generation",
        "line": 1495,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "get_page_type_by_size",
        "line": 1505,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmu_map",
        "line": 1574,
        "chainId": "ch_mmu_map",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "vipdrv_mmu_unmap",
        "line": 1681,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmu_free_handle",
        "line": 1746,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmu_lock_va",
        "line": 1760,
        "chainId": "ch_mmu_map",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "vipdrv_mmu_map_heap_list",
        "line": 1853,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmu_page_init",
        "line": 1879,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmu_page_uninit",
        "line": 2014,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmu_page_get",
        "line": 2029,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmu_page_put",
        "line": 2098,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmu_get_page_generation",
        "line": 2116,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmu_page_macro",
        "line": 2152,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmu_get_page_table_size",
        "line": 2231,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmu_get_page_type",
        "line": 2240,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmu_page_switch",
        "line": 2257,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmu_split_heap",
        "line": 2310,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "gen_mmu_id",
        "line": 2336,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vipdrv_mmuid_equal",
        "line": 2345,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "single"
      }
    ],
    "chains": {
      "ch_mmu_map": {
        "id": "ch_mmu_map",
        "title": "vipdrv_mmu_init → vipdrv_mmu_lock_va (40VA) → vipdrv_mmu_map (STLB PFN + gen++)",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核内部显存子系统\n(Kernel AST · 无App)",
          "summary": "Code-Graph 实证调用方在 vip_drv_video_memory.c / context 内：mmu_init → lock_va → mmu_map",
          "triggerSteps": [
            {
              "lbl": "K1: vipdrv_mem_lock_videomemory",
              "depth": 0,
              "loc": "vip_drv_video_memory.c:1218",
              "desc": "内部显存接口请求锁定连续 40VA 虚拟地址窗口。"
            },
            {
              "lbl": "K2: vipdrv_mem_wrap_userfd",
              "depth": 1,
              "loc": "vip_drv_video_memory.c:1103,1310",
              "desc": "取得物理页表后调 vipdrv_mmu_map() 填入 STLB。"
            }
          ],
          "targetLabel": "vip_drv_video_memory.c → vip_drv_mmu.c"
        },
        "mounts": [
          "genpool",
          "struct",
          "shell"
        ],
        "mountNames": [
          "GenPoolBitmap3D (40VA vs STLB)",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: vipdrv_mmu_init",
            "funcKey": "vip_drv_mmu_c:vipdrv_mmu_init",
            "line": "vip_drv_mmu.c:1100",
            "sub": "L1100 创建 vipdrv_mmu_info_t 与空白 MTLB[1024] 页目录",
            "params": [
              {
                "name": "vipdrv_mmu_info_t",
                "type": "struct",
                "val": "L1100 创建 vipdrv_mmu_info_t 与空白 MTLB[1024] 页目录",
                "structId": "vipdrv_mmu_info_t"
              }
            ]
          },
          {
            "fn": "B: vipdrv_mmu_lock_va",
            "funcKey": "vip_drv_mmu_c:vipdrv_mmu_lock_va",
            "line": "vip_drv_mmu.c:1760",
            "sub": "LOCK_VA: 位图扫描预留连续 40VA 虚拟地址窗口 (非物理分配)",
            "params": [
              {
                "name": "vipdrv_mmu_info_t",
                "type": "struct",
                "val": "LOCK_VA: 位图扫描预留连续 40VA 虚拟地址窗口 (非物理分配)",
                "structId": "vipdrv_mmu_info_t"
              }
            ]
          },
          {
            "fn": "C: vipdrv_mmu_map",
            "funcKey": "vip_drv_mmu_c:vipdrv_mmu_map",
            "line": "vip_drv_mmu.c:1574",
            "sub": "写入 physical_table 离散 PFN → STLB PTE + page_generation++ (76ed7fe)",
            "params": [
              {
                "name": "vipdrv_STLB_info_t",
                "type": "struct",
                "val": "写入 physical_table 离散 PFN → STLB PTE + page_generation++ (76ed7fe)",
                "structId": "vipdrv_STLB_info_t"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L1100 创建 vipdrv_mmu_info_t 与空白 MTLB[1024] 页目录"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "LOCK_VA: 位图扫描预留连续 40VA 虚拟地址窗口 (非物理分配)"
          }
        ],
        "beats": [
          {
            "label": "1/3 A:vipdrv_mmu_init",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "vip_drv_mmu_c:vipdrv_mmu_init",
            "focusBay": "struct",
            "objects": [
              {
                "op": "+",
                "cat": "MMU",
                "name": "MTLB[1024] 空白页目录",
                "detail": "L1100 构造 vipdrv_mmu_info_t (page_generation=0)"
              }
            ],
            "hl": [
              1100,
              1104
            ],
            "note": "初始化 NPU 40VA 页表总控对象并清空 MTLB_info[]；此时尚未锁定 40VA 窗口，也未映射任何物理页。",
            "modelState": {
              "structs": [
                {
                  "structId": "vipdrv_mmu_info_t",
                  "highlightFields": [
                    "MTLB_cnt",
                    "MTLB_info",
                    "page_generation"
                  ],
                  "overrides": {
                    "MTLB_cnt": "1024 (空白 MTLB 目录 · 尚无映射)",
                    "page_generation": "0"
                  }
                }
              ],
              "shell": {
                "badge": "vipdrv_mmu_init (空白MTLB)",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/vipcore [199:0]"
                ],
                "sys": [
                  "/sys/kernel/debug/viplite/dev0/dump_mmu_table"
                ],
                "proc": [
                  "/proc/devices (199 vipcore)"
                ]
              }
            },
            "mounts": [
              "struct",
              "shell"
            ]
          },
          {
            "label": "2/3 B:vipdrv_mmu_lock_va",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "vip_drv_mmu_c:vipdrv_mmu_lock_va",
            "focusBay": "genpool",
            "objects": [
              {
                "op": "~",
                "cat": "MMU",
                "name": "MTLB[0].bitmap 预留 40VA",
                "detail": "仅占用 NPU 40VA 虚拟地址空间位图，无物理内存"
              },
              {
                "op": "+",
                "cat": "VA",
                "name": "VA = 0x0000_0040_0000_0000",
                "detail": "输出 40-bit virtual_addr 供后续 fill_stlb"
              }
            ],
            "hl": [
              1760,
              1764
            ],
            "note": "加锁 mmu_mutex 在 MTLB/STLB 位图中预留连续 40-bit 虚拟地址窗口 (0x0000_0040_0000_0000)，此时仍不分配也不写入物理 PFN。",
            "modelState": {
              "genpool": {
                "mode": "va_window",
                "hdrLabel": "40VA Virtual Window Bitmap3D (LOCK_VA 仅占虚拟地址)",
                "loc": "vip_drv/src/memory/vip_drv_mmu.c:1760",
                "lit": "chunk",
                "baseAddr": "0x0000_0040_0000_0000",
                "endAddr": "0x0000_0040_003f_ffff",
                "sizeLabel": "4 MB",
                "order": 12,
                "pageKB": 4,
                "totalCells": 32,
                "totalBits": 1024,
                "chunkState": "alloc",
                "usedRuns": [
                  {
                    "start": 0,
                    "len": 8,
                    "label": "40VA LOCK_VA ★",
                    "lit": true
                  }
                ],
                "algo": "40VA VA-bitmap (未写PFN)",
                "bitmapTitle": "② MTLB[0]->bitmap 40VA 虚拟地址窗口 (非物理页!)",
                "memStack": [
                  {
                    "range": "0x0000_0040_0000_0000 ~ 0x0000_0040_003f_ffff",
                    "size": "4 MB",
                    "desc": "40VA 连续 NPU 虚拟窗口 (LOCK_VA 仅锁 VA)",
                    "pill": "★ 仅占VA未填PFN",
                    "edge": "top_bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "vipdrv_mmu_info_t",
                  "highlightFields": [
                    "MTLB_info",
                    "mmu_mutex",
                    "page_generation"
                  ],
                  "overrides": {
                    "page_generation": "6"
                  },
                  "runtimeDeps": {
                    "MTLB_info": {
                      "structId": "vipdrv_MTLB_info_t",
                      "badge": "MTLB[0] ★",
                      "highlightFields": [
                        "bitmap",
                        "used_cnt",
                        "STLB"
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "40VA LOCK_VA 窗口预留",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/vipcore [199:0]"
                ],
                "sys": [
                  "~ /sys/kernel/debug/viplite/dev0/dump_mmu_table"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/vipcore"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ]
          },
          {
            "label": "3/3 C:vipdrv_mmu_map",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 2,
            "funcKey": "vip_drv_mmu_c:vipdrv_mmu_map",
            "focusBay": "genpool",
            "objects": [
              {
                "op": "+",
                "cat": "MMU",
                "name": "STLB PTE ← physical_table[i]",
                "detail": "写入 PFN + PRESENT|WRITABLE"
              },
              {
                "op": "~",
                "cat": "TLB",
                "name": "page_generation: 6 → 7 (76ed7fe)",
                "detail": "公司修复: 确保单页更新后必刷 TLB，不读脏缓存"
              }
            ],
            "hl": [
              1574,
              1578
            ],
            "note": "将物理离散页表 physical_table[] PFN 填入 STLB PTE (Present|Writable) 并递增 page_generation++ (6→7)，通知硬件重刷 TLB！",
            "modelState": {
              "genpool": {
                "mode": "sgtable",
                "hdrLabel": "SgTablePages3D: 离散 physical_table[] → STLB PTE",
                "loc": "vip_drv/src/memory/vip_drv_mmu.c:1574-1645",
                "lit": "sgt",
                "chunkState": "mapped",
                "segCount": 8,
                "allocCount": 8,
                "segTitlePrefix": "stlb_pte",
                "segMetaDesc": "将物理离散 PFN 写入 4KB STLB PTE [P|W]，映射至 0x0000_0040_0000_0000。",
                "chunkLabel": "离散 PFN[] → STLB [P|W] + page_generation: 6 → 7 ★"
              },
              "structs": [
                {
                  "structId": "vipdrv_mmu_info_t",
                  "highlightFields": [
                    "free_list",
                    "page_generation"
                  ],
                  "overrides": {
                    "page_generation": "6 → 7 (76ed7fe TLB Flush ★)"
                  },
                  "runtimeDeps": {
                    "free_list": {
                      "structId": "vipdrv_STLB_info_t",
                      "badge": "STLB PTE ★",
                      "highlightFields": [
                        "physical",
                        "logical"
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "40VA STLB + page_gen++",
                "badgeCls": "diff-add",
                "dev": [
                  "/dev/vipcore [199:0]"
                ],
                "sys": [
                  "+ /sys/kernel/debug/viplite/dev0/mem_mapping",
                  "~ /sys/kernel/debug/viplite/dev0/dump_mmu_table"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/vipcore"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "vip_hal_os_c",
    "path": "vip_hal/src/os/linux/vip_hal_os.c",
    "shortName": "vip_hal_os.c",
    "title": "vip_hal_os.c",
    "name": "vip_hal_os.c",
    "badge": "🛠 公司改 (libVIPhal+ta-log)",
    "pkg": "vip_hal",
    "prov": "modified",
    "isKernel": false,
    "lang": "c",
    "desc": "用户态 HAL Linux OS 适配层 (libVIPhal.so)：open(\"/dev/vipcore\") + ioctl_data 陷入内核 + 公司 ta-log 改造。",
    "mounts": [
      "vfs",
      "cdev_map",
      "xarray",
      "struct",
      "shell"
    ],
    "outline": [
      {
        "fn": "viphal_os_get_pid",
        "line": 55,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_get_tid",
        "line": 66,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_init",
        "line": 78,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "viphal_os_uninit",
        "line": 121,
        "chainId": "ch_hal_bridge",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "viphal_os_allocate_memory",
        "line": 148,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_free_memory",
        "line": 170,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_copy_memory",
        "line": 185,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_zero_memory",
        "line": 200,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_call_drv",
        "line": 229,
        "chainId": "ch_hal_bridge",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "viphal_os_print",
        "line": 304,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_snprint",
        "line": 383,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_open_file",
        "line": 401,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_read_file",
        "line": 412,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_write_file",
        "line": 429,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_close_file",
        "line": 444,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_seek_file",
        "line": 453,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_print_string",
        "line": 477,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_create_mutex",
        "line": 498,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_lock_mutex",
        "line": 525,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_unlock_mutex",
        "line": 548,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_destroy_mutex",
        "line": 571,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_get_time",
        "line": 589,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_strcmp",
        "line": 605,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "viphal_os_strcpy",
        "line": 615,
        "chainId": "ch_hal_bridge",
        "beatIdx": 0,
        "kind": "single"
      }
    ],
    "chains": {
      "ch_hal_bridge": {
        "id": "ch_hal_bridge",
        "title": "viphal_os_init(\"/dev/vipcore\") → viphal_os_call_drv → viphal_os_uninit",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headLabel": "H:vpm_run / CV",
          "summary": "model-hub / vpm_run → libta_runtime.so → libNBGlinker.so → vip_hal.c → vip_hal_os.c",
          "triggerSteps": [
            {
              "lbl": "U1: vpm_run / model-hub",
              "depth": 0,
              "loc": "vpm_run/vpm_run.c · model-hub/src/hal/ea65xx_runtime.cpp",
              "desc": "上层应用触发初始化/内存分配/任务提交。"
            },
            {
              "lbl": "U2: viphal_init/allocate()",
              "depth": 1,
              "loc": "vip_hal/src/vip_hal.c:385,560",
              "desc": "Code-Graph 实证 vip_hal.c 直接调用 viphal_os_init & viphal_os_call_drv。"
            }
          ],
          "soLibs": [
            {
              "shortName": "libta_runtime.so\nCV 推理框架",
              "kind": "so",
              "loc": "ta-runtime/src/ta-runtime-api.c",
              "desc": "调用 NBG/VIP 接口"
            },
            {
              "shortName": "libNBGlinker.so\nnbg_lk.c",
              "kind": "so",
              "loc": "nbg_linker/nbg_lk.c",
              "desc": "调用 viphal_* API"
            },
            {
              "shortName": "libVIPhal.so\nvip_hal_os.c (本库)",
              "kind": "bridge",
              "loc": "vip_hal/src/os/linux/vip_hal_os.c",
              "desc": "向内核 /dev/vipcore 发起 syscall"
            }
          ],
          "targetLabel": "open(\"/dev/vipcore\", O_RDWR) + ioctl(VIPDRV_IOCTL)"
        },
        "mounts": [
          "vfs",
          "cdev_map",
          "xarray",
          "struct",
          "shell"
        ],
        "mountNames": [
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D (M199)",
          "switch(command) 28路",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: viphal_os_init",
            "funcKey": "vip_hal_os_c:viphal_os_init",
            "line": "vip_hal_os.c:78",
            "sub": "L91: O_RDWR 打开 /dev/vipcore",
            "params": [
              {
                "name": "file",
                "type": "struct",
                "val": "L91: O_RDWR 打开 /dev/vipcore",
                "structId": "file"
              }
            ]
          },
          {
            "fn": "B: viphal_os_call_drv",
            "funcKey": "vip_hal_os_c:viphal_os_call_drv",
            "line": "vip_hal_os.c:229",
            "sub": "打包 ioctl_data {cmd,err,bytes,buf} 陷入 drv_ioctl",
            "params": [
              {
                "name": "ioctl_data",
                "type": "struct",
                "val": "打包 ioctl_data {cmd,err,bytes,buf} 陷入 drv_ioctl",
                "structId": "ioctl_data"
              }
            ]
          },
          {
            "fn": "C: viphal_os_uninit",
            "funcKey": "vip_hal_os_c:viphal_os_uninit",
            "line": "vip_hal_os.c:121",
            "sub": "close(device_fd) 并释放 viphal_os_t",
            "params": [
              {
                "name": "file",
                "type": "struct",
                "val": "close(device_fd) 并释放 viphal_os_t",
                "structId": "file"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L91: O_RDWR 打开 /dev/vipcore"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "打包 ioctl_data {cmd,err,bytes,buf} 陷入 drv_ioctl"
          }
        ],
        "beats": [
          {
            "label": "1/3 A:viphal_os_init",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "vip_hal_os_c:viphal_os_init",
            "focusBay": "vfs",
            "objects": [
              {
                "op": "+",
                "cat": "FD",
                "name": "open(\"/dev/vipcore\") → fd=3",
                "detail": "vip_hal_os.c:91 返回用户态文件描述符"
              }
            ],
            "hl": [
              78,
              82
            ],
            "note": "获取 device_fd=3，存入 viphal_os_t 私有结构。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "vipcore",
                "priv": "kdriver",
                "fopsLabel": "&file_operations\n[libVIPhal fd=3]",
                "loc": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
                "rows": [
                  {
                    "key": "vipcore",
                    "path": "/dev/\nvipcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true,
                    "fopsLabel": "&file_operations"
                  }
                ]
              },
              "cdev": {
                "mode": "shared",
                "major": 199,
                "name": "vipcore",
                "lit": "pillar0",
                "barLabel": "M199 open fd=3 ★",
                "barTitle": "M199: register_chrdev(199, \"vipcore\", &file_operations)",
                "barDesc": "vip_drv_vipcore_device.c:449 调用 register_chrdev()，向 probes[199] 插入一整条 range=256 的共享横条（非多柱 alloc_chrdev_region）。",
                "barLoc": "vip_drv_vipcore_device.c:449 · fs/char_dev.c:285",
                "baselines": [
                  {
                    "major": 10,
                    "y": 1.05,
                    "col": 959977,
                    "dim": true,
                    "lbl": "M10: &misc_fops\n[drvType=1 可选]",
                    "title": "M10: MISC_MAJOR (vipmisc_device 仅 drvType=1 启用)",
                    "desc": "vip_drv_vipcore_device.c:429 仅在 insmod 参数 drvType=1 时调用 misc_register(&vipmisc_device)；默认 drvType=0 走上方 M199 共享横条。",
                    "loc": "vip_drv_vipcore_device.c:429"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op",
                    "private_data"
                  ],
                  "overrides": {
                    "f_op": "&file_operations [libVIPhal fd=3] ★"
                  }
                }
              ],
              "shell": {
                "badge": "S2 open /dev/vipcore",
                "badgeCls": "diff-mod",
                "dev": [
                  "~ /dev/vipcore [199:0]"
                ],
                "sys": [
                  "/sys/kernel/debug/viplite/dev0/mem_mapping"
                ],
                "proc": [
                  "+ /proc/self/fd/3 -> /dev/vipcore"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "struct",
              "shell"
            ]
          },
          {
            "label": "2/3 B:viphal_os_call_drv",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "vip_hal_os_c:viphal_os_call_drv",
            "focusBay": "xarray",
            "objects": [
              {
                "op": "~",
                "cat": "IOCTL",
                "name": "ioctl(fd=3, 30000, &ioctl_data)",
                "detail": "进入 drv_ioctl → vipdrv_interface_call 28 路 switch"
              }
            ],
            "hl": [
              229,
              233
            ],
            "note": "按 cmd_bytes[command] 组装 struct ioctl_data 发起 ioctl(device_fd, VIPDRV_IOCTL=30000, &data)。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "vipcore",
                "priv": "kdriver",
                "fopsLabel": "&file_operations\n[ioctl 30000]",
                "loc": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
                "rows": [
                  {
                    "key": "vipcore",
                    "path": "/dev/\nvipcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true,
                    "fopsLabel": "&file_operations"
                  }
                ]
              },
              "cdev": {
                "mode": "shared",
                "major": 199,
                "name": "vipcore",
                "lit": "pillar0",
                "barLabel": "M199 → drv_ioctl()\nVIPDRV_IOCTL=30000",
                "barTitle": "M199: register_chrdev(199, \"vipcore\", &file_operations)",
                "barDesc": "vip_drv_vipcore_device.c:449 调用 register_chrdev()，向 probes[199] 插入一整条 range=256 的共享横条（非多柱 alloc_chrdev_region）。",
                "barLoc": "vip_drv_vipcore_device.c:449 · fs/char_dev.c:285",
                "baselines": [
                  {
                    "major": 10,
                    "y": 1.05,
                    "col": 959977,
                    "dim": true,
                    "lbl": "M10: &misc_fops\n[drvType=1 可选]",
                    "title": "M10: MISC_MAJOR (vipmisc_device 仅 drvType=1 启用)",
                    "desc": "vip_drv_vipcore_device.c:429 仅在 insmod 参数 drvType=1 时调用 misc_register(&vipmisc_device)；默认 drvType=0 走上方 M199 共享横条。",
                    "loc": "vip_drv_vipcore_device.c:429"
                  }
                ]
              },
              "xa": {
                "hdrLabel": "drv_ioctl(30000)\nswitch(command) 28路",
                "title": "vipdrv_interface_call() 纯 C switch 分发",
                "loc": "vip_drv/src/vip_drv_interface.c:1194",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "ALLOC / SUBMIT ★",
                  "WRAP_USER_FD",
                  "LOCK_VA",
                  "QUERY_DATABASE"
                ]
              },
              "structs": [
                {
                  "structId": "ioctl_data",
                  "highlightFields": [
                    "command",
                    "error",
                    "bytes",
                    "buffer"
                  ],
                  "overrides": {
                    "command": "30000 → switch(command) ★"
                  }
                }
              ],
              "shell": {
                "badge": "tskTCB → Core0/1 RUN",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/vipcore [199:0]"
                ],
                "sys": [
                  "~ /sys/kernel/debug/viplite/dev0/task_dispatch",
                  "~ /sys/kernel/debug/viplite/dev0/core_loading",
                  "~ /sys/kernel/debug/viplite/dev0/vip_info"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/vipcore"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "xarray",
              "struct",
              "shell"
            ]
          },
          {
            "label": "3/3 C:viphal_os_uninit",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 2,
            "funcKey": "vip_hal_os_c:viphal_os_uninit",
            "focusBay": "vfs",
            "objects": [
              {
                "op": "-",
                "cat": "FD",
                "name": "close(device_fd=3)",
                "detail": "触发内核 drv_release()"
              }
            ],
            "hl": [
              121,
              125
            ],
            "note": "退出时关闭 /dev/vipcore fd 并释放用户态 HAL 上下文对象。",
            "modelState": {
              "vfs": {
                "stage": "created",
                "focusRow": "vipcore",
                "priv": "kdriver",
                "fopsLabel": "&def_chr_fops\n(已close)",
                "loc": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
                "rows": [
                  {
                    "key": "vipcore",
                    "path": "/dev/\nvipcore",
                    "rdev": "199:0",
                    "active": true,
                    "present": true,
                    "fopsLabel": "&file_operations"
                  }
                ]
              },
              "cdev": {
                "mode": "shared",
                "major": 199,
                "name": "vipcore",
                "lit": "pillar0",
                "barLabel": "M199 close(fd)",
                "barTitle": "M199: register_chrdev(199, \"vipcore\", &file_operations)",
                "barDesc": "vip_drv_vipcore_device.c:449 调用 register_chrdev()，向 probes[199] 插入一整条 range=256 的共享横条（非多柱 alloc_chrdev_region）。",
                "barLoc": "vip_drv_vipcore_device.c:449 · fs/char_dev.c:285",
                "baselines": [
                  {
                    "major": 10,
                    "y": 1.05,
                    "col": 959977,
                    "dim": true,
                    "lbl": "M10: &misc_fops\n[drvType=1 可选]",
                    "title": "M10: MISC_MAJOR (vipmisc_device 仅 drvType=1 启用)",
                    "desc": "vip_drv_vipcore_device.c:429 仅在 insmod 参数 drvType=1 时调用 misc_register(&vipmisc_device)；默认 drvType=0 走上方 M199 共享横条。",
                    "loc": "vip_drv_vipcore_device.c:429"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op"
                  ],
                  "overrides": {
                    "f_op": "- close(device_fd=3) → drv_release"
                  }
                }
              ],
              "shell": {
                "badge": "S1 device_create(199:0)",
                "badgeCls": "diff-add",
                "dev": [
                  "+ /dev/vipcore [199:0] (0666)"
                ],
                "sys": [
                  "+ /sys/class/vipcore_class/vipcore -> ../../devices/platform/npu/vipcore_class/vipcore",
                  "+ /sys/dev/char/199:0 -> ../../devices/platform/npu/vipcore_class/vipcore",
                  "+ /sys/kernel/debug/viplite/dev0/vip_info",
                  "+ /sys/kernel/debug/viplite/dev0/mem_mapping",
                  "+ /sys/kernel/debug/viplite/dev0/core_loading"
                ],
                "proc": [
                  "/proc/devices (199 vipcore)"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "struct",
              "shell"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "nbg_lk_c",
    "path": "nbg_linker/nbg_lk.c",
    "shortName": "nbg_lk.c",
    "title": "nbg_lk.c",
    "name": "nbg_lk.c",
    "badge": "libNBGlinker 核心 API",
    "pkg": "nbg_linker",
    "prov": "upstream",
    "isKernel": false,
    "lang": "c",
    "desc": "用户态 NBG 链接库 (libNBGlinker.so)：vip_create_network 纯用户态解析 \"VPMN\" (0 内核调用) → vip_prepare_network 40VA 补丁 → vip_run_network Y型分段下发。",
    "mounts": [
      "struct",
      "shell"
    ],
    "outline": [
      {
        "fn": "vip_get_version",
        "line": 26,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_init",
        "line": 36,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_destroy",
        "line": 54,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_query_hardware",
        "line": 70,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "nbglk_map_flash_address",
        "line": 144,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_create_network",
        "line": 216,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "vip_dup_network",
        "line": 314,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_weak_dup_network",
        "line": 450,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_create_network",
        "line": 513,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "vip_destroy_network",
        "line": 679,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_query_network",
        "line": 701,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_set_network",
        "line": 719,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_prepare_network",
        "line": 736,
        "chainId": "ch_nbg_flow",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "vip_query_input",
        "line": 788,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_query_output",
        "line": 807,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_set_input",
        "line": 825,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_set_output",
        "line": 842,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_run_network",
        "line": 858,
        "chainId": "ch_nbg_flow",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "vip_trigger_network",
        "line": 874,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_wait_network",
        "line": 889,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_cancel_network",
        "line": 910,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_finish_network",
        "line": 939,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_power_management",
        "line": 960,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_set_ppu_param",
        "line": 1020,
        "chainId": "ch_nbg_flow",
        "beatIdx": 0,
        "kind": "single"
      }
    ],
    "chains": {
      "ch_nbg_flow": {
        "id": "ch_nbg_flow",
        "title": "vip_create_network → vip_prepare_network → vip_run_network (用户态 SDK 链)",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headLabel": "H:model-hub / ta",
          "summary": "model-hub/ea65xx_runtime.cpp → libta_runtime.so → libNBGlinker.so (nbg_lk.c) → libVIPhal.so",
          "triggerSteps": [
            {
              "lbl": "U1: model-hub Inference",
              "depth": 0,
              "loc": "model-hub/src/hal/ea65xx_runtime.cpp:56-65",
              "desc": "通过 ta_runtime_load_model_from_file() 加载 CV 模型。"
            },
            {
              "lbl": "U2: ta-runtime-api.c",
              "depth": 1,
              "loc": "ta-runtime/src/ta-runtime-api.c:325,350,969",
              "desc": "Code-Graph 实证调用 vip_create/prepare/run_network。"
            }
          ],
          "soLibs": [
            {
              "shortName": "libta_runtime.so\nta-runtime-api.c",
              "kind": "so",
              "loc": "ta-runtime/src/ta-runtime-api.c:325,350,969",
              "desc": "CV 运行时直接调 NBG 三件套"
            },
            {
              "shortName": "libNBGlinker.so\nnbg_lk.c (本库)",
              "kind": "so",
              "loc": "nbg_linker/nbg_lk.c:513,736,858",
              "desc": "解析 VPMN 与 40VA 打桩"
            },
            {
              "shortName": "libVIPhal.so\nvip_hal_os.c",
              "kind": "bridge",
              "loc": "vip_hal/src/os/linux/vip_hal_os.c",
              "desc": "向下经 ioctl 申请显存并 SUBMIT_TASK"
            }
          ],
          "targetLabel": "libNBGlinker.so → libVIPhal.so → /dev/vipcore"
        },
        "mounts": [
          "struct",
          "shell"
        ],
        "mountNames": [
          "StructTower3D",
          "GenPoolBitmap3D (prepare)",
          "LinkedList1DStrip3D (segments)",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: vip_create_network",
            "funcKey": "nbg_lk_c:vip_create_network",
            "line": "nbg_lk.c:513",
            "sub": "L514 RAM 解析 \"VPMN\" 64B 与 16 段 (零 ioctl / 0 显存池)",
            "params": [
              {
                "name": "vip_network_t",
                "type": "struct",
                "val": "L514 RAM 解析 \"VPMN\" 64B 与 16 段 (零 ioctl / 0 显存池)",
                "structId": "vip_network_t"
              }
            ]
          },
          {
            "fn": "B: vip_prepare_network",
            "funcKey": "nbg_lk_c:vip_prepare_network",
            "line": "nbg_lk.c:736",
            "sub": "L736 nbglk_prepare_network: 分配显存池 + 40VA Patch + 分段",
            "params": [
              {
                "name": "nbg_fmt_descriptor_t",
                "type": "struct",
                "val": "L736 nbglk_prepare_network: 分配显存池 + 40VA Patch + 分段",
                "structId": "nbg_fmt_descriptor_t"
              }
            ]
          },
          {
            "fn": "C: vip_run_network",
            "funcKey": "nbg_lk_c:vip_run_network",
            "line": "nbg_lk.c:858",
            "sub": "L858 nbglk_run_network: Y型分段提交 SUBMIT_TASK + CPU Hook",
            "params": [
              {
                "name": "nbg_desc_operation_t",
                "type": "struct",
                "val": "L858 nbglk_run_network: Y型分段提交 SUBMIT_TASK + CPU Hook",
                "structId": "nbg_desc_operation_t"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L514 RAM 解析 \"VPMN\" 64B 与 16 段 (零 ioctl / 0 显存池)"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "L736 nbglk_prepare_network: 分配显存池 + 40VA Patch + 分段"
          }
        ],
        "beats": [
          {
            "label": "1/3 A:vip_create_network",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "nbg_lk_c:vip_create_network",
            "focusBay": "struct",
            "objects": [
              {
                "op": "+",
                "cat": "RAM",
                "name": "calloc(_vip_network)",
                "detail": "用户态构造 vip_network_t 实例 (0 内核调用)"
              },
              {
                "op": "?",
                "cat": "VPMN",
                "name": "parse \"VPMN\" 64B + 16 表",
                "detail": "校验版本与 VIP_FEATURE_MMU_40VA"
              }
            ],
            "hl": [
              513,
              517
            ],
            "note": "在用户态内存中构造 _vip_network，验证 magic=\"VPMN\" 并解析 nbg_fmt_descriptor_t 节区（尚不触发 ioctl 或申请 NPU 显存池）。",
            "modelState": {
              "structs": [
                {
                  "structId": "vip_network_t",
                  "highlightFields": [
                    "nbg_desc",
                    "create_type",
                    "network_state"
                  ],
                  "overrides": {
                    "create_type": "NBG_CREATE_NETWORK_FROM_MEMORY",
                    "network_state": "NONE (纯用户态 RAM 解析 · 0 ioctl ★)"
                  },
                  "runtimeDeps": {
                    "nbg_desc": {
                      "structId": "nbg_fmt_descriptor_t",
                      "badge": "\"VPMN\" 64B ★",
                      "highlightFields": [
                        "fixed",
                        "n_operations",
                        "n_layers"
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "SDK RAM (0 内核节点)",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": []
              }
            },
            "mounts": [
              "struct",
              "shell"
            ]
          },
          {
            "label": "2/3 B:vip_prepare_networ",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "nbg_lk_c:vip_prepare_network",
            "focusBay": "genpool",
            "objects": [
              {
                "op": "+",
                "cat": "MEM",
                "name": "ALLOC Coeff + memory_pool",
                "detail": "调 libVIPhal ioctl(6) 拿到 40VA 虚址"
              },
              {
                "op": "~",
                "cat": "PATCH",
                "name": "40VA 地址打桩重定位 ★",
                "detail": "改写命令流中的基址偏移补丁"
              },
              {
                "op": "+",
                "cat": "SEG",
                "name": "split segments[] (NPU+SW CPU)",
                "detail": "构造可执行 nbglk_segment_t 链表"
              }
            ],
            "hl": [
              736,
              740
            ],
            "note": "通过 libVIPhal ALLOC_VIDEOMEMORY 申请 Coeff 与 memory_pool，执行 40-bit VA 补丁重定位，切分 NPU/CPU Y型段。",
            "modelState": {
              "genpool": {
                "mode": "va_window",
                "hdrLabel": "memory_pool + Coeff 40VA 补丁映射完成",
                "lit": "chunk",
                "baseAddr": "0x0000_0040_0000_0000",
                "endAddr": "0x0000_0040_00ff_ffff",
                "sizeLabel": "16 MB",
                "order": 12,
                "pageKB": 4,
                "totalCells": 32,
                "totalBits": 4096,
                "chunkState": "alloc",
                "usedRuns": [
                  {
                    "start": 0,
                    "len": 6,
                    "label": "Coeff+Pool ★",
                    "lit": true
                  }
                ],
                "algo": "40VA Patch Reloc",
                "bitmapTitle": "② Coeff + memory_pool 40VA 虚址空间分配",
                "memStack": [
                  {
                    "range": "0x0000_0040_0040_0000 ~ 0x0000_0040_00ff_ffff",
                    "size": "12 MB",
                    "desc": "memory_pool (中间 FeatureMap 复用区)",
                    "pill": "★ 40VA Patched",
                    "edge": "top"
                  },
                  {
                    "range": "0x0000_0040_0000_0000 ~ 0x0000_0040_003f_ffff",
                    "size": "4 MB",
                    "desc": "coeff_data + nnCmds 权重指令流",
                    "pill": "Coeff 已映射",
                    "edge": "bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "vip_network_t",
                  "highlightFields": [
                    "memory_pool",
                    "coeff_data",
                    "segments",
                    "segment_num"
                  ],
                  "overrides": {
                    "memory_pool": "0x0000_0040_0040_0000 (40VA Patched ★)"
                  }
                }
              ],
              "shell": {
                "badge": "40VA STLB + page_gen++",
                "badgeCls": "diff-add",
                "dev": [
                  "/dev/vipcore [199:0]"
                ],
                "sys": [
                  "+ /sys/kernel/debug/viplite/dev0/mem_mapping",
                  "~ /sys/kernel/debug/viplite/dev0/dump_mmu_table"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/vipcore"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ]
          },
          {
            "label": "3/3 C:vip_run_network",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 2,
            "funcKey": "nbg_lk_c:vip_run_network",
            "focusBay": "list",
            "objects": [
              {
                "op": "~",
                "cat": "SUBMIT",
                "name": "SUBMIT_TASK (NPU Seg0/2) ★",
                "detail": "ioctl 进入内核 vipdrv_queue_write"
              },
              {
                "op": "~",
                "cat": "CPU",
                "name": "nbglk_cpu_layer (CPU Seg1)",
                "detail": "非硬件算子由 CPU Hook 接管"
              }
            ],
            "hl": [
              858,
              862
            ],
            "note": "遍历 network->segments 链：硬件段经 libVIPhal SUBMIT_TASK 提交内核，CPU Hook 段在用户态执行。",
            "modelState": {
              "list": {
                "listName": "segments[]",
                "hdrLabel": "nbglk_segment_t Y型执行分段链表",
                "structId": "nbg_desc_operation_t",
                "headLabel": "H:net->segments",
                "lockLabel": "network->repatch_mutex",
                "locked": false,
                "showKref": false,
                "nodes": [
                  "Seg0:NPU HW ★",
                  "Seg1:CPU Hook",
                  "Seg2:NPU HW"
                ],
                "litIdx": 0,
                "loc": "nbg_linker/nbg_lk.c:858-920"
              },
              "structs": [
                {
                  "structId": "nbg_desc_operation_t",
                  "highlightFields": [
                    "type",
                    "layer_index",
                    "seg_index",
                    "patch_index"
                  ],
                  "overrides": {
                    "seg_index": "Seg0(NPU) → Seg1(CPU) → Seg2(NPU) ★"
                  }
                }
              ],
              "shell": {
                "badge": "tskTCB → Core0/1 RUN",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/vipcore [199:0]"
                ],
                "sys": [
                  "~ /sys/kernel/debug/viplite/dev0/task_dispatch",
                  "~ /sys/kernel/debug/viplite/dev0/core_loading",
                  "~ /sys/kernel/debug/viplite/dev0/vip_info"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/vipcore"
                ]
              }
            },
            "mounts": [
              "list",
              "struct",
              "shell"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "vip_llm_cc",
    "path": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc",
    "shortName": "vip_llm.cc",
    "title": "vip_llm.cc",
    "name": "vip_llm.cc",
    "badge": "🛠 公司改 (libviplite_llm.so)",
    "pkg": "acuity_llm",
    "prov": "modified",
    "isKernel": false,
    "lang": "c",
    "desc": "vip_llm.cc 编译进 libvipllm.a 再链接成 libviplite_llm.so！串联 PhaseBase、Weight-Tie 共享与 KV-Cache 自回归。",
    "mounts": [
      "genpool",
      "struct",
      "shell"
    ],
    "outline": [
      {
        "fn": "llm_dump_engine_param",
        "line": 29,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "llm_init_encode_real_len",
        "line": 53,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "llm_init_real_len",
        "line": 108,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "llm_uninit_tokens_output",
        "line": 180,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "llm_init_tokens_output",
        "line": 191,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "llm_reset_model_param",
        "line": 203,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "llm_load_alm",
        "line": 301,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "llm_unload_alm",
        "line": 324,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "llm_preload_nbg_init",
        "line": 341,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "llm_preload_nbg_uninit",
        "line": 400,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "llm_prepare_engine",
        "line": 433,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "llm_unprepare_engine",
        "line": 469,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_llm_destroy_engine",
        "line": 485,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_llm_create_engine",
        "line": 505,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "vip_llm_prepare_engine",
        "line": 559,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_llm_query_engine",
        "line": 593,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_llm_set_engine",
        "line": 623,
        "chainId": "ch_llm_engine",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "vip_llm_run_engine",
        "line": 716,
        "chainId": "ch_llm_engine",
        "beatIdx": 1,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_llm_engine": {
        "id": "ch_llm_engine",
        "title": "vip_llm_create_engine → vip_llm_run_engine (libacuityllm_rt → libviplite_llm → libNBGlinker)",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headLabel": "H:acuityllm-cli",
          "summary": "acuityllm-cli-kv-cache.cc → libacuityllm_rt.so → libviplite_llm.so (+libvipllm.a) → libNBGlinker.so → libVIPhal.so",
          "triggerSteps": [
            {
              "lbl": "U1: acuityllm-cli-kv-cache",
              "depth": 0,
              "loc": "AcuityLLM_Runtime/examples/set_kv_cache/acuityllm-cli-kv-cache.cc:118,201",
              "desc": "大模型示例程序调 acuityllm_load_engine / acuityllm_generate。"
            },
            {
              "lbl": "U2: backend_viplite_llm.cc",
              "depth": 1,
              "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/backend_viplite_llm.cc:32,106",
              "desc": "libviplite_llm.so 第32/106行调用 vip_llm_create/run_engine。"
            }
          ],
          "soLibs": [
            {
              "shortName": "libacuityllm_rt.so\nmultimodal rt",
              "kind": "so",
              "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc",
              "desc": "多模态工厂与 ASR/VL/Text 调度"
            },
            {
              "shortName": "libviplite_llm.so\n(+libvipllm.a 本库)",
              "kind": "so",
              "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/CMakeLists.txt:52",
              "desc": "SHARED 插件链接本 vip_llm.cc 与 NBG"
            },
            {
              "shortName": "libNBGlinker.so\nvip_llm_network.cc",
              "kind": "so",
              "loc": "nbg_linker/nbg_lk.c",
              "desc": "加载各 Phase .nb 子网络并跑 vip_run_llm_task"
            },
            {
              "shortName": "libVIPhal.so\nvip_hal_os.c",
              "kind": "bridge",
              "loc": "vip_hal/src/os/linux/vip_hal_os.c",
              "desc": "经 LOCK_VA / SUBMIT_TASK 驱动 NPU"
            }
          ],
          "targetLabel": "libviplite_llm.so → libNBGlinker.so → libVIPhal.so"
        },
        "mounts": [
          "genpool",
          "struct",
          "shell"
        ],
        "mountNames": [
          "GenPoolBitmap3D (KV+Weight)",
          "StructTower3D (llm_engine_t/PhaseBase)",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: vip_llm_create_engine",
            "funcKey": "vip_llm_cc:vip_llm_create_engine",
            "line": "vip_llm.cc:505",
            "sub": "L505 调 vip_init() 与 llm_init_engine() 构造 PhaseBase 向量",
            "params": [
              {
                "name": "llm_engine_t",
                "type": "struct",
                "val": "L505 调 vip_init() 与 llm_init_engine() 构造 PhaseBase 向量",
                "structId": "llm_engine_t"
              }
            ]
          },
          {
            "fn": "B: vip_llm_run_engine",
            "funcKey": "vip_llm_cc:vip_llm_run_engine",
            "line": "vip_llm.cc:716",
            "sub": "L716 RoPE + Mask 准备与 PhaseBase::run() 自回归循环",
            "params": [
              {
                "name": "PhaseBase",
                "type": "struct",
                "val": "L716 RoPE + Mask 准备与 PhaseBase::run() 自回归循环",
                "structId": "PhaseBase"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L505 调 vip_init() 与 llm_init_engine() 构造 PhaseBase 向量"
          }
        ],
        "beats": [
          {
            "label": "1/2 A:vip_llm_create_eng",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "vip_llm_cc:vip_llm_create_engine",
            "focusBay": "struct",
            "objects": [
              {
                "op": "+",
                "cat": "LLM",
                "name": "vip_init() + _llm_engine ★",
                "detail": "初始化 libNBGlinker/libVIPhal 上下文并创建引擎"
              },
              {
                "op": "+",
                "cat": "MEM",
                "name": "KV-Cache + Share-Weight 40VA 池",
                "detail": "分配可复用 KV 与 Prefill/Decode 共享权重"
              },
              {
                "op": "+",
                "cat": "PHASE",
                "name": "llm->phases[] 向量构造",
                "detail": "挂载 Encode/ASR、Prefill、Decode PhaseBase"
              }
            ],
            "hl": [
              505,
              509
            ],
            "note": "初始化 Viplite SDK，解析 model_config.json，构建 Encode / Prefill / Decode PhaseBase 与共享权重/KV-Cache 张量池。",
            "modelState": {
              "genpool": {
                "mode": "va_window",
                "cardTitle": "① AcuityLLM Weight-Tie + KV-Cache 40VA 池 (2段)",
                "hdrLabel": "AcuityLLM 40VA 权重共享 + KV-Cache 池",
                "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm.cc:505",
                "order": 12,
                "pageKB": 4,
                "algo": "40VA Tensor Pool",
                "chunks": [
                  {
                    "name": "Weight-Tie",
                    "addr": "0x0000_0040_1000_0000",
                    "endAddr": "0x0000_0040_13ff_ffff",
                    "sizeLabel": "64 MB",
                    "totalBits": 16384,
                    "totalCells": 8,
                    "availLabel": "Prefill/Decode共用",
                    "active": true,
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 5,
                        "label": "权重共享",
                        "lit": true
                      }
                    ],
                    "holeAfter": {
                      "short": "◄ 空 192 MB ►",
                      "size": "192 MB",
                      "range": "0x0000_0040_1400_0000..0x0000_0040_1fff_ffff"
                    }
                  },
                  {
                    "name": "KV-Cache",
                    "addr": "0x0000_0040_2000_0000",
                    "endAddr": "0x0000_0040_21ff_ffff",
                    "sizeLabel": "32 MB",
                    "totalBits": 8192,
                    "totalCells": 8,
                    "availLabel": "自回归循环写",
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 3,
                        "label": "KV槽"
                      }
                    ]
                  }
                ],
                "memStack": [
                  {
                    "range": "0x0000_0040_2000_0000 ~ 0x0000_0040_21ff_ffff",
                    "size": "32 MB",
                    "desc": "KV-Cache 自回归滚动 40VA 缓冲",
                    "pill": "★ KV-Cache",
                    "edge": "top"
                  },
                  {
                    "range": "0x0000_0040_1000_0000 ~ 0x0000_0040_13ff_ffff",
                    "size": "64 MB",
                    "desc": "Prefill/Decode Weight-Tie 共享权重",
                    "pill": "★ 权重共享",
                    "edge": "bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "llm_engine_t",
                  "highlightFields": [
                    "phases",
                    "phase_count",
                    "tensor_count",
                    "kv_cache_size"
                  ],
                  "overrides": {
                    "phase_count": "3 (Encode / Prefill / Decode)"
                  },
                  "runtimeDeps": {
                    "phases": {
                      "structId": "PhaseBase",
                      "badge": "phases[3] ★",
                      "isListHead": true,
                      "headName": "phases",
                      "listNodes": [
                        {
                          "nodeName": "Phase[0]:Encode",
                          "lit": false,
                          "overrides": {
                            "m_cpu_time": "encode stage"
                          }
                        },
                        {
                          "nodeName": "Phase[1]:Prefill",
                          "lit": true,
                          "highlightFields": [
                            "m_phase_info"
                          ],
                          "overrides": {
                            "m_phase_info": "Prefill (prompt → KV ★)"
                          }
                        },
                        {
                          "nodeName": "Phase[2]:Decode",
                          "lit": false,
                          "highlightFields": [
                            "m_phase_info"
                          ],
                          "overrides": {
                            "m_phase_info": "Decode (token loop)"
                          }
                        }
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "libviplite_llm.so 初始化",
                "badgeCls": "diff-add",
                "dev": [
                  "~ /dev/vipcore [199:0]"
                ],
                "sys": [
                  "+ /sys/kernel/debug/viplite/dev0/mem_mapping"
                ],
                "proc": [
                  "+ /proc/self/fd/3 -> /dev/vipcore"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ]
          },
          {
            "label": "2/2 B:vip_llm_run_engine",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "vip_llm_cc:vip_llm_run_engine",
            "focusBay": "struct",
            "objects": [
              {
                "op": "~",
                "cat": "CPU",
                "name": "RoPE cos/sin + Mask 生成 ★",
                "detail": "写入 llm->rope_cos / rope_sin / mask 张量"
              },
              {
                "op": "~",
                "cat": "KV",
                "name": "PhaseBase::run() 自回归推进",
                "detail": "经 libNBGlinker + libVIPhal 跑批任务与更新 KV 偏移"
              },
              {
                "op": "?",
                "cat": "POST",
                "name": "Sampler / Top-P / ArgMax",
                "detail": "采样生成下一个 Token ID 并回填循环"
              }
            ],
            "hl": [
              716,
              720
            ],
            "note": "计算 RoPE cos/sin 与 Attention Mask，推进 PhaseBase::run()（KV 偏移更新 + LOCK_VA/SUBMIT_TASK），输出 logits 与 token。",
            "modelState": {
              "structs": [
                {
                  "structId": "PhaseBase",
                  "highlightFields": [
                    "m_phase_info",
                    "m_cpu_time"
                  ],
                  "overrides": {
                    "m_phase_info": "PhaseBase::run() → Decode iter ★"
                  },
                  "runtimeDeps": {
                    "m_phase_info": {
                      "structId": "llm_phase_info_t",
                      "badge": "phase_info ★",
                      "highlightFields": [
                        "current_iter",
                        "update_tensors",
                        "phase_status"
                      ]
                    }
                  }
                },
                {
                  "structId": "llm_tensor_t",
                  "highlightFields": [
                    "kv_cache",
                    "view_offset",
                    "update_type"
                  ],
                  "overrides": {
                    "view_offset": "token_pos × kv_stride ★"
                  }
                }
              ],
              "shell": {
                "badge": "tskTCB → Core0/1 RUN",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/vipcore [199:0]"
                ],
                "sys": [
                  "~ /sys/kernel/debug/viplite/dev0/task_dispatch",
                  "~ /sys/kernel/debug/viplite/dev0/core_loading",
                  "~ /sys/kernel/debug/viplite/dev0/vip_info"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/vipcore"
                ]
              }
            },
            "mounts": [
              "struct",
              "shell"
            ]
          }
        ]
      }
    }
  }
];
