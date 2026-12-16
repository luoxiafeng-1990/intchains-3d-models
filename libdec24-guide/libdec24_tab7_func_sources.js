/* Auto-generated from Clang AST CodeGraph (libdec24_codegraph.json) */
window.TAB7_FUNC_SOURCES = {
  "taco_vdec_interface_c:taco_vdec_create": {
    "fn": "taco_vdec_create",
    "file": "software/ta_api/taco_vdec_interface.c",
    "line": 485,
    "endLine": 671,
    "sig": "TacoVpuDecRetStatus taco_vdec_create(TacoVidCodHandle *pVidCodHandle, TacoVpuDecParam decParam)",
    "params": [
      {
        "name": "pVidCodHandle",
        "type": "TacoVidCodHandle *"
      },
      {
        "name": "decParam",
        "type": "TacoVpuDecParam"
      }
    ],
    "callers": [
      "taco-ffmpeg/libavcodec/tamediacodec_dec.c:520",
      "taco-ffmpeg/tests/taco/old-sdk-loss-multithread.c:81"
    ],
    "callees": [
      "pthread_mutex_lock@495",
      "pthread_mutex_unlock@500",
      "taco_module_init@528",
      "TACO_WARN@584",
      "taco_vdec_create_chn@636",
      "taco_start_recv_stream@643",
      "TACO_DBG@653",
      "TACO_DBG_LEAVE@656",
      "taco_vdec_stop_recv_stream@660",
      "taco_vdec_close@661",
      "taco_module_exit@663"
    ],
    "lines": [
      [
        485,
        "TacoVpuDecRetStatus"
      ],
      [
        486,
        "taco_vdec_create(TacoVidCodHandle *pVidCodHandle, TacoVpuDecParam decParam) {"
      ],
      [
        487,
        "    TacoVpuDecRetStatus ret = 0;"
      ],
      [
        488,
        "    bool channel_created = false;"
      ],
      [
        489,
        ""
      ],
      [
        490,
        "    if(pVidCodHandle == NULL || (decParam.streamFormat != TACO_VDEC_AVC && decParam.streamFormat != TACO_VDEC_HEVC) || decParam.bsMode != TACO_VDEC_BS_MODE_FRAME){"
      ],
      [
        505,
        "    *taco_vdec_chn_idx = MAX_VDEC_CHNS;"
      ],
      [
        506,
        ""
      ],
      [
        507,
        "    for (int i = 0; i < MAX_VDEC_CHNS; i++) {"
      ],
      [
        508,
        "        if (is_vdec_chn_used[i] == false) {"
      ],
      [
        509,
        "            pthread_mutex_lock(&vdec_chn_locks[i]);"
      ],
      [
        510,
        "            is_vdec_chn_used[i] = true;"
      ],
      [
        511,
        "            capture_submit_count[i] = 0;"
      ],
      [
        512,
        "            *taco_vdec_chn_idx  = i;"
      ],
      [
        633,
        "    if(pp0_enabled[*taco_vdec_chn_idx] == false && pp1_enabled[*taco_vdec_chn_idx] == false) {"
      ],
      [
        634,
        "        pp0_enabled[*taco_vdec_chn_idx] = true;"
      ],
      [
        635,
        "    }"
      ],
      [
        636,
        "    if (taco_vdec_create_chn(*taco_vdec_chn_idx, &attr) != 0) {"
      ],
      [
        637,
        "        ret = TACO_ERR_VDEC_ERR_INIT;"
      ],
      [
        638,
        "        TACO_ERR(\"failed to create decoder channel\");"
      ],
      [
        639,
        "        goto fail;"
      ],
      [
        640,
        "    }"
      ],
      [
        641,
        ""
      ],
      [
        642,
        "    channel_created = true;"
      ],
      [
        643,
        "    if (taco_start_recv_stream(*taco_vdec_chn_idx) != 0) {"
      ],
      [
        644,
        "        ret = TACO_ERR_VDEC_ERR_SEND_FAILED;"
      ],
      [
        645,
        "        TACO_ERR(\"failed to start decoder input\\n\");"
      ],
      [
        646,
        "        goto fail;"
      ],
      [
        647,
        "    }"
      ],
      [
        669,
        "    pthread_mutex_unlock(&vdec_chn_mutex);"
      ],
      [
        670,
        "    return ret;"
      ],
      [
        671,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_interface_c:taco_vdec_decode": {
    "fn": "taco_vdec_decode",
    "file": "software/ta_api/taco_vdec_interface.c",
    "line": 869,
    "endLine": 876,
    "sig": "TacoVpuDecRetStatus taco_vdec_decode(TacoVidCodHandle handle, TacoVidStream stream)",
    "params": [
      {
        "name": "handle",
        "type": "TacoVidCodHandle"
      },
      {
        "name": "stream",
        "type": "TacoVidStream"
      }
    ],
    "callers": [
      "taco-ffmpeg/libavcodec/tamediacodec_dec.c:752",
      "taco-ffmpeg/tests/taco/dpb-cause-trace.c:86",
      "taco-ffmpeg/tests/taco/dpb-cause-trace.c:90"
    ],
    "callees": [
      "taco_capture_begin@872",
      "taco_vdec_decode_impl@873",
      "taco_capture_result@874"
    ],
    "lines": [
      [
        869,
        "TacoVpuDecRetStatus taco_vdec_decode(TacoVidCodHandle handle, TacoVidStream stream) {"
      ],
      [
        870,
        "    struct taco_capture_ticket ticket = {0, 0};"
      ],
      [
        871,
        "    if (handle && stream.buf && stream.length)"
      ],
      [
        872,
        "        ticket = taco_capture_begin(handle, stream);"
      ],
      [
        873,
        "    TacoVpuDecRetStatus ret = taco_vdec_decode_impl(handle, stream);"
      ],
      [
        874,
        "    taco_capture_result(ticket, ret);"
      ],
      [
        875,
        "    return ret;"
      ],
      [
        876,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_interface_c:taco_vdec_decode_impl": {
    "fn": "taco_vdec_decode_impl",
    "file": "software/ta_api/taco_vdec_interface.c",
    "line": 706,
    "endLine": 867,
    "sig": "static TacoVpuDecRetStatus taco_vdec_decode_impl(TacoVidCodHandle vidCodHandle, TacoVidStream vidStream)",
    "params": [
      {
        "name": "vidCodHandle",
        "type": "TacoVidCodHandle"
      },
      {
        "name": "vidStream",
        "type": "TacoVidStream"
      }
    ],
    "callers": [
      "taco_vdec_interface.c:taco_vdec_decode@873",
      "macro:func_ptr_ref@869"
    ],
    "callees": [
      "TACO_DBG_ENTER@708",
      "TACO_DBG_VERBOSE@709",
      "clock_gettime@714",
      "TACO_DBG_LEAVE@721",
      "lock_vdec_handle@726",
      "taco_vdec_chn_fatal@730",
      "pthread_mutex_unlock@731",
      "strip_trailing_zero_padding@742",
      "taco_send_stream@750",
      "is_save_stream_enabled@753",
      "snprintf@759",
      "fopen@763",
      "fwrite@765",
      "fclose@766"
    ],
    "lines": [
      [
        706,
        "static TacoVpuDecRetStatus taco_vdec_decode_impl(TacoVidCodHandle vidCodHandle,"
      ],
      [
        707,
        "                                                 TacoVidStream vidStream) {"
      ],
      [
        708,
        "    TACO_DBG_ENTER();"
      ],
      [
        709,
        "    TACO_DBG_VERBOSE(\"buf=%p, length=%u, pts=%llu, dts=%llu\","
      ],
      [
        710,
        "                     vidStream.buf, vidStream.length,"
      ],
      [
        711,
        "                     (unsigned long long)vidStream.pts, (unsigned long long)vidStream.dts);"
      ],
      [
        723,
        "    }"
      ],
      [
        724,
        ""
      ],
      [
        725,
        "    taco_vdec_u32 chn_idx;"
      ],
      [
        726,
        "    ret = lock_vdec_handle(vidCodHandle, &chn_idx, false, true);"
      ],
      [
        727,
        "    if (ret != 0) return ret;"
      ],
      [
        728,
        "    ++capture_submit_count[chn_idx];"
      ],
      [
        729,
        ""
      ],
      [
        730,
        "    if (taco_vdec_chn_fatal(chn_idx)) {"
      ],
      [
        731,
        "        pthread_mutex_unlock(&vdec_decode_delete_mutex[chn_idx]);"
      ],
      [
        732,
        "        return TACO_ERR_VDEC_RECREATE_REQUIRED;"
      ],
      [
        733,
        "    }"
      ],
      [
        734,
        ""
      ],
      [
        739,
        "    // strip trailing zero padding"
      ],
      [
        740,
        "    // 去除尾部零填充，避免被误解为无效的 NALU"
      ],
      [
        741,
        ""
      ],
      [
        742,
        "    // stream.len           = strip_trailing_zero_padding((const taco_vdec_u8 *)vidStream.buf, vidStream.length);"
      ],
      [
        743,
        ""
      ],
      [
        744,
        "    stream.end_of_frame  = 1;"
      ],
      [
        745,
        "    stream.end_of_stream = 0;"
      ],
      [
        746,
        "    stream.pts           = vidStream.pts;"
      ],
      [
        783,
        "        pthread_mutex_unlock(&vdec_decode_delete_mutex[chn_idx]);"
      ],
      [
        784,
        "        return ret;"
      ],
      [
        785,
        "    }"
      ],
      [
        786,
        "    int decode_result = taco_vdec_chn_decode(chn_idx);"
      ],
      [
        787,
        "    if (taco_vdec_chn_fatal(chn_idx)) {"
      ],
      [
        788,
        "        TACO_ERR(\"channel %u requires recreation (first fatal %d)\\n\","
      ],
      [
        789,
        "                 chn_idx, taco_vdec_chn_fatal(chn_idx));"
      ],
      [
        790,
        "        pthread_mutex_unlock(&vdec_decode_delete_mutex[chn_idx]);"
      ],
      [
        865,
        "    TACO_DBG_LEAVE(0);"
      ],
      [
        866,
        "  return 0;"
      ],
      [
        867,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_interface_c:taco_vdec_get_output": {
    "fn": "taco_vdec_get_output",
    "file": "software/ta_api/taco_vdec_interface.c",
    "line": 880,
    "endLine": 889,
    "sig": "TacoVpuDecRetStatus taco_vdec_get_output(TacoVidCodHandle vidCodHandle, TacoVidFrame frame[])",
    "params": [
      {
        "name": "vidCodHandle",
        "type": "TacoVidCodHandle"
      },
      {
        "name": "frame",
        "type": "TacoVidFrame[]"
      }
    ],
    "callers": [
      "taco-ffmpeg/libavcodec/tamediacodec_dec.c:801",
      "taco-ffmpeg/tests/taco/old-sdk-loss-multithread.c:62"
    ],
    "callees": [
      "lock_vdec_handle@884",
      "taco_vdec_get_output_locked@886",
      "pthread_mutex_unlock@887"
    ],
    "lines": [
      [
        880,
        "TacoVpuDecRetStatus"
      ],
      [
        881,
        "taco_vdec_get_output(TacoVidCodHandle vidCodHandle, TacoVidFrame frame[]) {"
      ],
      [
        882,
        "    if (!vidCodHandle || !frame) return TACO_ERR_VDEC_NULL_PTR;"
      ],
      [
        883,
        "    taco_vdec_u32 chn_idx;"
      ],
      [
        884,
        "    TacoVpuDecRetStatus ret = lock_vdec_handle(vidCodHandle, &chn_idx, true, false);"
      ],
      [
        885,
        "    if (ret != 0) return ret;"
      ],
      [
        886,
        "    ret = taco_vdec_get_output_locked(chn_idx, frame);"
      ],
      [
        887,
        "    pthread_mutex_unlock(&vdec_chn_locks[chn_idx]);"
      ],
      [
        888,
        "    return ret;"
      ],
      [
        889,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_interface_c:taco_vdec_get_output_locked": {
    "fn": "taco_vdec_get_output_locked",
    "file": "software/ta_api/taco_vdec_interface.c",
    "line": 891,
    "endLine": 996,
    "sig": "static TacoVpuDecRetStatus taco_vdec_get_output_locked(taco_vdec_u32 chn_idx, TacoVidFrame frame[])",
    "params": [
      {
        "name": "chn_idx",
        "type": "taco_vdec_u32"
      },
      {
        "name": "frame",
        "type": "TacoVidFrame[]"
      }
    ],
    "callers": [
      "taco_vdec_interface.c:taco_vdec_get_output@886",
      "macro:func_ptr_ref@880"
    ],
    "callees": [
      "TACO_DBG_ENTER@893",
      "taco_vdec_chn_fatal@910",
      "taco_vdec_get_frame@914",
      "taco_vdec_release_frame@932",
      "taco_vdec_destroy_output_ctx@943",
      "taco_vdec_fill_output_frame@948",
      "taco_vdec_try_split_dual_output@959",
      "TACO_DBG@967",
      "TACO_DBG_LEAVE@976",
      "is_save_yuv_enabled@981",
      "save_yuv_to_file@983",
      "is_save_rgb_enabled@987",
      "save_rgb_to_file@989",
      "TACO_DBG_VERBOSE@992"
    ],
    "lines": [
      [
        891,
        "static TacoVpuDecRetStatus"
      ],
      [
        892,
        "taco_vdec_get_output_locked(taco_vdec_u32 chn_idx, TacoVidFrame frame[]) {"
      ],
      [
        893,
        "    TACO_DBG_ENTER();"
      ],
      [
        894,
        "    TacoVpuDecRetStatus ret = 0;"
      ],
      [
        895,
        ""
      ],
      [
        896,
        "    if(frame == NULL) {"
      ],
      [
        911,
        "        free(pic);"
      ],
      [
        912,
        "        return TACO_ERR_VDEC_RECREATE_REQUIRED;"
      ],
      [
        913,
        "    }"
      ],
      [
        914,
        "    int get_ret = taco_vdec_get_frame(chn_idx, pic);"
      ],
      [
        915,
        "    if (get_ret == 2) {"
      ],
      [
        916,
        "        free(pic);"
      ],
      [
        917,
        "        return TACO_ERR_VDEC_OUTPUT_PROGRESS;"
      ],
      [
        918,
        "    }"
      ],
      [
        956,
        "    }"
      ],
      [
        957,
        ""
      ],
      [
        958,
        "  if (pp0_enabled[chn_idx] && pp1_enabled[chn_idx]) {"
      ],
      [
        959,
        "    if (taco_vdec_try_split_dual_output(chn_idx, ctx, frame) != 0) {"
      ],
      [
        960,
        "      TACO_ERR(\"failed to split dual PP output on channel %u\\n\", chn_idx);"
      ],
      [
        961,
        "      taco_vdec_release_frame(chn_idx, ctx->pic);"
      ],
      [
        962,
        "      taco_vdec_destroy_output_ctx(ctx, false);"
      ],
      [
        963,
        "      return TACO_ERR_VDEC_FAILURE;"
      ],
      [
        994,
        "  TACO_DBG_LEAVE(0);"
      ],
      [
        995,
        "  return 0;"
      ],
      [
        996,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_interface_c:taco_vdec_try_split_dual_output": {
    "fn": "taco_vdec_try_split_dual_output",
    "file": "software/ta_api/taco_vdec_interface.c",
    "line": 417,
    "endLine": 483,
    "sig": "static int taco_vdec_try_split_dual_output(taco_vdec_u32 chn_idx, struct taco_vdec_output_ctx *ctx, TacoVidFrame frame[])",
    "params": [
      {
        "name": "chn_idx",
        "type": "taco_vdec_u32"
      },
      {
        "name": "ctx",
        "type": "struct taco_vdec_output_ctx *"
      },
      {
        "name": "frame",
        "type": "TacoVidFrame[]"
      }
    ],
    "callers": [
      "taco_vdec_interface.c:taco_vdec_get_output_locked@959",
      "macro:func_ptr_ref@891"
    ],
    "callees": [
      "taco_vdec_split_frame_dmabuf@465",
      "taco_vdec_assign_split_frame@478"
    ],
    "lines": [
      [
        417,
        "static int taco_vdec_try_split_dual_output(taco_vdec_u32 chn_idx,"
      ],
      [
        418,
        "                                           struct taco_vdec_output_ctx *ctx,"
      ],
      [
        419,
        "                                           TacoVidFrame frame[]) {"
      ],
      [
        420,
        "    taco_u64 offset0;"
      ],
      [
        421,
        "    taco_u64 offset1;"
      ],
      [
        422,
        "    taco_u64 size0;"
      ],
      [
        462,
        "        return -1;"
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
        "    ret = taco_vdec_split_frame_dmabuf(chn_idx,"
      ],
      [
        466,
        "                                       (int)ctx->pic->pictures[0].pool_blk_id,"
      ],
      [
        467,
        "                                       offset0, size0,"
      ],
      [
        468,
        "                                       offset1, size1,"
      ],
      [
        469,
        "                                       &ctx->split_mem[0],"
      ],
      [
        475,
        "    ctx->has_split[0] = true;"
      ],
      [
        476,
        "    ctx->has_split[1] = true;"
      ],
      [
        477,
        ""
      ],
      [
        478,
        "    if (taco_vdec_assign_split_frame(&frame[0], &ctx->pic->pictures[0], &ctx->split_mem[0]) ||"
      ],
      [
        479,
        "        taco_vdec_assign_split_frame(&frame[1], &ctx->pic->pictures[1], &ctx->split_mem[1]))"
      ],
      [
        480,
        "        return -1;"
      ],
      [
        481,
        ""
      ],
      [
        482,
        "    return 0;"
      ],
      [
        483,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_interface_c:taco_vdec_reset_chn": {
    "fn": "taco_vdec_reset_chn",
    "file": "software/ta_api/taco_vdec_interface.c",
    "line": 1133,
    "endLine": 1162,
    "sig": "TacoVpuDecRetStatus taco_vdec_reset_chn(TacoVidCodHandle vidCodHandle)",
    "params": [
      {
        "name": "vidCodHandle",
        "type": "TacoVidCodHandle"
      }
    ],
    "callers": [
      "taco-ffmpeg/libavcodec/tamediacodec_dec.c:312",
      "taco-ffmpeg/libavcodec/tamediacodec_dec.c:366",
      "taco-ffmpeg/tests/taco/test-decoder-recovery-policy.py:30"
    ],
    "callees": [
      "taco_capture_event@1134",
      "lock_vdec_handle@1136",
      "taco_vdec_chn_fatal@1138",
      "pthread_mutex_unlock@1139",
      "taco_vdec_chn_has_outputs@1147",
      "taco_vdec_chn_reset@1153"
    ],
    "lines": [
      [
        1133,
        "TacoVpuDecRetStatus taco_vdec_reset_chn(TacoVidCodHandle vidCodHandle) {"
      ],
      [
        1134,
        "    taco_capture_event(vidCodHandle, \"reset-begin\", 0);"
      ],
      [
        1135,
        "    taco_vdec_u32 chn_idx;"
      ],
      [
        1136,
        "    TacoVpuDecRetStatus ret = lock_vdec_handle(vidCodHandle, &chn_idx, true, true);"
      ],
      [
        1137,
        "    if (ret != 0) return ret;"
      ],
      [
        1138,
        "    if (taco_vdec_chn_fatal(chn_idx)) {"
      ],
      [
        1139,
        "        pthread_mutex_unlock(&vdec_decode_delete_mutex[chn_idx]);"
      ],
      [
        1140,
        "        pthread_mutex_unlock(&vdec_chn_locks[chn_idx]);"
      ],
      [
        1141,
        "        taco_capture_event(vidCodHandle, \"reset-end\", TACO_ERR_VDEC_RECREATE_REQUIRED);"
      ],
      [
        1142,
        "        return TACO_ERR_VDEC_RECREATE_REQUIRED;"
      ],
      [
        1143,
        "    }"
      ],
      [
        1144,
        "    /* Retaining displayed buffers is not reliable in the current core for"
      ],
      [
        1145,
        "     * every stream/configuration. Leave the old generation intact; callers can"
      ],
      [
        1146,
        "     * release their frames and retry, or safely delete/create a replacement. */"
      ],
      [
        1147,
        "    if (taco_vdec_chn_has_outputs(chn_idx)) {"
      ],
      [
        1148,
        "        pthread_mutex_unlock(&vdec_decode_delete_mutex[chn_idx]);"
      ],
      [
        1149,
        "        pthread_mutex_unlock(&vdec_chn_locks[chn_idx]);"
      ],
      [
        1150,
        "        taco_capture_event(vidCodHandle, \"reset-end\", TACO_ERR_VDEC_BUSY);"
      ],
      [
        1151,
        "        return TACO_ERR_VDEC_BUSY;"
      ],
      [
        1152,
        "    }"
      ],
      [
        1153,
        "    if (taco_vdec_chn_reset(chn_idx) != 0) {"
      ],
      [
        1154,
        "        ret = TACO_ERR_VDEC_FAILURE;"
      ],
      [
        1155,
        "    } else {"
      ],
      [
        1156,
        "        reset_generation[chn_idx]++;"
      ],
      [
        1157,
        "    }"
      ],
      [
        1158,
        "    pthread_mutex_unlock(&vdec_decode_delete_mutex[chn_idx]);"
      ],
      [
        1159,
        "    pthread_mutex_unlock(&vdec_chn_locks[chn_idx]);"
      ],
      [
        1160,
        "    taco_capture_event(vidCodHandle, \"reset-end\", ret);"
      ],
      [
        1161,
        "    return ret;"
      ],
      [
        1162,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_chn_api_c:taco_vdec_create_chn": {
    "fn": "taco_vdec_create_chn",
    "file": "software/ta_api/taco_vdec_chn_api.c",
    "line": 799,
    "endLine": 990,
    "sig": "pthread_mutex_t taco_vdec_chn_mutex = PTHREAD_MUTEX_INITIALIZER; taco_vdec_s32 taco_vdec_create_chn(taco_vdec_u32 taco_vdec_chn_idx,const taco_vdec_chn_attr_t *attr)",
    "params": [
      {
        "name": "taco_vdec_chn_idx",
        "type": "taco_vdec_u32"
      },
      {
        "name": "attr",
        "type": "const taco_vdec_chn_attr_t *"
      }
    ],
    "callers": [
      "taco_vdec_interface.c:taco_vdec_create@636",
      "macro:func_ptr_ref@485"
    ],
    "callees": [
      "pthread_mutex_lock@801",
      "TACO_CHN_ERR@803",
      "range@803",
      "pthread_mutex_unlock@804",
      "TACO_CHN_DBG@809",
      "SetupDefaultParams@822",
      "convert_config_to_args@835",
      "taco_ParseParams@847",
      "OpenTestHooks@858",
      "DWLmemset@872",
      "SetClientByTBCfg@875",
      "fopen@878",
      "FifoInit@886",
      "sem_init@888"
    ],
    "lines": [
      [
        799,
        "taco_vdec_s32 taco_vdec_create_chn(taco_vdec_u32 taco_vdec_chn_idx,const taco_vdec_chn_attr_t *attr)"
      ],
      [
        800,
        "{"
      ],
      [
        801,
        "  pthread_mutex_lock(&taco_vdec_chn_mutex);"
      ],
      [
        802,
        "  if(taco_vdec_chn_idx >= MAX_DEC_CHANNELS || !attr) {"
      ],
      [
        803,
        "    TACO_CHN_ERR(\"decoder channel %u is out of range (max %d)\", taco_vdec_chn_idx, MAX_DEC_CHANNELS);"
      ],
      [
        804,
        "    pthread_mutex_unlock(&taco_vdec_chn_mutex);"
      ],
      [
        857,
        "  }"
      ],
      [
        858,
        "  OpenTestHooks(taco_vdec_client[taco_vdec_chn_idx]);"
      ],
      [
        859,
        "  pthread_mutex_unlock(&taco_vdec_chn_mutex);"
      ],
      [
        860,
        "  struct DecClientHandle client_if = {"
      ],
      [
        861,
        "    .client = taco_vdec_client[taco_vdec_chn_idx],"
      ],
      [
        862,
        "    .Initialized = InitializedCb,"
      ],
      [
        863,
        "    .HeadersDecoded = HeadersDecodedCb,"
      ],
      [
        864,
        "    .BufferDecoded = BufferDecodedCb,"
      ],
      [
        871,
        "  taco_vdec_client[taco_vdec_chn_idx]->max_buffers = 0;"
      ],
      [
        872,
        "  DWLmemset(taco_vdec_client[taco_vdec_chn_idx]->ext_buffers, 0, sizeof(taco_vdec_client[taco_vdec_chn_idx]->ext_buffers));"
      ],
      [
        873,
        ""
      ],
      [
        874,
        "  struct DWLInitParam dwl_params = {DWL_CLIENT_TYPE_HEVC_DEC};"
      ],
      [
        875,
        "  SetClientByTBCfg(taco_vdec_client[taco_vdec_chn_idx]);"
      ],
      [
        876,
        ""
      ],
      [
        877,
        "  if(taco_vdec_client[taco_vdec_chn_idx]->test_params.auxinfo){"
      ],
      [
        878,
        "    fp_dmv[taco_vdec_chn_idx] = fopen(\"dmv.bin\", \"wb\");"
      ],
      [
        959,
        "  config.max_temporal_layer = taco_vdec_client[taco_vdec_chn_idx]->test_params.max_temporal_layer;"
      ],
      [
        960,
        "  DWLmemcpy(config.ppu_cfg, taco_vdec_client[taco_vdec_chn_idx]->test_params.ppu_cfg, sizeof(config.ppu_cfg));"
      ],
      [
        961,
        "  DWLmemcpy(config.delogo_params, taco_vdec_client[taco_vdec_chn_idx]->test_params.delogo_params, sizeof(config.delogo_params));"
      ],
      [
        962,
        "  if (taco_internal_vdec_create_chn(codec[taco_vdec_chn_idx], &taco_vdec_client[taco_vdec_chn_idx]->decoder, &init_config, &config, &client_if)) {"
      ],
      [
        963,
        "    TACO_CHN_ERR(\"failed to create decoder channel\\n\");"
      ],
      [
        964,
        "    goto err;"
      ],
      [
        965,
        "  }"
      ],
      [
        966,
        "  taco_vdec_state[taco_vdec_chn_idx] = VDEC_STATE_CREATED;"
      ],
      [
        988,
        "  taco_vdec_client[taco_vdec_chn_idx] = NULL;"
      ],
      [
        989,
        "  return -1;"
      ],
      [
        990,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_chn_api_c:HeadersDecodedCb": {
    "fn": "HeadersDecodedCb",
    "file": "software/ta_api/taco_vdec_chn_api.c",
    "line": 422,
    "endLine": 482,
    "sig": "static void HeadersDecodedCb(ClientInst inst, struct DecSequenceInfo info, PpUnitConfig *ppu_cfg)",
    "params": [
      {
        "name": "inst",
        "type": "ClientInst"
      },
      {
        "name": "info",
        "type": "struct DecSequenceInfo"
      },
      {
        "name": "ppu_cfg",
        "type": "PpUnitConfig *"
      }
    ],
    "callers": [
      "macro:func_ptr_ref@799"
    ],
    "callees": [
      "GetVideoFormat@426",
      "UNUSED@447",
      "HeadersDecoded@479"
    ],
    "lines": [
      [
        422,
        "static void HeadersDecodedCb(ClientInst inst, struct DecSequenceInfo info, PpUnitConfig *ppu_cfg) {"
      ],
      [
        423,
        "  // struct OutFileInfo outfile_info;"
      ],
      [
        424,
        "  struct Client* client = (struct Client*)inst;"
      ],
      [
        425,
        "  u32 i = 0;"
      ],
      [
        426,
        "  u32 format = client->demuxer.GetVideoFormat(client->demuxer.inst);"
      ],
      [
        427,
        ""
      ],
      [
        428,
        "  // DEBUG_PRINT((\"[TB] NOTE: for INTERLACED stream, the resolution is of a FRAME.\\n\"));"
      ],
      [
        429,
        "  // DEBUG_PRINT("
      ],
      [
        430,
        "  //   (\"[TB] Headers: Width %d Height %d\\n\", info.pic_width, info.pic_height));"
      ],
      [
        480,
        "  client->new_hdr = 1;"
      ],
      [
        481,
        ""
      ],
      [
        482,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_chn_api_c:BufferRequestCb": {
    "fn": "BufferRequestCb",
    "file": "software/ta_api/taco_vdec_chn_api.c",
    "line": 42,
    "endLine": 105,
    "sig": "static u32 BufferRequestCb(ClientInst inst)",
    "params": [
      {
        "name": "inst",
        "type": "ClientInst"
      }
    ],
    "callers": [
      "macro:func_ptr_ref@799"
    ],
    "callees": [
      "DWLmemset@49",
      "DecGetPictureBuffersInfo@51",
      "DWLFreeBlock@64",
      "TACO_CHN_WARN@68",
      "range@68",
      "TACO_CHN_ERR@75",
      "buffers@75",
      "DWLMallocBlockCacheable@78",
      "DWL_DEVMEM_COMPARE@83",
      "DecSetPictureBuffers@100"
    ],
    "lines": [
      [
        42,
        "static u32 BufferRequestCb(ClientInst inst) {"
      ],
      [
        43,
        "  struct Client* client = (struct Client*)inst;"
      ],
      [
        44,
        ""
      ],
      [
        45,
        "  struct DWLLinearMem mem = {0};"
      ],
      [
        46,
        "  struct DecBufferInfo info;"
      ],
      [
        47,
        "  i32 i;"
      ],
      [
        48,
        ""
      ],
      [
        49,
        "  DWLmemset(&info, 0, sizeof(info));"
      ],
      [
        50,
        "  if (client->test_params.num_buffers)"
      ],
      [
        51,
        "    DecGetPictureBuffersInfo(client->decoder, &info);"
      ],
      [
        52,
        ""
      ],
      [
        53,
        "  while (1) {"
      ],
      [
        54,
        "    DWLmemset(&info, 0, sizeof(info));"
      ],
      [
        55,
        "    if (DecGetPictureBuffersInfo(client->decoder, &info) != DEC_WAITING_FOR_BUFFER)"
      ],
      [
        75,
        "        TACO_CHN_ERR(\"too many decoder buffers (limit %d)\\n\", MAX_BUFFERS);"
      ],
      [
        76,
        "        return -1;"
      ],
      [
        77,
        "      }"
      ],
      [
        78,
        "      if (DWLMallocBlockCacheable(client->dwl, info.next_buf_size, &mem) != DWL_OK){"
      ],
      [
        79,
        "        TACO_CHN_ERR(\"out of memory for decoder buffer\\n\");"
      ],
      [
        80,
        "        return -1;"
      ],
      [
        81,
        "      }"
      ],
      [
        82,
        "      for (i = 0; i < client->max_buffers; i++) {"
      ],
      [
        97,
        "        client->ext_buffers[i] = mem;"
      ],
      [
        98,
        "      }"
      ],
      [
        99,
        ""
      ],
      [
        100,
        "      if (DecSetPictureBuffers(client->decoder, &mem, 1) != DEC_WAITING_FOR_BUFFER)"
      ],
      [
        101,
        "        break;"
      ],
      [
        102,
        "    }"
      ],
      [
        103,
        "  }"
      ],
      [
        104,
        "  return 0;"
      ],
      [
        105,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_chn_api_c:BufferDecodedCb": {
    "fn": "BufferDecodedCb",
    "file": "software/ta_api/taco_vdec_chn_api.c",
    "line": 484,
    "endLine": 493,
    "sig": "static void BufferDecodedCb(ClientInst inst, struct DecInput* buffer)",
    "params": [
      {
        "name": "inst",
        "type": "ClientInst"
      },
      {
        "name": "buffer",
        "type": "struct DecInput *"
      }
    ],
    "callers": [
      "macro:func_ptr_ref@799"
    ],
    "callees": [
      "DispatchBufferForDecoding@491",
      "sched_yield@492"
    ],
    "lines": [
      [
        484,
        "static void BufferDecodedCb(ClientInst inst, struct DecInput* buffer) {"
      ],
      [
        485,
        "  struct Client* client = (struct Client*)inst;"
      ],
      [
        486,
        "  /* Pull-model: keep feeding the current AU while the demuxer is alive."
      ],
      [
        487,
        "     After ReleaseDemuxer / close, leftover COMMAND_DECODE must not parse. */"
      ],
      [
        488,
        "  if (client->demuxer.inst == NULL)"
      ],
      [
        489,
        "    return;"
      ],
      [
        490,
        "  client->eos = 0;"
      ],
      [
        491,
        "  DispatchBufferForDecoding(client, buffer);"
      ],
      [
        492,
        "  sched_yield(); //for multi instance by multi pthread"
      ],
      [
        493,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_chn_api_c:taco_vdec_chn_decode": {
    "fn": "taco_vdec_chn_decode",
    "file": "software/ta_api/taco_vdec_chn_api.c",
    "line": 1076,
    "endLine": 1094,
    "sig": "taco_vdec_s32 taco_vdec_chn_decode(taco_vdec_u32 taco_vdec_chn_idx)",
    "params": [
      {
        "name": "taco_vdec_chn_idx",
        "type": "taco_vdec_u32"
      }
    ],
    "callers": [
      "taco_vdec_interface.c:taco_vdec_decode_impl@786",
      "macro:func_ptr_ref@706"
    ],
    "callees": [
      "TACO_CHN_ERR@1081",
      "taco_internal_internal_decode@1086",
      "failed@1088",
      "ReleaseDemuxer@1089"
    ],
    "lines": [
      [
        1076,
        "taco_vdec_s32 taco_vdec_chn_decode(taco_vdec_u32 taco_vdec_chn_idx)"
      ],
      [
        1077,
        "{"
      ],
      [
        1078,
        "  if (taco_vdec_chn_idx >= MAX_DEC_CHANNELS) return -1;"
      ],
      [
        1079,
        ""
      ],
      [
        1080,
        "  if(taco_vdec_client[taco_vdec_chn_idx] == NULL){"
      ],
      [
        1081,
        "    TACO_CHN_ERR(\"decoder channel %u does not exist\", taco_vdec_chn_idx);"
      ],
      [
        1082,
        "    return -1;"
      ],
      [
        1083,
        "  }"
      ],
      [
        1084,
        ""
      ],
      [
        1085,
        "  taco_vdec_s32 ret = 0;"
      ],
      [
        1086,
        "  ret = taco_internal_internal_decode(taco_vdec_client[taco_vdec_chn_idx]->decoder);"
      ],
      [
        1087,
        "  if(ret != 0){"
      ],
      [
        1088,
        "    TACO_CHN_ERR(\"decode failed (code %d)\", ret);"
      ],
      [
        1089,
        "    ReleaseDemuxer(taco_vdec_client[taco_vdec_chn_idx]);"
      ],
      [
        1090,
        "    return ret;"
      ],
      [
        1091,
        "  }"
      ],
      [
        1092,
        "  ReleaseDemuxer(taco_vdec_client[taco_vdec_chn_idx]);"
      ],
      [
        1093,
        "  return 0;"
      ],
      [
        1094,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_chn_api_c:taco_vdec_get_frame": {
    "fn": "taco_vdec_get_frame",
    "file": "software/ta_api/taco_vdec_chn_api.c",
    "line": 1096,
    "endLine": 1485,
    "sig": "taco_vdec_s32 taco_vdec_get_frame(taco_vdec_u32 taco_vdec_chn_idx, struct DecPictures* picture)",
    "params": [
      {
        "name": "taco_vdec_chn_idx",
        "type": "taco_vdec_u32"
      },
      {
        "name": "picture",
        "type": "struct DecPictures *"
      }
    ],
    "callers": [
      "taco_vdec_interface.c:taco_vdec_get_output_locked@914",
      "macro:func_ptr_ref@891"
    ],
    "callees": [
      "TACO_CHN_DBG_ENTER@1101",
      "TACO_CHN_DBG_VERBOSE@1102",
      "taco_internal_vdec_get_frame@1106",
      "TACO_CHN_DBG_LEAVE@1115",
      "TACO_CHN_ERR@1119",
      "u@1119",
      "printf@1123",
      "taco_vdec_swap_packed_rgb888_report@1285",
      "taco_vdec_sync_dec_picture_for_cpu@1462"
    ],
    "lines": [
      [
        1096,
        "taco_vdec_s32 taco_vdec_get_frame(taco_vdec_u32 taco_vdec_chn_idx, struct DecPictures* picture)"
      ],
      [
        1097,
        "{"
      ],
      [
        1098,
        "  if (taco_vdec_chn_idx >= MAX_DEC_CHANNELS || !picture ||"
      ],
      [
        1099,
        "      !taco_vdec_client[taco_vdec_chn_idx]) return -1;"
      ],
      [
        1100,
        ""
      ],
      [
        1101,
        "  TACO_CHN_DBG_ENTER();"
      ],
      [
        1103,
        "  enum DecRet get_ret;"
      ],
      [
        1104,
        "  unsigned int skipped = 0;"
      ],
      [
        1105,
        "  do {"
      ],
      [
        1106,
        "    get_ret = (enum DecRet)taco_internal_vdec_get_frame("
      ],
      [
        1107,
        "        taco_vdec_client[taco_vdec_chn_idx]->decoder, picture);"
      ],
      [
        1108,
        "  } while (get_ret == DEC_DISCARD_INTERNAL && ++skipped < 64);"
      ],
      [
        1109,
        "  if (get_ret == DEC_DISCARD_INTERNAL)"
      ],
      [
        1110,
        "    return 2; /* Progress was made, but EOS/empty has not been observed. */"
      ],
      [
        1459,
        "  }"
      ],
      [
        1460,
        ""
      ],
      [
        1461,
        "  if (enable_pp0[taco_vdec_chn_idx] &&"
      ],
      [
        1462,
        "      taco_vdec_sync_dec_picture_for_cpu("
      ],
      [
        1463,
        "          taco_vdec_client[taco_vdec_chn_idx]->dwl,"
      ],
      [
        1464,
        "          &picture->pictures[0]) != DWL_OK) {"
      ],
      [
        1465,
        "    TACO_CHN_ERR(\"failed to make PP0 output readable by CPU\");"
      ],
      [
        1466,
        "    TACO_CHN_DBG_LEAVE(-1);"
      ],
      [
        1483,
        "  TACO_CHN_DBG_LEAVE(0);"
      ],
      [
        1484,
        "  return 0;"
      ],
      [
        1485,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_chn_api_c:taco_vdec_release_frame": {
    "fn": "taco_vdec_release_frame",
    "file": "software/ta_api/taco_vdec_chn_api.c",
    "line": 1489,
    "endLine": 1491,
    "sig": "taco_vdec_s32 taco_vdec_release_frame(taco_vdec_u32 chn_idx, struct DecPictures *picture)",
    "params": [
      {
        "name": "chn_idx",
        "type": "taco_vdec_u32"
      },
      {
        "name": "picture",
        "type": "struct DecPictures *"
      }
    ],
    "callers": [
      "taco_vdec_interface.c:taco_vdec_get_output_locked@932",
      "taco_vdec_interface.c:taco_vdec_clear_output@1041",
      "macro:func_ptr_ref@891",
      "macro:func_ptr_ref@998"
    ],
    "callees": [
      "taco_vdec_release_frame_impl@1490"
    ],
    "lines": [
      [
        1489,
        "taco_vdec_s32 taco_vdec_release_frame(taco_vdec_u32 chn_idx, struct DecPictures *picture) {"
      ],
      [
        1490,
        "  return taco_vdec_release_frame_impl(chn_idx, picture, 0);"
      ],
      [
        1491,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_chn_api_c:taco_vdec_chn_reset": {
    "fn": "taco_vdec_chn_reset",
    "file": "software/ta_api/taco_vdec_chn_api.c",
    "line": 1721,
    "endLine": 1759,
    "sig": "taco_vdec_s32 taco_vdec_chn_reset(taco_vdec_u32 taco_vdec_chn_idx)",
    "params": [
      {
        "name": "taco_vdec_chn_idx",
        "type": "taco_vdec_u32"
      }
    ],
    "callers": [
      "taco_vdec_interface.c:taco_vdec_reset_chn@1153",
      "macro:func_ptr_ref@1133"
    ],
    "callees": [
      "TACO_CHN_ERR@1725",
      "d@1736",
      "ReleaseDemuxer@1748",
      "taco_internal_vdec_chn_reset@1751",
      "TACO_CHN_DBG@1757"
    ],
    "lines": [
      [
        1721,
        "taco_vdec_s32 taco_vdec_chn_reset(taco_vdec_u32 taco_vdec_chn_idx){"
      ],
      [
        1722,
        "  taco_vdec_s32 ret;"
      ],
      [
        1723,
        ""
      ],
      [
        1724,
        "  if(taco_vdec_chn_idx >= MAX_DEC_CHANNELS){"
      ],
      [
        1725,
        "    TACO_CHN_ERR(\"chn_idx %u out of range\", taco_vdec_chn_idx);"
      ],
      [
        1726,
        "    return -1;"
      ],
      [
        1727,
        "  }"
      ],
      [
        1728,
        ""
      ],
      [
        1729,
        "  if(taco_vdec_client[taco_vdec_chn_idx] == NULL){"
      ],
      [
        1730,
        "    TACO_CHN_ERR(\"decoder channel does not exist\");"
      ],
      [
        1731,
        "    return -1;"
      ],
      [
        1732,
        "  }"
      ],
      [
        1733,
        ""
      ],
      [
        1734,
        "  if(taco_vdec_state[taco_vdec_chn_idx] != VDEC_STATE_STARTED &&"
      ],
      [
        1735,
        "     taco_vdec_state[taco_vdec_chn_idx] != VDEC_STATE_FLUSHED){"
      ],
      [
        1736,
        "    TACO_CHN_ERR(\"invalid state: %d (expected STARTED/FLUSHED)\","
      ],
      [
        1737,
        "                 taco_vdec_state[taco_vdec_chn_idx]);"
      ],
      [
        1738,
        "    return -1;"
      ],
      [
        1739,
        "  }"
      ],
      [
        1740,
        ""
      ],
      [
        1741,
        "  /* Only these codecs retain PP output buffers across AbortAfter. */"
      ],
      [
        1742,
        "  if (codec[taco_vdec_chn_idx] != DEC_H264 && codec[taco_vdec_chn_idx] != DEC_HEVC) {"
      ],
      [
        1743,
        "    TACO_CHN_ERR(\"reset with retained output is unsupported for codec %d\","
      ],
      [
        1744,
        "                 codec[taco_vdec_chn_idx]);"
      ],
      [
        1745,
        "    return -1;"
      ],
      [
        1746,
        "  }"
      ],
      [
        1747,
        ""
      ],
      [
        1748,
        "  ReleaseDemuxer(taco_vdec_client[taco_vdec_chn_idx]);"
      ],
      [
        1749,
        "  taco_vdec_client[taco_vdec_chn_idx]->eos = 0;"
      ],
      [
        1750,
        ""
      ],
      [
        1751,
        "  ret = taco_internal_vdec_chn_reset(taco_vdec_client[taco_vdec_chn_idx]->decoder);"
      ],
      [
        1752,
        "  if(ret != 0){"
      ],
      [
        1753,
        "    TACO_CHN_ERR(\"taco_internal_vdec_chn_reset failed: ret=%d\", ret);"
      ],
      [
        1754,
        "    return ret;"
      ],
      [
        1755,
        "  }"
      ],
      [
        1756,
        "  taco_vdec_state[taco_vdec_chn_idx] = VDEC_STATE_STARTED;"
      ],
      [
        1757,
        "  TACO_CHN_DBG(\"chn %u reset, state=STARTED\", taco_vdec_chn_idx);"
      ],
      [
        1758,
        "  return 0;"
      ],
      [
        1759,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_capture_c:taco_capture_result": {
    "fn": "taco_capture_result",
    "file": "software/ta_api/taco_vdec_capture.c",
    "line": 543,
    "endLine": 555,
    "sig": "} void taco_capture_result(struct taco_capture_ticket ticket, int status)",
    "params": [
      {
        "name": "ticket",
        "type": "struct taco_capture_ticket"
      },
      {
        "name": "status",
        "type": "int"
      }
    ],
    "callers": [
      "taco_vdec_interface.c:taco_vdec_decode@874",
      "macro:func_ptr_ref@869"
    ],
    "callees": [
      "pthread_mutex_lock@545",
      "lookup@546",
      "trigger_locked@550",
      "allocate_record@551",
      "enqueue@552",
      "pthread_mutex_unlock@554"
    ],
    "lines": [
      [
        543,
        "void taco_capture_result(struct taco_capture_ticket ticket, int status) {"
      ],
      [
        544,
        "    if (!ticket.capture) return;"
      ],
      [
        545,
        "    pthread_mutex_lock(&capture_lock);"
      ],
      [
        546,
        "    struct capture *c = lookup(ticket.capture);"
      ],
      [
        547,
        "    if (c && !c->stopping) {"
      ],
      [
        548,
        "        if (c->options.mode == TACO_CAPTURE_EVENT &&"
      ],
      [
        549,
        "            (status == TACO_ERR_VDEC_RECREATE_REQUIRED || status == TACO_ERR_VDEC_ERR_HUNG ||"
      ],
      [
        550,
        "             status == TACO_ERR_VDEC_FAILURE)) trigger_locked(c, TACO_CAPTURE_TRIGGER_FATAL);"
      ],
      [
        551,
        "        struct record *r = allocate_record(c, 0, ticket.submit);"
      ],
      [
        552,
        "        if (r) { r->type = 1; r->submit = ticket.submit; r->status = status; enqueue(c, r); }"
      ],
      [
        553,
        "    }"
      ],
      [
        554,
        "    pthread_mutex_unlock(&capture_lock);"
      ],
      [
        555,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_capture_c:trigger_locked": {
    "fn": "trigger_locked",
    "file": "software/ta_api/taco_vdec_capture.c",
    "line": 168,
    "endLine": 180,
    "sig": "} static int trigger_locked(struct capture *c, uint32_t reason)",
    "params": [
      {
        "name": "c",
        "type": "struct capture *"
      },
      {
        "name": "reason",
        "type": "uint32_t"
      }
    ],
    "callers": [
      "taco_vdec_capture.c:taco_capture_result@550",
      "taco_vdec_capture.c:taco_vdec_capture_trigger@560",
      "macro:func_ptr_ref@543",
      "macro:func_ptr_ref@556"
    ],
    "callees": [
      "monotonic_ns@172",
      "trim_history@173",
      "pthread_cond_broadcast@178"
    ],
    "lines": [
      [
        168,
        "static int trigger_locked(struct capture *c, uint32_t reason) {"
      ],
      [
        169,
        "    if (c->options.mode != TACO_CAPTURE_EVENT) return -EINVAL;"
      ],
      [
        170,
        "    if (c->trigger_reason) return -EALREADY;"
      ],
      [
        171,
        "    if (c->stopping) return -EPIPE;"
      ],
      [
        172,
        "    uint64_t now = monotonic_ns();"
      ],
      [
        173,
        "    trim_history(c, now, 0);"
      ],
      [
        174,
        "    c->trigger_reason = reason;"
      ],
      [
        175,
        "    c->trigger_ns = now;"
      ],
      [
        176,
        "    c->deadline_ns = now + (uint64_t)c->options.post_ms * 1000000;"
      ],
      [
        177,
        "    c->info.full_session = 0;"
      ],
      [
        178,
        "    pthread_cond_broadcast(&capture_changed);"
      ],
      [
        179,
        "    return 0;"
      ],
      [
        180,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_capture_c:taco_vdec_capture_trigger": {
    "fn": "taco_vdec_capture_trigger",
    "file": "software/ta_api/taco_vdec_capture.c",
    "line": 556,
    "endLine": 563,
    "sig": "} int taco_vdec_capture_trigger(TacoVdecCaptureId id, uint32_t reason)",
    "params": [
      {
        "name": "id",
        "type": "TacoVdecCaptureId"
      },
      {
        "name": "reason",
        "type": "uint32_t"
      }
    ],
    "callers": [
      "taco-ffmpeg/libavcodec/tamediacodec_dec.c:191"
    ],
    "callees": [
      "pthread_mutex_lock@558",
      "lookup@559",
      "trigger_locked@560",
      "pthread_mutex_unlock@561"
    ],
    "lines": [
      [
        556,
        "int taco_vdec_capture_trigger(TacoVdecCaptureId id, uint32_t reason) {"
      ],
      [
        557,
        "    if (reason < TACO_CAPTURE_TRIGGER_MANUAL || reason > TACO_CAPTURE_TRIGGER_NO_OUTPUT) return -EINVAL;"
      ],
      [
        558,
        "    pthread_mutex_lock(&capture_lock);"
      ],
      [
        559,
        "    struct capture *c = lookup(id);"
      ],
      [
        560,
        "    int ret = c ? trigger_locked(c, reason) : -ENOENT;"
      ],
      [
        561,
        "    pthread_mutex_unlock(&capture_lock);"
      ],
      [
        562,
        "    return ret;"
      ],
      [
        563,
        "}"
      ]
    ],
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
    }
  },
  "taco_vdec_capture_c:taco_vdec_capture_wait": {
    "fn": "taco_vdec_capture_wait",
    "file": "software/ta_api/taco_vdec_capture.c",
    "line": 596,
    "endLine": 613,
    "sig": "} int taco_vdec_capture_wait(TacoVdecCaptureId id, uint32_t timeout_ms)",
    "params": [
      {
        "name": "id",
        "type": "TacoVdecCaptureId"
      },
      {
        "name": "timeout_ms",
        "type": "uint32_t"
      }
    ],
    "callers": [
      "taco-ffmpeg/libavcodec/tamediacodec_dec.c:1068"
    ],
    "callees": [
      "clock_gettime@598",
      "pthread_mutex_lock@602",
      "lookup@603",
      "pthread_cond_timedwait@606",
      "pthread_mutex_unlock@611"
    ],
    "lines": [
      [
        596,
        "int taco_vdec_capture_wait(TacoVdecCaptureId id, uint32_t timeout_ms) {"
      ],
      [
        597,
        "    struct timespec until;"
      ],
      [
        598,
        "    clock_gettime(CLOCK_MONOTONIC, &until);"
      ],
      [
        599,
        "    until.tv_sec += timeout_ms / 1000;"
      ],
      [
        600,
        "    until.tv_nsec += (long)(timeout_ms % 1000) * 1000000;"
      ],
      [
        601,
        "    if (until.tv_nsec >= 1000000000) { ++until.tv_sec; until.tv_nsec -= 1000000000; }"
      ],
      [
        602,
        "    pthread_mutex_lock(&capture_lock);"
      ],
      [
        603,
        "    struct capture *c = lookup(id);"
      ],
      [
        604,
        "    int ret = c ? 0 : ENOENT;"
      ],
      [
        605,
        "    while (c && !c->done && !ret) {"
      ],
      [
        606,
        "        ret = pthread_cond_timedwait(&capture_changed, &capture_lock, &until);"
      ],
      [
        607,
        "        c = lookup(id);"
      ],
      [
        608,
        "        if (!c) ret = ENOENT;"
      ],
      [
        609,
        "    }"
      ],
      [
        610,
        "    if (!ret && c) ret = c->info.error;"
      ],
      [
        611,
        "    pthread_mutex_unlock(&capture_lock);"
      ],
      [
        612,
        "    return -ret;"
      ],
      [
        613,
        "}"
      ]
    ],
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
    }
  },
  "taco_pp_internal_c:taco_PP0_internal_process_optimized": {
    "fn": "taco_PP0_internal_process_optimized",
    "file": "software/ta_api/taco_pp_internal.c",
    "line": 3352,
    "endLine": 3993,
    "sig": "taco_ppdec_u32 taco_PP0_internal_process_optimized(const taco_pp_config0_t *config, const taco_input_buffer_t *in_buffer, taco_output_buffer_t *out_buffer)",
    "params": [
      {
        "name": "config",
        "type": "const taco_pp_config0_t *"
      },
      {
        "name": "in_buffer",
        "type": "const taco_input_buffer_t *"
      },
      {
        "name": "out_buffer",
        "type": "taco_output_buffer_t *"
      }
    ],
    "callers": [
      "taco_pp_api.c:taco_pp0_process@339",
      "macro:func_ptr_ref@328"
    ],
    "callees": [
      "register_cleanup_on_exit@3357",
      "get_or_create_instance@3360",
      "DWLInit@3374",
      "release_instance_ref@3377",
      "VCDecInit@3384",
      "DWLRelease@3387",
      "DWLmemset@3403",
      "convert_config0_to_args@3439",
      "config@3440",
      "printf@3440",
      "SetupDefaultParams@3451",
      "strcmp@3460",
      "PrintUsage@3461",
      "strncmp@3470"
    ],
    "lines": [
      [
        3352,
        "taco_ppdec_u32"
      ],
      [
        3353,
        "taco_PP0_internal_process_optimized(const taco_pp_config0_t *config,"
      ],
      [
        3354,
        "                                    const taco_input_buffer_t *in_buffer,"
      ],
      [
        3355,
        "                                    taco_output_buffer_t *out_buffer) {"
      ],
      [
        3356,
        "  /* register cleanup on exit */"
      ],
      [
        3357,
        "  register_cleanup_on_exit();"
      ],
      [
        3358,
        ""
      ],
      [
        3359,
        "  /* get or create instance */"
      ],
      [
        3360,
        "  taco_pp_instance_t *inst = get_or_create_instance(config);"
      ],
      [
        3361,
        "  if (!inst) {"
      ],
      [
        3362,
        "    TA_LOG_MODULE_ERROR(\"dec.pp\", \"no free post-process instance available\\n\");"
      ],
      [
        3363,
        "    return -1;"
      ],
      [
        3364,
        "  }"
      ],
      [
        3365,
        "  /* initialize pp_inst if not initialized */"
      ],
      [
        3366,
        "  if (!inst->initialized) {"
      ],
      [
        3367,
        "    struct DWLInitParam dwl_init = {DWL_CLIENT_TYPE_ST_PP};"
      ],
      [
        3368,
        "    struct DecInitConfig init_config;"
      ],
      [
        3369,
        "    enum DecRet ret;"
      ],
      [
        3370,
        ""
      ],
      [
        3371,
        "    // 初始化DWL"
      ],
      [
        3372,
        "    dwl_init.dec_dev = \"/dev/hantrodec_pp\";"
      ],
      [
        3373,
        "    dwl_init.mem_dev = \"/dev/mem\";"
      ],
      [
        3374,
        "    inst->dwl        = (void *)DWLInit(&dwl_init);"
      ],
      [
        3375,
        "    if (!inst->dwl) {"
      ],
      [
        3376,
        "      TA_LOG_MODULE_ERROR(\"dec.pp\", \"post-process device open failed\\n\");"
      ],
      [
        3893,
        "  }"
      ],
      [
        3894,
        ""
      ],
      [
        3895,
        "  /* call API function to perform decoding */"
      ],
      [
        3896,
        "  ret = VCDecDecode(inst->vpp_inst, NULL, NULL);"
      ],
      [
        3897,
        "  if (ret != DEC_OK) {"
      ],
      [
        3898,
        "    TA_LOG_MODULE_ERROR(\"dec.pp\", \"[TB] PP DECODE FAILED\\n\");"
      ],
      [
        3899,
        "    goto error;"
      ],
      [
        3900,
        "  }"
      ],
      [
        3991,
        "  }"
      ],
      [
        3992,
        "  return -1;"
      ],
      [
        3993,
        "}"
      ]
    ],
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
    }
  },
  "taco_pp_internal_c:taco_PP1_internal_process_optimized": {
    "fn": "taco_PP1_internal_process_optimized",
    "file": "software/ta_api/taco_pp_internal.c",
    "line": 5016,
    "endLine": 5598,
    "sig": "taco_ppdec_u32 taco_PP1_internal_process_optimized(const taco_pp_config1_t *config, const taco_input_buffer_t *in_buffer, taco_output_buffer_t *out_buffer)",
    "params": [
      {
        "name": "config",
        "type": "const taco_pp_config1_t *"
      },
      {
        "name": "in_buffer",
        "type": "const taco_input_buffer_t *"
      },
      {
        "name": "out_buffer",
        "type": "taco_output_buffer_t *"
      }
    ],
    "callers": [
      "taco_pp_api.c:taco_pp1_process@358",
      "macro:func_ptr_ref@347"
    ],
    "callees": [
      "register_cleanup_on_exit@5021",
      "get_or_create_pp1_instance@5024",
      "PP1@5026",
      "DWLmemset@5037",
      "release_pp1_instance_ref@5069",
      "convert_config1_to_args@5072",
      "printf@5073",
      "SetupDefaultParams@5083",
      "strncmp@5093",
      "atoi@5094",
      "strcpy@5100",
      "strcmp@5128",
      "taco_ParseParams@5181",
      "PrintUsage@5184"
    ],
    "lines": [
      [
        5016,
        "taco_ppdec_u32"
      ],
      [
        5017,
        "taco_PP1_internal_process_optimized(const taco_pp_config1_t *config,"
      ],
      [
        5018,
        "                                    const taco_input_buffer_t *in_buffer,"
      ],
      [
        5019,
        "                                    taco_output_buffer_t *out_buffer) {"
      ],
      [
        5020,
        "  /* register cleanup on exit */"
      ],
      [
        5021,
        "  register_cleanup_on_exit();"
      ],
      [
        5022,
        ""
      ],
      [
        5023,
        "  /* Use PP1 dedicated pool system */"
      ],
      [
        5024,
        "  taco_pp1_instance_t *inst = get_or_create_pp1_instance(config);"
      ],
      [
        5025,
        "  if (!inst) {"
      ],
      [
        5026,
        "    TA_LOG_MODULE_ERROR(\"dec.pp\", \"no free PP1 (RGB convert) instance available\\n\");"
      ],
      [
        5027,
        "    return -1;"
      ],
      [
        5028,
        "  }"
      ],
      [
        5505,
        "  }"
      ],
      [
        5506,
        ""
      ],
      [
        5507,
        "  /* call API function to perform decoding */"
      ],
      [
        5508,
        "  ret = VCDecDecode(inst->vpp_inst, NULL, NULL);"
      ],
      [
        5509,
        "  if (ret != DEC_OK) {"
      ],
      [
        5510,
        "    TA_LOG_MODULE_ERROR(\"dec.pp\", \"[TB] PP DECODE FAILED\\n\");"
      ],
      [
        5511,
        "    goto error;"
      ],
      [
        5512,
        "  }"
      ],
      [
        5596,
        "  release_pp1_instance_ref(inst);"
      ],
      [
        5597,
        "  return -1;"
      ],
      [
        5598,
        "}"
      ]
    ],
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
    }
  },
  "vcdecapi_c:VCDecInit": {
    "fn": "VCDecInit",
    "file": "software/source/common/vcdecapi.c",
    "line": 531,
    "endLine": 1062,
    "sig": "enum DecRet VCDecInit(const void** inst, struct DecInitConfig *init_config)",
    "params": [
      {
        "name": "inst",
        "type": "const void **"
      },
      {
        "name": "init_config",
        "type": "struct DecInitConfig *"
      }
    ],
    "callers": [
      "taco_pp_internal.c:initialize_instance@541",
      "taco_pp_internal.c:initialize_pp1_instance@1161",
      "taco_pp_internal.c:taco_PP0_internal_process@2797",
      "taco_pp_internal.c:taco_PP0_internal_process_optimized@3384",
      "macro:func_ptr_ref@509",
      "macro:func_ptr_ref@1138"
    ],
    "callees": [
      "APITRACE@532",
      "VCDecTraceMsg@532",
      "APITRACEERR@534",
      "ParseDecInitConfig@537",
      "DWLmalloc@549",
      "DWLmemset@552",
      "strncpy@662",
      "DWLfree@1025",
      "SwActivityTraceInit@1031",
      "InitializeRandom@1036",
      "fopen@1045",
      "fwrite@1051",
      "ParseDecRet@1060"
    ],
    "lines": [
      [
        531,
        "enum DecRet VCDecInit(const void** inst, struct DecInitConfig *init_config) {"
      ],
      [
        532,
        "  APITRACE(\"%s\\n\",\"VCDecInit#\");"
      ],
      [
        533,
        "  if (init_config == NULL) {"
      ],
      [
        534,
        "    APITRACEERR(\"%s\\n\",\"VDEC can't decode in DEC_PARAM_ERROR\");"
      ],
      [
        535,
        "    return DEC_PARAM_ERROR;"
      ],
      [
        536,
        "  }"
      ],
      [
        630,
        "    vcdec->VCDecGetInfo = VCDecH264GetInfo;"
      ],
      [
        631,
        "    vcdec->VCDecSetInfo = VCDecH264SetInfo;"
      ],
      [
        632,
        "#ifdef ENABLE_TACO_H264_SUPPORT "
      ],
      [
        633,
        "    vcdec->VCDecDecode = taco_VCDecH264Decode;"
      ],
      [
        634,
        "#else"
      ],
      [
        635,
        "    vcdec->VCDecDecode = VCDecH264Decode;"
      ],
      [
        636,
        "#endif"
      ],
      [
        637,
        "    vcdec->VCDecNextPicture = VCDecH264NextPicture;"
      ],
      [
        798,
        "    file_name = \"random_error.jpeg\";"
      ],
      [
        799,
        "#endif"
      ],
      [
        800,
        "    vcdec->VCDecInit = VCDecJpegInit;"
      ],
      [
        801,
        "    vcdec->VCDecGetInfo = VCDecJpegGetInfo;"
      ],
      [
        802,
        "    vcdec->VCDecSetInfo = VCDecJpegSetInfo;"
      ],
      [
        803,
        "    vcdec->VCDecDecode = VCDecJpegDecode;"
      ],
      [
        804,
        "    vcdec->VCDecNextPicture = VCDecJpegNextPicture;"
      ],
      [
        805,
        "    vcdec->VCDecPictureConsumed = VCDecJpegPictureConsumed;"
      ],
      [
        806,
        "    vcdec->VCDecEndOfStream = VCDecJpegEndOfStream;"
      ],
      [
        807,
        "    vcdec->VCDecGetBufferInfo = VCDecJpegGetBufferInfo;"
      ],
      [
        1060,
        "  APITRACE(\"VCDecInit# %s\",ParseDecRet(rv));"
      ],
      [
        1061,
        "  return rv;"
      ],
      [
        1062,
        "}"
      ]
    ],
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
    }
  },
  "vcdecapi_c:VCDecDecode": {
    "fn": "VCDecDecode",
    "file": "software/source/common/vcdecapi.c",
    "line": 1091,
    "endLine": 1294,
    "sig": "enum DecRet VCDecDecode(void *inst, struct DecOutput* output, struct DecInputParameters* param)",
    "params": [
      {
        "name": "inst",
        "type": "void *"
      },
      {
        "name": "output",
        "type": "struct DecOutput *"
      },
      {
        "name": "param",
        "type": "struct DecInputParameters *"
      }
    ],
    "callers": [
      "taco_pp_internal.c:taco_PP0_internal_process@3196",
      "taco_pp_internal.c:taco_PP0_internal_process_optimized@3896",
      "taco_pp_internal.c:taco_PP1_internal_process@4882",
      "taco_pp_internal.c:taco_PP1_internal_process_optimized@5508",
      "macro:func_ptr_ref@2311",
      "macro:func_ptr_ref@3352"
    ],
    "callees": [
      "APITRACE@1092",
      "VCDecTraceMsg@1092",
      "StackStatInit@1105",
      "ParseDecInputParameters@1108",
      "APITRACEDEBUG@1109",
      "RandomizePacketLoss@1116",
      "APITRACEERR@1117",
      "error@1117",
      "stream_consumed_callback@1126",
      "stream@1132",
      "RandomizeU32@1141",
      "RandomizeBitSwapInStream@1171",
      "SwActivityTraceStartDec@1182",
      "fprintf@1188"
    ],
    "lines": [
      [
        1091,
        "enum DecRet VCDecDecode(void *inst, struct DecOutput* output, struct DecInputParameters* param) {"
      ],
      [
        1092,
        "  APITRACE(\"%s\\n\",\"VCDecDecode#\");"
      ],
      [
        1093,
        "  VCDecInst *vcdec = (VCDecInst *)inst;"
      ],
      [
        1094,
        "  enum DecRet rv = DEC_PARAM_ERROR;"
      ],
      [
        1095,
        "#ifdef USE_RANDOM_ERROR_TEST"
      ],
      [
        1096,
        "  u32 input_data_len = 0;"
      ],
      [
        1103,
        "  PERFORMANCE_STATIC_START(decode_pre_hw);"
      ],
      [
        1104,
        ""
      ],
      [
        1105,
        "  StackStatInit();"
      ],
      [
        1106,
        "  if (vcdec != NULL && vcdec->VCDecDecode != NULL) {"
      ],
      [
        1107,
        "    if (vcdec->codec != DEC_PPDEC) {"
      ],
      [
        1108,
        "      ParseDecInputParameters(param);"
      ],
      [
        1109,
        "      APITRACEDEBUG(\"VCDecDecode# Input strm_len: %lu\\n\",param->strm_len);"
      ],
      [
        1110,
        "#ifdef USE_RANDOM_ERROR_TEST"
      ],
      [
        1292,
        "  PERFORMANCE_STATIC_END(decode_total);"
      ],
      [
        1293,
        "  return rv;"
      ],
      [
        1294,
        "}"
      ]
    ],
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
    }
  },
  "vcdecapi_c:taco_VCDecH264Decode": {
    "fn": "taco_VCDecH264Decode",
    "file": "software/source/common/vcdecapi.c",
    "line": 2405,
    "endLine": 2450,
    "sig": "static enum DecRet taco_VCDecH264Decode(VCDecInst *vcdec, struct DecOutput* output, struct DecInputParameters* param) __attribute__((unused)); static enum DecRet taco_VCDecH264Decode(VCDecInst *vcdec, struct DecOutput* output, struct DecInputParameters* param)",
    "params": [
      {
        "name": "vcdec",
        "type": "VCDecInst *"
      },
      {
        "name": "output",
        "type": "struct DecOutput *"
      },
      {
        "name": "param",
        "type": "struct DecInputParameters *"
      }
    ],
    "callers": [
      "macro:func_ptr_ref@531"
    ],
    "callees": [
      "DWLmemset@2409",
      "TODO@2426",
      "taco_H264DecDecode@2428"
    ],
    "lines": [
      [
        2405,
        " static enum DecRet taco_VCDecH264Decode(VCDecInst *vcdec, struct DecOutput* output, struct DecInputParameters* param) {"
      ],
      [
        2406,
        "  enum DecRet rv;"
      ],
      [
        2407,
        "  H264DecInput H264_input;"
      ],
      [
        2408,
        "  struct DecOutput H264_output;"
      ],
      [
        2409,
        "  DWLmemset(&H264_input, 0, sizeof(H264_input));"
      ],
      [
        2410,
        "  DWLmemset(&H264_output, 0, sizeof(H264_output));"
      ],
      [
        2425,
        ""
      ],
      [
        2426,
        "  /* TODO(vmr): H264 must not acquire the resources automatically after"
      ],
      [
        2427,
        "   *            successful header decoding. */"
      ],
      [
        2428,
        "  rv = taco_H264DecDecode(vcdec->inst, &H264_input, &H264_output);"
      ],
      [
        2429,
        "  output->strm_curr_pos = H264_output.strm_curr_pos;"
      ],
      [
        2430,
        "  output->strm_curr_bus_address = H264_output.strm_curr_bus_address;"
      ],
      [
        2431,
        "  output->data_left = H264_output.data_left;"
      ],
      [
        2432,
        "  if (param->low_latency) {"
      ],
      [
        2448,
        "  }"
      ],
      [
        2449,
        "  return rv;"
      ],
      [
        2450,
        "}"
      ]
    ],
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
    }
  },
  "vcdecapi_c:VCDecJpegDecode": {
    "fn": "VCDecJpegDecode",
    "file": "software/source/common/vcdecapi.c",
    "line": 3815,
    "endLine": 3842,
    "sig": "static enum DecRet VCDecJpegDecode(VCDecInst *vcdec, struct DecOutput* output, struct DecInputParameters* param)",
    "params": [
      {
        "name": "vcdec",
        "type": "VCDecInst *"
      },
      {
        "name": "output",
        "type": "struct DecOutput *"
      },
      {
        "name": "param",
        "type": "struct DecInputParameters *"
      }
    ],
    "callers": [
      "macro:func_ptr_ref@531"
    ],
    "callees": [
      "DWLmemset@3819",
      "JpegDecDecode@3836"
    ],
    "lines": [
      [
        3815,
        "static enum DecRet VCDecJpegDecode(VCDecInst *vcdec, struct DecOutput* output, struct DecInputParameters* param) {"
      ],
      [
        3816,
        "  enum DecRet rv;"
      ],
      [
        3817,
        "  JpegDecInput jpeg_in;"
      ],
      [
        3818,
        "  JpegDecOutput jpeg_out;"
      ],
      [
        3819,
        "  DWLmemset(&jpeg_in, 0, sizeof(jpeg_in));"
      ],
      [
        3820,
        "  DWLmemset(&jpeg_out, 0, sizeof(jpeg_out));"
      ],
      [
        3821,
        ""
      ],
      [
        3822,
        "  jpeg_in.stream_buffer = param->stream_buffer;"
      ],
      [
        3823,
        "  jpeg_in.stream_length = param->strm_len;"
      ],
      [
        3824,
        "  jpeg_in.buffer_size = param->buffer_size;"
      ],
      [
        3825,
        "  jpeg_in.dec_image_type = param->dec_image_type;"
      ],
      [
        3826,
        "  jpeg_in.slice_mb_set = param->slice_mb_set;"
      ],
      [
        3827,
        "  jpeg_in.ri_count = param->ri_count;"
      ],
      [
        3828,
        "  jpeg_in.ri_array = param->ri_array;"
      ],
      [
        3829,
        "  jpeg_in.picture_buffer_y = param->picture_buffer_y;"
      ],
      [
        3830,
        "  jpeg_in.picture_buffer_cb_cr = param->picture_buffer_cb_cr;"
      ],
      [
        3831,
        "  jpeg_in.picture_buffer_cr = param->picture_buffer_cr;"
      ],
      [
        3832,
        "  jpeg_in.p_user_data = param->p_user_data;"
      ],
      [
        3833,
        "  jpeg_in.stream = param->stream;"
      ],
      [
        3834,
        "  jpeg_in.dec_ctrl = param->dec_ctrl;"
      ],
      [
        3835,
        ""
      ],
      [
        3836,
        "  rv = JpegDecDecode(vcdec->inst, &jpeg_in, &jpeg_out);"
      ],
      [
        3837,
        "  /* do not support output in here. */"
      ],
      [
        3838,
        "  output->strm_curr_pos = jpeg_out.output.strm_curr_pos;"
      ],
      [
        3839,
        "  output->strm_curr_bus_address = jpeg_out.output.strm_curr_bus_address;"
      ],
      [
        3840,
        "  output->data_left = jpeg_out.output.data_left;"
      ],
      [
        3841,
        "  return rv;"
      ],
      [
        3842,
        "}"
      ]
    ],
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
    }
  },
  "vcdecapi_c:VCDecNextPicture": {
    "fn": "VCDecNextPicture",
    "file": "software/source/common/vcdecapi.c",
    "line": 1296,
    "endLine": 1307,
    "sig": "enum DecRet VCDecNextPicture(void *inst, struct DecPictures* pic)",
    "params": [
      {
        "name": "inst",
        "type": "void *"
      },
      {
        "name": "pic",
        "type": "struct DecPictures *"
      }
    ],
    "callers": [
      "taco_pp_internal.c:taco_PP0_internal_process@3202",
      "taco_pp_internal.c:taco_PP0_internal_process_optimized@3911",
      "taco_pp_internal.c:taco_PP1_internal_process@4884",
      "taco_pp_internal.c:taco_PP1_internal_process_optimized@5522",
      "macro:func_ptr_ref@2311",
      "macro:func_ptr_ref@3352"
    ],
    "callees": [
      "APITRACE@1297",
      "ParseDecRet@1302",
      "VCDecTraceMsg@1302",
      "APITRACEERR@1305"
    ],
    "lines": [
      [
        1296,
        "enum DecRet VCDecNextPicture(void *inst, struct DecPictures* pic) {"
      ],
      [
        1297,
        "  //APITRACE(\"VCDecNextPicture# \\n\");"
      ],
      [
        1298,
        "  VCDecInst *vcdec = (VCDecInst *)inst;"
      ],
      [
        1299,
        "  if (vcdec != NULL && vcdec->VCDecNextPicture != NULL){"
      ],
      [
        1300,
        "    enum DecRet rv = (vcdec->VCDecNextPicture(vcdec, pic));"
      ],
      [
        1301,
        "    if (rv == DEC_PIC_RDY)"
      ],
      [
        1302,
        "      APITRACE(\"VCDecNextPicture# %s\",ParseDecRet(rv));"
      ],
      [
        1303,
        "    return rv;"
      ],
      [
        1304,
        "  }"
      ],
      [
        1305,
        "  APITRACEERR(\"%s\\n\",\"VCDecNextPicture# VDEC can't decode in DEC_PARAM_ERROR\");"
      ],
      [
        1306,
        "  return DEC_PARAM_ERROR;"
      ],
      [
        1307,
        "}"
      ]
    ],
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
    }
  },
  "vcdecapi_c:VCDecAbort": {
    "fn": "VCDecAbort",
    "file": "software/source/common/vcdecapi.c",
    "line": 1398,
    "endLine": 1409,
    "sig": "enum DecRet VCDecAbort(void *inst)",
    "params": [
      {
        "name": "inst",
        "type": "void *"
      }
    ],
    "callers": [
      "decapi.c:taco_internal_vdec_chn_reset@1574",
      "macro:func_ptr_ref@1537"
    ],
    "callees": [
      "APITRACE@1399",
      "VCDecTraceMsg@1399",
      "ParseDecRet@1404",
      "APITRACEERR@1407"
    ],
    "lines": [
      [
        1398,
        "enum DecRet VCDecAbort(void *inst) {"
      ],
      [
        1399,
        "  APITRACE(\"%s\\n\",\"VCDecAbort#\");"
      ],
      [
        1400,
        "  VCDecInst *vcdec = (VCDecInst *)inst;"
      ],
      [
        1401,
        "  if (vcdec != NULL && vcdec->VCDecAbort != NULL){"
      ],
      [
        1402,
        "    enum DecRet rv;"
      ],
      [
        1403,
        "    rv = (vcdec->VCDecAbort(vcdec));"
      ],
      [
        1404,
        "    APITRACE(\"VCDecAbort# %s\",ParseDecRet(rv));"
      ],
      [
        1405,
        "    return rv;"
      ],
      [
        1406,
        "  }"
      ],
      [
        1407,
        "  APITRACEERR(\"%s\\n\",\"VCDecAbort# VDEC can't decode in DEC_PARAM_ERROR\");"
      ],
      [
        1408,
        "  return DEC_PARAM_ERROR;"
      ],
      [
        1409,
        "}"
      ]
    ],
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
    }
  },
  "h264decapi_c:taco_H264DecDecode": {
    "fn": "taco_H264DecDecode",
    "file": "software/source/h264high/h264decapi.c",
    "line": 5822,
    "endLine": 7392,
    "sig": "enum DecRet taco_H264DecDecode(H264DecInst dec_inst, const H264DecInput * input, struct DecOutput * output)",
    "params": [
      {
        "name": "dec_inst",
        "type": "H264DecInst"
      },
      {
        "name": "input",
        "type": "const H264DecInput *"
      },
      {
        "name": "output",
        "type": "struct DecOutput *"
      }
    ],
    "callers": [
      "vcdecapi.c:taco_VCDecH264Decode@2428",
      "macro:func_ptr_ref@2405"
    ],
    "callees": [
      "DWLGetReleaseHwFeaturesByClientType@5830",
      "APITRACE@5831",
      "APITRACEERR@5834",
      "VCDecTraceMsg@5834",
      "arg@5834",
      "X170_CHECK_VIRTUAL_ADDRESS@5851",
      "X170_CHECK_BUS_ADDRESS@5852",
      "X170_CHECK_BUS_ADDRESS_AGLINED@5854",
      "h264AllocateResources@5910",
      "h264bsdResetStorage@5917",
      "APITRACEDEBUG@5932",
      "h264bsdDecode@5954",
      "DWL_GET_DEVMEM_ADDR@6002",
      "InputQueueCheckBufUsed@6002"
    ],
    "lines": [
      [
        5822,
        "enum DecRet taco_H264DecDecode(H264DecInst dec_inst, const H264DecInput * input,"
      ],
      [
        5823,
        "                         struct DecOutput * output) {"
      ],
      [
        5824,
        "  struct H264DecContainer *dec_cont = (struct H264DecContainer *) dec_inst;"
      ],
      [
        5825,
        "  u32 strm_len;"
      ],
      [
        5826,
        "  u32 input_data_len;  // used to generate error stream"
      ],
      [
        5827,
        "  u8 *tmp_stream;"
      ],
      [
        6557,
        "                              &storage->dpb->current_out->crop);"
      ],
      [
        6558,
        ""
      ],
      [
        6559,
        "        /* prepare next frame ref status. */"
      ],
      [
        6560,
        "        taco_h264UpdateAfterPictureDecode(dec_cont);"
      ],
      [
        6561,
        ""
      ],
      [
        6562,
        ""
      ],
      [
        6563,
        "        /* enable output writing by default */"
      ],
      [
        6564,
        "        if (dec_cont->skip_non_intra &&"
      ],
      [
        7390,
        "  else"
      ],
      [
        7391,
        "    return (return_value);"
      ],
      [
        7392,
        "}"
      ]
    ],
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
    }
  },
  "h264decapi_c:taco_h264UpdateAfterPictureDecode": {
    "fn": "taco_h264UpdateAfterPictureDecode",
    "file": "software/source/h264high/h264decapi.c",
    "line": 5569,
    "endLine": 5783,
    "sig": "void taco_h264UpdateAfterPictureDecode(struct H264DecContainer * dec_cont)",
    "params": [
      {
        "name": "dec_cont",
        "type": "struct H264DecContainer *"
      }
    ],
    "callers": [
      "h264decapi.c:taco_H264DecDecode@6560",
      "macro:func_ptr_ref@5822"
    ],
    "callees": [
      "h264bsdResetStorage@5585",
      "H264InitRefPicList@5599",
      "h264GetSarInfo@5611",
      "MIN@5616",
      "DecSetupTiledReference@5627",
      "IS_IDR_NAL_UNIT@5693",
      "h264bsdMarkDecRefPic@5694",
      "taco_h264DpbUpdateOutputList@5722",
      "h264DpbAdjStereoOutput@5729",
      "APITRACEDEBUG@5753",
      "VCDecTraceMsg@5753",
      "use@5773",
      "RemoveUnmarkedPpBuffer@5775"
    ],
    "lines": [
      [
        5569,
        "void taco_h264UpdateAfterPictureDecode(struct H264DecContainer * dec_cont) {"
      ],
      [
        5570,
        ""
      ],
      [
        5571,
        "  u32 tmp_ret = HANTRO_OK;"
      ],
      [
        5572,
        "  storage_t *storage = &dec_cont->storage;"
      ],
      [
        5573,
        "  sliceHeader_t *slice_header = storage->slice_header;"
      ],
      [
        5574,
        "  u32 interlaced;"
      ],
      [
        5590,
        "   * and enqueue the same pending output again, deadlocking MarkTempOutput."
      ],
      [
        5591,
        "   * Do not key this check to frame_num/pic_id or the reusable buffer id. */"
      ],
      [
        5592,
        "  if (storage->dpb->current_out &&"
      ],
      [
        5593,
        "      (storage->dpb->current_out->taco_dpb_updated_fields & updated_fields))"
      ],
      [
        5594,
        "    goto picture_done;"
      ],
      [
        5595,
        ""
      ],
      [
        5596,
        "  ASSERT((storage));"
      ],
      [
        5597,
        ""
      ],
      [
        5691,
        ""
      ],
      [
        5692,
        "    if(storage->prev_nal_unit->nal_ref_idc) {"
      ],
      [
        5693,
        "      is_idr = IS_IDR_NAL_UNIT(storage->prev_nal_unit);"
      ],
      [
        5694,
        "      tmp_ret = h264bsdMarkDecRefPic(storage->dpb,"
      ],
      [
        5695,
        "                                     &slice_header->dec_ref_pic_marking,"
      ],
      [
        5696,
        "                                     storage->curr_image,"
      ],
      [
        5697,
        "                                     slice_header->frame_num,"
      ],
      [
        5698,
        "                                     storage->poc->pic_order_cnt,"
      ],
      [
        5719,
        "      storage->second_field = 0;"
      ],
      [
        5720,
        ""
      ],
      [
        5721,
        "    if(storage->dpb->delayed_out == 0) {"
      ],
      [
        5722,
        "      taco_h264DpbUpdateOutputList(storage->dpb);"
      ],
      [
        5723,
        ""
      ],
      [
        5724,
        "      if (storage->view == 0)"
      ],
      [
        5725,
        "        storage->last_base_num_out = storage->dpb->num_out;"
      ],
      [
        5726,
        "      /* make sure that there are equal number of output pics available"
      ],
      [
        5781,
        "  storage->valid_slice_in_access_unit = HANTRO_FALSE;"
      ],
      [
        5782,
        "  storage->aso_detected = 0;"
      ],
      [
        5783,
        "}"
      ]
    ],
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
    }
  },
  "h264decapi_c:H264DecDecode": {
    "fn": "H264DecDecode",
    "file": "software/source/h264high/h264decapi.c",
    "line": 995,
    "endLine": 2569,
    "sig": "enum DecRet H264DecDecode(H264DecInst dec_inst, const H264DecInput * input, struct DecOutput * output)",
    "params": [
      {
        "name": "dec_inst",
        "type": "H264DecInst"
      },
      {
        "name": "input",
        "type": "const H264DecInput *"
      },
      {
        "name": "output",
        "type": "struct DecOutput *"
      }
    ],
    "callers": [
      "vcdecapi.c:VCDecH264Decode@2219",
      "h264decapi.c:taco_H264DecDecode@6889",
      "macro:func_ptr_ref@2196"
    ],
    "callees": [
      "DWLGetReleaseHwFeaturesByClientType@1003",
      "APITRACE@1004",
      "APITRACEERR@1007",
      "VCDecTraceMsg@1007",
      "arg@1007",
      "X170_CHECK_VIRTUAL_ADDRESS@1025",
      "X170_CHECK_BUS_ADDRESS@1026",
      "X170_CHECK_BUS_ADDRESS_AGLINED@1028",
      "h264AllocateResources@1084",
      "h264bsdResetStorage@1091",
      "APITRACEDEBUG@1107",
      "h264bsdDecode@1129",
      "DWL_GET_DEVMEM_ADDR@1176",
      "InputQueueCheckBufUsed@1176"
    ],
    "lines": [
      [
        995,
        "enum DecRet H264DecDecode(H264DecInst dec_inst, const H264DecInput * input,"
      ],
      [
        996,
        "                         struct DecOutput * output) {"
      ],
      [
        997,
        "  struct H264DecContainer *dec_cont = (struct H264DecContainer *) dec_inst;"
      ],
      [
        998,
        "  u32 strm_len;"
      ],
      [
        999,
        "  u32 input_data_len;  // used to generate error stream"
      ],
      [
        1000,
        "  u8 *tmp_stream;"
      ],
      [
        1001,
        "  enum DecRet return_value = DEC_STRM_PROCESSED;"
      ],
      [
        1002,
        "  const struct DecHwFeatures *hw_feature = NULL;"
      ],
      [
        1003,
        "  DWLGetReleaseHwFeaturesByClientType(DWL_CLIENT_TYPE_H264_DEC, (const void **)&hw_feature);"
      ],
      [
        1004,
        "  //APITRACE(\"%s\",\"H264DecDecode#\\n\");"
      ],
      [
        1005,
        "  /* Check that function input parameters are valid */"
      ],
      [
        1006,
        "  if(input == NULL || output == NULL || dec_inst == NULL) {"
      ],
      [
        1007,
        "    APITRACEERR(\"%s\",\"H264DecDecode# NULL arg(s)\\n\");"
      ],
      [
        1781,
        ""
      ],
      [
        1782,
        "      /* run asic and react to the status */"
      ],
      [
        1783,
        "      if( !picture_broken ) {"
      ],
      [
        1784,
        "        asic_status = H264RunAsic(dec_cont, p_asic_buff);"
      ],
      [
        1785,
        "      } else {"
      ],
      [
        1786,
        "        if( dec_cont->storage.pic_started ) {"
      ],
      [
        1787,
        "          // if( !storage->slice_header->field_pic_flag ||"
      ],
      [
        1788,
        "          //     !storage->second_field ) {"
      ],
      [
        2567,
        "  else"
      ],
      [
        2568,
        "    return (return_value);"
      ],
      [
        2569,
        "}"
      ]
    ],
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
    }
  },
  "h264decapi_c:H264DecNextPicture": {
    "fn": "H264DecNextPicture",
    "file": "software/source/h264high/h264decapi.c",
    "line": 2592,
    "endLine": 2655,
    "sig": "enum DecRet H264DecNextPicture(H264DecInst dec_inst, H264DecPicture * output, u32 end_of_stream)",
    "params": [
      {
        "name": "dec_inst",
        "type": "H264DecInst"
      },
      {
        "name": "output",
        "type": "H264DecPicture *"
      },
      {
        "name": "end_of_stream",
        "type": "u32"
      }
    ],
    "callers": [
      "vcdecapi.c:VCDecH264NextPicture@2248",
      "h264decapi.c:H264DecDecode@2345",
      "h264decapi.c:taco_H264DecDecode@7169",
      "macro:func_ptr_ref@2243"
    ],
    "callees": [
      "APITRACE@2597",
      "APITRACEERR@2600",
      "VCDecTraceMsg@2600",
      "H264IsOutputEmpty@2613",
      "IsOutputEmpty@2613",
      "printf@2614",
      "H264PeekOutputPic@2620",
      "PeekOutputPic@2620",
      "DWLGetReleaseHwFeaturesByClientType@2630",
      "h264ECDecisionOutput@2641"
    ],
    "lines": [
      [
        2592,
        "enum DecRet H264DecNextPicture(H264DecInst dec_inst,"
      ],
      [
        2593,
        "                              H264DecPicture * output, u32 end_of_stream) {"
      ],
      [
        2594,
        "  struct H264DecContainer *dec_cont = (struct H264DecContainer *) dec_inst;"
      ],
      [
        2595,
        "  const struct DecHwFeatures *hw_feature = NULL;"
      ],
      [
        2596,
        ""
      ],
      [
        2597,
        "  //APITRACE(\"%s\",\"H264DecNextPicture#\\n\");"
      ],
      [
        2653,
        "  (void) end_of_stream;"
      ],
      [
        2654,
        "  return (DEC_OK);"
      ],
      [
        2655,
        "}"
      ]
    ],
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
    }
  },
  "jpegdecapi_c:JpegDecDecode": {
    "fn": "JpegDecDecode",
    "file": "software/source/jpeg/jpegdecapi.c",
    "line": 1917,
    "endLine": 2913,
    "sig": "enum DecRet JpegDecDecode(JpegDecInst dec_inst, JpegDecInput * p_dec_in, JpegDecOutput * p_dec_out)",
    "params": [
      {
        "name": "dec_inst",
        "type": "JpegDecInst"
      },
      {
        "name": "p_dec_in",
        "type": "JpegDecInput *"
      },
      {
        "name": "p_dec_out",
        "type": "JpegDecOutput *"
      }
    ],
    "callers": [
      "vcdecapi.c:VCDecJpegDecode@3836",
      "macro:func_ptr_ref@3815"
    ],
    "callees": [
      "APITRACE@1942",
      "VCDecTraceMsg@1942",
      "X170_CHECK_VIRTUAL_ADDRESS@1946",
      "X170_CHECK_BUS_ADDRESS@1947",
      "APITRACEERR@1949",
      "JpegDecGetImageInfo@2018",
      "InputQueueGetBuffer@2205",
      "InputQueueSetPPOutCtrl@2215",
      "DWL_GET_DEVMEM_ADDR@2227",
      "InputQueueFindBufferId@2227",
      "DWLmemset@2252",
      "DWLDMATransData@2255",
      "ALIGN@2276",
      "JpegDecMode@2303"
    ],
    "lines": [
      [
        1917,
        "enum DecRet JpegDecDecode(JpegDecInst dec_inst, JpegDecInput * p_dec_in,"
      ],
      [
        1918,
        "                         JpegDecOutput * p_dec_out) {"
      ],
      [
        1919,
        "  JpegDecContainer *dec_cont = (JpegDecContainer *)dec_inst;"
      ],
      [
        1920,
        "#define JPG_FRM  dec_cont->frame"
      ],
      [
        1921,
        "#define JPG_INFO  dec_cont->info"
      ],
      [
        1922,
        "  i32 dwlret = -1;"
      ],
      [
        2015,
        "      !dec_cont->info.input_buffer_empty) {"
      ],
      [
        2016,
        "    APITRACEERR(\"%s\",\"JpegDecDecode#: Get Image Info!\\n\");"
      ],
      [
        2017,
        ""
      ],
      [
        2018,
        "    info_ret = JpegDecGetImageInfo(dec_inst, p_dec_in, &info_tmp);"
      ],
      [
        2019,
        ""
      ],
      [
        2020,
        "    if(info_ret != DEC_OK) {"
      ],
      [
        2021,
        "      APITRACEERR(\"%s\",\"JpegDecDecode# ERROR: Image info failed!\\n\");"
      ],
      [
        2022,
        "      return (info_ret);"
      ],
      [
        2447,
        "          dwlret = DWLWaitHwReady(dec_cont->dwl, dec_cont->core_id,"
      ],
      [
        2448,
        "                                  dec_cont->info.timeout);"
      ],
      [
        2449,
        "        else"
      ],
      [
        2450,
        "          dwlret = DWLWaitCmdBufReady(dec_cont->dwl, dec_cont->cmd_buf_id);"
      ],
      [
        2451,
        "#endif /* #ifdef JPEGDEC_PERFORMANCE */"
      ],
      [
        2452,
        "        /* Refresh regs */"
      ],
      [
        2453,
        "        JpegRefreshRegs(dec_cont);"
      ],
      [
        2454,
        "      }"
      ],
      [
        2911,
        "#undef JPG_FRM"
      ],
      [
        2912,
        "#undef PTR_INFO"
      ],
      [
        2913,
        "}"
      ]
    ],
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
    }
  },
  "jpegdecapi_c:JpegDecGetImageInfo": {
    "fn": "JpegDecGetImageInfo",
    "file": "software/source/jpeg/jpegdecapi.c",
    "line": 417,
    "endLine": 1886,
    "sig": "enum DecRet JpegDecGetImageInfo(JpegDecInst dec_inst, JpegDecInput * p_dec_in, JpegDecImageInfo * p_image_info)",
    "params": [
      {
        "name": "dec_inst",
        "type": "JpegDecInst"
      },
      {
        "name": "p_dec_in",
        "type": "JpegDecInput *"
      },
      {
        "name": "p_image_info",
        "type": "JpegDecImageInfo *"
      }
    ],
    "callers": [
      "vcdecapi.c:VCDecJpegGetInfo@3785",
      "jpegdecapi.c:JpegDecDecode@2018",
      "macro:func_ptr_ref@3776",
      "macro:func_ptr_ref@1917"
    ],
    "callees": [
      "APITRACE@458",
      "VCDecTraceMsg@458",
      "DWLGetReleaseHwFeaturesByClientType@460",
      "X170_CHECK_VIRTUAL_ADDRESS@464",
      "X170_CHECK_BUS_ADDRESS@465",
      "APITRACEERR@466",
      "DWLmemset@525",
      "JpegDecGetByte@547",
      "JpegDecGet2Bytes@580",
      "precision@589",
      "changes@603",
      "changed@607",
      "JpegDecSetInfo_INTERNAL@862",
      "mode@898"
    ],
    "lines": [
      [
        417,
        "enum DecRet JpegDecGetImageInfo(JpegDecInst dec_inst, JpegDecInput * p_dec_in,"
      ],
      [
        418,
        "                               JpegDecImageInfo * p_image_info) {"
      ],
      [
        419,
        "  JpegDecContainer *dec_cont = (JpegDecContainer *)dec_inst;"
      ],
      [
        420,
        "  u32 Nf = 0;"
      ],
      [
        421,
        "  u32 Nftn = 0;"
      ],
      [
        422,
        "  u32 Ns = 0;"
      ],
      [
        566,
        "                                        JPEG_EXTENDED;"
      ],
      [
        567,
        "        } else {"
      ],
      [
        568,
        "          if(!hw_feature->jpeg_support)"
      ],
      [
        569,
        "            return (DEC_FORMAT_NOT_SUPPORTED);"
      ],
      [
        570,
        "          p_image_info->coding_mode = dec_cont->info.operation_type ="
      ],
      [
        571,
        "                                        JPEG_PROGRESSIVE;"
      ],
      [
        572,
        "        }"
      ],
      [
        573,
        ""
      ],
      [
        886,
        ""
      ],
      [
        887,
        "        /* check if interleaved or non-ibnterleaved */"
      ],
      [
        888,
        "        Ns = JpegDecGetByte(&(dec_cont->stream));"
      ],
      [
        889,
        "        if(Ns == MIN_NUMBER_OF_COMPONENTS &&"
      ],
      [
        890,
        "            p_image_info->output_format != DEC_OUT_FRM_YUV400 &&"
      ],
      [
        891,
        "            p_image_info->coding_mode == JPEG_BASELINE) {"
      ],
      [
        892,
        "          /* Color baseline with Ns=1: separate SOS per component."
      ],
      [
        893,
        "           * JPU has no sequential non-interleaved path; surface this as"
      ],
      [
        1884,
        "    return (DEC_ERROR);"
      ],
      [
        1885,
        "  }"
      ],
      [
        1886,
        "}"
      ]
    ],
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
    }
  },
  "dwl_linux_hw_c:DWLInit": {
    "fn": "DWLInit",
    "file": "software/linux/dwl/dwl_linux_hw.c",
    "line": 439,
    "endLine": 737,
    "sig": "const void *DWLInit(struct DWLInitParam *param)",
    "params": [
      {
        "name": "param",
        "type": "struct DWLInitParam *"
      }
    ],
    "callers": [
      "taco_vdec_chn_api.c:taco_vdec_create_chn@912",
      "taco_pp_internal.c:initialize_instance@530",
      "taco_pp_internal.c:initialize_pp1_instance@1153",
      "taco_pp_internal.c:taco_PP0_internal_process@2793",
      "macro:func_ptr_ref@799",
      "macro:func_ptr_ref@509"
    ],
    "callees": [
      "VCDecTraceMsg@460",
      "get_device_type@463",
      "pthread_mutex_lock@475",
      "pthread_mutex_unlock@480",
      "DWLcalloc@483",
      "pthread_mutex_init@495",
      "InternalTestInit@498",
      "open@508",
      "ioctl@514",
      "CreateDmabufHeapBufferAllocator@526",
      "munmap@602",
      "mmap@641",
      "sem_init@677",
      "pthread_attr_init@688"
    ],
    "lines": [
      [
        439,
        "const void *DWLInit(struct DWLInitParam *param) {"
      ],
      [
        440,
        "  unsigned long multicore_base[MAX_ASIC_CORES];"
      ],
      [
        441,
        "  unsigned int i;"
      ],
      [
        442,
        "  struct subsys_desc subsys;"
      ],
      [
        443,
        ""
      ],
      [
        444,
        "  memset(&subsys, 0, sizeof(subsys));"
      ],
      [
        502,
        "  dec_dwl->fd_mem = -1;"
      ],
      [
        503,
        "  dec_dwl->vcmd_used = 1;"
      ],
      [
        504,
        "  dec_dwl->phy_high_addr = INVALID_HIGH_ADDR;"
      ],
      [
        505,
        "  /* open the device */"
      ],
      [
        506,
        "  /* Check whether vcmd driver supported firstly. */"
      ],
      [
        507,
        ""
      ],
      [
        508,
        "  dec_dwl->fd = open(param->dec_dev, O_RDWR);"
      ],
      [
        509,
        "  if (dec_dwl->fd == -1) {"
      ],
      [
        539,
        "  #endif"
      ],
      [
        540,
        "  }"
      ],
      [
        541,
        ""
      ],
      [
        542,
        "  dec_dwl->fd_mem = open(\"/dev/mem\", O_RDWR | O_SYNC);"
      ],
      [
        543,
        ""
      ],
      [
        544,
        "  if (dec_dwl->fd_mem == -1) {"
      ],
      [
        545,
        "    DTRACE_E(\"failed to open: %s\\n\", \"/dev/mem\");"
      ],
      [
        546,
        "    goto err;"
      ],
      [
        585,
        "#ifdef SUPPORT_RANDOM_LATENCY"
      ],
      [
        586,
        "  u32 *F;"
      ],
      [
        587,
        "  for (i = 0; i < dec_dwl->num_cores; i++){"
      ],
      [
        588,
        "    axi_lg_base[i] = (u32 *)mmap(NULL, 0xFF, PROT_READ|PROT_WRITE, MAP_SHARED, dec_dwl->fd_mem, (multicore_base[i] + 0x3800));"
      ],
      [
        589,
        "    axi_lg_ctrl[i] = (u32 *)(axi_lg_base[i] + (0x44/ sizeof(u32)));"
      ],
      [
        590,
        "    axi_lg_aw_rand[i] = (u32 *)(axi_lg_base[i] + (0x48/ sizeof(u32)));"
      ],
      [
        591,
        "    axi_lg_ar_rand[i] = (u32 *)(axi_lg_base[i] + (0x4C/ sizeof(u32)));"
      ],
      [
        592,
        "    F = axi_lg_base[i] + (0x40/sizeof(u32));"
      ],
      [
        626,
        ""
      ],
      [
        627,
        "    dec_dwl->reg_size.size = MAX_REG_COUNT * 4;"
      ],
      [
        628,
        ""
      ],
      [
        629,
        "    if (ioctl(dec_dwl->fd, HANTRO_VCMD_IOCH_GET_CMDBUF_PARAMETER,"
      ],
      [
        630,
        "              &dec_dwl->vcmd_mem_params) == -1) {"
      ],
      [
        631,
        "      DTRACE_E(\"%s\",\"ioctl HANTRO_VCMD_IOCH_GET_CMDBUF_PARAMETER failed\\n\");"
      ],
      [
        632,
        "      goto err;"
      ],
      [
        633,
        "    }"
      ],
      [
        735,
        ""
      ],
      [
        736,
        "  return NULL;"
      ],
      [
        737,
        "}"
      ]
    ],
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
    }
  },
  "dwl_linux_hw_c:DWLReserveCmdBuf": {
    "fn": "DWLReserveCmdBuf",
    "file": "software/linux/dwl/dwl_linux_hw.c",
    "line": 1058,
    "endLine": 1116,
    "sig": "enum DWLRet DWLReserveCmdBuf(const void *instance, struct DWLReqInfo *info, u32 *cmd_buf_id)",
    "params": [
      {
        "name": "instance",
        "type": "const void *"
      },
      {
        "name": "info",
        "type": "struct DWLReqInfo *"
      },
      {
        "name": "cmd_buf_id",
        "type": "u32 *"
      }
    ],
    "callers": [
      "ppapi.c:PPDecode@368",
      "macro:func_ptr_ref@263"
    ],
    "callees": [
      "ioctl@1072",
      "VCDecTraceMsg@1074",
      "get_device_type_from_instance@1097",
      "cmd_buf_id@1107",
      "sem_trywait@1108",
      "random_exit@1112"
    ],
    "lines": [
      [
        1058,
        "enum DWLRet DWLReserveCmdBuf(const void *instance, struct DWLReqInfo *info, u32 *cmd_buf_id) {"
      ],
      [
        1059,
        "  struct HANTRODWL *dwl_inst = (struct HANTRODWL *)instance;"
      ],
      [
        1060,
        "  enum DWLRet ret;"
      ],
      [
        1061,
        "  struct exchange_parameter params = {0};"
      ],
      [
        1062,
        "  u32 width;"
      ],
      [
        1063,
        "  u32 height;"
      ],
      [
        1069,
        "  params.cmdbuf_size = VCMD_BUF_SIZE;"
      ],
      [
        1070,
        "  params.core_mask = info->core_mask & 0xffff;"
      ],
      [
        1071,
        ""
      ],
      [
        1072,
        "  ret = ioctl(dwl_inst->fd, HANTRO_VCMD_IOCH_RESERVE_CMDBUF, &params);"
      ],
      [
        1073,
        "  if (ret < 0) {"
      ],
      [
        1074,
        "    DTRACE_E(\"%s\", \"DWLReserveCmdBuf failed\\n\");"
      ],
      [
        1075,
        "    return DWL_ERROR;"
      ],
      [
        1076,
        "  }"
      ],
      [
        1114,
        ""
      ],
      [
        1115,
        "  return DWL_OK;"
      ],
      [
        1116,
        "}"
      ]
    ],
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
    }
  },
  "dwl_linux_hw_c:DWLEnableCmdBuf": {
    "fn": "DWLEnableCmdBuf",
    "file": "software/linux/dwl/dwl_linux_hw.c",
    "line": 1176,
    "endLine": 1445,
    "sig": "enum DWLRet DWLEnableCmdBuf(const void *instance, u32 cmd_buf_id)",
    "params": [
      {
        "name": "instance",
        "type": "const void *"
      },
      {
        "name": "cmd_buf_id",
        "type": "u32"
      }
    ],
    "callers": [
      "ppapi.c:PPDecode@384",
      "macro:func_ptr_ref@263"
    ],
    "callees": [
      "random_exit@1225",
      "ID@1230",
      "CWLCollectReadRegData@1231",
      "CWLCollectWriteRegData@1237",
      "CWLCollectM2MData@1245",
      "DWLConfigureCmdBufForAxiFe@1255",
      "DWLFlushCmdBufForMMU@1259",
      "DWLConfigureCmdBufForDec400@1263",
      "CWLCollectStallData@1313",
      "status@1340",
      "CWLCollectClrIntData@1378",
      "DWLFuseCmdBufForDec400@1385",
      "CWLCollectJmpData@1397",
      "ioctl@1410"
    ],
    "lines": [
      [
        1176,
        "enum DWLRet DWLEnableCmdBuf(const void *instance, u32 cmd_buf_id) {"
      ],
      [
        1177,
        "  struct HANTRODWL *dwl_inst = (struct HANTRODWL *)instance;"
      ],
      [
        1178,
        "  struct VcmdBuf *vcmd = &dwl_inst->vcmdb[cmd_buf_id];"
      ],
      [
        1179,
        "  struct exchange_parameter params;"
      ],
      [
        1180,
        "  i32 ret;"
      ],
      [
        1181,
        "  "
      ],
      [
        1407,
        "  params.cmdbuf_size = dwl_inst->vcmdb[cmd_buf_id].cmd_buf_used;"
      ],
      [
        1408,
        "  params.cmdbuf_id = cmd_buf_id;"
      ],
      [
        1409,
        ""
      ],
      [
        1410,
        "  ret = ioctl(dwl_inst->fd, HANTRO_VCMD_IOCH_LINK_RUN_CMDBUF, &params);"
      ],
      [
        1411,
        ""
      ],
      [
        1412,
        "  if (ret < 0) {"
      ],
      [
        1413,
        "    DTRACE_E(\"%s\", \"DWLEnableCmdBuf failed\\n\");"
      ],
      [
        1414,
        "    return DWL_ERROR;"
      ],
      [
        1443,
        "  pthread_mutex_unlock(&x170_init_mutex);"
      ],
      [
        1444,
        "  return DWL_OK;"
      ],
      [
        1445,
        "}"
      ]
    ],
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
    }
  },
  "dwl_linux_hw_c:DWLWaitCmdBufReady": {
    "fn": "DWLWaitCmdBufReady",
    "file": "software/linux/dwl/dwl_linux_hw.c",
    "line": 1488,
    "endLine": 1562,
    "sig": "enum DWLRet DWLWaitCmdBufReady(const void *instance, u16 cmd_buf_id)",
    "params": [
      {
        "name": "instance",
        "type": "const void *"
      },
      {
        "name": "cmd_buf_id",
        "type": "u16"
      }
    ],
    "callers": [
      "jpegdecapi.c:JpegDecDecode@2450",
      "ppapi.c:PPDecode@390",
      "dwl_linux_hw.c:DWLRefreshRegister@1142",
      "macro:func_ptr_ref@1917",
      "macro:func_ptr_ref@263"
    ],
    "callees": [
      "random_exit@1499",
      "VCDecTraceMsg@1500",
      "get_device_type_from_instance@1501",
      "sem_wait@1508",
      "ioctl@1511",
      "__errno_location@1522",
      "sched_yield@1526",
      "PrintIrqType@1560"
    ],
    "lines": [
      [
        1488,
        "enum DWLRet DWLWaitCmdBufReady(const void *instance, u16 cmd_buf_id) {"
      ],
      [
        1489,
        "  struct HANTRODWL *dwl_inst = (struct HANTRODWL *)instance;"
      ],
      [
        1490,
        "  i32 ret;"
      ],
      [
        1491,
        "  int eintr_retries = 0;"
      ],
      [
        1492,
        "  u16 core_info_hw = cmd_buf_id;"
      ],
      [
        1493,
        "  u32 * status = NULL;"
      ],
      [
        1519,
        "      }"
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
        "    if ((ret < 0) && (errno == EINTR)) {"
      ],
      [
        1523,
        "      /* Interrupted by a signal; safe to retry. */"
      ],
      [
        1524,
        "      eintr_retries++;"
      ],
      [
        1525,
        "      if (eintr_retries <= DWL_WAIT_CMDBUF_MAX_EINTR_RETRY) {"
      ],
      [
        1526,
        "        sched_yield();"
      ],
      [
        1560,
        "  PrintIrqType(0, irq_stats);"
      ],
      [
        1561,
        "  return DWL_OK;"
      ],
      [
        1562,
        "}"
      ]
    ],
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
    }
  },
  "dwl_linux_hw_c:DWLReleaseCmdBuf": {
    "fn": "DWLReleaseCmdBuf",
    "file": "software/linux/dwl/dwl_linux_hw.c",
    "line": 1565,
    "endLine": 1584,
    "sig": "enum DWLRet DWLReleaseCmdBuf(const void *instance, u32 cmd_buf_id)",
    "params": [
      {
        "name": "instance",
        "type": "const void *"
      },
      {
        "name": "cmd_buf_id",
        "type": "u32"
      }
    ],
    "callers": [
      "h264decapi.c:H264DecRelease@854",
      "h264decapi.c:H264DecEndOfStream@4238",
      "h264decapi.c:h264MCHwRdyCallback@5359",
      "hevcdecapi.c:HevcDecRelease@447",
      "macro:func_ptr_ref@810",
      "macro:func_ptr_ref@4202"
    ],
    "callees": [
      "random_exit@1573",
      "ioctl@1574",
      "VCDecTraceMsg@1577"
    ],
    "lines": [
      [
        1565,
        "enum DWLRet DWLReleaseCmdBuf(const void *instance, u32 cmd_buf_id) {"
      ],
      [
        1566,
        "  struct HANTRODWL *dwl_inst = (struct HANTRODWL *)instance;"
      ],
      [
        1567,
        "  i32 i = cmd_buf_id, ret;"
      ],
      [
        1568,
        ""
      ],
      [
        1569,
        "  ASSERT(cmd_buf_id < MAX_VCMD_ENTRIES);"
      ],
      [
        1570,
        "  ASSERT(!dwl_inst->vcmdb[cmd_buf_id].valid);"
      ],
      [
        1571,
        "  dwl_inst->vcmdb[i].valid = 1;"
      ],
      [
        1572,
        "  dwl_inst->vcmdb[i].cmd_buf_used = 0;"
      ],
      [
        1573,
        "  random_exit();"
      ],
      [
        1574,
        "  ret = ioctl(dwl_inst->fd, HANTRO_VCMD_IOCH_RELEASE_CMDBUF, &cmd_buf_id);"
      ],
      [
        1575,
        "  random_exit();"
      ],
      [
        1576,
        "  if (ret < 0) {"
      ],
      [
        1577,
        "     DTRACE_E(\"%s\", \"DWLReleaseCmdBuf failed\\n\");"
      ],
      [
        1578,
        "     return DWL_ERROR;"
      ],
      [
        1579,
        "  }"
      ],
      [
        1580,
        "  random_exit();"
      ],
      [
        1581,
        "  DTRACE_I(\"release cmd buf %d\\n\", cmd_buf_id);"
      ],
      [
        1582,
        ""
      ],
      [
        1583,
        "  return DWL_OK;"
      ],
      [
        1584,
        "}"
      ]
    ],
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
    }
  },
  "hantro_dec_c:hantrodec_probe": {
    "fn": "hantrodec_probe",
    "file": "software/linux/subsys_driver/hantro_dec.c",
    "line": 2538,
    "endLine": 2870,
    "sig": "static int hantrodec_probe(struct platform_device *pdev)",
    "params": [
      {
        "name": "pdev",
        "type": "struct platform_device *"
      }
    ],
    "callers": [
      "macro:module_platform_driver(vdec_driver).probe@3422",
      "vdec_driver.probe@3412"
    ],
    "callees": [
      "get_of_property@2553",
      "CheckSubsysCoreArray@2557",
      "PcieInit@2560",
      "of_dma_configure@2574",
      "dma_set_mask_and_coherent@2581",
      "DMA_BIT_MASK@2582",
      "dev_err@2583",
      "dma_set_coherent_mask@2585",
      "dev_dbg@2601",
      "pr_debug@2613",
      "misc_register@2643",
      "clk_get@2651",
      "clk_prepare_enable@2658",
      "timer_setup@2665"
    ],
    "lines": [
      [
        2538,
        "static int hantrodec_probe(struct platform_device *pdev)"
      ],
      [
        2539,
        "{"
      ],
      [
        2540,
        "\tint result = 0, i;"
      ],
      [
        2541,
        "\tenum MMUStatus status = 0;"
      ],
      [
        2542,
        "\tenum MMUStatus mmu_status = MMU_STATUS_FALSE;"
      ],
      [
        2543,
        "\tvolatile u8 *mmu_hwregs[MAX_SUBSYS_NUM][2];"
      ],
      [
        2550,
        "\tif (IS_ERR(pdev))"
      ],
      [
        2551,
        "\t\tgoto err;"
      ],
      [
        2552,
        ""
      ],
      [
        2553,
        "\tresult = get_of_property(pdev);"
      ],
      [
        2554,
        "\tif (result)"
      ],
      [
        2555,
        "\t\tgoto err;"
      ],
      [
        2556,
        ""
      ],
      [
        2557,
        "\tCheckSubsysCoreArray(subsys_mgr.vpu_subsys, &subsys_num, &vcmd);"
      ],
      [
        2640,
        "\tsubsys_mgr.hantrodec_dev.name = dec_dev_n;"
      ],
      [
        2641,
        "\tsubsys_mgr.hantrodec_dev.fops = &hantrodec_fops;"
      ],
      [
        2642,
        ""
      ],
      [
        2643,
        "\tresult = misc_register(&subsys_mgr.hantrodec_dev);"
      ],
      [
        2644,
        "\tif (result) {"
      ],
      [
        2645,
        "\t\tdev_err(&pdev->dev, \"failed to register %s: %d\\n\", dec_dev_n, result);"
      ],
      [
        2646,
        "\t\tgoto err;"
      ],
      [
        2647,
        "\t}"
      ],
      [
        2667,
        "\tmod_timer(&timer, jiffies + 100 * HZ);"
      ],
      [
        2668,
        "#endif"
      ],
      [
        2669,
        ""
      ],
      [
        2670,
        "\tresult = ReserveIO();"
      ],
      [
        2671,
        "\tif (result < 0)"
      ],
      [
        2672,
        "\t\tgoto err;"
      ],
      [
        2673,
        ""
      ],
      [
        2674,
        "\tfor (i = 0; i < subsys_mgr.hantrodec_data.cores; i++)"
      ],
      [
        2675,
        "\t\tAXIFEEnable(subsys_mgr.hantrodec_data.hwregs[i][HW_AXIFE]);"
      ],
      [
        2676,
        ""
      ],
      [
        2677,
        "#if 0"
      ],
      [
        2678,
        "\t\tfor (i = 0; i < subsys_mgr.hantrodec_data.cores; i++)"
      ],
      [
        2679,
        "\t\t\tAFBCBypass(subsys_mgr.hantrodec_data.hwregs[i][HW_AFBC]);"
      ],
      [
        2694,
        "\t\t\tmmu_hwregs[i][0] = subsys_mgr.hantrodec_data.hwregs[i][HW_MMU];"
      ],
      [
        2695,
        "\t\t\tmmu_hwregs[i][1] = subsys_mgr.hantrodec_data.hwregs[i][HW_MMU_WR];"
      ],
      [
        2696,
        "\t\t}"
      ],
      [
        2697,
        "\t\tmmu_status = MMUEnable(mmu_hwregs, subsys_mgr.platformdev);"
      ],
      [
        2698,
        "\t}"
      ],
      [
        2699,
        "#ifdef SUPPORT_DBGFS"
      ],
      [
        2728,
        "\tresult = libdec24_umap_init();"
      ],
      [
        2769,
        "\t\tsubsys_mgr.vcmd_mgr = hantrovcmd_init(subsys_mgr.vpu_subsys, subsys_num, subsys_mgr.platformdev);"
      ],
      [
        2870,
        "}"
      ]
    ],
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
    }
  },
  "hantro_dec_c:get_of_property": {
    "fn": "get_of_property",
    "file": "software/linux/subsys_driver/hantro_dec.c",
    "line": 2371,
    "endLine": 2393,
    "sig": "static int get_of_property(struct platform_device *pdev)",
    "params": [
      {
        "name": "pdev",
        "type": "struct platform_device *"
      }
    ],
    "callers": [
      "hantro_dec.c:hantrodec_probe@2553",
      "macro:func_ptr_ref@2538"
    ],
    "callees": [
      "platform_get_resource@2376",
      "IS_ERR_OR_NULL@2377",
      "dev_err_probe@2378",
      "ioremap@2382",
      "resource_size@2382",
      "platform_get_irq_optional@2383",
      "pr_debug@2384",
      "of_device_get_match_data@2388"
    ],
    "lines": [
      [
        2371,
        "static int get_of_property(struct platform_device *pdev)"
      ],
      [
        2372,
        "{"
      ],
      [
        2373,
        "\tstruct resource *res;"
      ],
      [
        2374,
        "\tconst char *devname;"
      ],
      [
        2375,
        ""
      ],
      [
        2376,
        "\tres = platform_get_resource(pdev, IORESOURCE_MEM, 0);"
      ],
      [
        2377,
        "\tif (IS_ERR_OR_NULL(res)) {"
      ],
      [
        2378,
        "\t\treturn dev_err_probe(&pdev->dev, -EINVAL,"
      ],
      [
        2379,
        "\t\t\t\t\"fail to get vcd reg\");"
      ],
      [
        2380,
        "\t} else {"
      ],
      [
        2381,
        "\t\tsubsys_array[0].base = res->start;"
      ],
      [
        2382,
        "\t\tsubsys_array[0].virtual_base = ioremap(res->start, resource_size(res));"
      ],
      [
        2383,
        "\t\tcore_array[0].irq = platform_get_irq_optional(pdev, 0);"
      ],
      [
        2384,
        "\t\tpr_debug(\"hantrodec: vcd base: 0x%lx, irq: %d\\n\","
      ],
      [
        2385,
        "\t\t\t\tsubsys_array[0].base, core_array[0].irq);"
      ],
      [
        2386,
        "\t}"
      ],
      [
        2387,
        ""
      ],
      [
        2388,
        "\tdevname = of_device_get_match_data(&pdev->dev);"
      ],
      [
        2389,
        "\tif (devname)"
      ],
      [
        2390,
        "\t\tdec_dev_n = devname;"
      ],
      [
        2391,
        ""
      ],
      [
        2392,
        "\treturn 0;"
      ],
      [
        2393,
        "}"
      ]
    ],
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
    }
  },
  "hantro_dec_c:ReserveIO": {
    "fn": "ReserveIO",
    "file": "software/linux/subsys_driver/hantro_dec.c",
    "line": 3027,
    "endLine": 3228,
    "sig": "static int ReserveIO(void)",
    "params": [],
    "callers": [
      "hantro_dec.c:hantrodec_probe@2670",
      "macro:func_ptr_ref@2538"
    ],
    "callees": [
      "request_mem_region@3049",
      "ioremap_nocache@3055",
      "ioremap@3057",
      "pr_debug@3059",
      "ioread32@3061",
      "iowrite32@3068",
      "schedule@3072",
      "iounmap@3075",
      "release_mem_region@3076",
      "readl@3212",
      "CoreTypeStr@3214",
      "CheckHwId@3223"
    ],
    "lines": [
      [
        3027,
        "static int ReserveIO(void)"
      ],
      [
        3028,
        "{"
      ],
      [
        3029,
        "\tint i, j;"
      ],
      [
        3030,
        "\tlong hwid;"
      ],
      [
        3031,
        "\tu32 axife_config;"
      ],
      [
        3032,
        "\tu32 vcmd_offset;"
      ],
      [
        3046,
        "\t\tvcmd_offset = 0;"
      ],
      [
        3047,
        "\t\tvcmd_iosize = 30 * 4;"
      ],
      [
        3048,
        "\t}"
      ],
      [
        3049,
        "\tif (!request_mem_region(subsys_mgr.vpu_subsys[0].base_addr + vcmd_offset, vcmd_iosize, \"vcmd_arbiter_driver\")) {"
      ],
      [
        3050,
        "\t\tpr_err(\"hantrodec: failed to reserve VCMD regs\\n\");"
      ],
      [
        3051,
        "\t\treturn -EBUSY;"
      ],
      [
        3052,
        "\t}"
      ],
      [
        3053,
        ""
      ],
      [
        3054,
        "#if (KERNEL_VERSION(4, 17, 0) > LINUX_VERSION_CODE)"
      ],
      [
        3055,
        "\tvcmd_hwregs = (volatile u8 __force *)ioremap_nocache(subsys_mgr.vpu_subsys[0].base_addr + vcmd_offset, vcmd_iosize);"
      ],
      [
        3056,
        "#else"
      ],
      [
        3057,
        "\tvcmd_hwregs = (volatile u8 __force *)ioremap(subsys_mgr.vpu_subsys[0].base_addr + vcmd_offset, vcmd_iosize);"
      ],
      [
        3058,
        "#endif"
      ],
      [
        3059,
        "\tpr_debug(\"vcmd_hwregs=%px\\n\", vcmd_hwregs);"
      ],
      [
        3220,
        "\t}"
      ],
      [
        3221,
        ""
      ],
      [
        3222,
        "\t/* check for correct HW */"
      ],
      [
        3223,
        "\tif (!CheckHwId(&subsys_mgr.hantrodec_data)) {"
      ],
      [
        3224,
        "\t\treturn -EBUSY;"
      ],
      [
        3225,
        "\t}"
      ],
      [
        3226,
        ""
      ],
      [
        3227,
        "\treturn 0;"
      ],
      [
        3228,
        "}"
      ]
    ],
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
    }
  },
  "hantro_dec_c:hantrodec_open": {
    "fn": "hantrodec_open",
    "file": "software/linux/subsys_driver/hantro_dec.c",
    "line": 2401,
    "endLine": 2430,
    "sig": "static int hantrodec_open(struct inode *inode, struct file *filp)",
    "params": [
      {
        "name": "inode",
        "type": "struct inode *"
      },
      {
        "name": "filp",
        "type": "struct file *"
      }
    ],
    "callers": [
      "hantrodec_fops.open@2469"
    ],
    "callees": [
      "hantrovcmd_open@2406"
    ],
    "lines": [
      [
        2401,
        "static int hantrodec_open(struct inode *inode, struct file *filp)"
      ],
      [
        2402,
        "{"
      ],
      [
        2403,
        "\tPDEBUG(\"dev opened\\n\");"
      ],
      [
        2404,
        "\tif (vcmd) {"
      ],
      [
        2405,
        "\t\tfilp->private_data = (void *)subsys_mgr.vcmd_mgr;"
      ],
      [
        2406,
        "\t\thantrovcmd_open(inode, filp);"
      ],
      [
        2407,
        "\t}"
      ],
      [
        2408,
        "\t#ifdef SUPPORT_DBGFS"
      ],
      [
        2409,
        "\tif (!vcmd) {"
      ],
      [
        2410,
        "\t\tint i, j;"
      ],
      [
        2411,
        ""
      ],
      [
        2412,
        "\t\tfor (i = 0; i < HXDEC_MAX_CORES; i++) {"
      ],
      [
        2413,
        "\t\t\tfor (j = 0; j < MAX_RESERVED_TIME; j++) {"
      ],
      [
        2414,
        "\t\t\t\tsubsys_mgr.hw_return_time[i][j] = 0;"
      ],
      [
        2415,
        "\t\t\t\tsubsys_mgr.reserved_time[i][j] = 0;"
      ],
      [
        2416,
        "\t\t\t\tsubsys_mgr.start_hw_time[i][j] = 0;"
      ],
      [
        2417,
        "\t\t\t\tsubsys_mgr.active_start_time[j] = 0;"
      ],
      [
        2418,
        "\t\t\t\tsubsys_mgr.active_return_time[j] = 0;"
      ],
      [
        2419,
        "\t\t\t\tsubsys_mgr.release_time[i][j] = 0;"
      ],
      [
        2420,
        "\t\t\t}"
      ],
      [
        2421,
        "\t\t\tsubsys_mgr.r_index[i] = 0;"
      ],
      [
        2422,
        "\t\t\tsubsys_mgr.hw_r_index[i] = 0;"
      ],
      [
        2423,
        "\t\t\tsubsys_mgr.start_hw_index[i] = 0;"
      ],
      [
        2424,
        "\t\t\tsubsys_mgr.release_index[i] = 0;"
      ],
      [
        2425,
        "\t\t}"
      ],
      [
        2426,
        "\t\tsubsys_mgr.active_hw_index = 0;"
      ],
      [
        2427,
        "\t}"
      ],
      [
        2428,
        "#endif"
      ],
      [
        2429,
        "\treturn 0;"
      ],
      [
        2430,
        "}"
      ]
    ],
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
    }
  },
  "hantro_dec_c:hantrodec_ioctl": {
    "fn": "hantrodec_ioctl",
    "file": "software/linux/subsys_driver/hantro_dec.c",
    "line": 1859,
    "endLine": 2367,
    "sig": "static long hantrodec_ioctl(struct file *filp, unsigned int cmd, unsigned long arg)",
    "params": [
      {
        "name": "filp",
        "type": "struct file *"
      },
      {
        "name": "cmd",
        "type": "unsigned int"
      },
      {
        "name": "arg",
        "type": "unsigned long"
      }
    ],
    "callers": [
      "hantrodec_fops.unlocked_ioctl@2469"
    ],
    "callees": [
      "ENOTTY@1873",
      "access_ok@1905",
      "hantrodec_enable_clk@1914",
      "mod_timer@1916",
      "__get_user@1923",
      "disable_irq@1927",
      "enable_irq@1937",
      "__put_user@1948",
      "copy_from_user@1956",
      "copy_to_user@1976",
      "DecFlushRegs@2010",
      "DecWriteRegs@2023",
      "DecWriteApbFilterRegs@2035",
      "DecRefreshRegs@2065"
    ],
    "lines": [
      [
        1859,
        "static long hantrodec_ioctl(struct file *filp, unsigned int cmd,"
      ],
      [
        1860,
        "\t\t\t    unsigned long arg)"
      ],
      [
        1861,
        "{"
      ],
      [
        1862,
        "\tint err = 0;"
      ],
      [
        1863,
        "\tlong tmp;"
      ],
      [
        1864,
        "\tu32 i = 0;"
      ],
      [
        1874,
        "\t * before access_ok()"
      ],
      [
        1875,
        "\t */"
      ],
      [
        1876,
        "\tif (_IOC_TYPE(cmd) != HANTRODEC_IOC_MAGIC &&"
      ],
      [
        1877,
        "\t    _IOC_TYPE(cmd) != HANTRO_IOC_MMU &&"
      ],
      [
        1878,
        "\t\t_IOC_TYPE(cmd) != HANTRO_VCMD_IOC_MAGIC)"
      ],
      [
        1879,
        ""
      ],
      [
        1880,
        "\t\treturn -ENOTTY;"
      ],
      [
        1881,
        "\tif ((_IOC_TYPE(cmd) == HANTRODEC_IOC_MAGIC &&"
      ],
      [
        1882,
        "\t     _IOC_NR(cmd) > HANTRODEC_IOC_MAXNR) ||"
      ],
      [
        2354,
        "\t\t\t\tmmu_hwregs[i][1] ="
      ],
      [
        2355,
        "\t\t\t\t  subsys_mgr.hantrodec_data.hwregs[i][HW_MMU_WR];"
      ],
      [
        2356,
        "\t\t\t}"
      ],
      [
        2357,
        "\t\t\tret = MMUIoctl(cmd, filp, arg, mmu_hwregs);"
      ],
      [
        2358,
        "\t\t\treturn ret;"
      ],
      [
        2359,
        "\t\t} else if (_IOC_TYPE(cmd) == HANTRO_VCMD_IOC_MAGIC) {"
      ],
      [
        2360,
        "\t\t\treturn hantrovcmd_ioctl(filp, cmd, arg);"
      ],
      [
        2361,
        "\t\t}"
      ],
      [
        2362,
        "\t\treturn -ENOTTY;"
      ],
      [
        2363,
        "\t}"
      ],
      [
        2364,
        "\t}"
      ],
      [
        2365,
        ""
      ],
      [
        2366,
        "\treturn 0;"
      ],
      [
        2367,
        "}"
      ]
    ],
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
    }
  },
  "hantro_dec_c:hantrodec_release": {
    "fn": "hantrodec_release",
    "file": "software/linux/subsys_driver/hantro_dec.c",
    "line": 2439,
    "endLine": 2466,
    "sig": "static int hantrodec_release(struct inode *inode, struct file *filp)",
    "params": [
      {
        "name": "inode",
        "type": "struct inode *"
      },
      {
        "name": "filp",
        "type": "struct file *"
      }
    ],
    "callers": [
      "hantrodec_fops.release@2469"
    ],
    "callees": [
      "hantrovcmd_release@2449",
      "MMURelease@2451",
      "ReleaseDecoder@2458"
    ],
    "lines": [
      [
        2439,
        "static int hantrodec_release(struct inode *inode,"
      ],
      [
        2440,
        "\t\t\t     struct file *filp)"
      ],
      [
        2441,
        "{"
      ],
      [
        2442,
        "\tint n;"
      ],
      [
        2443,
        "\thantrodec_t *dev = &subsys_mgr.hantrodec_data;"
      ],
      [
        2444,
        ""
      ],
      [
        2445,
        "\tPDEBUG(\"closing ...\\n\");"
      ],
      [
        2446,
        ""
      ],
      [
        2447,
        ""
      ],
      [
        2448,
        "\tif (vcmd) {"
      ],
      [
        2449,
        "\t\thantrovcmd_release(inode, filp);"
      ],
      [
        2450,
        "\t\tif (subsys_mgr.hantrodec_data.hwregs[0][HW_MMU])"
      ],
      [
        2451,
        "\t\t\tMMURelease(filp, subsys_mgr.hantrodec_data.hwregs[0][HW_MMU]);"
      ],
      [
        2452,
        "\t\treturn 0;"
      ],
      [
        2453,
        "\t}"
      ],
      [
        2454,
        ""
      ],
      [
        2455,
        "\tfor (n = 0; n < dev->cores; n++) {"
      ],
      [
        2456,
        "\t\tif (subsys_mgr.dec_owner[n] == filp) {"
      ],
      [
        2457,
        "\t\t\tPDEBUG(\"releasing dec core %i lock\\n\", n);"
      ],
      [
        2458,
        "\t\t\tReleaseDecoder(dev, n);"
      ],
      [
        2459,
        "\t\t}"
      ],
      [
        2460,
        "\t}"
      ],
      [
        2461,
        ""
      ],
      [
        2462,
        "\tMMURelease(filp, subsys_mgr.hantrodec_data.hwregs[0][HW_MMU]);"
      ],
      [
        2463,
        ""
      ],
      [
        2464,
        "\tPDEBUG(\"closed\\n\");"
      ],
      [
        2465,
        "\treturn 0;"
      ],
      [
        2466,
        "}"
      ]
    ],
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
    }
  },
  "hantro_vcmd_c:hantrovcmd_init": {
    "fn": "hantrovcmd_init",
    "file": "software/linux/subsys_driver/hantro_vcmd.c",
    "line": 4382,
    "endLine": 4687,
    "sig": "void *hantrovcmd_init(struct subsys_config *subsys, int subsys_num, void *platformdev)",
    "params": [
      {
        "name": "subsys",
        "type": "struct subsys_config *"
      },
      {
        "name": "subsys_num",
        "type": "int"
      },
      {
        "name": "platformdev",
        "type": "void *"
      }
    ],
    "callers": [
      "hantro_dec.c:hantrodec_probe@2769",
      "macro:func_ptr_ref@2538"
    ],
    "callees": [
      "ioremap@4385",
      "vmalloc@4395",
      "SubsysToVcmdCoreCfg@4400",
      "vcmd_init@4409",
      "pr_debug@4414",
      "init_bi_list@4432",
      "init_waitqueue_head@4434",
      "spin_lock_init@4435",
      "init_timer@4509",
      "add_timer@4512",
      "timer_setup@4514",
      "vcmd_reserve_IO@4529",
      "debugfs_create_dir@4533",
      "debugfs_create_u64@4536"
    ],
    "lines": [
      [
        4382,
        "void *hantrovcmd_init(struct subsys_config *subsys, int subsys_num, void *platformdev)"
      ],
      [
        4383,
        "{"
      ],
      [
        4384,
        "\t// reg_base = ioremap(BASE_ADDR + OFFSET, REG_SIZE);"
      ],
      [
        4385,
        "\tvdec_reg_base = ioremap(BASE_ADDR + VDEC_OFFSET, REG_SIZE);"
      ],
      [
        4386,
        "\tpp1_reg_base = ioremap(BASE_ADDR + PP1_OFFSET, REG_SIZE);"
      ],
      [
        4387,
        "\tpp_reg_base = ioremap(BASE_ADDR_PP, REG_SIZE);"
      ],
      [
        4429,
        "\t\t\tvcmd_mgr->vcmd_manager[k][i] = NULL;"
      ],
      [
        4430,
        "\t}"
      ],
      [
        4431,
        ""
      ],
      [
        4432,
        "\tinit_bi_list(&vcmd_mgr->global_process_manager);"
      ],
      [
        4433,
        ""
      ],
      [
        4434,
        "\tinit_waitqueue_head(&vcmd_mgr->vcmd_cmdbuf_memory_wait);"
      ],
      [
        4435,
        "\tspin_lock_init(&vcmd_mgr->vcmd_cmdbuf_alloc_lock);"
      ],
      [
        4436,
        "\tspin_lock_init(&vcmd_mgr->vcmd_process_manager_lock);"
      ],
      [
        4553,
        "\t\tif (hantrovcmd_data[i].vcmd_core_cfg.vcmd_irq != -1) {"
      ],
      [
        4554,
        "\t\t\tresult = request_irq("
      ],
      [
        4555,
        "\t\t\t\thantrovcmd_data[i].vcmd_core_cfg.vcmd_irq,"
      ],
      [
        4556,
        "\t\t\t\thantrovcmd_isr,"
      ],
      [
        4557,
        "\t\t\t\tIRQF_SHARED,"
      ],
      [
        4558,
        "\t\t\t\t\"vc8000_vcmd_driver\","
      ],
      [
        4559,
        "\t\t\t\t(void *)vcmd_mgr);"
      ],
      [
        4560,
        "\t\t\tif (result == -EINVAL) {"
      ],
      [
        4685,
        "\tpr_err(\"hantrovcmd: module not inserted\\n\");"
      ],
      [
        4686,
        "\treturn NULL;"
      ],
      [
        4687,
        "}"
      ]
    ],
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
    }
  },
  "hantro_vcmd_c:vcmd_init": {
    "fn": "vcmd_init",
    "file": "software/linux/subsys_driver/hantro_vcmd.c",
    "line": 3407,
    "endLine": 3686,
    "sig": "static int vcmd_init(vcmd_mgr_t *vcmd_mgr)",
    "params": [
      {
        "name": "vcmd_mgr",
        "type": "vcmd_mgr_t *"
      }
    ],
    "callers": [
      "hantro_vcmd.c:hantrovcmd_init@4409",
      "macro:func_ptr_ref@4382"
    ],
    "callees": [
      "address@3413",
      "pr_debug@3425",
      "pci_get_device@3429",
      "pci_enable_device@3436",
      "pci_resource_start@3441",
      "pci_resource_len@3448",
      "request_mem_region@3465",
      "ioremap_nocache@3475",
      "ioremap@3479",
      "release_mem_region@3485",
      "dma_alloc_coherent@3602",
      "dev_dbg@3607",
      "MMUKernelMemNodeMap@3614",
      "pci_disable_device@3682"
    ],
    "lines": [
      [
        3407,
        "static int vcmd_init(vcmd_mgr_t *vcmd_mgr)"
      ],
      [
        3408,
        "{"
      ],
      [
        3409,
        "\tstruct kernel_addr_desc addr;"
      ],
      [
        3410,
        "#ifdef PCIE_EN"
      ],
      [
        3411,
        "\t/* PCI device structure. */"
      ],
      [
        3412,
        "\tstruct pci_dev *g_vcmd_dev = NULL;"
      ],
      [
        3492,
        "\t\taddr.bus_address ="
      ],
      [
        3493,
        "\t\t\tvcmd_mgr->vcmd_buf_mem_pool.bus_address - gBaseDDRHw;"
      ],
      [
        3494,
        "\t\taddr.size = vcmd_mgr->vcmd_buf_mem_pool.size;"
      ],
      [
        3495,
        "\t\tif (MMUKernelMemNodeMap(&addr) != MMU_STATUS_OK)"
      ],
      [
        3496,
        "\t\t\tgoto out_pci_disable_device;"
      ],
      [
        3497,
        "\t\tvcmd_mgr->vcmd_buf_mem_pool.mmu_bus_address ="
      ],
      [
        3498,
        "\t\t\taddr.mmu_bus_address;"
      ],
      [
        3499,
        "\t\tpr_debug(\"Init: vcmd_mgr->vcmd_buf_mem_pool.mmu_bus_address=0x%llx.\\n\","
      ],
      [
        3591,
        "\t\t\t\t   vcmd_mgr->vcmd_registers_mem_pool.mmu_bus_address);"
      ],
      [
        3592,
        "\t}"
      ],
      [
        3593,
        "#else"
      ],
      [
        3594,
        "\t/* use dma_alloc_coherent for non-pcie env */"
      ],
      [
        3595,
        "#if 0"
      ],
      [
        3596,
        "\tg_vcmd_base_ddr_hw = alloc_base;"
      ],
      [
        3597,
        "\tg_vcmd_base_len = alloc_size * 1024 * 1024;"
      ],
      [
        3598,
        "#else"
      ],
      [
        3684,
        "out:"
      ],
      [
        3685,
        "\treturn -1;"
      ],
      [
        3686,
        "}"
      ]
    ],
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
    }
  },
  "hantro_vcmd_c:hantrovcmd_ioctl": {
    "fn": "hantrovcmd_ioctl",
    "file": "software/linux/subsys_driver/hantro_vcmd.c",
    "line": 2461,
    "endLine": 2722,
    "sig": "long hantrovcmd_ioctl(struct file *filp, unsigned int cmd, unsigned long arg)",
    "params": [
      {
        "name": "filp",
        "type": "struct file *"
      },
      {
        "name": "cmd",
        "type": "unsigned int"
      },
      {
        "name": "arg",
        "type": "unsigned long"
      }
    ],
    "callers": [
      "hantro_dec.c:hantrodec_ioctl@2360",
      "macro:func_ptr_ref@1859"
    ],
    "callees": [
      "ENOTTY@2480",
      "access_ok@2504",
      "copy_to_user@2536",
      "copy_from_user@2551",
      "get_process_manager_obj@2558",
      "spin_lock_irqsave@2563",
      "spin_unlock_irqrestore@2565",
      "reserve_cmdbuf@2620",
      "link_and_run_cmdbuf@2647",
      "__get_user@2662",
      "wait_cmdbuf_ready@2668",
      "__put_user@2671",
      "hantrovcmd_flush_slice_regs@2693",
      "release_cmdbuf@2704"
    ],
    "lines": [
      [
        2461,
        "long hantrovcmd_ioctl(struct file *filp, unsigned int cmd, unsigned long arg)"
      ],
      [
        2462,
        "{"
      ],
      [
        2463,
        "\tint err = 0;"
      ],
      [
        2464,
        "\tlong tmp;"
      ],
      [
        2465,
        "\tstatic int last_polling_cmd;"
      ],
      [
        2466,
        "\tvcmd_mgr_t *vcmd_mgr = (vcmd_mgr_t *)filp->private_data;"
      ],
      [
        2617,
        "\t\t\tPDEBUG(\"copy_from_user failed, returned %li\\n\", tmp);"
      ],
      [
        2618,
        "\t\t\treturn -EFAULT;"
      ],
      [
        2619,
        "\t\t}"
      ],
      [
        2620,
        "\t\tret = reserve_cmdbuf(vcmd_mgr, filp, &input_para);"
      ],
      [
        2621,
        "\t\tif (ret == 0) {"
      ],
      [
        2622,
        "\t\t\ttmp = copy_to_user((struct exchange_parameter __user *)arg,"
      ],
      [
        2623,
        "\t\t\t\t\t &input_para,"
      ],
      [
        2624,
        "\t\t\t\t\t sizeof(struct exchange_parameter));"
      ],
      [
        2644,
        "\t\t}"
      ],
      [
        2645,
        ""
      ],
      [
        2646,
        "\t\tPDEBUG(\"VCMD link and run CMDBUF %d\\n\", input_para.cmdbuf_id);"
      ],
      [
        2647,
        "\t\tretVal = link_and_run_cmdbuf(vcmd_mgr, filp, &input_para);"
      ],
      [
        2648,
        "\t\ttmp = copy_to_user((struct exchange_parameter __user *)arg,"
      ],
      [
        2649,
        "\t\t\t\t &input_para, sizeof(struct exchange_parameter));"
      ],
      [
        2650,
        "\t\tif (tmp) {"
      ],
      [
        2651,
        "\t\t\tPDEBUG(\"copy_to_user failed, returned %li\\n\", tmp);"
      ],
      [
        2665,
        "\t\tPDEBUG(\"VCMD wait for CMDBUF %d finishing.\\n\", cmdbuf_id);"
      ],
      [
        2666,
        ""
      ],
      [
        2667,
        "\t\t//TODO"
      ],
      [
        2668,
        "\t\ttmp = wait_cmdbuf_ready(vcmd_mgr, filp, cmdbuf_id, &irq_status_ret);"
      ],
      [
        2669,
        "\t\tcmdbuf_id = (u16)irq_status_ret;"
      ],
      [
        2670,
        "\t\tif (tmp == 0) {"
      ],
      [
        2671,
        "\t\t\t__put_user(cmdbuf_id, (u16 __user *)arg);"
      ],
      [
        2672,
        "\t\t\treturn tmp; //return core_id"
      ],
      [
        2701,
        ""
      ],
      [
        2702,
        "\t\tPDEBUG(\"VCMD release CMDBUF %d\\n\", cmdbuf_id);"
      ],
      [
        2703,
        ""
      ],
      [
        2704,
        "\t\trelease_cmdbuf(vcmd_mgr, filp, cmdbuf_id);"
      ],
      [
        2705,
        "\t\treturn 0;"
      ],
      [
        2706,
        "\t\t//break;"
      ],
      [
        2707,
        "\t}"
      ],
      [
        2708,
        "\tcase HANTRO_VCMD_IOCH_POLLING_CMDBUF: {"
      ],
      [
        2720,
        "\t}"
      ],
      [
        2721,
        "\treturn 0;"
      ],
      [
        2722,
        "}"
      ]
    ],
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
    }
  },
  "hantro_vcmd_c:reserve_cmdbuf": {
    "fn": "reserve_cmdbuf",
    "file": "software/linux/subsys_driver/hantro_vcmd.c",
    "line": 1731,
    "endLine": 1795,
    "sig": "static long reserve_cmdbuf(vcmd_mgr_t *vcmd_mgr, struct file *filp, struct exchange_parameter *input_para)",
    "params": [
      {
        "name": "vcmd_mgr",
        "type": "vcmd_mgr_t *"
      },
      {
        "name": "filp",
        "type": "struct file *"
      },
      {
        "name": "input_para",
        "type": "struct exchange_parameter *"
      }
    ],
    "callers": [
      "hantro_vcmd.c:hantrovcmd_ioctl@2620",
      "hantro_vcmd.c:read_main_module_all_registers@4298",
      "macro:func_ptr_ref@2461",
      "macro:func_ptr_ref@4286"
    ],
    "callees": [
      "get_process_manager_obj@1743",
      "spin_lock_irqsave@1748",
      "spin_unlock_irqrestore@1750",
      "wait_event_interruptible@1751",
      "wait_process_resource_rdy@1751",
      "create_cmdbuf_node@1754",
      "do_gettimeofday@1779",
      "ktime_get_real_ts64@1784"
    ],
    "lines": [
      [
        1731,
        "static long reserve_cmdbuf(vcmd_mgr_t *vcmd_mgr, struct file *filp,"
      ],
      [
        1732,
        "\t\t\t   struct exchange_parameter *input_para)"
      ],
      [
        1733,
        "{"
      ],
      [
        1734,
        "\tbi_list_node *new_cmdbuf_node = NULL;"
      ],
      [
        1735,
        "\tstruct cmdbuf_obj *cmdbuf_obj = NULL;"
      ],
      [
        1736,
        "\tstruct process_manager_obj *pmo = NULL;"
      ],
      [
        1751,
        "\tif (wait_event_interruptible(pmo->wait_queue, wait_process_resource_rdy(pmo)))"
      ],
      [
        1752,
        "\t\treturn -1;"
      ],
      [
        1753,
        ""
      ],
      [
        1754,
        "\tnew_cmdbuf_node = create_cmdbuf_node(vcmd_mgr);"
      ],
      [
        1755,
        "\tif (!new_cmdbuf_node)"
      ],
      [
        1756,
        "\t\treturn -1;"
      ],
      [
        1757,
        ""
      ],
      [
        1758,
        "\tcmdbuf_obj = (struct cmdbuf_obj *)new_cmdbuf_node->data;"
      ],
      [
        1793,
        ""
      ],
      [
        1794,
        "\treturn 0;"
      ],
      [
        1795,
        "}"
      ]
    ],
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
    }
  },
  "hantro_vcmd_c:link_and_run_cmdbuf": {
    "fn": "link_and_run_cmdbuf",
    "file": "software/linux/subsys_driver/hantro_vcmd.c",
    "line": 1970,
    "endLine": 2168,
    "sig": "static long link_and_run_cmdbuf(vcmd_mgr_t *vcmd_mgr, struct file *filp, struct exchange_parameter *input_para)",
    "params": [
      {
        "name": "vcmd_mgr",
        "type": "vcmd_mgr_t *"
      },
      {
        "name": "filp",
        "type": "struct file *"
      },
      {
        "name": "input_para",
        "type": "struct exchange_parameter *"
      }
    ],
    "callers": [
      "hantro_vcmd.c:hantrovcmd_ioctl@2647",
      "hantro_vcmd.c:read_main_module_all_registers@4302",
      "macro:func_ptr_ref@2461",
      "macro:func_ptr_ref@4286"
    ],
    "callees": [
      "PrintInstr@2008",
      "BIT@2037",
      "down_interruptible@2045",
      "select_vcmd@2049",
      "up@2051",
      "pr_debug@2057",
      "spin_lock_irqsave@2110",
      "find_last_linked_cmdbuf@2111",
      "vcmd_link_cmdbuf@2113",
      "ioread32@2115",
      "sprintf@2120",
      "debugfs_create_file@2121",
      "do_gettimeofday@2126",
      "ktime_get_real_ts64@2131"
    ],
    "lines": [
      [
        1970,
        "static long link_and_run_cmdbuf(vcmd_mgr_t *vcmd_mgr, struct file *filp,"
      ],
      [
        1971,
        "\t\t\t\tstruct exchange_parameter *input_para)"
      ],
      [
        1972,
        "{"
      ],
      [
        1973,
        "\tstruct cmdbuf_obj *cmdbuf_obj = NULL;"
      ],
      [
        1974,
        "\tbi_list_node *new_cmdbuf_node = NULL;"
      ],
      [
        1975,
        "\tbi_list_node *last_cmdbuf_node;"
      ],
      [
        2046,
        "\t\t\t&vcmd_mgr->vcmd_reserve_cmdbuf_sem[cmdbuf_obj->module_type]))"
      ],
      [
        2047,
        "\t\treturn -ERESTARTSYS;"
      ],
      [
        2048,
        ""
      ],
      [
        2049,
        "\treturn_value = select_vcmd(vcmd_mgr, new_cmdbuf_node);"
      ],
      [
        2050,
        "\tif (return_value) {"
      ],
      [
        2051,
        "\t\tup(&vcmd_mgr->vcmd_reserve_cmdbuf_sem[cmdbuf_obj->module_type]);"
      ],
      [
        2052,
        "\t\treturn return_value;"
      ],
      [
        2053,
        "\t}"
      ],
      [
        2110,
        "\tspin_lock_irqsave(dev->spinlock, flags);"
      ],
      [
        2111,
        "\tlast_cmdbuf_node = find_last_linked_cmdbuf(new_cmdbuf_node);"
      ],
      [
        2112,
        "\trecord_last_cmdbuf_rdy_num = dev->sw_cmdbuf_rdy_num;"
      ],
      [
        2113,
        "\tvcmd_link_cmdbuf(dev, last_cmdbuf_node);"
      ],
      [
        2114,
        "#ifdef SUPPORT_DBGFS"
      ],
      [
        2115,
        "\tu32 hw_rdy_cmdbuf_num = ioread32((void __iomem *)(hantrovcmd_data[cmdbuf_obj->core_id].hwregs + 3 * 4));"
      ],
      [
        2116,
        ""
      ],
      [
        2117,
        "\tnum_cmdbuf_linked[input_para->core_id] = dev->sw_cmdbuf_rdy_num - hw_rdy_cmdbuf_num;"
      ],
      [
        2151,
        "\t\t\t\t\t   ->cmdbuf_id,"
      ],
      [
        2152,
        "\t\t\t\t   ((struct cmdbuf_obj *)last_cmdbuf_node->data)"
      ],
      [
        2153,
        "\t\t\t\t\t   ->cmdbuf_run_done);"
      ],
      [
        2154,
        "\t\tvcmd_start(dev, last_cmdbuf_node);"
      ],
      [
        2155,
        "\t} else {"
      ],
      [
        2156,
        "\t\t//just update cmdbuf ready number"
      ],
      [
        2157,
        "\t\tif (record_last_cmdbuf_rdy_num != dev->sw_cmdbuf_rdy_num)"
      ],
      [
        2158,
        "\t\t\tvcmd_write_register_value((const void *)dev->hwregs,"
      ],
      [
        2166,
        ""
      ],
      [
        2167,
        "\treturn 0;"
      ],
      [
        2168,
        "}"
      ]
    ],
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
    }
  },
  "hantro_vcmd_c:vcmd_link_cmdbuf": {
    "fn": "vcmd_link_cmdbuf",
    "file": "software/linux/subsys_driver/hantro_vcmd.c",
    "line": 3688,
    "endLine": 3831,
    "sig": "static void vcmd_link_cmdbuf(struct hantrovcmd_dev *dev, bi_list_node *last_linked_cmdbuf_node)",
    "params": [
      {
        "name": "dev",
        "type": "struct hantrovcmd_dev *"
      },
      {
        "name": "last_linked_cmdbuf_node",
        "type": "bi_list_node *"
      }
    ],
    "callers": [
      "hantro_vcmd.c:link_and_run_cmdbuf@2113",
      "hantro_vcmd.c:hantrovcmd_isr@5111",
      "macro:func_ptr_ref@1970",
      "macro:func_ptr_ref@4881"
    ],
    "callees": [
      "do_gettimeofday@3701",
      "ktime_get_real_ts64@3706",
      "BIT@3735",
      "pr_debug@3818"
    ],
    "lines": [
      [
        3688,
        "static void vcmd_link_cmdbuf(struct hantrovcmd_dev *dev,"
      ],
      [
        3689,
        "\t\t\t\t bi_list_node *last_linked_cmdbuf_node)"
      ],
      [
        3690,
        "{"
      ],
      [
        3691,
        "\tbi_list_node *new_cmdbuf_node = NULL;"
      ],
      [
        3692,
        "\tbi_list_node *next_cmdbuf_node = NULL;"
      ],
      [
        3693,
        "\tstruct cmdbuf_obj *cmdbuf_obj = NULL;"
      ],
      [
        3694,
        "\tstruct cmdbuf_obj *next_cmdbuf_obj = NULL;"
      ],
      [
        3695,
        "\tu32 *jmp_addr = NULL;"
      ],
      [
        3696,
        "\tu32 operation_code;"
      ],
      [
        3697,
        "#ifdef SUPPORT_DBGFS"
      ],
      [
        3698,
        "\tif (active_state[dev->core_id] == 0) {"
      ],
      [
        3699,
        "\t\tu64 time_num;"
      ],
      [
        3784,
        "\t\t\toperation_code >>= 16;"
      ],
      [
        3785,
        "\t\t\toperation_code <<= 16;"
      ],
      [
        3786,
        "\t\t\t*(jmp_addr - 4) ="
      ],
      [
        3787,
        "\t\t\t\t(u32)(operation_code | JMP_RDY_1 |"
      ],
      [
        3788,
        "\t\t\t\t\t  ((next_cmdbuf_obj->cmdbuf_size + 7) / 8));"
      ],
      [
        3789,
        "\t\t\tnext_cmdbuf_obj->cmdbuf_data_linked = 1;"
      ],
      [
        3790,
        "\t\t\tdev->sw_cmdbuf_rdy_num++;"
      ],
      [
        3791,
        "\t\t\t//modify nop code of next cmdbuf"
      ],
      [
        3829,
        "\t\tnew_cmdbuf_node = new_cmdbuf_node->next;"
      ],
      [
        3830,
        "\t}"
      ],
      [
        3831,
        "}"
      ]
    ],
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
    }
  },
  "hantro_vcmd_c:hantrovcmd_isr": {
    "fn": "hantrovcmd_isr",
    "file": "software/linux/subsys_driver/hantro_vcmd.c",
    "line": 4881,
    "endLine": 5542,
    "sig": "static irqreturn_t hantrovcmd_isr(int irq, void *dev_id) #endif",
    "params": [
      {
        "name": "irq",
        "type": "int"
      },
      {
        "name": "dev_id",
        "type": "void *"
      }
    ],
    "callers": [
      "hantro_vcmd.c:hantrovcmd_ioctl@2715",
      "hantro_vcmd.c:read_main_module_all_registers@4310",
      "macro:func_ptr_ref@2461",
      "macro:func_ptr_ref@4382"
    ],
    "callees": [
      "print_vdec_register_value@4905",
      "print_pp1_register_value@4906",
      "print_pp_cycle_register@4907",
      "do_gettimeofday@4940",
      "ktime_get_real_ts64@4945",
      "spin_lock_irqsave@4966",
      "vcmd_read_reg@4969",
      "vcmd_write_reg@4971",
      "spin_unlock_irqrestore@4973",
      "vcmd_get_register_value@4985",
      "ioread32@4997",
      "iowrite32@5005",
      "wake_up_interruptible_all@5020",
      "pr_debug@5036"
    ],
    "lines": [
      [
        4881,
        "static irqreturn_t hantrovcmd_isr(int irq, void *dev_id)"
      ],
      [
        4882,
        "#endif"
      ],
      [
        4883,
        "{"
      ],
      [
        4884,
        "\tunsigned int handled = 0;"
      ],
      [
        4885,
        "\tvcmd_mgr_t *vcmd_mgr = (vcmd_mgr_t *)dev_id;"
      ],
      [
        4886,
        "\tstruct hantrovcmd_dev *dev = NULL;"
      ],
      [
        5017,
        "\t\t\t\t\t\tVCMD_REGISTER_INT_STATUS_OFFSET);"
      ],
      [
        5018,
        "\t\t\t\tif (!irq_status) {"
      ],
      [
        5019,
        "\t\t\t\t\tspin_unlock_irqrestore(dev->spinlock, flags);"
      ],
      [
        5020,
        "\t\t\t\t\twake_up_interruptible_all(dev->wait_queue);"
      ],
      [
        5021,
        "\t\t\t\t\treturn IRQ_HANDLED;"
      ],
      [
        5022,
        "\t\t\t\t}"
      ],
      [
        5023,
        "\t\t\t} else {"
      ],
      [
        5024,
        "\t\t\t\tspin_unlock_irqrestore(dev->spinlock, flags);"
      ],
      [
        5107,
        "\t\t\t\tnew_cmdbuf_node = new_cmdbuf_node->next;"
      ],
      [
        5108,
        "\t\t\t}"
      ],
      [
        5109,
        "\t\t\tbase_cmdbuf_node = new_cmdbuf_node;"
      ],
      [
        5110,
        "\t\t\tvcmd_delink_cmdbuf(dev, base_cmdbuf_node);"
      ],
      [
        5111,
        "\t\t\tvcmd_link_cmdbuf(dev, base_cmdbuf_node);"
      ],
      [
        5112,
        "\t\t\tif (dev->sw_cmdbuf_rdy_num != 0)"
      ],
      [
        5113,
        "\t\t\t\t//restart new command"
      ],
      [
        5114,
        "\t\t\t\tvcmd_start(dev, base_cmdbuf_node);"
      ],
      [
        5115,
        "\t\t\thandled++;"
      ],
      [
        5116,
        "\t\t\tspin_unlock_irqrestore(dev->spinlock, flags);"
      ],
      [
        5117,
        "\t\t\treturn IRQ_HANDLED;"
      ],
      [
        5118,
        "\t\t}"
      ],
      [
        5540,
        "\twake_up_interruptible_all(&vcmd_mgr->mc_wait_queue);"
      ],
      [
        5541,
        "\treturn IRQ_HANDLED;"
      ],
      [
        5542,
        "}"
      ]
    ],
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
    }
  },
  "hantro_vcmd_c:vcmd_start": {
    "fn": "vcmd_start",
    "file": "software/linux/subsys_driver/hantro_vcmd.c",
    "line": 3958,
    "endLine": 4128,
    "sig": "static void vcmd_start(struct hantrovcmd_dev *dev, bi_list_node *first_linked_cmdbuf_node)",
    "params": [
      {
        "name": "dev",
        "type": "struct hantrovcmd_dev *"
      },
      {
        "name": "first_linked_cmdbuf_node",
        "type": "bi_list_node *"
      }
    ],
    "callers": [
      "hantro_vcmd.c:link_and_run_cmdbuf@2154",
      "hantro_vcmd.c:hantrovcmd_isr@5114",
      "macro:func_ptr_ref@1970",
      "macro:func_ptr_ref@4881"
    ],
    "callees": [
      "printk_vcmd_register_debug@3967",
      "vcmd_set_register_mirror_value@3975",
      "vcmd_write_register_value@4073",
      "vcmd_write_reg@4079",
      "vcmd_read_reg@4080",
      "vcmd_get_register_value@4102",
      "ConfigAXIFE_MMU_BYVCMD@4112",
      "asic@4115"
    ],
    "lines": [
      [
        3958,
        "static void vcmd_start(struct hantrovcmd_dev *dev,"
      ],
      [
        3959,
        "\t\t\t   bi_list_node *first_linked_cmdbuf_node)"
      ],
      [
        3960,
        "{"
      ],
      [
        3961,
        "\tstruct cmdbuf_obj *cmdbuf_obj = NULL;"
      ],
      [
        3962,
        ""
      ],
      [
        3963,
        "\tif (dev->working_state == WORKING_STATE_IDLE) {"
      ],
      [
        4109,
        "\t\t\tdev->working_state = WORKING_STATE_WORKING;"
      ],
      [
        4110,
        ""
      ],
      [
        4111,
        "\t\t\tif (dev->hw_version_id >= HW_ID_1_2_1)"
      ],
      [
        4112,
        "\t\t\t\tConfigAXIFE_MMU_BYVCMD(&dev);"
      ],
      [
        4113,
        ""
      ],
      [
        4114,
        "\t\t\t//start"
      ],
      [
        4115,
        "\t\t\t//this bit should be set 1 only when need to reset dec400 in asic(like Zebu)"
      ],
      [
        4116,
        "\t\t\tvcmd_set_register_mirror_value("
      ],
      [
        4126,
        "\t\t}"
      ],
      [
        4127,
        "\t}"
      ],
      [
        4128,
        "}"
      ]
    ],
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
    }
  },
  "hantro_vcmd_c:ConfigAXIFE_MMU_BYVCMD": {
    "fn": "ConfigAXIFE_MMU_BYVCMD",
    "file": "software/linux/subsys_driver/hantro_vcmd.c",
    "line": 3860,
    "endLine": 3956,
    "sig": "static void ConfigAXIFE_MMU_BYVCMD(struct hantrovcmd_dev **device)",
    "params": [
      {
        "name": "device",
        "type": "struct hantrovcmd_dev **"
      }
    ],
    "callers": [
      "hantro_vcmd.c:vcmd_start@4112",
      "macro:func_ptr_ref@3958"
    ],
    "callees": [
      "GetMMUAddress@3896",
      "pr_debug@3903",
      "vcmd_write_reg@3951"
    ],
    "lines": [
      [
        3860,
        "static void ConfigAXIFE_MMU_BYVCMD(struct hantrovcmd_dev **device)"
      ],
      [
        3861,
        "{"
      ],
      [
        3862,
        "#ifdef HANTROVCMD_ENABLE_IP_SUPPORT"
      ],
      [
        3863,
        "\tu32 i = 0;"
      ],
      [
        3864,
        "\tu64 address = 0, address_ext = 0;"
      ],
      [
        3865,
        "\tu32 mirror_index, register_index, register_value;"
      ],
      [
        3893,
        "\t}"
      ],
      [
        3894,
        ""
      ],
      [
        3895,
        "\t//enable MMU by VCMD"
      ],
      [
        3896,
        "\taddress = GetMMUAddress();"
      ],
      [
        3897,
        "\tif (!address)"
      ],
      [
        3898,
        "\t\treturn;"
      ],
      [
        3899,
        ""
      ],
      [
        3900,
        "#ifndef PCIE_EN"
      ],
      [
        3948,
        ""
      ],
      [
        3949,
        "\tfor (i = 0; i < mirror_index - VCMD_REGISTER_INDEX_SW_INIT_CMD0; i++) {"
      ],
      [
        3950,
        "\t\tregister_index = (i + VCMD_REGISTER_INDEX_SW_INIT_CMD0) * 4;"
      ],
      [
        3951,
        "\t\tvcmd_write_reg("
      ],
      [
        3952,
        "\t\t\t(const void *)dev->hwregs, register_index,"
      ],
      [
        3953,
        "\t\t\tdev->reg_mirror[i + VCMD_REGISTER_INDEX_SW_INIT_CMD0]);"
      ],
      [
        3954,
        "\t}"
      ],
      [
        3955,
        "#endif"
      ],
      [
        3956,
        "}"
      ]
    ],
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
    }
  },
  "hantro_vcmd_c:wait_cmdbuf_ready": {
    "fn": "wait_cmdbuf_ready",
    "file": "software/linux/subsys_driver/hantro_vcmd.c",
    "line": 2301,
    "endLine": 2411,
    "sig": "static unsigned int wait_cmdbuf_ready(vcmd_mgr_t *vcmd_mgr, struct file *filp, u16 cmdbuf_id, u32 *irq_status_ret)",
    "params": [
      {
        "name": "vcmd_mgr",
        "type": "vcmd_mgr_t *"
      },
      {
        "name": "filp",
        "type": "struct file *"
      },
      {
        "name": "cmdbuf_id",
        "type": "u16"
      },
      {
        "name": "irq_status_ret",
        "type": "u32 *"
      }
    ],
    "callers": [
      "hantro_vcmd.c:check_mc_cmdbuf_irq@2208",
      "hantro_vcmd.c:hantrovcmd_ioctl@2668",
      "hantro_vcmd.c:read_main_module_all_registers@4316",
      "macro:func_ptr_ref@2461",
      "macro:func_ptr_ref@4286"
    ],
    "callees": [
      "get_random_bytes@2327",
      "init_timer@2370",
      "timer_setup@2373",
      "add_timer@2378",
      "wait_event_interruptible@2386",
      "check_cmdbuf_irq@2387",
      "get_process_manager_obj@2396",
      "check_mc_cmdbuf_irq@2402"
    ],
    "lines": [
      [
        2301,
        "static unsigned int wait_cmdbuf_ready(vcmd_mgr_t *vcmd_mgr, struct file *filp,"
      ],
      [
        2302,
        "\t\t\t\t\t  u16 cmdbuf_id, u32 *irq_status_ret)"
      ],
      [
        2303,
        "{"
      ],
      [
        2304,
        "\tstruct cmdbuf_obj *cmdbuf_obj = NULL;"
      ],
      [
        2305,
        "\tbi_list_node *new_cmdbuf_node = NULL;"
      ],
      [
        2306,
        "\tstruct hantrovcmd_dev *dev = NULL;"
      ],
      [
        2383,
        "#endif"
      ],
      [
        2384,
        "\t"
      ],
      [
        2385,
        ""
      ],
      [
        2386,
        "\t\tif (wait_event_interruptible(*dev->wait_queue,"
      ],
      [
        2387,
        "\t\t\t\t\t\t check_cmdbuf_irq(dev, cmdbuf_obj,"
      ],
      [
        2388,
        "\t\t\t\t\t\t\t\t  irq_status_ret))) {"
      ],
      [
        2389,
        "\t\t\tPDEBUG(\"vcmd_wait_queue_0 interrupted\\n\");"
      ],
      [
        2390,
        "\t\t\treturn -ERESTARTSYS;"
      ],
      [
        2409,
        ""
      ],
      [
        2410,
        "\treturn 0;"
      ],
      [
        2411,
        "}"
      ]
    ],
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
    }
  },
  "hantro_vcmd_c:release_cmdbuf": {
    "fn": "release_cmdbuf",
    "file": "software/linux/subsys_driver/hantro_vcmd.c",
    "line": 1841,
    "endLine": 1907,
    "sig": "static long release_cmdbuf(vcmd_mgr_t *vcmd_mgr, struct file *filp, u16 cmdbuf_id)",
    "params": [
      {
        "name": "vcmd_mgr",
        "type": "vcmd_mgr_t *"
      },
      {
        "name": "filp",
        "type": "struct file *"
      },
      {
        "name": "cmdbuf_id",
        "type": "u16"
      }
    ],
    "callers": [
      "hantro_vcmd.c:hantrovcmd_ioctl@2704",
      "hantro_vcmd.c:read_main_module_all_registers@4334",
      "macro:func_ptr_ref@2461"
    ],
    "callees": [
      "spin_lock_irqsave@1868",
      "spin_unlock_irqrestore@1870",
      "down_interruptible@1872",
      "remove_cmdbuf_node_from_list@1884",
      "wake_up_interruptible_all@1894",
      "free_cmdbuf_node@1896",
      "up@1905"
    ],
    "lines": [
      [
        1841,
        "static long release_cmdbuf(vcmd_mgr_t *vcmd_mgr, struct file *filp, u16 cmdbuf_id)"
      ],
      [
        1842,
        "{"
      ],
      [
        1843,
        "\tstruct cmdbuf_obj *cmdbuf_obj = NULL;"
      ],
      [
        1844,
        "\tbi_list_node *last_cmdbuf_node = NULL;"
      ],
      [
        1845,
        "\tbi_list_node *new_cmdbuf_node = NULL;"
      ],
      [
        1846,
        "\tbi_list *list = NULL;"
      ],
      [
        1881,
        "\t\t//remove current node"
      ],
      [
        1882,
        "\t\tcmdbuf_obj = (struct cmdbuf_obj *)new_cmdbuf_node->data;"
      ],
      [
        1883,
        "\t\tif (cmdbuf_obj->cmdbuf_need_remove == 1) {"
      ],
      [
        1884,
        "\t\t\tnew_cmdbuf_node = remove_cmdbuf_node_from_list("
      ],
      [
        1885,
        "\t\t\t\tlist, new_cmdbuf_node);"
      ],
      [
        1886,
        "\t\t\tif (new_cmdbuf_node) {"
      ],
      [
        1887,
        "\t\t\t\t//free node"
      ],
      [
        1888,
        "\t\t\t\tvcmd_mgr->global_cmdbuf_node[cmdbuf_obj->cmdbuf_id] = NULL;"
      ],
      [
        1905,
        "\tup(&vcmd_mgr->vcmd_reserve_cmdbuf_sem[module_type]);"
      ],
      [
        1906,
        "\treturn 0;"
      ],
      [
        1907,
        "}"
      ]
    ],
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
    }
  },
  "bidirect_list_c:init_bi_list": {
    "fn": "init_bi_list",
    "file": "software/linux/subsys_driver/bidirect_list.c",
    "line": 104,
    "endLine": 108,
    "sig": "void init_bi_list(bi_list *list)",
    "params": [
      {
        "name": "list",
        "type": "bi_list *"
      }
    ],
    "callers": [
      "hantro_vcmd.c:hantrovcmd_init@4432",
      "macro:func_ptr_ref@4382"
    ],
    "callees": [],
    "lines": [
      [
        104,
        "void init_bi_list(bi_list *list)"
      ],
      [
        105,
        "{"
      ],
      [
        106,
        "\tlist->head = NULL;"
      ],
      [
        107,
        "\tlist->tail = NULL;"
      ],
      [
        108,
        "}"
      ]
    ],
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
    }
  },
  "bidirect_list_c:bi_list_insert_node_tail": {
    "fn": "bi_list_insert_node_tail",
    "file": "software/linux/subsys_driver/bidirect_list.c",
    "line": 128,
    "endLine": 145,
    "sig": "void bi_list_insert_node_tail(bi_list *list, bi_list_node *current_node)",
    "params": [
      {
        "name": "list",
        "type": "bi_list *"
      },
      {
        "name": "current_node",
        "type": "bi_list_node *"
      }
    ],
    "callers": [
      "hantro_vcmd.c:select_vcmd@1338",
      "hantro_vcmd.c:create_kernel_process_manager@2813",
      "hantro_vcmd.c:hantrovcmd_open@2993",
      "bidirect_list.c:bi_list_insert_node_before@173",
      "macro:func_ptr_ref@1308",
      "macro:func_ptr_ref@2804"
    ],
    "callees": [],
    "lines": [
      [
        128,
        "void bi_list_insert_node_tail(bi_list *list, bi_list_node *current_node)"
      ],
      [
        129,
        "{"
      ],
      [
        130,
        "\tif (!current_node) {"
      ],
      [
        131,
        "\t\tPDEBUG(\"%s\\n\", \"insert node tail  NULL\");"
      ],
      [
        132,
        "\t\treturn;"
      ],
      [
        133,
        "\t}"
      ],
      [
        134,
        "\tif (list->tail) {"
      ],
      [
        135,
        "\t\tcurrent_node->previous = list->tail;"
      ],
      [
        136,
        "\t\tlist->tail->next = current_node;"
      ],
      [
        137,
        "\t\tlist->tail = current_node;"
      ],
      [
        138,
        "\t\tlist->tail->next = NULL;"
      ],
      [
        139,
        "\t} else {"
      ],
      [
        140,
        "\t\tlist->head = current_node;"
      ],
      [
        141,
        "\t\tlist->tail = current_node;"
      ],
      [
        142,
        "\t\tcurrent_node->next = NULL;"
      ],
      [
        143,
        "\t\tcurrent_node->previous = NULL;"
      ],
      [
        144,
        "\t}"
      ],
      [
        145,
        "}"
      ]
    ],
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
    }
  },
  "bidirect_list_c:bi_list_insert_node_before": {
    "fn": "bi_list_insert_node_before",
    "file": "software/linux/subsys_driver/bidirect_list.c",
    "line": 147,
    "endLine": 175,
    "sig": "void bi_list_insert_node_before(bi_list *list, bi_list_node *base_node, bi_list_node *new_node)",
    "params": [
      {
        "name": "list",
        "type": "bi_list *"
      },
      {
        "name": "base_node",
        "type": "bi_list_node *"
      },
      {
        "name": "new_node",
        "type": "bi_list_node *"
      }
    ],
    "callers": [
      "hantro_vcmd.c:select_vcmd@1689",
      "macro:func_ptr_ref@1308"
    ],
    "callees": [
      "bi_list_insert_node_tail@173"
    ],
    "lines": [
      [
        147,
        "void bi_list_insert_node_before(bi_list *list, bi_list_node *base_node,"
      ],
      [
        148,
        "\t\t\t\tbi_list_node *new_node)"
      ],
      [
        149,
        "{"
      ],
      [
        150,
        "\tbi_list_node *temp_node_previous = NULL;"
      ],
      [
        151,
        ""
      ],
      [
        152,
        "\tif (!new_node) {"
      ],
      [
        153,
        "\t\tPDEBUG(\"%s\\n\", \"insert node before new node NULL\");"
      ],
      [
        154,
        "\t\treturn;"
      ],
      [
        155,
        "\t}"
      ],
      [
        156,
        "\tif (base_node) {"
      ],
      [
        157,
        "\t\tif (base_node->previous) {"
      ],
      [
        158,
        "\t\t\t//at middle position"
      ],
      [
        159,
        "\t\t\ttemp_node_previous = base_node->previous;"
      ],
      [
        160,
        "\t\t\ttemp_node_previous->next = new_node;"
      ],
      [
        161,
        "\t\t\tnew_node->next = base_node;"
      ],
      [
        162,
        "\t\t\tbase_node->previous = new_node;"
      ],
      [
        163,
        "\t\t\tnew_node->previous = temp_node_previous;"
      ],
      [
        164,
        "\t\t} else {"
      ],
      [
        165,
        "\t\t\t//at head"
      ],
      [
        166,
        "\t\t\tbase_node->previous = new_node;"
      ],
      [
        167,
        "\t\t\tnew_node->next = base_node;"
      ],
      [
        168,
        "\t\t\tlist->head = new_node;"
      ],
      [
        169,
        "\t\t\tnew_node->previous = NULL;"
      ],
      [
        170,
        "\t\t}"
      ],
      [
        171,
        "\t} else {"
      ],
      [
        172,
        "\t\t//at tail"
      ],
      [
        173,
        "\t\tbi_list_insert_node_tail(list, new_node);"
      ],
      [
        174,
        "\t}"
      ],
      [
        175,
        "}"
      ]
    ],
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
    }
  },
  "bidirect_list_c:bi_list_remove_node": {
    "fn": "bi_list_remove_node",
    "file": "software/linux/subsys_driver/bidirect_list.c",
    "line": 177,
    "endLine": 206,
    "sig": "void bi_list_remove_node(bi_list *list, bi_list_node *current_node)",
    "params": [
      {
        "name": "list",
        "type": "bi_list *"
      },
      {
        "name": "current_node",
        "type": "bi_list_node *"
      }
    ],
    "callers": [
      "hantro_vcmd.c:remove_cmdbuf_node_from_list@1168",
      "hantro_vcmd.c:release_cmdbuf_node_cleanup@1939",
      "hantro_vcmd.c:release_process_node_cleanup@2797",
      "hantro_vcmd.c:vcmd_delink_rm_cmdbuf@2936",
      "macro:func_ptr_ref@1160",
      "macro:func_ptr_ref@1929"
    ],
    "callees": [],
    "lines": [
      [
        177,
        "void bi_list_remove_node(bi_list *list, bi_list_node *current_node)"
      ],
      [
        178,
        "{"
      ],
      [
        179,
        "\tbi_list_node *temp_node_previous = NULL;"
      ],
      [
        180,
        "\tbi_list_node *temp_node_next = NULL;"
      ],
      [
        181,
        ""
      ],
      [
        182,
        "\tif (!current_node) {"
      ],
      [
        183,
        "\t\tPDEBUG(\"%s\\n\", \"remove node NULL\");"
      ],
      [
        184,
        "\t\treturn;"
      ],
      [
        185,
        "\t}"
      ],
      [
        186,
        "\ttemp_node_next = current_node->next;"
      ],
      [
        187,
        "\ttemp_node_previous = current_node->previous;"
      ],
      [
        188,
        ""
      ],
      [
        189,
        "\tif (!temp_node_next && !temp_node_previous) {"
      ],
      [
        190,
        "\t\t//there is only one node."
      ],
      [
        191,
        "\t\tlist->head = NULL;"
      ],
      [
        192,
        "\t\tlist->tail = NULL;"
      ],
      [
        193,
        "\t} else if (!temp_node_next) {"
      ],
      [
        194,
        "\t\t//at tail"
      ],
      [
        195,
        "\t\tlist->tail = temp_node_previous;"
      ],
      [
        196,
        "\t\ttemp_node_previous->next = NULL;"
      ],
      [
        197,
        "\t} else if (!temp_node_previous) {"
      ],
      [
        198,
        "\t\t//at head"
      ],
      [
        199,
        "\t\tlist->head = temp_node_next;"
      ],
      [
        200,
        "\t\ttemp_node_next->previous = NULL;"
      ],
      [
        201,
        "\t} else {"
      ],
      [
        202,
        "\t\t//at middle position"
      ],
      [
        203,
        "\t\ttemp_node_previous->next = temp_node_next;"
      ],
      [
        204,
        "\t\ttemp_node_next->previous = temp_node_previous;"
      ],
      [
        205,
        "\t}"
      ],
      [
        206,
        "}"
      ]
    ],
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
    }
  },
  "libdec24_umap_c:libdec24_umap_init": {
    "fn": "libdec24_umap_init",
    "file": "software/linux/subsys_driver/libdec24_umap.c",
    "line": 97,
    "endLine": 167,
    "sig": "int libdec24_umap_init(void)",
    "params": [],
    "callers": [
      "hantro_dec.c:hantrodec_probe@2728",
      "macro:func_ptr_ref@2538"
    ],
    "callees": [
      "umap_init@111",
      "libdec24_register_user_entry@119",
      "libdec24_umap_exit@165"
    ],
    "lines": [
      [
        97,
        "int libdec24_umap_init(void)"
      ],
      [
        98,
        "{"
      ],
      [
        99,
        "    struct umap_init_desc init_desc;"
      ],
      [
        100,
        "    int ret;"
      ],
      [
        101,
        ""
      ],
      [
        102,
        "    if (g_libdec24_umap.ctx)"
      ],
      [
        116,
        "    }"
      ],
      [
        117,
        ""
      ],
      [
        118,
        "#ifdef VCDPP_MODULE"
      ],
      [
        119,
        "    ret = libdec24_register_user_entry(g_libdec24_umap.ctx,"
      ],
      [
        120,
        "                                       &g_libdec24_umap.frame_rate,"
      ],
      [
        121,
        "                                       \"frame_rate\","
      ],
      [
        122,
        "                                       frame_rate_agg);"
      ],
      [
        123,
        "    if (ret)"
      ],
      [
        162,
        "    return 0;"
      ],
      [
        163,
        ""
      ],
      [
        164,
        "err:"
      ],
      [
        165,
        "    libdec24_umap_exit();"
      ],
      [
        166,
        "    return ret;"
      ],
      [
        167,
        "}"
      ]
    ],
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
    }
  },
  "libdec24_umap_c:libdec24_register_user_entry": {
    "fn": "libdec24_register_user_entry",
    "file": "software/linux/subsys_driver/libdec24_umap.c",
    "line": 77,
    "endLine": 95,
    "sig": "static int libdec24_register_user_entry(struct umap_ctx *ctx, struct umap_entry **entry, const char *path, umap_aggregate_fn agg_fn)",
    "params": [
      {
        "name": "ctx",
        "type": "struct umap_ctx *"
      },
      {
        "name": "entry",
        "type": "struct umap_entry **"
      },
      {
        "name": "path",
        "type": "const char *"
      },
      {
        "name": "agg_fn",
        "type": "int"
      }
    ],
    "callers": [
      "libdec24_umap.c:libdec24_umap_init@119"
    ],
    "callees": [
      "umap_entry_register@91"
    ],
    "lines": [
      [
        77,
        "static int libdec24_register_user_entry(struct umap_ctx *ctx,"
      ],
      [
        78,
        "                                        struct umap_entry **entry,"
      ],
      [
        79,
        "                                        const char *path,"
      ],
      [
        80,
        "                                        umap_aggregate_fn agg_fn)"
      ],
      [
        81,
        "{"
      ],
      [
        82,
        "    struct umap_entry_desc desc;"
      ],
      [
        83,
        ""
      ],
      [
        84,
        "    desc.path = path;"
      ],
      [
        85,
        "    desc.mode = 0444;"
      ],
      [
        86,
        "    desc.source = UMAP_ENTRY_USER;"
      ],
      [
        87,
        "    desc.show = NULL;"
      ],
      [
        88,
        "    desc.agg_fn = agg_fn;"
      ],
      [
        89,
        "    desc.data = NULL;"
      ],
      [
        90,
        ""
      ],
      [
        91,
        "    *entry = umap_entry_register(ctx, &desc);"
      ],
      [
        92,
        "    if (IS_ERR(*entry))"
      ],
      [
        93,
        "        return PTR_ERR(*entry);"
      ],
      [
        94,
        "    return 0;"
      ],
      [
        95,
        "}"
      ]
    ],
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
    }
  },
  "libdec24_umap_c:libdec24_umap_exit": {
    "fn": "libdec24_umap_exit",
    "file": "software/linux/subsys_driver/libdec24_umap.c",
    "line": 169,
    "endLine": 202,
    "sig": "void libdec24_umap_exit(void)",
    "params": [],
    "callers": [
      "hantro_dec.c:hantrodec_probe@2865",
      "hantro_dec.c:hantrodec_remove@2965",
      "libdec24_umap.c:libdec24_umap_init@165",
      "macro:func_ptr_ref@2538",
      "macro:func_ptr_ref@2881"
    ],
    "callees": [
      "umap_entry_unregister@182",
      "umap_exit@199"
    ],
    "lines": [
      [
        169,
        "void libdec24_umap_exit(void)"
      ],
      [
        170,
        "{"
      ],
      [
        171,
        "#ifdef VCDPP_MODULE"
      ],
      [
        172,
        "    if (g_libdec24_umap.frame_timing) {"
      ],
      [
        173,
        "        umap_entry_unregister(g_libdec24_umap.frame_timing);"
      ],
      [
        174,
        "        g_libdec24_umap.frame_timing = NULL;"
      ],
      [
        175,
        "    }"
      ],
      [
        176,
        "    if (g_libdec24_umap.frame_rate) {"
      ],
      [
        177,
        "        umap_entry_unregister(g_libdec24_umap.frame_rate);"
      ],
      [
        178,
        "        g_libdec24_umap.frame_rate = NULL;"
      ],
      [
        179,
        "    }"
      ],
      [
        180,
        "#else"
      ],
      [
        181,
        "    if (g_libdec24_umap.pp_frame_timing) {"
      ],
      [
        182,
        "        umap_entry_unregister(g_libdec24_umap.pp_frame_timing);"
      ],
      [
        183,
        "        g_libdec24_umap.pp_frame_timing = NULL;"
      ],
      [
        184,
        "    }"
      ],
      [
        185,
        "    if (g_libdec24_umap.pp_frame_rate) {"
      ],
      [
        186,
        "        umap_entry_unregister(g_libdec24_umap.pp_frame_rate);"
      ],
      [
        187,
        "        g_libdec24_umap.pp_frame_rate = NULL;"
      ],
      [
        188,
        "    }"
      ],
      [
        189,
        "    if (g_libdec24_umap.decode_frame_timing) {"
      ],
      [
        190,
        "        umap_entry_unregister(g_libdec24_umap.decode_frame_timing);"
      ],
      [
        191,
        "        g_libdec24_umap.decode_frame_timing = NULL;"
      ],
      [
        192,
        "    }"
      ],
      [
        193,
        "    if (g_libdec24_umap.decode_frame_rate) {"
      ],
      [
        194,
        "        umap_entry_unregister(g_libdec24_umap.decode_frame_rate);"
      ],
      [
        195,
        "        g_libdec24_umap.decode_frame_rate = NULL;"
      ],
      [
        196,
        "    }"
      ],
      [
        197,
        "#endif"
      ],
      [
        198,
        "    if (g_libdec24_umap.ctx) {"
      ],
      [
        199,
        "        umap_exit(g_libdec24_umap.ctx);"
      ],
      [
        200,
        "        g_libdec24_umap.ctx = NULL;"
      ],
      [
        201,
        "    }"
      ],
      [
        202,
        "}"
      ]
    ],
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
    }
  },
  "hantro_mmu_c:MMUInit": {
    "fn": "MMUInit",
    "file": "software/linux/subsys_driver/hantro_mmu.c",
    "line": 1072,
    "endLine": 1110,
    "sig": "enum MMUStatus MMUInit(volatile unsigned char *hwregs)",
    "params": [
      {
        "name": "hwregs",
        "type": "volatile unsigned char *"
      }
    ],
    "callers": [
      "hantro_dec.c:hantrodec_probe@2685",
      "macro:func_ptr_ref@2538"
    ],
    "callees": [
      "pr_notice@1080",
      "ioread32@1084",
      "AllocateMemory@1091",
      "ZeroMemory@1092",
      "CreateMutex@1099"
    ],
    "lines": [
      [
        1072,
        "enum MMUStatus MMUInit(volatile unsigned char *hwregs)"
      ],
      [
        1073,
        "{"
      ],
      [
        1074,
        "\tenum MMUStatus status;"
      ],
      [
        1075,
        "\tunsigned int i;"
      ],
      [
        1076,
        "\tvoid *pointer;"
      ],
      [
        1077,
        ""
      ],
      [
        1078,
        "\tif (mmu_init == MMU_TRUE) {"
      ],
      [
        1079,
        "\t\t/* All mmu use common table and dev, just initial once*/"
      ],
      [
        1080,
        "\t\tpr_notice(\" *****MMU Already Initialed*****\\n\");"
      ],
      [
        1081,
        "\t\treturn MMU_STATUS_OK;"
      ],
      [
        1082,
        "\t}"
      ],
      [
        1083,
        ""
      ],
      [
        1084,
        "\tif (!hwregs || (ioread32((void __iomem *)(hwregs + MMU_REG_HW_ID)) >>"
      ],
      [
        1085,
        "\t\t\t16) != 0x4D4D)"
      ],
      [
        1086,
        "\t\treturn MMU_STATUS_NOT_FOUND;"
      ],
      [
        1087,
        ""
      ],
      [
        1088,
        "\tpr_notice(\" *****MMU Init*****\\n\");"
      ],
      [
        1089,
        ""
      ],
      [
        1090,
        "\t/* Allocate memory for the MMU object. */"
      ],
      [
        1091,
        "\tMMU_ON_ERROR(AllocateMemory(sizeof(struct MMU), &pointer));"
      ],
      [
        1092,
        "\tZeroMemory(pointer, sizeof(struct MMU));"
      ],
      [
        1093,
        ""
      ],
      [
        1094,
        "\tg_mmu = pointer;"
      ],
      [
        1095,
        ""
      ],
      [
        1096,
        "\tg_mmu->page_table_mutex = NULL;"
      ],
      [
        1097,
        ""
      ],
      [
        1098,
        "\t/* Create the page table mutex. */"
      ],
      [
        1099,
        "\tMMU_ON_ERROR(CreateMutex(&g_mmu->page_table_mutex));"
      ],
      [
        1100,
        ""
      ],
      [
        1101,
        "\tfor (i = 0; i < MMU_REGION_COUNT; i++)"
      ],
      [
        1102,
        "\t\tMMU_ON_ERROR(CreateMutex(&g_mmu->region[i].node_mutex));"
      ],
      [
        1103,
        ""
      ],
      [
        1104,
        "\tmmu_init = MMU_TRUE;"
      ],
      [
        1105,
        "\treturn MMU_STATUS_OK;"
      ],
      [
        1106,
        ""
      ],
      [
        1107,
        "onerror:"
      ],
      [
        1108,
        "\tpr_notice(\" *****MMU Init Error*****\\n\");"
      ],
      [
        1109,
        "\treturn status;"
      ],
      [
        1110,
        "}"
      ]
    ],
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
    }
  },
  "hantro_mmu_c:MMUEnable": {
    "fn": "MMUEnable",
    "file": "software/linux/subsys_driver/hantro_mmu.c",
    "line": 1271,
    "endLine": 1443,
    "sig": "enum MMUStatus MMUEnable(volatile unsigned char *hwregs[MAX_SUBSYS_NUM][2], void *_platformdev)",
    "params": [
      {
        "name": "hwregs",
        "type": "volatile unsigned char *[4][2]"
      },
      {
        "name": "_platformdev",
        "type": "void *"
      }
    ],
    "callers": [
      "hantro_dec.c:hantrodec_probe@2697",
      "macro:func_ptr_ref@2538"
    ],
    "callees": [
      "pr_debug@1284",
      "AcquireMutex@1290",
      "ioremap@1295",
      "MMUDEBUG@1297",
      "BIT@1306",
      "dma_alloc_coherent@1308",
      "ZeroMemory@1334",
      "ReleaseMutex@1370",
      "SetupDynamicSpace@1372",
      "ioread32@1388",
      "iowrite32@1391"
    ],
    "lines": [
      [
        1271,
        "enum MMUStatus MMUEnable(volatile unsigned char *hwregs[MAX_SUBSYS_NUM][2], void *_platformdev)"
      ],
      [
        1272,
        "{"
      ],
      [
        1273,
        "\tenum MMUStatus status;"
      ],
      [
        1274,
        "\tunsigned int address;"
      ],
      [
        1275,
        "\tunsigned int mutex = MMU_FALSE;"
      ],
      [
        1276,
        "\tu32 i = 0;"
      ],
      [
        1305,
        "\t/* Allocate the 4K mode MTLB table. */"
      ],
      [
        1306,
        "\tg_mmu->mtlb_size = MMU_MTLB_SIZE;"
      ],
      [
        1307,
        "\tg_mmu->mtlb_virtual ="
      ],
      [
        1308,
        "\t\tdma_alloc_coherent(&platformdev->dev, g_mmu->mtlb_size,"
      ],
      [
        1309,
        "\t\t\t\t   &dma_handle, GFP_KERNEL | GFP_DMA);"
      ],
      [
        1310,
        "\tMMUDEBUG(\"*****g_mmu->mtlb_virtual = 0x%p\\n\","
      ],
      [
        1311,
        "\t\t g_mmu->mtlb_virtual);"
      ],
      [
        1312,
        "\tg_mmu->mtlb_physical = (unsigned long long)dma_handle;"
      ],
      [
        1331,
        "\t\tstatus = MMU_STATUS_FALSE;"
      ],
      [
        1332,
        "\t\tgoto onerror;"
      ],
      [
        1333,
        "\t}"
      ],
      [
        1334,
        "\tZeroMemory(g_mmu->stlb_virtual, g_mmu->stlb_size);"
      ],
      [
        1335,
        ""
      ],
      [
        1336,
        "\tg_mmu->page_table_array_size = PAGE_TABLE_ENTRY_SIZE;"
      ],
      [
        1337,
        "\tg_mmu->page_table_array ="
      ],
      [
        1338,
        "\t\tdma_alloc_coherent(&platformdev->dev,"
      ],
      [
        1369,
        ""
      ],
      [
        1370,
        "\tReleaseMutex(g_mmu->page_table_mutex);"
      ],
      [
        1371,
        ""
      ],
      [
        1372,
        "\tMMU_ON_ERROR(SetupDynamicSpace());"
      ],
      [
        1373,
        ""
      ],
      [
        1374,
        "#ifdef PCIE_EN"
      ],
      [
        1375,
        "\taddress = PAGE_PCIE_START_ADDRESS;"
      ],
      [
        1376,
        "\taddress_ext = 0;"
      ],
      [
        1388,
        "\t\t\t\t ioread32((void __iomem *)(hwregs[i][0] +"
      ],
      [
        1389,
        "\t\t\t\t     MMU_REG_HW_ID)));"
      ],
      [
        1390,
        "#ifndef PD_MODE"
      ],
      [
        1391,
        "\t\t\tiowrite32(address, (void __iomem *)(hwregs[i][0] +"
      ],
      [
        1392,
        "\t\t\t\t\t  MMU_REG_ADDRESS));"
      ],
      [
        1393,
        "\t\t\tiowrite32(address_ext, (void __iomem *)(hwregs[i][0] +"
      ],
      [
        1394,
        "\t\t\t\t\t  MMU_REG_ADDRESS_MSB));"
      ],
      [
        1395,
        "\t\t\tiowrite32(0x10000, (void __iomem *)(hwregs[i][0] +"
      ],
      [
        1441,
        "\ti = 0;"
      ],
      [
        1442,
        "\treturn status;"
      ],
      [
        1443,
        "}"
      ]
    ],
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
    }
  },
  "hantro_mmu_c:SetupDynamicSpace": {
    "fn": "SetupDynamicSpace",
    "file": "software/linux/subsys_driver/hantro_mmu.c",
    "line": 1012,
    "endLine": 1070,
    "sig": "static enum MMUStatus SetupDynamicSpace(void)",
    "params": [],
    "callers": [
      "hantro_mmu.c:MMUEnable@1372",
      "macro:func_ptr_ref@1271"
    ],
    "callees": [
      "BIT@1021",
      "AcquireMutex@1024",
      "ioremap@1026",
      "MMUDEBUG@1030",
      "WritePageEntry@1041",
      "ReleaseMutex@1060",
      "SMCreateNodes@1064",
      "CreateNode@1066"
    ],
    "lines": [
      [
        1012,
        "static enum MMUStatus SetupDynamicSpace(void)"
      ],
      [
        1013,
        "{"
      ],
      [
        1014,
        "\tint i;"
      ],
      [
        1015,
        "\tenum MMUStatus status;"
      ],
      [
        1016,
        "\tunsigned int stlb_entry;"
      ],
      [
        1017,
        "#ifdef PCIE_EN"
      ],
      [
        1038,
        "\t\t\t\t\t | (0 << 1)"
      ],
      [
        1039,
        "\t\t\t\t\t /* Present */"
      ],
      [
        1040,
        "\t\t\t\t\t | (1 << 0);"
      ],
      [
        1041,
        "\t\t\tWritePageEntry(mtlb_virtual++, stlb_entry);"
      ],
      [
        1042,
        "\t\t\taddress += MMU_STLB_4K_SIZE;"
      ],
      [
        1043,
        "\t\t}"
      ],
      [
        1044,
        ""
      ],
      [
        1045,
        "#else"
      ],
      [
        1061,
        ""
      ],
      [
        1062,
        "\t/* Initial map info. */"
      ],
      [
        1063,
        "\tif (simple_map)"
      ],
      [
        1064,
        "\t\tSMCreateNodes();"
      ],
      [
        1065,
        "\telse"
      ],
      [
        1066,
        "\t\tCreateNode();"
      ],
      [
        1067,
        "\t(void)status;"
      ],
      [
        1068,
        ""
      ],
      [
        1069,
        "\treturn MMU_STATUS_OK;"
      ],
      [
        1070,
        "}"
      ]
    ],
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
    }
  },
  "hantro_mmu_c:MMUKernelMemNodeMap": {
    "fn": "MMUKernelMemNodeMap",
    "file": "software/linux/subsys_driver/hantro_mmu.c",
    "line": 1676,
    "endLine": 1802,
    "sig": "enum MMUStatus MMUKernelMemNodeMap(struct kernel_addr_desc *addr)",
    "params": [
      {
        "name": "addr",
        "type": "struct kernel_addr_desc *"
      }
    ],
    "callers": [
      "hantro_vcmd.c:vcmd_init@3614",
      "macro:func_ptr_ref@3407"
    ],
    "callees": [
      "MMUDEBUG@1689",
      "AcquireMutex@1690",
      "SMCheckAddress@1710",
      "SMCreateNode@1712",
      "GetProcessID@1716",
      "BIT@1723",
      "GetPageEntry@1734",
      "WritePageEntry@1746",
      "FindFreeNode@1753",
      "SplitFreeNode@1755",
      "ReleaseMutex@1792"
    ],
    "lines": [
      [
        1676,
        "enum MMUStatus MMUKernelMemNodeMap(struct kernel_addr_desc *addr)"
      ],
      [
        1677,
        "{"
      ],
      [
        1678,
        "\tenum MMUStatus status;"
      ],
      [
        1679,
        "\tunsigned int page_count = 0;"
      ],
      [
        1680,
        "\tunsigned int i = 0;"
      ],
      [
        1681,
        "\tstruct MMUNode *p;"
      ],
      [
        1682,
        "\tunsigned long long address = 0x0;"
      ],
      [
        1683,
        "\tunsigned int *page_table_entry;"
      ],
      [
        1695,
        "\taddress = addr->bus_address;"
      ],
      [
        1696,
        "\tMMUDEBUG(\" *****MMU map address*****%llx\\n\", address);"
      ],
      [
        1697,
        "\tif (address >= REGION_IN_START && address + addr->size < REGION_IN_END)"
      ],
      [
        1698,
        "\t\te = MMU_REGION_IN;"
      ],
      [
        1699,
        "\telse if (address >= REGION_OUT_START &&"
      ],
      [
        1700,
        "\t\t address + addr->size < REGION_OUT_END)"
      ],
      [
        1701,
        "\t\te = MMU_REGION_OUT;"
      ],
      [
        1702,
        "\telse if (address >= REGION_PRIVATE_START &&"
      ],
      [
        1743,
        "\t\t\t\t| (0 << 1)"
      ],
      [
        1744,
        "\t\t\t\t/* Present */"
      ],
      [
        1745,
        "\t\t\t\t| (1 << 0);"
      ],
      [
        1746,
        "\t\t\tWritePageEntry(page_table_entry, page_entry_value);"
      ],
      [
        1747,
        "\t\t}"
      ],
      [
        1748,
        ""
      ],
      [
        1749,
        "\t\t/* Purpose of Bare_metal mode: input bus address==mmu address*/"
      ],
      [
        1750,
        "\t\taddr->mmu_bus_address = p->mtlb_start << MMU_MTLB_SHIFT |"
      ],
      [
        1800,
        "\tMMUDEBUG(\" *****MMU Map Error*****\\n\");"
      ],
      [
        1801,
        "\treturn status;"
      ],
      [
        1802,
        "}"
      ]
    ],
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
    }
  },
  "hantro_mmu_c:MMUIoctl": {
    "fn": "MMUIoctl",
    "file": "software/linux/subsys_driver/hantro_mmu.c",
    "line": 1921,
    "endLine": 1937,
    "sig": "long MMUIoctl(unsigned int cmd, void *filp, unsigned long arg, volatile unsigned char *hwregs[HXDEC_MAX_CORES][2])",
    "params": [
      {
        "name": "cmd",
        "type": "unsigned int"
      },
      {
        "name": "filp",
        "type": "void *"
      },
      {
        "name": "arg",
        "type": "unsigned long"
      },
      {
        "name": "hwregs",
        "type": "volatile unsigned char *[4][2]"
      }
    ],
    "callers": [
      "hantro_dec.c:hantrodec_ioctl@2357",
      "macro:func_ptr_ref@1859"
    ],
    "callees": [
      "MMUCtlBufferMap@1926",
      "MMUCtlBufferUnmap@1929",
      "MMUCtlFlush@1932"
    ],
    "lines": [
      [
        1921,
        "long MMUIoctl(unsigned int cmd, void *filp, unsigned long arg,"
      ],
      [
        1922,
        "\t      volatile unsigned char *hwregs[HXDEC_MAX_CORES][2])"
      ],
      [
        1923,
        "{"
      ],
      [
        1924,
        "\tswitch (cmd) {"
      ],
      [
        1925,
        "\tcase HANTRO_IOCS_MMU_MEM_MAP: {"
      ],
      [
        1926,
        "\t\treturn MMUCtlBufferMap((struct file *)filp, arg);"
      ],
      [
        1927,
        "\t}"
      ],
      [
        1928,
        "\tcase HANTRO_IOCS_MMU_MEM_UNMAP: {"
      ],
      [
        1929,
        "\t\treturn MMUCtlBufferUnmap(arg);"
      ],
      [
        1930,
        "\t}"
      ],
      [
        1931,
        "\tcase HANTRO_IOCS_MMU_FLUSH: {"
      ],
      [
        1932,
        "\t\treturn MMUCtlFlush(arg, hwregs);"
      ],
      [
        1933,
        "\t}"
      ],
      [
        1934,
        "\tdefault:"
      ],
      [
        1935,
        "\t\treturn -MMU_ENOTTY;"
      ],
      [
        1936,
        "\t}"
      ],
      [
        1937,
        "}"
      ]
    ],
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
    }
  },
  "hantro_mmu_c:MMUCtlBufferMap": {
    "fn": "MMUCtlBufferMap",
    "file": "software/linux/subsys_driver/hantro_mmu.c",
    "line": 1865,
    "endLine": 1885,
    "sig": "static long MMUCtlBufferMap(struct file *filp, unsigned long arg)",
    "params": [
      {
        "name": "filp",
        "type": "struct file *"
      },
      {
        "name": "arg",
        "type": "unsigned long"
      }
    ],
    "callers": [
      "hantro_mmu.c:MMUIoctl@1926",
      "macro:func_ptr_ref@1921"
    ],
    "callees": [
      "copy_from_user@1870",
      "MMUDEBUG@1873",
      "MMUMemNodeMap@1877",
      "copy_to_user@1879"
    ],
    "lines": [
      [
        1865,
        "static long MMUCtlBufferMap(struct file *filp, unsigned long arg)"
      ],
      [
        1866,
        "{"
      ],
      [
        1867,
        "\tstruct addr_desc addr;"
      ],
      [
        1868,
        "\tlong tmp;"
      ],
      [
        1869,
        ""
      ],
      [
        1870,
        "\ttmp = copy_from_user(&addr, (void __user *)arg,"
      ],
      [
        1871,
        "\t\t\t     sizeof(struct addr_desc));"
      ],
      [
        1872,
        "\tif (tmp) {"
      ],
      [
        1873,
        "\t\tMMUDEBUG(\"copy_from_user failed, returned %li\\n\", tmp);"
      ],
      [
        1874,
        "\t\treturn -MMU_EFAULT;"
      ],
      [
        1875,
        "\t}"
      ],
      [
        1876,
        ""
      ],
      [
        1877,
        "\tMMUMemNodeMap(&addr, filp);"
      ],
      [
        1878,
        ""
      ],
      [
        1879,
        "\ttmp = copy_to_user((void __user *)arg, &addr, sizeof(struct addr_desc));"
      ],
      [
        1880,
        "\tif (tmp) {"
      ],
      [
        1881,
        "\t\tMMUDEBUG(\"copy_to_user failed, returned %li\\n\", tmp);"
      ],
      [
        1882,
        "\t\treturn -MMU_EFAULT;"
      ],
      [
        1883,
        "\t}"
      ],
      [
        1884,
        "\treturn 0;"
      ],
      [
        1885,
        "}"
      ]
    ],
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
    }
  },
  "hantro_mmu_c:MMUMemNodeMap": {
    "fn": "MMUMemNodeMap",
    "file": "software/linux/subsys_driver/hantro_mmu.c",
    "line": 1488,
    "endLine": 1612,
    "sig": "static enum MMUStatus MMUMemNodeMap(struct addr_desc *addr, struct file *filp)",
    "params": [
      {
        "name": "addr",
        "type": "struct addr_desc *"
      },
      {
        "name": "filp",
        "type": "struct file *"
      }
    ],
    "callers": [
      "hantro_mmu.c:MMUCtlBufferMap@1877",
      "macro:func_ptr_ref@1865"
    ],
    "callees": [
      "MMUDEBUG@1501",
      "AcquireMutex@1502",
      "GetPhysicalAddress@1507",
      "SMCheckAddress@1521",
      "SMCreateNode@1523",
      "GetProcessID@1527",
      "BIT@1534",
      "GetPageEntry@1544",
      "WritePageEntry@1556",
      "FindFreeNode@1563",
      "SplitFreeNode@1565",
      "ReleaseMutex@1602"
    ],
    "lines": [
      [
        1488,
        "static enum MMUStatus MMUMemNodeMap(struct addr_desc *addr, struct file *filp)"
      ],
      [
        1489,
        "{"
      ],
      [
        1490,
        "\tenum MMUStatus status;"
      ],
      [
        1491,
        "\tunsigned int page_count = 0;"
      ],
      [
        1492,
        "\tunsigned int i = 0;"
      ],
      [
        1493,
        "\tstruct MMUNode *p;"
      ],
      [
        1504,
        ""
      ],
      [
        1505,
        "\tpage_count = (addr->size - 1) / PAGE_SIZE + 1;"
      ],
      [
        1506,
        ""
      ],
      [
        1507,
        "\tGetPhysicalAddress(addr->virtual_address, &address);"
      ],
      [
        1508,
        "\tMMUDEBUG(\" *****MMU map address*****%lx\\n\", address);"
      ],
      [
        1509,
        "\tif (address >= REGION_IN_START && address + addr->size < REGION_IN_END)"
      ],
      [
        1510,
        "\t\te = MMU_REGION_IN;"
      ],
      [
        1511,
        "\telse if (address >= REGION_OUT_START &&"
      ],
      [
        1553,
        "\t\t\t\t| (0 << 1)"
      ],
      [
        1554,
        "\t\t\t\t/* Present */"
      ],
      [
        1555,
        "\t\t\t\t| (1 << 0);"
      ],
      [
        1556,
        "\t\t\tWritePageEntry(page_table_entry, page_entry_value);"
      ],
      [
        1557,
        "\t\t}"
      ],
      [
        1558,
        ""
      ],
      [
        1559,
        "\t\t/* Purpose of Bare_metal mode: input bus address==mmu address*/"
      ],
      [
        1560,
        "\t\taddr->bus_address = p->mtlb_start << MMU_MTLB_SHIFT |"
      ],
      [
        1561,
        "\t\t\t\t\tp->stlb_start << MMU_STLB_4K_SHIFT;"
      ],
      [
        1562,
        "\t} else {"
      ],
      [
        1563,
        "\t\tMMU_ON_ERROR(FindFreeNode(e, &p, page_count));"
      ],
      [
        1564,
        ""
      ],
      [
        1610,
        "\tMMUDEBUG(\" *****MMU Map Error*****\\n\");"
      ],
      [
        1611,
        "\treturn status;"
      ],
      [
        1612,
        "}"
      ]
    ],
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
    }
  },
  "hantro_axife_c:AXIFEEnable": {
    "fn": "AXIFEEnable",
    "file": "software/linux/subsys_driver/hantro_axife.c",
    "line": 88,
    "endLine": 102,
    "sig": "void AXIFEEnable(volatile unsigned char *hwregs)",
    "params": [
      {
        "name": "hwregs",
        "type": "volatile unsigned char *"
      }
    ],
    "callers": [
      "hantro_dec.c:hantrodec_probe@2675",
      "macro:func_ptr_ref@2538"
    ],
    "callees": [
      "iowrite32@95",
      "pr_debug@96",
      "ioread32@97"
    ],
    "lines": [
      [
        88,
        "void AXIFEEnable(volatile unsigned char *hwregs)"
      ],
      [
        89,
        "{"
      ],
      [
        90,
        "#ifndef HANTROVCMD_ENABLE_IP_SUPPORT"
      ],
      [
        91,
        "\tif (!hwregs)"
      ],
      [
        92,
        "\t\treturn;"
      ],
      [
        93,
        ""
      ],
      [
        94,
        "\t//AXI FE non-secure mode"
      ],
      [
        95,
        "\tiowrite32(0x0, (void __iomem *)(hwregs + HANTRO_AXIFE_OFFSET + 0x2C));"
      ],
      [
        96,
        "\tpr_debug(\"AXI FE: 0x2C = 0x%x\\n\","
      ],
      [
        97,
        "\t\tioread32((void __iomem *)(hwregs + 0x2C)));"
      ],
      [
        98,
        "\tiowrite32(0x2, (void __iomem *)(hwregs + HANTRO_AXIFE_OFFSET + 0x28));"
      ],
      [
        99,
        "\tpr_debug(\"AXI FE: 0x28 = 0x%x\\n\","
      ],
      [
        100,
        "\t\tioread32((void __iomem *)(hwregs + 0x28)));"
      ],
      [
        101,
        "#endif"
      ],
      [
        102,
        "}"
      ]
    ],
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
    }
  },
  "hantro_axife_c:AXIFEFlush": {
    "fn": "AXIFEFlush",
    "file": "software/linux/subsys_driver/hantro_axife.c",
    "line": 104,
    "endLine": 117,
    "sig": "void AXIFEFlush(volatile unsigned char *hwregs)",
    "params": [
      {
        "name": "hwregs",
        "type": "volatile unsigned char *"
      }
    ],
    "callers": [],
    "callees": [
      "iowrite32@113",
      "pr_debug@114",
      "ioread32@115"
    ],
    "lines": [
      [
        104,
        "void AXIFEFlush(volatile unsigned char *hwregs)"
      ],
      [
        105,
        "{"
      ],
      [
        106,
        "#ifndef HANTROVCMD_ENABLE_IP_SUPPORT"
      ],
      [
        107,
        "\tif (!hwregs)"
      ],
      [
        108,
        "\t\treturn;"
      ],
      [
        109,
        ""
      ],
      [
        110,
        "\t/* trigger AXI FE flush, AXI FE will automatically read or empty data in its"
      ],
      [
        111,
        "\t * Master side until the Master status is IDLE."
      ],
      [
        112,
        "\t */"
      ],
      [
        113,
        "\tiowrite32(0x01, (void __iomem *)(hwregs + HANTRO_AXIFE_OFFSET + 0x8C));"
      ],
      [
        114,
        "\tpr_debug(\"AXI FE Flush Enable: 0x8C = 0x%x\\n\","
      ],
      [
        115,
        "\t\tioread32((void __iomem *)(hwregs + 0x8C)));"
      ],
      [
        116,
        "#endif"
      ],
      [
        117,
        "}"
      ]
    ],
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
    }
  },
  "hantro_afbc_c:AFBCBypass": {
    "fn": "AFBCBypass",
    "file": "software/linux/subsys_driver/hantro_afbc.c",
    "line": 84,
    "endLine": 93,
    "sig": "void AFBCBypass(volatile unsigned char *hwregs)",
    "params": [
      {
        "name": "hwregs",
        "type": "volatile unsigned char *"
      }
    ],
    "callers": [],
    "callees": [
      "iowrite32@90",
      "pr_debug@91",
      "ioread32@92"
    ],
    "lines": [
      [
        84,
        "void AFBCBypass(volatile unsigned char *hwregs)"
      ],
      [
        85,
        "{"
      ],
      [
        86,
        "\tif (!hwregs)"
      ],
      [
        87,
        "\t\treturn;"
      ],
      [
        88,
        ""
      ],
      [
        89,
        "\t/* AFBC pass through */"
      ],
      [
        90,
        "\tiowrite32(0x2, (void __iomem *)(hwregs + HANTRO_AFBC_OFFSET));"
      ],
      [
        91,
        "\tpr_debug(\"hantroafbc: bypass register=0x%08x\\n\","
      ],
      [
        92,
        "\t\tioread32((void __iomem *)(hwregs + HANTRO_AFBC_OFFSET)));"
      ],
      [
        93,
        "}"
      ]
    ],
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
    }
  },
  "libdec24_proc_fs_c:proc_libdec24_init": {
    "fn": "proc_libdec24_init",
    "file": "software/linux/subsys_driver/libdec24_proc_fs.c",
    "line": 52,
    "endLine": 104,
    "sig": "int proc_libdec24_init(void)",
    "params": [],
    "callers": [],
    "callees": [
      "strcmp@60",
      "umap_init@70",
      "umap_entry_register@80",
      "umap_entry_unregister@98",
      "umap_exit@101"
    ],
    "lines": [
      [
        52,
        "int proc_libdec24_init(void)"
      ],
      [
        53,
        "{"
      ],
      [
        54,
        "    struct umap_init_desc init_desc;"
      ],
      [
        55,
        "    struct umap_entry_desc fps_desc;"
      ],
      [
        56,
        "    struct umap_entry_desc frame_time_desc;"
      ],
      [
        57,
        "#ifdef HANTRODEC_DTS_COMPATIBLE"
      ],
      [
        58,
        "    const char *proc_dir_name;"
      ],
      [
        71,
        "    if (IS_ERR(libdec24_umap_ctx))"
      ],
      [
        72,
        "        return PTR_ERR(libdec24_umap_ctx);"
      ],
      [
        73,
        ""
      ],
      [
        74,
        "    fps_desc.path = \"frames_per_second\";"
      ],
      [
        75,
        "    fps_desc.mode = 0444;"
      ],
      [
        76,
        "    fps_desc.source = UMAP_ENTRY_KERNEL;"
      ],
      [
        77,
        "    fps_desc.show = fps_proc_show;"
      ],
      [
        78,
        "    fps_desc.agg_fn = NULL;"
      ],
      [
        79,
        "    fps_desc.data = NULL;"
      ],
      [
        80,
        "    libdec24_fps_entry = umap_entry_register(libdec24_umap_ctx, &fps_desc);"
      ],
      [
        81,
        "    if (IS_ERR(libdec24_fps_entry))"
      ],
      [
        82,
        "        goto err_fps;"
      ],
      [
        83,
        ""
      ],
      [
        84,
        "    frame_time_desc.path = \"frame_pp_time\";"
      ],
      [
        85,
        "    frame_time_desc.mode = 0444;"
      ],
      [
        86,
        "    frame_time_desc.source = UMAP_ENTRY_KERNEL;"
      ],
      [
        87,
        "    frame_time_desc.show = frame_time_proc_show;"
      ],
      [
        88,
        "    frame_time_desc.agg_fn = NULL;"
      ],
      [
        102,
        "    libdec24_umap_ctx = NULL;"
      ],
      [
        103,
        "    return -ENOMEM;"
      ],
      [
        104,
        "}"
      ]
    ],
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
    }
  },
  "libdec24_proc_fs_c:fps_proc_show": {
    "fn": "fps_proc_show",
    "file": "software/linux/subsys_driver/libdec24_proc_fs.c",
    "line": 14,
    "endLine": 31,
    "sig": "static int fps_proc_show(struct seq_file *m, void *v)",
    "params": [
      {
        "name": "m",
        "type": "struct seq_file *"
      },
      {
        "name": "v",
        "type": "void *"
      }
    ],
    "callers": [
      "macro:func_ptr_ref@52"
    ],
    "callees": [
      "strcmp@17",
      "seq_puts@18"
    ],
    "lines": [
      [
        14,
        "static int fps_proc_show(struct seq_file *m, void *v)"
      ],
      [
        15,
        "{"
      ],
      [
        16,
        "#ifdef HANTRODEC_DTS_COMPATIBLE"
      ],
      [
        17,
        "    if (strcmp(HANTRODEC_DTS_COMPATIBLE, \"verisilicon,vcdpp\") == 0) {"
      ],
      [
        18,
        "        seq_puts(m, \"---PP FPS STATUS-------------------------------------------------------------------------------------------\\n\");"
      ],
      [
        19,
        "        seq_puts(m, \"Post-Processor Module Frame Rate Statistics\\n\");"
      ],
      [
        20,
        "        seq_puts(m, \"----------------------------------------------------------------------------------------------------------\\n\\n\");"
      ],
      [
        21,
        "    } else {"
      ],
      [
        22,
        "        seq_puts(m, \"---DECODER FPS STATUS--------------------------------------------------------------------------------------\\n\");"
      ],
      [
        23,
        "        seq_puts(m, \"Decoder Module Frame Rate Statistics\\n\");"
      ],
      [
        24,
        "        seq_puts(m, \"----------------------------------------------------------------------------------------------------------\\n\\n\");"
      ],
      [
        25,
        "    }"
      ],
      [
        26,
        "#else"
      ],
      [
        27,
        "    seq_puts(m,   \"---FPS STATUS----------------------------------------------------------------------------------------------\\n\");"
      ],
      [
        28,
        "    seq_puts(m,   \"----------------------------------------------------------------------------------------------------------\\n\\n\");"
      ],
      [
        29,
        "#endif"
      ],
      [
        30,
        "    return 0;"
      ],
      [
        31,
        "}"
      ]
    ],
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
    }
  },
  "libdec24_proc_fs_c:frame_time_proc_show": {
    "fn": "frame_time_proc_show",
    "file": "software/linux/subsys_driver/libdec24_proc_fs.c",
    "line": 33,
    "endLine": 50,
    "sig": "static int frame_time_proc_show(struct seq_file *m, void *v)",
    "params": [
      {
        "name": "m",
        "type": "struct seq_file *"
      },
      {
        "name": "v",
        "type": "void *"
      }
    ],
    "callers": [
      "macro:func_ptr_ref@52"
    ],
    "callees": [
      "strcmp@36",
      "seq_puts@37"
    ],
    "lines": [
      [
        33,
        "static int frame_time_proc_show(struct seq_file *m, void *v)"
      ],
      [
        34,
        "{"
      ],
      [
        35,
        "#ifdef HANTRODEC_DTS_COMPATIBLE"
      ],
      [
        36,
        "    if (strcmp(HANTRODEC_DTS_COMPATIBLE, \"verisilicon,vcdpp\") == 0) {"
      ],
      [
        37,
        "        seq_puts(m, \"---PP FRAME TIME STATUS------------------------------------------------------------------------------------\\n\");"
      ],
      [
        38,
        "        seq_puts(m, \"Post-Processor Per-Frame Processing Time Statistics\\n\");"
      ],
      [
        39,
        "        seq_puts(m, \"----------------------------------------------------------------------------------------------------------\\n\\n\");"
      ],
      [
        40,
        "    } else {"
      ],
      [
        41,
        "        seq_puts(m, \"---DECODER FRAME TIME STATUS-------------------------------------------------------------------------------\\n\");"
      ],
      [
        42,
        "        seq_puts(m, \"Decoder Per-Frame Processing Time Statistics\\n\");"
      ],
      [
        43,
        "        seq_puts(m, \"----------------------------------------------------------------------------------------------------------\\n\\n\");"
      ],
      [
        44,
        "    }"
      ],
      [
        45,
        "#else"
      ],
      [
        46,
        "    seq_puts(m, \"---FRAME TIME STATUS---------------------------------------------------------------------------------------\\n\");"
      ],
      [
        47,
        "    seq_puts(m, \"----------------------------------------------------------------------------------------------------------\\n\\n\");"
      ],
      [
        48,
        "#endif"
      ],
      [
        49,
        "    return 0;"
      ],
      [
        50,
        "}"
      ]
    ],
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
    }
  },
  "libdec24_proc_fs_c:proc_libdec24_exit": {
    "fn": "proc_libdec24_exit",
    "file": "software/linux/subsys_driver/libdec24_proc_fs.c",
    "line": 123,
    "endLine": 137,
    "sig": "void proc_libdec24_exit(void)",
    "params": [],
    "callers": [],
    "callees": [
      "umap_entry_unregister@126",
      "umap_exit@134"
    ],
    "lines": [
      [
        123,
        "void proc_libdec24_exit(void)"
      ],
      [
        124,
        "{"
      ],
      [
        125,
        "    if (libdec24_frame_time_entry) {"
      ],
      [
        126,
        "        umap_entry_unregister(libdec24_frame_time_entry);"
      ],
      [
        127,
        "        libdec24_frame_time_entry = NULL;"
      ],
      [
        128,
        "    }"
      ],
      [
        129,
        "    if (libdec24_fps_entry) {"
      ],
      [
        130,
        "        umap_entry_unregister(libdec24_fps_entry);"
      ],
      [
        131,
        "        libdec24_fps_entry = NULL;"
      ],
      [
        132,
        "    }"
      ],
      [
        133,
        "    if (libdec24_umap_ctx) {"
      ],
      [
        134,
        "        umap_exit(libdec24_umap_ctx);"
      ],
      [
        135,
        "        libdec24_umap_ctx = NULL;"
      ],
      [
        136,
        "    }"
      ],
      [
        137,
        "}"
      ]
    ],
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
    }
  }
};

