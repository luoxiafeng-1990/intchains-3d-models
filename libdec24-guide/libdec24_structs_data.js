/* Auto-generated verified v35 Struct2ColCard3D database for libdec24 */
window.PROJECT_STRUCT_CATEGORIES = [
  {
    "id": "all",
    "label": "全部 (34)"
  },
  {
    "id": "ta_api",
    "label": "TACO 用户态业务"
  },
  {
    "id": "core",
    "label": "VCDec / H264 / PPU"
  },
  {
    "id": "dwl",
    "label": "DWL / VCMD / VFS"
  }
];

window.PROJECT_STRUCT_DEFAULT_CHAIN = ['Client', 'DecoderInstance', 'HANTRODWL'];

window.PROJECT_STRUCT_DB = {
  "Client": {
    "name": "struct Client",
    "cat": "ta_api",
    "role": "VDEC 通道级大总管：持有输入流 DMA、64 槽输出帧池、sticky 致命错、PTS/DTS",
    "loc": "software/ta_api/taco_vdec_chn_api.h:64-106",
    "fields": [
      {
        "name": "demuxer",
        "type": "Demuxer",
        "val": "Demuxer instance."
      },
      {
        "name": "decoder",
        "type": "DecInst",
        "val": "Decoder instance.",
        "key": true
      },
      {
        "name": "yuvsink",
        "type": "YuvSink *",
        "val": "Yuvsink instance."
      },
      {
        "name": "dwl",
        "type": "const void*",
        "val": "OS wrapper layer instance and function pointers.",
        "key": true
      },
      {
        "name": "dec_done",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "dec_done",
        "type": "sem_t",
        "val": "Semaphore which is signalled when decoding is done."
      },
      {
        "name": "buffers[NUM_OF_STREAM_BUFFERS]",
        "type": "struct DecInput",
        "val": "Stream buffers.",
        "sub": "DecInput",
        "subLbl": "DecInput",
        "key": true
      },
      {
        "name": "sei_buffer",
        "type": "struct SEI_buffer",
        "val": "SEI_buffer"
      },
      {
        "name": "t35_hdr_parma",
        "type": "T35_HDR_Param",
        "val": "t35 hdr"
      },
      {
        "name": "num_of_output_pics",
        "type": "u32",
        "val": "Counter for number of pictures decoded."
      },
      {
        "name": "pic_fifo",
        "type": "FifoInst",
        "val": "Picture FIFO to parallelize output."
      },
      {
        "name": "parallel_output_thread",
        "type": "pthread_t",
        "val": "Parallel output thread handle."
      },
      {
        "name": "test_params",
        "type": "struct TestParams",
        "val": "Parameters for the testing.",
        "sub": "TestParams",
        "subLbl": "TestParams",
        "key": true
      },
      {
        "name": "first_fatal_code",
        "type": "int",
        "val": "Atomic sticky error; cleared only by channel destruction."
      },
      {
        "name": "eos",
        "type": "u8",
        "val": "Flag telling whether client has encountered end of stream."
      },
      {
        "name": "cycle_count",
        "type": "u32",
        "val": "Sum of average cycles/mb counts"
      },
      {
        "name": "bitrate_count",
        "type": "u32",
        "val": "Sum of bitrate for all frame"
      },
      {
        "name": "bw_rd_count",
        "type": "long int",
        "val": "Sum of read bandwidth"
      },
      {
        "name": "bw_wr_count",
        "type": "long int",
        "val": "Sum of write bandwidth"
      },
      {
        "name": "dec_initialized",
        "type": "u8",
        "val": "Flag indicating whether decoder has been initialized successfully."
      },
      {
        "name": "new_hdr",
        "type": "u8",
        "val": "Flag indicating whether a new header is coming."
      },
      {
        "name": "ext_buffers[MAX_BUFFERS]",
        "type": "struct DWLLinearMem",
        "val": "实例成员",
        "sub": "DWLLinearMem",
        "subLbl": "DWLLinearMem",
        "key": true
      },
      {
        "name": "is_used[MAX_BUFFERS]",
        "type": "bool",
        "val": "实例成员"
      },
      {
        "name": "max_buffers",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "num_pics_to_display",
        "type": "u32",
        "val": "Picture numbers to be displayed."
      },
      {
        "name": "ext_frm_buffers[MAX_BUFFERS]",
        "type": "struct DWLLinearMem",
        "val": "实例成员",
        "sub": "DWLLinearMem",
        "subLbl": "DWLLinearMem",
        "key": true
      },
      {
        "name": "max_frm_buffers",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "multi_client[MAX_STREAMS]",
        "type": "struct Client *",
        "val": "实例成员"
      },
      {
        "name": "argc",
        "type": "i32",
        "val": "实例成员"
      },
      {
        "name": "argv",
        "type": "char **",
        "val": "Command line parameter..."
      },
      {
        "name": "pending_input_pts",
        "type": "u64",
        "val": "PTS for next decode operation"
      },
      {
        "name": "pending_input_dts",
        "type": "u64",
        "val": "DTS for next decode operation"
      }
    ]
  },
  "taco_vdec_output_ctx": {
    "name": "struct taco_vdec_output_ctx",
    "cat": "ta_api",
    "role": "输出帧跨代次安全包裹体（挂在 pic_data_internal，支持跨 delete 释放）",
    "loc": "software/ta_api/taco_vdec_interface.c:291-296",
    "fields": [
      {
        "name": "reset_generation",
        "type": "uint64_t",
        "val": "实例成员"
      },
      {
        "name": "pic",
        "type": "struct DecPictures *",
        "val": "实例成员",
        "sub": "DecPictures",
        "subLbl": "DecPictures",
        "key": true
      },
      {
        "name": "split_mem[2]",
        "type": "struct DWLLinearMem",
        "val": "实例成员",
        "sub": "DWLLinearMem",
        "subLbl": "DWLLinearMem",
        "key": true
      },
      {
        "name": "has_split[2]",
        "type": "bool",
        "val": "实例成员"
      }
    ]
  },
  "capture": {
    "name": "struct capture",
    "cat": "ta_api",
    "role": "生产级异步码流黑匣子会话（内存环形预录 + flock 配额 + -102 落盘）",
    "loc": "software/ta_api/taco_vdec_capture.c:27-44",
    "fields": [
      {
        "name": "id",
        "type": "TacoVdecCaptureId",
        "val": "实例成员"
      },
      {
        "name": "handle",
        "type": "TacoVidCodHandle",
        "val": "Identity only; never dereferenced."
      },
      {
        "name": "cfg",
        "type": "TacoVdecCaptureConfig",
        "val": "实例成员"
      },
      {
        "name": "info",
        "type": "TacoVdecCaptureInfo",
        "val": "实例成员"
      },
      {
        "name": "options",
        "type": "TacoVdecCaptureOptions",
        "val": "实例成员"
      },
      {
        "name": "context",
        "type": "char *",
        "val": "实例成员"
      },
      {
        "name": "tail",
        "type": "struct record *head, *",
        "val": "实例成员",
        "key": true
      },
      {
        "name": "thread",
        "type": "pthread_t",
        "val": "实例成员"
      },
      {
        "name": "auto_release",
        "type": "int dirfd, stopping, done, releasing,",
        "val": "实例成员"
      },
      {
        "name": "generation",
        "type": "uint64_t offset, segment_size, instance,",
        "val": "实例成员"
      },
      {
        "name": "segment",
        "type": "unsigned",
        "val": "实例成员"
      },
      {
        "name": "reservation",
        "type": "int",
        "val": "实例成员"
      },
      {
        "name": "trigger_reason",
        "type": "uint32_t",
        "val": "实例成员"
      },
      {
        "name": "evicted",
        "type": "uint64_t trigger_ns, deadline_ns, first_saved_submit,",
        "val": "实例成员"
      },
      {
        "name": "last_saved_ns",
        "type": "uint64_t first_saved_ns,",
        "val": "实例成员"
      },
      {
        "name": "post_complete",
        "type": "int",
        "val": "实例成员"
      }
    ]
  },
  "taco_pp_instance_t": {
    "name": "struct taco_pp_instance_t",
    "cat": "ta_api",
    "role": "独立 PP0 实例槽位（绑 vdec1 @ /dev/hantrodec_pp）",
    "loc": "software/ta_api/taco_pp_internal.c:169-186",
    "fields": [
      {
        "name": "vpp_inst",
        "type": "void *",
        "val": "VCDec实例"
      },
      {
        "name": "dwl",
        "type": "void *",
        "val": "DWL实例",
        "key": true
      },
      {
        "name": "dec_cfg",
        "type": "struct DecConfig",
        "val": "解码配置",
        "key": true
      },
      {
        "name": "config",
        "type": "taco_pp_config0_t",
        "val": "配置副本"
      },
      {
        "name": "ref_count",
        "type": "int",
        "val": "引用计数",
        "key": true
      },
      {
        "name": "last_used",
        "type": "time_t",
        "val": "最后使用时间"
      },
      {
        "name": "state",
        "type": "int",
        "val": "实例状态 (0=idle, 1=busy, 2=error)",
        "key": true
      },
      {
        "name": "initialized",
        "type": "int",
        "val": "是否已初始化",
        "key": true
      },
      {
        "name": "in_use",
        "type": "int",
        "val": "槽位是否被使用"
      }
    ]
  },
  "taco_pp_pool_t": {
    "name": "struct taco_pp_pool_t",
    "cat": "ta_api",
    "role": "独立 PP 128 槽实例数组 + 池级互斥锁",
    "loc": "software/ta_api/taco_pp_internal.c:195-205",
    "fields": [
      {
        "name": "instances[MAX_PP_INSTANCES_PER_POOL]",
        "type": "taco_pp_instance_t",
        "val": "实例数组"
      },
      {
        "name": "instance_count",
        "type": "int",
        "val": "当前实例数量"
      },
      {
        "name": "last_cleanup",
        "type": "time_t",
        "val": "最后清理时间"
      },
      {
        "name": "last_used",
        "type": "time_t",
        "val": "池最后使用时间"
      },
      {
        "name": "created_time",
        "type": "time_t",
        "val": "池创建时间"
      },
      {
        "name": "pool_mutex",
        "type": "pthread_mutex_t",
        "val": "池访问锁"
      },
      {
        "name": "initialized",
        "type": "int",
        "val": "是否已初始化",
        "key": true
      },
      {
        "name": "pool_id",
        "type": "int",
        "val": "池ID"
      },
      {
        "name": "in_use",
        "type": "int",
        "val": "池是否被使用"
      }
    ]
  },
  "JpegDecoderImpl": {
    "name": "struct JpegDecoderImpl",
    "cat": "ta_api",
    "role": "JPEG 多实例私有上下文（每实例独享输出追踪，绝不共用全局输出）",
    "loc": "software/ta_api/taco_jpeg_interface.c:40-50",
    "fields": [
      {
        "name": "pub",
        "type": "TacoJpuJPEGDecoder",
        "val": "实例成员"
      },
      {
        "name": "dec_picture",
        "type": "struct DecPictures",
        "val": "实例成员",
        "sub": "DecPictures",
        "subLbl": "DecPictures",
        "key": true
      },
      {
        "name": "stream_mem_input[MAX_STRM_BUFFERS]",
        "type": "struct DWLLinearMem",
        "val": "实例成员",
        "sub": "DWLLinearMem",
        "subLbl": "DWLLinearMem",
        "key": true
      },
      {
        "name": "stream_mem_status[MAX_STRM_BUFFERS]",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "frame_mem_status[MAX_BUFFERS]",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "user_alloc_output_buffer[MAX_BUFFERS]",
        "type": "struct DWLLinearMem",
        "val": "实例成员",
        "sub": "DWLLinearMem",
        "subLbl": "DWLLinearMem",
        "key": true
      },
      {
        "name": "tracked_ext_buffers[MAX_BUFFERS]",
        "type": "struct DWLLinearMem",
        "val": "实例成员",
        "sub": "DWLLinearMem",
        "subLbl": "DWLLinearMem",
        "key": true
      },
      {
        "name": "size_luma",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "size_chroma",
        "type": "u32",
        "val": "实例成员"
      }
    ]
  },
  "DecoderInstance": {
    "name": "struct DecoderInstance",
    "cat": "core",
    "role": "Sync 模式控制面状态机：持 input_queue、buffer_release_sem 背压与解码结果锁",
    "loc": "software/test/common/decapi.c:157-196",
    "fields": [
      {
        "name": "dec",
        "type": "DecoderWrapper",
        "val": "实例成员"
      },
      {
        "name": "state",
        "type": "enum DecodingState",
        "val": "实例成员",
        "key": true
      },
      {
        "name": "input_queue",
        "type": "FifoInst",
        "val": "实例成员"
      },
      {
        "name": "decode_thread",
        "type": "pthread_t",
        "val": "实例成员"
      },
      {
        "name": "output_thread",
        "type": "pthread_t",
        "val": "实例成员"
      },
      {
        "name": "cs_mutex",
        "type": "pthread_mutex_t",
        "val": "实例成员"
      },
      {
        "name": "eos_mutex",
        "type": "pthread_mutex_t",
        "val": "实例成员"
      },
      {
        "name": "resource_mutex",
        "type": "pthread_mutex_t",
        "val": "实例成员"
      },
      {
        "name": "eos_cond",
        "type": "pthread_cond_t",
        "val": "实例成员"
      },
      {
        "name": "resource_cond",
        "type": "pthread_cond_t",
        "val": "实例成员"
      },
      {
        "name": "eos_ready",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "resources_acquired",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "current_command",
        "type": "struct Command*",
        "val": "实例成员"
      },
      {
        "name": "buffer_status",
        "type": "struct DecOutput",
        "val": "实例成员"
      },
      {
        "name": "client",
        "type": "struct DecClientHandle",
        "val": "实例成员"
      },
      {
        "name": "sequence_info",
        "type": "struct DecSequenceInfo",
        "val": "实例成员",
        "key": true
      },
      {
        "name": "dwl",
        "type": "struct DWL *",
        "val": "实例成员",
        "key": true
      },
      {
        "name": "dwl_inst",
        "type": "const void*",
        "val": "实例成员"
      },
      {
        "name": "pending_eos",
        "type": "u8",
        "val": "TODO(vmr): slightly ugly, figure out better way."
      },
      {
        "name": "max_num_of_decoded_pics",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "num_of_decoded_pics",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "void (*stream_decoded)(void* inst)",
        "type": "void (*stream_decoded)(void* inst)",
        "val": "实例成员"
      },
      {
        "name": "picture_in_display",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "init_config",
        "type": "struct DecInitConfig",
        "val": "实例成员",
        "sub": "DecInitConfig",
        "subLbl": "DecInitConfig",
        "key": true
      },
      {
        "name": "config",
        "type": "struct DecConfig",
        "val": "实例成员",
        "key": true
      },
      {
        "name": "flush_sem",
        "type": "sem_t",
        "val": "实例成员"
      },
      {
        "name": "buffer_release_sem",
        "type": "sem_t",
        "val": "Semaphore to signal buffer release"
      },
      {
        "name": "waiting_for_buffer_release",
        "type": "u8",
        "val": "Flag indicating decoder is waiting for buffer release"
      },
      {
        "name": "buffer_wait_count",
        "type": "u32",
        "val": "Count of times decoder waited for buffer"
      },
      {
        "name": "buffer_signal_count",
        "type": "u32",
        "val": "Count of buffer release signals sent"
      },
      {
        "name": "taco_decode_result",
        "type": "enum DecRet",
        "val": "实例成员"
      },
      {
        "name": "result_mutex",
        "type": "pthread_mutex_t",
        "val": "Mutex to protect decode result"
      }
    ]
  },
  "TestParams": {
    "name": "struct TestParams",
    "cat": "core",
    "role": "伪 CLI 解析输出总参数表（PPU0/1 配置、对齐、RFC、错误容忍）",
    "loc": "software/test/common/command_line_parser.h:102-232",
    "fields": [
      {
        "name": "in_tb_cfg_file_name",
        "type": "char*",
        "val": "实例成员"
      },
      {
        "name": "in_file_name[1024]",
        "type": "char",
        "val": "实例成员"
      },
      {
        "name": "out_file_name[2*DEC_MAX_OUT_COUNT]",
        "type": "char*",
        "val": "实例成员"
      },
      {
        "name": "num_of_decoded_pics",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "max_temporal_layer",
        "type": "i8",
        "val": "The maximum temporal layer that the VCD supports decoding."
      },
      {
        "name": "hw_format",
        "type": "enum DecPictureFormat",
        "val": "实例成员"
      },
      {
        "name": "sink_type",
        "type": "enum SinkType",
        "val": "实例成员"
      },
      {
        "name": "pp_enabled",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "display_cropped",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "hw_traces",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "trace_target",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "extra_output_thread",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "disable_display_order",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "skip_frame",
        "type": "enum DecSkipFrameMode",
        "val": "Skip some frames when decoding."
      },
      {
        "name": "index_file_name",
        "type": "char*",
        "val": "Use index file get stream length to decoder."
      },
      {
        "name": "input_buffer_size",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "error_handling",
        "type": "enum DecErrorHandling",
        "val": "Error handling mode."
      },
      {
        "name": "error_ratio",
        "type": "u32",
        "val": "Error ratio, used for DEC_EC_OUT_DECISION."
      },
      {
        "name": "in_luma_file[1024]",
        "type": "char",
        "val": "实例成员"
      },
      {
        "name": "in_chroma_file[1024]",
        "type": "char",
        "val": "实例成员"
      },
      {
        "name": "in_luma_table_file[1024]",
        "type": "char",
        "val": "实例成员"
      },
      {
        "name": "in_chroma_table_file[1024]",
        "type": "char",
        "val": "实例成员"
      },
      {
        "name": "in_table_file[1024]",
        "type": "char",
        "val": "实例成员"
      },
      {
        "name": "convert_tiled_output",
        "type": "u32",
        "val": "Convert tiled output pictures to raster scan"
      },
      {
        "name": "save_index",
        "type": "u32",
        "val": "Save index file"
      },
      {
        "name": "num_buffers",
        "type": "u32",
        "val": "To use n frame buffers in decoder specified by user"
      },
      {
        "name": "dpb_mode",
        "type": "enum DecDpbMode",
        "val": "DPB stores interlaced content as fields (default: frames)"
      },
      {
        "name": "convert_to_frame_dpb",
        "type": "u32",
        "val": "Convert output to frame mode even if field DPB mode used"
      },
      {
        "name": "use_extra_buffers",
        "type": "u32",
        "val": "Add extra external buffer randomly"
      },
      {
        "name": "allocate_extra_buffers_in_output",
        "type": "u32",
        "val": "Add extra external buffer in ouput thread"
      },
      {
        "name": "stream_trace",
        "type": "char *",
        "val": "file.hex stream control trace file"
      },
      {
        "name": "use_ref_idct",
        "type": "u32",
        "val": "Use reference idct (implies cropping)"
      },
      {
        "name": "support_asofmo_stream",
        "type": "u32",
        "val": "1: aso/fmo stream, 0: non-aso/fmo stream"
      },
      {
        "name": "only_full_resolution",
        "type": "u8",
        "val": "jpeg full resolution only without thumbnail"
      },
      {
        "name": "ri_mc_enable",
        "type": "u8",
        "val": "restart interval based on multicore decoding (JPEG)"
      },
      {
        "name": "instant_buffer",
        "type": "u32",
        "val": "jpeg output buffer provided by user"
      },
      {
        "name": "snap_shot",
        "type": "u32",
        "val": "Set decode format to webp"
      },
      {
        "name": "extra_strm_buffer_bits",
        "type": "i32",
        "val": "Add n bytes of extra space after stream buffer for decoder"
      },
      {
        "name": "user_mem_alloc",
        "type": "u32",
        "val": "User allocates picture buffers"
      },
      {
        "name": "alpha",
        "type": "u32",
        "val": "Stream contains alpha channelt"
      },
      {
        "name": "strm_fmt_sorenson",
        "type": "enum DecInputFormat",
        "val": "Decode Sorenson Spark stream"
      },
      {
        "name": "strm_fmt_custom",
        "type": "enum DecInputFormat",
        "val": "Decode DivX4 or DivX5 stream"
      },
      {
        "name": "long_stream",
        "type": "u32",
        "val": "Enable support for long streams."
      },
      {
        "name": "enable_frame_picture",
        "type": "u32",
        "val": "Enable frame picture writing in multiresolutin output."
      },
      {
        "name": "rv_input",
        "type": "u32",
        "val": "Input file in RealVideo format"
      },
      {
        "name": "file_format",
        "type": "enum FileFormat",
        "val": "实例成员"
      },
      {
        "name": "read_mode",
        "type": "enum StreamReadMode",
        "val": "实例成员"
      },
      {
        "name": "error_sim",
        "type": "struct ErrorSimulationParams",
        "val": "实例成员"
      },
      {
        "name": "decoder_mode",
        "type": "enum DecDecoderMode",
        "val": "实例成员"
      },
      {
        "name": "ppu_cfg[DEC_MAX_OUT_COUNT]",
        "type": "PpUnitConfig",
        "val": "实例成员",
        "key": true
      },
      {
        "name": "delogo_params[2]",
        "type": "DelogoConfig",
        "val": "实例成员"
      },
      {
        "name": "align",
        "type": "DecPicAlignment",
        "val": "实例成员"
      },
      {
        "name": "align_h",
        "type": "DecPicAlignment",
        "val": "实例成员"
      },
      {
        "name": "compress_bypass",
        "type": "u8",
        "val": "compressor bypass flag"
      },
      {
        "name": "is_ringbuffer",
        "type": "u8",
        "val": "ringbuffer mode by default"
      },
      {
        "name": "pp_standalone",
        "type": "u32",
        "val": "PP in standalone mode"
      },
      {
        "name": "out_format_conv",
        "type": "u32",
        "val": "output format conversion enabled in TB (via -T/-S/-P options)"
      },
      {
        "name": "mc_enable",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "mvc",
        "type": "u32",
        "val": "MVC for H264."
      },
      {
        "name": "disable_late_hw_sync",
        "type": "int",
        "val": "实例成员"
      },
      {
        "name": "disable_clock_gating",
        "type": "int",
        "val": "实例成员"
      },
      {
        "name": "disable_dram_throttle",
        "type": "int",
        "val": "实例成员"
      },
      {
        "name": "ref_cache_size",
        "type": "unsigned",
        "val": "实例成员"
      },
      {
        "name": "use_pdec_for_dump",
        "type": "bool",
        "val": "实例成员"
      },
      {
        "name": "print_hw_perf",
        "type": "bool",
        "val": "实例成员"
      },
      {
        "name": "default_bs",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "tile_transpose",
        "type": "bool",
        "val": "实例成员"
      },
      {
        "name": "oppoints",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "hw_conceal",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "auxinfo",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "disable_slice",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "rgb_stan",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "rgb_alpha",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "video_range",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "rlc_mode",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "pp_filter",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "x_filter_param",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "y_filter_param",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "nstream",
        "type": "i32",
        "val": "实例成员"
      },
      {
        "name": "nstrmcfg",
        "type": "i32",
        "val": "实例成员"
      },
      {
        "name": "multimode",
        "type": "i32",
        "val": "Multi-stream mode, 0--disable, 1--mult-thread //Next: 2--multi-process"
      },
      {
        "name": "streamcfg[MAX_STREAMS]",
        "type": "char *",
        "val": "实例成员"
      },
      {
        "name": "dec_dev",
        "type": "char *",
        "val": "实例成员"
      },
      {
        "name": "mem_dev",
        "type": "char *",
        "val": "实例成员"
      },
      {
        "name": "axi_lg_r",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "axi_lg_w",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "logOutDir",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "logOutLevel",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "logTraceMap",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "logCheckMap",
        "type": "u32",
        "val": "实例成员"
      }
    ]
  },
  "VCDecInst": {
    "name": "struct VCDecInst",
    "cat": "core",
    "role": "Unified Decoder Wrapper：18 个统一虚函数指针路由 4 大引擎",
    "loc": "software/source/common/vcdecapi.c:151-208",
    "fields": [
      {
        "name": "codec",
        "type": "enum DecCodec",
        "val": "实例成员"
      },
      {
        "name": "inst",
        "type": "void *",
        "val": "pointer to real decoder instance created by xxxDecInit API."
      },
      {
        "name": "enum DecRet (*VCDecInit)(struct VCDecInst *inst, struct DecInitConfig *init_config)",
        "type": "enum DecRet (*VCDecInit)(struct VCDecInst *inst, struct DecInitConfig *init_config)",
        "val": "实例成员",
        "sub": "DecInitConfig",
        "subLbl": "DecInitConfig",
        "key": true
      },
      {
        "name": "enum DecRet (*VCDecGetInfo)(struct VCDecInst *vcdec, struct DecSequenceInfo *info)",
        "type": "enum DecRet (*VCDecGetInfo)(struct VCDecInst *vcdec, struct DecSequenceInfo *info)",
        "val": "实例成员",
        "key": true
      },
      {
        "name": "enum DecRet (*VCDecSetInfo)(struct VCDecInst *vcdec, struct DecConfig *config)",
        "type": "enum DecRet (*VCDecSetInfo)(struct VCDecInst *vcdec, struct DecConfig *config)",
        "val": "实例成员",
        "key": true
      },
      {
        "name": "enum DecRet (*VCDecDecode)(struct VCDecInst *vcdec, struct DecOutput *output, struct DecInputParameters *param)",
        "type": "enum DecRet (*VCDecDecode)(struct VCDecInst *vcdec, struct DecOutput *output, struct DecInputParameters *param)",
        "val": "实例成员"
      },
      {
        "name": "enum DecRet (*VCDecNextPicture)(struct VCDecInst *vcdec, struct DecPictures *pic)",
        "type": "enum DecRet (*VCDecNextPicture)(struct VCDecInst *vcdec, struct DecPictures *pic)",
        "val": "实例成员",
        "sub": "DecPictures",
        "subLbl": "DecPictures",
        "key": true
      },
      {
        "name": "enum DecRet (*VCDecPictureConsumed)(struct VCDecInst *vcdec, struct DecPictures *pic)",
        "type": "enum DecRet (*VCDecPictureConsumed)(struct VCDecInst *vcdec, struct DecPictures *pic)",
        "val": "实例成员",
        "sub": "DecPictures",
        "subLbl": "DecPictures",
        "key": true
      },
      {
        "name": "enum DecRet (*VCDecEndOfStream)(struct VCDecInst *vcdec)",
        "type": "enum DecRet (*VCDecEndOfStream)(struct VCDecInst *vcdec)",
        "val": "实例成员"
      },
      {
        "name": "enum DecRet (*VCDecGetBufferInfo)(struct VCDecInst *vcdec, struct DecBufferInfo *buf_info)",
        "type": "enum DecRet (*VCDecGetBufferInfo)(struct VCDecInst *vcdec, struct DecBufferInfo *buf_info)",
        "val": "实例成员"
      },
      {
        "name": "enum DecRet (*VCDecAddBuffer)(struct VCDecInst *vcdec, struct DWLLinearMem *buf)",
        "type": "enum DecRet (*VCDecAddBuffer)(struct VCDecInst *vcdec, struct DWLLinearMem *buf)",
        "val": "实例成员",
        "sub": "DWLLinearMem",
        "subLbl": "DWLLinearMem",
        "key": true
      },
      {
        "name": "enum DecRet (*VCDecUseExtraFrmBuffers)(struct VCDecInst *vcdec, u32 n)",
        "type": "enum DecRet (*VCDecUseExtraFrmBuffers)(struct VCDecInst *vcdec, u32 n)",
        "val": "实例成员"
      },
      {
        "name": "enum DecRet (*VCDecPeek)(struct VCDecInst *vcdec, struct DecPictures *pic)",
        "type": "enum DecRet (*VCDecPeek)(struct VCDecInst *vcdec, struct DecPictures *pic)",
        "val": "new",
        "sub": "DecPictures",
        "subLbl": "DecPictures",
        "key": true
      },
      {
        "name": "enum DecRet (*VCDecAbort)(struct VCDecInst *vcdec)",
        "type": "enum DecRet (*VCDecAbort)(struct VCDecInst *vcdec)",
        "val": "new"
      },
      {
        "name": "enum DecRet (*VCDecAbortAfter)(struct VCDecInst *vcdec)",
        "type": "enum DecRet (*VCDecAbortAfter)(struct VCDecInst *vcdec)",
        "val": "new"
      },
      {
        "name": "void (*VCDecSetNoReorder)(struct VCDecInst *vcdec, u32 no_reorder)",
        "type": "void (*VCDecSetNoReorder)(struct VCDecInst *vcdec, u32 no_reorder)",
        "val": "new"
      },
      {
        "name": "void (*VCDecRelease)(struct VCDecInst *vcdec)",
        "type": "void (*VCDecRelease)(struct VCDecInst *vcdec)",
        "val": "实例成员"
      },
      {
        "name": "void (*VCDecUpdateStrmInfoCtrl)(struct VCDecInst *vcdec, struct strmInfo info)",
        "type": "void (*VCDecUpdateStrmInfoCtrl)(struct VCDecInst *vcdec, struct strmInfo info)",
        "val": "实例成员"
      },
      {
        "name": "struct DecUserConf *user_data_config)",
        "type": "struct DecUserConf *user_data_config)",
        "val": "mpeg4 specific"
      },
      {
        "name": "enum DecRet (*VCDecSetCustomInfo)(struct VCDecInst *vcdec, const u32 width, const u32 height)",
        "type": "enum DecRet (*VCDecSetCustomInfo)(struct VCDecInst *vcdec, const u32 width, const u32 height)",
        "val": "mpeg4 specific"
      },
      {
        "name": "activity",
        "type": "struct ActivityTrace",
        "val": "实例成员"
      },
      {
        "name": "error_params",
        "type": "struct ErrorParams",
        "val": "实例成员"
      },
      {
        "name": "stream_not_consumed",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "prev_input_len",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "mcinit_cfg",
        "type": "struct DecMCConfig",
        "val": "实例成员"
      },
      {
        "name": "ivf_header_enable_flag",
        "type": "bool",
        "val": "实例成员"
      },
      {
        "name": "ferror_stream",
        "type": "FILE *",
        "val": "实例成员"
      },
      {
        "name": "fp_index",
        "type": "FILE *",
        "val": "实例成员"
      },
      {
        "name": "stream_info",
        "type": "struct strmInfo",
        "val": "实例成员"
      },
      {
        "name": "sf_num_frms",
        "type": "i32",
        "val": "实例成员"
      },
      {
        "name": "sf_cur_frm_id",
        "type": "i32",
        "val": "实例成员"
      },
      {
        "name": "sf_frm_sizes[8]",
        "type": "u32",
        "val": "实例成员"
      }
    ]
  },
  "dpbPicture_t": {
    "name": "struct dpbPicture_t",
    "cat": "core",
    "role": "H.264 参考帧/显示帧描述符（含 taco_dpb_updated_fields 位掩码）",
    "loc": "software/source/h264high/h264hwd_dpb.h:81-132",
    "fields": [
      {
        "name": "mem_idx",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "dmv_mem_idx",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "data",
        "type": "struct DWLLinearMem *",
        "val": "实例成员",
        "sub": "DWLLinearMem",
        "subLbl": "DWLLinearMem",
        "key": true
      },
      {
        "name": "ds_data",
        "type": "struct DWLLinearMem *",
        "val": "实例成员",
        "sub": "DWLLinearMem",
        "subLbl": "DWLLinearMem",
        "key": true
      },
      {
        "name": "dmv_data",
        "type": "struct DWLLinearMem *",
        "val": "实例成员",
        "sub": "DWLLinearMem",
        "subLbl": "DWLLinearMem",
        "key": true
      },
      {
        "name": "pic_num",
        "type": "i32",
        "val": "实例成员"
      },
      {
        "name": "frame_num",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "pic_order_cnt[2]",
        "type": "i32",
        "val": "实例成员"
      },
      {
        "name": "status[2]",
        "type": "dpbPictureStatus_e",
        "val": "实例成员"
      },
      {
        "name": "to_be_displayed",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "taco_dpb_updated_fields",
        "type": "u32",
        "val": "实例成员",
        "key": true
      },
      {
        "name": "pic_id",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "pic_code_type[2]",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "error_ratio[2]",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "error_info",
        "type": "enum DecErrorInfo",
        "val": "实例成员"
      },
      {
        "name": "is_idr[2]",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "decode_id[2]",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "sei_param[2]",
        "type": "struct H264SEIParameters *",
        "val": "need to consider filed frame"
      },
      {
        "name": "is_field_pic",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "is_bottom_field",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "tiled_mode",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "crop",
        "type": "struct DecCropParams",
        "val": "实例成员"
      },
      {
        "name": "dpb_output_time[2]",
        "type": "double",
        "val": "实例成员"
      },
      {
        "name": "pic_struct",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "pic_width",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "pic_height",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "sar_width",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "sar_height",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "bit_depth_luma",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "bit_depth_chroma",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "openB_flag",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "corrupted_first_field_or_frame",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "corrupted_second_field",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "mono_chrome",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "cycles_per_mb",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "chroma_format_idc",
        "type": "u32",
        "val": "0 mono chrome; 1 yuv420; 2 yuv422"
      },
      {
        "name": "temporal_id",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "bitrate_4k60fps",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "bwrd_in_fs",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "bwwr_in_fs",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "is_gdr_frame",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "input_pts",
        "type": "u64",
        "val": "\\brief PTS from input stream for this picture"
      },
      {
        "name": "input_dts",
        "type": "u64",
        "val": "\\brief DTS from input stream for this picture"
      }
    ]
  },
  "PpUnitIntConfig": {
    "name": "struct PpUnitIntConfig",
    "cat": "core",
    "role": "单路 PPU0 / PPU1 内部寄存器镜像与缩放/裁剪/字节序/对齐配置",
    "loc": "software/source/common/ppu.h:167-279",
    "fields": [
      {
        "name": "enabled",
        "type": "u32",
        "val": "PP unit enabled"
      },
      {
        "name": "tiled_e",
        "type": "u32",
        "val": "PP unit tiled4x4 output enabled"
      },
      {
        "name": "rgb",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "rgb_planar",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "cr_first",
        "type": "u32",
        "val": "CrCb instead of CbCr"
      },
      {
        "name": "luma_offset",
        "type": "addr_t",
        "val": "luma offset of current PPU to pp buffer start address(can't bigger than (1<<32 - 1) in 32bit env)"
      },
      {
        "name": "chroma_offset",
        "type": "addr_t",
        "val": "实例成员"
      },
      {
        "name": "ext_buff_size",
        "type": "u64",
        "val": "full pp size in buff"
      },
      {
        "name": "hdr_offset",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "luma_size",
        "type": "u64",
        "val": "size of luma/chroma for ppu buffer"
      },
      {
        "name": "chroma_size",
        "type": "u64",
        "val": "实例成员"
      },
      {
        "name": "header_offset",
        "type": "u32",
        "val": "FBC header offset of current PPU to pp buffer start addres"
      },
      {
        "name": "payload_offset",
        "type": "u32",
        "val": "FBC payload offset of current PPU to pp buffer start addres"
      },
      {
        "name": "pixel_width",
        "type": "u32",
        "val": "pixel bit depth store in external memory"
      },
      {
        "name": "stream_pixel_width",
        "type": "u32",
        "val": "pixel bit depth in stream header"
      },
      {
        "name": "shaper_enabled",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "shaper_no_pad",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "dec400_enabled",
        "type": "u32",
        "val": "--sw don't confige, 1--sw confige"
      },
      {
        "name": "planar",
        "type": "u32",
        "val": "Planar output"
      },
      {
        "name": "align",
        "type": "DecPicAlignment",
        "val": "alignment for current PPU"
      },
      {
        "name": "align_h",
        "type": "DecPicAlignment",
        "val": "height alignment for current PPU"
      },
      {
        "name": "tile_coded_image",
        "type": "u32",
        "val": "current pic is tile coded image"
      },
      {
        "name": "ystride",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "cstride",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "update_ystride",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "update_cstride",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "bus_address",
        "type": "addr_t",
        "val": "实例成员",
        "key": true
      },
      {
        "name": "monochrome",
        "type": "u32",
        "val": "PP output monochrome (luma only)"
      },
      {
        "name": "out_format",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "out_p010",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "out_1010",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "out_I010",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "out_L010",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "out_p012",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "out_I012",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "out_cut_8bits",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "video_range",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "range_max",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "range_min",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "rgb_format",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "rgb_stan",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "rgb_alpha",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "x_filter_size",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "y_filter_size",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "x_filter_offset",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "y_filter_offset",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "out_width",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "out_height",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "out_ratio_x",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "out_ratio_y",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "pp_filter",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "x_filter_param",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "y_filter_param",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "tile_mode",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "pp_comp",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "vir_left",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "vir_right",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "vir_top",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "vir_bottom",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "src_sel_mode",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "pad_sel",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "pad_Y",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "pad_U",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "pad_V",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "sub_x",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "sub_y",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "chroma_format",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "x_phase_num",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "y_phase_num",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "lc_stripe",
        "type": "u32",
        "val": "number of lines to trigger line counter interrupt"
      },
      {
        "name": "lanczos_table",
        "type": "struct DWLLinearMem",
        "val": "实例成员",
        "sub": "DWLLinearMem",
        "subLbl": "DWLLinearMem",
        "key": true
      },
      {
        "name": "fbc_tile",
        "type": "struct DWLLinearMem",
        "val": "实例成员",
        "sub": "DWLLinearMem",
        "subLbl": "DWLLinearMem",
        "key": true
      },
      {
        "name": "reorder_buf_bus[MAX_ASIC_CORES]",
        "type": "addr_t",
        "val": "实例成员"
      },
      {
        "name": "reorder_size",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "scale_buf_bus[MAX_ASIC_CORES]",
        "type": "addr_t",
        "val": "实例成员"
      },
      {
        "name": "scale_size",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "scale_out_buf_bus[MAX_ASIC_CORES]",
        "type": "addr_t",
        "val": "实例成员"
      },
      {
        "name": "scale_out_size",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "fbc_tile_offset",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "out_yuyv",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "out_uyvy",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "out1to1",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "buf_off_set_by_user",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "unit",
        "type": "enum StrideUnit",
        "val": "实例成员"
      },
      {
        "name": "dec400_luma_table",
        "type": "struct DWLLinearMem",
        "val": "实例成员",
        "sub": "DWLLinearMem",
        "subLbl": "DWLLinearMem",
        "key": true
      },
      {
        "name": "dec400_chroma_table",
        "type": "struct DWLLinearMem",
        "val": "实例成员",
        "sub": "DWLLinearMem",
        "subLbl": "DWLLinearMem",
        "key": true
      }
    ]
  },
  "DecInput": {
    "name": "struct DecInput",
    "cat": "core",
    "role": "单次送入编码流参数包（DMA 地址、consumed 指针、PTS/DTS）",
    "loc": "software/source/inc/dectypes.h:478-488",
    "fields": [
      {
        "name": "buffer",
        "type": "struct DWLLinearMem",
        "val": "\\brief Pointer to the input buffer.",
        "sub": "DWLLinearMem",
        "subLbl": "DWLLinearMem",
        "key": true
      },
      {
        "name": "u8* stream[2]; /**< \\brief stream[0]: stream start before inputting.",
        "type": "u8* stream[2]; /**< \\brief stream[0]: stream start before inputting.",
        "val": "实例成员"
      },
      {
        "name": "data_len",
        "type": "u32",
        "val": "\\brief Number of bytes to be decoded."
      },
      {
        "name": "sei_buffer",
        "type": "struct SEI_buffer *",
        "val": "\\brief SEI buffer"
      },
      {
        "name": "pic_id",
        "type": "u32",
        "val": "\\brief current pic_id for the input frame"
      },
      {
        "name": "dec_ret",
        "type": "enum DecRet",
        "val": "\\brief the irq status for the input frame"
      },
      {
        "name": "input_pts",
        "type": "u64",
        "val": "\\brief PTS from input stream"
      },
      {
        "name": "input_dts",
        "type": "u64",
        "val": "\\brief DTS from input stream"
      }
    ]
  },
  "DecInitConfig": {
    "name": "struct DecInitConfig",
    "cat": "core",
    "role": "VCDecInit 引擎初始化参数（RFC、重排序、错误隐蔽级别）",
    "loc": "software/source/inc/dectypes.h:610-657",
    "fields": [
      {
        "name": "dwl_inst",
        "type": "const void*",
        "val": "\\brief struct DWL instance."
      },
      {
        "name": "codec",
        "type": "enum DecCodec",
        "val": "\\brief Specifies the decoder types."
      },
      {
        "name": "disable_picture_reordering",
        "type": "u32",
        "val": "\\brief Output in decoding order."
      },
      {
        "name": "error_handling",
        "type": "enum DecErrorHandling",
        "val": "\\brief Error handling mode."
      },
      {
        "name": "error_ratio",
        "type": "u32",
        "val": "\\brief Error ratio, used for DEC_EC_OUT_DECISION."
      },
      {
        "name": "use_video_compressor",
        "type": "u32",
        "val": "\\brief Indicates whether RFC is available"
      },
      {
        "name": "multi_frame_input_flag",
        "type": "u32",
        "val": "\\brief Specifies the input stream of decoder contains at least two frames."
      },
      {
        "name": "decoder_mode",
        "type": "enum DecDecoderMode",
        "val": "\\brief Decoder working mode."
      },
      {
        "name": "allocated",
        "type": "u32 guard_size; /**< \\brief The minimum difference between minimum buffers number and",
        "val": "实例成员"
      },
      {
        "name": "u32 use_adaptive_buffers; /**< \\brief When sequence changes, if old output buffers (number/size)",
        "type": "u32 use_adaptive_buffers; /**< \\brief When sequence changes, if old output buffers (number/size)",
        "val": "实例成员"
      },
      {
        "name": "support_asofmo_stream",
        "type": "u32",
        "val": "\\brief Indicates whether aso/fmo stream is supported"
      },
      {
        "name": "num_frame_buffers",
        "type": "u32",
        "val": "\\brief To use n frame buffers in decoder specified by user"
      },
      {
        "name": "rlc_mode",
        "type": "u32",
        "val": "\\brief Indicates whether rlc mode is available(H264/MPEG4 only)"
      },
      {
        "name": "max_num_pics_to_decode",
        "type": "u32",
        "val": "\\brief limits the decoding to N pictures. 0 for unlimited."
      },
      {
        "name": "mc_cfg",
        "type": "struct DecMCConfig",
        "val": "\\brief Multicore decoder init configuration."
      },
      {
        "name": "skip_frame",
        "type": "enum DecSkipFrameMode",
        "val": "\\brief Skip some frames when decoding."
      },
      {
        "name": "auxinfo",
        "type": "u32",
        "val": "\\brief aux info enable"
      },
      {
        "name": "dec_format",
        "type": "enum DecInputFormat",
        "val": "\\brief Format of the input sequence(vp8/mpeg4 only)."
      },
      {
        "name": "mvc",
        "type": "u32",
        "val": "\\brief Indicates whether mvc stream"
      },
      {
        "name": "frame_code_length",
        "type": "u32",
        "val": "\\brief Frame code length"
      },
      {
        "name": "frame_sizes",
        "type": "u32 *",
        "val": "\\brief Frame size"
      },
      {
        "name": "rv_version",
        "type": "u32",
        "val": "\\brief RV version : RV8 RV9 RV10"
      },
      {
        "name": "max_frame_width",
        "type": "u32",
        "val": "\\brief Max frame width"
      },
      {
        "name": "max_frame_height",
        "type": "u32",
        "val": "\\brief Max frame heigth"
      },
      {
        "name": "meta_data",
        "type": "struct DecMetaData",
        "val": "\\brief The metadata of the stream(Only used in VC1)"
      },
      {
        "name": "disable_late_hw_sync",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "disable_clock_gating",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "enable_dram_throttle",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "annexb",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "plainobu",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "multicore_poll_period",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "tile_transpose",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "oppoints",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "sim_mc",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "pp_fps_ctrl_period[2]",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "pp_enable[2]",
        "type": "u32",
        "val": "实例成员"
      }
    ]
  },
  "DecPictures": {
    "name": "struct DecPictures",
    "cat": "core",
    "role": "多路 PPU 输出帧图像描述符数组（DEC_MAX_OUT_COUNT）",
    "loc": "software/source/inc/dectypes.h:859-861",
    "fields": [
      {
        "name": "pictures[DEC_MAX_OUT_COUNT]",
        "type": "struct DecPicture",
        "val": "实例成员",
        "key": true
      }
    ]
  },
  "DWLLinearMem": {
    "name": "struct DWLLinearMem",
    "cat": "dwl",
    "role": "全栈线性物理内存句柄（bus_address + pool_blk_id Cached + mmz_fd Uncached）",
    "loc": "software/source/inc/dwl.h:170-188",
    "fields": [
      {
        "name": "virtual_address",
        "type": "u32 *",
        "val": "\\brief Pointer to the virtual address of stream linear buffer",
        "key": true
      },
      {
        "name": "stream",
        "type": "addr_t bus_address; /**< \\brief Bus address of the linear buffer. The start of the",
        "val": "实例成员"
      },
      {
        "name": "bus_address",
        "type": "u64",
        "val": "\\brief physical address of the linear buffer",
        "key": true
      },
      {
        "name": "pool_blk_id",
        "type": "taco_blk_t",
        "val": "\\brief block id of the memory pool"
      },
      {
        "name": "mmz_fd",
        "type": "int",
        "val": "\\brief block id of mmz allocator"
      },
      {
        "name": "size",
        "type": "u64",
        "val": "physical size (rounded to page multiple)"
      },
      {
        "name": "logical_size",
        "type": "u64",
        "val": "requested size in bytes"
      },
      {
        "name": "mem_type",
        "type": "u32",
        "val": "\\brief type for secure mode"
      },
      {
        "name": "priv",
        "type": "void *",
        "val": "private extension interface"
      },
      {
        "name": "unmap_bus_address",
        "type": "addr_t",
        "val": "\\brief used when free buffer"
      }
    ]
  },
  "HANTRODWL": {
    "name": "struct HANTRODWL",
    "cat": "dwl",
    "role": "用户态 DWL 单例（fd/fd_mem、BufferAllocator*、768 影子寄存器、VCMD 状态机）",
    "loc": "software/linux/dwl/dwl_linux.h:212-267",
    "fields": [
      {
        "name": "client_type",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "fd",
        "type": "int",
        "val": "decoder/vcmd device file",
        "key": true
      },
      {
        "name": "fd_mem",
        "type": "int",
        "val": "/dev/mem for mapping"
      },
      {
        "name": "allocator",
        "type": "BufferAllocator*",
        "val": "实例成员"
      },
      {
        "name": "fd_memalloc",
        "type": "int",
        "val": "linear memory allocator"
      },
      {
        "name": "phy_high_addr",
        "type": "unsigned int",
        "val": "实例成员"
      },
      {
        "name": "vcmd_used",
        "type": "int",
        "val": "vcmd used instead of decoder"
      },
      {
        "name": "num_cores",
        "type": "u32",
        "val": "total core num under vcmd and non-vcmd"
      },
      {
        "name": "reg_size",
        "type": "struct regsize_desc",
        "val": "IO mem size"
      },
      {
        "name": "dec400_reg_size",
        "type": "struct regsize_desc",
        "val": "实例成员"
      },
      {
        "name": "free_lin_mem",
        "type": "addr_t",
        "val": "Start address of free linear memory"
      },
      {
        "name": "free_ref_frm_mem",
        "type": "addr_t",
        "val": "Start address of free reference frame memory"
      },
      {
        "name": "semid",
        "type": "int",
        "val": "实例成员"
      },
      {
        "name": "sync_params",
        "type": "struct MCListenerThreadParams *",
        "val": "实例成员"
      },
      {
        "name": "activity",
        "type": "struct ActivityTrace",
        "val": "实例成员"
      },
      {
        "name": "b_ppreserved",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "shadow_mutex[MAX_ASIC_CORES]",
        "type": "pthread_mutex_t",
        "val": "实例成员"
      },
      {
        "name": "ppu_cfg[MAX_ASIC_CORES]",
        "type": "PpUnitIntConfig *",
        "val": "实例成员",
        "sub": "PpUnitIntConfig",
        "subLbl": "PpUnitIntConfig",
        "key": true
      },
      {
        "name": "buf_size[MAX_ASIC_CORES]",
        "type": "u64",
        "val": "实例成员"
      },
      {
        "name": "pjpeg_coeff_buffer_size[MAX_ASIC_CORES]",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "dec400_mutex",
        "type": "pthread_mutex_t",
        "val": "实例成员"
      },
      {
        "name": "core_usage_counts[MAX_ASIC_CORES]",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "vcmd_params",
        "type": "struct config_parameter",
        "val": "实例成员",
        "sub": "cmdbuf_obj",
        "subLbl": "cmdbuf_obj",
        "key": true
      },
      {
        "name": "vcmd_mem_params",
        "type": "struct cmdbuf_mem_parameter",
        "val": "实例成员"
      },
      {
        "name": "vcmd_m2m",
        "type": "u32",
        "val": "m2m supported in vcmd"
      },
      {
        "name": "vcmd_data_mv",
        "type": "struct VcmdDataMvInfo",
        "val": "save data mv info"
      },
      {
        "name": "vcmdb[MAX_VCMD_ENTRIES]",
        "type": "struct VcmdBuf",
        "val": "实例成员"
      },
      {
        "name": "link_cmdbuf_counter",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "link_cmdbuf_mutex",
        "type": "pthread_mutex_t",
        "val": "实例成员"
      },
      {
        "name": "secure_mode[MAX_ASIC_CORES]",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "dec400_enable[MAX_ASIC_CORES]",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "u32 dwl_shadow_regs[MAX_ASIC_CORES][MAX_REG_COUNT]",
        "type": "u32 dwl_shadow_regs[MAX_ASIC_CORES][MAX_REG_COUNT]",
        "val": "实例成员"
      },
      {
        "name": "hw_time_use",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "save_rd",
        "type": "u64",
        "val": "实例成员"
      },
      {
        "name": "save_wr",
        "type": "u64",
        "val": "实例成员"
      },
      {
        "name": "[2]",
        "type": "[2]",
        "val": "Save the infomation of bw from regs"
      },
      {
        "name": "bytes_consumed_perf[MAX_ASIC_CORES]",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "start_address_perf[MAX_ASIC_CORES]",
        "type": "addr_t",
        "val": "实例成员"
      }
    ]
  },
  "hantrodec_t": {
    "name": "struct hantrodec_t",
    "cat": "dwl",
    "role": "内核硬件平台资源描述符（MMIO 虚址、IRQ 号、HW_ID、core 数）",
    "loc": "software/linux/subsys_driver/hantro_dec.c:329-346",
    "fields": [
      {
        "name": "buffer",
        "type": "char *",
        "val": "实例成员"
      },
      {
        "name": "iosize[HXDEC_MAX_CORES]",
        "type": "volatile unsigned int",
        "val": "实例成员"
      },
      {
        "name": "volatile u8 *hwregs[HXDEC_MAX_CORES][HW_CORE_MAX]",
        "type": "volatile u8 *hwregs[HXDEC_MAX_CORES][HW_CORE_MAX]",
        "val": "实例成员"
      },
      {
        "name": "volatile u8 *apbfilter_hwregs[HXDEC_MAX_CORES][HW_CORE_MAX]",
        "type": "volatile u8 *apbfilter_hwregs[HXDEC_MAX_CORES][HW_CORE_MAX]",
        "val": "实例成员"
      },
      {
        "name": "irq[HXDEC_MAX_CORES]",
        "type": "volatile int",
        "val": "实例成员"
      },
      {
        "name": "int hw_id[HXDEC_MAX_CORES][HW_CORE_MAX]",
        "type": "int hw_id[HXDEC_MAX_CORES][HW_CORE_MAX]",
        "val": "实例成员"
      },
      {
        "name": "cores",
        "type": "int",
        "val": "实例成员"
      },
      {
        "name": "async_queue_dec",
        "type": "struct fasync_struct *",
        "val": "实例成员"
      },
      {
        "name": "async_queue_pp",
        "type": "struct fasync_struct *",
        "val": "实例成员"
      }
    ]
  },
  "SubsysMgr": {
    "name": "struct SubsysMgr",
    "cat": "dwl",
    "role": "驱动内核模块全局大总管（每颗 .ko 独立一份：miscdevice + semaphore + vcmd_mgr）",
    "loc": "software/linux/subsys_driver/hantro_dec.c:352-404",
    "fields": [
      {
        "name": "platformdev",
        "type": "struct platform_device *",
        "val": "实例成员"
      },
      {
        "name": "multicorebase[HXDEC_MAX_CORES]",
        "type": "unsigned long",
        "val": "实例成员"
      },
      {
        "name": "irq[HXDEC_MAX_CORES]",
        "type": "int",
        "val": "实例成员"
      },
      {
        "name": "iosize[HXDEC_MAX_CORES]",
        "type": "int",
        "val": "实例成员"
      },
      {
        "name": "vpu_subsys[MAX_SUBSYS_NUM]",
        "type": "struct subsys_config",
        "val": "实例成员"
      },
      {
        "name": "struct apbfilter_cfg apbfilter_cfg[MAX_SUBSYS_NUM][HW_CORE_MAX]",
        "type": "struct apbfilter_cfg apbfilter_cfg[MAX_SUBSYS_NUM][HW_CORE_MAX]",
        "val": "实例成员"
      },
      {
        "name": "axife_cfg[MAX_SUBSYS_NUM]",
        "type": "struct axife_cfg",
        "val": "实例成员"
      },
      {
        "name": "elements",
        "type": "int",
        "val": "实例成员"
      },
      {
        "name": "hantrodec_data",
        "type": "hantrodec_t",
        "val": "dynamic allocation?",
        "sub": "hantrodec_t",
        "subLbl": "hantrodec_t",
        "key": true
      },
      {
        "name": "hantrodec_dev",
        "type": "struct miscdevice",
        "val": "实例成员"
      },
      {
        "name": "u32 dec_regs[HXDEC_MAX_CORES][DEC_IO_SIZE_MAX / 4]",
        "type": "u32 dec_regs[HXDEC_MAX_CORES][DEC_IO_SIZE_MAX / 4]",
        "val": "实例成员"
      },
      {
        "name": "u32 apbfilter_regs[HXDEC_MAX_CORES][DEC_IO_SIZE_MAX / 4 + 1]",
        "type": "u32 apbfilter_regs[HXDEC_MAX_CORES][DEC_IO_SIZE_MAX / 4 + 1]",
        "val": "实例成员"
      },
      {
        "name": "u32 shadow_dec_regs[HXDEC_MAX_CORES][DEC_IO_SIZE_MAX / 4]",
        "type": "u32 shadow_dec_regs[HXDEC_MAX_CORES][DEC_IO_SIZE_MAX / 4]",
        "val": "实例成员"
      },
      {
        "name": "dec_core_sem",
        "type": "struct semaphore",
        "val": "实例成员"
      },
      {
        "name": "pp_core_sem",
        "type": "struct semaphore",
        "val": "实例成员"
      },
      {
        "name": "dec_irq",
        "type": "int",
        "val": "实例成员"
      },
      {
        "name": "pp_irq",
        "type": "int",
        "val": "实例成员"
      },
      {
        "name": "irq_rx",
        "type": "atomic_t",
        "val": "实例成员"
      },
      {
        "name": "irq_tx",
        "type": "atomic_t",
        "val": "实例成员"
      },
      {
        "name": "dec_owner[HXDEC_MAX_CORES]",
        "type": "struct file *",
        "val": "实例成员"
      },
      {
        "name": "pp_owner[HXDEC_MAX_CORES]",
        "type": "struct file *",
        "val": "实例成员"
      },
      {
        "name": "config",
        "type": "struct core_cfg",
        "val": "实例成员"
      },
      {
        "name": "owner_lock",
        "type": "spinlock_t",
        "val": "实例成员"
      },
      {
        "name": "dec_wait_queue",
        "type": "wait_queue_head_t",
        "val": "实例成员"
      },
      {
        "name": "pp_wait_queue",
        "type": "wait_queue_head_t",
        "val": "实例成员"
      },
      {
        "name": "hw_queue",
        "type": "wait_queue_head_t",
        "val": "实例成员"
      },
      {
        "name": "vcmd_mgr",
        "type": "void *",
        "val": "allocated in hantro_vcmd.c"
      },
      {
        "name": "unsigned long hw_return_time[HXDEC_MAX_CORES][MAX_RESERVED_TIME]",
        "type": "unsigned long hw_return_time[HXDEC_MAX_CORES][MAX_RESERVED_TIME]",
        "val": "实例成员"
      },
      {
        "name": "unsigned long reserved_time[HXDEC_MAX_CORES][MAX_RESERVED_TIME]",
        "type": "unsigned long reserved_time[HXDEC_MAX_CORES][MAX_RESERVED_TIME]",
        "val": "实例成员"
      },
      {
        "name": "unsigned long start_hw_time[HXDEC_MAX_CORES][MAX_RESERVED_TIME]",
        "type": "unsigned long start_hw_time[HXDEC_MAX_CORES][MAX_RESERVED_TIME]",
        "val": "实例成员"
      },
      {
        "name": "unsigned long release_time[HXDEC_MAX_CORES][MAX_RESERVED_TIME]",
        "type": "unsigned long release_time[HXDEC_MAX_CORES][MAX_RESERVED_TIME]",
        "val": "实例成员"
      },
      {
        "name": "active_start_time[MAX_RESERVED_TIME]",
        "type": "unsigned long",
        "val": "实例成员"
      },
      {
        "name": "active_return_time[MAX_RESERVED_TIME]",
        "type": "unsigned long",
        "val": "实例成员"
      },
      {
        "name": "release_index[HXDEC_MAX_CORES]",
        "type": "int r_index[HXDEC_MAX_CORES], hw_r_index[HXDEC_MAX_CORES], start_hw_index[HXDEC_MAX_CORES],",
        "val": "实例成员"
      },
      {
        "name": "active_hw_index",
        "type": "int",
        "val": "实例成员"
      },
      {
        "name": "decode_state[HXDEC_MAX_CORES]",
        "type": "int",
        "val": "实例成员"
      }
    ]
  },
  "cmdbuf_obj": {
    "name": "struct cmdbuf_obj",
    "cat": "dwl",
    "role": "VCMD 单个 8KB 指令槽内核描述符（cmdbuf_id、总线/虚址、run_done、need_remove）",
    "loc": "software/linux/subsys_driver/hantro_vcmd.c:239-302",
    "fields": [
      {
        "name": "module_type",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "priority",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "executing_time",
        "type": "u64",
        "val": "实例成员"
      },
      {
        "name": "cmdbuf_size",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "cmdbuf_virtual_address",
        "type": "u32 *",
        "val": "实例成员"
      },
      {
        "name": "cmdbuf_bus_address",
        "type": "size_t",
        "val": "实例成员",
        "key": true
      },
      {
        "name": "mmu_cmdbuf_bus_address",
        "type": "size_t",
        "val": "实例成员"
      },
      {
        "name": "status_virtual_address",
        "type": "u32 *",
        "val": "实例成员"
      },
      {
        "name": "status_bus_address",
        "type": "size_t",
        "val": "实例成员"
      },
      {
        "name": "mmu_status_bus_address",
        "type": "size_t",
        "val": "实例成员"
      },
      {
        "name": "status_size",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "executing_status",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "filp",
        "type": "struct file *",
        "val": "实例成员"
      },
      {
        "name": "core_id",
        "type": "u16",
        "val": "实例成员"
      },
      {
        "name": "core_mask",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "cmdbuf_id",
        "type": "u16",
        "val": "实例成员",
        "key": true
      },
      {
        "name": "cmdbuf_data_loaded",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "cmdbuf_data_linked",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "cmdbuf_run_done",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "cmdbuf_need_remove",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "waited",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "has_end_cmdbuf",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "no_normal_int_cmdbuf",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "slice_run_done",
        "type": "u8",
        "val": "实例成员"
      },
      {
        "name": "process_manager_obj",
        "type": "struct process_manager_obj *",
        "val": "实例成员"
      }
    ]
  },
  "hantrovcmd_dev": {
    "name": "struct hantrovcmd_dev",
    "cat": "dwl",
    "role": "单个 VCMD 硬件核调度控制器（list_manager 双向链表、reg_mirror、working_state）",
    "loc": "software/linux/subsys_driver/hantro_vcmd.c:304-336",
    "fields": [
      {
        "name": "vcmd_core_cfg",
        "type": "struct vcmd_config",
        "val": "实例成员"
      },
      {
        "name": "core_id",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "sw_cmdbuf_rdy_num",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "spinlock",
        "type": "spinlock_t *",
        "val": "实例成员"
      },
      {
        "name": "wait_queue",
        "type": "wait_queue_head_t *",
        "val": "实例成员"
      },
      {
        "name": "wait_abort_queue",
        "type": "wait_queue_head_t *",
        "val": "实例成员"
      },
      {
        "name": "list_manager",
        "type": "bi_list",
        "val": "实例成员"
      },
      {
        "name": "hwregs",
        "type": "volatile u8 *",
        "val": "IO mem base",
        "key": true
      },
      {
        "name": "hwregs_submodule_main",
        "type": "volatile u8 *",
        "val": "IO mem base"
      },
      {
        "name": "reg_mirror[ASIC_VCMD_SWREG_AMOUNT]",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "reg_mirror_main[MAX_REG_COUNT]",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "duration_without_int",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "working_state",
        "type": "volatile u8",
        "val": "实例成员"
      },
      {
        "name": "total_exe_time",
        "type": "u64",
        "val": "实例成员"
      },
      {
        "name": "status_cmdbuf_id",
        "type": "u16",
        "val": "used for analyse configuration in cwl."
      },
      {
        "name": "hw_version_id",
        "type": "u32",
        "val": "megvii 0x4342_1001, later 0x4342_1401"
      },
      {
        "name": "vcmd_reg_mem_virtual_address",
        "type": "u32 *",
        "val": "实例成员"
      },
      {
        "name": "vcmd_reg_mem_bus_address",
        "type": "size_t",
        "val": "实例成员"
      },
      {
        "name": "mmu_vcmd_reg_mem_bus_address",
        "type": "unsigned int",
        "val": "实例成员"
      },
      {
        "name": "vcmd_reg_mem_size",
        "type": "u32",
        "val": "实例成员"
      },
      {
        "name": "base_ddr_addr",
        "type": "size_t",
        "val": "实例成员"
      },
      {
        "name": "abnormal_lock",
        "type": "spinlock_t",
        "val": "实例成员"
      }
    ]
  },
  "bi_list": {
    "name": "struct bi_list",
    "cat": "dwl",
    "role": "VCMD 双向链表哨兵头 (software/linux/subsys_driver/bidirect_list.h)，管理全局空闲节点池与各物理 VCMD 核运行队列",
    "loc": "software/linux/subsys_driver/bidirect_list.h:26",
    "fields": [
      {
        "name": "head",
        "type": "bi_list_node *",
        "val": "指向队首首个活跃 cmdbuf 节点 (NULL=空链表)",
        "sub": "bi_list_node",
        "subLbl": "bi_list_node",
        "key": true
      },
      {
        "name": "tail",
        "type": "bi_list_node *",
        "val": "指向队尾最后一个链接的 cmdbuf 节点（保活锚点!）",
        "sub": "bi_list_node",
        "subLbl": "bi_list_node",
        "key": true
      }
    ]
  },
  "bi_list_node": {
    "name": "struct bi_list_node",
    "cat": "dwl",
    "role": "VCMD 双向链表节点壳，通过 data 指针挂载 struct cmdbuf_obj",
    "loc": "software/linux/subsys_driver/bidirect_list.h:18",
    "fields": [
      {
        "name": "data",
        "type": "void *",
        "val": "指向 (struct cmdbuf_obj *) 指令描述符对象",
        "sub": "cmdbuf_obj",
        "subLbl": "cmdbuf_obj",
        "key": true
      },
      {
        "name": "next",
        "type": "struct bi_list_node *",
        "val": "下一跳节点 (前向青色 next 箭头)",
        "sub": "bi_list_node",
        "subLbl": "bi_list_node",
        "key": true
      },
      {
        "name": "previous",
        "type": "struct bi_list_node *",
        "val": "上一跳节点 (后向琥珀 prev 箭头)",
        "sub": "bi_list_node",
        "subLbl": "bi_list_node",
        "key": true
      }
    ]
  },
  "miscdevice": {
    "name": "struct miscdevice",
    "cat": "dwl",
    "role": "Linux 混杂字符设备描述符：hantrodec.ko 与 hantrodec_pp.ko 共用 MISC_MAJOR=10 各自挂入 misc_list",
    "loc": "include/linux/miscdevice.h:62 · hantro_dec.c:2639",
    "fields": [
      {
        "name": "minor",
        "type": "int",
        "val": "MISC_DYNAMIC_MINOR -> 动态分配次设备号",
        "key": true
      },
      {
        "name": "name",
        "type": "const char *",
        "val": "\"hantrodec\" 或 \"hantrodec_pp\"",
        "key": true
      },
      {
        "name": "fops",
        "type": "const struct file_operations *",
        "val": "&hantrodec_fops (open/ioctl/release)",
        "key": true
      },
      {
        "name": "list",
        "type": "struct list_head",
        "val": "链入全局 misc_list"
      },
      {
        "name": "this_device",
        "type": "struct device *",
        "val": "在 /dev/hantrodec* 生成 devtmpfs 节点"
      }
    ]
  },
  "file": {
    "name": "struct file",
    "cat": "dwl",
    "role": "open() 每次打开生成的动态文件句柄：misc_open() 将 f_op 从 &misc_fops 替换为 &hantrodec_fops",
    "loc": "include/linux/fs.h:972 · hantro_dec.c:2401",
    "fields": [
      {
        "name": "f_path",
        "type": "struct path",
        "val": "包含 mnt 与 dentry(\"/dev/hantrodec\")",
        "sub": "dentry",
        "subLbl": "dentry",
        "key": true
      },
      {
        "name": "f_inode",
        "type": "struct inode *",
        "val": "指向 devtmpfs 特殊字符 inode (i_rdev=10:dyn)",
        "sub": "inode",
        "subLbl": "inode",
        "key": true
      },
      {
        "name": "f_op",
        "type": "const struct file_operations *",
        "val": "replace_fops 替换为 &hantrodec_fops",
        "key": true
      },
      {
        "name": "private_data",
        "type": "void *",
        "val": "hantrodec_open() 设为 (void *)subsys_mgr.vcmd_mgr",
        "sub": "SubsysMgr",
        "subLbl": "SubsysMgr",
        "key": true
      },
      {
        "name": "f_flags",
        "type": "unsigned int",
        "val": "O_RDWR"
      }
    ]
  },
  "dentry": {
    "name": "struct dentry",
    "cat": "dwl",
    "role": "devtmpfs 目录项节点：对应 /dev/hantrodec 或 /dev/hantrodec_pp 的路径蓝叶",
    "loc": "include/linux/dcache.h:91 · drivers/base/devtmpfs.c:219",
    "fields": [
      {
        "name": "d_name",
        "type": "struct qstr",
        "val": "\"hantrodec\" / \"hantrodec_pp\"",
        "key": true
      },
      {
        "name": "d_parent",
        "type": "struct dentry *",
        "val": "指向 /dev 根目录 dentry",
        "key": true
      },
      {
        "name": "d_inode",
        "type": "struct inode *",
        "val": "绑定列2 字符设备 inode",
        "sub": "inode",
        "subLbl": "inode",
        "key": true
      }
    ]
  },
  "inode": {
    "name": "struct inode",
    "cat": "dwl",
    "role": "VFS 索引节点：保存 dev_t (10:dyn) 并首开时通过 probes[10] 绑定 misc cdev",
    "loc": "include/linux/fs.h:635 · fs/char_dev.c:395",
    "fields": [
      {
        "name": "i_mode",
        "type": "umode_t",
        "val": "S_IFCHR | 0666"
      },
      {
        "name": "i_rdev",
        "type": "dev_t",
        "val": "MKDEV(10, dyn_minor) (/dev/hantrodec)",
        "key": true
      },
      {
        "name": "i_fop",
        "type": "const struct file_operations *",
        "val": "&def_chr_fops (chrdev_open 初入口)",
        "key": true
      },
      {
        "name": "i_cdev",
        "type": "struct cdev *",
        "val": "probes[10] 共享杂项 cdev",
        "sub": "cdev",
        "subLbl": "cdev",
        "key": true
      }
    ]
  },
  "cdev": {
    "name": "struct cdev",
    "cat": "dwl",
    "role": "内核字符设备核心挂载对象：MISC_MAJOR=10 注册 256 次号区间共享 &misc_fops",
    "loc": "include/linux/cdev.h:14 · drivers/char/misc.c:297",
    "fields": [
      {
        "name": "ops",
        "type": "const struct file_operations *",
        "val": "&misc_fops (二次分派 -> &hantrodec_fops)",
        "key": true
      },
      {
        "name": "dev",
        "type": "dev_t",
        "val": "MKDEV(10, 0), count=256",
        "key": true
      },
      {
        "name": "owner",
        "type": "struct module *",
        "val": "THIS_MODULE"
      }
    ]
  },
  "taco_vdec_chn_attr_t": {
    "name": "taco_vdec_chn_attr_t",
    "cat": "ta_api",
    "role": "taco_vdec_create() 构造给 taco_vdec_create_chn() 的通道属性配置（码流协议/宽高/双路PP/缓冲个数）",
    "loc": "software/ta_api/taco_vdec_chn_api.h · taco_vdec_interface.c:535",
    "fields": [
      {
        "name": "type",
        "type": "PAYLOAD_TYPE_E",
        "val": "PAYLOAD_TYPE_H264 / PAYLOAD_TYPE_H265",
        "key": true
      },
      {
        "name": "mode",
        "type": "vdec_send_mode_t",
        "val": "VDEC_SEND_MODE_FRAME",
        "key": true
      },
      {
        "name": "pic_width",
        "type": "taco_vdec_u32",
        "val": "解码最大图像宽度 (如 1920)"
      },
      {
        "name": "pic_height",
        "type": "taco_vdec_u32",
        "val": "解码最大图像高度 (如 1080)"
      },
      {
        "name": "frame_buf_cnt",
        "type": "taco_vdec_u32",
        "val": "DPB 额外帧缓冲槽位数"
      }
    ]
  },
  "MMU": {
    "name": "struct MMU",
    "cat": "dwl",
    "role": "全局 Hantro MMU 控制器 (g_mmu)，管理 4 KB/64 KB 两级页表 MTLB/STLB 与 4 个 DDR 区域分配链表",
    "loc": "software/linux/subsys_driver/hantro_mmu.c:247-263",
    "fields": [
      {
        "name": "page_table_mutex",
        "type": "void *",
        "val": "页表写互斥锁 (AcquireMutex)",
        "key": true
      },
      {
        "name": "mtlb_size",
        "type": "unsigned int",
        "val": "Master TLB 字节数",
        "key": true
      },
      {
        "name": "mtlb_physical",
        "type": "unsigned long long",
        "val": "MTLB 物理基址 (<runtime dma_addr_t>)",
        "key": true
      },
      {
        "name": "mtlb_virtual",
        "type": "void *",
        "val": "MTLB CPU 内核虚拟指针"
      },
      {
        "name": "mtlb_entries",
        "type": "unsigned int",
        "val": "MTLB 表项总数"
      },
      {
        "name": "enabled",
        "type": "int",
        "val": "MMUEnable() 后置 1 (MMU_REG_CONTROL = 0x0001)",
        "key": true
      },
      {
        "name": "stlb_size",
        "type": "unsigned int",
        "val": "Second-level TLB 字节数",
        "key": true
      },
      {
        "name": "stlb_physical",
        "type": "unsigned long long",
        "val": "STLB 物理基址 (<runtime dma_addr_t>)"
      },
      {
        "name": "region[MMU_REGION_COUNT]",
        "type": "struct MMUDDRRegion[]",
        "val": "按大小粒度分区的 4 个空闲/已映射链表管理器",
        "sub": "MMUDDRRegion",
        "subLbl": "MMUDDRRegion",
        "key": true
      },
      {
        "name": "page_table_array_physical",
        "type": "unsigned long long",
        "val": "MMU_REG_ADDRESS 基址寄存器值",
        "key": true
      }
    ]
  },
  "MMUDDRRegion": {
    "name": "struct MMUDDRRegion",
    "cat": "dwl",
    "role": "MMU 单区域地址空间管理器：用 MMUNode 双向链表管理简单映射与完整映射空闲/占用段",
    "loc": "software/linux/subsys_driver/hantro_mmu.c:233-245",
    "fields": [
      {
        "name": "physical_address",
        "type": "unsigned long long",
        "val": "区域起始总线基址 (<runtime bus_address>)",
        "key": true
      },
      {
        "name": "virtual_address",
        "type": "unsigned long long",
        "val": "区域起始 MMU IOVA 地址",
        "key": true
      },
      {
        "name": "page_count",
        "type": "unsigned int",
        "val": "区域总页数 (4 KB / 页)",
        "key": true
      },
      {
        "name": "simple_map_head",
        "type": "struct MMUNode *",
        "val": "simple_map 链表头",
        "sub": "MMUNode",
        "subLbl": "MMUNode"
      },
      {
        "name": "free_map_head",
        "type": "struct MMUNode *",
        "val": "空闲 IOVA 节点链表头",
        "sub": "MMUNode",
        "subLbl": "MMUNode",
        "key": true
      },
      {
        "name": "map_head",
        "type": "struct MMUNode *",
        "val": "已分配 MMU 映射节点链表头",
        "sub": "MMUNode",
        "subLbl": "MMUNode",
        "key": true
      }
    ]
  },
  "MMUNode": {
    "name": "struct MMUNode",
    "cat": "dwl",
    "role": "单段 MMU 虚拟地址 (IOVA) 到物理页映射记录节点，记录 MTLB/STLB 起止索引及所属进程 filp",
    "loc": "software/linux/subsys_driver/hantro_mmu.c:218-231",
    "fields": [
      {
        "name": "buf_virtual_address",
        "type": "void *",
        "val": "用户态/内核缓冲区虚拟地址",
        "key": true
      },
      {
        "name": "buf_bus_address",
        "type": "size_t",
        "val": "Kernel map 模式物理总线地址 (<runtime dma_addr_t>)",
        "key": true
      },
      {
        "name": "mtlb_start",
        "type": "int",
        "val": "起始 MTLB 页目录项索引",
        "key": true
      },
      {
        "name": "stlb_start",
        "type": "int",
        "val": "起始 STLB 二级页表项索引",
        "key": true
      },
      {
        "name": "mtlb_end",
        "type": "int",
        "val": "结束 MTLB 索引"
      },
      {
        "name": "stlb_end",
        "type": "int",
        "val": "结束 STLB 索引"
      },
      {
        "name": "page_count",
        "type": "unsigned int",
        "val": "占用页数 (size >> 12)",
        "key": true
      },
      {
        "name": "process_id",
        "type": "int",
        "val": "所属用户进程 TGID"
      },
      {
        "name": "filp",
        "type": "struct file *",
        "val": "关联打开文件句柄 (release 时按 filp 回收)",
        "sub": "file",
        "subLbl": "file",
        "key": true
      }
    ]
  },
  "addr_desc": {
    "name": "struct addr_desc",
    "cat": "dwl",
    "role": "HANTRO_IOCS_MMU_MEM_MAP / UNMAP ('m', 1/2) 用户态传入缓冲区的 MMU 映射参数包",
    "loc": "software/linux/subsys_driver/hantrommu.h:123-127",
    "fields": [
      {
        "name": "virtual_address",
        "type": "void *",
        "val": "用户态输入 VA 指针",
        "key": true
      },
      {
        "name": "bus_address",
        "type": "size_t",
        "val": "映射前/后总线与 IOVA 地址",
        "key": true
      },
      {
        "name": "size",
        "type": "unsigned int",
        "val": "映射字节大小 (如 0x0020_0000 [2 MB])",
        "key": true
      }
    ]
  },
  "kernel_addr_desc": {
    "name": "struct kernel_addr_desc",
    "cat": "dwl",
    "role": "vcmd_init() 调用 MMUKernelMemNodeMap(&addr) 将 3×2MB DMA 池总线地址映射为 MMU IOVA",
    "loc": "software/linux/subsys_driver/hantrommu.h:129-133 · hantro_vcmd.c:3605-3674",
    "fields": [
      {
        "name": "bus_address",
        "type": "size_t",
        "val": "dma_alloc_coherent 返回物理总线地址 (<runtime dma_addr_t>)",
        "key": true
      },
      {
        "name": "mmu_bus_address",
        "type": "size_t",
        "val": "MMUKernelMemNodeMap 填入的 32-bit 硬件可见 IOVA",
        "key": true
      },
      {
        "name": "size",
        "type": "unsigned int",
        "val": "0x0020_0000 [2 MB] (CMDBUF_POOL_TOTAL_SIZE)",
        "key": true
      }
    ]
  },
  "cmdbuf_mem_parameter": {
    "name": "struct cmdbuf_mem_parameter",
    "cat": "dwl",
    "role": "ioctl('v', 20) 返回给 DWL mmap 2 MB cmdbuf/status 池的物理与 MMU 地址描述符",
    "loc": "software/linux/subsys_driver/hantrovcmd.h:173-195",
    "fields": [
      {
        "name": "virt_cmdbuf_addr",
        "type": "u32 *",
        "val": "cmdbuf 池内核虚拟基址"
      },
      {
        "name": "phy_cmdbuf_addr",
        "type": "addr_t",
        "val": "cmdbuf 池物理总线基址 (供 /dev/mem mmap)",
        "key": true
      },
      {
        "name": "mmu_phy_cmdbuf_addr",
        "type": "u32",
        "val": "cmdbuf 池 MMU 映射后 IOVA 地址",
        "key": true
      },
      {
        "name": "cmdbuf_total_size",
        "type": "u32",
        "val": "0x0020_0000 [2 MB] (TOTAL_DISCRETE_CMDBUF_NUM × unit)",
        "key": true
      },
      {
        "name": "virt_status_cmdbuf_addr",
        "type": "u32 *",
        "val": "status 池内核虚拟基址"
      },
      {
        "name": "phy_status_cmdbuf_addr",
        "type": "addr_t",
        "val": "status 池物理总线基址 (<runtime dma_addr_t>)",
        "key": true
      },
      {
        "name": "mmu_phy_status_cmdbuf_addr",
        "type": "u32",
        "val": "status 池 MMU 映射后 IOVA 地址",
        "key": true
      },
      {
        "name": "status_cmdbuf_total_size",
        "type": "u32",
        "val": "0x0020_0000 [2 MB]",
        "key": true
      }
    ]
  }
};
