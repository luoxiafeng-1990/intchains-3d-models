/* ============================================================================
 * dma_heap_scenarios_data.js  (全栈上下调用->驱动 + 100% ModelLibrary3D 积木驱动)
 * 全项目 DMA-Heap 调用全景: S0(全栈总览) + S1..S6(真实仓内场景)
 * 所有 3D 模块 100% 来自 ModelLibrary3D (T01..T29), 零自定义占位轮子
 * ============================================================================ */
(function () {
  "use strict";
  window.DMA_HEAP_SCENARIOS_DATA = {
  "boardMeta": {
    "soc": "EA6530 (RISC-V)",
    "ddrPoolRange": "0x0000_0002_0000_1000 ~ 0x0000_0002_ffff_ffff",
    "ddrPoolBytes": 4294963200,
    "ddrPoolHuman": "4 GB - 4 KB (高32位固定 0x2)",
    "cmaRange": "0x0000_0000_7000_0000 ~ 0x0000_0000_77ff_ffff",
    "cmaBytes": 134217728,
    "cmaHuman": "128 MB (low 4GB)"
  },
  "callerInventory": [
    {
      "pkg": "libdec24 / libdec24-qa",
      "file": "dwl_linux.c / taco_vdec_chn_api.c / taco_jpeg_interface.c",
      "node": "carveout-heap (250:0) & -cacheable (250:1)",
      "size": "码流 1~32MB；解码DPB/PP按分辨率(~3.1MB/帧×N) + SUBFD 零拷贝一拆二",
      "logic": "码流纯硬件读走 uncached；输出图像/DPB 走 cacheable 并支持 PP0/PP1 SUBFD 子切片",
      "release": "槽位淘汰 DWLFreeBlock / 通道关闭 -> munmap + close(fd)"
    },
    {
      "pkg": "libenc24",
      "file": "ewl_x280_common.c / taco_jenc_interface.c",
      "node": "carveout-heap-cacheable (250:1)",
      "size": "视频编码按帧/重构缓冲动态分配；JPEG 启动预切 4MB×16=64MB 环形池",
      "logic": "JPEG 高频抓拍把 16 块 DDR 预先钉在池中，单帧借用复用免掉反复进内核 ioctl",
      "release": "单帧编完 Push 回池(不释放DDR)；模块销毁才关闭 16 个 fd；大于4MB独占块即时 close"
    },
    {
      "pkg": "taco-ffmpeg",
      "file": "tamediacodec_enc.c / tamediacodec_jpegenc.c / libavutil/frame.c",
      "node": "carveout-heap-cacheable (250:1)",
      "size": "编码输入按帧字节懒扩容；av_frame 按图像格式对齐大小",
      "logic": "编码器单块按需扩容复用；AVFrame 将 block fd 挂进 metadata 供下游零拷贝传递",
      "release": "编码实例销毁或 AVBufferRef 引用计数归零时 munmap + close(fd)"
    },
    {
      "pkg": "taco-pipeline",
      "file": "yolo11_detection_element.cpp / memory.cpp / common_utils.cpp",
      "node": "carveout-heap-cacheable (250:1) & carveout-heap (250:0)",
      "size": "AI预处理如 640×640 NV12 = 600KB (页对齐)；通用块按 alignedSize",
      "logic": "2D硬件 letterbox 直接写入 dma_buf 物理页，转成 Y/UV 两段物理地址直喂 NPU VIP",
      "release": "DmaBufferHandle / DmaMemoryBlock C++ RAII 作用域结束自动 munmap + close(fd)"
    },
    {
      "pkg": "ta-opencv & libmm",
      "file": "hal.cpp / ta_cv_image_api.c / ta_cv_jpeg_dec.c",
      "node": "carveout-heap-cacheable (250:1)",
      "size": "随 cv::Mat / ta_image 分辨率动态计算字节",
      "logic": "hal.cpp alloc 完拿到 dmabuf fd 后立刻 FreeDmabufHeapBufferAllocator(关掉/dev节点fd)，只留内存fd",
      "release": "cv::Mat 引用归零调用 HAL deallocate -> munmap + close(fd)"
    },
    {
      "pkg": "taco-sys & components",
      "file": "taco_sys_api.c / TacoMemoryProvider.cpp / TacoDisplayContext.cpp",
      "node": "carveout-heap (250:0)",
      "size": "按 blk_size / 帧大小申请，打名 DMA_BUF_SET_NAME_B = taco_blk_<fd>",
      "logic": "全系统公共 DMA 缓冲入口；以物理地址缓存映射 fd 并包装 blk_id 串接各组件",
      "release": "taco_sys_release_block / mmz_free -> close(fd)；进程退出 taco_sys_exit 自动兜底全清"
    },
    {
      "pkg": "taco-vo",
      "file": "ta_vo_dev.c / ta_vo_layer.c",
      "node": "carveout-heap-cacheable (250:1)",
      "size": "图层 fbdev smem_len (如 1080p ARGB 双缓冲 16.59MB) 或 queue_size 帧",
      "logic": "申请物理连续帧缓冲并用 FB_IOCTL_SET_DMA_INFO 把物理基址交给显示硬件扫描输出",
      "release": "VO 设备/图层销毁退出时解除映射并 close(disp_blk_id)"
    },
    {
      "pkg": "跨进程 / FastDDS (LookupByPhys)",
      "file": "libdmabufheap/BufferAllocator.cpp:236",
      "node": "/dev/carveout-lookup (10:126 · 0 alloc)",
      "size": "0 字节新分配！只按既有物理地址建新视图",
      "logic": "跳过 /dev/dma_heap/*，经 /dev/carveout-lookup 查 carveout_phys_map 得同属性新 fd (kref++)",
      "release": "原进程 close 不释放 DDR；等所有持有进程都 close 才彻底归还 gen_pool"
    }
  ],
  "scenarios": {
    "s0_fullstack": {
      "id": "s0_fullstack",
      "tabLabel": "S0 · 全栈上下调用->驱动总览",
      "sched": "L1 上层 App -> L2 HAL -> L3 ioctl -> L4 gen_pool -> L5 HW/Shell",
      "summary": {
        "who": "全仓 12 业务包 -> libdmabufheap/taco-sys -> dma_heap.c / carveout_heap.c",
        "openNode": "250:0 carveout-heap / 250:1 -cacheable / 10:126 carveout-lookup",
        "allocSize": "T01 全栈调用树 5 层贯通 + T15 角色拓扑 + T21 gen_pool 4GB 物理池",
        "releaseWhen": "L1 close(fd)/RAII -> L3 kref_put归零 -> L4 carveout_release/gen_pool_free"
      },
      "driverBigLogic": [
        "[L1->L2] 上层业务与 HAL (T01+T15): 业务确定分辨率/Cache需求，由 BufferAllocator/DWL/EWL 统一开节点。",
        "[L3 跨态门户] open/ioctl 分发 (T19+T25): Ring-3 经 VFS chrdev_open & dma_heap_ioctl 精准路由驱动操作。",
        "[L4->L5 驱动底层与 OS] gen_pool + Shell (T21+T16): carveout_heap 从 0x2_ 4GB 位图切页直喂硬件并在 /proc 显形。"
      ],
      "callers": [
        "L1 App: taco_vdec_chn / taco_jenc / yolo11_element / ta_vo",
        "L2 HAL: BufferAllocator::Alloc / DWLMalloc / DmabufHeapCreateMemPool",
        "L3 Sys: open(/dev/dma_heap/*) + ioctl(DMA_HEAP_IOCTL_ALLOC)",
        "L4 Drv: dma_heap_ioctl -> carveout_heap_do_allocate -> gen_pool_alloc",
        "L5 HW : 0x0000_0002_0000_1000.. DDR + /proc/dma_buf/bufinfo"
      ],
      "beats": [
        {
          "title": "B1 · [L1 最上层业务 -> L2 HAL] 发起内存需求",
          "short": "T01 调用树顶部 App/Pipeline 调用 BufferAllocator / DWL",
          "activeStations": [
            "st0",
            "st1",
            "st5"
          ],
          "completedStations": [],
          "heroStations": [
            "st0",
            "st1",
            "st5"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st1",
              "label": "L1 App -> L2 HAL 装配",
              "color": 3718648
            }
          ],
          "logic": "自顶向下起点 (T01+T15): 最上层 `libdec24 / yolo11 / ta_vo` 先经过用户态 HAL (`libdmabufheap` / `DWL` / `EWL`) 确定物理连续与 Cache 属性，尚未陷入内核。",
          "shell": {
            "badge": "B1 L1/L2 待命",
            "diffKind": "idle",
            "dev": [
              "/dev/dma_heap/carveout-heap (250:0)",
              "/dev/dma_heap/carveout-heap-cacheable (250:1)",
              "/dev/carveout-lookup (10:126)"
            ],
            "sys": [
              "/sys/class/dma_heap/carveout-heap/dev (250:0)",
              "/sys/class/dma_heap/carveout-heap-cacheable/dev (250:1)"
            ],
            "proc": [
              "/proc/devices/250_dma_heap",
              "/proc/dma_buf/heapinfo/carveout-heap-cacheable (0 B)"
            ]
          }
        },
        {
          "title": "B2 · [L2 -> L3] 跨特权墙 open + ioctl 传入内核",
          "short": "T01 步进至 syscall，T19 跨 Ring-3/0，T25 路由 ALLOC",
          "activeStations": [
            "st0",
            "st2",
            "st3"
          ],
          "completedStations": [
            "st1"
          ],
          "heroStations": [
            "st0",
            "st2",
            "st3"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st2",
              "label": "open/ioctl 跨特权墙",
              "color": 3718648
            },
            {
              "from": "st2",
              "to": "st3",
              "label": "命中 ALLOC 分支",
              "color": 16498468
            }
          ],
          "logic": "跨态落点 (T01->T19->T25): `open(\"/dev/dma_heap/carveout-heap-cacheable\")` 拿到 `fd=4`，随即执行 `ioctl(DMA_HEAP_IOCTL_ALLOC)`，经 VFS `dma_heap_fops` 精确命中驱动 `carveout_heap_do_allocate()`。",
          "shell": {
            "badge": "+fd/4 跨态打开",
            "diffKind": "add",
            "dev": [
              "+ /dev/dma_heap/carveout-heap-cacheable (minor=1 open)"
            ],
            "sys": [
              "~ /sys/dev/char/250:1 -> ../../devices/virtual/dma_heap/carveout-heap-cacheable"
            ],
            "proc": [
              "+ /proc/self/fd/4 -> /dev/dma_heap/carveout-heap-cacheable (250:1)"
            ]
          }
        },
        {
          "title": "B3 · [L3 -> L4 底层驱动] gen_pool 位图切出 0x2_ 物理块",
          "short": "T01 落入 carveout_heap / gen_pool_alloc_algo，T21 实切 DDR",
          "activeStations": [
            "st0",
            "st3",
            "st4"
          ],
          "completedStations": [
            "st2"
          ],
          "heroStations": [
            "st0",
            "st3",
            "st4"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st3",
              "label": "carveout_allocate",
              "color": 16498468
            },
            {
              "from": "st3",
              "to": "st4",
              "label": "gen_pool 位图置位",
              "color": 1096065
            }
          ],
          "logic": "最底层驱动落地 (T01->T21): `carveout_heap.c` 底层唯一调用 `gen_pool_alloc_algo()` 在高 32 位为 `0x2` 的 4GB 保留内存池扫描空闲 bit，置位分配 4.5MB 物理页并登记 `carveout_phys_map` XArray。",
          "shell": {
            "badge": "+4.5MB gen_pool切页",
            "diffKind": "add",
            "dev": [
              "+ /dev/dma_heap/carveout-heap-cacheable (0x2_0020_0000)"
            ],
            "sys": [
              "+ /sys/kernel/dmabuf/buffers/5/size (4718592)"
            ],
            "proc": [
              "+ /proc/self/fd/5 -> anon_inode:dmabuf [4718592 B]",
              "+ /proc/dma_buf/heapinfo/carveout-heap-cacheable (4718592 B, 1 obj)"
            ]
          }
        },
        {
          "title": "B4 · [L4 -> L5 硬件 Engine + OS 树] 零拷贝直喂 + /proc 可见",
          "short": "T15 数据面零拷贝通向 VDEC/NPU/VO，T16 /dev 与 /proc 全亮",
          "activeStations": [
            "st1",
            "st4",
            "st5"
          ],
          "completedStations": [
            "st0",
            "st2",
            "st3"
          ],
          "heroStations": [
            "st1",
            "st4",
            "st5"
          ],
          "activeEdges": [
            {
              "from": "st1",
              "to": "st4",
              "label": "Sync Cache -> DDR",
              "color": 3462041
            },
            {
              "from": "st4",
              "to": "st5",
              "label": "挂载 dmabuf_fd",
              "color": 1096065
            }
          ],
          "logic": "软硬贯通 (T15+T21+T16): 经 `DMA_BUF_IOCTL_SYNC` 刷 Cache 后，同一块物理 DDR (`0x2_0020_0000`) 以零拷贝 `dmabuf_fd` 贯通 VDEC/JENC/VIP NPU/VO，并在 `/proc/<pid>/fd` 与 `/proc/dma_buf/bufinfo` 实时显形。",
          "shell": {
            "badge": "~HW 零拷贝直通",
            "diffKind": "mod",
            "dev": [
              "/dev/vipcore (attach 0x2_0020_0000)"
            ],
            "sys": [
              "+ /sys/kernel/dmabuf/buffers/5/attachments/hw_engine"
            ],
            "proc": [
              "~ /proc/dma_buf/bufinfo/slot_5 [4718592 B kref=2 HW-bound]"
            ]
          }
        },
        {
          "title": "B5 · [L5 逆向回收闭环] close(fd) -> kref=0 -> gen_pool_free",
          "short": "上层释放 fd 触发 carveout_release()，底层 DDR 归零",
          "activeStations": [
            "st0",
            "st4",
            "st5"
          ],
          "completedStations": [],
          "heroStations": [
            "st0",
            "st4",
            "st5"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st4",
              "label": "kref=0 -> gen_pool_free",
              "color": 16007006
            },
            {
              "from": "st4",
              "to": "st5",
              "label": "fd/5 unlinked",
              "color": 16007006
            }
          ],
          "logic": "全链路逆序收口: 最上层 `close(fd)` 或 C++ RAII 析构使 `dma_buf` 引用计数 `kref` 归零，内核回调 `carveout_heap_release()` 执行 `xa_erase()` + `gen_pool_free()`，`T21` 位图与 `T16` 文件树同步归零。",
          "shell": {
            "badge": "-全栈归零释放",
            "diffKind": "del",
            "dev": [
              "- /dev/dma_heap/carveout-heap-cacheable (freed)"
            ],
            "sys": [
              "- /sys/kernel/dmabuf/buffers/5"
            ],
            "proc": [
              "- /proc/self/fd/5 -> [closed]",
              "- /proc/dma_buf/heapinfo/carveout-heap-cacheable (0 / 4294963200 B)"
            ]
          }
        }
      ],
      "stations": [
        {
          "id": "st0",
          "stepNo": "01",
          "role": "[L1->L4] 纵深调用树",
          "modelId": "T01",
          "paramsByBeat": [
            {
              "activeStep": 1,
              "headerLabel": "L1 上层调用 -> L5 底层驱动全栈树",
              "steps": [
                {
                  "lbl": "t=0 [L1] App/Pipeline 业务申请图像帧",
                  "depth": 0,
                  "codeLine": "ret = taco_vdec_chn_send() / yolo11_run()",
                  "vars": {
                    "caller": "App/SDK",
                    "cache": "need_cached=1",
                    "size": "4.5MB"
                  }
                },
                {
                  "lbl": "t=1 [L2] libdmabufheap HAL 封装开节点",
                  "depth": 1,
                  "codeLine": "fd = DmabufHeapOpen(\"carveout-heap-cacheable\")",
                  "vars": {
                    "lib": "libdmabufheap.so",
                    "node": "250:1",
                    "heap_fd": "4"
                  }
                },
                {
                  "lbl": "t=2 [L3] ioctl(DMA_HEAP_IOCTL_ALLOC) 跨墙",
                  "depth": 2,
                  "codeLine": "ioctl(heap_fd, DMA_HEAP_IOCTL_ALLOC, &data)",
                  "vars": {
                    "req.len": "4718592",
                    "fd_flags": "O_RDWR|CLOEXEC",
                    "mode": "Ring3->0"
                  }
                },
                {
                  "lbl": "t=3 [L4] dma_heap_ioctl -> carveout_allocate",
                  "depth": 3,
                  "codeLine": "carveout_heap_do_allocate(heap, len, 0, flags)",
                  "vars": {
                    "driver": "carveout_heap.c",
                    "xa_store": "paddr>>12",
                    "kref": "1"
                  }
                },
                {
                  "lbl": "t=4 [L5] gen_pool 切 DDR + HW/OS闭环",
                  "depth": 4,
                  "codeLine": "paddr = gen_pool_alloc_algo(pool, size, align)",
                  "vars": {
                    "paddr": "0x2_0020_0000",
                    "hw": "VDEC/NPU/VO",
                    "fd": "anon:dmabuf"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 3,
                  "label": "paddr 0x2_"
                },
                {
                  "from": 3,
                  "to": 1,
                  "label": "dmabuf_fd"
                }
              ]
            },
            {
              "activeStep": 2,
              "headerLabel": "L1 上层调用 -> L5 底层驱动全栈树",
              "steps": [
                {
                  "lbl": "t=0 [L1] App/Pipeline 业务申请图像帧",
                  "depth": 0,
                  "codeLine": "ret = taco_vdec_chn_send() / yolo11_run()",
                  "vars": {
                    "caller": "App/SDK",
                    "cache": "need_cached=1",
                    "size": "4.5MB"
                  }
                },
                {
                  "lbl": "t=1 [L2] libdmabufheap HAL 封装开节点",
                  "depth": 1,
                  "codeLine": "fd = DmabufHeapOpen(\"carveout-heap-cacheable\")",
                  "vars": {
                    "lib": "libdmabufheap.so",
                    "node": "250:1",
                    "heap_fd": "4"
                  }
                },
                {
                  "lbl": "t=2 [L3] ioctl(DMA_HEAP_IOCTL_ALLOC) 跨墙",
                  "depth": 2,
                  "codeLine": "ioctl(heap_fd, DMA_HEAP_IOCTL_ALLOC, &data)",
                  "vars": {
                    "req.len": "4718592",
                    "fd_flags": "O_RDWR|CLOEXEC",
                    "mode": "Ring3->0"
                  }
                },
                {
                  "lbl": "t=3 [L4] dma_heap_ioctl -> carveout_allocate",
                  "depth": 3,
                  "codeLine": "carveout_heap_do_allocate(heap, len, 0, flags)",
                  "vars": {
                    "driver": "carveout_heap.c",
                    "xa_store": "paddr>>12",
                    "kref": "1"
                  }
                },
                {
                  "lbl": "t=4 [L5] gen_pool 切 DDR + HW/OS闭环",
                  "depth": 4,
                  "codeLine": "paddr = gen_pool_alloc_algo(pool, size, align)",
                  "vars": {
                    "paddr": "0x2_0020_0000",
                    "hw": "VDEC/NPU/VO",
                    "fd": "anon:dmabuf"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 3,
                  "label": "paddr 0x2_"
                },
                {
                  "from": 3,
                  "to": 1,
                  "label": "dmabuf_fd"
                }
              ]
            },
            {
              "activeStep": 3,
              "headerLabel": "L1 上层调用 -> L5 底层驱动全栈树",
              "steps": [
                {
                  "lbl": "t=0 [L1] App/Pipeline 业务申请图像帧",
                  "depth": 0,
                  "codeLine": "ret = taco_vdec_chn_send() / yolo11_run()",
                  "vars": {
                    "caller": "App/SDK",
                    "cache": "need_cached=1",
                    "size": "4.5MB"
                  }
                },
                {
                  "lbl": "t=1 [L2] libdmabufheap HAL 封装开节点",
                  "depth": 1,
                  "codeLine": "fd = DmabufHeapOpen(\"carveout-heap-cacheable\")",
                  "vars": {
                    "lib": "libdmabufheap.so",
                    "node": "250:1",
                    "heap_fd": "4"
                  }
                },
                {
                  "lbl": "t=2 [L3] ioctl(DMA_HEAP_IOCTL_ALLOC) 跨墙",
                  "depth": 2,
                  "codeLine": "ioctl(heap_fd, DMA_HEAP_IOCTL_ALLOC, &data)",
                  "vars": {
                    "req.len": "4718592",
                    "fd_flags": "O_RDWR|CLOEXEC",
                    "mode": "Ring3->0"
                  }
                },
                {
                  "lbl": "t=3 [L4] dma_heap_ioctl -> carveout_allocate",
                  "depth": 3,
                  "codeLine": "carveout_heap_do_allocate(heap, len, 0, flags)",
                  "vars": {
                    "driver": "carveout_heap.c",
                    "xa_store": "paddr>>12",
                    "kref": "1"
                  }
                },
                {
                  "lbl": "t=4 [L5] gen_pool 切 DDR + HW/OS闭环",
                  "depth": 4,
                  "codeLine": "paddr = gen_pool_alloc_algo(pool, size, align)",
                  "vars": {
                    "paddr": "0x2_0020_0000",
                    "hw": "VDEC/NPU/VO",
                    "fd": "anon:dmabuf"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 3,
                  "label": "paddr 0x2_"
                },
                {
                  "from": 3,
                  "to": 1,
                  "label": "dmabuf_fd"
                }
              ]
            },
            {
              "activeStep": 4,
              "headerLabel": "L1 上层调用 -> L5 底层驱动全栈树",
              "steps": [
                {
                  "lbl": "t=0 [L1] App/Pipeline 业务申请图像帧",
                  "depth": 0,
                  "codeLine": "ret = taco_vdec_chn_send() / yolo11_run()",
                  "vars": {
                    "caller": "App/SDK",
                    "cache": "need_cached=1",
                    "size": "4.5MB"
                  }
                },
                {
                  "lbl": "t=1 [L2] libdmabufheap HAL 封装开节点",
                  "depth": 1,
                  "codeLine": "fd = DmabufHeapOpen(\"carveout-heap-cacheable\")",
                  "vars": {
                    "lib": "libdmabufheap.so",
                    "node": "250:1",
                    "heap_fd": "4"
                  }
                },
                {
                  "lbl": "t=2 [L3] ioctl(DMA_HEAP_IOCTL_ALLOC) 跨墙",
                  "depth": 2,
                  "codeLine": "ioctl(heap_fd, DMA_HEAP_IOCTL_ALLOC, &data)",
                  "vars": {
                    "req.len": "4718592",
                    "fd_flags": "O_RDWR|CLOEXEC",
                    "mode": "Ring3->0"
                  }
                },
                {
                  "lbl": "t=3 [L4] dma_heap_ioctl -> carveout_allocate",
                  "depth": 3,
                  "codeLine": "carveout_heap_do_allocate(heap, len, 0, flags)",
                  "vars": {
                    "driver": "carveout_heap.c",
                    "xa_store": "paddr>>12",
                    "kref": "1"
                  }
                },
                {
                  "lbl": "t=4 [L5] gen_pool 切 DDR + HW/OS闭环",
                  "depth": 4,
                  "codeLine": "paddr = gen_pool_alloc_algo(pool, size, align)",
                  "vars": {
                    "paddr": "0x2_0020_0000",
                    "hw": "VDEC/NPU/VO",
                    "fd": "anon:dmabuf"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 3,
                  "label": "paddr 0x2_"
                },
                {
                  "from": 3,
                  "to": 1,
                  "label": "dmabuf_fd"
                }
              ]
            },
            {
              "activeStep": 4,
              "headerLabel": "L1 上层调用 -> L5 底层驱动全栈树",
              "steps": [
                {
                  "lbl": "t=0 [L1] App/Pipeline 业务申请图像帧",
                  "depth": 0,
                  "codeLine": "ret = taco_vdec_chn_send() / yolo11_run()",
                  "vars": {
                    "caller": "App/SDK",
                    "cache": "need_cached=1",
                    "size": "4.5MB"
                  }
                },
                {
                  "lbl": "t=1 [L2] libdmabufheap HAL 封装开节点",
                  "depth": 1,
                  "codeLine": "fd = DmabufHeapOpen(\"carveout-heap-cacheable\")",
                  "vars": {
                    "lib": "libdmabufheap.so",
                    "node": "250:1",
                    "heap_fd": "4"
                  }
                },
                {
                  "lbl": "t=2 [L3] ioctl(DMA_HEAP_IOCTL_ALLOC) 跨墙",
                  "depth": 2,
                  "codeLine": "ioctl(heap_fd, DMA_HEAP_IOCTL_ALLOC, &data)",
                  "vars": {
                    "req.len": "4718592",
                    "fd_flags": "O_RDWR|CLOEXEC",
                    "mode": "Ring3->0"
                  }
                },
                {
                  "lbl": "t=3 [L4] dma_heap_ioctl -> carveout_allocate",
                  "depth": 3,
                  "codeLine": "carveout_heap_do_allocate(heap, len, 0, flags)",
                  "vars": {
                    "driver": "carveout_heap.c",
                    "xa_store": "paddr>>12",
                    "kref": "1"
                  }
                },
                {
                  "lbl": "t=4 [L5] gen_pool 切 DDR + HW/OS闭环",
                  "depth": 4,
                  "codeLine": "paddr = gen_pool_alloc_algo(pool, size, align)",
                  "vars": {
                    "paddr": "0x2_0020_0000",
                    "hw": "VDEC/NPU/VO",
                    "fd": "anon:dmabuf"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 3,
                  "label": "paddr 0x2_"
                },
                {
                  "from": 3,
                  "to": 1,
                  "label": "dmabuf_fd"
                }
              ]
            }
          ]
        },
        {
          "id": "st1",
          "stepNo": "02",
          "role": "[L1~L5] 分层角色拓扑",
          "modelId": "T15",
          "paramsByBeat": [
            {
              "preset": "HwSwCompare",
              "schedule": "Async",
              "enableFrameSync": false,
              "externalConsume": true
            },
            {
              "preset": "HwSwCompare",
              "schedule": "Async",
              "enableFrameSync": false,
              "externalConsume": true
            },
            {
              "preset": "HwSwCompare",
              "schedule": "Async",
              "enableFrameSync": false,
              "externalConsume": true
            },
            {
              "preset": "HwSwCompare",
              "schedule": "Async",
              "enableFrameSync": false,
              "externalConsume": true
            },
            {
              "preset": "HwSwCompare",
              "schedule": "Async",
              "enableFrameSync": false,
              "externalConsume": true
            }
          ]
        },
        {
          "id": "st2",
          "stepNo": "03",
          "role": "[L2->L3] 跨特权墙门户",
          "modelId": "T19",
          "paramsByBeat": [
            {
              "zones": [
                {
                  "id": "U",
                  "title": "L1/L2 用户态 SDK+HAL",
                  "sub": "open(/dev/dma_heap/*)",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "L3 Ring-0 VFS + cdev",
                  "sub": "dma_heap_fops",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "X",
                  "title": "L4 carveout_heap_drv",
                  "sub": "250:0 / 250:1 同池",
                  "color": 14251782,
                  "edge": 16638023
                }
              ],
              "crossings": [
                {
                  "step": "1. open(carveout-heap*)",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "fd=4 -> minor 1",
                  "y": 1.4,
                  "col": 3718648
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "L1/L2 用户态 SDK+HAL",
                  "sub": "open(/dev/dma_heap/*)",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "L3 Ring-0 VFS + cdev",
                  "sub": "dma_heap_fops",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "X",
                  "title": "L4 carveout_heap_drv",
                  "sub": "250:0 / 250:1 同池",
                  "color": 14251782,
                  "edge": 16638023
                }
              ],
              "crossings": [
                {
                  "step": "1. open(250:1)",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "fd=4 -> minor 1",
                  "y": 1.6,
                  "col": 3718648
                },
                {
                  "step": "2. ioctl(ALLOC)",
                  "fromZone": 1,
                  "toZone": 2,
                  "portal": "carveout_allocate",
                  "y": -1.4,
                  "col": 16498468
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "L1/L2 用户态 SDK+HAL",
                  "sub": "open(/dev/dma_heap/*)",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "L3 Ring-0 VFS + cdev",
                  "sub": "dma_heap_fops",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "X",
                  "title": "L4 carveout_heap_drv",
                  "sub": "250:0 / 250:1 同池",
                  "color": 14251782,
                  "edge": 16638023
                }
              ],
              "crossings": [
                {
                  "step": "1. open(carveout-heap*)",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "fd=4 -> minor 1",
                  "y": 1.4,
                  "col": 3718648
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "L1/L2 用户态 SDK+HAL",
                  "sub": "open(/dev/dma_heap/*)",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "L3 Ring-0 VFS + cdev",
                  "sub": "dma_heap_fops",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "X",
                  "title": "L4 carveout_heap_drv",
                  "sub": "250:0 / 250:1 同池",
                  "color": 14251782,
                  "edge": 16638023
                }
              ],
              "crossings": [
                {
                  "step": "1. open(carveout-heap*)",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "fd=4 -> minor 1",
                  "y": 1.4,
                  "col": 3718648
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "L1/L2 用户态 SDK+HAL",
                  "sub": "open(/dev/dma_heap/*)",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "L3 Ring-0 VFS + cdev",
                  "sub": "dma_heap_fops",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "X",
                  "title": "L4 carveout_heap_drv",
                  "sub": "250:0 / 250:1 同池",
                  "color": 14251782,
                  "edge": 16638023
                }
              ],
              "crossings": [
                {
                  "step": "1. open(carveout-heap*)",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "fd=4 -> minor 1",
                  "y": 1.4,
                  "col": 3718648
                }
              ]
            }
          ]
        },
        {
          "id": "st3",
          "stepNo": "04",
          "role": "[L3] 内核 ioctl 命令扇出",
          "modelId": "T25",
          "paramsByBeat": [
            {
              "entryName": "dma_heap / dma_buf ioctl",
              "activeCmdIdx": 0,
              "cases": [
                {
                  "opcode": "DMA_HEAP_IOCTL_ALLOC",
                  "handler": "carveout_heap_do_allocate()",
                  "ret": "fd=5 (dmabuf)"
                },
                {
                  "opcode": "DMA_BUF_IOCTL_SYNC",
                  "handler": "cache_flush/inval()",
                  "ret": "0 (cached)"
                },
                {
                  "opcode": "DMA_BUF_SET_NAME_B",
                  "handler": "set buf->name",
                  "ret": "\"taco_blk\""
                },
                {
                  "opcode": "CARVEOUT_IOC_LOOKUP",
                  "handler": "xa_load(phys_map)",
                  "ret": "new_fd (0B)"
                }
              ]
            },
            {
              "entryName": "dma_heap / dma_buf ioctl",
              "activeCmdIdx": 0,
              "cases": [
                {
                  "opcode": "DMA_HEAP_IOCTL_ALLOC",
                  "handler": "carveout_heap_do_allocate()",
                  "ret": "fd=5 (dmabuf)"
                },
                {
                  "opcode": "DMA_BUF_IOCTL_SYNC",
                  "handler": "cache_flush/inval()",
                  "ret": "0 (cached)"
                },
                {
                  "opcode": "DMA_BUF_SET_NAME_B",
                  "handler": "set buf->name",
                  "ret": "\"taco_blk\""
                },
                {
                  "opcode": "CARVEOUT_IOC_LOOKUP",
                  "handler": "xa_load(phys_map)",
                  "ret": "new_fd (0B)"
                }
              ]
            },
            {
              "entryName": "dma_heap / dma_buf ioctl",
              "activeCmdIdx": 0,
              "cases": [
                {
                  "opcode": "DMA_HEAP_IOCTL_ALLOC",
                  "handler": "carveout_heap_do_allocate()",
                  "ret": "fd=5 (dmabuf)"
                },
                {
                  "opcode": "DMA_BUF_IOCTL_SYNC",
                  "handler": "cache_flush/inval()",
                  "ret": "0 (cached)"
                },
                {
                  "opcode": "DMA_BUF_SET_NAME_B",
                  "handler": "set buf->name",
                  "ret": "\"taco_blk\""
                },
                {
                  "opcode": "CARVEOUT_IOC_LOOKUP",
                  "handler": "xa_load(phys_map)",
                  "ret": "new_fd (0B)"
                }
              ]
            },
            {
              "entryName": "dma_heap / dma_buf ioctl",
              "activeCmdIdx": 0,
              "cases": [
                {
                  "opcode": "DMA_HEAP_IOCTL_ALLOC",
                  "handler": "carveout_heap_do_allocate()",
                  "ret": "fd=5 (dmabuf)"
                },
                {
                  "opcode": "DMA_BUF_IOCTL_SYNC",
                  "handler": "cache_flush/inval()",
                  "ret": "0 (cached)"
                },
                {
                  "opcode": "DMA_BUF_SET_NAME_B",
                  "handler": "set buf->name",
                  "ret": "\"taco_blk\""
                },
                {
                  "opcode": "CARVEOUT_IOC_LOOKUP",
                  "handler": "xa_load(phys_map)",
                  "ret": "new_fd (0B)"
                }
              ]
            },
            {
              "entryName": "dma_heap / dma_buf ioctl",
              "activeCmdIdx": 0,
              "cases": [
                {
                  "opcode": "DMA_HEAP_IOCTL_ALLOC",
                  "handler": "carveout_heap_do_allocate()",
                  "ret": "fd=5 (dmabuf)"
                },
                {
                  "opcode": "DMA_BUF_IOCTL_SYNC",
                  "handler": "cache_flush/inval()",
                  "ret": "0 (cached)"
                },
                {
                  "opcode": "DMA_BUF_SET_NAME_B",
                  "handler": "set buf->name",
                  "ret": "\"taco_blk\""
                },
                {
                  "opcode": "CARVEOUT_IOC_LOOKUP",
                  "handler": "xa_load(phys_map)",
                  "ret": "new_fd (0B)"
                }
              ]
            }
          ]
        },
        {
          "id": "st4",
          "stepNo": "05",
          "role": "[L4] gen_pool + 4GB DDR",
          "modelId": "T21",
          "paramsByBeat": [
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 0,
              "showCacheSync": false
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 0,
              "showCacheSync": false
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 2,
              "allocCount": 5,
              "showCacheSync": true
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                1,
                1,
                1,
                1,
                1,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 7,
              "allocCount": 2,
              "showCacheSync": true
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 0,
              "showCacheSync": false
            }
          ]
        },
        {
          "id": "st5",
          "stepNo": "06",
          "role": "[L5] OS 文件树与硬件态",
          "modelId": "T16",
          "paramsByBeat": [
            {
              "useHtmlShellOverlay": false,
              "title": "OS 全栈节点状态",
              "badge": "B1 L1/L2 就绪",
              "dev": [
                "250:0 carveout-heap",
                "250:1 ...-cacheable"
              ],
              "sys": [
                "class/dma_heap -> 2"
              ],
              "proc": [
                "fd/0 -> /dev/pts/0"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 全栈节点状态",
              "badge": "L1->L5 待命",
              "dev": [
                "250:0 carveout-heap",
                "250:1 carveout-heap-cacheable",
                "10:126 carveout-lookup"
              ],
              "sys": [
                "class/dma_heap -> 2"
              ],
              "proc": [
                "fd/0 -> /dev/pts/0"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 全栈节点状态",
              "badge": "L1->L5 待命",
              "dev": [
                "250:0 carveout-heap",
                "250:1 carveout-heap-cacheable",
                "10:126 carveout-lookup"
              ],
              "sys": [
                "class/dma_heap -> 2"
              ],
              "proc": [
                "fd/0 -> /dev/pts/0"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 全栈节点状态",
              "badge": "+fd/5 (L5 可观测)",
              "dev": [
                "+ 250:1 [4.5MB 0x2_0020_0000]"
              ],
              "sys": [
                "+ dmabuf/buffers/5 [kref=2]"
              ],
              "proc": [
                "+ fd/5 -> anon:dmabuf [4.5MB]"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 全栈节点状态",
              "badge": "-全链释放 0 B",
              "dev": [
                "- 250:1 released"
              ],
              "sys": [
                "- dmabuf/buffers/5"
              ],
              "proc": [
                "- fd/5 [unlinked]"
              ]
            }
          ]
        }
      ]
    },
    "s1_vdec": {
      "id": "s1_vdec",
      "tabLabel": "S1 · 视频解码 libdec24",
      "sched": "双节点分流 + gen_pool + SUBFD一拆二",
      "summary": {
        "who": "媒体解码服务 (libdec24 / Hantro VDEC + PP)",
        "openNode": "同时 open carveout-heap (250:0) 与 -cacheable (250:1)",
        "allocSize": "码流 1MB (压测32MB) + DPB/PP (~3.11MB/帧×槽位) + SUBFD一拆二",
        "releaseWhen": "DPB淘汰或 PP0/PP1 下游都 close(subfd) 使 kref 归零"
      },
      "driverBigLogic": [
        "1. 门户分流 (T19+T25): 码流纯HW读走250:0不刷Cache；图像走250:1并支持SUBFD子切片。",
        "2. 物理同池 (T21): 双节点共享高32位 0x2 的 4GB gen_pool，Bitmap 置位切连续页。",
        "3. 一拆二保活 (T20): PP0+PP1 零物理新增共享同块 backing，kref 升至 3。"
      ],
      "callers": [
        "dwl_linux.c::DWLMallocLinear -> carveout-heap",
        "taco_vdec_chn_api.c:355 -> 1MB Stream Buffer",
        "taco_vdec_chn_api.c:78 -> DWLMallocBlockCacheable",
        "taco_vdec_chn_api.c:1608 -> DmabufHeapCreateSubfds"
      ],
      "ddrChunks": [
        {
          "id": "c_strm",
          "startFrac": 0.04,
          "widthFrac": 0.16,
          "color": 165063,
          "label": "码流 1MB (uncached)",
          "paddr": "0x2_0000_1000",
          "activeFromBeat": 2,
          "freedAtBeat": 4
        },
        {
          "id": "c_frame",
          "startFrac": 0.24,
          "widthFrac": 0.36,
          "color": 1096065,
          "label": "解码帧+PP双视图 4.5MB",
          "paddr": "0x2_0020_0000",
          "activeFromBeat": 2,
          "freedAtBeat": 4
        }
      ],
      "stations": [
        {
          "id": "st0",
          "stepNo": "01",
          "role": "[L1->L4] libdec24 解码全栈调用树",
          "modelId": "T01",
          "baseParams": {
            "activeStep": 0,
            "headerLabel": "S1 [L1->L4] libdec24 解码全栈调用树",
            "steps": [
              {
                "lbl": "t=0 [L1] taco_vdec_chn_api.c:78/355",
                "depth": 0,
                "codeLine": "DWLInit() -> DecGetPictureBuffersInfo()",
                "vars": {
                  "stream": "1MB (uncached)",
                  "dpb_pp": "4.5MB (cached)",
                  "pid": "1842"
                }
              },
              {
                "lbl": "t=1 [L2] dwl_linux.c DWLMalloc* 双路开节点",
                "depth": 1,
                "codeLine": "DWLMallocLinear(250:0) / Cacheable(250:1)",
                "vars": {
                  "fd_heap0": "3 (uncached)",
                  "fd_heap1": "4 (cached)"
                }
              },
              {
                "lbl": "t=2 [L3] ioctl(ALLOC) + CreateSubfds 一拆二",
                "depth": 2,
                "codeLine": "ioctl(ALLOC) -> DmabufHeapCreateSubfds(fd6)",
                "vars": {
                  "fd_strm": "5",
                  "fd_pp": "6 -> PP0(7),PP1(8)"
                }
              },
              {
                "lbl": "t=3 [L4] dma_heap_ioctl -> carveout_allocate",
                "depth": 3,
                "codeLine": "carveout_heap_allocate() -> dma_buf_fd()",
                "vars": {
                  "backing_cnt": "2",
                  "kref": "3 (orig+2sub)",
                  "ddr_new": "5.5MB"
                }
              },
              {
                "lbl": "t=4 [L5] gen_pool 切 DDR / close 回收",
                "depth": 4,
                "codeLine": "gen_pool_alloc(0x2_0000_1000..0x2_0020_0000)",
                "vars": {
                  "vdec_hw": "paddr=0x2_...",
                  "free_fn": "carveout_release"
                }
              }
            ],
            "arcs": [
              {
                "from": 4,
                "to": 2,
                "label": "fd 5,6,7,8"
              },
              {
                "from": 3,
                "to": 0,
                "label": "zero-copy PP"
              }
            ]
          },
          "paramsByBeat": [
            {
              "headerLabel": "S1 [L1->L4] libdec24 解码全栈调用树",
              "steps": [
                {
                  "lbl": "t=0 [L1] taco_vdec_chn_api.c:78/355",
                  "depth": 0,
                  "codeLine": "DWLInit() -> DecGetPictureBuffersInfo()",
                  "vars": {
                    "stream": "1MB (uncached)",
                    "dpb_pp": "4.5MB (cached)",
                    "pid": "1842"
                  }
                },
                {
                  "lbl": "t=1 [L2] dwl_linux.c DWLMalloc* 双路开节点",
                  "depth": 1,
                  "codeLine": "DWLMallocLinear(250:0) / Cacheable(250:1)",
                  "vars": {
                    "fd_heap0": "3 (uncached)",
                    "fd_heap1": "4 (cached)"
                  }
                },
                {
                  "lbl": "t=2 [L3] ioctl(ALLOC) + CreateSubfds 一拆二",
                  "depth": 2,
                  "codeLine": "ioctl(ALLOC) -> DmabufHeapCreateSubfds(fd6)",
                  "vars": {
                    "fd_strm": "5",
                    "fd_pp": "6 -> PP0(7),PP1(8)"
                  }
                },
                {
                  "lbl": "t=3 [L4] dma_heap_ioctl -> carveout_allocate",
                  "depth": 3,
                  "codeLine": "carveout_heap_allocate() -> dma_buf_fd()",
                  "vars": {
                    "backing_cnt": "2",
                    "kref": "3 (orig+2sub)",
                    "ddr_new": "5.5MB"
                  }
                },
                {
                  "lbl": "t=4 [L5] gen_pool 切 DDR / close 回收",
                  "depth": 4,
                  "codeLine": "gen_pool_alloc(0x2_0000_1000..0x2_0020_0000)",
                  "vars": {
                    "vdec_hw": "paddr=0x2_...",
                    "free_fn": "carveout_release"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 2,
                  "label": "fd 5,6,7,8"
                },
                {
                  "from": 3,
                  "to": 0,
                  "label": "zero-copy PP"
                }
              ],
              "activeStep": 0
            },
            {
              "headerLabel": "S1 [L1->L4] libdec24 解码全栈调用树",
              "steps": [
                {
                  "lbl": "t=0 [L1] taco_vdec_chn_api.c:78/355",
                  "depth": 0,
                  "codeLine": "DWLInit() -> DecGetPictureBuffersInfo()",
                  "vars": {
                    "stream": "1MB (uncached)",
                    "dpb_pp": "4.5MB (cached)",
                    "pid": "1842"
                  }
                },
                {
                  "lbl": "t=1 [L2] dwl_linux.c DWLMalloc* 双路开节点",
                  "depth": 1,
                  "codeLine": "DWLMallocLinear(250:0) / Cacheable(250:1)",
                  "vars": {
                    "fd_heap0": "3 (uncached)",
                    "fd_heap1": "4 (cached)"
                  }
                },
                {
                  "lbl": "t=2 [L3] ioctl(ALLOC) + CreateSubfds 一拆二",
                  "depth": 2,
                  "codeLine": "ioctl(ALLOC) -> DmabufHeapCreateSubfds(fd6)",
                  "vars": {
                    "fd_strm": "5",
                    "fd_pp": "6 -> PP0(7),PP1(8)"
                  }
                },
                {
                  "lbl": "t=3 [L4] dma_heap_ioctl -> carveout_allocate",
                  "depth": 3,
                  "codeLine": "carveout_heap_allocate() -> dma_buf_fd()",
                  "vars": {
                    "backing_cnt": "2",
                    "kref": "3 (orig+2sub)",
                    "ddr_new": "5.5MB"
                  }
                },
                {
                  "lbl": "t=4 [L5] gen_pool 切 DDR / close 回收",
                  "depth": 4,
                  "codeLine": "gen_pool_alloc(0x2_0000_1000..0x2_0020_0000)",
                  "vars": {
                    "vdec_hw": "paddr=0x2_...",
                    "free_fn": "carveout_release"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 2,
                  "label": "fd 5,6,7,8"
                },
                {
                  "from": 3,
                  "to": 0,
                  "label": "zero-copy PP"
                }
              ],
              "activeStep": 1
            },
            {
              "headerLabel": "S1 [L1->L4] libdec24 解码全栈调用树",
              "steps": [
                {
                  "lbl": "t=0 [L1] taco_vdec_chn_api.c:78/355",
                  "depth": 0,
                  "codeLine": "DWLInit() -> DecGetPictureBuffersInfo()",
                  "vars": {
                    "stream": "1MB (uncached)",
                    "dpb_pp": "4.5MB (cached)",
                    "pid": "1842"
                  }
                },
                {
                  "lbl": "t=1 [L2] dwl_linux.c DWLMalloc* 双路开节点",
                  "depth": 1,
                  "codeLine": "DWLMallocLinear(250:0) / Cacheable(250:1)",
                  "vars": {
                    "fd_heap0": "3 (uncached)",
                    "fd_heap1": "4 (cached)"
                  }
                },
                {
                  "lbl": "t=2 [L3] ioctl(ALLOC) + CreateSubfds 一拆二",
                  "depth": 2,
                  "codeLine": "ioctl(ALLOC) -> DmabufHeapCreateSubfds(fd6)",
                  "vars": {
                    "fd_strm": "5",
                    "fd_pp": "6 -> PP0(7),PP1(8)"
                  }
                },
                {
                  "lbl": "t=3 [L4] dma_heap_ioctl -> carveout_allocate",
                  "depth": 3,
                  "codeLine": "carveout_heap_allocate() -> dma_buf_fd()",
                  "vars": {
                    "backing_cnt": "2",
                    "kref": "3 (orig+2sub)",
                    "ddr_new": "5.5MB"
                  }
                },
                {
                  "lbl": "t=4 [L5] gen_pool 切 DDR / close 回收",
                  "depth": 4,
                  "codeLine": "gen_pool_alloc(0x2_0000_1000..0x2_0020_0000)",
                  "vars": {
                    "vdec_hw": "paddr=0x2_...",
                    "free_fn": "carveout_release"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 2,
                  "label": "fd 5,6,7,8"
                },
                {
                  "from": 3,
                  "to": 0,
                  "label": "zero-copy PP"
                }
              ],
              "activeStep": 2
            },
            {
              "headerLabel": "S1 [L1->L4] libdec24 解码全栈调用树",
              "steps": [
                {
                  "lbl": "t=0 [L1] taco_vdec_chn_api.c:78/355",
                  "depth": 0,
                  "codeLine": "DWLInit() -> DecGetPictureBuffersInfo()",
                  "vars": {
                    "stream": "1MB (uncached)",
                    "dpb_pp": "4.5MB (cached)",
                    "pid": "1842"
                  }
                },
                {
                  "lbl": "t=1 [L2] dwl_linux.c DWLMalloc* 双路开节点",
                  "depth": 1,
                  "codeLine": "DWLMallocLinear(250:0) / Cacheable(250:1)",
                  "vars": {
                    "fd_heap0": "3 (uncached)",
                    "fd_heap1": "4 (cached)"
                  }
                },
                {
                  "lbl": "t=2 [L3] ioctl(ALLOC) + CreateSubfds 一拆二",
                  "depth": 2,
                  "codeLine": "ioctl(ALLOC) -> DmabufHeapCreateSubfds(fd6)",
                  "vars": {
                    "fd_strm": "5",
                    "fd_pp": "6 -> PP0(7),PP1(8)"
                  }
                },
                {
                  "lbl": "t=3 [L4] dma_heap_ioctl -> carveout_allocate",
                  "depth": 3,
                  "codeLine": "carveout_heap_allocate() -> dma_buf_fd()",
                  "vars": {
                    "backing_cnt": "2",
                    "kref": "3 (orig+2sub)",
                    "ddr_new": "5.5MB"
                  }
                },
                {
                  "lbl": "t=4 [L5] gen_pool 切 DDR / close 回收",
                  "depth": 4,
                  "codeLine": "gen_pool_alloc(0x2_0000_1000..0x2_0020_0000)",
                  "vars": {
                    "vdec_hw": "paddr=0x2_...",
                    "free_fn": "carveout_release"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 2,
                  "label": "fd 5,6,7,8"
                },
                {
                  "from": 3,
                  "to": 0,
                  "label": "zero-copy PP"
                }
              ],
              "activeStep": 3
            },
            {
              "headerLabel": "S1 [L1->L4] libdec24 解码全栈调用树",
              "steps": [
                {
                  "lbl": "t=0 [L1] taco_vdec_chn_api.c:78/355",
                  "depth": 0,
                  "codeLine": "DWLInit() -> DecGetPictureBuffersInfo()",
                  "vars": {
                    "stream": "1MB (uncached)",
                    "dpb_pp": "4.5MB (cached)",
                    "pid": "1842"
                  }
                },
                {
                  "lbl": "t=1 [L2] dwl_linux.c DWLMalloc* 双路开节点",
                  "depth": 1,
                  "codeLine": "DWLMallocLinear(250:0) / Cacheable(250:1)",
                  "vars": {
                    "fd_heap0": "3 (uncached)",
                    "fd_heap1": "4 (cached)"
                  }
                },
                {
                  "lbl": "t=2 [L3] ioctl(ALLOC) + CreateSubfds 一拆二",
                  "depth": 2,
                  "codeLine": "ioctl(ALLOC) -> DmabufHeapCreateSubfds(fd6)",
                  "vars": {
                    "fd_strm": "5",
                    "fd_pp": "6 -> PP0(7),PP1(8)"
                  }
                },
                {
                  "lbl": "t=3 [L4] dma_heap_ioctl -> carveout_allocate",
                  "depth": 3,
                  "codeLine": "carveout_heap_allocate() -> dma_buf_fd()",
                  "vars": {
                    "backing_cnt": "2",
                    "kref": "3 (orig+2sub)",
                    "ddr_new": "5.5MB"
                  }
                },
                {
                  "lbl": "t=4 [L5] gen_pool 切 DDR / close 回收",
                  "depth": 4,
                  "codeLine": "gen_pool_alloc(0x2_0000_1000..0x2_0020_0000)",
                  "vars": {
                    "vdec_hw": "paddr=0x2_...",
                    "free_fn": "carveout_release"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 2,
                  "label": "fd 5,6,7,8"
                },
                {
                  "from": 3,
                  "to": 0,
                  "label": "zero-copy PP"
                }
              ],
              "activeStep": 4
            }
          ]
        },
        {
          "id": "st1",
          "stepNo": "02",
          "role": "[L2] DPB+PP 帧缓冲池",
          "modelId": "T27",
          "paramsByBeat": [
            {
              "poolName": "libdec24 DPB + PP Output",
              "poolType": "DECODE_VIDEO_PRIMARY",
              "capacity": 4,
              "bufferSizeBytes": 3260416,
              "lastOp": "DecGetPictureBuffersInfo() 清点需求槽位",
              "slotStates": [
                "IDLE",
                "IDLE",
                "IDLE",
                "IDLE"
              ]
            },
            {
              "poolName": "libdec24 DPB + PP Output",
              "poolType": "DECODE_VIDEO_PRIMARY",
              "capacity": 4,
              "bufferSizeBytes": 3260416,
              "lastOp": "发起 open(\"/dev/dma_heap/carveout-heap*\")",
              "slotStates": [
                "LOCKED_BY_PRODUCER",
                "IDLE",
                "IDLE",
                "IDLE"
              ]
            },
            {
              "poolName": "libdec24 DPB + PP Output",
              "poolType": "DECODE_VIDEO_PRIMARY",
              "capacity": 4,
              "bufferSizeBytes": 3260416,
              "lastOp": "ALLOC 完成 1MB+4.5MB, 送入硬件解码",
              "slotStates": [
                "READY_FOR_CONSUME",
                "LOCKED_BY_PRODUCER",
                "IDLE",
                "IDLE"
              ]
            },
            {
              "poolName": "libdec24 DPB + PP Output",
              "poolType": "DECODE_VIDEO_PRIMARY",
              "capacity": 4,
              "bufferSizeBytes": 3260416,
              "lastOp": "PP0 送显示 VO, PP1 送 AI 推理",
              "slotStates": [
                "LOCKED_BY_CONSUMER",
                "LOCKED_BY_CONSUMER",
                "READY_FOR_CONSUME",
                "IDLE"
              ]
            },
            {
              "poolName": "libdec24 DPB + PP Output",
              "poolType": "DECODE_VIDEO_PRIMARY",
              "capacity": 4,
              "bufferSizeBytes": 3260416,
              "lastOp": "DWLFreeBlock -> 全帧池归还 IDLE",
              "slotStates": [
                "IDLE",
                "IDLE",
                "IDLE",
                "IDLE"
              ]
            }
          ]
        },
        {
          "id": "st2",
          "stepNo": "03",
          "role": "[L3] 跨特权 open 双节点",
          "modelId": "T19",
          "paramsByBeat": [
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 (pid 1842 · vdec)",
                  "sub": "OpenDmabufHeap 双打开",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 VFS (dma-heap.c)",
                  "sub": "250:0 & 250:1 chrdev_open",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "X",
                  "title": "dma_heap_minors",
                  "sub": "[0] uncached | [1] cacheable",
                  "color": 4674921,
                  "edge": 9741240
                }
              ],
              "crossings": [
                {
                  "step": "待命: 尚未打开 /dev/dma_heap",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "waiting open()",
                  "y": 1.5,
                  "col": 6583435
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 (pid 1842 · vdec)",
                  "sub": "OpenDmabufHeap x2",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 dma_heap_open()",
                  "sub": "xa_load(minors, minor)",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "X",
                  "title": "双门户共池路由",
                  "sub": "0:uncached | 1:cached -> 同gen_pool",
                  "color": 14251782,
                  "edge": 16638023
                }
              ],
              "crossings": [
                {
                  "step": "1. open(carveout-heap)",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "fd=3 -> minor 0",
                  "y": 1.8,
                  "col": 3718648
                },
                {
                  "step": "2. open(...-cacheable)",
                  "fromZone": 1,
                  "toZone": 2,
                  "portal": "fd=4 -> minor 1",
                  "y": -1.4,
                  "col": 16498468
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 (pid 1842 · vdec)",
                  "sub": "OpenDmabufHeap 双打开",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 VFS (dma-heap.c)",
                  "sub": "250:0 & 250:1 chrdev_open",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "X",
                  "title": "dma_heap_minors",
                  "sub": "[0] uncached | [1] cacheable",
                  "color": 4674921,
                  "edge": 9741240
                }
              ],
              "crossings": [
                {
                  "step": "待命: 尚未打开 /dev/dma_heap",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "waiting open()",
                  "y": 1.5,
                  "col": 6583435
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 (pid 1842 · vdec)",
                  "sub": "OpenDmabufHeap 双打开",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 VFS (dma-heap.c)",
                  "sub": "250:0 & 250:1 chrdev_open",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "X",
                  "title": "dma_heap_minors",
                  "sub": "[0] uncached | [1] cacheable",
                  "color": 4674921,
                  "edge": 9741240
                }
              ],
              "crossings": [
                {
                  "step": "待命: 尚未打开 /dev/dma_heap",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "waiting open()",
                  "y": 1.5,
                  "col": 6583435
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 (pid 1842 · vdec)",
                  "sub": "OpenDmabufHeap 双打开",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 VFS (dma-heap.c)",
                  "sub": "250:0 & 250:1 chrdev_open",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "X",
                  "title": "dma_heap_minors",
                  "sub": "[0] uncached | [1] cacheable",
                  "color": 4674921,
                  "edge": 9741240
                }
              ],
              "crossings": [
                {
                  "step": "待命: 尚未打开 /dev/dma_heap",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "waiting open()",
                  "y": 1.5,
                  "col": 6583435
                }
              ]
            }
          ]
        },
        {
          "id": "st3",
          "stepNo": "04",
          "role": "[L4] gen_pool 物理 DDR",
          "modelId": "T21",
          "paramsByBeat": [
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 0,
              "showCacheSync": false
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 0,
              "showCacheSync": false
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                1,
                1,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 3,
              "allocCount": 5,
              "showCacheSync": true
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                1,
                1,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 3,
              "allocCount": 5,
              "showCacheSync": true
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 0,
              "showCacheSync": false
            }
          ]
        },
        {
          "id": "st4",
          "stepNo": "05",
          "role": "[L4] SUBFD 共享 kref",
          "modelId": "T20",
          "paramsByBeat": [
            {
              "resourceName": "carveout_backing (PP 4.5MB)",
              "resourceMode": "kref_shared",
              "ipcMode": "shm_dmabuf",
              "processes": [
                {
                  "id": "VDEC_DWL",
                  "tid": "pid 1842",
                  "fds": "fd=3(heap0),4(heap1)",
                  "mm": "未申请帧块",
                  "loopSteps": [
                    "1. DWLMallocLinear()",
                    "2. DWLFreeBlock()"
                  ],
                  "color": 165063
                },
                {
                  "id": "PP0_PP1",
                  "tid": "TacoOut",
                  "fds": "等待 SUBFD 子视图",
                  "mm": "offsets [0, +3.1MB]",
                  "loopSteps": [
                    "1. CreateSubfds()",
                    "2. 下游消费后 close"
                  ],
                  "color": 1096065
                }
              ],
              "krefHolders": [
                {
                  "id": "DPB_Slot",
                  "role": "主缓冲 fd=6",
                  "active": false
                },
                {
                  "id": "PP0_Main",
                  "role": "subfd[0] 1080p",
                  "active": false
                },
                {
                  "id": "PP1_Thumb",
                  "role": "subfd[1] +0x31_0000",
                  "active": false
                }
              ]
            },
            {
              "resourceName": "carveout_backing (PP 4.5MB)",
              "resourceMode": "kref_shared",
              "ipcMode": "shm_dmabuf",
              "processes": [
                {
                  "id": "VDEC_DWL",
                  "tid": "pid 1842",
                  "fds": "+ fd=3(250:0), fd=4(250:1)",
                  "mm": "待 ALLOC",
                  "loopSteps": [
                    "1. OpenDmabufHeap()",
                    "2. DWLAllocStream/DPB"
                  ],
                  "color": 165063
                },
                {
                  "id": "PP0_PP1",
                  "tid": "TacoOut",
                  "fds": "等待帧输出",
                  "mm": "offsets [0, +3.1MB]",
                  "loopSteps": [
                    "1. CreateSubfds()",
                    "2. 下游消费后 close"
                  ],
                  "color": 4674921
                }
              ],
              "krefHolders": [
                {
                  "id": "DPB_Slot",
                  "role": "主缓冲 fd=6",
                  "active": false
                },
                {
                  "id": "PP0_Main",
                  "role": "subfd[0] 1080p",
                  "active": false
                },
                {
                  "id": "PP1_Thumb",
                  "role": "subfd[1] +0x31_0000",
                  "active": false
                }
              ]
            },
            {
              "resourceName": "carveout_backing (PP 4.5MB)",
              "resourceMode": "kref_shared",
              "ipcMode": "shm_dmabuf",
              "processes": [
                {
                  "id": "VDEC_DWL",
                  "tid": "pid 1842",
                  "fds": "fd=5(1M), fd=6(4.5M)",
                  "mm": "0x2_0000_1000 / +20_0000",
                  "loopSteps": [
                    "1. DMA_BUF_EXPORT -> fd",
                    "2. VDEC 硬件写回帧"
                  ],
                  "color": 165063
                },
                {
                  "id": "PP0_PP1",
                  "tid": "TacoOut",
                  "fds": "等待 SUBFD 拆分",
                  "mm": "offsets [0, +3.1MB]",
                  "loopSteps": [
                    "1. CreateSubfds()",
                    "2. 下游消费后 close"
                  ],
                  "color": 1096065
                }
              ],
              "krefHolders": [
                {
                  "id": "DPB_Slot",
                  "role": "主缓冲 fd=6 (kref=1)",
                  "active": true
                },
                {
                  "id": "PP0_Main",
                  "role": "待 CreateSubfds",
                  "active": false
                },
                {
                  "id": "PP1_Thumb",
                  "role": "待 CreateSubfds",
                  "active": false
                }
              ]
            },
            {
              "resourceName": "carveout_backing (PP 4.5MB)",
              "resourceMode": "kref_shared",
              "ipcMode": "shm_dmabuf",
              "processes": [
                {
                  "id": "VDEC_DWL",
                  "tid": "pid 1842",
                  "fds": "fd=6 (原主句柄)",
                  "mm": "off=0x0 | kref+1",
                  "loopSteps": [
                    "1. CreateSubfds([0,+3.1M])",
                    "2. 等待消费完成"
                  ],
                  "color": 165063
                },
                {
                  "id": "PP0_PP1",
                  "tid": "VO + NPU",
                  "fds": "+ fd=7(PP0), fd=8(PP1)",
                  "mm": "同 0x2_0020_0000 零拷贝",
                  "loopSteps": [
                    "1. VO 读 PP0 主图",
                    "2. NPU 读 PP1 缩略图"
                  ],
                  "color": 1096065
                }
              ],
              "krefHolders": [
                {
                  "id": "DPB_Slot",
                  "role": "fd=6 主视图 (kref=1)",
                  "active": true
                },
                {
                  "id": "PP0_Main",
                  "role": "fd=7 VO 主出 (kref=2)",
                  "active": true
                },
                {
                  "id": "PP1_Thumb",
                  "role": "fd=8 AI 缩略 (kref=3★)",
                  "active": true
                }
              ]
            },
            {
              "resourceName": "carveout_backing (PP 4.5MB)",
              "resourceMode": "kref_shared",
              "ipcMode": "shm_dmabuf",
              "processes": [
                {
                  "id": "VDEC_DWL",
                  "tid": "pid 1842",
                  "fds": "fd=3(heap0),4(heap1)",
                  "mm": "未申请帧块",
                  "loopSteps": [
                    "1. DWLMallocLinear()",
                    "2. DWLFreeBlock()"
                  ],
                  "color": 165063
                },
                {
                  "id": "PP0_PP1",
                  "tid": "TacoOut",
                  "fds": "等待 SUBFD 子视图",
                  "mm": "offsets [0, +3.1MB]",
                  "loopSteps": [
                    "1. CreateSubfds()",
                    "2. 下游消费后 close"
                  ],
                  "color": 1096065
                }
              ],
              "krefHolders": [
                {
                  "id": "DPB_Slot",
                  "role": "close(6) kref=2",
                  "active": false
                },
                {
                  "id": "PP0_Main",
                  "role": "close(7) kref=1",
                  "active": false
                },
                {
                  "id": "PP1_Thumb",
                  "role": "close(8) kref=0 Free!",
                  "active": false
                }
              ]
            }
          ]
        },
        {
          "id": "st5",
          "stepNo": "06",
          "role": "[L5] 3D 实时 Shell /dev & /proc",
          "modelId": "T16",
          "paramsByBeat": [
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (pid 1842)",
              "badge": "Beat 1 待命",
              "dev": [
                "250:0 carveout-heap",
                "250:1 carveout-heap-cacheable"
              ],
              "sys": [
                "class/dma_heap -> 2"
              ],
              "proc": [
                "fd/0 -> /dev/pts/0"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (pid 1842)",
              "badge": "+fd/3,4 双门户",
              "dev": [
                "+ 250:0 carveout-heap",
                "+ 250:1 carveout-heap-cacheable"
              ],
              "sys": [
                "~ dev/char/250:0..1"
              ],
              "proc": [
                "+ fd/3 -> carveout-heap",
                "+ fd/4 -> ...-cacheable"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (pid 1842)",
              "badge": "+fd/5,6 (5.5MB)",
              "dev": [
                "+ 250:0 [1MB 0x2_0000_1000]",
                "+ 250:1 [4.5MB 0x2_0020_0000]"
              ],
              "sys": [
                "+ dmabuf/buffers/5,6"
              ],
              "proc": [
                "+ fd/5 -> anon:dmabuf [1MB]",
                "+ fd/6 -> anon:dmabuf [4.5MB]"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (pid 1842)",
              "badge": "+fd/7,8 (kref=3)",
              "dev": [
                "~ 250:1 [0B new]"
              ],
              "sys": [
                "~ dmabuf/buffers/6 [kref=3]"
              ],
              "proc": [
                "+ fd/7 -> subview PP0",
                "+ fd/8 -> subview PP1"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (pid 1842)",
              "badge": "-已释放 0 objs",
              "dev": [
                "- 250:0..1 released"
              ],
              "sys": [
                "- dmabuf/buffers/5,6"
              ],
              "proc": [
                "- fd/5..8 [unlinked]"
              ]
            }
          ]
        }
      ],
      "beats": [
        {
          "title": "B1 · 解码器清点缓冲需求",
          "short": "T27 帧池清点 1MB 码流 + 4.5MB DPB/PP",
          "activeStations": [
            "st0",
            "st1",
            "st5"
          ],
          "completedStations": [],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st1",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st1",
              "to": "st2",
              "label": "准备 open 需求",
              "color": 3718648
            }
          ],
          "focusStation": "overview",
          "shell": {
            "badge": "待命 · 0 dma-buf",
            "diffKind": "idle",
            "dev": [
              "/dev/dma_heap/carveout-heap (250:0)",
              "/dev/dma_heap/carveout-heap-cacheable (250:1)"
            ],
            "sys": [
              "/sys/class/dma_heap/carveout-heap/dev (250:0)",
              "/sys/class/dma_heap/carveout-heap-cacheable/dev (250:1)"
            ],
            "proc": [
              "/proc/1842/fd/0 -> /dev/pts/0",
              "/proc/dma_buf/heapinfo/carveout-heap (0 / 4294963200 B)",
              "/proc/dma_buf/heapinfo/carveout-heap-cacheable (0 / 4294963200 B)"
            ]
          },
          "logic": "场景起手 (T27 高亮): `libdec24` 识别 H264 码流需 1MB uncached，解码 DPB+PP 输出需 4.5MB cacheable。此刻右侧其余站均处于就绪待命态。",
          "heroStations": [
            "st0",
            "st1",
            "st5"
          ]
        },
        {
          "title": "B2 · 跨特权墙双开 250:0 & 250:1",
          "short": "T19 用户态 open() 分别路由两个 heap 门户",
          "activeStations": [
            "st0",
            "st1",
            "st2",
            "st5"
          ],
          "completedStations": [],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st2",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st1",
              "to": "st2",
              "label": "open 门户请求",
              "color": 3718648
            }
          ],
          "focusStation": "st1",
          "shell": {
            "badge": "+fd/3,4 双门户",
            "diffKind": "add",
            "dev": [
              "+ /dev/dma_heap/carveout-heap (minor=0 private_data=uncached)",
              "+ /dev/dma_heap/carveout-heap-cacheable (minor=1 private_data=cached)"
            ],
            "sys": [
              "~ /sys/dev/char/250:0 -> ../../devices/virtual/dma_heap/carveout-heap",
              "~ /sys/dev/char/250:1 -> ../../devices/virtual/dma_heap/carveout-heap-cacheable"
            ],
            "proc": [
              "+ /proc/1842/fd/3 -> /dev/dma_heap/carveout-heap (250:0)",
              "+ /proc/1842/fd/4 -> /dev/dma_heap/carveout-heap-cacheable (250:1)",
              "/proc/dma_buf/heapinfo/carveout-heap (0 B, 0 objs)"
            ]
          },
          "logic": "跨界建链 (T19 高亮): `dwl_linux.c` 与 `taco_vdec_chn_api.c` 穿过 Ring-3/Ring-0 分别打开 `250:0`（不带 Cache）与 `250:1`（带 Cache），T16 3D 终端即时新增 `fd/3, fd/4`。",
          "heroStations": [
            "st0",
            "st2",
            "st5"
          ]
        },
        {
          "title": "B3 · ioctl 切分 1MB 码流 + 4.5MB 帧块",
          "short": "T25 ioctl_alloc -> T21 gen_pool 置位切块",
          "activeStations": [
            "st0",
            "st3",
            "st5"
          ],
          "completedStations": [
            "st1",
            "st2"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st3",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st3",
              "to": "st5",
              "label": "导出 fd=5,6",
              "color": 3718648
            }
          ],
          "focusStation": "st3",
          "shell": {
            "badge": "+5.5MB 实切页",
            "diffKind": "add",
            "dev": [
              "+ /dev/dma_heap/carveout-heap (backing[0] 1MB @ 0x2_0000_1000)",
              "+ /dev/dma_heap/carveout-heap-cacheable (backing[1] 4.5MB @ 0x2_0020_0000)"
            ],
            "sys": [
              "+ /sys/kernel/dmabuf/buffers/5/size (1048576)",
              "+ /sys/kernel/dmabuf/buffers/6/size (4718592)"
            ],
            "proc": [
              "+ /proc/1842/fd/5 -> anon_inode:dmabuf [1048576 B]",
              "+ /proc/1842/fd/6 -> anon_inode:dmabuf [4718592 B]",
              "+ /proc/dma_buf/heapinfo/carveout-heap (1048576 / 4294963200 B, 1 obj)",
              "+ /proc/dma_buf/heapinfo/carveout-heap-cacheable (4718592 / 4294963200 B, 1 obj)"
            ]
          },
          "logic": "物理切页 (T25 + T21 同步激活): `DMA_HEAP_IOCTL_ALLOC` 命中分支 0，在同块 `0x2_0000_1000` 高32位 4GB `gen_pool` 位图中划出 1MB 码流与 4.5MB 帧空间，导出匿名文件句柄 `fd=5,6`。",
          "heroStations": [
            "st0",
            "st3",
            "st5"
          ]
        },
        {
          "title": "B4 · SUBFD 零拷贝一拆二 (kref=3)",
          "short": "T25 CreateSubfds -> T20 PP0+PP1 共享同一 backing",
          "activeStations": [
            "st0",
            "st4",
            "st5"
          ],
          "completedStations": [
            "st1",
            "st2",
            "st3"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st4",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st3",
              "to": "st4",
              "label": "共享同1块 backing kref=3",
              "color": 3462041
            },
            {
              "from": "st4",
              "to": "st5",
              "label": "+fd/7(PP0), fd/8(PP1)",
              "color": 11032055
            }
          ],
          "focusStation": "st4",
          "shell": {
            "badge": "~SUBFD kref=3 (+0B)",
            "diffKind": "mod",
            "dev": [
              "/dev/dma_heap/carveout-heap-cacheable (0B new @ 0x2_0020_0000)"
            ],
            "sys": [
              "~ /sys/kernel/dmabuf/buffers/6/exporter_name (carveout-heap-cacheable)",
              "~ /sys/kernel/dmabuf/buffers/6/size (4718592)"
            ],
            "proc": [
              "+ /proc/1842/fd/7 -> anon_inode:dmabuf [subfd PP0 off=0 3.11MB]",
              "+ /proc/1842/fd/8 -> anon_inode:dmabuf [subfd PP1 off=+0x0031_c000 1.38MB]",
              "~ /proc/dma_buf/bufinfo/slot_6 [4718592 B subviews=2 kref=3 0x2_0020_0000]"
            ]
          },
          "logic": "一拆二共享 (T20 `kref_shared` 点亮): `taco_vdec_chn_api.c:1608` 对 `fd=6` 拆出 `PP0(fd=7)` 和 `PP1(fd=8)` 两套视图，`gen_pool` 位图毫不增加，仅把底层 `backing` 引用计数推至 `kref=3`。",
          "heroStations": [
            "st3",
            "st4",
            "st5"
          ]
        },
        {
          "title": "B5 · DWLFreeBlock 全部归还 gen_pool",
          "short": "kref 3->2->1->0 触发 release()，位图清空归零",
          "activeStations": [
            "st0",
            "st3",
            "st4",
            "st5"
          ],
          "completedStations": [
            "st1",
            "st2"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st4",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st3",
              "to": "st5",
              "label": "heapinfo 归零",
              "color": 16007006
            }
          ],
          "focusStation": "overview",
          "shell": {
            "badge": "-全闭 0 B",
            "diffKind": "del",
            "dev": [
              "- /dev/dma_heap/carveout-heap (kref=0)",
              "- /dev/dma_heap/carveout-heap-cacheable (kref=0)"
            ],
            "sys": [
              "- /sys/kernel/dmabuf/buffers/5",
              "- /sys/kernel/dmabuf/buffers/6"
            ],
            "proc": [
              "- /proc/1842/fd/5..8 -> [unlinked]",
              "- /proc/dma_buf/heapinfo/carveout-heap (0 / 4294963200 B, 0 objs)",
              "- /proc/dma_buf/heapinfo/carveout-heap-cacheable (0 / 4294963200 B, 0 objs)"
            ]
          },
          "logic": "闭环回收: 当 `PP0`、`PP1` 及 `DPB` 全部 `close()` 使 `kref=0`，`T25` 跳至 `release`，`T21` 物理位图整片擦除回 `0`，4GB `gen_pool` 恢复空闲。",
          "heroStations": [
            "st0",
            "st4",
            "st5"
          ]
        }
      ]
    },
    "s2_jenc": {
      "id": "s2_jenc",
      "tabLabel": "S2 · 编码池 libenc24+ffmpeg",
      "sched": "4MB×16 环形预切 + 运行期 0 ioctl",
      "summary": {
        "who": "JPEG 高频编码池 (libenc24) + ffmpeg 编码",
        "openNode": "carveout-heap-cacheable (250:1)",
        "allocSize": "启动预切 4MB × 16 = 64MB；>4MB 独占回退；ffmpeg 懒扩容",
        "releaseWhen": "单帧Push回池(不还DDR)；DestroyMemPool 一次关 16 fd"
      },
      "driverBigLogic": [
        "1. 启动预钉死 (T19+T21): 初始化一次向内核要满 64MB 连续块存入 T08 环形池。",
        "2. 热路径零陷入 (T08+T25): 运行期纯用户态 Pop/Push 复用，免掉进内核抖动。",
        "3. 大块即时兜底: 超4MB临时独占申请，编完立刻销毁。"
      ],
      "callers": [
        "ewl_x280_common.c -> carveout-heap-cacheable",
        "taco_jenc_interface.c:76 -> 4MB × 16 MemPool",
        "tamediacodec_enc.c / jpegenc.c -> lazy block"
      ],
      "ddrChunks": [
        {
          "id": "c_pool",
          "startFrac": 0.04,
          "widthFrac": 0.62,
          "color": 9133302,
          "label": "64MB 预留编码池 (4MB×16)",
          "paddr": "0x2_0100_0000",
          "activeFromBeat": 1,
          "freedAtBeat": 4
        },
        {
          "id": "c_big",
          "startFrac": 0.7,
          "widthFrac": 0.14,
          "color": 16096779,
          "label": ">4MB 独占临时 8MB",
          "paddr": "0x2_0500_0000",
          "activeFromBeat": 3,
          "freedAtBeat": 4
        }
      ],
      "stations": [
        {
          "id": "st0",
          "stepNo": "01",
          "role": "[L1->L4] libenc24 编码池全栈调用树",
          "modelId": "T01",
          "baseParams": {
            "activeStep": 0,
            "headerLabel": "S2 [L1->L4] libenc24 编码池全栈调用树",
            "steps": [
              {
                "lbl": "t=0 [L1] tamediacodec_jpegenc / taco_jenc",
                "depth": 0,
                "codeLine": "taco_jenc_create() -> ewl_x280_common.c",
                "vars": {
                  "fps": "30-60fps JPEG",
                  "block_sz": "4MB × 16",
                  "pid": "2015"
                }
              },
              {
                "lbl": "t=1 [L2] DmabufHeapCreateMemPool(4MB,16)",
                "depth": 1,
                "codeLine": "pool = DmabufHeapCreateMemPool(4194304, 16)",
                "vars": {
                  "pool_total": "64 MB",
                  "ring_cap": "16 slots"
                }
              },
              {
                "lbl": "t=2 [L3] open(250:1) 启动切 16 块/运行期 0次",
                "depth": 2,
                "codeLine": "ioctl(ALLOC)×16 at init; SYNC only on frame",
                "vars": {
                  "hot_ioctl": "0 calls/frame",
                  "fallback": ">4MB -> 8MB"
                }
              },
              {
                "lbl": "t=3 [L4] carveout_heap 导出常驻 16×dmabuf",
                "depth": 3,
                "codeLine": "dma_buf_export() -> fd/10..25 pinned in pool",
                "vars": {
                  "objs": "16 pinned",
                  "sync": "DMA_BUF_SYNC"
                }
              },
              {
                "lbl": "t=4 [L5] gen_pool 钉死 64MB / Destroy 全归还",
                "depth": 4,
                "codeLine": "gen_pool_alloc(64MB) -> DestroyMemPool close",
                "vars": {
                  "paddr": "0x2_0100_0000",
                  "hw": "X280 JENC"
                }
              }
            ],
            "arcs": [
              {
                "from": 3,
                "to": 1,
                "label": "fd/10..25 池复用"
              }
            ]
          },
          "paramsByBeat": [
            {
              "headerLabel": "S2 [L1->L4] libenc24 编码池全栈调用树",
              "steps": [
                {
                  "lbl": "t=0 [L1] tamediacodec_jpegenc / taco_jenc",
                  "depth": 0,
                  "codeLine": "taco_jenc_create() -> ewl_x280_common.c",
                  "vars": {
                    "fps": "30-60fps JPEG",
                    "block_sz": "4MB × 16",
                    "pid": "2015"
                  }
                },
                {
                  "lbl": "t=1 [L2] DmabufHeapCreateMemPool(4MB,16)",
                  "depth": 1,
                  "codeLine": "pool = DmabufHeapCreateMemPool(4194304, 16)",
                  "vars": {
                    "pool_total": "64 MB",
                    "ring_cap": "16 slots"
                  }
                },
                {
                  "lbl": "t=2 [L3] open(250:1) 启动切 16 块/运行期 0次",
                  "depth": 2,
                  "codeLine": "ioctl(ALLOC)×16 at init; SYNC only on frame",
                  "vars": {
                    "hot_ioctl": "0 calls/frame",
                    "fallback": ">4MB -> 8MB"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout_heap 导出常驻 16×dmabuf",
                  "depth": 3,
                  "codeLine": "dma_buf_export() -> fd/10..25 pinned in pool",
                  "vars": {
                    "objs": "16 pinned",
                    "sync": "DMA_BUF_SYNC"
                  }
                },
                {
                  "lbl": "t=4 [L5] gen_pool 钉死 64MB / Destroy 全归还",
                  "depth": 4,
                  "codeLine": "gen_pool_alloc(64MB) -> DestroyMemPool close",
                  "vars": {
                    "paddr": "0x2_0100_0000",
                    "hw": "X280 JENC"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 3,
                  "to": 1,
                  "label": "fd/10..25 池复用"
                }
              ],
              "activeStep": 0
            },
            {
              "headerLabel": "S2 [L1->L4] libenc24 编码池全栈调用树",
              "steps": [
                {
                  "lbl": "t=0 [L1] tamediacodec_jpegenc / taco_jenc",
                  "depth": 0,
                  "codeLine": "taco_jenc_create() -> ewl_x280_common.c",
                  "vars": {
                    "fps": "30-60fps JPEG",
                    "block_sz": "4MB × 16",
                    "pid": "2015"
                  }
                },
                {
                  "lbl": "t=1 [L2] DmabufHeapCreateMemPool(4MB,16)",
                  "depth": 1,
                  "codeLine": "pool = DmabufHeapCreateMemPool(4194304, 16)",
                  "vars": {
                    "pool_total": "64 MB",
                    "ring_cap": "16 slots"
                  }
                },
                {
                  "lbl": "t=2 [L3] open(250:1) 启动切 16 块/运行期 0次",
                  "depth": 2,
                  "codeLine": "ioctl(ALLOC)×16 at init; SYNC only on frame",
                  "vars": {
                    "hot_ioctl": "0 calls/frame",
                    "fallback": ">4MB -> 8MB"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout_heap 导出常驻 16×dmabuf",
                  "depth": 3,
                  "codeLine": "dma_buf_export() -> fd/10..25 pinned in pool",
                  "vars": {
                    "objs": "16 pinned",
                    "sync": "DMA_BUF_SYNC"
                  }
                },
                {
                  "lbl": "t=4 [L5] gen_pool 钉死 64MB / Destroy 全归还",
                  "depth": 4,
                  "codeLine": "gen_pool_alloc(64MB) -> DestroyMemPool close",
                  "vars": {
                    "paddr": "0x2_0100_0000",
                    "hw": "X280 JENC"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 3,
                  "to": 1,
                  "label": "fd/10..25 池复用"
                }
              ],
              "activeStep": 1
            },
            {
              "headerLabel": "S2 [L1->L4] libenc24 编码池全栈调用树",
              "steps": [
                {
                  "lbl": "t=0 [L1] tamediacodec_jpegenc / taco_jenc",
                  "depth": 0,
                  "codeLine": "taco_jenc_create() -> ewl_x280_common.c",
                  "vars": {
                    "fps": "30-60fps JPEG",
                    "block_sz": "4MB × 16",
                    "pid": "2015"
                  }
                },
                {
                  "lbl": "t=1 [L2] DmabufHeapCreateMemPool(4MB,16)",
                  "depth": 1,
                  "codeLine": "pool = DmabufHeapCreateMemPool(4194304, 16)",
                  "vars": {
                    "pool_total": "64 MB",
                    "ring_cap": "16 slots"
                  }
                },
                {
                  "lbl": "t=2 [L3] open(250:1) 启动切 16 块/运行期 0次",
                  "depth": 2,
                  "codeLine": "ioctl(ALLOC)×16 at init; SYNC only on frame",
                  "vars": {
                    "hot_ioctl": "0 calls/frame",
                    "fallback": ">4MB -> 8MB"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout_heap 导出常驻 16×dmabuf",
                  "depth": 3,
                  "codeLine": "dma_buf_export() -> fd/10..25 pinned in pool",
                  "vars": {
                    "objs": "16 pinned",
                    "sync": "DMA_BUF_SYNC"
                  }
                },
                {
                  "lbl": "t=4 [L5] gen_pool 钉死 64MB / Destroy 全归还",
                  "depth": 4,
                  "codeLine": "gen_pool_alloc(64MB) -> DestroyMemPool close",
                  "vars": {
                    "paddr": "0x2_0100_0000",
                    "hw": "X280 JENC"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 3,
                  "to": 1,
                  "label": "fd/10..25 池复用"
                }
              ],
              "activeStep": 2
            },
            {
              "headerLabel": "S2 [L1->L4] libenc24 编码池全栈调用树",
              "steps": [
                {
                  "lbl": "t=0 [L1] tamediacodec_jpegenc / taco_jenc",
                  "depth": 0,
                  "codeLine": "taco_jenc_create() -> ewl_x280_common.c",
                  "vars": {
                    "fps": "30-60fps JPEG",
                    "block_sz": "4MB × 16",
                    "pid": "2015"
                  }
                },
                {
                  "lbl": "t=1 [L2] DmabufHeapCreateMemPool(4MB,16)",
                  "depth": 1,
                  "codeLine": "pool = DmabufHeapCreateMemPool(4194304, 16)",
                  "vars": {
                    "pool_total": "64 MB",
                    "ring_cap": "16 slots"
                  }
                },
                {
                  "lbl": "t=2 [L3] open(250:1) 启动切 16 块/运行期 0次",
                  "depth": 2,
                  "codeLine": "ioctl(ALLOC)×16 at init; SYNC only on frame",
                  "vars": {
                    "hot_ioctl": "0 calls/frame",
                    "fallback": ">4MB -> 8MB"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout_heap 导出常驻 16×dmabuf",
                  "depth": 3,
                  "codeLine": "dma_buf_export() -> fd/10..25 pinned in pool",
                  "vars": {
                    "objs": "16 pinned",
                    "sync": "DMA_BUF_SYNC"
                  }
                },
                {
                  "lbl": "t=4 [L5] gen_pool 钉死 64MB / Destroy 全归还",
                  "depth": 4,
                  "codeLine": "gen_pool_alloc(64MB) -> DestroyMemPool close",
                  "vars": {
                    "paddr": "0x2_0100_0000",
                    "hw": "X280 JENC"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 3,
                  "to": 1,
                  "label": "fd/10..25 池复用"
                }
              ],
              "activeStep": 3
            },
            {
              "headerLabel": "S2 [L1->L4] libenc24 编码池全栈调用树",
              "steps": [
                {
                  "lbl": "t=0 [L1] tamediacodec_jpegenc / taco_jenc",
                  "depth": 0,
                  "codeLine": "taco_jenc_create() -> ewl_x280_common.c",
                  "vars": {
                    "fps": "30-60fps JPEG",
                    "block_sz": "4MB × 16",
                    "pid": "2015"
                  }
                },
                {
                  "lbl": "t=1 [L2] DmabufHeapCreateMemPool(4MB,16)",
                  "depth": 1,
                  "codeLine": "pool = DmabufHeapCreateMemPool(4194304, 16)",
                  "vars": {
                    "pool_total": "64 MB",
                    "ring_cap": "16 slots"
                  }
                },
                {
                  "lbl": "t=2 [L3] open(250:1) 启动切 16 块/运行期 0次",
                  "depth": 2,
                  "codeLine": "ioctl(ALLOC)×16 at init; SYNC only on frame",
                  "vars": {
                    "hot_ioctl": "0 calls/frame",
                    "fallback": ">4MB -> 8MB"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout_heap 导出常驻 16×dmabuf",
                  "depth": 3,
                  "codeLine": "dma_buf_export() -> fd/10..25 pinned in pool",
                  "vars": {
                    "objs": "16 pinned",
                    "sync": "DMA_BUF_SYNC"
                  }
                },
                {
                  "lbl": "t=4 [L5] gen_pool 钉死 64MB / Destroy 全归还",
                  "depth": 4,
                  "codeLine": "gen_pool_alloc(64MB) -> DestroyMemPool close",
                  "vars": {
                    "paddr": "0x2_0100_0000",
                    "hw": "X280 JENC"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 3,
                  "to": 1,
                  "label": "fd/10..25 池复用"
                }
              ],
              "activeStep": 4
            }
          ]
        },
        {
          "id": "st1",
          "stepNo": "02",
          "role": "[L2] 16槽环形池 Pop/Push",
          "modelId": "T08",
          "paramsByBeat": [
            {
              "title": "MemPool Ring (16×4MB)",
              "capacity": 10,
              "headIdx": 0,
              "tailIdx": 0
            },
            {
              "title": "MemPool Ring (16×4MB)",
              "capacity": 10,
              "headIdx": 0,
              "tailIdx": 9
            },
            {
              "title": "MemPool Ring (16×4MB)",
              "capacity": 10,
              "headIdx": 3,
              "tailIdx": 5
            },
            {
              "title": "MemPool Ring (16×4MB)",
              "capacity": 10,
              "headIdx": 5,
              "tailIdx": 7
            },
            {
              "title": "MemPool Ring (16×4MB)",
              "capacity": 10,
              "headIdx": 0,
              "tailIdx": 0
            }
          ]
        },
        {
          "id": "st2",
          "stepNo": "03",
          "role": "[L3] 启动跨一次 open",
          "modelId": "T19",
          "paramsByBeat": [
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 (libenc24 / ffmpeg)",
                  "sub": "taco_jenc_interface.c",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 250:1 (-cacheable)",
                  "sub": "PREALLOCATED 4MB x 16",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "M",
                  "title": "用户态 Ring 池常驻",
                  "sub": "单帧编解码不再进内核!",
                  "color": 4674921,
                  "edge": 9741240
                }
              ],
              "crossings": [
                {
                  "step": "待命: 准备启动建池",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "waiting pool init",
                  "y": 1.5,
                  "col": 6583435
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 (pid 2015)",
                  "sub": "MemPool 初始化阶段",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 250:1 (-cacheable)",
                  "sub": "ioctl ALLOC × 16",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "M",
                  "title": "RingPool (64MB 常驻)",
                  "sub": "fd 10..25 钉驻在手",
                  "color": 1096065,
                  "edge": 7268279
                }
              ],
              "crossings": [
                {
                  "step": "1. 启动 alloc×16 -> 64MB",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "fd 10..25 常驻",
                  "y": 1.6,
                  "col": 3718648
                },
                {
                  "step": "2. 交由用户态 Ring 托管",
                  "fromZone": 1,
                  "toZone": 2,
                  "portal": "0 ioctl 运行期",
                  "y": -1.5,
                  "col": 3462041
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 (libenc24 / ffmpeg)",
                  "sub": "taco_jenc_interface.c",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 250:1 (-cacheable)",
                  "sub": "PREALLOCATED 4MB x 16",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "M",
                  "title": "用户态 Ring 池常驻",
                  "sub": "单帧编解码不再进内核!",
                  "color": 4674921,
                  "edge": 9741240
                }
              ],
              "crossings": [
                {
                  "step": "待命: 准备启动建池",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "waiting pool init",
                  "y": 1.5,
                  "col": 6583435
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 (libenc24 / ffmpeg)",
                  "sub": "taco_jenc_interface.c",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 250:1 (-cacheable)",
                  "sub": "PREALLOCATED 4MB x 16",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "M",
                  "title": "用户态 Ring 池常驻",
                  "sub": "单帧编解码不再进内核!",
                  "color": 4674921,
                  "edge": 9741240
                }
              ],
              "crossings": [
                {
                  "step": "待命: 准备启动建池",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "waiting pool init",
                  "y": 1.5,
                  "col": 6583435
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 (libenc24 / ffmpeg)",
                  "sub": "taco_jenc_interface.c",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 250:1 (-cacheable)",
                  "sub": "PREALLOCATED 4MB x 16",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "M",
                  "title": "用户态 Ring 池常驻",
                  "sub": "单帧编解码不再进内核!",
                  "color": 4674921,
                  "edge": 9741240
                }
              ],
              "crossings": [
                {
                  "step": "待命: 准备启动建池",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "waiting pool init",
                  "y": 1.5,
                  "col": 6583435
                }
              ]
            }
          ]
        },
        {
          "id": "st3",
          "stepNo": "04",
          "role": "[L3] Bypass vs 回退 ioctl",
          "modelId": "T25",
          "paramsByBeat": [
            {
              "entryName": "enc_mempool_route()",
              "activeCmdIdx": -1,
              "cases": [
                {
                  "opcode": "INIT: CREATE_MEMPOOL",
                  "handler": "16x ioctl ALLOC(4MB)=64MB",
                  "ret": "16 fds 常驻"
                },
                {
                  "opcode": "RUN <=4MB: POP_RING",
                  "handler": "纯用户态指针 Pop/Push",
                  "ret": "0 ioctl!"
                },
                {
                  "opcode": "RUN >4MB: FALLBACK_ALLOC",
                  "handler": "临时 ioctl ALLOC + 用完即 close",
                  "ret": "独占大块"
                },
                {
                  "opcode": "EXIT: DESTROY_MEMPOOL",
                  "handler": "一次性 close(fd[0..15])",
                  "ret": "归还 64MB"
                }
              ]
            },
            {
              "entryName": "enc_mempool_route()",
              "activeCmdIdx": 0,
              "cases": [
                {
                  "opcode": "INIT: CREATE_MEMPOOL",
                  "handler": "16x ioctl ALLOC(4MB)=64MB",
                  "ret": "16 fds 常驻"
                },
                {
                  "opcode": "RUN <=4MB: POP_RING",
                  "handler": "纯用户态指针 Pop/Push",
                  "ret": "0 ioctl!"
                },
                {
                  "opcode": "RUN >4MB: FALLBACK_ALLOC",
                  "handler": "临时 ioctl ALLOC + 用完即 close",
                  "ret": "独占大块"
                },
                {
                  "opcode": "EXIT: DESTROY_MEMPOOL",
                  "handler": "一次性 close(fd[0..15])",
                  "ret": "归还 64MB"
                }
              ]
            },
            {
              "entryName": "enc_mempool_route()",
              "activeCmdIdx": 1,
              "cases": [
                {
                  "opcode": "INIT: CREATE_MEMPOOL",
                  "handler": "16x ioctl ALLOC(4MB)=64MB",
                  "ret": "16 fds 常驻"
                },
                {
                  "opcode": "RUN <=4MB: POP_RING",
                  "handler": "纯用户态指针 Pop/Push",
                  "ret": "0 ioctl!"
                },
                {
                  "opcode": "RUN >4MB: FALLBACK_ALLOC",
                  "handler": "临时 ioctl ALLOC + 用完即 close",
                  "ret": "独占大块"
                },
                {
                  "opcode": "EXIT: DESTROY_MEMPOOL",
                  "handler": "一次性 close(fd[0..15])",
                  "ret": "归还 64MB"
                }
              ]
            },
            {
              "entryName": "enc_mempool_route()",
              "activeCmdIdx": 2,
              "cases": [
                {
                  "opcode": "INIT: CREATE_MEMPOOL",
                  "handler": "16x ioctl ALLOC(4MB)=64MB",
                  "ret": "16 fds 常驻"
                },
                {
                  "opcode": "RUN <=4MB: POP_RING",
                  "handler": "纯用户态指针 Pop/Push",
                  "ret": "0 ioctl!"
                },
                {
                  "opcode": "RUN >4MB: FALLBACK_ALLOC",
                  "handler": "临时 ioctl ALLOC + 用完即 close",
                  "ret": "独占大块"
                },
                {
                  "opcode": "EXIT: DESTROY_MEMPOOL",
                  "handler": "一次性 close(fd[0..15])",
                  "ret": "归还 64MB"
                }
              ]
            },
            {
              "entryName": "enc_mempool_route()",
              "activeCmdIdx": 3,
              "cases": [
                {
                  "opcode": "INIT: CREATE_MEMPOOL",
                  "handler": "16x ioctl ALLOC(4MB)=64MB",
                  "ret": "16 fds 常驻"
                },
                {
                  "opcode": "RUN <=4MB: POP_RING",
                  "handler": "纯用户态指针 Pop/Push",
                  "ret": "0 ioctl!"
                },
                {
                  "opcode": "RUN >4MB: FALLBACK_ALLOC",
                  "handler": "临时 ioctl ALLOC + 用完即 close",
                  "ret": "独占大块"
                },
                {
                  "opcode": "EXIT: DESTROY_MEMPOOL",
                  "handler": "一次性 close(fd[0..15])",
                  "ret": "归还 64MB"
                }
              ]
            }
          ]
        },
        {
          "id": "st4",
          "stepNo": "05",
          "role": "[L4] 64MB 物理 DDR 常驻",
          "modelId": "T21",
          "paramsByBeat": [
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 0,
              "showCacheSync": false
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 14,
              "showCacheSync": true
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 14,
              "showCacheSync": true
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                1,
                1,
                1,
                1,
                1,
                1,
                1,
                1,
                1,
                1,
                1,
                1,
                1,
                1,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 15,
              "allocCount": 4,
              "showCacheSync": true
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 0,
              "showCacheSync": false
            }
          ]
        },
        {
          "id": "st5",
          "stepNo": "06",
          "role": "[L5] 3D 实时 Shell /proc/fd",
          "modelId": "T16",
          "paramsByBeat": [
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (libenc24)",
              "badge": "待命 · 0 fd",
              "dev": [
                "250:1 carveout-heap-cacheable"
              ],
              "sys": [
                "class/dma_heap/250:1"
              ],
              "proc": [
                "fd/0 -> /dev/pts/1"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (libenc24)",
              "badge": "+64MB (16 fds)",
              "dev": [
                "+ 250:1 [16 × 4MB]"
              ],
              "sys": [
                "+ dmabuf/buffers/10..25"
              ],
              "proc": [
                "+ fd/10..25 -> dmabuf [4MB×16]"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (libenc24)",
              "badge": "~热路径 0 alloc",
              "dev": [
                "~ 250:1 [pool steady]"
              ],
              "sys": [
                "~ dmabuf/buffers/10..25"
              ],
              "proc": [
                "fd/10..25 -> dmabuf [64MB]"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (libenc24)",
              "badge": "+fd/26 临时 8MB",
              "dev": [
                "~ 250:1 [+8MB tmp]"
              ],
              "sys": [
                "+ dmabuf/buffers/26 [8MB]"
              ],
              "proc": [
                "fd/10..25 [64MB pool]",
                "+ fd/26 -> dmabuf [8MB]"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (libenc24)",
              "badge": "-已释放 64MB",
              "dev": [
                "- 250:1 [pool freed]"
              ],
              "sys": [
                "- dmabuf/buffers/10..25"
              ],
              "proc": [
                "- fd/10..25 [closed]"
              ]
            }
          ]
        }
      ],
      "beats": [
        {
          "title": "B1 · 编码需求: 避免每帧进内核",
          "short": "JPEG/H264 抓拍需要零抖动复用 4MB 块",
          "activeStations": [
            "st0",
            "st5"
          ],
          "completedStations": [],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st5",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            }
          ],
          "focusStation": "overview",
          "shell": {
            "badge": "待命 · 0 fd",
            "diffKind": "idle",
            "dev": [
              "/dev/dma_heap/carveout-heap-cacheable (250:1)"
            ],
            "sys": [
              "/sys/class/dma_heap/carveout-heap-cacheable/dev (250:1)"
            ],
            "proc": [
              "/proc/2015/fd/0 -> /dev/pts/1",
              "/proc/dma_buf/heapinfo/carveout-heap-cacheable (0 / 4294963200 B, 0 objs)"
            ]
          },
          "logic": "高维需求: JPEG 连拍若每帧 `open+ioctl+close` 抖动极大。`taco_jenc_interface.c` 采用启动即一次性预切 `4MB × 16 = 64MB` 策略。",
          "heroStations": [
            "st0",
            "st5"
          ]
        },
        {
          "title": "B2 · 启动一次性预占 16 × 4MB",
          "short": "T19 + T21 钉死 64MB 物理条带并填满 T08 环形池",
          "activeStations": [
            "st0",
            "st2",
            "st1",
            "st4",
            "st3",
            "st5"
          ],
          "completedStations": [],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st4",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st2",
              "to": "st1",
              "label": "填充 16 槽环",
              "color": 3462041
            },
            {
              "from": "st1",
              "to": "st4",
              "label": "占满 64MB DDR",
              "color": 16498468
            }
          ],
          "focusStation": "st3",
          "shell": {
            "badge": "+64MB (16 fds)",
            "diffKind": "add",
            "dev": [
              "+ /dev/dma_heap/carveout-heap-cacheable (16 × 4MB @ 0x2_0100_0000..0x2_04ff_ffff)"
            ],
            "sys": [
              "+ /sys/kernel/dmabuf/buffers/10..25/size (4194304 × 16)"
            ],
            "proc": [
              "+ /proc/2015/fd/10..25 -> anon_inode:dmabuf [4194304 B × 16]",
              "+ /proc/dma_buf/heapinfo/carveout-heap-cacheable (67108864 / 4294963200 B, 16 objs)"
            ]
          },
          "logic": "空间换时间: 启动时刻 `T25` 命中初始化分支，在 `T21` 切满 16 格连续物理 DDR (`64MB`) 并托管进 `T08 RingBuffer`。",
          "heroStations": [
            "st2",
            "st4",
            "st5"
          ]
        },
        {
          "title": "B3 · 单帧抓拍循环: 0 次内核分配",
          "short": "T08 Pop/Push 循环指针转动，T21 物理池纹丝不动",
          "activeStations": [
            "st0",
            "st1",
            "st3",
            "st5"
          ],
          "completedStations": [
            "st2",
            "st4"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st3",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st1",
              "to": "st3",
              "label": "Bypass ioctl_alloc",
              "color": 3462041
            }
          ],
          "focusStation": "st2",
          "shell": {
            "badge": "~热路径 0 alloc",
            "diffKind": "mod",
            "dev": [
              "~ /dev/dma_heap/carveout-heap-cacheable (0 new alloc)"
            ],
            "sys": [
              "~ /sys/kernel/dmabuf/buffers/10..25 (DMA_BUF_IOCTL_SYNC flush)"
            ],
            "proc": [
              "/proc/2015/fd/10..25 -> anon_inode:dmabuf [pool Pop/Push]",
              "~ /proc/dma_buf/heapinfo/carveout-heap-cacheable (67108864 B steady)"
            ]
          },
          "logic": "热路径零陷入: `T08 RingBuffer` 顺时针推进 `head/tail`，编码完 `Push` 回池不销毁 fd；观察 `T21` 物理条带与 `T16` 文件树完全稳定无新增对象！",
          "heroStations": [
            "st1",
            "st3",
            "st5"
          ]
        },
        {
          "title": "B4 · >4MB 超大帧独占分配与即时回退",
          "short": "T25 命中 FALLBACK_ALLOC，用完即刻 close(独占 fd)",
          "activeStations": [
            "st0",
            "st1",
            "st4",
            "st3",
            "st5"
          ],
          "completedStations": [
            "st2"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st3",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st3",
              "to": "st4",
              "label": "临时ALLOC +8MB",
              "color": 16498468
            },
            {
              "from": "st4",
              "to": "st5",
              "label": "+fd/26 (用完即close)",
              "color": 16498468
            }
          ],
          "focusStation": "st4",
          "shell": {
            "badge": "+fd/26 临时 8MB",
            "diffKind": "mod",
            "dev": [
              "~ /dev/dma_heap/carveout-heap-cacheable (+8MB fallback @ 0x2_0500_0000)"
            ],
            "sys": [
              "+ /sys/kernel/dmabuf/buffers/26/size (8388608)"
            ],
            "proc": [
              "/proc/2015/fd/10..25 -> anon_inode:dmabuf [64MB pool]",
              "+ /proc/2015/fd/26 -> anon_inode:dmabuf [8388608 B tmp]",
              "~ /proc/dma_buf/heapinfo/carveout-heap-cacheable (75497472 B peak -> 67108864 B)"
            ]
          },
          "logic": "弹性兜底: 一旦分辨率暴涨突破 4MB 单槽上限 (`tamediacodec_jpegenc.c` 懒扩容同理)，`T25` 切到分支 2 在 `T21` 额外切出 `8MB` 临时块并在该帧结束立即归还。",
          "heroStations": [
            "st4",
            "st3",
            "st5"
          ]
        },
        {
          "title": "B5 · DestroyMemPool 全池清空归还",
          "short": "模块销毁一次关闭 fd/10..25，64MB 全归还 DDR",
          "activeStations": [
            "st0",
            "st1",
            "st4",
            "st3",
            "st5"
          ],
          "completedStations": [
            "st2"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st4",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st3",
              "to": "st1",
              "label": "DestroyMemPool",
              "color": 16007006
            },
            {
              "from": "st1",
              "to": "st4",
              "label": "全部释放 64MB",
              "color": 16007006
            },
            {
              "from": "st4",
              "to": "st5",
              "label": "fd/10..25 全部清除",
              "color": 16007006
            }
          ],
          "focusStation": "overview",
          "shell": {
            "badge": "-64MB 池销毁",
            "diffKind": "del",
            "dev": [
              "- /dev/dma_heap/carveout-heap-cacheable (16 blocks freed)"
            ],
            "sys": [
              "- /sys/kernel/dmabuf/buffers/10..25"
            ],
            "proc": [
              "- /proc/2015/fd/10..25 -> [closed]",
              "- /proc/dma_buf/heapinfo/carveout-heap-cacheable (0 / 4294963200 B, 0 objs)"
            ]
          },
          "logic": "模块卸载: 退出阶段 `T25` 执行分支 3 `DestroyMemPool`，`T08` 清空，`T21` 16 格亮块彻底擦零。",
          "heroStations": [
            "st0",
            "st4",
            "st5"
          ]
        }
      ]
    },
    "s3_ai_cv": {
      "id": "s3_ai_cv",
      "tabLabel": "S3 · AI/视觉 Pipeline+NPU",
      "sched": "Y/UV 双物理段 + RAII 自动销毁",
      "summary": {
        "who": "taco-pipeline YOLO11 + ta-opencv + libmm + NPU",
        "openNode": "carveout-heap-cacheable (250:1) (用完即关/dev fd)",
        "allocSize": "640×640 NV12 = 600KB 页对齐 + cv::Mat 动态帧",
        "releaseWhen": "DmaBufferHandle / AVBufferRef RAII 析构自动 close"
      },
      "driverBigLogic": [
        "1. 即拿即关 (T19): OpenCV hal 拿到 mem fd 后立刻关 /dev/dma_heap 防泄漏。",
        "2. 两段直喂 (T21+T20): 2D letterbox 写完切 Y/UV 物理址直喂 NPU VIP。",
        "3. RAII 闭环 (T02): 作用域退出自动解除 NPU/VMA 引用回收 DDR。"
      ],
      "callers": [
        "yolo11_detection_element.cpp:2070 -> 600KB NV12",
        "ta-opencv/hal.cpp:175 -> FreeAllocator asap",
        "ta_runtime_set_input_pha(Y, UV) -> VIP NPU"
      ],
      "ddrChunks": [
        {
          "id": "c_yolo",
          "startFrac": 0.08,
          "widthFrac": 0.24,
          "color": 440020,
          "label": "640×640 NV12 600KB (Y+UV)",
          "paddr": "0x2_0300_0000",
          "activeFromBeat": 1,
          "freedAtBeat": 4
        }
      ],
      "stations": [
        {
          "id": "st0",
          "stepNo": "01",
          "role": "[L1->L4] YOLO11/OpenCV -> NPU 全栈树",
          "modelId": "T01",
          "baseParams": {
            "activeStep": 0,
            "headerLabel": "S3 [L1->L4] YOLO11/OpenCV -> NPU 全栈树",
            "steps": [
              {
                "lbl": "t=0 [L1] yolo11_detection_element / cv::Mat",
                "depth": 0,
                "codeLine": "Yolo11Element::Process() / hal.cpp:175",
                "vars": {
                  "input": "640x640 NV12",
                  "bytes": "614400 (600KB)",
                  "pid": "2201"
                }
              },
              {
                "lbl": "t=1 [L2] BufferAllocator + 即关 /dev 节点 fd",
                "depth": 1,
                "codeLine": "alloc(heap, 600KB) -> FreeDmabufHeapAllocator()",
                "vars": {
                  "dev_fd8": "closed ASAP",
                  "mem_fd": "9 (kept)"
                }
              },
              {
                "lbl": "t=2 [L3] DMA_BUF_IOCTL_SYNC 刷 L1/L2 Cache",
                "depth": 2,
                "codeLine": "ioctl(fd9, DMA_BUF_IOCTL_SYNC, END_CPU_WRITE)",
                "vars": {
                  "node": "250:1 cached",
                  "sync": "clean cache"
                }
              },
              {
                "lbl": "t=3 [L4] ta_runtime_set_input_pha(Y, UV) -> VIP",
                "depth": 3,
                "codeLine": "vipcore_drv attach(dmabuf_9) -> kref=3",
                "vars": {
                  "kref": "3",
                  "y_pa": "0x2_0600_0000",
                  "uv_pa": "+0x64000"
                }
              },
              {
                "lbl": "t=4 [L5] NPU VIP 推理 + ~DmaBufferHandle RAII",
                "depth": 4,
                "codeLine": "gen_pool(600KB) -> vipcore IRQ -> RAII close",
                "vars": {
                  "hw": "/dev/vipcore",
                  "raii": "0 leak"
                }
              }
            ],
            "arcs": [
              {
                "from": 3,
                "to": 1,
                "label": "fd=9 零拷贝喂 VIP"
              }
            ]
          },
          "paramsByBeat": [
            {
              "headerLabel": "S3 [L1->L4] YOLO11/OpenCV -> NPU 全栈树",
              "steps": [
                {
                  "lbl": "t=0 [L1] yolo11_detection_element / cv::Mat",
                  "depth": 0,
                  "codeLine": "Yolo11Element::Process() / hal.cpp:175",
                  "vars": {
                    "input": "640x640 NV12",
                    "bytes": "614400 (600KB)",
                    "pid": "2201"
                  }
                },
                {
                  "lbl": "t=1 [L2] BufferAllocator + 即关 /dev 节点 fd",
                  "depth": 1,
                  "codeLine": "alloc(heap, 600KB) -> FreeDmabufHeapAllocator()",
                  "vars": {
                    "dev_fd8": "closed ASAP",
                    "mem_fd": "9 (kept)"
                  }
                },
                {
                  "lbl": "t=2 [L3] DMA_BUF_IOCTL_SYNC 刷 L1/L2 Cache",
                  "depth": 2,
                  "codeLine": "ioctl(fd9, DMA_BUF_IOCTL_SYNC, END_CPU_WRITE)",
                  "vars": {
                    "node": "250:1 cached",
                    "sync": "clean cache"
                  }
                },
                {
                  "lbl": "t=3 [L4] ta_runtime_set_input_pha(Y, UV) -> VIP",
                  "depth": 3,
                  "codeLine": "vipcore_drv attach(dmabuf_9) -> kref=3",
                  "vars": {
                    "kref": "3",
                    "y_pa": "0x2_0600_0000",
                    "uv_pa": "+0x64000"
                  }
                },
                {
                  "lbl": "t=4 [L5] NPU VIP 推理 + ~DmaBufferHandle RAII",
                  "depth": 4,
                  "codeLine": "gen_pool(600KB) -> vipcore IRQ -> RAII close",
                  "vars": {
                    "hw": "/dev/vipcore",
                    "raii": "0 leak"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 3,
                  "to": 1,
                  "label": "fd=9 零拷贝喂 VIP"
                }
              ],
              "activeStep": 0
            },
            {
              "headerLabel": "S3 [L1->L4] YOLO11/OpenCV -> NPU 全栈树",
              "steps": [
                {
                  "lbl": "t=0 [L1] yolo11_detection_element / cv::Mat",
                  "depth": 0,
                  "codeLine": "Yolo11Element::Process() / hal.cpp:175",
                  "vars": {
                    "input": "640x640 NV12",
                    "bytes": "614400 (600KB)",
                    "pid": "2201"
                  }
                },
                {
                  "lbl": "t=1 [L2] BufferAllocator + 即关 /dev 节点 fd",
                  "depth": 1,
                  "codeLine": "alloc(heap, 600KB) -> FreeDmabufHeapAllocator()",
                  "vars": {
                    "dev_fd8": "closed ASAP",
                    "mem_fd": "9 (kept)"
                  }
                },
                {
                  "lbl": "t=2 [L3] DMA_BUF_IOCTL_SYNC 刷 L1/L2 Cache",
                  "depth": 2,
                  "codeLine": "ioctl(fd9, DMA_BUF_IOCTL_SYNC, END_CPU_WRITE)",
                  "vars": {
                    "node": "250:1 cached",
                    "sync": "clean cache"
                  }
                },
                {
                  "lbl": "t=3 [L4] ta_runtime_set_input_pha(Y, UV) -> VIP",
                  "depth": 3,
                  "codeLine": "vipcore_drv attach(dmabuf_9) -> kref=3",
                  "vars": {
                    "kref": "3",
                    "y_pa": "0x2_0600_0000",
                    "uv_pa": "+0x64000"
                  }
                },
                {
                  "lbl": "t=4 [L5] NPU VIP 推理 + ~DmaBufferHandle RAII",
                  "depth": 4,
                  "codeLine": "gen_pool(600KB) -> vipcore IRQ -> RAII close",
                  "vars": {
                    "hw": "/dev/vipcore",
                    "raii": "0 leak"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 3,
                  "to": 1,
                  "label": "fd=9 零拷贝喂 VIP"
                }
              ],
              "activeStep": 1
            },
            {
              "headerLabel": "S3 [L1->L4] YOLO11/OpenCV -> NPU 全栈树",
              "steps": [
                {
                  "lbl": "t=0 [L1] yolo11_detection_element / cv::Mat",
                  "depth": 0,
                  "codeLine": "Yolo11Element::Process() / hal.cpp:175",
                  "vars": {
                    "input": "640x640 NV12",
                    "bytes": "614400 (600KB)",
                    "pid": "2201"
                  }
                },
                {
                  "lbl": "t=1 [L2] BufferAllocator + 即关 /dev 节点 fd",
                  "depth": 1,
                  "codeLine": "alloc(heap, 600KB) -> FreeDmabufHeapAllocator()",
                  "vars": {
                    "dev_fd8": "closed ASAP",
                    "mem_fd": "9 (kept)"
                  }
                },
                {
                  "lbl": "t=2 [L3] DMA_BUF_IOCTL_SYNC 刷 L1/L2 Cache",
                  "depth": 2,
                  "codeLine": "ioctl(fd9, DMA_BUF_IOCTL_SYNC, END_CPU_WRITE)",
                  "vars": {
                    "node": "250:1 cached",
                    "sync": "clean cache"
                  }
                },
                {
                  "lbl": "t=3 [L4] ta_runtime_set_input_pha(Y, UV) -> VIP",
                  "depth": 3,
                  "codeLine": "vipcore_drv attach(dmabuf_9) -> kref=3",
                  "vars": {
                    "kref": "3",
                    "y_pa": "0x2_0600_0000",
                    "uv_pa": "+0x64000"
                  }
                },
                {
                  "lbl": "t=4 [L5] NPU VIP 推理 + ~DmaBufferHandle RAII",
                  "depth": 4,
                  "codeLine": "gen_pool(600KB) -> vipcore IRQ -> RAII close",
                  "vars": {
                    "hw": "/dev/vipcore",
                    "raii": "0 leak"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 3,
                  "to": 1,
                  "label": "fd=9 零拷贝喂 VIP"
                }
              ],
              "activeStep": 2
            },
            {
              "headerLabel": "S3 [L1->L4] YOLO11/OpenCV -> NPU 全栈树",
              "steps": [
                {
                  "lbl": "t=0 [L1] yolo11_detection_element / cv::Mat",
                  "depth": 0,
                  "codeLine": "Yolo11Element::Process() / hal.cpp:175",
                  "vars": {
                    "input": "640x640 NV12",
                    "bytes": "614400 (600KB)",
                    "pid": "2201"
                  }
                },
                {
                  "lbl": "t=1 [L2] BufferAllocator + 即关 /dev 节点 fd",
                  "depth": 1,
                  "codeLine": "alloc(heap, 600KB) -> FreeDmabufHeapAllocator()",
                  "vars": {
                    "dev_fd8": "closed ASAP",
                    "mem_fd": "9 (kept)"
                  }
                },
                {
                  "lbl": "t=2 [L3] DMA_BUF_IOCTL_SYNC 刷 L1/L2 Cache",
                  "depth": 2,
                  "codeLine": "ioctl(fd9, DMA_BUF_IOCTL_SYNC, END_CPU_WRITE)",
                  "vars": {
                    "node": "250:1 cached",
                    "sync": "clean cache"
                  }
                },
                {
                  "lbl": "t=3 [L4] ta_runtime_set_input_pha(Y, UV) -> VIP",
                  "depth": 3,
                  "codeLine": "vipcore_drv attach(dmabuf_9) -> kref=3",
                  "vars": {
                    "kref": "3",
                    "y_pa": "0x2_0600_0000",
                    "uv_pa": "+0x64000"
                  }
                },
                {
                  "lbl": "t=4 [L5] NPU VIP 推理 + ~DmaBufferHandle RAII",
                  "depth": 4,
                  "codeLine": "gen_pool(600KB) -> vipcore IRQ -> RAII close",
                  "vars": {
                    "hw": "/dev/vipcore",
                    "raii": "0 leak"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 3,
                  "to": 1,
                  "label": "fd=9 零拷贝喂 VIP"
                }
              ],
              "activeStep": 3
            },
            {
              "headerLabel": "S3 [L1->L4] YOLO11/OpenCV -> NPU 全栈树",
              "steps": [
                {
                  "lbl": "t=0 [L1] yolo11_detection_element / cv::Mat",
                  "depth": 0,
                  "codeLine": "Yolo11Element::Process() / hal.cpp:175",
                  "vars": {
                    "input": "640x640 NV12",
                    "bytes": "614400 (600KB)",
                    "pid": "2201"
                  }
                },
                {
                  "lbl": "t=1 [L2] BufferAllocator + 即关 /dev 节点 fd",
                  "depth": 1,
                  "codeLine": "alloc(heap, 600KB) -> FreeDmabufHeapAllocator()",
                  "vars": {
                    "dev_fd8": "closed ASAP",
                    "mem_fd": "9 (kept)"
                  }
                },
                {
                  "lbl": "t=2 [L3] DMA_BUF_IOCTL_SYNC 刷 L1/L2 Cache",
                  "depth": 2,
                  "codeLine": "ioctl(fd9, DMA_BUF_IOCTL_SYNC, END_CPU_WRITE)",
                  "vars": {
                    "node": "250:1 cached",
                    "sync": "clean cache"
                  }
                },
                {
                  "lbl": "t=3 [L4] ta_runtime_set_input_pha(Y, UV) -> VIP",
                  "depth": 3,
                  "codeLine": "vipcore_drv attach(dmabuf_9) -> kref=3",
                  "vars": {
                    "kref": "3",
                    "y_pa": "0x2_0600_0000",
                    "uv_pa": "+0x64000"
                  }
                },
                {
                  "lbl": "t=4 [L5] NPU VIP 推理 + ~DmaBufferHandle RAII",
                  "depth": 4,
                  "codeLine": "gen_pool(600KB) -> vipcore IRQ -> RAII close",
                  "vars": {
                    "hw": "/dev/vipcore",
                    "raii": "0 leak"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 3,
                  "to": 1,
                  "label": "fd=9 零拷贝喂 VIP"
                }
              ],
              "activeStep": 4
            }
          ]
        },
        {
          "id": "st1",
          "stepNo": "02",
          "role": "[L2] AI/CV 多输入源",
          "modelId": "T26",
          "paramsByBeat": [
            {
              "activeIdx": 4,
              "enabledSources": [
                false,
                false,
                false,
                false,
                true,
                true
              ],
              "sources": [
                {
                  "id": "v",
                  "kind": "Video",
                  "label": "Dec Frame",
                  "adapter": "taco_vdec",
                  "iface": "dmabuf_fd"
                },
                {
                  "id": "r",
                  "kind": "RTSP",
                  "label": "Camera",
                  "adapter": "taco_vi",
                  "iface": "dmabuf_fd"
                },
                {
                  "id": "c",
                  "kind": "cvMat",
                  "label": "ta-opencv HAL",
                  "adapter": "hal.cpp",
                  "iface": "carveout-cacheable"
                },
                {
                  "id": "m",
                  "kind": "libmm",
                  "label": "ta_cv_jpeg_dec",
                  "adapter": "ta_cv_api.c",
                  "iface": "dma_buf"
                },
                {
                  "id": "y",
                  "kind": "YOLO11",
                  "label": "640x640 NV12",
                  "adapter": "yolo11_elem",
                  "iface": "600KB Align"
                },
                {
                  "id": "a",
                  "kind": "AVFrame",
                  "label": "libavutil/frame",
                  "adapter": "AVBufferRef",
                  "iface": "Metadata fd"
                }
              ]
            },
            {
              "activeIdx": 4,
              "enabledSources": [
                false,
                false,
                false,
                false,
                true,
                true
              ],
              "sources": [
                {
                  "id": "v",
                  "kind": "Video",
                  "label": "Dec Frame",
                  "adapter": "taco_vdec",
                  "iface": "dmabuf_fd"
                },
                {
                  "id": "r",
                  "kind": "RTSP",
                  "label": "Camera",
                  "adapter": "taco_vi",
                  "iface": "dmabuf_fd"
                },
                {
                  "id": "c",
                  "kind": "cvMat",
                  "label": "ta-opencv HAL",
                  "adapter": "hal.cpp",
                  "iface": "carveout-cacheable"
                },
                {
                  "id": "m",
                  "kind": "libmm",
                  "label": "ta_cv_jpeg_dec",
                  "adapter": "ta_cv_api.c",
                  "iface": "dma_buf"
                },
                {
                  "id": "y",
                  "kind": "YOLO11",
                  "label": "640x640 NV12",
                  "adapter": "yolo11_elem",
                  "iface": "600KB Align"
                },
                {
                  "id": "a",
                  "kind": "AVFrame",
                  "label": "libavutil/frame",
                  "adapter": "AVBufferRef",
                  "iface": "Metadata fd"
                }
              ]
            },
            {
              "activeIdx": 4,
              "enabledSources": [
                false,
                false,
                false,
                false,
                true,
                true
              ],
              "sources": [
                {
                  "id": "v",
                  "kind": "Video",
                  "label": "Dec Frame",
                  "adapter": "taco_vdec",
                  "iface": "dmabuf_fd"
                },
                {
                  "id": "r",
                  "kind": "RTSP",
                  "label": "Camera",
                  "adapter": "taco_vi",
                  "iface": "dmabuf_fd"
                },
                {
                  "id": "c",
                  "kind": "cvMat",
                  "label": "ta-opencv HAL",
                  "adapter": "hal.cpp",
                  "iface": "carveout-cacheable"
                },
                {
                  "id": "m",
                  "kind": "libmm",
                  "label": "ta_cv_jpeg_dec",
                  "adapter": "ta_cv_api.c",
                  "iface": "dma_buf"
                },
                {
                  "id": "y",
                  "kind": "YOLO11",
                  "label": "640x640 NV12",
                  "adapter": "yolo11_elem",
                  "iface": "600KB Align"
                },
                {
                  "id": "a",
                  "kind": "AVFrame",
                  "label": "libavutil/frame",
                  "adapter": "AVBufferRef",
                  "iface": "Metadata fd"
                }
              ]
            },
            {
              "activeIdx": 4,
              "enabledSources": [
                false,
                false,
                false,
                false,
                true,
                true
              ],
              "sources": [
                {
                  "id": "v",
                  "kind": "Video",
                  "label": "Dec Frame",
                  "adapter": "taco_vdec",
                  "iface": "dmabuf_fd"
                },
                {
                  "id": "r",
                  "kind": "RTSP",
                  "label": "Camera",
                  "adapter": "taco_vi",
                  "iface": "dmabuf_fd"
                },
                {
                  "id": "c",
                  "kind": "cvMat",
                  "label": "ta-opencv HAL",
                  "adapter": "hal.cpp",
                  "iface": "carveout-cacheable"
                },
                {
                  "id": "m",
                  "kind": "libmm",
                  "label": "ta_cv_jpeg_dec",
                  "adapter": "ta_cv_api.c",
                  "iface": "dma_buf"
                },
                {
                  "id": "y",
                  "kind": "YOLO11",
                  "label": "640x640 NV12",
                  "adapter": "yolo11_elem",
                  "iface": "600KB Align"
                },
                {
                  "id": "a",
                  "kind": "AVFrame",
                  "label": "libavutil/frame",
                  "adapter": "AVBufferRef",
                  "iface": "Metadata fd"
                }
              ]
            },
            {
              "activeIdx": 4,
              "enabledSources": [
                false,
                false,
                false,
                false,
                true,
                true
              ],
              "sources": [
                {
                  "id": "v",
                  "kind": "Video",
                  "label": "Dec Frame",
                  "adapter": "taco_vdec",
                  "iface": "dmabuf_fd"
                },
                {
                  "id": "r",
                  "kind": "RTSP",
                  "label": "Camera",
                  "adapter": "taco_vi",
                  "iface": "dmabuf_fd"
                },
                {
                  "id": "c",
                  "kind": "cvMat",
                  "label": "ta-opencv HAL",
                  "adapter": "hal.cpp",
                  "iface": "carveout-cacheable"
                },
                {
                  "id": "m",
                  "kind": "libmm",
                  "label": "ta_cv_jpeg_dec",
                  "adapter": "ta_cv_api.c",
                  "iface": "dma_buf"
                },
                {
                  "id": "y",
                  "kind": "YOLO11",
                  "label": "640x640 NV12",
                  "adapter": "yolo11_elem",
                  "iface": "600KB Align"
                },
                {
                  "id": "a",
                  "kind": "AVFrame",
                  "label": "libavutil/frame",
                  "adapter": "AVBufferRef",
                  "iface": "Metadata fd"
                }
              ]
            }
          ]
        },
        {
          "id": "st2",
          "stepNo": "03",
          "role": "[L3] 用完即关 /dev fd",
          "modelId": "T19",
          "paramsByBeat": [
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 (pid 2201 yolo11/cv)",
                  "sub": "FreeDmabufHeapAllocator()",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 250:1 (-cacheable)",
                  "sub": "短时打开即释放通道fd",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "N",
                  "title": "NPU VIP HW (/dev/vipcore)",
                  "sub": "ta_runtime_set_input_pha()",
                  "color": 14251782,
                  "edge": 16638023
                }
              ],
              "crossings": [
                {
                  "step": "待命: 准备分配 600KB NV12",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "waiting alloc",
                  "y": 1.5,
                  "col": 6583435
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 (pid 2201 hal.cpp)",
                  "sub": "关闭 fd=8, 保留 fd=9",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 anon_inode:dmabuf",
                  "sub": "600KB backing 独立存活",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "N",
                  "title": "NPU VIP 等待直喂",
                  "sub": "paddr_Y, paddr_UV",
                  "color": 4674921,
                  "edge": 9741240
                }
              ],
              "crossings": [
                {
                  "step": "1. alloc(600KB) -> fd=9",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "+ anon_inode:dmabuf",
                  "y": 1.7,
                  "col": 3462041
                },
                {
                  "step": "2. close(fd=8 /dev/heap)",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "- 不leak设备句柄",
                  "y": -1.6,
                  "col": 16007006
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 yolo11_elem",
                  "sub": "2D write + DMA_SYNC",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 dma_buf_attach",
                  "sub": "vip_npu map sg_table",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "N",
                  "title": "NPU VIP HW",
                  "sub": "0x2_... + 0x6_4000(UV)",
                  "color": 14251782,
                  "edge": 16638023
                }
              ],
              "crossings": [
                {
                  "step": "set_input_pha(Y, UV)",
                  "fromZone": 1,
                  "toZone": 2,
                  "portal": "零拷贝 DMA 直读",
                  "y": 0,
                  "col": 16498468
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 (pid 2201 yolo11/cv)",
                  "sub": "FreeDmabufHeapAllocator()",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 250:1 (-cacheable)",
                  "sub": "短时打开即释放通道fd",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "N",
                  "title": "NPU VIP HW (/dev/vipcore)",
                  "sub": "ta_runtime_set_input_pha()",
                  "color": 14251782,
                  "edge": 16638023
                }
              ],
              "crossings": [
                {
                  "step": "待命: 准备分配 600KB NV12",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "waiting alloc",
                  "y": 1.5,
                  "col": 6583435
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 (pid 2201 yolo11/cv)",
                  "sub": "FreeDmabufHeapAllocator()",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 250:1 (-cacheable)",
                  "sub": "短时打开即释放通道fd",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "N",
                  "title": "NPU VIP HW (/dev/vipcore)",
                  "sub": "ta_runtime_set_input_pha()",
                  "color": 14251782,
                  "edge": 16638023
                }
              ],
              "crossings": [
                {
                  "step": "待命: 准备分配 600KB NV12",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "waiting alloc",
                  "y": 1.5,
                  "col": 6583435
                }
              ]
            }
          ]
        },
        {
          "id": "st3",
          "stepNo": "04",
          "role": "[L4] 600KB Y/UV 物理DDR",
          "modelId": "T21",
          "paramsByBeat": [
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 0,
              "showCacheSync": false
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 4,
              "allocCount": 2,
              "showCacheSync": true
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 4,
              "allocCount": 2,
              "showCacheSync": true
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 4,
              "allocCount": 2,
              "showCacheSync": false
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 0,
              "showCacheSync": false
            }
          ]
        },
        {
          "id": "st4",
          "stepNo": "05",
          "role": "[L4] 2D->VIP NPU kref",
          "modelId": "T20",
          "paramsByBeat": [
            {
              "resourceName": "yolo_input (640x640 NV12)",
              "resourceMode": "kref_shared",
              "ipcMode": "shm_dmabuf",
              "processes": [
                {
                  "id": "YOLO_OPENCV",
                  "tid": "pid 2201",
                  "fds": "DmaBufferHandle",
                  "mm": "2D letterbox + Y/UV",
                  "loopSteps": [
                    "1. HalAlloc(600KB)",
                    "2. 2D 缩放写入页"
                  ],
                  "color": 165063
                },
                {
                  "id": "NPU_VIP",
                  "tid": "ta-runtime",
                  "fds": "set_input_pha()",
                  "mm": "Y + UV 物理段直喂",
                  "loopSteps": [
                    "1. DMA_SYNC_FOR_DEV",
                    "2. VIP 零拷贝推理"
                  ],
                  "color": 14251782
                }
              ],
              "krefHolders": [
                {
                  "id": "DmaHandle",
                  "role": "C++ RAII fd=9",
                  "active": false
                },
                {
                  "id": "AVBufRef",
                  "role": "AVFrame 引用计数",
                  "active": false
                },
                {
                  "id": "VIP_NPU",
                  "role": "NPU sg_table attach",
                  "active": false
                }
              ]
            },
            {
              "resourceName": "yolo_input (640x640 NV12)",
              "resourceMode": "kref_shared",
              "ipcMode": "shm_dmabuf",
              "processes": [
                {
                  "id": "YOLO_OPENCV",
                  "tid": "pid 2201",
                  "fds": "DmaBufferHandle",
                  "mm": "2D letterbox + Y/UV",
                  "loopSteps": [
                    "1. HalAlloc(600KB)",
                    "2. 2D 缩放写入页"
                  ],
                  "color": 165063
                },
                {
                  "id": "NPU_VIP",
                  "tid": "ta-runtime",
                  "fds": "set_input_pha()",
                  "mm": "Y + UV 物理段直喂",
                  "loopSteps": [
                    "1. DMA_SYNC_FOR_DEV",
                    "2. VIP 零拷贝推理"
                  ],
                  "color": 14251782
                }
              ],
              "krefHolders": [
                {
                  "id": "DmaHandle",
                  "role": "fd=9 独立保活 (kref=1)",
                  "active": true
                },
                {
                  "id": "AVBufRef",
                  "role": "待封装 AVFrame",
                  "active": false
                },
                {
                  "id": "VIP_NPU",
                  "role": "待 attach",
                  "active": false
                }
              ]
            },
            {
              "resourceName": "yolo_input (640x640 NV12)",
              "resourceMode": "kref_shared",
              "ipcMode": "shm_dmabuf",
              "processes": [
                {
                  "id": "YOLO_OPENCV",
                  "tid": "pid 2201",
                  "fds": "DmaBufferHandle",
                  "mm": "2D letterbox + Y/UV",
                  "loopSteps": [
                    "1. HalAlloc(600KB)",
                    "2. 2D 缩放写入页"
                  ],
                  "color": 165063
                },
                {
                  "id": "NPU_VIP",
                  "tid": "ta-runtime",
                  "fds": "set_input_pha()",
                  "mm": "Y + UV 物理段直喂",
                  "loopSteps": [
                    "1. DMA_SYNC_FOR_DEV",
                    "2. VIP 零拷贝推理"
                  ],
                  "color": 14251782
                }
              ],
              "krefHolders": [
                {
                  "id": "DmaHandle",
                  "role": "fd=9 (kref=1)",
                  "active": true
                },
                {
                  "id": "AVBufRef",
                  "role": "AVFrame ref=2",
                  "active": true
                },
                {
                  "id": "VIP_NPU",
                  "role": "VIP attach (kref=3★)",
                  "active": true
                }
              ]
            },
            {
              "resourceName": "yolo_input (640x640 NV12)",
              "resourceMode": "kref_shared",
              "ipcMode": "shm_dmabuf",
              "processes": [
                {
                  "id": "YOLO_OPENCV",
                  "tid": "pid 2201",
                  "fds": "DmaBufferHandle",
                  "mm": "2D letterbox + Y/UV",
                  "loopSteps": [
                    "1. HalAlloc(600KB)",
                    "2. 2D 缩放写入页"
                  ],
                  "color": 165063
                },
                {
                  "id": "NPU_VIP",
                  "tid": "ta-runtime",
                  "fds": "set_input_pha()",
                  "mm": "Y + UV 物理段直喂",
                  "loopSteps": [
                    "1. DMA_SYNC_FOR_DEV",
                    "2. VIP 零拷贝推理"
                  ],
                  "color": 14251782
                }
              ],
              "krefHolders": [
                {
                  "id": "DmaHandle",
                  "role": "fd=9 最后持有",
                  "active": true
                },
                {
                  "id": "AVBufRef",
                  "role": "av_buffer_unref",
                  "active": false
                },
                {
                  "id": "VIP_NPU",
                  "role": "VIP 已 detach",
                  "active": false
                }
              ]
            },
            {
              "resourceName": "yolo_input (640x640 NV12)",
              "resourceMode": "kref_shared",
              "ipcMode": "shm_dmabuf",
              "processes": [
                {
                  "id": "YOLO_OPENCV",
                  "tid": "pid 2201",
                  "fds": "DmaBufferHandle",
                  "mm": "2D letterbox + Y/UV",
                  "loopSteps": [
                    "1. HalAlloc(600KB)",
                    "2. 2D 缩放写入页"
                  ],
                  "color": 165063
                },
                {
                  "id": "NPU_VIP",
                  "tid": "ta-runtime",
                  "fds": "set_input_pha()",
                  "mm": "Y + UV 物理段直喂",
                  "loopSteps": [
                    "1. DMA_SYNC_FOR_DEV",
                    "2. VIP 零拷贝推理"
                  ],
                  "color": 14251782
                }
              ],
              "krefHolders": [
                {
                  "id": "DmaHandle",
                  "role": "closed! (kref=0)",
                  "active": false
                },
                {
                  "id": "AVBufRef",
                  "role": "unref",
                  "active": false
                },
                {
                  "id": "VIP_NPU",
                  "role": "detached",
                  "active": false
                }
              ]
            }
          ]
        },
        {
          "id": "st5",
          "stepNo": "06",
          "role": "[L5] 3D Shell /dev 与 /proc/fd",
          "modelId": "T16",
          "paramsByBeat": [
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (AI pid 2201)",
              "badge": "待命 · 0 fd",
              "dev": [
                "250:1 ...-cacheable",
                "vipcore (NPU)"
              ],
              "sys": [
                "class/dma_heap/250:1"
              ],
              "proc": [
                "fd/0 -> /dev/pts/2"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (AI pid 2201)",
              "badge": "+fd/9 (-fd/8)",
              "dev": [
                "- 250:1 [fd/8 closed]",
                "+ 250:1 [600KB]"
              ],
              "sys": [
                "+ dmabuf/buffers/9 [600KB]"
              ],
              "proc": [
                "- fd/8 [closed]",
                "+ fd/9 -> anon:dmabuf [600KB]"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (AI pid 2201)",
              "badge": "~VIP NPU kref=3",
              "dev": [
                "~ vipcore [Y+UV]"
              ],
              "sys": [
                "+ buffers/9/attach/vip_npu"
              ],
              "proc": [
                "~ bufinfo [taco_yolo11 kref=3]"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (AI pid 2201)",
              "badge": "~detach kref=1",
              "dev": [
                "vipcore [idle]"
              ],
              "sys": [
                "- buffers/9/attach/vip_npu"
              ],
              "proc": [
                "~ bufinfo [kref=1 fd/9]"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (AI pid 2201)",
              "badge": "-已关闭 600KB",
              "dev": [
                "- 250:1 [600KB freed]"
              ],
              "sys": [
                "- dmabuf/buffers/9"
              ],
              "proc": [
                "- fd/9 [unlinked]"
              ]
            }
          ]
        }
      ],
      "beats": [
        {
          "title": "B1 · 推理前置: 需 640×640 NV12 = 600KB",
          "short": "T26 汇聚 cv::Mat/NV12 输入，等待按页对齐切出 Y+UV",
          "activeStations": [
            "st0",
            "st1",
            "st5"
          ],
          "completedStations": [],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st1",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st1",
              "to": "st2",
              "label": "请求 600KB cacheable",
              "color": 3718648
            }
          ],
          "focusStation": "overview",
          "shell": {
            "badge": "待命 · 0 fd",
            "diffKind": "idle",
            "dev": [
              "/dev/dma_heap/carveout-heap-cacheable (250:1)",
              "/dev/vipcore (NPU)"
            ],
            "sys": [
              "/sys/class/dma_heap/carveout-heap-cacheable/dev (250:1)"
            ],
            "proc": [
              "/proc/2201/fd/0 -> /dev/pts/2",
              "/proc/dma_buf/bufinfo (0 objects)"
            ]
          },
          "logic": "AI/CV 输入需求: YOLOv11 推理要求 `640×640 NV12` 页对齐 (`1.5 × 409600 = 600KB`) 物理连续缓存，且 CPU 与 NPU 都会读取，必须走 `-cacheable`。",
          "heroStations": [
            "st0",
            "st1",
            "st5"
          ]
        },
        {
          "title": "B2 · 拿完即关: hal.cpp 关掉 /dev/dma_heap fd",
          "short": "T19 演示特征策略: 拿到 mem fd=9 后立刻 FreeDmabufHeapAllocator()",
          "activeStations": [
            "st0",
            "st2",
            "st3",
            "st5"
          ],
          "completedStations": [
            "st1"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st3",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st1",
              "to": "st2",
              "label": "open(250:1)->alloc(600KB)",
              "color": 3718648
            },
            {
              "from": "st2",
              "to": "st3",
              "label": "页对齐落位 600KB",
              "color": 3462041
            }
          ],
          "focusStation": "st1",
          "shell": {
            "badge": "+fd/9 (-fd/8 即关)",
            "diffKind": "add",
            "dev": [
              "- /dev/dma_heap/carveout-heap-cacheable (alloc_fd=8 closed)",
              "+ /dev/dma_heap/carveout-heap-cacheable (backing 600KB @ 0x2_0600_0000)"
            ],
            "sys": [
              "+ /sys/kernel/dmabuf/buffers/9/size (614400)"
            ],
            "proc": [
              "- /proc/2201/fd/8 -> [closed right after alloc]",
              "+ /proc/2201/fd/9 -> anon_inode:dmabuf [614400 B]",
              "+ /proc/dma_buf/heapinfo/carveout-heap-cacheable (614400 B, 1 obj)"
            ]
          },
          "logic": "OpenCV 巧思 (T19 + T16 联动): 即使立刻关掉 `/dev/dma_heap` 通道 `fd=8`，只要 `anon_inode:dmabuf fd=9` 未关闭，`600KB` 物理块就不会丢，避免长期占住字符设备节点！",
          "heroStations": [
            "st2",
            "st3",
            "st5"
          ]
        },
        {
          "title": "B3 · 2D letterbox 写图 + NPU Y/UV 零拷贝推理",
          "short": "T20 跨引擎同步 Cache 并交接 Y/UV 两段物理地址给 NPU VIP",
          "activeStations": [
            "st0",
            "st3",
            "st4",
            "st5"
          ],
          "completedStations": [
            "st1",
            "st2"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st4",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st3",
              "to": "st4",
              "label": "paddr Y + paddr+409600 UV",
              "color": 16498468
            }
          ],
          "focusStation": "st3",
          "shell": {
            "badge": "~VIP NPU kref=3",
            "diffKind": "mod",
            "dev": [
              "~ /dev/vipcore (Y=0x2_0600_0000 UV=0x2_0606_4000)"
            ],
            "sys": [
              "+ /sys/kernel/dmabuf/buffers/9/attachments/vip_npu"
            ],
            "proc": [
              "~ /proc/2201/fd/9 -> anon_inode:dmabuf [AVBufferRef + vip_npu]",
              "~ /proc/dma_buf/bufinfo/00614400 [name=taco_yolo11 kref=3 dev=vip_npu]"
            ]
          },
          "logic": "零拷贝进 NPU (`T20 + T02`): 2D 引擎直接写 `fd=9` 物理页，随后按 NV12 拆成 Y 与 `Y + 640×640` UV 两个物理地址交给 `ta_runtime_set_input_pha`，NPU 直接 DMA 读。",
          "heroStations": [
            "st0",
            "st4",
            "st5"
          ]
        },
        {
          "title": "B4 · 等待 VIP 中断与检测框回写",
          "short": "T02 进入 WAIT 等待算子完成，RAII 与 AVBufferRef 共同保活",
          "activeStations": [
            "st0",
            "st4",
            "st5"
          ],
          "completedStations": [
            "st1",
            "st2",
            "st3"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st4",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            }
          ],
          "focusStation": "st4",
          "shell": {
            "badge": "~VIP detach kref=1",
            "diffKind": "mod",
            "dev": [
              "/dev/vipcore (IRQ done, unmapped)"
            ],
            "sys": [
              "- /sys/kernel/dmabuf/buffers/9/attachments/vip_npu"
            ],
            "proc": [
              "/proc/2201/fd/9 -> anon_inode:dmabuf [RAII owner]",
              "~ /proc/dma_buf/bufinfo/00614400 [kref=3->1 detached]"
            ]
          },
          "logic": "生命周期收尾准备: `T02` 状态机停在 `WAIT`，`NPU VIP` 推理结束解绑 `detach`，此刻只剩最后一层的 C++ `DmaBufferHandle` 在手里。",
          "heroStations": [
            "st0",
            "st4",
            "st5"
          ]
        },
        {
          "title": "B5 · C++ RAII 作用域析构自动关闭 fd",
          "short": "T02 进入 DONE；~DmaBufferHandle() munmap + close(9) 清场",
          "activeStations": [
            "st0",
            "st3",
            "st5"
          ],
          "completedStations": [
            "st1",
            "st2",
            "st4"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st3",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st3",
              "to": "st5",
              "label": "close(fd=9) 清空 600KB",
              "color": 16007006
            }
          ],
          "focusStation": "overview",
          "shell": {
            "badge": "-RAII close(9)",
            "diffKind": "del",
            "dev": [
              "- /dev/dma_heap/carveout-heap-cacheable (600KB freed)"
            ],
            "sys": [
              "- /sys/kernel/dmabuf/buffers/9"
            ],
            "proc": [
              "- /proc/2201/fd/9 -> [closed by ~DmaBufferHandle]",
              "- /proc/dma_buf/heapinfo/carveout-heap-cacheable (0 / 4294963200 B, 0 objs)"
            ]
          },
          "logic": "RAII 自动兜底: 无需手写销毁顺序，`T02` 走到终端 `DONE` 自动弹出 `munmap + close(9)`，`T21` 600KB 亮块清零，`T16` 恢复干净态。",
          "heroStations": [
            "st0",
            "st3",
            "st5"
          ]
        }
      ]
    },
    "s4_sys_vo": {
      "id": "s4_sys_vo",
      "tabLabel": "S4 · taco-sys 与 VO 显示",
      "sched": "SET_NAME 追踪 + 1080p 双缓冲 VSync",
      "summary": {
        "who": "taco-sys 全局池 + taco-vo 显示输出 + components",
        "openNode": "carveout-heap (250:0) & -cacheable (250:1)",
        "allocSize": "公共 blk 打名 + VO fbdev 1080p ARGB 双缓冲 16.59MB",
        "releaseWhen": "VO 销毁或进程退出 taco_sys_exit() 链表全清"
      },
      "driverBigLogic": [
        "1. 命名透明 (T25): DMA_BUF_SET_NAME_B 让 bufinfo 直观显示 taco_blk_<fd>。",
        "2. 无拷翻页 (T29): VO 控制器直扫 16.59MB 物理显存，VSync 在 fb[0]/fb[1] 切换。",
        "3. 链表兜底 (T04+T02): taco_sys_exit 遍历链统一归还防残留。"
      ],
      "callers": [
        "taco_sys_api.c -> SET_NAME_B(\"taco_blk_...\")",
        "ta_vo_dev.c / ta_vo_layer.c -> 16.59MB fbdev",
        "TacoDisplayContext.cpp -> display buffer"
      ],
      "ddrChunks": [
        {
          "id": "c_sys",
          "startFrac": 0.04,
          "widthFrac": 0.18,
          "color": 3718648,
          "label": "taco_blk_7 (4MB)",
          "paddr": "0x2_0400_0000",
          "activeFromBeat": 1,
          "freedAtBeat": 4
        },
        {
          "id": "c_vo",
          "startFrac": 0.26,
          "widthFrac": 0.44,
          "color": 15485081,
          "label": "VO 1080p ARGB 双缓冲 16.59MB",
          "paddr": "0x2_0500_0000",
          "activeFromBeat": 1,
          "freedAtBeat": 4
        }
      ],
      "stations": [
        {
          "id": "st0",
          "stepNo": "01",
          "role": "[L1->L4] taco-sys + taco-vo 显示全栈树",
          "modelId": "T01",
          "baseParams": {
            "activeStep": 0,
            "headerLabel": "S4 [L1->L4] taco-sys + taco-vo 显示全栈树",
            "steps": [
              {
                "lbl": "t=0 [L1] ta_vo_layer / TacoDisplayContext",
                "depth": 0,
                "codeLine": "ta_vo_enable_layer() / taco_sys_alloc_block()",
                "vars": {
                  "blk": "taco_blk_7 (4MB)",
                  "vo_fb": "16.59MB 2buf",
                  "pid": "2410"
                }
              },
              {
                "lbl": "t=1 [L2] taco_sys_api 记录 PA<->FD 全局链表",
                "depth": 1,
                "codeLine": "list_add(&blk->node, &g_paddr_cache_list)",
                "vars": {
                  "fd_sys": "7",
                  "fd_vo": "8"
                }
              },
              {
                "lbl": "t=2 [L3] SET_NAME_B + FB_IOCTL_SET_DMA_INFO",
                "depth": 2,
                "codeLine": "ioctl(7, SET_NAME_B); ioctl(fb0, SET_DMA_INFO)",
                "vars": {
                  "bufinfo_name": "taco_blk_7",
                  "fb_dev": "/dev/fb0 (29:0)"
                }
              },
              {
                "lbl": "t=3 [L4] carveout_heap + ta_vo_drv 双缓冲绑定",
                "depth": 3,
                "codeLine": "pan=0,0(fb[0]) -> FBIOPAN_DISPLAY -> fb[1]",
                "vars": {
                  "kref": "2 (ta_vo)",
                  "vsync": "60Hz zero-copy"
                }
              },
              {
                "lbl": "t=4 [L5] HDMI/Display 直扫 DDR & sys_exit",
                "depth": 4,
                "codeLine": "gen_pool(0x2_0400_0000..0x2_0500_0000) -> scanout",
                "vars": {
                  "scan_pa": "0x2_0500_0000",
                  "cleanup": "taco_sys_exit"
                }
              }
            ],
            "arcs": [
              {
                "from": 4,
                "to": 3,
                "label": "60Hz VSync 翻页"
              }
            ]
          },
          "paramsByBeat": [
            {
              "headerLabel": "S4 [L1->L4] taco-sys + taco-vo 显示全栈树",
              "steps": [
                {
                  "lbl": "t=0 [L1] ta_vo_layer / TacoDisplayContext",
                  "depth": 0,
                  "codeLine": "ta_vo_enable_layer() / taco_sys_alloc_block()",
                  "vars": {
                    "blk": "taco_blk_7 (4MB)",
                    "vo_fb": "16.59MB 2buf",
                    "pid": "2410"
                  }
                },
                {
                  "lbl": "t=1 [L2] taco_sys_api 记录 PA<->FD 全局链表",
                  "depth": 1,
                  "codeLine": "list_add(&blk->node, &g_paddr_cache_list)",
                  "vars": {
                    "fd_sys": "7",
                    "fd_vo": "8"
                  }
                },
                {
                  "lbl": "t=2 [L3] SET_NAME_B + FB_IOCTL_SET_DMA_INFO",
                  "depth": 2,
                  "codeLine": "ioctl(7, SET_NAME_B); ioctl(fb0, SET_DMA_INFO)",
                  "vars": {
                    "bufinfo_name": "taco_blk_7",
                    "fb_dev": "/dev/fb0 (29:0)"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout_heap + ta_vo_drv 双缓冲绑定",
                  "depth": 3,
                  "codeLine": "pan=0,0(fb[0]) -> FBIOPAN_DISPLAY -> fb[1]",
                  "vars": {
                    "kref": "2 (ta_vo)",
                    "vsync": "60Hz zero-copy"
                  }
                },
                {
                  "lbl": "t=4 [L5] HDMI/Display 直扫 DDR & sys_exit",
                  "depth": 4,
                  "codeLine": "gen_pool(0x2_0400_0000..0x2_0500_0000) -> scanout",
                  "vars": {
                    "scan_pa": "0x2_0500_0000",
                    "cleanup": "taco_sys_exit"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 3,
                  "label": "60Hz VSync 翻页"
                }
              ],
              "activeStep": 0
            },
            {
              "headerLabel": "S4 [L1->L4] taco-sys + taco-vo 显示全栈树",
              "steps": [
                {
                  "lbl": "t=0 [L1] ta_vo_layer / TacoDisplayContext",
                  "depth": 0,
                  "codeLine": "ta_vo_enable_layer() / taco_sys_alloc_block()",
                  "vars": {
                    "blk": "taco_blk_7 (4MB)",
                    "vo_fb": "16.59MB 2buf",
                    "pid": "2410"
                  }
                },
                {
                  "lbl": "t=1 [L2] taco_sys_api 记录 PA<->FD 全局链表",
                  "depth": 1,
                  "codeLine": "list_add(&blk->node, &g_paddr_cache_list)",
                  "vars": {
                    "fd_sys": "7",
                    "fd_vo": "8"
                  }
                },
                {
                  "lbl": "t=2 [L3] SET_NAME_B + FB_IOCTL_SET_DMA_INFO",
                  "depth": 2,
                  "codeLine": "ioctl(7, SET_NAME_B); ioctl(fb0, SET_DMA_INFO)",
                  "vars": {
                    "bufinfo_name": "taco_blk_7",
                    "fb_dev": "/dev/fb0 (29:0)"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout_heap + ta_vo_drv 双缓冲绑定",
                  "depth": 3,
                  "codeLine": "pan=0,0(fb[0]) -> FBIOPAN_DISPLAY -> fb[1]",
                  "vars": {
                    "kref": "2 (ta_vo)",
                    "vsync": "60Hz zero-copy"
                  }
                },
                {
                  "lbl": "t=4 [L5] HDMI/Display 直扫 DDR & sys_exit",
                  "depth": 4,
                  "codeLine": "gen_pool(0x2_0400_0000..0x2_0500_0000) -> scanout",
                  "vars": {
                    "scan_pa": "0x2_0500_0000",
                    "cleanup": "taco_sys_exit"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 3,
                  "label": "60Hz VSync 翻页"
                }
              ],
              "activeStep": 1
            },
            {
              "headerLabel": "S4 [L1->L4] taco-sys + taco-vo 显示全栈树",
              "steps": [
                {
                  "lbl": "t=0 [L1] ta_vo_layer / TacoDisplayContext",
                  "depth": 0,
                  "codeLine": "ta_vo_enable_layer() / taco_sys_alloc_block()",
                  "vars": {
                    "blk": "taco_blk_7 (4MB)",
                    "vo_fb": "16.59MB 2buf",
                    "pid": "2410"
                  }
                },
                {
                  "lbl": "t=1 [L2] taco_sys_api 记录 PA<->FD 全局链表",
                  "depth": 1,
                  "codeLine": "list_add(&blk->node, &g_paddr_cache_list)",
                  "vars": {
                    "fd_sys": "7",
                    "fd_vo": "8"
                  }
                },
                {
                  "lbl": "t=2 [L3] SET_NAME_B + FB_IOCTL_SET_DMA_INFO",
                  "depth": 2,
                  "codeLine": "ioctl(7, SET_NAME_B); ioctl(fb0, SET_DMA_INFO)",
                  "vars": {
                    "bufinfo_name": "taco_blk_7",
                    "fb_dev": "/dev/fb0 (29:0)"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout_heap + ta_vo_drv 双缓冲绑定",
                  "depth": 3,
                  "codeLine": "pan=0,0(fb[0]) -> FBIOPAN_DISPLAY -> fb[1]",
                  "vars": {
                    "kref": "2 (ta_vo)",
                    "vsync": "60Hz zero-copy"
                  }
                },
                {
                  "lbl": "t=4 [L5] HDMI/Display 直扫 DDR & sys_exit",
                  "depth": 4,
                  "codeLine": "gen_pool(0x2_0400_0000..0x2_0500_0000) -> scanout",
                  "vars": {
                    "scan_pa": "0x2_0500_0000",
                    "cleanup": "taco_sys_exit"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 3,
                  "label": "60Hz VSync 翻页"
                }
              ],
              "activeStep": 2
            },
            {
              "headerLabel": "S4 [L1->L4] taco-sys + taco-vo 显示全栈树",
              "steps": [
                {
                  "lbl": "t=0 [L1] ta_vo_layer / TacoDisplayContext",
                  "depth": 0,
                  "codeLine": "ta_vo_enable_layer() / taco_sys_alloc_block()",
                  "vars": {
                    "blk": "taco_blk_7 (4MB)",
                    "vo_fb": "16.59MB 2buf",
                    "pid": "2410"
                  }
                },
                {
                  "lbl": "t=1 [L2] taco_sys_api 记录 PA<->FD 全局链表",
                  "depth": 1,
                  "codeLine": "list_add(&blk->node, &g_paddr_cache_list)",
                  "vars": {
                    "fd_sys": "7",
                    "fd_vo": "8"
                  }
                },
                {
                  "lbl": "t=2 [L3] SET_NAME_B + FB_IOCTL_SET_DMA_INFO",
                  "depth": 2,
                  "codeLine": "ioctl(7, SET_NAME_B); ioctl(fb0, SET_DMA_INFO)",
                  "vars": {
                    "bufinfo_name": "taco_blk_7",
                    "fb_dev": "/dev/fb0 (29:0)"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout_heap + ta_vo_drv 双缓冲绑定",
                  "depth": 3,
                  "codeLine": "pan=0,0(fb[0]) -> FBIOPAN_DISPLAY -> fb[1]",
                  "vars": {
                    "kref": "2 (ta_vo)",
                    "vsync": "60Hz zero-copy"
                  }
                },
                {
                  "lbl": "t=4 [L5] HDMI/Display 直扫 DDR & sys_exit",
                  "depth": 4,
                  "codeLine": "gen_pool(0x2_0400_0000..0x2_0500_0000) -> scanout",
                  "vars": {
                    "scan_pa": "0x2_0500_0000",
                    "cleanup": "taco_sys_exit"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 3,
                  "label": "60Hz VSync 翻页"
                }
              ],
              "activeStep": 3
            },
            {
              "headerLabel": "S4 [L1->L4] taco-sys + taco-vo 显示全栈树",
              "steps": [
                {
                  "lbl": "t=0 [L1] ta_vo_layer / TacoDisplayContext",
                  "depth": 0,
                  "codeLine": "ta_vo_enable_layer() / taco_sys_alloc_block()",
                  "vars": {
                    "blk": "taco_blk_7 (4MB)",
                    "vo_fb": "16.59MB 2buf",
                    "pid": "2410"
                  }
                },
                {
                  "lbl": "t=1 [L2] taco_sys_api 记录 PA<->FD 全局链表",
                  "depth": 1,
                  "codeLine": "list_add(&blk->node, &g_paddr_cache_list)",
                  "vars": {
                    "fd_sys": "7",
                    "fd_vo": "8"
                  }
                },
                {
                  "lbl": "t=2 [L3] SET_NAME_B + FB_IOCTL_SET_DMA_INFO",
                  "depth": 2,
                  "codeLine": "ioctl(7, SET_NAME_B); ioctl(fb0, SET_DMA_INFO)",
                  "vars": {
                    "bufinfo_name": "taco_blk_7",
                    "fb_dev": "/dev/fb0 (29:0)"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout_heap + ta_vo_drv 双缓冲绑定",
                  "depth": 3,
                  "codeLine": "pan=0,0(fb[0]) -> FBIOPAN_DISPLAY -> fb[1]",
                  "vars": {
                    "kref": "2 (ta_vo)",
                    "vsync": "60Hz zero-copy"
                  }
                },
                {
                  "lbl": "t=4 [L5] HDMI/Display 直扫 DDR & sys_exit",
                  "depth": 4,
                  "codeLine": "gen_pool(0x2_0400_0000..0x2_0500_0000) -> scanout",
                  "vars": {
                    "scan_pa": "0x2_0500_0000",
                    "cleanup": "taco_sys_exit"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 3,
                  "label": "60Hz VSync 翻页"
                }
              ],
              "activeStep": 4
            }
          ]
        },
        {
          "id": "st1",
          "stepNo": "02",
          "role": "[L2] taco_sys 地址链表",
          "modelId": "T04",
          "paramsByBeat": [
            {
              "headLabel": "taco_sys PA<->FD Table",
              "mode": "doubly",
              "nodes": [
                {
                  "label": "blk[0] 待申请",
                  "sub": "size=0",
                  "lit": false
                },
                {
                  "label": "fb[0] 1080p",
                  "sub": "待绑定",
                  "lit": false
                },
                {
                  "label": "fb[1] 1080p",
                  "sub": "待绑定",
                  "lit": false
                }
              ]
            },
            {
              "headLabel": "taco_sys PA<->FD Table",
              "mode": "doubly",
              "nodes": [
                {
                  "label": "taco_blk_7 (4MB)",
                  "sub": "PA 0x2_0400_0000",
                  "lit": true
                },
                {
                  "label": "VO_fb[0] 8.3MB",
                  "sub": "PA 0x2_0500_0000",
                  "lit": true
                },
                {
                  "label": "VO_fb[1] 8.3MB",
                  "sub": "+0x007E_9000",
                  "lit": false
                }
              ]
            },
            {
              "headLabel": "taco_sys PA<->FD Table",
              "mode": "doubly",
              "nodes": [
                {
                  "label": "taco_blk_7 (4MB)",
                  "sub": "组件传递中",
                  "lit": false
                },
                {
                  "label": "VO_fb[0] ★Front",
                  "sub": "正在扫描显示",
                  "lit": true
                },
                {
                  "label": "VO_fb[1] Back",
                  "sub": "GPU/2D 绘制下一帧",
                  "lit": false
                }
              ]
            },
            {
              "headLabel": "taco_sys PA<->FD Table",
              "mode": "doubly",
              "nodes": [
                {
                  "label": "taco_blk_7 (4MB)",
                  "sub": "组件复用",
                  "lit": false
                },
                {
                  "label": "VO_fb[0] Back",
                  "sub": "退为后台画布",
                  "lit": false
                },
                {
                  "label": "VO_fb[1] ★Front",
                  "sub": "VSync 接管输出",
                  "lit": true
                }
              ]
            },
            {
              "headLabel": "taco_sys PA<->FD Table",
              "mode": "doubly",
              "nodes": [
                {
                  "label": "blk[0] 已释放",
                  "sub": "list empty",
                  "lit": false
                },
                {
                  "label": "fb[0] 已释放",
                  "sub": "detached",
                  "lit": false
                },
                {
                  "label": "fb[1] 已释放",
                  "sub": "freed",
                  "lit": false
                }
              ]
            }
          ]
        },
        {
          "id": "st2",
          "stepNo": "03",
          "role": "[L3] SET_NAME_B / FB_SET_DMA",
          "modelId": "T25",
          "paramsByBeat": [
            {
              "entryName": "sys / vo ioctl_dispatch",
              "activeCmdIdx": -1,
              "cases": [
                {
                  "opcode": "DMA_HEAP_IOCTL_ALLOC",
                  "handler": "alloc uncached/cached",
                  "ret": "fd=7"
                },
                {
                  "opcode": "DMA_BUF_SET_NAME_B",
                  "handler": "exp_name = \"taco_blk_7\"",
                  "ret": "0 (可追踪)"
                },
                {
                  "opcode": "FB_IOCTL_SET_DMA_INFO",
                  "handler": "交付 16.59MB 到 VO 控制器",
                  "ret": "VSync Flip"
                },
                {
                  "opcode": "taco_sys_exit / close",
                  "handler": "按表全部释放 blk + fb",
                  "ret": "0 objs"
                }
              ]
            },
            {
              "entryName": "sys / vo ioctl_dispatch",
              "activeCmdIdx": 1,
              "cases": [
                {
                  "opcode": "DMA_HEAP_IOCTL_ALLOC",
                  "handler": "alloc uncached/cached",
                  "ret": "fd=7"
                },
                {
                  "opcode": "DMA_BUF_SET_NAME_B",
                  "handler": "exp_name = \"taco_blk_7\"",
                  "ret": "0 (可追踪)"
                },
                {
                  "opcode": "FB_IOCTL_SET_DMA_INFO",
                  "handler": "交付 16.59MB 到 VO 控制器",
                  "ret": "VSync Flip"
                },
                {
                  "opcode": "taco_sys_exit / close",
                  "handler": "按表全部释放 blk + fb",
                  "ret": "0 objs"
                }
              ]
            },
            {
              "entryName": "sys / vo ioctl_dispatch",
              "activeCmdIdx": 2,
              "cases": [
                {
                  "opcode": "DMA_HEAP_IOCTL_ALLOC",
                  "handler": "alloc uncached/cached",
                  "ret": "fd=7"
                },
                {
                  "opcode": "DMA_BUF_SET_NAME_B",
                  "handler": "exp_name = \"taco_blk_7\"",
                  "ret": "0 (可追踪)"
                },
                {
                  "opcode": "FB_IOCTL_SET_DMA_INFO",
                  "handler": "交付 16.59MB 到 VO 控制器",
                  "ret": "VSync Flip"
                },
                {
                  "opcode": "taco_sys_exit / close",
                  "handler": "按表全部释放 blk + fb",
                  "ret": "0 objs"
                }
              ]
            },
            {
              "entryName": "sys / vo ioctl_dispatch",
              "activeCmdIdx": 2,
              "cases": [
                {
                  "opcode": "DMA_HEAP_IOCTL_ALLOC",
                  "handler": "alloc uncached/cached",
                  "ret": "fd=7"
                },
                {
                  "opcode": "DMA_BUF_SET_NAME_B",
                  "handler": "exp_name = \"taco_blk_7\"",
                  "ret": "0 (可追踪)"
                },
                {
                  "opcode": "FB_IOCTL_SET_DMA_INFO",
                  "handler": "交付 16.59MB 到 VO 控制器",
                  "ret": "VSync Flip"
                },
                {
                  "opcode": "taco_sys_exit / close",
                  "handler": "按表全部释放 blk + fb",
                  "ret": "0 objs"
                }
              ]
            },
            {
              "entryName": "sys / vo ioctl_dispatch",
              "activeCmdIdx": 3,
              "cases": [
                {
                  "opcode": "DMA_HEAP_IOCTL_ALLOC",
                  "handler": "alloc uncached/cached",
                  "ret": "fd=7"
                },
                {
                  "opcode": "DMA_BUF_SET_NAME_B",
                  "handler": "exp_name = \"taco_blk_7\"",
                  "ret": "0 (可追踪)"
                },
                {
                  "opcode": "FB_IOCTL_SET_DMA_INFO",
                  "handler": "交付 16.59MB 到 VO 控制器",
                  "ret": "VSync Flip"
                },
                {
                  "opcode": "taco_sys_exit / close",
                  "handler": "按表全部释放 blk + fb",
                  "ret": "0 objs"
                }
              ]
            }
          ]
        },
        {
          "id": "st3",
          "stepNo": "04",
          "role": "[L4] 16.59MB 显存位图",
          "modelId": "T21",
          "paramsByBeat": [
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 0,
              "showCacheSync": false
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                1,
                1,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 5,
              "allocCount": 6,
              "showCacheSync": true
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                1,
                1,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 5,
              "allocCount": 6,
              "showCacheSync": true
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                1,
                1,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 5,
              "allocCount": 6,
              "showCacheSync": true
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 0,
              "showCacheSync": false
            }
          ]
        },
        {
          "id": "st4",
          "stepNo": "05",
          "role": "[L5] VO 双缓冲 VSync 扫描",
          "modelId": "T29",
          "paramsByBeat": [
            {
              "vendor": "taco",
              "pixelFormat": "ARGB8888",
              "resolution": "1920x1080",
              "targetFps": 60,
              "fbPoolCount": 2,
              "viewType": "grid",
              "osdEnable": true,
              "frontIdx": 0
            },
            {
              "vendor": "taco",
              "pixelFormat": "ARGB8888",
              "resolution": "1920x1080",
              "targetFps": 60,
              "fbPoolCount": 2,
              "viewType": "grid",
              "osdEnable": true,
              "frontIdx": 0
            },
            {
              "vendor": "taco",
              "pixelFormat": "ARGB8888",
              "resolution": "1920x1080",
              "targetFps": 60,
              "fbPoolCount": 2,
              "viewType": "grid",
              "osdEnable": true,
              "frontIdx": 0
            },
            {
              "vendor": "taco",
              "pixelFormat": "ARGB8888",
              "resolution": "1920x1080",
              "targetFps": 60,
              "fbPoolCount": 2,
              "viewType": "grid",
              "osdEnable": true,
              "frontIdx": 1
            },
            {
              "vendor": "taco",
              "pixelFormat": "ARGB8888",
              "resolution": "1920x1080",
              "targetFps": 60,
              "fbPoolCount": 2,
              "viewType": "grid",
              "osdEnable": true,
              "frontIdx": 0
            }
          ]
        },
        {
          "id": "st5",
          "stepNo": "06",
          "role": "[L5] 3D Shell /proc/dma_buf/bufinfo",
          "modelId": "T16",
          "paramsByBeat": [
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (sys/vo)",
              "badge": "待命 · 0 fd",
              "dev": [
                "250:0 carveout-heap",
                "250:1 ...-cacheable",
                "29:0 fb0"
              ],
              "sys": [
                "graphics/fb0/dev [29:0]"
              ],
              "proc": [
                "bufinfo [0 entries]"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (sys/vo)",
              "badge": "+taco_blk_7 + fb0",
              "dev": [
                "+ 250:0 [fd/7 4MB]",
                "+ 250:1 [fd/8 16.59MB]"
              ],
              "sys": [
                "+ buffers/7/name [taco_blk_7]"
              ],
              "proc": [
                "+ fd/7 -> taco_blk_7",
                "+ fd/8 -> 17399808 B"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (sys/vo)",
              "badge": "~VO Front=fb[0]",
              "dev": [
                "+ fb0 -> 0x2_0500_0000"
              ],
              "sys": [
                "~ fb0/pan [0,0 fb[0]]"
              ],
              "proc": [
                "~ bufinfo [vo_fbdev kref=2]"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (sys/vo)",
              "badge": "~VSync -> fb[1]",
              "dev": [
                "~ fb0 [+0x007E_9000]"
              ],
              "sys": [
                "~ fb0/pan [0,1080 fb[1]]"
              ],
              "proc": [
                "bufinfo [20.59MB steady]"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (sys/vo)",
              "badge": "-已全清 20.59MB",
              "dev": [
                "- fb0",
                "- 250:0..1 freed"
              ],
              "sys": [
                "- dmabuf/buffers/7,8"
              ],
              "proc": [
                "- fd/7,8 [closed]"
              ]
            }
          ]
        }
      ],
      "beats": [
        {
          "title": "B1 · 系统总线与显示通道待命",
          "short": "taco-sys 初始化 PA<->FD 查找表与 VO fb0 句柄",
          "activeStations": [
            "st0",
            "st1",
            "st5"
          ],
          "completedStations": [],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st1",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st1",
              "to": "st2",
              "label": "请求公共 blk + 双缓冲显存",
              "color": 3718648
            }
          ],
          "focusStation": "overview",
          "shell": {
            "badge": "待命 · 0 fd",
            "diffKind": "idle",
            "dev": [
              "/dev/fb0 (29:0)",
              "/dev/dma_heap/carveout-heap (250:0)",
              "/dev/dma_heap/carveout-heap-cacheable (250:1)"
            ],
            "sys": [
              "/sys/class/graphics/fb0/dev (29:0)"
            ],
            "proc": [
              "/proc/2410/fd/0 -> /dev/pts/3",
              "/proc/dma_buf/bufinfo (0 entries)"
            ]
          },
          "logic": "系统公共底座: `taco-sys` 承担跨组件公共 MMZ/blk 分配与 `PA <-> fd` 反查，并给 `taco-vo` 提供大块连续物理显存。",
          "heroStations": [
            "st0",
            "st1",
            "st5"
          ]
        },
        {
          "title": "B2 · 申请块并执行 DMA_BUF_SET_NAME_B",
          "short": "T25 打上名称标签 taco_blk_7，T04 记录物理地址表",
          "activeStations": [
            "st0",
            "st1",
            "st2",
            "st3",
            "st5"
          ],
          "completedStations": [],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st3",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st1",
              "to": "st2",
              "label": "SET_NAME_B(\"taco_blk_7\")",
              "color": 16498468
            },
            {
              "from": "st2",
              "to": "st3",
              "label": "切出系统块 + 显存",
              "color": 1096065
            }
          ],
          "focusStation": "st1",
          "shell": {
            "badge": "+taco_blk_7 入表",
            "diffKind": "add",
            "dev": [
              "+ /dev/dma_heap/carveout-heap (blk_fd=7 4MB @ 0x2_0400_0000)",
              "+ /dev/dma_heap/carveout-heap-cacheable (vo_fd=8 16.59MB @ 0x2_0500_0000)"
            ],
            "sys": [
              "+ /sys/kernel/dmabuf/buffers/7/name (taco_blk_7)",
              "~ /sys/class/graphics/fb0/virtual_size (1920,2160)"
            ],
            "proc": [
              "+ /proc/2410/fd/7 -> anon_inode:dmabuf [name=taco_blk_7 4194304 B]",
              "+ /proc/2410/fd/8 -> anon_inode:dmabuf [17399808 B]",
              "+ /proc/dma_buf/bufinfo/slot_7 [exp=carveout-heap name=taco_blk_7]"
            ]
          },
          "logic": "可观测命脉: `taco_sys_api.c` 对每块 DMA 缓冲区调用 `DMA_BUF_SET_NAME_B`，运维在 `/proc/dma_buf/bufinfo` 就能直接看到谁占用了物理块。",
          "heroStations": [
            "st2",
            "st3",
            "st5"
          ]
        },
        {
          "title": "B3 · FB_IOCTL_SET_DMA_INFO 绑定 VO Front[0]",
          "short": "T29 显示屏激活 1080p ARGB8888 扫描 FrontBuffer=0",
          "activeStations": [
            "st0",
            "st2",
            "st3",
            "st4",
            "st5"
          ],
          "completedStations": [
            "st1"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st4",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st3",
              "to": "st4",
              "label": "物理基址喂入 HDMI SCANOUT",
              "color": 3462041
            },
            {
              "from": "st4",
              "to": "st5",
              "label": "Front=0 锁定扫描中",
              "color": 3718648
            }
          ],
          "focusStation": "st3",
          "shell": {
            "badge": "~VO Front=fb[0]",
            "diffKind": "mod",
            "dev": [
              "+ /dev/fb0 -> 0x2_0500_0000 (FB_IOCTL_SET_DMA_INFO)"
            ],
            "sys": [
              "~ /sys/class/graphics/fb0/pan (0,0 Front=fb[0] Back=fb[1])"
            ],
            "proc": [
              "~ /proc/dma_buf/bufinfo/slot_8 [name=vo_fbdev_layer0 kref=2 dev=ta_vo]"
            ]
          },
          "logic": "物理帧上屏 (`T29`): `ta_vo_dev.c` 把 1080p ARGB 双缓冲 (`1920×1080×4×2 = 16.59MB`) 物理地址写入显示控制寄存器，屏幕稳定亮起 `Front=0`。",
          "heroStations": [
            "st0",
            "st4",
            "st5"
          ]
        },
        {
          "title": "B4 · FBIOPAN_DISPLAY + VSync 翻页至 Front[1]",
          "short": "T29 物理前后台切换至 Front=1，零撕裂无内存拷贝",
          "activeStations": [
            "st0",
            "st1",
            "st3",
            "st4",
            "st5"
          ],
          "completedStations": [
            "st2"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st4",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st3",
              "to": "st4",
              "label": "切偏移 +0x7E9000 -> fb[1]",
              "color": 11032055
            }
          ],
          "focusStation": "st3",
          "shell": {
            "badge": "~VSync Flip -> fb[1]",
            "diffKind": "mod",
            "dev": [
              "~ /dev/fb0 (offset=+0x007E_9000)"
            ],
            "sys": [
              "~ /sys/class/graphics/fb0/pan (0,1080 Front=fb[1] 0B new DDR)"
            ],
            "proc": [
              "/proc/dma_buf/heapinfo/carveout-heap (4194304 B)",
              "/proc/dma_buf/heapinfo/carveout-heap-cacheable (17399808 B)"
            ]
          },
          "logic": "无拷贝翻页: VSync 消隐期把扫描首地址从 `fb[0]` 切到 `fb[1]` (`T29` 显示模型前景切换至槽 1)，实现 60fps 零撕裂输出。",
          "heroStations": [
            "st1",
            "st4",
            "st5"
          ]
        },
        {
          "title": "B5 · taco_sys_exit() 遍历表统一销毁兜底",
          "short": "进程退出兜底回收全部 blk 与 VO 双缓冲，消除泄漏",
          "activeStations": [
            "st0",
            "st1",
            "st2",
            "st3",
            "st5"
          ],
          "completedStations": [
            "st4"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st3",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st2",
              "to": "st3",
              "label": "20.59MB 全部释放",
              "color": 16007006
            }
          ],
          "focusStation": "overview",
          "shell": {
            "badge": "-taco_sys_exit 全释放",
            "diffKind": "del",
            "dev": [
              "- /dev/fb0 (DMA unbound)",
              "- /dev/dma_heap/carveout-heap (freed)"
            ],
            "sys": [
              "- /sys/kernel/dmabuf/buffers/7",
              "- /sys/kernel/dmabuf/buffers/8"
            ],
            "proc": [
              "- /proc/2410/fd/7..8 -> [closed]",
              "- /proc/dma_buf/bufinfo/taco_blk_7 [cleared]",
              "- /proc/dma_buf/heapinfo/carveout-heap-cacheable (0 B)"
            ]
          },
          "logic": "系统兜底: `taco_sys_exit()` 逐一摘除 `T04` 链表里的残留 `fd`，连带 `taco-vo` 显存一并还清 `gen_pool`。",
          "heroStations": [
            "st0",
            "st3",
            "st5"
          ]
        }
      ]
    },
    "s5_lookup": {
      "id": "s5_lookup",
      "tabLabel": "S5 · 跨进程 carveout-lookup",
      "sched": "0B 新分配 · PA 反查 XArray · kref 接力",
      "summary": {
        "who": "FastDDS / 多进程消费者 (BufferAllocator::LookupByPhys)",
        "openNode": "跳过 /dev/dma_heap/* -> 直开 /dev/carveout-lookup (10:126)",
        "allocSize": "0 B 新分配！按既有 0x2_0400_0000 还原新 fd",
        "releaseWhen": "Proc A 退出不放 DDR，直到所有进程都 close 才 free"
      },
      "driverBigLogic": [
        "1. 直通旁路 (T19): 仅拿 8 字节 PA，无需重开 /dev/dma_heap，直开 10:126。",
        "2. 基数秒查 (T22): 内核 carveout_phys_map 用 paddr>>12 找回同属性 backing。",
        "3. 接力保活 (T20): 跨进程共享 kref=2，原进程崩溃退出仍稳健存活。"
      ],
      "callers": [
        "libdmabufheap/BufferAllocator.cpp:236 -> LookupByPhys",
        "carveout_heap.c -> /dev/carveout-lookup (10:126)",
        "carveout_phys_map (xa_store / xa_load / xa_erase)"
      ],
      "ddrChunks": [
        {
          "id": "c_ipc",
          "startFrac": 0.14,
          "widthFrac": 0.34,
          "color": 1096065,
          "label": "共享物理块 4MB (kref=2 接力)",
          "paddr": "0x2_0400_0000",
          "activeFromBeat": 0,
          "freedAtBeat": 4
        }
      ],
      "stations": [
        {
          "id": "st0",
          "stepNo": "01",
          "role": "[L1->L4] 跨进程 PA 反查全栈调用树",
          "modelId": "T01",
          "baseParams": {
            "activeStep": 0,
            "headerLabel": "S5 [L1->L4] 跨进程 PA 反查全栈调用树",
            "steps": [
              {
                "lbl": "t=0 [L1] ProcA 发 8B 物理地址给 ProcB",
                "depth": 0,
                "codeLine": "FastDDS send_pa(paddr = 0x2_0400_0000)",
                "vars": {
                  "procA_pid": "3101",
                  "pa": "0x2_0400_0000",
                  "kref": "1"
                }
              },
              {
                "lbl": "t=1 [L2] ProcB BufferAllocator::LookupByPhys",
                "depth": 1,
                "codeLine": "LookupByPhys(0x2_0400_0000) (BufferAllocator:236)",
                "vars": {
                  "procB_pid": "3102",
                  "skip": "skip /dev/dma_heap"
                }
              },
              {
                "lbl": "t=2 [L3] 跨态 open(\"/dev/carveout-lookup\") 10:126",
                "depth": 2,
                "codeLine": "open(10:126) + ioctl(CARVEOUT_IOC_LOOKUP, PA)",
                "vars": {
                  "dev": "misc 10:126",
                  "procB_devfd": "4"
                }
              },
              {
                "lbl": "t=3 [L4] carveout_phys_map XArray 按页号命中",
                "depth": 3,
                "codeLine": "xa_load(&carveout_phys_map, paddr >> 12)",
                "vars": {
                  "idx": "0x204000",
                  "new_fd": "7",
                  "kref": "1->2 ★"
                }
              },
              {
                "lbl": "t=4 [L5] 同块 DDR 接力保活直到全进程 close",
                "depth": 4,
                "codeLine": "ProcA exit(kref=1 alive) -> ProcB close(kref=0 free)",
                "vars": {
                  "ddr_new": "0 B!",
                  "xa_erase": "on kref=0"
                }
              }
            ],
            "arcs": [
              {
                "from": 3,
                "to": 1,
                "label": "还原 fd=7 (0B分配)"
              }
            ]
          },
          "paramsByBeat": [
            {
              "headerLabel": "S5 [L1->L4] 跨进程 PA 反查全栈调用树",
              "steps": [
                {
                  "lbl": "t=0 [L1] ProcA 发 8B 物理地址给 ProcB",
                  "depth": 0,
                  "codeLine": "FastDDS send_pa(paddr = 0x2_0400_0000)",
                  "vars": {
                    "procA_pid": "3101",
                    "pa": "0x2_0400_0000",
                    "kref": "1"
                  }
                },
                {
                  "lbl": "t=1 [L2] ProcB BufferAllocator::LookupByPhys",
                  "depth": 1,
                  "codeLine": "LookupByPhys(0x2_0400_0000) (BufferAllocator:236)",
                  "vars": {
                    "procB_pid": "3102",
                    "skip": "skip /dev/dma_heap"
                  }
                },
                {
                  "lbl": "t=2 [L3] 跨态 open(\"/dev/carveout-lookup\") 10:126",
                  "depth": 2,
                  "codeLine": "open(10:126) + ioctl(CARVEOUT_IOC_LOOKUP, PA)",
                  "vars": {
                    "dev": "misc 10:126",
                    "procB_devfd": "4"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout_phys_map XArray 按页号命中",
                  "depth": 3,
                  "codeLine": "xa_load(&carveout_phys_map, paddr >> 12)",
                  "vars": {
                    "idx": "0x204000",
                    "new_fd": "7",
                    "kref": "1->2 ★"
                  }
                },
                {
                  "lbl": "t=4 [L5] 同块 DDR 接力保活直到全进程 close",
                  "depth": 4,
                  "codeLine": "ProcA exit(kref=1 alive) -> ProcB close(kref=0 free)",
                  "vars": {
                    "ddr_new": "0 B!",
                    "xa_erase": "on kref=0"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 3,
                  "to": 1,
                  "label": "还原 fd=7 (0B分配)"
                }
              ],
              "activeStep": 0
            },
            {
              "headerLabel": "S5 [L1->L4] 跨进程 PA 反查全栈调用树",
              "steps": [
                {
                  "lbl": "t=0 [L1] ProcA 发 8B 物理地址给 ProcB",
                  "depth": 0,
                  "codeLine": "FastDDS send_pa(paddr = 0x2_0400_0000)",
                  "vars": {
                    "procA_pid": "3101",
                    "pa": "0x2_0400_0000",
                    "kref": "1"
                  }
                },
                {
                  "lbl": "t=1 [L2] ProcB BufferAllocator::LookupByPhys",
                  "depth": 1,
                  "codeLine": "LookupByPhys(0x2_0400_0000) (BufferAllocator:236)",
                  "vars": {
                    "procB_pid": "3102",
                    "skip": "skip /dev/dma_heap"
                  }
                },
                {
                  "lbl": "t=2 [L3] 跨态 open(\"/dev/carveout-lookup\") 10:126",
                  "depth": 2,
                  "codeLine": "open(10:126) + ioctl(CARVEOUT_IOC_LOOKUP, PA)",
                  "vars": {
                    "dev": "misc 10:126",
                    "procB_devfd": "4"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout_phys_map XArray 按页号命中",
                  "depth": 3,
                  "codeLine": "xa_load(&carveout_phys_map, paddr >> 12)",
                  "vars": {
                    "idx": "0x204000",
                    "new_fd": "7",
                    "kref": "1->2 ★"
                  }
                },
                {
                  "lbl": "t=4 [L5] 同块 DDR 接力保活直到全进程 close",
                  "depth": 4,
                  "codeLine": "ProcA exit(kref=1 alive) -> ProcB close(kref=0 free)",
                  "vars": {
                    "ddr_new": "0 B!",
                    "xa_erase": "on kref=0"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 3,
                  "to": 1,
                  "label": "还原 fd=7 (0B分配)"
                }
              ],
              "activeStep": 1
            },
            {
              "headerLabel": "S5 [L1->L4] 跨进程 PA 反查全栈调用树",
              "steps": [
                {
                  "lbl": "t=0 [L1] ProcA 发 8B 物理地址给 ProcB",
                  "depth": 0,
                  "codeLine": "FastDDS send_pa(paddr = 0x2_0400_0000)",
                  "vars": {
                    "procA_pid": "3101",
                    "pa": "0x2_0400_0000",
                    "kref": "1"
                  }
                },
                {
                  "lbl": "t=1 [L2] ProcB BufferAllocator::LookupByPhys",
                  "depth": 1,
                  "codeLine": "LookupByPhys(0x2_0400_0000) (BufferAllocator:236)",
                  "vars": {
                    "procB_pid": "3102",
                    "skip": "skip /dev/dma_heap"
                  }
                },
                {
                  "lbl": "t=2 [L3] 跨态 open(\"/dev/carveout-lookup\") 10:126",
                  "depth": 2,
                  "codeLine": "open(10:126) + ioctl(CARVEOUT_IOC_LOOKUP, PA)",
                  "vars": {
                    "dev": "misc 10:126",
                    "procB_devfd": "4"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout_phys_map XArray 按页号命中",
                  "depth": 3,
                  "codeLine": "xa_load(&carveout_phys_map, paddr >> 12)",
                  "vars": {
                    "idx": "0x204000",
                    "new_fd": "7",
                    "kref": "1->2 ★"
                  }
                },
                {
                  "lbl": "t=4 [L5] 同块 DDR 接力保活直到全进程 close",
                  "depth": 4,
                  "codeLine": "ProcA exit(kref=1 alive) -> ProcB close(kref=0 free)",
                  "vars": {
                    "ddr_new": "0 B!",
                    "xa_erase": "on kref=0"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 3,
                  "to": 1,
                  "label": "还原 fd=7 (0B分配)"
                }
              ],
              "activeStep": 2
            },
            {
              "headerLabel": "S5 [L1->L4] 跨进程 PA 反查全栈调用树",
              "steps": [
                {
                  "lbl": "t=0 [L1] ProcA 发 8B 物理地址给 ProcB",
                  "depth": 0,
                  "codeLine": "FastDDS send_pa(paddr = 0x2_0400_0000)",
                  "vars": {
                    "procA_pid": "3101",
                    "pa": "0x2_0400_0000",
                    "kref": "1"
                  }
                },
                {
                  "lbl": "t=1 [L2] ProcB BufferAllocator::LookupByPhys",
                  "depth": 1,
                  "codeLine": "LookupByPhys(0x2_0400_0000) (BufferAllocator:236)",
                  "vars": {
                    "procB_pid": "3102",
                    "skip": "skip /dev/dma_heap"
                  }
                },
                {
                  "lbl": "t=2 [L3] 跨态 open(\"/dev/carveout-lookup\") 10:126",
                  "depth": 2,
                  "codeLine": "open(10:126) + ioctl(CARVEOUT_IOC_LOOKUP, PA)",
                  "vars": {
                    "dev": "misc 10:126",
                    "procB_devfd": "4"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout_phys_map XArray 按页号命中",
                  "depth": 3,
                  "codeLine": "xa_load(&carveout_phys_map, paddr >> 12)",
                  "vars": {
                    "idx": "0x204000",
                    "new_fd": "7",
                    "kref": "1->2 ★"
                  }
                },
                {
                  "lbl": "t=4 [L5] 同块 DDR 接力保活直到全进程 close",
                  "depth": 4,
                  "codeLine": "ProcA exit(kref=1 alive) -> ProcB close(kref=0 free)",
                  "vars": {
                    "ddr_new": "0 B!",
                    "xa_erase": "on kref=0"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 3,
                  "to": 1,
                  "label": "还原 fd=7 (0B分配)"
                }
              ],
              "activeStep": 3
            },
            {
              "headerLabel": "S5 [L1->L4] 跨进程 PA 反查全栈调用树",
              "steps": [
                {
                  "lbl": "t=0 [L1] ProcA 发 8B 物理地址给 ProcB",
                  "depth": 0,
                  "codeLine": "FastDDS send_pa(paddr = 0x2_0400_0000)",
                  "vars": {
                    "procA_pid": "3101",
                    "pa": "0x2_0400_0000",
                    "kref": "1"
                  }
                },
                {
                  "lbl": "t=1 [L2] ProcB BufferAllocator::LookupByPhys",
                  "depth": 1,
                  "codeLine": "LookupByPhys(0x2_0400_0000) (BufferAllocator:236)",
                  "vars": {
                    "procB_pid": "3102",
                    "skip": "skip /dev/dma_heap"
                  }
                },
                {
                  "lbl": "t=2 [L3] 跨态 open(\"/dev/carveout-lookup\") 10:126",
                  "depth": 2,
                  "codeLine": "open(10:126) + ioctl(CARVEOUT_IOC_LOOKUP, PA)",
                  "vars": {
                    "dev": "misc 10:126",
                    "procB_devfd": "4"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout_phys_map XArray 按页号命中",
                  "depth": 3,
                  "codeLine": "xa_load(&carveout_phys_map, paddr >> 12)",
                  "vars": {
                    "idx": "0x204000",
                    "new_fd": "7",
                    "kref": "1->2 ★"
                  }
                },
                {
                  "lbl": "t=4 [L5] 同块 DDR 接力保活直到全进程 close",
                  "depth": 4,
                  "codeLine": "ProcA exit(kref=1 alive) -> ProcB close(kref=0 free)",
                  "vars": {
                    "ddr_new": "0 B!",
                    "xa_erase": "on kref=0"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 3,
                  "to": 1,
                  "label": "还原 fd=7 (0B分配)"
                }
              ],
              "activeStep": 4
            }
          ]
        },
        {
          "id": "st1",
          "stepNo": "02",
          "role": "[L3] 打开 misc 10:126",
          "modelId": "T19",
          "paramsByBeat": [
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 Proc B (pid 3102)",
                  "sub": "LookupByPhys(0x2_0400_0000)",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 misc 10:126",
                  "sub": "/dev/carveout-lookup (0600)",
                  "color": 14251782,
                  "edge": 16638023
                },
                {
                  "id": "X",
                  "title": "carveout_phys_map",
                  "sub": "XArray key = paddr >> 12",
                  "color": 366185,
                  "edge": 7268279
                }
              ],
              "crossings": [
                {
                  "step": "1. Proc A 先分配 0x2_0400_0000",
                  "fromZone": 0,
                  "toZone": 2,
                  "portal": "backing 插入树",
                  "y": 1.5,
                  "col": 3718648
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 Proc B (pid 3102)",
                  "sub": "LookupByPhys(0x2_0400_0000)",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 misc 10:126",
                  "sub": "/dev/carveout-lookup (0600)",
                  "color": 14251782,
                  "edge": 16638023
                },
                {
                  "id": "X",
                  "title": "carveout_phys_map",
                  "sub": "XArray key = paddr >> 12",
                  "color": 366185,
                  "edge": 7268279
                }
              ],
              "crossings": [
                {
                  "step": "1. open(/dev/carveout-lookup)",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "misc 10:126 fd=4",
                  "y": 1.7,
                  "col": 16498468
                },
                {
                  "step": "2. 传入 paddr=0x2_0400_0000",
                  "fromZone": 1,
                  "toZone": 2,
                  "portal": "查询物理页映射表",
                  "y": -1.5,
                  "col": 3462041
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 Proc B (pid 3102)",
                  "sub": "LookupByPhys(0x2_0400_0000)",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 misc 10:126",
                  "sub": "/dev/carveout-lookup (0600)",
                  "color": 14251782,
                  "edge": 16638023
                },
                {
                  "id": "X",
                  "title": "carveout_phys_map",
                  "sub": "XArray key = paddr >> 12",
                  "color": 366185,
                  "edge": 7268279
                }
              ],
              "crossings": [
                {
                  "step": "1. Proc A 先分配 0x2_0400_0000",
                  "fromZone": 0,
                  "toZone": 2,
                  "portal": "backing 插入树",
                  "y": 1.5,
                  "col": 3718648
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 Proc B (pid 3102)",
                  "sub": "LookupByPhys(0x2_0400_0000)",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 misc 10:126",
                  "sub": "/dev/carveout-lookup (0600)",
                  "color": 14251782,
                  "edge": 16638023
                },
                {
                  "id": "X",
                  "title": "carveout_phys_map",
                  "sub": "XArray key = paddr >> 12",
                  "color": 366185,
                  "edge": 7268279
                }
              ],
              "crossings": [
                {
                  "step": "1. Proc A 先分配 0x2_0400_0000",
                  "fromZone": 0,
                  "toZone": 2,
                  "portal": "backing 插入树",
                  "y": 1.5,
                  "col": 3718648
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "Ring-3 Proc B (pid 3102)",
                  "sub": "LookupByPhys(0x2_0400_0000)",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "K",
                  "title": "Ring-0 misc 10:126",
                  "sub": "/dev/carveout-lookup (0600)",
                  "color": 14251782,
                  "edge": 16638023
                },
                {
                  "id": "X",
                  "title": "carveout_phys_map",
                  "sub": "XArray key = paddr >> 12",
                  "color": 366185,
                  "edge": 7268279
                }
              ],
              "crossings": [
                {
                  "step": "1. Proc A 先分配 0x2_0400_0000",
                  "fromZone": 0,
                  "toZone": 2,
                  "portal": "backing 插入树",
                  "y": 1.5,
                  "col": 3718648
                }
              ]
            }
          ]
        },
        {
          "id": "st2",
          "stepNo": "03",
          "role": "[L3] CARVEOUT_IOC_LOOKUP",
          "modelId": "T25",
          "paramsByBeat": [
            {
              "entryName": "carveout_lookup_ioctl",
              "activeCmdIdx": 0,
              "cases": [
                {
                  "opcode": "PROC_A: DMA_HEAP_ALLOC",
                  "handler": "alloc 0x2_0400_0000 ->xa_store",
                  "ret": "PA=0x2_0400_0000"
                },
                {
                  "opcode": "PROC_B: IOC_LOOKUP_PHYS",
                  "handler": "xa_load(paddr>>12) -> kref++",
                  "ret": "new fd (0 alloc)"
                },
                {
                  "opcode": "PROC_A: close(old_fd)",
                  "handler": "kref: 2 -> 1 (DDR 仍留着!)",
                  "ret": "Not Freed!"
                },
                {
                  "opcode": "PROC_B: close(new_fd)",
                  "handler": "kref: 1 -> 0 -> gen_pool_free",
                  "ret": "Final Free!"
                }
              ]
            },
            {
              "entryName": "carveout_lookup_ioctl",
              "activeCmdIdx": 1,
              "cases": [
                {
                  "opcode": "PROC_A: DMA_HEAP_ALLOC",
                  "handler": "alloc 0x2_0400_0000 ->xa_store",
                  "ret": "PA=0x2_0400_0000"
                },
                {
                  "opcode": "PROC_B: IOC_LOOKUP_PHYS",
                  "handler": "xa_load(paddr>>12) -> kref++",
                  "ret": "new fd (0 alloc)"
                },
                {
                  "opcode": "PROC_A: close(old_fd)",
                  "handler": "kref: 2 -> 1 (DDR 仍留着!)",
                  "ret": "Not Freed!"
                },
                {
                  "opcode": "PROC_B: close(new_fd)",
                  "handler": "kref: 1 -> 0 -> gen_pool_free",
                  "ret": "Final Free!"
                }
              ]
            },
            {
              "entryName": "carveout_lookup_ioctl",
              "activeCmdIdx": 1,
              "cases": [
                {
                  "opcode": "PROC_A: DMA_HEAP_ALLOC",
                  "handler": "alloc 0x2_0400_0000 ->xa_store",
                  "ret": "PA=0x2_0400_0000"
                },
                {
                  "opcode": "PROC_B: IOC_LOOKUP_PHYS",
                  "handler": "xa_load(paddr>>12) -> kref++",
                  "ret": "new fd (0 alloc)"
                },
                {
                  "opcode": "PROC_A: close(old_fd)",
                  "handler": "kref: 2 -> 1 (DDR 仍留着!)",
                  "ret": "Not Freed!"
                },
                {
                  "opcode": "PROC_B: close(new_fd)",
                  "handler": "kref: 1 -> 0 -> gen_pool_free",
                  "ret": "Final Free!"
                }
              ]
            },
            {
              "entryName": "carveout_lookup_ioctl",
              "activeCmdIdx": 2,
              "cases": [
                {
                  "opcode": "PROC_A: DMA_HEAP_ALLOC",
                  "handler": "alloc 0x2_0400_0000 ->xa_store",
                  "ret": "PA=0x2_0400_0000"
                },
                {
                  "opcode": "PROC_B: IOC_LOOKUP_PHYS",
                  "handler": "xa_load(paddr>>12) -> kref++",
                  "ret": "new fd (0 alloc)"
                },
                {
                  "opcode": "PROC_A: close(old_fd)",
                  "handler": "kref: 2 -> 1 (DDR 仍留着!)",
                  "ret": "Not Freed!"
                },
                {
                  "opcode": "PROC_B: close(new_fd)",
                  "handler": "kref: 1 -> 0 -> gen_pool_free",
                  "ret": "Final Free!"
                }
              ]
            },
            {
              "entryName": "carveout_lookup_ioctl",
              "activeCmdIdx": 3,
              "cases": [
                {
                  "opcode": "PROC_A: DMA_HEAP_ALLOC",
                  "handler": "alloc 0x2_0400_0000 ->xa_store",
                  "ret": "PA=0x2_0400_0000"
                },
                {
                  "opcode": "PROC_B: IOC_LOOKUP_PHYS",
                  "handler": "xa_load(paddr>>12) -> kref++",
                  "ret": "new fd (0 alloc)"
                },
                {
                  "opcode": "PROC_A: close(old_fd)",
                  "handler": "kref: 2 -> 1 (DDR 仍留着!)",
                  "ret": "Not Freed!"
                },
                {
                  "opcode": "PROC_B: close(new_fd)",
                  "handler": "kref: 1 -> 0 -> gen_pool_free",
                  "ret": "Final Free!"
                }
              ]
            }
          ]
        },
        {
          "id": "st3",
          "stepNo": "04",
          "role": "[L4] XArray 基数树查 PA",
          "modelId": "T22",
          "paramsByBeat": [
            {
              "keyHex": "0x0002_0400 (PA >> 12)",
              "l0Title": "xa_root (paddr>>12 高位)",
              "l1Title": "xa_node (页帧索引槽)",
              "l0ActiveIdx": 2,
              "l1ActiveIdx": 0,
              "leafLabel": "struct backing (4MB, cacheable=1, kref=1)"
            },
            {
              "keyHex": "0x0002_0400 (PA >> 12)",
              "l0Title": "xa_root (paddr>>12 高位)",
              "l1Title": "xa_node (页帧索引槽)",
              "l0ActiveIdx": 2,
              "l1ActiveIdx": 0,
              "leafLabel": "struct backing (4MB, cacheable=1, kref=1)"
            },
            {
              "keyHex": "0x0002_0400 (PA >> 12)",
              "l0Title": "xa_root (paddr>>12 高位)",
              "l1Title": "xa_node (页帧索引槽)",
              "l0ActiveIdx": 2,
              "l1ActiveIdx": 0,
              "leafLabel": "struct backing (4MB, cacheable=1, kref=1)"
            },
            {
              "keyHex": "0x0002_0400 (PA >> 12)",
              "l0Title": "xa_root (paddr>>12 高位)",
              "l1Title": "xa_node (页帧索引槽)",
              "l0ActiveIdx": 2,
              "l1ActiveIdx": 0,
              "leafLabel": "struct backing (4MB, cacheable=1, kref=1)"
            },
            {
              "keyHex": "0x0002_0400 (PA >> 12)",
              "l0Title": "xa_root (paddr>>12 高位)",
              "l1Title": "xa_node (页帧索引槽)",
              "l0ActiveIdx": 2,
              "l1ActiveIdx": 0,
              "leafLabel": "ERASED (xa_erase 清空节点 -> free 4MB)"
            }
          ]
        },
        {
          "id": "st4",
          "stepNo": "05",
          "role": "[L4] 双进程 FastDDS kref",
          "modelId": "T20",
          "paramsByBeat": [
            {
              "resourceName": "CrossProc_Backing (4MB)",
              "resourceMode": "kref_shared",
              "ipcMode": "fastdds",
              "processes": [
                {
                  "id": "Proc_A",
                  "tid": "pid 3101 (写)",
                  "fds": "fd=5 -> 0x2_0400_0000",
                  "mm": "alloc 物理块",
                  "loopSteps": [
                    "1. ALLOC -> xa_store",
                    "2. FastDDS 传 PA 后退出"
                  ],
                  "color": 165063
                },
                {
                  "id": "Proc_B",
                  "tid": "pid 3102 (读)",
                  "fds": "等待 LookupByPhys",
                  "mm": "skip /dev/dma_heap/*",
                  "loopSteps": [
                    "1. open 10:126",
                    "2. Lookup 得 new_fd"
                  ],
                  "color": 14251782
                }
              ],
              "krefHolders": [
                {
                  "id": "Proc_A_fd5",
                  "role": "原始分配者 fd=5",
                  "active": true
                },
                {
                  "id": "Proc_B_fd",
                  "role": "反查接收者 new_fd",
                  "active": false
                },
                {
                  "id": "PA_XArray",
                  "role": "carveout_phys_map 索引",
                  "active": true
                }
              ]
            },
            {
              "resourceName": "CrossProc_Backing (4MB)",
              "resourceMode": "kref_shared",
              "ipcMode": "fastdds",
              "processes": [
                {
                  "id": "Proc_A",
                  "tid": "pid 3101 (写)",
                  "fds": "fd=5 -> 0x2_0400_0000",
                  "mm": "alloc 物理块",
                  "loopSteps": [
                    "1. ALLOC -> xa_store",
                    "2. FastDDS 传 PA 后退出"
                  ],
                  "color": 165063
                },
                {
                  "id": "Proc_B",
                  "tid": "pid 3102 (读)",
                  "fds": "等待 LookupByPhys",
                  "mm": "skip /dev/dma_heap/*",
                  "loopSteps": [
                    "1. open 10:126",
                    "2. Lookup 得 new_fd"
                  ],
                  "color": 14251782
                }
              ],
              "krefHolders": [
                {
                  "id": "Proc_A_fd5",
                  "role": "原始分配者 fd=5",
                  "active": true
                },
                {
                  "id": "Proc_B_fd",
                  "role": "反查接收者 new_fd",
                  "active": false
                },
                {
                  "id": "PA_XArray",
                  "role": "carveout_phys_map 索引",
                  "active": true
                }
              ]
            },
            {
              "resourceName": "CrossProc_Backing (4MB)",
              "resourceMode": "kref_shared",
              "ipcMode": "fastdds",
              "processes": [
                {
                  "id": "Proc_A",
                  "tid": "pid 3101",
                  "fds": "fd=5 (0x2_0400_0000)",
                  "mm": "kref 贡献 +1",
                  "loopSteps": [
                    "1. ALLOC -> xa_store",
                    "2. 共享给 Proc B"
                  ],
                  "color": 165063
                },
                {
                  "id": "Proc_B",
                  "tid": "pid 3102",
                  "fds": "+ fd=7 -> 同一块 DDR!",
                  "mm": "同 cacheable 属性",
                  "loopSteps": [
                    "1. LookupByPhys 命中",
                    "2. kref=2 零拷贝读"
                  ],
                  "color": 1096065
                }
              ],
              "krefHolders": [
                {
                  "id": "Proc_A_fd5",
                  "role": "pid 3101 fd=5 (kref=1)",
                  "active": true
                },
                {
                  "id": "Proc_B_fd",
                  "role": "pid 3102 fd=7 (kref=2★)",
                  "active": true
                },
                {
                  "id": "PA_XArray",
                  "role": "paddr>>12 hit!",
                  "active": true
                }
              ]
            },
            {
              "resourceName": "CrossProc_Backing (4MB)",
              "resourceMode": "kref_shared",
              "ipcMode": "fastdds",
              "processes": [
                {
                  "id": "Proc_A",
                  "tid": "pid 3101 (写)",
                  "fds": "fd=5 -> 0x2_0400_0000",
                  "mm": "alloc 物理块",
                  "loopSteps": [
                    "1. ALLOC -> xa_store",
                    "2. FastDDS 传 PA 后退出"
                  ],
                  "color": 165063
                },
                {
                  "id": "Proc_B",
                  "tid": "pid 3102 (读)",
                  "fds": "等待 LookupByPhys",
                  "mm": "skip /dev/dma_heap/*",
                  "loopSteps": [
                    "1. open 10:126",
                    "2. Lookup 得 new_fd"
                  ],
                  "color": 14251782
                }
              ],
              "krefHolders": [
                {
                  "id": "Proc_A_fd5",
                  "role": "pid 3101 已退出 (-1)",
                  "active": false
                },
                {
                  "id": "Proc_B_fd",
                  "role": "pid 3102 fd=7 保活 (kref=1)",
                  "active": true
                },
                {
                  "id": "PA_XArray",
                  "role": "索引仍在池中",
                  "active": true
                }
              ]
            },
            {
              "resourceName": "CrossProc_Backing (4MB)",
              "resourceMode": "kref_shared",
              "ipcMode": "fastdds",
              "processes": [
                {
                  "id": "Proc_A",
                  "tid": "pid 3101 (写)",
                  "fds": "fd=5 -> 0x2_0400_0000",
                  "mm": "alloc 物理块",
                  "loopSteps": [
                    "1. ALLOC -> xa_store",
                    "2. FastDDS 传 PA 后退出"
                  ],
                  "color": 165063
                },
                {
                  "id": "Proc_B",
                  "tid": "pid 3102 (读)",
                  "fds": "等待 LookupByPhys",
                  "mm": "skip /dev/dma_heap/*",
                  "loopSteps": [
                    "1. open 10:126",
                    "2. Lookup 得 new_fd"
                  ],
                  "color": 14251782
                }
              ],
              "krefHolders": [
                {
                  "id": "Proc_A_fd5",
                  "role": "closed",
                  "active": false
                },
                {
                  "id": "Proc_B_fd",
                  "role": "close(7) kref=0 Free!",
                  "active": false
                },
                {
                  "id": "PA_XArray",
                  "role": "xa_erase 已清除",
                  "active": false
                }
              ]
            }
          ]
        },
        {
          "id": "st5",
          "stepNo": "06",
          "role": "[L5] 3D Shell 双进程 /proc/*/fd",
          "modelId": "T16",
          "paramsByBeat": [
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (10:126)",
              "badge": "ProcA kref=1",
              "dev": [
                "250:1 ...-cacheable",
                "10:126 carveout-lookup"
              ],
              "sys": [
                "+ buffers/5 [4194304]"
              ],
              "proc": [
                "+ 3101/fd/5 -> dmabuf [4MB]"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (10:126)",
              "badge": "+ProcB 10:126",
              "dev": [
                "+ 10:126 carveout-lookup"
              ],
              "sys": [
                "~ misc/carveout-lookup"
              ],
              "proc": [
                "+ 3102/fd/4 -> 10:126"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (10:126)",
              "badge": "+ProcB fd/7 kref=2",
              "dev": [
                "~ 10:126 [PA hit]"
              ],
              "sys": [
                "~ buffers/5 [kref=2]"
              ],
              "proc": [
                "3101/fd/5 [4MB]",
                "+ 3102/fd/7 -> 同4MB"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (10:126)",
              "badge": "~ProcA退 kref=1",
              "dev": [
                "250:1 [backing alive]"
              ],
              "sys": [
                "~ buffers/5 [kref=1]"
              ],
              "proc": [
                "- 3101/fd/5 [exited]",
                "+ 3102/fd/7 [alive]"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 实时节点 (10:126)",
              "badge": "-kref=0 归零",
              "dev": [
                "- 10:126 [erased]"
              ],
              "sys": [
                "- dmabuf/buffers/5"
              ],
              "proc": [
                "- 3102/fd/4,7 [closed]"
              ]
            }
          ]
        }
      ],
      "beats": [
        {
          "title": "B1 · Proc A 分配并经 FastDDS 只传 64 位物理地址",
          "short": "Proc A alloc 后，carveout_phys_map 把 paddr>>12 登记进内核 XArray",
          "activeStations": [
            "st0",
            "st3",
            "st5"
          ],
          "completedStations": [],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st3",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            }
          ],
          "focusStation": "overview",
          "shell": {
            "badge": "ProcA 独占 kref=1",
            "diffKind": "add",
            "dev": [
              "/dev/dma_heap/carveout-heap-cacheable (250:1)",
              "/dev/carveout-lookup (10:126)"
            ],
            "sys": [
              "/sys/class/misc/carveout-lookup/dev (10:126)",
              "+ /sys/kernel/dmabuf/buffers/5/size (4194304)"
            ],
            "proc": [
              "+ /proc/3101/fd/5 -> anon_inode:dmabuf [4194304 B 0x2_0400_0000 kref=1]",
              "/proc/3102/fd/0 -> /dev/pts/4 (no dma fd)"
            ]
          },
          "logic": "跨进程困境: Linux 下不同进程 `fd` 数字不互通。`Proc A` 通过 `FastDDS` 只发送 `0x2_0400_0000` 这 8 个字节物理地址。",
          "heroStations": [
            "st0",
            "st3",
            "st5"
          ]
        },
        {
          "title": "B2 · Proc B 跳过 dma_heap 直开 /dev/carveout-lookup",
          "short": "T19: BufferAllocator.cpp:236 打开 misc 10:126，不占一字节 DDR",
          "activeStations": [
            "st0",
            "st1",
            "st2",
            "st5"
          ],
          "completedStations": [],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st2",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st1",
              "to": "st2",
              "label": "IOC_LOOKUP(PA)",
              "color": 16498468
            }
          ],
          "focusStation": "st1",
          "shell": {
            "badge": "+ProcB open(10:126)",
            "diffKind": "add",
            "dev": [
              "+ /dev/carveout-lookup (10:126 open by pid 3102)"
            ],
            "sys": [
              "~ /sys/class/misc/carveout-lookup/dev (10:126 active)"
            ],
            "proc": [
              "/proc/3101/fd/5 -> anon_inode:dmabuf [4194304 B]",
              "+ /proc/3102/fd/4 -> /dev/carveout-lookup (misc 10:126)",
              "/proc/dma_buf/heapinfo/carveout-heap-cacheable (4194304 B, 1 obj)"
            ]
          },
          "logic": "跳过分配门户 (`T19`): `LookupByPhys` 压根不碰 `/dev/dma_heap/*`，直接打开字符设备 `/dev/carveout-lookup` 传入物理地址请求反查。",
          "heroStations": [
            "st1",
            "st2",
            "st5"
          ]
        },
        {
          "title": "B3 · XArray 精准命中既有 backing，kref 涨至 2",
          "short": "T22 carveout_phys_map 反查成功，T20 生成同属性新 fd=7",
          "activeStations": [
            "st0",
            "st2",
            "st3",
            "st4",
            "st5"
          ],
          "completedStations": [
            "st1"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st4",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st2",
              "to": "st3",
              "label": "xa_load(0x204000)",
              "color": 1096065
            },
            {
              "from": "st3",
              "to": "st4",
              "label": "导出同属性 fd=7 (kref=2)",
              "color": 1096065
            }
          ],
          "focusStation": "st3",
          "shell": {
            "badge": "+ProcB fd/7 kref=2",
            "diffKind": "add",
            "dev": [
              "~ /dev/carveout-lookup (PA 0x2_0400_0000 -> same backing)"
            ],
            "sys": [
              "~ /sys/kernel/dmabuf/buffers/5/size (4194304 kref=2)"
            ],
            "proc": [
              "/proc/3101/fd/5 -> anon_inode:dmabuf [4194304 B]",
              "+ /proc/3102/fd/7 -> anon_inode:dmabuf [4194304 B @ 0x2_0400_0000]",
              "~ /proc/dma_buf/bufinfo/04194304 [kref=2 pid3101+pid3102]"
            ]
          },
          "logic": "基数树秒查 (`T22 + T20`): 内核通过 `paddr >> 12` 击中 `carveout_phys_map` 叶子，继承完全相同的 `cacheable` 属性并做 `kref++`，`Proc B` 瞬间拿到自己的 `fd=7`！",
          "heroStations": [
            "st3",
            "st4",
            "st5"
          ]
        },
        {
          "title": "B4 · Proc A 先退出 close(fd5)，DDR 纹丝不动",
          "short": "T20 kref 2 -> 1：因 Proc B 仍握 fd7，物理内存不释放不踩空",
          "activeStations": [
            "st0",
            "st2",
            "st4",
            "st5"
          ],
          "completedStations": [
            "st1",
            "st3"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st4",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st2",
              "to": "st4",
              "label": "ProcA 退出 -> kref=1 护航",
              "color": 16498468
            }
          ],
          "focusStation": "st4",
          "shell": {
            "badge": "~ProcA 退 kref=1 保活",
            "diffKind": "mod",
            "dev": [
              "/dev/dma_heap/carveout-heap-cacheable (backing alive)"
            ],
            "sys": [
              "~ /sys/kernel/dmabuf/buffers/5/size (4194304 kref=1)"
            ],
            "proc": [
              "- /proc/3101/fd/5 -> [exited/closed]",
              "+ /proc/3102/fd/7 -> anon_inode:dmabuf [alive @ 0x2_0400_0000]",
              "/proc/dma_buf/heapinfo/carveout-heap-cacheable (4194304 B, 1 obj)"
            ]
          },
          "logic": "抗崩溃保活 (`T20`): 原进程 `Proc A` 哪怕先退出，`kref` 从 2 降成 1；接收者 `Proc B` 手中的 `fd=7` 依然稳妥保护该 4MB 物理页不被挪作他用。",
          "heroStations": [
            "st0",
            "st4",
            "st5"
          ]
        },
        {
          "title": "B5 · Proc B 最后 close(fd7)，XArray 擦除 + 释放",
          "short": "kref 归零: 擦除 carveout_phys_map 节点并归还 4MB DDR",
          "activeStations": [
            "st0",
            "st2",
            "st3",
            "st4",
            "st5"
          ],
          "completedStations": [
            "st1"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st4",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st4",
              "to": "st2",
              "label": "ProcB close(fd7) kref=0",
              "color": 16007006
            },
            {
              "from": "st2",
              "to": "st3",
              "label": "xa_erase + gen_pool_free",
              "color": 16007006
            }
          ],
          "focusStation": "overview",
          "shell": {
            "badge": "-kref=0 归零释放",
            "diffKind": "del",
            "dev": [
              "- /dev/carveout-lookup (4MB XArray slot erased)"
            ],
            "sys": [
              "- /sys/kernel/dmabuf/buffers/5"
            ],
            "proc": [
              "- /proc/3102/fd/4 -> [closed]",
              "- /proc/3102/fd/7 -> [closed]",
              "- /proc/dma_buf/heapinfo/carveout-heap-cacheable (0 / 4294963200 B, 0 objs)"
            ]
          },
          "logic": "真正全灭释放: 只有最后持有者 `Proc B` 也 `close(7)`，`T22` 擦除 `carveout_phys_map` 索引记录并最终释放物理内存。",
          "heroStations": [
            "st0",
            "st4",
            "st5"
          ]
        }
      ]
    },
    "s6_contrast": {
      "id": "s6_contrast",
      "tabLabel": "S6 · 为什么不用 system/cma",
      "sched": "高32位 0x2 硬件锁与 4GB 连续性实证",
      "summary": {
        "who": "全仓 12 业务包 vs system (250:2) & linux,cma (250:3)",
        "openNode": "仅 250:0/1 与 10:126 有生产调用；后两者生产=0",
        "allocSize": "Carveout=4GB连续(0x2_) vs CMA=128MB(0x0_) vs system=散页",
        "releaseWhen": "对比硬件寻址域为何强制所有驱动统一合流到 Carveout"
      },
      "driverBigLogic": [
        "1. 硬件位数约束 (T17): EA6530 媒体与 NPU IP 高32位锁定 0x2，CMA(0x0) 无法直接互访。",
        "2. 物理连续与容积 (T09+T21): 4GB gen_pool 容纳多路 4K/AI；system 零散页无固定高32位区间。",
        "3. 全仓盘点闭环 (T25+T16): 源码实证 100% 业务均汇流到 Carveout 双门户。"
      ],
      "callers": [
        "dts -> carveout @ 0x2_0000_1000 (4GB-4KB)",
        "dts -> linux,cma @ 0x0_7000_0000 (128MB)",
        "packages/ grep -> 0 prod callers for system/cma"
      ],
      "ddrChunks": [
        {
          "id": "c_real",
          "startFrac": 0.05,
          "widthFrac": 0.72,
          "color": 1096065,
          "label": "EA6530 生产级唯一大池: Carveout 4GB (0x2_0000_1000)",
          "paddr": "0x2_0000_1000",
          "activeFromBeat": 0,
          "freedAtBeat": 99
        }
      ],
      "stations": [
        {
          "id": "st0",
          "stepNo": "01",
          "role": "[L1->L4] 全仓选型收敛 & 硬件约束树",
          "modelId": "T01",
          "baseParams": {
            "activeStep": 0,
            "headerLabel": "S6 [L1->L4] 全仓选型收敛 & 硬件约束树",
            "steps": [
              {
                "lbl": "t=0 [L1] packages/* 全仓 12 业务包静态审计",
                "depth": 0,
                "codeLine": "libdec24 / libenc24 / pipeline / cv / sys / vo",
                "vars": {
                  "total_pkgs": "12",
                  "cma_calls": "0",
                  "sys_calls": "0"
                }
              },
              {
                "lbl": "t=1 [L2] DTS reserved-memory 物理边界检查",
                "depth": 1,
                "codeLine": "tps-ea6530-*.dts: carveout=0x2_0000_1000 (4GB)",
                "vars": {
                  "carveout_hi32": "0x2 (匹配IP)",
                  "cma": "0x0_7000_0000 128M"
                }
              },
              {
                "lbl": "t=2 [L3] /dev/dma_heap 4个次设备实装分流",
                "depth": 2,
                "codeLine": "250:0 (uncached) | 250:1 (cached) | 250:2,3(0调用)",
                "vars": {
                  "live_minors": "0, 1",
                  "idle_minors": "2, 3"
                }
              },
              {
                "lbl": "t=3 [L4] carveout gen_pool vs CMA/System 散页",
                "depth": 3,
                "codeLine": "contiguous 4GB gen_pool vs sg_table scatter pages",
                "vars": {
                  "iommu": "无完整IOMMU兜底",
                  "need": "连续+0x2_"
                }
              },
              {
                "lbl": "t=4 [L5] 全栈生产流量 100% 汇入 Carveout",
                "depth": 4,
                "codeLine": "HW-only -> 250:0 | CPU+HW -> 250:1 | PA -> 10:126",
                "vars": {
                  "prod_pool": "4GB-4KB 唯一基座"
                }
              }
            ],
            "arcs": [
              {
                "from": 4,
                "to": 2,
                "label": "100% 汇入 250:0/1"
              }
            ]
          },
          "paramsByBeat": [
            {
              "headerLabel": "S6 [L1->L4] 全仓选型收敛 & 硬件约束树",
              "steps": [
                {
                  "lbl": "t=0 [L1] packages/* 全仓 12 业务包静态审计",
                  "depth": 0,
                  "codeLine": "libdec24 / libenc24 / pipeline / cv / sys / vo",
                  "vars": {
                    "total_pkgs": "12",
                    "cma_calls": "0",
                    "sys_calls": "0"
                  }
                },
                {
                  "lbl": "t=1 [L2] DTS reserved-memory 物理边界检查",
                  "depth": 1,
                  "codeLine": "tps-ea6530-*.dts: carveout=0x2_0000_1000 (4GB)",
                  "vars": {
                    "carveout_hi32": "0x2 (匹配IP)",
                    "cma": "0x0_7000_0000 128M"
                  }
                },
                {
                  "lbl": "t=2 [L3] /dev/dma_heap 4个次设备实装分流",
                  "depth": 2,
                  "codeLine": "250:0 (uncached) | 250:1 (cached) | 250:2,3(0调用)",
                  "vars": {
                    "live_minors": "0, 1",
                    "idle_minors": "2, 3"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout gen_pool vs CMA/System 散页",
                  "depth": 3,
                  "codeLine": "contiguous 4GB gen_pool vs sg_table scatter pages",
                  "vars": {
                    "iommu": "无完整IOMMU兜底",
                    "need": "连续+0x2_"
                  }
                },
                {
                  "lbl": "t=4 [L5] 全栈生产流量 100% 汇入 Carveout",
                  "depth": 4,
                  "codeLine": "HW-only -> 250:0 | CPU+HW -> 250:1 | PA -> 10:126",
                  "vars": {
                    "prod_pool": "4GB-4KB 唯一基座"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 2,
                  "label": "100% 汇入 250:0/1"
                }
              ],
              "activeStep": 0
            },
            {
              "headerLabel": "S6 [L1->L4] 全仓选型收敛 & 硬件约束树",
              "steps": [
                {
                  "lbl": "t=0 [L1] packages/* 全仓 12 业务包静态审计",
                  "depth": 0,
                  "codeLine": "libdec24 / libenc24 / pipeline / cv / sys / vo",
                  "vars": {
                    "total_pkgs": "12",
                    "cma_calls": "0",
                    "sys_calls": "0"
                  }
                },
                {
                  "lbl": "t=1 [L2] DTS reserved-memory 物理边界检查",
                  "depth": 1,
                  "codeLine": "tps-ea6530-*.dts: carveout=0x2_0000_1000 (4GB)",
                  "vars": {
                    "carveout_hi32": "0x2 (匹配IP)",
                    "cma": "0x0_7000_0000 128M"
                  }
                },
                {
                  "lbl": "t=2 [L3] /dev/dma_heap 4个次设备实装分流",
                  "depth": 2,
                  "codeLine": "250:0 (uncached) | 250:1 (cached) | 250:2,3(0调用)",
                  "vars": {
                    "live_minors": "0, 1",
                    "idle_minors": "2, 3"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout gen_pool vs CMA/System 散页",
                  "depth": 3,
                  "codeLine": "contiguous 4GB gen_pool vs sg_table scatter pages",
                  "vars": {
                    "iommu": "无完整IOMMU兜底",
                    "need": "连续+0x2_"
                  }
                },
                {
                  "lbl": "t=4 [L5] 全栈生产流量 100% 汇入 Carveout",
                  "depth": 4,
                  "codeLine": "HW-only -> 250:0 | CPU+HW -> 250:1 | PA -> 10:126",
                  "vars": {
                    "prod_pool": "4GB-4KB 唯一基座"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 2,
                  "label": "100% 汇入 250:0/1"
                }
              ],
              "activeStep": 2
            },
            {
              "headerLabel": "S6 [L1->L4] 全仓选型收敛 & 硬件约束树",
              "steps": [
                {
                  "lbl": "t=0 [L1] packages/* 全仓 12 业务包静态审计",
                  "depth": 0,
                  "codeLine": "libdec24 / libenc24 / pipeline / cv / sys / vo",
                  "vars": {
                    "total_pkgs": "12",
                    "cma_calls": "0",
                    "sys_calls": "0"
                  }
                },
                {
                  "lbl": "t=1 [L2] DTS reserved-memory 物理边界检查",
                  "depth": 1,
                  "codeLine": "tps-ea6530-*.dts: carveout=0x2_0000_1000 (4GB)",
                  "vars": {
                    "carveout_hi32": "0x2 (匹配IP)",
                    "cma": "0x0_7000_0000 128M"
                  }
                },
                {
                  "lbl": "t=2 [L3] /dev/dma_heap 4个次设备实装分流",
                  "depth": 2,
                  "codeLine": "250:0 (uncached) | 250:1 (cached) | 250:2,3(0调用)",
                  "vars": {
                    "live_minors": "0, 1",
                    "idle_minors": "2, 3"
                  }
                },
                {
                  "lbl": "t=3 [L4] carveout gen_pool vs CMA/System 散页",
                  "depth": 3,
                  "codeLine": "contiguous 4GB gen_pool vs sg_table scatter pages",
                  "vars": {
                    "iommu": "无完整IOMMU兜底",
                    "need": "连续+0x2_"
                  }
                },
                {
                  "lbl": "t=4 [L5] 全栈生产流量 100% 汇入 Carveout",
                  "depth": 4,
                  "codeLine": "HW-only -> 250:0 | CPU+HW -> 250:1 | PA -> 10:126",
                  "vars": {
                    "prod_pool": "4GB-4KB 唯一基座"
                  }
                }
              ],
              "arcs": [
                {
                  "from": 4,
                  "to": 2,
                  "label": "100% 汇入 250:0/1"
                }
              ],
              "activeStep": 4
            }
          ]
        },
        {
          "id": "st1",
          "stepNo": "02",
          "role": "[L2] DTS 与硬件约束瀑布",
          "modelId": "T17",
          "paramsByBeat": [
            {
              "layers": [
                {
                  "title": "Layer 0 [Linux System Heap]",
                  "kv": "buddy 零散非连续页 sg_table",
                  "c": 4674921,
                  "edge": 9741240,
                  "targetIdx": 3
                },
                {
                  "title": "Layer 1 [linux,cma 区域]",
                  "kv": "仅 128MB @ 0x0_7000_0000",
                  "c": 14251782,
                  "edge": 16638023,
                  "targetIdx": 2
                },
                {
                  "title": "Layer 2 [EA6530 IP 位宽限制]",
                  "kv": "全编解码/NPU 共享高32位 0x2",
                  "c": 8141549,
                  "edge": 12891645,
                  "targetIdx": 1
                },
                {
                  "title": "Layer 3 [实装生产堆 ★]",
                  "kv": "Carveout 4GB @ 0x2_0000_1000",
                  "c": 366185,
                  "edge": 7268279,
                  "targetIdx": 0
                }
              ],
              "resolved": [
                {
                  "k": "高32位寄存器",
                  "v": "必须 0x2",
                  "src": "HW IP",
                  "old": "cma=0x0"
                },
                {
                  "k": "可用物理空间",
                  "v": "4GB-4KB",
                  "src": "carveout",
                  "old": "cma=128MB"
                },
                {
                  "k": "连续性要求",
                  "v": "物理大块连续",
                  "src": "gen_pool",
                  "old": "system零散"
                }
              ]
            },
            {
              "layers": [
                {
                  "title": "Layer 0 [Linux System Heap]",
                  "kv": "buddy 零散非连续页 sg_table",
                  "c": 4674921,
                  "edge": 9741240,
                  "targetIdx": 3
                },
                {
                  "title": "Layer 1 [linux,cma 区域]",
                  "kv": "仅 128MB @ 0x0_7000_0000",
                  "c": 14251782,
                  "edge": 16638023,
                  "targetIdx": 2
                },
                {
                  "title": "Layer 2 [EA6530 IP 位宽限制]",
                  "kv": "全编解码/NPU 共享高32位 0x2",
                  "c": 8141549,
                  "edge": 12891645,
                  "targetIdx": 1
                },
                {
                  "title": "Layer 3 [实装生产堆 ★]",
                  "kv": "Carveout 4GB @ 0x2_0000_1000",
                  "c": 366185,
                  "edge": 7268279,
                  "targetIdx": 0
                }
              ],
              "resolved": [
                {
                  "k": "高32位寄存器",
                  "v": "必须 0x2",
                  "src": "HW IP",
                  "old": "cma=0x0"
                },
                {
                  "k": "可用物理空间",
                  "v": "4GB-4KB",
                  "src": "carveout",
                  "old": "cma=128MB"
                },
                {
                  "k": "连续性要求",
                  "v": "物理大块连续",
                  "src": "gen_pool",
                  "old": "system零散"
                }
              ]
            },
            {
              "layers": [
                {
                  "title": "Layer 0 [Linux System Heap]",
                  "kv": "buddy 零散非连续页 sg_table",
                  "c": 4674921,
                  "edge": 9741240,
                  "targetIdx": 3
                },
                {
                  "title": "Layer 1 [linux,cma 区域]",
                  "kv": "仅 128MB @ 0x0_7000_0000",
                  "c": 14251782,
                  "edge": 16638023,
                  "targetIdx": 2
                },
                {
                  "title": "Layer 2 [EA6530 IP 位宽限制]",
                  "kv": "全编解码/NPU 共享高32位 0x2",
                  "c": 8141549,
                  "edge": 12891645,
                  "targetIdx": 1
                },
                {
                  "title": "Layer 3 [实装生产堆 ★]",
                  "kv": "Carveout 4GB @ 0x2_0000_1000",
                  "c": 366185,
                  "edge": 7268279,
                  "targetIdx": 0
                }
              ],
              "resolved": [
                {
                  "k": "高32位寄存器",
                  "v": "必须 0x2",
                  "src": "HW IP",
                  "old": "cma=0x0"
                },
                {
                  "k": "可用物理空间",
                  "v": "4GB-4KB",
                  "src": "carveout",
                  "old": "cma=128MB"
                },
                {
                  "k": "连续性要求",
                  "v": "物理大块连续",
                  "src": "gen_pool",
                  "old": "system零散"
                }
              ]
            }
          ]
        },
        {
          "id": "st2",
          "stepNo": "03",
          "role": "[L3] 4个 /dev 门户路由",
          "modelId": "T19",
          "paramsByBeat": [
            {
              "zones": [
                {
                  "id": "U",
                  "title": "全仓库 12 个业务包",
                  "sub": "libdec24/jenc/yolo/vo/sys",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "A",
                  "title": "250:0/1 carveout*",
                  "sub": "高32位 0x2 · 全部命中",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "B",
                  "title": "250:2/3 system & cma",
                  "sub": "生产包调用数 = 0",
                  "color": 4674921,
                  "edge": 9741240
                }
              ],
              "crossings": [
                {
                  "step": "生产主流量 -> 250:0/1",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "carveout-heap*",
                  "y": 1.7,
                  "col": 3462041
                },
                {
                  "step": "system / linux,cma (0 调用)",
                  "fromZone": 0,
                  "toZone": 2,
                  "portal": "仅默认占位节点",
                  "y": -1.7,
                  "col": 6583435
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "全仓库 12 个业务包",
                  "sub": "libdec24/jenc/yolo/vo/sys",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "A",
                  "title": "250:0/1 carveout*",
                  "sub": "高32位 0x2 · 全部命中",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "B",
                  "title": "250:2/3 system & cma",
                  "sub": "生产包调用数 = 0",
                  "color": 4674921,
                  "edge": 9741240
                }
              ],
              "crossings": [
                {
                  "step": "生产主流量 -> 250:0/1",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "carveout-heap*",
                  "y": 1.7,
                  "col": 3462041
                },
                {
                  "step": "system / linux,cma (0 调用)",
                  "fromZone": 0,
                  "toZone": 2,
                  "portal": "仅默认占位节点",
                  "y": -1.7,
                  "col": 6583435
                }
              ]
            },
            {
              "zones": [
                {
                  "id": "U",
                  "title": "全仓库 12 个业务包",
                  "sub": "libdec24/jenc/yolo/vo/sys",
                  "color": 165063,
                  "edge": 8246268
                },
                {
                  "id": "A",
                  "title": "250:0/1 carveout*",
                  "sub": "高32位 0x2 · 全部命中",
                  "color": 366185,
                  "edge": 7268279
                },
                {
                  "id": "B",
                  "title": "250:2/3 system & cma",
                  "sub": "生产包调用数 = 0",
                  "color": 4674921,
                  "edge": 9741240
                }
              ],
              "crossings": [
                {
                  "step": "生产主流量 -> 250:0/1",
                  "fromZone": 0,
                  "toZone": 1,
                  "portal": "carveout-heap*",
                  "y": 1.7,
                  "col": 3462041
                },
                {
                  "step": "system / linux,cma (0 调用)",
                  "fromZone": 0,
                  "toZone": 2,
                  "portal": "仅默认占位节点",
                  "y": -1.7,
                  "col": 6583435
                }
              ]
            }
          ]
        },
        {
          "id": "st3",
          "stepNo": "04",
          "role": "[L4] 连续 Carveout vs CMA/Sys",
          "modelId": "T09",
          "paramsByBeat": [
            {
              "segments": [
                {
                  "id": "Carve_A",
                  "label": "Carveout 连续实心块 (4GB @ 0x2_...)",
                  "sizeRatio": 4.5,
                  "contiguous": true
                },
                {
                  "id": "CMA",
                  "label": "linux,cma 仅 128MB (0x0_7000_0000)",
                  "sizeRatio": 1.5,
                  "contiguous": false
                },
                {
                  "id": "Sys",
                  "label": "system 零散非连续页 (无连续PA)",
                  "sizeRatio": 3,
                  "contiguous": false
                }
              ],
              "scatterPages": [
                1,
                0,
                1,
                0,
                0,
                1,
                0,
                1
              ]
            },
            {
              "segments": [
                {
                  "id": "Carve_A",
                  "label": "Carveout 连续实心块 (4GB @ 0x2_...)",
                  "sizeRatio": 4.5,
                  "contiguous": true
                },
                {
                  "id": "CMA",
                  "label": "linux,cma 仅 128MB (0x0_7000_0000)",
                  "sizeRatio": 1.5,
                  "contiguous": false
                },
                {
                  "id": "Sys",
                  "label": "system 零散非连续页 (无连续PA)",
                  "sizeRatio": 3,
                  "contiguous": false
                }
              ],
              "scatterPages": [
                1,
                0,
                1,
                0,
                0,
                1,
                0,
                1
              ]
            },
            {
              "segments": [
                {
                  "id": "Carve_A",
                  "label": "Carveout 连续实心块 (4GB @ 0x2_...)",
                  "sizeRatio": 4.5,
                  "contiguous": true
                },
                {
                  "id": "CMA",
                  "label": "linux,cma 仅 128MB (0x0_7000_0000)",
                  "sizeRatio": 1.5,
                  "contiguous": false
                },
                {
                  "id": "Sys",
                  "label": "system 零散非连续页 (无连续PA)",
                  "sizeRatio": 3,
                  "contiguous": false
                }
              ],
              "scatterPages": [
                1,
                0,
                1,
                0,
                0,
                1,
                0,
                1
              ]
            }
          ]
        },
        {
          "id": "st4",
          "stepNo": "05",
          "role": "[L4] 高32位 0x2 4GB 池",
          "modelId": "T21",
          "paramsByBeat": [
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 6,
              "showCacheSync": false
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 10,
              "showCacheSync": true
            },
            {
              "gridRows": 5,
              "gridCols": 5,
              "baseAddr": 4096,
              "rowStrideBytes": 2097152,
              "bitmapBits": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              "allocStart": 0,
              "allocCount": 6,
              "showCacheSync": false
            }
          ]
        },
        {
          "id": "st5",
          "stepNo": "06",
          "role": "[L5] 3D Shell 全节点对齐清单",
          "modelId": "T16",
          "paramsByBeat": [
            {
              "useHtmlShellOverlay": false,
              "title": "OS 对比 (/dev/dma_heap/)",
              "badge": "4节点实装对照",
              "dev": [
                "+ 250:0 carveout-heap",
                "+ 250:1 ...-cacheable",
                "250:2 system (idle)",
                "250:3 linux,cma (idle)"
              ],
              "sys": [
                "dt/reserved/carveout-heap"
              ],
              "proc": [
                "heapinfo [system/cma=0]"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 对比 (/dev/dma_heap/)",
              "badge": "4节点实装对照",
              "dev": [
                "+ 250:0 carveout-heap",
                "+ 250:1 ...-cacheable",
                "250:2 system (idle)",
                "250:3 linux,cma (idle)"
              ],
              "sys": [
                "dt/reserved/carveout-heap"
              ],
              "proc": [
                "heapinfo [system/cma=0]"
              ]
            },
            {
              "useHtmlShellOverlay": false,
              "title": "OS 对比 (/dev/dma_heap/)",
              "badge": "4节点实装对照",
              "dev": [
                "+ 250:0 carveout-heap",
                "+ 250:1 ...-cacheable",
                "250:2 system (idle)",
                "250:3 linux,cma (idle)"
              ],
              "sys": [
                "dt/reserved/carveout-heap"
              ],
              "proc": [
                "heapinfo [system/cma=0]"
              ]
            }
          ]
        }
      ],
      "beats": [
        {
          "title": "B1 · 查看 /dev/dma_heap 下 4 个共存节点",
          "short": "板载 DTS 同时暴露了 4 个节点，但只有前两个承受全部生产业务",
          "activeStations": [
            "st0",
            "st1",
            "st2",
            "st5"
          ],
          "completedStations": [],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st2",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st1",
              "to": "st2",
              "label": "对比 4 个设备节点约束",
              "color": 3718648
            }
          ],
          "focusStation": "overview",
          "shell": {
            "badge": "4节点拓扑盘点",
            "diffKind": "idle",
            "dev": [
              "+ /dev/dma_heap/carveout-heap (250:0 @ 0x2_0000_1000 4GB)",
              "+ /dev/dma_heap/carveout-heap-cacheable (250:1 @ 0x2_0000_1000 cached)",
              "/dev/dma_heap/system (250:2 sg_table 0 calls)",
              "/dev/dma_heap/linux,cma (250:3 0x0_7000_0000 0 calls)",
              "+ /dev/carveout-lookup (10:126 PA lookup)"
            ],
            "sys": [
              "/sys/class/dma_heap/carveout-heap/dev (250:0)",
              "/sys/class/dma_heap/carveout-heap-cacheable/dev (250:1)"
            ],
            "proc": [
              "/proc/devices/250_dma_heap",
              "/proc/misc/126_carveout-lookup",
              "/proc/dma_buf/heapinfo/system (0 objs)",
              "/proc/dma_buf/heapinfo/linux,cma (0 objs)"
            ]
          },
          "logic": "全局对比起手: 板端 `/dev/dma_heap/` 里明明注册了 4 个设备节点，为什么代码搜遍全仓找不到一条生产流水线去打开 `system` 或 `linux,cma`？",
          "heroStations": [
            "st0",
            "st2",
            "st5"
          ]
        },
        {
          "title": "B2 · 为什么不用 system 与 linux,cma？(高维原因)",
          "short": "T17 层级 + T09 物理页对比揭示答案: 硬件高32位 0x2 + 4GB 连续容积",
          "activeStations": [
            "st0",
            "st1",
            "st3",
            "st4"
          ],
          "completedStations": [
            "st2"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st3",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            },
            {
              "from": "st1",
              "to": "st3",
              "label": "硬件要求连续+高32位0x2",
              "color": 16498468
            },
            {
              "from": "st3",
              "to": "st4",
              "label": "Carveout 唯一满足",
              "color": 1096065
            }
          ],
          "focusStation": "st2",
          "shell": {
            "badge": "~DTS 物理边界对照",
            "diffKind": "mod",
            "dev": [
              "+ /dev/dma_heap/carveout-heap (0x0000_0002_0000_1000..0x0000_0002_ffff_ffff 4GB-4KB)",
              "- /dev/dma_heap/linux,cma (0x0_7000_0000 128MB < pool need)",
              "- /dev/dma_heap/system (non-contiguous sg_table)"
            ],
            "sys": [
              "+ /sys/firmware/devicetree/base/reserved-memory/carveout-heap/reg (0x2_0000_1000)",
              "/sys/firmware/devicetree/base/reserved-memory/linux,cma/reg (0x0_7000_0000)"
            ],
            "proc": [
              "~ /proc/iomem/carveout-heap (0x2_0000_1000..0x2_ffff_ffff)"
            ]
          },
          "logic": "本质解谜 (`T17 + T09`): EA6530 媒体与 NPU IP 寄存器共享高位地址段 `0x2` 且要求连续大块物理帧；`linux,cma` 在低 4GB 且区区 `128MB`、`system` 是零散碎页，两者自然退居冷板凳。",
          "heroStations": [
            "st1",
            "st3",
            "st4"
          ]
        },
        {
          "title": "B3 · 全项目 12 包实装汇流验收总结",
          "short": "T25 + T16 打印完整节点分流地图，作为架构方法论闭环",
          "activeStations": [
            "st0",
            "st2",
            "st5"
          ],
          "completedStations": [
            "st1",
            "st3",
            "st4"
          ],
          "activeEdges": [
            {
              "from": "st0",
              "to": "st2",
              "label": "[L1->L2/3] 调用下传",
              "color": 3718648
            }
          ],
          "focusStation": "overview",
          "shell": {
            "badge": "全仓分流定型",
            "diffKind": "add",
            "dev": [
              "+ /dev/dma_heap/carveout-heap (250:0 uncached: libdec24/taco-sys)",
              "+ /dev/dma_heap/carveout-heap-cacheable (250:1 cached: JENC/YOLO/CV/VO)",
              "+ /dev/carveout-lookup (10:126 cross-proc PA->fd)"
            ],
            "sys": [
              "/sys/class/dma_heap/carveout-heap/dev (250:0 LIVE)",
              "/sys/class/dma_heap/carveout-heap-cacheable/dev (250:1 LIVE)"
            ],
            "proc": [
              "/proc/dma_buf/heapinfo/system (0 objs)",
              "/proc/dma_buf/heapinfo/linux,cma (0 objs)"
            ]
          },
          "logic": "全域架构闭环: 从最上层 12 个业务包需求出发，收束至 3 个真实字符入口 (`250:0`, `250:1`, `10:126`) 与同一块 4GB 物理池。",
          "heroStations": [
            "st0",
            "st2",
            "st5"
          ]
        }
      ]
    }
  }
};

  // Enrich each scenario & beat with repo-verified C struct chains (PROJECT_STRUCT_DB),
  // exact kernel function keys (TAB7_FUNC_SOURCES), and verified userspace C/C++ snippets.
  const BEAT_ENRICHMENTS = {
    s0_fullstack: [
      {
        structIds: ['dma_heap_allocation_data', 'dma_heap'],
        funcKey: 'dma_heap_c:dma_heap_open',
        userspaceRef: 'packages/libdmabufheap/BufferAllocator.cpp:92-108',
        userspaceCode: 'struct dma_heap_allocation_data heap_data{\n  .len = len, .fd_flags = O_RDWR | O_CLOEXEC\n};\nauto ret = TEMP_FAILURE_RETRY(ioctl(fd, DMA_HEAP_IOCTL_ALLOC, &heap_data));',
        kv: {
          'struct dma_heap_allocation_data.len': 'PAGE_ALIGN(len) = 4,718,592 (4.5 MB)',
          'struct dma_heap_allocation_data.fd_flags': 'O_RDWR | O_CLOEXEC (0x80002)',
          'struct dma_heap->name': '"carveout-heap-cacheable" (minor=1)',
          'L1->L2 入口': 'DmabufHeapAlloc(alloc, heap, size)'
        }
      },
      {
        structIds: ['file', 'cdev', 'dma_heap'],
        funcKey: 'char_dev_c:chrdev_open',
        userspaceRef: 'packages/libdmabufheap/BufferAllocator.cpp:122-130',
        userspaceCode: 'int dma_buf_heap_fd = OpenDmabufHeap(heap_name);\nreturn DmabufAlloc(heap_name, len, dma_buf_heap_fd);',
        kv: {
          'file->f_op (open前->后)': 'def_chr_fops -> &dma_heap_fops',
          'inode->i_rdev': 'MKDEV(250, 1) -> iminor=1',
          'file->private_data': 'xa_load(&dma_heap_minors, 1) -> heap*',
          'cdev.owner / ops': 'THIS_MODULE / &dma_heap_fops'
        }
      },
      {
        structIds: ['carveout_heap_priv', 'gen_pool', 'gen_pool_chunk'],
        funcKey: 'carveout_heap_c:carveout_heap_do_allocate',
        userspaceRef: 'drivers/dma-buf/dma-heap.c:214-237 -> carveout_heap.c:529',
        userspaceCode: 'dma_heap_ioctl(filp, DMA_HEAP_IOCTL_ALLOC, arg)\n -> dma_heap_buffer_alloc_internal()\n -> carveout_heap_do_allocate(heap, len, fd_flags)',
        kv: {
          'carveout_heap_priv.pool': 'struct gen_pool* (min_alloc_order=12, 4KB/bit)',
          'gen_pool_chunk.start_addr': '0x0000_0002_0000_1000',
          'gen_pool_chunk.end_addr': '0x0000_0002_ffff_ffff (4GB - 4KB)',
          'dma_heap_ops->allocate': '&carveout_heap_cacheable_allocate'
        }
      },
      {
        structIds: ['carveout_heap_backing', 'carveout_heap_view', 'dma_buf'],
        funcKey: 'dma_buf_c:dma_buf_fd',
        userspaceRef: 'packages/libdmabufheap/BufferAllocator.cpp:118-120',
        userspaceCode: 'int ret = ioctl(dmabuf_fd, DMA_BUF_IOCTL_PHYS, &phys_addr);\nioctl(dmabuf_fd, DMA_BUF_SET_NAME_B, "vdec_dpb_pp");',
        kv: {
          'backing->paddr': '0x0000_0002_0040_0000 (连续物理基址)',
          'backing->refcount': 'kref = 1 (初始 view 持有)',
          'dma_buf->file': 'anon_inode:dmabuf (fd=5)',
          'dma_buf->size': '4,718,592 B (1152 个连续 4KB 页)'
        }
      },
      {
        structIds: ['dma_buf', 'carveout_heap_backing', 'kref'],
        funcKey: 'carveout_heap_c:carveout_heap_dma_buf_release',
        userspaceRef: 'dma-heap-guide/DMA_HEAP_源码调研报告:74-75 (DmaBuffer::reset)',
        userspaceCode: 'munmap(vaddr, size);\nclose(dmabuf_fd); // file->f_count -> 0 -> dma_buf_release()',
        kv: {
          'file->f_count': '1 -> 0 (fput -> dma_buf_file_release)',
          'backing->refcount': 'kref_put -> 0 -> carveout_heap_backing_release()',
          'gen_pool_free()': 'bits[n..m] 清除回 0 (4GB 池归位)',
          '/proc/dma_buf/bufinfo': '0 objs (零泄漏闭环)'
        }
      }
    ],
    s1_vdec: [
      {
        structIds: ['dma_heap_allocation_data', 'carveout_heap_priv'],
        funcKey: 'dma_heap_c:dma_heap_ioctl',
        userspaceRef: 'packages/libdec24/software/ta_api/taco_vdec_chn_api.c:78,355',
        userspaceCode: 'DWLMallocBlock(client->dwl, DEFAULT_STREAM_BUFFER_SIZE, &mem); // 250:0\nDWLMallocBlockCacheable(client->dwl, info.next_buf_size, &mem); // 250:1',
        kv: {
          '码流缓冲 250:0': 'carveout-heap (uncached) 1~32MB',
          'DPB+PP 输出 250:1': 'carveout-heap-cacheable ~4.5MB/帧',
          'dwl->allocator': 'BufferAllocator* (持有两个 heap fd)',
          'ext_buffers[i].mem_type': 'DWL_MEM_TYPE_DPB'
        }
      },
      {
        structIds: ['file', 'dma_heap', 'dma_heap_allocation_data'],
        funcKey: 'dma_heap_c:dma_heap_open',
        userspaceRef: 'packages/libdec24/software/linux/dwl/dwl_linux.c:896',
        userspaceCode: 'int dmabuf_fd = DmabufHeapAlloc(dec_dwl->allocator, heap_name, info->size);\n// heap_name = cached ? "carveout-heap-cacheable" : "carveout-heap";',
        kv: {
          'fd=3 (/dev/dma_heap/carveout-heap)': 'private_data = xa_load(250, 0)',
          'fd=4 (/dev/dma_heap/carveout-heap-cacheable)': 'private_data = xa_load(250, 1)',
          'dma_heap_fops.unlocked_ioctl': '&dma_heap_ioctl (共用 1 份函数表)'
        }
      },
      {
        structIds: ['carveout_heap_priv', 'gen_pool', 'carveout_heap_backing'],
        funcKey: 'carveout_heap_c:carveout_heap_cacheable_allocate',
        userspaceRef: 'drivers/dma-buf/heaps/carveout_heap.c:545',
        userspaceCode: 'addr = gen_pool_alloc(priv->pool, size);\nbacking->paddr = addr;\nbacking->cacheable = cacheable;',
        kv: {
          '码流 phys_addr': '0x0000_0002_0000_1000 (1MB, cacheable=0)',
          '帧输出 phys_addr': '0x0000_0002_0010_1000 (4.5MB, cacheable=1)',
          'fd 安装结果': 'fd=5 (stream), fd=6 (DPB+PP)'
        }
      },
      {
        structIds: ['carveout_heap_view', 'carveout_heap_backing', 'dma_buf'],
        funcKey: 'carveout_heap_c:carveout_heap_create_subfds',
        userspaceRef: 'packages/libdec24/software/ta_api/taco_vdec_chn_api.c:1591-1610',
        userspaceCode: 'return DmabufHeapCreateSubBufferPair(\n  taco_vdec_client[chn]->dwl, parent_fd,\n  offset0, size0, offset1, size1, info0, info1);',
        kv: {
          'parent_view (fd=6)': 'offset=0, size=4.5MB, kref->backing=1',
          'subfd PP0 (fd=7)': 'offset=0, size=3.1MB, parent=backing*',
          'subfd PP1 (fd=8)': 'offset=0x30_0000, size=1.4MB, kref=3',
          '零拷贝优势': '0 额外 DDR 占用; kref_get(&backing->refcount) x2'
        }
      },
      {
        structIds: ['carveout_heap_backing', 'dma_buf', 'kref'],
        funcKey: 'carveout_heap_c:carveout_heap_backing_release',
        userspaceRef: 'drivers/dma-buf/heaps/carveout_heap.c:112,449',
        userspaceCode: 'DWLFreeBlock(client->dwl, &mem); // munmap + close(fd5,6,7,8)\n// 只有当 kref 3->2->1->0 时才真正 gen_pool_free',
        kv: {
          'fd=5 关闭': '1MB uncached backing kref 1->0 立即归池',
          'fd=6,7,8 逐一关闭': 'backing kref 3->2->1->0 全部归池',
          'gen_pool_free': '0x2_0000_1000..0x2_0058_1000 位图清 0'
        }
      }
    ],
    s2_jenc: [
      {
        structIds: ['dma_heap_allocation_data', 'dma_heap'],
        funcKey: 'dma_heap_c:dma_heap_ioctl_allocate',
        userspaceRef: 'packages/libenc24/source/jpeg/taco_jenc_interface.c:217-218',
        userspaceCode: 'g_dma_pool = DmabufHeapCreateMemPool(g_jpeg_dma_allocator,\n  EWL_DMA_HEAP_NAME, g_pool_block_size, g_pool_block_count);',
        kv: {
          'EWL_DMA_HEAP_NAME': '"carveout-heap-cacheable" (250:1)',
          '预分配 Ring Cap': '16 slots × 4MB = 64MB',
          '高频抓拍痛点': '30-60fps 逐帧 ioctl 会触发频繁缺页/alloc'
        }
      },
      {
        structIds: ['carveout_heap_priv', 'gen_pool', 'carveout_heap_backing'],
        funcKey: 'genalloc_c:gen_pool_alloc_algo_owner',
        userspaceRef: 'packages/libdmabufheap/BufferAllocator.cpp:132-160',
        userspaceCode: 'for (size_t i = 0; i < count; ++i)\n  ring_[i] = allocator.Alloc("carveout-heap-cacheable", 4<<20);',
        kv: {
          'ring_[0..15]': 'fd=10..25 全部提前 dma_heap_alloc 完成',
          '物理 DDR 锁定': '64MB 连续区一次性标 1，生命周期贯穿池存活期'
        }
      },
      {
        structIds: ['dma_buf', 'file', 'dma_heap_allocation_data'],
        funcKey: 'carveout_heap_c:carveout_heap_dma_buf_begin_cpu_access',
        userspaceRef: 'packages/libenc24/source/jpeg/taco_jenc_interface.c:702,720',
        userspaceCode: 'fd = DmabufHeapMemPoolPop(g_dma_pool);\n// ... 硬件编码完成 ...\nDmabufHeapMemPoolPush(g_dma_pool, fd);',
        kv: {
          '单帧 Pop()': 'sem_wait(&items_) O(1) 取环槽，0 次 ioctl',
          'DMA_BUF_IOCTL_PHYS': '只读一次复用物理地址送 VPU/JPEG',
          '单帧 Push()': '写回 ring_[head%16]，DDR 零释放'
        }
      },
      {
        structIds: ['carveout_heap_backing', 'carveout_heap_view', 'dma_heap_allocation_data'],
        funcKey: 'carveout_heap_c:carveout_heap_do_allocate',
        userspaceRef: 'packages/libenc24/source/jpeg/taco_jenc_interface.c:708',
        userspaceCode: 'if (config->input_size > g_pool_block_size)\n  fd = DmabufHeapAlloc(g_jpeg_dma_allocator, EWL_DMA_HEAP_NAME, size);',
        kv: {
          '大帧分支 (>4MB)': '临时走 DmabufHeapAlloc 独占分配 (如 8MB)',
          '释放差异': '不 Push 回池，编完直接 close(fd) 即刻归还 gen_pool'
        }
      },
      {
        structIds: ['dma_buf', 'kref', 'gen_pool'],
        funcKey: 'carveout_heap_c:carveout_heap_dma_buf_release',
        userspaceRef: 'packages/libdmabufheap/BufferAllocator.cpp:338-346',
        userspaceCode: 'DmabufHeapDestroyMemPool(g_dma_pool);\n// for (int fd : ring_) if (fd >= 0) close(fd);',
        kv: {
          '销毁 16 槽位': '16 个 fd 逐个 close() -> backing kref=0',
          'gen_pool_free': '64MB 预分配区整段归还 carveout 物理池'
        }
      }
    ],
    s3_ai_cv: [
      {
        structIds: ['dma_heap_allocation_data', 'dma_heap'],
        funcKey: 'dma_heap_c:dma_heap_buffer_alloc_internal',
        userspaceRef: 'packages/ta-opencv/modules/core/src/hal.cpp:175-184',
        userspaceCode: 'BufferAllocator* allocator = CreateDmabufHeapBufferAllocator();\nallocation->fd = DmabufHeapAlloc(allocator, "carveout-heap-cacheable", size);',
        kv: {
          'hal.cpp / YOLO': '640x640 NV12 = 614,400 B (~600KB)',
          'heap 选择': 'carveout-heap-cacheable (CPU/NPU 共享视图)'
        }
      },
      {
        structIds: ['file', 'carveout_heap_backing', 'dma_buf'],
        funcKey: 'carveout_heap_c:carveout_heap_get_phys_addr',
        userspaceRef: 'packages/ta-opencv/modules/core/src/hal.cpp:186-205',
        userspaceCode: 'DmabufHeapGetPhysAddr(allocator, allocation->fd, &phys, &psize);\nFreeDmabufHeapBufferAllocator(allocator); // 拿完 dmabuf_fd 即关 heap fd!\nmapping = mmap(NULL, size, PROT_READ|PROT_WRITE, MAP_SHARED, fd, 0);',
        kv: {
          '生命周期解耦': 'allocator close 掉 /dev/dma_heap fd 3，完全不影响 fd=4 存活',
          'mmap 映射': 'MAP_SHARED 映射至进程虚拟地址空间'
        }
      },
      {
        structIds: ['carveout_heap_attachment', 'sg_table', 'dma_buf'],
        funcKey: 'carveout_heap_c:carveout_heap_map_dma_buf',
        userspaceRef: 'packages/taco-pipeline/lib/elements/ai/yolo11_detection_element.cpp:2076',
        userspaceCode: 'ai::DmaBufferHandle dmaHandle = ai::DmaBufferHandle::allocate(\n  inputWidth_ * inputHeight_ * 3 / 2, "carveout-heap-cacheable");\nDmabufHeapCpuSyncEnd(alloc, fd, kSyncWrite); // flush D-cache to DDR',
        kv: {
          'CPU 写后动作': 'DMA_BUF_IOCTL_SYNC(END|WRITE) 刷穿 Cache 到 DDR',
          'NPU VIP9000 输入': '直接使用 64-bit physical_address Y/UV 零拷贝推理'
        }
      },
      {
        structIds: ['dma_buf_attachment', 'dma_resv', 'dma_fence'],
        funcKey: 'carveout_heap_c:carveout_heap_dma_buf_begin_cpu_access',
        userspaceRef: 'drivers/dma-buf/heaps/carveout_heap.c:300-317',
        userspaceCode: 'DmabufHeapCpuSyncStart(allocator, fd, kSyncRead);\n// Invalid D-cache 保证读到 NPU 最新回写输出',
        kv: {
          '硬件执行后': 'DMA_BUF_SYNC_START | DMA_BUF_SYNC_READ',
          'CPU 读校验': '读回 NPU tensor 结果并释放映射'
        }
      },
      {
        structIds: ['dma_buf', 'kref', 'gen_pool'],
        funcKey: 'carveout_heap_c:carveout_heap_dma_buf_release',
        userspaceRef: 'packages/ta-opencv/modules/core/src/hal.cpp:220',
        userspaceCode: '~DmaBufferHandle() { if (mapping) munmap(...); if (fd >= 0) close(fd); }',
        kv: {
          'RAII 析构': '作用域退出自动 munmap + close(fd)',
          'gen_pool_free': '600KB 位图瞬间归零释放'
        }
      }
    ],
    s4_sys_vo: [
      {
        structIds: ['dma_heap_allocation_data', 'dma_heap', 'carveout_heap_priv'],
        funcKey: 'dma_heap_c:dma_heap_buffer_alloc',
        userspaceRef: 'packages/taco-sys/src/taco_sys_api.c:58,272-286',
        userspaceCode: 'taco_blk_t taco_sys_get_block(pool, blk_size, zone_name) {\n  int fd = dmabuf_alloc(blk_size, &phys_addr, NULL);\n  return (taco_blk_t)fd;\n}',
        kv: {
          'taco-sys 统一分配器': 'taco_blk_t 句柄本质即为 dmabuf fd',
          'VO 双缓冲规格': '16.59MB × 2 (Front[0] / Front[1])'
        }
      },
      {
        structIds: ['dma_buf', 'file', 'carveout_heap_backing'],
        funcKey: 'carveout_heap_c:carveout_heap_export_view',
        userspaceRef: 'packages/taco-sys/src/taco_sys_api.c:212-231',
        userspaceCode: 'int fd = DmabufHeapAlloc(GetStaticAllocator(), "carveout-heap", size);\nDmabufHeapGetPhysAddr(GetStaticAllocator(), fd, &pa, &pl);\nDmabufSetName(GetStaticAllocator(), fd, name_buf);',
        kv: {
          'DMA_BUF_SET_NAME_B': '写入 dma_buf->name 方便 /proc/dma_buf/bufinfo 溯源',
          'fd_cache 链表': 'taco-sys 在用户态哈希/链表记账所有活跃 block fd'
        }
      },
      {
        structIds: ['dma_buf_attachment', 'carveout_heap_backing', 'dma_buf'],
        funcKey: 'carveout_heap_c:carveout_heap_attach',
        userspaceRef: 'packages/components/source/vendor/taco/display/TacoProDisplayDevice.cpp:166-173',
        userspaceCode: 'struct tpsfb_dma_info dma_info;\ndma_info.ovl_idx = 0;\ndma_info.phys_addr = frame.buffer->getPhysicalAddress();\nioctl(fb_fd, FB_IOCTL_SET_DMA_INFO, &dma_info);',
        kv: {
          'FB_IOCTL_SET_DMA_INFO': '将 Front[0] 物理基址写入 DSS 显示控制器寄存器',
          'Zero-Copy Scanout': '硬件直接 DMA 扫描 carveout 连续物理帧'
        }
      },
      {
        structIds: ['carveout_heap_view', 'dma_resv', 'dma_fence'],
        funcKey: 'carveout_heap_c:carveout_heap_get_phys_addr',
        userspaceRef: 'packages/components/source/vendor/taco/display/TacoProDisplayDevice.cpp:196-215',
        userspaceCode: 'var_info.yoffset = 0;\nioctl(fd, FBIOPAN_DISPLAY, &var_info);\nioctl(fd, FBIO_WAITFORVSYNC, &zero);',
        kv: {
          'FBIOPAN_DISPLAY': 'VSync 消隐期无撕裂翻页 Front[0] <-> Front[1]',
          '双缓冲延迟': '单帧扫描与下帧渲染并行'
        }
      },
      {
        structIds: ['dma_buf', 'kref', 'list_head'],
        funcKey: 'carveout_heap_c:carveout_heap_dma_buf_release',
        userspaceRef: 'packages/taco-sys/src/taco_sys_api.c:265-317',
        userspaceCode: 'taco_s32 taco_sys_release_block(taco_blk_t block) {\n  remove_fd_cache((int)block);\n  close((int)block);\n}',
        kv: {
          'taco_sys_exit()': '按 PID/全局表兜底回收所有未显式 release 的 block fd',
          '零残留': 'munmap + close 使 kref 归零释放 DDR'
        }
      }
    ],
    s5_lookup: [
      {
        structIds: ['carveout_heap_backing', 'xarray', 'carveout_heap_view'],
        funcKey: 'carveout_heap_c:carveout_heap_phys_map_add',
        userspaceRef: 'drivers/dma-buf/heaps/carveout_heap.c:66-94',
        userspaceCode: 'xa_store(&carveout_phys_map, backing->paddr >> PAGE_SHIFT, backing, GFP_KERNEL);\n// 跨进程 FastDDS 仅通过 UDP/SHM 发送 64 位 phys_addr',
        kv: {
          'Proc A fd=5': '分配 0x0000_0002_0400_0000 并注册 pfn->backing XArray',
          'IPC 载荷大小': '仅 8 字节 u64 物理地址 (0 像素拷贝)'
        }
      },
      {
        structIds: ['carveout_lookup_phys_data', 'miscdevice', 'file'],
        funcKey: 'carveout_heap_c:carveout_lookup_ioctl',
        userspaceRef: 'packages/libdmabufheap/BufferAllocator.cpp:241-262',
        userspaceCode: 'int lookup_fd = open("/dev/carveout-lookup", O_RDWR);\nstruct carveout_lookup_phys_data data{ .phys = phys, .len = len, .fd = -1 };\nint ret = TEMP_FAILURE_RETRY(ioctl(lookup_fd, CARVEOUT_HEAP_IOCTL_LOOKUP_BY_PHYS, &data));',
        kv: {
          '/dev/carveout-lookup': 'miscdevice (major=10, minor=126)',
          '查找入参 data.phys': '0x0000_0002_0400_0000 (PFN=0x204000)',
          'flags 校验': '强制对齐 cacheable 一致性，防 RISC-V 异常'
        }
      },
      {
        structIds: ['xarray', 'xa_node', 'carveout_heap_backing'],
        funcKey: 'carveout_heap_c:carveout_heap_export_view',
        userspaceRef: 'drivers/dma-buf/heaps/carveout_heap.c:740-778',
        userspaceCode: 'backing = xa_load(&carveout_phys_map, phys >> PAGE_SHIFT);\nkref_get(&backing->refcount);\nview = carveout_heap_export_view(backing, offset, len); // fd=7 in Proc B',
        kv: {
          'XArray 查找': 'O(log_64 N) 位切片直达同一个 backing*',
          'backing->refcount': '1 -> 2 (Proc A fd5 + Proc B fd7 共持 1 块 DDR)',
          'Proc B fd': '独立新 file# (fd=7) 映射同一 backing'
        }
      },
      {
        structIds: ['carveout_heap_backing', 'dma_buf', 'kref'],
        funcKey: 'carveout_heap_c:carveout_heap_backing_put',
        userspaceRef: 'drivers/dma-buf/heaps/carveout_heap.c:117-125',
        userspaceCode: '// Proc A 调用 close(fd5):\nkref_put(&backing->refcount, carveout_heap_backing_release); // 2 -> 1 (非0!)',
        kv: {
          'Proc A 退出后': 'fd5 销毁，但 backing->refcount=1 保护 DDR 不被破坏',
          'Proc B 状态': '仍正常读取/推理，零悬空指针风险'
        }
      },
      {
        structIds: ['kref', 'carveout_heap_backing', 'xarray'],
        funcKey: 'carveout_heap_c:carveout_heap_phys_map_del',
        userspaceRef: 'drivers/dma-buf/heaps/carveout_heap.c:94,112',
        userspaceCode: 'carveout_heap_phys_map_del(backing); // xa_erase(pfn)\ngen_pool_free(backing->priv->pool, backing->paddr, backing->size);',
        kv: {
          'Proc B 最后关闭 fd7': 'refcount 1 -> 0 触发 carveout_heap_backing_release',
          'XArray 清理': 'xa_erase 删除反查条目，gen_pool 物理块安全释放'
        }
      }
    ],
    s6_contrast: [
      {
        structIds: ['dma_heap', 'char_device_struct', 'cdev'],
        funcKey: 'dma_heap_c:dma_heap_add',
        userspaceRef: 'linux/drivers/dma-buf/dma-heap.c:302 & heaps/Kconfig',
        userspaceCode: '// 系统同时挂载 4 个字符设备节点：\n// 250:0 /dev/dma_heap/carveout-heap\n// 250:1 /dev/dma_heap/carveout-heap-cacheable\n// 250:2 /dev/dma_heap/system\n// 250:3 /dev/dma_heap/linux,cma',
        kv: {
          'carveout-heap (250:0/1)': '高 32 位 0x2_0000_1000.. (4GB-4KB 专用连续池)',
          'system (250:2)': 'Buddy System 散页拼凑，无连续大物理块',
          'linux,cma (250:3)': '低 4GB 仅 128MB，分配慢且带页迁移不确定性'
        }
      },
      {
        structIds: ['gen_pool', 'gen_pool_chunk', 'system_heap_buffer'],
        funcKey: 'system_heap_c:system_heap_allocate',
        userspaceRef: 'linux/drivers/dma-buf/heaps/system_heap.c:334-418 vs carveout_heap.c:131',
        userspaceCode: '// system_heap 循环按 order 8/4/0 凑散页 (sg_table 多段非连续)\n// carveout_heap 单次 gen_pool_alloc 位图直出整段连续 PA (0x2_...)',
        kv: {
          'EA6530 NPU/VPU 硬件约束': 'IP DMA 引擎要求高地址 0x2 连续物理总线地址',
          'gen_pool vs CMA/Buddy': '微秒级确定性位图扫描，无 OOM 与碎片迁移抖动'
        }
      },
      {
        structIds: ['dma_heap', 'carveout_heap_priv', 'cma_heap_buffer'],
        funcKey: 'cma_heap_c:cma_heap_allocate',
        userspaceRef: 'packages/libdmabufheap/README.md:101-106',
        userspaceCode: '// 实测结论：全仓 12 个业务包 100% 路由至 carveout-heap(-cacheable)\n// system 与 linux,cma 零业务引用 (/proc/dma_buf/heapinfo 均为 0 objs)',
        kv: {
          '全仓 12 包实装统计': 'carveout: 100% | system: 0 | linux,cma: 0',
          '设计总结': '预留大块 DDR + gen_pool + XArray 反查 + kref 共享'
        }
      }
    ]
  };

  Object.entries(BEAT_ENRICHMENTS).forEach(([sk, arr]) => {
    const sc = window.DMA_HEAP_SCENARIOS_DATA.scenarios[sk];
    if (!sc || !Array.isArray(sc.beats)) return;
    arr.forEach((en, bi) => {
      if (!sc.beats[bi]) return;
      sc.beats[bi].structIds = en.structIds;
      sc.beats[bi].funcKey = en.funcKey;
      sc.beats[bi].userspaceRef = en.userspaceRef;
      sc.beats[bi].userspaceCode = en.userspaceCode;
      sc.beats[bi].kv = en.kv;
    });
  });
})();