/* __TAB7_SYMBOL_VALUES_START__ */
window.TAB7_SYMBOL_VALUES = {"_global":{"MAX_VDEC_CHNS":{"type":"#define","val":"32","kind":"macro","loc":"software/ta_api/ta_vdec_interface.h:63"},"ASSERT":{"type":"#define ASSERT(expr)","val":"assert(expr)","kind":"macro","loc":"software/ta_api/taco_vdec_chn_api.h:47"},"DEBUG_PRINT":{"type":"#define DEBUG_PRINT(str)","val":"printf str","kind":"macro","loc":"software/ta_api/taco_vdec_chn_api.h:53"},"MAX_BUFFERS":{"type":"#define","val":"64","kind":"macro","loc":"software/ta_api/taco_vdec_chn_api.h:58"},"TA_LOG_MODULE_ERROR":{"type":"#define TA_LOG_MODULE_ERROR(module, ...)","val":"(void)ta_log_module_printf((module), TA_LOG_ERROR, __FILE__, __LINE__, __func__, __VA_ARGS__)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:47"},"TACO_DBG_ENTER":{"type":"#define TACO_DBG_ENTER()","val":"TACO_LOG_ENTER(TACO_VDEC_MODULE)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:70"},"TACO_DBG_LEAVE":{"type":"#define TACO_DBG_LEAVE(ret)","val":"TACO_LOG_LEAVE(TACO_VDEC_MODULE, ret)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:71"},"TACO_DBG_VERBOSE":{"type":"#define TACO_DBG_VERBOSE(fmt, ...)","val":"TACO_LOG_VERBOSE(TACO_VDEC_MODULE, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:73"},"TACO_ERR":{"type":"#define TACO_ERR(fmt, ...)","val":"TACO_LOG_ERR(TACO_VDEC_MODULE, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:74"},"TACO_CHN_DBG":{"type":"#define TACO_CHN_DBG(fmt, ...)","val":"TACO_LOG_DBG(TACO_CHN_MODULE, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:81"},"TACO_CHN_DBG_ENTER":{"type":"#define TACO_CHN_DBG_ENTER()","val":"TACO_LOG_ENTER(TACO_CHN_MODULE)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:82"},"TACO_CHN_DBG_LEAVE":{"type":"#define TACO_CHN_DBG_LEAVE(ret)","val":"TACO_LOG_LEAVE(TACO_CHN_MODULE, ret)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:83"},"TACO_CHN_ERR":{"type":"#define TACO_CHN_ERR(fmt, ...)","val":"TACO_LOG_ERR(TACO_CHN_MODULE, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:86"},"pthread_mutex_lock":{"type":"#define pthread_mutex_lock(m)","val":"MutexLock(m)","kind":"macro","loc":"software/source/inc/dwlthread.h:132"},"pthread_mutex_unlock":{"type":"#define pthread_mutex_unlock(m)","val":"MutexUnlock(m)","kind":"macro","loc":"software/source/inc/dwlthread.h:133"},"O_RDWR":{"type":"#define","val":"(O_RDONLY | O_WRONLY)","kind":"macro","loc":"software/source/inc/dwlthread.h:172"},"O_SYNC":{"type":"#define","val":"(1 << 2)","kind":"macro","loc":"software/source/inc/dwlthread.h:174"},"ioremap_nocache":{"type":"#define ioremap_nocache(addr,size)","val":"(addr)","kind":"macro","loc":"software/source/inc/dwlthread.h:179"},"mmap":{"type":"#define mmap(va, size, access, flag, fd, pa)","val":"(pa)","kind":"macro","loc":"software/source/inc/dwlthread.h:181"},"open":{"type":"#define open(name,flag)","val":"g1_sim_open(name,flag)","kind":"macro","loc":"software/source/inc/dwlthread.h:184"},"ioctl":{"type":"#define ioctl(fd,cmd,arg)","val":"g1_sim_ioctl(fd,cmd,(unsigned long)arg)","kind":"macro","loc":"software/source/inc/dwlthread.h:185"},"close":{"type":"#define close(fd)","val":"g1_sim_close(fd)","kind":"macro","loc":"software/source/inc/dwlthread.h:186"},"access_ok":{"type":"#define access_ok(a,b,c)","val":"(1)","kind":"macro","loc":"software/source/inc/dwlthread.h:188"},"_IOC_TYPE":{"type":"#define _IOC_TYPE(nr)","val":"(((nr) >> _IOC_TYPESHIFT) & _IOC_TYPEMASK)","kind":"macro","loc":"software/source/inc/dwlthread.h:254"},"_IOC_NR":{"type":"#define _IOC_NR(nr)","val":"(((nr) >> _IOC_NRSHIFT) & _IOC_NRMASK)","kind":"macro","loc":"software/source/inc/dwlthread.h:255"},"copy_from_user":{"type":"#define copy_from_user(des,src,size)","val":"(memcpy(des,src,size),0)","kind":"macro","loc":"software/source/inc/dwlthread.h:268"},"copy_to_user":{"type":"#define copy_to_user(des,src,size)","val":"(memcpy(des,src,size),0)","kind":"macro","loc":"software/source/inc/dwlthread.h:269"},"__put_user":{"type":"#define __put_user(val,user)","val":"(*(user) = (val))","kind":"macro","loc":"software/source/inc/dwlthread.h:270"},"request_irq":{"type":"#define request_irq(i,isr,flag,name,data)","val":"RegisterIRQ(i, isr, flag, name, data)","kind":"macro","loc":"software/source/inc/dwlthread.h:274"},"irqreturn_t":{"type":"#define","val":"int","kind":"macro","loc":"software/source/inc/dwlthread.h:278"},"up":{"type":"#define up(a)","val":"SemaphorePost(a)","kind":"macro","loc":"software/source/inc/dwlthread.h:280"},"wait_event_interruptible":{"type":"#define wait_event_interruptible(a,b)","val":"(!(b))","kind":"macro","loc":"software/source/inc/dwlthread.h:281"},"IRQ_HANDLED":{"type":"#define","val":"1","kind":"macro","loc":"software/source/inc/dwlthread.h:284"},"IRQF_SHARED":{"type":"#define","val":"1","kind":"macro","loc":"software/source/inc/dwlthread.h:288"},"request_mem_region":{"type":"#define request_mem_region(addr,size,name)","val":"(1)","kind":"macro","loc":"software/source/inc/dwlthread.h:290"},"ERESTARTSYS":{"type":"#define","val":"ERR_OS_FAIL","kind":"macro","loc":"software/source/inc/dwlthread.h:295"},"EFAULT":{"type":"#define","val":"ERR_OS_FAIL","kind":"macro","loc":"software/source/inc/dwlthread.h:297"},"ENOTTY":{"type":"#define","val":"ERR_OS_FAIL","kind":"macro","loc":"software/source/inc/dwlthread.h:299"},"EINVAL":{"type":"#define","val":"ERR_OS_FAIL","kind":"macro","loc":"software/source/inc/dwlthread.h:301"},"EBUSY":{"type":"#define","val":"ERR_OS_FAIL","kind":"macro","loc":"software/source/inc/dwlthread.h:303"},"APITRACEERR":{"type":"#define APITRACEERR(fmt, ...)","val":"VCDecTraceMsg(NULL, VCDEC_LOG_ERROR, VCDEC_LOG_TRACE_API, 1, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/source/inc/dec_log.h:145"},"APITRACEDEBUG":{"type":"#define APITRACEDEBUG(fmt, ...)","val":"VCDecTraceMsg(NULL, VCDEC_LOG_DEBUG, VCDEC_LOG_TRACE_API, 1, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/source/inc/dec_log.h:147"},"APITRACE":{"type":"#define APITRACE(fmt, ...)","val":"VCDecTraceMsg(NULL, VCDEC_LOG_INFO, VCDEC_LOG_TRACE_API, 1, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/source/inc/dec_log.h:151"},"DTRACE_E":{"type":"#define DTRACE_E(fmt, ...)","val":"VCDecTraceMsg(NULL, VCDEC_LOG_ERROR, VCDEC_LOG_TRACE_DWL, 1, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/source/inc/dec_log.h:173"},"DTRACE_I":{"type":"#define DTRACE_I(fmt, ...)","val":"VCDecTraceMsg(NULL, VCDEC_LOG_INFO, VCDEC_LOG_TRACE_DWL, 1, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/source/inc/dec_log.h:175"},"MAX_ASIC_CORES":{"type":"#define","val":"4","kind":"macro","loc":"software/source/inc/decapicommon.h:47"},"MAX_REG_COUNT":{"type":"#define","val":"768","kind":"macro","loc":"software/source/inc/decapicommon.h:54"},"JPEG_BASELINE":{"type":"enum","val":"1 (0x01)","kind":"enum","loc":"software/source/inc/decapicommon.h:196"},"JPEG_PROGRESSIVE":{"type":"enum","val":"2 (0x02)","kind":"enum","loc":"software/source/inc/decapicommon.h:197"},"JPEG_EXTENDED":{"type":"enum","val":"3 (0x03)","kind":"enum","loc":"software/source/inc/decapicommon.h:198"},"DEC_OUT_FRM_YUV400":{"type":"enum","val":"78","kind":"enum","loc":"software/source/inc/decapicommon.h:426"},"HANTRO_OK":{"type":"#define","val":"0","kind":"macro","loc":"software/source/common/sw_util.h:44"},"HANTRO_FALSE":{"type":"#define","val":"(0U)","kind":"macro","loc":"software/source/common/sw_util.h:47"},"PERFORMANCE_STATIC_START":{"type":"#define PERFORMANCE_STATIC_START(name)","val":"{ extern u32 name##_count; extern pthread_t name##_threadid; extern struct timeval name##_start; extern int name##need_continue; extern int ","kind":"macro","loc":"software/source/common/sw_performance.h:61"},"PERFORMANCE_STATIC_END":{"type":"#define PERFORMANCE_STATIC_END(name)","val":"{ extern u32 name##_count; extern u64 name##_total; extern pthread_t name##_threadid; extern u32 name##_val[]; extern struct timeval name##_","kind":"macro","loc":"software/source/common/sw_performance.h:78"},"NULL":{"type":"#define","val":"0","kind":"macro","loc":"software/source/inc/basetype.h:45"},"FRAME":{"type":"enum","val":"2","kind":"enum","loc":"software/source/h264high/h264hwd_util.h:77"},"MIN_NUMBER_OF_COMPONENTS":{"type":"#define","val":"1","kind":"macro","loc":"software/source/jpeg/jpegdeccontainer.h:68"},"SOS":{"type":"enum","val":"218 (0xDA)","kind":"enum","loc":"software/source/jpeg/jpegdecmarkers.h:70"},"random_exit":{"type":"#define random_exit()","val":"do { int r = random() % 40; if (r == 0) { fprintf(stdout, \"random_exit at %s, %s: %d\\n\", __FUNCTION__, __FILE__, __LINE__); exit(1); } } whi","kind":"macro","loc":"software/linux/dwl/dwl_linux.h:124"},"HANTRODEC_IOC_MAGIC":{"type":"#define","val":"'k'","kind":"macro","loc":"software/linux/subsys_driver/hantrodec.h:145"},"HANTRODEC_IOC_MAXNR":{"type":"#define","val":"34","kind":"macro","loc":"software/linux/subsys_driver/hantrodec.h:224"},"HW_MMU":{"type":"enum","val":"4","kind":"enum","loc":"software/linux/subsys_driver/hantrodec.h:80"},"HW_MMU_WR":{"type":"enum","val":"5","kind":"enum","loc":"software/linux/subsys_driver/hantrodec.h:81"},"HW_AXIFE":{"type":"enum","val":"7","kind":"enum","loc":"software/linux/subsys_driver/hantrodec.h:85"},"HW_AFBC":{"type":"enum","val":"8","kind":"enum","loc":"software/linux/subsys_driver/hantrodec.h:86"},"HANTRO_VCMD_IOC_MAGIC":{"type":"#define","val":"'v'","kind":"macro","loc":"software/linux/subsys_driver/hantrovcmd.h:80"},"HANTRO_VCMD_IOCH_GET_CMDBUF_PARAMETER":{"type":"#define","val":"_IOWR(HANTRO_VCMD_IOC_MAGIC, 20, struct cmdbuf_mem_parameter *)","kind":"macro","loc":"software/linux/subsys_driver/hantrovcmd.h:90"},"HANTRO_VCMD_IOCH_RESERVE_CMDBUF":{"type":"#define","val":"_IOWR(HANTRO_VCMD_IOC_MAGIC, 25, struct exchange_parameter *)","kind":"macro","loc":"software/linux/subsys_driver/hantrovcmd.h:100"},"HANTRO_VCMD_IOCH_LINK_RUN_CMDBUF":{"type":"#define","val":"_IOR(HANTRO_VCMD_IOC_MAGIC, 26, u16 *)","kind":"macro","loc":"software/linux/subsys_driver/hantrovcmd.h:102"},"HANTRO_VCMD_IOCH_RELEASE_CMDBUF":{"type":"#define","val":"_IOR(HANTRO_VCMD_IOC_MAGIC, 28, u16 *)","kind":"macro","loc":"software/linux/subsys_driver/hantrovcmd.h:104"},"HANTRO_VCMD_IOCH_POLLING_CMDBUF":{"type":"#define","val":"_IOR(HANTRO_VCMD_IOC_MAGIC, 40, u16 *)","kind":"macro","loc":"software/linux/subsys_driver/hantrovcmd.h:106"},"JMP_RDY_1":{"type":"#define","val":"BIT(26)","kind":"macro","loc":"software/linux/subsys_driver/hantrovcmd.h:131"},"HW_ID_1_2_1":{"type":"#define","val":"0x43421201","kind":"macro","loc":"software/linux/subsys_driver/hantrovcmd.h:153"},"PDEBUG":{"type":"#define PDEBUG(fmt, args...)","val":"pr_debug(\"vcmd: \" fmt, ##args)","kind":"macro","loc":"software/linux/subsys_driver/vcmdswhwregisters.h:90"},"VCMD_REGISTER_INDEX_SW_INIT_CMD0":{"type":"#define","val":"32","kind":"macro","loc":"software/linux/subsys_driver/vcmdswhwregisters.h:103"},"VCMD_REGISTER_INT_STATUS_OFFSET":{"type":"#define","val":"0X44","kind":"macro","loc":"software/linux/subsys_driver/vcmdswhwregisters.h:111"},"MAX_SUBSYS_NUM":{"type":"#define","val":"4","kind":"macro","loc":"software/linux/subsys_driver/subsys.h:84"},"HXDEC_MAX_CORES":{"type":"#define","val":"MAX_SUBSYS_NUM","kind":"macro","loc":"software/linux/subsys_driver/subsys.h:85"},"dec_dev_n":{"type":"extern const char *","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/subsys.h:181"},"HANTRO_AXIFE_OFFSET":{"type":"#define","val":"0","kind":"macro","loc":"software/linux/subsys_driver/hantroaxife.h:73"},"REGION_IN_START":{"type":"#define","val":"0x0","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:74"},"REGION_IN_END":{"type":"#define","val":"0x40000000","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:75"},"REGION_OUT_START":{"type":"#define","val":"0x40000000","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:76"},"REGION_OUT_END":{"type":"#define","val":"0x80000000","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:77"},"REGION_PRIVATE_START":{"type":"#define","val":"0x80000000","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:78"},"MMU_REG_HW_ID":{"type":"#define","val":"(MMU_REG_OFFSET + 6 * 4)","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:89"},"MMU_REG_ADDRESS":{"type":"#define","val":"(MMU_REG_OFFSET + 227 * 4)","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:93"},"MMU_REG_ADDRESS_MSB":{"type":"#define","val":"(MMU_REG_OFFSET + 228 * 4)","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:94"},"PAGE_PCIE_START_ADDRESS":{"type":"#define","val":"0x04200000","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:101"},"PAGE_TABLE_ENTRY_SIZE":{"type":"#define","val":"64","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:111"},"HANTRO_IOC_MMU":{"type":"#define","val":"'m'","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:135"},"HANTRO_IOCS_MMU_MEM_MAP":{"type":"#define","val":"_IOWR(HANTRO_IOC_MMU, 1, struct addr_desc *)","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:137"},"HANTRO_IOCS_MMU_MEM_UNMAP":{"type":"#define","val":"_IOWR(HANTRO_IOC_MMU, 2, struct addr_desc *)","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:138"},"HANTRO_IOCS_MMU_FLUSH":{"type":"#define","val":"_IOWR(HANTRO_IOC_MMU, 3, unsigned int *)","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:139"}},"software/ta_api/taco_vdec_interface.c":{"capture_submit_count":{"type":"static uint64_t","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/ta_api/taco_vdec_interface.c:20"},"is_vdec_chn_used":{"type":"static bool","val":"{false}","kind":"global","loc":"software/ta_api/taco_vdec_interface.c:234"},"vdec_chn_mutex":{"type":"static pthread_mutex_t","val":"PTHREAD_MUTEX_INITIALIZER","kind":"global","loc":"software/ta_api/taco_vdec_interface.c:238"},"vdec_chn_locks":{"type":"static pthread_mutex_t","val":"{ [0 ... (MAX_VDEC_CHNS-1)] = PTHREAD_MUTEX_INITIALIZER }","kind":"global","loc":"software/ta_api/taco_vdec_interface.c:239"},"vdec_decode_delete_mutex":{"type":"static pthread_mutex_t","val":"{ [0 ... (MAX_VDEC_CHNS-1)] = PTHREAD_MUTEX_INITIALIZER }","kind":"global","loc":"software/ta_api/taco_vdec_interface.c:242"},"pp0_enabled":{"type":"static bool","val":"{false}","kind":"global","loc":"software/ta_api/taco_vdec_interface.c:283"},"pp1_enabled":{"type":"static bool","val":"{false}","kind":"global","loc":"software/ta_api/taco_vdec_interface.c:284"},"reset_generation":{"type":"static uint64_t","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/ta_api/taco_vdec_interface.c:289"},"attr":{"type":"TacoVpuDecRetStatus taco_vdec_create(TacoVidCodHandle *pVidCodHa","val":"{0}; switch (decParam.streamFormat) { case TACO_VDEC_AVC: attr.type = PAYLOAD_TYPE_H264; break; case TACO_VDEC_HEVC: attr.type = PAYLOAD_TYPE_H265; break; default: ret = TACO_ERR_V","kind":"global","loc":"software/ta_api/taco_vdec_interface.c:485"},"ticket":{"type":"TacoVpuDecRetStatus taco_vdec_decode(TacoVidCodHandle handle, Ta","val":"{0, 0}; if (handle && stream.buf && stream.length) ticket = taco_capture_begin(handle, stream); TacoVpuDecRetStatus ret = taco_vdec_decode_impl(handle, stream); taco_capture_result","kind":"global","loc":"software/ta_api/taco_vdec_interface.c:869"},"MAX_VDEC_CHNS":{"type":"#define","val":"32","kind":"macro","loc":"software/ta_api/ta_vdec_interface.h:63"},"TACO_DBG_ENTER":{"type":"#define TACO_DBG_ENTER()","val":"TACO_LOG_ENTER(TACO_VDEC_MODULE)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:70"},"TACO_DBG_LEAVE":{"type":"#define TACO_DBG_LEAVE(ret)","val":"TACO_LOG_LEAVE(TACO_VDEC_MODULE, ret)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:71"},"TACO_DBG_VERBOSE":{"type":"#define TACO_DBG_VERBOSE(fmt, ...)","val":"TACO_LOG_VERBOSE(TACO_VDEC_MODULE, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:73"},"TACO_ERR":{"type":"#define TACO_ERR(fmt, ...)","val":"TACO_LOG_ERR(TACO_VDEC_MODULE, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:74"}},"software/ta_api/taco_vdec_chn_api.c":{"mem":{"type":"static u32 BufferRequestCb(ClientInst inst) { struct Client* cli","val":"{0}; struct DecBufferInfo info; i32 i; DWLmemset(&info, 0, sizeof(info)); if (client->test_params.num_buffers) DecGetPictureBuffersInfo(client->decoder, &info); while (1) { DWLmems","kind":"global","loc":"software/ta_api/taco_vdec_chn_api.c:42"},"taco_vdec_client":{"type":"static struct Client*","val":"{NULL}","kind":"global","loc":"software/ta_api/taco_vdec_chn_api.c:316"},"taco_vdec_state":{"type":"static taco_vdec_state_t","val":"{VDEC_STATE_UNINT}","kind":"global","loc":"software/ta_api/taco_vdec_chn_api.c:317"},"codec":{"type":"enum DecCodec","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/ta_api/taco_vdec_chn_api.c:320"},"demuxer":{"type":"static const void* CreateDemuxer(struct Client* client, const ta","val":"{}; switch (internal_codec) { case DEC_H264: demuxer.GetVideoFormat = taco_ByteStreamParserIdentifyFormatH264; demuxer.ReadPacket = taco_ByteStreamParserReadFrameH264; break; case ","kind":"global","loc":"software/ta_api/taco_vdec_chn_api.c:503"},"enable_pp0":{"type":"static taco_vdec_bool","val":"{0}","kind":"global","loc":"software/ta_api/taco_vdec_chn_api.c:533"},"taco_vdec_chn_mutex":{"type":"pthread_mutex_t","val":"PTHREAD_MUTEX_INITIALIZER","kind":"global","loc":"software/ta_api/taco_vdec_chn_api.c:798"},"client_if":{"type":"taco_vdec_s32 taco_vdec_create_chn(taco_vdec_u32 taco_vdec_chn_i","val":"{ .client = taco_vdec_client[taco_vdec_chn_idx], .Initialized = InitializedCb, .HeadersDecoded = HeadersDecodedCb, .BufferDecoded = BufferDecodedCb, .ExtBufferReq = BufferRequestCb","kind":"global","loc":"software/ta_api/taco_vdec_chn_api.c:799"},"DEBUG_PRINT":{"type":"#define DEBUG_PRINT(str)","val":"printf str","kind":"macro","loc":"software/ta_api/taco_vdec_chn_api.h:53"},"MAX_BUFFERS":{"type":"#define","val":"64","kind":"macro","loc":"software/ta_api/taco_vdec_chn_api.h:58"},"TACO_CHN_DBG":{"type":"#define TACO_CHN_DBG(fmt, ...)","val":"TACO_LOG_DBG(TACO_CHN_MODULE, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:81"},"TACO_CHN_DBG_ENTER":{"type":"#define TACO_CHN_DBG_ENTER()","val":"TACO_LOG_ENTER(TACO_CHN_MODULE)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:82"},"TACO_CHN_DBG_LEAVE":{"type":"#define TACO_CHN_DBG_LEAVE(ret)","val":"TACO_LOG_LEAVE(TACO_CHN_MODULE, ret)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:83"},"TACO_CHN_ERR":{"type":"#define TACO_CHN_ERR(fmt, ...)","val":"TACO_LOG_ERR(TACO_CHN_MODULE, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:86"}},"software/ta_api/taco_vdec_capture.c":{"capture_lock":{"type":"static pthread_mutex_t","val":"PTHREAD_MUTEX_INITIALIZER","kind":"global","loc":"software/ta_api/taco_vdec_capture.c:45"},"capture_changed":{"type":"static pthread_cond_t","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/ta_api/taco_vdec_capture.c:46"},"until":{"type":"static void wait_deadline(struct capture *c) { uint64_t now = mo","val":"{ .tv_sec = c->deadline_ns / 1000000000, .tv_nsec = c->deadline_ns % 1000000000 }; pthread_cond_timedwait(&capture_changed, &capture_lock, &until); }","kind":"global","loc":"software/ta_api/taco_vdec_capture.c:331"},"ticket":{"type":"struct taco_capture_ticket taco_capture_begin(TacoVidCodHandle h","val":"{0, 0}; pthread_mutex_lock(&capture_lock); struct capture *c = bound(handle); if (c && c->trigger_reason && monotonic_ns() >= c->deadline_ns) { c->post_complete = 1; c->stopping = ","kind":"global","loc":"software/ta_api/taco_vdec_capture.c:522"}},"software/ta_api/taco_pp_internal.c":{"pp_inst":{"type":"PPInst","val":"NULL","kind":"global","loc":"software/ta_api/taco_pp_internal.c:95"},"dwl_init":{"type":"taco_ppdec_u32 taco_PP_internal_process(const taco_pp_config0_t ","val":"{DWL_CLIENT_TYPE_ST_PP}; const struct DecHwFeatures *hw_feature = NULL; struct DecInitConfig init_config; DWLmemset(&init_config, 0, sizeof(struct DecInitConfig)); struct DecConfig","kind":"global","loc":"software/ta_api/taco_pp_internal.c:5600"},"TA_LOG_MODULE_ERROR":{"type":"#define TA_LOG_MODULE_ERROR(module, ...)","val":"(void)ta_log_module_printf((module), TA_LOG_ERROR, __FILE__, __LINE__, __func__, __VA_ARGS__)","kind":"macro","loc":"software/ta_api/taco_vdec_debug.h:47"},"open":{"type":"#define open(name,flag)","val":"g1_sim_open(name,flag)","kind":"macro","loc":"software/source/inc/dwlthread.h:184"}},"software/source/common/vcdecapi.c":{"rv":{"type":"static enum DecRet VCDecAvs2Peek(VCDecInst *vcdec, struct DecPic","val":"{0}; return rv; }","kind":"global","loc":"software/source/common/vcdecapi.c:3105"},"APITRACEERR":{"type":"#define APITRACEERR(fmt, ...)","val":"VCDecTraceMsg(NULL, VCDEC_LOG_ERROR, VCDEC_LOG_TRACE_API, 1, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/source/inc/dec_log.h:145"},"APITRACEDEBUG":{"type":"#define APITRACEDEBUG(fmt, ...)","val":"VCDecTraceMsg(NULL, VCDEC_LOG_DEBUG, VCDEC_LOG_TRACE_API, 1, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/source/inc/dec_log.h:147"},"APITRACE":{"type":"#define APITRACE(fmt, ...)","val":"VCDecTraceMsg(NULL, VCDEC_LOG_INFO, VCDEC_LOG_TRACE_API, 1, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/source/inc/dec_log.h:151"},"PERFORMANCE_STATIC_START":{"type":"#define PERFORMANCE_STATIC_START(name)","val":"{ extern u32 name##_count; extern pthread_t name##_threadid; extern struct timeval name##_start; extern int name##need_continue; extern int ","kind":"macro","loc":"software/source/common/sw_performance.h:61"},"PERFORMANCE_STATIC_END":{"type":"#define PERFORMANCE_STATIC_END(name)","val":"{ extern u32 name##_count; extern u64 name##_total; extern pthread_t name##_threadid; extern u32 name##_val[]; extern struct timeval name##_","kind":"macro","loc":"software/source/common/sw_performance.h:78"}},"software/source/h264high/h264decapi.c":{"NULL":{"type":"#define","val":"0","kind":"macro","loc":"software/source/inc/basetype.h:45"},"APITRACEERR":{"type":"#define APITRACEERR(fmt, ...)","val":"VCDecTraceMsg(NULL, VCDEC_LOG_ERROR, VCDEC_LOG_TRACE_API, 1, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/source/inc/dec_log.h:145"},"APITRACE":{"type":"#define APITRACE(fmt, ...)","val":"VCDecTraceMsg(NULL, VCDEC_LOG_INFO, VCDEC_LOG_TRACE_API, 1, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/source/inc/dec_log.h:151"}},"software/source/jpeg/jpegdecapi.c":{"JPG_FRM":{"type":"#define","val":"dec_cont->frame","kind":"macro","loc":"software/source/jpeg/jpegdecapi.c:1920"},"JPG_INFO":{"type":"#define","val":"dec_cont->info","kind":"macro","loc":"software/source/jpeg/jpegdecapi.c:1921"},"info_tmp":{"type":"enum DecRet JpegDecDecode(JpegDecInst dec_inst, JpegDecInput * p","val":"{0}; u32 mcu_size_divider = 0; addr_t current_pos = 0; u32 hw_consumed; u32 *tile_status_virtual_address = NULL; addr_t tile_status_bus_address = 0; struct DWLLinearMem *pp_buffer ","kind":"global","loc":"software/source/jpeg/jpegdecapi.c:1917"},"info":{"type":"enum DecRet JpegDecAbortAfter(JpegDecInst dec_inst) { JpegDecCon","val":"{0}; if(dec_inst == NULL) { APITRACEERR(\"%s\",\"JpegDecAbortAfter# ERROR: dec_inst or output is NULL\\n\"); return (DEC_PARAM_ERROR); } if(dec_cont->asic_running && !dec_cont->b_mc) { ","kind":"global","loc":"software/source/jpeg/jpegdecapi.c:3717"},"MIN_NUMBER_OF_COMPONENTS":{"type":"#define","val":"1","kind":"macro","loc":"software/source/jpeg/jpegdeccontainer.h:68"},"SOS":{"type":"enum","val":"218 (0xDA)","kind":"enum","loc":"software/source/jpeg/jpegdecmarkers.h:70"},"APITRACEERR":{"type":"#define APITRACEERR(fmt, ...)","val":"VCDecTraceMsg(NULL, VCDEC_LOG_ERROR, VCDEC_LOG_TRACE_API, 1, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/source/inc/dec_log.h:145"}},"software/linux/dwl/dwl_linux_hw.c":{"ASSERT":{"type":"#define ASSERT(expr)","val":"assert(expr)","kind":"macro","loc":"software/linux/dwl/dwl_linux_hw.c:88"},"INVALID_HIGH_ADDR":{"type":"#define","val":"0xffffffff","kind":"macro","loc":"software/linux/dwl/dwl_linux_hw.c:107"},"VCMD_BUF_SIZE":{"type":"#define","val":"(8*1024)","kind":"macro","loc":"software/linux/dwl/dwl_linux_hw.c:188"},"DWL_WAIT_CMDBUF_MAX_EINTR_RETRY":{"type":"#define","val":"20","kind":"macro","loc":"software/linux/dwl/dwl_linux_hw.c:1486"},"dec_dwl":{"type":"static struct HANTRODWL *","val":"NULL","kind":"global","loc":"software/linux/dwl/dwl_linux_hw.c:165"},"x170_init_mutex":{"type":"static pthread_mutex_t","val":"PTHREAD_MUTEX_INITIALIZER","kind":"global","loc":"software/linux/dwl/dwl_linux_hw.c:172"},"params":{"type":"enum DWLRet DWLReserveCmdBuf(const void *instance, struct DWLReq","val":"{0}; u32 width; u32 height; width = info->width; height = info->height; params.executing_time = width * height; params.module_type = VCMD_TYPE_DECODER; params.cmdbuf_size = VCMD_BU","kind":"global","loc":"software/linux/dwl/dwl_linux_hw.c:1058"},"NULL":{"type":"#define","val":"0","kind":"macro","loc":"software/source/inc/basetype.h:45"},"MAX_ASIC_CORES":{"type":"#define","val":"4","kind":"macro","loc":"software/source/inc/decapicommon.h:47"},"MAX_REG_COUNT":{"type":"#define","val":"768","kind":"macro","loc":"software/source/inc/decapicommon.h:54"},"random_exit":{"type":"#define random_exit()","val":"do { int r = random() % 40; if (r == 0) { fprintf(stdout, \"random_exit at %s, %s: %d\\n\", __FUNCTION__, __FILE__, __LINE__); exit(1); } } whi","kind":"macro","loc":"software/linux/dwl/dwl_linux.h:124"},"pthread_mutex_unlock":{"type":"#define pthread_mutex_unlock(m)","val":"MutexUnlock(m)","kind":"macro","loc":"software/source/inc/dwlthread.h:133"},"O_RDWR":{"type":"#define","val":"(O_RDONLY | O_WRONLY)","kind":"macro","loc":"software/source/inc/dwlthread.h:172"},"O_SYNC":{"type":"#define","val":"(1 << 2)","kind":"macro","loc":"software/source/inc/dwlthread.h:174"},"mmap":{"type":"#define mmap(va, size, access, flag, fd, pa)","val":"(pa)","kind":"macro","loc":"software/source/inc/dwlthread.h:181"},"open":{"type":"#define open(name,flag)","val":"g1_sim_open(name,flag)","kind":"macro","loc":"software/source/inc/dwlthread.h:184"},"ioctl":{"type":"#define ioctl(fd,cmd,arg)","val":"g1_sim_ioctl(fd,cmd,(unsigned long)arg)","kind":"macro","loc":"software/source/inc/dwlthread.h:185"},"HANTRO_VCMD_IOCH_GET_CMDBUF_PARAMETER":{"type":"#define","val":"_IOWR(HANTRO_VCMD_IOC_MAGIC, 20, struct cmdbuf_mem_parameter *)","kind":"macro","loc":"software/linux/subsys_driver/hantrovcmd.h:90"},"HANTRO_VCMD_IOCH_RESERVE_CMDBUF":{"type":"#define","val":"_IOWR(HANTRO_VCMD_IOC_MAGIC, 25, struct exchange_parameter *)","kind":"macro","loc":"software/linux/subsys_driver/hantrovcmd.h:100"},"HANTRO_VCMD_IOCH_LINK_RUN_CMDBUF":{"type":"#define","val":"_IOR(HANTRO_VCMD_IOC_MAGIC, 26, u16 *)","kind":"macro","loc":"software/linux/subsys_driver/hantrovcmd.h:102"},"HANTRO_VCMD_IOCH_RELEASE_CMDBUF":{"type":"#define","val":"_IOR(HANTRO_VCMD_IOC_MAGIC, 28, u16 *)","kind":"macro","loc":"software/linux/subsys_driver/hantrovcmd.h:104"},"DTRACE_E":{"type":"#define DTRACE_E(fmt, ...)","val":"VCDecTraceMsg(NULL, VCDEC_LOG_ERROR, VCDEC_LOG_TRACE_DWL, 1, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/source/inc/dec_log.h:173"},"DTRACE_I":{"type":"#define DTRACE_I(fmt, ...)","val":"VCDecTraceMsg(NULL, VCDEC_LOG_INFO, VCDEC_LOG_TRACE_DWL, 1, fmt, ##__VA_ARGS__)","kind":"macro","loc":"software/source/inc/dec_log.h:175"}},"software/linux/subsys_driver/hantro_dec.c":{"PDEBUG":{"type":"#define PDEBUG(fmt, args...)","val":"pr_debug(\"hantrodec: \" fmt, ##args)","kind":"macro","loc":"software/linux/subsys_driver/hantro_dec.c:120"},"MAX_RESERVED_TIME":{"type":"#define","val":"256","kind":"macro","loc":"software/linux/subsys_driver/hantro_dec.c:274"},"vcmd":{"type":"static unsigned int","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/hantro_dec.c:256"},"dec_dev_n":{"type":"extern const char *","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/subsys.h:181"},"timer":{"type":"struct timer_list","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/hantro_dec.c:265"},"subsys_array":{"type":"extern struct SubsysDesc","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/hantro_dec.c:1851"},"core_array":{"type":"extern struct CoreDesc","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/hantro_dec.c:1852"},"hantrodec_fops":{"type":"static const struct file_operations","val":"{ .owner = THIS_MODULE, .open = hantrodec_open, .release = hantrodec_release, .unlocked_ioctl = hantrodec_ioctl, .fasync = NULL }","kind":"global","loc":"software/linux/subsys_driver/hantro_dec.c:2469"},"HANTRODEC_IOC_MAGIC":{"type":"#define","val":"'k'","kind":"macro","loc":"software/linux/subsys_driver/hantrodec.h:145"},"HANTRODEC_IOC_MAXNR":{"type":"#define","val":"34","kind":"macro","loc":"software/linux/subsys_driver/hantrodec.h:224"},"HW_MMU":{"type":"enum","val":"4","kind":"enum","loc":"software/linux/subsys_driver/hantrodec.h:80"},"HW_MMU_WR":{"type":"enum","val":"5","kind":"enum","loc":"software/linux/subsys_driver/hantrodec.h:81"},"HW_AXIFE":{"type":"enum","val":"7","kind":"enum","loc":"software/linux/subsys_driver/hantrodec.h:85"},"HW_AFBC":{"type":"enum","val":"8","kind":"enum","loc":"software/linux/subsys_driver/hantrodec.h:86"},"MAX_SUBSYS_NUM":{"type":"#define","val":"4","kind":"macro","loc":"software/linux/subsys_driver/subsys.h:84"},"HXDEC_MAX_CORES":{"type":"#define","val":"MAX_SUBSYS_NUM","kind":"macro","loc":"software/linux/subsys_driver/subsys.h:85"}},"software/linux/subsys_driver/hantro_vcmd.c":{"PDEBUG":{"type":"#define PDEBUG(fmt, args...)","val":"pr_debug(\"vc8000_vcmd: \" fmt, ##args)","kind":"macro","loc":"software/linux/subsys_driver/hantro_vcmd.c:122"},"WORKING_STATE_IDLE":{"type":"#define","val":"0","kind":"macro","loc":"software/linux/subsys_driver/hantro_vcmd.c:432"},"WORKING_STATE_WORKING":{"type":"#define","val":"1","kind":"macro","loc":"software/linux/subsys_driver/hantro_vcmd.c:433"},"BASE_ADDR":{"type":"#define","val":"0xc6000000","kind":"macro","loc":"software/linux/subsys_driver/hantro_vcmd.c:511"},"BASE_ADDR_PP":{"type":"#define","val":"0xc6100000","kind":"macro","loc":"software/linux/subsys_driver/hantro_vcmd.c:512"},"VDEC_OFFSET":{"type":"#define","val":"0x00000800","kind":"macro","loc":"software/linux/subsys_driver/hantro_vcmd.c:513"},"PP1_OFFSET":{"type":"#define","val":"0x000000f00","kind":"macro","loc":"software/linux/subsys_driver/hantro_vcmd.c:514"},"REG_SIZE":{"type":"#define","val":"0x4","kind":"macro","loc":"software/linux/subsys_driver/hantro_vcmd.c:515"},"num_cmdbuf_linked":{"type":"static int","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/hantro_vcmd.c:396"},"active_state":{"type":"static u32","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/hantro_vcmd.c:420"},"gBaseDDRHw":{"type":"extern unsigned long","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/hantro_vcmd.c:442"},"vcmd_cmdbuf_alloc_lock":{"type":"static spinlock_t","val":"DEFINE_SPINLOCK(vcmd_cmdbuf_alloc_lock) (文件全局静态实例)","kind":"global","loc":"software/linux/subsys_driver/hantro_vcmd.c:497"},"vcmd_process_manager_lock":{"type":"static spinlock_t","val":"DEFINE_SPINLOCK(vcmd_process_manager_lock) (文件全局静态实例)","kind":"global","loc":"software/linux/subsys_driver/hantro_vcmd.c:498"},"mc_wait_queue":{"type":"static wait_queue_head_t","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/hantro_vcmd.c:507"},"vdec_reg_base":{"type":"static void __iomem *","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/hantro_vcmd.c:516"},"pp1_reg_base":{"type":"static void __iomem *","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/hantro_vcmd.c:517"},"pp_reg_base":{"type":"static void __iomem *","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/hantro_vcmd.c:518"},"VCMD_REGISTER_INDEX_SW_INIT_CMD0":{"type":"#define","val":"32","kind":"macro","loc":"software/linux/subsys_driver/vcmdswhwregisters.h:103"},"VCMD_REGISTER_INT_STATUS_OFFSET":{"type":"#define","val":"0X44","kind":"macro","loc":"software/linux/subsys_driver/vcmdswhwregisters.h:111"},"HANTRO_VCMD_IOCH_POLLING_CMDBUF":{"type":"#define","val":"_IOR(HANTRO_VCMD_IOC_MAGIC, 40, u16 *)","kind":"macro","loc":"software/linux/subsys_driver/hantrovcmd.h:106"},"JMP_RDY_1":{"type":"#define","val":"BIT(26)","kind":"macro","loc":"software/linux/subsys_driver/hantrovcmd.h:131"},"HW_ID_1_2_1":{"type":"#define","val":"0x43421201","kind":"macro","loc":"software/linux/subsys_driver/hantrovcmd.h:153"},"NULL":{"type":"#define","val":"0","kind":"macro","loc":"software/linux/subsys_driver/subsys.h:72"}},"software/linux/subsys_driver/bidirect_list.c":{"PDEBUG":{"type":"#define PDEBUG(fmt, args...)","val":"pr_debug(\"hmp4e: \" fmt, ##args)","kind":"macro","loc":"software/linux/subsys_driver/bidirect_list.h:85"}},"software/linux/subsys_driver/libdec24_umap.c":{"g_libdec24_umap":{"type":"static struct libdec24_umap_state","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/libdec24_umap.c:22"}},"software/linux/subsys_driver/hantro_mmu.c":{"NULL":{"type":"#define","val":"0","kind":"macro","loc":"software/linux/subsys_driver/hantro_mmu.c:96"},"MMU_MTLB_SHIFT":{"type":"#define","val":"22","kind":"macro","loc":"software/linux/subsys_driver/hantro_mmu.c:105"},"MMU_STLB_4K_SHIFT":{"type":"#define","val":"12","kind":"macro","loc":"software/linux/subsys_driver/hantro_mmu.c:106"},"MMU_MTLB_SIZE":{"type":"#define","val":"(MMU_MTLB_ENTRY_NUM << 2)","kind":"macro","loc":"software/linux/subsys_driver/hantro_mmu.c:116"},"MMU_STLB_4K_SIZE":{"type":"#define","val":"(MMU_STLB_4K_ENTRY_NUM << 2)","kind":"macro","loc":"software/linux/subsys_driver/hantro_mmu.c:118"},"MMU_FALSE":{"type":"#define","val":"0","kind":"macro","loc":"software/linux/subsys_driver/hantro_mmu.c:147"},"MMU_TRUE":{"type":"#define","val":"1","kind":"macro","loc":"software/linux/subsys_driver/hantro_mmu.c:148"},"MMU_EFAULT":{"type":"#define","val":"MMU_ERR_OS_FAIL","kind":"macro","loc":"software/linux/subsys_driver/hantro_mmu.c:151"},"MMU_ENOTTY":{"type":"#define","val":"MMU_ERR_OS_FAIL","kind":"macro","loc":"software/linux/subsys_driver/hantro_mmu.c:152"},"MMUDEBUG":{"type":"#define MMUDEBUG(fmt, args...)","val":"pr_debug(\"hantrommu: \" fmt, ##args)","kind":"macro","loc":"software/linux/subsys_driver/hantro_mmu.c:172"},"MMU_ON_ERROR":{"type":"#define MMU_ON_ERROR(func)","val":"do { status = func; if (MMU_IS_ERROR(status)) { goto onerror; } } while (MMU_FALSE)","kind":"macro","loc":"software/linux/subsys_driver/hantro_mmu.c:180"},"WritePageEntry":{"type":"#define WritePageEntry(page_entry, entry_value)","val":"(*(unsigned int *)(page_entry) = (unsigned int)(entry_value))","kind":"macro","loc":"software/linux/subsys_driver/hantro_mmu.c:188"},"MMU_REGION_IN":{"type":"enum","val":"0","kind":"enum","loc":"software/linux/subsys_driver/hantro_mmu.c:210"},"MMU_REGION_OUT":{"type":"enum","val":"1","kind":"enum","loc":"software/linux/subsys_driver/hantro_mmu.c:211"},"MMU_REGION_COUNT":{"type":"enum","val":"4","kind":"enum","loc":"software/linux/subsys_driver/hantro_mmu.c:215"},"g_mmu":{"type":"static struct MMU *","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/hantro_mmu.c:265"},"mmu_init":{"type":"static unsigned int","val":"MMU_FALSE","kind":"global","loc":"software/linux/subsys_driver/hantro_mmu.c:270"},"REGION_IN_START":{"type":"#define","val":"0x0","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:74"},"REGION_IN_END":{"type":"#define","val":"0x40000000","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:75"},"REGION_OUT_START":{"type":"#define","val":"0x40000000","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:76"},"REGION_OUT_END":{"type":"#define","val":"0x80000000","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:77"},"REGION_PRIVATE_START":{"type":"#define","val":"0x80000000","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:78"},"MMU_REG_HW_ID":{"type":"#define","val":"(MMU_REG_OFFSET + 6 * 4)","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:89"},"MMU_REG_ADDRESS":{"type":"#define","val":"(MMU_REG_OFFSET + 227 * 4)","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:93"},"MMU_REG_ADDRESS_MSB":{"type":"#define","val":"(MMU_REG_OFFSET + 228 * 4)","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:94"},"PAGE_PCIE_START_ADDRESS":{"type":"#define","val":"0x04200000","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:101"},"PAGE_TABLE_ENTRY_SIZE":{"type":"#define","val":"64","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:111"},"HANTRO_IOCS_MMU_MEM_MAP":{"type":"#define","val":"_IOWR(HANTRO_IOC_MMU, 1, struct addr_desc *)","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:137"},"HANTRO_IOCS_MMU_MEM_UNMAP":{"type":"#define","val":"_IOWR(HANTRO_IOC_MMU, 2, struct addr_desc *)","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:138"},"HANTRO_IOCS_MMU_FLUSH":{"type":"#define","val":"_IOWR(HANTRO_IOC_MMU, 3, unsigned int *)","kind":"macro","loc":"software/linux/subsys_driver/hantrommu.h:139"},"MAX_SUBSYS_NUM":{"type":"#define","val":"4","kind":"macro","loc":"software/linux/subsys_driver/subsys.h:84"},"HXDEC_MAX_CORES":{"type":"#define","val":"MAX_SUBSYS_NUM","kind":"macro","loc":"software/linux/subsys_driver/subsys.h:85"}},"software/linux/subsys_driver/hantro_axife.c":{"HANTRO_AXIFE_OFFSET":{"type":"#define","val":"0","kind":"macro","loc":"software/linux/subsys_driver/hantroaxife.h:73"}},"software/linux/subsys_driver/hantro_afbc.c":{"HANTRO_AFBC_OFFSET":{"type":"#define","val":"0x20","kind":"macro","loc":"software/linux/subsys_driver/hantro_afbc.c:82"}},"software/linux/subsys_driver/libdec24_proc_fs.c":{"libdec24_umap_ctx":{"type":"static struct umap_ctx *","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/libdec24_proc_fs.c:10"},"libdec24_fps_entry":{"type":"static struct umap_entry *","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/libdec24_proc_fs.c:11"},"libdec24_frame_time_entry":{"type":"static struct umap_entry *","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"software/linux/subsys_driver/libdec24_proc_fs.c:12"}}};
/* __TAB7_SYMBOL_VALUES_END__ */
