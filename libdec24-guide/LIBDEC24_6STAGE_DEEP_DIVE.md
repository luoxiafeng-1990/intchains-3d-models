# `libdec24` 全量六阶段源码精读报告（基于 `human-centric-code-reading` 思维模型）

> **本地源码基线**：`/home/ubuntu/intchains/test/packages/libdec24`（`HEAD e47d8b1`，构建版本 `v2.4.73` / `VCDSW 2.4.74`）  
> **目标硬件平台**：EA6530（RISC-V，`tps-ea6530-em20-dk-v20.dts` + `ea65xx.dtsi`）  
> **配套交互 3D 模型**：[libdec24_3d.html](file:///home/ubuntu/intchains/test/libdec24-guide/libdec24_3d.html) ｜ **源码同步脚本**：[sync_libdec24_sources.py](file:///home/ubuntu/intchains/test/libdec24-guide/sync_libdec24_sources.py)

---

## 0. 全局鸟瞰：硬件落点、血统归属、接口契约与 `1 : M : K` 基数矩阵

### 0.1 EA6530 真实硬件与七层全栈架构图

```mermaid
flowchart TB
    subgraph HW["EA6530 真实硬件 & DTS 内存图 (ea65xx.dtsi / tps-ea6530-em20-dk-v20.dts)"]
        VDEC0["vdec0 @ 0xc6000000 (1MB)<br/>compatible='verisilicon,vcd'<br/>IRQ: C_VDEC_IRQn=136 · 594MHz<br/>+0x000 VCMD | +0x400 AXIFE | +0x800 VCD+PPU0/1"]
        VDEC1["vdec1 @ 0xc6100000 (1MB)<br/>compatible='verisilicon,vcdpp'<br/>IRQ: C_PP_IRQn=167 · 594MHz<br/>+0x000 VCMD | +0x400 AXIFE | +0x800 VCD(PP)"]
        DDR["Carveout DDR: 0x2_0000_1000..0x2_FFFF_FFFF (4GB-4KB)<br/>DMA32 Coherent Pool: 3×2MB (cmdbuf/status/regs)"]
    end

    subgraph KRN["Stage 6: Linux 内核态 (hantrodec.ko & hantrodec_pp.ko + dma-heap + /dev/mem)"]
        K0["T0: misc_init (MISC_MAJOR=10) & mem.c (MEM_MAJOR=1)"]
        K1["hantrodec.ko -> /dev/hantrodec (10:dyn)<br/>hantro_dec.c + hantro_vcmd.c + libdec24_umap.c"]
        K2["hantrodec_pp.ko (-DVCDPP_MODULE) -> /dev/hantrodec_pp (10:dyn)<br/>独立全局 subsys_mgr 与 2MB VCMD 池"]
        K0 --> K1 & K2
        K1 <--> VDEC0
        K2 <--> VDEC1
        K1 & K2 <--> DDR
    end

    subgraph DWL["Stage 5: DWL 用户态硬件抽象层 (software/linux/dwl/ 7 个生产 .c)"]
        D1["dwl_linux_hw.c: 双设备隔离单例 dec_dwl_devices[2]<br/>mmap(/dev/mem) 映射 2MB cmdbuf/status 池"]
        D2["dwl_linux.c + libdmabufheap<br/>carveout-heap (uncached) / carveout-heap-cacheable (cached)"]
        D3["dwl_vcmd_common.c: 64-bit VCMD 指令编码 (WREG/STALL/RREG/CLRINT/JMP)"]
        D1 --> K1 & K2
        D2 --> DDR
    end

    subgraph CORE["Stage 3 & 4: 解码引擎与 Unified PPU (libhantrodec.a)"]
        VC["vcdecapi.c: struct VCDecInst 18 虚函数表分发器"]
        ENG["H.264 (taco_H264DecDecode + DPB) | HEVC (hw_skip_bits + RFC) | JPEG | PPDEC(MODE=14)"]
        PPU["common/ppu.c (PPU0≤4K YUV, PPU1≤1080p YUV/RGB) + regdrv.c (2123 位域)"]
        VC --> ENG --> PPU --> DWL
    end

    subgraph BRG["Stage 2: 同步通道桥接层 (software/test/common/ 14 个 .c 编入 libdec24.so)"]
        BR["decapi.c (taco_Decode 同步状态机 + sem_timedwait)<br/>bytestream_parser.c (内存切帧) + command_line_parser.c (taco_ParseParams)"]
        BR --> VC
    end

    subgraph SDK["Stage 1: TACO 公共 SDK 层 (software/ta_api/ -> libdec24.so)"]
        S1["VDEC SDK: taco_vdec_interface.c -> taco_vdec_chn_api.c (+ taco_vdec_capture.c)"]
        S2["独立 PP SDK: taco_pp_api.c -> taco_pp_internal.c (PP0/PP1 双 128 槽池)"]
        S3["JPEG SDK: taco_jpeg_interface.c (FindNextJpegFrame 防残帧)"]
        S1 --> BR
        S2 & S3 --> VC
    end

    subgraph APP["真实下游消费者 (packages/)"]
        A1["taco-ffmpeg: tamediacodec_dec.c (视频+Capture)"]
        A2["taco-ffmpeg: tamediacodec_jpegdec.c (JPEG+软件回退)"]
        A3["libmm/tacocv: ta_cv_internal.c (PP0/PP1 硬件缩放/CSC)"]
        A1 --> S1
        A2 --> S3
        A3 --> S2
    end
```

### 0.2 代码血统归属表（Provenance Split：原厂上游 vs 公司自研/定制）

| 归属分类 | 源码路径 | 核心内容与验证依据 |
| :--- | :--- | :--- |
| **1. Linux 内核标准框架** | `linux/drivers/char/misc.c`、`mem.c`、`drivers/dma-buf/dma-heap.c`、`dma-buf.c` | `MISC_MAJOR=10` 二次分发、`MEM_MAJOR=1` `/dev/mem` 物理内存映射、`dma_buf` 匿名 fd 框架。 |
| **2. VeriSilicon 原厂 Hantro VC8000D/G2 上游代码** | `software/source/{inc,config,common,h264high,hevc,jpeg,pp}/`<br>`software/linux/dwl/`、`software/linux/subsys_driver/`、`software/test/{common,jpeg,pp}/` | 原厂 `VCDec*` 统一解码接口、H.264/HEVC/JPEG/PP 编解码内核、`ppu.c`、`regdrv.c`、VCMD 命令处理器用户态/内核态驱动框架、命令行测试台（`g2dec`/`ppdec`/`jpegdec`）。 |
| **3. Intchains / TACO 全新自研模块** | `software/ta_api/*`（18 文件）<br>`software/test/ta_api/*`（21 文件）<br>`CMakeLists.txt` + `cmake/*.cmake` + `libdec24.mk`<br>`subsys_driver/libdec24_umap.c` / `libdec24_proc_fs.c` | 四大公开 SDK（VDEC / 独立 PP / JPEG / Capture 生产黑匣子）、CMake 生产构建与 5 个 `patchelf` 兼容 SONAME 别名、`libumap` 跨进程 FPS/耗时聚合、回归压测套件（`test_corrupt_streams`、`test_mt_decode_reset`、`test_capture_*`）。 |
| **4. Intchains 在原厂源码上的深度定制（魔改点）** | • `h264decapi.c` + `h264hwd_dpb.h/.c`<br>• `vcdecapi.c:632-636, 2405-2450`<br>• `hevcdecapi.h/.c` + `hevc_decoder.c`<br>• `jpegdecapi.c:889-900`<br>• `dwl_linux.c` + `dwl_linux_hw.c`<br>• `test/common/{decapi,bytestream_parser,command_line_parser}.c`<br>• `subsys_driver/{Makefile,hantro_dec.c}` | • `taco_H264DecDecode` + `taco_dpb_updated_fields` 防 `MarkTempOutput` 自旋死锁（commit `b084cf2`）<br>• HEVC PTS/DTS 全链路透传与 `SaveErrorStream`<br>• JPEG 非交织彩色拦截返 `DEC_FORMAT_NOT_SUPPORTED` 触发 CPU 回退（commit `ad23b90`）<br>• DWL 全面切换 `USE_MMSYS` (`libdmabufheap`) + `DmabufHeapCreateSubBufferPair` + `/dev/hantrodec` 与 `/dev/hantrodec_pp` 双设备隔离 + `WAIT_CMDBUF` 抗 `EINTR`（commit `0a8279e`）<br>• `decapi.c` 同步模式 + `sem_timedwait` 背压、`taco_ParseParams` 无 `getopt` 线程安全解析、`-DVCDPP_MODULE` 双 ko 构建、`dec_log.c` 路由 `ta-logger`。 |
| **5. 真实下游业务消费者（`packages/`）** | [tamediacodec_dec.c](file:///home/ubuntu/intchains/test/packages/taco-ffmpeg/libavcodec/tamediacodec_dec.c)<br>[tamediacodec_jpegdec.c](file:///home/ubuntu/intchains/test/packages/taco-ffmpeg/libavcodec/tamediacodec_jpegdec.c)<br>[ta_cv_internal.c](file:///home/ubuntu/intchains/test/packages/libmm/tacocv/src/ta_cv_internal.c) | FFmpeg `h264_taco`/`hevc_taco`（视频+Capture+双 PP）、FFmpeg `jpeg_taco`（含软件回退）、TacoCV 图像缩放/色域转换（调 `taco_pp0_process` & `taco_pp1_process`）。 |

### 0.3 最小对外契约与 `file_operations` 闭环清点

| 层级 | 文件位置 | 精确总数 | 契约明细（支持什么 vs **不支持什么**） |
| :--- | :--- | :---: | :--- |
| **内核字符设备 `fops`** | [hantro_dec.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/linux/subsys_driver/hantro_dec.c#L2469-L2474) | **1 套**（两颗 `.ko` 各自加载一份） | `hantrodec_fops`：`{.owner, .open = hantrodec_open, .release = hantrodec_release, .unlocked_ioctl = hantrodec_ioctl, .fasync = NULL}`。<br>**关键排雷**：**无 `.read`、无 `.write`、无 `.mmap`！** 用户态映射 2MB VCMD 池走的是打开 `/dev/mem`（Major 1:1）执行 `mmap`！ |
| **内核 debugfs `fops`** | [hantro_dec.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/linux/subsys_driver/hantro_dec.c#L461) (4 套) + [hantro_vcmd.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/linux/subsys_driver/hantro_vcmd.c#L813) (3 套) | **7 套**（仅 `#ifdef DEBUG_FS` 生效） | 只读硬件状态、寄存器打印、周期统计，不参与数据通路。 |
| **历史 `memalloc` `fops`** | [memalloc.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/linux/memalloc/memalloc.c#L294) | **1 套**（生产未构建） | `memalloc_fops`，已被 `libdmabufheap` 取代。 |
| **内核 `ioctl` 魔数分流** | [hantro_dec.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/linux/subsys_driver/hantro_dec.c#L1859-L2367) | **3 大魔数** | `'k'`（34 条基础/Direct 命令，含探测 `HANTRODEC_IOX_SUBSYS`）、`'v'`（9 条 VCMD 命令，生产核心：`GET_CMDBUF_PARAM`/`GET_VCMD_PARAM`/`RESERVE`/`LINK_RUN`/`WAIT`/`RELEASE`）、`'m'`（3 条片上 MMU 命令，当前 DTS 未配）。 |
| **用户态公开 SDK 入口** | `software/ta_api/*.h`（安装 4 个头） | **4 套 SDK** | VDEC（7 主 API）、Capture（9 API）、独立 PP（3 API）、JPEG（7 API）。 |

### 0.4 `1 : M : K : V` 对象实例基数与生命周期矩阵

| 维度层级 | 实例基数 | 具体对象 / 结构体 | 归属位置与生命周期 |
| :--- | :---: | :--- | :--- |
| **硬件 & 内核子系统** | **`M = 2`** | `vdec0` (`hantrodec.ko`, `subsys_mgr`) & `vdec1` (`hantrodec_pp.ko`, `subsys_mgr`) | 各自独立的内核静态单例，各自拥有独立 MMIO (`0xc6000000` / `0xc6100000`)、独立 IRQ (`136`/`167`) 和独立 `3×2MB` VCMD DMA 池。 |
| **每进程 DWL 单例** | **`<= 2` / 进程** | `dec_dwl_devices[2]` (`struct HANTRODWL`) | [dwl_linux_hw.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/linux/dwl/dwl_linux_hw.c#L110-L150)：按 `/dev/hantrodec` (索引 0) 与 `/dev/hantrodec_pp` (索引 1) 隔离，进程内引用计数复用。 |
| **每进程视频通道** | **`0..32` (`MAX_VDEC_CHNS`)** | `vdec_chn_handles[32]` / `g_taco_vdec_clients[32]` (`struct Client`) | `taco_vdec_create()` 分配，`taco_vdec_delete()` 释放；每路独立持有 `DecoderInstance_` + `VCDecInst` + `H264DecContainer`/`HevcDecContainer`。 |
| **每进程独立 PP 实例池** | **`2 池 × 128 槽`** | `g_pool_manager` (PP0) & `g_pp1_pool_manager` (PP1) | 进程全局单例池，按需创建/复用/5s 超时回收或满槽 LRU 淘汰，`atexit` 清理。 |
| **每通道输出帧缓冲** | **`K <= 64` (`MAX_BUFFERS`)** | `client->ext_buffers[64]` (`struct DWLLinearMem`) | 由 `BufferRequestCb` 从 `carveout-heap-cacheable` 按序列分辨率动态申请，对应 `K` 个 `anon_inode:dmabuf` fd。 |
| **双路 PP 子视图 View** | **`V = 2` / 双路帧** | `ctx->split_mem[0..1]` (`DmabufHeapCreateSubBufferPair`) | 当 PP0+PP1 同时启用时，由单块父 DMA-BUF 通过 `DMA_BUF_IOCTL_SUBFD_CREATE` 派生 2 个独立子 `dmabuf_fd`（`"vb_linear_pp0"` / `"vb_linear_pp1"`）。 |
| **每核 VCMD 命令槽位** | **`256` 总槽（254 业务槽）** | `vcmd_mgr->global_cmdbuf_node[256]` (`struct cmdbuf_obj`) | 槽 `0` 永久禁用；槽 `1` 永久保留为启动全寄存器快照；槽 `2..255`（每槽 8KB）在多进程间共享循环借还。 |

---

## Stage 1：TACO 公共 SDK 层（`software/ta_api/`）

### 1.1 视频解码 SDK：三级锁序、句柄防 UAF 与结构解剖

```mermaid
flowchart LR
    APP["tamediacodec_dec.c<br/>(FFmpeg h264_taco/hevc_taco)"]
    H["lock_vdec_handle()<br/>线性扫描 vdec_chn_handles[0..31]<br/>绝不直接解引用外部指针"]
    L1["Lock 1: vdec_chn_mutex<br/>(全局注册表锁)"]
    L2["Lock 2: vdec_chn_locks[chn]<br/>(输出帧锁: get/clear_output)"]
    L3["Lock 3: vdec_decode_delete_mutex[chn]<br/>(解码/销毁锁: decode)"]
    CHN["taco_vdec_chn_api.c<br/>struct Client[chn] + 状态机"]
    CAP["taco_vdec_capture.c<br/>热路径零磁盘 I/O 票据钩子"]

    APP --> H
    H --> L1 --> L2 --> L3
    L3 --> CHN
    APP -. "taco_capture_begin/result" .-> CAP
```

#### 核心结构体字段解剖（结构与函数并列）

| 结构体（精确位置） | 关键成员字段 | 被哪些函数读写与设计意图 |
| :--- | :--- | :--- |
| **`struct taco_vdec_output_ctx`**<br>[taco_vdec_interface.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/ta_api/taco_vdec_interface.c#L291-L296) | • `uint64_t reset_generation`<br>• `struct DecPictures *pic`<br>• `struct DWLLinearMem split_mem[2]`<br>• `bool has_split[2]` | 藏在 `TacoVidFrame.pic_data_internal` 中：`get_output()` 构造并记录当前代次；`clear_output()` 比对代次决定走常规归还、`release_old_frame` 还是跨 `delete` 直接 `munmap+close`。 |
| **`struct Client`**<br>[taco_vdec_chn_api.h](file:///home/ubuntu/intchains/test/packages/libdec24/software/ta_api/taco_vdec_chn_api.h#L64-L106) | • `Demuxer demuxer`、`DecInst decoder`、`const void *dwl`<br>• `struct DecInput buffers[1]`（1MiB 输入流 DMA）<br>• `struct DWLLinearMem ext_buffers[64]`、`bool is_used[64]`<br>• `int first_fatal_code`（原子粘性错误码）<br>• `u64 pending_input_pts/dts`、`struct TestParams test_params` | 通道层大总管：`InitializedCb` 分配 `buffers[0]`；`BufferRequestCb` 填充 `ext_buffers[]`；`taco_vdec_get_frame` 置 `is_used[i]=true`；`ReleasedCb` 故意跳过 `is_used[i]==true` 的块留待下游安全释放。 |

#### 通道状态机流转（`taco_vdec_chn_api.c`）
`VDEC_STATE_UNINT` → (`taco_module_init`) → `INIT` → (`taco_vdec_create_chn`) → `CREATED` → (`taco_start_recv_stream`) → **`STARTED`** ⇄ (`taco_vdec_chn_flush` / `taco_vdec_chn_reset`) ⇄ `FLUSHED` → (`stop_recv_stream`) → `STOPPED` → (`taco_vdec_close` 等待 `dec_done`) → `INIT` → (`taco_module_exit`) → `UNINT`。

#### 动机对比：Without vs With `DmabufHeapCreateSubBufferPair`（结合 `taco-ffmpeg` 真实调用）

| 对比维度 | Without Sub-FD 拆分（单父 DMA-BUF 直接返回） | With Sub-FD 拆分（[taco_vdec_interface.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/ta_api/taco_vdec_interface.c#L417-L483)） |
| :--- | :--- | :--- |
| **底层硬件事实** | Hantro PPU 将 PP0(NV12) 与 PP1(RGB) 打包写进**同一块** `DWLLinearMem`（4096B 页对齐拼接），`pictures[0].pool_blk_id == pictures[1].pool_blk_id`。 | 在 `taco_vdec_try_split_dual_output()` 中调用 `DmabufHeapCreateSubBufferPair()`，通过内核 `DMA_BUF_IOCTL_SUBFD_CREATE` 派生两枚独立子 `dmabuf_fd`（`"vb_linear_pp0"` 与 `"vb_linear_pp1"`）。 |
| **下游零拷贝痛点** | 下游 VO 显示和 NPU 推理若按 fd 查物理基址（偏移=0），PP1 只能拿到 PP0 的首地址，要么额外 `memcpy` 拆图，要么强制上下游耦合传递非零 `offset`。 | `frame[0]` 和 `frame[1]` 各自拥有独立且从偏移 `0` 开始的物理地址、虚拟地址和 `pool_blk_id`；下游 FFmpeg（[tamediacodec_dec.c](file:///home/ubuntu/intchains/test/packages/taco-ffmpeg/libavcodec/tamediacodec_dec.c#L88-L96) `ta_buffer_free`）用完后只需对 `sdk_frames` 调用一次 `ta_vdec_clear_output(NULL, sdk_frames)` 即可连父带子安全释放（甚至允许帧活得比解码器上下文更久！）。 |

### 1.2 独立 PP SDK、JPEG SDK 与 Capture 生产黑匣子速览

| SDK 模块 | 关键源码与机制 | 真实下游消费者（`packages/`） | 关键防坑设计 |
| :--- | :--- | :--- | :--- |
| **独立 PP SDK** | [taco_pp_api.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/ta_api/taco_pp_api.c) → [taco_pp_internal.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/ta_api/taco_pp_internal.c)<br>• **PP0 池 (`g_pool_manager`)**：128 槽，打开 **`/dev/hantrodec_pp`**，最大 4096×2160 仅 YUV，任意空闲复用 + 5s 过期回收。<br>• **PP1 池 (`g_pp1_pool_manager`)**：128 槽，打开 **`/dev/hantrodec`**，最大 1920×1080 支持 YUV/28 种 RGB，严格配置匹配 + 满槽 LRU 淘汰。 | [ta_cv_internal.c](file:///home/ubuntu/intchains/test/packages/libmm/tacocv/src/ta_cv_internal.c#L622-L670)（TacoCV 按格式路由至 `taco_pp1_process` 与 `taco_pp0_process`，直接传入由 `DmabufHeapGetPhysAddr` 拿到的物理地址实现零拷贝） | `USE_MMSYS` 下强校验 `paddr != 0`，无像素 `memcpy`；`atexit` 清理 PP1 池时若发现任一实例 `ref_count != 0` 直接跳过避免退出期 UAF。 |
| **JPEG SDK** | [taco_jpeg_interface.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/ta_api/taco_jpeg_interface.c)<br>• `JpegDecoderImpl` 私有结构实现多实例隔离，`jpeg_decoder_mutex` 串行化硬件访问。<br>• 自动按格式路由：NV12/NV21/GRAY → PPU0；RGB/BGR/ARGB → PPU1。 | [tamediacodec_jpegdec.c](file:///home/ubuntu/intchains/test/packages/taco-ffmpeg/libavcodec/tamediacodec_jpegdec.c#L159-L239)（`ta_jdec_open` → `ta_jdec_decode_stream`；收到 `NOT_SUPPORT` 自动切软件解码；收到 `INVALID_PARAMS` 丢弃残帧保活实例） | `FindNextJpegFrame()` 在启动 JPU 前扫完 `FFD8..FFDA..FFD9` 拦截 USB MJPEG 断尾残帧；`DEC_NO_DECODING_BUFFER` 时自动 `ConsumePendingOutput()` 自愈重试。 |
| **Capture SDK** | [taco_vdec_capture.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/ta_api/taco_vdec_capture.c)<br>• 解码热路径仅拷贝内存入队拿值票据 `{capture_id, submit_id}`，**绝不做磁盘 I/O**。<br>• `EVENT` 模式平时滚动预缓冲（时间 `pre_ms` + 半队列防挤爆），致命错 `-102` 自动触发落盘并倒计时 `post_ms`。 | [tamediacodec_dec.c](file:///home/ubuntu/intchains/test/packages/taco-ffmpeg/libavcodec/tamediacodec_dec.c#L536-L545)（`ta_capture_attach`：通道遇致命错销毁重建后 `taco_vdec_capture_bind` 续录不断流） | 跨进程 `.capture-quota`/`.reservation` + `flock` 磁盘配额；日常写预留 4096B 余量确保满额时仍能原子重命名写出 `manifest.json`；`openat(O_NOFOLLOW)` 防软链攻击。 |

---

## Stage 2：中间桥接层（`software/test/common/` 的 14 个生产文件）

### 2.1 为什么“测试目录”要编进 `libdec24.so`？（Without vs With 架构对比）

```mermaid
flowchart LR
    ATTR["taco_vdec_chn_attr_t<br/>(C 结构体)"] -->|"convert_config_to_args()"| ARGV["伪 CLI 字符串数组<br/>'--pp=0 -Cw1920 --pp-rgb ...'"]
    ARGV -->|"taco_ParseParams()<br/>(零全局状态, 线程安全)"| TP["struct TestParams<br/>+ ResolvePpParamsOverlap()"]
    TP --> DEC["decapi.c<br/>DecoderInstance_"]
    STREAM["用户内存码流包"] -->|"taco_ByteStreamParserOpen()"| BSP["taco_BSParser<br/>Annex-B 切出单帧 AU"]
    BSP -->|"memcpy + SyncForDevice"| DEC
    DEC -->|"taco_Decode() 同步循环"| VC["VCDecDecode()"]
```

| 对比维度 | 原厂方案（`g2dec` / `ParseParams` / `DecInit`） | TACO 生产方案（`libdec24.so` / `taco_ParseParams` / `taco_internal_*`） |
| :--- | :--- | :--- |
| **参数解析器** | `ParseParams()` 调用 glibc `getopt_long()`，依赖进程级全局变量 `optind`/`optarg` —— **多线程并发创建通道会互相踩踏崩溃！** | [command_line_parser.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/test/common/command_line_parser.c#L2458-L3561) 专门重写了**完全基于栈局部变量的手写循环解析器 `taco_ParseParams()`**，100% 可重入线程安全。 |
| **线程模型（`decapi.c`）** | `DecInit()` 启动 2 条后台线程（`DecodeLoop` + `OutputLoop`），所有事件走异步回调；无空闲缓冲时粗暴 `usleep(50ms)` 轮询。 | `taco_internal_vdec_create_chn()` **不拉起任何后台线程**！全部在调用方线程同步驱动 `taco_Decode()`；无缓冲时使用 **`sem_timedwait(&inst->buffer_release_sem, 1s)`** 精准阻塞，消费线程 `clear_output` 立即 `sem_post` 零延迟唤醒！ |
| **码流来源（`bytestream_parser.c`）** | `struct BSParser` 绑定 `FILE *file`，只能读磁盘文件。 | 新增 `struct taco_BSParser`（[bytestream_parser.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/test/common/bytestream_parser.c#L84-L90)），直接扫描内存指针 `const u8 *buffer`，支持 H.264/HEVC AU 边界识别与 128B 对齐环形缓冲回绕拷贝。 |

### 2.2 `struct DecoderInstance_` 核心字段与 `taco_Decode()` 状态流转

位于 [decapi.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/test/common/decapi.c#L157-L196)：
- `DecoderWrapper dec`：指向底层 `struct VCDecInst`。
- `enum DecodingState state`：`WAITING_HEADERS` → `WAITING_RESOURCES` → `DECODING` → `SHUTTING_DOWN` / `TERMINATED`。
- `FifoInst input_queue`：存放 `struct Command`（`COMMAND_DECODE` / `END_OF_STREAM` / `FLUSH` / `RELEASE`）。
- `sem_t buffer_release_sem` + `u8 waiting_for_buffer_release`：用于 `DEC_NO_DECODING_BUFFER` 时的精准背压唤醒。
- `enum DecRet taco_decode_result` + `pthread_mutex_t result_mutex`：线程安全记录本帧解码结果（已从历史静态全局变量 `taco_res` 重构为实例成员）。
- **`taco_internal_vdec_chn_reset()`**（[decapi.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/test/common/decapi.c#L1537-L1604)）：按固定原子顺序执行 `DropPendingCommands`（清空未执行输入）→ 排空 `buffer_release_sem` → `VCDecAbort` → `VCDecAbortAfter` → 状态回退至 `DECODER_WAITING_HEADERS`。

---

## Stage 3：统一编解码分发器与 Unified PPU（`software/source/common/` + `pp/`）

### 3.1 `vcdecapi.c` 虚函数表路由（`struct VCDecInst`）

`struct VCDecInst`（[vcdecapi.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/source/common/vcdecapi.c#L151-L208)）用 `void *inst` + **18 个函数指针**将全部编解码器和独立 PP 收敛为统一契约：

| 统一 API | `DEC_H264` | `DEC_HEVC` | `DEC_JPEG` | `DEC_PPDEC`（独立 PP） |
| :--- | :--- | :--- | :--- | :--- |
| `VCDecInit` | `H264DecInit` | `HevcDecInit` | `JpegDecInit` | `PPInit` (`DEC_MODE=14`) |
| `VCDecGetInfo` | `H264DecGetInfo` | `HevcDecGetInfo` | `JpegDecGetImageInfo`（支持解码前先探测） | `NULL` |
| `VCDecSetInfo` | `H264DecSetInfo` | `HevcDecSetInfo` | `JpegDecSetInfo` | `PPSetInfo` |
| `VCDecDecode` | **`taco_H264DecDecode`**（因 `ENABLE_TACO_H264_SUPPORT`） | `HevcDecDecode` | `JpegDecDecode` | `PPDecode`（同步等待） |
| `VCDecNextPicture` | `H264DecNextPicture` | `HevcDecNextPicture` | `JpegDecNextPicture` | `PPNextPicture` |
| `VCDecPictureConsumed` | `H264DecPictureConsumed` | `HevcDecPictureConsumed` | `JpegDecPictureConsumed` | `NULL` |

> **实测发现的隐藏源码细节**：在 [vcdecapi.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/source/common/vcdecapi.c#L1891-L1893) 的 `VCDecHevcDecode()` 中，`hevc_input.dec_ctrl = param->dec_ctrl;` 写在了 `DWLmemset(&hevc_input, 0, ...)` **之前**，导致 HEVC 每帧动态 `dec_ctrl` 会被清零（H.264 L2214 与 JPEG L3834 均在 `memset` 之后赋值）。

### 3.2 Unified PPU（`ppu.c`）非对称双通道、字节序翻转与单 Buffer 排布

```text
寄存器空间分布 (deccfg.h: TOTAL_X170_REGISTERS = 768):
  [swreg 0..383]   解码核心语法/参考帧/流控制/全局状态 (含 swreg[1] IRQ, swreg[309] BuildID, swreg[317] L2 Cache)
  [swreg 384..447] PPU0 专用 64 个寄存器 (PP0_START_REG=384, PPU_REG_RANGE=64) -> 最大 4096×2160, 仅 YUV, 仅缩小
  [swreg 448..511] PPU1 专用 64 个寄存器 (384 + 64*1)                         -> 最大 1920×1080, 支持 YUV & RGB, 仅缩小

单外部输出 DMA-BUF 内多通道紧凑布局 (CalcPpUnitBufferSize, ppu.c:2586-2642):
  ┌──────────────────────────┬───────────────┬──────────────────────────┐
  │ PPU0 Luma + Chroma (NV12)│ 4096B 页对齐空隙 │ PPU1 RGB / Planar R+G+B  │
  └──────────────────────────┴───────────────┴──────────────────────────┘
  ▲ offset = 0                               ▲ offset = NEXT_MULTIPLE(pp0_end, 4096)
```

- **硬件能力真值表**（[vpu_features_list.h](file:///home/ubuntu/intchains/test/packages/libdec24/software/source/common/vpu_features_list.h#L88-L107)，ID `0x00002002`）：`max_ppu_count = 2`、`shaper_alignment = 128B`、PPU0 无 RGB 硬件逻辑（`fmt_rgb_support[0] = 0`）、PPU1 独占 RGB 转换逻辑（`fmt_rgb_support[1] = 1`）。
- **Packed RGB 小端字节序双向翻转**（[ppu.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/source/common/ppu.c#L2748-L2795)）：硬件寄存器按 32/24-bit MSB→LSB 命名，而小端 DDR 内存低字节在低地址，因此 `PpUnitSetIntConfig` 将 `RGB888` 转为硬件编码 `PP_OUT_BGR888`、`ARGB888` 转为 `PP_OUT_BGRA888`；Planar RGB 三平面独立存放，不做翻转。
- **9 种滤波核与 1,088B Lanczos 表**（[ppu.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/source/common/ppu.c#L290-L931)）：每个启用通道分配 544 个 `i16` 线性 DMA 内存（256 水平系数 + 256 垂直系数 + 32 边界权重），地址写入 `HWIF_PPX_LANCZOS_TBL_BASE_U`。
- **寄存器驱动层**（[regdrv.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/source/common/regdrv.c) + [8170enum.h](file:///home/ubuntu/intchains/test/packages/libdec24/software/source/common/8170enum.h) + [8170table.h](file:///home/ubuntu/intchains/test/packages/libdec24/software/source/common/8170table.h)）：2,123 项四元组 `{swreg, bits, lsb, writable}` 驱动 `SetDecRegister` / `SetPpuRegister`；旧版 G1 废弃字段映射到只读 `swreg 0` 自动短路无副作用。
- **`pp/ppapi.c` 澄清**：它**不是**老旧 G1 独立 PP，而是设 `HWIF_DEC_MODE = 14` 旁路前端熵解码、直接从 DDR 读入图像并 **100% 复用 `common/ppu.c`** 写出的 M2M 独立后处理后端。

---

## Stage 4：三大硬件解码引擎（`h264high/`、`hevc/`、`jpeg/`）

### 4.1 三大引擎软硬分工对比表

| 维度 | H.264 (`h264high/` + `legacy/`) | HEVC (`hevc/`) | JPEG (`jpeg/`) |
| :--- | :--- | :--- | :--- |
| **CPU 侧解析范围** | `legacy/` 解析全部 NALU/SPS/PPS/VUI/SEI/SliceHeader/POC（支持 RLC 模式软件全解 ASO/FMO 宏块） | 解析 VPS/SPS/PPS/SEI 及 SliceHeader 前半段至 RPS，算出 **`hw_skip_bits`** 写 `HWIF_HDR_SKIP_LENGTH` 交由硬件跳过并接管后续头与 CABAC | CPU 仅扫描 `SOF0/1/2`、`APP0`(缩略图)、`SOS` 等 Marker；**DQT/DHT/DRI/SOS 均由硬件直接从码流解析** |
| **参考帧 DPB & RFC** | 内部 DPB + RFC 无损压缩表 + 32B 多核行同步区；支持 MMCO 1~6 & 滑窗 | 内部 DPB 紧凑复合布局（Y + C + 32B MC Sync + DMV + QP + RFC Luma/Chroma 表）+ **Fake RFC Table** 防挂死 | **无跨帧参考 DPB**；强制 `pp_enabled = 1` 全经 PPU 输出；Progressive (`SOF2`) 额外分配 `p_coeff_base` 残差系数缓冲 |
| **TACO 专属定制** | **`taco_H264DecDecode`** + **`taco_dpb_updated_fields`** 防死锁 + `ENABLE_DPB_RECOVER` + `SKIP_OPENB_FRAME` | **`SUPPORT_GDR`** 渐进刷新 + PTS/DTS 全链路重排透传 + `SaveErrorStream` 异常流落盘 | 非交织 3 分量 Baseline（`Ns=1`）主动返 **`DEC_FORMAT_NOT_SUPPORTED`** 触发 FFmpeg 软件回退 |

### 4.2 H.264 核心机制：Without vs With `taco_dpb_updated_fields`（防 100% CPU 自旋死锁）

```mermaid
flowchart LR
    A["1. H264BSD_PIC_RDY<br/>硬件启动前预先更新 DPB<br/>MarkTempOutput() -> 置 FB_TEMP_OUTPUT"] --> B["2. 残损码流后续异常 NALU<br/>未重新 AllocateDpbImage()<br/>dpb->current_out 仍指同一槽位"]
    B --> C["3. 遇下一帧起始码<br/>触发 H264BSD_NEW_ACCESS_UNIT<br/>再次进入 UpdateAfterPictureDecode()"]
    C -->|"Without 补丁 (原生)"| D["二次调 MarkTempOutput()<br/>while(b_used & FB_TEMP_OUTPUT) sched_yield();<br/>单线程无人清除 -> 永久 100% CPU 死锁!"]
    C -->|"With taco_dpb_updated_fields"| E["检测 current_out->taco_dpb_updated_fields & updated_fields (0x1/0x2/0x3)<br/>命中直接 goto picture_done 仅清临时标志 -> 安全跳过!"]
```

- **设计精妙处**（[h264hwd_dpb.h](file:///home/ubuntu/intchains/test/packages/libdec24/software/source/h264high/h264hwd_dpb.h#L92-L95)、[h264decapi.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/source/h264high/h264decapi.c#L5589-L5635)、[h264hwd_dpb.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/source/h264high/h264hwd_dpb.c#L1885)）：
  - 标志位存在 `dpbPicture_t` 内部、**仅在 `h264bsdAllocateDpbImage()` 清零**，采用位掩码区分顶场 (`0x1`)、底场 (`0x2`)、整帧 (`0x3`)：既不误杀互补场对，又能随 DPB 槽位交换/回滚精准绑定，并有宿主机 ASan+UBSan 回归测试 [h264_dpb_update_test.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/test/ta_api/h264_dpb_update_test.c) 锁死。

---

## Stage 5：DWL 用户态硬件抽象层与 DMA-BUF（`software/linux/dwl/`）

### 5.1 4 大变体归属与双设备隔离单例（`struct HANTRODWL`）

- `software/linux/dwl/` 下 45 个文件包含 **Linux 真实硬件**（仅 7 个 `.c` 编入 `libhantrodec.a`）、**PC C-Model 仿真**（`dwl_pc.c`/`vwl_pc.c`）、**OS-Free 裸机**（`*_osfree.c`）、**RTL DPI 联仿**（`dwl_dpi/`）4 套互斥实现。
- **双设备隔离单例**（[dwl_linux_hw.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/linux/dwl/dwl_linux_hw.c#L110-L150,L439-L900)）：`get_device_type()` 识别路径末尾 `"pp"` 归为 `DWL_DEVICE_TYPE_HANTRODEC_PP(1)`，其余含 `"hantrodec"` 归为 `DWL_DEVICE_TYPE_HANTRODEC(0)`，各自维护独立单例 `dec_dwl_devices[2]`、引用计数与监听线程。
- **`ThreadMCListener` 惰性创建**：VCMD 模式下 `DWLInit` **不启动**后台中断监听线程（避免单核锁开销），仅当开启多核并调用 `DWLSetIRQCallback` 时才惰性拉起。
- **`libdmabufheap` 内存分配策略**（[dwl_linux.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/linux/dwl/dwl_linux.c#L870-L1045)）：
  - `DWLMallocLinear` / `DWLMallocRefFrm` → `"carveout-heap"`（**Uncached**，存 `info->mmz_fd`，命名 `"mmz_linear"`，供码流/内部 DPB/RFC 表使用）
  - `DWLMallocBlockCacheable` → `"carveout-heap-cacheable"`（**Cached**，存 `info->pool_blk_id`，命名 `"vb_linear"`，供解码输出帧，配合 `DWLDmabufSyncForCpuStart/End` 大幅提升 CPU 读带宽）

### 5.2 64-bit VCMD 机器指令流编码格式（`dwl_vcmd_common.c` + `dwl_linux_hw.c`）

在用户态 `DWLEnableCmdBuf()`（[dwl_linux_hw.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/linux/dwl/dwl_linux_hw.c#L1176-L1445)）内，DWL 不再逐个寄存器发 `ioctl`，而是把整帧操作直接编码成一串 **64-bit (8 字节) 对齐的机器指令** 写入 `mmap(/dev/mem)` 映射出的 8KB `cmd_buf`：

```text
单帧 8KB cmd_buf 内的 VCMD 硬件指令流水线 (Opcode = Word0[31:27]):
┌──────────────────┬──────────────────┬──────────────────┬───────────────────────────┬──────────────────┬────────────────────┐
│ 1. RREG (0x16)   │ 2. WREG (0x01)   │ 3. WREG (0x01)   │ 4. STALL (0x09)           │ 5. RREG (0x16)   │ 6. CLRINT (0x1A)   │
│ 读 cmdbuf_id 到  │ 写 swreg[2..N-1] │ 写 swreg[0..1]   │ 挂起 VCMD 直到 VCD        │ 自动把 swreg     │ 清除 VCD swreg1    │
│ VCMD reg 镜像区  │ + swreg[317] L2  │ 置位启动硬件解码 │ 产生帧完成中断 (0x0100)   │ [0,1,168,169,    │ 中断位 0x3FFFF00   │
│                  │ + 异常中断门控   │                  │                           │ 62,63,261,270]   │ + 读 VCMD 寄存器   │
│                  │                  │                  │                           │ DMA 写 status_buf│                    │
└──────────────────┴──────────────────┴──────────────────┴───────────────────────────┴──────────────────┴─────────┬──────────┘
                                                                                                                  ▼
                                                                                     ┌──────────────────────────────────────┐
                                                                                     │ 7. JMP_RDY0 (0x19, 16B)              │
                                                                                     │ 用户态写 RDY=0 占位；内核在下一帧到来 │
                                                                                     │ 时原地改为 RDY=1 + 下一帧物理地址!   │
                                                                                     └──────────────────────────────────────┘
```

- **硬件 L2 Cache 调优（`swreg[317]`）**：JPEG 写 `0x0` 关 Cache；G1 旧格式写 `0xA`；单核 HEVC/H264 High10 写 `0x1812`；多核写 `0x18a`。
- **抗 `EINTR` 重试**：`DWLWaitCmdBufReady()` 阻塞在 `HANTRO_VCMD_IOCH_WAIT_CMDBUF` 时内置 20 次 `EINTR` 自动重试（commit `0a8279e`），防止进程收到信号（如 `SIGALRM`/调试器信号）误判硬件超时。

---

## Stage 6：Linux 内核态驱动与 VCMD 硬件链表调度（`software/linux/subsys_driver/`）

### 6.1 严格因果启动与卸载时序（绝不漏 `T0`！）

```mermaid
flowchart LR
    T0["T0: subsys_initcall(misc_init)<br/>drivers/char/misc.c:297<br/>占领 MISC_MAJOR=10 (range=256)<br/>挂 misc_fops 到 cdev_map[10]<br/>❗此时 /dev/hantrodec 尚不存在"]
    T1["T1: hantrodec_probe() + get_of_property()<br/>hantro_dec.c:2538, 2371<br/>解析 DTS reg(0xc6000000 / 0xc6100000)<br/>IRQ(136 / 167) & match_data 设备名<br/>CheckSubsysCoreArray -> 置 vcmd=1"]
    T2["T2: 48-bit DMA + misc_register()<br/>hantro_dec.c:2571, 2639<br/>分配动态 minor -> devtmpfs 长出<br/>/dev/hantrodec (或 /dev/hantrodec_pp)<br/>并绑定 hantrodec_fops"]
    T3["T3: 时钟使能 + ReserveIO() + AXIFE<br/>hantro_dec.c:2649, 3027<br/>开 core 时钟(594MHz)+设 100s/10s 关断定时器<br/>ioremap + CheckHwId(0x9001/6731/6732)<br/>AXIFEEnable + ReadCoreConfig"]
    T4["T4: libdec24_umap_init()<br/>libdec24_umap.c:105<br/>注册 /proc/umap/vdec/* (4项)<br/>或 /proc/umap/indep_pp/* (2项)"]
    T5["T5: hantrovcmd_init()<br/>hantro_vcmd.c:4443<br/>分配 3×2MB DMA32 一致性池(256×8KB)<br/>占槽位 1 做全寄存器快照 + 注册 IRQ"]

    T0 --> T1 --> T2 --> T3 --> T4 --> T5
```

- **明确状态边界：执行完 `T0 (misc_init)` 后，什么存在、什么还不存在？**
  - **已存在**：`cdev_map->probes[10]` 的共享柱条（`MISC_MAJOR=10`, `range=256`, `misc_fops`）、`misc_class`、空链表 `misc_list`。
  - **尚不存在**：`/dev/hantrodec` 与 `/dev/hantrodec_pp` 的 `dentry`/`inode`、MMIO 映射、2MB VCMD DMA 缓冲池、`/proc/umap/vdec/*` 均未创建，直到 `insmod` 触发 `platform_driver` 的 `T1..T5`！
- **逆序安全卸载（`hantrodec_remove`，[hantro_dec.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/linux/subsys_driver/hantro_dec.c#L2881-L2972)）**：
  `del_timer(&timer)` 并临时开时钟保寄存器可读 → `hantrovcmd_cleanup`（停硬件、释放 IRQ 与三块 2MB DMA 池）→ `ReleaseIO()`（`iounmap`）→ `clk_disable_unprepare` → `libdec24_umap_exit` → `misc_deregister`（砍掉 `/dev/hantrodec*` 枝叶）。

### 6.2 `hantrodec.ko` vs `hantrodec_pp.ko` 编译期差异表

| 维度 | `hantrodec.ko` (`dec_dev=hantrodec`) | `hantrodec_pp.ko` (`dec_dev=hantrodec_pp`, `-DVCDPP_MODULE`) |
| :--- | :--- | :--- |
| **DTS `compatible` & 硬件** | `"verisilicon,vcd"` → `vdec0 @ 0xc6000000`, IRQ `136` | `"verisilicon,vcdpp"` → `vdec1 @ 0xc6100000`, IRQ `167` |
| **字符设备节点** | `/dev/hantrodec`（`MISC_MAJOR=10`, 动态 minor） | `/dev/hantrodec_pp`（`MISC_MAJOR=10`, 动态 minor） |
| **`/proc/umap` 节点** | `vdec`: `decode/{frame_rate,frame_timing}` + `pp/{frame_rate,frame_timing}` (4 个) | `indep_pp`: `frame_rate` + `frame_timing` (2 个) |
| **导出符号防冲突** | `proc_vdec_init` / `proc_vdec_exit` | `proc_indep_pp_init` / `proc_indep_pp_exit` |

### 6.3 动机对比：Without VCMD (Direct 模式) vs With VCMD (`JMP` 硬件链表调度)

| 对比维度 | Without VCMD（`vcmd == 0` Direct 模式） | With VCMD（`vcmd == 1` 当前 EA6530 生产默认） |
| :--- | :--- | :--- |
| **每帧控制流** | `RESERVE` 锁死物理核 → CPU `iowrite32` 刷数百寄存器 → 睡等中断 → CPU `ioread32` 读回状态 → `RELEASE` 解锁。 | 用户态填好 8KB `cmdbuf` → `LINK_RUN_CMDBUF` 改前驱 `JMP_RDY0 → JMP_RDY1` 并递增 `HWIF_VCMD_RDY_CMDBUF_COUNT` → 硬件在 `PEND` 态自动跳往下一帧，零 CPU 介入无缝切帧！ |
| **关键陷阱与尾节点不删铁律** | 无链表悬空问题。 | **`remove_cmdbuf_node_from_list()`（[hantro_vcmd.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/linux/subsys_driver/hantro_vcmd.c#L1160-L1173)）**：硬件跑完尾节点末尾 `JMP_RDY0` 时 PC 指针正停在尾节点上进入 `PEND` 态！因此 `RELEASE_CMDBUF` 严格检查 **`if (cmdbuf_node->next)`**——尾节点仅标 `cmdbuf_need_remove=1` 绝不摘链，直到下一帧挂在它后面推进 PC 后再由向前回溯安全释放！ |
| **多进程防崩溃隔离** | 进程崩溃由 `hantrodec_release` 强制 `DEC_ABORT` 停核。 | `hantrovcmd_release()` 发现崩溃进程尚有在途任务时：写 `START_TRIGGER=0` 停 VCMD 核 → 等回 `IDLE` → 调用 **`vcmd_delink_rm_cmdbuf()`** 摘除死进程节点并**重新缝合前后正常进程节点的 `JMP` 物理地址** → 从断点重启硬件，其他进程零感知！ |

---

## 7. 可能混淆的 11 个边界与细节（提前厘清 / 主动排雷）

1. **为什么 `/dev/hantrodec` 没有 `.mmap` 却能把 2MB VCMD 缓冲映射给用户态？**
   - `hantrodec_fops`（[hantro_dec.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/linux/subsys_driver/hantro_dec.c#L2469-L2474)）仅实现了 `.open`/`.release`/`.unlocked_ioctl`。用户态 DWL（[dwl_linux_hw.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/linux/dwl/dwl_linux_hw.c#L542,L626-L645)）先通过 `HANTRO_VCMD_IOCH_GET_CMDBUF_PARAMETER` 拿到物理地址，再**打开 `/dev/mem`（Major 1:1）执行 `mmap()`**！
2. **`/dev/hantrodec` 和 `/dev/hantrodec_pp` 是谁创建的？绝不是 `misc.c` 主动创建的！**
   - 真正定义 `struct miscdevice` 并发起注册的是驱动 **[hantro_dec.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/linux/subsys_driver/hantro_dec.c#L2639-L2643)**；`drivers/char/misc.c` 只是提供 `misc_register()` 框架帮手并在 `open()` 时通过 `misc_open()` 按 `minor` 查 `misc_list` 做 `replace_fops`。
3. **DMA 物理内存池有三块完全不同的来源，切勿混淆！**
   - ① **VCMD 池（3×2MB）**：内核 `hantro_vcmd.c` 用 `dma_alloc_coherent(..., GFP_KERNEL | __GFP_DMA32)` 分配，经 `/dev/mem` 映射，只放指令和寄存器快照；
   - ② **Uncached 图像/码流池（`"carveout-heap"`）**：源自 DTS `0x2_0000_1000..0x2_FFFF_FFFF`，存 `DWLLinearMem.mmz_fd`，供码流、内部 DPB 参考帧、RFC 表使用；
   - ③ **Cached 输出帧池（`"carveout-heap-cacheable"`）**：同一 Carveout 物理区但带 CPU Cache，存 `DWLLinearMem.pool_blk_id`，供输出给 FFmpeg/CPU 读取的帧使用（名称不对称：`carveout-heap` 本身就是 uncacheable，并没有 `-uncacheable` 后缀！）。
4. **为什么 `taco_pp0_process` 走 `/dev/hantrodec_pp`，而 `taco_pp1_process` 走 `/dev/hantrodec`？**
   - 在 [taco_pp_internal.c](file:///home/ubuntu/intchains/test/packages/libdec24/software/ta_api/taco_pp_internal.c#L528,L1151) 中，PP0 池显式指定 `/dev/hantrodec_pp`（独占 `vdec1@0xc6100000`），而 PP1 池指定 `/dev/hantrodec`（共享 `vdec0@0xc6000000`，同时其统计上报到 `/proc/umap/vdec/pp/` 而非 `/proc/umap/indep_pp/`）。
5. **命名空间隔离：`dmabuf` 永远不在 `/dev/` 树下！**
   - `/dev/hantrodec`、`/dev/hantrodec_pp`、`/dev/mem`、`/dev/dma_heap/*` 属于 **`devtmpfs`**；解码器分配的 `mmz_fd` / `pool_blk_id` / 子 View fd 全部属于独立的 **`anon_inodefs`**（`dma_buf_mnt`），文件系统里永远没有 `/dev/dmabuf`；`/proc/umap/*` 属于 **`procfs`**。
6. **`taco_vdec_flush()` ≠ `avcodec_flush_buffers()`！**
   - `taco_vdec_flush()` 是 **EOS 排空（Drain）**，用来在流末尾吐出重排序帧；Seek/丢包恢复时用来清空状态的等价函数是 **`taco_vdec_reset_chn()`**（且调用前必须先 `clear_output` 归还所有已取出的帧，否则返 `TACO_ERR_VDEC_BUSY(-11)`，复位后首包必须重喂含 SPS/PPS 的关键帧）。
7. **粘性致命错误 `-102`（`TACO_ERR_VDEC_RECREATE_REQUIRED`）靠 `reset_chn` 救不回来！**
   - 一旦 `client->first_fatal_code` 被原子 CAS 置位（如 DPB 分配失败 `DEC_MEMFAIL`、硬件超时），后续 `decode`/`get_output`/`flush`/`reset_chn` 全部立即返 `-102`，唯一解是 `taco_vdec_delete()` + `taco_vdec_create()` 重建通道。
8. **`software/test/common/decapi.c` vs `software/source/common/vcdecapi.c` 别混为一谈！**
   - `vcdecapi.c` 在下层（`libhantrodec.a`），是无状态/无线程的 15 格式虚表分发器；`decapi.c` 在上层（`libdec24.so` + `g2dec`），包裹命令队列、状态机和背压信号量（注意：独立 PP 和 JPEG 直接调 `vcdecapi.c`，绕过 `decapi.c`）。
9. **`software/source/pp/ppapi.c` 不是 G1 废弃代码，而 `software/source/h264high/legacy/` 也不是废弃代码！**
   - `pp/ppapi.c` 是当前生产独立 PP 实际执行的 M2M 后端（`DEC_MODE=14`）；`h264high/legacy/` 是当前生产 H.264 实际执行的全部语法头解析器（只是历史命名为 `legacy`）。真正废弃/离线的是 `hevc_create_cabac.c`、`memalloc/` 和 `dwl/` 里未编入 CMake 的 C-Model/OS-Free/DPI 文件。
10. **版本号轻微不一致**：`CMakeLists.txt` 与 `libdec24.mk` 产物版本为 **`2.4.73`**，而 [version.h](file:///home/ubuntu/intchains/test/packages/libdec24/software/source/inc/version.h#L39-L58) 内部宏 `VCDSW_VERSION_MICRO` 为 **`74`**（`2.4.74`）。
11. **6 个 `.so` 动态库同源同体**：`libhwdec.so`、`libhwdecpp.so`、`libhwdec_jpeg.so`、`libtaco_ppvdec.so`、`libtaco_jpegdec.so` 全是 [dec24.cmake](file:///home/ubuntu/intchains/test/packages/libdec24/cmake/dec24.cmake#L58-L109) 用 `patchelf --set-soname` 从 **`libdec24.so`** 复制改名而来的兼容别名库，二进制逻辑 100% 相同。
