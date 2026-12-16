// =====================================================================
// TAB 7 AST-VERIFIED DATA MODEL (FileFunctionWorkbench3D · 8 Files)
// All call chains, signatures, parameter structs & line ranges verified against
// Graphify Tree-sitter AST + verbatim C sources in drivers/dma-buf/ & fs/.
// Requires ./tab7_func_sources.js (loaded right before this file).
// =====================================================================
window.TAB7_WORKBENCH_FILES = [
  {
    "id": "dma_heap_c",
    "path": "drivers/dma-buf/dma-heap.c",
    "shortName": "dma-heap.c",
    "obj": "dma-heap.o",
    "prov": "modified",
    "summary": "【公司修改 · 全 17 函数】DMA-Heap 字符设备核心框架：按 AST 调用链分为 init / add / open / ioctl_alloc / kapi_alloc / find / total_size / put→release / free / helpers。",
    "outline": [
      {
        "fn": "dma_heap_ioctl",
        "line": 244,
        "chainId": "ch_alloc_abcd",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "dma_heap_ioctl_allocate",
        "line": 214,
        "chainId": "ch_alloc_abcd",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dma_heap_buffer_alloc_internal",
        "line": 170,
        "chainId": "ch_alloc_abcd",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "dma_heap_init",
        "line": 478,
        "chainId": "ch_init",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "dma_heap_devnode",
        "line": 473,
        "chainId": "ch_init",
        "beatIdx": 2,
        "kind": "callback"
      },
      {
        "fn": "dma_heap_add",
        "line": 383,
        "chainId": "ch_add",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_heap_open",
        "line": 197,
        "chainId": "ch_open",
        "beatIdx": 1,
        "kind": "single"
      },
      {
        "fn": "dma_heap_bufferfd_alloc",
        "line": 151,
        "chainId": "ch_kapi_alloc",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "dma_heap_buffer_alloc",
        "line": 118,
        "chainId": "ch_kapi_alloc",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dma_heap_buffer_free",
        "line": 99,
        "chainId": "ch_buf_free",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_heap_find",
        "line": 68,
        "chainId": "ch_find",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_heap_total_size",
        "line": 85,
        "chainId": "ch_total_size",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_heap_put",
        "line": 345,
        "chainId": "ch_put_rel",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "dma_heap_release",
        "line": 326,
        "chainId": "ch_put_rel",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dma_heap_get_drvdata",
        "line": 320,
        "chainId": "ch_helpers",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_heap_get_dev",
        "line": 364,
        "chainId": "ch_helpers",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_heap_get_name",
        "line": 377,
        "chainId": "ch_helpers",
        "beatIdx": 0,
        "kind": "single"
      }
    ],
    "chains": {
      "ch_alloc_abcd": {
        "id": "ch_alloc_abcd",
        "title": "dma_heap_ioctl(L244) → ioctl_allocate(L214) → buffer_alloc_internal(L170) → heap->ops->allocate + dma_buf_fd",
        "mounts": [
          "vfs",
          "xarray",
          "anon",
          "shell"
        ],
        "mountNames": [
          "VfsTripleMatrix3D",
          "XArrayDispatchRack3D",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: dma_heap_ioctl",
            "funcKey": "dma_heap_c:dma_heap_ioctl",
            "line": "dma-heap.c:244",
            "sub": "copy_from_user\nswitch(DMA_HEAP_IOCTL_ALLOC)",
            "params": [
              {
                "name": "file",
                "type": "struct file *",
                "val": "file#1 (fd=3)",
                "structId": "file",
                "members": [
                  [
                    "f_path.dentry",
                    "struct dentry *",
                    "\"/dev/dma_heap/carveout-heap\""
                  ],
                  [
                    "f_inode",
                    "struct inode *",
                    "i_rdev=250:0, i_fop=&def_chr_fops"
                  ],
                  [
                    "f_op",
                    "const struct file_operations *",
                    "&dma_heap_fops"
                  ],
                  [
                    "private_data",
                    "void *",
                    "&carveout_heap (XA[0])"
                  ],
                  [
                    "f_flags",
                    "unsigned int",
                    "O_RDWR | O_CLOEXEC"
                  ]
                ]
              },
              {
                "name": "ucmd",
                "type": "unsigned int",
                "val": "DMA_HEAP_IOCTL_ALLOC (0xc0184800)"
              },
              {
                "name": "arg",
                "type": "unsigned long",
                "val": "&user_alloc_data { len=4096, fd=0, fd_flags=O_RDWR|O_CLOEXEC }"
              }
            ]
          },
          {
            "fn": "B: dma_heap_ioctl_allocate",
            "funcKey": "dma_heap_c:dma_heap_ioctl_allocate",
            "line": "dma-heap.c:214",
            "sub": "校验 flags\n取 file->private_data",
            "params": [
              {
                "name": "file",
                "type": "struct file *",
                "val": "file#1 (priv=&carveout_heap)",
                "structId": "file",
                "members": [
                  [
                    "f_path.dentry",
                    "struct dentry *",
                    "\"/dev/dma_heap/carveout-heap\""
                  ],
                  [
                    "f_inode",
                    "struct inode *",
                    "i_rdev=250:0, i_fop=&def_chr_fops"
                  ],
                  [
                    "f_op",
                    "const struct file_operations *",
                    "&dma_heap_fops"
                  ],
                  [
                    "private_data",
                    "void *",
                    "&carveout_heap (XA[0])"
                  ],
                  [
                    "f_flags",
                    "unsigned int",
                    "O_RDWR | O_CLOEXEC"
                  ]
                ]
              },
              {
                "name": "data",
                "type": "void *",
                "val": "&kdata (struct dma_heap_allocation_data *)",
                "structId": "dma_heap_allocation_data",
                "members": [
                  [
                    "len",
                    "__u64",
                    "4096"
                  ],
                  [
                    "fd",
                    "__u32",
                    "0 (in) → 4 (out)"
                  ],
                  [
                    "fd_flags",
                    "__u32",
                    "O_RDWR | O_CLOEXEC"
                  ],
                  [
                    "heap_flags",
                    "__u64",
                    "0"
                  ]
                ]
              }
            ]
          },
          {
            "fn": "C: buffer_alloc_internal",
            "funcKey": "dma_heap_c:dma_heap_buffer_alloc_internal",
            "line": "dma-heap.c:170",
            "sub": "PAGE_ALIGN(len)\n调 heap->ops->allocate\n+ dma_buf_fd",
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "&carveout_heap (XA[0])",
                "structId": "dma_heap",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "ops",
                    "const struct dma_heap_ops *",
                    "&carveout_heap_ops (.allocate, .total_size)"
                  ],
                  [
                    "priv",
                    "void *",
                    "&carveout_priv"
                  ],
                  [
                    "heap_devt",
                    "dev_t",
                    "MKDEV(250, 0)"
                  ],
                  [
                    "heap_cdev",
                    "struct cdev",
                    "{ .ops=&dma_heap_fops, .dev=250:0 }"
                  ],
                  [
                    "refcount.refs",
                    "struct kref",
                    "1"
                  ]
                ]
              },
              {
                "name": "len",
                "type": "size_t",
                "val": "4096 (PAGE_ALIGN 后)"
              },
              {
                "name": "fd_flags",
                "type": "unsigned int",
                "val": "O_RDWR | O_CLOEXEC"
              },
              {
                "name": "heap_flags",
                "type": "unsigned int",
                "val": "0"
              }
            ]
          },
          {
            "fn": "D: ops->allocate\n+ dma_buf_fd()",
            "funcKey": "dma_buf_c:dma_buf_fd",
            "line": "carveout_heap.c / dma-buf.c:860",
            "sub": "导出 anon:dmabuf\nfd_install(4)",
            "isExternal": true,
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf (#1001)",
                "structId": "dma_buf",
                "members": [
                  [
                    "size",
                    "size_t",
                    "4096"
                  ],
                  [
                    "file",
                    "struct file *",
                    "file#2 (fd=4, anon:dmabuf)"
                  ],
                  [
                    "ops",
                    "const struct dma_buf_ops *",
                    "&carveout_heap_buf_ops"
                  ],
                  [
                    "exp_name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "priv",
                    "void *",
                    "struct carveout_heap_view *view"
                  ],
                  [
                    "resv",
                    "struct dma_resv *",
                    "&backing->resv"
                  ]
                ]
              },
              {
                "name": "flags",
                "type": "int",
                "val": "O_RDWR | O_CLOEXEC"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L289 直接调用"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "L229 传入 heap"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "dispatch",
            "label": "ops->alloc→fd"
          },
          {
            "from": 3,
            "to": 1,
            "kind": "return",
            "label": "L235 写回 fd=4"
          }
        ],
        "beats": [
          {
            "label": "1/4 A:dma_heap_ioctl",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "dma_heap_c:dma_heap_ioctl",
            "hl": [
              278,
              287,
              289
            ],
            "note": "【完整函数代码】A 拷贝用户态 dma_heap_allocation_data 进栈并分派到 B dma_heap_ioctl_allocate；此时尚未分配物理内存也无 fd=4。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "minor": "250:0",
                "priv": "XA[0]",
                "litFile": true
              },
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA"
              },
              "anon": {
                "state": "idle"
              },
              "shell": {
                "badge": "A→B: copy_from_user",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "/proc/self/fd/3 → &dma_heap_fops",
                  "~ copy_from_user(&alloc_data {len=4096})",
                  "(fd=4 尚未分配)"
                ]
              }
            }
          },
          {
            "label": "2/4 B:ioctl_allocate",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "dma_heap_c:dma_heap_ioctl_allocate",
            "hl": [
              217,
              229
            ],
            "note": "【完整函数代码】B 从 file->private_data 取出 open 时由 XArray[0] 绑定的 carveout-heap，检查 fd_flags/heap_flags 后调用 C。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "minor": "250:0",
                "priv": "XA[0]",
                "litFile": true
              },
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA"
              },
              "anon": {
                "state": "idle"
              },
              "shell": {
                "badge": "B→C: private_data=XA[0]",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "/proc/self/fd/3 (file#1)",
                  "~ private_data=XA[0] (&carveout_heap)",
                  "(即将进 heap->ops->allocate)"
                ]
              }
            }
          },
          {
            "label": "3/4 C:alloc_internal",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 2,
            "funcKey": "dma_heap_c:dma_heap_buffer_alloc_internal",
            "hl": [
              181,
              185
            ],
            "note": "【严格运行态】C 先执行 L185 heap->ops->allocate() 分配物理页，紧接着 L189 才调 dma_buf_fd()；在 allocate() 返回前尚未 fd_install。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "minor": "250:0",
                "priv": "XA[0]"
              },
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA"
              },
              "anon": {
                "state": "allocating"
              },
              "shell": {
                "badge": "C: allocate()分配中",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "/proc/self/fd/3 (file#1)",
                  "~ heap->ops->allocate() 进行中..."
                ]
              }
            }
          },
          {
            "label": "4/4 D:fd_install(4)",
            "activeNodeIdx": 3,
            "activeEdgeIdx": 3,
            "funcKey": "dma_heap_c:dma_heap_buffer_alloc_internal",
            "hl": [
              189,
              194
            ],
            "note": "【严格运行态】D (dma_buf_fd + dma_buf_ioctl_allocate L235) 把 anon:dmabuf #1001 绑定到 fd=4 并写回用户态结构体！",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "minor": "250:0",
                "priv": "XA[0]"
              },
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA"
              },
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "+ anon:dmabuf fd=4",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap (静态不变)"
                ],
                "sys": [],
                "proc": [
                  "/proc/self/fd/3 (file#1)",
                  "+ /proc/self/fd/4 → anon:dmabuf [&dma_buf_fops]"
                ]
              }
            }
          }
        ]
      },
      "ch_init": {
        "id": "ch_init",
        "title": "dma_heap_init(L478) + 回调配方 dma_heap_devnode(L473)",
        "mounts": [
          "cdev_map",
          "vfs",
          "shell"
        ],
        "mountNames": [
          "CdevMapProbesRack3D",
          "VfsTripleMatrix3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: dma_heap_init",
            "funcKey": "dma_heap_c:dma_heap_init",
            "line": "dma-heap.c:478",
            "sub": "alloc_chrdev_region\nclass_create + 挂 devnode",
            "params": [
              {
                "name": "(void)",
                "type": "void",
                "val": "无入参 (subsys_initcall 开机自动执行)"
              }
            ]
          },
          {
            "fn": "B: alloc_chrdev_region\n+ class_create",
            "funcKey": "char_dev_c:alloc_chrdev_region",
            "line": "char_dev.c:236 / class.c",
            "sub": "chrdevs[250]\n/sys/class/dma_heap/",
            "isExternal": true,
            "params": [
              {
                "name": "dev",
                "type": "dev_t *",
                "val": "&dma_heap_devt → 250:0"
              },
              {
                "name": "baseminor",
                "type": "unsigned",
                "val": "0"
              },
              {
                "name": "count",
                "type": "unsigned",
                "val": "128"
              },
              {
                "name": "name",
                "type": "const char *",
                "val": "\"dma_heap\""
              }
            ]
          },
          {
            "fn": "C: dma_heap_devnode",
            "funcKey": "dma_heap_c:dma_heap_devnode",
            "line": "dma-heap.c:473",
            "sub": "devtmpfs 后置回调\n\"dma_heap/%s\"",
            "params": [
              {
                "name": "dev",
                "type": "const struct device *",
                "val": "heap->heap_dev",
                "structId": "device"
              },
              {
                "name": "mode",
                "type": "umode_t *",
                "val": "NULL / &req.mode"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L482-486 占号+建类"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "dispatch",
            "label": "L491 挂载 class->devnode"
          }
        ],
        "beats": [
          {
            "label": "1/3 L482 占主设备号",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "dma_heap_c:dma_heap_init",
            "hl": [
              482
            ],
            "note": "只写 chrdevs[250]，cdev_map 尚为 0 柱；class_create() 也尚未执行！",
            "modelState": {
              "cdev": {
                "mode": "reserve",
                "lit": "reserve"
              },
              "vfs": {
                "stage": "none"
              },
              "shell": {
                "badge": "L482 chrdevs[250]",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/ (尚无 dma_heap/)"
                ],
                "sys": [
                  "/sys/class/ (dma_heap 尚未建)"
                ],
                "proc": [
                  "+ /proc/devices: 250 dma_heap (probes:0柱)"
                ]
              }
            }
          },
          {
            "label": "2/3 L486 class_create",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "dma_heap_c:dma_heap_init",
            "hl": [
              486
            ],
            "note": "class_create(\"dma_heap\") 立即在 sysfs 建空目录 /sys/class/dma_heap/，但 /dev 下仍无任何节点。",
            "modelState": {
              "cdev": {
                "mode": "reserve"
              },
              "vfs": {
                "stage": "class_only",
                "litClass": true
              },
              "shell": {
                "badge": "+ /sys/class/dma_heap/",
                "badgeCls": "",
                "dev": [
                  "/dev/ (仍无 /dev/dma_heap/)"
                ],
                "sys": [
                  "+ /sys/class/dma_heap/ (空类目录)"
                ],
                "proc": [
                  "250 dma_heap (probes:0柱)"
                ]
              }
            }
          },
          {
            "label": "3/3 L491 挂devnode回调",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "dma_heap_c:dma_heap_devnode",
            "hl": [
              473,
              475
            ],
            "note": "L491 只保存函数指针 dma_heap_devnode；等后续具体堆调 dma_heap_add()->device_create() 时才被 devtmpfs 回调拼出 \"dma_heap/<name>\"！",
            "modelState": {
              "cdev": {
                "mode": "reserve"
              },
              "vfs": {
                "stage": "class_only"
              },
              "shell": {
                "badge": "T0 init 就绪 (0 /dev 节点)",
                "badgeCls": "",
                "dev": [
                  "/dev/ (等后续 dma_heap_add 建目录)"
                ],
                "sys": [
                  "/sys/class/dma_heap/",
                  "+ devnode 回调 = dma_heap_devnode()"
                ],
                "proc": [
                  "250 dma_heap"
                ]
              }
            }
          }
        ]
      },
      "ch_add": {
        "id": "ch_add",
        "title": "dma_heap_add(L383) — 单函数内部四步写四模型 (XArray → cdev_map → devtmpfs → heap_list)",
        "mounts": [
          "xarray",
          "cdev_map",
          "vfs",
          "list",
          "shell"
        ],
        "mountNames": [
          "XArrayDispatchRack3D",
          "CdevMapProbesRack3D",
          "VfsTripleMatrix3D",
          "LinkedList1DStrip3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "dma_heap_add",
            "funcKey": "dma_heap_c:dma_heap_add",
            "line": "dma-heap.c:383-470",
            "sub": "kzalloc→xa_alloc\n→cdev_add→device_create\n→list_add(heap_list)",
            "params": [
              {
                "name": "exp_info",
                "type": "const struct dma_heap_export_info *",
                "val": "&exp_info (\"carveout-heap\")",
                "structId": "dma_heap_export_info",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "ops",
                    "const struct dma_heap_ops *",
                    "&carveout_heap_ops"
                  ],
                  [
                    "priv",
                    "void *",
                    "priv (pool=0xffff00008120... gen_pool)"
                  ]
                ]
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/4 L409 xa_alloc",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_add",
            "hl": [
              409,
              410,
              418
            ],
            "note": "从 dma_heap_minors XArray 抢占 minor=0，算出 heap_devt = MKDEV(250, 0)。此时 probes[250] 与 /dev 均为空。",
            "modelState": {
              "xarray": {
                "slots": 1,
                "litIdx": 0,
                "prefix": "XA"
              },
              "cdev": {
                "mode": "reserve"
              },
              "vfs": {
                "stage": "class_only"
              },
              "list": {
                "nodes": [],
                "litIdx": -1
              },
              "shell": {
                "badge": "1/4 xa_alloc → m=0",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/ (尚未 device_create)"
                ],
                "sys": [
                  "/sys/class/dma_heap/ (0 设备)"
                ],
                "proc": [
                  "+ XA[0] = carveout-heap (minor=0, cdev:0柱)"
                ]
              }
            }
          },
          {
            "label": "2/4 L420 cdev_add",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_add",
            "hl": [
              420,
              421
            ],
            "note": "cdev_init + cdev_add 把第一根柱插进 cdev_map->probes[250] 绑定唯一 &dma_heap_fops；/dev 仍未创建！",
            "modelState": {
              "xarray": {
                "slots": 1,
                "litIdx": -1,
                "prefix": "XA"
              },
              "cdev": {
                "mode": "pillar1",
                "lit": "pillar0"
              },
              "vfs": {
                "stage": "class_only"
              },
              "list": {
                "nodes": [],
                "litIdx": -1
              },
              "shell": {
                "badge": "2/4 cdev_add(250:0)",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/ (仍无 /dev 节点!)"
                ],
                "sys": [
                  "/sys/class/dma_heap/"
                ],
                "proc": [
                  "  XA[0] = carveout-heap",
                  "+ probes[250] 第1柱 m0 (&dma_heap_fops)"
                ]
              }
            }
          },
          {
            "label": "3/4 L428 device_create",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_add",
            "hl": [
              428,
              432
            ],
            "note": "device_create 调用 devnode 回调在 devtmpfs 建 /dev/dma_heap/carveout-heap，同时写 sysfs 符号链接！",
            "modelState": {
              "xarray": {
                "slots": 1,
                "litIdx": -1,
                "prefix": "XA"
              },
              "cdev": {
                "mode": "pillar1"
              },
              "vfs": {
                "stage": "dev_ready",
                "minor": "250:0",
                "priv": "未open"
              },
              "list": {
                "nodes": [],
                "litIdx": -1
              },
              "shell": {
                "badge": "3/4 + /dev/dma_heap/*",
                "badgeCls": "",
                "dev": [
                  "/dev/",
                  "+ └── dma_heap/",
                  "+     └─ carveout-heap [250:0]"
                ],
                "sys": [
                  "+ /sys/class/dma_heap/carveout-heap"
                ],
                "proc": [
                  "XA[0] · probes[250] m0"
                ]
              }
            }
          },
          {
            "label": "4/4 L456 list_add",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_add",
            "hl": [
              456,
              457
            ],
            "note": "最后一拍把 &heap->list 头插进成熟的 1D heap_list（kref=1），供 procfs 按名字遍历！",
            "modelState": {
              "xarray": {
                "slots": 1,
                "litIdx": -1,
                "prefix": "XA"
              },
              "cdev": {
                "mode": "pillar1"
              },
              "vfs": {
                "stage": "dev_ready",
                "minor": "250:0",
                "priv": "未open"
              },
              "list": {
                "nodes": [
                  "carveout"
                ],
                "litIdx": 0,
                "kref": 1,
                "listName": "heap_list",
                "locked": true
              },
              "shell": {
                "badge": "4/4 list_add 入 heap_list",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "/sys/class/dma_heap/carveout-heap"
                ],
                "proc": [
                  "  XA[0] · probes[250] m0",
                  "+ heap_list[0]: carveout-heap (kref=1) [★list_add]"
                ]
              }
            }
          }
        ]
      },
      "ch_open": {
        "id": "ch_open",
        "title": "dma_heap_open(L197) — chrdev_open 换表之后查 XArray[iminor] 绑 private_data",
        "mounts": [
          "vfs",
          "xarray",
          "cdev_map",
          "shell"
        ],
        "mountNames": [
          "VfsTripleMatrix3D",
          "XArrayDispatchRack3D",
          "CdevMapProbesRack3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "dma_heap_open",
            "funcKey": "dma_heap_c:dma_heap_open",
            "line": "dma-heap.c:197",
            "sub": "xa_load(iminor)\n写 file->private_data",
            "params": [
              {
                "name": "inode",
                "type": "struct inode *",
                "val": "inode (250:0)",
                "structId": "inode",
                "members": [
                  [
                    "i_mode",
                    "umode_t",
                    "S_IFCHR | 0600"
                  ],
                  [
                    "i_rdev",
                    "dev_t",
                    "250:0"
                  ],
                  [
                    "i_fop",
                    "const struct file_operations *",
                    "&def_chr_fops"
                  ],
                  [
                    "i_cdev",
                    "struct cdev *",
                    "&carveout_heap.heap_cdev"
                  ]
                ]
              },
              {
                "name": "file",
                "type": "struct file *",
                "val": "filp (fd=3)",
                "structId": "file",
                "members": [
                  [
                    "f_path.dentry",
                    "struct dentry *",
                    "\"/dev/dma_heap/carveout-heap\""
                  ],
                  [
                    "f_inode",
                    "struct inode *",
                    "i_rdev=250:0, i_fop=&def_chr_fops"
                  ],
                  [
                    "f_op",
                    "const struct file_operations *",
                    "&dma_heap_fops"
                  ],
                  [
                    "private_data",
                    "void *",
                    "NULL → &carveout_heap"
                  ],
                  [
                    "f_flags",
                    "unsigned int",
                    "O_RDWR | O_CLOEXEC"
                  ]
                ]
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/2 L201 xa_load查堆",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_open",
            "hl": [
              201,
              202
            ],
            "note": "进入 dma_heap_open 时 replace_fops 已把 file->f_op 换成共用 &dma_heap_fops；L201 用 iminor=0 O(1) 查 XArray！",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "minor": "250:0",
                "priv": "查找中...",
                "litFile": true
              },
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA"
              },
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0"
              },
              "shell": {
                "badge": "~ L201 xa_load(m=0)",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "~ fd=3 f_op=&dma_heap_fops · xa_load(m=0) 查找中"
                ]
              }
            }
          },
          {
            "label": "2/2 L208 绑定private_data",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_open",
            "hl": [
              208,
              209
            ],
            "note": "file->private_data = heap 写完！后续 ioctl(fd=3, ALLOC) 直接通过 private_data 调 carveout_heap_allocate()！",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "minor": "250:0",
                "priv": "XA[0]",
                "litFile": true
              },
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA"
              },
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0"
              },
              "shell": {
                "badge": "+ fd=3 就绪 (priv=XA[0])",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "+ fd=3 private_data=&carveout_heap (ops=carveout_ops)"
                ]
              }
            }
          }
        ]
      },
      "ch_kapi_alloc": {
        "id": "ch_kapi_alloc",
        "title": "内核内部调用链：dma_heap_bufferfd_alloc(L151) → dma_heap_buffer_alloc(L118)",
        "mounts": [
          "xarray",
          "anon",
          "shell"
        ],
        "mountNames": [
          "XArrayDispatchRack3D",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: bufferfd_alloc",
            "funcKey": "dma_heap_c:dma_heap_bufferfd_alloc",
            "line": "dma-heap.c:151",
            "sub": "内核调用导出 fd API",
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "&carveout_heap",
                "structId": "dma_heap",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "ops",
                    "const struct dma_heap_ops *",
                    "&carveout_heap_ops (.allocate, .total_size)"
                  ],
                  [
                    "priv",
                    "void *",
                    "&carveout_priv"
                  ],
                  [
                    "heap_devt",
                    "dev_t",
                    "MKDEV(250, 0)"
                  ],
                  [
                    "heap_cdev",
                    "struct cdev",
                    "{ .ops=&dma_heap_fops, .dev=250:0 }"
                  ],
                  [
                    "refcount.refs",
                    "struct kref",
                    "1"
                  ]
                ]
              },
              {
                "name": "len",
                "type": "size_t",
                "val": "4096"
              },
              {
                "name": "fd_flags",
                "type": "u32",
                "val": "O_CLOEXEC"
              },
              {
                "name": "heap_flags",
                "type": "u64",
                "val": "0"
              }
            ]
          },
          {
            "fn": "B: buffer_alloc",
            "funcKey": "dma_heap_c:dma_heap_buffer_alloc",
            "line": "dma-heap.c:118",
            "sub": "校验 flags & PAGE_ALIGN\n→ heap->ops->allocate",
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "&carveout_heap",
                "structId": "dma_heap",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "ops",
                    "const struct dma_heap_ops *",
                    "&carveout_heap_ops (.allocate, .total_size)"
                  ],
                  [
                    "priv",
                    "void *",
                    "&carveout_priv"
                  ],
                  [
                    "heap_devt",
                    "dev_t",
                    "MKDEV(250, 0)"
                  ],
                  [
                    "heap_cdev",
                    "struct cdev",
                    "{ .ops=&dma_heap_fops, .dev=250:0 }"
                  ],
                  [
                    "refcount.refs",
                    "struct kref",
                    "1"
                  ]
                ]
              },
              {
                "name": "len",
                "type": "size_t",
                "val": "4096"
              },
              {
                "name": "fd_flags",
                "type": "u32",
                "val": "O_CLOEXEC"
              },
              {
                "name": "heap_flags",
                "type": "u64",
                "val": "0"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L157 真正 AST 调用 edge"
          }
        ],
        "beats": [
          {
            "label": "1/2 A:bufferfd_alloc",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "dma_heap_c:dma_heap_bufferfd_alloc",
            "hl": [
              157,
              161
            ],
            "note": "供内核其它驱动直接要 fd 的 EXPORT_SYMBOL_GPL API；L157 调 B 拿到 dmabuf，再 L161 调 dma_buf_fd() 装句柄。",
            "modelState": {
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA"
              },
              "anon": {
                "state": "allocating"
              },
              "shell": {
                "badge": "A→B: dma_heap_buffer_alloc",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ 内核驱动调用 dma_heap_bufferfd_alloc()"
                ]
              }
            }
          },
          {
            "label": "2/2 B:buffer_alloc",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "dma_heap_c:dma_heap_buffer_alloc",
            "hl": [
              131,
              135
            ],
            "note": "B 校验 flags 与 PAGE_ALIGN(len) 后分发到 heap->ops->allocate() 导出 struct dma_buf *。",
            "modelState": {
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA"
              },
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "+ 导出 anon:dmabuf",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ anon:dmabuf #1001"
                ]
              }
            }
          }
        ]
      },
      "ch_buf_free": {
        "id": "ch_buf_free",
        "title": "dma_heap_buffer_free(L99) — 释放 buffer 引用 (独立包装 dma_buf_put)",
        "mounts": [
          "anon",
          "shell"
        ],
        "mountNames": [
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "dma_heap_buffer_free",
            "funcKey": "dma_heap_c:dma_heap_buffer_free",
            "line": "dma-heap.c:99",
            "sub": "直接转调 dma_buf_put(dmabuf)\n(不碰 heap_list!)",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf (#1001)",
                "structId": "dma_buf",
                "members": [
                  [
                    "size",
                    "size_t",
                    "4096"
                  ],
                  [
                    "file",
                    "struct file *",
                    "file#2 (fd=4, anon:dmabuf)"
                  ],
                  [
                    "ops",
                    "const struct dma_buf_ops *",
                    "&carveout_heap_buf_ops"
                  ],
                  [
                    "exp_name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "priv",
                    "void *",
                    "struct carveout_heap_view *view"
                  ],
                  [
                    "resv",
                    "struct dma_resv *",
                    "&backing->resv"
                  ]
                ]
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 L101 dma_buf_put",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_buffer_free",
            "hl": [
              99,
              101
            ],
            "note": "与 dma_heap_find / heap_list 毫无关系！只负责减少单个 dma_buf 的 fput(dmabuf->file) 引用计数。",
            "modelState": {
              "anon": {
                "state": "released"
              },
              "shell": {
                "badge": "- dma_buf_put(dmabuf)",
                "badgeCls": "diff-del",
                "dev": [],
                "sys": [],
                "proc": [
                  "- fput(dmabuf->file) → 触发 dma_buf_release"
                ]
              }
            }
          }
        ]
      },
      "ch_find": {
        "id": "ch_find",
        "title": "dma_heap_find(L68) — 按名遍历 heap_list 并 kref_get(+1)（由 dma-buf-proc.c:740 调用）",
        "mounts": [
          "list",
          "shell"
        ],
        "mountNames": [
          "LinkedList1DStrip3D(成熟Tab2模型)",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "dma_heap_find",
            "funcKey": "dma_heap_c:dma_heap_find",
            "line": "dma-heap.c:68-82",
            "sub": "持 heap_list_lock 扫链表\n命中后 kref_get(+1) 返回\n(不含 total_size!)",
            "params": [
              {
                "name": "name",
                "type": "const char *",
                "val": "\"carveout-heap\""
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/2 L72 持锁扫链表",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_find",
            "hl": [
              72,
              73,
              74
            ],
            "note": "【纠偏说明】AST 实证 dma_heap_find() 函数体内完全没有 dma_heap_total_size！它只持锁沿 heap_list 逐格 strcmp(h->name, name)。真实调用方请点左侧文件树里的 dma-buf-proc.c！",
            "modelState": {
              "list": {
                "nodes": [
                  "linux,cma",
                  "system",
                  "cacheable",
                  "carveout"
                ],
                "litIdx": 3,
                "kref": 1,
                "listName": "heap_list",
                "locked": true,
                "scanning": true
              },
              "shell": {
                "badge": "~ L73 list_for_each_entry 扫链",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ 持锁扫链: [0]cma→[1]sys→[2]cacheable→[3]carveout 命中!"
                ]
              }
            }
          },
          {
            "label": "2/2 L75 kref_get(+1)返回",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_find",
            "hl": [
              75,
              76,
              77
            ],
            "note": "命中 Slot[3] carveout-heap 后立即 kref_get(&h->refcount) 把引用计数 1→2，释放锁返回 struct dma_heap *h！",
            "modelState": {
              "list": {
                "nodes": [
                  "linux,cma",
                  "system",
                  "cacheable",
                  "carveout"
                ],
                "litIdx": 3,
                "kref": 2,
                "listName": "heap_list",
                "locked": false
              },
              "shell": {
                "badge": "+ kref 1→2 返回 h",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ carveout-heap refcount: 1 → 2 (kref_get)",
                  "  调用方用完须调 dma_heap_put(h)"
                ]
              }
            }
          }
        ]
      },
      "ch_total_size": {
        "id": "ch_total_size",
        "title": "dma_heap_total_size(L85) — [公司BSP扩展] 转调 heap->ops->total_size(heap)",
        "mounts": [
          "xarray",
          "shell"
        ],
        "mountNames": [
          "XArrayDispatchRack3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "dma_heap_total_size",
            "funcKey": "dma_heap_c:dma_heap_total_size",
            "line": "dma-heap.c:85-90",
            "sub": "虚表分发\nheap->ops->total_size(heap)",
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "&carveout_heap",
                "structId": "dma_heap",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "ops",
                    "const struct dma_heap_ops *",
                    "&carveout_heap_ops (.allocate, .total_size)"
                  ],
                  [
                    "priv",
                    "void *",
                    "&carveout_priv"
                  ],
                  [
                    "heap_devt",
                    "dev_t",
                    "MKDEV(250, 0)"
                  ],
                  [
                    "heap_cdev",
                    "struct cdev",
                    "{ .ops=&dma_heap_fops, .dev=250:0 }"
                  ],
                  [
                    "refcount.refs",
                    "struct kref",
                    "2 (procfs持有中)"
                  ]
                ]
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 L87 ops->total_size",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_total_size",
            "hl": [
              87,
              88
            ],
            "note": "独立框架包装函数（仅被 dma-buf-proc.c:743 调用）：如当前堆实现了 ops->total_size（例如 carveout_heap_total_size），返回物理池总大小，否则返回 0。",
            "modelState": {
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA"
              },
              "shell": {
                "badge": "ops->total_size(heap)",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ XA[0] carveout_heap_ops.total_size() → 64 MiB"
                ]
              }
            }
          }
        ]
      },
      "ch_put_rel": {
        "id": "ch_put_rel",
        "title": "dma_heap_put(L345) → kref==0 触发 dma_heap_release(L326) 全链路回收",
        "mounts": [
          "list",
          "cdev_map",
          "vfs",
          "shell"
        ],
        "mountNames": [
          "LinkedList1DStrip3D",
          "CdevMapProbesRack3D",
          "VfsTripleMatrix3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: dma_heap_put",
            "funcKey": "dma_heap_c:dma_heap_put",
            "line": "dma-heap.c:345",
            "sub": "mutex_lock(heap_list_lock)\nkref_put(..., release)",
            "params": [
              {
                "name": "h",
                "type": "struct dma_heap *",
                "val": "&carveout_heap",
                "structId": "dma_heap",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "ops",
                    "const struct dma_heap_ops *",
                    "&carveout_heap_ops (.allocate, .total_size)"
                  ],
                  [
                    "priv",
                    "void *",
                    "&carveout_priv"
                  ],
                  [
                    "heap_devt",
                    "dev_t",
                    "MKDEV(250, 0)"
                  ],
                  [
                    "heap_cdev",
                    "struct cdev",
                    "{ .ops=&dma_heap_fops, .dev=250:0 }"
                  ],
                  [
                    "refcount.refs",
                    "struct kref",
                    "1 → 0"
                  ]
                ]
              }
            ]
          },
          {
            "fn": "B: dma_heap_release",
            "funcKey": "dma_heap_c:dma_heap_release",
            "line": "dma-heap.c:326",
            "sub": "list_del→device_destroy\n→cdev_del→xa_erase→kfree",
            "params": [
              {
                "name": "ref",
                "type": "struct kref *",
                "val": "&heap->refcount (refs=0)",
                "structId": "kref",
                "members": [
                  [
                    "refcount.refs",
                    "atomic_t",
                    "0 (触发析构!)"
                  ]
                ]
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "L352 refcount==0 回调"
          }
        ],
        "beats": [
          {
            "label": "1/2 A:dma_heap_put",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "dma_heap_c:dma_heap_put",
            "hl": [
              351,
              352
            ],
            "note": "加 heap_list_lock 后执行 kref_put；只有当 refcount 归 0 时才会同步回调 B dma_heap_release()！",
            "modelState": {
              "list": {
                "nodes": [
                  "linux,cma",
                  "system",
                  "cacheable",
                  "carveout"
                ],
                "litIdx": 3,
                "kref": 1,
                "listName": "heap_list",
                "locked": true
              },
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0"
              },
              "vfs": {
                "stage": "dev_ready",
                "minor": "250:0",
                "priv": "未open"
              },
              "shell": {
                "badge": "~ L352 kref_put(1→0)",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "~ mutex_lock(&heap_list_lock) · kref_put(1→0)"
                ]
              }
            }
          },
          {
            "label": "2/2 B:release 摘除回收",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_release",
            "hl": [
              332,
              334,
              335,
              336,
              338
            ],
            "note": "L332-338 按严格逆序销毁：list_del 移出链表 → device_destroy 删 /dev & /sys → cdev_del 摘 cdev_map 柱 → xa_erase 清 XArray → kfree(heap)！",
            "modelState": {
              "list": {
                "nodes": [],
                "litIdx": -1,
                "state": "put_zero",
                "listName": "heap_list",
                "locked": true
              },
              "cdev": {
                "mode": "deleted"
              },
              "vfs": {
                "stage": "none"
              },
              "shell": {
                "badge": "- dma_heap_release 回收",
                "badgeCls": "diff-del",
                "dev": [
                  "- /dev/dma_heap/carveout-heap 已删"
                ],
                "sys": [
                  "- /sys/class/dma_heap/carveout-heap 已删"
                ],
                "proc": [
                  "- list_del / xa_erase(0) / kfree"
                ]
              }
            }
          }
        ]
      },
      "ch_helpers": {
        "id": "ch_helpers",
        "title": "Accessor Helpers: dma_heap_get_drvdata(L320) · get_dev(L364) · get_name(L377)",
        "mounts": [
          "xarray",
          "shell"
        ],
        "mountNames": [
          "XArrayDispatchRack3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "dma_heap_get_* Helpers",
            "funcKey": "dma_heap_c:dma_heap_get_drvdata",
            "line": "dma-heap.c:320 / 364 / 377",
            "sub": "heap->priv / heap_dev / name",
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "&carveout_heap",
                "structId": "dma_heap",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "ops",
                    "const struct dma_heap_ops *",
                    "&carveout_heap_ops (.allocate, .total_size)"
                  ],
                  [
                    "priv",
                    "void *",
                    "&carveout_priv"
                  ],
                  [
                    "heap_devt",
                    "dev_t",
                    "MKDEV(250, 0)"
                  ],
                  [
                    "heap_cdev",
                    "struct cdev",
                    "{ .ops=&dma_heap_fops, .dev=250:0 }"
                  ],
                  [
                    "refcount.refs",
                    "struct kref",
                    "1"
                  ]
                ]
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 读取字段封装",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_get_drvdata",
            "hl": [
              320,
              322
            ],
            "note": "点击左栏任意一个 helper 行即切换显示该函数自身完整源码：get_drvdata→priv，get_dev→heap_dev，get_name→name。",
            "modelState": {
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA"
              },
              "shell": {
                "badge": "只读字段封装",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ 读取 heap->priv / heap->heap_dev / heap->name"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "dma_buf_proc_c",
    "path": "drivers/dma-buf/dma-buf-proc.c",
    "shortName": "dma-buf-proc.c",
    "obj": "dma-buf-proc.o",
    "prov": "added",
    "summary": "【公司完全新增 · 全 27 函数】/proc/dma_buf/{heapinfo,umap} 实现：这里才是真正串联 dma_heap_find() → dma_heap_total_size() → dma_heap_put() 的真实调用链所在！",
    "outline": [
      {
        "fn": "dmabuf_proc_heapinfo_show",
        "line": 659,
        "chainId": "ch_proc_heapinfo",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "dma_buf_snapshot_alloc",
        "line": 335,
        "chainId": "ch_proc_heapinfo",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dmabuf_heap_stats_build",
        "line": 634,
        "chainId": "ch_proc_heapinfo",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "heapinfo_stat_find_or_create",
        "line": 594,
        "chainId": "ch_proc_heapinfo",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dmabuf_proc_entry_by_file",
        "line": 622,
        "chainId": "ch_proc_heapinfo",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "heap_find",
        "line": 88,
        "chainId": "ch_proc_heapinfo",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "pid_stat_find_or_create",
        "line": 100,
        "chainId": "ch_proc_heapinfo",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "pid_stat_try_add_file",
        "line": 136,
        "chainId": "ch_proc_heapinfo",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_snapshot_put",
        "line": 367,
        "chainId": "ch_proc_umap",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "dmabuf_proc_umap_show",
        "line": 563,
        "chainId": "ch_proc_umap",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "dma_buf_collect_holders",
        "line": 170,
        "chainId": "ch_proc_umap",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dmabuf_proc_emit",
        "line": 546,
        "chainId": "ch_proc_umap",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "dmabuf_proc_emit_children",
        "line": 502,
        "chainId": "ch_proc_umap",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "dmabuf_proc_print_entry",
        "line": 470,
        "chainId": "ch_proc_umap",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "print_holders",
        "line": 262,
        "chainId": "ch_proc_umap",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_init_procfs",
        "line": 841,
        "chainId": "ch_proc_init",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_buf_uninit_procfs",
        "line": 886,
        "chainId": "ch_proc_init",
        "beatIdx": 0,
        "kind": "single"
      }
    ],
    "chains": {
      "ch_proc_heapinfo": {
        "id": "ch_proc_heapinfo",
        "title": "【实证真链】dmabuf_proc_heapinfo_show(L659) → snapshot → dma_heap_find(L740) → total_size(L743) → put(L744)",
        "mounts": [
          "list",
          "anon",
          "shell"
        ],
        "mountNames": [
          "LinkedList1DStrip3D(heap_list)",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: dmabuf_proc_heapinfo_show",
            "funcKey": "dma_buf_proc_c:dmabuf_proc_heapinfo_show",
            "line": "dma-buf-proc.c:659",
            "sub": "cat /proc/dma_buf/heapinfo\n协调快照与按堆统计",
            "params": [
              {
                "name": "s",
                "type": "struct seq_file *",
                "val": "seq (\"/proc/dma_buf/heapinfo\")",
                "structId": "seq_file",
                "members": [
                  [
                    "buf",
                    "char *",
                    "proc 输出缓冲区"
                  ],
                  [
                    "size",
                    "size_t",
                    "PAGE_SIZE"
                  ]
                ]
              },
              {
                "name": "data",
                "type": "void *",
                "val": "NULL"
              }
            ]
          },
          {
            "fn": "B: snapshot_alloc\n+ stats_build",
            "funcKey": "dma_buf_proc_c:dmabuf_heap_stats_build",
            "line": "dma-buf-proc.c:335,634",
            "sub": "扫 db_list 统计\nused_bytes & obj_count",
            "params": [
              {
                "name": "b",
                "type": "struct heapinfo_builder *",
                "val": "&b (b.stats[])"
              },
              {
                "name": "snap",
                "type": "struct dma_buf_snapshot *",
                "val": "snap",
                "structId": "dma_buf_snapshot",
                "members": [
                  [
                    "entries",
                    "dma_buf_proc_entry *",
                    "所有活动 dmabuf"
                  ],
                  [
                    "count",
                    "unsigned int",
                    "obj count"
                  ]
                ]
              }
            ]
          },
          {
            "fn": "C: dma_heap_find\n→ dma_heap_total_size",
            "funcKey": "dma_heap_c:dma_heap_find",
            "line": "dma-heap.c:68,85",
            "sub": "由 heapinfo_show L740-743\n依次调用！kref 1→2",
            "isExternal": true,
            "params": [
              {
                "name": "name",
                "type": "const char *",
                "val": "b.stats[i].heap_name (\"carveout-heap\")"
              },
              {
                "name": "h",
                "type": "struct dma_heap *",
                "val": "find() 返回的 h",
                "structId": "dma_heap",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "ops",
                    "const struct dma_heap_ops *",
                    "&carveout_heap_ops (.allocate, .total_size)"
                  ],
                  [
                    "priv",
                    "void *",
                    "&carveout_priv"
                  ],
                  [
                    "heap_devt",
                    "dev_t",
                    "MKDEV(250, 0)"
                  ],
                  [
                    "heap_cdev",
                    "struct cdev",
                    "{ .ops=&dma_heap_fops, .dev=250:0 }"
                  ],
                  [
                    "refcount.refs",
                    "struct kref",
                    "2 (持锁保护)"
                  ]
                ]
              }
            ]
          },
          {
            "fn": "D: dma_heap_put(h)",
            "funcKey": "dma_heap_c:dma_heap_put",
            "line": "dma-heap.c:345",
            "sub": "L744 归还 kref 2→1\n打印 summary line",
            "isExternal": true,
            "params": [
              {
                "name": "h",
                "type": "struct dma_heap *",
                "val": "h (释放临时引用)",
                "structId": "dma_heap",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "ops",
                    "const struct dma_heap_ops *",
                    "&carveout_heap_ops (.allocate, .total_size)"
                  ],
                  [
                    "priv",
                    "void *",
                    "&carveout_priv"
                  ],
                  [
                    "heap_devt",
                    "dev_t",
                    "MKDEV(250, 0)"
                  ],
                  [
                    "heap_cdev",
                    "struct cdev",
                    "{ .ops=&dma_heap_fops, .dev=250:0 }"
                  ],
                  [
                    "refcount.refs",
                    "struct kref",
                    "2 → 1"
                  ]
                ]
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L670/676 快照统计"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "dispatch",
            "label": "L740 find→total_size"
          },
          {
            "from": 0,
            "to": 3,
            "kind": "direct",
            "label": "L744 put(h)"
          }
        ],
        "beats": [
          {
            "label": "1/4 B:快照统计已用字节",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "dma_buf_proc_c:dmabuf_proc_heapinfo_show",
            "hl": [
              670,
              676,
              731
            ],
            "note": "L670 dma_buf_snapshot_alloc 遍历 db_list 统计每个堆名已用字节，随后放掉快照再去查总大小。",
            "modelState": {
              "list": {
                "nodes": [
                  "linux,cma",
                  "system",
                  "cacheable",
                  "carveout"
                ],
                "litIdx": -1,
                "kref": 1,
                "listName": "heap_list"
              },
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "1/4 已收集 used_bytes",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ /proc/dma_buf/heapinfo 采集 dmabuf used_bytes 快照"
                ]
              }
            }
          },
          {
            "label": "2/4 L740 dma_heap_find",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "dma_buf_proc_c:dmabuf_proc_heapinfo_show",
            "hl": [
              740,
              742
            ],
            "note": "【跨文件真实调用】因为快照里只有字符串 heap_name，dmabuf_proc_heapinfo_show L740 调 dma_heap_find(b.stats[i].heap_name) 扫 heap_list 取回 h 并使 kref 1→2！",
            "modelState": {
              "list": {
                "nodes": [
                  "linux,cma",
                  "system",
                  "cacheable",
                  "carveout"
                ],
                "litIdx": 3,
                "kref": 2,
                "listName": "heap_list",
                "locked": true,
                "scanning": true
              },
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "~ L740 dma_heap_find(\"carveout-heap\")",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ L740 dma_heap_find() → 命中 [3] carveout (kref 1→2)"
                ]
              }
            }
          },
          {
            "label": "3/4 L743 dma_heap_total_size",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "dma_buf_proc_c:dmabuf_proc_heapinfo_show",
            "hl": [
              743
            ],
            "note": "只有当 h 非空且有 kref 保护时，dmabuf_proc_heapinfo_show L743 才调用 dma_heap_total_size(h) 取物理池总容量！",
            "modelState": {
              "list": {
                "nodes": [
                  "linux,cma",
                  "system",
                  "cacheable",
                  "carveout"
                ],
                "litIdx": 3,
                "kref": 2,
                "listName": "heap_list",
                "locked": false
              },
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "+ L743 total_size = 64 MiB",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ L743 total_size() = 64 MiB (carveout_heap_ops)"
                ]
              }
            }
          },
          {
            "label": "4/4 L744 dma_heap_put",
            "activeNodeIdx": 3,
            "activeEdgeIdx": 2,
            "funcKey": "dma_buf_proc_c:dmabuf_proc_heapinfo_show",
            "hl": [
              744,
              749
            ],
            "note": "拿完 total 立即在 L744 调 dma_heap_put(h) 把 kref 2→1，并 seq_printf 打印最终 /proc/dma_buf/heapinfo 汇总表！",
            "modelState": {
              "list": {
                "nodes": [
                  "linux,cma",
                  "system",
                  "cacheable",
                  "carveout"
                ],
                "litIdx": 3,
                "kref": 1,
                "listName": "heap_list",
                "locked": false
              },
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "+ /proc/dma_buf/heapinfo 输出就绪",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ /proc/dma_buf/heapinfo: carveout 4096/64MiB (1 objs)",
                  "~ L744 dma_heap_put(h) → kref 2→1"
                ]
              }
            }
          }
        ]
      },
      "ch_proc_umap": {
        "id": "ch_proc_umap",
        "title": "dmabuf_proc_umap_show(L563) → snapshot_alloc → collect_holders → proc_emit → snapshot_put",
        "mounts": [
          "list",
          "anon",
          "shell"
        ],
        "mountNames": [
          "LinkedList1DStrip3D",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: proc_umap_show",
            "funcKey": "dma_buf_proc_c:dmabuf_proc_umap_show",
            "line": "dma-buf-proc.c:563",
            "sub": "/proc/dma_buf/umap 入口",
            "params": [
              {
                "name": "s",
                "type": "struct seq_file *",
                "val": "seq (\"/proc/dma_buf/umap\")",
                "structId": "seq_file"
              },
              {
                "name": "data",
                "type": "void *",
                "val": "NULL"
              }
            ]
          },
          {
            "fn": "B: snapshot_alloc\n→ collect_holders",
            "funcKey": "dma_buf_proc_c:dma_buf_snapshot_alloc",
            "line": "dma-buf-proc.c:335,170",
            "sub": "抓 fdtable 持有者 PID",
            "params": [
              {
                "name": "(void)",
                "type": "void",
                "val": "遍历 task_struct->files"
              }
            ]
          },
          {
            "fn": "C: dmabuf_proc_emit",
            "funcKey": "dma_buf_proc_c:dmabuf_proc_emit",
            "line": "dma-buf-proc.c:546",
            "sub": "父子 subfd 缩进树形打印",
            "params": [
              {
                "name": "s",
                "type": "struct seq_file *",
                "val": "seq",
                "structId": "seq_file"
              },
              {
                "name": "snap",
                "type": "struct dma_buf_snapshot *",
                "val": "snap",
                "structId": "dma_buf_snapshot"
              }
            ]
          },
          {
            "fn": "D: snapshot_put",
            "funcKey": "dma_buf_proc_c:dma_buf_snapshot_put",
            "line": "dma-buf-proc.c:367",
            "sub": "fput/put_task_struct 释放",
            "params": [
              {
                "name": "snap",
                "type": "struct dma_buf_snapshot *",
                "val": "snap",
                "structId": "dma_buf_snapshot"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L567 snapshot_alloc"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct",
            "label": "L571 dmabuf_proc_emit"
          },
          {
            "from": 0,
            "to": 3,
            "kind": "direct",
            "label": "L572 snapshot_put"
          }
        ],
        "beats": [
          {
            "label": "1/4 A:umap_show",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "dma_buf_proc_c:dmabuf_proc_umap_show",
            "hl": [
              563,
              567
            ],
            "note": "先调 dma_buf_snapshot_alloc 获取完整无锁快照。",
            "modelState": {
              "list": {
                "nodes": [
                  "dmabuf #1001"
                ],
                "litIdx": 0,
                "kref": 1,
                "listName": "db_list"
              },
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "umap 采集快照",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ /proc/dma_buf/umap snapshot 采集中..."
                ]
              }
            }
          },
          {
            "label": "2/4 B:collect_holders",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "dma_buf_proc_c:dma_buf_collect_holders",
            "hl": [
              170,
              210
            ],
            "note": "扫描全进程 fdtable 匹配 is_dma_buf_file()，记录持有 dmabuf_fd 的 PID 与 comm。",
            "modelState": {
              "list": {
                "nodes": [
                  "dmabuf #1001"
                ],
                "litIdx": 0,
                "kref": 1,
                "listName": "db_list"
              },
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "扫描进程 fdtable",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ 扫描进程 fdtable → PID 1245 持有 fd=4"
                ]
              }
            }
          },
          {
            "label": "3/4 C:proc_emit",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "dma_buf_proc_c:dmabuf_proc_emit",
            "hl": [
              550,
              558,
              559
            ],
            "note": "按根 buffer 与 subfd 子视图递归树形输出到 seq_file。",
            "modelState": {
              "list": {
                "nodes": [
                  "dmabuf #1001"
                ],
                "litIdx": 0,
                "kref": 1,
                "listName": "db_list"
              },
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "+ /proc/dma_buf/umap",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ /proc/dma_buf/umap:",
                  "+ ino=1001 4096 carveout-heap holders=1245"
                ]
              }
            }
          },
          {
            "label": "4/4 D:snapshot_put",
            "activeNodeIdx": 3,
            "activeEdgeIdx": 2,
            "funcKey": "dma_buf_proc_c:dma_buf_snapshot_put",
            "hl": [
              367,
              371,
              373
            ],
            "note": "归还在快照期间临时持有的 struct file* 与 inode 引用。",
            "modelState": {
              "list": {
                "nodes": [
                  "dmabuf #1001"
                ],
                "litIdx": 0,
                "kref": 1,
                "listName": "db_list"
              },
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "umap 快照已释放",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "- snapshot_put() 释放临时快照"
                ]
              }
            }
          }
        ]
      },
      "ch_proc_init": {
        "id": "ch_proc_init",
        "title": "procfs 注册与注销: dma_buf_init_procfs(L841) / uninit(L886)",
        "mounts": [
          "shell"
        ],
        "mountNames": [
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "dma_buf_init_procfs",
            "funcKey": "dma_buf_proc_c:dma_buf_init_procfs",
            "line": "dma-buf-proc.c:841",
            "sub": "proc_mkdir(\"dma_buf\")",
            "params": [
              {
                "name": "(void)",
                "type": "void",
                "val": "void"
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 建 /proc/dma_buf/*",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_buf_proc_c:dma_buf_init_procfs",
            "hl": [
              845,
              850
            ],
            "note": "创建 /proc/dma_buf/umap 与 /proc/dma_buf/heapinfo 只读调试节点。",
            "modelState": {
              "shell": {
                "badge": "+ /proc/dma_buf/*",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ /proc/dma_buf/umap",
                  "+ /proc/dma_buf/heapinfo"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "carveout_heap_c",
    "path": "drivers/dma-buf/heaps/carveout_heap.c",
    "shortName": "carveout_heap.c",
    "obj": "carveout_heap.o",
    "prov": "added",
    "summary": "【公司完全新增 · 全 28 函数】基于 AST 修复真实调用关系：init→setup | allocate→do_allocate→backing_alloc→export_view | lookup_ioctl→export_view | subfd→export_view | phys→view_paddr | release→backing_put→backing_release。",
    "outline": [
      {
        "fn": "carveout_heap_init",
        "line": 755,
        "chainId": "ch_co_init",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_setup",
        "line": 564,
        "chainId": "ch_co_init",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_allocate",
        "line": 529,
        "chainId": "ch_co_alloc",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_cacheable_allocate",
        "line": 538,
        "chainId": "ch_co_alloc",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_do_allocate",
        "line": 506,
        "chainId": "ch_co_alloc",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_backing_alloc",
        "line": 119,
        "chainId": "ch_co_alloc",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_phys_map_add",
        "line": 80,
        "chainId": "ch_co_alloc",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_export_view",
        "line": 163,
        "chainId": "ch_co_alloc",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "carveout_lookup_ioctl",
        "line": 666,
        "chainId": "ch_co_lookup",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "carveout_heap_create_subfds",
        "line": 451,
        "chainId": "ch_co_subfd",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "carveout_heap_get_phys_addr",
        "line": 419,
        "chainId": "ch_co_phys",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_view_paddr",
        "line": 98,
        "chainId": "ch_co_phys",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_dma_buf_release",
        "line": 438,
        "chainId": "ch_co_release",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_backing_put",
        "line": 114,
        "chainId": "ch_co_release",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_backing_release",
        "line": 103,
        "chainId": "ch_co_release",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_phys_map_del",
        "line": 91,
        "chainId": "ch_co_release",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_attach",
        "line": 210,
        "chainId": "ch_co_ops",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "carveout_heap_detach",
        "line": 244,
        "chainId": "ch_co_ops",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "carveout_heap_map_dma_buf",
        "line": 258,
        "chainId": "ch_co_ops",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "carveout_heap_unmap_dma_buf",
        "line": 275,
        "chainId": "ch_co_ops",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "carveout_heap_dma_buf_begin_cpu_access",
        "line": 285,
        "chainId": "ch_co_ops",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "carveout_heap_dma_buf_end_cpu_access",
        "line": 302,
        "chainId": "ch_co_ops",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "carveout_heap_vm_fault",
        "line": 319,
        "chainId": "ch_co_ops",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "carveout_heap_mmap",
        "line": 338,
        "chainId": "ch_co_ops",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "carveout_heap_vmap",
        "line": 355,
        "chainId": "ch_co_ops",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "carveout_heap_vunmap",
        "line": 402,
        "chainId": "ch_co_ops",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "carveout_heap_get_parent",
        "line": 431,
        "chainId": "ch_co_ops",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "carveout_heap_total_size",
        "line": 547,
        "chainId": "ch_co_ops",
        "beatIdx": 0,
        "kind": "single"
      }
    ],
    "chains": {
      "ch_co_init": {
        "id": "ch_co_init",
        "title": "carveout_heap_init(L755) → carveout_heap_setup(L564) + misc_register(10:126)",
        "mounts": [
          "cdev_map",
          "vfs",
          "shell"
        ],
        "mountNames": [
          "CdevMapProbesRack3D(M250+M10)",
          "VfsTripleMatrix3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: carveout_heap_init",
            "funcKey": "carveout_heap_c:carveout_heap_init",
            "line": "carveout_heap.c:755",
            "sub": "扫 /reserved-memory\n+ L775 misc_register",
            "params": [
              {
                "name": "(void)",
                "type": "void",
                "val": "module_init 入口"
              }
            ]
          },
          {
            "fn": "B: carveout_heap_setup",
            "funcKey": "carveout_heap_c:carveout_heap_setup",
            "line": "carveout_heap.c:564",
            "sub": "gen_pool_add\n2次 dma_heap_add",
            "params": [
              {
                "name": "node",
                "type": "struct device_node *",
                "val": "dts(\"/reserved-memory/carved_out\")",
                "structId": "device_node",
                "members": [
                  [
                    "full_name",
                    "const char *",
                    "\"carveout\""
                  ],
                  [
                    "compatible",
                    "const char *",
                    "\"carved-out\""
                  ]
                ]
              }
            ]
          },
          {
            "fn": "C: dma_heap_add(M250)\n+ misc_register(M10)",
            "funcKey": "dma_heap_c:dma_heap_add",
            "line": "dma-heap.c:383 / misc.c",
            "sub": "250:0, 250:1 + 10:126",
            "isExternal": true,
            "params": [
              {
                "name": "exp_info",
                "type": "const struct dma_heap_export_info *",
                "val": "&exp_info",
                "structId": "dma_heap_export_info",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "ops",
                    "const struct dma_heap_ops *",
                    "&carveout_heap_ops"
                  ],
                  [
                    "priv",
                    "void *",
                    "priv (pool=0xffff00008120... gen_pool)"
                  ]
                ]
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L769 for_each_child"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "dma_heap_add"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "dispatch",
            "label": "misc_reg(10:126)"
          }
        ],
        "beats": [
          {
            "label": "1/3 init扫描DTS",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "carveout_heap_c:carveout_heap_init",
            "hl": [
              761,
              765,
              769
            ],
            "note": "S1 从 DTS /reserved-memory 匹配 compatible=\"carved-out\"，进入 B setup。",
            "modelState": {
              "cdev": {
                "mode": "reserve"
              },
              "vfs": {
                "stage": "class_only"
              },
              "shell": {
                "badge": "扫描 /reserved-memory",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/ (尚无 carveout)"
                ],
                "sys": [
                  "/sys/class/dma_heap/"
                ],
                "proc": [
                  "~ 扫描 DTS /reserved-memory (准备 carveout 物理池)"
                ]
              }
            }
          },
          {
            "label": "2/3 B:setup 建双堆",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "carveout_heap_c:carveout_heap_setup",
            "hl": [
              592,
              617,
              629
            ],
            "note": "同一个 gen_pool 通过 ops=&carveout_heap_ops 与 &carveout_heap_cacheable_ops 挂出 250:0 与 250:1！",
            "modelState": {
              "cdev": {
                "mode": "pillar1",
                "lit": "pillar0"
              },
              "vfs": {
                "stage": "dev_ready",
                "minor": "250:0",
                "priv": "未open"
              },
              "shell": {
                "badge": "+ 250:0 & 250:1 双堆",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/",
                  "+ ├─ carveout-heap [250:0]",
                  "+ ├─ ...-cacheable [250:1]"
                ],
                "sys": [
                  "+ /sys/class/dma_heap/*"
                ],
                "proc": [
                  "+ 250 dma_heap (probes柱:2)"
                ]
              }
            }
          },
          {
            "label": "3/3 L775 misc_register",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 2,
            "funcKey": "carveout_heap_c:carveout_heap_init",
            "hl": [
              775
            ],
            "note": "init 收尾调 misc_register(&carveout_lookup_dev) 挂入 M10 共享长条建出 /dev/carveout-lookup [10:126]。",
            "modelState": {
              "cdev": {
                "mode": "misc10",
                "lit": "misc"
              },
              "vfs": {
                "stage": "dev_ready",
                "minor": "250:0",
                "priv": "未open",
                "showMiscRow": true
              },
              "shell": {
                "badge": "+ /dev/carveout-lookup [10:126]",
                "badgeCls": "",
                "dev": [
                  "/dev/",
                  "├── dma_heap/* [250:0..1]",
                  "+ └── carveout-lookup [10:126]"
                ],
                "sys": [
                  "+ /sys/class/misc/carveout-lookup"
                ],
                "proc": [
                  "250 dma_heap | 10 misc"
                ]
              }
            }
          }
        ]
      },
      "ch_co_alloc": {
        "id": "ch_co_alloc",
        "title": "carveout_heap_allocate(L529) → do_allocate(L506) → backing_alloc(L119) → export_view(L163)",
        "mounts": [
          "xarray",
          "anon",
          "shell"
        ],
        "mountNames": [
          "XArrayDispatchRack3D(phys_map)",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: allocate\n(/cacheable_alloc)",
            "funcKey": "carveout_heap_c:carveout_heap_allocate",
            "line": "carveout_heap.c:529,538",
            "sub": "cacheable=false/true",
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "&carveout_heap",
                "structId": "dma_heap",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "ops",
                    "const struct dma_heap_ops *",
                    "&carveout_heap_ops (.allocate, .total_size)"
                  ],
                  [
                    "priv",
                    "void *",
                    "&carveout_priv"
                  ],
                  [
                    "heap_devt",
                    "dev_t",
                    "MKDEV(250, 0)"
                  ],
                  [
                    "heap_cdev",
                    "struct cdev",
                    "{ .ops=&dma_heap_fops, .dev=250:0 }"
                  ],
                  [
                    "refcount.refs",
                    "struct kref",
                    "1"
                  ]
                ]
              },
              {
                "name": "len",
                "type": "unsigned long",
                "val": "4096"
              },
              {
                "name": "fd_flags",
                "type": "u32",
                "val": "O_CLOEXEC"
              },
              {
                "name": "heap_flags",
                "type": "u64",
                "val": "0"
              }
            ]
          },
          {
            "fn": "B: do_allocate",
            "funcKey": "carveout_heap_c:carveout_heap_do_allocate",
            "line": "carveout_heap.c:506",
            "sub": "取 priv->pool\n串 backing + view",
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "&carveout_heap",
                "structId": "dma_heap",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "ops",
                    "const struct dma_heap_ops *",
                    "&carveout_heap_ops (.allocate, .total_size)"
                  ],
                  [
                    "priv",
                    "void *",
                    "&carveout_priv"
                  ],
                  [
                    "heap_devt",
                    "dev_t",
                    "MKDEV(250, 0)"
                  ],
                  [
                    "heap_cdev",
                    "struct cdev",
                    "{ .ops=&dma_heap_fops, .dev=250:0 }"
                  ],
                  [
                    "refcount.refs",
                    "struct kref",
                    "1"
                  ]
                ]
              },
              {
                "name": "len",
                "type": "unsigned long",
                "val": "4096"
              },
              {
                "name": "fd_flags",
                "type": "u32",
                "val": "O_CLOEXEC"
              },
              {
                "name": "heap_flags",
                "type": "u64",
                "val": "0"
              },
              {
                "name": "cacheable",
                "type": "bool",
                "val": "false"
              }
            ]
          },
          {
            "fn": "C: backing_alloc\n+ phys_map_add",
            "funcKey": "carveout_heap_c:carveout_heap_backing_alloc",
            "line": "carveout_heap.c:119,80",
            "sub": "gen_pool_alloc\nxa_store(carveout_phys_map)",
            "params": [
              {
                "name": "heap_priv",
                "type": "struct carveout_heap_priv *",
                "val": "priv (pool)",
                "structId": "carveout_heap_priv",
                "members": [
                  [
                    "heap",
                    "struct dma_heap *",
                    "&carveout_heap"
                  ],
                  [
                    "pool",
                    "struct gen_pool *",
                    "base=0x80000000 size=64M"
                  ]
                ]
              },
              {
                "name": "size",
                "type": "size_t",
                "val": "4096"
              },
              {
                "name": "cacheable",
                "type": "bool",
                "val": "false"
              }
            ]
          },
          {
            "fn": "D: export_view\n→ dma_buf_export",
            "funcKey": "carveout_heap_c:carveout_heap_export_view",
            "line": "carveout_heap.c:163",
            "sub": "包 struct view\n导出匿名 dma_buf",
            "params": [
              {
                "name": "backing",
                "type": "struct carveout_heap_backing *",
                "val": "backing(0x80000000)",
                "structId": "carveout_heap_backing",
                "members": [
                  [
                    "refcount.refs",
                    "struct kref",
                    "1"
                  ],
                  [
                    "heap",
                    "struct carveout_heap_priv *",
                    "&carveout_priv"
                  ],
                  [
                    "paddr",
                    "phys_addr_t",
                    "0x80000000"
                  ],
                  [
                    "size",
                    "size_t",
                    "4096 (0x1000)"
                  ],
                  [
                    "cacheable",
                    "bool",
                    "false (uncacheable)"
                  ]
                ]
              },
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "&carveout_heap",
                "structId": "dma_heap"
              },
              {
                "name": "cacheable",
                "type": "bool",
                "val": "false"
              },
              {
                "name": "offset",
                "type": "size_t",
                "val": "0"
              },
              {
                "name": "size",
                "type": "size_t",
                "val": "4096"
              },
              {
                "name": "fd_flags",
                "type": "u32",
                "val": "O_CLOEXEC"
              },
              {
                "name": "parent",
                "type": "struct dma_buf *",
                "val": "NULL"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L534 (..., cacheable)"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "L518 gen_pool 分配"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "dispatch",
            "label": "L522 传入 backing(offset=0)"
          }
        ],
        "beats": [
          {
            "label": "1/4 A:allocate分流",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "carveout_heap_c:carveout_heap_allocate",
            "hl": [
              529,
              534,
              535
            ],
            "note": "uncacheable 与 cacheable 两个入口只传不同 bool cacheable 后汇入 B do_allocate。",
            "modelState": {
              "xarray": {
                "slots": 2,
                "litIdx": 0,
                "prefix": "PHYS_XA"
              },
              "anon": {
                "state": "allocating"
              },
              "shell": {
                "badge": "A→B: do_allocate",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "~ carveout_heap_do_allocate(cacheable=false)"
                ]
              }
            }
          },
          {
            "label": "2/4 B:do_allocate",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "carveout_heap_c:carveout_heap_do_allocate",
            "hl": [
              512,
              518,
              522,
              524
            ],
            "note": "取出 gen_pool，协调 C 申请物理段 backing，再用 D 导出 0-offset 视图，最后 put 掉初始引用只留 view->backing 引用。",
            "modelState": {
              "xarray": {
                "slots": 2,
                "litIdx": 0,
                "prefix": "PHYS_XA"
              },
              "anon": {
                "state": "allocating"
              },
              "shell": {
                "badge": "B: 协调 backing + view",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap"
                ],
                "sys": [],
                "proc": [
                  "~ 取出 heap_priv->pool · 即将调 backing_alloc()"
                ]
              }
            }
          },
          {
            "label": "3/4 C:backing_alloc",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "carveout_heap_c:carveout_heap_backing_alloc",
            "hl": [
              131,
              147,
              152
            ],
            "note": "L131 gen_pool_alloc 切物理段，L152 xa_store(&carveout_phys_map, paddr>>PAGE_SHIFT, backing) 登记物理反查表。",
            "modelState": {
              "xarray": {
                "slots": 2,
                "litIdx": 0,
                "prefix": "PHYS_XA"
              },
              "anon": {
                "state": "allocating"
              },
              "shell": {
                "badge": "+ gen_pool_alloc & phys_map",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap"
                ],
                "sys": [],
                "proc": [
                  "+ backing(paddr=0x80000000, size=4096)",
                  "+ carveout_phys_map[0x80000] = backing"
                ]
              }
            }
          },
          {
            "label": "4/4 D:export_view",
            "activeNodeIdx": 3,
            "activeEdgeIdx": 2,
            "funcKey": "carveout_heap_c:carveout_heap_export_view",
            "hl": [
              190,
              193,
              197,
              199
            ],
            "note": "建立 1:M 偏移视图 view（kref_get(backing)）并通过 dma_buf_export 建 anon:dmabuf #1001。",
            "modelState": {
              "xarray": {
                "slots": 2,
                "litIdx": 0,
                "prefix": "PHYS_XA"
              },
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "+ view→dma_buf_export",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap"
                ],
                "sys": [],
                "proc": [
                  "+ anon:dmabuf #1001 (dmabuf->priv = view)",
                  "+ view->backing refcount=1 (put后)"
                ]
              }
            }
          }
        ]
      },
      "ch_co_lookup": {
        "id": "ch_co_lookup",
        "title": "carveout_lookup_ioctl(L666) → export_view(L163) + dma_buf_fd(L860) [M10 misc 物理反查]",
        "mounts": [
          "cdev_map",
          "xarray",
          "anon",
          "shell"
        ],
        "mountNames": [
          "CdevMapProbesRack3D(M10)",
          "XArray(carveout_phys_map)",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: carveout_lookup_ioctl",
            "funcKey": "carveout_heap_c:carveout_lookup_ioctl",
            "line": "carveout_heap.c:666",
            "sub": "xa_for_each(&carveout_phys_map)\n继承 backing->cacheable",
            "params": [
              {
                "name": "file",
                "type": "struct file *",
                "val": "/dev/carveout-lookup (10:126)",
                "structId": "file"
              },
              {
                "name": "cmd",
                "type": "unsigned int",
                "val": "CARVEOUT_HEAP_IOCTL_LOOKUP_BY_PHYS"
              },
              {
                "name": "arg",
                "type": "unsigned long",
                "val": "&data { phys=0x80000080, len=1024 }"
              }
            ]
          },
          {
            "fn": "B: export_view\n+ dma_buf_fd",
            "funcKey": "carveout_heap_c:carveout_heap_export_view",
            "line": "carveout_heap.c:163",
            "sub": "L721 创建 offset 视图\nL729 发放独立 dmabuf fd",
            "params": [
              {
                "name": "backing",
                "type": "struct carveout_heap_backing *",
                "val": "backing(0x80000000)",
                "structId": "carveout_heap_backing",
                "members": [
                  [
                    "refcount.refs",
                    "struct kref",
                    "2 (原+lookup新视图)"
                  ],
                  [
                    "heap",
                    "struct carveout_heap_priv *",
                    "&carveout_priv"
                  ],
                  [
                    "paddr",
                    "phys_addr_t",
                    "0x80000000"
                  ],
                  [
                    "size",
                    "size_t",
                    "4096 (0x1000)"
                  ],
                  [
                    "cacheable",
                    "bool",
                    "false (uncacheable)"
                  ]
                ]
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L721 export_view → L729 dma_buf_fd"
          }
        ],
        "beats": [
          {
            "label": "1/2 L692 查 carveout_phys_map",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "carveout_heap_c:carveout_lookup_ioctl",
            "hl": [
              691,
              692,
              696,
              700
            ],
            "note": "持 xa_lock 扫描 carveout_phys_map 找到覆盖 [data.phys, data.phys+data.len] 的 backing，先 kref_get 保活！",
            "modelState": {
              "cdev": {
                "mode": "misc10",
                "lit": "misc"
              },
              "xarray": {
                "slots": 2,
                "litIdx": 0,
                "prefix": "PHYS_XA"
              },
              "anon": {
                "state": "allocating"
              },
              "shell": {
                "badge": "~ L692 xa_for_each 命中 backing",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/carveout-lookup [10:126]"
                ],
                "sys": [],
                "proc": [
                  "~ xa_for_each(carveout_phys_map) → 命中 0x80000000 (kref 1→2)"
                ]
              }
            }
          },
          {
            "label": "2/2 L721 export_view 导视图 fd",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "carveout_heap_c:carveout_lookup_ioctl",
            "hl": [
              721,
              725,
              729,
              733
            ],
            "note": "严格只调 export_view(offset) + backing_put + dma_buf_fd（AST 实证：本函数从不调用 create_subfds 或 get_phys_addr！）。",
            "modelState": {
              "cdev": {
                "mode": "misc10",
                "lit": "misc"
              },
              "xarray": {
                "slots": 2,
                "litIdx": 0,
                "prefix": "PHYS_XA"
              },
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "+ 跨进程视图 fd 就位",
                "badgeCls": "",
                "dev": [
                  "/dev/carveout-lookup [10:126]"
                ],
                "sys": [],
                "proc": [
                  "+ 新 fd → view(offset=0x80, 共享同backing)"
                ]
              }
            }
          }
        ]
      },
      "ch_co_subfd": {
        "id": "ch_co_subfd",
        "title": "carveout_heap_create_subfds(L451) → export_view(L163) [由 dma_buf_create_subfds 调用]",
        "mounts": [
          "anon",
          "shell"
        ],
        "mountNames": [
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "carveout_heap_create_subfds",
            "funcKey": "carveout_heap_c:carveout_heap_create_subfds",
            "line": "carveout_heap.c:451",
            "sub": "循环切分 descs[i]\n调 export_view 持 parent",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "parent dmabuf",
                "structId": "dma_buf",
                "members": [
                  [
                    "size",
                    "size_t",
                    "4096"
                  ],
                  [
                    "file",
                    "struct file *",
                    "file#2 (fd=4, anon:dmabuf)"
                  ],
                  [
                    "ops",
                    "const struct dma_buf_ops *",
                    "&carveout_heap_buf_ops"
                  ],
                  [
                    "exp_name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "priv",
                    "void *",
                    "struct carveout_heap_view *view"
                  ],
                  [
                    "resv",
                    "struct dma_resv *",
                    "&backing->resv"
                  ]
                ]
              },
              {
                "name": "descs",
                "type": "const struct dma_buf_subfd_desc *",
                "val": "[{off=0,len=4096}, ...]"
              },
              {
                "name": "count",
                "type": "u32",
                "val": "2"
              },
              {
                "name": "children",
                "type": "struct dma_buf **",
                "val": "out children[2]"
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 L473 切片导出子视图",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_create_subfds",
            "hl": [
              461,
              473,
              477
            ],
            "note": "校验 PAGE_SIZE 对齐和越界后，调用 carveout_heap_export_view(..., parent_view->offset + descs[i].offset, ..., dmabuf) 生成共享 backing 的子视图。",
            "modelState": {
              "anon": {
                "state": "ioctl_ready",
                "ioctlLit": "SUBFD"
              },
              "shell": {
                "badge": "+ SUBFD 切片子 view",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ children[0..1] 共享 parent backing (kref++)"
                ]
              }
            }
          }
        ]
      },
      "ch_co_phys": {
        "id": "ch_co_phys",
        "title": "carveout_heap_get_phys_addr(L419) → carveout_heap_view_paddr(L98) [由 dma_buf_get_phys_addr 调用]",
        "mounts": [
          "xarray",
          "anon",
          "shell"
        ],
        "mountNames": [
          "XArray(carveout_phys_map)",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: get_phys_addr",
            "funcKey": "carveout_heap_c:carveout_heap_get_phys_addr",
            "line": "carveout_heap.c:419",
            "sub": "dmabuf->priv → view",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf(#1001)",
                "structId": "dma_buf",
                "members": [
                  [
                    "size",
                    "size_t",
                    "4096"
                  ],
                  [
                    "file",
                    "struct file *",
                    "file#2 (fd=4, anon:dmabuf)"
                  ],
                  [
                    "ops",
                    "const struct dma_buf_ops *",
                    "&carveout_heap_buf_ops"
                  ],
                  [
                    "exp_name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "priv",
                    "void *",
                    "struct carveout_heap_view *view"
                  ],
                  [
                    "resv",
                    "struct dma_resv *",
                    "&backing->resv"
                  ]
                ]
              },
              {
                "name": "addr",
                "type": "dma_addr_t *",
                "val": "out &addr"
              },
              {
                "name": "len",
                "type": "size_t *",
                "val": "out &len"
              }
            ]
          },
          {
            "fn": "B: view_paddr",
            "funcKey": "carveout_heap_c:carveout_heap_view_paddr",
            "line": "carveout_heap.c:98",
            "sub": "backing->paddr + view->offset",
            "params": [
              {
                "name": "view",
                "type": "struct carveout_heap_view *",
                "val": "dmabuf->priv",
                "structId": "carveout_heap_view",
                "members": [
                  [
                    "backing",
                    "carveout_heap_backing *",
                    "0x80000000"
                  ],
                  [
                    "offset",
                    "size_t",
                    "0x80"
                  ],
                  [
                    "size",
                    "size_t",
                    "4096"
                  ]
                ]
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L424 直接调用"
          }
        ],
        "beats": [
          {
            "label": "1/2 A:get_phys_addr",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "carveout_heap_c:carveout_heap_get_phys_addr",
            "hl": [
              422,
              424,
              425
            ],
            "note": "响应 DMA_BUF_IOCTL_PHYS：取出 view，调用 B 计算物理地址 + offset。",
            "modelState": {
              "xarray": {
                "slots": 2,
                "litIdx": 0,
                "prefix": "PHYS_XA"
              },
              "anon": {
                "state": "ioctl_ready",
                "ioctlLit": "PHYS"
              },
              "shell": {
                "badge": "DMA_BUF_IOCTL_PHYS",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ ioctl(DMA_BUF_IOCTL_PHYS) → 0x80000080 (len=4096)"
                ]
              }
            }
          },
          {
            "label": "2/2 B:view_paddr",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "carveout_heap_c:carveout_heap_view_paddr",
            "hl": [
              98,
              100
            ],
            "note": "子视图 view 自动叠加自身 offset，无需额外查表。",
            "modelState": {
              "xarray": {
                "slots": 2,
                "litIdx": 0,
                "prefix": "PHYS_XA"
              },
              "anon": {
                "state": "ioctl_ready",
                "ioctlLit": "PHYS"
              },
              "shell": {
                "badge": "paddr + view->offset",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ backing->paddr + view->offset = 0x80000080"
                ]
              }
            }
          }
        ]
      },
      "ch_co_release": {
        "id": "ch_co_release",
        "title": "carveout_heap_dma_buf_release(L438) → backing_put(L114) → backing_release(L103) → phys_map_del(L91)",
        "mounts": [
          "xarray",
          "anon",
          "shell"
        ],
        "mountNames": [
          "XArray(carveout_phys_map)",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: dma_buf_release",
            "funcKey": "carveout_heap_c:carveout_heap_dma_buf_release",
            "line": "carveout_heap.c:438",
            "sub": "put parent + put backing",
            "params": [
              {
                "name": "buf",
                "type": "struct dma_buf *",
                "val": "dmabuf(#1001)",
                "structId": "dma_buf",
                "members": [
                  [
                    "size",
                    "size_t",
                    "4096"
                  ],
                  [
                    "file",
                    "struct file *",
                    "file#2 (fd=4, anon:dmabuf)"
                  ],
                  [
                    "ops",
                    "const struct dma_buf_ops *",
                    "&carveout_heap_buf_ops"
                  ],
                  [
                    "exp_name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "priv",
                    "void *",
                    "struct carveout_heap_view *view"
                  ],
                  [
                    "resv",
                    "struct dma_resv *",
                    "&backing->resv"
                  ]
                ]
              }
            ]
          },
          {
            "fn": "B: backing_put",
            "funcKey": "carveout_heap_c:carveout_heap_backing_put",
            "line": "carveout_heap.c:114",
            "sub": "kref_put(..., release)",
            "params": [
              {
                "name": "backing",
                "type": "struct carveout_heap_backing *",
                "val": "view->backing",
                "structId": "carveout_heap_backing",
                "members": [
                  [
                    "refcount.refs",
                    "struct kref",
                    "1→0"
                  ],
                  [
                    "heap",
                    "struct carveout_heap_priv *",
                    "&carveout_priv"
                  ],
                  [
                    "paddr",
                    "phys_addr_t",
                    "0x80000000"
                  ],
                  [
                    "size",
                    "size_t",
                    "4096 (0x1000)"
                  ],
                  [
                    "cacheable",
                    "bool",
                    "false (uncacheable)"
                  ]
                ]
              }
            ]
          },
          {
            "fn": "C: backing_release\n+ phys_map_del",
            "funcKey": "carveout_heap_c:carveout_heap_backing_release",
            "line": "carveout_heap.c:103,91",
            "sub": "xa_erase + gen_pool_free",
            "params": [
              {
                "name": "ref",
                "type": "struct kref *",
                "val": "&backing->refcount (refs=0)",
                "structId": "kref"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L447 backing_put"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "L116 kref==0 回调"
          }
        ],
        "beats": [
          {
            "label": "1/3 A:view释放",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "carveout_heap_c:carveout_heap_dma_buf_release",
            "hl": [
              443,
              444,
              447
            ],
            "note": "若有 parent 则 dma_buf_put(parent)，再调 B backing_put 并 kfree(view)。",
            "modelState": {
              "xarray": {
                "slots": 2,
                "litIdx": 0,
                "prefix": "PHYS_XA"
              },
              "anon": {
                "state": "released"
              },
              "shell": {
                "badge": "- kfree(view)",
                "badgeCls": "diff-del",
                "dev": [],
                "sys": [],
                "proc": [
                  "- 释放 view, backing_put()"
                ]
              }
            }
          },
          {
            "label": "2/3 B:backing_put",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "carveout_heap_c:carveout_heap_backing_put",
            "hl": [
              114,
              116
            ],
            "note": "最后一个共享 view 关闭时 refcount 降到 0，才触发 C 回收物理段。",
            "modelState": {
              "xarray": {
                "slots": 2,
                "litIdx": 0,
                "prefix": "PHYS_XA"
              },
              "anon": {
                "state": "released"
              },
              "shell": {
                "badge": "backing kref 1→0",
                "badgeCls": "diff-del",
                "dev": [],
                "sys": [],
                "proc": [
                  "- backing->refcount 1→0 → backing_release()"
                ]
              }
            }
          },
          {
            "label": "3/3 C:phys_map_del+pool_free",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "carveout_heap_c:carveout_heap_backing_release",
            "hl": [
              108,
              109,
              111
            ],
            "note": "先 xa_erase(&carveout_phys_map)，再 gen_pool_free 归还物理内存，防止竞态悬空指针！",
            "modelState": {
              "xarray": {
                "slots": 0,
                "litIdx": -1,
                "prefix": "PHYS_XA"
              },
              "anon": {
                "state": "released"
              },
              "shell": {
                "badge": "- xa_erase + gen_pool_free",
                "badgeCls": "diff-del",
                "dev": [],
                "sys": [],
                "proc": [
                  "- carveout_phys_map 擦除",
                  "- 物理内存归还 gen_pool"
                ]
              }
            }
          }
        ]
      },
      "ch_co_ops": {
        "id": "ch_co_ops",
        "title": "carveout_heap dma_buf_ops / total_size 回调集合 (点击左侧大纲即切该回调完整源码)",
        "mounts": [
          "anon",
          "shell"
        ],
        "mountNames": [
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "carveout dma_buf_ops 回调",
            "funcKey": "carveout_heap_c:carveout_heap_attach",
            "line": "carveout_heap.c:210-552",
            "sub": "attach/detach/map/unmap\ncpu_access/mmap/vmap/total_size",
            "params": [
              {
                "name": "buf",
                "type": "struct dma_buf *",
                "val": "dmabuf(#1001)",
                "structId": "dma_buf",
                "members": [
                  [
                    "size",
                    "size_t",
                    "4096"
                  ],
                  [
                    "file",
                    "struct file *",
                    "file#2 (fd=4, anon:dmabuf)"
                  ],
                  [
                    "ops",
                    "const struct dma_buf_ops *",
                    "&carveout_heap_buf_ops"
                  ],
                  [
                    "exp_name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "priv",
                    "void *",
                    "struct carveout_heap_view *view"
                  ],
                  [
                    "resv",
                    "struct dma_resv *",
                    "&backing->resv"
                  ]
                ]
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 dma_buf_ops",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_attach",
            "hl": [
              228,
              229,
              238
            ],
            "note": "点击左栏任意 dma_buf_ops 成员函数（attach/detach/map/unmap/begin_cpu/end_cpu/vm_fault/mmap/vmap/vunmap/get_parent/total_size）即查看完整代码！",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "carveout_heap_buf_ops",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ carveout_heap_buf_ops 全回调已绑定"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "dma_buf_c",
    "path": "drivers/dma-buf/dma-buf.c",
    "shortName": "dma-buf.c",
    "obj": "dma-buf.o",
    "prov": "modified",
    "summary": "【公司修改 · 全部 52 函数可浏览】严格 AST 链条：export→getfile→fd | ioctl→(end_cpu/set_name/export_sync/import_sync/phys/subfd) | file_release/dma_buf_release(close触发) | attach→map→unmap→detach。",
    "outline": [
      {
        "fn": "dma_buf_export",
        "line": 768,
        "chainId": "ch_db_export",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "dma_buf_getfile",
        "line": 687,
        "chainId": "ch_db_export",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_fd",
        "line": 860,
        "chainId": "ch_db_export",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_ioctl",
        "line": 592,
        "chainId": "ch_db_ioctl",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "dma_buf_set_name",
        "line": 341,
        "chainId": "ch_db_ioctl",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_export_sync_file",
        "line": 357,
        "chainId": "ch_db_ioctl",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_import_sync_file",
        "line": 413,
        "chainId": "ch_db_ioctl",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_get_phys_addr",
        "line": 462,
        "chainId": "ch_db_ioctl",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_create_subfds",
        "line": 489,
        "chainId": "ch_db_ioctl",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_file_release",
        "line": 111,
        "chainId": "ch_db_rel",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "dma_buf_release",
        "line": 82,
        "chainId": "ch_db_rel",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_attach",
        "line": 1151,
        "chainId": "ch_db_attach",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "dma_buf_dynamic_attach",
        "line": 1064,
        "chainId": "ch_db_attach",
        "beatIdx": 0,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_map_attachment",
        "line": 1274,
        "chainId": "ch_db_attach",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "__map_dma_buf",
        "line": 953,
        "chainId": "ch_db_attach",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "mangle_sg_table",
        "line": 938,
        "chainId": "ch_db_attach",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_unmap_attachment",
        "line": 1379,
        "chainId": "ch_db_attach",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "__unmap_dma_buf",
        "line": 1158,
        "chainId": "ch_db_attach",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_detach",
        "line": 1177,
        "chainId": "ch_db_attach",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_get",
        "line": 885,
        "chainId": "ch_db_misc",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_buf_put",
        "line": 913,
        "chainId": "ch_db_misc",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "is_dma_buf_file",
        "line": 682,
        "chainId": "ch_db_misc",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_buf_begin_cpu_access",
        "line": 1567,
        "chainId": "ch_db_misc",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_buf_end_cpu_access",
        "line": 1603,
        "chainId": "ch_db_misc",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_buf_mmap",
        "line": 1634,
        "chainId": "ch_db_misc",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_buf_mmap_internal",
        "line": 152,
        "chainId": "ch_db_misc",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_buf_poll",
        "line": 258,
        "chainId": "ch_db_misc",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_buf_vmap",
        "line": 1677,
        "chainId": "ch_db_misc",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_buf_vunmap",
        "line": 1746,
        "chainId": "ch_db_misc",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_buf_get_parent",
        "line": 929,
        "chainId": "ch_db_misc",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_buf_show_fdinfo",
        "line": 655,
        "chainId": "ch_db_misc",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "dma_buf_init",
        "line": 1885,
        "chainId": "ch_db_misc",
        "beatIdx": 0,
        "kind": "single"
      }
    ],
    "chains": {
      "ch_db_export": {
        "id": "ch_db_export",
        "title": "dma_buf_export(L768) → dma_buf_getfile(L687) ＋ 调用方接力 dma_buf_fd(L860)",
        "mounts": [
          "anon",
          "list",
          "shell"
        ],
        "mountNames": [
          "AnonInodesFops3D",
          "LinkedList1DStrip3D(db_list)",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: dma_buf_export",
            "funcKey": "dma_buf_c:dma_buf_export",
            "line": "dma-buf.c:768",
            "sub": "建 dmabuf\n入 db_list",
            "params": [
              {
                "name": "exp_info",
                "type": "const struct dma_buf_export_info *",
                "val": "&exp_info",
                "structId": "dma_buf_export_info"
              }
            ]
          },
          {
            "fn": "B: dma_buf_getfile",
            "funcKey": "dma_buf_c:dma_buf_getfile",
            "line": "dma-buf.c:687",
            "sub": "alloc_anon_inode\nalloc_file_pseudo",
            "params": [
              {
                "name": "size",
                "type": "size_t",
                "val": "4096"
              },
              {
                "name": "flags",
                "type": "int",
                "val": "O_RDWR|O_CLOEXEC"
              }
            ]
          },
          {
            "fn": "C: dma_buf_fd",
            "funcKey": "dma_buf_c:dma_buf_fd",
            "line": "dma-buf.c:860",
            "sub": "由 exporter 调用\nfd_install(4)",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf(#1001)",
                "structId": "dma_buf",
                "members": [
                  [
                    "size",
                    "size_t",
                    "4096"
                  ],
                  [
                    "file",
                    "struct file *",
                    "file#2 (fd=4, anon:dmabuf)"
                  ],
                  [
                    "ops",
                    "const struct dma_buf_ops *",
                    "&carveout_heap_buf_ops"
                  ],
                  [
                    "exp_name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "priv",
                    "void *",
                    "struct carveout_heap_view *view"
                  ],
                  [
                    "resv",
                    "struct dma_resv *",
                    "&backing->resv"
                  ]
                ]
              },
              {
                "name": "flags",
                "type": "int",
                "val": "O_RDWR|O_CLOEXEC"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L792 getfile"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "dispatch",
            "label": "exporter→dma_buf_fd"
          }
        ],
        "beats": [
          {
            "label": "1/3 A:dma_buf_export",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "dma_buf_c:dma_buf_export",
            "hl": [
              792,
              803,
              836
            ],
            "note": "dma_buf_export 检查 ops 完整后调 B 创建匿名 file#2 并链入 db_list。",
            "modelState": {
              "anon": {
                "state": "allocating"
              },
              "list": {
                "nodes": [],
                "litIdx": -1,
                "listName": "db_list"
              },
              "shell": {
                "badge": "A→B: dma_buf_export",
                "badgeCls": "diff-mod",
                "dev": [
                  "(anon_inodefs 无 /dev 路径)"
                ],
                "sys": [],
                "proc": [
                  "~ L792 准备创建匿名 file#2"
                ]
              }
            }
          },
          {
            "label": "2/3 B:getfile建file#2",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "dma_buf_c:dma_buf_getfile",
            "hl": [
              690,
              707
            ],
            "note": "alloc_anon_inode + alloc_file_pseudo(&dma_buf_fops) 产 file#2；进程 fd=4 还未安装。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready"
              },
              "list": {
                "nodes": [
                  "dmabuf #1001"
                ],
                "litIdx": 0,
                "kref": 1,
                "listName": "db_list",
                "locked": true
              },
              "shell": {
                "badge": "+ file#2 & db_list (尚无fd=4)",
                "badgeCls": "diff-mod",
                "dev": [
                  "(anon_inodefs 无 /dev 路径)"
                ],
                "sys": [],
                "proc": [
                  "+ db_list[0]: dmabuf #1001",
                  "(fd=4 待 exporter 调 dma_buf_fd)"
                ]
              }
            }
          },
          {
            "label": "3/3 C:dma_buf_fd(4)",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "dma_buf_c:dma_buf_fd",
            "hl": [
              867,
              871
            ],
            "note": "拿到 unused fd=4 后 fd_install(4, dmabuf->file)，用户空间正式可读 /proc/self/fd/4！",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready"
              },
              "list": {
                "nodes": [
                  "dmabuf #1001"
                ],
                "litIdx": 0,
                "kref": 1,
                "listName": "db_list"
              },
              "shell": {
                "badge": "+ /proc/self/fd/4 就位",
                "badgeCls": "",
                "dev": [
                  "(anon_inodefs 无 /dev 路径)"
                ],
                "sys": [],
                "proc": [
                  "+ /proc/self/fd/4 → anon_inode:dmabuf [&dma_buf_fops]"
                ]
              }
            }
          }
        ]
      },
      "ch_db_ioctl": {
        "id": "ch_db_ioctl",
        "title": "dma_buf_ioctl(L592) 6路真实分发 (SYNC / SET_NAME / EXPORT_SYNC / IMPORT_SYNC / PHYS★ / SUBFD★)",
        "mounts": [
          "anon",
          "shell"
        ],
        "mountNames": [
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: dma_buf_ioctl",
            "funcKey": "dma_buf_c:dma_buf_ioctl",
            "line": "dma-buf.c:592",
            "sub": "6个 cmd case 分发",
            "params": [
              {
                "name": "file",
                "type": "struct file *",
                "val": "file#2 (fd=4)",
                "structId": "file"
              },
              {
                "name": "cmd",
                "type": "unsigned int",
                "val": "DMA_BUF_IOCTL_PHYS / SUBFD_CREATE"
              },
              {
                "name": "arg",
                "type": "unsigned long",
                "val": "&user_data"
              }
            ]
          },
          {
            "fn": "B: 6个处理子函数\n(PHYS / SUBFD / SYNC等)",
            "funcKey": "dma_buf_c:dma_buf_create_subfds",
            "line": "dma-buf.c:341..590",
            "sub": "由 dma_buf_ioctl\nswitch 直接调用",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "file->private_data",
                "structId": "dma_buf",
                "members": [
                  [
                    "size",
                    "size_t",
                    "4096"
                  ],
                  [
                    "file",
                    "struct file *",
                    "file#2 (fd=4, anon:dmabuf)"
                  ],
                  [
                    "ops",
                    "const struct dma_buf_ops *",
                    "&carveout_heap_buf_ops"
                  ],
                  [
                    "exp_name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "priv",
                    "void *",
                    "struct carveout_heap_view *view"
                  ],
                  [
                    "resv",
                    "struct dma_resv *",
                    "&backing->resv"
                  ]
                ]
              },
              {
                "name": "user_data",
                "type": "void __user *",
                "val": "0x7fff..."
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L625/633/637/639/644/648 直接调用"
          }
        ],
        "beats": [
          {
            "label": "1/2 L644 PHYS物理地址★",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "dma_buf_c:dma_buf_ioctl",
            "hl": [
              600,
              602,
              643,
              644
            ],
            "note": "通过 fd=4 进入 dma_buf_ioctl()：AST 显示它分发到 6 个分支，而不调用 file_release！点左侧任一分支看具体源码。",
            "modelState": {
              "anon": {
                "state": "ioctl_ready",
                "ioctlLit": "PHYS"
              },
              "shell": {
                "badge": "ioctl(DMA_BUF_IOCTL_PHYS)",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ fd=4 → dma_buf_get_phys_addr() → 0x80000000"
                ]
              }
            }
          },
          {
            "label": "2/2 L648 SUBFD切片★",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "dma_buf_c:dma_buf_create_subfds",
            "hl": [
              549,
              554
            ],
            "note": "dma_buf_create_subfds L549 调 ops->create_subfds 后 L554 调 dma_buf_fd 生成多个子 fd。",
            "modelState": {
              "anon": {
                "state": "ioctl_ready",
                "ioctlLit": "SUBFD"
              },
              "shell": {
                "badge": "+ SUBFD 子 fd 生成",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ children[0..1] 各自 dma_buf_fd()"
                ]
              }
            }
          }
        ]
      },
      "ch_db_rel": {
        "id": "ch_db_rel",
        "title": "close(fd=4) VFS 销毁独立链：dma_buf_file_release(L111) → dma_buf_release(L82)",
        "mounts": [
          "anon",
          "list",
          "shell"
        ],
        "mountNames": [
          "AnonInodesFops3D",
          "LinkedList1DStrip3D(db_list)",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: dma_buf_file_release",
            "funcKey": "dma_buf_c:dma_buf_file_release",
            "line": "dma-buf.c:111",
            "sub": "fput()==0 回调 .release\nlist_del(db_list)",
            "params": [
              {
                "name": "inode",
                "type": "struct inode *",
                "val": "anon:dmabuf",
                "structId": "inode"
              },
              {
                "name": "file",
                "type": "struct file *",
                "val": "file#2",
                "structId": "file"
              }
            ]
          },
          {
            "fn": "B: dma_buf_release",
            "funcKey": "dma_buf_c:dma_buf_release",
            "line": "dma-buf.c:82",
            "sub": "d_op->d_release\nops->release + kfree",
            "params": [
              {
                "name": "dentry",
                "type": "struct dentry *",
                "val": "dentry (d_fsdata=dmabuf)",
                "structId": "dentry"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "__fput→dput 触发 d_release"
          }
        ],
        "beats": [
          {
            "label": "1/2 A:file_release",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "dma_buf_c:dma_buf_file_release",
            "hl": [
              118,
              121
            ],
            "note": "close(fd=4) 通过 __fput() 触发 .release：先把 dmabuf 从全局 db_list 链表摘除。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready"
              },
              "list": {
                "nodes": [],
                "litIdx": -1,
                "state": "put_zero",
                "listName": "db_list",
                "locked": true
              },
              "shell": {
                "badge": "~ L121 list_del(db_list)",
                "badgeCls": "diff-del",
                "dev": [],
                "sys": [],
                "proc": [
                  "- db_list 已摘除 #1001"
                ]
              }
            }
          },
          {
            "label": "2/2 B:dma_buf_release",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "dma_buf_c:dma_buf_release",
            "hl": [
              99,
              100,
              108
            ],
            "note": "VFS dput(file->f_path.dentry) 释放匿名 dentry 时回调 d_release → dmabuf->ops->release() 释放物理内存。",
            "modelState": {
              "anon": {
                "state": "released"
              },
              "list": {
                "nodes": [],
                "litIdx": -1,
                "state": "put_zero",
                "listName": "db_list"
              },
              "shell": {
                "badge": "- fd=4 完全释放",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/dma_heap/* 常驻"
                ],
                "sys": [],
                "proc": [
                  "- anon:dmabuf #1001 & 物理内存释放"
                ]
              }
            }
          }
        ]
      },
      "ch_db_attach": {
        "id": "ch_db_attach",
        "title": "外设 DMA 导入全链: dma_buf_attach(L1151) → dynamic_attach(L1064) → map_attachment(L1274) → detach(L1177)",
        "mounts": [
          "anon",
          "shell"
        ],
        "mountNames": [
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: dma_buf_attach",
            "funcKey": "dma_buf_c:dma_buf_attach",
            "line": "dma-buf.c:1151",
            "sub": "-> dynamic_attach",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf(#1001)",
                "structId": "dma_buf",
                "members": [
                  [
                    "size",
                    "size_t",
                    "4096"
                  ],
                  [
                    "file",
                    "struct file *",
                    "file#2 (fd=4, anon:dmabuf)"
                  ],
                  [
                    "ops",
                    "const struct dma_buf_ops *",
                    "&carveout_heap_buf_ops"
                  ],
                  [
                    "exp_name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "priv",
                    "void *",
                    "struct carveout_heap_view *view"
                  ],
                  [
                    "resv",
                    "struct dma_resv *",
                    "&backing->resv"
                  ]
                ]
              },
              {
                "name": "dev",
                "type": "struct device *",
                "val": "importer_dev (NPU)",
                "structId": "device"
              }
            ]
          },
          {
            "fn": "B: map_attachment\n(__map_dma_buf)",
            "funcKey": "dma_buf_c:dma_buf_map_attachment",
            "line": "dma-buf.c:1274,953",
            "sub": "拿 sg_table DMA地址",
            "params": [
              {
                "name": "attach",
                "type": "struct dma_buf_attachment *",
                "val": "attach",
                "structId": "dma_buf_attachment"
              },
              {
                "name": "direction",
                "type": "enum dma_data_direction",
                "val": "DMA_BIDIRECTIONAL"
              }
            ]
          },
          {
            "fn": "C: unmap & detach",
            "funcKey": "dma_buf_c:dma_buf_detach",
            "line": "dma-buf.c:1379,1177",
            "sub": "__unmap_dma_buf + 解绑",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf",
                "structId": "dma_buf"
              },
              {
                "name": "attach",
                "type": "struct dma_buf_attachment *",
                "val": "attach",
                "structId": "dma_buf_attachment"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "获取 DMA sg_table"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "DMA 完成后解除映射"
          }
        ],
        "beats": [
          {
            "label": "1/3 A:attach绑定设备",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "dma_buf_c:dma_buf_dynamic_attach",
            "hl": [
              1096,
              1106
            ],
            "note": "导入方驱动（VPU/NPU/Display）把 dev 绑进 dmabuf->attachments 链表。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "+ dma_buf_attach(dev)",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ dmabuf->attachments[0] = importer_dev"
                ]
              }
            }
          },
          {
            "label": "2/3 B:map_attachment",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "dma_buf_c:dma_buf_map_attachment",
            "hl": [
              1307
            ],
            "note": "调 ops->map_dma_buf 把物理页翻译成硬件可用 sg_table。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "+ sg_table DMA 映射就绪",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ sg_dma_address = 0x80000000 (DMA 映射完成)"
                ]
              }
            }
          },
          {
            "label": "3/3 C:unmap & detach",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "dma_buf_c:dma_buf_detach",
            "hl": [
              1186,
              1192
            ],
            "note": "外设使用完毕 unmap + detach 拆除附件。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "- detach 设备解绑",
                "badgeCls": "diff-del",
                "dev": [],
                "sys": [],
                "proc": [
                  "- dmabuf->attachments[0] 已 unmap & detach"
                ]
              }
            }
          }
        ]
      },
      "ch_db_misc": {
        "id": "ch_db_misc",
        "title": "dma-buf.c 其余核心导出 API 与文件操作 (点选左侧大纲直接查看各自完整源码)",
        "mounts": [
          "anon",
          "shell"
        ],
        "mountNames": [
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "dma_buf_* 核心接口",
            "funcKey": "dma_buf_c:dma_buf_get",
            "line": "dma-buf.c",
            "sub": "get/put/mmap/vmap/poll/init",
            "params": [
              {
                "name": "fd",
                "type": "int",
                "val": "4"
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 API源码视图",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_buf_c:dma_buf_get",
            "hl": [
              889,
              894,
              899
            ],
            "note": "点击左栏任意函数（get/put/begin_cpu_access/mmap/poll/vmap/init 等）立即加载其完整 C 源码与参数！",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "dma_buf API",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ fget(4) → file->private_data (struct dma_buf*)"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "char_dev_c",
    "path": "fs/char_dev.c",
    "shortName": "char_dev.c",
    "obj": "char_dev.o",
    "prov": "upstream",
    "summary": "【Linux 原生 0 修改 · 全 29 函数】按真实入口分开两条独立链：注册链(alloc_chrdev_region→__register_chrdev_region & cdev_add) 与 打开链(chrdev_open→cdev_get/replace_fops)。",
    "outline": [
      {
        "fn": "chrdev_open",
        "line": 373,
        "chainId": "ch_chr_open",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "cdev_get",
        "line": 348,
        "chainId": "ch_chr_open",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "cdev_put",
        "line": 361,
        "chainId": "ch_chr_open",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "alloc_chrdev_region",
        "line": 236,
        "chainId": "ch_chr_alloc",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "__register_chrdev_region",
        "line": 96,
        "chainId": "ch_chr_alloc",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "find_dynamic_major",
        "line": 65,
        "chainId": "ch_chr_alloc",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "major_to_index",
        "line": 44,
        "chainId": "ch_chr_alloc",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "cdev_add",
        "line": 479,
        "chainId": "ch_chr_add",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "cdev_init",
        "line": 658,
        "chainId": "ch_chr_add",
        "beatIdx": 0,
        "kind": "hop"
      },
      {
        "fn": "exact_match",
        "line": 457,
        "chainId": "ch_chr_add",
        "beatIdx": 1,
        "kind": "callback"
      },
      {
        "fn": "exact_lock",
        "line": 463,
        "chainId": "ch_chr_add",
        "beatIdx": 1,
        "kind": "callback"
      },
      {
        "fn": "cdev_device_add",
        "line": 544,
        "chainId": "ch_chr_add",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "cdev_del",
        "line": 601,
        "chainId": "ch_chr_del",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "cdev_unmap",
        "line": 585,
        "chainId": "ch_chr_del",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "unregister_chrdev_region",
        "line": 311,
        "chainId": "ch_chr_del",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "__unregister_chrdev_region",
        "line": 171,
        "chainId": "ch_chr_del",
        "beatIdx": 1,
        "kind": "hop"
      }
    ],
    "chains": {
      "ch_chr_open": {
        "id": "ch_chr_open",
        "title": "chrdev_open(L373) → kobj_lookup(cdev_map) → cdev_get(L348) → replace_fops",
        "mounts": [
          "vfs",
          "cdev_map",
          "shell"
        ],
        "mountNames": [
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: chrdev_open",
            "funcKey": "char_dev_c:chrdev_open",
            "line": "char_dev.c:373",
            "sub": "def_chr_fops.open 入口",
            "params": [
              {
                "name": "inode",
                "type": "struct inode *",
                "val": "i_rdev=250:0",
                "structId": "inode",
                "members": [
                  [
                    "i_mode",
                    "umode_t",
                    "S_IFCHR | 0600"
                  ],
                  [
                    "i_rdev",
                    "dev_t",
                    "250:0"
                  ],
                  [
                    "i_fop",
                    "const struct file_operations *",
                    "&def_chr_fops"
                  ],
                  [
                    "i_cdev",
                    "struct cdev *",
                    "NULL"
                  ]
                ]
              },
              {
                "name": "filp",
                "type": "struct file *",
                "val": "file#1",
                "structId": "file",
                "members": [
                  [
                    "f_path.dentry",
                    "struct dentry *",
                    "\"/dev/dma_heap/carveout-heap\""
                  ],
                  [
                    "f_inode",
                    "struct inode *",
                    "i_rdev=250:0, i_fop=&def_chr_fops"
                  ],
                  [
                    "f_op",
                    "const struct file_operations *",
                    "&def_chr_fops"
                  ],
                  [
                    "private_data",
                    "void *",
                    "NULL"
                  ],
                  [
                    "f_flags",
                    "unsigned int",
                    "O_RDWR | O_CLOEXEC"
                  ]
                ]
              }
            ]
          },
          {
            "fn": "B: exact_lock\n→ cdev_get",
            "funcKey": "char_dev_c:cdev_get",
            "line": "char_dev.c:348",
            "sub": "锁住 struct cdev*\n缓存在 inode->i_cdev",
            "params": [
              {
                "name": "p",
                "type": "struct cdev *",
                "val": "&heap->heap_cdev",
                "structId": "cdev"
              }
            ]
          },
          {
            "fn": "C: replace_fops\n→ f_op->open()",
            "funcKey": "dma_heap_c:dma_heap_open",
            "line": "char_dev.c:412 / dma-heap.c",
            "sub": "换表 &dma_heap_fops\n进 dma_heap_open",
            "isExternal": true,
            "params": [
              {
                "name": "inode",
                "type": "struct inode *",
                "val": "250:0",
                "structId": "inode"
              },
              {
                "name": "filp",
                "type": "struct file *",
                "val": "f_op=&dma_heap_fops",
                "structId": "file",
                "members": [
                  [
                    "f_path.dentry",
                    "struct dentry *",
                    "\"/dev/dma_heap/carveout-heap\""
                  ],
                  [
                    "f_inode",
                    "struct inode *",
                    "i_rdev=250:0, i_fop=&def_chr_fops"
                  ],
                  [
                    "f_op",
                    "const struct file_operations *",
                    "&dma_heap_fops"
                  ],
                  [
                    "private_data",
                    "void *",
                    "NULL→XA[0]"
                  ],
                  [
                    "f_flags",
                    "unsigned int",
                    "O_RDWR | O_CLOEXEC"
                  ]
                ]
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "L386 kobj_lookup 撞桶"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "L412 replace_fops 接力"
          }
        ],
        "beats": [
          {
            "label": "1/3 A:kobj_lookup撞cdev_map",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "char_dev_c:chrdev_open",
            "hl": [
              381,
              386,
              395
            ],
            "note": "第一次 open 时 inode->i_cdev==NULL，凭 i_rdev=250:0 撞 probes[250] 拿到 struct cdev 并写入 i_cdev 缓存。",
            "modelState": {
              "vfs": {
                "stage": "dev_ready",
                "minor": "250:0",
                "priv": "未open"
              },
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0"
              },
              "shell": {
                "badge": "L386 撞 probes[250]",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "~ i_cdev=NULL → kobj_lookup(cdev_map, 250:0)"
                ]
              }
            }
          },
          {
            "label": "2/3 B:cdev_get加引用",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "char_dev_c:cdev_get",
            "hl": [
              348,
              353,
              355
            ],
            "note": "尝试增加模块引用与 kobject 引用防止 open 期间驱动卸载。",
            "modelState": {
              "vfs": {
                "stage": "dev_ready",
                "minor": "250:0",
                "priv": "未open"
              },
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0"
              },
              "shell": {
                "badge": "cdev_get() 锁驱动",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap"
                ],
                "sys": [],
                "proc": [
                  "~ cdev_get(p) 锁驱动 · p->ops = &dma_heap_fops"
                ]
              }
            }
          },
          {
            "label": "3/3 C:replace_fops换表",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "char_dev_c:chrdev_open",
            "hl": [
              408,
              412,
              414
            ],
            "note": "L412 replace_fops(filp, &dma_heap_fops) 完成核心掉包，L414 马上调用 dma_heap_open()！",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "minor": "250:0",
                "priv": "XA[0]",
                "litFile": true
              },
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0"
              },
              "shell": {
                "badge": "+ replace_fops → dma_heap_fops",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "+ fd=3 file->f_op = &dma_heap_fops"
                ]
              }
            }
          }
        ]
      },
      "ch_chr_alloc": {
        "id": "ch_chr_alloc",
        "title": "alloc_chrdev_region(L236) → __register_chrdev_region(L96) → find_dynamic_major(L65)",
        "mounts": [
          "cdev_map",
          "shell"
        ],
        "mountNames": [
          "CdevMapProbesRack3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: alloc_chrdev_region",
            "funcKey": "char_dev_c:alloc_chrdev_region",
            "line": "char_dev.c:236",
            "sub": "传入 major=0 动态分配",
            "params": [
              {
                "name": "dev",
                "type": "dev_t *",
                "val": "&dma_heap_devt"
              },
              {
                "name": "baseminor",
                "type": "unsigned",
                "val": "0"
              },
              {
                "name": "count",
                "type": "unsigned",
                "val": "128"
              },
              {
                "name": "name",
                "type": "const char *",
                "val": "\"dma_heap\""
              }
            ]
          },
          {
            "fn": "B: __register_chrdev_region",
            "funcKey": "char_dev_c:__register_chrdev_region",
            "line": "char_dev.c:96",
            "sub": "写 chrdevs[major]",
            "params": [
              {
                "name": "major",
                "type": "unsigned int",
                "val": "0 → 250"
              },
              {
                "name": "baseminor",
                "type": "unsigned int",
                "val": "0"
              },
              {
                "name": "minorct",
                "type": "int",
                "val": "128"
              },
              {
                "name": "name",
                "type": "const char *",
                "val": "\"dma_heap\""
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L240 内部登记主设备号"
          }
        ],
        "beats": [
          {
            "label": "1/2 A:申请动态主号",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "char_dev_c:alloc_chrdev_region",
            "hl": [
              236,
              240,
              244
            ],
            "note": "分配主设备号只写 chrdevs[]，绝对不写 cdev_map！",
            "modelState": {
              "cdev": {
                "mode": "reserve",
                "lit": "reserve"
              },
              "shell": {
                "badge": "L240 __register_chrdev_region",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ __register_chrdev_region 申请动态主号 (probes 0柱)"
                ]
              }
            }
          },
          {
            "label": "2/2 B:find_dynamic_major→250",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "char_dev_c:__register_chrdev_region",
            "hl": [
              123,
              133
            ],
            "note": "从 CHRDEV_MAJOR_DYN_END 向下挑空槽拿到 major=250 挂进 chrdevs[]！",
            "modelState": {
              "cdev": {
                "mode": "reserve",
                "lit": "reserve"
              },
              "shell": {
                "badge": "+ chrdevs[250]",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ /proc/devices: 250 dma_heap"
                ]
              }
            }
          }
        ]
      },
      "ch_chr_add": {
        "id": "ch_chr_add",
        "title": "cdev_init(L658) + cdev_add(L479) → kobj_map(cdev_map) 写入 probes[250]",
        "mounts": [
          "cdev_map",
          "shell"
        ],
        "mountNames": [
          "CdevMapProbesRack3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: cdev_init & cdev_add",
            "funcKey": "char_dev_c:cdev_add",
            "line": "char_dev.c:658,479",
            "sub": "cdev->ops=fops\nkobj_map(cdev_map)",
            "params": [
              {
                "name": "p",
                "type": "struct cdev *",
                "val": "&heap->heap_cdev",
                "structId": "cdev"
              },
              {
                "name": "dev",
                "type": "dev_t",
                "val": "250:0"
              },
              {
                "name": "count",
                "type": "unsigned",
                "val": "1"
              }
            ]
          },
          {
            "fn": "B: exact_match / exact_lock",
            "funcKey": "char_dev_c:exact_match",
            "line": "char_dev.c:457,463",
            "sub": "probe->get/lock 回调",
            "params": [
              {
                "name": "dev",
                "type": "dev_t",
                "val": "250:0"
              },
              {
                "name": "data",
                "type": "void *",
                "val": "&heap->heap_cdev",
                "structId": "cdev"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "L491 kobj_map 存入 p->get/lock"
          }
        ],
        "beats": [
          {
            "label": "1/2 A:kobj_map插入桶",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "char_dev_c:cdev_add",
            "hl": [
              483,
              491
            ],
            "note": "这才把 struct cdev 及其 ops 真正写入 cdev_map->probes[250]！",
            "modelState": {
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0"
              },
              "shell": {
                "badge": "+ cdev_map->probes[250]",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ M250 插柱成功 (exact_match)"
                ]
              }
            }
          },
          {
            "label": "2/2 B:exact_match回调",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "char_dev_c:exact_match",
            "hl": [
              457,
              460
            ],
            "note": "open() 撞桶时调 p->get (即 exact_match) 取回 &p->kobj → struct cdev。",
            "modelState": {
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0"
              },
              "shell": {
                "badge": "exact_match → &cdev",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ probe->get = exact_match → 返回 &p->kobj"
                ]
              }
            }
          }
        ]
      },
      "ch_chr_del": {
        "id": "ch_chr_del",
        "title": "cdev_del(L601) → cdev_unmap(L585) 摘桶销毁",
        "mounts": [
          "cdev_map",
          "shell"
        ],
        "mountNames": [
          "CdevMapProbesRack3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: cdev_del",
            "funcKey": "char_dev_c:cdev_del",
            "line": "char_dev.c:601",
            "sub": "调 cdev_unmap + put",
            "params": [
              {
                "name": "p",
                "type": "struct cdev *",
                "val": "&heap->heap_cdev",
                "structId": "cdev"
              }
            ]
          },
          {
            "fn": "B: cdev_unmap",
            "funcKey": "char_dev_c:cdev_unmap",
            "line": "char_dev.c:585",
            "sub": "kobj_unmap 摘除 probe",
            "params": [
              {
                "name": "dev",
                "type": "dev_t",
                "val": "250:0"
              },
              {
                "name": "count",
                "type": "unsigned",
                "val": "1"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L603 cdev_unmap"
          }
        ],
        "beats": [
          {
            "label": "1/2 A:cdev_del",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "char_dev_c:cdev_del",
            "hl": [
              601,
              603,
              604
            ],
            "note": "从 cdev_map 摘除并递减 kobject 引用。",
            "modelState": {
              "cdev": {
                "mode": "deleted"
              },
              "shell": {
                "badge": "- cdev_del(250:0)",
                "badgeCls": "diff-del",
                "dev": [],
                "sys": [],
                "proc": [
                  "- 从 probes[250] 摘除"
                ]
              }
            }
          },
          {
            "label": "2/2 B:cdev_unmap",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "char_dev_c:cdev_unmap",
            "hl": [
              585,
              587
            ],
            "note": "kobj_unmap 真正把 struct probe 从哈希链表中移除并释放。",
            "modelState": {
              "cdev": {
                "mode": "deleted"
              },
              "shell": {
                "badge": "- probe 已摘除",
                "badgeCls": "diff-del",
                "dev": [],
                "sys": [],
                "proc": [
                  "- probe 节点已销毁"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "devtmpfs_c",
    "path": "drivers/base/devtmpfs.c",
    "shortName": "devtmpfs.c",
    "obj": "devtmpfs.o",
    "prov": "upstream",
    "summary": "【Linux 原生 0 修改 · 全 18 函数】复用 DevtmpfsWoodTree3D 真实木质树：展示 devtmpfs_create_node→submit_req 唤醒 devtmpfsd→handle_create→create_path→dev_mkdir+vfs_mknod！",
    "outline": [
      {
        "fn": "devtmpfs_create_node",
        "line": 114,
        "chainId": "ch_dev_create",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "devtmpfs_submit_req",
        "line": 97,
        "chainId": "ch_dev_create",
        "beatIdx": 0,
        "kind": "hop"
      },
      {
        "fn": "devtmpfsd",
        "line": 434,
        "chainId": "ch_dev_create",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "devtmpfs_work_loop",
        "line": 389,
        "chainId": "ch_dev_create",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "handle",
        "line": 380,
        "chainId": "ch_dev_create",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "handle_create",
        "line": 204,
        "chainId": "ch_dev_create",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "create_path",
        "line": 177,
        "chainId": "ch_dev_create",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "dev_mkdir",
        "line": 159,
        "chainId": "ch_dev_create",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "devtmpfs_delete_node",
        "line": 141,
        "chainId": "ch_dev_remove",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "handle_remove",
        "line": 309,
        "chainId": "ch_dev_remove",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dev_mynode",
        "line": 288,
        "chainId": "ch_dev_remove",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "delete_path",
        "line": 263,
        "chainId": "ch_dev_remove",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "dev_rmdir",
        "line": 239,
        "chainId": "ch_dev_remove",
        "beatIdx": 1,
        "kind": "hop"
      }
    ],
    "chains": {
      "ch_dev_create": {
        "id": "ch_dev_create",
        "title": "devtmpfs_create_node(L114) → submit_req(L97) → [唤醒 devtmpfsd] → handle_create(L204) → dev_mkdir(L159)",
        "mounts": [
          "devtmpfs_tree",
          "vfs",
          "shell"
        ],
        "mountNames": [
          "DevtmpfsWoodTree3D",
          "VfsTripleMatrix3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: devtmpfs_create_node\n→ submit_req",
            "funcKey": "devtmpfs_c:devtmpfs_create_node",
            "line": "devtmpfs.c:114,97",
            "sub": "拿 devnode=\"dma_heap/%\"\n入队唤醒内核线程",
            "params": [
              {
                "name": "dev",
                "type": "struct device *",
                "val": "heap->heap_dev (250:0)",
                "structId": "device"
              }
            ]
          },
          {
            "fn": "B: devtmpfsd\n→ work_loop → handle",
            "funcKey": "devtmpfs_c:devtmpfs_work_loop",
            "line": "devtmpfs.c:389,380",
            "sub": "消费请求队列",
            "params": []
          },
          {
            "fn": "C: handle_create",
            "funcKey": "devtmpfs_c:handle_create",
            "line": "devtmpfs.c:204",
            "sub": "创子目录\nvfs_mknod(250:0)",
            "params": [
              {
                "name": "nodename",
                "type": "const char *",
                "val": "\"dma_heap/carveout-heap\""
              },
              {
                "name": "mode",
                "type": "umode_t",
                "val": "S_IFCHR|0600"
              },
              {
                "name": "dev",
                "type": "struct device *",
                "val": "250:0",
                "structId": "device"
              }
            ]
          },
          {
            "fn": "D: create_path\n→ dev_mkdir",
            "funcKey": "devtmpfs_c:create_path",
            "line": "devtmpfs.c:177,159",
            "sub": "vfs_mkdir(\"dma_heap\")",
            "params": [
              {
                "name": "nodepath",
                "type": "const char *",
                "val": "\"dma_heap/carveout-heap\""
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "L106 wake_up_process(thread)"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "L384 handle_create"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "direct",
            "label": "L213 -ENOENT → create_path"
          }
        ],
        "beats": [
          {
            "label": "1/3 A:submit_req唤醒",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "devtmpfs_c:devtmpfs_create_node",
            "hl": [
              125,
              134,
              138
            ],
            "note": "调 class->devnode 拿到 \"dma_heap/carveout-heap\"，入队唤醒 kdevtmpfsd；/dev 树上还长不出叶子。",
            "modelState": {
              "wood": {
                "stage": "req"
              },
              "vfs": {
                "stage": "class_only"
              },
              "shell": {
                "badge": "入队 dma_heap/carveout-heap",
                "badgeCls": "diff-mod",
                "dev": [
                  "+ req 入队: dma_heap/carveout-heap (wake kdevtmpfsd)"
                ],
                "sys": [],
                "proc": []
              }
            }
          },
          {
            "label": "2/3 B:devtmpfsd消费req",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "devtmpfs_c:devtmpfs_work_loop",
            "hl": [
              397,
              399
            ],
            "note": "kdevtmpfsd 内核线程在 root /dev 上下文执行 handle()，确保建出来的 /dev 节点全进程可见。",
            "modelState": {
              "wood": {
                "stage": "req"
              },
              "vfs": {
                "stage": "class_only"
              },
              "shell": {
                "badge": "devtmpfsd 取 req 执行 handle",
                "badgeCls": "diff-mod",
                "dev": [
                  "~ kdevtmpfsd 取 req → handle_create() 执行中"
                ],
                "sys": [],
                "proc": []
              }
            }
          },
          {
            "label": "3/3 C+D:mkdir+vfs_mknod",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 2,
            "funcKey": "devtmpfs_c:handle_create",
            "hl": [
              213,
              219
            ],
            "note": "L213 dev_mkdir(\"dma_heap\") 首次长出树枝，L219 vfs_mknod() 在 DevtmpfsWoodTree3D 上长出 dentry 蓝叶与 inode 球果！",
            "modelState": {
              "wood": {
                "stage": "dev_ready"
              },
              "vfs": {
                "stage": "dev_ready",
                "minor": "250:0",
                "priv": "未open"
              },
              "shell": {
                "badge": "+ /dev/dma_heap/ 树枝与节点",
                "badgeCls": "",
                "dev": [
                  "/dev/",
                  "+ └── dma_heap/",
                  "+     └─ carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": []
              }
            }
          }
        ]
      },
      "ch_dev_remove": {
        "id": "ch_dev_remove",
        "title": "devtmpfs_delete_node(L141) → handle_remove(L309) → delete_path(L263)",
        "mounts": [
          "devtmpfs_tree",
          "vfs",
          "shell"
        ],
        "mountNames": [
          "DevtmpfsWoodTree3D",
          "VfsTripleMatrix3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: devtmpfs_delete_node",
            "funcKey": "devtmpfs_c:devtmpfs_delete_node",
            "line": "devtmpfs.c:141",
            "sub": "投递 mode=0 删请求",
            "params": [
              {
                "name": "dev",
                "type": "struct device *",
                "val": "heap->heap_dev",
                "structId": "device"
              }
            ]
          },
          {
            "fn": "B: handle_remove\n→ delete_path",
            "funcKey": "devtmpfs_c:handle_remove",
            "line": "devtmpfs.c:309,263",
            "sub": "vfs_unlink + 删空目录",
            "params": [
              {
                "name": "nodename",
                "type": "const char *",
                "val": "\"dma_heap/carveout-heap\""
              },
              {
                "name": "dev",
                "type": "struct device *",
                "val": "250:0",
                "structId": "device"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "mode==0 → handle_remove"
          }
        ],
        "beats": [
          {
            "label": "1/2 A:delete_node",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "devtmpfs_c:devtmpfs_delete_node",
            "hl": [
              149,
              153,
              156
            ],
            "note": "设置 req.mode=0 投递删除请求。",
            "modelState": {
              "wood": {
                "stage": "dev_ready"
              },
              "vfs": {
                "stage": "dev_ready",
                "minor": "250:0",
                "priv": "未open"
              },
              "shell": {
                "badge": "投递 delete req",
                "badgeCls": "diff-del",
                "dev": [
                  "- 投递 delete req: carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": []
              }
            }
          },
          {
            "label": "2/2 B:handle_remove",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "devtmpfs_c:handle_remove",
            "hl": [
              325,
              342,
              352
            ],
            "note": "vfs_unlink 摘掉文件；若 dma_heap/ 已空则 delete_path 调 dev_rmdir 删空父目录。",
            "modelState": {
              "wood": {
                "stage": "req"
              },
              "vfs": {
                "stage": "class_only"
              },
              "shell": {
                "badge": "- /dev/dma_heap/ 已删",
                "badgeCls": "diff-del",
                "dev": [
                  "- /dev/dma_heap/carveout-heap 已删"
                ],
                "sys": [],
                "proc": []
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "system_heap_c",
    "path": "drivers/dma-buf/heaps/system_heap.c",
    "shortName": "system_heap.c",
    "obj": "system_heap.o",
    "prov": "modified",
    "summary": "【公司修改 · 全 15 函数】按 AST 严格分开：system_heap_create(L424 注册 250:2) 与 system_heap_allocate(L334)→alloc_largest_available(L314)。",
    "outline": [
      {
        "fn": "system_heap_create",
        "line": 424,
        "chainId": "ch_sys_init",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "system_heap_allocate",
        "line": 334,
        "chainId": "ch_sys_alloc",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "alloc_largest_available",
        "line": 314,
        "chainId": "ch_sys_alloc",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "system_heap_attach",
        "line": 82,
        "chainId": "ch_sys_ops",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "dup_sg_table",
        "line": 57,
        "chainId": "ch_sys_ops",
        "beatIdx": 0,
        "kind": "hop"
      },
      {
        "fn": "system_heap_vmap",
        "line": 243,
        "chainId": "ch_sys_ops",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "system_heap_do_vmap",
        "line": 217,
        "chainId": "ch_sys_ops",
        "beatIdx": 0,
        "kind": "hop"
      },
      {
        "fn": "system_heap_dma_buf_release",
        "line": 284,
        "chainId": "ch_sys_ops",
        "beatIdx": 0,
        "kind": "single"
      }
    ],
    "chains": {
      "ch_sys_init": {
        "id": "ch_sys_init",
        "title": "system_heap_create(L424) → dma_heap_add(\"system\", 250:2)",
        "mounts": [
          "xarray",
          "cdev_map",
          "vfs",
          "shell"
        ],
        "mountNames": [
          "XArray(XA[2])",
          "CdevMapProbesRack3D",
          "VfsTripleMatrix3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "system_heap_create",
            "funcKey": "system_heap_c:system_heap_create",
            "line": "system_heap.c:424",
            "sub": "exp_info.name=\"system\"\n→ dma_heap_add(250:2)",
            "params": [
              {
                "name": "(void)",
                "type": "void",
                "val": "module_init 注册 system 堆"
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 L432 dma_heap_add",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "system_heap_c:system_heap_create",
            "hl": [
              428,
              429,
              432
            ],
            "note": "注册第 3 个堆 /dev/dma_heap/system [250:2]，M250 第 3 柱同样挂共用 &dma_heap_fops！",
            "modelState": {
              "xarray": {
                "slots": 3,
                "litIdx": 2,
                "prefix": "XA"
              },
              "cdev": {
                "mode": "pillars4",
                "litIdx": 2
              },
              "vfs": {
                "stage": "dev_ready",
                "minor": "250:2",
                "priv": "未open"
              },
              "shell": {
                "badge": "+ system [250:2]",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/",
                  "+ ├─ system [250:2]"
                ],
                "sys": [],
                "proc": [
                  "250 dma_heap (probes柱:3)"
                ]
              }
            }
          }
        ]
      },
      "ch_sys_alloc": {
        "id": "ch_sys_alloc",
        "title": "system_heap_allocate(L334) → alloc_largest_available(L314) [Buddy 拼散页 → dma_buf_export]",
        "mounts": [
          "xarray",
          "anon",
          "shell"
        ],
        "mountNames": [
          "XArray(XA[2])",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: system_heap_allocate",
            "funcKey": "system_heap_c:system_heap_allocate",
            "line": "system_heap.c:334",
            "sub": "组装 pages→sg_table\n调 dma_buf_export",
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "&system_heap (XA[2])",
                "structId": "dma_heap"
              },
              {
                "name": "len",
                "type": "unsigned long",
                "val": "65536"
              },
              {
                "name": "fd_flags",
                "type": "u32",
                "val": "O_CLOEXEC"
              },
              {
                "name": "heap_flags",
                "type": "u64",
                "val": "0"
              }
            ]
          },
          {
            "fn": "B: alloc_largest_available",
            "funcKey": "system_heap_c:alloc_largest_available",
            "line": "system_heap.c:314",
            "sub": "orders {8,4,0}\nalloc_pages 阶梯降级",
            "params": [
              {
                "name": "size",
                "type": "unsigned long",
                "val": "65536"
              },
              {
                "name": "max_order",
                "type": "unsigned int",
                "val": "8"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L371 循环申请最大可用页阶"
          }
        ],
        "beats": [
          {
            "label": "1/2 B:alloc_largest_available",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "system_heap_c:alloc_largest_available",
            "hl": [
              320,
              326,
              329
            ],
            "note": "优先从 Buddy 尝试 order 8 (1MB)→order 4→order 0 组装非连续散页。",
            "modelState": {
              "xarray": {
                "slots": 3,
                "litIdx": 2,
                "prefix": "XA"
              },
              "anon": {
                "state": "allocating"
              },
              "shell": {
                "badge": "Buddy alloc_pages",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ alloc_largest_available(order=8→4→0) 分配散页"
                ]
              }
            }
          },
          {
            "label": "2/2 A:sg_table→dma_buf_export",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "system_heap_c:system_heap_allocate",
            "hl": [
              382,
              387,
              398
            ],
            "note": "写入 buffer->sg_table 后 L398 调 dma_buf_export 产出匿名 dmabuf！",
            "modelState": {
              "xarray": {
                "slots": 3,
                "litIdx": 2,
                "prefix": "XA"
              },
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "+ system dmabuf 导出",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/system [250:2]"
                ],
                "sys": [],
                "proc": [
                  "+ fd=4 → anon:dmabuf (exp=system)"
                ]
              }
            }
          }
        ]
      },
      "ch_sys_ops": {
        "id": "ch_sys_ops",
        "title": "system_heap dma_buf_ops (attach→dup_sg_table / vmap→do_vmap / release)",
        "mounts": [
          "anon",
          "shell"
        ],
        "mountNames": [
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "system_heap_attach → dup_sg_table",
            "funcKey": "system_heap_c:system_heap_attach",
            "line": "system_heap.c:82,57",
            "sub": "多设备独立复制 sg_table",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf",
                "structId": "dma_buf"
              },
              {
                "name": "attachment",
                "type": "struct dma_buf_attachment *",
                "val": "attach",
                "structId": "dma_buf_attachment"
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 system ops",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "system_heap_c:system_heap_attach",
            "hl": [
              93
            ],
            "note": "点左栏任意 system_heap 回调查看完整 C 代码。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "system_heap_buf_ops",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ dup_sg_table 为设备建独立 sg_table"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "cma_heap_c",
    "path": "drivers/dma-buf/heaps/cma_heap.c",
    "shortName": "cma_heap.c",
    "obj": "cma_heap.o",
    "prov": "modified",
    "summary": "【公司修改 · 全 16 函数】add_default_cma_heap(L413)→__add_cma_heap(L388 建 250:3) ＋ 独立分配 cma_heap_allocate(L294) 与 BSP 新增 get_phys_addr。",
    "outline": [
      {
        "fn": "add_default_cma_heap",
        "line": 413,
        "chainId": "ch_cma_init",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "__add_cma_heap",
        "line": 388,
        "chainId": "ch_cma_init",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "cma_heap_allocate",
        "line": 294,
        "chainId": "ch_cma_alloc",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "cma_heap_vmap",
        "line": 205,
        "chainId": "ch_cma_ops",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "cma_heap_do_vmap",
        "line": 194,
        "chainId": "ch_cma_ops",
        "beatIdx": 0,
        "kind": "hop"
      },
      {
        "fn": "cma_heap_get_phys_addr",
        "line": 246,
        "chainId": "ch_cma_ops",
        "beatIdx": 0,
        "kind": "single"
      },
      {
        "fn": "cma_heap_dma_buf_release",
        "line": 260,
        "chainId": "ch_cma_ops",
        "beatIdx": 0,
        "kind": "single"
      }
    ],
    "chains": {
      "ch_cma_init": {
        "id": "ch_cma_init",
        "title": "add_default_cma_heap(L413) → __add_cma_heap(L388) → dma_heap_add(\"linux,cma\", 250:3)",
        "mounts": [
          "xarray",
          "cdev_map",
          "vfs",
          "shell"
        ],
        "mountNames": [
          "XArray(XA[3])",
          "CdevMapProbesRack3D",
          "VfsTripleMatrix3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: add_default_cma_heap",
            "funcKey": "cma_heap_c:add_default_cma_heap",
            "line": "cma_heap.c:413",
            "sub": "dev_get_cma_area(NULL)",
            "params": [
              {
                "name": "(void)",
                "type": "void",
                "val": "module_init 入口"
              }
            ]
          },
          {
            "fn": "B: __add_cma_heap",
            "funcKey": "cma_heap_c:__add_cma_heap",
            "line": "cma_heap.c:388",
            "sub": "cma_get_name → dma_heap_add",
            "params": [
              {
                "name": "cma",
                "type": "struct cma *",
                "val": "default_cma (\"linux,cma\")"
              },
              {
                "name": "data",
                "type": "void *",
                "val": "NULL"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L419 直接调用"
          }
        ],
        "beats": [
          {
            "label": "1/2 A:取default_cma",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "cma_heap_c:add_default_cma_heap",
            "hl": [
              415,
              418,
              419
            ],
            "note": "从 DTS reserved-memory/cmamem 获取默认 CMA 区域。",
            "modelState": {
              "xarray": {
                "slots": 3,
                "litIdx": -1,
                "prefix": "XA"
              },
              "cdev": {
                "mode": "pillars4"
              },
              "vfs": {
                "stage": "dev_ready",
                "minor": "250:0",
                "priv": "未open"
              },
              "shell": {
                "badge": "读取 default_cma",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ dev_get_cma_area → default_cma 就绪"
                ]
              }
            }
          },
          {
            "label": "2/2 B:__add_cma_heap",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "cma_heap_c:__add_cma_heap",
            "hl": [
              398,
              402
            ],
            "note": "L402 dma_heap_add 写入 M250 第 4 柱 (250:3) 与 XA[3]！",
            "modelState": {
              "xarray": {
                "slots": 4,
                "litIdx": 3,
                "prefix": "XA"
              },
              "cdev": {
                "mode": "pillars4",
                "litIdx": 3
              },
              "vfs": {
                "stage": "dev_ready",
                "minor": "250:3",
                "priv": "未open"
              },
              "shell": {
                "badge": "+ linux,cma [250:3]",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/",
                  "+ └─ linux,cma [250:3]"
                ],
                "sys": [],
                "proc": [
                  "250 dma_heap (probes柱:4)"
                ]
              }
            }
          }
        ]
      },
      "ch_cma_alloc": {
        "id": "ch_cma_alloc",
        "title": "cma_heap_allocate(L294) — CMA 连续页分配 + dma_buf_export",
        "mounts": [
          "xarray",
          "anon",
          "shell"
        ],
        "mountNames": [
          "XArray(XA[3])",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "cma_heap_allocate",
            "funcKey": "cma_heap_c:cma_heap_allocate",
            "line": "cma_heap.c:294",
            "sub": "cma_alloc → 清零\ndma_buf_export",
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "&cma_heap (XA[3])",
                "structId": "dma_heap"
              },
              {
                "name": "len",
                "type": "unsigned long",
                "val": "65536"
              },
              {
                "name": "fd_flags",
                "type": "u32",
                "val": "O_CLOEXEC"
              },
              {
                "name": "heap_flags",
                "type": "u64",
                "val": "0"
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 cma_alloc → export",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "cma_heap_c:cma_heap_allocate",
            "hl": [
              321,
              345,
              367
            ],
            "note": "调 cma_alloc 分配物理连续页面，清零后调 dma_buf_export 导出。",
            "modelState": {
              "xarray": {
                "slots": 4,
                "litIdx": 3,
                "prefix": "XA"
              },
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "+ linux,cma dmabuf 导出",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/linux,cma [250:3]"
                ],
                "sys": [],
                "proc": [
                  "+ fd=4 → anon:dmabuf (exp=linux,cma)"
                ]
              }
            }
          }
        ]
      },
      "ch_cma_ops": {
        "id": "ch_cma_ops",
        "title": "cma_heap dma_buf_ops (vmap→do_vmap / get_phys_addr★ / release)",
        "mounts": [
          "anon",
          "shell"
        ],
        "mountNames": [
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "cma_heap_get_phys_addr★ / vmap",
            "funcKey": "cma_heap_c:cma_heap_get_phys_addr",
            "line": "cma_heap.c:246,205",
            "sub": "page_to_phys(cma_pages)",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf",
                "structId": "dma_buf",
                "members": [
                  [
                    "size",
                    "size_t",
                    "4096"
                  ],
                  [
                    "file",
                    "struct file *",
                    "file#2 (fd=4, anon:dmabuf)"
                  ],
                  [
                    "ops",
                    "const struct dma_buf_ops *",
                    "&carveout_heap_buf_ops"
                  ],
                  [
                    "exp_name",
                    "const char *",
                    "\"carveout-heap\""
                  ],
                  [
                    "priv",
                    "void *",
                    "struct carveout_heap_view *view"
                  ],
                  [
                    "resv",
                    "struct dma_resv *",
                    "&backing->resv"
                  ]
                ]
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 cma_heap phys/vmap",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "cma_heap_c:cma_heap_get_phys_addr",
            "hl": [
              246,
              253,
              254
            ],
            "note": "公司团队同样为 cma_heap 扩展了 get_phys_addr()；点左侧任意行切各自完整 C 源码。",
            "modelState": {
              "anon": {
                "state": "ioctl_ready",
                "ioctlLit": "PHYS"
              },
              "shell": {
                "badge": "cma phys = page_to_phys()",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ *addr = page_to_phys(buffer->cma_pages)"
                ]
              }
            }
          }
        ]
      }
    }
  }
];
