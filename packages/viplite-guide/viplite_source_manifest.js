window.VIPLITE_SOURCE_MANIFEST = {
  "generatedAt": "2026-12-01 04:45:51 UTC",
  "root": "/home/ubuntu/intchains/test/packages/viplite-9200o",
  "repoMeta": {
    "total_files": 550,
    "c_files": 115,
    "cc_files": 90,
    "h_files": 198,
    "make_cmake": 40,
    "total_lines": 620088,
    "mkOptions": {
      "BUILDTYPE": "release",
      "USE_LINUX_PLATFORM_DEVICE": "1",
      "DEBUG": "0",
      "AUTO_CORRECT_CONFLICTS": "1",
      "VENDOR_NAME": "tps",
      "ENABLE_40BITVA": "1",
      "ENABLE_LLM": "1"
    }
  },
  "drivers": {
    "vipcore": {
      "majorLabel": "/dev/vipcore (miscdev / chrdev)",
      "file": "vip_drv/src/os/linux/vip_drv_vipcore_device.c",
      "fopsName": "file_operations (vipmisc_device)",
      "fops": {
        "line": 346,
        "fields": [
          ".owner = THIS_MODULE,",
          ".open = drv_open,",
          ".release = drv_release,",
          ".unlocked_ioctl = drv_ioctl,",
          "#if LINUX_VERSION_CODE <= KERNEL_VERSION(5, 8, 18)",
          "#ifdef HAVE_COMPAT_IOCTL",
          ".compat_ioctl = drv_compat_ioctl,",
          "#endif",
          "#else",
          ".compat_ioctl = drv_compat_ioctl,",
          "#endif"
        ]
      },
      "miscLine": 360,
      "ioctls": [
        "VIPDRV_INTRFACE_INIT",
        "VIPDRV_INTRFACE_DESTROY",
        "VIPDRV_INTRFACE_READ_REG",
        "VIPDRV_INTRFACE_WRITE_REG",
        "VIPDRV_INTRFACE_WAIT_TASK",
        "VIPDRV_INTRFACE_SUBMIT_TASK",
        "VIPDRV_INTRFACE_ALLOCATION",
        "VIPDRV_INTRFACE_DEALLOCATION",
        "VIPDRV_INTRFACE_MAP_USER_LOGICAL",
        "VIPDRV_INTRFACE_UNMAP_USER_LOGICAL",
        "VIPDRV_INTRFACE_QUERY_DATABASE",
        "VIPDRV_INTRFACE_QUERY_DRIVER_STATUS",
        "VIPDRV_INTRFACE_QUERY_DEVICE_INFO",
        "VIPDRV_INTRFACE_WRAP_USER_PHYSICAL",
        "VIPDRV_INTRFACE_WRAP_USER_MEMORY",
        "VIPDRV_INTRFACE_LOCK_VIDEO_MEMORY",
        "VIPDRV_INTRFACE_CANCEL_TASK",
        "VIPDRV_INTRFACE_OPERATE_CACHE",
        "VIPDRV_INTRFACE_WRAP_USER_FD",
        "VIPDRV_INTRFACE_QUERY_PROFILING",
        "VIPDRV_INTRFACE_POWER_MANAGEMENT",
        "VIPDRV_INTRFACE_QUERY_MMU_INFO",
        "VIPDRV_INTRFACE_QUERY_REGISTER_DUMP",
        "VIPDRV_INTRFACE_CREATE_TASK",
        "VIPDRV_INTRFACE_SET_TASK_PROPERTY",
        "VIPDRV_INTRFACE_DESTROY_TASK",
        "VIPDRV_INTRFACE_QUERY_TASK",
        "VIPDRV_INTRFACE_WRAP_VIDEO_MEMORY"
      ],
      "stations": [
        {
          "name": "open() 会话建 context",
          "api": "drv_open -> vipdrv_interface_call(INIT)",
          "summary": "用户态 open(\"/dev/vipcore\") 时首次或复用全局 vipdrv_context_t，分配客户端 pid 并按需唤醒电源状态机。",
          "loc": "vip_drv/src/os/linux/vip_drv_vipcore_device.c:201-226",
          "code": " 201: static vip_int32_t drv_open(struct inode* inode, struct file* file)\n 202: {\n 203:     vip_int32_t ret = 0;\n 204:     vipdrv_vipcore_driver_t* kdriver = vipdrv_get_vipcore_driver();\n 205: \n 206:     mutex_lock(&open_mutex);\n 207:     kdriver->open_device_count++;\n 208: \n 209:     file->private_data = (void*)kdriver;\n 210:     PRINTK_D(\"drv open process pid=%x, tid=%x\\n\", vipdrv_os_get_pid(), vipdrv_os_get_tid());\n 211: \n 212: #if !vpmdTASK_QUEUE_USED\n 213:     if (kdriver->open_device_count > kdriver->vipcore_dev.phy_dev_cnt) {\n 214:         ret = -1;\n 215:         kdriver->open_device_count--;\n 216:         PRINTK_E(\"open device, not used task queue open cnt=%d, device_cnt=%d\\n\", kdriver->open_device_count,\n 217:                  kdriver->vipcore_dev.phy_dev_cnt);\n 218:     }\n 219: #endif\n 220:     mutex_unlock(&open_mutex);\n 221: \n 222:     return ret;\n 223: }\n 224: \n 225: static vip_int32_t drv_release(struct inode* inode, struct file* file)\n 226: {"
        },
        {
          "name": "unlocked_ioctl 28路分发",
          "api": "drv_ioctl -> vipdrv_os_call -> vipdrv_interface_call",
          "summary": "通过 copy_from_user 传入命令枚举，统一路由至 INIT / ALLOCATION / LOCK_VIDEO_MEMORY / SUBMIT_TASK / WAIT_TASK / OPERATE_CACHE 等 28 个内核命令。",
          "loc": "vip_drv/src/vip_drv_interface.c:1194-1225",
          "code": "1194: vip_status_e vipdrv_interface_call(vipdrv_intrface_e command, void* data)\n1195: {\n1196:     vip_status_e status = VIP_SUCCESS;\n1197: \n1198:     if ((command != VIPDRV_INTRFACE_INIT) && (command != VIPDRV_INTRFACE_DESTROY)) {\n1199:         VIPDRV_CHECK_INIT();\n1200:     }\n1201:     switch (command) {\n1202:     case VIPDRV_INTRFACE_INIT: /* VIP initialization command. */\n1203:         status = do_init(data);\n1204:         break;\n1205: \n1206:     case VIPDRV_INTRFACE_DESTROY: /* VIP terminate command. */\n1207:         status = do_destroy();\n1208:         break;\n1209: \n1210:     case VIPDRV_INTRFACE_READ_REG: /* VIP register read command. */\n1211:         status = do_read_register(data);\n1212:         break;\n1213: \n1214:     case VIPDRV_INTRFACE_WRITE_REG: /* VIP register write command. */\n1215:         status = do_write_register(data);\n1216:         break;\n1217: \n1218:     case VIPDRV_INTRFACE_WAIT_TASK: /* VIP interrupt wait task. */\n1219:         status = do_wait_task(data);\n1220:         break;\n1221: \n1222:     case VIPDRV_INTRFACE_SUBMIT_TASK: /* VIP command buffer submit task. */\n1223:         status = do_submit_task(data);\n1224:         break;\n1225: "
        },
        {
          "name": "SUBMIT + worker 线程",
          "api": "vipdrv_task_submit -> wait_thread -> hardware_start",
          "summary": "将 vipdrv_task_control_block_t 投入设备队列并唤醒对应工作线程，选核、切MMU页表、写 wait-link 命令流并等待硬件 IRQ。",
          "loc": "vip_drv/src/task/vip_drv_task_parallel_sync.c:196-223",
          "code": " 196:             status = vipdrv_task_submit(task);\n 197:             TASK_COUNTER_HOOK(hardware, submit_hw);\n 198:             tskTCB->status = VIPDRV_TASK_INFER_START;\n 199:             vipdrv_os_unlock_mutex(tskTCB->cancel_mutex);\n 200: #if vpmdENABLE_POWER_MANAGEMENT\n 201:             vipdrv_pm_unlock_device_hw(device, task->core_index, task->core_cnt);\n 202: #endif\n 203:             if (VIP_SUCCESS == status) {\n 204:                 wait_param.time_out = tskTCB->time_out;\n 205:                 status = vipdrv_task_wait(task, &wait_param);\n 206:                 TASK_COUNTER_HOOK(hardware, wait_hw);\n 207:                 if ((status != VIP_SUCCESS) && (status != VIP_ERROR_CANCELED)) {\n 208:                     PRINTK_E(\"wait interrupt in core thread, status=%d, task_id=0x%x\\n\", status,\n 209:                              task->task_id);\n 210:                 }\n 211:                 PRINTK_I(\"core%d-thread wait task done, task_id=0x%x\\n\", hardware->core_id, task->task_id);\n 212:             } else {\n 213:                 PRINTK_E(\"submit task_id=0x%x, status=%d\\n\", task->task_id, status);\n 214:             }\n 215:             hardware->tcb_index = 0;\n 216:         } else {\n 217:             vip_bool_e wake_up_user = (VIP_ERROR_CANCELED == tskTCB->queue_data->v2);\n 218:             hardware->tcb_index = 0;\n 219:             vipdrv_os_unlock_mutex(tskTCB->cancel_mutex);\n 220: #if vpmdENABLE_POWER_MANAGEMENT\n 221:             vipdrv_pm_unlock_device_hw(device, task->core_index, task->core_cnt);\n 222: #endif\n 223:             PRINTK_I(\"core%d-thread task is canceled=%d or status=%d not READY, not need submit\\n\","
        },
        {
          "name": "IRQ 完成与 release 退场",
          "api": "drv_irq_handler -> vipdrv_os_wakeup_interrupt / drv_release",
          "summary": "NPU 完成中断唤醒阻塞中的 WAIT_TASK 线程，读取任务耗时/带宽统计；进程退出时 drv_release 自动回收未释放 vidmem 与 MMU 槽位。",
          "loc": "vip_drv/src/os/linux/vip_drv_vipcore_device.c:513-540",
          "code": " 513: static irqreturn_t drv_irq_handler(int irq, void* data)\n 514: {\n 515:     uint32_t value = 0;\n 516:     uint8_t handled_flag = 0;\n 517:     vipdrv_phy_core_t* phy_core = (vipdrv_phy_core_t*)data;\n 518:     vipdrv_phy_device_t* phy_dev = phy_core->phy_dev;\n 519:     uint8_t* register_base = (uint8_t*)phy_core->register_base;\n 520:     vipdrv_phy_core_t* phy_core_map = VIP_NULL;\n 521: #if vpmdFLEXA_DMA\n 522: #if vpmdENABLE_FLEXA_DMA_DUMP || vpmdENABLE_FLEXA_DMA_INTERRUPT\n 523:     uint32_t dma_value = 0;\n 524: #endif\n 525: #if vpmdENABLE_FLEXA_DMA_INTERRUPT && (!vpmdENABLE_FLEXA_DMA_DUMP)\n 526:     uint8_t* top_register_base = VIP_NULL;\n 527: #endif\n 528: #endif\n 529:     if (phy_core->index >= vipdMP_NUM) {\n 530:         return IRQ_NONE;\n 531:     }\n 532: \n 533:     if (VIP_NULL == register_base) {\n 534:         return IRQ_NONE;\n 535:     }\n 536:     /* Read interrupt status. */\n 537:     value = readl(register_base + 0x00010);\n 538: #if vpmdFLEXA_DMA\n 539: #if vpmdENABLE_FLEXA_DMA_DUMP\n 540:     dma_value = readl(register_base + 0x02C18);"
        }
      ]
    },
    "viphal": {
      "majorLabel": "libVIPhal.so (用户态 OS/ioctl 桥)",
      "file": "vip_hal/src/vip_hal.c",
      "fopsName": "viphal_os_call_drv 契约",
      "fops": {
        "line": 1,
        "fields": [
          "viphal_init",
          "viphal_allocate_videomemory",
          "viphal_lock_videomemory",
          "viphal_submit_command",
          "viphal_wait_task",
          "viphal_flush_cache"
        ]
      },
      "stations": [
        {
          "name": "viphal_init 开设备",
          "api": "viphal_init -> viphal_os_init -> QUERY_DATABASE",
          "summary": "打开 /dev/vipcore，发起 QUERY_DATABASE 获取硬件 VIP-SRAM/AXI-SRAM/核数/PID/MMU 能力。",
          "loc": "vip_hal/src/vip_hal.c:381-408",
          "code": " 381:     vipOnError(viphal_os_create_mutex(&context->profiler_mutex));\n 382: #endif\n 383: \n 384:     /*1. init vip-hal space OS */\n 385:     status = viphal_os_init(&context->os_private);\n 386:     if (status != VIP_SUCCESS) {\n 387:         vip_error(\"initialize OS, status=%d.\\n\", status);\n 388:         vipGoOnError(status);\n 389:     }\n 390: \n 391:     /*2. init vip-drv space */\n 392:     init_data.video_mem_size = video_mem_size;\n 393:     init_data.version = version;\n 394:     status = viphal_os_call_drv(context->os_private, VIPDRV_INTRFACE_INIT, &init_data);\n 395:     if (status != VIP_SUCCESS) {\n 396:         vip_error(\"call vip-drv for cmd init, status=%d.\\n\", status);\n 397:         vipGoOnError(status);\n 398:     }\n 399: \n 400:     viphal_query_database(&database);\n 401: \n 402:     for (i = 0; i < database.device_count; i++) {\n 403:         context->hw_type[i] = VIP_HARDWARE_NONE;\n 404:         for (j = 0; j < sizeof(vip_chip_info) / sizeof(struct _vip_hw_feature_db); j++) {\n 405:             if (database.hw_cid[i] == vip_chip_info[j].pid) {\n 406:                 context->feature_db.vip_database[i] = &vip_chip_info[j];\n 407:                 context->hw_type[i] = database.hw_type[i];\n 408:                 break;"
        },
        {
          "name": "显存与 MMU 映射",
          "api": "viphal_allocate_videomemory / lock_videomemory",
          "summary": "调用 ALLOCATION 或 LOCK_VIDEO_MEMORY，为 NBG 权重、指令与动态 KV-Cache 分配 40VA 虚拟地址。",
          "loc": "vip_hal/src/vip_hal.c:609-634",
          "code": " 609: vip_status_e viphal_lock_videomemory(IN viphal_lock_vidomem_param_t* param, OUT vip_uint32_t* mem_id,\n 610:                                      OUT vip_address_t* physical)\n 611: {\n 612:     vip_status_e status = VIP_SUCCESS;\n 613:     vipdrv_lock_video_mem_t lock_video_mem;\n 614:     GET_HAL_CONTEXT();\n 615: \n 616:     if (0 == param->size) {\n 617:         vip_error(\"alloc video memory size is 0\\n\");\n 618:         vipGoOnError(VIP_ERROR_INVALID_ARGUMENTS);\n 619:     }\n 620: \n 621:     viphal_os_zero_memory(&lock_video_mem, sizeof(vipdrv_lock_video_mem_t));\n 622: \n 623:     lock_video_mem.size = param->size;\n 624:     lock_video_mem.align = param->align;\n 625: \n 626:     status = viphal_os_call_drv(context->os_private, VIPDRV_INTRFACE_LOCK_VIDEO_MEMORY, &lock_video_mem);\n 627:     if (status == VIP_SUCCESS) {\n 628:         *mem_id = lock_video_mem.mem_id;\n 629:         if (physical != VIP_NULL) {\n 630:             *physical = lock_video_mem.physical;\n 631:         }\n 632:     } else {\n 633:         *mem_id = 0;\n 634:         vipGoOnError(status);"
        },
        {
          "name": "提交与等待",
          "api": "viphal_os_call_drv(SUBMIT_TASK / WAIT_TASK)",
          "summary": "将命令缓冲区封装成 struct ioctl_data 经 ioctl 提交内核，并挂起等待硬件 IRQ。",
          "loc": "vip_hal/src/os/linux/vip_hal_os.c:229-256",
          "code": " 229: vip_status_e viphal_os_call_drv(IN void* os, IN OUT vipdrv_intrface_e command, IN OUT void* data)\n 230: {\n 231:     vip_status_e status = VIP_SUCCESS;\n 232:     viphal_os_t* private = (viphal_os_t*)os;\n 233:     struct ioctl_data ioctl_data;\n 234: \n 235:     vip_uint32_t cmd_bytes[VIPDRV_INTRFACE_MAX] = {\n 236:                 sizeof(vipdrv_initialize_t),         /*    VIPDRV_INTRFACE_INIT = 0,               */\n 237:                 0,                                   /*    VIPDRV_INTRFACE_DESTROY,                */\n 238:                 sizeof(vipdrv_reg_t),                /*    VIPDRV_INTRFACE_READ_REG,               */\n 239:                 sizeof(vipdrv_reg_t),                /*    VIPDRV_INTRFACE_WRITE_REG,              */\n 240:                 sizeof(vipdrv_wait_task_param_t),    /*    VIPDRV_INTRFACE_WAIT_TASK,              */\n 241:                 sizeof(vipdrv_submit_task_param_t),  /*    VIPDRV_INTRFACE_SUBMIT_TASK,            */\n 242:                 sizeof(vipdrv_allocation_t),         /*    VIPDRV_INTRFACE_ALLOCATION,             */\n 243:                 sizeof(vipdrv_deallocation_t),       /*    VIPDRV_INTRFACE_DEALLOCATION,           */\n 244:                 0,                                   /*    NOT USED,                               */\n 245:                 sizeof(vipdrv_query_address_info_t), /*    VIPDRV_INTRFACE_QUERY_ADDRESS_INFO      */\n 246:                 sizeof(vipdrv_query_database_t),     /*    VIPDRV_INTRFACE_QUERY_DATABASE          */\n 247:                 sizeof(vipdrv_operate_cache_t),      /*    VIPDRV_INTRFACE_OPERATE_CACHE           */\n 248:                 sizeof(vipdrv_wrap_user_memory_t),   /*    VIPDRV_INTRFACE_WRAP_USER_MEMORY        */\n 249:                 0,                                   /*    NOT USED,                               */\n 250:                 0,                                   /*    NOT USED,                               */\n 251:                 sizeof(vipdrv_power_management_t),   /*    VIPDRV_INTRFACE_POWER_MANAGEMENT        */\n 252:                 sizeof(vipdrv_wrap_user_physical_t), /*    VIPDRV_INTRFACE_WRAP_USER_PHYSICAL      */\n 253:                 0,                                   /*    NOT USED,                               */\n 254:                 sizeof(vipdrv_wrap_user_fd_t),\n 255:                 0, /*    NOT USED,                               */\n 256:                 sizeof(vipdrv_query_profiling_t),"
        },
        {
          "name": "Cache 一致性维护",
          "api": "viphal_os_call_drv(VIPDRV_INTRFACE_OPERATE_CACHE)",
          "summary": "执行推理前对输入张量 CLEAN，执行完成后对输出张量 INVALIDATE，保障 CPU 与 NPU DMA 视图一致。",
          "loc": "vip_hal/src/vip_hal.c:1228-1253",
          "code": "1228: \n1229:     data.mem_id = mem_id;\n1230:     data.type = (vipdrv_cache_type_e)type;\n1231: \n1232:     status = viphal_os_call_drv(context->os_private, VIPDRV_INTRFACE_OPERATE_CACHE, &data);\n1233:     CHECK_STATUS(\"flush cache\");\n1234: \n1235: onError:\n1236:     return status;\n1237: }\n1238: #endif\n1239: \n1240: /*\n1241: @brief Give user applications more control over power management for VIP cores.\n1242: @perperty Control VIP core frequency and power status by property. see vip_power_property_e.\n1243: @value The value for vip_power_property_e property.\n1244: @device_index, The index of device.\n1245: */\n1246: vip_status_e viphal_power_management(IN vip_enum property, IN void* value, IN vip_uint32_t device_index)\n1247: {\n1248:     vip_status_e status = VIP_SUCCESS;\n1249:     vipdrv_power_management_t power;\n1250:     GET_HAL_CONTEXT();\n1251: \n1252:     power.property = property;\n1253:     power.device_index = device_index;"
        }
      ]
    }
  },
  "structs": {
    "vip_network_t": {
      "file": "nbg_linker/inc/nbg_lk_network.h",
      "line": 450,
      "endLine": 641,
      "role": "nbg_linker 网络运行时实例核心描述符（保存 NBG 解析体、分段、coeff、40VA patch 与任务控制）",
      "provenance": "Vivante NBG Linker",
      "raw": " 450: struct _vip_network {\n 451:     nbglk_object_t object;\n 452: \n 453:     /* belong to which context */\n 454:     nbglk_context context;\n 455: \n 456:     /* which device runs on */\n 457:     nbglk_device_t* device;\n 458: \n 459:     /* this network will start with which core of cur device */\n 460:     vip_uint32_t core_index;\n 461: \n 462:     /* do not schedule this network in vip_driver or not; see nbglk_no_schedule_mask_e */\n 463:     vip_uint8_t no_schedule;\n 464: \n 465:     nbg_fmt_descriptor_t nbg_desc;\n 466:     nbglk_op_property_t* op_property;\n 467:     nbglk_hook_info_t* hook_infos;\n 468:     nbglk_videomemory_t coeff_header;\n 469:     nbglk_videomemory_t coeff_data;\n 470:     nbglk_videomemory_t nnCmds;\n 471:     nbglk_videomemory_t tpCmds;\n 472:     nbglk_videomemory_t gdmaCmds;\n 473:     nbglk_videomemory_t edmaCmds;\n 474:     nbglk_videomemory_t ppu_instr;\n 475:     nbglk_videomemory_t dyna_io;\n 476: \n 477:     /* Initialize Config Data */\n 478:     nbglk_videomemory_t ICD;\n 479:     vip_uint8_t* load_states;\n 480:     nbglk_pool_patch_info_t memory_pool;\n 481: #if vpmdENABLE_NLLM\n 482:     nbglk_generic_patch_list_info_t nllm_sequence_length;\n 483:     nbglk_generic_patch_list_info_t nllm_input_offset;\n 484: #endif\n 485:     volatile vip_network_state_e network_state;\n 486:     volatile nbglk_dup_type_e dup_type;\n 487:     nbg_create_network_from_e create_type;\n 488: \n 489:     vip_uint32_t max_vipsram_offset;\n 490:     vip_uint32_t max_vipsram_used;\n 491: \n 492:     /* Where the inputs are in command buffer,  use to patch the input buffer addresses by calling vip_set_input()*/\n 493:     nbglk_io_patch_info_t* network_inputs;\n 494:     /* Where the outputs are in command buffer, use to patch the output buffer addresses by calling vip_set_output()*/\n 495:     nbglk_io_patch_info_t* network_outputs;\n 496: \n 497: #if vpmdGENERIC_DMA\n 498:     nbglk_gdma_region_base_t* gdma_region_base;\n 499: #endif\n 500: \n 501: #if vpmdFLEXA_DMA\n 502:     nbglk_flexa_dma_sbi_param_t flexa_dma_sbi_param;\n 503:     nbglk_videomemory_t dma_global_cmd; /* dma global cmd buffer */\n 504:     nbglk_videomemory_t dma_local_cmd;  /* dma local cmd buffer */\n 505:     /* indicate that those dmas are enabled. bit0: dma0, bit1: dma1, bit2: dma2.....bitn: dmaN */\n 506:     vip_uint32_t dma_enabled_mask;\n 507:     nbglk_denoise_post_process_t dpp_param;\n 508: \n 509:     /* isp emulation */\n 510:     vip_pattern_generator_t dataGenerator;\n 511:     vip_pattern_generator_t dataGeneratorDual;\n 512:     vip_flexa_dma_vbus_seq_ctl_t vbus_seq_ctl;\n 513: #endif\n 514: \n 515:     /* vip lite segments, this is for supporting CPU operation in viplite.\n 516:     layer index in network: | | |  O | | | , (| means this layer can be run on VIP, O means this layer be run on CPU)\n 517:     segment index in viplite: X    O   X      (X means: merge '| | |' a segment in viplite)\n 518:     */\n 519:     nbglk_segment_t* segments;\n 520:     /* the number of viplite segments */\n 521:     vip_uint32_t segment_num;\n 522: \n 523:     /* initialize PPU,NN,TP */\n 524:     nbglk_videomemory_t init_commands;\n 525: \n 526:     /* The nbg file in flash device video memory object.\n 527:        When VIP's MMU is enabled, wrap nbg flash(memory) to VIP's virtual.\n 528:     */\n 529:     nbglk_videomemory_t flash;\n 530: \n 531: #if vpmdPRELOAD_COEFF\n 532:     nbglk_coeff_property_t* coeff_property;\n 533:     vip_uint32_t coeff_count;\n 534:     /* the size of nn coeff header */\n 535:     vip_uint32_t nn_header_size;\n 536:     /* Coeff buffer specify by applicatoin */\n 537:     nbglk_videomemory_t* app_preload_coeff;\n 538:     vip_uint8_t app_preload_in_axisram;\n 539: #if vpmdPRELOAD_COEFF > 1\n 540:     /* NPU preload coeff command buffer */\n 541:     nbglk_videomemory_t preload_instr;\n 542:     nbglk_videomemory_t preload_cmd;\n 543:     vip_uint32_t preload_cmd_size;\n 544: #endif\n 545: #endif\n 546: #if vpmdENABLE_CAPTURE || (vpmdENABLE_HANG_DUMP > 1)\n 547:     /* mark to capture complete, don't need capture again*/\n 548:     volatile vip_uint8_t capture_done;\n 549: #endif\n 550: #if vpmdENABLE_CNN_PROFILING\n 551:     vip_uint64_t total_time;\n 552: #endif\n 553: #if vpmdENABLE_LAYER_DUMP\n 554:     nbglk_nld_t nld;\n 555: #endif\n 556: #if vpmdENABLE_CHANGE_PPU_PARAM\n 557:     /* 0x1, enable change ppu param for the input of network.\n 558:        0x2, enable change ppu param for the output of network.\n 559:        0x3, enable change ppu param for both inupt and output of network. */\n 560:     volatile vip_uint8_t change_ppu_param;\n 561:     vip_ppu_param_patch_info_t* ppu_param_info;\n 562:     vip_uint8_t ppu_work_dim;\n 563: #endif\n 564: #if vpmdENABLE_CANCELATION > 1\n 565:     nbglk_videomemory_t stop_cmds;\n 566: #endif\n 567: #if vpmdENABLE_MULTIPLE_VIP\n 568:     /* max count for all type of mp sync cmd, which depend on the core count of network used */\n 569:     vip_uint32_t mpsync_cmd_total;\n 570:     nbglk_mpsync_cmd_t* mpsync_cmds;\n 571:     /* real count of mp sync cmd in this network */\n 572:     vip_uint32_t mpsync_cmd_count;\n 573: #endif\n 574: #if vpmdENABLE_MULTIPLE_TASK\n 575:     void* repatch_mutex;\n 576: #endif\n 577: #if vpmdENABLE_HANG_DUMP > 1\n 578:     viphal_file_t hangcapture_file;\n 579: #endif\n 580: #if vpmdENABLE_CAPTURE\n 581:     viphal_file_t halcapture_file;\n 582: #endif\n 583: #if vpmdTASK_CMD_DUMP\n 584:     viphal_file_t dump_file;\n 585: #endif\n 586:     /* network per nn profile data(NPD)  */\n 587: #if vpmdENABLE_NPD\n 588:     nbglk_ndp_t npd;\n 589: #endif\n 590: #if vpmdENABLE_CHECKSUM\n 591:     vip_uint32_t checksum[NBGLK_CHECKSUM_MAX];\n 592:     vip_uint8_t check_status[NBGLK_CHECKSUM_MAX];\n 593: #endif\n 594:     vip_uint8_t check_sect_status[NBGLK_SECTION_CHECKSUM_MAX];\n 595: #if vpmdFLEXA_SYNC\n 596:     /* NPU flexa sync nt command and states buffer*/\n 597:     nbglk_fsync_cmd_t* fsync_ntcmd_in;\n 598:     nbglk_fsync_cmd_t* fsync_ntcmd_out;\n 599: #endif\n 600:     /* the parent_network is sharing weight with this network.\n 601:        weight data is in friend network(basic/friend network) */\n 602:     vip_network parent_network;\n 603:     /* this network is be shared data for child_network */\n 604:     nbglk_hashmap_t child_network;\n 605: \n 606:     /* postmulshift_update value is 1 indicate that the network don't needs update post multiply data */\n 607:     vip_uint32_t postmulshift_update:1;\n 608:     vip_uint32_t lazy_alloc:1;\n 609:     vip_uint32_t realloc_sh_buff:1;\n 610:     /* Mark the network added into group or not */\n 611:     vip_uint32_t belong_to_group:1;\n 612:     /* Mark the network hangs occur or not */\n 613:     vip_uint32_t occur_hang:1;\n 614:     /* Value 1: Flush CPU cache of NPU's commands when operations is updated input/output */\n 615:     vip_uint32_t command_flush_cache:1;\n 616:     /* Value 1: indicate the memory pool is used gdma region */\n 617:     vip_uint32_t memory_pool_use_region:1;\n 618:     /* Value 1: indicate the dynamic io is used gdma region */\n 619:     vip_uint32_t dynamic_io_use_region:1;\n 620:     /* Value 1: indicate the coeff data is used gdma region */\n 621:     vip_uint32_t coeff_use_region:1;\n 622: #if vpmdFLEXA_DMA\n 623:     vip_uint32_t continue_mode:1;\n 624:     vip_uint32_t reserved:22;\n 625: #else\n 626:     vip_uint32_t reserved:23;\n 627: #endif\n 628:     vip_uint32_t task_id;\n 629:     vip_uint8_t priority;\n 630: \n 631:     /* for debugging network feature control */\n 632:     nbglk_net_feature_debug_t ft_debug;\n 633: \n 634:     /* NBG file reader */\n 635:     nbg_fmt_reader_t reader;\n 636: \n 637:     /* set video memory for the network by application */\n 638:     nbglk_video_memory_info_t videomemory_info;\n 639:     /* application set feature bit */\n 640:     nbglk_app_set_info_t appset_info;\n 641: };",
      "fields": [
        {
          "decl": "nbglk_object_t object",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_context context",
          "comment": "belong to which context",
          "child": ""
        },
        {
          "decl": "nbglk_device_t* device",
          "comment": "which device runs on",
          "child": ""
        },
        {
          "decl": "vip_uint32_t core_index",
          "comment": "this network will start with which core of cur device",
          "child": ""
        },
        {
          "decl": "vip_uint8_t no_schedule",
          "comment": "do not schedule this network in vip_driver or not; see nbglk_no_schedule_mask_e",
          "child": ""
        },
        {
          "decl": "nbg_fmt_descriptor_t nbg_desc",
          "comment": "",
          "child": "nbg_fmt_descriptor_t"
        },
        {
          "decl": "nbglk_op_property_t* op_property",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_hook_info_t* hook_infos",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t coeff_header",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t coeff_data",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t nnCmds",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t tpCmds",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t gdmaCmds",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t edmaCmds",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t ppu_instr",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t dyna_io",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t ICD",
          "comment": "Initialize Config Data",
          "child": ""
        },
        {
          "decl": "vip_uint8_t* load_states",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_pool_patch_info_t memory_pool",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_NLLM",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "nbglk_generic_patch_list_info_t nllm_sequence_length",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_generic_patch_list_info_t nllm_input_offset",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "volatile vip_network_state_e network_state",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile nbglk_dup_type_e dup_type",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_create_network_from_e create_type",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t max_vipsram_offset",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t max_vipsram_used",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_io_patch_info_t* network_inputs",
          "comment": "Where the inputs are in command buffer,  use to patch the input buffer addresses by calling vip_set_input()",
          "child": ""
        },
        {
          "decl": "nbglk_io_patch_info_t* network_outputs",
          "comment": "Where the outputs are in command buffer, use to patch the output buffer addresses by calling vip_set_output()",
          "child": ""
        },
        {
          "decl": "#if vpmdGENERIC_DMA",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "nbglk_gdma_region_base_t* gdma_region_base",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdFLEXA_DMA",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "nbglk_flexa_dma_sbi_param_t flexa_dma_sbi_param",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t dma_global_cmd",
          "comment": "dma global cmd buffer",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t dma_local_cmd",
          "comment": "dma local cmd buffer",
          "child": ""
        },
        {
          "decl": "vip_uint32_t dma_enabled_mask",
          "comment": "indicate that those dmas are enabled. bit0: dma0, bit1: dma1, bit2: dma2.....bitn: dmaN",
          "child": ""
        },
        {
          "decl": "nbglk_denoise_post_process_t dpp_param",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_pattern_generator_t dataGenerator",
          "comment": "isp emulation",
          "child": ""
        },
        {
          "decl": "vip_pattern_generator_t dataGeneratorDual",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_flexa_dma_vbus_seq_ctl_t vbus_seq_ctl",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "layer index in network: | | |  O | | | , (| means this layer can be run on VIP, O means this layer be run on CPU)",
          "comment": "vip lite segments, this is for supporting CPU operation in viplite.",
          "child": ""
        },
        {
          "decl": "segment index in viplite: X    O   X      (X means: merge '| | |' a segment in viplite)",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_segment_t* segments",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t segment_num",
          "comment": "the number of viplite segments",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t init_commands",
          "comment": "initialize PPU,NN,TP",
          "child": ""
        },
        {
          "decl": "When VIP's MMU is enabled, wrap nbg flash(memory) to VIP's virtual.",
          "comment": "The nbg file in flash device video memory object.",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t flash",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#if vpmdPRELOAD_COEFF",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "nbglk_coeff_property_t* coeff_property",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t coeff_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t nn_header_size",
          "comment": "the size of nn coeff header",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t* app_preload_coeff",
          "comment": "Coeff buffer specify by applicatoin",
          "child": ""
        },
        {
          "decl": "vip_uint8_t app_preload_in_axisram",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#if vpmdPRELOAD_COEFF > 1",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t preload_instr",
          "comment": "NPU preload coeff command buffer",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t preload_cmd",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t preload_cmd_size",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_CAPTURE || (vpmdENABLE_HANG_DUMP > 1)",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "volatile vip_uint8_t capture_done",
          "comment": "mark to capture complete, don't need capture again",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_CNN_PROFILING",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vip_uint64_t total_time",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_LAYER_DUMP",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "nbglk_nld_t nld",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_CHANGE_PPU_PARAM",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "0x2, enable change ppu param for the output of network.",
          "comment": "0x1, enable change ppu param for the input of network.",
          "child": ""
        },
        {
          "decl": "0x3, enable change ppu param for both inupt and output of network. */",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile vip_uint8_t change_ppu_param",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_ppu_param_patch_info_t* ppu_param_info",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint8_t ppu_work_dim",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_CANCELATION > 1",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t stop_cmds",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_MULTIPLE_VIP",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vip_uint32_t mpsync_cmd_total",
          "comment": "max count for all type of mp sync cmd, which depend on the core count of network used",
          "child": ""
        },
        {
          "decl": "nbglk_mpsync_cmd_t* mpsync_cmds",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t mpsync_cmd_count",
          "comment": "real count of mp sync cmd in this network",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_MULTIPLE_TASK",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "void* repatch_mutex",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_HANG_DUMP > 1",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "viphal_file_t hangcapture_file",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_CAPTURE",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "viphal_file_t halcapture_file",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdTASK_CMD_DUMP",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "viphal_file_t dump_file",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_NPD",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "nbglk_ndp_t npd",
          "comment": "network per nn profile data(NPD)",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_CHECKSUM",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vip_uint32_t checksum[NBGLK_CHECKSUM_MAX]",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint8_t check_status[NBGLK_CHECKSUM_MAX]",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vip_uint8_t check_sect_status[NBGLK_SECTION_CHECKSUM_MAX]",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#if vpmdFLEXA_SYNC",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "nbglk_fsync_cmd_t* fsync_ntcmd_in",
          "comment": "NPU flexa sync nt command and states buffer",
          "child": ""
        },
        {
          "decl": "nbglk_fsync_cmd_t* fsync_ntcmd_out",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "weight data is in friend network(basic/friend network) */",
          "comment": "the parent_network is sharing weight with this network.",
          "child": ""
        },
        {
          "decl": "vip_network parent_network",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_hashmap_t child_network",
          "comment": "this network is be shared data for child_network",
          "child": ""
        },
        {
          "decl": "vip_uint32_t postmulshift_update:1",
          "comment": "postmulshift_update value is 1 indicate that the network don't needs update post multiply data",
          "child": ""
        },
        {
          "decl": "vip_uint32_t lazy_alloc:1",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t realloc_sh_buff:1",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t belong_to_group:1",
          "comment": "Mark the network added into group or not",
          "child": ""
        },
        {
          "decl": "vip_uint32_t occur_hang:1",
          "comment": "Mark the network hangs occur or not",
          "child": ""
        },
        {
          "decl": "vip_uint32_t command_flush_cache:1",
          "comment": "Value 1: Flush CPU cache of NPU's commands when operations is updated input/output",
          "child": ""
        },
        {
          "decl": "vip_uint32_t memory_pool_use_region:1",
          "comment": "Value 1: indicate the memory pool is used gdma region",
          "child": ""
        },
        {
          "decl": "vip_uint32_t dynamic_io_use_region:1",
          "comment": "Value 1: indicate the dynamic io is used gdma region",
          "child": ""
        },
        {
          "decl": "vip_uint32_t coeff_use_region:1",
          "comment": "Value 1: indicate the coeff data is used gdma region",
          "child": ""
        },
        {
          "decl": "#if vpmdFLEXA_DMA",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vip_uint32_t continue_mode:1",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t reserved:22",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#else",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vip_uint32_t reserved:23",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vip_uint32_t task_id",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint8_t priority",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_net_feature_debug_t ft_debug",
          "comment": "for debugging network feature control",
          "child": ""
        },
        {
          "decl": "nbg_fmt_reader_t reader",
          "comment": "NBG file reader",
          "child": ""
        },
        {
          "decl": "nbglk_video_memory_info_t videomemory_info",
          "comment": "set video memory for the network by application",
          "child": ""
        },
        {
          "decl": "nbglk_app_set_info_t appset_info",
          "comment": "application set feature bit",
          "child": ""
        }
      ]
    },
    "nbg_fmt_descriptor_t": {
      "file": "nbg_fmt/inc/nbg_fmt_descriptor.h",
      "line": 599,
      "endLine": 683,
      "role": "NBG v1/v2 二进制解析总表（fixed header + 16 个动态 section 表）",
      "provenance": "NBG Format Parser",
      "raw": " 599: typedef struct _nbg_fmt_descriptor {\n 600:     /* header of NBG */\n 601:     nbg_desc_fixed_header_t fixed;\n 602: \n 603:     /* section data of NB non video memory part  */\n 604:     nbg_desc_network_info_t net_info;\n 605:     nbg_desc_memory_info_t mem_info;\n 606:     nbg_desc_section_checksum_t check_sum;\n 607: \n 608:     nbg_desc_input_output_t* inputs;\n 609:     nbg_desc_input_output_t* outputs;\n 610:     nbg_desc_layer_t* layers;\n 611:     nbg_desc_operation_t* operations;\n 612: \n 613:     nbg_desc_data_table_t* coeff_header_table;\n 614:     nbg_desc_data_table_t* coeff_data_table;\n 615:     nbg_desc_data_table_t* ppu_instr_table;\n 616:     nbg_desc_data_table_t* dyna_io_table;\n 617:     nbg_desc_data_table_t* load_states_table;\n 618:     nbg_desc_ppu_param_t* ppu_param;\n 619:     nbg_desc_sh_operation_t* sh_ops;\n 620:     nbg_desc_sw_operation_t* sw_ops;\n 621:     nbg_desc_patch_t* pd_sections;\n 622:     nbg_desc_layer_parameter_t* lp_entries;\n 623:     nbg_desc_hw_init_operation_t* init_ops;\n 624:     /* Initialize Config Data Table */\n 625:     nbg_desc_data_table_t* ICDT;\n 626:     nbg_desc_flexa_dma_info_t* flexa_dma;\n 627:     nbg_desc_load_state_info_t* load_state_info;\n 628:     nbg_desc_gdma_region_base_t* gdma_region_base;\n 629:     vip_uint32_t n_gdma_region_base;\n 630:     /* the number of items in the dynamic section */\n 631:     vip_uint32_t n_inputs;\n 632:     vip_uint32_t n_outputs;\n 633:     vip_uint32_t n_layers;\n 634:     vip_uint32_t n_operations;\n 635:     vip_uint32_t n_coeff_header;\n 636:     vip_uint32_t n_coeff_data;\n 637:     vip_uint32_t n_load_state;\n 638:     vip_uint32_t n_ppu_instr;\n 639:     vip_uint32_t n_dyna_io;\n 640:     vip_uint32_t n_nn_ops;\n 641:     vip_uint32_t n_tp_ops;\n 642:     vip_uint32_t n_sh_ops;\n 643:     vip_uint32_t n_pd_sections;\n 644:     vip_uint32_t n_layer_param;\n 645:     vip_uint32_t n_sw_ops;\n 646:     vip_uint32_t n_hw_init_ops;\n 647:     vip_uint32_t n_ICDT;\n 648:     vip_uint32_t n_ppu_param;\n 649:     vip_uint32_t n_flexa_dma;\n 650: \n 651:     /* layerdump */\n 652:     nbg_desc_patch_t* ldump_patch_data;\n 653:     nbg_desc_ldump_output_t* ldump_outputs;\n 654:     nbg_desc_ldump_operation_t* ldump_operation;\n 655:     nbg_desc_data_table_t* ldump_instr_table;\n 656:     nbg_desc_data_table_t* ldump_load_states_table;\n 657:     void* ldump_load_states_logical;\n 658:     vip_size_t ldump_load_states_size;\n 659:     void* ldump_instr_logical;\n 660:     vip_size_t ldump_instr_size;\n 661: \n 662:     vip_uint32_t n_ldump_patch_data;\n 663:     vip_uint32_t n_ldump_outputs;\n 664:     vip_uint32_t n_ldump_operation;\n 665:     vip_uint32_t n_ldump_instr_table;\n 666:     vip_uint32_t n_ldump_load_states_table;\n 667: \n 668:     vip_bool_e coeff_data_writable;\n 669:     /* 1: the nbg_desc part memory has been freed */\n 670:     vip_bool_e corrupted;\n 671: \n 672:     nbg_desc_section_align_size_t nbg_section_align_size;\n 673: \n 674:     nbg_desc_postmulshift_table_t* postmulshift_table;\n 675:     vip_uint32_t n_postmulshift;\n 676:     void* postmulshift_data;\n 677:     vip_size_t postmulshift_data_size;\n 678: \n 679: #if vpmdFLEXA_DMA\n 680:     nbg_desc_flexa_dma_sbi_addition_t* flexa_dma_sbi_addition;\n 681:     nbg_desc_modelmeta_param_t modelmeta_param;\n 682: #endif\n 683: } nbg_fmt_descriptor_t;",
      "fields": [
        {
          "decl": "nbg_desc_fixed_header_t fixed",
          "comment": "header of NBG",
          "child": "nbg_desc_fixed_header_t"
        },
        {
          "decl": "nbg_desc_network_info_t net_info",
          "comment": "section data of NB non video memory part",
          "child": "nbg_desc_network_info_t"
        },
        {
          "decl": "nbg_desc_memory_info_t mem_info",
          "comment": "",
          "child": "nbg_desc_memory_info_t"
        },
        {
          "decl": "nbg_desc_section_checksum_t check_sum",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_input_output_t* inputs",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_input_output_t* outputs",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_layer_t* layers",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_operation_t* operations",
          "comment": "",
          "child": "nbg_desc_operation_t"
        },
        {
          "decl": "nbg_desc_data_table_t* coeff_header_table",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_data_table_t* coeff_data_table",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_data_table_t* ppu_instr_table",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_data_table_t* dyna_io_table",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_data_table_t* load_states_table",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_ppu_param_t* ppu_param",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_sh_operation_t* sh_ops",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_sw_operation_t* sw_ops",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_patch_t* pd_sections",
          "comment": "",
          "child": "nbg_desc_patch_t"
        },
        {
          "decl": "nbg_desc_layer_parameter_t* lp_entries",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_hw_init_operation_t* init_ops",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_data_table_t* ICDT",
          "comment": "Initialize Config Data Table",
          "child": ""
        },
        {
          "decl": "nbg_desc_flexa_dma_info_t* flexa_dma",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_load_state_info_t* load_state_info",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_gdma_region_base_t* gdma_region_base",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_gdma_region_base",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_inputs",
          "comment": "the number of items in the dynamic section",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_outputs",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_layers",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_operations",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_coeff_header",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_coeff_data",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_load_state",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_ppu_instr",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_dyna_io",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_nn_ops",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_tp_ops",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_sh_ops",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_pd_sections",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_layer_param",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_sw_ops",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_hw_init_ops",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_ICDT",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_ppu_param",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_flexa_dma",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_patch_t* ldump_patch_data",
          "comment": "layerdump",
          "child": "nbg_desc_patch_t"
        },
        {
          "decl": "nbg_desc_ldump_output_t* ldump_outputs",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_ldump_operation_t* ldump_operation",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_data_table_t* ldump_instr_table",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_data_table_t* ldump_load_states_table",
          "comment": "",
          "child": ""
        },
        {
          "decl": "void* ldump_load_states_logical",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_size_t ldump_load_states_size",
          "comment": "",
          "child": ""
        },
        {
          "decl": "void* ldump_instr_logical",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_size_t ldump_instr_size",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_ldump_patch_data",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_ldump_outputs",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_ldump_operation",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_ldump_instr_table",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_ldump_load_states_table",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_bool_e coeff_data_writable",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_bool_e corrupted",
          "comment": "1: the nbg_desc part memory has been freed",
          "child": ""
        },
        {
          "decl": "nbg_desc_section_align_size_t nbg_section_align_size",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_postmulshift_table_t* postmulshift_table",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t n_postmulshift",
          "comment": "",
          "child": ""
        },
        {
          "decl": "void* postmulshift_data",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_size_t postmulshift_data_size",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#if vpmdFLEXA_DMA",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "nbg_desc_flexa_dma_sbi_addition_t* flexa_dma_sbi_addition",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_modelmeta_param_t modelmeta_param",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        }
      ]
    },
    "nbg_desc_fixed_header_t": {
      "file": "nbg_fmt/inc/nbg_fmt_descriptor.h",
      "line": 182,
      "endLine": 198,
      "role": ".nb 头部 64B 魔数 'VPMN'、版本、hw_target、feature flags",
      "provenance": "NBG Format Parser",
      "raw": " 182: typedef struct _nbg_desc_fixed_header {\n 183:     nbg_desc_header_t header;\n 184: \n 185:     /* section data entry table deinfes for video memory  */\n 186:     nbg_desc_entry_t load_states;\n 187:     nbg_desc_entry_t nn_op_data_table;\n 188:     nbg_desc_entry_t tp_op_data_table;\n 189:     /* Initialize Config Data */\n 190:     nbg_desc_entry_t ICD;\n 191:     nbg_desc_entry_t ppu_instr;\n 192:     nbg_desc_entry_t dyna_io;\n 193:     /* coeff header Data */\n 194:     nbg_desc_entry_t coeff_header;\n 195:     nbg_desc_entry_t coeff_data;\n 196:     nbg_desc_entry_t gdma_op_data_table;\n 197:     nbg_desc_entry_t edma_op_data_table;\n 198: } nbg_desc_fixed_header_t;",
      "fields": [
        {
          "decl": "nbg_desc_header_t header",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_entry_t load_states",
          "comment": "section data entry table deinfes for video memory",
          "child": ""
        },
        {
          "decl": "nbg_desc_entry_t nn_op_data_table",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_entry_t tp_op_data_table",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_entry_t ICD",
          "comment": "Initialize Config Data",
          "child": ""
        },
        {
          "decl": "nbg_desc_entry_t ppu_instr",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_entry_t dyna_io",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_entry_t coeff_header",
          "comment": "coeff header Data",
          "child": ""
        },
        {
          "decl": "nbg_desc_entry_t coeff_data",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_entry_t gdma_op_data_table",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbg_desc_entry_t edma_op_data_table",
          "comment": "",
          "child": ""
        }
      ]
    },
    "nbg_desc_network_info_t": {
      "file": "nbg_fmt/inc/nbg_fmt_descriptor.h",
      "line": 225,
      "endLine": 238,
      "role": "网络名、输入输出数、层数、op数、VIP-SRAM/AXI-SRAM/memory pool 需求",
      "provenance": "NBG Format Parser",
      "raw": " 225: typedef struct _nbg_desc_network_info {\n 226:     vip_char_t name[NETWORK_NAME_SIZE];\n 227:     vip_uint32_t input_count;\n 228:     vip_uint32_t output_count;\n 229:     vip_uint32_t layer_count;\n 230:     vip_uint32_t abs_op_count;\n 231:     /* hw run instruction count, it maybe bigger than saved instruction command count, such as share command*/\n 232:     vip_uint32_t operation_count;\n 233:     vip_uint8_t core_count;\n 234:     /* the maximum  patch address width of bits used for this network. Used to select patch_table. */\n 235:     vip_uint32_t address_width;\n 236: \n 237:     nbg_desc_network_attribute_t attribute;\n 238: } nbg_desc_network_info_t;",
      "fields": [
        {
          "decl": "vip_char_t name[NETWORK_NAME_SIZE]",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t input_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t output_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t layer_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t abs_op_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t operation_count",
          "comment": "hw run instruction count, it maybe bigger than saved instruction command count, such as share command",
          "child": ""
        },
        {
          "decl": "vip_uint8_t core_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t address_width",
          "comment": "the maximum  patch address width of bits used for this network. Used to select patch_table.",
          "child": ""
        },
        {
          "decl": "nbg_desc_network_attribute_t attribute",
          "comment": "",
          "child": ""
        }
      ]
    },
    "nbg_desc_memory_info_t": {
      "file": "nbg_fmt/inc/nbg_fmt_descriptor.h",
      "line": 240,
      "endLine": 251,
      "role": "memory pool 与 AXI/VIP SRAM 基址及大小需求",
      "provenance": "NBG Format Parser",
      "raw": " 240: typedef struct _nbg_desc_memory_info {\n 241:     /* the size of memory pool used by the network */\n 242:     vip_size_t pool_size;\n 243:     /* the physical address for executable nbg load*/\n 244:     vip_address_t pool_physical;\n 245:     /* the size of axi-sram used by the network */\n 246:     vip_uint32_t axi_sram_size;\n 247:     /* the VA address for vip-sram */\n 248:     vip_address_t vip_sram_base;\n 249:     /* the size of vip-sram be used for core one by one. element is core count */\n 250:     vip_uint32_t* vip_sram_size;\n 251: } nbg_desc_memory_info_t;",
      "fields": [
        {
          "decl": "vip_size_t pool_size",
          "comment": "the size of memory pool used by the network",
          "child": ""
        },
        {
          "decl": "vip_address_t pool_physical",
          "comment": "the physical address for executable nbg load",
          "child": ""
        },
        {
          "decl": "vip_uint32_t axi_sram_size",
          "comment": "the size of axi-sram used by the network",
          "child": ""
        },
        {
          "decl": "vip_address_t vip_sram_base",
          "comment": "the VA address for vip-sram",
          "child": ""
        },
        {
          "decl": "vip_uint32_t* vip_sram_size",
          "comment": "the size of vip-sram be used for core one by one. element is core count",
          "child": ""
        }
      ]
    },
    "nbg_desc_operation_t": {
      "file": "nbg_fmt/inc/nbg_fmt_descriptor.h",
      "line": 140,
      "endLine": 168,
      "role": "单条 NPU/CPU Segment 操作条目（NN/TP/SH/SW/PPU 索引与依赖）",
      "provenance": "NBG Format Parser",
      "raw": " 140: typedef struct _nbg_desc_operation {\n 141:     vip_uint32_t type;\n 142:     /* index in its corresponding operation data table. */\n 143:     vip_uint32_t index;\n 144:     /* index in layer table */\n 145:     vip_uint32_t layer_index;\n 146:     /* change from 0x00020006 */\n 147:     /* States buffer index in state load or load state info,\n 148:        indicates the index of load state table if states_type is 0,\n 149:        indicates the index of load state information section if states_type is 1 */\n 150:     vip_uint32_t states_index:31;\n 151:     /* 0: load state table, 1: load state info */\n 152:     vip_uint32_t states_type:1;\n 153:     vip_uint32_t patch_index;\n 154:     vip_uint32_t patch_count;\n 155:     vip_uint32_t preempt:4;\n 156:     /* the absolute share ID of the op for share weight. since 0x0001001f version */\n 157:     vip_uint32_t abs_share_id:27;\n 158:     /* 1: indicate that the weight of this operation is in friend network if the friend network is not NULL.\n 159:        0: that the weight of this operation is in self network. */\n 160:     vip_uint32_t shared_wb:1;\n 161:     /* absolute operation index */\n 162:     vip_uint32_t abs_op_id;\n 163: \n 164:     /* the index of segment */\n 165:     vip_uint32_t seg_index;\n 166:     /* index of current operation in all operations */\n 167:     vip_uint32_t self_index;\n 168: } nbg_desc_operation_t;",
      "fields": [
        {
          "decl": "vip_uint32_t type",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t index",
          "comment": "index in its corresponding operation data table.",
          "child": ""
        },
        {
          "decl": "vip_uint32_t layer_index",
          "comment": "index in layer table",
          "child": ""
        },
        {
          "decl": "indicates the index of load state table if states_type is 0,",
          "comment": "change from 0x00020006 States buffer index in state load or load state info,",
          "child": ""
        },
        {
          "decl": "indicates the index of load state information section if states_type is 1 */",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t states_index:31",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t states_type:1",
          "comment": "0: load state table, 1: load state info",
          "child": ""
        },
        {
          "decl": "vip_uint32_t patch_index",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t patch_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t preempt:4",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t abs_share_id:27",
          "comment": "the absolute share ID of the op for share weight. since 0x0001001f version",
          "child": ""
        },
        {
          "decl": "0: that the weight of this operation is in self network. */",
          "comment": "1: indicate that the weight of this operation is in friend network if the friend network is not NULL.",
          "child": ""
        },
        {
          "decl": "vip_uint32_t shared_wb:1",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t abs_op_id",
          "comment": "absolute operation index",
          "child": ""
        },
        {
          "decl": "vip_uint32_t seg_index",
          "comment": "the index of segment",
          "child": ""
        },
        {
          "decl": "vip_uint32_t self_index",
          "comment": "index of current operation in all operations",
          "child": ""
        }
      ]
    },
    "nbg_desc_patch_t": {
      "file": "nbg_fmt/inc/nbg_fmt_descriptor.h",
      "line": 115,
      "endLine": 131,
      "role": "40VA/32VA 动态 IO 地址修补记录（command offset <-> dyna_io/input/output）",
      "provenance": "NBG Format Parser",
      "raw": " 115: typedef struct _nbg_desc_patch {\n 116:     nbg_desc_patch_base_t base;\n 117:     /**** read from nbg part ****/\n 118:     vip_uint32_t type;\n 119:     /* destination offset inside the state or command */\n 120:     vip_uint32_t dest_offset;\n 121:     /* nbg_source_type_e */\n 122:     vip_uint32_t source_type;\n 123:     vip_int32_t index;\n 124:     /* the offset of new address */\n 125:     vip_size_t src_offset;\n 126:     vip_uint32_t transformed;\n 127:     vip_uint32_t name;\n 128:     /* only for address >= 4G */\n 129:     vip_uint32_t dest_offset_h;\n 130:     vip_uint32_t mask_h;\n 131: } nbg_desc_patch_t;",
      "fields": [
        {
          "decl": "nbg_desc_patch_base_t base",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t type",
          "comment": "read from nbg part",
          "child": ""
        },
        {
          "decl": "vip_uint32_t dest_offset",
          "comment": "destination offset inside the state or command",
          "child": ""
        },
        {
          "decl": "vip_uint32_t source_type",
          "comment": "nbg_source_type_e",
          "child": ""
        },
        {
          "decl": "vip_int32_t index",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_size_t src_offset",
          "comment": "the offset of new address",
          "child": ""
        },
        {
          "decl": "vip_uint32_t transformed",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t name",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t dest_offset_h",
          "comment": "only for address >= 4G",
          "child": ""
        },
        {
          "decl": "vip_uint32_t mask_h",
          "comment": "",
          "child": ""
        }
      ]
    },
    "vip_buffer_t": {
      "file": "nbg_linker/inc/nbg_lk_buffer.h",
      "line": 65,
      "endLine": 70,
      "role": "用户态张量句柄（封装 mem_id、VA/PA、shape/quant 参数与 flush 状态）",
      "provenance": "Vivante NBG Linker",
      "raw": "  65: struct _vip_buffer {\n  66:     nbglk_object_t object;\n  67:     nbglk_buffer_create_flag_e buf_flag;\n  68:     nbglk_videomemory_t memory;\n  69:     vip_buffer_create_params_t param;\n  70: };",
      "fields": [
        {
          "decl": "nbglk_object_t object",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_buffer_create_flag_e buf_flag",
          "comment": "",
          "child": ""
        },
        {
          "decl": "nbglk_videomemory_t memory",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_buffer_create_params_t param",
          "comment": "",
          "child": ""
        }
      ]
    },
    "vip_group_t": {
      "file": "nbg_linker/inc/nbg_lk_group.h",
      "line": 29,
      "endLine": 51,
      "role": "Group 模式任务链（将多个 .nb 网络串联提交，节省用户<->内核往返）",
      "provenance": "Vivante NBG Linker",
      "raw": "  29: struct _vip_group {\n  30:     nbglk_group_item_t* tasks;\n  31:     vip_uint32_t max_task_num;\n  32:     vip_uint32_t add_task_num;\n  33:     vip_uint32_t run_task_num;\n  34: #if vpmdENABLE_MULTIPLE_TASK\n  35:     void* mutex;\n  36: #endif\n  37: \n  38:     /* belong to which context */\n  39:     nbglk_context context;\n  40:     /* which device runs on */\n  41:     nbglk_device_t* device;\n  42: \n  43:     vip_uint32_t core_index;\n  44:     viphal_file_t capture_file;\n  45:     vip_uint32_t task_id;\n  46:     vip_bool_e need_schedule;\n  47:     vip_uint32_t hal_capture;\n  48: \n  49:     vip_uint64_t cycle;\n  50:     vip_uint32_t max_vipsram_used;\n  51: };",
      "fields": [
        {
          "decl": "nbglk_group_item_t* tasks",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t max_task_num",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t add_task_num",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t run_task_num",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_MULTIPLE_TASK",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "void* mutex",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "nbglk_context context",
          "comment": "belong to which context",
          "child": ""
        },
        {
          "decl": "nbglk_device_t* device",
          "comment": "which device runs on",
          "child": ""
        },
        {
          "decl": "vip_uint32_t core_index",
          "comment": "",
          "child": ""
        },
        {
          "decl": "viphal_file_t capture_file",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t task_id",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_bool_e need_schedule",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t hal_capture",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint64_t cycle",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t max_vipsram_used",
          "comment": "",
          "child": ""
        }
      ]
    },
    "vipdrv_context_t": {
      "file": "vip_drv/src/vip_drv_context.h",
      "line": 180,
      "endLine": 257,
      "role": "内核驱动全局上下文（设备数组、MMU、vidmem 树、PM、taskmgr）",
      "provenance": "vipcore.ko Core",
      "raw": " 180: struct _vipdrv_context {\n 181:     volatile vip_int32_t initialize;\n 182:     vipdrv_hashmap_t process_id;\n 183: \n 184:     /* the real number of vip core */\n 185:     vip_uint32_t core_count;\n 186:     /* the logical vip device number */\n 187:     vip_uint32_t device_count;\n 188:     vipdrv_device_t* device;\n 189: \n 190: #if vpmdENABLE_SYS_MEMORY_HEAP\n 191:     /* the size of system heap memory */\n 192:     vip_uint32_t sys_heap_size;\n 193: #endif\n 194: #if vpmdENABLE_RESERVE_PHYSICAL\n 195:     vip_physical_t reserve_phy_base;\n 196:     vip_uint32_t reserve_phy_size;\n 197:     vip_virtual_t reserve_virtual;\n 198: #endif\n 199:     vip_uint32_t mem_prop_cnt;\n 200:     /* video memory heap property for mmu page table management */\n 201:     vipdrv_mem_property_t* mem_props;\n 202: #if vpmdENABLE_MMU\n 203:     vipdrv_hashmap_t mmu_hashmap;\n 204: #endif\n 205:     /* the size of vip-sram for per-core */\n 206:     vip_uint32_t vip_sram_size[vipdMP_NUM * vipdMAX_DEVICE_NUM];\n 207:     /* the remap address or VIP's virtual address of VIP SRAM */\n 208:     vip_virtual_t vip_sram_address;\n 209:     /* the size of axi sram for per-core */\n 210:     vip_uint32_t axi_sram_size[vipdMAX_DEVICE_NUM];\n 211: #if (vpmdENABLE_BW_PROFILING || vpmdENABLE_CNN_PROFILING)\n 212:     /* feature configuration from debugfs */\n 213:     vipdrv_feature_config_t func_config;\n 214: #endif\n 215:     /* MMU enabled: the VIP's virtual address of AXI-SRAM\n 216:        MMU disabled: the VIP's physical address of AXI-SRAM */\n 217:     vip_virtual_t axi_sram_address;\n 218:     /* the NPU physical address of AXI SRAM */\n 219:     vip_physical_t axi_sram_physical;\n 220: \n 221:     vip_uint32_t l2_sram_address;\n 222:     vip_uint32_t l2_sram_size;\n 223: \n 224: #if vpmdENABLE_L2_SCHEDULE\n 225:     vipdrv_mem_heap_t* l2_sram_heap;\n 226: #endif\n 227: #if vpmdENABLE_MULTIPLE_TASK\n 228:     /* mutex for initialize vip-drv */\n 229:     vipdrv_mutex initialize_mutex;\n 230: #endif\n 231:     vipdrv_database_t mem_database;\n 232: \n 233: #if vpmdENABLE_CAPTURE || (vpmdENABLE_HANG_DUMP > 1)\n 234:     vipdrv_video_memory_t register_dump_buffer;\n 235:     vip_uint32_t register_dump_count;\n 236: #endif\n 237:     vipdrv_database_t tskDesc_database;\n 238: #if vpmdTASK_QUEUE_USED\n 239:     vipdrv_hashmap_t tskTCB_hashmap;\n 240: #endif\n 241:     /* video memory allocator instance list */\n 242:     vipdrv_allocator_t* alloc_list_head;\n 243: #if vpmdENABLE_FLEXA_DMA_DUMP\n 244:     vip_uint32_t* flexa_dma_irq_queue;\n 245:     void* flexa_dma_thread_handle;\n 246:     volatile vip_bool_e flexa_dma_thread_running;\n 247:     vip_bool_e is_manual_exit;\n 248:     volatile vipdrv_flexa_dma_irq_t* volatile flexa_dma_irq;\n 249: #endif\n 250:     volatile void* subsys_reg_base;\n 251: #if vpmdENABLE_SUBSYSTEM\n 252: #if vpmdENABLE_MULTIPLE_TASK\n 253:     /* mutex for read/write subsys register */\n 254:     vipdrv_mutex subsys_reg_mutex;\n 255: #endif\n 256: #endif\n 257: };",
      "fields": [
        {
          "decl": "volatile vip_int32_t initialize",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vipdrv_hashmap_t process_id",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t core_count",
          "comment": "the real number of vip core",
          "child": ""
        },
        {
          "decl": "vip_uint32_t device_count",
          "comment": "the logical vip device number",
          "child": ""
        },
        {
          "decl": "vipdrv_device_t* device",
          "comment": "",
          "child": "vipdrv_device_t"
        },
        {
          "decl": "#if vpmdENABLE_SYS_MEMORY_HEAP",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vip_uint32_t sys_heap_size",
          "comment": "the size of system heap memory",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_RESERVE_PHYSICAL",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vip_physical_t reserve_phy_base",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t reserve_phy_size",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_virtual_t reserve_virtual",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vip_uint32_t mem_prop_cnt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vipdrv_mem_property_t* mem_props",
          "comment": "video memory heap property for mmu page table management",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_MMU",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_hashmap_t mmu_hashmap",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vip_uint32_t vip_sram_size[vipdMP_NUM * vipdMAX_DEVICE_NUM]",
          "comment": "the size of vip-sram for per-core",
          "child": ""
        },
        {
          "decl": "vip_virtual_t vip_sram_address",
          "comment": "the remap address or VIP's virtual address of VIP SRAM",
          "child": ""
        },
        {
          "decl": "vip_uint32_t axi_sram_size[vipdMAX_DEVICE_NUM]",
          "comment": "the size of axi sram for per-core",
          "child": ""
        },
        {
          "decl": "#if (vpmdENABLE_BW_PROFILING || vpmdENABLE_CNN_PROFILING)",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_feature_config_t func_config",
          "comment": "feature configuration from debugfs",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "MMU disabled: the VIP's physical address of AXI-SRAM */",
          "comment": "MMU enabled: the VIP's virtual address of AXI-SRAM",
          "child": ""
        },
        {
          "decl": "vip_virtual_t axi_sram_address",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_physical_t axi_sram_physical",
          "comment": "the NPU physical address of AXI SRAM",
          "child": ""
        },
        {
          "decl": "vip_uint32_t l2_sram_address",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t l2_sram_size",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_L2_SCHEDULE",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_mem_heap_t* l2_sram_heap",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_MULTIPLE_TASK",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_mutex initialize_mutex",
          "comment": "mutex for initialize vip-drv",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_database_t mem_database",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_CAPTURE || (vpmdENABLE_HANG_DUMP > 1)",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_video_memory_t register_dump_buffer",
          "comment": "",
          "child": "vipdrv_video_memory_t"
        },
        {
          "decl": "vip_uint32_t register_dump_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_database_t tskDesc_database",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#if vpmdTASK_QUEUE_USED",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_hashmap_t tskTCB_hashmap",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_allocator_t* alloc_list_head",
          "comment": "video memory allocator instance list",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_FLEXA_DMA_DUMP",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vip_uint32_t* flexa_dma_irq_queue",
          "comment": "",
          "child": ""
        },
        {
          "decl": "void* flexa_dma_thread_handle",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile vip_bool_e flexa_dma_thread_running",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_bool_e is_manual_exit",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile vipdrv_flexa_dma_irq_t* volatile flexa_dma_irq",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "volatile void* subsys_reg_base",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_SUBSYSTEM",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_MULTIPLE_TASK",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_mutex subsys_reg_mutex",
          "comment": "mutex for read/write subsys register",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        }
      ]
    },
    "vipdrv_device_t": {
      "file": "vip_drv/src/vip_drv_device.h",
      "line": 105,
      "endLine": 173,
      "role": "逻辑 VIP 设备（管理多核心硬件、worker 线程与任务队列）",
      "provenance": "vipcore.ko Core",
      "raw": " 105: struct _vipdrv_device {\n 106:     /* index of logical device in context */\n 107:     vip_uint32_t device_index;\n 108:     /* the number of VIP cored in this device */\n 109:     vip_uint32_t hardware_count;\n 110:     vipdrv_hardware_t* hardware;\n 111:     /* belong to which context */\n 112:     vipdrv_context_t* context;\n 113: \n 114:     vip_uint32_t chip_ver1;\n 115:     vip_uint32_t chip_ver2;\n 116:     vip_uint32_t chip_cid;\n 117:     vip_uint32_t chip_date;\n 118: \n 119:     vip_hardware_type_e hw_type;\n 120:     union {\n 121:         vip_hw_feature_db_t* vip_database;\n 122:         vipllm_hw_feature_db_t* vipllm_database;\n 123:     } feature_db;\n 124: \n 125:     /* init command in vip-drv */\n 126:     vipdrv_video_memory_t init_command;\n 127:     vip_uint32_t init_command_size;\n 128: #if vpmdTASK_QUEUE_USED\n 129:     vipdrv_queue_t tskTCB_queue;\n 130:     /* atomic object for reading TCB from tskTCB_queue thread is running */\n 131:     volatile vip_bool_e tskTCB_thread_running;\n 132:     /* a signal for sending to read TCB from tskTCB_queue thread */\n 133:     vipdrv_signal tskTCB_submit_signal;\n 134:     /* a signal for job cancellation the taskTCB */\n 135:     vipdrv_signal tskTCB_recover_signal;\n 136: \n 137:     /* thread handle object for reading tskTCB from tskTCB_queue and send task to next stage */\n 138:     void* submit_thread_handle;\n 139:     /* signal for destroy task submitting thread */\n 140:     vipdrv_signal submit_thread_exit_signal;\n 141: #if vpmdTASK_PARALLEL_ASYNC\n 142:     /* thread object. task waiting thread process handle */\n 143:     void* wait_thread_handle;\n 144:     /* signal for destroy task waiting thread */\n 145:     vipdrv_signal wait_thread_exit_signal;\n 146:     /* indicate how many thread not allow recover yet */\n 147:     vipdrv_atomic disable_recover;\n 148:     void* irq_queue;\n 149:     volatile vip_uint32_t* irq_value;\n 150: #endif\n 151: #else\n 152:     vipdrv_task_control_block_t tskTCB;\n 153: #endif\n 154: #if vpmdTASK_DISPATCH_DEBUG\n 155: #if vpmdTASK_PARALLEL_SYNC\n 156:     volatile vip_uint32_t read_queue_cnt;\n 157:     volatile vip_uint32_t send_notify_cnt;\n 158: #elif vpmdTASK_SERIAL_SYNC\n 159:     volatile vip_uint32_t read_queue_cnt;\n 160:     volatile vip_uint32_t submit_hw_cnt;\n 161:     volatile vip_uint32_t wait_hw_cnt;\n 162: #elif vpmdTASK_PARALLEL_ASYNC\n 163:     volatile vip_uint32_t read_queue_cnt;\n 164:     volatile vip_uint32_t recover_done_cnt;\n 165:     volatile vip_uint32_t submit_hw_cnt;\n 166: #endif\n 167: #endif\n 168: #if vpmdENABLE_MMU\n 169:     vipdrv_mem_property_t* mem_prop;\n 170: #endif\n 171:     /* A bitmap indicates that this device can share video memory with which devices */\n 172:     vip_uint64_t share_mem_device_vis;\n 173: };",
      "fields": [
        {
          "decl": "vip_uint32_t device_index",
          "comment": "index of logical device in context",
          "child": ""
        },
        {
          "decl": "vip_uint32_t hardware_count",
          "comment": "the number of VIP cored in this device",
          "child": ""
        },
        {
          "decl": "vipdrv_hardware_t* hardware",
          "comment": "",
          "child": "vipdrv_hardware_t"
        },
        {
          "decl": "vipdrv_context_t* context",
          "comment": "belong to which context",
          "child": "vipdrv_context_t"
        },
        {
          "decl": "vip_uint32_t chip_ver1",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t chip_ver2",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t chip_cid",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t chip_date",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_hardware_type_e hw_type",
          "comment": "",
          "child": ""
        },
        {
          "decl": "union {",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_hw_feature_db_t* vip_database",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vipllm_hw_feature_db_t* vipllm_database",
          "comment": "",
          "child": ""
        },
        {
          "decl": "} feature_db",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vipdrv_video_memory_t init_command",
          "comment": "init command in vip-drv",
          "child": "vipdrv_video_memory_t"
        },
        {
          "decl": "vip_uint32_t init_command_size",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#if vpmdTASK_QUEUE_USED",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_queue_t tskTCB_queue",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile vip_bool_e tskTCB_thread_running",
          "comment": "atomic object for reading TCB from tskTCB_queue thread is running",
          "child": ""
        },
        {
          "decl": "vipdrv_signal tskTCB_submit_signal",
          "comment": "a signal for sending to read TCB from tskTCB_queue thread",
          "child": ""
        },
        {
          "decl": "vipdrv_signal tskTCB_recover_signal",
          "comment": "a signal for job cancellation the taskTCB",
          "child": ""
        },
        {
          "decl": "void* submit_thread_handle",
          "comment": "thread handle object for reading tskTCB from tskTCB_queue and send task to next stage",
          "child": ""
        },
        {
          "decl": "vipdrv_signal submit_thread_exit_signal",
          "comment": "signal for destroy task submitting thread",
          "child": ""
        },
        {
          "decl": "#if vpmdTASK_PARALLEL_ASYNC",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "void* wait_thread_handle",
          "comment": "thread object. task waiting thread process handle",
          "child": ""
        },
        {
          "decl": "vipdrv_signal wait_thread_exit_signal",
          "comment": "signal for destroy task waiting thread",
          "child": ""
        },
        {
          "decl": "vipdrv_atomic disable_recover",
          "comment": "indicate how many thread not allow recover yet",
          "child": ""
        },
        {
          "decl": "void* irq_queue",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t* irq_value",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#else",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_task_control_block_t tskTCB",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdTASK_DISPATCH_DEBUG",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdTASK_PARALLEL_SYNC",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t read_queue_cnt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t send_notify_cnt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#elif vpmdTASK_SERIAL_SYNC",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t read_queue_cnt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t submit_hw_cnt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t wait_hw_cnt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#elif vpmdTASK_PARALLEL_ASYNC",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t read_queue_cnt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t recover_done_cnt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t submit_hw_cnt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_MMU",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_mem_property_t* mem_prop",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vip_uint64_t share_mem_device_vis",
          "comment": "A bitmap indicates that this device can share video memory with which devices",
          "child": ""
        }
      ]
    },
    "vipdrv_hardware_t": {
      "file": "vip_drv/src/vip_drv_hardware.h",
      "line": 156,
      "endLine": 239,
      "role": "物理 NPU Core 实例（reg_base、irq_queue、wait_link、PM/clock/idle 状态）",
      "provenance": "vipcore.ko Core",
      "raw": " 156: struct _vipdrv_hardware {\n 157:     /* the identiry number of hardware */\n 158:     vip_uint32_t core_id;\n 159:     /* the index of hardware belong to device */\n 160:     vip_uint32_t core_index;\n 161:     /* belong to which device */\n 162:     vipdrv_device_t* device;\n 163:     /* register base memory address */\n 164:     volatile void* reg_base;\n 165: \n 166: #if !vpmdENABLE_POLLING\n 167:     /* interrupt sync object */\n 168:     void* irq_queue;\n 169:     vipdrv_atomic* irq_count;\n 170: #endif\n 171:     /* interrupt flag */\n 172:     volatile vip_uint32_t* irq_value;\n 173:     volatile vip_uint32_t irq_local_value; /* set by driver */\n 174: #if vpmdENABLE_POWER_MANAGEMENT\n 175:     vipdrv_pm_t pwr_management;\n 176:     vip_uint8_t core_fscale_percent;\n 177:     /* flag device's clock can be suspend or not */\n 178:     vip_uint32_t disable_clock_suspend;\n 179: #if vpmdENABLE_CLOCK_SUSPEND\n 180:     /* flag the device's clock has suspend or not.\n 181:        true is suspended, false is not suspend */\n 182:     vip_bool_e clock_suspended;\n 183: #endif\n 184: #endif\n 185:     vipdrv_atomic idle; /* atomic */\n 186:     vip_uint32_t user_submit_count;\n 187:     vip_uint32_t hw_submit_count;\n 188: #if vpmdENABLE_MULTIPLE_TASK\n 189:     /* mutex for read/write register */\n 190:     vipdrv_mutex reg_mutex;\n 191: #if vpmdTASK_PARALLEL_SYNC\n 192:     /* thread object. task waiting thread process handle */\n 193:     void* wait_thread_handle;\n 194:     volatile vip_uint32_t tcb_index;\n 195:     vipdrv_signal core_thread_run_signal;\n 196:     vipdrv_signal core_thread_exit_signal;\n 197:     volatile vip_bool_e dispatch;\n 198: #elif vpmdTASK_PARALLEL_ASYNC\n 199:     vipdrv_video_memory_t wl_memory;\n 200:     vipdrv_wait_link_table_t wl_table[WL_TABLE_COUNT];\n 201:     volatile vip_uint32_t wl_start_index;\n 202:     volatile vip_uint32_t wl_end_index;\n 203: #endif\n 204: #endif\n 205: #if vpmdENABLE_MMU\n 206: #if vpmdTASK_PARALLEL_ASYNC\n 207:     vipdrv_mmu_cmd_t MMU_flush_table[WL_TABLE_COUNT];\n 208: #else\n 209:     vipdrv_mmu_cmd_t MMU_flush;\n 210:     vipdrv_mmu_cmd_t MMU_switch;\n 211: #endif\n 212:     volatile vip_bool_e flush_mmu;\n 213: #if vpmdMMU_SINGLE_PAGE\n 214:     /* Last shared page-table generation whose TLB flush was submitted. */\n 215:     volatile vip_uint32_t flushed_mmu_generation;\n 216: #endif\n 217: #endif\n 218: #if vpmdENABLE_RECOVERY\n 219:     volatile vip_int8_t recovery_times;\n 220: #endif\n 221:     vip_uint32_t* previous_task_id;\n 222:     vip_uint32_t* previous_subtask_index;\n 223:     vip_uint32_t pre_start_index;\n 224:     vip_uint32_t pre_end_index;\n 225:     /* did user space init-command or not */\n 226:     vip_bool_e init_done;\n 227: #if vpmdENABLE_MMU\n 228:     volatile vipdrv_mmu_id_t cur_mmu_id;\n 229: #endif\n 230: #if vpmdTASK_DISPATCH_DEBUG\n 231: #if vpmdTASK_PARALLEL_SYNC\n 232:     volatile vip_uint32_t get_notify_cnt;\n 233:     volatile vip_uint32_t submit_hw_cnt;\n 234:     volatile vip_uint32_t wait_hw_cnt;\n 235: #elif vpmdTASK_PARALLEL_ASYNC\n 236:     volatile vip_uint32_t wait_hw_cnt;\n 237: #endif\n 238: #endif\n 239: };",
      "fields": [
        {
          "decl": "vip_uint32_t core_id",
          "comment": "the identiry number of hardware",
          "child": ""
        },
        {
          "decl": "vip_uint32_t core_index",
          "comment": "the index of hardware belong to device",
          "child": ""
        },
        {
          "decl": "vipdrv_device_t* device",
          "comment": "belong to which device",
          "child": "vipdrv_device_t"
        },
        {
          "decl": "volatile void* reg_base",
          "comment": "register base memory address",
          "child": ""
        },
        {
          "decl": "#if !vpmdENABLE_POLLING",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "void* irq_queue",
          "comment": "interrupt sync object",
          "child": ""
        },
        {
          "decl": "vipdrv_atomic* irq_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t* irq_value",
          "comment": "interrupt flag",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t irq_local_value",
          "comment": "set by driver",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_POWER_MANAGEMENT",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_pm_t pwr_management",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint8_t core_fscale_percent",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t disable_clock_suspend",
          "comment": "flag device's clock can be suspend or not",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_CLOCK_SUSPEND",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "true is suspended, false is not suspend */",
          "comment": "flag the device's clock has suspend or not.",
          "child": ""
        },
        {
          "decl": "vip_bool_e clock_suspended",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_atomic idle",
          "comment": "atomic",
          "child": ""
        },
        {
          "decl": "vip_uint32_t user_submit_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t hw_submit_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_MULTIPLE_TASK",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_mutex reg_mutex",
          "comment": "mutex for read/write register",
          "child": ""
        },
        {
          "decl": "#if vpmdTASK_PARALLEL_SYNC",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "void* wait_thread_handle",
          "comment": "thread object. task waiting thread process handle",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t tcb_index",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vipdrv_signal core_thread_run_signal",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vipdrv_signal core_thread_exit_signal",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile vip_bool_e dispatch",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#elif vpmdTASK_PARALLEL_ASYNC",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_video_memory_t wl_memory",
          "comment": "",
          "child": "vipdrv_video_memory_t"
        },
        {
          "decl": "vipdrv_wait_link_table_t wl_table[WL_TABLE_COUNT]",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t wl_start_index",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t wl_end_index",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_MMU",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdTASK_PARALLEL_ASYNC",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_mmu_cmd_t MMU_flush_table[WL_TABLE_COUNT]",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#else",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_mmu_cmd_t MMU_flush",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vipdrv_mmu_cmd_t MMU_switch",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "volatile vip_bool_e flush_mmu",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#if vpmdMMU_SINGLE_PAGE",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t flushed_mmu_generation",
          "comment": "Last shared page-table generation whose TLB flush was submitted.",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_RECOVERY",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "volatile vip_int8_t recovery_times",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vip_uint32_t* previous_task_id",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t* previous_subtask_index",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t pre_start_index",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t pre_end_index",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_bool_e init_done",
          "comment": "did user space init-command or not",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_MMU",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "volatile vipdrv_mmu_id_t cur_mmu_id",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdTASK_DISPATCH_DEBUG",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdTASK_PARALLEL_SYNC",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t get_notify_cnt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t submit_hw_cnt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t wait_hw_cnt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#elif vpmdTASK_PARALLEL_ASYNC",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "volatile vip_uint32_t wait_hw_cnt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        }
      ]
    },
    "vipdrv_task_t": {
      "file": "vip_drv/src/task/vip_drv_task_common.h",
      "line": 109,
      "endLine": 119,
      "role": "提交到内核的一次硬件执行任务（cmdbuf mem_id、core 掩码、超时、wait 状态）",
      "provenance": "vipcore.ko Task",
      "raw": " 109: struct _vipdrv_task {\n 110:     vip_uint32_t task_id;\n 111:     vip_uint32_t subtask_index;\n 112:     vip_uint32_t subtask_count;\n 113:     /* this task runs on which device */\n 114:     vipdrv_device_t* device;\n 115:     /* the start core index of this device used to run task */\n 116:     vip_uint32_t core_index;\n 117:     /* the number of cores used by this task */\n 118:     vip_uint32_t core_cnt;\n 119: };",
      "fields": [
        {
          "decl": "vip_uint32_t task_id",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t subtask_index",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t subtask_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vipdrv_device_t* device",
          "comment": "this task runs on which device",
          "child": "vipdrv_device_t"
        },
        {
          "decl": "vip_uint32_t core_index",
          "comment": "the start core index of this device used to run task",
          "child": ""
        },
        {
          "decl": "vip_uint32_t core_cnt",
          "comment": "the number of cores used by this task",
          "child": ""
        }
      ]
    },
    "vipdrv_video_memory_t": {
      "file": "vip_drv/src/memory/vip_drv_video_memory.h",
      "line": 107,
      "endLine": 114,
      "role": "统一显存句柄（记录 allocator、PA 物理段表、40VA 虚拟映射、CPU 映射）",
      "provenance": "vipcore.ko Memory",
      "raw": " 107: struct _vipdrv_video_memory {\n 108:     vip_uint32_t mem_id;\n 109:     vip_address_t physical;\n 110:     /* the kernel space cpu logical address */\n 111:     void* logical;\n 112:     /* the size of this memory */\n 113:     vip_uint32_t size;\n 114: };",
      "fields": [
        {
          "decl": "vip_uint32_t mem_id",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_address_t physical",
          "comment": "",
          "child": ""
        },
        {
          "decl": "void* logical",
          "comment": "the kernel space cpu logical address",
          "child": ""
        },
        {
          "decl": "vip_uint32_t size",
          "comment": "the size of this memory",
          "child": ""
        }
      ]
    },
    "vipdrv_mmu_info_t": {
      "file": "vip_drv/src/memory/vip_drv_mmu.h",
      "line": 170,
      "endLine": 197,
      "role": "40-bit VA 页表管理结构（MTLB 1MB/16MB 目录、STLB 二级页表、bitmap）",
      "provenance": "vipcore.ko MMU",
      "raw": " 170: struct _vipdrv_mmu_info {\n 171:     /* the video memory of MTLB itself, for all MTLB */\n 172:     vipdrv_video_memory_t MTLB;\n 173:     /* the total count of MTLB */\n 174:     vip_uint32_t MTLB_cnt;\n 175:     /* array of MTLB information. each item indicate one MTLB */\n 176:     vipdrv_MTLB_info_t* MTLB_info;\n 177:     /* array of video memory ID. each item indicates one block of video memory,\n 178:        which is used for STLB itself */\n 179:     vip_uint32_t* STLB_memory;\n 180:     /* array of STLB information. each item indicate one block of memory,\n 181:        which indicate information of all STLB of one MTLB */\n 182:     void** STLB_info;\n 183: #if vpmdENABLE_MULTIPLE_TASK\n 184:     vipdrv_mutex mmu_mutex;\n 185: #endif\n 186: #if vpmdMMU_SINGLE_PAGE\n 187:     /*\n 188:      * Incremented after a page-table update is visible to the device.  A\n 189:      * generation value of zero is reserved for a core which has not flushed\n 190:      * its TLB yet.\n 191:      */\n 192:     vip_uint32_t page_generation;\n 193: #endif\n 194:     vipdrv_STLB_info_t free_list[VIPDRV_MMU_PAGE_MAX];\n 195:     vip_uint32_t mmu_index;\n 196:     vipdrv_mem_property_t* mem_prop;\n 197: };",
      "fields": [
        {
          "decl": "vipdrv_video_memory_t MTLB",
          "comment": "the video memory of MTLB itself, for all MTLB",
          "child": "vipdrv_video_memory_t"
        },
        {
          "decl": "vip_uint32_t MTLB_cnt",
          "comment": "the total count of MTLB",
          "child": ""
        },
        {
          "decl": "vipdrv_MTLB_info_t* MTLB_info",
          "comment": "array of MTLB information. each item indicate one MTLB",
          "child": ""
        },
        {
          "decl": "which is used for STLB itself */",
          "comment": "array of video memory ID. each item indicates one block of video memory,",
          "child": ""
        },
        {
          "decl": "vip_uint32_t* STLB_memory",
          "comment": "",
          "child": ""
        },
        {
          "decl": "which indicate information of all STLB of one MTLB */",
          "comment": "array of STLB information. each item indicate one block of memory,",
          "child": ""
        },
        {
          "decl": "void** STLB_info",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#if vpmdENABLE_MULTIPLE_TASK",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_mutex mmu_mutex",
          "comment": "",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "#if vpmdMMU_SINGLE_PAGE",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vip_uint32_t page_generation",
          "comment": "Incremented after a page-table update is visible to the device.  A generation value of zero is reserved for a core which has not flushed its TLB yet.",
          "child": ""
        },
        {
          "decl": "#endif",
          "comment": "预编译条件",
          "child": ""
        },
        {
          "decl": "vipdrv_STLB_info_t free_list[VIPDRV_MMU_PAGE_MAX]",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_uint32_t mmu_index",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vipdrv_mem_property_t* mem_prop",
          "comment": "",
          "child": ""
        }
      ]
    },
    "llm_engine_t": {
      "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/inc/vip_llm_init.h",
      "line": 215,
      "endLine": 292,
      "role": "AcuityLLM 底层执行引擎总控（多 Phase 管线、KV Cache、model_param、weight share）",
      "provenance": "AcuityLLM vip_llm",
      "raw": " 215: struct _llm_engine {\n 216:     /* LLM engine json file tree handle */\n 217:     cJSON* tree;\n 218:     /* the version of engine.json file */\n 219:     llm_float_t version;\n 220: \n 221:     llm_char_t* model_name;\n 222: \n 223:     llm_char_t* alm_file_path;\n 224:     llm_char_t* alm_ptr;\n 225:     llm_uint64_t total_model_size;\n 226: \n 227:     llm_debug_param_t debug_param;\n 228: \n 229:     llm_model_param_t model_param;\n 230: \n 231:     /* the eos(End Of Sequence) of decode loop */\n 232:     llm_uint32_t eos_count;\n 233:     llm_uint32_t* eos_id;\n 234: \n 235:     /*\n 236:      *    all_tokens       tokens = all_tokens + model_param.real_len\n 237:      *    |(alloc buffer)    |\n 238:      *    V                  V\n 239:      *    |------------------|-----------------------------------------------------------|\n 240:      *    | (prefill_token)  # (llm_decode_token)                                        |\n 241:      *    |------------------------------------------------------------------------------|\n 242:      *    |                  |                           |\n 243:      *    \\------------------/\\--------------------------/\\\n 244:      *             |                       |               \\\n 245:      *             V                       V                V\n 246:      *      model_param.real_len          token_cnt       [current generate token]\n 247:      *\n 248:      *  llm_prefill run done: model_param.current_iter=0, token_cnt=1\n 249:      *  llm_decode iter0 run done: model_param.current_iter=1, token_cnt=2\n 250:      *  llm_decode iter1 run done: model_param.current_iter=2, token_cnt=3\n 251:      *  ...\n 252:      *\n 253:      */\n 254:     /* final output token data */\n 255:     llm_int32_t* all_tokens;\n 256:     llm_int32_t* tokens;\n 257:     llm_uint32_t token_cnt;\n 258: \n 259:     /* tensor info in engine */\n 260:     llm_uint32_t tensor_count;\n 261:     llm_tensor_t* tensors;\n 262: \n 263:     llm_uint32_t phase_count;\n 264:     llm_vector<PhaseBase*> phases;\n 265: \n 266:     llm_vector<backend_tensor_t*> model_inputs;\n 267: \n 268:     engine_api_param_t engine_api_param;\n 269: \n 270:     /* llm_prefill output token and postprocess information */\n 271:     llm_token_postprocess_t llm_prefill_token_postprocess;\n 272: \n 273:     /* llm_decode output token and postprocess information */\n 274:     llm_token_postprocess_t llm_decode_token_postprocess;\n 275: \n 276:     /* set to 1 indicate that vip-network will be created in load engine stage */\n 277:     llm_uint32_t fast_load_mode : 1;\n 278:     /* set to 1 indicate that the engine is created from NBG files */\n 279:     llm_uint32_t create_from_nbg : 1;\n 280:     llm_uint32_t reserved : 30;\n 281: \n 282:     /* the total size of kv cache for this engine */\n 283:     llm_uint32_t kv_cache_size;\n 284:     /* the total size of kv cache for this engine */\n 285:     llm_ptr kv_cache_user_memory;\n 286: \n 287:     /* the number of valid lenth of decode phase preprocess. Used in OuteTTS model*/\n 288:     llm_uint32_t decode_valid_length;\n 289: \n 290:     /* the information required by lm_head and token_embedding shared */\n 291:     llm_lm_head_embedding_share_all_info_t* lm_head_embedding_share_all_info;\n 292: };",
      "fields": [
        {
          "decl": "cJSON* tree",
          "comment": "LLM engine json file tree handle",
          "child": ""
        },
        {
          "decl": "llm_float_t version",
          "comment": "the version of engine.json file",
          "child": ""
        },
        {
          "decl": "llm_char_t* model_name",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_char_t* alm_file_path",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_char_t* alm_ptr",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint64_t total_model_size",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_debug_param_t debug_param",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_model_param_t model_param",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint32_t eos_count",
          "comment": "the eos(End Of Sequence) of decode loop",
          "child": ""
        },
        {
          "decl": "llm_uint32_t* eos_id",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_int32_t* all_tokens",
          "comment": "all_tokens       tokens = all_tokens + model_param.real_len |(alloc buffer)    | V                  V |------------------|-----------------------------------------------------------| | (prefill_token)  # (llm_decode_token)                                        | |------------------------------------------------------------------------------| |                  |                           | \\------------------/\\--------------------------/\\ |                       |               \\ V                       V                V model_param.real_len          token_cnt       [current generate token] llm_prefill run done: model_param.current_iter=0, token_cnt=1 llm_decode iter0 run done: model_param.current_iter=1, token_cnt=2 llm_decode iter1 run done: model_param.current_iter=2, token_cnt=3 ... final output token data",
          "child": ""
        },
        {
          "decl": "llm_int32_t* tokens",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint32_t token_cnt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint32_t tensor_count",
          "comment": "tensor info in engine",
          "child": ""
        },
        {
          "decl": "llm_tensor_t* tensors",
          "comment": "",
          "child": "llm_tensor_t"
        },
        {
          "decl": "llm_uint32_t phase_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_vector<PhaseBase*> phases",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_vector<backend_tensor_t*> model_inputs",
          "comment": "",
          "child": ""
        },
        {
          "decl": "engine_api_param_t engine_api_param",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_token_postprocess_t llm_prefill_token_postprocess",
          "comment": "llm_prefill output token and postprocess information",
          "child": ""
        },
        {
          "decl": "llm_token_postprocess_t llm_decode_token_postprocess",
          "comment": "llm_decode output token and postprocess information",
          "child": ""
        },
        {
          "decl": "llm_uint32_t fast_load_mode : 1",
          "comment": "set to 1 indicate that vip-network will be created in load engine stage",
          "child": ""
        },
        {
          "decl": "llm_uint32_t create_from_nbg : 1",
          "comment": "set to 1 indicate that the engine is created from NBG files",
          "child": ""
        },
        {
          "decl": "llm_uint32_t reserved : 30",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint32_t kv_cache_size",
          "comment": "the total size of kv cache for this engine",
          "child": ""
        },
        {
          "decl": "llm_ptr kv_cache_user_memory",
          "comment": "the total size of kv cache for this engine",
          "child": ""
        },
        {
          "decl": "llm_uint32_t decode_valid_length",
          "comment": "the number of valid lenth of decode phase preprocess. Used in OuteTTS model",
          "child": ""
        },
        {
          "decl": "llm_lm_head_embedding_share_all_info_t* lm_head_embedding_share_all_info",
          "comment": "the information required by lm_head and token_embedding shared",
          "child": ""
        }
      ]
    },
    "llm_phase_info_t": {
      "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/inc/vip_llm_phase_info.h",
      "line": 103,
      "endLine": 153,
      "role": "单个执行阶段描述（Prefill/Decode/ViT/Whisper/SDXL，含 NBG 池与 ping-pong 槽）",
      "provenance": "AcuityLLM vip_llm",
      "raw": " 103: struct _llm_phase_info {\n 104:     _llm_phase_info()\n 105:         : llm(LLM_NULL),\n 106:           phase_type(LLM_PHASE_TYPE_NONE),\n 107:           phase_name(\"\"),\n 108:           input_size(LLM_NULL),\n 109:           iterations(1),\n 110:           current_iter(0),\n 111:           update_tensor_count(0),\n 112:           update_tensors(LLM_NULL),\n 113:           blocks_count(0),\n 114:           blocks(LLM_NULL),\n 115:           phase_rt_count(0),\n 116:           phase_rt(nullptr),\n 117:           current_rt_index(0),\n 118:           phase_status(LLM_PHASE_STATUS_NONE),\n 119:           total_time_infer(0),\n 120:           total_time(0){};\n 121:     _llm_phase_info(llm_engine llm, cJSON* cj_phase, llm_phase_type_e type);\n 122: \n 123:     ~_llm_phase_info();\n 124: \n 125:     llm_engine_t* llm;\n 126:     llm_phase_type_e phase_type;\n 127:     llm_string phase_name;\n 128: \n 129:     llm_uint32_t* input_size;\n 130: \n 131:     /* The numbers of times the phase need to run */\n 132:     llm_uint32_t iterations;\n 133:     llm_uint32_t current_iter;\n 134: \n 135:     /* update tensor is the input or output which should be update in this phase */\n 136:     llm_uint32_t update_tensor_count;\n 137:     llm_tensor_t** update_tensors;\n 138: \n 139:     llm_uint32_t blocks_count;\n 140:     llm_block_t* blocks;\n 141: \n 142:     llm_uint32_t phase_rt_count;\n 143:     llm_phase_runtime_t* phase_rt;\n 144:     /* the index of phase runtime */\n 145:     llm_uint32_t current_rt_index;\n 146: \n 147:     llm_phase_status_e phase_status;\n 148: \n 149:     /* the total time of npu inference used in the phase. Unit: millisecond */\n 150:     llm_float_t total_time_infer;\n 151:     /* the total time of this phase, inculed preprocess and postprocess. Unit: millisecond */\n 152:     llm_float_t total_time;\n 153: };",
      "fields": [
        {
          "decl": "_llm_phase_info()",
          "comment": "",
          "child": "llm_phase_info_t"
        },
        {
          "decl": ": llm(LLM_NULL),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "phase_type(LLM_PHASE_TYPE_NONE),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "phase_name(\"\"),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "input_size(LLM_NULL),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "iterations(1),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "current_iter(0),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "update_tensor_count(0),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "update_tensors(LLM_NULL),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "blocks_count(0),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "blocks(LLM_NULL),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "phase_rt_count(0),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "phase_rt(nullptr),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "current_rt_index(0),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "phase_status(LLM_PHASE_STATUS_NONE),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "total_time_infer(0),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "total_time(0){}",
          "comment": "",
          "child": ""
        },
        {
          "decl": "_llm_phase_info(llm_engine llm, cJSON* cj_phase, llm_phase_type_e type)",
          "comment": "",
          "child": "llm_phase_info_t"
        },
        {
          "decl": "~_llm_phase_info()",
          "comment": "",
          "child": "llm_phase_info_t"
        },
        {
          "decl": "llm_engine_t* llm",
          "comment": "",
          "child": "llm_engine_t"
        },
        {
          "decl": "llm_phase_type_e phase_type",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_string phase_name",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint32_t* input_size",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint32_t iterations",
          "comment": "The numbers of times the phase need to run",
          "child": ""
        },
        {
          "decl": "llm_uint32_t current_iter",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint32_t update_tensor_count",
          "comment": "update tensor is the input or output which should be update in this phase",
          "child": ""
        },
        {
          "decl": "llm_tensor_t** update_tensors",
          "comment": "",
          "child": "llm_tensor_t"
        },
        {
          "decl": "llm_uint32_t blocks_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_block_t* blocks",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint32_t phase_rt_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_phase_runtime_t* phase_rt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint32_t current_rt_index",
          "comment": "the index of phase runtime",
          "child": ""
        },
        {
          "decl": "llm_phase_status_e phase_status",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_float_t total_time_infer",
          "comment": "the total time of npu inference used in the phase. Unit: millisecond",
          "child": ""
        },
        {
          "decl": "llm_float_t total_time",
          "comment": "the total time of this phase, inculed preprocess and postprocess. Unit: millisecond",
          "child": ""
        }
      ]
    },
    "llm_network_t": {
      "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/inc/vip_llm_network.h",
      "line": 89,
      "endLine": 104,
      "role": "Phase 内网络集合（管理多 NBG 分片、IO buffers、mem_pool 与 coeff share）",
      "provenance": "AcuityLLM vip_llm",
      "raw": "  89: struct _llm_network {\n  90:     /* the index of this network in network table */\n  91:     llm_uint32_t index;\n  92: \n  93:     llm_nbg_t* nbg;\n  94: \n  95:     vip_network network;\n  96: \n  97:     /* VIP lite buffer objects. */\n  98:     vip_buffer* input_buffers;\n  99:     vip_buffer* output_buffers;\n 100:     llm_uint32_t* inputs_offset;\n 101:     llm_uint32_t* outputs_offset;\n 102: \n 103:     vip_video_memory_info_t memory_info;\n 104: };",
      "fields": [
        {
          "decl": "llm_uint32_t index",
          "comment": "the index of this network in network table",
          "child": ""
        },
        {
          "decl": "llm_nbg_t* nbg",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_network network",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_buffer* input_buffers",
          "comment": "VIP lite buffer objects.",
          "child": ""
        },
        {
          "decl": "vip_buffer* output_buffers",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint32_t* inputs_offset",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint32_t* outputs_offset",
          "comment": "",
          "child": ""
        },
        {
          "decl": "vip_video_memory_info_t memory_info",
          "comment": "",
          "child": ""
        }
      ]
    },
    "llm_tensor_t": {
      "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/inc/vip_llm_tensor.h",
      "line": 268,
      "endLine": 384,
      "role": "LLM 统一张量（持有 vip_buffer_t、VA/PA、量化参数、PA 动态扩展描述）",
      "provenance": "AcuityLLM vip_llm",
      "raw": " 268: struct _llm_tensor {\n 269:     _llm_tensor()\n 270:         : index(0),\n 271:           config_name(LLM_NULL),\n 272:           desc(),\n 273:           status(0),\n 274:           usage(0),\n 275:           buffer(LLM_NULL),\n 276:           map_logical(LLM_NULL),\n 277:           alloc_size(0),\n 278:           update_type(LLM_UPDATE_TYPE_NONE),\n 279:           update_type_str(),\n 280:           postprocess(),\n 281:           update_tensor(LLM_NULL),\n 282:           check_info(),\n 283:           kv_output(),\n 284:           kv_cache{},\n 285:           kv_expand_pa_tensors(LLM_NULL),\n 286:           view_offset(0),\n 287:           decode_tensor(0),\n 288:           reserved(0),\n 289:           tensor_param(){};\n 290:     ~_llm_tensor() {\n 291:         if (LLM_NULL != config_name) {\n 292:             llm_os_mem_free(config_name);\n 293:             config_name = LLM_NULL;\n 294:         }\n 295:         if (LLM_NULL != check_info.golden_name) {\n 296:             llm_os_mem_free(check_info.golden_name);\n 297:             check_info.golden_name = LLM_NULL;\n 298:         }\n 299:         if (LLM_NULL != kv_expand_pa_tensors) {\n 300:             if (!kv_expand_pa_tensors->kv_expand.empty()) {\n 301:                 for (llm_tensor_t*& tensor : kv_expand_pa_tensors->kv_expand) {\n 302:                     delete tensor;\n 303:                     tensor = LLM_NULL;\n 304:                 }\n 305:             }\n 306:             delete kv_expand_pa_tensors;\n 307:             kv_expand_pa_tensors = LLM_NULL;\n 308:         }\n 309:     };\n 310:     /* the index of tensor in config file */\n 311:     llm_uint32_t index;\n 312: \n 313:     /* tesnor name */\n 314:     llm_char_t* config_name;\n 315:     /* tensor descriptor read from engine json */\n 316:     llm_tensor_descriptor_t desc;\n 317: \n 318:     /* llm_tensor_status_e */\n 319:     llm_uint32_t status;\n 320: \n 321:     /* the usage of tensor */\n 322:     llm_int32_t usage;\n 323: \n 324:     /* video memory handle */\n 325:     vip_buffer buffer;\n 326:     /* the cpu logical address of video memory */\n 327:     llm_ptr map_logical;\n 328: \n 329:     /* the size of the tensor allocated video memory */\n 330:     llm_uint64_t alloc_size;\n 331: \n 332:     llm_update_type_e update_type;\n 333:     llm_string update_type_str;\n 334: \n 335:     /* postprocess parameters */\n 336:     Parameters postprocess;\n 337: \n 338:     /* big tensor, the llm_tensor should view from update_buffer */\n 339:     llm_tensor_t* update_tensor;\n 340: \n 341:     /* check tensor result information, used for debugging tensor */\n 342:     llm_tensor_check_info_t check_info;\n 343: \n 344:     /* buffer is view buffer from kv cache */\n 345:     vip_llm_kv_output_e kv_output;\n 346: \n 347:     /* buffer is kv cache */\n 348:     vip_llm_kv_cache_t kv_cache;\n 349: \n 350:     llm_kv_cache_expand_pa_tensor* kv_expand_pa_tensors;\n 351: \n 352:     /*\n 353:      * nbg patch saved the offset if the buffer is viewed\n 354:      *      base addr   patch->src_offset\n 355:      *      |           |\n 356:      *      V           V\n 357:      *      |-----------------------------------------------|\n 358:      *      |           |0101010|                           |\n 359:      *      |-----------------------------------------------|\n 360:      *\n 361:      * when run nbg, we could set the view buffer into other place.\n 362:      *\n 363:      *      base addr   patch->src_offset\n 364:      *      |           |\n 365:      *      V           V\n 366:      *      |-----------------------------------------------|\n 367:      *      |                           |0101010|           |\n 368:      *      |-----------------------------------------------|\n 369:      *      |                           |\n 370:      *      \\---------------------------/\n 371:      *                     |\n 372:      *                     V\n 373:      *                     view_offset\n 374:      *\n 375:      */\n 376:     llm_uint32_t view_offset;\n 377: \n 378:     /* if the decode_tensor value is 1 indicate that the tensor is used in decode phase */\n 379:     llm_uint32_t decode_tensor : 1;\n 380:     llm_uint32_t reserved : 31;\n 381: \n 382:     /* parameter of tensor in engine.json */\n 383:     Parameters tensor_param;\n 384: };",
      "fields": [
        {
          "decl": "_llm_tensor()",
          "comment": "",
          "child": "llm_tensor_t"
        },
        {
          "decl": ": index(0),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "config_name(LLM_NULL),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "desc(),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "status(0),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "usage(0),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "buffer(LLM_NULL),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "map_logical(LLM_NULL),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "alloc_size(0),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "update_type(LLM_UPDATE_TYPE_NONE),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "update_type_str(),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "postprocess(),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "update_tensor(LLM_NULL),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "check_info(),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "kv_output(),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "kv_cache{},",
          "comment": "",
          "child": ""
        },
        {
          "decl": "kv_expand_pa_tensors(LLM_NULL),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "view_offset(0),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "decode_tensor(0),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "reserved(0),",
          "comment": "",
          "child": ""
        },
        {
          "decl": "tensor_param(){}",
          "comment": "",
          "child": ""
        },
        {
          "decl": "~_llm_tensor() {",
          "comment": "",
          "child": "llm_tensor_t"
        },
        {
          "decl": "if (LLM_NULL != config_name) {",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_os_mem_free(config_name)",
          "comment": "",
          "child": ""
        },
        {
          "decl": "config_name = LLM_NULL",
          "comment": "",
          "child": ""
        },
        {
          "decl": "}",
          "comment": "",
          "child": ""
        },
        {
          "decl": "if (LLM_NULL != check_info.golden_name) {",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_os_mem_free(check_info.golden_name)",
          "comment": "",
          "child": ""
        },
        {
          "decl": "check_info.golden_name = LLM_NULL",
          "comment": "",
          "child": ""
        },
        {
          "decl": "}",
          "comment": "",
          "child": ""
        },
        {
          "decl": "if (LLM_NULL != kv_expand_pa_tensors) {",
          "comment": "",
          "child": ""
        },
        {
          "decl": "if (!kv_expand_pa_tensors->kv_expand.empty()) {",
          "comment": "",
          "child": ""
        },
        {
          "decl": "for (llm_tensor_t*& tensor : kv_expand_pa_tensors->kv_expand) {",
          "comment": "",
          "child": "llm_tensor_t"
        },
        {
          "decl": "delete tensor",
          "comment": "",
          "child": ""
        },
        {
          "decl": "tensor = LLM_NULL",
          "comment": "",
          "child": ""
        },
        {
          "decl": "}",
          "comment": "",
          "child": ""
        },
        {
          "decl": "}",
          "comment": "",
          "child": ""
        },
        {
          "decl": "delete kv_expand_pa_tensors",
          "comment": "",
          "child": ""
        },
        {
          "decl": "kv_expand_pa_tensors = LLM_NULL",
          "comment": "",
          "child": ""
        },
        {
          "decl": "}",
          "comment": "",
          "child": ""
        },
        {
          "decl": "}",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint32_t index",
          "comment": "the index of tensor in config file",
          "child": ""
        },
        {
          "decl": "llm_char_t* config_name",
          "comment": "tesnor name",
          "child": ""
        },
        {
          "decl": "llm_tensor_descriptor_t desc",
          "comment": "tensor descriptor read from engine json",
          "child": ""
        },
        {
          "decl": "llm_uint32_t status",
          "comment": "llm_tensor_status_e",
          "child": ""
        },
        {
          "decl": "llm_int32_t usage",
          "comment": "the usage of tensor",
          "child": ""
        },
        {
          "decl": "vip_buffer buffer",
          "comment": "video memory handle",
          "child": ""
        },
        {
          "decl": "llm_ptr map_logical",
          "comment": "the cpu logical address of video memory",
          "child": ""
        },
        {
          "decl": "llm_uint64_t alloc_size",
          "comment": "the size of the tensor allocated video memory",
          "child": ""
        },
        {
          "decl": "llm_update_type_e update_type",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_string update_type_str",
          "comment": "",
          "child": ""
        },
        {
          "decl": "Parameters postprocess",
          "comment": "postprocess parameters",
          "child": ""
        },
        {
          "decl": "llm_tensor_t* update_tensor",
          "comment": "big tensor, the llm_tensor should view from update_buffer",
          "child": "llm_tensor_t"
        },
        {
          "decl": "llm_tensor_check_info_t check_info",
          "comment": "check tensor result information, used for debugging tensor",
          "child": ""
        },
        {
          "decl": "vip_llm_kv_output_e kv_output",
          "comment": "buffer is view buffer from kv cache",
          "child": ""
        },
        {
          "decl": "vip_llm_kv_cache_t kv_cache",
          "comment": "buffer is kv cache",
          "child": "vip_llm_kv_cache_t"
        },
        {
          "decl": "llm_kv_cache_expand_pa_tensor* kv_expand_pa_tensors",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint32_t view_offset",
          "comment": "nbg patch saved the offset if the buffer is viewed base addr   patch->src_offset |           | V           V |-----------------------------------------------| |           |0101010|                           | |-----------------------------------------------| when run nbg, we could set the view buffer into other place. base addr   patch->src_offset |           | V           V |-----------------------------------------------| |                           |0101010|           | |-----------------------------------------------| |                           | \\--------------------------- | V view_offset",
          "child": ""
        },
        {
          "decl": "llm_uint32_t decode_tensor : 1",
          "comment": "if the decode_tensor value is 1 indicate that the tensor is used in decode phase",
          "child": ""
        },
        {
          "decl": "llm_uint32_t reserved : 31",
          "comment": "",
          "child": ""
        },
        {
          "decl": "Parameters tensor_param",
          "comment": "parameter of tensor in engine.json",
          "child": ""
        }
      ]
    },
    "vip_llm_kv_cache_t": {
      "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/inc/vip_llm_tensor.h",
      "line": 152,
      "endLine": 184,
      "role": "动态 PA KV-Cache 偏移动态积累描述（(real_len + tokens_len) * increase）",
      "provenance": "AcuityLLM vip_llm",
      "raw": " 152: typedef struct _vip_llm_kv_cache {\n 153:     /*\n 154:      *                kv cache buffer\n 155:      *          |-------------------|-----------------------------------\n 156:      *          |                   |   \\                               \\\n 157:      *          |                   |   |-->first prefill real len      |\n 158:      *          |                   |   /                               |\n 159:      *          |-------------------|                                   |\n 160:      *          |                   |   \\                               |\n 161:      *          |                   |   |-->first decode tokens len     |\n 162:      *          |                   |   /                               |\n 163:      *          |-------------------|                                   |--->base_offset\n 164:      *          |                   |   \\                               |\n 165:      *          |                   |   |-->secode prefill real len     |\n 166:      *          |-------------------|   /                               |\n 167:      *          |                   |   \\                               |\n 168:      *          |                   |   |                               |\n 169:      *          |                   |   |-->secode decode tokens len    |\n 170:      *          |                   |   /                               /\n 171:      *          |-------------------|-----------------------------------\n 172:      *          |                   |   \\\n 173:      *          |                   |   |\n 174:      *          |                   |   |-->current prefill real len\n 175:      *          |-------------------|   /\n 176:      *          |                   |\n 177:      *          |                   |\n 178:      *          |-------------------|\n 179:      *\n 180:      */\n 181:     llm_uint32_t base_offset;\n 182:     /* kv_cache_len = real len + tokens len */\n 183:     llm_uint32_t increase; /* (real len + tokens len) * increase = base_offset, just to get quick result */\n 184: } vip_llm_kv_cache_t;",
      "fields": [
        {
          "decl": "llm_uint32_t base_offset",
          "comment": "kv cache buffer |-------------------|----------------------------------- |                   |   \\                               \\ |                   |   |-->first prefill real len      | |                   |   /                               | |-------------------|                                   | |                   |   \\                               | |                   |   |-->first decode tokens len     | |                   |   /                               | |-------------------|                                   |--->base_offset |                   |   \\                               | |                   |   |-->secode prefill real len     | |-------------------|   /                               | |                   |   \\                               | |                   |   |                               | |                   |   |-->secode decode tokens len    | |                   | |-------------------|----------------------------------- |                   |   \\ |                   |   | |                   |   |-->current prefill real len |-------------------| |                   | |                   | |-------------------|",
          "child": ""
        },
        {
          "decl": "llm_uint32_t increase",
          "comment": "kv_cache_len = real len + tokens len (real len + tokens len) * increase = base_offset, just to get quick result",
          "child": ""
        }
      ]
    },
    "vip_llm_kv_output_t": {
      "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/inc/vip_llm_tensor.h",
      "line": 186,
      "endLine": 222,
      "role": "KV Output 轴向 stride_in_bit 与 sliding-window 回环定位元数据",
      "provenance": "AcuityLLM vip_llm",
      "raw": " 186: typedef struct _vip_llm_kv_output {\n 187:     /*\n 188:      * value in bits, and it it the origin buffer stride.\n 189:      * should use origin buffer dims to calculate it.\n 190:      */\n 191:     llm_uint32_t stride_in_bit[8];\n 192: \n 193:     llm_kv_output_axis_e axis; /* increase axis direction */\n 194:     /*\n 195:      * nbg patch saved the offset if the buffer is viewed\n 196:      *      base addr   patch->src_offset\n 197:      *      |           |\n 198:      *      V           V\n 199:      *      |-----------------------------------------------|\n 200:      *      |           |0101010|                           |\n 201:      *      |-----------------------------------------------|\n 202:      *\n 203:      * when run nbg, we could set the view buffer into other place.\n 204:      * the true address of it is: base_addr + patch->src_offset + io_patch->base_offset\n 205:      *\n 206:      *      base addr   patch->src_offset\n 207:      *      |           |\n 208:      *      V           V\n 209:      *      |-----------------------------------------------|\n 210:      *      |                           |0101010|           |\n 211:      *      |-----------------------------------------------|\n 212:      *                  |               |\n 213:      *                  \\---------------/\n 214:      *                          |\n 215:      *                          V\n 216:      *                      base_offset\n 217:      *\n 218:      */\n 219:     llm_uint32_t base_offset;\n 220:     llm_uint32_t src_offset;\n 221:     llm_uint32_t increase; /* bytes update every loop */\n 222: } vip_llm_kv_output_e;",
      "fields": [
        {
          "decl": "llm_uint32_t stride_in_bit[8]",
          "comment": "value in bits, and it it the origin buffer stride. should use origin buffer dims to calculate it.",
          "child": ""
        },
        {
          "decl": "llm_kv_output_axis_e axis",
          "comment": "increase axis direction",
          "child": ""
        },
        {
          "decl": "llm_uint32_t base_offset",
          "comment": "nbg patch saved the offset if the buffer is viewed base addr   patch->src_offset |           | V           V |-----------------------------------------------| |           |0101010|                           | |-----------------------------------------------| when run nbg, we could set the view buffer into other place. the true address of it is: base_addr + patch->src_offset + io_patch->base_offset base addr   patch->src_offset |           | V           V |-----------------------------------------------| |                           |0101010|           | |-----------------------------------------------| |               | \\--------------- | V base_offset",
          "child": ""
        },
        {
          "decl": "llm_uint32_t src_offset",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint32_t increase",
          "comment": "bytes update every loop",
          "child": ""
        }
      ]
    },
    "llm_task_t": {
      "file": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/inc/vip_llm_task.h",
      "line": 19,
      "endLine": 31,
      "role": "封装 vip_llm_create_task_t，用于在 NBG Linker 上下文中编排多网络任务",
      "provenance": "AcuityLLM vip_llm",
      "raw": "  19: struct _llm_task {\n  20:     /* viplite driver llm-task */\n  21:     vip_llm_task task;\n  22: \n  23:     /* measure the inference time in acuity-llm, unit:ms*/\n  24:     llm_float_t inference_time;\n  25: \n  26:     llm_phase_runtime_t* phase_rt;\n  27: \n  28:     llm_uint32_t nbg_count;\n  29:     llm_nbg_t* nbg_head;\n  30:     llm_nbg_t* nbg_pre;\n  31: };",
      "fields": [
        {
          "decl": "vip_llm_task task",
          "comment": "viplite driver llm-task",
          "child": ""
        },
        {
          "decl": "llm_float_t inference_time",
          "comment": "measure the inference time in acuity-llm, unit:ms",
          "child": ""
        },
        {
          "decl": "llm_phase_runtime_t* phase_rt",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_uint32_t nbg_count",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_nbg_t* nbg_head",
          "comment": "",
          "child": ""
        },
        {
          "decl": "llm_nbg_t* nbg_pre",
          "comment": "",
          "child": ""
        }
      ]
    }
  },
  "snippets": {
    "mk_top": {
      "loc": "viplite-9200o.mk:37-64",
      "code": "  37: \tDEBUG=0 \\\n  38: \tAUTO_CORRECT_CONFLICTS=1 \\\n  39: \tSDK_DIR=$(@D)/build/sdk \\\n  40: \tVIPLITE_ROOT=$(@D) \\\n  41: \tVENDOR_NAME=tps \\\n  42: \tENABLE_40BITVA=1\\\n  43: \tENABLE_LLM=1\\\n  44: \tAcuityLLM_Runtime_DIR=$(AcuityLLM_Runtime_DIR) \\\n  45: \n  46: ifeq ($(BR2_BUILDROOT),y)\n  47: VIPLITE_9200O_MAKE_OPTS += \\\n  48: \tTA_LOG_STAGING_DIR=$(STAGING_DIR) \\\n  49:     CROSS_COMPILE=$(TARGET_CROSS)\n  50: else\n  51: VIPLITE_9200O_MAKE_OPTS += \\\n  52: \tTA_LOG_STAGING_DIR=$(STAGING_DIR) \\\n  53:     CROSS_COMPILE=$(BR2_CUSTOM_TOOLCHAIN_COMPILER)\n  54: endif\n  55: \n  56: VIPLITE_9200O_TEST_MAKE_OPTS += \\\n  57: \tTA_LOG_STAGING_DIR=$(STAGING_DIR) \\\n  58: \tSHOW_TOP5=1 \\\n  59: \tSAVE_OUTPUT_TXT_FILE=1 \\\n  60: \tVIPLITE_DRV_ROOT=$(@D) \\\n  61: \tVIPLITE_ROOT=$(@D) \\\n  62: \tOUT_DIR=$(@D)/vpm_run/out \\\n  63: \tCROSS_COMPILE=$(TARGET_CROSS) \\\n  64: \tCPU_TYPE=c920 \\"
    },
    "mk_kbuild": {
      "loc": "vip_drv/src/Kbuild:57-84",
      "code": "  57: \n  58: #vendor\n  59: EXTRA_CFLAGS += -I$(VIPLITE_ROOT)/vip_drv/src/os/linux/vendor/$(VENDOR_NAME)\n  60: ifeq ($(SOC_CONFIG), )\n  61: OBJS += os/linux/vendor/$(VENDOR_NAME)/vip_drv_device_platform.o\n  62: else\n  63: OBJS += os/linux/vendor/$(VENDOR_NAME)/vip_drv_device_platform_$(SOC_CONFIG).o\n  64: endif\n  65: \n  66: #Include vendor config if exists.\n  67: -include $(VIPLITE_ROOT)/vip_drv/src/os/linux/vendor/$(VENDOR_NAME)/vendor.mk\n  68: \n  69: #NOTE:\n  70: #please configure CONFIG_DEBUG_INFO is not set if want to build vipcore.ko release version.\n  71: \n  72: \n  73: .PHONY: all clean install\n  74: \n  75: # Define targets.\n  76: all:\n  77: \t@$(MAKE) V=$(V) ARCH=$(ARCH_TYPE) -C $(KERNEL_DIR) M=`pwd` modules\n  78: \n  79: clean:\n  80: \t@rm -rf $(OBJS)\n  81: \t@rm -rf modules.order Module.symvers .tmp_versions $(MODULE_NAME).mod.o $(MODULE_NAME).mod.c $(MODULE_NAME).ko $(MODULE_NAME).o\n  82: \t@find $(VIPLITE_ROOT) -name \"*.o\" | xargs rm -f\n  83: \t@find $(VIPLITE_ROOT) -name \"*.d\" | xargs rm -f\n  84: \t@find $(VIPLITE_ROOT) -name \"*.mod\" | xargs rm -f"
    },
    "mk_linker": {
      "loc": "nbg_linker/makefile.linux:23-48",
      "code": "  23: ifeq ($(STATIC_LINK_BUILD), 1)\n  24:   STATIC            := 1\n  25:   TARGET_MODULE     := $(OBJ_DIR)/libNBGlinker.a\n  26: else\n  27:   DYNAMIC           := 1\n  28:   TARGET_MODULE     := $(OBJ_DIR)/libNBGlinker.so\n  29:   TARGET_SONAME     := libNBGlinker.so\n  30: endif\n  31: \n  32: ################################################################################\n  33: # Installation directory\n  34: \n  35: INSTALL_DIR         := $(SDK_DIR)/drivers\n  36: \n  37: ################################################################################\n  38: # Supply additional include directories.\n  39: \n  40: INCLUDE := -I$(VIPLITE_ROOT)/common/        \\\n  41:            -I$(VIPLITE_ROOT)/vip_drv/inc    \\\n  42:            -I$(VIPLITE_ROOT)/vip_hal/inc    \\\n  43:            -I$(VIPLITE_ROOT)/vip_hal/src/os/linux \\\n  44:            -I$(VIPLITE_ROOT)/nbg_fmt/inc    \\\n  45:            -I$(VIPLITE_ROOT)/nbg_linker/inc \\\n  46:            -I$(VIPLITE_ROOT)/include/       \\\n  47:            -I$(VIPLITE_ROOT)/include/nbg_linker/\n  48: "
    },
    "mk_acuity": {
      "loc": "AcuityLLM_Runtime/CMakeLists.txt:14-43",
      "code": "  14: endif()\n  15: \n  16: project(acuityllm_rt LANGUAGES C CXX)\n  17: #set_property(GLOBAL PROPERTY GLOBAL_DEPENDS_DEBUG_MODE 1)\n  18: \n  19: set(CMAKE_CXX_STANDARD 17)\n  20: set(CMAKE_CXX_STANDARD_REQUIRED ON)\n  21: \n  22: option(ACUITYLLM_BUILD_SHARED_LIBS \"Build shared libraries\" ON)\n  23: option(ACUITYLLM_BUILD_TESTS \"Build tests\" OFF)\n  24: option(ACUITYLLM_BUILD_TOOLS \"Build tools\" ON)\n  25: option(ACUITYLLM_BUILD_EXAMPLES \"Build examples\" ON)\n  26: option(ACUITYLLM_BUILD_BUILTIN_BACKENDS \"Enable builtin backends\" ON)\n  27: option(ACUITYLLM_BUILD_ICU \"build icu\" ON)\n  28: option(REPO_FETCH_GITHUB \"Fetch repocitory from github\" OFF)\n  29: \n  30: add_compile_options(-Wall)\n  31: set(CMAKE_EXE_LINKER_FLAGS \"${CMAKE_EXE_LINKER_FLAGS} -Wl,-unresolved-symbols=ignore-in-shared-libs\")\n  32: \n  33: set(INCLUDE_DIRECTORIES\n  34:     PRIVATE\n  35:     cJSON\n  36:     ${CMAKE_CURRENT_SOURCE_DIR}/include\n  37:     ${CMAKE_CURRENT_SOURCE_DIR}/src\n  38:     ${CMAKE_CURRENT_SOURCE_DIR}/tokenizer\n  39:     ${CMAKE_CURRENT_SOURCE_DIR}/third_party\n  40:     ${CMAKE_CURRENT_SOURCE_DIR}/third_party/eigen\n  41:     ${CMAKE_CURRENT_SOURCE_DIR}/processor/feature_extractor\n  42:     ${CMAKE_CURRENT_SOURCE_DIR}/common\n  43:     )"
    },
    "ta_entry": {
      "loc": "src/ta-runtime-api.c:301-327",
      "code": " 301: \n 302: taco_status_t ta_runtime_load_model_at_ddr(ta_runtime_context *context, void *model, const uint64_t model_size, uint32_t core_index)\n 303: {\n 304:     CHECK_INIT_STATUS();\n 305:     if (context == NULL || model == NULL || model_size == 0) {\n 306:         taco_error(\"Invalid context, model pointer or model size\");\n 307:         return NNRT_ILLEGAL_ARGUMENTS;\n 308:     }\n 309:     *context = 0;\n 310: \n 311:     taco_status_t status = NNRT_SUCCESS;\n 312: \n 313:     ta_runtime_context_t *ctx = (ta_runtime_context_t *)malloc(sizeof(ta_runtime_context_t));\n 314:     if (ctx == NULL) {\n 315:         taco_error(\"Invalid context\");\n 316:         return NNRT_NOMEM;\n 317:     }\n 318:     memset(ctx, 0, sizeof(ta_runtime_context_t));\n 319: \n 320:     vip_create_network_param_t net_param = {0};\n 321:     net_param.prop = VIP_NET_CREATE_PROP_FROM_NBG;\n 322:     net_param.nbg.type = VIP_NET_CREATE_NBG_FROM_MEMORY;\n 323:     net_param.nbg.memory.nbg_memory = model;\n 324:     net_param.nbg.memory.nbg_size = model_size;\n 325:     status = vip_create_network(&net_param, sizeof(net_param), &ctx->network);\n 326:     if(status != 0)\n 327:     {"
    },
    "mh_entry": {
      "loc": "src/hal/ea65xx_runtime.cpp:52-76",
      "code": "  52: \n  53: bool EA65xxRuntime::loadModel(const std::string& model_path) {\n  54:     release();\n  55: \n  56:     if (ta_runtime_init() != NNRT_SUCCESS)\n  57:         return false;\n  58: \n  59:     if (ta_runtime_load_model_from_file(&ctx_, model_path.c_str(), 0) != NNRT_SUCCESS) {\n  60:         ta_runtime_deinit();\n  61:         return false;\n  62:     }\n  63: \n  64:     taconn_input_output_num_t io_num;\n  65:     ta_runtime_query(&ctx_, TACONN_QUERY_IN_OUT_NUM, &io_num);\n  66:     n_input_ = io_num.input_num;\n  67:     n_output_ = io_num.output_num;\n  68: \n  69:     in_attrs_.resize(n_input_);\n  70:     for (uint32_t i = 0; i < n_input_; ++i) {\n  71:         in_attrs_[i].index = i;\n  72:         ta_runtime_query(&ctx_, TACONN_QUERY_INPUT_ATTR, &in_attrs_[i]);\n  73:     }\n  74: \n  75:     out_attrs_.resize(n_output_);\n  76:     for (uint32_t i = 0; i < n_output_; ++i) {"
    },
    "vpm_run": {
      "loc": "vpm_run/vpm_run.c:2989-3016",
      "code": "2989: int main(int argc, char* argv[])\n2990: {\n2991:     vip_status_e status = VIP_SUCCESS;\n2992:     vip_char_t* file_name = VIP_NULL;\n2993:     vip_int32_t task_count = 0;\n2994:     vip_int32_t i = 0, k = 0;\n2995:     vip_uint32_t loop_count = 1;\n2996:     vip_uint32_t count = 0;\n2997:     vip_int32_t ret = 0;\n2998:     vip_uint32_t version = 0;\n2999:     vip_uint32_t device_index = 0;\n3000:     vip_uint32_t core_index = -1;\n3001:     vpm_network_task_t* tasks = VIP_NULL;\n3002:     vip_uint32_t time_out = 0;\n3003:     vip_uint32_t hardware_bypass = 0;\n3004:     vip_bool_e enable_npd = vip_false_e;\n3005:     vip_bool_e preload_vipsram = vip_false_e;\n3006:     vip_uint8_t disable_sbp = 0;\n3007:     vip_uint8_t stall_fe = 0;\n3008:     vip_uint8_t quick_reset = 0;\n3009:     vip_uint8_t checksum_level = 0;\n3010:     vip_uint8_t cnnprofile_level = 0;\n3011:     vip_uint8_t hal_capture = 0;\n3012:     vip_uint8_t hang_capture = 1;\n3013:     vip_uint8_t dump_nbg = 0;\n3014:     vip_uint32_t bypass_hw = 0;\n3015:     vip_uint8_t nbg_source = 2;\n3016:     vip_char_t* exe_nbg_name = VIP_NULL;"
    },
    "nbg_parse": {
      "loc": "nbg_fmt/nbg_fmt_v2.c:323-350",
      "code": " 323: vip_status_e nbg_fmt_read_header(nbg_fmt_reader_t* reader, nbg_header_t* nbg_header)\n 324: {\n 325:     vip_status_e status = VIP_SUCCESS;\n 326: \n 327:     vipOnError(nbg_fmt_read_format_header(reader, nbg_header));\n 328:     vipOnError(nbg_fmt_read_sub_header(reader, nbg_header));\n 329:     vipOnError(nbg_fmt_read_section_header(reader, nbg_header));\n 330: \n 331: #if (vpmdENABLE_DEBUG_LOG > 2)\n 332:     nbg_show_header(nbg_header);\n 333: #endif\n 334: \n 335: onError:\n 336:     return status;\n 337: }\n 338: \n 339: static vip_uint64_t nbg_fmt_get_non_video_sd_max_size(nbg_header_t* nbg_header)\n 340: {\n 341:     vip_uint32_t non_video_sd_count = 0;\n 342:     vip_uint32_t i = 0;\n 343:     vip_uint32_t j = 0;\n 344:     nbg_sub_header_t* sub_header = VIP_NULL;\n 345:     vip_uint64_t max_size = 0;\n 346:     vip_uint32_t non_video_sd_index[] = {NBG_SECTION_NETWORK_INFO,\n 347:                                          NBG_SECTION_MEMORY_POOL,\n 348:                                          NBG_SECTION_AXI_SRAM,\n 349:                                          NBG_SECTION_INPUT,\n 350:                                          NBG_SECTION_OUTPUT,"
    },
    "nbg_create": {
      "loc": "nbg_linker/nbg_lk_network.c:3280-3307",
      "code": "3280: @param network The network object create by vip_create_network().\n3281: @param index The index of this input.\n3282: @param property The query property, see vip_buffer_property_e.\n3283: @param [OUT] value The return value.\n3284: */\n3285: vip_status_e nbglk_query_input(IN vip_network_t* network, IN vip_uint32_t index, IN vip_enum property,\n3286:                                OUT void* value)\n3287: {\n3288:     vip_status_e status = VIP_SUCCESS;\n3289:     nbg_desc_input_output_t* input;\n3290:     nbg_fmt_descriptor_t* nbg_desc = &network->nbg_desc;\n3291:     NBGLK_CHECK_NULL(value);\n3292: \n3293:     if (index >= nbg_desc->n_inputs) {\n3294:         vip_error(\"query index=%d >= network input count=%d\\n\", index, nbg_desc->n_inputs);\n3295:         vipGoOnError(VIP_ERROR_INVALID_ARGUMENTS);\n3296:     }\n3297: \n3298:     input = (void*)&nbg_desc->inputs[index];\n3299: \n3300:     vipOnError(nbglk_network_get_io_param(network, input, property, value));\n3301: \n3302:     return status;\n3303: \n3304: onError:\n3305:     vip_error(\"query %s input[%d], property=%d\\n\", nbg_desc->net_info.name, index, property);\n3306:     return status;\n3307: }"
    },
    "nbg_prepare": {
      "loc": "nbg_linker/nbg_lk_network.c:2124-2151",
      "code": "2124:         /* Allows set_network() property after calling vip_prepare_network() */\n2125:         if (VIP_NETWORK_PROP_SET_DEVICE_INDEX != property && VIP_NETWORK_PROP_SET_CORE_INDEX != property &&\n2126: #if vpmdDYNAMIC_CHANGE_MEM_POOL\n2127:             VIP_NETWORK_PROP_SET_MEMORY_POOL != property &&\n2128: #endif\n2129:             VIP_NETWORK_PROP_SET_PRIORITY != property && VIP_NETWORK_PROP_SET_TIME_OUT != property &&\n2130:             VIP_NETWORK_PROP_SET_LAYER_DUMP_ID != property && VIP_NETWORK_PROP_SET_ENABLE_NPD != property) {\n2131:             vip_error(\"set network should be called before prepare network property=%d\\n\", property);\n2132:             vipOnError(VIP_ERROR_FAILURE);\n2133:         }\n2134:     }\n2135: \n2136:     switch (property) {\n2137:     case VIP_NETWORK_PROP_SET_MEMORY_POOL: {\n2138:         vip_buffer buffer = (vip_buffer)value;\n2139:         vip_uint32_t pool_size = VIP_ALIGN(nbg_desc->mem_info.pool_size, network->device->mem_align_size);\n2140: \n2141:         vip_debug(\"set %s memory pool buffer=%p physical=0x%08x\\n\", nbg_desc->net_info.name, buffer,\n2142:                   buffer->memory.physical);\n2143:         if (0 == buffer->memory.physical) {\n2144:             vip_error(\"set memory pool, mem_id=0x%x, logical=%p, physical=0x%08x\\n\", buffer->memory.mem_id,\n2145:                       buffer->memory.logical, buffer->memory.physical);\n2146:             vipOnError(VIP_ERROR_FAILURE);\n2147:         }\n2148:         if (pool_size > buffer->memory.size) {\n2149:             vip_error(\"set memory pool, buffer size is small than network memory pool size, \"\n2150:                       \"buffer_size=%u < pool_size=%u\\n\",\n2151:                       buffer->memory.size, pool_size);"
    },
    "nbg_patch": {
      "loc": "nbg_linker/nbg_lk_network.c:952-977",
      "code": " 952: static vip_status_e network_prepare_patch_info(vip_network_t* network)\n 953: {\n 954:     vip_status_e status = VIP_SUCCESS;\n 955:     vip_uint32_t i = 0, j = 0;\n 956:     nbglk_segment_t* segment = VIP_NULL;\n 957: \n 958:     /* prepare operation patch info */\n 959:     for (i = 0; i < network->segment_num; i++) {\n 960:         segment = &network->segments[i];\n 961:         segment->multi_core.patch_count = 0;\n 962:         for (j = 0; j < segment->operation_cnt; j++) {\n 963:             nbg_desc_operation_t* op = &segment->operations[j];\n 964:             op->seg_index = i;\n 965:             status = network_op_prepare_patch_info(network, segment, op);\n 966:             if (status != VIP_SUCCESS) {\n 967:                 vip_error(\"seg=%d op=%d prepare patch info\\n\", i, j);\n 968:                 vipGoOnError(status);\n 969:             }\n 970:         }\n 971:     }\n 972: \n 973: #if vpmdGENERIC_DMA\n 974:     /* add the following for prepare gdma region base patch info */\n 975:     vipOnError(nbglk_dma_region_prepare_patch_info(network));\n 976: #endif\n 977: "
    },
    "nbg_coeff": {
      "loc": "nbg_linker/nbg_lk_coeff.c:12-37",
      "code": "  12: #include <nbg_lk_coeff.h>\n  13: #include <vip_hal.h>\n  14: #include <vip_hal_hardware.h>\n  15: #include <nbg_lk_network.h>\n  16: #include <nbg_lk_context.h>\n  17: #include <nbg_fmt_util.h>\n  18: #include <nbg_lk_relocate.h>\n  19: #include <nbg_fmt_v2.h>\n  20: #include <nbg_lk.h>\n  21: \n  22: #ifndef vpmdENABLE_CHANGE_MULTI_AXI_ID\n  23: #define vpmdENABLE_CHANGE_MULTI_AXI_ID 0\n  24: #endif\n  25: \n  26: /* Get parent network and friend operation in parent_network for the operation by mathing abs_share_id value.\n  27:    coeff data is in parent network */\n  28: static vip_status_e nbglk_coeff_shared_get_parent_network(vip_network network,\n  29:                                                           nbg_desc_operation_t* operation,\n  30:                                                           vip_network* ret_parent_network,\n  31:                                                           nbg_desc_operation_t** friend_operation)\n  32: {\n  33:     vip_status_e status = VIP_ERROR_FAILURE;\n  34:     vip_uint32_t index = 0;\n  35:     vip_bool_e find = vip_false_e;\n  36:     vip_network friend_net = network->parent_network;\n  37:     nbg_desc_operation_t* friend_op = VIP_NULL;"
    },
    "nbg_group": {
      "loc": "nbg_linker/nbg_lk_group.c:768-793",
      "code": " 768: vip_status_e vip_run_group(IN vip_group group, IN vip_uint32_t num)\n 769: {\n 770:     vip_status_e status = VIP_SUCCESS;\n 771: #if vpmdENABLE_GROUP_MODE\n 772:     VIP_FUNC_ENTER\n 773: \n 774: #if vpmdENABLE_MULTIPLE_TASK\n 775:     viphal_os_lock_mutex(group->mutex);\n 776: #endif\n 777:     vip_info(\"group run task num=%d, add num=%d\\n\", num, group->add_task_num);\n 778: \n 779:     if (num > group->add_task_num) {\n 780:         vip_error(\"run group, num=%d, task in group count=%d\\n\", num, group->add_task_num);\n 781:         vipGoOnError(VIP_ERROR_FAILURE);\n 782:     } else if (0 == num) {\n 783:         vip_error(\"No task to run\\n\");\n 784:         vipGoOnError(VIP_ERROR_FAILURE);\n 785:     }\n 786: \n 787:     status = nbglk_run_group(group, num);\n 788:     if (status != VIP_SUCCESS) {\n 789:         vip_error(\"run group=%p..\\n\", group);\n 790:         vipGoOnError(status);\n 791:     }\n 792: \n 793:     status = nbglk_wait_group(group);"
    },
    "nbg_llm": {
      "loc": "nbg_linker/llm/nbg_llm.c:255-280",
      "code": " 255: vip_status_e vip_llm_set_input(IN vip_network network, IN vip_uint32_t index, IN vip_buffer input,\n 256:                                IN vip_uint32_t offset)\n 257: {\n 258:     vip_status_e status = VIP_SUCCESS;\n 259:     NBGLK_CHECK_NETWORK();\n 260:     NBGLK_INITIALIZE_CHECK(network);\n 261:     VIP_FUNC_ENTER\n 262:     status = nbgllm_set_input(network, index, input, offset);\n 263:     VIP_FUNC_EXIT\n 264:     return status;\n 265: }\n 266: \n 267: /*\n 268: @brief set output buffer for network or change network output buffer.\n 269: @param index The index of network outputs.\n 270: @param output The output buffer of network.\n 271: @param offset The offset on output based on origin buffer.\n 272:        for llm, app could allocate a large buffer, and use the part of buffer as output or output.\n 273:        such as kv output come from kv cache.\n 274: */\n 275: VIP_API\n 276: vip_status_e vip_llm_set_output(IN vip_network network, IN vip_uint32_t index, IN vip_buffer output,\n 277:                                 IN vip_uint32_t offset)\n 278: {\n 279:     vip_status_e status = VIP_SUCCESS;\n 280:     NBGLK_CHECK_NETWORK();"
    },
    "acuity_init": {
      "loc": "AcuityLLM_Runtime/src/acuityllm_runtime.cc:155-182",
      "code": " 155: acuityllm_engine acuityllm_load_engine(const char* engine_config, const char* backend_name,\n 156:                                        acuityllm_engine_type type) {\n 157:     acuityllm_engine engine = (acuityllm_engine)malloc(sizeof(acuityllm_engine_t));\n 158:     if (engine == nullptr) {\n 159:         return nullptr;\n 160:     }\n 161:     engine->data = nullptr;\n 162:     engine->type = ACUITY_LLM_ENGINE_TYPE_NONE;\n 163:     if (type == ACUITY_LLM_ENGINE_TYPE_TEXT_GEN) {\n 164:         engine->data = acuityllm_text_load_engine(engine_config, backend_name);\n 165:         engine->type = ACUITY_LLM_ENGINE_TYPE_TEXT_GEN;\n 166:     } else if (type == ACUITY_LLM_ENGINE_TYPE_ASR) {\n 167:         engine->data = acuityllm_asr_load_engine(engine_config, backend_name);\n 168:         engine->type = ACUITY_LLM_ENGINE_TYPE_ASR;\n 169:     } else if (type == ACUITY_LLM_ENGINE_TYPE_TTS) {\n 170:         engine->data = acuityllm_tts_load_engine(engine_config, backend_name);\n 171:         engine->type = ACUITY_LLM_ENGINE_TYPE_TTS;\n 172:     } else if (type == ACUITY_LLM_ENGINE_TYPE_IMAGE) {\n 173:         engine->data = acuityllm_image_load_engine(engine_config, backend_name);\n 174:         engine->type = ACUITY_LLM_ENGINE_TYPE_IMAGE;\n 175:     } else if (type == ACUITY_LLM_ENGINE_TYPE_SDXL) {\n 176:         engine->data = acuityllm_sdxl_load_engine(engine_config, backend_name);\n 177:         engine->type = ACUITY_LLM_ENGINE_TYPE_SDXL;\n 178:     } else {\n 179:         free(engine);\n 180:         return nullptr;\n 181:     }\n 182: "
    },
    "phase_factory": {
      "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm_phase_initializer.cc:443-474",
      "code": " 443: std::unique_ptr<PhaseInitializer> PhaseInitializerFactory::create(llm_engine llm) {\n 444:     cJSON* tree = llm->tree;\n 445:     cJSON* cj_phases = LLM_NULL;\n 446:     llm_uint32_t phase_cnt = 0;\n 447:     PhaseInitializerType init_type = PhaseInitializerType::NONE;\n 448: \n 449:     cj_phases = cJSON_GetObjectItem(tree, \"phase\");\n 450:     llm->model_param.is_multimodal = whether_multimodal(cj_phases);\n 451:     phase_cnt = cJSON_GetArraySize(cj_phases);\n 452:     if ((0 == phase_cnt) || (phase_cnt > LLM_PHASE_TYPE_MAX)) {\n 453:         llm_error(\"phase count is %d, max is %d\\n\", phase_cnt, LLM_PHASE_TYPE_MAX);\n 454:         return LLM_NULL;\n 455:     }\n 456: \n 457:     if (0 == llm->model_param.is_multimodal) {\n 458:         init_type = PhaseInitializerType::LLM;\n 459:     } else {\n 460:         if (strcmp(llm->model_name, \"StableDiffusionXLPipeline\") == 0) {\n 461:             init_type = PhaseInitializerType::SDXL;\n 462:         } else if (strcmp(llm->model_name, \"gemma3\") == 0) {\n 463:             init_type = PhaseInitializerType::GEMMA3;\n 464:         } else if (strcmp(llm->model_name, \"qwen2_5_vl\") == 0) {\n 465:             init_type = PhaseInitializerType::QWEN2_5_VL;\n 466:         } else if ((strcmp(llm->model_name, \"qwen3_5\") == 0) || (strcmp(llm->model_name, \"qwen3_vl\") == 0)) {\n 467:             init_type = PhaseInitializerType::QWEN3_5_VL;\n 468:         } else if (strcmp(llm->model_name, \"openvla\") == 0) {\n 469:             init_type = PhaseInitializerType::OPENVLA;\n 470:         } else if (strcmp(llm->model_name, \"embedding_gemma\") == 0) {\n 471:             init_type = PhaseInitializerType::EMBEDDING_GEMMA;\n 472:         } else if (strcmp(llm->model_name, \"t5\") == 0) {\n 473:             init_type = PhaseInitializerType::T5;\n 474:         } else {"
    },
    "llm_prefill": {
      "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm_transformer_prefill.cc:896-927",
      "code": " 896: llm_status_e LlmPrefill::run_impl(llm_engine llm) {\n 897:     llm_status_e status = LLM_SUCCESS;\n 898:     llm_uint64_t start = 0, end = 0;\n 899:     llm_float_t embedding_cpu_time = 0.0;\n 900:     llm_phase_info_t* first_phase = llm->phases[0]->get_info();\n 901:     /* llm->token_cnt needs to be set to 0 for each prompt */\n 902:     llm->token_cnt = 0;\n 903: \n 904:     if (LLM_PHASE_STATUS_NONE == m_phase_info->phase_status) {\n 905:         llm_error(\"%s phase not prepared, but attempts to run\\n\", m_phase_info->phase_name.c_str());\n 906:         llmGoOnError(LLM_ERROR_FAILURE);\n 907:     }\n 908: \n 909:     if (!llm_kv_cache_valid(llm)) {\n 910:         return LLM_ERROR_OUT_OF_RESOURCE;\n 911:     }\n 912: \n 913:     if (llm->debug_param.profiler || llm->debug_param.show_tpot) {\n 914:         start = llm_gettime();\n 915:     }\n 916:     m_phase_info->phase_status = LLM_PHASE_STATUS_RUNNING;\n 917: \n 918:     llmOnError(prefill_set_runtime_index(m_phase_info));\n 919: \n 920:     llmOnError(prefill_set_kv_cache(m_phase_info));\n 921: \n 922:     llmOnError(prefill_load_input(m_phase_info));\n 923: \n 924:     if (llm->model_param.tie_word_embeddings &&\n 925:         is_support_lm_head_weight_quant_type(llm, llm->model_param.lm_head_weight_quant_type) &&\n 926:         first_phase->phase_type != LLM_PHASE_TYPE_EMBEDDING) {\n 927:         llmOnError(llm_embedding_cpu(llm, m_phase_info->phase_type, &embedding_cpu_time));"
    },
    "llm_decode": {
      "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm_transformer_decode.cc:1050-1083",
      "code": "1050: llm_status_e LlmDecode::run_impl(llm_engine llm) {\n1051:     llm_status_e status = LLM_SUCCESS;\n1052:     llm_float_t embedding_cpu_time = 0.0;\n1053: \n1054:     if (LLM_PHASE_STATUS_NONE == m_phase_info->phase_status) {\n1055:         llm_error(\"%s phase not prepared, but attempts to run\\n\", m_phase_info->phase_name.c_str());\n1056:         llmGoOnError(LLM_ERROR_FAILURE);\n1057:     }\n1058: \n1059:     m_phase_info->phase_status = LLM_PHASE_STATUS_RUNNING;\n1060: \n1061:     llmOnError(ts_decode_set_kv_output(llm, m_phase_info));\n1062:     llmOnError(ts_decode_map_update_tesnors(llm, m_phase_info));\n1063: \n1064:     llmOnError(ts_decode_sanity_check(m_phase_info));\n1065: \n1066:     do {\n1067:         ts_decode_start_time(llm, TIME_DECODE);\n1068:         ts_decode_start_time(llm, TIME_DECODE_PRE);\n1069:         llmOnError(ts_decode_set_runtime_index(m_phase_info));\n1070: \n1071:         if (llm->debug_param.prepare_nbg_one_by_one == 0) {\n1072:             llmOnError(ts_decode_update_kv_output(llm, m_phase_info));\n1073:         }\n1074: \n1075:         if (llm->model_param.current_iter > 0) {\n1076:             llmOnError(ts_decode_update_conv_cache(llm, m_phase_info));\n1077:         }\n1078: \n1079:         /* update cos/sin/mask/input */\n1080:         llmOnError(ts_decode_update_input(llm, m_phase_info));\n1081:         ts_decode_end_time(llm, TIME_DECODE_PRE);\n1082: \n1083:         if (llm->model_param.tie_word_embeddings &&"
    },
    "kv_expand": {
      "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm_kv_cache.cc:12-39",
      "code": "  12: #include <vip_llm_kv_cache.h>\n  13: #include <vip_llm_os.h>\n  14: #include <vip_llm_print.h>\n  15: #include <vip_llm_tensor.h>\n  16: #include <vip_llm_util.h>\n  17: \n  18: llm_uint32_t llm_get_real_len(llm_engine_t* llm) { return llm->model_param.real_len + llm->model_param.current_iter; }\n  19: \n  20: llm_bool_t llm_kv_cache_valid(llm_engine_t* llm) {\n  21:     llm_uint32_t kv_cache_len = llm_kv_cache_get_len(llm);\n  22:     llm_uint32_t real_len = llm_get_real_len(llm);\n  23:     llm_phase_info_t* llm_decode_phase = llm_phase_get_info(llm, LLM_PHASE_TYPE_LLM_DECODE);\n  24:     llm_uint32_t supported_max_len = llm_decode_phase->input_size[0];\n  25: \n  26:     if (kv_cache_len + real_len >= supported_max_len) {\n  27:         llm_error(\"kv cache used len:%d, current input real len:%d, kv cache max len:%d\\n\", kv_cache_len, real_len,\n  28:                   supported_max_len);\n  29:         return false;\n  30:     }\n  31: \n  32:     return true;\n  33: }\n  34: \n  35: llm_status_e llm_kv_cache_get_offset(llm_engine_t* llm, llm_tensor_t* llm_tensor, llm_uint32_t* offset_ptr) {\n  36:     llm_status_e status = LLM_SUCCESS;\n  37: \n  38:     *offset_ptr = llm_tensor->kv_cache.base_offset;\n  39: "
    },
    "emb_cpu": {
      "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm_embedding_cpu.cc:1170-1197",
      "code": "1170: llm_status_e llm_embedding_cpu(llm_engine_t* llm, llm_phase_type_e phase_type, llm_float_t* embedding_cpu_time) {\n1171:     llm_uint64_t start = 0, end = 0;\n1172:     llm_status_e status = LLM_SUCCESS;\n1173: \n1174:     start = llm_gettime();\n1175:     llm_phase_info_t* phase_info = llm_phase_get_info(llm, phase_type);\n1176:     if (LLM_NULL == llm->lm_head_embedding_share_all_info) {\n1177:         if (phase_type == LLM_PHASE_TYPE_LLM_PREFILL) {\n1178:             llm_decode_kernel(llm, phase_info);\n1179:         } else if (phase_type == LLM_PHASE_TYPE_EMBEDDING) {\n1180:             llm_decode_kernel(llm, llm_phase_get_info(llm, LLM_PHASE_TYPE_LLM_PREFILL));\n1181:         }\n1182:     }\n1183: \n1184:     llm_tensor_t* tensor = LLM_NULL;\n1185:     llm_tensor_t* phase_input = LLM_NULL;\n1186:     vip_buffer phase_input_buffer;\n1187:     if (phase_type == LLM_PHASE_TYPE_EMBEDDING) {\n1188:         llm_phase_info_t* prefill_phase_info = llm_phase_get_info(llm, LLM_PHASE_TYPE_LLM_PREFILL);\n1189:         phase_input = prefill_phase_info->blocks[0].nbgs[0].inputs[0];\n1190:         llm_network_t* network = prefill_phase_info->blocks[0].nbgs[0].llm_network[0];\n1191:         phase_input_buffer = network->input_buffers[0];\n1192:     } else {\n1193:         phase_input = phase_info->blocks[0].nbgs[0].inputs[0];\n1194:         llm_network_t* network = phase_info->blocks[0].nbgs[0].llm_network[0];\n1195:         phase_input_buffer = network->input_buffers[0];\n1196:     }\n1197: "
    },
    "postproc": {
      "loc": "AcuityLLM_Runtime/src/backend/builtin/viplite_llm/vip_llm/vip_llm_postprocess.cc:618-645",
      "code": " 618: llm_status_e llm_postprocess_compute(llm_engine llm, llm_token_postprocess_t* token_postprocess,\n 619:                                      llm_phase_type_e phase_type, llm_uint32_t* token) {\n 620:     llm_status_e status = LLM_SUCCESS;\n 621:     llm_tensor_t* tensor = LLM_NULL;\n 622:     llm_uint32_t i = 0, k = 0;\n 623:     llm_int32_t data_format = 0;\n 624:     llm_int32_t output_fp = 0;\n 625:     llm_int32_t quant_format = 0;\n 626:     llm_uint32_t output_size = 0;\n 627:     llm_int32_t zeroPoint = 0;\n 628:     llm_uint32_t num_of_dims = 0;\n 629:     llm_float_t scale = 0.0;\n 630:     llm_uint64_t sizes[8] = {0};\n 631:     llm_uint32_t output_element = 1;\n 632: \n 633:     llm_uint32_t token_id = 0;\n 634:     llm_uint32_t do_sample_id = 0;\n 635: \n 636:     if (LLM_NULL == token_postprocess->token_info.logical) {\n 637:         return status;\n 638:     }\n 639: \n 640:     if (LLM_NULL == token_postprocess->token_update_info.logical) {\n 641:         return status;\n 642:     }\n 643: \n 644:     tensor = token_postprocess->token_info.tensor;\n 645: "
    },
    "proc_factory": {
      "loc": "AcuityLLM_Runtime/processor/processor_intf.cc:67-96",
      "code": "  67: Processor* Processor::Create(const std::string& preprocessor_config_file,\n  68:                              std::map<std::string, std::string>& tokenizer_files) {\n  69:     Processor* intf = nullptr;\n  70:     bool from_json = false;\n  71: \n  72:     if (preprocessor_config_file == \"\") {\n  73:         std::cout << \"Error: Please provide preprocessor_config.json or model_name\" << std::endl;\n  74:         return intf;\n  75:     }\n  76: \n  77:     if (std::string::npos != preprocessor_config_file.find(\".json\")) {\n  78:         from_json = true;\n  79:         if (false == check_file_exists(preprocessor_config_file.c_str())) {\n  80:             std::cout << \"Error: preprocessor_config.json file:\" << preprocessor_config_file << \" not exist.\"\n  81:                       << std::endl;\n  82:             return intf;\n  83:         }\n  84:     }\n  85: \n  86:     if (from_json) {\n  87:         std::ifstream stream(preprocessor_config_file);\n  88:         std::stringstream buffer;\n  89:         buffer << stream.rdbuf();\n  90:         cJSON* root = cJSON_Parse(buffer.str().c_str());\n  91:         std::unique_ptr<cJSON, decltype(&free_cjson)> r(root, &free_cjson);\n  92: \n  93:         std::string processor_class;\n  94:         if (0 != parse_obj_item_as_string(root, feature_processor_class_tag, processor_class)) return nullptr;\n  95: \n  96:         if (0 == processor_class.compare(\"WhisperProcessor\")) {"
    },
    "tok_factory": {
      "loc": "AcuityLLM_Runtime/tokenizer/tokenizer_intf.cc:875-904",
      "code": " 875: TokenizerIntf* TokenizerIntf::Create(std::map<std::string, std::string>& tokenizer_files, bool disable_template) {\n 876:     std::string tokenizer_config = tokenizer_files.find(\"tokenizer_config\") != tokenizer_files.end()\n 877:                                                ? tokenizer_files[\"tokenizer_config\"]\n 878:                                                : \"\";\n 879:     std::string tokenizer_json = tokenizer_files.find(\"tokenizer_json\") != tokenizer_files.end()\n 880:                                              ? tokenizer_files[\"tokenizer_json\"]\n 881:                                              : \"\";\n 882:     ;\n 883:     std::string tokenizer_model = tokenizer_files.find(\"tokenizer_model\") != tokenizer_files.end()\n 884:                                               ? tokenizer_files[\"tokenizer_model\"]\n 885:                                               : \"\";\n 886:     std::string tokenizer_vocab = tokenizer_files.find(\"tokenizer_vocab\") != tokenizer_files.end()\n 887:                                               ? tokenizer_files[\"tokenizer_vocab\"]\n 888:                                               : \"\";\n 889:     std::string tokenizer_merges = tokenizer_files.find(\"tokenizer_merges\") != tokenizer_files.end()\n 890:                                                ? tokenizer_files[\"tokenizer_merges\"]\n 891:                                                : \"\";\n 892:     TokenizerDecorator* intf = nullptr;\n 893:     bool has_tokenizer_file = tokenizer_json == \"\" ? false : true;\n 894:     // parse tokenizer config file and find `tokenizer_class`\n 895:     // use `tokenizer_class` to determine which real tokenizer to be used\n 896:     std::string tokenizer_class = parse_tokenizer_class(tokenizer_config);\n 897:     bool legacy = true;\n 898:     bool from_slow = false;\n 899:     parse_tag_bool(tokenizer_config, \"legacy\", legacy);\n 900:     parse_tag_bool(tokenizer_config, \"from_slow\", from_slow);\n 901:     if ((has_tokenizer_file == true) &&\n 902:         (0 == tokenizer_class.compare(\"PreTrainedTokenizerFast\") ||  // llama3.2, glm-edge-chat\n 903:          0 == tokenizer_class.compare(\"Qwen2Tokenizer\") ||           // qwen1.5, qwen2.5\n 904:          0 == tokenizer_class.compare(\"PreTrainedTokenizer\") ||"
    },
    "tps_probe": {
      "loc": "vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c:278-309",
      "code": " 278: static vip_int32_t vendor_adjust_param(\n 279:     vipdrv_vendor_device_t *device\n 280:     )\n 281: {\n 282:     struct platform_device *pdev = device->pdev;\n 283:     int core_count = 0;\n 284:     int ret = 0;\n 285:     struct resource res;\n 286:     struct device_node *npu_node, *child_node;\n 287:     static  const char* supply_name[] = { \"cluster0\", \"cluster1\" };\n 288:     if (VIP_NULL == pdev) {\n 289:         PRINTK(\"platform device is NULL \\n\");\n 290:         return -1;\n 291:     }\n 292: \n 293:     npu_node = pdev->dev.of_node;\n 294:     if (!npu_node) {\n 295:         pr_err(\"NPU node not found\\n\");\n 296:         return -ENODEV;\n 297:     }\n 298: \n 299:     struct device_node *rmem_node = of_parse_phandle(npu_node, \"memory-region\", 0);\n 300:     if (!rmem_node) {\n 301:         PRINTK_E(\"Failed to get memory-region node\\n\");\n 302:         return -EINVAL;\n 303:     }\n 304: \n 305:     // 获取预留内存的物理地址范围\n 306:     if (of_address_to_resource(rmem_node, 0, &res)) {\n 307:         PRINTK_E(\"Failed to get reserved memory resource\\n\");\n 308:         of_node_put(rmem_node);\n 309:         return -EINVAL;"
    },
    "drv_intf": {
      "loc": "vip_drv/src/vip_drv_interface.c:1194-1225",
      "code": "1194: vip_status_e vipdrv_interface_call(vipdrv_intrface_e command, void* data)\n1195: {\n1196:     vip_status_e status = VIP_SUCCESS;\n1197: \n1198:     if ((command != VIPDRV_INTRFACE_INIT) && (command != VIPDRV_INTRFACE_DESTROY)) {\n1199:         VIPDRV_CHECK_INIT();\n1200:     }\n1201:     switch (command) {\n1202:     case VIPDRV_INTRFACE_INIT: /* VIP initialization command. */\n1203:         status = do_init(data);\n1204:         break;\n1205: \n1206:     case VIPDRV_INTRFACE_DESTROY: /* VIP terminate command. */\n1207:         status = do_destroy();\n1208:         break;\n1209: \n1210:     case VIPDRV_INTRFACE_READ_REG: /* VIP register read command. */\n1211:         status = do_read_register(data);\n1212:         break;\n1213: \n1214:     case VIPDRV_INTRFACE_WRITE_REG: /* VIP register write command. */\n1215:         status = do_write_register(data);\n1216:         break;\n1217: \n1218:     case VIPDRV_INTRFACE_WAIT_TASK: /* VIP interrupt wait task. */\n1219:         status = do_wait_task(data);\n1220:         break;\n1221: \n1222:     case VIPDRV_INTRFACE_SUBMIT_TASK: /* VIP command buffer submit task. */\n1223:         status = do_submit_task(data);\n1224:         break;\n1225: "
    },
    "mmu_40va": {
      "loc": "vip_drv/src/memory/vip_drv_mmu.c:1340-1369",
      "code": "1340: static vip_status_e vipdrv_mmu_map_memory(vipdrv_mmu_info_t* mmu_info, vipdrv_mmu_page_info_t* page_info,\n1341:                                           vip_physical_t* physical_table, vip_uint32_t physical_num,\n1342:                                           vip_size_t* size_table, vip_uint8_t page_type,\n1343:                                           vip_virtual_t* virtual_addr, vip_uint8_t writable,\n1344:                                           vip_uint8_t addr_4G, vip_uint8_t specified)\n1345: {\n1346:     vip_status_e status = VIP_SUCCESS;\n1347:     vip_int32_t num_stlb = 0;\n1348:     vip_uint32_t i = 0;\n1349:     vip_size_t total_size = 0;\n1350:     vip_uint32_t head_margin = 0;\n1351:     vip_size_t tail_margin = 0;\n1352:     vipdrv_mmu_page_info_t info = {0};\n1353:     vip_uint32_t mtlb_start = 0;\n1354:     vip_uint32_t stlb_start = 0;\n1355:     vip_uint32_t page_size = 0;\n1356:     vip_uint32_t stlb_entry_num = 0;\n1357:     vip_uint32_t stlb_shift = 0;\n1358:     vip_uint32_t page_mask = 0;\n1359:     vip_uint32_t stlb_mask = 0;\n1360:     vip_uint32_t stlb_reserved_num = 0;\n1361: \n1362:     if (0 == specified) {\n1363:         stlb_reserved_num = RESERVED_PAGE_NUM;\n1364:     }\n1365: \n1366:     vipOnError(vipdrv_mmu_page_macro(page_type, VIP_NULL, &stlb_entry_num, &stlb_shift, &stlb_mask,\n1367:                                      &page_mask, &page_size));\n1368: \n1369:     head_margin = (vip_uint32_t)physical_table[0] & page_mask;"
    },
    "vidmem_alloc": {
      "loc": "vip_drv/src/memory/vip_drv_mem_allocator.c:599-626",
      "code": " 599: vip_status_e vipdrv_allocator_init(void)\n 600: {\n 601:     vip_status_e status = VIP_SUCCESS;\n 602:     vip_uint32_t i = 0;\n 603: \n 604: #if vpmdENABLE_VIDEO_MEMORY_HEAP\n 605:     vipOnError(allocator_heap_init());\n 606: #endif\n 607: \n 608:     /* register dynamic allocator */\n 609:     for (i = 0; i < sizeof(video_mem_allocator_array) / sizeof(video_mem_allocator_array[0]); i++) {\n 610:         vipdrv_allocator_desc_t* allocator_desc = &video_mem_allocator_array[i];\n 611:         if (allocator_desc->allocator_type > VIPDRV_ALLOCATOR_TYPE_VIDO_HEAP) {\n 612:             if (allocator_desc->init != VIP_NULL) {\n 613:                 vipOnError(vipdrv_allocator_mgt_register_dyn(allocator_desc));\n 614:             } else {\n 615:                 PRINTK_E(\"register allocator desc name=%s, init func is NULL\\n\", allocator_desc->name);\n 616:             }\n 617:         }\n 618:     }\n 619: \n 620: #if vpmdENABLE_DEBUG_LOG > 3\n 621:     vipdrv_allocator_dump();\n 622: #endif\n 623: \n 624: onError:\n 625:     return status;\n 626: }"
    },
    "parallel_sync": {
      "loc": "vip_drv/src/task/vip_drv_task_parallel_sync.c:196-225",
      "code": " 196:             status = vipdrv_task_submit(task);\n 197:             TASK_COUNTER_HOOK(hardware, submit_hw);\n 198:             tskTCB->status = VIPDRV_TASK_INFER_START;\n 199:             vipdrv_os_unlock_mutex(tskTCB->cancel_mutex);\n 200: #if vpmdENABLE_POWER_MANAGEMENT\n 201:             vipdrv_pm_unlock_device_hw(device, task->core_index, task->core_cnt);\n 202: #endif\n 203:             if (VIP_SUCCESS == status) {\n 204:                 wait_param.time_out = tskTCB->time_out;\n 205:                 status = vipdrv_task_wait(task, &wait_param);\n 206:                 TASK_COUNTER_HOOK(hardware, wait_hw);\n 207:                 if ((status != VIP_SUCCESS) && (status != VIP_ERROR_CANCELED)) {\n 208:                     PRINTK_E(\"wait interrupt in core thread, status=%d, task_id=0x%x\\n\", status,\n 209:                              task->task_id);\n 210:                 }\n 211:                 PRINTK_I(\"core%d-thread wait task done, task_id=0x%x\\n\", hardware->core_id, task->task_id);\n 212:             } else {\n 213:                 PRINTK_E(\"submit task_id=0x%x, status=%d\\n\", task->task_id, status);\n 214:             }\n 215:             hardware->tcb_index = 0;\n 216:         } else {\n 217:             vip_bool_e wake_up_user = (VIP_ERROR_CANCELED == tskTCB->queue_data->v2);\n 218:             hardware->tcb_index = 0;\n 219:             vipdrv_os_unlock_mutex(tskTCB->cancel_mutex);\n 220: #if vpmdENABLE_POWER_MANAGEMENT\n 221:             vipdrv_pm_unlock_device_hw(device, task->core_index, task->core_cnt);\n 222: #endif\n 223:             PRINTK_I(\"core%d-thread task is canceled=%d or status=%d not READY, not need submit\\n\",\n 224:                      hardware->core_id, tskTCB->queue_data->v2, tskTCB->status);\n 225:             vipdrv_hashmap_remove_by_index(tskTCB_hashmap, tskTCB->queue_data->v1, vip_false_e);"
    },
    "pm_fsm": {
      "loc": "vip_drv/src/vip_drv_pm.c:789-818",
      "code": " 789: vip_status_e vipdrv_pm_send_evnt(vipdrv_hardware_t* hardware, vipdrv_power_evnt_e evnt, void* data)\n 790: {\n 791:     vip_status_e status = VIP_SUCCESS;\n 792:     vipdrv_power_state_e cur_status = VIPDRV_POWER_NONE;\n 793:     vipdrv_power_state_e target_status = VIPDRV_POWER_NONE;\n 794:     vipdrv_pm_t* pm = VIP_NULL;\n 795: \n 796:     if (VIP_NULL == hardware) {\n 797:         PRINTK_E(\"hardware is NULL in pm set status\\n\");\n 798:         return VIP_ERROR_INVALID_ARGUMENTS;\n 799:     }\n 800: \n 801:     pm = &hardware->pwr_management;\n 802: \n 803:     status = vipdrv_lock_recursive_mutex(&pm->mutex);\n 804:     if (VIP_SUCCESS != status) {\n 805:         return status;\n 806:     }\n 807:     cur_status = pm->state;\n 808:     /* 1. handle event */\n 809:     if (VIPDRV_POWER_SYS_SUSPEND & cur_status) {\n 810:     } else if (VIPDRV_POWER_SYS_LIFE & cur_status) {\n 811:         if (VIPDRV_POWER_OFF & cur_status) {\n 812:         } else if (VIPDRV_POWER_ON & cur_status) {\n 813:             if (VIPDRV_POWER_IDLE & cur_status) {\n 814:             } else if (VIPDRV_POWER_CLOCK & cur_status) {\n 815:                 if (VIPDRV_POWER_READY & cur_status) {\n 816:                 } else if (VIPDRV_POWER_RUN & cur_status) {\n 817:                     vipAssert(0 != hardware->disable_clock_suspend,\n 818:                               \"clock suspend flag is 0 in RUN state!!!\");"
    },
    "drv_debug": {
      "loc": "vip_drv/src/os/linux/vip_drv_os_debug.c:3179-3204",
      "code": "3179: vip_status_e vipdrv_debug_create_fs(vipdrv_vipcore_device_t* vipcore_dev)\n3180: {\n3181:     vip_status_e status = VIP_SUCCESS;\n3182:     vip_uint32_t i = 0, size = 0;\n3183: \n3184:     for (i = 0; i < vipcore_dev->logi_dev_cnt; i++) {\n3185:         debugfs_core_cnt += vipcore_dev->logi_dev[i].core_cnt;\n3186:     }\n3187:     size = debugfs_core_cnt * sizeof(vipdrv_core_loading_profile_t);\n3188:     vipdrv_os_allocate_memory(size, (void**)&core_loading);\n3189:     vipdrv_os_zero_memory((void*)core_loading, size);\n3190:     status = vipdrv_avg_utilization_init(vipcore_dev);\n3191:     if (status != VIP_SUCCESS) {\n3192:         vipdrv_os_free_memory((void*)core_loading);\n3193:         core_loading = VIP_NULL;\n3194:         return status;\n3195:     }\n3196:     PRINTK_D(\"debugfs dev cnt = %u, core cnt=%d\\n\", vipcore_dev->logi_dev_cnt, debugfs_core_cnt);\n3197: \n3198: #if vpmdUSE_DEBUG_FS\n3199:     status = vipdrv_debug_create_debugfs(vipcore_dev);\n3200: #else\n3201:     status = vipdrv_debug_create_sysfs(vipcore_dev);\n3202: #endif\n3203:     if (status != VIP_SUCCESS) {\n3204:         vipdrv_avg_utilization_destroy(vipcore_dev);"
    }
  }
};
