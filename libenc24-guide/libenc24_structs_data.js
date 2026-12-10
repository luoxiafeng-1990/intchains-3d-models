// AUTO-GENERATED from local packages/libenc24 headers + linux headers (1:1 Verbatim)
window.PROJECT_STRUCT_CATEGORIES = [
  {
    "id": "all",
    "label": "全部 (56)"
  },
  {
    "id": "ta_api",
    "label": "Tier-1 统一API"
  },
  {
    "id": "h264",
    "label": "H.264 业务/DPB/RC"
  },
  {
    "id": "jpeg",
    "label": "JPEG 拼接/池"
  },
  {
    "id": "common",
    "label": "前处理/ASIC镜像"
  },
  {
    "id": "ewl",
    "label": "EWL 用户态硬件"
  },
  {
    "id": "drv",
    "label": "hwenc.ko/cdev驱动"
  },
  {
    "id": "vfs",
    "label": "VFS/dentry/inode/fasync"
  },
  {
    "id": "prim",
    "label": "内核原语 & dmabuf"
  }
];
window.PROJECT_STRUCT_DB = {
  "TaVencContext": {
    "name": "struct TaVencContext",
    "cat": "ta_api",
    "loc": "packages/libenc24/inc/ta_venc_api.h:86-94",
    "role": "taco-ffmpeg / tacocv 唯一持有的顶层不透明句柄实体：内含编码器类型与 internal.{jpeg_handle|h264_handle} + config。",
    "fields": [
      {
        "name": "type",
        "type": "TaVencType",
        "val": "编码器类型",
        "key": true
      },
      {
        "name": "internal_handle",
        "type": "void*",
        "val": "底层编码器句柄"
      },
      {
        "name": "internal",
        "type": "union { jpeg_handle_t; TacoVencHandle }",
        "val": "JPEG编码器句柄 H264编码器句柄"
      },
      {
        "name": "config",
        "type": "TaVencConfig",
        "val": "配置参数",
        "sub": "TaVencConfig",
        "key": true
      }
    ]
  },
  "TaVencConfig": {
    "name": "struct TaVencConfig",
    "cat": "ta_api",
    "loc": "packages/libenc24/inc/ta_venc_api.h:18-46",
    "role": "聚合 H.264 与 JPEG 参数：由 create_h264_encoder / create_jpeg_encoder 向下拆解至 TacoVencParam。",
    "fields": [
      {
        "name": "type",
        "type": "TaVencType",
        "val": "编码器类型",
        "key": true
      },
      {
        "name": "width",
        "type": "int",
        "val": "图像宽度"
      },
      {
        "name": "height",
        "type": "int",
        "val": "图像高度"
      },
      {
        "name": "pix_format",
        "type": "TaEncFrameType",
        "val": "像素格式"
      },
      {
        "name": "quality",
        "type": "int",
        "val": "通用参数 质量参数（JPEG: 1-100, H264: 0-51）"
      },
      {
        "name": "fps",
        "type": "int",
        "val": "帧率（H264有效）"
      },
      {
        "name": "gop",
        "type": "int",
        "val": "GOP大小（H264有效）"
      },
      {
        "name": "bitrate",
        "type": "int",
        "val": "码率（H264有效，单位bps）"
      },
      {
        "name": "color_conversion_type",
        "type": "int",
        "val": "JPEG Parameters 色彩转换类型"
      },
      {
        "name": "colorConversionCoeffA",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "colorConversionCoeffB",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "colorConversionCoeffC",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "colorConversionCoeffE",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "colorConversionCoeffF",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "is_external_mem",
        "type": "int",
        "val": "是否使用外部内存"
      },
      {
        "name": "profile",
        "type": "int",
        "val": "H264 Parameters H264 profile"
      },
      {
        "name": "level",
        "type": "int",
        "val": "H264 level"
      },
      {
        "name": "enable_preprocessing",
        "type": "int",
        "val": "是否启用预处理"
      },
      {
        "name": "rcConfig",
        "type": "H264EncRateCtrl",
        "val": "H264EncRateCtrl 成员",
        "sub": "H264EncRateCtrl",
        "key": true
      },
      {
        "name": "encConfig",
        "type": "H264EncConfig",
        "val": "H264EncConfig 成员",
        "sub": "H264EncConfig",
        "key": true
      },
      {
        "name": "preProcessingCfg",
        "type": "H264EncPreProcessingCfg",
        "val": "H264EncPreProcessingCfg 成员",
        "sub": "H264EncPreProcessingCfg"
      }
    ]
  },
  "TaVencFrame": {
    "name": "struct TaVencFrame",
    "cat": "ta_api",
    "loc": "packages/libenc24/inc/ta_venc_api.h:48-71",
    "role": "上层传入的 YUV/RGB 帧与 DMA-BUF fd (inputPoolBlkId/outputPoolBlkId) + JPEG x_offset/y_offset/stride。",
    "fields": [
      {
        "name": "pVirAddr[3]",
        "type": "uint32_t*",
        "val": "数据指针数组（Y/U/V或RGB分量）"
      },
      {
        "name": "busAddr[3]",
        "type": "uint32_t",
        "val": "uint32_t 成员",
        "key": true
      },
      {
        "name": "stride[3]",
        "type": "uint32_t",
        "val": "各分量行步长（字节；JPEG 用 stride[0]，按格式换算为像素行宽，"
      },
      {
        "name": "width",
        "type": "uint32_t",
        "val": "字节/像素：YUV420=1，YUV422及16bit RGB=2，32bit RGB=4；除不尽则报错） 帧宽度"
      },
      {
        "name": "height",
        "type": "uint32_t",
        "val": "帧高度"
      },
      {
        "name": "x_offset",
        "type": "uint32_t",
        "val": "编码区域 X 偏移（仅 JPEG，0=从左上角起编）"
      },
      {
        "name": "y_offset",
        "type": "uint32_t",
        "val": "编码区域 Y 偏移（仅 JPEG，0=从左上角起编）"
      },
      {
        "name": "pix_format",
        "type": "TaEncFrameType",
        "val": "像素格式"
      },
      {
        "name": "pts",
        "type": "uint64_t",
        "val": "显示时间戳（纳秒）"
      },
      {
        "name": "inputPoolBlkId",
        "type": "uint64_t",
        "val": "内存池ID（TACO系统）",
        "key": true
      },
      {
        "name": "outputPoolBlkId",
        "type": "uint64_t",
        "val": "输出buffer DMA fd",
        "key": true
      },
      {
        "name": "force_keyframe",
        "type": "int",
        "val": "强制关键帧（仅H264有效）"
      },
      {
        "name": "input_size",
        "type": "uint64_t",
        "val": "JPEG"
      },
      {
        "name": "input_phys_addr",
        "type": "uint64_t",
        "val": "uint64_t 成员"
      },
      {
        "name": "input_mem",
        "type": "void *",
        "val": "void * 成员"
      },
      {
        "name": "output_size",
        "type": "uint64_t",
        "val": "uint64_t 成员"
      },
      {
        "name": "output_phys_addr",
        "type": "uint64_t",
        "val": "uint64_t 成员"
      },
      {
        "name": "output_mem",
        "type": "void *",
        "val": "void * 成员"
      },
      {
        "name": "is_ffmpeg",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "q_level",
        "type": "int",
        "val": "int 成员"
      }
    ]
  },
  "TaVencStream": {
    "name": "struct TaVencStream",
    "cat": "ta_api",
    "loc": "packages/libenc24/inc/ta_venc_api.h:73-84",
    "role": "ta_venc_get_stream() 返还的帧包，_internal_stream 指向 TacoVencStream 或 TacoJencStream。",
    "fields": [
      {
        "name": "data",
        "type": "uint8_t*",
        "val": "编码数据地址",
        "key": true
      },
      {
        "name": "size",
        "type": "uint32_t",
        "val": "数据长度",
        "key": true
      },
      {
        "name": "pts",
        "type": "uint64_t",
        "val": "显示时间戳"
      },
      {
        "name": "is_keyframe",
        "type": "int",
        "val": "是否为关键帧",
        "key": true
      },
      {
        "name": "frame_type",
        "type": "int",
        "val": "帧类型（0:I, 1:P, 2:B, 3:IDR, 4:JPEG）"
      },
      {
        "name": "sequence",
        "type": "uint32_t",
        "val": "帧序列号"
      },
      {
        "name": "_internal_stream",
        "type": "void*",
        "val": "内部使用字段 内部流句柄"
      },
      {
        "name": "_enc_type",
        "type": "TaVencType",
        "val": "编码器类型"
      }
    ]
  },
  "TacoVencParam": {
    "name": "struct TacoVencParam",
    "cat": "h264",
    "loc": "packages/libenc24/inc/taco_venc_api.h:45-50",
    "role": "taco_venc_create_chn() 接收的通道参数三件套：encConfig + rcConfig + preProcessingCfg。",
    "fields": [
      {
        "name": "pixFormat",
        "type": "TaEncFrameType",
        "val": "Input pixel format"
      },
      {
        "name": "rcConfig",
        "type": "H264EncRateCtrl",
        "val": "H264EncRateCtrl 成员",
        "sub": "H264EncRateCtrl",
        "key": true
      },
      {
        "name": "encConfig",
        "type": "H264EncConfig",
        "val": "H264EncConfig 成员",
        "sub": "H264EncConfig",
        "key": true
      },
      {
        "name": "preProcessingCfg",
        "type": "H264EncPreProcessingCfg",
        "val": "H264EncPreProcessingCfg 成员",
        "sub": "H264EncPreProcessingCfg"
      }
    ]
  },
  "channel_t": {
    "name": "struct channel_t",
    "cat": "h264",
    "loc": "packages/libenc24/source/h264/taco_venc_api.c:46-56",
    "role": "保存在全局 global_context_t.channels[128] 中，持有 streamHeaders[1024] (SPS+PPS前置缓存) 与编码器状态。",
    "fields": [
      {
        "name": "chnId",
        "type": "uint32_t",
        "val": "uint32_t 成员",
        "key": true
      },
      {
        "name": "attr",
        "type": "TacoVencParam",
        "val": "TacoVencParam 成员",
        "sub": "TacoVencParam"
      },
      {
        "name": "status",
        "type": "TACO_VENC_CHN_STATUS",
        "val": "TACO_VENC_CHN_STATUS 成员"
      },
      {
        "name": "encoder",
        "type": "h264_encoder_t",
        "val": "H264 encoder instance",
        "sub": "h264_encoder_t",
        "key": true
      },
      {
        "name": "streamHeaders[1024]",
        "type": "uint8_t",
        "val": "Buffer for SPS/PPS headers",
        "key": true
      },
      {
        "name": "streamHeadersSize",
        "type": "uint32_t",
        "val": "Size of headers"
      },
      {
        "name": "framesEncoded",
        "type": "uint32_t",
        "val": "Statistics"
      },
      {
        "name": "frameCount",
        "type": "uint32_t",
        "val": "Total frame count"
      },
      {
        "name": "intraPeriodCnt",
        "type": "uint32_t",
        "val": "Current GOP frame counter"
      }
    ]
  },
  "h264_encoder_t": {
    "name": "struct h264_encoder_t",
    "cat": "h264",
    "loc": "packages/libenc24/source/h264/taco_venc_api.c:33-44",
    "role": "桥接 H264EncInst、优选核 deviceId (0/1)、inputMem/outputMem 与 lastStreamSkipped (HRD 跳帧标志)。",
    "fields": [
      {
        "name": "inst",
        "type": "H264EncInst",
        "val": "H264 encoder handle",
        "sub": "h264Instance_s",
        "key": true
      },
      {
        "name": "deviceId",
        "type": "uint32_t",
        "val": "Assigned device ID",
        "key": true
      },
      {
        "name": "inputMem",
        "type": "EWLLinearMem_t",
        "val": "Input picture buffer",
        "sub": "EWLLinearMem_t"
      },
      {
        "name": "outputMem",
        "type": "EWLLinearMem_t",
        "val": "Output stream buffer",
        "sub": "EWLLinearMem_t"
      },
      {
        "name": "initialized",
        "type": "uint32_t",
        "val": "Encoder initialized flag"
      },
      {
        "name": "streamStarted",
        "type": "uint32_t",
        "val": "Stream started flag"
      },
      {
        "name": "lastStreamSize",
        "type": "uint32_t",
        "val": "Last encoded stream size"
      },
      {
        "name": "lastStreamSkipped",
        "type": "uint32_t",
        "val": "RC skipped last encode (size 0, not a timeout)",
        "key": true
      },
      {
        "name": "lastStreamType",
        "type": "uint32_t",
        "val": "Last encoded stream type (I/P)"
      },
      {
        "name": "lastStreamPts",
        "type": "uint64_t",
        "val": "Last encoded stream PTS"
      }
    ]
  },
  "global_context_t": {
    "name": "struct global_context_t",
    "cat": "h264",
    "loc": "packages/libenc24/source/h264/taco_venc_api.c:65-69",
    "role": "进程级单例 g_ctx：托管 128 个 channel_t 槽位及 2 颗硬件核 (devices[2]) 通道负载计数。",
    "fields": [
      {
        "name": "moduleState",
        "type": "taco_venc_module_state_t",
        "val": "Module state machine"
      },
      {
        "name": "channels[MAX_CHANNELS]",
        "type": "channel_t",
        "val": "Channel management",
        "sub": "channel_t",
        "key": true
      },
      {
        "name": "devices[MAX_HW_ENCODERS]",
        "type": "device_context_t",
        "val": "Device management",
        "sub": "device_context_t",
        "key": true
      }
    ]
  },
  "device_context_t": {
    "name": "struct device_context_t",
    "cat": "h264",
    "loc": "packages/libenc24/source/h264/taco_venc_api.c:59-62",
    "role": "记录 venc0 / venc1 当前挂接的活跃 H.264 通道数，新建通道优先挑选低负载核。",
    "fields": [
      {
        "name": "deviceId",
        "type": "uint32_t",
        "val": "Hardware device ID (0 or 1)",
        "key": true
      },
      {
        "name": "channelCount",
        "type": "uint32_t",
        "val": "Current channels on this device",
        "key": true
      }
    ]
  },
  "H264EncConfig": {
    "name": "struct H264EncConfig",
    "cat": "h264",
    "loc": "packages/libenc24/inc/h264encapi.h:184-211",
    "role": "传给 H264EncInit() 的核心静态配置，决定分辨率、Level、ViewMode、参考帧数等。",
    "fields": [
      {
        "name": "streamType",
        "type": "H264EncStreamType",
        "val": "Byte stream / Plain NAL units"
      },
      {
        "name": "viewMode",
        "type": "H264EncViewMode",
        "val": "Mode of stream to be generated and"
      },
      {
        "name": "level",
        "type": "H264EncLevel",
        "val": "the corresponding amount of encoder internal frame buffers required Stream Profile will be automatically decided based on parameters: * CABAC            -> Main/High Profile, * 8x8-transform    -> High Profile, * MVC              -> Stereo High Profile"
      },
      {
        "name": "width",
        "type": "uint32_t",
        "val": "Encoded picture width in pixels, multiple of 4",
        "key": true
      },
      {
        "name": "height",
        "type": "uint32_t",
        "val": "Encoded picture height in pixels, multiple of 2",
        "key": true
      },
      {
        "name": "frameRateNum",
        "type": "uint32_t",
        "val": "The stream time scale, [1..1048575]"
      },
      {
        "name": "frameRateDenom",
        "type": "uint32_t",
        "val": "Maximum frame rate is frameRateNum/frameRateDenom"
      },
      {
        "name": "scaledWidth",
        "type": "uint32_t",
        "val": "* in frames/second. The actual frame rate will be * defined by timeIncrement of encoded pictures, * [1..frameRateNum] Optional down-scaled output picture width,"
      },
      {
        "name": "scaledHeight",
        "type": "uint32_t",
        "val": "multiple of 4. 0=disabled. [16..width] Optional down-scaled output picture height,"
      },
      {
        "name": "refFrameAmount",
        "type": "uint32_t",
        "val": "multiple of 2. [96..height] Amount of reference frame buffers, [1..2]",
        "key": true
      },
      {
        "name": "enable_pp_mode",
        "type": "int",
        "val": "* 1 = only last frame buffered, * 2 = last and long term frames buffered Enable pre-processing mode"
      },
      {
        "name": "pool_blk_id",
        "type": "uint64_t",
        "val": "Pool block ID for memory allocation"
      }
    ]
  },
  "H264EncRateCtrl": {
    "name": "struct H264EncRateCtrl",
    "cat": "h264",
    "loc": "packages/libenc24/inc/h264encapi.h:293-340",
    "role": "控制 pictureRc / mbRc / pictureSkip / hrd / hrdCpbSize / bitPerSecond / longTermPicRate。",
    "fields": [
      {
        "name": "pictureRc",
        "type": "uint32_t",
        "val": "Adjust QP between pictures, [0,1]"
      },
      {
        "name": "mbRc",
        "type": "uint32_t",
        "val": "Adjust QP inside picture, [0,1]"
      },
      {
        "name": "pictureSkip",
        "type": "uint32_t",
        "val": "Allow rate control to skip pictures, [0,1]",
        "key": true
      },
      {
        "name": "qpHdr",
        "type": "int32_t",
        "val": "QP for next encoded picture, [-1..51]"
      },
      {
        "name": "qpMin",
        "type": "uint32_t",
        "val": "* -1 = Let rate control calculate initial QP * This QP is used for all pictures if * HRD and pictureRc and mbRc are disabled * If HRD is enabled it may override this QP Minimum QP for any picture, [0..51]"
      },
      {
        "name": "qpMax",
        "type": "uint32_t",
        "val": "Maximum QP for any picture, [0..51]"
      },
      {
        "name": "bitPerSecond",
        "type": "uint32_t",
        "val": "Target bitrate in bits/second, this is",
        "key": true
      },
      {
        "name": "hrd",
        "type": "uint32_t",
        "val": "* needed if pictureRc, mbRc, pictureSkip or * hrd is enabled [10000..60000000] Hypothetical Reference Decoder model, [0,1]",
        "key": true
      },
      {
        "name": "hrdCpbSize",
        "type": "uint32_t",
        "val": "* restricts the instantaneous bitrate and * total bit amount of every coded picture. * Enabling HRD will cause tight constrains * on the operation of the rate control Size of Coded Picture Buffer in HRD (bits)"
      },
      {
        "name": "gopLen",
        "type": "uint32_t",
        "val": "Length for Group of Pictures, indicates"
      },
      {
        "name": "intraQpDelta",
        "type": "int32_t",
        "val": "* the distance of two intra pictures, * including first intra [1..300] Intra QP delta. intraQP = QP + intraQpDelta"
      },
      {
        "name": "fixedIntraQp",
        "type": "uint32_t",
        "val": "* This can be used to change the relative quality * of the Intra pictures or to lower the size * of Intra pictures. [-12..12] Fixed QP value for all Intra pictures, [0..51]"
      },
      {
        "name": "mbQpAdjustment",
        "type": "int32_t",
        "val": "* 0 = Rate control calculates intra QP. Encoder uses MAD thresholding to recognize"
      },
      {
        "name": "longTermPicRate",
        "type": "int32_t",
        "val": "* macroblocks with least details. This value is * used to adjust the QP of these macroblocks * increasing the subjective quality. [-8..7] period between long term pic refreshes"
      },
      {
        "name": "mbQpAutoBoost",
        "type": "int32_t",
        "val": "Encoder uses motion vectors and variance to"
      }
    ]
  },
  "H264EncPreProcessingCfg": {
    "name": "struct H264EncPreProcessingCfg",
    "cat": "common",
    "loc": "packages/libenc24/inc/h264encapi.h:411-430",
    "role": "配置源宽高、偏移裁剪、inputType (17种格式)、rotation (0/90/270)、色彩矩阵及防抖。",
    "fields": [
      {
        "name": "origWidth",
        "type": "uint32_t",
        "val": "Input camera picture width"
      },
      {
        "name": "origHeight",
        "type": "uint32_t",
        "val": "Input camera picture height"
      },
      {
        "name": "xOffset",
        "type": "uint32_t",
        "val": "Horizontal offset"
      },
      {
        "name": "yOffset",
        "type": "uint32_t",
        "val": "Vertical offset"
      },
      {
        "name": "inputType",
        "type": "H264EncPictureType",
        "val": "Input picture color format",
        "key": true
      },
      {
        "name": "rotation",
        "type": "H264EncPictureRotation",
        "val": "Input picture rotation",
        "key": true
      },
      {
        "name": "videoStabilization",
        "type": "uint32_t",
        "val": "Enable video stabilization",
        "key": true
      },
      {
        "name": "colorConversion",
        "type": "H264EncColorConversion",
        "val": "Define color conversion"
      },
      {
        "name": "scaledOutput",
        "type": "uint32_t",
        "val": "parameters for RGB input Enable output of down-scaled"
      },
      {
        "name": "interlacedFrame",
        "type": "uint32_t",
        "val": "encoder picture. Dimensions specified at Init. Enable input frame format"
      }
    ]
  },
  "h264Instance_s": {
    "name": "struct h264Instance_s",
    "cat": "h264",
    "loc": "packages/libenc24/source/h264/H264Instance.h:59-104",
    "role": "整个 H1 H.264 软件引擎状态机核心！包含 preProcess、rateControl、asic (regMirror[296]) 与 3 槽 picBuffer。",
    "fields": [
      {
        "name": "encStatus",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "mbPerFrame",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "mbPerRow",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "mbPerCol",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "interlaced",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "frameCnt",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "fillerNalSize",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "testId",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "numViews",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "numRefBuffsLum",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "numRefBuffsChr",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "intraSliceMap[3]",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "idrHdr",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "stream",
        "type": "stream_s",
        "val": "stream_s 成员"
      },
      {
        "name": "preProcess",
        "type": "preProcess_s",
        "val": "preProcess_s 成员",
        "sub": "preProcess_s",
        "key": true
      },
      {
        "name": "seqParameterSet",
        "type": "sps_s",
        "val": "sps_s 成员"
      },
      {
        "name": "picParameterSet",
        "type": "pps_s",
        "val": "pps_s 成员"
      },
      {
        "name": "slice",
        "type": "slice_s",
        "val": "slice_s 成员"
      },
      {
        "name": "mvc",
        "type": "mvc_s",
        "val": "mvc_s 成员"
      },
      {
        "name": "rateControl",
        "type": "h264RateControl_s",
        "val": "h264RateControl_s 成员",
        "sub": "h264RateControl_s",
        "key": true
      },
      {
        "name": "mad",
        "type": "madTable_s",
        "val": "madTable_s 成员"
      },
      {
        "name": "asic",
        "type": "asicData_s",
        "val": "asicData_s 成员",
        "sub": "asicData_s",
        "key": true
      },
      {
        "name": "input_dmabuf_fd",
        "type": "int",
        "val": "input picture buffer fd for cache flush",
        "key": true
      },
      {
        "name": "output_dmabuf_fd",
        "type": "int",
        "val": "output stream buffer fd for cache flush/refresh",
        "key": true
      },
      {
        "name": "naluOffset",
        "type": "int32_t",
        "val": "Start offset for NAL unit size table"
      },
      {
        "name": "numNalus",
        "type": "int32_t",
        "val": "Number of NAL units created"
      },
      {
        "name": "sliceReadyCbFunc",
        "type": "H264EncSliceReadyCallBackFunc",
        "val": "H264EncSliceReadyCallBackFunc 成员"
      },
      {
        "name": "pOutBuf",
        "type": "uint32_t *",
        "val": "User given stream output buffer"
      },
      {
        "name": "pAppData",
        "type": "void *",
        "val": "User given application specific data"
      },
      {
        "name": "inst",
        "type": "const void *",
        "val": "const void * 成员"
      },
      {
        "name": "picBuffer",
        "type": "picBuffer",
        "val": "picBuffer 成员",
        "sub": "picBuffer",
        "key": true
      },
      {
        "name": "vsHwData",
        "type": "HWStabData",
        "val": "HWStabData 成员"
      },
      {
        "name": "vsSwData",
        "type": "SwStbData",
        "val": "SwStbData 成员"
      },
      {
        "name": "gdrEnabled",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "gdrStart",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "gdrDuration",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "gdrCount",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "gdrAverageMBRows",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "gdrMBLeft",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "gdrFirstIntraFrame",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "devid",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      }
    ]
  },
  "preProcess_s": {
    "name": "struct preProcess_s",
    "cat": "common",
    "loc": "packages/libenc24/source/common/encpreprocess.h:43-82",
    "role": "H.264 与 JPEG 共享的图像格式/RGB交换/旋转/缩放/BT601-709/ROI 状态块。",
    "fields": [
      {
        "name": "lumWidthSrc",
        "type": "uint32_t",
        "val": "Source input image width"
      },
      {
        "name": "lumHeightSrc",
        "type": "uint32_t",
        "val": "Source input image height"
      },
      {
        "name": "lumWidth",
        "type": "uint32_t",
        "val": "Encoded image width"
      },
      {
        "name": "lumHeight",
        "type": "uint32_t",
        "val": "Encoded image height"
      },
      {
        "name": "scaledWidth",
        "type": "uint32_t",
        "val": "Scaled output image width"
      },
      {
        "name": "scaledHeight",
        "type": "uint32_t",
        "val": "Scaled output image height"
      },
      {
        "name": "horOffsetSrc",
        "type": "uint32_t",
        "val": "Encoded frame offset, reference is ..."
      },
      {
        "name": "verOffsetSrc",
        "type": "uint32_t",
        "val": "...top  left corner of source image"
      },
      {
        "name": "inputFormat",
        "type": "uint32_t",
        "val": "uint32_t 成员",
        "key": true
      },
      {
        "name": "rotation",
        "type": "uint32_t",
        "val": "uint32_t 成员",
        "key": true
      },
      {
        "name": "videoStab",
        "type": "uint32_t",
        "val": "uint32_t 成员",
        "key": true
      },
      {
        "name": "scaledOutput",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "colorConversionType",
        "type": "uint32_t",
        "val": "0 = bt601, 1 = bt709, 2 = user defined"
      },
      {
        "name": "colorConversionCoeffA",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "colorConversionCoeffB",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "colorConversionCoeffC",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "colorConversionCoeffE",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "colorConversionCoeffF",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "adaptiveRoi",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "adaptiveRoiColor",
        "type": "int32_t",
        "val": "Color temperature -10..10 = 2000K..5000K"
      },
      {
        "name": "adaptiveRoiMotion",
        "type": "int32_t",
        "val": "Motion sensitivity -10..10"
      },
      {
        "name": "prevMapCount",
        "type": "uint32_t",
        "val": "How many frames previous map is used in."
      },
      {
        "name": "intra",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "mvFrames",
        "type": "uint32_t",
        "val": "How many frames mvMap is counted for."
      },
      {
        "name": "cbComp",
        "type": "uint32_t",
        "val": "Chroma compensation for white balance fix."
      },
      {
        "name": "crComp",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "boxw",
        "type": "uint32_t",
        "val": "Filter box dimensions."
      },
      {
        "name": "boxh",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "skinMap[2]",
        "type": "uint8_t *",
        "val": "Skin MBs before/after filtering"
      },
      {
        "name": "roiSegmentMap[3]",
        "type": "uint8_t *",
        "val": "MB maps, 0=curr, 1=prev, 2=curr expanded"
      },
      {
        "name": "roiMbCount[3]",
        "type": "uint32_t",
        "val": "Amount of MBs in each of above maps"
      },
      {
        "name": "mvMap",
        "type": "int32_t *",
        "val": "Motion map based on MB MVs"
      },
      {
        "name": "scoreMap",
        "type": "uint8_t *",
        "val": "Skin + motion score for each MB"
      },
      {
        "name": "roiUpdate",
        "type": "uint32_t",
        "val": "AROI calculation has updated roiSegmentMap[2]"
      },
      {
        "name": "roiCoded",
        "type": "uint32_t",
        "val": "The new ROI map has been coded to stream"
      },
      {
        "name": "interlacedFrame",
        "type": "uint32_t",
        "val": "Enable interlaced frame input"
      },
      {
        "name": "bottomField",
        "type": "uint32_t",
        "val": "Current picture is interlaced bottom field"
      }
    ]
  },
  "h264RateControl_s": {
    "name": "struct h264RateControl_s",
    "cat": "h264",
    "loc": "packages/libenc24/source/h264/H264RateControl.h:80-139",
    "role": "维护 virtualBuffer 漏桶、linReg R-Q 曲线、qpHdr 与 PicSkip 决策。",
    "fields": [
      {
        "name": "picRc",
        "type": "true_e",
        "val": "true_e 成员"
      },
      {
        "name": "mbRc",
        "type": "true_e",
        "val": "Mb header qp can vary, check point rc"
      },
      {
        "name": "picSkip",
        "type": "true_e",
        "val": "Frame Skip enable",
        "key": true
      },
      {
        "name": "hrd",
        "type": "true_e",
        "val": "HRD restrictions followed or not",
        "key": true
      },
      {
        "name": "fillerIdx",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "mbPerPic",
        "type": "int32_t",
        "val": "Number of macroblock per picture"
      },
      {
        "name": "mbRows",
        "type": "int32_t",
        "val": "MB rows in picture"
      },
      {
        "name": "coeffCntMax",
        "type": "int32_t",
        "val": "Number of coeff per picture"
      },
      {
        "name": "nonZeroCnt",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "srcPrm",
        "type": "int32_t",
        "val": "Source parameter"
      },
      {
        "name": "qpSum",
        "type": "int32_t",
        "val": "Qp sum counter"
      },
      {
        "name": "sliceTypeCur",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "sliceTypePrev",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "frameCoded",
        "type": "true_e",
        "val": "Pic coded information"
      },
      {
        "name": "fixedQp",
        "type": "int32_t",
        "val": "Pic header qp when fixed"
      },
      {
        "name": "qpHdr",
        "type": "int32_t",
        "val": "Pic header qp of current voded picture"
      },
      {
        "name": "qpMin",
        "type": "int32_t",
        "val": "Pic header minimum qp, user set"
      },
      {
        "name": "qpMax",
        "type": "int32_t",
        "val": "Pic header maximum qp, user set"
      },
      {
        "name": "qpHdrPrev",
        "type": "int32_t",
        "val": "Pic header qp of previous coded picture"
      },
      {
        "name": "qpLastCoded",
        "type": "int32_t",
        "val": "Quantization parameter of last coded mb"
      },
      {
        "name": "qpTarget",
        "type": "int32_t",
        "val": "Target quantrization parameter"
      },
      {
        "name": "estTimeInc",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "outRateNum",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "outRateDenom",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "gDelaySum",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "gInitialDelay",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "gInitialDoffs",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "qpCtrl",
        "type": "h264QpCtrl_s",
        "val": "h264QpCtrl_s 成员",
        "sub": "h264QpCtrl_s"
      },
      {
        "name": "virtualBuffer",
        "type": "h264VirtualBuffer_s",
        "val": "h264VirtualBuffer_s 成员",
        "sub": "h264VirtualBuffer_s",
        "key": true
      },
      {
        "name": "sei",
        "type": "sei_s",
        "val": "sei_s 成员"
      },
      {
        "name": "gBufferMax",
        "type": "int32_t gBufferMin,",
        "val": "int32_t gBufferMin, 成员"
      },
      {
        "name": "linReg",
        "type": "linReg_s",
        "val": "new rate control Data for R-Q model for inter frames",
        "sub": "linReg_s"
      },
      {
        "name": "rError",
        "type": "linReg_s",
        "val": "Rate prediction error for inter frames(bits)",
        "sub": "linReg_s"
      },
      {
        "name": "intra",
        "type": "linReg_s",
        "val": "Data for intra frames",
        "sub": "linReg_s"
      },
      {
        "name": "intraError",
        "type": "linReg_s",
        "val": "Prediction error for intra frames",
        "sub": "linReg_s"
      },
      {
        "name": "gop",
        "type": "linReg_s",
        "val": "Data for GOP",
        "sub": "linReg_s"
      },
      {
        "name": "targetPicSize",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "frameBitCnt",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "sumQp",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "sumBitrateError",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "sumFrameError",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "gopQpSum",
        "type": "int32_t",
        "val": "for gop rate control Sum of current GOP inter frame QPs"
      },
      {
        "name": "gopQpDiv",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "gopBitCnt",
        "type": "int32_t",
        "val": "Current GOP bit count so far"
      },
      {
        "name": "gopAvgBitCnt",
        "type": "int32_t",
        "val": "Previous GOP average bit count"
      },
      {
        "name": "frameCnt",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "gopLen",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "windowLen",
        "type": "int32_t",
        "val": "Bitrate window which tries to match target"
      },
      {
        "name": "intraInterval",
        "type": "int32_t",
        "val": "Distance between two previous I-frames"
      },
      {
        "name": "intraIntervalCtr",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "intraQpDelta",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "fixedIntraQp",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "mbQpAdjustment[3]",
        "type": "int32_t",
        "val": "QP delta for MAD macroblock QP adjustment"
      },
      {
        "name": "longTermPicRate",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "mbQpAutoBoost",
        "type": "int32_t",
        "val": "int32_t 成员"
      }
    ]
  },
  "h264VirtualBuffer_s": {
    "name": "struct h264VirtualBuffer_s",
    "cat": "h264",
    "loc": "packages/libenc24/source/h264/H264RateControl.h:58-78",
    "role": "bucketFullness 超出 bufferSize 阈值时触发 PicSkip() 丢帧保护带宽不爆仓！",
    "fields": [
      {
        "name": "bufferSize",
        "type": "int32_t",
        "val": "size of the virtual buffer",
        "key": true
      },
      {
        "name": "bitRate",
        "type": "int32_t",
        "val": "input bit rate per second"
      },
      {
        "name": "bitPerPic",
        "type": "int32_t",
        "val": "average number of bits per picture"
      },
      {
        "name": "picTimeInc",
        "type": "int32_t",
        "val": "timeInc since last coded picture"
      },
      {
        "name": "timeScale",
        "type": "int32_t",
        "val": "input frame rate numerator"
      },
      {
        "name": "unitsInTic",
        "type": "int32_t",
        "val": "input frame rate denominator"
      },
      {
        "name": "virtualBitCnt",
        "type": "int32_t",
        "val": "virtual (channel) bit count"
      },
      {
        "name": "realBitCnt",
        "type": "int32_t",
        "val": "real bit count"
      },
      {
        "name": "bufferOccupancy",
        "type": "int32_t",
        "val": "number of bits in the buffer"
      },
      {
        "name": "skipFrameTarget",
        "type": "int32_t",
        "val": "how many frames should be skipped in a row"
      },
      {
        "name": "skippedFrames",
        "type": "int32_t",
        "val": "how many frames have been skipped in a row",
        "key": true
      },
      {
        "name": "nonZeroTarget",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "bucketFullness",
        "type": "int32_t",
        "val": "Leaky Bucket fullness",
        "key": true
      },
      {
        "name": "bucketLevel",
        "type": "int32_t",
        "val": "Leaky Bucket fullness + virtualBitCnt"
      },
      {
        "name": "windowRem",
        "type": "int32_t",
        "val": "new rate control"
      },
      {
        "name": "seconds",
        "type": "int32_t",
        "val": "Full seconds elapsed"
      },
      {
        "name": "averageBitRate",
        "type": "int32_t",
        "val": "This buffer average bitrate for full seconds"
      }
    ]
  },
  "h264QpCtrl_s": {
    "name": "struct h264QpCtrl_s",
    "cat": "h264",
    "loc": "packages/libenc24/source/h264/H264RateControl.h:47-55",
    "role": "统计帧内检查点累积比特误差，动态加减后续宏块 QP。",
    "fields": [
      {
        "name": "wordError[CTRL_LEVELS]",
        "type": "int32_t",
        "val": "Check point error bit"
      },
      {
        "name": "qpChange[CTRL_LEVELS]",
        "type": "int32_t",
        "val": "Check point qp difference"
      },
      {
        "name": "wordCntTarget[CHECK_POINTS_MAX]",
        "type": "int32_t",
        "val": "Required bit count"
      },
      {
        "name": "wordCntPrev[CHECK_POINTS_MAX]",
        "type": "int32_t",
        "val": "Real bit count"
      },
      {
        "name": "checkPointDistance",
        "type": "int32_t",
        "val": "int32_t 成员"
      },
      {
        "name": "checkPoints",
        "type": "int32_t",
        "val": "int32_t 成员",
        "key": true
      }
    ]
  },
  "linReg_s": {
    "name": "struct linReg_s",
    "cat": "h264",
    "loc": "packages/libenc24/source/h264/H264RateControl.h:36-45",
    "role": "保存近几帧码率误差与量化步长，预测下帧起始 QP。",
    "fields": [
      {
        "name": "a1",
        "type": "int32_t",
        "val": "model parameter",
        "key": true
      },
      {
        "name": "a2",
        "type": "int32_t",
        "val": "model parameter",
        "key": true
      },
      {
        "name": "qp_prev",
        "type": "int32_t",
        "val": "previous QP"
      },
      {
        "name": "qs[RC_TABLE_LENGTH+1]",
        "type": "int32_t",
        "val": "quantization step size"
      },
      {
        "name": "bits[RC_TABLE_LENGTH+1]",
        "type": "int32_t",
        "val": "Number of bits needed to code residual"
      },
      {
        "name": "pos",
        "type": "int32_t",
        "val": "current position"
      },
      {
        "name": "len",
        "type": "int32_t",
        "val": "current lenght"
      },
      {
        "name": "zero_div",
        "type": "int32_t",
        "val": "a1 divisor is 0"
      }
    ]
  },
  "picBuffer": {
    "name": "struct picBuffer",
    "cat": "h264",
    "loc": "packages/libenc24/source/h264/H264PictureBuffer.h:59-66",
    "role": "管理 refPic[3] (重建写槽 cur_pic 与参考读槽 last_pic 绝不碰撞) 及历史上引发 <stdbool.h> 1B 塌缩 Bug 的核心布局。",
    "fields": [
      {
        "name": "size",
        "type": "int32_t",
        "val": "Amount of allocated reference pictures"
      },
      {
        "name": "input",
        "type": "picture",
        "val": "Input picture",
        "sub": "picture"
      },
      {
        "name": "refPic[BUFFER_SIZE + 1]",
        "type": "refPic",
        "val": "Reference picture store",
        "sub": "refPic",
        "key": true
      },
      {
        "name": "refPicList[BUFFER_SIZE]",
        "type": "refPic",
        "val": "Reference picture list",
        "sub": "refPic"
      },
      {
        "name": "cur_pic",
        "type": "refPic *",
        "val": "Pointer to picture under reconstruction",
        "sub": "refPic",
        "key": true
      },
      {
        "name": "last_pic",
        "type": "refPic *",
        "val": "Last picture",
        "sub": "refPic",
        "key": true
      }
    ]
  },
  "refPic": {
    "name": "struct refPic",
    "cat": "h264",
    "loc": "packages/libenc24/source/h264/H264PictureBuffer.h:43-57",
    "role": "basetype.h 把 bool 定义为 4B enum，而 <stdbool.h> 定义为 1B _Bool！7 个标志位曾从 28B 塌缩为 8B 导致 refPic 指针错位崩溃，现统一锁定为 uint32_t 4B。",
    "fields": [
      {
        "name": "picture",
        "type": "picture",
        "val": "Image data",
        "sub": "picture",
        "key": true
      },
      {
        "name": "poc",
        "type": "int32_t",
        "val": "Picture order count"
      },
      {
        "name": "i_frame",
        "type": "uint32_t",
        "val": "uint32_t 4B锁定 (原bool ABI雷区!)",
        "key": true
      },
      {
        "name": "p_frame",
        "type": "uint32_t",
        "val": "P frame, intra and inter mb"
      },
      {
        "name": "show",
        "type": "uint32_t",
        "val": "Frame is for display (showFrame flag)"
      },
      {
        "name": "ipf",
        "type": "uint32_t",
        "val": "Frame is immediately previous frame"
      },
      {
        "name": "arf",
        "type": "uint32_t",
        "val": "Frame is altref frame"
      },
      {
        "name": "grf",
        "type": "uint32_t",
        "val": "Frame is golden frame"
      },
      {
        "name": "search",
        "type": "uint32_t",
        "val": "Frame is used for motion estimation"
      },
      {
        "name": "refPic",
        "type": "struct refPic *",
        "val": "Back reference pointer to itself",
        "sub": "refPic",
        "key": true
      }
    ]
  },
  "picture": {
    "name": "struct picture",
    "cat": "h264",
    "loc": "packages/libenc24/source/h264/H264PictureBuffer.h:34-41",
    "role": "存储内部参考缓冲宽/高及 Y(lum)/Cb(cb) 总线低32位地址。",
    "fields": [
      {
        "name": "lumWidth",
        "type": "int32_t",
        "val": "Width of *lum"
      },
      {
        "name": "lumHeight",
        "type": "int32_t",
        "val": "Height of *lum"
      },
      {
        "name": "chWidth",
        "type": "int32_t",
        "val": "Width of *cb and *cr"
      },
      {
        "name": "chHeight",
        "type": "int32_t",
        "val": "Height of *cb and *cr"
      },
      {
        "name": "lum",
        "type": "uint32_t",
        "val": "uint32_t 成员",
        "key": true
      },
      {
        "name": "cb",
        "type": "uint32_t",
        "val": "uint32_t 成员",
        "key": true
      }
    ]
  },
  "asicData_s": {
    "name": "struct asicData_s",
    "cat": "common",
    "loc": "packages/libenc24/source/common/encasiccontroller.h:318-332",
    "role": "封装 hw 影子寄存器阵 regs、重建图像 YUV、CABAC 上下文、MV 与分段表物理缓冲，由 EncAsicFrameStart 写入 MMIO。",
    "fields": [
      {
        "name": "ewl",
        "type": "const void *",
        "val": "const void * 成员",
        "sub": "hx280ewl_t",
        "key": true
      },
      {
        "name": "regs",
        "type": "regValues_s",
        "val": "regValues_s 成员"
      },
      {
        "name": "internalImageLuma[ASIC_FRAME_BUF_LUM_MAX]",
        "type": "EWLLinearMem_t",
        "val": "EWLLinearMem_t 成员",
        "sub": "EWLLinearMem_t",
        "key": true
      },
      {
        "name": "internalImageChroma[ASIC_FRAME_BUF_CHR_MAX]",
        "type": "EWLLinearMem_t",
        "val": "EWLLinearMem_t 成员",
        "sub": "EWLLinearMem_t"
      },
      {
        "name": "scaledImage",
        "type": "EWLLinearMem_t",
        "val": "EWLLinearMem_t 成员",
        "sub": "EWLLinearMem_t"
      },
      {
        "name": "cabacCtx",
        "type": "EWLLinearMem_t",
        "val": "EWLLinearMem_t 成员",
        "sub": "EWLLinearMem_t"
      },
      {
        "name": "mvOutput",
        "type": "EWLLinearMem_t",
        "val": "EWLLinearMem_t 成员",
        "sub": "EWLLinearMem_t"
      },
      {
        "name": "probCount",
        "type": "EWLLinearMem_t",
        "val": "EWLLinearMem_t 成员",
        "sub": "EWLLinearMem_t"
      },
      {
        "name": "segmentMap",
        "type": "EWLLinearMem_t",
        "val": "EWLLinearMem_t 成员",
        "sub": "EWLLinearMem_t"
      },
      {
        "name": "sizeTblSize",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "sizeTbl",
        "type": "EWLLinearMem_t",
        "val": "EWLLinearMem_t 成员",
        "sub": "EWLLinearMem_t"
      },
      {
        "name": "traceRecon",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      }
    ]
  },
  "jpeg_handle_t": {
    "name": "struct jpeg_handle_t",
    "cat": "jpeg",
    "loc": "packages/libenc24/inc/taco_jenc_api.h:6-13",
    "role": "encoder 指向 jpegInstance_s；jfifSize 返回本帧真实 JPEG 字节数（即使 jpeg_config.output_size 为输入只读上限）。",
    "fields": [
      {
        "name": "encoder",
        "type": "const void *",
        "val": "编码器句柄",
        "sub": "jpegInstance_s",
        "key": true
      },
      {
        "name": "output_buffer",
        "type": "uint8_t *",
        "val": "输出缓冲区"
      },
      {
        "name": "output_size",
        "type": "uint32_t",
        "val": "输出缓冲区大小(仅 FFmpeg 路径: 映射长度, 供 munmap 使用)"
      },
      {
        "name": "jfifSize",
        "type": "uint32_t",
        "val": "本帧编码产出的 JFIF 字节数(encode 成功后由库写入, 两条接口路径通用)",
        "key": true
      },
      {
        "name": "output_blk_id",
        "type": "uint32_t",
        "val": "输出块ID"
      },
      {
        "name": "output_dedicated",
        "type": "uint32_t",
        "val": "1=本帧专属分配（释放走close），0=来自池（释放走Push）",
        "key": true
      }
    ]
  },
  "jpeg_config_t": {
    "name": "struct jpeg_config_t",
    "cat": "jpeg",
    "loc": "packages/libenc24/inc/taco_jenc_api.h:21-45",
    "role": "含 input_phys_addr / output_phys_addr (unsigned long long 高32位检查关键字段)、offset 与量化等级。",
    "fields": [
      {
        "name": "width",
        "type": "int",
        "val": "图像宽度（编码宽度 codingWidth）"
      },
      {
        "name": "height",
        "type": "int",
        "val": "图像高度（编码高度 codingHeight）"
      },
      {
        "name": "input_width",
        "type": "int",
        "val": "输入内存行宽（stride，像素），0=取 width；须 16 对齐",
        "key": true
      },
      {
        "name": "input_height",
        "type": "int",
        "val": "输入内存行数，0=取 height"
      },
      {
        "name": "x_offset",
        "type": "int",
        "val": "编码区域相对输入左上角的偏移（像素）"
      },
      {
        "name": "y_offset",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "input_phys_addr",
        "type": "unsigned long long",
        "val": "unsigned long long 成员",
        "key": true
      },
      {
        "name": "input_mem",
        "type": "void *",
        "val": "输入内存"
      },
      {
        "name": "input_size",
        "type": "int",
        "val": "输入内存大小"
      },
      {
        "name": "output_phys_addr",
        "type": "unsigned long long",
        "val": "unsigned long long 成员",
        "key": true
      },
      {
        "name": "output_mem",
        "type": "void *",
        "val": "输出内存"
      },
      {
        "name": "output_size",
        "type": "int",
        "val": "输出缓冲区容量(纯输入, 库只读不写; 编码结果大小见 handle->jfifSize)"
      },
      {
        "name": "frame_type",
        "type": "TaEncFrameType",
        "val": "输入帧类型"
      },
      {
        "name": "q_level",
        "type": "int",
        "val": "量化表等级"
      },
      {
        "name": "inputPoolBlkId",
        "type": "uint64_t",
        "val": "Memory pool ID (for TACO system buffers)"
      },
      {
        "name": "outputPoolBlkId",
        "type": "uint64_t",
        "val": "Output buffer DMA fd (for cache sync)"
      },
      {
        "name": "colorConversionType",
        "type": "int",
        "val": "0 - BT.601 1 - BT.709 2 - User defined, coeffs defined"
      },
      {
        "name": "colorConversionCoeffA",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "colorConversionCoeffB",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "colorConversionCoeffC",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "colorConversionCoeffE",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "colorConversionCoeffF",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "is_ffmpeg",
        "type": "int",
        "val": "int 成员"
      }
    ]
  },
  "jpegInstance_s": {
    "name": "struct jpegInstance_s",
    "cat": "jpeg",
    "loc": "packages/libenc24/source/jpeg/EncJpegInstance.h:57-69",
    "role": "持 preProcess (支持与 H.264 共用前处理)、asic (regMirror + EWL)、以及 ffmpeg 专用 output_dmabuf_fd。",
    "fields": [
      {
        "name": "encStatus",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "stream",
        "type": "stream_s",
        "val": "stream_s 成员"
      },
      {
        "name": "preProcess",
        "type": "preProcess_s",
        "val": "preProcess_s 成员",
        "sub": "preProcess_s",
        "key": true
      },
      {
        "name": "jpeg",
        "type": "jpegData_s",
        "val": "jpegData_s 成员"
      },
      {
        "name": "asic",
        "type": "asicData_s",
        "val": "asicData_s 成员",
        "sub": "asicData_s",
        "key": true
      },
      {
        "name": "inst",
        "type": "const void *",
        "val": "used as checksum"
      },
      {
        "name": "output_dmabuf_fd",
        "type": "int",
        "val": "ffmpeg output buffer fd for header writeback",
        "key": true
      },
      {
        "name": "qLevel",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "qTableLumaSrc",
        "type": "const uint8_t *",
        "val": "user table pointers from last updateQTable"
      },
      {
        "name": "qTableChromaSrc",
        "type": "const uint8_t *",
        "val": "const uint8_t * 成员"
      }
    ]
  },
  "JpegEncPool": {
    "name": "struct JpegEncPool",
    "cat": "jpeg",
    "loc": "packages/libenc24/source/jpeg/taco_jenc_interface.c:70-78",
    "role": "全局单例静态结构 g_enc_pool：预创建双核 JPEG 编码器实例队列，配合 pthread_mutex_t / pthread_cond_t 实现并发调度与引用计数回收。",
    "fields": [
      {
        "name": "mutex",
        "type": "pthread_mutex_t",
        "val": "互斥锁：保护 core_ids[] 队列出队/入队及初始化计数"
      },
      {
        "name": "cond",
        "type": "pthread_cond_t",
        "val": "条件变量：双核实例全部忙碌 (count==0) 时阻塞等待归还"
      },
      {
        "name": "core_ids[TACO_ENC_MAX_CORES]",
        "type": "int",
        "val": "空闲可用核 ID 队列 (Core 0 / Core 1)",
        "key": true
      },
      {
        "name": "count",
        "type": "int",
        "val": "当前队列内空闲可调度实例数 (0..2)",
        "key": true
      },
      {
        "name": "instances[TACO_ENC_MAX_CORES]",
        "type": "jpeg_handle_t",
        "val": "预创建的双核 JpegEnc 实例句柄数组",
        "sub": "jpeg_handle_t",
        "key": true
      },
      {
        "name": "initialized",
        "type": "int",
        "val": "池是否已完成预分配初始化 (0/1)"
      },
      {
        "name": "ref_count",
        "type": "int",
        "val": "活跃会话引用计数；归零后由 jpeg_pool_cleanup() 销毁"
      }
    ]
  },
  "DmabufHeapMemPool": {
    "name": "class DmabufHeapMemPool",
    "cat": "ewl",
    "loc": "packages/libdmabufheap/include/BufferAllocator/BufferAllocator.h:557-634 & BufferAllocator.cpp:132-179",
    "role": "g_dma_pool 真实实现类：在用户态构造 for 循环调用 16 次 allocator.Alloc(\"carveout-heap-cacheable\", 4 MB) 预分配 16 个独立 dma_buf fd 存入 ring_[16]，以 head_/tail_ 原子游标和 sem_t 实现无分配热路径 Pop()/Push()。",
    "fields": [
      {
        "name": "ring_",
        "type": "std::vector<int>",
        "val": "容量 16 的环形 fd 数组：每格存放 1 个独立 4 MB carveout-heap-cacheable dma_buf fd (-1 表示已弹出空槽)",
        "key": true
      },
      {
        "name": "capacity_",
        "type": "const size_t",
        "val": "环形缓冲区固定容量 (taco_jenc g_dma_pool = 16 个 4 MB dma_buf)",
        "key": true
      },
      {
        "name": "head_",
        "type": "alignas(64) std::atomic<size_t>",
        "val": "生产者 Push 写入游标 (归还 fd 到环形队列)"
      },
      {
        "name": "tail_",
        "type": "alignas(64) std::atomic<size_t>",
        "val": "消费者 Pop 读取游标 (单帧 JPEG 编码弹出复用 fd)"
      },
      {
        "name": "items_",
        "type": "sem_t",
        "val": "可用 dma_buf fd 计数信号量 (构造初值=16；Pop 前 sem_wait，Push 后 sem_post)",
        "key": true
      },
      {
        "name": "slots_",
        "type": "sem_t",
        "val": "空闲环形槽位计数信号量 (构造初值=0；Push 前 sem_wait，Pop 后 sem_post)",
        "key": true
      }
    ]
  },
  "hx280ewl_t": {
    "name": "struct hx280ewl_t",
    "cat": "ewl",
    "loc": "packages/libenc24/linux_reference/ewl/ewl_x280_common.h:69-98",
    "role": "持有 /dev/mem fd (直映 pRegBases[2] 绕开 drv_mmap=-EINVAL)、双核 /dev/hx280N fd、SysV semids (0x8070/0x8080) 与 irq_eventfds[2]！",
    "fields": [
      {
        "name": "clientType",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "fd_mem",
        "type": "int",
        "val": "/dev/mem",
        "key": true
      },
      {
        "name": "fd_enc",
        "type": "int",
        "val": "/dev/hx280 of the core reserved for this job"
      },
      {
        "name": "fd_memalloc",
        "type": "int",
        "val": "/dev/memalloc"
      },
      {
        "name": "allocator",
        "type": "BufferAllocator*",
        "val": "DMA-BUF allocator"
      },
      {
        "name": "phy_high_addr",
        "type": "unsigned int",
        "val": "unsigned int 成员"
      },
      {
        "name": "regSize",
        "type": "uint32_t",
        "val": "IO mem size of the active core"
      },
      {
        "name": "regBase",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "pRegBase",
        "type": "volatile uint32_t *",
        "val": "IO mem base of the active core"
      },
      {
        "name": "semid",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "sigio_needed",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "core_id",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "asic_status",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "go_write_err",
        "type": "uint32_t",
        "val": "GO launch read-back mismatch: HW aborted, wait must fail fast",
        "key": true
      },
      {
        "name": "irq_eventfd",
        "type": "int",
        "val": "per-instance eventfd; IRQ signal handler writes 1, EWLWaitHwRdy poll/read"
      },
      {
        "name": "ncores",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "preferred_core",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "sigio_tid",
        "type": "uint32_t",
        "val": "last thread that armed FASYNC on the active fd"
      },
      {
        "name": "fd_encs[EWL_MAX_CORES]",
        "type": "int",
        "val": "int 成员",
        "key": true
      },
      {
        "name": "semids[EWL_MAX_CORES]",
        "type": "int",
        "val": "int 成员",
        "key": true
      },
      {
        "name": "irq_eventfds[EWL_MAX_CORES]",
        "type": "int",
        "val": "int 成员",
        "key": true
      },
      {
        "name": "regBases[EWL_MAX_CORES]",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "regSizes[EWL_MAX_CORES]",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "pRegBases[EWL_MAX_CORES]",
        "type": "volatile uint32_t *",
        "val": "volatile uint32_t * 成员",
        "key": true
      }
    ]
  },
  "EWLLinearMem_t": {
    "name": "struct EWLLinearMem_t",
    "cat": "ewl",
    "loc": "packages/libenc24/inc/ewl.h:79-90",
    "role": "USE_TACOSYS 模式下用 uint64_t phyAddress 突破 4GB 寻址并用 dmabuf_fd 做 cache flush；busAddress 为低 32 位偏移或 DMA 地址。",
    "fields": [
      {
        "name": "virtualAddress",
        "type": "uint32_t *",
        "val": "uint32_t * 成员",
        "key": true
      },
      {
        "name": "busAddress",
        "type": "uint32_t",
        "val": "uint32_t 成员",
        "key": true
      },
      {
        "name": "size",
        "type": "uint32_t",
        "val": "uint32_t 成员"
      },
      {
        "name": "phyAddress",
        "type": "unsigned long",
        "val": "unsigned long 成员",
        "key": true
      },
      {
        "name": "phyAddress",
        "type": "uint64_t",
        "val": "uint64_t 成员",
        "key": true
      },
      {
        "name": "dmabuf_fd",
        "type": "int",
        "val": "dmabuf fd for cache sync; -1 = none, owned by library",
        "key": true
      }
    ]
  },
  "hx280enc_t": {
    "name": "struct hx280enc_t",
    "cat": "drv",
    "loc": "packages/libenc24/linux_reference/kernel_module/hx280enc.c:92-106",
    "role": "每次 probe() 实例化一份 hx280enc_t：内嵌 cdev (经 container_of 在 open 中取回)、iobaseaddr (0xc900_0000 / 0xc910_0000 [1.172 KB])、sysreg (0xc9f0_0020 / 0xc9f0_0420 高4位页窗) 与 async_queue。",
    "fields": [
      {
        "name": "cdev",
        "type": "struct cdev",
        "val": "struct cdev 成员",
        "sub": "cdev",
        "key": true
      },
      {
        "name": "devt",
        "type": "dev_t",
        "val": "dev_t 成员",
        "key": true
      },
      {
        "name": "buffer",
        "type": "char *",
        "val": "char * 成员"
      },
      {
        "name": "buffsize",
        "type": "unsigned int",
        "val": "unsigned int 成员"
      },
      {
        "name": "iobaseaddr",
        "type": "unsigned long",
        "val": "unsigned long 成员"
      },
      {
        "name": "iosize",
        "type": "unsigned int",
        "val": "unsigned int 成员"
      },
      {
        "name": "hwregs",
        "type": "volatile uint8_t *",
        "val": "volatile uint8_t * 成员"
      },
      {
        "name": "sysreg",
        "type": "volatile uint8_t *",
        "val": "volatile uint8_t * 成员",
        "key": true
      },
      {
        "name": "irq",
        "type": "unsigned int",
        "val": "unsigned int 成员",
        "key": true
      },
      {
        "name": "async_queue",
        "type": "struct fasync_struct *",
        "val": "struct fasync_struct * 成员",
        "sub": "fasync_struct",
        "key": true
      },
      {
        "name": "dev",
        "type": "struct device *",
        "val": "struct device * 成员",
        "sub": "device"
      },
      {
        "name": "bus_clk",
        "type": "struct clk*",
        "val": "struct clk* 成员"
      }
    ]
  },
  "fasync_struct": {
    "name": "struct fasync_struct",
    "cat": "vfs",
    "loc": "linux/include/linux/fs.h:1081-1088",
    "role": "F_SETSIG 异步信号链表节点：hx280enc_isr 触发 kill_fasync(&async_queue, SIGIO, POLL_IN) 时内核遍历它把 fd 填入 siginfo.si_fd。",
    "fields": [
      {
        "name": "fa_lock",
        "type": "rwlock_t",
        "val": "rwlock_t 成员"
      },
      {
        "name": "magic",
        "type": "int",
        "val": "int 成员"
      },
      {
        "name": "fa_fd",
        "type": "int",
        "val": "kill_fasync() 附带的 si_fd 供 sig_handler_irq 精准查 eventfd！",
        "key": true
      },
      {
        "name": "fa_next",
        "type": "struct fasync_struct *",
        "val": "singly linked list",
        "sub": "fasync_struct"
      },
      {
        "name": "fa_file",
        "type": "struct file *",
        "val": "struct file * 成员",
        "sub": "file",
        "key": true
      },
      {
        "name": "fa_rcu",
        "type": "struct rcu_head",
        "val": "struct rcu_head 成员"
      }
    ]
  },
  "kobj_map": {
    "cat": "drv",
    "name": "struct kobj_map (全局 cdev_map 实体)",
    "loc": "linux/drivers/base/map.c:19-30 & fs/char_dev.c:28",
    "role": "字符设备号到 struct cdev 的全局哈希映射表。这里面只按 MAJOR(dev)%255 与 32 位 dev_t 整数路由，不存 /dev 路径字符串。",
    "fields": [
      {
        "type": "struct probe *",
        "name": "probes[255]",
        "key": true,
        "sub": "probe",
        "subLbl": "▸ 展开 struct probe",
        "val": "255 个桶头链表数组 (按 MAJOR(dev)%255 分桶；hwenc 动态主号如 M249 与 /dev/mem M1 均挂于此)"
      },
      {
        "type": "struct mutex *",
        "name": "lock",
        "key": false,
        "sub": "mutex",
        "subLbl": "▸ 展开 struct mutex",
        "val": "&chrdevs_lock (fs/char_dev.c:30，保护 probes[] 与 chrdevs[])"
      }
    ]
  },
  "probe": {
    "cat": "drv",
    "name": "struct probe (cdev_map 桶内的探测/登记节点)",
    "loc": "linux/drivers/base/map.c:20-28,95-133 & fs/char_dev.c:457-492",
    "role": "probes[255] 每个桶中的节点即 1 个 struct probe：记录一段 [dev, dev+range-1] 区间，open 时由 kobj_lookup() 取出对应 &cdev->kobj。",
    "fields": [
      {
        "type": "struct probe *",
        "name": "next",
        "key": false,
        "sub": "probe",
        "subLbl": "▸ 同桶下一个 probe",
        "val": "按 range 从小到大排序的单链表后继 (最后兜底是 base_probe)"
      },
      {
        "type": "dev_t",
        "name": "dev",
        "key": true,
        "val": "MKDEV(249, 0) 或 MKDEV(249, 1) (cdev_add 登记每个编码器核的起始 dev_t)"
      },
      {
        "type": "unsigned long",
        "name": "range",
        "key": true,
        "val": "1 (hx280enc_probe 为 venc0/venc1 各自 cdev_add(1)；misc M10 常见 range=256)"
      },
      {
        "type": "struct module *",
        "name": "owner",
        "key": false,
        "val": "THIS_MODULE (hwenc.ko 模块引用计数保护，防止设备打开时 rmmod)"
      },
      {
        "type": "kobj_probe_t *",
        "name": "get",
        "key": true,
        "val": "exact_match() [char_dev.c:457 返回 &cdev->kobj; 未注册桶用 base_probe]"
      },
      {
        "type": "int (*)(dev_t, void *)",
        "name": "lock",
        "key": false,
        "val": "exact_lock() [char_dev.c:463 调 cdev_get(p) 防卸载]"
      },
      {
        "type": "void *",
        "name": "data",
        "key": true,
        "sub": "cdev",
        "subLbl": "▸ 展开 struct cdev",
        "val": "★ 指向 &heap->heap_cdev！(kobj_lookup 把它传给 exact_match)"
      }
    ]
  },
  "char_device_struct": {
    "cat": "drv",
    "name": "struct char_device_struct (chrdevs[255] 占号记录)",
    "loc": "linux/fs/char_dev.c:34-41,96-145 & hx280enc.c:501",
    "role": "alloc_chrdev_region() 写进全局 chrdevs[] 的号段登记表：只申请主设备号（如 249）与 baseminor 范围，此时 cdev_map 里尚无 cdev 柱和 fops。",
    "fields": [
      {
        "type": "struct char_device_struct *",
        "name": "next",
        "key": false,
        "sub": "char_device_struct",
        "subLbl": "▸ 同哈希链下一项",
        "val": "chrdevs[major % 255] 拉链指针"
      },
      {
        "type": "unsigned int",
        "name": "major",
        "key": true,
        "val": "249 (venc_chrdev_init 调 alloc_chrdev_region 动态分配的主设备号，随系统加载顺序变化)"
      },
      {
        "type": "unsigned int",
        "name": "baseminor",
        "key": false,
        "val": "0"
      },
      {
        "type": "int",
        "name": "minorct",
        "key": false,
        "val": "128 (NUM_HEAP_MINORS)"
      },
      {
        "type": "char",
        "name": "name[64]",
        "key": true,
        "val": "\"hx280\" (VENC_MODULE_NAME · /proc/devices 中可见的字符驱动名称)"
      },
      {
        "type": "struct cdev *",
        "name": "cdev",
        "key": false,
        "sub": "cdev",
        "subLbl": "▸ struct cdev*",
        "val": "NULL /* 内核源码注释: will die; T0 时还没 cdev */"
      }
    ]
  },
  "cdev": {
    "cat": "drv",
    "name": "struct cdev (字符设备对象 · heap->heap_cdev)",
    "loc": "linux/include/linux/cdev.h:14-21 & hx280enc.c:384-390",
    "role": "真正把 dev_t 与 &hx280enc_fops 绑定到一起的桥梁：hx280enc_probe() 内嵌于 hx280enc_t->cdev，依次调 cdev_init + cdev_add 插入 cdev_map。",
    "fields": [
      {
        "type": "struct kobject",
        "name": "kobj",
        "key": true,
        "sub": "kobject",
        "subLbl": "▸ 展开 struct kobject",
        "val": "内嵌 kobject (container_of(kobj, struct cdev, kobj) 反查回 cdev!)"
      },
      {
        "type": "struct module *",
        "name": "owner",
        "key": false,
        "val": "NULL / THIS_MODULE"
      },
      {
        "type": "const struct file_operations *",
        "name": "ops",
        "key": true,
        "sub": "file_operations",
        "subLbl": "▸ 展开 hx280enc_fops",
        "val": "★ &hx280enc_fops (cdev_init 时静态绑定：open/unlocked_ioctl/mmap/release/fasync!)"
      },
      {
        "type": "struct list_head",
        "name": "list",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂载所有使用此 cdev 的 inode->i_devices 链表"
      },
      {
        "type": "dev_t",
        "name": "dev",
        "key": true,
        "val": "MKDEV(major, id) (例如 venc0 为 249:0，venc1 为 249:1)"
      },
      {
        "type": "unsigned int",
        "name": "count",
        "key": false,
        "val": "1 (此 heap_cdev 负责的次设备号个数)"
      }
    ]
  },
  "kobject": {
    "cat": "drv",
    "name": "struct kobject (内核对象基类)",
    "loc": "linux/include/linux/kobject.h:64-82",
    "role": "内嵌在 struct cdev 和 struct device 第一字段中，负责引用计数 (kref)、sysfs 目录节点与对象销毁回调。",
    "fields": [
      {
        "type": "const char *",
        "name": "name",
        "key": false,
        "val": "NULL (cdev 默认不单独注册名字; device 则用设备名)"
      },
      {
        "type": "struct list_head",
        "name": "entry",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "所属 kset 链表入口"
      },
      {
        "type": "struct kobject *",
        "name": "parent",
        "key": false,
        "sub": "kobject",
        "subLbl": "▸ parent kobject",
        "val": "可选父级 kobject (cdev_set_parent)"
      },
      {
        "type": "struct kset *",
        "name": "kset",
        "key": false,
        "val": "NULL / &devices_kset"
      },
      {
        "type": "const struct kobj_type *",
        "name": "ktype",
        "key": true,
        "sub": "kobj_type",
        "subLbl": "▸ 展开 struct kobj_type",
        "val": "&ktype_cdev_default / &device_ktype (包含最终 release 回调)"
      },
      {
        "type": "struct kernfs_node *",
        "name": "sd",
        "key": false,
        "val": "sysfs kernfs 节点"
      },
      {
        "type": "struct kref",
        "name": "kref",
        "key": true,
        "sub": "kref",
        "subLbl": "▸ 展开 struct kref",
        "val": "初始 1; 每次 chrdev_open → cdev_get 递增!"
      },
      {
        "type": "unsigned int",
        "name": "state_initialized:1",
        "key": false,
        "val": "1 (kobject_init 置位)"
      },
      {
        "type": "unsigned int",
        "name": "state_in_sysfs:1",
        "key": false,
        "val": "0 (cdev) / 1 (device)"
      },
      {
        "type": "unsigned int",
        "name": "state_add_uevent_sent:1",
        "key": false,
        "val": "0"
      },
      {
        "type": "unsigned int",
        "name": "state_remove_uevent_sent:1",
        "key": false,
        "val": "0"
      },
      {
        "type": "unsigned int",
        "name": "uevent_suppress:1",
        "key": false,
        "val": "0"
      },
      {
        "type": "struct delayed_work",
        "name": "release",
        "key": false,
        "val": "#ifdef CONFIG_DEBUG_KOBJECT_RELEASE"
      }
    ]
  },
  "kobj_type": {
    "cat": "drv",
    "name": "struct kobj_type (kobject 类型回调descriptor · 全6成员)",
    "loc": "linux/include/linux/kobject.h:116-123",
    "role": "定义当 kobject->kref 归零时调用哪个 release() 析构函数，以及对应的 sysfs 属性读写组。",
    "fields": [
      {
        "type": "void (*)(struct kobject *)",
        "name": "release",
        "key": true,
        "val": "★ cdev_default_release() / device_release()"
      },
      {
        "type": "const struct sysfs_ops *",
        "name": "sysfs_ops",
        "key": false,
        "val": "show/store 系统属性转发操作"
      },
      {
        "type": "const struct attribute_group **",
        "name": "default_groups",
        "key": false,
        "val": "默认 sysfs 属性文件组 (包含 dev 属性文件输出 \"249:0\")"
      },
      {
        "type": "const struct kobj_ns_type_operations *(*)(const struct kobject *)",
        "name": "child_ns_type",
        "key": false,
        "val": "命名空间子类型钩子"
      },
      {
        "type": "const void *(*)(const struct kobject *)",
        "name": "namespace",
        "key": false,
        "val": "当前对象所属命名空间指针"
      },
      {
        "type": "void (*)(const struct kobject *, kuid_t *, kgid_t *)",
        "name": "get_ownership",
        "key": false,
        "val": "UID/GID 归属查询"
      }
    ]
  },
  "device": {
    "cat": "drv",
    "name": "struct device (设备模型核心抽象 · devtmpfs 创建触发源 · 全36核心成员)",
    "loc": "linux/include/linux/device.h:705-808 & hx280enc.c:397",
    "role": "device_create(g_venc_class, NULL, devno, NULL, \"hx280%u\", id) 动态创建此结构体并写入 devt=249:0/1，在 device_add() 时通知 devtmpfsd 生成 /dev/hx2800 / /dev/hx2801。",
    "fields": [
      {
        "type": "struct kobject",
        "name": "kobj",
        "key": true,
        "sub": "kobject",
        "subLbl": "▸ 展开 struct kobject",
        "val": "★ 内嵌 kobject，注册进 /sys/devices/virtual/hx280/hx2800"
      },
      {
        "type": "struct device *",
        "name": "parent",
        "key": false,
        "sub": "device",
        "subLbl": "▸ 展开 parent device",
        "val": "NULL (device_create 第2参数传 NULL，挂载于 virtual 节点下)"
      },
      {
        "type": "struct device_private *",
        "name": "p",
        "key": false,
        "val": "驱动核心私有链表状态"
      },
      {
        "type": "const char *",
        "name": "init_name",
        "key": false,
        "val": "初始化阶段设备名 (注册后移交给 kobj.name)"
      },
      {
        "type": "const struct device_type *",
        "name": "type",
        "key": false,
        "val": "设备类型描述符"
      },
      {
        "type": "const struct bus_type *",
        "name": "bus",
        "key": false,
        "val": "所属总线 (如 platform_bus_type)"
      },
      {
        "type": "struct device_driver *",
        "name": "driver",
        "key": false,
        "val": "当前绑定的驱动"
      },
      {
        "type": "void *",
        "name": "platform_data / driver_data",
        "key": false,
        "val": "板级与驱动私有数据 (dev_set_drvdata)"
      },
      {
        "type": "struct mutex",
        "name": "mutex",
        "key": false,
        "sub": "mutex",
        "subLbl": "▸ 展开 struct mutex",
        "val": "同步设备与驱动 bind/unbind 互斥锁"
      },
      {
        "type": "struct dev_links_info",
        "name": "links",
        "key": false,
        "val": "supplier/consumer 依赖链"
      },
      {
        "type": "struct dev_pm_info",
        "name": "power",
        "key": false,
        "val": "运行时电源管理状态"
      },
      {
        "type": "struct dev_pm_domain *",
        "name": "pm_domain",
        "key": false,
        "val": "电源域回调"
      },
      {
        "type": "struct dev_pin_info *",
        "name": "pins",
        "key": false,
        "val": "#ifdef CONFIG_PINCTRL=y (已启!)"
      },
      {
        "type": "struct dev_msi_info",
        "name": "msi",
        "key": false,
        "val": "MSI 中断信息"
      },
      {
        "type": "u64 * / u64",
        "name": "dma_mask / coherent_dma_mask / bus_dma_limit",
        "key": true,
        "val": "DMA 寻址掩码 (32/64位) 与上限"
      },
      {
        "type": "const struct bus_dma_region *",
        "name": "dma_range_map",
        "key": false,
        "val": "DTS dma-ranges 地址偏移映射"
      },
      {
        "type": "struct device_dma_parameters *",
        "name": "dma_parms",
        "key": false,
        "val": "DMA max_segment_size 参数"
      },
      {
        "type": "struct list_head",
        "name": "dma_pools",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "一致 DMA 池链表"
      },
      {
        "type": "struct cma *",
        "name": "cma_area",
        "key": true,
        "val": "#ifdef CONFIG_DMA_CMA=y (已启! 该设备专属 CMA 区域)"
      },
      {
        "type": "struct dev_archdata",
        "name": "archdata",
        "key": false,
        "val": "RISC-V 架构扩展字段 (dma_coherent 等)"
      },
      {
        "type": "struct device_node *",
        "name": "of_node",
        "key": true,
        "val": "★ 关联的设备树 DTS 节点"
      },
      {
        "type": "struct fwnode_handle *",
        "name": "fwnode",
        "key": false,
        "val": "通用固件节点句柄"
      },
      {
        "type": "dev_t",
        "name": "devt",
        "key": true,
        "val": "★ MKDEV(249, 0..1)！devtmpfsd 正是检查 devt!=0 才创建 /dev/hx2800 与 /dev/hx2801!"
      },
      {
        "type": "u32",
        "name": "id",
        "key": false,
        "val": "设备实例编号"
      },
      {
        "type": "spinlock_t / struct list_head",
        "name": "devres_lock / devres_head",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 devres_head",
        "val": "devm_* 托管资源链表"
      },
      {
        "type": "const struct class *",
        "name": "class",
        "key": true,
        "sub": "class",
        "subLbl": "▸ 展开 struct class",
        "val": "★ g_venc_class (class_create(\"hx280\") 在 /sys/class/hx280/ 建立类目录)"
      },
      {
        "type": "const struct attribute_group **",
        "name": "groups",
        "key": false,
        "val": "可选 sysfs 属性组"
      },
      {
        "type": "void (*)(struct device *)",
        "name": "release",
        "key": false,
        "val": "设备释放回调 (device_create_release)"
      },
      {
        "type": "struct iommu_group * / struct dev_iommu *",
        "name": "iommu_group / iommu",
        "key": false,
        "val": "IOMMU 分组 (当前 defconfig IOMMU_SUPPORT=n)"
      },
      {
        "type": "struct device_physical_location *",
        "name": "physical_location",
        "key": false,
        "val": "物理槽位描述"
      },
      {
        "type": "enum device_removable",
        "name": "removable",
        "key": false,
        "val": "是否可热插拔标志"
      },
      {
        "type": "bool bitfields (7 flags)",
        "name": "offline_disabled..dma_coherent",
        "key": false,
        "val": "位域标志：热下线/of复用/一致性DMA等"
      }
    ]
  },
  "class": {
    "cat": "drv",
    "name": "struct class (sysfs /sys/class/<name> 类模型 · 全12成员)",
    "loc": "linux/include/linux/device/class.h:52-72 & hx280enc.c:509",
    "role": "venc_chrdev_init() 调用 class_create(\"hx280\") 分配 g_venc_class 并注册 /sys/class/hx280/；由于使用默认路径命名，未自定义 devnode()，device_create 直接创建 /dev/hx2800 与 /dev/hx2801。",
    "fields": [
      {
        "type": "const char *",
        "name": "name",
        "key": true,
        "val": "★ \"hx280\" → 在 /sys/class/ 下创建子目录 hx280/"
      },
      {
        "type": "const struct attribute_group **",
        "name": "class_groups",
        "key": false,
        "val": "cls 类目录 /sys/class/hx280/ 自身默认属性组 (NULL)"
      },
      {
        "type": "const struct attribute_group **",
        "name": "dev_groups",
        "key": false,
        "val": "属于此类的所有设备共有的 sysfs 属性文件组 (NULL)"
      },
      {
        "type": "int (*)(const struct device *, struct kobj_uevent_env *)",
        "name": "dev_uevent",
        "key": false,
        "val": "uevent 环境变量补充回调"
      },
      {
        "type": "char *(*)(const struct device *, umode_t *)",
        "name": "devnode",
        "key": true,
        "val": "NULL (未设自定义回调；device_create 直接使用 \"%s\" → /dev/hx2800, /dev/hx2801)"
      },
      {
        "type": "void (*)(const struct class *)",
        "name": "class_release",
        "key": false,
        "val": "class_create_release() (class_destroy 时 kfree(cls))"
      },
      {
        "type": "void (*)(struct device *)",
        "name": "dev_release",
        "key": false,
        "val": "属于此类的设备默认 release 释放回调"
      },
      {
        "type": "int (*)(struct device *)",
        "name": "shutdown_pre",
        "key": false,
        "val": "关机流程先于总线 shutdown 的钩子"
      },
      {
        "type": "const struct kobj_ns_type_operations *",
        "name": "ns_type",
        "key": false,
        "val": "网络/IPC 等命名空间 sysfs 标签操作"
      },
      {
        "type": "const void *(*)(const struct device *)",
        "name": "namespace",
        "key": false,
        "val": "获取设备所属 namespace 标签"
      },
      {
        "type": "void (*)(const struct device *, kuid_t *, kgid_t *)",
        "name": "get_ownership",
        "key": false,
        "val": "自定义 sysfs 条目 uid/gid 归属权"
      },
      {
        "type": "const struct dev_pm_ops *",
        "name": "pm",
        "key": false,
        "val": "类级电源管理回调表"
      }
    ]
  },
  "file": {
    "cat": "vfs",
    "name": "struct file (第3列 · 每次 open() 动态分配的打开实例)",
    "loc": "linux/include/linux/fs.h:992-1031 & hx280enc.c:250-262",
    "role": "每次 open(\"/dev/hx2800\") 或 open(\"/dev/mem\") 时在 VFS 动态创建的打开文件对象；chrdev_open() 按 i_rdev 在 cdev_map 找到 cdev 后用 replace_fops 替换为 &hx280enc_fops 或 &memory_fops，hx280enc_open 再将 hx280enc_t* 写入 private_data。",
    "fields": [
      {
        "type": "union (llist/rcu/iocb)",
        "name": "f_llist / f_rcuhead / f_iocb_flags",
        "key": false,
        "val": "延迟释放与 iocb 标志复用"
      },
      {
        "type": "spinlock_t",
        "name": "f_lock",
        "key": false,
        "val": "保护 f_ep / f_flags 自旋锁"
      },
      {
        "type": "fmode_t",
        "name": "f_mode",
        "key": true,
        "val": "FMODE_READ | FMODE_WRITE | FMODE_OPENED"
      },
      {
        "type": "atomic_long_t",
        "name": "f_count",
        "key": false,
        "val": "1 (dup/fork 时原子加 1，close 归零释放)"
      },
      {
        "type": "struct mutex",
        "name": "f_pos_lock",
        "key": false,
        "sub": "mutex",
        "subLbl": "▸ 展开 struct mutex",
        "val": "读写偏移量互斥锁"
      },
      {
        "type": "loff_t",
        "name": "f_pos",
        "key": false,
        "val": "0 (当前文件读写偏移)"
      },
      {
        "type": "unsigned int",
        "name": "f_flags",
        "key": false,
        "val": "O_RDWR | O_CLOEXEC"
      },
      {
        "type": "struct fown_struct",
        "name": "f_owner",
        "key": false,
        "val": "异步通知 SIGIO 所属进程"
      },
      {
        "type": "const struct cred *",
        "name": "f_cred",
        "key": false,
        "val": "调用 open() 时的进程凭证"
      },
      {
        "type": "struct file_ra_state",
        "name": "f_ra",
        "key": false,
        "val": "页缓存预读窗口 (字符设备不用)"
      },
      {
        "type": "struct path",
        "name": "f_path",
        "key": true,
        "sub": "path",
        "subLbl": "▸ 展开 struct path (连列1)",
        "val": "★ { mnt: devtmpfs, dentry: \"hx2800\" }"
      },
      {
        "type": "struct inode *",
        "name": "f_inode",
        "key": true,
        "sub": "inode",
        "subLbl": "▸ 展开 struct inode (连列2)",
        "val": "★ 指向 devtmpfs 里的 inode (i_rdev=249:0)"
      },
      {
        "type": "const struct file_operations *",
        "name": "f_op",
        "key": true,
        "sub": "file_operations",
        "subLbl": "▸ 展开 f_op 操作表",
        "val": "★ open 前为 &def_chr_fops → replace_fops 换为 &hx280enc_fops!"
      },
      {
        "type": "u64",
        "name": "f_version",
        "key": false,
        "val": "0"
      },
      {
        "type": "void *",
        "name": "f_security",
        "key": false,
        "val": "#ifdef CONFIG_SECURITY 安全模块上下文"
      },
      {
        "type": "void *",
        "name": "private_data",
        "key": true,
        "sub": "hx280enc_t",
        "subLbl": "▸ 展开 hx280enc_t",
        "val": "hx280enc_open() 通过 container_of(inode->i_cdev, hx280enc_t, cdev) 写入 dev 指针 (hx280enc_t*)"
      },
      {
        "type": "struct hlist_head *",
        "name": "f_ep",
        "key": false,
        "val": "#ifdef CONFIG_EPOLL epoll 事件挂点"
      },
      {
        "type": "struct address_space *",
        "name": "f_mapping",
        "key": false,
        "val": "&inode->i_data"
      },
      {
        "type": "errseq_t",
        "name": "f_wb_err",
        "key": false,
        "val": "回写错误标记"
      },
      {
        "type": "errseq_t",
        "name": "f_sb_err",
        "key": false,
        "val": "syncfs 错误标记"
      }
    ]
  },
  "path": {
    "cat": "vfs",
    "name": "struct path (挂载点 + 目录项二元组)",
    "loc": "linux/include/linux/path.h:8-11",
    "role": "VFS 精确定位节点句柄对：挂载点 vfsmount (如 devtmpfs 或 anon_inodefs) + 目录项 dentry (如 hx2800)。",
    "fields": [
      {
        "type": "struct vfsmount *",
        "name": "mnt",
        "key": true,
        "sub": "vfsmount",
        "subLbl": "▸ 展开 struct vfsmount",
        "val": "指向 devtmpfs 挂载实例 (mnt_root=/dev)"
      },
      {
        "type": "struct dentry *",
        "name": "dentry",
        "key": true,
        "sub": "dentry",
        "subLbl": "▸ 展开 struct dentry (列1)",
        "val": "★ 指向路径终点 \"hx2800\" / \"hx2801\" 的 dentry"
      }
    ]
  },
  "vfsmount": {
    "cat": "vfs",
    "name": "struct vfsmount (文件系统挂载实例)",
    "loc": "linux/include/linux/mount.h:70-75 & devtmpfs.c:64",
    "role": "表示 devtmpfs 挂到 /dev 或 tmpfs 挂到 / 的挂载记录。",
    "fields": [
      {
        "type": "struct dentry *",
        "name": "mnt_root",
        "key": true,
        "sub": "dentry",
        "subLbl": "▸ 挂载点根目录 dentry",
        "val": "devtmpfs 的根 dentry (/dev)"
      },
      {
        "type": "struct super_block *",
        "name": "mnt_sb",
        "key": true,
        "sub": "super_block",
        "subLbl": "▸ 展开 super_block",
        "val": "指向 devtmpfs (shmem/ramfs) super_block"
      },
      {
        "type": "int",
        "name": "mnt_flags",
        "key": false,
        "val": "DEVTMPFS_MFLAGS (devtmpfs.c:35-38)"
      },
      {
        "type": "struct mnt_idmap *",
        "name": "mnt_idmap",
        "key": false,
        "val": "&nop_mnt_idmap"
      }
    ]
  },
  "dentry": {
    "cat": "vfs",
    "name": "struct dentry (第1列 · VFS 目录项缓存节点)",
    "loc": "linux/include/linux/dcache.h:82-114",
    "role": "属于 VFS dcache（由 devtmpfs在 vfs_mknod→d_instantiate 建出）。注意它仅维护名字目录树和父子关系，不保存硬件 dev_t 或驱动 fops。",
    "fields": [
      {
        "type": "unsigned int",
        "name": "d_flags",
        "key": false,
        "val": "DCACHE_* (lookup_fast 等缓存标志)"
      },
      {
        "type": "seqcount_spinlock_t",
        "name": "d_seq",
        "key": false,
        "val": "RCU-walk 无锁路径查找序列号"
      },
      {
        "type": "struct hlist_bl_node",
        "name": "d_hash",
        "key": false,
        "val": "挂入全局 dentry_hashtable，按 (父dentry, name) O(1) 命中!"
      },
      {
        "type": "struct dentry *",
        "name": "d_parent",
        "key": true,
        "sub": "dentry",
        "subLbl": "▸ 上级目录 dentry",
        "val": "指向 /dev 根目录的 dentry"
      },
      {
        "type": "struct qstr",
        "name": "d_name",
        "key": true,
        "sub": "qstr",
        "subLbl": "▸ 展开 struct qstr",
        "val": "★ 存节点短名 \"hx2800\" 及长度哈希值"
      },
      {
        "type": "struct inode *",
        "name": "d_inode",
        "key": true,
        "sub": "inode",
        "subLbl": "▸ 展开 struct inode (去列2!)",
        "val": "★ 指向保存 i_rdev=249:0 的 devtmpfs inode!"
      },
      {
        "type": "unsigned char",
        "name": "d_iname[DNAME_INLINE_LEN]",
        "key": false,
        "val": "短名内联数组 (\"hx2800\" 直接存放，无需堆外分配)"
      },
      {
        "type": "struct lockref",
        "name": "d_lockref",
        "key": false,
        "val": "dentry 引用计数 + 锁"
      },
      {
        "type": "const struct dentry_operations *",
        "name": "d_op",
        "key": false,
        "val": "文件系统目录项操作钩子"
      },
      {
        "type": "struct super_block *",
        "name": "d_sb",
        "key": true,
        "sub": "super_block",
        "subLbl": "▸ 展开 super_block (属谁)",
        "val": "★ 表明该 dentry 隶属于 devtmpfs (还是 /tmp tmpfs)"
      },
      {
        "type": "unsigned long",
        "name": "d_time",
        "key": false,
        "val": "d_revalidate 时间戳"
      },
      {
        "type": "void *",
        "name": "d_fsdata",
        "key": false,
        "val": "文件系统私有数据"
      },
      {
        "type": "union { d_lru; d_wait; }",
        "name": "d_lru / d_wait",
        "key": false,
        "val": "LRU 淘汰链表或并发查表等待队列"
      },
      {
        "type": "struct list_head",
        "name": "d_child",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂在父目录 d_parent->d_subdirs 上的链表节点"
      },
      {
        "type": "struct list_head",
        "name": "d_subdirs",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "若本节点是目录，挂载其下所有子项 dentry"
      },
      {
        "type": "union d_u",
        "name": "d_alias / d_in_lookup_hash / d_rcu",
        "key": false,
        "val": "挂进 inode->i_dentry（支持硬链接多路径指向同一 inode）"
      }
    ]
  },
  "qstr": {
    "cat": "vfs",
    "name": "struct qstr (VFS 哈希加速文件名)",
    "loc": "linux/include/linux/dcache.h:49-57",
    "role": "dentry_hashtable 查找时把字符串指针与提前算好的 hash+len 打包在一起。",
    "fields": [
      {
        "type": "u64 (len+hash union)",
        "name": "hash_len",
        "key": true,
        "val": "namei.c:2279 hash_name() 算出的 64 位哈希+长度"
      },
      {
        "type": "const unsigned char *",
        "name": "name",
        "key": true,
        "val": "\"hx2800\""
      }
    ]
  },
  "inode": {
    "cat": "vfs",
    "name": "struct inode (第2列 · devtmpfs/VFS 索引节点)",
    "loc": "linux/include/linux/fs.h:639-749 & fs/inode.c:2336",
    "role": "由 device_create → devtmpfs handle_create → vfs_mknod → init_special_inode 创建并常驻内存；写入字符设备号 i_rdev (249:0/1) 与跳板 &def_chr_fops。",
    "fields": [
      {
        "type": "umode_t",
        "name": "i_mode",
        "key": true,
        "val": "S_IFCHR | 0600 (标明这是字符设备文件!)"
      },
      {
        "type": "unsigned short",
        "name": "i_opflags",
        "key": false,
        "val": "inode 支持的操作标志"
      },
      {
        "type": "kuid_t",
        "name": "i_uid",
        "key": false,
        "val": "0 (root)"
      },
      {
        "type": "kgid_t",
        "name": "i_gid",
        "key": false,
        "val": "0 (root)"
      },
      {
        "type": "unsigned int",
        "name": "i_flags",
        "key": false,
        "val": "S_NOATIME 等挂载/节点标志"
      },
      {
        "type": "struct posix_acl *",
        "name": "i_acl",
        "key": false,
        "val": "#ifdef CONFIG_FS_POSIX_ACL"
      },
      {
        "type": "struct posix_acl *",
        "name": "i_default_acl",
        "key": false,
        "val": "#ifdef CONFIG_FS_POSIX_ACL"
      },
      {
        "type": "const struct inode_operations *",
        "name": "i_op",
        "key": false,
        "val": "devtmpfs/ramfs 特殊文件 inode_operations"
      },
      {
        "type": "struct super_block *",
        "name": "i_sb",
        "key": true,
        "sub": "super_block",
        "subLbl": "▸ 展开 super_block",
        "val": "★ 指向 devtmpfs super_block"
      },
      {
        "type": "struct address_space *",
        "name": "i_mapping",
        "key": false,
        "val": "指向 &inode->i_data"
      },
      {
        "type": "void *",
        "name": "i_security",
        "key": false,
        "val": "#ifdef CONFIG_SECURITY"
      },
      {
        "type": "unsigned long",
        "name": "i_ino",
        "key": false,
        "val": "devtmpfs 自动递增的 inode 号"
      },
      {
        "type": "unsigned int (union)",
        "name": "i_nlink",
        "key": false,
        "val": "1 (硬链接数)"
      },
      {
        "type": "dev_t",
        "name": "i_rdev",
        "key": true,
        "val": "★ MKDEV(249, 0) = 249:0 (hx2800) / MKDEV(249, 1) = 249:1 (hx2801)"
      },
      {
        "type": "loff_t",
        "name": "i_size",
        "key": false,
        "val": "0 (字符设备节点大小为 0)"
      },
      {
        "type": "struct timespec64",
        "name": "i_atime",
        "key": false,
        "val": "最后访问时间"
      },
      {
        "type": "struct timespec64",
        "name": "i_mtime",
        "key": false,
        "val": "最后修改时间"
      },
      {
        "type": "struct timespec64",
        "name": "__i_ctime",
        "key": false,
        "val": "创建时间"
      },
      {
        "type": "spinlock_t",
        "name": "i_lock",
        "key": false,
        "val": "保护 i_cdev 缓存写入 / i_state / i_blocks"
      },
      {
        "type": "unsigned short",
        "name": "i_bytes",
        "key": false,
        "val": "0"
      },
      {
        "type": "u8",
        "name": "i_blkbits",
        "key": false,
        "val": "12 (PAGE_SHIFT)"
      },
      {
        "type": "u8",
        "name": "i_write_hint",
        "key": false,
        "val": "0"
      },
      {
        "type": "blkcnt_t",
        "name": "i_blocks",
        "key": false,
        "val": "0"
      },
      {
        "type": "seqcount_t",
        "name": "i_size_seqcount",
        "key": false,
        "val": "#ifdef __NEED_I_SIZE_ORDERED"
      },
      {
        "type": "unsigned long",
        "name": "i_state",
        "key": false,
        "val": "inode 脏/新建状态位"
      },
      {
        "type": "struct rw_semaphore",
        "name": "i_rwsem",
        "key": false,
        "val": "目录/读写锁"
      },
      {
        "type": "unsigned long",
        "name": "dirtied_when",
        "key": false,
        "val": "首次变脏 jiffies"
      },
      {
        "type": "unsigned long",
        "name": "dirtied_time_when",
        "key": false,
        "val": "时间戳变脏 jiffies"
      },
      {
        "type": "struct hlist_node",
        "name": "i_hash",
        "key": false,
        "val": "inode 哈希表节点"
      },
      {
        "type": "struct list_head",
        "name": "i_io_list",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "backing dev IO 链表"
      },
      {
        "type": "struct bdi_writeback * (+3 stat)",
        "name": "i_wb / frn_*",
        "key": false,
        "val": "#ifdef CONFIG_CGROUP_WRITEBACK"
      },
      {
        "type": "struct list_head",
        "name": "i_lru",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "inode LRU 链表"
      },
      {
        "type": "struct list_head",
        "name": "i_sb_list",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂在 super_block->s_inodes"
      },
      {
        "type": "struct list_head",
        "name": "i_wb_list",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "writeback 链表"
      },
      {
        "type": "union (hlist_head/rcu_head)",
        "name": "i_dentry / i_rcu",
        "key": false,
        "val": "反指所有绑定到本 inode 的 dentry (第1列)"
      },
      {
        "type": "atomic64_t",
        "name": "i_version",
        "key": false,
        "val": "版本号"
      },
      {
        "type": "atomic64_t",
        "name": "i_sequence",
        "key": false,
        "val": "futex 序列"
      },
      {
        "type": "atomic_t",
        "name": "i_count",
        "key": false,
        "val": "内存引用计数"
      },
      {
        "type": "atomic_t",
        "name": "i_dio_count",
        "key": false,
        "val": "0"
      },
      {
        "type": "atomic_t",
        "name": "i_writecount",
        "key": false,
        "val": "写打开计数"
      },
      {
        "type": "atomic_t",
        "name": "i_readcount",
        "key": false,
        "val": "只读打开计数"
      },
      {
        "type": "const struct file_operations *",
        "name": "i_fop",
        "key": true,
        "sub": "file_operations",
        "subLbl": "▸ 展开 def_chr_fops",
        "val": "★ init_special_inode 写入统一跳板 &def_chr_fops!"
      },
      {
        "type": "struct file_lock_context *",
        "name": "i_flctx",
        "key": false,
        "val": "文件锁上下文"
      },
      {
        "type": "struct address_space",
        "name": "i_data",
        "key": false,
        "val": "默认页缓存结构"
      },
      {
        "type": "struct list_head",
        "name": "i_devices",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "与 cdev->list 互连"
      },
      {
        "type": "struct cdev * (union)",
        "name": "i_cdev",
        "key": true,
        "sub": "cdev",
        "subLbl": "▸ 展开缓存 struct cdev",
        "val": "★ 未open前=NULL; 首次chrdev_open后缓存=&heap->heap_cdev!"
      },
      {
        "type": "__u32",
        "name": "i_generation",
        "key": false,
        "val": "0"
      },
      {
        "type": "__u32 + connector *",
        "name": "i_fsnotify_mask / marks",
        "key": false,
        "val": "#ifdef CONFIG_FSNOTIFY"
      },
      {
        "type": "struct fscrypt_info *",
        "name": "i_crypt_info",
        "key": false,
        "val": "#ifdef CONFIG_FS_ENCRYPTION"
      },
      {
        "type": "struct fsverity_info *",
        "name": "i_verity_info",
        "key": false,
        "val": "#ifdef CONFIG_FS_VERITY"
      },
      {
        "type": "void *",
        "name": "i_private",
        "key": false,
        "val": "devtmpfs 中写入 &thread (devtmpfs.c:233)"
      }
    ]
  },
  "super_block": {
    "cat": "vfs",
    "name": "struct super_block (文件系统超级块 · devtmpfs 真身)",
    "loc": "linux/include/linux/fs.h:1188-1315 & drivers/base/devtmpfs.c:66-95",
    "role": "标识文件所属文件系统实例：/dev/hx280* 与 /dev/mem 的 s_type->name=\"devtmpfs\"；/proc/umap/venc/* 为 \"proc\"；eventfd 与 dmabuf 为 \"anon_inodefs\"。",
    "fields": [
      {
        "type": "struct list_head",
        "name": "s_list",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "全局 super_blocks 链表"
      },
      {
        "type": "dev_t",
        "name": "s_dev",
        "key": false,
        "val": "匿名主号 0:x (内存型 fs，不是字符设备号!)"
      },
      {
        "type": "unsigned char / long / loff_t",
        "name": "s_blocksize_bits / s_blocksize / s_maxbytes",
        "key": false,
        "val": "块大小与最大文件尺寸"
      },
      {
        "type": "struct file_system_type *",
        "name": "s_type",
        "key": true,
        "val": "★ &internal_fs_type (.name=\"devtmpfs\", init_fs_context=shmem/ramfs)"
      },
      {
        "type": "const struct super_operations *",
        "name": "s_op",
        "key": false,
        "val": "shmem_ops / ramfs_ops"
      },
      {
        "type": "const struct dquot / quotactl / export *",
        "name": "dq_op / s_qcop / s_export_op",
        "key": false,
        "val": "配额与导出钩子"
      },
      {
        "type": "unsigned long",
        "name": "s_flags / s_iflags / s_magic",
        "key": false,
        "val": "TMPFS_MAGIC / RAMFS_MAGIC"
      },
      {
        "type": "struct dentry *",
        "name": "s_root",
        "key": true,
        "sub": "dentry",
        "subLbl": "▸ 文件系统根 dentry",
        "val": "devtmpfs 根目录 \"/dev\" dentry"
      },
      {
        "type": "struct rw_semaphore / int / atomic_t",
        "name": "s_umount / s_count / s_active",
        "key": false,
        "val": "卸载锁与引用计数"
      },
      {
        "type": "char",
        "name": "s_id[32]",
        "key": true,
        "val": "\"devtmpfs\" (/proc/mounts 与 df 看到的名称)"
      },
      {
        "type": "uuid_t",
        "name": "s_uuid",
        "key": false,
        "val": "文件系统 UUID"
      },
      {
        "type": "const struct dentry_operations *",
        "name": "s_d_op",
        "key": false,
        "val": "默认 dentry 操作表"
      },
      {
        "type": "void *",
        "name": "s_fs_info",
        "key": false,
        "val": "tmpfs/shmem 私有信息"
      },
      {
        "type": "struct list_head",
        "name": "s_inodes",
        "key": true,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "该文件系统下创建的全部 inode 链表"
      }
    ]
  },
  "file_operations": {
    "cat": "vfs",
    "name": "struct file_operations (VFS 操作方法虚表 · 全34成员)",
    "loc": "linux/include/linux/fs.h:1852-1895 & hx280enc.c:289-295",
    "role": "驱动与 VFS 的核心函数表契约：对比跳板 &def_chr_fops、编码器 &hx280enc_fops (.open/.unlocked_ioctl/.mmap/.release/.fasync)、/dev/mem &memory_fops 及匿名 &dma_buf_fops。",
    "fields": [
      {
        "type": "struct module *",
        "name": "owner",
        "key": false,
        "val": "THIS_MODULE"
      },
      {
        "type": "loff_t (*)(struct file *, loff_t, int)",
        "name": "llseek",
        "key": false,
        "val": "hx280enc_fops=NULL (不支持seek); dma_buf_fops=dma_buf_llseek"
      },
      {
        "type": "ssize_t (*)(...)",
        "name": "read",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "ssize_t (*)(...)",
        "name": "write",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "ssize_t (*)(...)",
        "name": "read_iter",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "ssize_t (*)(...)",
        "name": "write_iter",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "int (*)(...)",
        "name": "iopoll",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "int (*)(...)",
        "name": "iterate_shared",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "__poll_t (*)(...)",
        "name": "poll",
        "key": true,
        "val": "hx280enc_fops=NULL (走 SIGIO→eventfd); dma_buf_fops=dma_buf_poll"
      },
      {
        "type": "long (*)(struct file *, unsigned int, unsigned long)",
        "name": "unlocked_ioctl",
        "key": true,
        "val": "★ hx280enc_fops=hx280enc_ioctl (读核心数/基址/大小/时钟) | dma_buf_fops=dma_buf_ioctl"
      },
      {
        "type": "long (*)(struct file *, unsigned int, unsigned long)",
        "name": "compat_ioctl",
        "key": true,
        "val": "compat_ptr_ioctl (#ifdef CONFIG_COMPAT)"
      },
      {
        "type": "int (*)(struct file *, struct vm_area_struct *)",
        "name": "mmap",
        "key": true,
        "val": "★ hx280enc_fops=hx280enc_mmap (hx280enc.c:182 实测直接 return -EINVAL!) | &memory_fops=mmap_mem"
      },
      {
        "type": "unsigned long",
        "name": "mmap_supported_flags",
        "key": false,
        "val": "0"
      },
      {
        "type": "int (*)(struct inode *, struct file *)",
        "name": "open",
        "key": true,
        "val": "★ def_chr_fops=chrdev_open → replace_fops 替换为 hx280enc_open (container_of 取 hx280enc_t)"
      },
      {
        "type": "int (*)(...)",
        "name": "flush",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "int (*)(...)",
        "name": "release",
        "key": true,
        "val": "hx280enc_fops=hx280enc_release (从 async_queue 摘除 fasync 节点并递减时钟引用)"
      },
      {
        "type": "int (*)(...)",
        "name": "fsync",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "int (*)(...)",
        "name": "fasync",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "int (*)(...)",
        "name": "lock",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "unsigned long (*)(...)",
        "name": "get_unmapped_area",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "int (*)(int)",
        "name": "check_flags",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "int (*)(...)",
        "name": "flock",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "ssize_t (*)(...)",
        "name": "splice_write",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "ssize_t (*)(...)",
        "name": "splice_read",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "void (*)(struct file *)",
        "name": "splice_eof",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "int (*)(...)",
        "name": "setlease",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "long (*)(...)",
        "name": "fallocate",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "void (*)(struct seq_file *, struct file *)",
        "name": "show_fdinfo",
        "key": true,
        "val": "anon dma_buf fd 使用 dma_buf_show_fdinfo (输出 size / exp_name)"
      },
      {
        "type": "unsigned (*)(struct file *)",
        "name": "mmap_capabilities",
        "key": false,
        "val": "#ifndef CONFIG_MMU"
      },
      {
        "type": "ssize_t (*)(...)",
        "name": "copy_file_range",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "loff_t (*)(...)",
        "name": "remap_file_range",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "int (*)(...)",
        "name": "fadvise",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "int (*)(...)",
        "name": "uring_cmd",
        "key": false,
        "val": "NULL"
      },
      {
        "type": "int (*)(...)",
        "name": "uring_cmd_iopoll",
        "key": false,
        "val": "NULL"
      }
    ]
  },
  "kref": {
    "cat": "prim",
    "name": "struct kref (内核原子引用计数基础原语 · 全1成员)",
    "loc": "linux/include/linux/kref.h:19-21",
    "role": "内核标准原子引用计数器，内嵌于 struct cdev.kobj / struct device.kobj 及 struct dma_buf 相关对象中，kref_put 归零触发析构。",
    "fields": [
      {
        "type": "refcount_t",
        "name": "refcount",
        "key": true,
        "val": "底层 atomic_t 原子计数器（含饱和防溢出检查）"
      }
    ]
  },
  "list_head": {
    "cat": "prim",
    "name": "struct list_head (Linux 双向循环侵入式链表 · 全2成员)",
    "loc": "linux/include/linux/types.h:190-192",
    "role": "内核标准入侵式双向链表头/节点，嵌入 cdev_map、async_queue/fasync 或设备队列等结构，通过 container_of() 还原宿主对象。",
    "fields": [
      {
        "type": "struct list_head *",
        "name": "next",
        "key": true,
        "sub": "list_head",
        "subLbl": "▸ 下一链表节点",
        "val": "指向后继宿主结构体内嵌的 list_head"
      },
      {
        "type": "struct list_head *",
        "name": "prev",
        "key": true,
        "sub": "list_head",
        "subLbl": "▸ 上一链表节点",
        "val": "指向前驱宿主结构体内嵌的 list_head"
      }
    ]
  },
  "mutex": {
    "cat": "prim",
    "name": "struct mutex (可睡眠内核互斥锁 · 全5成员)",
    "loc": "linux/include/linux/mutex.h:64-77",
    "role": "内核可睡眠互斥锁，保护 cdev_map->lock、mmap/umap 内部临界区等进程上下文共享访问。",
    "fields": [
      {
        "type": "atomic_long_t",
        "name": "owner",
        "key": true,
        "val": "持有锁的 task_struct* 指针 + WAITERS/HANDOFF 状态低位标志"
      },
      {
        "type": "raw_spinlock_t",
        "name": "wait_lock",
        "key": false,
        "val": "保护等待队列的原始自旋锁"
      },
      {
        "type": "struct optimistic_spin_queue",
        "name": "osq",
        "key": false,
        "val": "#ifdef CONFIG_MUTEX_SPIN_ON_OWNER (MCS 乐观自旋队列)"
      },
      {
        "type": "struct list_head",
        "name": "wait_list",
        "key": true,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "等待获取该 mutex 的阻塞线程队列"
      },
      {
        "type": "void * / struct lockdep_map",
        "name": "magic / dep_map",
        "key": false,
        "val": "CONFIG_DEBUG_MUTEXES=y (已启!) 调试魔数校验"
      }
    ]
  },
  "dma_buf": {
    "cat": "prim",
    "name": "struct dma_buf (跨驱动/跨进程共享内存统一句柄 · 全16成员)",
    "loc": "linux/include/linux/dma-buf.h:356-503 & libenc24 USE_TACOSYS=1",
    "role": "当 USE_TACOSYS=1 时，EWLMallocLinear(H.264) 与 jpeg_pool_init(JPEG 64MB 池) 通过 libdmabufheap 从 carveout-heap-cacheable 分配并返回匿名 dmabuf fd，对应内核此结构。",
    "fields": [
      {
        "type": "size_t",
        "name": "size",
        "key": true,
        "val": "缓冲区大小（整个生命周期不变）"
      },
      {
        "type": "struct file *",
        "name": "file",
        "key": true,
        "sub": "file",
        "subLbl": "▸ 展开 anon struct file",
        "val": "★ anon_inode_getfile(\"[dmabuf]\", &dma_buf_fops, dmabuf) — 无 /dev 路径的匿名文件句柄"
      },
      {
        "type": "struct list_head",
        "name": "attachments",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "受 resv 保护的 struct dma_buf_attachment 链表"
      },
      {
        "type": "const struct dma_buf_ops *",
        "name": "ops",
        "key": true,
        "sub": "dma_buf_ops",
        "subLbl": "▸ 展开 dma_buf_ops",
        "val": "★ 指向导出者驱动回调表 (carveout-heap-cacheable 实现的 dma_buf_ops)"
      },
      {
        "type": "unsigned",
        "name": "vmapping_counter",
        "key": false,
        "val": "内核 vmap 引用计数"
      },
      {
        "type": "struct iosys_map",
        "name": "vmap_ptr",
        "key": false,
        "sub": "iosys_map",
        "subLbl": "▸ 展开 struct iosys_map",
        "val": "当前内核 vmap 地址封装 (IO 内存 / 系统内存统一指针)"
      },
      {
        "type": "const char *",
        "name": "exp_name",
        "key": false,
        "val": "导出者堆名字符串 (例如 \"carveout-heap-cacheable\")"
      },
      {
        "type": "const char *",
        "name": "name",
        "key": false,
        "val": "用户态通过 DMA_BUF_SET_NAME 设置的可读调试名"
      },
      {
        "type": "spinlock_t",
        "name": "name_lock",
        "key": false,
        "val": "读保护 name 的自旋锁"
      },
      {
        "type": "struct module *",
        "name": "owner",
        "key": false,
        "val": "导出方所属内核模块指针"
      },
      {
        "type": "struct list_head",
        "name": "list_node",
        "key": false,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂入全局 db_list (/proc/dma_buf/bufinfo 遍历数据源!)"
      },
      {
        "type": "void *",
        "name": "priv",
        "key": true,
        "val": "底层 carveout 连续物理段描述符指针 (由 dma-buf exporter 持有)"
      },
      {
        "type": "struct dma_resv *",
        "name": "resv",
        "key": true,
        "sub": "dma_resv",
        "subLbl": "▸ 展开 struct dma_resv",
        "val": "★ 隐式同步 Reservation Object (挂载读/写 dma_fence)"
      },
      {
        "type": "wait_queue_head_t",
        "name": "poll",
        "key": false,
        "sub": "wait_queue_head",
        "subLbl": "▸ 展开 wait_queue_head",
        "val": "用户态 poll(dmabuf_fd) 等待队列"
      },
      {
        "type": "struct dma_buf_poll_cb_t",
        "name": "cb_in / cb_out",
        "key": false,
        "sub": "dma_buf_poll_cb_t",
        "subLbl": "▸ 展开 poll_cb_t",
        "val": "读/写方向 poll 挂在 dma_fence 上的异步唤醒回调结构"
      },
      {
        "type": "struct dma_buf_sysfs_entry *",
        "name": "sysfs_entry",
        "key": false,
        "val": "#ifdef CONFIG_DMABUF_SYSFS_STATS (当前 defconfig 未开启, 未编入)"
      }
    ]
  },
  "dma_buf_ops": {
    "cat": "prim",
    "name": "struct dma_buf_ops (Exporter 必须实现的虚表 · 全15成员)",
    "loc": "linux/include/linux/dma-buf.h:37-342",
    "role": "DMA-BUF 内存导出回调表（含当前内核分支的物理地址获取等扩展），供 EWL 与 JPEG 池跨 CPU/H1 硬件映射与 Cache 同步。",
    "fields": [
      {
        "type": "bool",
        "name": "cache_sgt_mapping",
        "key": false,
        "val": "框架是否缓存首次 sg_table 映射"
      },
      {
        "type": "int (*)(struct dma_buf *, struct dma_buf_attachment *)",
        "name": "attach",
        "key": false,
        "val": "外设设备挂载回调 (绑定 DMA 设备约束)"
      },
      {
        "type": "void (*)(struct dma_buf *, struct dma_buf_attachment *)",
        "name": "detach",
        "key": false,
        "val": "解除关联"
      },
      {
        "type": "int (*)(struct dma_buf_attachment *)",
        "name": "pin",
        "key": false,
        "val": "动态搬移场景固定页面 (可选)"
      },
      {
        "type": "void (*)(struct dma_buf_attachment *)",
        "name": "unpin",
        "key": false,
        "val": "解除固定 (可选)"
      },
      {
        "type": "struct sg_table *(*)(struct dma_buf_attachment *, enum dma_data_direction)",
        "name": "map_dma_buf",
        "key": true,
        "val": "★ [必选] 为 NPU/VENC 生成设备 DMA 地址 scatter-gather 表!"
      },
      {
        "type": "void (*)(struct dma_buf_attachment *, struct sg_table *, enum dma_data_direction)",
        "name": "unmap_dma_buf",
        "key": true,
        "val": "[必选] 释放 DMA 映射"
      },
      {
        "type": "void (*)(struct dma_buf *)",
        "name": "release",
        "key": true,
        "val": "★ [必选] 当 file->f_count 归 0 时释放私有 backing/pages!"
      },
      {
        "type": "int (*)(struct dma_buf *, enum dma_data_direction)",
        "name": "begin_cpu_access",
        "key": true,
        "val": "DMA_BUF_IOCTL_SYNC(START) CPU 刷 Cache 前置同步"
      },
      {
        "type": "int (*)(struct dma_buf *, enum dma_data_direction)",
        "name": "end_cpu_access",
        "key": true,
        "val": "DMA_BUF_IOCTL_SYNC(END) CPU 刷 Cache 收尾同步"
      },
      {
        "type": "int (*)(struct dma_buf *, struct vm_area_struct *)",
        "name": "mmap",
        "key": true,
        "val": "用户态 mmap(dmabuf_fd) 映射到虚拟地址空间"
      },
      {
        "type": "int (*)(struct dma_buf *, struct iosys_map *)",
        "name": "vmap",
        "key": false,
        "val": "内核驱动通过虚拟地址访问该 dmabuf"
      },
      {
        "type": "void (*)(struct dma_buf *, struct iosys_map *)",
        "name": "vunmap",
        "key": false,
        "val": "解除内核虚拟地址映射"
      },
      {
        "type": "int (*)(struct dma_buf *, dma_addr_t *, size_t *)",
        "name": "get_phys_addr",
        "key": true,
        "val": "★ [BSP #if CONFIG_DMABUF_PHYS_ADDR=y] DMA_BUF_IOCTL_PHYS 查询物理地址!"
      },
      {
        "type": "int (*)(struct dma_buf *, const struct dma_buf_subfd_desc *, u32, struct dma_buf **)",
        "name": "create_subfds",
        "key": true,
        "val": "★ [BSP扩展] DMA_BUF_IOCTL_SUBFD_CREATE (供需要切分偏移子缓冲的媒体组件使用)"
      },
      {
        "type": "struct dma_buf *(*)(struct dma_buf *)",
        "name": "get_parent",
        "key": false,
        "val": "[BSP扩展] 返回分裂子 dmabuf 的母 dma_buf"
      }
    ]
  },
  "dma_resv": {
    "cat": "prim",
    "name": "struct dma_resv (DMA 缓冲区隐式同步围栏仓 · 全2成员)",
    "loc": "linux/include/linux/dma-resv.h:155-179",
    "role": "挂载于 struct dma_buf->resv 的读写同步围栏容器，协调 CPU Cache 与硬件 DMA 访问顺序。",
    "fields": [
      {
        "type": "struct ww_mutex",
        "name": "lock",
        "key": true,
        "val": "Wait/Wound 死锁避免互斥锁 (多缓冲区同时加锁防死锁)"
      },
      {
        "type": "struct dma_resv_list __rcu *",
        "name": "fences",
        "key": true,
        "val": "★ RCU 保护的 dma_fence* 数组 (按 KERNEL < WRITE < READ < BOOKKEEP 分级)"
      }
    ]
  },
  "iosys_map": {
    "cat": "prim",
    "name": "struct iosys_map (系统内存 / IO内存统一指针 · 全2成员)",
    "loc": "linux/include/linux/iosys-map.h:109-115",
    "role": "dma_buf_vmap() 统一返回指针：通过 is_iomem 区分应使用普通 memcpy 还是 memcpy_toio。",
    "fields": [
      {
        "type": "union { void __iomem *vaddr_iomem; void *vaddr; }",
        "name": "vaddr_iomem / vaddr",
        "key": true,
        "val": "互斥联合体：CPU 系统内存指针或 IOMEM 指针"
      },
      {
        "type": "bool",
        "name": "is_iomem",
        "key": true,
        "val": "true=IO 映射地址；false=系统内存虚拟地址"
      }
    ]
  },
  "wait_queue_head": {
    "cat": "prim",
    "name": "struct wait_queue_head (wait_queue_head_t 睡眠唤醒队列 · 全2成员)",
    "loc": "linux/include/linux/wait.h:37-40",
    "role": "被 struct dma_buf.poll 与 struct sync_file.wq 使用，用来阻塞和唤醒调用 poll/epoll 的进程。",
    "fields": [
      {
        "type": "spinlock_t",
        "name": "lock",
        "key": false,
        "val": "保护等待项链表并发加入/唤醒的自旋锁"
      },
      {
        "type": "struct list_head",
        "name": "head",
        "key": true,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂载所有等待中的 wait_queue_entry"
      }
    ]
  },
  "dma_buf_poll_cb_t": {
    "cat": "prim",
    "name": "struct dma_buf_poll_cb_t (dmabuf->cb_in/cb_out 内嵌回调 · 全3成员)",
    "loc": "linux/include/linux/dma-buf.h:485-490",
    "role": "内嵌于 struct dma_buf 内，用于把 wait_queue_head 与 fence signal 回调桥接起来。",
    "fields": [
      {
        "type": "struct dma_fence_cb",
        "name": "cb",
        "key": false,
        "val": "挂到 dma_fence->cb_list 上的回调节点"
      },
      {
        "type": "wait_queue_head_t *",
        "name": "poll",
        "key": true,
        "sub": "wait_queue_head",
        "subLbl": "▸ 展开 wait_queue_head",
        "val": "指向所属 dma_buf->poll 等待队列"
      },
      {
        "type": "__poll_t",
        "name": "active",
        "key": false,
        "val": "当前监听的事件位掩码 (EPOLLIN / EPOLLOUT)"
      }
    ]
  }
};
