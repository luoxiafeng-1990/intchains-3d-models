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
        "beatIdx": 1,
        "kind": "single"
      },
      {
        "fn": "dma_heap_get_name",
        "line": 377,
        "chainId": "ch_helpers",
        "beatIdx": 2,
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
                    "f_path",
                    "struct path { mnt; dentry; }",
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
                    "&carveout_heap (slots[0])"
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
                "val": "DMA_HEAP_IOCTL_ALLOC (0xc018_4800)"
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
                    "f_path",
                    "struct path { mnt; dentry; }",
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
                    "&carveout_heap (slots[0])"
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
                "val": "&carveout_heap (slots[0])",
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
                    "refcount",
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
                "priv": "slots[0]→&carveout",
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "/proc/self/fd/3 → &dma_heap_fops"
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
                    "f_op": "&dma_heap_fops"
                  }
                },
                {
                  "structId": "dma_heap_allocation_data",
                  "highlightFields": [
                    "len",
                    "fd_flags",
                    "heap_flags"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "vfs",
              "struct",
              "shell"
            ]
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
                "priv": "slots[0]→&carveout",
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "/proc/self/fd/3 (file#1)"
                ]
              },
              "structs": [
                {
                  "structId": "file",
                  "highlightFields": [
                    "private_data"
                  ],
                  "overrides": {
                    "private_data": "(struct dma_heap *)heap"
                  }
                },
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "ops",
                    "name",
                    "priv"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "vfs",
              "struct",
              "shell"
            ]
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
                "priv": "slots[0]→&carveout"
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "/proc/self/fd/3 (file#1)"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "ops",
                    "name"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "size",
                    "ops",
                    "exp_name"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "xarray",
              "anon",
              "struct",
              "shell"
            ]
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
                "priv": "slots[0]→&carveout"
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
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/self/fd/3 (file#1)",
                  "+ /proc/self/fd/4 → anon:dmabuf [&dma_buf_fops]"
                ]
              },
              "arrayTable": {
                "id": "fdtable",
                "accent": "violet",
                "hdrLabel": "struct fdtable *fdt\nstruct file __rcu **fd[]",
                "metaTitle": "struct fdtable->fd[] —— 进程打开文件指针数组 (fdtable.h:27)",
                "colHeader": "下标 [fd] → struct file *",
                "structId": "fdtable",
                "desc": "进程 files_struct->fdt->fd[] 是标准的1列多行指针数组：get_unused_fd_flags() 占空闲位，fd_install(fd, file) 将新 struct file* 写入 fd[fd]。",
                "loc": "include/linux/fdtable.h:27-34 · drivers/dma-buf/dma-buf.c:860-874",
                "rows": [
                  {
                    "key": "fd0",
                    "idxLbl": "[0]",
                    "label": "fd[0] → stdin\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd1",
                    "idxLbl": "[1]",
                    "label": "fd[1] → stdout\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd2",
                    "idxLbl": "[2]",
                    "label": "fd[2] → stderr\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd3",
                    "idxLbl": "[3]",
                    "label": "fd[3] → /dev/dma_heap\n&dma_heap_fops",
                    "state": "used",
                    "structId": "file"
                  },
                  {
                    "key": "fd4",
                    "idxLbl": "[4]",
                    "label": "+ fd[4] → anon_inode:dmabuf\n&dma_buf_fops",
                    "state": "add",
                    "structId": "file"
                  },
                  {
                    "key": "fd_next",
                    "idxLbl": "[5]",
                    "label": "fd[5] → NULL\n(open_fds bit=0)",
                    "state": "empty",
                    "structId": "fdtable"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "file",
                    "size",
                    "ops"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "fdtable",
                  "highlightFields": [
                    "fd",
                    "open_fds",
                    "close_on_exec"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "anon",
              "array_table",
              "struct",
              "shell"
            ],
            "focusBay": "array_table"
          }
        ]
      },
      "ch_init": {
        "id": "ch_init",
        "title": "dma_heap_init(L478) + 回调配方 dma_heap_devnode(L473)",
        "mounts": [
          "chrdevs",
          "cdev_map",
          "vfs",
          "struct",
          "shell"
        ],
        "mountNames": [
          "ArrayTableStack3D(chrdevs[255])",
          "CdevMapProbesRack3D",
          "VfsTripleMatrix3D",
          "StructTower3D",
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
            "note": "只写 chrdevs[250] 的 struct char_device_struct（cdev=NULL）；cdev_map->probes[250] 为空桶（0 个 struct probe）；class_create() 尚未执行！",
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
                "sys": [],
                "proc": [
                  "+ /proc/devices: 250 dma_heap（probes[250] 空桶，0 个 struct probe）"
                ]
              },
              "chrdevs": {
                "id": "chrdevs",
                "accent": "emerald",
                "hdrLabel": "① static struct char_device_struct\n*chrdevs[255]",
                "metaTitle": "chrdevs[255] —— 字符设备主号占号哈希数组 (fs/char_dev.c:30)",
                "colHeader": "下标 [major%255] → struct char_device_struct *",
                "structId": "char_device_struct",
                "desc": "static struct char_device_struct *chrdevs[255]：以1列多行数组表表征。alloc_chrdev_region/unregister_chrdev_region 只读写此表；cdev_map->probes[255] 是另一张独立路由表。",
                "loc": "fs/char_dev.c:30-37,96-145,171-189,236,311",
                "rows": [
                  {
                    "key": "m1",
                    "idxLbl": "[1]",
                    "label": "[1] mem\n0..255 (固定主号)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "m10",
                    "idxLbl": "[10]",
                    "label": "[10] misc\n0..255 (杂项框架)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "gap",
                    "idxLbl": "...",
                    "label": "… chrdevs[11..249] …\n空槽或其它驱动",
                    "state": "ellipsis"
                  },
                  {
                    "key": "m250",
                    "idxLbl": "[250]",
                    "label": "+ [250] \"dma_heap\"\nminor 0..127 (cdev=NULL)",
                    "state": "add",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "m254",
                    "idxLbl": "[254]",
                    "label": "[254] (空闲槽位)\nNULL",
                    "state": "empty",
                    "structId": "char_device_struct"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "char_device_struct",
                  "highlightFields": [
                    "major",
                    "baseminor",
                    "minorct",
                    "name",
                    "cdev"
                  ],
                  "overrides": {
                    "major": "250",
                    "baseminor": "0",
                    "minorct": "128",
                    "name": "\"dma_heap\"",
                    "cdev": "NULL"
                  }
                }
              ]
            },
            "focusBay": "chrdevs",
            "mounts": [
              "chrdevs",
              "cdev_map",
              "struct",
              "shell"
            ]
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
                "badgeCls": "diff-add",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [
                  "+ /sys/class/dma_heap/ (空类目录)"
                ],
                "proc": [
                  "250 dma_heap（probes[250] 空桶，0 个 struct probe）"
                ]
              },
              "chrdevs": {
                "id": "chrdevs",
                "accent": "emerald",
                "hdrLabel": "① static struct char_device_struct\n*chrdevs[255]",
                "metaTitle": "chrdevs[255] —— 字符设备主号占号哈希数组 (fs/char_dev.c:30)",
                "colHeader": "下标 [major%255] → struct char_device_struct *",
                "structId": "char_device_struct",
                "desc": "static struct char_device_struct *chrdevs[255]：以1列多行数组表表征。alloc_chrdev_region/unregister_chrdev_region 只读写此表；cdev_map->probes[255] 是另一张独立路由表。",
                "loc": "fs/char_dev.c:30-37,96-145,171-189,236,311",
                "rows": [
                  {
                    "key": "m1",
                    "idxLbl": "[1]",
                    "label": "[1] mem\n0..255 (固定主号)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "m10",
                    "idxLbl": "[10]",
                    "label": "[10] misc\n0..255 (杂项框架)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "gap",
                    "idxLbl": "...",
                    "label": "… chrdevs[11..249] …\n空槽或其它驱动",
                    "state": "ellipsis"
                  },
                  {
                    "key": "m250",
                    "idxLbl": "[250]",
                    "label": "[250] \"dma_heap\"\nminor 0..127 (cdev=NULL; // 未cdev_add)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "m254",
                    "idxLbl": "[254]",
                    "label": "[254] (空闲槽位)\nNULL",
                    "state": "empty",
                    "structId": "char_device_struct"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "class",
                  "highlightFields": [
                    "name",
                    "devnode"
                  ],
                  "overrides": {
                    "name": "\"dma_heap\"",
                    "devnode": "NULL (下一行 L491 赋值)"
                  }
                }
              ]
            },
            "focusBay": "shell",
            "mounts": [
              "chrdevs",
              "vfs",
              "struct",
              "shell"
            ]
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
                "badge": "~ class->devnode 就绪",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/ (仍无 dma_heap/，等后续 device_create 才调用 devnode)"
                ],
                "sys": [
                  "~ /sys/class/dma_heap/ (已挂 devnode=\"dma_heap/%s\")"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              },
              "structs": [
                {
                  "structId": "class",
                  "highlightFields": [
                    "name",
                    "devnode"
                  ],
                  "overrides": {
                    "name": "\"dma_heap\"",
                    "devnode": "dma_heap_devnode (L491 挂载)"
                  }
                }
              ]
            },
            "focusBay": "shell",
            "mounts": [
              "vfs",
              "struct",
              "shell"
            ]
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
                    "priv (pool=0xffff_0000_8120_0000 [堆控制块VA] gen_pool)"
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [
                  "/sys/class/dma_heap/ (0 设备)"
                ],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "heap_devt",
                    "name",
                    "ops",
                    "refcount"
                  ],
                  "overrides": {
                    "heap_devt": "MKDEV(250, 0)"
                  }
                }
              ]
            },
            "focusBay": "xarray",
            "mounts": [
              "xarray",
              "struct",
              "shell"
            ]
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "chrdevs": {
                "id": "chrdevs",
                "accent": "emerald",
                "hdrLabel": "① static struct char_device_struct\n*chrdevs[255]",
                "metaTitle": "chrdevs[255] —— 字符设备主号占号哈希数组 (fs/char_dev.c:30)",
                "colHeader": "下标 [major%255] → struct char_device_struct *",
                "structId": "char_device_struct",
                "desc": "static struct char_device_struct *chrdevs[255]：以1列多行数组表表征。alloc_chrdev_region/unregister_chrdev_region 只读写此表；cdev_map->probes[255] 是另一张独立路由表。",
                "loc": "fs/char_dev.c:30-37,96-145,171-189,236,311",
                "rows": [
                  {
                    "key": "m1",
                    "idxLbl": "[1]",
                    "label": "[1] mem\n0..255 (固定主号)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "m10",
                    "idxLbl": "[10]",
                    "label": "[10] misc\n0..255 (杂项框架)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "gap",
                    "idxLbl": "...",
                    "label": "… chrdevs[11..249] …\n空槽或其它驱动",
                    "state": "ellipsis"
                  },
                  {
                    "key": "m250",
                    "idxLbl": "[250]",
                    "label": "[250] \"dma_heap\"\nminor 0..127 (cdev→&heap_cdev)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "m254",
                    "idxLbl": "[254]",
                    "label": "[254] (空闲槽位)\nNULL",
                    "state": "empty",
                    "structId": "char_device_struct"
                  }
                ]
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
                    "ops": "&dma_heap_fops",
                    "dev": "250:0",
                    "count": "1"
                  }
                },
                {
                  "structId": "probe",
                  "highlightFields": [
                    "dev",
                    "range",
                    "data",
                    "get"
                  ],
                  "overrides": {
                    "dev": "250:0",
                    "range": "1",
                    "data": "&heap->heap_cdev"
                  }
                }
              ]
            },
            "focusBay": "cdev_map",
            "mounts": [
              "chrdevs",
              "cdev_map",
              "struct",
              "shell"
            ]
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
                "badge": "+ /dev/dma_heap/carveout-heap",
                "badgeCls": "diff-add",
                "dev": [
                  "+ /dev/dma_heap/",
                  "+ /dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "+ /sys/class/dma_heap/carveout-heap -> ../../devices/virtual/dma_heap/carveout-heap"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              },
              "wood": {
                "stage": "dev_ready",
                "desc": "device_create() 唤醒 devtmpfsd，调用 class->devnode 生成 dma_heap/carveout-heap"
              },
              "structs": [
                {
                  "structId": "device",
                  "highlightFields": [
                    "devt",
                    "class",
                    "kobj"
                  ],
                  "overrides": {
                    "devt": "MKDEV(250, 0)"
                  }
                }
              ]
            },
            "focusBay": "vfs",
            "mounts": [
              "vfs",
              "devtmpfs_tree",
              "struct",
              "shell"
            ]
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "/sys/class/dma_heap/carveout-heap"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "list",
                    "refcount",
                    "name"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "list_head",
                  "highlightFields": [
                    "next",
                    "prev"
                  ],
                  "overrides": {}
                }
              ]
            },
            "focusBay": "list",
            "mounts": [
              "list",
              "struct",
              "shell"
            ]
          }
        ]
      },
      "ch_open": {
        "id": "ch_open",
        "title": "dma_heap_open(L197) 全链路 — sys_openat→def_chr_fops→chrdev_open→probes[250]→replace_fops→xa_load",
        "mounts": [
          "vfs",
          "cdev_map",
          "xarray",
          "shell"
        ],
        "mountNames": [
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D",
          "XArrayDispatchRack3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "sys_openat",
            "funcKey": "fs/open.c:1424",
            "line": "fs/open.c:1442-1449",
            "sub": "get_unused_fd_flags\n→ fd=3\n→ do_filp_open\n（alloc_empty_file 建 struct file）",
            "params": [
              {
                "name": "name",
                "type": "const char __user *",
                "val": "\"/dev/dma_heap/carveout-heap\""
              },
              {
                "name": "how.flags",
                "type": "int",
                "val": "O_RDWR|O_CLOEXEC"
              },
              {
                "name": "f",
                "type": "struct file *",
                "val": "alloc_empty_file() 新建",
                "members": [
                  [
                    "f_count",
                    "atomic_long_t",
                    "1"
                  ],
                  [
                    "f_mode",
                    "fmode_t",
                    "FMODE_OPENED 之前为 0"
                  ],
                  [
                    "f_op",
                    "const struct file_operations *",
                    "NULL（还未装）"
                  ],
                  [
                    "private_data",
                    "void *",
                    "NULL"
                  ]
                ]
              }
            ],
            "isExternal": true
          },
          {
            "fn": "do_dentry_open",
            "funcKey": "fs/open.c:895",
            "line": "fs/open.c:902,938,950-952",
            "sub": "f->f_inode = inode\nf->f_op = fops_get(inode->i_fop)\n→ &def_chr_fops\n→ def_chr_fops->open = chrdev_open",
            "params": [
              {
                "name": "inode",
                "type": "struct inode *",
                "val": "devtmpfs 在 device_create 时建好的那个",
                "members": [
                  [
                    "i_mode",
                    "umode_t",
                    "S_IFCHR|0600"
                  ],
                  [
                    "i_rdev",
                    "dev_t",
                    "MKDEV(250,0)=250:0"
                  ],
                  [
                    "i_fop",
                    "const struct file_operations *",
                    "&def_chr_fops（初始化时写死）"
                  ],
                  [
                    "i_cdev",
                    "struct cdev *",
                    "NULL（还没人 open 过）"
                  ]
                ]
              },
              {
                "name": "f",
                "type": "struct file *",
                "val": "刚 kmem_cache_zalloc 出来的",
                "members": [
                  [
                    "f_path",
                    "struct path",
                    "dentry=/dev/dma_heap/carveout-heap"
                  ],
                  [
                    "f_inode",
                    "struct inode *",
                    "← 参数 inode"
                  ],
                  [
                    "f_op",
                    "const struct file_operations *",
                    "&def_chr_fops（L938 继承）"
                  ],
                  [
                    "private_data",
                    "void *",
                    "NULL"
                  ]
                ]
              }
            ],
            "isExternal": true
          },
          {
            "fn": "chrdev_open",
            "funcKey": "char_dev_c:chrdev_open",
            "line": "fs/char_dev.c:373-424",
            "sub": "spin_lock(cdev_lock)\np = inode->i_cdev 为 NULL\n→ 释放锁走慢路径",
            "params": [
              {
                "name": "inode",
                "type": "struct inode *",
                "val": "i_rdev=250:0 / i_cdev=NULL",
                "members": [
                  [
                    "i_rdev",
                    "dev_t",
                    "250:0"
                  ],
                  [
                    "i_cdev",
                    "struct cdev *",
                    "NULL ← 第一次 open 必然走慢路径"
                  ],
                  [
                    "i_fop",
                    "const struct file_operations *",
                    "&def_chr_fops"
                  ],
                  [
                    "i_devices",
                    "struct list_head",
                    "尚未挂到任何 cdev->list"
                  ]
                ]
              },
              {
                "name": "filp",
                "type": "struct file *",
                "val": "f_op=&def_chr_fops",
                "members": [
                  [
                    "f_op",
                    "const struct file_operations *",
                    "&def_chr_fops"
                  ],
                  [
                    "f_inode",
                    "struct inode *",
                    "→ inode(250:0)"
                  ],
                  [
                    "private_data",
                    "void *",
                    "NULL"
                  ]
                ]
              }
            ]
          },
          {
            "fn": "kobj_lookup(cdev_map, inode->i_rdev)",
            "funcKey": "char_dev_c:chrdev_open",
            "line": "drivers/base/map.c:95-133",
            "sub": "p = cdev_map->probes[MAJOR(250:0)%255]\n      = probes[250]\n→ 遍历 probe 链\n→ exact_lock(250:0, cdev)\n→ probe()=exact_match → &cdev->kobj",
            "params": [
              {
                "name": "domain",
                "type": "struct kobj_map *",
                "val": "cdev_map（全局单例）",
                "members": [
                  [
                    "probes[255]",
                    "struct probe *",
                    "probes[250] → probe{dev=250:0,range=1}",
                    null
                  ],
                  [
                    "lock",
                    "struct mutex *",
                    "&cdev_lock 之外的 domain 锁"
                  ]
                ]
              },
              {
                "name": "dev",
                "type": "dev_t",
                "val": "inode->i_rdev = 250:0"
              },
              {
                "name": "p",
                "type": "struct probe *",
                "val": "命中的链表节点",
                "members": [
                  [
                    "next",
                    "struct probe *",
                    "NULL（只有 dma_heap 一族 len=1）"
                  ],
                  [
                    "dev",
                    "dev_t",
                    "MKDEV(250,0)"
                  ],
                  [
                    "range",
                    "unsigned long",
                    "1"
                  ],
                  [
                    "owner",
                    "struct module *",
                    "NULL（内建）"
                  ],
                  [
                    "get",
                    "kobj_probe_t *",
                    "exact_match"
                  ],
                  [
                    "lock",
                    "int (*)(dev_t,void *)",
                    "exact_lock → cdev_get(p)"
                  ],
                  [
                    "data",
                    "void *",
                    "&heap->heap_cdev（即 &cdev）"
                  ]
                ]
              },
              {
                "name": "*index",
                "type": "int",
                "val": "0（= dev - p->dev）"
              },
              {
                "name": "返回",
                "type": "struct kobject *",
                "val": "&cdev->kobj → container_of 得 &heap->heap_cdev"
              }
            ],
            "isExternal": true
          },
          {
            "fn": "container_of + 缓存 i_cdev",
            "funcKey": "char_dev_c:chrdev_open",
            "line": "fs/char_dev.c:386-398",
            "sub": "new = container_of(kobj, struct cdev, kobj)\nspin_lock(cdev_lock)\ninode->i_cdev = p = new\nlist_add(&inode->i_devices, &p->list)",
            "params": [
              {
                "name": "inode",
                "type": "struct inode *",
                "val": "第二次上锁后复查",
                "members": [
                  [
                    "i_cdev",
                    "struct cdev *",
                    "NULL → &carveout_heap.heap_cdev（缓存）"
                  ],
                  [
                    "i_devices",
                    "struct list_head",
                    "挂到 cdev->list（下次 open 快路径）"
                  ]
                ]
              },
              {
                "name": "p",
                "type": "struct cdev *",
                "val": "&carveout_heap.heap_cdev",
                "members": [
                  [
                    "kobj",
                    "struct kobject",
                    "name='carveout-heap'"
                  ],
                  [
                    "owner",
                    "struct module *",
                    "NULL"
                  ],
                  [
                    "ops",
                    "const struct file_operations *",
                    "&dma_heap_fops"
                  ],
                  [
                    "list",
                    "struct list_head",
                    "inode->i_devices 链进来"
                  ],
                  [
                    "dev",
                    "dev_t",
                    "250:0（cdev_add 时写）"
                  ],
                  [
                    "count",
                    "unsigned int",
                    "1"
                  ]
                ]
              }
            ]
          },
          {
            "fn": "replace_fops(filp, p->ops)",
            "funcKey": "char_dev_c:chrdev_open",
            "line": "fs/char_dev.c:408-414",
            "sub": "fops = fops_get(p->ops)   → &dma_heap_fops\nreplace_fops(filp, fops)\nfilp->f_op->open(inode, filp)  ← 进入 dma_heap_open",
            "params": [
              {
                "name": "filp",
                "type": "struct file *",
                "val": "f_op 即将被替换",
                "members": [
                  [
                    "f_op",
                    "const struct file_operations *",
                    "&def_chr_fops → &dma_heap_fops"
                  ],
                  [
                    "f_inode",
                    "struct inode *",
                    "→ inode(250:0)"
                  ],
                  [
                    "private_data",
                    "void *",
                    "NULL（尚未赋值）"
                  ]
                ]
              },
              {
                "name": "fops",
                "type": "const struct file_operations *",
                "val": "&dma_heap_fops",
                "members": [
                  [
                    "open",
                    "int (*)(struct inode *, struct file *)",
                    "dma_heap_open"
                  ],
                  [
                    "release",
                    "int (*)(struct inode *, struct file *)",
                    "dma_heap_release"
                  ],
                  [
                    "unlocked_ioctl",
                    "long (*)(struct file *, unsigned int, unsigned long)",
                    "dma_heap_ioctl"
                  ]
                ]
              }
            ]
          },
          {
            "fn": "dma_heap_open — xa_load 查私有表",
            "funcKey": "dma_heap_c:dma_heap_open",
            "line": "drivers/dma-buf/dma-heap.c:197-212",
            "sub": "heap = xa_load(&dma_heap_minors, iminor(inode))\n      = xa_load(&dma_heap_minors, 0)\n→ 返回 carveout_heap 指针（不是 cdev_map！）",
            "params": [
              {
                "name": "inode",
                "type": "struct inode *",
                "val": "iminor(inode)=MINOR(i_rdev)=0",
                "members": [
                  [
                    "i_rdev",
                    "dev_t",
                    "250:0"
                  ],
                  [
                    "i_cdev",
                    "struct cdev *",
                    "&carveout_heap.heap_cdev（已缓存）"
                  ],
                  [
                    "i_fop",
                    "const struct file_operations *",
                    "&def_chr_fops"
                  ]
                ]
              },
              {
                "name": "xa",
                "type": "struct xarray *",
                "val": "&dma_heap_minors",
                "members": [
                  [
                    "xa_head",
                    "xa_head 指针",
                    "INDEX 树根（xa_alloc 建的）"
                  ],
                  [
                    "xa_flags",
                    "gfp_t",
                    "DEFINE_XARRAY_ALLOC 的标记"
                  ]
                ]
              },
              {
                "name": "index",
                "type": "unsigned long",
                "val": "iminor(inode) = 0"
              },
              {
                "name": "返回值 heap",
                "type": "struct dma_heap *",
                "val": "&carveout_heap",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"carveout\""
                  ],
                  [
                    "ops",
                    "const struct dma_heap_ops *",
                    "&carveout_heap_ops"
                  ],
                  [
                    "priv",
                    "void *",
                    "struct carveout_heap *"
                  ],
                  [
                    "heap_devt",
                    "dev_t",
                    "250:0"
                  ],
                  [
                    "heap_cdev",
                    "struct cdev",
                    "dev=250:0 ops=&dma_heap_fops"
                  ]
                ]
              }
            ],
            "isExternal": true
          },
          {
            "fn": "异常分支：xa_load 返回 NULL",
            "funcKey": "dma_heap_c:dma_heap_open",
            "line": "drivers/dma-buf/dma-heap.c:202-205",
            "sub": "if (!heap) {\n  pr_err(\"minor %d unknown\")\n  return -ENODEV;   ← open() 失败",
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "NULL（该 minor 没登记）"
              },
              {
                "name": "inode->i_rdev",
                "type": "dev_t",
                "val": "例如 250:9（超界/已被 dma_heap_remove）"
              },
              {
                "name": "返回",
                "type": "int",
                "val": "-ENODEV → 用户态 open() 拿 -1，errno=ENODEV"
              }
            ],
            "isExternal": true,
            "extra": true
          },
          {
            "fn": "file->private_data = heap",
            "funcKey": "dma_heap_c:dma_heap_open",
            "line": "drivers/dma-buf/dma-heap.c:208-211",
            "sub": "file->private_data = heap\nnonseekable_open(inode, file)\nreturn 0",
            "params": [
              {
                "name": "file",
                "type": "struct file *",
                "val": "fd=3 的表项",
                "members": [
                  [
                    "f_op",
                    "const struct file_operations *",
                    "&dma_heap_fops"
                  ],
                  [
                    "f_inode",
                    "struct inode *",
                    "→ inode(250:0)"
                  ],
                  [
                    "private_data",
                    "void *",
                    "NULL → &carveout_heap"
                  ],
                  [
                    "f_flags",
                    "unsigned int",
                    "O_RDWR|O_CLOEXEC"
                  ]
                ]
              },
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "&carveout_heap",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"carveout\""
                  ],
                  [
                    "heap_devt",
                    "dev_t",
                    "250:0"
                  ]
                ]
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/8 L1442-1449 sys_openat：建 file + 占 fd",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "fs/open.c:1424",
            "hl": [
              1442,
              1444,
              1449
            ],
            "note": "用户 open(\"/dev/dma_heap/carveout-heap\") 先占一个空 fd，再 alloc_empty_file() 造 struct file；此时 f_op 还是 NULL，inode 是 devtmpfs 在 device_create 时早就建好的。",
            "modelState": {
              "vfs": {
                "minor": "250:0",
                "allRows": false,
                "stage": "dev_ready",
                "priv": "未open",
                "litDentry": true
              },
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0"
              },
              "xarray": {
                "slots": 4,
                "litIdx": -1,
                "prefix": "XA"
              },
              "shell": {
                "badge": "~ sys_openat: fd=3 已占，file 新建",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "/sys/class/dma_heap/carveout-heap"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap",
                  "~ fd=3 file{ f_op=NULL, private_data=NULL }"
                ]
              },
              "arrayTable": {
                "id": "fdtable",
                "accent": "violet",
                "hdrLabel": "struct fdtable *fdt\nstruct file __rcu **fd[]",
                "metaTitle": "struct fdtable->fd[] —— 进程打开文件指针数组 (fdtable.h:27)",
                "colHeader": "下标 [fd] → struct file *",
                "structId": "fdtable",
                "desc": "进程 files_struct->fdt->fd[] 是标准的1列多行指针数组：get_unused_fd_flags() 占空闲位，fd_install(fd, file) 将新 struct file* 写入 fd[fd]。",
                "loc": "include/linux/fdtable.h:27-34 · drivers/dma-buf/dma-buf.c:860-874",
                "rows": [
                  {
                    "key": "fd0",
                    "idxLbl": "[0]",
                    "label": "fd[0] → stdin\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd1",
                    "idxLbl": "[1]",
                    "label": "fd[1] → stdout\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd2",
                    "idxLbl": "[2]",
                    "label": "fd[2] → stderr\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd3",
                    "idxLbl": "[3]",
                    "label": "fd[3] → /dev/dma_heap\n&dma_heap_fops",
                    "state": "used",
                    "structId": "file"
                  },
                  {
                    "key": "fd_next",
                    "idxLbl": "[4]",
                    "label": "fd[4] → NULL\n(open_fds bit=0)",
                    "state": "empty",
                    "structId": "fdtable"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "fdtable",
                  "highlightFields": [
                    "fd",
                    "open_fds"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op",
                    "private_data"
                  ],
                  "overrides": {
                    "f_op": "NULL",
                    "private_data": "NULL"
                  }
                }
              ]
            },
            "mounts": [
              "vfs",
              "array_table",
              "struct",
              "shell"
            ]
          },
          {
            "label": "2/8 L938 继承 &def_chr_fops 调 chrdev_open",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "fs/open.c:895",
            "hl": [
              902,
              938,
              950,
              952
            ],
            "note": "do_dentry_open 把 inode->i_fop（= &def_chr_fops）装进 file->f_op，然后调用 f_op->open = chrdev_open。所以此刻 file->f_op 仍是 def_chr_fops，真正驱动 fops 还没换上。",
            "modelState": {
              "vfs": {
                "minor": "250:0",
                "allRows": false,
                "stage": "dev_ready",
                "priv": "未open",
                "litInode": true
              },
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0"
              },
              "xarray": {
                "slots": 4,
                "litIdx": -1,
                "prefix": "XA"
              },
              "shell": {
                "badge": "~ f_op=&def_chr_fops → chrdev_open",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "/sys/class/dma_heap/carveout-heap"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap",
                  "~ fd=3 f_op=&def_chr_fops (i_fop 继承)"
                ]
              },
              "structs": [
                {
                  "structId": "inode",
                  "highlightFields": [
                    "i_rdev",
                    "i_fop"
                  ],
                  "overrides": {
                    "i_fop": "&def_chr_fops"
                  }
                },
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op"
                  ],
                  "overrides": {
                    "f_op": "&def_chr_fops"
                  }
                }
              ]
            },
            "mounts": [
              "vfs",
              "struct",
              "shell"
            ]
          },
          {
            "label": "3/8 chrdev_open：i_cdev=NULL 走慢路径",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "char_dev_c:chrdev_open",
            "hl": [
              381,
              386
            ],
            "note": "chrdev_open 先看 inode->i_cdev 缓存，第一次 open 为 NULL，所以必须去 cdev_map 里按 i_rdev 反查真正的 struct cdev。",
            "modelState": {
              "vfs": {
                "minor": "250:0",
                "allRows": false,
                "stage": "dev_ready",
                "priv": "未open",
                "litInode": true
              },
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0"
              },
              "xarray": {
                "slots": 4,
                "litIdx": -1,
                "prefix": "XA"
              },
              "shell": {
                "badge": "~ chrdev_open: i_cdev=NULL",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "/sys/class/dma_heap/carveout-heap"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap",
                  "~ fd=3 i_cdev=NULL → 查 cdev_map"
                ]
              },
              "structs": [
                {
                  "structId": "inode",
                  "highlightFields": [
                    "i_rdev",
                    "i_cdev"
                  ],
                  "overrides": {
                    "i_cdev": "NULL"
                  }
                },
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op"
                  ],
                  "overrides": {
                    "f_op": "&def_chr_fops"
                  }
                }
              ]
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "struct",
              "shell"
            ]
          },
          {
            "label": "4/8 kobj_lookup：probes[MAJOR(250:0)%255]=probes[250]",
            "activeNodeIdx": 3,
            "activeEdgeIdx": -1,
            "funcKey": "char_dev_c:chrdev_open",
            "hl": [
              95,
              104,
              109,
              120,
              126
            ],
            "note": "250 来自 inode->i_rdev 的 MAJOR()，不是 inode 的 ino，也不是文件名。250%255=250，于是查中右侧机架 M250 那个桶；桶里链表的 probe->data 就是 cdev_add 存进去的 &heap->heap_cdev。exact_lock 做 cdev_get，exact_match 返回 &cdev->kobj。",
            "modelState": {
              "vfs": {
                "minor": "250:0",
                "allRows": false,
                "stage": "dev_ready",
                "priv": "未open",
                "litInode": true
              },
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0",
                "mapHint": "kobj_lookup: probes[250] → probe{dev=250:0,range=1} → exact_lock → exact_match → &cdev->kobj"
              },
              "xarray": {
                "slots": 4,
                "litIdx": -1,
                "prefix": "XA"
              },
              "shell": {
                "badge": "~ kobj_lookup(major=250)→probes[250]",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "/sys/class/dma_heap/carveout-heap"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap",
                  "~ fd=3 kobj_lookup(cdev_map,250:0) 命中 M250 第0柱"
                ]
              },
              "structs": [
                {
                  "structId": "inode",
                  "highlightFields": [
                    "i_rdev",
                    "i_cdev"
                  ],
                  "overrides": {
                    "i_cdev": "NULL"
                  }
                },
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op"
                  ],
                  "overrides": {
                    "f_op": "&def_chr_fops"
                  }
                }
              ]
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "struct",
              "shell"
            ]
          },
          {
            "label": "5/8 缓存 i_cdev 并 replace_fops=&dma_heap_fops",
            "activeNodeIdx": 4,
            "activeEdgeIdx": -1,
            "funcKey": "char_dev_c:chrdev_open",
            "hl": [
              390,
              394,
              395,
              408,
              412
            ],
            "note": "container_of 把 kobject 还原成 cdev，写回 inode->i_cdev 供下次快路径；然后把 file->f_op 从 def_chr_fops 换成 cdev->ops = &dma_heap_fops。注意：到这一步 XArray 一次都没查。",
            "modelState": {
              "vfs": {
                "minor": "250:0",
                "allRows": false,
                "stage": "fops_swapped",
                "priv": "未open",
                "litFile": true
              },
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0"
              },
              "xarray": {
                "slots": 4,
                "litIdx": -1,
                "prefix": "XA"
              },
              "shell": {
                "badge": "+ f_op=&dma_heap_fops, i_cdev 已缓存",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "/sys/class/dma_heap/carveout-heap"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap",
                  "+ fd=3 f_op=&dma_heap_fops · inode->i_cdev=&cdev(250:0)"
                ]
              },
              "structs": [
                {
                  "structId": "inode",
                  "highlightFields": [
                    "i_rdev",
                    "i_cdev"
                  ],
                  "overrides": {
                    "i_cdev": "&heap->heap_cdev"
                  }
                },
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op"
                  ],
                  "overrides": {
                    "f_op": "&dma_heap_fops"
                  }
                }
              ]
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "struct",
              "shell"
            ]
          },
          {
            "label": "6/8 L414→dma_heap_open L201 xa_load(&dma_heap_minors,0)",
            "activeNodeIdx": 6,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_open",
            "hl": [
              197,
              201
            ],
            "note": "第 5 步的 replace_fops 后，chrdev_open 调 filp->f_op->open= dma_heap_open。这里才第一次碰框架私有表：iminor(inode)=MINOR(250:0)=0，xa_load 在 XArray 里取 0 号槽，得到 &carveout_heap。cdev_map 只负责找到 cdev/fops，不负责找 heap。",
            "modelState": {
              "vfs": {
                "minor": "250:0",
                "allRows": false,
                "stage": "fops_swapped",
                "priv": "查找中...",
                "litFile": true
              },
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0"
              },
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA"
              },
              "shell": {
                "badge": "~ L201 xa_load(&dma_heap_minors, 0)",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "/sys/class/dma_heap/carveout-heap"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap",
                  "~ fd=3 xa_load(m=0) 查私有 XArray ..."
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "ops",
                    "name"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op",
                    "private_data"
                  ],
                  "overrides": {
                    "f_op": "&dma_heap_fops",
                    "private_data": "NULL"
                  }
                }
              ]
            },
            "mounts": [
              "vfs",
              "xarray",
              "struct",
              "shell"
            ]
          },
          {
            "label": "7/8 异常：xa_load 返回 NULL → -ENODEV",
            "activeNodeIdx": 7,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_open",
            "hl": [
              202,
              203,
              204,
              205
            ],
            "note": "若该 minor 在 XArray 里没有条目（超界或被 dma_heap_remove 拿走），xa_load 返回 NULL，dma_heap_open 打 pr_err 并返回 -ENODEV；do_dentry_open 清理 file，fd_install 不执行，用户态 open() 拿到 -1。对照：kobj_lookup 找不到 cdev 时返回的是 -ENXIO（第4步那条路）。",
            "modelState": {
              "vfs": {
                "minor": "250:0",
                "allRows": false,
                "stage": "fops_swapped",
                "priv": "NULL→ENODEV",
                "litFile": true
              },
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0",
                "mapHint": "对照：kobj_lookup 未命中 → chrdev_open 返回 -ENXIO（char_dev.c:388）"
              },
              "xarray": {
                "slots": 4,
                "litIdx": -1,
                "prefix": "XA"
              },
              "shell": {
                "badge": "- open 失败 errno=ENODEV",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "/sys/class/dma_heap/carveout-heap"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap",
                  "- fd=3 未安装 (dma_heap_open 返回 -ENODEV)"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "ops",
                    "name"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op",
                    "private_data"
                  ],
                  "overrides": {
                    "f_op": "&dma_heap_fops",
                    "private_data": "NULL"
                  }
                }
              ]
            },
            "mounts": [
              "vfs",
              "xarray",
              "struct",
              "shell"
            ]
          },
          {
            "label": "8/8 L208 file->private_data=&carveout_heap",
            "activeNodeIdx": 8,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_open",
            "hl": [
              208,
              209,
              211
            ],
            "note": "heap 指针存进 file->private_data。之后 ioctl(fd, DMA_HEAP_IOCTL_ALLOC) 在 dma_heap_ioctl_allocate 里直接 file->private_data 取 heap，不用再查任何表。",
            "modelState": {
              "vfs": {
                "minor": "250:0",
                "allRows": false,
                "stage": "fops_swapped",
                "priv": "slots[0]→&carveout",
                "litFile": true
              },
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0"
              },
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA"
              },
              "shell": {
                "badge": "+ fd=3 就绪 private_data=&carveout_heap",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "/sys/class/dma_heap/carveout-heap"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap",
                  "+ fd=3 { f_op=&dma_heap_fops, private_data=&carveout_heap }"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "ops",
                    "name"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op",
                    "private_data"
                  ],
                  "overrides": {
                    "f_op": "&dma_heap_fops",
                    "private_data": "heap"
                  }
                }
              ]
            },
            "mounts": [
              "vfs",
              "xarray",
              "struct",
              "shell"
            ]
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
                    "refcount",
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
                    "refcount",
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
                "badge": "+ fd=4 (dma_buf_fd)",
                "badgeCls": "diff-add",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "+ /proc/self/fd/4 → anon_inode:dmabuf [&dma_buf_fops]"
                ]
              },
              "arrayTable": {
                "id": "fdtable",
                "accent": "violet",
                "hdrLabel": "struct fdtable *fdt\nstruct file __rcu **fd[]",
                "metaTitle": "struct fdtable->fd[] —— 进程打开文件指针数组 (fdtable.h:27)",
                "colHeader": "下标 [fd] → struct file *",
                "structId": "fdtable",
                "desc": "进程 files_struct->fdt->fd[] 是标准的1列多行指针数组：get_unused_fd_flags() 占空闲位，fd_install(fd, file) 将新 struct file* 写入 fd[fd]。",
                "loc": "include/linux/fdtable.h:27-34 · drivers/dma-buf/dma-buf.c:860-874",
                "rows": [
                  {
                    "key": "fd0",
                    "idxLbl": "[0]",
                    "label": "fd[0] → stdin\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd1",
                    "idxLbl": "[1]",
                    "label": "fd[1] → stdout\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd2",
                    "idxLbl": "[2]",
                    "label": "fd[2] → stderr\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd3",
                    "idxLbl": "[3]",
                    "label": "fd[3] → /dev/dma_heap\n&dma_heap_fops",
                    "state": "used",
                    "structId": "file"
                  },
                  {
                    "key": "fd4",
                    "idxLbl": "[4]",
                    "label": "+ fd[4] → anon_inode:dmabuf\n&dma_buf_fops",
                    "state": "add",
                    "structId": "file"
                  },
                  {
                    "key": "fd_next",
                    "idxLbl": "[5]",
                    "label": "fd[5] → NULL\n(open_fds bit=0)",
                    "state": "empty",
                    "structId": "fdtable"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "file",
                    "size"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "fdtable",
                  "highlightFields": [
                    "fd",
                    "open_fds"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "anon",
              "array_table",
              "struct",
              "shell"
            ]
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "ops",
                    "name"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "ops",
                    "size"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "xarray",
              "anon",
              "struct",
              "shell"
            ]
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
                "badge": "- dma_buf_put → 释放",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "- /proc/self/fd/4 → anon_inode:dmabuf (fput 触发 release)"
                ]
              },
              "arrayTable": {
                "id": "fdtable",
                "accent": "violet",
                "hdrLabel": "struct fdtable *fdt\nstruct file __rcu **fd[]",
                "metaTitle": "struct fdtable->fd[] —— 进程打开文件指针数组 (fdtable.h:27)",
                "colHeader": "下标 [fd] → struct file *",
                "structId": "fdtable",
                "desc": "进程 files_struct->fdt->fd[] 是标准的1列多行指针数组：get_unused_fd_flags() 占空闲位，fd_install(fd, file) 将新 struct file* 写入 fd[fd]。",
                "loc": "include/linux/fdtable.h:27-34 · drivers/dma-buf/dma-buf.c:860-874",
                "rows": [
                  {
                    "key": "fd0",
                    "idxLbl": "[0]",
                    "label": "fd[0] → stdin\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd1",
                    "idxLbl": "[1]",
                    "label": "fd[1] → stdout\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd2",
                    "idxLbl": "[2]",
                    "label": "fd[2] → stderr\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd3",
                    "idxLbl": "[3]",
                    "label": "fd[3] → /dev/dma_heap\n&dma_heap_fops",
                    "state": "used",
                    "structId": "file"
                  },
                  {
                    "key": "fd4",
                    "idxLbl": "[4]",
                    "label": "- fd[4] → anon_inode:dmabuf (已关闭)",
                    "state": "del",
                    "structId": "file"
                  },
                  {
                    "key": "fd_next",
                    "idxLbl": "[5]",
                    "label": "fd[5] → NULL\n(open_fds bit=0)",
                    "state": "empty",
                    "structId": "fdtable"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "file",
                    "ops"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "anon",
              "array_table",
              "struct",
              "shell"
            ]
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "list",
                    "name",
                    "refcount"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "list_head",
                  "highlightFields": [
                    "next",
                    "prev"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "list",
              "struct",
              "shell"
            ]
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
                "badge": "~ h->refcount +1",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "~ /sys/class/dma_heap/carveout-heap (refcount+1)"
                ],
                "proc": [
                  "~ /proc/dma_buf/heapinfo (引用已锁定)"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "refcount",
                    "name"
                  ],
                  "overrides": {
                    "refcount": "kref_get(+1) ★"
                  }
                },
                {
                  "structId": "kref",
                  "highlightFields": [
                    "refcount"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "list",
              "struct",
              "shell"
            ]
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
                    "refcount",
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
                "badge": "~ total_size()",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "~ /proc/dma_buf/heapinfo (读取 total_size)"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "ops",
                    "priv"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_heap_ops",
                  "highlightFields": [
                    "total_size",
                    "allocate"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "xarray",
              "struct",
              "shell"
            ]
          }
        ]
      },
      "ch_put_rel": {
        "id": "ch_put_rel",
        "title": "dma_heap_put(L345) → kref==0 触发 dma_heap_release(L326) 全链路回收",
        "mounts": [
          "list",
          "vfs",
          "cdev_map",
          "xarray",
          "struct",
          "shell"
        ],
        "mountNames": [
          "LinkedList1DStrip3D",
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D",
          "XArrayDispatchRack3D",
          "StructTower3D",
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
                    "refcount",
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
                    "refcount",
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "refcount",
                    "list"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "kref",
                  "highlightFields": [
                    "refcount"
                  ],
                  "overrides": {}
                }
              ]
            },
            "focusBay": "list",
            "mounts": [
              "list",
              "struct",
              "shell"
            ]
          },
          {
            "label": "2/3 L332 list_del + device_destroy",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "dma_heap_c:dma_heap_release",
            "hl": [
              332,
              334
            ],
            "note": "refcount 归零触发 dma_heap_release()：① list_del(&heap->list) 从链表摘除；② device_destroy() 删除 /dev/dma_heap/* 与 /sys/class/dma_heap/* 节点。",
            "mounts": [
              "list",
              "vfs",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "list",
                    "heap_devt",
                    "heap_dev"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "device",
                  "highlightFields": [
                    "devt"
                  ],
                  "overrides": {}
                }
              ],
              "list": {
                "nodes": [],
                "litIdx": -1,
                "state": "put_zero",
                "listName": "heap_list",
                "locked": true
              },
              "vfs": {
                "stage": "deleted"
              },
              "shell": {
                "badge": "- /dev & /sys 节点销毁",
                "badgeCls": "diff-del",
                "dev": [
                  "- /dev/dma_heap/carveout-heap [250:0] (device_destroy)"
                ],
                "sys": [
                  "- /sys/class/dma_heap/carveout-heap (已移除)"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              }
            }
          },
          {
            "label": "3/3 L335 cdev_del + xa_erase + kfree",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "dma_heap_c:dma_heap_release",
            "hl": [
              335,
              336,
              338
            ],
            "note": "逆序继续回收：③ cdev_del() 从 cdev_map->probes[250] 摘除；④ xa_erase(&dma_heap_minors, minor) 清空 XArray 槽位；⑤ kfree(heap) 释放对象。",
            "mounts": [
              "cdev_map",
              "xarray",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "heap_cdev",
                    "heap_devt",
                    "name"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "cdev",
                  "highlightFields": [
                    "dev",
                    "ops"
                  ],
                  "overrides": {}
                }
              ],
              "cdev": {
                "mode": "deleted"
              },
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA",
                "opsNames": [
                  "- slots[0]: 已 xa_erase!",
                  "slots[1]: &cacheable_heap",
                  "slots[2]: &system_heap",
                  "slots[3]: &cma_heap"
                ]
              },
              "shell": {
                "badge": "- cdev_del + xa_erase",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/ (carveout-heap 已删)"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap (probes[250] 第0柱已摘)"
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
          "struct",
          "shell"
        ],
        "mountNames": [
          "XArrayDispatchRack3D",
          "StructTower3D(dma_heap)",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "dma_heap_get_drvdata",
            "treeLbl": "1. dma_heap_get_drvdata",
            "funcKey": "dma_heap_c:dma_heap_get_drvdata",
            "line": "dma-heap.c:320",
            "sub": "返回 heap->priv",
            "depth": 0,
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "carveout-heap",
                "structId": "dma_heap"
              }
            ]
          },
          {
            "fn": "dma_heap_get_dev",
            "treeLbl": "2. dma_heap_get_dev",
            "funcKey": "dma_heap_c:dma_heap_get_dev",
            "line": "dma-heap.c:364",
            "sub": "返回 heap->heap_dev",
            "depth": 0,
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "carveout-heap",
                "structId": "dma_heap"
              }
            ]
          },
          {
            "fn": "dma_heap_get_name",
            "treeLbl": "3. dma_heap_get_name",
            "funcKey": "dma_heap_c:dma_heap_get_name",
            "line": "dma-heap.c:377",
            "sub": "返回 heap->name",
            "depth": 0,
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "carveout-heap",
                "structId": "dma_heap"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "同结构体导出辅助"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "同结构体导出辅助"
          }
        ],
        "beats": [
          {
            "label": "1/3 dma_heap_get_drvdata",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_get_drvdata",
            "hl": [
              320,
              322
            ],
            "note": "返回 heap->priv（如 carveout_heap_priv *），供各具体堆驱动在 allocate 回调取回私有内存池。",
            "mounts": [
              "xarray",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "priv"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "carveout_heap_priv",
                  "highlightFields": [
                    "pool",
                    "heap"
                  ],
                  "overrides": {}
                }
              ],
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA"
              },
              "shell": {
                "badge": "priv → carveout_heap_priv",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              }
            }
          },
          {
            "label": "2/3 dma_heap_get_dev",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_get_dev",
            "hl": [
              364,
              366
            ],
            "note": "返回 heap->heap_dev（device_create 建出的 struct device *），供 DMA/devres 归属使用。",
            "mounts": [
              "vfs",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "heap_dev",
                    "heap_devt"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "device",
                  "highlightFields": [
                    "devt",
                    "class"
                  ],
                  "overrides": {}
                }
              ],
              "vfs": {
                "stage": "dev_ready",
                "focusRow": "carveout-heap"
              },
              "shell": {
                "badge": "heap_dev → /sys/class/dma_heap/*",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "/sys/class/dma_heap/carveout-heap"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              }
            }
          },
          {
            "label": "3/3 dma_heap_get_name",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "dma_heap_c:dma_heap_get_name",
            "hl": [
              377,
              379
            ],
            "note": "返回 heap->name（如 \"carveout-heap\"），供 export_info->exp_name 或调试打印复用。",
            "mounts": [
              "xarray",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "name"
                  ],
                  "overrides": {}
                }
              ],
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA"
              },
              "shell": {
                "badge": "name=\"carveout-heap\"",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "/sys/class/dma_heap/carveout-heap"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              }
            }
          }
        ],
        "isCallbackSet": true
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
        "beatIdx": 2,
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
                    "refcount",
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
                    "refcount",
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
            "label": "1/4 A:heapinfo_show(快照)",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "dma_buf_proc_c:dmabuf_proc_heapinfo_show",
            "hl": [
              670,
              676,
              731
            ],
            "note": "dmabuf_proc_heapinfo_show() L670 dma_buf_snapshot_alloc 遍历 db_list 统计每个堆名已用字节，随后放掉快照再去查总大小。",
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
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "~ /proc/dma_buf/heapinfo 采集 dmabuf used_bytes 快照"
                ]
              },
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "list_node",
                    "size",
                    "exp_name"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "list_head",
                  "highlightFields": [
                    "next",
                    "prev"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "list",
              "struct",
              "shell"
            ]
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
                "badge": "~ heapinfo → dma_heap_find",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "~ /proc/dma_buf/heapinfo (按名查 heap_list + kref_get)"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "name",
                    "list",
                    "refcount"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "list_head",
                  "highlightFields": [
                    "next",
                    "prev"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "list",
              "struct",
              "shell"
            ]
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
                "badge": "~ total_size()",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "~ /proc/dma_buf/heapinfo (total_size = 64MiB)"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "ops",
                    "priv"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_heap_ops",
                  "highlightFields": [
                    "total_size"
                  ],
                  "overrides": {}
                }
              ],
              "xarray": {
                "slots": 4,
                "litIdx": 0,
                "prefix": "XA"
              }
            },
            "mounts": [
              "xarray",
              "struct",
              "shell"
            ]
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
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "+ /proc/dma_buf/heapinfo: carveout 4096/64MiB (1 objs)"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "refcount",
                    "name"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "struct",
              "shell"
            ]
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
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "~ /proc/dma_buf/umap snapshot 采集中..."
                ]
              },
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "list_node",
                    "attachments",
                    "size",
                    "file"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf_attachment",
                  "highlightFields": [
                    "dev",
                    "node"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "list",
              "struct",
              "shell"
            ]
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
                "badge": "~ /proc/dma_buf/umap",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc",
                  "~ /proc/dma_buf/umap (扫描 fdtable holders)"
                ]
              },
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "list_node",
                    "attachments",
                    "size",
                    "file"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf_attachment",
                  "highlightFields": [
                    "dev",
                    "node"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "list",
              "struct",
              "shell"
            ]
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
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "+ /proc/dma_buf/umap:"
                ]
              },
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "list_node",
                    "attachments",
                    "size",
                    "file"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf_attachment",
                  "highlightFields": [
                    "dev",
                    "node"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "list",
              "struct",
              "shell"
            ]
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
                "badge": "~ /proc/dma_buf/umap",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc",
                  "~ /proc/dma_buf/umap (释放 snapshot)"
                ]
              },
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "list_node",
                    "attachments",
                    "size",
                    "file"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf_attachment",
                  "highlightFields": [
                    "dev",
                    "node"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "list",
              "struct",
              "shell"
            ]
          }
        ]
      },
      "ch_proc_init": {
        "id": "ch_proc_init",
        "title": "procfs 注册: dma_buf_init_procfs(L841) → umap_init + 2× umap_entry_register",
        "mounts": [
          "cdev_map",
          "shell"
        ],
        "mountNames": [
          "CdevMapProbesRack3D(M10:/dev/umap)",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "dma_buf_init_procfs",
            "funcKey": "dma_buf_proc_c:dma_buf_init_procfs",
            "line": "dma-buf-proc.c:841",
            "sub": "umap_init(\"dma_buf\")\n+ 注册 bufinfo / heapinfo",
            "params": [
              {
                "name": "(void)",
                "type": "void",
                "val": "由 dma_buf_init() 开机调用"
              }
            ]
          },
          {
            "fn": "umap_init / register",
            "funcKey": "dma_buf_proc_c:dma_buf_init_procfs",
            "line": "lib/umap/umap_core.c:1260/884",
            "sub": "建 /dev/umap + /proc/umap/dma_buf/*\nproc_create_data(0444)",
            "isExternal": true,
            "params": [
              {
                "name": "module",
                "type": "const char *",
                "val": "\"dma_buf\"",
                "members": [
                  [
                    "module_name",
                    "const char *",
                    "\"dma_buf\""
                  ],
                  [
                    "module_dir",
                    "proc_dir_entry *",
                    "/proc/umap/dma_buf/"
                  ]
                ]
              },
              {
                "name": "entries",
                "type": "umap_entry_desc[]",
                "val": "\"bufinfo\" / \"heapinfo\"",
                "members": [
                  [
                    "entry[0].path",
                    "const char *",
                    "\"bufinfo\" (0444)"
                  ],
                  [
                    "entry[0].show",
                    "seq_show_t",
                    "dmabuf_proc_umap_show"
                  ],
                  [
                    "entry[1].path",
                    "const char *",
                    "\"heapinfo\" (0444)"
                  ],
                  [
                    "entry[1].show",
                    "seq_show_t",
                    "dmabuf_proc_heapinfo_show"
                  ]
                ]
              }
            ]
          },
          {
            "fn": "dma_buf_uninit_procfs",
            "funcKey": "dma_buf_proc_c:dma_buf_uninit_procfs",
            "line": "dma-buf-proc.c:886",
            "sub": "注销 /proc/umap/dma_buf/*",
            "params": []
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "L845-872 umap框架建目录/文件/misc"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "模块卸载逆序注销"
          }
        ],
        "beats": [
          {
            "label": "1/2 L845 umap_init",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "focusBay": "shell",
            "funcKey": "dma_buf_proc_c:dma_buf_init_procfs",
            "hl": [
              845,
              846,
              847
            ],
            "note": "L845 umap_init(\"dma_buf\")：kzalloc(umap_ctx)、注册 miscdev /dev/umap [10:125]、入链 umap_ctx_list；注意 umap_core.c:1283 注释说明 /proc/umap/dma_buf/ 目录将在首条 entry 注册时懒创建。",
            "modelState": {
              "cdev": {
                "mode": "misc10",
                "lit": "misc",
                "miscLabel": "M10: &misc_fops\n[共享条 m125]",
                "miscTitle": "M10: /dev/umap [10:125] (umap_miscdev)",
                "miscDesc": "umap_core.c:1287 首次初始化模块时调用 misc_register(&umap_miscdev)，在 M10 共享条分配次号 m125。",
                "miscLoc": "lib/umap/umap_core.c:1287"
              },
              "shell": {
                "badge": "+ /dev/umap (ctx就绪)",
                "badgeCls": "diff-mod",
                "dev": [
                  "+ /dev/umap [10:125] (umap_miscdev)"
                ],
                "sys": [
                  "+ /sys/class/misc/umap -> devices/virtual/misc/umap"
                ],
                "proc": [
                  "/proc/umap/ (L1283 懒延迟到 entry_register 创建)"
                ]
              },
              "structs": [
                {
                  "structId": "miscdevice",
                  "highlightFields": [
                    "minor",
                    "name",
                    "fops"
                  ],
                  "overrides": {
                    "minor": "255 (动态分配→125)",
                    "name": "\"umap\""
                  }
                }
              ]
            },
            "mounts": [
              "cdev_map",
              "struct",
              "shell"
            ]
          },
          {
            "label": "2/2 L851+866 建/proc节点",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "focusBay": "shell",
            "funcKey": "dma_buf_proc_c:dma_buf_init_procfs",
            "hl": [
              851,
              853,
              856,
              866,
              868,
              871
            ],
            "note": "两次 umap_entry_register 调 _proc_mkdir(\"umap\") → _proc_mkdir(\"dma_buf\") → 2× kzalloc(umap_entry) → proc_create_data 创建 0444 只读文件 bufinfo 与 heapinfo，分别绑定 dmabuf_proc_umap_show 与 dmabuf_proc_heapinfo_show！(注：源码顶部注释旧写法为 /proc/dma_buf/*，实为 /proc/umap/dma_buf/*)",
            "modelState": {
              "cdev": {
                "mode": "misc10",
                "miscLabel": "M10: &misc_fops\n[共享条 m125]",
                "miscTitle": "M10: /dev/umap [10:125] (umap_miscdev)",
                "miscDesc": "lib/umap/umap_core.c:1287 注册 /dev/umap [10:125]",
                "miscLoc": "lib/umap/umap_core.c:1287"
              },
              "shell": {
                "badge": "+ /proc/umap/dma_buf/*",
                "badgeCls": "",
                "dev": [
                  "/dev/umap [10:125]"
                ],
                "sys": [
                  "/sys/class/misc/umap"
                ],
                "proc": [
                  "+ /proc/umap/ (目录)",
                  "+ │  ├─ bufinfo (0444)",
                  "+ │  └─ heapinfo (0444)"
                ]
              },
              "structs": [
                {
                  "structId": "miscdevice",
                  "highlightFields": [
                    "minor",
                    "name"
                  ],
                  "overrides": {
                    "minor": "125",
                    "name": "\"umap\""
                  }
                }
              ]
            },
            "mounts": [
              "cdev_map",
              "struct",
              "shell"
            ]
          },
          {
            "label": "3/3 L886 dma_buf_uninit_procfs",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "dma_buf_proc_c:dma_buf_uninit_procfs",
            "hl": [
              888,
              889,
              893,
              894,
              898,
              899
            ],
            "note": "模块退出时逆序调用 umap_entry_unregister() 摘掉 heapinfo/bufinfo，再 umap_exit() 注销 /dev/umap。",
            "mounts": [
              "cdev_map",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "miscdevice",
                  "highlightFields": [
                    "minor",
                    "name"
                  ],
                  "overrides": {
                    "minor": "125 (deregister)",
                    "name": "\"umap\""
                  }
                }
              ],
              "cdev": {
                "mode": "deleted"
              },
              "shell": {
                "badge": "- /proc/umap & /dev/umap",
                "badgeCls": "diff-del",
                "dev": [
                  "- /dev/umap [10:125] (umap_exit 销毁)"
                ],
                "sys": [
                  "- /sys/class/misc/umap (已销毁)"
                ],
                "proc": [
                  "- /proc/umap/dma_buf/bufinfo",
                  "- /proc/umap/dma_buf/heapinfo"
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
    "summary": "【公司完全新增 · 全 28 函数 · 逐函数分镜】init→setup→dma_heap_add/misc_register | allocate/cacheable_allocate→do_allocate→backing_alloc→phys_map_add→export_view→dma_buf_export | lookup_ioctl(cmd→copy_from_user→校验→xa_for_each→ALIGN→export_view→dma_buf_fd) | subfd→export_view | get_phys_addr→view_paddr | release→backing_put→backing_release(phys_map_del→pool_free→resv_fini→kfree)。28 个函数全部有独立运行拍。",
    "outline": [
      {
        "fn": "carveout_heap_setup",
        "line": 564,
        "chainId": "ch_co_init",
        "beatIdx": 1,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_setup",
        "line": 564,
        "chainId": "ch_co_init",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_setup",
        "line": 564,
        "chainId": "ch_co_init",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_setup",
        "line": 564,
        "chainId": "ch_co_init",
        "beatIdx": 4,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_setup",
        "line": 564,
        "chainId": "ch_co_init",
        "beatIdx": 5,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_init",
        "line": 755,
        "chainId": "ch_co_init",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_init",
        "line": 755,
        "chainId": "ch_co_init",
        "beatIdx": 6,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_init",
        "line": 755,
        "chainId": "ch_co_init",
        "beatIdx": 7,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_phys_map_add",
        "line": 80,
        "chainId": "ch_co_alloc",
        "beatIdx": 5,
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
        "fn": "carveout_heap_export_view",
        "line": 163,
        "chainId": "ch_co_alloc",
        "beatIdx": 4,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_do_allocate",
        "line": 506,
        "chainId": "ch_co_alloc",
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
        "fn": "carveout_lookup_ioctl",
        "line": 666,
        "chainId": "ch_co_lookup",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "carveout_lookup_ioctl",
        "line": 666,
        "chainId": "ch_co_lookup",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "carveout_lookup_ioctl",
        "line": 666,
        "chainId": "ch_co_lookup",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "carveout_lookup_ioctl",
        "line": 666,
        "chainId": "ch_co_lookup",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "carveout_lookup_ioctl",
        "line": 666,
        "chainId": "ch_co_lookup",
        "beatIdx": 4,
        "kind": "hop"
      },
      {
        "fn": "carveout_lookup_ioctl",
        "line": 666,
        "chainId": "ch_co_lookup",
        "beatIdx": 5,
        "kind": "hop"
      },
      {
        "fn": "carveout_lookup_ioctl",
        "line": 666,
        "chainId": "ch_co_lookup",
        "beatIdx": 7,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_create_subfds",
        "line": 451,
        "chainId": "ch_co_subfd",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_create_subfds",
        "line": 451,
        "chainId": "ch_co_subfd",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_create_subfds",
        "line": 451,
        "chainId": "ch_co_subfd",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_create_subfds",
        "line": 451,
        "chainId": "ch_co_subfd",
        "beatIdx": 4,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_view_paddr",
        "line": 98,
        "chainId": "ch_co_phys",
        "beatIdx": 1,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_get_phys_addr",
        "line": 419,
        "chainId": "ch_co_phys",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_phys_map_del",
        "line": 91,
        "chainId": "ch_co_release",
        "beatIdx": 4,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_backing_release",
        "line": 103,
        "chainId": "ch_co_release",
        "beatIdx": 5,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_backing_release",
        "line": 103,
        "chainId": "ch_co_release",
        "beatIdx": 6,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_backing_put",
        "line": 114,
        "chainId": "ch_co_release",
        "beatIdx": 3,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_dma_buf_release",
        "line": 438,
        "chainId": "ch_co_release",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_dma_buf_release",
        "line": 438,
        "chainId": "ch_co_release",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_dma_buf_release",
        "line": 438,
        "chainId": "ch_co_release",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_attach",
        "line": 210,
        "chainId": "ch_co_ops",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_attach",
        "line": 210,
        "chainId": "ch_co_ops",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_attach",
        "line": 210,
        "chainId": "ch_co_ops",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_attach",
        "line": 210,
        "chainId": "ch_co_ops",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_attach",
        "line": 210,
        "chainId": "ch_co_ops",
        "beatIdx": 4,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_detach",
        "line": 244,
        "chainId": "ch_co_ops",
        "beatIdx": 5,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_map_dma_buf",
        "line": 258,
        "chainId": "ch_co_ops",
        "beatIdx": 6,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_unmap_dma_buf",
        "line": 275,
        "chainId": "ch_co_ops",
        "beatIdx": 7,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_dma_buf_begin_cpu_access",
        "line": 285,
        "chainId": "ch_co_ops",
        "beatIdx": 8,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_dma_buf_end_cpu_access",
        "line": 302,
        "chainId": "ch_co_ops",
        "beatIdx": 9,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_vm_fault",
        "line": 319,
        "chainId": "ch_co_ops",
        "beatIdx": 10,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_mmap",
        "line": 338,
        "chainId": "ch_co_ops",
        "beatIdx": 11,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_vmap",
        "line": 355,
        "chainId": "ch_co_ops",
        "beatIdx": 12,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_vmap",
        "line": 355,
        "chainId": "ch_co_ops",
        "beatIdx": 13,
        "kind": "hop"
      },
      {
        "fn": "carveout_heap_vunmap",
        "line": 402,
        "chainId": "ch_co_ops",
        "beatIdx": 14,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_get_parent",
        "line": 431,
        "chainId": "ch_co_ops",
        "beatIdx": 15,
        "kind": "root"
      },
      {
        "fn": "carveout_heap_total_size",
        "line": 547,
        "chainId": "ch_co_ops",
        "beatIdx": 16,
        "kind": "root"
      }
    ],
    "chains": {
      "ch_co_init": {
        "id": "ch_co_init",
        "title": "carveout_heap_init(L755) → carveout_heap_setup(L564) [gen_pool + 双堆] + misc(10:126)",
        "mounts": [
          "struct",
          "genpool",
          "vfs",
          "cdev_map",
          "shell"
        ],
        "mountNames": [
          "StructTower3D (Tab5同款结构体)",
          "GenPoolBitmap3D (位图+扁长DDR)",
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D",
          "LiveKernelStateShell3D (Linux文件树)"
        ],
        "nodes": [
          {
            "fn": "A: carveout_heap_init",
            "funcKey": "carveout_heap_c:carveout_heap_init",
            "line": "carveout_heap.c:755",
            "sub": "of_find_node_by_path(\"/reserved-memory\")\n→ for_each_child → setup",
            "params": [
              {
                "name": "rmem_node",
                "type": "struct device_node *",
                "val": "/reserved-memory"
              },
              {
                "name": "node",
                "type": "struct device_node *",
                "val": "compatible=\"carved-out\""
              }
            ]
          },
          {
            "fn": "B: carveout_heap_setup",
            "funcKey": "carveout_heap_c:carveout_heap_setup",
            "line": "carveout_heap.c:564",
            "sub": "of_reserved_mem_lookup → kzalloc(priv)\n→ gen_pool_create → gen_pool_add → 建双堆",
            "params": [
              {
                "name": "node",
                "type": "struct device_node *",
                "val": "carved-out 子节点"
              },
              {
                "name": "rmem",
                "type": "const struct reserved_mem *",
                "val": "of_reserved_mem_lookup(node)"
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
                    "priv (pool)"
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
            "label": "1/8 L761 init扫描DTS",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "focusBay": "",
            "mounts": [
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_init",
            "hl": [
              761,
              765,
              766,
              769
            ],
            "note": "开机 module_init(carveout_heap_init) 扫描 DTS /reserved-memory 节点并进入 carveout_heap_setup(node)。此时尚未创建任何结构体、位图或 /dev 节点。",
            "modelState": {
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            }
          },
          {
            "label": "2/8 L577 of_reserved_mem_lookup",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "focusBay": "shell",
            "mounts": [
              "struct",
              "genpool",
              "vfs",
              "cdev_map",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_setup",
            "hl": [
              577,
              578,
              579
            ],
            "note": "L577 of_reserved_mem_lookup(node) 把 DTS carved-out 子节点映射到 reserved_mem 记录；失败返回 -EINVAL。",
            "modelState": {
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [
                  "/sys/firmware/devicetree/base/reserved-memory/<node>"
                ],
                "proc": []
              }
            }
          },
          {
            "label": "3/8 L581 kzalloc(priv)",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "genpool",
              "vfs",
              "cdev_map",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_setup",
            "hl": [
              581,
              582,
              583
            ],
            "note": "L581 kzalloc(struct carveout_heap_priv)：建出本堆私有载体，pool/heap 均为 NULL。",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_priv",
                  "highlightFields": [
                    "pool",
                    "heap"
                  ],
                  "overrides": {
                    "pool": "NULL (尚未 gen_pool_create)",
                    "heap": "NULL (尚未 dma_heap_add)"
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": []
              }
            }
          },
          {
            "label": "4/8 L585 gen_pool_create",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "genpool",
              "vfs",
              "cdev_map",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_setup",
            "hl": [
              585,
              586,
              587,
              588,
              589
            ],
            "note": "L585 gen_pool_create(PAGE_SHIFT, NUMA_NO_NODE) 建空 struct gen_pool（min_alloc_order=12，chunks 空链表）；L590 priv->pool = pool。",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_priv",
                  "highlightFields": [
                    "pool"
                  ],
                  "overrides": {
                    "pool": "★ L590 绑定新建空 struct gen_pool *",
                    "heap": "NULL (尚未执行 dma_heap_add)"
                  },
                  "runtimeDeps": {
                    "pool": {
                      "structId": "gen_pool",
                      "badge": "2/5→gen_pool",
                      "highlightFields": [
                        "min_alloc_order",
                        "algo",
                        "chunks"
                      ],
                      "overrides": {
                        "min_alloc_order": "12 (1位 = 2^12 = 4KB)",
                        "algo": "gen_pool_first_fit",
                        "chunks": "LIST_HEAD_INIT (★空链表 · avail=0)"
                      }
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            }
          },
          {
            "label": "5/8 L592 gen_pool_add",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "focusBay": "genpool",
            "mounts": [
              "struct",
              "genpool",
              "vfs",
              "cdev_map",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_setup",
            "hl": [
              592,
              593,
              594,
              595
            ],
            "note": "L592 gen_pool_add(pool, rmem->base, rmem->size, NUMA_NO_NODE) 把 DTS 保留区灌入位图，建立 chunk 链表。",
            "modelState": {
              "genpool": {
                "mode": "genpool",
                "hdrLabel": "GenPoolBitmap3D (L592 add 建唯一位图 + 扁长物理DDR)",
                "order": 12,
                "pageKB": 4,
                "algo": "first_fit",
                "baseAddr": "0x0000_0002_0000_1000",
                "sizeLabel": "4 GB - 4 KB",
                "totalCells": 32,
                "cols": 16,
                "chunkState": "ready",
                "usedRuns": [],
                "lit": "chunk",
                "endAddr": "0x0000_0002_ffff_ffff",
                "windowLabel": "前 32 页视窗 [128 KB / 总 4 GB - 4 KB]",
                "memStack": [
                  {
                    "range": "0x0000_0002_0000_1000 ~ 0x0000_0002_ffff_ffff",
                    "size": "4 GB - 4 KB",
                    "desc": "DTS carved-out 托管全段",
                    "pill": "🔵 FREE",
                    "edge": "top_bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gen_pool",
                  "highlightFields": [
                    "chunks",
                    "min_alloc_order",
                    "algo"
                  ],
                  "overrides": {
                    "chunks": "★ L592 gen_pool_add_virt 注册 4 GB-4 KB chunk",
                    "min_alloc_order": "12 (1 bit = 4 KB)",
                    "algo": "gen_pool_first_fit"
                  },
                  "runtimeDeps": {
                    "chunks": {
                      "structId": "gen_pool_chunk",
                      "badge": "3/5→物理Chunk",
                      "highlightFields": [
                        "avail",
                        "phys_addr",
                        "start_addr",
                        "end_addr",
                        "bits"
                      ],
                      "overrides": {
                        "avail": "★ 4 GB - 4 KB (4,194,300 KB 全0空闲)",
                        "phys_addr": "0x0000_0002_0000_1000",
                        "start_addr": "0x0000_0002_0000_1000",
                        "end_addr": "0x0000_0002_ffff_ffff",
                        "bits": "★ vzalloc 唯一位图数组 (全 0 空闲)"
                      },
                      "isListHead": true,
                      "headName": "pool->chunks",
                      "listNodes": [
                        {
                          "nodeName": "★Chunk#0",
                          "lit": true,
                          "badge": "3/5→Chunk#0 [唯一块]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "phys_addr",
                            "start_addr",
                            "end_addr",
                            "bits"
                          ],
                          "overrides": {
                            "next_chunk": "★ L592 list_add_rcu(&c0->next_chunk, &pool->chunks)",
                            "avail": "★ 4 GB - 4 KB (4,194,300 KB 全0空闲)",
                            "phys_addr": "0x0000_0002_0000_1000",
                            "start_addr": "0x0000_0002_0000_1000",
                            "end_addr": "0x0000_0002_ffff_ffff",
                            "bits": "★ vzalloc 唯一位图数组 (全 0 空闲)"
                          }
                        }
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            }
          },
          {
            "label": "6/8 L599-637 读属性+建堆",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "focusBay": "cdev_map",
            "mounts": [
              "vfs",
              "cdev_map",
              "struct",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_setup",
            "hl": [
              596,
              598,
              599,
              601,
              603,
              605,
              606,
              614,
              617,
              629,
              640
            ],
            "note": "L596 force-uncacheable；L598-601 heap-name/full_name；L603-606 cacheable 堆名；L614-617 首次 dma_heap_add；L624-629 二次 dma_heap_add（cacheable）；L640 return 0。",
            "modelState": {
              "cdev": {
                "mode": "dual",
                "pillarCount": 2,
                "lit": "pillar0",
                "mapHint": "向 cdev_map->probes[250] 插入 2 根 minor 柱 (carveout-heap + -cacheable)"
              },
              "vfs": {
                "stage": "dev_ready",
                "minor": "250:0",
                "priv": "未open"
              },
              "shell": {
                "badge": "+ 250:0 & 250:1",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "+ /dev/dma_heap/carveout-heap [250:0]",
                  "+ /dev/dma_heap/carveout-heap-cacheable [250:1]"
                ],
                "sys": [
                  "+ /sys/class/dma_heap/carveout-heap -> ../../devices/virtual/dma_heap/carveout-heap",
                  "+ /sys/class/dma_heap/carveout-heap-cacheable -> ../../devices/virtual/dma_heap/carveout-heap-cacheable"
                ],
                "proc": [
                  "+ /proc/devices: 250 dma_heap"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap_export_info",
                  "highlightFields": [
                    "name",
                    "ops",
                    "priv"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "heap_devt",
                    "name"
                  ],
                  "overrides": {}
                }
              ]
            }
          },
          {
            "label": "7/8 L771-774 for_each_child 循环",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "focusBay": "shell",
            "mounts": [
              "struct",
              "genpool",
              "vfs",
              "cdev_map",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_init",
            "hl": [
              761,
              762,
              763,
              765,
              766,
              767,
              769,
              770,
              771
            ],
            "note": "L761 of_find_node_by_path(\"/reserved-memory\") 得父节点；L765 for_each_child_of_node 遍历；L766 只处理 compatible=\"carved-out\" 的子节点，L769 逐个 setup。",
            "modelState": {
              "xarray": {
                "slots": 0,
                "litIdx": -1,
                "prefix": "PHYS_XA"
              },
              "shell": {
                "badge": "+ 250:0 & 250:1",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "+ /dev/dma_heap/carveout-heap [250:0]",
                  "+ /dev/dma_heap/carveout-heap-cacheable [250:1]"
                ],
                "sys": [
                  "+ /sys/class/dma_heap/carveout-heap",
                  "+ /sys/class/dma_heap/carveout-heap-cacheable"
                ],
                "proc": [
                  "+ /proc/devices: 250 dma_heap"
                ]
              }
            }
          },
          {
            "label": "8/8 L775 misc_register",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 2,
            "focusBay": "cdev_map",
            "mounts": [
              "vfs",
              "cdev_map",
              "struct",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_init",
            "hl": [
              775
            ],
            "note": "init 收尾调 misc_register(&carveout_lookup_dev) 挂入 M10，创建 /dev/carveout-lookup [10:126] 及 /sys/class/misc 链接。",
            "modelState": {
              "cdev": {
                "mode": "misc10",
                "lit": "misc"
              },
              "shell": {
                "badge": "+ 10:126 misc",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]",
                  "/dev/dma_heap/carveout-heap-cacheable [250:1]",
                  "+ /dev/carveout-lookup [10:126]"
                ],
                "sys": [
                  "/sys/class/dma_heap/carveout-heap -> ../../devices/virtual/dma_heap/carveout-heap",
                  "+ /sys/class/misc/carveout-lookup -> ../../devices/virtual/misc/carveout-lookup"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap",
                  "+ /proc/misc: 126 carveout-lookup"
                ]
              },
              "vfs": {
                "stage": "dev_ready",
                "showMiscRow": true,
                "focusRow": "carveout-lookup",
                "litMisc": true
              },
              "structs": [
                {
                  "structId": "miscdevice",
                  "highlightFields": [
                    "minor",
                    "name",
                    "fops"
                  ],
                  "overrides": {
                    "minor": "126 (dynamic)",
                    "name": "\"carveout-lookup\"",
                    "fops": "&carveout_lookup_fops"
                  }
                }
              ]
            }
          }
        ]
      },
      "ch_co_alloc": {
        "id": "ch_co_alloc",
        "title": "carveout_heap_allocate(L529) → do_allocate(L506) → backing_alloc(L119) → export_view(L163)",
        "mounts": [
          "struct",
          "genpool",
          "xarray",
          "anon",
          "shell"
        ],
        "mountNames": [
          "GenPoolBitmap3D",
          "StructTower3D",
          "XArrayDispatchRack3D",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A0: cacheable_allocate (L538)",
            "funcKey": "carveout_heap_c:carveout_heap_cacheable_allocate",
            "line": "carveout_heap.c:538",
            "sub": "仅转交 cacheable=true\n→ do_allocate",
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "carveout-heap-cacheable"
              },
              {
                "name": "len",
                "type": "unsigned long",
                "val": "24,576 B"
              },
              {
                "name": "cacheable",
                "type": "bool",
                "val": "true"
              }
            ]
          },
          {
            "fn": "A: allocate\n(/cacheable_allocate)",
            "funcKey": "carveout_heap_c:carveout_heap_allocate",
            "line": "carveout_heap.c:529,538",
            "sub": "仅转交 cacheable=false/true\n→ do_allocate",
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "carveout-heap"
              },
              {
                "name": "len",
                "type": "unsigned long",
                "val": "24,576 B"
              },
              {
                "name": "cacheable",
                "type": "bool",
                "val": "false / true (两个入口)"
              }
            ]
          },
          {
            "fn": "B: do_allocate",
            "funcKey": "carveout_heap_c:carveout_heap_do_allocate",
            "line": "carveout_heap.c:506",
            "sub": "dma_heap_get_drvdata\nbacking_alloc → export_view → put",
            "params": [
              {
                "name": "heap_priv",
                "type": "struct carveout_heap_priv *",
                "val": "dma_heap_get_drvdata(heap)",
                "structId": "carveout_heap_priv",
                "members": [
                  [
                    "pool",
                    "struct gen_pool *",
                    "DTS carveout 池"
                  ]
                ]
              },
              {
                "name": "cacheable",
                "type": "bool",
                "val": "透传"
              }
            ]
          },
          {
            "fn": "C: backing_alloc",
            "funcKey": "carveout_heap_c:carveout_heap_backing_alloc",
            "line": "carveout_heap.c:120",
            "sub": "kzalloc → gen_pool_alloc\nkref_init/dma_resv_init → phys_map_add",
            "params": [
              {
                "name": "heap_priv",
                "type": "struct carveout_heap_priv *",
                "val": "priv (pool)",
                "structId": "carveout_heap_priv"
              },
              {
                "name": "size",
                "type": "size_t",
                "val": "24 KB"
              },
              {
                "name": "cacheable",
                "type": "bool",
                "val": "false"
              }
            ]
          },
          {
            "fn": "C2: phys_map_add",
            "funcKey": "carveout_heap_c:carveout_heap_phys_map_add",
            "line": "carveout_heap.c:80",
            "sub": "xa_store(&carveout_phys_map,\npaddr>>PAGE_SHIFT, backing)",
            "params": [
              {
                "name": "backing",
                "type": "struct carveout_heap_backing *",
                "val": "&backing",
                "structId": "carveout_heap_backing",
                "members": [
                  [
                    "paddr",
                    "phys_addr_t",
                    "0x0000_0002_0000_1000"
                  ],
                  [
                    "refcount",
                    "struct kref",
                    "1"
                  ]
                ]
              }
            ]
          },
          {
            "fn": "D: export_view",
            "funcKey": "carveout_heap_c:carveout_heap_export_view",
            "line": "carveout_heap.c:164",
            "sub": "kzalloc view + kref_get(backing)\n→ dma_buf_export",
            "params": [
              {
                "name": "backing",
                "type": "struct carveout_heap_backing *",
                "val": "backing",
                "structId": "carveout_heap_backing"
              },
              {
                "name": "offset/size",
                "type": "size_t",
                "val": "0 / 24 KB"
              },
              {
                "name": "parent",
                "type": "struct dma_buf *",
                "val": "NULL"
              }
            ]
          },
          {
            "fn": "dma_buf_export\n(anon_inode)",
            "funcKey": "carveout_heap_c:carveout_heap_export_view",
            "line": "drivers/dma-buf/dma-buf.c",
            "sub": "建 anon_inode:dmabuf",
            "isExternal": true,
            "params": [
              {
                "name": "exp_info",
                "type": "struct dma_buf_export_info *",
                "val": "&exp_info",
                "structId": "dma_buf_export_info",
                "members": [
                  [
                    "ops",
                    "const struct dma_buf_ops *",
                    "&carveout_heap_buf_ops"
                  ],
                  [
                    "resv",
                    "struct dma_resv *",
                    "&backing->resv"
                  ],
                  [
                    "priv",
                    "void *",
                    "view"
                  ]
                ]
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 2,
            "kind": "direct",
            "label": "cacheable_allocate→do_allocate"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "allocate→do_allocate"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "direct"
          },
          {
            "from": 3,
            "to": 4,
            "kind": "direct",
            "label": "phys_map_add"
          },
          {
            "from": 4,
            "to": 5,
            "kind": "direct",
            "label": "export_view"
          }
        ],
        "beats": [
          {
            "label": "1/8 A0:cacheable_allocate / A:allocate 分流",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "carveout_heap_c:carveout_heap_allocate",
            "hl": [
              529,
              534,
              535
            ],
            "note": "carveout_heap_allocate(L529, cacheable=false) 与 carveout_heap_cacheable_allocate(L538, cacheable=true) 两个入口都只透传 bool，L518 汇入 do_allocate。",
            "modelState": {
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap_allocation_data",
                  "highlightFields": [
                    "len",
                    "fd_flags"
                  ]
                }
              ]
            },
            "focusBay": "struct",
            "mounts": [
              "struct",
              "shell"
            ]
          },
          {
            "label": "2/8 B:do_allocate",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "genpool",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_do_allocate",
            "hl": [
              510,
              515,
              518
            ],
            "note": "L511 dma_heap_get_drvdata(heap) 取 heap_priv；L518 调 backing_alloc(len, cacheable) —— 本拍只进入分配，尚未切物理段。",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_priv",
                  "highlightFields": [
                    "heap",
                    "pool"
                  ],
                  "overrides": {
                    "heap": "★ heap (来自 dma_heap_get_drvdata)",
                    "pool": "gen_pool * (DTS carveout 池)"
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              }
            }
          },
          {
            "label": "3/8 C:backing_alloc kzalloc",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "genpool",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_backing_alloc",
            "hl": [
              126,
              127,
              128
            ],
            "note": "L126 kzalloc(sizeof(struct carveout_heap_backing)) 先建出全 0 的 backing 载体（refcount=0, paddr=0），失败直接 ERR_PTR(-ENOMEM)。",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_backing",
                  "highlightFields": [
                    "refcount",
                    "paddr",
                    "size",
                    "heap"
                  ],
                  "overrides": {
                    "refcount": "0 (kzalloc 清零)",
                    "paddr": "0 (尚未切段)",
                    "size": "0",
                    "heap": "NULL"
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              }
            }
          },
          {
            "label": "4/8 C:gen_pool_alloc",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "focusBay": "genpool",
            "mounts": [
              "struct",
              "genpool",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_backing_alloc",
            "hl": [
              131,
              132,
              133,
              134
            ],
            "note": "L131 gen_pool_alloc(pool, size) 从 carveout 池切出 24KB 物理段；失败则 L133 kfree(backing) 回滚并返回 -ENOMEM。",
            "modelState": {
              "genpool": {
                "mode": "genpool",
                "hdrLabel": "GenPoolBitmap3D (gen_pool_alloc 位图置 1 → 切出DDR)",
                "order": 12,
                "pageKB": 4,
                "algo": "first_fit",
                "baseAddr": "0x0000_0002_0000_1000",
                "sizeLabel": "4 GB - 4 KB",
                "totalCells": 32,
                "cols": 16,
                "chunkState": "alloc",
                "usedRuns": [
                  {
                    "start": 0,
                    "len": 6,
                    "label": "backing #1 (24KB)"
                  }
                ],
                "lit": "chunk",
                "endAddr": "0x0000_0002_ffff_ffff",
                "windowLabel": "前 32 页视窗 [128 KB / 总 4 GB - 4 KB]",
                "memStack": [
                  {
                    "range": "0x0000_0002_0000_7000 ~ 0x0000_0002_ffff_ffff",
                    "size": "4 GB - 28 KB",
                    "desc": "carveout 剩余空闲区",
                    "pill": "🔵 FREE",
                    "edge": "top"
                  },
                  {
                    "range": "0x0000_0002_0000_1000 ~ 0x0000_0002_0000_6fff",
                    "size": "24 KB (6×4 KB)",
                    "desc": "backing #1 已分配",
                    "pill": "🟢 ALLOCATED",
                    "edge": "bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "carveout_heap_backing",
                  "highlightFields": [
                    "paddr",
                    "size"
                  ],
                  "overrides": {
                    "refcount": "0 (待 kref_init)",
                    "paddr": "★ 0x0000_0002_0000_1000 [carveout +0 B]",
                    "size": "24 KB (6×4 KB 页 / 0x6000)"
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              }
            }
          },
          {
            "label": "5/8 C:kref_init+dma_resv_init",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "genpool",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_backing_alloc",
            "hl": [
              136,
              137,
              138,
              139,
              140,
              141,
              145,
              146
            ],
            "note": "L136 kref_init(refcount=1)；L137-141 填 heap/paddr/size 并 dma_resv_init(&backing->resv)；L146 固化 cacheable 属性（所有视图必须一致）。",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_backing",
                  "highlightFields": [
                    "refcount",
                    "paddr",
                    "size",
                    "heap",
                    "cacheable"
                  ],
                  "overrides": {
                    "refcount": "★ kref_init(1)",
                    "paddr": "0x0000_0002_0000_1000 [carveout +0 B]",
                    "size": "24 KB (6×4 KB 页 / 0x6000)",
                    "heap": "heap_priv",
                    "cacheable": "false (allocate) / true (cacheable_allocate)"
                  }
                }
              ],
              "runtimeDeps": {
                "resv": {
                  "structId": "dma_resv",
                  "badge": "5/8→dma_resv",
                  "highlightFields": [],
                  "overrides": {}
                }
              },
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              }
            }
          },
          {
            "label": "6/8 C:phys_map_add(xa_store)",
            "activeNodeIdx": 3,
            "activeEdgeIdx": -1,
            "focusBay": "xarray",
            "mounts": [
              "struct",
              "genpool",
              "xarray",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_phys_map_add",
            "hl": [
              84,
              85,
              86,
              87,
              88
            ],
            "note": "L84-85 xa_store(&carveout_phys_map, paddr>>PAGE_SHIFT, backing)；L86 xa_is_err 则返回 xa_err —— 登记后 LOOKUP_BY_PHYS 才能反查。",
            "modelState": {
              "xarray": {
                "slots": 2,
                "litIdx": 0,
                "prefix": "PHYS_XA"
              },
              "structs": [
                {
                  "structId": "carveout_heap_backing",
                  "highlightFields": [
                    "refcount",
                    "paddr",
                    "size"
                  ],
                  "overrides": {
                    "refcount": "1 (kref_init)",
                    "paddr": "0x0000_0002_0000_1000",
                    "size": "24 KB"
                  }
                }
              ],
              "shell": {
                "badge": "+ phys_map 1 槽",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              }
            }
          },
          {
            "label": "7/8 D:export_view 建 view",
            "activeNodeIdx": 4,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "genpool",
              "xarray",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_export_view",
            "hl": [
              173,
              177,
              178,
              180,
              181,
              182,
              183,
              184,
              185,
              186,
              187,
              188,
              190
            ],
            "note": "L173 kzalloc(view)；L177 mutex_init；L178 INIT_LIST_HEAD(attachments)；L180-188 填 backing/heap/parent/offset/size/pagecount/cacheable；L190 kref_get(backing→2)。",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "backing",
                    "offset",
                    "size",
                    "pagecount",
                    "attachments",
                    "cacheable"
                  ],
                  "overrides": {
                    "backing": "★ backing [0x0000_0002_0000_1000]",
                    "offset": "0 (整块导出起点)",
                    "size": "24 KB (6 × 4 KB 页 / 0x6000)",
                    "pagecount": "6",
                    "attachments": "LIST_HEAD_INIT (空链表)",
                    "cacheable": "与 backing 相同"
                  },
                  "runtimeDeps": {
                    "backing": {
                      "structId": "carveout_heap_backing",
                      "badge": "7/8→backing",
                      "highlightFields": [
                        "refcount",
                        "paddr",
                        "size"
                      ],
                      "overrides": {
                        "refcount": "★ kref_get → 2",
                        "paddr": "0x0000_0002_0000_1000",
                        "size": "24 KB"
                      }
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              },
              "xarray": {
                "slots": 2,
                "litIdx": -1,
                "prefix": "PHYS_XA"
              }
            }
          },
          {
            "label": "8/8 D:dma_buf_export + put",
            "activeNodeIdx": 5,
            "activeEdgeIdx": -1,
            "focusBay": "anon",
            "mounts": [
              "struct",
              "genpool",
              "xarray",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_export_view",
            "hl": [
              192,
              193,
              194,
              195,
              196,
              197,
              198,
              199,
              200,
              201,
              202,
              203,
              204
            ],
            "note": "L192-198 填 exp_info（name/ops/size/flags/resv/priv）；L199 dma_buf_export 建 anon:dmabuf；返回 do_allocate 后 L523 carveout_heap_backing_put 把 refcount 2→1，只剩 view 持有。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready"
              },
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "backing",
                    "dmabuf",
                    "offset",
                    "size"
                  ],
                  "overrides": {
                    "backing": "backing",
                    "offset": "0",
                    "size": "24 KB"
                  },
                  "runtimeDeps": {
                    "backing": {
                      "structId": "carveout_heap_backing",
                      "badge": "8/8→backing",
                      "highlightFields": [
                        "refcount",
                        "paddr"
                      ],
                      "overrides": {
                        "refcount": "★ 2→1 (do_allocate backing_put)",
                        "paddr": "0x0000_0002_0000_1000"
                      }
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              },
              "xarray": {
                "slots": 2,
                "litIdx": -1,
                "prefix": "PHYS_XA"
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
            "sub": "cmd 校验 → copy_from_user\n→ 参数校验",
            "params": [
              {
                "name": "file",
                "type": "struct file *",
                "val": "/dev/carveout-lookup"
              },
              {
                "name": "cmd",
                "type": "unsigned int",
                "val": "LOOKUP_BY_PHYS"
              },
              {
                "name": "arg",
                "type": "unsigned long",
                "val": "user ptr {phys,len,flags,fd}"
              }
            ]
          },
          {
            "fn": "B: xa_for_each\n(xa_lock 内)",
            "funcKey": "carveout_heap_c:carveout_lookup_ioctl",
            "line": "carveout_heap.c:690-698",
            "sub": "全表扫描 + kref_get\n+ ALIGN/clamp",
            "params": [
              {
                "name": "candidate",
                "type": "struct carveout_heap_backing *",
                "val": "xa_for_each 遍历值",
                "structId": "carveout_heap_backing",
                "members": [
                  [
                    "paddr",
                    "phys_addr_t",
                    "candidate 段起点"
                  ],
                  [
                    "size",
                    "size_t",
                    "candidate 段长"
                  ]
                ]
              }
            ]
          },
          {
            "fn": "C: export_view\n(offset 视图)",
            "funcKey": "carveout_heap_c:carveout_heap_export_view",
            "line": "carveout_heap.c:721",
            "sub": "同 cacheable 属性\n→ dma_buf_fd",
            "params": [
              {
                "name": "backing",
                "type": "struct carveout_heap_backing *",
                "val": "临时 kref 持有",
                "structId": "carveout_heap_backing"
              },
              {
                "name": "offset",
                "type": "size_t",
                "val": "phys - backing->paddr"
              },
              {
                "name": "size",
                "type": "size_t",
                "val": "ALIGN(len) 后 clamp"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "xa_for_each"
          },
          {
            "from": 1,
            "to": 1,
            "kind": "direct",
            "label": "ALIGN/clamp"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "export_view→dma_buf_fd"
          }
        ],
        "beats": [
          {
            "label": "1/8 cmd 校验",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "focusBay": "shell",
            "mounts": [
              "cdev_map",
              "xarray",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_lookup_ioctl",
            "hl": [
              683,
              684
            ],
            "note": "L677 只认 CARVEOUT_HEAP_IOCTL_LOOKUP_BY_PHYS，其他 cmd 返回 -ENOTTY。",
            "modelState": {
              "cdev": {
                "mode": "misc10",
                "lit": "misc"
              },
              "shell": {
                "badge": "/dev/carveout-lookup [10:126]",
                "badgeCls": "",
                "dev": [
                  "/dev/carveout-lookup [10:126]"
                ],
                "sys": [],
                "proc": [
                  "/proc/misc: 126 carveout-lookup"
                ]
              },
              "structs": [
                {
                  "structId": "carveout_lookup_phys_data",
                  "highlightFields": [
                    "phys",
                    "len",
                    "flags",
                    "fd"
                  ],
                  "overrides": {}
                }
              ]
            }
          },
          {
            "label": "2/8 copy_from_user",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "focusBay": "shell",
            "mounts": [
              "cdev_map",
              "xarray",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_lookup_ioctl",
            "hl": [
              683,
              684
            ],
            "note": "L680 copy_from_user(&data, arg) 拷入 {phys, len, flags, fd}；失败返回 -EFAULT。",
            "modelState": {
              "cdev": {
                "mode": "misc10",
                "lit": "misc"
              },
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/carveout-lookup [10:126]"
                ],
                "sys": [],
                "proc": [
                  "/proc/misc: 126 carveout-lookup"
                ]
              },
              "structs": [
                {
                  "structId": "carveout_lookup_phys_data",
                  "highlightFields": [
                    "phys",
                    "len",
                    "flags",
                    "fd"
                  ],
                  "overrides": {}
                }
              ]
            }
          },
          {
            "label": "3/8 参数校验",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "focusBay": "shell",
            "mounts": [
              "cdev_map",
              "xarray",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_lookup_ioctl",
            "hl": [
              683,
              684
            ],
            "note": "L683 phys==0 / len==0 / flags!=0 一律 -EINVAL。",
            "modelState": {
              "cdev": {
                "mode": "misc10",
                "lit": "misc"
              },
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/carveout-lookup [10:126]"
                ],
                "sys": [],
                "proc": [
                  "/proc/misc: 126 carveout-lookup"
                ]
              },
              "structs": [
                {
                  "structId": "carveout_lookup_phys_data",
                  "highlightFields": [
                    "phys",
                    "len",
                    "flags",
                    "fd"
                  ],
                  "overrides": {}
                }
              ]
            }
          },
          {
            "label": "4/8 xa_for_each 扫表",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "focusBay": "xarray",
            "mounts": [
              "cdev_map",
              "xarray",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_lookup_ioctl",
            "hl": [
              690,
              691,
              692,
              693,
              694,
              695,
              696,
              697,
              700
            ],
            "note": "L691 xa_lock；L692 xa_for_each 全表扫描，L693-694 判断 [phys, phys+len] 被 candidate 覆盖，L695-696 kref_get 临时持引用后 break；L700 xa_unlock。",
            "modelState": {
              "xarray": {
                "slots": 2,
                "litIdx": 0,
                "prefix": "PHYS_XA"
              },
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/carveout-lookup [10:126]"
                ],
                "sys": [],
                "proc": [
                  "/proc/misc: 126 carveout-lookup"
                ]
              },
              "structs": [
                {
                  "structId": "carveout_heap_backing",
                  "highlightFields": [
                    "paddr",
                    "size",
                    "refcount"
                  ],
                  "overrides": {}
                }
              ]
            }
          },
          {
            "label": "5/8 未命中→ENOENT",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "focusBay": "xarray",
            "mounts": [
              "cdev_map",
              "xarray",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_lookup_ioctl",
            "hl": [
              702,
              703
            ],
            "note": "L702-703 没找到 backing 直接 -ENOENT（未导出任何 fd）。",
            "modelState": {
              "xarray": {
                "slots": 2,
                "litIdx": -1,
                "prefix": "PHYS_XA"
              },
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/carveout-lookup [10:126]"
                ],
                "sys": [],
                "proc": [
                  "/proc/misc: 126 carveout-lookup"
                ]
              },
              "structs": [
                {
                  "structId": "carveout_heap_backing",
                  "highlightFields": [
                    "paddr",
                    "size",
                    "refcount"
                  ],
                  "overrides": {}
                }
              ]
            }
          },
          {
            "label": "6/8 ALIGN+clamp",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "focusBay": "xarray",
            "mounts": [
              "cdev_map",
              "xarray",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_lookup_ioctl",
            "hl": [
              708,
              709,
              710,
              712
            ],
            "note": "L708 data.len = ALIGN(len, PAGE_SIZE) 保证 mmap 页对齐；L709-710 越界则 clamp 到 backing 末尾；L712 offset = phys - backing->paddr。",
            "modelState": {
              "xarray": {
                "slots": 2,
                "litIdx": 0,
                "prefix": "PHYS_XA"
              },
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/carveout-lookup [10:126]"
                ],
                "sys": [],
                "proc": [
                  "/proc/misc: 126 carveout-lookup"
                ]
              },
              "structs": [
                {
                  "structId": "carveout_heap_backing",
                  "highlightFields": [
                    "paddr",
                    "size",
                    "refcount"
                  ],
                  "overrides": {}
                }
              ]
            }
          },
          {
            "label": "7/8 export_view(offset)",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "focusBay": "anon",
            "mounts": [
              "cdev_map",
              "xarray",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_export_view",
            "hl": [
              721,
              722,
              723,
              724,
              725,
              726,
              727
            ],
            "note": "L721-724 export_view(backing, heap, backing->cacheable, offset, len, O_RDWR|O_CLOEXEC, NULL) —— cache 属性必须与原始分配一致；L725 backing_put 放掉临时引用。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready"
              },
              "xarray": {
                "slots": 2,
                "litIdx": 0,
                "prefix": "PHYS_XA"
              },
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/carveout-lookup [10:126]"
                ],
                "sys": [],
                "proc": [
                  "/proc/misc: 126 carveout-lookup"
                ]
              },
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "backing",
                    "offset",
                    "size"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "ops",
                    "size",
                    "priv"
                  ],
                  "overrides": {}
                }
              ]
            }
          },
          {
            "label": "8/8 dma_buf_fd+copy_to_user",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "focusBay": "anon",
            "mounts": [
              "anon",
              "array_table",
              "struct",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_lookup_ioctl",
            "hl": [
              729,
              730,
              731,
              733,
              734,
              735,
              736,
              739
            ],
            "note": "L729 dma_buf_fd 生成 fd；L733 data.fd = fd；L734 copy_to_user 回写；失败则 L735 close_fd(fd) 返回 -EFAULT。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready"
              },
              "xarray": {
                "slots": 2,
                "litIdx": 0,
                "prefix": "PHYS_XA"
              },
              "shell": {
                "badge": "+ /proc/self/fd/5 → 用户态",
                "badgeCls": "diff-add",
                "dev": [
                  "/dev/carveout-lookup [10:126]"
                ],
                "sys": [],
                "proc": [
                  "/proc/misc: 126 carveout-lookup",
                  "+ /proc/self/fd/5 → anon_inode:dmabuf [carveout_lookup]"
                ]
              },
              "arrayTable": {
                "id": "fdtable",
                "accent": "violet",
                "hdrLabel": "struct fdtable *fdt\nstruct file __rcu **fd[]",
                "metaTitle": "struct fdtable->fd[] —— 进程打开文件指针数组 (fdtable.h:27)",
                "colHeader": "下标 [fd] → struct file *",
                "structId": "fdtable",
                "desc": "进程 files_struct->fdt->fd[] 是标准的1列多行指针数组：get_unused_fd_flags() 占空闲位，fd_install(fd, file) 将新 struct file* 写入 fd[fd]。",
                "loc": "include/linux/fdtable.h:27-34 · drivers/dma-buf/dma-buf.c:860-874",
                "rows": [
                  {
                    "key": "fd0",
                    "idxLbl": "[0]",
                    "label": "fd[0] → stdin\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd1",
                    "idxLbl": "[1]",
                    "label": "fd[1] → stdout\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd2",
                    "idxLbl": "[2]",
                    "label": "fd[2] → stderr\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd3",
                    "idxLbl": "[3]",
                    "label": "fd[3] → /dev/dma_heap\n&dma_heap_fops",
                    "state": "used",
                    "structId": "file"
                  },
                  {
                    "key": "fd5",
                    "idxLbl": "[5]",
                    "label": "+ fd[5] → anon_inode:dmabuf\n[carveout_lookup]",
                    "state": "add",
                    "structId": "file"
                  },
                  {
                    "key": "fd_next",
                    "idxLbl": "[5]",
                    "label": "fd[5] → NULL\n(open_fds bit=0)",
                    "state": "empty",
                    "structId": "fdtable"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "fdtable",
                  "highlightFields": [
                    "fd",
                    "open_fds"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "carveout_lookup_phys_data",
                  "highlightFields": [
                    "fd",
                    "phys",
                    "len"
                  ],
                  "overrides": {
                    "fd": "5 (copy_to_user)"
                  }
                }
              ]
            }
          }
        ]
      },
      "ch_co_subfd": {
        "id": "ch_co_subfd",
        "title": "carveout_heap_create_subfds(L451) → export_view(L163) [由 dma_buf_create_subfds 调用]",
        "mounts": [
          "struct",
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
            "sub": "校验 descs → export_view\n(父偏移叠加) → children[]",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "父视图 dmabuf",
                "structId": "dma_buf"
              },
              {
                "name": "descs",
                "type": "const struct dma_buf_subfd_desc *",
                "val": "切片描述数组"
              },
              {
                "name": "count",
                "type": "u32",
                "val": "切片数"
              },
              {
                "name": "children",
                "type": "struct dma_buf **",
                "val": "out"
              }
            ]
          },
          {
            "fn": "carveout_heap_export_view",
            "funcKey": "carveout_heap_c:carveout_heap_export_view",
            "line": "carveout_heap.c:473",
            "sub": "parent->offset + desc.offset\nparent=dmabuf",
            "params": [
              {
                "name": "backing",
                "type": "struct carveout_heap_backing *",
                "val": "parent_view->backing",
                "structId": "carveout_heap_backing"
              },
              {
                "name": "offset",
                "type": "size_t",
                "val": "parent->offset + desc.offset"
              },
              {
                "name": "size",
                "type": "size_t",
                "val": "desc.len"
              },
              {
                "name": "parent",
                "type": "struct dma_buf *",
                "val": "dmabuf"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L473"
          }
        ],
        "beats": [
          {
            "label": "1/5 入参校验",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_create_subfds",
            "hl": [
              458,
              459,
              460,
              461,
              462,
              463,
              464,
              465,
              466
            ],
            "note": "L458 total_size = parent_view->size；L459 for 循环；L460-466 逐个 desc 校验：len!=0、offset/len 4KB 对齐、offset<total、len 不越界。",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "size",
                    "offset",
                    "backing"
                  ],
                  "overrides": {
                    "size": "parent_view->size",
                    "backing": "parent_view->backing"
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": []
              }
            }
          },
          {
            "label": "2/5 export_view 子视图",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "anon",
              "array_table",
              "struct",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_export_view",
            "hl": [
              468,
              469,
              470,
              471,
              472,
              473,
              474
            ],
            "note": "L468-474 children[i] = export_view(backing, heap, cacheable, parent->offset + descs[i].offset, descs[i].len, O_RDWR|O_CLOEXEC, dmabuf)：偏移叠加父视图。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready"
              },
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "offset",
                    "size",
                    "parent"
                  ],
                  "overrides": {
                    "offset": "parent->offset + desc.offset",
                    "size": "descs[i].len",
                    "parent": "★ dmabuf (父视图)"
                  }
                }
              ],
              "shell": {
                "badge": "+ 子 fd[5,6]",
                "badgeCls": "diff-add",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ /proc/self/fd/5 → anon_inode:dmabuf (subfd 0)",
                  "+ /proc/self/fd/6 → anon_inode:dmabuf (subfd 1)"
                ]
              },
              "arrayTable": {
                "id": "fdtable",
                "accent": "violet",
                "hdrLabel": "struct fdtable *fdt\nstruct file __rcu **fd[]",
                "metaTitle": "struct fdtable->fd[] —— 进程打开文件指针数组 (fdtable.h:27)",
                "colHeader": "下标 [fd] → struct file *",
                "structId": "fdtable",
                "desc": "进程 files_struct->fdt->fd[] 是标准的1列多行指针数组：get_unused_fd_flags() 占空闲位，fd_install(fd, file) 将新 struct file* 写入 fd[fd]。",
                "loc": "include/linux/fdtable.h:27-34 · drivers/dma-buf/dma-buf.c:860-874",
                "rows": [
                  {
                    "key": "fd0",
                    "idxLbl": "[0]",
                    "label": "fd[0] → stdin\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd1",
                    "idxLbl": "[1]",
                    "label": "fd[1] → stdout\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd2",
                    "idxLbl": "[2]",
                    "label": "fd[2] → stderr\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd3",
                    "idxLbl": "[3]",
                    "label": "fd[3] → /dev/dma_heap\n&dma_heap_fops",
                    "state": "used",
                    "structId": "file"
                  },
                  {
                    "key": "fd5",
                    "idxLbl": "[5]",
                    "label": "+ fd[5] → anon:dmabuf child[0]",
                    "state": "add",
                    "structId": "file"
                  },
                  {
                    "key": "fd6",
                    "idxLbl": "[6]",
                    "label": "+ fd[6] → anon:dmabuf child[1]",
                    "state": "add",
                    "structId": "file"
                  }
                ]
              }
            }
          },
          {
            "label": "3/5 失败回滚",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_create_subfds",
            "hl": [
              475,
              476,
              477,
              478
            ],
            "note": "L475-478 export_view 失败：ret = PTR_ERR(children[i])，children[i] = NULL，返回 ret（已导出的子视图由调用方释放）。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready"
              },
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "parent"
                  ],
                  "overrides": {
                    "parent": "dmabuf"
                  }
                }
              ],
              "shell": {
                "badge": "~ subfd 偏移绑定",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "/proc/self/fd/5 → parent_view->offset + descs[0].offset"
                ]
              }
            }
          },
          {
            "label": "4/5 循环下一个",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_create_subfds",
            "hl": [
              459,
              479,
              482
            ],
            "note": "L459 for (i=0;i<count;i++) 对每个 desc 重复；L482 循环结束全部成功 return 0，children[] 返回给 dma-buf 核心。",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "offset",
                    "size"
                  ],
                  "overrides": {
                    "offset": "parent->offset + Σ desc.offset",
                    "size": "逐段 len"
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": []
              }
            }
          },
          {
            "label": "5/5 返回 children[]",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "focusBay": "shell",
            "mounts": [
              "struct",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_create_subfds",
            "hl": [
              483,
              485
            ],
            "note": "L483 return 0：count 个子视图 dma_buf 全部建立，父 buf 被 get_dma_buf(parent) 保活。",
            "modelState": {
              "shell": {
                "badge": "+ count 个子视图",
                "badgeCls": "diff-add",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ /proc/self/fd/5 (子视图0)",
                  "+ /proc/self/fd/6 (子视图1)"
                ]
              },
              "structs": [
                {
                  "structId": "carveout_heap_range_data",
                  "highlightFields": [
                    "offset",
                    "len",
                    "fd"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "parent",
                    "offset",
                    "size"
                  ],
                  "overrides": {}
                }
              ]
            }
          }
        ]
      },
      "ch_co_phys": {
        "id": "ch_co_phys",
        "title": "carveout_heap_get_phys_addr(L419) → carveout_heap_view_paddr(L98) [由 dma_buf_get_phys_addr 调用]",
        "mounts": [
          "struct",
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
            "sub": "*addr/*len 写回\n→ view_paddr",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "anon:dmabuf",
                "structId": "dma_buf"
              },
              {
                "name": "addr",
                "type": "dma_addr_t *",
                "val": "out"
              },
              {
                "name": "len",
                "type": "size_t *",
                "val": "out"
              }
            ]
          },
          {
            "fn": "B: view_paddr",
            "funcKey": "carveout_heap_c:carveout_heap_view_paddr",
            "line": "carveout_heap.c:98",
            "sub": "backing->paddr + offset",
            "params": [
              {
                "name": "view",
                "type": "struct carveout_heap_view *",
                "val": "dmabuf->priv",
                "structId": "carveout_heap_view",
                "members": [
                  [
                    "offset",
                    "size_t",
                    "视图偏移"
                  ],
                  [
                    "backing",
                    "struct carveout_heap_backing *",
                    "→ paddr"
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
            "label": "L424"
          }
        ],
        "beats": [
          {
            "label": "1/4 A:get_phys_addr",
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "backing",
                    "offset",
                    "size"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "priv",
                    "ops"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "struct",
              "shell"
            ]
          },
          {
            "label": "2/4 A:view_paddr 解析",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_view_paddr",
            "hl": [
              100
            ],
            "note": "L100 view_paddr = view->backing->paddr + view->offset：两层跳转（view→backing→paddr）后加上偏移。",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "backing",
                    "offset"
                  ],
                  "overrides": {
                    "offset": "子视图偏移（LOOKUP 时 = phys - backing->paddr）"
                  },
                  "runtimeDeps": {
                    "backing": {
                      "structId": "carveout_heap_backing",
                      "badge": "2/4→backing",
                      "highlightFields": [
                        "paddr"
                      ],
                      "overrides": {
                        "paddr": "0x0000_0002_0000_1000"
                      }
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": []
              }
            }
          },
          {
            "label": "3/4 A:写回 addr/len",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_get_phys_addr",
            "hl": [
              424,
              425,
              427
            ],
            "note": "L424 *addr = view_paddr(view)；L425 *len = view->size；L427 return 0 —— 供 CONFIG_DMABUF_PHYS_ADDR 的 dma_buf_get_phys_addr() 使用。",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "backing",
                    "offset",
                    "size"
                  ],
                  "overrides": {
                    "backing": "backing",
                    "offset": "offset",
                    "size": "view->size"
                  },
                  "runtimeDeps": {
                    "backing": {
                      "structId": "carveout_heap_backing",
                      "badge": "3/4→backing",
                      "highlightFields": [
                        "paddr"
                      ],
                      "overrides": {
                        "paddr": "0x0000_0002_0000_1000"
                      }
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": []
              }
            }
          },
          {
            "label": "4/4 返回调用者",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "focusBay": "shell",
            "mounts": [
              "struct",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_view_paddr",
            "hl": [
              100,
              101
            ],
            "note": "返回 phys_addr_t：addr = backing->paddr + offset，len = view->size，调用者（用户态 GetPhysAddr）拿到物理地址。",
            "modelState": {
              "shell": {
                "badge": "addr/len → 调用者",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": []
              },
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "backing",
                    "offset"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "carveout_heap_backing",
                  "highlightFields": [
                    "paddr",
                    "size"
                  ],
                  "overrides": {}
                }
              ]
            }
          }
        ]
      },
      "ch_co_release": {
        "id": "ch_co_release",
        "title": "carveout_heap_dma_buf_release(L438) → backing_put(L114) → backing_release(L103) → phys_map_del(L91)",
        "mounts": [
          "struct",
          "xarray",
          "genpool",
          "anon",
          "shell"
        ],
        "mountNames": [
          "GenPoolBitmap3D",
          "StructTower3D",
          "XArrayDispatchRack3D",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: dma_buf_release",
            "funcKey": "carveout_heap_c:carveout_heap_dma_buf_release",
            "line": "carveout_heap.c:438",
            "sub": "kfree(pages) → 放 parent\n→ backing_put → kfree(view)",
            "params": [
              {
                "name": "buf",
                "type": "struct dma_buf *",
                "val": "anon:dmabuf",
                "structId": "dma_buf"
              }
            ]
          },
          {
            "fn": "B: backing_put",
            "funcKey": "carveout_heap_c:carveout_heap_backing_put",
            "line": "carveout_heap.c:114",
            "sub": "kref_put(&refcount,\ncarveout_heap_backing_release)",
            "params": [
              {
                "name": "backing",
                "type": "struct carveout_heap_backing *",
                "val": "view->backing",
                "structId": "carveout_heap_backing",
                "members": [
                  [
                    "refcount",
                    "struct kref",
                    "最后一个 view 时 1"
                  ]
                ]
              }
            ]
          },
          {
            "fn": "C: backing_release",
            "funcKey": "carveout_heap_c:carveout_heap_backing_release",
            "line": "carveout_heap.c:103",
            "sub": "container_of → phys_map_del\n→ pool_free → resv_fini → kfree",
            "params": [
              {
                "name": "ref",
                "type": "struct kref *",
                "val": "&backing->refcount"
              }
            ]
          },
          {
            "fn": "C2: phys_map_del",
            "funcKey": "carveout_heap_c:carveout_heap_phys_map_del",
            "line": "carveout_heap.c:91",
            "sub": "xa_erase(&carveout_phys_map,\npaddr>>PAGE_SHIFT)",
            "params": [
              {
                "name": "backing",
                "type": "struct carveout_heap_backing *",
                "val": "backing",
                "structId": "carveout_heap_backing"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L446"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "kref_put→0"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "direct",
            "label": "xa_erase"
          }
        ],
        "beats": [
          {
            "label": "1/7 A:kfree(pages)",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_dma_buf_release",
            "hl": [
              442
            ],
            "note": "L442 kfree(view->pages)（NULL-safe）：只释放 vmap 缓存的 page 指针数组，不碰物理内存。",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "pages"
                  ],
                  "overrides": {
                    "pages": "★ kfree(pages) → NULL",
                    "backing": "仍指向 backing"
                  }
                }
              ],
              "shell": {
                "badge": "- release 释放 view",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "- /proc/self/fd/4 → anon:dmabuf (release 执行)"
                ]
              }
            }
          },
          {
            "label": "2/7 A:放 parent",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "focusBay": "anon",
            "mounts": [
              "struct",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_dma_buf_release",
            "hl": [
              443,
              444,
              445,
              446
            ],
            "note": "L443-446 若 view->parent（子视图）先 dma_buf_put(parent) 并置 NULL，避免父 buf 引用泄漏。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready"
              },
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "parent",
                    "backing"
                  ],
                  "overrides": {
                    "parent": "★ dma_buf_put → NULL",
                    "backing": "仍指向 backing"
                  }
                }
              ],
              "shell": {
                "badge": "- release 释放 view",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "- /proc/self/fd/4 → anon:dmabuf (release 执行)"
                ]
              }
            }
          },
          {
            "label": "3/7 A:backing_put",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_dma_buf_release",
            "hl": [
              447,
              448
            ],
            "note": "L447 carveout_heap_backing_put(view->backing) 放掉本视图对 backing 的引用；L448 kfree(view) 视图对象本身销毁。",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "backing"
                  ],
                  "overrides": {
                    "backing": "★ backing_put → 之后 kfree(view)",
                    "pages": "NULL",
                    "parent": "NULL"
                  }
                }
              ],
              "shell": {
                "badge": "- release 释放 view",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "- /proc/self/fd/4 → anon:dmabuf (release 执行)"
                ]
              }
            }
          },
          {
            "label": "4/7 B:kref_put",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_backing_put",
            "hl": [
              116
            ],
            "note": "L116 kref_put(&backing->refcount, carveout_heap_backing_release)：多视图共享时只减引用，最后一人才回调 release。",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_backing",
                  "highlightFields": [
                    "refcount"
                  ],
                  "overrides": {
                    "refcount": "★ kref_put 递减（2→1 或 1→0 触发 release）"
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": []
              }
            }
          },
          {
            "label": "5/7 C:phys_map_del",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "focusBay": "xarray",
            "mounts": [
              "struct",
              "xarray",
              "genpool",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_phys_map_del",
            "hl": [
              93
            ],
            "note": "L93 xa_erase(&carveout_phys_map, paddr>>PAGE_SHIFT) —— 必须先摘反查表，防止 LOOKUP_BY_PHYS 拿到将释放的 backing。",
            "modelState": {
              "xarray": {
                "slots": 2,
                "litIdx": -1,
                "prefix": "PHYS_XA"
              },
              "structs": [
                {
                  "structId": "carveout_heap_backing",
                  "highlightFields": [
                    "refcount",
                    "paddr"
                  ],
                  "overrides": {
                    "refcount": "0 (已触发 release)",
                    "paddr": "0x0000_0002_0000_1000"
                  }
                }
              ],
              "shell": {
                "badge": "- phys_map 1 槽",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": []
              }
            }
          },
          {
            "label": "6/7 C:gen_pool_free",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "focusBay": "genpool",
            "mounts": [
              "struct",
              "xarray",
              "genpool",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_backing_release",
            "hl": [
              108
            ],
            "note": "L109 gen_pool_free(pool, paddr, size) 把 24KB 位图归零、归还 carveout 池。",
            "modelState": {
              "genpool": {
                "mode": "genpool",
                "hdrLabel": "GenPoolBitmap3D (- gen_pool_free 像素归零归还DDR)",
                "order": 12,
                "pageKB": 4,
                "algo": "first_fit",
                "baseAddr": "0x0000_0002_0000_1000",
                "sizeLabel": "4 GB - 4 KB",
                "totalCells": 32,
                "cols": 16,
                "chunkState": "free",
                "usedRuns": [
                  {
                    "start": 0,
                    "len": 6,
                    "label": "归还 24KB → 0"
                  }
                ],
                "lit": "free",
                "endAddr": "0x0000_0002_ffff_ffff",
                "windowLabel": "前 32 页视窗 [128 KB / 总 4 GB - 4 KB]",
                "memStack": [
                  {
                    "range": "0x0000_0002_0000_7000 ~ 0x0000_0002_ffff_ffff",
                    "size": "4 GB - 28 KB",
                    "desc": "carveout 剩余空闲区",
                    "pill": "🔵 FREE",
                    "edge": "top"
                  },
                  {
                    "range": "0x0000_0002_0000_1000 ~ 0x0000_0002_0000_6fff",
                    "size": "24 KB (6×4 KB)",
                    "desc": "★ gen_pool_free 归还→全0",
                    "pill": "🔵 FREE",
                    "edge": "bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "carveout_heap_backing",
                  "highlightFields": [
                    "paddr",
                    "size"
                  ],
                  "overrides": {
                    "paddr": "0x0000_0002_0000_1000",
                    "size": "24 KB (已归还)"
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": []
              }
            }
          },
          {
            "label": "7/7 C:dma_resv_fini+kfree",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "xarray",
              "genpool",
              "anon",
              "shell"
            ],
            "funcKey": "carveout_heap_c:carveout_heap_backing_release",
            "hl": [
              109,
              110,
              111
            ],
            "note": "L110 dma_resv_fini(&backing->resv) 释放围栏对象；L111 kfree(backing) 释放载体 —— backing 生命周期彻底结束。",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_backing",
                  "highlightFields": [
                    "refcount",
                    "paddr",
                    "size"
                  ],
                  "overrides": {
                    "refcount": "★ 已析构 kfree(backing)",
                    "paddr": "-",
                    "size": "-"
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [],
                "sys": [],
                "proc": []
              }
            }
          }
        ]
      },
      "ch_co_ops": {
        "id": "ch_co_ops",
        "title": "carveout_heap dma_buf_ops 12 回调：每回调在自己的调用链里逐拍生成真实结构体（attach 建 a/sg_table → list_add → detach 释放）",
        "isCallbackSet": true,
        "mounts": [
          "struct",
          "anon",
          "shell"
        ],
        "mountNames": [
          "StructTower3D",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "carveout_heap_attach",
            "treeLbl": "① carveout_heap_attach",
            "funcKey": "carveout_heap_c:carveout_heap_attach",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:210-214",
            "sub": "入口：view = buf->priv 取回导出方结构体，声明 a",
            "depth": 0,
            "isExternal": false,
            "sig": "static int carveout_heap_attach(struct dma_buf *buf, struct dma_buf_attachment *attachment)",
            "params": [
              {
                "name": "buf",
                "type": "struct dma_buf *",
                "val": "dmabuf(#1001)",
                "note": "目标 struct dma_buf *",
                "structId": "dma_buf"
              },
              {
                "name": "attachment",
                "type": "struct dma_buf_attachment *",
                "val": "attach(dev=npu)",
                "note": "导入设备 attachment (sg_table + dev)",
                "structId": "dma_buf_attachment"
              }
            ],
            "code": [
              [
                210,
                "static int carveout_heap_attach(struct dma_buf *buf,"
              ],
              [
                213,
                "\tstruct carveout_heap_view *view = buf->priv;"
              ],
              [
                214,
                "\tstruct carveout_heap_attachment *a;"
              ]
            ]
          },
          {
            "fn": "kzalloc",
            "treeLbl": "② kzalloc",
            "funcKey": "carveout_heap_c:carveout_heap_attach",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:218-220",
            "sub": "kzalloc(sizeof(*a)) 新建 struct carveout_heap_attachment",
            "depth": 1,
            "isExternal": true,
            "sig": "void *kzalloc(size_t size, gfp_t flags)",
            "params": [
              {
                "name": "size",
                "type": "size_t",
                "val": "sizeof(*a) = sizeof(struct carveout_heap_attachment)"
              },
              {
                "name": "flags",
                "type": "gfp_t",
                "val": "GFP_KERNEL"
              }
            ],
            "code": [
              [
                218,
                "\ta = kzalloc(sizeof(*a), GFP_KERNEL);"
              ],
              [
                219,
                "\tif (!a)"
              ],
              [
                220,
                "\t\treturn -ENOMEM;"
              ]
            ]
          },
          {
            "fn": "sg_alloc_table",
            "treeLbl": "③ sg_alloc_table",
            "funcKey": "carveout_heap_c:carveout_heap_attach",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:222-229",
            "sub": "sg_alloc_table(&a->table,1) + pfn_to_page + sg_set_page",
            "depth": 1,
            "isExternal": true,
            "sig": "int sg_alloc_table(struct sg_table *sgt, unsigned int nents, gfp_t gfp_mask)",
            "params": [
              {
                "name": "sgt",
                "type": "struct sg_table *",
                "val": "&a->table",
                "structId": "sg_table"
              },
              {
                "name": "nents",
                "type": "unsigned int",
                "val": "1"
              },
              {
                "name": "gfp",
                "type": "gfp_t",
                "val": "GFP_KERNEL"
              }
            ],
            "code": [
              [
                222,
                "\tret = sg_alloc_table(&a->table, 1, GFP_KERNEL);"
              ],
              [
                223,
                "\tif (ret) {"
              ],
              [
                224,
                "\t\tkfree(a);"
              ],
              [
                225,
                "\t\treturn ret;"
              ],
              [
                228,
                "\tpage = pfn_to_page(PFN_DOWN(carveout_heap_view_paddr(view)));"
              ],
              [
                229,
                "\tsg_set_page(a->table.sgl, page, view->size, 0);"
              ]
            ]
          },
          {
            "fn": "INIT_LIST_HEAD",
            "treeLbl": "④ INIT_LIST_HEAD",
            "funcKey": "carveout_heap_c:carveout_heap_attach",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:231-235",
            "sub": "a->dev / INIT_LIST_HEAD(&a->head) / mapped=false / attachment->priv=a",
            "depth": 1,
            "isExternal": false,
            "sig": "#define INIT_LIST_HEAD(ptr)  /* list.h: ptr->next = ptr; ptr->prev = ptr */",
            "params": [
              {
                "name": "a->head",
                "type": "struct list_head *",
                "val": "&a->head (LIST_HEAD_INIT)"
              },
              {
                "name": "a->dev",
                "type": "struct device *",
                "val": "attachment->dev"
              },
              {
                "name": "attachment->priv",
                "type": "void *",
                "val": "a",
                "structId": "carveout_heap_attachment"
              }
            ],
            "code": [
              [
                231,
                "\ta->dev = attachment->dev;"
              ],
              [
                232,
                "\tINIT_LIST_HEAD(&a->head);"
              ],
              [
                233,
                "\ta->mapped = false;"
              ],
              [
                235,
                "\tattachment->priv = a;"
              ]
            ]
          },
          {
            "fn": "list_add",
            "treeLbl": "⑤ list_add",
            "funcKey": "carveout_heap_c:carveout_heap_attach",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:237-241",
            "sub": "mutex_lock → list_add(&a->head,&view->attachments) → mutex_unlock → return 0",
            "depth": 1,
            "isExternal": true,
            "sig": "void list_add(struct list_head *new, struct list_head *head)",
            "params": [
              {
                "name": "new",
                "type": "struct list_head *",
                "val": "&a->head"
              },
              {
                "name": "head",
                "type": "struct list_head *",
                "val": "&view->attachments",
                "structId": "carveout_heap_view"
              }
            ],
            "code": [
              [
                237,
                "\tmutex_lock(&view->lock);"
              ],
              [
                238,
                "\tlist_add(&a->head, &view->attachments);"
              ],
              [
                239,
                "\tmutex_unlock(&view->lock);"
              ],
              [
                241,
                "\treturn 0;"
              ]
            ]
          },
          {
            "fn": "carveout_heap_detach",
            "treeLbl": "⑥ carveout_heap_detach",
            "funcKey": "carveout_heap_c:carveout_heap_detach",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:247-255",
            "sub": "list_del 摘链 + sg_free_table + kfree 释放 attach 结构体",
            "depth": 0,
            "isExternal": false,
            "sig": "static void carveout_heap_detach(struct dma_buf *dmabuf, struct dma_buf_attachment *attachment)",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf(#1001)",
                "note": "anon:dmabuf 导出的 struct dma_buf (size=4096)",
                "structId": "dma_buf"
              },
              {
                "name": "attachment",
                "type": "struct dma_buf_attachment *",
                "val": "attach(dev=npu)",
                "note": "导入设备 attachment (sg_table + dev)",
                "structId": "dma_buf_attachment"
              }
            ],
            "code": [
              [
                247,
                "\tstruct carveout_heap_view *view = dmabuf->priv;"
              ],
              [
                248,
                "\tstruct carveout_heap_attachment *a = attachment->priv;"
              ],
              [
                250,
                "\tmutex_lock(&view->lock);"
              ],
              [
                251,
                "\tlist_del(&a->head);"
              ],
              [
                252,
                "\tmutex_unlock(&view->lock);"
              ],
              [
                254,
                "\tsg_free_table(&a->table);"
              ],
              [
                255,
                "\tkfree(a);"
              ]
            ]
          },
          {
            "fn": "carveout_heap_map_dma_buf",
            "treeLbl": "⑦ map_dma_buf",
            "funcKey": "carveout_heap_c:carveout_heap_map_dma_buf",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:262-272",
            "sub": "dma_map_sgtable 写入 dma_address，a->mapped=true，返回 sg_table",
            "depth": 0,
            "isExternal": false,
            "sig": "static struct sg_table * carveout_heap_map_dma_buf(struct dma_buf_attachment *attachment, enum dma_data_direction direction)",
            "params": [
              {
                "name": "attachment",
                "type": "struct dma_buf_attachment *",
                "val": "attach(dev=npu)",
                "note": "导入设备 attachment (sg_table + dev)",
                "structId": "dma_buf_attachment"
              },
              {
                "name": "direction",
                "type": "enum dma_data_direction",
                "val": "DMA_BIDIRECTIONAL",
                "note": "DMA 数据传输方向 (FROM/TO/BIDIR)"
              }
            ],
            "code": [
              [
                262,
                "\tstruct carveout_heap_attachment *a = attachment->priv;"
              ],
              [
                263,
                "\tstruct sg_table *table = &a->table;"
              ],
              [
                266,
                "\tret = dma_map_sgtable(a->dev, table, direction, 0);"
              ],
              [
                270,
                "\ta->mapped = true;"
              ],
              [
                272,
                "\treturn table;"
              ]
            ]
          },
          {
            "fn": "carveout_heap_unmap_dma_buf",
            "treeLbl": "⑧ unmap_dma_buf",
            "funcKey": "carveout_heap_c:carveout_heap_unmap_dma_buf",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:279-282",
            "sub": "dma_unmap_sgtable 撤销映射，a->mapped=false",
            "depth": 0,
            "isExternal": false,
            "sig": "static void carveout_heap_unmap_dma_buf(struct dma_buf_attachment *attachment, struct sg_table *table, enum dma_data_direction direction)",
            "params": [
              {
                "name": "attachment",
                "type": "struct dma_buf_attachment *",
                "val": "attach(dev=npu)",
                "note": "导入设备 attachment (sg_table + dev)",
                "structId": "dma_buf_attachment"
              },
              {
                "name": "table",
                "type": "struct sg_table *",
                "val": "<table>",
                "note": "struct sg_table *",
                "structId": "sg_table"
              },
              {
                "name": "direction",
                "type": "enum dma_data_direction",
                "val": "DMA_BIDIRECTIONAL",
                "note": "DMA 数据传输方向 (FROM/TO/BIDIR)"
              }
            ],
            "code": [
              [
                279,
                "\tstruct carveout_heap_attachment *a = attachment->priv;"
              ],
              [
                281,
                "\ta->mapped = false;"
              ],
              [
                282,
                "\tdma_unmap_sgtable(a->dev, table, direction, 0);"
              ]
            ]
          },
          {
            "fn": "carveout_heap_dma_buf_begin_cpu_access",
            "treeLbl": "⑨ begin_cpu_access",
            "funcKey": "carveout_heap_c:carveout_heap_dma_buf_begin_cpu_access",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:289-296",
            "sub": "cacheable 视图：arch_sync_dma_for_cpu 做 CPU 访问前一致性",
            "depth": 0,
            "isExternal": false,
            "sig": "static int carveout_heap_dma_buf_begin_cpu_access(struct dma_buf *dmabuf, enum dma_data_direction direction)",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf(#1001)",
                "note": "anon:dmabuf 导出的 struct dma_buf (size=4096)",
                "structId": "dma_buf"
              },
              {
                "name": "direction",
                "type": "enum dma_data_direction",
                "val": "DMA_BIDIRECTIONAL",
                "note": "DMA 数据传输方向 (FROM/TO/BIDIR)"
              }
            ],
            "code": [
              [
                289,
                "\tstruct carveout_heap_view *view = dmabuf->priv;"
              ],
              [
                291,
                "\tif (!view->cacheable)"
              ],
              [
                292,
                "\t\treturn 0;"
              ],
              [
                294,
                "\tmutex_lock(&view->lock);"
              ],
              [
                295,
                "\tarch_sync_dma_for_cpu(carveout_heap_view_paddr(view), view->size,"
              ],
              [
                296,
                "\t\t\t      direction);"
              ]
            ]
          },
          {
            "fn": "carveout_heap_dma_buf_end_cpu_access",
            "treeLbl": "⑩ end_cpu_access",
            "funcKey": "carveout_heap_c:carveout_heap_dma_buf_end_cpu_access",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:306-316",
            "sub": "cacheable 视图：arch_sync_dma_for_device 归还设备",
            "depth": 0,
            "isExternal": false,
            "sig": "static int carveout_heap_dma_buf_end_cpu_access(struct dma_buf *dmabuf, enum dma_data_direction direction)",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf(#1001)",
                "note": "anon:dmabuf 导出的 struct dma_buf (size=4096)",
                "structId": "dma_buf"
              },
              {
                "name": "direction",
                "type": "enum dma_data_direction",
                "val": "DMA_BIDIRECTIONAL",
                "note": "DMA 数据传输方向 (FROM/TO/BIDIR)"
              }
            ],
            "code": [
              [
                306,
                "\tstruct carveout_heap_view *view = dmabuf->priv;"
              ],
              [
                307,
                ""
              ],
              [
                309,
                "\t\treturn 0;"
              ],
              [
                312,
                "\tarch_sync_dma_for_device(carveout_heap_view_paddr(view), view->size,"
              ],
              [
                313,
                "\t\t\t\t direction);"
              ],
              [
                316,
                "\treturn 0;"
              ]
            ]
          },
          {
            "fn": "carveout_heap_vm_fault",
            "treeLbl": "⑪ vm_fault",
            "funcKey": "carveout_heap_c:carveout_heap_vm_fault",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:321-331",
            "sub": "vm_fault 用 view_paddr 定位物理页建立 VMA 映射",
            "depth": 0,
            "isExternal": false,
            "sig": "static vm_fault_t carveout_heap_vm_fault(struct vm_fault *vmf)",
            "params": [
              {
                "name": "vmf",
                "type": "struct vm_fault *",
                "val": "vm_fault",
                "note": "缺页异常上下文",
                "structId": "vm_fault"
              }
            ],
            "code": [
              [
                321,
                "\tstruct vm_area_struct *vma = vmf->vma;"
              ],
              [
                322,
                "\tstruct carveout_heap_view *view = vma->vm_private_data;"
              ],
              [
                324,
                "\tif (vmf->pgoff >= view->pagecount)"
              ],
              [
                325,
                "\t\treturn VM_FAULT_SIGBUS;"
              ],
              [
                327,
                "\tvmf->page = pfn_to_page(PFN_DOWN(carveout_heap_view_paddr(view)) +"
              ],
              [
                328,
                "\t\t\t\tvmf->pgoff);"
              ],
              [
                329,
                "\tget_page(vmf->page);"
              ],
              [
                331,
                "\treturn 0;"
              ]
            ]
          },
          {
            "fn": "carveout_heap_mmap",
            "treeLbl": "⑫ mmap",
            "funcKey": "carveout_heap_c:carveout_heap_mmap",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:341-352",
            "sub": "mmap 建立用户态 VMA 到 carveout 物理的映射",
            "depth": 0,
            "isExternal": false,
            "sig": "static int carveout_heap_mmap(struct dma_buf *dmabuf, struct vm_area_struct *vma)",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf(#1001)",
                "note": "anon:dmabuf 导出的 struct dma_buf (size=4096)",
                "structId": "dma_buf"
              },
              {
                "name": "vma",
                "type": "struct vm_area_struct *",
                "val": "vm_area_struct",
                "note": "用户进程 mmap 虚拟内存区域",
                "structId": "vm_area_struct"
              }
            ],
            "code": [
              [
                341,
                "\tstruct carveout_heap_view *view = dmabuf->priv;"
              ],
              [
                343,
                "\tif ((vma->vm_flags & (VM_SHARED | VM_MAYSHARE)) == 0)"
              ],
              [
                344,
                "\t\treturn -EINVAL;"
              ],
              [
                346,
                "\tvma->vm_ops = &carveout_heap_vm_ops;"
              ],
              [
                347,
                "\tvma->vm_private_data = view;"
              ],
              [
                349,
                "\tif (!view->cacheable)"
              ],
              [
                350,
                "\t\tvma->vm_page_prot = pgprot_writecombine(vma->vm_page_prot);"
              ],
              [
                352,
                "\treturn 0;"
              ]
            ]
          },
          {
            "fn": "carveout_heap_vmap",
            "treeLbl": "⑬ vmap:建pages",
            "funcKey": "carveout_heap_c:carveout_heap_vmap",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:357-373",
            "sub": "vmap 第一步：逐页构造 struct page *pages[] 数组",
            "depth": 0,
            "isExternal": false,
            "sig": "static int carveout_heap_vmap(struct dma_buf *dmabuf, struct iosys_map *map)",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf(#1001)",
                "note": "anon:dmabuf 导出的 struct dma_buf (size=4096)",
                "structId": "dma_buf"
              },
              {
                "name": "map",
                "type": "struct iosys_map *",
                "val": "<map>",
                "note": "struct iosys_map *",
                "structId": "iosys_map"
              }
            ],
            "code": [
              [
                357,
                "\tstruct carveout_heap_view *view = dmabuf->priv;"
              ],
              [
                362,
                "\tmutex_lock(&view->lock);"
              ],
              [
                364,
                "\tif (view->vmap_cnt) {"
              ],
              [
                365,
                "\t\tview->vmap_cnt++;"
              ],
              [
                366,
                "\t\tiosys_map_set_vaddr(map, view->vaddr);"
              ],
              [
                367,
                "\t\tmutex_unlock(&view->lock);"
              ],
              [
                368,
                "\t\treturn 0;"
              ],
              [
                371,
                "\tif (!view->pages) {"
              ],
              [
                372,
                "\t\tview->pages = kmalloc_array(view->pagecount, sizeof(*view->pages),"
              ],
              [
                373,
                "\t\t\t\t\t    GFP_KERNEL);"
              ]
            ]
          },
          {
            "fn": "carveout_heap_vmap",
            "treeLbl": "⑭ vmap:映射",
            "funcKey": "carveout_heap_c:carveout_heap_vmap",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:379-399",
            "sub": "vmap 第二步：dma_map_sgtable + vmap(pages) 建立内核虚拟映射",
            "depth": 0,
            "isExternal": false,
            "sig": "static int carveout_heap_vmap(struct dma_buf *dmabuf, struct iosys_map *map)",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf(#1001)",
                "note": "anon:dmabuf 导出的 struct dma_buf (size=4096)",
                "structId": "dma_buf"
              },
              {
                "name": "map",
                "type": "struct iosys_map *",
                "val": "<map>",
                "note": "struct iosys_map *",
                "structId": "iosys_map"
              }
            ],
            "code": [
              [
                379,
                "\t\tfor (i = 0; i < view->pagecount; i++)"
              ],
              [
                380,
                "\t\t\tview->pages[i] ="
              ],
              [
                381,
                "\t\t\t\tpfn_to_page(PFN_DOWN(carveout_heap_view_paddr(view)) + i);"
              ],
              [
                384,
                "\tif (!view->cacheable)"
              ],
              [
                385,
                "\t\tprot = pgprot_writecombine(PAGE_KERNEL);"
              ],
              [
                387,
                "\tvaddr = vmap(view->pages, view->pagecount, VM_MAP, prot);"
              ],
              [
                393,
                "\tview->vaddr = vaddr;"
              ],
              [
                394,
                "\tview->vmap_cnt++;"
              ],
              [
                395,
                "\tiosys_map_set_vaddr(map, view->vaddr);"
              ],
              [
                397,
                "\tmutex_unlock(&view->lock);"
              ],
              [
                399,
                "\treturn 0;"
              ]
            ]
          },
          {
            "fn": "carveout_heap_vunmap",
            "treeLbl": "⑮ vunmap",
            "funcKey": "carveout_heap_c:carveout_heap_vunmap",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:404-415",
            "sub": "vunmap 解除内核虚拟映射并释放 pages[]",
            "depth": 0,
            "isExternal": false,
            "sig": "static void carveout_heap_vunmap(struct dma_buf *dmabuf, struct iosys_map *map)",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf(#1001)",
                "note": "anon:dmabuf 导出的 struct dma_buf (size=4096)",
                "structId": "dma_buf"
              },
              {
                "name": "map",
                "type": "struct iosys_map *",
                "val": "<map>",
                "note": "struct iosys_map *",
                "structId": "iosys_map"
              }
            ],
            "code": [
              [
                404,
                "\tstruct carveout_heap_view *view = dmabuf->priv;"
              ],
              [
                405,
                ""
              ],
              [
                406,
                "\tmutex_lock(&view->lock);"
              ],
              [
                407,
                ""
              ],
              [
                408,
                "\tif (!--view->vmap_cnt) {"
              ],
              [
                409,
                "\t\tvunmap(view->vaddr);"
              ],
              [
                410,
                "\t\tview->vaddr = NULL;"
              ],
              [
                411,
                "\t}"
              ],
              [
                412,
                ""
              ],
              [
                413,
                "\tmutex_unlock(&view->lock);"
              ],
              [
                414,
                ""
              ],
              [
                415,
                "\tiosys_map_clear(map);"
              ]
            ]
          },
          {
            "fn": "carveout_heap_get_parent",
            "treeLbl": "⑯ get_parent",
            "funcKey": "carveout_heap_c:carveout_heap_get_parent",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:431-436",
            "sub": "get_parent 返回导出设备 (dma_buf->dev)",
            "depth": 0,
            "isExternal": false,
            "sig": "static struct dma_buf *carveout_heap_get_parent(struct dma_buf *dmabuf)",
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "dmabuf(#1001)",
                "note": "anon:dmabuf 导出的 struct dma_buf (size=4096)",
                "structId": "dma_buf"
              }
            ],
            "code": [
              [
                431,
                "static struct dma_buf *carveout_heap_get_parent(struct dma_buf *dmabuf)"
              ],
              [
                433,
                "\tstruct carveout_heap_view *view = dmabuf->priv;"
              ],
              [
                435,
                "\treturn view->parent;"
              ],
              [
                436,
                "}"
              ]
            ]
          },
          {
            "fn": "carveout_heap_total_size",
            "treeLbl": "⑰ total_size",
            "funcKey": "carveout_heap_c:carveout_heap_total_size",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:549-552",
            "sub": "total_size 回调回读 heap->ops->total_size(heap)",
            "depth": 0,
            "isExternal": false,
            "sig": "static u64 carveout_heap_total_size(struct dma_heap *heap)",
            "params": [
              {
                "name": "heap",
                "type": "struct dma_heap *",
                "val": "&carveout_heap",
                "note": "carveout-heap 实例 (M250:0)",
                "structId": "dma_heap"
              }
            ],
            "code": [
              [
                549,
                "\tstruct carveout_heap_priv *priv = dma_heap_get_drvdata(heap);"
              ],
              [
                551,
                "\treturn (u64)gen_pool_size(priv->pool);"
              ],
              [
                552,
                "}"
              ]
            ]
          },
          {
            "fn": "carveout_heap_view_paddr",
            "treeLbl": "⑱ view_paddr",
            "funcKey": "carveout_heap_c:carveout_heap_view_paddr",
            "line": "drivers/dma-buf/heaps/carveout_heap.c:98-106",
            "sub": "view_paddr = backing->paddr + view->offset 物理反查",
            "depth": 0,
            "isExternal": false,
            "sig": "static phys_addr_t carveout_heap_view_paddr(struct carveout_heap_view *view)",
            "params": [
              {
                "name": "view",
                "type": "struct carveout_heap_view *",
                "val": "view(off=0,4096)",
                "note": "carveout_heap_view 偏移视图",
                "structId": "carveout_heap_view"
              }
            ],
            "code": [
              [
                98,
                "static phys_addr_t carveout_heap_view_paddr(struct carveout_heap_view *view)"
              ],
              [
                100,
                "\treturn view->backing->paddr + view->offset;"
              ],
              [
                101,
                "}"
              ]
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
          },
          {
            "from": 3,
            "to": 4,
            "kind": "direct"
          },
          {
            "from": 4,
            "to": 5,
            "kind": "dispatch"
          },
          {
            "from": 5,
            "to": 6,
            "kind": "dispatch"
          },
          {
            "from": 6,
            "to": 7,
            "kind": "dispatch"
          },
          {
            "from": 7,
            "to": 8,
            "kind": "dispatch"
          },
          {
            "from": 8,
            "to": 9,
            "kind": "dispatch"
          },
          {
            "from": 9,
            "to": 10,
            "kind": "dispatch"
          },
          {
            "from": 10,
            "to": 11,
            "kind": "dispatch"
          },
          {
            "from": 11,
            "to": 12,
            "kind": "dispatch"
          },
          {
            "from": 12,
            "to": 13,
            "kind": "dispatch"
          },
          {
            "from": 13,
            "to": 14,
            "kind": "dispatch"
          },
          {
            "from": 14,
            "to": 15,
            "kind": "dispatch"
          },
          {
            "from": 15,
            "to": 16,
            "kind": "dispatch"
          },
          {
            "from": 16,
            "to": 17,
            "kind": "dispatch"
          }
        ],
        "beats": [
          {
            "label": "1/18 attach:取view",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_attach",
            "hl": [
              210,
              213,
              214
            ],
            "note": "L213 view = buf->priv 取回导出方 struct carveout_heap_view；L214 声明即将 kzalloc 的 struct carveout_heap_attachment *a。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "backing",
                    "size",
                    "attachments"
                  ],
                  "overrides": {
                    "backing": "carveout_heap_backing (真物理)",
                    "size": "24 KB",
                    "attachments": "LIST_HEAD_INIT (空 · 待挂)"
                  }
                },
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "priv",
                    "ops"
                  ],
                  "overrides": {
                    "priv": "struct carveout_heap_view * (导出方)",
                    "ops": "&carveout_heap_buf_ops"
                  }
                }
              ],
              "shell": {
                "badge": "attach 1/5 · 取 view",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "2/18 attach:kzalloc a",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_attach",
            "hl": [
              218,
              219,
              220
            ],
            "note": "L218 kzalloc(sizeof(*a)) 新建 struct carveout_heap_attachment，含内嵌 sg_table；失败返回 -ENOMEM。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_attachment",
                  "highlightFields": [
                    "head",
                    "table",
                    "dev",
                    "mapped"
                  ],
                  "overrides": {
                    "head": "未初始化 (L232 INIT_LIST_HEAD)",
                    "table": "未初始化 (L222 sg_alloc_table)",
                    "dev": "NULL (L231 待赋值)",
                    "mapped": "false (L233)"
                  }
                }
              ],
              "shell": {
                "badge": "attach 2/5 · kzalloc a",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "3/18 attach:sg_alloc_table",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_attach",
            "hl": [
              222,
              223,
              224,
              225,
              228,
              229
            ],
            "note": "L222 sg_alloc_table(&a->table,1) 分配 1 段 sg_table；L228 pfn_to_page；L229 sg_set_page 填入物理页与 view->size。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "sg_table",
                  "highlightFields": [
                    "sgl",
                    "nents",
                    "orig_nents"
                  ],
                  "overrides": {
                    "sgl": "struct scatterlist * (1 项)",
                    "nents": "1",
                    "orig_nents": "1"
                  },
                  "runtimeDeps": {
                    "sgl": {
                      "structId": "scatterlist",
                      "badge": "sg[0]",
                      "highlightFields": [
                        "page_link",
                        "offset",
                        "length",
                        "dma_address"
                      ],
                      "overrides": {
                        "page_link": "struct page* (L228 pfn_to_page)",
                        "offset": "0",
                        "length": "view->size = 24 KB",
                        "dma_address": "(未映射 · L266 待写)"
                      }
                    }
                  }
                },
                {
                  "structId": "carveout_heap_attachment",
                  "highlightFields": [
                    "table",
                    "mapped"
                  ],
                  "overrides": {
                    "table": "★ 内嵌 sg_table (1 段)",
                    "mapped": "false"
                  }
                }
              ],
              "shell": {
                "badge": "attach 3/5 · sg_table",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "4/18 attach:绑设备+priv",
            "activeNodeIdx": 3,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_attach",
            "hl": [
              231,
              232,
              233,
              235
            ],
            "note": "L231 a->dev = attachment->dev；L232 INIT_LIST_HEAD(&a->head)；L233 a->mapped=false；L235 attachment->priv = a。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "dma_buf_attachment",
                  "highlightFields": [
                    "dev",
                    "priv"
                  ],
                  "overrides": {
                    "dev": "NPU/VENC platform_device.dev",
                    "priv": "★ struct carveout_heap_attachment *a"
                  },
                  "runtimeDeps": {
                    "priv": {
                      "structId": "carveout_heap_attachment",
                      "badge": "a (priv)",
                      "highlightFields": [
                        "head",
                        "table",
                        "dev",
                        "mapped"
                      ],
                      "overrides": {
                        "head": "LIST_HEAD_INIT ✓",
                        "table": "sg_table (1 段)",
                        "dev": "已绑定",
                        "mapped": "false"
                      }
                    }
                  }
                },
                {
                  "structId": "carveout_heap_attachment",
                  "highlightFields": [
                    "head",
                    "table",
                    "dev",
                    "mapped"
                  ],
                  "overrides": {
                    "head": "INIT ✓",
                    "table": "sg_table (1 段)",
                    "dev": "attachment->dev",
                    "mapped": "false"
                  }
                }
              ],
              "shell": {
                "badge": "attach 4/5 · 绑 priv",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "5/18 attach:list_add",
            "activeNodeIdx": 4,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_attach",
            "hl": [
              237,
              238,
              239,
              241
            ],
            "note": "L237 mutex_lock(&view->lock) → L238 list_add(&a->head, &view->attachments) 挂链 → L239 unlock → L241 return 0。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "lock",
                    "attachments"
                  ],
                  "overrides": {
                    "lock": "mutex_lock ✓",
                    "attachments": "★ 含 1 个 carveout_heap_attachment"
                  },
                  "runtimeDeps": {
                    "attachments": {
                      "structId": "carveout_heap_attachment",
                      "badge": "a[0]",
                      "highlightFields": [
                        "head",
                        "table",
                        "dev",
                        "mapped"
                      ],
                      "overrides": {
                        "head": "list_add ✓ 挂入 view->attachments",
                        "table": "sg_table (1 段)",
                        "dev": "NPU/VENC",
                        "mapped": "false"
                      },
                      "isListHead": true,
                      "headName": "attachments",
                      "listNodes": [
                        {
                          "nodeName": "a[0]",
                          "lit": true,
                          "highlightFields": [
                            "head",
                            "table"
                          ],
                          "overrides": {
                            "head": "list_add ✓",
                            "table": "sg_table(1段)"
                          }
                        }
                      ]
                    }
                  }
                },
                {
                  "structId": "carveout_heap_attachment",
                  "highlightFields": [
                    "head",
                    "table",
                    "mapped"
                  ],
                  "overrides": {
                    "head": "list_add → view->attachments ✓",
                    "table": "sg_table (1 段)",
                    "mapped": "false"
                  }
                }
              ],
              "shell": {
                "badge": "attach 5/5 · list_add 完成",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "6/18 detach:摘链+释放",
            "activeNodeIdx": 5,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_detach",
            "hl": [
              247,
              248,
              250,
              251,
              252,
              254,
              255
            ],
            "note": "L248 a = attachment->priv；L251 list_del(&a->head) 摘除；L254 sg_free_table + L255 kfree(a) 释放结构体。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "attachments"
                  ],
                  "overrides": {
                    "attachments": "list_del 后空链表"
                  }
                },
                {
                  "structId": "carveout_heap_attachment",
                  "highlightFields": [
                    "head",
                    "table"
                  ],
                  "overrides": {
                    "head": "list_del ✓ 已摘除",
                    "table": "sg_free_table → kfree(a) 释放"
                  }
                }
              ],
              "shell": {
                "badge": "detach · list_del + kfree",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "7/18 map_dma_buf",
            "activeNodeIdx": 6,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_map_dma_buf",
            "hl": [
              262,
              263,
              266,
              270,
              272
            ],
            "note": "L263 table=&a->table；L266 dma_map_sgtable 写 dma_address；L270 a->mapped=true；L272 返回 table。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_attachment",
                  "highlightFields": [
                    "table",
                    "mapped"
                  ],
                  "overrides": {
                    "table": "&a->table",
                    "mapped": "true (L270)"
                  },
                  "runtimeDeps": {
                    "table": {
                      "structId": "sg_table",
                      "badge": "return table",
                      "highlightFields": [
                        "sgl",
                        "nents"
                      ],
                      "overrides": {
                        "sgl": "已映射",
                        "nents": "1"
                      },
                      "runtimeDeps": {
                        "sgl": {
                          "structId": "scatterlist",
                          "badge": "sg[0]",
                          "highlightFields": [
                            "dma_address",
                            "dma_length"
                          ],
                          "overrides": {
                            "dma_address": "★ L266 dma_map_sgtable 写入总线地址",
                            "dma_length": "24 KB"
                          }
                        }
                      }
                    }
                  }
                },
                {
                  "structId": "dma_buf_attachment",
                  "highlightFields": [
                    "sgt",
                    "dir",
                    "dev"
                  ],
                  "overrides": {
                    "sgt": "返回 sg_table*",
                    "dir": "DMA_BIDIRECTIONAL",
                    "dev": "NPU/VENC"
                  }
                }
              ],
              "shell": {
                "badge": "map_dma_buf · dma 地址写入",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "8/18 unmap_dma_buf",
            "activeNodeIdx": 7,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_unmap_dma_buf",
            "hl": [
              279,
              281,
              282
            ],
            "note": "L281 a->mapped=false；L282 dma_unmap_sgtable 撤销映射。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_attachment",
                  "highlightFields": [
                    "mapped",
                    "table"
                  ],
                  "overrides": {
                    "mapped": "false (L281)",
                    "table": "dma_unmap 已撤销"
                  }
                },
                {
                  "structId": "sg_table",
                  "highlightFields": [
                    "nents"
                  ],
                  "overrides": {
                    "nents": "映射撤销"
                  }
                }
              ],
              "shell": {
                "badge": "unmap · 撤销 dma",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "9/18 begin_cpu",
            "activeNodeIdx": 8,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_dma_buf_begin_cpu_access",
            "hl": [
              289,
              291,
              292,
              294,
              295,
              296
            ],
            "note": "L291 仅 cacheable 视图执行；L295 arch_sync_dma_for_cpu(view_paddr, size, dir) 做 CPU 访问前 cache 一致性。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "cacheable",
                    "backing",
                    "size"
                  ],
                  "overrides": {
                    "cacheable": "true (才同步)",
                    "backing": "真物理 paddr",
                    "size": "24 KB"
                  }
                }
              ],
              "shell": {
                "badge": "begin_cpu · dma 同步到 CPU",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "10/18 end_cpu",
            "activeNodeIdx": 9,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_dma_buf_end_cpu_access",
            "hl": [
              306,
              307,
              309,
              312,
              313,
              316
            ],
            "note": "CPU 访问结束后 arch_sync_dma_for_device 回写，保证设备读到最新数据。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "cacheable",
                    "backing",
                    "size"
                  ],
                  "overrides": {
                    "cacheable": "true",
                    "backing": "真物理 paddr",
                    "size": "24 KB"
                  }
                }
              ],
              "shell": {
                "badge": "end_cpu · 回写设备",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "11/18 vm_fault",
            "activeNodeIdx": 10,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_vm_fault",
            "hl": [
              321,
              322,
              324,
              325,
              327,
              328,
              329,
              331
            ],
            "note": "L322 view=vma->vm_private_data；L324 pgoff 越界 SIGBUS；L327 按 pgoff 取物理页；L329 get_page 增引用。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "pagecount",
                    "backing",
                    "size"
                  ],
                  "overrides": {
                    "pagecount": "6 页 (24KB/4KB)",
                    "backing": "pfn 基址",
                    "size": "24 KB"
                  }
                },
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "size",
                    "priv"
                  ],
                  "overrides": {
                    "size": "24 KB",
                    "priv": "view"
                  }
                }
              ],
              "shell": {
                "badge": "vm_fault · 缺页填物理页",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "12/18 mmap",
            "activeNodeIdx": 11,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_mmap",
            "hl": [
              341,
              343,
              344,
              346,
              347,
              349,
              350,
              352
            ],
            "note": "L346 vma->vm_ops=&carveout_heap_vm_ops；L347 vma->vm_private_data=view；L350 非 cacheable 用 writecombine。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "cacheable",
                    "size",
                    "backing"
                  ],
                  "overrides": {
                    "cacheable": "false → pgprot_writecombine",
                    "size": "24 KB",
                    "backing": "真物理"
                  }
                },
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "size"
                  ],
                  "overrides": {
                    "size": "24 KB"
                  }
                }
              ],
              "shell": {
                "badge": "mmap · VMA 挂 vm_ops",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "13/18 vmap:建pages",
            "activeNodeIdx": 12,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_vmap",
            "hl": [
              357,
              362,
              364,
              365,
              366,
              367,
              368,
              371,
              372,
              373
            ],
            "note": "L364 若 vmap_cnt>0 直接复用 vaddr；否则 L372 kmalloc_array(view->pagecount) 惰性构建 struct page* 数组。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "pages",
                    "pagecount",
                    "vmap_cnt",
                    "vaddr"
                  ],
                  "overrides": {
                    "pages": "★ kmalloc_array(6) 新建",
                    "pagecount": "6",
                    "vmap_cnt": "0 (待++)",
                    "vaddr": "NULL (待 vmap)"
                  }
                }
              ],
              "shell": {
                "badge": "vmap 1/2 · 建 pages 数组",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "14/18 vmap:映射",
            "activeNodeIdx": 13,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_vmap",
            "hl": [
              379,
              380,
              381,
              384,
              385,
              387,
              393,
              394,
              395,
              397,
              399
            ],
            "note": "L380 逐页填 page*；L387 vmap(pages,6,VM_MAP,prot) 得内核虚拟地址；L393-394 存 vaddr、vmap_cnt++；L395 输出 iosys_map。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "pages",
                    "vaddr",
                    "vmap_cnt",
                    "cacheable"
                  ],
                  "overrides": {
                    "pages": "6 个 struct page* 已填",
                    "vaddr": "★ vmap() 连续虚拟地址",
                    "vmap_cnt": "1",
                    "cacheable": "false → writecombine"
                  }
                }
              ],
              "shell": {
                "badge": "vmap 2/2 · 连续虚拟地址",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "15/18 vunmap",
            "activeNodeIdx": 14,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_vunmap",
            "hl": [
              404,
              405,
              406,
              407,
              408,
              409,
              410,
              411,
              412,
              413,
              414,
              415
            ],
            "note": "vunmap 释放内核虚拟映射并递减 vmap_cnt。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "vaddr",
                    "vmap_cnt",
                    "pages"
                  ],
                  "overrides": {
                    "vaddr": "vunmap 释放",
                    "vmap_cnt": "0",
                    "pages": "保留 (供复用)"
                  }
                }
              ],
              "shell": {
                "badge": "vunmap · 释放虚拟映射",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "16/18 get_parent",
            "activeNodeIdx": 15,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_get_parent",
            "hl": [
              431,
              433,
              435,
              436
            ],
            "note": "L435 返回 view->parent（子切片视图指向母 dma_buf，根视图为 NULL）。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "parent",
                    "size",
                    "offset"
                  ],
                  "overrides": {
                    "parent": "母 dma_buf* (子切片) / NULL (根)",
                    "size": "24 KB",
                    "offset": "切片偏移"
                  }
                }
              ],
              "shell": {
                "badge": "get_parent · 返回母 dma_buf",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "17/18 total_size",
            "activeNodeIdx": 16,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_total_size",
            "hl": [
              549,
              551,
              552
            ],
            "note": "L549 dma_heap_get_drvdata(heap) 取 carveout_heap_priv；L551 gen_pool_size(priv->pool) 返回堆总容量。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_priv",
                  "highlightFields": [
                    "pool"
                  ],
                  "overrides": {
                    "pool": "gen_pool (已建 chunks)"
                  },
                  "runtimeDeps": {
                    "pool": {
                      "structId": "gen_pool",
                      "badge": "gen_pool",
                      "highlightFields": [
                        "chunks",
                        "min_alloc_order"
                      ],
                      "overrides": {
                        "chunks": "已分配 chunk 链表",
                        "min_alloc_order": "12 (4KB/位)"
                      }
                    }
                  }
                }
              ],
              "shell": {
                "badge": "total_size · gen_pool_size",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          },
          {
            "label": "18/18 phys反查",
            "activeNodeIdx": 17,
            "activeEdgeIdx": -1,
            "funcKey": "carveout_heap_c:carveout_heap_view_paddr",
            "hl": [
              98,
              100,
              101,
              102,
              103,
              104,
              105,
              106
            ],
            "note": "view_paddr(view) = backing->paddr + view->offset，供 vm_fault/vmap/begin_cpu 等回调解析真物理地址。",
            "focusBay": "struct",
            "modelState": {
              "structs": [
                {
                  "structId": "carveout_heap_view",
                  "highlightFields": [
                    "backing",
                    "offset",
                    "size"
                  ],
                  "overrides": {
                    "backing": "paddr 基址",
                    "offset": "切片偏移",
                    "size": "24 KB"
                  }
                }
              ],
              "shell": {
                "badge": "view_paddr · paddr+offset",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "genalloc_c",
    "path": "lib/genalloc.c",
    "shortName": "genalloc.c [多Chunk]",
    "obj": "genalloc.o",
    "prov": "upstream",
    "summary": "【🐧 Linux 原生核心分配器 + habanalabs/mmu.c 多 Chunk 真实调用示例】通过初始化循环与运行期满池 SZ_2M 扩容，直观演示 1 个 gen_pool 如何串接多个独立 gen_pool_chunk（独立位图 + 分离连续内存块）及跨链表 alloc/free。",
    "outline": [
      {
        "fn": "hl_mmu_hr_init",
        "line": 816,
        "chainId": "ch_genalloc_multichunk",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "gen_pool_create",
        "line": 153,
        "chainId": "ch_genalloc_multichunk",
        "beatIdx": 0,
        "kind": "hop"
      },
      {
        "fn": "gen_pool_add_owner",
        "line": 184,
        "chainId": "ch_genalloc_multichunk",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "hl_mmu_hr_alloc_hop",
        "line": 1056,
        "chainId": "ch_genalloc_multichunk",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "gen_pool_alloc_algo_owner",
        "line": 277,
        "chainId": "ch_genalloc_multichunk",
        "beatIdx": 4,
        "kind": "hop"
      },
      {
        "fn": "gen_pool_free_owner",
        "line": 487,
        "chainId": "ch_genalloc_multichunk",
        "beatIdx": 5,
        "kind": "hop"
      }
    ],
    "chains": {
      "ch_genalloc_multichunk": {
        "id": "ch_genalloc_multichunk",
        "title": "多 Chunk 实操调用链: mmu_hr_init(循环add) → alloc_hop(满池扩2MB add) → 跨链表 alloc/free",
        "mounts": [
          "genpool",
          "struct",
          "shell"
        ],
        "mountNames": [
          "GenPoolBitmap3D (多Chunk链表+分离内存块)",
          "StructTower3D (gen_pool/gen_pool_chunk)",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: hl_mmu_hr_init → gen_pool_create",
            "funcKey": "mmu_c:hl_mmu_hr_init",
            "line": "mmu.c:832 / genalloc.c:153",
            "sub": "建空总管家 struct gen_pool",
            "params": [
              {
                "name": "min_alloc_order",
                "type": "int",
                "val": "12 (1位=4KB)"
              },
              {
                "name": "chunks",
                "type": "struct list_head",
                "val": "空链表头"
              }
            ]
          },
          {
            "fn": "B: 循环多次 gen_pool_add_virt",
            "funcKey": "genalloc_c:gen_pool_add_owner",
            "line": "mmu.c:845,856 / genalloc.c:184",
            "sub": "for循环加入 Chunk#0 与 Chunk#1",
            "params": [
              {
                "name": "pool",
                "type": "struct gen_pool *",
                "val": "hr_priv->mmu_pgt_pool",
                "structId": "gen_pool"
              },
              {
                "name": "size",
                "type": "size_t",
                "val": "SZ_4M (分两批 add)"
              }
            ]
          },
          {
            "fn": "C: hl_mmu_hr_alloc_hop 满池动态扩容",
            "funcKey": "mmu_c:hl_mmu_hr_alloc_hop",
            "line": "mmu.c:1070-1089",
            "sub": "C0/C1 全满 → L1084 追加 Chunk#2",
            "params": [
              {
                "name": "SZ_2M",
                "type": "size_t",
                "val": "2MB (运行期新申请 DMA 块)"
              },
              {
                "name": "virt/phys",
                "type": "dma_addr_t",
                "val": "0xffff_0000_0140_0000 / 0xc400_0000"
              }
            ]
          },
          {
            "fn": "D: 跨链表 alloc 与按地址范围 free",
            "funcKey": "genalloc_c:gen_pool_alloc_algo_owner",
            "line": "genalloc.c:297,503",
            "sub": "跳过满 chunk / addr命中 Chunk#0 清位",
            "params": [
              {
                "name": "pool",
                "type": "struct gen_pool *",
                "val": "mmu_pgt_pool (3 chunks)",
                "structId": "gen_pool"
              },
              {
                "name": "size",
                "type": "size_t",
                "val": "8192 (2页)"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "for i<pgt_size 调add"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "池满触发 L1084 扩容"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "direct",
            "label": "retry 进 genalloc.c"
          }
        ],
        "beats": [
          {
            "label": "1/6 L832 create空池",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "shell"
            ],
            "funcKey": "genalloc_c:gen_pool_create",
            "hl": [
              153,
              159,
              161,
              162,
              164
            ],
            "note": "对比前态：L159 仅 kmalloc 1 个空总管家 struct gen_pool！chunks 链表头为空、尚未挂任何 gen_pool_chunk（无位图、无物理块，avail=0 B）。",
            "modelState": {
              "structs": [
                {
                  "structId": "gen_pool",
                  "highlightFields": [
                    "chunks",
                    "min_alloc_order",
                    "algo"
                  ],
                  "overrides": {
                    "chunks": "LIST_HEAD_INIT (★ 0 块空池，可挂 0/1/N 块)",
                    "min_alloc_order": "★ 12 (锁定在 gen_pool：全池共 4 KB/bit，chunk无此字段)",
                    "algo": "gen_pool_first_fit"
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            }
          },
          {
            "label": "2/6 L856 loop#0加Chunk0",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "focusBay": "genpool",
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "funcKey": "mmu_c:hl_mmu_hr_init",
            "hl": [
              845,
              846,
              856
            ],
            "note": "循环第 1 圈：mmu.c:846 申请连续 4 MB，调 gen_pool_add_virt() 建 Chunk #0（VA 0xffff_0000_0010_0000 ~ 0xffff_0000_004f_ffff [4 MB] · PA 0x8000_0000 [4 MB]），挂入 pool->chunks！",
            "modelState": {
              "genpool": {
                "mode": "genpool",
                "multiChunkView": true,
                "hdrLabel": "GenPoolMemory3D (add×1 → 链表 1 块 · C0 [4 MB])",
                "order": 12,
                "pageKB": 4,
                "algo": "first_fit",
                "windowLabel": "总1,024b · 视窗仅前8b [32 KB]",
                "lit": "chunk",
                "chunks": [
                  {
                    "name": "Chunk #0",
                    "addr": "0xffff_0000_0010_0000",
                    "endAddr": "0xffff_0000_004f_ffff",
                    "addrShort": "4 MB空",
                    "sizeLabel": "4 MB",
                    "availLabel": "avail=4 MB",
                    "ddrCaption": "~0xffff_0000_004f_ffff [4 MB · PA 0x8000_0000]",
                    "tlAddr": "0xffff_0000_0010_0000",
                    "totalCells": 8,
                    "totalBits": 1024,
                    "cols": 4,
                    "active": true,
                    "usedRuns": []
                  }
                ],
                "memStack": [
                  {
                    "range": "0xffff_0000_0010_0000 ~ 0xffff_0000_004f_ffff",
                    "size": "4 MB",
                    "desc": "C0空闲 (PA 0x8000_0000)",
                    "pill": "🔵 FREE",
                    "edge": "top_bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gen_pool",
                  "highlightFields": [
                    "chunks",
                    "min_alloc_order",
                    "algo"
                  ],
                  "overrides": {
                    "chunks": "1 块 [C0: 4 MB] (后续循环/扩容可不等长)",
                    "min_alloc_order": "12 (池级固定 4 KB/bit · chunks共此order)",
                    "algo": "gen_pool_first_fit"
                  },
                  "runtimeDeps": {
                    "chunks": {
                      "structId": "gen_pool_chunk",
                      "badge": "2/6→Chunk#0",
                      "highlightFields": [
                        "next_chunk",
                        "avail",
                        "phys_addr",
                        "start_addr",
                        "end_addr",
                        "bits"
                      ],
                      "overrides": {
                        "next_chunk": "★ L203 list_add_rcu(&c0->next_chunk, &pool->chunks)",
                        "avail": "★ 4 MB (4,096 KB 空闲)",
                        "phys_addr": "0x8000_0000 [4 MB]",
                        "start_addr": "0xffff_0000_0010_0000",
                        "end_addr": "0xffff_0000_004f_ffff",
                        "bits": "★ Chunk#0 专属 1,024 bit (前 8 bit 全 0)"
                      },
                      "isListHead": true,
                      "headName": "pool->chunks",
                      "listNodes": [
                        {
                          "nodeName": "★Chunk#0",
                          "lit": true,
                          "badge": "2/6→Chunk#0",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "phys_addr",
                            "start_addr",
                            "end_addr",
                            "bits"
                          ],
                          "overrides": {
                            "next_chunk": "★ L203 list_add_rcu(&c0->next_chunk, &pool->chunks)",
                            "avail": "★ 4 MB (4,096 KB 空闲)",
                            "phys_addr": "0x8000_0000 [4 MB]",
                            "start_addr": "0xffff_0000_0010_0000",
                            "end_addr": "0xffff_0000_004f_ffff",
                            "bits": "★ Chunk#0 专属 1,024 bit (前 8 bit 全 0)"
                          }
                        }
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            }
          },
          {
            "label": "3/6 L856 loop#1加Chunk1",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "focusBay": "genpool",
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "funcKey": "genalloc_c:gen_pool_add_owner",
            "hl": [
              188,
              192,
              196,
              197,
              200,
              203
            ],
            "note": "循环第 2 圈！再次 gen_pool_add_virt() 挂入不连续 Chunk #1（VA 0xffff_0000_0080_0000 ~ 0xffff_0000_00bf_ffff [4 MB] · PA 0x8200_0000 [4 MB]），中间 0xffff_0000_0050_0000 ~ 0xffff_0000_007f_ffff [3 MB] 为空洞！",
            "modelState": {
              "genpool": {
                "mode": "genpool",
                "multiChunkView": true,
                "hdrLabel": "GenPoolMemory3D (add×2 → C0 ⇄ C1 · 总 8 MB)",
                "order": 12,
                "pageKB": 4,
                "algo": "first_fit",
                "windowLabel": "每块1,024b · 视窗仅前8b [32 KB]",
                "lit": "chunk",
                "chunks": [
                  {
                    "name": "Chunk #0",
                    "addr": "0xffff_0000_0010_0000",
                    "endAddr": "0xffff_0000_004f_ffff",
                    "addrShort": "4 MB",
                    "sizeLabel": "4 MB",
                    "availLabel": "avail=4 MB",
                    "ddrCaption": "C0 ~0x004f_ffff [4 MB]",
                    "tlAddr": "0xffff_0000_0010_0000",
                    "holeAfter": {
                      "size": "3 MB",
                      "range": "0xffff_0000_0050_0000 ~ 0xffff_0000_007f_ffff",
                      "short": "◄ 空 3 MB ►"
                    },
                    "totalCells": 8,
                    "totalBits": 1024,
                    "cols": 4,
                    "active": false,
                    "usedRuns": []
                  },
                  {
                    "name": "★Chunk #1",
                    "addr": "0xffff_0000_0080_0000",
                    "endAddr": "0xffff_0000_00bf_ffff",
                    "addrShort": "4 MB空",
                    "sizeLabel": "4 MB",
                    "availLabel": "avail=4 MB",
                    "ddrCaption": "C1 ~0x00bf_ffff [4 MB]",
                    "tlAddr": "0xffff_0000_0080_0000",
                    "totalCells": 8,
                    "totalBits": 1024,
                    "cols": 4,
                    "active": true,
                    "usedRuns": []
                  }
                ],
                "memStack": [
                  {
                    "range": "0xffff_0000_0080_0000 ~ 0xffff_0000_00bf_ffff",
                    "size": "4 MB",
                    "desc": "C1 (PA 0x8200_0000)",
                    "pill": "🔵 FREE",
                    "edge": "top"
                  },
                  {
                    "range": "0xffff_0000_0050_0000 ~ 0xffff_0000_007f_ffff",
                    "size": "3 MB",
                    "desc": "隔离空洞",
                    "pill": "🔴 HOLE",
                    "edge": ""
                  },
                  {
                    "range": "0xffff_0000_0010_0000 ~ 0xffff_0000_004f_ffff",
                    "size": "4 MB",
                    "desc": "C0 (PA 0x8000_0000)",
                    "pill": "🔵 FREE",
                    "edge": "bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gen_pool",
                  "highlightFields": [
                    "chunks",
                    "min_alloc_order",
                    "algo"
                  ],
                  "overrides": {
                    "chunks": "2 块头插: ★C1 ⇄ C0 (各持独立 size/bits[])",
                    "min_alloc_order": "12 (池级固定 4 KB/bit · C0/C1共此order)",
                    "algo": "gen_pool_first_fit"
                  },
                  "runtimeDeps": {
                    "chunks": {
                      "structId": "gen_pool_chunk",
                      "badge": "3/6→Chunk#1",
                      "highlightFields": [
                        "next_chunk",
                        "avail",
                        "phys_addr",
                        "start_addr",
                        "end_addr",
                        "bits"
                      ],
                      "overrides": {
                        "next_chunk": "★ L203 插入链表: C1 ⇄ C0 ⇄ head",
                        "avail": "★ 4 MB (4,096 KB 空闲)",
                        "phys_addr": "0x8200_0000 (≠C0 隔 3 MB)",
                        "start_addr": "0xffff_0000_0080_0000",
                        "end_addr": "0xffff_0000_00bf_ffff",
                        "bits": "★ Chunk#1 独立 1,024 bit (前 8 bit 全 0)"
                      },
                      "isListHead": true,
                      "headName": "pool->chunks",
                      "listNodes": [
                        {
                          "nodeName": "★Chunk#1",
                          "lit": true,
                          "badge": "3/6→Chunk#1 [头插]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "phys_addr",
                            "start_addr",
                            "end_addr",
                            "bits"
                          ],
                          "overrides": {
                            "next_chunk": "★ L203 头插: prev=head · next=C0",
                            "avail": "★ 4 MB (4,096 KB 空闲)",
                            "phys_addr": "0x8200_0000 (≠C0 隔 3 MB)",
                            "start_addr": "0xffff_0000_0080_0000",
                            "end_addr": "0xffff_0000_00bf_ffff",
                            "bits": "★ Chunk#1 独立 1,024 bit (前 8 bit 全 0)"
                          }
                        },
                        {
                          "nodeName": "Chunk#0",
                          "lit": false,
                          "badge": "2/6→Chunk#0",
                          "highlightFields": [
                            "next_chunk",
                            "phys_addr",
                            "start_addr",
                            "end_addr"
                          ],
                          "overrides": {
                            "next_chunk": "prev=C1 · next=&pool->chunks (环回)",
                            "avail": "4 MB (4,096 KB 空闲)",
                            "phys_addr": "0x8000_0000 [4 MB]",
                            "start_addr": "0xffff_0000_0010_0000",
                            "end_addr": "0xffff_0000_004f_ffff",
                            "bits": "Chunk#0 独立 1,024 bit (前 8 bit 全 0)"
                          }
                        }
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            }
          },
          {
            "label": "4/6 L1084 满池扩Chunk2",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "focusBay": "genpool",
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "funcKey": "mmu_c:hl_mmu_hr_alloc_hop",
            "hl": [
              1071,
              1079,
              1084
            ],
            "note": "动态扩容！C0/C1 全满 (avail=0 B)，L1071 失败；L1084 现批 SZ_2M 建出 Chunk #2（VA 0xffff_0000_0140_0000 ~ 0xffff_0000_015f_ffff [2 MB] · PA 0xc400_0000 [2 MB]）！",
            "modelState": {
              "genpool": {
                "mode": "genpool",
                "multiChunkView": true,
                "hdrLabel": "GenPoolMemory3D (C0/C1全满 → L1084 扩 Chunk#2 [2 MB])",
                "order": 12,
                "pageKB": 4,
                "algo": "first_fit",
                "windowLabel": "order=12全池共享 · 同池块大小可不同(4M/4M/2M)",
                "lit": "chunk",
                "chunks": [
                  {
                    "name": "C0(满)",
                    "addr": "0xffff_0000_0010_0000",
                    "endAddr": "0xffff_0000_004f_ffff",
                    "addrShort": "满 0B",
                    "sizeLabel": "4 MB",
                    "availLabel": "avail=0 B",
                    "ddrCaption": "C0 ~0x004f_ffff\n[4 MB · 0 B满]",
                    "tlAddr": "0xffff_0000_0010_0000",
                    "holeAfter": {
                      "size": "3 MB",
                      "range": "0xffff_0000_0050_0000 ~ 0xffff_0000_007f_ffff",
                      "short": "◄ 空 3 MB ►"
                    },
                    "totalCells": 8,
                    "totalBits": 1024,
                    "cols": 4,
                    "full": true,
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 8,
                        "label": "全满 4 MB"
                      }
                    ]
                  },
                  {
                    "name": "C1(满)",
                    "addr": "0xffff_0000_0080_0000",
                    "endAddr": "0xffff_0000_00bf_ffff",
                    "addrShort": "满 0B",
                    "sizeLabel": "4 MB",
                    "availLabel": "avail=0 B",
                    "ddrCaption": "C1 ~0x00bf_ffff\n[4 MB · 0 B满]",
                    "tlAddr": "0xffff_0000_0080_0000",
                    "holeAfter": {
                      "size": "8 MB",
                      "range": "0xffff_0000_00c0_0000 ~ 0xffff_0000_013f_ffff",
                      "short": "◄ 空 8 MB ►"
                    },
                    "totalCells": 8,
                    "totalBits": 1024,
                    "cols": 4,
                    "full": true,
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 8,
                        "label": "全满 4 MB"
                      }
                    ]
                  },
                  {
                    "name": "★C2(新)",
                    "addr": "0xffff_0000_0140_0000",
                    "endAddr": "0xffff_0000_015f_ffff",
                    "addrShort": "2 MB空",
                    "sizeLabel": "2 MB",
                    "availLabel": "avail=2 MB",
                    "ddrCaption": "C2 ~0x015f_ffff\n[2 MB≠4 MB · order仍12]",
                    "tlAddr": "0xffff_0000_0140_0000",
                    "totalCells": 8,
                    "totalBits": 512,
                    "cols": 4,
                    "active": true,
                    "usedRuns": []
                  }
                ],
                "memStack": [
                  {
                    "range": "0xffff_0000_0140_0000 ~ 0xffff_0000_015f_ffff",
                    "size": "2 MB",
                    "desc": "C2新扩 (0xc400_0000)",
                    "pill": "🔵 FREE",
                    "edge": "top"
                  },
                  {
                    "range": "0xffff_0000_00c0_0000 ~ 0xffff_0000_013f_ffff",
                    "size": "8 MB",
                    "desc": "隔离空洞",
                    "pill": "🔴 HOLE",
                    "edge": ""
                  },
                  {
                    "range": "0xffff_0000_0080_0000 ~ 0xffff_0000_00bf_ffff",
                    "size": "4 MB",
                    "desc": "C1 (0x8200_0000)",
                    "pill": "🟢 ALLOCATED",
                    "edge": ""
                  },
                  {
                    "range": "0xffff_0000_0010_0000 ~ 0xffff_0000_004f_ffff",
                    "size": "4 MB",
                    "desc": "C0 (0x8000_0000)",
                    "pill": "🟢 ALLOCATED",
                    "edge": "bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gen_pool",
                  "highlightFields": [
                    "chunks",
                    "min_alloc_order",
                    "algo"
                  ],
                  "overrides": {
                    "chunks": "★ 3 块不等长: C2(2M) ⇄ C1(4M) ⇄ C0(4M)",
                    "min_alloc_order": "12 (C0/C1/C2 必须同 order=12，但块大小 4M≠2M!)",
                    "algo": "gen_pool_first_fit"
                  },
                  "runtimeDeps": {
                    "chunks": {
                      "structId": "gen_pool_chunk",
                      "badge": "4/6→Chunk#2",
                      "highlightFields": [
                        "next_chunk",
                        "avail",
                        "phys_addr",
                        "start_addr",
                        "end_addr",
                        "bits"
                      ],
                      "overrides": {
                        "next_chunk": "★ L1084 扩容入链: C2 ⇄ C1 ⇄ C0",
                        "avail": "★ 2 MB (2,048 KB 空闲，C0/C1=0 B)",
                        "phys_addr": "0xc400_0000 [2 MB 新扩物理块]",
                        "start_addr": "0xffff_0000_0140_0000",
                        "end_addr": "0xffff_0000_015f_ffff",
                        "bits": "★ Chunk#2 新建 512 bit (前 8 bit 全 0)"
                      },
                      "isListHead": true,
                      "headName": "pool->chunks",
                      "listNodes": [
                        {
                          "nodeName": "★Chunk#2",
                          "lit": true,
                          "badge": "4/6→Chunk#2 [头插]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "phys_addr",
                            "start_addr",
                            "end_addr",
                            "bits"
                          ],
                          "overrides": {
                            "next_chunk": "★ L1084 头插: prev=head · next=C1",
                            "avail": "★ 2 MB (2,048 KB 新扩≠C0/C1 4MB)",
                            "phys_addr": "0xc400_0000 [2 MB 新扩物理块]",
                            "start_addr": "0xffff_0000_0140_0000",
                            "end_addr": "0xffff_0000_015f_ffff",
                            "bits": "★ Chunk#2 新建 512 bit (前 8 bit 全 0)"
                          }
                        },
                        {
                          "nodeName": "Chunk#1(满)",
                          "lit": false,
                          "badge": "Chunk#1 [已满]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "phys_addr",
                            "start_addr",
                            "end_addr"
                          ],
                          "overrides": {
                            "next_chunk": "prev=C2 · next=C0",
                            "avail": "0 B (4 MB 全满 · 1,024 bit 全 1)",
                            "phys_addr": "0x8200_0000 [4 MB PA]",
                            "start_addr": "0xffff_0000_0080_0000",
                            "end_addr": "0xffff_0000_00bf_ffff",
                            "bits": "1,024 bit 全 1 已占"
                          }
                        },
                        {
                          "nodeName": "Chunk#0(满)",
                          "lit": false,
                          "badge": "Chunk#0 [已满]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "phys_addr",
                            "start_addr",
                            "end_addr"
                          ],
                          "overrides": {
                            "next_chunk": "prev=C1 · next=&pool->chunks (环回)",
                            "avail": "0 B (4 MB 全满 · 1,024 bit 全 1)",
                            "phys_addr": "0x8000_0000 [4 MB PA]",
                            "start_addr": "0xffff_0000_0010_0000",
                            "end_addr": "0xffff_0000_004f_ffff",
                            "bits": "1,024 bit 全 1 已占"
                          }
                        }
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            }
          },
          {
            "label": "5/6 L297 跨链表alloc",
            "activeNodeIdx": 3,
            "activeEdgeIdx": 2,
            "focusBay": "genpool",
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "funcKey": "genalloc_c:gen_pool_alloc_algo_owner",
            "hl": [
              297,
              298,
              304,
              308,
              316,
              318
            ],
            "note": "L297 遍历 chunks：L298 跳过 C0/C1 (avail=0 B)，从 C2 切出 8 KB (0xffff_0000_0140_0000 ~ _0140_1fff)，C2 avail 剩 2,040 KB！",
            "modelState": {
              "genpool": {
                "mode": "genpool",
                "multiChunkView": true,
                "hdrLabel": "GenPoolMemory3D (跳过 C0/C1 → C2 切 8 KB · 剩 2,040 KB)",
                "order": 12,
                "pageKB": 4,
                "algo": "first_fit",
                "windowLabel": "order=12全池共享 · 同池块大小可不同(4M/4M/2M)",
                "lit": "alloc",
                "chunks": [
                  {
                    "name": "C0(跳过)",
                    "addr": "0xffff_0000_0010_0000",
                    "endAddr": "0xffff_0000_004f_ffff",
                    "addrShort": "满 0B",
                    "sizeLabel": "4 MB",
                    "availLabel": "avail=0 B",
                    "ddrCaption": "C0 ~0x004f_ffff\n[满 4 MB · 跳过]",
                    "tlAddr": "0xffff_0000_0010_0000",
                    "holeAfter": {
                      "size": "3 MB",
                      "range": "0xffff_0000_0050_0000 ~ 0xffff_0000_007f_ffff",
                      "short": "◄ 空 3 MB ►"
                    },
                    "totalCells": 8,
                    "totalBits": 1024,
                    "cols": 4,
                    "full": true,
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 8,
                        "label": "全满 4 MB"
                      }
                    ]
                  },
                  {
                    "name": "C1(跳过)",
                    "addr": "0xffff_0000_0080_0000",
                    "endAddr": "0xffff_0000_00bf_ffff",
                    "addrShort": "满 0B",
                    "sizeLabel": "4 MB",
                    "availLabel": "avail=0 B",
                    "ddrCaption": "C1 ~0x00bf_ffff\n[满 4 MB · 跳过]",
                    "tlAddr": "0xffff_0000_0080_0000",
                    "holeAfter": {
                      "size": "8 MB",
                      "range": "0xffff_0000_00c0_0000 ~ 0xffff_0000_013f_ffff",
                      "short": "◄ 空 8 MB ►"
                    },
                    "totalCells": 8,
                    "totalBits": 1024,
                    "cols": 4,
                    "full": true,
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 8,
                        "label": "全满 4 MB"
                      }
                    ]
                  },
                  {
                    "name": "★C2(命中)",
                    "addr": "0xffff_0000_0140_0000",
                    "endAddr": "0xffff_0000_015f_ffff",
                    "addrShort": "余 2,040 KB",
                    "sizeLabel": "2 MB",
                    "availLabel": "2,040 KB",
                    "ddrCaption": "C2 ★切 8 KB\n(剩 2,040 KB)",
                    "tlAddr": "0xffff_0000_0140_0000",
                    "totalCells": 8,
                    "totalBits": 512,
                    "cols": 4,
                    "active": true,
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 2,
                        "lit": true,
                        "label": "★8 KB"
                      }
                    ]
                  }
                ],
                "memStack": [
                  {
                    "range": "0xffff_0000_0140_0000 ~ 0xffff_0000_015f_ffff",
                    "size": "2 MB",
                    "desc": "C2: 8 KB占/2,040 KB空",
                    "pill": "🟣 SUB_SLICED",
                    "edge": "top"
                  },
                  {
                    "range": "0xffff_0000_00c0_0000 ~ 0xffff_0000_013f_ffff",
                    "size": "8 MB",
                    "desc": "隔离空洞",
                    "pill": "🔴 HOLE",
                    "edge": ""
                  },
                  {
                    "range": "0xffff_0000_0080_0000 ~ 0xffff_0000_00bf_ffff",
                    "size": "4 MB",
                    "desc": "C1 (0 B)",
                    "pill": "🟢 ALLOCATED",
                    "edge": ""
                  },
                  {
                    "range": "0xffff_0000_0010_0000 ~ 0xffff_0000_004f_ffff",
                    "size": "4 MB",
                    "desc": "C0 (0 B)",
                    "pill": "🟢 ALLOCATED",
                    "edge": "bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gen_pool",
                  "highlightFields": [
                    "chunks",
                    "algo",
                    "min_alloc_order"
                  ],
                  "overrides": {
                    "chunks": "★ 3 块不等长: C2(2M) ⇄ C1(4M) ⇄ C0(4M)",
                    "min_alloc_order": "12 (C0/C1/C2 必须同 order=12，但块大小 4M≠2M!)",
                    "algo": "★ L304 扫 C2->bits[] 返回 0xffff_0000_0140_0000"
                  },
                  "runtimeDeps": {
                    "chunks": {
                      "structId": "gen_pool_chunk",
                      "badge": "5/6命中Chunk#2",
                      "highlightFields": [
                        "next_chunk",
                        "avail",
                        "phys_addr",
                        "start_addr",
                        "bits"
                      ],
                      "overrides": {
                        "next_chunk": "★ C2 ⇄ C1 ⇄ C0 (alloc 跳过满块直接命中 C2)",
                        "avail": "★ 2,040 KB (2,048 KB - 8 KB = 剩 510 bit)",
                        "phys_addr": "0xc400_0000 [C2 2 MB 基址]",
                        "start_addr": "0xffff_0000_0140_0000 (命中偏移 +0 B)",
                        "end_addr": "0xffff_0000_015f_ffff",
                        "bits": "★ L304 bitmap_set_ll 置位 bits[0..1]=1"
                      },
                      "isListHead": true,
                      "headName": "pool->chunks",
                      "listNodes": [
                        {
                          "nodeName": "★Chunk#2",
                          "lit": true,
                          "badge": "5/6命中Chunk#2",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "phys_addr",
                            "start_addr",
                            "bits"
                          ],
                          "overrides": {
                            "next_chunk": "★ prev=head · next=C1 (头节点直中)",
                            "avail": "★ 2,040 KB (2,048 KB - 8 KB = 剩 510 bit)",
                            "phys_addr": "0xc400_0000 [C2 2 MB 基址]",
                            "start_addr": "0xffff_0000_0140_0000 (命中偏移 +0 B)",
                            "end_addr": "0xffff_0000_015f_ffff",
                            "bits": "★ L304 bitmap_set_ll 置位 bits[0..1]=1"
                          }
                        },
                        {
                          "nodeName": "Chunk#1(满)",
                          "lit": false,
                          "badge": "Chunk#1 [已满]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "phys_addr",
                            "start_addr",
                            "end_addr"
                          ],
                          "overrides": {
                            "next_chunk": "prev=C2 · next=C0",
                            "avail": "0 B (4 MB 全满 · 1,024 bit 全 1)",
                            "phys_addr": "0x8200_0000 [4 MB PA]",
                            "start_addr": "0xffff_0000_0080_0000",
                            "end_addr": "0xffff_0000_00bf_ffff",
                            "bits": "1,024 bit 全 1 已占"
                          }
                        },
                        {
                          "nodeName": "Chunk#0(满)",
                          "lit": false,
                          "badge": "Chunk#0 [已满]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "phys_addr",
                            "start_addr",
                            "end_addr"
                          ],
                          "overrides": {
                            "next_chunk": "prev=C1 · next=&pool->chunks (环回)",
                            "avail": "0 B (4 MB 全满 · 1,024 bit 全 1)",
                            "phys_addr": "0x8000_0000 [4 MB PA]",
                            "start_addr": "0xffff_0000_0010_0000",
                            "end_addr": "0xffff_0000_004f_ffff",
                            "bits": "1,024 bit 全 1 已占"
                          }
                        }
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            }
          },
          {
            "label": "6/6 L503 按址落区free",
            "activeNodeIdx": 3,
            "activeEdgeIdx": 2,
            "focusBay": "genpool",
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "funcKey": "genalloc_c:gen_pool_free_owner",
            "hl": [
              503,
              504,
              506,
              507,
              510
            ],
            "note": "释放 0xffff_0000_0010_0000 (8 KB)：L504 比对范围命中 C0 (0xffff_0000_0010_0000 ~ 0xffff_0000_004f_ffff)，清 C0->bits[0..1]=0，C0 avail: 0 B → 8 KB！",
            "modelState": {
              "genpool": {
                "mode": "genpool",
                "multiChunkView": true,
                "hdrLabel": "GenPoolMemory3D (命中 C0 清 bits[0..1] → avail=8 KB)",
                "order": 12,
                "pageKB": 4,
                "algo": "first_fit",
                "windowLabel": "order=12全池共享 · 同池块大小可不同(4M/4M/2M)",
                "lit": "free",
                "chunks": [
                  {
                    "name": "★C0(中)",
                    "addr": "0xffff_0000_0010_0000",
                    "endAddr": "0xffff_0000_004f_ffff",
                    "addrShort": "占4088K",
                    "sizeLabel": "4 MB",
                    "availLabel": "还8 KB",
                    "ddrCaption": "C0 ★还 8 KB\n(avail=8 KB)",
                    "tlAddr": "0xffff_0000_0010_0000",
                    "holeAfter": {
                      "size": "3 MB",
                      "range": "0xffff_0000_0050_0000 ~ 0xffff_0000_007f_ffff",
                      "short": "◄ 空 3 MB ►"
                    },
                    "totalCells": 8,
                    "totalBits": 1024,
                    "tailOccupied": true,
                    "cols": 4,
                    "active": true,
                    "state": "freed",
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 2,
                        "lit": true,
                        "kind": "freed",
                        "label": "还8K"
                      },
                      {
                        "start": 2,
                        "len": 6,
                        "label": "24K占"
                      }
                    ]
                  },
                  {
                    "name": "C1(未动)",
                    "addr": "0xffff_0000_0080_0000",
                    "endAddr": "0xffff_0000_00bf_ffff",
                    "addrShort": "满 0B",
                    "sizeLabel": "4 MB",
                    "availLabel": "avail=0 B",
                    "ddrCaption": "C1 ~0x00bf_ffff\n[未动 · 0 B]",
                    "tlAddr": "0xffff_0000_0080_0000",
                    "holeAfter": {
                      "size": "8 MB",
                      "range": "0xffff_0000_00c0_0000 ~ 0xffff_0000_013f_ffff",
                      "short": "◄ 空 8 MB ►"
                    },
                    "totalCells": 8,
                    "totalBits": 1024,
                    "cols": 4,
                    "full": true,
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 8,
                        "label": "全满 4 MB"
                      }
                    ]
                  },
                  {
                    "name": "C2(未动)",
                    "addr": "0xffff_0000_0140_0000",
                    "endAddr": "0xffff_0000_015f_ffff",
                    "addrShort": "余2,040K",
                    "sizeLabel": "2 MB",
                    "availLabel": "2,040 KB",
                    "ddrCaption": "C2 留 8 KB 占\n(余 2,040 KB)",
                    "tlAddr": "0xffff_0000_0140_0000",
                    "totalCells": 8,
                    "totalBits": 512,
                    "cols": 4,
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 2,
                        "lit": false,
                        "label": "8 KB"
                      }
                    ]
                  }
                ],
                "memStack": [
                  {
                    "range": "0xffff_0000_0140_0000 ~ 0xffff_0000_015f_ffff",
                    "size": "2 MB",
                    "desc": "C2 8K占 (PA 0xc400_0000)",
                    "pill": "🟣 SUB_SLICED",
                    "edge": "top"
                  },
                  {
                    "range": "0xffff_0000_00c0_0000 ~ 0xffff_0000_013f_ffff",
                    "size": "8 MB",
                    "desc": "隔离空洞",
                    "pill": "🔴 HOLE",
                    "edge": ""
                  },
                  {
                    "range": "0xffff_0000_0080_0000 ~ 0xffff_0000_00bf_ffff",
                    "size": "4 MB",
                    "desc": "C1 满 (PA 0x8200_0000)",
                    "pill": "🟢 ALLOCATED",
                    "edge": ""
                  },
                  {
                    "range": "0xffff_0000_0010_0000 ~ 0xffff_0000_004f_ffff",
                    "size": "4 MB",
                    "desc": "C0 还8K (PA 0x8000_0000)",
                    "pill": "🟣 SUB_SLICED",
                    "edge": "bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gen_pool",
                  "highlightFields": [
                    "chunks",
                    "min_alloc_order",
                    "algo"
                  ],
                  "overrides": {
                    "chunks": "★ 3 块不等长: C2(2M) ⇄ C1(4M) ⇄ C0(4M)",
                    "min_alloc_order": "12 (C0/C1/C2 必须同 order=12，但块大小 4M≠2M!)",
                    "algo": "gen_pool_first_fit"
                  },
                  "runtimeDeps": {
                    "chunks": {
                      "structId": "gen_pool_chunk",
                      "badge": "6/6归还Chunk#0",
                      "highlightFields": [
                        "phys_addr",
                        "start_addr",
                        "end_addr",
                        "avail",
                        "bits"
                      ],
                      "overrides": {
                        "phys_addr": "★ 0x8000_0000 [C0: 4 MB PA起点]",
                        "start_addr": "★ 0xffff_0000_0010_0000 (命中 C0)",
                        "end_addr": "★ <= 0xffff_0000_004f_ffff (属 Chunk#0)",
                        "avail": "★ L510 0 B → 8 KB (4,088 KB仍占)",
                        "bits": "★ L507 bitmap_clear_ll 清 bits[0..1]=0"
                      },
                      "isListHead": true,
                      "headName": "pool->chunks",
                      "listNodes": [
                        {
                          "nodeName": "Chunk#2",
                          "lit": false,
                          "badge": "Chunk#2 [未中]",
                          "highlightFields": [
                            "next_chunk",
                            "phys_addr",
                            "start_addr",
                            "end_addr"
                          ],
                          "overrides": {
                            "next_chunk": "prev=head · next=C1 (addr∉C2 跳过)",
                            "avail": "2,040 KB (留 8 KB 占)",
                            "phys_addr": "0xc400_0000 [C2 2 MB PA]",
                            "start_addr": "0xffff_0000_0140_0000",
                            "end_addr": "0xffff_0000_015f_ffff",
                            "bits": "bits[0..1]=1 (未动)"
                          }
                        },
                        {
                          "nodeName": "Chunk#1(满)",
                          "lit": false,
                          "badge": "Chunk#1 [未中]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "phys_addr",
                            "start_addr",
                            "end_addr"
                          ],
                          "overrides": {
                            "next_chunk": "prev=C2 · next=C0 (addr∉C1 跳过)",
                            "avail": "0 B (4 MB 全满 · 1,024 bit 全 1)",
                            "phys_addr": "0x8200_0000 [4 MB PA]",
                            "start_addr": "0xffff_0000_0080_0000",
                            "end_addr": "0xffff_0000_00bf_ffff",
                            "bits": "1,024 bit 全 1 已占"
                          }
                        },
                        {
                          "nodeName": "★Chunk#0",
                          "lit": true,
                          "badge": "6/6归还Chunk#0",
                          "highlightFields": [
                            "phys_addr",
                            "start_addr",
                            "end_addr",
                            "avail",
                            "bits"
                          ],
                          "overrides": {
                            "next_chunk": "★ prev=C1 · next=&pool->chunks (addr落区命中!)",
                            "phys_addr": "★ 0x8000_0000 [C0: 4 MB PA起点]",
                            "start_addr": "★ 0xffff_0000_0010_0000 (命中 C0)",
                            "end_addr": "★ <= 0xffff_0000_004f_ffff (属 Chunk#0)",
                            "avail": "★ L510 0 B → 8 KB (4,088 KB仍占)",
                            "bits": "★ L507 bitmap_clear_ll 清 bits[0..1]=0"
                          }
                        }
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "cxgb4_res_c",
    "path": "drivers/infiniband/hw/cxgb4/resource.c",
    "shortName": "cxgb4/resource.c [多Pool·多Chunk]",
    "obj": "cxgb4.o",
    "prov": "upstream",
    "summary": "【🐧 Linux 真驱动 1驱动×3Pool×多Chunk】device.c:856-866 c4iw_rdev_open() 为同一硬件连建 pbl_pool(256B/b)、rqt_pool(1KB/b)、ocqp_pool(4KB/b) 3座独立池：跨池 order 可不同；同池共用同一 order，但因 resource.c chunk>>=1 折半重试，同池 chunk 大小允许不等 (如 2KB+1KB)！",
    "outline": [
      {
        "fn": "c4iw_rdev_open",
        "line": 784,
        "chainId": "ch_cxgb4_multipool",
        "beatIdx": 0,
        "kind": "root"
      },
      {
        "fn": "c4iw_pblpool_create",
        "line": 300,
        "chainId": "ch_cxgb4_multipool",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "c4iw_rqtpool_create",
        "line": 382,
        "chainId": "ch_cxgb4_multipool",
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "c4iw_pblpool_alloc",
        "line": 265,
        "chainId": "ch_cxgb4_multipool",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "c4iw_rqtpool_alloc",
        "line": 344,
        "chainId": "ch_cxgb4_multipool",
        "beatIdx": 4,
        "kind": "hop"
      },
      {
        "fn": "c4iw_pblpool_free",
        "line": 290,
        "chainId": "ch_cxgb4_multipool",
        "beatIdx": 5,
        "kind": "hop"
      },
      {
        "fn": "c4iw_ocqp_pool_create",
        "line": 481,
        "chainId": "ch_cxgb4_multipool",
        "beatIdx": 6,
        "kind": "hop"
      }
    ],
    "chains": {
      "ch_cxgb4_multipool": {
        "id": "ch_cxgb4_multipool",
        "title": "1驱动3Pool × 可不等长多Chunk: pbl(256B/b:2K+1K) + rqt(1K/b:8K+8K) + ocqp(4K/b:16K)",
        "mounts": [
          "genpool",
          "struct",
          "shell"
        ],
        "mountNames": [
          "GenPoolMemory3D (多Pool × 多Chunk 物理内存栈)",
          "StructTower3D (c4iw_rdev / gen_pool / chunk)",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "A: c4iw_pblpool_create (L304)",
            "funcKey": "cxgb4_res_c:c4iw_pblpool_create",
            "line": "resource.c:300-310",
            "sub": "建池#0 (2^8=256B/b)",
            "params": [
              {
                "name": "rdev",
                "type": "struct c4iw_rdev *",
                "val": "&cdev->rdev (多Pool宿主)",
                "structId": "c4iw_rdev"
              },
              {
                "name": "MIN_PBL_SHIFT",
                "type": "int",
                "val": "8 (2^8 = 256 B/bit)"
              }
            ]
          },
          {
            "fn": "B: while add PBL_C0 ⇄ PBL_C1",
            "funcKey": "cxgb4_res_c:c4iw_pblpool_create",
            "line": "resource.c:312-328",
            "sub": "chunk>>=1 折半挂 2K+1K",
            "params": [
              {
                "name": "pbl_start",
                "type": "unsigned",
                "val": "0x1000_0000(2K) / 0x1000_2000(1K)"
              },
              {
                "name": "pbl_chunk",
                "type": "unsigned",
                "val": "2 KB(8b) + 折半 1 KB(4b)"
              }
            ]
          },
          {
            "fn": "C: c4iw_rqtpool_create + RQT_C0/C1",
            "funcKey": "cxgb4_res_c:c4iw_rqtpool_create",
            "line": "resource.c:382-419",
            "sub": "建池#1 (2^10=1KB/b) + 2块",
            "params": [
              {
                "name": "MIN_RQT_SHIFT",
                "type": "int",
                "val": "10 (2^10 = 1 KB/bit)"
              },
              {
                "name": "rqt_chunk",
                "type": "unsigned",
                "val": "8 KB (8 bit × 1 KB)"
              }
            ]
          },
          {
            "fn": "D: c4iw_pblpool_alloc(2KB + 512B)",
            "funcKey": "cxgb4_res_c:c4iw_pblpool_alloc",
            "line": "resource.c:265-279",
            "sub": "只占 Pool#0 C0→C1",
            "params": [
              {
                "name": "rdev->pbl_pool",
                "type": "struct gen_pool *",
                "val": "Pool#0 (256 B/bit)",
                "structId": "gen_pool"
              },
              {
                "name": "size",
                "type": "int",
                "val": "2,048 B(填C0) + 512 B(中C1)"
              }
            ]
          },
          {
            "fn": "E: c4iw_rqtpool_alloc(32 -> 2KB)",
            "funcKey": "cxgb4_res_c:c4iw_rqtpool_alloc",
            "line": "resource.c:344-361",
            "sub": "只占 Pool#1 RQT_C0",
            "params": [
              {
                "name": "rdev->rqt_pool",
                "type": "struct gen_pool *",
                "val": "Pool#1 (1 KB/bit)",
                "structId": "gen_pool"
              },
              {
                "name": "size << 6",
                "type": "int",
                "val": "32<<6 = 2,048 B (2 KB / 2 bit)"
              }
            ]
          },
          {
            "fn": "F: c4iw_pblpool_free(PBL_C0, 512B)",
            "funcKey": "cxgb4_res_c:c4iw_pblpool_free",
            "line": "resource.c:290-298",
            "sub": "按址命中 PBL_C0 清 2 bit",
            "params": [
              {
                "name": "addr",
                "type": "u32",
                "val": "0x1000_0000 (属 PBL_C0)"
              },
              {
                "name": "size",
                "type": "int",
                "val": "512 B (2 bit @ 256 B/bit)"
              }
            ]
          },
          {
            "fn": "G: c4iw_ocqp_pool_create (L485)",
            "funcKey": "cxgb4_res_c:c4iw_ocqp_pool_create",
            "line": "resource.c:481-511",
            "sub": "建第3池(order=12→4KB/b)单块16K",
            "params": [
              {
                "name": "rdev->ocqp_pool",
                "type": "struct gen_pool *",
                "val": "Pool#2 (order=12, 4 KB/bit)",
                "structId": "gen_pool"
              },
              {
                "name": "chunk",
                "type": "unsigned",
                "val": "16 KB (4 bit × 4 KB · 单段)"
              }
            ]
          }
        ],
        "beats": [
          {
            "label": "1/7 L304建空pbl_pool",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "focusBay": "struct",
            "mounts": [
              "struct",
              "shell"
            ],
            "funcKey": "cxgb4_res_c:c4iw_pblpool_create",
            "hl": [
              300,
              304,
              305
            ],
            "note": "c4iw_rdev_open(L856-866) 将依次建 3 池！本步先调 L304 gen_pool_create(MIN_PBL_SHIFT=8, -1) 创建 0 块空池 rdev->pbl_pool（order 固定为 8=256B/bit；此时 chunks=[]）。",
            "modelState": {
              "structs": [
                {
                  "structId": "c4iw_rdev",
                  "highlightFields": [
                    "pbl_pool",
                    "rqt_pool"
                  ],
                  "overrides": {
                    "pbl_pool": "★ L304 新建空 gen_pool (order=8, chunks=空)",
                    "rqt_pool": "NULL (尚未执行 c4iw_rqtpool_create)",
                    "ocqp_pool": "NULL (将于 L866 c4iw_ocqp_pool_create 建第 3 池 order=12)"
                  },
                  "runtimeDeps": {
                    "pbl_pool": {
                      "structId": "gen_pool",
                      "badge": "1/6→pbl_pool",
                      "highlightFields": [
                        "chunks",
                        "min_alloc_order"
                      ],
                      "overrides": {
                        "chunks": "★ LIST_HEAD_INIT (0 块空池 · 可挂 0/1/N 块)",
                        "min_alloc_order": "★ 8 (池级属性: 同池共用 256B/b，跨池可异)"
                      }
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/infiniband/uverbs0 [231:192]"
                ],
                "sys": [
                  "/sys/class/infiniband/cxgb4_0"
                ],
                "proc": [
                  "/proc/devices: 231 infiniband"
                ]
              }
            }
          },
          {
            "label": "2/7 L322折半加PBL(2K+1K)",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "focusBay": "genpool",
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "funcKey": "cxgb4_res_c:c4iw_pblpool_create",
            "hl": [
              312,
              313,
              314,
              322,
              326
            ],
            "note": "while 循环挂载不等长多 Chunk！L314 先挂 PBL_C0 (2 KB · 8 bit)；遇 vzalloc 失败 L322 pbl_chunk>>=1 折半重试，挂入 PBL_C1 (1 KB · 4 bit)！同池共用 order=8，块大小可不同！",
            "modelState": {
              "genpool": {
                "mode": "multipool",
                "hdrLabel": "GenPoolMemory3D (Pool#0 pbl_pool · 不等长 2KB+1KB [order=8])",
                "pools": [
                  {
                    "poolId": "pbl_pool",
                    "title": "Pool #0 · rdev->pbl_pool",
                    "order": 8,
                    "unitLabel": "256 B/bit",
                    "algo": "first_fit",
                    "windowLabel": "同池不等长 2K(8b)+1K(4b)",
                    "accent": "emerald",
                    "lit": "chunk",
                    "chunks": [
                      {
                        "name": "PBL_C0(2K)",
                        "addr": "0x1000_0000",
                        "endAddr": "0x1000_07ff",
                        "tlAddr": "0x1000_0000",
                        "holeAfter": {
                          "size": "6 KB",
                          "range": "0x1000_0800 ~ 0x1000_1fff",
                          "short": "◄ 空 6 KB ►"
                        },
                        "addrShort": "2 KB空",
                        "sizeLabel": "2 KB",
                        "availLabel": "avail=2 KB",
                        "ddrCaption": "PBL_C0 ~0x1000_07ff\n[2 KB · 8b]",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "active": true,
                        "usedRuns": []
                      },
                      {
                        "name": "PBL_C1(1K·折半)",
                        "addr": "0x1000_2000",
                        "endAddr": "0x1000_23ff",
                        "tlAddr": "0x1000_2000",
                        "addrShort": "1 KB空",
                        "sizeLabel": "1 KB",
                        "availLabel": "1 KB(折半)",
                        "ddrCaption": "PBL_C1 ~0x1000_23ff\n[1 KB · chunk>>=1]",
                        "totalCells": 4,
                        "totalBits": 4,
                        "cols": 4,
                        "active": false,
                        "usedRuns": []
                      }
                    ]
                  }
                ],
                "memStack": [
                  {
                    "range": "0x1000_2000 ~ 0x1000_23ff",
                    "size": "1 KB",
                    "desc": "PBL_C1 (L322 chunk>>=1 折半 ≠ C0 2KB)",
                    "pill": "🔵 FREE",
                    "edge": "top"
                  },
                  {
                    "range": "0x1000_0800 ~ 0x1000_1fff",
                    "size": "6 KB",
                    "desc": "硬件段间空洞",
                    "pill": "🔴 HOLE",
                    "edge": ""
                  },
                  {
                    "range": "0x1000_0000 ~ 0x1000_07ff",
                    "size": "2 KB",
                    "desc": "PBL_C0 (order=8 → 8 bit)",
                    "pill": "🔵 FREE",
                    "edge": "bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gen_pool",
                  "highlightFields": [
                    "chunks",
                    "min_alloc_order",
                    "name"
                  ],
                  "overrides": {
                    "chunks": "★ pbl_pool: PBL_C1(1KB) ⇄ PBL_C0(2KB) (不等长!)",
                    "min_alloc_order": "8 (1 bit = 256 B · C0用8b, C1用4b)",
                    "name": "\"pbl_pool\" (Pool #0)"
                  },
                  "runtimeDeps": {
                    "chunks": {
                      "structId": "gen_pool_chunk",
                      "badge": "2/6→PBL_C1",
                      "highlightFields": [
                        "next_chunk",
                        "avail",
                        "start_addr",
                        "end_addr",
                        "bits"
                      ],
                      "overrides": {
                        "next_chunk": "★ L322 chunk>>=1 折半头插: next=PBL_C0",
                        "avail": "★ 1 KB (4 bit × 256 B ≠ PBL_C0 2 KB!)",
                        "phys_addr": "0x1000_2000",
                        "start_addr": "0x1000_2000",
                        "end_addr": "0x1000_23ff",
                        "bits": "★ 仅 4 bit (size=1KB >> order=8，无chunk独立order)"
                      },
                      "isListHead": true,
                      "headName": "pbl_pool->chunks",
                      "listNodes": [
                        {
                          "nodeName": "★PBL_C1(1K)",
                          "lit": true,
                          "badge": "L322折半→1KB",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "phys_addr",
                            "start_addr",
                            "end_addr",
                            "bits"
                          ],
                          "overrides": {
                            "next_chunk": "★ L322 chunk>>=1 折半头插: next=PBL_C0",
                            "avail": "★ 1 KB (4 bit × 256 B ≠ PBL_C0 2 KB!)",
                            "phys_addr": "0x1000_2000",
                            "start_addr": "0x1000_2000",
                            "end_addr": "0x1000_23ff",
                            "bits": "★ 仅 4 bit (size=1KB >> order=8，无chunk独立order)"
                          }
                        },
                        {
                          "nodeName": "PBL_C0(2K)",
                          "lit": false,
                          "badge": "PBL_C0 [2KB]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "phys_addr",
                            "start_addr",
                            "end_addr"
                          ],
                          "overrides": {
                            "next_chunk": "prev=PBL_C1 · next=&pbl_pool->chunks",
                            "avail": "2 KB (8 bit × 256 B)",
                            "phys_addr": "0x1000_0000",
                            "start_addr": "0x1000_0000",
                            "end_addr": "0x1000_07ff",
                            "bits": "8 bit (size=2KB >> order=8)"
                          }
                        }
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/infiniband/uverbs0 [231:192]"
                ],
                "sys": [
                  "/sys/class/infiniband/cxgb4_0"
                ],
                "proc": [
                  "/proc/devices: 231 infiniband"
                ]
              }
            }
          },
          {
            "label": "3/7 L387加rqt_pool(8K+8K)",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "focusBay": "genpool",
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "funcKey": "cxgb4_res_c:c4iw_rqtpool_create",
            "hl": [
              387,
              398,
              402,
              404,
              416
            ],
            "note": "建第 2 池 rdev->rqt_pool(order=10→1KB/b ≠ pbl的8)! 同设备两池 order 不同：pbl_pool(256B/b) 内含 2K+1K 不等长块；rqt_pool(1KB/b) 挂 8K+8K 等长双块。(第3池 ocqp_pool 见步7)",
            "modelState": {
              "genpool": {
                "mode": "multipool",
                "hdrLabel": "GenPoolMemory3D (跨池不同order: pbl[8]=2K+1K · rqt[10]=8K+8K)",
                "pools": [
                  {
                    "poolId": "pbl_pool",
                    "title": "Pool #0 · rdev->pbl_pool",
                    "order": 8,
                    "unitLabel": "256 B/bit",
                    "algo": "first_fit",
                    "windowLabel": "同池不等长 2K(8b)+1K(4b)",
                    "accent": "emerald",
                    "lit": "chunk",
                    "chunks": [
                      {
                        "name": "PBL_C0(2K)",
                        "addr": "0x1000_0000",
                        "endAddr": "0x1000_07ff",
                        "tlAddr": "0x1000_0000",
                        "holeAfter": {
                          "size": "6 KB",
                          "range": "0x1000_0800 ~ 0x1000_1fff",
                          "short": "◄ 空 6 KB ►"
                        },
                        "addrShort": "2 KB空",
                        "sizeLabel": "2 KB",
                        "availLabel": "avail=2 KB",
                        "ddrCaption": "PBL_C0 ~0x1000_07ff\n[2 KB · 8b]",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "active": false,
                        "usedRuns": []
                      },
                      {
                        "name": "PBL_C1(1K·折半)",
                        "addr": "0x1000_2000",
                        "endAddr": "0x1000_23ff",
                        "tlAddr": "0x1000_2000",
                        "addrShort": "1 KB空",
                        "sizeLabel": "1 KB",
                        "availLabel": "1 KB(折半)",
                        "ddrCaption": "PBL_C1 ~0x1000_23ff\n[1 KB · chunk>>=1]",
                        "totalCells": 4,
                        "totalBits": 4,
                        "cols": 4,
                        "active": false,
                        "usedRuns": []
                      }
                    ]
                  },
                  {
                    "poolId": "rqt_pool",
                    "title": "Pool #1 · rdev->rqt_pool",
                    "order": 10,
                    "unitLabel": "1 KB/bit",
                    "algo": "first_fit",
                    "windowLabel": "8 bit = 8 KB (等长双块)",
                    "accent": "amber",
                    "lit": "chunk",
                    "chunks": [
                      {
                        "name": "RQT_C0",
                        "addr": "0x2000_0000",
                        "endAddr": "0x2000_1fff",
                        "tlAddr": "0x2000_0000",
                        "holeAfter": {
                          "size": "8 KB",
                          "range": "0x2000_2000 ~ 0x2000_3fff",
                          "short": "◄ 空 8 KB ►"
                        },
                        "addrShort": "8 KB空",
                        "sizeLabel": "8 KB",
                        "availLabel": "avail=8 KB",
                        "ddrCaption": "RQT_C0 ~0x2000_1fff\n[8 KB · 8b]",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "active": true,
                        "usedRuns": []
                      },
                      {
                        "name": "RQT_C1",
                        "addr": "0x2000_4000",
                        "endAddr": "0x2000_5fff",
                        "tlAddr": "0x2000_4000",
                        "addrShort": "8 KB空",
                        "sizeLabel": "8 KB",
                        "availLabel": "avail=8 KB",
                        "ddrCaption": "RQT_C1 ~0x2000_5fff\n[8 KB · 8b]",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "active": false,
                        "usedRuns": []
                      }
                    ]
                  }
                ],
                "memStack": [
                  {
                    "range": "0x2000_0000 ~ 0x2000_5fff",
                    "size": "16 KB (2块各8KB)",
                    "desc": "Pool#1 rqt_pool (order=10 → 1KB/bit)",
                    "pill": "🔵 FREE",
                    "edge": "top"
                  },
                  {
                    "range": "0x1000_2400 ~ 0x1fff_ffff",
                    "size": "~255 MB",
                    "desc": "两 Pool 间非同一区间",
                    "pill": "🔴 HOLE",
                    "edge": ""
                  },
                  {
                    "range": "0x1000_0000 ~ 0x1000_23ff",
                    "size": "3 KB (2K+1K不等)",
                    "desc": "Pool#0 pbl_pool (order=8 → 256B/bit)",
                    "pill": "🔵 FREE",
                    "edge": "bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "c4iw_rdev",
                  "highlightFields": [
                    "pbl_pool",
                    "rqt_pool"
                  ],
                  "overrides": {
                    "pbl_pool": "★ Pool#0: order=8 (256B/b), 2K+1K不等长 [3 KB]",
                    "rqt_pool": "★ Pool#1: order=10 (1KB/b ≠ pbl), 8K+8K等长 [16 KB]"
                  },
                  "runtimeDeps": {
                    "pbl_pool": {
                      "structId": "gen_pool",
                      "badge": "1/6→pbl_pool",
                      "highlightFields": [
                        "chunks",
                        "min_alloc_order"
                      ],
                      "overrides": {
                        "chunks": "★ PBL_C1(1K) ⇄ PBL_C0(2K) (同池不等长)",
                        "min_alloc_order": "★ 8 (256 B/bit · Pool #0 固定)"
                      },
                      "runtimeDeps": {
                        "chunks": {
                          "structId": "gen_pool_chunk",
                          "isListHead": true,
                          "headName": "pbl_pool->chunks",
                          "badge": "2块 [4 KB]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "start_addr",
                            "end_addr"
                          ],
                          "overrides": {
                            "next_chunk": "★ L322 chunk>>=1 折半头插: next=PBL_C0",
                            "avail": "★ 1 KB (4 bit × 256 B ≠ PBL_C0 2 KB!)",
                            "phys_addr": "0x1000_2000",
                            "start_addr": "0x1000_2000",
                            "end_addr": "0x1000_23ff",
                            "bits": "★ 仅 4 bit (size=1KB >> order=8，无chunk独立order)"
                          },
                          "listNodes": [
                            {
                              "nodeName": "★PBL_C1(1K)",
                              "lit": true,
                              "badge": "L322折半→1KB",
                              "highlightFields": [
                                "next_chunk",
                                "avail",
                                "phys_addr",
                                "start_addr",
                                "end_addr",
                                "bits"
                              ],
                              "overrides": {
                                "next_chunk": "★ L322 chunk>>=1 折半头插: next=PBL_C0",
                                "avail": "★ 1 KB (4 bit × 256 B ≠ PBL_C0 2 KB!)",
                                "phys_addr": "0x1000_2000",
                                "start_addr": "0x1000_2000",
                                "end_addr": "0x1000_23ff",
                                "bits": "★ 仅 4 bit (size=1KB >> order=8，无chunk独立order)"
                              }
                            },
                            {
                              "nodeName": "PBL_C0(2K)",
                              "lit": false,
                              "badge": "PBL_C0 [2KB]",
                              "highlightFields": [
                                "next_chunk",
                                "avail",
                                "phys_addr",
                                "start_addr",
                                "end_addr"
                              ],
                              "overrides": {
                                "next_chunk": "prev=PBL_C1 · next=&pbl_pool->chunks",
                                "avail": "2 KB (8 bit × 256 B)",
                                "phys_addr": "0x1000_0000",
                                "start_addr": "0x1000_0000",
                                "end_addr": "0x1000_07ff",
                                "bits": "8 bit (size=2KB >> order=8)"
                              }
                            }
                          ]
                        }
                      }
                    },
                    "rqt_pool": {
                      "structId": "gen_pool",
                      "badge": "3/6→rqt_pool",
                      "highlightFields": [
                        "chunks",
                        "min_alloc_order"
                      ],
                      "overrides": {
                        "chunks": "★ RQT_C1 ⇄ RQT_C0 (2 chunks · 16 KB)",
                        "min_alloc_order": "★ 10 (1 bit = 1 KB · Pool #1)"
                      },
                      "runtimeDeps": {
                        "chunks": {
                          "structId": "gen_pool_chunk",
                          "isListHead": true,
                          "headName": "rqt_pool->chunks",
                          "badge": "2块 [16 KB]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "start_addr",
                            "end_addr"
                          ],
                          "overrides": {
                            "next_chunk": "★ RQT_C1 ⇄ RQT_C0 ⇄ rqt_pool->chunks",
                            "avail": "8,192 B (8 bit × 1 KB)",
                            "phys_addr": "0x2000_4000",
                            "start_addr": "0x2000_4000",
                            "end_addr": "0x2000_5fff"
                          },
                          "listNodes": [
                            {
                              "nodeName": "★RQT_C1",
                              "lit": true,
                              "badge": "RQT_C1",
                              "highlightFields": [
                                "next_chunk",
                                "avail",
                                "start_addr",
                                "end_addr"
                              ],
                              "overrides": {
                                "next_chunk": "prev=head · next=RQT_C0",
                                "avail": "8,192 B (8 bit × 1 KB)",
                                "phys_addr": "0x2000_4000",
                                "start_addr": "0x2000_4000",
                                "end_addr": "0x2000_5fff"
                              }
                            },
                            {
                              "nodeName": "RQT_C0",
                              "lit": false,
                              "badge": "RQT_C0",
                              "highlightFields": [
                                "next_chunk",
                                "avail",
                                "start_addr",
                                "end_addr"
                              ],
                              "overrides": {
                                "next_chunk": "prev=RQT_C1 · next=&rqt_pool->chunks",
                                "avail": "8,192 B (8 bit × 1 KB)",
                                "phys_addr": "0x2000_0000",
                                "start_addr": "0x2000_0000",
                                "end_addr": "0x2000_1fff"
                              }
                            }
                          ]
                        }
                      }
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/infiniband/uverbs0 [231:192]"
                ],
                "sys": [
                  "/sys/class/infiniband/cxgb4_0"
                ],
                "proc": [
                  "/proc/devices: 231 infiniband"
                ]
              }
            }
          },
          {
            "label": "4/7 L267 pblpool_alloc",
            "activeNodeIdx": 3,
            "activeEdgeIdx": 2,
            "focusBay": "genpool",
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "funcKey": "cxgb4_res_c:c4iw_pblpool_alloc",
            "hl": [
              265,
              267,
              271,
              274
            ],
            "note": "只分配 Pool#0 (rdev->pbl_pool)！PBL_C0(2KB) 已满，跳过后从折半块 PBL_C1(1KB·4bit) 切走 512B (2bit)，剩 512B；rqt_pool 与 order=10 全程未动！",
            "modelState": {
              "genpool": {
                "mode": "multipool",
                "hdrLabel": "GenPoolMemory3D (占 Pool#0: PBL_C0满2K + PBL_C1 1K切512B)",
                "pools": [
                  {
                    "poolId": "pbl_pool",
                    "title": "Pool #0 · rdev->pbl_pool",
                    "order": 8,
                    "unitLabel": "256 B/bit",
                    "algo": "first_fit",
                    "windowLabel": "同池不等长 2K(8b)+1K(4b)",
                    "accent": "emerald",
                    "lit": "alloc",
                    "chunks": [
                      {
                        "name": "PBL_C0(满2K)",
                        "addr": "0x1000_0000",
                        "endAddr": "0x1000_07ff",
                        "tlAddr": "0x1000_0000",
                        "holeAfter": {
                          "size": "6 KB",
                          "range": "0x1000_0800 ~ 0x1000_1fff",
                          "short": "◄ 空 6 KB ►"
                        },
                        "addrShort": "满 0B",
                        "sizeLabel": "2 KB",
                        "availLabel": "avail=0 B",
                        "ddrCaption": "PBL_C0 ~0x1000_07ff [满 2KB]",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "full": true,
                        "usedRuns": [
                          {
                            "start": 0,
                            "len": 8,
                            "label": "全满 2 KB"
                          }
                        ]
                      },
                      {
                        "name": "★PBL_C1(1K中)",
                        "addr": "0x1000_2000",
                        "endAddr": "0x1000_23ff",
                        "tlAddr": "0x1000_2000",
                        "addrShort": "余512B",
                        "sizeLabel": "1 KB",
                        "availLabel": "avail=512 B",
                        "ddrCaption": "PBL_C1(1K) ★切512B (剩512B)",
                        "totalCells": 4,
                        "totalBits": 4,
                        "cols": 4,
                        "active": true,
                        "usedRuns": [
                          {
                            "start": 0,
                            "len": 2,
                            "lit": true,
                            "label": "512 B"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "poolId": "rqt_pool",
                    "title": "Pool #1 · rdev->rqt_pool",
                    "order": 10,
                    "unitLabel": "1 KB/bit",
                    "algo": "first_fit",
                    "windowLabel": "8 bit = 8 KB (等长双块)",
                    "accent": "amber",
                    "lit": "chunk",
                    "chunks": [
                      {
                        "name": "RQT_C0",
                        "addr": "0x2000_0000",
                        "endAddr": "0x2000_1fff",
                        "tlAddr": "0x2000_0000",
                        "holeAfter": {
                          "size": "8 KB",
                          "range": "0x2000_2000 ~ 0x2000_3fff",
                          "short": "◄ 空 8 KB ►"
                        },
                        "addrShort": "8 KB空",
                        "sizeLabel": "8 KB",
                        "availLabel": "avail=8 KB",
                        "ddrCaption": "RQT_C0 ~0x2000_1fff\n[8 KB · 8b]",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "active": false,
                        "usedRuns": []
                      },
                      {
                        "name": "RQT_C1",
                        "addr": "0x2000_4000",
                        "endAddr": "0x2000_5fff",
                        "tlAddr": "0x2000_4000",
                        "addrShort": "8 KB空",
                        "sizeLabel": "8 KB",
                        "availLabel": "avail=8 KB",
                        "ddrCaption": "RQT_C1 ~0x2000_5fff\n[8 KB · 8b]",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "active": false,
                        "usedRuns": []
                      }
                    ]
                  }
                ],
                "memStack": [
                  {
                    "range": "0x2000_0000 ~ 0x2000_5fff",
                    "size": "16 KB",
                    "desc": "Pool#1 rqt_pool 未变动 (order=10)",
                    "pill": "🔵 FREE",
                    "edge": "top"
                  },
                  {
                    "range": "0x1000_2200 ~ 0x1000_23ff",
                    "size": "512 B",
                    "desc": "PBL_C1(1KB) 剩余 2 bit",
                    "pill": "🔵 FREE",
                    "edge": ""
                  },
                  {
                    "range": "0x1000_2000 ~ 0x1000_21ff",
                    "size": "512 B",
                    "desc": "PBL_C1 ★新占 bits[0..1]",
                    "pill": "🟡 ALLOC",
                    "edge": ""
                  },
                  {
                    "range": "0x1000_0000 ~ 0x1000_07ff",
                    "size": "2 KB",
                    "desc": "PBL_C0 (8/8 bit 全满)",
                    "pill": "🟢 ALLOCATED",
                    "edge": "bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gen_pool",
                  "highlightFields": [
                    "chunks",
                    "min_alloc_order",
                    "algo"
                  ],
                  "overrides": {
                    "chunks": "★ PBL_C1(1K→余512B) ⇄ PBL_C0(2K→满)",
                    "min_alloc_order": "8 (512 B → 2 bit @ 256 B/bit)",
                    "algo": "★ first_fit 返回 0x1000_2000"
                  },
                  "runtimeDeps": {
                    "chunks": {
                      "structId": "gen_pool_chunk",
                      "badge": "4/6分配PBL_C1",
                      "highlightFields": [
                        "avail",
                        "start_addr",
                        "end_addr",
                        "bits"
                      ],
                      "overrides": {
                        "next_chunk": "prev=head · next=PBL_C0",
                        "avail": "★ 512 B (1,024 B - 512 B = 剩 2/4 bit)",
                        "phys_addr": "0x1000_2000",
                        "start_addr": "0x1000_2000",
                        "end_addr": "0x1000_23ff",
                        "bits": "★ bits[0..1]=1 (占 512 B @ order=8)"
                      },
                      "isListHead": true,
                      "headName": "pbl_pool->chunks",
                      "listNodes": [
                        {
                          "nodeName": "★PBL_C1(1K)",
                          "lit": true,
                          "badge": "4/7切PBL_C1",
                          "highlightFields": [
                            "avail",
                            "start_addr",
                            "end_addr",
                            "bits"
                          ],
                          "overrides": {
                            "next_chunk": "prev=head · next=PBL_C0",
                            "avail": "★ 512 B (1,024 B - 512 B = 剩 2/4 bit)",
                            "phys_addr": "0x1000_2000",
                            "start_addr": "0x1000_2000",
                            "end_addr": "0x1000_23ff",
                            "bits": "★ bits[0..1]=1 (占 512 B @ order=8)"
                          }
                        },
                        {
                          "nodeName": "PBL_C0(满2K)",
                          "lit": false,
                          "badge": "PBL_C0 [满 0B]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "start_addr",
                            "end_addr"
                          ],
                          "overrides": {
                            "next_chunk": "prev=PBL_C1 · next=&pbl_pool->chunks",
                            "avail": "0 B (2,048 B · 8/8 bit 全满)",
                            "phys_addr": "0x1000_0000",
                            "start_addr": "0x1000_0000",
                            "end_addr": "0x1000_07ff",
                            "bits": "bits[0..7]=1 (全满 2 KB)"
                          }
                        }
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/infiniband/uverbs0 [231:192]"
                ],
                "sys": [
                  "/sys/class/infiniband/cxgb4_0"
                ],
                "proc": [
                  "/proc/devices: 231 infiniband"
                ]
              }
            }
          },
          {
            "label": "5/7 L346 rqtpool_alloc",
            "activeNodeIdx": 4,
            "activeEdgeIdx": 3,
            "focusBay": "genpool",
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "funcKey": "cxgb4_res_c:c4iw_rqtpool_alloc",
            "hl": [
              344,
              346,
              353,
              356
            ],
            "note": "Pool#1 分配！c4iw_rqtpool_alloc(rdev, 32) 左移 6 位申请 2,048 B (2 KB)；按 order=10 (1 KB/bit) 只点亮 RQT_C0 bits[0..1]=1 (0x2000_0000 ~ 0x2000_07ff)，RQT_C0 avail=6 KB！",
            "modelState": {
              "genpool": {
                "mode": "multipool",
                "hdrLabel": "GenPoolMemory3D (Pool#1 RQT_C0 切 2 KB [order=10→2 bit] · 剩 6 KB)",
                "pools": [
                  {
                    "poolId": "pbl_pool",
                    "title": "Pool #0 · rdev->pbl_pool",
                    "order": 8,
                    "unitLabel": "256 B/bit",
                    "algo": "first_fit",
                    "windowLabel": "同池不等长 2K(8b)+1K(4b)",
                    "accent": "emerald",
                    "lit": "alloc",
                    "chunks": [
                      {
                        "name": "PBL_C0(满2K)",
                        "addr": "0x1000_0000",
                        "endAddr": "0x1000_07ff",
                        "tlAddr": "0x1000_0000",
                        "holeAfter": {
                          "size": "6 KB",
                          "range": "0x1000_0800 ~ 0x1000_1fff",
                          "short": "◄ 空 6 KB ►"
                        },
                        "addrShort": "满 0B",
                        "sizeLabel": "2 KB",
                        "availLabel": "avail=0 B",
                        "ddrCaption": "PBL_C0 ~0x1000_07ff [满 2KB]",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "full": true,
                        "usedRuns": [
                          {
                            "start": 0,
                            "len": 8,
                            "label": "全满 2 KB"
                          }
                        ]
                      },
                      {
                        "name": "PBL_C1(未动)",
                        "addr": "0x1000_2000",
                        "endAddr": "0x1000_23ff",
                        "tlAddr": "0x1000_2000",
                        "addrShort": "余512B",
                        "sizeLabel": "1 KB",
                        "availLabel": "avail=512 B",
                        "ddrCaption": "PBL_C1(1K) 留512B占 · 512B空",
                        "totalCells": 4,
                        "totalBits": 4,
                        "cols": 4,
                        "active": false,
                        "usedRuns": [
                          {
                            "start": 0,
                            "len": 2,
                            "lit": false,
                            "label": "512 B"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "poolId": "rqt_pool",
                    "title": "Pool #1 · rdev->rqt_pool",
                    "order": 10,
                    "unitLabel": "1 KB/bit",
                    "algo": "first_fit",
                    "windowLabel": "8 bit = 8 KB (等长双块)",
                    "accent": "amber",
                    "lit": "alloc",
                    "chunks": [
                      {
                        "name": "★RQT_C0(中)",
                        "addr": "0x2000_0000",
                        "endAddr": "0x2000_1fff",
                        "tlAddr": "0x2000_0000",
                        "holeAfter": {
                          "size": "8 KB",
                          "range": "0x2000_2000 ~ 0x2000_3fff",
                          "short": "◄ 空 8 KB ►"
                        },
                        "addrShort": "余6 KB",
                        "sizeLabel": "8 KB",
                        "availLabel": "avail=6 KB",
                        "ddrCaption": "RQT_C0 ★切2 KB (剩 6 KB)",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "active": true,
                        "usedRuns": [
                          {
                            "start": 0,
                            "len": 2,
                            "lit": true,
                            "label": "★2 KB"
                          }
                        ]
                      },
                      {
                        "name": "RQT_C1",
                        "addr": "0x2000_4000",
                        "endAddr": "0x2000_5fff",
                        "tlAddr": "0x2000_4000",
                        "addrShort": "8 KB空",
                        "sizeLabel": "8 KB",
                        "availLabel": "avail=8 KB",
                        "ddrCaption": "RQT_C1 ~0x2000_5fff\n[8 KB · 8b]",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "active": false,
                        "usedRuns": []
                      }
                    ]
                  }
                ],
                "memStack": [
                  {
                    "range": "0x2000_4000 ~ 0x2000_5fff",
                    "size": "8 KB",
                    "desc": "Pool#1 RQT_C1 空闲",
                    "pill": "🔵 FREE",
                    "edge": "top"
                  },
                  {
                    "range": "0x2000_0000 ~ 0x2000_1fff",
                    "size": "8 KB",
                    "desc": "Pool#1 RQT_C0 ★切走 2 KB (order=10)",
                    "pill": "🟡 ALLOC",
                    "edge": ""
                  },
                  {
                    "range": "0x1000_2000 ~ 0x1000_23ff",
                    "size": "1 KB",
                    "desc": "Pool#0 PBL_C1 留 512 B 占 (order=8)",
                    "pill": "🟢 ALLOCATED",
                    "edge": ""
                  },
                  {
                    "range": "0x1000_0000 ~ 0x1000_07ff",
                    "size": "2 KB",
                    "desc": "Pool#0 PBL_C0 全满 2 KB",
                    "pill": "🟢 ALLOCATED",
                    "edge": "bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gen_pool",
                  "highlightFields": [
                    "chunks",
                    "min_alloc_order",
                    "algo"
                  ],
                  "overrides": {
                    "chunks": "★ rqt_pool->chunks: RQT_C0 命中 (2 KB)",
                    "min_alloc_order": "★ 10 (1 KB/bit ≠ pbl_pool 的 8!)",
                    "algo": "★ first_fit 返回 0x2000_0000 (size=32<<6)"
                  },
                  "runtimeDeps": {
                    "chunks": {
                      "structId": "gen_pool_chunk",
                      "badge": "5/6分配RQT_C0",
                      "highlightFields": [
                        "avail",
                        "phys_addr",
                        "start_addr",
                        "end_addr",
                        "bits"
                      ],
                      "overrides": {
                        "avail": "★ 6,144 B (8,192 B - 2,048 B = 剩 6 bit)",
                        "phys_addr": "0x2000_0000 [RQT_C0 SRAM 基址]",
                        "start_addr": "0x2000_0000",
                        "end_addr": "0x2000_1fff",
                        "bits": "★ bits[0..1]=1 (占用 2 KB @ 1 KB/bit)"
                      },
                      "isListHead": true,
                      "headName": "rqt_pool->chunks",
                      "listNodes": [
                        {
                          "nodeName": "RQT_C1",
                          "lit": false,
                          "badge": "RQT_C1 [空 8KB]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "start_addr",
                            "end_addr"
                          ],
                          "overrides": {
                            "next_chunk": "prev=head · next=RQT_C0",
                            "avail": "8,192 B (8 KB 全空)",
                            "phys_addr": "0x2000_4000",
                            "start_addr": "0x2000_4000",
                            "end_addr": "0x2000_5fff",
                            "bits": "bits[0..7]=0 (全空 8 KB)"
                          }
                        },
                        {
                          "nodeName": "★RQT_C0",
                          "lit": true,
                          "badge": "5/6分配RQT_C0",
                          "highlightFields": [
                            "avail",
                            "phys_addr",
                            "start_addr",
                            "end_addr",
                            "bits"
                          ],
                          "overrides": {
                            "next_chunk": "prev=RQT_C1 · next=&rqt_pool->chunks",
                            "avail": "★ 6,144 B (8,192 B - 2,048 B = 剩 6 bit)",
                            "phys_addr": "0x2000_0000 [RQT_C0 SRAM 基址]",
                            "start_addr": "0x2000_0000",
                            "end_addr": "0x2000_1fff",
                            "bits": "★ bits[0..1]=1 (占用 2 KB @ 1 KB/bit)"
                          }
                        }
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/infiniband/uverbs0 [231:192]"
                ],
                "sys": [
                  "/sys/class/infiniband/cxgb4_0"
                ],
                "proc": [
                  "/proc/devices: 231 infiniband"
                ]
              }
            }
          },
          {
            "label": "6/7 L296 pblpool_free",
            "activeNodeIdx": 5,
            "activeEdgeIdx": 4,
            "focusBay": "genpool",
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "funcKey": "cxgb4_res_c:c4iw_pblpool_free",
            "hl": [
              290,
              294,
              296,
              297
            ],
            "note": "精准跨池+跨Chunk释放！c4iw_pblpool_free(rdev, 0x1000_0000, 512) 遍历 rdev->pbl_pool->chunks 命中 PBL_C0，清 bits[0..1]=0，avail: 0 B → 512 B！",
            "modelState": {
              "genpool": {
                "mode": "multipool",
                "hdrLabel": "GenPoolMemory3D (Pool#0 PBL_C0 还 512 B → avail=512 B)",
                "pools": [
                  {
                    "poolId": "pbl_pool",
                    "title": "Pool #0 · rdev->pbl_pool",
                    "order": 8,
                    "unitLabel": "256 B/bit",
                    "algo": "first_fit",
                    "windowLabel": "同池不等长 2K(8b)+1K(4b)",
                    "accent": "emerald",
                    "lit": "free",
                    "chunks": [
                      {
                        "name": "★PBL_C0(还)",
                        "addr": "0x1000_0000",
                        "endAddr": "0x1000_07ff",
                        "tlAddr": "0x1000_0000",
                        "holeAfter": {
                          "size": "6 KB",
                          "range": "0x1000_0800 ~ 0x1000_1fff",
                          "short": "◄ 空 6 KB ►"
                        },
                        "addrShort": "余占1536B",
                        "sizeLabel": "2 KB",
                        "availLabel": "avail=512 B",
                        "ddrCaption": "PBL_C0 ★还512 B (avail=512 B)",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "active": true,
                        "state": "freed",
                        "usedRuns": [
                          {
                            "start": 0,
                            "len": 2,
                            "lit": true,
                            "kind": "freed",
                            "label": "还512B"
                          },
                          {
                            "start": 2,
                            "len": 6,
                            "label": "占1536B"
                          }
                        ]
                      },
                      {
                        "name": "PBL_C1(1K未动)",
                        "addr": "0x1000_2000",
                        "endAddr": "0x1000_23ff",
                        "tlAddr": "0x1000_2000",
                        "addrShort": "余512B",
                        "sizeLabel": "1 KB",
                        "availLabel": "avail=512 B",
                        "ddrCaption": "PBL_C1(1K) 留512B占 · 512B空",
                        "totalCells": 4,
                        "totalBits": 4,
                        "cols": 4,
                        "active": false,
                        "usedRuns": [
                          {
                            "start": 0,
                            "len": 2,
                            "lit": false,
                            "label": "512 B"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "poolId": "rqt_pool",
                    "title": "Pool #1 · rdev->rqt_pool",
                    "order": 10,
                    "unitLabel": "1 KB/bit",
                    "algo": "first_fit",
                    "windowLabel": "8 bit = 8 KB (等长双块)",
                    "accent": "amber",
                    "lit": "alloc",
                    "chunks": [
                      {
                        "name": "RQT_C0(留)",
                        "addr": "0x2000_0000",
                        "endAddr": "0x2000_1fff",
                        "tlAddr": "0x2000_0000",
                        "holeAfter": {
                          "size": "8 KB",
                          "range": "0x2000_2000 ~ 0x2000_3fff",
                          "short": "◄ 空 8 KB ►"
                        },
                        "addrShort": "余6 KB",
                        "sizeLabel": "8 KB",
                        "availLabel": "avail=6 KB",
                        "ddrCaption": "RQT_C0 留2 KB占 · 6 KB空",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "active": false,
                        "usedRuns": [
                          {
                            "start": 0,
                            "len": 2,
                            "lit": false,
                            "label": "2 KB"
                          }
                        ]
                      },
                      {
                        "name": "RQT_C1",
                        "addr": "0x2000_4000",
                        "endAddr": "0x2000_5fff",
                        "tlAddr": "0x2000_4000",
                        "addrShort": "8 KB空",
                        "sizeLabel": "8 KB",
                        "availLabel": "avail=8 KB",
                        "ddrCaption": "RQT_C1 ~0x2000_5fff\n[8 KB · 8b]",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "active": false,
                        "usedRuns": []
                      }
                    ]
                  }
                ],
                "memStack": [
                  {
                    "range": "0x2000_0000 ~ 0x2000_5fff",
                    "size": "16 KB",
                    "desc": "Pool#1 RQT_C0留2K占 (order=10)",
                    "pill": "🟢 ALLOCATED",
                    "edge": "top"
                  },
                  {
                    "range": "0x1000_2000 ~ 0x1000_23ff",
                    "size": "1 KB",
                    "desc": "PBL_C1(折半1K) 留512B占·512B空",
                    "pill": "🔵 FREE",
                    "edge": ""
                  },
                  {
                    "range": "0x1000_0200 ~ 0x1000_07ff",
                    "size": "1,536 B",
                    "desc": "PBL_C0 bits[2..7] 仍占用",
                    "pill": "🟢 ALLOCATED",
                    "edge": ""
                  },
                  {
                    "range": "0x1000_0000 ~ 0x1000_01ff",
                    "size": "512 B",
                    "desc": "PBL_C0 ★bits[0..1] 归还",
                    "pill": "🟡 FREED",
                    "edge": "bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "gen_pool",
                  "highlightFields": [
                    "chunks",
                    "min_alloc_order",
                    "algo"
                  ],
                  "overrides": {
                    "chunks": "★ PBL_C1(1K) ⇄ PBL_C0(2K·还512B)",
                    "min_alloc_order": "8 (释放 512 B → 清 2 bit)",
                    "algo": "gen_pool_first_fit"
                  },
                  "runtimeDeps": {
                    "chunks": {
                      "structId": "gen_pool_chunk",
                      "badge": "6/6释放PBL_C0",
                      "highlightFields": [
                        "phys_addr",
                        "start_addr",
                        "end_addr",
                        "avail",
                        "bits"
                      ],
                      "overrides": {
                        "phys_addr": "★ 0x1000_0000 [PBL_C0 SRAM表基址]",
                        "start_addr": "★ 0x1000_0000 (命中 PBL_C0)",
                        "end_addr": "★ <= 0x1000_07ff (属 PBL_C0)",
                        "avail": "★ 0 B → 512 B (1,536 B 仍占)",
                        "bits": "★ bits[0..1]=0 (清零 2 bit × 256 B)"
                      },
                      "isListHead": true,
                      "headName": "pbl_pool->chunks",
                      "listNodes": [
                        {
                          "nodeName": "PBL_C1(1K)",
                          "lit": false,
                          "badge": "PBL_C1 [未动]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "start_addr",
                            "end_addr"
                          ],
                          "overrides": {
                            "next_chunk": "prev=head · next=PBL_C0 (addr∉C1 跳过)",
                            "avail": "512 B (1KB 块 · 剩 2/4 bit)",
                            "phys_addr": "0x1000_2000",
                            "start_addr": "0x1000_2000",
                            "end_addr": "0x1000_23ff",
                            "bits": "bits[0..1]=1 (留 512 B 占)"
                          }
                        },
                        {
                          "nodeName": "★PBL_C0(2K)",
                          "lit": true,
                          "badge": "6/7释放PBL_C0",
                          "highlightFields": [
                            "phys_addr",
                            "start_addr",
                            "end_addr",
                            "avail",
                            "bits"
                          ],
                          "overrides": {
                            "next_chunk": "★ prev=PBL_C1 · next=&pbl_pool->chunks",
                            "phys_addr": "★ 0x1000_0000 [PBL_C0 SRAM表基址]",
                            "start_addr": "★ 0x1000_0000 (命中 PBL_C0)",
                            "end_addr": "★ <= 0x1000_07ff (属 PBL_C0)",
                            "avail": "★ 0 B → 512 B (1,536 B 仍占)",
                            "bits": "★ bits[0..1]=0 (清零 2 bit × 256 B)"
                          }
                        }
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/infiniband/uverbs0 [231:192]"
                ],
                "sys": [
                  "/sys/class/infiniband/cxgb4_0"
                ],
                "proc": [
                  "/proc/devices: 231 infiniband"
                ]
              }
            }
          },
          {
            "label": "7/7 L485建第3池ocqp_pool",
            "activeNodeIdx": 6,
            "activeEdgeIdx": 5,
            "focusBay": "genpool",
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "funcKey": "cxgb4_res_c:c4iw_ocqp_pool_create",
            "hl": [
              481,
              485,
              495
            ],
            "note": "完整闭环！device.c:866 调 c4iw_ocqp_pool_create() L485 建第 3 座独立池 rdev->ocqp_pool (MIN_OCQP_SHIFT=12 → 4KB/bit · 单块 16KB)。单驱动 3 池对比：order 各异(8/10/12)，同池大小可不等(pbl 2K+1K)亦可等长/单块！",
            "modelState": {
              "genpool": {
                "mode": "multipool",
                "hdrLabel": "GenPoolMemory3D (单驱动 3 池齐备: order=8 / 10 / 12 各管独立 SRAM)",
                "pools": [
                  {
                    "poolId": "pbl_pool",
                    "title": "Pool #0 · rdev->pbl_pool",
                    "order": 8,
                    "unitLabel": "256 B/bit",
                    "algo": "first_fit",
                    "windowLabel": "同池不等长 2K(8b)+1K(4b)",
                    "accent": "emerald",
                    "lit": "free",
                    "chunks": [
                      {
                        "name": "PBL_C0(还512)",
                        "addr": "0x1000_0000",
                        "endAddr": "0x1000_07ff",
                        "tlAddr": "0x1000_0000",
                        "holeAfter": {
                          "size": "6 KB",
                          "range": "0x1000_0800 ~ 0x1000_1fff",
                          "short": "◄ 空 6 KB ►"
                        },
                        "addrShort": "余占1536B",
                        "sizeLabel": "2 KB",
                        "availLabel": "avail=512 B",
                        "ddrCaption": "PBL_C0 ★还512 B (avail=512 B)",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "active": false,
                        "state": "freed",
                        "usedRuns": [
                          {
                            "start": 0,
                            "len": 2,
                            "lit": true,
                            "kind": "freed",
                            "label": "还512B"
                          },
                          {
                            "start": 2,
                            "len": 6,
                            "label": "占1536B"
                          }
                        ]
                      },
                      {
                        "name": "PBL_C1(1K未动)",
                        "addr": "0x1000_2000",
                        "endAddr": "0x1000_23ff",
                        "tlAddr": "0x1000_2000",
                        "addrShort": "余512B",
                        "sizeLabel": "1 KB",
                        "availLabel": "avail=512 B",
                        "ddrCaption": "PBL_C1(1K) 留512B占 · 512B空",
                        "totalCells": 4,
                        "totalBits": 4,
                        "cols": 4,
                        "active": false,
                        "usedRuns": [
                          {
                            "start": 0,
                            "len": 2,
                            "lit": false,
                            "label": "512 B"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "poolId": "rqt_pool",
                    "title": "Pool #1 · rdev->rqt_pool",
                    "order": 10,
                    "unitLabel": "1 KB/bit",
                    "algo": "first_fit",
                    "windowLabel": "8 bit = 8 KB (等长双块)",
                    "accent": "amber",
                    "lit": "alloc",
                    "chunks": [
                      {
                        "name": "RQT_C0(留)",
                        "addr": "0x2000_0000",
                        "endAddr": "0x2000_1fff",
                        "tlAddr": "0x2000_0000",
                        "holeAfter": {
                          "size": "8 KB",
                          "range": "0x2000_2000 ~ 0x2000_3fff",
                          "short": "◄ 空 8 KB ►"
                        },
                        "addrShort": "余6 KB",
                        "sizeLabel": "8 KB",
                        "availLabel": "avail=6 KB",
                        "ddrCaption": "RQT_C0 留2 KB占 · 6 KB空",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "active": false,
                        "usedRuns": [
                          {
                            "start": 0,
                            "len": 2,
                            "lit": false,
                            "label": "2 KB"
                          }
                        ]
                      },
                      {
                        "name": "RQT_C1",
                        "addr": "0x2000_4000",
                        "endAddr": "0x2000_5fff",
                        "tlAddr": "0x2000_4000",
                        "addrShort": "8 KB空",
                        "sizeLabel": "8 KB",
                        "availLabel": "avail=8 KB",
                        "ddrCaption": "RQT_C1 ~0x2000_5fff\n[8 KB · 8b]",
                        "totalCells": 8,
                        "totalBits": 8,
                        "cols": 4,
                        "active": false,
                        "usedRuns": []
                      }
                    ]
                  },
                  {
                    "poolId": "ocqp_pool",
                    "title": "Pool #2 · rdev->ocqp_pool",
                    "order": 12,
                    "unitLabel": "4 KB/bit",
                    "algo": "first_fit",
                    "windowLabel": "4 bit = 16 KB (单块)",
                    "accent": "sky",
                    "lit": "chunk",
                    "chunks": [
                      {
                        "name": "★OCQP_C0(16K)",
                        "addr": "0x3000_0000",
                        "endAddr": "0x3000_3fff",
                        "tlAddr": "0x3000_0000",
                        "addrShort": "16 KB空",
                        "sizeLabel": "16 KB",
                        "availLabel": "avail=16 KB",
                        "ddrCaption": "OCQP_C0 ~0x3000_3fff [16 KB · order=12]",
                        "totalCells": 4,
                        "totalBits": 4,
                        "cols": 4,
                        "active": true,
                        "usedRuns": []
                      }
                    ]
                  }
                ]
              },
              "structs": [
                {
                  "structId": "c4iw_rdev",
                  "highlightFields": [
                    "pbl_pool",
                    "rqt_pool",
                    "ocqp_pool"
                  ],
                  "overrides": {
                    "pbl_pool": "★ Pool#0: order=8 (256B/b), 2K+1K不等长双块",
                    "rqt_pool": "★ Pool#1: order=10 (1KB/b ≠ pbl), 8K+8K等长双块",
                    "ocqp_pool": "★ Pool#2: order=12 (4KB/b ≠ pbl/rqt), 16K单块"
                  },
                  "runtimeDeps": {
                    "pbl_pool": {
                      "structId": "gen_pool",
                      "badge": "1/6→pbl_pool",
                      "highlightFields": [
                        "chunks",
                        "min_alloc_order"
                      ],
                      "overrides": {
                        "chunks": "★ PBL_C1(1K) ⇄ PBL_C0(2K) (同池不等长)",
                        "min_alloc_order": "★ 8 (256 B/bit · Pool #0 固定)"
                      },
                      "runtimeDeps": {
                        "chunks": {
                          "structId": "gen_pool_chunk",
                          "isListHead": true,
                          "headName": "pbl_pool->chunks",
                          "badge": "2块 [4 KB]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "start_addr",
                            "end_addr"
                          ],
                          "overrides": {
                            "next_chunk": "★ L322 chunk>>=1 折半头插: next=PBL_C0",
                            "avail": "★ 1 KB (4 bit × 256 B ≠ PBL_C0 2 KB!)",
                            "phys_addr": "0x1000_2000",
                            "start_addr": "0x1000_2000",
                            "end_addr": "0x1000_23ff",
                            "bits": "★ 仅 4 bit (size=1KB >> order=8，无chunk独立order)"
                          },
                          "listNodes": [
                            {
                              "nodeName": "★PBL_C1(1K)",
                              "lit": true,
                              "badge": "L322折半→1KB",
                              "highlightFields": [
                                "next_chunk",
                                "avail",
                                "phys_addr",
                                "start_addr",
                                "end_addr",
                                "bits"
                              ],
                              "overrides": {
                                "next_chunk": "★ L322 chunk>>=1 折半头插: next=PBL_C0",
                                "avail": "★ 1 KB (4 bit × 256 B ≠ PBL_C0 2 KB!)",
                                "phys_addr": "0x1000_2000",
                                "start_addr": "0x1000_2000",
                                "end_addr": "0x1000_23ff",
                                "bits": "★ 仅 4 bit (size=1KB >> order=8，无chunk独立order)"
                              }
                            },
                            {
                              "nodeName": "PBL_C0(2K)",
                              "lit": false,
                              "badge": "PBL_C0 [2KB]",
                              "highlightFields": [
                                "next_chunk",
                                "avail",
                                "phys_addr",
                                "start_addr",
                                "end_addr"
                              ],
                              "overrides": {
                                "next_chunk": "prev=PBL_C1 · next=&pbl_pool->chunks",
                                "avail": "2 KB (8 bit × 256 B)",
                                "phys_addr": "0x1000_0000",
                                "start_addr": "0x1000_0000",
                                "end_addr": "0x1000_07ff",
                                "bits": "8 bit (size=2KB >> order=8)"
                              }
                            }
                          ]
                        }
                      }
                    },
                    "rqt_pool": {
                      "structId": "gen_pool",
                      "badge": "3/6→rqt_pool",
                      "highlightFields": [
                        "chunks",
                        "min_alloc_order"
                      ],
                      "overrides": {
                        "chunks": "★ RQT_C1 ⇄ RQT_C0 (2 chunks · 16 KB)",
                        "min_alloc_order": "★ 10 (1 bit = 1 KB · Pool #1)"
                      },
                      "runtimeDeps": {
                        "chunks": {
                          "structId": "gen_pool_chunk",
                          "isListHead": true,
                          "headName": "rqt_pool->chunks",
                          "badge": "2块 [16 KB]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "start_addr",
                            "end_addr"
                          ],
                          "overrides": {
                            "next_chunk": "★ RQT_C1 ⇄ RQT_C0 ⇄ rqt_pool->chunks",
                            "avail": "8,192 B (8 bit × 1 KB)",
                            "phys_addr": "0x2000_4000",
                            "start_addr": "0x2000_4000",
                            "end_addr": "0x2000_5fff"
                          },
                          "listNodes": [
                            {
                              "nodeName": "★RQT_C1",
                              "lit": true,
                              "badge": "RQT_C1",
                              "highlightFields": [
                                "next_chunk",
                                "avail",
                                "start_addr",
                                "end_addr"
                              ],
                              "overrides": {
                                "next_chunk": "prev=head · next=RQT_C0",
                                "avail": "8,192 B (8 bit × 1 KB)",
                                "phys_addr": "0x2000_4000",
                                "start_addr": "0x2000_4000",
                                "end_addr": "0x2000_5fff"
                              }
                            },
                            {
                              "nodeName": "RQT_C0",
                              "lit": false,
                              "badge": "RQT_C0",
                              "highlightFields": [
                                "next_chunk",
                                "avail",
                                "start_addr",
                                "end_addr"
                              ],
                              "overrides": {
                                "next_chunk": "prev=RQT_C1 · next=&rqt_pool->chunks",
                                "avail": "8,192 B (8 bit × 1 KB)",
                                "phys_addr": "0x2000_0000",
                                "start_addr": "0x2000_0000",
                                "end_addr": "0x2000_1fff"
                              }
                            }
                          ]
                        }
                      }
                    },
                    "ocqp_pool": {
                      "structId": "gen_pool",
                      "badge": "7/7→ocqp_pool",
                      "highlightFields": [
                        "chunks",
                        "min_alloc_order"
                      ],
                      "overrides": {
                        "chunks": "★ OCQP_C0(16 KB · 单块入链)",
                        "min_alloc_order": "★ 12 (1 bit = 4 KB · 与 pbl=8 / rqt=10 均不同!)"
                      },
                      "runtimeDeps": {
                        "chunks": {
                          "structId": "gen_pool_chunk",
                          "isListHead": true,
                          "headName": "ocqp_pool->chunks",
                          "badge": "1块 [16 KB]",
                          "highlightFields": [
                            "next_chunk",
                            "avail",
                            "phys_addr",
                            "start_addr",
                            "end_addr",
                            "bits"
                          ],
                          "overrides": {
                            "next_chunk": "★ OCQP_C0 ⇄ &ocqp_pool->chunks (单段池)",
                            "avail": "16,384 B (4 bit × 4 KB)",
                            "phys_addr": "0x3000_0000",
                            "start_addr": "0x3000_0000",
                            "end_addr": "0x3000_3fff",
                            "bits": "4 bit (16KB >> order 12，全 0 空闲)"
                          },
                          "listNodes": [
                            {
                              "nodeName": "★OCQP_C0",
                              "lit": true,
                              "badge": "16KB单块",
                              "highlightFields": [
                                "next_chunk",
                                "avail",
                                "phys_addr",
                                "start_addr",
                                "end_addr",
                                "bits"
                              ],
                              "overrides": {
                                "next_chunk": "head ⇄ OCQP_C0 (1个chunk)",
                                "avail": "16,384 B (4 bit × 4 KB @ order=12)",
                                "phys_addr": "0x3000_0000",
                                "start_addr": "0x3000_0000",
                                "end_addr": "0x3000_3fff",
                                "bits": "4 bit 全 0 空闲 (1格 = 4 KB)"
                              }
                            }
                          ]
                        }
                      }
                    }
                  }
                }
              ],
              "shell": {
                "badge": "+3rd ocqp_pool",
                "badgeCls": "t4-sh-add",
                "dev": [
                  "/dev/infiniband/uverbs0 [231:192]"
                ],
                "sys": [
                  "/sys/class/infiniband/cxgb4_0"
                ],
                "proc": [
                  "/proc/devices: 231 infiniband"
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
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_import_sync_file",
        "line": 413,
        "chainId": "ch_db_ioctl",
        "beatIdx": 3,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_get_phys_addr",
        "line": 462,
        "chainId": "ch_db_ioctl",
        "beatIdx": 4,
        "kind": "hop"
      },
      {
        "fn": "dma_buf_create_subfds",
        "line": 489,
        "chainId": "ch_db_ioctl",
        "beatIdx": 5,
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
        "beatIdx": 1,
        "kind": "single"
      },
      {
        "fn": "is_dma_buf_file",
        "line": 682,
        "chainId": "ch_db_misc",
        "beatIdx": 2,
        "kind": "single"
      },
      {
        "fn": "dma_buf_begin_cpu_access",
        "line": 1567,
        "chainId": "ch_db_misc",
        "beatIdx": 3,
        "kind": "single"
      },
      {
        "fn": "dma_buf_end_cpu_access",
        "line": 1603,
        "chainId": "ch_db_misc",
        "beatIdx": 4,
        "kind": "single"
      },
      {
        "fn": "dma_buf_mmap",
        "line": 1634,
        "chainId": "ch_db_misc",
        "beatIdx": 5,
        "kind": "single"
      },
      {
        "fn": "dma_buf_mmap_internal",
        "line": 152,
        "chainId": "ch_db_misc",
        "beatIdx": 5,
        "kind": "single"
      },
      {
        "fn": "dma_buf_poll",
        "line": 258,
        "chainId": "ch_db_misc",
        "beatIdx": 6,
        "kind": "single"
      },
      {
        "fn": "dma_buf_vmap",
        "line": 1677,
        "chainId": "ch_db_misc",
        "beatIdx": 7,
        "kind": "single"
      },
      {
        "fn": "dma_buf_vunmap",
        "line": 1746,
        "chainId": "ch_db_misc",
        "beatIdx": 8,
        "kind": "single"
      },
      {
        "fn": "dma_buf_get_parent",
        "line": 929,
        "chainId": "ch_db_misc",
        "beatIdx": 9,
        "kind": "single"
      },
      {
        "fn": "dma_buf_show_fdinfo",
        "line": 655,
        "chainId": "ch_db_misc",
        "beatIdx": 10,
        "kind": "single"
      },
      {
        "fn": "dma_buf_init",
        "line": 1885,
        "chainId": "ch_db_misc",
        "beatIdx": 11,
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "size",
                    "ops",
                    "exp_name",
                    "list_node",
                    "priv"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf_export_info",
                  "highlightFields": [
                    "exp_name",
                    "ops",
                    "size",
                    "flags",
                    "priv"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "list",
              "struct",
              "shell"
            ]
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "vfs": {
                "stage": "fops_swapped",
                "emptyText": "anon_inodefs 匿名节点",
                "rows": [
                  {
                    "key": "dmabuf",
                    "path": "anon_inode:\ndmabuf (无/dev)",
                    "rdev": "anon:0",
                    "present": true,
                    "active": true
                  }
                ],
                "fopsLabel": "&dma_buf_fops",
                "priv": "dmabuf"
              },
              "structs": [
                {
                  "structId": "inode",
                  "highlightFields": [
                    "i_fop",
                    "i_mode"
                  ],
                  "overrides": {
                    "i_fop": "&dma_buf_fops (alloc_anon_inode)"
                  }
                },
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op",
                    "private_data"
                  ],
                  "overrides": {
                    "f_op": "&dma_buf_fops",
                    "private_data": "dmabuf"
                  }
                }
              ]
            },
            "mounts": [
              "vfs",
              "anon",
              "struct",
              "shell"
            ]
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
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "+ /proc/self/fd/4 → anon_inode:dmabuf [&dma_buf_fops]"
                ]
              },
              "arrayTable": {
                "id": "fdtable",
                "accent": "violet",
                "hdrLabel": "struct fdtable *fdt\nstruct file __rcu **fd[]",
                "metaTitle": "struct fdtable->fd[] —— 进程打开文件指针数组 (fdtable.h:27)",
                "colHeader": "下标 [fd] → struct file *",
                "structId": "fdtable",
                "desc": "进程 files_struct->fdt->fd[] 是标准的1列多行指针数组：get_unused_fd_flags() 占空闲位，fd_install(fd, file) 将新 struct file* 写入 fd[fd]。",
                "loc": "include/linux/fdtable.h:27-34 · drivers/dma-buf/dma-buf.c:860-874",
                "rows": [
                  {
                    "key": "fd0",
                    "idxLbl": "[0]",
                    "label": "fd[0] → stdin\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd1",
                    "idxLbl": "[1]",
                    "label": "fd[1] → stdout\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd2",
                    "idxLbl": "[2]",
                    "label": "fd[2] → stderr\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd3",
                    "idxLbl": "[3]",
                    "label": "fd[3] → /dev/dma_heap\n&dma_heap_fops",
                    "state": "used",
                    "structId": "file"
                  },
                  {
                    "key": "fd4",
                    "idxLbl": "[4]",
                    "label": "+ fd[4] → anon_inode:dmabuf\n&dma_buf_fops",
                    "state": "add",
                    "structId": "file"
                  },
                  {
                    "key": "fd_next",
                    "idxLbl": "[5]",
                    "label": "fd[5] → NULL\n(open_fds bit=0)",
                    "state": "empty",
                    "structId": "fdtable"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "fdtable",
                  "highlightFields": [
                    "fd",
                    "open_fds",
                    "close_on_exec"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "file",
                    "ops",
                    "size"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "anon",
              "array_table",
              "struct",
              "shell"
            ]
          }
        ]
      },
      "ch_db_ioctl": {
        "id": "ch_db_ioctl",
        "title": "dma_buf_ioctl(L592) 6路真实分发 (SYNC / SET_NAME / EXPORT_SYNC / IMPORT_SYNC / PHYS★ / SUBFD★)",
        "mounts": [
          "anon",
          "array_table",
          "struct",
          "shell"
        ],
        "mountNames": [
          "AnonInodesFops3D",
          "ArrayTableStack3D(fdtable)",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "dma_buf_ioctl",
            "treeLbl": "0. dma_buf_ioctl (switch cmd)",
            "funcKey": "dma_buf_c:dma_buf_ioctl",
            "line": "dma-buf.c:592",
            "sub": "anon fd=4 分发入口",
            "depth": 0,
            "params": [
              {
                "name": "file",
                "type": "struct file *",
                "val": "dmabuf->file",
                "structId": "file"
              }
            ]
          },
          {
            "fn": "dma_buf_set_name",
            "treeLbl": "1. DMA_BUF_SET_NAME",
            "funcKey": "dma_buf_c:dma_buf_set_name",
            "line": "dma-buf.c:341",
            "sub": "strndup_user → dmabuf->name",
            "depth": 1,
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "file->private_data",
                "structId": "dma_buf"
              }
            ]
          },
          {
            "fn": "dma_buf_export_sync_file",
            "treeLbl": "2. IOCTL_EXPORT_SYNC_FILE",
            "funcKey": "dma_buf_c:dma_buf_export_sync_file",
            "line": "dma-buf.c:357",
            "sub": "sync_file + fd_install(fd=5)",
            "depth": 1,
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "file->private_data",
                "structId": "dma_buf"
              }
            ]
          },
          {
            "fn": "dma_buf_import_sync_file",
            "treeLbl": "3. IOCTL_IMPORT_SYNC_FILE",
            "funcKey": "dma_buf_c:dma_buf_import_sync_file",
            "line": "dma-buf.c:413",
            "sub": "fence → dma_resv_add_fence",
            "depth": 1,
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "file->private_data",
                "structId": "dma_buf"
              }
            ]
          },
          {
            "fn": "dma_buf_get_phys_addr",
            "treeLbl": "4. IOCTL_PHYS ★BSP",
            "funcKey": "dma_buf_c:dma_buf_get_phys_addr",
            "line": "dma-buf.c:462",
            "sub": "→ ops->get_phys_addr",
            "depth": 1,
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "file->private_data",
                "structId": "dma_buf"
              }
            ]
          },
          {
            "fn": "dma_buf_create_subfds",
            "treeLbl": "5. IOCTL_CREATE_SUBFDS ★BSP",
            "funcKey": "dma_buf_c:dma_buf_create_subfds",
            "line": "dma-buf.c:489",
            "sub": "→ dma_buf_fd(children[i])",
            "depth": 1,
            "params": [
              {
                "name": "dmabuf",
                "type": "struct dma_buf *",
                "val": "file->private_data",
                "structId": "dma_buf"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "switch (cmd)"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "dispatch",
            "label": "switch (cmd)"
          },
          {
            "from": 0,
            "to": 3,
            "kind": "dispatch",
            "label": "switch (cmd)"
          },
          {
            "from": 0,
            "to": 4,
            "kind": "dispatch",
            "label": "switch (cmd)"
          },
          {
            "from": 0,
            "to": 5,
            "kind": "dispatch",
            "label": "switch (cmd)"
          }
        ],
        "beats": [
          {
            "label": "1/6 dma_buf_ioctl 分发",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_buf_c:dma_buf_ioctl",
            "hl": [
              600,
              602,
              643,
              644
            ],
            "note": "dmabuf = file->private_data 取出对象，按 ioctl cmd 分发到内核内置或 BSP 扩展处理分支。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op",
                    "private_data"
                  ],
                  "overrides": {
                    "f_op": "&dma_buf_fops",
                    "private_data": "dmabuf"
                  }
                },
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "ops",
                    "resv",
                    "priv"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "ioctl_ready",
                "ioctlLit": "PHYS"
              },
              "shell": {
                "badge": "ioctl 分发入口",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ /proc/self/fd/4 → dma_buf_ioctl()"
                ]
              }
            }
          },
          {
            "label": "2/6 dma_buf_set_name",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "dma_buf_c:dma_buf_set_name",
            "hl": [
              343,
              348,
              350
            ],
            "note": "strndup_user 从用户态复制名称，锁住 dmabuf->name_lock 更新调试名称（同步反映到 procfs/fdinfo）。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "name",
                    "name_lock",
                    "exp_name"
                  ],
                  "overrides": {
                    "name": "\"npu_tensor_0\""
                  }
                }
              ],
              "anon": {
                "state": "ioctl_ready",
                "ioctlLit": "SET_NAME"
              },
              "shell": {
                "badge": "~ dmabuf->name 更新",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ /proc/dma_buf/bufinfo (name=\"npu_tensor_0\")"
                ]
              }
            }
          },
          {
            "label": "3/6 export_sync_file",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "dma_buf_c:dma_buf_export_sync_file",
            "hl": [
              375,
              387,
              402
            ],
            "note": "从 dmabuf->resv 导出 dma_fence，包成 struct sync_file 并 fd_install(fd=5, sync_file->file) 返回用户态。",
            "mounts": [
              "anon",
              "array_table",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "sync_file",
                  "highlightFields": [
                    "file",
                    "fence",
                    "wq"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_fence",
                  "highlightFields": [
                    "ops",
                    "flags",
                    "seqno"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "ioctl_ready",
                "ioctlLit": "SYNC"
              },
              "arrayTable": {
                "id": "fdtable",
                "accent": "violet",
                "hdrLabel": "struct fdtable *fdt\nstruct file __rcu **fd[]",
                "metaTitle": "struct fdtable->fd[] —— 进程打开文件指针数组 (fdtable.h:27)",
                "colHeader": "下标 [fd] → struct file *",
                "structId": "fdtable",
                "desc": "进程 files_struct->fdt->fd[] 是标准的1列多行指针数组：get_unused_fd_flags() 占空闲位，fd_install(fd, file) 将新 struct file* 写入 fd[fd]。",
                "loc": "include/linux/fdtable.h:27-34 · drivers/dma-buf/dma-buf.c:860-874",
                "rows": [
                  {
                    "key": "fd0",
                    "idxLbl": "[0]",
                    "label": "fd[0] → stdin\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd1",
                    "idxLbl": "[1]",
                    "label": "fd[1] → stdout\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd2",
                    "idxLbl": "[2]",
                    "label": "fd[2] → stderr\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd3",
                    "idxLbl": "[3]",
                    "label": "fd[3] → /dev/dma_heap\n&dma_heap_fops",
                    "state": "used",
                    "structId": "file"
                  },
                  {
                    "key": "fd4",
                    "idxLbl": "[4]",
                    "label": "+ fd[4] → anon:dmabuf",
                    "state": "add",
                    "structId": "file"
                  },
                  {
                    "key": "fd5",
                    "idxLbl": "[5]",
                    "label": "+ fd[5] → anon:sync_file",
                    "state": "add",
                    "structId": "file"
                  }
                ]
              },
              "shell": {
                "badge": "+ fd=5 (sync_file)",
                "badgeCls": "diff-add",
                "dev": [],
                "sys": [],
                "proc": [
                  "/proc/self/fd/4 (dmabuf)",
                  "+ /proc/self/fd/5 → anon_inode:sync_file"
                ]
              }
            }
          },
          {
            "label": "4/6 import_sync_file",
            "activeNodeIdx": 3,
            "activeEdgeIdx": 2,
            "funcKey": "dma_buf_c:dma_buf_import_sync_file",
            "hl": [
              432,
              444,
              449
            ],
            "note": "按用户态传入 fence fd 取出 dma_fence，写入 dmabuf->resv 预留槽位实现跨设备同步。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "resv"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_resv",
                  "highlightFields": [
                    "fences"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "ioctl_ready",
                "ioctlLit": "SYNC"
              },
              "shell": {
                "badge": "~ dmabuf->resv 写入 fence",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ /proc/self/fd/4 (resv +fence)"
                ]
              }
            }
          },
          {
            "label": "5/6 get_phys_addr ★BSP",
            "activeNodeIdx": 4,
            "activeEdgeIdx": 3,
            "funcKey": "dma_buf_c:dma_buf_get_phys_addr",
            "hl": [
              469,
              475,
              479
            ],
            "note": "[公司扩展] 调 dmabuf->ops->get_phys_addr 返回连续物理基址与长度给用户态。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "ops",
                    "size",
                    "priv"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf_ops",
                  "highlightFields": [
                    "get_phys_addr"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "ioctl_ready",
                "ioctlLit": "PHYS"
              },
              "shell": {
                "badge": "~ ioctl(DMA_BUF_IOCTL_PHYS)",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ /proc/self/fd/4 → addr=0x0000_0002_0000_1000"
                ]
              }
            }
          },
          {
            "label": "6/6 create_subfds ★BSP",
            "activeNodeIdx": 5,
            "activeEdgeIdx": 4,
            "funcKey": "dma_buf_c:dma_buf_create_subfds",
            "hl": [
              549,
              554
            ],
            "note": "[公司扩展] 调 ops->create_subfds 切分出多个子 dmabuf 并批量调 dma_buf_fd 安装新句柄。",
            "mounts": [
              "anon",
              "array_table",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "ops",
                    "size"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "fdtable",
                  "highlightFields": [
                    "fd",
                    "open_fds"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "ioctl_ready",
                "ioctlLit": "SUBFD"
              },
              "arrayTable": {
                "id": "fdtable",
                "accent": "violet",
                "hdrLabel": "struct fdtable *fdt\nstruct file __rcu **fd[]",
                "metaTitle": "struct fdtable->fd[] —— 进程打开文件指针数组 (fdtable.h:27)",
                "colHeader": "下标 [fd] → struct file *",
                "structId": "fdtable",
                "desc": "进程 files_struct->fdt->fd[] 是标准的1列多行指针数组：get_unused_fd_flags() 占空闲位，fd_install(fd, file) 将新 struct file* 写入 fd[fd]。",
                "loc": "include/linux/fdtable.h:27-34 · drivers/dma-buf/dma-buf.c:860-874",
                "rows": [
                  {
                    "key": "fd0",
                    "idxLbl": "[0]",
                    "label": "fd[0] → stdin\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd1",
                    "idxLbl": "[1]",
                    "label": "fd[1] → stdout\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd2",
                    "idxLbl": "[2]",
                    "label": "fd[2] → stderr\ntty file*",
                    "state": "used",
                    "structId": "fdtable"
                  },
                  {
                    "key": "fd3",
                    "idxLbl": "[3]",
                    "label": "fd[3] → /dev/dma_heap\n&dma_heap_fops",
                    "state": "used",
                    "structId": "file"
                  },
                  {
                    "key": "fd5",
                    "idxLbl": "[5]",
                    "label": "+ fd[5] → anon:dmabuf child0",
                    "state": "add",
                    "structId": "file"
                  },
                  {
                    "key": "fd6",
                    "idxLbl": "[6]",
                    "label": "+ fd[6] → anon:dmabuf child1",
                    "state": "add",
                    "structId": "file"
                  }
                ]
              },
              "shell": {
                "badge": "+ subfds fd[5,6]",
                "badgeCls": "diff-add",
                "dev": [],
                "sys": [],
                "proc": [
                  "+ /proc/self/fd/5 → anon:dmabuf (child0)",
                  "+ /proc/self/fd/6 → anon:dmabuf (child1)"
                ]
              }
            }
          }
        ],
        "isCallbackSet": true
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
                "badge": "~ list_del(db_list)",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "- /proc/self/fd/4 (file_release)"
                ]
              },
              "structs": [
                {
                  "structId": "file",
                  "highlightFields": [
                    "private_data"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "list_node",
                    "ops"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "anon",
              "list",
              "struct",
              "shell"
            ]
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
                "badge": "- kfree(dmabuf)",
                "badgeCls": "diff-del",
                "dev": [],
                "sys": [],
                "proc": [
                  "- /proc/dma_buf/bufinfo (已销毁)"
                ]
              },
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "ops",
                    "priv"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf_ops",
                  "highlightFields": [
                    "release"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "anon",
              "struct",
              "shell"
            ]
          }
        ]
      },
      "ch_db_attach": {
        "id": "ch_db_attach",
        "title": "外设 DMA 导入全链: dma_buf_attach(L1151) → dynamic_attach(L1064) → map_attachment(L1274) → detach(L1177)",
        "mounts": [
          "anon",
          "genpool",
          "shell"
        ],
        "mountNames": [
          "AnonInodesFops3D",
          "GenPoolMemory3D(attachment + sg_table DMA)",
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "genpool": {
                "mode": "sgtable",
                "hdrLabel": "SgTablePages3D (外设 DMA attach/map)",
                "topLeftActive": true,
                "topLeftLabel": "attach=kzalloc\ndev=importer",
                "topRightActive": true,
                "topRightLabel": "sg_table → DMA\ndma_map_sgtable",
                "topLink": true,
                "hasChunk": true,
                "chunkState": "alloc",
                "segCount": 4,
                "allocCount": 3,
                "chunkLabel": "list_add(&attach->node, &dmabuf->attachments)",
                "lit": "priv",
                "botLeftActive": true,
                "botLeftLabel": "attachments 链表",
                "botRightActive": false,
                "botRightLabel": "(尚未 map)"
              },
              "structs": [
                {
                  "structId": "dma_buf_attachment",
                  "highlightFields": [
                    "dmabuf",
                    "dev",
                    "sgt",
                    "priv"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "sg_table",
                  "highlightFields": [
                    "sgl",
                    "nents",
                    "orig_nents"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "anon",
              "genpool",
              "struct",
              "shell"
            ]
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "genpool": {
                "mode": "sgtable",
                "hdrLabel": "SgTablePages3D (外设 DMA attach/map)",
                "topLeftActive": true,
                "topLeftLabel": "attach=kzalloc\ndev=importer",
                "topRightActive": true,
                "topRightLabel": "sg_table → DMA\ndma_map_sgtable",
                "topLink": true,
                "hasChunk": true,
                "chunkState": "mapped",
                "segCount": 4,
                "allocCount": 3,
                "chunkLabel": "dma_map_sgtable() 建设备 IOVA 映射!",
                "lit": "chunk",
                "botLeftActive": true,
                "botLeftLabel": "attachments 链表",
                "botRightActive": true,
                "botRightLabel": "IOVA 映射有效"
              },
              "structs": [
                {
                  "structId": "dma_buf_attachment",
                  "highlightFields": [
                    "dmabuf",
                    "dev",
                    "sgt",
                    "priv"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "sg_table",
                  "highlightFields": [
                    "sgl",
                    "nents",
                    "orig_nents"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "anon",
              "genpool",
              "struct",
              "shell"
            ]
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "genpool": {
                "mode": "sgtable",
                "hdrLabel": "SgTablePages3D (外设 DMA attach/map)",
                "topLeftActive": false,
                "topLeftLabel": "- kfree(attach)",
                "topRightActive": true,
                "topRightLabel": "sg_table → DMA\ndma_map_sgtable",
                "topLink": false,
                "hasChunk": true,
                "chunkState": "free",
                "segCount": 4,
                "allocCount": 3,
                "chunkLabel": "unmap_dma_buf + list_del + kfree",
                "lit": "free",
                "botLeftActive": false,
                "botLeftLabel": "list_del(&node)",
                "botRightActive": false,
                "botRightLabel": "(已解除映射)"
              },
              "structs": [
                {
                  "structId": "dma_buf_attachment",
                  "highlightFields": [
                    "dmabuf",
                    "dev",
                    "sgt",
                    "priv"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "sg_table",
                  "highlightFields": [
                    "sgl",
                    "nents",
                    "orig_nents"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "anon",
              "genpool",
              "struct",
              "shell"
            ]
          }
        ]
      },
      "ch_db_misc": {
        "id": "ch_db_misc",
        "title": "dma-buf.c 其余核心导出 API 与文件操作 (点选左侧大纲直接查看各自完整源码)",
        "mounts": [
          "anon",
          "struct",
          "shell"
        ],
        "mountNames": [
          "AnonInodesFops3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "dma_buf_get",
            "treeLbl": "1. dma_buf_get",
            "funcKey": "dma_buf_c:dma_buf_get",
            "line": "dma-buf.c:885",
            "sub": "fget(fd)→is_dma_buf_file",
            "depth": 0,
            "params": []
          },
          {
            "fn": "dma_buf_put",
            "treeLbl": "2. dma_buf_put",
            "funcKey": "dma_buf_c:dma_buf_put",
            "line": "dma-buf.c:913",
            "sub": "fput(dmabuf->file)",
            "depth": 0,
            "params": []
          },
          {
            "fn": "is_dma_buf_file",
            "treeLbl": "3. is_dma_buf_file",
            "funcKey": "dma_buf_c:is_dma_buf_file",
            "line": "dma-buf.c:682",
            "sub": "file->f_op == &dma_buf_fops",
            "depth": 0,
            "params": []
          },
          {
            "fn": "dma_buf_begin_cpu_access",
            "treeLbl": "4. dma_buf_begin_cpu_access",
            "funcKey": "dma_buf_c:dma_buf_begin_cpu_access",
            "line": "dma-buf.c:1567",
            "sub": "ops->begin_cpu_access + 栅栏等待",
            "depth": 0,
            "params": []
          },
          {
            "fn": "dma_buf_end_cpu_access",
            "treeLbl": "5. dma_buf_end_cpu_access",
            "funcKey": "dma_buf_c:dma_buf_end_cpu_access",
            "line": "dma-buf.c:1603",
            "sub": "ops->end_cpu_access 回写 Cache",
            "depth": 0,
            "params": []
          },
          {
            "fn": "dma_buf_mmap",
            "treeLbl": "6. dma_buf_mmap",
            "funcKey": "dma_buf_c:dma_buf_mmap",
            "line": "dma-buf.c:1634",
            "sub": "vma_set_file + ops->mmap",
            "depth": 0,
            "params": []
          },
          {
            "fn": "dma_buf_poll",
            "treeLbl": "7. dma_buf_poll",
            "funcKey": "dma_buf_c:dma_buf_poll",
            "line": "dma-buf.c:258",
            "sub": "poll_wait + resv cb_in/out",
            "depth": 0,
            "params": []
          },
          {
            "fn": "dma_buf_vmap",
            "treeLbl": "8. dma_buf_vmap",
            "funcKey": "dma_buf_c:dma_buf_vmap",
            "line": "dma-buf.c:1677",
            "sub": "vmapping_counter + ops->vmap",
            "depth": 0,
            "params": []
          },
          {
            "fn": "dma_buf_vunmap",
            "treeLbl": "9. dma_buf_vunmap",
            "funcKey": "dma_buf_c:dma_buf_vunmap",
            "line": "dma-buf.c:1746",
            "sub": "vmapping_counter-- + ops->vunmap",
            "depth": 0,
            "params": []
          },
          {
            "fn": "dma_buf_get_parent",
            "treeLbl": "10. dma_buf_get_parent",
            "funcKey": "dma_buf_c:dma_buf_get_parent",
            "line": "dma-buf.c:929",
            "sub": "★BSP ops->get_parent(dmabuf)",
            "depth": 0,
            "params": []
          },
          {
            "fn": "dma_buf_show_fdinfo",
            "treeLbl": "11. dma_buf_show_fdinfo",
            "funcKey": "dma_buf_c:dma_buf_show_fdinfo",
            "line": "dma-buf.c:655",
            "sub": "输出 /proc/pid/fdinfo/<fd>",
            "depth": 0,
            "params": []
          },
          {
            "fn": "dma_buf_init",
            "treeLbl": "12. dma_buf_init",
            "funcKey": "dma_buf_c:dma_buf_init",
            "line": "dma-buf.c:1885",
            "sub": "subsys_initcall: 挂载 anon_inode + procfs/sysfs",
            "depth": 0,
            "params": []
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "同文件 API"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "同文件 API"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "dispatch",
            "label": "同文件 API"
          },
          {
            "from": 3,
            "to": 4,
            "kind": "dispatch",
            "label": "同文件 API"
          },
          {
            "from": 4,
            "to": 5,
            "kind": "dispatch",
            "label": "同文件 API"
          },
          {
            "from": 5,
            "to": 6,
            "kind": "dispatch",
            "label": "同文件 API"
          },
          {
            "from": 6,
            "to": 7,
            "kind": "dispatch",
            "label": "同文件 API"
          },
          {
            "from": 7,
            "to": 8,
            "kind": "dispatch",
            "label": "同文件 API"
          },
          {
            "from": 8,
            "to": 9,
            "kind": "dispatch",
            "label": "同文件 API"
          },
          {
            "from": 9,
            "to": 10,
            "kind": "dispatch",
            "label": "同文件 API"
          },
          {
            "from": 10,
            "to": 11,
            "kind": "dispatch",
            "label": "同文件 API"
          }
        ],
        "beats": [
          {
            "label": "1/12 dma_buf_get",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dma_buf_c:dma_buf_get",
            "hl": [
              889,
              894,
              899
            ],
            "note": "由 fd 获取 struct file 并校验 f_op == &dma_buf_fops 后返回 struct dma_buf *。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op",
                    "private_data"
                  ],
                  "overrides": {
                    "f_op": "&dma_buf_fops"
                  }
                },
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "file",
                    "ops"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "fget(4) → dmabuf*",
                "dev": [],
                "sys": [],
                "proc": [
                  "/proc/self/fd/4 → &dma_buf_fops"
                ]
              }
            }
          },
          {
            "label": "2/12 dma_buf_put",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "dma_buf_c:dma_buf_put",
            "hl": [
              915,
              918
            ],
            "note": "归还一次 struct file 引用计数；f_count 归零时触发 dma_buf_file_release。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "file"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_count"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "~ fput(dmabuf->file)",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ /proc/self/fd/4 (f_count--)"
                ]
              }
            }
          },
          {
            "label": "3/12 is_dma_buf_file",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "dma_buf_c:is_dma_buf_file",
            "hl": [
              682,
              684
            ],
            "note": "O(1) 指针判等校验该 struct file 是否属于 DMA-BUF 匿名文件类型。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op"
                  ],
                  "overrides": {
                    "f_op": "&dma_buf_fops"
                  }
                }
              ],
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "校验 f_op == &dma_buf_fops",
                "dev": [],
                "sys": [],
                "proc": [
                  "/proc/self/fd/4 [&dma_buf_fops]"
                ]
              }
            }
          },
          {
            "label": "4/12 dma_buf_begin_cpu_access",
            "activeNodeIdx": 3,
            "activeEdgeIdx": 2,
            "funcKey": "dma_buf_c:dma_buf_begin_cpu_access",
            "hl": [
              1577,
              1578,
              1585
            ],
            "note": "先调 heap 回调刷 CPU Cache，再等待 dma_resv 上的独占/共享 fence 完成。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "ops",
                    "resv"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf_ops",
                  "highlightFields": [
                    "begin_cpu_access"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "CPU 读前同步 Cache/Fence",
                "dev": [],
                "sys": [],
                "proc": [
                  "/proc/self/fd/4"
                ]
              }
            }
          },
          {
            "label": "5/12 dma_buf_end_cpu_access",
            "activeNodeIdx": 4,
            "activeEdgeIdx": 3,
            "funcKey": "dma_buf_c:dma_buf_end_cpu_access",
            "hl": [
              1612,
              1613
            ],
            "note": "CPU 访问结束，调用 ops->end_cpu_access 将脏页刷回物理 DRAM。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "ops"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf_ops",
                  "highlightFields": [
                    "end_cpu_access"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "CPU 写后刷回设备 Cache",
                "dev": [],
                "sys": [],
                "proc": [
                  "/proc/self/fd/4"
                ]
              }
            }
          },
          {
            "label": "6/12 dma_buf_mmap",
            "activeNodeIdx": 5,
            "activeEdgeIdx": 4,
            "funcKey": "dma_buf_c:dma_buf_mmap",
            "hl": [
              1641,
              1654,
              1657
            ],
            "note": "校检越界并调用 vma_set_file(vma, dmabuf->file)，再委托 ops->mmap 映射页表。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "vm_area_struct",
                  "highlightFields": [
                    "vm_file",
                    "vm_pgoff",
                    "vm_ops"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "file",
                    "size",
                    "ops"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "~ vma->vm_file = dmabuf->file",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ /proc/self/maps (dmabuf VMA)"
                ]
              }
            }
          },
          {
            "label": "7/12 dma_buf_poll",
            "activeNodeIdx": 6,
            "activeEdgeIdx": 5,
            "funcKey": "dma_buf_c:dma_buf_poll",
            "hl": [
              270,
              293,
              316
            ],
            "note": "将等待队列挂入 dmabuf->poll 并向 dmabuf->resv 订阅 fence 完成回调。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "poll",
                    "resv",
                    "cb_in",
                    "cb_out"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf_poll_cb_t",
                  "highlightFields": [
                    "cb",
                    "active"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "~ poll_wait + dma_resv cb",
                "dev": [],
                "sys": [],
                "proc": [
                  "/proc/self/fd/4 (poll/epoll)"
                ]
              }
            }
          },
          {
            "label": "8/12 dma_buf_vmap",
            "activeNodeIdx": 7,
            "activeEdgeIdx": 6,
            "funcKey": "dma_buf_c:dma_buf_vmap",
            "hl": [
              1692,
              1701,
              1705
            ],
            "note": "维护内核态 vmap 引用计数；首次调用转调 ops->vmap 建立连续内核虚拟地址。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "vmap_ptr",
                    "vmapping_counter",
                    "ops"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "iosys_map",
                  "highlightFields": [
                    "vaddr",
                    "is_iomem"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "~ vmap_ptr 映射就绪",
                "dev": [],
                "sys": [],
                "proc": [
                  "/proc/self/fd/4"
                ]
              }
            }
          },
          {
            "label": "9/12 dma_buf_vunmap",
            "activeNodeIdx": 8,
            "activeEdgeIdx": 7,
            "funcKey": "dma_buf_c:dma_buf_vunmap",
            "hl": [
              1757,
              1759,
              1760
            ],
            "note": "递减 vmapping_counter，归零时调用 ops->vunmap 并清空 vmap_ptr。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "vmap_ptr",
                    "vmapping_counter"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "iosys_map",
                  "highlightFields": [
                    "vaddr"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "~ vmap_ptr 归零清空",
                "dev": [],
                "sys": [],
                "proc": [
                  "/proc/self/fd/4"
                ]
              }
            }
          },
          {
            "label": "10/12 dma_buf_get_parent",
            "activeNodeIdx": 9,
            "activeEdgeIdx": 8,
            "funcKey": "dma_buf_c:dma_buf_get_parent",
            "hl": [
              931,
              934
            ],
            "note": "[公司扩展] 返回子视图所属的母 dma_buf *，供多通道大块切分场景追踪所有权。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "ops",
                    "priv"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_buf_ops",
                  "highlightFields": [
                    "get_parent"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "get_parent → 母 dmabuf*",
                "dev": [],
                "sys": [],
                "proc": [
                  "/proc/self/fd/4"
                ]
              }
            }
          },
          {
            "label": "11/12 dma_buf_show_fdinfo",
            "activeNodeIdx": 10,
            "activeEdgeIdx": 9,
            "funcKey": "dma_buf_c:dma_buf_show_fdinfo",
            "hl": [
              659,
              661,
              662,
              665
            ],
            "note": "用户读取 /proc/self/fdinfo/4 时调用此回调，格式化打印 size / count / exp_name / name。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "dma_buf",
                  "highlightFields": [
                    "size",
                    "exp_name",
                    "name"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "~ /proc/self/fdinfo/4",
                "badgeCls": "diff-mod",
                "dev": [],
                "sys": [],
                "proc": [
                  "~ /proc/self/fdinfo/4 (size/exp_name/name)"
                ]
              }
            }
          },
          {
            "label": "12/12 dma_buf_init",
            "activeNodeIdx": 11,
            "activeEdgeIdx": 10,
            "funcKey": "dma_buf_c:dma_buf_init",
            "hl": [
              1889,
              1893,
              1897,
              1898,
              1899,
              1900
            ],
            "note": "系统启动初始化 dma_buf 子系统：建 /sys/kernel/dmabuf、kern_mount anon_inodefs、初始化 db_list 及 debugfs/procfs。",
            "mounts": [
              "anon",
              "list",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "list_head",
                  "highlightFields": [
                    "next",
                    "prev"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "+ /sys/kernel/dmabuf & /proc/umap",
                "badgeCls": "diff-add",
                "dev": [
                  "+ /dev/umap [10:125]"
                ],
                "sys": [
                  "+ /sys/kernel/dmabuf/buffers/",
                  "+ /sys/kernel/debug/dma_buf/"
                ],
                "proc": [
                  "+ /proc/umap/dma_buf/bufinfo",
                  "+ /proc/umap/dma_buf/heapinfo"
                ]
              }
            }
          }
        ],
        "isCallbackSet": true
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
        "beatIdx": 2,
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
        "beatIdx": 2,
        "kind": "hop"
      },
      {
        "fn": "__unregister_chrdev_region",
        "line": 171,
        "chainId": "ch_chr_del",
        "beatIdx": 2,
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
                    "f_path",
                    "struct path { mnt; dentry; }",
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
                    "f_path",
                    "struct path { mnt; dentry; }",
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
                    "NULL→&carveout_heap"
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              },
              "structs": [
                {
                  "structId": "inode",
                  "highlightFields": [
                    "i_rdev",
                    "i_cdev"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op"
                  ],
                  "overrides": {
                    "f_op": "&def_chr_fops"
                  }
                }
              ]
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "struct",
              "shell"
            ]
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/dma_heap/carveout-heap"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              },
              "structs": [
                {
                  "structId": "cdev",
                  "highlightFields": [
                    "kobj",
                    "owner",
                    "ops"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "struct",
              "shell"
            ]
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
                "priv": "slots[0]→&carveout",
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
              },
              "structs": [
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op"
                  ],
                  "overrides": {
                    "f_op": "&dma_heap_fops (replace_fops)"
                  }
                },
                {
                  "structId": "inode",
                  "highlightFields": [
                    "i_cdev"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "struct",
              "shell"
            ]
          }
        ]
      },
      "ch_chr_alloc": {
        "id": "ch_chr_alloc",
        "title": "alloc_chrdev_region(L236) → __register_chrdev_region(L96) → find_dynamic_major(L65)",
        "mounts": [
          "chrdevs",
          "cdev_map",
          "struct",
          "shell"
        ],
        "mountNames": [
          "ArrayTableStack3D(chrdevs[255])",
          "CdevMapProbesRack3D(probes[250]=NULL)",
          "StructTower3D(char_device_struct)",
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
                "badge": "扫描 chrdevs[254..234]",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc (扫描空闲主设备号)"
                ]
              },
              "chrdevs": {
                "id": "chrdevs",
                "accent": "emerald",
                "hdrLabel": "① static struct char_device_struct\n*chrdevs[255]",
                "metaTitle": "chrdevs[255] —— 字符设备主号占号哈希数组 (fs/char_dev.c:30)",
                "colHeader": "下标 [major%255] → struct char_device_struct *",
                "structId": "char_device_struct",
                "desc": "static struct char_device_struct *chrdevs[255]：以1列多行数组表表征。alloc_chrdev_region/unregister_chrdev_region 只读写此表；cdev_map->probes[255] 是另一张独立路由表。",
                "loc": "fs/char_dev.c:30-37,96-145,171-189,236,311",
                "rows": [
                  {
                    "key": "m1",
                    "idxLbl": "[1]",
                    "label": "[1] mem\n0..255 (固定主号)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "m10",
                    "idxLbl": "[10]",
                    "label": "[10] misc\n0..255 (杂项框架)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "gap",
                    "idxLbl": "...",
                    "label": "… chrdevs[11..249] …\n空槽或其它驱动",
                    "state": "ellipsis"
                  },
                  {
                    "key": "m250",
                    "idxLbl": "[250]",
                    "label": "[250] find_dynamic_major\n由 254 向下扫空槽 ★",
                    "state": "mod",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "m254",
                    "idxLbl": "[254]",
                    "label": "[254] (空闲槽位)\nNULL",
                    "state": "empty",
                    "structId": "char_device_struct"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "char_device_struct",
                  "highlightFields": [
                    "major",
                    "baseminor",
                    "minorct",
                    "name",
                    "cdev"
                  ],
                  "overrides": {
                    "major": "0 (动态申请)",
                    "baseminor": "0",
                    "minorct": "128",
                    "name": "\"dma_heap\"",
                    "cdev": "NULL"
                  }
                }
              ]
            },
            "mounts": [
              "chrdevs",
              "cdev_map",
              "struct",
              "shell"
            ],
            "focusBay": "chrdevs"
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
                "badge": "+ chrdevs[250] 占号成功",
                "badgeCls": "diff-add",
                "dev": [
                  "/dev/ (尚无 dma_heap/)"
                ],
                "sys": [],
                "proc": [
                  "+ /proc/devices: 250 dma_heap"
                ]
              },
              "chrdevs": {
                "id": "chrdevs",
                "accent": "emerald",
                "hdrLabel": "① static struct char_device_struct\n*chrdevs[255]",
                "metaTitle": "chrdevs[255] —— 字符设备主号占号哈希数组 (fs/char_dev.c:30)",
                "colHeader": "下标 [major%255] → struct char_device_struct *",
                "structId": "char_device_struct",
                "desc": "static struct char_device_struct *chrdevs[255]：以1列多行数组表表征。alloc_chrdev_region/unregister_chrdev_region 只读写此表；cdev_map->probes[255] 是另一张独立路由表。",
                "loc": "fs/char_dev.c:30-37,96-145,171-189,236,311",
                "rows": [
                  {
                    "key": "m1",
                    "idxLbl": "[1]",
                    "label": "[1] mem\n0..255 (固定主号)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "m10",
                    "idxLbl": "[10]",
                    "label": "[10] misc\n0..255 (杂项框架)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "gap",
                    "idxLbl": "...",
                    "label": "… chrdevs[11..249] …\n空槽或其它驱动",
                    "state": "ellipsis"
                  },
                  {
                    "key": "m250",
                    "idxLbl": "[250]",
                    "label": "+ [250] \"dma_heap\"\nminor 0..127 (cdev=NULL)",
                    "state": "add",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "m254",
                    "idxLbl": "[254]",
                    "label": "[254] (空闲槽位)\nNULL",
                    "state": "empty",
                    "structId": "char_device_struct"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "char_device_struct",
                  "highlightFields": [
                    "major",
                    "baseminor",
                    "minorct",
                    "name",
                    "cdev"
                  ],
                  "overrides": {
                    "major": "250 (find_dynamic_major)",
                    "baseminor": "0",
                    "minorct": "128",
                    "name": "\"dma_heap\"",
                    "cdev": "NULL"
                  }
                }
              ]
            },
            "mounts": [
              "chrdevs",
              "cdev_map",
              "struct",
              "shell"
            ],
            "focusBay": "chrdevs"
          }
        ]
      },
      "ch_chr_add": {
        "id": "ch_chr_add",
        "title": "cdev_init(L658) + cdev_add(L479) → kobj_map(cdev_map) 写入 probes[250]",
        "mounts": [
          "chrdevs",
          "cdev_map",
          "vfs",
          "devtmpfs_tree",
          "struct",
          "shell"
        ],
        "mountNames": [
          "ArrayTableStack3D(chrdevs[255])",
          "CdevMapProbesRack3D",
          "VfsTripleMatrix3D",
          "DevtmpfsWoodTree3D",
          "StructTower3D",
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
          },
          {
            "fn": "C: cdev_device_add",
            "funcKey": "char_dev_c:cdev_device_add",
            "line": "char_dev.c:544",
            "sub": "cdev_add + device_add",
            "params": [
              {
                "name": "cdev",
                "type": "struct cdev *",
                "val": "&heap->heap_cdev",
                "structId": "cdev"
              },
              {
                "name": "dev",
                "type": "struct device *",
                "val": "heap->heap_dev",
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
            "label": "L491 kobj_map 存入 p->get/lock"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "dispatch",
            "label": "合一封装 cdev_add + device_add"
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
                "badge": "+ probes[250] 插柱",
                "badgeCls": "diff-add",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap (probes[250] 已就绪)"
                ]
              },
              "chrdevs": {
                "id": "chrdevs",
                "accent": "emerald",
                "hdrLabel": "① static struct char_device_struct\n*chrdevs[255]",
                "metaTitle": "chrdevs[255] —— 字符设备主号占号哈希数组 (fs/char_dev.c:30)",
                "colHeader": "下标 [major%255] → struct char_device_struct *",
                "structId": "char_device_struct",
                "desc": "static struct char_device_struct *chrdevs[255]：以1列多行数组表表征。alloc_chrdev_region/unregister_chrdev_region 只读写此表；cdev_map->probes[255] 是另一张独立路由表。",
                "loc": "fs/char_dev.c:30-37,96-145,171-189,236,311",
                "rows": [
                  {
                    "key": "m1",
                    "idxLbl": "[1]",
                    "label": "[1] mem\n0..255 (固定主号)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "m10",
                    "idxLbl": "[10]",
                    "label": "[10] misc\n0..255 (杂项框架)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "gap",
                    "idxLbl": "...",
                    "label": "… chrdevs[11..249] …\n空槽或其它驱动",
                    "state": "ellipsis"
                  },
                  {
                    "key": "m250",
                    "idxLbl": "[250]",
                    "label": "[250] \"dma_heap\"\nminor 0..127 (cdev→&heap_cdev)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "m254",
                    "idxLbl": "[254]",
                    "label": "[254] (空闲槽位)\nNULL",
                    "state": "empty",
                    "structId": "char_device_struct"
                  }
                ]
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
                    "ops": "&dma_heap_fops",
                    "dev": "250:0",
                    "count": "1"
                  }
                },
                {
                  "structId": "probe",
                  "highlightFields": [
                    "dev",
                    "range",
                    "data",
                    "get"
                  ],
                  "overrides": {
                    "dev": "250:0",
                    "range": "1",
                    "data": "heap_cdev"
                  }
                }
              ]
            },
            "mounts": [
              "chrdevs",
              "cdev_map",
              "struct",
              "shell"
            ]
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
                "badge": "exact_match → &p->kobj",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              },
              "structs": [
                {
                  "structId": "probe",
                  "highlightFields": [
                    "get",
                    "lock",
                    "data"
                  ],
                  "overrides": {
                    "get": "exact_match",
                    "lock": "exact_lock",
                    "data": "&heap->heap_cdev"
                  }
                }
              ]
            },
            "mounts": [
              "cdev_map",
              "struct",
              "shell"
            ]
          },
          {
            "label": "3/3 L544 cdev_device_add",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "char_dev_c:cdev_device_add",
            "hl": [
              549,
              551,
              556
            ],
            "note": "先调 cdev_add() 把驱动挂进 cdev_map->probes[]，再调 device_add() 触发 devtmpfs 与 sysfs 建节点。",
            "mounts": [
              "cdev_map",
              "vfs",
              "devtmpfs_tree",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "cdev",
                  "highlightFields": [
                    "dev",
                    "ops",
                    "kobj"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "device",
                  "highlightFields": [
                    "devt",
                    "kobj"
                  ],
                  "overrides": {}
                }
              ],
              "cdev": {
                "mode": "pillars4",
                "lit": "pillar0"
              },
              "vfs": {
                "stage": "dev_ready",
                "focusRow": "carveout-heap"
              },
              "wood": {
                "stage": "dev_ready"
              },
              "shell": {
                "badge": "+ /dev & /sys 节点诞生",
                "badgeCls": "diff-add",
                "dev": [
                  "+ /dev/dma_heap/",
                  "+ /dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "+ /sys/class/dma_heap/carveout-heap"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap"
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
          "chrdevs",
          "struct",
          "shell"
        ],
        "mountNames": [
          "CdevMapProbesRack3D",
          "ArrayTableStack3D(chrdevs[255])",
          "StructTower3D",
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
          },
          {
            "fn": "C: unregister_chrdev_region",
            "funcKey": "char_dev_c:unregister_chrdev_region",
            "line": "char_dev.c:311",
            "sub": "__unregister → kfree(cd)",
            "params": [
              {
                "name": "from",
                "type": "dev_t",
                "val": "250:0"
              },
              {
                "name": "count",
                "type": "unsigned",
                "val": "128"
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
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "后续归还 chrdevs[250]"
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
                "badge": "- cdev_del 摘槽",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/mem [1:1]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap (cdev_unmap 摘除 probes[250])"
                ]
              },
              "structs": [
                {
                  "structId": "cdev",
                  "highlightFields": [
                    "dev",
                    "count",
                    "kobj"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "cdev_map",
              "struct",
              "shell"
            ]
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
                "badge": "- kobj_unmap",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/mem [1:1]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 250 dma_heap (probes[250] 清空)"
                ]
              },
              "structs": [
                {
                  "structId": "kobj_map",
                  "highlightFields": [
                    "probes",
                    "lock"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "cdev_map",
              "struct",
              "shell"
            ]
          },
          {
            "label": "3/3 L311 unregister_chrdev_region",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "char_dev_c:unregister_chrdev_region",
            "hl": [
              320
            ],
            "note": "模块卸载调用 __unregister_chrdev_region() 从 chrdevs[250] 摘除并 kfree(cd)，彻底归还主设备号 250。",
            "mounts": [
              "chrdevs",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "char_device_struct",
                  "highlightFields": [
                    "major",
                    "baseminor",
                    "minorct",
                    "name"
                  ],
                  "overrides": {
                    "major": "250 (待释放)",
                    "name": "\"dma_heap\""
                  }
                }
              ],
              "chrdevs": {
                "id": "chrdevs",
                "accent": "emerald",
                "hdrLabel": "① static struct char_device_struct\n*chrdevs[255]",
                "metaTitle": "chrdevs[255] —— 字符设备主号占号哈希数组 (fs/char_dev.c:30)",
                "colHeader": "下标 [major%255] → struct char_device_struct *",
                "structId": "char_device_struct",
                "desc": "static struct char_device_struct *chrdevs[255]：以1列多行数组表表征。alloc_chrdev_region/unregister_chrdev_region 只读写此表；cdev_map->probes[255] 是另一张独立路由表。",
                "loc": "fs/char_dev.c:30-37,96-145,171-189,236,311",
                "rows": [
                  {
                    "key": "m1",
                    "idxLbl": "[1]",
                    "label": "[1] mem\n0..255 (固定主号)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "m10",
                    "idxLbl": "[10]",
                    "label": "[10] misc\n0..255 (杂项框架)",
                    "state": "used",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "gap",
                    "idxLbl": "...",
                    "label": "… chrdevs[11..249] …\n空槽或其它驱动",
                    "state": "ellipsis"
                  },
                  {
                    "key": "m250",
                    "idxLbl": "[250]",
                    "label": "- [250] \"dma_heap\"\n已摘链表并 kfree(cd)",
                    "state": "del",
                    "structId": "char_device_struct"
                  },
                  {
                    "key": "m254",
                    "idxLbl": "[254]",
                    "label": "[254] (空闲槽位)\nNULL",
                    "state": "empty",
                    "structId": "char_device_struct"
                  }
                ]
              },
              "shell": {
                "badge": "- chrdevs[250] 释放",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "- /proc/devices: 250 dma_heap (主号归还)"
                ]
              }
            },
            "focusBay": "chrdevs"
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "structs": [
                {
                  "structId": "device",
                  "highlightFields": [
                    "devt",
                    "class",
                    "kobj"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "devtmpfs_tree",
              "vfs",
              "struct",
              "shell"
            ]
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "structs": [
                {
                  "structId": "dentry",
                  "highlightFields": [
                    "d_name",
                    "d_parent"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "devtmpfs_tree",
              "vfs",
              "struct",
              "shell"
            ]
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
                "badge": "+ /dev/dma_heap/carveout-heap",
                "badgeCls": "diff-add",
                "dev": [
                  "+ /dev/dma_heap/",
                  "+ /dev/dma_heap/carveout-heap [250:0]"
                ],
                "sys": [
                  "+ /sys/class/dma_heap/carveout-heap"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              },
              "structs": [
                {
                  "structId": "dentry",
                  "highlightFields": [
                    "d_name",
                    "d_inode"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "inode",
                  "highlightFields": [
                    "i_rdev",
                    "i_fop"
                  ],
                  "overrides": {
                    "i_fop": "&def_chr_fops"
                  }
                }
              ]
            },
            "mounts": [
              "devtmpfs_tree",
              "vfs",
              "struct",
              "shell"
            ]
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "structs": [
                {
                  "structId": "device",
                  "highlightFields": [
                    "devt",
                    "kobj"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "devtmpfs_tree",
              "vfs",
              "struct",
              "shell"
            ]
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
                "proc": [
                  "/proc/devices: 250 dma_heap"
                ]
              },
              "structs": [
                {
                  "structId": "dentry",
                  "highlightFields": [
                    "d_name",
                    "d_inode"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "inode",
                  "highlightFields": [
                    "i_rdev"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "devtmpfs_tree",
              "vfs",
              "struct",
              "shell"
            ]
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
        "beatIdx": 1,
        "kind": "single"
      },
      {
        "fn": "system_heap_do_vmap",
        "line": 217,
        "chainId": "ch_sys_ops",
        "beatIdx": 1,
        "kind": "hop"
      },
      {
        "fn": "system_heap_dma_buf_release",
        "line": 284,
        "chainId": "ch_sys_ops",
        "beatIdx": 2,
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
          "XArray(slots[2])",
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
                "badge": "+ /dev/dma_heap/system [250:2]",
                "badgeCls": "diff-add",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]",
                  "/dev/dma_heap/carveout-heap-cacheable [250:1]",
                  "+ /dev/dma_heap/system [250:2]"
                ],
                "sys": [
                  "+ /sys/class/dma_heap/system -> ../../devices/virtual/dma_heap/system"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap (probes[250]→3柱)"
                ]
              },
              "structs": [
                {
                  "structId": "dma_heap_export_info",
                  "highlightFields": [
                    "name",
                    "ops"
                  ],
                  "overrides": {
                    "name": "\"system\"",
                    "ops": "&system_heap_ops"
                  }
                },
                {
                  "structId": "dma_heap",
                  "highlightFields": [
                    "heap_devt",
                    "name",
                    "ops"
                  ],
                  "overrides": {
                    "heap_devt": "MKDEV(250, 2)"
                  }
                }
              ]
            },
            "mounts": [
              "xarray",
              "cdev_map",
              "vfs",
              "struct",
              "shell"
            ]
          }
        ]
      },
      "ch_sys_alloc": {
        "id": "ch_sys_alloc",
        "title": "system_heap_allocate(L334) → alloc_largest_available(L314) [Buddy 拼散页 → dma_buf_export]",
        "mounts": [
          "genpool",
          "xarray",
          "anon",
          "shell"
        ],
        "mountNames": [
          "GenPoolMemory3D(SgTable散页池)",
          "XArrayDispatchRack3D",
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
                "val": "&system_heap (slots[2])",
                "structId": "dma_heap",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"system\""
                  ],
                  [
                    "ops",
                    "const struct dma_heap_ops *",
                    "&system_heap_ops"
                  ],
                  [
                    "priv",
                    "void *",
                    "NULL"
                  ],
                  [
                    "heap_devt",
                    "dev_t",
                    "MKDEV(250, 2)"
                  ]
                ]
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
          },
          {
            "from": 1,
            "to": 0,
            "kind": "return",
            "label": "页链表组装 sg_table→export"
          }
        ],
        "beats": [
          {
            "label": "1/3 A:system_heap_allocate入口",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "system_heap_c:system_heap_allocate",
            "hl": [
              334,
              344,
              371
            ],
            "note": "L334 进入 system_heap_allocate() 初始化 pages 链表并在 L371 循环调用 alloc_largest_available()。",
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "genpool": {
                "mode": "sgtable",
                "hdrLabel": "SgTablePages3D (Buddy散页 → sg_table)",
                "topLeftActive": true,
                "topLeftLabel": "buffer=kzalloc\nINIT_LIST(pages)",
                "topRightActive": false,
                "topRightLabel": "Buddy Page Pools\n[Order 8|4|0]",
                "topLink": false,
                "hasChunk": false,
                "chunkState": "empty",
                "chunkLabel": "(L371 alloc_largest_available 循环尚未执行)",
                "lit": "priv",
                "botLeftActive": false,
                "botLeftLabel": "(sg_alloc_table 未调)",
                "botRightActive": false,
                "botRightLabel": "(dma_buf_export 未调)"
              },
              "structs": [
                {
                  "structId": "system_heap_buffer",
                  "highlightFields": [
                    "heap",
                    "sg_table",
                    "len"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "sg_table",
                  "highlightFields": [
                    "sgl",
                    "nents",
                    "orig_nents"
                  ],
                  "overrides": {}
                }
              ]
            },
            "focusBay": "genpool",
            "mounts": [
              "genpool",
              "xarray",
              "anon",
              "struct",
              "shell"
            ]
          },
          {
            "label": "2/3 B:alloc_largest_available",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "genpool": {
                "mode": "sgtable",
                "hdrLabel": "SgTablePages3D (Buddy散页聚拢中)",
                "topLeftActive": true,
                "topLeftLabel": "buffer=kzalloc\npages链增长中",
                "topRightActive": true,
                "topRightLabel": "Buddy Page Pools\n[Order 8|4|0] ★",
                "topLink": true,
                "hasChunk": true,
                "chunkState": "alloc",
                "segCount": 6,
                "allocCount": 4,
                "chunkLabel": "已采集 4 段 Buddy struct page → lru 链表",
                "lit": "chunk",
                "botLeftActive": false,
                "botLeftLabel": "(待 L382 sg_alloc_table)",
                "botRightActive": false,
                "botRightLabel": "(待 L398 export)"
              },
              "structs": [
                {
                  "structId": "system_heap_buffer",
                  "highlightFields": [
                    "heap",
                    "sg_table",
                    "len"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "sg_table",
                  "highlightFields": [
                    "sgl",
                    "nents",
                    "orig_nents"
                  ],
                  "overrides": {}
                }
              ]
            },
            "focusBay": "genpool",
            "mounts": [
              "genpool",
              "xarray",
              "anon",
              "struct",
              "shell"
            ]
          },
          {
            "label": "3/3 A:sg_table→dma_buf_export",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "system_heap_c:system_heap_allocate",
            "hl": [
              382,
              387,
              398
            ],
            "note": "回到 system_heap_allocate L382 写入 buffer->sg_table 后 L398 调 dma_buf_export 产出匿名 dmabuf！",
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
                "badge": "+ dmabuf (exp=\"system\")",
                "badgeCls": "diff-add",
                "dev": [
                  "/dev/dma_heap/system [250:2]"
                ],
                "sys": [],
                "proc": [
                  "+ /proc/dma_buf/bufinfo: anon:dmabuf (exp=system)"
                ]
              },
              "genpool": {
                "mode": "sgtable",
                "hdrLabel": "SgTablePages3D (sg_table 成品 → dmabuf)",
                "topLeftActive": true,
                "topLeftLabel": "buffer(len, sgt)\nattachments空",
                "topRightActive": true,
                "topRightLabel": "Buddy 散页已并表\n(i 个 scatterlist)",
                "topLink": true,
                "hasChunk": true,
                "chunkState": "mapped",
                "segCount": 6,
                "allocCount": 4,
                "chunkLabel": "sg_table->sgl[0..3] 散聚链表已就绪 → export",
                "lit": "chunk",
                "botLeftActive": true,
                "botLeftLabel": "sg_alloc_table(i)\nsg_set_page()",
                "botRightActive": true,
                "botRightLabel": "dma_buf_export\n(&system_heap_buf_ops)"
              },
              "structs": [
                {
                  "structId": "system_heap_buffer",
                  "highlightFields": [
                    "heap",
                    "sg_table",
                    "len"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "sg_table",
                  "highlightFields": [
                    "sgl",
                    "nents",
                    "orig_nents"
                  ],
                  "overrides": {}
                }
              ]
            },
            "focusBay": "genpool",
            "mounts": [
              "genpool",
              "xarray",
              "anon",
              "struct",
              "shell"
            ]
          }
        ]
      },
      "ch_sys_ops": {
        "id": "ch_sys_ops",
        "title": "system_heap dma_buf_ops (attach→dup_sg_table / vmap→do_vmap / release)",
        "mounts": [
          "anon",
          "genpool",
          "struct",
          "shell"
        ],
        "mountNames": [
          "AnonInodesFops3D",
          "GenPoolMemory3D(sg_table)",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "system_heap_attach",
            "treeLbl": "1. system_heap_attach + dup_sg_table",
            "funcKey": "system_heap_c:system_heap_attach",
            "line": "system_heap.c:82",
            "sub": "复制 sg_table 挂入 attachments",
            "depth": 0,
            "params": []
          },
          {
            "fn": "system_heap_vmap",
            "treeLbl": "2. system_heap_vmap → do_vmap",
            "funcKey": "system_heap_c:system_heap_vmap",
            "line": "system_heap.c:243",
            "sub": "离散页聚合成连续内核 VA",
            "depth": 0,
            "params": []
          },
          {
            "fn": "system_heap_dma_buf_release",
            "treeLbl": "3. system_heap_dma_buf_release",
            "funcKey": "system_heap_c:system_heap_dma_buf_release",
            "line": "system_heap.c:284",
            "sub": "__free_pages + sg_free_table + kfree",
            "depth": 0,
            "params": []
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "dma_buf_ops 并列回调"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "dma_buf_ops 并列回调"
          }
        ],
        "beats": [
          {
            "label": "1/3 system_heap_attach",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "system_heap_c:system_heap_attach",
            "hl": [
              93
            ],
            "note": "调用 dup_sg_table(&buffer->sg_table) 复制离散物理页散列表给外设 DMA 映射使用。",
            "mounts": [
              "anon",
              "genpool",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "system_heap_buffer",
                  "highlightFields": [
                    "sg_table",
                    "attachments"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "sg_table",
                  "highlightFields": [
                    "sgl",
                    "nents"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "dmabuf_ready"
              },
              "genpool": {
                "mode": "sgtable"
              },
              "shell": {
                "badge": "dup_sg_table",
                "dev": [
                  "/dev/dma_heap/system [250:2]"
                ],
                "sys": [],
                "proc": [
                  "/proc/dma_buf/bufinfo"
                ]
              }
            }
          },
          {
            "label": "2/3 system_heap_vmap",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "system_heap_c:system_heap_vmap",
            "hl": [
              256,
              262,
              263,
              264
            ],
            "note": "首次 vmap 时调用 system_heap_do_vmap 遍历 sg_table 收集全部 page*，通过 vmap() 映射为连续内核虚拟地址。",
            "mounts": [
              "anon",
              "genpool",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "system_heap_buffer",
                  "highlightFields": [
                    "vaddr",
                    "vmap_cnt",
                    "sg_table"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "iosys_map",
                  "highlightFields": [
                    "vaddr",
                    "is_iomem"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "dmabuf_ready"
              },
              "genpool": {
                "mode": "sgtable"
              },
              "shell": {
                "badge": "~ vmap 离散页映射",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/system [250:2]"
                ],
                "sys": [],
                "proc": [
                  "/proc/dma_buf/bufinfo"
                ]
              }
            }
          },
          {
            "label": "3/3 system_heap_release",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "system_heap_c:system_heap_dma_buf_release",
            "hl": [
              292,
              295,
              297,
              298
            ],
            "note": "引用归零销毁：遍历 sg_table 逐块 __free_pages 归还 Buddy 分配器，再 sg_free_table 并 kfree(buffer)。",
            "mounts": [
              "anon",
              "genpool",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "system_heap_buffer",
                  "highlightFields": [
                    "sg_table",
                    "len"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "sg_table",
                  "highlightFields": [
                    "sgl",
                    "nents"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "released"
              },
              "genpool": {
                "mode": "sgtable"
              },
              "shell": {
                "badge": "- __free_pages 归还 Buddy",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/dma_heap/system [250:2]"
                ],
                "sys": [],
                "proc": [
                  "- /proc/dma_buf/bufinfo (system dmabuf 已释放)"
                ]
              }
            }
          }
        ],
        "isCallbackSet": true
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
        "beatIdx": 1,
        "kind": "single"
      },
      {
        "fn": "cma_heap_dma_buf_release",
        "line": 260,
        "chainId": "ch_cma_ops",
        "beatIdx": 2,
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
          "XArray(slots[3])",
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
                "badge": "",
                "badgeCls": "",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/devices: 1 mem · 10 misc"
                ]
              },
              "structs": [
                {
                  "structId": "cma_heap",
                  "highlightFields": [
                    "cma",
                    "heap"
                  ],
                  "overrides": {}
                }
              ]
            },
            "mounts": [
              "xarray",
              "cdev_map",
              "vfs",
              "struct",
              "shell"
            ]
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
            "note": "L402 dma_heap_add 写入 M250 第 4 柱 (250:3) 与 slots[3]！",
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
                "badge": "+ /dev/dma_heap/linux,cma [250:3]",
                "badgeCls": "diff-add",
                "dev": [
                  "/dev/dma_heap/carveout-heap [250:0]",
                  "/dev/dma_heap/carveout-heap-cacheable [250:1]",
                  "/dev/dma_heap/system [250:2]",
                  "+ /dev/dma_heap/linux,cma [250:3]"
                ],
                "sys": [
                  "+ /sys/class/dma_heap/linux,cma -> ../../devices/virtual/dma_heap/linux,cma"
                ],
                "proc": [
                  "/proc/devices: 250 dma_heap (probes[250]→4柱)"
                ]
              },
              "structs": [
                {
                  "structId": "cma_heap",
                  "highlightFields": [
                    "cma",
                    "heap"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "dma_heap_export_info",
                  "highlightFields": [
                    "name",
                    "ops",
                    "priv"
                  ],
                  "overrides": {
                    "name": "\"linux,cma\""
                  }
                }
              ]
            },
            "mounts": [
              "xarray",
              "cdev_map",
              "vfs",
              "struct",
              "shell"
            ]
          }
        ]
      },
      "ch_cma_alloc": {
        "id": "ch_cma_alloc",
        "title": "cma_heap_allocate(L294) — CMA 连续页分配 + dma_buf_export",
        "mounts": [
          "genpool",
          "xarray",
          "anon",
          "shell"
        ],
        "mountNames": [
          "GenPoolMemory3D(CMA连续页池)",
          "XArrayDispatchRack3D",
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
                "val": "&cma_heap (slots[3])",
                "structId": "dma_heap",
                "members": [
                  [
                    "name",
                    "const char *",
                    "\"linux,cma\""
                  ],
                  [
                    "ops",
                    "const struct dma_heap_ops *",
                    "&cma_heap_ops"
                  ],
                  [
                    "priv",
                    "void *",
                    "struct cma_heap *"
                  ],
                  [
                    "heap_devt",
                    "dev_t",
                    "MKDEV(250, 3)"
                  ]
                ]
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
              },
              "genpool": {
                "mode": "cma",
                "hdrLabel": "CmaContiguousPool3D (cma_alloc 连续物理页)",
                "topLeftActive": true,
                "topLeftLabel": "buffer = kzalloc\nstruct cma *cma",
                "topRightActive": true,
                "topRightLabel": "cma_alloc(pagecnt)\n连续物理区间 ★",
                "topLink": true,
                "hasChunk": true,
                "chunkState": "alloc",
                "segCount": 8,
                "allocCount": 6,
                "chunkLabel": "cma_pages[0..N] 物理连续并已 memset(0) 清零",
                "lit": "chunk",
                "botLeftActive": true,
                "botLeftLabel": "kmalloc_array(pages)\n(&cma_pages[pg])",
                "botRightActive": true,
                "botRightLabel": "dma_buf_export\n(&cma_heap_buf_ops)",
                "totalCells": 32,
                "cols": 16,
                "order": 12,
                "pageKB": 4,
                "algo": "first_fit",
                "baseAddr": "0x0000_0004_0000_0000",
                "sizeLabel": "64 MB",
                "endAddr": "0x0000_0004_03ff_ffff",
                "windowLabel": "前 32 页视窗 [128 KB / 总 64 MB]",
                "memStack": [
                  {
                    "range": "0x0000_0004_0000_6000 ~ 0x0000_0004_03ff_ffff",
                    "size": "64 MB - 24 KB",
                    "desc": "CMA 连续区剩余空闲",
                    "pill": "🔵 FREE",
                    "edge": "top"
                  },
                  {
                    "range": "0x0000_0004_0000_0000 ~ 0x0000_0004_0000_5fff",
                    "size": "24 KB (6×4 KB)",
                    "desc": "cma_alloc 本次分配页",
                    "pill": "🟢 ALLOCATED",
                    "edge": "bot"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "cma_heap",
                  "highlightFields": [
                    "cma",
                    "heap"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "cma_heap_buffer",
                  "highlightFields": [
                    "cma_pages",
                    "pages",
                    "len",
                    "sg_table"
                  ],
                  "overrides": {}
                }
              ]
            },
            "focusBay": "genpool",
            "mounts": [
              "genpool",
              "xarray",
              "anon",
              "struct",
              "shell"
            ]
          }
        ]
      },
      "ch_cma_ops": {
        "id": "ch_cma_ops",
        "title": "cma_heap dma_buf_ops (vmap→do_vmap / get_phys_addr★ / release)",
        "mounts": [
          "anon",
          "struct",
          "shell"
        ],
        "mountNames": [
          "AnonInodesFops3D",
          "StructTower3D(cma_heap_buffer)",
          "LiveKernelStateShell3D"
        ],
        "nodes": [
          {
            "fn": "cma_heap_vmap",
            "treeLbl": "1. cma_heap_vmap → do_vmap",
            "funcKey": "cma_heap_c:cma_heap_vmap",
            "line": "cma_heap.c:205",
            "sub": "vmap(buffer->pages, pagecount)",
            "depth": 0,
            "params": []
          },
          {
            "fn": "cma_heap_get_phys_addr",
            "treeLbl": "2. cma_heap_get_phys_addr ★BSP",
            "funcKey": "cma_heap_c:cma_heap_get_phys_addr",
            "line": "cma_heap.c:246",
            "sub": "page_to_phys(cma_pages)",
            "depth": 0,
            "params": []
          },
          {
            "fn": "cma_heap_dma_buf_release",
            "treeLbl": "3. cma_heap_dma_buf_release",
            "funcKey": "cma_heap_c:cma_heap_dma_buf_release",
            "line": "cma_heap.c:260",
            "sub": "cma_release() 归还连续页",
            "depth": 0,
            "params": []
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "dma_buf_ops 并列回调"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "dma_buf_ops 并列回调"
          }
        ],
        "beats": [
          {
            "label": "1/3 cma_heap_vmap",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "cma_heap_c:cma_heap_vmap",
            "hl": [
              218,
              223,
              224,
              225
            ],
            "note": "调用 cma_heap_do_vmap 对连续 CMA 页建立内核虚拟映射并递增 vmap_cnt。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "cma_heap_buffer",
                  "highlightFields": [
                    "vaddr",
                    "vmap_cnt",
                    "pages",
                    "pagecount"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "iosys_map",
                  "highlightFields": [
                    "vaddr",
                    "is_iomem"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "dmabuf_ready"
              },
              "shell": {
                "badge": "~ cma_heap vmap",
                "badgeCls": "diff-mod",
                "dev": [
                  "/dev/dma_heap/linux,cma [250:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/dma_buf/bufinfo"
                ]
              }
            }
          },
          {
            "label": "2/3 cma_heap_get_phys_addr ★",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "cma_heap_c:cma_heap_get_phys_addr",
            "hl": [
              246,
              253,
              254
            ],
            "note": "[公司扩展] CMA 物理页连续，直接 *addr = page_to_phys(buffer->cma_pages) 返回物理基址。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "cma_heap_buffer",
                  "highlightFields": [
                    "cma_pages",
                    "len"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "ioctl_ready",
                "ioctlLit": "PHYS"
              },
              "shell": {
                "badge": "page_to_phys → addr/len",
                "dev": [
                  "/dev/dma_heap/linux,cma [250:3]"
                ],
                "sys": [],
                "proc": [
                  "/proc/dma_buf/bufinfo"
                ]
              }
            }
          },
          {
            "label": "3/3 cma_heap_release",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "cma_heap_c:cma_heap_dma_buf_release",
            "hl": [
              272,
              274,
              275
            ],
            "note": "销毁时释放 pages 数组，调用 cma_release() 归还连续保留页并 kfree(buffer)。",
            "mounts": [
              "anon",
              "struct",
              "shell"
            ],
            "modelState": {
              "structs": [
                {
                  "structId": "cma_heap_buffer",
                  "highlightFields": [
                    "cma_pages",
                    "pagecount",
                    "pages"
                  ],
                  "overrides": {}
                },
                {
                  "structId": "cma_heap",
                  "highlightFields": [
                    "cma"
                  ],
                  "overrides": {}
                }
              ],
              "anon": {
                "state": "released"
              },
              "shell": {
                "badge": "- cma_release 归还物理页",
                "badgeCls": "diff-del",
                "dev": [
                  "/dev/dma_heap/linux,cma [250:3]"
                ],
                "sys": [],
                "proc": [
                  "- /proc/dma_buf/bufinfo (cma dmabuf 已释放)"
                ]
              }
            }
          }
        ],
        "isCallbackSet": true
      }
    }
  }
];
