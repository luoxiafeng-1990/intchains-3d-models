/* Auto-generated AST-verified v41 FileFunctionWorkbench3D P0-P2 dataset for libdec24 */
window.TAB7_WORKBENCH_FILES = [
  {
    "id": "taco_vdec_interface_c",
    "name": "software/ta_api/taco_vdec_interface.c",
    "shortName": "taco_vdec_interface.c",
    "path": "software/ta_api/taco_vdec_interface.c",
    "prov": "added",
    "isKernel": false,
    "lang": "C (TACO VDEC 用户态总入口)",
    "summary": "taco-ffmpeg/tamediacodec_dec.c 通过 ta_sdk_compat.h 宏调用的并发 32 通道封装；按 create / decode / get_output 三条 AST 链进入 chn_api。",
    "outline": [
      {
        "fn": "taco_vdec_create",
        "line": 485,
        "chainId": "ch_taco_create",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "taco_vdec_decode",
        "line": 869,
        "chainId": "ch_taco_decode",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "taco_vdec_decode_impl",
        "line": 706,
        "chainId": "ch_taco_decode",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "taco_vdec_get_output",
        "line": 880,
        "chainId": "ch_taco_output",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "taco_vdec_get_output_locked",
        "line": 891,
        "chainId": "ch_taco_output",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "taco_vdec_try_split_dual_output",
        "line": 417,
        "chainId": "ch_taco_output",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "taco_vdec_reset_chn",
        "line": 1133,
        "chainId": "ch_taco_create",
        "beatIdx": 2,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_taco_create": {
        "id": "ch_taco_create",
        "title": "taco_vdec_create -> taco_vdec_create_chn (建通道开设备)",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "taco-ffmpeg 调用链\n(ta_sdk_compat 宏)",
          "headLabel": "H: taco-ffmpeg\ntamediacodec_dec.c",
          "summary": "taco-ffmpeg/libavcodec/tamediacodec_dec.c 经 ta_sdk_compat.h 宏直接调用 ta_api",
          "triggerSteps": [
            "FFmpeg decode_frame / init / flush",
            "ta_sdk_compat.h: ta_vdec_* -> taco_vdec_*",
            "libdec24.so (userspace)"
          ],
          "libs": [
            "tamediacodec_dec.c\nFFmpeg 硬解插件",
            "ta_sdk_compat.h\nL205-211 映射",
            "taco_vdec_interface\n32通道封装"
          ],
          "targetLabel": "taco_vdec_*"
        },
        "mounts": [
          "vfs",
          "cdev_map",
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: taco_vdec_create",
            "funcKey": "taco_vdec_interface_c:taco_vdec_create",
            "sub": "锁内占[0..31]空闲槽\n调 create_chn@636",
            "params": [
              {
                "name": "pVidCodHandle",
                "type": "TacoVidCodHandle *",
                "val": "&handle (chn_idx=0)",
                "structId": "Client"
              },
              {
                "name": "decParam",
                "type": "TacoVpuDecParam",
                "val": "AVC / BS_MODE_FRAME",
                "structId": "taco_vdec_chn_attr_t"
              }
            ]
          },
          {
            "fn": "B: taco_vdec_create_chn",
            "funcKey": "taco_vdec_chn_api_c:taco_vdec_create_chn",
            "isExternal": true,
            "sub": "注册 7 个 client_if\nDWLInit 打开 /dev/hantrodec",
            "params": [
              {
                "name": "taco_vdec_chn_idx",
                "type": "int",
                "val": "0",
                "structId": "Client"
              }
            ]
          },
          {
            "fn": "C: taco_vdec_reset_chn",
            "funcKey": "taco_vdec_interface_c:taco_vdec_reset_chn",
            "sub": "FFmpeg avcodec_flush 调用\n未还输出返回 -EAGAIN(-11)",
            "params": [
              {
                "name": "vidCodHandle",
                "type": "TacoVidCodHandle",
                "val": "chn0 (has_outputs guard)",
                "structId": "Client"
              }
            ]
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L636 调 create_chn"
          }
        ],
        "beats": [
          {
            "label": "1/3 create 抢占 chn[0..31]",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "taco_vdec_interface_c:taco_vdec_create",
            "hl": [
              508
            ],
            "note": "taco_vdec_create() 加 vdec_chn_mutex 在 vdec_chn_handles[MAX_VDEC_CHNS] 抢占 chn0 并增加 reset_generation[0]，准备调用 L636 taco_vdec_create_chn。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec",
                "minor": "10:dyn0",
                "priv": "vcmd_mgr",
                "litFile": true,
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10: &hantrodec_fops\n(replace_fops 就绪)"
              },
              "array": {
                "profile": "libdec24",
                "cType": "taco_vdec_u32 *",
                "arrayName": "vdec_chn_handles",
                "bound": "MAX_VDEC_CHNS",
                "cols": 2,
                "litIdx": 0,
                "structId": "taco_vdec_chn_attr_t",
                "loc": "software/ta_api/taco_vdec_interface.c:246",
                "desc": "C 数组 taco_vdec_u32 * vdec_chn_handles[MAX_VDEC_CHNS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "taco_vdec_u32 * vdec_chn_handles[MAX_VDEC_CHNS]",
                "elements": [
                  {
                    "label": "[0] chn0 ★\nreset_gen=1",
                    "type": "taco_vdec_u32 *",
                    "val": "handle",
                    "populated": true,
                    "lit": true,
                    "structId": "Client"
                  },
                  {
                    "label": "[1] NULL\n空闲",
                    "type": "taco_vdec_u32 *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[2] NULL\n空闲",
                    "type": "taco_vdec_u32 *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[31] NULL\nMAX=32",
                    "type": "taco_vdec_u32 *",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "taco_vdec_chn_attr_t",
                  "highlightFields": [
                    "type",
                    "mode",
                    "pic_width",
                    "pic_height"
                  ]
                }
              ],
              "shell": {
                "badge": "taco_vdec_create -> 占 chn[0]",
                "dev": [
                  "/dev/hantrodec [10:dyn0] (&hantrodec_fops)",
                  "/dev/hantrodec_pp [10:dyn1]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec",
                  "/proc/umap/vdec/decode/frame_rate"
                ]
              }
            }
          },
          {
            "label": "2/3 L636 create_chn 开设备建 Client",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "taco_vdec_chn_api_c:taco_vdec_create_chn",
            "hl": [
              858
            ],
            "note": "L636 进入 taco_vdec_create_chn()：初始化 Client 与 client_if 7 回调，调 DWLInit 打开 /dev/hantrodec 与 /dev/mem mmap。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec",
                "minor": "10:dyn0",
                "priv": "vcmd_mgr",
                "litFile": true,
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10: open /dev/hantrodec"
              },
              "array": {
                "profile": "libdec24",
                "cType": "struct Client *",
                "arrayName": "taco_vdec_client",
                "bound": "MAX_DEC_CHANNELS",
                "cols": 2,
                "litIdx": 0,
                "structId": "Client",
                "loc": "software/ta_api/taco_vdec_chn_api.c:316",
                "desc": "C 数组 struct Client * taco_vdec_client[MAX_DEC_CHANNELS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct Client * taco_vdec_client[MAX_DEC_CHANNELS]",
                "elements": [
                  {
                    "label": "[0] Client *\ninitialized=1",
                    "type": "struct Client *",
                    "val": "chn0",
                    "populated": true,
                    "lit": true,
                    "structId": "Client"
                  },
                  {
                    "label": "[1] NULL\n未分配",
                    "type": "struct Client *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[2] NULL\n未分配",
                    "type": "struct Client *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[31] NULL\n通道上限",
                    "type": "struct Client *",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "Client",
                  "highlightFields": [
                    "decoder",
                    "dwl",
                    "dec_initialized"
                  ],
                  "overrides": {
                    "dec_initialized": "1 (已打开 DWL)"
                  }
                }
              ],
              "shell": {
                "badge": "L636 create_chn -> Client[0]+DWLInit",
                "dev": [
                  "+ /dev/hantrodec [10:dyn0]",
                  "+ /dev/mem [1:1] (mmap 2MB)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "+ /proc/self/fd/3 -> /dev/hantrodec",
                  "+ /proc/self/maps -> /dev/mem"
                ]
              }
            }
          },
          {
            "label": "3/3 reset_chn 帧归还保护",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "taco_vdec_interface_c:taco_vdec_reset_chn",
            "hl": [
              1147
            ],
            "note": "seek 时 tamediacodec_dec.c@L366 经 ta_vdec_reset_chn 进入：若 chn 仍有未归还输出帧直接返回 -11 (EAGAIN)，避免 AVBuffer UAF。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec",
                "minor": "10:dyn0",
                "priv": "vcmd_mgr",
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10: &hantrodec_fops"
              },
              "array": {
                "profile": "libdec24",
                "cType": "uint64_t",
                "arrayName": "reset_generation",
                "bound": "MAX_VDEC_CHNS",
                "cols": 2,
                "litIdx": 0,
                "structId": "Client",
                "loc": "software/ta_api/taco_vdec_interface.c:289",
                "desc": "C 数组 uint64_t reset_generation[MAX_VDEC_CHNS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "uint64_t reset_generation[MAX_VDEC_CHNS]",
                "elements": [
                  {
                    "label": "[0] gen=2\nEAGAIN(-11)",
                    "type": "uint64_t",
                    "val": "2",
                    "populated": true,
                    "lit": true
                  },
                  {
                    "label": "[1] gen=0\nidle",
                    "type": "uint64_t",
                    "val": "0",
                    "populated": false
                  },
                  {
                    "label": "[2] gen=0\nidle",
                    "type": "uint64_t",
                    "val": "0",
                    "populated": false
                  },
                  {
                    "label": "[3] gen=0\nidle",
                    "type": "uint64_t",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "Client",
                  "highlightFields": [
                    "num_of_output_pics",
                    "dec_initialized"
                  ],
                  "overrides": {
                    "num_of_output_pics": ">=1 (拦reset->-11)"
                  }
                }
              ],
              "shell": {
                "badge": "reset_chn 生命周期保护 (-EAGAIN)",
                "dev": [
                  "/dev/hantrodec [10:dyn0] (open)",
                  "/dev/dma_heap/carveout-heap-cacheable"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "~ /proc/self/fd/3 (in_flight>=1 -> -11)",
                  "/proc/self/fd/4 -> anon:dmabuf"
                ]
              }
            }
          }
        ]
      },
      "ch_taco_decode": {
        "id": "ch_taco_decode",
        "title": "taco_vdec_decode -> decode_impl -> chn_decode (AST直调链)",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "taco-ffmpeg 调用链\n(ta_sdk_compat 宏)",
          "headLabel": "H: taco-ffmpeg\ntamediacodec_dec.c",
          "summary": "taco-ffmpeg/libavcodec/tamediacodec_dec.c 经 ta_sdk_compat.h 宏直接调用 ta_api",
          "triggerSteps": [
            "FFmpeg decode_frame / init / flush",
            "ta_sdk_compat.h: ta_vdec_* -> taco_vdec_*",
            "libdec24.so (userspace)"
          ],
          "libs": [
            "tamediacodec_dec.c\nFFmpeg 硬解插件",
            "ta_sdk_compat.h\nL205-211 映射",
            "taco_vdec_interface\n32通道封装"
          ],
          "targetLabel": "taco_vdec_*"
        },
        "mounts": [
          "array",
          "list",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: taco_vdec_decode",
            "funcKey": "taco_vdec_interface_c:taco_vdec_decode",
            "sub": "L872 begin 票据\nL873 decode_impl"
          },
          {
            "fn": "B: taco_vdec_decode_impl",
            "funcKey": "taco_vdec_interface_c:taco_vdec_decode_impl",
            "sub": "三级锁+fatal门禁\n剥尾0后送入通道"
          },
          {
            "fn": "C: taco_vdec_chn_decode",
            "funcKey": "taco_vdec_chn_api_c:taco_vdec_chn_decode",
            "isExternal": true,
            "sub": "taco_internal_decode\n触发 VCMD"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L873 调 decode_impl"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "L786 调 chn_decode"
          }
        ],
        "beats": [
          {
            "label": "1/3 decode 记录Capture票据",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "taco_vdec_interface_c:taco_vdec_decode",
            "hl": [
              873
            ],
            "note": "taco_vdec_decode() 通过 taco_capture_begin@L872 获取环形记录槽，再进入 taco_vdec_decode_impl@L873。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "uint64_t",
                "arrayName": "capture_submit_count",
                "bound": "MAX_DEC_CHANNELS",
                "cols": 2,
                "litIdx": 0,
                "structId": "capture",
                "loc": "software/ta_api/taco_vdec_interface.c:20",
                "desc": "C 数组 uint64_t capture_submit_count[MAX_DEC_CHANNELS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "uint64_t capture_submit_count[MAX_DEC_CHANNELS]",
                "elements": [
                  {
                    "label": "[0] cnt++\nCapture记票",
                    "type": "uint64_t",
                    "val": "pkt#1",
                    "populated": true,
                    "lit": true,
                    "structId": "capture"
                  },
                  {
                    "label": "[1] 0\n未使用",
                    "type": "uint64_t",
                    "val": "0",
                    "populated": false
                  },
                  {
                    "label": "[2] 0\n未使用",
                    "type": "uint64_t",
                    "val": "0",
                    "populated": false
                  },
                  {
                    "label": "[3] 0\n未使用",
                    "type": "uint64_t",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "list": {
                "listName": "capture_ring",
                "nodes": [
                  "begin(ticket)",
                  "decode_impl()"
                ],
                "litIdx": 0
              },
              "structs": [
                {
                  "structId": "capture",
                  "highlightFields": [
                    "id",
                    "generation",
                    "segment"
                  ]
                }
              ],
              "shell": {
                "badge": "taco_vdec_decode -> L873",
                "dev": [
                  "/dev/hantrodec [10:dyn0]",
                  "/dev/mem [1:1]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec",
                  "/proc/umap/vdec/decode/frame_timing"
                ]
              }
            }
          },
          {
            "label": "2/3 impl 锁检查+送chn_decode",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "taco_vdec_interface_c:taco_vdec_decode_impl",
            "hl": [
              786
            ],
            "note": "taco_vdec_decode_impl() 检查 sticky fatal 状态，剥离 Annex-B 末尾多余 0 字节(L742)，在 L786 调用 taco_vdec_chn_decode()。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "bool",
                "arrayName": "is_vdec_chn_used",
                "bound": "MAX_VDEC_CHNS",
                "cols": 2,
                "litIdx": 0,
                "structId": "Client",
                "loc": "software/ta_api/taco_vdec_interface.c:234",
                "desc": "C 数组 bool is_vdec_chn_used[MAX_VDEC_CHNS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "bool is_vdec_chn_used[MAX_VDEC_CHNS]",
                "elements": [
                  {
                    "label": "[0] true ★\nstrip0@742",
                    "type": "bool",
                    "val": "true",
                    "populated": true,
                    "lit": true,
                    "structId": "Client"
                  },
                  {
                    "label": "[1] false\nidle",
                    "type": "bool",
                    "val": "false",
                    "populated": false
                  },
                  {
                    "label": "[2] false\nidle",
                    "type": "bool",
                    "val": "false",
                    "populated": false
                  },
                  {
                    "label": "[3] false\nidle",
                    "type": "bool",
                    "val": "false",
                    "populated": false
                  }
                ]
              },
              "list": {
                "listName": "decode_impl_guards",
                "nodes": [
                  "lock_handle",
                  "fatal!=-102",
                  "strip_zero@742",
                  "chn_decode@786"
                ],
                "litIdx": 3
              },
              "structs": [
                {
                  "structId": "Client",
                  "highlightFields": [
                    "first_fatal_code",
                    "pending_input_pts",
                    "pending_input_dts"
                  ]
                }
              ],
              "shell": {
                "badge": "L786 taco_vdec_chn_decode",
                "dev": [
                  "/dev/hantrodec [10:dyn0] (ioctl LINK_RUN)",
                  "/dev/mem [1:1] (mmap cmdbuf)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec",
                  "/proc/self/maps -> /dev/mem [0x0020_0000]"
                ]
              }
            }
          },
          {
            "label": "3/3 chn_decode 入解码线程",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "taco_vdec_chn_api_c:taco_vdec_chn_decode",
            "hl": [
              1086
            ],
            "note": "L1076 taco_vdec_chn_decode 检查 taco_vdec_client[chn_idx] 非空后调 taco_internal_internal_decode@1086 推入 DecoderInstance.input_queue。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "struct Client *",
                "arrayName": "taco_vdec_client",
                "bound": "MAX_DEC_CHANNELS",
                "cols": 2,
                "litIdx": 0,
                "structId": "DecoderInstance",
                "loc": "software/ta_api/taco_vdec_chn_api.c:1080",
                "desc": "C 数组 struct Client * taco_vdec_client[MAX_DEC_CHANNELS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct Client * taco_vdec_client[MAX_DEC_CHANNELS]",
                "elements": [
                  {
                    "label": "[0] Client *\n进解码队列",
                    "type": "struct Client *",
                    "val": "chn0",
                    "populated": true,
                    "lit": true,
                    "structId": "Client"
                  },
                  {
                    "label": "[1] NULL\n空闲",
                    "type": "struct Client *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[2] NULL\n空闲",
                    "type": "struct Client *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[3] NULL\n空闲",
                    "type": "struct Client *",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "list": {
                "listName": "input_queue_fifo",
                "nodes": [
                  "pkt#0",
                  "pkt#1(已投递)"
                ],
                "litIdx": 1
              },
              "structs": [
                {
                  "structId": "DecoderInstance",
                  "highlightFields": [
                    "state",
                    "input_queue",
                    "decode_thread"
                  ]
                }
              ],
              "shell": {
                "badge": "L1086 taco_internal_internal_decode",
                "dev": [
                  "/dev/hantrodec [10:dyn0]",
                  "/dev/mem [1:1]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec",
                  "/proc/umap/vdec/decode/frame_timing"
                ]
              }
            }
          }
        ]
      },
      "ch_taco_output": {
        "id": "ch_taco_output",
        "title": "taco_vdec_get_output -> get_output_locked -> split_dual_output",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "taco-ffmpeg 调用链\n(ta_sdk_compat 宏)",
          "headLabel": "H: taco-ffmpeg\ntamediacodec_dec.c",
          "summary": "taco-ffmpeg/libavcodec/tamediacodec_dec.c 经 ta_sdk_compat.h 宏直接调用 ta_api",
          "triggerSteps": [
            "FFmpeg decode_frame / init / flush",
            "ta_sdk_compat.h: ta_vdec_* -> taco_vdec_*",
            "libdec24.so (userspace)"
          ],
          "libs": [
            "tamediacodec_dec.c\nFFmpeg 硬解插件",
            "ta_sdk_compat.h\nL205-211 映射",
            "taco_vdec_interface\n32通道封装"
          ],
          "targetLabel": "taco_vdec_*"
        },
        "mounts": [
          "anon",
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: taco_vdec_get_output",
            "funcKey": "taco_vdec_interface_c:taco_vdec_get_output",
            "sub": "加通道锁\nL886 get_output_locked"
          },
          {
            "fn": "B: get_output_locked",
            "funcKey": "taco_vdec_interface_c:taco_vdec_get_output_locked",
            "sub": "L914 get_frame\nL959 split_dual_output"
          },
          {
            "fn": "C: split_dual_output",
            "funcKey": "taco_vdec_interface_c:taco_vdec_try_split_dual_output",
            "sub": "SubFD 2.0 单物理块\n拆双 dmabuf fd"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L886 get_output_locked"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "L959 try_split_dual_output"
          }
        ],
        "beats": [
          {
            "label": "1/3 get_output 加通道锁",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "taco_vdec_interface_c:taco_vdec_get_output",
            "hl": [
              884
            ],
            "note": "L881 taco_vdec_get_output 校验 vidCodHandle/frame[] 后调 lock_vdec_handle 锁住 chn_idx，L886 进入 get_output_locked。",
            "modelState": {
              "anon": {
                "state": "idle",
                "waitLabel": "加锁校验 chn0\n准备取输出 frame[]"
              },
              "array": {
                "profile": "libdec24",
                "cType": "TacoVidFrame",
                "arrayName": "frame",
                "bound": "2",
                "cols": 2,
                "litIdx": 0,
                "structId": "taco_vdec_output_ctx",
                "loc": "software/ta_api/taco_vdec_interface.c:881",
                "desc": "C 数组 TacoVidFrame frame[2]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "TacoVidFrame frame[2]",
                "elements": [
                  {
                    "label": "[0] PP0 主输出\n待填充",
                    "type": "TacoVidFrame",
                    "val": "empty",
                    "populated": false,
                    "lit": true
                  },
                  {
                    "label": "[1] PP1 副输出\n待填充",
                    "type": "TacoVidFrame",
                    "val": "empty",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "taco_vdec_output_ctx",
                  "highlightFields": [
                    "reset_generation",
                    "has_split[2]"
                  ],
                  "overrides": {
                    "reset_generation": "gen=1"
                  }
                }
              ],
              "shell": {
                "badge": "L881 taco_vdec_get_output -> L886",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          },
          {
            "label": "2/3 get_output_locked 加锁取帧",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "taco_vdec_interface_c:taco_vdec_get_output_locked",
            "hl": [
              959
            ],
            "note": "taco_vdec_get_output_locked() 先从 chn 取出 DecPictures，再于 L959 调用 taco_vdec_try_split_dual_output() 判断是否双路 PPU 输出。",
            "modelState": {
              "anon": {
                "state": "allocating",
                "waitLabel": "单块 carved dmabuf\n(含 PP0 + PP1)",
                "allocLabel": "DecPictures\npool_blk_id fd"
              },
              "array": {
                "profile": "libdec24",
                "cType": "struct DWLLinearMem",
                "arrayName": "split_mem",
                "bound": "2",
                "cols": 2,
                "litIdx": 0,
                "structId": "taco_vdec_output_ctx",
                "loc": "software/ta_api/taco_vdec_interface.c:294",
                "desc": "C 数组 struct DWLLinearMem split_mem[2]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct DWLLinearMem split_mem[2]",
                "elements": [
                  {
                    "label": "[0] 主图偏移\n待拆分",
                    "type": "struct DWLLinearMem",
                    "val": "PP0",
                    "populated": true,
                    "lit": true,
                    "structId": "DWLLinearMem"
                  },
                  {
                    "label": "[1] 副图偏移\n待拆分",
                    "type": "struct DWLLinearMem",
                    "val": "PP1",
                    "populated": false,
                    "structId": "DWLLinearMem"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "taco_vdec_output_ctx",
                  "highlightFields": [
                    "reset_generation",
                    "pic",
                    "has_split[2]"
                  ],
                  "overrides": {
                    "reset_generation": "gen=1",
                    "has_split[2]": "[0, 0] 待判断 PP0+PP1"
                  }
                }
              ],
              "shell": {
                "badge": "L959 try_split_dual_output",
                "dev": [
                  "/dev/dma_heap/carveout-heap-cacheable",
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/4 -> anon_inode:dmabuf",
                  "/proc/umap/vdec/decode/frame_rate"
                ]
              }
            }
          },
          {
            "label": "3/3 SubFD 2.0 零拷贝拆分",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "taco_vdec_interface_c:taco_vdec_try_split_dual_output",
            "hl": [
              465
            ],
            "note": "taco_vdec_split_frame_dmabuf() 调 DmabufHeapCreateSubBufferPair(L1608) 产出一对共享底层物理页的双子 fd (fd_pp0 / fd_pp1)。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready",
                "fdLabel": "sub_fd[0]/sub_fd[1]",
                "allocLabel": "SubFD 2.0 双分切片"
              },
              "array": {
                "profile": "libdec24",
                "cType": "struct DWLLinearMem",
                "arrayName": "split_mem",
                "bound": "2",
                "cols": 2,
                "litIdx": 0,
                "structId": "taco_vdec_output_ctx",
                "loc": "software/ta_api/taco_vdec_interface.c:294",
                "desc": "C 数组 struct DWLLinearMem split_mem[2]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct DWLLinearMem split_mem[2]",
                "elements": [
                  {
                    "label": "[0] fd_pp0 ★\n主显示 YUV",
                    "type": "struct DWLLinearMem",
                    "val": "fd_pp0",
                    "populated": true,
                    "lit": true,
                    "structId": "DWLLinearMem"
                  },
                  {
                    "label": "[1] fd_pp1 ★\nAI 缩略 RGB",
                    "type": "struct DWLLinearMem",
                    "val": "fd_pp1",
                    "populated": true,
                    "lit": false,
                    "structId": "DWLLinearMem"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "taco_vdec_output_ctx",
                  "highlightFields": [
                    "reset_generation",
                    "split_mem[2]",
                    "has_split[2]"
                  ],
                  "overrides": {
                    "reset_generation": "gen=1",
                    "split_mem[2]": "fd_pp0(主VO) + fd_pp1(AI)",
                    "has_split[2]": "[1, 1] 零拷贝双输出"
                  }
                }
              ],
              "shell": {
                "badge": "SubFD 2.0 零拷贝双导出",
                "dev": [
                  "/dev/dma_heap/carveout-heap-cacheable"
                ],
                "sys": [
                  "/sys/kernel/slab/dmabuf"
                ],
                "proc": [
                  "+ /proc/self/fd/5 -> anon_inode:dmabuf[PP0]",
                  "+ /proc/self/fd/6 -> anon_inode:dmabuf[PP1]"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "taco_vdec_chn_api_c",
    "name": "software/ta_api/taco_vdec_chn_api.c",
    "shortName": "taco_vdec_chn_api.c",
    "path": "software/ta_api/taco_vdec_chn_api.c",
    "prov": "added",
    "isKernel": false,
    "lang": "C (通道状态机与 7 异步回调)",
    "summary": "管理 client_if 的 7 个实名异步回调；BufferRequestCb 通过 DWLMallocBlockCacheable 从 carveout-heap-cacheable 申请输出帧。",
    "outline": [
      {
        "fn": "taco_vdec_create_chn",
        "line": 799,
        "chainId": "ch_chn_cb",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "HeadersDecodedCb",
        "line": 422,
        "chainId": "ch_chn_cb",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "BufferRequestCb",
        "line": 42,
        "chainId": "ch_chn_cb",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "BufferDecodedCb",
        "line": 484,
        "chainId": "ch_chn_cb",
        "beatIdx": 3,
        "kind": "chain"
      },
      {
        "fn": "taco_vdec_chn_decode",
        "line": 1076,
        "chainId": "ch_chn_ops",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "taco_vdec_get_frame",
        "line": 1096,
        "chainId": "ch_chn_ops",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "taco_vdec_release_frame",
        "line": 1489,
        "chainId": "ch_chn_ops",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "taco_vdec_chn_reset",
        "line": 1721,
        "chainId": "ch_chn_ops",
        "beatIdx": 3,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_chn_cb": {
        "id": "ch_chn_cb",
        "title": "taco_vdec_create_chn -> client_if (HeadersDecodedCb / BufferRequestCb / BufferDecodedCb)",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "ta_api 上层调用\n(taco_vdec_interface)",
          "headLabel": "H: taco_vdec_interface\n→ taco_vdec_chn_api",
          "summary": "taco_vdec_interface.c 调用 create_chn/get_frame/chn_reset，decapi FIFO 线程回调 client_if",
          "triggerSteps": [
            "taco-ffmpeg -> taco_vdec_interface.c",
            "create_chn@636 / get_frame@914 / chn_reset@1153",
            "decapi DecThread 回调 client_if"
          ],
          "libs": [
            "tamediacodec_dec.c",
            "taco_vdec_interface",
            "taco_vdec_chn_api\nclient_if 7回调",
            "decapi.c\ntaco_internal_vdec_*"
          ],
          "targetLabel": "taco_vdec_chn_*"
        },
        "mounts": [
          "vfs",
          "cdev_map",
          "anon",
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: taco_vdec_create_chn",
            "funcKey": "taco_vdec_chn_api_c:taco_vdec_create_chn",
            "sub": "L860 注册 client_if 7回调\nL912 DWLInit /dev/hantrodec"
          },
          {
            "fn": "B: HeadersDecodedCb",
            "funcKey": "taco_vdec_chn_api_c:HeadersDecodedCb",
            "sub": "异步回调@client_if\nSPS 解析完成触发分流"
          },
          {
            "fn": "C: BufferRequestCb",
            "funcKey": "taco_vdec_chn_api_c:BufferRequestCb",
            "sub": "DWLMallocBlockCacheable\ncarveout-heap-cacheable"
          },
          {
            "fn": "D: BufferDecodedCb",
            "funcKey": "taco_vdec_chn_api_c:BufferDecodedCb",
            "sub": "异步回调@client_if\nDispatchBufferForDecoding"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "L860注册→SPS出头回调"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "dispatch",
            "label": "decapi 索要输出缓冲回调"
          },
          {
            "from": 0,
            "to": 3,
            "kind": "dispatch",
            "label": "一帧解码/消耗完成回调"
          }
        ],
        "beats": [
          {
            "label": "1/4 create_chn 注册 7 回调+DWLInit",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "taco_vdec_chn_api_c:taco_vdec_create_chn",
            "hl": [
              962
            ],
            "note": "taco_vdec_create_chn@L860 填充 struct DecClientIf（InitializedCb..NotifyErrorCb，共 7 个实名回调），L912 调 DWLInit。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec",
                "minor": "10:dyn0",
                "priv": "vcmd_mgr",
                "litFile": true,
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10: &hantrodec_fops"
              },
              "anon": {
                "state": "idle",
                "headerLabel": "client_if & DMABUF 输出帧缓冲",
                "rowEntryLabel": "create_chn\n注册 7 回调",
                "idleText": "client_if 7回调已挂\n等待 BufferRequestCb"
              },
              "array": {
                "profile": "libdec24",
                "cType": "struct Client *",
                "arrayName": "taco_vdec_client",
                "bound": "MAX_DEC_CHANNELS",
                "cols": 2,
                "litIdx": 0,
                "structId": "taco_vdec_chn_attr_t",
                "loc": "software/ta_api/taco_vdec_chn_api.c:316",
                "desc": "C 数组 struct Client * taco_vdec_client[MAX_DEC_CHANNELS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct Client * taco_vdec_client[MAX_DEC_CHANNELS]",
                "elements": [
                  {
                    "label": "[0] Client *\n已创建",
                    "type": "struct Client *",
                    "val": "chn0",
                    "populated": true,
                    "lit": true,
                    "structId": "Client"
                  },
                  {
                    "label": "[1] NULL\n空闲",
                    "type": "struct Client *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[2] NULL\n空闲",
                    "type": "struct Client *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[3] NULL\n空闲",
                    "type": "struct Client *",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "taco_vdec_chn_attr_t",
                  "highlightFields": [
                    "type",
                    "mode",
                    "frame_buf_cnt"
                  ]
                }
              ],
              "shell": {
                "badge": "client_if 7回调 + DWLInit",
                "dev": [
                  "+ /dev/hantrodec [10:dyn0]",
                  "+ /dev/mem [1:1]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "+ /proc/self/fd/3 -> /dev/hantrodec",
                  "+ /proc/self/maps -> /dev/mem"
                ]
              }
            }
          },
          {
            "label": "2/4 HeadersDecodedCb 序列头通知",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "taco_vdec_chn_api_c:HeadersDecodedCb",
            "hl": [
              422
            ],
            "note": "decapi FIFO 解码线程解出 SPS/PPS 分辨率后经函数指针触发 HeadersDecodedCb@L422。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec",
                "minor": "10:dyn0",
                "priv": "vcmd_mgr",
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10: &hantrodec_fops"
              },
              "anon": {
                "state": "allocating",
                "rowEntryLabel": "HeadersDecodedCb\nSPS/DPB 解析完",
                "waitLabel": "SPS 分辨率就绪\n待申领 carveout 帧",
                "allocLabel": "HeadersDecoded(w,h,dpb)"
              },
              "array": {
                "profile": "libdec24",
                "cType": "taco_vdec_state_t",
                "arrayName": "taco_vdec_state",
                "bound": "MAX_DEC_CHANNELS",
                "cols": 2,
                "litIdx": 0,
                "structId": "Client",
                "loc": "software/ta_api/taco_vdec_chn_api.c:317",
                "desc": "C 数组 taco_vdec_state_t taco_vdec_state[MAX_DEC_CHANNELS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "taco_vdec_state_t taco_vdec_state[MAX_DEC_CHANNELS]",
                "elements": [
                  {
                    "label": "[0] HEADERS_RDY\nSPS解析完",
                    "type": "taco_vdec_state_t",
                    "val": "RDY",
                    "populated": true,
                    "lit": true
                  },
                  {
                    "label": "[1] UNINT\nidle",
                    "type": "taco_vdec_state_t",
                    "val": "UNINT",
                    "populated": false
                  },
                  {
                    "label": "[2] UNINT\nidle",
                    "type": "taco_vdec_state_t",
                    "val": "UNINT",
                    "populated": false
                  },
                  {
                    "label": "[3] UNINT\nidle",
                    "type": "taco_vdec_state_t",
                    "val": "UNINT",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "Client",
                  "highlightFields": [
                    "new_hdr",
                    "max_buffers",
                    "max_frm_buffers"
                  ],
                  "overrides": {
                    "new_hdr": "1 (SPS/DPB Ready)"
                  }
                }
              ],
              "shell": {
                "badge": "HeadersDecodedCb (L422)",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec",
                  "/proc/umap/vdec/decode/frame_rate"
                ]
              }
            }
          },
          {
            "label": "3/4 BufferRequestCb 申 carveout-heap-cacheable",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "taco_vdec_chn_api_c:BufferRequestCb",
            "hl": [
              78
            ],
            "note": "BufferRequestCb@L78 调用 DWLMallocBlockCacheable() -> libdmabufheap 从 /dev/dma_heap/carveout-heap-cacheable 分配连续输出帧。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "carveout-heap-cacheable",
                "minor": "dynM:1",
                "priv": "vb_linear",
                "litFile": true,
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "carveout-heap-cacheable",
                    "path": "/dev/dma_heap/\n..cacheable",
                    "rdev": "dynM:1",
                    "fopsLabel": "&dma_heap_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "showDmaHeap": true,
                "lit": "heap_dyn",
                "capText": "dynM: &dma_heap_fops\ncarveout-cacheable ★"
              },
              "anon": {
                "state": "dmabuf_ready",
                "fdLabel": "vb_linear[pool_blk]",
                "allocLabel": "carveout-heap-cacheable"
              },
              "array": {
                "profile": "libdec24",
                "cType": "struct DWLLinearMem",
                "arrayName": "ext_buffers",
                "bound": "MAX_BUFFERS",
                "cols": 2,
                "litIdx": 0,
                "structId": "DWLLinearMem",
                "loc": "software/ta_api/taco_vdec_chn_api.c:78",
                "desc": "C 数组 struct DWLLinearMem ext_buffers[MAX_BUFFERS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct DWLLinearMem ext_buffers[MAX_BUFFERS]",
                "elements": [
                  {
                    "label": "[0] pool_blk#0\nmmz_fd=4",
                    "type": "struct DWLLinearMem",
                    "val": "fd4",
                    "populated": true,
                    "lit": true,
                    "structId": "DWLLinearMem"
                  },
                  {
                    "label": "[1] pool_blk#1\n已挂",
                    "type": "struct DWLLinearMem",
                    "val": "fd5",
                    "populated": true,
                    "structId": "DWLLinearMem"
                  },
                  {
                    "label": "[2] NULL\n待申领",
                    "type": "struct DWLLinearMem",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[3] NULL\n待申领",
                    "type": "struct DWLLinearMem",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "DWLLinearMem",
                  "highlightFields": [
                    "pool_blk_id",
                    "mmz_fd",
                    "bus_address",
                    "mem_type"
                  ],
                  "overrides": {
                    "mmz_fd": "4 (carveout-cacheable)",
                    "mem_type": "DWL_MEM_TYPE_DPB"
                  }
                }
              ],
              "shell": {
                "badge": "L78 DWLMallocBlockCacheable",
                "dev": [
                  "+ /dev/dma_heap/carveout-heap-cacheable [dynM]"
                ],
                "sys": [
                  "/sys/class/dma_heap/carveout-heap-cacheable/"
                ],
                "proc": [
                  "+ /proc/self/fd/4 -> anon_inode:dmabuf",
                  "+ /proc/dma_buf/heapinfo"
                ]
              }
            }
          },
          {
            "label": "4/4 BufferDecodedCb 触发下批投递",
            "activeNodeIdx": 3,
            "activeEdgeIdx": 2,
            "funcKey": "taco_vdec_chn_api_c:BufferDecodedCb",
            "hl": [
              491
            ],
            "note": "client_if 的 BufferDecoded 指向 BufferDecodedCb@L484：在消耗/解完后调用 DispatchBufferForDecoding@L491 驱动流水线继续。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec",
                "minor": "10:dyn0",
                "priv": "vcmd_mgr",
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10: &hantrodec_fops"
              },
              "anon": {
                "state": "dmabuf_ready",
                "fdLabel": "DispatchNextBuf",
                "allocLabel": "BufferDecodedCb@L484"
              },
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "is_used",
                "bound": "MAX_BUFFERS",
                "cols": 2,
                "litIdx": 0,
                "structId": "Client",
                "loc": "software/ta_api/taco_vdec_chn_api.c:484",
                "desc": "C 数组 u32 is_used[MAX_BUFFERS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 is_used[MAX_BUFFERS]",
                "elements": [
                  {
                    "label": "[0] is_used=0\n已解码可投递",
                    "type": "u32",
                    "val": "0",
                    "populated": true,
                    "lit": true
                  },
                  {
                    "label": "[1] is_used=1\n硬件参考中",
                    "type": "u32",
                    "val": "1",
                    "populated": true
                  },
                  {
                    "label": "[2] is_used=0\n空闲",
                    "type": "u32",
                    "val": "0",
                    "populated": false
                  },
                  {
                    "label": "[3] is_used=0\n空闲",
                    "type": "u32",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "Client",
                  "highlightFields": [
                    "num_of_output_pics",
                    "pic_fifo",
                    "ext_buffers[MAX_BUFFERS]"
                  ]
                }
              ],
              "shell": {
                "badge": "BufferDecodedCb@L484 触发投递",
                "dev": [
                  "/dev/hantrodec [10:dyn0]",
                  "/dev/dma_heap/carveout-heap-cacheable"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec",
                  "/proc/self/fd/4 -> anon_inode:dmabuf"
                ]
              }
            }
          }
        ]
      },
      "ch_chn_ops": {
        "id": "ch_chn_ops",
        "title": "通道操作集: chn_decode / get_frame (CacheSync) / release_frame / chn_reset",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "ta_api 上层调用\n(taco_vdec_interface)",
          "headLabel": "H: taco_vdec_interface\n→ taco_vdec_chn_api",
          "summary": "taco_vdec_interface.c 调用 create_chn/get_frame/chn_reset，decapi FIFO 线程回调 client_if",
          "triggerSteps": [
            "taco-ffmpeg -> taco_vdec_interface.c",
            "create_chn@636 / get_frame@914 / chn_reset@1153",
            "decapi DecThread 回调 client_if"
          ],
          "libs": [
            "tamediacodec_dec.c",
            "taco_vdec_interface",
            "taco_vdec_chn_api\nclient_if 7回调",
            "decapi.c\ntaco_internal_vdec_*"
          ],
          "targetLabel": "taco_vdec_chn_*"
        },
        "mounts": [
          "anon",
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: taco_vdec_chn_decode",
            "funcKey": "taco_vdec_chn_api_c:taco_vdec_chn_decode",
            "sub": "校验 client[chn]\nL1086 internal_decode"
          },
          {
            "fn": "B: taco_vdec_get_frame",
            "funcKey": "taco_vdec_chn_api_c:taco_vdec_get_frame",
            "sub": "taco_internal_vdec_get_frame@1106\nCache Sync for CPU@1462"
          },
          {
            "fn": "C: taco_vdec_release_frame",
            "funcKey": "taco_vdec_chn_api_c:taco_vdec_release_frame",
            "sub": "L1490 release_frame_impl\nVCDecPictureConsumed"
          },
          {
            "fn": "D: taco_vdec_chn_reset",
            "funcKey": "taco_vdec_chn_api_c:taco_vdec_chn_reset",
            "sub": "ReleaseDemuxer@1748\ntaco_internal_vdec_chn_reset@1751"
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/4 chn_decode 查 client[] 送解",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "taco_vdec_chn_api_c:taco_vdec_chn_decode",
            "hl": [
              1086
            ],
            "note": "L1076 taco_vdec_chn_decode 索引 taco_vdec_client[chn_idx] 非空后调 taco_internal_internal_decode@1086 推送码流块。",
            "modelState": {
              "anon": {
                "state": "allocating",
                "waitLabel": "待解码 packet 入队列\n等硬件输出 dmabuf"
              },
              "array": {
                "profile": "libdec24",
                "cType": "struct Client *",
                "arrayName": "taco_vdec_client",
                "bound": "MAX_DEC_CHANNELS",
                "cols": 2,
                "litIdx": 0,
                "structId": "DecInput",
                "loc": "software/ta_api/taco_vdec_chn_api.c:1080",
                "desc": "C 数组 struct Client * taco_vdec_client[MAX_DEC_CHANNELS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct Client * taco_vdec_client[MAX_DEC_CHANNELS]",
                "elements": [
                  {
                    "label": "[0] Client *\n正在送解",
                    "type": "struct Client *",
                    "val": "chn0",
                    "populated": true,
                    "lit": true,
                    "structId": "Client"
                  },
                  {
                    "label": "[1] NULL",
                    "type": "struct Client *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[2] NULL",
                    "type": "struct Client *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[3] NULL",
                    "type": "struct Client *",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "DecInput",
                  "highlightFields": [
                    "pic_id",
                    "data_len",
                    "dec_ret"
                  ]
                }
              ],
              "shell": {
                "badge": "taco_vdec_chn_decode@1076",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          },
          {
            "label": "2/4 get_frame + Cache Sync",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "taco_vdec_chn_api_c:taco_vdec_get_frame",
            "hl": [
              1462
            ],
            "note": "因输出帧来自 carveout-heap-cacheable，get_frame@1462 交还用户前调 DWLDmabufSyncForCpuStart 使 CPU Cache 生效。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready",
                "fdLabel": "DMA_BUF_IOCTL_SYNC",
                "allocLabel": "CpuStart Cache Invalidate"
              },
              "array": {
                "profile": "libdec24",
                "cType": "struct DecPicture",
                "arrayName": "pictures",
                "bound": "DEC_MAX_OUT_COUNT",
                "cols": 2,
                "litIdx": 0,
                "structId": "DWLLinearMem",
                "loc": "software/ta_api/taco_vdec_chn_api.c:1096",
                "desc": "C 数组 struct DecPicture pictures[DEC_MAX_OUT_COUNT]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct DecPicture pictures[DEC_MAX_OUT_COUNT]",
                "elements": [
                  {
                    "label": "[0] PP0 输出\nCacheSync CPU",
                    "type": "struct DecPicture",
                    "val": "fd4",
                    "populated": true,
                    "lit": true
                  },
                  {
                    "label": "[1] PP1 输出\n待同步",
                    "type": "struct DecPicture",
                    "val": "fd5",
                    "populated": true
                  },
                  {
                    "label": "[2] unused",
                    "type": "struct DecPicture",
                    "val": "0",
                    "populated": false
                  },
                  {
                    "label": "[3] unused",
                    "type": "struct DecPicture",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "DWLLinearMem",
                  "highlightFields": [
                    "virtual_address",
                    "bus_address",
                    "mmz_fd",
                    "mem_type"
                  ],
                  "overrides": {
                    "mmz_fd": "fd=4 (carveout-cacheable)",
                    "mem_type": "DWL_MEM_TYPE_DPB"
                  }
                }
              ],
              "shell": {
                "badge": "taco_vdec_get_frame -> DMA_BUF_IOCTL_SYNC",
                "dev": [
                  "/dev/dma_heap/carveout-heap-cacheable"
                ],
                "sys": [
                  "/sys/class/dma_heap/carveout-heap-cacheable/"
                ],
                "proc": [
                  "~ /proc/self/fd/4 (DMA_BUF_IOCTL_SYNC)",
                  "/proc/umap/vdec/decode/frame_rate"
                ]
              }
            }
          },
          {
            "label": "3/4 release_frame 归还输出帧",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "taco_vdec_chn_api_c:taco_vdec_release_frame",
            "hl": [
              1490
            ],
            "note": "L1489 taco_vdec_release_frame 转发到 taco_vdec_release_frame_impl@1490，通知 VCDecPictureConsumed 将缓冲还给 DPB/ext_buffers 池复用。",
            "modelState": {
              "anon": {
                "state": "dmabuf_ready",
                "fdLabel": "Consumed(fd4)",
                "allocLabel": "归还缓冲给DPB池"
              },
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "is_used",
                "bound": "MAX_BUFFERS",
                "cols": 2,
                "litIdx": 0,
                "structId": "DecPictures",
                "loc": "software/ta_api/taco_vdec_chn_api.c:1489",
                "desc": "C 数组 u32 is_used[MAX_BUFFERS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 is_used[MAX_BUFFERS]",
                "elements": [
                  {
                    "label": "[0] is_used=0 ★\n已归还DPB",
                    "type": "u32",
                    "val": "0",
                    "populated": true,
                    "lit": true
                  },
                  {
                    "label": "[1] is_used=1\n用户持有中",
                    "type": "u32",
                    "val": "1",
                    "populated": true
                  },
                  {
                    "label": "[2] is_used=0",
                    "type": "u32",
                    "val": "0",
                    "populated": false
                  },
                  {
                    "label": "[3] is_used=0",
                    "type": "u32",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "DecPictures",
                  "highlightFields": [
                    "pictures[DEC_MAX_OUT_COUNT]"
                  ]
                }
              ],
              "shell": {
                "badge": "taco_vdec_release_frame@1489",
                "dev": [
                  "/dev/hantrodec [10:dyn0]",
                  "/dev/dma_heap/carveout-heap-cacheable"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/4 -> anon_inode:dmabuf (returned)"
                ]
              }
            }
          },
          {
            "label": "4/4 taco_vdec_chn_reset 强复位",
            "activeNodeIdx": 3,
            "activeEdgeIdx": -1,
            "funcKey": "taco_vdec_chn_api_c:taco_vdec_chn_reset",
            "hl": [
              1751
            ],
            "note": "taco_vdec_chn_reset@1721 先调 ReleaseDemuxer@1748，再调 taco_internal_vdec_chn_reset@1751 终止并复位通道状态。",
            "modelState": {
              "anon": {
                "state": "idle",
                "waitLabel": "Reset 清空排队\n旧帧归还前拦截"
              },
              "array": {
                "profile": "libdec24",
                "cType": "taco_vdec_state_t",
                "arrayName": "taco_vdec_state",
                "bound": "MAX_DEC_CHANNELS",
                "cols": 2,
                "litIdx": 0,
                "structId": "Client",
                "loc": "software/ta_api/taco_vdec_chn_api.c:1721",
                "desc": "C 数组 taco_vdec_state_t taco_vdec_state[MAX_DEC_CHANNELS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "taco_vdec_state_t taco_vdec_state[MAX_DEC_CHANNELS]",
                "elements": [
                  {
                    "label": "[0] RESET ★\n状态清零",
                    "type": "taco_vdec_state_t",
                    "val": "RESET",
                    "populated": true,
                    "lit": true
                  },
                  {
                    "label": "[1] UNINT",
                    "type": "taco_vdec_state_t",
                    "val": "UNINT",
                    "populated": false
                  },
                  {
                    "label": "[2] UNINT",
                    "type": "taco_vdec_state_t",
                    "val": "UNINT",
                    "populated": false
                  },
                  {
                    "label": "[3] UNINT",
                    "type": "taco_vdec_state_t",
                    "val": "UNINT",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "Client",
                  "highlightFields": [
                    "dec_initialized",
                    "num_of_output_pics",
                    "ext_buffers[MAX_BUFFERS]"
                  ],
                  "overrides": {
                    "dec_initialized": "0 (Reset态)",
                    "num_of_output_pics": "0"
                  }
                }
              ],
              "shell": {
                "badge": "taco_vdec_chn_reset (L1721)",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec (reset)"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "taco_vdec_capture_c",
    "name": "software/ta_api/taco_vdec_capture.c",
    "shortName": "taco_vdec_capture.c",
    "path": "software/ta_api/taco_vdec_capture.c",
    "prov": "added",
    "isKernel": false,
    "lang": "C (飞行记录仪与异常触发写盘)",
    "summary": "平时零磁盘 IO 写入环形队列，遇到 fatal (-102) 或 FFmpeg dlsym 调 taco_vdec_capture_trigger 时进入 trigger_locked@168 广播唤醒后台 writer 线程。",
    "outline": [
      {
        "fn": "taco_capture_result",
        "line": 543,
        "chainId": "ch_cap_flow",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "taco_vdec_capture_trigger",
        "line": 556,
        "chainId": "ch_cap_flow",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "trigger_locked",
        "line": 168,
        "chainId": "ch_cap_flow",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "taco_vdec_capture_wait",
        "line": 596,
        "chainId": "ch_cap_flow",
        "beatIdx": 3,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_cap_flow": {
        "id": "ch_cap_flow",
        "title": "taco_capture_result / taco_vdec_capture_trigger -> trigger_locked -> condvar wait",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "Capture 上层调用\n(FFmpeg dlsym / decode)",
          "headLabel": "H: tamediacodec_dec.c\ndlsym + decode_impl",
          "summary": "tamediacodec_dec.c@L191 dlsym 获取 trigger；taco_vdec_decode@L872/874 记入环形队列",
          "triggerSteps": [
            "tamediacodec_dec.c:191 dlsym(\"taco_vdec_capture_trigger\")",
            "taco_vdec_decode@872/874 begin/result",
            "trigger_locked@168 cond_broadcast 写盘"
          ],
          "libs": [
            "tamediacodec_dec.c\nL191-217 dlsym",
            "taco_vdec_interface\nL872/874 capture_*",
            "taco_vdec_capture\nwriter_thread+wait"
          ],
          "targetLabel": "taco_vdec_capture_*"
        },
        "mounts": [
          "array",
          "list",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: taco_capture_result",
            "funcKey": "taco_vdec_capture_c:taco_capture_result",
            "sub": "RECREATE_REQUIRED 等状态\nL550 调 trigger_locked"
          },
          {
            "fn": "B: capture_trigger",
            "funcKey": "taco_vdec_capture_c:taco_vdec_capture_trigger",
            "sub": "FFmpeg dlsym L191\nL560 调 trigger_locked"
          },
          {
            "fn": "C: trigger_locked",
            "funcKey": "taco_vdec_capture_c:trigger_locked",
            "sub": "设 deadline + reason\npthread_cond_broadcast@178"
          },
          {
            "fn": "D: capture_wait",
            "funcKey": "taco_vdec_capture_c:taco_vdec_capture_wait",
            "sub": "pthread_cond_timedwait\n等 c->done 落盘完"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 2,
            "kind": "direct",
            "label": "L550 致命错触发"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "L560 手动/超限触发"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "dispatch",
            "label": "L178 capture_changed 广播"
          }
        ],
        "beats": [
          {
            "label": "1/4 decode 状态进 capture_result",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "taco_vdec_capture_c:taco_capture_result",
            "hl": [
              550
            ],
            "note": "taco_vdec_decode@874 返回后记入 capture_result@543；遇到 FATAL 时于 L550 自动调用 trigger_locked。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "struct capture *",
                "arrayName": "captures",
                "bound": "TACO_VDEC_CAPTURE_MAX_SESSIONS",
                "cols": 2,
                "litIdx": 0,
                "structId": "capture",
                "loc": "software/ta_api/taco_vdec_capture.c:49",
                "desc": "C 数组 struct capture * captures[TACO_VDEC_CAPTURE_MAX_SESSIONS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct capture * captures[TACO_VDEC_CAPTURE_MAX_SESSIONS]",
                "elements": [
                  {
                    "label": "[0] cap0 ★\nFATAL触发",
                    "type": "struct capture *",
                    "val": "c0",
                    "populated": true,
                    "lit": true,
                    "structId": "capture"
                  },
                  {
                    "label": "[1] NULL\nMAX=16",
                    "type": "struct capture *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[2] NULL",
                    "type": "struct capture *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[3] NULL",
                    "type": "struct capture *",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "list": {
                "listName": "capture_records",
                "nodes": [
                  "rec#0 begin",
                  "rec#1 fatal! -> trigger"
                ],
                "litIdx": 1,
                "locked": true
              },
              "structs": [
                {
                  "structId": "capture",
                  "highlightFields": [
                    "generation",
                    "trigger_reason",
                    "segment"
                  ],
                  "overrides": {
                    "trigger_reason": "TACO_CAPTURE_TRIGGER_FATAL"
                  }
                }
              ],
              "shell": {
                "badge": "taco_capture_result@550 -> FATAL",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ],
                "tmp": [
                  "/tmp/taco_vdec_capture/ (等待唤醒)"
                ]
              }
            }
          },
          {
            "label": "2/4 FFmpeg dlsym 调 capture_trigger",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "taco_vdec_capture_c:taco_vdec_capture_trigger",
            "hl": [
              560
            ],
            "note": "tamediacodec_dec.c@191 通过 dlsym 调用 taco_vdec_capture_trigger@556，取 capture_lock 查 session 后于 L560 调 trigger_locked()。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "struct capture *",
                "arrayName": "captures",
                "bound": "TACO_VDEC_CAPTURE_MAX_SESSIONS",
                "cols": 2,
                "litIdx": 0,
                "structId": "capture",
                "loc": "software/ta_api/taco_vdec_capture.c:49",
                "desc": "C 数组 struct capture * captures[TACO_VDEC_CAPTURE_MAX_SESSIONS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct capture * captures[TACO_VDEC_CAPTURE_MAX_SESSIONS]",
                "elements": [
                  {
                    "label": "[0] cap0 ★\nmanual",
                    "type": "struct capture *",
                    "val": "c0",
                    "populated": true,
                    "lit": true,
                    "structId": "capture"
                  },
                  {
                    "label": "[1] NULL",
                    "type": "struct capture *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[2] NULL",
                    "type": "struct capture *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[3] NULL",
                    "type": "struct capture *",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "list": {
                "listName": "capture_trigger",
                "nodes": [
                  "dlsym@191",
                  "lookup(id)",
                  "trigger_locked@560"
                ],
                "litIdx": 2,
                "locked": true
              },
              "structs": [
                {
                  "structId": "capture",
                  "highlightFields": [
                    "id",
                    "generation",
                    "trigger_reason"
                  ],
                  "overrides": {
                    "trigger_reason": "MANUAL / NO_OUTPUT"
                  }
                }
              ],
              "shell": {
                "badge": "capture_trigger@560 -> trigger_locked",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ],
                "tmp": [
                  "/tmp/taco_vdec_capture/ (触发锁定)"
                ]
              }
            }
          },
          {
            "label": "3/4 trigger_locked 广播 Condvar",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 2,
            "funcKey": "taco_vdec_capture_c:trigger_locked",
            "hl": [
              178
            ],
            "note": "trigger_locked@168 设置 trigger_reason 与 post_ms 截止时间，通过 pthread_cond_broadcast(&capture_changed)@178 唤醒写盘线程。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "struct capture *",
                "arrayName": "captures",
                "bound": "TACO_VDEC_CAPTURE_MAX_SESSIONS",
                "cols": 2,
                "litIdx": 0,
                "structId": "capture",
                "loc": "software/ta_api/taco_vdec_capture.c:168",
                "desc": "C 数组 struct capture * captures[TACO_VDEC_CAPTURE_MAX_SESSIONS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct capture * captures[TACO_VDEC_CAPTURE_MAX_SESSIONS]",
                "elements": [
                  {
                    "label": "[0] cap0 ★\nwriter唤醒",
                    "type": "struct capture *",
                    "val": "c0",
                    "populated": true,
                    "lit": true,
                    "structId": "capture"
                  },
                  {
                    "label": "[1] NULL",
                    "type": "struct capture *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[2] NULL",
                    "type": "struct capture *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[3] NULL",
                    "type": "struct capture *",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "list": {
                "listName": "capture_condvar",
                "nodes": [
                  "reason!=0",
                  "deadline=now+post_ms",
                  "cond_broadcast@178"
                ],
                "litIdx": 2
              },
              "structs": [
                {
                  "structId": "capture",
                  "highlightFields": [
                    "trigger_reason",
                    "post_complete",
                    "thread"
                  ],
                  "overrides": {
                    "post_complete": "0 (writer 线程唤醒写盘)"
                  }
                }
              ],
              "shell": {
                "badge": "pthread_cond_broadcast(&capture_changed)",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/fs/ext4/ (disk_bytes check)"
                ],
                "proc": [
                  "/proc/self/task/writer (WAKING)"
                ],
                "tmp": [
                  "+ /tmp/taco_vdec_capture/chn0_stream.bin",
                  "+ /tmp/taco_vdec_capture/manifest.json"
                ]
              }
            }
          },
          {
            "label": "4/4 capture_wait 等待落盘结束",
            "activeNodeIdx": 3,
            "activeEdgeIdx": -1,
            "funcKey": "taco_vdec_capture_c:taco_vdec_capture_wait",
            "hl": [
              606
            ],
            "note": "taco_vdec_capture_wait@596 调用 pthread_cond_timedwait 阻塞等待 done，确保复现包安全落盘。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "struct capture *",
                "arrayName": "captures",
                "bound": "TACO_VDEC_CAPTURE_MAX_SESSIONS",
                "cols": 2,
                "litIdx": 0,
                "structId": "capture",
                "loc": "software/ta_api/taco_vdec_capture.c:596",
                "desc": "C 数组 struct capture * captures[TACO_VDEC_CAPTURE_MAX_SESSIONS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct capture * captures[TACO_VDEC_CAPTURE_MAX_SESSIONS]",
                "elements": [
                  {
                    "label": "[0] cap0 ★\nDONE",
                    "type": "struct capture *",
                    "val": "c0",
                    "populated": true,
                    "lit": true,
                    "structId": "capture"
                  },
                  {
                    "label": "[1] NULL",
                    "type": "struct capture *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[2] NULL",
                    "type": "struct capture *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[3] NULL",
                    "type": "struct capture *",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "list": {
                "listName": "capture_wait",
                "nodes": [
                  "clock_gettime",
                  "timedwait(!done)",
                  "c->done==1"
                ],
                "litIdx": 2
              },
              "structs": [
                {
                  "structId": "capture",
                  "highlightFields": [
                    "post_complete",
                    "last_saved_ns",
                    "auto_release"
                  ],
                  "overrides": {
                    "post_complete": "1 (manifest+bin 落盘完成)"
                  }
                }
              ],
              "shell": {
                "badge": "taco_vdec_capture_wait 完成",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/fs/ext4/"
                ],
                "proc": [
                  "/proc/self/locks (flock released)"
                ],
                "tmp": [
                  "+ /tmp/taco_vdec_capture/manifest.json (DONE)"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "taco_pp_internal_c",
    "name": "software/ta_api/taco_pp_internal.c",
    "shortName": "taco_pp_internal.c",
    "path": "software/ta_api/taco_pp_internal.c",
    "prov": "added",
    "isKernel": false,
    "lang": "C (libmm/tacocv 调独立 PP0/PP1 128 槽池)",
    "summary": "ta-opencv -> libmm/tacocv(ta_cv_internal.c:667,622) 调 taco_pp0_process/taco_pp1_process，分别进入 PP0(/dev/hantrodec_pp) 与 PP1(/dev/hantrodec)。",
    "outline": [
      {
        "fn": "taco_PP0_internal_process_optimized",
        "line": 3352,
        "chainId": "ch_pp0_pool",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "taco_PP1_internal_process_optimized",
        "line": 5016,
        "chainId": "ch_pp1_pool",
        "beatIdx": 0,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_pp0_pool": {
        "id": "ch_pp0_pool",
        "title": "taco_pp0_process -> taco_PP0_internal_process_optimized (/dev/hantrodec_pp)",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "CV / Pipeline 调用链\n(libmm tacocv)",
          "headLabel": "H: ta-opencv / pipeline\n→ libmm/tacocv",
          "summary": "ta-opencv/tacv.cpp 经 libmm/tacocv/src/ta_cv_internal.c@L622,667 调用 taco_pp1/pp0_process",
          "triggerSteps": [
            "ta-opencv (tacv.cpp) 调用 ta_cv_*",
            "libmm ta_cv_internal.c:667/622",
            "taco_pp_api.c -> taco_pp_internal.c"
          ],
          "libs": [
            "ta-opencv\ntacv.cpp",
            "libmm/tacocv\nta_cv_internal:622,667",
            "taco_pp_api.c\ntaco_pp0/1_process",
            "taco_pp_internal.c\n128槽池"
          ],
          "targetLabel": "taco_PP*_internal"
        },
        "mounts": [
          "vfs",
          "cdev_map",
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: PP0_internal_opt",
            "funcKey": "taco_pp_internal_c:taco_PP0_internal_process_optimized",
            "sub": "taco_pp0_process@339\ndec_dev=/dev/hantrodec_pp"
          },
          {
            "fn": "B: DWLInit(hantrodec_pp)",
            "funcKey": "dwl_linux_hw_c:DWLInit",
            "isExternal": true,
            "sub": "L3374 打开 vdec1\n独立 PP0 核"
          },
          {
            "fn": "C: VCDecDecode(DEC_PPDEC)",
            "funcKey": "vcdecapi_c:VCDecDecode",
            "isExternal": true,
            "sub": "L3896 送 DEC_MODE=14\n裁剪/CSC/缩放"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L3374 DWLInit(/dev/hantrodec_pp)"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct",
            "label": "L3896 VCDecDecode"
          }
        ],
        "beats": [
          {
            "label": "1/3 PP0 取池实例 + 打开 pp",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "taco_pp_internal_c:taco_PP0_internal_process_optimized",
            "hl": [
              3372
            ],
            "note": "ta_cv_internal.c@667 调 taco_pp0_process() -> taco_PP0_internal_process_optimized@3352，指定 dec_dev=\"/dev/hantrodec_pp\" 并调用 DWLInit@3374。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec_pp",
                "minor": "10:dyn1",
                "priv": "pp_vcmd_mgr",
                "litFile": true,
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "pillar1",
                "modalKey": "hantrodec_pp",
                "capText": "M10:dyn1\n/dev/hantrodec_pp"
              },
              "array": {
                "profile": "libdec24",
                "cType": "taco_pp_instance_t",
                "arrayName": "instances",
                "bound": "MAX_PP_INSTANCES_PER_POOL",
                "cols": 2,
                "litIdx": 0,
                "structId": "taco_pp_pool_t",
                "loc": "software/ta_api/taco_pp_internal.c:196",
                "desc": "C 数组 taco_pp_instance_t instances[MAX_PP_INSTANCES_PER_POOL]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "taco_pp_instance_t instances[MAX_PP_INSTANCES_PER_POOL]",
                "elements": [
                  {
                    "label": "[0] vpp_inst ★\nin_use=1",
                    "type": "taco_pp_instance_t",
                    "val": "active",
                    "populated": true,
                    "lit": true,
                    "structId": "taco_pp_instance_t"
                  },
                  {
                    "label": "[1] empty\nref=0",
                    "type": "taco_pp_instance_t",
                    "val": "idle",
                    "populated": false
                  },
                  {
                    "label": "[2] empty",
                    "type": "taco_pp_instance_t",
                    "val": "idle",
                    "populated": false
                  },
                  {
                    "label": "[127] MAX\npool[1]",
                    "type": "taco_pp_instance_t",
                    "val": "idle",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "taco_pp_pool_t",
                  "highlightFields": [
                    "instances[MAX_PP_INSTANCES_PER_POOL]",
                    "instance_count",
                    "pool_mutex"
                  ]
                }
              ],
              "shell": {
                "badge": "PP0 -> /dev/hantrodec_pp (L3372)",
                "dev": [
                  "+ /dev/hantrodec_pp [10:dyn1] (&hantrodec_fops)",
                  "/dev/mem [1:1]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec_pp/dev=10:dyn1"
                ],
                "proc": [
                  "+ /proc/self/fd/3 -> /dev/hantrodec_pp",
                  "/proc/umap/indep_pp/decode/frame_rate"
                ]
              }
            }
          },
          {
            "label": "2/3 DWLInit 绑定 dec_dwl_devices[PP]",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "dwl_linux_hw_c:DWLInit",
            "hl": [
              588
            ],
            "note": "L3374 DWLInit 打开独立 /dev/hantrodec_pp 与 /dev/mem mmap，登记到 dec_dwl_devices[1] 并保存 dwl 指针至 taco_pp_instance_t。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec_pp",
                "minor": "10:dyn1",
                "priv": "pp_vcmd_mgr",
                "litFile": true,
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "memOpen": true,
                "lit": "pillar1",
                "modalKey": "hantrodec_pp",
                "capText": "M10:dyn1 + /dev/mem"
              },
              "array": {
                "profile": "libdec24",
                "cType": "struct HANTRODWL *",
                "arrayName": "dec_dwl_devices",
                "bound": "DWL_DEVICE_TYPE_MAX",
                "cols": 2,
                "litIdx": 1,
                "structId": "taco_pp_instance_t",
                "loc": "software/linux/dwl/dwl_linux_hw.c:150",
                "desc": "C 数组 struct HANTRODWL * dec_dwl_devices[DWL_DEVICE_TYPE_MAX]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct HANTRODWL * dec_dwl_devices[DWL_DEVICE_TYPE_MAX]",
                "elements": [
                  {
                    "label": "[0] hantrodec\nDEC 主设备",
                    "type": "struct HANTRODWL *",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[1] hantrodec_pp ★\nPP0 独立核",
                    "type": "struct HANTRODWL *",
                    "val": "dwl_pp",
                    "populated": true,
                    "lit": true,
                    "structId": "HANTRODWL"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "taco_pp_instance_t",
                  "highlightFields": [
                    "vpp_inst",
                    "dwl",
                    "dec_cfg",
                    "ref_count"
                  ]
                }
              ],
              "shell": {
                "badge": "L3374 DWLInit(hantrodec_pp)",
                "dev": [
                  "/dev/hantrodec_pp [10:dyn1]",
                  "+ /dev/mem [1:1] (mmap)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec_pp/dev=10:dyn1"
                ],
                "proc": [
                  "+ /proc/self/fd/3 -> /dev/hantrodec_pp",
                  "+ /proc/self/maps -> /dev/mem"
                ]
              }
            }
          },
          {
            "label": "3/3 VCDecDecode 走独立 PP 核",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "vcdecapi_c:VCDecDecode",
            "hl": [
              1106
            ],
            "note": "初始化 DEC_PPDEC 后于 L3896 调用 VCDecDecode() 经 VCDecInst.VCDecDecode 分派到 VCDecPpDecode，编码 VCMD 指令执行纯后处理。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec_pp",
                "minor": "10:dyn1",
                "priv": "pp_vcmd_mgr",
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "pillar1",
                "modalKey": "hantrodec_pp",
                "capText": "M10:dyn1"
              },
              "array": {
                "profile": "libdec24",
                "cType": "taco_pp_instance_t",
                "arrayName": "instances",
                "bound": "MAX_PP_INSTANCES_PER_POOL",
                "cols": 2,
                "litIdx": 0,
                "structId": "VCDecInst",
                "loc": "software/ta_api/taco_pp_internal.c:3896",
                "desc": "C 数组 taco_pp_instance_t instances[MAX_PP_INSTANCES_PER_POOL]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "taco_pp_instance_t instances[MAX_PP_INSTANCES_PER_POOL]",
                "elements": [
                  {
                    "label": "[0] DEC_PPDEC ★\n执行 VCMD",
                    "type": "taco_pp_instance_t",
                    "val": "RUN",
                    "populated": true,
                    "lit": true,
                    "structId": "VCDecInst"
                  },
                  {
                    "label": "[1] idle",
                    "type": "taco_pp_instance_t",
                    "val": "idle",
                    "populated": false
                  },
                  {
                    "label": "[2] idle",
                    "type": "taco_pp_instance_t",
                    "val": "idle",
                    "populated": false
                  },
                  {
                    "label": "[3] idle",
                    "type": "taco_pp_instance_t",
                    "val": "idle",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "VCDecInst",
                  "highlightFields": [
                    "codec",
                    "inst",
                    "enum DecRet (*VCDecDecode)(struct VCDecInst *vcdec, struct DecOutput *output, struct DecInputParameters *param)"
                  ]
                }
              ],
              "shell": {
                "badge": "L3896 VCDecDecode(DEC_PPDEC)",
                "dev": [
                  "/dev/hantrodec_pp [10:dyn1] (LINK_RUN)",
                  "/dev/dma_heap/carveout-heap-cacheable"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec_pp/dev=10:dyn1"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec_pp",
                  "/proc/umap/indep_pp/pp/frame_timing"
                ]
              }
            }
          }
        ]
      },
      "ch_pp1_pool": {
        "id": "ch_pp1_pool",
        "title": "taco_pp1_process -> taco_PP1_internal_process_optimized (128槽 LRU)",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "CV / Pipeline 调用链\n(libmm tacocv)",
          "headLabel": "H: ta-opencv / pipeline\n→ libmm/tacocv",
          "summary": "ta-opencv/tacv.cpp 经 libmm/tacocv/src/ta_cv_internal.c@L622,667 调用 taco_pp1/pp0_process",
          "triggerSteps": [
            "ta-opencv (tacv.cpp) 调用 ta_cv_*",
            "libmm ta_cv_internal.c:667/622",
            "taco_pp_api.c -> taco_pp_internal.c"
          ],
          "libs": [
            "ta-opencv\ntacv.cpp",
            "libmm/tacocv\nta_cv_internal:622,667",
            "taco_pp_api.c\ntaco_pp0/1_process",
            "taco_pp_internal.c\n128槽池"
          ],
          "targetLabel": "taco_PP*_internal"
        },
        "mounts": [
          "vfs",
          "cdev_map",
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: PP1_internal_opt",
            "funcKey": "taco_pp_internal_c:taco_PP1_internal_process_optimized",
            "sub": "taco_pp1_process@358\n128槽 LRU 淘汰复用"
          },
          {
            "fn": "B: VCDecDecode(PP1)",
            "funcKey": "vcdecapi_c:VCDecDecode",
            "isExternal": true,
            "sub": "L5508 启动 PP1 后处理\n/dev/hantrodec (vdec0)"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L5508 VCDecDecode"
          }
        ],
        "beats": [
          {
            "label": "1/2 PP1 查 128 槽 LRU 实例池",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "taco_pp_internal_c:taco_PP1_internal_process_optimized",
            "hl": [
              5024
            ],
            "note": "ta_cv_internal.c@622 调 taco_pp1_process() -> taco_PP1_internal_process_optimized@5016，命中/淘汰 128 槽 LRU 实例池复用 /dev/hantrodec。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec",
                "minor": "10:dyn0",
                "priv": "vcmd_mgr",
                "litFile": true,
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10:dyn0\n/dev/hantrodec"
              },
              "array": {
                "profile": "libdec24",
                "cType": "taco_pp1_instance_t",
                "arrayName": "instances",
                "bound": "MAX_PP_INSTANCES_PER_POOL",
                "cols": 2,
                "litIdx": 0,
                "structId": "taco_pp_pool_t",
                "loc": "software/ta_api/taco_pp_internal.c:261",
                "desc": "C 数组 taco_pp1_instance_t instances[MAX_PP_INSTANCES_PER_POOL]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "taco_pp1_instance_t instances[MAX_PP_INSTANCES_PER_POOL]",
                "elements": [
                  {
                    "label": "[0] LRU hit ★\nlast_used=now",
                    "type": "taco_pp1_instance_t",
                    "val": "hit",
                    "populated": true,
                    "lit": true,
                    "structId": "taco_pp_instance_t"
                  },
                  {
                    "label": "[1] cached\nref=0",
                    "type": "taco_pp1_instance_t",
                    "val": "idle",
                    "populated": true
                  },
                  {
                    "label": "[2] empty",
                    "type": "taco_pp1_instance_t",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[127] evict\nLRU最老",
                    "type": "taco_pp1_instance_t",
                    "val": "evict",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "taco_pp_pool_t",
                  "highlightFields": [
                    "instances[MAX_PP_INSTANCES_PER_POOL]",
                    "instance_count",
                    "last_cleanup"
                  ]
                }
              ],
              "shell": {
                "badge": "PP1 LRU 128槽 -> get_or_create@5024",
                "dev": [
                  "/dev/hantrodec [10:dyn0]",
                  "/dev/mem [1:1]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec",
                  "/proc/umap/vdec/pp/frame_timing"
                ]
              }
            }
          },
          {
            "label": "2/2 VCDecDecode 执行 PP1 VCMD",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "vcdecapi_c:VCDecDecode",
            "hl": [
              1106
            ],
            "note": "L5508 调用 vcdecapi.c VCDecDecode()，经 /dev/hantrodec 下发 PP1 后处理命令包并统计 frame_timing。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec",
                "minor": "10:dyn0",
                "priv": "vcmd_mgr",
                "litFile": true,
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10:dyn0 RUN"
              },
              "array": {
                "profile": "libdec24",
                "cType": "taco_pp1_instance_t",
                "arrayName": "instances",
                "bound": "MAX_PP_INSTANCES_PER_POOL",
                "cols": 2,
                "litIdx": 0,
                "structId": "taco_pp_instance_t",
                "loc": "software/ta_api/taco_pp_internal.c:5508",
                "desc": "C 数组 taco_pp1_instance_t instances[MAX_PP_INSTANCES_PER_POOL]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "taco_pp1_instance_t instances[MAX_PP_INSTANCES_PER_POOL]",
                "elements": [
                  {
                    "label": "[0] PP1 RUN ★\nVCDecDecode",
                    "type": "taco_pp1_instance_t",
                    "val": "run",
                    "populated": true,
                    "lit": true,
                    "structId": "taco_pp_instance_t"
                  },
                  {
                    "label": "[1] cached",
                    "type": "taco_pp1_instance_t",
                    "val": "idle",
                    "populated": true
                  },
                  {
                    "label": "[2] empty",
                    "type": "taco_pp1_instance_t",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[127] empty",
                    "type": "taco_pp1_instance_t",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "taco_pp_instance_t",
                  "highlightFields": [
                    "vpp_inst",
                    "config",
                    "last_used",
                    "in_use"
                  ]
                }
              ],
              "shell": {
                "badge": "L5508 VCDecDecode(PP1) 运行态",
                "dev": [
                  "/dev/hantrodec [10:dyn0] (LINK_RUN)",
                  "/dev/dma_heap/carveout-heap-cacheable"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec",
                  "/proc/umap/vdec/pp/frame_timing"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "vcdecapi_c",
    "name": "software/source/common/vcdecapi.c",
    "shortName": "vcdecapi.c",
    "path": "software/source/common/vcdecapi.c",
    "prov": "modified",
    "isKernel": false,
    "lang": "C (统一解码框架与 VCDecInst 虚函数表)",
    "summary": "ENABLE_TACO_H264_SUPPORT 开启时 VCDecInit@633 绑定 taco_VCDecH264Decode@2405；JPEG 绑定 VCDecJpegDecode@3815。",
    "outline": [
      {
        "fn": "VCDecInit",
        "line": 531,
        "chainId": "ch_vc_disp",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "VCDecDecode",
        "line": 1091,
        "chainId": "ch_vc_disp",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "taco_VCDecH264Decode",
        "line": 2405,
        "chainId": "ch_vc_disp",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "VCDecJpegDecode",
        "line": 3815,
        "chainId": "ch_vc_disp",
        "beatIdx": 3,
        "kind": "chain"
      },
      {
        "fn": "VCDecNextPicture",
        "line": 1296,
        "chainId": "ch_vc_ctrl",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "VCDecAbort",
        "line": 1398,
        "chainId": "ch_vc_ctrl",
        "beatIdx": 1,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_vc_disp": {
        "id": "ch_vc_disp",
        "title": "VCDecInit(装配虚表) / VCDecDecode -> taco_VCDecH264Decode | VCDecJpegDecode",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "Codec 框架层调用\n(decapi / taco_pp)",
          "headLabel": "H: decapi / taco_pp\n统一接口分派",
          "summary": "decapi.c@1239 / taco_pp_internal.c@3384,3896 调用 VCDecInit/VCDecDecode，按 codec 指针分派",
          "triggerSteps": [
            "decapi.c / taco_pp_internal.c",
            "调 VCDecInit() 装配函数指针",
            "VCDecDecode@1196 分派具体编解码器"
          ],
          "libs": [
            "decapi / taco_pp",
            "vcdecapi.c\nVCDecInst 虚表",
            "h264decapi / jpegdecapi\n具体硬解实现"
          ],
          "targetLabel": "VCDec*"
        },
        "mounts": [
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: VCDecInit",
            "funcKey": "vcdecapi_c:VCDecInit",
            "sub": "L633 H264=taco_VCDecH264Decode\nL803 JPEG=VCDecJpegDecode"
          },
          {
            "fn": "B: VCDecDecode",
            "funcKey": "vcdecapi_c:VCDecDecode",
            "sub": "L1196 函数指针分派\nvcdec->VCDecDecode()"
          },
          {
            "fn": "C: taco_VCDecH264Decode",
            "funcKey": "vcdecapi_c:taco_VCDecH264Decode",
            "sub": "L2428 直接调用\ntaco_H264DecDecode"
          },
          {
            "fn": "D: VCDecJpegDecode",
            "funcKey": "vcdecapi_c:VCDecJpegDecode",
            "sub": "L3836 直接调用\nJpegDecDecode"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 2,
            "kind": "dispatch",
            "label": "L633 绑定 H264 槽"
          },
          {
            "from": 0,
            "to": 3,
            "kind": "dispatch",
            "label": "L803 绑定 JPEG 槽"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "L1196 fptr分派(H264)"
          },
          {
            "from": 1,
            "to": 3,
            "kind": "dispatch",
            "label": "L1196 fptr分派(JPEG)"
          }
        ],
        "beats": [
          {
            "label": "1/4 VCDecInit 绑定编解码函数表",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "vcdecapi_c:VCDecInit",
            "hl": [
              633
            ],
            "note": "VCDecInit@633 在 #ifdef ENABLE_TACO_H264_SUPPORT 下将 vcdec->VCDecDecode 指向 taco_VCDecH264Decode；L803 对 JPEG 绑定 VCDecJpegDecode。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "sf_frm_sizes",
                "bound": "8",
                "cols": 2,
                "litIdx": 0,
                "structId": "VCDecInst",
                "loc": "software/source/common/vcdecapi.c:633",
                "desc": "C 数组 u32 sf_frm_sizes[8]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 sf_frm_sizes[8]",
                "elements": [
                  {
                    "label": "[0] codec=H264 ★\ntaco_H264",
                    "type": "u32",
                    "val": "AVC",
                    "populated": true,
                    "lit": true,
                    "structId": "VCDecInst"
                  },
                  {
                    "label": "[1] HEVC\nVCDecHevc",
                    "type": "u32",
                    "val": "HEVC",
                    "populated": true
                  },
                  {
                    "label": "[2] JPEG\nVCDecJpeg",
                    "type": "u32",
                    "val": "JPEG",
                    "populated": true
                  },
                  {
                    "label": "[3..7] ...",
                    "type": "u32",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "VCDecInst",
                  "highlightFields": [
                    "codec",
                    "enum DecRet (*VCDecInit)(struct VCDecInst *inst, struct DecInitConfig *init_config)",
                    "enum DecRet (*VCDecDecode)(struct VCDecInst *vcdec, struct DecOutput *output, struct DecInputParameters *param)"
                  ]
                }
              ],
              "shell": {
                "badge": "VCDecInit 绑定函数指针",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          },
          {
            "label": "2/4 VCDecDecode L1196 函数指针分派",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 2,
            "funcKey": "vcdecapi_c:VCDecDecode",
            "hl": [
              1106
            ],
            "note": "VCDecDecode@1196 直接通过函数指针 vcdec->VCDecDecode(vcdec, &dec_out, param) 进入对应 codec wrapper。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "sf_frm_sizes",
                "bound": "8",
                "cols": 2,
                "litIdx": 0,
                "structId": "VCDecInst",
                "loc": "software/source/common/vcdecapi.c:1196",
                "desc": "C 数组 u32 sf_frm_sizes[8]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 sf_frm_sizes[8]",
                "elements": [
                  {
                    "label": "[0] VCDecDecode ★\n->H264/HEVC",
                    "type": "u32",
                    "val": "L1196",
                    "populated": true,
                    "lit": true,
                    "structId": "VCDecInst"
                  },
                  {
                    "label": "[1] stream_info",
                    "type": "u32",
                    "val": "strm",
                    "populated": true
                  },
                  {
                    "label": "[2] prev_len",
                    "type": "u32",
                    "val": "len",
                    "populated": true
                  },
                  {
                    "label": "[3] idle",
                    "type": "u32",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "VCDecInst",
                  "highlightFields": [
                    "enum DecRet (*VCDecDecode)(struct VCDecInst *vcdec, struct DecOutput *output, struct DecInputParameters *param)",
                    "stream_info"
                  ]
                }
              ],
              "shell": {
                "badge": "L1196 vcdec->VCDecDecode()",
                "dev": [
                  "/dev/hantrodec [10:dyn0]",
                  "/dev/mem [1:1]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          },
          {
            "label": "3/4 taco_VCDecH264Decode 调硬核API",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "vcdecapi_c:taco_VCDecH264Decode",
            "hl": [
              2428
            ],
            "note": "taco_VCDecH264Decode@2428 直接调用 h264decapi.c 的 taco_H264DecDecode(vcdec->inst, &H264_input, &H264_output)。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u8 *",
                "arrayName": "stream",
                "bound": "2",
                "cols": 2,
                "litIdx": 0,
                "structId": "DecInput",
                "loc": "software/source/common/vcdecapi.c:2428",
                "desc": "C 数组 u8 * stream[2]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u8 * stream[2]",
                "elements": [
                  {
                    "label": "[0] stream[0] ★\n输入码流首址",
                    "type": "u8 *",
                    "val": "virt",
                    "populated": true,
                    "lit": true,
                    "structId": "DecInput"
                  },
                  {
                    "label": "[1] stream[1]\n当前扫描游标",
                    "type": "u8 *",
                    "val": "cur",
                    "populated": true
                  }
                ]
              },
              "structs": [
                {
                  "structId": "DecInput",
                  "highlightFields": [
                    "u8* stream[2]; /**< \\brief stream[0]: stream start before inputting.",
                    "data_len",
                    "pic_id"
                  ]
                }
              ],
              "shell": {
                "badge": "L2428 taco_H264DecDecode()",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec",
                  "/proc/umap/vdec/decode/frame_timing"
                ]
              }
            }
          },
          {
            "label": "4/4 VCDecJpegDecode 调 JpegDecDecode",
            "activeNodeIdx": 3,
            "activeEdgeIdx": -1,
            "funcKey": "vcdecapi_c:VCDecJpegDecode",
            "hl": [
              3836
            ],
            "note": "VCDecJpegDecode@3836 填充 JpegDecInput 后直接调用 jpegdecapi.c 的 JpegDecDecode()。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "struct DWLLinearMem",
                "arrayName": "stream_mem_input",
                "bound": "MAX_STRM_BUFFERS",
                "cols": 2,
                "litIdx": 0,
                "structId": "JpegDecoderImpl",
                "loc": "software/source/common/vcdecapi.c:3836",
                "desc": "C 数组 struct DWLLinearMem stream_mem_input[MAX_STRM_BUFFERS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct DWLLinearMem stream_mem_input[MAX_STRM_BUFFERS]",
                "elements": [
                  {
                    "label": "[0] strm_buf[0] ★\nJPEG输入DMA",
                    "type": "struct DWLLinearMem",
                    "val": "dma0",
                    "populated": true,
                    "lit": true,
                    "structId": "DWLLinearMem"
                  },
                  {
                    "label": "[1] strm_buf[1]",
                    "type": "struct DWLLinearMem",
                    "val": "dma1",
                    "populated": false
                  },
                  {
                    "label": "[2] unused",
                    "type": "struct DWLLinearMem",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[3] unused",
                    "type": "struct DWLLinearMem",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "JpegDecoderImpl",
                  "highlightFields": [
                    "dec_picture",
                    "stream_mem_input[MAX_STRM_BUFFERS]",
                    "size_luma",
                    "size_chroma"
                  ]
                }
              ],
              "shell": {
                "badge": "L3836 JpegDecDecode()",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec",
                  "/proc/umap/vdec/decode/frame_rate"
                ]
              }
            }
          }
        ]
      },
      "ch_vc_ctrl": {
        "id": "ch_vc_ctrl",
        "title": "VCDecNextPicture / VCDecAbort (独立帧取出与中止分派)",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "Codec 框架层调用\n(decapi / taco_pp)",
          "headLabel": "H: decapi / taco_pp\n统一接口分派",
          "summary": "decapi.c@1239 / taco_pp_internal.c@3384,3896 调用 VCDecInit/VCDecDecode，按 codec 指针分派",
          "triggerSteps": [
            "decapi.c / taco_pp_internal.c",
            "调 VCDecInit() 装配函数指针",
            "VCDecDecode@1196 分派具体编解码器"
          ],
          "libs": [
            "decapi / taco_pp",
            "vcdecapi.c\nVCDecInst 虚表",
            "h264decapi / jpegdecapi\n具体硬解实现"
          ],
          "targetLabel": "VCDec*"
        },
        "mounts": [
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: VCDecNextPicture",
            "funcKey": "vcdecapi_c:VCDecNextPicture",
            "sub": "L1300 分派 vcdec->VCDecNextPicture"
          },
          {
            "fn": "B: VCDecAbort",
            "funcKey": "vcdecapi_c:VCDecAbort",
            "sub": "L1403 分派 vcdec->VCDecAbort"
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/2 VCDecNextPicture 取输出帧",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "vcdecapi_c:VCDecNextPicture",
            "hl": [
              1296
            ],
            "note": "VCDecNextPicture@1300 经函数指针调用具体解码器的 NextPicture (由 taco_internal_vdec_get_frame / PP 调用)。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "struct DecPicture",
                "arrayName": "pictures",
                "bound": "DEC_MAX_OUT_COUNT",
                "cols": 2,
                "litIdx": 0,
                "structId": "DecPictures",
                "loc": "software/source/common/vcdecapi.c:1300",
                "desc": "C 数组 struct DecPicture pictures[DEC_MAX_OUT_COUNT]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct DecPicture pictures[DEC_MAX_OUT_COUNT]",
                "elements": [
                  {
                    "label": "[0] PP0 输出 ★\nYUV/Tile",
                    "type": "struct DecPicture",
                    "val": "pic0",
                    "populated": true,
                    "lit": true
                  },
                  {
                    "label": "[1] PP1 输出\nRGB/Crop",
                    "type": "struct DecPicture",
                    "val": "pic1",
                    "populated": true
                  },
                  {
                    "label": "[2] unused",
                    "type": "struct DecPicture",
                    "val": "0",
                    "populated": false
                  },
                  {
                    "label": "[3] unused",
                    "type": "struct DecPicture",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "DecPictures",
                  "highlightFields": [
                    "pictures[DEC_MAX_OUT_COUNT]"
                  ]
                }
              ],
              "shell": {
                "badge": "VCDecNextPicture@1300",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          },
          {
            "label": "2/2 VCDecAbort 硬件中止",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "vcdecapi_c:VCDecAbort",
            "hl": [
              1398
            ],
            "note": "reset_chn 时 taco_internal_vdec_chn_reset@1574 调用 VCDecAbort() 中止当前解码器。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "sf_frm_sizes",
                "bound": "8",
                "cols": 2,
                "litIdx": 0,
                "structId": "VCDecInst",
                "loc": "software/source/common/vcdecapi.c:1403",
                "desc": "C 数组 u32 sf_frm_sizes[8]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 sf_frm_sizes[8]",
                "elements": [
                  {
                    "label": "[0] Abort ★\nvcdec->Abort()",
                    "type": "u32",
                    "val": "STOP",
                    "populated": true,
                    "lit": true,
                    "structId": "VCDecInst"
                  },
                  {
                    "label": "[1] 清队列",
                    "type": "u32",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "VCDecInst",
                  "highlightFields": [
                    "codec",
                    "activity"
                  ]
                }
              ],
              "shell": {
                "badge": "VCDecAbort@1403",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "h264decapi_c",
    "name": "software/source/h264high/h264decapi.c",
    "shortName": "h264decapi.c",
    "path": "software/source/h264high/h264decapi.c",
    "prov": "modified",
    "isKernel": false,
    "lang": "C (H.264 DPB 状态与防死锁位掩码)",
    "summary": "vcdecapi.c:2428 调 taco_H264DecDecode@5822；后者在 @6560 调 taco_h264UpdateAfterPictureDecode@5569（commit b084cf2 位掩码防 MarkTempOutput 死锁）。",
    "outline": [
      {
        "fn": "taco_H264DecDecode",
        "line": 5822,
        "chainId": "ch_h264_dpb",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "taco_h264UpdateAfterPictureDecode",
        "line": 5569,
        "chainId": "ch_h264_dpb",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "H264DecDecode",
        "line": 995,
        "chainId": "ch_h264_dpb",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "H264DecNextPicture",
        "line": 2592,
        "chainId": "ch_h264_nextpic",
        "beatIdx": 0,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_h264_dpb": {
        "id": "ch_h264_dpb",
        "title": "taco_H264DecDecode -> taco_h264UpdateAfterPictureDecode(@6560) | H264DecDecode(@6889)",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "Codec 框架层调用\n(decapi / taco_pp)",
          "headLabel": "H: decapi / taco_pp\n统一接口分派",
          "summary": "decapi.c@1239 / taco_pp_internal.c@3384,3896 调用 VCDecInit/VCDecDecode，按 codec 指针分派",
          "triggerSteps": [
            "decapi.c / taco_pp_internal.c",
            "调 VCDecInit() 装配函数指针",
            "VCDecDecode@1196 分派具体编解码器"
          ],
          "libs": [
            "decapi / taco_pp",
            "vcdecapi.c\nVCDecInst 虚表",
            "h264decapi / jpegdecapi\n具体硬解实现"
          ],
          "targetLabel": "VCDec*"
        },
        "mounts": [
          "array",
          "list",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: taco_H264DecDecode",
            "funcKey": "h264decapi_c:taco_H264DecDecode",
            "sub": "caller: vcdecapi@2428\nL6560 / L6889 调用"
          },
          {
            "fn": "B: taco_UpdateAfterPic",
            "funcKey": "h264decapi_c:taco_h264UpdateAfterPictureDecode",
            "sub": "★b084cf2 位掩码过滤\n防 MarkTempOutput 死锁"
          },
          {
            "fn": "C: H264DecDecode",
            "funcKey": "h264decapi_c:H264DecDecode",
            "sub": "L6889 标准路径\nH264RunAsic 硬解"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L6560 收尾DPB重入防护"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct",
            "label": "L6889 标准 H264DecDecode"
          }
        ],
        "beats": [
          {
            "label": "1/3 taco_H264DecDecode 主调度",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "h264decapi_c:taco_H264DecDecode",
            "hl": [
              6560
            ],
            "note": "vcdecapi.c:2428 进入 taco_H264DecDecode@5822：在解码与丢包 AU 边界收尾时于 L6560 直接调用 taco_h264UpdateAfterPictureDecode()。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "dpbPicture_t",
                "arrayName": "dpb->buffer",
                "bound": "16",
                "cols": 2,
                "litIdx": 0,
                "structId": "dpbPicture_t",
                "loc": "software/source/h264high/h264decapi.c:6560",
                "desc": "C 数组 dpbPicture_t dpb->buffer[16]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "dpbPicture_t dpb->buffer[16]",
                "elements": [
                  {
                    "label": "[0] cur_out ★\nupdated=0x0",
                    "type": "dpbPicture_t",
                    "val": "poc0",
                    "populated": true,
                    "lit": true,
                    "structId": "dpbPicture_t"
                  },
                  {
                    "label": "[1] ref[0]\nin_use",
                    "type": "dpbPicture_t",
                    "val": "ref0",
                    "populated": true
                  },
                  {
                    "label": "[2] unused",
                    "type": "dpbPicture_t",
                    "val": "empty",
                    "populated": false
                  },
                  {
                    "label": "[15] unused",
                    "type": "dpbPicture_t",
                    "val": "empty",
                    "populated": false
                  }
                ]
              },
              "list": {
                "listName": "dpb_buffers",
                "nodes": [
                  "DPB[0] cur_out",
                  "updated_fields 掩码"
                ],
                "litIdx": 0
              },
              "structs": [
                {
                  "structId": "dpbPicture_t",
                  "highlightFields": [
                    "mem_idx",
                    "taco_dpb_updated_fields",
                    "to_be_displayed"
                  ]
                }
              ],
              "shell": {
                "badge": "L6560 -> taco_h264UpdateAfterPictureDecode",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          },
          {
            "label": "2/3 ★b084cf2 DPB 位掩码防死锁",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "h264decapi_c:taco_h264UpdateAfterPictureDecode",
            "hl": [
              5593
            ],
            "note": "Commit b084cf2：用 dpb->current_out->taco_dpb_updated_fields 位掩码记录 4 步状态，坏流重入绝不二次入队 MarkTempOutput！",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "status",
                "bound": "2",
                "cols": 2,
                "litIdx": 0,
                "structId": "dpbPicture_t",
                "loc": "software/source/h264high/h264decapi.c:5569",
                "desc": "C 数组 u32 status[2]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 status[2]",
                "elements": [
                  {
                    "label": "[0] top_field ★\nMARK_REF 跳过!",
                    "type": "u32",
                    "val": "SKIP",
                    "populated": true,
                    "lit": true,
                    "structId": "dpbPicture_t"
                  },
                  {
                    "label": "[1] bot_field\nUPDATED",
                    "type": "u32",
                    "val": "0xF",
                    "populated": true
                  }
                ]
              },
              "list": {
                "listName": "dpb_updated_bits",
                "nodes": [
                  "~updated_fields 已置位",
                  "跳过重复 MarkRefPic!"
                ],
                "litIdx": 1
              },
              "structs": [
                {
                  "structId": "dpbPicture_t",
                  "highlightFields": [
                    "taco_dpb_updated_fields",
                    "status[2]",
                    "pic_order_cnt[2]"
                  ],
                  "overrides": {
                    "taco_dpb_updated_fields": "bit2 已置位 (SKIP 防死锁)"
                  }
                }
              ],
              "shell": {
                "badge": "★b084cf2 位掩码拦死锁",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/4 -> anon_inode:dmabuf"
                ]
              }
            }
          },
          {
            "label": "3/3 L6889 回退至 H264DecDecode",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "h264decapi_c:H264DecDecode",
            "hl": [
              1003
            ],
            "note": "taco_H264DecDecode 在 @6889 也可委托标准 H264DecDecode@995。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "dpbPicture_t",
                "arrayName": "dpb->buffer",
                "bound": "16",
                "cols": 2,
                "litIdx": 0,
                "structId": "dpbPicture_t",
                "loc": "software/source/h264high/h264decapi.c:995",
                "desc": "C 数组 dpbPicture_t dpb->buffer[16]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "dpbPicture_t dpb->buffer[16]",
                "elements": [
                  {
                    "label": "[0] RunAsic ★\n硬解中",
                    "type": "dpbPicture_t",
                    "val": "asic",
                    "populated": true,
                    "lit": true,
                    "structId": "dpbPicture_t"
                  },
                  {
                    "label": "[1] ref[0]",
                    "type": "dpbPicture_t",
                    "val": "ref0",
                    "populated": true
                  },
                  {
                    "label": "[2] unused",
                    "type": "dpbPicture_t",
                    "val": "empty",
                    "populated": false
                  },
                  {
                    "label": "[3] unused",
                    "type": "dpbPicture_t",
                    "val": "empty",
                    "populated": false
                  }
                ]
              },
              "list": {
                "listName": "h264_std_path",
                "nodes": [
                  "taco_H264@6889",
                  "H264DecDecode@995"
                ],
                "litIdx": 1
              },
              "structs": [
                {
                  "structId": "dpbPicture_t",
                  "highlightFields": [
                    "mem_idx",
                    "data",
                    "pic_num"
                  ]
                }
              ],
              "shell": {
                "badge": "L6889 -> H264DecDecode",
                "dev": [
                  "/dev/hantrodec [10:dyn0]",
                  "/dev/mem [1:1]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          }
        ]
      },
      "ch_h264_nextpic": {
        "id": "ch_h264_nextpic",
        "title": "H264DecNextPicture (独立取重排输出帧)",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "Codec 框架层调用\n(decapi / taco_pp)",
          "headLabel": "H: decapi / taco_pp\n统一接口分派",
          "summary": "decapi.c@1239 / taco_pp_internal.c@3384,3896 调用 VCDecInit/VCDecDecode，按 codec 指针分派",
          "triggerSteps": [
            "decapi.c / taco_pp_internal.c",
            "调 VCDecInit() 装配函数指针",
            "VCDecDecode@1196 分派具体编解码器"
          ],
          "libs": [
            "decapi / taco_pp",
            "vcdecapi.c\nVCDecInst 虚表",
            "h264decapi / jpegdecapi\n具体硬解实现"
          ],
          "targetLabel": "VCDec*"
        },
        "mounts": [
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: H264DecNextPicture",
            "funcKey": "h264decapi_c:H264DecNextPicture",
            "sub": "从 DPB 取重排完的输出图\n由 VCDecNextPicture 调用"
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 H264DecNextPicture 取 DPB 帧",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "h264decapi_c:H264DecNextPicture",
            "hl": [
              2592
            ],
            "note": "H264DecNextPicture@2592 由 VCDecH264NextPicture@2248 调用，按 POC 序从 dpb->out_buf[] 取出已解锁图像。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "dpbPicture_t",
                "arrayName": "dpb->out_buf",
                "bound": "16",
                "cols": 2,
                "litIdx": 0,
                "structId": "dpbPicture_t",
                "loc": "software/source/h264high/h264decapi.c:2592",
                "desc": "C 数组 dpbPicture_t dpb->out_buf[16]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "dpbPicture_t dpb->out_buf[16]",
                "elements": [
                  {
                    "label": "[0] POC=0 ★\n最小POC出队",
                    "type": "dpbPicture_t",
                    "val": "poc0",
                    "populated": true,
                    "lit": true,
                    "structId": "dpbPicture_t"
                  },
                  {
                    "label": "[1] POC=2\n待显示",
                    "type": "dpbPicture_t",
                    "val": "poc2",
                    "populated": true
                  },
                  {
                    "label": "[2] empty",
                    "type": "dpbPicture_t",
                    "val": "NULL",
                    "populated": false
                  },
                  {
                    "label": "[3] empty",
                    "type": "dpbPicture_t",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "dpbPicture_t",
                  "highlightFields": [
                    "mem_idx",
                    "data",
                    "pic_num",
                    "pic_order_cnt[2]"
                  ]
                }
              ],
              "shell": {
                "badge": "H264DecNextPicture (独立链)",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/4 -> anon_inode:dmabuf"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "jpegdecapi_c",
    "name": "software/source/jpeg/jpegdecapi.c",
    "shortName": "jpegdecapi.c",
    "path": "software/source/jpeg/jpegdecapi.c",
    "prov": "modified",
    "isKernel": false,
    "lang": "C (JPEG SOS 检测与软解回退)",
    "summary": "VCDecJpegDecode@3836 调 JpegDecDecode@1917，其内部 @2018 调 JpegDecGetImageInfo@417；遇 Ns==1 && !YUV400 && JPEG_BASELINE 返回 DEC_FORMAT_NOT_SUPPORTED (commit ad23b90)。",
    "outline": [
      {
        "fn": "JpegDecDecode",
        "line": 1917,
        "chainId": "ch_jpeg_fb",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "JpegDecGetImageInfo",
        "line": 417,
        "chainId": "ch_jpeg_fb",
        "beatIdx": 1,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_jpeg_fb": {
        "id": "ch_jpeg_fb",
        "title": "JpegDecDecode -> JpegDecGetImageInfo(@2018) (commit ad23b90)",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "Codec 框架层调用\n(decapi / taco_pp)",
          "headLabel": "H: decapi / taco_pp\n统一接口分派",
          "summary": "decapi.c@1239 / taco_pp_internal.c@3384,3896 调用 VCDecInit/VCDecDecode，按 codec 指针分派",
          "triggerSteps": [
            "decapi.c / taco_pp_internal.c",
            "调 VCDecInit() 装配函数指针",
            "VCDecDecode@1196 分派具体编解码器"
          ],
          "libs": [
            "decapi / taco_pp",
            "vcdecapi.c\nVCDecInst 虚表",
            "h264decapi / jpegdecapi\n具体硬解实现"
          ],
          "targetLabel": "VCDec*"
        },
        "mounts": [
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: JpegDecDecode",
            "funcKey": "jpegdecapi_c:JpegDecDecode",
            "sub": "caller: VCDecJpegDecode@3836\nL2018 调 GetImageInfo"
          },
          {
            "fn": "B: JpegDecGetImageInfo",
            "funcKey": "jpegdecapi_c:JpegDecGetImageInfo",
            "sub": "L889 Ns==1 非交织彩色\n返回 FORMAT_NOT_SUPPORTED"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L2018 解析SOS头"
          }
        ],
        "beats": [
          {
            "label": "1/2 JpegDecDecode L2018 调 GetImageInfo",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "jpegdecapi_c:JpegDecDecode",
            "hl": [
              2018
            ],
            "note": "Clang AST 实证：是 JpegDecDecode@2018 主动调用 JpegDecGetImageInfo()。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "frame_mem_status",
                "bound": "MAX_BUFFERS",
                "cols": 2,
                "litIdx": 0,
                "structId": "JpegDecoderImpl",
                "loc": "software/source/jpeg/jpegdecapi.c:2018",
                "desc": "C 数组 u32 frame_mem_status[MAX_BUFFERS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 frame_mem_status[MAX_BUFFERS]",
                "elements": [
                  {
                    "label": "[0] SOS 探测 ★\nL2018 GetInfo",
                    "type": "u32",
                    "val": "chk",
                    "populated": true,
                    "lit": true,
                    "structId": "JpegDecoderImpl"
                  },
                  {
                    "label": "[1] unused",
                    "type": "u32",
                    "val": "0",
                    "populated": false
                  },
                  {
                    "label": "[2] unused",
                    "type": "u32",
                    "val": "0",
                    "populated": false
                  },
                  {
                    "label": "[3] unused",
                    "type": "u32",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "JpegDecoderImpl",
                  "highlightFields": [
                    "dec_picture",
                    "stream_mem_input[MAX_STRM_BUFFERS]",
                    "size_luma",
                    "size_chroma"
                  ]
                }
              ],
              "shell": {
                "badge": "L2018 -> JpegDecGetImageInfo()",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          },
          {
            "label": "2/2 Ns=1 彩色基线退回 CPU 不损核",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "jpegdecapi_c:JpegDecGetImageInfo",
            "hl": [
              569
            ],
            "note": "Commit ad23b90 (L889-899)：Ns==1 && !YUV400 && JPEG_BASELINE 返回 DEC_FORMAT_NOT_SUPPORTED，FFmpeg 回退软解且保硬件实例完好。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "stream_mem_status",
                "bound": "MAX_STRM_BUFFERS",
                "cols": 2,
                "litIdx": 0,
                "structId": "JpegDecoderImpl",
                "loc": "software/source/jpeg/jpegdecapi.c:889",
                "desc": "C 数组 u32 stream_mem_status[MAX_STRM_BUFFERS]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 stream_mem_status[MAX_STRM_BUFFERS]",
                "elements": [
                  {
                    "label": "[0] Ns==1 拦 ★\nNOT_SUPPORTED",
                    "type": "u32",
                    "val": "ret=-3",
                    "populated": true,
                    "lit": true,
                    "structId": "JpegDecoderImpl"
                  },
                  {
                    "label": "[1] sw_fallback\n保实例完好",
                    "type": "u32",
                    "val": "ok",
                    "populated": true
                  }
                ]
              },
              "structs": [
                {
                  "structId": "JpegDecoderImpl",
                  "highlightFields": [
                    "dec_picture",
                    "frame_mem_status[MAX_BUFFERS]",
                    "user_alloc_output_buffer[MAX_BUFFERS]"
                  ]
                }
              ],
              "shell": {
                "badge": "★ad23b90 DEC_FORMAT_NOT_SUPPORTED",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "dwl_linux_hw_c",
    "name": "software/linux/dwl/dwl_linux_hw.c",
    "shortName": "dwl_linux_hw.c",
    "path": "software/linux/dwl/dwl_linux_hw.c",
    "prov": "modified",
    "isKernel": false,
    "lang": "C (用户态 DWL · 虽然在 linux/ 目录但编入 libdec24.so!)",
    "summary": "用户态硬件抽象：DWLInit 双开 /dev/hantrodec + /dev/mem mmap 2MB 池；各编解码器调 DWLReserveCmdBuf -> DWLEnableCmdBuf -> DWLWaitCmdBufReady -> DWLReleaseCmdBuf。",
    "outline": [
      {
        "fn": "DWLInit",
        "line": 439,
        "chainId": "ch_dwl_init",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "DWLReserveCmdBuf",
        "line": 1058,
        "chainId": "ch_dwl_cmdbuf",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "DWLEnableCmdBuf",
        "line": 1176,
        "chainId": "ch_dwl_cmdbuf",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "DWLWaitCmdBufReady",
        "line": 1488,
        "chainId": "ch_dwl_cmdbuf",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "DWLReleaseCmdBuf",
        "line": 1565,
        "chainId": "ch_dwl_cmdbuf",
        "beatIdx": 3,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_dwl_init": {
        "id": "ch_dwl_init",
        "title": "DWLInit: open(/dev/hantrodec) + open(/dev/mem) + mmap 2MB VCMD 池",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "各硬件引擎调 DWL\n(PP / H264 / HEVC / JPEG)",
          "headLabel": "H: Codec Engines\n& taco_vdec_chn_api",
          "summary": "userspace libdec24.so 内 DWL 硬件抽象层，由建通道及各编解码器逐帧调用并下发 ioctl",
          "triggerSteps": [
            "create_chn@912 / PP0@3374 调 DWLInit()",
            "PPDecode@368/384/390 / H264 / Jpeg",
            "open(\"/dev/hantrodec\")+open(\"/dev/mem\") mmap",
            "ioctl RESERVE / LINK_RUN / WAIT / RELEASE"
          ],
          "libs": [
            "taco_chn / PP / Codec",
            "dwl_linux_hw.c\n(userspace .so!)",
            "libc SYSCALL\nopen/mmap/ioctl",
            "hantro_dec + /dev/mem\n内核边界"
          ],
          "targetLabel": "DWL*"
        },
        "mounts": [
          "vfs",
          "cdev_map",
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: DWLInit(open+mmap)",
            "funcKey": "dwl_linux_hw_c:DWLInit",
            "sub": "caller: create_chn@912\n双开 hantrodec 与 /dev/mem"
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 DWLInit 双开 + /dev/mem mmap",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "dwl_linux_hw_c:DWLInit",
            "hl": [
              588
            ],
            "note": "/dev/hantrodec 的 hantrodec_fops 无 .mmap！DWLInit@542 先 ioctl(hantrodec, GET_CMDBUF_PARAMETER) 取 phy_cmdbuf_addr，再 open(\"/dev/mem\", O_RDWR) 对 cmdbuf/status 2MB 池 mmap()！",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "mem",
                "minor": "1:1",
                "priv": "mmap_mem",
                "litFile": true,
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "memOpen": true,
                "lit": "mem1",
                "capText": "M10: hantrodec\nM1: /dev/mem mmap"
              },
              "array": {
                "profile": "libdec24",
                "cType": "struct HANTRODWL *",
                "arrayName": "dec_dwl_devices",
                "bound": "DWL_DEVICE_TYPE_MAX",
                "cols": 2,
                "litIdx": 0,
                "structId": "HANTRODWL",
                "loc": "software/linux/dwl/dwl_linux_hw.c:150",
                "desc": "C 数组 struct HANTRODWL * dec_dwl_devices[DWL_DEVICE_TYPE_MAX]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct HANTRODWL * dec_dwl_devices[DWL_DEVICE_TYPE_MAX]",
                "elements": [
                  {
                    "label": "[0] DEC ★\nfd + fd_mem",
                    "type": "struct HANTRODWL *",
                    "val": "vdec0",
                    "populated": true,
                    "lit": true,
                    "structId": "HANTRODWL"
                  },
                  {
                    "label": "[1] PP\nhantrodec_pp",
                    "type": "struct HANTRODWL *",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "HANTRODWL",
                  "highlightFields": [
                    "fd",
                    "fd_mem",
                    "vcmd_used",
                    "vcmd_mem_params"
                  ],
                  "runtimeDeps": {
                    "vcmd_mem_params": {
                      "structId": "cmdbuf_mem_parameter",
                      "badge": "/dev/mem mmap 映射池",
                      "highlightFields": [
                        "virt_cmdbuf_addr",
                        "phy_cmdbuf_addr",
                        "cmdbuf_total_size"
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "DWLInit: /dev/hantrodec + /dev/mem mmap",
                "dev": [
                  "/dev/hantrodec [10:dyn0]",
                  "+ /dev/mem [1:1] (mmap 0x0020_0000)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0",
                  "/sys/class/mem/mem/dev=1:1"
                ],
                "proc": [
                  "+ /proc/self/fd/3 -> /dev/hantrodec",
                  "+ /proc/self/fd/4 -> /dev/mem",
                  "+ /proc/self/maps -> /dev/mem [0x0020_0000]"
                ]
              }
            }
          }
        ]
      },
      "ch_dwl_cmdbuf": {
        "id": "ch_dwl_cmdbuf",
        "title": "Codec引擎驱动: DWLReserve -> DWLEnable -> DWLWait(EINTR) -> DWLRelease",
        "origin": {
          "kind": "userspace_sdk_chain",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "各硬件引擎调 DWL\n(PP / H264 / HEVC / JPEG)",
          "headLabel": "H: Codec Engines\n& taco_vdec_chn_api",
          "summary": "userspace libdec24.so 内 DWL 硬件抽象层，由建通道及各编解码器逐帧调用并下发 ioctl",
          "triggerSteps": [
            "create_chn@912 / PP0@3374 调 DWLInit()",
            "PPDecode@368/384/390 / H264 / Jpeg",
            "open(\"/dev/hantrodec\")+open(\"/dev/mem\") mmap",
            "ioctl RESERVE / LINK_RUN / WAIT / RELEASE"
          ],
          "libs": [
            "taco_chn / PP / Codec",
            "dwl_linux_hw.c\n(userspace .so!)",
            "libc SYSCALL\nopen/mmap/ioctl",
            "hantro_dec + /dev/mem\n内核边界"
          ],
          "targetLabel": "DWL*"
        },
        "mounts": [
          "vfs",
          "cdev_map",
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: DWLReserveCmdBuf",
            "funcKey": "dwl_linux_hw_c:DWLReserveCmdBuf",
            "sub": "ioctl RESERVE_CMDBUF\n领 cmd_buf_id"
          },
          {
            "fn": "B: DWLEnableCmdBuf",
            "funcKey": "dwl_linux_hw_c:DWLEnableCmdBuf",
            "sub": "写 64-bit opcode 进 mmap 池\nioctl LINK_RUN"
          },
          {
            "fn": "C: DWLWaitCmdBufReady",
            "funcKey": "dwl_linux_hw_c:DWLWaitCmdBufReady",
            "sub": "commit 0a8279e\nerrno==EINTR 重试WAIT"
          },
          {
            "fn": "D: DWLReleaseCmdBuf",
            "funcKey": "dwl_linux_hw_c:DWLReleaseCmdBuf",
            "sub": "ioctl RELEASE_CMDBUF\n还槽(护尾不摘最后节点)"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "Codec 填指令后 Enable"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "dispatch",
            "label": "Codec 阻塞等完成"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "dispatch",
            "label": "Codec 读回状态后 Release"
          }
        ],
        "beats": [
          {
            "label": "1/4 DWLReserveCmdBuf 领槽",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "dwl_linux_hw_c:DWLReserveCmdBuf",
            "hl": [
              1072
            ],
            "note": "PPDecode / H264 / Hevc 调用 DWLReserveCmdBuf@1058，下发 HANTRO_VCMD_IOCH_RESERVE_CMDBUF('v',25) 领 8KB 命令槽位。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec",
                "minor": "10:dyn0",
                "priv": "vcmd_mgr",
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10: ioctl('v', 25)\nRESERVE"
              },
              "array": {
                "profile": "libdec24",
                "cType": "u32 *",
                "arrayName": "virt_cmdbuf_addr",
                "bound": "256",
                "cols": 2,
                "litIdx": 0,
                "structId": "cmdbuf_mem_parameter",
                "loc": "software/linux/dwl/dwl_linux_hw.c:1058",
                "desc": "C 数组 u32 * virt_cmdbuf_addr[256]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 * virt_cmdbuf_addr[256]",
                "elements": [
                  {
                    "label": "[0] slot#0 ★\nRESERVE(25)",
                    "type": "u32 *",
                    "val": "8KB",
                    "populated": true,
                    "lit": true
                  },
                  {
                    "label": "[1] slot#1\nfree",
                    "type": "u32 *",
                    "val": "free",
                    "populated": false
                  },
                  {
                    "label": "[2] slot#2\nfree",
                    "type": "u32 *",
                    "val": "free",
                    "populated": false
                  },
                  {
                    "label": "[3] slot#3\nfree",
                    "type": "u32 *",
                    "val": "free",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "cmdbuf_mem_parameter",
                  "highlightFields": [
                    "virt_cmdbuf_addr",
                    "phy_cmdbuf_addr",
                    "cmdbuf_total_size"
                  ]
                }
              ],
              "shell": {
                "badge": "ioctl HANTRO_VCMD_IOCH_RESERVE_CMDBUF",
                "dev": [
                  "/dev/hantrodec [10:dyn0] (ioctl RESERVE)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          },
          {
            "label": "2/4 DWLEnableCmdBuf 填码+入链",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "dwl_linux_hw_c:DWLEnableCmdBuf",
            "hl": [
              1410
            ],
            "note": "DWLEnableCmdBuf@1176 将 WREG/STALL/JMP 写入 /dev/mem mmap 出的 cmdbuf 内存，再 ioctl('v',26) LINK_RUN 通知内核热串接。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec",
                "minor": "10:dyn0",
                "priv": "vcmd_mgr",
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10: ioctl('v', 26)\nLINK_RUN"
              },
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "dwl_shadow_regs",
                "bound": "MAX_ASIC_CORES",
                "cols": 2,
                "litIdx": 0,
                "structId": "HANTRODWL",
                "loc": "software/linux/dwl/dwl_linux_hw.c:1176",
                "desc": "C 数组 u32 dwl_shadow_regs[MAX_ASIC_CORES]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 dwl_shadow_regs[MAX_ASIC_CORES]",
                "elements": [
                  {
                    "label": "[0] core0 ★\nWREG+STALL+JMP",
                    "type": "u32",
                    "val": "LINK_RUN",
                    "populated": true,
                    "lit": true
                  },
                  {
                    "label": "[1] core1\nidle",
                    "type": "u32",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "HANTRODWL",
                  "highlightFields": [
                    "fd",
                    "fd_mem",
                    "link_cmdbuf_counter"
                  ]
                }
              ],
              "shell": {
                "badge": "ioctl HANTRO_VCMD_IOCH_LINK_RUN_CMDBUF",
                "dev": [
                  "/dev/mem [1:1] (WREG+STALL+JMP)",
                  "/dev/hantrodec [10:dyn0] (ioctl LINK_RUN)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/maps -> /dev/mem [0x0020_0000]"
                ]
              }
            }
          },
          {
            "label": "3/4 DWLWaitCmdBufReady ★EINTR 重试",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 2,
            "funcKey": "dwl_linux_hw_c:DWLWaitCmdBufReady",
            "hl": [
              1522
            ],
            "note": "Commit 0a8279e：WAIT_CMDBUF('v',27) 被信号打断 ret<0 && errno==EINTR 时重设 core_info_hw 并 continue。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec",
                "minor": "10:dyn0",
                "priv": "vcmd_mgr",
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10: WAIT(27)+EINTR"
              },
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "virt_status_cmdbuf_addr",
                "bound": "256",
                "cols": 2,
                "litIdx": 0,
                "structId": "cmdbuf_mem_parameter",
                "loc": "software/linux/dwl/dwl_linux_hw.c:1488",
                "desc": "C 数组 u32 virt_status_cmdbuf_addr[256]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 virt_status_cmdbuf_addr[256]",
                "elements": [
                  {
                    "label": "[0] WAIT(27) ★\nEINTR retry",
                    "type": "u32",
                    "val": "EINTR",
                    "populated": true,
                    "lit": true
                  },
                  {
                    "label": "[1] IRQ_DONE\nstatus回写",
                    "type": "u32",
                    "val": "done",
                    "populated": true
                  }
                ]
              },
              "structs": [
                {
                  "structId": "cmdbuf_mem_parameter",
                  "highlightFields": [
                    "virt_status_cmdbuf_addr",
                    "phy_status_cmdbuf_addr",
                    "cmdbuf_total_size"
                  ]
                }
              ],
              "shell": {
                "badge": "DWLWaitCmdBufReady (EINTR retry)",
                "dev": [
                  "/dev/hantrodec [10:dyn0] (WAIT_CMDBUF)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/status (SigPnd -> EINTR retry)",
                  "/proc/interrupts (VCMD IRQ)"
                ]
              }
            }
          },
          {
            "label": "4/4 DWLReleaseCmdBuf 归还槽位",
            "activeNodeIdx": 3,
            "activeEdgeIdx": -1,
            "funcKey": "dwl_linux_hw_c:DWLReleaseCmdBuf",
            "hl": [
              1574
            ],
            "note": "DWLReleaseCmdBuf@1565 执行 RELEASE_CMDBUF('v',28)，内核遵循尾节点保护原则若为最后一个节点则留于 bi_list 末尾。",
            "modelState": {
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec",
                "minor": "10:dyn0",
                "priv": "vcmd_mgr",
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10: ioctl('v', 28)\nRELEASE"
              },
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "core_usage_counts",
                "bound": "MAX_ASIC_CORES",
                "cols": 2,
                "litIdx": 0,
                "structId": "HANTRODWL",
                "loc": "software/linux/dwl/dwl_linux_hw.c:1565",
                "desc": "C 数组 u32 core_usage_counts[MAX_ASIC_CORES]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 core_usage_counts[MAX_ASIC_CORES]",
                "elements": [
                  {
                    "label": "[0] core0 ★\nRELEASE(28)",
                    "type": "u32",
                    "val": "free",
                    "populated": true,
                    "lit": true
                  },
                  {
                    "label": "[1] core1\n0",
                    "type": "u32",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "HANTRODWL",
                  "highlightFields": [
                    "core_usage_counts[MAX_ASIC_CORES]",
                    "vcmd_used"
                  ]
                }
              ],
              "shell": {
                "badge": "ioctl HANTRO_VCMD_IOCH_RELEASE_CMDBUF",
                "dev": [
                  "/dev/hantrodec [10:dyn0] (ioctl RELEASE)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "hantro_dec_c",
    "name": "software/linux/subsys_driver/hantro_dec.c",
    "shortName": "hantro_dec.c",
    "path": "software/linux/subsys_driver/hantro_dec.c",
    "prov": "modified",
    "isKernel": true,
    "lang": "Kernel C (Platform Probe & Misc CharDev)",
    "summary": "ch_drv_probe 由 module_platform_driver(L3422) 触发：get_of_property@2553 -> misc_register@2643 -> ReserveIO@2670 -> AXIFEEnable@2675 -> MMUInit@2692 -> MMUEnable@2697 -> libdec24_umap_init@2728 -> hantrovcmd_init@2769 (注: AFBCBypass 在 #if 0 中; debugfs 受 SUPPORT_DBGFS=n 与 !vcmd 双屏蔽)。",
    "outline": [
      {
        "fn": "hantrodec_probe",
        "line": 2538,
        "chainId": "ch_drv_probe",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "get_of_property",
        "line": 2371,
        "chainId": "ch_drv_probe",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "ReserveIO",
        "line": 3027,
        "chainId": "ch_drv_probe",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "hantrodec_open",
        "line": 2401,
        "chainId": "ch_drv_fops",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "hantrodec_ioctl",
        "line": 1859,
        "chainId": "ch_drv_fops",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "hantrodec_release",
        "line": 2439,
        "chainId": "ch_drv_fops",
        "beatIdx": 2,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_drv_probe": {
        "id": "ch_drv_probe",
        "title": "Platform 总线探针: hantrodec_probe -> get_of_property -> misc_register -> ReserveIO -> AXIFE/MMU -> umap_init",
        "origin": {
          "kind": "kernel_bus_probe",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核触发源\n(Platform Bus)",
          "headLabel": "module_platform_driver\n(vdec_driver · 零App)",
          "summary": "内核 Platform 总线自动探测，无上层用户态 App/.so 参与",
          "triggerSteps": [
            "L3422 module_platform_driver(hantro_dec.c)",
            "platform_driver_register(&vdec_driver)",
            "DTS compatible=\"verisilicon,vcd\" match",
            "really_probe -> hantrodec_probe(pdev)"
          ],
          "libs": [],
          "targetLabel": "hantrodec_probe()"
        },
        "mounts": [
          "devtmpfs_tree",
          "cdev_map",
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: hantrodec_probe",
            "funcKey": "hantro_dec_c:hantrodec_probe",
            "sub": "DTS match 总线调入\nL2643 misc_register"
          },
          {
            "fn": "B: get_of_property",
            "funcKey": "hantro_dec_c:get_of_property",
            "sub": "L2553 读 DTS reg/irq\nof_device_get_match_data"
          },
          {
            "fn": "C: ReserveIO",
            "funcKey": "hantro_dec_c:ReserveIO",
            "sub": "L2670 ioremap 寄存器\nL2675 AXIFE · L2697 MMU"
          },
          {
            "fn": "D: libdec24_umap_init",
            "funcKey": "libdec24_umap_c:libdec24_umap_init",
            "isExternal": true,
            "sub": "L2728 挂 /proc/umap\nL2769 调 hantrovcmd_init"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L2553 读DTS基址/IRQ"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct",
            "label": "L2670 ReserveIO"
          },
          {
            "from": 0,
            "to": 3,
            "kind": "direct",
            "label": "L2728 libdec24_umap_init"
          }
        ],
        "beats": [
          {
            "label": "1/4 probe + get_of_property(L2553)",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "hantro_dec_c:get_of_property",
            "hl": [
              2376
            ],
            "note": "module_platform_driver(vdec_driver)@3422 进入 hantrodec_probe@2538；第一步 L2553 调 get_of_property() 解析 reg/irq，此时尚无 /dev/hantrodec！",
            "modelState": {
              "wood": {
                "stage": "init_empty",
                "rootLabel": "/dev devtmpfs (暂无 hantrodec)"
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "lit": "reserve",
                "capText": "M10: misc_init 占位\nhantrodec 尚未注册"
              },
              "array": {
                "profile": "libdec24",
                "cType": "struct vcmd_config",
                "arrayName": "vcmd_core_array",
                "bound": "MAX_SUBSYS_NUM",
                "cols": 2,
                "litIdx": 0,
                "structId": "SubsysMgr",
                "loc": "software/linux/subsys_driver/hantro_dec.c:2553",
                "desc": "C 数组 struct vcmd_config vcmd_core_array[MAX_SUBSYS_NUM]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct vcmd_config vcmd_core_array[MAX_SUBSYS_NUM]",
                "elements": [
                  {
                    "label": "[0] VCD @ DTS ★\nreg+irq 解析",
                    "type": "struct vcmd_config",
                    "val": "vcd0",
                    "populated": true,
                    "lit": true
                  },
                  {
                    "label": "[1] unused",
                    "type": "struct vcmd_config",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "SubsysMgr",
                  "highlightFields": [
                    "platformdev",
                    "multicorebase[HXDEC_MAX_CORES]",
                    "irq[HXDEC_MAX_CORES]"
                  ]
                }
              ],
              "shell": {
                "badge": "S1: probe -> L2553 get_of_property",
                "dev": [
                  "/dev/mem [1:1]",
                  "/dev/null [1:3]"
                ],
                "sys": [
                  "+ /sys/bus/platform/drivers/verisilicon,vcd",
                  "/sys/firmware/devicetree/base/vcd"
                ],
                "proc": [
                  "/proc/devices -> 10 misc"
                ]
              }
            }
          },
          {
            "label": "2/4 misc_register(L2643) 早于 ReserveIO!",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "hantro_dec_c:hantrodec_probe",
            "hl": [
              2643
            ],
            "note": "真实源码顺序：misc_register(&subsys_mgr.hantrodec_dev)@2643 早于 ReserveIO(2670)、AXIFEEnable(2675)、MMUEnable(2697)、umap(2728) 与 hantrovcmd_init(2769)！",
            "modelState": {
              "wood": {
                "profile": "libdec24",
                "stage": "dev_ready",
                "dirLabel": "misc /dev/hantrodec ★",
                "leafLabel": "/dev/hantrodec [10:dyn0]\n(dentry蓝叶+inode绿果)",
                "nodeName": "hantrodec (10:dyn0)",
                "fruit": true
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10: &hantrodec_fops\n挂入 misc_list"
              },
              "array": {
                "profile": "libdec24",
                "cType": "struct vcmd_config",
                "arrayName": "vcmd_core_array",
                "bound": "MAX_SUBSYS_NUM",
                "cols": 2,
                "litIdx": 0,
                "structId": "miscdevice",
                "loc": "software/linux/subsys_driver/hantro_dec.c:2643",
                "desc": "C 数组 struct vcmd_config vcmd_core_array[MAX_SUBSYS_NUM]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct vcmd_config vcmd_core_array[MAX_SUBSYS_NUM]",
                "elements": [
                  {
                    "label": "[0] misc10 ★\ndyn0 注册先!",
                    "type": "struct vcmd_config",
                    "val": "dyn0",
                    "populated": true,
                    "lit": true
                  },
                  {
                    "label": "[1] unused",
                    "type": "struct vcmd_config",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "miscdevice",
                  "highlightFields": [
                    "minor",
                    "name",
                    "fops",
                    "list"
                  ],
                  "overrides": {
                    "minor": "MISC_DYNAMIC_MINOR (dyn0)",
                    "name": "\"hantrodec\""
                  }
                }
              ],
              "shell": {
                "badge": "L2643 misc_register(&hantrodec_dev)",
                "dev": [
                  "+ /dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "+ /sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "+ /proc/misc -> hantrodec [10:dyn0]"
                ]
              }
            }
          },
          {
            "label": "3/4 ReserveIO(2670) + AXIFE/MMU Enable",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "hantro_dec_c:ReserveIO",
            "hl": [
              3223
            ],
            "note": "L2670 ReserveIO ioremap 寄存器后，在默认 SUPPORT_VCMD_ENABLE_IP=n 编译态下，L2675 AXIFEEnable + L2692 MMUInit + L2697 MMUEnable 直接生效（AFBCBypass 在 #if 0 中未调用）。",
            "modelState": {
              "wood": {
                "profile": "libdec24",
                "stage": "dev_ready",
                "dirLabel": "misc /dev/hantrodec ★",
                "leafLabel": "/dev/hantrodec [10:dyn0]\n(dentry蓝叶+inode绿果)",
                "nodeName": "hantrodec (10:dyn0)",
                "fruit": true
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10: ReserveIO+AXIFE+MMU"
              },
              "array": {
                "profile": "libdec24",
                "cType": "volatile u8 *",
                "arrayName": "hwregs",
                "bound": "HXDEC_MAX_CORES",
                "cols": 2,
                "litIdx": 0,
                "structId": "hantrodec_t",
                "loc": "software/linux/subsys_driver/hantro_dec.c:2670",
                "desc": "C 数组 volatile u8 * hwregs[HXDEC_MAX_CORES]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "volatile u8 * hwregs[HXDEC_MAX_CORES]",
                "elements": [
                  {
                    "label": "[0] ioremap ★\n0xc600_0000",
                    "type": "volatile u8 *",
                    "val": "mapped",
                    "populated": true,
                    "lit": true,
                    "structId": "hantrodec_t"
                  },
                  {
                    "label": "[1] NULL",
                    "type": "volatile u8 *",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "hantrodec_t",
                  "highlightFields": [
                    "iosize[HXDEC_MAX_CORES]",
                    "volatile u8 *hwregs[HXDEC_MAX_CORES][HW_CORE_MAX]",
                    "int hw_id[HXDEC_MAX_CORES][HW_CORE_MAX]"
                  ]
                }
              ],
              "shell": {
                "badge": "L2670 ReserveIO + AXIFE/MMU",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/bus/platform/devices/c600_0000.vcd/"
                ],
                "proc": [
                  "+ /proc/iomem -> 0xc600_0000 verisilicon,vcd"
                ]
              }
            }
          },
          {
            "label": "4/4 umap_init(L2728) -> hantrovcmd_init(L2769)",
            "activeNodeIdx": 3,
            "activeEdgeIdx": 2,
            "funcKey": "libdec24_umap_c:libdec24_umap_init",
            "hl": [
              119
            ],
            "note": "L2699 debugfs_create_dir(\"VCDEC\") 受 SUPPORT_DBGFS=n 与 !vcmd 双重屏蔽；L2728 调 libdec24_umap_init 创建 /proc/umap/vdec；L2769 调 hantrovcmd_init！",
            "modelState": {
              "wood": {
                "profile": "libdec24",
                "stage": "dev_ready",
                "dirLabel": "misc /dev/hantrodec ★",
                "leafLabel": "/dev/hantrodec [10:dyn0]\n(dentry蓝叶+inode绿果)",
                "nodeName": "hantrodec (10:dyn0)",
                "fruit": true
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10: +VCMD+UMAP 就绪"
              },
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "cfg",
                "bound": "HXDEC_MAX_CORES",
                "cols": 2,
                "litIdx": 0,
                "structId": "SubsysMgr",
                "loc": "software/linux/subsys_driver/hantro_dec.c:2728",
                "desc": "C 数组 u32 cfg[HXDEC_MAX_CORES]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 cfg[HXDEC_MAX_CORES]",
                "elements": [
                  {
                    "label": "[0] VCD+VCMD ★\nProbe 全就绪",
                    "type": "u32",
                    "val": "READY",
                    "populated": true,
                    "lit": true,
                    "structId": "SubsysMgr"
                  },
                  {
                    "label": "[1] unused",
                    "type": "u32",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "SubsysMgr",
                  "highlightFields": [
                    "vpu_subsys[MAX_SUBSYS_NUM]",
                    "irq[HXDEC_MAX_CORES]"
                  ]
                }
              ],
              "shell": {
                "badge": "L2728 umap_init + L2769 vcmd_init",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0",
                  "/sys/kernel/debug/ (无 VCDEC)"
                ],
                "proc": [
                  "+ /proc/umap/vdec/decode/frame_rate",
                  "+ /proc/umap/vdec/decode/frame_timing",
                  "+ /proc/interrupts (VCMD IRQ)"
                ]
              }
            }
          }
        ]
      },
      "ch_drv_fops": {
        "id": "ch_drv_fops",
        "title": "file_operations 系统调用面: open -> unlocked_ioctl -> release",
        "origin": {
          "kind": "userspace_to_kernel",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "用户态 SYSCALL 来源\n(DWL → hantrodec_fops)",
          "headLabel": "H: taco-ffmpeg\ntamediacodec_dec",
          "summary": "用户态 DWLInit/CmdBuf 通过 open/ioctl/close 经 &hantrodec_fops 进入内核",
          "triggerSteps": [
            "App/FFmpeg 调 taco_vdec_create",
            "libdec24.so -> DWLInit()",
            "libc open/ioctl(\"/dev/hantrodec\")"
          ],
          "libs": [
            "taco-ffmpeg",
            "libdec24.so\nDWL_hw",
            "libc.so.6\nSYSCALL"
          ],
          "targetLabel": "&hantrodec_fops (.open/.ioctl/.release)"
        },
        "mounts": [
          "devtmpfs_tree",
          "vfs",
          "cdev_map",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: hantrodec_open",
            "funcKey": "hantro_dec_c:hantrodec_open",
            "sub": "hantrodec_fops.open\nprivate_data=vcmd_mgr"
          },
          {
            "fn": "B: hantrodec_ioctl",
            "funcKey": "hantro_dec_c:hantrodec_ioctl",
            "sub": "L2357 MMU / L2359 VCMD\nhantrovcmd_ioctl 路由"
          },
          {
            "fn": "C: hantrodec_release",
            "funcKey": "hantro_dec_c:hantrodec_release",
            "sub": "hantrodec_fops.release\nhantrovcmd_release 摘残链"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "dispatch",
            "label": "同一 fd.f_op 触发 unlocked_ioctl"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "return",
            "label": "close/kill 时触发 .release"
          }
        ],
        "beats": [
          {
            "label": "1/3 open(): 两次 replace_fops",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "hantro_dec_c:hantrodec_open",
            "hl": [
              2406
            ],
            "note": "DWLInit open(\"/dev/hantrodec\")：chrdev_open -> misc_open replace_fops(&hantrodec_fops)，最终 hantrodec_open@2401 置 private_data=vcmd_mgr 并调 hantrovcmd_open。",
            "modelState": {
              "wood": {
                "profile": "libdec24",
                "stage": "fops_swapped",
                "dirLabel": "misc /dev/hantrodec ★",
                "leafLabel": "/dev/hantrodec [10:dyn0]\n(dentry蓝叶+inode绿果)",
                "nodeName": "hantrodec (10:dyn0)",
                "fruit": true
              },
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec",
                "minor": "10:dyn0",
                "priv": "vcmd_mgr",
                "litFile": true,
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10: misc_open->hantrodec_fops"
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
                    "f_op": "&hantrodec_fops",
                    "private_data": "vcmd_mgr"
                  }
                }
              ],
              "shell": {
                "badge": "hantrodec_open()@L2401",
                "dev": [
                  "/dev/hantrodec [10:dyn0] (open)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "+ /proc/self/fd/3 -> /dev/hantrodec (vcmd_mgr)"
                ]
              }
            }
          },
          {
            "label": "2/3 ioctl(): magic('v') 路由到 VCMD / MMU",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "hantro_dec_c:hantrodec_ioctl",
            "hl": [
              2360
            ],
            "note": "hantrodec_ioctl@1859 检查 _IOC_TYPE(cmd)==HANTRO_IOC_MMU(L2347->MMUIoctl) 或 HANTRO_VCMD_IOC_MAGIC(L2359->hantrovcmd_ioctl)。",
            "modelState": {
              "wood": {
                "profile": "libdec24",
                "stage": "fops_swapped",
                "dirLabel": "misc /dev/hantrodec ★",
                "leafLabel": "/dev/hantrodec [10:dyn0]\n(dentry蓝叶+inode绿果)",
                "nodeName": "hantrodec",
                "fruit": true
              },
              "vfs": {
                "stage": "fops_swapped",
                "focusRow": "hantrodec",
                "minor": "10:dyn0",
                "priv": "vcmd_mgr",
                "litFile": true,
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "file->f_op->unlocked_ioctl"
              },
              "structs": [
                {
                  "structId": "file",
                  "highlightFields": [
                    "f_op",
                    "private_data"
                  ],
                  "overrides": {
                    "f_op": "unlocked_ioctl -> VCMD/MMU"
                  }
                }
              ],
              "shell": {
                "badge": "hantrodec_ioctl() -> hantrovcmd_ioctl / MMUIoctl",
                "dev": [
                  "/dev/hantrodec [10:dyn0] (unlocked_ioctl)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec (vcmd_mgr)"
                ]
              }
            }
          },
          {
            "label": "3/3 release(): 进程退出自动清残链",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "hantro_dec_c:hantrodec_release",
            "hl": [
              2449
            ],
            "note": "进程 close 或崩溃被内核回收 fd 触发 hantrodec_release@2439，于 L2449 调 hantrovcmd_release() 并重接 JMP 防死锁。",
            "modelState": {
              "wood": {
                "profile": "libdec24",
                "stage": "fops_swapped",
                "dirLabel": "misc /dev/hantrodec ★",
                "leafLabel": "/dev/hantrodec [10:dyn0]\n(dentry蓝叶+inode绿果)",
                "nodeName": "hantrodec",
                "fruit": true
              },
              "vfs": {
                "stage": "dev_ready",
                "focusRow": "hantrodec",
                "minor": "10:dyn0",
                "rows": [
                  {
                    "key": "hantrodec",
                    "path": "/dev/hantrodec",
                    "rdev": "10:dyn0",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": true
                  },
                  {
                    "key": "hantrodec_pp",
                    "path": "/dev/hantrodec\n_pp",
                    "rdev": "10:dyn1",
                    "fopsLabel": "&hantrodec_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "mem",
                    "path": "/dev/mem\n(VCMD 2MB)",
                    "rdev": "1:1",
                    "fopsLabel": "&memory_fops",
                    "present": true,
                    "active": false
                  },
                  {
                    "key": "vcd_misc",
                    "path": "/proc/umap/vdec",
                    "rdev": "procfs",
                    "present": true,
                    "active": false,
                    "isMisc": true,
                    "swapFops": "&umap_ops"
                  }
                ]
              },
              "cdev": {
                "profile": "libdec24",
                "mode": "misc10",
                "pillarCount": 2,
                "lit": "misc10",
                "capText": "M10: fd 释放完成"
              },
              "structs": [
                {
                  "structId": "inode",
                  "highlightFields": [
                    "i_rdev",
                    "i_fop",
                    "i_cdev"
                  ],
                  "overrides": {
                    "i_rdev": "10:dyn0",
                    "i_fop": "&hantrodec_fops (.release)"
                  }
                }
              ],
              "shell": {
                "badge": "hantrodec_release() -> L2449",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "- /proc/self/fd/3"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "hantro_vcmd_c",
    "name": "software/linux/subsys_driver/hantro_vcmd.c",
    "shortName": "hantro_vcmd.c",
    "path": "software/linux/subsys_driver/hantro_vcmd.c",
    "prov": "modified",
    "isKernel": true,
    "lang": "Kernel C (VCMD 3×2MB 池 · IOCTL 调度 · 硬中断)",
    "summary": "分 3 条起源链：① hantrovcmd_init->vcmd_init 独立 3×2MB dma_alloc_coherent + MMUKernelMemNodeMap ② hantrovcmd_ioctl ③ hantrovcmd_isr (ConfigAXIFE_MMU_BYVCMD 仅当 HANTROVCMD_ENABLE_IP_SUPPORT 启用)。",
    "outline": [
      {
        "fn": "hantrovcmd_init",
        "line": 4382,
        "chainId": "ch_vcmd_init",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "vcmd_init",
        "line": 3407,
        "chainId": "ch_vcmd_init",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "hantrovcmd_ioctl",
        "line": 2461,
        "chainId": "ch_vcmd_ioctl",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "reserve_cmdbuf",
        "line": 1731,
        "chainId": "ch_vcmd_ioctl",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "link_and_run_cmdbuf",
        "line": 1970,
        "chainId": "ch_vcmd_ioctl",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "vcmd_link_cmdbuf",
        "line": 3688,
        "chainId": "ch_vcmd_ioctl",
        "beatIdx": 3,
        "kind": "chain"
      },
      {
        "fn": "release_cmdbuf",
        "line": 1841,
        "chainId": "ch_vcmd_ioctl",
        "beatIdx": 4,
        "kind": "chain"
      },
      {
        "fn": "hantrovcmd_isr",
        "line": 4881,
        "chainId": "ch_vcmd_irq",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "vcmd_start",
        "line": 3958,
        "chainId": "ch_vcmd_irq",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "ConfigAXIFE_MMU_BYVCMD",
        "line": 3860,
        "chainId": "ch_vcmd_irq",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "wait_cmdbuf_ready",
        "line": 2301,
        "chainId": "ch_vcmd_irq",
        "beatIdx": 3,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_vcmd_init": {
        "id": "ch_vcmd_init",
        "title": "内核探针: hantrovcmd_init -> vcmd_init (3×2MB DMA+MMU) -> init_bi_list (零 App)",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核同模调用\n(hantro_dec.c)",
          "headLabel": "H: hantro_dec.c\nhantrodec_probe",
          "summary": "hantrodec_probe@L2769 直接调用，纯内核探测路径，无上层 App",
          "triggerSteps": [
            "module_platform_driver(hantro_dec.c:3422)",
            "hantrodec_probe(pdev) @ L2769",
            "hantrovcmd_init() -> vcmd_init@L4409",
            "init_bi_list@L4432 + request_irq@L4556"
          ],
          "libs": [],
          "targetLabel": "hantrovcmd_init()"
        },
        "mounts": [
          "genpool",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: hantrovcmd_init",
            "funcKey": "hantro_vcmd_c:hantrovcmd_init",
            "sub": "caller: probe@2769\nL4409 vcmd_init · L4432 list"
          },
          {
            "fn": "B: vcmd_init",
            "funcKey": "hantro_vcmd_c:vcmd_init",
            "sub": "L3599..3674\n3×2MB dma_alloc_coherent"
          },
          {
            "fn": "C: init_bi_list",
            "funcKey": "bidirect_list_c:init_bi_list",
            "isExternal": true,
            "sub": "L4432 初始化空链表\nL4556 request_irq(isr)"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L4409 分配 3×2MB 池"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct",
            "label": "L4432 init_bi_list(&dev->list_manager)"
          }
        ],
        "beats": [
          {
            "label": "1/3 hantrovcmd_init 创建管理器",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "hantro_vcmd_c:hantrovcmd_init",
            "hl": [
              4382
            ],
            "note": "纯内核路径（零 App）：hantrodec_probe@2769 调 hantrovcmd_init@4382，vmalloc vcmd_mgr 并于 L4409 进入 vcmd_init()。",
            "modelState": {
              "genpool": {
                "mode": "dma_pools",
                "profile": "libdec24",
                "noGenPool": true,
                "lit": false,
                "pageKB": 4,
                "order": 12,
                "windowLabel": "3×2MB dma_alloc_coherent + MMU IOVA",
                "hdrLabel": "VCMD 3×2MB DMA Pools + MMU IOVA 物理内存栈",
                "hdrTitle": "① VCMD 3×2MB 独立 DMA 池 (dma_alloc_coherent)",
                "hdrSub": "页粒度 4 KB (0x1000) · 每段 0x0020_0000 [2 MB] = 512 页 · VA ≠ Bus ≠ IOVA",
                "desc": "hantro_vcmd.c:3599-3674 分三次调用 dma_alloc_coherent(..., 0x0020_0000 [2 MB], GFP_KERNEL | __GFP_DMA32) 分配 cmdbuf/status/reg 三段物理缓冲；段间物理地址不保证连续，经 MMUKernelMemNodeMap(&addr) 建立 4KB STLB 映射到 IOVA。",
                "loc": "software/linux/subsys_driver/hantro_vcmd.c:3599-3674",
                "rulePills": [
                  {
                    "cls": "p",
                    "text": "3×dma_alloc_coherent(2MB)",
                    "title": "hantro_vcmd.c:3599-3674 分别分配 cmdbuf/status/registers 各 2 MB"
                  },
                  {
                    "cls": "c",
                    "text": "段间物理不连续(带Gap)",
                    "title": "三段各自从 DMA/CMA 分配，互不保证物理相邻"
                  },
                  {
                    "cls": "s",
                    "text": "MMUKernelMemNodeMap→IOVA",
                    "title": "hantro_mmu.c:1679 按 4KB 页写入 STLB 返回 mmu_bus_address"
                  },
                  {
                    "cls": "o",
                    "text": "CPU VA ≠ Bus ≠ IOVA",
                    "title": "virtual_address 供内核访问，/dev/mem 映射 dma_addr_t，硬件查 mmu_bus_address"
                  }
                ],
                "chunks": [
                  {
                    "name": "vcmd_buf_mem_pool",
                    "sizeLabel": "2 MB",
                    "pageKB": 4,
                    "totalBits": 512,
                    "totalCells": 16,
                    "cols": 8,
                    "addr": "<runtime dma_addr_t #0>",
                    "addrShort": "256×8KB槽",
                    "availLabel": "0x0020_0000 [2 MB]",
                    "linkTitle": "独立 dma_alloc_coherent #0 -> #1 (物理不保证连续)",
                    "active": true,
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 3,
                        "label": "槽0..2 占用"
                      }
                    ]
                  },
                  {
                    "name": "vcmd_status_buf_pool",
                    "sizeLabel": "2 MB",
                    "pageKB": 4,
                    "totalBits": 512,
                    "totalCells": 16,
                    "cols": 8,
                    "addr": "<runtime dma_addr_t #1>",
                    "addrShort": "status 回填区",
                    "availLabel": "0x0020_0000 [2 MB]",
                    "linkTitle": "独立 dma_alloc_coherent #1 -> #2 (物理不保证连续)",
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 2,
                        "label": "status 槽"
                      }
                    ]
                  },
                  {
                    "name": "vcmd_registers_pool",
                    "sizeLabel": "2 MB",
                    "pageKB": 4,
                    "totalBits": 512,
                    "totalCells": 16,
                    "cols": 8,
                    "addr": "<runtime dma_addr_t #2>",
                    "addrShort": "寄存器镜像",
                    "availLabel": "0x0020_0000 [2 MB]",
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 1,
                        "label": "swreg 快照"
                      }
                    ]
                  }
                ],
                "memStack": [
                  {
                    "edge": "top",
                    "range": "MMIO 0xc600_0000 .. <iomem end>",
                    "size": "Reg Base",
                    "desc": "DTS reg ioremap 空间 (非 DMA 内存)",
                    "pill": "🔵 MMIO"
                  },
                  {
                    "edge": "mid",
                    "range": "<runtime dma_addr_t #2> + [0..0x0020_0000)",
                    "size": "2 MB (512×4KB)",
                    "desc": "vcmd_registers_mem_pool -> IOVA <mmu_bus#2>",
                    "pill": "🟢 ALLOCATED"
                  },
                  {
                    "edge": "mid",
                    "range": "<discontinuous gap>",
                    "size": "未知物理跨距",
                    "desc": "dma_alloc_coherent #1 与 #2 独立分配不保证连续",
                    "pill": "🔴 UNMAPPED GAP"
                  },
                  {
                    "edge": "mid",
                    "range": "<runtime dma_addr_t #1> + [0..0x0020_0000)",
                    "size": "2 MB (512×4KB)",
                    "desc": "vcmd_status_buf_mem_pool -> IOVA <mmu_bus#1>",
                    "pill": "🟢 ALLOCATED"
                  },
                  {
                    "edge": "mid",
                    "range": "<discontinuous gap>",
                    "size": "未知物理跨距",
                    "desc": "dma_alloc_coherent #0 与 #1 独立分配不保证连续",
                    "pill": "🔴 UNMAPPED GAP"
                  },
                  {
                    "edge": "bot",
                    "range": "<runtime dma_addr_t #0> + [0..0x0020_0000)",
                    "size": "2 MB (512×4KB)",
                    "desc": "vcmd_buf_mem_pool -> 直连 bus_address",
                    "pill": "🟡 DMA32 BUS"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "hantrovcmd_dev",
                  "highlightFields": [
                    "core_id",
                    "vcmd_reg_mem_bus_address",
                    "mmu_vcmd_reg_mem_bus_address",
                    "list_manager"
                  ],
                  "runtimeDeps": {
                    "list_manager": {
                      "structId": "bi_list",
                      "badge": "head/tail 待初始化",
                      "highlightFields": [
                        "head",
                        "tail"
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "probe@2769 -> hantrovcmd_init",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/bus/platform/drivers/verisilicon,vcd/"
                ],
                "proc": [
                  "/proc/iomem -> 0xc600_0000 verisilicon,vcd"
                ]
              }
            }
          },
          {
            "label": "2/3 ★vcmd_init 3×2MB dma_alloc_coherent + MMU",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "hantro_vcmd_c:vcmd_init",
            "hl": [
              3495
            ],
            "note": "vcmd_init@3599-3674 三次独立调 dma_alloc_coherent(..., 0x0020_0000 [2 MB])（互不保证物理连续），再调 MMUKernelMemNodeMap(&addr) 得 IOVA。",
            "modelState": {
              "genpool": {
                "mode": "dma_pools",
                "profile": "libdec24",
                "noGenPool": true,
                "lit": true,
                "pageKB": 4,
                "order": 12,
                "windowLabel": "3×2MB dma_alloc_coherent + MMU IOVA",
                "hdrLabel": "VCMD 3×2MB DMA Pools + MMU IOVA 物理内存栈",
                "hdrTitle": "① VCMD 3×2MB 独立 DMA 池 (dma_alloc_coherent)",
                "hdrSub": "页粒度 4 KB (0x1000) · 每段 0x0020_0000 [2 MB] = 512 页 · VA ≠ Bus ≠ IOVA",
                "desc": "hantro_vcmd.c:3599-3674 分三次调用 dma_alloc_coherent(..., 0x0020_0000 [2 MB], GFP_KERNEL | __GFP_DMA32) 分配 cmdbuf/status/reg 三段物理缓冲；段间物理地址不保证连续，经 MMUKernelMemNodeMap(&addr) 建立 4KB STLB 映射到 IOVA。",
                "loc": "software/linux/subsys_driver/hantro_vcmd.c:3599-3674",
                "rulePills": [
                  {
                    "cls": "p",
                    "text": "3×dma_alloc_coherent(2MB)",
                    "title": "hantro_vcmd.c:3599-3674 分别分配 cmdbuf/status/registers 各 2 MB"
                  },
                  {
                    "cls": "c",
                    "text": "段间物理不连续(带Gap)",
                    "title": "三段各自从 DMA/CMA 分配，互不保证物理相邻"
                  },
                  {
                    "cls": "s",
                    "text": "MMUKernelMemNodeMap→IOVA",
                    "title": "hantro_mmu.c:1679 按 4KB 页写入 STLB 返回 mmu_bus_address"
                  },
                  {
                    "cls": "o",
                    "text": "CPU VA ≠ Bus ≠ IOVA",
                    "title": "virtual_address 供内核访问，/dev/mem 映射 dma_addr_t，硬件查 mmu_bus_address"
                  }
                ],
                "chunks": [
                  {
                    "name": "vcmd_buf_mem_pool",
                    "sizeLabel": "2 MB",
                    "pageKB": 4,
                    "totalBits": 512,
                    "totalCells": 16,
                    "cols": 8,
                    "addr": "<runtime dma_addr_t #0>",
                    "addrShort": "256×8KB槽",
                    "availLabel": "0x0020_0000 [2 MB]",
                    "linkTitle": "独立 dma_alloc_coherent #0 -> #1 (物理不保证连续)",
                    "active": true,
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 3,
                        "label": "槽0..2 占用"
                      }
                    ]
                  },
                  {
                    "name": "vcmd_status_buf_pool",
                    "sizeLabel": "2 MB",
                    "pageKB": 4,
                    "totalBits": 512,
                    "totalCells": 16,
                    "cols": 8,
                    "addr": "<runtime dma_addr_t #1>",
                    "addrShort": "status 回填区",
                    "availLabel": "0x0020_0000 [2 MB]",
                    "linkTitle": "独立 dma_alloc_coherent #1 -> #2 (物理不保证连续)",
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 2,
                        "label": "status 槽"
                      }
                    ]
                  },
                  {
                    "name": "vcmd_registers_pool",
                    "sizeLabel": "2 MB",
                    "pageKB": 4,
                    "totalBits": 512,
                    "totalCells": 16,
                    "cols": 8,
                    "addr": "<runtime dma_addr_t #2>",
                    "addrShort": "寄存器镜像",
                    "availLabel": "0x0020_0000 [2 MB]",
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 1,
                        "label": "swreg 快照"
                      }
                    ]
                  }
                ],
                "memStack": [
                  {
                    "edge": "top",
                    "range": "MMIO 0xc600_0000 .. <iomem end>",
                    "size": "Reg Base",
                    "desc": "DTS reg ioremap 空间 (非 DMA 内存)",
                    "pill": "🔵 MMIO"
                  },
                  {
                    "edge": "mid",
                    "range": "<runtime dma_addr_t #2> + [0..0x0020_0000)",
                    "size": "2 MB (512×4KB)",
                    "desc": "vcmd_registers_mem_pool -> IOVA <mmu_bus#2>",
                    "pill": "🟢 ALLOCATED"
                  },
                  {
                    "edge": "mid",
                    "range": "<discontinuous gap>",
                    "size": "未知物理跨距",
                    "desc": "dma_alloc_coherent #1 与 #2 独立分配不保证连续",
                    "pill": "🔴 UNMAPPED GAP"
                  },
                  {
                    "edge": "mid",
                    "range": "<runtime dma_addr_t #1> + [0..0x0020_0000)",
                    "size": "2 MB (512×4KB)",
                    "desc": "vcmd_status_buf_mem_pool -> IOVA <mmu_bus#1>",
                    "pill": "🟢 ALLOCATED"
                  },
                  {
                    "edge": "mid",
                    "range": "<discontinuous gap>",
                    "size": "未知物理跨距",
                    "desc": "dma_alloc_coherent #0 与 #1 独立分配不保证连续",
                    "pill": "🔴 UNMAPPED GAP"
                  },
                  {
                    "edge": "bot",
                    "range": "<runtime dma_addr_t #0> + [0..0x0020_0000)",
                    "size": "2 MB (512×4KB)",
                    "desc": "vcmd_buf_mem_pool -> MMUKernelMemNodeMap IOVA <mmu_bus#0>",
                    "pill": "🟡 MAPPED→IOVA"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "hantrovcmd_dev",
                  "highlightFields": [
                    "vcmd_reg_mem_virtual_address",
                    "vcmd_reg_mem_bus_address",
                    "mmu_vcmd_reg_mem_bus_address",
                    "vcmd_reg_mem_size"
                  ],
                  "overrides": {
                    "vcmd_reg_mem_size": "0x0020_0000 [2 MB]",
                    "vcmd_reg_mem_bus_address": "<runtime dma_addr_t #2>",
                    "mmu_vcmd_reg_mem_bus_address": "<MMUKernelMemNodeMap IOVA>"
                  },
                  "runtimeDeps": {
                    "mmu_vcmd_reg_mem_bus_address": {
                      "structId": "kernel_addr_desc",
                      "badge": "MMU Map IOVA参数",
                      "highlightFields": [
                        "bus_address",
                        "mmu_bus_address",
                        "size"
                      ],
                      "overrides": {
                        "size": "0x0020_0000 [2 MB]"
                      }
                    }
                  }
                }
              ],
              "shell": {
                "badge": "vcmd_init 3×2MB DMA + MMUKernelMemNodeMap",
                "dev": [
                  "/dev/hantrodec [10:dyn0]",
                  "/dev/mem [1:1] (待 mmap 3×2MB 池)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/iomem -> 0xc600_0000 verisilicon,vcd",
                  "/proc/umap/vdec/decode/frame_rate"
                ]
              }
            }
          },
          {
            "label": "3/3 L4432 init_bi_list + L4556 request_irq",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "bidirect_list_c:init_bi_list",
            "hl": [
              104,
              105,
              106,
              107
            ],
            "note": "L4432 调 init_bi_list(&dev->list_manager) 将 head/tail 置 NULL；L4556 调用 request_irq 注册 hantrovcmd_isr。",
            "modelState": {
              "genpool": {
                "mode": "dma_pools",
                "profile": "libdec24",
                "noGenPool": true,
                "lit": true,
                "pageKB": 4,
                "order": 12,
                "windowLabel": "3×2MB dma_alloc_coherent + MMU IOVA",
                "hdrLabel": "VCMD 3×2MB DMA Pools + MMU IOVA 物理内存栈",
                "hdrTitle": "① VCMD 3×2MB 独立 DMA 池 (dma_alloc_coherent)",
                "hdrSub": "页粒度 4 KB (0x1000) · 每段 0x0020_0000 [2 MB] = 512 页 · VA ≠ Bus ≠ IOVA",
                "desc": "hantro_vcmd.c:3599-3674 分三次调用 dma_alloc_coherent(..., 0x0020_0000 [2 MB], GFP_KERNEL | __GFP_DMA32) 分配 cmdbuf/status/reg 三段物理缓冲；段间物理地址不保证连续，经 MMUKernelMemNodeMap(&addr) 建立 4KB STLB 映射到 IOVA。",
                "loc": "software/linux/subsys_driver/hantro_vcmd.c:3599-3674",
                "rulePills": [
                  {
                    "cls": "p",
                    "text": "3×dma_alloc_coherent(2MB)",
                    "title": "hantro_vcmd.c:3599-3674 分别分配 cmdbuf/status/registers 各 2 MB"
                  },
                  {
                    "cls": "c",
                    "text": "段间物理不连续(带Gap)",
                    "title": "三段各自从 DMA/CMA 分配，互不保证物理相邻"
                  },
                  {
                    "cls": "s",
                    "text": "MMUKernelMemNodeMap→IOVA",
                    "title": "hantro_mmu.c:1679 按 4KB 页写入 STLB 返回 mmu_bus_address"
                  },
                  {
                    "cls": "o",
                    "text": "CPU VA ≠ Bus ≠ IOVA",
                    "title": "virtual_address 供内核访问，/dev/mem 映射 dma_addr_t，硬件查 mmu_bus_address"
                  }
                ],
                "chunks": [
                  {
                    "name": "vcmd_buf_mem_pool",
                    "sizeLabel": "2 MB",
                    "pageKB": 4,
                    "totalBits": 512,
                    "totalCells": 16,
                    "cols": 8,
                    "addr": "<runtime dma_addr_t #0>",
                    "addrShort": "256×8KB槽",
                    "availLabel": "0x0020_0000 [2 MB]",
                    "linkTitle": "独立 dma_alloc_coherent #0 -> #1 (物理不保证连续)",
                    "active": true,
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 3,
                        "label": "槽0..2 占用"
                      }
                    ]
                  },
                  {
                    "name": "vcmd_status_buf_pool",
                    "sizeLabel": "2 MB",
                    "pageKB": 4,
                    "totalBits": 512,
                    "totalCells": 16,
                    "cols": 8,
                    "addr": "<runtime dma_addr_t #1>",
                    "addrShort": "status 回填区",
                    "availLabel": "0x0020_0000 [2 MB]",
                    "linkTitle": "独立 dma_alloc_coherent #1 -> #2 (物理不保证连续)",
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 2,
                        "label": "status 槽"
                      }
                    ]
                  },
                  {
                    "name": "vcmd_registers_pool",
                    "sizeLabel": "2 MB",
                    "pageKB": 4,
                    "totalBits": 512,
                    "totalCells": 16,
                    "cols": 8,
                    "addr": "<runtime dma_addr_t #2>",
                    "addrShort": "寄存器镜像",
                    "availLabel": "0x0020_0000 [2 MB]",
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 1,
                        "label": "swreg 快照"
                      }
                    ]
                  }
                ],
                "memStack": [
                  {
                    "edge": "top",
                    "range": "MMIO 0xc600_0000 .. <iomem end>",
                    "size": "Reg Base",
                    "desc": "DTS reg ioremap 空间 (非 DMA 内存)",
                    "pill": "🔵 MMIO"
                  },
                  {
                    "edge": "mid",
                    "range": "<runtime dma_addr_t #2> + [0..0x0020_0000)",
                    "size": "2 MB (512×4KB)",
                    "desc": "vcmd_registers_mem_pool -> IOVA <mmu_bus#2>",
                    "pill": "🟢 ALLOCATED"
                  },
                  {
                    "edge": "mid",
                    "range": "<discontinuous gap>",
                    "size": "未知物理跨距",
                    "desc": "dma_alloc_coherent #1 与 #2 独立分配不保证连续",
                    "pill": "🔴 UNMAPPED GAP"
                  },
                  {
                    "edge": "mid",
                    "range": "<runtime dma_addr_t #1> + [0..0x0020_0000)",
                    "size": "2 MB (512×4KB)",
                    "desc": "vcmd_status_buf_mem_pool -> IOVA <mmu_bus#1>",
                    "pill": "🟢 ALLOCATED"
                  },
                  {
                    "edge": "mid",
                    "range": "<discontinuous gap>",
                    "size": "未知物理跨距",
                    "desc": "dma_alloc_coherent #0 与 #1 独立分配不保证连续",
                    "pill": "🔴 UNMAPPED GAP"
                  },
                  {
                    "edge": "bot",
                    "range": "<runtime dma_addr_t #0> + [0..0x0020_0000)",
                    "size": "2 MB (512×4KB)",
                    "desc": "vcmd_buf_mem_pool -> MMUKernelMemNodeMap IOVA <mmu_bus#0>",
                    "pill": "🟡 MAPPED→IOVA"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "bi_list",
                  "highlightFields": [
                    "head",
                    "tail"
                  ],
                  "overrides": {
                    "head": "NULL (IDLE)",
                    "tail": "NULL (IDLE)"
                  }
                }
              ],
              "shell": {
                "badge": "L4432 init_bi_list + L4556 request_irq",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "+ /proc/interrupts (irq=136 hantrovcmd)"
                ]
              }
            }
          }
        ]
      },
      "ch_vcmd_ioctl": {
        "id": "ch_vcmd_ioctl",
        "title": "IOCTL 调度: hantrovcmd_ioctl -> reserve_cmdbuf / link_and_run_cmdbuf -> vcmd_link_cmdbuf",
        "origin": {
          "kind": "userspace_to_kernel",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "用户态 DWL IOCTL\n(via hantrodec_ioctl)",
          "headLabel": "H: Decoder → DWL\nioctl('v', cmd)",
          "summary": "用户态 DWL 经 &hantrodec_fops.unlocked_ioctl@L2359 路由入 hantrovcmd_ioctl",
          "triggerSteps": [
            "FFmpeg/libmm/PP 驱动编帧",
            "DWLReserve/Enable/WaitCmdBufReady",
            "ioctl(fd, HANTRO_VCMD_IOC_*)"
          ],
          "libs": [
            "VCDec/H264/PP",
            "dwl_linux_hw\nCmdBuf",
            "hantrodec_ioctl\nL2359 路由('v')",
            "hantrovcmd_ioctl\nL2461 分发"
          ],
          "targetLabel": "hantrovcmd_ioctl()"
        },
        "mounts": [
          "list",
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: hantrovcmd_ioctl",
            "funcKey": "hantro_vcmd_c:hantrovcmd_ioctl",
            "sub": "hantrodec_ioctl@2359 转发\n按 cmd 分发"
          },
          {
            "fn": "B: reserve_cmdbuf",
            "funcKey": "hantro_vcmd_c:reserve_cmdbuf",
            "sub": "L2620 占空闲槽\n(实名 reserve_cmdbuf)"
          },
          {
            "fn": "C: link_and_run_cmdbuf",
            "funcKey": "hantro_vcmd_c:link_and_run_cmdbuf",
            "sub": "L2647 选核入尾\nL2113 调 vcmd_link"
          },
          {
            "fn": "D: vcmd_link_cmdbuf",
            "funcKey": "hantro_vcmd_c:vcmd_link_cmdbuf",
            "sub": "原地把前尾 JMP_RDY0\n改为 JMP_RDY1(#next)"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L2620 RESERVE_CMDBUF"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct",
            "label": "L2647 LINK_RUN_CMDBUF"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "direct",
            "label": "L2113 热覆写前尾 JMP"
          }
        ],
        "beats": [
          {
            "label": "1/5 hantrovcmd_ioctl 命令路由",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "hantro_vcmd_c:hantrovcmd_ioctl",
            "hl": [
              2620
            ],
            "note": "用户态 DWL 的 ioctl('v', ...) 经 hantrodec_ioctl@2359 转入 hantrovcmd_ioctl@2461。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u16",
                "arrayName": "cmdbuf_used",
                "bound": "TOTAL_DISCRETE_CMDBUF_NUM",
                "cols": 2,
                "litIdx": 0,
                "structId": "hantrovcmd_dev",
                "loc": "software/linux/subsys_driver/hantro_vcmd.c:350",
                "desc": "C 数组 u16 cmdbuf_used[TOTAL_DISCRETE_CMDBUF_NUM]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u16 cmdbuf_used[TOTAL_DISCRETE_CMDBUF_NUM]",
                "elements": [
                  {
                    "label": "[0] used=1 ★\n执行中 #0",
                    "type": "u16",
                    "val": "1",
                    "populated": true,
                    "lit": true,
                    "structId": "cmdbuf_obj"
                  },
                  {
                    "label": "[1] used=0\nidle",
                    "type": "u16",
                    "val": "0",
                    "populated": false
                  },
                  {
                    "label": "[2] used=0\nidle",
                    "type": "u16",
                    "val": "0",
                    "populated": false
                  },
                  {
                    "label": "[3] used=0\nidle",
                    "type": "u16",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "list": {
                "listName": "list_manager",
                "nodes": [
                  "H(tail=#0)"
                ],
                "litIdx": 0
              },
              "structs": [
                {
                  "structId": "hantrovcmd_dev",
                  "highlightFields": [
                    "core_id",
                    "sw_cmdbuf_rdy_num",
                    "spinlock"
                  ]
                }
              ],
              "shell": {
                "badge": "hantrovcmd_ioctl() 分发入口",
                "dev": [
                  "/dev/hantrodec [10:dyn0] (ioctl)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          },
          {
            "label": "2/5 reserve_cmdbuf(L2620) 领出 #1",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "hantro_vcmd_c:reserve_cmdbuf",
            "hl": [
              1754
            ],
            "note": "reserve_cmdbuf@1731 创建 cmdbuf_obj #1 返回 id 给用户态写入指令（尚未插入主链表）。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u16",
                "arrayName": "cmdbuf_used",
                "bound": "TOTAL_DISCRETE_CMDBUF_NUM",
                "cols": 2,
                "litIdx": 1,
                "structId": "cmdbuf_obj",
                "loc": "software/linux/subsys_driver/hantro_vcmd.c:1731",
                "desc": "C 数组 u16 cmdbuf_used[TOTAL_DISCRETE_CMDBUF_NUM]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u16 cmdbuf_used[TOTAL_DISCRETE_CMDBUF_NUM]",
                "elements": [
                  {
                    "label": "[0] used=1\n运行中 #0",
                    "type": "u16",
                    "val": "1",
                    "populated": true
                  },
                  {
                    "label": "[1] used=1 ★\nreserve #1",
                    "type": "u16",
                    "val": "1",
                    "populated": true,
                    "lit": true,
                    "structId": "cmdbuf_obj"
                  },
                  {
                    "label": "[2] used=0",
                    "type": "u16",
                    "val": "0",
                    "populated": false
                  },
                  {
                    "label": "[3] used=0",
                    "type": "u16",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "list": {
                "listName": "reserve_pool",
                "nodes": [
                  "H(运行中#0)",
                  "#1 已reserve(未入链)"
                ],
                "litIdx": 1,
                "locked": true
              },
              "structs": [
                {
                  "structId": "cmdbuf_obj",
                  "highlightFields": [
                    "cmdbuf_id",
                    "cmdbuf_data_loaded",
                    "cmdbuf_data_linked"
                  ]
                }
              ],
              "shell": {
                "badge": "reserve_cmdbuf()@L1731 领出 #1",
                "dev": [
                  "/dev/hantrodec [10:dyn0] (RESERVE)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          },
          {
            "label": "3/5 link_and_run_cmdbuf(L2647) 入尾",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 2,
            "funcKey": "hantro_vcmd_c:link_and_run_cmdbuf",
            "hl": [
              2113
            ],
            "note": "link_and_run_cmdbuf@1970 选核入队尾，若前面已有 #0，L2113 调 vcmd_link_cmdbuf 热串接。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u16",
                "arrayName": "cmdbuf_used",
                "bound": "TOTAL_DISCRETE_CMDBUF_NUM",
                "cols": 2,
                "litIdx": 1,
                "structId": "cmdbuf_obj",
                "loc": "software/linux/subsys_driver/hantro_vcmd.c:1970",
                "desc": "C 数组 u16 cmdbuf_used[TOTAL_DISCRETE_CMDBUF_NUM]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u16 cmdbuf_used[TOTAL_DISCRETE_CMDBUF_NUM]",
                "elements": [
                  {
                    "label": "[0] used=1\nprev #0",
                    "type": "u16",
                    "val": "1",
                    "populated": true
                  },
                  {
                    "label": "[1] used=1 ★\nLINK_RUN #1",
                    "type": "u16",
                    "val": "1",
                    "populated": true,
                    "lit": true,
                    "structId": "cmdbuf_obj"
                  },
                  {
                    "label": "[2] used=0",
                    "type": "u16",
                    "val": "0",
                    "populated": false
                  },
                  {
                    "label": "[3] used=0",
                    "type": "u16",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "list": {
                "listName": "list_manager",
                "nodes": [
                  "H",
                  "#0(prev)",
                  "#1(入尾)"
                ],
                "litIdx": 2
              },
              "structs": [
                {
                  "structId": "cmdbuf_obj",
                  "highlightFields": [
                    "cmdbuf_id",
                    "cmdbuf_bus_address",
                    "cmdbuf_data_linked"
                  ]
                }
              ],
              "shell": {
                "badge": "link_and_run_cmdbuf -> L2113 vcmd_link",
                "dev": [
                  "/dev/hantrodec [10:dyn0] (LINK_RUN)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          },
          {
            "label": "4/5 ★vcmd_link_cmdbuf 原地写 JMP_RDY_1",
            "activeNodeIdx": 3,
            "activeEdgeIdx": -1,
            "funcKey": "hantro_vcmd_c:vcmd_link_cmdbuf",
            "hl": [
              3787
            ],
            "note": "vcmd_link_cmdbuf@3688 把前驱 #0 末尾 JMP 填入 #1 地址并将 JMP_RDY_0 改为 JMP_RDY_1，硬件无缝直奔 #1。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "reg_mirror",
                "bound": "ASIC_VCMD_SWREG_AMOUNT",
                "cols": 2,
                "litIdx": 0,
                "structId": "cmdbuf_obj",
                "loc": "software/linux/subsys_driver/hantro_vcmd.c:3688",
                "desc": "C 数组 u32 reg_mirror[ASIC_VCMD_SWREG_AMOUNT]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 reg_mirror[ASIC_VCMD_SWREG_AMOUNT]",
                "elements": [
                  {
                    "label": "[0] #0末尾JMP ★\nRDY_0→RDY_1",
                    "type": "u32",
                    "val": "JMP_1",
                    "populated": true,
                    "lit": true,
                    "structId": "cmdbuf_obj"
                  },
                  {
                    "label": "[1] #1末尾JMP\nRDY_0(停锚)",
                    "type": "u32",
                    "val": "JMP_0",
                    "populated": true
                  }
                ]
              },
              "list": {
                "listName": "list_manager",
                "nodes": [
                  "H",
                  "#0(JMP_RDY_1->#1)",
                  "#1(JMP_RDY_0)"
                ],
                "litIdx": 1
              },
              "structs": [
                {
                  "structId": "cmdbuf_obj",
                  "highlightFields": [
                    "cmdbuf_virtual_address",
                    "cmdbuf_bus_address",
                    "has_end_cmdbuf"
                  ],
                  "overrides": {
                    "cmdbuf_data_linked": "1 (#0->#1 JMP_RDY_1)"
                  }
                }
              ],
              "shell": {
                "badge": "★vcmd_link_cmdbuf 改 #0 JMP_RDY_1",
                "dev": [
                  "/dev/mem [1:1] (JMP_RDY_1 -> #1)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/maps -> /dev/mem [0x0020_0000]"
                ]
              }
            }
          },
          {
            "label": "5/5 release_cmdbuf 严守尾节点保护",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "hantro_vcmd_c:release_cmdbuf",
            "hl": [
              1884
            ],
            "note": "release_cmdbuf@1884 调 remove_cmdbuf_node_from_list()：当且仅当 next 非空才摘除，最后一个尾节点作为硬件锚点保留。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u16",
                "arrayName": "cmdbuf_used",
                "bound": "TOTAL_DISCRETE_CMDBUF_NUM",
                "cols": 2,
                "litIdx": 1,
                "structId": "cmdbuf_obj",
                "loc": "software/linux/subsys_driver/hantro_vcmd.c:1884",
                "desc": "C 数组 u16 cmdbuf_used[TOTAL_DISCRETE_CMDBUF_NUM]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u16 cmdbuf_used[TOTAL_DISCRETE_CMDBUF_NUM]",
                "elements": [
                  {
                    "label": "[0] used=0\n已摘除",
                    "type": "u16",
                    "val": "0",
                    "populated": false
                  },
                  {
                    "label": "[1] tail锚点 ★\n坚决不摘除",
                    "type": "u16",
                    "val": "1",
                    "populated": true,
                    "lit": true,
                    "structId": "cmdbuf_obj"
                  }
                ]
              },
              "list": {
                "listName": "list_manager",
                "nodes": [
                  "H",
                  "#1(tail锚点·坚决不摘!)"
                ],
                "litIdx": 1
              },
              "structs": [
                {
                  "structId": "cmdbuf_obj",
                  "highlightFields": [
                    "cmdbuf_need_remove",
                    "cmdbuf_run_done",
                    "cmdbuf_data_linked"
                  ]
                }
              ],
              "shell": {
                "badge": "release_cmdbuf 保尾锚点不删",
                "dev": [
                  "/dev/hantrodec [10:dyn0] (RELEASE)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          }
        ]
      },
      "ch_vcmd_irq": {
        "id": "ch_vcmd_irq",
        "title": "硬中断: hantrovcmd_isr -> vcmd_start -> ConfigAXIFE_MMU_BYVCMD | wake_up (零App)",
        "origin": {
          "kind": "kernel_irq",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "硬件中断触发源\n(HW IRQ 136/167)",
          "headLabel": "GIC 硬中断\n(request_irq · 零App)",
          "summary": "VCMD 硬件执行 END/JMP 触发硬中断，经 request_irq(hantrovcmd_isr) 上半部进入，无 App 调用",
          "triggerSteps": [
            "hantrovcmd_init@L4556 request_irq",
            "VCMD HW 跑完 64b 指令流产生 IRQ",
            "handle_irq_event -> hantrovcmd_isr@L4881",
            "wake_up_interruptible 唤醒等待队列"
          ],
          "libs": [],
          "targetLabel": "hantrovcmd_isr()"
        },
        "mounts": [
          "list",
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: hantrovcmd_isr",
            "funcKey": "hantro_vcmd_c:hantrovcmd_isr",
            "sub": "硬件 IRQ 触发(零App)\nL5111 link · L5114 start"
          },
          {
            "fn": "B: vcmd_start",
            "funcKey": "hantro_vcmd_c:vcmd_start",
            "sub": "L4112 调 ConfigAXIFE_MMU\n写寄存器启动硬件"
          },
          {
            "fn": "C: ConfigAXIFE_MMU",
            "funcKey": "hantro_vcmd_c:ConfigAXIFE_MMU_BYVCMD",
            "sub": "#ifdef ENABLE_IP_SUPPORT\n(默认=n 编译为空函数)"
          },
          {
            "fn": "D: wait_cmdbuf_ready",
            "funcKey": "hantro_vcmd_c:wait_cmdbuf_ready",
            "sub": "wait_queue 睡眠\n被 ISR wake_up 唤醒"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L5114 vcmd_start"
          },
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "L4112 ConfigAXIFE_MMU_BYVCMD"
          },
          {
            "from": 0,
            "to": 3,
            "kind": "dispatch",
            "label": "wake_up_interruptible 唤醒"
          }
        ],
        "beats": [
          {
            "label": "1/4 hantrovcmd_isr 收 IRQ 上半部",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 2,
            "funcKey": "hantro_vcmd_c:hantrovcmd_isr",
            "hl": [
              5020
            ],
            "note": "VCMD IRQ 进入 hantrovcmd_isr@4881（无 App 直调），清中断位、记 completed 并 wake_up_interruptible 唤醒等待队列。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "reg_mirror",
                "bound": "ASIC_VCMD_SWREG_AMOUNT",
                "cols": 2,
                "litIdx": 0,
                "structId": "hantrovcmd_dev",
                "loc": "software/linux/subsys_driver/hantro_vcmd.c:4881",
                "desc": "C 数组 u32 reg_mirror[ASIC_VCMD_SWREG_AMOUNT]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 reg_mirror[ASIC_VCMD_SWREG_AMOUNT]",
                "elements": [
                  {
                    "label": "[17] IRQ_STAT ★\n清中断标志",
                    "type": "u32",
                    "val": "irq",
                    "populated": true,
                    "lit": true,
                    "structId": "hantrovcmd_dev"
                  },
                  {
                    "label": "[18] rdy_cnt\nsw_cmdbuf_rdy",
                    "type": "u32",
                    "val": "1",
                    "populated": true
                  }
                ]
              },
              "list": {
                "listName": "irq_state",
                "nodes": [
                  "IRQ 136/167",
                  "cmdbuf_run_done=1",
                  "wake_up_all"
                ],
                "litIdx": 1
              },
              "structs": [
                {
                  "structId": "hantrovcmd_dev",
                  "highlightFields": [
                    "core_id",
                    "sw_cmdbuf_rdy_num",
                    "wait_queue"
                  ]
                }
              ],
              "shell": {
                "badge": "HW IRQ -> hantrovcmd_isr@4881",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "~ /proc/interrupts (VCMD IRQ+1)"
                ]
              }
            }
          },
          {
            "label": "2/4 vcmd_start(L5114) 续跑挂起队列",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "hantro_vcmd_c:vcmd_start",
            "hl": [
              4112
            ],
            "note": "L5114 调 vcmd_start@3958 写入寄存器镜像重启硬件，并在 L4112 调 ConfigAXIFE_MMU_BYVCMD。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "reg_mirror",
                "bound": "ASIC_VCMD_SWREG_AMOUNT",
                "cols": 2,
                "litIdx": 0,
                "structId": "hantrovcmd_dev",
                "loc": "software/linux/subsys_driver/hantro_vcmd.c:3958",
                "desc": "C 数组 u32 reg_mirror[ASIC_VCMD_SWREG_AMOUNT]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 reg_mirror[ASIC_VCMD_SWREG_AMOUNT]",
                "elements": [
                  {
                    "label": "[16] WORK_START ★\n重启 VCMD 引擎",
                    "type": "u32",
                    "val": "RUN",
                    "populated": true,
                    "lit": true,
                    "structId": "hantrovcmd_dev"
                  },
                  {
                    "label": "[20] EXECD_ADDR\n下批指令址",
                    "type": "u32",
                    "val": "IOVA",
                    "populated": true
                  }
                ]
              },
              "list": {
                "listName": "irq_resume",
                "nodes": [
                  "vcmd_link@5111",
                  "vcmd_start@5114"
                ],
                "litIdx": 1
              },
              "structs": [
                {
                  "structId": "hantrovcmd_dev",
                  "highlightFields": [
                    "core_id",
                    "vcmd_reg_mem_bus_address",
                    "mmu_vcmd_reg_mem_bus_address"
                  ]
                }
              ],
              "shell": {
                "badge": "L5114 vcmd_start() 续跑下批指令",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/bus/platform/devices/c600_0000.vcd/"
                ],
                "proc": [
                  "/proc/iomem -> 0xc600_0000 verisilicon,vcd"
                ]
              }
            }
          },
          {
            "label": "3/4 ConfigAXIFE_MMU_BYVCMD (宏控对照)",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "hantro_vcmd_c:ConfigAXIFE_MMU_BYVCMD",
            "hl": [
              3896
            ],
            "note": "编译真相：ConfigAXIFE_MMU_BYVCMD@3860 函数体包在 #ifdef HANTROVCMD_ENABLE_IP_SUPPORT；默认 libdec24.mk 未启用该宏，故实际是由探针直接调 AXIFEEnable+MMUEnable 配置。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "struct vcmd_config",
                "arrayName": "vcmd_core_array",
                "bound": "MAX_SUBSYS_NUM",
                "cols": 2,
                "litIdx": 0,
                "structId": "SubsysMgr",
                "loc": "software/linux/subsys_driver/hantro_vcmd.c:3860",
                "desc": "C 数组 struct vcmd_config vcmd_core_array[MAX_SUBSYS_NUM]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct vcmd_config vcmd_core_array[MAX_SUBSYS_NUM]",
                "elements": [
                  {
                    "label": "[0] ENABLE_IP=n ★\n函数体未编入",
                    "type": "struct vcmd_config",
                    "val": "no-op",
                    "populated": true,
                    "lit": true,
                    "structId": "SubsysMgr"
                  },
                  {
                    "label": "[1] probe实调\nAXIFE+MMU",
                    "type": "struct vcmd_config",
                    "val": "ACTIVE",
                    "populated": true
                  }
                ]
              },
              "list": {
                "listName": "compile_gate",
                "nodes": [
                  "ENABLE_IP=n (空壳)",
                  "probe直调 AXIFE+MMU!"
                ],
                "litIdx": 1
              },
              "structs": [
                {
                  "structId": "SubsysMgr",
                  "highlightFields": [
                    "vpu_subsys[MAX_SUBSYS_NUM]",
                    "struct apbfilter_cfg apbfilter_cfg[MAX_SUBSYS_NUM][HW_CORE_MAX]"
                  ]
                }
              ],
              "shell": {
                "badge": "ConfigAXIFE_MMU_BYVCMD (#ifdef门控=n)",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/bus/platform/drivers/verisilicon,vcd/"
                ],
                "proc": [
                  "/proc/iomem -> 0xc600_0000 verisilicon,vcd"
                ]
              }
            }
          },
          {
            "label": "4/4 wait_cmdbuf_ready 结束睡眠返回",
            "activeNodeIdx": 3,
            "activeEdgeIdx": -1,
            "funcKey": "hantro_vcmd_c:wait_cmdbuf_ready",
            "hl": [
              2386
            ],
            "note": "wait_cmdbuf_ready@2386 从 wait_event_interruptible 被 ISR 唤醒后返回。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "reg_mirror",
                "bound": "ASIC_VCMD_SWREG_AMOUNT",
                "cols": 2,
                "litIdx": 0,
                "structId": "cmdbuf_obj",
                "loc": "software/linux/subsys_driver/hantro_vcmd.c:2386",
                "desc": "C 数组 u32 reg_mirror[ASIC_VCMD_SWREG_AMOUNT]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 reg_mirror[ASIC_VCMD_SWREG_AMOUNT]",
                "elements": [
                  {
                    "label": "[0] run_done=1 ★\n唤醒 WAIT 进程",
                    "type": "u32",
                    "val": "done=1",
                    "populated": true,
                    "lit": true,
                    "structId": "cmdbuf_obj"
                  },
                  {
                    "label": "[1] err=0",
                    "type": "u32",
                    "val": "0",
                    "populated": true
                  }
                ]
              },
              "list": {
                "listName": "wait_queue_wakeup",
                "nodes": [
                  "sleep(wait_queue)",
                  "woken_by_ISR",
                  "return 0"
                ],
                "litIdx": 2
              },
              "structs": [
                {
                  "structId": "cmdbuf_obj",
                  "highlightFields": [
                    "cmdbuf_run_done",
                    "waited",
                    "executing_time"
                  ]
                }
              ],
              "shell": {
                "badge": "wait_cmdbuf_ready@2386 唤醒返回",
                "dev": [
                  "/dev/hantrodec [10:dyn0]",
                  "/dev/mem [1:1] (status_buf ready)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/interrupts (IRQ handled)"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "bidirect_list_c",
    "name": "software/linux/subsys_driver/bidirect_list.c",
    "shortName": "bidirect_list.c",
    "path": "software/linux/subsys_driver/bidirect_list.c",
    "prov": "upstream",
    "isKernel": true,
    "lang": "Kernel C (双向链表基础设施 · 仅内核调用)",
    "summary": "完全由 hantro_vcmd.c 内部调用，零 App；唯一互调是 bi_list_insert_node_before@173 -> bi_list_insert_node_tail。",
    "outline": [
      {
        "fn": "init_bi_list",
        "line": 104,
        "chainId": "ch_bi_ops",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "bi_list_insert_node_before",
        "line": 147,
        "chainId": "ch_bi_ops",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "bi_list_insert_node_tail",
        "line": 128,
        "chainId": "ch_bi_ops",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "bi_list_remove_node",
        "line": 177,
        "chainId": "ch_bi_remove",
        "beatIdx": 0,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_bi_ops": {
        "id": "ch_bi_ops",
        "title": "hantro_vcmd.c 调用链表: init_bi_list | insert_before -> insert_tail (零App)",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核内部调用\n(hantro_vcmd.c)",
          "headLabel": "H: hantro_vcmd.c\n内部调用 (零App)",
          "summary": "bidirect_list.c 为纯内核双向链表工具，仅由 hantro_vcmd.c 内部调用，零用户态调用",
          "triggerSteps": [
            "hantrovcmd_init@L4432 -> init_bi_list",
            "select_vcmd@L1338/1689 -> insert_node",
            "remove_cmdbuf_node_from_list@L1168 / delink@L2936"
          ],
          "libs": [],
          "targetLabel": "bi_list_*"
        },
        "mounts": [
          "list",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: init_bi_list",
            "funcKey": "bidirect_list_c:init_bi_list",
            "sub": "caller: hantrovcmd_init@4432\nhead=NULL, tail=NULL"
          },
          {
            "fn": "B: insert_node_before",
            "funcKey": "bidirect_list_c:bi_list_insert_node_before",
            "sub": "caller: select_vcmd@1689\nL173 判空复用 tail"
          },
          {
            "fn": "C: insert_node_tail",
            "funcKey": "bidirect_list_c:bi_list_insert_node_tail",
            "sub": "caller: select_vcmd@1338\nhantrovcmd_open@2993"
          }
        ],
        "arrows": [
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "L173 head==NULL 转尾插"
          }
        ],
        "beats": [
          {
            "label": "1/3 init_bi_list (hantrovcmd_init@4432)",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "bidirect_list_c:init_bi_list",
            "hl": [
              104,
              106,
              107
            ],
            "note": "hantro_vcmd.c:4432 的 hantrovcmd_init() 初始化 dev->list_manager 时调 init_bi_list()。",
            "modelState": {
              "list": {
                "listName": "list_manager",
                "nodes": [
                  "head/tail=NULL"
                ],
                "litIdx": 0
              },
              "structs": [
                {
                  "structId": "bi_list",
                  "highlightFields": [
                    "head",
                    "tail"
                  ],
                  "overrides": {
                    "head": "NULL",
                    "tail": "NULL"
                  }
                }
              ],
              "shell": {
                "badge": "hantro_vcmd.c:4432 -> init_bi_list",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/iomem -> 0xc600_0000 verisilicon,vcd"
                ]
              }
            }
          },
          {
            "label": "2/3 bi_list_insert_node_before (select_vcmd@1689)",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "bidirect_list_c:bi_list_insert_node_before",
            "hl": [
              173
            ],
            "note": "高优先级任务抢占插队；当 base_node==NULL 时于 L173 调用 bi_list_insert_node_tail。",
            "modelState": {
              "list": {
                "listName": "list_manager",
                "nodes": [
                  "H",
                  "#hi(插前)",
                  "#0"
                ],
                "litIdx": 1
              },
              "structs": [
                {
                  "structId": "bi_list_node",
                  "highlightFields": [
                    "data",
                    "next",
                    "previous"
                  ],
                  "overrides": {
                    "data": "cmdbuf_obj *hi_prio"
                  }
                }
              ],
              "shell": {
                "badge": "select_vcmd@1689 -> insert_before",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          },
          {
            "label": "3/3 bi_list_insert_node_tail (open@2993)",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "bidirect_list_c:bi_list_insert_node_tail",
            "hl": [
              128
            ],
            "note": "select_vcmd@1338 / hantrovcmd_open@2993 在链表尾部挂载新节点。",
            "modelState": {
              "list": {
                "listName": "list_manager",
                "nodes": [
                  "H",
                  "#0",
                  "#1(tail+)"
                ],
                "litIdx": 2
              },
              "structs": [
                {
                  "structId": "bi_list",
                  "highlightFields": [
                    "head",
                    "tail"
                  ],
                  "overrides": {
                    "tail": "new_node (#1)"
                  }
                }
              ],
              "shell": {
                "badge": "L1338/L2993 -> insert_node_tail",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          }
        ]
      },
      "ch_bi_remove": {
        "id": "ch_bi_remove",
        "title": "bi_list_remove_node (由 release / delink 调用，不与 insert 互调)",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核内部调用\n(hantro_vcmd.c)",
          "headLabel": "H: hantro_vcmd.c\n内部调用 (零App)",
          "summary": "bidirect_list.c 为纯内核双向链表工具，仅由 hantro_vcmd.c 内部调用，零用户态调用",
          "triggerSteps": [
            "hantrovcmd_init@L4432 -> init_bi_list",
            "select_vcmd@L1338/1689 -> insert_node",
            "remove_cmdbuf_node_from_list@L1168 / delink@L2936"
          ],
          "libs": [],
          "targetLabel": "bi_list_*"
        },
        "mounts": [
          "list",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: bi_list_remove_node",
            "funcKey": "bidirect_list_c:bi_list_remove_node",
            "sub": "callers: remove@1168\ndelink@2936 · release@3136"
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 bi_list_remove_node 断链",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "bidirect_list_c:bi_list_remove_node",
            "hl": [
              180
            ],
            "note": "仅由 remove_cmdbuf_node_from_list@1168、vcmd_delink_rm_cmdbuf@2936 等调用。",
            "modelState": {
              "list": {
                "listName": "list_manager",
                "nodes": [
                  "H",
                  "#0(被摘prev->next跳过)",
                  "#1"
                ],
                "litIdx": 1
              },
              "structs": [
                {
                  "structId": "bi_list_node",
                  "highlightFields": [
                    "data",
                    "next",
                    "previous"
                  ],
                  "overrides": {
                    "next": "prev->next = curr->next"
                  }
                }
              ],
              "shell": {
                "badge": "hantro_vcmd.c -> bi_list_remove_node",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "libdec24_umap_c",
    "name": "software/linux/subsys_driver/libdec24_umap.c",
    "shortName": "libdec24_umap.c",
    "path": "software/linux/subsys_driver/libdec24_umap.c",
    "prov": "added",
    "isKernel": true,
    "lang": "Kernel C (Intchains 自研 /proc/umap/vdec · probe L2728 实调)",
    "summary": "Intchains 新增帧率与耗时统计模块：由 hantrodec_probe@L2728 与 remove@L2965 直接调用，创建 /proc/umap/vdec/{decode,pp}/frame_{rate,timing}。",
    "outline": [
      {
        "fn": "libdec24_umap_init",
        "line": 97,
        "chainId": "ch_umap_proc",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "libdec24_register_user_entry",
        "line": 77,
        "chainId": "ch_umap_proc",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "libdec24_umap_exit",
        "line": 169,
        "chainId": "ch_umap_proc",
        "beatIdx": 2,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_umap_proc": {
        "id": "ch_umap_proc",
        "title": "hantrodec_probe@L2728 -> libdec24_umap_init -> register_user_entry (零App)",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核探针内部调用\n(hantro_dec.c)",
          "headLabel": "H: hantro_dec.c\nhantrodec_probe@L2728",
          "summary": "libdec24_umap.c 仅在 hantrodec_probe@L2728 与 remove@L2965 注册/注销 /proc/umap，无 App",
          "triggerSteps": [
            "hantrodec.ko / _pp.ko probe()",
            "hantro_dec.c:2728 调 libdec24_umap_init()",
            "调用 libdec24_register_user_entry@L119"
          ],
          "libs": [],
          "targetLabel": "libdec24_umap_init()"
        },
        "mounts": [
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: libdec24_umap_init",
            "funcKey": "libdec24_umap_c:libdec24_umap_init",
            "sub": "caller: probe@2728\nL111 umap_init"
          },
          {
            "fn": "B: register_user_entry",
            "funcKey": "libdec24_umap_c:libdec24_register_user_entry",
            "sub": "L119 注册 4 统计项\nframe_{rate,timing}"
          },
          {
            "fn": "C: libdec24_umap_exit",
            "funcKey": "libdec24_umap_c:libdec24_umap_exit",
            "sub": "L165 失败回滚\nremove@2965 注销"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L119 逐项注册 proc"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct",
            "label": "L165 注册失败清理"
          }
        ],
        "beats": [
          {
            "label": "1/3 umap_init(由 probe@2728 调)",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "libdec24_umap_c:libdec24_umap_init",
            "hl": [
              119
            ],
            "note": "hantrodec_probe@2728 调用 libdec24_umap_init() 初始化 /proc/umap/vdec 目录（-DVCDPP_MODULE 时为 indep_pp），并于 L119 注册条目。",
            "modelState": {
              "shell": {
                "badge": "probe@2728 -> libdec24_umap_init",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "+ /proc/umap/vdec/"
                ]
              }
            }
          },
          {
            "label": "2/3 libdec24_register_user_entry",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "libdec24_umap_c:libdec24_register_user_entry",
            "hl": [
              91
            ],
            "note": "libdec24_register_user_entry@77 挂载 decode/pp 的 frame_rate 与 frame_timing 只读 proc 视图。",
            "modelState": {
              "shell": {
                "badge": "L91 umap_entry_register()",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "+ /proc/umap/vdec/decode/frame_rate",
                  "+ /proc/umap/vdec/decode/frame_timing",
                  "+ /proc/umap/vdec/pp/frame_rate",
                  "+ /proc/umap/vdec/pp/frame_timing"
                ]
              }
            }
          },
          {
            "label": "3/3 libdec24_umap_exit 回滚/卸载",
            "activeNodeIdx": 2,
            "activeEdgeIdx": -1,
            "funcKey": "libdec24_umap_c:libdec24_umap_exit",
            "hl": [
              173
            ],
            "note": "注册失败(L165)或 hantrodec_remove@2965 卸载模块时逆序注销 umap。",
            "modelState": {
              "shell": {
                "badge": "remove@2965 -> libdec24_umap_exit",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "- /proc/umap/vdec/"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "hantro_mmu_c",
    "name": "software/linux/subsys_driver/hantro_mmu.c",
    "shortName": "hantro_mmu.c",
    "path": "software/linux/subsys_driver/hantro_mmu.c",
    "prov": "upstream",
    "isKernel": true,
    "lang": "Kernel C (Hantro 两级页表 MMU · MTLB 4KB + STLB 4MB)",
    "summary": "在默认 libdec24.mk (SUPPORT_VCMD_ENABLE_IP=n) 下由 hantrodec_probe@2692/2697 调 MMUInit/MMUEnable 启用两级 4KB 页表并直接写入 MMU_REG；vcmd_init 调 MMUKernelMemNodeMap 映射 3×2MB 池。",
    "outline": [
      {
        "fn": "MMUInit",
        "line": 1072,
        "chainId": "ch_mmu_probe",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "MMUEnable",
        "line": 1271,
        "chainId": "ch_mmu_probe",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "SetupDynamicSpace",
        "line": 1012,
        "chainId": "ch_mmu_probe",
        "beatIdx": 3,
        "kind": "chain"
      },
      {
        "fn": "MMUKernelMemNodeMap",
        "line": 1676,
        "chainId": "ch_mmu_map",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "MMUIoctl",
        "line": 1921,
        "chainId": "ch_mmu_map",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "MMUCtlBufferMap",
        "line": 1865,
        "chainId": "ch_mmu_map",
        "beatIdx": 2,
        "kind": "chain"
      },
      {
        "fn": "MMUMemNodeMap",
        "line": 1488,
        "chainId": "ch_mmu_map",
        "beatIdx": 3,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_mmu_probe": {
        "id": "ch_mmu_probe",
        "title": "Probe 启动 MMU: hantrodec_probe -> MMUInit / MMUEnable -> SetupDynamicSpace (零App)",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "内核探针调用 MMU\n(hantro_dec.c · 零App)",
          "headLabel": "H: hantrodec_probe\n@2692/@2697",
          "summary": "hantrodec_probe@2692 调用 MMUInit，L2697 调用 MMUEnable（因 SUPPORT_VCMD_ENABLE_IP=n，走 #ifndef 直接写硬件 MMU_REG）；vcmd_init 调 MMUKernelMemNodeMap。",
          "triggerSteps": [
            "hantrodec_probe@L2692 -> MMUInit()",
            "hantrodec_probe@L2697 -> MMUEnable()",
            "SetupDynamicSpace@L1372 建 4KB 页表与 Region",
            "vcmd_init -> MMUKernelMemNodeMap()"
          ],
          "libs": [],
          "targetLabel": "MMU*"
        },
        "mounts": [
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: hantrodec_probe",
            "funcKey": "hantro_dec_c:hantrodec_probe",
            "isExternal": true,
            "sub": "L2692 MMUInit\nL2697 MMUEnable"
          },
          {
            "fn": "B: MMUInit",
            "funcKey": "hantro_mmu_c:MMUInit",
            "sub": "验 HW ID 0x4D4D\n建 g_mmu 与 4 Region"
          },
          {
            "fn": "C: MMUEnable",
            "funcKey": "hantro_mmu_c:MMUEnable",
            "sub": "分配 MTLB(4K)+STLB(4M)\n写 MMU_REG_CONTROL"
          },
          {
            "fn": "D: SetupDynamicSpace",
            "funcKey": "hantro_mmu_c:SetupDynamicSpace",
            "sub": "L1372 写 1024 个 MTLB\n建 FreeRegion 链"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L2692 MMUInit"
          },
          {
            "from": 0,
            "to": 2,
            "kind": "direct",
            "label": "L2697 MMUEnable"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "direct",
            "label": "L1372 SetupDynamicSpace"
          }
        ],
        "beats": [
          {
            "label": "1/4 probe@2692 传入 mmu_hwregs",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "hantro_dec_c:hantrodec_probe",
            "hl": [
              2697
            ],
            "note": "L2692 hantrodec_probe() 在 #ifndef HANTROVCMD_ENABLE_IP_SUPPORT 编译下传入 mmu_hwregs[MAX_SUBSYS_NUM][2] 调用 MMUInit() 与 MMUEnable()。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "volatile u8 *",
                "arrayName": "mmu_hwregs",
                "bound": "MAX_SUBSYS_NUM",
                "cols": 2,
                "litIdx": 0,
                "structId": "MMU",
                "loc": "software/linux/subsys_driver/hantro_dec.c:2543",
                "desc": "C 数组 volatile u8 * mmu_hwregs[MAX_SUBSYS_NUM]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "volatile u8 * mmu_hwregs[MAX_SUBSYS_NUM]",
                "elements": [
                  {
                    "label": "[0] MMU_REG ★\n0xc600_0000+off",
                    "type": "volatile u8 *",
                    "val": "iomem",
                    "populated": true,
                    "lit": true,
                    "structId": "MMU"
                  },
                  {
                    "label": "[1] unused",
                    "type": "volatile u8 *",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "MMU",
                  "highlightFields": [
                    "enabled",
                    "mtlb_entries",
                    "region[MMU_REGION_COUNT]"
                  ],
                  "overrides": {
                    "enabled": "0 -> MMUInit 待初始化"
                  }
                }
              ],
              "shell": {
                "badge": "probe@2692 -> MMUInit(mmu_hwregs)",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/bus/platform/devices/c600_0000.vcd/"
                ],
                "proc": [
                  "/proc/iomem -> 0xc600_0000 verisilicon,vcd"
                ]
              }
            }
          },
          {
            "label": "2/4 MMUInit 验 ID 0x4D4D + 建 g_mmu",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 1,
            "funcKey": "hantro_mmu_c:MMUInit",
            "hl": [
              1085
            ],
            "note": "MMUInit@1072 读取 hwregs + MMU_REG_HW_ID 确认高 16 位为 0x4D4D，AllocateMemory 分配全局 struct MMU (4 个 MMUDDRRegion)。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "struct MMUDDRRegion",
                "arrayName": "g_mmu.region",
                "bound": "MMU_REGION_COUNT",
                "cols": 2,
                "litIdx": 0,
                "structId": "MMU",
                "loc": "software/linux/subsys_driver/hantro_mmu.c:1072",
                "desc": "C 数组 struct MMUDDRRegion g_mmu.region[MMU_REGION_COUNT]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "struct MMUDDRRegion g_mmu.region[MMU_REGION_COUNT]",
                "elements": [
                  {
                    "label": "[0] REGION_IN ★\n0x0000_1000..",
                    "type": "MMUDDRRegion",
                    "val": "IN",
                    "populated": true,
                    "lit": true,
                    "structId": "MMUDDRRegion"
                  },
                  {
                    "label": "[1] REGION_OUT\noutput IOVA",
                    "type": "MMUDDRRegion",
                    "val": "OUT",
                    "populated": true
                  },
                  {
                    "label": "[2] REGION_PRIV\ncmdbuf/st",
                    "type": "MMUDDRRegion",
                    "val": "PRIV",
                    "populated": true
                  },
                  {
                    "label": "[3] REGION_PUB\n共享页区",
                    "type": "MMUDDRRegion",
                    "val": "PUB",
                    "populated": true
                  }
                ]
              },
              "structs": [
                {
                  "structId": "MMU",
                  "highlightFields": [
                    "page_table_mutex",
                    "region[MMU_REGION_COUNT]",
                    "enabled"
                  ],
                  "runtimeDeps": {
                    "region[MMU_REGION_COUNT]": {
                      "structId": "MMUDDRRegion",
                      "badge": "4 个 IOVA 分区",
                      "highlightFields": [
                        "physical_address",
                        "virtual_address",
                        "page_count",
                        "free_map_head"
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "MMUInit@L1072 (HW_ID 0x4D4D)",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/bus/platform/devices/c600_0000.vcd/"
                ],
                "proc": [
                  "/proc/iomem -> 0xc600_0000 verisilicon,vcd"
                ]
              }
            }
          },
          {
            "label": "3/4 MMUEnable 分配 MTLB/STLB + CPU 写基址",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 2,
            "funcKey": "hantro_mmu_c:MMUEnable",
            "hl": [
              1308
            ],
            "note": "MMUEnable@1271 调 dma_alloc_coherent 分配 MTLB (4 KB)、STLB (1024×4KB = 0x0040_0000 [4 MB]) 与 page_table_array (64 B)，在 #ifndef HANTROVCMD_ENABLE_IP_SUPPORT 下由 CPU 直接 iowrite32 MMU_REG_CONTROL=1。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "mtlb_virtual",
                "bound": "1024",
                "cols": 2,
                "litIdx": 0,
                "structId": "MMU",
                "loc": "software/linux/subsys_driver/hantro_mmu.c:1271",
                "desc": "C 数组 u32 mtlb_virtual[1024]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 mtlb_virtual[1024]",
                "elements": [
                  {
                    "label": "[0] MTLB(4KB) ★\n级联STLB#0",
                    "type": "u32",
                    "val": "PTE",
                    "populated": true,
                    "lit": true,
                    "structId": "MMU"
                  },
                  {
                    "label": "[1] STLB(4MB)\n1024页表",
                    "type": "u32",
                    "val": "4MB",
                    "populated": true
                  },
                  {
                    "label": "[2] PTA(64B)\n基址表",
                    "type": "u32",
                    "val": "64B",
                    "populated": true
                  },
                  {
                    "label": "[1023] ...\nEnd",
                    "type": "u32",
                    "val": "pte",
                    "populated": true
                  }
                ]
              },
              "structs": [
                {
                  "structId": "MMU",
                  "highlightFields": [
                    "mtlb_size",
                    "mtlb_physical",
                    "stlb_size",
                    "stlb_physical",
                    "page_table_array_physical",
                    "enabled"
                  ],
                  "overrides": {
                    "mtlb_size": "0x1000 [4 KB]",
                    "stlb_size": "0x0040_0000 [4 MB]",
                    "mtlb_physical": "<runtime dma_addr_t>",
                    "stlb_physical": "<runtime dma_addr_t>",
                    "enabled": "MMU_TRUE"
                  }
                }
              ],
              "shell": {
                "badge": "MMUEnable@L1271 (MTLB 4KB + STLB 4MB)",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/bus/platform/devices/c600_0000.vcd/"
                ],
                "proc": [
                  "/proc/iomem -> 0xc600_0000 verisilicon,vcd"
                ]
              }
            }
          },
          {
            "label": "4/4 SetupDynamicSpace 初始化 IOVA 空闲区",
            "activeNodeIdx": 3,
            "activeEdgeIdx": -1,
            "funcKey": "hantro_mmu_c:SetupDynamicSpace",
            "hl": [
              1041
            ],
            "note": "SetupDynamicSpace@1012 将 4MB STLB 物理基址写入 MTLB[0..1023]，并按 IN/OUT/PRIVATE/PUB (0x0000_0000..0xc000_0000+) 创建空闲链表供 FindFreeNode 分配。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "mtlb_entries",
                "bound": "1024",
                "cols": 2,
                "litIdx": 0,
                "structId": "MMUDDRRegion",
                "loc": "software/linux/subsys_driver/hantro_mmu.c:1012",
                "desc": "C 数组 u32 mtlb_entries[1024]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 mtlb_entries[1024]",
                "elements": [
                  {
                    "label": "[0] stlb+0x0 ★\nMTLB[0]",
                    "type": "u32",
                    "val": "0",
                    "populated": true,
                    "lit": true
                  },
                  {
                    "label": "[1] stlb+4KB\nMTLB[1]",
                    "type": "u32",
                    "val": "1",
                    "populated": true
                  },
                  {
                    "label": "[2] stlb+8KB",
                    "type": "u32",
                    "val": "2",
                    "populated": true
                  },
                  {
                    "label": "[1023] End",
                    "type": "u32",
                    "val": "1023",
                    "populated": true
                  }
                ]
              },
              "structs": [
                {
                  "structId": "MMUDDRRegion",
                  "highlightFields": [
                    "physical_address",
                    "page_count",
                    "simple_map_head",
                    "free_map_head"
                  ],
                  "overrides": {
                    "physical_address": "IN 0x0000_1000..0x4000_0000 | OUT..0x8000_0000"
                  },
                  "runtimeDeps": {
                    "free_map_head": {
                      "structId": "MMUNode",
                      "badge": "空闲 IOVA 节点",
                      "highlightFields": [
                        "mtlb_start",
                        "stlb_start",
                        "page_count"
                      ]
                    }
                  }
                }
              ],
              "shell": {
                "badge": "SetupDynamicSpace@L1012",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/iomem -> 0xc600_0000 verisilicon,vcd"
                ]
              }
            }
          }
        ]
      },
      "ch_mmu_map": {
        "id": "ch_mmu_map",
        "title": "MMU 地址映射: vcmd_init -> MMUKernelMemNodeMap | hantrodec_ioctl -> MMUIoctl -> MMUMemNodeMap",
        "origin": {
          "kind": "userspace_to_kernel",
          "hasUserspaceApp": true,
          "hasSoChain": true,
          "headerLabel": "用户态 MMU IOCTL\n(HANTRO_IOC_MMU)",
          "headLabel": "H: User / DWL\nioctl(HANTRO_IOC_MMU)",
          "summary": "用户态通过 ioctl(fd, HANTRO_IOCS_MMU_MEM_MAP/UNMAP/FLUSH) 经 hantrodec_ioctl@L2357 路由到 MMUIoctl。",
          "triggerSteps": [
            "open(\"/dev/hantrodec\")",
            "ioctl(fd, HANTRO_IOCS_MMU_MEM_MAP, &addr_desc)",
            "hantrodec_ioctl@L2357 -> MMUIoctl()"
          ],
          "libs": [
            "Userspace",
            "libdec24.so",
            "hantrodec_ioctl\nL2357 MMU分派"
          ],
          "targetLabel": "MMUIoctl()"
        },
        "mounts": [
          "genpool",
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: MMUKernelMemNodeMap",
            "funcKey": "hantro_mmu_c:MMUKernelMemNodeMap",
            "sub": "vcmd_init@3614,3640,3667\n映 3×2MB 物理段→IOVA"
          },
          {
            "fn": "B: MMUIoctl",
            "funcKey": "hantro_mmu_c:MMUIoctl",
            "sub": "hantrodec_ioctl@2357\nMAP / UNMAP / FLUSH"
          },
          {
            "fn": "C: MMUCtlBufferMap",
            "funcKey": "hantro_mmu_c:MMUCtlBufferMap",
            "sub": "L1877 调 MMUMemNodeMap\n写 STLB 页表项"
          },
          {
            "fn": "D: MMUMemNodeMap",
            "funcKey": "hantro_mmu_c:MMUMemNodeMap",
            "sub": "user VA -> 4KB 页映射\n返回 addr.bus_address"
          }
        ],
        "arrows": [
          {
            "from": 1,
            "to": 2,
            "kind": "direct",
            "label": "L1926 MMUCtlBufferMap"
          },
          {
            "from": 2,
            "to": 3,
            "kind": "direct",
            "label": "L1877 MMUMemNodeMap"
          }
        ],
        "beats": [
          {
            "label": "1/4 MMUKernelMemNodeMap 映射 VCMD 3×2MB",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "hantro_mmu_c:MMUKernelMemNodeMap",
            "mounts": [
              "genpool",
              "struct",
              "shell"
            ],
            "hl": [
              1746
            ],
            "note": "vcmd_init 对每段 2 MB dma_alloc_coherent 调用 MMUKernelMemNodeMap(&addr)：分 512 个 4KB 页填入 STLB PTE（写 BIT0 Present | BIT2 Writable），算出 hardware IOVA。",
            "modelState": {
              "genpool": {
                "mode": "dma_pools",
                "profile": "libdec24",
                "noGenPool": true,
                "lit": true,
                "pageKB": 4,
                "order": 12,
                "windowLabel": "3×2MB dma_alloc_coherent + MMU IOVA",
                "hdrLabel": "VCMD 3×2MB DMA Pools + MMU IOVA 物理内存栈",
                "hdrTitle": "① VCMD 3×2MB 独立 DMA 池 (dma_alloc_coherent)",
                "hdrSub": "页粒度 4 KB (0x1000) · 每段 0x0020_0000 [2 MB] = 512 页 · VA ≠ Bus ≠ IOVA",
                "desc": "hantro_vcmd.c:3599-3674 分三次调用 dma_alloc_coherent(..., 0x0020_0000 [2 MB], GFP_KERNEL | __GFP_DMA32) 分配 cmdbuf/status/reg 三段物理缓冲；段间物理地址不保证连续，经 MMUKernelMemNodeMap(&addr) 建立 4KB STLB 映射到 IOVA。",
                "loc": "software/linux/subsys_driver/hantro_vcmd.c:3599-3674",
                "rulePills": [
                  {
                    "cls": "p",
                    "text": "3×dma_alloc_coherent(2MB)",
                    "title": "hantro_vcmd.c:3599-3674 分别分配 cmdbuf/status/registers 各 2 MB"
                  },
                  {
                    "cls": "c",
                    "text": "段间物理不连续(带Gap)",
                    "title": "三段各自从 DMA/CMA 分配，互不保证物理相邻"
                  },
                  {
                    "cls": "s",
                    "text": "MMUKernelMemNodeMap→IOVA",
                    "title": "hantro_mmu.c:1679 按 4KB 页写入 STLB 返回 mmu_bus_address"
                  },
                  {
                    "cls": "o",
                    "text": "CPU VA ≠ Bus ≠ IOVA",
                    "title": "virtual_address 供内核访问，/dev/mem 映射 dma_addr_t，硬件查 mmu_bus_address"
                  }
                ],
                "chunks": [
                  {
                    "name": "vcmd_buf_mem_pool",
                    "sizeLabel": "2 MB",
                    "pageKB": 4,
                    "totalBits": 512,
                    "totalCells": 16,
                    "cols": 8,
                    "addr": "<runtime dma_addr_t #0>",
                    "addrShort": "256×8KB槽",
                    "availLabel": "0x0020_0000 [2 MB]",
                    "linkTitle": "独立 dma_alloc_coherent #0 -> #1 (物理不保证连续)",
                    "active": true,
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 3,
                        "label": "槽0..2 占用"
                      }
                    ]
                  },
                  {
                    "name": "vcmd_status_buf_pool",
                    "sizeLabel": "2 MB",
                    "pageKB": 4,
                    "totalBits": 512,
                    "totalCells": 16,
                    "cols": 8,
                    "addr": "<runtime dma_addr_t #1>",
                    "addrShort": "status 回填区",
                    "availLabel": "0x0020_0000 [2 MB]",
                    "linkTitle": "独立 dma_alloc_coherent #1 -> #2 (物理不保证连续)",
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 2,
                        "label": "status 槽"
                      }
                    ]
                  },
                  {
                    "name": "vcmd_registers_pool",
                    "sizeLabel": "2 MB",
                    "pageKB": 4,
                    "totalBits": 512,
                    "totalCells": 16,
                    "cols": 8,
                    "addr": "<runtime dma_addr_t #2>",
                    "addrShort": "寄存器镜像",
                    "availLabel": "0x0020_0000 [2 MB]",
                    "usedRuns": [
                      {
                        "start": 0,
                        "len": 1,
                        "label": "swreg 快照"
                      }
                    ]
                  }
                ],
                "memStack": [
                  {
                    "edge": "top",
                    "range": "MMIO 0xc600_0000 .. <iomem end>",
                    "size": "Reg Base",
                    "desc": "DTS reg ioremap 空间 (非 DMA 内存)",
                    "pill": "🔵 MMIO"
                  },
                  {
                    "edge": "mid",
                    "range": "<runtime dma_addr_t #2> + [0..0x0020_0000)",
                    "size": "2 MB (512×4KB)",
                    "desc": "vcmd_registers_mem_pool -> IOVA <mmu_bus#2>",
                    "pill": "🟢 ALLOCATED"
                  },
                  {
                    "edge": "mid",
                    "range": "<discontinuous gap>",
                    "size": "未知物理跨距",
                    "desc": "dma_alloc_coherent #1 与 #2 独立分配不保证连续",
                    "pill": "🔴 UNMAPPED GAP"
                  },
                  {
                    "edge": "mid",
                    "range": "<runtime dma_addr_t #1> + [0..0x0020_0000)",
                    "size": "2 MB (512×4KB)",
                    "desc": "vcmd_status_buf_mem_pool -> IOVA <mmu_bus#1>",
                    "pill": "🟢 ALLOCATED"
                  },
                  {
                    "edge": "mid",
                    "range": "<discontinuous gap>",
                    "size": "未知物理跨距",
                    "desc": "dma_alloc_coherent #0 与 #1 独立分配不保证连续",
                    "pill": "🔴 UNMAPPED GAP"
                  },
                  {
                    "edge": "bot",
                    "range": "<runtime dma_addr_t #0> + [0..0x0020_0000)",
                    "size": "2 MB (512×4KB)",
                    "desc": "vcmd_buf_mem_pool -> MMUKernelMemNodeMap IOVA <mmu_bus#0>",
                    "pill": "🟡 MAPPED→IOVA"
                  }
                ]
              },
              "structs": [
                {
                  "structId": "kernel_addr_desc",
                  "highlightFields": [
                    "bus_address",
                    "mmu_bus_address",
                    "size"
                  ],
                  "overrides": {
                    "bus_address": "<runtime dma_addr_t>",
                    "mmu_bus_address": "<mtlb<<22 | stlb<<12>",
                    "size": "0x0020_0000 [2 MB]"
                  }
                }
              ],
              "shell": {
                "badge": "MMUKernelMemNodeMap (VCMD 3×2MB → IOVA)",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/iomem -> 0xc600_0000 verisilicon,vcd"
                ]
              }
            }
          },
          {
            "label": "2/4 hantrodec_ioctl -> MMUIoctl 分发",
            "activeNodeIdx": 1,
            "activeEdgeIdx": 0,
            "funcKey": "hantro_mmu_c:MMUIoctl",
            "mounts": [
              "array",
              "struct",
              "shell"
            ],
            "hl": [
              1926
            ],
            "note": "hantrodec_ioctl@2347 收到 _IOC_TYPE==HANTRO_IOC_MMU 时转调 MMUIoctl(L1921)，分别处理 MAP/UNMAP/FLUSH。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "mmu_ioctl_cmds",
                "bound": "4",
                "cols": 2,
                "litIdx": 0,
                "structId": "addr_desc",
                "loc": "software/linux/subsys_driver/hantro_mmu.c:1921",
                "desc": "C 数组 u32 mmu_ioctl_cmds[4]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 mmu_ioctl_cmds[4]",
                "elements": [
                  {
                    "label": "[0] MEM_MAP ★\nMMUCtlBufferMap",
                    "type": "u32",
                    "val": "MAP",
                    "populated": true,
                    "lit": true,
                    "structId": "addr_desc"
                  },
                  {
                    "label": "[1] MEM_UNMAP\nMMUCtlUnmap",
                    "type": "u32",
                    "val": "UNMAP",
                    "populated": true
                  },
                  {
                    "label": "[2] FLUSH\nMMUCtlFlush",
                    "type": "u32",
                    "val": "FLUSH",
                    "populated": true
                  },
                  {
                    "label": "[3] ENABLE\nMMUCtlEnable",
                    "type": "u32",
                    "val": "EN",
                    "populated": true
                  }
                ]
              },
              "structs": [
                {
                  "structId": "addr_desc",
                  "highlightFields": [
                    "virtual_address",
                    "bus_address",
                    "size"
                  ],
                  "overrides": {
                    "virtual_address": "<userspace VA>",
                    "bus_address": "<待填入 IOVA>"
                  }
                }
              ],
              "shell": {
                "badge": "MMUIoctl@L1921 (HANTRO_IOCS_MMU_MEM_MAP)",
                "dev": [
                  "/dev/hantrodec [10:dyn0] (MMU ioctl)"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          },
          {
            "label": "3/4 MMUCtlBufferMap 拷贝 addr_desc",
            "activeNodeIdx": 2,
            "activeEdgeIdx": 1,
            "funcKey": "hantro_mmu_c:MMUCtlBufferMap",
            "mounts": [
              "array",
              "struct",
              "shell"
            ],
            "hl": [
              1870
            ],
            "note": "L1865 MMUCtlBufferMap 通过 copy_from_user 取用户态 struct addr_desc，调 L1877 MMUMemNodeMap 写页表后再 copy_to_user 回传 IOVA。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "stlb_pages",
                "bound": "512",
                "cols": 2,
                "litIdx": 0,
                "structId": "addr_desc",
                "loc": "software/linux/subsys_driver/hantro_mmu.c:1865",
                "desc": "C 数组 u32 stlb_pages[512]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 stlb_pages[512]",
                "elements": [
                  {
                    "label": "[0] PTE#0 ★\ncopy_from_user",
                    "type": "u32",
                    "val": "0",
                    "populated": true,
                    "lit": true,
                    "structId": "addr_desc"
                  },
                  {
                    "label": "[1] PTE#1\n4KB 映射页",
                    "type": "u32",
                    "val": "1",
                    "populated": true
                  }
                ]
              },
              "structs": [
                {
                  "structId": "addr_desc",
                  "highlightFields": [
                    "virtual_address",
                    "bus_address",
                    "size"
                  ],
                  "overrides": {
                    "virtual_address": "<copy_from_user VA>",
                    "bus_address": "调 MMUMemNodeMap 后写回"
                  }
                }
              ],
              "shell": {
                "badge": "MMUCtlBufferMap@L1865",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          },
          {
            "label": "4/4 MMUMemNodeMap 写 STLB 4KB PTEs",
            "activeNodeIdx": 3,
            "activeEdgeIdx": -1,
            "funcKey": "hantro_mmu_c:MMUMemNodeMap",
            "mounts": [
              "array",
              "struct",
              "shell"
            ],
            "hl": [
              1560
            ],
            "note": "MMUMemNodeMap@1488 逐页写入 4KB STLB PTE（Present|Writable），将 IOVA 写入 addr.bus_address。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "u32",
                "arrayName": "stlb_ptes",
                "bound": "1024",
                "cols": 2,
                "litIdx": 0,
                "structId": "MMUNode",
                "loc": "software/linux/subsys_driver/hantro_mmu.c:1488",
                "desc": "C 数组 u32 stlb_ptes[1024]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "u32 stlb_ptes[1024]",
                "elements": [
                  {
                    "label": "[0] PTE[stlb] ★\npaddr|BIT0|BIT2",
                    "type": "u32",
                    "val": "mapped",
                    "populated": true,
                    "lit": true,
                    "structId": "MMUNode"
                  },
                  {
                    "label": "[1] PTE[stlb+1]\n下一页4KB",
                    "type": "u32",
                    "val": "mapped",
                    "populated": true
                  }
                ]
              },
              "structs": [
                {
                  "structId": "MMUNode",
                  "highlightFields": [
                    "buf_virtual_address",
                    "buf_bus_address",
                    "mtlb_start",
                    "stlb_start",
                    "page_count"
                  ],
                  "overrides": {
                    "buf_virtual_address": "<userspace VA>",
                    "mtlb_start": "IOVA[31:22]",
                    "stlb_start": "IOVA[21:12]"
                  }
                },
                {
                  "structId": "addr_desc",
                  "highlightFields": [
                    "virtual_address",
                    "bus_address",
                    "size"
                  ]
                }
              ],
              "shell": {
                "badge": "MMUMemNodeMap -> STLB 4KB PTEs",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/class/misc/hantrodec/dev=10:dyn0"
                ],
                "proc": [
                  "/proc/self/fd/3 -> /dev/hantrodec"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "hantro_axife_c",
    "name": "software/linux/subsys_driver/hantro_axife.c",
    "shortName": "hantro_axife.c",
    "path": "software/linux/subsys_driver/hantro_axife.c",
    "prov": "upstream",
    "isKernel": true,
    "lang": "Kernel C (AXI 前端接口 · AXIFEEnable)",
    "summary": "在默认 libdec24.mk (SUPPORT_VCMD_ENABLE_IP=n) 下 #ifndef HANTROVCMD_ENABLE_IP_SUPPORT 激活，由 hantrodec_probe@2675 调用 AXIFEEnable 配置 0x28/0x2C 寄存器；AXIFEFlush 实证 0 调用方。",
    "outline": [
      {
        "fn": "AXIFEEnable",
        "line": 88,
        "chainId": "ch_axife_enable",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "AXIFEFlush",
        "line": 104,
        "chainId": "ch_axife_flush",
        "beatIdx": 0,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_axife_enable": {
        "id": "ch_axife_enable",
        "title": "hantrodec_probe@L2675 -> AXIFEEnable (#ifndef HANTROVCMD_ENABLE_IP_SUPPORT)",
        "origin": {
          "kind": "kernel_internal",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "探针配置 AXIFE\n(hantrodec_probe@2675)",
          "headLabel": "H: hantro_dec.c\nhantrodec_probe@L2675",
          "summary": "默认 libdec24.mk 不定义 SUPPORT_VCMD_ENABLE_IP，故 #ifndef HANTROVCMD_ENABLE_IP_SUPPORT 生效，probe@2675 直接调用 AXIFEEnable()。",
          "triggerSteps": [
            "libdec24.mk: SUPPORT_VCMD_ENABLE_IP=n",
            "hantrodec_probe@L2675 -> AXIFEEnable(axife_hwregs)",
            "iowrite32(AXI_REG10_SW_FRONTEND_EN)"
          ],
          "libs": [],
          "targetLabel": "AXIFEEnable()"
        },
        "mounts": [
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: hantrodec_probe",
            "funcKey": "hantro_dec_c:hantrodec_probe",
            "isExternal": true,
            "sub": "L2675 若未编 ENABLE_IP\n直调 AXIFEEnable"
          },
          {
            "fn": "B: AXIFEEnable",
            "funcKey": "hantro_axife_c:AXIFEEnable",
            "sub": "hwregs + AXI_REG10_EN\n写 0x02 开启前端"
          }
        ],
        "arrows": [
          {
            "from": 0,
            "to": 1,
            "kind": "direct",
            "label": "L2675 AXIFEEnable(axife_hwregs)"
          }
        ],
        "beats": [
          {
            "label": "1/2 probe@2675 检查 ENABLE_IP 宏",
            "activeNodeIdx": 0,
            "activeEdgeIdx": 0,
            "funcKey": "hantro_dec_c:hantrodec_probe",
            "hl": [
              2675
            ],
            "note": "L2675 hantrodec_probe 在 #ifndef HANTROVCMD_ENABLE_IP_SUPPORT 编译下遍歴 axife_hwregs[i][j] 直调 AXIFEEnable()。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "volatile u8 *",
                "arrayName": "axife_hwregs",
                "bound": "MAX_SUBSYS_NUM",
                "cols": 2,
                "litIdx": 0,
                "structId": "SubsysMgr",
                "loc": "software/linux/subsys_driver/hantro_dec.c:2675",
                "desc": "C 数组 volatile u8 * axife_hwregs[MAX_SUBSYS_NUM]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "volatile u8 * axife_hwregs[MAX_SUBSYS_NUM]",
                "elements": [
                  {
                    "label": "[0] axife[0] ★\nL2675 调用 Enable",
                    "type": "volatile u8 *",
                    "val": "vcd0",
                    "populated": true,
                    "lit": true,
                    "structId": "SubsysMgr"
                  },
                  {
                    "label": "[1] unused",
                    "type": "volatile u8 *",
                    "val": "NULL",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "SubsysMgr",
                  "highlightFields": [
                    "vpu_subsys[MAX_SUBSYS_NUM]",
                    "axife_cfg[MAX_SUBSYS_NUM]",
                    "struct apbfilter_cfg apbfilter_cfg[MAX_SUBSYS_NUM][HW_CORE_MAX]"
                  ]
                }
              ],
              "shell": {
                "badge": "probe@2675 -> AXIFEEnable()",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/bus/platform/devices/c600_0000.vcd/"
                ],
                "proc": [
                  "/proc/iomem -> 0xc600_0000 verisilicon,vcd"
                ]
              }
            }
          },
          {
            "label": "2/2 AXIFEEnable 写 REG10=0x02",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "hantro_axife_c:AXIFEEnable",
            "hl": [
              95
            ],
            "note": "Clang AST + Makefile 实证：libdec24.mk 未传递 SUPPORT_VCMD_ENABLE_IP=y，Makefile 默认设为 n，因此 #ifndef HANTROVCMD_ENABLE_IP_SUPPORT 为真，probe@2675 确实调用 AXIFEEnable@88 写 0x02 到 AXI_REG10_SW_FRONTEND_EN！",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "volatile u32 *",
                "arrayName": "hwregs",
                "bound": "AXIFE_REG_COUNT",
                "cols": 2,
                "litIdx": 0,
                "structId": "SubsysMgr",
                "loc": "software/linux/subsys_driver/hantro_axife.c:88",
                "desc": "C 数组 volatile u32 * hwregs[AXIFE_REG_COUNT]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "volatile u32 * hwregs[AXIFE_REG_COUNT]",
                "elements": [
                  {
                    "label": "[10] REG10_EN ★\niowrite32(0x02)",
                    "type": "volatile u32 *",
                    "val": "0x02",
                    "populated": true,
                    "lit": true,
                    "structId": "SubsysMgr"
                  },
                  {
                    "label": "[11] REG11\nioread32 读回",
                    "type": "volatile u32 *",
                    "val": "ok",
                    "populated": true
                  }
                ]
              },
              "structs": [
                {
                  "structId": "SubsysMgr",
                  "highlightFields": [
                    "axife_cfg[MAX_SUBSYS_NUM]",
                    "struct apbfilter_cfg apbfilter_cfg[MAX_SUBSYS_NUM][HW_CORE_MAX]",
                    "platformdev"
                  ]
                }
              ],
              "shell": {
                "badge": "AXIFEEnable@L88 (实际编入并激活)",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/bus/platform/devices/c600_0000.vcd/"
                ],
                "proc": [
                  "/proc/iomem -> 0xc600_0000 verisilicon,vcd"
                ]
              }
            }
          }
        ]
      },
      "ch_axife_flush": {
        "id": "ch_axife_flush",
        "title": "AXIFEFlush (独立辅助函数 · Clang AST 0 调用方)",
        "origin": {
          "kind": "standalone",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "独立导出接口\n(AST 0调用方)",
          "headLabel": "AXIFEFlush()\n[Clang AST callers=[]]",
          "summary": "AXIFEFlush(hwregs) 在 Clang AST 扫描中在本仓库有 0 个直接调用方。",
          "triggerSteps": [
            "hantro_axife.c:104 AXIFEFlush()",
            "Clang AST callers=[] (无 probe/vcmd 调用)"
          ],
          "libs": [],
          "targetLabel": "AXIFEFlush()"
        },
        "mounts": [
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: AXIFEFlush",
            "funcKey": "hantro_axife_c:AXIFEFlush",
            "sub": "写 0x1000_0000\nClang AST callers=[]"
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 AXIFEFlush (AST 0 调用方)",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "hantro_axife_c:AXIFEFlush",
            "hl": [
              113
            ],
            "note": "AXIFEFlush@104 写 hwregs+0x2C (0x1000_0000) 发起 AXI 冲刷；在本仓库 Clang AST 扫描中 callers=[]，未从 probe 或 VCMD 路径调用。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "volatile u32 *",
                "arrayName": "hwregs",
                "bound": "AXIFE_REG_COUNT",
                "cols": 2,
                "litIdx": 0,
                "structId": "SubsysMgr",
                "loc": "software/linux/subsys_driver/hantro_axife.c:104",
                "desc": "C 数组 volatile u32 * hwregs[AXIFE_REG_COUNT]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "volatile u32 * hwregs[AXIFE_REG_COUNT]",
                "elements": [
                  {
                    "label": "[11] +0x2C ★\n0x1000_0000",
                    "type": "volatile u32 *",
                    "val": "FLUSH",
                    "populated": true,
                    "lit": true
                  },
                  {
                    "label": "[AST] callers=[]\n孤立导出函数",
                    "type": "volatile u32 *",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "SubsysMgr",
                  "highlightFields": [
                    "vpu_subsys[MAX_SUBSYS_NUM]",
                    "axife_cfg[MAX_SUBSYS_NUM]",
                    "struct apbfilter_cfg apbfilter_cfg[MAX_SUBSYS_NUM][HW_CORE_MAX]"
                  ]
                }
              ],
              "shell": {
                "badge": "AXIFEFlush@L104 (callers=[])",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/bus/platform/drivers/verisilicon,vcd/"
                ],
                "proc": [
                  "/proc/iomem -> 0xc600_0000 verisilicon,vcd"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "hantro_afbc_c",
    "name": "software/linux/subsys_driver/hantro_afbc.c",
    "shortName": "hantro_afbc.c",
    "path": "software/linux/subsys_driver/hantro_afbc.c",
    "prov": "upstream",
    "isKernel": true,
    "lang": "Kernel C (AFBCBypass · hantro_dec.c:2677 #if 0 屏蔽)",
    "summary": "Makefile 将 hantro_afbc.o 编入 ko，但其唯一引用 hantro_dec.c:2677 的 AFBCBypass() 位于 #if 0 ... #endif 内；Clang AST 实测 0 调用方。",
    "outline": [
      {
        "fn": "AFBCBypass",
        "line": 84,
        "chainId": "ch_afbc_bypass",
        "beatIdx": 0,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_afbc_bypass": {
        "id": "ch_afbc_bypass",
        "title": "AFBCBypass (#if 0 屏蔽 · Clang AST 0 调用方)",
        "origin": {
          "kind": "standalone",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "#if 0 隔离函数\n(AST 0调用方)",
          "headLabel": "AFBCBypass()\n[hantro_dec.c:2677 #if 0]",
          "summary": "hantro_afbc.o 已编入 ko，但 hantro_dec.c:2677 对 AFBCBypass() 的调用位于 #if 0 中；Clang AST 实测 0 调用方。",
          "triggerSteps": [
            "hantro_dec.c:2677 #if 0 ... AFBCBypass() #endif",
            "hantro_afbc.c:84 AFBCBypass() (Clang AST callers=[])"
          ],
          "libs": [],
          "targetLabel": "AFBCBypass() [#if 0]"
        },
        "mounts": [
          "array",
          "struct",
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: AFBCBypass",
            "funcKey": "hantro_afbc_c:AFBCBypass",
            "sub": "写 hwregs+0x20=0x2\nhantro_dec.c:2677 #if 0"
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/1 AFBCBypass (#if 0 屏蔽态)",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "hantro_afbc_c:AFBCBypass",
            "hl": [
              90
            ],
            "note": "源码实证：AFBCBypass@84 向 hwregs+0x20 写入 0x2 开启 AFBC 旁路，但在 hantro_dec.c:2677 被 #if 0 禁用，Clang AST 实测 callers=[]，绝不虚构 probe 调用边。",
            "modelState": {
              "array": {
                "profile": "libdec24",
                "cType": "volatile u8 *",
                "arrayName": "hwregs",
                "bound": "HW_CORE_MAX",
                "cols": 2,
                "litIdx": 0,
                "structId": "hantrodec_t",
                "loc": "software/linux/subsys_driver/hantro_afbc.c:84",
                "desc": "C 数组 volatile u8 * hwregs[HW_CORE_MAX]（底槽矩形 + +Z 轴凸起 3D 立方体元素）",
                "headerLabel": "volatile u8 * hwregs[HW_CORE_MAX]",
                "elements": [
                  {
                    "label": "[0] +0x20=0x2 ★\n#if 0 未调",
                    "type": "volatile u8 *",
                    "val": "if0",
                    "populated": true,
                    "lit": true,
                    "structId": "hantrodec_t"
                  },
                  {
                    "label": "[1] callers=[]\n已编入未调用",
                    "type": "volatile u8 *",
                    "val": "0",
                    "populated": false
                  }
                ]
              },
              "structs": [
                {
                  "structId": "hantrodec_t",
                  "highlightFields": [
                    "volatile u8 *hwregs[HXDEC_MAX_CORES][HW_CORE_MAX]",
                    "int hw_id[HXDEC_MAX_CORES][HW_CORE_MAX]"
                  ]
                }
              ],
              "shell": {
                "badge": "AFBCBypass (#if 0 未执行)",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/module/hantrodec/sections/"
                ],
                "proc": [
                  "/proc/iomem -> 0xc600_0000 verisilicon,vcd"
                ]
              }
            }
          }
        ]
      }
    }
  },
  {
    "id": "libdec24_proc_fs_c",
    "name": "software/linux/subsys_driver/libdec24_proc_fs.c",
    "shortName": "libdec24_proc_fs.c",
    "path": "software/linux/subsys_driver/libdec24_proc_fs.c",
    "prov": "added",
    "isKernel": true,
    "lang": "Kernel C (EXPORT_SYMBOL 备用 umap 统计 · 实际 0 调用方)",
    "summary": "提供 proc_libdec24_init (EXPORT_SYMBOL proc_vdec_init/proc_indep_pp_init -> frames_per_second/frame_pp_time)，但在 packages/ Clang AST 中 0 调用方；实际运行时由 probe@2728 调用 libdec24_umap.c。",
    "outline": [
      {
        "fn": "proc_libdec24_init",
        "line": 52,
        "chainId": "ch_proc_fs_export",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "proc_libdec24_exit",
        "line": 123,
        "chainId": "ch_proc_fs_export",
        "beatIdx": 1,
        "kind": "chain"
      },
      {
        "fn": "fps_proc_show",
        "line": 14,
        "chainId": "ch_proc_fs_show",
        "beatIdx": 0,
        "kind": "chain"
      },
      {
        "fn": "frame_time_proc_show",
        "line": 33,
        "chainId": "ch_proc_fs_show",
        "beatIdx": 1,
        "kind": "chain"
      }
    ],
    "chains": {
      "ch_proc_fs_export": {
        "id": "ch_proc_fs_export",
        "title": "proc_libdec24_init / exit (EXPORT_SYMBOL(proc_vdec_*) · AST 0 调用方)",
        "origin": {
          "kind": "standalone",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "EXPORT_SYMBOL 备用接口\n(AST 0调用方)",
          "headLabel": "proc_libdec24_init()\n[实际运行态用 libdec24_umap]",
          "summary": "EXPORT_SYMBOL(proc_vdec_init/proc_indep_pp_init) 在本仓库 Clang AST 中 0 调用方；实际由 probe@2728 调用 libdec24_umap_init()。",
          "triggerSteps": [
            "libdec24_proc_fs.c:52 proc_libdec24_init",
            "EXPORT_SYMBOL(proc_vdec_init) (callers=[])",
            "对比实调入口: hantro_dec.c:2728 libdec24_umap_init()"
          ],
          "libs": [],
          "targetLabel": "proc_libdec24_*"
        },
        "mounts": [
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: proc_libdec24_init",
            "funcKey": "libdec24_proc_fs_c:proc_libdec24_init",
            "sub": "EXPORT_SYMBOL proc_vdec_init\nAST callers=[]"
          },
          {
            "fn": "B: proc_libdec24_exit",
            "funcKey": "libdec24_proc_fs_c:proc_libdec24_exit",
            "sub": "EXPORT_SYMBOL proc_vdec_exit\n逆序注销 entry"
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/2 proc_libdec24_init (备用 EXPORT_SYMBOL)",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "libdec24_proc_fs_c:proc_libdec24_init",
            "hl": [
              80
            ],
            "note": "proc_libdec24_init@52 通过 alias 导出 proc_vdec_init / proc_indep_pp_init（建 frames_per_second / frame_pp_time）；Clang AST 实证整个 packages/ 无调用方，probe@2728 实际走 libdec24_umap_init()！",
            "modelState": {
              "shell": {
                "badge": "proc_libdec24_init (EXPORT_SYMBOL · callers=[])",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/module/hantrodec/ (proc_vdec_init 导出)"
                ],
                "proc": [
                  "/proc/umap/vdec/decode/frame_rate (libdec24_umap 实建)",
                  "/proc/umap/vdec/decode/frame_timing (libdec24_umap 实建)",
                  "/proc/umap/frames_per_second (EXPORT备用 · 未调)"
                ]
              }
            }
          },
          {
            "label": "2/2 proc_libdec24_exit 注销清理",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "libdec24_proc_fs_c:proc_libdec24_exit",
            "hl": [
              126
            ],
            "note": "proc_libdec24_exit@123 (EXPORT_SYMBOL proc_vdec_exit) 逆序注销 libdec24_frame_time_entry 与 fps_entry 并调用 umap_exit。",
            "modelState": {
              "shell": {
                "badge": "proc_libdec24_exit (EXPORT_SYMBOL · callers=[])",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/module/hantrodec/"
                ],
                "proc": [
                  "/proc/umap/vdec/"
                ]
              }
            }
          }
        ]
      },
      "ch_proc_fs_show": {
        "id": "ch_proc_fs_show",
        "title": "fps_proc_show / frame_time_proc_show (seq_file 只读回调)",
        "origin": {
          "kind": "standalone",
          "hasUserspaceApp": false,
          "hasSoChain": false,
          "headerLabel": "EXPORT_SYMBOL 备用接口\n(AST 0调用方)",
          "headLabel": "proc_libdec24_init()\n[实际运行态用 libdec24_umap]",
          "summary": "EXPORT_SYMBOL(proc_vdec_init/proc_indep_pp_init) 在本仓库 Clang AST 中 0 调用方；实际由 probe@2728 调用 libdec24_umap_init()。",
          "triggerSteps": [
            "libdec24_proc_fs.c:52 proc_libdec24_init",
            "EXPORT_SYMBOL(proc_vdec_init) (callers=[])",
            "对比实调入口: hantro_dec.c:2728 libdec24_umap_init()"
          ],
          "libs": [],
          "targetLabel": "proc_libdec24_*"
        },
        "mounts": [
          "shell"
        ],
        "nodes": [
          {
            "fn": "A: fps_proc_show",
            "funcKey": "libdec24_proc_fs_c:fps_proc_show",
            "sub": "umap_entry_desc.show\n打印 FPS 状态表头"
          },
          {
            "fn": "B: frame_time_proc_show",
            "funcKey": "libdec24_proc_fs_c:frame_time_proc_show",
            "sub": "umap_entry_desc.show\n打印单帧耗时表头"
          }
        ],
        "arrows": [],
        "beats": [
          {
            "label": "1/2 fps_proc_show 表头输出",
            "activeNodeIdx": 0,
            "activeEdgeIdx": -1,
            "funcKey": "libdec24_proc_fs_c:fps_proc_show",
            "hl": [
              18
            ],
            "note": "fps_proc_show@14 根据 HANTRODEC_DTS_COMPATIBLE 区分 PP 与 DECODER 标题后 seq_puts 输出。",
            "modelState": {
              "shell": {
                "badge": "fps_proc_show@L14",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/module/hantrodec/"
                ],
                "proc": [
                  "/proc/umap/vdec/",
                  "/proc/umap/frames_per_second (EXPORT备用 · 未调)"
                ]
              }
            }
          },
          {
            "label": "2/2 frame_time_proc_show 表头输出",
            "activeNodeIdx": 1,
            "activeEdgeIdx": -1,
            "funcKey": "libdec24_proc_fs_c:frame_time_proc_show",
            "hl": [
              37
            ],
            "note": "frame_time_proc_show@33 同理通过 seq_puts 打印 PP/DECODER 每帧耗时统计表头。",
            "modelState": {
              "shell": {
                "badge": "frame_time_proc_show@L33",
                "dev": [
                  "/dev/hantrodec [10:dyn0]"
                ],
                "sys": [
                  "/sys/module/hantrodec/"
                ],
                "proc": [
                  "/proc/umap/vdec/",
                  "/proc/umap/frame_pp_time (EXPORT备用 · 未调)"
                ]
              }
            }
          }
        ]
      }
    }
  }
];
