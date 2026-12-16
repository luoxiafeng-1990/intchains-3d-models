window.TAB7_FUNC_SOURCES = {
  "taco_common_c:create_jpeg_encoder": {
    "fn": "create_jpeg_encoder",
    "file": "source/common/taco-common.c",
    "isKernel": false,
    "line": 7,
    "endLine": 22,
    "sig": "static int create_jpeg_encoder(TaVencContext* ctx, TaVencConfig* config)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-common.c:ta_venc_create() [&create_jpeg_encoder callback]"
    ],
    "callees": [
      "taco_jenc_create",
      "memcpy"
    ],
    "params": [
      {
        "name": "ctx",
        "type": "TaVencContext*",
        "val": "0x7ffe10a0",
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
    ],
    "lines": [
      [
        7,
        "static int create_jpeg_encoder(TaVencContext* ctx, TaVencConfig* config) {"
      ],
      [
        8,
        "    if (!ctx || !config) {"
      ],
      [
        9,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        10,
        "    }"
      ],
      [
        11,
        ""
      ],
      [
        12,
        "    memcpy(&ctx->config, config, sizeof(TaVencConfig));"
      ],
      [
        13,
        "    int ret = taco_jenc_create(&ctx->internal.jpeg_handle);"
      ],
      [
        14,
        "    if (ret != TACO_CODEC_OK) {"
      ],
      [
        15,
        "        return ret;"
      ],
      [
        16,
        "    }"
      ],
      [
        17,
        "    "
      ],
      [
        18,
        "    ctx->type = TACO_ENC_TYPE_JPEG;"
      ],
      [
        19,
        "    ctx->internal_handle = &ctx->internal.jpeg_handle;"
      ],
      [
        20,
        "    "
      ],
      [
        21,
        "    return TACO_CODEC_OK;"
      ],
      [
        22,
        "}"
      ]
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
    }
  },
  "taco_common_c:create_h264_encoder": {
    "fn": "create_h264_encoder",
    "file": "source/common/taco-common.c",
    "isKernel": false,
    "line": 24,
    "endLine": 91,
    "sig": "static int create_h264_encoder(TaVencContext* ctx, TaVencConfig* config)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-common.c:ta_venc_create() [&create_h264_encoder callback]"
    ],
    "callees": [
      "taco_venc_create",
      "memset",
      "memcpy"
    ],
    "params": [
      {
        "name": "ctx",
        "type": "TaVencContext*",
        "val": "0x7ffe10a0",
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
    ],
    "lines": [
      [
        24,
        "static int create_h264_encoder(TaVencContext* ctx, TaVencConfig* config) {"
      ],
      [
        25,
        "    if (!ctx || !config) {"
      ],
      [
        26,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        27,
        "    }"
      ],
      [
        28,
        "    "
      ],
      [
        29,
        "    TacoVencParam venc_param;"
      ],
      [
        30,
        "    memset(&venc_param, 0, sizeof(venc_param));"
      ],
      [
        31,
        "    "
      ],
      [
        32,
        "    venc_param.encConfig.streamType = H264ENC_BYTE_STREAM;"
      ],
      [
        33,
        "    venc_param.encConfig.width = config->encConfig.width;"
      ],
      [
        34,
        "    venc_param.encConfig.height = config->encConfig.height;"
      ],
      [
        35,
        "    venc_param.encConfig.frameRateNum = config->encConfig.frameRateNum;"
      ],
      [
        36,
        "    venc_param.encConfig.frameRateDenom = config->encConfig.frameRateDenom;"
      ],
      [
        37,
        "    venc_param.encConfig.scaledWidth = config->encConfig.scaledWidth;"
      ],
      [
        38,
        "    venc_param.encConfig.scaledHeight = config->encConfig.scaledHeight;"
      ],
      [
        39,
        "    venc_param.encConfig.refFrameAmount = config->encConfig.refFrameAmount;"
      ],
      [
        40,
        "    venc_param.encConfig.viewMode = config->encConfig.viewMode;"
      ],
      [
        41,
        "    "
      ],
      [
        42,
        "    if (config->encConfig.level > 0) {"
      ],
      [
        43,
        "        venc_param.encConfig.level = config->encConfig.level;"
      ],
      [
        44,
        "    } else {"
      ],
      [
        45,
        "        venc_param.encConfig.level = 40;"
      ],
      [
        46,
        "    }"
      ],
      [
        47,
        "    "
      ],
      [
        48,
        "    venc_param.pixFormat = config->pix_format;"
      ],
      [
        49,
        "    "
      ],
      [
        50,
        "    venc_param.rcConfig.gopLen = config->rcConfig.gopLen;"
      ],
      [
        51,
        "    venc_param.rcConfig.longTermPicRate = config->rcConfig.longTermPicRate;"
      ],
      [
        52,
        "    venc_param.rcConfig.fixedIntraQp = config->rcConfig.fixedIntraQp;"
      ],
      [
        53,
        "    venc_param.rcConfig.intraQpDelta = config->rcConfig.intraQpDelta;"
      ],
      [
        54,
        "    "
      ],
      [
        55,
        "    venc_param.rcConfig.bitPerSecond = config->rcConfig.bitPerSecond;"
      ],
      [
        56,
        "    venc_param.rcConfig.qpHdr = config->rcConfig.qpHdr;"
      ],
      [
        57,
        "    venc_param.rcConfig.qpMin = config->rcConfig.qpMin;"
      ],
      [
        58,
        "    venc_param.rcConfig.qpMax = config->rcConfig.qpMax;"
      ],
      [
        59,
        "    venc_param.rcConfig.pictureRc = config->rcConfig.pictureRc;"
      ],
      [
        60,
        "    venc_param.rcConfig.mbRc = config->rcConfig.mbRc;"
      ],
      [
        61,
        "    venc_param.rcConfig.pictureSkip = config->rcConfig.pictureSkip;"
      ],
      [
        62,
        "    venc_param.rcConfig.mbQpAdjustment = config->rcConfig.mbQpAdjustment;"
      ],
      [
        63,
        "    venc_param.rcConfig.mbQpAutoBoost = config->rcConfig.mbQpAutoBoost;"
      ],
      [
        64,
        "    venc_param.rcConfig.hrd = config->rcConfig.hrd;"
      ],
      [
        65,
        "    venc_param.rcConfig.hrdCpbSize = config->rcConfig.hrdCpbSize;"
      ],
      [
        66,
        "    "
      ],
      [
        67,
        "    if (config->preProcessingCfg.origWidth > 0) {"
      ],
      [
        68,
        "        venc_param.preProcessingCfg = config->preProcessingCfg;"
      ],
      [
        69,
        "    } else {"
      ],
      [
        70,
        "        venc_param.preProcessingCfg.origWidth = config->encConfig.width;"
      ],
      [
        71,
        "        venc_param.preProcessingCfg.origHeight = config->encConfig.height;"
      ],
      [
        72,
        "        venc_param.preProcessingCfg.inputType = config->pix_format;"
      ],
      [
        73,
        "        venc_param.preProcessingCfg.interlacedFrame = 0;"
      ],
      [
        74,
        "        venc_param.preProcessingCfg.rotation = 0;"
      ],
      [
        75,
        "        venc_param.preProcessingCfg.xOffset = 0;"
      ],
      [
        76,
        "        venc_param.preProcessingCfg.yOffset = 0;"
      ],
      [
        77,
        "        venc_param.preProcessingCfg.scaledOutput = 0;"
      ],
      [
        78,
        "        venc_param.preProcessingCfg.videoStabilization = 0;"
      ],
      [
        79,
        "    }"
      ],
      [
        80,
        "    "
      ],
      [
        81,
        "    int ret = taco_venc_create(&ctx->internal.h264_handle, venc_param);"
      ],
      [
        82,
        "    if (ret != TACO_CODEC_OK) {"
      ],
      [
        83,
        "        return ret;"
      ],
      [
        84,
        "    }"
      ],
      [
        85,
        "    "
      ],
      [
        86,
        "    ctx->type = TACO_ENC_TYPE_H264;"
      ],
      [
        87,
        "    ctx->internal_handle = ctx->internal.h264_handle;"
      ],
      [
        88,
        "    memcpy(&ctx->config, config, sizeof(TaVencConfig));"
      ],
      [
        89,
        "    "
      ],
      [
        90,
        "    return TACO_CODEC_OK;"
      ],
      [
        91,
        "}"
      ]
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
    }
  },
  "taco_common_c:ta_venc_create": {
    "fn": "ta_venc_create",
    "file": "source/common/taco-common.c",
    "isKernel": false,
    "line": 92,
    "endLine": 122,
    "sig": "int ta_venc_create(TaVencHandle* handle, TaVencConfig* config)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)"
    ],
    "callees": [
      "create_jpeg_encoder",
      "create_h264_encoder",
      "malloc",
      "free"
    ],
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
    ],
    "lines": [
      [
        92,
        "int ta_venc_create(TaVencHandle* handle, TaVencConfig* config) {"
      ],
      [
        93,
        "    if (!handle || !config) {"
      ],
      [
        94,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        95,
        "    }"
      ],
      [
        96,
        "    TaVencContext* ctx = (TaVencContext*)malloc(sizeof(TaVencContext));"
      ],
      [
        97,
        "    if (!ctx) {"
      ],
      [
        98,
        "        return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        99,
        "    }"
      ],
      [
        100,
        "    "
      ],
      [
        101,
        "    int ret = TACO_CODEC_OK;"
      ],
      [
        102,
        "    "
      ],
      [
        103,
        "    switch (config->type) {"
      ],
      [
        104,
        "        case TACO_ENC_TYPE_JPEG:"
      ],
      [
        105,
        "            ret = create_jpeg_encoder(ctx, config);"
      ],
      [
        106,
        "            break;"
      ],
      [
        107,
        "        case TACO_ENC_TYPE_H264:"
      ],
      [
        108,
        "            ret = create_h264_encoder(ctx, config);"
      ],
      [
        109,
        "            break;"
      ],
      [
        110,
        "        default:"
      ],
      [
        111,
        "            free(ctx);"
      ],
      [
        112,
        "            return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        113,
        "    }"
      ],
      [
        114,
        "    "
      ],
      [
        115,
        "    if (ret != TACO_CODEC_OK) {"
      ],
      [
        116,
        "        free(ctx);"
      ],
      [
        117,
        "        return ret;"
      ],
      [
        118,
        "    }"
      ],
      [
        119,
        "    "
      ],
      [
        120,
        "    *handle = (TaVencHandle)ctx;"
      ],
      [
        121,
        "    return TACO_CODEC_OK;"
      ],
      [
        122,
        "}"
      ]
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
    }
  },
  "taco_common_c:ta_venc_set_speed": {
    "fn": "ta_venc_set_speed",
    "file": "source/common/taco-common.c",
    "isKernel": false,
    "line": 124,
    "endLine": 132,
    "sig": "int ta_venc_set_speed(TaVencHandle *handle, TacoEncSpeed speed)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:227 -> ta_venc_set_speed)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:230 -> ta_venc_set_speed)"
    ],
    "callees": [
      "taco_venc_set_speed"
    ],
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
    ],
    "lines": [
      [
        124,
        "int ta_venc_set_speed(TaVencHandle *handle, TacoEncSpeed speed) {"
      ],
      [
        125,
        "    if (!handle || !*handle || speed < TACO_ENC_SPEED_DEFAULT ||"
      ],
      [
        126,
        "        speed > TACO_ENC_SPEED_FASTEST)"
      ],
      [
        127,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        128,
        "    TaVencContext *ctx = (TaVencContext *)*handle;"
      ],
      [
        129,
        "    if (ctx->type != TACO_ENC_TYPE_H264)"
      ],
      [
        130,
        "        return TACO_CODEC_NOT_SUPPORT;"
      ],
      [
        131,
        "    return taco_venc_set_speed(ctx->internal.h264_handle, speed);"
      ],
      [
        132,
        "}"
      ]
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
    }
  },
  "taco_common_c:ta_venc_encode": {
    "fn": "ta_venc_encode",
    "file": "source/common/taco-common.c",
    "isKernel": false,
    "line": 134,
    "endLine": 228,
    "sig": "int ta_venc_encode(TaVencHandle *handle, TaVencFrame* frame, uint32_t timeout_ms)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)"
    ],
    "callees": [
      "taco_jenc_encode",
      "taco_venc_encode",
      "memset"
    ],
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
    ],
    "lines": [
      [
        134,
        "int ta_venc_encode(TaVencHandle *handle, TaVencFrame* frame, uint32_t timeout_ms) {"
      ],
      [
        135,
        "    if (!handle || !frame) {"
      ],
      [
        136,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        137,
        "    }"
      ],
      [
        138,
        "    TaVencContext* ctx = (TaVencContext*) *handle;"
      ],
      [
        139,
        "    if (ctx->type == TACO_ENC_TYPE_JPEG) {"
      ],
      [
        140,
        "        jpeg_config_t jpeg_config;"
      ],
      [
        141,
        "        memset(&jpeg_config, 0, sizeof(jpeg_config));"
      ],
      [
        142,
        "        jpeg_config.width = frame->width;"
      ],
      [
        143,
        "        jpeg_config.height = frame->height;"
      ],
      [
        144,
        "        jpeg_config.x_offset = frame->x_offset;"
      ],
      [
        145,
        "        jpeg_config.y_offset = frame->y_offset;"
      ],
      [
        146,
        "        /* stride[0] 为首平面行步长（字节），换算成像素填 input_width；"
      ],
      [
        147,
        "         * 字节/像素系数：8bit YUV=1，YUV422隔行及16bit RGB=2，"
      ],
      [
        148,
        "         * 32bit 存储的 RGB（含填充存储的 RGB888/BGR888）=4。"
      ],
      [
        149,
        "         * stride 除不尽系数属于调用方布局错误，直接拒绝，不静默退化 */"
      ],
      [
        150,
        "        if (frame->stride[0] != 0) {"
      ],
      [
        151,
        "            int bpp;"
      ],
      [
        152,
        "            switch (frame->pix_format) {"
      ],
      [
        153,
        "                case TACO_CODEC_PIXEL_FORMAT_YUV420P:"
      ],
      [
        154,
        "                case TACO_CODEC_PIXEL_FORMAT_YUV420SP:"
      ],
      [
        155,
        "                case TACO_CODEC_PIXEL_FORMAT_YUV420SP_VU:"
      ],
      [
        156,
        "                    bpp = 1; break;"
      ],
      [
        157,
        "                case TACO_CODEC_PIXEL_FORMAT_YUYV422:"
      ],
      [
        158,
        "                case TACO_CODEC_PIXEL_FORMAT_UYVY422:"
      ],
      [
        159,
        "                case TACO_CODEC_PIXEL_FORMAT_RGB565:"
      ],
      [
        160,
        "                case TACO_CODEC_PIXEL_FORMAT_BGR565:"
      ],
      [
        161,
        "                case TACO_CODEC_PIXEL_FORMAT_RGB555:"
      ],
      [
        162,
        "                case TACO_CODEC_PIXEL_FORMAT_BGR555:"
      ],
      [
        163,
        "                case TACO_CODEC_PIXEL_FORMAT_RGB444:"
      ],
      [
        164,
        "                case TACO_CODEC_PIXEL_FORMAT_BGR444:"
      ],
      [
        165,
        "                    bpp = 2; break;"
      ],
      [
        166,
        "                case TACO_CODEC_PIXEL_FORMAT_RGB888:"
      ],
      [
        167,
        "                case TACO_CODEC_PIXEL_FORMAT_BGR888:"
      ],
      [
        168,
        "                case TACO_CODEC_PIXEL_FORMAT_RGB101010:"
      ],
      [
        169,
        "                case TACO_CODEC_PIXEL_FORMAT_BGR101010:"
      ],
      [
        170,
        "                case TACO_CODEC_PIXEL_FORMAT_RGBX8888:"
      ],
      [
        171,
        "                case TACO_CODEC_PIXEL_FORMAT_BGRX8888:"
      ],
      [
        172,
        "                    bpp = 4; break;"
      ],
      [
        173,
        "                default:"
      ],
      [
        174,
        "                    return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        175,
        "            }"
      ],
      [
        176,
        "            if (frame->stride[0] % bpp != 0)"
      ],
      [
        177,
        "                return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        178,
        "            jpeg_config.input_width = (int)(frame->stride[0] / bpp);"
      ],
      [
        179,
        "        }"
      ],
      [
        180,
        "        jpeg_config.frame_type = frame->pix_format;"
      ],
      [
        181,
        "        jpeg_config.q_level = frame->q_level;"
      ],
      [
        182,
        "        jpeg_config.inputPoolBlkId = frame->inputPoolBlkId;"
      ],
      [
        183,
        "        jpeg_config.outputPoolBlkId = frame->outputPoolBlkId;"
      ],
      [
        184,
        "        jpeg_config.input_mem = frame->input_mem;"
      ],
      [
        185,
        "        jpeg_config.input_size = frame->input_size;"
      ],
      [
        186,
        "        jpeg_config.input_phys_addr = frame->input_phys_addr;"
      ],
      [
        187,
        "        "
      ],
      [
        188,
        "        jpeg_config.is_ffmpeg = frame->is_ffmpeg;"
      ],
      [
        189,
        "        if( jpeg_config.is_ffmpeg == 0) {"
      ],
      [
        190,
        "            jpeg_config.output_mem = frame->output_mem;"
      ],
      [
        191,
        "            jpeg_config.output_size = frame->output_size;"
      ],
      [
        192,
        "            jpeg_config.output_phys_addr = frame->output_phys_addr;"
      ],
      [
        193,
        "        }"
      ],
      [
        194,
        "        "
      ],
      [
        195,
        "        jpeg_config.colorConversionType = ctx->config.color_conversion_type;"
      ],
      [
        196,
        "        if (ctx->config.color_conversion_type == 2) {"
      ],
      [
        197,
        "            jpeg_config.colorConversionCoeffA = ctx->config.colorConversionCoeffA;"
      ],
      [
        198,
        "            jpeg_config.colorConversionCoeffB = ctx->config.colorConversionCoeffB;"
      ],
      [
        199,
        "            jpeg_config.colorConversionCoeffC = ctx->config.colorConversionCoeffC;"
      ],
      [
        200,
        "            jpeg_config.colorConversionCoeffE = ctx->config.colorConversionCoeffE;"
      ],
      [
        201,
        "            jpeg_config.colorConversionCoeffF = ctx->config.colorConversionCoeffF;"
      ],
      [
        202,
        "        }"
      ],
      [
        203,
        "        "
      ],
      [
        204,
        "        int ret =taco_jenc_encode(&ctx->internal.jpeg_handle, &jpeg_config);"
      ],
      [
        205,
        "        /* Encoded size is reported through the handle, not jpeg_config.output_size"
      ],
      [
        206,
        "         * (which is a pure input capacity that the library never writes back). */"
      ],
      [
        207,
        "        frame->output_size = (ret == TACO_CODEC_OK) ? ctx->internal.jpeg_handle.jfifSize : 0;"
      ],
      [
        208,
        ""
      ],
      [
        209,
        "        return ret;"
      ],
      [
        210,
        "        "
      ],
      [
        211,
        "    } else if (ctx->type == TACO_ENC_TYPE_H264) {"
      ],
      [
        212,
        "        TacoVencFrame venc_frame;"
      ],
      [
        213,
        "        memset(&venc_frame, 0, sizeof(venc_frame));"
      ],
      [
        214,
        "        venc_frame.width = frame->width;"
      ],
      [
        215,
        "        venc_frame.height = frame->height;"
      ],
      [
        216,
        "        venc_frame.pixFormat = frame->pix_format;"
      ],
      [
        217,
        "        venc_frame.pts = frame->pts;"
      ],
      [
        218,
        "        venc_frame.inputPoolBlkId = frame->inputPoolBlkId;"
      ],
      [
        219,
        "                "
      ],
      [
        220,
        "        for (int i = 0; i < 3; i++) {"
      ],
      [
        221,
        "            venc_frame.pVirAddr[i] = frame->pVirAddr[i];"
      ],
      [
        222,
        "            venc_frame.busAddr[i] = frame->busAddr[i];"
      ],
      [
        223,
        "            venc_frame.stride[i] = frame->stride[i];"
      ],
      [
        224,
        "        }"
      ],
      [
        225,
        "        return taco_venc_encode(ctx->internal.h264_handle, &venc_frame, timeout_ms);"
      ],
      [
        226,
        "    }"
      ],
      [
        227,
        "    return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        228,
        "}"
      ]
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
    }
  },
  "taco_common_c:ta_venc_get_stream": {
    "fn": "ta_venc_get_stream",
    "file": "source/common/taco-common.c",
    "isKernel": false,
    "line": 230,
    "endLine": 297,
    "sig": "int ta_venc_get_stream(TaVencHandle *handle, TaVencStream* stream, uint32_t timeout_ms)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:404 -> ta_venc_get_stream)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:298 -> ta_venc_get_stream)"
    ],
    "callees": [
      "taco_jenc_get_encoded_stream",
      "taco_venc_get_encoded_stream",
      "memset",
      "calloc",
      "free"
    ],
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
    ],
    "lines": [
      [
        230,
        "int ta_venc_get_stream(TaVencHandle *handle, TaVencStream* stream, uint32_t timeout_ms) {"
      ],
      [
        231,
        "    if (!handle || !stream) {"
      ],
      [
        232,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        233,
        "    }"
      ],
      [
        234,
        "    "
      ],
      [
        235,
        "    TaVencContext* ctx = (TaVencContext*)*handle;"
      ],
      [
        236,
        "    "
      ],
      [
        237,
        "    memset(stream, 0, sizeof(TaVencStream));"
      ],
      [
        238,
        "    stream->_enc_type = ctx->type;"
      ],
      [
        239,
        "    "
      ],
      [
        240,
        "    if (ctx->type == TACO_ENC_TYPE_JPEG) {"
      ],
      [
        241,
        "        TacoJencStream* jpeg_stream = (TacoJencStream*)calloc(1, sizeof(TacoJencStream));"
      ],
      [
        242,
        "        if (!jpeg_stream) {"
      ],
      [
        243,
        "            return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        244,
        "        }"
      ],
      [
        245,
        "        "
      ],
      [
        246,
        "        int ret = taco_jenc_get_encoded_stream(&ctx->internal.jpeg_handle, jpeg_stream);"
      ],
      [
        247,
        "        if (ret == TACO_CODEC_OK) {"
      ],
      [
        248,
        "            stream->data = jpeg_stream->pVirAddr;"
      ],
      [
        249,
        "            stream->size = jpeg_stream->len;"
      ],
      [
        250,
        "            stream->is_keyframe = 1;"
      ],
      [
        251,
        "            stream->frame_type = 4; // JPEG帧"
      ],
      [
        252,
        "            stream->_internal_stream = jpeg_stream;"
      ],
      [
        253,
        "        } else {"
      ],
      [
        254,
        "            free(jpeg_stream);"
      ],
      [
        255,
        "        }"
      ],
      [
        256,
        "        return ret;"
      ],
      [
        257,
        "        "
      ],
      [
        258,
        "    } else if (ctx->type == TACO_ENC_TYPE_H264) {"
      ],
      [
        259,
        "        TacoVencStream* h264_stream = (TacoVencStream*)calloc(1, sizeof(TacoVencStream));"
      ],
      [
        260,
        "        if (!h264_stream) {"
      ],
      [
        261,
        "            return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        262,
        "        }"
      ],
      [
        263,
        "        "
      ],
      [
        264,
        "        int ret = taco_venc_get_encoded_stream(ctx->internal.h264_handle, h264_stream, timeout_ms);"
      ],
      [
        265,
        "        if (ret == TACO_CODEC_OK) {"
      ],
      [
        266,
        "            stream->data = h264_stream->pVirAddr;"
      ],
      [
        267,
        "            stream->size = h264_stream->len;"
      ],
      [
        268,
        "            stream->pts = h264_stream->pts;"
      ],
      [
        269,
        "            stream->is_keyframe = h264_stream->isKeyFrame;"
      ],
      [
        270,
        "            stream->sequence = h264_stream->sequence;"
      ],
      [
        271,
        "            "
      ],
      [
        272,
        "            switch (h264_stream->picType) {"
      ],
      [
        273,
        "                case TACO_VENC_IDR_FRAME:"
      ],
      [
        274,
        "                    stream->frame_type = 3; // IDR帧"
      ],
      [
        275,
        "                    break;"
      ],
      [
        276,
        "                case TACO_VENC_I_FRAME:"
      ],
      [
        277,
        "                    stream->frame_type = 0; // I帧"
      ],
      [
        278,
        "                    break;"
      ],
      [
        279,
        "                case TACO_VENC_P_FRAME:"
      ],
      [
        280,
        "                    stream->frame_type = 1; // P帧"
      ],
      [
        281,
        "                    break;"
      ],
      [
        282,
        "                case TACO_VENC_B_FRAME:"
      ],
      [
        283,
        "                    stream->frame_type = 2; // B帧"
      ],
      [
        284,
        "                    break;"
      ],
      [
        285,
        "                default:"
      ],
      [
        286,
        "                    stream->frame_type = 0;"
      ],
      [
        287,
        "            }"
      ],
      [
        288,
        "            "
      ],
      [
        289,
        "            stream->_internal_stream = h264_stream;"
      ],
      [
        290,
        "        } else {"
      ],
      [
        291,
        "            free(h264_stream);"
      ],
      [
        292,
        "        }"
      ],
      [
        293,
        "        return ret;"
      ],
      [
        294,
        "    }"
      ],
      [
        295,
        "    "
      ],
      [
        296,
        "    return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        297,
        "}"
      ]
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
    }
  },
  "taco_common_c:ta_venc_release_stream": {
    "fn": "ta_venc_release_stream",
    "file": "source/common/taco-common.c",
    "isKernel": false,
    "line": 298,
    "endLine": 324,
    "sig": "int ta_venc_release_stream(TaVencHandle *handle, TaVencStream* stream)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:431 -> ta_venc_release_stream)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:447 -> ta_venc_release_stream)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:325 -> ta_venc_release_stream)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:338 -> ta_venc_release_stream)"
    ],
    "callees": [
      "taco_jenc_release_stream_data",
      "taco_venc_release_stream_data",
      "free",
      "memset"
    ],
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
    ],
    "lines": [
      [
        298,
        "int ta_venc_release_stream(TaVencHandle *handle, TaVencStream* stream) {"
      ],
      [
        299,
        "    if (!handle || !*handle || !stream || !stream->_internal_stream) {"
      ],
      [
        300,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        301,
        "    }"
      ],
      [
        302,
        "    "
      ],
      [
        303,
        "    TaVencContext* ctx = (TaVencContext*)*handle;"
      ],
      [
        304,
        "    int ret;"
      ],
      [
        305,
        "    "
      ],
      [
        306,
        "    if (ctx->type == TACO_ENC_TYPE_JPEG) {"
      ],
      [
        307,
        "        TacoJencStream* jpeg_stream = (TacoJencStream*)stream->_internal_stream;"
      ],
      [
        308,
        "        ret = taco_jenc_release_stream_data(&ctx->internal.jpeg_handle, jpeg_stream);"
      ],
      [
        309,
        "    } else if (ctx->type == TACO_ENC_TYPE_H264) {"
      ],
      [
        310,
        "        TacoVencStream* h264_stream = (TacoVencStream*)stream->_internal_stream;"
      ],
      [
        311,
        "        ret = taco_venc_release_stream_data(ctx->internal.h264_handle, h264_stream);"
      ],
      [
        312,
        "    } else {"
      ],
      [
        313,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        314,
        "    }"
      ],
      [
        315,
        ""
      ],
      [
        316,
        "    if (ret == TACO_CODEC_OK) {"
      ],
      [
        317,
        "        /* The backend releases/recycles the payload; this wrapper owns the"
      ],
      [
        318,
        "         * descriptor allocated by ta_venc_get_stream(). Keep it on failure"
      ],
      [
        319,
        "         * so the caller can retry releasing the stream. */"
      ],
      [
        320,
        "        free(stream->_internal_stream);"
      ],
      [
        321,
        "        memset(stream, 0, sizeof(*stream));"
      ],
      [
        322,
        "    }"
      ],
      [
        323,
        "    return ret;"
      ],
      [
        324,
        "}"
      ]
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
    }
  },
  "taco_common_c:ta_venc_destroy": {
    "fn": "ta_venc_destroy",
    "file": "source/common/taco-common.c",
    "isKernel": false,
    "line": 326,
    "endLine": 342,
    "sig": "int ta_venc_destroy(TaVencHandle *handle)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:415 -> ta_venc_destroy)"
    ],
    "callees": [
      "taco_jenc_destroy",
      "taco_venc_destroy",
      "free"
    ],
    "params": [
      {
        "name": "handle",
        "type": "TaVencHandle *",
        "val": "live(handle)",
        "note": "C 原生签名形参: TaVencHandle *handle"
      }
    ],
    "lines": [
      [
        326,
        "int ta_venc_destroy(TaVencHandle *handle) {"
      ],
      [
        327,
        "    if (!handle) {"
      ],
      [
        328,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        329,
        "    }"
      ],
      [
        330,
        "    "
      ],
      [
        331,
        "    TaVencContext* ctx = (TaVencContext*)*handle;"
      ],
      [
        332,
        "    int ret = TACO_CODEC_OK;"
      ],
      [
        333,
        "    "
      ],
      [
        334,
        "    if (ctx->type == TACO_ENC_TYPE_JPEG) {"
      ],
      [
        335,
        "        ret = taco_jenc_destroy(&ctx->internal.jpeg_handle);"
      ],
      [
        336,
        "    } else if (ctx->type == TACO_ENC_TYPE_H264) {"
      ],
      [
        337,
        "        ret = taco_venc_destroy(ctx->internal.h264_handle);"
      ],
      [
        338,
        "    }"
      ],
      [
        339,
        "    "
      ],
      [
        340,
        "    free(ctx);"
      ],
      [
        341,
        "    return ret;"
      ],
      [
        342,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:dmabuf_init": {
    "fn": "dmabuf_init",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 113,
    "endLine": 124,
    "sig": "static int dmabuf_init()",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_venc_api.c:encode_h264_frame_direct() [&dmabuf_init callback]"
    ],
    "callees": [
      "pthread_mutex_lock",
      "CreateDmabufHeapBufferAllocator",
      "pthread_mutex_unlock"
    ],
    "params": [],
    "lines": [
      [
        113,
        "static int dmabuf_init() {"
      ],
      [
        114,
        "    pthread_mutex_lock(&g_dmabuf_mutex);"
      ],
      [
        115,
        "    if (!g_dmabuf_allocator) {"
      ],
      [
        116,
        "        g_dmabuf_allocator = CreateDmabufHeapBufferAllocator();"
      ],
      [
        117,
        "        if (!g_dmabuf_allocator) {"
      ],
      [
        118,
        "            pthread_mutex_unlock(&g_dmabuf_mutex);"
      ],
      [
        119,
        "            return -1;"
      ],
      [
        120,
        "        }"
      ],
      [
        121,
        "    }"
      ],
      [
        122,
        "    pthread_mutex_unlock(&g_dmabuf_mutex);"
      ],
      [
        123,
        "    return 0;"
      ],
      [
        124,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:dmabuf_cleanup": {
    "fn": "dmabuf_cleanup",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 126,
    "endLine": 134,
    "sig": "__attribute__((destructor)) static void dmabuf_cleanup(void)",
    "originKind": "internal_only",
    "callers": [
      "__attribute__((destructor)) ELF .fini_array (L126)"
    ],
    "callees": [
      "pthread_mutex_lock",
      "FreeDmabufHeapBufferAllocator",
      "pthread_mutex_unlock"
    ],
    "params": [
      {
        "name": "dmabuf_cleanup(void",
        "type": "(destructor)) static void",
        "val": "live(dmabuf_cleanup(void)",
        "note": "C 原生签名形参: (destructor)) static void dmabuf_cleanup(void"
      }
    ],
    "lines": [
      [
        126,
        "__attribute__((destructor))"
      ],
      [
        127,
        "static void dmabuf_cleanup(void) {"
      ],
      [
        128,
        "    pthread_mutex_lock(&g_dmabuf_mutex);"
      ],
      [
        129,
        "    if (g_dmabuf_allocator) {"
      ],
      [
        130,
        "        FreeDmabufHeapBufferAllocator(g_dmabuf_allocator);"
      ],
      [
        131,
        "        g_dmabuf_allocator = NULL;"
      ],
      [
        132,
        "    }"
      ],
      [
        133,
        "    pthread_mutex_unlock(&g_dmabuf_mutex);"
      ],
      [
        134,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:is_module_ready": {
    "fn": "is_module_ready",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 136,
    "endLine": 138,
    "sig": "static inline bool is_module_ready(void)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco_venc_api.c:taco_venc_create_chn() [&is_module_ready callback]",
      "taco_venc_api.c:taco_venc_destroy_chn() [&is_module_ready callback]",
      "taco_venc_api.c:taco_venc_start_recv_frame() [&is_module_ready callback]",
      "taco_venc_api.c:taco_venc_encode() [&is_module_ready callback]"
    ],
    "callees": [],
    "params": [],
    "lines": [
      [
        136,
        "static inline bool is_module_ready(void) {"
      ],
      [
        137,
        "    return __atomic_load_n(&g_module_initialized, __ATOMIC_ACQUIRE) != 0;"
      ],
      [
        138,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:taco_venc_create_chn": {
    "fn": "taco_venc_create_chn",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 140,
    "endLine": 168,
    "sig": "static tacoEncRet taco_venc_create_chn(uint32_t chnId, const TacoVencParam *attr)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco_venc_api.c:taco_venc_create() [&taco_venc_create_chn callback]"
    ],
    "callees": [
      "is_module_ready",
      "create_h264_encoder",
      "memset"
    ],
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
    ],
    "lines": [
      [
        140,
        "static tacoEncRet taco_venc_create_chn(uint32_t chnId, const TacoVencParam *attr)"
      ],
      [
        141,
        "{"
      ],
      [
        142,
        "    if (!is_module_ready() || chnId >= MAX_CHANNELS || !attr)"
      ],
      [
        143,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        144,
        "    "
      ],
      [
        145,
        "    channel_t *pChn = &g_ctx.channels[chnId];"
      ],
      [
        146,
        "    if (pChn->status != TACO_VENC_CHN_INVALID)"
      ],
      [
        147,
        "        return TACO_CODEC_CHN_EXIST;"
      ],
      [
        148,
        "    "
      ],
      [
        149,
        "    memset(pChn, 0, sizeof(channel_t));"
      ],
      [
        150,
        "    pChn->chnId = chnId;"
      ],
      [
        151,
        "    pChn->attr = *attr;"
      ],
      [
        152,
        "    "
      ],
      [
        153,
        "    uint32_t device0Count = g_ctx.devices[0].channelCount;"
      ],
      [
        154,
        "    uint32_t device1Count = g_ctx.devices[1].channelCount;"
      ],
      [
        155,
        "    uint32_t deviceId = (device0Count <= device1Count) ? 0 : 1;"
      ],
      [
        156,
        "    g_ctx.devices[deviceId].channelCount++;"
      ],
      [
        157,
        "    "
      ],
      [
        158,
        "    if (create_h264_encoder(pChn, deviceId) != TACO_CODEC_OK) {"
      ],
      [
        159,
        "        g_ctx.devices[deviceId].channelCount--;"
      ],
      [
        160,
        "        memset(pChn, 0, sizeof(channel_t));"
      ],
      [
        161,
        "        pChn->chnId = chnId;"
      ],
      [
        162,
        "        pChn->status = TACO_VENC_CHN_INVALID;"
      ],
      [
        163,
        "        return TACO_CODEC_ERROR;"
      ],
      [
        164,
        "    }"
      ],
      [
        165,
        ""
      ],
      [
        166,
        "    pChn->status = TACO_VENC_CHN_CREATED;"
      ],
      [
        167,
        "    return TACO_CODEC_OK;"
      ],
      [
        168,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:taco_venc_destroy_chn": {
    "fn": "taco_venc_destroy_chn",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 170,
    "endLine": 215,
    "sig": "static tacoEncRet taco_venc_destroy_chn(uint32_t chnId)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:415 -> ta_venc_destroy)",
      "taco_venc_api.c:taco_venc_create() [&taco_venc_destroy_chn callback]",
      "taco_venc_api.c:taco_venc_destroy() [&taco_venc_destroy_chn callback]"
    ],
    "callees": [
      "is_module_ready",
      "H264EncStrmEnd",
      "EWLFreeLinear",
      "PpRelease",
      "H264EncRelease",
      "memset"
    ],
    "params": [
      {
        "name": "chnId",
        "type": "uint32_t",
        "val": "live(chnId)",
        "note": "C 原生签名形参: uint32_t chnId"
      }
    ],
    "lines": [
      [
        170,
        "static tacoEncRet taco_venc_destroy_chn(uint32_t chnId)"
      ],
      [
        171,
        "{"
      ],
      [
        172,
        "    if (!is_module_ready() || chnId >= MAX_CHANNELS)"
      ],
      [
        173,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        174,
        "    "
      ],
      [
        175,
        "    channel_t *pChn = &g_ctx.channels[chnId];"
      ],
      [
        176,
        "    "
      ],
      [
        177,
        "    if (pChn->status == TACO_VENC_CHN_INVALID)"
      ],
      [
        178,
        "        return TACO_CODEC_NOT_EXIST;"
      ],
      [
        179,
        "    "
      ],
      [
        180,
        "    if (pChn->status == TACO_VENC_CHN_STARTED) {"
      ],
      [
        181,
        "        pChn->status = TACO_VENC_CHN_STOPPED;"
      ],
      [
        182,
        "        if (pChn->encoder.initialized) {"
      ],
      [
        183,
        "            H264EncIn encIn;"
      ],
      [
        184,
        "            H264EncOut encOut;"
      ],
      [
        185,
        "            memset(&encIn, 0, sizeof(encIn));"
      ],
      [
        186,
        "            encIn.pOutBuf = (uint32_t*)pChn->encoder.outputMem.virtualAddress;"
      ],
      [
        187,
        "            encIn.busOutBuf = pChn->encoder.outputMem.busAddress;"
      ],
      [
        188,
        "            encIn.outBufSize = pChn->encoder.outputMem.size;"
      ],
      [
        189,
        "            H264EncStrmEnd(pChn->encoder.inst, &encIn, &encOut);"
      ],
      [
        190,
        "        }"
      ],
      [
        191,
        "    }"
      ],
      [
        192,
        "    "
      ],
      [
        193,
        "    if (pChn->encoder.initialized)"
      ],
      [
        194,
        "        pChn->encoder.initialized = 0;"
      ],
      [
        195,
        "    "
      ],
      [
        196,
        "    if (pChn->encoder.deviceId < MAX_HW_ENCODERS)"
      ],
      [
        197,
        "        g_ctx.devices[pChn->encoder.deviceId].channelCount--;"
      ],
      [
        198,
        ""
      ],
      [
        199,
        "    if (pChn->encoder.outputMem.virtualAddress)"
      ],
      [
        200,
        "        EWLFreeLinear(((h264Instance_s *)pChn->encoder.inst)->asic.ewl, &pChn->encoder.outputMem);"
      ],
      [
        201,
        "    "
      ],
      [
        202,
        "    if (pChn->encoder.inst) {"
      ],
      [
        203,
        "        if(pChn->attr.encConfig.enable_pp_mode)"
      ],
      [
        204,
        "            PpRelease(pChn->encoder.inst);"
      ],
      [
        205,
        "        else"
      ],
      [
        206,
        "            H264EncRelease(pChn->encoder.inst);"
      ],
      [
        207,
        "        pChn->encoder.inst = NULL;"
      ],
      [
        208,
        "    }"
      ],
      [
        209,
        "    "
      ],
      [
        210,
        "    memset(pChn, 0, sizeof(channel_t));"
      ],
      [
        211,
        "    pChn->chnId = chnId;"
      ],
      [
        212,
        "    pChn->status = TACO_VENC_CHN_INVALID;"
      ],
      [
        213,
        ""
      ],
      [
        214,
        "    return TACO_CODEC_OK;"
      ],
      [
        215,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:taco_venc_start_recv_frame": {
    "fn": "taco_venc_start_recv_frame",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 217,
    "endLine": 234,
    "sig": "static tacoEncRet taco_venc_start_recv_frame(uint32_t chnId)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco_venc_api.c:taco_venc_create() [&taco_venc_start_recv_frame callback]"
    ],
    "callees": [
      "is_module_ready",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
    "params": [
      {
        "name": "chnId",
        "type": "uint32_t",
        "val": "live(chnId)",
        "note": "C 原生签名形参: uint32_t chnId"
      }
    ],
    "lines": [
      [
        217,
        "static tacoEncRet taco_venc_start_recv_frame(uint32_t chnId)"
      ],
      [
        218,
        "{"
      ],
      [
        219,
        "    if (!is_module_ready() || chnId >= MAX_CHANNELS) {"
      ],
      [
        220,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        221,
        "    }"
      ],
      [
        222,
        "    "
      ],
      [
        223,
        "    channel_t *pChn = &g_ctx.channels[chnId];"
      ],
      [
        224,
        "    "
      ],
      [
        225,
        "    if (pChn->status == TACO_VENC_CHN_INVALID)"
      ],
      [
        226,
        "        return TACO_CODEC_NOT_EXIST;"
      ],
      [
        227,
        "    "
      ],
      [
        228,
        "    if (!pChn->encoder.initialized) {"
      ],
      [
        229,
        "        ENC_ERR(\"h264\", \"encoder not initialized, chn=%d\\n\", chnId);"
      ],
      [
        230,
        "        return TACO_CODEC_ERROR;"
      ],
      [
        231,
        "    }"
      ],
      [
        232,
        "    pChn->status = TACO_VENC_CHN_STARTED;"
      ],
      [
        233,
        "    return TACO_CODEC_OK;"
      ],
      [
        234,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:create_h264_encoder": {
    "fn": "create_h264_encoder",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 236,
    "endLine": 330,
    "sig": "static tacoEncRet create_h264_encoder(channel_t *pChn, uint32_t deviceId)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco_venc_api.c:taco_venc_create_chn() [&create_h264_encoder callback]"
    ],
    "callees": [
      "H264EncInit",
      "H264EncSetRateCtrl",
      "H264EncRelease",
      "H264EncSetCodingCtrl",
      "H264EncGetPreProcessing",
      "H264EncSetPreProcessing",
      "enc_log_ta_level",
      "ta_log_module_printf",
      "memset",
      "memcpy"
    ],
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
    ],
    "lines": [
      [
        236,
        "static tacoEncRet create_h264_encoder(channel_t *pChn, uint32_t deviceId)"
      ],
      [
        237,
        "{"
      ],
      [
        238,
        "    H264EncCodingCtrl codingCtrl;"
      ],
      [
        239,
        "    H264EncPreProcessingCfg preProc;"
      ],
      [
        240,
        "    H264EncRet h264Ret;"
      ],
      [
        241,
        "    H264EncInst inst;"
      ],
      [
        242,
        "    TacoVencParam *pAttr = &pChn->attr;"
      ],
      [
        243,
        ""
      ],
      [
        244,
        "    /* Preserve the original buffer mode; speed presets do not change RC/GOP. */"
      ],
      [
        245,
        "    pAttr->encConfig.viewMode = H264ENC_BASE_VIEW_DOUBLE_BUFFER;"
      ],
      [
        246,
        "    if (pAttr->encConfig.refFrameAmount > 1)"
      ],
      [
        247,
        "        pAttr->encConfig.viewMode = H264ENC_BASE_VIEW_MULTI_BUFFER;"
      ],
      [
        248,
        ""
      ],
      [
        249,
        "    h264Ret = H264EncInit(&pAttr->encConfig, &inst, deviceId);"
      ],
      [
        250,
        "    if (h264Ret != H264ENC_OK) {"
      ],
      [
        251,
        "        ENC_ERR(\"h264\", \"H264EncInit failed, chn=%d dev=%d ret=%d\\n\","
      ],
      [
        252,
        "               pChn->chnId, deviceId, h264Ret);"
      ],
      [
        253,
        "        return TACO_CODEC_ERROR;"
      ],
      [
        254,
        "    }"
      ],
      [
        255,
        "    "
      ],
      [
        256,
        "    pChn->encoder.inst = inst;"
      ],
      [
        257,
        "    pChn->encoder.deviceId = deviceId;"
      ],
      [
        258,
        "    "
      ],
      [
        259,
        "    h264Ret = H264EncSetRateCtrl(inst, &pAttr->rcConfig);"
      ],
      [
        260,
        "    if (h264Ret != H264ENC_OK) {"
      ],
      [
        261,
        "        ENC_ERR(\"h264\", \"H264EncSetRateCtrl failed, chn=%d ret=%d\\n\", pChn->chnId, h264Ret);"
      ],
      [
        262,
        "        H264EncRelease(inst);"
      ],
      [
        263,
        "        return TACO_CODEC_ERROR;"
      ],
      [
        264,
        "    }"
      ],
      [
        265,
        "    "
      ],
      [
        266,
        ""
      ],
      [
        267,
        "    memset(&codingCtrl, 0, sizeof(H264EncCodingCtrl));"
      ],
      [
        268,
        ""
      ],
      [
        269,
        "    codingCtrl.enableCabac = 1;"
      ],
      [
        270,
        "    codingCtrl.quarterPixelMv = 1;"
      ],
      [
        271,
        "    codingCtrl.videoFullRange = 1;"
      ],
      [
        272,
        "    codingCtrl.idrHeader = 1;"
      ],
      [
        273,
        ""
      ],
      [
        274,
        "    h264Ret = H264EncSetCodingCtrl(inst, &codingCtrl);"
      ],
      [
        275,
        "    if (h264Ret != H264ENC_OK) {"
      ],
      [
        276,
        "        ENC_ERR(\"h264\", \"H264EncSetCodingCtrl failed, chn=%d ret=%d\\n\", pChn->chnId, h264Ret);"
      ],
      [
        277,
        "        H264EncRelease(inst);"
      ],
      [
        278,
        "        return TACO_CODEC_ERROR;"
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
        "    /* Configure preprocessing - Get default, modify, then set */"
      ],
      [
        282,
        "    h264Ret = H264EncGetPreProcessing(inst, &preProc);"
      ],
      [
        283,
        "    if (h264Ret != H264ENC_OK) {"
      ],
      [
        284,
        "        ENC_ERR(\"h264\", \"H264EncGetPreProcessing failed, chn=%d ret=%d\\n\", pChn->chnId, h264Ret);"
      ],
      [
        285,
        "        H264EncRelease(inst);"
      ],
      [
        286,
        "        return TACO_CODEC_ERROR;"
      ],
      [
        287,
        "    }"
      ],
      [
        288,
        "    "
      ],
      [
        289,
        "    /* 输入格式和分辨率 */"
      ],
      [
        290,
        "    preProc.inputType = (TaEncFrameType) pAttr->pixFormat;"
      ],
      [
        291,
        "    if(pAttr->preProcessingCfg.origWidth == 0)"
      ],
      [
        292,
        "        preProc.origWidth = pAttr->encConfig.width;"
      ],
      [
        293,
        "    else"
      ],
      [
        294,
        "        preProc.origWidth = pAttr->preProcessingCfg.origWidth;"
      ],
      [
        295,
        ""
      ],
      [
        296,
        "    if(pAttr->preProcessingCfg.origHeight == 0)"
      ],
      [
        297,
        "        preProc.origHeight = pAttr->encConfig.height;"
      ],
      [
        298,
        "    else"
      ],
      [
        299,
        "        preProc.origHeight = pAttr->preProcessingCfg.origHeight;"
      ],
      [
        300,
        "    preProc.interlacedFrame = pAttr->preProcessingCfg.interlacedFrame;"
      ],
      [
        301,
        ""
      ],
      [
        302,
        "    /* 图像变换控制 */"
      ],
      [
        303,
        "    preProc.rotation = (H264EncPictureRotation)pAttr->preProcessingCfg.rotation;"
      ],
      [
        304,
        "    preProc.xOffset = pAttr->preProcessingCfg.xOffset;"
      ],
      [
        305,
        "    preProc.yOffset = pAttr->preProcessingCfg.yOffset;"
      ],
      [
        306,
        "     "
      ],
      [
        307,
        "    /* 缩放输出控制 */"
      ],
      [
        308,
        "    preProc.scaledOutput = pAttr->preProcessingCfg.scaledOutput;  /* 根据用户设置决定 */"
      ],
      [
        309,
        "    "
      ],
      [
        310,
        "    /* 视频稳定和处理特性 */"
      ],
      [
        311,
        "    preProc.videoStabilization = pAttr->preProcessingCfg.videoStabilization;"
      ],
      [
        312,
        "    "
      ],
      [
        313,
        "    /* 颜色转换设置 - 支持多种输入格式 */"
      ],
      [
        314,
        "    preProc.colorConversion.type = (H264EncColorConversionType)pAttr->preProcessingCfg.colorConversion.type;"
      ],
      [
        315,
        "    "
      ],
      [
        316,
        "    /* 用户自定义颜色转换系数 - 仅在需要时使用 */"
      ],
      [
        317,
        "    if (preProc.colorConversion.type == H264ENC_RGBTOYUV_USER_DEFINED)"
      ],
      [
        318,
        "        memcpy(&preProc.colorConversion, &pAttr->preProcessingCfg.colorConversion, sizeof(H264EncColorConversion));"
      ],
      [
        319,
        ""
      ],
      [
        320,
        "    h264Ret = H264EncSetPreProcessing(inst, &preProc);"
      ],
      [
        321,
        "    if (h264Ret != H264ENC_OK) {"
      ],
      [
        322,
        "        ENC_ERR(\"h264\", \"H264EncSetPreProcessing failed, chn=%d ret=%d\\n\", pChn->chnId, h264Ret);"
      ],
      [
        323,
        "        H264EncRelease(inst);"
      ],
      [
        324,
        "        return TACO_CODEC_ERROR;"
      ],
      [
        325,
        "    }"
      ],
      [
        326,
        "    "
      ],
      [
        327,
        "    pChn->encoder.initialized = 1;"
      ],
      [
        328,
        ""
      ],
      [
        329,
        "    return TACO_CODEC_OK;"
      ],
      [
        330,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:taco_venc_set_speed": {
    "fn": "taco_venc_set_speed",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 332,
    "endLine": 355,
    "sig": "tacoEncRet taco_venc_set_speed(TacoVencHandle handle, TacoEncSpeed speed)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:227 -> ta_venc_set_speed)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:230 -> ta_venc_set_speed)",
      "taco-common.c:ta_venc_set_speed() [&taco_venc_set_speed callback]"
    ],
    "callees": [
      "get_handle_from_ptr",
      "H264EncGetCodingCtrl",
      "H264EncSetCodingCtrl",
      "H264SpeedPresetTools"
    ],
    "params": [
      {
        "name": "handle",
        "type": "TacoVencHandle",
        "val": "live(handle)",
        "note": "C 原生签名形参: TacoVencHandle handle"
      },
      {
        "name": "speed",
        "type": "TacoEncSpeed",
        "val": "live(speed)",
        "note": "C 原生签名形参: TacoEncSpeed speed"
      }
    ],
    "lines": [
      [
        332,
        "tacoEncRet taco_venc_set_speed(TacoVencHandle handle, TacoEncSpeed speed)"
      ],
      [
        333,
        "{"
      ],
      [
        334,
        "    taco_venc_handle_t *h = get_handle_from_ptr(handle);"
      ],
      [
        335,
        "    H264EncCodingCtrl ctrl;"
      ],
      [
        336,
        "    if (!h || speed < TACO_ENC_SPEED_DEFAULT || speed > TACO_ENC_SPEED_FASTEST)"
      ],
      [
        337,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        338,
        "    channel_t *chn = &g_ctx.channels[h->channel_id];"
      ],
      [
        339,
        "    if (!chn->encoder.initialized || chn->encoder.streamStarted)"
      ],
      [
        340,
        "        return TACO_CODEC_INVALID_STATUS;"
      ],
      [
        341,
        "    h264Instance_s *inst = (h264Instance_s *)chn->encoder.inst;"
      ],
      [
        342,
        "    if (H264EncGetCodingCtrl(inst, &ctrl) != H264ENC_OK)"
      ],
      [
        343,
        "        return TACO_CODEC_ERROR;"
      ],
      [
        344,
        "    H264SpeedTools tools;"
      ],
      [
        345,
        "    if (H264SpeedPresetTools(speed, inst->seqParameterSet.levelIdc, &tools) != TACO_CODEC_OK)"
      ],
      [
        346,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        347,
        "    ctrl.enableCabac = tools.cabac;"
      ],
      [
        348,
        "    ctrl.quarterPixelMv = tools.qpel;"
      ],
      [
        349,
        "    ctrl.disableDeblockingFilter = tools.deblock_off;"
      ],
      [
        350,
        "    if (H264EncSetCodingCtrl(inst, &ctrl) != H264ENC_OK)"
      ],
      [
        351,
        "        return TACO_CODEC_ERROR;"
      ],
      [
        352,
        "    inst->asic.regs.splitMvMode = tools.split_mv;"
      ],
      [
        353,
        "    inst->asic.regs.h264Inter4x4Disabled = tools.inter4x4_off;"
      ],
      [
        354,
        "    return TACO_CODEC_OK;"
      ],
      [
        355,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:encode_h264_frame_direct": {
    "fn": "encode_h264_frame_direct",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 357,
    "endLine": 487,
    "sig": "static tacoEncRet encode_h264_frame_direct(channel_t *pChn, TacoVencFrame *pFrame)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_venc_api.c:taco_venc_encode() [&encode_h264_frame_direct callback]"
    ],
    "callees": [
      "dmabuf_init",
      "H264EncGetBitsPerPixel",
      "EWLMallocLinear",
      "H264EncStrmStart",
      "EWLFreeLinear",
      "H264EncStrmEncode",
      "record_frame_stats",
      "enc_log_ta_level",
      "ta_log_module_printf",
      "memset",
      "DmabufHeapGetPhysAddr",
      "memcpy"
    ],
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
    ],
    "lines": [
      [
        357,
        "static tacoEncRet encode_h264_frame_direct(channel_t *pChn, TacoVencFrame *pFrame)"
      ],
      [
        358,
        "{"
      ],
      [
        359,
        "    H264EncIn encIn;"
      ],
      [
        360,
        "    H264EncOut encOut;"
      ],
      [
        361,
        "    H264EncRet h264Ret;"
      ],
      [
        362,
        "    "
      ],
      [
        363,
        "    if (!pChn->encoder.initialized) {"
      ],
      [
        364,
        "        ENC_ERR(\"h264\", \"encoder not initialized, chn=%d\\n\", pChn->chnId);"
      ],
      [
        365,
        "        return TACO_CODEC_INVALID_STATUS;"
      ],
      [
        366,
        "    }"
      ],
      [
        367,
        ""
      ],
      [
        368,
        "    memset(&encIn, 0, sizeof(encIn));"
      ],
      [
        369,
        ""
      ],
      [
        370,
        "    if(pFrame->inputPoolBlkId == 0) "
      ],
      [
        371,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        372,
        ""
      ],
      [
        373,
        "    /* Initialize DMA-BUF if not done yet */"
      ],
      [
        374,
        "    if (dmabuf_init() != 0) {"
      ],
      [
        375,
        "        ENC_ERR(\"h264\", \"dmabuf init failed\\n\");"
      ],
      [
        376,
        "        return TACO_CODEC_ERROR;"
      ],
      [
        377,
        "    }"
      ],
      [
        378,
        ""
      ],
      [
        379,
        "    int dmabuf_fd = (int)pFrame->inputPoolBlkId;"
      ],
      [
        380,
        "    uint32_t w = (pFrame->width + 15) & (~0x0f);"
      ],
      [
        381,
        "    uint32_t buffer_size = w * pFrame->height *"
      ],
      [
        382,
        "        H264EncGetBitsPerPixel(pFrame->pixFormat) / 8;"
      ],
      [
        383,
        ""
      ],
      [
        384,
        "    /* A reused fd number may refer to a new DMA-BUF. Query every frame. */"
      ],
      [
        385,
        "    uint64_t paddr = 0, plen = 0;"
      ],
      [
        386,
        "    if (DmabufHeapGetPhysAddr(g_dmabuf_allocator, dmabuf_fd, &paddr, &plen) != 0 ||"
      ],
      [
        387,
        "        plen < buffer_size)"
      ],
      [
        388,
        "        return TACO_CODEC_ERROR;"
      ],
      [
        389,
        "    pChn->encoder.inputMem.phyAddress = paddr;"
      ],
      [
        390,
        "    pChn->encoder.inputMem.virtualAddress = NULL;"
      ],
      [
        391,
        "    pChn->encoder.inputMem.busAddress = (uint32_t)paddr;"
      ],
      [
        392,
        "    pChn->encoder.inputMem.size = buffer_size;"
      ],
      [
        393,
        "    pChn->encoder.inputMem.dmabuf_fd = -1;"
      ],
      [
        394,
        ""
      ],
      [
        395,
        "    encIn.busLuma = pChn->encoder.inputMem.busAddress;"
      ],
      [
        396,
        "    encIn.busChromaU = encIn.busLuma + (w * pFrame->height);"
      ],
      [
        397,
        "    encIn.busChromaV = encIn.busChromaU + (((w + 1) >> 1) * ((pFrame->height + 1) >> 1));"
      ],
      [
        398,
        "    "
      ],
      [
        399,
        "    /* 🔧 FIRST-TIME INITIALIZATION: Only run on first encoding call */"
      ],
      [
        400,
        "    if (!pChn->encoder.streamStarted) {"
      ],
      [
        401,
        "        /* Allocate output stream buffer */"
      ],
      [
        402,
        "        if (EWLMallocLinear(((h264Instance_s *)pChn->encoder.inst)->asic.ewl, buffer_size, &pChn->encoder.outputMem) != EWL_OK) {"
      ],
      [
        403,
        "            ENC_ERR(\"h264\", \"output alloc failed, chn=%d\\n\", pChn->chnId);"
      ],
      [
        404,
        "            return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        405,
        "        }"
      ],
      [
        406,
        "        ((h264Instance_s *)pChn->encoder.inst)->output_dmabuf_fd ="
      ],
      [
        407,
        "            pChn->encoder.outputMem.dmabuf_fd;"
      ],
      [
        408,
        "        "
      ],
      [
        409,
        "        /* Start H264 stream to get SPS/PPS headers */"
      ],
      [
        410,
        "        encIn.pOutBuf = (uint32_t*)pChn->encoder.outputMem.virtualAddress;"
      ],
      [
        411,
        "        encIn.busOutBuf = pChn->encoder.outputMem.busAddress;"
      ],
      [
        412,
        "        encIn.outBufSize = pChn->encoder.outputMem.size;"
      ],
      [
        413,
        "        "
      ],
      [
        414,
        "        h264Ret = H264EncStrmStart(pChn->encoder.inst, &encIn, &encOut);"
      ],
      [
        415,
        "        if (h264Ret != H264ENC_OK) {"
      ],
      [
        416,
        "            if (pChn->encoder.outputMem.virtualAddress)"
      ],
      [
        417,
        "                EWLFreeLinear(((h264Instance_s *)pChn->encoder.inst)->asic.ewl, &pChn->encoder.outputMem);"
      ],
      [
        418,
        ""
      ],
      [
        419,
        "            memset(&pChn->encoder.outputMem, 0, sizeof(pChn->encoder.outputMem));"
      ],
      [
        420,
        "            ENC_ERR(\"h264\", \"H264EncStrmStart failed, chn=%d ret=%d\\n\", pChn->chnId, h264Ret);"
      ],
      [
        421,
        "            return TACO_CODEC_ERROR;"
      ],
      [
        422,
        "        }"
      ],
      [
        423,
        "        "
      ],
      [
        424,
        "        /* Save SPS/PPS headers */"
      ],
      [
        425,
        "        if (encOut.streamSize > 0 && encOut.streamSize <= sizeof(pChn->streamHeaders)) {"
      ],
      [
        426,
        "            memcpy(pChn->streamHeaders, pChn->encoder.outputMem.virtualAddress, encOut.streamSize);"
      ],
      [
        427,
        "            pChn->streamHeadersSize = encOut.streamSize;"
      ],
      [
        428,
        "        }"
      ],
      [
        429,
        "        "
      ],
      [
        430,
        "        /* Mark encoder as stream started */"
      ],
      [
        431,
        "        pChn->encoder.streamStarted = 1;"
      ],
      [
        432,
        "    }"
      ],
      [
        433,
        "    "
      ],
      [
        434,
        "    /* 🔧 REGULAR ENCODING: Set up encIn for actual frame encoding */"
      ],
      [
        435,
        "    encIn.pOutBuf = (uint32_t*)pChn->encoder.outputMem.virtualAddress;"
      ],
      [
        436,
        "    encIn.busOutBuf = pChn->encoder.outputMem.busAddress;"
      ],
      [
        437,
        "    encIn.outBufSize = pChn->encoder.outputMem.size;"
      ],
      [
        438,
        ""
      ],
      [
        439,
        "    "
      ],
      [
        440,
        "    if (pChn->frameCount == 0 || "
      ],
      [
        441,
        "        (pChn->attr.rcConfig.gopLen != 0 && pChn->intraPeriodCnt >= pChn->attr.rcConfig.gopLen) || pFrame->forceIdr) {"
      ],
      [
        442,
        "        encIn.codingType = H264ENC_INTRA_FRAME;"
      ],
      [
        443,
        "        pChn->intraPeriodCnt = 0;"
      ],
      [
        444,
        "    } else if (pChn->attr.rcConfig.longTermPicRate > 0 && "
      ],
      [
        445,
        "               (pChn->frameCount % pChn->attr.rcConfig.longTermPicRate) == 0 && "
      ],
      [
        446,
        "               pChn->intraPeriodCnt > 0)"
      ],
      [
        447,
        "        encIn.codingType = H264ENC_NONIDR_INTRA_FRAME; "
      ],
      [
        448,
        "    else "
      ],
      [
        449,
        "        encIn.codingType = H264ENC_PREDICTED_FRAME; "
      ],
      [
        450,
        "    "
      ],
      [
        451,
        "    /* This applies for PREDICTED frames only. By default always predict"
      ],
      [
        452,
        "     * from all available frames and refresh last frame */"
      ],
      [
        453,
        "    encIn.ipf = H264ENC_REFERENCE_AND_REFRESH;"
      ],
      [
        454,
        "    encIn.ltrf = H264ENC_REFERENCE;"
      ],
      [
        455,
        ""
      ],
      [
        456,
        "    /* Update frame counters */"
      ],
      [
        457,
        "    pChn->frameCount++;"
      ],
      [
        458,
        "    pChn->intraPeriodCnt++;"
      ],
      [
        459,
        ""
      ],
      [
        460,
        "    encIn.timeIncrement = pChn->attr.encConfig.frameRateDenom;"
      ],
      [
        461,
        "    "
      ],
      [
        462,
        "    DmabufHeapCpuSyncEnd(g_dmabuf_allocator, (unsigned int)dmabuf_fd, kSyncWrite);"
      ],
      [
        463,
        "    h264Ret = H264EncStrmEncode(pChn->encoder.inst, &encIn, &encOut, NULL, NULL);"
      ],
      [
        464,
        "    "
      ],
      [
        465,
        "    /* Handle encoding result */"
      ],
      [
        466,
        "    if (h264Ret == H264ENC_FRAME_READY) {"
      ],
      [
        467,
        "        pChn->framesEncoded++;"
      ],
      [
        468,
        "        record_frame_stats();"
      ],
      [
        469,
        ""
      ],
      [
        470,
        "        /* FRAME_READY with streamSize=0 is a successful picture skip. */"
      ],
      [
        471,
        "        pChn->encoder.lastStreamSize = encOut.streamSize;"
      ],
      [
        472,
        "        pChn->encoder.lastStreamSkipped = (encOut.streamSize == 0);"
      ],
      [
        473,
        "        pChn->encoder.lastStreamType = (encOut.codingType == H264ENC_INTRA_FRAME) ? TACO_VENC_IDR_FRAME : TACO_VENC_P_FRAME;"
      ],
      [
        474,
        "        "
      ],
      [
        475,
        "        /* Calculate correct PTS based on frame rate and frame count */"
      ],
      [
        476,
        "        /* PTS = frame_index * 90000 * frameRateDenom / frameRateNum */"
      ],
      [
        477,
        "        /* Use integer arithmetic to avoid floating point precision issues */"
      ],
      [
        478,
        "        pChn->encoder.lastStreamPts = (pChn->framesEncoded - 1) * (90000 / pChn->attr.encConfig.frameRateNum);"
      ],
      [
        479,
        "        "
      ],
      [
        480,
        "        return TACO_CODEC_OK;"
      ],
      [
        481,
        ""
      ],
      [
        482,
        "    }"
      ],
      [
        483,
        ""
      ],
      [
        484,
        "    ENC_ERR(\"h264\", \"H264EncStrmEncode failed, chn=%d ret=%d\\n\","
      ],
      [
        485,
        "            pChn->chnId, h264Ret);"
      ],
      [
        486,
        "    return TACO_CODEC_ERROR;"
      ],
      [
        487,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:venc_h264_get_fps": {
    "fn": "venc_h264_get_fps",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 489,
    "endLine": 516,
    "sig": "static int venc_h264_get_fps(char *buf, int size)",
    "originKind": "internal_only",
    "callers": [
      "UMAP_ATTR(venc, \"h264/frame_rate\", venc_h264_get_fps) (L518)"
    ],
    "callees": [
      "clock_gettime",
      "pthread_mutex_lock",
      "pthread_mutex_unlock",
      "snprintf"
    ],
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
    ],
    "lines": [
      [
        489,
        "static int venc_h264_get_fps(char *buf, int size)"
      ],
      [
        490,
        "{"
      ],
      [
        491,
        "    struct timespec current_time;"
      ],
      [
        492,
        "    clock_gettime(CLOCK_MONOTONIC, &current_time);"
      ],
      [
        493,
        "    double real_fps = 0.0;"
      ],
      [
        494,
        "    struct timespec start_time_copy;"
      ],
      [
        495,
        "    int time_initialized_copy;"
      ],
      [
        496,
        "    uint32_t total_frames_copy;"
      ],
      [
        497,
        "    "
      ],
      [
        498,
        "    pthread_mutex_lock(&g_h264_stats.mutex);"
      ],
      [
        499,
        "    time_initialized_copy = g_h264_stats.time_initialized;"
      ],
      [
        500,
        "    total_frames_copy = g_h264_stats.total_frames;"
      ],
      [
        501,
        "    if (time_initialized_copy)"
      ],
      [
        502,
        "        start_time_copy = g_h264_stats.start_time;"
      ],
      [
        503,
        ""
      ],
      [
        504,
        "    pthread_mutex_unlock(&g_h264_stats.mutex);"
      ],
      [
        505,
        "    "
      ],
      [
        506,
        "    if (!time_initialized_copy || total_frames_copy == 0) {"
      ],
      [
        507,
        "        return -ENODATA;"
      ],
      [
        508,
        "    }"
      ],
      [
        509,
        "    "
      ],
      [
        510,
        "    double elapsed_seconds = (current_time.tv_sec - start_time_copy.tv_sec) +"
      ],
      [
        511,
        "                            (current_time.tv_nsec - start_time_copy.tv_nsec) / 1000000000.0;"
      ],
      [
        512,
        "    if (elapsed_seconds > 0) {"
      ],
      [
        513,
        "        real_fps = total_frames_copy / elapsed_seconds;"
      ],
      [
        514,
        "    }"
      ],
      [
        515,
        "    return snprintf(buf, size, \"%.2f\", real_fps);"
      ],
      [
        516,
        "}"
      ]
    ],
    "origin": {
      "kind": "internal_only",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "libumap用户态属性回调\n(UMAP_ATTR)",
      "summary": "通过 UMAP_ATTR(venc, \".../frame_rate\", fn) 注册回调指针；仅当内核 umap 通过 netlink/syscall 向当前进程索取 stats 时被 libumap 工作线程回调",
      "triggerSteps": [
        {
          "lbl": "U_CB0: UMAP_ATTR 宏注册(.ctors)",
          "depth": 0,
          "loc": "taco_venc_api.c:518 · taco_jenc_interface.c:362",
          "desc": "声明暴露给 /proc/umap/venc 的进程内帧率格式化函数。"
        },
        {
          "lbl": "U_CB1: libumap 内部worker回调",
          "depth": 1,
          "loc": "packages/libenc24/linux_reference/Makefile:249 (-lumap)",
          "desc": "无上层业务 App 显式调用点，仅 libumap 按回调指针触发。"
        }
      ],
      "libs": [],
      "targetLabel": "libumap worker 内部回调 (0 App 显式调用)"
    }
  },
  "taco_venc_api_c:record_frame_stats": {
    "fn": "record_frame_stats",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 520,
    "endLine": 529,
    "sig": "static void record_frame_stats(void)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_venc_api.c:encode_h264_frame_direct() [&record_frame_stats callback]"
    ],
    "callees": [
      "pthread_mutex_lock",
      "clock_gettime",
      "pthread_mutex_unlock"
    ],
    "params": [],
    "lines": [
      [
        520,
        "static void record_frame_stats(void)"
      ],
      [
        521,
        "{"
      ],
      [
        522,
        "    pthread_mutex_lock(&g_h264_stats.mutex);"
      ],
      [
        523,
        "    if (!g_h264_stats.time_initialized) {"
      ],
      [
        524,
        "        clock_gettime(CLOCK_MONOTONIC, &g_h264_stats.start_time);"
      ],
      [
        525,
        "        g_h264_stats.time_initialized = 1;"
      ],
      [
        526,
        "    }"
      ],
      [
        527,
        "    g_h264_stats.total_frames++;"
      ],
      [
        528,
        "    pthread_mutex_unlock(&g_h264_stats.mutex);"
      ],
      [
        529,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:taco_venc_create": {
    "fn": "taco_venc_create",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 531,
    "endLine": 610,
    "sig": "tacoEncRet taco_venc_create(TacoVencHandle *pHandle, TacoVencParam encParam)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-common.c:create_h264_encoder() [&taco_venc_create callback]"
    ],
    "callees": [
      "allocate_channel",
      "taco_venc_create_chn",
      "free_channel",
      "taco_venc_start_recv_frame",
      "taco_venc_destroy_chn",
      "pthread_mutex_lock",
      "memset",
      "pthread_mutex_unlock",
      "memcpy",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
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
    ],
    "lines": [
      [
        531,
        "tacoEncRet taco_venc_create(TacoVencHandle *pHandle, TacoVencParam encParam)"
      ],
      [
        532,
        "{"
      ],
      [
        533,
        "    tacoEncRet ret;"
      ],
      [
        534,
        "    TacoVencParam attr;"
      ],
      [
        535,
        "    uint32_t channel_id;"
      ],
      [
        536,
        "    taco_venc_handle_t* handle;"
      ],
      [
        537,
        ""
      ],
      [
        538,
        "    if (!pHandle)"
      ],
      [
        539,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        540,
        ""
      ],
      [
        541,
        "    *pHandle = NULL;"
      ],
      [
        542,
        "    pthread_mutex_lock(&g_lifecycle_mutex);"
      ],
      [
        543,
        "    "
      ],
      [
        544,
        "    if (__atomic_load_n(&g_module_initialized, __ATOMIC_ACQUIRE) == 0) {"
      ],
      [
        545,
        "        pthread_mutex_lock(&g_module_mutex);"
      ],
      [
        546,
        ""
      ],
      [
        547,
        "        if (g_ctx.moduleState != TACO_VENC_MODULE_INITIALIZED) {"
      ],
      [
        548,
        "            memset(&g_ctx, 0, sizeof(g_ctx));"
      ],
      [
        549,
        "            for (uint32_t i = 0; i < MAX_HW_ENCODERS; i++) {"
      ],
      [
        550,
        "                g_ctx.devices[i].deviceId = i;"
      ],
      [
        551,
        "                g_ctx.devices[i].channelCount = 0;"
      ],
      [
        552,
        "            }"
      ],
      [
        553,
        "            for (uint32_t i = 0; i < MAX_CHANNELS; i++) {"
      ],
      [
        554,
        "                channel_t *pChn = &g_ctx.channels[i];"
      ],
      [
        555,
        "                pChn->chnId = i;"
      ],
      [
        556,
        "                pChn->status = TACO_VENC_CHN_INVALID;"
      ],
      [
        557,
        "            }"
      ],
      [
        558,
        "            g_ctx.moduleState = TACO_VENC_MODULE_INITIALIZED;"
      ],
      [
        559,
        "        }"
      ],
      [
        560,
        "        pthread_mutex_unlock(&g_module_mutex);"
      ],
      [
        561,
        "        __atomic_store_n(&g_module_initialized, 1, __ATOMIC_RELEASE);"
      ],
      [
        562,
        "    }"
      ],
      [
        563,
        "    "
      ],
      [
        564,
        "    channel_id = allocate_channel();"
      ],
      [
        565,
        "    if (channel_id >= MAX_CHANNELS) {"
      ],
      [
        566,
        "        pthread_mutex_unlock(&g_lifecycle_mutex);"
      ],
      [
        567,
        "        return TACO_CODEC_BUSY;"
      ],
      [
        568,
        "    }"
      ],
      [
        569,
        "    "
      ],
      [
        570,
        "    handle = &g_handles[channel_id];"
      ],
      [
        571,
        "    handle->channel_id = channel_id;"
      ],
      [
        572,
        "    handle->in_use = 1;"
      ],
      [
        573,
        "    "
      ],
      [
        574,
        "    memset(&attr, 0, sizeof(attr));"
      ],
      [
        575,
        ""
      ],
      [
        576,
        "    /* Set default encConfig parameters*/"
      ],
      [
        577,
        "    memcpy(&attr.encConfig, &encParam.encConfig, sizeof(encParam.encConfig));"
      ],
      [
        578,
        ""
      ],
      [
        579,
        "    /* Set default rate control parameters */"
      ],
      [
        580,
        "    memcpy(&attr.rcConfig, &encParam.rcConfig, sizeof(H264EncRateCtrl));"
      ],
      [
        581,
        ""
      ],
      [
        582,
        "    /* Set pre-processing configuration */"
      ],
      [
        583,
        "    memcpy(&attr.preProcessingCfg, &encParam.preProcessingCfg, sizeof(H264EncPreProcessingCfg));"
      ],
      [
        584,
        ""
      ],
      [
        585,
        "    attr.pixFormat = encParam.pixFormat;"
      ],
      [
        586,
        ""
      ],
      [
        587,
        "    /* Create channel using direct API call */"
      ],
      [
        588,
        "    ret = taco_venc_create_chn(channel_id, &attr);"
      ],
      [
        589,
        "    if (ret != TACO_CODEC_OK) {"
      ],
      [
        590,
        "        ENC_ERR(\"h264\", \"create channel failed, chn=%d ret=%d\\n\", channel_id, ret);"
      ],
      [
        591,
        "        free_channel(channel_id);"
      ],
      [
        592,
        "        pthread_mutex_unlock(&g_lifecycle_mutex);"
      ],
      [
        593,
        "        return ret;"
      ],
      [
        594,
        "    }"
      ],
      [
        595,
        "    "
      ],
      [
        596,
        "    /* Auto-start the channel using direct API call */"
      ],
      [
        597,
        "    ret = taco_venc_start_recv_frame(channel_id);"
      ],
      [
        598,
        "    if (ret != TACO_CODEC_OK) {"
      ],
      [
        599,
        "        ENC_ERR(\"h264\", \"start channel failed, chn=%d ret=%d\\n\", channel_id, ret);"
      ],
      [
        600,
        "        taco_venc_destroy_chn(channel_id);"
      ],
      [
        601,
        "        free_channel(channel_id);"
      ],
      [
        602,
        "        pthread_mutex_unlock(&g_lifecycle_mutex);"
      ],
      [
        603,
        "        return ret;"
      ],
      [
        604,
        "    }"
      ],
      [
        605,
        "    "
      ],
      [
        606,
        "    *pHandle = (TacoVencHandle)handle;"
      ],
      [
        607,
        "    pthread_mutex_unlock(&g_lifecycle_mutex);"
      ],
      [
        608,
        "    "
      ],
      [
        609,
        "    return TACO_CODEC_OK;"
      ],
      [
        610,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:taco_venc_encode": {
    "fn": "taco_venc_encode",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 612,
    "endLine": 627,
    "sig": "tacoEncRet taco_venc_encode(TacoVencHandle handle, TacoVencFrame *frame_data, uint32_t timeout_ms)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco-common.c:ta_venc_encode() [&taco_venc_encode callback]"
    ],
    "callees": [
      "get_handle_from_ptr",
      "is_module_ready",
      "encode_h264_frame_direct"
    ],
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
    ],
    "lines": [
      [
        612,
        "tacoEncRet taco_venc_encode(TacoVencHandle handle, TacoVencFrame *frame_data, uint32_t timeout_ms)"
      ],
      [
        613,
        "{"
      ],
      [
        614,
        "    taco_venc_handle_t* h = get_handle_from_ptr(handle);"
      ],
      [
        615,
        "    if (!h || !frame_data)"
      ],
      [
        616,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        617,
        "    "
      ],
      [
        618,
        "    uint32_t chnId = h->channel_id;"
      ],
      [
        619,
        "    if (chnId >= MAX_CHANNELS || !is_module_ready())"
      ],
      [
        620,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        621,
        "    "
      ],
      [
        622,
        "    channel_t *pChn = &g_ctx.channels[chnId];"
      ],
      [
        623,
        "    if (pChn->status != TACO_VENC_CHN_STARTED)"
      ],
      [
        624,
        "        return TACO_CODEC_NOT_PERM;"
      ],
      [
        625,
        "    "
      ],
      [
        626,
        "    return encode_h264_frame_direct(pChn, frame_data);"
      ],
      [
        627,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:taco_venc_get_encoded_stream": {
    "fn": "taco_venc_get_encoded_stream",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 629,
    "endLine": 683,
    "sig": "tacoEncRet taco_venc_get_encoded_stream(TacoVencHandle handle, TacoVencStream *stream_data, uint32_t timeout_ms)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:404 -> ta_venc_get_stream)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:298 -> ta_venc_get_stream)",
      "taco-common.c:ta_venc_get_stream() [&taco_venc_get_encoded_stream callback]"
    ],
    "callees": [
      "get_handle_from_ptr",
      "EWLDCacheRangeRefresh",
      "memmove",
      "memcpy"
    ],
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
    ],
    "lines": [
      [
        629,
        "tacoEncRet taco_venc_get_encoded_stream(TacoVencHandle handle, TacoVencStream *stream_data, uint32_t timeout_ms)"
      ],
      [
        630,
        "{"
      ],
      [
        631,
        "    taco_venc_handle_t* h = get_handle_from_ptr(handle);"
      ],
      [
        632,
        "    if (!h || !stream_data)"
      ],
      [
        633,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        634,
        "    "
      ],
      [
        635,
        "    uint32_t chnId = h->channel_id;"
      ],
      [
        636,
        "    "
      ],
      [
        637,
        "    /* Embedded logic from taco_venc_get_stream */"
      ],
      [
        638,
        "    if (g_ctx.moduleState != TACO_VENC_MODULE_INITIALIZED || chnId >= MAX_CHANNELS || !stream_data) {"
      ],
      [
        639,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        640,
        "    }"
      ],
      [
        641,
        "    "
      ],
      [
        642,
        "    channel_t *pChn = &g_ctx.channels[chnId];"
      ],
      [
        643,
        "    "
      ],
      [
        644,
        "    if (pChn->status != TACO_VENC_CHN_STARTED)"
      ],
      [
        645,
        "        return TACO_CODEC_ERROR;"
      ],
      [
        646,
        "    "
      ],
      [
        647,
        "    if (pChn->encoder.lastStreamSize == 0) {"
      ],
      [
        648,
        "        if (pChn->encoder.lastStreamSkipped) {"
      ],
      [
        649,
        "            pChn->encoder.lastStreamSkipped = 0;"
      ],
      [
        650,
        "            return TACO_CODEC_STREAM_EMPTY;"
      ],
      [
        651,
        "        }"
      ],
      [
        652,
        "        return TACO_CODEC_TIMEOUT;"
      ],
      [
        653,
        "    }"
      ],
      [
        654,
        "    "
      ],
      [
        655,
        "    EWLDCacheRangeRefresh(((const h264Instance_s *)pChn->encoder.inst)->asic.ewl,"
      ],
      [
        656,
        "                           &pChn->encoder.outputMem);"
      ],
      [
        657,
        "    "
      ],
      [
        658,
        "    stream_data->pVirAddr = (uint8_t*)pChn->encoder.outputMem.virtualAddress;"
      ],
      [
        659,
        "    stream_data->paddr = pChn->encoder.outputMem.phyAddress;"
      ],
      [
        660,
        "    stream_data->len = pChn->encoder.lastStreamSize;"
      ],
      [
        661,
        "    stream_data->pts = pChn->encoder.lastStreamPts;"
      ],
      [
        662,
        "    stream_data->picType = pChn->encoder.lastStreamType;"
      ],
      [
        663,
        "    stream_data->isKeyFrame = (pChn->encoder.lastStreamType == TACO_VENC_IDR_FRAME);"
      ],
      [
        664,
        "    stream_data->sequence = pChn->framesEncoded;"
      ],
      [
        665,
        "    stream_data->_internal_needFree = 0;"
      ],
      [
        666,
        ""
      ],
      [
        667,
        "    if (stream_data->isKeyFrame && pChn->streamHeadersSize > 0) {"
      ],
      [
        668,
        "        memmove(stream_data->pVirAddr + pChn->streamHeadersSize, "
      ],
      [
        669,
        "                stream_data->pVirAddr, "
      ],
      [
        670,
        "                stream_data->len);"
      ],
      [
        671,
        "        "
      ],
      [
        672,
        "        memcpy(stream_data->pVirAddr, "
      ],
      [
        673,
        "               pChn->streamHeaders, "
      ],
      [
        674,
        "               pChn->streamHeadersSize);"
      ],
      [
        675,
        "        "
      ],
      [
        676,
        "        stream_data->len += pChn->streamHeadersSize;"
      ],
      [
        677,
        "    }"
      ],
      [
        678,
        "    "
      ],
      [
        679,
        "    pChn->encoder.lastStreamSize = 0;"
      ],
      [
        680,
        "    pChn->encoder.lastStreamSkipped = 0;"
      ],
      [
        681,
        "    "
      ],
      [
        682,
        "    return TACO_CODEC_OK;"
      ],
      [
        683,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:taco_venc_destroy": {
    "fn": "taco_venc_destroy",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 685,
    "endLine": 707,
    "sig": "tacoEncRet taco_venc_destroy(TacoVencHandle handle)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:415 -> ta_venc_destroy)",
      "taco-common.c:ta_venc_destroy() [&taco_venc_destroy callback]"
    ],
    "callees": [
      "get_handle_from_ptr",
      "taco_venc_destroy_chn",
      "free_channel",
      "pthread_mutex_lock",
      "pthread_mutex_unlock",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
    "params": [
      {
        "name": "handle",
        "type": "TacoVencHandle",
        "val": "live(handle)",
        "note": "C 原生签名形参: TacoVencHandle handle"
      }
    ],
    "lines": [
      [
        685,
        "tacoEncRet taco_venc_destroy(TacoVencHandle handle)"
      ],
      [
        686,
        "{"
      ],
      [
        687,
        "    pthread_mutex_lock(&g_lifecycle_mutex);"
      ],
      [
        688,
        "    taco_venc_handle_t* h = get_handle_from_ptr(handle);"
      ],
      [
        689,
        "    if (!h) {"
      ],
      [
        690,
        "        pthread_mutex_unlock(&g_lifecycle_mutex);"
      ],
      [
        691,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        692,
        "    }"
      ],
      [
        693,
        ""
      ],
      [
        694,
        "    uint32_t channel_id = h->channel_id;"
      ],
      [
        695,
        "    "
      ],
      [
        696,
        "    /* Destroy the channel using direct API call */"
      ],
      [
        697,
        "    tacoEncRet ret = taco_venc_destroy_chn(channel_id);"
      ],
      [
        698,
        "    if (ret != TACO_CODEC_OK) {"
      ],
      [
        699,
        "        ENC_ERR(\"h264\", \"destroy channel failed, chn=%d ret=%d\\n\", channel_id, ret);"
      ],
      [
        700,
        "    } else {"
      ],
      [
        701,
        "        free_channel(channel_id);"
      ],
      [
        702,
        "    }"
      ],
      [
        703,
        ""
      ],
      [
        704,
        "    pthread_mutex_unlock(&g_lifecycle_mutex);"
      ],
      [
        705,
        ""
      ],
      [
        706,
        "    return ret;"
      ],
      [
        707,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:taco_venc_release_stream_data": {
    "fn": "taco_venc_release_stream_data",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 709,
    "endLine": 719,
    "sig": "tacoEncRet taco_venc_release_stream_data(TacoVencHandle handle, TacoVencStream *stream_data)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:431 -> ta_venc_release_stream)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:447 -> ta_venc_release_stream)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:325 -> ta_venc_release_stream)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:338 -> ta_venc_release_stream)",
      "taco-common.c:ta_venc_release_stream() [&taco_venc_release_stream_data callback]"
    ],
    "callees": [
      "get_handle_from_ptr"
    ],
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
      }
    ],
    "lines": [
      [
        709,
        "tacoEncRet taco_venc_release_stream_data(TacoVencHandle handle, TacoVencStream *stream_data)"
      ],
      [
        710,
        "{"
      ],
      [
        711,
        "    taco_venc_handle_t* h = get_handle_from_ptr(handle);"
      ],
      [
        712,
        "    if (!h || !stream_data)"
      ],
      [
        713,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        714,
        ""
      ],
      [
        715,
        "    stream_data->_internal_needFree = 0;  /* Mark as released */"
      ],
      [
        716,
        "    stream_data->len = 0;                 /* Clear length to indicate buffer is no longer valid */"
      ],
      [
        717,
        "    "
      ],
      [
        718,
        "    return TACO_CODEC_OK;"
      ],
      [
        719,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:allocate_channel": {
    "fn": "allocate_channel",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 721,
    "endLine": 733,
    "sig": "static uint32_t allocate_channel(void)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco_venc_api.c:taco_venc_create() [&allocate_channel callback]"
    ],
    "callees": [],
    "params": [],
    "lines": [
      [
        721,
        "static uint32_t allocate_channel(void)"
      ],
      [
        722,
        "{"
      ],
      [
        723,
        "    for (uint32_t i = 0; i < MAX_CHANNELS; i++) {"
      ],
      [
        724,
        "        if (!g_channel_allocated[i]) {"
      ],
      [
        725,
        "            g_channel_allocated[i] = 1;"
      ],
      [
        726,
        "            g_handles[i].in_use = 1;"
      ],
      [
        727,
        "            g_handles[i].channel_id = i;  /* Ensure channel_id is set correctly */"
      ],
      [
        728,
        "            return i;"
      ],
      [
        729,
        "        }"
      ],
      [
        730,
        "    }"
      ],
      [
        731,
        "    "
      ],
      [
        732,
        "    return MAX_CHANNELS;  /* No available channel */"
      ],
      [
        733,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:free_channel": {
    "fn": "free_channel",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 735,
    "endLine": 742,
    "sig": "static void free_channel(uint32_t channel_id)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:415 -> ta_venc_destroy)",
      "taco_venc_api.c:taco_venc_create() [&free_channel callback]",
      "taco_venc_api.c:taco_venc_destroy() [&free_channel callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "channel_id",
        "type": "uint32_t",
        "val": "live(channel_id)",
        "note": "C 原生签名形参: uint32_t channel_id"
      }
    ],
    "lines": [
      [
        735,
        "static void free_channel(uint32_t channel_id)"
      ],
      [
        736,
        "{"
      ],
      [
        737,
        "    if (channel_id >= MAX_CHANNELS) return;"
      ],
      [
        738,
        "    "
      ],
      [
        739,
        "    g_channel_allocated[channel_id] = 0;"
      ],
      [
        740,
        "    g_handles[channel_id].in_use = 0;"
      ],
      [
        741,
        "    g_handles[channel_id].channel_id = MAX_CHANNELS;  /* Reset channel_id to invalid value */"
      ],
      [
        742,
        "}"
      ]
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
    }
  },
  "taco_venc_api_c:get_handle_from_ptr": {
    "fn": "get_handle_from_ptr",
    "file": "source/h264/taco_venc_api.c",
    "isKernel": false,
    "line": 744,
    "endLine": 755,
    "sig": "static taco_venc_handle_t* get_handle_from_ptr(TacoVencHandle handle)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:227 -> ta_venc_set_speed)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:230 -> ta_venc_set_speed)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:404 -> ta_venc_get_stream)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:431 -> ta_venc_release_stream)",
      "taco_venc_api.c:taco_venc_set_speed() [&get_handle_from_ptr callback]",
      "taco_venc_api.c:taco_venc_encode() [&get_handle_from_ptr callback]",
      "taco_venc_api.c:taco_venc_get_encoded_stream() [&get_handle_from_ptr callback]",
      "taco_venc_api.c:taco_venc_destroy() [&get_handle_from_ptr callback]",
      "taco_venc_api.c:taco_venc_release_stream_data() [&get_handle_from_ptr callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "handle",
        "type": "TacoVencHandle",
        "val": "live(handle)",
        "note": "C 原生签名形参: TacoVencHandle handle"
      }
    ],
    "lines": [
      [
        744,
        "static taco_venc_handle_t* get_handle_from_ptr(TacoVencHandle handle)"
      ],
      [
        745,
        "{"
      ],
      [
        746,
        "    if (!handle) return NULL;"
      ],
      [
        747,
        "    "
      ],
      [
        748,
        "    taco_venc_handle_t* h = (taco_venc_handle_t*)handle;"
      ],
      [
        749,
        "    "
      ],
      [
        750,
        "    /* Check if handle is within valid range and in use */"
      ],
      [
        751,
        "    if (h >= g_handles && h < &g_handles[MAX_CHANNELS] && h->in_use)"
      ],
      [
        752,
        "        return h;"
      ],
      [
        753,
        "    "
      ],
      [
        754,
        "    return NULL;"
      ],
      [
        755,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:parse_config_int": {
    "fn": "parse_config_int",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 114,
    "endLine": 134,
    "sig": "static int parse_config_int(FILE *fp, const char *key, long *out)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco_jenc_interface.c:load_enc_pool_config() [&parse_config_int callback]"
    ],
    "callees": [
      "strlen",
      "rewind",
      "fgets",
      "strncmp",
      "strtol"
    ],
    "params": [
      {
        "name": "fp",
        "type": "FILE *",
        "val": "live(fp)",
        "note": "C 原生签名形参: FILE *fp"
      },
      {
        "name": "key",
        "type": "const char *",
        "val": "live(key)",
        "note": "C 原生签名形参: const char *key"
      },
      {
        "name": "out",
        "type": "long *",
        "val": "live(out)",
        "note": "C 原生签名形参: long *out"
      }
    ],
    "lines": [
      [
        114,
        "static int parse_config_int(FILE *fp, const char *key, long *out) {"
      ],
      [
        115,
        "    char line[256];"
      ],
      [
        116,
        "    size_t key_len = strlen(key);"
      ],
      [
        117,
        "    rewind(fp);"
      ],
      [
        118,
        "    while (fgets(line, sizeof(line), fp)) {"
      ],
      [
        119,
        "        char *p = line;"
      ],
      [
        120,
        "        while (*p == ' ' || *p == '\\t') p++;"
      ],
      [
        121,
        "        if (*p == '#' || *p == '[' || *p == '\\n' || *p == '\\0')"
      ],
      [
        122,
        "            continue;"
      ],
      [
        123,
        "        if (strncmp(p, key, key_len) == 0 && p[key_len] == '=') {"
      ],
      [
        124,
        "            char *val_str = p + key_len + 1;"
      ],
      [
        125,
        "            char *end = NULL;"
      ],
      [
        126,
        "            long val = strtol(val_str, &end, 0);"
      ],
      [
        127,
        "            if (end != val_str && (*end == '\\n' || *end == '\\0' || *end == '\\r' || *end == ' ')) {"
      ],
      [
        128,
        "                *out = val;"
      ],
      [
        129,
        "                return 1;"
      ],
      [
        130,
        "            }"
      ],
      [
        131,
        "        }"
      ],
      [
        132,
        "    }"
      ],
      [
        133,
        "    return 0;"
      ],
      [
        134,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:load_enc_pool_config": {
    "fn": "load_enc_pool_config",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 136,
    "endLine": 162,
    "sig": "static void load_enc_pool_config(void)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco_jenc_interface.c:jpeg_pool_init() [&load_enc_pool_config callback]"
    ],
    "callees": [
      "parse_config_int",
      "fopen",
      "enc_log_ta_level",
      "ta_log_module_printf",
      "fclose"
    ],
    "params": [],
    "lines": [
      [
        136,
        "static void load_enc_pool_config(void) {"
      ],
      [
        137,
        "    FILE *fp = fopen(ENC_CONFIG_PATH, \"r\");"
      ],
      [
        138,
        "    if (!fp)"
      ],
      [
        139,
        "        return;"
      ],
      [
        140,
        ""
      ],
      [
        141,
        "    long val;"
      ],
      [
        142,
        ""
      ],
      [
        143,
        "    if (parse_config_int(fp, \"enc_prealloc_pool_block_size\", &val)) {"
      ],
      [
        144,
        "        if (val >= PREALLOCATED_SIZE_MIN && val <= PREALLOCATED_SIZE_MAX) {"
      ],
      [
        145,
        "            g_pool_block_size = (size_t)val;"
      ],
      [
        146,
        "        } else {"
      ],
      [
        147,
        "            ENC_WARN(\"jpeg\", \"pool block_size out of range, val=%ld min=%d max=%d\\n\","
      ],
      [
        148,
        "                   val, PREALLOCATED_SIZE_MIN, PREALLOCATED_SIZE_MAX);"
      ],
      [
        149,
        "        }"
      ],
      [
        150,
        "    }"
      ],
      [
        151,
        ""
      ],
      [
        152,
        "    if (parse_config_int(fp, \"enc_prealloc_pool_block_count\", &val)) {"
      ],
      [
        153,
        "        if (val >= PREALLOCATED_NUM_MIN && val <= PREALLOCATED_NUM_MAX) {"
      ],
      [
        154,
        "            g_pool_block_count = (int)val;"
      ],
      [
        155,
        "        } else {"
      ],
      [
        156,
        "            ENC_WARN(\"jpeg\", \"pool block_count out of range, val=%ld min=%d max=%d\\n\","
      ],
      [
        157,
        "                   val, PREALLOCATED_NUM_MIN, PREALLOCATED_NUM_MAX);"
      ],
      [
        158,
        "        }"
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
        "    fclose(fp);"
      ],
      [
        162,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_dma_init": {
    "fn": "jpeg_dma_init",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 167,
    "endLine": 178,
    "sig": "static int jpeg_dma_init()",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_jenc_interface.c:jpeg_pool_init() [&jpeg_dma_init callback]",
      "taco_jenc_interface.c:taco_jenc_encode() [&jpeg_dma_init callback]"
    ],
    "callees": [
      "pthread_mutex_lock",
      "CreateDmabufHeapBufferAllocator",
      "pthread_mutex_unlock"
    ],
    "params": [],
    "lines": [
      [
        167,
        "static int jpeg_dma_init() {"
      ],
      [
        168,
        "    pthread_mutex_lock(&g_jpeg_dma_mutex);"
      ],
      [
        169,
        "    if (!g_jpeg_dma_allocator) {"
      ],
      [
        170,
        "        g_jpeg_dma_allocator = CreateDmabufHeapBufferAllocator();"
      ],
      [
        171,
        "        if (!g_jpeg_dma_allocator) {"
      ],
      [
        172,
        "            pthread_mutex_unlock(&g_jpeg_dma_mutex);"
      ],
      [
        173,
        "            return -1;"
      ],
      [
        174,
        "        }"
      ],
      [
        175,
        "    }"
      ],
      [
        176,
        "    pthread_mutex_unlock(&g_jpeg_dma_mutex);"
      ],
      [
        177,
        "    return 0;"
      ],
      [
        178,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_dma_cleanup": {
    "fn": "jpeg_dma_cleanup",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 183,
    "endLine": 194,
    "sig": "static void jpeg_dma_cleanup()",
    "originKind": "internal_only",
    "callers": [
      "taco_jenc_interface.c:jpeg_library_cleanup() [&jpeg_dma_cleanup callback]"
    ],
    "callees": [
      "pthread_mutex_lock",
      "DmabufHeapDestroyMemPool",
      "FreeDmabufHeapBufferAllocator",
      "pthread_mutex_unlock"
    ],
    "params": [],
    "lines": [
      [
        183,
        "static void jpeg_dma_cleanup() {"
      ],
      [
        184,
        "    pthread_mutex_lock(&g_jpeg_dma_mutex);"
      ],
      [
        185,
        "    if (g_jpeg_dma_allocator) {"
      ],
      [
        186,
        "        if (g_dma_pool) {"
      ],
      [
        187,
        "            DmabufHeapDestroyMemPool(g_dma_pool);"
      ],
      [
        188,
        "            g_dma_pool = NULL;"
      ],
      [
        189,
        "        }"
      ],
      [
        190,
        "        FreeDmabufHeapBufferAllocator(g_jpeg_dma_allocator);"
      ],
      [
        191,
        "        g_jpeg_dma_allocator = NULL;"
      ],
      [
        192,
        "    }"
      ],
      [
        193,
        "    pthread_mutex_unlock(&g_jpeg_dma_mutex);"
      ],
      [
        194,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_pool_init": {
    "fn": "jpeg_pool_init",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 202,
    "endLine": 252,
    "sig": "static int jpeg_pool_init(int is_external_mem)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco_jenc_interface.c:taco_jenc_create() [&jpeg_pool_init callback]"
    ],
    "callees": [
      "load_enc_pool_config",
      "jpeg_dma_init",
      "JpegEncInit",
      "pthread_mutex_init",
      "pthread_cond_init",
      "pthread_mutex_lock",
      "DmabufHeapCreateMemPool",
      "pthread_mutex_unlock",
      "FreeDmabufHeapBufferAllocator",
      "memset",
      "enc_log_ta_level",
      "ta_log_module_printf",
      "pthread_mutex_destroy",
      "pthread_cond_destroy"
    ],
    "params": [
      {
        "name": "is_external_mem",
        "type": "int",
        "val": "live(is_external_mem)",
        "note": "C 原生签名形参: int is_external_mem"
      }
    ],
    "lines": [
      [
        202,
        "static int jpeg_pool_init(int is_external_mem) {"
      ],
      [
        203,
        "    if (g_jpeg_pool.initialized) {"
      ],
      [
        204,
        "        return TACO_CODEC_OK;"
      ],
      [
        205,
        "    }"
      ],
      [
        206,
        ""
      ],
      [
        207,
        "    load_enc_pool_config();"
      ],
      [
        208,
        "    "
      ],
      [
        209,
        "    pthread_mutex_init(&g_jpeg_pool.mutex, NULL);"
      ],
      [
        210,
        "    pthread_cond_init(&g_jpeg_pool.cond, NULL);"
      ],
      [
        211,
        "    "
      ],
      [
        212,
        "    if (jpeg_dma_init() != 0)"
      ],
      [
        213,
        "        return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        214,
        ""
      ],
      [
        215,
        "    if(is_external_mem != 1) {"
      ],
      [
        216,
        "        pthread_mutex_lock(&g_jpeg_dma_mutex);"
      ],
      [
        217,
        "        g_dma_pool = DmabufHeapCreateMemPool(g_jpeg_dma_allocator, EWL_DMA_HEAP_NAME,"
      ],
      [
        218,
        "                                             g_pool_block_size, g_pool_block_count);"
      ],
      [
        219,
        "        pthread_mutex_unlock(&g_jpeg_dma_mutex);"
      ],
      [
        220,
        "    "
      ],
      [
        221,
        "        if (!g_dma_pool) {"
      ],
      [
        222,
        "            FreeDmabufHeapBufferAllocator(g_jpeg_dma_allocator);"
      ],
      [
        223,
        "            pthread_mutex_unlock(&g_jpeg_dma_mutex);"
      ],
      [
        224,
        "            return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        225,
        "        }"
      ],
      [
        226,
        "    }"
      ],
      [
        227,
        "    int num_instances = 0;"
      ],
      [
        228,
        "    for (int i = 0; i < TACO_ENC_MAX_CORES; i++) {"
      ],
      [
        229,
        "        JpegEncCfg cfg;"
      ],
      [
        230,
        "        memset(&cfg, 0, sizeof(JpegEncCfg));"
      ],
      [
        231,
        "        "
      ],
      [
        232,
        "        if (JpegEncInit(&cfg, (JpegEncInst *)&g_jpeg_pool.instances[i].encoder, i) != JPEGENC_OK) {"
      ],
      [
        233,
        "            ENC_WARN(\"jpeg\", \"pool skip unavailable core, dev=%d\\n\", i);"
      ],
      [
        234,
        "            g_jpeg_pool.instances[i].encoder = NULL;"
      ],
      [
        235,
        "            break;"
      ],
      [
        236,
        "        }"
      ],
      [
        237,
        "        "
      ],
      [
        238,
        "        g_jpeg_pool.core_ids[num_instances] = i;"
      ],
      [
        239,
        "        num_instances++;"
      ],
      [
        240,
        "    }"
      ],
      [
        241,
        "    "
      ],
      [
        242,
        "    if (num_instances == 0) {"
      ],
      [
        243,
        "        pthread_mutex_destroy(&g_jpeg_pool.mutex);"
      ],
      [
        244,
        "        pthread_cond_destroy(&g_jpeg_pool.cond);"
      ],
      [
        245,
        "        return TACO_CODEC_BUSY;"
      ],
      [
        246,
        "    }"
      ],
      [
        247,
        ""
      ],
      [
        248,
        "    g_jpeg_pool.count = num_instances;"
      ],
      [
        249,
        "    g_jpeg_pool.initialized = 1;"
      ],
      [
        250,
        "    g_jpeg_pool.ref_count = 0;"
      ],
      [
        251,
        "    return TACO_CODEC_OK;"
      ],
      [
        252,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_acquire_instance": {
    "fn": "jpeg_acquire_instance",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 261,
    "endLine": 278,
    "sig": "static int jpeg_acquire_instance(jpeg_handle_t **p_handle)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_jenc_interface.c:jpeg_get_encoder_instance() [&jpeg_acquire_instance callback]"
    ],
    "callees": [
      "pthread_mutex_lock",
      "pthread_cond_wait",
      "pthread_mutex_unlock"
    ],
    "params": [
      {
        "name": "p_handle",
        "type": "jpeg_handle_t * *",
        "val": "jfifSize,pool_id",
        "note": "JPEG 运行池与输出长度句柄",
        "structId": "jpeg_handle_t"
      }
    ],
    "lines": [
      [
        261,
        "static int jpeg_acquire_instance(jpeg_handle_t **p_handle) {"
      ],
      [
        262,
        "    "
      ],
      [
        263,
        "    pthread_mutex_lock(&g_jpeg_pool.mutex);"
      ],
      [
        264,
        "    "
      ],
      [
        265,
        "    while (g_jpeg_pool.count == 0) {"
      ],
      [
        266,
        "        pthread_cond_wait(&g_jpeg_pool.cond, &g_jpeg_pool.mutex);"
      ],
      [
        267,
        "    }"
      ],
      [
        268,
        "    "
      ],
      [
        269,
        "    int core_id = g_jpeg_pool.core_ids[0];"
      ],
      [
        270,
        "    for (int i = 1; i < g_jpeg_pool.count; i++)"
      ],
      [
        271,
        "        g_jpeg_pool.core_ids[i-1] = g_jpeg_pool.core_ids[i];"
      ],
      [
        272,
        "    g_jpeg_pool.count--;"
      ],
      [
        273,
        "    *p_handle = &g_jpeg_pool.instances[core_id];"
      ],
      [
        274,
        "    "
      ],
      [
        275,
        "    pthread_mutex_unlock(&g_jpeg_pool.mutex);"
      ],
      [
        276,
        "    "
      ],
      [
        277,
        "    return core_id;"
      ],
      [
        278,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_release_instance": {
    "fn": "jpeg_release_instance",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 286,
    "endLine": 298,
    "sig": "static void jpeg_release_instance(int core_id)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_jenc_interface.c:jpeg_cleanup_encoding_resources() [&jpeg_release_instance callback]"
    ],
    "callees": [
      "pthread_mutex_lock",
      "pthread_cond_signal",
      "pthread_mutex_unlock"
    ],
    "params": [
      {
        "name": "core_id",
        "type": "int",
        "val": "live(core_id)",
        "note": "C 原生签名形参: int core_id"
      }
    ],
    "lines": [
      [
        286,
        "static void jpeg_release_instance(int core_id) {"
      ],
      [
        287,
        "    pthread_mutex_lock(&g_jpeg_pool.mutex);"
      ],
      [
        288,
        "    "
      ],
      [
        289,
        "    for (int i = g_jpeg_pool.count; i > 0; i--) {"
      ],
      [
        290,
        "        g_jpeg_pool.core_ids[i] = g_jpeg_pool.core_ids[i-1];"
      ],
      [
        291,
        "    }"
      ],
      [
        292,
        "    g_jpeg_pool.core_ids[0] = core_id;"
      ],
      [
        293,
        "    g_jpeg_pool.count++;"
      ],
      [
        294,
        "    "
      ],
      [
        295,
        "    pthread_cond_signal(&g_jpeg_pool.cond);"
      ],
      [
        296,
        "    "
      ],
      [
        297,
        "    pthread_mutex_unlock(&g_jpeg_pool.mutex);"
      ],
      [
        298,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_pool_cleanup": {
    "fn": "jpeg_pool_cleanup",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 305,
    "endLine": 331,
    "sig": "static void jpeg_pool_cleanup(int is_external_mem)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:415 -> ta_venc_destroy)",
      "taco_jenc_interface.c:taco_jenc_destroy() [&jpeg_pool_cleanup callback]"
    ],
    "callees": [
      "JpegEncRelease",
      "pthread_mutex_lock",
      "DmabufHeapDestroyMemPool",
      "pthread_mutex_unlock",
      "pthread_mutex_destroy",
      "pthread_cond_destroy"
    ],
    "params": [
      {
        "name": "is_external_mem",
        "type": "int",
        "val": "live(is_external_mem)",
        "note": "C 原生签名形参: int is_external_mem"
      }
    ],
    "lines": [
      [
        305,
        "static void jpeg_pool_cleanup(int is_external_mem) {"
      ],
      [
        306,
        "    if (!g_jpeg_pool.initialized) {"
      ],
      [
        307,
        "        return;"
      ],
      [
        308,
        "    }"
      ],
      [
        309,
        "    "
      ],
      [
        310,
        "    pthread_mutex_lock(&g_jpeg_pool.mutex);"
      ],
      [
        311,
        "    "
      ],
      [
        312,
        "    for (int i = 0; i < TACO_ENC_MAX_CORES; i++) {"
      ],
      [
        313,
        "        if (g_jpeg_pool.instances[i].encoder) {"
      ],
      [
        314,
        "            JpegEncRelease(g_jpeg_pool.instances[i].encoder);"
      ],
      [
        315,
        "        }"
      ],
      [
        316,
        "    }"
      ],
      [
        317,
        "    "
      ],
      [
        318,
        "    g_jpeg_pool.initialized = 0;"
      ],
      [
        319,
        "    g_jpeg_pool.count = 0;"
      ],
      [
        320,
        "    if(is_external_mem != 1) {"
      ],
      [
        321,
        "        pthread_mutex_lock(&g_jpeg_dma_mutex);"
      ],
      [
        322,
        "        if (g_dma_pool) {"
      ],
      [
        323,
        "            DmabufHeapDestroyMemPool(g_dma_pool);"
      ],
      [
        324,
        "            g_dma_pool = NULL;"
      ],
      [
        325,
        "        }"
      ],
      [
        326,
        "        pthread_mutex_unlock(&g_jpeg_dma_mutex);"
      ],
      [
        327,
        "    }"
      ],
      [
        328,
        "    pthread_mutex_unlock(&g_jpeg_pool.mutex);"
      ],
      [
        329,
        "    pthread_mutex_destroy(&g_jpeg_pool.mutex);"
      ],
      [
        330,
        "    pthread_cond_destroy(&g_jpeg_pool.cond);"
      ],
      [
        331,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:venc_jpeg_get_fps": {
    "fn": "venc_jpeg_get_fps",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 333,
    "endLine": 360,
    "sig": "static int venc_jpeg_get_fps(char *buf, int size)",
    "originKind": "internal_only",
    "callers": [
      "UMAP_ATTR(venc, \"jpeg/frame_rate\", venc_jpeg_get_fps) (L362)"
    ],
    "callees": [
      "clock_gettime",
      "pthread_mutex_lock",
      "pthread_mutex_unlock",
      "snprintf"
    ],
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
    ],
    "lines": [
      [
        333,
        "static int venc_jpeg_get_fps(char *buf, int size)"
      ],
      [
        334,
        "{"
      ],
      [
        335,
        "    struct timespec current_time;"
      ],
      [
        336,
        "    clock_gettime(CLOCK_MONOTONIC, &current_time);"
      ],
      [
        337,
        "    double real_fps = 0.0;"
      ],
      [
        338,
        "    struct timespec start_time_copy;"
      ],
      [
        339,
        "    int time_initialized_copy;"
      ],
      [
        340,
        "    uint32_t total_frames_copy;"
      ],
      [
        341,
        "    "
      ],
      [
        342,
        "    pthread_mutex_lock(&g_jpeg_stats.mutex);"
      ],
      [
        343,
        "    time_initialized_copy = g_jpeg_stats.time_initialized;"
      ],
      [
        344,
        "    total_frames_copy = g_jpeg_stats.total_frames;"
      ],
      [
        345,
        "    if (time_initialized_copy)"
      ],
      [
        346,
        "        start_time_copy = g_jpeg_stats.start_time;"
      ],
      [
        347,
        ""
      ],
      [
        348,
        "    pthread_mutex_unlock(&g_jpeg_stats.mutex);"
      ],
      [
        349,
        ""
      ],
      [
        350,
        "    if (!time_initialized_copy || total_frames_copy == 0) {"
      ],
      [
        351,
        "        return -ENODATA;"
      ],
      [
        352,
        "    }"
      ],
      [
        353,
        "    "
      ],
      [
        354,
        "    double elapsed_seconds = (current_time.tv_sec - start_time_copy.tv_sec) +"
      ],
      [
        355,
        "                            (current_time.tv_nsec - start_time_copy.tv_nsec) / 1000000000.0;"
      ],
      [
        356,
        "    if (elapsed_seconds > 0) {"
      ],
      [
        357,
        "        real_fps = total_frames_copy / elapsed_seconds;"
      ],
      [
        358,
        "    }"
      ],
      [
        359,
        "    return snprintf(buf, size, \"%.2f\", real_fps);"
      ],
      [
        360,
        "}"
      ]
    ],
    "origin": {
      "kind": "internal_only",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "libumap用户态属性回调\n(UMAP_ATTR)",
      "summary": "通过 UMAP_ATTR(venc, \".../frame_rate\", fn) 注册回调指针；仅当内核 umap 通过 netlink/syscall 向当前进程索取 stats 时被 libumap 工作线程回调",
      "triggerSteps": [
        {
          "lbl": "U_CB0: UMAP_ATTR 宏注册(.ctors)",
          "depth": 0,
          "loc": "taco_venc_api.c:518 · taco_jenc_interface.c:362",
          "desc": "声明暴露给 /proc/umap/venc 的进程内帧率格式化函数。"
        },
        {
          "lbl": "U_CB1: libumap 内部worker回调",
          "depth": 1,
          "loc": "packages/libenc24/linux_reference/Makefile:249 (-lumap)",
          "desc": "无上层业务 App 显式调用点，仅 libumap 按回调指针触发。"
        }
      ],
      "libs": [],
      "targetLabel": "libumap worker 内部回调 (0 App 显式调用)"
    }
  },
  "taco_jenc_interface_c:jpeg_library_cleanup": {
    "fn": "jpeg_library_cleanup",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 364,
    "endLine": 368,
    "sig": "__attribute__((destructor)) static void jpeg_library_cleanup(void)",
    "originKind": "internal_only",
    "callers": [
      "__attribute__((destructor)) ELF .fini_array (L364)"
    ],
    "callees": [
      "jpeg_dma_cleanup"
    ],
    "params": [
      {
        "name": "jpeg_library_cleanup(void",
        "type": "(destructor)) static void",
        "val": "live(jpeg_library_cleanup(void)",
        "note": "C 原生签名形参: (destructor)) static void jpeg_library_cleanup(void"
      }
    ],
    "lines": [
      [
        364,
        "__attribute__((destructor))"
      ],
      [
        365,
        "static void jpeg_library_cleanup(void)"
      ],
      [
        366,
        "{"
      ],
      [
        367,
        "    jpeg_dma_cleanup();"
      ],
      [
        368,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:record_jpeg_frame_stats": {
    "fn": "record_jpeg_frame_stats",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 370,
    "endLine": 382,
    "sig": "static void record_jpeg_frame_stats(void)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_jenc_interface.c:jpeg_encode_common() [&record_jpeg_frame_stats callback]"
    ],
    "callees": [
      "pthread_mutex_lock",
      "clock_gettime",
      "pthread_mutex_unlock"
    ],
    "params": [],
    "lines": [
      [
        370,
        "static void record_jpeg_frame_stats(void)"
      ],
      [
        371,
        "{"
      ],
      [
        372,
        "    pthread_mutex_lock(&g_jpeg_stats.mutex);"
      ],
      [
        373,
        ""
      ],
      [
        374,
        "    if (!g_jpeg_stats.time_initialized) {"
      ],
      [
        375,
        "        clock_gettime(CLOCK_MONOTONIC, &g_jpeg_stats.start_time);"
      ],
      [
        376,
        "        g_jpeg_stats.time_initialized = 1;"
      ],
      [
        377,
        "    }"
      ],
      [
        378,
        ""
      ],
      [
        379,
        "    g_jpeg_stats.total_frames++;"
      ],
      [
        380,
        ""
      ],
      [
        381,
        "    pthread_mutex_unlock(&g_jpeg_stats.mutex);"
      ],
      [
        382,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_get_encoder_instance": {
    "fn": "jpeg_get_encoder_instance",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 391,
    "endLine": 402,
    "sig": "static int jpeg_get_encoder_instance(JpegEncodeContext *ctx)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_jenc_interface.c:jpeg_encode_common() [&jpeg_get_encoder_instance callback]"
    ],
    "callees": [
      "jpeg_acquire_instance",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
    "params": [
      {
        "name": "ctx",
        "type": "JpegEncodeContext *",
        "val": "live(ctx)",
        "note": "C 原生签名形参: JpegEncodeContext *ctx"
      }
    ],
    "lines": [
      [
        391,
        "static int jpeg_get_encoder_instance(JpegEncodeContext *ctx) {"
      ],
      [
        392,
        "    if (!ctx) "
      ],
      [
        393,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        394,
        "    "
      ],
      [
        395,
        "    ctx->core_id = jpeg_acquire_instance(&ctx->encoder_handle);"
      ],
      [
        396,
        "    if (!ctx->encoder_handle) {"
      ],
      [
        397,
        "        ENC_ERR(\"jpeg\", \"acquire instance failed\\n\");"
      ],
      [
        398,
        "        return TACO_CODEC_BUSY;"
      ],
      [
        399,
        "    }"
      ],
      [
        400,
        "    "
      ],
      [
        401,
        "    return TACO_CODEC_OK;"
      ],
      [
        402,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_configure_encoder": {
    "fn": "jpeg_configure_encoder",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 411,
    "endLine": 433,
    "sig": "static int jpeg_configure_encoder(JpegEncodeContext *ctx)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_jenc_interface.c:jpeg_encode_common() [&jpeg_configure_encoder callback]"
    ],
    "callees": [
      "JpegEncSetPictureSize",
      "memset"
    ],
    "params": [
      {
        "name": "ctx",
        "type": "JpegEncodeContext *",
        "val": "live(ctx)",
        "note": "C 原生签名形参: JpegEncodeContext *ctx"
      }
    ],
    "lines": [
      [
        411,
        "static int jpeg_configure_encoder(JpegEncodeContext *ctx) {"
      ],
      [
        412,
        "    if (!ctx || !ctx->encoder_handle || !ctx->config) "
      ],
      [
        413,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        414,
        "    "
      ],
      [
        415,
        "    jpeg_config_t *config = ctx->config;"
      ],
      [
        416,
        "    "
      ],
      [
        417,
        "    JpegEncCfg cfg;"
      ],
      [
        418,
        "    memset(&cfg, 0, sizeof(JpegEncCfg));"
      ],
      [
        419,
        "    cfg.inputWidth = config->input_width > 0 ? (uint32_t)config->input_width"
      ],
      [
        420,
        "                                             : (uint32_t)config->width;"
      ],
      [
        421,
        "    cfg.inputHeight = config->input_height > 0 ? (uint32_t)config->input_height"
      ],
      [
        422,
        "                                               : (uint32_t)config->height;"
      ],
      [
        423,
        "    cfg.codingWidth = config->width;"
      ],
      [
        424,
        "    cfg.codingHeight = config->height;"
      ],
      [
        425,
        "    cfg.xOffset = config->x_offset > 0 ? (uint32_t)config->x_offset : 0;"
      ],
      [
        426,
        "    cfg.yOffset = config->y_offset > 0 ? (uint32_t)config->y_offset : 0;"
      ],
      [
        427,
        "    cfg.qLevel = config->q_level;"
      ],
      [
        428,
        "    cfg.frameType = (JpegEncFrameType)config->frame_type;"
      ],
      [
        429,
        "    cfg.colorConversion.type = (JpegEncColorConversionType)config->colorConversionType;"
      ],
      [
        430,
        "    "
      ],
      [
        431,
        "    int ret = JpegEncSetPictureSize(ctx->encoder_handle->encoder, &cfg);"
      ],
      [
        432,
        "    return (ret == JPEGENC_OK) ? TACO_CODEC_OK : ret;"
      ],
      [
        433,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_allocate_input_memory": {
    "fn": "jpeg_allocate_input_memory",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 442,
    "endLine": 458,
    "sig": "static int jpeg_allocate_input_memory(JpegEncodeContext *ctx)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_jenc_interface.c:jpeg_encode_common() [&jpeg_allocate_input_memory callback]"
    ],
    "callees": [
      "EWLMallocLinear"
    ],
    "params": [
      {
        "name": "ctx",
        "type": "JpegEncodeContext *",
        "val": "live(ctx)",
        "note": "C 原生签名形参: JpegEncodeContext *ctx"
      }
    ],
    "lines": [
      [
        442,
        "static int jpeg_allocate_input_memory(JpegEncodeContext *ctx) {"
      ],
      [
        443,
        "    if (!ctx || !ctx->encoder_handle || !ctx->config) "
      ],
      [
        444,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        445,
        "    "
      ],
      [
        446,
        "    jpeg_config_t *config = ctx->config;"
      ],
      [
        447,
        "    "
      ],
      [
        448,
        "    ctx->input_mem.virtualAddress = config->input_mem;"
      ],
      [
        449,
        "    ctx->input_mem.phyAddress = config->input_phys_addr;"
      ],
      [
        450,
        "    ctx->input_mem.size = config->input_size;"
      ],
      [
        451,
        "    "
      ],
      [
        452,
        "    int ret = EWLMallocLinear(((jpegInstance_s *)ctx->encoder_handle->encoder)->asic.ewl, "
      ],
      [
        453,
        "                             config->input_size, &ctx->input_mem);"
      ],
      [
        454,
        "    if (ret) "
      ],
      [
        455,
        "        return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        456,
        "    "
      ],
      [
        457,
        "    return TACO_CODEC_OK;"
      ],
      [
        458,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_allocate_output_memory": {
    "fn": "jpeg_allocate_output_memory",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 467,
    "endLine": 540,
    "sig": "static int jpeg_allocate_output_memory(JpegEncodeContext *ctx)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_jenc_interface.c:jpeg_encode_common() [&jpeg_allocate_output_memory callback]"
    ],
    "callees": [
      "EWLMallocLinear",
      "EWLFreeLinear",
      "DmabufHeapAlloc",
      "enc_log_ta_level",
      "ta_log_module_printf",
      "DmabufHeapGetPhysAddr",
      "close",
      "mmap"
    ],
    "params": [
      {
        "name": "ctx",
        "type": "JpegEncodeContext *",
        "val": "live(ctx)",
        "note": "C 原生签名形参: JpegEncodeContext *ctx"
      }
    ],
    "lines": [
      [
        467,
        "static int jpeg_allocate_output_memory(JpegEncodeContext *ctx) {"
      ],
      [
        468,
        "    if (!ctx || !ctx->encoder_handle || !ctx->config) "
      ],
      [
        469,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        470,
        "    "
      ],
      [
        471,
        "    jpeg_config_t *config = ctx->config;"
      ],
      [
        472,
        ""
      ],
      [
        473,
        "#ifdef USE_TACOSYS"
      ],
      [
        474,
        "    // 处理FFmpeg接口的输出内存分配"
      ],
      [
        475,
        "    if (ctx->output_buffer) {"
      ],
      [
        476,
        "        config->output_size = config->input_size;"
      ],
      [
        477,
        "        config->output_mem = ctx->output_buffer;"
      ],
      [
        478,
        "    }"
      ],
      [
        479,
        "#endif"
      ],
      [
        480,
        ""
      ],
      [
        481,
        "    uint64_t input_high_bits = (config->input_phys_addr >> 32) & 0xF;"
      ],
      [
        482,
        "    uint64_t output_high_bits = (config->output_phys_addr >> 32) & 0xF;"
      ],
      [
        483,
        "    int use_custom_allocation = (input_high_bits != output_high_bits);"
      ],
      [
        484,
        "    "
      ],
      [
        485,
        "    if (use_custom_allocation) {"
      ],
      [
        486,
        "#ifdef USE_TACOSYS"
      ],
      [
        487,
        "        int fd = DmabufHeapAlloc(g_jpeg_dma_allocator, EWL_DMA_HEAP_NAME, config->output_size);"
      ],
      [
        488,
        "        if (fd <= 0) {"
      ],
      [
        489,
        "            ENC_ERR(\"jpeg\", \"dmabuf alloc failed, fd=%d\\n\", fd);"
      ],
      [
        490,
        "            if (ctx->input_mem.size > 0)    goto clean_input_mem;"
      ],
      [
        491,
        "            return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        492,
        "        }"
      ],
      [
        493,
        ""
      ],
      [
        494,
        "        uint64_t phys_addr = 0;"
      ],
      [
        495,
        "        uint64_t phys_len = 0;"
      ],
      [
        496,
        "        int ret = DmabufHeapGetPhysAddr(g_jpeg_dma_allocator, fd, &phys_addr, &phys_len);"
      ],
      [
        497,
        "        if (ret != 0) {"
      ],
      [
        498,
        "            ENC_ERR(\"jpeg\", \"dmabuf phys failed, fd=%d\\n\", fd);"
      ],
      [
        499,
        "            close(fd);"
      ],
      [
        500,
        "            if (ctx->input_mem.size > 0)    goto clean_input_mem;"
      ],
      [
        501,
        "            return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        502,
        "        }"
      ],
      [
        503,
        ""
      ],
      [
        504,
        "        void *virtual_addr = mmap(NULL, config->output_size, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);"
      ],
      [
        505,
        "        if (virtual_addr == MAP_FAILED) {"
      ],
      [
        506,
        "            ENC_ERR(\"jpeg\", \"mmap failed, fd=%d size=%d\\n\", fd, config->output_size);"
      ],
      [
        507,
        "            close(fd);"
      ],
      [
        508,
        "            if (ctx->input_mem.size > 0)    goto clean_input_mem;"
      ],
      [
        509,
        "            return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        510,
        "        }"
      ],
      [
        511,
        ""
      ],
      [
        512,
        "        ctx->custom_output_virtual = virtual_addr;"
      ],
      [
        513,
        "        ctx->custom_output_phys = phys_addr;"
      ],
      [
        514,
        "        ctx->custom_output_pool_blk_id = fd;"
      ],
      [
        515,
        "        ctx->output_mem.virtualAddress = ctx->custom_output_virtual;"
      ],
      [
        516,
        "        ctx->output_mem.phyAddress = ctx->custom_output_phys;"
      ],
      [
        517,
        "        ctx->output_mem.busAddress = (ctx->custom_output_phys & 0xFFFFFFFF);"
      ],
      [
        518,
        "        ctx->output_mem.size = config->output_size;"
      ],
      [
        519,
        "        ctx->output_mem.dmabuf_fd = fd;"
      ],
      [
        520,
        "        ctx->has_custom_output = 1;"
      ],
      [
        521,
        "        return TACO_CODEC_OK;"
      ],
      [
        522,
        "#endif"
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
        "    ctx->output_mem.virtualAddress = config->output_mem;"
      ],
      [
        526,
        "    ctx->output_mem.phyAddress = config->output_phys_addr;"
      ],
      [
        527,
        "    ctx->output_mem.size = config->output_size;"
      ],
      [
        528,
        "    "
      ],
      [
        529,
        "    int ret = EWLMallocLinear(((jpegInstance_s *)ctx->encoder_handle->encoder)->asic.ewl, "
      ],
      [
        530,
        "                             config->output_size, &ctx->output_mem);"
      ],
      [
        531,
        "    if (ret) {"
      ],
      [
        532,
        "        if (ctx->input_mem.size)    goto clean_input_mem;"
      ],
      [
        533,
        "        return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        534,
        "    }"
      ],
      [
        535,
        "    "
      ],
      [
        536,
        "    return TACO_CODEC_OK;"
      ],
      [
        537,
        "clean_input_mem:"
      ],
      [
        538,
        "    EWLFreeLinear(((jpegInstance_s *)ctx->encoder_handle->encoder)->asic.ewl, &ctx->input_mem);"
      ],
      [
        539,
        "    return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        540,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_setup_encoding_parameters": {
    "fn": "jpeg_setup_encoding_parameters",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 548,
    "endLine": 579,
    "sig": "static void jpeg_setup_encoding_parameters(JpegEncodeContext *ctx)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_jenc_interface.c:jpeg_encode_common() [&jpeg_setup_encoding_parameters callback]"
    ],
    "callees": [
      "memset"
    ],
    "params": [
      {
        "name": "ctx",
        "type": "JpegEncodeContext *",
        "val": "live(ctx)",
        "note": "C 原生签名形参: JpegEncodeContext *ctx"
      }
    ],
    "lines": [
      [
        548,
        "static void jpeg_setup_encoding_parameters(JpegEncodeContext *ctx) {"
      ],
      [
        549,
        "    if (!ctx || !ctx->config) return;"
      ],
      [
        550,
        "    "
      ],
      [
        551,
        "    jpeg_config_t *config = ctx->config;"
      ],
      [
        552,
        "    "
      ],
      [
        553,
        "    memset(&ctx->encIn, 0, sizeof(JpegEncIn));"
      ],
      [
        554,
        "    memset(&ctx->encOut, 0, sizeof(JpegEncOut));"
      ],
      [
        555,
        "    "
      ],
      [
        556,
        "    ctx->encIn.pOutBuf = (uint8_t *)ctx->output_mem.virtualAddress;"
      ],
      [
        557,
        "    ctx->encIn.busOutBuf = ctx->output_mem.busAddress;"
      ],
      [
        558,
        "    ctx->encIn.outBufSize = ctx->output_mem.size;"
      ],
      [
        559,
        "    ctx->encIn.frameHeader = 1;"
      ],
      [
        560,
        "    "
      ],
      [
        561,
        "    if ((JpegEncFrameType)config->frame_type <= JPEGENC_YUV420_SEMIPLANAR_VU) {"
      ],
      [
        562,
        "        /* Match EncPreProcess / pixelsOnRow: UV follows align16(inputWidth)*height,"
      ],
      [
        563,
        "         * not packed coding width. inputWidth is already 16-aligned when set. */"
      ],
      [
        564,
        "        uint32_t lum_w = config->input_width > 0 ? (uint32_t)config->input_width"
      ],
      [
        565,
        "                                                 : (uint32_t)config->width;"
      ],
      [
        566,
        "        uint32_t lum_h = (uint32_t)config->height;"
      ],
      [
        567,
        "        lum_w = (lum_w + 15u) & ~15u;"
      ],
      [
        568,
        "        ctx->encIn.busLum = ctx->input_mem.busAddress;"
      ],
      [
        569,
        "        ctx->encIn.busCb = ctx->encIn.busLum + lum_w * lum_h;"
      ],
      [
        570,
        "        ctx->encIn.busCr = ctx->encIn.busCb + (((lum_w + 1) / 2) * ((lum_h + 1) / 2));"
      ],
      [
        571,
        "    } else {"
      ],
      [
        572,
        "        ctx->encIn.busLum = ctx->input_mem.busAddress;"
      ],
      [
        573,
        "        ctx->encIn.busCb = ctx->encIn.busLum;"
      ],
      [
        574,
        "        ctx->encIn.busCr = ctx->encIn.busCb;"
      ],
      [
        575,
        "        ctx->encIn.pLum = (uint8_t *)ctx->input_mem.virtualAddress;"
      ],
      [
        576,
        "        ctx->encIn.pCb = ctx->encIn.pLum;"
      ],
      [
        577,
        "        ctx->encIn.pCr = ctx->encIn.pCb;"
      ],
      [
        578,
        "    }"
      ],
      [
        579,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_execute_encoding": {
    "fn": "jpeg_execute_encoding",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 588,
    "endLine": 597,
    "sig": "static int jpeg_execute_encoding(JpegEncodeContext *ctx)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_jenc_interface.c:jpeg_encode_common() [&jpeg_execute_encoding callback]"
    ],
    "callees": [
      "JpegEncEncode",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
    "params": [
      {
        "name": "ctx",
        "type": "JpegEncodeContext *",
        "val": "live(ctx)",
        "note": "C 原生签名形参: JpegEncodeContext *ctx"
      }
    ],
    "lines": [
      [
        588,
        "static int jpeg_execute_encoding(JpegEncodeContext *ctx) {"
      ],
      [
        589,
        "    if (!ctx || !ctx->encoder_handle) "
      ],
      [
        590,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        591,
        "    "
      ],
      [
        592,
        "    int ret = JpegEncEncode(ctx->encoder_handle->encoder, &ctx->encIn, &ctx->encOut);"
      ],
      [
        593,
        "    if (ret == JPEGENC_FRAME_READY || ret == JPEGENC_OK)"
      ],
      [
        594,
        "        return 0;"
      ],
      [
        595,
        "    ENC_ERR(\"jpeg\", \"JpegEncEncode failed, ret=%d\\n\", ret);"
      ],
      [
        596,
        "    return ret;"
      ],
      [
        597,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_handle_encoding_result": {
    "fn": "jpeg_handle_encoding_result",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 605,
    "endLine": 632,
    "sig": "static void jpeg_handle_encoding_result(JpegEncodeContext *ctx)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_jenc_interface.c:jpeg_encode_common() [&jpeg_handle_encoding_result callback]"
    ],
    "callees": [
      "memcpy",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
    "params": [
      {
        "name": "ctx",
        "type": "JpegEncodeContext *",
        "val": "live(ctx)",
        "note": "C 原生签名形参: JpegEncodeContext *ctx"
      }
    ],
    "lines": [
      [
        605,
        "static void jpeg_handle_encoding_result(JpegEncodeContext *ctx) {"
      ],
      [
        606,
        "    if (!ctx || !ctx->config) return;"
      ],
      [
        607,
        "    "
      ],
      [
        608,
        "    /* Report the encoded size through the handle only. config->output_size is"
      ],
      [
        609,
        "     * the caller-owned output buffer capacity and is never written back:"
      ],
      [
        610,
        "     * feeding the per-frame result into the next frame's capacity let one"
      ],
      [
        611,
        "     * short/partial frame permanently shrink the buffer (BUFF_FULL lockup). */"
      ],
      [
        612,
        "    if (ctx->user_handle)"
      ],
      [
        613,
        "        ctx->user_handle->jfifSize = ctx->encOut.jfifSize;"
      ],
      [
        614,
        "    "
      ],
      [
        615,
        "#ifdef USE_TACOSYS"
      ],
      [
        616,
        "    jpeg_config_t *config = ctx->config;"
      ],
      [
        617,
        "    // 如果使用了自定义输出内存分配，需要将数据复制到config中的output_mem"
      ],
      [
        618,
        "    if (ctx->has_custom_output && config->output_mem && ctx->output_mem.virtualAddress) {"
      ],
      [
        619,
        "        if (ctx->output_mem.dmabuf_fd > 0 && g_jpeg_dma_allocator) {"
      ],
      [
        620,
        "            DmabufHeapCpuSyncStart(g_jpeg_dma_allocator,"
      ],
      [
        621,
        "                                   (unsigned int)ctx->output_mem.dmabuf_fd, kSyncRead);"
      ],
      [
        622,
        "        }"
      ],
      [
        623,
        "        if (ctx->encOut.jfifSize <= (uint32_t)config->output_size) {"
      ],
      [
        624,
        "            memcpy(config->output_mem, ctx->output_mem.virtualAddress, ctx->encOut.jfifSize);"
      ],
      [
        625,
        "        } else {"
      ],
      [
        626,
        "            ENC_ERR(\"jpeg\", \"encoded size exceeds buffer, size=%u buf=%d\\n\","
      ],
      [
        627,
        "                   ctx->encOut.jfifSize, config->output_size);"
      ],
      [
        628,
        "            memcpy(config->output_mem, ctx->output_mem.virtualAddress, config->output_size);"
      ],
      [
        629,
        "        }"
      ],
      [
        630,
        "    }"
      ],
      [
        631,
        "#endif"
      ],
      [
        632,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_cleanup_encoding_resources": {
    "fn": "jpeg_cleanup_encoding_resources",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 640,
    "endLine": 668,
    "sig": "static void jpeg_cleanup_encoding_resources(JpegEncodeContext *ctx, int isffmpeg)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_jenc_interface.c:jpeg_encode_common() [&jpeg_cleanup_encoding_resources callback]",
      "taco_jenc_interface.c:taco_jenc_encode() [&jpeg_cleanup_encoding_resources callback]"
    ],
    "callees": [
      "EWLFreeLinear",
      "jpeg_release_instance",
      "munmap",
      "close"
    ],
    "params": [
      {
        "name": "ctx",
        "type": "JpegEncodeContext *",
        "val": "live(ctx)",
        "note": "C 原生签名形参: JpegEncodeContext *ctx"
      },
      {
        "name": "isffmpeg",
        "type": "int",
        "val": "live(isffmpeg)",
        "note": "C 原生签名形参: int isffmpeg"
      }
    ],
    "lines": [
      [
        640,
        "static void jpeg_cleanup_encoding_resources(JpegEncodeContext *ctx, int isffmpeg) {"
      ],
      [
        641,
        "    if (!ctx || !ctx->encoder_handle || !ctx->encoder_handle->encoder) return;"
      ],
      [
        642,
        "    "
      ],
      [
        643,
        "    if (ctx->input_mem.size)"
      ],
      [
        644,
        "        EWLFreeLinear(((jpegInstance_s *)ctx->encoder_handle->encoder)->asic.ewl, &ctx->input_mem);"
      ],
      [
        645,
        "    if(!isffmpeg && ctx->output_mem.size)"
      ],
      [
        646,
        "        EWLFreeLinear(((jpegInstance_s *)ctx->encoder_handle->encoder)->asic.ewl, &ctx->output_mem);"
      ],
      [
        647,
        "    "
      ],
      [
        648,
        "#ifdef USE_TACOSYS"
      ],
      [
        649,
        "    // 清理自定义分配的内存"
      ],
      [
        650,
        "    if (ctx->has_custom_output && ctx->output_mem.dmabuf_fd < 0) {"
      ],
      [
        651,
        "        if (ctx->custom_output_virtual) {"
      ],
      [
        652,
        "            munmap(ctx->custom_output_virtual, ctx->output_mem.size);"
      ],
      [
        653,
        "            ctx->custom_output_virtual = NULL;"
      ],
      [
        654,
        "        }"
      ],
      [
        655,
        "        "
      ],
      [
        656,
        "        if (ctx->custom_output_pool_blk_id > 0) {"
      ],
      [
        657,
        "            close((int)ctx->custom_output_pool_blk_id);"
      ],
      [
        658,
        "            ctx->custom_output_pool_blk_id = 0;"
      ],
      [
        659,
        "        }"
      ],
      [
        660,
        "        ctx->has_custom_output = 0;"
      ],
      [
        661,
        "    }"
      ],
      [
        662,
        "#endif"
      ],
      [
        663,
        "    "
      ],
      [
        664,
        "    if (ctx->core_id >= 0) {"
      ],
      [
        665,
        "        jpeg_release_instance(ctx->core_id);"
      ],
      [
        666,
        "        ctx->core_id = -1;"
      ],
      [
        667,
        "    }"
      ],
      [
        668,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_handle_ffmpeg_specific": {
    "fn": "jpeg_handle_ffmpeg_specific",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 677,
    "endLine": 739,
    "sig": "static int jpeg_handle_ffmpeg_specific(JpegEncodeContext *ctx)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_jenc_interface.c:jpeg_encode_common() [&jpeg_handle_ffmpeg_specific callback]"
    ],
    "callees": [
      "DmabufHeapGetPhysAddr",
      "enc_log_ta_level",
      "ta_log_module_printf",
      "DmabufHeapMemPoolPop",
      "DmabufHeapAlloc",
      "close",
      "DmabufHeapMemPoolPush",
      "mmap"
    ],
    "params": [
      {
        "name": "ctx",
        "type": "JpegEncodeContext *",
        "val": "live(ctx)",
        "note": "C 原生签名形参: JpegEncodeContext *ctx"
      }
    ],
    "lines": [
      [
        677,
        "static int jpeg_handle_ffmpeg_specific(JpegEncodeContext *ctx) {"
      ],
      [
        678,
        "#ifdef USE_TACOSYS"
      ],
      [
        679,
        "    if (!ctx || !ctx->config) return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        680,
        "    "
      ],
      [
        681,
        "    jpeg_config_t *config = ctx->config;"
      ],
      [
        682,
        ""
      ],
      [
        683,
        "    if (config->inputPoolBlkId > 0) {"
      ],
      [
        684,
        "        uint64_t input_phys_addr = 0;"
      ],
      [
        685,
        "        uint64_t input_phys_len = 0;"
      ],
      [
        686,
        "        int ret = DmabufHeapGetPhysAddr(g_jpeg_dma_allocator, (int)config->inputPoolBlkId, &input_phys_addr, &input_phys_len);"
      ],
      [
        687,
        "        if (ret != 0) {"
      ],
      [
        688,
        "            ENC_ERR(\"jpeg\", \"dmabuf phys failed, fd=%ld\\n\", config->inputPoolBlkId);"
      ],
      [
        689,
        "            return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        690,
        "        } else {"
      ],
      [
        691,
        "            config->input_phys_addr = input_phys_addr;"
      ],
      [
        692,
        "        }"
      ],
      [
        693,
        "    }"
      ],
      [
        694,
        "    "
      ],
      [
        695,
        "    if (config->input_size > 0) {"
      ],
      [
        696,
        "        int fd;"
      ],
      [
        697,
        "        int dedicated = 0;"
      ],
      [
        698,
        "        uint64_t output_phys_addr = 0;"
      ],
      [
        699,
        "        uint64_t output_phys_len = 0;"
      ],
      [
        700,
        ""
      ],
      [
        701,
        "        if ((size_t)config->input_size <= g_pool_block_size) {"
      ],
      [
        702,
        "            fd = DmabufHeapMemPoolPop(g_dma_pool);"
      ],
      [
        703,
        "            if (fd <= 0) {"
      ],
      [
        704,
        "                ENC_ERR(\"jpeg\", \"dmabuf pool pop failed, fd=%d\\n\", fd);"
      ],
      [
        705,
        "                return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        706,
        "            }"
      ],
      [
        707,
        "        } else {"
      ],
      [
        708,
        "            fd = DmabufHeapAlloc(g_jpeg_dma_allocator, EWL_DMA_HEAP_NAME, config->input_size);"
      ],
      [
        709,
        "            if (fd <= 0) {"
      ],
      [
        710,
        "                ENC_ERR(\"jpeg\", \"dmabuf alloc failed, fd=%d size=%d\\n\", fd, config->input_size);"
      ],
      [
        711,
        "                return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        712,
        "            }"
      ],
      [
        713,
        "            dedicated = 1;"
      ],
      [
        714,
        "        }"
      ],
      [
        715,
        ""
      ],
      [
        716,
        "        int ret = DmabufHeapGetPhysAddr(g_jpeg_dma_allocator, fd, &output_phys_addr, &output_phys_len);"
      ],
      [
        717,
        "        if (ret != 0) {"
      ],
      [
        718,
        "            ENC_ERR(\"jpeg\", \"dmabuf phys failed, fd=%d\\n\", fd);"
      ],
      [
        719,
        "            if (dedicated) close(fd);"
      ],
      [
        720,
        "            else           DmabufHeapMemPoolPush(g_dma_pool, fd);"
      ],
      [
        721,
        "            return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        722,
        "        }"
      ],
      [
        723,
        ""
      ],
      [
        724,
        "        void *output_buffer = mmap(NULL, config->input_size, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);"
      ],
      [
        725,
        "        if (output_buffer == MAP_FAILED) {"
      ],
      [
        726,
        "            ENC_ERR(\"jpeg\", \"mmap failed, fd=%d size=%d\\n\", fd, config->input_size);"
      ],
      [
        727,
        "            if (dedicated) close(fd);"
      ],
      [
        728,
        "            else           DmabufHeapMemPoolPush(g_dma_pool, fd);"
      ],
      [
        729,
        "            return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        730,
        "        }"
      ],
      [
        731,
        "        "
      ],
      [
        732,
        "        ctx->output_buffer = output_buffer;"
      ],
      [
        733,
        "        ctx->config->outputPoolBlkId = fd;"
      ],
      [
        734,
        "        ctx->output_dedicated = dedicated;"
      ],
      [
        735,
        "        ctx->config->output_phys_addr = output_phys_addr;"
      ],
      [
        736,
        "    }"
      ],
      [
        737,
        "#endif"
      ],
      [
        738,
        "    return TACO_CODEC_OK;"
      ],
      [
        739,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_encode_common": {
    "fn": "jpeg_encode_common",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 750,
    "endLine": 829,
    "sig": "static int jpeg_encode_common(jpeg_handle_t *user_handle, jpeg_config_t *config, JpegEncodeContext *ctx, int is_ffmpeg)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_jenc_interface.c:taco_jenc_encode() [&jpeg_encode_common callback]"
    ],
    "callees": [
      "jpeg_handle_ffmpeg_specific",
      "jpeg_get_encoder_instance",
      "jpeg_configure_encoder",
      "jpeg_allocate_input_memory",
      "jpeg_allocate_output_memory",
      "jpeg_setup_encoding_parameters",
      "jpeg_execute_encoding",
      "jpeg_handle_encoding_result",
      "record_jpeg_frame_stats",
      "jpeg_cleanup_encoding_resources",
      "enc_log_ta_level",
      "ta_log_module_printf",
      "memset"
    ],
    "params": [
      {
        "name": "user_handle",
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
      },
      {
        "name": "ctx",
        "type": "JpegEncodeContext *",
        "val": "live(ctx)",
        "note": "C 原生签名形参: JpegEncodeContext *ctx"
      },
      {
        "name": "is_ffmpeg",
        "type": "int",
        "val": "live(is_ffmpeg)",
        "note": "C 原生签名形参: int is_ffmpeg"
      }
    ],
    "lines": [
      [
        750,
        "static int jpeg_encode_common(jpeg_handle_t *user_handle, jpeg_config_t *config, JpegEncodeContext *ctx, int is_ffmpeg) {"
      ],
      [
        751,
        "    if (!config || !ctx) "
      ],
      [
        752,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        753,
        "    "
      ],
      [
        754,
        "    if (config->width <= 0 || config->height <= 0 || config->input_size <= 0) {"
      ],
      [
        755,
        "        ENC_ERR(\"jpeg\", \"invalid config\\n\");"
      ],
      [
        756,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        757,
        "    }"
      ],
      [
        758,
        "    "
      ],
      [
        759,
        "    if (!is_ffmpeg && config->output_size <= 0) {"
      ],
      [
        760,
        "        ENC_ERR(\"jpeg\", \"invalid output size\\n\");"
      ],
      [
        761,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        762,
        "    }"
      ],
      [
        763,
        "    "
      ],
      [
        764,
        "    memset(ctx, 0, sizeof(JpegEncodeContext));"
      ],
      [
        765,
        "    ctx->config = config;"
      ],
      [
        766,
        "    ctx->user_handle = user_handle;"
      ],
      [
        767,
        "    ctx->core_id = -1;"
      ],
      [
        768,
        ""
      ],
      [
        769,
        "    if (!g_jpeg_pool.initialized) "
      ],
      [
        770,
        "        return TACO_CODEC_INVALID_STATUS;"
      ],
      [
        771,
        "    "
      ],
      [
        772,
        "    if (is_ffmpeg) {"
      ],
      [
        773,
        "        int ret = jpeg_handle_ffmpeg_specific(ctx);"
      ],
      [
        774,
        "        if (ret) "
      ],
      [
        775,
        "            return ret;"
      ],
      [
        776,
        "    }"
      ],
      [
        777,
        "    "
      ],
      [
        778,
        "    int ret = jpeg_get_encoder_instance(ctx);"
      ],
      [
        779,
        "    if (ret)"
      ],
      [
        780,
        "        return ret;"
      ],
      [
        781,
        ""
      ],
      [
        782,
        "    ret = jpeg_configure_encoder(ctx);"
      ],
      [
        783,
        "    if (ret) "
      ],
      [
        784,
        "        goto clean_sources;"
      ],
      [
        785,
        ""
      ],
      [
        786,
        "    ret = jpeg_allocate_input_memory(ctx);"
      ],
      [
        787,
        "    if (ret) "
      ],
      [
        788,
        "        goto clean_sources;"
      ],
      [
        789,
        "    "
      ],
      [
        790,
        "    ret = jpeg_allocate_output_memory(ctx);"
      ],
      [
        791,
        "    if (ret)"
      ],
      [
        792,
        "        goto clean_sources;"
      ],
      [
        793,
        "    "
      ],
      [
        794,
        "    jpeg_setup_encoding_parameters(ctx);"
      ],
      [
        795,
        ""
      ],
      [
        796,
        "#ifdef USE_TACOSYS"
      ],
      [
        797,
        "    /* input: flush CPU writes so HW sees latest YUV data */"
      ],
      [
        798,
        "    if (ctx->config && ctx->config->inputPoolBlkId > 0) {"
      ],
      [
        799,
        "        DmabufHeapCpuSyncEnd(g_jpeg_dma_allocator,"
      ],
      [
        800,
        "                             (unsigned int)ctx->config->inputPoolBlkId, kSyncWrite);"
      ],
      [
        801,
        "    }"
      ],
      [
        802,
        "    /* pass output fd to EncJpegCodeFrame so it can writeback"
      ],
      [
        803,
        "     * the JPEG header that CPU writes to this buffer */"
      ],
      [
        804,
        "    if (ctx->config->outputPoolBlkId > 0 && ctx->encoder_handle && ctx->encoder_handle->encoder) {"
      ],
      [
        805,
        "        jpegInstance_s *jinst = (jpegInstance_s *)ctx->encoder_handle->encoder;"
      ],
      [
        806,
        "        jinst->output_dmabuf_fd = (int)ctx->config->outputPoolBlkId;"
      ],
      [
        807,
        "    }"
      ],
      [
        808,
        "#endif"
      ],
      [
        809,
        ""
      ],
      [
        810,
        "    ret = jpeg_execute_encoding(ctx);"
      ],
      [
        811,
        "    if (ret)"
      ],
      [
        812,
        "        goto clean_sources;"
      ],
      [
        813,
        ""
      ],
      [
        814,
        "#ifdef USE_TACOSYS"
      ],
      [
        815,
        "    if (ctx->config && ctx->config->outputPoolBlkId > 0) {"
      ],
      [
        816,
        "        DmabufHeapCpuSyncStart(g_jpeg_dma_allocator,"
      ],
      [
        817,
        "                               (unsigned int)ctx->config->outputPoolBlkId, kSyncRead);"
      ],
      [
        818,
        "    }"
      ],
      [
        819,
        "#endif"
      ],
      [
        820,
        ""
      ],
      [
        821,
        "    jpeg_handle_encoding_result(ctx);"
      ],
      [
        822,
        "    record_jpeg_frame_stats();"
      ],
      [
        823,
        ""
      ],
      [
        824,
        "    return 0;"
      ],
      [
        825,
        ""
      ],
      [
        826,
        "clean_sources:"
      ],
      [
        827,
        "    jpeg_cleanup_encoding_resources(ctx, is_ffmpeg);"
      ],
      [
        828,
        "    return ret;"
      ],
      [
        829,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:taco_jenc_encode": {
    "fn": "taco_jenc_encode",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 839,
    "endLine": 864,
    "sig": "tacoEncRet taco_jenc_encode(jpeg_handle_t *handle, jpeg_config_t *config)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco-common.c:ta_venc_encode() [&taco_jenc_encode callback]",
      "taco_jenc_interface.c:jpeg_encoder_encode() [&taco_jenc_encode callback]"
    ],
    "callees": [
      "jpeg_dma_init",
      "jpeg_encode_common",
      "jpeg_cleanup_encoding_resources"
    ],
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
    ],
    "lines": [
      [
        839,
        "tacoEncRet taco_jenc_encode(jpeg_handle_t *handle, jpeg_config_t *config) {"
      ],
      [
        840,
        "    if (!handle || !config)"
      ],
      [
        841,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        842,
        "    "
      ],
      [
        843,
        "    if (jpeg_dma_init() != 0) {"
      ],
      [
        844,
        "        return TACO_CODEC_MEMORY_ERROR;"
      ],
      [
        845,
        "    }"
      ],
      [
        846,
        "    "
      ],
      [
        847,
        "    JpegEncodeContext ctx;"
      ],
      [
        848,
        "    int ret = jpeg_encode_common(handle, config, &ctx, config->is_ffmpeg); // 使用is_ffmpeg作为参数"
      ],
      [
        849,
        "    if (config->is_ffmpeg) {"
      ],
      [
        850,
        "        // FFmpeg接口特殊处理：保留输出数据相关资源"
      ],
      [
        851,
        "        if (ret == 0) {"
      ],
      [
        852,
        "#ifdef USE_TACOSYS"
      ],
      [
        853,
        "            handle->output_buffer = ctx.output_buffer;"
      ],
      [
        854,
        "            handle->output_size = config->input_size;"
      ],
      [
        855,
        "            handle->output_blk_id = (uint32_t)config->outputPoolBlkId;"
      ],
      [
        856,
        "            handle->output_dedicated = (uint32_t)ctx.output_dedicated;"
      ],
      [
        857,
        "#endif"
      ],
      [
        858,
        "        }"
      ],
      [
        859,
        "    } "
      ],
      [
        860,
        "    "
      ],
      [
        861,
        "    jpeg_cleanup_encoding_resources(&ctx, config->is_ffmpeg);"
      ],
      [
        862,
        "    "
      ],
      [
        863,
        "    return (ret == 0) ? TACO_CODEC_OK : TACO_CODEC_ERROR;"
      ],
      [
        864,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:taco_jenc_create": {
    "fn": "taco_jenc_create",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 873,
    "endLine": 892,
    "sig": "tacoEncRet taco_jenc_create(jpeg_handle_t *handle)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-common.c:create_jpeg_encoder() [&taco_jenc_create callback]",
      "taco_jenc_interface.c:jpeg_encoder_open() [&taco_jenc_create callback]"
    ],
    "callees": [
      "jpeg_pool_init",
      "memset",
      "pthread_mutex_lock",
      "pthread_mutex_unlock"
    ],
    "params": [
      {
        "name": "handle",
        "type": "jpeg_handle_t *",
        "val": "jfifSize,pool_id",
        "note": "JPEG 运行池与输出长度句柄",
        "structId": "jpeg_handle_t"
      }
    ],
    "lines": [
      [
        873,
        "tacoEncRet taco_jenc_create(jpeg_handle_t *handle)"
      ],
      [
        874,
        "{"
      ],
      [
        875,
        "    if (!handle) return TACO_CODEC_NULL_PTR;"
      ],
      [
        876,
        "    "
      ],
      [
        877,
        "    TaVencContext *ctx = container_of(handle, TaVencContext, internal.jpeg_handle);"
      ],
      [
        878,
        ""
      ],
      [
        879,
        "    memset(handle, 0, sizeof(jpeg_handle_t));"
      ],
      [
        880,
        "    pthread_mutex_lock(&g_jpeg_pool_mutex);"
      ],
      [
        881,
        ""
      ],
      [
        882,
        "    if (!g_jpeg_pool.initialized) {"
      ],
      [
        883,
        "        if (jpeg_pool_init(ctx->config.is_external_mem) != 0) {"
      ],
      [
        884,
        "            pthread_mutex_unlock(&g_jpeg_pool_mutex);"
      ],
      [
        885,
        "            return TACO_CODEC_ERROR;"
      ],
      [
        886,
        "        }"
      ],
      [
        887,
        "    }"
      ],
      [
        888,
        "    g_jpeg_pool.ref_count++;"
      ],
      [
        889,
        "    pthread_mutex_unlock(&g_jpeg_pool_mutex);"
      ],
      [
        890,
        ""
      ],
      [
        891,
        "    return TACO_CODEC_OK;"
      ],
      [
        892,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:taco_jenc_get_encoded_stream": {
    "fn": "taco_jenc_get_encoded_stream",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 902,
    "endLine": 918,
    "sig": "tacoEncRet taco_jenc_get_encoded_stream(jpeg_handle_t *handle, TacoJencStream *stream_data)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:404 -> ta_venc_get_stream)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:298 -> ta_venc_get_stream)",
      "taco-common.c:ta_venc_get_stream() [&taco_jenc_get_encoded_stream callback]"
    ],
    "callees": [],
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
    ],
    "lines": [
      [
        902,
        "tacoEncRet taco_jenc_get_encoded_stream(jpeg_handle_t *handle, TacoJencStream *stream_data)"
      ],
      [
        903,
        "{"
      ],
      [
        904,
        "    if (!handle || !stream_data)"
      ],
      [
        905,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        906,
        ""
      ],
      [
        907,
        "#ifdef USE_TACOSYS"
      ],
      [
        908,
        "    if (handle->output_blk_id > 0 && g_jpeg_dma_allocator) {"
      ],
      [
        909,
        "        DmabufHeapCpuSyncStart(g_jpeg_dma_allocator,"
      ],
      [
        910,
        "                               (unsigned int)handle->output_blk_id, kSyncRead);"
      ],
      [
        911,
        "    }"
      ],
      [
        912,
        "#endif"
      ],
      [
        913,
        ""
      ],
      [
        914,
        "    stream_data->pVirAddr = handle->output_buffer;"
      ],
      [
        915,
        "    stream_data->len = handle->jfifSize;"
      ],
      [
        916,
        ""
      ],
      [
        917,
        "    return TACO_CODEC_OK;"
      ],
      [
        918,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:taco_jenc_release_stream_data": {
    "fn": "taco_jenc_release_stream_data",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 928,
    "endLine": 952,
    "sig": "tacoEncRet taco_jenc_release_stream_data(jpeg_handle_t *handle, TacoJencStream *stream_data)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:431 -> ta_venc_release_stream)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:447 -> ta_venc_release_stream)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:325 -> ta_venc_release_stream)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:338 -> ta_venc_release_stream)",
      "taco-common.c:ta_venc_release_stream() [&taco_jenc_release_stream_data callback]"
    ],
    "callees": [
      "munmap",
      "close",
      "DmabufHeapMemPoolPush"
    ],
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
    ],
    "lines": [
      [
        928,
        "tacoEncRet taco_jenc_release_stream_data(jpeg_handle_t *handle, TacoJencStream *stream_data)"
      ],
      [
        929,
        "{"
      ],
      [
        930,
        "    if (!handle || !stream_data)"
      ],
      [
        931,
        "        return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        932,
        ""
      ],
      [
        933,
        "#ifdef USE_TACOSYS"
      ],
      [
        934,
        "    if (handle->output_buffer != NULL) {"
      ],
      [
        935,
        "        munmap(handle->output_buffer, handle->output_size);"
      ],
      [
        936,
        "        if (handle->output_blk_id > 0) {"
      ],
      [
        937,
        "            TaVencContext *venc_ctx = container_of(handle, TaVencContext, internal.jpeg_handle);"
      ],
      [
        938,
        "            if (venc_ctx->config.is_external_mem == 1 || handle->output_dedicated) {"
      ],
      [
        939,
        "                close((int)handle->output_blk_id);"
      ],
      [
        940,
        "            } else {"
      ],
      [
        941,
        "                DmabufHeapMemPoolPush(g_dma_pool, handle->output_blk_id);"
      ],
      [
        942,
        "            }"
      ],
      [
        943,
        "        }"
      ],
      [
        944,
        "    }   "
      ],
      [
        945,
        "#endif"
      ],
      [
        946,
        "    handle->output_buffer = NULL;"
      ],
      [
        947,
        "    handle->output_size = 0;"
      ],
      [
        948,
        "    handle->jfifSize = 0;"
      ],
      [
        949,
        "    handle->output_blk_id = 0;"
      ],
      [
        950,
        "    handle->output_dedicated = 0;"
      ],
      [
        951,
        "    return TACO_CODEC_OK;"
      ],
      [
        952,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:taco_jenc_destroy": {
    "fn": "taco_jenc_destroy",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 961,
    "endLine": 993,
    "sig": "tacoEncRet taco_jenc_destroy(jpeg_handle_t *handle)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:415 -> ta_venc_destroy)",
      "taco-common.c:ta_venc_destroy() [&taco_jenc_destroy callback]",
      "taco_jenc_interface.c:jpeg_encoder_close() [&taco_jenc_destroy callback]"
    ],
    "callees": [
      "jpeg_pool_cleanup",
      "munmap",
      "close",
      "DmabufHeapMemPoolPush",
      "pthread_mutex_lock",
      "pthread_mutex_unlock"
    ],
    "params": [
      {
        "name": "handle",
        "type": "jpeg_handle_t *",
        "val": "jfifSize,pool_id",
        "note": "JPEG 运行池与输出长度句柄",
        "structId": "jpeg_handle_t"
      }
    ],
    "lines": [
      [
        961,
        "tacoEncRet taco_jenc_destroy(jpeg_handle_t *handle)"
      ],
      [
        962,
        "{"
      ],
      [
        963,
        "    if (!handle) return TACO_CODEC_INVALID_ARGUMENT;"
      ],
      [
        964,
        ""
      ],
      [
        965,
        "    TaVencContext *venc_ctx = container_of(handle, TaVencContext, internal.jpeg_handle);"
      ],
      [
        966,
        "#ifdef USE_TACOSYS"
      ],
      [
        967,
        "    if (handle->output_buffer != NULL) {"
      ],
      [
        968,
        "        munmap(handle->output_buffer, handle->output_size);"
      ],
      [
        969,
        "        if (handle->output_blk_id > 0) {"
      ],
      [
        970,
        "            if (venc_ctx->config.is_external_mem == 1 || handle->output_dedicated) {"
      ],
      [
        971,
        "                close((int)handle->output_blk_id);"
      ],
      [
        972,
        "            } else {"
      ],
      [
        973,
        "                DmabufHeapMemPoolPush(g_dma_pool, handle->output_blk_id);"
      ],
      [
        974,
        "            }"
      ],
      [
        975,
        "        }"
      ],
      [
        976,
        "        "
      ],
      [
        977,
        "        handle->output_buffer = NULL;"
      ],
      [
        978,
        "        handle->output_size = 0;"
      ],
      [
        979,
        "        handle->jfifSize = 0;"
      ],
      [
        980,
        "        handle->output_blk_id = 0;"
      ],
      [
        981,
        "        handle->output_dedicated = 0;"
      ],
      [
        982,
        "    }"
      ],
      [
        983,
        "#endif"
      ],
      [
        984,
        "    "
      ],
      [
        985,
        "    pthread_mutex_lock(&g_jpeg_pool_mutex);"
      ],
      [
        986,
        "    g_jpeg_pool.ref_count--;"
      ],
      [
        987,
        "    if (g_jpeg_pool.ref_count == 0) {"
      ],
      [
        988,
        "        jpeg_pool_cleanup(venc_ctx->config.is_external_mem);"
      ],
      [
        989,
        "    }"
      ],
      [
        990,
        "    "
      ],
      [
        991,
        "    pthread_mutex_unlock(&g_jpeg_pool_mutex);"
      ],
      [
        992,
        "    return TACO_CODEC_OK;"
      ],
      [
        993,
        "}"
      ]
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
    }
  },
  "taco_jenc_interface_c:jpeg_encoder_open": {
    "fn": "jpeg_encoder_open",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 995,
    "endLine": 997,
    "sig": "tacoEncRet jpeg_encoder_open(jpeg_handle_t *handle)",
    "originKind": "standalone",
    "callers": [],
    "callees": [
      "taco_jenc_create"
    ],
    "params": [
      {
        "name": "handle",
        "type": "jpeg_handle_t *",
        "val": "jfifSize,pool_id",
        "note": "JPEG 运行池与输出长度句柄",
        "structId": "jpeg_handle_t"
      }
    ],
    "lines": [
      [
        995,
        "tacoEncRet jpeg_encoder_open(jpeg_handle_t *handle){"
      ],
      [
        996,
        "    return taco_jenc_create(handle);"
      ],
      [
        997,
        "}"
      ]
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "∅ 无上层调用\n(0 AST callers)",
      "summary": "全仓 Clang AST 与跨项目扫描检出 0 个上层调用方 (standalone)",
      "triggerSteps": [],
      "libs": [],
      "targetLabel": "0 上层调用方"
    }
  },
  "taco_jenc_interface_c:jpeg_encoder_encode": {
    "fn": "jpeg_encoder_encode",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 999,
    "endLine": 1002,
    "sig": "tacoEncRet jpeg_encoder_encode(jpeg_handle_t *handle, jpeg_config_t *config)",
    "originKind": "standalone",
    "callers": [],
    "callees": [
      "taco_jenc_encode"
    ],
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
    ],
    "lines": [
      [
        999,
        "tacoEncRet jpeg_encoder_encode(jpeg_handle_t *handle, jpeg_config_t *config) {"
      ],
      [
        1000,
        "    config->is_ffmpeg = 0;"
      ],
      [
        1001,
        "    return taco_jenc_encode(handle, config);"
      ],
      [
        1002,
        "}"
      ]
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "∅ 无上层调用\n(0 AST callers)",
      "summary": "全仓 Clang AST 与跨项目扫描检出 0 个上层调用方 (standalone)",
      "triggerSteps": [],
      "libs": [],
      "targetLabel": "0 上层调用方"
    }
  },
  "taco_jenc_interface_c:jpeg_encoder_close": {
    "fn": "jpeg_encoder_close",
    "file": "source/jpeg/taco_jenc_interface.c",
    "isKernel": false,
    "line": 1004,
    "endLine": 1006,
    "sig": "tacoEncRet jpeg_encoder_close(jpeg_handle_t *handle)",
    "originKind": "standalone",
    "callers": [],
    "callees": [
      "taco_jenc_destroy"
    ],
    "params": [
      {
        "name": "handle",
        "type": "jpeg_handle_t *",
        "val": "jfifSize,pool_id",
        "note": "JPEG 运行池与输出长度句柄",
        "structId": "jpeg_handle_t"
      }
    ],
    "lines": [
      [
        1004,
        "tacoEncRet jpeg_encoder_close(jpeg_handle_t *handle) {"
      ],
      [
        1005,
        "    return taco_jenc_destroy(handle);"
      ],
      [
        1006,
        "}"
      ]
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "∅ 无上层调用\n(0 AST callers)",
      "summary": "全仓 Clang AST 与跨项目扫描检出 0 个上层调用方 (standalone)",
      "triggerSteps": [],
      "libs": [],
      "targetLabel": "0 上层调用方"
    }
  },
  "h264_enc_api_c:H264EncGetApiVersion": {
    "fn": "H264EncGetApiVersion",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 109,
    "endLine": 118,
    "sig": "H264EncApiVersion H264EncGetApiVersion(void)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libenc24/linux_reference/test/h264/H264TestBench.c:302 -> H264EncGetApiVersion"
    ],
    "callees": [],
    "params": [],
    "lines": [
      [
        109,
        "H264EncApiVersion H264EncGetApiVersion(void)"
      ],
      [
        110,
        "{"
      ],
      [
        111,
        "    H264EncApiVersion ver;"
      ],
      [
        112,
        ""
      ],
      [
        113,
        "    ver.major = H264ENC_MAJOR_VERSION;"
      ],
      [
        114,
        "    ver.minor = H264ENC_MINOR_VERSION;"
      ],
      [
        115,
        ""
      ],
      [
        116,
        "    APITRACE(\"H264EncGetApiVersion# OK\");"
      ],
      [
        117,
        "    return ver;"
      ],
      [
        118,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264EncGetBuild": {
    "fn": "H264EncGetBuild",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 127,
    "endLine": 137,
    "sig": "H264EncBuild H264EncGetBuild(unsigned int devid)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libenc24/linux_reference/test/h264/H264TestBench.c:2546 -> H264EncGetBuild",
      "libenc24/linux_reference/test/h264/H264TestBench.c:303 -> H264EncGetBuild"
    ],
    "callees": [
      "EWLReadAsicID"
    ],
    "params": [
      {
        "name": "devid",
        "type": "unsigned int",
        "val": "live(devid)",
        "note": "C 原生签名形参: unsigned int devid"
      }
    ],
    "lines": [
      [
        127,
        "H264EncBuild H264EncGetBuild(unsigned int devid)"
      ],
      [
        128,
        "{"
      ],
      [
        129,
        "    H264EncBuild ver;"
      ],
      [
        130,
        ""
      ],
      [
        131,
        "    ver.swBuild = H264ENC_SW_BUILD;"
      ],
      [
        132,
        "    ver.hwBuild = EWLReadAsicID(devid);"
      ],
      [
        133,
        ""
      ],
      [
        134,
        "    APITRACE(\"H264EncGetBuild# OK\");"
      ],
      [
        135,
        ""
      ],
      [
        136,
        "    return (ver);"
      ],
      [
        137,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264EncInit": {
    "fn": "H264EncInit",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 148,
    "endLine": 212,
    "sig": "H264EncRet H264EncInit(const H264EncConfig * pEncCfg, H264EncInst * instAddr, unsigned int devid)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco_venc_api.c:create_h264_encoder() [&H264EncInit callback]"
    ],
    "callees": [
      "EWLReadAsicID",
      "H264CheckCfg",
      "H264Init"
    ],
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
    ],
    "lines": [
      [
        148,
        "H264EncRet H264EncInit(const H264EncConfig * pEncCfg, H264EncInst * instAddr,"
      ],
      [
        149,
        "    unsigned int devid)"
      ],
      [
        150,
        "{"
      ],
      [
        151,
        "    H264EncRet ret;"
      ],
      [
        152,
        "    h264Instance_s *pEncInst = NULL;"
      ],
      [
        153,
        ""
      ],
      [
        154,
        "    APITRACE(\"H264EncInit#\");"
      ],
      [
        155,
        "    APITRACEPARAM(\"streamType\", pEncCfg->streamType);"
      ],
      [
        156,
        "    APITRACEPARAM(\"viewMode\", pEncCfg->viewMode);"
      ],
      [
        157,
        "    APITRACEPARAM(\"level\", pEncCfg->level);"
      ],
      [
        158,
        "    APITRACEPARAM(\"refFrameAmount\", pEncCfg->refFrameAmount);"
      ],
      [
        159,
        "    APITRACEPARAM(\"width\", pEncCfg->width);"
      ],
      [
        160,
        "    APITRACEPARAM(\"height\", pEncCfg->height);"
      ],
      [
        161,
        "    APITRACEPARAM(\"frameRateNum\", pEncCfg->frameRateNum);"
      ],
      [
        162,
        "    APITRACEPARAM(\"frameRateDenom\", pEncCfg->frameRateDenom);"
      ],
      [
        163,
        "    APITRACEPARAM(\"scaledWidth\", pEncCfg->scaledWidth);"
      ],
      [
        164,
        "    APITRACEPARAM(\"scaledHeight\", pEncCfg->scaledHeight);"
      ],
      [
        165,
        ""
      ],
      [
        166,
        "    /* check that right shift on negative numbers is performed signed */"
      ],
      [
        167,
        "    /*lint -save -e* following check causes multiple lint messages */"
      ],
      [
        168,
        "#if (((-1) >> 1) != (-1))"
      ],
      [
        169,
        "#error Right bit-shifting (>>) does not preserve the sign"
      ],
      [
        170,
        "#endif"
      ],
      [
        171,
        "    /*lint -restore */"
      ],
      [
        172,
        ""
      ],
      [
        173,
        "    /* Check for illegal inputs */"
      ],
      [
        174,
        "    if(pEncCfg == NULL || instAddr == NULL)"
      ],
      [
        175,
        "    {"
      ],
      [
        176,
        "        APITRACE(\"H264EncInit: ERROR Null argument\");"
      ],
      [
        177,
        "        return H264ENC_NULL_ARGUMENT;"
      ],
      [
        178,
        "    }"
      ],
      [
        179,
        ""
      ],
      [
        180,
        "    /* Check for correct HW */"
      ],
      [
        181,
        "    if ((EWLReadAsicID(devid) & HW_ID_MASK) != HW_ID)"
      ],
      [
        182,
        "    {"
      ],
      [
        183,
        "        APITRACE(\"H264EncInit: ERROR Invalid HW ID\");"
      ],
      [
        184,
        "        return H264ENC_ERROR;"
      ],
      [
        185,
        "    }"
      ],
      [
        186,
        ""
      ],
      [
        187,
        "    /* Check that configuration is valid */"
      ],
      [
        188,
        "    if(H264CheckCfg(pEncCfg, devid) == ENCHW_NOK)"
      ],
      [
        189,
        "    {"
      ],
      [
        190,
        "        APITRACE(\"H264EncInit: ERROR Invalid configuration\");"
      ],
      [
        191,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        192,
        "    }"
      ],
      [
        193,
        ""
      ],
      [
        194,
        "    /* Initialize encoder instance and allocate memories */"
      ],
      [
        195,
        "    ret = H264Init(pEncCfg, &pEncInst, devid);"
      ],
      [
        196,
        ""
      ],
      [
        197,
        "    if(ret != H264ENC_OK)"
      ],
      [
        198,
        "    {"
      ],
      [
        199,
        "        APITRACE(\"H264EncInit: ERROR Initialization failed\");"
      ],
      [
        200,
        "        return ret;"
      ],
      [
        201,
        "    }"
      ],
      [
        202,
        ""
      ],
      [
        203,
        "    /* Status == INIT   Initialization succesful */"
      ],
      [
        204,
        "    pEncInst->encStatus = H264ENCSTAT_INIT;"
      ],
      [
        205,
        ""
      ],
      [
        206,
        "    pEncInst->inst = pEncInst;  /* used as checksum */"
      ],
      [
        207,
        ""
      ],
      [
        208,
        "    *instAddr = (H264EncInst) pEncInst;"
      ],
      [
        209,
        ""
      ],
      [
        210,
        "    APITRACE(\"H264EncInit: OK\");"
      ],
      [
        211,
        "    return H264ENC_OK;"
      ],
      [
        212,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264EncRelease": {
    "fn": "H264EncRelease",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 222,
    "endLine": 249,
    "sig": "H264EncRet H264EncRelease(H264EncInst inst)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:415 -> ta_venc_destroy)",
      "taco_venc_api.c:taco_venc_destroy_chn() [&H264EncRelease callback]",
      "taco_venc_api.c:create_h264_encoder() [&H264EncRelease callback]"
    ],
    "callees": [
      "H264Shutdown"
    ],
    "params": [
      {
        "name": "inst",
        "type": "H264EncInst",
        "val": "live(inst)",
        "note": "C 原生签名形参: H264EncInst inst"
      }
    ],
    "lines": [
      [
        222,
        "H264EncRet H264EncRelease(H264EncInst inst)"
      ],
      [
        223,
        "{"
      ],
      [
        224,
        "    h264Instance_s *pEncInst = (h264Instance_s *) inst;"
      ],
      [
        225,
        ""
      ],
      [
        226,
        "    APITRACE(\"H264EncRelease#\");"
      ],
      [
        227,
        ""
      ],
      [
        228,
        "    /* Check for illegal inputs */"
      ],
      [
        229,
        "    if(pEncInst == NULL)"
      ],
      [
        230,
        "    {"
      ],
      [
        231,
        "        APITRACE(\"H264EncRelease: ERROR Null argument\");"
      ],
      [
        232,
        "        return H264ENC_NULL_ARGUMENT;"
      ],
      [
        233,
        "    }"
      ],
      [
        234,
        ""
      ],
      [
        235,
        "    /* Check for existing instance */"
      ],
      [
        236,
        "    if(pEncInst->inst != pEncInst)"
      ],
      [
        237,
        "    {"
      ],
      [
        238,
        "        APITRACE(\"H264EncRelease: ERROR Invalid instance\");"
      ],
      [
        239,
        "        return H264ENC_INSTANCE_ERROR;"
      ],
      [
        240,
        "    }"
      ],
      [
        241,
        ""
      ],
      [
        242,
        "#ifdef TRACE_STREAM"
      ],
      [
        243,
        "    EncCloseStreamTrace();"
      ],
      [
        244,
        "#endif"
      ],
      [
        245,
        "    H264Shutdown(pEncInst);"
      ],
      [
        246,
        ""
      ],
      [
        247,
        "    APITRACE(\"H264EncRelease: OK\");"
      ],
      [
        248,
        "    return H264ENC_OK;"
      ],
      [
        249,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:PpRelease": {
    "fn": "PpRelease",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 259,
    "endLine": 286,
    "sig": "H264EncRet PpRelease(H264EncInst inst)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:415 -> ta_venc_destroy)",
      "taco_venc_api.c:taco_venc_destroy_chn() [&PpRelease callback]"
    ],
    "callees": [
      "PpShutdown"
    ],
    "params": [
      {
        "name": "inst",
        "type": "H264EncInst",
        "val": "live(inst)",
        "note": "C 原生签名形参: H264EncInst inst"
      }
    ],
    "lines": [
      [
        259,
        "H264EncRet PpRelease(H264EncInst inst)"
      ],
      [
        260,
        "{"
      ],
      [
        261,
        "    h264Instance_s *pEncInst = (h264Instance_s *) inst;"
      ],
      [
        262,
        ""
      ],
      [
        263,
        "    APITRACE(\"H264EncRelease#\");"
      ],
      [
        264,
        ""
      ],
      [
        265,
        "    /* Check for illegal inputs */"
      ],
      [
        266,
        "    if(pEncInst == NULL)"
      ],
      [
        267,
        "    {"
      ],
      [
        268,
        "        APITRACE(\"H264EncRelease: ERROR Null argument\");"
      ],
      [
        269,
        "        return H264ENC_NULL_ARGUMENT;"
      ],
      [
        270,
        "    }"
      ],
      [
        271,
        ""
      ],
      [
        272,
        "    /* Check for existing instance */"
      ],
      [
        273,
        "    if(pEncInst->inst != pEncInst)"
      ],
      [
        274,
        "    {"
      ],
      [
        275,
        "        APITRACE(\"H264EncRelease: ERROR Invalid instance\");"
      ],
      [
        276,
        "        return H264ENC_INSTANCE_ERROR;"
      ],
      [
        277,
        "    }"
      ],
      [
        278,
        ""
      ],
      [
        279,
        "#ifdef TRACE_STREAM"
      ],
      [
        280,
        "    EncCloseStreamTrace();"
      ],
      [
        281,
        "#endif"
      ],
      [
        282,
        "    PpShutdown(pEncInst);"
      ],
      [
        283,
        ""
      ],
      [
        284,
        "    APITRACE(\"H264EncRelease: OK\");"
      ],
      [
        285,
        "    return H264ENC_OK;"
      ],
      [
        286,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264EncSetCodingCtrl": {
    "fn": "H264EncSetCodingCtrl",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 299,
    "endLine": 579,
    "sig": "H264EncRet H264EncSetCodingCtrl(H264EncInst inst, const H264EncCodingCtrl * pCodeParams)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:227 -> ta_venc_set_speed)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:230 -> ta_venc_set_speed)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco_venc_api.c:create_h264_encoder() [&H264EncSetCodingCtrl callback]",
      "taco_venc_api.c:taco_venc_set_speed() [&H264EncSetCodingCtrl callback]"
    ],
    "callees": [
      "H264SpsSetVuiAspectRatio",
      "H264SpsSetVuiVideoInfo"
    ],
    "params": [
      {
        "name": "inst",
        "type": "H264EncInst",
        "val": "live(inst)",
        "note": "C 原生签名形参: H264EncInst inst"
      },
      {
        "name": "pCodeParams",
        "type": "const H264EncCodingCtrl *",
        "val": "live(pCodeParams)",
        "note": "C 原生签名形参: const H264EncCodingCtrl * pCodeParams"
      }
    ],
    "lines": [
      [
        299,
        "H264EncRet H264EncSetCodingCtrl(H264EncInst inst,"
      ],
      [
        300,
        "                                const H264EncCodingCtrl * pCodeParams)"
      ],
      [
        301,
        "{"
      ],
      [
        302,
        "    h264Instance_s *pEncInst = (h264Instance_s *) inst;"
      ],
      [
        303,
        "    regValues_s *regs = &pEncInst->asic.regs;"
      ],
      [
        304,
        ""
      ],
      [
        305,
        "    APITRACE(\"H264EncSetCodingCtrl#\");"
      ],
      [
        306,
        "    APITRACEPARAM(\"sliceSize\", pCodeParams->sliceSize);"
      ],
      [
        307,
        "    APITRACEPARAM(\"seiMessages\", pCodeParams->seiMessages);"
      ],
      [
        308,
        "    APITRACEPARAM(\"idrHeader\", pCodeParams->idrHeader);"
      ],
      [
        309,
        "    APITRACEPARAM(\"videoFullRange\", pCodeParams->videoFullRange);"
      ],
      [
        310,
        "    APITRACEPARAM(\"constrainedIntraPrediction\", pCodeParams->constrainedIntraPrediction);"
      ],
      [
        311,
        "    APITRACEPARAM(\"disableDeblockingFilter\", pCodeParams->disableDeblockingFilter);"
      ],
      [
        312,
        "    APITRACEPARAM(\"sampleAspectRatioWidth\", pCodeParams->sampleAspectRatioWidth);"
      ],
      [
        313,
        "    APITRACEPARAM(\"sampleAspectRatioHeight\", pCodeParams->sampleAspectRatioHeight);"
      ],
      [
        314,
        "    APITRACEPARAM(\"enableCabac\", pCodeParams->enableCabac);"
      ],
      [
        315,
        "    APITRACEPARAM(\"cabacInitIdc\", pCodeParams->cabacInitIdc);"
      ],
      [
        316,
        "    APITRACEPARAM(\"transform8x8Mode\", pCodeParams->transform8x8Mode);"
      ],
      [
        317,
        "    APITRACEPARAM(\"quarterPixelMv\", pCodeParams->quarterPixelMv);"
      ],
      [
        318,
        "    APITRACEPARAM(\"cirStart\", pCodeParams->cirStart);"
      ],
      [
        319,
        "    APITRACEPARAM(\"cirInterval\", pCodeParams->cirInterval);"
      ],
      [
        320,
        "    APITRACEPARAM(\"intraSliceMap1\", pCodeParams->intraSliceMap1);"
      ],
      [
        321,
        "    APITRACEPARAM(\"intraSliceMap2\", pCodeParams->intraSliceMap2);"
      ],
      [
        322,
        "    APITRACEPARAM(\"intraSliceMap3\", pCodeParams->intraSliceMap3);"
      ],
      [
        323,
        "    APITRACEPARAM(\"intraArea.enable\", pCodeParams->intraArea.enable);"
      ],
      [
        324,
        "    APITRACEPARAM(\"intraArea.top\", pCodeParams->intraArea.top);"
      ],
      [
        325,
        "    APITRACEPARAM(\"intraArea.bottom\", pCodeParams->intraArea.bottom);"
      ],
      [
        326,
        "    APITRACEPARAM(\"intraArea.left\", pCodeParams->intraArea.left);"
      ],
      [
        327,
        "    APITRACEPARAM(\"intraArea.right\", pCodeParams->intraArea.right);"
      ],
      [
        328,
        "    APITRACEPARAM(\"roi1Area.enable\", pCodeParams->roi1Area.enable);"
      ],
      [
        329,
        "    APITRACEPARAM(\"roi1Area.top\", pCodeParams->roi1Area.top);"
      ],
      [
        330,
        "    APITRACEPARAM(\"roi1Area.bottom\", pCodeParams->roi1Area.bottom);"
      ],
      [
        331,
        "    APITRACEPARAM(\"roi1Area.left\", pCodeParams->roi1Area.left);"
      ],
      [
        332,
        "    APITRACEPARAM(\"roi1Area.right\", pCodeParams->roi1Area.right);"
      ],
      [
        333,
        "    APITRACEPARAM(\"roi2Area.enable\", pCodeParams->roi2Area.enable);"
      ],
      [
        334,
        "    APITRACEPARAM(\"roi2Area.top\", pCodeParams->roi2Area.top);"
      ],
      [
        335,
        "    APITRACEPARAM(\"roi2Area.bottom\", pCodeParams->roi2Area.bottom);"
      ],
      [
        336,
        "    APITRACEPARAM(\"roi2Area.left\", pCodeParams->roi2Area.left);"
      ],
      [
        337,
        "    APITRACEPARAM(\"roi2Area.right\", pCodeParams->roi2Area.right);"
      ],
      [
        338,
        "    APITRACEPARAM(\"roi1DeltaQp\", pCodeParams->roi1DeltaQp);"
      ],
      [
        339,
        "    APITRACEPARAM(\"roi2DeltaQp\", pCodeParams->roi2DeltaQp);"
      ],
      [
        340,
        "    APITRACEPARAM(\"adaptiveRoi\", pCodeParams->adaptiveRoi);"
      ],
      [
        341,
        "    APITRACEPARAM(\"adaptiveRoiColor\", pCodeParams->adaptiveRoiColor);"
      ],
      [
        342,
        "    APITRACEPARAM(\"fieldOrder\", pCodeParams->fieldOrder);"
      ],
      [
        343,
        "    APITRACEPARAM(\"gdrDuration\", pCodeParams->gdrDuration);"
      ],
      [
        344,
        ""
      ],
      [
        345,
        "    /* Check for illegal inputs */"
      ],
      [
        346,
        "    if((pEncInst == NULL) || (pCodeParams == NULL))"
      ],
      [
        347,
        "    {"
      ],
      [
        348,
        "        APITRACE(\"H264EncSetCodingCtrl: ERROR Null argument\");"
      ],
      [
        349,
        "        return H264ENC_NULL_ARGUMENT;"
      ],
      [
        350,
        "    }"
      ],
      [
        351,
        ""
      ],
      [
        352,
        "    /* Check for existing instance */"
      ],
      [
        353,
        "    if(pEncInst->inst != pEncInst)"
      ],
      [
        354,
        "    {"
      ],
      [
        355,
        "        APITRACE(\"H264EncSetCodingCtrl: ERROR Invalid instance\");"
      ],
      [
        356,
        "        return H264ENC_INSTANCE_ERROR;"
      ],
      [
        357,
        "    }"
      ],
      [
        358,
        ""
      ],
      [
        359,
        "    /* Check for invalid values */"
      ],
      [
        360,
        "    if(pCodeParams->sliceSize > pEncInst->mbPerCol)"
      ],
      [
        361,
        "    {"
      ],
      [
        362,
        "        APITRACE(\"H264EncSetCodingCtrl: ERROR Invalid sliceSize\");"
      ],
      [
        363,
        "        return H264ENC_INVALID_ARGUMENT;"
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
        "    if(pCodeParams->cirStart > pEncInst->mbPerFrame ||"
      ],
      [
        367,
        "       pCodeParams->cirInterval > pEncInst->mbPerFrame)"
      ],
      [
        368,
        "    {"
      ],
      [
        369,
        "        APITRACE(\"H264EncSetCodingCtrl: ERROR Invalid CIR value\");"
      ],
      [
        370,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        371,
        "    }"
      ],
      [
        372,
        ""
      ],
      [
        373,
        "    if(pCodeParams->intraArea.enable) {"
      ],
      [
        374,
        "        if(!(pCodeParams->intraArea.top <= pCodeParams->intraArea.bottom &&"
      ],
      [
        375,
        "           pCodeParams->intraArea.bottom < pEncInst->mbPerCol &&"
      ],
      [
        376,
        "           pCodeParams->intraArea.left <= pCodeParams->intraArea.right &&"
      ],
      [
        377,
        "           pCodeParams->intraArea.right < pEncInst->mbPerRow) || (pCodeParams->gdrDuration > 0))"
      ],
      [
        378,
        "        {"
      ],
      [
        379,
        "            APITRACE(\"H264EncSetCodingCtrl: ERROR Invalid intraArea\");"
      ],
      [
        380,
        "            return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        381,
        "        }"
      ],
      [
        382,
        "    }"
      ],
      [
        383,
        ""
      ],
      [
        384,
        "    if(pCodeParams->roi1Area.enable) {"
      ],
      [
        385,
        "        if(!(pCodeParams->roi1Area.top <= pCodeParams->roi1Area.bottom &&"
      ],
      [
        386,
        "           pCodeParams->roi1Area.bottom < pEncInst->mbPerCol &&"
      ],
      [
        387,
        "           pCodeParams->roi1Area.left <= pCodeParams->roi1Area.right &&"
      ],
      [
        388,
        "           pCodeParams->roi1Area.right < pEncInst->mbPerRow) || (pCodeParams->gdrDuration > 0))"
      ],
      [
        389,
        "        {"
      ],
      [
        390,
        "            APITRACE(\"H264EncSetCodingCtrl: ERROR Invalid roi1Area\");"
      ],
      [
        391,
        "            return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        392,
        "        }"
      ],
      [
        393,
        "    }"
      ],
      [
        394,
        ""
      ],
      [
        395,
        "    if(pCodeParams->roi2Area.enable) {"
      ],
      [
        396,
        "        if(!(pCodeParams->roi2Area.top <= pCodeParams->roi2Area.bottom &&"
      ],
      [
        397,
        "           pCodeParams->roi2Area.bottom < pEncInst->mbPerCol &&"
      ],
      [
        398,
        "           pCodeParams->roi2Area.left <= pCodeParams->roi2Area.right &&"
      ],
      [
        399,
        "           pCodeParams->roi2Area.right < pEncInst->mbPerRow))"
      ],
      [
        400,
        "        {"
      ],
      [
        401,
        "            APITRACE(\"H264EncSetCodingCtrl: ERROR Invalid roi2Area\");"
      ],
      [
        402,
        "            return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        403,
        "        }"
      ],
      [
        404,
        "    }"
      ],
      [
        405,
        ""
      ],
      [
        406,
        "    if(pCodeParams->roi1DeltaQp < -15 ||"
      ],
      [
        407,
        "       pCodeParams->roi1DeltaQp > 0 ||"
      ],
      [
        408,
        "       pCodeParams->roi2DeltaQp < -15 ||"
      ],
      [
        409,
        "       pCodeParams->roi2DeltaQp > 0 ||"
      ],
      [
        410,
        "       pCodeParams->adaptiveRoi < -51 ||"
      ],
      [
        411,
        "       pCodeParams->adaptiveRoi > 0)"
      ],
      [
        412,
        "    {"
      ],
      [
        413,
        "        APITRACE(\"H264EncSetCodingCtrl: ERROR Invalid ROI delta QP\");"
      ],
      [
        414,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        415,
        "    }"
      ],
      [
        416,
        ""
      ],
      [
        417,
        "    /* Check status, only slice size, CIR & ROI allowed to change after start */"
      ],
      [
        418,
        "    if(pEncInst->encStatus != H264ENCSTAT_INIT)"
      ],
      [
        419,
        "    {"
      ],
      [
        420,
        "        goto set_slice_size;"
      ],
      [
        421,
        "    }"
      ],
      [
        422,
        ""
      ],
      [
        423,
        "    if(pCodeParams->constrainedIntraPrediction > 1 ||"
      ],
      [
        424,
        "       pCodeParams->disableDeblockingFilter > 2 ||"
      ],
      [
        425,
        "       pCodeParams->enableCabac > 2 ||"
      ],
      [
        426,
        "       pCodeParams->transform8x8Mode > 2 ||"
      ],
      [
        427,
        "       pCodeParams->quarterPixelMv > 2 ||"
      ],
      [
        428,
        "       pCodeParams->seiMessages > 1 ||"
      ],
      [
        429,
        "       pCodeParams->idrHeader > 1 ||"
      ],
      [
        430,
        "       pCodeParams->videoFullRange > 1)"
      ],
      [
        431,
        "    {"
      ],
      [
        432,
        "        APITRACE(\"H264EncSetCodingCtrl: ERROR Invalid enable/disable\");"
      ],
      [
        433,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        434,
        "    }"
      ],
      [
        435,
        ""
      ],
      [
        436,
        "    if(pCodeParams->sampleAspectRatioWidth > 65535 ||"
      ],
      [
        437,
        "       pCodeParams->sampleAspectRatioHeight > 65535)"
      ],
      [
        438,
        "    {"
      ],
      [
        439,
        "        APITRACE(\"H264EncSetCodingCtrl: ERROR Invalid sampleAspectRatio\");"
      ],
      [
        440,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        441,
        "    }"
      ],
      [
        442,
        ""
      ],
      [
        443,
        "    if(pCodeParams->cabacInitIdc > 2)"
      ],
      [
        444,
        "    {"
      ],
      [
        445,
        "        APITRACE(\"H264EncSetCodingCtrl: ERROR Invalid cabacInitIdc\");"
      ],
      [
        446,
        "        return H264ENC_INVALID_ARGUMENT;"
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
        "    /* Configure the values */"
      ],
      [
        450,
        "    if(pCodeParams->constrainedIntraPrediction == 0)"
      ],
      [
        451,
        "        pEncInst->picParameterSet.constIntraPred = ENCHW_NO;"
      ],
      [
        452,
        "    else"
      ],
      [
        453,
        "        pEncInst->picParameterSet.constIntraPred = ENCHW_YES;"
      ],
      [
        454,
        ""
      ],
      [
        455,
        "    /* filter control header always present */"
      ],
      [
        456,
        "    pEncInst->picParameterSet.deblockingFilterControlPresent = ENCHW_YES;"
      ],
      [
        457,
        "    pEncInst->slice.disableDeblocking = pCodeParams->disableDeblockingFilter;"
      ],
      [
        458,
        ""
      ],
      [
        459,
        "    pEncInst->picParameterSet.enableCabac = pCodeParams->enableCabac;"
      ],
      [
        460,
        "    pEncInst->slice.cabacInitIdc = pCodeParams->cabacInitIdc;"
      ],
      [
        461,
        ""
      ],
      [
        462,
        "    /* cavlc -> long-term ref pics disabled */"
      ],
      [
        463,
        "    if (pCodeParams->enableCabac == 0 &&"
      ],
      [
        464,
        "        pEncInst->seqParameterSet.numRefFrames > 1 && !pEncInst->interlaced)"
      ],
      [
        465,
        "    {"
      ],
      [
        466,
        "        pEncInst->seqParameterSet.numRefFrames = 1;"
      ],
      [
        467,
        "        pEncInst->picBuffer.size = 1;"
      ],
      [
        468,
        "    }"
      ],
      [
        469,
        "    if(((pCodeParams->gdrDuration > 0) &&"
      ],
      [
        470,
        "        (pEncInst->seqParameterSet.numRefFrames > 1) &&"
      ],
      [
        471,
        "        (!pEncInst->interlaced)))"
      ],
      [
        472,
        "    {"
      ],
      [
        473,
        "        APITRACE(\"H264EncSetCodingCtrl: ERROR Invalid gdr parameters\");"
      ],
      [
        474,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        475,
        "    }"
      ],
      [
        476,
        ""
      ],
      [
        477,
        "    /* 8x8 mode: 2=enable, 1=adaptive (720p or bigger frame) */"
      ],
      [
        478,
        "    if ((pCodeParams->transform8x8Mode == 2) ||"
      ],
      [
        479,
        "        ((pCodeParams->transform8x8Mode == 1) &&"
      ],
      [
        480,
        "         (pEncInst->mbPerFrame >= 3600)))"
      ],
      [
        481,
        "    {"
      ],
      [
        482,
        "        pEncInst->picParameterSet.transform8x8Mode = ENCHW_YES;"
      ],
      [
        483,
        "    }"
      ],
      [
        484,
        ""
      ],
      [
        485,
        "    H264SpsSetVuiAspectRatio(&pEncInst->seqParameterSet,"
      ],
      [
        486,
        "                             pCodeParams->sampleAspectRatioWidth,"
      ],
      [
        487,
        "                             pCodeParams->sampleAspectRatioHeight);"
      ],
      [
        488,
        ""
      ],
      [
        489,
        "    H264SpsSetVuiVideoInfo(&pEncInst->seqParameterSet,"
      ],
      [
        490,
        "                           pCodeParams->videoFullRange);"
      ],
      [
        491,
        ""
      ],
      [
        492,
        "    /* SEI messages are written in the beginning of each frame */"
      ],
      [
        493,
        "    if(pCodeParams->seiMessages)"
      ],
      [
        494,
        "        pEncInst->rateControl.sei.enabled = ENCHW_YES;"
      ],
      [
        495,
        "    else"
      ],
      [
        496,
        "        pEncInst->rateControl.sei.enabled = ENCHW_NO;"
      ],
      [
        497,
        ""
      ],
      [
        498,
        "  set_slice_size:"
      ],
      [
        499,
        "    /* Slice size is set in macroblock rows => convert to macroblocks */"
      ],
      [
        500,
        "    pEncInst->slice.sliceSize = pCodeParams->sliceSize * pEncInst->mbPerRow;"
      ],
      [
        501,
        "    pEncInst->slice.fieldOrder = pCodeParams->fieldOrder ? 1 : 0;"
      ],
      [
        502,
        ""
      ],
      [
        503,
        "    pEncInst->slice.quarterPixelMv = pCodeParams->quarterPixelMv;"
      ],
      [
        504,
        ""
      ],
      [
        505,
        "    /* SPS/PPSheader written to each IDR or in the beginning of sequence */"
      ],
      [
        506,
        "    if(pCodeParams->idrHeader)"
      ],
      [
        507,
        "        pEncInst->idrHdr = ENCHW_YES;"
      ],
      [
        508,
        "    else"
      ],
      [
        509,
        "        pEncInst->idrHdr = ENCHW_NO;"
      ],
      [
        510,
        ""
      ],
      [
        511,
        "    /* Set CIR, intra forcing and ROI parameters */"
      ],
      [
        512,
        "    regs->cirStart = pCodeParams->cirStart;"
      ],
      [
        513,
        "    regs->cirInterval = pCodeParams->cirInterval;"
      ],
      [
        514,
        "    pEncInst->intraSliceMap[0] = pCodeParams->intraSliceMap1;"
      ],
      [
        515,
        "    pEncInst->intraSliceMap[1] = pCodeParams->intraSliceMap2;"
      ],
      [
        516,
        "    pEncInst->intraSliceMap[2] = pCodeParams->intraSliceMap3;"
      ],
      [
        517,
        "    if (pCodeParams->intraArea.enable) {"
      ],
      [
        518,
        "        regs->intraAreaTop = pCodeParams->intraArea.top;"
      ]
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
    }
  },
  "h264_enc_api_c:H264EncGetCodingCtrl": {
    "fn": "H264EncGetCodingCtrl",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 590,
    "endLine": 664,
    "sig": "H264EncRet H264EncGetCodingCtrl(H264EncInst inst, H264EncCodingCtrl * pCodeParams)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:227 -> ta_venc_set_speed)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:230 -> ta_venc_set_speed)",
      "taco_venc_api.c:taco_venc_set_speed() [&H264EncGetCodingCtrl callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "inst",
        "type": "H264EncInst",
        "val": "live(inst)",
        "note": "C 原生签名形参: H264EncInst inst"
      },
      {
        "name": "pCodeParams",
        "type": "H264EncCodingCtrl *",
        "val": "live(pCodeParams)",
        "note": "C 原生签名形参: H264EncCodingCtrl * pCodeParams"
      }
    ],
    "lines": [
      [
        590,
        "H264EncRet H264EncGetCodingCtrl(H264EncInst inst,"
      ],
      [
        591,
        "                                H264EncCodingCtrl * pCodeParams)"
      ],
      [
        592,
        "{"
      ],
      [
        593,
        "    h264Instance_s *pEncInst = (h264Instance_s *) inst;"
      ],
      [
        594,
        "    regValues_s *regs = &pEncInst->asic.regs;"
      ],
      [
        595,
        ""
      ],
      [
        596,
        "    APITRACE(\"H264EncGetCodingCtrl#\");"
      ],
      [
        597,
        ""
      ],
      [
        598,
        "    /* Check for illegal inputs */"
      ],
      [
        599,
        "    if((pEncInst == NULL) || (pCodeParams == NULL))"
      ],
      [
        600,
        "    {"
      ],
      [
        601,
        "        APITRACE(\"H264EncGetCodingCtrl: ERROR Null argument\");"
      ],
      [
        602,
        "        return H264ENC_NULL_ARGUMENT;"
      ],
      [
        603,
        "    }"
      ],
      [
        604,
        ""
      ],
      [
        605,
        "    /* Check for existing instance */"
      ],
      [
        606,
        "    if(pEncInst->inst != pEncInst)"
      ],
      [
        607,
        "    {"
      ],
      [
        608,
        "        APITRACE(\"H264EncGetCodingCtrl: ERROR Invalid instance\");"
      ],
      [
        609,
        "        return H264ENC_INSTANCE_ERROR;"
      ],
      [
        610,
        "    }"
      ],
      [
        611,
        ""
      ],
      [
        612,
        "    /* Get values */"
      ],
      [
        613,
        "    pCodeParams->constrainedIntraPrediction ="
      ],
      [
        614,
        "        (pEncInst->picParameterSet.constIntraPred == ENCHW_NO) ? 0 : 1;"
      ],
      [
        615,
        ""
      ],
      [
        616,
        "    /* Slice size from macroblocks to macroblock rows */"
      ],
      [
        617,
        "    pCodeParams->sliceSize = pEncInst->slice.sliceSize / pEncInst->mbPerRow;"
      ],
      [
        618,
        "    pCodeParams->fieldOrder = pEncInst->slice.fieldOrder;"
      ],
      [
        619,
        ""
      ],
      [
        620,
        "    pCodeParams->seiMessages ="
      ],
      [
        621,
        "        (pEncInst->rateControl.sei.enabled == ENCHW_YES) ? 1 : 0;"
      ],
      [
        622,
        "    pCodeParams->idrHeader ="
      ],
      [
        623,
        "        (pEncInst->idrHdr == ENCHW_YES) ? 1 : 0;"
      ],
      [
        624,
        "    pCodeParams->videoFullRange ="
      ],
      [
        625,
        "        (pEncInst->seqParameterSet.vui.videoFullRange == ENCHW_YES) ? 1 : 0;"
      ],
      [
        626,
        "    pCodeParams->sampleAspectRatioWidth ="
      ],
      [
        627,
        "        pEncInst->seqParameterSet.vui.sarWidth;"
      ],
      [
        628,
        "    pCodeParams->sampleAspectRatioHeight ="
      ],
      [
        629,
        "        pEncInst->seqParameterSet.vui.sarHeight;"
      ],
      [
        630,
        "    pCodeParams->disableDeblockingFilter = pEncInst->slice.disableDeblocking;"
      ],
      [
        631,
        "    pCodeParams->enableCabac = pEncInst->picParameterSet.enableCabac;"
      ],
      [
        632,
        "    pCodeParams->cabacInitIdc = pEncInst->slice.cabacInitIdc;"
      ],
      [
        633,
        "    pCodeParams->transform8x8Mode = pEncInst->picParameterSet.transform8x8Mode;"
      ],
      [
        634,
        "    pCodeParams->quarterPixelMv = pEncInst->slice.quarterPixelMv;"
      ],
      [
        635,
        ""
      ],
      [
        636,
        "    pCodeParams->cirStart = regs->cirStart;"
      ],
      [
        637,
        "    pCodeParams->cirInterval = regs->cirInterval;"
      ],
      [
        638,
        "    pCodeParams->intraSliceMap1 = pEncInst->intraSliceMap[0];"
      ],
      [
        639,
        "    pCodeParams->intraSliceMap2 = pEncInst->intraSliceMap[1];"
      ],
      [
        640,
        "    pCodeParams->intraSliceMap3 = pEncInst->intraSliceMap[2];"
      ],
      [
        641,
        "    pCodeParams->intraArea.enable = regs->intraAreaTop < pEncInst->mbPerCol ? 1 : 0;"
      ],
      [
        642,
        "    pCodeParams->intraArea.top    = regs->intraAreaTop;"
      ],
      [
        643,
        "    pCodeParams->intraArea.left   = regs->intraAreaLeft;"
      ],
      [
        644,
        "    pCodeParams->intraArea.bottom = regs->intraAreaBottom;"
      ],
      [
        645,
        "    pCodeParams->intraArea.right  = regs->intraAreaRight;"
      ],
      [
        646,
        "    pCodeParams->roi1Area.enable = regs->roi1Top < pEncInst->mbPerCol ? 1 : 0;"
      ],
      [
        647,
        "    pCodeParams->roi1Area.top    = regs->roi1Top;"
      ],
      [
        648,
        "    pCodeParams->roi1Area.left   = regs->roi1Left;"
      ],
      [
        649,
        "    pCodeParams->roi1Area.bottom = regs->roi1Bottom;"
      ],
      [
        650,
        "    pCodeParams->roi1Area.right  = regs->roi1Right;"
      ],
      [
        651,
        "    pCodeParams->roi2Area.enable = regs->roi2Top < pEncInst->mbPerCol ? 1 : 0;"
      ],
      [
        652,
        "    pCodeParams->roi2Area.top    = regs->roi2Top;"
      ],
      [
        653,
        "    pCodeParams->roi2Area.left   = regs->roi2Left;"
      ],
      [
        654,
        "    pCodeParams->roi2Area.bottom = regs->roi2Bottom;"
      ],
      [
        655,
        "    pCodeParams->roi2Area.right  = regs->roi2Right;"
      ],
      [
        656,
        "    pCodeParams->roi1DeltaQp = -regs->roi1DeltaQp;"
      ],
      [
        657,
        "    pCodeParams->roi2DeltaQp = -regs->roi2DeltaQp;"
      ],
      [
        658,
        "    pCodeParams->adaptiveRoi       = pEncInst->preProcess.adaptiveRoi;"
      ],
      [
        659,
        "    pCodeParams->adaptiveRoiColor  = pEncInst->preProcess.adaptiveRoiColor;"
      ],
      [
        660,
        "    pCodeParams->gdrDuration = pEncInst->gdrEnabled ? pEncInst->gdrDuration : 0;"
      ],
      [
        661,
        ""
      ],
      [
        662,
        "    APITRACE(\"H264EncGetCodingCtrl: OK\");"
      ],
      [
        663,
        "    return H264ENC_OK;"
      ],
      [
        664,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264EncSetRateCtrl": {
    "fn": "H264EncSetRateCtrl",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 675,
    "endLine": 869,
    "sig": "H264EncRet H264EncSetRateCtrl(H264EncInst inst, const H264EncRateCtrl * pRateCtrl)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco_venc_api.c:create_h264_encoder() [&H264EncSetRateCtrl callback]"
    ],
    "callees": [
      "H264Calculate",
      "H264InitRc"
    ],
    "params": [
      {
        "name": "inst",
        "type": "H264EncInst",
        "val": "live(inst)",
        "note": "C 原生签名形参: H264EncInst inst"
      },
      {
        "name": "pRateCtrl",
        "type": "const H264EncRateCtrl *",
        "val": "live(pRateCtrl)",
        "note": "C 原生签名形参: const H264EncRateCtrl * pRateCtrl"
      }
    ],
    "lines": [
      [
        675,
        "H264EncRet H264EncSetRateCtrl(H264EncInst inst,"
      ],
      [
        676,
        "                              const H264EncRateCtrl * pRateCtrl)"
      ],
      [
        677,
        "{"
      ],
      [
        678,
        "    h264Instance_s *pEncInst = (h264Instance_s *) inst;"
      ],
      [
        679,
        "    h264RateControl_s *rc;"
      ],
      [
        680,
        "    int32_t prevBitrate;"
      ],
      [
        681,
        ""
      ],
      [
        682,
        "    uint32_t i, tmp;"
      ],
      [
        683,
        ""
      ],
      [
        684,
        "    APITRACE(\"H264EncSetRateCtrl#\");"
      ],
      [
        685,
        "    APITRACEPARAM(\"pictureRc\", pRateCtrl->pictureRc);"
      ],
      [
        686,
        "    APITRACEPARAM(\"mbRc\", pRateCtrl->mbRc);"
      ],
      [
        687,
        "    APITRACEPARAM(\"pictureSkip\", pRateCtrl->pictureSkip);"
      ],
      [
        688,
        "    APITRACEPARAM(\"qpHdr\", pRateCtrl->qpHdr);"
      ],
      [
        689,
        "    APITRACEPARAM(\"qpMin\", pRateCtrl->qpMin);"
      ],
      [
        690,
        "    APITRACEPARAM(\"qpMax\", pRateCtrl->qpMax);"
      ],
      [
        691,
        "    APITRACEPARAM(\"bitPerSecond\", pRateCtrl->bitPerSecond);"
      ],
      [
        692,
        "    APITRACEPARAM(\"gopLen\", pRateCtrl->gopLen);"
      ],
      [
        693,
        "    APITRACEPARAM(\"hrd\", pRateCtrl->hrd);"
      ],
      [
        694,
        "    APITRACEPARAM(\"hrdCpbSize\", pRateCtrl->hrdCpbSize);"
      ],
      [
        695,
        "    APITRACEPARAM(\"intraQpDelta\", pRateCtrl->intraQpDelta);"
      ],
      [
        696,
        "    APITRACEPARAM(\"fixedIntraQp\", pRateCtrl->fixedIntraQp);"
      ],
      [
        697,
        "    APITRACEPARAM(\"mbQpAdjustment\", pRateCtrl->mbQpAdjustment);"
      ],
      [
        698,
        "    APITRACEPARAM(\"longTermPicRate\", pRateCtrl->longTermPicRate);"
      ],
      [
        699,
        "    APITRACEPARAM(\"mbQpAutoBoost\", pRateCtrl->mbQpAutoBoost);"
      ],
      [
        700,
        ""
      ],
      [
        701,
        "    /* Check for illegal inputs */"
      ],
      [
        702,
        "    if((pEncInst == NULL) || (pRateCtrl == NULL))"
      ],
      [
        703,
        "    {"
      ],
      [
        704,
        "        APITRACE(\"H264EncSetRateCtrl: ERROR Null argument\");"
      ],
      [
        705,
        "        return H264ENC_NULL_ARGUMENT;"
      ],
      [
        706,
        "    }"
      ],
      [
        707,
        ""
      ],
      [
        708,
        "    /* Check for existing instance */"
      ],
      [
        709,
        "    if(pEncInst->inst != pEncInst)"
      ],
      [
        710,
        "    {"
      ],
      [
        711,
        "        APITRACE(\"H264EncSetRateCtrl: ERROR Invalid instance\");"
      ],
      [
        712,
        "        return H264ENC_INSTANCE_ERROR;"
      ],
      [
        713,
        "    }"
      ],
      [
        714,
        ""
      ],
      [
        715,
        "    rc = &pEncInst->rateControl;"
      ],
      [
        716,
        ""
      ],
      [
        717,
        "    /* after stream was started with HRD ON,"
      ],
      [
        718,
        "     * it is not allowed to change RC params */"
      ],
      [
        719,
        "    if(pEncInst->encStatus == H264ENCSTAT_START_FRAME && rc->hrd == ENCHW_YES)"
      ],
      [
        720,
        "    {"
      ],
      [
        721,
        "        APITRACE"
      ],
      [
        722,
        "            (\"H264EncSetRateCtrl: ERROR Stream started with HRD ON. Not allowed to change any parameters\");"
      ],
      [
        723,
        "        return H264ENC_INVALID_STATUS;"
      ],
      [
        724,
        "    }"
      ],
      [
        725,
        ""
      ],
      [
        726,
        "    /* Check for invalid input values */"
      ],
      [
        727,
        "    if(pRateCtrl->pictureRc > 1 ||"
      ],
      [
        728,
        "       pRateCtrl->mbRc > 1 || pRateCtrl->pictureSkip > 1 || pRateCtrl->hrd > 1)"
      ],
      [
        729,
        "    {"
      ],
      [
        730,
        "        APITRACE(\"H264EncSetRateCtrl: ERROR Invalid enable/disable value\");"
      ],
      [
        731,
        "        return H264ENC_INVALID_ARGUMENT;"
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
        "    if(pRateCtrl->qpHdr > 51 ||"
      ],
      [
        735,
        "       pRateCtrl->qpMin > 51 ||"
      ],
      [
        736,
        "       pRateCtrl->qpMax > 51 ||"
      ],
      [
        737,
        "       pRateCtrl->qpMax < pRateCtrl->qpMin)"
      ],
      [
        738,
        "    {"
      ],
      [
        739,
        "        APITRACE(\"H264EncSetRateCtrl: ERROR Invalid QP\");"
      ],
      [
        740,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        741,
        "    }"
      ],
      [
        742,
        ""
      ],
      [
        743,
        "    if((pRateCtrl->qpHdr != -1) &&"
      ],
      [
        744,
        "      (pRateCtrl->qpHdr < (int32_t)pRateCtrl->qpMin ||"
      ],
      [
        745,
        "       pRateCtrl->qpHdr > (int32_t)pRateCtrl->qpMax))"
      ],
      [
        746,
        "    {"
      ],
      [
        747,
        "        APITRACE(\"H264EncSetRateCtrl: ERROR QP out of range\");"
      ],
      [
        748,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        749,
        "    }"
      ],
      [
        750,
        "    if((uint32_t)(pRateCtrl->intraQpDelta + 51) > 102)"
      ],
      [
        751,
        "    {"
      ],
      [
        752,
        "        APITRACE(\"H264EncSetRateCtrl: ERROR intraQpDelta out of range\");"
      ],
      [
        753,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        754,
        "    }"
      ],
      [
        755,
        "    if(pRateCtrl->fixedIntraQp > 51)"
      ],
      [
        756,
        "    {"
      ],
      [
        757,
        "        APITRACE(\"H264EncSetRateCtrl: ERROR fixedIntraQp out of range\");"
      ],
      [
        758,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        759,
        "    }"
      ],
      [
        760,
        "    if(pRateCtrl->gopLen < 1 || pRateCtrl->gopLen > 300)"
      ],
      [
        761,
        "    {"
      ],
      [
        762,
        "        APITRACE(\"H264EncSetRateCtrl: ERROR Invalid GOP length\");"
      ],
      [
        763,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        764,
        "    }"
      ],
      [
        765,
        ""
      ],
      [
        766,
        "    /* Bitrate affects only when rate control is enabled */"
      ],
      [
        767,
        "    if((pRateCtrl->pictureRc ||"
      ],
      [
        768,
        "        pRateCtrl->pictureSkip || pRateCtrl->hrd) &&"
      ],
      [
        769,
        "       (pRateCtrl->bitPerSecond < 10000 ||"
      ],
      [
        770,
        "        pRateCtrl->bitPerSecond > H264ENC_MAX_BITRATE))"
      ],
      [
        771,
        "    {"
      ],
      [
        772,
        "        APITRACE(\"H264EncSetRateCtrl: ERROR Invalid bitPerSecond\");"
      ],
      [
        773,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        774,
        "    }"
      ],
      [
        775,
        ""
      ],
      [
        776,
        "    {"
      ],
      [
        777,
        "        uint32_t cpbSize = pRateCtrl->hrdCpbSize;"
      ],
      [
        778,
        "        uint32_t bps = pRateCtrl->bitPerSecond;"
      ],
      [
        779,
        "        uint32_t level = pEncInst->seqParameterSet.levelIdx;"
      ],
      [
        780,
        ""
      ],
      [
        781,
        "        /* Limit maximum bitrate based on resolution and frame rate */"
      ],
      [
        782,
        "        /* Saturates really high settings */"
      ],
      [
        783,
        "        /* bits per unpacked frame */"
      ],
      [
        784,
        "        tmp = 3 * 8 * pEncInst->mbPerFrame * 256 / 2;"
      ],
      [
        785,
        "        /* bits per second */"
      ],
      [
        786,
        "        tmp = H264Calculate(tmp, rc->outRateNum, rc->outRateDenom);"
      ],
      [
        787,
        "        if (bps > (tmp / 2))"
      ],
      [
        788,
        "            bps = tmp / 2;"
      ],
      [
        789,
        ""
      ],
      [
        790,
        "        if(cpbSize == 0)"
      ],
      [
        791,
        "            cpbSize = H264MaxCPBS[level];"
      ],
      [
        792,
        "        else if(cpbSize == (uint32_t) (-1))"
      ],
      [
        793,
        "            cpbSize = bps;"
      ],
      [
        794,
        ""
      ],
      [
        795,
        "        /* Limit minimum CPB size based on average bits per frame */"
      ],
      [
        796,
        "        tmp = H264Calculate(bps, rc->outRateDenom, rc->outRateNum);"
      ],
      [
        797,
        "        cpbSize = MAX(cpbSize, tmp);"
      ],
      [
        798,
        ""
      ],
      [
        799,
        "        /* cpbSize must be rounded so it is exactly the size written in stream */"
      ],
      [
        800,
        "        i = 0;"
      ],
      [
        801,
        "        tmp = cpbSize;"
      ],
      [
        802,
        "        while (4095 < (tmp >> (4 + i++)));"
      ],
      [
        803,
        ""
      ],
      [
        804,
        "        cpbSize = (tmp >> (4 + i)) << (4 + i);"
      ],
      [
        805,
        ""
      ],
      [
        806,
        "        /* if HRD is ON we have to obay all its limits */"
      ],
      [
        807,
        "        if(pRateCtrl->hrd != 0)"
      ],
      [
        808,
        "        {"
      ],
      [
        809,
        "            if(cpbSize > H264MaxCPBS[level])"
      ],
      [
        810,
        "            {"
      ],
      [
        811,
        "                APITRACE"
      ],
      [
        812,
        "                    (\"H264EncSetRateCtrl: ERROR. HRD is ON. hrdCpbSize higher than maximum allowed for stream level\");"
      ],
      [
        813,
        "                return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        814,
        "            }"
      ],
      [
        815,
        ""
      ],
      [
        816,
        "            if(bps > H264MaxBR[level])"
      ],
      [
        817,
        "            {"
      ],
      [
        818,
        "                APITRACE"
      ],
      [
        819,
        "                    (\"H264EncSetRateCtrl: ERROR. HRD is ON. bitPerSecond higher than maximum allowed for stream level\");"
      ],
      [
        820,
        "                return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        821,
        "            }"
      ],
      [
        822,
        "        }"
      ],
      [
        823,
        ""
      ],
      [
        824,
        "        rc->virtualBuffer.bufferSize = cpbSize;"
      ],
      [
        825,
        ""
      ],
      [
        826,
        "        /* Set the parameters to rate control */"
      ],
      [
        827,
        "        if(pRateCtrl->pictureRc != 0)"
      ],
      [
        828,
        "            rc->picRc = ENCHW_YES;"
      ],
      [
        829,
        "        else"
      ],
      [
        830,
        "            rc->picRc = ENCHW_NO;"
      ],
      [
        831,
        ""
      ],
      [
        832,
        "        rc->mbRc = ENCHW_NO;"
      ],
      [
        833,
        ""
      ],
      [
        834,
        "        if(pRateCtrl->pictureSkip != 0)"
      ],
      [
        835,
        "            rc->picSkip = ENCHW_YES;"
      ],
      [
        836,
        "        else"
      ],
      [
        837,
        "            rc->picSkip = ENCHW_NO;"
      ],
      [
        838,
        ""
      ],
      [
        839,
        "        if(pRateCtrl->hrd != 0)"
      ],
      [
        840,
        "        {"
      ],
      [
        841,
        "            rc->hrd = ENCHW_YES;"
      ],
      [
        842,
        "            rc->picRc = ENCHW_YES;"
      ],
      [
        843,
        "        }"
      ],
      [
        844,
        "        else"
      ],
      [
        845,
        "            rc->hrd = ENCHW_NO;"
      ],
      [
        846,
        ""
      ],
      [
        847,
        "        rc->qpHdr = pRateCtrl->qpHdr;"
      ],
      [
        848,
        "        rc->qpMin = pRateCtrl->qpMin;"
      ],
      [
        849,
        "        rc->qpMax = pRateCtrl->qpMax;"
      ],
      [
        850,
        "        prevBitrate = rc->virtualBuffer.bitRate;"
      ],
      [
        851,
        "        rc->virtualBuffer.bitRate = bps;"
      ],
      [
        852,
        "        rc->gopLen = pRateCtrl->gopLen;"
      ],
      [
        853,
        "    }"
      ],
      [
        854,
        "    rc->intraQpDelta = pRateCtrl->intraQpDelta;"
      ],
      [
        855,
        "    rc->fixedIntraQp = pRateCtrl->fixedIntraQp;"
      ],
      [
        856,
        "    rc->mbQpAdjustment[0] = pRateCtrl->mbQpAdjustment*2;"
      ],
      [
        857,
        "    rc->mbQpAdjustment[1] = pRateCtrl->mbQpAdjustment*3;"
      ],
      [
        858,
        "    rc->mbQpAdjustment[2] = pRateCtrl->mbQpAdjustment*4;"
      ],
      [
        859,
        "    rc->longTermPicRate = pRateCtrl->longTermPicRate;"
      ],
      [
        860,
        "    rc->mbQpAutoBoost = pRateCtrl->mbQpAutoBoost;"
      ],
      [
        861,
        ""
      ],
      [
        862,
        "    /* New parameters checked already so ignore return value."
      ],
      [
        863,
        "     * Reset RC bit counters when changing bitrate. */"
      ],
      [
        864,
        "    (void) H264InitRc(rc, (pEncInst->encStatus == H264ENCSTAT_INIT) ||"
      ],
      [
        865,
        "                (rc->virtualBuffer.bitRate != prevBitrate));"
      ],
      [
        866,
        ""
      ],
      [
        867,
        "    APITRACE(\"H264EncSetRateCtrl: OK\");"
      ],
      [
        868,
        "    return H264ENC_OK;"
      ],
      [
        869,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264EncGetRateCtrl": {
    "fn": "H264EncGetRateCtrl",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 880,
    "endLine": 923,
    "sig": "H264EncRet H264EncGetRateCtrl(H264EncInst inst, H264EncRateCtrl * pRateCtrl)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libenc24/linux_reference/test/h264/H264TestBench.c:1064 -> H264EncGetRateCtrl",
      "libenc24/linux_reference/test/h264/H264TestBench.c:1066 -> H264EncGetRateCtrl",
      "libenc24/linux_reference/test/h264/H264TestBench.c:512 -> H264EncGetRateCtrl",
      "libenc24/linux_reference/test/h264/H264TestBench.c:601 -> H264EncGetRateCtrl"
    ],
    "callees": [],
    "params": [
      {
        "name": "inst",
        "type": "H264EncInst",
        "val": "live(inst)",
        "note": "C 原生签名形参: H264EncInst inst"
      },
      {
        "name": "pRateCtrl",
        "type": "H264EncRateCtrl *",
        "val": "live(pRateCtrl)",
        "note": "C 原生签名形参: H264EncRateCtrl * pRateCtrl"
      }
    ],
    "lines": [
      [
        880,
        "H264EncRet H264EncGetRateCtrl(H264EncInst inst, H264EncRateCtrl * pRateCtrl)"
      ],
      [
        881,
        "{"
      ],
      [
        882,
        "    h264Instance_s *pEncInst = (h264Instance_s *) inst;"
      ],
      [
        883,
        "    h264RateControl_s *rc;"
      ],
      [
        884,
        ""
      ],
      [
        885,
        "    APITRACE(\"H264EncGetRateCtrl#\");"
      ],
      [
        886,
        ""
      ],
      [
        887,
        "    /* Check for illegal inputs */"
      ],
      [
        888,
        "    if((pEncInst == NULL) || (pRateCtrl == NULL))"
      ],
      [
        889,
        "    {"
      ],
      [
        890,
        "        APITRACE(\"H264EncGetRateCtrl: ERROR Null argument\");"
      ],
      [
        891,
        "        return H264ENC_NULL_ARGUMENT;"
      ],
      [
        892,
        "    }"
      ],
      [
        893,
        ""
      ],
      [
        894,
        "    /* Check for existing instance */"
      ],
      [
        895,
        "    if(pEncInst->inst != pEncInst)"
      ],
      [
        896,
        "    {"
      ],
      [
        897,
        "        APITRACE(\"H264EncGetRateCtrl: ERROR Invalid instance\");"
      ],
      [
        898,
        "        return H264ENC_INSTANCE_ERROR;"
      ],
      [
        899,
        "    }"
      ],
      [
        900,
        ""
      ],
      [
        901,
        "    /* Get the values */"
      ],
      [
        902,
        "    rc = &pEncInst->rateControl;"
      ],
      [
        903,
        ""
      ],
      [
        904,
        "    pRateCtrl->pictureRc = rc->picRc == ENCHW_NO ? 0 : 1;"
      ],
      [
        905,
        "    pRateCtrl->mbRc = ENCHW_NO;"
      ],
      [
        906,
        "    pRateCtrl->pictureSkip = rc->picSkip == ENCHW_NO ? 0 : 1;"
      ],
      [
        907,
        "    pRateCtrl->qpHdr = rc->qpHdr;"
      ],
      [
        908,
        "    pRateCtrl->qpMin = rc->qpMin;"
      ],
      [
        909,
        "    pRateCtrl->qpMax = rc->qpMax;"
      ],
      [
        910,
        "    pRateCtrl->bitPerSecond = rc->virtualBuffer.bitRate;"
      ],
      [
        911,
        "    pRateCtrl->hrd = rc->hrd == ENCHW_NO ? 0 : 1;"
      ],
      [
        912,
        "    pRateCtrl->gopLen = rc->gopLen;"
      ],
      [
        913,
        ""
      ],
      [
        914,
        "    pRateCtrl->hrdCpbSize = (uint32_t) rc->virtualBuffer.bufferSize;"
      ],
      [
        915,
        "    pRateCtrl->intraQpDelta = rc->intraQpDelta;"
      ],
      [
        916,
        "    pRateCtrl->fixedIntraQp = rc->fixedIntraQp;"
      ],
      [
        917,
        "    pRateCtrl->mbQpAdjustment = rc->mbQpAdjustment[0]/2;"
      ],
      [
        918,
        "    pRateCtrl->longTermPicRate = rc->longTermPicRate;"
      ],
      [
        919,
        "    pRateCtrl->mbQpAutoBoost = rc->mbQpAutoBoost;"
      ],
      [
        920,
        ""
      ],
      [
        921,
        "    APITRACE(\"H264EncGetRateCtrl: OK\");"
      ],
      [
        922,
        "    return H264ENC_OK;"
      ],
      [
        923,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:VSCheckSize": {
    "fn": "VSCheckSize",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 934,
    "endLine": 956,
    "sig": "int32_t VSCheckSize(uint32_t inputWidth, uint32_t inputHeight, uint32_t stabilizedWidth, uint32_t stabilizedHeight)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "H264EncApi.c:H264EncSetPreProcessing() [&VSCheckSize callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "inputWidth",
        "type": "uint32_t",
        "val": "live(inputWidth)",
        "note": "C 原生签名形参: uint32_t inputWidth"
      },
      {
        "name": "inputHeight",
        "type": "uint32_t",
        "val": "live(inputHeight)",
        "note": "C 原生签名形参: uint32_t inputHeight"
      },
      {
        "name": "stabilizedWidth",
        "type": "uint32_t",
        "val": "live(stabilizedWidth)",
        "note": "C 原生签名形参: uint32_t stabilizedWidth"
      },
      {
        "name": "stabilizedHeight",
        "type": "uint32_t",
        "val": "live(stabilizedHeight)",
        "note": "C 原生签名形参: uint32_t stabilizedHeight"
      }
    ],
    "lines": [
      [
        934,
        "int32_t VSCheckSize(uint32_t inputWidth, uint32_t inputHeight, uint32_t stabilizedWidth,"
      ],
      [
        935,
        "                uint32_t stabilizedHeight)"
      ],
      [
        936,
        "{"
      ],
      [
        937,
        "    /* Input picture minimum dimensions */"
      ],
      [
        938,
        "    if((inputWidth < 104) || (inputHeight < 104))"
      ],
      [
        939,
        "        return 1;"
      ],
      [
        940,
        ""
      ],
      [
        941,
        "    /* Stabilized picture minimum  values */"
      ],
      [
        942,
        "    if((stabilizedWidth < 96) || (stabilizedHeight < 96))"
      ],
      [
        943,
        "        return 1;"
      ],
      [
        944,
        ""
      ],
      [
        945,
        "    /* Stabilized dimensions multiple of 4 */"
      ],
      [
        946,
        "    if(((stabilizedWidth & 3) != 0) || ((stabilizedHeight & 3) != 0))"
      ],
      [
        947,
        "        return 1;"
      ],
      [
        948,
        ""
      ],
      [
        949,
        "    /* Edge >= 4 pixels, not checked because stabilization can be"
      ],
      [
        950,
        "     * used without cropping for scene detection"
      ],
      [
        951,
        "    if((inputWidth < (stabilizedWidth + 8)) ||"
      ],
      [
        952,
        "       (inputHeight < (stabilizedHeight + 8)))"
      ],
      [
        953,
        "        return 1; */"
      ],
      [
        954,
        ""
      ],
      [
        955,
        "    return 0;"
      ],
      [
        956,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264EncSetPreProcessing": {
    "fn": "H264EncSetPreProcessing",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 965,
    "endLine": 1153,
    "sig": "H264EncRet H264EncSetPreProcessing(H264EncInst inst, const H264EncPreProcessingCfg * pPreProcCfg)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco_venc_api.c:create_h264_encoder() [&H264EncSetPreProcessing callback]"
    ],
    "callees": [
      "EWLReadAsicConfig",
      "EncPreProcessCheck",
      "VSCheckSize",
      "EncSetColorConversion",
      "VSAlgInit",
      "VSAlgGetResult"
    ],
    "params": [
      {
        "name": "inst",
        "type": "H264EncInst",
        "val": "live(inst)",
        "note": "C 原生签名形参: H264EncInst inst"
      },
      {
        "name": "pPreProcCfg",
        "type": "const H264EncPreProcessingCfg *",
        "val": "live(pPreProcCfg)",
        "note": "C 原生签名形参: const H264EncPreProcessingCfg * pPreProcCfg"
      }
    ],
    "lines": [
      [
        965,
        "H264EncRet H264EncSetPreProcessing(H264EncInst inst,"
      ],
      [
        966,
        "                                   const H264EncPreProcessingCfg * pPreProcCfg)"
      ],
      [
        967,
        "{"
      ],
      [
        968,
        "    h264Instance_s *pEncInst = (h264Instance_s *) inst;"
      ],
      [
        969,
        "    preProcess_s pp_tmp;"
      ],
      [
        970,
        ""
      ],
      [
        971,
        "    APITRACE(\"H264EncSetPreProcessing#\");"
      ],
      [
        972,
        "    APITRACEPARAM(\"origWidth\", pPreProcCfg->origWidth);"
      ],
      [
        973,
        "    APITRACEPARAM(\"origHeight\", pPreProcCfg->origHeight);"
      ],
      [
        974,
        "    APITRACEPARAM(\"xOffset\", pPreProcCfg->xOffset);"
      ],
      [
        975,
        "    APITRACEPARAM(\"yOffset\", pPreProcCfg->yOffset);"
      ],
      [
        976,
        "    APITRACEPARAM(\"inputType\", pPreProcCfg->inputType);"
      ],
      [
        977,
        "    APITRACEPARAM(\"rotation\", pPreProcCfg->rotation);"
      ],
      [
        978,
        "    APITRACEPARAM(\"videoStabilization\", pPreProcCfg->videoStabilization);"
      ],
      [
        979,
        "    APITRACEPARAM(\"colorConversion.type\", pPreProcCfg->colorConversion.type);"
      ],
      [
        980,
        "    APITRACEPARAM(\"colorConversion.coeffA\", pPreProcCfg->colorConversion.coeffA);"
      ],
      [
        981,
        "    APITRACEPARAM(\"colorConversion.coeffB\", pPreProcCfg->colorConversion.coeffB);"
      ],
      [
        982,
        "    APITRACEPARAM(\"colorConversion.coeffC\", pPreProcCfg->colorConversion.coeffC);"
      ],
      [
        983,
        "    APITRACEPARAM(\"colorConversion.coeffE\", pPreProcCfg->colorConversion.coeffE);"
      ],
      [
        984,
        "    APITRACEPARAM(\"colorConversion.coeffF\", pPreProcCfg->colorConversion.coeffF);"
      ],
      [
        985,
        "    APITRACEPARAM(\"scaledOutput\", pPreProcCfg->scaledOutput);"
      ],
      [
        986,
        "    APITRACEPARAM(\"interlacedFrame\", pPreProcCfg->interlacedFrame);"
      ],
      [
        987,
        ""
      ],
      [
        988,
        "    /* Check for illegal inputs */"
      ],
      [
        989,
        "    if((inst == NULL) || (pPreProcCfg == NULL))"
      ],
      [
        990,
        "    {"
      ],
      [
        991,
        "        APITRACE(\"H264EncSetPreProcessing: ERROR Null argument\");"
      ],
      [
        992,
        "        return H264ENC_NULL_ARGUMENT;"
      ],
      [
        993,
        "    }"
      ],
      [
        994,
        ""
      ],
      [
        995,
        "    /* Check for existing instance */"
      ],
      [
        996,
        "    if(pEncInst->inst != pEncInst)"
      ],
      [
        997,
        "    {"
      ],
      [
        998,
        "        APITRACE(\"H264EncSetPreProcessing: ERROR Invalid instance\");"
      ],
      [
        999,
        "        return H264ENC_INSTANCE_ERROR;"
      ],
      [
        1000,
        "    }"
      ],
      [
        1001,
        ""
      ],
      [
        1002,
        "    /* check HW limitations */"
      ],
      [
        1003,
        "    {"
      ],
      [
        1004,
        "        EWLHwConfig_t cfg = EWLReadAsicConfig(pEncInst->devid);"
      ],
      [
        1005,
        ""
      ],
      [
        1006,
        "        /* is video stabilization supported? */"
      ],
      [
        1007,
        "        if(cfg.vsEnabled == EWL_HW_CONFIG_NOT_SUPPORTED &&"
      ],
      [
        1008,
        "           pPreProcCfg->videoStabilization != 0)"
      ],
      [
        1009,
        "        {"
      ],
      [
        1010,
        "            APITRACE(\"H264EncSetPreProcessing: ERROR Stabilization not supported\");"
      ],
      [
        1011,
        "            return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1012,
        "        }"
      ],
      [
        1013,
        "        if(cfg.rgbEnabled == EWL_HW_CONFIG_NOT_SUPPORTED &&"
      ],
      [
        1014,
        "           pPreProcCfg->inputType >= H264ENC_RGB565 &&"
      ],
      [
        1015,
        "           pPreProcCfg->inputType <= H264ENC_BGRX8888)"
      ],
      [
        1016,
        "        {"
      ],
      [
        1017,
        "            APITRACE(\"H264EncSetPreProcessing: ERROR RGB input not supported\");"
      ],
      [
        1018,
        "            return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1019,
        "        }"
      ],
      [
        1020,
        "        if(cfg.scalingEnabled == EWL_HW_CONFIG_NOT_SUPPORTED &&"
      ],
      [
        1021,
        "           pPreProcCfg->scaledOutput != 0)"
      ],
      [
        1022,
        "        {"
      ],
      [
        1023,
        "            APITRACE(\"H264EncSetPreProcessing: WARNING Scaling not supported, disabling output\");"
      ],
      [
        1024,
        "        }"
      ],
      [
        1025,
        "    }"
      ],
      [
        1026,
        ""
      ],
      [
        1027,
        "    if(pPreProcCfg->origWidth > H264ENC_MAX_PP_INPUT_WIDTH ||"
      ],
      [
        1028,
        "       pPreProcCfg->origHeight > H264ENC_MAX_PP_INPUT_HEIGHT)"
      ],
      [
        1029,
        "    {"
      ],
      [
        1030,
        "        APITRACE(\"H264EncSetPreProcessing: ERROR Too big input image\");"
      ],
      [
        1031,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1032,
        "    }"
      ],
      [
        1033,
        ""
      ],
      [
        1034,
        "    if(pPreProcCfg->inputType > H264ENC_BGRX8888)"
      ],
      [
        1035,
        "    {"
      ],
      [
        1036,
        "        APITRACE(\"H264EncSetPreProcessing: ERROR Invalid YUV type\");"
      ],
      [
        1037,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1038,
        "    }"
      ],
      [
        1039,
        ""
      ],
      [
        1040,
        "    if(pPreProcCfg->rotation > H264ENC_ROTATE_90L)"
      ],
      [
        1041,
        "    {"
      ],
      [
        1042,
        "        APITRACE(\"H264EncSetPreProcessing: ERROR Invalid rotation\");"
      ],
      [
        1043,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1044,
        "    }"
      ],
      [
        1045,
        ""
      ],
      [
        1046,
        "    if(pEncInst->interlaced && pPreProcCfg->rotation)"
      ],
      [
        1047,
        "    {"
      ],
      [
        1048,
        "        APITRACE(\"H264EncSetPreProcessing: ERROR Rotation and interlace\");"
      ],
      [
        1049,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1050,
        "    }"
      ],
      [
        1051,
        ""
      ],
      [
        1052,
        "    pp_tmp = pEncInst->preProcess;"
      ],
      [
        1053,
        ""
      ],
      [
        1054,
        "    if(pPreProcCfg->videoStabilization == 0) {"
      ],
      [
        1055,
        "        pp_tmp.horOffsetSrc = pPreProcCfg->xOffset;"
      ],
      [
        1056,
        "        pp_tmp.verOffsetSrc = pPreProcCfg->yOffset;"
      ],
      [
        1057,
        "    } else {"
      ],
      [
        1058,
        "        pp_tmp.horOffsetSrc = pp_tmp.verOffsetSrc = 0;"
      ],
      [
        1059,
        "    }"
      ],
      [
        1060,
        ""
      ],
      [
        1061,
        "    /* Encoded frame resolution as set in Init() */"
      ],
      [
        1062,
        "    pp_tmp = pEncInst->preProcess;"
      ],
      [
        1063,
        ""
      ],
      [
        1064,
        "    pp_tmp.lumWidthSrc  = pPreProcCfg->origWidth;"
      ],
      [
        1065,
        "    pp_tmp.lumHeightSrc = pPreProcCfg->origHeight;"
      ],
      [
        1066,
        "    pp_tmp.rotation     = pPreProcCfg->rotation;"
      ],
      [
        1067,
        "    pp_tmp.inputFormat  = pPreProcCfg->inputType;"
      ],
      [
        1068,
        "    pp_tmp.videoStab    = (pPreProcCfg->videoStabilization != 0) ? 1 : 0;"
      ],
      [
        1069,
        "    pp_tmp.interlacedFrame = (pPreProcCfg->interlacedFrame != 0) ? 1 : 0;"
      ],
      [
        1070,
        ""
      ],
      [
        1071,
        "    pp_tmp.scaledOutput = (pPreProcCfg->scaledOutput) ? 1 : 0;"
      ],
      [
        1072,
        "    if (pEncInst->preProcess.scaledWidth*pEncInst->preProcess.scaledHeight == 0)"
      ],
      [
        1073,
        "        pp_tmp.scaledOutput = 0;"
      ],
      [
        1074,
        ""
      ],
      [
        1075,
        "    /* Check for invalid values */"
      ],
      [
        1076,
        "    if(EncPreProcessCheck(&pp_tmp) != ENCHW_OK)"
      ],
      [
        1077,
        "    {"
      ],
      [
        1078,
        "        APITRACE(\"H264EncSetPreProcessing: ERROR Invalid cropping values\");"
      ],
      [
        1079,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1080,
        "    }"
      ],
      [
        1081,
        ""
      ],
      [
        1082,
        "    /* Set cropping parameters if required */"
      ],
      [
        1083,
        "    if( pEncInst->preProcess.lumWidth%16 || pEncInst->preProcess.lumHeight%16 )"
      ],
      [
        1084,
        "    {"
      ],
      [
        1085,
        "        uint32_t fillRight = (pEncInst->preProcess.lumWidth+15)/16*16 -"
      ],
      [
        1086,
        "                            pEncInst->preProcess.lumWidth;"
      ],
      [
        1087,
        "        uint32_t fillBottom = (pEncInst->preProcess.lumHeight+15)/16*16 -"
      ],
      [
        1088,
        "                            pEncInst->preProcess.lumHeight;"
      ],
      [
        1089,
        ""
      ],
      [
        1090,
        "        pEncInst->seqParameterSet.frameCropping = ENCHW_YES;"
      ],
      [
        1091,
        "        pEncInst->seqParameterSet.frameCropLeftOffset = 0;"
      ],
      [
        1092,
        "        pEncInst->seqParameterSet.frameCropRightOffset = 0;"
      ],
      [
        1093,
        "        pEncInst->seqParameterSet.frameCropTopOffset = 0;"
      ],
      [
        1094,
        "        pEncInst->seqParameterSet.frameCropBottomOffset = 0;"
      ],
      [
        1095,
        ""
      ],
      [
        1096,
        "        if (pPreProcCfg->rotation == 0) {   /* No rotation */"
      ],
      [
        1097,
        "            pEncInst->seqParameterSet.frameCropRightOffset = fillRight/2;"
      ],
      [
        1098,
        "            pEncInst->seqParameterSet.frameCropBottomOffset = fillBottom/2;"
      ],
      [
        1099,
        "        } else if (pPreProcCfg->rotation == 1) {    /* Rotate right */"
      ],
      [
        1100,
        "            pEncInst->seqParameterSet.frameCropLeftOffset = fillRight/2;"
      ],
      [
        1101,
        "            pEncInst->seqParameterSet.frameCropBottomOffset = fillBottom/2;"
      ],
      [
        1102,
        "        } else {    /* Rotate left */"
      ],
      [
        1103,
        "            pEncInst->seqParameterSet.frameCropRightOffset = fillRight/2;"
      ],
      [
        1104,
        "            pEncInst->seqParameterSet.frameCropTopOffset = fillBottom/2;"
      ],
      [
        1105,
        "        }"
      ],
      [
        1106,
        "    }"
      ],
      [
        1107,
        ""
      ],
      [
        1108,
        "    if(pp_tmp.videoStab != 0)"
      ],
      [
        1109,
        "    {"
      ],
      [
        1110,
        "        uint32_t width = pp_tmp.lumWidth;"
      ],
      [
        1111,
        "        uint32_t height = pp_tmp.lumHeight;"
      ],
      [
        1112,
        "        uint32_t heightSrc = pp_tmp.lumHeightSrc;"
      ],
      [
        1113,
        ""
      ],
      [
        1114,
        "        if(pp_tmp.rotation)"
      ],
      [
        1115,
        "        {"
      ],
      [
        1116,
        "            uint32_t tmp;"
      ],
      [
        1117,
        ""
      ],
      [
        1118,
        "            tmp = width;"
      ],
      [
        1119,
        "            width = height;"
      ],
      [
        1120,
        "            height = tmp;"
      ],
      [
        1121,
        "        }"
      ],
      [
        1122,
        ""
      ],
      [
        1123,
        "        if(VSCheckSize(pp_tmp.lumWidthSrc, heightSrc, width, height)"
      ],
      [
        1124,
        "           != 0)"
      ],
      [
        1125,
        "        {"
      ],
      [
        1126,
        "            APITRACE"
      ],
      [
        1127,
        "                (\"H264EncSetPreProcessing: ERROR Invalid size for stabilization\");"
      ],
      [
        1128,
        "            return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1129,
        "        }"
      ],
      [
        1130,
        ""
      ],
      [
        1131,
        "#ifdef VIDEOSTAB_ENABLED"
      ],
      [
        1132,
        "        VSAlgInit(&pEncInst->vsSwData, pp_tmp.lumWidthSrc, heightSrc,"
      ],
      [
        1133,
        "                  width, height);"
      ],
      [
        1134,
        ""
      ],
      [
        1135,
        "        VSAlgGetResult(&pEncInst->vsSwData, &pp_tmp.horOffsetSrc,"
      ],
      [
        1136,
        "                       &pp_tmp.verOffsetSrc);"
      ],
      [
        1137,
        "#endif"
      ],
      [
        1138,
        "    }"
      ],
      [
        1139,
        ""
      ],
      [
        1140,
        "    pp_tmp.colorConversionType = pPreProcCfg->colorConversion.type;"
      ],
      [
        1141,
        "    pp_tmp.colorConversionCoeffA = pPreProcCfg->colorConversion.coeffA;"
      ],
      [
        1142,
        "    pp_tmp.colorConversionCoeffB = pPreProcCfg->colorConversion.coeffB;"
      ],
      [
        1143,
        "    pp_tmp.colorConversionCoeffC = pPreProcCfg->colorConversion.coeffC;"
      ],
      [
        1144,
        "    pp_tmp.colorConversionCoeffE = pPreProcCfg->colorConversion.coeffE;"
      ],
      [
        1145,
        "    pp_tmp.colorConversionCoeffF = pPreProcCfg->colorConversion.coeffF;"
      ],
      [
        1146,
        "    EncSetColorConversion(&pp_tmp, &pEncInst->asic);"
      ],
      [
        1147,
        ""
      ],
      [
        1148,
        "    pEncInst->preProcess = pp_tmp;"
      ],
      [
        1149,
        ""
      ],
      [
        1150,
        "    APITRACE(\"H264EncSetPreProcessing: OK\");"
      ],
      [
        1151,
        ""
      ],
      [
        1152,
        "    return H264ENC_OK;"
      ],
      [
        1153,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264EncGetPreProcessing": {
    "fn": "H264EncGetPreProcessing",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 1162,
    "endLine": 1208,
    "sig": "H264EncRet H264EncGetPreProcessing(H264EncInst inst, H264EncPreProcessingCfg * pPreProcCfg)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco_venc_api.c:create_h264_encoder() [&H264EncGetPreProcessing callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "inst",
        "type": "H264EncInst",
        "val": "live(inst)",
        "note": "C 原生签名形参: H264EncInst inst"
      },
      {
        "name": "pPreProcCfg",
        "type": "H264EncPreProcessingCfg *",
        "val": "live(pPreProcCfg)",
        "note": "C 原生签名形参: H264EncPreProcessingCfg * pPreProcCfg"
      }
    ],
    "lines": [
      [
        1162,
        "H264EncRet H264EncGetPreProcessing(H264EncInst inst,"
      ],
      [
        1163,
        "                                   H264EncPreProcessingCfg * pPreProcCfg)"
      ],
      [
        1164,
        "{"
      ],
      [
        1165,
        "    h264Instance_s *pEncInst = (h264Instance_s *) inst;"
      ],
      [
        1166,
        "    preProcess_s *pPP;"
      ],
      [
        1167,
        ""
      ],
      [
        1168,
        "    APITRACE(\"H264EncGetPreProcessing#\");"
      ],
      [
        1169,
        ""
      ],
      [
        1170,
        "    /* Check for illegal inputs */"
      ],
      [
        1171,
        "    if((inst == NULL) || (pPreProcCfg == NULL))"
      ],
      [
        1172,
        "    {"
      ],
      [
        1173,
        "        APITRACE(\"H264EncGetPreProcessing: ERROR Null argument\");"
      ],
      [
        1174,
        "        return H264ENC_NULL_ARGUMENT;"
      ],
      [
        1175,
        "    }"
      ],
      [
        1176,
        ""
      ],
      [
        1177,
        "    /* Check for existing instance */"
      ],
      [
        1178,
        "    if(pEncInst->inst != pEncInst)"
      ],
      [
        1179,
        "    {"
      ],
      [
        1180,
        "        APITRACE(\"H264EncGetPreProcessing: ERROR Invalid instance\");"
      ],
      [
        1181,
        "        return H264ENC_INSTANCE_ERROR;"
      ],
      [
        1182,
        "    }"
      ],
      [
        1183,
        ""
      ],
      [
        1184,
        "    pPP = &pEncInst->preProcess;"
      ],
      [
        1185,
        ""
      ],
      [
        1186,
        "    pPreProcCfg->origHeight = pPP->lumHeightSrc;"
      ],
      [
        1187,
        "    pPreProcCfg->origWidth = pPP->lumWidthSrc;"
      ],
      [
        1188,
        "    pPreProcCfg->xOffset = pPP->horOffsetSrc;"
      ],
      [
        1189,
        "    pPreProcCfg->yOffset = pPP->verOffsetSrc;"
      ],
      [
        1190,
        ""
      ],
      [
        1191,
        "    pPreProcCfg->rotation = (H264EncPictureRotation) pPP->rotation;"
      ],
      [
        1192,
        "    pPreProcCfg->inputType = (H264EncPictureType) pPP->inputFormat;"
      ],
      [
        1193,
        ""
      ],
      [
        1194,
        "    pPreProcCfg->interlacedFrame    = pPP->interlacedFrame;"
      ],
      [
        1195,
        "    pPreProcCfg->videoStabilization = pPP->videoStab;"
      ],
      [
        1196,
        "    pPreProcCfg->scaledOutput       = pPP->scaledOutput;"
      ],
      [
        1197,
        ""
      ],
      [
        1198,
        "    pPreProcCfg->colorConversion.type ="
      ],
      [
        1199,
        "                        (H264EncColorConversionType) pPP->colorConversionType;"
      ],
      [
        1200,
        "    pPreProcCfg->colorConversion.coeffA = pPP->colorConversionCoeffA;"
      ],
      [
        1201,
        "    pPreProcCfg->colorConversion.coeffB = pPP->colorConversionCoeffB;"
      ],
      [
        1202,
        "    pPreProcCfg->colorConversion.coeffC = pPP->colorConversionCoeffC;"
      ],
      [
        1203,
        "    pPreProcCfg->colorConversion.coeffE = pPP->colorConversionCoeffE;"
      ],
      [
        1204,
        "    pPreProcCfg->colorConversion.coeffF = pPP->colorConversionCoeffF;"
      ],
      [
        1205,
        ""
      ],
      [
        1206,
        "    APITRACE(\"H264EncGetPreProcessing: OK\");"
      ],
      [
        1207,
        "    return H264ENC_OK;"
      ],
      [
        1208,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264EncSetSeiUserData": {
    "fn": "H264EncSetSeiUserData",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 1222,
    "endLine": 1259,
    "sig": "H264EncRet H264EncSetSeiUserData(H264EncInst inst, const uint8_t * pUserData, uint32_t userDataSize)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libenc24/linux_reference/test/h264/H264TestBench.c:919 -> H264EncSetSeiUserData"
    ],
    "callees": [],
    "params": [
      {
        "name": "inst",
        "type": "H264EncInst",
        "val": "live(inst)",
        "note": "C 原生签名形参: H264EncInst inst"
      },
      {
        "name": "pUserData",
        "type": "const uint8_t *",
        "val": "live(pUserData)",
        "note": "C 原生签名形参: const uint8_t * pUserData"
      },
      {
        "name": "userDataSize",
        "type": "uint32_t",
        "val": "live(userDataSize)",
        "note": "C 原生签名形参: uint32_t userDataSize"
      }
    ],
    "lines": [
      [
        1222,
        "H264EncRet H264EncSetSeiUserData(H264EncInst inst, const uint8_t * pUserData,"
      ],
      [
        1223,
        "                                 uint32_t userDataSize)"
      ],
      [
        1224,
        "{"
      ],
      [
        1225,
        "    h264Instance_s *pEncInst = (h264Instance_s *) inst;"
      ],
      [
        1226,
        ""
      ],
      [
        1227,
        "    APITRACE(\"H264EncSetSeiUserData#\");"
      ],
      [
        1228,
        "    APITRACEPARAM(\"userDataSize\", userDataSize);"
      ],
      [
        1229,
        ""
      ],
      [
        1230,
        "    /* Check for illegal inputs */"
      ],
      [
        1231,
        "    if((pEncInst == NULL) || (userDataSize != 0 && pUserData == NULL))"
      ],
      [
        1232,
        "    {"
      ],
      [
        1233,
        "        APITRACE(\"H264EncSetSeiUserData: ERROR Null argument\");"
      ],
      [
        1234,
        "        return H264ENC_NULL_ARGUMENT;"
      ],
      [
        1235,
        "    }"
      ],
      [
        1236,
        ""
      ],
      [
        1237,
        "    /* Check for existing instance */"
      ],
      [
        1238,
        "    if(pEncInst->inst != pEncInst)"
      ],
      [
        1239,
        "    {"
      ],
      [
        1240,
        "        APITRACE(\"H264EncSetSeiUserData: ERROR Invalid instance\");"
      ],
      [
        1241,
        "        return H264ENC_INSTANCE_ERROR;"
      ],
      [
        1242,
        "    }"
      ],
      [
        1243,
        ""
      ],
      [
        1244,
        "    /* Disable user data */"
      ],
      [
        1245,
        "    if((userDataSize < 16) || (userDataSize > H264ENC_MAX_USER_DATA_SIZE))"
      ],
      [
        1246,
        "    {"
      ],
      [
        1247,
        "        pEncInst->rateControl.sei.userDataEnabled = ENCHW_NO;"
      ],
      [
        1248,
        "        pEncInst->rateControl.sei.pUserData = NULL;"
      ],
      [
        1249,
        "        pEncInst->rateControl.sei.userDataSize = 0;"
      ],
      [
        1250,
        "    }"
      ],
      [
        1251,
        "    else"
      ],
      [
        1252,
        "    {"
      ],
      [
        1253,
        "        pEncInst->rateControl.sei.userDataEnabled = ENCHW_YES;"
      ],
      [
        1254,
        "        pEncInst->rateControl.sei.pUserData = pUserData;"
      ],
      [
        1255,
        "        pEncInst->rateControl.sei.userDataSize = userDataSize;"
      ],
      [
        1256,
        "    }"
      ],
      [
        1257,
        ""
      ],
      [
        1258,
        "    return H264ENC_OK;"
      ],
      [
        1259,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264EncStrmStart": {
    "fn": "H264EncStrmStart",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 1270,
    "endLine": 1464,
    "sig": "H264EncRet H264EncStrmStart(H264EncInst inst, const H264EncIn * pEncIn, H264EncOut * pEncOut)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_venc_api.c:encode_h264_frame_direct() [&H264EncStrmStart callback]"
    ],
    "callees": [
      "H264CabacInit",
      "H264AddNaluSize",
      "H264InitRc",
      "H264SetBuffer",
      "H264SpsSetVuiPictStructPresentFlag",
      "H264SpsSetVuiHrd",
      "H264SpsSetVuiHrdBitRate",
      "H264SpsSetVuiHrdCpbSize",
      "H264InitSei",
      "H264SeqParameterSet",
      "H264SubsetSeqParameterSet",
      "H264PicParameterSet",
      "H264SpsGetVuiHrdBitRate",
      "H264SpsGetVuiHrdCpbSize",
      "VSAlgReset"
    ],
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
    ],
    "lines": [
      [
        1270,
        "H264EncRet H264EncStrmStart(H264EncInst inst, const H264EncIn * pEncIn,"
      ],
      [
        1271,
        "                            H264EncOut * pEncOut)"
      ],
      [
        1272,
        "{"
      ],
      [
        1273,
        "    h264Instance_s *pEncInst = (h264Instance_s *) inst;"
      ],
      [
        1274,
        "    h264RateControl_s *rc;"
      ],
      [
        1275,
        "    uint32_t tmp;"
      ],
      [
        1276,
        ""
      ],
      [
        1277,
        "    APITRACE(\"H264EncStrmStart#\");"
      ],
      [
        1278,
        "    APITRACEPARAM(\"busLuma\", pEncIn->busLuma);"
      ],
      [
        1279,
        "    APITRACEPARAM(\"busChromaU\", pEncIn->busChromaU);"
      ],
      [
        1280,
        "    APITRACEPARAM(\"busChromaV\", pEncIn->busChromaV);"
      ],
      [
        1281,
        "    APITRACEPARAM(\"pOutBuf\", (unsigned long)pEncIn->pOutBuf);"
      ],
      [
        1282,
        "    APITRACEPARAM(\"busOutBuf\", pEncIn->busOutBuf);"
      ],
      [
        1283,
        "    APITRACEPARAM(\"outBufSize\", pEncIn->outBufSize);"
      ],
      [
        1284,
        "    APITRACEPARAM(\"codingType\", pEncIn->codingType);"
      ],
      [
        1285,
        "    APITRACEPARAM(\"timeIncrement\", pEncIn->timeIncrement);"
      ],
      [
        1286,
        "    APITRACEPARAM(\"busLumaStab\", pEncIn->busLumaStab);"
      ],
      [
        1287,
        "    APITRACEPARAM(\"ipf\", pEncIn->ipf);"
      ],
      [
        1288,
        "    APITRACEPARAM(\"ltrf\", pEncIn->ltrf);"
      ],
      [
        1289,
        ""
      ],
      [
        1290,
        "    /* Check for illegal inputs */"
      ],
      [
        1291,
        "    if((pEncInst == NULL) || (pEncIn == NULL) || (pEncOut == NULL))"
      ],
      [
        1292,
        "    {"
      ],
      [
        1293,
        "        APITRACE(\"H264EncStrmStart: ERROR Null argument\");"
      ],
      [
        1294,
        "        return H264ENC_NULL_ARGUMENT;"
      ],
      [
        1295,
        "    }"
      ],
      [
        1296,
        ""
      ],
      [
        1297,
        "    /* Check for existing instance */"
      ],
      [
        1298,
        "    if(pEncInst->inst != pEncInst)"
      ],
      [
        1299,
        "    {"
      ],
      [
        1300,
        "        APITRACE(\"H264EncStrmStart: ERROR Invalid instance\");"
      ],
      [
        1301,
        "        return H264ENC_INSTANCE_ERROR;"
      ],
      [
        1302,
        "    }"
      ],
      [
        1303,
        ""
      ],
      [
        1304,
        "    pEncOut->streamSize = 0;"
      ],
      [
        1305,
        ""
      ],
      [
        1306,
        "    rc = &pEncInst->rateControl; /* get rate control instance */"
      ],
      [
        1307,
        ""
      ],
      [
        1308,
        "    /* Check status */"
      ],
      [
        1309,
        "    if((pEncInst->encStatus != H264ENCSTAT_INIT) &&"
      ],
      [
        1310,
        "       (pEncInst->encStatus != H264ENCSTAT_START_FRAME))"
      ],
      [
        1311,
        "    {"
      ],
      [
        1312,
        "        APITRACE(\"H264EncStrmStart: ERROR Invalid status\");"
      ],
      [
        1313,
        "        return H264ENC_INVALID_STATUS;"
      ],
      [
        1314,
        "    }"
      ],
      [
        1315,
        ""
      ],
      [
        1316,
        "    /* Check for invalid input values */"
      ],
      [
        1317,
        "    if((pEncIn->pOutBuf == NULL) ||"
      ],
      [
        1318,
        "       (pEncIn->outBufSize < H264ENCSTRMSTART_MIN_BUF))"
      ],
      [
        1319,
        "    {"
      ],
      [
        1320,
        "        APITRACE(\"H264EncStrmStart: ERROR Invalid input. Stream buffer\");"
      ],
      [
        1321,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1322,
        "    }"
      ],
      [
        1323,
        ""
      ],
      [
        1324,
        "    /* Set stream buffer, the size has been checked */"
      ],
      [
        1325,
        "    (void) H264SetBuffer(&pEncInst->stream, (uint8_t *) pEncIn->pOutBuf,"
      ],
      [
        1326,
        "                         (uint32_t) pEncIn->outBufSize);"
      ],
      [
        1327,
        ""
      ],
      [
        1328,
        "    /* Set pointer to the beginning of NAL unit size buffer */"
      ],
      [
        1329,
        "    pEncOut->pNaluSizeBuf = (uint32_t *) pEncInst->asic.sizeTbl.virtualAddress;"
      ],
      [
        1330,
        "    pEncOut->numNalus = 0;"
      ],
      [
        1331,
        ""
      ],
      [
        1332,
        "#ifdef TRACE_STREAM"
      ],
      [
        1333,
        "    /* Open stream tracing */"
      ],
      [
        1334,
        "    EncOpenStreamTrace(\"stream.trc\");"
      ],
      [
        1335,
        ""
      ],
      [
        1336,
        "    traceStream.frameNum = pEncInst->frameCnt;"
      ],
      [
        1337,
        "    traceStream.id = 0; /* Stream generated by SW */"
      ],
      [
        1338,
        "    traceStream.bitCnt = 0;  /* New frame */"
      ],
      [
        1339,
        "#endif"
      ],
      [
        1340,
        ""
      ],
      [
        1341,
        "    /* Set the profile to be used */"
      ],
      [
        1342,
        "    pEncInst->seqParameterSet.profileIdc = 66; /* base profile */"
      ],
      [
        1343,
        ""
      ],
      [
        1344,
        "    /* Interlaced => main profile */"
      ],
      [
        1345,
        "    if (pEncInst->interlaced >= 1)"
      ],
      [
        1346,
        "        pEncInst->seqParameterSet.profileIdc = 77;"
      ],
      [
        1347,
        ""
      ],
      [
        1348,
        "    /* CABAC => main profile */"
      ],
      [
        1349,
        "    if (pEncInst->picParameterSet.enableCabac >= 1)"
      ],
      [
        1350,
        "        pEncInst->seqParameterSet.profileIdc = 77;"
      ],
      [
        1351,
        ""
      ],
      [
        1352,
        "    /* 8x8 transform enabled => high profile */"
      ],
      [
        1353,
        "    if (pEncInst->picParameterSet.transform8x8Mode == ENCHW_YES)"
      ],
      [
        1354,
        "        pEncInst->seqParameterSet.profileIdc = 100;"
      ],
      [
        1355,
        ""
      ],
      [
        1356,
        "    /* update VUI */"
      ],
      [
        1357,
        "    if(rc->sei.enabled == ENCHW_YES)"
      ],
      [
        1358,
        "    {"
      ],
      [
        1359,
        "        H264SpsSetVuiPictStructPresentFlag(&pEncInst->seqParameterSet, 1);"
      ],
      [
        1360,
        "    }"
      ],
      [
        1361,
        ""
      ],
      [
        1362,
        "    if(rc->hrd == ENCHW_YES)"
      ],
      [
        1363,
        "    {"
      ],
      [
        1364,
        "        H264SpsSetVuiHrd(&pEncInst->seqParameterSet, 1);"
      ],
      [
        1365,
        ""
      ],
      [
        1366,
        "        H264SpsSetVuiHrdBitRate(&pEncInst->seqParameterSet,"
      ],
      [
        1367,
        "                                rc->virtualBuffer.bitRate);"
      ],
      [
        1368,
        ""
      ],
      [
        1369,
        "        H264SpsSetVuiHrdCpbSize(&pEncInst->seqParameterSet,"
      ],
      [
        1370,
        "                                rc->virtualBuffer.bufferSize);"
      ],
      [
        1371,
        "    }"
      ],
      [
        1372,
        ""
      ],
      [
        1373,
        "    /* Initialize cabac context tables for HW */"
      ],
      [
        1374,
        "    if (pEncInst->picParameterSet.enableCabac >= 1)"
      ],
      [
        1375,
        "    {"
      ],
      [
        1376,
        "        if (H264CabacInit(pEncInst->asic.cabacCtx.virtualAddress,"
      ],
      [
        1377,
        "                          pEncInst->slice.cabacInitIdc) != 0)"
      ],
      [
        1378,
        "        {"
      ],
      [
        1379,
        "            APITRACE(\"H264EncStrmStart: ERROR in CABAC Context Init\");"
      ],
      [
        1380,
        "            return H264ENC_MEMORY_ERROR;"
      ],
      [
        1381,
        "        }"
      ],
      [
        1382,
        "    }"
      ],
      [
        1383,
        ""
      ],
      [
        1384,
        "    /* Use the first frame QP in the PPS */"
      ],
      [
        1385,
        "    pEncInst->picParameterSet.picInitQpMinus26 = (int32_t) (rc->qpHdr) - 26;"
      ],
      [
        1386,
        "    pEncInst->picParameterSet.picParameterSetId = 0;"
      ],
      [
        1387,
        ""
      ],
      [
        1388,
        "    if((pEncInst->picParameterSet.enableCabac == 0) ||"
      ],
      [
        1389,
        "       (pEncInst->picParameterSet.enableCabac == 2))"
      ],
      [
        1390,
        "        pEncInst->picParameterSet.entropyCodingMode = ENCHW_NO;"
      ],
      [
        1391,
        "    else"
      ],
      [
        1392,
        "        pEncInst->picParameterSet.entropyCodingMode = ENCHW_YES;"
      ],
      [
        1393,
        ""
      ],
      [
        1394,
        "    /* Init SEI */"
      ],
      [
        1395,
        "    H264InitSei(&rc->sei, pEncInst->seqParameterSet.byteStream,"
      ],
      [
        1396,
        "                rc->hrd, rc->outRateNum, rc->outRateDenom);"
      ],
      [
        1397,
        ""
      ],
      [
        1398,
        "    H264SeqParameterSet(&pEncInst->stream, &pEncInst->seqParameterSet, ENCHW_YES);"
      ],
      [
        1399,
        "    H264AddNaluSize(pEncOut, pEncInst->stream.byteCnt);"
      ],
      [
        1400,
        "    tmp = pEncInst->stream.byteCnt;"
      ],
      [
        1401,
        ""
      ],
      [
        1402,
        "    /* Subset SPS for MVC */"
      ],
      [
        1403,
        "    if (pEncInst->numViews > 1)"
      ],
      [
        1404,
        "    {"
      ],
      [
        1405,
        "        H264SubsetSeqParameterSet(&pEncInst->stream, &pEncInst->seqParameterSet);"
      ],
      [
        1406,
        "        H264AddNaluSize(pEncOut, pEncInst->stream.byteCnt-tmp);"
      ],
      [
        1407,
        "        tmp = pEncInst->stream.byteCnt;"
      ],
      [
        1408,
        "    }"
      ],
      [
        1409,
        ""
      ],
      [
        1410,
        "    H264PicParameterSet(&pEncInst->stream, &pEncInst->picParameterSet);"
      ],
      [
        1411,
        "    H264AddNaluSize(pEncOut, pEncInst->stream.byteCnt-tmp);"
      ],
      [
        1412,
        "    tmp = pEncInst->stream.byteCnt;"
      ],
      [
        1413,
        ""
      ],
      [
        1414,
        "    /* In CABAC mode 2 we need two PPS: one with CAVLC (ppsId=0 for intra) and"
      ],
      [
        1415,
        "     * one with CABAC (ppsId=1 for inter) */"
      ],
      [
        1416,
        "    if (pEncInst->picParameterSet.enableCabac == 2)"
      ],
      [
        1417,
        "    {"
      ],
      [
        1418,
        "        pEncInst->picParameterSet.picParameterSetId = 1;"
      ],
      [
        1419,
        "        pEncInst->picParameterSet.entropyCodingMode = ENCHW_YES;"
      ],
      [
        1420,
        "        H264PicParameterSet(&pEncInst->stream, &pEncInst->picParameterSet);"
      ],
      [
        1421,
        "        H264AddNaluSize(pEncOut, pEncInst->stream.byteCnt-tmp);"
      ],
      [
        1422,
        "        tmp = pEncInst->stream.byteCnt;"
      ],
      [
        1423,
        "    }"
      ],
      [
        1424,
        ""
      ],
      [
        1425,
        "    if(pEncInst->stream.overflow == ENCHW_YES)"
      ],
      [
        1426,
        "    {"
      ],
      [
        1427,
        "        pEncOut->streamSize = 0;"
      ],
      [
        1428,
        "        pEncOut->numNalus = 0;"
      ],
      [
        1429,
        "        APITRACE(\"H264EncStrmStart: ERROR Output buffer too small\");"
      ],
      [
        1430,
        "        return H264ENC_OUTPUT_BUFFER_OVERFLOW;"
      ],
      [
        1431,
        "    }"
      ],
      [
        1432,
        ""
      ],
      [
        1433,
        "    /* Bytes generated */"
      ],
      [
        1434,
        "    pEncOut->streamSize = pEncInst->stream.byteCnt;"
      ],
      [
        1435,
        ""
      ],
      [
        1436,
        "    /* Status == START_STREAM   Stream started */"
      ],
      [
        1437,
        "    pEncInst->encStatus = H264ENCSTAT_START_STREAM;"
      ],
      [
        1438,
        ""
      ],
      [
        1439,
        "    pEncInst->slice.frameNum = 0;"
      ],
      [
        1440,
        "    pEncInst->rateControl.fillerIdx = (uint32_t) (-1);"
      ],
      [
        1441,
        ""
      ],
      [
        1442,
        "    if(rc->hrd == ENCHW_YES)"
      ],
      [
        1443,
        "    {"
      ],
      [
        1444,
        "        /* Update HRD Parameters to RC if needed */"
      ],
      [
        1445,
        "        uint32_t bitrate = H264SpsGetVuiHrdBitRate(&pEncInst->seqParameterSet);"
      ],
      [
        1446,
        "        uint32_t cpbsize = H264SpsGetVuiHrdCpbSize(&pEncInst->seqParameterSet);"
      ],
      [
        1447,
        ""
      ],
      [
        1448,
        "        if ((rc->virtualBuffer.bitRate != (int32_t)bitrate) ||"
      ],
      [
        1449,
        "            (rc->virtualBuffer.bufferSize != (int32_t)cpbsize))"
      ],
      [
        1450,
        "        {"
      ],
      [
        1451,
        "            rc->virtualBuffer.bitRate = bitrate;"
      ],
      [
        1452,
        "            rc->virtualBuffer.bufferSize = cpbsize;"
      ],
      [
        1453,
        "            (void) H264InitRc(rc, 1);"
      ],
      [
        1454,
        "        }"
      ],
      [
        1455,
        "    }"
      ],
      [
        1456,
        ""
      ],
      [
        1457,
        "#ifdef VIDEOSTAB_ENABLED"
      ],
      [
        1458,
        "    /* new stream so reset the stabilization */"
      ],
      [
        1459,
        "    VSAlgReset(&pEncInst->vsSwData);"
      ],
      [
        1460,
        "#endif"
      ],
      [
        1461,
        ""
      ],
      [
        1462,
        "    APITRACE(\"H264EncStrmStart: OK\");"
      ],
      [
        1463,
        "    return H264ENC_OK;"
      ],
      [
        1464,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264EncStrmEncode": {
    "fn": "H264EncStrmEncode",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 1475,
    "endLine": 2214,
    "sig": "H264EncRet H264EncStrmEncode(H264EncInst inst, const H264EncIn * pEncIn, H264EncOut * pEncOut, H264EncSliceReadyCallBackFunc sliceReadyCbFunc, void * pAppData)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_venc_api.c:encode_h264_frame_direct() [&H264EncStrmEncode callback]"
    ],
    "callees": [
      "EWLReserveHw",
      "H264BeforePicRc",
      "EWLReleaseHw",
      "H264InitializePictureBuffer",
      "H264AddNaluSize",
      "EncPreProcess",
      "H264PrefixNal",
      "H264PictureBufferSetRef",
      "H264CodeFrame",
      "H264FillerRc",
      "H264AfterPicRc",
      "EncAsicRecycleInternalImage",
      "H264UpdatePictureBuffer",
      "H264SetBuffer",
      "H264MadInit",
      "H264UpdateSeiTS",
      "H264SeqParameterSet",
      "H264SubsetSeqParameterSet"
    ],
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
    ],
    "lines": [
      [
        1475,
        "H264EncRet H264EncStrmEncode(H264EncInst inst, const H264EncIn * pEncIn,"
      ],
      [
        1476,
        "                             H264EncOut * pEncOut,"
      ],
      [
        1477,
        "                             H264EncSliceReadyCallBackFunc sliceReadyCbFunc,"
      ],
      [
        1478,
        "                             void * pAppData)"
      ],
      [
        1479,
        "{"
      ],
      [
        1480,
        "    h264Instance_s *pEncInst = (h264Instance_s *) inst;"
      ],
      [
        1481,
        "    slice_s *pSlice;"
      ],
      [
        1482,
        "    regValues_s *regs;"
      ],
      [
        1483,
        "    h264EncodeFrame_e ret;"
      ],
      [
        1484,
        "    H264EncPictureCodingType ct;"
      ],
      [
        1485,
        "    picBuffer *picBuffer;"
      ],
      [
        1486,
        "    sliceType_e rcSliceType;"
      ],
      [
        1487,
        "    uint32_t tmp = 0;"
      ],
      [
        1488,
        "    uint32_t setSpsPps = 0;"
      ],
      [
        1489,
        "    int32_t top_pos,bottom_pos;"
      ],
      [
        1490,
        "    APITRACE(\"H264EncStrmEncode#\");"
      ],
      [
        1491,
        "    APITRACEPARAM(\"busLuma\", pEncIn->busLuma);"
      ],
      [
        1492,
        "    APITRACEPARAM(\"busChromaU\", pEncIn->busChromaU);"
      ],
      [
        1493,
        "    APITRACEPARAM(\"busChromaV\", pEncIn->busChromaV);"
      ],
      [
        1494,
        "    APITRACEPARAM(\"pOutBuf\", (unsigned long)pEncIn->pOutBuf);"
      ],
      [
        1495,
        "    APITRACEPARAM(\"busOutBuf\", pEncIn->busOutBuf);"
      ],
      [
        1496,
        "    APITRACEPARAM(\"outBufSize\", pEncIn->outBufSize);"
      ],
      [
        1497,
        "    APITRACEPARAM(\"codingType\", pEncIn->codingType);"
      ],
      [
        1498,
        "    APITRACEPARAM(\"timeIncrement\", pEncIn->timeIncrement);"
      ],
      [
        1499,
        "    APITRACEPARAM(\"busLumaStab\", pEncIn->busLumaStab);"
      ],
      [
        1500,
        "    APITRACEPARAM(\"ipf\", pEncIn->ipf);"
      ],
      [
        1501,
        "    APITRACEPARAM(\"ltrf\", pEncIn->ltrf);"
      ],
      [
        1502,
        ""
      ],
      [
        1503,
        "    /* Check for illegal inputs */"
      ],
      [
        1504,
        "    if((pEncInst == NULL) || (pEncIn == NULL) || (pEncOut == NULL))"
      ],
      [
        1505,
        "    {"
      ],
      [
        1506,
        "        APITRACE(\"H264EncStrmEncode: ERROR Null argument\");"
      ],
      [
        1507,
        "        return H264ENC_NULL_ARGUMENT;"
      ],
      [
        1508,
        "    }"
      ],
      [
        1509,
        ""
      ],
      [
        1510,
        "    /* Check for existing instance */"
      ],
      [
        1511,
        "    if(pEncInst->inst != pEncInst)"
      ],
      [
        1512,
        "    {"
      ],
      [
        1513,
        "        APITRACE(\"H264EncStrmEncode: ERROR Invalid instance\");"
      ],
      [
        1514,
        "        return H264ENC_INSTANCE_ERROR;"
      ],
      [
        1515,
        "    }"
      ],
      [
        1516,
        ""
      ],
      [
        1517,
        "    /* some shortcuts */"
      ],
      [
        1518,
        "    pSlice = &pEncInst->slice;"
      ],
      [
        1519,
        "    regs = &pEncInst->asic.regs;"
      ],
      [
        1520,
        ""
      ],
      [
        1521,
        "    /* Clear the output structure */"
      ],
      [
        1522,
        "    pEncOut->codingType = H264ENC_NOTCODED_FRAME;"
      ],
      [
        1523,
        "    pEncOut->streamSize = 0;"
      ],
      [
        1524,
        "    pEncOut->ipf = pEncOut->ltrf = 0;"
      ],
      [
        1525,
        ""
      ],
      [
        1526,
        "    /* Output buffer for down-scaled picture, 0/NULL when disabled. */"
      ],
      [
        1527,
        "    pEncOut->busScaledLuma    = regs->scaledLumBase;"
      ],
      [
        1528,
        "    pEncOut->scaledPicture = (uint8_t*)pEncInst->asic.scaledImage.virtualAddress;"
      ],
      [
        1529,
        ""
      ],
      [
        1530,
        "    /* Set pointer to the beginning of NAL unit size buffer */"
      ],
      [
        1531,
        "    pEncOut->pNaluSizeBuf = (uint32_t *) pEncInst->asic.sizeTbl.virtualAddress;"
      ],
      [
        1532,
        "    pEncOut->numNalus = pEncInst->naluOffset = 0;"
      ],
      [
        1533,
        "    pEncInst->numNalus = 0;"
      ],
      [
        1534,
        ""
      ],
      [
        1535,
        "    /* Clear the NAL unit size table */"
      ],
      [
        1536,
        "    if(pEncOut->pNaluSizeBuf != NULL)"
      ],
      [
        1537,
        "        pEncOut->pNaluSizeBuf[0] = 0;"
      ],
      [
        1538,
        ""
      ],
      [
        1539,
        "#ifdef EVALUATION_LIMIT"
      ],
      [
        1540,
        "    /* Check for evaluation limit */"
      ],
      [
        1541,
        "    if(pEncInst->frameCnt >= EVALUATION_LIMIT)"
      ],
      [
        1542,
        "    {"
      ],
      [
        1543,
        "        APITRACE(\"H264EncStrmEncode: OK Evaluation limit exceeded\");"
      ],
      [
        1544,
        "        return H264ENC_OK;"
      ],
      [
        1545,
        "    }"
      ],
      [
        1546,
        "#endif"
      ],
      [
        1547,
        ""
      ],
      [
        1548,
        "    /* Check status, INIT and ERROR not allowed */"
      ],
      [
        1549,
        "    if((pEncInst->encStatus != H264ENCSTAT_START_STREAM) &&"
      ],
      [
        1550,
        "       (pEncInst->encStatus != H264ENCSTAT_START_FRAME))"
      ],
      [
        1551,
        "    {"
      ],
      [
        1552,
        "        APITRACE(\"H264EncStrmEncode: ERROR Invalid status\");"
      ],
      [
        1553,
        "        return H264ENC_INVALID_STATUS;"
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
        "    /* Check for invalid input values */"
      ],
      [
        1557,
        "    if((!H264_BUS_ADDRESS_VALID(pEncIn->busOutBuf)) ||"
      ],
      [
        1558,
        "       (pEncIn->pOutBuf == NULL) ||"
      ],
      [
        1559,
        "       (pEncIn->outBufSize < H264ENCSTRMENCODE_MIN_BUF) ||"
      ],
      [
        1560,
        "       (pEncIn->codingType > H264ENC_NONIDR_INTRA_FRAME))"
      ],
      [
        1561,
        "    {"
      ],
      [
        1562,
        "        APITRACE(\"H264EncStrmEncode: ERROR Invalid input. Output buffer\");"
      ],
      [
        1563,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1564,
        "    }"
      ],
      [
        1565,
        ""
      ],
      [
        1566,
        "    switch (pEncInst->preProcess.inputFormat)"
      ],
      [
        1567,
        "    {"
      ],
      [
        1568,
        "    case H264ENC_YUV420_PLANAR:"
      ],
      [
        1569,
        "        if(!H264_BUS_ADDRESS_VALID(pEncIn->busChromaV))"
      ],
      [
        1570,
        "        {"
      ],
      [
        1571,
        "            APITRACE(\"H264EncStrmEncode: ERROR Invalid input busChromaU\");"
      ],
      [
        1572,
        "            return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1573,
        "        }"
      ],
      [
        1574,
        "        /* fall through */"
      ],
      [
        1575,
        "    case H264ENC_YUV420_SEMIPLANAR:"
      ],
      [
        1576,
        "    case H264ENC_YUV420_SEMIPLANAR_VU:"
      ],
      [
        1577,
        "        if(!H264_BUS_ADDRESS_VALID(pEncIn->busChromaU))"
      ],
      [
        1578,
        "        {"
      ],
      [
        1579,
        "            APITRACE(\"H264EncStrmEncode: ERROR Invalid input busChromaU\");"
      ],
      [
        1580,
        "            return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1581,
        "        }"
      ],
      [
        1582,
        "        /* fall through */"
      ],
      [
        1583,
        "    case H264ENC_YUV422_INTERLEAVED_YUYV:"
      ],
      [
        1584,
        "    case H264ENC_YUV422_INTERLEAVED_UYVY:"
      ],
      [
        1585,
        "    case H264ENC_RGB565:"
      ],
      [
        1586,
        "    case H264ENC_BGR565:"
      ],
      [
        1587,
        "    case H264ENC_RGB555:"
      ],
      [
        1588,
        "    case H264ENC_BGR555:"
      ],
      [
        1589,
        "    case H264ENC_RGB444:"
      ],
      [
        1590,
        "    case H264ENC_BGR444:"
      ],
      [
        1591,
        "    case H264ENC_RGB888:"
      ],
      [
        1592,
        "    case H264ENC_BGR888:"
      ],
      [
        1593,
        "    case H264ENC_RGB101010:"
      ],
      [
        1594,
        "    case H264ENC_BGR101010:"
      ],
      [
        1595,
        "    case H264ENC_RGBX8888:"
      ],
      [
        1596,
        "    case H264ENC_BGRX8888:"
      ],
      [
        1597,
        "        if(!H264_BUS_ADDRESS_VALID(pEncIn->busLuma))"
      ],
      [
        1598,
        "        {"
      ],
      [
        1599,
        "            APITRACE(\"H264EncStrmEncode: ERROR Invalid input busLuma\");"
      ],
      [
        1600,
        "            return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1601,
        "        }"
      ],
      [
        1602,
        "        break;"
      ],
      [
        1603,
        "    default:"
      ],
      [
        1604,
        "        APITRACE(\"H264EncStrmEncode: ERROR Invalid input format\");"
      ],
      [
        1605,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1606,
        "    }"
      ],
      [
        1607,
        ""
      ],
      [
        1608,
        "    if(pEncInst->preProcess.videoStab)"
      ],
      [
        1609,
        "    {"
      ],
      [
        1610,
        "        if(!H264_BUS_ADDRESS_VALID(pEncIn->busLumaStab))"
      ],
      [
        1611,
        "        {"
      ],
      [
        1612,
        "            APITRACE(\"H264EncStrmEncode: ERROR Invalid input busLumaStab\");"
      ],
      [
        1613,
        "            return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1614,
        "        }"
      ],
      [
        1615,
        "    }"
      ],
      [
        1616,
        ""
      ],
      [
        1617,
        "    /* Set stream buffer, the size has been checked */"
      ],
      [
        1618,
        "    if(H264SetBuffer(&pEncInst->stream, (uint8_t *) pEncIn->pOutBuf,"
      ],
      [
        1619,
        "                     (int32_t) pEncIn->outBufSize) == ENCHW_NOK)"
      ],
      [
        1620,
        "    {"
      ],
      [
        1621,
        "        APITRACE(\"H264EncStrmEncode: ERROR Invalid output buffer\");"
      ],
      [
        1622,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        1623,
        "    }"
      ],
      [
        1624,
        ""
      ],
      [
        1625,
        "    /* Try to reserve the HW resource */"
      ],
      [
        1626,
        "    if(EWLReserveHw(pEncInst->asic.ewl) == EWL_ERROR)"
      ],
      [
        1627,
        "    {"
      ],
      [
        1628,
        "        APITRACE(\"H264EncStrmEncode: ERROR HW unavailable\");"
      ],
      [
        1629,
        "        return H264ENC_HW_RESERVED;"
      ],
      [
        1630,
        "    }"
      ],
      [
        1631,
        "    /* update in/out buffers */"
      ],
      [
        1632,
        "    regs->inputLumBase = pEncIn->busLuma;"
      ],
      [
        1633,
        "    regs->inputCbBase = pEncIn->busChromaU;"
      ],
      [
        1634,
        "    regs->inputCrBase = pEncIn->busChromaV;"
      ],
      [
        1635,
        ""
      ],
      [
        1636,
        "    regs->outputStrmBase = pEncIn->busOutBuf;"
      ],
      [
        1637,
        "    regs->outputStrmSize = pEncIn->outBufSize;"
      ],
      [
        1638,
        ""
      ],
      [
        1639,
        "    pEncInst->sliceReadyCbFunc = sliceReadyCbFunc;"
      ],
      [
        1640,
        "    pEncInst->pOutBuf = pEncIn->pOutBuf;"
      ],
      [
        1641,
        "    pEncInst->pAppData = pAppData;"
      ],
      [
        1642,
        ""
      ],
      [
        1643,
        "    /* setup stabilization */"
      ],
      [
        1644,
        "    if(pEncInst->preProcess.videoStab)"
      ],
      [
        1645,
        "    {"
      ],
      [
        1646,
        "        regs->vsNextLumaBase = pEncIn->busLumaStab;"
      ],
      [
        1647,
        "    }"
      ],
      [
        1648,
        ""
      ],
      [
        1649,
        "    ct = pEncIn->codingType;"
      ],
      [
        1650,
        "    if((pEncInst->gdrEnabled == 1) && (pEncInst->encStatus == H264ENCSTAT_START_FRAME) && (pEncInst->gdrFirstIntraFrame == 0))"
      ],
      [
        1651,
        "    {"
      ],
      [
        1652,
        "        regs->intraAreaTop = regs->intraAreaLeft = regs->intraAreaBottom ="
      ],
      [
        1653,
        "        regs->intraAreaRight = 255;"
      ],
      [
        1654,
        "        regs->roi1Top = regs->roi1Left = regs->roi1Bottom ="
      ],
      [
        1655,
        "        regs->roi1Right = 255;"
      ],
      [
        1656,
        "        regs->roi1DeltaQp = 0;"
      ],
      [
        1657,
        "        if(pEncIn->codingType == H264ENC_INTRA_FRAME)"
      ],
      [
        1658,
        "        {"
      ],
      [
        1659,
        "            pEncInst->gdrStart++ ;"
      ],
      [
        1660,
        "            ct = H264ENC_PREDICTED_FRAME;"
      ],
      [
        1661,
        "        }"
      ],
      [
        1662,
        "        else if(pEncIn->codingType == H264ENC_NONIDR_INTRA_FRAME)"
      ],
      [
        1663,
        "        {"
      ],
      [
        1664,
        "            ct = H264ENC_PREDICTED_FRAME;"
      ],
      [
        1665,
        "        }"
      ],
      [
        1666,
        "        if(pEncInst->gdrStart)"
      ],
      [
        1667,
        "        {"
      ],
      [
        1668,
        "            if(pEncInst->gdrCount == 0)"
      ],
      [
        1669,
        "                pEncInst->rateControl.sei.insertRecoveryPointMessage = ENCHW_YES;"
      ],
      [
        1670,
        "            else"
      ],
      [
        1671,
        "                pEncInst->rateControl.sei.insertRecoveryPointMessage = ENCHW_NO;"
      ],
      [
        1672,
        "            top_pos = (pEncInst->gdrCount / (1 + pEncInst->interlaced)) * pEncInst->gdrAverageMBRows;"
      ],
      [
        1673,
        "            bottom_pos = 0;"
      ],
      [
        1674,
        "            if(pEncInst->gdrMBLeft)"
      ],
      [
        1675,
        "            {"
      ],
      [
        1676,
        "                if((pEncInst->gdrCount / (1 + (int32_t)pEncInst->interlaced)) < pEncInst->gdrMBLeft)"
      ],
      [
        1677,
        "                {"
      ],
      [
        1678,
        "                    top_pos += (pEncInst->gdrCount / (1 + (int32_t)pEncInst->interlaced));"
      ],
      [
        1679,
        "                    bottom_pos += 1;"
      ],
      [
        1680,
        "                }"
      ],
      [
        1681,
        "                else"
      ],
      [
        1682,
        "                {"
      ],
      [
        1683,
        "                    top_pos += pEncInst->gdrMBLeft;"
      ],
      [
        1684,
        "                }"
      ],
      [
        1685,
        "            }"
      ],
      [
        1686,
        "            bottom_pos += top_pos + pEncInst->gdrAverageMBRows;"
      ],
      [
        1687,
        "#ifndef SEARCH_AREA_SMALL"
      ],
      [
        1688,
        "            bottom_pos += 1;"
      ],
      [
        1689,
        "#endif"
      ],
      [
        1690,
        "            if(bottom_pos > ((int32_t)pEncInst->mbPerCol - 1))"
      ],
      [
        1691,
        "            {"
      ],
      [
        1692,
        "                bottom_pos=pEncInst->mbPerCol - 1;"
      ],
      [
        1693,
        "            }"
      ],
      [
        1694,
        "            "
      ]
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
    }
  },
  "h264_enc_api_c:H264EncStrmEnd": {
    "fn": "H264EncStrmEnd",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 2225,
    "endLine": 2303,
    "sig": "H264EncRet H264EncStrmEnd(H264EncInst inst, const H264EncIn * pEncIn, H264EncOut * pEncOut)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:415 -> ta_venc_destroy)",
      "taco_venc_api.c:taco_venc_destroy_chn() [&H264EncStrmEnd callback]"
    ],
    "callees": [
      "H264AddNaluSize",
      "H264SetBuffer",
      "H264EndOfSequence"
    ],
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
    ],
    "lines": [
      [
        2225,
        "H264EncRet H264EncStrmEnd(H264EncInst inst, const H264EncIn * pEncIn,"
      ],
      [
        2226,
        "                          H264EncOut * pEncOut)"
      ],
      [
        2227,
        "{"
      ],
      [
        2228,
        "    h264Instance_s *pEncInst = (h264Instance_s *) inst;"
      ],
      [
        2229,
        ""
      ],
      [
        2230,
        "    APITRACE(\"H264EncStrmEnd#\");"
      ],
      [
        2231,
        "    APITRACEPARAM(\"busLuma\", pEncIn->busLuma);"
      ],
      [
        2232,
        "    APITRACEPARAM(\"busChromaU\", pEncIn->busChromaU);"
      ],
      [
        2233,
        "    APITRACEPARAM(\"busChromaV\", pEncIn->busChromaV);"
      ],
      [
        2234,
        "    APITRACEPARAM(\"pOutBuf\", (unsigned long)pEncIn->pOutBuf);"
      ],
      [
        2235,
        "    APITRACEPARAM(\"busOutBuf\", pEncIn->busOutBuf);"
      ],
      [
        2236,
        "    APITRACEPARAM(\"outBufSize\", pEncIn->outBufSize);"
      ],
      [
        2237,
        "    APITRACEPARAM(\"codingType\", pEncIn->codingType);"
      ],
      [
        2238,
        "    APITRACEPARAM(\"timeIncrement\", pEncIn->timeIncrement);"
      ],
      [
        2239,
        "    APITRACEPARAM(\"busLumaStab\", pEncIn->busLumaStab);"
      ],
      [
        2240,
        "    APITRACEPARAM(\"ipf\", pEncIn->ipf);"
      ],
      [
        2241,
        "    APITRACEPARAM(\"ltrf\", pEncIn->ltrf);"
      ],
      [
        2242,
        ""
      ],
      [
        2243,
        "    /* Check for illegal inputs */"
      ],
      [
        2244,
        "    if((pEncInst == NULL) || (pEncIn == NULL) || (pEncOut == NULL))"
      ],
      [
        2245,
        "    {"
      ],
      [
        2246,
        "        APITRACE(\"H264EncStrmEnd: ERROR Null argument\");"
      ],
      [
        2247,
        "        return H264ENC_NULL_ARGUMENT;"
      ],
      [
        2248,
        "    }"
      ],
      [
        2249,
        ""
      ],
      [
        2250,
        "    /* Check for existing instance */"
      ],
      [
        2251,
        "    if(pEncInst->inst != pEncInst)"
      ],
      [
        2252,
        "    {"
      ],
      [
        2253,
        "        APITRACE(\"H264EncStrmEnd: ERROR Invalid instance\");"
      ],
      [
        2254,
        "        return H264ENC_INSTANCE_ERROR;"
      ],
      [
        2255,
        "    }"
      ],
      [
        2256,
        ""
      ],
      [
        2257,
        "    /* Check status, this also makes sure that the instance is valid */"
      ],
      [
        2258,
        "    if((pEncInst->encStatus != H264ENCSTAT_START_FRAME) &&"
      ],
      [
        2259,
        "       (pEncInst->encStatus != H264ENCSTAT_START_STREAM))"
      ],
      [
        2260,
        "    {"
      ],
      [
        2261,
        "        APITRACE(\"H264EncStrmEnd: ERROR Invalid status\");"
      ],
      [
        2262,
        "        return H264ENC_INVALID_STATUS;"
      ],
      [
        2263,
        "    }"
      ],
      [
        2264,
        ""
      ],
      [
        2265,
        "    pEncOut->streamSize = 0;"
      ],
      [
        2266,
        ""
      ],
      [
        2267,
        "    /* Set pointer to the beginning of NAL unit size buffer */"
      ],
      [
        2268,
        "    pEncOut->pNaluSizeBuf = (uint32_t *) pEncInst->asic.sizeTbl.virtualAddress;"
      ],
      [
        2269,
        "    pEncOut->numNalus = 0;"
      ],
      [
        2270,
        ""
      ],
      [
        2271,
        "    /* Clear the NAL unit size table */"
      ],
      [
        2272,
        "    if(pEncOut->pNaluSizeBuf != NULL)"
      ],
      [
        2273,
        "        pEncOut->pNaluSizeBuf[0] = 0;"
      ],
      [
        2274,
        ""
      ],
      [
        2275,
        "    /* Check for invalid input values */"
      ],
      [
        2276,
        "    if(pEncIn->pOutBuf == NULL ||"
      ],
      [
        2277,
        "       (pEncIn->outBufSize < H264ENCSTRMSTART_MIN_BUF))"
      ],
      [
        2278,
        "    {"
      ],
      [
        2279,
        "        APITRACE(\"H264EncStrmEnd: ERROR Invalid input. Stream buffer\");"
      ],
      [
        2280,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        2281,
        "    }"
      ],
      [
        2282,
        ""
      ],
      [
        2283,
        "    /* Set stream buffer and check the size */"
      ],
      [
        2284,
        "    if(H264SetBuffer(&pEncInst->stream, (uint8_t *) pEncIn->pOutBuf,"
      ],
      [
        2285,
        "                     (uint32_t) pEncIn->outBufSize) != ENCHW_OK)"
      ],
      [
        2286,
        "    {"
      ],
      [
        2287,
        "        APITRACE(\"H264EncStrmEnd: ERROR Output buffer too small\");"
      ],
      [
        2288,
        "        return H264ENC_INVALID_ARGUMENT;"
      ],
      [
        2289,
        "    }"
      ],
      [
        2290,
        ""
      ],
      [
        2291,
        "    /* Write end-of-stream code */"
      ],
      [
        2292,
        "    H264EndOfSequence(&pEncInst->stream, &pEncInst->seqParameterSet);"
      ],
      [
        2293,
        ""
      ],
      [
        2294,
        "    /* Bytes generated */"
      ],
      [
        2295,
        "    pEncOut->streamSize = pEncInst->stream.byteCnt;"
      ],
      [
        2296,
        "    H264AddNaluSize(pEncOut, pEncInst->stream.byteCnt);"
      ],
      [
        2297,
        ""
      ],
      [
        2298,
        "    /* Status == INIT   Stream ended, next stream can be started */"
      ],
      [
        2299,
        "    pEncInst->encStatus = H264ENCSTAT_INIT;"
      ],
      [
        2300,
        ""
      ],
      [
        2301,
        "    APITRACE(\"H264EncStrmEnd: OK\");"
      ],
      [
        2302,
        "    return H264ENC_OK;"
      ],
      [
        2303,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264AddNaluSize": {
    "fn": "H264AddNaluSize",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 2314,
    "endLine": 2321,
    "sig": "void H264AddNaluSize(H264EncOut * pEncOut, uint32_t naluSizeBytes)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "H264EncApi.c:H264EncStrmStart() [&H264AddNaluSize callback]",
      "H264EncApi.c:H264EncStrmEncode() [&H264AddNaluSize callback]",
      "H264EncApi.c:H264EncStrmEnd() [&H264AddNaluSize callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "pEncOut",
        "type": "H264EncOut *",
        "val": "live(pEncOut)",
        "note": "C 原生签名形参: H264EncOut * pEncOut"
      },
      {
        "name": "naluSizeBytes",
        "type": "uint32_t",
        "val": "live(naluSizeBytes)",
        "note": "C 原生签名形参: uint32_t naluSizeBytes"
      }
    ],
    "lines": [
      [
        2314,
        "void H264AddNaluSize(H264EncOut * pEncOut, uint32_t naluSizeBytes)"
      ],
      [
        2315,
        "{"
      ],
      [
        2316,
        "    if(pEncOut->pNaluSizeBuf != NULL)"
      ],
      [
        2317,
        "    {"
      ],
      [
        2318,
        "        pEncOut->pNaluSizeBuf[pEncOut->numNalus++] = naluSizeBytes;"
      ],
      [
        2319,
        "        pEncOut->pNaluSizeBuf[pEncOut->numNalus] = 0;"
      ],
      [
        2320,
        "    }"
      ],
      [
        2321,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264PrefixNal": {
    "fn": "H264PrefixNal",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 2328,
    "endLine": 2343,
    "sig": "void H264PrefixNal(h264Instance_s *pEncInst)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "H264EncApi.c:H264EncStrmEncode() [&H264PrefixNal callback]"
    ],
    "callees": [
      "H264NalUnitHdr",
      "H264PutBits",
      "H264NalUnitHdrMvcExtension"
    ],
    "params": [
      {
        "name": "pEncInst",
        "type": "h264Instance_s *",
        "val": "live(pEncInst)",
        "note": "C 原生签名形参: h264Instance_s *pEncInst",
        "structId": "h264Instance_s"
      }
    ],
    "lines": [
      [
        2328,
        "void H264PrefixNal(h264Instance_s *pEncInst)"
      ],
      [
        2329,
        "{"
      ],
      [
        2330,
        "    H264NalUnitHdr(&pEncInst->stream, 1, PREFIX,"
      ],
      [
        2331,
        "                    pEncInst->seqParameterSet.byteStream);"
      ],
      [
        2332,
        ""
      ],
      [
        2333,
        "    pEncInst->mvc.anchorPicFlag = (pEncInst->slice.nalUnitType == IDR);"
      ],
      [
        2334,
        "    pEncInst->mvc.priorityId = 0;"
      ],
      [
        2335,
        "    pEncInst->mvc.viewId = 0;"
      ],
      [
        2336,
        "    pEncInst->mvc.temporalId = 0;"
      ],
      [
        2337,
        "    pEncInst->mvc.interViewFlag = 1;"
      ],
      [
        2338,
        ""
      ],
      [
        2339,
        "    H264PutBits(&pEncInst->stream, 0, 1);"
      ],
      [
        2340,
        "    COMMENT(\"svc_extension_flag\");"
      ],
      [
        2341,
        ""
      ],
      [
        2342,
        "    H264NalUnitHdrMvcExtension(&pEncInst->stream, &pEncInst->mvc);"
      ],
      [
        2343,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264EncGetBitsPerPixel": {
    "fn": "H264EncGetBitsPerPixel",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 2350,
    "endLine": 2377,
    "sig": "uint32_t H264EncGetBitsPerPixel(H264EncPictureType type)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_venc_api.c:encode_h264_frame_direct() [&H264EncGetBitsPerPixel callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "type",
        "type": "H264EncPictureType",
        "val": "live(type)",
        "note": "C 原生签名形参: H264EncPictureType type"
      }
    ],
    "lines": [
      [
        2350,
        "uint32_t H264EncGetBitsPerPixel(H264EncPictureType type)"
      ],
      [
        2351,
        "{"
      ],
      [
        2352,
        "    switch (type)"
      ],
      [
        2353,
        "    {"
      ],
      [
        2354,
        "        case H264ENC_YUV420_PLANAR:"
      ],
      [
        2355,
        "        case H264ENC_YUV420_SEMIPLANAR:"
      ],
      [
        2356,
        "        case H264ENC_YUV420_SEMIPLANAR_VU:"
      ],
      [
        2357,
        "            return 12;"
      ],
      [
        2358,
        "        case H264ENC_YUV422_INTERLEAVED_YUYV:"
      ],
      [
        2359,
        "        case H264ENC_YUV422_INTERLEAVED_UYVY:"
      ],
      [
        2360,
        "        case H264ENC_RGB565:"
      ],
      [
        2361,
        "        case H264ENC_BGR565:"
      ],
      [
        2362,
        "        case H264ENC_RGB555:"
      ],
      [
        2363,
        "        case H264ENC_BGR555:"
      ],
      [
        2364,
        "        case H264ENC_RGB444:"
      ],
      [
        2365,
        "        case H264ENC_BGR444:"
      ],
      [
        2366,
        "            return 16;"
      ],
      [
        2367,
        "        case H264ENC_RGB888:"
      ],
      [
        2368,
        "        case H264ENC_BGR888:"
      ],
      [
        2369,
        "        case H264ENC_RGB101010:"
      ],
      [
        2370,
        "        case H264ENC_BGR101010:"
      ],
      [
        2371,
        "        case H264ENC_RGBX8888:"
      ],
      [
        2372,
        "        case H264ENC_BGRX8888:"
      ],
      [
        2373,
        "            return 32;"
      ],
      [
        2374,
        "        default:"
      ],
      [
        2375,
        "            return 0;"
      ],
      [
        2376,
        "    }"
      ],
      [
        2377,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264EncSetTestId": {
    "fn": "H264EncSetTestId",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 2386,
    "endLine": 2404,
    "sig": "H264EncRet H264EncSetTestId(H264EncInst inst, uint32_t testId)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libenc24/linux_reference/test/h264/H264TestBench.c:356 -> H264EncSetTestId"
    ],
    "callees": [],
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
    ],
    "lines": [
      [
        2386,
        "H264EncRet H264EncSetTestId(H264EncInst inst, uint32_t testId)"
      ],
      [
        2387,
        "{"
      ],
      [
        2388,
        "    h264Instance_s *pEncInst = (h264Instance_s *) inst;"
      ],
      [
        2389,
        "    (void) pEncInst;"
      ],
      [
        2390,
        "    (void) testId;"
      ],
      [
        2391,
        ""
      ],
      [
        2392,
        "    APITRACE(\"H264EncSetTestId#\");"
      ],
      [
        2393,
        ""
      ],
      [
        2394,
        "#ifdef INTERNAL_TEST"
      ],
      [
        2395,
        "    pEncInst->testId = testId;"
      ],
      [
        2396,
        "    "
      ],
      [
        2397,
        "    APITRACE(\"H264EncSetTestId# OK\");"
      ],
      [
        2398,
        "    return H264ENC_OK;"
      ],
      [
        2399,
        "#else"
      ],
      [
        2400,
        "    /* Software compiled without testing support, return error always */"
      ],
      [
        2401,
        "    APITRACE(\"H264EncSetTestId# ERROR, testing disabled at compile time\");"
      ],
      [
        2402,
        "    return H264ENC_ERROR;"
      ],
      [
        2403,
        "#endif"
      ],
      [
        2404,
        "}"
      ]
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
    }
  },
  "h264_enc_api_c:H264EncGetMbInfo": {
    "fn": "H264EncGetMbInfo",
    "file": "source/h264/H264EncApi.c",
    "isKernel": false,
    "line": 2414,
    "endLine": 2434,
    "sig": "H264EncRet H264EncGetMbInfo(H264EncInst inst, H264EncOut * pEncOut, uint32_t mbNum)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libenc24/linux_reference/test/h264/H264TestBench.c:2559 -> H264EncGetMbInfo",
      "libenc24/linux_reference/test/h264/H264TestBench.c:2568 -> H264EncGetMbInfo",
      "libenc24/linux_reference/test/h264/H264TestBench.c:2577 -> H264EncGetMbInfo",
      "libenc24/linux_reference/test/h264/H264TestBench.c:2586 -> H264EncGetMbInfo",
      "libenc24/linux_reference/test/h264/H264TestBench.c:2595 -> H264EncGetMbInfo",
      "libenc24/linux_reference/test/h264/H264TestBench.c:2604 -> H264EncGetMbInfo"
    ],
    "callees": [
      "EncAsicGetMvOutput"
    ],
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
    ],
    "lines": [
      [
        2414,
        "H264EncRet H264EncGetMbInfo(H264EncInst inst, H264EncOut * pEncOut, uint32_t mbNum)"
      ],
      [
        2415,
        "{"
      ],
      [
        2416,
        "\th264Instance_s *pEncInst = (h264Instance_s *) inst;"
      ],
      [
        2417,
        ""
      ],
      [
        2418,
        "\tAPITRACE(\"H264EncSetTestId#\");"
      ],
      [
        2419,
        ""
      ],
      [
        2420,
        "\t/* Check for illegal inputs */"
      ],
      [
        2421,
        "\tif (!pEncInst || !pEncOut) {"
      ],
      [
        2422,
        "\t\tAPITRACE(\"H264EncSetTestId: ERROR Null argument\");"
      ],
      [
        2423,
        "\t\treturn H264ENC_NULL_ARGUMENT;"
      ],
      [
        2424,
        "\t}"
      ],
      [
        2425,
        ""
      ],
      [
        2426,
        "\tif (mbNum >= pEncInst->mbPerFrame) {"
      ],
      [
        2427,
        "\t\tAPITRACE(\"H264EncSetTestId: ERROR Invalid argument\");"
      ],
      [
        2428,
        "\t\treturn H264ENC_INVALID_ARGUMENT;"
      ],
      [
        2429,
        "\t}"
      ],
      [
        2430,
        ""
      ],
      [
        2431,
        "\tpEncOut->motionVectors = (int8_t *)EncAsicGetMvOutput(&pEncInst->asic, mbNum);"
      ],
      [
        2432,
        ""
      ],
      [
        2433,
        "\treturn H264ENC_OK;"
      ],
      [
        2434,
        "}"
      ]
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
    }
  },
  "enc_jpeg_cf_c:EncJpegCodeFrame": {
    "fn": "EncJpegCodeFrame",
    "file": "source/jpeg/EncJpegCodeFrame.c",
    "isKernel": false,
    "line": 48,
    "endLine": 159,
    "sig": "jpegEncodeFrame_e EncJpegCodeFrame(jpegInstance_s * inst)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "JpegEncApi.c:JpegEncEncode() [&EncJpegCodeFrame callback]"
    ],
    "callees": [
      "jpegSetNewFrame",
      "EWLDCacheRangeFlush",
      "EncAsicSyncBeforeStart",
      "EncAsicFrameStart",
      "EWLWaitHwRdy",
      "EncAsicStop",
      "EWLReleaseHw",
      "EncAsicCheckStatus_V2",
      "EncAsicSyncAfterDone",
      "EndRi",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
    "params": [
      {
        "name": "inst",
        "type": "jpegInstance_s *",
        "val": "live(inst)",
        "note": "C 原生签名形参: jpegInstance_s * inst",
        "structId": "jpegInstance_s"
      }
    ],
    "lines": [
      [
        48,
        "jpegEncodeFrame_e EncJpegCodeFrame(jpegInstance_s * inst)"
      ],
      [
        49,
        "{"
      ],
      [
        50,
        "    jpegEncodeFrame_e ret;"
      ],
      [
        51,
        "    asicData_s *asic = &inst->asic;"
      ],
      [
        52,
        ""
      ],
      [
        53,
        "    /* set output stream start point in case of whole encoding mode"
      ],
      [
        54,
        "     * and no rst used */"
      ],
      [
        55,
        "    if(inst->stream.byteCnt == 0)"
      ],
      [
        56,
        "    {"
      ],
      [
        57,
        "        inst->jpeg.streamStartAddress = inst->stream.stream;"
      ],
      [
        58,
        "    }"
      ],
      [
        59,
        "    /* set new frame encoding parameters */"
      ],
      [
        60,
        "    jpegSetNewFrame(inst);"
      ],
      [
        61,
        ""
      ],
      [
        62,
        "    /* JPEG header written by CPU to cacheable output buffer:"
      ],
      [
        63,
        "     * writeback before HW reads it from DDR */"
      ],
      [
        64,
        "    if (inst->output_dmabuf_fd > 0) {"
      ],
      [
        65,
        "        EWLLinearMem_t tmp = { .dmabuf_fd = inst->output_dmabuf_fd };"
      ],
      [
        66,
        "        EWLDCacheRangeFlush(asic->ewl, &tmp);"
      ],
      [
        67,
        "    }"
      ],
      [
        68,
        ""
      ],
      [
        69,
        "    /* start hw encoding */"
      ],
      [
        70,
        "    EncAsicSyncBeforeStart(&inst->asic);"
      ],
      [
        71,
        "    EncAsicFrameStart(inst->asic.ewl, &inst->asic.regs);"
      ],
      [
        72,
        "    {"
      ],
      [
        73,
        "        /* Encode one frame */"
      ],
      [
        74,
        "        int32_t ewl_ret;"
      ],
      [
        75,
        ""
      ],
      [
        76,
        "#ifndef JPEG_SIMULATION"
      ],
      [
        77,
        "        /* Wait for IRQ */"
      ],
      [
        78,
        "        ewl_ret = EWLWaitHwRdy(asic->ewl, NULL);"
      ],
      [
        79,
        "#else"
      ],
      [
        80,
        "        return JPEGENCODE_OK;"
      ],
      [
        81,
        "#endif"
      ],
      [
        82,
        "        if(ewl_ret != EWL_OK)"
      ],
      [
        83,
        "        {"
      ],
      [
        84,
        "            ENC_ERR(\"jpeg\", \"wait hw failed, ret=%d\\n\", ewl_ret);"
      ],
      [
        85,
        "            if(ewl_ret == EWL_ERROR)"
      ],
      [
        86,
        "            {"
      ],
      [
        87,
        "                /* IRQ error => Stop and release HW */"
      ],
      [
        88,
        "                ret = JPEGENCODE_SYSTEM_ERROR;"
      ],
      [
        89,
        "            }"
      ],
      [
        90,
        "            else    /*if(ewl_ret == EWL_HW_WAIT_TIMEOUT) */"
      ],
      [
        91,
        "            {"
      ],
      [
        92,
        "                /* IRQ Timeout => Stop and release HW */"
      ],
      [
        93,
        "                ret = JPEGENCODE_TIMEOUT;"
      ],
      [
        94,
        "            }"
      ],
      [
        95,
        ""
      ],
      [
        96,
        "            EncAsicStop(asic->ewl);"
      ],
      [
        97,
        "            /* Release HW so that it can be used by other codecs */"
      ],
      [
        98,
        "            if(EWLReleaseHw(asic->ewl) != EWL_OK)"
      ],
      [
        99,
        "                ret = JPEGENCODE_SYSTEM_ERROR;"
      ],
      [
        100,
        ""
      ],
      [
        101,
        "        }"
      ],
      [
        102,
        "        else"
      ],
      [
        103,
        "        {"
      ],
      [
        104,
        "            int32_t status = EncAsicCheckStatus_V2(asic);"
      ],
      [
        105,
        "            switch (status)"
      ],
      [
        106,
        "            {"
      ],
      [
        107,
        "            case ASIC_STATUS_ERROR:"
      ],
      [
        108,
        "                ret = JPEGENCODE_HW_ERROR;"
      ],
      [
        109,
        "                break;"
      ],
      [
        110,
        "            case ASIC_STATUS_BUFF_FULL:"
      ],
      [
        111,
        "                ret = JPEGENCODE_OK;"
      ],
      [
        112,
        "                inst->stream.overflow = ENCHW_YES;"
      ],
      [
        113,
        "                break;"
      ],
      [
        114,
        "            case ASIC_STATUS_HW_RESET:"
      ],
      [
        115,
        "                ret = JPEGENCODE_HW_RESET;"
      ],
      [
        116,
        "                break;"
      ],
      [
        117,
        "            case ASIC_STATUS_FRAME_READY:"
      ],
      [
        118,
        "                inst->stream.byteCnt &= (~0x07);    /* last not full 64-bit counted in HW data */"
      ],
      [
        119,
        "                inst->stream.byteCnt += asic->regs.outputStrmSize;"
      ],
      [
        120,
        "                ret = JPEGENCODE_OK;"
      ],
      [
        121,
        "                break;"
      ],
      [
        122,
        "            default:"
      ],
      [
        123,
        "                /* should never get here */"
      ],
      [
        124,
        "                ASSERT(0);"
      ],
      [
        125,
        "                ret = JPEGENCODE_HW_ERROR;"
      ],
      [
        126,
        "            }"
      ],
      [
        127,
        "        }"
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
        "    if (ret == JPEGENCODE_OK)"
      ],
      [
        131,
        "        EncAsicSyncAfterDone(&inst->asic);"
      ],
      [
        132,
        ""
      ],
      [
        133,
        "    /* Handle EOI */"
      ],
      [
        134,
        "    if(ret == JPEGENCODE_OK)"
      ],
      [
        135,
        "    {"
      ],
      [
        136,
        "        /* update mcu count */"
      ],
      [
        137,
        "        if(inst->jpeg.codingType == ENC_PARTIAL_FRAME)"
      ],
      [
        138,
        "        {"
      ],
      [
        139,
        "            if((inst->jpeg.mbNum + inst->jpeg.restart.Ri) <"
      ],
      [
        140,
        "               ((uint32_t) inst->jpeg.mbPerFrame))"
      ],
      [
        141,
        "            {"
      ],
      [
        142,
        "                inst->jpeg.mbNum += inst->jpeg.restart.Ri;"
      ],
      [
        143,
        "                inst->jpeg.row += inst->jpeg.sliceRows;"
      ],
      [
        144,
        "            }"
      ],
      [
        145,
        "            else"
      ],
      [
        146,
        "            {"
      ],
      [
        147,
        "                inst->jpeg.mbNum += (inst->jpeg.mbPerFrame - inst->jpeg.mbNum);"
      ],
      [
        148,
        "            }"
      ],
      [
        149,
        "        }"
      ],
      [
        150,
        "        else"
      ],
      [
        151,
        "        {"
      ],
      [
        152,
        "            inst->jpeg.mbNum += inst->jpeg.mbPerFrame;"
      ],
      [
        153,
        "        }"
      ],
      [
        154,
        ""
      ],
      [
        155,
        "        EndRi(&inst->stream, &inst->jpeg);"
      ],
      [
        156,
        "    }"
      ],
      [
        157,
        ""
      ],
      [
        158,
        "    return ret;"
      ],
      [
        159,
        "}"
      ]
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
    }
  },
  "enc_jpeg_cf_c:NextHeader": {
    "fn": "NextHeader",
    "file": "source/jpeg/EncJpegCodeFrame.c",
    "isKernel": false,
    "line": 166,
    "endLine": 172,
    "sig": "void NextHeader(stream_s * stream, jpegData_s * jpeg)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "EncJpegCodeFrame.c:jpegSetNewFrame() [&NextHeader callback]"
    ],
    "callees": [
      "EncJpegHdr"
    ],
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
    ],
    "lines": [
      [
        166,
        "void NextHeader(stream_s * stream, jpegData_s * jpeg)"
      ],
      [
        167,
        "{"
      ],
      [
        168,
        "    if(jpeg->mbNum == 0)"
      ],
      [
        169,
        "    {"
      ],
      [
        170,
        "        (void) EncJpegHdr(stream, jpeg);"
      ],
      [
        171,
        "    }"
      ],
      [
        172,
        "}"
      ]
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
    }
  },
  "enc_jpeg_cf_c:EndRi": {
    "fn": "EndRi",
    "file": "source/jpeg/EncJpegCodeFrame.c",
    "isKernel": false,
    "line": 179,
    "endLine": 182,
    "sig": "void EndRi(stream_s * stream, jpegData_s * jpeg)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "EncJpegCodeFrame.c:EncJpegCodeFrame() [&EndRi callback]"
    ],
    "callees": [],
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
    ],
    "lines": [
      [
        179,
        "void EndRi(stream_s * stream, jpegData_s * jpeg)"
      ],
      [
        180,
        "{"
      ],
      [
        181,
        "    /* not needed anymore, ASIC generates EOI marker */"
      ],
      [
        182,
        "}"
      ]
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
    }
  },
  "enc_jpeg_cf_c:jpegSetNewFrame": {
    "fn": "jpegSetNewFrame",
    "file": "source/jpeg/EncJpegCodeFrame.c",
    "isKernel": false,
    "line": 189,
    "endLine": 237,
    "sig": "void jpegSetNewFrame(jpegInstance_s * inst)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "EncJpegCodeFrame.c:EncJpegCodeFrame() [&jpegSetNewFrame callback]"
    ],
    "callees": [
      "NextHeader"
    ],
    "params": [
      {
        "name": "inst",
        "type": "jpegInstance_s *",
        "val": "live(inst)",
        "note": "C 原生签名形参: jpegInstance_s * inst",
        "structId": "jpegInstance_s"
      }
    ],
    "lines": [
      [
        189,
        "void jpegSetNewFrame(jpegInstance_s * inst)"
      ],
      [
        190,
        "{"
      ],
      [
        191,
        "    regValues_s *regs = &inst->asic.regs;"
      ],
      [
        192,
        ""
      ],
      [
        193,
        "    /* Write next header if needed */"
      ],
      [
        194,
        "    NextHeader(&inst->stream, &inst->jpeg);"
      ],
      [
        195,
        "    /* calculate output start point for hw */"
      ],
      [
        196,
        "    regs->outputStrmSize -= inst->stream.byteCnt;"
      ],
      [
        197,
        "    regs->outputStrmSize /= 8;  /* 64-bit addresses */"
      ],
      [
        198,
        "    regs->outputStrmSize &= (~0x07);    /* 8 multiple size */"
      ],
      [
        199,
        "    /* 64-bit aligned stream base address */"
      ],
      [
        200,
        "    regs->outputStrmBase += (inst->stream.byteCnt & (~0x07));"
      ],
      [
        201,
        "    /* bit offset in the last 64-bit word */"
      ],
      [
        202,
        "    regs->firstFreeBit = (inst->stream.byteCnt & 0x07) * 8;"
      ],
      [
        203,
        "    /* header remainder is byte aligned, max 7 bytes = 56 bits */"
      ],
      [
        204,
        "    if(regs->firstFreeBit != 0)"
      ],
      [
        205,
        "    {"
      ],
      [
        206,
        "        /* 64-bit aligned stream pointer */"
      ],
      [
        207,
        "        uint8_t *pTmp = (uint8_t *) ((size_t) (inst->stream.stream) & (size_t) (~0x07));"
      ],
      [
        208,
        "        uint32_t val;"
      ],
      [
        209,
        ""
      ],
      [
        210,
        "        /* Clear remaining bits */"
      ],
      [
        211,
        "        for (val = 6; val >= regs->firstFreeBit/8; val--)"
      ],
      [
        212,
        "            pTmp[val] = 0;"
      ],
      [
        213,
        ""
      ],
      [
        214,
        "        val = pTmp[0] << 24;"
      ],
      [
        215,
        "        val |= pTmp[1] << 16;"
      ],
      [
        216,
        "        val |= pTmp[2] << 8;"
      ],
      [
        217,
        "        val |= pTmp[3];"
      ],
      [
        218,
        ""
      ],
      [
        219,
        "        regs->strmStartMSB = val;  /* 32 bits to MSB */"
      ],
      [
        220,
        ""
      ],
      [
        221,
        "        if(regs->firstFreeBit > 32)"
      ],
      [
        222,
        "        {"
      ],
      [
        223,
        "            val = pTmp[4] << 24;"
      ],
      [
        224,
        "            val |= pTmp[5] << 16;"
      ],
      [
        225,
        "            val |= pTmp[6] << 8;"
      ],
      [
        226,
        ""
      ],
      [
        227,
        "            regs->strmStartLSB = val;"
      ],
      [
        228,
        "        }"
      ],
      [
        229,
        "        else"
      ],
      [
        230,
        "            regs->strmStartLSB = 0;"
      ],
      [
        231,
        "    }"
      ],
      [
        232,
        "    else"
      ],
      [
        233,
        "    {"
      ],
      [
        234,
        "        regs->strmStartMSB = regs->strmStartLSB = 0;"
      ],
      [
        235,
        "    }"
      ],
      [
        236,
        ""
      ],
      [
        237,
        "}"
      ]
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
    }
  },
  "encpreprocess_c:EncPreProcessAlloc": {
    "fn": "EncPreProcessAlloc",
    "file": "source/common/encpreprocess.c",
    "isKernel": false,
    "line": 80,
    "endLine": 107,
    "sig": "int32_t EncPreProcessAlloc(preProcess_s * preProcess, int32_t mbPerPicture)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "H264Init.c:H264Init() [&EncPreProcessAlloc callback]"
    ],
    "callees": [
      "EWLcalloc",
      "EncPreProcessFree"
    ],
    "params": [
      {
        "name": "preProcess",
        "type": "preProcess_s *",
        "val": "live(preProcess)",
        "note": "C 原生签名形参: preProcess_s * preProcess",
        "structId": "preProcess_s"
      },
      {
        "name": "mbPerPicture",
        "type": "int32_t",
        "val": "live(mbPerPicture)",
        "note": "C 原生签名形参: int32_t mbPerPicture"
      }
    ],
    "lines": [
      [
        80,
        "int32_t EncPreProcessAlloc(preProcess_s * preProcess, int32_t mbPerPicture)"
      ],
      [
        81,
        "{"
      ],
      [
        82,
        "    int32_t status = ENCHW_OK;"
      ],
      [
        83,
        "    int32_t i;"
      ],
      [
        84,
        ""
      ],
      [
        85,
        "    for (i = 0; i < 3; i++) {"
      ],
      [
        86,
        "        preProcess->roiSegmentMap[i] = (uint8_t *)EWLcalloc(mbPerPicture, sizeof(uint8_t));"
      ],
      [
        87,
        "        if (preProcess->roiSegmentMap[i] == NULL) status = ENCHW_NOK;"
      ],
      [
        88,
        "    }"
      ],
      [
        89,
        ""
      ],
      [
        90,
        "    for (i = 0; i < 2; i++) {"
      ],
      [
        91,
        "        preProcess->skinMap[i] = (uint8_t *)EWLcalloc(mbPerPicture, sizeof(uint8_t));"
      ],
      [
        92,
        "        if (preProcess->skinMap[i] == NULL) status = ENCHW_NOK;"
      ],
      [
        93,
        "    }"
      ],
      [
        94,
        ""
      ],
      [
        95,
        "    preProcess->mvMap = (int32_t *)EWLcalloc(mbPerPicture, sizeof(int32_t));"
      ],
      [
        96,
        "    if (preProcess->mvMap == NULL) status = ENCHW_NOK;"
      ],
      [
        97,
        ""
      ],
      [
        98,
        "    preProcess->scoreMap = (uint8_t *)EWLcalloc(mbPerPicture, sizeof(uint8_t));"
      ],
      [
        99,
        "    if (preProcess->scoreMap == NULL) status = ENCHW_NOK;"
      ],
      [
        100,
        ""
      ],
      [
        101,
        "    if (status != ENCHW_OK) {"
      ],
      [
        102,
        "        EncPreProcessFree(preProcess);"
      ],
      [
        103,
        "        return ENCHW_NOK;"
      ],
      [
        104,
        "    }"
      ],
      [
        105,
        ""
      ],
      [
        106,
        "    return ENCHW_OK;"
      ],
      [
        107,
        "}"
      ]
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
    }
  },
  "encpreprocess_c:EncPreProcessFree": {
    "fn": "EncPreProcessFree",
    "file": "source/common/encpreprocess.c",
    "isKernel": false,
    "line": 112,
    "endLine": 131,
    "sig": "void EncPreProcessFree(preProcess_s * preProcess)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:415 -> ta_venc_destroy)",
      "H264Init.c:H264Init() [&EncPreProcessFree callback]",
      "H264Init.c:H264Shutdown() [&EncPreProcessFree callback]",
      "H264Init.c:PpShutdown() [&EncPreProcessFree callback]",
      "encpreprocess.c:EncPreProcessAlloc() [&EncPreProcessFree callback]"
    ],
    "callees": [
      "EWLfree"
    ],
    "params": [
      {
        "name": "preProcess",
        "type": "preProcess_s *",
        "val": "live(preProcess)",
        "note": "C 原生签名形参: preProcess_s * preProcess",
        "structId": "preProcess_s"
      }
    ],
    "lines": [
      [
        112,
        "void EncPreProcessFree(preProcess_s * preProcess)"
      ],
      [
        113,
        "{"
      ],
      [
        114,
        "    int32_t i;"
      ],
      [
        115,
        ""
      ],
      [
        116,
        "    for (i = 0; i < 3; i++) {"
      ],
      [
        117,
        "        if (preProcess->roiSegmentMap[i]) EWLfree(preProcess->roiSegmentMap[i]);"
      ],
      [
        118,
        "        preProcess->roiSegmentMap[i] = NULL;"
      ],
      [
        119,
        "    }"
      ],
      [
        120,
        ""
      ],
      [
        121,
        "    for (i = 0; i < 2; i++) {"
      ],
      [
        122,
        "        if (preProcess->skinMap[i]) EWLfree(preProcess->skinMap[i]);"
      ],
      [
        123,
        "        preProcess->skinMap[i] = NULL;"
      ],
      [
        124,
        "    }"
      ],
      [
        125,
        ""
      ],
      [
        126,
        "    if (preProcess->mvMap) EWLfree(preProcess->mvMap);"
      ],
      [
        127,
        "    preProcess->mvMap = NULL;"
      ],
      [
        128,
        ""
      ],
      [
        129,
        "    if (preProcess->scoreMap) EWLfree(preProcess->scoreMap);"
      ],
      [
        130,
        "    preProcess->scoreMap = NULL;"
      ],
      [
        131,
        "}"
      ]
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
    }
  },
  "encpreprocess_c:EncPreProcessCheck": {
    "fn": "EncPreProcessCheck",
    "file": "source/common/encpreprocess.c",
    "isKernel": false,
    "line": 215,
    "endLine": 276,
    "sig": "int32_t EncPreProcessCheck(const preProcess_s * preProcess)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "H264EncApi.c:H264EncSetPreProcessing() [&EncPreProcessCheck callback]",
      "H264Init.c:CheckParameter() [&EncPreProcessCheck callback]",
      "JpegEncApi.c:JpegEncSetPictureSize() [&EncPreProcessCheck callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "preProcess",
        "type": "const preProcess_s *",
        "val": "live(preProcess)",
        "note": "C 原生签名形参: const preProcess_s * preProcess",
        "structId": "preProcess_s"
      }
    ],
    "lines": [
      [
        215,
        "int32_t EncPreProcessCheck(const preProcess_s * preProcess)"
      ],
      [
        216,
        "{"
      ],
      [
        217,
        "    int32_t status = ENCHW_OK;"
      ],
      [
        218,
        "    uint32_t tmp;"
      ],
      [
        219,
        "    uint32_t width, height;"
      ],
      [
        220,
        ""
      ],
      [
        221,
        "#if 0   /* These limits apply for input stride but camstab needs the"
      ],
      [
        222,
        "           actual pixels without padding. */"
      ],
      [
        223,
        "    uint32_t w_mask;"
      ],
      [
        224,
        ""
      ],
      [
        225,
        "    /* Check width limits: lum&ch strides must be full 64-bit addresses */"
      ],
      [
        226,
        "    if(preProcess->inputFormat == 0)        /* YUV 420 planar */"
      ],
      [
        227,
        "        w_mask = 0x0F;                      /* 16 multiple */"
      ],
      [
        228,
        "    else if(preProcess->inputFormat <= 1)   /* YUV 420 semiplanar */"
      ],
      [
        229,
        "        w_mask = 0x07;                      /* 8 multiple  */"
      ],
      [
        230,
        "    else if(preProcess->inputFormat <= 9)   /* YUYV 422 or 16-bit RGB */"
      ],
      [
        231,
        "        w_mask = 0x03;                      /* 4 multiple  */"
      ],
      [
        232,
        "    else                                    /* 32-bit RGB */"
      ],
      [
        233,
        "        w_mask = 0x01;                      /* 2 multiple  */"
      ],
      [
        234,
        ""
      ],
      [
        235,
        "    if(preProcess->lumWidthSrc & w_mask)"
      ],
      [
        236,
        "    {"
      ],
      [
        237,
        "        status = ENCHW_NOK;"
      ],
      [
        238,
        "    }"
      ],
      [
        239,
        "#endif"
      ],
      [
        240,
        ""
      ],
      [
        241,
        "    if(preProcess->lumHeightSrc & 0x01)"
      ],
      [
        242,
        "    {"
      ],
      [
        243,
        "        status = ENCHW_NOK;"
      ],
      [
        244,
        "    }"
      ],
      [
        245,
        ""
      ],
      [
        246,
        "    if(preProcess->lumWidthSrc > MAX_INPUT_IMAGE_WIDTH)"
      ],
      [
        247,
        "    {"
      ],
      [
        248,
        "        status = ENCHW_NOK;"
      ],
      [
        249,
        "    }"
      ],
      [
        250,
        ""
      ],
      [
        251,
        "    width = preProcess->lumWidth;"
      ],
      [
        252,
        "    height = preProcess->lumHeight;"
      ],
      [
        253,
        "    if(preProcess->rotation)"
      ],
      [
        254,
        "    {"
      ],
      [
        255,
        "        uint32_t tmp;"
      ],
      [
        256,
        ""
      ],
      [
        257,
        "        tmp = width;"
      ],
      [
        258,
        "        width = height;"
      ],
      [
        259,
        "        height = tmp;"
      ],
      [
        260,
        "    }"
      ],
      [
        261,
        ""
      ],
      [
        262,
        "    /* Bottom right corner */"
      ],
      [
        263,
        "    tmp = preProcess->horOffsetSrc + width;"
      ],
      [
        264,
        "    if(tmp > preProcess->lumWidthSrc)"
      ],
      [
        265,
        "    {"
      ],
      [
        266,
        "        status = ENCHW_NOK;"
      ],
      [
        267,
        "    }"
      ],
      [
        268,
        ""
      ],
      [
        269,
        "    tmp = preProcess->verOffsetSrc + height;"
      ],
      [
        270,
        "    if(tmp > preProcess->lumHeightSrc)"
      ],
      [
        271,
        "    {"
      ],
      [
        272,
        "        status = ENCHW_NOK;"
      ],
      [
        273,
        "    }"
      ],
      [
        274,
        ""
      ],
      [
        275,
        "    return status;"
      ],
      [
        276,
        "}"
      ]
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
    }
  },
  "encpreprocess_c:EncPreProcess": {
    "fn": "EncPreProcess",
    "file": "source/common/encpreprocess.c",
    "isKernel": false,
    "line": 288,
    "endLine": 464,
    "sig": "void EncPreProcess(asicData_s * asic, preProcess_s * preProcess)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "H264EncApi.c:H264EncStrmEncode() [&EncPreProcess callback]",
      "JpegEncApi.c:JpegEncEncode() [&EncPreProcess callback]"
    ],
    "callees": [
      "EncAdaptiveROI"
    ],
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
    ],
    "lines": [
      [
        288,
        "void EncPreProcess(asicData_s * asic, preProcess_s * preProcess)"
      ],
      [
        289,
        "{"
      ],
      [
        290,
        "    uint32_t tmp;"
      ],
      [
        291,
        "    uint32_t width, height;"
      ],
      [
        292,
        "    regValues_s *regs;"
      ],
      [
        293,
        "    uint32_t stride;"
      ],
      [
        294,
        "    uint32_t horOffsetSrc = preProcess->horOffsetSrc;"
      ],
      [
        295,
        "    "
      ],
      [
        296,
        "    ASSERT(asic != NULL && preProcess != NULL);"
      ],
      [
        297,
        ""
      ],
      [
        298,
        "    regs = &asic->regs;"
      ],
      [
        299,
        "    // printf(\"thread_id = %ld 00000---horOffsetSrc = %d regs.outputStrmSize = %d\\n\", thread_id, horOffsetSrc, regs->outputStrmSize);"
      ],
      [
        300,
        "    stride = (preProcess->lumWidthSrc + 15) & (~15); /* 16 pixel multiple stride */"
      ],
      [
        301,
        ""
      ],
      [
        302,
        "    /* When input is interlaced frame containing two fields we read the frame"
      ],
      [
        303,
        "       with twice the width and crop the left(top) or right(bottom) field. */"
      ],
      [
        304,
        "    if (preProcess->interlacedFrame) {"
      ],
      [
        305,
        "        if (preProcess->bottomField) horOffsetSrc += stride;"
      ],
      [
        306,
        "        stride *= 2;"
      ],
      [
        307,
        "    }"
      ],
      [
        308,
        ""
      ],
      [
        309,
        "    /* cropping */"
      ],
      [
        310,
        "    if(preProcess->inputFormat <= 2)    /* YUV 420 planar/semiplanar */"
      ],
      [
        311,
        "    {"
      ],
      [
        312,
        "        /* Input image position after crop and stabilization */"
      ],
      [
        313,
        "        tmp = preProcess->verOffsetSrc;"
      ],
      [
        314,
        "        tmp *= stride;"
      ],
      [
        315,
        "        tmp += horOffsetSrc;"
      ],
      [
        316,
        "        regs->inputLumBase += (tmp & (~7));"
      ],
      [
        317,
        "        regs->inputLumaBaseOffset = tmp & 7;"
      ],
      [
        318,
        ""
      ],
      [
        319,
        "        if(preProcess->videoStab)"
      ],
      [
        320,
        "            regs->vsNextLumaBase += (tmp & (~7));"
      ],
      [
        321,
        ""
      ],
      [
        322,
        "        /* Chroma */"
      ],
      [
        323,
        "        if(preProcess->inputFormat == 0)"
      ],
      [
        324,
        "        {"
      ],
      [
        325,
        "            tmp = preProcess->verOffsetSrc / 2;"
      ],
      [
        326,
        "            tmp *= stride / 2;"
      ],
      [
        327,
        "            tmp += horOffsetSrc / 2;"
      ],
      [
        328,
        ""
      ],
      [
        329,
        "            regs->inputCbBase += (tmp & (~7));"
      ],
      [
        330,
        "            regs->inputCrBase += (tmp & (~7));"
      ],
      [
        331,
        "            regs->inputChromaBaseOffset = tmp & 7;"
      ],
      [
        332,
        "        }"
      ],
      [
        333,
        "        else"
      ],
      [
        334,
        "        {"
      ],
      [
        335,
        "            tmp = preProcess->verOffsetSrc / 2;"
      ],
      [
        336,
        "            tmp *= stride / 2;"
      ],
      [
        337,
        "            tmp += horOffsetSrc / 2;"
      ],
      [
        338,
        "            tmp *= 2;"
      ],
      [
        339,
        ""
      ],
      [
        340,
        "            regs->inputCbBase += (tmp & (~7));"
      ],
      [
        341,
        "            regs->inputChromaBaseOffset = tmp & 7;"
      ],
      [
        342,
        "        }"
      ],
      [
        343,
        "    }"
      ],
      [
        344,
        "    else if(preProcess->inputFormat <= 10)    /* YUV 422 / RGB 16bpp */"
      ],
      [
        345,
        "    {"
      ],
      [
        346,
        "        /* Input image position after crop and stabilization */"
      ],
      [
        347,
        "        tmp = preProcess->verOffsetSrc;"
      ],
      [
        348,
        "        tmp *= stride;"
      ],
      [
        349,
        "        tmp += horOffsetSrc;"
      ],
      [
        350,
        "        tmp *= 2;"
      ],
      [
        351,
        ""
      ],
      [
        352,
        "        regs->inputLumBase += (tmp & (~7));"
      ],
      [
        353,
        "        regs->inputLumaBaseOffset = tmp & 7;"
      ],
      [
        354,
        "        regs->inputChromaBaseOffset = (regs->inputLumaBaseOffset / 4) * 4;"
      ],
      [
        355,
        ""
      ],
      [
        356,
        "        if(preProcess->videoStab)"
      ],
      [
        357,
        "            regs->vsNextLumaBase += (tmp & (~7));"
      ],
      [
        358,
        "    }"
      ],
      [
        359,
        "    else     /* RGB 32bpp */"
      ],
      [
        360,
        "    {"
      ],
      [
        361,
        "        /* Input image position after crop and stabilization */"
      ],
      [
        362,
        "        tmp = preProcess->verOffsetSrc;"
      ],
      [
        363,
        "        tmp *= stride;"
      ],
      [
        364,
        "        tmp += horOffsetSrc;"
      ],
      [
        365,
        "        tmp *= 4;"
      ],
      [
        366,
        ""
      ],
      [
        367,
        "        regs->inputLumBase += (tmp & (~7));"
      ],
      [
        368,
        "        /* Note: HW does the cropping AFTER RGB to YUYV conversion"
      ],
      [
        369,
        "         * so the offset is calculated using 16bpp */"
      ],
      [
        370,
        "        regs->inputLumaBaseOffset = (tmp & 7)/2;"
      ],
      [
        371,
        ""
      ],
      [
        372,
        "        if(preProcess->videoStab)"
      ],
      [
        373,
        "            regs->vsNextLumaBase += (tmp & (~7));"
      ],
      [
        374,
        "    }"
      ],
      [
        375,
        ""
      ],
      [
        376,
        "    /* YUV subsampling, map API values into HW reg values */"
      ],
      [
        377,
        "    regs->inputImageFormat = inputFormatMapping[preProcess->inputFormat];"
      ],
      [
        378,
        "    regs->inputRgb32Swap = rgb32InputSwap[preProcess->inputFormat];"
      ],
      [
        379,
        ""
      ],
      [
        380,
        "    if (preProcess->inputFormat == 2)"
      ],
      [
        381,
        "        regs->chromaSwap = 1;"
      ],
      [
        382,
        ""
      ],
      [
        383,
        "    regs->inputImageRotation = preProcess->rotation;"
      ],
      [
        384,
        ""
      ],
      [
        385,
        "    /* source image setup, size and fill */"
      ],
      [
        386,
        "    width = preProcess->lumWidth;"
      ],
      [
        387,
        "    height = preProcess->lumHeight;"
      ],
      [
        388,
        ""
      ],
      [
        389,
        "    /* Scaling ratio for down-scaling, fixed point 1.16, calculate from"
      ],
      [
        390,
        "        rotated dimensions. */"
      ],
      [
        391,
        "    if (preProcess->scaledWidth && preProcess->scaledHeight &&"
      ],
      [
        392,
        "        preProcess->scaledOutput) {"
      ],
      [
        393,
        "        uint32_t width16 = (width+15)/16*16;"
      ],
      [
        394,
        "        uint32_t height16 = (height+15)/16*16;"
      ],
      [
        395,
        ""
      ],
      [
        396,
        "        regs->scaledWidth = preProcess->scaledWidth;"
      ],
      [
        397,
        "        regs->scaledHeight = preProcess->scaledHeight;"
      ],
      [
        398,
        "        if(preProcess->rotation) {"
      ],
      [
        399,
        "            /* Scaling factors calculated from overfilled dimensions. */"
      ],
      [
        400,
        "            regs->scaledWidthRatio ="
      ],
      [
        401,
        "                            (uint32_t)(preProcess->scaledWidth << 16) / width16 + 1;"
      ],
      [
        402,
        "            regs->scaledHeightRatio ="
      ],
      [
        403,
        "                            (uint32_t)(preProcess->scaledHeight << 16) / height16 +1;"
      ],
      [
        404,
        "        } else {"
      ],
      [
        405,
        "            /* Scaling factors calculated from image pixels, round upwards. */"
      ],
      [
        406,
        "            regs->scaledWidthRatio ="
      ],
      [
        407,
        "                            (uint32_t)(preProcess->scaledWidth << 16) / width + 1;"
      ],
      [
        408,
        "            regs->scaledHeightRatio ="
      ],
      [
        409,
        "                            (uint32_t)(preProcess->scaledHeight << 16) / height + 1;"
      ],
      [
        410,
        "            /* Adjust horizontal scaling factor using overfilled dimensions"
      ],
      [
        411,
        "               to avoid problems in HW implementation with pixel leftover. */"
      ],
      [
        412,
        "            regs->scaledWidthRatio ="
      ],
      [
        413,
        "                ((regs->scaledWidthRatio * width16) & 0xFFF0000) / width16 + 1;"
      ],
      [
        414,
        "        }"
      ],
      [
        415,
        "        regs->scaledHeightRatio = MIN(65536, regs->scaledHeightRatio);"
      ],
      [
        416,
        "        regs->scaledWidthRatio = MIN(65536, regs->scaledWidthRatio);"
      ],
      [
        417,
        "    } else {"
      ],
      [
        418,
        "        regs->scaledWidth = regs->scaledHeight = 0;"
      ],
      [
        419,
        "        regs->scaledWidthRatio = regs->scaledHeightRatio = 0;"
      ],
      [
        420,
        "    }"
      ],
      [
        421,
        ""
      ],
      [
        422,
        "    /* For rotated image, swap dimensions back to normal. */"
      ],
      [
        423,
        "    if(preProcess->rotation)"
      ],
      [
        424,
        "    {"
      ],
      [
        425,
        "        uint32_t tmp;"
      ],
      [
        426,
        ""
      ],
      [
        427,
        "        tmp = width;"
      ],
      [
        428,
        "        width = height;"
      ],
      [
        429,
        "        height = tmp;"
      ],
      [
        430,
        "    }"
      ],
      [
        431,
        ""
      ],
      [
        432,
        "    /* Set mandatory input parameters in asic structure */"
      ],
      [
        433,
        "    regs->mbsInRow = (width + 15) / 16;"
      ],
      [
        434,
        "    regs->mbsInCol = (height + 15) / 16;"
      ],
      [
        435,
        "    regs->pixelsOnRow = stride;"
      ],
      [
        436,
        ""
      ],
      [
        437,
        "    /* Set the overfill values */"
      ],
      [
        438,
        "    if(width & 0x0F)"
      ],
      [
        439,
        "        regs->xFill = (16 - (width & 0x0F)) / 4;"
      ],
      [
        440,
        "    else"
      ],
      [
        441,
        "        regs->xFill = 0;"
      ],
      [
        442,
        ""
      ],
      [
        443,
        "    if(height & 0x0F)"
      ],
      [
        444,
        "        regs->yFill = 16 - (height & 0x0F);"
      ],
      [
        445,
        "    else"
      ],
      [
        446,
        "        regs->yFill = 0;"
      ],
      [
        447,
        ""
      ],
      [
        448,
        "    /* video stabilization */"
      ],
      [
        449,
        "    if(regs->codingType != ASIC_JPEG && preProcess->videoStab != 0)"
      ],
      [
        450,
        "        regs->vsMode = 2;"
      ],
      [
        451,
        "    else"
      ],
      [
        452,
        "        regs->vsMode = 0;"
      ],
      [
        453,
        ""
      ],
      [
        454,
        "    /* Adaptive Region of Interest */"
      ],
      [
        455,
        "    if (preProcess->adaptiveRoi)"
      ],
      [
        456,
        "        EncAdaptiveROI(asic, preProcess);"
      ],
      [
        457,
        ""
      ],
      [
        458,
        "    // printf(\"thread_id = %ld 00000---horOffsetSrc = %d regs.outputStrmSize = %d\\n\", thread_id, horOffsetSrc, regs->outputStrmSize);"
      ],
      [
        459,
        "#ifdef TRACE_PREPROCESS"
      ],
      [
        460,
        "    EncTracePreProcess(preProcess);"
      ],
      [
        461,
        "#endif"
      ],
      [
        462,
        ""
      ],
      [
        463,
        "    return;"
      ],
      [
        464,
        "}"
      ]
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
    }
  },
  "encpreprocess_c:EncSetColorConversion": {
    "fn": "EncSetColorConversion",
    "file": "source/common/encpreprocess.c",
    "isKernel": false,
    "line": 476,
    "endLine": 525,
    "sig": "void EncSetColorConversion(preProcess_s * preProcess, asicData_s * asic)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "H264EncApi.c:H264EncSetPreProcessing() [&EncSetColorConversion callback]",
      "H264Init.c:SetParameter() [&EncSetColorConversion callback]",
      "JpegEncApi.c:JpegEncInit() [&EncSetColorConversion callback]",
      "JpegEncApi.c:JpegEncSetPictureSize() [&EncSetColorConversion callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "preProcess",
        "type": "preProcess_s *",
        "val": "live(preProcess)",
        "note": "C 原生签名形参: preProcess_s * preProcess",
        "structId": "preProcess_s"
      },
      {
        "name": "asic",
        "type": "asicData_s *",
        "val": "live(asic)",
        "note": "C 原生签名形参: asicData_s * asic",
        "structId": "asicData_s"
      }
    ],
    "lines": [
      [
        476,
        "void EncSetColorConversion(preProcess_s * preProcess, asicData_s * asic)"
      ],
      [
        477,
        "{"
      ],
      [
        478,
        "    regValues_s *regs;"
      ],
      [
        479,
        ""
      ],
      [
        480,
        "    ASSERT(asic != NULL && preProcess != NULL);"
      ],
      [
        481,
        ""
      ],
      [
        482,
        "    regs = &asic->regs;"
      ],
      [
        483,
        ""
      ],
      [
        484,
        "    switch (preProcess->colorConversionType)"
      ],
      [
        485,
        "    {"
      ],
      [
        486,
        "        case 0:         /* BT.601 */"
      ],
      [
        487,
        "        default:"
      ],
      [
        488,
        "            /* Y  = 0.2989 R + 0.5866 G + 0.1145 B"
      ],
      [
        489,
        "             * Cb = 0.5647 (B - Y) + 128"
      ],
      [
        490,
        "             * Cr = 0.7132 (R - Y) + 128"
      ],
      [
        491,
        "             */"
      ],
      [
        492,
        "            preProcess->colorConversionType = 0;"
      ],
      [
        493,
        "            regs->colorConversionCoeffA = preProcess->colorConversionCoeffA = 19589;"
      ],
      [
        494,
        "            regs->colorConversionCoeffB = preProcess->colorConversionCoeffB = 38443;"
      ],
      [
        495,
        "            regs->colorConversionCoeffC = preProcess->colorConversionCoeffC = 7504;"
      ],
      [
        496,
        "            regs->colorConversionCoeffE = preProcess->colorConversionCoeffE = 37008;"
      ],
      [
        497,
        "            regs->colorConversionCoeffF = preProcess->colorConversionCoeffF = 46740;"
      ],
      [
        498,
        "            break;"
      ],
      [
        499,
        ""
      ],
      [
        500,
        "        case 1:         /* BT.709 */"
      ],
      [
        501,
        "            /* Y  = 0.2126 R + 0.7152 G + 0.0722 B"
      ],
      [
        502,
        "             * Cb = 0.5389 (B - Y) + 128"
      ],
      [
        503,
        "             * Cr = 0.6350 (R - Y) + 128"
      ],
      [
        504,
        "             */"
      ],
      [
        505,
        "            regs->colorConversionCoeffA = preProcess->colorConversionCoeffA = 13933;"
      ],
      [
        506,
        "            regs->colorConversionCoeffB = preProcess->colorConversionCoeffB = 46871;"
      ],
      [
        507,
        "            regs->colorConversionCoeffC = preProcess->colorConversionCoeffC = 4732;"
      ],
      [
        508,
        "            regs->colorConversionCoeffE = preProcess->colorConversionCoeffE = 35317;"
      ],
      [
        509,
        "            regs->colorConversionCoeffF = preProcess->colorConversionCoeffF = 41615;"
      ],
      [
        510,
        "            break;"
      ],
      [
        511,
        ""
      ],
      [
        512,
        "        case 2:         /* User defined */"
      ],
      [
        513,
        "            /* Limitations for coefficients: A+B+C <= 65536 */"
      ],
      [
        514,
        "            regs->colorConversionCoeffA = preProcess->colorConversionCoeffA;"
      ],
      [
        515,
        "            regs->colorConversionCoeffB = preProcess->colorConversionCoeffB;"
      ],
      [
        516,
        "            regs->colorConversionCoeffC = preProcess->colorConversionCoeffC;"
      ],
      [
        517,
        "            regs->colorConversionCoeffE = preProcess->colorConversionCoeffE;"
      ],
      [
        518,
        "            regs->colorConversionCoeffF = preProcess->colorConversionCoeffF;"
      ],
      [
        519,
        "    }"
      ],
      [
        520,
        ""
      ],
      [
        521,
        "    /* Setup masks to separate R, G and B from RGB */"
      ],
      [
        522,
        "    regs->rMaskMsb = rgbMaskBits[preProcess->inputFormat][0];"
      ],
      [
        523,
        "    regs->gMaskMsb = rgbMaskBits[preProcess->inputFormat][1];"
      ],
      [
        524,
        "    regs->bMaskMsb = rgbMaskBits[preProcess->inputFormat][2];"
      ],
      [
        525,
        "}"
      ]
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
    }
  },
  "encpreprocess_c:SkinMb": {
    "fn": "SkinMb",
    "file": "source/common/encpreprocess.c",
    "isKernel": false,
    "line": 530,
    "endLine": 557,
    "sig": "static uint8_t SkinMb(encOutputMbInfo_s * mbInfo, preProcess_s * preProcess)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "encpreprocess.c:EncAdaptiveROI() [&SkinMb callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "mbInfo",
        "type": "encOutputMbInfo_s *",
        "val": "live(mbInfo)",
        "note": "C 原生签名形参: encOutputMbInfo_s * mbInfo"
      },
      {
        "name": "preProcess",
        "type": "preProcess_s *",
        "val": "live(preProcess)",
        "note": "C 原生签名形参: preProcess_s * preProcess",
        "structId": "preProcess_s"
      }
    ],
    "lines": [
      [
        530,
        "static uint8_t SkinMb(encOutputMbInfo_s * mbInfo, preProcess_s * preProcess)"
      ],
      [
        531,
        "{"
      ],
      [
        532,
        "    int32_t y, cb, cr;"
      ],
      [
        533,
        "    int32_t sensitivity = preProcess->adaptiveRoiColor;"
      ],
      [
        534,
        ""
      ],
      [
        535,
        "    y = mbInfo->yMean;"
      ],
      [
        536,
        "    cb = mbInfo->cbMean + preProcess->cbComp;"
      ],
      [
        537,
        "    cr = mbInfo->crMean + preProcess->crComp;"
      ],
      [
        538,
        ""
      ],
      [
        539,
        "    /* Luma limits for skin */"
      ],
      [
        540,
        "    if (y < 40 || y > 220) return 0;"
      ],
      [
        541,
        ""
      ],
      [
        542,
        "    /* Filter out mbs with low MAD */"
      ],
      [
        543,
        "    if (mbInfo->inputMad_div128 <= H1ENC_AROI_SKIN_MAD_THRESHOLD)"
      ],
      [
        544,
        "        return 0;"
      ],
      [
        545,
        ""
      ],
      [
        546,
        "    /* Skin tone region defined with five lines. */"
      ],
      [
        547,
        "    /* Sensitivity == color temperature -10 == 2000K (red), +10 == 6000K (blue) */"
      ],
      [
        548,
        "    if ((cr + cb >= 249) &&"
      ],
      [
        549,
        "        (cb >= 100-y/10-sensitivity) &&"
      ],
      [
        550,
        "        (cr + cb*3/4 <= 250) &&"
      ],
      [
        551,
        "        (cb <= 128+sensitivity/2) &&"
      ],
      [
        552,
        "        (cr - cb >= 2 + y/10 - y*sensitivity/100)) {"
      ],
      [
        553,
        "        return 1;"
      ],
      [
        554,
        "    }"
      ],
      [
        555,
        ""
      ],
      [
        556,
        "    return 0;"
      ],
      [
        557,
        "}"
      ]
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
    }
  },
  "encpreprocess_c:GetWbCompensation": {
    "fn": "GetWbCompensation",
    "file": "source/common/encpreprocess.c",
    "isKernel": false,
    "line": 563,
    "endLine": 609,
    "sig": "static void GetWbCompensation(preProcess_s * preProcess, asicData_s *asic)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "encpreprocess.c:EncAdaptiveROI() [&GetWbCompensation callback]"
    ],
    "callees": [
      "EncAsicGetMvOutput"
    ],
    "params": [
      {
        "name": "preProcess",
        "type": "preProcess_s *",
        "val": "live(preProcess)",
        "note": "C 原生签名形参: preProcess_s * preProcess",
        "structId": "preProcess_s"
      },
      {
        "name": "asic",
        "type": "asicData_s *",
        "val": "live(asic)",
        "note": "C 原生签名形参: asicData_s *asic",
        "structId": "asicData_s"
      }
    ],
    "lines": [
      [
        563,
        "static void GetWbCompensation(preProcess_s * preProcess, asicData_s *asic)"
      ],
      [
        564,
        "{"
      ],
      [
        565,
        "    int32_t mbPerRow = preProcess->lumWidth/16;"
      ],
      [
        566,
        "    int32_t mbPerCol = preProcess->lumHeight/16;"
      ],
      [
        567,
        "    int32_t mbPerFrame = mbPerRow * mbPerCol;"
      ],
      [
        568,
        "    int32_t mb, i;"
      ],
      [
        569,
        "    int32_t yhist[256] = {0};"
      ],
      [
        570,
        "    int32_t ymax=0, ymax_cbavg=0, ymax_cravg=0, ymax_cnt=0;"
      ],
      [
        571,
        "    encOutputMbInfo_s *mbInfo;"
      ],
      [
        572,
        ""
      ],
      [
        573,
        ""
      ],
      [
        574,
        "    /* Create luminance histogram and find luminance maximum. */"
      ],
      [
        575,
        "    for (mb = 0; mb < mbPerFrame; mb++) {"
      ],
      [
        576,
        "        mbInfo = (encOutputMbInfo_s *)EncAsicGetMvOutput(asic, mb);"
      ],
      [
        577,
        "        yhist[mbInfo->yMean]++;"
      ],
      [
        578,
        "    }"
      ],
      [
        579,
        "    /* Find the highest luminance values, resolution affects how many values"
      ],
      [
        580,
        "       are needed. */"
      ],
      [
        581,
        "    for (i = 255; i > 150; i--) {"
      ],
      [
        582,
        "        ymax_cnt += yhist[i];"
      ],
      [
        583,
        "        if (ymax_cnt > mbPerFrame/512) break;"
      ],
      [
        584,
        "    }"
      ],
      [
        585,
        "    ymax = MIN(i, 235);"
      ],
      [
        586,
        ""
      ],
      [
        587,
        "    /* Find the average chrominance of the highest luminance macroblocks. */"
      ],
      [
        588,
        "    ymax_cnt=0;"
      ],
      [
        589,
        "    for (mb = 0; mb < mbPerFrame; mb++) {"
      ],
      [
        590,
        "        mbInfo = (encOutputMbInfo_s *)EncAsicGetMvOutput(asic, mb);"
      ],
      [
        591,
        "        if (mbInfo->yMean >= ymax) {"
      ],
      [
        592,
        "            ymax_cnt++;"
      ],
      [
        593,
        "            ymax_cbavg += mbInfo->cbMean;"
      ],
      [
        594,
        "            ymax_cravg += mbInfo->crMean;"
      ],
      [
        595,
        "        }"
      ],
      [
        596,
        "    }"
      ],
      [
        597,
        "    if (!ymax_cnt) ymax_cnt++;"
      ],
      [
        598,
        "    ymax_cbavg /= ymax_cnt;"
      ],
      [
        599,
        "    ymax_cravg /= ymax_cnt;"
      ],
      [
        600,
        "    ymax = MIN(ymax, 235);"
      ],
      [
        601,
        ""
      ],
      [
        602,
        "    /* Calculate the white balance compensation. */"
      ],
      [
        603,
        "    preProcess->cbComp = (127-ymax_cbavg)*20/(255-ymax);"
      ],
      [
        604,
        "    preProcess->crComp = (127-ymax_cravg)*20/(255-ymax);"
      ],
      [
        605,
        ""
      ],
      [
        606,
        "    /* Don't try to compensate if low lightness. */"
      ],
      [
        607,
        "    if (ymax <= 150 || ymax_cnt <= mbPerFrame/512)"
      ],
      [
        608,
        "        preProcess->cbComp = preProcess->crComp = 0;"
      ],
      [
        609,
        "}"
      ]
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
    }
  },
  "encpreprocess_c:FilterMap": {
    "fn": "FilterMap",
    "file": "source/common/encpreprocess.c",
    "isKernel": false,
    "line": 614,
    "endLine": 645,
    "sig": "static void FilterMap(uint8_t *skinmapf, uint8_t *skinmap, int32_t mbPerRow, int32_t mbPerCol, int32_t boxw, int32_t boxh)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "encpreprocess.c:EncAdaptiveROI() [&FilterMap callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "skinmapf",
        "type": "uint8_t *",
        "val": "live(skinmapf)",
        "note": "C 原生签名形参: uint8_t *skinmapf"
      },
      {
        "name": "skinmap",
        "type": "uint8_t *",
        "val": "live(skinmap)",
        "note": "C 原生签名形参: uint8_t *skinmap"
      },
      {
        "name": "mbPerRow",
        "type": "int32_t",
        "val": "live(mbPerRow)",
        "note": "C 原生签名形参: int32_t mbPerRow"
      },
      {
        "name": "mbPerCol",
        "type": "int32_t",
        "val": "live(mbPerCol)",
        "note": "C 原生签名形参: int32_t mbPerCol"
      },
      {
        "name": "boxw",
        "type": "int32_t",
        "val": "live(boxw)",
        "note": "C 原生签名形参: int32_t boxw"
      },
      {
        "name": "boxh",
        "type": "int32_t",
        "val": "live(boxh)",
        "note": "C 原生签名形参: int32_t boxh"
      }
    ],
    "lines": [
      [
        614,
        "static void FilterMap(uint8_t *skinmapf, uint8_t *skinmap, int32_t mbPerRow, int32_t mbPerCol,"
      ],
      [
        615,
        "              int32_t boxw, int32_t boxh)"
      ],
      [
        616,
        "{"
      ],
      [
        617,
        "    int32_t mbPerFrame = mbPerRow*mbPerCol;"
      ],
      [
        618,
        "    int32_t mb, x, y, j, k;"
      ],
      [
        619,
        "    int32_t cnt;"
      ],
      [
        620,
        "    int32_t weight;"
      ],
      [
        621,
        ""
      ],
      [
        622,
        "    /* Rectancular filter with given dimensions: 2*boxw+1, 2*boxh+1 */"
      ],
      [
        623,
        "    weight = mbPerCol*2/3;"
      ],
      [
        624,
        "    for (mb = mbPerRow; mb < mbPerRow*boxh; mb++)"
      ],
      [
        625,
        "        skinmapf[mb] = 0;"
      ],
      [
        626,
        "    for (y = boxh; y < mbPerCol-boxh; y++) {"
      ],
      [
        627,
        "        for (x = boxw; x < mbPerRow-boxw; x++) {"
      ],
      [
        628,
        "            cnt = 0;"
      ],
      [
        629,
        "            for (j = y-boxh; j <= y+boxh; j++) {"
      ],
      [
        630,
        "                for (k = x-boxw; k <= x+boxw; k++) {"
      ],
      [
        631,
        "                    cnt += skinmap[j*mbPerRow+k];"
      ],
      [
        632,
        "                }"
      ],
      [
        633,
        "            }"
      ],
      [
        634,
        "            /* Weight filter based on location (MB row) */"
      ],
      [
        635,
        "            if (y < mbPerCol/3)"
      ],
      [
        636,
        "                cnt *= 2*weight+y;"
      ],
      [
        637,
        "            else"
      ],
      [
        638,
        "                cnt *= 3*weight-y;"
      ],
      [
        639,
        ""
      ],
      [
        640,
        "            skinmapf[y*mbPerRow+x] = MIN(255, cnt/mbPerCol);"
      ],
      [
        641,
        "        }"
      ],
      [
        642,
        "    }"
      ],
      [
        643,
        "    for (mb = mbPerFrame-mbPerRow*boxh; mb < mbPerFrame-mbPerRow; mb++)"
      ],
      [
        644,
        "        skinmapf[mb] = 0;"
      ],
      [
        645,
        "}"
      ]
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
    }
  },
  "encpreprocess_c:ScoreMb": {
    "fn": "ScoreMb",
    "file": "source/common/encpreprocess.c",
    "isKernel": false,
    "line": 650,
    "endLine": 670,
    "sig": "static uint8_t ScoreMb(int32_t i, preProcess_s * preProcess)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "encpreprocess.c:EncAdaptiveROI() [&ScoreMb callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "i",
        "type": "int32_t",
        "val": "live(i)",
        "note": "C 原生签名形参: int32_t i"
      },
      {
        "name": "preProcess",
        "type": "preProcess_s *",
        "val": "live(preProcess)",
        "note": "C 原生签名形参: preProcess_s * preProcess",
        "structId": "preProcess_s"
      }
    ],
    "lines": [
      [
        650,
        "static uint8_t ScoreMb(int32_t i, preProcess_s * preProcess)"
      ],
      [
        651,
        "{"
      ],
      [
        652,
        "    uint8_t *skinmapf = preProcess->skinMap[1];  /* Skin map after filter */"
      ],
      [
        653,
        "    int32_t *mvMap = preProcess->mvMap;"
      ],
      [
        654,
        "    int32_t motionScore = 0;"
      ],
      [
        655,
        ""
      ],
      [
        656,
        "    if (preProcess->adaptiveRoiMotion < 0) {"
      ],
      [
        657,
        "        int32_t mvThreshold = -preProcess->mvFrames*preProcess->adaptiveRoiMotion;"
      ],
      [
        658,
        ""
      ],
      [
        659,
        "        /* Negative motion sensitivity rules out MBs below threshold. */"
      ],
      [
        660,
        "        if ((preProcess->mvFrames > 2) && (mvMap[i] < mvThreshold)) return 0;"
      ],
      [
        661,
        "    } else if (preProcess->adaptiveRoiMotion > 0) {"
      ],
      [
        662,
        "        int32_t mvThreshold = preProcess->mvFrames*preProcess->adaptiveRoiMotion;"
      ],
      [
        663,
        ""
      ],
      [
        664,
        "        /* Positive motion sensitivity includes MBs above threshold. */"
      ],
      [
        665,
        "        if ((preProcess->mvFrames) && (mvMap[i] > mvThreshold))"
      ],
      [
        666,
        "            motionScore = mvMap[i]/preProcess->mvFrames;"
      ],
      [
        667,
        "    }"
      ],
      [
        668,
        ""
      ],
      [
        669,
        "    return MIN(255, skinmapf[i] + motionScore);"
      ],
      [
        670,
        "}"
      ]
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
    }
  },
  "encpreprocess_c:EncAdaptiveROI": {
    "fn": "EncAdaptiveROI",
    "file": "source/common/encpreprocess.c",
    "isKernel": false,
    "line": 682,
    "endLine": 877,
    "sig": "void EncAdaptiveROI(asicData_s * asic, preProcess_s * preProcess)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "encpreprocess.c:EncPreProcess() [&EncAdaptiveROI callback]"
    ],
    "callees": [
      "EWLmemcpy",
      "EWLmemset",
      "EncAsicGetMvOutput",
      "GetWbCompensation",
      "SkinMb",
      "FilterMap",
      "ScoreMb"
    ],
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
    ],
    "lines": [
      [
        682,
        "void EncAdaptiveROI(asicData_s * asic, preProcess_s * preProcess)"
      ],
      [
        683,
        "{"
      ],
      [
        684,
        "    int32_t mbPerRow = preProcess->lumWidth/16;"
      ],
      [
        685,
        "    int32_t mbPerCol = preProcess->lumHeight/16;"
      ],
      [
        686,
        "    int32_t mbPerFrame = mbPerRow * mbPerCol;"
      ],
      [
        687,
        "    int32_t skinCount = 0;"
      ],
      [
        688,
        "    int32_t mapCount = 0;"
      ],
      [
        689,
        "    int32_t prevSkinCount = 0;"
      ],
      [
        690,
        "    int32_t threshold, mb;"
      ],
      [
        691,
        "    int32_t boxh, boxw;"
      ],
      [
        692,
        "    int32_t reuseMap = 0, clearMap = 0;"
      ],
      [
        693,
        "    uint8_t *skinmap = preProcess->skinMap[0];   /* Skin detected mbs */"
      ],
      [
        694,
        "    uint8_t *skinmapf = preProcess->skinMap[1];  /* Skin map after filter */"
      ],
      [
        695,
        "    uint8_t *roimap;"
      ],
      [
        696,
        "    encOutputMbInfo_s *mbInfo;"
      ],
      [
        697,
        ""
      ],
      [
        698,
        "    /* Macroblock filter box dimensions. */"
      ],
      [
        699,
        "    preProcess->boxh = boxh = MAX(1, H1ENC_AROI_FILTER_BOX_HEIGHT);"
      ],
      [
        700,
        "    preProcess->boxw = boxw = MAX(1, H1ENC_AROI_FILTER_BOX_WIDTH);"
      ],
      [
        701,
        ""
      ],
      [
        702,
        "    ASSERT(asic);"
      ],
      [
        703,
        ""
      ],
      [
        704,
        "    if (preProcess->roiCoded) {"
      ],
      [
        705,
        "        /* The map from previous frame was coded into stream => save it */"
      ],
      [
        706,
        "        EWLmemcpy(preProcess->roiSegmentMap[1],"
      ],
      [
        707,
        "                  preProcess->roiSegmentMap[0], mbPerFrame);"
      ],
      [
        708,
        "        preProcess->roiMbCount[1] = preProcess->roiMbCount[0];"
      ],
      [
        709,
        "        preProcess->roiCoded = 0;"
      ],
      [
        710,
        "    }"
      ],
      [
        711,
        ""
      ],
      [
        712,
        "    if (preProcess->intra) {"
      ],
      [
        713,
        "        /* Intra frame resets segment map. AROI not used for intra frames. */"
      ],
      [
        714,
        "        if (preProcess->roiMbCount[1])"
      ],
      [
        715,
        "            EWLmemset(preProcess->roiSegmentMap[1], 0, mbPerFrame);"
      ],
      [
        716,
        "        if (preProcess->roiMbCount[2])"
      ],
      [
        717,
        "            EWLmemset(preProcess->roiSegmentMap[2], 0, mbPerFrame);"
      ],
      [
        718,
        "        if (preProcess->mvFrames)"
      ],
      [
        719,
        "            EWLmemset(preProcess->mvMap, 0, mbPerFrame*sizeof(int32_t));"
      ],
      [
        720,
        "        preProcess->roiUpdate = 0;"
      ],
      [
        721,
        "        preProcess->roiMbCount[1] = 0;"
      ],
      [
        722,
        "        preProcess->roiMbCount[2] = 0;"
      ],
      [
        723,
        "        preProcess->prevMapCount = 999;"
      ],
      [
        724,
        "        preProcess->mvFrames = 0;"
      ],
      [
        725,
        "#ifdef DEBUG_AROI"
      ],
      [
        726,
        "        TraceAroi(asic, preProcess, 9, preProcess->roiMbCount[2]);"
      ],
      [
        727,
        "        TraceAroiYuv(asic, preProcess);"
      ],
      [
        728,
        "#endif"
      ],
      [
        729,
        "        return;"
      ],
      [
        730,
        "    }"
      ],
      [
        731,
        ""
      ],
      [
        732,
        "    if (preProcess->adaptiveRoiMotion) {"
      ],
      [
        733,
        "        preProcess->mvFrames++;"
      ],
      [
        734,
        "        /* Cumulative sum for macroblock motion. */"
      ],
      [
        735,
        "        for (mb = 0; mb < mbPerFrame; mb++) {"
      ],
      [
        736,
        "            mbInfo = (encOutputMbInfo_s *)EncAsicGetMvOutput(asic, mb);"
      ],
      [
        737,
        "            preProcess->mvMap[mb] += ABS(mbInfo->mvX[0]) + ABS(mbInfo->mvY[0]);"
      ],
      [
        738,
        "        }"
      ],
      [
        739,
        "    }"
      ],
      [
        740,
        ""
      ],
      [
        741,
        "#ifdef DEBUG_AROI"
      ],
      [
        742,
        "    if (preProcess->adaptiveRoiMotion)"
      ],
      [
        743,
        "        TraceAroi(asic, preProcess, 1, 0);"
      ],
      [
        744,
        "#endif"
      ],
      [
        745,
        ""
      ],
      [
        746,
        "    /* Force using map atleast a defined number of frames after update. */"
      ],
      [
        747,
        "    if (preProcess->prevMapCount < H1ENC_AROI_MIN_UPDATE_FRAMES) {"
      ],
      [
        748,
        "        preProcess->prevMapCount++;"
      ],
      [
        749,
        "        preProcess->roiUpdate = 0;"
      ],
      [
        750,
        "    } else {"
      ],
      [
        751,
        ""
      ],
      [
        752,
        "        /* Try to detect if the frame white balance is invalid and determine"
      ],
      [
        753,
        "           chroma compensation to fix the white balance. */"
      ],
      [
        754,
        "        if (H1ENC_AROI_WHITE_BALANCE_FIX)"
      ],
      [
        755,
        "            GetWbCompensation(preProcess, asic);"
      ],
      [
        756,
        ""
      ],
      [
        757,
        "        /* Find macroblocks with skin color and motion vectors for non-skin. */"
      ],
      [
        758,
        "        for (mb = 0; mb < mbPerFrame; mb++) {"
      ],
      [
        759,
        "            mbInfo = (encOutputMbInfo_s *)EncAsicGetMvOutput(asic, mb);"
      ],
      [
        760,
        "            skinmap[mb] = SkinMb(mbInfo, preProcess);"
      ],
      [
        761,
        "            if (skinmap[mb]) skinCount++;"
      ],
      [
        762,
        "        }"
      ],
      [
        763,
        ""
      ],
      [
        764,
        "#ifdef DEBUG_AROI"
      ],
      [
        765,
        "        TraceAroi(asic, preProcess, 0, skinCount);"
      ],
      [
        766,
        "#endif"
      ],
      [
        767,
        ""
      ],
      [
        768,
        "        /* Filter based on found skin macroblocks. */"
      ],
      [
        769,
        "        FilterMap(skinmapf, skinmap, mbPerRow, mbPerCol, boxw, boxh);"
      ],
      [
        770,
        ""
      ],
      [
        771,
        "        /* Threshold for macroblock scores based on filter area, adjusted"
      ],
      [
        772,
        "           by the percentage of skin MBs / frame and motion sensitivity. */"
      ],
      [
        773,
        "        threshold = (boxh*2+1)*(boxw*2+1)*H1ENC_AROI_SCORE_THRESHOLD;"
      ],
      [
        774,
        "        if (skinCount)"
      ],
      [
        775,
        "            threshold = MAX(1, threshold - threshold*mbPerFrame/skinCount/200);"
      ],
      [
        776,
        "        if (preProcess->adaptiveRoiMotion > 0)"
      ],
      [
        777,
        "            threshold += preProcess->adaptiveRoiMotion;"
      ],
      [
        778,
        ""
      ],
      [
        779,
        "        /* Score thresholding to create ROI segment map */"
      ],
      [
        780,
        "        roimap = preProcess->roiSegmentMap[0];"
      ],
      [
        781,
        "        for (mb = mbPerRow; mb < mbPerFrame-mbPerRow; mb++) {"
      ],
      [
        782,
        "            preProcess->scoreMap[mb] = ScoreMb(mb, preProcess);"
      ],
      [
        783,
        "            roimap[mb] = (preProcess->scoreMap[mb] >= threshold);"
      ],
      [
        784,
        "        }"
      ],
      [
        785,
        ""
      ],
      [
        786,
        "        /* Remove one macroblock holes in segment map */"
      ],
      [
        787,
        "        for (mb = mbPerRow; mb < mbPerFrame-mbPerRow; mb++) {"
      ],
      [
        788,
        "            roimap[mb] = (roimap[mb-1] + roimap[mb] + roimap[mb+1]) > 1;"
      ],
      [
        789,
        "        }"
      ],
      [
        790,
        ""
      ],
      [
        791,
        "        /* Compare previous and new map to find out if it is worth to update */"
      ],
      [
        792,
        "        skinCount = mapCount = 0;"
      ],
      [
        793,
        "        for (mb = mbPerRow; mb < mbPerFrame-mbPerRow; mb++) {"
      ],
      [
        794,
        "            if (preProcess->roiSegmentMap[0][mb] && preProcess->roiSegmentMap[1][mb])"
      ],
      [
        795,
        "                mapCount++; /* Overlapping maps */"
      ],
      [
        796,
        "            if (preProcess->roiSegmentMap[0][mb])"
      ],
      [
        797,
        "                skinCount++;"
      ],
      [
        798,
        "        }"
      ],
      [
        799,
        "        preProcess->roiMbCount[0] = skinCount;"
      ],
      [
        800,
        "        prevSkinCount = preProcess->roiMbCount[1];"
      ],
      [
        801,
        ""
      ],
      [
        802,
        "        /* Threshold for changing map, adjust the threshold from 80% => 95%"
      ],
      [
        803,
        "           as more frames get coded with the same map. */"
      ],
      [
        804,
        "        threshold = MIN(H1ENC_AROI_UPDATE_THRESHOLD+preProcess->prevMapCount, 95);"
      ],
      [
        805,
        ""
      ],
      [
        806,
        "        /* Threshold for not finding a small area to focus on */"
      ],
      [
        807,
        "        if (skinCount > mbPerFrame/3) {"
      ],
      [
        808,
        "            /* New skin map is too big, we can either use the previous map or"
      ],
      [
        809,
        "               no map at all. */"
      ],
      [
        810,
        "            if (mapCount >= prevSkinCount*threshold/100) reuseMap = 1;"
      ],
      [
        811,
        "            else clearMap = 1;"
      ],
      [
        812,
        "        } else if ((mapCount >= skinCount*threshold/100) &&"
      ],
      [
        813,
        "                   (mapCount >= prevSkinCount*threshold/100)) {"
      ],
      [
        814,
        "            reuseMap = 1;"
      ],
      [
        815,
        "        }"
      ],
      [
        816,
        ""
      ],
      [
        817,
        "        if (clearMap) {"
      ],
      [
        818,
        "            /* Clear segment map. */"
      ],
      [
        819,
        "            if (preProcess->roiMbCount[0])"
      ],
      [
        820,
        "                EWLmemset(preProcess->roiSegmentMap[0], 0, mbPerFrame);"
      ],
      [
        821,
        "            if (preProcess->roiMbCount[2])"
      ],
      [
        822,
        "                EWLmemset(preProcess->roiSegmentMap[2], 0, mbPerFrame);"
      ],
      [
        823,
        "            if (preProcess->mvFrames)"
      ],
      [
        824,
        "                EWLmemset(preProcess->mvMap, 0, mbPerFrame*sizeof(int32_t));"
      ],
      [
        825,
        "            preProcess->roiMbCount[0] = 0;"
      ],
      [
        826,
        "            preProcess->roiMbCount[2] = 0;"
      ],
      [
        827,
        "            preProcess->mvFrames = 0;"
      ],
      [
        828,
        "            preProcess->prevMapCount = 999;"
      ],
      [
        829,
        "            preProcess->roiUpdate = 1;"
      ],
      [
        830,
        "        } else if (reuseMap) {"
      ],
      [
        831,
        "            /* Reuse previous map for this frame. */"
      ],
      [
        832,
        "            EWLmemcpy(preProcess->roiSegmentMap[0],"
      ],
      [
        833,
        "                      preProcess->roiSegmentMap[1], mbPerFrame);"
      ],
      [
        834,
        "            preProcess->roiMbCount[0] = preProcess->roiMbCount[1];"
      ],
      [
        835,
        "            preProcess->prevMapCount++;"
      ],
      [
        836,
        "            preProcess->roiUpdate = 0;"
      ],
      [
        837,
        "        } else {"
      ],
      [
        838,
        "            /* New segment map for ROI. */"
      ],
      [
        839,
        "            preProcess->prevMapCount = 1;"
      ],
      [
        840,
        ""
      ],
      [
        841,
        "            /* Reset motion map for each new ROI */"
      ],
      [
        842,
        "            if (preProcess->mvFrames)"
      ],
      [
        843,
        "                EWLmemset(preProcess->mvMap, 0, mbPerFrame*sizeof(int32_t));"
      ],
      [
        844,
        "            preProcess->mvFrames = 0;"
      ],
      [
        845,
        ""
      ],
      [
        846,
        "            /* Expand the new segment map with the size of filter box. */"
      ],
      [
        847,
        "            EWLmemset(preProcess->roiSegmentMap[2], 0, mbPerFrame);"
      ],
      [
        848,
        "            for (mb = boxh*mbPerRow+boxw; mb < mbPerFrame-mbPerRow*boxh-boxw; mb++) {"
      ],
      [
        849,
        "                int32_t i,j;"
      ],
      [
        850,
        ""
      ],
      [
        851,
        "                if (preProcess->roiSegmentMap[0][mb]) {"
      ],
      [
        852,
        "                    for (i = 0; i <= boxw; i++) {"
      ],
      [
        853,
        "                        for (j = 0; j <= boxh; j++) {"
      ],
      [
        854,
        "                            preProcess->roiSegmentMap[2][mb+j*mbPerRow+i] = 1;"
      ],
      [
        855,
        "                            preProcess->roiSegmentMap[2][mb+j*mbPerRow-i] = 1;"
      ],
      [
        856,
        "                            preProcess->roiSegmentMap[2][mb-j*mbPerRow+i] = 1;"
      ],
      [
        857,
        "                            preProcess->roiSegmentMap[2][mb-j*mbPerRow-i] = 1;"
      ],
      [
        858,
        "                        }"
      ],
      [
        859,
        "                    }"
      ],
      [
        860,
        "                }"
      ],
      [
        861,
        "            }"
      ],
      [
        862,
        "            skinCount = 0;"
      ],
      [
        863,
        "            for (mb = 0; mb < mbPerFrame; mb++) {"
      ],
      [
        864,
        "                if (preProcess->roiSegmentMap[2][mb]) skinCount++;"
      ],
      [
        865,
        "            }"
      ],
      [
        866,
        "            /* Segments will be updated based on ROI MB counts */"
      ],
      [
        867,
        "            preProcess->roiMbCount[2] = skinCount;"
      ],
      [
        868,
        "            preProcess->roiUpdate = 1;"
      ],
      [
        869,
        "        }"
      ],
      [
        870,
        ""
      ],
      [
        871,
        "    }"
      ],
      [
        872,
        ""
      ],
      [
        873,
        "#ifdef DEBUG_AROI"
      ],
      [
        874,
        "    TraceAroi(asic, preProcess, 9, preProcess->roiMbCount[2]);"
      ],
      [
        875,
        "    TraceAroiYuv(asic, preProcess);"
      ],
      [
        876,
        "#endif"
      ],
      [
        877,
        "}"
      ]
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
    }
  },
  "encasic_v2_c:EncAsicMemAlloc_V2": {
    "fn": "EncAsicMemAlloc_V2",
    "file": "source/common/encasiccontroller_v2.c",
    "isKernel": false,
    "line": 83,
    "endLine": 222,
    "sig": "int32_t EncAsicMemAlloc_V2(asicData_s * asic, uint32_t width, uint32_t height, uint32_t scaledWidth, uint32_t scaledHeight, uint32_t encodingType, uint32_t numRefBuffsLum, uint32_t numRefBuffsChr)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "H264Init.c:H264Init() [&EncAsicMemAlloc_V2 callback]",
      "JpegEncApi.c:JpegEncSetPictureSize() [&EncAsicMemAlloc_V2 callback]"
    ],
    "callees": [
      "EWLMallocRefFrm",
      "EncAsicMemFree_V2",
      "EWLMallocLinear",
      "EWLmemset"
    ],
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
    ],
    "lines": [
      [
        83,
        "int32_t EncAsicMemAlloc_V2(asicData_s * asic, uint32_t width, uint32_t height,"
      ],
      [
        84,
        "                       uint32_t scaledWidth, uint32_t scaledHeight,"
      ],
      [
        85,
        "                       uint32_t encodingType, uint32_t numRefBuffsLum, uint32_t numRefBuffsChr)"
      ],
      [
        86,
        "{"
      ],
      [
        87,
        "    uint32_t mbTotal, i;"
      ],
      [
        88,
        "    regValues_s *regs;"
      ],
      [
        89,
        "    EWLLinearMem_t *buff = NULL;"
      ],
      [
        90,
        ""
      ],
      [
        91,
        "    ASSERT(asic != NULL);"
      ],
      [
        92,
        "    ASSERT(width != 0);"
      ],
      [
        93,
        "    ASSERT(height != 0);"
      ],
      [
        94,
        "    ASSERT((height % 2) == 0);"
      ],
      [
        95,
        "    ASSERT((width % 4) == 0);"
      ],
      [
        96,
        "    ASSERT(sizeof(encOutputMbInfoDebug_s)%8 == 0);"
      ],
      [
        97,
        "    ASSERT(sizeof(encOutputMbInfo_s)%8 == 0);"
      ],
      [
        98,
        ""
      ],
      [
        99,
        "    regs = &asic->regs;"
      ],
      [
        100,
        ""
      ],
      [
        101,
        "    regs->codingType = encodingType;"
      ],
      [
        102,
        ""
      ],
      [
        103,
        "    width = (width + 15) / 16;"
      ],
      [
        104,
        "    height = (height + 15) / 16;"
      ],
      [
        105,
        ""
      ],
      [
        106,
        "    mbTotal = width * height;"
      ],
      [
        107,
        ""
      ],
      [
        108,
        "    /* Allocate H.264 internal memories */"
      ],
      [
        109,
        "    if(regs->codingType != ASIC_JPEG)"
      ],
      [
        110,
        "    {"
      ],
      [
        111,
        "        /* The sizes of the memories */"
      ],
      [
        112,
        "        uint32_t internalImageLumaSize = mbTotal * (16 * 16);"
      ],
      [
        113,
        "        uint32_t internalImageChromaSize = mbTotal * (2 * 8 * 8);"
      ],
      [
        114,
        ""
      ],
      [
        115,
        "        ASSERT((numRefBuffsLum >= 1) && (numRefBuffsLum <= ASIC_FRAME_BUF_LUM_MAX));"
      ],
      [
        116,
        "        ASSERT((numRefBuffsChr >= 2) && (numRefBuffsChr <= ASIC_FRAME_BUF_CHR_MAX));"
      ],
      [
        117,
        ""
      ],
      [
        118,
        "        for (i = 0; i < numRefBuffsLum; i++)"
      ],
      [
        119,
        "        {"
      ],
      [
        120,
        "            if(EWLMallocRefFrm(asic->ewl, internalImageLumaSize,"
      ],
      [
        121,
        "                               &asic->internalImageLuma[i]) != EWL_OK)"
      ],
      [
        122,
        "            {"
      ],
      [
        123,
        "                EncAsicMemFree_V2(asic);"
      ],
      [
        124,
        "                return ENCHW_NOK;"
      ],
      [
        125,
        "            }"
      ],
      [
        126,
        "        }"
      ],
      [
        127,
        ""
      ],
      [
        128,
        "        for (i = 0; i < numRefBuffsChr; i++)"
      ],
      [
        129,
        "        {"
      ],
      [
        130,
        "            if(EWLMallocRefFrm(asic->ewl, internalImageChromaSize,"
      ],
      [
        131,
        "                               &asic->internalImageChroma[i]) != EWL_OK)"
      ],
      [
        132,
        "            {"
      ],
      [
        133,
        "                EncAsicMemFree_V2(asic);"
      ],
      [
        134,
        "                return ENCHW_NOK;"
      ],
      [
        135,
        "            }"
      ],
      [
        136,
        "        }"
      ],
      [
        137,
        ""
      ],
      [
        138,
        "        /* Set base addresses to the registers */"
      ],
      [
        139,
        "        regs->internalImageLumBaseW = asic->internalImageLuma[0].busAddress;"
      ],
      [
        140,
        "        regs->internalImageChrBaseW = asic->internalImageChroma[0].busAddress;"
      ],
      [
        141,
        "        if (numRefBuffsLum > 1)"
      ],
      [
        142,
        "            regs->internalImageLumBaseR[0] = asic->internalImageLuma[1].busAddress;"
      ],
      [
        143,
        "        else"
      ],
      [
        144,
        "            regs->internalImageLumBaseR[0] = asic->internalImageLuma[0].busAddress;"
      ],
      [
        145,
        "        regs->internalImageChrBaseR[0] = asic->internalImageChroma[1].busAddress;"
      ],
      [
        146,
        ""
      ],
      [
        147,
        "        /* Optional scaled image output */"
      ],
      [
        148,
        "        if(scaledWidth && scaledHeight) {"
      ],
      [
        149,
        "            if (EWLMallocRefFrm(asic->ewl, scaledWidth*scaledHeight*2,"
      ],
      [
        150,
        "                           &asic->scaledImage) != EWL_OK)"
      ],
      [
        151,
        "            {"
      ],
      [
        152,
        "                EncAsicMemFree_V2(asic);"
      ],
      [
        153,
        "                return ENCHW_NOK;"
      ],
      [
        154,
        "            }"
      ],
      [
        155,
        "            regs->scaledLumBase = asic->scaledImage.busAddress;"
      ],
      [
        156,
        "        }"
      ],
      [
        157,
        ""
      ],
      [
        158,
        "        /* NAL size table, table size must be 64-bit multiple,"
      ],
      [
        159,
        "         * space for SEI, MVC prefix, filler and zero at the end of table."
      ],
      [
        160,
        "         * Atleast 1 macroblock row in every slice."
      ],
      [
        161,
        "         * Also used for VP8 partitions. */"
      ],
      [
        162,
        "        buff = &asic->sizeTbl;"
      ],
      [
        163,
        "        asic->sizeTblSize = (sizeof(uint32_t) * (height+4) + 7) & (~7);"
      ],
      [
        164,
        ""
      ],
      [
        165,
        "        if(EWLMallocLinear(asic->ewl, asic->sizeTblSize, buff) != EWL_OK)"
      ],
      [
        166,
        "        {"
      ],
      [
        167,
        "            EncAsicMemFree_V2(asic);"
      ],
      [
        168,
        "            return ENCHW_NOK;"
      ],
      [
        169,
        "        }"
      ],
      [
        170,
        ""
      ],
      [
        171,
        "        /* H264: CABAC context tables: all qps, intra+inter, 464 bytes/table."
      ],
      [
        172,
        "         * VP8: The same table is used for probability tables, 1208 bytes. */"
      ],
      [
        173,
        "        if (regs->codingType == ASIC_VP8) i = 8*55+8*96;"
      ],
      [
        174,
        "        else i = 52*2*464;"
      ],
      [
        175,
        ""
      ],
      [
        176,
        "        if(EWLMallocLinear(asic->ewl, i, &asic->cabacCtx) != EWL_OK)"
      ],
      [
        177,
        "        {"
      ],
      [
        178,
        "            EncAsicMemFree_V2(asic);"
      ],
      [
        179,
        "            return ENCHW_NOK;"
      ],
      [
        180,
        "        }"
      ],
      [
        181,
        "        regs->cabacCtxBase = asic->cabacCtx.busAddress;"
      ],
      [
        182,
        ""
      ],
      [
        183,
        "        /* MV output table */"
      ],
      [
        184,
        "        if(EWLMallocLinear(asic->ewl, mbTotal*sizeof(encOutputMbInfoDebug_s),"
      ],
      [
        185,
        "                          &asic->mvOutput) != EWL_OK)"
      ],
      [
        186,
        "        {"
      ],
      [
        187,
        "            EncAsicMemFree_V2(asic);"
      ],
      [
        188,
        "            return ENCHW_NOK;"
      ],
      [
        189,
        "        }"
      ],
      [
        190,
        "        regs->mvOutputBase = asic->mvOutput.busAddress;"
      ],
      [
        191,
        ""
      ],
      [
        192,
        "        /* Clear mv output memory*/"
      ],
      [
        193,
        "        EWLmemset(asic->mvOutput.virtualAddress, 0, asic->mvOutput.size);"
      ],
      [
        194,
        ""
      ],
      [
        195,
        "        if(regs->codingType == ASIC_VP8) {"
      ],
      [
        196,
        "            /* VP8: Table of counter for probability updates. */"
      ],
      [
        197,
        "            if(EWLMallocLinear(asic->ewl, ASIC_VP8_PROB_COUNT_SIZE,"
      ],
      [
        198,
        "                              &asic->probCount) != EWL_OK)"
      ],
      [
        199,
        "            {"
      ],
      [
        200,
        "                EncAsicMemFree_V2(asic);"
      ],
      [
        201,
        "                return ENCHW_NOK;"
      ],
      [
        202,
        "            }"
      ],
      [
        203,
        "            regs->probCountBase = asic->probCount.busAddress;"
      ],
      [
        204,
        ""
      ],
      [
        205,
        "        }"
      ],
      [
        206,
        ""
      ],
      [
        207,
        "        /* Segmentation map, 4 bits/mb, 64-bit multiple. */"
      ],
      [
        208,
        "        if(EWLMallocLinear(asic->ewl, (mbTotal*4 + 63)/64*8,"
      ],
      [
        209,
        "                          &asic->segmentMap) != EWL_OK)"
      ],
      [
        210,
        "        {"
      ],
      [
        211,
        "            EncAsicMemFree_V2(asic);"
      ],
      [
        212,
        "            return ENCHW_NOK;"
      ],
      [
        213,
        "        }"
      ],
      [
        214,
        "        regs->segmentMapBase = asic->segmentMap.busAddress;"
      ],
      [
        215,
        ""
      ],
      [
        216,
        "        EWLmemset(asic->segmentMap.virtualAddress, 0,"
      ],
      [
        217,
        "                  asic->segmentMap.size);"
      ],
      [
        218,
        ""
      ],
      [
        219,
        "    }"
      ],
      [
        220,
        ""
      ],
      [
        221,
        "    return ENCHW_OK;"
      ],
      [
        222,
        "}"
      ]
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
    }
  },
  "encasic_v2_c:EncAsicMemAlloc_V3": {
    "fn": "EncAsicMemAlloc_V3",
    "file": "source/common/encasiccontroller_v2.c",
    "isKernel": false,
    "line": 248,
    "endLine": 403,
    "sig": "int32_t EncAsicMemAlloc_V3(asicData_s * asic, uint32_t width, uint32_t height, uint32_t scaledWidth, uint32_t scaledHeight, uint32_t encodingType, uint32_t numRefBuffsLum, uint32_t numRefBuffsChr, uint64_t pool_blk_id)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "H264Init.c:H264Init() [&EncAsicMemAlloc_V3 callback]"
    ],
    "callees": [
      "EWLMallocRefFrm",
      "EncAsicMemFree_V3",
      "EWLMallocLinear",
      "EWLmemset",
      "mmap"
    ],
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
    ],
    "lines": [
      [
        248,
        "int32_t EncAsicMemAlloc_V3(asicData_s * asic, uint32_t width, uint32_t height,"
      ],
      [
        249,
        "                       uint32_t scaledWidth, uint32_t scaledHeight,"
      ],
      [
        250,
        "                       uint32_t encodingType, uint32_t numRefBuffsLum, uint32_t numRefBuffsChr,"
      ],
      [
        251,
        "                       uint64_t pool_blk_id)"
      ],
      [
        252,
        "{"
      ],
      [
        253,
        "    uint32_t mbTotal, i;"
      ],
      [
        254,
        "    regValues_s *regs;"
      ],
      [
        255,
        "    EWLLinearMem_t *buff = NULL;"
      ],
      [
        256,
        ""
      ],
      [
        257,
        "    ASSERT(asic != NULL);"
      ],
      [
        258,
        "    ASSERT(width != 0);"
      ],
      [
        259,
        "    ASSERT(height != 0);"
      ],
      [
        260,
        "    ASSERT((height % 2) == 0);"
      ],
      [
        261,
        "    ASSERT((width % 4) == 0);"
      ],
      [
        262,
        "    ASSERT(sizeof(encOutputMbInfoDebug_s)%8 == 0);"
      ],
      [
        263,
        "    ASSERT(sizeof(encOutputMbInfo_s)%8 == 0);"
      ],
      [
        264,
        ""
      ],
      [
        265,
        "    regs = &asic->regs;"
      ],
      [
        266,
        ""
      ],
      [
        267,
        "    regs->codingType = encodingType;"
      ],
      [
        268,
        ""
      ],
      [
        269,
        "    width = (width + 15) / 16;"
      ],
      [
        270,
        "    height = (height + 15) / 16;"
      ],
      [
        271,
        ""
      ],
      [
        272,
        "    mbTotal = width * height;"
      ],
      [
        273,
        ""
      ],
      [
        274,
        "    /* Allocate H.264 internal memories */"
      ],
      [
        275,
        "    if(regs->codingType != ASIC_JPEG)"
      ],
      [
        276,
        "    {"
      ],
      [
        277,
        "        /* The sizes of the memories */"
      ],
      [
        278,
        "        uint32_t internalImageLumaSize = mbTotal * (16 * 16);"
      ],
      [
        279,
        "        uint32_t internalImageChromaSize = mbTotal * (2 * 8 * 8);"
      ],
      [
        280,
        ""
      ],
      [
        281,
        "        ASSERT((numRefBuffsLum >= 1) && (numRefBuffsLum <= ASIC_FRAME_BUF_LUM_MAX));"
      ],
      [
        282,
        "        ASSERT((numRefBuffsChr >= 2) && (numRefBuffsChr <= ASIC_FRAME_BUF_CHR_MAX));"
      ],
      [
        283,
        ""
      ],
      [
        284,
        "        for (i = 0; i < numRefBuffsLum; i++)"
      ],
      [
        285,
        "        {"
      ],
      [
        286,
        "            if(EWLMallocRefFrm(asic->ewl, internalImageLumaSize,"
      ],
      [
        287,
        "                               &asic->internalImageLuma[i]) != EWL_OK)"
      ],
      [
        288,
        "            {"
      ],
      [
        289,
        "                EncAsicMemFree_V3(asic);"
      ],
      [
        290,
        "                return ENCHW_NOK;"
      ],
      [
        291,
        "            }"
      ],
      [
        292,
        "        }"
      ],
      [
        293,
        ""
      ],
      [
        294,
        "        for (i = 0; i < numRefBuffsChr; i++)"
      ],
      [
        295,
        "        {"
      ],
      [
        296,
        "            if(EWLMallocRefFrm(asic->ewl, internalImageChromaSize,"
      ],
      [
        297,
        "                               &asic->internalImageChroma[i]) != EWL_OK)"
      ],
      [
        298,
        "            {"
      ],
      [
        299,
        "                EncAsicMemFree_V3(asic);"
      ],
      [
        300,
        "                return ENCHW_NOK;"
      ],
      [
        301,
        "            }"
      ],
      [
        302,
        "        }"
      ],
      [
        303,
        ""
      ],
      [
        304,
        "        /* Set base addresses to the registers */"
      ],
      [
        305,
        "        regs->internalImageLumBaseW = asic->internalImageLuma[0].busAddress;"
      ],
      [
        306,
        "        regs->internalImageChrBaseW = asic->internalImageChroma[0].busAddress;"
      ],
      [
        307,
        "        if (numRefBuffsLum > 1)"
      ],
      [
        308,
        "            regs->internalImageLumBaseR[0] = asic->internalImageLuma[1].busAddress;"
      ],
      [
        309,
        "        else"
      ],
      [
        310,
        "            regs->internalImageLumBaseR[0] = asic->internalImageLuma[0].busAddress;"
      ],
      [
        311,
        "        regs->internalImageChrBaseR[0] = asic->internalImageChroma[1].busAddress;"
      ],
      [
        312,
        ""
      ],
      [
        313,
        "        /* Optional scaled image output */"
      ],
      [
        314,
        "        if(scaledWidth && scaledHeight) {"
      ],
      [
        315,
        "            if (pool_blk_id <= 0) {"
      ],
      [
        316,
        "                EncAsicMemFree_V3(asic);"
      ],
      [
        317,
        "                return ENCHW_NOK;"
      ],
      [
        318,
        "            }"
      ],
      [
        319,
        "            "
      ],
      [
        320,
        "#ifdef USE_TACOSYS"
      ],
      [
        321,
        "            int dmabuf_fd = (int)pool_blk_id;  // Cast pool_blk_id to fd"
      ],
      [
        322,
        "            "
      ],
      [
        323,
        "            asic->scaledImage.virtualAddress = mmap(NULL, scaledWidth * scaledHeight * 2, "
      ],
      [
        324,
        "                                                   PROT_READ | PROT_WRITE, MAP_SHARED, "
      ],
      [
        325,
        "                                                   dmabuf_fd, 0);"
      ],
      [
        326,
        "            if (asic->scaledImage.virtualAddress == MAP_FAILED) {"
      ],
      [
        327,
        "                EncAsicMemFree_V3(asic);"
      ],
      [
        328,
        "                return ENCHW_NOK;"
      ],
      [
        329,
        "            }"
      ],
      [
        330,
        "            asic->scaledImage.size = scaledWidth * scaledHeight * 2;"
      ],
      [
        331,
        "            asic->scaledImage.phyAddress = (uint64_t)asic->scaledImage.virtualAddress;"
      ],
      [
        332,
        "            "
      ],
      [
        333,
        "            /* Use EWL to manage the buffer for hardware access */"
      ],
      [
        334,
        "            EWLMallocLinear(asic->ewl, asic->scaledImage.size, &asic->scaledImage);"
      ],
      [
        335,
        "            regs->scaledLumBase = asic->scaledImage.busAddress;"
      ],
      [
        336,
        "#endif"
      ],
      [
        337,
        "        }"
      ],
      [
        338,
        ""
      ],
      [
        339,
        "        /* NAL size table, table size must be 64-bit multiple,"
      ],
      [
        340,
        "         * space for SEI, MVC prefix, filler and zero at the end of table."
      ],
      [
        341,
        "         * Atleast 1 macroblock row in every slice."
      ],
      [
        342,
        "         * Also used for VP8 partitions. */"
      ],
      [
        343,
        "        buff = &asic->sizeTbl;"
      ],
      [
        344,
        "        asic->sizeTblSize = (sizeof(uint32_t) * (height+4) + 7) & (~7);"
      ],
      [
        345,
        ""
      ],
      [
        346,
        "        if(EWLMallocLinear(asic->ewl, asic->sizeTblSize, buff) != EWL_OK)"
      ],
      [
        347,
        "        {"
      ],
      [
        348,
        "            EncAsicMemFree_V3(asic);"
      ],
      [
        349,
        "            return ENCHW_NOK;"
      ],
      [
        350,
        "        }"
      ],
      [
        351,
        ""
      ],
      [
        352,
        "        /* H264: CABAC context tables: all qps, intra+inter, 464 bytes/table."
      ],
      [
        353,
        "         * VP8: The same table is used for probability tables, 1208 bytes. */"
      ],
      [
        354,
        "        if (regs->codingType == ASIC_VP8) i = 8*55+8*96;"
      ],
      [
        355,
        "        else i = 52*2*464;"
      ],
      [
        356,
        ""
      ],
      [
        357,
        "        if(EWLMallocLinear(asic->ewl, i, &asic->cabacCtx) != EWL_OK)"
      ],
      [
        358,
        "        {"
      ],
      [
        359,
        "            EncAsicMemFree_V3(asic);"
      ],
      [
        360,
        "            return ENCHW_NOK;"
      ],
      [
        361,
        "        }"
      ],
      [
        362,
        "        regs->cabacCtxBase = asic->cabacCtx.busAddress;"
      ],
      [
        363,
        ""
      ],
      [
        364,
        "        /* MV output table */"
      ],
      [
        365,
        "        if(EWLMallocLinear(asic->ewl, mbTotal*sizeof(encOutputMbInfoDebug_s),"
      ],
      [
        366,
        "                          &asic->mvOutput) != EWL_OK)"
      ],
      [
        367,
        "        {"
      ],
      [
        368,
        "            EncAsicMemFree_V3(asic);"
      ],
      [
        369,
        "            return ENCHW_NOK;"
      ],
      [
        370,
        "        }"
      ],
      [
        371,
        "        regs->mvOutputBase = asic->mvOutput.busAddress;"
      ],
      [
        372,
        ""
      ],
      [
        373,
        "        /* Clear mv output memory*/"
      ],
      [
        374,
        "        EWLmemset(asic->mvOutput.virtualAddress, 0, asic->mvOutput.size);"
      ],
      [
        375,
        ""
      ],
      [
        376,
        "        if(regs->codingType == ASIC_VP8) {"
      ],
      [
        377,
        "            /* VP8: Table of counter for probability updates. */"
      ],
      [
        378,
        "            if(EWLMallocLinear(asic->ewl, ASIC_VP8_PROB_COUNT_SIZE,"
      ],
      [
        379,
        "                              &asic->probCount) != EWL_OK)"
      ],
      [
        380,
        "            {"
      ],
      [
        381,
        "                EncAsicMemFree_V3(asic);"
      ],
      [
        382,
        "                return ENCHW_NOK;"
      ],
      [
        383,
        "            }"
      ],
      [
        384,
        "            regs->probCountBase = asic->probCount.busAddress;"
      ],
      [
        385,
        ""
      ],
      [
        386,
        "        }"
      ],
      [
        387,
        ""
      ],
      [
        388,
        "        /* Segmentation map, 4 bits/mb, 64-bit multiple. */"
      ],
      [
        389,
        "        if(EWLMallocLinear(asic->ewl, (mbTotal*4 + 63)/64*8,"
      ],
      [
        390,
        "                          &asic->segmentMap) != EWL_OK)"
      ],
      [
        391,
        "        {"
      ],
      [
        392,
        "            EncAsicMemFree_V3(asic);"
      ],
      [
        393,
        "            return ENCHW_NOK;"
      ],
      [
        394,
        "        }"
      ],
      [
        395,
        "        regs->segmentMapBase = asic->segmentMap.busAddress;"
      ],
      [
        396,
        ""
      ],
      [
        397,
        "        EWLmemset(asic->segmentMap.virtualAddress, 0,"
      ],
      [
        398,
        "                  asic->segmentMap.size);"
      ],
      [
        399,
        ""
      ],
      [
        400,
        "    }"
      ],
      [
        401,
        ""
      ],
      [
        402,
        "    return ENCHW_OK;"
      ],
      [
        403,
        "}"
      ]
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
    }
  },
  "encasic_v2_c:EncAsicMemFree_V2": {
    "fn": "EncAsicMemFree_V2",
    "file": "source/common/encasiccontroller_v2.c",
    "isKernel": false,
    "line": 412,
    "endLine": 455,
    "sig": "void EncAsicMemFree_V2(asicData_s * asic)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "H264Init.c:H264Shutdown() [&EncAsicMemFree_V2 callback]",
      "EncJpegInit.c:JpegShutdown() [&EncAsicMemFree_V2 callback]",
      "encasiccontroller_v2.c:EncAsicMemAlloc_V2() [&EncAsicMemFree_V2 callback]"
    ],
    "callees": [
      "EWLFreeRefFrm",
      "EWLFreeLinear"
    ],
    "params": [
      {
        "name": "asic",
        "type": "asicData_s *",
        "val": "live(asic)",
        "note": "C 原生签名形参: asicData_s * asic",
        "structId": "asicData_s"
      }
    ],
    "lines": [
      [
        412,
        "void EncAsicMemFree_V2(asicData_s * asic)"
      ],
      [
        413,
        "{"
      ],
      [
        414,
        "    int32_t i;"
      ],
      [
        415,
        ""
      ],
      [
        416,
        "    ASSERT(asic != NULL);"
      ],
      [
        417,
        "    ASSERT(asic->ewl != NULL);"
      ],
      [
        418,
        ""
      ],
      [
        419,
        "    for (i = 0; i < ASIC_FRAME_BUF_LUM_MAX; i++) {"
      ],
      [
        420,
        "        if(asic->internalImageLuma[i].virtualAddress != NULL)"
      ],
      [
        421,
        "            EWLFreeRefFrm(asic->ewl, &asic->internalImageLuma[i]);"
      ],
      [
        422,
        "        asic->internalImageLuma[i].virtualAddress = NULL;"
      ],
      [
        423,
        "    }"
      ],
      [
        424,
        ""
      ],
      [
        425,
        "    for (i = 0; i < ASIC_FRAME_BUF_CHR_MAX; i++) {"
      ],
      [
        426,
        "        if(asic->internalImageChroma[i].virtualAddress != NULL)"
      ],
      [
        427,
        "            EWLFreeRefFrm(asic->ewl, &asic->internalImageChroma[i]);"
      ],
      [
        428,
        "        asic->internalImageChroma[i].virtualAddress = NULL;"
      ],
      [
        429,
        "    }"
      ],
      [
        430,
        ""
      ],
      [
        431,
        "    if (asic->scaledImage.virtualAddress != NULL)"
      ],
      [
        432,
        "        EWLFreeRefFrm(asic->ewl, &asic->scaledImage);"
      ],
      [
        433,
        ""
      ],
      [
        434,
        "    if(asic->sizeTbl.virtualAddress != NULL)"
      ],
      [
        435,
        "        EWLFreeLinear(asic->ewl, &asic->sizeTbl);"
      ],
      [
        436,
        ""
      ],
      [
        437,
        "    if(asic->cabacCtx.virtualAddress != NULL)"
      ],
      [
        438,
        "        EWLFreeLinear(asic->ewl, &asic->cabacCtx);"
      ],
      [
        439,
        ""
      ],
      [
        440,
        "    if(asic->mvOutput.virtualAddress != NULL)"
      ],
      [
        441,
        "        EWLFreeLinear(asic->ewl, &asic->mvOutput);"
      ],
      [
        442,
        ""
      ],
      [
        443,
        "    if(asic->probCount.virtualAddress != NULL)"
      ],
      [
        444,
        "        EWLFreeLinear(asic->ewl, &asic->probCount);"
      ],
      [
        445,
        ""
      ],
      [
        446,
        "    if(asic->segmentMap.virtualAddress != NULL)"
      ],
      [
        447,
        "        EWLFreeLinear(asic->ewl, &asic->segmentMap);"
      ],
      [
        448,
        ""
      ],
      [
        449,
        "    asic->scaledImage.virtualAddress = NULL;"
      ],
      [
        450,
        "    asic->sizeTbl.virtualAddress = NULL;"
      ],
      [
        451,
        "    asic->cabacCtx.virtualAddress = NULL;"
      ],
      [
        452,
        "    asic->mvOutput.virtualAddress = NULL;"
      ],
      [
        453,
        "    asic->probCount.virtualAddress = NULL;"
      ],
      [
        454,
        "    asic->segmentMap.virtualAddress = NULL;"
      ],
      [
        455,
        "}"
      ]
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
    }
  },
  "encasic_v2_c:EncAsicMemFree_V3": {
    "fn": "EncAsicMemFree_V3",
    "file": "source/common/encasiccontroller_v2.c",
    "isKernel": false,
    "line": 464,
    "endLine": 504,
    "sig": "void EncAsicMemFree_V3(asicData_s * asic)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:415 -> ta_venc_destroy)",
      "H264Init.c:PpShutdown() [&EncAsicMemFree_V3 callback]",
      "encasiccontroller_v2.c:EncAsicMemAlloc_V3() [&EncAsicMemFree_V3 callback]"
    ],
    "callees": [
      "EWLFreeRefFrm",
      "EWLFreeLinear"
    ],
    "params": [
      {
        "name": "asic",
        "type": "asicData_s *",
        "val": "live(asic)",
        "note": "C 原生签名形参: asicData_s * asic",
        "structId": "asicData_s"
      }
    ],
    "lines": [
      [
        464,
        "void EncAsicMemFree_V3(asicData_s * asic)"
      ],
      [
        465,
        "{"
      ],
      [
        466,
        "    int32_t i;"
      ],
      [
        467,
        ""
      ],
      [
        468,
        "    ASSERT(asic != NULL);"
      ],
      [
        469,
        "    ASSERT(asic->ewl != NULL);"
      ],
      [
        470,
        ""
      ],
      [
        471,
        "    for (i = 0; i < ASIC_FRAME_BUF_LUM_MAX; i++) {"
      ],
      [
        472,
        "        if(asic->internalImageLuma[i].virtualAddress != NULL)"
      ],
      [
        473,
        "            EWLFreeRefFrm(asic->ewl, &asic->internalImageLuma[i]);"
      ],
      [
        474,
        "        asic->internalImageLuma[i].virtualAddress = NULL;"
      ],
      [
        475,
        "    }"
      ],
      [
        476,
        ""
      ],
      [
        477,
        "    for (i = 0; i < ASIC_FRAME_BUF_CHR_MAX; i++) {"
      ],
      [
        478,
        "        if(asic->internalImageChroma[i].virtualAddress != NULL)"
      ],
      [
        479,
        "            EWLFreeRefFrm(asic->ewl, &asic->internalImageChroma[i]);"
      ],
      [
        480,
        "        asic->internalImageChroma[i].virtualAddress = NULL;"
      ],
      [
        481,
        "    }"
      ],
      [
        482,
        ""
      ],
      [
        483,
        "    if(asic->sizeTbl.virtualAddress != NULL)"
      ],
      [
        484,
        "        EWLFreeLinear(asic->ewl, &asic->sizeTbl);"
      ],
      [
        485,
        ""
      ],
      [
        486,
        "    if(asic->cabacCtx.virtualAddress != NULL)"
      ],
      [
        487,
        "        EWLFreeLinear(asic->ewl, &asic->cabacCtx);"
      ],
      [
        488,
        ""
      ],
      [
        489,
        "    if(asic->mvOutput.virtualAddress != NULL)"
      ],
      [
        490,
        "        EWLFreeLinear(asic->ewl, &asic->mvOutput);"
      ],
      [
        491,
        ""
      ],
      [
        492,
        "    if(asic->probCount.virtualAddress != NULL)"
      ],
      [
        493,
        "        EWLFreeLinear(asic->ewl, &asic->probCount);"
      ],
      [
        494,
        ""
      ],
      [
        495,
        "    if(asic->segmentMap.virtualAddress != NULL)"
      ],
      [
        496,
        "        EWLFreeLinear(asic->ewl, &asic->segmentMap);"
      ],
      [
        497,
        ""
      ],
      [
        498,
        "    asic->scaledImage.virtualAddress = NULL;"
      ],
      [
        499,
        "    asic->sizeTbl.virtualAddress = NULL;"
      ],
      [
        500,
        "    asic->cabacCtx.virtualAddress = NULL;"
      ],
      [
        501,
        "    asic->mvOutput.virtualAddress = NULL;"
      ],
      [
        502,
        "    asic->probCount.virtualAddress = NULL;"
      ],
      [
        503,
        "    asic->segmentMap.virtualAddress = NULL;"
      ],
      [
        504,
        "}"
      ]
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
    }
  },
  "encasic_v2_c:EncAsicCheckStatus_V2": {
    "fn": "EncAsicCheckStatus_V2",
    "file": "source/common/encasiccontroller_v2.c",
    "isKernel": false,
    "line": 509,
    "endLine": 577,
    "sig": "int32_t EncAsicCheckStatus_V2(asicData_s * asic)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "H264CodeFrame.c:H264CodeFrame() [&EncAsicCheckStatus_V2 callback]",
      "EncJpegCodeFrame.c:EncJpegCodeFrame() [&EncAsicCheckStatus_V2 callback]"
    ],
    "callees": [
      "EncAsicGetStatus",
      "EncAsicGetRegisters",
      "EWLReleaseHw",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
    "params": [
      {
        "name": "asic",
        "type": "asicData_s *",
        "val": "live(asic)",
        "note": "C 原生签名形参: asicData_s * asic",
        "structId": "asicData_s"
      }
    ],
    "lines": [
      [
        509,
        "int32_t EncAsicCheckStatus_V2(asicData_s * asic)"
      ],
      [
        510,
        "{"
      ],
      [
        511,
        "    int32_t ret;"
      ],
      [
        512,
        "    uint32_t status;"
      ],
      [
        513,
        "    status = EncAsicGetStatus(asic->ewl);"
      ],
      [
        514,
        ""
      ],
      [
        515,
        "    if(status & ASIC_STATUS_ERROR)"
      ],
      [
        516,
        "    {"
      ],
      [
        517,
        "        ENC_ERR(\"asic\", \"irq error, status=0x%08x\\n\", status);"
      ],
      [
        518,
        "        /* Get registers for debugging */"
      ],
      [
        519,
        "        EncAsicGetRegisters(asic->ewl, &asic->regs);"
      ],
      [
        520,
        ""
      ],
      [
        521,
        "        ret = ASIC_STATUS_ERROR;"
      ],
      [
        522,
        ""
      ],
      [
        523,
        "        if(EWLReleaseHw(asic->ewl) != EWL_OK)"
      ],
      [
        524,
        "            ret = ASIC_STATUS_ERROR;"
      ],
      [
        525,
        "    }"
      ],
      [
        526,
        "    else if(status & ASIC_STATUS_HW_TIMEOUT)"
      ],
      [
        527,
        "    {"
      ],
      [
        528,
        "        ENC_ERR(\"asic\", \"irq timeout, status=0x%08x\\n\", status);"
      ],
      [
        529,
        "        /* Get registers for debugging */"
      ],
      [
        530,
        "        EncAsicGetRegisters(asic->ewl, &asic->regs);"
      ],
      [
        531,
        ""
      ],
      [
        532,
        "        ret = ASIC_STATUS_HW_TIMEOUT;"
      ],
      [
        533,
        ""
      ],
      [
        534,
        "        if(EWLReleaseHw(asic->ewl) != EWL_OK)"
      ],
      [
        535,
        "            ret = ASIC_STATUS_ERROR;"
      ],
      [
        536,
        "    }"
      ],
      [
        537,
        "    else if(status & ASIC_STATUS_FRAME_READY)"
      ],
      [
        538,
        "    {"
      ],
      [
        539,
        "        EncAsicGetRegisters(asic->ewl, &asic->regs);"
      ],
      [
        540,
        "        ret = ASIC_STATUS_FRAME_READY;"
      ],
      [
        541,
        ""
      ],
      [
        542,
        "        if(EWLReleaseHw(asic->ewl) != EWL_OK)"
      ],
      [
        543,
        "            ret = ASIC_STATUS_ERROR;"
      ],
      [
        544,
        "    }"
      ],
      [
        545,
        "    else if(status & ASIC_STATUS_BUFF_FULL)"
      ],
      [
        546,
        "    {"
      ],
      [
        547,
        "        ENC_WARN(\"asic\", \"irq buffer full, status=0x%08x\\n\", status);"
      ],
      [
        548,
        "        ret = ASIC_STATUS_BUFF_FULL;"
      ],
      [
        549,
        "        /* ASIC doesn't support recovery from buffer full situation,"
      ],
      [
        550,
        "         * at the same time with buff full ASIC also resets itself. */"
      ],
      [
        551,
        "        if(EWLReleaseHw(asic->ewl) != EWL_OK)"
      ],
      [
        552,
        "            ret = ASIC_STATUS_ERROR;"
      ],
      [
        553,
        "    }"
      ],
      [
        554,
        "    else if(status & ASIC_STATUS_HW_RESET)"
      ],
      [
        555,
        "    {"
      ],
      [
        556,
        "        ENC_ERR(\"asic\", \"irq reset, status=0x%08x\\n\", status);"
      ],
      [
        557,
        "        ret = ASIC_STATUS_HW_RESET;"
      ],
      [
        558,
        ""
      ],
      [
        559,
        "        if(EWLReleaseHw(asic->ewl) != EWL_OK)"
      ],
      [
        560,
        "            ret = ASIC_STATUS_ERROR;"
      ],
      [
        561,
        "    }"
      ],
      [
        562,
        "    else if(status & ASIC_STATUS_FUSE)"
      ],
      [
        563,
        "    {"
      ],
      [
        564,
        "        ENC_ERR(\"asic\", \"irq fuse, status=0x%08x\\n\", status);"
      ],
      [
        565,
        "        ret = ASIC_STATUS_ERROR;"
      ],
      [
        566,
        ""
      ],
      [
        567,
        "        if(EWLReleaseHw(asic->ewl) != EWL_OK)"
      ],
      [
        568,
        "            ret = ASIC_STATUS_ERROR;"
      ],
      [
        569,
        "    }"
      ],
      [
        570,
        "    else /* Don't check SLICE_READY status bit, it is reseted by IRQ handler */"
      ],
      [
        571,
        "    {"
      ],
      [
        572,
        "        /* IRQ received but none of the status bits is high, so it must be"
      ],
      [
        573,
        "         * slice ready. */"
      ],
      [
        574,
        "        ret = ASIC_STATUS_SLICE_READY;"
      ],
      [
        575,
        "    }"
      ],
      [
        576,
        "    return ret;"
      ],
      [
        577,
        "}"
      ]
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
    }
  },
  "encasic_v2_c:EncAsicSyncBeforeStart": {
    "fn": "EncAsicSyncBeforeStart",
    "file": "source/common/encasiccontroller_v2.c",
    "isKernel": false,
    "line": 586,
    "endLine": 592,
    "sig": "void EncAsicSyncBeforeStart(asicData_s *asic)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "H264CodeFrame.c:H264CodeFrame() [&EncAsicSyncBeforeStart callback]",
      "EncJpegCodeFrame.c:EncJpegCodeFrame() [&EncAsicSyncBeforeStart callback]"
    ],
    "callees": [
      "EWLDCacheRangeFlush"
    ],
    "params": [
      {
        "name": "asic",
        "type": "asicData_s *",
        "val": "live(asic)",
        "note": "C 原生签名形参: asicData_s *asic",
        "structId": "asicData_s"
      }
    ],
    "lines": [
      [
        586,
        "void EncAsicSyncBeforeStart(asicData_s *asic)"
      ],
      [
        587,
        "{"
      ],
      [
        588,
        "    EWLDCacheRangeFlush(asic->ewl, &asic->cabacCtx);"
      ],
      [
        589,
        "    EWLDCacheRangeFlush(asic->ewl, &asic->segmentMap);"
      ],
      [
        590,
        "    EWLDCacheRangeFlush(asic->ewl, &asic->mvOutput);"
      ],
      [
        591,
        "    EWLDCacheRangeFlush(asic->ewl, &asic->probCount);"
      ],
      [
        592,
        "}"
      ]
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
    }
  },
  "encasic_v2_c:EncAsicSyncAfterDone": {
    "fn": "EncAsicSyncAfterDone",
    "file": "source/common/encasiccontroller_v2.c",
    "isKernel": false,
    "line": 594,
    "endLine": 599,
    "sig": "void EncAsicSyncAfterDone(asicData_s *asic)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "H264CodeFrame.c:H264CodeFrame() [&EncAsicSyncAfterDone callback]",
      "EncJpegCodeFrame.c:EncJpegCodeFrame() [&EncAsicSyncAfterDone callback]"
    ],
    "callees": [
      "EWLDCacheRangeRefresh"
    ],
    "params": [
      {
        "name": "asic",
        "type": "asicData_s *",
        "val": "live(asic)",
        "note": "C 原生签名形参: asicData_s *asic",
        "structId": "asicData_s"
      }
    ],
    "lines": [
      [
        594,
        "void EncAsicSyncAfterDone(asicData_s *asic)"
      ],
      [
        595,
        "{"
      ],
      [
        596,
        "    EWLDCacheRangeRefresh(asic->ewl, &asic->sizeTbl);"
      ],
      [
        597,
        "    EWLDCacheRangeRefresh(asic->ewl, &asic->mvOutput);"
      ],
      [
        598,
        "    EWLDCacheRangeRefresh(asic->ewl, &asic->scaledImage);"
      ],
      [
        599,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:ewl_core_cond_init": {
    "fn": "ewl_core_cond_init",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 67,
    "endLine": 80,
    "sig": "static void ewl_core_cond_init(void)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "ewl_x280_common.c:ewl_core_cond_ready() [&ewl_core_cond_init callback]"
    ],
    "callees": [
      "pthread_condattr_init",
      "pthread_condattr_setclock",
      "pthread_cond_init",
      "pthread_condattr_destroy"
    ],
    "params": [],
    "lines": [
      [
        67,
        "static void ewl_core_cond_init(void)"
      ],
      [
        68,
        "{"
      ],
      [
        69,
        "    pthread_condattr_t attr;"
      ],
      [
        70,
        "    int ret = pthread_condattr_init(&attr);"
      ],
      [
        71,
        "    if (ret != 0) {"
      ],
      [
        72,
        "        ewl_core_cv_error = ret;"
      ],
      [
        73,
        "        return;"
      ],
      [
        74,
        "    }"
      ],
      [
        75,
        "    ret = pthread_condattr_setclock(&attr, CLOCK_MONOTONIC);"
      ],
      [
        76,
        "    if (ret == 0)"
      ],
      [
        77,
        "        ret = pthread_cond_init(&ewl_core_cv, &attr);"
      ],
      [
        78,
        "    pthread_condattr_destroy(&attr);"
      ],
      [
        79,
        "    ewl_core_cv_error = ret;"
      ],
      [
        80,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:ewl_core_cond_ready": {
    "fn": "ewl_core_cond_ready",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 82,
    "endLine": 86,
    "sig": "static int ewl_core_cond_ready(void)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "ewl_x280_common.c:EWLCoreTimedWait() [&ewl_core_cond_ready callback]",
      "ewl_x280_common.c:EWLNotifyCoresChanged() [&ewl_core_cond_ready callback]"
    ],
    "callees": [
      "ewl_core_cond_init",
      "pthread_once"
    ],
    "params": [],
    "lines": [
      [
        82,
        "static int ewl_core_cond_ready(void)"
      ],
      [
        83,
        "{"
      ],
      [
        84,
        "    int ret = pthread_once(&ewl_core_cv_once, ewl_core_cond_init);"
      ],
      [
        85,
        "    return ret != 0 ? ret : ewl_core_cv_error;"
      ],
      [
        86,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLCoreLock": {
    "fn": "EWLCoreLock",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 88,
    "endLine": 91,
    "sig": "void EWLCoreLock(void)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "ewl_x280_common.c:EWLReleaseHw() [&EWLCoreLock callback]",
      "ewl_x280_irq.c:EWLReserveHw() [&EWLCoreLock callback]"
    ],
    "callees": [
      "pthread_mutex_lock"
    ],
    "params": [],
    "lines": [
      [
        88,
        "void EWLCoreLock(void)"
      ],
      [
        89,
        "{"
      ],
      [
        90,
        "    pthread_mutex_lock(&ewl_core_mu);"
      ],
      [
        91,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLCoreUnlock": {
    "fn": "EWLCoreUnlock",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 93,
    "endLine": 96,
    "sig": "void EWLCoreUnlock(void)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "ewl_x280_common.c:EWLReleaseHw() [&EWLCoreUnlock callback]",
      "ewl_x280_irq.c:EWLReserveHw() [&EWLCoreUnlock callback]"
    ],
    "callees": [
      "pthread_mutex_unlock"
    ],
    "params": [],
    "lines": [
      [
        93,
        "void EWLCoreUnlock(void)"
      ],
      [
        94,
        "{"
      ],
      [
        95,
        "    pthread_mutex_unlock(&ewl_core_mu);"
      ],
      [
        96,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLCoreTimedWait": {
    "fn": "EWLCoreTimedWait",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 98,
    "endLine": 113,
    "sig": "int EWLCoreTimedWait(void)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "ewl_x280_irq.c:EWLReserveHw() [&EWLCoreTimedWait callback]"
    ],
    "callees": [
      "ewl_core_cond_ready",
      "clock_gettime",
      "__errno_location",
      "pthread_cond_timedwait"
    ],
    "params": [],
    "lines": [
      [
        98,
        "int EWLCoreTimedWait(void)"
      ],
      [
        99,
        "{"
      ],
      [
        100,
        "    struct timespec ts;"
      ],
      [
        101,
        "    int ret = ewl_core_cond_ready();"
      ],
      [
        102,
        "    if (ret != 0)"
      ],
      [
        103,
        "        return ret;"
      ],
      [
        104,
        "    if (clock_gettime(CLOCK_MONOTONIC, &ts) != 0)"
      ],
      [
        105,
        "        return errno;"
      ],
      [
        106,
        "    ts.tv_nsec += 2000000L;"
      ],
      [
        107,
        "    if (ts.tv_nsec >= 1000000000L)"
      ],
      [
        108,
        "    {"
      ],
      [
        109,
        "        ts.tv_sec++;"
      ],
      [
        110,
        "        ts.tv_nsec -= 1000000000L;"
      ],
      [
        111,
        "    }"
      ],
      [
        112,
        "    return pthread_cond_timedwait(&ewl_core_cv, &ewl_core_mu, &ts);"
      ],
      [
        113,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLNotifyCoresChanged": {
    "fn": "EWLNotifyCoresChanged",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 115,
    "endLine": 123,
    "sig": "void EWLNotifyCoresChanged(void)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "ewl_x280_common.c:EWLReleaseHw() [&EWLNotifyCoresChanged callback]"
    ],
    "callees": [
      "ewl_core_cond_ready",
      "enc_log_ta_level",
      "strerror",
      "ta_log_module_printf",
      "pthread_cond_broadcast"
    ],
    "params": [],
    "lines": [
      [
        115,
        "void EWLNotifyCoresChanged(void)"
      ],
      [
        116,
        "{"
      ],
      [
        117,
        "    int ret = ewl_core_cond_ready();"
      ],
      [
        118,
        "    if (ret != 0) {"
      ],
      [
        119,
        "        ENC_ERR(\"ewl\", \"core cond init failed: %s\\n\", strerror(ret));"
      ],
      [
        120,
        "        return;"
      ],
      [
        121,
        "    }"
      ],
      [
        122,
        "    pthread_cond_broadcast(&ewl_core_cv);"
      ],
      [
        123,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:MapAsicRegisters": {
    "fn": "MapAsicRegisters",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 132,
    "endLine": 158,
    "sig": "int MapAsicRegisters(hx280ewl_t * ewl)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "ewl_x280_common.c:ewl_open_core() [&MapAsicRegisters callback]"
    ],
    "callees": [
      "ioctl",
      "mmap",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
    "params": [
      {
        "name": "ewl",
        "type": "hx280ewl_t *",
        "val": "core0|core1,sem",
        "note": "用户态 MMIO/Sem/eventfd 句柄",
        "structId": "hx280ewl_t"
      }
    ],
    "lines": [
      [
        132,
        "int MapAsicRegisters(hx280ewl_t * ewl)"
      ],
      [
        133,
        "{"
      ],
      [
        134,
        "    unsigned long base;"
      ],
      [
        135,
        "    int size;"
      ],
      [
        136,
        "    uint32_t *pRegs = MAP_FAILED;"
      ],
      [
        137,
        ""
      ],
      [
        138,
        "    ioctl(ewl->fd_enc, HX280ENC_IOCGHWOFFSET, &base);"
      ],
      [
        139,
        "    ioctl(ewl->fd_enc, HX280ENC_IOCGHWIOSIZE, &size);"
      ],
      [
        140,
        ""
      ],
      [
        141,
        "    /* map hw registers to user space */"
      ],
      [
        142,
        "    pRegs ="
      ],
      [
        143,
        "        (uint32_t *) mmap(0, size, PROT_READ | PROT_WRITE, MAP_SHARED,"
      ],
      [
        144,
        "                     ewl->fd_mem, base);"
      ],
      [
        145,
        "    if(pRegs == MAP_FAILED)"
      ],
      [
        146,
        "    {"
      ],
      [
        147,
        "        ENC_ERR(\"ewl\", \"mmap regs failed\\n\");"
      ],
      [
        148,
        "        return -1;"
      ],
      [
        149,
        "    }"
      ],
      [
        150,
        ""
      ],
      [
        151,
        "    ewl->regSize = size;"
      ],
      [
        152,
        "    ewl->regBase = base;"
      ],
      [
        153,
        "    ewl->pRegBase = pRegs;"
      ],
      [
        154,
        ""
      ],
      [
        155,
        "    ewl->phy_high_addr = INVALID_HIGH_ADDR;"
      ],
      [
        156,
        ""
      ],
      [
        157,
        "    return 0;"
      ],
      [
        158,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLBindCore": {
    "fn": "EWLBindCore",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 160,
    "endLine": 173,
    "sig": "void EWLBindCore(hx280ewl_t *enc, int core)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "ewl_x280_common.c:EWLInit() [&EWLBindCore callback]",
      "ewl_x280_irq.c:ewl_finish_lock_core() [&EWLBindCore callback]"
    ],
    "callees": [],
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
        "type": "int",
        "val": "live(core)",
        "note": "C 原生签名形参: int core"
      }
    ],
    "lines": [
      [
        160,
        "void EWLBindCore(hx280ewl_t *enc, int core)"
      ],
      [
        161,
        "{"
      ],
      [
        162,
        "    if (!enc || core < 0 || core >= enc->ncores)"
      ],
      [
        163,
        "        return;"
      ],
      [
        164,
        ""
      ],
      [
        165,
        "    enc->core_id = (uint32_t)core;"
      ],
      [
        166,
        "    enc->fd_enc = enc->fd_encs[core];"
      ],
      [
        167,
        "    enc->pRegBase = enc->pRegBases[core];"
      ],
      [
        168,
        "    enc->regBase = enc->regBases[core];"
      ],
      [
        169,
        "    enc->regSize = enc->regSizes[core];"
      ],
      [
        170,
        "    enc->semid = enc->semids[core];"
      ],
      [
        171,
        "    enc->irq_eventfd = enc->irq_eventfds[core];"
      ],
      [
        172,
        "    enc->sigio_needed = 1;"
      ],
      [
        173,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:ewl_alloc_sem": {
    "fn": "ewl_alloc_sem",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 175,
    "endLine": 211,
    "sig": "static int ewl_alloc_sem(hx280ewl_t *enc, unsigned int core)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "ewl_x280_common.c:ewl_open_core() [&ewl_alloc_sem callback]"
    ],
    "callees": [
      "binary_semaphore_allocation",
      "binary_semaphore_initialize",
      "__errno_location",
      "enc_log_ta_level",
      "strerror",
      "ta_log_module_printf"
    ],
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
    ],
    "lines": [
      [
        175,
        "static int ewl_alloc_sem(hx280ewl_t *enc, unsigned int core)"
      ],
      [
        176,
        "{"
      ],
      [
        177,
        "    key_t key = 0x8070 + (int)core * 16;"
      ],
      [
        178,
        "    int semid;"
      ],
      [
        179,
        ""
      ],
      [
        180,
        "    /* Only the process which creates the set may initialize it.  Resetting"
      ],
      [
        181,
        "     * an existing set here breaks mutual exclusion when another encoder is"
      ],
      [
        182,
        "     * holding the HW lock.  SEM_UNDO in wait/post already recovers locks"
      ],
      [
        183,
        "     * held by a process which exits unexpectedly. */"
      ],
      [
        184,
        "    semid = binary_semaphore_allocation(key, 2, IPC_CREAT | IPC_EXCL | 0666);"
      ],
      [
        185,
        "    if(semid != -1)"
      ],
      [
        186,
        "    {"
      ],
      [
        187,
        "        if(binary_semaphore_initialize(semid, 0) != 0)"
      ],
      [
        188,
        "            ENC_ERR(\"ewl\", \"sem init failed: %s\\n\", strerror(errno));"
      ],
      [
        189,
        "        if(binary_semaphore_initialize(semid, 1) != 0)"
      ],
      [
        190,
        "            ENC_ERR(\"ewl\", \"sem init failed: %s\\n\", strerror(errno));"
      ],
      [
        191,
        "        PTRACE(\"lock created, key=0x%x id=%d core=%u\\n\", key, semid, core);"
      ],
      [
        192,
        "    }"
      ],
      [
        193,
        "    else if(errno == EEXIST)"
      ],
      [
        194,
        "    {"
      ],
      [
        195,
        "        semid = binary_semaphore_allocation(key, 2, 0);"
      ],
      [
        196,
        "        if(semid == -1)"
      ],
      [
        197,
        "        {"
      ],
      [
        198,
        "            ENC_ERR(\"ewl\", \"sem alloc failed: %s\\n\", strerror(errno));"
      ],
      [
        199,
        "            return -1;"
      ],
      [
        200,
        "        }"
      ],
      [
        201,
        "        PTRACE(\"lock acquired, key=0x%x id=%d core=%u\\n\", key, semid, core);"
      ],
      [
        202,
        "    }"
      ],
      [
        203,
        "    else"
      ],
      [
        204,
        "    {"
      ],
      [
        205,
        "        ENC_ERR(\"ewl\", \"sem alloc failed: %s\\n\", strerror(errno));"
      ],
      [
        206,
        "        return -1;"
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
        "    enc->semids[core] = semid;"
      ],
      [
        210,
        "    return 0;"
      ],
      [
        211,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:ewl_open_core": {
    "fn": "ewl_open_core",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 213,
    "endLine": 257,
    "sig": "static int ewl_open_core(hx280ewl_t *enc, unsigned int core)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "ewl_x280_common.c:EWLInit() [&ewl_open_core callback]"
    ],
    "callees": [
      "MapAsicRegisters",
      "ewl_alloc_sem",
      "EWLRegisterIrqFd",
      "sprintf",
      "open",
      "close",
      "eventfd",
      "__errno_location",
      "enc_log_ta_level",
      "strerror",
      "ta_log_module_printf"
    ],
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
    ],
    "lines": [
      [
        213,
        "static int ewl_open_core(hx280ewl_t *enc, unsigned int core)"
      ],
      [
        214,
        "{"
      ],
      [
        215,
        "    char dev_name[32];"
      ],
      [
        216,
        "    int fd;"
      ],
      [
        217,
        "    int evfd;"
      ],
      [
        218,
        ""
      ],
      [
        219,
        "    sprintf(dev_name, \"%s%u\", ENC_MODULE_PATH, core);"
      ],
      [
        220,
        "    fd = open(dev_name, O_RDWR);"
      ],
      [
        221,
        "    if(fd < 0)"
      ],
      [
        222,
        "        return -1;"
      ],
      [
        223,
        ""
      ],
      [
        224,
        "    enc->fd_encs[core] = fd;"
      ],
      [
        225,
        "    enc->fd_enc = fd;"
      ],
      [
        226,
        "    if(MapAsicRegisters(enc) != 0)"
      ],
      [
        227,
        "    {"
      ],
      [
        228,
        "        close(fd);"
      ],
      [
        229,
        "        enc->fd_encs[core] = -1;"
      ],
      [
        230,
        "        enc->fd_enc = -1;"
      ],
      [
        231,
        "        return -1;"
      ],
      [
        232,
        "    }"
      ],
      [
        233,
        ""
      ],
      [
        234,
        "    enc->regBases[core] = enc->regBase;"
      ],
      [
        235,
        "    enc->regSizes[core] = enc->regSize;"
      ],
      [
        236,
        "    enc->pRegBases[core] = enc->pRegBase;"
      ],
      [
        237,
        ""
      ],
      [
        238,
        "    if(ewl_alloc_sem(enc, core) != 0)"
      ],
      [
        239,
        "        return -1;"
      ],
      [
        240,
        ""
      ],
      [
        241,
        "    evfd = eventfd(0, EFD_CLOEXEC | EFD_NONBLOCK);"
      ],
      [
        242,
        "    if(evfd == -1)"
      ],
      [
        243,
        "    {"
      ],
      [
        244,
        "        ENC_ERR(\"ewl\", \"eventfd failed: %s\\n\", strerror(errno));"
      ],
      [
        245,
        "        return -1;"
      ],
      [
        246,
        "    }"
      ],
      [
        247,
        "    enc->irq_eventfds[core] = evfd;"
      ],
      [
        248,
        ""
      ],
      [
        249,
        "    if(EWLRegisterIrqFd(fd, evfd) != 0)"
      ],
      [
        250,
        "    {"
      ],
      [
        251,
        "        ENC_ERR(\"ewl\", \"irq registry full, max=%d\\n\", 128);"
      ],
      [
        252,
        "        return -1;"
      ],
      [
        253,
        "    }"
      ],
      [
        254,
        ""
      ],
      [
        255,
        "    PTRACE(\"opened %s fd=%d core=%u\\n\", dev_name, fd, core);"
      ],
      [
        256,
        "    return 0;"
      ],
      [
        257,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLReadAsicID": {
    "fn": "EWLReadAsicID",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 265,
    "endLine": 314,
    "sig": "uint32_t EWLReadAsicID(unsigned int devid)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "H264EncApi.c:H264EncGetBuild() [&EWLReadAsicID callback]",
      "H264EncApi.c:H264EncInit() [&EWLReadAsicID callback]",
      "JpegEncApi.c:JpegEncGetBuild() [&EWLReadAsicID callback]",
      "vidstabapi.c:VideoStbGetBuild() [&EWLReadAsicID callback]"
    ],
    "callees": [
      "open",
      "enc_log_ta_level",
      "ta_log_module_printf",
      "sprintf",
      "ioctl",
      "mmap",
      "munmap",
      "close"
    ],
    "params": [
      {
        "name": "devid",
        "type": "unsigned int",
        "val": "live(devid)",
        "note": "C 原生签名形参: unsigned int devid"
      }
    ],
    "lines": [
      [
        265,
        "uint32_t EWLReadAsicID(unsigned int devid)"
      ],
      [
        266,
        "{"
      ],
      [
        267,
        "    uint32_t id = ~0;"
      ],
      [
        268,
        "    int fd_mem = -1, fd_enc = -1;"
      ],
      [
        269,
        "    unsigned long base = ~0;"
      ],
      [
        270,
        "    unsigned int size;"
      ],
      [
        271,
        "    char dev_name[32];"
      ],
      [
        272,
        "    uint32_t *pRegs = MAP_FAILED;"
      ],
      [
        273,
        ""
      ],
      [
        274,
        "    fd_mem = open(\"/dev/mem\", O_RDONLY);"
      ],
      [
        275,
        "    if(fd_mem == -1)"
      ],
      [
        276,
        "    {"
      ],
      [
        277,
        "        ENC_ERR(\"ewl\", \"open %s failed\\n\", \"/dev/mem\");"
      ],
      [
        278,
        "        goto end;"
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
        "    sprintf(dev_name, \"%s%d\", ENC_MODULE_PATH, devid);"
      ],
      [
        282,
        "    fd_enc = open(dev_name, O_RDONLY);"
      ],
      [
        283,
        "    if(fd_enc == -1)"
      ],
      [
        284,
        "    {"
      ],
      [
        285,
        "        ENC_ERR(\"ewl\", \"open %s failed\\n\", dev_name);"
      ],
      [
        286,
        "        goto end;"
      ],
      [
        287,
        "    }"
      ],
      [
        288,
        ""
      ],
      [
        289,
        "    ioctl(fd_enc, HX280ENC_IOCGHWOFFSET, &base);"
      ],
      [
        290,
        "    ioctl(fd_enc, HX280ENC_IOCGHWIOSIZE, &size);"
      ],
      [
        291,
        ""
      ],
      [
        292,
        "    /* map hw registers to user space */"
      ],
      [
        293,
        "    pRegs = (uint32_t *) mmap(0, size, PROT_READ, MAP_SHARED, fd_mem, base);"
      ],
      [
        294,
        ""
      ],
      [
        295,
        "    if(pRegs == MAP_FAILED)"
      ],
      [
        296,
        "    {"
      ],
      [
        297,
        "        ENC_ERR(\"ewl\", \"mmap regs failed\\n\");"
      ],
      [
        298,
        "        goto end;"
      ],
      [
        299,
        "    }"
      ],
      [
        300,
        ""
      ],
      [
        301,
        "    id = pRegs[0];"
      ],
      [
        302,
        "    PTRACE(\"asic id=0x%08x core=%u base=0x%08lx size=0x%x\\n\","
      ],
      [
        303,
        "           id, devid, base, size);"
      ],
      [
        304,
        ""
      ],
      [
        305,
        "  end:"
      ],
      [
        306,
        "    if(pRegs != MAP_FAILED)"
      ],
      [
        307,
        "        munmap(pRegs, size);"
      ],
      [
        308,
        "    if(fd_mem != -1)"
      ],
      [
        309,
        "        close(fd_mem);"
      ],
      [
        310,
        "    if(fd_enc != -1)"
      ],
      [
        311,
        "        close(fd_enc);"
      ],
      [
        312,
        ""
      ],
      [
        313,
        "    return id;"
      ],
      [
        314,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLReadAsicConfig": {
    "fn": "EWLReadAsicConfig",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 322,
    "endLine": 399,
    "sig": "EWLHwConfig_t EWLReadAsicConfig(unsigned int devid)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "H264EncApi.c:H264EncSetPreProcessing() [&EWLReadAsicConfig callback]",
      "H264Init.c:H264CheckCfg() [&EWLReadAsicConfig callback]",
      "H264Init.c:SetParameter() [&EWLReadAsicConfig callback]",
      "JpegEncApi.c:CheckJpegCfg() [&EWLReadAsicConfig callback]",
      "vidstabapi.c:VideoStbInit() [&EWLReadAsicConfig callback]"
    ],
    "callees": [
      "memset",
      "open",
      "enc_log_ta_level",
      "ta_log_module_printf",
      "sprintf",
      "ioctl",
      "mmap",
      "munmap",
      "close"
    ],
    "params": [
      {
        "name": "devid",
        "type": "unsigned int",
        "val": "live(devid)",
        "note": "C 原生签名形参: unsigned int devid"
      }
    ],
    "lines": [
      [
        322,
        "EWLHwConfig_t EWLReadAsicConfig(unsigned int devid)"
      ],
      [
        323,
        "{"
      ],
      [
        324,
        "    int fd_mem = -1, fd_enc = -1;"
      ],
      [
        325,
        "    unsigned long base;"
      ],
      [
        326,
        "    unsigned int size;"
      ],
      [
        327,
        "    uint32_t *pRegs = MAP_FAILED, cfgval;"
      ],
      [
        328,
        "    char dev_name[32];"
      ],
      [
        329,
        ""
      ],
      [
        330,
        "    EWLHwConfig_t cfg_info;"
      ],
      [
        331,
        ""
      ],
      [
        332,
        "    memset(&cfg_info, 0, sizeof(cfg_info));"
      ],
      [
        333,
        ""
      ],
      [
        334,
        "    fd_mem = open(\"/dev/mem\", O_RDONLY);"
      ],
      [
        335,
        "    if(fd_mem == -1)"
      ],
      [
        336,
        "    {"
      ],
      [
        337,
        "        ENC_ERR(\"ewl\", \"open %s failed\\n\", \"/dev/mem\");"
      ],
      [
        338,
        "        goto end;"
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
        "    sprintf(dev_name, \"%s%d\", ENC_MODULE_PATH, devid);"
      ],
      [
        342,
        "    fd_enc = open(dev_name, O_RDONLY);"
      ],
      [
        343,
        "    if(fd_enc == -1)"
      ],
      [
        344,
        "    {"
      ],
      [
        345,
        "        ENC_ERR(\"ewl\", \"open %s failed\\n\", dev_name);"
      ],
      [
        346,
        "        goto end;"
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
        "    ioctl(fd_enc, HX280ENC_IOCGHWOFFSET, &base); /* get the base address of the registers */"
      ],
      [
        350,
        "    ioctl(fd_enc, HX280ENC_IOCGHWIOSIZE, &size);/* get the size of the registers */"
      ],
      [
        351,
        ""
      ],
      [
        352,
        "    /* map hw registers to user space */"
      ],
      [
        353,
        "    pRegs = (uint32_t *) mmap(0, size, PROT_READ, MAP_SHARED, fd_mem, base);"
      ],
      [
        354,
        ""
      ],
      [
        355,
        "    if(pRegs == MAP_FAILED)"
      ],
      [
        356,
        "    {"
      ],
      [
        357,
        "        ENC_ERR(\"ewl\", \"mmap regs failed\\n\");"
      ],
      [
        358,
        "        goto end;"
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
        "    cfgval = pRegs[63];"
      ],
      [
        362,
        ""
      ],
      [
        363,
        "    cfg_info.maxEncodedWidth = cfgval & ((1 << 12) - 1);"
      ],
      [
        364,
        "    cfg_info.h264Enabled = (cfgval >> 27) & 1;"
      ],
      [
        365,
        "    cfg_info.vp8Enabled = (cfgval >> 26) & 1;"
      ],
      [
        366,
        "    cfg_info.jpegEnabled = (cfgval >> 25) & 1;"
      ],
      [
        367,
        "    cfg_info.vsEnabled = (cfgval >> 24) & 1;"
      ],
      [
        368,
        "    cfg_info.rgbEnabled = (cfgval >> 28) & 1;"
      ],
      [
        369,
        "    cfg_info.searchAreaSmall = (cfgval >> 29) & 1;"
      ],
      [
        370,
        "    cfg_info.scalingEnabled = (cfgval >> 30) & 1;"
      ],
      [
        371,
        ""
      ],
      [
        372,
        "    cfg_info.busType = (cfgval >> 20) & 15;"
      ],
      [
        373,
        "    cfg_info.synthesisLanguage = (cfgval >> 16) & 15;"
      ],
      [
        374,
        "    cfg_info.busWidth = (cfgval >> 12) & 15;"
      ],
      [
        375,
        ""
      ],
      [
        376,
        "    PTRACE(\"asic cfg core=%u width=%d h264=%s jpeg=%s vp8=%s vs=%s rgb=%s search=%s scale=%s bus=%s lang=%s bits=%d\\n\","
      ],
      [
        377,
        "           devid,"
      ],
      [
        378,
        "           cfg_info.maxEncodedWidth,"
      ],
      [
        379,
        "           cfg_info.h264Enabled == 1 ? \"YES\" : \"NO\","
      ],
      [
        380,
        "           cfg_info.jpegEnabled == 1 ? \"YES\" : \"NO\","
      ],
      [
        381,
        "           cfg_info.vp8Enabled == 1 ? \"YES\" : \"NO\","
      ],
      [
        382,
        "           cfg_info.vsEnabled == 1 ? \"YES\" : \"NO\","
      ],
      [
        383,
        "           cfg_info.rgbEnabled == 1 ? \"YES\" : \"NO\","
      ],
      [
        384,
        "           cfg_info.searchAreaSmall == 1 ? \"YES\" : \"NO\","
      ],
      [
        385,
        "           cfg_info.scalingEnabled == 1 ? \"YES\" : \"NO\","
      ],
      [
        386,
        "           cfg_info.busType < 7 ? busTypeName[cfg_info.busType] : \"UNKNOWN\","
      ],
      [
        387,
        "           cfg_info.synthesisLanguage <"
      ],
      [
        388,
        "           3 ? synthLangName[cfg_info.synthesisLanguage] : \"ERROR\","
      ],
      [
        389,
        "           cfg_info.busWidth * 32);"
      ],
      [
        390,
        ""
      ],
      [
        391,
        "  end:"
      ],
      [
        392,
        "    if(pRegs != MAP_FAILED)"
      ],
      [
        393,
        "        munmap(pRegs, size);"
      ],
      [
        394,
        "    if(fd_mem != -1)"
      ],
      [
        395,
        "        close(fd_mem);"
      ],
      [
        396,
        "    if(fd_enc != -1)"
      ],
      [
        397,
        "        close(fd_enc);"
      ],
      [
        398,
        "    return cfg_info;"
      ],
      [
        399,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLInit": {
    "fn": "EWLInit",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 407,
    "endLine": 500,
    "sig": "const void *EWLInit(EWLInitParam_t * param, unsigned int devid)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "H264Init.c:H264Init() [&EWLInit callback]",
      "EncJpegInit.c:JpegInit() [&EWLInit callback]",
      "vidstabapi.c:VideoStbInit() [&EWLInit callback]"
    ],
    "callees": [
      "EWLmalloc",
      "ewl_open_core",
      "EWLBindCore",
      "HandleSIGIO",
      "EWLRelease",
      "enc_log_ta_level",
      "ta_log_module_printf",
      "memset",
      "open",
      "CreateDmabufHeapBufferAllocator"
    ],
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
    ],
    "lines": [
      [
        407,
        "const void *EWLInit(EWLInitParam_t * param, unsigned int devid)"
      ],
      [
        408,
        "{"
      ],
      [
        409,
        "    hx280ewl_t *enc = NULL;"
      ],
      [
        410,
        "    int i;"
      ],
      [
        411,
        ""
      ],
      [
        412,
        "    /* Check for NULL pointer */"
      ],
      [
        413,
        "    if(param == NULL || param->clientType > 4)"
      ],
      [
        414,
        "    {"
      ],
      [
        415,
        ""
      ],
      [
        416,
        "        ENC_ERR(\"ewl\", \"invalid init params\\n\");"
      ],
      [
        417,
        "        return NULL;"
      ],
      [
        418,
        "    }"
      ],
      [
        419,
        ""
      ],
      [
        420,
        "    /* Allocate instance */"
      ],
      [
        421,
        "    if((enc = (hx280ewl_t *) EWLmalloc(sizeof(hx280ewl_t))) == NULL)"
      ],
      [
        422,
        "    {"
      ],
      [
        423,
        "        ENC_ERR(\"ewl\", \"alloc instance failed\\n\");"
      ],
      [
        424,
        "        return NULL;"
      ],
      [
        425,
        "    }"
      ],
      [
        426,
        "    memset(enc, 0, sizeof(*enc));"
      ],
      [
        427,
        "    enc->clientType = param->clientType;"
      ],
      [
        428,
        "    enc->fd_mem = enc->fd_enc = -1;"
      ],
      [
        429,
        "    enc->irq_eventfd = -1;"
      ],
      [
        430,
        "    enc->go_write_err = 0;"
      ],
      [
        431,
        "    enc->ncores = 0;"
      ],
      [
        432,
        "    enc->preferred_core = 0;"
      ],
      [
        433,
        "    for(i = 0; i < EWL_MAX_CORES; i++)"
      ],
      [
        434,
        "    {"
      ],
      [
        435,
        "        enc->fd_encs[i] = -1;"
      ],
      [
        436,
        "        enc->semids[i] = -1;"
      ],
      [
        437,
        "        enc->irq_eventfds[i] = -1;"
      ],
      [
        438,
        "        enc->pRegBases[i] = MAP_FAILED;"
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
        "    /* New instance allocated */"
      ],
      [
        442,
        "    enc->fd_mem = open(\"/dev/mem\", O_RDWR | O_SYNC);"
      ],
      [
        443,
        "    if(enc->fd_mem == -1)"
      ],
      [
        444,
        "    {"
      ],
      [
        445,
        "        ENC_ERR(\"ewl\", \"open %s failed\\n\", \"/dev/mem\");"
      ],
      [
        446,
        "        goto err;"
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
        "#ifndef USE_TACOSYS"
      ],
      [
        450,
        "    enc->fd_memalloc = -1;"
      ],
      [
        451,
        "    enc->fd_memalloc = open(MEMALLOC_MODULE_PATH, O_RDWR);"
      ],
      [
        452,
        "    if(enc->fd_memalloc == -1)"
      ],
      [
        453,
        "    {"
      ],
      [
        454,
        "        ENC_ERR(\"ewl\", \"open %s failed\\n\", MEMALLOC_MODULE_PATH);"
      ],
      [
        455,
        "        goto err;"
      ],
      [
        456,
        "    }"
      ],
      [
        457,
        "#else"
      ],
      [
        458,
        "    enc->allocator = CreateDmabufHeapBufferAllocator();"
      ],
      [
        459,
        "    if (!enc->allocator)"
      ],
      [
        460,
        "    {"
      ],
      [
        461,
        "        ENC_ERR(\"ewl\", \"dmabuf allocator failed\\n\");"
      ],
      [
        462,
        "        goto err;"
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
        "#endif"
      ],
      [
        466,
        ""
      ],
      [
        467,
        "    /* Open every available core so ReserveHw can steal an idle ASIC."
      ],
      [
        468,
        "     * devid is only a preference for the first try. */"
      ],
      [
        469,
        "    for(i = 0; i < EWL_MAX_CORES; i++)"
      ],
      [
        470,
        "    {"
      ],
      [
        471,
        "        if(ewl_open_core(enc, (unsigned int)i) != 0)"
      ],
      [
        472,
        "        {"
      ],
      [
        473,
        "            if(i == 0)"
      ],
      [
        474,
        "            {"
      ],
      [
        475,
        "                ENC_ERR(\"ewl\", \"open %s0 failed\\n\", ENC_MODULE_PATH);"
      ],
      [
        476,
        "                goto err;"
      ],
      [
        477,
        "            }"
      ],
      [
        478,
        "            break;"
      ],
      [
        479,
        "        }"
      ],
      [
        480,
        "        enc->ncores = i + 1;"
      ],
      [
        481,
        "    }"
      ],
      [
        482,
        ""
      ],
      [
        483,
        "    if(enc->ncores <= 0)"
      ],
      [
        484,
        "        goto err;"
      ],
      [
        485,
        ""
      ],
      [
        486,
        "    enc->preferred_core = (int)devid;"
      ],
      [
        487,
        "    if(enc->preferred_core < 0 || enc->preferred_core >= enc->ncores)"
      ],
      [
        488,
        "        enc->preferred_core = 0;"
      ],
      [
        489,
        "    EWLBindCore(enc, enc->preferred_core);"
      ],
      [
        490,
        ""
      ],
      [
        491,
        "    /* asynchronus notification handler (when needed) */"
      ],
      [
        492,
        "    HandleSIGIO(enc);"
      ],
      [
        493,
        ""
      ],
      [
        494,
        "    return enc;"
      ],
      [
        495,
        ""
      ],
      [
        496,
        "  err:"
      ],
      [
        497,
        "    EWLRelease(enc);"
      ],
      [
        498,
        "    PTRACE(\"init failed\\n\");"
      ],
      [
        499,
        "    return NULL;"
      ],
      [
        500,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLRelease": {
    "fn": "EWLRelease",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 508,
    "endLine": 557,
    "sig": "int32_t EWLRelease(const void *inst)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:415 -> ta_venc_destroy)",
      "H264Init.c:H264Init() [&EWLRelease callback]",
      "H264Init.c:H264Shutdown() [&EWLRelease callback]",
      "H264Init.c:PpShutdown() [&EWLRelease callback]",
      "EncJpegInit.c:JpegInit() [&EWLRelease callback]",
      "EncJpegInit.c:JpegShutdown() [&EWLRelease callback]",
      "vidstabapi.c:VideoStbRelease() [&EWLRelease callback]",
      "ewl_x280_common.c:EWLInit() [&EWLRelease callback]"
    ],
    "callees": [
      "EWLUnregisterIrqFd",
      "EWLfree",
      "__assert_fail",
      "munmap",
      "fcntl",
      "close",
      "FreeDmabufHeapBufferAllocator",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
    "params": [
      {
        "name": "inst",
        "type": "const void *",
        "val": "live(inst)",
        "note": "C 原生签名形参: const void *inst"
      }
    ],
    "lines": [
      [
        508,
        "int32_t EWLRelease(const void *inst)"
      ],
      [
        509,
        "{"
      ],
      [
        510,
        "    hx280ewl_t *enc = (hx280ewl_t *) inst;"
      ],
      [
        511,
        ""
      ],
      [
        512,
        "    assert(enc != NULL);"
      ],
      [
        513,
        ""
      ],
      [
        514,
        "    if(enc == NULL)"
      ],
      [
        515,
        "        return EWL_OK;"
      ],
      [
        516,
        ""
      ],
      [
        517,
        "    int i;"
      ],
      [
        518,
        ""
      ],
      [
        519,
        "    /* Release every core this instance opened. Active fd/reg/eventfd aliases"
      ],
      [
        520,
        "     * the selected slot, so only walk the arrays. */"
      ],
      [
        521,
        "    for(i = 0; i < EWL_MAX_CORES; i++)"
      ],
      [
        522,
        "    {"
      ],
      [
        523,
        "        if(enc->pRegBases[i] != MAP_FAILED && enc->pRegBases[i] != NULL)"
      ],
      [
        524,
        "            munmap((void *) enc->pRegBases[i], enc->regSizes[i] ? enc->regSizes[i] : enc->regSize);"
      ],
      [
        525,
        ""
      ],
      [
        526,
        "        if(enc->fd_encs[i] != -1)"
      ],
      [
        527,
        "        {"
      ],
      [
        528,
        "            int flags = fcntl(enc->fd_encs[i], F_GETFL);"
      ],
      [
        529,
        "            if(flags != -1)"
      ],
      [
        530,
        "                fcntl(enc->fd_encs[i], F_SETFL, flags & ~FASYNC);"
      ],
      [
        531,
        "            EWLUnregisterIrqFd(enc->fd_encs[i]);"
      ],
      [
        532,
        "            close(enc->fd_encs[i]);"
      ],
      [
        533,
        "        }"
      ],
      [
        534,
        ""
      ],
      [
        535,
        "        if(enc->irq_eventfds[i] != -1)"
      ],
      [
        536,
        "            close(enc->irq_eventfds[i]);"
      ],
      [
        537,
        "    }"
      ],
      [
        538,
        ""
      ],
      [
        539,
        "    if(enc->fd_mem != -1)"
      ],
      [
        540,
        "        close(enc->fd_mem);"
      ],
      [
        541,
        ""
      ],
      [
        542,
        "#ifndef USE_TACOSYS"
      ],
      [
        543,
        "    if(enc->fd_memalloc != -1)"
      ],
      [
        544,
        "        close(enc->fd_memalloc);"
      ],
      [
        545,
        "#else"
      ],
      [
        546,
        "    if(enc->allocator) {"
      ],
      [
        547,
        "        FreeDmabufHeapBufferAllocator(enc->allocator);"
      ],
      [
        548,
        "        enc->allocator = NULL;"
      ],
      [
        549,
        "    }"
      ],
      [
        550,
        "#endif"
      ],
      [
        551,
        ""
      ],
      [
        552,
        "    EWLfree(enc);"
      ],
      [
        553,
        ""
      ],
      [
        554,
        "    PTRACE(\"instance freed\\n\");"
      ],
      [
        555,
        "   "
      ],
      [
        556,
        "    return EWL_OK;"
      ],
      [
        557,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLWriteRegChecked": {
    "fn": "EWLWriteRegChecked",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 584,
    "endLine": 636,
    "sig": "static int32_t EWLWriteRegChecked(hx280ewl_t *enc, uint32_t offset, uint32_t val)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "ewl_x280_common.c:EWLWriteReg() [&EWLWriteRegChecked callback]",
      "ewl_x280_common.c:EWLEnableHW() [&EWLWriteRegChecked callback]",
      "ewl_x280_common.c:EWLDisableHW() [&EWLWriteRegChecked callback]"
    ],
    "callees": [
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
    "params": [
      {
        "name": "enc",
        "type": "hx280ewl_t *",
        "val": "core0|core1,sem",
        "note": "用户态 MMIO/Sem/eventfd 句柄",
        "structId": "hx280ewl_t"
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
    ],
    "lines": [
      [
        584,
        "static int32_t EWLWriteRegChecked(hx280ewl_t *enc, uint32_t offset, uint32_t val)"
      ],
      [
        585,
        "{"
      ],
      [
        586,
        "    volatile uint32_t *reg = enc->pRegBase + offset / 4;"
      ],
      [
        587,
        "    int32_t corrections;"
      ],
      [
        588,
        ""
      ],
      [
        589,
        "    *reg = val;"
      ],
      [
        590,
        ""
      ],
      [
        591,
        "    if(offset == 0x04)"
      ],
      [
        592,
        "        return 0;"
      ],
      [
        593,
        ""
      ],
      [
        594,
        "    /* WO registers (H.264 DMV penalty tables) always read back 0 */"
      ],
      [
        595,
        "    if(offset >= 0x180 && offset <= 0x27C)"
      ],
      [
        596,
        "        return 0;"
      ],
      [
        597,
        ""
      ],
      [
        598,
        "    if(offset == EWL_GO_REG_OFFSET && (val & EWL_GO_ENABLE))"
      ],
      [
        599,
        "    {"
      ],
      [
        600,
        "        uint32_t latched = *reg;"
      ],
      [
        601,
        ""
      ],
      [
        602,
        "        if((latched & ~EWL_GO_ENABLE) == (val & ~(uint32_t) EWL_GO_ENABLE))"
      ],
      [
        603,
        "            return 0;"
      ],
      [
        604,
        ""
      ],
      [
        605,
        "        /* Abort first, log after: the engine is running a corrupt config,"
      ],
      [
        606,
        "         * every cycle counts. The abort write itself can be corrupted,"
      ],
      [
        607,
        "         * so verify it sticks. */"
      ],
      [
        608,
        "        for(corrections = 0; corrections < EWL_WRITE_MAX_CORRECTIONS; corrections++)"
      ],
      [
        609,
        "        {"
      ],
      [
        610,
        "            *reg = 0;"
      ],
      [
        611,
        "            if(*reg == 0)"
      ],
      [
        612,
        "                break;"
      ],
      [
        613,
        "        }"
      ],
      [
        614,
        "        ENC_ERR(\"ewl\", \"go launch corrupt, wrote=0x%08x latched=0x%08x\\n\","
      ],
      [
        615,
        "                val, latched);"
      ],
      [
        616,
        "        return -1;"
      ],
      [
        617,
        "    }"
      ],
      [
        618,
        ""
      ],
      [
        619,
        "    for(corrections = 0; corrections < EWL_WRITE_MAX_CORRECTIONS; corrections++)"
      ],
      [
        620,
        "    {"
      ],
      [
        621,
        "        if(*reg == val)"
      ],
      [
        622,
        "            return 0;"
      ],
      [
        623,
        ""
      ],
      [
        624,
        "        // fprintf(stderr,"
      ],
      [
        625,
        "        //         \"EWLWriteRegChecked: offset 0x%02x read-back mismatch: wrote %08x, read %08x, rewriting (%d/%d)\\n\","
      ],
      [
        626,
        "        //         offset, val, *reg, corrections + 1, EWL_WRITE_MAX_CORRECTIONS);"
      ],
      [
        627,
        "        *reg = val;"
      ],
      [
        628,
        "    }"
      ],
      [
        629,
        ""
      ],
      [
        630,
        "    if(*reg == val)"
      ],
      [
        631,
        "        return 0;"
      ],
      [
        632,
        ""
      ],
      [
        633,
        "    ENC_ERR(\"ewl\", \"register write failed, off=0x%02x val=0x%08x read=0x%08x retries=%d\\n\","
      ],
      [
        634,
        "            offset, val, *reg, EWL_WRITE_MAX_CORRECTIONS);"
      ],
      [
        635,
        "    return -1;"
      ],
      [
        636,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLWriteReg": {
    "fn": "EWLWriteReg",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 645,
    "endLine": 659,
    "sig": "void EWLWriteReg(const void *inst, uint32_t offset, uint32_t val)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "encasiccontroller.c:EncAsicFrameStart() [&EWLWriteReg callback]",
      "vidstabinternal.c:VSSetupAsicAll() [&EWLWriteReg callback]",
      "vidstabinternal.c:VSWaitAsicReady() [&EWLWriteReg callback]",
      "ewl_x280_common.c:EWLReleaseHw() [&EWLWriteReg callback]",
      "ewl_x280_irq.c:ewl_finish_lock_core() [&EWLWriteReg callback]"
    ],
    "callees": [
      "EWLWriteRegChecked",
      "__assert_fail",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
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
    ],
    "lines": [
      [
        645,
        "void EWLWriteReg(const void *inst, uint32_t offset, uint32_t val)"
      ],
      [
        646,
        "{"
      ],
      [
        647,
        "    hx280ewl_t *enc = (hx280ewl_t *) inst;"
      ],
      [
        648,
        ""
      ],
      [
        649,
        "    assert(enc != NULL && offset < enc->regSize);"
      ],
      [
        650,
        ""
      ],
      [
        651,
        "    if(offset == 0x04)"
      ],
      [
        652,
        "    {"
      ],
      [
        653,
        "        enc->asic_status = val;"
      ],
      [
        654,
        "    }"
      ],
      [
        655,
        ""
      ],
      [
        656,
        "    EWLWriteRegChecked(enc, offset, val);"
      ],
      [
        657,
        ""
      ],
      [
        658,
        "    PTRACE(\"write off=0x%02x val=0x%08x\\n\", offset, val);"
      ],
      [
        659,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLEnableHW": {
    "fn": "EWLEnableHW",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 670,
    "endLine": 705,
    "sig": "void EWLEnableHW(const void *inst, uint32_t offset, uint32_t val)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "encasiccontroller.c:EncAsicFrameStart() [&EWLEnableHW callback]",
      "vidstabinternal.c:VSSetupAsicAll() [&EWLEnableHW callback]"
    ],
    "callees": [
      "EWLGetIrqSignal",
      "EWLWriteRegChecked",
      "__assert_fail",
      "syscall",
      "enc_log_ta_level",
      "ta_log_module_printf",
      "fcntl",
      "clock_gettime"
    ],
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
    ],
    "lines": [
      [
        670,
        "void EWLEnableHW(const void *inst, uint32_t offset, uint32_t val)"
      ],
      [
        671,
        "{"
      ],
      [
        672,
        "    hx280ewl_t *enc = (hx280ewl_t *) inst;"
      ],
      [
        673,
        "    assert(enc != NULL && offset < enc->regSize);"
      ],
      [
        674,
        ""
      ],
      [
        675,
        ""
      ],
      [
        676,
        "    if(enc->sigio_needed || enc->sigio_tid != (uint32_t)syscall(SYS_gettid))"
      ],
      [
        677,
        "    {"
      ],
      [
        678,
        "        int sig_num = EWLGetIrqSignal(enc->core_id);"
      ],
      [
        679,
        "        pid_t tid = (pid_t)syscall(SYS_gettid);"
      ],
      [
        680,
        "        PTRACE(\"enable tid=%ld core=%d sig=%d\\n\", (long)tid, enc->core_id, sig_num);"
      ],
      [
        681,
        "        /* asynchronus notification enable */"
      ],
      [
        682,
        "        fcntl(enc->fd_enc, F_SETOWN, tid);  /* this thread will receive SIGIO */"
      ],
      [
        683,
        "        fcntl(enc->fd_enc, F_SETSIG, sig_num);"
      ],
      [
        684,
        "        fcntl(enc->fd_enc, F_SETFL, fcntl(enc->fd_enc, F_GETFL) | FASYNC);"
      ],
      [
        685,
        "        enc->sigio_tid = (uint32_t)tid;"
      ],
      [
        686,
        "        enc->sigio_needed = 0;"
      ],
      [
        687,
        "    }"
      ],
      [
        688,
        ""
      ],
      [
        689,
        "    if(offset == 0x04)"
      ],
      [
        690,
        "    {"
      ],
      [
        691,
        "        enc->asic_status = val;"
      ],
      [
        692,
        "    }"
      ],
      [
        693,
        ""
      ],
      [
        694,
        "    if(EWLWriteRegChecked(enc, offset, val) != 0 &&"
      ],
      [
        695,
        "       offset == EWL_GO_REG_OFFSET)"
      ],
      [
        696,
        "    {"
      ],
      [
        697,
        "        /* GO launched with a corrupt config: EWLWriteRegChecked has already"
      ],
      [
        698,
        "         * aborted the engine. Flag it so EWLWaitHwRdy fails fast instead of"
      ],
      [
        699,
        "         * waiting for an interrupt that may never come. */"
      ],
      [
        700,
        "        enc->go_write_err = 1;"
      ],
      [
        701,
        "    }"
      ],
      [
        702,
        ""
      ],
      [
        703,
        "    clock_gettime(CLOCK_MONOTONIC, &start);"
      ],
      [
        704,
        "    PTRACE(\"enable off=0x%02x val=0x%08x\\n\", offset, val);"
      ],
      [
        705,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLDisableHW": {
    "fn": "EWLDisableHW",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 715,
    "endLine": 726,
    "sig": "void EWLDisableHW(const void *inst, uint32_t offset, uint32_t val)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "encasiccontroller.c:EncAsicStop() [&EWLDisableHW callback]",
      "vidstabinternal.c:VSWaitAsicReady() [&EWLDisableHW callback]"
    ],
    "callees": [
      "EWLWriteRegChecked",
      "__assert_fail",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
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
    ],
    "lines": [
      [
        715,
        "void EWLDisableHW(const void *inst, uint32_t offset, uint32_t val)"
      ],
      [
        716,
        "{"
      ],
      [
        717,
        "    hx280ewl_t *enc = (hx280ewl_t *) inst;"
      ],
      [
        718,
        ""
      ],
      [
        719,
        "    assert(enc != NULL && offset < enc->regSize);"
      ],
      [
        720,
        ""
      ],
      [
        721,
        "    EWLWriteRegChecked(enc, offset, val);"
      ],
      [
        722,
        ""
      ],
      [
        723,
        "    enc->asic_status = val;"
      ],
      [
        724,
        ""
      ],
      [
        725,
        "    PTRACE(\"disable off=0x%02x val=0x%08x\\n\", offset, val);"
      ],
      [
        726,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLReadReg": {
    "fn": "EWLReadReg",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 737,
    "endLine": 755,
    "sig": "uint32_t EWLReadReg(const void *inst, uint32_t offset)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "encasiccontroller.c:EncAsicGetId() [&EWLReadReg callback]",
      "encasiccontroller.c:EncAsicGetRegisters() [&EWLReadReg callback]",
      "encasiccontroller.c:EncAsicGetStatus() [&EWLReadReg callback]",
      "encswhwregisters.c:EncAsicGetRegisterValue() [&EWLReadReg callback]",
      "vidstabinternal.c:VSWaitAsicReady() [&EWLReadReg callback]",
      "ewl_x280_common.c:EWLReleaseHw() [&EWLReadReg callback]"
    ],
    "callees": [
      "__assert_fail",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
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
      }
    ],
    "lines": [
      [
        737,
        "uint32_t EWLReadReg(const void *inst, uint32_t offset)"
      ],
      [
        738,
        "{"
      ],
      [
        739,
        "    uint32_t val;"
      ],
      [
        740,
        "    hx280ewl_t *enc = (hx280ewl_t *) inst;"
      ],
      [
        741,
        ""
      ],
      [
        742,
        "    assert(offset < enc->regSize);"
      ],
      [
        743,
        ""
      ],
      [
        744,
        "    if(offset == 0x04)"
      ],
      [
        745,
        "    {"
      ],
      [
        746,
        "        return enc->asic_status;"
      ],
      [
        747,
        "    }"
      ],
      [
        748,
        ""
      ],
      [
        749,
        "    offset = offset / 4;"
      ],
      [
        750,
        "    val = *(enc->pRegBase + offset);"
      ],
      [
        751,
        ""
      ],
      [
        752,
        "    PTRACE(\"read off=0x%02x val=0x%08x\\n\", offset * 4, val);"
      ],
      [
        753,
        ""
      ],
      [
        754,
        "    return val;"
      ],
      [
        755,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLMallocRefFrm": {
    "fn": "EWLMallocRefFrm",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 768,
    "endLine": 785,
    "sig": "int32_t EWLMallocRefFrm(const void *instance, uint32_t size, EWLLinearMem_t * info)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "encasiccontroller_v2.c:EncAsicMemAlloc_V2() [&EWLMallocRefFrm callback]",
      "encasiccontroller_v2.c:EncAsicMemAlloc_V3() [&EWLMallocRefFrm callback]"
    ],
    "callees": [
      "EWLMallocLinear",
      "__assert_fail",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
    "params": [
      {
        "name": "instance",
        "type": "const void *",
        "val": "live(instance)",
        "note": "C 原生签名形参: const void *instance"
      },
      {
        "name": "size",
        "type": "uint32_t",
        "val": "live(size)",
        "note": "C 原生签名形参: uint32_t size"
      },
      {
        "name": "info",
        "type": "EWLLinearMem_t *",
        "val": "live(info)",
        "note": "C 原生签名形参: EWLLinearMem_t * info"
      }
    ],
    "lines": [
      [
        768,
        "int32_t EWLMallocRefFrm(const void *instance, uint32_t size, EWLLinearMem_t * info)"
      ],
      [
        769,
        "{"
      ],
      [
        770,
        "    hx280ewl_t *enc_ewl = (hx280ewl_t *) instance;"
      ],
      [
        771,
        "    EWLLinearMem_t *buff = (EWLLinearMem_t *) info;"
      ],
      [
        772,
        "    int32_t ret;"
      ],
      [
        773,
        ""
      ],
      [
        774,
        "    assert(enc_ewl != NULL);"
      ],
      [
        775,
        "    assert(buff != NULL);"
      ],
      [
        776,
        ""
      ],
      [
        777,
        "    PTRACE(\"malloc ref size=%d\\n\", size);"
      ],
      [
        778,
        ""
      ],
      [
        779,
        "    ret = EWLMallocLinear(enc_ewl, size, buff);"
      ],
      [
        780,
        ""
      ],
      [
        781,
        "    PTRACE(\"malloc ref bus=0x%08x ptr=%p\\n\", buff->busAddress,"
      ],
      [
        782,
        "           buff->virtualAddress);"
      ],
      [
        783,
        ""
      ],
      [
        784,
        "    return ret;"
      ],
      [
        785,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLFreeRefFrm": {
    "fn": "EWLFreeRefFrm",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 797,
    "endLine": 808,
    "sig": "void EWLFreeRefFrm(const void *instance, EWLLinearMem_t * info)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "encasiccontroller_v2.c:EncAsicMemFree_V2() [&EWLFreeRefFrm callback]",
      "encasiccontroller_v2.c:EncAsicMemFree_V3() [&EWLFreeRefFrm callback]"
    ],
    "callees": [
      "EWLFreeLinear",
      "__assert_fail",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
    "params": [
      {
        "name": "instance",
        "type": "const void *",
        "val": "live(instance)",
        "note": "C 原生签名形参: const void *instance"
      },
      {
        "name": "info",
        "type": "EWLLinearMem_t *",
        "val": "live(info)",
        "note": "C 原生签名形参: EWLLinearMem_t * info"
      }
    ],
    "lines": [
      [
        797,
        "void EWLFreeRefFrm(const void *instance, EWLLinearMem_t * info)"
      ],
      [
        798,
        "{"
      ],
      [
        799,
        "    hx280ewl_t *enc_ewl = (hx280ewl_t *) instance;"
      ],
      [
        800,
        "    EWLLinearMem_t *buff = (EWLLinearMem_t *) info;"
      ],
      [
        801,
        ""
      ],
      [
        802,
        "    assert(enc_ewl != NULL);"
      ],
      [
        803,
        "    assert(buff != NULL);"
      ],
      [
        804,
        ""
      ],
      [
        805,
        "    EWLFreeLinear(enc_ewl, buff);"
      ],
      [
        806,
        ""
      ],
      [
        807,
        "    PTRACE(\"free ref ptr=%p\\n\", buff->virtualAddress);"
      ],
      [
        808,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLMallocLinear": {
    "fn": "EWLMallocLinear",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 821,
    "endLine": 915,
    "sig": "int32_t EWLMallocLinear(const void *instance, uint32_t size, EWLLinearMem_t * info)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco_venc_api.c:encode_h264_frame_direct() [&EWLMallocLinear callback]",
      "taco_jenc_interface.c:jpeg_allocate_input_memory() [&EWLMallocLinear callback]",
      "taco_jenc_interface.c:jpeg_allocate_output_memory() [&EWLMallocLinear callback]",
      "encasiccontroller_v2.c:EncAsicMemAlloc_V2() [&EWLMallocLinear callback]",
      "encasiccontroller_v2.c:EncAsicMemAlloc_V3() [&EWLMallocLinear callback]",
      "ewl_x280_common.c:EWLMallocRefFrm() [&EWLMallocLinear callback]"
    ],
    "callees": [
      "getpagesize",
      "__assert_fail",
      "enc_log_ta_level",
      "ta_log_module_printf",
      "DmabufHeapAlloc",
      "strerror",
      "DmabufHeapGetPhysAddr",
      "close",
      "mmap",
      "__errno_location",
      "ioctl"
    ],
    "params": [
      {
        "name": "instance",
        "type": "const void *",
        "val": "live(instance)",
        "note": "C 原生签名形参: const void *instance"
      },
      {
        "name": "size",
        "type": "uint32_t",
        "val": "live(size)",
        "note": "C 原生签名形参: uint32_t size"
      },
      {
        "name": "info",
        "type": "EWLLinearMem_t *",
        "val": "live(info)",
        "note": "C 原生签名形参: EWLLinearMem_t * info"
      }
    ],
    "lines": [
      [
        821,
        "int32_t EWLMallocLinear(const void *instance, uint32_t size, EWLLinearMem_t * info)"
      ],
      [
        822,
        "{"
      ],
      [
        823,
        "    hx280ewl_t *enc_ewl = (hx280ewl_t *) instance;"
      ],
      [
        824,
        "    EWLLinearMem_t *buff = (EWLLinearMem_t *) info;"
      ],
      [
        825,
        "    unsigned int phy_high_addr;"
      ],
      [
        826,
        ""
      ],
      [
        827,
        "#ifndef USE_TACOSYS"
      ],
      [
        828,
        "    MemallocParams params;"
      ],
      [
        829,
        "#endif"
      ],
      [
        830,
        "    uint32_t pgsize = getpagesize();"
      ],
      [
        831,
        ""
      ],
      [
        832,
        "    assert(enc_ewl != NULL);"
      ],
      [
        833,
        "    assert(buff != NULL);"
      ],
      [
        834,
        ""
      ],
      [
        835,
        "    PTRACE(\"malloc linear size=%d\\n\", size);"
      ],
      [
        836,
        ""
      ],
      [
        837,
        "    buff->size = (size + (pgsize - 1)) & (~(pgsize - 1));"
      ],
      [
        838,
        "#ifdef USE_TACOSYS"
      ],
      [
        839,
        "    buff->dmabuf_fd = -1;"
      ],
      [
        840,
        "#endif"
      ],
      [
        841,
        ""
      ],
      [
        842,
        "#ifndef USE_TACOSYS"
      ],
      [
        843,
        "    params.size = size;"
      ],
      [
        844,
        ""
      ],
      [
        845,
        "    /* get memory linear memory buffers */"
      ],
      [
        846,
        "    ioctl(enc_ewl->fd_memalloc, MEMALLOC_IOCXGETBUFFER, &params);"
      ],
      [
        847,
        "    if(params.phyAddr == 0)"
      ],
      [
        848,
        "    {"
      ],
      [
        849,
        "        ENC_ERR(\"ewl\", \"linear alloc failed\\n\");"
      ],
      [
        850,
        "        return EWL_ERROR;"
      ],
      [
        851,
        "    }"
      ],
      [
        852,
        ""
      ],
      [
        853,
        "    /* Map the bus address to virtual address */"
      ],
      [
        854,
        "    buff->virtualAddress = MAP_FAILED;"
      ],
      [
        855,
        "    buff->virtualAddress = (uint32_t *) mmap64(0, buff->size, PROT_READ | PROT_WRITE,"
      ],
      [
        856,
        "                                        MAP_SHARED, enc_ewl->fd_mem,"
      ],
      [
        857,
        "                                        params.phyAddr);"
      ],
      [
        858,
        ""
      ],
      [
        859,
        "    if(buff->virtualAddress == MAP_FAILED)"
      ],
      [
        860,
        "    {"
      ],
      [
        861,
        "        ENC_ERR(\"ewl\", \"mmap bus 0x%lx failed\\n\","
      ],
      [
        862,
        "               params.phyAddr);"
      ],
      [
        863,
        "        return EWL_ERROR;"
      ],
      [
        864,
        "    }"
      ],
      [
        865,
        ""
      ],
      [
        866,
        "    /* ASIC might be in different address space */"
      ],
      [
        867,
        "    /* fpga test, only the low 32 addr */"
      ],
      [
        868,
        "    buff->busAddress = BUS_CPU_TO_ASIC(params.phyAddr);"
      ],
      [
        869,
        "    buff->phyAddress = params.phyAddr;"
      ],
      [
        870,
        "#else"
      ],
      [
        871,
        "    if(enc_ewl->clientType == EWL_CLIENT_TYPE_H264_ENC) {"
      ],
      [
        872,
        "        int fd = DmabufHeapAlloc(enc_ewl->allocator, EWL_DMA_HEAP_NAME, buff->size);"
      ],
      [
        873,
        "        if (fd < 0)"
      ],
      [
        874,
        "        {"
      ],
      [
        875,
        "            ENC_ERR(\"ewl\", \"dmabuf alloc %s failed: %s\\n\", EWL_DMA_HEAP_NAME, strerror(-fd));"
      ],
      [
        876,
        "            return EWL_ERROR;"
      ],
      [
        877,
        "        }"
      ],
      [
        878,
        ""
      ],
      [
        879,
        "        uint64_t phyAddr = 0;"
      ],
      [
        880,
        "        uint64_t phyLen = 0;"
      ],
      [
        881,
        "        int ret = DmabufHeapGetPhysAddr(enc_ewl->allocator, fd, &phyAddr, &phyLen);"
      ],
      [
        882,
        "        if (ret != 0)"
      ],
      [
        883,
        "        {"
      ],
      [
        884,
        "            ENC_ERR(\"ewl\", \"dmabuf phys failed: %s\\n\", strerror(-ret));"
      ],
      [
        885,
        "            close(fd);"
      ],
      [
        886,
        "            return EWL_ERROR;"
      ],
      [
        887,
        "        }"
      ],
      [
        888,
        "        "
      ],
      [
        889,
        "        buff->phyAddress = phyAddr;"
      ],
      [
        890,
        "        "
      ],
      [
        891,
        "        buff->virtualAddress = mmap(NULL, buff->size, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);"
      ],
      [
        892,
        "        if (buff->virtualAddress == MAP_FAILED)"
      ],
      [
        893,
        "        {"
      ],
      [
        894,
        "            ENC_ERR(\"ewl\", \"mmap failed: %s\\n\", strerror(errno));"
      ],
      [
        895,
        "            close(fd);"
      ],
      [
        896,
        "            return EWL_ERROR;"
      ],
      [
        897,
        "        }"
      ],
      [
        898,
        "        "
      ],
      [
        899,
        "        buff->dmabuf_fd = fd;"
      ],
      [
        900,
        "    }"
      ],
      [
        901,
        "    buff->busAddress = BUS_CPU_TO_ASIC(buff->phyAddress);"
      ],
      [
        902,
        "#endif"
      ],
      [
        903,
        ""
      ],
      [
        904,
        "    phy_high_addr = BIT64_TO_HIGH32(buff->phyAddress);"
      ],
      [
        905,
        "    if(enc_ewl->phy_high_addr == INVALID_HIGH_ADDR || enc_ewl->phy_high_addr != phy_high_addr)"
      ],
      [
        906,
        "    {"
      ],
      [
        907,
        "        ioctl(enc_ewl->fd_enc, HX280ENC_IOCSETPHYHIGH, &phy_high_addr);"
      ],
      [
        908,
        "        enc_ewl->phy_high_addr = phy_high_addr;"
      ],
      [
        909,
        "    }"
      ],
      [
        910,
        ""
      ],
      [
        911,
        "    PTRACE(\"malloc linear cpu=0x%lx asic=0x%08x ptr=%p\\n\","
      ],
      [
        912,
        "           (unsigned long)buff->phyAddress, buff->busAddress, buff->virtualAddress);"
      ],
      [
        913,
        ""
      ],
      [
        914,
        "    return EWL_OK;"
      ],
      [
        915,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLFreeLinear": {
    "fn": "EWLFreeLinear",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 927,
    "endLine": 953,
    "sig": "void EWLFreeLinear(const void *instance, EWLLinearMem_t * info)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco_venc_api.c:taco_venc_destroy_chn() [&EWLFreeLinear callback]",
      "taco_venc_api.c:encode_h264_frame_direct() [&EWLFreeLinear callback]",
      "taco_jenc_interface.c:jpeg_allocate_output_memory() [&EWLFreeLinear callback]",
      "taco_jenc_interface.c:jpeg_cleanup_encoding_resources() [&EWLFreeLinear callback]",
      "encasiccontroller_v2.c:EncAsicMemFree_V2() [&EWLFreeLinear callback]",
      "encasiccontroller_v2.c:EncAsicMemFree_V3() [&EWLFreeLinear callback]",
      "ewl_x280_common.c:EWLFreeRefFrm() [&EWLFreeLinear callback]"
    ],
    "callees": [
      "__assert_fail",
      "munmap",
      "close",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
    "params": [
      {
        "name": "instance",
        "type": "const void *",
        "val": "live(instance)",
        "note": "C 原生签名形参: const void *instance"
      },
      {
        "name": "info",
        "type": "EWLLinearMem_t *",
        "val": "live(info)",
        "note": "C 原生签名形参: EWLLinearMem_t * info"
      }
    ],
    "lines": [
      [
        927,
        "void EWLFreeLinear(const void *instance, EWLLinearMem_t * info)"
      ],
      [
        928,
        "{"
      ],
      [
        929,
        "    hx280ewl_t *enc_ewl = (hx280ewl_t *) instance;"
      ],
      [
        930,
        "    EWLLinearMem_t *buff = (EWLLinearMem_t *) info;"
      ],
      [
        931,
        ""
      ],
      [
        932,
        "    assert(enc_ewl != NULL);"
      ],
      [
        933,
        "    assert(buff != NULL);"
      ],
      [
        934,
        ""
      ],
      [
        935,
        "#ifndef USE_TACOSYS"
      ],
      [
        936,
        "    if(buff->virtualAddress != MAP_FAILED)"
      ],
      [
        937,
        "        munmap(buff->virtualAddress, buff->size);"
      ],
      [
        938,
        ""
      ],
      [
        939,
        "    if(buff->phyAddress != 0)"
      ],
      [
        940,
        "        ioctl(enc_ewl->fd_memalloc, MEMALLOC_IOCSFREEBUFFER, &buff->phyAddress);"
      ],
      [
        941,
        "#else"
      ],
      [
        942,
        "    if(enc_ewl->clientType == EWL_CLIENT_TYPE_H264_ENC) {"
      ],
      [
        943,
        "        if(buff->virtualAddress != NULL) {"
      ],
      [
        944,
        "            munmap(buff->virtualAddress, buff->size);"
      ],
      [
        945,
        "        }"
      ],
      [
        946,
        "        if(buff->dmabuf_fd >= 0) {"
      ],
      [
        947,
        "            close(buff->dmabuf_fd);"
      ],
      [
        948,
        "        }"
      ],
      [
        949,
        "        buff->dmabuf_fd = -1;"
      ],
      [
        950,
        "    }"
      ],
      [
        951,
        "#endif"
      ],
      [
        952,
        "    PTRACE(\"free linear ptr=%p\\n\", buff->virtualAddress);"
      ],
      [
        953,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLReleaseHw": {
    "fn": "EWLReleaseHw",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 960,
    "endLine": 995,
    "sig": "int32_t EWLReleaseHw(const void *inst)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "H264EncApi.c:H264EncStrmEncode() [&EWLReleaseHw callback]",
      "H264CodeFrame.c:H264CodeFrame() [&EWLReleaseHw callback]",
      "EncJpegCodeFrame.c:EncJpegCodeFrame() [&EWLReleaseHw callback]",
      "encasiccontroller_v2.c:EncAsicCheckStatus_V2() [&EWLReleaseHw callback]",
      "vidstabapi.c:VideoStbStabilize() [&EWLReleaseHw callback]"
    ],
    "callees": [
      "EWLReadReg",
      "EWLWriteReg",
      "EWLCoreLock",
      "binary_semaphore_post",
      "EWLNotifyCoresChanged",
      "EWLCoreUnlock",
      "enc_log_ta_level",
      "ta_log_module_printf",
      "getpid",
      "__errno_location",
      "strerror"
    ],
    "params": [
      {
        "name": "inst",
        "type": "const void *",
        "val": "live(inst)",
        "note": "C 原生签名形参: const void *inst"
      }
    ],
    "lines": [
      [
        960,
        "int32_t EWLReleaseHw(const void *inst)"
      ],
      [
        961,
        "{"
      ],
      [
        962,
        "    uint32_t val;"
      ],
      [
        963,
        "    int32_t ret = EWL_OK;"
      ],
      [
        964,
        "    hx280ewl_t *enc = (hx280ewl_t *) inst;"
      ],
      [
        965,
        ""
      ],
      [
        966,
        "    if(enc == NULL)"
      ],
      [
        967,
        "    {"
      ],
      [
        968,
        "        ENC_ERR(\"ewl\", \"release hw: null instance\\n\");"
      ],
      [
        969,
        "        return EWL_ERROR;"
      ],
      [
        970,
        "    }"
      ],
      [
        971,
        ""
      ],
      [
        972,
        "    val = EWLReadReg(inst, 0x38);"
      ],
      [
        973,
        "    EWLWriteReg(inst, 0x38, val & (~0x01)); /* reset ASIC */"
      ],
      [
        974,
        ""
      ],
      [
        975,
        "    PTRACE(\"release pid=%d\\n\", getpid());"
      ],
      [
        976,
        ""
      ],
      [
        977,
        "    EWLCoreLock();"
      ],
      [
        978,
        "    if(binary_semaphore_post(enc->semid, 0) != 0)"
      ],
      [
        979,
        "    {"
      ],
      [
        980,
        "        ENC_ERR(\"ewl\", \"sem post failed: %s\\n\", strerror(errno));"
      ],
      [
        981,
        "        ret = EWL_ERROR;"
      ],
      [
        982,
        "    }"
      ],
      [
        983,
        ""
      ],
      [
        984,
        "    /* we have to release postprocessor also */"
      ],
      [
        985,
        "    if(binary_semaphore_post(enc->semid, 1) != 0)"
      ],
      [
        986,
        "    {"
      ],
      [
        987,
        "        ENC_ERR(\"ewl\", \"sem post failed: %s\\n\", strerror(errno));"
      ],
      [
        988,
        "        ret = EWL_ERROR;"
      ],
      [
        989,
        "    }"
      ],
      [
        990,
        "    EWLNotifyCoresChanged();"
      ],
      [
        991,
        "    EWLCoreUnlock();"
      ],
      [
        992,
        ""
      ],
      [
        993,
        "    PTRACE(\"released pid=%d\\n\", getpid());"
      ],
      [
        994,
        "    return ret;"
      ],
      [
        995,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLDCacheRangeFlush": {
    "fn": "EWLDCacheRangeFlush",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 998,
    "endLine": 1003,
    "sig": "void EWLDCacheRangeFlush(const void *inst, EWLLinearMem_t *m)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "H264CodeFrame.c:H264CodeFrame() [&EWLDCacheRangeFlush callback]",
      "EncJpegCodeFrame.c:EncJpegCodeFrame() [&EWLDCacheRangeFlush callback]",
      "encasiccontroller_v2.c:EncAsicSyncBeforeStart() [&EWLDCacheRangeFlush callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "inst",
        "type": "const void *",
        "val": "live(inst)",
        "note": "C 原生签名形参: const void *inst"
      },
      {
        "name": "m",
        "type": "EWLLinearMem_t *",
        "val": "live(m)",
        "note": "C 原生签名形参: EWLLinearMem_t *m"
      }
    ],
    "lines": [
      [
        998,
        "void EWLDCacheRangeFlush(const void *inst, EWLLinearMem_t *m)"
      ],
      [
        999,
        "{"
      ],
      [
        1000,
        "    if (!m || m->dmabuf_fd <= 0) return;"
      ],
      [
        1001,
        "    DmabufHeapCpuSyncEnd(((const hx280ewl_t *)inst)->allocator,"
      ],
      [
        1002,
        "                         (unsigned int)m->dmabuf_fd, kSyncWrite);"
      ],
      [
        1003,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLDCacheRangeRefresh": {
    "fn": "EWLDCacheRangeRefresh",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 1004,
    "endLine": 1009,
    "sig": "void EWLDCacheRangeRefresh(const void *inst, EWLLinearMem_t *m)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:404 -> ta_venc_get_stream)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:298 -> ta_venc_get_stream)",
      "taco_venc_api.c:taco_venc_get_encoded_stream() [&EWLDCacheRangeRefresh callback]",
      "H264CodeFrame.c:H264CodeFrame() [&EWLDCacheRangeRefresh callback]",
      "encasiccontroller_v2.c:EncAsicSyncAfterDone() [&EWLDCacheRangeRefresh callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "inst",
        "type": "const void *",
        "val": "live(inst)",
        "note": "C 原生签名形参: const void *inst"
      },
      {
        "name": "m",
        "type": "EWLLinearMem_t *",
        "val": "live(m)",
        "note": "C 原生签名形参: EWLLinearMem_t *m"
      }
    ],
    "lines": [
      [
        1004,
        "void EWLDCacheRangeRefresh(const void *inst, EWLLinearMem_t *m)"
      ],
      [
        1005,
        "{"
      ],
      [
        1006,
        "    if (!m || m->dmabuf_fd <= 0) return;"
      ],
      [
        1007,
        "    DmabufHeapCpuSyncStart(((const hx280ewl_t *)inst)->allocator,"
      ],
      [
        1008,
        "                           (unsigned int)m->dmabuf_fd, kSyncRead);"
      ],
      [
        1009,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLmalloc": {
    "fn": "EWLmalloc",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 1026,
    "endLine": 1034,
    "sig": "void *EWLmalloc(uint32_t n)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "ewl_x280_common.c:EWLInit() [&EWLmalloc callback]"
    ],
    "callees": [
      "malloc",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
    "params": [
      {
        "name": "n",
        "type": "uint32_t",
        "val": "live(n)",
        "note": "C 原生签名形参: uint32_t n"
      }
    ],
    "lines": [
      [
        1026,
        "void *EWLmalloc(uint32_t n)"
      ],
      [
        1027,
        "{"
      ],
      [
        1028,
        ""
      ],
      [
        1029,
        "    void *p = malloc((size_t) n);"
      ],
      [
        1030,
        ""
      ],
      [
        1031,
        "    PTRACE(\"malloc size=%d ptr=%p\\n\", n, p);"
      ],
      [
        1032,
        ""
      ],
      [
        1033,
        "    return p;"
      ],
      [
        1034,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLfree": {
    "fn": "EWLfree",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 1045,
    "endLine": 1050,
    "sig": "void EWLfree(void *p)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:415 -> ta_venc_destroy)",
      "H264Init.c:H264Init() [&EWLfree callback]",
      "H264Init.c:H264Shutdown() [&EWLfree callback]",
      "H264Init.c:PpShutdown() [&EWLfree callback]",
      "EncJpegInit.c:JpegInit() [&EWLfree callback]",
      "EncJpegInit.c:JpegShutdown() [&EWLfree callback]",
      "encpreprocess.c:EncPreProcessFree() [&EWLfree callback]",
      "vidstabapi.c:VideoStbRelease() [&EWLfree callback]",
      "ewl_x280_common.c:EWLRelease() [&EWLfree callback]"
    ],
    "callees": [
      "enc_log_ta_level",
      "ta_log_module_printf",
      "free"
    ],
    "params": [
      {
        "name": "p",
        "type": "void *",
        "val": "live(p)",
        "note": "C 原生签名形参: void *p"
      }
    ],
    "lines": [
      [
        1045,
        "void EWLfree(void *p)"
      ],
      [
        1046,
        "{"
      ],
      [
        1047,
        "    PTRACE(\"free ptr=%p\\n\", p);"
      ],
      [
        1048,
        "    if(p != NULL)"
      ],
      [
        1049,
        "        free(p);"
      ],
      [
        1050,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLcalloc": {
    "fn": "EWLcalloc",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 1063,
    "endLine": 1070,
    "sig": "void *EWLcalloc(uint32_t n, uint32_t s)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "H264Init.c:H264Init() [&EWLcalloc callback]",
      "EncJpegInit.c:JpegInit() [&EWLcalloc callback]",
      "encpreprocess.c:EncPreProcessAlloc() [&EWLcalloc callback]",
      "vidstabapi.c:VideoStbInit() [&EWLcalloc callback]"
    ],
    "callees": [
      "calloc",
      "enc_log_ta_level",
      "ta_log_module_printf"
    ],
    "params": [
      {
        "name": "n",
        "type": "uint32_t",
        "val": "live(n)",
        "note": "C 原生签名形参: uint32_t n"
      },
      {
        "name": "s",
        "type": "uint32_t",
        "val": "live(s)",
        "note": "C 原生签名形参: uint32_t s"
      }
    ],
    "lines": [
      [
        1063,
        "void *EWLcalloc(uint32_t n, uint32_t s)"
      ],
      [
        1064,
        "{"
      ],
      [
        1065,
        "    void *p = calloc((size_t) n, (size_t) s);"
      ],
      [
        1066,
        ""
      ],
      [
        1067,
        "    PTRACE(\"calloc size=%d ptr=%p\\n\", n * s, p);"
      ],
      [
        1068,
        ""
      ],
      [
        1069,
        "    return p;"
      ],
      [
        1070,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLmemcpy": {
    "fn": "EWLmemcpy",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 1083,
    "endLine": 1086,
    "sig": "void *EWLmemcpy(void *d, const void *s, uint32_t n)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "JpegEncApi.c:JpegEncSetThumbnail() [&EWLmemcpy callback]",
      "encpreprocess.c:EncAdaptiveROI() [&EWLmemcpy callback]"
    ],
    "callees": [
      "memcpy"
    ],
    "params": [
      {
        "name": "d",
        "type": "void *",
        "val": "live(d)",
        "note": "C 原生签名形参: void *d"
      },
      {
        "name": "s",
        "type": "const void *",
        "val": "live(s)",
        "note": "C 原生签名形参: const void *s"
      },
      {
        "name": "n",
        "type": "uint32_t",
        "val": "live(n)",
        "note": "C 原生签名形参: uint32_t n"
      }
    ],
    "lines": [
      [
        1083,
        "void *EWLmemcpy(void *d, const void *s, uint32_t n)"
      ],
      [
        1084,
        "{"
      ],
      [
        1085,
        "    return memcpy(d, s, (size_t) n);"
      ],
      [
        1086,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLmemset": {
    "fn": "EWLmemset",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 1099,
    "endLine": 1102,
    "sig": "void *EWLmemset(void *d, int32_t c, uint32_t n)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "H264PictureBuffer.c:H264PictureBufferAlloc() [&EWLmemset callback]",
      "H264PictureBuffer.c:H264PictureBufferFree() [&EWLmemset callback]",
      "H264RateControl.c:H264InitRc() [&EWLmemset callback]",
      "encpreprocess.c:EncAdaptiveROI() [&EWLmemset callback]",
      "encasiccontroller_v2.c:EncAsicMemAlloc_V2() [&EWLmemset callback]",
      "encasiccontroller_v2.c:EncAsicMemAlloc_V3() [&EWLmemset callback]",
      "encasiccontroller.c:EncAsicFrameStart() [&EWLmemset callback]",
      "vidstabinternal.c:VSInitAsicCtrl() [&EWLmemset callback]"
    ],
    "callees": [
      "memset"
    ],
    "params": [
      {
        "name": "d",
        "type": "void *",
        "val": "live(d)",
        "note": "C 原生签名形参: void *d"
      },
      {
        "name": "c",
        "type": "int32_t",
        "val": "live(c)",
        "note": "C 原生签名形参: int32_t c"
      },
      {
        "name": "n",
        "type": "uint32_t",
        "val": "live(n)",
        "note": "C 原生签名形参: uint32_t n"
      }
    ],
    "lines": [
      [
        1099,
        "void *EWLmemset(void *d, int32_t c, uint32_t n)"
      ],
      [
        1100,
        "{"
      ],
      [
        1101,
        "    return memset(d, (int) c, (size_t) n);"
      ],
      [
        1102,
        "}"
      ]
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
    }
  },
  "ewl_x280_common_c:EWLmemcmp": {
    "fn": "EWLmemcmp",
    "file": "linux_reference/ewl/ewl_x280_common.c",
    "isKernel": false,
    "line": 1115,
    "endLine": 1118,
    "sig": "int EWLmemcmp(const void *s1, const void *s2, uint32_t n)",
    "originKind": "standalone",
    "callers": [],
    "callees": [
      "memcmp"
    ],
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
    ],
    "lines": [
      [
        1115,
        "int EWLmemcmp(const void *s1, const void *s2, uint32_t n)"
      ],
      [
        1116,
        "{"
      ],
      [
        1117,
        "    return memcmp(s1, s2, (size_t) n);"
      ],
      [
        1118,
        "}"
      ]
    ],
    "origin": {
      "kind": "standalone",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "∅ 无上层调用\n(0 AST callers)",
      "summary": "全仓 Clang AST 与跨项目扫描检出 0 个上层调用方 (standalone)",
      "triggerSteps": [],
      "libs": [],
      "targetLabel": "0 上层调用方"
    }
  },
  "ewl_x280_irq_c:EWLGetIrqSignal": {
    "fn": "EWLGetIrqSignal",
    "file": "linux_reference/ewl/ewl_x280_irq.c",
    "isKernel": false,
    "line": 78,
    "endLine": 83,
    "sig": "int EWLGetIrqSignal(int core_id)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "ewl_x280_common.c:EWLEnableHW() [&EWLGetIrqSignal callback]",
      "ewl_x280_irq.c:HandleSIGIO() [&EWLGetIrqSignal callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "core_id",
        "type": "int",
        "val": "live(core_id)",
        "note": "C 原生签名形参: int core_id"
      }
    ],
    "lines": [
      [
        78,
        "int EWLGetIrqSignal(int core_id)"
      ],
      [
        79,
        "{"
      ],
      [
        80,
        "    if (core_id < 0 || core_id >= EWL_IRQ_MAX_CORES)"
      ],
      [
        81,
        "        return -1;"
      ],
      [
        82,
        "    return g_irq_signal[core_id];"
      ],
      [
        83,
        "}"
      ]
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
    }
  },
  "ewl_x280_irq_c:ewl_irq_table_init": {
    "fn": "ewl_irq_table_init",
    "file": "linux_reference/ewl/ewl_x280_irq.c",
    "isKernel": false,
    "line": 93,
    "endLine": 112,
    "sig": "__attribute__((constructor)) static void ewl_irq_table_init(void)",
    "originKind": "internal_only",
    "callers": [
      "__attribute__((constructor)) ELF .init_array (L93)"
    ],
    "callees": [
      "__libc_current_sigrtmax",
      "__libc_current_sigrtmin",
      "sigaction"
    ],
    "params": [
      {
        "name": "ewl_irq_table_init(void",
        "type": "(constructor)) static void",
        "val": "live(ewl_irq_table_init(void)",
        "note": "C 原生签名形参: (constructor)) static void ewl_irq_table_init(void"
      }
    ],
    "lines": [
      [
        93,
        "__attribute__((constructor))"
      ],
      [
        94,
        "static void ewl_irq_table_init(void)"
      ],
      [
        95,
        "{"
      ],
      [
        96,
        "    int i, sig, n = 0;"
      ],
      [
        97,
        "    struct sigaction old;"
      ],
      [
        98,
        ""
      ],
      [
        99,
        "    for (i = 0; i < EWL_IRQ_TABLE_SIZE; i++)"
      ],
      [
        100,
        "    {"
      ],
      [
        101,
        "        __atomic_store_n(&g_irq_table[i].fd,   EWL_IRQ_SLOT_EMPTY, __ATOMIC_RELAXED);"
      ],
      [
        102,
        "        __atomic_store_n(&g_irq_table[i].evfd, -1,                 __ATOMIC_RELAXED);"
      ],
      [
        103,
        "    }"
      ],
      [
        104,
        ""
      ],
      [
        105,
        "    /* probe unused real-time signals (constructor runs before main, no races) */"
      ],
      [
        106,
        "    for (sig = SIGRTMAX; sig > SIGRTMIN && n < EWL_IRQ_MAX_CORES; sig--) {"
      ],
      [
        107,
        "        if (sigaction(sig, NULL, &old) == 0 && old.sa_handler == SIG_DFL)"
      ],
      [
        108,
        "            g_irq_signal[n++] = sig;"
      ],
      [
        109,
        "    }"
      ],
      [
        110,
        "    for (; n < EWL_IRQ_MAX_CORES; n++)"
      ],
      [
        111,
        "        g_irq_signal[n] = -1;"
      ],
      [
        112,
        "}"
      ]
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
    }
  },
  "ewl_x280_irq_c:EWLRegisterIrqFd": {
    "fn": "EWLRegisterIrqFd",
    "file": "linux_reference/ewl/ewl_x280_irq.c",
    "isKernel": false,
    "line": 117,
    "endLine": 154,
    "sig": "int EWLRegisterIrqFd(int fd, int evfd)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "ewl_x280_common.c:ewl_open_core() [&EWLRegisterIrqFd callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "fd",
        "type": "int",
        "val": "live(fd)",
        "note": "C 原生签名形参: int fd"
      },
      {
        "name": "evfd",
        "type": "int",
        "val": "live(evfd)",
        "note": "C 原生签名形参: int evfd"
      }
    ],
    "lines": [
      [
        117,
        "int EWLRegisterIrqFd(int fd, int evfd)"
      ],
      [
        118,
        "{"
      ],
      [
        119,
        "    int i;"
      ],
      [
        120,
        ""
      ],
      [
        121,
        "    if (fd < 0 || evfd < 0)"
      ],
      [
        122,
        "        return -1;"
      ],
      [
        123,
        ""
      ],
      [
        124,
        "    /* Idempotency: if this fd is already in the table (e.g. fd-number reused"
      ],
      [
        125,
        "     * after a recent close, or a bug), update the evfd in place. */"
      ],
      [
        126,
        "    for (i = 0; i < EWL_IRQ_TABLE_SIZE; i++)"
      ],
      [
        127,
        "    {"
      ],
      [
        128,
        "        int cur = __atomic_load_n(&g_irq_table[i].fd, __ATOMIC_ACQUIRE);"
      ],
      [
        129,
        "        if (cur == fd)"
      ],
      [
        130,
        "        {"
      ],
      [
        131,
        "            __atomic_store_n(&g_irq_table[i].evfd, evfd, __ATOMIC_RELEASE);"
      ],
      [
        132,
        "            return 0;"
      ],
      [
        133,
        "        }"
      ],
      [
        134,
        "    }"
      ],
      [
        135,
        ""
      ],
      [
        136,
        "    /* Claim a free slot: EMPTY -> BUSY (handlers see BUSY as \"skip\"),"
      ],
      [
        137,
        "     * write evfd, then publish the real fd with release ordering so any"
      ],
      [
        138,
        "     * concurrent acquire-load on fd is paired with a fresh evfd. */"
      ],
      [
        139,
        "    for (i = 0; i < EWL_IRQ_TABLE_SIZE; i++)"
      ],
      [
        140,
        "    {"
      ],
      [
        141,
        "        int expected = EWL_IRQ_SLOT_EMPTY;"
      ],
      [
        142,
        "        if (__atomic_compare_exchange_n(&g_irq_table[i].fd, &expected,"
      ],
      [
        143,
        "                                        EWL_IRQ_SLOT_BUSY,"
      ],
      [
        144,
        "                                        0,"
      ],
      [
        145,
        "                                        __ATOMIC_ACQUIRE,"
      ],
      [
        146,
        "                                        __ATOMIC_RELAXED))"
      ],
      [
        147,
        "        {"
      ],
      [
        148,
        "            __atomic_store_n(&g_irq_table[i].evfd, evfd, __ATOMIC_RELAXED);"
      ],
      [
        149,
        "            __atomic_store_n(&g_irq_table[i].fd,   fd,   __ATOMIC_RELEASE);"
      ],
      [
        150,
        "            return 0;"
      ],
      [
        151,
        "        }"
      ],
      [
        152,
        "    }"
      ],
      [
        153,
        "    return -1;"
      ],
      [
        154,
        "}"
      ]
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
    }
  },
  "ewl_x280_irq_c:EWLUnregisterIrqFd": {
    "fn": "EWLUnregisterIrqFd",
    "file": "linux_reference/ewl/ewl_x280_irq.c",
    "isKernel": false,
    "line": 157,
    "endLine": 175,
    "sig": "void EWLUnregisterIrqFd(int fd)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:75 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:232 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:527 -> ta_venc_destroy)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:415 -> ta_venc_destroy)",
      "ewl_x280_common.c:EWLRelease() [&EWLUnregisterIrqFd callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "fd",
        "type": "int",
        "val": "live(fd)",
        "note": "C 原生签名形参: int fd"
      }
    ],
    "lines": [
      [
        157,
        "void EWLUnregisterIrqFd(int fd)"
      ],
      [
        158,
        "{"
      ],
      [
        159,
        "    int i;"
      ],
      [
        160,
        "    if (fd < 0)"
      ],
      [
        161,
        "        return;"
      ],
      [
        162,
        "    for (i = 0; i < EWL_IRQ_TABLE_SIZE; i++)"
      ],
      [
        163,
        "    {"
      ],
      [
        164,
        "        int cur = __atomic_load_n(&g_irq_table[i].fd, __ATOMIC_RELAXED);"
      ],
      [
        165,
        "        if (cur == fd)"
      ],
      [
        166,
        "        {"
      ],
      [
        167,
        "            /* Set fd back to EMPTY first so any racing handler stops"
      ],
      [
        168,
        "             * matching this slot. evfd may be left stale until next claim;"
      ],
      [
        169,
        "             * a handler observing EMPTY won't read evfd anyway. */"
      ],
      [
        170,
        "            __atomic_store_n(&g_irq_table[i].fd, EWL_IRQ_SLOT_EMPTY,"
      ],
      [
        171,
        "                             __ATOMIC_RELEASE);"
      ],
      [
        172,
        "            return;"
      ],
      [
        173,
        "        }"
      ],
      [
        174,
        "    }"
      ],
      [
        175,
        "}"
      ]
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
    }
  },
  "ewl_x280_irq_c:ewl_lookup_evfd_by_fd": {
    "fn": "ewl_lookup_evfd_by_fd",
    "file": "linux_reference/ewl/ewl_x280_irq.c",
    "isKernel": false,
    "line": 183,
    "endLine": 193,
    "sig": "static int ewl_lookup_evfd_by_fd(int fd)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "ewl_x280_irq.c:sig_handler_irq() [&ewl_lookup_evfd_by_fd callback]"
    ],
    "callees": [],
    "params": [
      {
        "name": "fd",
        "type": "int",
        "val": "live(fd)",
        "note": "C 原生签名形参: int fd"
      }
    ],
    "lines": [
      [
        183,
        "static int ewl_lookup_evfd_by_fd(int fd)"
      ],
      [
        184,
        "{"
      ],
      [
        185,
        "    int i;"
      ],
      [
        186,
        "    for (i = 0; i < EWL_IRQ_TABLE_SIZE; i++)"
      ],
      [
        187,
        "    {"
      ],
      [
        188,
        "        int cur = __atomic_load_n(&g_irq_table[i].fd, __ATOMIC_ACQUIRE);"
      ],
      [
        189,
        "        if (cur == fd)"
      ],
      [
        190,
        "            return __atomic_load_n(&g_irq_table[i].evfd, __ATOMIC_RELAXED);"
      ],
      [
        191,
        "    }"
      ],
      [
        192,
        "    return -1;"
      ],
      [
        193,
        "}"
      ]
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
    }
  },
  "ewl_x280_irq_c:sig_handler_irq": {
    "fn": "sig_handler_irq",
    "file": "linux_reference/ewl/ewl_x280_irq.c",
    "isKernel": false,
    "line": 195,
    "endLine": 215,
    "sig": "static void sig_handler_irq(int sig, siginfo_t *info, void *ucontext)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "ewl_x280_irq.c:HandleSIGIO() [&sig_handler_irq callback]"
    ],
    "callees": [
      "ewl_lookup_evfd_by_fd",
      "write"
    ],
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
    ],
    "lines": [
      [
        195,
        "static void sig_handler_irq(int sig, siginfo_t *info, void *ucontext)"
      ],
      [
        196,
        "{"
      ],
      [
        197,
        "    int evfd;"
      ],
      [
        198,
        "    uint64_t one = 1;"
      ],
      [
        199,
        "    ssize_t r;"
      ],
      [
        200,
        ""
      ],
      [
        201,
        "    (void)sig;"
      ],
      [
        202,
        "    (void)ucontext;"
      ],
      [
        203,
        ""
      ],
      [
        204,
        "    if (info == NULL || info->si_fd < 0)"
      ],
      [
        205,
        "        return;"
      ],
      [
        206,
        ""
      ],
      [
        207,
        "    evfd = ewl_lookup_evfd_by_fd(info->si_fd);"
      ],
      [
        208,
        "    if (evfd < 0)"
      ],
      [
        209,
        "        return;"
      ],
      [
        210,
        ""
      ],
      [
        211,
        "    r = write(evfd, &one, sizeof(one));"
      ],
      [
        212,
        "    (void)r;"
      ],
      [
        213,
        ""
      ],
      [
        214,
        "    sig_delivered = 1;"
      ],
      [
        215,
        "}"
      ]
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
    }
  },
  "ewl_x280_irq_c:HandleSIGIO": {
    "fn": "HandleSIGIO",
    "file": "linux_reference/ewl/ewl_x280_irq.c",
    "isKernel": false,
    "line": 218,
    "endLine": 246,
    "sig": "void HandleSIGIO(hx280ewl_t * enc)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:62 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:212 -> ta_venc_create)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:119 -> ta_venc_create)",
      "ewl_x280_common.c:EWLInit() [&HandleSIGIO callback]"
    ],
    "callees": [
      "EWLGetIrqSignal",
      "sig_handler_irq",
      "memset",
      "enc_log_ta_level",
      "ta_log_module_printf",
      "sigaction"
    ],
    "params": [
      {
        "name": "enc",
        "type": "hx280ewl_t *",
        "val": "core0|core1,sem",
        "note": "用户态 MMIO/Sem/eventfd 句柄",
        "structId": "hx280ewl_t"
      }
    ],
    "lines": [
      [
        218,
        "void HandleSIGIO(hx280ewl_t * enc)"
      ],
      [
        219,
        "{"
      ],
      [
        220,
        "#ifndef ENC_DEMO"
      ],
      [
        221,
        "    struct sigaction sa;"
      ],
      [
        222,
        "    int c;"
      ],
      [
        223,
        ""
      ],
      [
        224,
        "    memset(&sa, 0, sizeof(sa));"
      ],
      [
        225,
        "    sa.sa_sigaction = sig_handler_irq;"
      ],
      [
        226,
        "    sa.sa_flags = SA_RESTART | SA_SIGINFO;"
      ],
      [
        227,
        ""
      ],
      [
        228,
        "    /* Register the same handler on every core's RT signal so steal can"
      ],
      [
        229,
        "     * switch /dev/hx280N and still receive that core's IRQ. */"
      ],
      [
        230,
        "    for (c = 0; c < enc->ncores; c++)"
      ],
      [
        231,
        "    {"
      ],
      [
        232,
        "        int sig_num = EWLGetIrqSignal(c);"
      ],
      [
        233,
        "        if (sig_num < 0) {"
      ],
      [
        234,
        "            ENC_ERR(\"ewl\", \"no irq signal, core=%d\\n\", c);"
      ],
      [
        235,
        "            continue;"
      ],
      [
        236,
        "        }"
      ],
      [
        237,
        "        sigaction(sig_num, &sa, NULL);"
      ],
      [
        238,
        "        PTRACE(\"irq register sig=%d core=%d\\n\", sig_num, c);"
      ],
      [
        239,
        "    }"
      ],
      [
        240,
        "#endif"
      ],
      [
        241,
        ""
      ],
      [
        242,
        "    /* EWLInit might be called in a separate thread. We want the encoding"
      ],
      [
        243,
        "     * thread to receive SIGIO, so F_SETOWN registration happens lazily"
      ],
      [
        244,
        "     * in EWLEnableHW from the encoding-thread context. */"
      ],
      [
        245,
        "    enc->sigio_needed = 1;"
      ],
      [
        246,
        "}"
      ]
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
    }
  },
  "ewl_x280_irq_c:ewl_drain_eventfd": {
    "fn": "ewl_drain_eventfd",
    "file": "linux_reference/ewl/ewl_x280_irq.c",
    "isKernel": false,
    "line": 248,
    "endLine": 256,
    "sig": "static void ewl_drain_eventfd(int evfd)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "ewl_x280_irq.c:ewl_finish_lock_core() [&ewl_drain_eventfd callback]"
    ],
    "callees": [
      "read"
    ],
    "params": [
      {
        "name": "evfd",
        "type": "int",
        "val": "live(evfd)",
        "note": "C 原生签名形参: int evfd"
      }
    ],
    "lines": [
      [
        248,
        "static void ewl_drain_eventfd(int evfd)"
      ],
      [
        249,
        "{"
      ],
      [
        250,
        "    uint64_t cnt;"
      ],
      [
        251,
        ""
      ],
      [
        252,
        "    if (evfd < 0)"
      ],
      [
        253,
        "        return;"
      ],
      [
        254,
        "    while (read(evfd, &cnt, sizeof(cnt)) == (ssize_t)sizeof(cnt))"
      ],
      [
        255,
        "        ;"
      ],
      [
        256,
        "}"
      ]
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
    }
  },
  "ewl_x280_irq_c:ewl_try_core": {
    "fn": "ewl_try_core",
    "file": "linux_reference/ewl/ewl_x280_irq.c",
    "isKernel": false,
    "line": 259,
    "endLine": 266,
    "sig": "static int ewl_try_core(hx280ewl_t *enc, int core)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "ewl_x280_irq.c:EWLReserveHw() [&ewl_try_core callback]"
    ],
    "callees": [
      "binary_semaphore_pair_trywait",
      "__errno_location"
    ],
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
        "type": "int",
        "val": "live(core)",
        "note": "C 原生签名形参: int core"
      }
    ],
    "lines": [
      [
        259,
        "static int ewl_try_core(hx280ewl_t *enc, int core)"
      ],
      [
        260,
        "{"
      ],
      [
        261,
        "    if (enc->semids[core] < 0)"
      ],
      [
        262,
        "        return -1;"
      ],
      [
        263,
        "    if (binary_semaphore_pair_trywait(enc->semids[core]) == 0)"
      ],
      [
        264,
        "        return 1;"
      ],
      [
        265,
        "    return errno == EAGAIN ? 0 : -1;"
      ],
      [
        266,
        "}"
      ]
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
    }
  },
  "ewl_x280_irq_c:ewl_finish_lock_core": {
    "fn": "ewl_finish_lock_core",
    "file": "linux_reference/ewl/ewl_x280_irq.c",
    "isKernel": false,
    "line": 268,
    "endLine": 283,
    "sig": "static int ewl_finish_lock_core(hx280ewl_t *enc, int core)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "ewl_x280_irq.c:EWLReserveHw() [&ewl_finish_lock_core callback]"
    ],
    "callees": [
      "EWLBindCore",
      "binary_semaphore_post",
      "ewl_drain_eventfd",
      "EWLWriteReg",
      "ioctl"
    ],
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
        "type": "int",
        "val": "live(core)",
        "note": "C 原生签名形参: int core"
      }
    ],
    "lines": [
      [
        268,
        "static int ewl_finish_lock_core(hx280ewl_t *enc, int core)"
      ],
      [
        269,
        "{"
      ],
      [
        270,
        "    int semid = enc->semids[core];"
      ],
      [
        271,
        "    EWLBindCore(enc, core);"
      ],
      [
        272,
        "    /* The high address register belongs to the selected ASIC, not the instance."
      ],
      [
        273,
        "     * Reapply it under both HW locks after migration or another instance's job. */"
      ],
      [
        274,
        "    if (enc->phy_high_addr != UINT32_MAX &&"
      ],
      [
        275,
        "        ioctl(enc->fd_enc, HX280ENC_IOCSETPHYHIGH, &enc->phy_high_addr) != 0) {"
      ],
      [
        276,
        "        binary_semaphore_post(semid, 1);"
      ],
      [
        277,
        "        binary_semaphore_post(semid, 0);"
      ],
      [
        278,
        "        return -1;"
      ],
      [
        279,
        "    }"
      ],
      [
        280,
        "    ewl_drain_eventfd(enc->irq_eventfd);"
      ],
      [
        281,
        "    EWLWriteReg(enc, 0x38, 0);"
      ],
      [
        282,
        "    return 0;"
      ],
      [
        283,
        "}"
      ]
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
    }
  },
  "ewl_x280_irq_c:EWLReserveHw": {
    "fn": "EWLReserveHw",
    "file": "linux_reference/ewl/ewl_x280_irq.c",
    "isKernel": false,
    "line": 291,
    "endLine": 362,
    "sig": "int32_t EWLReserveHw(const void *inst)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "H264EncApi.c:H264EncStrmEncode() [&EWLReserveHw callback]",
      "JpegEncApi.c:JpegEncEncode() [&EWLReserveHw callback]",
      "vidstabapi.c:VideoStbStabilize() [&EWLReserveHw callback]"
    ],
    "callees": [
      "EWLCoreLock",
      "ewl_try_core",
      "EWLCoreUnlock",
      "ewl_finish_lock_core",
      "EWLCoreTimedWait",
      "__assert_fail",
      "enc_log_ta_level",
      "getpid",
      "ta_log_module_printf",
      "__errno_location",
      "strerror",
      "sigemptyset",
      "sigaddset",
      "pthread_sigmask"
    ],
    "params": [
      {
        "name": "inst",
        "type": "const void *",
        "val": "live(inst)",
        "note": "C 原生签名形参: const void *inst"
      }
    ],
    "lines": [
      [
        291,
        "int32_t EWLReserveHw(const void *inst)"
      ],
      [
        292,
        "{"
      ],
      [
        293,
        "    hx280ewl_t *enc = (hx280ewl_t *) inst;"
      ],
      [
        294,
        "    int preferred;"
      ],
      [
        295,
        "    int c;"
      ],
      [
        296,
        "    int got;"
      ],
      [
        297,
        ""
      ],
      [
        298,
        "    assert(enc != NULL);"
      ],
      [
        299,
        ""
      ],
      [
        300,
        "    PTRACE(\"reserve pid=%d\\n\", getpid());"
      ],
      [
        301,
        ""
      ],
      [
        302,
        "    if(inst == NULL)"
      ],
      [
        303,
        "        return EWL_ERROR;"
      ],
      [
        304,
        ""
      ],
      [
        305,
        "    preferred = enc->preferred_core;"
      ],
      [
        306,
        "    if (preferred < 0 || preferred >= enc->ncores)"
      ],
      [
        307,
        "        preferred = 0;"
      ],
      [
        308,
        ""
      ],
      [
        309,
        "    if (enc->ncores <= 0)"
      ],
      [
        310,
        "        return EWL_ERROR;"
      ],
      [
        311,
        "    EWLCoreLock();"
      ],
      [
        312,
        "    for (;;) {"
      ],
      [
        313,
        "        got = -1;"
      ],
      [
        314,
        "        for (c = 0; c < enc->ncores; ++c) {"
      ],
      [
        315,
        "            int core = (preferred + c) % enc->ncores;"
      ],
      [
        316,
        "            int result = ewl_try_core(enc, core);"
      ],
      [
        317,
        "            if (result < 0) {"
      ],
      [
        318,
        "                ENC_ERR(\"ewl\", \"core lock failed: %s\\n\", strerror(errno));"
      ],
      [
        319,
        "                EWLCoreUnlock();"
      ],
      [
        320,
        "                return EWL_ERROR;"
      ],
      [
        321,
        "            }"
      ],
      [
        322,
        "            if (result > 0) {"
      ],
      [
        323,
        "                got = core;"
      ],
      [
        324,
        "                break;"
      ],
      [
        325,
        "            }"
      ],
      [
        326,
        "        }"
      ],
      [
        327,
        "        if (got >= 0) {"
      ],
      [
        328,
        "            EWLCoreUnlock();"
      ],
      [
        329,
        "            int result = ewl_finish_lock_core(enc, got);"
      ],
      [
        330,
        "            if (result == 0)"
      ],
      [
        331,
        "                goto reserved;"
      ],
      [
        332,
        "            if (result < 0)"
      ],
      [
        333,
        "                return EWL_ERROR;"
      ],
      [
        334,
        "            EWLCoreLock();"
      ],
      [
        335,
        "        }"
      ],
      [
        336,
        "        int wait_ret = EWLCoreTimedWait();"
      ],
      [
        337,
        "        /* Timeout is the normal cross-process resource polling interval. */"
      ],
      [
        338,
        "        if (wait_ret != 0 && wait_ret != ETIMEDOUT) {"
      ],
      [
        339,
        "            ENC_ERR(\"ewl\", \"core wait failed: %s\\n\", strerror(wait_ret));"
      ],
      [
        340,
        "            EWLCoreUnlock();"
      ],
      [
        341,
        "            return EWL_ERROR;"
      ],
      [
        342,
        "        }"
      ],
      [
        343,
        "    }"
      ],
      [
        344,
        ""
      ],
      [
        345,
        "reserved:"
      ],
      [
        346,
        "#ifndef ENC_DEMO"
      ],
      [
        347,
        "    {"
      ],
      [
        348,
        "        sigset_t set;"
      ],
      [
        349,
        ""
      ],
      [
        350,
        "        sigemptyset(&set);"
      ],
      [
        351,
        "        sigaddset(&set, SIGIO);"
      ],
      [
        352,
        ""
      ],
      [
        353,
        "        pthread_sigmask(SIG_BLOCK, &set, NULL);"
      ],
      [
        354,
        "        sig_delivered = 0;"
      ],
      [
        355,
        "        pthread_sigmask(SIG_UNBLOCK, &set, NULL);"
      ],
      [
        356,
        "    }"
      ],
      [
        357,
        "#endif"
      ],
      [
        358,
        ""
      ],
      [
        359,
        "    PTRACE(\"reserved pid=%d core=%u\\n\", getpid(), enc->core_id);"
      ],
      [
        360,
        ""
      ],
      [
        361,
        "    return EWL_OK;"
      ],
      [
        362,
        "}"
      ]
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
    }
  },
  "ewl_x280_irq_c:EWLWaitHwRdy": {
    "fn": "EWLWaitHwRdy",
    "file": "linux_reference/ewl/ewl_x280_irq.c",
    "isKernel": false,
    "line": 371,
    "endLine": 516,
    "sig": "int32_t EWLWaitHwRdy(const void *inst, uint32_t *slicesReady)",
    "originKind": "userspace_sdk_chain",
    "callers": [
      "libmm/tacocv (libmm/tacocv/src/ta_cv_jpeg_enc.c:172 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_enc.c:352 -> ta_venc_encode)",
      "taco-ffmpeg (taco-ffmpeg/libavcodec/tamediacodec_jpegenc.c:245 -> ta_venc_encode)",
      "H264CodeFrame.c:H264CodeFrame() [&EWLWaitHwRdy callback]",
      "EncJpegCodeFrame.c:EncJpegCodeFrame() [&EWLWaitHwRdy callback]",
      "vidstabinternal.c:VSWaitAsicReady() [&EWLWaitHwRdy callback]"
    ],
    "callees": [
      "enc_log_ta_level",
      "ta_log_module_printf",
      "clock_gettime"
    ],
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
    ],
    "lines": [
      [
        371,
        "int32_t EWLWaitHwRdy(const void *inst, uint32_t *slicesReady)"
      ],
      [
        372,
        "{"
      ],
      [
        373,
        "    hx280ewl_t *enc = (hx280ewl_t *) inst;"
      ],
      [
        374,
        "    uint32_t prevSlicesReady = 0;"
      ],
      [
        375,
        ""
      ],
      [
        376,
        "    PTRACE(\"wait start\\n\");"
      ],
      [
        377,
        ""
      ],
      [
        378,
        "    /* Check invalid parameters */"
      ],
      [
        379,
        "    if(enc == NULL)"
      ],
      [
        380,
        "    {"
      ],
      [
        381,
        "        ENC_ERR(\"ewl\", \"wait hw: null instance\\n\");"
      ],
      [
        382,
        "        return EWL_HW_WAIT_ERROR;"
      ],
      [
        383,
        "    }"
      ],
      [
        384,
        ""
      ],
      [
        385,
        "    /* GO write verification failed in EWLEnableHW: the engine was already"
      ],
      [
        386,
        "     * aborted, no valid interrupt will arrive. Fail fast. */"
      ],
      [
        387,
        "    if(enc->go_write_err)"
      ],
      [
        388,
        "    {"
      ],
      [
        389,
        "        enc->go_write_err = 0;"
      ],
      [
        390,
        "        enc->asic_status = ASIC_STATUS_ERROR;"
      ],
      [
        391,
        "        ENC_ERR(\"ewl\", \"go launch corrupt\\n\");"
      ],
      [
        392,
        "        return EWL_HW_WAIT_ERROR;"
      ],
      [
        393,
        "    }"
      ],
      [
        394,
        ""
      ],
      [
        395,
        "#ifdef EWL_NO_HW_TIMEOUT"
      ],
      [
        396,
        "    {"
      ],
      [
        397,
        "#ifndef ENC_DEMO"
      ],
      [
        398,
        "        if (slicesReady)"
      ],
      [
        399,
        "        {"
      ],
      [
        400,
        "            /* Slice-ready path stays polling-based: the frame-complete IRQ"
      ],
      [
        401,
        "             * sets sig_delivered as a fast-exit hint; the slice counter is"
      ],
      [
        402,
        "             * read directly from regs since the kernel does not raise an IRQ"
      ],
      [
        403,
        "             * on per-slice completion. */"
      ],
      [
        404,
        "            prevSlicesReady = *slicesReady;"
      ],
      [
        405,
        "            *slicesReady = (enc->pRegBase[21] >> 16) & 0xFF;"
      ],
      [
        406,
        ""
      ],
      [
        407,
        "            while (!sig_delivered && *slicesReady <= prevSlicesReady)"
      ],
      [
        408,
        "            {"
      ],
      [
        409,
        "                *slicesReady = (enc->pRegBase[21] >> 16) & 0xFF;"
      ],
      [
        410,
        "            }"
      ],
      [
        411,
        "            sig_delivered = 0;"
      ],
      [
        412,
        "        }"
      ],
      [
        413,
        "        else"
      ],
      [
        414,
        "        {"
      ],
      [
        415,
        "            /* Frame-complete path: poll() the per-instance eventfd. The"
      ],
      [
        416,
        "             * register is the source of truth; eventfd is just a wakeup,"
      ],
      [
        417,
        "             * its counter accumulates IRQs we couldn't service yet so"
      ],
      [
        418,
        "             * nothing is ever lost. */"
      ],
      [
        419,
        "            struct pollfd pfd;"
      ],
      [
        420,
        "            pfd.fd = enc->irq_eventfd;"
      ],
      [
        421,
        "            pfd.events = POLLIN;"
      ],
      [
        422,
        ""
      ],
      [
        423,
        "            PTRACE(\"wait poll core=%u tid=%ld evfd=%d\\n\","
      ],
      [
        424,
        "                   enc->core_id, syscall(SYS_gettid), enc->irq_eventfd);"
      ],
      [
        425,
        ""
      ],
      [
        426,
        "            while (1)"
      ],
      [
        427,
        "            {"
      ],
      [
        428,
        "                /* Re-check status first: HW may already be done before we"
      ],
      [
        429,
        "                 * even get to poll (e.g. very short jobs, or stale events"
      ],
      [
        430,
        "                 * from a previous cycle). */"
      ],
      [
        431,
        "                enc->asic_status = enc->pRegBase[1];"
      ],
      [
        432,
        "                if (enc->asic_status & ASIC_STATUS_ALL)"
      ],
      [
        433,
        "                    break;"
      ],
      [
        434,
        ""
      ],
      [
        435,
        "                int pr = poll(&pfd, 1, -1);"
      ],
      [
        436,
        "                if (pr < 0)"
      ],
      [
        437,
        "                {"
      ],
      [
        438,
        "                    if (errno == EINTR)"
      ],
      [
        439,
        "                        continue;"
      ],
      [
        440,
        "                    ENC_ERR(\"ewl\", \"wait poll failed: %s\\n\", strerror(errno));"
      ],
      [
        441,
        "                    return EWL_HW_WAIT_ERROR;"
      ],
      [
        442,
        "                }"
      ],
      [
        443,
        ""
      ],
      [
        444,
        "                if (pfd.revents & POLLIN)"
      ],
      [
        445,
        "                {"
      ],
      [
        446,
        "                    uint64_t cnt = 0;"
      ],
      [
        447,
        "                    ssize_t r = read(enc->irq_eventfd, &cnt, sizeof(cnt));"
      ],
      [
        448,
        "                    if (r < 0)"
      ],
      [
        449,
        "                    {"
      ],
      [
        450,
        "                        /* On EFD_NONBLOCK, EAGAIN means the counter was"
      ],
      [
        451,
        "                         * drained by us between poll() and read() — harmless,"
      ],
      [
        452,
        "                         * the next loop iteration will re-check the register."
      ],
      [
        453,
        "                         * Any other read error means wait path failure. */"
      ],
      [
        454,
        "                        if (errno != EAGAIN && errno != EINTR)"
      ],
      [
        455,
        "                        {"
      ],
      [
        456,
        "                            ENC_ERR(\"ewl\", \"wait eventfd read failed: %s\\n\","
      ],
      [
        457,
        "                                   strerror(errno));"
      ],
      [
        458,
        "                            return EWL_HW_WAIT_ERROR;"
      ],
      [
        459,
        "                        }"
      ],
      [
        460,
        "                    }"
      ],
      [
        461,
        "                    PTRACE(\"wait wakeup cnt=%llu\\n\","
      ],
      [
        462,
        "                           (unsigned long long)cnt);"
      ],
      [
        463,
        "                }"
      ],
      [
        464,
        "                else if (pfd.revents & (POLLERR | POLLHUP | POLLNVAL))"
      ],
      [
        465,
        "                {"
      ],
      [
        466,
        "                    ENC_ERR(\"ewl\", \"wait poll revents=0x%x\\n\", pfd.revents);"
      ],
      [
        467,
        "                    return EWL_HW_WAIT_ERROR;"
      ],
      [
        468,
        "                }"
      ],
      [
        469,
        "            }"
      ],
      [
        470,
        ""
      ],
      [
        471,
        "            PTRACE(\"wait ready status=0x%08x tid=%ld\\n\","
      ],
      [
        472,
        "                   enc->asic_status, syscall(SYS_gettid));"
      ],
      [
        473,
        "        }"
      ],
      [
        474,
        ""
      ],
      [
        475,
        "#else"
      ],
      [
        476,
        "        {"
      ],
      [
        477,
        "            sigset_t set;"
      ],
      [
        478,
        "            int signo;"
      ],
      [
        479,
        ""
      ],
      [
        480,
        "            sigemptyset(&set);"
      ],
      [
        481,
        "            sigaddset(&set, SIGIO);"
      ],
      [
        482,
        "            sigwait(&set, &signo);"
      ],
      [
        483,
        "        }"
      ],
      [
        484,
        "#endif"
      ],
      [
        485,
        ""
      ],
      [
        486,
        "    }"
      ],
      [
        487,
        ""
      ],
      [
        488,
        "#else"
      ],
      [
        489,
        "#error Timeout not implemented!"
      ],
      [
        490,
        "#endif"
      ],
      [
        491,
        ""
      ],
      [
        492,
        "    //TODO: VENC END, ADD GET TIME"
      ],
      [
        493,
        "    clock_gettime(CLOCK_MONOTONIC, &end);"
      ],
      [
        494,
        ""
      ],
      [
        495,
        "    elapsed_time = (end.tv_sec - start.tv_sec) * 1000000000LL +"
      ],
      [
        496,
        "                  (end.tv_nsec - start.tv_nsec);"
      ],
      [
        497,
        "    enc->asic_status =  enc->pRegBase[1];/* update the buffered asic status */"
      ],
      [
        498,
        ""
      ],
      [
        499,
        "    /* Wait API contract: EWL_OK means HW status register has a valid IRQ"
      ],
      [
        500,
        "     * status bit. Specific HW outcome (frame ready, buffer full, HW error,"
      ],
      [
        501,
        "     * reset, etc.) is still interpreted by upper layers via EncAsicCheckStatus_*."
      ],
      [
        502,
        "     * If no IRQ status bit is present, report wait-path error. */"
      ],
      [
        503,
        "    if (!slicesReady && !(enc->asic_status & ASIC_STATUS_ALL))"
      ],
      [
        504,
        "    {"
      ],
      [
        505,
        "        ENC_ERR(\"ewl\", \"wait invalid status=0x%08x\\n\","
      ],
      [
        506,
        "               enc->asic_status);"
      ],
      [
        507,
        "        return EWL_HW_WAIT_ERROR;"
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
        "    if (slicesReady)"
      ],
      [
        511,
        "        PTRACE(\"wait slices=%d\\n\", *slicesReady);"
      ],
      [
        512,
        "    PTRACE(\"wait status=0x%08x\\n\", enc->asic_status);"
      ],
      [
        513,
        "    PTRACE(\"wait done\\n\");"
      ],
      [
        514,
        ""
      ],
      [
        515,
        "    return EWL_OK;"
      ],
      [
        516,
        "}"
      ]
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
    }
  },
  "hx280enc_c:hx280enc_vm_fault": {
    "fn": "hx280enc_vm_fault",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 151,
    "endLine": 155,
    "sig": "static vm_fault_t hx280enc_vm_fault(struct vm_fault *vmf)",
    "originKind": "kernel_internal",
    "callers": [
      "hx280enc_vm_ops.fault = hx280enc_vm_fault (L174, stub)"
    ],
    "callees": [
      "pr_debug"
    ],
    "params": [
      {
        "name": "vmf",
        "type": "struct vm_fault *",
        "val": "live(vmf)",
        "note": "C 原生签名形参: struct vm_fault *vmf"
      }
    ],
    "lines": [
      [
        151,
        "static vm_fault_t hx280enc_vm_fault(struct vm_fault *vmf)"
      ],
      [
        152,
        "{"
      ],
      [
        153,
        "    PDEBUG(\"vma fault\\n\");"
      ],
      [
        154,
        "    return VM_FAULT_SIGBUS; /* send a SIGBUS */"
      ],
      [
        155,
        "}"
      ]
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
    }
  },
  "hx280enc_c:hx280enc_vm_open": {
    "fn": "hx280enc_vm_open",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 158,
    "endLine": 161,
    "sig": "static void hx280enc_vm_open(struct vm_area_struct *vma)",
    "originKind": "kernel_internal",
    "callers": [
      "hx280enc_vm_ops.open = hx280enc_vm_open (L169, stub)"
    ],
    "callees": [
      "pr_debug"
    ],
    "params": [
      {
        "name": "vma",
        "type": "struct vm_area_struct *",
        "val": "live(vma)",
        "note": "C 原生签名形参: struct vm_area_struct *vma"
      }
    ],
    "lines": [
      [
        158,
        "static void hx280enc_vm_open(struct vm_area_struct *vma)"
      ],
      [
        159,
        "{"
      ],
      [
        160,
        "    PDEBUG(\"vma open\\n\");"
      ],
      [
        161,
        "}"
      ]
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
    }
  },
  "hx280enc_c:hx280enc_vm_close": {
    "fn": "hx280enc_vm_close",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 163,
    "endLine": 166,
    "sig": "static void hx280enc_vm_close(struct vm_area_struct *vma)",
    "originKind": "kernel_internal",
    "callers": [
      "hx280enc_vm_ops.close = hx280enc_vm_close (L170, stub)"
    ],
    "callees": [
      "pr_debug"
    ],
    "params": [
      {
        "name": "vma",
        "type": "struct vm_area_struct *",
        "val": "live(vma)",
        "note": "C 原生签名形参: struct vm_area_struct *vma"
      }
    ],
    "lines": [
      [
        163,
        "static void hx280enc_vm_close(struct vm_area_struct *vma)"
      ],
      [
        164,
        "{"
      ],
      [
        165,
        "    PDEBUG(\"vma close\\n\");"
      ],
      [
        166,
        "}"
      ]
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
    }
  },
  "hx280enc_c:hx280enc_mmap": {
    "fn": "hx280enc_mmap",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 182,
    "endLine": 191,
    "sig": "static int hx280enc_mmap(struct file *filp, struct vm_area_struct *vma)",
    "originKind": "kernel_internal",
    "callers": [
      "hx280enc_fops.mmap = hx280enc_mmap (L290, EWL未直接调用)"
    ],
    "callees": [],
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
    ],
    "lines": [
      [
        182,
        "static int hx280enc_mmap(struct file *filp, struct vm_area_struct *vma)"
      ],
      [
        183,
        "{"
      ],
      [
        184,
        "    int ret = -EINVAL;"
      ],
      [
        185,
        ""
      ],
      [
        186,
        "    ret = -EINVAL;"
      ],
      [
        187,
        ""
      ],
      [
        188,
        "    vma->vm_ops = &hx280enc_vm_ops;"
      ],
      [
        189,
        ""
      ],
      [
        190,
        "    return ret;"
      ],
      [
        191,
        "}"
      ]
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
    }
  },
  "hx280enc_c:hx280enc_ioctl": {
    "fn": "hx280enc_ioctl",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 193,
    "endLine": 248,
    "sig": "static long hx280enc_ioctl(struct file *filp, unsigned int cmd, unsigned long arg)",
    "originKind": "userspace_to_kernel",
    "callers": [
      "linux_reference/ewl/ewl_x280_common.c:132:MapAsicRegisters()",
      "linux_reference/ewl/ewl_x280_common.c:265:EWLReadAsicID()",
      "linux_reference/ewl/ewl_x280_common.c:322:EWLReadAsicConfig()",
      "linux_reference/ewl/ewl_x280_common.c:821:EWLMallocLinear()",
      "linux_reference/ewl/ewl_x280_irq.c:268:ewl_finish_lock_core()"
    ],
    "callees": [
      "pr_debug",
      "access_ok",
      "__put_user",
      "__get_user",
      "clk_set_rate",
      "pr_err",
      "writel"
    ],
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
    ],
    "lines": [
      [
        193,
        "static long hx280enc_ioctl(struct file *filp,"
      ],
      [
        194,
        "                          unsigned int cmd, unsigned long arg)"
      ],
      [
        195,
        "{"
      ],
      [
        196,
        "    int err = 0;"
      ],
      [
        197,
        "    unsigned int phy_high_addr;"
      ],
      [
        198,
        "    hx280enc_t *hx280enc_data = (hx280enc_t *)filp->private_data;"
      ],
      [
        199,
        "    unsigned long freq;"
      ],
      [
        200,
        ""
      ],
      [
        201,
        "    PDEBUG(\"ioctl cmd=0x%08x\\n\", cmd);"
      ],
      [
        202,
        "    /*"
      ],
      [
        203,
        "     * extract the type and number bitfields, and don't encode"
      ],
      [
        204,
        "     * wrong cmds: return ENOTTY (inappropriate ioctl) before access_ok()"
      ],
      [
        205,
        "     */"
      ],
      [
        206,
        "    if(_IOC_TYPE(cmd) != HX280ENC_IOC_MAGIC)"
      ],
      [
        207,
        "        return -ENOTTY;"
      ],
      [
        208,
        "    if(_IOC_NR(cmd) > HX280ENC_IOC_MAXNR)"
      ],
      [
        209,
        "        return -ENOTTY;"
      ],
      [
        210,
        ""
      ],
      [
        211,
        "    /*"
      ],
      [
        212,
        "     * the direction is a bitmask, and VERIFY_WRITE catches R/W"
      ],
      [
        213,
        "     * transfers. `Type' is user-oriented, while"
      ],
      [
        214,
        "     * access_ok is kernel-oriented, so the concept of \"read\" and"
      ],
      [
        215,
        "     * \"write\" is reversed"
      ],
      [
        216,
        "     */"
      ],
      [
        217,
        "    if(_IOC_DIR(cmd) & _IOC_READ)"
      ],
      [
        218,
        "        err = !access_ok((void *) arg, _IOC_SIZE(cmd));"
      ],
      [
        219,
        "    else if(_IOC_DIR(cmd) & _IOC_WRITE)"
      ],
      [
        220,
        "        err = !access_ok((void *) arg, _IOC_SIZE(cmd));"
      ],
      [
        221,
        "    if(err)"
      ],
      [
        222,
        "        return -EFAULT;"
      ],
      [
        223,
        ""
      ],
      [
        224,
        "    switch (cmd)"
      ],
      [
        225,
        "    {"
      ],
      [
        226,
        "    case HX280ENC_IOCGHWOFFSET:"
      ],
      [
        227,
        "        __put_user(hx280enc_data->iobaseaddr, (unsigned long *) arg);"
      ],
      [
        228,
        "        break;"
      ],
      [
        229,
        ""
      ],
      [
        230,
        "    case HX280ENC_IOCGHWIOSIZE:"
      ],
      [
        231,
        "        __put_user(hx280enc_data->iosize, (unsigned int *) arg);"
      ],
      [
        232,
        "        break;"
      ],
      [
        233,
        ""
      ],
      [
        234,
        "    case HX280ENC_IOCSETCLK:"
      ],
      [
        235,
        "        __get_user(freq, (unsigned long *)arg);"
      ],
      [
        236,
        "        if (clk_set_rate(hx280enc_data->bus_clk, freq)) {"
      ],
      [
        237,
        "            pr_err(\"failed to set clock\\n\");"
      ],
      [
        238,
        "            return -ENODEV;"
      ],
      [
        239,
        "        }"
      ],
      [
        240,
        "        break;"
      ],
      [
        241,
        ""
      ],
      [
        242,
        "    case HX280ENC_IOCSETPHYHIGH:"
      ],
      [
        243,
        "        __get_user(phy_high_addr, (unsigned int *) arg);"
      ],
      [
        244,
        "        writel(HIGH_ADD_VALUE(phy_high_addr), hx280enc_data->sysreg + ENC_SYS_REG_HIGH_ADDR);"
      ],
      [
        245,
        "        break;"
      ],
      [
        246,
        "    }"
      ],
      [
        247,
        "    return 0;"
      ],
      [
        248,
        "}"
      ]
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
    }
  },
  "hx280enc_c:hx280enc_open": {
    "fn": "hx280enc_open",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 250,
    "endLine": 262,
    "sig": "static int hx280enc_open(struct inode *inode, struct file *filp)",
    "originKind": "userspace_to_kernel",
    "callers": [
      "linux_reference/ewl/ewl_x280_common.c:213:ewl_open_core()",
      "linux_reference/ewl/ewl_x280_common.c:265:EWLReadAsicID()",
      "linux_reference/ewl/ewl_x280_common.c:322:EWLReadAsicConfig()",
      "linux_reference/ewl/ewl_x280_common.c:407:EWLInit()"
    ],
    "callees": [
      "pr_err"
    ],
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
    ],
    "lines": [
      [
        250,
        "static int hx280enc_open(struct inode *inode, struct file *filp)"
      ],
      [
        251,
        "{"
      ],
      [
        252,
        "    hx280enc_t *hx280enc_data;"
      ],
      [
        253,
        ""
      ],
      [
        254,
        "    hx280enc_data = container_of(inode->i_cdev, hx280enc_t, cdev);"
      ],
      [
        255,
        "    if (!hx280enc_data) {"
      ],
      [
        256,
        "        pr_err(\"device data not found\\n\");"
      ],
      [
        257,
        "        return -ENODEV;"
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
        "    filp->private_data = hx280enc_data;"
      ],
      [
        261,
        "    return 0;"
      ],
      [
        262,
        "}"
      ]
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
    }
  },
  "hx280enc_c:hx280enc_fasync": {
    "fn": "hx280enc_fasync",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 264,
    "endLine": 271,
    "sig": "static int hx280enc_fasync(int fd, struct file *filp, int mode)",
    "originKind": "userspace_to_kernel",
    "callers": [
      "linux_reference/ewl/ewl_x280_common.c:508:EWLRelease()",
      "linux_reference/ewl/ewl_x280_common.c:670:EWLEnableHW()"
    ],
    "callees": [
      "pr_debug",
      "fasync_helper"
    ],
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
    ],
    "lines": [
      [
        264,
        "static int hx280enc_fasync(int fd, struct file *filp, int mode)"
      ],
      [
        265,
        "{"
      ],
      [
        266,
        "    hx280enc_t *dev = (hx280enc_t *) filp->private_data;"
      ],
      [
        267,
        ""
      ],
      [
        268,
        "    PDEBUG(\"fasync\\n\");"
      ],
      [
        269,
        ""
      ],
      [
        270,
        "    return fasync_helper(fd, filp, mode, &dev->async_queue);"
      ],
      [
        271,
        "}"
      ]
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
    }
  },
  "hx280enc_c:hx280enc_release": {
    "fn": "hx280enc_release",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 273,
    "endLine": 286,
    "sig": "static int hx280enc_release(struct inode *inode, struct file *filp)",
    "originKind": "userspace_to_kernel",
    "callers": [
      "linux_reference/ewl/ewl_x280_common.c:213:ewl_open_core()",
      "linux_reference/ewl/ewl_x280_common.c:265:EWLReadAsicID()",
      "linux_reference/ewl/ewl_x280_common.c:322:EWLReadAsicConfig()",
      "linux_reference/ewl/ewl_x280_common.c:508:EWLRelease()",
      "linux_reference/ewl/ewl_x280_common.c:821:EWLMallocLinear()"
    ],
    "callees": [
      "dump_regs",
      "hx280enc_fasync",
      "pr_debug"
    ],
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
    ],
    "lines": [
      [
        273,
        "static int hx280enc_release(struct inode *inode, struct file *filp)"
      ],
      [
        274,
        "{"
      ],
      [
        275,
        "#ifdef HX280ENC_DEBUG"
      ],
      [
        276,
        "    hx280enc_t *dev = (hx280enc_t *) filp->private_data;"
      ],
      [
        277,
        ""
      ],
      [
        278,
        "    dump_regs((unsigned long) dev); /* dump the regs */"
      ],
      [
        279,
        "#endif"
      ],
      [
        280,
        ""
      ],
      [
        281,
        "    /* remove this filp from the asynchronusly notified filp's */"
      ],
      [
        282,
        "    hx280enc_fasync(-1, filp, 0);"
      ],
      [
        283,
        ""
      ],
      [
        284,
        "    PDEBUG(\"closed\\n\");"
      ],
      [
        285,
        "    return 0;"
      ],
      [
        286,
        "}"
      ]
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
    }
  },
  "hx280enc_c:hx280enc_probe": {
    "fn": "hx280enc_probe",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 297,
    "endLine": 403,
    "sig": "int hx280enc_probe(struct platform_device *pdev)",
    "originKind": "kernel_bus_probe",
    "callers": [
      "hx280enc_driver.probe = hx280enc_probe (L493)"
    ],
    "callees": [
      "ReserveIO",
      "ResetAsic",
      "hx280enc_isr",
      "devm_kzalloc",
      "platform_set_drvdata",
      "platform_get_resource",
      "dev_err",
      "devm_ioremap_resource",
      "writel",
      "platform_get_irq",
      "devm_request_irq",
      "devm_clk_get",
      "clk_prepare_enable",
      "clk_get_rate",
      "dev_dbg",
      "cdev_init",
      "cdev_add",
      "sprintf"
    ],
    "params": [
      {
        "name": "pdev",
        "type": "struct platform_device *",
        "val": "live(pdev)",
        "note": "C 原生签名形参: struct platform_device *pdev"
      }
    ],
    "lines": [
      [
        297,
        "int hx280enc_probe(struct platform_device *pdev)"
      ],
      [
        298,
        "{"
      ],
      [
        299,
        "    int ret, irq, current_index;"
      ],
      [
        300,
        "    struct resource *iomem;"
      ],
      [
        301,
        "    char dev_name[32];"
      ],
      [
        302,
        "    hx280enc_t *hx280enc_data;"
      ],
      [
        303,
        "    dev_t devt;"
      ],
      [
        304,
        "    void __iomem *reg_base;"
      ],
      [
        305,
        "    struct clk *bus_clk;"
      ],
      [
        306,
        "    unsigned long freq;"
      ],
      [
        307,
        ""
      ],
      [
        308,
        "    hx280enc_data = devm_kzalloc(&pdev->dev, sizeof(*hx280enc_data), GFP_KERNEL);"
      ],
      [
        309,
        "    if (!hx280enc_data) {"
      ],
      [
        310,
        "        return -ENOMEM;"
      ],
      [
        311,
        "    }"
      ],
      [
        312,
        "    platform_set_drvdata(pdev, hx280enc_data);"
      ],
      [
        313,
        ""
      ],
      [
        314,
        "    hx280enc_data->dev = &pdev->dev;"
      ],
      [
        315,
        ""
      ],
      [
        316,
        "    /*get addr and size*/"
      ],
      [
        317,
        "    iomem = platform_get_resource(pdev, IORESOURCE_MEM, 0);"
      ],
      [
        318,
        "    if(iomem == NULL)"
      ],
      [
        319,
        "    {"
      ],
      [
        320,
        "        dev_err(&pdev->dev, \"missing encoder mmio\\n\");"
      ],
      [
        321,
        "        return -ENODEV;"
      ],
      [
        322,
        "    }"
      ],
      [
        323,
        "    hx280enc_data->iobaseaddr = iomem->start;"
      ],
      [
        324,
        "    hx280enc_data->iosize = iomem->end - iomem->start + 1;"
      ],
      [
        325,
        "    hx280enc_data->async_queue = NULL;"
      ],
      [
        326,
        "    hx280enc_data->hwregs = NULL;"
      ],
      [
        327,
        ""
      ],
      [
        328,
        "    iomem =  platform_get_resource(pdev, IORESOURCE_MEM, 1);"
      ],
      [
        329,
        "    if(iomem == NULL)"
      ],
      [
        330,
        "    {"
      ],
      [
        331,
        "        dev_err(&pdev->dev, \"missing sys mmio\\n\");"
      ],
      [
        332,
        "        return -ENODEV;"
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
        "    reg_base = devm_ioremap_resource(&pdev->dev, iomem);"
      ],
      [
        336,
        "    if (IS_ERR(reg_base))"
      ],
      [
        337,
        "\t\treturn PTR_ERR(reg_base);"
      ],
      [
        338,
        "    hx280enc_data->sysreg = reg_base;"
      ],
      [
        339,
        ""
      ],
      [
        340,
        "    /* enable share mem */"
      ],
      [
        341,
        "    writel(1, hx280enc_data->sysreg + ENC_SYS_REG_SHARE_MEM);"
      ],
      [
        342,
        ""
      ],
      [
        343,
        "    irq = platform_get_irq(pdev, 0);"
      ],
      [
        344,
        "    if (irq >= 0) {"
      ],
      [
        345,
        "        ret = devm_request_irq(&pdev->dev, irq, hx280enc_isr, 0,"
      ],
      [
        346,
        "                    pdev->name, (void *) hx280enc_data);"
      ],
      [
        347,
        "        if (ret < 0) {"
      ],
      [
        348,
        "            dev_err(&pdev->dev, \"request_irq failed, irq=%d ret=%d\\n\","
      ],
      [
        349,
        "                    irq, ret);"
      ],
      [
        350,
        "            return ret;"
      ],
      [
        351,
        "        }"
      ],
      [
        352,
        "    }"
      ],
      [
        353,
        "    hx280enc_data->irq = irq;"
      ],
      [
        354,
        ""
      ],
      [
        355,
        "    /* set clk */"
      ],
      [
        356,
        "    bus_clk = devm_clk_get(&pdev->dev, \"bus_clk\");"
      ],
      [
        357,
        "    if (IS_ERR_OR_NULL(bus_clk)) {"
      ],
      [
        358,
        "        dev_err(&pdev->dev, \"failed to get clock, ret=%ld\\n\","
      ],
      [
        359,
        "                PTR_ERR(bus_clk));"
      ],
      [
        360,
        "        return -EINVAL;"
      ],
      [
        361,
        "    }"
      ],
      [
        362,
        "    hx280enc_data->bus_clk = bus_clk;"
      ],
      [
        363,
        "    "
      ],
      [
        364,
        "    /* Prepare and enable clock */"
      ],
      [
        365,
        "    ret = clk_prepare_enable(bus_clk);"
      ],
      [
        366,
        "    if (ret) {"
      ],
      [
        367,
        "        dev_err(&pdev->dev, \"failed to enable clock, ret=%d\\n\", ret);"
      ],
      [
        368,
        "        return ret;"
      ],
      [
        369,
        "    }"
      ],
      [
        370,
        ""
      ],
      [
        371,
        "    freq = clk_get_rate(bus_clk);"
      ],
      [
        372,
        "    dev_dbg(&pdev->dev, \"clock rate %lu Hz\\n\", freq);"
      ],
      [
        373,
        ""
      ],
      [
        374,
        "    ret = ReserveIO(hx280enc_data);"
      ],
      [
        375,
        "    if(ret < 0)"
      ],
      [
        376,
        "    {"
      ],
      [
        377,
        "        return ret;"
      ],
      [
        378,
        "    }"
      ],
      [
        379,
        "    ResetAsic(hx280enc_data);  /* reset hardware */"
      ],
      [
        380,
        ""
      ],
      [
        381,
        "    /* register_chrdev /dev/hx280enc */"
      ],
      [
        382,
        "    current_index = g_venc_index;"
      ],
      [
        383,
        ""
      ],
      [
        384,
        "    cdev_init(&hx280enc_data->cdev, &hx280enc_fops);"
      ],
      [
        385,
        "    hx280enc_data->cdev.owner = THIS_MODULE;"
      ],
      [
        386,
        " "
      ],
      [
        387,
        "    // 添加字符设备"
      ],
      [
        388,
        "    devt = MKDEV(hx280enc_major, current_index);"
      ],
      [
        389,
        "    hx280enc_data->devt = devt;"
      ],
      [
        390,
        "    ret = cdev_add(&hx280enc_data->cdev, devt, 1);"
      ],
      [
        391,
        "    if (ret) {"
      ],
      [
        392,
        "        dev_err(&pdev->dev, \"failed to register character device: %d\\n\", ret);"
      ],
      [
        393,
        "        return ret;"
      ],
      [
        394,
        "    }"
      ],
      [
        395,
        ""
      ],
      [
        396,
        "    sprintf(dev_name, \"%s%d\", VENC_MODULE_NAME, current_index);"
      ],
      [
        397,
        "\tdevice_create(g_venc_class, NULL, devt, NULL, dev_name);"
      ],
      [
        398,
        ""
      ],
      [
        399,
        "    g_venc_index = current_index + 1;"
      ],
      [
        400,
        ""
      ],
      [
        401,
        "    dev_info(&pdev->dev, \"%s initialized\\n\", dev_name);"
      ],
      [
        402,
        "    return 0;"
      ],
      [
        403,
        "}"
      ]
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
          "desc": "设备树声明双核 MMIO(0xc9000000 / 0xc9100000)、sysreg 与 PLIC 中断 135/137。"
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
    }
  },
  "hx280enc_c:hx280enc_move": {
    "fn": "hx280enc_move",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 405,
    "endLine": 424,
    "sig": "int hx280enc_move(struct platform_device *pdev)",
    "originKind": "kernel_bus_probe",
    "callers": [
      "hx280enc_driver.remove = hx280enc_move (L494)"
    ],
    "callees": [
      "ReleaseIO",
      "platform_get_drvdata",
      "writel",
      "clk_disable_unprepare",
      "device_destroy",
      "dev_dbg"
    ],
    "params": [
      {
        "name": "pdev",
        "type": "struct platform_device *",
        "val": "live(pdev)",
        "note": "C 原生签名形参: struct platform_device *pdev"
      }
    ],
    "lines": [
      [
        405,
        "int hx280enc_move(struct platform_device *pdev)"
      ],
      [
        406,
        "{"
      ],
      [
        407,
        "    hx280enc_t *hx280enc_data = (hx280enc_t *)platform_get_drvdata(pdev);"
      ],
      [
        408,
        ""
      ],
      [
        409,
        "    writel(0, hx280enc_data->hwregs + 0x38); /* disable HW */"
      ],
      [
        410,
        "    writel(0, hx280enc_data->hwregs + 0x04); /* clear enc IRQ */"
      ],
      [
        411,
        ""
      ],
      [
        412,
        "    /* Disable and unprepare clock */"
      ],
      [
        413,
        "    if (hx280enc_data->bus_clk) {"
      ],
      [
        414,
        "        clk_disable_unprepare(hx280enc_data->bus_clk);"
      ],
      [
        415,
        "    }"
      ],
      [
        416,
        ""
      ],
      [
        417,
        "    ReleaseIO(hx280enc_data);"
      ],
      [
        418,
        ""
      ],
      [
        419,
        "    device_destroy(g_venc_class, hx280enc_data->devt);"
      ],
      [
        420,
        ""
      ],
      [
        421,
        "    dev_dbg(&pdev->dev, \"removed\\n\");"
      ],
      [
        422,
        ""
      ],
      [
        423,
        "    return 0;"
      ],
      [
        424,
        "}"
      ]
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
          "desc": "设备树声明双核 MMIO(0xc9000000 / 0xc9100000)、sysreg 与 PLIC 中断 135/137。"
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
    }
  },
  "hx280enc_c:hx280enc_suspend": {
    "fn": "hx280enc_suspend",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 427,
    "endLine": 445,
    "sig": "static int hx280enc_suspend(struct device *dev)",
    "originKind": "kernel_bus_probe",
    "callers": [
      "hx280enc_pm_ops.suspend = hx280enc_suspend (L472)"
    ],
    "callees": [
      "dev_get_drvdata",
      "pr_debug",
      "writel",
      "clk_disable_unprepare"
    ],
    "params": [
      {
        "name": "dev",
        "type": "struct device *",
        "val": "live(dev)",
        "note": "C 原生签名形参: struct device *dev"
      }
    ],
    "lines": [
      [
        427,
        "static int hx280enc_suspend(struct device *dev)"
      ],
      [
        428,
        "{"
      ],
      [
        429,
        "    hx280enc_t *hx280enc_data = dev_get_drvdata(dev);"
      ],
      [
        430,
        "    "
      ],
      [
        431,
        "    PDEBUG(\"suspend\\n\");"
      ],
      [
        432,
        "    "
      ],
      [
        433,
        "    /* Disable the hardware */"
      ],
      [
        434,
        "    if (hx280enc_data->hwregs) {"
      ],
      [
        435,
        "        writel(0, hx280enc_data->hwregs + 0x38); /* disable HW */"
      ],
      [
        436,
        "        writel(0, hx280enc_data->hwregs + 0x04); /* clear enc IRQ */"
      ],
      [
        437,
        "    }"
      ],
      [
        438,
        "    "
      ],
      [
        439,
        "    /* Disable clock */"
      ],
      [
        440,
        "    if (hx280enc_data->bus_clk) {"
      ],
      [
        441,
        "        clk_disable_unprepare(hx280enc_data->bus_clk);"
      ],
      [
        442,
        "    }"
      ],
      [
        443,
        "    "
      ],
      [
        444,
        "    return 0;"
      ],
      [
        445,
        "}"
      ]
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
    }
  },
  "hx280enc_c:hx280enc_resume": {
    "fn": "hx280enc_resume",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 447,
    "endLine": 469,
    "sig": "static int hx280enc_resume(struct device *dev)",
    "originKind": "kernel_bus_probe",
    "callers": [
      "hx280enc_pm_ops.resume = hx280enc_resume (L473)"
    ],
    "callees": [
      "ResetAsic",
      "dev_get_drvdata",
      "pr_debug",
      "clk_prepare_enable",
      "dev_err"
    ],
    "params": [
      {
        "name": "dev",
        "type": "struct device *",
        "val": "live(dev)",
        "note": "C 原生签名形参: struct device *dev"
      }
    ],
    "lines": [
      [
        447,
        "static int hx280enc_resume(struct device *dev)"
      ],
      [
        448,
        "{"
      ],
      [
        449,
        "    hx280enc_t *hx280enc_data = dev_get_drvdata(dev);"
      ],
      [
        450,
        "    int ret = 0;"
      ],
      [
        451,
        "    "
      ],
      [
        452,
        "    PDEBUG(\"resume\\n\");"
      ],
      [
        453,
        "    "
      ],
      [
        454,
        "    /* Enable clock */"
      ],
      [
        455,
        "    if (hx280enc_data->bus_clk) {"
      ],
      [
        456,
        "        ret = clk_prepare_enable(hx280enc_data->bus_clk);"
      ],
      [
        457,
        "        if (ret) {"
      ],
      [
        458,
        "            dev_err(dev, \"failed to enable clock, ret=%d\\n\", ret);"
      ],
      [
        459,
        "            return ret;"
      ],
      [
        460,
        "        }"
      ],
      [
        461,
        "    }"
      ],
      [
        462,
        "    "
      ],
      [
        463,
        "    /* Re-initialize hardware */"
      ],
      [
        464,
        "    if (hx280enc_data->hwregs) {"
      ],
      [
        465,
        "        ResetAsic(hx280enc_data);"
      ],
      [
        466,
        "    }"
      ],
      [
        467,
        "    "
      ],
      [
        468,
        "    return 0;"
      ],
      [
        469,
        "}"
      ]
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
    }
  },
  "hx280enc_c:venc_chrdev_init": {
    "fn": "venc_chrdev_init",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 497,
    "endLine": 518,
    "sig": "static int venc_chrdev_init(void)",
    "originKind": "kernel_internal",
    "callers": [
      "hx280enc_init() (L603)"
    ],
    "callees": [
      "alloc_chrdev_region",
      "pr_err",
      "class_create",
      "unregister_chrdev_region"
    ],
    "params": [],
    "lines": [
      [
        497,
        "static int venc_chrdev_init(void)"
      ],
      [
        498,
        "{"
      ],
      [
        499,
        "    int ret;"
      ],
      [
        500,
        "    dev_t devt;"
      ],
      [
        501,
        "    ret = alloc_chrdev_region(&devt, 0, VENC_DEV_NUM_MAX, VENC_MODULE_NAME);"
      ],
      [
        502,
        "    if (ret < 0) {"
      ],
      [
        503,
        "        pr_err(\"alloc_chrdev_region failed, ret=%d\\n\", ret);"
      ],
      [
        504,
        "        return ret;"
      ],
      [
        505,
        "    }"
      ],
      [
        506,
        ""
      ],
      [
        507,
        "    hx280enc_major = MAJOR(devt);"
      ],
      [
        508,
        ""
      ],
      [
        509,
        "    g_venc_class = class_create(VENC_MODULE_NAME);"
      ],
      [
        510,
        "    if(IS_ERR(g_venc_class))"
      ],
      [
        511,
        "    {"
      ],
      [
        512,
        "        unregister_chrdev_region(devt, VENC_DEV_NUM_MAX);"
      ],
      [
        513,
        "        pr_err(\"class_create failed\\n\");"
      ],
      [
        514,
        "        return -ENOMEM;"
      ],
      [
        515,
        "    }"
      ],
      [
        516,
        ""
      ],
      [
        517,
        "    return 0;"
      ],
      [
        518,
        "}"
      ]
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
    }
  },
  "hx280enc_c:venc_chrdev_exit": {
    "fn": "venc_chrdev_exit",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 520,
    "endLine": 524,
    "sig": "static void venc_chrdev_exit(void)",
    "originKind": "kernel_internal",
    "callers": [
      "hx280enc_cleanup() (L626)",
      "hx280enc_init() (L603)"
    ],
    "callees": [
      "unregister_chrdev_region",
      "class_destroy"
    ],
    "params": [],
    "lines": [
      [
        520,
        "static void venc_chrdev_exit(void)"
      ],
      [
        521,
        "{"
      ],
      [
        522,
        "    unregister_chrdev_region(MKDEV(hx280enc_major, 0), VENC_DEV_NUM_MAX);"
      ],
      [
        523,
        "    class_destroy(g_venc_class);"
      ],
      [
        524,
        "}"
      ]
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
    }
  },
  "hx280enc_c:venc_frame_rate_agg": {
    "fn": "venc_frame_rate_agg",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 526,
    "endLine": 552,
    "sig": "static void venc_frame_rate_agg(struct seq_file *m, struct umap_pid_result *results, int count)",
    "originKind": "kernel_internal",
    "callers": [
      "umap_entry_desc.agg_fn = venc_frame_rate_agg (L570)"
    ],
    "callees": [
      "seq_puts",
      "seq_printf"
    ],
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
    ],
    "lines": [
      [
        526,
        "static void venc_frame_rate_agg(struct seq_file *m,"
      ],
      [
        527,
        "                                struct umap_pid_result *results,"
      ],
      [
        528,
        "                                int count)"
      ],
      [
        529,
        "{"
      ],
      [
        530,
        "    bool printed_header = false;"
      ],
      [
        531,
        "    int i;"
      ],
      [
        532,
        ""
      ],
      [
        533,
        "    for (i = 0; i < count; i++) {"
      ],
      [
        534,
        "        if (results[i].err == -ENODATA)"
      ],
      [
        535,
        "            continue;"
      ],
      [
        536,
        ""
      ],
      [
        537,
        "        if (!printed_header) {"
      ],
      [
        538,
        "            seq_puts(m, \"# pid    fps\\n\");"
      ],
      [
        539,
        "            printed_header = true;"
      ],
      [
        540,
        "        }"
      ],
      [
        541,
        ""
      ],
      [
        542,
        "        if (results[i].timed_out || results[i].err < 0) {"
      ],
      [
        543,
        "            seq_printf(m, \"%-8d --\\n\", results[i].tgid);"
      ],
      [
        544,
        "            continue;"
      ],
      [
        545,
        "        }"
      ],
      [
        546,
        ""
      ],
      [
        547,
        "        seq_printf(m, \"%-8d %.*s\\n\","
      ],
      [
        548,
        "                   results[i].tgid,"
      ],
      [
        549,
        "                   results[i].data_len,"
      ],
      [
        550,
        "                   results[i].data);"
      ],
      [
        551,
        "    }"
      ],
      [
        552,
        "}"
      ]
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
    }
  },
  "hx280enc_c:venc_umap_init": {
    "fn": "venc_umap_init",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 555,
    "endLine": 584,
    "sig": "static int venc_umap_init(void)",
    "originKind": "kernel_internal",
    "callers": [
      "hx280enc_init() (L603)"
    ],
    "callees": [
      "venc_umap_exit",
      "venc_frame_rate_agg",
      "umap_init",
      "umap_entry_register",
      "pr_err"
    ],
    "params": [],
    "lines": [
      [
        555,
        "static int venc_umap_init(void)"
      ],
      [
        556,
        "{"
      ],
      [
        557,
        "    int i;"
      ],
      [
        558,
        ""
      ],
      [
        559,
        "    g_venc_umap_ctx = umap_init(&(struct umap_init_desc) {"
      ],
      [
        560,
        "        .module_name = \"venc\""
      ],
      [
        561,
        "    });"
      ],
      [
        562,
        "    if (IS_ERR(g_venc_umap_ctx))"
      ],
      [
        563,
        "        return PTR_ERR(g_venc_umap_ctx);"
      ],
      [
        564,
        ""
      ],
      [
        565,
        "    for (i = 0; i < ARRAY_SIZE(g_venc_attr_names); i++) {"
      ],
      [
        566,
        "        g_venc_umap_attrs[i] = umap_entry_register(g_venc_umap_ctx, &(struct umap_entry_desc) {"
      ],
      [
        567,
        "            .path = g_venc_attr_names[i],"
      ],
      [
        568,
        "            .mode = 0444,"
      ],
      [
        569,
        "            .source = UMAP_ENTRY_USER,"
      ],
      [
        570,
        "            .agg_fn = venc_frame_rate_agg,"
      ],
      [
        571,
        "        });"
      ],
      [
        572,
        "        if (IS_ERR(g_venc_umap_attrs[i])) {"
      ],
      [
        573,
        "            int ret = PTR_ERR(g_venc_umap_attrs[i]);"
      ],
      [
        574,
        ""
      ],
      [
        575,
        "            g_venc_umap_attrs[i] = NULL;"
      ],
      [
        576,
        "            pr_err(\"umap attr %s failed, ret=%d\\n\","
      ],
      [
        577,
        "                   g_venc_attr_names[i], ret);"
      ],
      [
        578,
        "            venc_umap_exit();"
      ],
      [
        579,
        "            return ret;"
      ],
      [
        580,
        "        }"
      ],
      [
        581,
        "    }"
      ],
      [
        582,
        ""
      ],
      [
        583,
        "    return 0;"
      ],
      [
        584,
        "}"
      ]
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
    }
  },
  "hx280enc_c:venc_umap_exit": {
    "fn": "venc_umap_exit",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 586,
    "endLine": 601,
    "sig": "static void venc_umap_exit(void)",
    "originKind": "kernel_internal",
    "callers": [
      "hx280enc_cleanup() (L626)",
      "hx280enc_init() (L603)",
      "venc_umap_init() (L555)"
    ],
    "callees": [
      "umap_entry_unregister",
      "umap_exit"
    ],
    "params": [],
    "lines": [
      [
        586,
        "static void venc_umap_exit(void)"
      ],
      [
        587,
        "{"
      ],
      [
        588,
        "    int i;"
      ],
      [
        589,
        ""
      ],
      [
        590,
        "    for (i = ARRAY_SIZE(g_venc_umap_attrs) - 1; i >= 0; i--) {"
      ],
      [
        591,
        "        if (g_venc_umap_attrs[i]) {"
      ],
      [
        592,
        "            umap_entry_unregister(g_venc_umap_attrs[i]);"
      ],
      [
        593,
        "            g_venc_umap_attrs[i] = NULL;"
      ],
      [
        594,
        "        }"
      ],
      [
        595,
        "    }"
      ],
      [
        596,
        ""
      ],
      [
        597,
        "    if (g_venc_umap_ctx) {"
      ],
      [
        598,
        "        umap_exit(g_venc_umap_ctx);"
      ],
      [
        599,
        "        g_venc_umap_ctx = NULL;"
      ],
      [
        600,
        "    }"
      ],
      [
        601,
        "}"
      ]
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
    }
  },
  "hx280enc_c:hx280enc_init": {
    "fn": "hx280enc_init",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 603,
    "endLine": 624,
    "sig": "static int __init hx280enc_init(void)",
    "originKind": "kernel_initcall",
    "callers": [
      "module_init(hx280enc_init) (L634)"
    ],
    "callees": [
      "venc_chrdev_init",
      "venc_umap_init",
      "venc_chrdev_exit",
      "venc_umap_exit",
      "pr_err",
      "platform_driver_register"
    ],
    "params": [],
    "lines": [
      [
        603,
        "static int __init hx280enc_init(void)"
      ],
      [
        604,
        "{"
      ],
      [
        605,
        "    int ret;"
      ],
      [
        606,
        "    ret = venc_chrdev_init();"
      ],
      [
        607,
        "    if (ret) {"
      ],
      [
        608,
        "        pr_err(\"chrdev init failed, ret=%d\\n\", ret);"
      ],
      [
        609,
        "        return ret;"
      ],
      [
        610,
        "    }"
      ],
      [
        611,
        ""
      ],
      [
        612,
        "    ret = venc_umap_init();"
      ],
      [
        613,
        "    if (ret) {"
      ],
      [
        614,
        "        venc_chrdev_exit();"
      ],
      [
        615,
        "        return ret;"
      ],
      [
        616,
        "    }"
      ],
      [
        617,
        ""
      ],
      [
        618,
        "\tret = platform_driver_register(&hx280enc_driver);"
      ],
      [
        619,
        "    if (ret) {"
      ],
      [
        620,
        "        venc_umap_exit();"
      ],
      [
        621,
        "        venc_chrdev_exit();"
      ],
      [
        622,
        "    }"
      ],
      [
        623,
        "\treturn ret;"
      ],
      [
        624,
        "}"
      ]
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
    }
  },
  "hx280enc_c:hx280enc_cleanup": {
    "fn": "hx280enc_cleanup",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 626,
    "endLine": 632,
    "sig": "void __exit hx280enc_cleanup(void)",
    "originKind": "kernel_initcall",
    "callers": [
      "module_exit(hx280enc_cleanup) (L635)"
    ],
    "callees": [
      "venc_umap_exit",
      "venc_chrdev_exit",
      "platform_driver_unregister"
    ],
    "params": [],
    "lines": [
      [
        626,
        "void __exit hx280enc_cleanup(void)"
      ],
      [
        627,
        "{"
      ],
      [
        628,
        "    platform_driver_unregister(&hx280enc_driver);"
      ],
      [
        629,
        ""
      ],
      [
        630,
        "    venc_umap_exit();"
      ],
      [
        631,
        "    venc_chrdev_exit();"
      ],
      [
        632,
        "}"
      ]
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
    }
  },
  "hx280enc_c:ReserveIO": {
    "fn": "ReserveIO",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 637,
    "endLine": 682,
    "sig": "static int ReserveIO(hx280enc_t *hx280enc_data)",
    "originKind": "kernel_internal",
    "callers": [
      "hx280enc_probe() (L297)"
    ],
    "callees": [
      "ReleaseIO",
      "dump_regs",
      "request_mem_region",
      "pr_err",
      "ioremap",
      "readl",
      "pr_debug"
    ],
    "params": [
      {
        "name": "hx280enc_data",
        "type": "hx280enc_t *",
        "val": "cdev[249:0..1]",
        "note": "内核 platform 驱动核心实例",
        "structId": "hx280enc_t"
      }
    ],
    "lines": [
      [
        637,
        "static int ReserveIO(hx280enc_t *hx280enc_data)"
      ],
      [
        638,
        "{"
      ],
      [
        639,
        "    long int hwid;"
      ],
      [
        640,
        ""
      ],
      [
        641,
        "    if(!request_mem_region"
      ],
      [
        642,
        "       (hx280enc_data->iobaseaddr, hx280enc_data->iosize, \"hx280enc\"))"
      ],
      [
        643,
        "    {"
      ],
      [
        644,
        "        pr_err(\"failed to reserve regs\\n\");"
      ],
      [
        645,
        "        return -EBUSY;"
      ],
      [
        646,
        "    }"
      ],
      [
        647,
        ""
      ],
      [
        648,
        "    hx280enc_data->hwregs ="
      ],
      [
        649,
        "        (volatile uint8_t *) ioremap(hx280enc_data->iobaseaddr,"
      ],
      [
        650,
        "                                        hx280enc_data->iosize);       /*change ioremap_nocache to ioremap*/"
      ],
      [
        651,
        ""
      ],
      [
        652,
        "    if(hx280enc_data->hwregs == NULL)"
      ],
      [
        653,
        "    {"
      ],
      [
        654,
        "        pr_err(\"failed to ioremap regs\\n\");"
      ],
      [
        655,
        "        ReleaseIO(hx280enc_data);"
      ],
      [
        656,
        "        return -EBUSY;"
      ],
      [
        657,
        "    }"
      ],
      [
        658,
        ""
      ],
      [
        659,
        "    hwid = readl(hx280enc_data->hwregs);"
      ],
      [
        660,
        ""
      ],
      [
        661,
        "#if 1"
      ],
      [
        662,
        "    /* check for encoder HW ID */"
      ],
      [
        663,
        "    if((((hwid >> 16) & 0xFFFF) != ((ENC_HW_ID1 >> 16) & 0xFFFF)) &&"
      ],
      [
        664,
        "       (((hwid >> 16) & 0xFFFF) != ((ENC_HW_ID2 >> 16) & 0xFFFF)) &&"
      ],
      [
        665,
        "       (((hwid >> 16) & 0xFFFF) != ((ENC_HW_ID3 >> 16) & 0xFFFF)) &&"
      ],
      [
        666,
        "       (((hwid >> 16) & 0xFFFF) != ((ENC_HW_ID4 >> 16) & 0xFFFF)) &&"
      ],
      [
        667,
        "       (((hwid >> 16) & 0xFFFF) != ((ENC_HW_ID5 >> 16) & 0xFFFF)))"
      ],
      [
        668,
        "    {"
      ],
      [
        669,
        "        pr_err(\"hw not found at 0x%08lx\\n\","
      ],
      [
        670,
        "               hx280enc_data->iobaseaddr);"
      ],
      [
        671,
        "#ifdef HX280ENC_DEBUG"
      ],
      [
        672,
        "        dump_regs((unsigned long)hx280enc_data);"
      ],
      [
        673,
        "#endif"
      ],
      [
        674,
        "        ReleaseIO(hx280enc_data);"
      ],
      [
        675,
        "        return -EBUSY;"
      ],
      [
        676,
        "    }"
      ],
      [
        677,
        "#endif"
      ],
      [
        678,
        "    pr_debug(\"hw at 0x%08lx, id=0x%08lx\\n\","
      ],
      [
        679,
        "             hx280enc_data->iobaseaddr, hwid);"
      ],
      [
        680,
        ""
      ],
      [
        681,
        "    return 0;"
      ],
      [
        682,
        "}"
      ]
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
          "desc": "设备树声明双核 MMIO(0xc9000000 / 0xc9100000)、sysreg 与 PLIC 中断 135/137。"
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
    }
  },
  "hx280enc_c:ReleaseIO": {
    "fn": "ReleaseIO",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 684,
    "endLine": 689,
    "sig": "static void ReleaseIO(hx280enc_t *hx280enc_data)",
    "originKind": "kernel_internal",
    "callers": [
      "ReserveIO() (L637)",
      "hx280enc_move() (L405)"
    ],
    "callees": [
      "iounmap",
      "release_mem_region"
    ],
    "params": [
      {
        "name": "hx280enc_data",
        "type": "hx280enc_t *",
        "val": "cdev[249:0..1]",
        "note": "内核 platform 驱动核心实例",
        "structId": "hx280enc_t"
      }
    ],
    "lines": [
      [
        684,
        "static void ReleaseIO(hx280enc_t *hx280enc_data)"
      ],
      [
        685,
        "{"
      ],
      [
        686,
        "    if(hx280enc_data->hwregs)"
      ],
      [
        687,
        "        iounmap((void *) hx280enc_data->hwregs);"
      ],
      [
        688,
        "    release_mem_region(hx280enc_data->iobaseaddr, hx280enc_data->iosize);"
      ],
      [
        689,
        "}"
      ]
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
          "desc": "设备树声明双核 MMIO(0xc9000000 / 0xc9100000)、sysreg 与 PLIC 中断 135/137。"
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
    }
  },
  "hx280enc_c:hx280enc_isr": {
    "fn": "hx280enc_isr",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 698,
    "endLine": 742,
    "sig": "irqreturn_t hx280enc_isr(int irq, void *dev_id) #endif",
    "originKind": "kernel_irq",
    "callers": [
      "devm_request_irq(..., hx280enc_isr) (L345)"
    ],
    "callees": [
      "readl",
      "pr_err",
      "writel",
      "pr_debug",
      "kill_fasync"
    ],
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
    ],
    "lines": [
      [
        698,
        "irqreturn_t hx280enc_isr(int irq, void *dev_id)"
      ],
      [
        699,
        "#endif"
      ],
      [
        700,
        "{"
      ],
      [
        701,
        "    hx280enc_t *dev = (hx280enc_t *) dev_id;"
      ],
      [
        702,
        "    uint32_t irq_status;"
      ],
      [
        703,
        "    irq_status = readl(dev->hwregs + 0x04);"
      ],
      [
        704,
        ""
      ],
      [
        705,
        "    if(irq_status & 0x01)"
      ],
      [
        706,
        "    {"
      ],
      [
        707,
        "        /* error 0x08, reset 0x10, timeout 0x40, fuse 0x200 */"
      ],
      [
        708,
        "        if (irq_status & 0x258)"
      ],
      [
        709,
        "            pr_err(\"irq fault, status=0x%08x\\n\", irq_status);"
      ],
      [
        710,
        ""
      ],
      [
        711,
        "        /* clear enc IRQ and slice ready interrupt bit */"
      ],
      [
        712,
        "        writel(irq_status & (~0x101), dev->hwregs + 0x04);"
      ],
      [
        713,
        ""
      ],
      [
        714,
        "        /* Handle slice ready interrupts. The reference implementation"
      ],
      [
        715,
        "         * doesn't signal slice ready interrupts to EWL."
      ],
      [
        716,
        "         * The EWL will poll the slices ready register value. */"
      ],
      [
        717,
        "        if ((irq_status & 0x1FE) == 0x100)"
      ],
      [
        718,
        "        {"
      ],
      [
        719,
        "            PDEBUG(\"slice ready irq\\n\");"
      ],
      [
        720,
        "            return IRQ_HANDLED;"
      ],
      [
        721,
        "        }"
      ],
      [
        722,
        ""
      ],
      [
        723,
        "        /* All other interrupts will be signaled to EWL. */"
      ],
      [
        724,
        "        if(dev->async_queue)"
      ],
      [
        725,
        "        { "
      ],
      [
        726,
        "            kill_fasync(&dev->async_queue, SIGIO, POLL_IN);"
      ],
      [
        727,
        "        }   "
      ],
      [
        728,
        "        else"
      ],
      [
        729,
        "        {"
      ],
      [
        730,
        "            pr_debug(\"irq with no waiter\\n\");"
      ],
      [
        731,
        "        }"
      ],
      [
        732,
        ""
      ],
      [
        733,
        "        PDEBUG(\"irq handled\\n\");"
      ],
      [
        734,
        "        return IRQ_HANDLED;"
      ],
      [
        735,
        "    }"
      ],
      [
        736,
        "    else"
      ],
      [
        737,
        "    {"
      ],
      [
        738,
        "        PDEBUG(\"irq ignored\\n\");"
      ],
      [
        739,
        "        return IRQ_NONE;"
      ],
      [
        740,
        "    }"
      ],
      [
        741,
        ""
      ],
      [
        742,
        "}"
      ]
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
    }
  },
  "hx280enc_c:ResetAsic": {
    "fn": "ResetAsic",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 744,
    "endLine": 754,
    "sig": "void ResetAsic(hx280enc_t * dev)",
    "originKind": "kernel_internal",
    "callers": [
      "hx280enc_probe() (L297)",
      "hx280enc_resume() (L447)"
    ],
    "callees": [
      "writel"
    ],
    "params": [
      {
        "name": "dev",
        "type": "hx280enc_t *",
        "val": "cdev[249:0..1]",
        "note": "内核 platform 驱动核心实例",
        "structId": "hx280enc_t"
      }
    ],
    "lines": [
      [
        744,
        "void ResetAsic(hx280enc_t * dev)"
      ],
      [
        745,
        "{"
      ],
      [
        746,
        "    int i;"
      ],
      [
        747,
        ""
      ],
      [
        748,
        "    writel(0, dev->hwregs + 0x38);"
      ],
      [
        749,
        ""
      ],
      [
        750,
        "    for(i = 4; i < dev->iosize; i += 4)"
      ],
      [
        751,
        "    {"
      ],
      [
        752,
        "        writel(0, dev->hwregs + i);"
      ],
      [
        753,
        "    }"
      ],
      [
        754,
        "}"
      ]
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
          "desc": "设备树声明双核 MMIO(0xc9000000 / 0xc9100000)、sysreg 与 PLIC 中断 135/137。"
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
    }
  },
  "hx280enc_c:dump_regs": {
    "fn": "dump_regs",
    "file": "linux_reference/kernel_module/hx280enc.c",
    "isKernel": true,
    "line": 757,
    "endLine": 766,
    "sig": "static void dump_regs(unsigned long data)",
    "originKind": "kernel_internal",
    "callers": [
      "ReserveIO() (L637)",
      "hx280enc_release() (L273)"
    ],
    "callees": [
      "pr_debug",
      "readl"
    ],
    "params": [
      {
        "name": "data",
        "type": "unsigned long",
        "val": "live(data)",
        "note": "C 原生签名形参: unsigned long data"
      }
    ],
    "lines": [
      [
        757,
        "static void dump_regs(unsigned long data)"
      ],
      [
        758,
        "{"
      ],
      [
        759,
        "    hx280enc_t *dev = (hx280enc_t *) data;"
      ],
      [
        760,
        "    int i;"
      ],
      [
        761,
        ""
      ],
      [
        762,
        "    pr_debug(\"reg dump start\\n\");"
      ],
      [
        763,
        "    for(i = 0; i < dev->iosize; i += 4)"
      ],
      [
        764,
        "        pr_debug(\"reg 0x%02x = 0x%08x\\n\", i, readl(dev->hwregs + i));"
      ],
      [
        765,
        "    pr_debug(\"reg dump end\\n\");"
      ],
      [
        766,
        "}"
      ]
    ],
    "origin": {
      "kind": "kernel_internal",
      "hasUserspaceApp": false,
      "hasSoChain": false,
      "headerLabel": "内核内部辅助调用\n(HX280ENC_DEBUG)",
      "summary": "dump_regs() 仅在 ReserveIO() 或 hx280enc_release() 开启 HX280ENC_DEBUG 时被内核自身调用（0 用户态直调）",
      "triggerSteps": [
        {
          "lbl": "K0: ReserveIO / release",
          "depth": 0,
          "loc": "hx280enc.c:278,672",
          "desc": "仅调试构建时打印寄存器寄存器窗口。"
        },
        {
          "lbl": "K1: readl(hwregs + i)",
          "depth": 1,
          "loc": "hx280enc.c:757-766",
          "desc": "内核态内部循环读 MMIO，无用户态直接入口。"
        }
      ],
      "libs": [],
      "targetLabel": "内核态内部调试函数 (dump_regs)"
    }
  }
};

/* __TAB7_SYMBOL_VALUES_START__ */
window.TAB7_SYMBOL_VALUES = {"_global":{"MAX_INPUT_IMAGE_WIDTH":{"type":"#define","val":"(8192)","kind":"macro","loc":"source/common/encpreprocess.h:41"},"ASIC_STATUS_ALL":{"type":"#define","val":"0x3FD","kind":"macro","loc":"source/common/encasiccontroller.h:28"},"ASIC_STATUS_FUSE":{"type":"#define","val":"0x200","kind":"macro","loc":"source/common/encasiccontroller.h:30"},"ASIC_STATUS_SLICE_READY":{"type":"#define","val":"0x100","kind":"macro","loc":"source/common/encasiccontroller.h:31"},"ASIC_STATUS_HW_TIMEOUT":{"type":"#define","val":"0x040","kind":"macro","loc":"source/common/encasiccontroller.h:32"},"ASIC_STATUS_BUFF_FULL":{"type":"#define","val":"0x020","kind":"macro","loc":"source/common/encasiccontroller.h:33"},"ASIC_STATUS_HW_RESET":{"type":"#define","val":"0x010","kind":"macro","loc":"source/common/encasiccontroller.h:34"},"ASIC_STATUS_ERROR":{"type":"#define","val":"0x008","kind":"macro","loc":"source/common/encasiccontroller.h:35"},"ASIC_STATUS_FRAME_READY":{"type":"#define","val":"0x004","kind":"macro","loc":"source/common/encasiccontroller.h:36"},"ASIC_FRAME_BUF_LUM_MAX":{"type":"#define","val":"3","kind":"macro","loc":"source/common/encasiccontroller.h:49"},"ASIC_FRAME_BUF_CHR_MAX":{"type":"#define","val":"4","kind":"macro","loc":"source/common/encasiccontroller.h:50"},"PTRACE":{"type":"#define PTRACE(fmt, ...)","val":"ENC_DBG(\"ewl\", fmt, ##__VA_ARGS__)","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.h:32"},"MEMALLOC_MODULE_PATH":{"type":"#define","val":"\"/dev/memalloc\"","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.h:53"},"ENC_MODULE_PATH":{"type":"#define","val":"\"/dev/hx280\"","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.h:57"},"EWL_MAX_CORES":{"type":"#define","val":"2","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.h:65"},"end":{"type":"extern struct timespec start,","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"linux_reference/ewl/ewl_x280_common.h:120"},"PDEBUG":{"type":"#define PDEBUG(fmt, args...)","val":"pr_debug(fmt, ## args)","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.h:30"},"HX280ENC_IOC_MAGIC":{"type":"#define","val":"'k'","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.h:40"},"HX280ENC_IOCGHWOFFSET":{"type":"#define","val":"_IOR(HX280ENC_IOC_MAGIC, 3, unsigned long *)","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.h:53"},"HX280ENC_IOCGHWIOSIZE":{"type":"#define","val":"_IOR(HX280ENC_IOC_MAGIC, 4, unsigned int *)","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.h:54"},"HX280ENC_IOCSETCLK":{"type":"#define","val":"_IOW(HX280ENC_IOC_MAGIC, 9, unsigned long)","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.h:55"},"HX280ENC_IOCSETPHYHIGH":{"type":"#define","val":"_IOW(HX280ENC_IOC_MAGIC, 10, unsigned int *)","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.h:56"},"HX280ENC_IOC_MAXNR":{"type":"#define","val":"10","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.h:58"}},"source/h264/taco_venc_api.c":{"MAX_CHANNELS":{"type":"#define","val":"128","kind":"macro","loc":"source/h264/taco_venc_api.c:21"},"MAX_HW_ENCODERS":{"type":"#define","val":"2","kind":"macro","loc":"source/h264/taco_venc_api.c:22"},"TACO_VENC_MODULE_INITIALIZED":{"type":"enum","val":"1","kind":"enum","loc":"source/h264/taco_venc_api.c:29"},"g_handles":{"type":"static taco_venc_handle_t","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"source/h264/taco_venc_api.c:76"},"g_h264_stats":{"type":"static struct { pthread_mutex_t mutex; uint32_t total_frames; st","val":"{ .mutex = PTHREAD_MUTEX_INITIALIZER, .total_frames = 0, .time_initialized = 0 }","kind":"global","loc":"source/h264/taco_venc_api.c:77"},"g_ctx":{"type":"static global_context_t","val":"{0}","kind":"global","loc":"source/h264/taco_venc_api.c:91"},"g_module_mutex":{"type":"static pthread_mutex_t","val":"PTHREAD_MUTEX_INITIALIZER","kind":"global","loc":"source/h264/taco_venc_api.c:92"},"g_lifecycle_mutex":{"type":"static pthread_mutex_t","val":"PTHREAD_MUTEX_INITIALIZER","kind":"global","loc":"source/h264/taco_venc_api.c:96"},"g_module_initialized":{"type":"static uint32_t","val":"0","kind":"global","loc":"source/h264/taco_venc_api.c:97"},"g_channel_allocated":{"type":"static uint32_t","val":"{0}","kind":"global","loc":"source/h264/taco_venc_api.c:98"},"g_dmabuf_allocator":{"type":"static BufferAllocator*","val":"NULL","kind":"global","loc":"source/h264/taco_venc_api.c:100"},"g_dmabuf_mutex":{"type":"static pthread_mutex_t","val":"PTHREAD_MUTEX_INITIALIZER","kind":"global","loc":"source/h264/taco_venc_api.c:101"}},"source/jpeg/taco_jenc_interface.c":{"container_of":{"type":"#define container_of(ptr, type, member)","val":"((type *)((char *)(ptr) - offsetof(type, member)))","kind":"macro","loc":"source/jpeg/taco_jenc_interface.c:33"},"PREALLOCATED_SIZE_MIN":{"type":"#define","val":"(1 * 1024 * 1024)","kind":"macro","loc":"source/jpeg/taco_jenc_interface.c:104"},"PREALLOCATED_SIZE_MAX":{"type":"#define","val":"(256 * 1024 * 1024)","kind":"macro","loc":"source/jpeg/taco_jenc_interface.c:105"},"PREALLOCATED_NUM_MIN":{"type":"#define","val":"1","kind":"macro","loc":"source/jpeg/taco_jenc_interface.c:106"},"PREALLOCATED_NUM_MAX":{"type":"#define","val":"64","kind":"macro","loc":"source/jpeg/taco_jenc_interface.c:107"},"ENC_CONFIG_PATH":{"type":"#define","val":"\"/boot/firmware/config.txt\"","kind":"macro","loc":"source/jpeg/taco_jenc_interface.c:109"},"g_jpeg_stats":{"type":"static struct { pthread_mutex_t mutex; uint32_t total_frames; st","val":"{ .mutex = PTHREAD_MUTEX_INITIALIZER, .total_frames = 0, .time_initialized = 0 }","kind":"global","loc":"source/jpeg/taco_jenc_interface.c:85"},"g_jpeg_pool":{"type":"static JpegEncPool","val":"{0}","kind":"global","loc":"source/jpeg/taco_jenc_interface.c:96"},"g_jpeg_pool_mutex":{"type":"pthread_mutex_t","val":"PTHREAD_MUTEX_INITIALIZER","kind":"global","loc":"source/jpeg/taco_jenc_interface.c:97"},"g_jpeg_dma_allocator":{"type":"static BufferAllocator*","val":"NULL","kind":"global","loc":"source/jpeg/taco_jenc_interface.c:98"},"g_jpeg_dma_mutex":{"type":"static pthread_mutex_t","val":"PTHREAD_MUTEX_INITIALIZER","kind":"global","loc":"source/jpeg/taco_jenc_interface.c:99"},"g_dma_pool":{"type":"static DmabufHeapMemPool*","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"source/jpeg/taco_jenc_interface.c:100"},"g_pool_block_size":{"type":"static size_t","val":"PREALLOCATED_SIZE_DEFAULT","kind":"global","loc":"source/jpeg/taco_jenc_interface.c:111"},"g_pool_block_count":{"type":"static int","val":"PREALLOCATED_NUM_DEFAULT","kind":"global","loc":"source/jpeg/taco_jenc_interface.c:112"}},"source/h264/H264EncApi.c":{"H264ENC_MAJOR_VERSION":{"type":"#define","val":"1","kind":"macro","loc":"source/h264/H264EncApi.c:24"},"H264ENC_MINOR_VERSION":{"type":"#define","val":"4","kind":"macro","loc":"source/h264/H264EncApi.c:25"},"H264ENC_SW_BUILD":{"type":"#define","val":"((H264ENC_BUILD_MAJOR * 1000000) + (H264ENC_BUILD_MINOR * 1000) + H264ENC_BUILD_REVISION)","kind":"macro","loc":"source/h264/H264EncApi.c:30"},"H264ENCSTRMSTART_MIN_BUF":{"type":"#define","val":"64","kind":"macro","loc":"source/h264/H264EncApi.c:66"},"H264ENCSTRMENCODE_MIN_BUF":{"type":"#define","val":"4096","kind":"macro","loc":"source/h264/H264EncApi.c:67"},"H264ENC_MAX_PP_INPUT_WIDTH":{"type":"#define","val":"8176","kind":"macro","loc":"source/h264/H264EncApi.c:68"},"H264ENC_MAX_PP_INPUT_HEIGHT":{"type":"#define","val":"8176","kind":"macro","loc":"source/h264/H264EncApi.c:69"},"H264ENC_MAX_BITRATE":{"type":"#define","val":"(50000*1200)","kind":"macro","loc":"source/h264/H264EncApi.c:70"},"H264ENC_MAX_USER_DATA_SIZE":{"type":"#define","val":"2048","kind":"macro","loc":"source/h264/H264EncApi.c:71"},"H264_BUS_ADDRESS_VALID":{"type":"#define H264_BUS_ADDRESS_VALID(bus_address)","val":"(((bus_address) != 0) && ((bus_address & 0x07) == 0))","kind":"macro","loc":"source/h264/H264EncApi.c:75"},"HW_ID_MASK":{"type":"#define","val":"0xFFFF0000","kind":"macro","loc":"source/h264/H264EncApi.c:79"},"HW_ID":{"type":"#define","val":"0x48310000","kind":"macro","loc":"source/h264/H264EncApi.c:80"},"APITRACE":{"type":"#define APITRACE(str)","val":"printf(str);printf(\"\\n\")","kind":"macro","loc":"source/h264/H264EncApi.c:83"},"APITRACEPARAM":{"type":"#define APITRACEPARAM(str, val)","val":"fprintf(stdout, \"%s: %d\\n\", str, (int)val)","kind":"macro","loc":"source/h264/H264EncApi.c:84"}},"source/jpeg/EncJpegCodeFrame.c":{"tmp":{"type":"jpegEncodeFrame_e EncJpegCodeFrame(jpegInstance_s * inst) { jpeg","val":"{ .dmabuf_fd = inst->output_dmabuf_fd }; EWLDCacheRangeFlush(asic->ewl, &tmp); } EncAsicSyncBeforeStart(&inst->asic); EncAsicFrameStart(inst->asic.ewl, &inst->asic.regs); { int32_t","kind":"global","loc":"source/jpeg/EncJpegCodeFrame.c:48"}},"source/common/encpreprocess.c":{"H1ENC_AROI_MIN_UPDATE_FRAMES":{"type":"#define","val":"10","kind":"macro","loc":"source/common/encpreprocess.c:30"},"H1ENC_AROI_WHITE_BALANCE_FIX":{"type":"#define","val":"1","kind":"macro","loc":"source/common/encpreprocess.c:35"},"H1ENC_AROI_SKIN_MAD_THRESHOLD":{"type":"#define","val":"2","kind":"macro","loc":"source/common/encpreprocess.c:40"},"H1ENC_AROI_FILTER_BOX_HEIGHT":{"type":"#define","val":"mbPerCol/5/2","kind":"macro","loc":"source/common/encpreprocess.c:46"},"H1ENC_AROI_FILTER_BOX_WIDTH":{"type":"#define","val":"mbPerCol/5*3/4/2","kind":"macro","loc":"source/common/encpreprocess.c:50"},"H1ENC_AROI_SCORE_THRESHOLD":{"type":"#define","val":"2/3*4/3","kind":"macro","loc":"source/common/encpreprocess.c:55"},"H1ENC_AROI_UPDATE_THRESHOLD":{"type":"#define","val":"70","kind":"macro","loc":"source/common/encpreprocess.c:60"},"inputFormatMapping":{"type":"static const uint32_t","val":"{ ASIC_INPUT_YUV420PLANAR, ASIC_INPUT_YUV420SEMIPLANAR, ASIC_INPUT_YUV420SEMIPLANAR, ASIC_INPUT_YUYV422INTERLEAVED, ASIC_INPUT_UYVY422INTERLEAVED, ASIC_INPUT_RGB565, ASIC_INPUT_RGB","kind":"global","loc":"source/common/encpreprocess.c:138"},"rgb32InputSwap":{"type":"(ENCH1_INPUT_SWAP_16_RGB32 << 1) | \\ (ENCH1_INPUT_SWAP_32_RGB32 ","val":"{ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, RGB32_SWAP_STD, RGB32_SWAP_STD, RGB32_SWAP_STD, RGB32_SWAP_STD, RGB32_SWAP_BSWAP, RGB32_SWAP_BSWAP }","kind":"global","loc":"source/common/encpreprocess.c:188"},"yhist":{"type":"static void GetWbCompensation(preProcess_s * preProcess, asicDat","val":"{0}; int32_t ymax=0, ymax_cbavg=0, ymax_cravg=0, ymax_cnt=0; encOutputMbInfo_s *mbInfo; for (mb = 0; mb < mbPerFrame; mb++) { mbInfo = (encOutputMbInfo_s *)EncAsicGetMvOutput(asic,","kind":"global","loc":"source/common/encpreprocess.c:563"},"MAX_INPUT_IMAGE_WIDTH":{"type":"#define","val":"(8192)","kind":"macro","loc":"source/common/encpreprocess.h:41"}},"source/common/encasiccontroller_v2.c":{"ASIC_STATUS_FUSE":{"type":"#define","val":"0x200","kind":"macro","loc":"source/common/encasiccontroller.h:30"},"ASIC_STATUS_SLICE_READY":{"type":"#define","val":"0x100","kind":"macro","loc":"source/common/encasiccontroller.h:31"},"ASIC_STATUS_HW_TIMEOUT":{"type":"#define","val":"0x040","kind":"macro","loc":"source/common/encasiccontroller.h:32"},"ASIC_STATUS_BUFF_FULL":{"type":"#define","val":"0x020","kind":"macro","loc":"source/common/encasiccontroller.h:33"},"ASIC_STATUS_HW_RESET":{"type":"#define","val":"0x010","kind":"macro","loc":"source/common/encasiccontroller.h:34"},"ASIC_STATUS_ERROR":{"type":"#define","val":"0x008","kind":"macro","loc":"source/common/encasiccontroller.h:35"},"ASIC_STATUS_FRAME_READY":{"type":"#define","val":"0x004","kind":"macro","loc":"source/common/encasiccontroller.h:36"},"ASIC_FRAME_BUF_LUM_MAX":{"type":"#define","val":"3","kind":"macro","loc":"source/common/encasiccontroller.h:49"},"ASIC_FRAME_BUF_CHR_MAX":{"type":"#define","val":"4","kind":"macro","loc":"source/common/encasiccontroller.h:50"}},"linux_reference/ewl/ewl_x280_common.c":{"BUS_CPU_TO_ASIC":{"type":"#define BUS_CPU_TO_ASIC(address)","val":"(((address) & (~0xff000000)) | SDRAM_LM_BASE)","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.c:55"},"BIT64_TO_HIGH32":{"type":"#define BIT64_TO_HIGH32(x)","val":"((unsigned int)((x) >> 32))","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.c:60"},"INVALID_HIGH_ADDR":{"type":"#define","val":"0xffffffff","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.c:128"},"EWL_WRITE_MAX_CORRECTIONS":{"type":"#define","val":"3","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.c:580"},"EWL_GO_REG_OFFSET":{"type":"#define","val":"0x38","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.c:581"},"EWL_GO_ENABLE":{"type":"#define","val":"0x1","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.c:582"},"ewl_core_mu":{"type":"static pthread_mutex_t","val":"PTHREAD_MUTEX_INITIALIZER","kind":"global","loc":"linux_reference/ewl/ewl_x280_common.c:62"},"ewl_core_cv":{"type":"static pthread_cond_t","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"linux_reference/ewl/ewl_x280_common.c:63"},"ewl_core_cv_once":{"type":"static pthread_once_t","val":"PTHREAD_ONCE_INIT","kind":"global","loc":"linux_reference/ewl/ewl_x280_common.c:64"},"ewl_core_cv_error":{"type":"static int","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"linux_reference/ewl/ewl_x280_common.c:65"},"busTypeName":{"type":"static const char *","val":"{ \"UNKNOWN\", \"AHB\", \"OCP\", \"AXI\", \"PCI\", \"AXIAHB\", \"AXIAPB\" }","kind":"global","loc":"linux_reference/ewl/ewl_x280_common.c:125"},"synthLangName":{"type":"static const char *","val":"{ \"UNKNOWN\", \"VHDL\", \"VERILOG\" }","kind":"global","loc":"linux_reference/ewl/ewl_x280_common.c:126"},"asic_status":{"type":"volatile uint32_t","val":"0","kind":"global","loc":"linux_reference/ewl/ewl_x280_common.c:129"},"start":{"type":"struct timespec","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"linux_reference/ewl/ewl_x280_common.c:661"},"PTRACE":{"type":"#define PTRACE(fmt, ...)","val":"ENC_DBG(\"ewl\", fmt, ##__VA_ARGS__)","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.h:32"},"MEMALLOC_MODULE_PATH":{"type":"#define","val":"\"/dev/memalloc\"","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.h:53"},"ENC_MODULE_PATH":{"type":"#define","val":"\"/dev/hx280\"","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.h:57"},"EWL_MAX_CORES":{"type":"#define","val":"2","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.h:65"},"end":{"type":"extern struct timespec start,","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"linux_reference/ewl/ewl_x280_common.h:120"}},"linux_reference/ewl/ewl_x280_irq.c":{"EWL_IRQ_TABLE_SIZE":{"type":"#define","val":"128","kind":"macro","loc":"linux_reference/ewl/ewl_x280_irq.c:68"},"EWL_IRQ_SLOT_EMPTY":{"type":"#define","val":"(-1)","kind":"macro","loc":"linux_reference/ewl/ewl_x280_irq.c:69"},"EWL_IRQ_SLOT_BUSY":{"type":"#define","val":"(-2)","kind":"macro","loc":"linux_reference/ewl/ewl_x280_irq.c:70"},"EWL_IRQ_MAX_CORES":{"type":"#define","val":"TACO_ENC_MAX_CORES","kind":"macro","loc":"linux_reference/ewl/ewl_x280_irq.c:75"},"g_irq_signal":{"type":"static int","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"linux_reference/ewl/ewl_x280_irq.c:76"},"g_irq_table":{"type":"static struct ewl_irq_entry","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"linux_reference/ewl/ewl_x280_irq.c:91"},"sig_delivered":{"type":"static volatile sig_atomic_t","val":"0","kind":"global","loc":"linux_reference/ewl/ewl_x280_irq.c:178"},"end":{"type":"extern struct timespec start,","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"linux_reference/ewl/ewl_x280_common.h:120"},"elapsed_time":{"type":"static unsigned long long","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"linux_reference/ewl/ewl_x280_irq.c:364"},"PTRACE":{"type":"#define PTRACE(fmt, ...)","val":"ENC_DBG(\"ewl\", fmt, ##__VA_ARGS__)","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.h:32"},"ASIC_STATUS_ERROR":{"type":"#define","val":"0x08","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.h:39"},"ASIC_STATUS_ALL":{"type":"#define","val":"(ASIC_STATUS_SLICE_READY | ASIC_STATUS_TEST_IRQ | ASIC_STATUS_TEST_COPY_RDY | ASIC_STATUS_FRAME_READY | ASIC_STATUS_BUFF_FULL | ASIC_STATUS_","kind":"macro","loc":"linux_reference/ewl/ewl_x280_common.h:43"}},"linux_reference/kernel_module/hx280enc.c":{"ENC_HW_ID1":{"type":"#define","val":"0x62800000","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.c:75"},"ENC_HW_ID2":{"type":"#define","val":"0x72800000","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.c:76"},"ENC_HW_ID3":{"type":"#define","val":"0x82700000","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.c:77"},"ENC_HW_ID4":{"type":"#define","val":"0x82900000","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.c:78"},"ENC_HW_ID5":{"type":"#define","val":"0x48310000","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.c:79"},"ENC_SYS_REG_HIGH_ADDR":{"type":"#define","val":"0x0","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.c:81"},"ENC_SYS_REG_SHARE_MEM":{"type":"#define","val":"0x4","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.c:82"},"HIGH_ADD_VALUE":{"type":"#define HIGH_ADD_VALUE(addr)","val":"(addr + (addr << 4))","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.c:84"},"VENC_MODULE_NAME":{"type":"#define","val":"\"hx280\"","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.c:109"},"VENC_DEV_NUM_MAX":{"type":"#define","val":"2","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.c:113"},"hx280enc_major":{"type":"static int","val":"0","kind":"global","loc":"linux_reference/kernel_module/hx280enc.c:87"},"g_venc_class":{"type":"static struct class *","val":"NULL","kind":"global","loc":"linux_reference/kernel_module/hx280enc.c:114"},"g_venc_index":{"type":"static int","val":"0","kind":"global","loc":"linux_reference/kernel_module/hx280enc.c:115"},"g_venc_umap_ctx":{"type":"static struct umap_ctx *","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"linux_reference/kernel_module/hx280enc.c:116"},"g_venc_umap_attrs":{"type":"static struct umap_entry *","val":"(静态全局 · 初始 0/NULL，运行期赋值)","kind":"global","loc":"linux_reference/kernel_module/hx280enc.c:117"},"g_venc_attr_names":{"type":"static const char * const","val":"{ \"h264/frame_rate\", \"jpeg/frame_rate\" }","kind":"global","loc":"linux_reference/kernel_module/hx280enc.c:119"},"hx280enc_vm_ops":{"type":"static struct vm_operations_struct","val":"{ open:hx280enc_vm_open, close:hx280enc_vm_close, nopage:hx280enc_vm_nopage, fault:hx280enc_vm_fault, }","kind":"global","loc":"linux_reference/kernel_module/hx280enc.c:168"},"hx280enc_fops":{"type":"static struct file_operations","val":"{ mmap:hx280enc_mmap, open:hx280enc_open, release:hx280enc_release, unlocked_ioctl:hx280enc_ioctl, fasync:hx280enc_fasync, }","kind":"global","loc":"linux_reference/kernel_module/hx280enc.c:289"},"hx280enc_driver":{"type":"static struct platform_driver","val":"{ .driver = { .name = \"hx280enc\", .of_match_table = hx280enc_of_ids, .pm = HX280ENC_PM_OPS, }, .probe = hx280enc_probe, .remove = hx280enc_move }","kind":"global","loc":"linux_reference/kernel_module/hx280enc.c:487"},"PDEBUG":{"type":"#define PDEBUG(fmt, args...)","val":"pr_debug(fmt, ## args)","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.h:30"},"HX280ENC_IOC_MAGIC":{"type":"#define","val":"'k'","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.h:40"},"HX280ENC_IOCGHWOFFSET":{"type":"#define","val":"_IOR(HX280ENC_IOC_MAGIC, 3, unsigned long *)","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.h:53"},"HX280ENC_IOCGHWIOSIZE":{"type":"#define","val":"_IOR(HX280ENC_IOC_MAGIC, 4, unsigned int *)","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.h:54"},"HX280ENC_IOCSETCLK":{"type":"#define","val":"_IOW(HX280ENC_IOC_MAGIC, 9, unsigned long)","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.h:55"},"HX280ENC_IOCSETPHYHIGH":{"type":"#define","val":"_IOW(HX280ENC_IOC_MAGIC, 10, unsigned int *)","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.h:56"},"HX280ENC_IOC_MAXNR":{"type":"#define","val":"10","kind":"macro","loc":"linux_reference/kernel_module/hx280enc.h:58"}}};
/* __TAB7_SYMBOL_VALUES_END__ */
