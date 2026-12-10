// AUTO-REBUILT from /tmp/libenc24_callgraph.json AST + verified packages/libenc24 sources (v41)
window.TAB7_PURE_DIR_HEADERS = ['/dev/', '/dev/hx280/', '/sys/class/hx280/', '/proc/umap/', '/proc/umap/venc/'];
window.TAB7_WORKBENCH_FILES = [
  {
    "id": "taco_common_c",
    "path": "source/common/taco-common.c",
    "shortName": "taco-common.c",
    "obj": "taco-common.o",
    "isKernel": false,
    "prov": "added",
    "summary": "【TACO新增 · Tier-1 统一编码入口 (8 AST函数)】FFmpeg (tamediacodec_enc / jpegenc) 与 libmm/tacocv (ta_cv_jpeg_enc) 实证唯一调用层：统一路由 H.264 / JPEG。",
    "defaultChainId": "ch_ta_create",
    "outline": [
      {
        "fn": "create_jpeg_encoder",
        "funcKey": "taco_common_c:create_jpeg_encoder",
        "line": 7,
        "chainId": "ch_ta_create",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "create_h264_encoder",
        "funcKey": "taco_common_c:create_h264_encoder",
        "line": 24,
        "chainId": "ch_ta_create",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "ta_venc_create",
        "funcKey": "taco_common_c:ta_venc_create",
        "line": 92,
        "chainId": "ch_ta_create",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "ta_venc_set_speed",
        "funcKey": "taco_common_c:ta_venc_set_speed",
        "line": 124,
        "chainId": "ch_ta_runtime",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "ta_venc_encode",
        "funcKey": "taco_common_c:ta_venc_encode",
        "line": 134,
        "chainId": "ch_ta_runtime",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "ta_venc_get_stream",
        "funcKey": "taco_common_c:ta_venc_get_stream",
        "line": 230,
        "chainId": "ch_ta_runtime",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "ta_venc_release_stream",
        "funcKey": "taco_common_c:ta_venc_release_stream",
        "line": 298,
        "chainId": "ch_ta_runtime",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "ta_venc_destroy",
        "funcKey": "taco_common_c:ta_venc_destroy",
        "line": 326,
        "chainId": "ch_ta_runtime",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      }
    ],
    "chains": {
      "ch_ta_create": {
        "id": "ch_ta_create",
        "title": "ta_venc_create → AST条件分发 create_h264_encoder / create_jpeg_encoder → taco_venc/jenc_create",
        "mounts": [
          "struct",
          "genpool",
          "xarray",
          "list",
          "shell"
        ],
        "mountNames": [
          "StructTower3D",
          "GenPoolMemory3D",
          "XArrayDispatchRack3D",
          "LinkedList1DStrip3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(Userspace实证)",
          "headLabel": "H:FFmpeg / tacocv",
          "summary": "tamediacodec_enc.c / tamediacodec_jpegenc.c / ta_cv_jpeg_enc.c → libenc24.so (ta_venc_*)",
          "triggerSteps": [
            {
              "lbl": "U1: ffmpeg h264_ta/jpeg_ta",
              "depth": 0,
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212",
              "desc": "FFmpeg 编码适配器按 codec 类型打开硬件编码器。"
            },
            {
              "lbl": "U2: tacocv ta_cv_jpeg_enc",
              "depth": 1,
              "loc": "packages/libmm/tacocv/src/ta_cv_jpeg_enc.c:62,172",
              "desc": "libmm/tacocv 同调 Unified Tier-1 ta_venc_* API 进入 libenc24.so。"
            }
          ],
          "libs": [
            {
              "shortName": "libavcodec.so\n(tamediacodec)",
              "badge": "libavcodec.so (FFmpeg TA)",
              "kind": "so",
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212",
              "desc": "TA FFmpeg 硬件编码适配层（h264_ta / jpeg_ta），唯一调 libenc24 Tier-1 ta_venc_* 接口。"
            },
            {
              "shortName": "libtacocv.so\n(ta_cv_jpeg_enc)",
              "badge": "libtacocv.so",
              "kind": "so",
              "loc": "packages/libmm/tacocv/src/ta_cv_jpeg_enc.c:62,172",
              "desc": "计算机视觉图像处理库，JPEG 抓拍/裁剪编码路径调用 ta_venc_create/encode/destroy。"
            },
            {
              "shortName": "libenc24.so\n(ta_venc/H1)",
              "badge": "libenc24.so",
              "kind": "bridge",
              "loc": "packages/libenc24/CMakeLists.txt:69 · linux_reference/Makefile:248",
              "desc": "硬件视频编码动态库：提供 Tier-1 (ta_venc_*)、Tier-2 (taco_venc/jenc)、H1 SDK 与 EWL 用户态驱动层。"
            }
          ],
          "targetLabel": "libenc24.so :: ta_venc_*"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "ta_venc_create",
            "funcKey": "taco_common_c:ta_venc_create",
            "line": "source/common/taco-common.c:92",
            "params": [
              {
                "name": "handle",
                "type": "TaVencHandle*",
                "val": "live(handle)",
                "note": "C 原生签名形参: TaVencHandle* handle"
              },
              {
                "name": "config",
                "type": "TaVencConfig*",
                "val": "w=1920,h=1080,fps=30",
                "note": "编码器入参配置",
                "structId": "TaVencConfig"
              }
            ]
          },
          {
            "fn": "create_h264_encoder",
            "funcKey": "taco_common_c:create_h264_encoder",
            "line": "source/common/taco-common.c:24",
            "params": [
              {
                "name": "ctx",
                "type": "TaVencContext*",
                "val": "0x7ffe_10a0",
                "note": "Tier-1 上下文 (type=H264|JPEG)",
                "structId": "TaVencContext"
              },
              {
                "name": "config",
                "type": "TaVencConfig*",
                "val": "w=1920,h=1080,fps=30",
                "note": "编码器入参配置",
                "structId": "TaVencConfig"
              }
            ]
          },
          {
            "fn": "create_jpeg_encoder",
            "funcKey": "taco_common_c:create_jpeg_encoder",
            "line": "source/common/taco-common.c:7",
            "params": [
              {
                "name": "ctx",
                "type": "TaVencContext*",
                "val": "0x7ffe_10a0",
                "note": "Tier-1 上下文 (type=H264|JPEG)",
                "structId": "TaVencContext"
              },
              {
                "name": "config",
                "type": "TaVencConfig*",
                "val": "w=1920,h=1080,fps=30",
                "note": "编码器入参配置",
                "structId": "TaVencConfig"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "AST call"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct",
            "label": "AST call"
          }
        ],
        "beats": [
          {
            "label": "1/3 分配Ctx并按type分发",
            "funcKey": "taco_common_c:ta_venc_create",
            "func": "ta_venc_create",
            "file": "source/common/taco-common.c",
            "sig": "int ta_venc_create(TaVencHandle* handle, TaVencConfig* config)",
            "activeNodeIdx": 0,
            "hl": [
              92,
              96,
              105,
              108
            ],
            "note": "calloc/malloc(sizeof(TaVencContext)) 按 type=H264|JPEG 路由进 create_h264_encoder 或 create_jpeg_encoder。",
            "modelState": {
              "structs": [
                {
                  "structId": "TaVencContext",
                  "highlightFields": [
                    "type",
                    "config",
                    "internal_handle"
                  ],
                  "overrides": {
                    "type": "TA_VENC_TYPE_H264 | JPEG",
                    "config": "&ta_venc_config"
                  },
                  "runtimeDeps": {
                    "config": {
                      "structId": "TaVencConfig",
                      "badge": "编码配置",
                      "highlightFields": [
                        "width",
                        "height",
                        "fps",
                        "bitrate"
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "struct",
              "shell"
            ],
            "focusBay": "struct"
          },
          {
            "label": "2/3 H264配置→taco_venc_create",
            "funcKey": "taco_common_c:create_h264_encoder",
            "func": "create_h264_encoder",
            "file": "source/common/taco-common.c",
            "sig": "static int create_h264_encoder(TaVencContext* ctx, TaVencConfig* config)",
            "activeNodeIdx": 1,
            "hl": [
              24,
              29,
              81
            ],
            "note": "实测 AST 子调用：组装 TacoVencParam → 调 taco_venc_create() 占 channel 槽并 EWLInit。",
            "modelState": {
              "list": {
                "listName": "channels[128]",
                "nodes": [
                  "ch0:1080p",
                  "ch1:free"
                ],
                "litIdx": 0,
                "locked": true,
                "kref": 1,
                "hdrLabel": "定长静态槽 channels[128]",
                "headLabel": "H:chn",
                "lockLabel": "pthread_mutex 互斥保护",
                "loc": "source/h264/taco_venc_api.c:46,65"
              },
              "structs": [
                {
                  "structId": "channel_t",
                  "highlightFields": [
                    "chnId",
                    "attr",
                    "encoder",
                    "status"
                  ],
                  "overrides": {
                    "chnId": "0",
                    "status": "TACO_VENC_CHN_CREATED"
                  },
                  "runtimeDeps": {
                    "attr": {
                      "structId": "TacoVencParam",
                      "badge": "通道属性",
                      "highlightFields": [
                        "pixFormat",
                        "encConfig",
                        "rcConfig"
                      ]
                    },
                    "encoder": {
                      "structId": "h264_encoder_t",
                      "badge": "H264 实例",
                      "highlightFields": [
                        "inst",
                        "deviceId",
                        "initialized"
                      ],
                      "runtimeDeps": {
                        "inst": {
                          "structId": "h264Instance_s",
                          "badge": "内核实例",
                          "highlightFields": [
                            "encStatus",
                            "asic",
                            "preProcess"
                          ]
                        }
                      }
                    }
                  }
                }
              ],
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "struct",
              "list",
              "shell"
            ],
            "focusBay": "struct"
          },
          {
            "label": "3/3 JPEG分支→taco_jenc_create",
            "funcKey": "taco_common_c:create_jpeg_encoder",
            "func": "create_jpeg_encoder",
            "file": "source/common/taco-common.c",
            "sig": "static int create_jpeg_encoder(TaVencContext* ctx, TaVencConfig* config)",
            "activeNodeIdx": 2,
            "hl": [
              7,
              13
            ],
            "note": "实测 AST 子调用：组装 jpeg_config_t → 调 taco_jenc_create() 挂载 64MB (16×4MB) 共享 g_dma_pool。",
            "modelState": {
              "genpool": {
                "mode": "dmabuf_pool",
                "lit": "chunk",
                "litIdx": -1,
                "headIdx": 0,
                "tailIdx": 0,
                "itemsSem": 16,
                "slotsSem": 0,
                "ringSlots": [
                  {
                    "idx": 0,
                    "fd": 20,
                    "state": "avail"
                  },
                  {
                    "idx": 1,
                    "fd": 21,
                    "state": "avail"
                  },
                  {
                    "idx": 2,
                    "fd": 22,
                    "state": "avail"
                  },
                  {
                    "idx": 3,
                    "fd": 23,
                    "state": "avail"
                  },
                  {
                    "idx": 4,
                    "fd": 24,
                    "state": "avail"
                  },
                  {
                    "idx": 5,
                    "fd": 25,
                    "state": "avail"
                  },
                  {
                    "idx": 6,
                    "fd": 26,
                    "state": "avail"
                  },
                  {
                    "idx": 7,
                    "fd": 27,
                    "state": "avail"
                  },
                  {
                    "idx": 8,
                    "fd": 28,
                    "state": "avail"
                  },
                  {
                    "idx": 9,
                    "fd": 29,
                    "state": "avail"
                  },
                  {
                    "idx": 10,
                    "fd": 30,
                    "state": "avail"
                  },
                  {
                    "idx": 11,
                    "fd": 31,
                    "state": "avail"
                  },
                  {
                    "idx": 12,
                    "fd": 32,
                    "state": "avail"
                  },
                  {
                    "idx": 13,
                    "fd": 33,
                    "state": "avail"
                  },
                  {
                    "idx": 14,
                    "fd": 34,
                    "state": "avail"
                  },
                  {
                    "idx": 15,
                    "fd": 35,
                    "state": "avail"
                  }
                ],
                "hdrLabel": "GenPoolMemory3D · DmabufHeapMemPool::ring_[16]",
                "panelTitle": "DmabufHeapMemPool::ring_[16] (16 × 4 MB carveout 环形 fd 队列)",
                "totalLabel": "64 MB (16×4MB)",
                "ringFootLabel": "DmabufHeapMemPool: 16 个独立 4MB carveout dma_buf fd 环形队列 (总计 64 MB)",
                "memStack": [
                  {
                    "edge": "top",
                    "range": "ring_[15] fd=35 [4 MB]",
                    "size": "4 MB",
                    "desc": "carveout-heap-cacheable 尾部环形槽",
                    "pill": "tail_"
                  },
                  {
                    "range": "ring_[1..14] fd=21..34",
                    "size": "56 MB",
                    "desc": "14 个常驻 cacheable dma_buf fd",
                    "pill": "in-pool"
                  },
                  {
                    "edge": "bot",
                    "range": "ring_[0] fd=20 [4 MB]",
                    "size": "4 MB",
                    "desc": "carveout-heap-cacheable 首号弹出槽",
                    "pill": "head_"
                  }
                ],
                "loc": "packages/libdmabufheap/BufferAllocator.cpp:132-179"
              },
              "structs": [
                {
                  "structId": "JpegEncPool",
                  "highlightFields": [
                    "count",
                    "instances[TACO_ENC_MAX_CORES]",
                    "initialized"
                  ],
                  "overrides": {
                    "count": "2 (venc0 + venc1)",
                    "initialized": "1 (双实例池就绪)"
                  },
                  "runtimeDeps": {
                    "instances[TACO_ENC_MAX_CORES]": {
                      "structId": "jpeg_handle_t",
                      "badge": "JPEG 句柄",
                      "highlightFields": [
                        "encoder",
                        "output_buffer",
                        "output_size"
                      ],
                      "runtimeDeps": {
                        "encoder": {
                          "structId": "jpegInstance_s",
                          "badge": "硬件引擎",
                          "highlightFields": [
                            "asic",
                            "output_dmabuf_fd",
                            "qLevel"
                          ]
                        }
                      }
                    }
                  }
                }
              ],
              "shell": {
                "dev": [
                  "+ /dev/dma_heap/carveout-heap-cacheable",
                  "/dev/hx2800 [c 249:0]"
                ],
                "proc": [
                  "+ /proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "+ /sys/kernel/dmabuf/buffers [16×4MB=64MB]"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "focusBay": "genpool"
          }
        ]
      },
      "ch_ta_runtime": {
        "id": "ch_ta_runtime",
        "title": "FFmpeg/tacocv 编码主循环：ta_venc_set_speed → encode(bpp校验) → get_stream → release_stream → destroy",
        "mounts": [
          "struct",
          "xarray",
          "anon",
          "shell"
        ],
        "mountNames": [
          "StructTower3D",
          "XArrayDispatchRack3D",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(Userspace实证)",
          "headLabel": "H:FFmpeg / tacocv",
          "summary": "tamediacodec_enc.c / tamediacodec_jpegenc.c / ta_cv_jpeg_enc.c → libenc24.so (ta_venc_*)",
          "triggerSteps": [
            {
              "lbl": "U1: ffmpeg h264_ta/jpeg_ta",
              "depth": 0,
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212",
              "desc": "FFmpeg 编码适配器按 codec 类型打开硬件编码器。"
            },
            {
              "lbl": "U2: tacocv ta_cv_jpeg_enc",
              "depth": 1,
              "loc": "packages/libmm/tacocv/src/ta_cv_jpeg_enc.c:62,172",
              "desc": "libmm/tacocv 同调 Unified Tier-1 ta_venc_* API 进入 libenc24.so。"
            }
          ],
          "libs": [
            {
              "shortName": "libavcodec.so\n(tamediacodec)",
              "badge": "libavcodec.so (FFmpeg TA)",
              "kind": "so",
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212",
              "desc": "TA FFmpeg 硬件编码适配层（h264_ta / jpeg_ta），唯一调 libenc24 Tier-1 ta_venc_* 接口。"
            },
            {
              "shortName": "libtacocv.so\n(ta_cv_jpeg_enc)",
              "badge": "libtacocv.so",
              "kind": "so",
              "loc": "packages/libmm/tacocv/src/ta_cv_jpeg_enc.c:62,172",
              "desc": "计算机视觉图像处理库，JPEG 抓拍/裁剪编码路径调用 ta_venc_create/encode/destroy。"
            },
            {
              "shortName": "libenc24.so\n(ta_venc/H1)",
              "badge": "libenc24.so",
              "kind": "bridge",
              "loc": "packages/libenc24/CMakeLists.txt:69 · linux_reference/Makefile:248",
              "desc": "硬件视频编码动态库：提供 Tier-1 (ta_venc_*)、Tier-2 (taco_venc/jenc)、H1 SDK 与 EWL 用户态驱动层。"
            }
          ],
          "targetLabel": "libenc24.so :: ta_venc_*"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "ta_venc_set_speed",
            "funcKey": "taco_common_c:ta_venc_set_speed",
            "line": "source/common/taco-common.c:124",
            "params": [
              {
                "name": "handle",
                "type": "TaVencHandle *",
                "val": "live(handle)",
                "note": "C 原生签名形参: TaVencHandle *handle"
              },
              {
                "name": "speed",
                "type": "TacoEncSpeed",
                "val": "live(speed)",
                "note": "C 原生签名形参: TacoEncSpeed speed"
              }
            ]
          },
          {
            "fn": "ta_venc_encode",
            "funcKey": "taco_common_c:ta_venc_encode",
            "line": "source/common/taco-common.c:134",
            "params": [
              {
                "name": "handle",
                "type": "TaVencHandle *",
                "val": "live(handle)",
                "note": "C 原生签名形参: TaVencHandle *handle"
              },
              {
                "name": "frame",
                "type": "TaVencFrame*",
                "val": "pts=33ms,stride[0]",
                "note": "输入 DMA-BUF/YUV 帧",
                "structId": "TaVencFrame"
              },
              {
                "name": "timeout_ms",
                "type": "uint32_t",
                "val": "live(timeout_ms)",
                "note": "C 原生签名形参: uint32_t timeout_ms"
              }
            ]
          },
          {
            "fn": "ta_venc_get_stream",
            "funcKey": "taco_common_c:ta_venc_get_stream",
            "line": "source/common/taco-common.c:230",
            "params": [
              {
                "name": "handle",
                "type": "TaVencHandle *",
                "val": "live(handle)",
                "note": "C 原生签名形参: TaVencHandle *handle"
              },
              {
                "name": "stream",
                "type": "TaVencStream*",
                "val": "sps+pps+idr",
                "note": "返回已编 NALU/JPEG 码流",
                "structId": "TaVencStream"
              },
              {
                "name": "timeout_ms",
                "type": "uint32_t",
                "val": "live(timeout_ms)",
                "note": "C 原生签名形参: uint32_t timeout_ms"
              }
            ]
          },
          {
            "fn": "ta_venc_release_stream",
            "funcKey": "taco_common_c:ta_venc_release_stream",
            "line": "source/common/taco-common.c:298",
            "params": [
              {
                "name": "handle",
                "type": "TaVencHandle *",
                "val": "live(handle)",
                "note": "C 原生签名形参: TaVencHandle *handle"
              },
              {
                "name": "stream",
                "type": "TaVencStream*",
                "val": "sps+pps+idr",
                "note": "返回已编 NALU/JPEG 码流",
                "structId": "TaVencStream"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "调用时序"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "调用时序"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "dispatch",
            "label": "调用时序"
          }
        ],
        "beats": [
          {
            "label": "1/4 设SpeedPreset(H264仅用)",
            "funcKey": "taco_common_c:ta_venc_set_speed",
            "func": "ta_venc_set_speed",
            "file": "source/common/taco-common.c",
            "sig": "int ta_venc_set_speed(TaVencHandle *handle, TacoEncSpeed speed)",
            "activeNodeIdx": 0,
            "hl": [
              124,
              131
            ],
            "note": "实测调 taco_venc_set_speed() 切换 FASTER/FASTEST 无需重建编码通道。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "structs": [
                {
                  "structId": "TaVencContext",
                  "highlightFields": [
                    "type",
                    "config"
                  ],
                  "overrides": {
                    "type": "TA_VENC_TYPE_H264"
                  },
                  "runtimeDeps": {
                    "config": {
                      "structId": "TaVencConfig",
                      "badge": "SpeedPreset",
                      "highlightFields": [
                        "fps",
                        "bitrate",
                        "gop"
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "struct",
              "xarray",
              "shell"
            ],
            "focusBay": "struct"
          },
          {
            "label": "2/4 JPEG stride%bpp校验 + 编码",
            "funcKey": "taco_common_c:ta_venc_encode",
            "func": "ta_venc_encode",
            "file": "source/common/taco-common.c",
            "sig": "int ta_venc_encode(TaVencHandle *handle, TaVencFrame* frame, uint32_t timeout_ms)",
            "activeNodeIdx": 1,
            "hl": [
              134,
              146,
              149,
              150
            ],
            "note": "AST 核实：JPEG 先核查 stride[0]%bpp==0 后调 taco_jenc_encode；H264 填 TacoVencFrame 调 taco_venc_encode。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "SYNC",
                "structId": "fasync_struct",
                "title": "anon_inodefs → dmabuf + eventfd",
                "allocLbl": "DmabufAlloc\n/ evfd(0)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → dmabuf + eventfd",
                "hdrLoc": "ewl_x280_common.c:831 · taco_jenc_interface.c:217",
                "fruitLbl": "anon:dmabuf\n(cacheable)",
                "f2Lbl": "file#2 →\n&dma_buf"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]",
                  "/dev/dma_heap/carveout-heap-cacheable"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]",
                  "/proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/",
                  "/sys/kernel/dmabuf/buffers [64MB]"
                ]
              }
            },
            "mounts": [
              "xarray",
              "anon",
              "shell"
            ]
          },
          {
            "label": "3/4 取流并装TaVencStream",
            "funcKey": "taco_common_c:ta_venc_get_stream",
            "func": "ta_venc_get_stream",
            "file": "source/common/taco-common.c",
            "sig": "int ta_venc_get_stream(TaVencHandle *handle, TaVencStream* stream, uint32_t timeout_ms)",
            "activeNodeIdx": 2,
            "hl": [
              230,
              246,
              264
            ],
            "note": "实测调 taco_venc_get_encoded_stream / taco_jenc_get_encoded_stream 并带出 pts/keyframe/buffer。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "SYNC",
                "structId": "fasync_struct",
                "title": "anon_inodefs → dmabuf + eventfd",
                "allocLbl": "DmabufAlloc\n/ evfd(0)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → dmabuf + eventfd",
                "hdrLoc": "ewl_x280_common.c:831 · taco_jenc_interface.c:217",
                "fruitLbl": "anon:dmabuf\n(cacheable)",
                "f2Lbl": "file#2 →\n&dma_buf"
              },
              "structs": [
                {
                  "structId": "TaVencStream",
                  "highlightFields": [
                    "data",
                    "size",
                    "pts",
                    "is_keyframe",
                    "sequence"
                  ],
                  "overrides": {
                    "is_keyframe": "1 (IDR)",
                    "size": "NALU byte count"
                  }
                }
              ],
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]",
                  "/dev/dma_heap/carveout-heap-cacheable"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]",
                  "/proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/",
                  "/sys/kernel/dmabuf/buffers [64MB]"
                ]
              }
            },
            "mounts": [
              "struct",
              "anon",
              "shell"
            ],
            "focusBay": "struct"
          },
          {
            "label": "4/4 释放输出流 & destroy",
            "funcKey": "taco_common_c:ta_venc_release_stream",
            "func": "ta_venc_release_stream",
            "file": "source/common/taco-common.c",
            "sig": "int ta_venc_release_stream(TaVencHandle *handle, TaVencStream* stream)",
            "activeNodeIdx": 3,
            "hl": [
              298,
              308,
              311
            ],
            "note": "循环归还 stream (release_stream) 后最终调 ta_venc_destroy 销毁上下文。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": -1,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "released",
                "ioctlLit": "OFFSET",
                "structId": "fasync_struct",
                "title": "anon_inodefs → dmabuf + eventfd",
                "allocLbl": "DmabufAlloc\n/ evfd(0)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → dmabuf + eventfd",
                "hdrLoc": "ewl_x280_common.c:831 · taco_jenc_interface.c:217",
                "fruitLbl": "anon:dmabuf\n(cacheable)",
                "f2Lbl": "file#2 →\n&dma_buf"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "xarray",
              "anon",
              "shell"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "taco_venc_api_c",
    "path": "source/h264/taco_venc_api.c",
    "shortName": "taco_venc_api.c",
    "obj": "taco_venc_api.o",
    "isKernel": false,
    "prov": "added",
    "summary": "【TACO新增 · H.264 128路管理层 (19 AST函数)】含 channels[128] 通道生命周期、devices[0..1] 均衡、SPS+PPS 拼装，以及 ELF .fini_array 析构与 UMAP_ATTR 回调。",
    "defaultChainId": "ch_tv_create",
    "outline": [
      {
        "fn": "dmabuf_init",
        "funcKey": "taco_venc_api_c:dmabuf_init",
        "line": 113,
        "chainId": "ch_tv_encode",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "dmabuf_cleanup",
        "funcKey": "taco_venc_api_c:dmabuf_cleanup",
        "line": 126,
        "chainId": "ch_tv_elf_umap",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "internal_only"
      },
      {
        "fn": "is_module_ready",
        "funcKey": "taco_venc_api_c:is_module_ready",
        "line": 136,
        "chainId": "ch_tv_create",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "taco_venc_create_chn",
        "funcKey": "taco_venc_api_c:taco_venc_create_chn",
        "line": 140,
        "chainId": "ch_tv_create",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "taco_venc_destroy_chn",
        "funcKey": "taco_venc_api_c:taco_venc_destroy_chn",
        "line": 170,
        "chainId": "ch_tv_encode",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "taco_venc_start_recv_frame",
        "funcKey": "taco_venc_api_c:taco_venc_start_recv_frame",
        "line": 217,
        "chainId": "ch_tv_create",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "create_h264_encoder",
        "funcKey": "taco_venc_api_c:create_h264_encoder",
        "line": 236,
        "chainId": "ch_tv_create",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "taco_venc_set_speed",
        "funcKey": "taco_venc_api_c:taco_venc_set_speed",
        "line": 332,
        "chainId": "ch_tv_encode",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "encode_h264_frame_direct",
        "funcKey": "taco_venc_api_c:encode_h264_frame_direct",
        "line": 357,
        "chainId": "ch_tv_encode",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "venc_h264_get_fps",
        "funcKey": "taco_venc_api_c:venc_h264_get_fps",
        "line": 489,
        "chainId": "ch_tv_elf_umap",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "internal_only"
      },
      {
        "fn": "record_frame_stats",
        "funcKey": "taco_venc_api_c:record_frame_stats",
        "line": 520,
        "chainId": "ch_tv_encode",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "taco_venc_create",
        "funcKey": "taco_venc_api_c:taco_venc_create",
        "line": 531,
        "chainId": "ch_tv_create",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "taco_venc_encode",
        "funcKey": "taco_venc_api_c:taco_venc_encode",
        "line": 612,
        "chainId": "ch_tv_encode",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "taco_venc_get_encoded_stream",
        "funcKey": "taco_venc_api_c:taco_venc_get_encoded_stream",
        "line": 629,
        "chainId": "ch_tv_encode",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "taco_venc_destroy",
        "funcKey": "taco_venc_api_c:taco_venc_destroy",
        "line": 685,
        "chainId": "ch_tv_encode",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "taco_venc_release_stream_data",
        "funcKey": "taco_venc_api_c:taco_venc_release_stream_data",
        "line": 709,
        "chainId": "ch_tv_encode",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "allocate_channel",
        "funcKey": "taco_venc_api_c:allocate_channel",
        "line": 721,
        "chainId": "ch_tv_create",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "free_channel",
        "funcKey": "taco_venc_api_c:free_channel",
        "line": 735,
        "chainId": "ch_tv_encode",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "get_handle_from_ptr",
        "funcKey": "taco_venc_api_c:get_handle_from_ptr",
        "line": 744,
        "chainId": "ch_tv_encode",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      }
    ],
    "chains": {
      "ch_tv_create": {
        "id": "ch_tv_create",
        "title": "taco_venc_create → allocate_channel[128] → taco_venc_create_chn → create_h264_encoder → start_recv",
        "mounts": [
          "struct",
          "list",
          "xarray",
          "vfs",
          "cdev_map",
          "shell"
        ],
        "mountNames": [
          "StructTower3D",
          "LinkedList1DStrip3D",
          "XArrayDispatchRack3D",
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(Userspace实证)",
          "headLabel": "H:FFmpeg (h264_ta)",
          "summary": "taco-ffmpeg (tamediacodec_enc.c:212,227,352,404) & taco_venc_simple_example.c → libenc24.so → H.264/EWL",
          "triggerSteps": [
            {
              "lbl": "U1: h264_ta_init/encode()",
              "depth": 0,
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212,352",
              "desc": "FFmpeg H.264 硬件编码线程送入 YUV DMA-BUF 并轮询输出 NALU。"
            },
            {
              "lbl": "U2: ta_venc_* → taco_venc_*",
              "depth": 1,
              "loc": "source/common/taco-common.c:24,134",
              "desc": "经 Unified Tier-1 路由至 H.264 Tier-2 管理层与 H1 核心库。"
            }
          ],
          "libs": [
            {
              "shortName": "libavcodec.so\n(tamediacodec)",
              "badge": "libavcodec.so (FFmpeg TA)",
              "kind": "so",
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212",
              "desc": "TA FFmpeg 硬件编码适配层（h264_ta / jpeg_ta），唯一调 libenc24 Tier-1 ta_venc_* 接口。"
            },
            {
              "shortName": "libenc24.so\n(ta_venc/H1)",
              "badge": "libenc24.so",
              "kind": "bridge",
              "loc": "packages/libenc24/CMakeLists.txt:69 · linux_reference/Makefile:248",
              "desc": "硬件视频编码动态库：提供 Tier-1 (ta_venc_*)、Tier-2 (taco_venc/jenc)、H1 SDK 与 EWL 用户态驱动层。"
            },
            {
              "shortName": "libdmabufheap.so\n(carveout-cache)",
              "badge": "libdmabufheap.so",
              "kind": "so",
              "loc": "packages/libdmabufheap/BufferAllocator.cpp · EncAsicSyncBeforeStart",
              "desc": "DMA-BUF 物理连续内存分配与 D-Cache Flush/Refresh 同步库（USE_TACOSYS=y 时由 EWL/taco_venc 调入）。"
            }
          ],
          "targetLabel": "libenc24.so :: H.264 128路 / H1 引擎"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "taco_venc_create",
            "funcKey": "taco_venc_api_c:taco_venc_create",
            "line": "source/h264/taco_venc_api.c:531",
            "params": [
              {
                "name": "pHandle",
                "type": "TacoVencHandle *",
                "val": "live(pHandle)",
                "note": "C 原生签名形参: TacoVencHandle *pHandle"
              },
              {
                "name": "encParam",
                "type": "TacoVencParam",
                "val": "gop=30,hrd=1",
                "note": "Tier-2 通道参数",
                "structId": "TacoVencParam"
              }
            ]
          },
          {
            "fn": "taco_venc_create_chn",
            "funcKey": "taco_venc_api_c:taco_venc_create_chn",
            "line": "source/h264/taco_venc_api.c:140",
            "params": [
              {
                "name": "chnId",
                "type": "uint32_t",
                "val": "live(chnId)",
                "note": "C 原生签名形参: uint32_t chnId"
              },
              {
                "name": "attr",
                "type": "const TacoVencParam *",
                "val": "gop=30,hrd=1",
                "note": "Tier-2 通道参数",
                "structId": "TacoVencParam"
              }
            ]
          },
          {
            "fn": "create_h264_encoder",
            "funcKey": "taco_venc_api_c:create_h264_encoder",
            "line": "source/h264/taco_venc_api.c:236",
            "params": [
              {
                "name": "pChn",
                "type": "channel_t *",
                "val": "live(pChn)",
                "note": "C 原生签名形参: channel_t *pChn",
                "structId": "channel_t"
              },
              {
                "name": "deviceId",
                "type": "uint32_t",
                "val": "live(deviceId)",
                "note": "C 原生签名形参: uint32_t deviceId"
              }
            ]
          },
          {
            "fn": "taco_venc_start_recv_frame",
            "funcKey": "taco_venc_api_c:taco_venc_start_recv_frame",
            "line": "source/h264/taco_venc_api.c:217",
            "params": [
              {
                "name": "chnId",
                "type": "uint32_t",
                "val": "live(chnId)",
                "note": "C 原生签名形参: uint32_t chnId"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "AST call"
          },
          {
            "from": 0,
            "to": 3,
            "kind": "direct",
            "label": "AST call"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "AST call"
          }
        ],
        "beats": [
          {
            "label": "1/4 taco_venc_create → allocate_channel",
            "funcKey": "taco_venc_api_c:taco_venc_create",
            "func": "taco_venc_create",
            "file": "source/h264/taco_venc_api.c",
            "sig": "tacoEncRet taco_venc_create(TacoVencHandle *pHandle, TacoVencParam encParam)",
            "activeNodeIdx": 0,
            "hl": [
              531,
              564,
              588
            ],
            "note": "AST 实测路径：allocate_channel 抢占 g_ctx.channels[128] 空闲槽位。",
            "modelState": {
              "list": {
                "listName": "channels[128]",
                "nodes": [
                  "ch0(alloc)",
                  "free"
                ],
                "litIdx": 0,
                "locked": true,
                "kref": 1,
                "hdrLabel": "定长静态槽 channels[128]",
                "headLabel": "H:chn",
                "lockLabel": "pthread_mutex 互斥保护",
                "loc": "source/h264/taco_venc_api.c:46,65"
              },
              "structs": [
                {
                  "structId": "global_context_t",
                  "highlightFields": [
                    "moduleState",
                    "channels[MAX_CHANNELS]",
                    "devices[MAX_HW_ENCODERS]"
                  ],
                  "overrides": {
                    "moduleState": "VENC_MODULE_INITED",
                    "channels[MAX_CHANNELS]": "128 静态槽"
                  },
                  "runtimeDeps": {
                    "channels[MAX_CHANNELS]": {
                      "structId": "channel_t",
                      "badge": "channels[0]",
                      "highlightFields": [
                        "chnId",
                        "attr",
                        "encoder"
                      ],
                      "runtimeDeps": {
                        "encoder": {
                          "structId": "h264_encoder_t",
                          "badge": "h264_encoder_t"
                        }
                      }
                    }
                  }
                }
              ],
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "struct",
              "list",
              "shell"
            ],
            "focusBay": "struct"
          },
          {
            "label": "2/4 is_module_ready → create_h264_encoder",
            "funcKey": "taco_venc_api_c:taco_venc_create_chn",
            "func": "taco_venc_create_chn",
            "file": "source/h264/taco_venc_api.c",
            "sig": "static tacoEncRet taco_venc_create_chn(uint32_t chnId, const TacoVencParam *attr)",
            "activeNodeIdx": 1,
            "hl": [
              140,
              142,
              158
            ],
            "note": "校验模块状态并按当前 devices[0].channelCount <= devices[1] 择低负载核。",
            "modelState": {
              "cdev": {
                "mode": "pillar2",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": "pillar0",
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "编码实例 & 核路由\n(静态状态槽)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "list": {
                "listName": "channels[128]",
                "nodes": [
                  "ch0→Core0",
                  "free"
                ],
                "litIdx": 0,
                "kref": 1,
                "hdrLabel": "定长静态槽 channels[128]",
                "headLabel": "H:chn",
                "lockLabel": "pthread_mutex 互斥保护",
                "loc": "source/h264/taco_venc_api.c:46,65"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "list",
              "xarray",
              "vfs",
              "cdev_map",
              "shell"
            ]
          },
          {
            "label": "3/4 H264EncInit/RC/Coding/PP配置",
            "funcKey": "taco_venc_api_c:create_h264_encoder",
            "func": "create_h264_encoder",
            "file": "source/h264/taco_venc_api.c",
            "sig": "static tacoEncRet create_h264_encoder(channel_t *pChn, uint32_t deviceId)",
            "activeNodeIdx": 2,
            "hl": [
              236,
              249,
              251,
              259
            ],
            "note": "实测连续调用：H264EncInit → H264EncSetRateCtrl → H264EncSetCodingCtrl → SetPreProcessing。",
            "modelState": {
              "cdev": {
                "mode": "pillar2",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": "pillar0",
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "编码实例 & 核路由\n(静态状态槽)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "list": {
                "listName": "channels[128]",
                "nodes": [
                  "ch0:H264_Inst",
                  "free"
                ],
                "litIdx": 0,
                "kref": 2,
                "hdrLabel": "定长静态槽 channels[128]",
                "headLabel": "H:chn",
                "lockLabel": "pthread_mutex 互斥保护",
                "loc": "source/h264/taco_venc_api.c:46,65"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "list",
              "xarray",
              "vfs",
              "cdev_map",
              "shell"
            ]
          },
          {
            "label": "4/4 start_recv_frame 就绪接收帧",
            "funcKey": "taco_venc_api_c:taco_venc_start_recv_frame",
            "func": "taco_venc_start_recv_frame",
            "file": "source/h264/taco_venc_api.c",
            "sig": "static tacoEncRet taco_venc_start_recv_frame(uint32_t chnId)",
            "activeNodeIdx": 3,
            "hl": [
              217,
              219
            ],
            "note": "设置 chn->receiving=true，准备接收 YUV/DMA-BUF 帧。",
            "modelState": {
              "cdev": {
                "mode": "pillar2",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": "pillar0",
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "编码实例 & 核路由\n(静态状态槽)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "list": {
                "listName": "channels[128]",
                "nodes": [
                  "ch0:READY★",
                  "free"
                ],
                "litIdx": 0,
                "kref": 2,
                "hdrLabel": "定长静态槽 channels[128]",
                "headLabel": "H:chn",
                "lockLabel": "pthread_mutex 互斥保护",
                "loc": "source/h264/taco_venc_api.c:46,65"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "list",
              "xarray",
              "vfs",
              "cdev_map",
              "shell"
            ]
          }
        ]
      },
      "ch_tv_encode": {
        "id": "ch_tv_encode",
        "title": "taco_venc_encode → encode_h264_frame_direct → StrmStart/Encode/Skip → get/release_stream → destroy",
        "mounts": [
          "struct",
          "genpool",
          "list",
          "xarray",
          "anon",
          "shell"
        ],
        "mountNames": [
          "StructTower3D",
          "GenPoolMemory3D",
          "LinkedList1DStrip3D",
          "XArrayDispatchRack3D",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(Userspace实证)",
          "headLabel": "H:FFmpeg (h264_ta)",
          "summary": "taco-ffmpeg (tamediacodec_enc.c:212,227,352,404) & taco_venc_simple_example.c → libenc24.so → H.264/EWL",
          "triggerSteps": [
            {
              "lbl": "U1: h264_ta_init/encode()",
              "depth": 0,
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212,352",
              "desc": "FFmpeg H.264 硬件编码线程送入 YUV DMA-BUF 并轮询输出 NALU。"
            },
            {
              "lbl": "U2: ta_venc_* → taco_venc_*",
              "depth": 1,
              "loc": "source/common/taco-common.c:24,134",
              "desc": "经 Unified Tier-1 路由至 H.264 Tier-2 管理层与 H1 核心库。"
            }
          ],
          "libs": [
            {
              "shortName": "libavcodec.so\n(tamediacodec)",
              "badge": "libavcodec.so (FFmpeg TA)",
              "kind": "so",
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212",
              "desc": "TA FFmpeg 硬件编码适配层（h264_ta / jpeg_ta），唯一调 libenc24 Tier-1 ta_venc_* 接口。"
            },
            {
              "shortName": "libenc24.so\n(ta_venc/H1)",
              "badge": "libenc24.so",
              "kind": "bridge",
              "loc": "packages/libenc24/CMakeLists.txt:69 · linux_reference/Makefile:248",
              "desc": "硬件视频编码动态库：提供 Tier-1 (ta_venc_*)、Tier-2 (taco_venc/jenc)、H1 SDK 与 EWL 用户态驱动层。"
            },
            {
              "shortName": "libdmabufheap.so\n(carveout-cache)",
              "badge": "libdmabufheap.so",
              "kind": "so",
              "loc": "packages/libdmabufheap/BufferAllocator.cpp · EncAsicSyncBeforeStart",
              "desc": "DMA-BUF 物理连续内存分配与 D-Cache Flush/Refresh 同步库（USE_TACOSYS=y 时由 EWL/taco_venc 调入）。"
            }
          ],
          "targetLabel": "libenc24.so :: H.264 128路 / H1 引擎"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "taco_venc_encode",
            "funcKey": "taco_venc_api_c:taco_venc_encode",
            "line": "source/h264/taco_venc_api.c:612",
            "params": [
              {
                "name": "handle",
                "type": "TacoVencHandle",
                "val": "live(handle)",
                "note": "C 原生签名形参: TacoVencHandle handle"
              },
              {
                "name": "frame_data",
                "type": "TacoVencFrame *",
                "val": "live(frame_data)",
                "note": "C 原生签名形参: TacoVencFrame *frame_data",
                "structId": "TacoVencFrame"
              },
              {
                "name": "timeout_ms",
                "type": "uint32_t",
                "val": "live(timeout_ms)",
                "note": "C 原生签名形参: uint32_t timeout_ms"
              }
            ]
          },
          {
            "fn": "encode_h264_frame_direct",
            "funcKey": "taco_venc_api_c:encode_h264_frame_direct",
            "line": "source/h264/taco_venc_api.c:357",
            "params": [
              {
                "name": "pChn",
                "type": "channel_t *",
                "val": "live(pChn)",
                "note": "C 原生签名形参: channel_t *pChn",
                "structId": "channel_t"
              },
              {
                "name": "pFrame",
                "type": "TacoVencFrame *",
                "val": "live(pFrame)",
                "note": "C 原生签名形参: TacoVencFrame *pFrame",
                "structId": "TacoVencFrame"
              }
            ]
          },
          {
            "fn": "taco_venc_get_encoded_stream",
            "funcKey": "taco_venc_api_c:taco_venc_get_encoded_stream",
            "line": "source/h264/taco_venc_api.c:629",
            "params": [
              {
                "name": "handle",
                "type": "TacoVencHandle",
                "val": "live(handle)",
                "note": "C 原生签名形参: TacoVencHandle handle"
              },
              {
                "name": "stream_data",
                "type": "TacoVencStream *",
                "val": "live(stream_data)",
                "note": "C 原生签名形参: TacoVencStream *stream_data",
                "structId": "TacoVencStream"
              },
              {
                "name": "timeout_ms",
                "type": "uint32_t",
                "val": "live(timeout_ms)",
                "note": "C 原生签名形参: uint32_t timeout_ms"
              }
            ]
          },
          {
            "fn": "taco_venc_destroy",
            "funcKey": "taco_venc_api_c:taco_venc_destroy",
            "line": "source/h264/taco_venc_api.c:685",
            "params": [
              {
                "name": "handle",
                "type": "TacoVencHandle",
                "val": "live(handle)",
                "note": "C 原生签名形参: TacoVencHandle handle"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "AST call"
          }
        ],
        "beats": [
          {
            "label": "1/4 taco_venc_encode 查句柄",
            "funcKey": "taco_venc_api_c:taco_venc_encode",
            "func": "taco_venc_encode",
            "file": "source/h264/taco_venc_api.c",
            "sig": "tacoEncRet taco_venc_encode(TacoVencHandle handle, TacoVencFrame *frame_data, uint32_t timeout_ms)",
            "activeNodeIdx": 0,
            "hl": [
              612,
              614,
              626
            ],
            "note": "AST 链：get_handle_from_ptr → is_module_ready → encode_h264_frame_direct。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "编码实例 & 核路由\n(静态状态槽)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "structs": [
                {
                  "structId": "h264_encoder_t",
                  "highlightFields": [
                    "inst",
                    "deviceId",
                    "inputMem",
                    "outputMem"
                  ],
                  "runtimeDeps": {
                    "inputMem": {
                      "structId": "EWLLinearMem_t",
                      "badge": "输入 YUV DMA"
                    },
                    "outputMem": {
                      "structId": "EWLLinearMem_t",
                      "badge": "输出 NALU DMA"
                    }
                  }
                }
              ],
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "struct",
              "xarray",
              "shell"
            ],
            "focusBay": "struct"
          },
          {
            "label": "2/4 dmabuf + StrmStart(1024B) + Encode",
            "funcKey": "taco_venc_api_c:encode_h264_frame_direct",
            "func": "encode_h264_frame_direct",
            "file": "source/h264/taco_venc_api.c",
            "sig": "static tacoEncRet encode_h264_frame_direct(channel_t *pChn, TacoVencFrame *pFrame)",
            "activeNodeIdx": 1,
            "hl": [
              357,
              374,
              414,
              420
            ],
            "note": "首帧调 H264EncStrmStart 缓存 1024B SPS+PPS；若 H264EncStrmEncode 返回 0B 则设 lastStreamSkipped=1。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 2,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "编码实例 & 核路由\n(静态状态槽)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "SIGRT",
                "structId": "fasync_struct",
                "title": "anon_inodefs → dmabuf + eventfd",
                "allocLbl": "DmabufAlloc\n/ evfd(0)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → dmabuf + eventfd",
                "hdrLoc": "ewl_x280_common.c:831 · taco_jenc_interface.c:217",
                "fruitLbl": "anon:dmabuf\n(cacheable)",
                "f2Lbl": "file#2 →\n&dma_buf"
              },
              "list": {
                "listName": "channels[128]",
                "nodes": [
                  "ch0:SPS+IDR",
                  "free"
                ],
                "litIdx": 0,
                "kref": 2,
                "scanning": true,
                "hdrLabel": "定长静态槽 channels[128]",
                "headLabel": "H:chn",
                "lockLabel": "pthread_mutex 互斥保护",
                "loc": "source/h264/taco_venc_api.c:46,65"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]",
                  "/dev/dma_heap/carveout-heap-cacheable"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]",
                  "/proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/",
                  "/sys/kernel/dmabuf/buffers [64MB]"
                ]
              }
            },
            "mounts": [
              "list",
              "xarray",
              "anon",
              "shell"
            ]
          },
          {
            "label": "3/4 get_encoded_stream & IDR 前置头",
            "funcKey": "taco_venc_api_c:taco_venc_get_encoded_stream",
            "func": "taco_venc_get_encoded_stream",
            "file": "source/h264/taco_venc_api.c",
            "sig": "tacoEncRet taco_venc_get_encoded_stream(TacoVencHandle handle, TacoVencStream *stream_data, uint32_t timeout_ms)",
            "activeNodeIdx": 2,
            "hl": [
              629,
              631,
              655
            ],
            "note": "关键帧前自动拼入 SPS+PPS 1024B 头并调 EWLDCacheRangeRefresh 刷出 CPU 可读码流。",
            "modelState": {
              "genpool": {
                "mode": "carveout_linear",
                "lit": "alloc",
                "baseAddr": "0x0000_0001_2000_0000",
                "endAddr": "0x0000_0001_203f_ffff",
                "sizeLabel": "4 MB",
                "chunkState": "mapped",
                "hdrLabel": "GenPoolMemory3D · carveout-heap-cacheable 连续 DMA-BUF",
                "panelTitle": "taco_venc_get_encoded_stream → D-Cache Refresh",
                "segLabel": "0x0000_0001_2000_0000 ~ 0x0000_0001_203f_ffff [4 MB]",
                "ddrCaption": "物理连续 carveout DDR [0x0000_0001_2000_0000 | 4 MB] (dmabuf_fd)",
                "memStack": [
                  {
                    "edge": "top",
                    "range": "0x0000_0001_2040_0000 ~ +0x3f_ffff",
                    "size": "4 MB",
                    "desc": "输出码流 DMA-BUF (outputMem, cacheable)",
                    "pill": "SYNC_END"
                  },
                  {
                    "edge": "bot",
                    "range": "0x0000_0001_2000_0000 ~ +0x3f_ffff",
                    "size": "4 MB",
                    "desc": "参考帧/YUV 输入 DMA-BUF (EWLMallocLinear)",
                    "pill": "GET_PHYS"
                  }
                ],
                "loc": "packages/libenc24/linux_reference/ewl/ewl_x280_common.c:831"
              },
              "structs": [
                {
                  "structId": "EWLLinearMem_t",
                  "highlightFields": [
                    "virtualAddress",
                    "phyAddress",
                    "busAddress",
                    "size",
                    "dmabuf_fd"
                  ],
                  "overrides": {
                    "phyAddress": "0x0000_0001_2040_0000",
                    "size": "4 MB",
                    "dmabuf_fd": "fd=20"
                  }
                }
              ],
              "shell": {
                "dev": [
                  "/dev/dma_heap/carveout-heap-cacheable [SYNC]",
                  "/dev/hx2800 [c 249:0]"
                ],
                "proc": [
                  "/proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "~ /sys/kernel/dmabuf/buffers [64MB]"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "focusBay": "genpool"
          },
          {
            "label": "4/4 release_stream / destroy_chn",
            "funcKey": "taco_venc_api_c:taco_venc_destroy",
            "func": "taco_venc_destroy",
            "file": "source/h264/taco_venc_api.c",
            "sig": "tacoEncRet taco_venc_destroy(TacoVencHandle handle)",
            "activeNodeIdx": 3,
            "hl": [
              685,
              697,
              701
            ],
            "note": "释流后最终由 taco_venc_destroy → taco_venc_destroy_chn(StrmEnd/FreeLinear/PpRelease/EncRelease) → free_channel。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": -1,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "编码实例 & 核路由\n(静态状态槽)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "released",
                "ioctlLit": "OFFSET",
                "structId": "fasync_struct",
                "title": "anon_inodefs → dmabuf + eventfd",
                "allocLbl": "DmabufAlloc\n/ evfd(0)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → dmabuf + eventfd",
                "hdrLoc": "ewl_x280_common.c:831 · taco_jenc_interface.c:217",
                "fruitLbl": "anon:dmabuf\n(cacheable)",
                "f2Lbl": "file#2 →\n&dma_buf"
              },
              "list": {
                "listName": "channels[128]",
                "nodes": [
                  "free",
                  "free"
                ],
                "litIdx": -1,
                "hdrLabel": "定长静态槽 channels[128]",
                "headLabel": "H:chn",
                "lockLabel": "pthread_mutex 互斥保护",
                "loc": "source/h264/taco_venc_api.c:46,65"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "list",
              "xarray",
              "anon",
              "shell"
            ]
          }
        ]
      },
      "ch_tv_elf_umap": {
        "id": "ch_tv_elf_umap",
        "title": "ELF析构与UMAP内部回调: dmabuf_cleanup (.fini_array) & venc_h264_get_fps (UMAP_ATTR)",
        "mounts": [
          "genpool",
          "struct",
          "procfs_sys",
          "shell"
        ],
        "mountNames": [
          "GenPoolMemory3D",
          "StructTower3D",
          "ProcSysFsTree3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "internal_only",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "ELF动态库卸载析构\n(.fini_array)",
          "summary": "__attribute__((destructor)) 修饰函数：进程 exit() 或 dlclose(libenc24.so) 时由动态链接器 .fini_array 自动触发回收资源",
          "triggerSteps": [
            {
              "lbl": "ELF0: exit() / dlclose()",
              "depth": 0,
              "loc": "glibc ELF .fini_array 段",
              "desc": "进程退出或卸载共享库时由运行库自动触发。"
            },
            {
              "lbl": "ELF1: __attribute__((destructor))",
              "depth": 1,
              "loc": "taco_venc_api.c:126 · taco_jenc_interface.c:364",
              "desc": "清理进程级 DMA BufferAllocator 句柄与 g_dma_pool 映射。"
            }
          ],
          "libs": [],
          "targetLabel": "ld-linux .fini_array 自动执行 (process teardown)"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "dmabuf_cleanup",
            "funcKey": "taco_venc_api_c:dmabuf_cleanup",
            "line": "source/h264/taco_venc_api.c:126",
            "params": [
              {
                "name": "dmabuf_cleanup(void",
                "type": "(destructor)) static void",
                "val": "live(dmabuf_cleanup(void)",
                "note": "C 原生签名形参: (destructor)) static void dmabuf_cleanup(void"
              }
            ]
          },
          {
            "fn": "venc_h264_get_fps",
            "funcKey": "taco_venc_api_c:venc_h264_get_fps",
            "line": "source/h264/taco_venc_api.c:489",
            "params": [
              {
                "name": "buf",
                "type": "char *",
                "val": "live(buf)",
                "note": "C 原生签名形参: char *buf"
              },
              {
                "name": "size",
                "type": "int",
                "val": "live(size)",
                "note": "C 原生签名形参: int size"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "调用时序"
          }
        ],
        "beats": [
          {
            "label": "1/2 .fini_array dmabuf_cleanup",
            "funcKey": "taco_venc_api_c:dmabuf_cleanup",
            "func": "dmabuf_cleanup",
            "file": "source/h264/taco_venc_api.c",
            "sig": "__attribute__((destructor)) static void dmabuf_cleanup(void)",
            "activeNodeIdx": 0,
            "hl": [
              126,
              127
            ],
            "note": "__attribute__((destructor)) 在进程 exit/dlclose 时由 ld-linux 自动触发释放 g_dma_allocator（非 App 代码调用）",
            "modelState": {
              "genpool": {
                "mode": "dmabuf_pool",
                "lit": "free",
                "litIdx": -1,
                "headIdx": 0,
                "tailIdx": 0,
                "itemsSem": 0,
                "slotsSem": 16,
                "ringSlots": [
                  {
                    "idx": 0,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 1,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 2,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 3,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 4,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 5,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 6,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 7,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 8,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 9,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 10,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 11,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 12,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 13,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 14,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 15,
                    "fd": -1,
                    "state": "empty"
                  }
                ],
                "hdrLabel": "GenPoolMemory3D · DmabufHeapMemPool::ring_[16]",
                "panelTitle": "DmabufHeapMemPool::ring_[16] (16 × 4 MB carveout 环形 fd 队列)",
                "totalLabel": "0 MB (已全部 close)",
                "ringFootLabel": "DmabufHeapMemPool: 已 close(fd) & 销毁",
                "memStack": [
                  {
                    "edge": "top",
                    "range": "ring_[15] fd=35 [4 MB]",
                    "size": "4 MB",
                    "desc": "carveout-heap-cacheable 尾部环形槽",
                    "pill": "tail_"
                  },
                  {
                    "range": "ring_[1..14] fd=21..34",
                    "size": "56 MB",
                    "desc": "14 个常驻 cacheable dma_buf fd",
                    "pill": "in-pool"
                  },
                  {
                    "edge": "bot",
                    "range": "ring_[0] fd=20 [4 MB]",
                    "size": "4 MB",
                    "desc": "carveout-heap-cacheable 首号弹出槽",
                    "pill": "head_"
                  }
                ],
                "loc": "packages/libdmabufheap/BufferAllocator.cpp:132-179"
              },
              "structs": [
                {
                  "structId": "DmabufHeapMemPool",
                  "highlightFields": [
                    "ring_",
                    "capacity_",
                    "items_"
                  ],
                  "overrides": {
                    "ring_": "close(fd) × 16",
                    "capacity_": "0 (已释放)"
                  }
                }
              ],
              "shell": {
                "dev": [
                  "- /dev/dma_heap/carveout-heap-cacheable"
                ],
                "proc": [
                  "- /proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "- /sys/kernel/dmabuf/buffers [0MB]"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "focusBay": "genpool"
          },
          {
            "label": "2/2 UMAP_ATTR h264/frame_rate",
            "funcKey": "taco_venc_api_c:venc_h264_get_fps",
            "func": "venc_h264_get_fps",
            "file": "source/h264/taco_venc_api.c",
            "sig": "static int venc_h264_get_fps(char *buf, int size)",
            "activeNodeIdx": 1,
            "hl": [
              489,
              515
            ],
            "note": "UMAP_ATTR 宏注册回调，格式化每通道 H.264 帧率供 /proc/umap/venc/h264/frame_rate 展示。",
            "modelState": {
              "procfs": {
                "hdrLabel": "ProcSysFsTree3D (/proc/umap/venc/h264/frame_rate)",
                "desc": "通过 /dev/umap misc 读取 /proc/umap/venc/h264/frame_rate 实时帧率统计。",
                "nodes": [
                  {
                    "label": "/proc/umap/\n(目录)",
                    "kind": "dir",
                    "pos": [
                      -3.5,
                      2.95
                    ]
                  },
                  {
                    "label": "/proc/umap/\nvenc/",
                    "kind": "dir",
                    "pos": [
                      3.5,
                      2.95
                    ]
                  },
                  {
                    "label": "venc/h264/\nframe_rate",
                    "kind": "file",
                    "lit": true,
                    "pos": [
                      -3.5,
                      0.25
                    ]
                  },
                  {
                    "label": "venc_h264_get_fps()\n[seq_file读]",
                    "kind": "cb",
                    "lit": true,
                    "pos": [
                      3.5,
                      0.25
                    ]
                  }
                ],
                "links": [
                  [
                    0,
                    1,
                    "tree"
                  ],
                  [
                    1,
                    2,
                    "tree"
                  ],
                  [
                    2,
                    3,
                    "cb"
                  ]
                ]
              },
              "shell": {
                "dev": [
                  "/dev/umap [misc 10:124]"
                ],
                "proc": [
                  "/proc/umap/venc/h264/frame_rate"
                ],
                "sys": [
                  "/sys/class/misc/umap/"
                ]
              }
            },
            "mounts": [
              "procfs_sys",
              "shell"
            ],
            "focusBay": "procfs"
          }
        ]
      }
    }
  },
  {
    "id": "taco_jenc_interface_c",
    "path": "source/jpeg/taco_jenc_interface.c",
    "shortName": "taco_jenc_interface.c",
    "obj": "taco_jenc_interface.o",
    "isKernel": false,
    "prov": "added",
    "summary": "【TACO新增 · JPEG 实例池 & 64MB (16×4MB) DMA池 (29 AST函数)】含双实例池、高32位临时拷贝、ELF析构/UMAP回调，以及3个全仓0调用遗留封装(standalone)。",
    "defaultChainId": "ch_jenc_flow",
    "outline": [
      {
        "fn": "parse_config_int",
        "funcKey": "taco_jenc_interface_c:parse_config_int",
        "line": 114,
        "chainId": "ch_jenc_flow",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "load_enc_pool_config",
        "funcKey": "taco_jenc_interface_c:load_enc_pool_config",
        "line": 136,
        "chainId": "ch_jenc_flow",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_dma_init",
        "funcKey": "taco_jenc_interface_c:jpeg_dma_init",
        "line": 167,
        "chainId": "ch_jenc_flow",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_dma_cleanup",
        "funcKey": "taco_jenc_interface_c:jpeg_dma_cleanup",
        "line": 183,
        "chainId": "ch_jenc_elf_umap",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "internal_only"
      },
      {
        "fn": "jpeg_pool_init",
        "funcKey": "taco_jenc_interface_c:jpeg_pool_init",
        "line": 202,
        "chainId": "ch_jenc_flow",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_acquire_instance",
        "funcKey": "taco_jenc_interface_c:jpeg_acquire_instance",
        "line": 261,
        "chainId": "ch_jenc_flow",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_release_instance",
        "funcKey": "taco_jenc_interface_c:jpeg_release_instance",
        "line": 286,
        "chainId": "ch_jenc_flow",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_pool_cleanup",
        "funcKey": "taco_jenc_interface_c:jpeg_pool_cleanup",
        "line": 305,
        "chainId": "ch_jenc_flow",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "venc_jpeg_get_fps",
        "funcKey": "taco_jenc_interface_c:venc_jpeg_get_fps",
        "line": 333,
        "chainId": "ch_jenc_elf_umap",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "internal_only"
      },
      {
        "fn": "jpeg_library_cleanup",
        "funcKey": "taco_jenc_interface_c:jpeg_library_cleanup",
        "line": 364,
        "chainId": "ch_jenc_elf_umap",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "internal_only"
      },
      {
        "fn": "record_jpeg_frame_stats",
        "funcKey": "taco_jenc_interface_c:record_jpeg_frame_stats",
        "line": 370,
        "chainId": "ch_jenc_flow",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_get_encoder_instance",
        "funcKey": "taco_jenc_interface_c:jpeg_get_encoder_instance",
        "line": 391,
        "chainId": "ch_jenc_flow",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_configure_encoder",
        "funcKey": "taco_jenc_interface_c:jpeg_configure_encoder",
        "line": 411,
        "chainId": "ch_jenc_flow",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_allocate_input_memory",
        "funcKey": "taco_jenc_interface_c:jpeg_allocate_input_memory",
        "line": 442,
        "chainId": "ch_jenc_flow",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_allocate_output_memory",
        "funcKey": "taco_jenc_interface_c:jpeg_allocate_output_memory",
        "line": 467,
        "chainId": "ch_jenc_flow",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_setup_encoding_parameters",
        "funcKey": "taco_jenc_interface_c:jpeg_setup_encoding_parameters",
        "line": 548,
        "chainId": "ch_jenc_flow",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_execute_encoding",
        "funcKey": "taco_jenc_interface_c:jpeg_execute_encoding",
        "line": 588,
        "chainId": "ch_jenc_flow",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_handle_encoding_result",
        "funcKey": "taco_jenc_interface_c:jpeg_handle_encoding_result",
        "line": 605,
        "chainId": "ch_jenc_flow",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_cleanup_encoding_resources",
        "funcKey": "taco_jenc_interface_c:jpeg_cleanup_encoding_resources",
        "line": 640,
        "chainId": "ch_jenc_flow",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_handle_ffmpeg_specific",
        "funcKey": "taco_jenc_interface_c:jpeg_handle_ffmpeg_specific",
        "line": 677,
        "chainId": "ch_jenc_flow",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_encode_common",
        "funcKey": "taco_jenc_interface_c:jpeg_encode_common",
        "line": 750,
        "chainId": "ch_jenc_flow",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "taco_jenc_encode",
        "funcKey": "taco_jenc_interface_c:taco_jenc_encode",
        "line": 839,
        "chainId": "ch_jenc_flow",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "taco_jenc_create",
        "funcKey": "taco_jenc_interface_c:taco_jenc_create",
        "line": 873,
        "chainId": "ch_jenc_flow",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "taco_jenc_get_encoded_stream",
        "funcKey": "taco_jenc_interface_c:taco_jenc_get_encoded_stream",
        "line": 902,
        "chainId": "ch_jenc_flow",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "taco_jenc_release_stream_data",
        "funcKey": "taco_jenc_interface_c:taco_jenc_release_stream_data",
        "line": 928,
        "chainId": "ch_jenc_flow",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "taco_jenc_destroy",
        "funcKey": "taco_jenc_interface_c:taco_jenc_destroy",
        "line": 961,
        "chainId": "ch_jenc_flow",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpeg_encoder_open",
        "funcKey": "taco_jenc_interface_c:jpeg_encoder_open",
        "line": 995,
        "chainId": "ch_jenc_legacy_standalone",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "standalone"
      },
      {
        "fn": "jpeg_encoder_encode",
        "funcKey": "taco_jenc_interface_c:jpeg_encoder_encode",
        "line": 999,
        "chainId": "ch_jenc_legacy_standalone",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "standalone"
      },
      {
        "fn": "jpeg_encoder_close",
        "funcKey": "taco_jenc_interface_c:jpeg_encoder_close",
        "line": 1004,
        "chainId": "ch_jenc_legacy_standalone",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "standalone"
      }
    ],
    "chains": {
      "ch_jenc_flow": {
        "id": "ch_jenc_flow",
        "title": "taco_jenc_create(jpeg_pool_init) → encode(encode_common+高32位临时拷贝) → get_stream → destroy",
        "mounts": [
          "genpool",
          "struct",
          "shell"
        ],
        "mountNames": [
          "GenPoolMemory3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(Userspace实证)",
          "headLabel": "H:FFmpeg/tacocv/JpegBench",
          "summary": "tamediacodec_jpegenc.c:119,245 + ta_cv_jpeg_enc.c:62,172 + taco_jenc_testbench.c → libenc24.so",
          "triggerSteps": [
            {
              "lbl": "U1: jpeg_ta / ta_cv_jpeg_enc",
              "depth": 0,
              "loc": "taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 · libmm/tacocv/src/ta_cv_jpeg_enc.c:62",
              "desc": "FFmpeg JPEG 编码与 libmm/tacocv 视觉裁剪抓拍入口。"
            },
            {
              "lbl": "U2: ta_venc_* → taco_jenc_*",
              "depth": 1,
              "loc": "source/common/taco-common.c:7 · source/jpeg/taco_jenc_interface.c",
              "desc": "进入 JPEG 双实例池 + 64MB (16×4MB) g_dma_pool + 64-bit 位拼接器。"
            }
          ],
          "libs": [
            {
              "shortName": "libavcodec.so\n(tamediacodec)",
              "badge": "libavcodec.so (FFmpeg TA)",
              "kind": "so",
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212",
              "desc": "TA FFmpeg 硬件编码适配层（h264_ta / jpeg_ta），唯一调 libenc24 Tier-1 ta_venc_* 接口。"
            },
            {
              "shortName": "libtacocv.so\n(ta_cv_jpeg_enc)",
              "badge": "libtacocv.so",
              "kind": "so",
              "loc": "packages/libmm/tacocv/src/ta_cv_jpeg_enc.c:62,172",
              "desc": "计算机视觉图像处理库，JPEG 抓拍/裁剪编码路径调用 ta_venc_create/encode/destroy。"
            },
            {
              "shortName": "libenc24.so\n(ta_venc/H1)",
              "badge": "libenc24.so",
              "kind": "bridge",
              "loc": "packages/libenc24/CMakeLists.txt:69 · linux_reference/Makefile:248",
              "desc": "硬件视频编码动态库：提供 Tier-1 (ta_venc_*)、Tier-2 (taco_venc/jenc)、H1 SDK 与 EWL 用户态驱动层。"
            },
            {
              "shortName": "libdmabufheap.so\n(carveout-cache)",
              "badge": "libdmabufheap.so",
              "kind": "so",
              "loc": "packages/libdmabufheap/BufferAllocator.cpp · EncAsicSyncBeforeStart",
              "desc": "DMA-BUF 物理连续内存分配与 D-Cache Flush/Refresh 同步库（USE_TACOSYS=y 时由 EWL/taco_venc 调入）。"
            }
          ],
          "targetLabel": "libenc24.so :: JPEG 引擎"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "taco_jenc_create",
            "funcKey": "taco_jenc_interface_c:taco_jenc_create",
            "line": "source/jpeg/taco_jenc_interface.c:873",
            "params": [
              {
                "name": "handle",
                "type": "jpeg_handle_t *",
                "val": "jfifSize,pool_id",
                "note": "JPEG 运行池与输出长度句柄",
                "structId": "jpeg_handle_t"
              }
            ]
          },
          {
            "fn": "taco_jenc_encode",
            "funcKey": "taco_jenc_interface_c:taco_jenc_encode",
            "line": "source/jpeg/taco_jenc_interface.c:839",
            "params": [
              {
                "name": "handle",
                "type": "jpeg_handle_t *",
                "val": "jfifSize,pool_id",
                "note": "JPEG 运行池与输出长度句柄",
                "structId": "jpeg_handle_t"
              },
              {
                "name": "config",
                "type": "jpeg_config_t *",
                "val": "hi32=0x0..1,q=85",
                "note": "JPEG 物理地址与偏置包",
                "structId": "jpeg_config_t"
              }
            ]
          },
          {
            "fn": "taco_jenc_get_encoded_stream",
            "funcKey": "taco_jenc_interface_c:taco_jenc_get_encoded_stream",
            "line": "source/jpeg/taco_jenc_interface.c:902",
            "params": [
              {
                "name": "handle",
                "type": "jpeg_handle_t *",
                "val": "jfifSize,pool_id",
                "note": "JPEG 运行池与输出长度句柄",
                "structId": "jpeg_handle_t"
              },
              {
                "name": "stream_data",
                "type": "TacoJencStream *",
                "val": "live(stream_data)",
                "note": "C 原生签名形参: TacoJencStream *stream_data",
                "structId": "TacoJencStream"
              }
            ]
          },
          {
            "fn": "taco_jenc_release_stream_data",
            "funcKey": "taco_jenc_interface_c:taco_jenc_release_stream_data",
            "line": "source/jpeg/taco_jenc_interface.c:928",
            "params": [
              {
                "name": "handle",
                "type": "jpeg_handle_t *",
                "val": "jfifSize,pool_id",
                "note": "JPEG 运行池与输出长度句柄",
                "structId": "jpeg_handle_t"
              },
              {
                "name": "stream_data",
                "type": "TacoJencStream *",
                "val": "live(stream_data)",
                "note": "C 原生签名形参: TacoJencStream *stream_data",
                "structId": "TacoJencStream"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "调用时序"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "调用时序"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "dispatch",
            "label": "调用时序"
          }
        ],
        "beats": [
          {
            "label": "1/4 jpeg_pool_init + 64MB (16×4MB) g_dma_pool",
            "funcKey": "taco_jenc_interface_c:taco_jenc_create",
            "func": "taco_jenc_create",
            "file": "source/jpeg/taco_jenc_interface.c",
            "sig": "tacoEncRet taco_jenc_create(jpeg_handle_t *handle)",
            "activeNodeIdx": 0,
            "hl": [
              873,
              883
            ],
            "note": "AST 链：taco_jenc_create → jpeg_pool_init → load_enc_pool_config → jpeg_dma_init → JpegEncInit。",
            "modelState": {
              "genpool": {
                "mode": "dmabuf_pool",
                "lit": "chunk",
                "litIdx": -1,
                "headIdx": 0,
                "tailIdx": 0,
                "itemsSem": 16,
                "slotsSem": 0,
                "ringSlots": [
                  {
                    "idx": 0,
                    "fd": 20,
                    "state": "avail"
                  },
                  {
                    "idx": 1,
                    "fd": 21,
                    "state": "avail"
                  },
                  {
                    "idx": 2,
                    "fd": 22,
                    "state": "avail"
                  },
                  {
                    "idx": 3,
                    "fd": 23,
                    "state": "avail"
                  },
                  {
                    "idx": 4,
                    "fd": 24,
                    "state": "avail"
                  },
                  {
                    "idx": 5,
                    "fd": 25,
                    "state": "avail"
                  },
                  {
                    "idx": 6,
                    "fd": 26,
                    "state": "avail"
                  },
                  {
                    "idx": 7,
                    "fd": 27,
                    "state": "avail"
                  },
                  {
                    "idx": 8,
                    "fd": 28,
                    "state": "avail"
                  },
                  {
                    "idx": 9,
                    "fd": 29,
                    "state": "avail"
                  },
                  {
                    "idx": 10,
                    "fd": 30,
                    "state": "avail"
                  },
                  {
                    "idx": 11,
                    "fd": 31,
                    "state": "avail"
                  },
                  {
                    "idx": 12,
                    "fd": 32,
                    "state": "avail"
                  },
                  {
                    "idx": 13,
                    "fd": 33,
                    "state": "avail"
                  },
                  {
                    "idx": 14,
                    "fd": 34,
                    "state": "avail"
                  },
                  {
                    "idx": 15,
                    "fd": 35,
                    "state": "avail"
                  }
                ],
                "hdrLabel": "GenPoolMemory3D · DmabufHeapMemPool::ring_[16]",
                "panelTitle": "DmabufHeapMemPool::ring_[16] (16 × 4 MB carveout 环形 fd 队列)",
                "totalLabel": "64 MB (16×4MB)",
                "ringFootLabel": "DmabufHeapMemPool: 16 个独立 4MB carveout dma_buf fd 环形队列 (总计 64 MB)",
                "memStack": [
                  {
                    "edge": "top",
                    "range": "ring_[15] fd=35 [4 MB]",
                    "size": "4 MB",
                    "desc": "carveout-heap-cacheable 尾部环形槽",
                    "pill": "tail_"
                  },
                  {
                    "range": "ring_[1..14] fd=21..34",
                    "size": "56 MB",
                    "desc": "14 个常驻 cacheable dma_buf fd",
                    "pill": "in-pool"
                  },
                  {
                    "edge": "bot",
                    "range": "ring_[0] fd=20 [4 MB]",
                    "size": "4 MB",
                    "desc": "carveout-heap-cacheable 首号弹出槽",
                    "pill": "head_"
                  }
                ],
                "loc": "packages/libdmabufheap/BufferAllocator.cpp:132-179"
              },
              "structs": [
                {
                  "structId": "DmabufHeapMemPool",
                  "highlightFields": [
                    "ring_",
                    "capacity_",
                    "head_",
                    "tail_",
                    "items_",
                    "slots_"
                  ],
                  "overrides": {
                    "capacity_": "16 (4MB×16=64MB)",
                    "items_": "sem=16",
                    "slots_": "sem=0"
                  },
                  "runtimeDeps": {
                    "ring_": {
                      "structId": "dma_buf",
                      "isListHead": true,
                      "headName": "ring_[16]",
                      "badge": "16×4MB ring",
                      "listNodes": [
                        {
                          "nodeName": "ring_[0] (fd=20)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=20 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[1] (fd=21)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=21 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[2] (fd=22)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=22 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[3] (fd=23)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=23 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[4] (fd=24)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=24 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[5] (fd=25)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=25 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[6] (fd=26)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=26 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[7] (fd=27)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=27 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[8] (fd=28)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=28 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[9] (fd=29)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=29 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[10] (fd=30)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=30 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[11] (fd=31)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=31 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[12] (fd=32)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=32 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[13] (fd=33)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=33 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[14] (fd=34)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=34 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[15] (fd=35)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=35 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        }
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "dev": [
                  "+ /dev/dma_heap/carveout-heap-cacheable",
                  "/dev/hx2800 [c 249:0]"
                ],
                "proc": [
                  "+ /proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "+ /sys/kernel/dmabuf/buffers [16×4MB=64MB]"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "focusBay": "genpool"
          },
          {
            "label": "2/4 jpeg_encode_common(配置+分配)",
            "funcKey": "taco_jenc_interface_c:taco_jenc_encode",
            "func": "taco_jenc_encode",
            "file": "source/jpeg/taco_jenc_interface.c",
            "sig": "tacoEncRet taco_jenc_encode(jpeg_handle_t *handle, jpeg_config_t *config)",
            "activeNodeIdx": 1,
            "hl": [
              839,
              848
            ],
            "note": "AST 链：jpeg_encode_common 调 ffmpeg_specific → acquire_instance → SetPictureSize → Alloc In/Out。",
            "modelState": {
              "genpool": {
                "mode": "dmabuf_pool",
                "lit": "alloc",
                "litIdx": 0,
                "headIdx": 1,
                "tailIdx": 0,
                "itemsSem": 15,
                "slotsSem": 1,
                "ringSlots": [
                  {
                    "idx": 0,
                    "fd": 20,
                    "state": "popped"
                  },
                  {
                    "idx": 1,
                    "fd": 21,
                    "state": "avail"
                  },
                  {
                    "idx": 2,
                    "fd": 22,
                    "state": "avail"
                  },
                  {
                    "idx": 3,
                    "fd": 23,
                    "state": "avail"
                  },
                  {
                    "idx": 4,
                    "fd": 24,
                    "state": "avail"
                  },
                  {
                    "idx": 5,
                    "fd": 25,
                    "state": "avail"
                  },
                  {
                    "idx": 6,
                    "fd": 26,
                    "state": "avail"
                  },
                  {
                    "idx": 7,
                    "fd": 27,
                    "state": "avail"
                  },
                  {
                    "idx": 8,
                    "fd": 28,
                    "state": "avail"
                  },
                  {
                    "idx": 9,
                    "fd": 29,
                    "state": "avail"
                  },
                  {
                    "idx": 10,
                    "fd": 30,
                    "state": "avail"
                  },
                  {
                    "idx": 11,
                    "fd": 31,
                    "state": "avail"
                  },
                  {
                    "idx": 12,
                    "fd": 32,
                    "state": "avail"
                  },
                  {
                    "idx": 13,
                    "fd": 33,
                    "state": "avail"
                  },
                  {
                    "idx": 14,
                    "fd": 34,
                    "state": "avail"
                  },
                  {
                    "idx": 15,
                    "fd": 35,
                    "state": "avail"
                  }
                ],
                "hdrLabel": "GenPoolMemory3D · DmabufHeapMemPool::ring_[16]",
                "panelTitle": "DmabufHeapMemPool::ring_[16] (16 × 4 MB carveout 环形 fd 队列)",
                "totalLabel": "64 MB (16×4MB)",
                "ringFootLabel": "DmabufHeapMemPool: 16 个独立 4MB carveout dma_buf fd 环形队列 (总计 64 MB)",
                "memStack": [
                  {
                    "edge": "top",
                    "range": "ring_[15] fd=35 [4 MB]",
                    "size": "4 MB",
                    "desc": "carveout-heap-cacheable 尾部环形槽",
                    "pill": "tail_"
                  },
                  {
                    "range": "ring_[1..14] fd=21..34",
                    "size": "56 MB",
                    "desc": "14 个常驻 cacheable dma_buf fd",
                    "pill": "in-pool"
                  },
                  {
                    "edge": "bot",
                    "range": "ring_[0] fd=20 [4 MB]",
                    "size": "4 MB",
                    "desc": "carveout-heap-cacheable 首号弹出槽",
                    "pill": "head_"
                  }
                ],
                "loc": "packages/libdmabufheap/BufferAllocator.cpp:132-179"
              },
              "structs": [
                {
                  "structId": "JpegEncPool",
                  "highlightFields": [
                    "count",
                    "core_ids[TACO_ENC_MAX_CORES]",
                    "instances[TACO_ENC_MAX_CORES]"
                  ],
                  "overrides": {
                    "count": "2",
                    "core_ids[TACO_ENC_MAX_CORES]": "[0, 1]"
                  },
                  "runtimeDeps": {
                    "instances[TACO_ENC_MAX_CORES]": {
                      "structId": "jpeg_handle_t",
                      "badge": "jpeg_handle_t",
                      "highlightFields": [
                        "encoder",
                        "output_blk_id"
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "dev": [
                  "+ /dev/dma_heap/carveout-heap-cacheable",
                  "/dev/hx2800 [c 249:0]"
                ],
                "proc": [
                  "+ /proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "+ /sys/kernel/dmabuf/buffers [16×4MB=64MB]"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "focusBay": "genpool"
          },
          {
            "label": "3/4 取流并更新 jfifSize",
            "funcKey": "taco_jenc_interface_c:taco_jenc_get_encoded_stream",
            "func": "taco_jenc_get_encoded_stream",
            "file": "source/jpeg/taco_jenc_interface.c",
            "sig": "tacoEncRet taco_jenc_get_encoded_stream(jpeg_handle_t *handle, TacoJencStream *stream_data)",
            "activeNodeIdx": 2,
            "hl": [
              902,
              914,
              915
            ],
            "note": "返回 JFIF 字节数、output fd/pVirAddr，若跨 4GB 段则返回 g_dma_pool 拷贝地址。",
            "modelState": {
              "genpool": {
                "mode": "dmabuf_pool",
                "lit": "alloc",
                "litIdx": 0,
                "headIdx": 1,
                "tailIdx": 0,
                "itemsSem": 15,
                "slotsSem": 1,
                "ringSlots": [
                  {
                    "idx": 0,
                    "fd": 20,
                    "state": "popped"
                  },
                  {
                    "idx": 1,
                    "fd": 21,
                    "state": "avail"
                  },
                  {
                    "idx": 2,
                    "fd": 22,
                    "state": "avail"
                  },
                  {
                    "idx": 3,
                    "fd": 23,
                    "state": "avail"
                  },
                  {
                    "idx": 4,
                    "fd": 24,
                    "state": "avail"
                  },
                  {
                    "idx": 5,
                    "fd": 25,
                    "state": "avail"
                  },
                  {
                    "idx": 6,
                    "fd": 26,
                    "state": "avail"
                  },
                  {
                    "idx": 7,
                    "fd": 27,
                    "state": "avail"
                  },
                  {
                    "idx": 8,
                    "fd": 28,
                    "state": "avail"
                  },
                  {
                    "idx": 9,
                    "fd": 29,
                    "state": "avail"
                  },
                  {
                    "idx": 10,
                    "fd": 30,
                    "state": "avail"
                  },
                  {
                    "idx": 11,
                    "fd": 31,
                    "state": "avail"
                  },
                  {
                    "idx": 12,
                    "fd": 32,
                    "state": "avail"
                  },
                  {
                    "idx": 13,
                    "fd": 33,
                    "state": "avail"
                  },
                  {
                    "idx": 14,
                    "fd": 34,
                    "state": "avail"
                  },
                  {
                    "idx": 15,
                    "fd": 35,
                    "state": "avail"
                  }
                ],
                "hdrLabel": "GenPoolMemory3D · DmabufHeapMemPool::ring_[16]",
                "panelTitle": "DmabufHeapMemPool::ring_[16] (16 × 4 MB carveout 环形 fd 队列)",
                "totalLabel": "64 MB (16×4MB)",
                "ringFootLabel": "DmabufHeapMemPool: 16 个独立 4MB carveout dma_buf fd 环形队列 (总计 64 MB)",
                "memStack": [
                  {
                    "edge": "top",
                    "range": "ring_[15] fd=35 [4 MB]",
                    "size": "4 MB",
                    "desc": "carveout-heap-cacheable 尾部环形槽",
                    "pill": "tail_"
                  },
                  {
                    "range": "ring_[1..14] fd=21..34",
                    "size": "56 MB",
                    "desc": "14 个常驻 cacheable dma_buf fd",
                    "pill": "in-pool"
                  },
                  {
                    "edge": "bot",
                    "range": "ring_[0] fd=20 [4 MB]",
                    "size": "4 MB",
                    "desc": "carveout-heap-cacheable 首号弹出槽",
                    "pill": "head_"
                  }
                ],
                "loc": "packages/libdmabufheap/BufferAllocator.cpp:132-179"
              },
              "structs": [
                {
                  "structId": "jpeg_handle_t",
                  "highlightFields": [
                    "encoder",
                    "output_buffer",
                    "output_size",
                    "jfifSize",
                    "output_blk_id"
                  ],
                  "overrides": {
                    "output_blk_id": "ring_[0] fd=20",
                    "jfifSize": "JPEG 字节数"
                  },
                  "runtimeDeps": {
                    "encoder": {
                      "structId": "jpegInstance_s",
                      "badge": "jpegInstance_s",
                      "highlightFields": [
                        "encStatus",
                        "asic",
                        "output_dmabuf_fd"
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "dev": [
                  "+ /dev/dma_heap/carveout-heap-cacheable",
                  "/dev/hx2800 [c 249:0]"
                ],
                "proc": [
                  "+ /proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "+ /sys/kernel/dmabuf/buffers [16×4MB=64MB]"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "focusBay": "genpool"
          },
          {
            "label": "4/4 release / destroy 释放池",
            "funcKey": "taco_jenc_interface_c:taco_jenc_release_stream_data",
            "func": "taco_jenc_release_stream_data",
            "file": "source/jpeg/taco_jenc_interface.c",
            "sig": "tacoEncRet taco_jenc_release_stream_data(jpeg_handle_t *handle, TacoJencStream *stream_data)",
            "activeNodeIdx": 3,
            "hl": [
              928,
              935
            ],
            "note": "output_dedicated=1 走 close(fd)；否则归还 64MB (16×4MB) pool；taco_jenc_destroy → jpeg_pool_cleanup → JpegEncRelease。",
            "modelState": {
              "genpool": {
                "mode": "dmabuf_pool",
                "lit": "chunk",
                "litIdx": -1,
                "headIdx": 1,
                "tailIdx": 1,
                "itemsSem": 16,
                "slotsSem": 0,
                "ringSlots": [
                  {
                    "idx": 0,
                    "fd": 20,
                    "state": "avail"
                  },
                  {
                    "idx": 1,
                    "fd": 21,
                    "state": "avail"
                  },
                  {
                    "idx": 2,
                    "fd": 22,
                    "state": "avail"
                  },
                  {
                    "idx": 3,
                    "fd": 23,
                    "state": "avail"
                  },
                  {
                    "idx": 4,
                    "fd": 24,
                    "state": "avail"
                  },
                  {
                    "idx": 5,
                    "fd": 25,
                    "state": "avail"
                  },
                  {
                    "idx": 6,
                    "fd": 26,
                    "state": "avail"
                  },
                  {
                    "idx": 7,
                    "fd": 27,
                    "state": "avail"
                  },
                  {
                    "idx": 8,
                    "fd": 28,
                    "state": "avail"
                  },
                  {
                    "idx": 9,
                    "fd": 29,
                    "state": "avail"
                  },
                  {
                    "idx": 10,
                    "fd": 30,
                    "state": "avail"
                  },
                  {
                    "idx": 11,
                    "fd": 31,
                    "state": "avail"
                  },
                  {
                    "idx": 12,
                    "fd": 32,
                    "state": "avail"
                  },
                  {
                    "idx": 13,
                    "fd": 33,
                    "state": "avail"
                  },
                  {
                    "idx": 14,
                    "fd": 34,
                    "state": "avail"
                  },
                  {
                    "idx": 15,
                    "fd": 35,
                    "state": "avail"
                  }
                ],
                "hdrLabel": "GenPoolMemory3D · DmabufHeapMemPool::ring_[16]",
                "panelTitle": "DmabufHeapMemPool::ring_[16] (16 × 4 MB carveout 环形 fd 队列)",
                "totalLabel": "64 MB (16×4MB)",
                "ringFootLabel": "DmabufHeapMemPool: 16 个独立 4MB carveout dma_buf fd 环形队列 (总计 64 MB)",
                "memStack": [
                  {
                    "edge": "top",
                    "range": "ring_[15] fd=35 [4 MB]",
                    "size": "4 MB",
                    "desc": "carveout-heap-cacheable 尾部环形槽",
                    "pill": "tail_"
                  },
                  {
                    "range": "ring_[1..14] fd=21..34",
                    "size": "56 MB",
                    "desc": "14 个常驻 cacheable dma_buf fd",
                    "pill": "in-pool"
                  },
                  {
                    "edge": "bot",
                    "range": "ring_[0] fd=20 [4 MB]",
                    "size": "4 MB",
                    "desc": "carveout-heap-cacheable 首号弹出槽",
                    "pill": "head_"
                  }
                ],
                "loc": "packages/libdmabufheap/BufferAllocator.cpp:132-179"
              },
              "structs": [
                {
                  "structId": "DmabufHeapMemPool",
                  "highlightFields": [
                    "ring_",
                    "head_",
                    "tail_",
                    "items_",
                    "slots_"
                  ],
                  "overrides": {
                    "head_": "1",
                    "tail_": "1 (Push 归还完毕)",
                    "items_": "sem=16",
                    "slots_": "sem=0"
                  },
                  "runtimeDeps": {
                    "ring_": {
                      "structId": "dma_buf",
                      "isListHead": true,
                      "headName": "ring_[16]",
                      "badge": "16×4MB ring",
                      "listNodes": [
                        {
                          "nodeName": "ring_[0] (fd=20)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=20 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[1] (fd=21)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=21 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[2] (fd=22)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=22 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[3] (fd=23)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=23 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[4] (fd=24)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=24 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[5] (fd=25)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=25 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[6] (fd=26)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=26 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[7] (fd=27)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=27 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[8] (fd=28)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=28 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[9] (fd=29)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=29 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[10] (fd=30)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=30 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[11] (fd=31)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=31 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[12] (fd=32)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=32 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[13] (fd=33)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=33 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[14] (fd=34)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=34 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        },
                        {
                          "nodeName": "ring_[15] (fd=35)",
                          "lit": false,
                          "highlightFields": [
                            "size",
                            "file",
                            "ops",
                            "exp_name"
                          ],
                          "overrides": {
                            "size": "4 MB (4,194,304 B)",
                            "exp_name": "\"carveout-heap-cacheable\"",
                            "file": "fd=35 (anon_inode:dmabuf)",
                            "ops": "&carveout_heap_buf_ops"
                          }
                        }
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "dev": [
                  "/dev/dma_heap/carveout-heap-cacheable [Push]"
                ],
                "proc": [
                  "/proc/self/fd/20 -> dmabuf:4MB [in-pool]"
                ],
                "sys": [
                  "/sys/kernel/dmabuf/buffers [16×4MB=64MB]"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "focusBay": "genpool"
          }
        ]
      },
      "ch_jenc_elf_umap": {
        "id": "ch_jenc_elf_umap",
        "title": "ELF析构与UMAP回调: jpeg_library_cleanup (.fini_array) → jpeg_dma_cleanup & venc_jpeg_get_fps",
        "mounts": [
          "genpool",
          "struct",
          "procfs_sys",
          "shell"
        ],
        "mountNames": [
          "GenPoolMemory3D",
          "StructTower3D",
          "ProcSysFsTree3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "internal_only",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "ELF动态库卸载析构\n(.fini_array)",
          "summary": "__attribute__((destructor)) 修饰函数：进程 exit() 或 dlclose(libenc24.so) 时由动态链接器 .fini_array 自动触发回收资源",
          "triggerSteps": [
            {
              "lbl": "ELF0: exit() / dlclose()",
              "depth": 0,
              "loc": "glibc ELF .fini_array 段",
              "desc": "进程退出或卸载共享库时由运行库自动触发。"
            },
            {
              "lbl": "ELF1: __attribute__((destructor))",
              "depth": 1,
              "loc": "taco_venc_api.c:126 · taco_jenc_interface.c:364",
              "desc": "清理进程级 DMA BufferAllocator 句柄与 g_dma_pool 映射。"
            }
          ],
          "libs": [],
          "targetLabel": "ld-linux .fini_array 自动执行 (process teardown)"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "jpeg_library_cleanup",
            "funcKey": "taco_jenc_interface_c:jpeg_library_cleanup",
            "line": "source/jpeg/taco_jenc_interface.c:364",
            "params": [
              {
                "name": "jpeg_library_cleanup(void",
                "type": "(destructor)) static void",
                "val": "live(jpeg_library_cleanup(void)",
                "note": "C 原生签名形参: (destructor)) static void jpeg_library_cleanup(void"
              }
            ]
          },
          {
            "fn": "venc_jpeg_get_fps",
            "funcKey": "taco_jenc_interface_c:venc_jpeg_get_fps",
            "line": "source/jpeg/taco_jenc_interface.c:333",
            "params": [
              {
                "name": "buf",
                "type": "char *",
                "val": "live(buf)",
                "note": "C 原生签名形参: char *buf"
              },
              {
                "name": "size",
                "type": "int",
                "val": "live(size)",
                "note": "C 原生签名形参: int size"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "调用时序"
          }
        ],
        "beats": [
          {
            "label": "1/2 .fini_array library_cleanup",
            "funcKey": "taco_jenc_interface_c:jpeg_library_cleanup",
            "func": "jpeg_library_cleanup",
            "file": "source/jpeg/taco_jenc_interface.c",
            "sig": "__attribute__((destructor)) static void jpeg_library_cleanup(void)",
            "activeNodeIdx": 0,
            "hl": [
              364,
              367
            ],
            "note": "__attribute__((destructor)) 调 jpeg_dma_cleanup 回收共享 DMA 池。",
            "modelState": {
              "genpool": {
                "mode": "dmabuf_pool",
                "lit": "free",
                "litIdx": -1,
                "headIdx": 0,
                "tailIdx": 0,
                "itemsSem": 0,
                "slotsSem": 16,
                "ringSlots": [
                  {
                    "idx": 0,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 1,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 2,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 3,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 4,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 5,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 6,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 7,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 8,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 9,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 10,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 11,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 12,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 13,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 14,
                    "fd": -1,
                    "state": "empty"
                  },
                  {
                    "idx": 15,
                    "fd": -1,
                    "state": "empty"
                  }
                ],
                "hdrLabel": "GenPoolMemory3D · DmabufHeapMemPool::ring_[16]",
                "panelTitle": "DmabufHeapMemPool::ring_[16] (16 × 4 MB carveout 环形 fd 队列)",
                "totalLabel": "0 MB (已全部 close)",
                "ringFootLabel": "DmabufHeapMemPool: 已 close(fd) & 销毁",
                "memStack": [
                  {
                    "edge": "top",
                    "range": "ring_[15] fd=35 [4 MB]",
                    "size": "4 MB",
                    "desc": "carveout-heap-cacheable 尾部环形槽",
                    "pill": "tail_"
                  },
                  {
                    "range": "ring_[1..14] fd=21..34",
                    "size": "56 MB",
                    "desc": "14 个常驻 cacheable dma_buf fd",
                    "pill": "in-pool"
                  },
                  {
                    "edge": "bot",
                    "range": "ring_[0] fd=20 [4 MB]",
                    "size": "4 MB",
                    "desc": "carveout-heap-cacheable 首号弹出槽",
                    "pill": "head_"
                  }
                ],
                "loc": "packages/libdmabufheap/BufferAllocator.cpp:132-179"
              },
              "structs": [
                {
                  "structId": "DmabufHeapMemPool",
                  "highlightFields": [
                    "ring_",
                    "capacity_",
                    "items_"
                  ],
                  "overrides": {
                    "ring_": "close(fd) × 16",
                    "capacity_": "0 (已释放)"
                  }
                }
              ],
              "shell": {
                "dev": [
                  "- /dev/dma_heap/carveout-heap-cacheable"
                ],
                "proc": [
                  "- /proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "- /sys/kernel/dmabuf/buffers [0MB]"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "focusBay": "genpool"
          },
          {
            "label": "2/2 UMAP_ATTR jpeg/frame_rate",
            "funcKey": "taco_jenc_interface_c:venc_jpeg_get_fps",
            "func": "venc_jpeg_get_fps",
            "file": "source/jpeg/taco_jenc_interface.c",
            "sig": "static int venc_jpeg_get_fps(char *buf, int size)",
            "activeNodeIdx": 1,
            "hl": [
              333,
              333
            ],
            "note": "UMAP_ATTR 宏注册回调，报告 JPEG 编码实时 fps。",
            "modelState": {
              "procfs": {
                "hdrLabel": "ProcSysFsTree3D (/proc/umap/venc/jpeg/frame_rate)",
                "desc": "通过 /dev/umap misc 读取 /proc/umap/venc/jpeg/frame_rate 实时帧率统计。",
                "nodes": [
                  {
                    "label": "/proc/umap/\n(目录)",
                    "kind": "dir",
                    "pos": [
                      -3.5,
                      2.95
                    ]
                  },
                  {
                    "label": "/proc/umap/\nvenc/",
                    "kind": "dir",
                    "pos": [
                      3.5,
                      2.95
                    ]
                  },
                  {
                    "label": "venc/jpeg/\nframe_rate",
                    "kind": "file",
                    "lit": true,
                    "pos": [
                      -3.5,
                      0.25
                    ]
                  },
                  {
                    "label": "venc_jpeg_get_fps()\n[seq_file读]",
                    "kind": "cb",
                    "lit": true,
                    "pos": [
                      3.5,
                      0.25
                    ]
                  }
                ],
                "links": [
                  [
                    0,
                    1,
                    "tree"
                  ],
                  [
                    1,
                    2,
                    "tree"
                  ],
                  [
                    2,
                    3,
                    "cb"
                  ]
                ]
              },
              "shell": {
                "dev": [
                  "/dev/umap [misc 10:124]"
                ],
                "proc": [
                  "/proc/umap/venc/jpeg/frame_rate"
                ],
                "sys": [
                  "/sys/class/misc/umap/"
                ]
              }
            },
            "mounts": [
              "procfs_sys",
              "shell"
            ],
            "focusBay": "procfs"
          }
        ]
      },
      "ch_jenc_legacy_standalone": {
        "id": "ch_jenc_legacy_standalone",
        "title": "独立遗留封装 (0 callers): jpeg_encoder_open / encode / close",
        "mounts": [
          "list",
          "shell"
        ],
        "mountNames": [
          "LinkedList1DStrip3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "standalone",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "∅ 无上层调用\n(0 AST callers)",
          "summary": "全仓 AST 检出 0 个调用者 (legacy wrapper stubs calling taco_jenc_*)",
          "triggerSteps": [],
          "libs": [],
          "targetLabel": "0 上层调用方"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "jpeg_encoder_open",
            "funcKey": "taco_jenc_interface_c:jpeg_encoder_open",
            "line": "source/jpeg/taco_jenc_interface.c:995",
            "params": [
              {
                "name": "handle",
                "type": "jpeg_handle_t *",
                "val": "jfifSize,pool_id",
                "note": "JPEG 运行池与输出长度句柄",
                "structId": "jpeg_handle_t"
              }
            ]
          },
          {
            "fn": "jpeg_encoder_encode",
            "funcKey": "taco_jenc_interface_c:jpeg_encoder_encode",
            "line": "source/jpeg/taco_jenc_interface.c:999",
            "params": [
              {
                "name": "handle",
                "type": "jpeg_handle_t *",
                "val": "jfifSize,pool_id",
                "note": "JPEG 运行池与输出长度句柄",
                "structId": "jpeg_handle_t"
              },
              {
                "name": "config",
                "type": "jpeg_config_t *",
                "val": "hi32=0x0..1,q=85",
                "note": "JPEG 物理地址与偏置包",
                "structId": "jpeg_config_t"
              }
            ]
          },
          {
            "fn": "jpeg_encoder_close",
            "funcKey": "taco_jenc_interface_c:jpeg_encoder_close",
            "line": "source/jpeg/taco_jenc_interface.c:1004",
            "params": [
              {
                "name": "handle",
                "type": "jpeg_handle_t *",
                "val": "jfifSize,pool_id",
                "note": "JPEG 运行池与输出长度句柄",
                "structId": "jpeg_handle_t"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "调用时序"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "调用时序"
          }
        ],
        "beats": [
          {
            "label": "1/3 jpeg_encoder_open (0 callers)",
            "funcKey": "taco_jenc_interface_c:jpeg_encoder_open",
            "func": "jpeg_encoder_open",
            "file": "source/jpeg/taco_jenc_interface.c",
            "sig": "tacoEncRet jpeg_encoder_open(jpeg_handle_t *handle)",
            "activeNodeIdx": 0,
            "hl": [
              995,
              996
            ],
            "note": "全仓无任何上游 App/.so 调用该历史符号，仅内部薄包 taco_jenc_create。",
            "modelState": {
              "shell": {
                "dev": [
                  "+ /dev/dma_heap/carveout-heap-cacheable",
                  "/dev/hx2800 [c 249:0]"
                ],
                "proc": [
                  "+ /proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "+ /sys/kernel/dmabuf/buffers [16×4MB=64MB]"
                ]
              }
            },
            "mounts": [
              "list",
              "shell"
            ]
          },
          {
            "label": "2/3 jpeg_encoder_encode (0 callers)",
            "funcKey": "taco_jenc_interface_c:jpeg_encoder_encode",
            "func": "jpeg_encoder_encode",
            "file": "source/jpeg/taco_jenc_interface.c",
            "sig": "tacoEncRet jpeg_encoder_encode(jpeg_handle_t *handle, jpeg_config_t *config)",
            "activeNodeIdx": 1,
            "hl": [
              999,
              1001
            ],
            "note": "全仓无任何上游调用，仅转发 taco_jenc_encode。",
            "modelState": {
              "shell": {
                "dev": [
                  "+ /dev/dma_heap/carveout-heap-cacheable",
                  "/dev/hx2800 [c 249:0]"
                ],
                "proc": [
                  "+ /proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "+ /sys/kernel/dmabuf/buffers [16×4MB=64MB]"
                ]
              }
            },
            "mounts": [
              "list",
              "shell"
            ]
          },
          {
            "label": "3/3 jpeg_encoder_close (0 callers)",
            "funcKey": "taco_jenc_interface_c:jpeg_encoder_close",
            "func": "jpeg_encoder_close",
            "file": "source/jpeg/taco_jenc_interface.c",
            "sig": "tacoEncRet jpeg_encoder_close(jpeg_handle_t *handle)",
            "activeNodeIdx": 2,
            "hl": [
              1004,
              1005
            ],
            "note": "全仓无任何上游调用，仅转发 taco_jenc_destroy。",
            "modelState": {
              "shell": {
                "dev": [
                  "+ /dev/dma_heap/carveout-heap-cacheable",
                  "/dev/hx2800 [c 249:0]"
                ],
                "proc": [
                  "+ /proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "+ /sys/kernel/dmabuf/buffers [16×4MB=64MB]"
                ]
              }
            },
            "mounts": [
              "list",
              "shell"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "h264_enc_api_c",
    "path": "source/h264/H264EncApi.c",
    "shortName": "H264EncApi.c",
    "obj": "H264EncApi.o",
    "isKernel": false,
    "prov": "modified",
    "summary": "【TACO修改 · H1 H.264 主编码引擎 (21 AST函数)】区分真实 FFmpeg/taco_venc 运行调用组 vs 仅由 H264TestBench.c 直调的查询/TestId 接口。",
    "defaultChainId": "ch_h264_encode",
    "outline": [
      {
        "fn": "H264EncGetApiVersion",
        "funcKey": "h264_enc_api_c:H264EncGetApiVersion",
        "line": 109,
        "chainId": "ch_h264_testbench_api",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncGetBuild",
        "funcKey": "h264_enc_api_c:H264EncGetBuild",
        "line": 127,
        "chainId": "ch_h264_testbench_api",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncInit",
        "funcKey": "h264_enc_api_c:H264EncInit",
        "line": 148,
        "chainId": "ch_h264_encode",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncRelease",
        "funcKey": "h264_enc_api_c:H264EncRelease",
        "line": 222,
        "chainId": "ch_h264_encode",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "PpRelease",
        "funcKey": "h264_enc_api_c:PpRelease",
        "line": 259,
        "chainId": "ch_h264_encode",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncSetCodingCtrl",
        "funcKey": "h264_enc_api_c:H264EncSetCodingCtrl",
        "line": 299,
        "chainId": "ch_h264_encode",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncGetCodingCtrl",
        "funcKey": "h264_enc_api_c:H264EncGetCodingCtrl",
        "line": 590,
        "chainId": "ch_h264_encode",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncSetRateCtrl",
        "funcKey": "h264_enc_api_c:H264EncSetRateCtrl",
        "line": 675,
        "chainId": "ch_h264_encode",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncGetRateCtrl",
        "funcKey": "h264_enc_api_c:H264EncGetRateCtrl",
        "line": 880,
        "chainId": "ch_h264_testbench_api",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "VSCheckSize",
        "funcKey": "h264_enc_api_c:VSCheckSize",
        "line": 934,
        "chainId": "ch_h264_encode",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncSetPreProcessing",
        "funcKey": "h264_enc_api_c:H264EncSetPreProcessing",
        "line": 965,
        "chainId": "ch_h264_encode",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncGetPreProcessing",
        "funcKey": "h264_enc_api_c:H264EncGetPreProcessing",
        "line": 1162,
        "chainId": "ch_h264_encode",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncSetSeiUserData",
        "funcKey": "h264_enc_api_c:H264EncSetSeiUserData",
        "line": 1222,
        "chainId": "ch_h264_testbench_api",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncStrmStart",
        "funcKey": "h264_enc_api_c:H264EncStrmStart",
        "line": 1270,
        "chainId": "ch_h264_encode",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncStrmEncode",
        "funcKey": "h264_enc_api_c:H264EncStrmEncode",
        "line": 1475,
        "chainId": "ch_h264_encode",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncStrmEnd",
        "funcKey": "h264_enc_api_c:H264EncStrmEnd",
        "line": 2225,
        "chainId": "ch_h264_encode",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264AddNaluSize",
        "funcKey": "h264_enc_api_c:H264AddNaluSize",
        "line": 2314,
        "chainId": "ch_h264_encode",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264PrefixNal",
        "funcKey": "h264_enc_api_c:H264PrefixNal",
        "line": 2328,
        "chainId": "ch_h264_testbench_api",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncGetBitsPerPixel",
        "funcKey": "h264_enc_api_c:H264EncGetBitsPerPixel",
        "line": 2350,
        "chainId": "ch_h264_encode",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncSetTestId",
        "funcKey": "h264_enc_api_c:H264EncSetTestId",
        "line": 2386,
        "chainId": "ch_h264_testbench_api",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "H264EncGetMbInfo",
        "funcKey": "h264_enc_api_c:H264EncGetMbInfo",
        "line": 2414,
        "chainId": "ch_h264_testbench_api",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      }
    ],
    "chains": {
      "ch_h264_encode": {
        "id": "ch_h264_encode",
        "title": "FFmpeg/taco_venc → H264EncInit → H264EncStrmStart → H264EncStrmEncode(BeforePicRc/DPB/CodeFrame) → End",
        "mounts": [
          "struct",
          "xarray",
          "anon",
          "shell"
        ],
        "mountNames": [
          "StructTower3D",
          "XArrayDispatchRack3D",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(Userspace实证)",
          "headLabel": "H:FFmpeg (h264_ta)",
          "summary": "taco-ffmpeg (tamediacodec_enc.c:212,227,352,404) & taco_venc_simple_example.c → libenc24.so → H.264/EWL",
          "triggerSteps": [
            {
              "lbl": "U1: h264_ta_init/encode()",
              "depth": 0,
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212,352",
              "desc": "FFmpeg H.264 硬件编码线程送入 YUV DMA-BUF 并轮询输出 NALU。"
            },
            {
              "lbl": "U2: ta_venc_* → taco_venc_*",
              "depth": 1,
              "loc": "source/common/taco-common.c:24,134",
              "desc": "经 Unified Tier-1 路由至 H.264 Tier-2 管理层与 H1 核心库。"
            }
          ],
          "libs": [
            {
              "shortName": "libavcodec.so\n(tamediacodec)",
              "badge": "libavcodec.so (FFmpeg TA)",
              "kind": "so",
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212",
              "desc": "TA FFmpeg 硬件编码适配层（h264_ta / jpeg_ta），唯一调 libenc24 Tier-1 ta_venc_* 接口。"
            },
            {
              "shortName": "libenc24.so\n(ta_venc/H1)",
              "badge": "libenc24.so",
              "kind": "bridge",
              "loc": "packages/libenc24/CMakeLists.txt:69 · linux_reference/Makefile:248",
              "desc": "硬件视频编码动态库：提供 Tier-1 (ta_venc_*)、Tier-2 (taco_venc/jenc)、H1 SDK 与 EWL 用户态驱动层。"
            },
            {
              "shortName": "libdmabufheap.so\n(carveout-cache)",
              "badge": "libdmabufheap.so",
              "kind": "so",
              "loc": "packages/libdmabufheap/BufferAllocator.cpp · EncAsicSyncBeforeStart",
              "desc": "DMA-BUF 物理连续内存分配与 D-Cache Flush/Refresh 同步库（USE_TACOSYS=y 时由 EWL/taco_venc 调入）。"
            }
          ],
          "targetLabel": "libenc24.so :: H.264 128路 / H1 引擎"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "H264EncInit",
            "funcKey": "h264_enc_api_c:H264EncInit",
            "line": "source/h264/H264EncApi.c:148",
            "params": [
              {
                "name": "pEncCfg",
                "type": "const H264EncConfig *",
                "val": "live(pEncCfg)",
                "note": "C 原生签名形参: const H264EncConfig * pEncCfg"
              },
              {
                "name": "instAddr",
                "type": "H264EncInst *",
                "val": "live(instAddr)",
                "note": "C 原生签名形参: H264EncInst * instAddr"
              },
              {
                "name": "devid",
                "type": "unsigned int",
                "val": "live(devid)",
                "note": "C 原生签名形参: unsigned int devid"
              }
            ]
          },
          {
            "fn": "H264EncStrmStart",
            "funcKey": "h264_enc_api_c:H264EncStrmStart",
            "line": "source/h264/H264EncApi.c:1270",
            "params": [
              {
                "name": "inst",
                "type": "H264EncInst",
                "val": "live(inst)",
                "note": "C 原生签名形参: H264EncInst inst"
              },
              {
                "name": "pEncIn",
                "type": "const H264EncIn *",
                "val": "live(pEncIn)",
                "note": "C 原生签名形参: const H264EncIn * pEncIn"
              },
              {
                "name": "pEncOut",
                "type": "H264EncOut *",
                "val": "live(pEncOut)",
                "note": "C 原生签名形参: H264EncOut * pEncOut"
              }
            ]
          },
          {
            "fn": "H264EncStrmEncode",
            "funcKey": "h264_enc_api_c:H264EncStrmEncode",
            "line": "source/h264/H264EncApi.c:1475",
            "params": [
              {
                "name": "inst",
                "type": "H264EncInst",
                "val": "live(inst)",
                "note": "C 原生签名形参: H264EncInst inst"
              },
              {
                "name": "pEncIn",
                "type": "const H264EncIn *",
                "val": "live(pEncIn)",
                "note": "C 原生签名形参: const H264EncIn * pEncIn"
              },
              {
                "name": "pEncOut",
                "type": "H264EncOut *",
                "val": "live(pEncOut)",
                "note": "C 原生签名形参: H264EncOut * pEncOut"
              },
              {
                "name": "sliceReadyCbFunc",
                "type": "H264EncSliceReadyCallBackFunc",
                "val": "live(sliceReadyCbFunc)",
                "note": "C 原生签名形参: H264EncSliceReadyCallBackFunc sliceReadyCbFunc"
              },
              {
                "name": "pAppData",
                "type": "void *",
                "val": "live(pAppData)",
                "note": "C 原生签名形参: void * pAppData"
              }
            ]
          },
          {
            "fn": "H264EncRelease",
            "funcKey": "h264_enc_api_c:H264EncRelease",
            "line": "source/h264/H264EncApi.c:222",
            "params": [
              {
                "name": "inst",
                "type": "H264EncInst",
                "val": "live(inst)",
                "note": "C 原生签名形参: H264EncInst inst"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "调用时序"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "调用时序"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "dispatch",
            "label": "调用时序"
          }
        ],
        "beats": [
          {
            "label": "1/4 H264EncInit → EWLReadAsicID + H264Init",
            "funcKey": "h264_enc_api_c:H264EncInit",
            "func": "H264EncInit",
            "file": "source/h264/H264EncApi.c",
            "sig": "H264EncRet H264EncInit(const H264EncConfig * pEncCfg, H264EncInst * instAddr, unsigned int devid)",
            "activeNodeIdx": 0,
            "hl": [
              148,
              181,
              188,
              195
            ],
            "note": "AST 链：H264EncInit → EWLReadAsicID (核验HWID) → H264CheckCfg → H264Init 初始化 h264Instance_s。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "structs": [
                {
                  "structId": "h264Instance_s",
                  "highlightFields": [
                    "encStatus",
                    "asic",
                    "preProcess",
                    "picBuffer",
                    "rateControl"
                  ],
                  "runtimeDeps": {
                    "asic": {
                      "structId": "asicData_s",
                      "badge": "ASIC 镜像",
                      "highlightFields": [
                        "ewl",
                        "regs",
                        "internalImageLuma[ASIC_FRAME_BUF_LUM_MAX]"
                      ],
                      "runtimeDeps": {
                        "ewl": {
                          "structId": "hx280ewl_t",
                          "badge": "EWL 句柄",
                          "highlightFields": [
                            "fd_enc",
                            "fd_mem",
                            "pRegBases[EWL_MAX_CORES]",
                            "semids[EWL_MAX_CORES]"
                          ]
                        }
                      }
                    },
                    "preProcess": {
                      "structId": "preProcess_s",
                      "badge": "前处理配置"
                    }
                  }
                }
              ],
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "struct",
              "xarray",
              "shell"
            ],
            "focusBay": "struct"
          },
          {
            "label": "2/4 H264EncStrmStart 生成 SPS/PPS",
            "funcKey": "h264_enc_api_c:H264EncStrmStart",
            "func": "H264EncStrmStart",
            "file": "source/h264/H264EncApi.c",
            "sig": "H264EncRet H264EncStrmStart(H264EncInst inst, const H264EncIn * pEncIn, H264EncOut * pEncOut)",
            "activeNodeIdx": 1,
            "hl": [
              1270,
              1398,
              1399,
              1406
            ],
            "note": "写入序列头 NALU 到输出缓冲并初始化 RC (H264InitRc)。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "SYNC",
                "structId": "fasync_struct",
                "title": "anon_inodefs → dmabuf + eventfd",
                "allocLbl": "DmabufAlloc\n/ evfd(0)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → dmabuf + eventfd",
                "hdrLoc": "ewl_x280_common.c:831 · taco_jenc_interface.c:217",
                "fruitLbl": "anon:dmabuf\n(cacheable)",
                "f2Lbl": "file#2 →\n&dma_buf"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]",
                  "/dev/dma_heap/carveout-heap-cacheable"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]",
                  "/proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/",
                  "/sys/kernel/dmabuf/buffers [64MB]"
                ]
              }
            },
            "mounts": [
              "xarray",
              "anon",
              "shell"
            ]
          },
          {
            "label": "3/4 StrmEncode: RC漏桶→PP→3槽DPB→硬件",
            "funcKey": "h264_enc_api_c:H264EncStrmEncode",
            "func": "H264EncStrmEncode",
            "file": "source/h264/H264EncApi.c",
            "sig": "H264EncRet H264EncStrmEncode(H264EncInst inst, const H264EncIn * pEncIn, H264EncOut * pEncOut, H264EncSliceReadyCallBackFunc sliceReadyCbFunc, void * pAppData)",
            "activeNodeIdx": 2,
            "hl": [
              1475,
              1626
            ],
            "note": "AST 链：H264BeforePicRc (PicSkip漏桶) → EncPreProcess → H264CodeFrame (EWLReserveHw→WaitHwRdy→EWLReleaseHw)。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "SIGRT",
                "structId": "fasync_struct",
                "title": "anon_inodefs → dmabuf + eventfd",
                "allocLbl": "DmabufAlloc\n/ evfd(0)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → dmabuf + eventfd",
                "hdrLoc": "ewl_x280_common.c:831 · taco_jenc_interface.c:217",
                "fruitLbl": "anon:dmabuf\n(cacheable)",
                "f2Lbl": "file#2 →\n&dma_buf"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]",
                  "/dev/dma_heap/carveout-heap-cacheable"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]",
                  "/proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/",
                  "/sys/kernel/dmabuf/buffers [64MB]"
                ]
              }
            },
            "mounts": [
              "xarray",
              "anon",
              "shell"
            ]
          },
          {
            "label": "4/4 StrmEnd / EncRelease / PpRelease",
            "funcKey": "h264_enc_api_c:H264EncRelease",
            "func": "H264EncRelease",
            "file": "source/h264/H264EncApi.c",
            "sig": "H264EncRet H264EncRelease(H264EncInst inst)",
            "activeNodeIdx": 3,
            "hl": [
              222,
              245
            ],
            "note": "结束码流 H264EncStrmEnd 写 EOS 并通过 H264Shutdown/PpShutdown 释放。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": -1,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "released",
                "ioctlLit": "OFFSET",
                "structId": "fasync_struct",
                "title": "anon_inodefs → dmabuf + eventfd",
                "allocLbl": "DmabufAlloc\n/ evfd(0)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → dmabuf + eventfd",
                "hdrLoc": "ewl_x280_common.c:831 · taco_jenc_interface.c:217",
                "fruitLbl": "anon:dmabuf\n(cacheable)",
                "f2Lbl": "file#2 →\n&dma_buf"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "xarray",
              "anon",
              "shell"
            ]
          }
        ]
      },
      "ch_h264_testbench_api": {
        "id": "ch_h264_testbench_api",
        "title": "H264TestBench 直调查询/TestId 接口 (AST实证: FFmpeg 不调本组)",
        "mounts": [
          "xarray",
          "shell"
        ],
        "mountNames": [
          "XArrayDispatchRack3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(Userspace实证)",
          "headLabel": "H:H264TestBench",
          "summary": "H264TestBench.c (h264_testenc 直调低层 H264Enc* 控制/查询接口 · FFmpeg 不调这些接口)",
          "triggerSteps": [
            {
              "lbl": "U1: H264TestBench main()",
              "depth": 0,
              "loc": "libenc24/linux_reference/test/h264/H264TestBench.c:302,1064,2546",
              "desc": "AST 扫描证实本组低层查询/TestId/MBInfo 接口仅由 H264TestBench.c 测试台调用，FFmpeg 未调用！"
            },
            {
              "lbl": "U2: 直连 libenc24.so",
              "depth": 1,
              "loc": "source/h264/H264EncApi.c",
              "desc": "直接链接 libenc24.so 导出的 H264EncGet* / H264EncSetTestId 符号。"
            }
          ],
          "libs": [
            {
              "shortName": "libenc24.so\n(ta_venc/H1)",
              "badge": "libenc24.so",
              "kind": "bridge",
              "loc": "packages/libenc24/CMakeLists.txt:69 · linux_reference/Makefile:248",
              "desc": "硬件视频编码动态库：提供 Tier-1 (ta_venc_*)、Tier-2 (taco_venc/jenc)、H1 SDK 与 EWL 用户态驱动层。"
            }
          ],
          "targetLabel": "libenc24.so :: H264TestBench 直调"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "H264EncGetBuild",
            "funcKey": "h264_enc_api_c:H264EncGetBuild",
            "line": "source/h264/H264EncApi.c:127",
            "params": [
              {
                "name": "devid",
                "type": "unsigned int",
                "val": "live(devid)",
                "note": "C 原生签名形参: unsigned int devid"
              }
            ]
          },
          {
            "fn": "H264EncSetTestId",
            "funcKey": "h264_enc_api_c:H264EncSetTestId",
            "line": "source/h264/H264EncApi.c:2386",
            "params": [
              {
                "name": "inst",
                "type": "H264EncInst",
                "val": "live(inst)",
                "note": "C 原生签名形参: H264EncInst inst"
              },
              {
                "name": "testId",
                "type": "uint32_t",
                "val": "live(testId)",
                "note": "C 原生签名形参: uint32_t testId"
              }
            ]
          },
          {
            "fn": "H264EncGetMbInfo",
            "funcKey": "h264_enc_api_c:H264EncGetMbInfo",
            "line": "source/h264/H264EncApi.c:2414",
            "params": [
              {
                "name": "inst",
                "type": "H264EncInst",
                "val": "live(inst)",
                "note": "C 原生签名形参: H264EncInst inst"
              },
              {
                "name": "pEncOut",
                "type": "H264EncOut *",
                "val": "live(pEncOut)",
                "note": "C 原生签名形参: H264EncOut * pEncOut"
              },
              {
                "name": "mbNum",
                "type": "uint32_t",
                "val": "live(mbNum)",
                "note": "C 原生签名形参: uint32_t mbNum"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "调用时序"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "调用时序"
          }
        ],
        "beats": [
          {
            "label": "1/3 GetBuild / ApiVersion (TestBench)",
            "funcKey": "h264_enc_api_c:H264EncGetBuild",
            "func": "H264EncGetBuild",
            "file": "source/h264/H264EncApi.c",
            "sig": "H264EncBuild H264EncGetBuild(unsigned int devid)",
            "activeNodeIdx": 0,
            "hl": [
              127,
              132
            ],
            "note": "实测仅由 H264TestBench.c 调用：EWLReadAsicID 读硬件特性位返回 SwBuild/HwBuild。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "xarray",
              "shell"
            ]
          },
          {
            "label": "2/3 SetTestId / SetSeiUserData",
            "funcKey": "h264_enc_api_c:H264EncSetTestId",
            "func": "H264EncSetTestId",
            "file": "source/h264/H264EncApi.c",
            "sig": "H264EncRet H264EncSetTestId(H264EncInst inst, uint32_t testId)",
            "activeNodeIdx": 1,
            "hl": [
              2386,
              2386,
              2390,
              2395
            ],
            "note": "测试台注入 TestID 或用户 SEI。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "xarray",
              "shell"
            ]
          },
          {
            "label": "3/3 GetMbInfo (EncAsicGetMvOutput)",
            "funcKey": "h264_enc_api_c:H264EncGetMbInfo",
            "func": "H264EncGetMbInfo",
            "file": "source/h264/H264EncApi.c",
            "sig": "H264EncRet H264EncGetMbInfo(H264EncInst inst, H264EncOut * pEncOut, uint32_t mbNum)",
            "activeNodeIdx": 2,
            "hl": [
              2414,
              2431
            ],
            "note": "读取硬件输出的宏块 MV/SAD 统计（15 处调用均在 H264TestBench.c）。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "xarray",
              "shell"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "enc_jpeg_cf_c",
    "path": "source/jpeg/EncJpegCodeFrame.c",
    "shortName": "EncJpegCodeFrame.c",
    "obj": "EncJpegCodeFrame.o",
    "isKernel": false,
    "prov": "modified",
    "summary": "【TACO修改 · JPEG 64-bit 位拼接器 (4 AST函数)】EncJpegCodeFrame → jpegSetNewFrame → NextHeader 实测 AST 链：CPU写头余数 (&~7UL) 与硬件无缝拼接。",
    "defaultChainId": "ch_jcf_stitch",
    "outline": [
      {
        "fn": "EncJpegCodeFrame",
        "funcKey": "enc_jpeg_cf_c:EncJpegCodeFrame",
        "line": 48,
        "chainId": "ch_jcf_stitch",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "NextHeader",
        "funcKey": "enc_jpeg_cf_c:NextHeader",
        "line": 166,
        "chainId": "ch_jcf_stitch",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EndRi",
        "funcKey": "enc_jpeg_cf_c:EndRi",
        "line": 179,
        "chainId": "ch_jcf_stitch",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "jpegSetNewFrame",
        "funcKey": "enc_jpeg_cf_c:jpegSetNewFrame",
        "line": 189,
        "chainId": "ch_jcf_stitch",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      }
    ],
    "chains": {
      "ch_jcf_stitch": {
        "id": "ch_jcf_stitch",
        "title": "EncJpegCodeFrame → jpegSetNewFrame → NextHeader (64-bit MSB/LSB 对齐拼接 + WaitHwRdy)",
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
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(Userspace实证)",
          "headLabel": "H:FFmpeg/tacocv/JpegBench",
          "summary": "tamediacodec_jpegenc.c:119,245 + ta_cv_jpeg_enc.c:62,172 + taco_jenc_testbench.c → libenc24.so",
          "triggerSteps": [
            {
              "lbl": "U1: jpeg_ta / ta_cv_jpeg_enc",
              "depth": 0,
              "loc": "taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 · libmm/tacocv/src/ta_cv_jpeg_enc.c:62",
              "desc": "FFmpeg JPEG 编码与 libmm/tacocv 视觉裁剪抓拍入口。"
            },
            {
              "lbl": "U2: ta_venc_* → taco_jenc_*",
              "depth": 1,
              "loc": "source/common/taco-common.c:7 · source/jpeg/taco_jenc_interface.c",
              "desc": "进入 JPEG 双实例池 + 64MB (16×4MB) g_dma_pool + 64-bit 位拼接器。"
            }
          ],
          "libs": [
            {
              "shortName": "libavcodec.so\n(tamediacodec)",
              "badge": "libavcodec.so (FFmpeg TA)",
              "kind": "so",
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212",
              "desc": "TA FFmpeg 硬件编码适配层（h264_ta / jpeg_ta），唯一调 libenc24 Tier-1 ta_venc_* 接口。"
            },
            {
              "shortName": "libtacocv.so\n(ta_cv_jpeg_enc)",
              "badge": "libtacocv.so",
              "kind": "so",
              "loc": "packages/libmm/tacocv/src/ta_cv_jpeg_enc.c:62,172",
              "desc": "计算机视觉图像处理库，JPEG 抓拍/裁剪编码路径调用 ta_venc_create/encode/destroy。"
            },
            {
              "shortName": "libenc24.so\n(ta_venc/H1)",
              "badge": "libenc24.so",
              "kind": "bridge",
              "loc": "packages/libenc24/CMakeLists.txt:69 · linux_reference/Makefile:248",
              "desc": "硬件视频编码动态库：提供 Tier-1 (ta_venc_*)、Tier-2 (taco_venc/jenc)、H1 SDK 与 EWL 用户态驱动层。"
            },
            {
              "shortName": "libdmabufheap.so\n(carveout-cache)",
              "badge": "libdmabufheap.so",
              "kind": "so",
              "loc": "packages/libdmabufheap/BufferAllocator.cpp · EncAsicSyncBeforeStart",
              "desc": "DMA-BUF 物理连续内存分配与 D-Cache Flush/Refresh 同步库（USE_TACOSYS=y 时由 EWL/taco_venc 调入）。"
            }
          ],
          "targetLabel": "libenc24.so :: JPEG 引擎"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "EncJpegCodeFrame",
            "funcKey": "enc_jpeg_cf_c:EncJpegCodeFrame",
            "line": "source/jpeg/EncJpegCodeFrame.c:48",
            "params": [
              {
                "name": "inst",
                "type": "jpegInstance_s *",
                "val": "live(inst)",
                "note": "C 原生签名形参: jpegInstance_s * inst",
                "structId": "jpegInstance_s"
              }
            ]
          },
          {
            "fn": "jpegSetNewFrame",
            "funcKey": "enc_jpeg_cf_c:jpegSetNewFrame",
            "line": "source/jpeg/EncJpegCodeFrame.c:189",
            "params": [
              {
                "name": "inst",
                "type": "jpegInstance_s *",
                "val": "live(inst)",
                "note": "C 原生签名形参: jpegInstance_s * inst",
                "structId": "jpegInstance_s"
              }
            ]
          },
          {
            "fn": "EndRi",
            "funcKey": "enc_jpeg_cf_c:EndRi",
            "line": "source/jpeg/EncJpegCodeFrame.c:179",
            "params": [
              {
                "name": "stream",
                "type": "stream_s *",
                "val": "live(stream)",
                "note": "C 原生签名形参: stream_s * stream"
              },
              {
                "name": "jpeg",
                "type": "jpegData_s *",
                "val": "live(jpeg)",
                "note": "C 原生签名形参: jpegData_s * jpeg"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "AST call"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct",
            "label": "AST call"
          }
        ],
        "beats": [
          {
            "label": "1/3 CacheFlush+设置64B strmStartMSB/LSB",
            "funcKey": "enc_jpeg_cf_c:EncJpegCodeFrame",
            "func": "EncJpegCodeFrame",
            "file": "source/jpeg/EncJpegCodeFrame.c",
            "sig": "jpegEncodeFrame_e EncJpegCodeFrame(jpegInstance_s * inst)",
            "activeNodeIdx": 0,
            "hl": [
              48,
              66,
              70,
              71
            ],
            "note": "AST 链：EWLDCacheRangeFlush + EncAsicSyncBeforeStart + strmStart = addr & ~7UL + EncAsicFrameStart。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "POLL",
                "structId": "fasync_struct",
                "title": "anon_inodefs → eventfd (IRQ唤醒)",
                "allocLbl": "eventfd(0)\n(NONBLOCK)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → eventfd (IRQ唤醒)",
                "hdrLoc": "linux_reference/ewl/ewl_x280_common.c:241 · hx280enc.c:726",
                "fruitLbl": "anon:eventfd\n(SIGIO→RT)",
                "f2Lbl": "file#2 →\n&evfd_fops",
                "specs": [
                  {
                    "id": "regirq",
                    "txt": "EWLRegIrq\n(g_irq[128])",
                    "x": -4.7,
                    "y": 0.0,
                    "col": 3718648,
                    "key": "REGIRQ"
                  },
                  {
                    "id": "isr",
                    "txt": "hx280_isr\n(清~0x101)",
                    "x": 0.0,
                    "y": 0.0,
                    "col": 2282478,
                    "key": "ISR"
                  },
                  {
                    "id": "sigio",
                    "txt": "kill_fasync\n(发SIGIO)",
                    "x": 4.7,
                    "y": 0.0,
                    "col": 959977,
                    "key": "SIGIO"
                  },
                  {
                    "id": "evfd",
                    "txt": "sig_handler\n(写evfd+1)",
                    "x": -4.7,
                    "y": -2.9,
                    "col": 165063,
                    "key": "EVFD"
                  },
                  {
                    "id": "poll",
                    "txt": "EWLWaitHw\n(poll evfd)",
                    "x": 0.0,
                    "y": -2.9,
                    "col": 1096065,
                    "key": "POLL"
                  },
                  {
                    "id": "close",
                    "txt": "close(evfd)\n(IRQ注销)",
                    "x": 4.7,
                    "y": -2.9,
                    "col": 16096779,
                    "key": "CLOSE"
                  }
                ]
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "xarray",
              "anon",
              "shell"
            ]
          },
          {
            "label": "2/3 jpegSetNewFrame → NextHeader(EncJpegHdr)",
            "funcKey": "enc_jpeg_cf_c:jpegSetNewFrame",
            "func": "jpegSetNewFrame",
            "file": "source/jpeg/EncJpegCodeFrame.c",
            "sig": "void jpegSetNewFrame(jpegInstance_s * inst)",
            "activeNodeIdx": 1,
            "hl": [
              189,
              194
            ],
            "note": "AST 链：先写入 SOI..SOS CPU 字节流，再让硬件无缝接力输出熵码与 EOI。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "ISR",
                "structId": "fasync_struct",
                "title": "anon_inodefs → eventfd (IRQ唤醒)",
                "allocLbl": "eventfd(0)\n(NONBLOCK)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → eventfd (IRQ唤醒)",
                "hdrLoc": "linux_reference/ewl/ewl_x280_common.c:241 · hx280enc.c:726",
                "fruitLbl": "anon:eventfd\n(SIGIO→RT)",
                "f2Lbl": "file#2 →\n&evfd_fops",
                "specs": [
                  {
                    "id": "regirq",
                    "txt": "EWLRegIrq\n(g_irq[128])",
                    "x": -4.7,
                    "y": 0.0,
                    "col": 3718648,
                    "key": "REGIRQ"
                  },
                  {
                    "id": "isr",
                    "txt": "hx280_isr\n(清~0x101)",
                    "x": 0.0,
                    "y": 0.0,
                    "col": 2282478,
                    "key": "ISR"
                  },
                  {
                    "id": "sigio",
                    "txt": "kill_fasync\n(发SIGIO)",
                    "x": 4.7,
                    "y": 0.0,
                    "col": 959977,
                    "key": "SIGIO"
                  },
                  {
                    "id": "evfd",
                    "txt": "sig_handler\n(写evfd+1)",
                    "x": -4.7,
                    "y": -2.9,
                    "col": 165063,
                    "key": "EVFD"
                  },
                  {
                    "id": "poll",
                    "txt": "EWLWaitHw\n(poll evfd)",
                    "x": 0.0,
                    "y": -2.9,
                    "col": 1096065,
                    "key": "POLL"
                  },
                  {
                    "id": "close",
                    "txt": "close(evfd)\n(IRQ注销)",
                    "x": 4.7,
                    "y": -2.9,
                    "col": 16096779,
                    "key": "CLOSE"
                  }
                ]
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "xarray",
              "anon",
              "shell"
            ]
          },
          {
            "label": "3/3 WaitHwRdy → EncAsicStop / EWLReleaseHw",
            "funcKey": "enc_jpeg_cf_c:EndRi",
            "func": "EndRi",
            "file": "source/jpeg/EncJpegCodeFrame.c",
            "sig": "void EndRi(stream_s * stream, jpegData_s * jpeg)",
            "activeNodeIdx": 2,
            "hl": [
              179,
              179
            ],
            "note": "等 EWLWaitHwRdy 醒来读状态，释放双核锁，完成整张 JFIF 字节累加。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "SIGIO",
                "structId": "fasync_struct",
                "title": "anon_inodefs → eventfd (IRQ唤醒)",
                "allocLbl": "eventfd(0)\n(NONBLOCK)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → eventfd (IRQ唤醒)",
                "hdrLoc": "linux_reference/ewl/ewl_x280_common.c:241 · hx280enc.c:726",
                "fruitLbl": "anon:eventfd\n(SIGIO→RT)",
                "f2Lbl": "file#2 →\n&evfd_fops",
                "specs": [
                  {
                    "id": "regirq",
                    "txt": "EWLRegIrq\n(g_irq[128])",
                    "x": -4.7,
                    "y": 0.0,
                    "col": 3718648,
                    "key": "REGIRQ"
                  },
                  {
                    "id": "isr",
                    "txt": "hx280_isr\n(清~0x101)",
                    "x": 0.0,
                    "y": 0.0,
                    "col": 2282478,
                    "key": "ISR"
                  },
                  {
                    "id": "sigio",
                    "txt": "kill_fasync\n(发SIGIO)",
                    "x": 4.7,
                    "y": 0.0,
                    "col": 959977,
                    "key": "SIGIO"
                  },
                  {
                    "id": "evfd",
                    "txt": "sig_handler\n(写evfd+1)",
                    "x": -4.7,
                    "y": -2.9,
                    "col": 165063,
                    "key": "EVFD"
                  },
                  {
                    "id": "poll",
                    "txt": "EWLWaitHw\n(poll evfd)",
                    "x": 0.0,
                    "y": -2.9,
                    "col": 1096065,
                    "key": "POLL"
                  },
                  {
                    "id": "close",
                    "txt": "close(evfd)\n(IRQ注销)",
                    "x": 4.7,
                    "y": -2.9,
                    "col": 16096779,
                    "key": "CLOSE"
                  }
                ]
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "xarray",
              "anon",
              "shell"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "encpreprocess_c",
    "path": "source/common/encpreprocess.c",
    "shortName": "encpreprocess.c",
    "obj": "encpreprocess.o",
    "isKernel": false,
    "prov": "modified",
    "summary": "【TACO修改 · 17格式统一前处理管道 (10 AST函数)】初始化检查组 (Alloc/Check/ColorConv/Free) 与逐帧执行链 (EncPreProcess → EncAdaptiveROI → Skin/Wb/Filter/ScoreMb)。",
    "defaultChainId": "ch_pp_pipe",
    "outline": [
      {
        "fn": "EncPreProcessAlloc",
        "funcKey": "encpreprocess_c:EncPreProcessAlloc",
        "line": 80,
        "chainId": "ch_pp_pipe",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EncPreProcessFree",
        "funcKey": "encpreprocess_c:EncPreProcessFree",
        "line": 112,
        "chainId": "ch_pp_pipe",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EncPreProcessCheck",
        "funcKey": "encpreprocess_c:EncPreProcessCheck",
        "line": 215,
        "chainId": "ch_pp_pipe",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EncPreProcess",
        "funcKey": "encpreprocess_c:EncPreProcess",
        "line": 288,
        "chainId": "ch_pp_pipe",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EncSetColorConversion",
        "funcKey": "encpreprocess_c:EncSetColorConversion",
        "line": 476,
        "chainId": "ch_pp_pipe",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "SkinMb",
        "funcKey": "encpreprocess_c:SkinMb",
        "line": 530,
        "chainId": "ch_pp_pipe",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "GetWbCompensation",
        "funcKey": "encpreprocess_c:GetWbCompensation",
        "line": 563,
        "chainId": "ch_pp_pipe",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "FilterMap",
        "funcKey": "encpreprocess_c:FilterMap",
        "line": 614,
        "chainId": "ch_pp_pipe",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "ScoreMb",
        "funcKey": "encpreprocess_c:ScoreMb",
        "line": 650,
        "chainId": "ch_pp_pipe",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EncAdaptiveROI",
        "funcKey": "encpreprocess_c:EncAdaptiveROI",
        "line": 682,
        "chainId": "ch_pp_pipe",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      }
    ],
    "chains": {
      "ch_pp_pipe": {
        "id": "ch_pp_pipe",
        "title": "EncPreProcessCheck → EncPreProcess → EncAdaptiveROI → SkinMb/GetWbCompensation",
        "mounts": [
          "xarray",
          "shell"
        ],
        "mountNames": [
          "XArrayDispatchRack3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(Userspace实证)",
          "headLabel": "H:FFmpeg (h264_ta)",
          "summary": "taco-ffmpeg (tamediacodec_enc.c:212,227,352,404) & taco_venc_simple_example.c → libenc24.so → H.264/EWL",
          "triggerSteps": [
            {
              "lbl": "U1: h264_ta_init/encode()",
              "depth": 0,
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212,352",
              "desc": "FFmpeg H.264 硬件编码线程送入 YUV DMA-BUF 并轮询输出 NALU。"
            },
            {
              "lbl": "U2: ta_venc_* → taco_venc_*",
              "depth": 1,
              "loc": "source/common/taco-common.c:24,134",
              "desc": "经 Unified Tier-1 路由至 H.264 Tier-2 管理层与 H1 核心库。"
            }
          ],
          "libs": [
            {
              "shortName": "libavcodec.so\n(tamediacodec)",
              "badge": "libavcodec.so (FFmpeg TA)",
              "kind": "so",
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212",
              "desc": "TA FFmpeg 硬件编码适配层（h264_ta / jpeg_ta），唯一调 libenc24 Tier-1 ta_venc_* 接口。"
            },
            {
              "shortName": "libenc24.so\n(ta_venc/H1)",
              "badge": "libenc24.so",
              "kind": "bridge",
              "loc": "packages/libenc24/CMakeLists.txt:69 · linux_reference/Makefile:248",
              "desc": "硬件视频编码动态库：提供 Tier-1 (ta_venc_*)、Tier-2 (taco_venc/jenc)、H1 SDK 与 EWL 用户态驱动层。"
            },
            {
              "shortName": "libdmabufheap.so\n(carveout-cache)",
              "badge": "libdmabufheap.so",
              "kind": "so",
              "loc": "packages/libdmabufheap/BufferAllocator.cpp · EncAsicSyncBeforeStart",
              "desc": "DMA-BUF 物理连续内存分配与 D-Cache Flush/Refresh 同步库（USE_TACOSYS=y 时由 EWL/taco_venc 调入）。"
            }
          ],
          "targetLabel": "libenc24.so :: H.264 128路 / H1 引擎"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "EncPreProcessCheck",
            "funcKey": "encpreprocess_c:EncPreProcessCheck",
            "line": "source/common/encpreprocess.c:215",
            "params": [
              {
                "name": "preProcess",
                "type": "const preProcess_s *",
                "val": "live(preProcess)",
                "note": "C 原生签名形参: const preProcess_s * preProcess",
                "structId": "preProcess_s"
              }
            ]
          },
          {
            "fn": "EncPreProcess",
            "funcKey": "encpreprocess_c:EncPreProcess",
            "line": "source/common/encpreprocess.c:288",
            "params": [
              {
                "name": "asic",
                "type": "asicData_s *",
                "val": "live(asic)",
                "note": "C 原生签名形参: asicData_s * asic",
                "structId": "asicData_s"
              },
              {
                "name": "preProcess",
                "type": "preProcess_s *",
                "val": "live(preProcess)",
                "note": "C 原生签名形参: preProcess_s * preProcess",
                "structId": "preProcess_s"
              }
            ]
          },
          {
            "fn": "EncAdaptiveROI",
            "funcKey": "encpreprocess_c:EncAdaptiveROI",
            "line": "source/common/encpreprocess.c:682",
            "params": [
              {
                "name": "asic",
                "type": "asicData_s *",
                "val": "live(asic)",
                "note": "C 原生签名形参: asicData_s * asic",
                "structId": "asicData_s"
              },
              {
                "name": "preProcess",
                "type": "preProcess_s *",
                "val": "live(preProcess)",
                "note": "C 原生签名形参: preProcess_s * preProcess",
                "structId": "preProcess_s"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "AST call"
          },
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "配置后编码"
          }
        ],
        "beats": [
          {
            "label": "1/3 Check & ColorConversion (初始化阶段)",
            "funcKey": "encpreprocess_c:EncPreProcessCheck",
            "func": "EncPreProcessCheck",
            "file": "source/common/encpreprocess.c",
            "sig": "int32_t EncPreProcessCheck(const preProcess_s * preProcess)",
            "activeNodeIdx": 0,
            "hl": [
              215,
              226,
              228,
              230
            ],
            "note": "由 H264EncSetPreProcessing 调用：核验 17 种格式、裁剪/旋转对齐与 EncSetColorConversion 系数。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "前处理寄存器槽\n(CSC/AROI)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "xarray",
              "shell"
            ]
          },
          {
            "label": "2/3 EncPreProcess 计算偏置并设regMirror",
            "funcKey": "encpreprocess_c:EncPreProcess",
            "func": "EncPreProcess",
            "file": "source/common/encpreprocess.c",
            "sig": "void EncPreProcess(asicData_s * asic, preProcess_s * preProcess)",
            "activeNodeIdx": 1,
            "hl": [
              288,
              456
            ],
            "note": "AST 链：由编码热路径调用，写入 lumaBase/chrBase 偏移、旋转方向并触发 EncAdaptiveROI。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "前处理寄存器槽\n(CSC/AROI)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "xarray",
              "shell"
            ]
          },
          {
            "label": "3/3 ROI自适应: Wb/SkinMb/FilterMap/ScoreMb",
            "funcKey": "encpreprocess_c:EncAdaptiveROI",
            "func": "EncAdaptiveROI",
            "file": "source/common/encpreprocess.c",
            "sig": "void EncAdaptiveROI(asicData_s * asic, preProcess_s * preProcess)",
            "activeNodeIdx": 2,
            "hl": [
              682,
              755,
              760,
              769
            ],
            "note": "实测 AST 子树：GetWbCompensation → EncAsicGetMvOutput → SkinMb → FilterMap → ScoreMb 更新 QP 图。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "前处理寄存器槽\n(CSC/AROI)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]",
                  "/dev/mem [c 1:1]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "xarray",
              "shell"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "encasic_v2_c",
    "path": "source/common/encasiccontroller_v2.c",
    "shortName": "encasiccontroller_v2.c",
    "obj": "encasiccontroller_v2.o",
    "isKernel": false,
    "prov": "modified",
    "summary": "【TACO修改 · DMA-BUF CacheSync 控制器 (7 AST函数)】EncAsicMemAlloc/Free_V2/V3 参考帧池 + SyncBeforeStart/AfterDone 物理连续缓冲 D-Cache 同步。",
    "defaultChainId": "ch_asic_sync",
    "outline": [
      {
        "fn": "EncAsicMemAlloc_V2",
        "funcKey": "encasic_v2_c:EncAsicMemAlloc_V2",
        "line": 83,
        "chainId": "ch_asic_sync",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EncAsicMemAlloc_V3",
        "funcKey": "encasic_v2_c:EncAsicMemAlloc_V3",
        "line": 248,
        "chainId": "ch_asic_sync",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EncAsicMemFree_V2",
        "funcKey": "encasic_v2_c:EncAsicMemFree_V2",
        "line": 412,
        "chainId": "ch_asic_sync",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EncAsicMemFree_V3",
        "funcKey": "encasic_v2_c:EncAsicMemFree_V3",
        "line": 464,
        "chainId": "ch_asic_sync",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EncAsicCheckStatus_V2",
        "funcKey": "encasic_v2_c:EncAsicCheckStatus_V2",
        "line": 509,
        "chainId": "ch_asic_sync",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EncAsicSyncBeforeStart",
        "funcKey": "encasic_v2_c:EncAsicSyncBeforeStart",
        "line": 586,
        "chainId": "ch_asic_sync",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EncAsicSyncAfterDone",
        "funcKey": "encasic_v2_c:EncAsicSyncAfterDone",
        "line": 594,
        "chainId": "ch_asic_sync",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      }
    ],
    "chains": {
      "ch_asic_sync": {
        "id": "ch_asic_sync",
        "title": "EncAsicMemAlloc_V2/V3 → EncAsicSyncBeforeStart (Flush) → CheckStatus → SyncAfterDone (Refresh)",
        "mounts": [
          "genpool",
          "struct",
          "shell"
        ],
        "mountNames": [
          "GenPoolMemory3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(Userspace实证)",
          "headLabel": "H:FFmpeg (h264_ta)",
          "summary": "taco-ffmpeg (tamediacodec_enc.c:212,227,352,404) & taco_venc_simple_example.c → libenc24.so → H.264/EWL",
          "triggerSteps": [
            {
              "lbl": "U1: h264_ta_init/encode()",
              "depth": 0,
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212,352",
              "desc": "FFmpeg H.264 硬件编码线程送入 YUV DMA-BUF 并轮询输出 NALU。"
            },
            {
              "lbl": "U2: ta_venc_* → taco_venc_*",
              "depth": 1,
              "loc": "source/common/taco-common.c:24,134",
              "desc": "经 Unified Tier-1 路由至 H.264 Tier-2 管理层与 H1 核心库。"
            }
          ],
          "libs": [
            {
              "shortName": "libavcodec.so\n(tamediacodec)",
              "badge": "libavcodec.so (FFmpeg TA)",
              "kind": "so",
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212",
              "desc": "TA FFmpeg 硬件编码适配层（h264_ta / jpeg_ta），唯一调 libenc24 Tier-1 ta_venc_* 接口。"
            },
            {
              "shortName": "libenc24.so\n(ta_venc/H1)",
              "badge": "libenc24.so",
              "kind": "bridge",
              "loc": "packages/libenc24/CMakeLists.txt:69 · linux_reference/Makefile:248",
              "desc": "硬件视频编码动态库：提供 Tier-1 (ta_venc_*)、Tier-2 (taco_venc/jenc)、H1 SDK 与 EWL 用户态驱动层。"
            },
            {
              "shortName": "libdmabufheap.so\n(carveout-cache)",
              "badge": "libdmabufheap.so",
              "kind": "so",
              "loc": "packages/libdmabufheap/BufferAllocator.cpp · EncAsicSyncBeforeStart",
              "desc": "DMA-BUF 物理连续内存分配与 D-Cache Flush/Refresh 同步库（USE_TACOSYS=y 时由 EWL/taco_venc 调入）。"
            }
          ],
          "targetLabel": "libenc24.so :: H.264 128路 / H1 引擎"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "EncAsicMemAlloc_V2",
            "funcKey": "encasic_v2_c:EncAsicMemAlloc_V2",
            "line": "source/common/encasiccontroller_v2.c:83",
            "params": [
              {
                "name": "asic",
                "type": "asicData_s *",
                "val": "live(asic)",
                "note": "C 原生签名形参: asicData_s * asic",
                "structId": "asicData_s"
              },
              {
                "name": "width",
                "type": "uint32_t",
                "val": "live(width)",
                "note": "C 原生签名形参: uint32_t width"
              },
              {
                "name": "height",
                "type": "uint32_t",
                "val": "live(height)",
                "note": "C 原生签名形参: uint32_t height"
              },
              {
                "name": "scaledWidth",
                "type": "uint32_t",
                "val": "live(scaledWidth)",
                "note": "C 原生签名形参: uint32_t scaledWidth"
              },
              {
                "name": "scaledHeight",
                "type": "uint32_t",
                "val": "live(scaledHeight)",
                "note": "C 原生签名形参: uint32_t scaledHeight"
              },
              {
                "name": "encodingType",
                "type": "uint32_t",
                "val": "live(encodingType)",
                "note": "C 原生签名形参: uint32_t encodingType"
              }
            ]
          },
          {
            "fn": "EncAsicSyncBeforeStart",
            "funcKey": "encasic_v2_c:EncAsicSyncBeforeStart",
            "line": "source/common/encasiccontroller_v2.c:586",
            "params": [
              {
                "name": "asic",
                "type": "asicData_s *",
                "val": "live(asic)",
                "note": "C 原生签名形参: asicData_s *asic",
                "structId": "asicData_s"
              }
            ]
          },
          {
            "fn": "EncAsicSyncAfterDone",
            "funcKey": "encasic_v2_c:EncAsicSyncAfterDone",
            "line": "source/common/encasiccontroller_v2.c:594",
            "params": [
              {
                "name": "asic",
                "type": "asicData_s *",
                "val": "live(asic)",
                "note": "C 原生签名形参: asicData_s *asic",
                "structId": "asicData_s"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "调用时序"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "调用时序"
          }
        ],
        "beats": [
          {
            "label": "1/3 EncAsicMemAlloc_V2/V3 分配片上池",
            "funcKey": "encasic_v2_c:EncAsicMemAlloc_V2",
            "func": "EncAsicMemAlloc_V2",
            "file": "source/common/encasiccontroller_v2.c",
            "sig": "int32_t EncAsicMemAlloc_V2(asicData_s * asic, uint32_t width, uint32_t height, uint32_t scaledWidth, uint32_t scaledHeight, uint32_t encodingType, uint32_t numRefBuffsLum, uint32_t numRefBuffsChr)",
            "activeNodeIdx": 0,
            "hl": [
              83,
              120,
              130,
              149
            ],
            "note": "调用 EWLMallocRefFrm / EWLMallocLinear 分配参考帧与 CABAC/MV 表缓冲。",
            "modelState": {
              "genpool": {
                "mode": "carveout_linear",
                "lit": "alloc",
                "baseAddr": "0x0000_0001_2000_0000",
                "endAddr": "0x0000_0001_203f_ffff",
                "sizeLabel": "4 MB",
                "chunkState": "alloc",
                "hdrLabel": "GenPoolMemory3D · carveout-heap-cacheable 连续 DMA-BUF",
                "panelTitle": "EncAsicMemAlloc_V2 → carveout-heap-cacheable 3D DMA 视图",
                "segLabel": "0x0000_0001_2000_0000 ~ 0x0000_0001_203f_ffff [4 MB]",
                "ddrCaption": "物理连续 carveout DDR [0x0000_0001_2000_0000 | 4 MB] (dmabuf_fd)",
                "memStack": [
                  {
                    "edge": "top",
                    "range": "0x0000_0001_2040_0000 ~ +0x3f_ffff",
                    "size": "4 MB",
                    "desc": "输出码流 DMA-BUF (outputMem, cacheable)",
                    "pill": "SYNC_END"
                  },
                  {
                    "edge": "bot",
                    "range": "0x0000_0001_2000_0000 ~ +0x3f_ffff",
                    "size": "4 MB",
                    "desc": "参考帧/YUV 输入 DMA-BUF (EWLMallocLinear)",
                    "pill": "GET_PHYS"
                  }
                ],
                "loc": "packages/libenc24/linux_reference/ewl/ewl_x280_common.c:831"
              },
              "structs": [
                {
                  "structId": "EWLLinearMem_t",
                  "highlightFields": [
                    "virtualAddress",
                    "phyAddress",
                    "busAddress",
                    "size",
                    "dmabuf_fd"
                  ],
                  "overrides": {
                    "phyAddress": "0x0000_0001_2000_0000",
                    "busAddress": "0x2000_0000 (+sysreg high4)",
                    "size": "4 MB"
                  }
                }
              ],
              "shell": {
                "dev": [
                  "/dev/dma_heap/carveout-heap-cacheable [SYNC]",
                  "/dev/hx2800 [c 249:0]"
                ],
                "proc": [
                  "/proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "~ /sys/kernel/dmabuf/buffers [64MB]"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "focusBay": "genpool"
          },
          {
            "label": "2/3 启动前 EWLDCacheRangeFlush",
            "funcKey": "encasic_v2_c:EncAsicSyncBeforeStart",
            "func": "EncAsicSyncBeforeStart",
            "file": "source/common/encasiccontroller_v2.c",
            "sig": "void EncAsicSyncBeforeStart(asicData_s *asic)",
            "activeNodeIdx": 1,
            "hl": [
              586,
              588,
              589,
              590
            ],
            "note": "对 carveout-heap-cacheable 输入 YUV fd 刷 D-Cache 回 DDR，防止 HW 读到旧脏数据。",
            "modelState": {
              "genpool": {
                "mode": "carveout_linear",
                "lit": "alloc",
                "baseAddr": "0x0000_0001_2000_0000",
                "endAddr": "0x0000_0001_203f_ffff",
                "sizeLabel": "4 MB",
                "chunkState": "mapped",
                "hdrLabel": "GenPoolMemory3D · carveout-heap-cacheable 连续 DMA-BUF",
                "panelTitle": "EncAsicSyncBeforeStart → carveout-heap-cacheable 3D DMA 视图",
                "segLabel": "0x0000_0001_2000_0000 ~ 0x0000_0001_203f_ffff [4 MB]",
                "ddrCaption": "物理连续 carveout DDR [0x0000_0001_2000_0000 | 4 MB] (dmabuf_fd)",
                "memStack": [
                  {
                    "edge": "top",
                    "range": "0x0000_0001_2040_0000 ~ +0x3f_ffff",
                    "size": "4 MB",
                    "desc": "输出码流 DMA-BUF (outputMem, cacheable)",
                    "pill": "SYNC_END"
                  },
                  {
                    "edge": "bot",
                    "range": "0x0000_0001_2000_0000 ~ +0x3f_ffff",
                    "size": "4 MB",
                    "desc": "参考帧/YUV 输入 DMA-BUF (EWLMallocLinear)",
                    "pill": "GET_PHYS"
                  }
                ],
                "loc": "packages/libenc24/linux_reference/ewl/ewl_x280_common.c:831"
              },
              "structs": [
                {
                  "structId": "EWLLinearMem_t",
                  "highlightFields": [
                    "virtualAddress",
                    "phyAddress",
                    "busAddress",
                    "size",
                    "dmabuf_fd"
                  ],
                  "overrides": {
                    "phyAddress": "0x0000_0001_2000_0000",
                    "busAddress": "0x2000_0000 (+sysreg high4)",
                    "size": "4 MB"
                  }
                }
              ],
              "shell": {
                "dev": [
                  "/dev/dma_heap/carveout-heap-cacheable [SYNC]",
                  "/dev/hx2800 [c 249:0]"
                ],
                "proc": [
                  "/proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "~ /sys/kernel/dmabuf/buffers [64MB]"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "focusBay": "genpool"
          },
          {
            "label": "3/3 CheckStatus + AfterDone Refresh",
            "funcKey": "encasic_v2_c:EncAsicSyncAfterDone",
            "func": "EncAsicSyncAfterDone",
            "file": "source/common/encasiccontroller_v2.c",
            "sig": "void EncAsicSyncAfterDone(asicData_s *asic)",
            "activeNodeIdx": 2,
            "hl": [
              594,
              596,
              597,
              598
            ],
            "note": "编码完先 CheckStatus_V2(GetStatus/EWLReleaseHw) 再调 EWLDCacheRangeRefresh 确保 CPU 读到新码流。",
            "modelState": {
              "genpool": {
                "mode": "carveout_linear",
                "lit": "alloc",
                "baseAddr": "0x0000_0001_2000_0000",
                "endAddr": "0x0000_0001_203f_ffff",
                "sizeLabel": "4 MB",
                "chunkState": "mapped",
                "hdrLabel": "GenPoolMemory3D · carveout-heap-cacheable 连续 DMA-BUF",
                "panelTitle": "EncAsicSyncAfterDone → carveout-heap-cacheable 3D DMA 视图",
                "segLabel": "0x0000_0001_2000_0000 ~ 0x0000_0001_203f_ffff [4 MB]",
                "ddrCaption": "物理连续 carveout DDR [0x0000_0001_2000_0000 | 4 MB] (dmabuf_fd)",
                "memStack": [
                  {
                    "edge": "top",
                    "range": "0x0000_0001_2040_0000 ~ +0x3f_ffff",
                    "size": "4 MB",
                    "desc": "输出码流 DMA-BUF (outputMem, cacheable)",
                    "pill": "SYNC_END"
                  },
                  {
                    "edge": "bot",
                    "range": "0x0000_0001_2000_0000 ~ +0x3f_ffff",
                    "size": "4 MB",
                    "desc": "参考帧/YUV 输入 DMA-BUF (EWLMallocLinear)",
                    "pill": "GET_PHYS"
                  }
                ],
                "loc": "packages/libenc24/linux_reference/ewl/ewl_x280_common.c:831"
              },
              "structs": [
                {
                  "structId": "EWLLinearMem_t",
                  "highlightFields": [
                    "virtualAddress",
                    "phyAddress",
                    "busAddress",
                    "size",
                    "dmabuf_fd"
                  ],
                  "overrides": {
                    "phyAddress": "0x0000_0001_2000_0000",
                    "busAddress": "0x2000_0000 (+sysreg high4)",
                    "size": "4 MB"
                  }
                }
              ],
              "shell": {
                "dev": [
                  "/dev/dma_heap/carveout-heap-cacheable [SYNC]",
                  "/dev/hx2800 [c 249:0]"
                ],
                "proc": [
                  "/proc/self/fd/20 -> dmabuf:4MB"
                ],
                "sys": [
                  "~ /sys/kernel/dmabuf/buffers [64MB]"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "focusBay": "genpool"
          }
        ]
      }
    }
  },
  {
    "id": "ewl_x280_common_c",
    "path": "linux_reference/ewl/ewl_x280_common.c",
    "shortName": "ewl_x280_common.c",
    "obj": "ewl_x280_common.o",
    "isKernel": false,
    "prov": "modified",
    "summary": "【TACO修改 · 用户态 /dev/mem MMIO & 点火校验 (32 AST函数)】EWLInit→ewl_open_core→MapAsicRegisters(/dev/mem)、RW 寄存器校验，及 0 callers 独立函数 EWLmemcmp。",
    "defaultChainId": "ch_ewl_init",
    "outline": [
      {
        "fn": "ewl_core_cond_init",
        "funcKey": "ewl_x280_common_c:ewl_core_cond_init",
        "line": 67,
        "chainId": "ch_ewl_init",
        "beatIdx": 0,
        "kind": "callback",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "ewl_core_cond_ready",
        "funcKey": "ewl_x280_common_c:ewl_core_cond_ready",
        "line": 82,
        "chainId": "ch_ewl_init",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLCoreLock",
        "funcKey": "ewl_x280_common_c:EWLCoreLock",
        "line": 88,
        "chainId": "ch_ewl_init",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLCoreUnlock",
        "funcKey": "ewl_x280_common_c:EWLCoreUnlock",
        "line": 93,
        "chainId": "ch_ewl_init",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLCoreTimedWait",
        "funcKey": "ewl_x280_common_c:EWLCoreTimedWait",
        "line": 98,
        "chainId": "ch_ewl_init",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLNotifyCoresChanged",
        "funcKey": "ewl_x280_common_c:EWLNotifyCoresChanged",
        "line": 115,
        "chainId": "ch_ewl_init",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "MapAsicRegisters",
        "funcKey": "ewl_x280_common_c:MapAsicRegisters",
        "line": 132,
        "chainId": "ch_ewl_init",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLBindCore",
        "funcKey": "ewl_x280_common_c:EWLBindCore",
        "line": 160,
        "chainId": "ch_ewl_init",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "ewl_alloc_sem",
        "funcKey": "ewl_x280_common_c:ewl_alloc_sem",
        "line": 175,
        "chainId": "ch_ewl_init",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "ewl_open_core",
        "funcKey": "ewl_x280_common_c:ewl_open_core",
        "line": 213,
        "chainId": "ch_ewl_init",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLReadAsicID",
        "funcKey": "ewl_x280_common_c:EWLReadAsicID",
        "line": 265,
        "chainId": "ch_ewl_init",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLReadAsicConfig",
        "funcKey": "ewl_x280_common_c:EWLReadAsicConfig",
        "line": 322,
        "chainId": "ch_ewl_init",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLInit",
        "funcKey": "ewl_x280_common_c:EWLInit",
        "line": 407,
        "chainId": "ch_ewl_init",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLRelease",
        "funcKey": "ewl_x280_common_c:EWLRelease",
        "line": 508,
        "chainId": "ch_ewl_init",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLWriteRegChecked",
        "funcKey": "ewl_x280_common_c:EWLWriteRegChecked",
        "line": 584,
        "chainId": "ch_ewl_init",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLWriteReg",
        "funcKey": "ewl_x280_common_c:EWLWriteReg",
        "line": 645,
        "chainId": "ch_ewl_init",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLEnableHW",
        "funcKey": "ewl_x280_common_c:EWLEnableHW",
        "line": 670,
        "chainId": "ch_ewl_init",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLDisableHW",
        "funcKey": "ewl_x280_common_c:EWLDisableHW",
        "line": 715,
        "chainId": "ch_ewl_init",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLReadReg",
        "funcKey": "ewl_x280_common_c:EWLReadReg",
        "line": 737,
        "chainId": "ch_ewl_init",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLMallocRefFrm",
        "funcKey": "ewl_x280_common_c:EWLMallocRefFrm",
        "line": 768,
        "chainId": "ch_ewl_init",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLFreeRefFrm",
        "funcKey": "ewl_x280_common_c:EWLFreeRefFrm",
        "line": 797,
        "chainId": "ch_ewl_init",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLMallocLinear",
        "funcKey": "ewl_x280_common_c:EWLMallocLinear",
        "line": 821,
        "chainId": "ch_ewl_init",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLFreeLinear",
        "funcKey": "ewl_x280_common_c:EWLFreeLinear",
        "line": 927,
        "chainId": "ch_ewl_init",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLReleaseHw",
        "funcKey": "ewl_x280_common_c:EWLReleaseHw",
        "line": 960,
        "chainId": "ch_ewl_init",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLDCacheRangeFlush",
        "funcKey": "ewl_x280_common_c:EWLDCacheRangeFlush",
        "line": 998,
        "chainId": "ch_ewl_init",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLDCacheRangeRefresh",
        "funcKey": "ewl_x280_common_c:EWLDCacheRangeRefresh",
        "line": 1004,
        "chainId": "ch_ewl_init",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLmalloc",
        "funcKey": "ewl_x280_common_c:EWLmalloc",
        "line": 1026,
        "chainId": "ch_ewl_init",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLfree",
        "funcKey": "ewl_x280_common_c:EWLfree",
        "line": 1045,
        "chainId": "ch_ewl_init",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLcalloc",
        "funcKey": "ewl_x280_common_c:EWLcalloc",
        "line": 1063,
        "chainId": "ch_ewl_init",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLmemcpy",
        "funcKey": "ewl_x280_common_c:EWLmemcpy",
        "line": 1083,
        "chainId": "ch_ewl_init",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLmemset",
        "funcKey": "ewl_x280_common_c:EWLmemset",
        "line": 1099,
        "chainId": "ch_ewl_init",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLmemcmp",
        "funcKey": "ewl_x280_common_c:EWLmemcmp",
        "line": 1115,
        "chainId": "ch_ewl_standalone",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "standalone"
      }
    ],
    "chains": {
      "ch_ewl_init": {
        "id": "ch_ewl_init",
        "title": "EWLInit → ewl_open_core(/dev/hx280N) → MapAsicRegisters(/dev/mem) → EWLRelease",
        "mounts": [
          "vfs",
          "cdev_map",
          "xarray",
          "anon",
          "genpool",
          "struct",
          "shell"
        ],
        "mountNames": [
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D",
          "XArrayDispatchRack3D",
          "AnonInodesFops3D",
          "GenPoolMemory3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(Userspace实证)",
          "headLabel": "H:FFmpeg (h264_ta)",
          "summary": "taco-ffmpeg (tamediacodec_enc.c:212,227,352,404) & taco_venc_simple_example.c → libenc24.so → H.264/EWL",
          "triggerSteps": [
            {
              "lbl": "U1: h264_ta_init/encode()",
              "depth": 0,
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212,352",
              "desc": "FFmpeg H.264 硬件编码线程送入 YUV DMA-BUF 并轮询输出 NALU。"
            },
            {
              "lbl": "U2: ta_venc_* → taco_venc_*",
              "depth": 1,
              "loc": "source/common/taco-common.c:24,134",
              "desc": "经 Unified Tier-1 路由至 H.264 Tier-2 管理层与 H1 核心库。"
            }
          ],
          "libs": [
            {
              "shortName": "libavcodec.so\n(tamediacodec)",
              "badge": "libavcodec.so (FFmpeg TA)",
              "kind": "so",
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212",
              "desc": "TA FFmpeg 硬件编码适配层（h264_ta / jpeg_ta），唯一调 libenc24 Tier-1 ta_venc_* 接口。"
            },
            {
              "shortName": "libenc24.so\n(ta_venc/H1)",
              "badge": "libenc24.so",
              "kind": "bridge",
              "loc": "packages/libenc24/CMakeLists.txt:69 · linux_reference/Makefile:248",
              "desc": "硬件视频编码动态库：提供 Tier-1 (ta_venc_*)、Tier-2 (taco_venc/jenc)、H1 SDK 与 EWL 用户态驱动层。"
            },
            {
              "shortName": "libdmabufheap.so\n(carveout-cache)",
              "badge": "libdmabufheap.so",
              "kind": "so",
              "loc": "packages/libdmabufheap/BufferAllocator.cpp · EncAsicSyncBeforeStart",
              "desc": "DMA-BUF 物理连续内存分配与 D-Cache Flush/Refresh 同步库（USE_TACOSYS=y 时由 EWL/taco_venc 调入）。"
            }
          ],
          "targetLabel": "libenc24.so :: H.264 128路 / H1 引擎"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "EWLInit",
            "funcKey": "ewl_x280_common_c:EWLInit",
            "line": "linux_reference/ewl/ewl_x280_common.c:407",
            "params": [
              {
                "name": "param",
                "type": "EWLInitParam_t *",
                "val": "live(param)",
                "note": "C 原生签名形参: EWLInitParam_t * param"
              },
              {
                "name": "devid",
                "type": "unsigned int",
                "val": "live(devid)",
                "note": "C 原生签名形参: unsigned int devid"
              }
            ]
          },
          {
            "fn": "ewl_open_core",
            "funcKey": "ewl_x280_common_c:ewl_open_core",
            "line": "linux_reference/ewl/ewl_x280_common.c:213",
            "params": [
              {
                "name": "enc",
                "type": "hx280ewl_t *",
                "val": "core0|core1,sem",
                "note": "用户态 MMIO/Sem/eventfd 句柄",
                "structId": "hx280ewl_t"
              },
              {
                "name": "core",
                "type": "unsigned int",
                "val": "live(core)",
                "note": "C 原生签名形参: unsigned int core"
              }
            ]
          },
          {
            "fn": "MapAsicRegisters",
            "funcKey": "ewl_x280_common_c:MapAsicRegisters",
            "line": "linux_reference/ewl/ewl_x280_common.c:132",
            "params": [
              {
                "name": "ewl",
                "type": "hx280ewl_t *",
                "val": "core0|core1,sem",
                "note": "用户态 MMIO/Sem/eventfd 句柄",
                "structId": "hx280ewl_t"
              }
            ]
          },
          {
            "fn": "EWLEnableHW",
            "funcKey": "ewl_x280_common_c:EWLEnableHW",
            "line": "linux_reference/ewl/ewl_x280_common.c:670",
            "params": [
              {
                "name": "inst",
                "type": "const void *",
                "val": "live(inst)",
                "note": "C 原生签名形参: const void *inst"
              },
              {
                "name": "offset",
                "type": "uint32_t",
                "val": "live(offset)",
                "note": "C 原生签名形参: uint32_t offset"
              },
              {
                "name": "val",
                "type": "uint32_t",
                "val": "live(val)",
                "note": "C 原生签名形参: uint32_t val"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "AST call"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "AST call"
          },
          {
            "from": 0,
            "to": 3,
            "kind": "dispatch",
            "label": "后续点火"
          }
        ],
        "beats": [
          {
            "label": "1/4 EWLInit → HandleSIGIO + Open",
            "funcKey": "ewl_x280_common_c:EWLInit",
            "func": "EWLInit",
            "file": "linux_reference/ewl/ewl_x280_common.c",
            "sig": "const void *EWLInit(EWLInitParam_t * param, unsigned int devid)",
            "activeNodeIdx": 0,
            "hl": [
              407,
              471,
              489,
              492
            ],
            "note": "EWLInit() 首先 open(\"/dev/mem\", O_RDWR|O_SYNC) 并创建 DmabufHeapBufferAllocator（注意此时尚未打开 /dev/hx280N，也未分配 dmabuf！）。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "mem",
                "allRows": true,
                "priv": "&memory_fops",
                "fopsName": "&hx280enc_fops",
                "fopsShort": "&hx280enc",
                "litDentry": true,
                "litInode": true,
                "litFile": true,
                "litClass": false,
                "rows": [
                  {
                    "key": "hx2800",
                    "path": "/dev/hx2800",
                    "rdev": "249:0",
                    "present": true,
                    "active": false,
                    "fileTxt": "&hx280enc_fops\n[Core0]"
                  },
                  {
                    "key": "hx2801",
                    "path": "/dev/hx2801",
                    "rdev": "249:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&hx280enc_fops\n[Core1]"
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem",
                    "rdev": "1:1",
                    "present": true,
                    "active": true,
                    "fileTxt": "&memory_fops\n[MMIO映]"
                  },
                  {
                    "key": "proc_umap",
                    "path": "/proc/umap/venc/\nframe_rate",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "fileTxt": "umap_entry\n(h264/jpeg)"
                  },
                  {
                    "key": "umap",
                    "path": "/dev/umap\n[libumap]",
                    "rdev": "10:misc",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "fileTxt": "&misc→&umap_fops\n[UMAP通信]",
                    "miscTxt": "&misc→\n&umap_fops"
                  }
                ],
                "fileLoc": "fs/char_dev.c:412 · linux_reference/kernel_module/hx280enc.c:250"
              },
              "cdev": {
                "mode": "pillar2",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": "mem1",
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "allocating",
                "ioctlLit": "ISR",
                "structId": "fasync_struct",
                "title": "anon_inodefs → eventfd (IRQ唤醒)",
                "allocLbl": "eventfd(0)\n(NONBLOCK)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → eventfd (IRQ唤醒)",
                "hdrLoc": "linux_reference/ewl/ewl_x280_common.c:241 · hx280enc.c:726",
                "fruitLbl": "anon:eventfd\n(SIGIO→RT)",
                "f2Lbl": "file#2 →\n&evfd_fops",
                "specs": [
                  {
                    "id": "regirq",
                    "txt": "EWLRegIrq\n(g_irq[128])",
                    "x": -4.7,
                    "y": 0.0,
                    "col": 3718648,
                    "key": "REGIRQ"
                  },
                  {
                    "id": "isr",
                    "txt": "hx280_isr\n(清~0x101)",
                    "x": 0.0,
                    "y": 0.0,
                    "col": 2282478,
                    "key": "ISR"
                  },
                  {
                    "id": "sigio",
                    "txt": "kill_fasync\n(发SIGIO)",
                    "x": 4.7,
                    "y": 0.0,
                    "col": 959977,
                    "key": "SIGIO"
                  },
                  {
                    "id": "evfd",
                    "txt": "sig_handler\n(写evfd+1)",
                    "x": -4.7,
                    "y": -2.9,
                    "col": 165063,
                    "key": "EVFD"
                  },
                  {
                    "id": "poll",
                    "txt": "EWLWaitHw\n(poll evfd)",
                    "x": 0.0,
                    "y": -2.9,
                    "col": 1096065,
                    "key": "POLL"
                  },
                  {
                    "id": "close",
                    "txt": "close(evfd)\n(IRQ注销)",
                    "x": 4.7,
                    "y": -2.9,
                    "col": 16096779,
                    "key": "CLOSE"
                  }
                ]
              },
              "shell": {
                "dev": [
                  "+ /dev/mem [c 1:1]"
                ],
                "proc": [
                  "+ /proc/self/fd/4 -> /dev/mem"
                ],
                "sys": [
                  "/sys/dev/char/1:1 -> /dev/mem"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "xarray",
              "anon",
              "shell"
            ]
          },
          {
            "label": "2/4 open(/dev/hx280N)+Sem+IrqFd",
            "funcKey": "ewl_x280_common_c:ewl_open_core",
            "func": "ewl_open_core",
            "file": "linux_reference/ewl/ewl_x280_common.c",
            "sig": "static int ewl_open_core(hx280ewl_t *enc, unsigned int core)",
            "activeNodeIdx": 1,
            "hl": [
              213,
              226,
              238,
              249
            ],
            "note": "ewl_open_core() 遍历核索引打开 /dev/hx2800..1、调用 MapAsicRegisters() 映射 MMIO (0xc900_0000 / 0xc910_0000)、分配 Sem 0x8070/0x8080 与匿名 eventfd(0) 并注册 g_irq_table[128]。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hx2800",
                "allRows": true,
                "priv": "hx280enc_data[0]",
                "fopsName": "&hx280enc_fops",
                "fopsShort": "&hx280enc",
                "litDentry": true,
                "litInode": true,
                "litFile": true,
                "litClass": false,
                "rows": [
                  {
                    "key": "hx2800",
                    "path": "/dev/hx2800",
                    "rdev": "249:0",
                    "present": true,
                    "active": true,
                    "fileTxt": "&hx280enc_fops\n[Core0]"
                  },
                  {
                    "key": "hx2801",
                    "path": "/dev/hx2801",
                    "rdev": "249:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&hx280enc_fops\n[Core1]"
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem",
                    "rdev": "1:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&memory_fops\n[MMIO映]"
                  },
                  {
                    "key": "proc_umap",
                    "path": "/proc/umap/venc/\nframe_rate",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "fileTxt": "umap_entry\n(h264/jpeg)"
                  },
                  {
                    "key": "umap",
                    "path": "/dev/umap\n[libumap]",
                    "rdev": "10:misc",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "fileTxt": "&misc→&umap_fops\n[UMAP通信]",
                    "miscTxt": "&misc→\n&umap_fops"
                  }
                ],
                "fileLoc": "fs/char_dev.c:412 · linux_reference/kernel_module/hx280enc.c:250"
              },
              "cdev": {
                "mode": "pillar2",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": "pillar0",
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "SIGIO",
                "structId": "fasync_struct",
                "title": "anon_inodefs → eventfd (IRQ唤醒)",
                "allocLbl": "eventfd(0)\n(NONBLOCK)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → eventfd (IRQ唤醒)",
                "hdrLoc": "linux_reference/ewl/ewl_x280_common.c:241 · hx280enc.c:726",
                "fruitLbl": "anon:eventfd\n(SIGIO→RT)",
                "f2Lbl": "file#2 →\n&evfd_fops",
                "specs": [
                  {
                    "id": "regirq",
                    "txt": "EWLRegIrq\n(g_irq[128])",
                    "x": -4.7,
                    "y": 0.0,
                    "col": 3718648,
                    "key": "REGIRQ"
                  },
                  {
                    "id": "isr",
                    "txt": "hx280_isr\n(清~0x101)",
                    "x": 0.0,
                    "y": 0.0,
                    "col": 2282478,
                    "key": "ISR"
                  },
                  {
                    "id": "sigio",
                    "txt": "kill_fasync\n(发SIGIO)",
                    "x": 4.7,
                    "y": 0.0,
                    "col": 959977,
                    "key": "SIGIO"
                  },
                  {
                    "id": "evfd",
                    "txt": "sig_handler\n(写evfd+1)",
                    "x": -4.7,
                    "y": -2.9,
                    "col": 165063,
                    "key": "EVFD"
                  },
                  {
                    "id": "poll",
                    "txt": "EWLWaitHw\n(poll evfd)",
                    "x": 0.0,
                    "y": -2.9,
                    "col": 1096065,
                    "key": "POLL"
                  },
                  {
                    "id": "close",
                    "txt": "close(evfd)\n(IRQ注销)",
                    "x": 4.7,
                    "y": -2.9,
                    "col": 16096779,
                    "key": "CLOSE"
                  }
                ]
              },
              "shell": {
                "dev": [
                  "+ /dev/hx2800 [c 249:0]",
                  "+ /dev/hx2801 [c 249:1]"
                ],
                "proc": [
                  "+ /proc/self/fd/3 -> /dev/hx2800",
                  "+ /proc/self/fd/5 -> anon_inode:[eventfd]",
                  "+ /proc/sysvipc/sem [0x8070/0x8080]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "xarray",
              "anon",
              "shell"
            ]
          },
          {
            "label": "3/4 IOCGHWOFFSET + /dev/mem mmap",
            "funcKey": "ewl_x280_common_c:MapAsicRegisters",
            "func": "MapAsicRegisters",
            "file": "linux_reference/ewl/ewl_x280_common.c",
            "sig": "int MapAsicRegisters(hx280ewl_t * ewl)",
            "activeNodeIdx": 2,
            "hl": [
              132,
              138,
              143,
              147
            ],
            "note": "排雷核心！先对 hx2800 调 ioctl(IOCGHWOFFSET/SIZE) 取 0xc900_0000，再对 M1 /dev/mem mmap 进 pRegBase！",
            "modelState": {
              "genpool": {
                "mode": "mmio_stack",
                "lit": "venc0",
                "litCore": 0,
                "hdrLabel": "GenPoolMemory3D · DTS ea65xx.dtsi VENC MMIO + SYSREG",
                "panelTitle": "DTS ea65xx.dtsi · VENC MMIO + SYSREG 物理内存栈 (高→低)",
                "totalLabel": "venc0/1 1.172 KB · sysreg0/1 8 B",
                "memStack": [
                  {
                    "edge": "top",
                    "range": "0xc9f0_0420 ~ 0xc9f0_0427",
                    "size": "8 B",
                    "desc": "venc1 SYSREG (高4位扩展页窗)",
                    "pill": "ioremap(8B)"
                  },
                  {
                    "range": "0xc9f0_0028 ~ 0xc9f0_041f",
                    "size": "1,016 B",
                    "desc": "未映射 MMIO 空洞 (HOLE)",
                    "pill": "HOLE"
                  },
                  {
                    "range": "0xc9f0_0020 ~ 0xc9f0_0027",
                    "size": "8 B",
                    "desc": "venc0 SYSREG (share_mem + high4)",
                    "pill": "ioremap(8B)"
                  },
                  {
                    "range": "0xc910_04b0 ~ 0xc9f0_001f",
                    "size": "13.9989 MB",
                    "desc": "跨外设未映射物理间隙 (HOLE)",
                    "pill": "HOLE"
                  },
                  {
                    "range": "0xc910_0000 ~ 0xc910_04af",
                    "size": "1.172 KB",
                    "desc": "venc1 ASIC IRQ137 (reg[0]=0x4b0)",
                    "pill": "/dev/hx2801"
                  },
                  {
                    "range": "0xc900_04b0 ~ 0xc90f_ffff",
                    "size": "0.9989 MB",
                    "desc": "双核间隙空洞 (HOLE)",
                    "pill": "HOLE"
                  },
                  {
                    "edge": "bot",
                    "range": "0xc900_0000 ~ 0xc900_04af",
                    "size": "1.172 KB",
                    "desc": "venc0 ASIC IRQ135 (reg[0]=0x4b0)",
                    "pill": "/dev/hx2800"
                  }
                ],
                "loc": "ea65xx.dtsi:1706 · linux_reference/kernel_module/hx280enc.c:302-364"
              },
              "structs": [
                {
                  "structId": "hx280ewl_t",
                  "highlightFields": [
                    "fd_mem",
                    "regBase",
                    "regSize",
                    "pRegBase",
                    "regBases[EWL_MAX_CORES]",
                    "pRegBases[EWL_MAX_CORES]"
                  ],
                  "overrides": {
                    "regBase": "0xc900_0000 / 0xc910_0000",
                    "regSize": "0x04b0 (1.172 KB)",
                    "fd_mem": "fd=4 (/dev/mem)"
                  }
                }
              ],
              "shell": {
                "dev": [
                  "~ /dev/mem [O_SYNC 0xc900_0000]"
                ],
                "proc": [
                  "/proc/self/fd/4 -> /dev/mem",
                  "/proc/iomem [0xc900_0000~0xc900_04af]"
                ],
                "sys": [
                  "/sys/devices/platform/c900_0000.venc/"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "focusBay": "genpool"
          },
          {
            "label": "4/4 F_SETSIG + 写regMirror并0x38回读",
            "funcKey": "ewl_x280_common_c:EWLEnableHW",
            "func": "EWLEnableHW",
            "file": "linux_reference/ewl/ewl_x280_common.c",
            "sig": "void EWLEnableHW(const void *inst, uint32_t offset, uint32_t val)",
            "activeNodeIdx": 3,
            "hl": [
              670,
              683,
              694,
              697
            ],
            "note": "fcntl(F_SETSIG) 绑实时信号后，调 EWLWriteRegChecked 写 0x38 bit0=1 并回读验证不丢写！",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hx2800",
                "allRows": true,
                "priv": "无(尚未open)",
                "fopsName": "&hx280enc_fops",
                "fopsShort": "&hx280enc",
                "litDentry": true,
                "litInode": true,
                "litFile": true,
                "litClass": false,
                "rows": [
                  {
                    "key": "hx2800",
                    "path": "/dev/hx2800",
                    "rdev": "249:0",
                    "present": true,
                    "active": true,
                    "fileTxt": "&hx280enc_fops\n[Core0]"
                  },
                  {
                    "key": "hx2801",
                    "path": "/dev/hx2801",
                    "rdev": "249:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&hx280enc_fops\n[Core1]"
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem",
                    "rdev": "1:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&memory_fops\n[MMIO映]"
                  },
                  {
                    "key": "proc_umap",
                    "path": "/proc/umap/venc/\nframe_rate",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "fileTxt": "umap_entry\n(h264/jpeg)"
                  },
                  {
                    "key": "umap",
                    "path": "/dev/umap\n[libumap]",
                    "rdev": "10:misc",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "fileTxt": "&misc→&umap_fops\n[UMAP通信]",
                    "miscTxt": "&misc→\n&umap_fops"
                  }
                ],
                "fileLoc": "fs/char_dev.c:412 · linux_reference/kernel_module/hx280enc.c:250"
              },
              "cdev": {
                "mode": "pillar2",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": "pillar0",
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "SIGIO",
                "structId": "fasync_struct",
                "title": "anon_inodefs → eventfd (IRQ唤醒)",
                "allocLbl": "eventfd(0)\n(NONBLOCK)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → eventfd (IRQ唤醒)",
                "hdrLoc": "linux_reference/ewl/ewl_x280_common.c:241 · hx280enc.c:726",
                "fruitLbl": "anon:eventfd\n(SIGIO→RT)",
                "f2Lbl": "file#2 →\n&evfd_fops",
                "specs": [
                  {
                    "id": "regirq",
                    "txt": "EWLRegIrq\n(g_irq[128])",
                    "x": -4.7,
                    "y": 0.0,
                    "col": 3718648,
                    "key": "REGIRQ"
                  },
                  {
                    "id": "isr",
                    "txt": "hx280_isr\n(清~0x101)",
                    "x": 0.0,
                    "y": 0.0,
                    "col": 2282478,
                    "key": "ISR"
                  },
                  {
                    "id": "sigio",
                    "txt": "kill_fasync\n(发SIGIO)",
                    "x": 4.7,
                    "y": 0.0,
                    "col": 959977,
                    "key": "SIGIO"
                  },
                  {
                    "id": "evfd",
                    "txt": "sig_handler\n(写evfd+1)",
                    "x": -4.7,
                    "y": -2.9,
                    "col": 165063,
                    "key": "EVFD"
                  },
                  {
                    "id": "poll",
                    "txt": "EWLWaitHw\n(poll evfd)",
                    "x": 0.0,
                    "y": -2.9,
                    "col": 1096065,
                    "key": "POLL"
                  },
                  {
                    "id": "close",
                    "txt": "close(evfd)\n(IRQ注销)",
                    "x": 4.7,
                    "y": -2.9,
                    "col": 16096779,
                    "key": "CLOSE"
                  }
                ]
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800",
                  "/proc/self/fd/5 -> anon_inode:[eventfd]"
                ],
                "sys": [
                  "/sys/devices/platform/c900_0000.venc/"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "xarray",
              "anon",
              "shell"
            ]
          }
        ]
      },
      "ch_ewl_standalone": {
        "id": "ch_ewl_standalone",
        "title": "独立函数 (0 AST callers): EWLmemcmp",
        "mounts": [
          "shell"
        ],
        "mountNames": [
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "standalone",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "∅ 无上层调用\n(0 AST callers)",
          "summary": "全仓 Clang AST 与跨包扫描证实 EWLmemcmp 拥有 0 个调用方",
          "triggerSteps": [],
          "libs": [],
          "targetLabel": "0 上层调用方"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "EWLmemcmp",
            "funcKey": "ewl_x280_common_c:EWLmemcmp",
            "line": "linux_reference/ewl/ewl_x280_common.c:1115",
            "params": [
              {
                "name": "s1",
                "type": "const void *",
                "val": "live(s1)",
                "note": "C 原生签名形参: const void *s1"
              },
              {
                "name": "s2",
                "type": "const void *",
                "val": "live(s2)",
                "note": "C 原生签名形参: const void *s2"
              },
              {
                "name": "n",
                "type": "uint32_t",
                "val": "live(n)",
                "note": "C 原生签名形参: uint32_t n"
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 EWLmemcmp (0 AST callers)",
            "funcKey": "ewl_x280_common_c:EWLmemcmp",
            "func": "EWLmemcmp",
            "file": "linux_reference/ewl/ewl_x280_common.c",
            "sig": "int EWLmemcmp(const void *s1, const void *s2, uint32_t n)",
            "activeNodeIdx": 0,
            "hl": [
              1115,
              1115,
              1117
            ],
            "note": "仅封装标准库 memcmp，当前工程及所有上层组件无任何函数调用它。",
            "modelState": {
              "shell": {
                "dev": [],
                "proc": [
                  "/proc/self/maps [libenc24.so]"
                ],
                "sys": []
              }
            },
            "mounts": [
              "shell"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "ewl_x280_irq_c",
    "path": "linux_reference/ewl/ewl_x280_irq.c",
    "shortName": "ewl_x280_irq.c",
    "obj": "ewl_x280_irq.o",
    "isKernel": false,
    "prov": "modified",
    "summary": "【TACO修改 · 双核窃取 & eventfd 无锁中断 (12 AST函数)】含 .init_array 构造函数 ewl_irq_table_init、双核 Sem 窃取、SIGRTMAX 信号路由 g_irq_table 与 poll 唤醒。",
    "defaultChainId": "ch_ewl_steal",
    "outline": [
      {
        "fn": "EWLGetIrqSignal",
        "funcKey": "ewl_x280_irq_c:EWLGetIrqSignal",
        "line": 78,
        "chainId": "ch_ewl_steal",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "ewl_irq_table_init",
        "funcKey": "ewl_x280_irq_c:ewl_irq_table_init",
        "line": 93,
        "chainId": "ch_ewl_elf_init",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "internal_only"
      },
      {
        "fn": "EWLRegisterIrqFd",
        "funcKey": "ewl_x280_irq_c:EWLRegisterIrqFd",
        "line": 117,
        "chainId": "ch_ewl_steal",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLUnregisterIrqFd",
        "funcKey": "ewl_x280_irq_c:EWLUnregisterIrqFd",
        "line": 157,
        "chainId": "ch_ewl_steal",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "ewl_lookup_evfd_by_fd",
        "funcKey": "ewl_x280_irq_c:ewl_lookup_evfd_by_fd",
        "line": 183,
        "chainId": "ch_ewl_steal",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "sig_handler_irq",
        "funcKey": "ewl_x280_irq_c:sig_handler_irq",
        "line": 195,
        "chainId": "ch_ewl_steal",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "HandleSIGIO",
        "funcKey": "ewl_x280_irq_c:HandleSIGIO",
        "line": 218,
        "chainId": "ch_ewl_steal",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "ewl_drain_eventfd",
        "funcKey": "ewl_x280_irq_c:ewl_drain_eventfd",
        "line": 248,
        "chainId": "ch_ewl_steal",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "ewl_try_core",
        "funcKey": "ewl_x280_irq_c:ewl_try_core",
        "line": 259,
        "chainId": "ch_ewl_steal",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "ewl_finish_lock_core",
        "funcKey": "ewl_x280_irq_c:ewl_finish_lock_core",
        "line": 268,
        "chainId": "ch_ewl_steal",
        "beatIdx": 0,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLReserveHw",
        "funcKey": "ewl_x280_irq_c:EWLReserveHw",
        "line": 291,
        "chainId": "ch_ewl_steal",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "userspace_sdk_chain"
      },
      {
        "fn": "EWLWaitHwRdy",
        "funcKey": "ewl_x280_irq_c:EWLWaitHwRdy",
        "line": 371,
        "chainId": "ch_ewl_steal",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_sdk_chain"
      }
    ],
    "chains": {
      "ch_ewl_steal": {
        "id": "ch_ewl_steal",
        "title": "EWLReserveHw(ewl_try_core/finish_lock) → sig_handler_irq(si_fd→evfd) → EWLWaitHwRdy",
        "mounts": [
          "list",
          "xarray",
          "anon",
          "shell"
        ],
        "mountNames": [
          "LinkedList1DStrip3D",
          "XArrayDispatchRack3D",
          "AnonInodesFops3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层App树\n(Userspace实证)",
          "headLabel": "H:FFmpeg (h264_ta)",
          "summary": "taco-ffmpeg (tamediacodec_enc.c:212,227,352,404) & taco_venc_simple_example.c → libenc24.so → H.264/EWL",
          "triggerSteps": [
            {
              "lbl": "U1: h264_ta_init/encode()",
              "depth": 0,
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212,352",
              "desc": "FFmpeg H.264 硬件编码线程送入 YUV DMA-BUF 并轮询输出 NALU。"
            },
            {
              "lbl": "U2: ta_venc_* → taco_venc_*",
              "depth": 1,
              "loc": "source/common/taco-common.c:24,134",
              "desc": "经 Unified Tier-1 路由至 H.264 Tier-2 管理层与 H1 核心库。"
            }
          ],
          "libs": [
            {
              "shortName": "libavcodec.so\n(tamediacodec)",
              "badge": "libavcodec.so (FFmpeg TA)",
              "kind": "so",
              "loc": "packages/taco-ffmpeg/libavcodec/tamediacodec_enc.c:212",
              "desc": "TA FFmpeg 硬件编码适配层（h264_ta / jpeg_ta），唯一调 libenc24 Tier-1 ta_venc_* 接口。"
            },
            {
              "shortName": "libenc24.so\n(ta_venc/H1)",
              "badge": "libenc24.so",
              "kind": "bridge",
              "loc": "packages/libenc24/CMakeLists.txt:69 · linux_reference/Makefile:248",
              "desc": "硬件视频编码动态库：提供 Tier-1 (ta_venc_*)、Tier-2 (taco_venc/jenc)、H1 SDK 与 EWL 用户态驱动层。"
            },
            {
              "shortName": "libdmabufheap.so\n(carveout-cache)",
              "badge": "libdmabufheap.so",
              "kind": "so",
              "loc": "packages/libdmabufheap/BufferAllocator.cpp · EncAsicSyncBeforeStart",
              "desc": "DMA-BUF 物理连续内存分配与 D-Cache Flush/Refresh 同步库（USE_TACOSYS=y 时由 EWL/taco_venc 调入）。"
            }
          ],
          "targetLabel": "libenc24.so :: H.264 128路 / H1 引擎"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "EWLReserveHw",
            "funcKey": "ewl_x280_irq_c:EWLReserveHw",
            "line": "linux_reference/ewl/ewl_x280_irq.c:291",
            "params": [
              {
                "name": "inst",
                "type": "const void *",
                "val": "live(inst)",
                "note": "C 原生签名形参: const void *inst"
              }
            ]
          },
          {
            "fn": "sig_handler_irq",
            "funcKey": "ewl_x280_irq_c:sig_handler_irq",
            "line": "linux_reference/ewl/ewl_x280_irq.c:195",
            "params": [
              {
                "name": "sig",
                "type": "int",
                "val": "live(sig)",
                "note": "C 原生签名形参: int sig"
              },
              {
                "name": "info",
                "type": "siginfo_t *",
                "val": "live(info)",
                "note": "C 原生签名形参: siginfo_t *info"
              },
              {
                "name": "ucontext",
                "type": "void *",
                "val": "live(ucontext)",
                "note": "C 原生签名形参: void *ucontext"
              }
            ]
          },
          {
            "fn": "EWLWaitHwRdy",
            "funcKey": "ewl_x280_irq_c:EWLWaitHwRdy",
            "line": "linux_reference/ewl/ewl_x280_irq.c:371",
            "params": [
              {
                "name": "inst",
                "type": "const void *",
                "val": "live(inst)",
                "note": "C 原生签名形参: const void *inst"
              },
              {
                "name": "slicesReady",
                "type": "uint32_t *",
                "val": "live(slicesReady)",
                "note": "C 原生签名形参: uint32_t *slicesReady"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "调用时序"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "调用时序"
          }
        ],
        "beats": [
          {
            "label": "1/3 EWLReserveHw→trywait窃取闲核",
            "funcKey": "ewl_x280_irq_c:EWLReserveHw",
            "func": "EWLReserveHw",
            "file": "linux_reference/ewl/ewl_x280_irq.c",
            "sig": "int32_t EWLReserveHw(const void *inst)",
            "activeNodeIdx": 0,
            "hl": [
              291,
              316,
              329,
              336
            ],
            "note": "AST 链：EWLCoreLock → ewl_try_core(preferred) 繁忙即切换闲核 → ewl_finish_lock_core (IOCSETPHYHIGH)！",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 1,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "REGIRQ",
                "structId": "fasync_struct",
                "title": "anon_inodefs → eventfd (IRQ唤醒)",
                "allocLbl": "eventfd(0)\n(NONBLOCK)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → eventfd (IRQ唤醒)",
                "hdrLoc": "linux_reference/ewl/ewl_x280_common.c:241 · hx280enc.c:726",
                "fruitLbl": "anon:eventfd\n(SIGIO→RT)",
                "f2Lbl": "file#2 →\n&evfd_fops",
                "specs": [
                  {
                    "id": "regirq",
                    "txt": "EWLRegIrq\n(g_irq[128])",
                    "x": -4.7,
                    "y": 0.0,
                    "col": 3718648,
                    "key": "REGIRQ"
                  },
                  {
                    "id": "isr",
                    "txt": "hx280_isr\n(清~0x101)",
                    "x": 0.0,
                    "y": 0.0,
                    "col": 2282478,
                    "key": "ISR"
                  },
                  {
                    "id": "sigio",
                    "txt": "kill_fasync\n(发SIGIO)",
                    "x": 4.7,
                    "y": 0.0,
                    "col": 959977,
                    "key": "SIGIO"
                  },
                  {
                    "id": "evfd",
                    "txt": "sig_handler\n(写evfd+1)",
                    "x": -4.7,
                    "y": -2.9,
                    "col": 165063,
                    "key": "EVFD"
                  },
                  {
                    "id": "poll",
                    "txt": "EWLWaitHw\n(poll evfd)",
                    "x": 0.0,
                    "y": -2.9,
                    "col": 1096065,
                    "key": "POLL"
                  },
                  {
                    "id": "close",
                    "txt": "close(evfd)\n(IRQ注销)",
                    "x": 4.7,
                    "y": -2.9,
                    "col": 16096779,
                    "key": "CLOSE"
                  }
                ]
              },
              "list": {
                "listName": "g_irq_table[SIG]",
                "nodes": [
                  "ev0:fd3",
                  "ev1:fd4"
                ],
                "litIdx": 1,
                "locked": true,
                "hdrLabel": "静态原子数组 g_irq_table[128]",
                "headLabel": "H:g_irq",
                "lockLabel": "atomic CAS 无锁查找",
                "loc": "linux_reference/ewl/ewl_x280_irq.c:91,117,195"
              },
              "shell": {
                "dev": [
                  "/dev/hx2801 [c 249:1]"
                ],
                "proc": [
                  "~ /proc/sysvipc/sem [0x8080]",
                  "/proc/self/fd/6 -> anon_inode:[eventfd]",
                  "/proc/interrupts [137 hx280enc]"
                ],
                "sys": [
                  "/sys/devices/platform/c910_0000.venc/ [0xc9f0_0420]"
                ]
              }
            },
            "mounts": [
              "list",
              "xarray",
              "anon",
              "shell"
            ]
          },
          {
            "label": "2/3 sig_handler_irq→lookup_evfd→write",
            "funcKey": "ewl_x280_irq_c:sig_handler_irq",
            "func": "sig_handler_irq",
            "file": "linux_reference/ewl/ewl_x280_irq.c",
            "sig": "static void sig_handler_irq(int sig, siginfo_t *info, void *ucontext)",
            "activeNodeIdx": 1,
            "hl": [
              195,
              204,
              207,
              211
            ],
            "note": "HandleSIGIO 通过 sa_sigaction 注册；内核 kill_fasync 送达后查 ewl_lookup_evfd_by_fd 并 write(eventfd, 1)。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 1,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "SIGIO",
                "structId": "fasync_struct",
                "title": "anon_inodefs → eventfd (IRQ唤醒)",
                "allocLbl": "eventfd(0)\n(NONBLOCK)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → eventfd (IRQ唤醒)",
                "hdrLoc": "linux_reference/ewl/ewl_x280_common.c:241 · hx280enc.c:726",
                "fruitLbl": "anon:eventfd\n(SIGIO→RT)",
                "f2Lbl": "file#2 →\n&evfd_fops",
                "specs": [
                  {
                    "id": "regirq",
                    "txt": "EWLRegIrq\n(g_irq[128])",
                    "x": -4.7,
                    "y": 0.0,
                    "col": 3718648,
                    "key": "REGIRQ"
                  },
                  {
                    "id": "isr",
                    "txt": "hx280_isr\n(清~0x101)",
                    "x": 0.0,
                    "y": 0.0,
                    "col": 2282478,
                    "key": "ISR"
                  },
                  {
                    "id": "sigio",
                    "txt": "kill_fasync\n(发SIGIO)",
                    "x": 4.7,
                    "y": 0.0,
                    "col": 959977,
                    "key": "SIGIO"
                  },
                  {
                    "id": "evfd",
                    "txt": "sig_handler\n(写evfd+1)",
                    "x": -4.7,
                    "y": -2.9,
                    "col": 165063,
                    "key": "EVFD"
                  },
                  {
                    "id": "poll",
                    "txt": "EWLWaitHw\n(poll evfd)",
                    "x": 0.0,
                    "y": -2.9,
                    "col": 1096065,
                    "key": "POLL"
                  },
                  {
                    "id": "close",
                    "txt": "close(evfd)\n(IRQ注销)",
                    "x": 4.7,
                    "y": -2.9,
                    "col": 16096779,
                    "key": "CLOSE"
                  }
                ]
              },
              "list": {
                "listName": "g_irq_table[SIG]",
                "nodes": [
                  "ev0:fd3",
                  "ev1:fd4 ★"
                ],
                "litIdx": 1,
                "scanning": true,
                "hdrLabel": "静态原子数组 g_irq_table[128]",
                "headLabel": "H:g_irq",
                "lockLabel": "atomic CAS 无锁查找",
                "loc": "linux_reference/ewl/ewl_x280_irq.c:91,117,195"
              },
              "shell": {
                "dev": [
                  "/dev/hx2801 [c 249:1]"
                ],
                "proc": [
                  "~ /proc/sysvipc/sem [0x8080]",
                  "/proc/self/fd/6 -> anon_inode:[eventfd]",
                  "/proc/interrupts [137 hx280enc]"
                ],
                "sys": [
                  "/sys/devices/platform/c910_0000.venc/ [0xc9f0_0420]"
                ]
              }
            },
            "mounts": [
              "list",
              "xarray",
              "anon",
              "shell"
            ]
          },
          {
            "label": "3/3 poll(eventfd) 阻塞唤醒",
            "funcKey": "ewl_x280_irq_c:EWLWaitHwRdy",
            "func": "EWLWaitHwRdy",
            "file": "linux_reference/ewl/ewl_x280_irq.c",
            "sig": "int32_t EWLWaitHwRdy(const void *inst, uint32_t *slicesReady)",
            "activeNodeIdx": 2,
            "hl": [
              371,
              400,
              415,
              416
            ],
            "note": "编码线程在 poll(eventfd) 上睡去，被 sig_handler_irq write(1) 无锁唤醒后读 status！",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": -1,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "SIGIO",
                "structId": "fasync_struct",
                "title": "anon_inodefs → eventfd (IRQ唤醒)",
                "allocLbl": "eventfd(0)\n(NONBLOCK)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → eventfd (IRQ唤醒)",
                "hdrLoc": "linux_reference/ewl/ewl_x280_common.c:241 · hx280enc.c:726",
                "fruitLbl": "anon:eventfd\n(SIGIO→RT)",
                "f2Lbl": "file#2 →\n&evfd_fops",
                "specs": [
                  {
                    "id": "regirq",
                    "txt": "EWLRegIrq\n(g_irq[128])",
                    "x": -4.7,
                    "y": 0.0,
                    "col": 3718648,
                    "key": "REGIRQ"
                  },
                  {
                    "id": "isr",
                    "txt": "hx280_isr\n(清~0x101)",
                    "x": 0.0,
                    "y": 0.0,
                    "col": 2282478,
                    "key": "ISR"
                  },
                  {
                    "id": "sigio",
                    "txt": "kill_fasync\n(发SIGIO)",
                    "x": 4.7,
                    "y": 0.0,
                    "col": 959977,
                    "key": "SIGIO"
                  },
                  {
                    "id": "evfd",
                    "txt": "sig_handler\n(写evfd+1)",
                    "x": -4.7,
                    "y": -2.9,
                    "col": 165063,
                    "key": "EVFD"
                  },
                  {
                    "id": "poll",
                    "txt": "EWLWaitHw\n(poll evfd)",
                    "x": 0.0,
                    "y": -2.9,
                    "col": 1096065,
                    "key": "POLL"
                  },
                  {
                    "id": "close",
                    "txt": "close(evfd)\n(IRQ注销)",
                    "x": 4.7,
                    "y": -2.9,
                    "col": 16096779,
                    "key": "CLOSE"
                  }
                ]
              },
              "list": {
                "listName": "g_irq_table[SIG]",
                "nodes": [
                  "ev0",
                  "ev1"
                ],
                "litIdx": -1,
                "hdrLabel": "静态原子数组 g_irq_table[128]",
                "headLabel": "H:g_irq",
                "lockLabel": "atomic CAS 无锁查找",
                "loc": "linux_reference/ewl/ewl_x280_irq.c:91,117,195"
              },
              "shell": {
                "dev": [
                  "/dev/hx2801 [c 249:1]"
                ],
                "proc": [
                  "~ /proc/sysvipc/sem [0x8080]",
                  "/proc/self/fd/6 -> anon_inode:[eventfd]",
                  "/proc/interrupts [137 hx280enc]"
                ],
                "sys": [
                  "/sys/devices/platform/c910_0000.venc/ [0xc9f0_0420]"
                ]
              }
            },
            "mounts": [
              "list",
              "xarray",
              "anon",
              "shell"
            ]
          }
        ]
      },
      "ch_ewl_elf_init": {
        "id": "ch_ewl_elf_init",
        "title": "ELF构造启动: __attribute__((constructor)) ewl_irq_table_init() (.init_array before main)",
        "mounts": [
          "list",
          "shell"
        ],
        "mountNames": [
          "LinkedList1DStrip3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "internal_only",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "ELF动态库加载构造\n(.init_array)",
          "summary": "__attribute__((constructor)) 修饰函数：动态链接器 ld-linux 加载 libenc24.so 时在 main() 之前自动触发（非业务代码显式调用）",
          "triggerSteps": [
            {
              "lbl": "ELF0: dlopen / ld-linux.so",
              "depth": 0,
              "loc": "glibc ELF .init_array 段",
              "desc": "进程装载 libenc24.so 阶段按 .init_array 顺序自动执行。"
            },
            {
              "lbl": "ELF1: __attribute__((constructor))",
              "depth": 1,
              "loc": "linux_reference/ewl/ewl_x280_irq.c:93-112",
              "desc": "在无锁静态启动环境预探测空闲 SIGRTMIN..SIGRTMAX 实时信号范围。"
            }
          ],
          "libs": [],
          "targetLabel": "ld-linux .init_array 自动执行 (before main)"
        },
        "zone1Title": "SDK/源码调用树",
        "nodes": [
          {
            "fn": "ewl_irq_table_init",
            "funcKey": "ewl_x280_irq_c:ewl_irq_table_init",
            "line": "linux_reference/ewl/ewl_x280_irq.c:93",
            "params": [
              {
                "name": "ewl_irq_table_init(void",
                "type": "(constructor)) static void",
                "val": "live(ewl_irq_table_init(void)",
                "note": "C 原生签名形参: (constructor)) static void ewl_irq_table_init(void"
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 ewl_irq_table_init (.init_array)",
            "funcKey": "ewl_x280_irq_c:ewl_irq_table_init",
            "func": "ewl_irq_table_init",
            "file": "linux_reference/ewl/ewl_x280_irq.c",
            "sig": "__attribute__((constructor)) static void ewl_irq_table_init(void)",
            "activeNodeIdx": 0,
            "hl": [
              93,
              93,
              106
            ],
            "note": "动态库装载时早于 main() 自动探测并挑选空闲 SIGRTMIN..SIGRTMAX，避免与用户 App 信号冲突。",
            "modelState": {
              "list": {
                "listName": "ELF .init_array",
                "nodes": [
                  "ewl_irq_table_init"
                ],
                "litIdx": 0
              },
              "shell": {
                "dev": [],
                "proc": [
                  "/proc/self/maps [libenc24.so]"
                ],
                "sys": []
              }
            },
            "mounts": [
              "list",
              "shell"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "hx280enc_c",
    "path": "linux_reference/kernel_module/hx280enc.c",
    "shortName": "hx280enc.c",
    "obj": "hwenc.ko (hx280enc.o)",
    "isKernel": true,
    "prov": "modified",
    "summary": "【TACO修改 · 内核双核极薄驱动 (24 AST函数)】严格拆分真实触发起源：init/cleanup(内核initcall)、probe/move/PM(DTS总线)、isr(硬件PLIC中断)、fops_open/ioctl/fasync/release(EWL系统调用) 与 mmap stub(-EINVAL)！",
    "defaultChainId": "ch_hx_init_cleanup",
    "outline": [
      {
        "fn": "hx280enc_vm_fault",
        "funcKey": "hx280enc_c:hx280enc_vm_fault",
        "line": 151,
        "chainId": "ch_hx_mmap_stub",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "kernel_internal"
      },
      {
        "fn": "hx280enc_vm_open",
        "funcKey": "hx280enc_c:hx280enc_vm_open",
        "line": 158,
        "chainId": "ch_hx_mmap_stub",
        "beatIdx": 1,
        "kind": "callback",
        "originKind": "kernel_internal"
      },
      {
        "fn": "hx280enc_vm_close",
        "funcKey": "hx280enc_c:hx280enc_vm_close",
        "line": 163,
        "chainId": "ch_hx_mmap_stub",
        "beatIdx": 1,
        "kind": "callback",
        "originKind": "kernel_internal"
      },
      {
        "fn": "hx280enc_mmap",
        "funcKey": "hx280enc_c:hx280enc_mmap",
        "line": 182,
        "chainId": "ch_hx_mmap_stub",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "kernel_internal"
      },
      {
        "fn": "hx280enc_ioctl",
        "funcKey": "hx280enc_c:hx280enc_ioctl",
        "line": 193,
        "chainId": "ch_hx_fops_syscall",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "userspace_to_kernel"
      },
      {
        "fn": "hx280enc_open",
        "funcKey": "hx280enc_c:hx280enc_open",
        "line": 250,
        "chainId": "ch_hx_fops_syscall",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "userspace_to_kernel"
      },
      {
        "fn": "hx280enc_fasync",
        "funcKey": "hx280enc_c:hx280enc_fasync",
        "line": 264,
        "chainId": "ch_hx_fops_syscall",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "userspace_to_kernel"
      },
      {
        "fn": "hx280enc_release",
        "funcKey": "hx280enc_c:hx280enc_release",
        "line": 273,
        "chainId": "ch_hx_fops_syscall",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "userspace_to_kernel"
      },
      {
        "fn": "hx280enc_probe",
        "funcKey": "hx280enc_c:hx280enc_probe",
        "line": 297,
        "chainId": "ch_hx_probe_remove",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "kernel_bus_probe"
      },
      {
        "fn": "hx280enc_move",
        "funcKey": "hx280enc_c:hx280enc_move",
        "line": 405,
        "chainId": "ch_hx_probe_remove",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "kernel_bus_probe"
      },
      {
        "fn": "hx280enc_suspend",
        "funcKey": "hx280enc_c:hx280enc_suspend",
        "line": 427,
        "chainId": "ch_hx_pm",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "kernel_bus_probe"
      },
      {
        "fn": "hx280enc_resume",
        "funcKey": "hx280enc_c:hx280enc_resume",
        "line": 447,
        "chainId": "ch_hx_pm",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "kernel_bus_probe"
      },
      {
        "fn": "venc_chrdev_init",
        "funcKey": "hx280enc_c:venc_chrdev_init",
        "line": 497,
        "chainId": "ch_hx_init_cleanup",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "kernel_internal"
      },
      {
        "fn": "venc_chrdev_exit",
        "funcKey": "hx280enc_c:venc_chrdev_exit",
        "line": 520,
        "chainId": "ch_hx_init_cleanup",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "kernel_internal"
      },
      {
        "fn": "venc_frame_rate_agg",
        "funcKey": "hx280enc_c:venc_frame_rate_agg",
        "line": 526,
        "chainId": "ch_hx_umap_agg",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "kernel_internal"
      },
      {
        "fn": "venc_umap_init",
        "funcKey": "hx280enc_c:venc_umap_init",
        "line": 555,
        "chainId": "ch_hx_init_cleanup",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "kernel_internal"
      },
      {
        "fn": "venc_umap_exit",
        "funcKey": "hx280enc_c:venc_umap_exit",
        "line": 586,
        "chainId": "ch_hx_init_cleanup",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "kernel_internal"
      },
      {
        "fn": "hx280enc_init",
        "funcKey": "hx280enc_c:hx280enc_init",
        "line": 603,
        "chainId": "ch_hx_init_cleanup",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "kernel_initcall"
      },
      {
        "fn": "hx280enc_cleanup",
        "funcKey": "hx280enc_c:hx280enc_cleanup",
        "line": 626,
        "chainId": "ch_hx_init_cleanup",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "kernel_initcall"
      },
      {
        "fn": "ReserveIO",
        "funcKey": "hx280enc_c:ReserveIO",
        "line": 637,
        "chainId": "ch_hx_probe_remove",
        "beatIdx": 1,
        "kind": "hop",
        "originKind": "kernel_internal"
      },
      {
        "fn": "ReleaseIO",
        "funcKey": "hx280enc_c:ReleaseIO",
        "line": 684,
        "chainId": "ch_hx_probe_remove",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "kernel_internal"
      },
      {
        "fn": "hx280enc_isr",
        "funcKey": "hx280enc_c:hx280enc_isr",
        "line": 698,
        "chainId": "ch_hx_isr",
        "beatIdx": 0,
        "kind": "root",
        "originKind": "kernel_irq"
      },
      {
        "fn": "ResetAsic",
        "funcKey": "hx280enc_c:ResetAsic",
        "line": 744,
        "chainId": "ch_hx_probe_remove",
        "beatIdx": 2,
        "kind": "hop",
        "originKind": "kernel_internal"
      },
      {
        "fn": "dump_regs",
        "funcKey": "hx280enc_c:dump_regs",
        "line": 757,
        "chainId": "ch_hx_fops_syscall",
        "beatIdx": 3,
        "kind": "hop",
        "originKind": "kernel_internal"
      }
    ],
    "chains": {
      "ch_hx_init_cleanup": {
        "id": "ch_hx_init_cleanup",
        "title": "module_init(hx280enc_init) → venc_chrdev_init(M249) → venc_umap_init → module_exit(hx280enc_cleanup)",
        "mounts": [
          "devtmpfs_tree",
          "vfs",
          "cdev_map",
          "procfs_sys",
          "shell"
        ],
        "mountNames": [
          "DevtmpfsWoodTree3D",
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D",
          "ProcSysFsTree3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "kernel_initcall",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核启动/卸载\n(initcall · 无App)",
          "summary": "Linux 内核 init/main.c::do_one_initcall() 或 insmod/rmmod 通过 module_init(hx280enc_init) / module_exit(hx280enc_cleanup) 自身触发，0 用户态 App 调用",
          "triggerSteps": [
            {
              "lbl": "K0: kernel_init → do_one_initcall",
              "depth": 0,
              "loc": "init/main.c · kernel/module/main.c (sys_init_module)",
              "desc": "内核启动或加载 hwenc.ko 时自动遍历 initcall 表执行模块入口，完全不经过任何用户态进程或 .so。"
            },
            {
              "lbl": "K1: module_init / module_exit",
              "depth": 1,
              "loc": "linux_reference/kernel_module/hx280enc.c:634-635",
              "desc": "按源码注册/反注册 chrdev(M249)、umap 与 platform_driver。"
            }
          ],
          "libs": [],
          "targetLabel": "内核态自身初始化/卸载闭环（0 App / 0 .so）"
        },
        "zone1Title": "内核调用树",
        "nodes": [
          {
            "fn": "hx280enc_init",
            "funcKey": "hx280enc_c:hx280enc_init",
            "line": "linux_reference/kernel_module/hx280enc.c:603",
            "params": []
          },
          {
            "fn": "venc_chrdev_init",
            "funcKey": "hx280enc_c:venc_chrdev_init",
            "line": "linux_reference/kernel_module/hx280enc.c:497",
            "params": []
          },
          {
            "fn": "venc_umap_init",
            "funcKey": "hx280enc_c:venc_umap_init",
            "line": "linux_reference/kernel_module/hx280enc.c:555",
            "params": []
          },
          {
            "fn": "hx280enc_cleanup",
            "funcKey": "hx280enc_c:hx280enc_cleanup",
            "line": "linux_reference/kernel_module/hx280enc.c:626",
            "params": []
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "AST call"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct",
            "label": "AST call"
          },
          {
            "from": 0,
            "to": 3,
            "kind": "return",
            "label": "module_exit"
          }
        ],
        "beats": [
          {
            "label": "1/4 insmod→hx280enc_init",
            "funcKey": "hx280enc_c:hx280enc_init",
            "func": "hx280enc_init",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "static int __init hx280enc_init(void)",
            "activeNodeIdx": 0,
            "hl": [
              603,
              606,
              612,
              618
            ],
            "note": "module_init 触发：依次调 venc_chrdev_init → venc_umap_init → platform_driver_register(&hx280enc_driver)",
            "modelState": {
              "wood": {
                "stage": "req",
                "dirLbl": "T0: 等待注册 /dev",
                "budLbl": "hx2800 [249:0]"
              },
              "vfs": {
                "stage": "none",
                "focusRow": "hx2800",
                "allRows": true,
                "priv": "无(尚未open)",
                "fopsName": "(未打开 · file=NULL)",
                "fopsShort": "NULL",
                "litDentry": true,
                "litInode": true,
                "litFile": true,
                "litClass": false,
                "rows": [
                  {
                    "key": "hx2800",
                    "path": "/dev/hx2800",
                    "rdev": "249:0",
                    "present": false,
                    "active": true,
                    "fileTxt": "devtmpfs就绪\n(尚未open)"
                  },
                  {
                    "key": "hx2801",
                    "path": "/dev/hx2801",
                    "rdev": "249:1",
                    "present": false,
                    "active": false,
                    "fileTxt": "devtmpfs就绪\n(尚未open)"
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem",
                    "rdev": "1:1",
                    "present": false,
                    "active": false,
                    "fileTxt": "&memory_fops\n[MMIO映]"
                  },
                  {
                    "key": "proc_umap",
                    "path": "/proc/umap/venc/\nframe_rate",
                    "rdev": "procfs",
                    "present": false,
                    "active": false,
                    "fileTxt": "umap_entry\n(h264/jpeg)"
                  },
                  {
                    "key": "umap",
                    "path": "/dev/umap\n[libumap]",
                    "rdev": "10:misc",
                    "present": false,
                    "active": false,
                    "isMisc": true,
                    "fileTxt": "&misc→&umap_fops\n[UMAP通信]",
                    "miscTxt": "&misc→\n&umap_fops"
                  }
                ],
                "fileLoc": "fs/char_dev.c:412 · linux_reference/kernel_module/hx280enc.c:250"
              },
              "cdev": {
                "mode": "reserve",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": "reserve",
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "shell": {
                "dev": [],
                "proc": [],
                "sys": []
              }
            },
            "mounts": [
              "devtmpfs_tree",
              "vfs",
              "cdev_map",
              "shell"
            ]
          },
          {
            "label": "2/4 alloc_chrdev(249) + class_create",
            "funcKey": "hx280enc_c:venc_chrdev_init",
            "func": "venc_chrdev_init",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "static int venc_chrdev_init(void)",
            "activeNodeIdx": 1,
            "hl": [
              497,
              501,
              503,
              507
            ],
            "note": "实际 AST 子调用：alloc_chrdev_region 占 chrdevs[249] (2个次号槽，此时0根cdev柱!) + class_create(\"hx280\")",
            "modelState": {
              "wood": {
                "stage": "req",
                "dirLbl": "已建 /sys/class/hx280",
                "budLbl": "hx2800 [249:0]"
              },
              "vfs": {
                "stage": "class_only",
                "focusRow": "hx2800",
                "allRows": true,
                "priv": "无(尚未open)",
                "fopsName": "(未打开 · file=NULL)",
                "fopsShort": "NULL",
                "litDentry": true,
                "litInode": true,
                "litFile": true,
                "litClass": true,
                "rows": [
                  {
                    "key": "hx2800",
                    "path": "/dev/hx2800",
                    "rdev": "249:0",
                    "present": false,
                    "active": true,
                    "fileTxt": "devtmpfs就绪\n(尚未open)"
                  },
                  {
                    "key": "hx2801",
                    "path": "/dev/hx2801",
                    "rdev": "249:1",
                    "present": false,
                    "active": false,
                    "fileTxt": "devtmpfs就绪\n(尚未open)"
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem",
                    "rdev": "1:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&memory_fops\n[MMIO映]"
                  },
                  {
                    "key": "proc_umap",
                    "path": "/proc/umap/venc/\nframe_rate",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "fileTxt": "umap_entry\n(h264/jpeg)"
                  },
                  {
                    "key": "umap",
                    "path": "/dev/umap\n[libumap]",
                    "rdev": "10:misc",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "fileTxt": "&misc→&umap_fops\n[UMAP通信]",
                    "miscTxt": "&misc→\n&umap_fops"
                  }
                ],
                "fileLoc": "fs/char_dev.c:412 · linux_reference/kernel_module/hx280enc.c:250"
              },
              "cdev": {
                "mode": "reserve",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": "reserve",
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "shell": {
                "dev": [],
                "proc": [
                  "+ /proc/devices [249 hx280]"
                ],
                "sys": [
                  "+ /sys/class/hx280/"
                ]
              }
            },
            "mounts": [
              "devtmpfs_tree",
              "vfs",
              "cdev_map",
              "shell"
            ]
          },
          {
            "label": "3/4 注册 umap 帧率节点",
            "funcKey": "hx280enc_c:venc_umap_init",
            "func": "venc_umap_init",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "static int venc_umap_init(void)",
            "activeNodeIdx": 2,
            "hl": [
              555,
              555,
              559,
              566
            ],
            "note": "实际 AST 子调用：向 umap 内核框架注册 h264/frame_rate 与 jpeg/frame_rate (回调 agg_fn=venc_frame_rate_agg)",
            "modelState": {
              "vfs": {
                "stage": "class_only",
                "focusRow": "umap",
                "allRows": true,
                "priv": "无(尚未open)",
                "fopsName": "(未打开 · file=NULL)",
                "fopsShort": "NULL",
                "litDentry": true,
                "litInode": true,
                "litFile": true,
                "litClass": true,
                "rows": [
                  {
                    "key": "hx2800",
                    "path": "/dev/hx2800",
                    "rdev": "249:0",
                    "present": false,
                    "active": false,
                    "fileTxt": "devtmpfs就绪\n(尚未open)"
                  },
                  {
                    "key": "hx2801",
                    "path": "/dev/hx2801",
                    "rdev": "249:1",
                    "present": false,
                    "active": false,
                    "fileTxt": "devtmpfs就绪\n(尚未open)"
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem",
                    "rdev": "1:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&memory_fops\n[MMIO映]"
                  },
                  {
                    "key": "proc_umap",
                    "path": "/proc/umap/venc/\nframe_rate",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "fileTxt": "umap_entry\n(h264/jpeg)"
                  },
                  {
                    "key": "umap",
                    "path": "/dev/umap\n[libumap]",
                    "rdev": "10:misc",
                    "present": true,
                    "active": true,
                    "isMisc": true,
                    "fileTxt": "&misc→&umap_fops\n[UMAP通信]",
                    "miscTxt": "&misc→\n&umap_fops"
                  }
                ],
                "fileLoc": "fs/char_dev.c:412 · linux_reference/kernel_module/hx280enc.c:250"
              },
              "cdev": {
                "mode": "reserve",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": "reserve",
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "procfs": {
                "hdrLabel": "ProcSysFsTree3D · venc_umap_init() (/proc/umap/venc/*)",
                "desc": "venc_umap_init 创建 /proc/umap/venc 目录及 h264/jpeg frame_rate seq_file。",
                "nodes": [
                  {
                    "label": "/proc/umap/\n(目录)",
                    "kind": "dir",
                    "pos": [
                      -3.5,
                      2.95
                    ]
                  },
                  {
                    "label": "/proc/umap/\nvenc/",
                    "kind": "dir",
                    "lit": true,
                    "pos": [
                      3.5,
                      2.95
                    ]
                  },
                  {
                    "label": "h264/\nframe_rate",
                    "kind": "file",
                    "lit": true,
                    "pos": [
                      -3.5,
                      0.25
                    ]
                  },
                  {
                    "label": "jpeg/\nframe_rate",
                    "kind": "file",
                    "lit": true,
                    "pos": [
                      3.5,
                      0.25
                    ]
                  },
                  {
                    "label": "proc_ops\n.proc_show",
                    "kind": "cb",
                    "pos": [
                      0.0,
                      -2.55
                    ]
                  }
                ],
                "links": [
                  [
                    0,
                    1,
                    "tree"
                  ],
                  [
                    1,
                    2,
                    "tree"
                  ],
                  [
                    1,
                    3,
                    "tree"
                  ],
                  [
                    2,
                    4,
                    "cb"
                  ],
                  [
                    3,
                    4,
                    "cb"
                  ]
                ]
              },
              "shell": {
                "dev": [
                  "+ /dev/umap [misc 10:124]"
                ],
                "proc": [
                  "+ /proc/umap/venc/h264/frame_rate",
                  "+ /proc/umap/venc/jpeg/frame_rate",
                  "/proc/devices [249 hx280]"
                ],
                "sys": [
                  "/sys/class/hx280/"
                ]
              }
            },
            "mounts": [
              "procfs_sys",
              "vfs",
              "cdev_map",
              "shell"
            ],
            "focusBay": "procfs"
          },
          {
            "label": "4/4 rmmod → 逆序销毁",
            "funcKey": "hx280enc_c:hx280enc_cleanup",
            "func": "hx280enc_cleanup",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "void __exit hx280enc_cleanup(void)",
            "activeNodeIdx": 3,
            "hl": [
              626,
              628,
              630,
              631
            ],
            "note": "module_exit 实测清理序：platform_driver_unregister → venc_umap_exit → venc_chrdev_exit",
            "modelState": {
              "wood": {
                "stage": "none",
                "dirLbl": "已移除设备类",
                "budLbl": "hx2800 [249:0]"
              },
              "vfs": {
                "stage": "none",
                "focusRow": "hx2800",
                "allRows": true,
                "priv": "无(尚未open)",
                "fopsName": "(未打开 · file=NULL)",
                "fopsShort": "NULL",
                "litDentry": true,
                "litInode": true,
                "litFile": true,
                "litClass": false,
                "rows": [
                  {
                    "key": "hx2800",
                    "path": "/dev/hx2800",
                    "rdev": "249:0",
                    "present": false,
                    "active": true,
                    "fileTxt": "devtmpfs就绪\n(尚未open)"
                  },
                  {
                    "key": "hx2801",
                    "path": "/dev/hx2801",
                    "rdev": "249:1",
                    "present": false,
                    "active": false,
                    "fileTxt": "devtmpfs就绪\n(尚未open)"
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem",
                    "rdev": "1:1",
                    "present": false,
                    "active": false,
                    "fileTxt": "&memory_fops\n[MMIO映]"
                  },
                  {
                    "key": "proc_umap",
                    "path": "/proc/umap/venc/\nframe_rate",
                    "rdev": "procfs",
                    "present": false,
                    "active": false,
                    "fileTxt": "umap_entry\n(h264/jpeg)"
                  },
                  {
                    "key": "umap",
                    "path": "/dev/umap\n[libumap]",
                    "rdev": "10:misc",
                    "present": false,
                    "active": false,
                    "isMisc": true,
                    "fileTxt": "&misc→&umap_fops\n[UMAP通信]",
                    "miscTxt": "&misc→\n&umap_fops"
                  }
                ],
                "fileLoc": "fs/char_dev.c:412 · linux_reference/kernel_module/hx280enc.c:250"
              },
              "cdev": {
                "mode": "reserve",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": null,
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "shell": {
                "dev": [
                  "- /dev/hx2800",
                  "- /dev/hx2801"
                ],
                "proc": [
                  "- /proc/devices [249 hx280]",
                  "- /proc/umap/venc/"
                ],
                "sys": [
                  "- /sys/class/hx280/"
                ]
              }
            },
            "mounts": [
              "devtmpfs_tree",
              "vfs",
              "cdev_map",
              "shell"
            ]
          }
        ]
      },
      "ch_hx_probe_remove": {
        "id": "ch_hx_probe_remove",
        "title": "DTS平台匹配 really_probe() → hx280enc_probe(ReserveIO/ResetAsic/cdev_add/device_create) ↔ hx280enc_move(ReleaseIO)",
        "mounts": [
          "genpool",
          "struct",
          "procfs_sys",
          "devtmpfs_tree",
          "vfs",
          "cdev_map",
          "xarray",
          "shell"
        ],
        "mountNames": [
          "GenPoolMemory3D",
          "StructTower3D",
          "ProcSysFsTree3D",
          "DevtmpfsWoodTree3D",
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D",
          "XArrayDispatchRack3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "kernel_bus_probe",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "总线探测触发\n(DTS→probe · 无App)",
          "summary": "platform_driver(&hx280enc_driver) 在匹配 ea65xx.dtsi compatible=\"hx280enc,v1h6\" 后由 drivers/base/dd.c::really_probe() 触发，0 用户态 App 调用",
          "triggerSteps": [
            {
              "lbl": "K0: DTS compatible=\"hx280enc,v1h6\"",
              "depth": 0,
              "loc": "arch/riscv/boot/dts/intchains/ea65xx.dtsi · hx280enc.c:481-495",
              "desc": "设备树声明双核 MMIO(0xc900_0000 / 0xc910_0000)、sysreg 与 PLIC 中断 135/137。"
            },
            {
              "lbl": "K1: really_probe() / __device_release_driver",
              "depth": 1,
              "loc": "drivers/base/dd.c · hx280enc.c:493-494",
              "desc": "平台总线驱动模型自动回调 hx280enc_probe() / hx280enc_move()（此时无人 open，struct file 尚未创建）。"
            }
          ],
          "libs": [],
          "targetLabel": "DTS + Platform Bus → hx280enc_probe/move（0 App）"
        },
        "zone1Title": "内核调用树",
        "nodes": [
          {
            "fn": "hx280enc_probe",
            "funcKey": "hx280enc_c:hx280enc_probe",
            "line": "linux_reference/kernel_module/hx280enc.c:297",
            "params": [
              {
                "name": "pdev",
                "type": "struct platform_device *",
                "val": "live(pdev)",
                "note": "C 原生签名形参: struct platform_device *pdev"
              }
            ]
          },
          {
            "fn": "ReserveIO",
            "funcKey": "hx280enc_c:ReserveIO",
            "line": "linux_reference/kernel_module/hx280enc.c:637",
            "params": [
              {
                "name": "hx280enc_data",
                "type": "hx280enc_t *",
                "val": "cdev[249:0..1]",
                "note": "内核 platform 驱动核心实例",
                "structId": "hx280enc_t"
              }
            ]
          },
          {
            "fn": "ResetAsic",
            "funcKey": "hx280enc_c:ResetAsic",
            "line": "linux_reference/kernel_module/hx280enc.c:744",
            "params": [
              {
                "name": "pdev",
                "type": "struct platform_device *",
                "val": "live(pdev)",
                "note": "C 原生签名形参: struct platform_device *pdev"
              }
            ]
          },
          {
            "fn": "hx280enc_move",
            "funcKey": "hx280enc_c:hx280enc_move",
            "line": "linux_reference/kernel_module/hx280enc.c:405",
            "params": [
              {
                "name": "pdev",
                "type": "struct platform_device *",
                "val": "live(pdev)",
                "note": "C 原生签名形参: struct platform_device *pdev"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "AST call"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct",
            "label": "AST call"
          },
          {
            "from": 0,
            "to": 3,
            "kind": "return",
            "label": "driver remove"
          }
        ],
        "beats": [
          {
            "label": "1/4 probe取资源+sysreg分享",
            "funcKey": "hx280enc_c:hx280enc_probe",
            "func": "hx280enc_probe",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "int hx280enc_probe(struct platform_device *pdev)",
            "activeNodeIdx": 0,
            "hl": [
              297,
              317,
              328,
              335
            ],
            "note": "获取双核 MEM 资源 devm_ioremap_resource(sysreg) 并写 writel(1, ENC_SYS_REG_SHARE_MEM)，尚无 /dev/hx2800 节点！",
            "modelState": {
              "genpool": {
                "mode": "mmio_stack",
                "lit": "venc0",
                "litCore": 0,
                "hdrLabel": "GenPoolMemory3D · DTS ea65xx.dtsi VENC MMIO + SYSREG",
                "panelTitle": "DTS ea65xx.dtsi · VENC MMIO + SYSREG 物理内存栈 (高→低)",
                "totalLabel": "venc0/1 1.172 KB · sysreg0/1 8 B",
                "memStack": [
                  {
                    "edge": "top",
                    "range": "0xc9f0_0420 ~ 0xc9f0_0427",
                    "size": "8 B",
                    "desc": "venc1 SYSREG (高4位扩展页窗)",
                    "pill": "ioremap(8B)"
                  },
                  {
                    "range": "0xc9f0_0028 ~ 0xc9f0_041f",
                    "size": "1,016 B",
                    "desc": "未映射 MMIO 空洞 (HOLE)",
                    "pill": "HOLE"
                  },
                  {
                    "range": "0xc9f0_0020 ~ 0xc9f0_0027",
                    "size": "8 B",
                    "desc": "venc0 SYSREG (share_mem + high4)",
                    "pill": "ioremap(8B)"
                  },
                  {
                    "range": "0xc910_04b0 ~ 0xc9f0_001f",
                    "size": "13.9989 MB",
                    "desc": "跨外设未映射物理间隙 (HOLE)",
                    "pill": "HOLE"
                  },
                  {
                    "range": "0xc910_0000 ~ 0xc910_04af",
                    "size": "1.172 KB",
                    "desc": "venc1 ASIC IRQ137 (reg[0]=0x4b0)",
                    "pill": "/dev/hx2801"
                  },
                  {
                    "range": "0xc900_04b0 ~ 0xc90f_ffff",
                    "size": "0.9989 MB",
                    "desc": "双核间隙空洞 (HOLE)",
                    "pill": "HOLE"
                  },
                  {
                    "edge": "bot",
                    "range": "0xc900_0000 ~ 0xc900_04af",
                    "size": "1.172 KB",
                    "desc": "venc0 ASIC IRQ135 (reg[0]=0x4b0)",
                    "pill": "/dev/hx2800"
                  }
                ],
                "loc": "ea65xx.dtsi:1706 · linux_reference/kernel_module/hx280enc.c:302-364"
              },
              "structs": [
                {
                  "structId": "hx280enc_t",
                  "highlightFields": [
                    "cdev",
                    "devt",
                    "iobaseaddr",
                    "iosize",
                    "hwregs",
                    "sysreg",
                    "irq",
                    "bus_clk"
                  ],
                  "overrides": {
                    "iobaseaddr": "0xc900_0000 / 0xc910_0000",
                    "iosize": "0x04b0 (1.172 KB)",
                    "sysreg": "0xc9f0_0020 / 0xc9f0_0420 [8 B]",
                    "irq": "135 / 137 (PLIC)"
                  },
                  "runtimeDeps": {
                    "cdev": {
                      "structId": "cdev",
                      "badge": "字符设备",
                      "highlightFields": [
                        "ops",
                        "dev",
                        "count"
                      ],
                      "runtimeDeps": {
                        "ops": {
                          "structId": "file_operations",
                          "badge": "hx280enc_fops",
                          "highlightFields": [
                            "unlocked_ioctl",
                            "open",
                            "release",
                            "fasync"
                          ]
                        }
                      }
                    },
                    "dev": {
                      "structId": "device",
                      "badge": "devtmpfs",
                      "highlightFields": [
                        "devt",
                        "class",
                        "init_name"
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "dev": [],
                "proc": [
                  "~ /proc/devices [249 hx280]",
                  "+ /proc/interrupts [135,137 hx280enc]"
                ],
                "sys": [
                  "/sys/class/hx280/",
                  "+ /sys/devices/platform/c900_0000.venc/driver -> hx280enc",
                  "+ /sys/devices/platform/c910_0000.venc/driver -> hx280enc"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "focusBay": "genpool"
          },
          {
            "label": "2/4 ReserveIO + ResetAsic",
            "funcKey": "hx280enc_c:ReserveIO",
            "func": "ReserveIO",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "static int ReserveIO(hx280enc_t *hx280enc_data)",
            "activeNodeIdx": 1,
            "hl": [
              637,
              641,
              649,
              650
            ],
            "note": "实测由 probe 调用：request_mem_region + ioremap + 读 H1 HWID 校验，接着调 ResetAsic() 清零硬件寄存器！",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "procfs": {
                "hdrLabel": "ProcSysFsTree3D · ReserveIO (/proc/iomem + sysfs)",
                "desc": "request_mem_region 在 /proc/iomem 登记 0xc900_0000..0xc900_04af 与 0xc910_0000..0xc910_04af。",
                "nodes": [
                  {
                    "label": "/proc/iomem\n(根节点)",
                    "kind": "dir",
                    "pos": [
                      -3.5,
                      2.95
                    ]
                  },
                  {
                    "label": "0xc900_0000\n[venc0 1.172KB]",
                    "kind": "file",
                    "lit": true,
                    "pos": [
                      -3.5,
                      0.25
                    ]
                  },
                  {
                    "label": "0xc910_0000\n[venc1 1.172KB]",
                    "kind": "file",
                    "lit": true,
                    "pos": [
                      3.5,
                      0.25
                    ]
                  },
                  {
                    "label": "/sys/devices/\nplatform/venc",
                    "kind": "dir",
                    "pos": [
                      3.5,
                      2.95
                    ]
                  }
                ],
                "links": [
                  [
                    0,
                    1,
                    "tree"
                  ],
                  [
                    0,
                    2,
                    "tree"
                  ]
                ]
              },
              "shell": {
                "dev": [],
                "proc": [
                  "+ /proc/iomem [0xc900_0000~0xc900_04af venc0]",
                  "+ /proc/iomem [0xc910_0000~0xc910_04af venc1]"
                ],
                "sys": [
                  "/sys/devices/platform/c900_0000.venc/",
                  "/sys/devices/platform/c910_0000.venc/"
                ]
              }
            },
            "mounts": [
              "procfs_sys",
              "xarray",
              "shell"
            ],
            "focusBay": "procfs"
          },
          {
            "label": "3/4 cdev_add + device_create",
            "funcKey": "hx280enc_c:ResetAsic",
            "func": "ResetAsic",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "ResetAsic(dev) → HW swrst & irq清零 + cdev_add + device_create",
            "activeNodeIdx": 2,
            "hl": [
              379,
              384,
              390,
              397
            ],
            "note": "因果严格对齐 L390-397：cdev_init(&hx280enc_fops) → cdev_add(1) → device_create 长出 /dev/hx2800..1 (dentry+inode)；此时无人 open，struct file 仍为 NULL！",
            "modelState": {
              "wood": {
                "stage": "dev_ready",
                "dirLbl": "class hx280 ✓",
                "budLbl": "hx2800 [249:0]"
              },
              "vfs": {
                "stage": "dev_ready",
                "focusRow": "hx2800",
                "allRows": true,
                "priv": "无 (尚未 open)",
                "fopsName": "(未打开 · file=NULL)",
                "fopsShort": "NULL",
                "litDentry": true,
                "litInode": true,
                "litFile": true,
                "litClass": false,
                "rows": [
                  {
                    "key": "hx2800",
                    "path": "/dev/hx2800",
                    "rdev": "249:0",
                    "present": true,
                    "active": true,
                    "fileTxt": "devtmpfs就绪\n(尚未open)"
                  },
                  {
                    "key": "hx2801",
                    "path": "/dev/hx2801",
                    "rdev": "249:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "devtmpfs就绪\n(尚未open)"
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem",
                    "rdev": "1:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&memory_fops\n[MMIO映]"
                  },
                  {
                    "key": "proc_umap",
                    "path": "/proc/umap/venc/\nframe_rate",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "fileTxt": "umap_entry\n(h264/jpeg)"
                  },
                  {
                    "key": "umap",
                    "path": "/dev/umap\n[libumap]",
                    "rdev": "10:misc",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "fileTxt": "&misc→&umap_fops\n[UMAP通信]",
                    "miscTxt": "&misc→\n&umap_fops"
                  }
                ],
                "fileLoc": "fs/char_dev.c:412 · linux_reference/kernel_module/hx280enc.c:250"
              },
              "cdev": {
                "mode": "pillar2",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": "pillar0",
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "shell": {
                "dev": [
                  "+ /dev/hx2800 [c 249:0]",
                  "+ /dev/hx2801 [c 249:1]"
                ],
                "proc": [
                  "/proc/iomem [venc0/venc1 1.172KB]"
                ],
                "sys": [
                  "+ /sys/class/hx280/hx2800/dev [249:0]",
                  "+ /sys/class/hx280/hx2801/dev [249:1]",
                  "+ /sys/dev/char/249:0 -> hx2800"
                ]
              }
            },
            "mounts": [
              "devtmpfs_tree",
              "vfs",
              "cdev_map",
              "xarray",
              "shell"
            ]
          },
          {
            "label": "4/4 remove → ReleaseIO+destroy",
            "funcKey": "hx280enc_c:hx280enc_move",
            "func": "hx280enc_move",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "int hx280enc_move(struct platform_device *pdev)",
            "activeNodeIdx": 3,
            "hl": [
              405,
              414,
              417,
              419
            ],
            "note": "platform_driver.remove(hx280enc_move)：停硬件清中断 → clk_disable → ReleaseIO → device_destroy（源码无独立 cdev_del）",
            "modelState": {
              "wood": {
                "stage": "none",
                "dirLbl": "节点已移除",
                "budLbl": "hx2800 [249:0]"
              },
              "vfs": {
                "stage": "class_only",
                "focusRow": "hx2800",
                "allRows": true,
                "priv": "无(尚未open)",
                "fopsName": "(未打开 · file=NULL)",
                "fopsShort": "NULL",
                "litDentry": true,
                "litInode": true,
                "litFile": true,
                "litClass": true,
                "rows": [
                  {
                    "key": "hx2800",
                    "path": "/dev/hx2800",
                    "rdev": "249:0",
                    "present": false,
                    "active": true,
                    "fileTxt": "devtmpfs就绪\n(尚未open)"
                  },
                  {
                    "key": "hx2801",
                    "path": "/dev/hx2801",
                    "rdev": "249:1",
                    "present": false,
                    "active": false,
                    "fileTxt": "devtmpfs就绪\n(尚未open)"
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem",
                    "rdev": "1:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&memory_fops\n[MMIO映]"
                  },
                  {
                    "key": "proc_umap",
                    "path": "/proc/umap/venc/\nframe_rate",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "fileTxt": "umap_entry\n(h264/jpeg)"
                  },
                  {
                    "key": "umap",
                    "path": "/dev/umap\n[libumap]",
                    "rdev": "10:misc",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "fileTxt": "&misc→&umap_fops\n[UMAP通信]",
                    "miscTxt": "&misc→\n&umap_fops"
                  }
                ],
                "fileLoc": "fs/char_dev.c:412 · linux_reference/kernel_module/hx280enc.c:250"
              },
              "cdev": {
                "mode": "reserve",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": null,
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": -1,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "shell": {
                "dev": [
                  "- /dev/hx2800",
                  "- /dev/hx2801"
                ],
                "proc": [
                  "- /proc/iomem [hx280enc]",
                  "- /proc/interrupts [135,137]"
                ],
                "sys": [
                  "- /sys/class/hx280/hx2800",
                  "- /sys/class/hx280/hx2801"
                ]
              }
            },
            "mounts": [
              "devtmpfs_tree",
              "vfs",
              "cdev_map",
              "xarray",
              "shell"
            ]
          }
        ]
      },
      "ch_hx_isr": {
        "id": "ch_hx_isr",
        "title": "HW PLIC 中断 → hx280enc_isr() 读0x04 / 清~0x101 / 过滤slice(0x100) → kill_fasync(SIGIO)",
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
        "origin": {
          "kind": "kernel_irq",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "硬件中断触发\n(HW PLIC · 无App)",
          "summary": "硬件 H1 ASIC 拉高 IRQ135/137 → PLIC → kernel/irq/handle.c::handle_irq_event() 触发 devm_request_irq 注册的 hx280enc_isr()，无任何上层 App 调用方",
          "triggerSteps": [
            {
              "lbl": "HW0: H1 ASIC IRQ135/137 拉高",
              "depth": 0,
              "loc": "H1 硬件编码完成 / 错位故障位 0x04",
              "desc": "硬件帧/片编码完毕触发芯片外部中断线，由 RISC-V PLIC 分发给 CPU。"
            },
            {
              "lbl": "K1: handle_irq_event() → isr",
              "depth": 1,
              "loc": "kernel/irq/handle.c · hx280enc.c:345,698",
              "desc": "中断上下文进入 devm_request_irq 绑定的 hx280enc_isr()，向下 kill_fasync 唤醒 EWL。"
            }
          ],
          "libs": [],
          "targetLabel": "HW PLIC → hx280enc_isr()（无上游 App）"
        },
        "zone1Title": "内核调用树",
        "nodes": [
          {
            "fn": "hx280enc_isr",
            "funcKey": "hx280enc_c:hx280enc_isr",
            "line": "linux_reference/kernel_module/hx280enc.c:698",
            "params": [
              {
                "name": "irq",
                "type": "int",
                "val": "live(irq)",
                "note": "C 原生签名形参: int irq"
              },
              {
                "name": "dev_id",
                "type": "void *",
                "val": "live(dev_id)",
                "note": "C 原生签名形参: void *dev_id"
              }
            ]
          },
          {
            "fn": "hx280enc_isr",
            "funcKey": "hx280enc_c:hx280enc_isr",
            "line": "linux_reference/kernel_module/hx280enc.c:698",
            "params": [
              {
                "name": "irq",
                "type": "int",
                "val": "live(irq)",
                "note": "C 原生签名形参: int irq"
              },
              {
                "name": "dev_id",
                "type": "void *",
                "val": "live(dev_id)",
                "note": "C 原生签名形参: void *dev_id"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "调用时序"
          }
        ],
        "beats": [
          {
            "label": "1/2 硬件IRQ→读清0x04状态位",
            "funcKey": "hx280enc_c:hx280enc_isr",
            "func": "hx280enc_isr",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "irqreturn_t hx280enc_isr(int irq, void *dev_id) #endif",
            "activeNodeIdx": 0,
            "hl": [
              698,
              702,
              703,
              705
            ],
            "note": "非用户态触发！由 PLIC IRQ135/137 进 hx280enc_isr：读 hwregs+0x04，若 0x258 置位报错，并写 irq_status & (~0x101) 清中断。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "ISR",
                "structId": "fasync_struct",
                "title": "anon_inodefs → eventfd (IRQ唤醒)",
                "allocLbl": "eventfd(0)\n(NONBLOCK)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → eventfd (IRQ唤醒)",
                "hdrLoc": "linux_reference/ewl/ewl_x280_common.c:241 · hx280enc.c:726",
                "fruitLbl": "anon:eventfd\n(SIGIO→RT)",
                "f2Lbl": "file#2 →\n&evfd_fops",
                "specs": [
                  {
                    "id": "regirq",
                    "txt": "EWLRegIrq\n(g_irq[128])",
                    "x": -4.7,
                    "y": 0.0,
                    "col": 3718648,
                    "key": "REGIRQ"
                  },
                  {
                    "id": "isr",
                    "txt": "hx280_isr\n(清~0x101)",
                    "x": 0.0,
                    "y": 0.0,
                    "col": 2282478,
                    "key": "ISR"
                  },
                  {
                    "id": "sigio",
                    "txt": "kill_fasync\n(发SIGIO)",
                    "x": 4.7,
                    "y": 0.0,
                    "col": 959977,
                    "key": "SIGIO"
                  },
                  {
                    "id": "evfd",
                    "txt": "sig_handler\n(写evfd+1)",
                    "x": -4.7,
                    "y": -2.9,
                    "col": 165063,
                    "key": "EVFD"
                  },
                  {
                    "id": "poll",
                    "txt": "EWLWaitHw\n(poll evfd)",
                    "x": 0.0,
                    "y": -2.9,
                    "col": 1096065,
                    "key": "POLL"
                  },
                  {
                    "id": "close",
                    "txt": "close(evfd)\n(IRQ注销)",
                    "x": 4.7,
                    "y": -2.9,
                    "col": 16096779,
                    "key": "CLOSE"
                  }
                ]
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [IRQ 135]"
                ],
                "proc": [
                  "~ /proc/interrupts [135 hx280enc +1]",
                  "~ /proc/self/fd/3 -> /dev/hx2800"
                ],
                "sys": [
                  "/sys/devices/platform/c900_0000.venc/"
                ]
              }
            },
            "mounts": [
              "xarray",
              "anon",
              "shell"
            ]
          },
          {
            "label": "2/2 滤0x100 slice→kill_fasync",
            "funcKey": "hx280enc_c:hx280enc_isr",
            "func": "hx280enc_isr",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "irqreturn_t hx280enc_isr(int irq, void *dev_id) #endif",
            "activeNodeIdx": 1,
            "hl": [
              698,
              717,
              726
            ],
            "note": "若 (irq_status & 0x1FE) == 0x100 仅 slice 就绪不发信号；整帧完成调 kill_fasync(&dev->async_queue, SIGIO, POLL_IN) 唤醒用户态。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "SIGIO",
                "structId": "fasync_struct",
                "title": "anon_inodefs → eventfd (IRQ唤醒)",
                "allocLbl": "eventfd(0)\n(NONBLOCK)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → eventfd (IRQ唤醒)",
                "hdrLoc": "linux_reference/ewl/ewl_x280_common.c:241 · hx280enc.c:726",
                "fruitLbl": "anon:eventfd\n(SIGIO→RT)",
                "f2Lbl": "file#2 →\n&evfd_fops",
                "specs": [
                  {
                    "id": "regirq",
                    "txt": "EWLRegIrq\n(g_irq[128])",
                    "x": -4.7,
                    "y": 0.0,
                    "col": 3718648,
                    "key": "REGIRQ"
                  },
                  {
                    "id": "isr",
                    "txt": "hx280_isr\n(清~0x101)",
                    "x": 0.0,
                    "y": 0.0,
                    "col": 2282478,
                    "key": "ISR"
                  },
                  {
                    "id": "sigio",
                    "txt": "kill_fasync\n(发SIGIO)",
                    "x": 4.7,
                    "y": 0.0,
                    "col": 959977,
                    "key": "SIGIO"
                  },
                  {
                    "id": "evfd",
                    "txt": "sig_handler\n(写evfd+1)",
                    "x": -4.7,
                    "y": -2.9,
                    "col": 165063,
                    "key": "EVFD"
                  },
                  {
                    "id": "poll",
                    "txt": "EWLWaitHw\n(poll evfd)",
                    "x": 0.0,
                    "y": -2.9,
                    "col": 1096065,
                    "key": "POLL"
                  },
                  {
                    "id": "close",
                    "txt": "close(evfd)\n(IRQ注销)",
                    "x": 4.7,
                    "y": -2.9,
                    "col": 16096779,
                    "key": "CLOSE"
                  }
                ]
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [IRQ 135]"
                ],
                "proc": [
                  "~ /proc/interrupts [135 hx280enc +1]",
                  "~ /proc/self/fd/3 -> /dev/hx2800"
                ],
                "sys": [
                  "/sys/devices/platform/c900_0000.venc/"
                ]
              }
            },
            "mounts": [
              "xarray",
              "anon",
              "shell"
            ]
          }
        ]
      },
      "ch_hx_pm": {
        "id": "ch_hx_pm",
        "title": "Kernel PM Core → hx280enc_suspend() ↔ hx280enc_resume() → ResetAsic()",
        "mounts": [
          "xarray",
          "shell"
        ],
        "mountNames": [
          "XArrayDispatchRack3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "kernel_bus_probe",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "电源管理触发\n(PM Ops · 无App)",
          "summary": "内核电源管理核心 dpm_suspend/dpm_resume 通过 hx280enc_pm_ops (suspend/resume) 回调，0 用户态 App 调用",
          "triggerSteps": [
            {
              "lbl": "K0: kernel PM (dpm_suspend/resume)",
              "depth": 0,
              "loc": "drivers/base/power/main.c · hx280enc.c:471-474",
              "desc": "系统休眠/唤醒时由 PM 子系统触发，停表清中断或恢复时钟并 ResetAsic。"
            },
            {
              "lbl": "K1: dev_pm_ops .suspend/.resume",
              "depth": 1,
              "loc": "linux_reference/kernel_module/hx280enc.c:427-469",
              "desc": "操作 bus_clk 与 hwregs 0x38/0x04。"
            }
          ],
          "libs": [],
          "targetLabel": "Kernel PM Core → hx280enc_suspend/resume（0 App）"
        },
        "zone1Title": "内核调用树",
        "nodes": [
          {
            "fn": "hx280enc_suspend",
            "funcKey": "hx280enc_c:hx280enc_suspend",
            "line": "linux_reference/kernel_module/hx280enc.c:427",
            "params": [
              {
                "name": "dev",
                "type": "struct device *",
                "val": "live(dev)",
                "note": "C 原生签名形参: struct device *dev"
              }
            ]
          },
          {
            "fn": "hx280enc_resume",
            "funcKey": "hx280enc_c:hx280enc_resume",
            "line": "linux_reference/kernel_module/hx280enc.c:447",
            "params": [
              {
                "name": "dev",
                "type": "struct device *",
                "val": "live(dev)",
                "note": "C 原生签名形参: struct device *dev"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "调用时序"
          }
        ],
        "beats": [
          {
            "label": "1/2 pm.suspend 停表关钟",
            "funcKey": "hx280enc_c:hx280enc_suspend",
            "func": "hx280enc_suspend",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "static int hx280enc_suspend(struct device *dev)",
            "activeNodeIdx": 0,
            "hl": [
              427,
              435,
              436,
              441
            ],
            "note": "writel(0, 0x38) 关编码使能，writel(irq_status & (~0x101), hwregs+0x04) 清中断，clk_disable_unprepare 停总线时钟。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": -1,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]"
                ],
                "proc": [
                  "/proc/iomem [0xc900_0000 venc0]"
                ],
                "sys": [
                  "~ /sys/devices/platform/c900_0000.venc/power/runtime_status [suspending]"
                ]
              }
            },
            "mounts": [
              "xarray",
              "shell"
            ]
          },
          {
            "label": "2/2 pm.resume 开钟+ResetAsic",
            "funcKey": "hx280enc_c:hx280enc_resume",
            "func": "hx280enc_resume",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "static int hx280enc_resume(struct device *dev)",
            "activeNodeIdx": 1,
            "hl": [
              447,
              456,
              465
            ],
            "note": "clk_prepare_enable 恢复时钟并调 ResetAsic(hx280enc_data) 归零硬件影子寄存器。",
            "modelState": {
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [c 249:0]"
                ],
                "proc": [
                  "/proc/iomem [0xc900_0000 venc0]"
                ],
                "sys": [
                  "~ /sys/devices/platform/c900_0000.venc/power/runtime_status [active]"
                ]
              }
            },
            "mounts": [
              "xarray",
              "shell"
            ]
          }
        ]
      },
      "ch_hx_fops_syscall": {
        "id": "ch_hx_fops_syscall",
        "title": "EWL 用户态 syscall → hx280enc_open → hx280enc_ioctl(GHWOFFSET/SETPHYHIGH) → hx280enc_fasync → hx280enc_release",
        "mounts": [
          "vfs",
          "cdev_map",
          "xarray",
          "anon",
          "genpool",
          "struct",
          "shell"
        ],
        "mountNames": [
          "VfsTripleMatrix3D",
          "CdevMapProbesRack3D",
          "XArrayDispatchRack3D",
          "AnonInodesFops3D",
          "GenPoolMemory3D",
          "StructTower3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "userspace_to_kernel",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "上层EWL用户态\n(Userspace→Sys)",
          "headLabel": "H:EWL (ewl_x280)",
          "summary": "H1 SDK → libenc24.so (ewl_open_core/MapAsicRegisters/EWLEnableHW/EWLRelease) → syscall(/dev/hx2800..1)",
          "triggerSteps": [
            {
              "lbl": "U1: ewl_open_core / EnableHW",
              "depth": 0,
              "loc": "linux_reference/ewl/ewl_x280_common.c:213,407,670",
              "desc": "EWL 用户态层真对 /dev/hx2800..1 发起 open / ioctl / fcntl(F_SETSIG) / close 系统调用。"
            },
            {
              "lbl": "U2: MapAsicRegisters / Release",
              "depth": 1,
              "loc": "linux_reference/ewl/ewl_x280_common.c:132,508",
              "desc": "经 VFS file->f_op=&hx280enc_fops 进入内核态（注：MMIO mmap 改走 /dev/mem，不调 hx280enc_mmap）。"
            }
          ],
          "libs": [
            {
              "shortName": "libenc24.so\n(ta_venc/H1)",
              "badge": "libenc24.so",
              "kind": "bridge",
              "loc": "packages/libenc24/CMakeLists.txt:69 · linux_reference/Makefile:248",
              "desc": "硬件视频编码动态库：提供 Tier-1 (ta_venc_*)、Tier-2 (taco_venc/jenc)、H1 SDK 与 EWL 用户态驱动层。"
            }
          ],
          "targetLabel": "open/ioctl/fcntl/close(/dev/hx280N) → hx280enc_fops"
        },
        "zone1Title": "内核调用树",
        "nodes": [
          {
            "fn": "hx280enc_open",
            "funcKey": "hx280enc_c:hx280enc_open",
            "line": "linux_reference/kernel_module/hx280enc.c:250",
            "params": [
              {
                "name": "inode",
                "type": "struct inode *",
                "val": "i_rdev=249:0",
                "note": "devtmpfs /dev/hx2800 静态 inode",
                "structId": "inode"
              },
              {
                "name": "filp",
                "type": "struct file *",
                "val": "f_op=&hx280enc_fops",
                "note": "打开文件句柄 #1",
                "structId": "file"
              }
            ]
          },
          {
            "fn": "hx280enc_ioctl",
            "funcKey": "hx280enc_c:hx280enc_ioctl",
            "line": "linux_reference/kernel_module/hx280enc.c:193",
            "params": [
              {
                "name": "filp",
                "type": "struct file *",
                "val": "f_op=&hx280enc_fops",
                "note": "打开文件句柄 #1",
                "structId": "file"
              },
              {
                "name": "cmd",
                "type": "unsigned int",
                "val": "live(cmd)",
                "note": "C 原生签名形参: unsigned int cmd"
              },
              {
                "name": "arg",
                "type": "unsigned long",
                "val": "live(arg)",
                "note": "C 原生签名形参: unsigned long arg"
              }
            ]
          },
          {
            "fn": "hx280enc_fasync",
            "funcKey": "hx280enc_c:hx280enc_fasync",
            "line": "linux_reference/kernel_module/hx280enc.c:264",
            "params": [
              {
                "name": "fd",
                "type": "int",
                "val": "live(fd)",
                "note": "C 原生签名形参: int fd"
              },
              {
                "name": "filp",
                "type": "struct file *",
                "val": "f_op=&hx280enc_fops",
                "note": "打开文件句柄 #1",
                "structId": "file"
              },
              {
                "name": "mode",
                "type": "int",
                "val": "live(mode)",
                "note": "C 原生签名形参: int mode"
              }
            ]
          },
          {
            "fn": "hx280enc_release",
            "funcKey": "hx280enc_c:hx280enc_release",
            "line": "linux_reference/kernel_module/hx280enc.c:273",
            "params": [
              {
                "name": "inode",
                "type": "struct inode *",
                "val": "i_rdev=249:0",
                "note": "devtmpfs /dev/hx2800 静态 inode",
                "structId": "inode"
              },
              {
                "name": "filp",
                "type": "struct file *",
                "val": "f_op=&hx280enc_fops",
                "note": "打开文件句柄 #1",
                "structId": "file"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 3,
            "to": 2,
            "kind": "direct",
            "label": "AST call"
          },
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "syscall 时序"
          },
          {
            "from": 1,
            "to": 3,
            "kind": "dispatch",
            "label": "close时序"
          }
        ],
        "beats": [
          {
            "label": "1/4 open → private_data绑定",
            "funcKey": "hx280enc_c:hx280enc_open",
            "func": "hx280enc_open",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "static int hx280enc_open(struct inode *inode, struct file *filp)",
            "activeNodeIdx": 0,
            "hl": [
              250,
              254,
              260
            ],
            "note": "ewl_open_core open(\"/dev/hx280N\") → container_of(inode->i_cdev) → filp->private_data=hx280enc_data（VFS struct file #1 换表生效）",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hx2800",
                "allRows": true,
                "priv": "hx[0]",
                "fopsName": "&hx280enc_fops",
                "fopsShort": "&hx280enc",
                "litDentry": true,
                "litInode": true,
                "litFile": true,
                "litClass": false,
                "rows": [
                  {
                    "key": "hx2800",
                    "path": "/dev/hx2800",
                    "rdev": "249:0",
                    "present": true,
                    "active": true,
                    "fileTxt": "&hx280enc_fops\n[Core0]"
                  },
                  {
                    "key": "hx2801",
                    "path": "/dev/hx2801",
                    "rdev": "249:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&hx280enc_fops\n[Core1]"
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem",
                    "rdev": "1:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&memory_fops\n[MMIO映]"
                  },
                  {
                    "key": "proc_umap",
                    "path": "/proc/umap/venc/\nframe_rate",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "fileTxt": "umap_entry\n(h264/jpeg)"
                  },
                  {
                    "key": "umap",
                    "path": "/dev/umap\n[libumap]",
                    "rdev": "10:misc",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "fileTxt": "&misc→&umap_fops\n[UMAP通信]",
                    "miscTxt": "&misc→\n&umap_fops"
                  }
                ],
                "fileLoc": "fs/char_dev.c:412 · linux_reference/kernel_module/hx280enc.c:250"
              },
              "cdev": {
                "mode": "pillar2",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": "pillar0",
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "idle",
                "ioctlLit": "ISR",
                "structId": "fasync_struct",
                "title": "anon_inodefs → eventfd (IRQ唤醒)",
                "allocLbl": "eventfd(0)\n(NONBLOCK)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → eventfd (IRQ唤醒)",
                "hdrLoc": "linux_reference/ewl/ewl_x280_common.c:241 · hx280enc.c:726",
                "fruitLbl": "anon:eventfd\n(SIGIO→RT)",
                "f2Lbl": "file#2 →\n&evfd_fops",
                "specs": [
                  {
                    "id": "regirq",
                    "txt": "EWLRegIrq\n(g_irq[128])",
                    "x": -4.7,
                    "y": 0.0,
                    "col": 3718648,
                    "key": "REGIRQ"
                  },
                  {
                    "id": "isr",
                    "txt": "hx280_isr\n(清~0x101)",
                    "x": 0.0,
                    "y": 0.0,
                    "col": 2282478,
                    "key": "ISR"
                  },
                  {
                    "id": "sigio",
                    "txt": "kill_fasync\n(发SIGIO)",
                    "x": 4.7,
                    "y": 0.0,
                    "col": 959977,
                    "key": "SIGIO"
                  },
                  {
                    "id": "evfd",
                    "txt": "sig_handler\n(写evfd+1)",
                    "x": -4.7,
                    "y": -2.9,
                    "col": 165063,
                    "key": "EVFD"
                  },
                  {
                    "id": "poll",
                    "txt": "EWLWaitHw\n(poll evfd)",
                    "x": 0.0,
                    "y": -2.9,
                    "col": 1096065,
                    "key": "POLL"
                  },
                  {
                    "id": "close",
                    "txt": "close(evfd)\n(IRQ注销)",
                    "x": 4.7,
                    "y": -2.9,
                    "col": 16096779,
                    "key": "CLOSE"
                  }
                ]
              },
              "shell": {
                "dev": [
                  "~ /dev/hx2800 [c 249:0]"
                ],
                "proc": [
                  "+ /proc/self/fd/3 -> /dev/hx2800"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/dev"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "xarray",
              "anon",
              "shell"
            ]
          },
          {
            "label": "2/4 ioctl GHWOFFSET/SETPHYHIGH",
            "funcKey": "hx280enc_c:hx280enc_ioctl",
            "func": "hx280enc_ioctl",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "static long hx280enc_ioctl(struct file *filp, unsigned int cmd, unsigned long arg)",
            "activeNodeIdx": 1,
            "hl": [
              193,
              226,
              242,
              244
            ],
            "note": "ewl_x280_common.c 读基址 (0xc900_0000) / iosize，或设 clk，或写 ENC_SYS_REG_HIGH_ADDR 高4位页窗。",
            "modelState": {
              "genpool": {
                "mode": "mmio_stack",
                "lit": "sysreg",
                "litCore": 0,
                "hdrLabel": "GenPoolMemory3D · DTS ea65xx.dtsi VENC MMIO + SYSREG",
                "panelTitle": "DTS ea65xx.dtsi · VENC MMIO + SYSREG 物理内存栈 (高→低)",
                "totalLabel": "venc0/1 1.172 KB · sysreg0/1 8 B",
                "memStack": [
                  {
                    "edge": "top",
                    "range": "0xc9f0_0420 ~ 0xc9f0_0427",
                    "size": "8 B",
                    "desc": "venc1 SYSREG (高4位扩展页窗)",
                    "pill": "ioremap(8B)"
                  },
                  {
                    "range": "0xc9f0_0028 ~ 0xc9f0_041f",
                    "size": "1,016 B",
                    "desc": "未映射 MMIO 空洞 (HOLE)",
                    "pill": "HOLE"
                  },
                  {
                    "range": "0xc9f0_0020 ~ 0xc9f0_0027",
                    "size": "8 B",
                    "desc": "venc0 SYSREG (share_mem + high4)",
                    "pill": "ioremap(8B)"
                  },
                  {
                    "range": "0xc910_04b0 ~ 0xc9f0_001f",
                    "size": "13.9989 MB",
                    "desc": "跨外设未映射物理间隙 (HOLE)",
                    "pill": "HOLE"
                  },
                  {
                    "range": "0xc910_0000 ~ 0xc910_04af",
                    "size": "1.172 KB",
                    "desc": "venc1 ASIC IRQ137 (reg[0]=0x4b0)",
                    "pill": "/dev/hx2801"
                  },
                  {
                    "range": "0xc900_04b0 ~ 0xc90f_ffff",
                    "size": "0.9989 MB",
                    "desc": "双核间隙空洞 (HOLE)",
                    "pill": "HOLE"
                  },
                  {
                    "edge": "bot",
                    "range": "0xc900_0000 ~ 0xc900_04af",
                    "size": "1.172 KB",
                    "desc": "venc0 ASIC IRQ135 (reg[0]=0x4b0)",
                    "pill": "/dev/hx2800"
                  }
                ],
                "loc": "ea65xx.dtsi:1706 · linux_reference/kernel_module/hx280enc.c:302-364"
              },
              "structs": [
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op",
                    "private_data",
                    "f_flags",
                    "f_inode"
                  ],
                  "overrides": {
                    "f_op": "&hx280enc_fops",
                    "private_data": "hx280enc_data[0] (venc0)"
                  },
                  "runtimeDeps": {
                    "private_data": {
                      "structId": "hx280enc_t",
                      "badge": "驱动实例",
                      "highlightFields": [
                        "sysreg",
                        "hwregs",
                        "irq",
                        "async_queue"
                      ],
                      "runtimeDeps": {
                        "async_queue": {
                          "structId": "fasync_struct",
                          "badge": "SIGIO队列"
                        }
                      }
                    }
                  }
                }
              ],
              "shell": {
                "dev": [
                  "/dev/hx2800 [ioctl]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800"
                ],
                "sys": [
                  "~ /sys/devices/platform/c900_0000.venc/ [0xc9f0_0020]"
                ]
              }
            },
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "focusBay": "struct"
          },
          {
            "label": "3/4 fcntl(F_SETSIG)→fasync_helper",
            "funcKey": "hx280enc_c:hx280enc_fasync",
            "func": "hx280enc_fasync",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "static int hx280enc_fasync(int fd, struct file *filp, int mode)",
            "activeNodeIdx": 2,
            "hl": [
              264,
              270
            ],
            "note": "EWLEnableHW 绑定 F_ASYNC 实时信号后进 fasync_helper 挂载 dev->async_queue。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hx2800",
                "allRows": true,
                "priv": "async_queue",
                "fopsName": "&hx280enc_fops",
                "fopsShort": "&hx280enc",
                "litDentry": true,
                "litInode": true,
                "litFile": true,
                "litClass": false,
                "rows": [
                  {
                    "key": "hx2800",
                    "path": "/dev/hx2800",
                    "rdev": "249:0",
                    "present": true,
                    "active": true,
                    "fileTxt": "&hx280enc_fops\n[Core0]"
                  },
                  {
                    "key": "hx2801",
                    "path": "/dev/hx2801",
                    "rdev": "249:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&hx280enc_fops\n[Core1]"
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem",
                    "rdev": "1:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&memory_fops\n[MMIO映]"
                  },
                  {
                    "key": "proc_umap",
                    "path": "/proc/umap/venc/\nframe_rate",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "fileTxt": "umap_entry\n(h264/jpeg)"
                  },
                  {
                    "key": "umap",
                    "path": "/dev/umap\n[libumap]",
                    "rdev": "10:misc",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "fileTxt": "&misc→&umap_fops\n[UMAP通信]",
                    "miscTxt": "&misc→\n&umap_fops"
                  }
                ],
                "fileLoc": "fs/char_dev.c:412 · linux_reference/kernel_module/hx280enc.c:250"
              },
              "cdev": {
                "mode": "pillar2",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": "pillar0",
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": 0,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "dmabuf_ready",
                "ioctlLit": "SIGIO",
                "structId": "fasync_struct",
                "title": "anon_inodefs → eventfd (IRQ唤醒)",
                "allocLbl": "eventfd(0)\n(NONBLOCK)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → eventfd (IRQ唤醒)",
                "hdrLoc": "linux_reference/ewl/ewl_x280_common.c:241 · hx280enc.c:726",
                "fruitLbl": "anon:eventfd\n(SIGIO→RT)",
                "f2Lbl": "file#2 →\n&evfd_fops",
                "specs": [
                  {
                    "id": "regirq",
                    "txt": "EWLRegIrq\n(g_irq[128])",
                    "x": -4.7,
                    "y": 0.0,
                    "col": 3718648,
                    "key": "REGIRQ"
                  },
                  {
                    "id": "isr",
                    "txt": "hx280_isr\n(清~0x101)",
                    "x": 0.0,
                    "y": 0.0,
                    "col": 2282478,
                    "key": "ISR"
                  },
                  {
                    "id": "sigio",
                    "txt": "kill_fasync\n(发SIGIO)",
                    "x": 4.7,
                    "y": 0.0,
                    "col": 959977,
                    "key": "SIGIO"
                  },
                  {
                    "id": "evfd",
                    "txt": "sig_handler\n(写evfd+1)",
                    "x": -4.7,
                    "y": -2.9,
                    "col": 165063,
                    "key": "EVFD"
                  },
                  {
                    "id": "poll",
                    "txt": "EWLWaitHw\n(poll evfd)",
                    "x": 0.0,
                    "y": -2.9,
                    "col": 1096065,
                    "key": "POLL"
                  },
                  {
                    "id": "close",
                    "txt": "close(evfd)\n(IRQ注销)",
                    "x": 4.7,
                    "y": -2.9,
                    "col": 16096779,
                    "key": "CLOSE"
                  }
                ]
              },
              "shell": {
                "dev": [
                  "/dev/hx2800 [fasync]"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hx2800 [FASYNC]"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "xarray",
              "anon",
              "shell"
            ]
          },
          {
            "label": "4/4 close → fasync(-1) 摘链",
            "funcKey": "hx280enc_c:hx280enc_release",
            "func": "hx280enc_release",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "static int hx280enc_release(struct inode *inode, struct file *filp)",
            "activeNodeIdx": 3,
            "hl": [
              273,
              278,
              282
            ],
            "note": "EWLRelease close(fd_enc) 调 hx280enc_fasync(-1, filp, 0) 注销异步等待队列（debug 构建调 dump_regs）。",
            "modelState": {
              "vfs": {
                "stage": "dev_ready",
                "focusRow": "hx2800",
                "allRows": true,
                "priv": "无(尚未open)",
                "fopsName": "(未打开 · file=NULL)",
                "fopsShort": "NULL",
                "litDentry": true,
                "litInode": true,
                "litFile": true,
                "litClass": false,
                "rows": [
                  {
                    "key": "hx2800",
                    "path": "/dev/hx2800",
                    "rdev": "249:0",
                    "present": true,
                    "active": true,
                    "fileTxt": "devtmpfs就绪\n(尚未open)"
                  },
                  {
                    "key": "hx2801",
                    "path": "/dev/hx2801",
                    "rdev": "249:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "devtmpfs就绪\n(尚未open)"
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem",
                    "rdev": "1:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&memory_fops\n[MMIO映]"
                  },
                  {
                    "key": "proc_umap",
                    "path": "/proc/umap/venc/\nframe_rate",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "fileTxt": "umap_entry\n(h264/jpeg)"
                  },
                  {
                    "key": "umap",
                    "path": "/dev/umap\n[libumap]",
                    "rdev": "10:misc",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "fileTxt": "&misc→&umap_fops\n[UMAP通信]",
                    "miscTxt": "&misc→\n&umap_fops"
                  }
                ],
                "fileLoc": "fs/char_dev.c:412 · linux_reference/kernel_module/hx280enc.c:250"
              },
              "cdev": {
                "mode": "pillar2",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": null,
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "xa": {
                "title": "双核 Sem & sysreg 路由\n(EWL 窃取 / IRQ135·137)",
                "metaTitle": "H1 双核控制与 SysV Sem 0x8070/0x8080 槽位",
                "metaDesc": "Core0(0xc900_0000, IRQ135, sysreg0=0xc9f0_0020) 与 Core1(0xc910_0000, IRQ137, sysreg1=0xc9f0_0420)。",
                "slots": 4,
                "litIdx": -1,
                "opsNames": [
                  "Core0 Sem 0x8070 (IRQ135)",
                  "Core1 Sem 0x8080 (IRQ137)",
                  "sysreg0: 0xc9f0_0020 (高4位)",
                  "sysreg1: 0xc9f0_0420 (高4位)"
                ],
                "headerLabel": "H1 双核 & Sem 槽\n(静态硬件核)",
                "loc": "linux_reference/kernel_module/hx280enc.c · ewl_x280_common.c"
              },
              "anon": {
                "state": "released",
                "ioctlLit": "ISR",
                "structId": "fasync_struct",
                "title": "anon_inodefs → eventfd (IRQ唤醒)",
                "allocLbl": "eventfd(0)\n(NONBLOCK)",
                "readyLbl": "anon:eventfd+dmabuf\n(SIGRTMAX · 零拷贝)",
                "fopsTxt": "fd→eventfd_fops\n&dma_buf_fops",
                "headerLabel": "anon_inodefs → eventfd (IRQ唤醒)",
                "hdrLoc": "linux_reference/ewl/ewl_x280_common.c:241 · hx280enc.c:726",
                "fruitLbl": "anon:eventfd\n(SIGIO→RT)",
                "f2Lbl": "file#2 →\n&evfd_fops",
                "specs": [
                  {
                    "id": "regirq",
                    "txt": "EWLRegIrq\n(g_irq[128])",
                    "x": -4.7,
                    "y": 0.0,
                    "col": 3718648,
                    "key": "REGIRQ"
                  },
                  {
                    "id": "isr",
                    "txt": "hx280_isr\n(清~0x101)",
                    "x": 0.0,
                    "y": 0.0,
                    "col": 2282478,
                    "key": "ISR"
                  },
                  {
                    "id": "sigio",
                    "txt": "kill_fasync\n(发SIGIO)",
                    "x": 4.7,
                    "y": 0.0,
                    "col": 959977,
                    "key": "SIGIO"
                  },
                  {
                    "id": "evfd",
                    "txt": "sig_handler\n(写evfd+1)",
                    "x": -4.7,
                    "y": -2.9,
                    "col": 165063,
                    "key": "EVFD"
                  },
                  {
                    "id": "poll",
                    "txt": "EWLWaitHw\n(poll evfd)",
                    "x": 0.0,
                    "y": -2.9,
                    "col": 1096065,
                    "key": "POLL"
                  },
                  {
                    "id": "close",
                    "txt": "close(evfd)\n(IRQ注销)",
                    "x": 4.7,
                    "y": -2.9,
                    "col": 16096779,
                    "key": "CLOSE"
                  }
                ]
              },
              "shell": {
                "dev": [
                  "- /dev/hx2800"
                ],
                "proc": [
                  "- /proc/self/fd/3 -> /dev/hx2800"
                ],
                "sys": [
                  "/sys/class/hx280/hx2800/"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "xarray",
              "anon",
              "shell"
            ]
          }
        ]
      },
      "ch_hx_mmap_stub": {
        "id": "ch_hx_mmap_stub",
        "title": "hx280enc_mmap stub (直接返回 -EINVAL!) · 解释为何 EWL 绕道 M1 /dev/mem",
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
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "驱动Stub残桩\n(-EINVAL · 无EWL调用)",
          "summary": "hx280enc_fops.mmap 注册为 hx280enc_mmap()，源码直接固定返回 -EINVAL，且 ewl_x280_common.c 实测改走 /dev/mem mmap，从不调用 hx280enc_mmap",
          "triggerSteps": [
            {
              "lbl": "K0: hx280enc_fops.mmap 静态绑定",
              "depth": 0,
              "loc": "linux_reference/kernel_module/hx280enc.c:290",
              "desc": "历史参考骨架保留 .mmap 字段，但仅返回 -EINVAL 与设置空洞 vm_ops 桩。"
            },
            {
              "lbl": "K1: EWL 实际绕道 /dev/mem (M1)",
              "depth": 1,
              "loc": "linux_reference/ewl/ewl_x280_common.c:143,274,442",
              "desc": "用户态通过 IOCGHWOFFSET 拿物理基址后直接 mmap(/dev/mem)，不经过 hx280enc_mmap。"
            }
          ],
          "libs": [],
          "targetLabel": "VFS Stub (.mmap=-EINVAL · 0 EWL 调用)"
        },
        "zone1Title": "内核调用树",
        "nodes": [
          {
            "fn": "hx280enc_mmap",
            "funcKey": "hx280enc_c:hx280enc_mmap",
            "line": "linux_reference/kernel_module/hx280enc.c:182",
            "params": [
              {
                "name": "filp",
                "type": "struct file *",
                "val": "f_op=&hx280enc_fops",
                "note": "打开文件句柄 #1",
                "structId": "file"
              },
              {
                "name": "vma",
                "type": "struct vm_area_struct *",
                "val": "live(vma)",
                "note": "C 原生签名形参: struct vm_area_struct *vma"
              }
            ]
          },
          {
            "fn": "hx280enc_vm_fault",
            "funcKey": "hx280enc_c:hx280enc_vm_fault",
            "line": "linux_reference/kernel_module/hx280enc.c:151",
            "params": [
              {
                "name": "vmf",
                "type": "struct vm_fault *",
                "val": "live(vmf)",
                "note": "C 原生签名形参: struct vm_fault *vmf"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "调用时序"
          }
        ],
        "beats": [
          {
            "label": "1/2 mmap 固定返回 -EINVAL!",
            "funcKey": "hx280enc_c:hx280enc_mmap",
            "func": "hx280enc_mmap",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "static int hx280enc_mmap(struct file *filp, struct vm_area_struct *vma)",
            "activeNodeIdx": 0,
            "hl": [
              182,
              184,
              186,
              188
            ],
            "note": "源码 L182-191 证明 hx280enc_mmap 仅绑 vm_ops stub 且固定返回 -EINVAL，EWL 从不对 /dev/hx280* 调用 mmap！",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "mem",
                "allRows": true,
                "priv": "&memory_fops",
                "fopsName": "&hx280enc_fops",
                "fopsShort": "&hx280enc",
                "litDentry": true,
                "litInode": true,
                "litFile": true,
                "litClass": false,
                "rows": [
                  {
                    "key": "hx2800",
                    "path": "/dev/hx2800",
                    "rdev": "249:0",
                    "present": true,
                    "active": false,
                    "fileTxt": "&hx280enc_fops\n[Core0]"
                  },
                  {
                    "key": "hx2801",
                    "path": "/dev/hx2801",
                    "rdev": "249:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&hx280enc_fops\n[Core1]"
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem",
                    "rdev": "1:1",
                    "present": true,
                    "active": true,
                    "fileTxt": "&memory_fops\n[MMIO映]"
                  },
                  {
                    "key": "proc_umap",
                    "path": "/proc/umap/venc/\nframe_rate",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "fileTxt": "umap_entry\n(h264/jpeg)"
                  },
                  {
                    "key": "umap",
                    "path": "/dev/umap\n[libumap]",
                    "rdev": "10:misc",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "fileTxt": "&misc→&umap_fops\n[UMAP通信]",
                    "miscTxt": "&misc→\n&umap_fops"
                  }
                ],
                "fileLoc": "fs/char_dev.c:412 · linux_reference/kernel_module/hx280enc.c:250"
              },
              "cdev": {
                "mode": "pillar2",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": "mem1",
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "shell": {
                "dev": [
                  "~ /dev/mem [c 1:1 MMIO]"
                ],
                "proc": [
                  "/proc/iomem [0xc900_0000..0xc900_04af]"
                ],
                "sys": [
                  "/sys/dev/char/1:1 -> /dev/mem"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "shell"
            ]
          },
          {
            "label": "2/2 vm_ops 缺页返 VM_FAULT_SIGBUS",
            "funcKey": "hx280enc_c:hx280enc_vm_fault",
            "func": "hx280enc_vm_fault",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "static vm_fault_t hx280enc_vm_fault(struct vm_fault *vmf)",
            "activeNodeIdx": 1,
            "hl": [
              151,
              151,
              154
            ],
            "note": "stub vm_ops (open/close/fault) 一旦误触发缺页直接返回 VM_FAULT_SIGBUS。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "mem",
                "allRows": true,
                "priv": "&memory_fops",
                "fopsName": "&hx280enc_fops",
                "fopsShort": "&hx280enc",
                "litDentry": true,
                "litInode": true,
                "litFile": true,
                "litClass": false,
                "rows": [
                  {
                    "key": "hx2800",
                    "path": "/dev/hx2800",
                    "rdev": "249:0",
                    "present": true,
                    "active": false,
                    "fileTxt": "&hx280enc_fops\n[Core0]"
                  },
                  {
                    "key": "hx2801",
                    "path": "/dev/hx2801",
                    "rdev": "249:1",
                    "present": true,
                    "active": false,
                    "fileTxt": "&hx280enc_fops\n[Core1]"
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem",
                    "rdev": "1:1",
                    "present": true,
                    "active": true,
                    "fileTxt": "&memory_fops\n[MMIO映]"
                  },
                  {
                    "key": "proc_umap",
                    "path": "/proc/umap/venc/\nframe_rate",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "fileTxt": "umap_entry\n(h264/jpeg)"
                  },
                  {
                    "key": "umap",
                    "path": "/dev/umap\n[libumap]",
                    "rdev": "10:misc",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "fileTxt": "&misc→&umap_fops\n[UMAP通信]",
                    "miscTxt": "&misc→\n&umap_fops"
                  }
                ],
                "fileLoc": "fs/char_dev.c:412 · linux_reference/kernel_module/hx280enc.c:250"
              },
              "cdev": {
                "mode": "pillar2",
                "major": 249,
                "minorCnt": 2,
                "slotCount": 4,
                "fopsName": "&hx280enc_fops",
                "litIdx": 0,
                "lit": "mem1",
                "reserveTxt": "chrdevs[249]占号\n(0柱·尚无fops)",
                "reserveLoc": "linux_reference/kernel_module/hx280enc.c:384-390,501",
                "m10Lbl": "M10: &misc_fops\n[/dev/umap]",
                "mMidLbl": "M226: &drm_fops\n[dri/card0 对照]",
                "m1Lbl": "M1: &memory_fops\n[/dev/mem MMIO]",
                "pillarCount": 2
              },
              "shell": {
                "dev": [
                  "~ /dev/mem [c 1:1 MMIO]"
                ],
                "proc": [
                  "/proc/iomem [0xc900_0000..0xc900_04af]"
                ],
                "sys": [
                  "/sys/dev/char/1:1 -> /dev/mem"
                ]
              }
            },
            "mounts": [
              "vfs",
              "cdev_map",
              "shell"
            ]
          }
        ]
      },
      "ch_hx_umap_agg": {
        "id": "ch_hx_umap_agg",
        "title": "umap 内核模块聚合回调 venc_frame_rate_agg (.agg_fn L570)",
        "mounts": [
          "procfs_sys",
          "shell"
        ],
        "mountNames": [
          "ProcSysFsTree3D",
          "LiveKernelStateShell3D"
        ],
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "UMAP内核聚合回调\n(无App直调)",
          "summary": "venc_umap_init() 向内核态 umap 模块注册 agg_fn=venc_frame_rate_agg (L570)，读取 /proc/umap/venc/* 时由 umap 内核框架回调",
          "triggerSteps": [
            {
              "lbl": "K0: venc_umap_init(.agg_fn)",
              "depth": 0,
              "loc": "hx280enc.c:555-580",
              "desc": "随模块初始化绑定每进程 fps 汇总回调。"
            },
            {
              "lbl": "K1: umap 内核采样器回调",
              "depth": 1,
              "loc": "hx280enc.c:526-552",
              "desc": "汇总用户态各 PID 通过 libumap 上报的帧率统计。"
            }
          ],
          "libs": [],
          "targetLabel": "umap 内核框架回调 → venc_frame_rate_agg"
        },
        "zone1Title": "内核调用树",
        "nodes": [
          {
            "fn": "venc_frame_rate_agg",
            "funcKey": "hx280enc_c:venc_frame_rate_agg",
            "line": "linux_reference/kernel_module/hx280enc.c:526",
            "params": [
              {
                "name": "m",
                "type": "struct seq_file *",
                "val": "f_op=&hx280enc_fops",
                "note": "打开文件句柄 #1",
                "structId": "file"
              },
              {
                "name": "results",
                "type": "struct umap_pid_result *",
                "val": "live(results)",
                "note": "C 原生签名形参: struct umap_pid_result *results"
              },
              {
                "name": "count",
                "type": "int",
                "val": "live(count)",
                "note": "C 原生签名形参: int count"
              }
            ]
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 venc_frame_rate_agg 帧率汇聚",
            "funcKey": "hx280enc_c:venc_frame_rate_agg",
            "func": "venc_frame_rate_agg",
            "file": "linux_reference/kernel_module/hx280enc.c",
            "sig": "static void venc_frame_rate_agg(struct seq_file *m, struct umap_pid_result *results, int count)",
            "activeNodeIdx": 0,
            "hl": [
              526,
              527,
              534,
              538
            ],
            "note": "当读取 /proc/umap/venc/* 时由 umap 内核框架以 results[count] 回调，按 pid 格式化 seq_printf 输出。",
            "modelState": {
              "procfs": {
                "hdrLabel": "ProcSysFsTree3D · /proc/umap/venc/* 多路聚合",
                "desc": "venc_frame_rate_agg 汇总全部活跃通道 FPS 并通过 /proc/umap/venc/* 暴露给用户态。",
                "nodes": [
                  {
                    "label": "/proc/umap/\nvenc/",
                    "kind": "dir",
                    "pos": [
                      -3.5,
                      2.95
                    ]
                  },
                  {
                    "label": "/dev/umap\n[10:124]",
                    "kind": "dev",
                    "pos": [
                      3.5,
                      2.95
                    ]
                  },
                  {
                    "label": "h264/\nframe_rate",
                    "kind": "file",
                    "lit": true,
                    "pos": [
                      -3.5,
                      0.25
                    ]
                  },
                  {
                    "label": "jpeg/\nframe_rate",
                    "kind": "file",
                    "lit": true,
                    "pos": [
                      3.5,
                      0.25
                    ]
                  }
                ],
                "links": [
                  [
                    0,
                    2,
                    "tree"
                  ],
                  [
                    0,
                    3,
                    "tree"
                  ],
                  [
                    1,
                    2,
                    "cb"
                  ]
                ]
              },
              "shell": {
                "dev": [
                  "/dev/umap [misc 10:124]"
                ],
                "proc": [
                  "/proc/umap/venc/h264/frame_rate",
                  "/proc/umap/venc/jpeg/frame_rate"
                ],
                "sys": [
                  "/sys/class/misc/umap/"
                ]
              }
            },
            "mounts": [
              "procfs_sys",
              "shell"
            ],
            "focusBay": "procfs"
          }
        ]
      }
    }
  }
];
